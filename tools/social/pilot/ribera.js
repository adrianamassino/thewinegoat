/* Reel "Ribera del Duero: a red from high up" (Dec 2026) — uses kit.js, uses art.js. Along the Duero, vineyards between about 750 and 900 m;
   summers up to 40 °C, winters often close to freezing; Tempranillo, called Tinto Fino here; the DO was founded in 1982; viticulture
   probably came with Benedictine monks from Cluny in the 12th century; four provinces: Burgos, Valladolid, Segovia, Soria; more than 300
   wineries today (Wikipedia, "Ribera del Duero"). Map and river from Natural Earth (public domain); everything else is drawn. */
'use strict';
kitScenes(['hook', 'alt', 'climate', 'grape', 'do', 'monks', 'prov', 'wineries', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-beret-with-magnifying-glass.webp'], ['map', 'tools/social/pilot/riberamap.js']]);
let RB = null; KIT.after = () => { RB = mapP(window.RIBERAMAP); };
const T = {
  due: wordT(LI('hook'), 'duero', .3), quo: wordT(LI('hook'), 'quota', .6),
  m75: wordT(LI('alt'), '750', .45), m90: wordT(LI('alt'), '900', .7),
  est: wordT(LI('climate'), 'destate', .1), g40: wordT(LI('climate'), '40', .35), inv: wordT(LI('climate'), 'dinverno', .55), zer: wordT(LI('climate'), 'zero', .97),
  tem: wordT(LI('grape'), 'tempranillo', .4), tin: wordT(LI('grape'), 'tinto', .85),
  y82: wordT(LI('do'), '1982', .9),
  xii: wordT(LI('monks'), 'xii', .45), mon: wordT(LI('monks'), 'monaci', .65), clu: wordT(LI('monks'), 'cluny', .97),
  qua: wordT(LI('prov'), 'quattro', .35), bur: wordT(LI('prov'), 'burgos', .55), val: wordT(LI('prov'), 'valladolid', .7), seg: wordT(LI('prov'), 'segovia', .85), sor: wordT(LI('prov'), 'soria', .97),
  can: wordT(LI('wineries'), 'cantine', .3), tre: wordT(LI('wineries'), 'trecento', .95),
  p2: wordT(LI('pay'), 'alto', .9),
};
const INK = ['#5a0e2a', '#1a020a'], TEM = ['#3a1838', '#12040e'];
/* ---------- drawings ---------- */
function rbunch(x, y, s, k, t, n = 3) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(0, 0, 1, TEM, Math.sin(t * .8 + x) * .03, n); c.restore(); }
function plateau(t, k) {   // a high plateau: a river in the valley, vines on the slopes
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = '#c8b88a'; c.beginPath(); c.moveTo(0, 1000); c.lineTo(260, 900); c.lineTo(820, 900); c.lineTo(1080, 980); c.lineTo(1080, H); c.lineTo(0, H); c.fill();
  c.fillStyle = '#b4a476'; c.beginPath(); c.moveTo(0, 1180); c.quadraticCurveTo(540, 1060, 1080, 1180); c.lineTo(1080, H); c.lineTo(0, H); c.fill(); c.strokeStyle = K.river; c.lineWidth = 16; c.lineCap = 'round';
  c.beginPath(); c.moveTo(-20, 1300); c.bezierCurveTo(300, 1240, 600, 1360, 1100, 1270); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 4; c.stroke();
  for (let r = 0; r < 5; r++) for (let i = 0; i < 12; i++) { const x = 120 + i * 75 + (r % 2) * 30, y = 940 + r * 40; c.fillStyle = '#6a8a3a'; c.beginPath(); c.arc(x, y, 9 + Math.sin(t * 2 + i + r) * .8, 0, 7); c.fill(); } c.restore(); }
function ruler(x, y0, y1, k, a, b, kb) {   // an altitude scale from 0 to 1000 m with the band a-b metres lit up (kb its opacity)
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = K.bronze; c.lineWidth = 6; c.beginPath(); c.moveTo(x, y0); c.lineTo(x, y1); c.stroke();
  for (let m = 0; m <= 1000; m += 250) { const y = lerp(y0, y1, m / 1000); c.beginPath(); c.moveTo(x - 18, y); c.lineTo(x + 18, y); c.stroke(); txt(m + ' m', x - 80, y + 10, 28, { w: 800, col: K.bronze }); }
  if (kb > 0) { const ya = lerp(y0, y1, a / 1000), yb = lerp(y0, y1, b / 1000); c.globalAlpha = Math.min(1, k) * kb; c.fillStyle = 'rgba(140,42,79,.85)'; rr(x - 14, yb, 28, Math.max(6, ya - yb), 10); c.fill(); } c.restore(); }
function monastery(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); const st = c.createLinearGradient(0, -420, 0, 0); st.addColorStop(0, '#d8c8a8'); st.addColorStop(1, '#b8a482'); c.fillStyle = st;
  c.fillRect(-300, -170, 330, 170); c.fillStyle = '#5a4632'; for (let i = 0; i < 5; i++) { const ax = -270 + i * 62; c.beginPath(); c.moveTo(ax, 0); c.lineTo(ax, -80); c.arc(ax + 22, -80, 22, Math.PI, 0); c.lineTo(ax + 44, 0); c.closePath(); c.fill(); }
  c.fillStyle = st; c.beginPath(); c.moveTo(20, 0); c.lineTo(20, -300); c.lineTo(150, -380); c.lineTo(280, -300); c.lineTo(280, 0); c.closePath(); c.fill(); c.fillStyle = '#d8c8a8'; c.fillRect(110, -470, 80, 100);
  c.fillStyle = '#5a4632'; c.beginPath(); c.moveTo(130, -390); c.lineTo(130, -440); c.arc(150, -440, 20, Math.PI, 0); c.lineTo(170, -390); c.closePath(); c.fill(); c.fillStyle = '#4a3624'; rr(115, -120, 70, 120, [35, 35, 0, 0]); c.fill(); c.restore(); }
function clMap(t, s, cx, cy, kp) { sea(false); if (!RB) return null; const M = RB.cl;
  drawMap(M, s, cx, cy, [['ESP', K.land2, '#8a6a3a', 2], ['ESP:Castilla y León', K.land, '#8a6a3a', 2], ['ESP/Palencia', null, 'rgba(138,106,58,.45)', 1.5], ['ESP/Ávila', null, 'rgba(138,106,58,.45)', 1.5],
    ...['Burgos', 'Valladolid', 'Segovia', 'Soria'].map((p, i) => ['ESP/' + p, `rgba(140,42,79,${.05 + .3 * kp[i]})`, kp[i] > 0 ? K.wine : 'rgba(138,106,58,.45)', 2])]);
  c.save(); cam(cx, cy, s); riverLine(M.riv.Duero || [], 1, s, 7); c.restore(); return M; }
function bottleGrid(x, y, n, u) { const cols = 15; for (let i = 0; i < n; i++) { if (i / n > u) break; const bx = x + (i % cols) * 56, by = y + Math.floor(i / cols) * 92; c.save(); c.translate(bx, by); c.scale(.2, .2);
  c.fillStyle = i % 3 ? '#2a0a14' : '#3a1420'; c.beginPath(); c.moveTo(-19, -250); c.lineTo(19, -250); c.lineTo(19, -150); c.quadraticCurveTo(21, -108, 62, -90); c.quadraticCurveTo(72, -82, 72, -58); c.lineTo(72, 170); c.quadraticCurveTo(72, 192, 50, 192); c.lineTo(-50, 192);
  c.quadraticCurveTo(-72, 192, -72, 170); c.lineTo(-72, -58); c.quadraticCurveTo(-72, -82, -62, -90); c.quadraticCurveTo(-21, -108, -19, -150); c.closePath(); c.fill(); c.fillStyle = '#f2e6c8'; c.fillRect(-60, -6, 120, 110); c.restore(); } }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); plateau(t, pop(t, .4, .5)); glass(300, 1250, .85 * Math.min(1.05, pop(t, .35, .5)), INK[0], INK[1], .55, t); rbunch(800, 1180, .5, pop(t, T.quo - .4, .45), t, 3); }
function shAlt(t) { bgPaper(t, .08); plateau(t, pop(t, S.alt + .05, .45)); ruler(940, 1420, 560, pop(t, S.alt + .1, .45), 750, 750 + 150 * seg(t, T.m90 - .3, T.m90 + .2), seg(t, T.m75 - .3, T.m75 + .1)); tag(TX.alt, 480, 470, pop(t, T.m75 - .3, .45), true, 42); }
function shClimate(t) { bgPaper(t, .1); sun(300, 640, 80, t); thermoM(300, 1060, 1.2, pop(t, S.climate + .05, .45), .9 * io(seg(t, T.est, T.g40 + .3))); tag('40°', 300, 1340, pop(t, T.g40 - .3, .45), true, 44);
  const ks = pop(t, T.inv - .4, .45); if (ks > 0) { snowflake(780, 640, 70 * Math.min(1, ks), 1, '#7aa8c8'); thermoM(780, 1060, 1.2, ks, .08, '#4a88c8'); } tag('0°', 780, 1340, pop(t, T.zer - .35, .45), false, 44); tag(TX.climate, 540, 470, pop(t, T.inv - .2, .45), false, 32); }
function shGrape(t) { bgPaper(t, .1); rbunch(540, 760, .9, pop(t, S.grape + .05, .45), t, 4); tag('Tempranillo', 540, 1120, pop(t, T.tem - .35, .45), true, 46); txt('=', 540, 1230, 70, { serif: true, w: 800, col: K.bronze }); tag('Tinto Fino', 540, 1330, pop(t, T.tin - .35, .45), false, 46); }
function shDo(t) { const s = 1.2, cx = 470, cy = 520, M = clMap(t, s, cx, cy, [0, 0, 0, 0]); if (!M) return; const [x, y] = mapAt(M, 'aranda', s, cx, cy), k = pop(t, S.do + .1, .45); if (k > 0) { pin(x, y, k); tag('Aranda de Duero', x, y - 92, k, true, 34); }
  const [px, py] = mapAt(M, 'penafiel', s, cx, cy); disc(px, py, 10); tag('Peñafiel', px - 30, py + 46, 1, false, 30); tag('Duero', 300, 1150, pop(t, S.do + .2, .45), false, 32); calendarPage(860, 1180, .42, pop(t, T.y82 - .45, .45), '1982', 'DO'); vignette(); }
function shMonks(t) { bgPaper(t, .12); monastery(560, 1330, 1.0, pop(t, S.monks + .05, .45)); const [cb, ...cs] = 'XII secolo'.split(' '); calendarPage(860, 560, .42, pop(t, T.xii - .45, .45), cb, cs.join(' ')); tag(TX.monks, 420, 470, pop(t, T.mon - .3, .45), true, 34); }
function shProv(t) { const s = 1.12, cx = 500, cy = 480, kp = [T.bur, T.val, T.seg, T.sor].map((a) => seg(t, a - .4, a)), M = clMap(t, s, cx, cy, kp); if (!M) return;
  [['burgos', 'Burgos', T.bur], ['valladolid', 'Valladolid', T.val], ['segovia', 'Segovia', T.seg], ['soria', 'Soria', T.sor]].forEach(([p, n, a]) => { const [x, y] = mapAt(M, p, s, cx, cy), k = pop(t, a - .3, .45); disc(x, y, 10); if (k > 0) tag(n, x, y - 46, k, true, 32); });
  const kb = pop(t, T.qua - .3, .45); if (kb > 0) { c.save(); c.translate(900, 470); c.scale(Math.min(kb, 1.05), Math.min(kb, 1.05)); disc(0, 0, 70, { bg: K.wine }); txt('4', 0, 22, 70, { serif: true, w: 800, col: K.foam }); c.restore(); } tag(TX.prov, 540, 1470, pop(t, T.qua - .2, .45), true, 30); vignette(); }
function shWineries(t) { bgPaper(t, .12); bottleGrid(150, 720, 75, io(seg(t, S.wineries + .05, T.tre + .2))); tag(TX.wineries, 540, 470, pop(t, T.can - .3, .45), true, 42); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); c.save(); c.globalAlpha = .5; plateau(t, 1); c.restore(); glass(540, 1240, .95, INK[0], INK[1], .55, t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.alt - .05, shAlt, 0, 1], [S.climate - .05, shClimate, 0, 1], [S.grape - .05, shGrape, 0, 1], [S.do - .05, shDo, 0, 0], [S.monks - .05, shMonks, 0, 1],
  [S.prov - .05, shProv, 0, 0], [S.wineries - .05, shWineries, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
