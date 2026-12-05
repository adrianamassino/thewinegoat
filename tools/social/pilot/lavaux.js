/* Reel "Lavaux: the vineyard terraces on the lake" (Dec 2026) — uses kit.js, uses art.js. Lavaux, canton of Vaud, Switzerland: terraced
   vineyards on the south-facing northern shore of Lake Geneva, about 30 km from the Château de Chillon to the eastern outskirts of Lausanne;
   about 830 ha of terraces; the terraces go back to the 11th century, when Benedictine and Cistercian monasteries controlled the area; the
   main grape is Chasselas; UNESCO World Heritage since 2007 (UNESCO, "Lavaux, Vineyard Terraces"; Wikipedia, "Lavaux"). Maps and lakes
   from Natural Earth (public domain); everything else is drawn (no emblems, no flags). */
'use strict';
kitScenes(['hook', 'where', 'span', 'area', 'monks', 'grape', 'unesco', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-looking-back-with-grape-bunch.webp'], ['map', 'tools/social/pilot/lavauxmap.js']]);
let XM = null; KIT.after = () => { XM = mapP(window.LAVAUXMAP); };
const T = {
  svi: wordT(LI('hook'), 'svizzera', .1), gin: wordT(LI('hook'), 'ginevra', .3), ter: wordT(LI('hook'), 'terrazze', .55), lav: wordT(LI('hook'), 'lavaux', .95),
  vau: wordT(LI('where'), 'vaud', .3), nor: wordT(LI('where'), 'nord', .55), sud: wordT(LI('where'), 'sud', .95),
  los: wordT(LI('span'), 'losanna', .4), chi: wordT(LI('span'), 'chillon', .95),
  ett: wordT(LI('area'), 'ettari', .35), chi2: wordT(LI('area'), 'chilometri', .95),
  sec: wordT(LI('monks'), 'secolo', .3), mon: wordT(LI('monks'), 'monasteri', .7), cis: wordT(LI('monks'), 'cistercensi', .97),
  cha: wordT(LI('grape'), 'chasselas', .6), bia: wordT(LI('grape'), 'bianca', .95),
  y07: wordT(LI('unesco'), '2007', .2), uma: wordT(LI('unesco'), 'dellumanità', .95),
  p2: wordT(LI('pay'), 'ginevra', .9),
};
const CHAS = ['#e6e29a', '#a8a84a'], WHITE = ['#f4eca8', '#d9c86a'], LAKE = ['#8fb6c9', '#5f8fa8'];
/* ---------- drawings ---------- */
function alpsRidge(y, k, col = '#9aa8b8') {   // the Alps across the lake: a long ridge of peaks with snow
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const pk = [[-40, 120], [90, 250], [200, 170], [330, 300], [460, 190], [560, 260], [700, 150], [820, 280], [950, 180], [1120, 230]];
  c.fillStyle = col; c.beginPath(); c.moveTo(-40, y); pk.forEach(([x, h]) => c.lineTo(x, y - h)); c.lineTo(1120, y); c.closePath(); c.fill();
  c.fillStyle = '#f6f7fa'; pk.forEach(([x, h], i) => { if (h < 180) return; c.beginPath(); c.moveTo(x - h * .18, y - h * .78); c.lineTo(x, y - h); c.lineTo(x + h * .18, y - h * .78); c.lineTo(x + h * .06, y - h * .82); c.lineTo(x, y - h * .74); c.lineTo(x - h * .07, y - h * .83); c.closePath(); c.fill(); });
  c.restore(); }
function lakeBand(y0, y1, t) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, LAKE[0]); g.addColorStop(1, LAKE[1]); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0);
  c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 4; for (let i = 0; i < 9; i++) { const yy = y0 + 20 + i * (y1 - y0 - 30) / 9, x = (rnd(i) * 900 + t * 30 * (1 + rnd(i + 1))) % 1200 - 60; c.beginPath(); c.moveTo(x, yy); c.lineTo(x + 60 + rnd(i + 2) * 80, yy); c.stroke(); } }
function terraces(y0, y1, k, t) {   // stepped terraces seen from above the slope: stone walls and vine rows, smaller towards the lake
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const n = 7; let y = y0;
  for (let i = 0; i < n; i++) { const h = (y1 - y0) * (.06 + .035 * i) / (.06 * n + .035 * n * (n - 1) / 2), wall = h * .3, lift = (1 - Math.min(1, k)) * 40 * (n - i);
    c.fillStyle = i % 2 ? '#8fae5e' : '#86a556'; c.fillRect(0, y + lift, W, h - wall); c.fillStyle = '#d9ccb0'; c.fillRect(0, y + lift + h - wall, W, wall); c.fillStyle = 'rgba(120,100,70,.35)';
    for (let x = (i % 2) * 30; x < W; x += 60) c.fillRect(x, y + lift + h - wall + 2, 2, wall - 4); c.fillStyle = '#5d7d38'; const r = 3 + i * 1.3;
    for (let x = 12 + (i % 2) * 14; x < W; x += 16 + i * 6) { c.beginPath(); c.arc(x, y + lift + (h - wall) * .55, r, 0, 7); c.fill(); } y += h; }
  c.restore(); }
function lakeView(t, k) { const g = c.createLinearGradient(0, 0, 0, 820); g.addColorStop(0, '#cfe0ea'); g.addColorStop(1, '#f2ead8'); c.fillStyle = g; c.fillRect(0, 0, W, H); alpsRidge(830, 1); lakeBand(830, 1050, t); terraces(1040, 1480, k, t); }
function fadeBottom(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
function chillonIcon(x, y, s, k) {   // a small lakeside castle (drawn, generic): towers and a wall on the water
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#e6dcc6'; c.strokeStyle = '#8a7a5a'; c.lineWidth = 3;
  [[-60, -40, 50, 60], [-14, -90, 36, 110], [26, -60, 40, 80]].forEach(([x0, y0, w, h]) => { c.fillRect(x0, y0, w, h); c.strokeRect(x0, y0, w, h); c.fillStyle = '#9a4a3a'; c.beginPath(); c.moveTo(x0 - 4, y0); c.lineTo(x0 + w / 2, y0 - 34); c.lineTo(x0 + w + 4, y0); c.closePath(); c.fill(); c.fillStyle = '#e6dcc6'; });
  c.fillStyle = 'rgba(95,143,168,.8)'; c.fillRect(-80, 20, 160, 14); c.restore(); }
function monastery(x, y, s, k) {   // a Romanesque monastery church with a bell tower and a cloister wall (drawn, generic); (x, y) the ground line
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 20; c.shadowOffsetY = 8;
  c.fillStyle = '#e4d6b8'; c.fillRect(-260, -200, 340, 200); c.beginPath(); c.moveTo(-280, -200); c.lineTo(-90, -300); c.lineTo(100, -200); c.closePath(); c.fillStyle = '#a65a3a'; c.fill();
  c.fillStyle = '#ddcdab'; c.fillRect(100, -380, 120, 380); c.fillStyle = '#a65a3a'; c.beginPath(); c.moveTo(90, -380); c.lineTo(160, -460); c.lineTo(230, -380); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = '#5a4430'; c.beginPath(); c.moveTo(-130, 0); c.lineTo(-130, -90); c.arc(-90, -90, 40, Math.PI, 0); c.lineTo(-50, 0); c.closePath(); c.fill();
  [[-220, -150], [10, -150]].forEach(([wx, wy]) => { c.beginPath(); c.moveTo(wx, wy + 50); c.lineTo(wx, wy + 10); c.arc(wx + 16, wy + 10, 16, Math.PI, 0); c.lineTo(wx + 32, wy + 50); c.closePath(); c.fill(); });
  c.beginPath(); c.moveTo(144, -300); c.lineTo(144, -330); c.arc(160, -330, 16, Math.PI, 0); c.lineTo(176, -300); c.closePath(); c.fill();
  c.fillStyle = '#d6c6a2'; c.fillRect(220, -90, 200, 90); c.fillStyle = '#5a4430'; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(236 + i * 46, 0); c.lineTo(236 + i * 46, -44); c.arc(252 + i * 46, -44, 16, Math.PI, 0); c.lineTo(268 + i * 46, 0); c.closePath(); c.fill(); }
  c.restore(); }
function counter(v, x, y, size, unit, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); txt(String(Math.round(v)), x, y, size, { serif: true, w: 800, col: K.wine }); txt(unit, x, y + size * .62, size * .34, { w: 800, col: K.bronze }); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { lakeView(t, pop(t, .3, .7)); fadeBottom(1380, 1500); glass(860, 1300, .8 * Math.min(1.05, pop(t, T.lav - .5, .45)), WHITE[0], WHITE[1], .5, t); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 92); }
function shWhere(t) { sea(false); if (!XM) return; const M = XM.lx, [cx, cy, s] = camEase([[0, 430, 620, 1.3], [S.where + .2, 430, 560, 1.5]], t), kv = seg(t, T.vau - .4, T.vau);
  const lakes = Object.keys(M.P).filter((k) => k.startsWith('lake:')).map((k) => [k, '#b8d2de', '#7fa6b8', 1.5]);
  drawMap(M, s, cx, cy, [['FRA', K.land2, '#b49a6c', 1.5], ['ITA', K.land2, '#b49a6c', 1.5], ['DEU', K.land2, '#b49a6c', 1.5], ['CHE', K.land, '#8a6a3a', 2.5], ['CHE/Vaud', `rgba(140,42,79,${.05 + .3 * kv})`, K.wine, 2.5], ['CHE/Valais', null, 'rgba(138,106,58,.4)', 1.5], ['CHE/Fribourg', null, 'rgba(138,106,58,.4)', 1.5], ['CHE/Genève', null, 'rgba(138,106,58,.4)', 1.5], ...lakes]);
  const shore = [...Array(10).keys()].map((i) => mapAt(M, 's' + i, s, cx, cy)); goldRoute(shore, seg(t, T.nor - .5, T.nor + .5), 1, 12);
  let [x, y] = mapAt(M, 'lausanne', s, cx, cy); disc(x, y, 10); tag('Losanna', x - 40, y - 50, pop(t, S.where + .3, .45), false, 30); [x, y] = mapAt(M, 'ginevra', s, cx, cy); disc(x, y, 10); tag('Ginevra', x + 70, y + 50, pop(t, S.where + .4, .45), false, 30);
  [x, y] = atMap(420, 610, s, cx, cy); tag('Lago di Ginevra', x, y, pop(t, S.where + .2, .45), false, 28);
  const ks = pop(t, T.sud - .5, .45); if (ks > 0) { sun(560, 1260, 60, t); [[430, 1180], [560, 1150], [690, 1180]].forEach(([ax, ay], i) => arrowLine(560 + (ax - 560) * .2, 1200, ax, ay - 160, Math.min(1, ks), K.gold, 7)); }
  tag(TX.where, 540, 1470, pop(t, T.vau - .3, .45), true, 34); vignette(); }
function shSpan(t) { sea(false); if (!XM) return; const M = XM.lx, [cx, cy, s] = camEase([[0, 430, 560, 1.5], [S.span + .05, 593, 500, 3.0]], t);
  const lakes = Object.keys(M.P).filter((k) => k.startsWith('lake:')).map((k) => [k, '#b8d2de', '#7fa6b8', 1.5]);
  drawMap(M, s, cx, cy, [['FRA', K.land2, '#b49a6c', 1.5], ['CHE', K.land, '#8a6a3a', 2.5], ['CHE/Vaud', 'rgba(140,42,79,.2)', K.wine, 2.5], ...lakes]);
  const shore = [...Array(10).keys()].map((i) => mapAt(M, 's' + i, s, cx, cy)); goldRoute(shore, seg(t, T.los - .2, T.chi + .2), 1, 16);
  let [x, y] = mapAt(M, 'lausanne', s, cx, cy), k = pop(t, T.los - .35, .45); if (k > 0) { pin(x, y, k); tag('Losanna', x, y - 96, k, true, 34); }
  [x, y] = mapAt(M, 'chillon', s, cx, cy); k = pop(t, T.chi - .35, .45); chillonIcon(x, y - 10, .9, k); tag('Chillon', x, y + 70, k, true, 34);
  tag(TX.span, 540, 1470, pop(t, T.chi - .2, .45), true, 34); vignette(); }
function shArea(t) { lakeView(t, 1); fadeBottom(1380, 1500); const k = pop(t, S.area + .05, .45); if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k) * .92; c.fillStyle = K.foam; rr(160, 380, 760, 330, 40); c.fill(); c.restore(); }
  counter(830 * io(seg(t, S.area + .1, T.ett)), 360, 560, 150, 'ettari', k); counter(30 * io(seg(t, T.ett, T.chi2)), 740, 560, 150, 'km', pop(t, T.ett - .2, .45)); tag(TX.area, 540, 1460, pop(t, T.chi2 - .3, .45), true, 36); }
function shMonks(t) { bgPaper(t, .12); terraces(1150, 1470, pop(t, S.monks + .05, .5), t); fadeBottom(1380, 1500); monastery(460, 1130, 1.05, pop(t, S.monks + .1, .45));
  calendarPage(860, 650, .42, pop(t, T.sec - .45, .45), 'XI', 'secolo'); tag(TX.monks, 540, 430, pop(t, T.mon - .3, .45), true, 30); }
function shGrape(t) { bgPaper(t, .12); grapes(400, 900, 1.35 * Math.min(1.05, pop(t, S.grape + .05, .45)), CHAS, Math.sin(t) * .03, 3); glass(800, 1180, .85 * Math.min(1.05, pop(t, T.bia - .5, .45)), WHITE[0], WHITE[1], .5, t);
  tag(TX.grape, 400, 1380, pop(t, T.cha - .35, .45), true, 48); }
function shUnesco(t) { bgPaper(t, .1); laurel(540, 1000, 1.3, pop(t, S.unesco + .05, .45)); c.save(); c.beginPath(); c.arc(540, 1000, 250, 0, 7); c.clip(); lakeView(t, pop(t, S.unesco + .1, .5)); c.restore();
  c.strokeStyle = K.goldL; c.lineWidth = 10; c.beginPath(); c.arc(540, 1000, 250 * Math.min(1, pop(t, S.unesco + .1, .45)), 0, 7); c.stroke(); calendarPage(860, 560, .42, pop(t, T.y07 - .45, .45), '2007', ''); tag(TX.unesco, 540, 1460, pop(t, T.uma - .4, .45), true, 36); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  alpsRidge(1060, 1, '#4a4058'); c.fillStyle = '#2a3a4a'; c.fillRect(0, 1060, W, 150); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16);
  c.save(); c.globalAlpha = .9; terraces(1200, 1520, 1, t); c.restore(); c.fillStyle = 'rgba(28,20,32,.45)'; c.fillRect(0, 1200, W, 400); glass(540, 1300, .8, WHITE[0], WHITE[1], .5, t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.where - .05, shWhere, 0, 0], [S.span - .05, shSpan, 0, 0], [S.area - .05, shArea, 0, 1], [S.monks - .05, shMonks, 0, 1], [S.grape - .05, shGrape, 0, 1],
  [S.unesco - .05, shUnesco, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
