/* Reel "Chablis: the white born from an ancient sea" (Dec 2026) — uses kit.js, uses art.js. Chablis, the north-west corner of Burgundy
   (Yonne): Chardonnay only; Kimmeridgian marls full of small fossil oysters (Exogyra virgula); four levels (Petit Chablis, Chablis, Premier
   Cru, Grand Cru); seven Grand Cru climats on one hillside on the right bank of the Serein; spring frosts can badly damage the vines; little
   oak, more often for Premier and Grand Cru (Wine Folly, Decanter, Dec 2026). Map from Natural Earth (public domain); everything else is
   drawn (no emblems, no producer names). */
'use strict';
kitScenes(['hook', 'where', 'grape', 'soil', 'levels', 'grandcru', 'frost', 'oak', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-beret-with-magnifying-glass.webp'], ['map', 'tools/social/pilot/chablismap.js']]);
let CB = null; KIT.after = () => { CB = mapP(window.CHABLISMAP); };
const T = {
  bor: wordT(LI('hook'), 'borgogna', .1), fon: wordT(LI('hook'), 'fondale', .6), cha: wordT(LI('hook'), 'chablis', .95),
  ang: wordT(LI('where'), 'angolo', .2), bo2: wordT(LI('where'), 'borgogna', .5), vil: wordT(LI('where'), 'villaggio', .8),
  chd: wordT(LI('grape'), 'chardonnay', .9),
  mar: wordT(LI('soil'), 'marne', .3), kim: wordT(LI('soil'), 'kimmeridgiano', .45), fos: wordT(LI('soil'), 'fossili', .7), ost: wordT(LI('soil'), 'ostriche', .95),
  pet: wordT(LI('levels'), 'petit', .45), ch2: wordT(LI('levels'), 'chablis', .6), pre: wordT(LI('levels'), 'premier', .75), gra: wordT(LI('levels'), 'grand', .9),
  set: wordT(LI('grandcru'), 'sette', .25), col: wordT(LI('grandcru'), 'collina', .55), ser: wordT(LI('grandcru'), 'serein', .95),
  pri: wordT(LI('frost'), 'primavera', .1), gel: wordT(LI('frost'), 'gelate', .25), vit: wordT(LI('frost'), 'viti', .95),
  leg: wordT(LI('oak'), 'legno', .1), poc: wordT(LI('oak'), 'poco', .3), pr2: wordT(LI('oak'), 'premier', .7), gr2: wordT(LI('oak'), 'grand', .9),
  p2: wordT(LI('pay'), 'mare', .9),
};
const CHD = ['#e8e48e', '#b8b04a'], WHITE = ['#f0ecb0', '#d8d07a'];
/* ---------- drawings ---------- */
function crescent(x, y, r, bg) { c.save(); c.fillStyle = '#f1e7c4'; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.fillStyle = bg; c.beginPath(); c.arc(x + r * .45, y - r * .3, r * .85, 0, 7); c.fill(); c.restore(); }
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
function fossilOyster(x, y, s, rot, a) {   // a small fossil oyster: a curved, ridged shell like a comma
  if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = '#f8f2e0'; c.strokeStyle = 'rgba(120,100,70,.55)'; c.lineWidth = 3;
  c.beginPath(); c.moveTo(-30, 10); c.bezierCurveTo(-34, -24, 0, -40, 26, -26); c.bezierCurveTo(14, -14, 6, 4, 10, 22); c.bezierCurveTo(-4, 26, -22, 24, -30, 10); c.closePath(); c.fill(); c.stroke();
  for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-24 + i * 9, 14 - i * 2); c.quadraticCurveTo(-14 + i * 9, -14 - i * 2, 8 + i * 4, -26 + i * 3); c.stroke(); } c.restore(); }
function marl(y0, y1, t, k, dense) {   // a section of pale Kimmeridgian marl, full of little fossil oysters
  c.save(); const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#e4dcc6'); g.addColorStop(1, '#c8bca0'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0);
  c.strokeStyle = 'rgba(130,110,80,.18)'; c.lineWidth = 3; for (let i = 0; i < 8; i++) { const y = y0 + (i + .5) * (y1 - y0) / 8; c.beginPath(); for (let x = -20; x <= W + 20; x += 40) c.lineTo(x, y + 8 * Math.sin(x / 120 + i)); c.stroke(); }
  const n = dense ? 70 : 40; for (let i = 0; i < n; i++) fossilOyster(rnd(i) * W, y0 + 20 + rnd(i + 30) * (y1 - y0 - 40), .55 + rnd(i + 7) * .5, rnd(i + 3) * 6, Math.min(1, k * 2 - rnd(i + 11)));
  c.restore(); }
function vineRows(y0, y1, n, col) { c.save(); c.strokeStyle = col; c.lineWidth = 12; c.lineCap = 'round'; c.setLineDash([2, 24]); for (let i = 0; i < n; i++) { const y = lerp(y0, y1, i / Math.max(1, n - 1)); c.beginPath(); c.moveTo(-20, y); c.lineTo(W + 20, y + 6); c.stroke(); } c.restore(); }
function step(x, y, w, h, k, col, label, dark) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.translate(x, y); const z = .9 + .1 * Math.min(1, k); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 16; c.shadowOffsetY = 6;
  c.fillStyle = col; rr(-w / 2, -h / 2, w, h, 16); c.fill(); c.shadowColor = 'transparent'; fitTxt(label, 0, 14, 42, w - 40, { serif: true, w: 800, col: dark ? K.foam : K.ink }); c.restore(); }
function popGlass(x, y, s, k, cols, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); glass(0, 0, s, cols[0], cols[1], .5, t); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { const g = c.createLinearGradient(0, 0, 0, 700); g.addColorStop(0, '#d4e2ec'); g.addColorStop(1, '#f2ead6'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#9cb072'; c.beginPath(); c.moveTo(-20, 980); c.quadraticCurveTo(540, 640, 1100, 900); c.lineTo(1100, 1000); c.lineTo(-20, 1000); c.closePath(); c.fill(); c.save(); c.beginPath(); c.moveTo(-20, 980); c.quadraticCurveTo(540, 640, 1100, 900); c.lineTo(1100, 1000); c.lineTo(-20, 1000); c.closePath(); c.clip(); vineRows(760, 990, 7, '#5d7d38'); c.restore();
  marl(990, H, t, pop(t, S.hook + .05, .6) + io(seg(t, T.fon - .5, T.fon + .5)), false);
  const kw = io(seg(t, T.fon - .6, T.fon + .2)) * (1 - io(seg(t, T.fon + .8, T.cha))); if (kw > 0) { c.save(); c.globalAlpha = kw * .45; c.fillStyle = '#7ab8c8'; c.fillRect(0, 990, W, H - 990); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 4;
    for (let i = 0; i < 8; i++) { const y = 1040 + i * 110, d = (t * 30 + i * 60) % 160; c.beginPath(); for (let x = -160 + d; x < W; x += 160) { c.moveTo(x, y); c.quadraticCurveTo(x + 30, y - 8, x + 60, y); } c.stroke(); } c.restore(); }
  tag('Borgogna', 540, 620, pop(t, T.bor - .1, .45), true, 36); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); }
function shWhere(t) { sea(false); if (!CB) return; const M = CB.cb, [cx, cy, s] = camEase([[0, 520, 600, .7], [T.bo2 - .2, 430, 520, 1.15]], t), kp = io(seg(t, T.ang - .3, T.ang + .4));
  drawMap(M, s, cx, cy, [['FRA', K.land2, '#8a6a3a', 2], ['FRA/Yonne', `rgba(184,134,43,${.1 + .3 * kp})`, `rgba(122,83,32,${.3 + .5 * kp})`, 3], ["FRA/Côte-d'Or", K.land, 'rgba(138,106,58,.6)', 2], ['FRA/Saône-et-Loire', K.land, 'rgba(138,106,58,.6)', 2], ['FRA/Nièvre', K.land, 'rgba(138,106,58,.6)', 2]]);
  c.save(); cam(cx, cy, s); riverLine(M.riv.Yonne || [], 1, s, 5); riverLine(M.riv.Loire || [], 1, s, 6); c.restore();
  let [x, y] = atMap(620, 800, s, cx, cy); tag('Borgogna', x, y, pop(t, S.where + .05, .45), false, 34);
  [x, y] = mapAt(M, 'dijon', s, cx, cy); disc(x, y, 9); tag('Digione', x, y + 50, pop(t, S.where + .2, .45), false, 26);
  [x, y] = mapAt(M, 'chablis', s, cx, cy); pin(x, y, pop(t, T.vil - .35, .45)); tag('Chablis', x + 40, y - 100, pop(t, T.vil - .25, .45), true, 38);
  tag(TX.where, 540, 1470, pop(t, T.vil, .45), true, 26); vignette(); }
function shGrape(t) { bgPaper(t, .12); grapes(540, 820, 1.4 * Math.min(1.05, pop(t, S.grape + .05, .45)), CHD, Math.sin(t) * .03, 3); tag('Chardonnay', 540, 1080, pop(t, T.chd - .4, .45), true, 44);
  stamp('100%', 820, 560, pop(t, T.chd - .1, .4), -.12); tag(TX.grape, 540, 1450, pop(t, T.chd, .45), true, 34); }
function shSoil(t) { bgPaper(t, .12); marl(520, 1340, t, pop(t, S.soil + .05, .6), true); const km = pop(t, T.fos - .3, .45);
  if (km > 0) { c.save(); c.translate(560, 900); const z = Math.min(km, 1.05); c.scale(z, z); c.fillStyle = 'rgba(255,250,240,.9)'; c.beginPath(); c.arc(0, 0, 170, 0, 7); c.fill(); fossilOyster(0, 6, 3.4, -.3, 1); c.restore(); magnifier(560, 900, 175, km); }
  tag('Kimmeridgiano', 540, 460, pop(t, T.kim - .3, .45), true, 40); tag(TX.soil, 540, 1450, pop(t, T.ost - .2, .45), true, 28); }
function shLevels(t) { bgPaper(t, .12); step(540, 1220, 860, 130, pop(t, Math.min(T.pet - .3, S.levels + .1), .45), '#e8dcb8', 'Petit Chablis'); step(540, 1070, 700, 130, pop(t, Math.min(T.ch2 - .3, S.levels + .25), .45), '#d8c890', 'Chablis');
  step(540, 920, 540, 130, pop(t, Math.min(T.pre - .3, S.levels + .4), .45), '#c8a860', 'Premier Cru'); step(540, 770, 380, 130, pop(t, Math.min(T.gra - .3, S.levels + .55), .45), K.wine, 'Grand Cru', true);
  const kn = pop(t, S.levels + .05, .45); if (kn > 0) { c.save(); c.globalAlpha = Math.min(1, kn); txt('4', 540, 600, 150, { serif: true, w: 800, col: K.wine }); txt('livelli', 540, 660, 40, { w: 800, col: K.bronze }); c.restore(); }
  tag(TX.levels, 540, 1450, pop(t, T.gra, .45), true, 28); }
function shGrandcru(t) { const g = c.createLinearGradient(0, 0, 0, 800); g.addColorStop(0, '#d4e2ec'); g.addColorStop(1, '#f2ead6'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const hill = new Path2D('M-20,1220 Q300,560 760,760 Q980,860 1100,1000 L1100,1300 L-20,1300 Z'); c.fillStyle = '#a8b880'; c.fill(hill);
  c.save(); c.clip(hill); for (let i = 0; i < 7; i++) { const k = pop(t, T.set - .5 + i * .1, .4); if (k <= 0) continue; const x0 = 80 + i * 130; c.globalAlpha = Math.min(1, k); c.fillStyle = i % 2 ? '#7a9a48' : '#8fae54'; c.beginPath(); c.moveTo(x0, 1300); c.lineTo(x0 + 40, 600); c.lineTo(x0 + 170, 600); c.lineTo(x0 + 130, 1300); c.closePath(); c.fill(); }
  c.globalAlpha = 1; vineRows(700, 1280, 12, 'rgba(70,100,40,.45)'); c.restore();
  c.fillStyle = '#8ab0c0'; c.fillRect(-20, 1300, W + 40, 120); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 4; for (let i = 0; i < 2; i++) { const y = 1335 + i * 45, d = (t * 30 + i * 60) % 140; c.beginPath(); for (let x = -140 + d; x < W; x += 140) { c.moveTo(x, y); c.quadraticCurveTo(x + 30, y - 8, x + 60, y); } c.stroke(); }
  tag('Serein', 900, 1360, pop(t, T.ser - .3, .45), false, 30); const kd = pop(t, T.set - .3, .45); if (kd > 0) { c.save(); c.translate(860, 520); const z = Math.min(kd, 1.05); c.scale(z, z); disc(0, 0, 100); txt('7', 0, 20, 90, { serif: true, w: 800, col: K.wine }); c.restore(); }
  fadeB(1400, 1540); tag(TX.grandcru, 540, 1470, pop(t, T.ser, .45), true, 30); }
function shFrost(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1a2440'); g.addColorStop(1, '#3a4a6a'); c.fillStyle = g; c.fillRect(0, 0, W, H); moon(820, 420, 70);
  c.fillStyle = '#2a3450'; c.fillRect(0, 1180, W, H - 1180); for (let i = 0; i < 5; i++) { const x = 140 + i * 200; c.strokeStyle = '#4a3a2c'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, 1180); c.lineTo(x, 1000); c.stroke();
    c.fillStyle = 'rgba(190,220,235,.9)'; [[-40, -10], [0, -40], [40, -10], [-20, 20], [24, 18]].forEach(([dx, dy]) => { c.beginPath(); c.arc(x + dx, 980 + dy, 26, 0, 7); c.fill(); }); }
  for (let i = 0; i < 30; i++) snowflake(rnd(i) * W, (rnd(i + 5) * 1400 + t * 60) % 1400, 10 + rnd(i + 2) * 12, .5 + .5 * rnd(i + 9));
  thermoM(540, 640, .9, pop(t, S.frost + .05, .45), .15 * (1 - io(seg(t, T.gel - .3, T.gel + .6))) + .05, '#6aa8e0'); tag('gelate di primavera', 540, 1300, pop(t, T.gel - .2, .45), true, 36); }
function shOak(t) { bgPaper(t, .12); tankS(330, 920, .95, pop(t, S.oak + .05, .45), t, { fill: '#e8e0a0', level: 120 });
  barrelS(790, 1000, .8, pop(t, T.pr2 - .4, .45)); tag('Premier · Grand Cru', 790, 1260, pop(t, T.gr2 - .4, .45), true, 30); tag(TX.oak, 540, 1450, pop(t, T.gr2, .45), true, 26); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#141a26'); g.addColorStop(1, '#2a3040'); c.fillStyle = g; c.fillRect(0, 0, W, H); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16);
  fossilOyster(330, 1250, 3.2, -.3 + Math.sin(t) * .05, .9); glass(760, 1250, .8, WHITE[0], WHITE[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.where - .05, shWhere, 0, 0], [S.grape - .05, shGrape, 0, 1], [S.soil - .05, shSoil, 0, 1], [S.levels - .05, shLevels, 0, 1], [S.grandcru - .05, shGrandcru, 0, 1],
  [S.frost - .05, shFrost, 1, 0], [S.oak - .05, shOak, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
