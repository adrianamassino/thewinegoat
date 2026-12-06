/* Reel "Blanc de Morgex et de La Salle: vineyards at the foot of Mont Blanc" (Dec 2026) — uses kit.js, uses art.js. Among the highest
   vineyards in Europe, at the foot of Mont Blanc, in the comuni of Morgex and La Salle (Aosta Valley): vines up to 1,200 m; Prié Blanc, a
   white grape native to the valley; vines still ungrafted, as cold and altitude keep phylloxera from doing harm; low pergolas that use, on
   cold nights, the heat the ground stored by day; still and sparkling wines; drunk young at 8–10 °C (Chamber of commerce of the Aosta Valley,
   Lovevda and research notes, Dec 2026). Map from Natural Earth (public domain); everything else is drawn (no emblems, no producer names). */
'use strict';
kitScenes(['hook', 'where', 'alt', 'grape', 'franco', 'pergola', 'styles', 'serve', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-sunglasses-sitting-on-barrel-with-wine.webp'], ['map', 'tools/social/pilot/morgexmap.js']]);
let MM = null; KIT.after = () => { MM = mapP(window.MORGEXMAP); };
const T = {
  mb: wordT(LI('hook'), 'bianco', .15), alt: wordT(LI('hook'), 'alte', .45), bl: wordT(LI('hook'), 'blanc', .7),
  vda: wordT(LI('where'), 'daosta', .3), mor: wordT(LI('where'), 'morgex', .7), sal: wordT(LI('where'), 'salle', .92),
  m12: wordT(LI('alt'), '1200', .5), alti: wordT(LI('alt'), 'altitudine', .85),
  pri: wordT(LI('grape'), 'prié', .2), aut: wordT(LI('grape'), 'autoctono', .7),
  fra: wordT(LI('franco'), 'franco', .15), inn: wordT(LI('franco'), 'innesto', .3), fre: wordT(LI('franco'), 'freddo', .5), fil: wordT(LI('franco'), 'fillossera', .75),
  bas: wordT(LI('pergola'), 'basse', .2), not: wordT(LI('pergola'), 'notte', .35), cal: wordT(LI('pergola'), 'calore', .6), gio: wordT(LI('pergola'), 'giorno', .95),
  fer: wordT(LI('styles'), 'fermo', .5), spu: wordT(LI('styles'), 'spumante', .9),
  g8: wordT(LI('serve'), '8', .65), g10: wordT(LI('serve'), '10', .85),
  p2: wordT(LI('pay'), 'monte', .8),
};
const PRIE = ['#e6ecb0', '#a8b65a'];
/* ---------- drawings ---------- */
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
function massif(y, k, o = {}) {   // a great snowy massif: a broad white summit, glaciers, a row of sharp rock needles on the right
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const dk = o.dark;
  const P = [[-60, 0], [80, -220], [190, -330], [300, -470], [380, -520], [470, -500], [560, -410], [640, -380], [700, -450], [740, -400], [790, -470], [830, -390], [880, -420], [960, -300], [1060, -220], [1140, -120], [1140, 0]];
  c.fillStyle = dk ? '#20263a' : '#8c93a2'; c.beginPath(); c.moveTo(-60, y); P.forEach(([x, h]) => c.lineTo(x, y + h)); c.closePath(); c.fill();
  if (!dk) { c.fillStyle = '#f6f8fb'; c.beginPath(); c.moveTo(120, y - 250); c.lineTo(190, y - 330); c.lineTo(300, y - 470); c.lineTo(380, y - 520); c.lineTo(470, y - 500); c.lineTo(560, y - 410); c.lineTo(610, y - 330);
    c.quadraticCurveTo(520, y - 300, 470, y - 200); c.quadraticCurveTo(420, y - 320, 340, y - 250); c.quadraticCurveTo(300, y - 150, 250, y - 120); c.quadraticCurveTo(230, y - 220, 160, y - 200); c.closePath(); c.fill();
    c.fillStyle = '#c9d6e6'; c.beginPath(); c.moveTo(380, y - 520); c.lineTo(470, y - 500); c.lineTo(560, y - 410); c.quadraticCurveTo(500, y - 380, 470, y - 300); c.quadraticCurveTo(440, y - 420, 380, y - 520); c.closePath(); c.fill();
    c.fillStyle = '#f6f8fb'; [[700, -450], [790, -470], [880, -420]].forEach(([x, h]) => { c.beginPath(); c.moveTo(x - 22, y + h + 50); c.lineTo(x, y + h); c.lineTo(x + 20, y + h + 46); c.closePath(); c.fill(); }); }
  c.fillStyle = dk ? '#171c2c' : '#7a8a6a'; c.beginPath(); c.moveTo(-60, y); for (let x = -60; x <= 1140; x += 40) c.lineTo(x, y - 60 - 30 * Math.sin(x / 120)); c.lineTo(1140, y + 10); c.lineTo(-60, y + 10); c.closePath(); c.fill(); c.restore(); }
function lowPergola(x0, x1, y, k, t, o = {}) {   // a low pergola: short posts, a flat frame of poles near the ground, the vines spread over it, bunches under the leaves
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const h = o.h || 110, s = o.s || 1, dk = o.dark;
  c.strokeStyle = dk ? '#1a1410' : '#7a5a36'; c.lineWidth = 9 * s; c.lineCap = 'round'; for (let x = x0; x <= x1; x += 120 * s) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - h); c.stroke(); }
  c.lineWidth = 7 * s; c.beginPath(); c.moveTo(x0 - 20, y - h); c.lineTo(x1 + 20, y - h); c.stroke(); c.strokeStyle = dk ? '#2a1f16' : '#6a4a2c'; c.lineWidth = 8 * s;
  for (let x = x0 + 60 * s; x < x1; x += 240 * s) { c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 10, y - h * .6, x - 6, y - h - 4); c.stroke(); }
  if (!dk && o.fruit !== false) for (let x = x0 + 40 * s; x < x1 - 20; x += 110 * s) grapes(x + 20 * Math.sin(x), y - h + 46 * s, .2 * s, PRIE, 0, Math.floor(x));
  for (let x = x0 - 10; x < x1 + 20; x += 34 * s) { const ly = y - h - 14 * s - rnd(x) * 22 * s; if (dk) { c.fillStyle = '#1f2d1c'; c.beginPath(); c.ellipse(x, ly, 24 * s, 15 * s, rnd(x) * 2, 0, 7); c.fill(); } else vineLeaf(x, ly, .24 * s + rnd(x + 3) * .05 * s, 0, rnd(x) * 2 - 1); }
  c.restore(); }
function heatUp(x0, x1, y, k, t) {   // warm air rising from the ground into the canopy
  if (k <= 0) return; c.save(); c.strokeStyle = '#f08a3a'; c.lineCap = 'round'; c.lineWidth = 7;
  for (let i = 0; i < 9; i++) { const x = x0 + (x1 - x0) * (i + .5) / 9, u = (t * .7 + rnd(i)) % 1; c.globalAlpha = Math.min(1, k) * Math.sin(u * Math.PI) * .9; c.beginPath();
    for (let j = 0; j <= 10; j++) { const yy = y - 10 - u * 120 - j * 9, xx = x + Math.sin(j * .9 + t * 3 + i) * 8; j ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); } c.restore(); }
function vineRoots(x, y, k, t, o = {}) {   // a vine on its own roots: one trunk from the leaves down into the soil, no graft
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = '#9a7a52'; c.fillRect(0, y, W, 520); for (let i = 0; i < 80; i++) { c.fillStyle = 'rgba(80,60,40,.35)'; c.beginPath(); c.arc(rnd(i) * W, y + 20 + rnd(i + 4) * 480, 3 + rnd(i + 2) * 4, 0, 7); c.fill(); }
  c.fillStyle = '#86a556'; c.fillRect(0, y - 12, W, 14); c.strokeStyle = '#6a4a2c'; c.lineWidth = 26; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y + 30); c.bezierCurveTo(x - 10, y - 120, x + 16, y - 240, x, y - 330); c.stroke();
  roots(x, y + 20, 1.1, 1); [[-90, -380, -.6], [70, -390, .6], [0, -430, 0], [-150, -330, -1], [140, -330, 1]].forEach(([dx, dy, r]) => vineLeaf(x + dx, y + dy, .5, 0, r)); grapes(x - 60, y - 250, .4, PRIE, .1, 3);
  if (o.mark > 0) { c.strokeStyle = `rgba(184,134,43,${Math.min(1, o.mark)})`; c.lineWidth = 8; c.setLineDash([16, 10]); c.beginPath(); c.ellipse(x, y + 120, 200, 210, 0, 0, 7); c.stroke(); c.setLineDash([]); }
  c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { const g = c.createLinearGradient(0, 0, 0, 1200); g.addColorStop(0, '#cfe0ee'); g.addColorStop(1, '#f2ead8'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  massif(1060, pop(t, .1, .6)); c.fillStyle = '#9fb070'; c.fillRect(0, 1060, W, H - 1060); lowPergola(60, 1020, 1420, pop(t, T.alt - .4, .5), t, { h: 130, s: 1.2 });
  tag('Monte Bianco', 400, 560, pop(t, T.mb - .1, .45), true, 34); title2(TX.a1, TX.a2, 330, pop(t, .15, .5), false, 80); }
function shWhere(t) { sea(false); if (!MM) return; const M = MM.mg, [cx, cy, s] = camEase([[0, 470, 470, 1.0], [T.mor - .4, 400, 520, 1.7]], t);
  drawMap(M, s, cx, cy, [['FRA', '#e2d5b6', '#a89270', 1.5], ['CHE', '#e2d5b6', '#a89270', 1.5], ['ITA', K.land2, '#8a6a3a', 2], ['ITA:Valle d\'Aosta', K.land, '#8a6a3a', 2.5]]);
  c.save(); cam(cx, cy, s); riverLine(M.riv['Dora Baltea'] || [], 1, s, 7); c.restore();
  let [x, y] = mapAt(M, 'montebianco', s, cx, cy); c.save(); c.globalAlpha = Math.min(1, pop(t, S.where + .05, .45)); mountains(x, y + 20, .55, true); c.restore(); tag('Monte Bianco', x + 20, y - 90, pop(t, S.where + .15, .45), false, 30);
  [x, y] = atMap(500, 690, s, cx, cy); tag('Valle d’Aosta', x, y, pop(t, T.vda - .3, .45), false, 32);
  [x, y] = mapAt(M, 'morgex', s, cx, cy); pin(x, y, pop(t, T.mor - .3, .45)); tag('Morgex', x - 120, y - 70, pop(t, T.mor - .2, .45), true, 34);
  [x, y] = mapAt(M, 'lasalle', s, cx, cy); pin(x, y, pop(t, T.sal - .3, .45)); tag('La Salle', x + 110, y + 60, pop(t, T.sal - .2, .45), true, 34); vignette(); }
function shAlt(t) { const g = c.createLinearGradient(0, 0, 0, 1400); g.addColorStop(0, '#d4e2ee'); g.addColorStop(1, '#f2ead8'); c.fillStyle = g; c.fillRect(0, 0, W, H); massif(760, 1);
  c.fillStyle = '#93a56c'; c.beginPath(); c.moveTo(0, 1420); c.lineTo(0, 1180); c.quadraticCurveTo(420, 1120, 1080, 640); c.lineTo(1080, 1420); c.closePath(); c.fill(); fadeB(1400, 1520);
  const lv = [[300, 1260], [600, 1100], [900, 920], [1200, 760]], kr = io(seg(t, S.alt + .1, T.m12 + .5));
  lv.forEach(([m, yy], i) => { const k = pop(t, S.alt + .1 + i * .25, .4); if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k) * .9; c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 4; c.setLineDash([12, 10]);
    c.beginPath(); c.moveTo(0, yy); c.lineTo(W, yy); c.stroke(); c.setLineDash([]); c.restore(); txt(String(m).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' m', 90, yy - 26, 30, { w: 800, col: K.bronze }); });
  lowPergola(760, 1000, 800, pop(t, T.m12 - .3, .45), t, { h: 50, s: .6 }); tag('1.200 m', 880, 680, pop(t, T.m12, .45), true, 40); }
function shGrape(t) { bgPaper(t, .1); grapes(540, 780, 1.0 * Math.min(1.05, pop(t, S.grape + .05, .45)), PRIE, Math.sin(t) * .03, 2); tag('Prié Blanc', 540, 1180, pop(t, T.pri - .1, .45), true, 48);
  tag(TX.grape.split(': ')[1], 540, 1300, pop(t, T.aut - .3, .45), false, 36); }
function shFranco(t) { const g = c.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, '#d8e4ec'); g.addColorStop(1, '#f2ead8'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  vineRoots(400, 860, pop(t, S.franco + .05, .45), t, { mark: pop(t, T.inn - .3, .45) }); fadeB(1380, 1460);
  const kf = pop(t, T.fre - .3, .45); if (kf > 0) for (let i = 0; i < 9; i++) snowflake(620 + rnd(i) * 400, 160 + rnd(i + 3) * 420 + ((t * 40 + i * 50) % 120), 16 + rnd(i) * 12, Math.min(1, kf) * .9, '#9ab8d0');
  louse(800, 1080, .9, t, pop(t, T.fil - .4, .45)); noEntry(800, 1080, 120, pop(t, T.fil - .1, .45)); tag(TX.franco, 540, 1440, pop(t, T.inn - .2, .45), true, 32); }
function shPergola(t) { const nt = io(seg(t, T.not - .5, T.not + .3)), g = c.createLinearGradient(0, 0, 0, 1300); g.addColorStop(0, `rgb(${lerp(206, 22, nt)},${lerp(224, 28, nt)},${lerp(236, 52, nt)})`); g.addColorStop(1, `rgb(${lerp(242, 50, nt)},${lerp(234, 48, nt)},${lerp(216, 78, nt)})`);
  c.fillStyle = g; c.fillRect(0, 0, W, H); if (nt > 0) { c.save(); c.globalAlpha = nt; moon(860, 300, 60); for (let i = 0; i < 30; i++) { c.fillStyle = 'rgba(255,250,230,.7)'; c.beginPath(); c.arc(rnd(i) * W, rnd(i + 4) * 700, 2 + rnd(i + 2) * 2, 0, 7); c.fill(); } c.restore(); }
  else sun(860, 300, 70, t); massif(900, 1, { dark: nt > .5 }); c.fillStyle = nt > .5 ? '#2a2418' : '#a08a5c'; c.fillRect(0, 1260, W, H - 1260);
  const gl = io(seg(t, T.cal - .4, T.cal + .6)); if (gl > 0) { const gg = c.createLinearGradient(0, 1240, 0, 1360); gg.addColorStop(0, `rgba(240,130,50,${.55 * gl})`); gg.addColorStop(1, 'rgba(240,130,50,0)'); c.fillStyle = gg; c.fillRect(0, 1180, W, 200); }
  lowPergola(80, 1000, 1260, pop(t, S.pergola + .05, .45), t, { h: 150, s: 1.3 }); heatUp(80, 1000, 1260, gl, t); if (nt < .5) fadeB(1440, 1540);
  tag(TX.pergola, 540, 1440, pop(t, T.cal - .2, .45), true, 30); }
function shStyles(t) { bgPaper(t, .1); glass(330, 1000, .85 * Math.min(1.05, pop(t, S.styles + .05, .45)), '#eef0bc', '#d6da8e', .45, t); tag('fermo', 330, 1330, pop(t, T.fer - .3, .45), true, 38);
  flute(760, 980, 1.2, pop(t, T.spu - .6, .45), t, '#f2ecb0'); tag('spumante', 760, 1330, pop(t, T.spu - .3, .45), true, 38); }
function shServe(t) { bgPaper(t, .1); const lv = .12 + .2 * io(seg(t, S.serve + .2, T.g10 + .3)); thermoM(330, 900, 1.6, pop(t, S.serve + .05, .45), lv, '#5a9ad0');
  const kb = pop(t, T.g8 - .3, .45); if (kb > 0) { c.save(); c.globalAlpha = Math.min(1, kb); txt('8–10°', 720, 820, 150, { serif: true, w: 800, col: K.wine }); c.restore(); }
  glass(720, 1160, .5 * Math.min(1.05, pop(t, S.serve + .3, .45)), '#eef0bc', '#d6da8e', .45, t); for (let i = 0; i < 6; i++) snowflake(600 + rnd(i) * 260, 1000 + rnd(i + 2) * 180, 10, .6 * Math.min(1, kb), '#9ab8d0');
  tag(TX.serve, 540, 1440, pop(t, T.g10, .45), true, 36); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#121828'); g.addColorStop(1, '#2a2a3a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); massif(1220, 1, { dark: true });
  c.save(); c.globalAlpha = .55; c.fillStyle = '#dfe6f2'; c.beginPath(); c.moveTo(300, 1220 - 470); c.lineTo(380, 1220 - 520); c.lineTo(470, 1220 - 500); c.lineTo(540, 1220 - 430); c.quadraticCurveTo(450, 1220 - 420, 380, 1220 - 470); c.closePath(); c.fill(); c.restore();
  lowPergola(40, 1040, 1700, 1, t, { h: 160, s: 1.3, dark: true }); glass(780, 1300, .78, '#eef0bc', '#d6da8e', .45, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.where - .05, shWhere, 0, 0], [S.alt - .05, shAlt, 0, 1], [S.grape - .05, shGrape, 0, 1], [S.franco - .05, shFranco, 0, 1], [S.pergola - .05, shPergola, 0, 1], [T.not + .1, shPergola, 1, 0],
  [S.styles - .05, shStyles, 0, 1], [S.serve - .05, shServe, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
