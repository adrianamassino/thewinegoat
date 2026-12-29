# Pagamenti Stripe sul sito — come funziona e cosa resta da fare

Per gli acquisti dentro le app iOS/Android vedi `functions/revenuecat-webhook`. Questo file riguarda il pagamento
dal sito con i link di Stripe e il blocco a pagamento dentro l'app web.

## Cosa si vende

Un solo pagamento, nessun abbonamento. Ogni link di pagamento Stripe porta l'etichetta (metadata) `twg`:

| Prodotto | Etichetta `twg` | Sblocca (`purchases.scope`) | Durata |
| --- | --- | --- | --- |
| Livello 2 | `l2_3m` | `l2`: Livello 2 vini e spirits | 3 mesi (92 giorni) |
| Livello 3 | `l3_6m` | `l3`: Livello 3 vini e spirits | 6 mesi (184 giorni) |
| Tutti i livelli | `all_12m` | `all`: tutto, Diploma compreso | 12 mesi (365 giorni) |

Il Livello 1 (vini, spirits, sake, birra) e i giochi sono sempre gratis. Un acquisto senza `scope` (accessi concessi a
mano dal pannello, acquisti dagli store delle app, l'etichetta dei primi link `full_12m`) vale per tutti i livelli.

## Come funziona

1. L'app manda chi compra al link di pagamento del prodotto scelto. Se la persona è entrata con il suo account,
   l'app passa a Stripe l'account e l'e-mail.
2. Stripe incassa e avvisa la funzione **`stripe-webhook`** su Supabase.
3. La funzione controlla che il messaggio sia davvero firmato da Stripe e scrive l'acquisto in
   `public.purchases`: che cosa sblocca e fino a quando.
4. Al ritorno da Stripe (`…/app/#paid`) l'app legge `purchases` e apre il livello comprato.

Casi particolari:

- **Chi paga senza account**: l'acquisto resta in attesa con l'e-mail del pagamento e diventa suo appena crea e
  conferma un account con la stessa e-mail. Senza e-mail confermata non si collega niente.
- **Chi ha già l'account ma paga senza essere entrato**: collegato subito tramite l'e-mail.
- **Rimborso totale** o **contestazione persa**: la riga viene segnata «rimborsato» e l'accesso si chiude.
- **Rimborso parziale**: l'accesso resta.
- **Bonifici e pagamenti lenti**: l'accesso parte solo quando il denaro è arrivato.
- **Lo stesso avviso ricevuto due volte**: nessun doppione (una riga per pagamento).
- **Altri prodotti sullo stesso conto Stripe**: ignorati. Valgono solo i link con una delle etichette qui sopra.

## Il blocco dentro l'app (`app/paywall.js`)

Finché in `app/index.html` manca `TWG_CONFIG.paywall`, l'app si comporta come prima: un solo prodotto e blocco dopo
150 domande in 4 giorni diversi. Per accendere il blocco per livello, aggiungere a `window.TWG_CONFIG`:

```js
paywall:{on:true, free:{q:50,open:1,pods:2,films:2,mock:10}, products:{
  l2:{months:3,  price:{default:"29 €",en:"$29"}, link:"https://buy.stripe.com/…"},
  l3:{months:6,  price:{default:"49 €",en:"$49"}, link:"https://buy.stripe.com/…"},
  all:{months:12, price:{default:"69 €",en:"$69"}, link:"https://buy.stripe.com/…"}}}
```

Con il blocco acceso:

- gratis le prime 50 domande del livello (test di livello compreso), una domanda aperta, due podcast, due film e
  le prime dieci domande di una simulazione; rivedere una domanda già fatta resta sempre gratis;
- il blocco propone l'accesso al livello che si sta studiando e, sotto, «tutti i livelli»;
- la stessa offerta compare sul risultato del test di livello (prima che venga chiesto l'account), alla fine del
  percorso guidato e nel profilo; sul risultato si può indicare la data d'esame;
- nelle app iOS/Android resta l'acquisto unico dello store.

Senza un link valido per «tutti i livelli» il blocco per livello non si accende: meglio il comportamento di prima
che un pulsante che non porta da nessuna parte. Dopo ogni modifica a `paywall.js` aumentare `?v=` nel tag
`<script src="paywall.js?v=…">` di `app/index.html`.

## Le misure (anonime)

`app/paywall.js` conta, senza cookie né identificativi, attraverso `twg_track` (`supabase/stats.sql`):

- evento `wall`: il blocco mostrato (`view_…`, e `uniq_…` una volta al giorno per dispositivo), i clic su «sblocca»
  (`buy_…`), su «tutti i livelli» (`all_…`) e su «non ora» (`later_…`); poi il tipo (`q` domande, `o` domande
  aperte, `p` podcast, `f` film, `m` simulazione, `r` risultato del test, `c` scheda nel profilo) e il livello;
- evento `use`: gli strumenti aperti (`pods_3`, `films_3`, `maps_3`, `flash_3`, `exam_3`…, una volta al giorno per
  dispositivo), gli episodi e i film avviati e finiti (`pod_3`, `pod_done_3`, `film_3`, `film_done_3`), le
  sessioni concluse (`s_practice_3`, `s_exam_3`, `s_open_3`, `s_map_3`…), le simulazioni avviate (`mock_3`).

Per leggerle (Supabase → SQL Editor):

```sql
select ev, extra, count(*) as volte, min(at)::date as dal, max(at)::date as al
from public.twg_events
where ev in ('wall', 'use')
group by ev, extra
order by ev, volte desc;
```

## File

| File | A cosa serve |
| --- | --- |
| `supabase/stripe.sql` | `purchases.email` e `purchases.scope`, registrazione del pagamento, rimborso, collegamento automatico all'account. |
| `supabase/functions/stripe-webhook/index.ts` | Punto d'ingresso della funzione. |
| `supabase/functions/stripe-webhook/handler.ts` | La logica: firma, prodotti, pagamento, rimborso. |
| `supabase/functions/stripe-webhook/test.mjs` | Prove automatiche della funzione: `node supabase/functions/stripe-webhook/test.mjs` |
| `app/paywall.js` | Misure d'uso e blocco per livello dentro l'app. |
| `tools/tests/paywall-browser-test.js` | Prove dell'app in un browser vero (istruzioni in testa al file). |

## Stato al 29 dicembre 2026

- [x] Database aggiornato (`stripe.sql`, con il livello di ogni acquisto).
- [x] Funzione `stripe-webhook` online, senza controllo JWT: la protezione è la firma di Stripe.
- [x] In Stripe: destinazione degli eventi creata verso la funzione, con quattro eventi
      (`checkout.session.completed`, `checkout.session.async_payment_succeeded`, `charge.refunded`,
      `charge.dispute.closed`).
- [x] Misure d'uso online (`app/paywall.js`); blocco per livello pronto ma spento.
- [ ] **Chiave di firma**: in Stripe → Developers → Webhooks aprire la destinazione, copiare la «signing secret»
      (`whsec_…`) e salvarla in Supabase → Edge Functions → Secrets con il nome `STRIPE_WEBHOOK_SECRET`.
      Finché manca, la funzione rifiuta tutto.
- [ ] In Stripe → Impostazioni → Dettagli pubblici: nome, sito e descrizione sull'estratto conto di The Wine Goat.
- [ ] Scelta sulle tasse (Managed Payments, Stripe Tax o nessun calcolo per ora).
- [ ] I tre prodotti con prezzo e **link di pagamento**, ognuno con la sua etichetta `twg` e ritorno a
      `https://thewinegoat.com/app/#paid`.
- [ ] `TWG_CONFIG.paywall` in `app/index.html` con i tre link. Il link presente oggi in `TWG_CONFIG.stripe.link`
      appartiene a un altro conto Stripe: i suoi pagamenti non arrivano alla funzione.
- [ ] Acquisto di prova e rimborso, per vedere l'accesso aprirsi e chiudersi.

## Controlli

- Aprendo `https://tetvfgpdxwkmfdxxadxa.supabase.co/functions/v1/stripe-webhook?check=1` deve comparire
  `"ready":true` e `"database":true`. Con `"signing_key":false` manca la chiave di firma.
- In Stripe, nella pagina della destinazione, ogni avviso consegnato deve avere risposta 200.
- Nel pannello di amministrazione l'acquisto compare con fonte «Stripe (web)» e, nella nota, prodotto, importo e
  valuta. Un acquisto in attesa (senza account) non compare finché non viene collegato.

## Se qualcuno ha pagato ma non vede l'accesso

Il caso più comune: ha pagato con un'e-mail e creato l'account con un'altra. L'acquisto è in attesa.

Vedere gli acquisti in attesa (Supabase → SQL Editor):

```sql
select created_at, email, scope, note, external_id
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
- Nel database esistono due versioni di `twg_stripe_record_purchase`: quella a sette argomenti (con il livello) e la
  prima a sei, che la richiama. La funzione usa sempre quella a sette.
