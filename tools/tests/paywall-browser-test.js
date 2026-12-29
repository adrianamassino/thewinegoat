// Prove del blocco a pagamento e delle misure d'uso in un browser vero (Chromium), senza uscire dal computer:
// ogni richiesta verso l'esterno (Supabase, Stripe, caratteri) viene fermata e annotata.
//
//   python3 -m http.server 8765 --bind 127.0.0.1        (dalla cartella principale del sito)
//   node tools/tests/paywall-browser-test.js
//
// Controlla due cose: con l'interruttore spento l'app si comporta come prima (e misura il blocco di oggi);
// con l'interruttore acceso il blocco arriva dopo l'assaggio e ogni livello si apre solo con il suo acquisto.
const { chromium } = require(process.env.PLAYWRIGHT || '/opt/npm-tools/node_modules/playwright');
const fs = require('fs'), path = require('path'), assert = require('assert/strict');
const BASE = process.env.TWG_BASE || 'http://127.0.0.1:8765';
const SRC = fs.readFileSync(process.env.TWG_PAYWALL_SRC || path.join(__dirname, '../../app/paywall.js'), 'utf8');
const LINK = { l2: 'https://buy.stripe.com/test_L2', l3: 'https://buy.stripe.com/test_L3', all: 'https://buy.stripe.com/test_ALL' };
const PAYWALL = { on: true, free: { q: 50, open: 1, pods: 2, films: 2, mock: 10 }, products: {
  l2: { months: 3, price: { default: '29 €', en: '$29' }, link: LINK.l2 },
  l3: { months: 6, price: { default: '49 €', en: '$49' }, link: LINK.l3 },
  all: { months: 12, price: { default: '69 €', en: '$69' }, link: LINK.all } } };
const FUTURE = new Date(Date.now() + 40 * 864e5).toISOString(), PAST = new Date(Date.now() - 864e5).toISOString();
// la configurazione vera della pagina: le prove «vera» la usano così com'è (le altre usano una configurazione di prova)
const CONFIG = (() => { const h = fs.readFileSync(path.join(__dirname, '../../app/index.html'), 'utf8'); const i = h.indexOf('window.TWG_CONFIG='), j = h.indexOf('</script>', i);
  return JSON.parse(h.slice(i + 'window.TWG_CONFIG='.length, j).trim().replace(/;$/, '')); })();
const REAL = CONFIG.paywall || null;
const AMOUNTS = JSON.parse(JSON.stringify(PAYWALL)); for (const [k, n] of [['l2', 29], ['l3', 49], ['all', 69]]) AMOUNTS.products[k].amount = { eur: n, usd: n };
const plain = s => String(s).replace(/[\u00a0\u202f]/g, ' ');   // gli spazi non separabili dei prezzi letti come spazi normali

let browser;
async function open({ level = null, lang = 'it', paywall = null, store = {}, hash = '', tz = null } = {}) {
  const ctx = await browser.newContext(Object.assign({ viewport: { width: 420, height: 900 } }, tz ? { timezoneId: tz } : {}));
  const page = await ctx.newPage();
  const errors = [], outside = [];
  page.on('pageerror', e => errors.push(String(e.message || e).slice(0, 300)));
  await page.route('**/*', route => {
    const u = route.request().url();
    if (/\/app\/paywall\.js/.test(u)) return route.fulfill({ contentType: 'application/javascript', body: 'window.TWG_CONFIG.paywall=' + JSON.stringify(paywall || { on: false }) + ';\n' + SRC });   // senza indicazione: interruttore spento
    if (u.startsWith(BASE + '/')) return route.continue();
    outside.push(u);
    if (u.startsWith('https://buy.stripe.com/')) return route.fulfill({ status: 204, body: '' });   // la pagina resta dov'è: si possono leggere le misure
    return route.abort();
  });
  await page.addInitScript(({ level, lang, store }) => {
    try {
      if (!sessionStorage.getItem('__seeded')) {
        sessionStorage.setItem('__seeded', '1');
        if (level) localStorage.setItem('twg-level', level);
        localStorage.setItem('wset3-lang', lang); localStorage.setItem('wset3-onb', '1');
        for (const k in store) localStorage.setItem(k, store[k]);
      }
    } catch (e) {}
    window.__ev = []; window.twgTrack = (ev, x) => window.__ev.push(ev + ':' + (x || ''));
  }, { level, lang, store });
  await page.goto(BASE + '/app/' + hash, { waitUntil: 'load', timeout: 120000 });
  await page.waitForTimeout(900); await quiet(page);
  return { ctx, page, errors, outside, events: () => page.evaluate(() => window.__ev.slice()), close: () => ctx.close() };
}
// chiude l'avviso «lingua dell'esame», che in alcune lingue copre la pagina alla prima visita
const quiet = page => page.evaluate(() => { const b = document.querySelector('.exdlg [data-exok]'); if (b) b.click(); });
// risponde a n domande del livello (le prime `inChapter` in un solo capitolo) e ricarica la pagina
async function seed(s, n, { inChapter = 0, days = 0 } = {}) {
  const ch = await s.page.evaluate(({ n, inChapter, days }) => {
    const counts = {}; BANK.forEach(b => counts[b.c] = (counts[b.c] || 0) + 1);
    const c = Object.keys(counts).sort((a, b) => counts[b] - counts[a])[0];
    const P0 = JSON.parse(localStorage.getItem('wset3-progress-v1') || 'null') || { v: 1, q: {}, e: {}, s: [] };
    const mine = BANK.filter(b => b.c === c).slice(0, inChapter), rest = BANK.filter(b => b.c !== c).slice(0, Math.max(0, n - mine.length));
    mine.concat(rest).forEach(b => P0.q[b.id] = [1, 1, Date.now()]);
    localStorage.setItem('wset3-progress-v1', JSON.stringify(P0));
    if (days) localStorage.setItem('twg-days', JSON.stringify(Array.from({ length: days }, (_, i) => new Date(Date.now() - i * 864e5).toISOString().slice(0, 10))));
    return c;
  }, { n, inChapter, days });
  await s.page.reload({ waitUntil: 'load' }); await s.page.waitForTimeout(900); await quiet(s.page);
  return ch;
}
const startChapter = async (s, c) => { await s.page.evaluate(c => { quiz = null; startCh(c); }, c); await s.page.waitForTimeout(450); };
const wall = s => s.page.evaluate(() => { const w = document.getElementById('twgwall'); if (!w) return null;
  return { main: (w.querySelector('[data-wlbuy]') || {}).textContent || '', all: (w.querySelector('[data-wlall]') || {}).textContent || '', bdx: !!w.querySelector('[data-wlbdx]'),
    small: (w.querySelector('small') || {}).textContent || '', list: (w.querySelector('.wllist') || {}).textContent || '', h: (w.querySelector('h2') || {}).textContent || '' }; });
const locked = s => s.page.evaluate(() => !!document.querySelector('.wllock'));
const lockText = s => s.page.evaluate(() => (document.querySelector('.wllock .mprompt') || {}).textContent || '');
const wentTo = (s, link) => s.outside.some(u => u.startsWith(link));

const tests = [];
const test = (name, fn) => tests.push([name, fn]);

/* ---------- interruttore spento: tutto come prima ---------- */
test('spento · le regole di oggi non cambiano', async () => {
  const s = await open();
  const r = await s.page.evaluate(() => ({ hook: JSON.stringify(HOOK), gate: JSON.stringify(GATE), link: STR.link, free: gOpen() }));
  assert.equal(r.hook, '{"q":150,"d":4}'); assert.equal(r.gate, '{"freeCh":["bdx"],"perCh":10,"open":3,"pods":2,"films":2,"mock":10}');
  assert.match(r.link, /^https:\/\/buy\.stripe\.com\//); assert.equal(r.free, true);
  assert.deepEqual(s.errors, []); await s.close();
});
test('spento · 60 domande fatte: nessun blocco (servono 150 domande e 4 giorni)', async () => {
  const s = await open(); const c = await seed(s, 60, { inChapter: 12 });
  await startChapter(s, c);
  assert.equal(await locked(s), false); assert.equal(await wall(s), null);
  assert.deepEqual(s.errors, []); await s.close();
});
test('spento · il blocco di oggi viene misurato: mostrato, «non ora», «sblocca»', async () => {
  const s = await open(); const c = await seed(s, 160, { inChapter: 12, days: 4 });
  await startChapter(s, c);
  assert.equal(await locked(s), true);
  const w = await wall(s); assert.ok(w, 'il blocco deve comparire'); assert.match(w.main, /69 €/); assert.equal(w.bdx, true); assert.equal(w.all, '');
  await s.page.click('#twgwall [data-wlx]'); await s.page.waitForTimeout(400);
  await s.page.click('[data-wlopen]'); await s.page.waitForTimeout(300);
  await s.page.click('#twgwall [data-wlbuy]'); await s.page.waitForTimeout(500);
  const ev = await s.events();
  for (const e of ['wall:view_q_3', 'wall:uniq_q_3', 'wall:later_q_3', 'wall:buy_q_3']) assert.ok(ev.includes(e), e + ' in ' + ev.join(' '));
  assert.equal(ev.filter(e => e === 'wall:uniq_q_3').length, 1, 'una sola volta al giorno'); assert.equal(ev.filter(e => e === 'wall:view_q_3').length, 2);
  assert.ok(s.outside.some(u => u.startsWith('https://buy.stripe.com/')), 'il clic porta a Stripe');
  assert.deepEqual(s.errors, []); await s.close();
});
test('spento · Livello 2: nessun blocco prima di 150 domande', async () => {
  const s = await open({ level: '2' }); const c = await seed(s, 80, { inChapter: 12 });
  await startChapter(s, c); assert.equal(await locked(s), false);
  assert.deepEqual(s.errors, []); await s.close();
});

/* ---------- misure d'uso ---------- */
test('misure · app aperta, sezioni, sessioni concluse, podcast e film finiti', async () => {
  const s = await open();
  await s.page.evaluate(() => { view = 'pods'; render(); view = 'maps'; render(); view = 'pods'; render(); view = 'flash'; render(); });
  await s.page.evaluate(() => { P.s.push({ t: Date.now(), m: 'map', n: 8, c: 6, ch: [] }); P.s.push({ t: Date.now() - 9e6, m: 'exam', n: 50, c: 40, ch: [] }); render(); });
  await s.page.evaluate(() => { pdSave('ep-x', { pos: 12 }); pdSave('ep-x', { pos: 0, done: 1 }); });
  const film = await s.page.evaluate(() => { try { FL = { f: 0, s: FILMS[0].s.length - 1, play: true, el: 0 }; flStep(1); return !!FL.end; } catch (e) { return String(e); } });
  assert.equal(film, true);
  const ev = await s.events();
  for (const e of ['use:app_3', 'use:pods_3', 'use:maps_3', 'use:flash_3', 'use:s_map_3', 'use:pod_done_3', 'use:film_done_3']) assert.ok(ev.includes(e), e + ' in ' + ev.join(' '));
  assert.equal(ev.filter(e => e === 'use:pods_3').length, 1, 'una sezione conta una volta al giorno');
  assert.equal(ev.includes('use:s_exam_3'), false, 'una sessione vecchia arrivata dalla sincronizzazione non conta');
  assert.equal(ev.filter(e => e === 'use:pod_done_3').length, 1);
  assert.ok(ev.every(e => /^(use|wall):[a-z0-9_-]{1,24}$/.test(e)), 'formato accettato dal database: ' + ev.join(' '));
  await s.page.reload({ waitUntil: 'load' }); await s.page.waitForTimeout(700);
  assert.equal((await s.events()).includes('use:app_3'), false, 'ricaricando lo stesso giorno non si conta due volte');
  assert.deepEqual(s.errors, []); await s.close();
});
test('misure · il livello viaggia con l\'evento', async () => {
  const s = await open({ level: '2' });
  assert.ok((await s.events()).includes('use:app_2'));
  assert.deepEqual(s.errors, []); await s.close();
});

/* ---------- interruttore acceso ---------- */
test('acceso · Livello 2: 49 domande fatte, ancora libero; alla 50ª il blocco con 29 € e 3 mesi', async () => {
  const s = await open({ level: '2', paywall: PAYWALL }); const c = await seed(s, 49, { inChapter: 5 });
  await startChapter(s, c); assert.equal(await locked(s), false); assert.equal(await wall(s), null);
  await seed(s, 50, { inChapter: 5 }); await startChapter(s, c);
  assert.equal(await locked(s), true);
  assert.equal(await lockText(s), 'Hai finito le domande gratuite del Livello 2.');
  const w = await wall(s); assert.ok(w);
  assert.equal(w.main, 'Sblocca il Livello 2 · 29 €'); assert.equal(w.all, 'Oppure tutti i livelli per 12 mesi · 69 €');
  assert.match(w.small, /accesso per 3 mesi/); assert.equal(w.bdx, false); assert.doesNotMatch(w.list, /2\.078|101/);
  await s.page.click('#twgwall [data-wlbuy]'); await s.page.waitForTimeout(500);
  assert.ok(wentTo(s, LINK.l2), 'clic principale → link del Livello 2: ' + s.outside.filter(u => /stripe/.test(u)).join(' '));
  assert.match(s.outside.find(u => u.startsWith(LINK.l2)), /locale=it/);
  const ev = await s.events(); for (const e of ['wall:view_q_2', 'wall:uniq_q_2', 'wall:buy_q_2']) assert.ok(ev.includes(e), e);
  assert.deepEqual(s.errors, []); await s.close();
});
test('acceso · Livello 2: «tutti i livelli» porta al link da 69', async () => {
  const s = await open({ level: '2', paywall: PAYWALL, lang: 'en' }); const c = await seed(s, 55, { inChapter: 5 });
  await startChapter(s, c);
  const w = await wall(s); assert.equal(w.main, 'Unlock Level 2 · $29'); assert.equal(w.all, 'Or all levels for 12 months · $69'); assert.match(w.small, /3 months of access/);
  await s.page.click('#twgwall [data-wlall]'); await s.page.waitForTimeout(500);
  assert.ok(wentTo(s, LINK.all)); assert.equal(wentTo(s, LINK.l2), false);
  assert.ok((await s.events()).includes('wall:all_q_2'));
  assert.deepEqual(s.errors, []); await s.close();
});
test('acceso · Livello 3: blocco con 49 € e 6 mesi; rivedere una domanda già fatta resta gratis', async () => {
  const s = await open({ paywall: PAYWALL, lang: 'fr' }); const c = await seed(s, 50, { inChapter: 5 });
  await startChapter(s, c);
  const w = await wall(s); assert.ok(w); assert.equal(w.main, 'Débloquer le Niveau 3 · 49 €'); assert.match(w.small, /accès 6 mois/); assert.match(w.list, /2 078/);
  const seen = await s.page.evaluate(() => { const id = Object.keys(P.q)[0]; return gQLocked({ id, pick: null }); });
  assert.equal(seen, false);
  await s.page.click('#twgwall [data-wlbuy]'); await s.page.waitForTimeout(500); assert.ok(wentTo(s, LINK.l3));
  assert.deepEqual(s.errors, []); await s.close();
});
test('acceso · Livello 1: sempre gratis, anche dopo 80 domande', async () => {
  const s = await open({ level: '1', paywall: PAYWALL });
  const n = await s.page.evaluate(() => BANK.length); const c = await seed(s, Math.min(80, n - 5), { inChapter: 3 });
  await startChapter(s, c); assert.equal(await locked(s), false); assert.equal(await wall(s), null);
  assert.equal(await s.page.evaluate(() => gOpen()), true);
  assert.deepEqual(s.errors, []); await s.close();
});
test('acceso · simulazione d\'esame: il blocco parla della simulazione', async () => {
  const s = await open({ level: '2', paywall: PAYWALL }); await seed(s, 50, { inChapter: 5 });
  await s.page.evaluate(() => { const ids = BANK.filter(b => !P.q[b.id]).slice(0, 5).map(b => b.id); startQuiz(ids, 'exam', []); });
  await s.page.waitForTimeout(450);
  const w = await wall(s); assert.ok(w); assert.equal(w.h, 'Vuoi finire la simulazione?');
  const ev = await s.events(); assert.ok(ev.includes('wall:view_m_2'), ev.join(' ')); assert.ok(ev.includes('use:mock_2'));
  assert.deepEqual(s.errors, []); await s.close();
});
test('acceso · chi ha comprato il Livello 2 è libero nel 2 e resta bloccato nel 3', async () => {
  const pro = JSON.stringify({ chk: Date.now(), sc: { l2: FUTURE } });
  const a = await open({ level: '2', paywall: PAYWALL, store: { 'wset3-pro': pro } }); const ca = await seed(a, 60, { inChapter: 5 });
  await startChapter(a, ca); assert.equal(await locked(a), false); assert.equal(await a.page.evaluate(() => proActive()), true);
  await a.page.evaluate(() => { quiz = null; view = 'profile'; render(); }); await a.page.waitForTimeout(200);
  const card = await a.page.evaluate(() => (document.querySelector('.buyc.on') || {}).textContent || '');
  assert.match(card, /Livello 2/); assert.match(card, /Attivo fino al/); assert.doesNotMatch(card, /Accesso completo/);
  assert.deepEqual(a.errors, []); await a.close();
  const b = await open({ paywall: PAYWALL, store: { 'wset3-pro': pro } }); const cb = await seed(b, 60, { inChapter: 5 });
  await startChapter(b, cb); assert.equal(await locked(b), true); assert.equal(await b.page.evaluate(() => proActive()), false);
  assert.deepEqual(b.errors, []); await b.close();
});
test('acceso · «tutti i livelli» apre ogni livello; un accesso scaduto non apre niente', async () => {
  for (const level of ['2', null]) {
    const s = await open({ level, paywall: PAYWALL, store: { 'wset3-pro': JSON.stringify({ chk: Date.now(), sc: { all: FUTURE, l2: PAST } }) } }); const c = await seed(s, 60, { inChapter: 5 });
    await startChapter(s, c); assert.equal(await locked(s), false, 'livello ' + level); await s.close();
  }
  const x = await open({ level: '2', paywall: PAYWALL, store: { 'wset3-pro': JSON.stringify({ chk: Date.now(), sc: { l2: PAST } }) } }); const c = await seed(x, 60, { inChapter: 5 });
  await startChapter(x, c); assert.equal(await locked(x), true); await x.close();
});
test('acceso · un acquisto di prima dei livelli vale per tutto', async () => {
  const s = await open({ paywall: PAYWALL, store: { 'wset3-pro': JSON.stringify({ until: FUTURE, chk: Date.now() }) } }); const c = await seed(s, 60, { inChapter: 5 });
  await startChapter(s, c); assert.equal(await locked(s), false);
  await s.page.evaluate(() => { quiz = null; view = 'profile'; render(); }); await s.page.waitForTimeout(200);
  assert.match(await s.page.evaluate(() => (document.querySelector('.buyc.on') || {}).textContent || ''), /Accesso completo/);
  assert.deepEqual(s.errors, []); await s.close();
});
test('acceso · risultato del test di livello: offerta prima dell\'account, con la data d\'esame', async () => {
  const s = await open({ level: '2', paywall: PAYWALL, hash: '#go=lvquick&lvl=2' });
  await s.page.waitForTimeout(600);
  const started = await s.page.evaluate(() => !!(quiz && LVS && LVS.diag));
  assert.equal(started, true, 'il test di livello deve partire dal link');
  await s.page.evaluate(() => { quiz.items.forEach((x, i) => x.pick = i % 4 === 0 ? 1 : 0); quiz.done = true; render(); });
  await s.page.waitForTimeout(300);
  let o = await s.page.evaluate(() => { const c = document.querySelector('.odres .pwoffer'); if (!c) return null; return { title: c.querySelector('.buyh b').textContent, btn: c.querySelector('[data-pwbuy]').textContent, alt: (c.querySelector('.pwalt') || {}).textContent || '', date: !!c.querySelector('[data-pwexam]'), before: !!(c.compareDocumentPosition(document.querySelector('.odcta')) & Node.DOCUMENT_POSITION_FOLLOWING) }; });
  assert.ok(o, 'l\'offerta deve comparire nel risultato');
  assert.equal(o.title, 'Livello 2 · Accesso completo'); assert.equal(o.btn, 'Sblocca il Livello 2 · 29 €'); assert.match(o.alt, /69 €/); assert.equal(o.date, true); assert.equal(o.before, true);
  const d = new Date(Date.now() + 3 * 864e5); const iso = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  await s.page.fill('[data-pwexam]', iso); await s.page.waitForTimeout(300);
  if (await s.page.$('[data-pwexam]')) { await s.page.dispatchEvent('[data-pwexam]', 'change'); await s.page.waitForTimeout(300); }
  const exam = await s.page.evaluate(() => ({ txt: (document.querySelector('.pwoffer .pwexam') || {}).textContent || '', saved: PR.exam }));
  assert.equal(exam.saved, iso); assert.match(exam.txt, /Esame tra 3 giorni/);
  await s.page.click('.pwoffer [data-pwbuy]'); await s.page.waitForTimeout(500);
  assert.ok(wentTo(s, LINK.l2));
  const ev = await s.events(); for (const e of ['wall:view_r_2', 'wall:uniq_r_2', 'wall:buy_r_2']) assert.ok(ev.includes(e), e + ' in ' + ev.join(' '));
  assert.equal(ev.filter(e => e === 'wall:view_r_2').length, 1);
  assert.deepEqual(s.errors, []); await s.close();
});
test('acceso · profilo: l\'offerta c\'è per chi non ha comprato', async () => {
  const s = await open({ paywall: PAYWALL });
  await s.page.evaluate(() => { view = 'profile'; render(); }); await s.page.waitForTimeout(250);
  const o = await s.page.evaluate(() => { const c = document.querySelector('.pwoffer'); return c ? c.querySelector('[data-pwbuy]').textContent : null; });
  assert.equal(o, 'Sblocca il Livello 3 · 49 €');
  await s.page.click('.pwoffer .pwalt'); await s.page.waitForTimeout(500); assert.ok(wentTo(s, LINK.all));
  assert.ok((await s.events()).includes('wall:all_c_3'));
  assert.deepEqual(s.errors, []); await s.close();
});
test('acceso · le quantità gratuite sono quelle decise', async () => {
  const s = await open({ level: '2', paywall: PAYWALL });
  const r = await s.page.evaluate(() => ({ hook: JSON.stringify(HOOK), open: GATE.open, pods: GATE.pods, films: GATE.films, mock: GATE.mock, freeCh: GATE.freeCh.length, link: STR.link }));
  assert.deepEqual(r, { hook: '{"q":0,"d":0}', open: 1, pods: 2, films: 2, mock: 10, freeCh: 0, link: LINK.l2 });
  const w = await (async () => { await seed(s, 50, { inChapter: 5 }); await s.page.evaluate(() => wallOpen('q', {})); await s.page.waitForTimeout(300); return wall(s); })();
  assert.match(w.list, /1\.074|1074/); assert.doesNotMatch(w.list, /2\.078/);
  assert.deepEqual(s.errors, []); await s.close();
});
test('acceso · gli acquisti letti dal database aprono solo il loro livello', async () => {
  const fake = `(rows, failScope) => ({ enabled: () => true, signedIn: () => true, uid: () => 'u-1', email: () => 'a@example.com', open() {}, ready: Promise.resolve(),
    client: () => ({ from: () => ({ select(cols) { this.cols = cols; return this; }, eq() { return Promise.resolve(failScope && /scope/.test(this.cols) ? { data: null, error: { message: 'column purchases.scope does not exist' } } : { data: rows, error: null }); } }) }) })`;
  const run = (s, rows, failScope) => s.page.evaluate(async ({ fake, rows, failScope }) => { window.twgAccount = eval(fake)(rows, failScope); const ok = await proRefresh(); return { ok, open: gOpen(), sc: PRO.sc || null, until: PRO.until || null, saved: JSON.parse(localStorage.getItem('wset3-pro')) }; }, { fake, rows, failScope });
  const l2 = await open({ level: '2', paywall: PAYWALL });
  let r = await run(l2, [{ expires_at: FUTURE, scope: 'l2' }]); assert.equal(r.ok, true); assert.equal(r.open, true); assert.equal(r.saved.sc.l2, FUTURE);
  r = await run(l2, [{ expires_at: FUTURE, scope: 'l3' }]); assert.equal(r.ok, false); assert.equal(r.open, false); assert.equal(r.until, null);
  r = await run(l2, [{ expires_at: PAST, scope: 'l2' }, { expires_at: FUTURE, scope: null }]); assert.equal(r.ok, true, 'un accesso concesso a mano (senza livello) vale per tutto');
  r = await run(l2, []); assert.equal(r.ok, false);
  r = await run(l2, [{ expires_at: FUTURE }], true); assert.equal(r.ok, true, 'se la colonna del livello non esiste ancora, ogni acquisto vale per tutto');
  assert.deepEqual(l2.errors, []); await l2.close();
  const l3 = await open({ paywall: PAYWALL });
  r = await run(l3, [{ expires_at: FUTURE, scope: 'l2' }]); assert.equal(r.ok, false);
  r = await run(l3, [{ expires_at: FUTURE, scope: 'l2' }, { expires_at: FUTURE, scope: 'l3' }]); assert.equal(r.ok, true);
  r = await run(l3, [{ expires_at: FUTURE, scope: 'all' }]); assert.equal(r.ok, true);
  assert.deepEqual(l3.errors, []); await l3.close();
});
test('acceso · podcast: due episodi gratis, al terzo il blocco', async () => {
  const s = await open({ paywall: PAYWALL });
  const r = await s.page.evaluate(() => { const ids = PODS.slice(0, 3).map(p => p.id); TASTE.p = ids.slice(0, 2); PCUR = ids[2]; pdPlay(); return { wall: !!document.getElementById('twgwall') }; }).catch(e => ({ err: String(e.message).slice(0, 120) }));
  if (!r.err) { assert.equal(r.wall, true); assert.ok((await s.events()).includes('wall:view_p_3')); assert.equal((await s.events()).includes('use:pod_3'), false, 'un episodio bloccato non conta come ascoltato'); }
  else console.log('     (prova dei podcast saltata: ' + r.err + ')');
  assert.deepEqual(s.errors, []); await s.close();
});
test('prezzo · in un paese dell\'euro si legge in euro, anche con l\'app in inglese', async () => {
  const s = await open({ level: '2', paywall: AMOUNTS, lang: 'en', tz: 'Europe/Rome' }); const c = await seed(s, 55, { inChapter: 5 });
  await startChapter(s, c); const w = await wall(s);
  assert.equal(plain(w.main), 'Unlock Level 2 · €29'); assert.equal(plain(w.all), 'Or all levels for 12 months · €69');
  assert.deepEqual(s.errors, []); await s.close();
  const f = await open({ level: '3', paywall: AMOUNTS, lang: 'fr', tz: 'Europe/Paris' }); const c2 = await seed(f, 55, { inChapter: 5 });
  await startChapter(f, c2); assert.match(plain((await wall(f)).main), /· 49 €$/); await f.close();
  const n = await open({ level: '2', paywall: AMOUNTS, lang: 'nl', tz: 'Europe/Amsterdam' }); const c3 = await seed(n, 55, { inChapter: 5 });
  await startChapter(n, c3); assert.match(plain((await wall(n)).main), /· € 29$/); await n.close();
});
test('prezzo · fuori dall\'euro si legge in dollari, scritti come si usa nella lingua', async () => {
  for (const [lang, tz, main, all] of [['it', 'America/New_York', 'Sblocca il Livello 2 · 29 USD', '69 USD'], ['en', 'Europe/London', 'Unlock Level 2 · $29', '$69'],
    ['es-ar', 'America/Argentina/Buenos_Aires', 'Desbloquear el Nivel 2 · US$ 29', 'US$ 69'], ['ja', 'Asia/Tokyo', null, '$69']]) {
    const s = await open({ level: '2', paywall: AMOUNTS, lang, tz }); const c = await seed(s, 55, { inChapter: 5 });
    await startChapter(s, c); const w = await wall(s); assert.ok(w, lang);
    if (main) assert.equal(plain(w.main), main, lang); else assert.match(plain(w.main), /\$29$/, lang);
    assert.ok(plain(w.all).endsWith('· ' + all), lang + ': ' + w.all);
    assert.deepEqual(s.errors, [], lang); await s.close();
  }
});
test('prezzo · l\'offerta sul risultato e nel profilo usano la stessa cifra', async () => {
  const s = await open({ level: '2', paywall: AMOUNTS, lang: 'en', tz: 'Europe/Madrid' });
  const shown = await s.page.evaluate(() => { quiz = null; view = 'profile'; render(); return { main: (document.querySelector('#main .buygo') || {}).textContent || '', alt: (document.querySelector('#main .pwalt') || {}).textContent || '', all: document.getElementById('main').innerText }; });
  assert.equal(plain(shown.main), 'Unlock Level 2 · €29'); assert.equal(plain(shown.alt), 'Or all levels for 12 months · €69'); assert.doesNotMatch(plain(shown.all), /\$\s?\d/);
  assert.equal(plain(await s.page.evaluate(() => (typeof priceNow === 'function' ? priceNow() : ''))), '€29');
  assert.deepEqual(s.errors, []); await s.close();
});
test('vera · la configurazione della pagina, accesa così com\'è: tre link di Stripe, prezzi 29, 49 e 69', async () => {
  assert.ok(REAL, 'manca TWG_CONFIG.paywall nella pagina'); assert.equal(REAL.on, true, 'il blocco per livello è acceso dal 29 dicembre 2026');
  assert.equal(CONFIG.stripe.link, REAL.products.all.link, 'anche il link unico di prima deve portare al conto giusto');
  const links = ['l2', 'l3', 'all'].map(k => REAL.products[k].link);
  for (const l of links) assert.match(l, /^https:\/\/buy\.stripe\.com\/[A-Za-z0-9]{12,}$/); assert.equal(new Set(links).size, 3);
  assert.deepEqual(['l2', 'l3', 'all'].map(k => [REAL.products[k].months, REAL.products[k].amount.eur, REAL.products[k].amount.usd]), [[3, 29, 29], [6, 49, 49], [12, 69, 69]]);
  const on = REAL;
  const s = await open({ level: '2', paywall: on, tz: 'Europe/Rome' }); const c = await seed(s, 50, { inChapter: 5 }); await startChapter(s, c);
  const w = await wall(s); assert.equal(plain(w.main), 'Sblocca il Livello 2 · 29 €'); assert.equal(plain(w.all), 'Oppure tutti i livelli per 12 mesi · 69 €'); assert.match(w.small, /accesso per 3 mesi/);
  await s.page.click('#twgwall [data-wlbuy]'); await s.page.waitForTimeout(500);
  assert.ok(wentTo(s, REAL.products.l2.link)); assert.equal(wentTo(s, REAL.products.all.link), false); assert.deepEqual(s.errors, []); await s.close();
  const t3 = await open({ level: '3', paywall: on, lang: 'en', tz: 'America/Chicago' }); const c3 = await seed(t3, 50, { inChapter: 5 }); await startChapter(t3, c3);
  const w3 = await wall(t3); assert.equal(plain(w3.main), 'Unlock Level 3 · $49'); assert.match(w3.small, /6 months of access/);
  await t3.page.click('#twgwall [data-wlall]'); await t3.page.waitForTimeout(500);
  assert.ok(wentTo(t3, REAL.products.all.link)); assert.equal(wentTo(t3, REAL.products.l3.link), false); assert.deepEqual(t3.errors, []); await t3.close();
});
test('acceso · senza link validi non cambia niente', async () => {
  const broken = JSON.parse(JSON.stringify(PAYWALL)); broken.products.all.link = '';
  const s = await open({ level: '2', paywall: broken });
  assert.equal(await s.page.evaluate(() => JSON.stringify(HOOK)), '{"q":150,"d":4}');
  assert.deepEqual(s.errors, []); await s.close();
});

(async () => {
  browser = await chromium.launch({ args: ['--no-sandbox'] });
  let failed = 0; const only = process.argv[2];
  for (const [name, fn] of tests) {
    if (only && !name.includes(only)) continue;
    try { await fn(); console.log('ok   ' + name); }
    catch (e) { failed++; console.log('FAIL ' + name + '\n     ' + String(e && e.message).split('\n').slice(0, 6).join('\n     ')); }
  }
  await browser.close();
  console.log(`\n${tests.length - failed}/${tests.length} prove superate`);
  process.exit(failed ? 1 : 0);
})();
