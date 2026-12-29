// Il ritorno dal pagamento: chi ha appena pagato trova l'accesso aperto, senza dover creare un profilo.
// Stripe riporta all'app con la ricevuta (…/app/?cs=cs_…#paid); l'app la presenta al database (twg_claim_purchase).
//
//   python3 -m http.server 8765 --bind 127.0.0.1        (dalla cartella principale del sito)
//   node tools/tests/paid-return-test.js [parola]       (con una parola: solo le prove che la contengono)
//
// Nessuna rete: le risposte del database sono finte e decise da ogni prova; ogni altra richiesta esterna è bloccata.
const { chromium } = require(process.env.PLAYWRIGHT || '/opt/npm-tools/node_modules/playwright');
const assert = require('assert/strict');
const fs = require('fs');
const path = require('path');
const BASE = process.env.TWG_BASE || 'http://127.0.0.1:8765';
const SRC = fs.readFileSync(process.env.TWG_PAYWALL_SRC || path.join(__dirname, '../../app/paywall.js'), 'utf8');
const HTML = process.env.TWG_INDEX_SRC ? fs.readFileSync(process.env.TWG_INDEX_SRC, 'utf8') : null;   // per provare una copia modificata della pagina
const DB = 'https://tetvfgpdxwkmfdxxadxa.supabase.co';
const KEY = 'sb-tetvfgpdxwkmfdxxadxa-auth-token';
const CS = 'cs_test_a1B2c3D4e5F6g7H8i9J0k1L2m3N4';
const FUTURE = new Date(Date.now() + 80 * 864e5).toISOString();
const ON = { on: true, free: { q: 50, open: 1, pods: 2, films: 2, mock: 10 }, products: {
  l2: { months: 3, amount: { eur: 29, usd: 29 }, price: { default: '29 €', en: '$29' }, link: 'https://buy.stripe.com/test_L2' },
  l3: { months: 6, amount: { eur: 49, usd: 49 }, price: { default: '49 €', en: '$49' }, link: 'https://buy.stripe.com/test_L3' },
  all: { months: 12, amount: { eur: 69, usd: 69 }, price: { default: '69 €', en: '$69' }, link: 'https://buy.stripe.com/test_ALL' } } };
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url');
function fakeSession() {
  const exp = Math.floor(Date.now() / 1000) + 3600, id = '11111111-2222-4333-8444-555555555555';
  return { access_token: b64({ alg: 'HS256', typ: 'JWT' }) + '.' + b64({ sub: id, role: 'authenticated', aud: 'authenticated', exp }) + '.sig', token_type: 'bearer', expires_in: 3600, expires_at: exp, refresh_token: 'fake-refresh',
    user: { id, aud: 'authenticated', role: 'authenticated', email: 'x@example.com', app_metadata: {}, user_metadata: {}, created_at: new Date().toISOString() } };
}
let browser;

// answers: le risposte del database a twg_claim_purchase, una per chiamata (l'ultima vale per tutte le successive)
async function open({ level = null, lang = 'it', paywall = null, search = '', hash = '', answers = [], purchases = [], signedIn = false, store = {} } = {}) {
  const ctx = await browser.newContext({ viewport: { width: 420, height: 900 }, timezoneId: 'Europe/Rome' });
  const page = await ctx.newPage(); const errors = [], claims = [], outside = [];
  page.on('pageerror', e => errors.push(String(e.message || e).slice(0, 300)));
  await page.route('**/*', route => {
    const req = route.request(), u = req.url();
    if (/\/app\/paywall\.js/.test(u)) return route.fulfill({ contentType: 'application/javascript', body: 'window.TWG_CONFIG.paywall=' + JSON.stringify(paywall || { on: false }) + ';\n' + SRC });   // senza indicazione: interruttore spento
    if (HTML && /\/app\/(index\.html)?(\?[^#]*)?$/.test(u.replace(BASE, ''))) return route.fulfill({ contentType: 'text/html; charset=utf-8', body: HTML });
    if (u.startsWith(BASE + '/')) return route.continue();
    if (u.startsWith(DB + '/')) {
      if (req.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: CORS, body: '' });
      if (u.includes('/rest/v1/rpc/twg_claim_purchase')) {
        let body = {}; try { body = JSON.parse(req.postData() || '{}'); } catch (e) {}
        claims.push({ session: body.p_session, check: body.p_check, auth: (req.headers().authorization || '').slice(0, 30), at: Date.now() });
        const a = answers.length ? answers[Math.min(claims.length - 1, answers.length - 1)] : { ok: false, why: 'pending' };
        return route.fulfill({ status: 200, headers: Object.assign({ 'content-type': 'application/json' }, CORS), body: JSON.stringify(a) });
      }
      if (u.includes('/rest/v1/purchases')) return route.fulfill({ status: 200, headers: Object.assign({ 'content-type': 'application/json' }, CORS), body: JSON.stringify(purchases) });
      return route.fulfill({ status: 200, headers: Object.assign({ 'content-type': 'application/json' }, CORS), body: req.method() === 'GET' ? '[]' : '{}' });
    }
    outside.push(u); return route.abort();
  });
  await page.addInitScript(({ level, lang, store, session, KEY }) => {
    try {
      if (!sessionStorage.getItem('__seeded')) {
        sessionStorage.setItem('__seeded', '1');
        if (level) localStorage.setItem('twg-level', level);
        localStorage.setItem('wset3-lang', lang); localStorage.setItem('wset3-onb', '1');
        if (session) localStorage.setItem(KEY, JSON.stringify(session));
        for (const k in store) localStorage.setItem(k, store[k]);
      }
    } catch (e) {}
    window.twgTrack = () => {};
  }, { level, lang, store, session: signedIn ? fakeSession() : null, KEY });
  await page.goto(BASE + '/app/' + search + hash, { waitUntil: 'load', timeout: 120000 });
  await page.evaluate(() => { const b = document.querySelector('.exdlg [data-exok]'); if (b) b.click(); });
  const state = () => page.evaluate(() => {
    const ls = k => localStorage.getItem(k); let pro = null; try { pro = JSON.parse(ls('wset3-pro') || 'null'); } catch (e) {}
    const ban = document.getElementById('buyban');
    return { dialog: !!document.getElementById('acct-bg'), banner: ban && ban.classList.contains('on') ? ban.textContent : '', pro, receipt: ls('wset3-claim'), pending: ls('wset3-claim-try'), after: ls('wset3-buy-after'),
      url: location.pathname + location.search + location.hash, active: typeof gPro === 'function' ? !!gPro() : null, view: typeof view !== 'undefined' ? view : null,
      keep: !!document.querySelector('.pwkeep'), main: (document.getElementById('main') || {}).innerText || '' };
  });
  const until = async (fn, ms = 12000) => { const t0 = Date.now(); for (;;) { const s = await state(); if (fn(s)) return s; if (Date.now() - t0 > ms) return s; await page.waitForTimeout(250); } };
  return { ctx, page, errors, claims, outside, state, until, text: k => page.evaluate(k => t(k), k), close: () => ctx.close() };
}
const tests = [];
const test = (name, fn) => tests.push([name, fn]);
const OK_ALL = { ok: true, scope: 'all', expires_at: FUTURE, account: false };

test('spento · chi torna dal pagamento senza account trova l\'accesso aperto, e nessuno gli chiede il profilo', async () => {
  const s = await open({ search: '?cs=' + CS, hash: '#paid', answers: [OK_ALL] });
  const st = await s.until(x => x.banner && x.pro && x.pro.until);
  assert.equal(st.banner, await s.text('paidOk'));
  assert.equal(st.dialog, false, 'la finestra dell\'account non deve aprirsi');
  assert.equal(st.pro.until, FUTURE); assert.equal(st.pro.dev, 1); assert.deepEqual(st.pro.sc, { all: FUTURE });
  assert.equal(st.active, true); assert.equal(st.receipt, CS); assert.equal(st.pending, null); assert.equal(st.after, null);
  assert.equal(st.url, '/app/', 'la ricevuta non deve restare nell\'indirizzo');
  assert.deepEqual(s.claims.map(c => [c.session, c.check]), [[CS, false]]);
  await s.page.waitForTimeout(3500);                                    // nemmeno dopo: niente finestra, niente seconda richiesta
  const later = await s.state(); assert.equal(later.dialog, false); assert.equal(s.claims.length, 1);
  assert.deepEqual(s.errors, []); await s.close();
});
test('spento · ricaricando la pagina dopo l\'apertura non succede niente', async () => {
  const s = await open({ search: '?cs=' + CS, hash: '#paid', answers: [OK_ALL] });
  await s.until(x => x.pro && x.pro.until);
  await s.page.reload({ waitUntil: 'load' }); await s.page.waitForTimeout(4000);
  const st = await s.state();
  assert.equal(st.dialog, false); assert.equal(st.active, true); assert.equal(st.banner, ''); assert.equal(s.claims.length, 1, 'nessuna nuova richiesta al database');
  assert.deepEqual(s.errors, []); await s.close();
});
test('acceso · Livello 2 comprato senza account: aperto il 2, chiuso il 3; nel profilo un invito, non una finestra', async () => {
  const s = await open({ level: '2', paywall: ON, search: '?cs=' + CS, hash: '#paid', answers: [{ ok: true, scope: 'l2', expires_at: FUTURE, account: false }] });
  const st = await s.until(x => x.banner && x.pro && x.pro.sc);
  assert.equal(st.banner, 'Livello 2 sbloccato 🎉 Buono studio!'); assert.equal(st.dialog, false); assert.equal(st.active, true);
  assert.deepEqual(st.pro.sc, { l2: FUTURE }); assert.equal(st.pro.until, FUTURE); assert.equal(st.view, 'profile');
  assert.match(st.main, /Attivo fino al/); assert.doesNotMatch(st.main, /Sblocca il Livello 2/);
  assert.equal(st.keep, true, 'manca l\'invito a creare il profilo');
  const card = await s.page.evaluate(() => { const k = document.querySelector('.pwkeep'); return { inside: !!(k && k.closest('.buyc.on')), tag: k && k.tagName, text: k && k.textContent }; });
  assert.deepEqual(card, { inside: true, tag: 'SMALL', text: 'Per ritrovarlo su altri dispositivi, crea il profilo con l\'e-mail del pagamento.' }, 'l\'invito è una riga nella scheda, non un pulsante né una finestra');
  // lo stesso dispositivo, passando al Livello 3: lì l'accesso non vale
  await s.page.evaluate(() => { localStorage.setItem('twg-level', '3'); }); await s.page.goto(BASE + '/app/', { waitUntil: 'load' }); await s.page.waitForTimeout(1200);
  const l3 = await s.page.evaluate(() => { quiz = null; view = 'profile'; render(); return { active: !!gPro(), offer: (document.querySelector('#main .buygo') || {}).textContent || '' }; });
  assert.equal(l3.active, false); assert.match(l3.offer.replace(/\u00a0/g, ' '), /^Sblocca il Livello 3 · 49 €$/);
  assert.deepEqual(s.errors, []); await s.close();
});
test('la conferma di Stripe arriva qualche secondo dopo: l\'app aspetta e poi apre', async () => {
  const s = await open({ search: '?cs=' + CS, hash: '#paid', answers: [{ ok: false, why: 'pending' }, { ok: false, why: 'pending' }, OK_ALL] });
  const early = await s.until(x => !!x.banner, 4000);
  assert.equal(early.banner, await s.text('paidWait')); assert.equal(early.dialog, false);
  const st = await s.until(x => x.pro && x.pro.until, 14000);
  assert.equal(st.banner, await s.text('paidOk')); assert.equal(st.dialog, false); assert.equal(s.claims.length, 3);
  const gaps = s.claims.slice(1).map((c, i) => c.at - s.claims[i].at);
  assert.ok(gaps.every(g => g > 2000), 'due richieste troppo vicine (' + gaps.join(', ') + ' ms): ogni richiesta in più consuma una delle tre aperture');
  assert.deepEqual(s.errors, []); await s.close();
});
test('ricevuta già usata su troppi dispositivi: si torna a chiedere di entrare o creare il profilo', async () => {
  const s = await open({ search: '?cs=' + CS, hash: '#paid', answers: [{ ok: false, why: 'used' }] });
  const st = await s.until(x => x.dialog);
  assert.equal(st.dialog, true); assert.equal(st.banner, await s.text('paidAcc')); assert.equal(st.after, 'paid');
  assert.equal(st.receipt, null); assert.equal(st.pending, null); assert.equal(st.active, false); assert.equal(s.claims.length, 1);
  assert.deepEqual(s.errors, []); await s.close();
});
test('senza ricevuta e senza account (link di prima): come prima, si chiede il profilo', async () => {
  const s = await open({ hash: '#paid', answers: [OK_ALL] });
  const st = await s.until(x => x.dialog);
  assert.equal(st.dialog, true); assert.equal(st.banner, await s.text('paidAcc')); assert.equal(s.claims.length, 0);
  assert.deepEqual(s.errors, []); await s.close();
});
test('una ricevuta scritta male viene ignorata e tolta dall\'indirizzo', async () => {
  const s = await open({ search: '?cs=%3Cscript%3E', hash: '#paid', answers: [OK_ALL] });
  const st = await s.until(x => x.dialog);
  assert.equal(st.url, '/app/'); assert.equal(s.claims.length, 0); assert.equal(st.pending, null);
  assert.deepEqual(s.errors, []); await s.close();
});
test('conferma arrivata tardi: alla riapertura dell\'app l\'accesso si apre da solo', async () => {
  const s = await open({ store: { 'wset3-claim-try': JSON.stringify({ cs: CS, t: Date.now() - 10 * 60000 }) }, answers: [OK_ALL] });
  const st = await s.until(x => x.pro && x.pro.until, 9000);
  assert.equal(st.banner, await s.text('paidOk')); assert.equal(st.dialog, false); assert.equal(st.receipt, CS); assert.equal(st.pending, null);
  assert.deepEqual(s.claims.map(c => [c.session, c.check]), [[CS, false]]);
  // una ricevuta in sospeso più vecchia di due giorni non viene più provata
  const old = await open({ store: { 'wset3-claim-try': JSON.stringify({ cs: CS, t: Date.now() - 3 * 864e5 }) }, answers: [OK_ALL] });
  await old.page.waitForTimeout(4500); assert.equal(old.claims.length, 0); assert.equal((await old.state()).pending, null);
  assert.deepEqual(s.errors.concat(old.errors), []); await s.close(); await old.close();
});
test('ricontrollo: un rimborso chiude l\'accesso sul dispositivo; un accesso valido resta', async () => {
  const stale = JSON.stringify({ until: FUTURE, chk: Date.now() - 7 * 3600000, sc: { all: FUTURE }, dev: 1 });
  const r = await open({ store: { 'wset3-pro': stale, 'wset3-claim': CS }, answers: [{ ok: false, why: 'refunded' }] });
  const st = await r.until(x => x.pro && !x.pro.until, 9000);
  assert.equal(st.active, false); assert.equal(st.receipt, null); assert.deepEqual(r.claims.map(c => [c.session, c.check]), [[CS, true]]);
  const v = await open({ store: { 'wset3-pro': stale, 'wset3-claim': CS }, answers: [OK_ALL] });
  const ok = await v.until(x => x.pro && x.pro.chk > Date.now() - 60000, 9000);
  assert.equal(ok.active, true); assert.equal(ok.receipt, CS); assert.equal(ok.pro.dev, 1); assert.deepEqual(v.claims.map(c => c.check), [true]);
  // controllato da poco: nessuna richiesta
  const fresh = await open({ store: { 'wset3-pro': JSON.stringify({ until: FUTURE, chk: Date.now() - 3600000, sc: { all: FUTURE }, dev: 1 }), 'wset3-claim': CS }, answers: [OK_ALL] });
  await fresh.page.waitForTimeout(4500); assert.equal(fresh.claims.length, 0); assert.equal((await fresh.state()).active, true);
  assert.deepEqual(r.errors.concat(v.errors, fresh.errors), []); await r.close(); await v.close(); await fresh.close();
});
test('chi è entrato con il suo account: l\'acquisto diventa suo e la ricevuta non resta sul dispositivo', async () => {
  const s = await open({ level: '3', paywall: ON, signedIn: true, search: '?cs=' + CS, hash: '#paid',
    answers: [{ ok: true, scope: 'l3', expires_at: FUTURE, account: true }], purchases: [{ expires_at: FUTURE, scope: 'l3' }] });
  const st = await s.until(x => x.banner && x.pro && x.pro.sc && x.pro.sc.l3);
  assert.equal(st.banner, 'Livello 3 sbloccato 🎉 Buono studio!'); assert.equal(st.dialog, false); assert.equal(st.active, true);
  assert.equal(st.receipt, null); assert.equal(st.pending, null); assert.ok(!st.pro.dev, 'non è un accesso del solo dispositivo'); assert.equal(st.keep, false);
  assert.ok(s.claims.length >= 1); assert.ok(s.claims.every(c => c.session === CS && c.check === false));
  assert.ok(s.claims.every(c => /^Bearer eyJ/.test(c.auth)), 'la richiesta deve partire con l\'accesso della persona');
  assert.deepEqual(s.errors, []); await s.close();
});
test('entrando dopo aver comprato senza account: la ricevuta lega l\'acquisto all\'account', async () => {
  const s = await open({ signedIn: true, store: { 'wset3-claim': CS, 'wset3-pro': JSON.stringify({ until: FUTURE, chk: Date.now(), sc: { all: FUTURE }, dev: 1 }) },
    answers: [{ ok: true, scope: 'all', expires_at: FUTURE, account: true }], purchases: [{ expires_at: FUTURE, scope: 'all' }] });
  const st = await s.until(x => x.receipt === null, 9000);
  assert.equal(st.receipt, null); assert.equal(st.active, true); assert.equal(st.dialog, false);
  assert.ok(s.claims.length >= 1 && s.claims[0].check === false);
  assert.deepEqual(s.errors, []); await s.close();
});

(async () => {
  browser = await chromium.launch({ args: ['--no-sandbox'] });
  let failed = 0, run = 0; const only = process.argv[2];
  for (const [name, fn] of tests) {
    if (only && !name.includes(only)) continue; run++;
    try { await fn(); console.log('ok   ' + name); }
    catch (e) { failed++; console.log('FAIL ' + name + '\n     ' + String(e && e.message).split('\n').slice(0, 6).join('\n     ')); }
  }
  await browser.close();
  console.log(`\n${run - failed}/${run} prove superate`);
  process.exit(failed ? 1 : 0);
})();
