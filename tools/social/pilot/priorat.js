/* Reel "Priorat: the monks' wine" (Dec 2026) — uses kit.js, uses art.js. Priorat (Catalonia): "priorat" means priory; Carthusian monks from
   Provence settled at Scala Dei in 1194, and their lands made up the historic Priorat; by legend a shepherd saw a stair of angels rising
   to heaven from a pine (hence Scala Dei, God's ladder); the soil is llicorella, a dark slate that reflects and keeps the heat; slopes of
   up to 60% on some estates; yields of about one kilo of grapes per vine; Garnacha and Cariñena; one of Spain's only two DOCa, with Rioja;
   revived at the end of the 1980s by a small group of producers (DOQ Priorat history page; Decanter; winewithseth.com). Maps from Natural
   Earth (public domain); everything else is drawn (no people, no angels drawn: only light on the ladder). */
'use strict';
kitScenes(['hook', 'name', 'legend', 'soil', 'slope', 'yield', 'grapes', 'doca', 'revival', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-detective-with-magnifying-glass-and-red-wine.webp'], ['map', 'tools/social/pilot/prioratmap.js']]);
let PM = null; KIT.after = () => { PM = mapP(window.PRIORATMAP); };
const T = {
  cat: wordT(LI('hook'), 'catalogna', .1), mon: wordT(LI('hook'), 'monastero', .7), pri: wordT(LI('hook'), 'priorat', .95),
  pro: wordT(LI('name'), 'priorato', .25), y94: wordT(LI('name'), '1194', .45), cer: wordT(LI('name'), 'certosini', .75), dei: wordT(LI('name'), 'dei', .97),
  pas: wordT(LI('legend'), 'pastore', .15), sca: wordT(LI('legend'), 'scala', .3), cie: wordT(LI('legend'), 'cielo', .45), pin: wordT(LI('legend'), 'pino', .55), dio: wordT(LI('legend'), 'dio', .97),
  ard: wordT(LI('soil'), 'unardesia', .25), lli: wordT(LI('soil'), 'llicorella', .45), rif: wordT(LI('soil'), 'riflette', .7), cal: wordT(LI('soil'), 'calore', .95),
  rip: wordT(LI('slope'), 'ripidissimi', .35), p60: wordT(LI('slope'), '60', .95),
  bas: wordT(LI('yield'), 'bassissime', .35), chi: wordT(LI('yield'), 'chilo', .65),
  gar: wordT(LI('grapes'), 'garnacha', .6), car: wordT(LI('grapes'), 'cariñena', .95),
  due: wordT(LI('doca'), 'due', .2), spa: wordT(LI('doca'), 'spagna', .65), rio: wordT(LI('doca'), 'rioja', .95),
  ott: wordT(LI('revival'), 'ottanta', .25), gru: wordT(LI('revival'), 'gruppo', .5), fam: wordT(LI('revival'), 'fama', .95),
  p2: wordT(LI('pay'), 'scala', .6),
};
const INK = ['#5a0e2a', '#1a020a'], GAR = ['#4a1a3a', '#160410'], CAR = ['#2e1030', '#0a020a'], SLATE = ['#3a3a42', '#26262c', '#4a4650', '#302e36'];
/* ---------- drawings ---------- */
function pbunch(x, y, s, k, t, n = 3, cols = GAR) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(0, 0, 1, cols, Math.sin(t * .8 + x) * .03, n); c.restore(); }
function monastery(x, y, s, k) {   // a stone monastery: church front with a round window and a bell gable, a cloister wall with arches; (x, y) is the ground
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); const st = c.createLinearGradient(0, -420, 0, 0); st.addColorStop(0, '#d8c8a8'); st.addColorStop(1, '#b8a482'); c.fillStyle = st;
  c.fillRect(-300, -170, 330, 170); c.fillStyle = '#5a4632'; for (let i = 0; i < 5; i++) { const ax = -270 + i * 62; c.beginPath(); c.moveTo(ax, 0); c.lineTo(ax, -80); c.arc(ax + 22, -80, 22, Math.PI, 0); c.lineTo(ax + 44, 0); c.closePath(); c.fill(); }
  c.fillStyle = st; c.beginPath(); c.moveTo(20, 0); c.lineTo(20, -300); c.lineTo(150, -380); c.lineTo(280, -300); c.lineTo(280, 0); c.closePath(); c.fill(); c.strokeStyle = 'rgba(90,70,45,.5)'; c.lineWidth = 4; c.stroke();
  c.fillStyle = '#d8c8a8'; c.fillRect(110, -470, 80, 100); c.fillStyle = '#5a4632'; c.beginPath(); c.moveTo(130, -390); c.lineTo(130, -440); c.arc(150, -440, 20, Math.PI, 0); c.lineTo(170, -390); c.closePath(); c.fill();
  c.fillStyle = K.gold; c.beginPath(); c.arc(150, -420, 11, 0, 7); c.fill(); c.strokeStyle = '#5a4632'; c.lineWidth = 6; c.beginPath(); c.arc(150, -220, 40, 0, 7); c.stroke();
  for (let i = 0; i < 8; i++) { const an = i / 8 * Math.PI * 2; c.beginPath(); c.moveTo(150, -220); c.lineTo(150 + Math.cos(an) * 40, -220 + Math.sin(an) * 40); c.stroke(); }
  c.fillStyle = '#4a3624'; rr(115, -120, 70, 120, [35, 35, 0, 0]); c.fill(); c.restore(); }
function pine(x, y, s, k, col = '#3a5a32') {   // a tall pine; (x, y) is the foot
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#5a3a22'; c.fillRect(-14, -200, 28, 200); c.fillStyle = col;
  [[-360, 150], [-290, 130], [-220, 108], [-150, 84]].forEach(([yy, w]) => { c.beginPath(); c.moveTo(-w, yy + 110); c.lineTo(0, yy - 60); c.lineTo(w, yy + 110); c.closePath(); c.fill(); }); c.restore(); }
function ladder(x0, y0, x1, y1, u, t) {   // a ladder of light climbing to the sky (u 0..1 how far it has risen)
  if (u <= 0) return; const L = Math.hypot(x1 - x0, y1 - y0), an = Math.atan2(y1 - y0, x1 - x0); c.save(); c.translate(x0, y0); c.rotate(an); const len = L * u;
  const g = c.createLinearGradient(0, 0, L, 0); g.addColorStop(0, 'rgba(255,230,150,.95)'); g.addColorStop(1, 'rgba(255,250,220,.25)'); c.strokeStyle = g; c.lineWidth = 10; c.lineCap = 'round'; c.shadowColor = 'rgba(255,220,120,.9)'; c.shadowBlur = 24;
  [-38, 38].forEach((o) => { c.beginPath(); c.moveTo(0, o); c.lineTo(len, o); c.stroke(); }); c.lineWidth = 7; for (let d = 40; d < len; d += 56) { c.beginPath(); c.moveTo(d, -38); c.lineTo(d, 38); c.stroke(); } c.restore();
  for (let i = 0; i < 10; i++) { const p = (t * .25 + i / 10) % 1; if (p > u) continue; sparkle(lerp(x0, x1, p), lerp(y0, y1, p), .45 + .35 * Math.sin(t * 3 + i), 6, 14, '#ffe9a0'); } }
function slate(x, y, w, h, k, t, glow) {   // llicorella seen in section: tilted dark slate with glints of mica; glow 0..1 sends the heat back up
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.beginPath(); c.rect(x - w / 2, y, w, h); c.clip();
  for (let i = -6; i < 16; i++) { c.fillStyle = SLATE[(i + 8) % 4]; c.beginPath(); c.moveTo(x - w / 2 - 200, y + i * 60); c.lineTo(x + w / 2 + 200, y + i * 60 - 260); c.lineTo(x + w / 2 + 200, y + i * 60 - 200); c.lineTo(x - w / 2 - 200, y + i * 60 + 60); c.closePath(); c.fill(); }
  for (let i = 0; i < 60; i++) { const a = .35 + .65 * Math.max(0, Math.sin(t * 3 + i * 1.7)); c.fillStyle = `rgba(250,240,210,${.25 + .5 * a})`; c.beginPath(); c.arc(x - w / 2 + rnd(i) * w, y + rnd(i + 5) * h, 2 + rnd(i + 2) * 3, 0, 7); c.fill(); } c.restore();
  if (glow > 0) { c.save(); c.strokeStyle = `rgba(232,120,40,${.7 * glow})`; c.lineWidth = 6; c.lineCap = 'round'; for (let i = 0; i < 5; i++) { const xx = x - w / 2 + 120 + i * (w - 240) / 4; c.beginPath();
    for (let j = 0; j <= 12; j++) { const yy = y - 10 - j * 12 * glow, xw = xx + Math.sin(j * .9 + t * 4 + i) * 8; j ? c.lineTo(xw, yy) : c.moveTo(xw, yy); } c.stroke(); } c.restore(); } }
function steep(t, k, u) {   // a steep hillside cut into narrow terraces, vines on each step
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = '#4a4248'; c.beginPath(); c.moveTo(80, 1480); c.lineTo(980, 1480); c.lineTo(980, 940); c.closePath(); c.fill();   // a 60% gradient: 540 up for 900 across
  for (let i = 0; i < 7; i++) { const kk = seg(u, i / 7, (i + 1) / 7); if (kk <= 0) break; const x0 = 80 + i * 128, y0 = 1480 - i * 77; c.fillStyle = '#6a5e5a'; c.fillRect(x0 + 40, y0 - 77, 150, 12);
    for (let j = 0; j < 3; j++) { c.fillStyle = '#5e8a3a'; c.beginPath(); c.arc(x0 + 70 + j * 44, y0 - 88 + Math.sin(t * 2 + i + j) * 1.5, 14 * kk, 0, 7); c.fill(); } } c.restore(); }
function scale(x, y, s, k, v) {   // a kitchen scale: a small bunch on the pan, the dial at v (0..1 of a kilo)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#e6ded0'; rr(-170, -40, 340, 200, 30); c.fill(); c.strokeStyle = '#a8a090'; c.lineWidth = 5; c.stroke();
  c.fillStyle = '#fbf8f0'; c.beginPath(); c.arc(0, 60, 74, 0, 7); c.fill(); c.strokeStyle = K.ink; c.lineWidth = 4; c.stroke(); for (let i = 0; i <= 10; i++) { const an = -Math.PI * .75 + i / 10 * Math.PI * 1.5; c.beginPath(); c.moveTo(Math.cos(an) * 60, 60 + Math.sin(an) * 60); c.lineTo(Math.cos(an) * 70, 60 + Math.sin(an) * 70); c.stroke(); }
  const an = -Math.PI * .75 + v * Math.PI * 1.5; c.strokeStyle = '#c8302a'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 60); c.lineTo(Math.cos(an) * 56, 60 + Math.sin(an) * 56); c.stroke();
  c.fillStyle = '#c8c0b0'; c.beginPath(); c.ellipse(0, -48, 190, 26, 0, 0, 7); c.fill(); c.restore(); }
function card(x, y, lab, k, t, cols) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 18; c.fillStyle = K.foam; rr(-180, -150, 360, 300, 26); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = K.gold; c.lineWidth = 4; c.stroke(); grapes(0, -40, .42, cols, Math.sin(t * .8 + x) * .03, 4); fitTxt(lab, 0, 104, 44, 320, { serif: true, w: 800, col: K.wine }); c.restore(); }
function rise(x, y, w, h, u) {   // a line that climbs: back to fame
  if (u <= 0) return; c.save(); c.strokeStyle = 'rgba(122,83,32,.3)'; c.lineWidth = 4; c.beginPath(); c.moveTo(x, y - h); c.lineTo(x, y); c.lineTo(x + w, y); c.stroke();
  const P = [[0, .78], [.2, .82], [.4, .86], [.55, .8], [.7, .5], [.85, .25], [1, .08]]; c.strokeStyle = K.wine; c.lineWidth = 10; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath();
  const n = Math.max(2, Math.ceil(P.length * u)); P.slice(0, n).forEach(([a, b], i) => { const px = x + a * w, py = y - h + b * h; i ? c.lineTo(px, py) : c.moveTo(px, py); }); c.stroke(); c.restore(); }
function bottleRow(x, y, n, k) { for (let i = 0; i < n; i++) bottleB(x + (i - (n - 1) / 2) * 120, y, .5, pop(k, i * .12, .4), { glass: '#2a0a14', label: '#f2e6c8', band: K.wine }); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); glass(280, 1240, .95 * Math.min(1.05, pop(t, .35, .5)), INK[0], INK[1], .55, t); monastery(660, 1330, .95, pop(t, T.mon - .45, .5)); }
function shName(t) { sea(false); if (!PM) return; const M = PM.ct, [cx, cy, s] = camEase([[0, 520, 700, 1.25], [S.name + .2, 440, 760, 1.7]], t);
  drawMap(M, s, cx, cy, [['ESP', K.land2, '#8a6a3a', 2], ['FRA', K.land2, '#b49a6c', 1.5], ['AND', K.land2, '#b49a6c', 1.5], ['ESP:Cataluña', K.land, '#8a6a3a', 2.5], ...['Barcelona', 'Lérida', 'Gerona'].map((p) => ['ESP/' + p, null, 'rgba(138,106,58,.45)', 1.5]),
    ['ESP/Tarragona', 'rgba(140,42,79,.2)', K.wine, 2]]);
  [['barcellona', 'Barcellona', 46], ['tarragona', 'Tarragona', 46]].forEach(([p, n, dy]) => { const [x, y] = mapAt(M, p, s, cx, cy); disc(x, y, 10); tag(n, x, y + dy, 1, false, 30); });
  const [x, y] = mapAt(M, 'scaladei', s, cx, cy), k = pop(t, S.name + .1, .45); if (k > 0) { pin(x, y, k); tag('Scala Dei', x, y - 92, k, true, 36); }
  calendarPage(860, 560, .4, pop(t, T.y94 - .45, .45), '1194', ''); tag(TX.prior, 540, 1350, pop(t, T.pro - .35, .45), false, 40); tag(TX.y1194, 540, 1460, pop(t, T.cer - .4, .45), true, 36); vignette(); }
function shLegend(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1a1c34'); g.addColorStop(.6, '#3a3456'); g.addColorStop(1, '#5a4a52'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(255,250,230,${.3 + .5 * Math.abs(Math.sin(t * 1.5 + i))})`; c.beginPath(); c.arc(rnd(i) * W, rnd(i + 9) * 900, 1.5 + rnd(i + 4) * 2.5, 0, 7); c.fill(); }
  c.fillStyle = '#2a2630'; c.beginPath(); c.moveTo(0, 1500); c.quadraticCurveTo(400, 1380, 1080, 1460); c.lineTo(1080, H); c.lineTo(0, H); c.fill();
  c.save(); c.fillStyle = 'rgba(255,248,220,.95)'; c.shadowColor = 'rgba(255,240,200,.8)'; c.shadowBlur = 40; c.beginPath(); c.arc(840, 560, 70, 0, 7); c.fill(); c.restore();
  pine(300, 1460, 1.25, pop(t, S.legend + .05, .45), '#2a4028'); ladder(300, 980, 900, 300, io(seg(t, S.legend + .2, T.cie + .4)), t); tag(TX.legend, 540, 470, pop(t, T.dio - .5, .45), true, 40); }
function shSoil(t) { bgPaper(t, .1); sun(860, 520, 70, t); for (let i = 0; i < 4; i++) vineSmall(200 + i * 230, 900, t, pop(t, S.soil + .05 + i * .06, .45));
  slate(540, 900, 1080, 560, pop(t, S.soil + .05, .45), t, seg(t, T.rif - .3, T.cal)); tag(TX.soil, 540, 470, pop(t, T.lli - .35, .45), true, 40); tag(TX.heat, 540, 1400, pop(t, T.rif - .3, .45), false, 36); }
function vineSmall(x, y, t, k, s = 1) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = '#5a3a22'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(8, -50, 0, -100); c.stroke();
  vineLeaf(-40, -120, .3, 0, -.4); vineLeaf(40, -120, .3, 0, .4); vineLeaf(0, -138, .34, 0, 0); grapes(-20, -82, .16, GAR, 0, 2); c.restore(); }
function shSlope(t) { bgPaper(t, .08); steep(t, pop(t, S.slope + .05, .45), io(seg(t, S.slope + .1, T.rip + .8)));
  const ka = seg(t, T.p60 - .6, T.p60); if (ka > 0) { c.save(); c.strokeStyle = K.gold; c.lineWidth = 8; c.beginPath(); c.arc(80, 1480, 220, -Math.atan2(540, 900) * ka, 0); c.stroke(); c.restore(); txt('60%', 360, 1420, 44, { w: 800, col: K.foam }); }
  tag(TX.slope, 540, 470, pop(t, T.p60 - .4, .45), true, 40); }
function shYield(t) { bgPaper(t, .12); vineSmall(300, 1260, t, pop(t, S.yield + .05, .45), 2.4);
  const ka = seg(t, T.bas - .2, T.chi - .3); if (ka > 0) arrowLine(420, 1000, 420 + 200 * ka, 1000, 1, K.gold, 10); scale(780, 1120, 1.1, pop(t, T.bas - .3, .45), io(seg(t, T.chi - .4, T.chi + .3)) * .66);
  pbunch(780, 1000, .45, pop(t, T.chi - .5, .45), t, 3); tag(TX.yield, 540, 470, pop(t, T.chi - .3, .45), true, 40); }
function shGrapes(t) { bgPaper(t, .1); const L = TX.grapes.split(' · '); card(300, 900, L[0], pop(t, S.grapes + .05, .45) * (1 + .06 * Math.sin(Math.PI * seg(t, T.gar - .3, T.gar + .3))), t, GAR); card(780, 900, L[1], pop(t, S.grapes + .15, .45) * (1 + .06 * Math.sin(Math.PI * seg(t, T.car - .3, T.car + .3))), t, CAR);
  glass(540, 1370, .6 * Math.min(1.05, pop(t, S.grapes + .05, .45)), INK[0], INK[1], .55, t); }
function shDoca(t) { sea(false); if (!PM) return; const M = PM.es, s = 1.47, cx = 520, cy = 560;
  drawMap(M, s, cx, cy, [...['PRT', 'FRA', 'AND', 'MAR', 'DZA', 'ITA', 'CHE', 'GBR', 'MCO'].map((k) => [k, K.land2, '#b49a6c', 1.5]), ['ESP', K.land, '#8a6a3a', 2], ['ESP:Cataluña', 'rgba(140,42,79,.28)', K.wine, 2], ['ESP/La Rioja', `rgba(140,42,79,${.1 + .3 * seg(t, T.rio - .4, T.rio)})`, K.wine, 2]]);
  const [mx, my] = mapAt(M, 'madrid', s, cx, cy); disc(mx, my, 10); tag('Madrid', mx, my + 46, 1, false, 30);
  const [px, py] = mapAt(M, 'priorat', s, cx, cy), k1 = pop(t, S.doca + .1, .45); if (k1 > 0) { pin(px, py, k1); tag('Priorat', px, py - 92, k1, true, 34); }
  const [rx, ry] = mapAt(M, 'rioja', s, cx, cy), k2 = pop(t, T.rio - .35, .45); if (k2 > 0) { pin(rx, ry, k2, K.gold); tag('Rioja', rx, ry - 92, k2, false, 34); } tag(TX.doca, 540, 1470, pop(t, T.due - .2, .45), true, 40); vignette(); }
function shRevival(t) { bgPaper(t, .12); rise(160, 1060, 760, 460, io(seg(t, S.revival + .05, T.fam))); calendarPage(860, 560, .4, pop(t, T.ott - .4, .45), '’80', 'anni');
  bottleRow(540, 1330, 5, seg(t, T.gru - .4, T.gru + .6)); tag(TX.revival, 420, 470, pop(t, T.ott - .3, .45), true, 36); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#141428'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,250,230,${.3 + .5 * Math.abs(Math.sin(t * 1.5 + i))})`; c.beginPath(); c.arc(rnd(i) * W, 700 + rnd(i + 9) * 500, 1.5 + rnd(i + 4) * 2.5, 0, 7); c.fill(); }
  ladder(760, 1500, 980, 760, 1, t); glass(400, 1270, .95, INK[0], INK[1], .55, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.name - .05, shName, 0, 0], [S.legend - .05, shLegend, 1, 0], [S.soil - .05, shSoil, 0, 1], [S.slope - .05, shSlope, 0, 1], [S.yield - .05, shYield, 0, 1],
  [S.grapes - .05, shGrapes, 0, 1], [S.doca - .05, shDoca, 0, 0], [S.revival - .05, shRevival, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
