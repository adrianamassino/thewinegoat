// Chi ha già fatto l'accesso non deve vedere la pagina ricaricarsi da sola.
// Prima della correzione del 29 dicembre 2026 l'app si ricaricava a ripetizione (circa otto volte al secondo) per
// tutto il tempo in cui l'accesso salvato sul dispositivo era ancora valido, cioè fino a un'ora.
//
//   python3 -m http.server 8765 --bind 127.0.0.1        (dalla cartella principale del sito)
//   node tools/tests/signin-reload-test.js
//
// Nessuna rete: l'accesso è finto e viene messo nel browser dove lo tiene la libreria di Supabase.
const { chromium } = require(process.env.PLAYWRIGHT || '/opt/npm-tools/node_modules/playwright');
const assert = require('assert/strict');
const BASE = process.env.TWG_BASE || 'http://127.0.0.1:8765';
const KEY = 'sb-tetvfgpdxwkmfdxxadxa-auth-token';
const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url');
function fakeSession(secondsLeft = 3600) {
  const exp = Math.floor(Date.now() / 1000) + secondsLeft, id = '11111111-2222-4333-8444-555555555555';
  return { access_token: b64({ alg: 'HS256', typ: 'JWT' }) + '.' + b64({ sub: id, role: 'authenticated', aud: 'authenticated', exp }) + '.sig', token_type: 'bearer', expires_in: secondsLeft, expires_at: exp, refresh_token: 'fake-refresh',
    user: { id, aud: 'authenticated', role: 'authenticated', email: 'x@example.com', app_metadata: {}, user_metadata: {}, created_at: new Date().toISOString() } };
}
let browser;
async function open(stored) {
  const ctx = await browser.newContext({ viewport: { width: 420, height: 860 } }); const page = await ctx.newPage();
  const s = { ctx, page, navs: 0, errors: [] };
  page.on('framenavigated', f => { if (f === page.mainFrame()) s.navs++; });
  page.on('pageerror', e => s.errors.push(String(e.message || e).slice(0, 200)));
  await page.route('**/*', r => (r.request().url().startsWith(BASE + '/') ? r.continue() : r.abort()));
  await page.addInitScript(({ stored, KEY }) => {
    if (!sessionStorage.getItem('__seeded')) { sessionStorage.setItem('__seeded', '1'); localStorage.setItem('wset3-lang', 'en'); localStorage.setItem('wset3-onb', '1'); if (stored) localStorage.setItem(KEY, JSON.stringify(stored)); }
    window.twgTrack = () => {};
  }, { stored, KEY });
  await page.goto(BASE + '/app/', { waitUntil: 'commit', timeout: 60000 }).catch(() => {});
  await page.waitForTimeout(5000);
  s.signedIn = () => page.evaluate(() => !!(window.twgAccount && window.twgAccount.signedIn())).catch(() => 'page busy');
  return s;
}
const tests = [];
const test = (n, f) => tests.push([n, f]);

test('chi non ha fatto l\'accesso: una sola apertura', async () => {
  const s = await open(null);
  assert.equal(s.navs, 1); assert.equal(await s.signedIn(), false); assert.deepEqual(s.errors, []); await s.ctx.close();
});
test('accesso salvato e ancora valido: una sola apertura, e risulta dentro', async () => {
  const s = await open(fakeSession());
  assert.equal(s.navs, 1, 'la pagina si è aperta ' + s.navs + ' volte'); assert.equal(await s.signedIn(), true); assert.deepEqual(s.errors, []); await s.ctx.close();
});
test('accesso appena fatto: la pagina si ricarica una volta sola e poi resta ferma', async () => {
  const s = await open(null);
  await s.page.evaluate(({ KEY, session }) => { localStorage.setItem(KEY, JSON.stringify(session)); return window.twgAccount.client().auth._notifyAllSubscribers('SIGNED_IN', session); }, { KEY, session: fakeSession() }).catch(() => {});
  await s.page.waitForTimeout(5000);
  assert.equal(s.navs, 2, 'aperture: ' + s.navs); assert.equal(await s.signedIn(), true); assert.deepEqual(s.errors, []); await s.ctx.close();
});
test('uscita dall\'account: una ricarica sola, e risulta fuori', async () => {
  const s = await open(fakeSession());
  await s.page.evaluate(({ KEY }) => { localStorage.removeItem(KEY); return window.twgAccount.client().auth._notifyAllSubscribers('SIGNED_OUT', null); }, { KEY }).catch(() => {});
  await s.page.waitForTimeout(5000);
  assert.equal(s.navs, 2, 'aperture: ' + s.navs); assert.equal(await s.signedIn(), false); assert.deepEqual(s.errors, []); await s.ctx.close();
});
test('due avvisi di accesso uno dopo l\'altro: mai due ricariche di fila', async () => {
  const s = await open(null);
  await s.page.evaluate(({ KEY, session }) => { localStorage.setItem(KEY, JSON.stringify(session)); const a = window.twgAccount.client().auth; a._notifyAllSubscribers('SIGNED_IN', session); return a._notifyAllSubscribers('SIGNED_IN', session); }, { KEY, session: fakeSession() }).catch(() => {});
  await s.page.waitForTimeout(5000);
  assert.ok(s.navs <= 2, 'aperture: ' + s.navs); await s.ctx.close();
});

(async () => {
  browser = await chromium.launch({ args: ['--no-sandbox'] });
  let failed = 0;
  for (const [name, fn] of tests) {
    try { await fn(); console.log('ok   ' + name); } catch (e) { failed++; console.log('FAIL ' + name + '\n     ' + String(e && e.message).split('\n').slice(0, 4).join('\n     ')); }
  }
  await browser.close();
  console.log(`\n${tests.length - failed}/${tests.length} prove superate`);
  process.exit(failed ? 1 : 0);
})();
