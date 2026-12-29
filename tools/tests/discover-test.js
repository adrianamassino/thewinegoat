// Far scoprire gli strumenti dell'app (app/discover.js): la scheda dopo le prime domande e la riga a fine sessione.
//
//   python3 -m http.server 8765 --bind 127.0.0.1        (dalla cartella principale del sito)
//   node tools/tests/discover-test.js [parola]
//
// Nessuna rete: ogni richiesta esterna è bloccata.
const { chromium } = require(process.env.PLAYWRIGHT || '/opt/npm-tools/node_modules/playwright');
const assert = require('assert/strict');
const fs = require('fs');
const path = require('path');
const BASE = process.env.TWG_BASE || 'http://127.0.0.1:8765';
const SRC = fs.readFileSync(process.env.TWG_DISCOVER_SRC || path.join(__dirname, '../../app/discover.js'), 'utf8');
let browser;

async function open({ level = '3', lang = 'it', answered = 0, store = {} } = {}) {
  const ctx = await browser.newContext({ viewport: { width: 420, height: 900 }, timezoneId: 'Europe/Rome' });
  const page = await ctx.newPage(); const errors = [];
  page.on('pageerror', e => errors.push(String(e.message || e).slice(0, 300)));
  await page.route('**/*', route => {
    const u = route.request().url();
    if (/\/app\/discover\.js/.test(u)) return route.fulfill({ contentType: 'application/javascript', body: SRC });
    if (/\/app\/paywall\.js/.test(u)) return route.fulfill({ contentType: 'application/javascript', body: '' });   // qui il blocco non c'entra
    return u.startsWith(BASE + '/') ? route.continue() : route.abort();
  });
  await page.addInitScript(({ level, lang, store }) => {
    try {
      if (!sessionStorage.getItem('__seeded')) {
        sessionStorage.setItem('__seeded', '1');
        localStorage.setItem('twg-level', level); localStorage.setItem('wset3-lang', lang); localStorage.setItem('wset3-onb', '1');
        for (const l of ['1', '2', '3']) localStorage.setItem('twg-exn-seen:' + l, '1');
        for (const k in store) localStorage.setItem(k, store[k]);
      }
    } catch (e) {}
    window.__ev = []; window.twgTrack = (ev, x) => window.__ev.push(ev + ':' + (x || ''));
  }, { level, lang, store });
  await page.goto(BASE + '/app/', { waitUntil: 'load', timeout: 120000 });
  await page.evaluate(() => { const b = document.querySelector('.exdlg [data-exok]'); if (b) b.click(); });
  if (answered) await page.evaluate(n => { for (const b of BANK.slice(0, n)) P.q[b.id] = [1, 0, Date.now()]; localStorage.setItem('wset3-progress-v1', JSON.stringify(P)); go('home'); }, answered);
  const state = () => page.evaluate(() => ({
    sheet: !!document.getElementById('dsheet'), title: (document.querySelector('#dsheet h2') || {}).textContent || '',
    rows: [...document.querySelectorAll('#dsheet [data-dgo]')].map(x => x.dataset.dgo), nums: [...document.querySelectorAll('#dsheet .dnum')].map(x => x.textContent),
    first: ((document.querySelector('#dsheet [data-dgo] b') || {}).textContent || ''), view: typeof view !== 'undefined' ? view : null,
    store: JSON.parse(localStorage.getItem('twg-disc') || 'null'), ev: window.__ev.slice(),
  }));
  return { ctx, page, errors, state, close: () => ctx.close() };
}
// la schermata di fine sessione, costruita come fa l'app: restituisce che cosa propone la riga «Prova anche»
const tip = s => s.page.evaluate(() => {
  quiz = { mode: 'practice', items: BANK.slice(0, 3).map(b => ({ id: b.id, pick: 0 })), i: 2 };
  const h = renderResult(); quiz = null;
  const d = document.createElement('div'); d.innerHTML = h; const b = d.querySelector('.dtip [data-dtip]');
  return b ? { k: b.dataset.dtip, title: b.querySelector('b').textContent, head: d.querySelector('.dtip h2').textContent, count: d.querySelectorAll('.dtip [data-dtip]').length } : null;
});
const tests = [];
const test = (name, fn) => tests.push([name, fn]);

test('chi non ha ancora risposto a niente non vede nessuna scheda', async () => {
  const s = await open(); await s.page.waitForTimeout(2500);
  const st = await s.state(); assert.equal(st.sheet, false); assert.ok(!st.ev.some(e => /disc_/.test(e)));
  assert.deepEqual(s.errors, []); await s.close();
});
test('Livello 3 · dopo le prime domande, tornando alla home: la scheda con i sei strumenti, una volta sola', async () => {
  const s = await open({ answered: 6 }); await s.page.waitForTimeout(2200);
  const st = await s.state();
  assert.equal(st.sheet, true); assert.equal(st.title, 'Tutto quello che ti aiuta a passare l\'esame');
  assert.deepEqual(st.rows, ['pods', 'films', 'atlas', 'exam', 'open', 'play']); assert.equal(st.first, 'Podcast');
  assert.deepEqual(st.nums, ['45', '68', '101'], 'i numeri sono quelli veri del livello: podcast, film, domande aperte');
  assert.ok(st.store.sheet > 0); assert.equal(st.ev.filter(e => e === 'use:disc_3').length, 1);
  await s.page.click('#dsheet .dok'); await s.page.waitForTimeout(300); assert.equal((await s.state()).sheet, false);
  await s.page.evaluate(() => { go('me'); go('home'); }); await s.page.waitForTimeout(2200); assert.equal((await s.state()).sheet, false, 'non deve ricomparire');
  await s.page.reload({ waitUntil: 'load' }); await s.page.waitForTimeout(2500); assert.equal((await s.state()).sheet, false, 'nemmeno dopo aver riaperto l\'app');
  assert.deepEqual(s.errors, []); await s.close();
});
test('toccando uno strumento lo si apre, e non viene più proposto a fine sessione', async () => {
  const s = await open({ answered: 6 }); await s.page.waitForTimeout(2200);
  assert.deepEqual(await tip(s).then(t => t && [t.k, t.head, t.count]), ['pods', 'Prova anche', 1]);
  await s.page.click('#dsheet [data-dgo="pods"]'); await s.page.waitForTimeout(500);
  const st = await s.state(); assert.equal(st.sheet, false); assert.equal(st.view, 'pods'); assert.ok(st.ev.includes('use:dgo_pods_3')); assert.equal(st.store.used.pods, 1);
  assert.equal((await tip(s)).k, 'films', 'dopo il podcast la riga propone il film');
  await s.page.evaluate(() => go('films')); assert.equal((await tip(s)).k, 'atlas');
  assert.deepEqual(s.errors, []); await s.close();
});
test('la stessa proposta compare al massimo tre volte, poi si passa alla successiva', async () => {
  const s = await open({ answered: 6, store: { 'twg-disc': JSON.stringify({ sheet: 1, used: {}, tip: {} }) } });
  const seen = []; for (let i = 0; i < 7; i++) seen.push((await tip(s)).k);
  assert.deepEqual(seen, ['pods', 'pods', 'pods', 'films', 'films', 'films', 'atlas']);
  assert.deepEqual(s.errors, []); await s.close();
});
test('la riga a fine sessione apre lo strumento e lo conta', async () => {
  const s = await open({ answered: 6, store: { 'twg-disc': JSON.stringify({ sheet: 1, used: {}, tip: {} }) } });
  await s.page.evaluate(() => { quiz = { mode: 'practice', items: BANK.slice(0, 3).map(b => ({ id: b.id, pick: 0 })), i: 2 }; document.getElementById('main').innerHTML = renderResult(); });
  await s.page.click('.dtip [data-dtip]'); await s.page.waitForTimeout(400);
  const st = await s.state(); assert.equal(st.view, 'pods'); assert.ok(st.ev.includes('use:tip_pods_3'));
  assert.deepEqual(s.errors, []); await s.close();
});
test('la scheda non si apre sopra un\'altra finestra', async () => {
  const s = await open({ answered: 6, store: {} });
  await s.page.evaluate(() => { const d = document.createElement('div'); d.id = 'acct-bg'; document.body.appendChild(d); go('home'); });
  await s.page.waitForTimeout(2500); assert.equal((await s.state()).sheet, false);
  await s.page.evaluate(() => { document.getElementById('acct-bg').remove(); go('home'); }); await s.page.waitForTimeout(2200);
  assert.equal((await s.state()).sheet, true, 'chiusa l\'altra finestra, alla prossima visita della home compare');
  assert.deepEqual(s.errors, []); await s.close();
});
test('Livello 2 · quattro strumenti, con i suoi numeri; in inglese i testi sono in inglese', async () => {
  const s = await open({ level: '2', lang: 'en', answered: 6 }); await s.page.waitForTimeout(2200);
  const st = await s.state();
  assert.equal(st.sheet, true); assert.equal(st.title, 'Everything that helps you pass the exam');
  assert.deepEqual(st.rows, ['pods', 'les', 'exam', 'play']); assert.deepEqual(st.nums, ['26', '111']); assert.ok(st.ev.includes('use:disc_2'));
  await s.page.click('#dsheet [data-dgo="les"]'); await s.page.waitForTimeout(400); assert.equal((await s.state()).view, 'l2les');
  assert.deepEqual(s.errors, []); await s.close();
});
test('Livello 1 (gratuito): niente scheda e niente riga', async () => {
  const s = await open({ level: '1', answered: 6 }); await s.page.waitForTimeout(2500);
  assert.equal((await s.state()).sheet, false); assert.equal(await tip(s), null);
  assert.deepEqual(s.errors, []); await s.close();
});
test('sul risultato del test di livello la riga non compare', async () => {
  const s = await open({ answered: 6, store: { 'twg-disc': JSON.stringify({ sheet: 1, used: {}, tip: {} }) } });
  const r = await s.page.evaluate(() => {
    const items = BANK.slice(0, 12).map((b, i) => ({ id: b.id, pick: i % 3 ? 0 : 1 }));
    quiz = { mode: 'practice', items: items.slice(), i: 11 }; const normal = renderResult();
    const was = LVS; LVS = { k: 'mix', quick: true, diag: { lv: '3', unit: '', t0: Date.now() - 60000, seen: {} } }; quiz = { mode: 'practice', items: items.slice(), i: 11, done: true };
    let level = ''; try { level = renderResult(); } finally { LVS = was; quiz = null; }
    return { normal: /class="dtip"/.test(normal), isLevelTest: /odres/.test(level), level: /class="dtip"/.test(level) };
  });
  assert.equal(r.normal, true, 'sulla sessione normale la riga c\'è');
  assert.equal(r.isLevelTest, true, 'la prova deve aver costruito davvero il risultato del test di livello');
  assert.equal(r.level, false, 'sul risultato del test di livello non deve comparire');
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
