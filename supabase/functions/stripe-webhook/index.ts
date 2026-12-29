// The Wine Goat — Stripe → Supabase.
// Quando qualcuno paga (o viene rimborsato) sul link di pagamento Stripe del sito, Stripe chiama questa funzione,
// che scrive l'acquisto in public.purchases: così l'accesso completo si attiva da solo, senza interventi a mano.
//
// Messa online (una volta):
//   1. Supabase → SQL Editor: eseguire supabase/stripe.sql
//   2. supabase functions deploy stripe-webhook --no-verify-jwt
//   3. Stripe → Developers → Webhooks → Add destination
//        URL:    https://tetvfgpdxwkmfdxxadxa.supabase.co/functions/v1/stripe-webhook
//        Eventi: checkout.session.completed, checkout.session.async_payment_succeeded,
//                charge.refunded, charge.dispute.closed
//   4. Supabase → Edge Functions → Secrets: STRIPE_WEBHOOK_SECRET = la «signing secret» (whsec_…) di quel webhook.
//      Va inserita a mano lì: mai in chat, mai nel repository.
//   5. Ogni link di pagamento porta metadata twg = il prodotto: l2_3m (Livello 2, 3 mesi), l3_6m (Livello 3, 6 mesi),
//      all_12m (tutti i livelli, 12 mesi). Gli altri prodotti dello stesso conto Stripe vengono ignorati.
//
// Controllo rapido: aprendo l'indirizzo con ?check=1 risponde {"ok":true,"ready":…,"database":…}.
// Prove automatiche: node supabase/functions/stripe-webhook/test.mjs
import { handle } from "./handler.ts";

const NAMES = [
  "STRIPE_WEBHOOK_SECRET", "STRIPE_PAYMENT_LINKS", "STRIPE_ALLOW_TEST",
  "SUPABASE_URL", "SUPABASE_SECRET_KEYS", "SUPABASE_SERVICE_ROLE_KEY",
];

Deno.serve(async (req: Request) => {
  const env: Record<string, string | undefined> = {};
  for (const name of NAMES) env[name] = Deno.env.get(name);
  try {
    return await handle(req, env, { fetch, now: () => Date.now(), log: (m: string) => console.log(m) });
  } catch (e) {
    console.error("stripe-webhook", e instanceof Error ? e.message : String(e));
    return new Response(JSON.stringify({ error: "internal" }), { status: 500, headers: { "content-type": "application/json" } });
  }
});
