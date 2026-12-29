// Prove automatiche del ricevitore dei pagamenti Stripe.
//   node supabase/functions/stripe-webhook/test.mjs
// Non tocca né Stripe né il database: la firma è calcolata con la libreria crittografica di Node
// (indipendente dal codice provato) e il database è sostituito da un registro delle chiamate.
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { handle } from "./handler.ts";

const SECRET = "whsec_test_0123456789abcdef";
const OTHER = "whsec_test_fedcba9876543210";
const NOW = 1798500000; // un istante fisso, in secondi
const URL_ = "https://example.test/functions/v1/stripe-webhook";
const USER = "0b8f6f1e-2c3d-4e5f-8a9b-0c1d2e3f4a5b";
const BASE_ENV = {
  STRIPE_WEBHOOK_SECRET: SECRET,
  SUPABASE_URL: "https://db.example.test/",
  SUPABASE_SECRET_KEYS: JSON.stringify({ default: "sb_secret_new" }),
  SUPABASE_SERVICE_ROLE_KEY: "legacy.jwt.key",
};

function sign(body, secret = SECRET, t = NOW) {
  return `t=${t},v1=${createHmac("sha256", secret).update(`${t}.${body}`).digest("hex")}`;
}

function event(type, object, extra = {}) {
  return JSON.stringify({ id: "evt_1", object: "event", type, livemode: true, created: NOW - 2, data: { object }, ...extra });
}

function session(over = {}) {
  return {
    id: "cs_live_a1B2c3", object: "checkout.session", mode: "payment", payment_status: "paid", status: "complete",
    payment_intent: "pi_3Abc123", client_reference_id: USER, customer_details: { email: "Buyer@Example.com", name: "Zoë Müller" },
    amount_total: 6900, currency: "eur", payment_link: "plink_1", metadata: { twg: "full_12m" }, created: NOW - 600, ...over,
  };
}

// Finto database: registra le chiamate e risponde come PostgREST.
function db(replies = []) {
  const calls = [];
  const fetch = async (url, init) => {
    calls.push({ url, headers: init.headers, body: JSON.parse(init.body) });
    const r = replies.shift() || { status: 200, body: { id: "row", linked: true, refunded: false } };
    return new Response(JSON.stringify(r.body), { status: r.status });
  };
  return { calls, deps: { fetch, now: () => NOW * 1000, log: () => {} } };
}

async function post(body, { env = BASE_ENV, sig, replies, headers = {} } = {}) {
  const d = db(replies);
  const req = new Request(URL_, { method: "POST", body, headers: { "stripe-signature": sig === undefined ? sign(body) : sig, ...headers } });
  const res = await handle(req, env, d.deps);
  return { status: res.status, json: await res.json(), calls: d.calls };
}

const tests = [];
const test = (name, fn) => tests.push([name, fn]);

test("controllo: senza chiave di firma non è pronta", async () => {
  const d = db();
  const res = await handle(new Request(URL_), { ...BASE_ENV, STRIPE_WEBHOOK_SECRET: undefined }, d.deps);
  assert.deepEqual(await res.json(), { ok: true, ready: false, signing_key: false });
  assert.equal(d.calls.length, 0);
});

test("controllo: con chiave è pronta, e ?check=1 prova anche il database", async () => {
  const d = db([{ status: 200, body: 0 }]);
  const res = await handle(new Request(`${URL_}?check=1`), BASE_ENV, d.deps);
  assert.deepEqual(await res.json(), { ok: true, ready: true, signing_key: true, database: true });
  assert.equal(d.calls[0].url, "https://db.example.test/rest/v1/rpc/twg_stripe_mark_refunded");
  assert.deepEqual(d.calls[0].body, { p_external_id: "stripe:healthcheck_none" });
});

test("controllo: database non raggiungibile viene segnalato", async () => {
  const d = db([{ status: 401, body: { message: "no" } }, { status: 401, body: { message: "no" } }]);
  const res = await handle(new Request(`${URL_}?check=1`), BASE_ENV, d.deps);
  assert.equal((await res.json()).database, false);
});

test("senza chiave di firma rifiuta tutto (503)", async () => {
  const body = event("checkout.session.completed", session());
  const r = await post(body, { env: { ...BASE_ENV, STRIPE_WEBHOOK_SECRET: "" } });
  assert.equal(r.status, 503);
  assert.equal(r.calls.length, 0);
});

test("una chiave che non è di Stripe non vale come chiave", async () => {
  const body = event("checkout.session.completed", session());
  const r = await post(body, { env: { ...BASE_ENV, STRIPE_WEBHOOK_SECRET: "password123" }, sig: sign(body, "password123") });
  assert.equal(r.status, 503);
});

test("senza firma: rifiutato", async () => {
  const r = await post(event("checkout.session.completed", session()), { sig: "" });
  assert.equal(r.status, 400);
  assert.equal(r.calls.length, 0);
});

test("firma falsa: rifiutato, nessuna scrittura", async () => {
  const body = event("checkout.session.completed", session());
  const r = await post(body, { sig: sign(body, "whsec_test_wrongwrongwrong") });
  assert.equal(r.status, 400);
  assert.equal(r.json.error, "signature mismatch");
  assert.equal(r.calls.length, 0);
});

test("contenuto modificato dopo la firma: rifiutato", async () => {
  const body = event("checkout.session.completed", session());
  const r = await post(body.replace(USER, "11111111-2222-4333-8444-555555555555"), { sig: sign(body) });
  assert.equal(r.status, 400);
  assert.equal(r.calls.length, 0);
});

test("messaggio vecchio (oltre 5 minuti): rifiutato anche se firmato", async () => {
  const body = event("checkout.session.completed", session());
  const r = await post(body, { sig: sign(body, SECRET, NOW - 301) });
  assert.equal(r.status, 400);
  assert.equal(r.json.error, "timestamp outside tolerance");
  assert.equal(r.calls.length, 0);
});

test("intestazione di firma malformata: rifiutato", async () => {
  const body = event("checkout.session.completed", session());
  for (const sig of ["v1=abc", "t=abc,v1=abc", "t=123", "nonsense"]) assert.equal((await post(body, { sig })).status, 400);
});

test("pagamento riuscito, cliente con account: accesso per 365 giorni", async () => {
  const body = event("checkout.session.completed", session());
  const r = await post(body);
  assert.equal(r.status, 200);
  assert.equal(r.json.result, "access granted");
  assert.equal(r.calls.length, 1);
  assert.equal(r.calls[0].url, "https://db.example.test/rest/v1/rpc/twg_stripe_record_purchase");
  assert.deepEqual(r.calls[0].body, {
    p_external_id: "stripe:pi_3Abc123",
    p_user_id: USER,
    p_email: "Buyer@Example.com",
    p_paid_at: new Date((NOW - 2) * 1000).toISOString(),
    p_days: 365,
    p_note: "Stripe · Tutti i livelli · 12 mesi · 69.00 EUR · cs_live_a1B2c3",
    p_scope: "all",
    p_session: "cs_live_a1B2c3",
  });
});

test("la sessione di pagamento viaggia con l'acquisto, anche quando non c'è niente da pagare", async () => {
  // acquisto a costo zero (codice sconto del 100%): nessun pagamento, vale il numero della sessione
  const free = await post(event("checkout.session.completed", session({ id: "cs_live_b0ZMayEGqpVfigS0Joqp", payment_intent: null, payment_status: "no_payment_required", amount_total: 0, metadata: { twg: "l2_3m" } })));
  assert.equal(free.status, 200);
  assert.equal(free.calls[0].body.p_external_id, "stripe:cs_live_b0ZMayEGqpVfigS0Joqp");
  assert.equal(free.calls[0].body.p_session, "cs_live_b0ZMayEGqpVfigS0Joqp");
  assert.equal(free.calls[0].body.p_scope, "l2");
  assert.equal(free.calls[0].body.p_note, "Stripe · Livello 2 · 3 mesi · 0.00 EUR · cs_live_b0ZMayEGqpVfigS0Joqp");
  // pagamento vero: l'acquisto resta identificato dal pagamento, la sessione viaggia a parte
  const paid = await post(event("checkout.session.completed", session({ id: "cs_live_Zx81kQ0000000000aaaa" })));
  assert.equal(paid.calls[0].body.p_external_id, "stripe:pi_3Abc123");
  assert.equal(paid.calls[0].body.p_session, "cs_live_Zx81kQ0000000000aaaa");
  // un identificativo che non è una sessione di pagamento non viene passato
  const odd = await post(event("checkout.session.completed", session({ id: "sess_1234567890abcdef" })));
  assert.equal(odd.status, 200);
  assert.equal(odd.calls[0].body.p_session, null);
});

test("chiave nuova del database: solo intestazione apikey", async () => {
  const r = await post(event("checkout.session.completed", session()));
  assert.equal(r.calls[0].headers.apikey, "sb_secret_new");
  assert.equal(r.calls[0].headers.authorization, undefined);
});

test("solo chiave classica: apikey + Authorization", async () => {
  const r = await post(event("checkout.session.completed", session()), { env: { ...BASE_ENV, SUPABASE_SECRET_KEYS: undefined } });
  assert.equal(r.calls[0].headers.apikey, "legacy.jwt.key");
  assert.equal(r.calls[0].headers.authorization, "Bearer legacy.jwt.key");
});

test("chiave nuova rifiutata: riprova con la classica", async () => {
  const r = await post(event("checkout.session.completed", session()), {
    replies: [{ status: 401, body: { message: "Invalid API key" } }, { status: 200, body: { linked: true, refunded: false } }],
  });
  assert.equal(r.status, 200);
  assert.equal(r.calls.length, 2);
  assert.equal(r.calls[1].headers.apikey, "legacy.jwt.key");
});

test("database in errore: risponde 500 così Stripe riprova", async () => {
  const r = await post(event("checkout.session.completed", session()), { replies: [{ status: 500, body: { message: "boom" } }] });
  assert.equal(r.status, 500);
  assert.equal(r.calls.length, 1);
});

test("database non configurato: 500, non «ok»", async () => {
  const r = await post(event("checkout.session.completed", session()), { env: { STRIPE_WEBHOOK_SECRET: SECRET } });
  assert.equal(r.status, 500);
});

test("cliente senza account: l'acquisto resta in attesa", async () => {
  const body = event("checkout.session.completed", session({ client_reference_id: null }));
  const r = await post(body, { replies: [{ status: 200, body: { linked: false, refunded: false } }] });
  assert.equal(r.json.result, "waiting for account");
  assert.equal(r.calls[0].body.p_user_id, null);
  assert.equal(r.calls[0].body.p_email, "Buyer@Example.com");
});

test("riferimento cliente che non è un account: ignorato, vale l'e-mail", async () => {
  const r = await post(event("checkout.session.completed", session({ client_reference_id: "'; drop table users;--" })));
  assert.equal(r.calls[0].body.p_user_id, null);
});

test("pagamento ancora in attesa (bonifico): niente accesso finché non arriva", async () => {
  const pending = await post(event("checkout.session.completed", session({ payment_status: "unpaid" })));
  assert.equal(pending.json.result, "ignored: not paid yet");
  assert.equal(pending.calls.length, 0);
  const arrived = await post(event("checkout.session.async_payment_succeeded", session()));
  assert.equal(arrived.json.result, "access granted");
  assert.equal(arrived.calls.length, 1);
});

test("acquisto gratuito con codice al 100%: registrato con l'identificativo della sessione", async () => {
  const body = event("checkout.session.completed", session({ payment_status: "no_payment_required", payment_intent: null, amount_total: 0 }));
  const r = await post(body);
  assert.equal(r.calls[0].body.p_external_id, "stripe:cs_live_a1B2c3");
  assert.equal(r.calls[0].body.p_note, "Stripe · Tutti i livelli · 12 mesi · 0.00 EUR · cs_live_a1B2c3");
});

test("Livello 2: 3 mesi di accesso al solo Livello 2", async () => {
  const r = await post(event("checkout.session.completed", session({ metadata: { twg: "l2_3m" }, amount_total: 2900 })));
  assert.equal(r.json.result, "access granted");
  assert.equal(r.calls[0].body.p_scope, "l2");
  assert.equal(r.calls[0].body.p_days, 92);
  assert.equal(r.calls[0].body.p_note, "Stripe · Livello 2 · 3 mesi · 29.00 EUR · cs_live_a1B2c3");
});

test("Livello 3: 6 mesi di accesso al solo Livello 3", async () => {
  const r = await post(event("checkout.session.completed", session({ metadata: { twg: "l3_6m" }, amount_total: 4900 })));
  assert.equal(r.calls[0].body.p_scope, "l3");
  assert.equal(r.calls[0].body.p_days, 184);
  assert.equal(r.calls[0].body.p_note, "Stripe · Livello 3 · 6 mesi · 49.00 EUR · cs_live_a1B2c3");
});

test("tutti i livelli: 12 mesi, con la nuova etichetta e con quella dei primi link", async () => {
  for (const twg of ["all_12m", "full_12m"]) {
    const r = await post(event("checkout.session.completed", session({ metadata: { twg } })));
    assert.equal(r.calls[0].body.p_days, 365);
    assert.equal(r.calls[0].body.p_scope, "all");
  }
});

test("3 e 6 mesi di calendario non superano mai i giorni concessi", async () => {
  let max3 = 0, max6 = 0;
  for (let d = new Date(Date.UTC(2026, 0, 1)); d < new Date(Date.UTC(2031, 0, 1)); d = new Date(d.getTime() + 864e5)) {
    const plus = (m) => { const x = new Date(d); x.setUTCMonth(x.getUTCMonth() + m); return Math.round((x - d) / 864e5); };
    max3 = Math.max(max3, plus(3)); max6 = Math.max(max6, plus(6));
  }
  assert.ok(max3 <= 92, `3 mesi = fino a ${max3} giorni`);
  assert.ok(max6 <= 184, `6 mesi = fino a ${max6} giorni`);
});

test("etichetta sconosciuta: nessun accesso regalato", async () => {
  for (const twg of ["l9_99m", "constructor", "__proto__", "", "L2_3M"]) {
    const r = await post(event("checkout.session.completed", session({ metadata: { twg }, payment_link: "plink_other" })));
    assert.equal(r.json.result, "ignored: another product", twg);
    assert.equal(r.calls.length, 0);
  }
});

test("link elencato con il suo prodotto", async () => {
  const env = { ...BASE_ENV, STRIPE_PAYMENT_LINKS: "plink_9, plink_2=l2_3m plink_3=nonsense" };
  const l2 = await post(event("checkout.session.completed", session({ metadata: {}, payment_link: "plink_2" })), { env });
  assert.equal(l2.calls[0].body.p_scope, "l2");
  const bad = await post(event("checkout.session.completed", session({ metadata: {}, payment_link: "plink_3" })), { env });
  assert.equal(bad.calls.length, 0);
});

test("un altro prodotto dello stesso conto Stripe: ignorato", async () => {
  const r = await post(event("checkout.session.completed", session({ metadata: {}, payment_link: "plink_other" })));
  assert.equal(r.json.result, "ignored: another product");
  assert.equal(r.calls.length, 0);
});

test("link riconosciuto dal suo identificativo, anche senza etichetta", async () => {
  const r = await post(event("checkout.session.completed", session({ metadata: {}, payment_link: "plink_2" })), {
    env: { ...BASE_ENV, STRIPE_PAYMENT_LINKS: "plink_9, plink_2" },
  });
  assert.equal(r.json.result, "access granted");
});

test("abbonamenti e altre modalità: ignorati", async () => {
  const r = await post(event("checkout.session.completed", session({ mode: "subscription" })));
  assert.equal(r.calls.length, 0);
});

test("pagamento di prova: ignorato, salvo permesso esplicito", async () => {
  const body = event("checkout.session.completed", session({ id: "cs_test_a1B2c3" }), { livemode: false });
  const off = await post(body);
  assert.equal(off.json.result, "ignored: test mode");
  assert.equal(off.calls.length, 0);
  const on = await post(body, { env: { ...BASE_ENV, STRIPE_ALLOW_TEST: "1" } });
  assert.equal(on.calls[0].body.p_note, "Stripe · Tutti i livelli · 12 mesi · 69.00 EUR · cs_test_a1B2c3 · PROVA");
});

test("valute senza decimali e con tre decimali", async () => {
  const yen = await post(event("checkout.session.completed", session({ amount_total: 10800, currency: "jpy" })));
  assert.equal(yen.calls[0].body.p_note, "Stripe · Tutti i livelli · 12 mesi · 10800 JPY · cs_live_a1B2c3");
  const kwd = await post(event("checkout.session.completed", session({ amount_total: 21500, currency: "kwd" })));
  assert.equal(kwd.calls[0].body.p_note, "Stripe · Tutti i livelli · 12 mesi · 21.500 KWD · cs_live_a1B2c3");
});

test("rimborso totale: l'accesso si chiude", async () => {
  const charge = { id: "ch_1", object: "charge", refunded: true, amount: 6900, amount_refunded: 6900, payment_intent: "pi_3Abc123" };
  const r = await post(event("charge.refunded", charge), { replies: [{ status: 200, body: 1 }] });
  assert.equal(r.json.result, "access closed");
  assert.deepEqual(r.calls[0].body, { p_external_id: "stripe:pi_3Abc123", p_note: `rimborsato il ${new Date((NOW - 2) * 1000).toISOString().slice(0, 10)}` });
  assert.equal(r.calls[0].url, "https://db.example.test/rest/v1/rpc/twg_stripe_mark_refunded");
});

test("rimborso parziale: l'accesso resta", async () => {
  const charge = { id: "ch_1", object: "charge", refunded: false, amount: 6900, amount_refunded: 1000, payment_intent: "pi_3Abc123" };
  const r = await post(event("charge.refunded", charge));
  assert.equal(r.json.result, "ignored: partial refund");
  assert.equal(r.calls.length, 0);
});

test("rimborso di un pagamento che non è un acquisto dell'app: nessun effetto", async () => {
  const charge = { id: "ch_9", object: "charge", refunded: true, payment_intent: { id: "pi_other99" } };
  const r = await post(event("charge.refunded", charge), { replies: [{ status: 200, body: 0 }] });
  assert.equal(r.json.result, "no matching purchase");
  assert.equal(r.calls[0].body.p_external_id, "stripe:pi_other99");
});

test("contestazione persa: l'accesso si chiude; vinta: resta", async () => {
  const lost = await post(event("charge.dispute.closed", { id: "dp_1", object: "dispute", status: "lost", payment_intent: "pi_3Abc123" }), { replies: [{ status: 200, body: 1 }] });
  assert.equal(lost.json.result, "access closed");
  assert.match(lost.calls[0].body.p_note, /^contestazione persa il \d{4}-\d{2}-\d{2}$/);
  const won = await post(event("charge.dispute.closed", { id: "dp_1", object: "dispute", status: "won", payment_intent: "pi_3Abc123" }));
  assert.equal(won.calls.length, 0);
});

test("eventi che non servono: risposta positiva, nessuna scrittura", async () => {
  const r = await post(event("payment_intent.created", { id: "pi_1", object: "payment_intent" }));
  assert.equal(r.status, 200);
  assert.equal(r.calls.length, 0);
});

test("cambio chiave: vale anche la seconda chiave configurata", async () => {
  const body = event("checkout.session.completed", session());
  const r = await post(body, { env: { ...BASE_ENV, STRIPE_WEBHOOK_SECRET: `${OTHER}, ${SECRET}` } });
  assert.equal(r.status, 200);
  const r2 = await post(body, { env: { ...BASE_ENV, STRIPE_WEBHOOK_SECRET: `${OTHER}\n${SECRET}` }, sig: sign(body, OTHER) });
  assert.equal(r2.status, 200);
});

test("più firme nell'intestazione: ne basta una valida", async () => {
  const body = event("checkout.session.completed", session());
  const good = sign(body).split(",v1=")[1];
  const r = await post(body, { sig: `t=${NOW},v1=${"0".repeat(64)},v1=${good},v0=ignored` });
  assert.equal(r.status, 200);
});

test("testo con accenti: la firma è verificata sui byte esatti", async () => {
  const body = event("checkout.session.completed", session({ customer_details: { email: "zoë@example.com", name: "Zoë 葡萄 🍇" } }));
  const r = await post(body);
  assert.equal(r.status, 200);
  assert.equal(r.calls[0].body.p_email, "zoë@example.com");
});

test("contenuto troppo grande o vuoto: rifiutato", async () => {
  const big = "x".repeat(600 * 1024);
  assert.equal((await post(big)).status, 413);
  const d = db();
  const res = await handle(new Request(URL_, { method: "POST", headers: { "stripe-signature": sign("") } }), BASE_ENV, d.deps);
  assert.equal(res.status, 400);
});

test("firmato ma non è un evento Stripe: rifiutato", async () => {
  for (const body of ["not json", JSON.stringify({ hello: "world" }), JSON.stringify({ object: "event", type: "x" })]) {
    assert.equal((await post(body)).status, 400);
  }
});

test("altri metodi: non ammessi", async () => {
  const d = db();
  const res = await handle(new Request(URL_, { method: "PUT", body: "{}" }), BASE_ENV, d.deps);
  assert.equal(res.status, 405);
});

let failed = 0;
for (const [name, fn] of tests) {
  try { await fn(); console.log(`ok   ${name}`); }
  catch (e) { failed++; console.log(`FAIL ${name}\n     ${String(e && e.message).split("\n").join("\n     ")}`); }
}
console.log(`\n${tests.length - failed}/${tests.length} prove superate`);
process.exit(failed ? 1 : 0);
