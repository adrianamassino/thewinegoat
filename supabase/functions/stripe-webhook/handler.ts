// The Wine Goat — Stripe → Supabase: la logica (senza dipendenze esterne).
// Gira su Supabase (vedi index.ts) e nelle prove automatiche con Node (vedi test.mjs).
//
// Cosa fa, in breve:
//   pagamento riuscito su un link Stripe → una riga in public.purchases: cosa sblocca (un livello o tutto) e fino a quando
//   rimborso totale o contestazione persa → la riga viene segnata «rimborsato», l'accesso si chiude
// Accetta solo messaggi firmati da Stripe (chiave STRIPE_WEBHOOK_SECRET nei segreti di Supabase).

export type Env = Record<string, string | undefined>;

export interface Deps {
  fetch: (input: string, init?: RequestInit) => Promise<Response>;
  now: () => number; // millisecondi
  log: (message: string) => void;
}

// I prodotti in vendita. Ogni link di pagamento porta l'etichetta (metadata) twg = una di queste chiavi.
// I giorni sono arrotondati per eccesso: 3 mesi non sono mai più di 92 giorni, 6 mesi mai più di 184.
type Product = { scope: "all" | "l2" | "l3"; days: number; label: string };
const PRODUCTS: Record<string, Product> = {
  full_12m: { scope: "all", days: 365, label: "Tutti i livelli · 12 mesi" }, // etichetta dei primi link
  all_12m: { scope: "all", days: 365, label: "Tutti i livelli · 12 mesi" },
  l2_3m: { scope: "l2", days: 92, label: "Livello 2 · 3 mesi" },
  l3_6m: { scope: "l3", days: 184, label: "Livello 3 · 6 mesi" },
};
const TOLERANCE_S = 300; // un messaggio più vecchio di 5 minuti viene rifiutato
const MAX_BODY = 512 * 1024;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const ID = /^[A-Za-z0-9_]{6,200}$/;
const SESSION = /^cs_[A-Za-z0-9_]{10,250}$/;
const ZERO_DECIMAL = new Set(["bif", "clp", "djf", "gnf", "jpy", "kmf", "krw", "mga", "pyg", "rwf", "ugx", "vnd", "vuv", "xaf", "xof", "xpf"]);
const THREE_DECIMAL = new Set(["bhd", "jod", "kwd", "omr", "tnd"]);

const enc = new TextEncoder();

function json(status: number, body: Record<string, unknown>): Response {
  return new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
}

function list(value: string | undefined): string[] {
  return String(value || "").split(/[\s,;]+/).filter(Boolean);
}

// Più chiavi separate da virgola o spazio: serve quando si cambia chiave o si aggiunge l'ambiente di prova.
function signingSecrets(env: Env): string[] {
  return list(env.STRIPE_WEBHOOK_SECRET).filter((s) => s.startsWith("whsec_") && s.length > 12);
}

// Le chiavi del database le mette Supabase nell'ambiente della funzione: non passano mai da qui in chiaro.
// Chiavi nuove (sb_secret_…): solo intestazione apikey. Vecchia service_role: apikey + Authorization.
function dbHeaders(env: Env): Record<string, string>[] {
  const out: Record<string, string>[] = [];
  try {
    const keys = JSON.parse(env.SUPABASE_SECRET_KEYS || "{}");
    const key = keys && (keys.default || Object.values(keys)[0]);
    if (typeof key === "string" && key) out.push({ apikey: key });
  } catch (_e) { /* formato inatteso: si usa la chiave classica */ }
  const legacy = env.SUPABASE_SERVICE_ROLE_KEY;
  if (legacy) out.push({ apikey: legacy, authorization: `Bearer ${legacy}` });
  return out;
}

async function rpc(env: Env, deps: Deps, fn: string, args: Record<string, unknown>): Promise<{ ok: boolean; status: number; data: unknown }> {
  const base = String(env.SUPABASE_URL || "").replace(/\/+$/, "");
  const candidates = dbHeaders(env);
  if (!base || !candidates.length) return { ok: false, status: 0, data: null };
  let status = 0;
  let data: unknown = null;
  for (const headers of candidates) {
    const res = await deps.fetch(`${base}/rest/v1/rpc/${fn}`, {
      method: "POST",
      headers: { ...headers, "content-type": "application/json" },
      body: JSON.stringify(args),
    });
    status = res.status;
    const text = await res.text();
    try { data = text ? JSON.parse(text) : null; } catch (_e) { data = null; }
    if (res.ok) return { ok: true, status, data };
    if (status !== 401 && status !== 403) break; // con un'altra chiave non cambierebbe
  }
  return { ok: false, status, data };
}

function parseSignature(header: string): { t: string; v1: string[] } {
  const out = { t: "", v1: [] as string[] };
  for (const part of header.split(",")) {
    const i = part.indexOf("=");
    if (i < 0) continue;
    const k = part.slice(0, i).trim();
    const v = part.slice(i + 1).trim();
    if (k === "t") out.t = v;
    else if (k === "v1") out.v1.push(v.toLowerCase());
  }
  return out;
}

async function hmacHex(secret: string, t: string, body: Uint8Array): Promise<string> {
  const head = enc.encode(`${t}.`);
  const signed = new Uint8Array(head.length + body.length);
  signed.set(head, 0);
  signed.set(body, head.length);
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const mac = new Uint8Array(await crypto.subtle.sign("HMAC", key, signed));
  let hex = "";
  for (const b of mac) hex += b.toString(16).padStart(2, "0");
  return hex;
}

function sameText(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function idOf(value: unknown): string {
  if (typeof value === "string") return value;
  if (value && typeof value === "object" && typeof (value as { id?: unknown }).id === "string") return (value as { id: string }).id;
  return "";
}

function money(amount: unknown, currency: unknown): string {
  const cur = String(currency || "").toLowerCase();
  const n = Number(amount);
  if (!cur || !Number.isFinite(n)) return "";
  const digits = ZERO_DECIMAL.has(cur) ? 0 : THREE_DECIMAL.has(cur) ? 3 : 2;
  return `${(n / 10 ** digits).toFixed(digits)} ${cur.toUpperCase()}`;
}

// Quale prodotto di The Wine Goat è stato comprato? Nessuno = un altro prodotto dello stesso conto Stripe: si ignora.
// Di norma decide l'etichetta del link; in alternativa il segreto STRIPE_PAYMENT_LINKS elenca gli identificativi dei
// link, da soli (= tutti i livelli) o seguiti dal prodotto: «plink_abc=l2_3m, plink_def».
// deno-lint-ignore no-explicit-any
function productOf(session: any, env: Env): Product | null {
  const tag = session.metadata && session.metadata.twg;
  if (typeof tag === "string" && Object.prototype.hasOwnProperty.call(PRODUCTS, tag)) return PRODUCTS[tag];
  if (typeof session.payment_link !== "string") return null;
  for (const entry of list(env.STRIPE_PAYMENT_LINKS)) {
    const [id, key] = entry.split("=");
    if (id !== session.payment_link) continue;
    const k = key || "all_12m";
    return Object.prototype.hasOwnProperty.call(PRODUCTS, k) ? PRODUCTS[k] : null;
  }
  return null;
}

export async function handle(req: Request, env: Env, deps: Deps): Promise<Response> {
  const secrets = signingSecrets(env);

  // Controllo «sei viva?»: non rivela nessun dato, dice solo se la funzione è pronta.
  if (req.method === "GET" || req.method === "HEAD") {
    const ready = secrets.length > 0 && dbHeaders(env).length > 0 && !!env.SUPABASE_URL;
    const body: Record<string, unknown> = { ok: true, ready, signing_key: secrets.length > 0 };
    if (new URL(req.url).searchParams.get("check") === "1") {
      const probe = await rpc(env, deps, "twg_stripe_mark_refunded", { p_external_id: "stripe:healthcheck_none" });
      body.database = probe.ok && probe.data === 0;
    }
    return json(200, body);
  }
  if (req.method !== "POST") return json(405, { error: "method not allowed" });
  if (!secrets.length) return json(503, { error: "not configured" });

  const header = req.headers.get("stripe-signature") || "";
  if (!header) return json(400, { error: "missing signature" });
  if (Number(req.headers.get("content-length") || 0) > MAX_BODY) return json(413, { error: "too large" });
  const raw = new Uint8Array(await req.arrayBuffer());
  if (raw.byteLength > MAX_BODY) return json(413, { error: "too large" });
  if (!raw.byteLength) return json(400, { error: "empty body" });

  const sig = parseSignature(header);
  const t = Number(sig.t);
  if (!/^\d{1,12}$/.test(sig.t) || !sig.v1.length) return json(400, { error: "bad signature header" });
  let valid = false;
  for (const secret of secrets) {
    const mac = await hmacHex(secret, sig.t, raw);
    for (const candidate of sig.v1) if (sameText(candidate, mac)) valid = true;
  }
  if (!valid) return json(400, { error: "signature mismatch" });
  if (Math.abs(deps.now() / 1000 - t) > TOLERANCE_S) return json(400, { error: "timestamp outside tolerance" });

  // deno-lint-ignore no-explicit-any
  let ev: any;
  try { ev = JSON.parse(new TextDecoder().decode(raw)); } catch (_e) { return json(400, { error: "bad json" }); }
  const obj = ev && ev.data && ev.data.object;
  if (!ev || ev.object !== "event" || typeof ev.type !== "string" || !obj || typeof obj !== "object") {
    return json(400, { error: "not a stripe event" });
  }
  const type: string = ev.type;
  const done = (result: string, status = 200): Response => {
    deps.log(`stripe ${idOf(ev)} ${type}: ${result}`);
    return json(status, status < 300 ? { ok: true, result } : { error: result });
  };

  const live = ev.livemode === true;
  if (!live && env.STRIPE_ALLOW_TEST !== "1") return done("ignored: test mode");
  const when = new Date((Number(ev.created) || Math.floor(deps.now() / 1000)) * 1000);
  const day = when.toISOString().slice(0, 10);

  // 1. Pagamento riuscito ---------------------------------------------------------------------------------
  if (type === "checkout.session.completed" || type === "checkout.session.async_payment_succeeded") {
    if (obj.object !== "checkout.session" || obj.mode !== "payment") return done("ignored: not a one-time payment");
    const product = productOf(obj, env);
    if (!product) return done("ignored: another product");
    // bonifici e simili arrivano prima come «in attesa»: l'accesso parte solo quando il denaro è arrivato
    if (obj.payment_status !== "paid" && obj.payment_status !== "no_payment_required") return done("ignored: not paid yet");

    const pi = idOf(obj.payment_intent);
    const ref = ID.test(pi) ? pi : idOf(obj);
    if (!ID.test(ref)) return done("bad session id", 400);
    const uid = typeof obj.client_reference_id === "string" && UUID.test(obj.client_reference_id) ? obj.client_reference_id.toLowerCase() : null;
    const email = (obj.customer_details && obj.customer_details.email) || obj.customer_email || null;
    const note = ["Stripe", product.label, money(obj.amount_total, obj.currency), idOf(obj), live ? "" : "PROVA"].filter(Boolean).join(" · ");

    const r = await rpc(env, deps, "twg_stripe_record_purchase", {
      p_external_id: `stripe:${ref}`,
      p_user_id: uid,
      p_email: typeof email === "string" ? email : null,
      p_paid_at: when.toISOString(),
      p_days: product.days,
      p_note: note,
      p_scope: product.scope, // sempre indicato: nel database restano anche le versioni precedenti della funzione
      // la sessione di pagamento: al ritorno da Stripe l'app la presenta per aprire subito l'accesso (twg_claim_purchase)
      p_session: SESSION.test(idOf(obj)) ? idOf(obj) : null,
    });
    if (!r.ok) return done(`database error ${r.status}`, 500); // Stripe riprova da solo
    const row = (r.data || {}) as { linked?: boolean; refunded?: boolean };
    return done(row.refunded ? "already refunded" : row.linked ? "access granted" : "waiting for account");
  }

  // 2. Rimborso totale ------------------------------------------------------------------------------------
  if (type === "charge.refunded") {
    if (obj.object !== "charge" || obj.refunded !== true) return done("ignored: partial refund");
    const pi = idOf(obj.payment_intent);
    if (!ID.test(pi)) return done("ignored: no payment reference");
    const r = await rpc(env, deps, "twg_stripe_mark_refunded", { p_external_id: `stripe:${pi}`, p_note: `rimborsato il ${day}` });
    if (!r.ok) return done(`database error ${r.status}`, 500);
    return done(Number(r.data) > 0 ? "access closed" : "no matching purchase");
  }

  // 3. Contestazione persa (la banca ha ripreso il denaro) -----------------------------------------------
  if (type === "charge.dispute.closed") {
    if (obj.object !== "dispute" || obj.status !== "lost") return done("ignored: dispute not lost");
    const pi = idOf(obj.payment_intent);
    if (!ID.test(pi)) return done("ignored: no payment reference");
    const r = await rpc(env, deps, "twg_stripe_mark_refunded", { p_external_id: `stripe:${pi}`, p_note: `contestazione persa il ${day}` });
    if (!r.ok) return done(`database error ${r.status}`, 500);
    return done(Number(r.data) > 0 ? "access closed" : "no matching purchase");
  }

  return done("ignored: event not used");
}
