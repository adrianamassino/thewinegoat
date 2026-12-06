/* Reel "Swartland: the black land of South Africa" (Dec 2026) — uses kit.js, uses art.js. The Swartland, north of Cape Town: the name means
   "black land"; a country of hills and wheat fields; many vines are low bush vines grown without irrigation, with little rain, falling mostly in
   winter; some of South Africa's oldest vineyards, a few more than a hundred years old; poor soils of iron-rich shale and of granite; Chenin Blanc
   the signature grape, and the reds Syrah, Grenache, Cinsault and Mourvèdre; in the last twenty years young winemakers rediscovered the old vines
   ("Swartland Revolution") (Wine with Seth: Swartland; The Aficionados: The Swartland; Decanter; wein.plus; Dec 2026). Maps from Natural Earth
   (public domain); the district outline is drawn by hand (approximate); no emblems, no flags, no producer names, no people. */
'use strict';
kitScenes(['hook', 'where', 'bush', 'old', 'soils', 'grapes', 'revolution', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-pressing-grapes-in-basket-press.webp'], ['map', 'tools/social/pilot/swartlandmap.js']]);
let SW = null; KIT.after = () => { SW = mapP(window.SWARTLANDMAP); };
const T = {
  saf: wordT(LI('hook'), 'sudafrica', .1), ter: wordT(LI('hook'), 'terra', .6), ner: wordT(LI('hook'), 'nera', .7), swa: wordT(LI('hook'), 'swartland', .95),
  nor: wordT(LI('where'), 'nord', .15), cap: wordT(LI('where'), 'capo', .4), col: wordT(LI('where'), 'colline', .65), gra: wordT(LI('where'), 'grano', .95),
  alb: wordT(LI('bush'), 'alberelli', .3), irr: wordT(LI('bush'), 'irrigazione', .5), pio: wordT(LI('bush'), 'piove', .7), inv: wordT(LI('bush'), 'dinverno', .95),
  vec: wordT(LI('old'), 'vecchie', .45), cen: wordT(LI('old'), 'centanni', .95),
  pov: wordT(LI('soils'), 'poveri', .3), sci: wordT(LI('soils'), 'scisto', .5), fer: wordT(LI('soils'), 'ferro', .7), gran: wordT(LI('soils'), 'granito', .95),
  che: wordT(LI('grapes'), 'chenin', .3), ros: wordT(LI('grapes'), 'rossi', .5), syr: wordT(LI('grapes'), 'syrah', .6), gre: wordT(LI('grapes'), 'grenache', .7), cin: wordT(LI('grapes'), 'cinsault', .8), mou: wordT(LI('grapes'), 'mourvèdre', .95),
  ven: wordT(LI('revolution'), 'ventanni', .15), gio: wordT(LI('revolution'), 'giovani', .25), ris: wordT(LI('revolution'), 'riscoperto', .45), riv: wordT(LI('revolution'), 'rivoluzione', .85),
  p2: wordT(LI('pay'), 'vini', .8),
};
const CB = ['#eef0b0', '#b8b050'], SY = ['#3a1a40', '#0a0410'], GN = ['#6a1a3a', '#2a0614'], CI = ['#b0405a', '#4a0a20'], MV = ['#2a1a3a', '#08040e'], RED = ['#8e1c34', '#3c0616'], DARK = '#3a2c22';
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function wheat(x, y, s, col) { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(4, -50, 0, -100); c.stroke();
  for (let i = 0; i < 6; i++) { const yy = -60 - i * 9; [-1, 1].forEach((d) => { c.beginPath(); c.ellipse(d * 7, yy, 4, 9, d * .5, 0, 7); c.fill(); }); } c.beginPath(); c.ellipse(0, -118, 4, 10, 0, 0, 7); c.fill(); c.restore(); }
function bushVine(x, y, s, k, dark) {   // a free-standing bush vine (goblet), thick short trunk and arms
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = dark ? '#1a1410' : '#5a3e26'; c.lineCap = 'round'; c.lineJoin = 'round';
  c.lineWidth = 24; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-14, -30, 12, -60, -2, -90); c.stroke(); c.lineWidth = 11;
  [[-2, -90, -60, -130, -84, -118], [-2, -90, -16, -150, -4, -172], [-2, -90, 44, -140, 76, -130]].forEach(([a, b, cx, cy, ex, ey]) => { c.beginPath(); c.moveTo(a, b); c.quadraticCurveTo(cx, cy, ex, ey); c.stroke(); });
  if (!dark) [[-84, -132], [-4, -188], [76, -146]].forEach(([lx, ly], i) => vineLeaf(lx, ly, .28, 0, i - 1)); c.restore(); }
function oldVine(x, y, s, k) {   // a very old bush vine: a thick, twisted trunk
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 20; c.shadowOffsetY = 8; c.strokeStyle = '#4a3220'; c.lineCap = 'round'; c.lineJoin = 'round';
  c.lineWidth = 58; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-40, -60, 40, -110, -10, -170); c.stroke(); c.shadowColor = 'transparent'; c.strokeStyle = '#6a4a30'; c.lineWidth = 8;
  for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(-18 + i * 9, -8); c.bezierCurveTo(-50 + i * 10, -70, 30 + i * 4, -110, -14 + i * 6, -160); c.stroke(); }
  c.strokeStyle = '#4a3220'; c.lineWidth = 26; [[-10, -170, -110, -230, -170, -200], [-10, -170, -40, -280, 10, -320], [-10, -170, 90, -240, 160, -220]].forEach(([a, b, cx, cy, ex, ey]) => { c.beginPath(); c.moveTo(a, b); c.quadraticCurveTo(cx, cy, ex, ey); c.stroke(); });
  [[-176, -222], [6, -340], [168, -240], [-110, -250], [96, -262]].forEach(([lx, ly], i) => vineLeaf(lx, ly, .5, 0, i * .8 - 1.2)); c.restore(); }
function goldHills(t, dark) { const g = c.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, dark ? '#0d1322' : '#dfe6e8'); g.addColorStop(1, dark ? '#2a2438' : '#f6ead0'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  [[820, 90, dark ? '#2a2216' : '#d9b866', 0], [960, 120, dark ? '#221a10' : '#cfa850', 2], [1120, 150, dark ? '#1a140c' : '#c49a42', 4]].forEach(([y, amp, col, ph]) => { c.fillStyle = col; c.beginPath(); c.moveTo(-20, H);
    for (let x = -20; x <= W + 20; x += 20) c.lineTo(x, y - amp * (.5 + .5 * Math.sin(x / 230 + ph))); c.lineTo(W + 20, H); c.closePath(); c.fill(); });
  if (!dark) for (let i = 0; i < 70; i++) wheat(rnd(i + 5) * W, 1180 + rnd(i + 17) * 520, .5 + rnd(i) * .3, i % 2 ? '#b88a2c' : '#a87a22'); }
function dropNo(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 16; c.fillStyle = '#5f9cc6'; c.beginPath(); c.moveTo(0, -80); c.bezierCurveTo(50, -10, 56, 40, 0, 56); c.bezierCurveTo(-56, 40, -50, -10, 0, -80); c.fill(); c.shadowColor = 'transparent'; c.restore(); crossX(x, y, 90 * s, k); }
function soilBox(x, y, k, kind, label) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 18; c.shadowOffsetY = 6;
  const cols = { granito: '#cdbdb4', ferro: '#8a4a2e' }; c.fillStyle = cols[kind]; rr(-150, -115, 300, 230, 24); c.fill(); c.shadowColor = 'transparent'; c.save(); rr(-150, -115, 300, 230, 24); c.clip();
  if (kind === 'granito') [['#2c2a2a', 70, 4], ['#fbf8f2', 60, 5], ['#d79a92', 50, 6]].forEach(([col, n, r], j) => { c.fillStyle = col; for (let i = 0; i < n; i++) { c.beginPath(); c.ellipse(-145 + rnd(i * 3 + j * 101) * 290, -110 + rnd(i * 7 + j * 53) * 220, r * (.6 + rnd(i + j) * .8), r * .7, rnd(i * 5 + j) * 3, 0, 7); c.fill(); } });
  if (kind === 'ferro') { c.strokeStyle = 'rgba(200,120,80,.55)'; c.lineWidth = 6; for (let i = -9; i < 9; i++) { c.beginPath(); c.moveTo(-170, i * 30); c.lineTo(170, i * 30 - 90); c.stroke(); }
    c.strokeStyle = 'rgba(50,20,10,.45)'; c.lineWidth = 3; for (let i = -9; i < 9; i++) { c.beginPath(); c.moveTo(-170, i * 30 + 12); c.lineTo(170, i * 30 - 78); c.stroke(); } }
  c.restore(); c.restore(); tag(label, x, y + 156, k, true, 32); }
function earthCut(x, y, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 18; c.shadowOffsetY = 6;
  c.fillStyle = '#7a4a2c'; rr(-320, -20, 640, 130, 22); c.fill(); c.shadowColor = 'transparent'; c.save(); rr(-320, -20, 640, 130, 22); c.clip(); c.fillStyle = '#5e3820'; c.fillRect(-320, 30, 640, 30); c.fillStyle = '#9a5a3a'; c.fillRect(-320, 60, 640, 60); c.restore(); c.restore();
  bushVine(x - 150, y - 18, .55, k, false); bushVine(x + 150, y - 18, .55, k, false); }
function newBottle(x, y, s, k, cap) { bottleB(x, y, s, k, { glass: '#2a0a14', capsule: cap, label: '#f6ecd4', band: '#b8862b' }); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!SW) return; const M = SW.za, [sx, sy] = M.pt.swart, [cx, cy, s] = camEase([[0, 520, 700, 1.35], [T.ter - .9, sx + 10, sy - 20, 5.0]], t), kd = io(seg(t, T.ner - .3, T.ner + .4));
  drawMap(M, s, cx, cy, [['land', K.land2, '#8a6a3a', 2], ['ZAF', K.land, '#8a6a3a', 2.5], ['swz', `rgba(58,44,34,${.1 + .65 * kd})`, `rgba(58,44,34,${.3 + .6 * kd})`, 3]]);
  let [x, y] = mapAt(M, 'zac', s, cx, cy); tag('Sudafrica', x, y, pop(t, T.saf - .2, .45) * (1 - io(seg(t, T.ter - .9, T.ter - .4))), true, 42);
  [x, y] = mapAt(M, 'swart', s, cx, cy); tag('«terra nera»', x + 250, y - 60, pop(t, T.ter - .1, .45), false, 36); pin(x, y - 10, pop(t, T.swa - .45, .45)); tag('Swartland', x, y + 220, pop(t, T.swa - .35, .45), true, 46);
  vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); }
function shWhere(t) { sea(false); if (!SW) return; const M = SW.wc, s = 1.12, cx = 470, cy = 470;
  drawMap(M, s, cx, cy, [['ZAF', K.land, '#8a6a3a', 2.5], ['swz', 'rgba(58,44,34,.62)', DARK, 3]]);
  const kh = pop(t, T.col - .3, .45), kw = pop(t, T.gra - .4, .45); if (kh > 0) { c.save(); c.globalAlpha = Math.min(1, kh); [[470, 260], [560, 340], [430, 360], [530, 430], [600, 250]].forEach(([a, b], i) => { const [x, y] = atMap(a, b, s, cx, cy); c.fillStyle = i % 2 ? '#6a5a40' : '#7a6a4a'; c.beginPath(); c.ellipse(x, y, 60, 26, 0, Math.PI, 0); c.fill(); }); c.restore(); }
  if (kw > 0) for (let i = 0; i < 16; i++) { const [x, y] = atMap(420 + rnd(i + 3) * 200, 230 + rnd(i + 9) * 260, s, cx, cy); wheat(x, y, .55 * Math.min(1, kw), '#e0b84a'); }
  const [ax, ay] = mapAt(M, 'capetown', s, cx, cy), [bx, by] = mapAt(M, 'swc', s, cx, cy); pin(ax, ay, pop(t, T.cap - .4, .45)); tag('Città del Capo', ax + 40, ay + 90, pop(t, T.cap - .3, .45), true, 34);
  const ka = io(seg(t, T.nor - .3, T.nor + .5)); if (ka > 0) { const ex = lerp(ax + 5, bx - 10, ka), ey = lerp(ay - 40, by + 150, ka); arrowLine(ax + 5, ay - 40, ex, ey, 1, '#fffaf0', 26); arrowLine(ax + 5, ay - 40, ex, ey, 1, K.wine, 13); }
  tag('nord', ax - 110, ay - 110, pop(t, T.nor, .45), false, 30); tag('Swartland', bx, by - 200, pop(t, S.where + .08, .45), true, 40); vignette(); }
function shBush(t) { goldHills(t, false); for (let i = 0; i < 4; i++) bushVine(170 + i * 250, 1150 + (i % 2) * 50, 1.0, pop(t, S.bush + .05 + i * .07, .4), false);
  tag('alberelli bassi', 540, 1330, pop(t, T.alb - .2, .45), true, 36); dropNo(230, 560, 1.0, pop(t, T.irr - .4, .45)); tag('senza irrigazione', 230, 720, pop(t, T.irr - .2, .45), true, 32);
  const kc = pop(t, T.pio - .3, .45); if (kc > 0) { c.save(); c.translate(780, 520); const z = Math.min(kc, 1.05) * 1.2; c.scale(z, z); cloud(0, 0, 1, t); c.restore(); } tag('piove poco', 780, 700, pop(t, T.pio - .1, .45), false, 32); tag('quasi solo d’inverno', 780, 770, pop(t, T.inv - .3, .45), true, 30); }
function shOld(t) { bgPaper(t, .12); c.fillStyle = '#c49a6a'; rr(140, 1180, 800, 120, 30); c.fill(); oldVine(540, 1200, 1.25, pop(t, S.old + .05, .45));
  tag('tra le vigne più vecchie del Sudafrica', 540, 440, pop(t, T.vec - .2, .45), true, 30); const kn = pop(t, T.cen - .5, .45);
  if (kn > 0) { c.save(); c.translate(820, 620); const z = Math.min(kn, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.35)'; c.shadowBlur = 18; c.fillStyle = K.wine; c.beginPath(); c.arc(0, 0, 110, 0, 7); c.fill(); c.shadowColor = 'transparent';
    txt('100+', 0, -8, 70, { serif: true, w: 800, col: K.foam }); txt('anni', 0, 50, 34, { w: 700, col: K.goldL }); c.restore(); } }
function shSoils(t) { bgPaper(t, .12); earthCut(540, 560, pop(t, S.soils + .05, .45)); tag('suoli poveri', 540, 400, pop(t, T.pov - .2, .45), true, 36);
  soilBox(300, 1000, pop(t, T.sci - .3, .45), 'ferro', 'scisto ricco di ferro'); soilBox(780, 1000, pop(t, T.gran - .35, .45), 'granito', 'granito'); }
function shGrapes(t) { bgPaper(t, .12); grapes(290, 800, 1.2 * Math.min(1.05, pop(t, S.grapes + .1, .45)), CB, -.03, 4); tag('Chenin Blanc', 290, 1080, pop(t, T.che - .2, .45), true, 40); tag('l’uva simbolo', 290, 470, pop(t, S.grapes + .2, .45), false, 32);
  tag('tra i rossi', 790, 470, pop(t, T.ros - .2, .45), true, 32); [[T.syr, 'Syrah', SY, 690, 640], [T.gre, 'Grenache', GN, 890, 640], [T.cin, 'Cinsault', CI, 690, 960], [T.mou, 'Mourvèdre', MV, 890, 960]].forEach(([tt, n, col, x, y], i) => {
    grapes(x, y, .55 * Math.min(1.05, pop(t, tt - .35, .45)), col, (i % 2 ? .04 : -.04), i + 2); tag(n, x, y + 140, pop(t, tt - .25, .45), true, 28); }); }
function shRevolution(t) { bgPaper(t, .12); c.fillStyle = '#c49a6a'; rr(80, 1180, 440, 100, 26); c.fill(); oldVine(300, 1200, .8, pop(t, S.revolution + .05, .45));
  tag('negli ultimi 20 anni', 540, 420, pop(t, T.ven - .2, .45), true, 34); [[700, T.gio, '#7a1428'], [830, T.gio + .25, '#c9a43c'], [960, T.ris - .1, '#2f5a3a']].forEach(([x, tt, cap], i) => newBottle(x, 1040, .62, pop(t, tt - .3, .45), cap));
  tag('giovani vignaioli', 830, 1330, pop(t, T.gio, .45), false, 30); stamp('rivoluzione', 540, 640, pop(t, T.riv - .35, .4), -.08); tag('dello Swartland', 540, 740, pop(t, T.riv - .1, .45), true, 34); }
function shPay(t) { goldHills(t, true); c.save(); c.globalAlpha = .9; moon(820, 300, 46); c.restore(); for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 70) * W, 100 + rnd(i + 90) * 420, 2.5, 0, 7); c.fill(); }
  for (let i = 0; i < 5; i++) bushVine(120 + i * 200, 1150 + (i % 2) * 40, .8, 1, true); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16);
  glass(700, 1260, .7, CB[0], CB[1], .5, t); glass(860, 1250, .7, RED[0], RED[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.where - .05, shWhere, 0, 0], [S.bush - .05, shBush, 0, 0], [S.old - .05, shOld, 0, 1], [S.soils - .05, shSoils, 0, 1], [S.grapes - .05, shGrapes, 0, 1],
  [S.revolution - .05, shRevolution, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
