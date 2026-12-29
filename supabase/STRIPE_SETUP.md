# Pagamenti Stripe sul sito — come funziona e cosa resta da fare

Per gli acquisti dentro le app iOS/Android vedi `functions/revenuecat-webhook`. Questo file riguarda il pagamento
dal sito con i link di Stripe e il blocco a pagamento dentro l'app web.

## Cosa si vende

Un solo pagamento, nessun abbonamento. Ogni link di pagamento Stripe porta l'etichetta (metadata) `twg`:

| Prodotto | Etichetta `twg` | Sblocca (`purchases.scope`) | Durata | Prezzo | Link di pagamento |
| --- | --- | --- | --- | --- | --- |
| Livello 2 | `l2_3m` | `l2`: Livello 2 vini e spirits | 3 mesi (92 giorni) | 29 € / $29 | `https://buy.stripe.com/bJe28saMl1rZ8v4a1J7EQ00` |
| Livello 3 | `l3_6m` | `l3`: Livello 3 vini e spirits | 6 mesi (184 giorni) | 49 € / $49 | `https://buy.stripe.com/dRmdRa1bL8Ur5iSgq77EQ01` |
| Tutti i livelli | `all_12m` | `all`: tutto, Diploma compreso | 12 mesi (365 giorni) | 69 € / $69 | `https://buy.stripe.com/3cI9AU7A9eeL4eO3Dl7EQ02` |

Ogni prezzo esiste in due valute: Stripe mostra gli euro a chi paga da un paese dell'euro e i dollari agli altri
(lo decide dal paese di chi paga). L'app scrive il prezzo allo stesso modo, ricavando il paese dal fuso orario del
dispositivo. Nessun calcolo automatico delle imposte sui link; si può accendere in seguito (Stripe Tax o Managed
Payments). Dopo il pagamento Stripe riporta a `https://thewinegoat.com/app/?cs={CHECKOUT_SESSION_ID}#paid`: `cs` è il
numero della sessione di pagamento e vale come ricevuta (vedi «Come funziona»).

Il Livello 1 (vini, spirits, sake, birra) e i giochi sono sempre gratis. Un acquisto senza `scope` (accessi concessi a
mano dal pannello, acquisti dagli store delle app, l'etichetta dei primi link `full_12m`) vale per tutti i livelli.

## Come funziona

1. L'app manda chi compra al link di pagamento del prodotto scelto. Se la persona è entrata con il suo account,
   l'app passa a Stripe l'account e l'e-mail.
2. Stripe incassa e avvisa la funzione **`stripe-webhook`** su Supabase.
3. La funzione controlla che il messaggio sia davvero firmato da Stripe e scrive l'acquisto in
   `public.purchases`: che cosa sblocca e fino a quando.
4. Al ritorno da Stripe (`…/app/?cs=cs_…#paid`) l'app presenta la ricevuta a `twg_claim_purchase` e apre subito il
   livello comprato, **senza chiedere di creare un profilo**:
   - chi è entrato con il suo account se lo trova legato all'account (anche se ha pagato con un'altra e-mail);
   - chi non ha un account lo trova aperto su quel dispositivo; nel profilo compare solo un invito, non una
     finestra, a creare il profilo con l'e-mail del pagamento per ritrovarlo sugli altri dispositivi.
   La ricevuta apre l'accesso senza account tre volte, nelle 48 ore dal pagamento; il dispositivo la conserva per
   ricontrollare ogni sei ore che l'acquisto non sia stato rimborsato.

Casi particolari:

- **Chi paga senza account**: l'accesso si apre sul dispositivo (punto 4). L'acquisto resta anche in attesa con
  l'e-mail del pagamento e diventa suo appena crea e conferma un account con la stessa e-mail.
- **Chi paga e chiude la pagina prima di tornare all'app**, o torna con un altro browser: entra o crea il profilo
  con l'e-mail del pagamento e l'accesso si apre.
- **La conferma di Stripe arriva in ritardo**: l'app aspetta un minuto; se non basta, alla riapertura riprova da
  sola (per due giorni).
- **Chi ha già l'account ma paga senza essere entrato**: collegato subito tramite l'e-mail.
- **Rimborso totale** o **contestazione persa**: la riga viene segnata «rimborsato» e l'accesso si chiude.
- **Rimborso parziale**: l'accesso resta.
- **Bonifici e pagamenti lenti**: l'accesso parte solo quando il denaro è arrivato.
- **Lo stesso avviso ricevuto due volte**: nessun doppione (una riga per pagamento).
- **Altri prodotti sullo stesso conto Stripe**: ignorati. Valgono solo i link con una delle etichette qui sopra.

## Il blocco dentro l'app (`app/paywall.js`)

In `app/index.html`, dentro `window.TWG_CONFIG`, c'è il blocco `paywall` con i tre link veri. L'interruttore è
**acceso dal 29 dicembre 2026** (`"on": true`). Per tornare al comportamento di prima (un solo prodotto, blocco dopo
150 domande in 4 giorni diversi) basta rimetterlo a `false`.

```js
paywall:{on:true, free:{q:50,open:1,pods:2,films:2,mock:10}, products:{
  l2:{months:3,  amount:{eur:29,usd:29}, price:{default:"29 €",en:"$29"}, link:"https://buy.stripe.com/…"},
  l3:{months:6,  amount:{eur:49,usd:49}, price:{default:"49 €",en:"$49"}, link:"https://buy.stripe.com/…"},
  all:{months:12, amount:{eur:69,usd:69}, price:{default:"69 €",en:"$69"}, link:"https://buy.stripe.com/…"}}}
```

`TWG_CONFIG.stripe.link` porta al link «Tutti i livelli» dello stesso conto. `amount` è la cifra nelle due valute (l'app la scrive come si usa nella lingua: 29 €, €29, US$ 29); `price` è
l'etichetta di riserva per lingua, usata se il fuso orario non si legge.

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
| `supabase/stripe.sql` | `purchases.email`, `scope` e `checkout_session`, registrazione del pagamento, rimborso, collegamento automatico all'account, apertura dell'accesso con la ricevuta (`twg_claim_purchase`). |
| `supabase/functions/stripe-webhook/index.ts` | Punto d'ingresso della funzione. |
| `supabase/functions/stripe-webhook/handler.ts` | La logica: firma, prodotti, pagamento, rimborso. |
| `supabase/functions/stripe-webhook/test.mjs` | Prove automatiche della funzione: `node supabase/functions/stripe-webhook/test.mjs` |
| `app/paywall.js` | Misure d'uso e blocco per livello dentro l'app. |
| `tools/tests/paywall-browser-test.js` | Prove del blocco in un browser vero (istruzioni in testa al file). |
| `tools/tests/paid-return-test.js` | Prove del ritorno dal pagamento: accesso aperto senza profilo, ricevuta, rimborso. |

## Stato al 29 dicembre 2026

- [x] Database aggiornato (`stripe.sql`: livello di ogni acquisto, ricevuta del pagamento).
- [x] Funzione `stripe-webhook` online, senza controllo JWT: la protezione è la firma di Stripe.
- [x] In Stripe: destinazione degli eventi verso la funzione, con quattro eventi (`checkout.session.completed`,
      `checkout.session.async_payment_succeeded`, `charge.refunded`, `charge.dispute.closed`).
- [x] Chiave di firma nei segreti di Supabase (`STRIPE_WEBHOOK_SECRET`); la funzione risponde `"ready":true`.
- [x] Tasse: nessun calcolo automatico per ora.
- [x] I tre prodotti con prezzo (euro e dollari) e link di pagamento (tabella in alto).
- [x] Prova dal vivo senza denaro (codice sconto del 100%): avviso ricevuto, firma valida, acquisto registrato e
      collegato all'account.
- [x] Accesso aperto subito al ritorno dal pagamento, senza chiedere il profilo.
- [x] Blocco per livello **acceso**; misure d'uso online.
- [ ] In Stripe → Impostazioni → Dettagli pubblici: nome («The Wine Goat»), sito e descrizione sull'estratto conto
      («THE WINE GOAT», abbreviata «WINE GOAT»). Oggi ci sono ancora i dati copiati da un altro progetto. Non si
      possono cambiare con il collegamento usato per creare prezzi e link: vanno cambiati dalla dashboard.
- [ ] Pagina con condizioni di vendita e rimborsi sul sito.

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
