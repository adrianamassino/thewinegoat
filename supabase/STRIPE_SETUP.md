# Pagamenti Stripe sul sito — come funziona e cosa resta da fare

Per gli acquisti dentro le app iOS/Android vedi `functions/revenuecat-webhook`. Questo file riguarda solo il
pagamento dal sito con il link di Stripe.

## Come funziona

1. L'app manda chi compra al **link di pagamento Stripe** (`TWG_CONFIG.stripe.link` in `app/index.html`). Se la
   persona è entrata con il suo account, l'app passa a Stripe l'account e l'e-mail.
2. Stripe incassa e avvisa la funzione **`stripe-webhook`** su Supabase.
3. La funzione controlla che il messaggio sia davvero firmato da Stripe e scrive l'acquisto in
   `public.purchases`: accesso completo per 365 giorni dal pagamento.
4. Al ritorno da Stripe (`…/app/#paid`) l'app legge `purchases` e sblocca l'accesso.

Casi particolari:

- **Chi paga senza account**: l'acquisto resta in attesa con l'e-mail del pagamento e diventa suo appena crea e
  conferma un account con la stessa e-mail. Senza e-mail confermata non si collega niente.
- **Chi ha già l'account ma paga senza essere entrato**: collegato subito tramite l'e-mail.
- **Rimborso totale** o **contestazione persa**: la riga viene segnata «rimborsato» e l'accesso si chiude.
- **Rimborso parziale**: l'accesso resta.
- **Bonifici e pagamenti lenti**: l'accesso parte solo quando il denaro è arrivato.
- **Lo stesso avviso ricevuto due volte**: nessun doppione (una riga per pagamento).
- **Altri prodotti sullo stesso conto Stripe**: ignorati. Vale solo il link con l'etichetta (metadata)
  `twg` = `full_12m`.

## File

| File | A cosa serve |
| --- | --- |
| `supabase/stripe.sql` | Colonna `purchases.email`, registrazione del pagamento, rimborso, collegamento automatico all'account. |
| `supabase/functions/stripe-webhook/index.ts` | Punto d'ingresso della funzione. |
| `supabase/functions/stripe-webhook/handler.ts` | La logica: firma, pagamento, rimborso. |
| `supabase/functions/stripe-webhook/test.mjs` | Prove automatiche: `node supabase/functions/stripe-webhook/test.mjs` |

## Stato al 29 dicembre 2026

- [x] Database aggiornato (`stripe.sql`).
- [x] Funzione `stripe-webhook` online, senza controllo JWT: la protezione è la firma di Stripe.
- [x] In Stripe: destinazione degli eventi creata verso la funzione, con quattro eventi
      (`checkout.session.completed`, `checkout.session.async_payment_succeeded`, `charge.refunded`,
      `charge.dispute.closed`).
- [ ] **Chiave di firma**: in Stripe → Developers → Webhooks aprire la destinazione, copiare la «signing secret»
      (`whsec_…`) e salvarla in Supabase → Edge Functions → Secrets con il nome `STRIPE_WEBHOOK_SECRET`.
      Finché manca, la funzione rifiuta tutto.
- [ ] Prodotto, prezzo e **nuovo link di pagamento** nel conto Stripe giusto, con metadata `twg` = `full_12m` e
      ritorno a `https://thewinegoat.com/app/#paid`.
- [ ] Nuovo link in `app/index.html` (`TWG_CONFIG.stripe.link`). Il link presente oggi appartiene a un altro
      conto Stripe: i suoi pagamenti non arrivano alla funzione.
- [ ] Acquisto di prova e rimborso, per vedere l'accesso aprirsi e chiudersi.

## Controlli

- Aprendo `https://tetvfgpdxwkmfdxxadxa.supabase.co/functions/v1/stripe-webhook?check=1` deve comparire
  `"ready":true` e `"database":true`. Con `"signing_key":false` manca la chiave di firma.
- In Stripe, nella pagina della destinazione, ogni avviso consegnato deve avere risposta 200.
- Nel pannello di amministrazione l'acquisto compare con fonte «Stripe (web)» e, nella nota, importo e valuta.
  Un acquisto in attesa (senza account) non compare finché non viene collegato.

## Se qualcuno ha pagato ma non vede l'accesso

Il caso più comune: ha pagato con un'e-mail e creato l'account con un'altra. L'acquisto è in attesa.

Vedere gli acquisti in attesa (Supabase → SQL Editor):

```sql
select created_at, email, note, external_id
from public.purchases
where user_id is null and not refunded
order by created_at desc;
```

Collegarne uno all'account giusto (così anche un eventuale rimborso chiuderà l'accesso):

```sql
update public.purchases
set user_id = (select id from auth.users where lower(email) = lower('e-mail-dell-account'))
where external_id = 'valore-di-external_id-della-riga' and user_id is null;
```

Meglio questo che concedere l'accesso a mano dal pannello: un accesso concesso a mano non si chiude con il
rimborso su Stripe.

## Regole

- La chiave di firma e le chiavi di Stripe stanno solo nei segreti di Supabase: mai nel repository, mai in chat.
- Per cambiare chiave senza interruzioni, `STRIPE_WEBHOOK_SECRET` può contenere due chiavi separate da una
  virgola.
- I pagamenti di prova (ambiente di test di Stripe) vengono ignorati, a meno di aggiungere il segreto
  `STRIPE_ALLOW_TEST` = `1` e la chiave di firma dell'ambiente di prova.
