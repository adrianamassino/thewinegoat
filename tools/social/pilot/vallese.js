/* Reel "Valais: mountain vineyards along the Rhône" (Dec 2026) — uses kit.js, uses art.js. Valais, Switzerland's largest wine canton: about
   5,200 ha, about a third of Swiss wine; over 100 km along the Rhône valley from Brig to Lake Geneva; a continental Alpine climate, dry and
   sunny, warmed and dried by the föhn (favonio); Pinot Noir the most planted grape, then Chasselas (Fendant) and Gamay; native grapes such as
   Petite Arvine and Cornalin; at Visperterminen vines climb to about 1,100 m, among the highest in Europe (Wine with Seth "Valais",
   swissinfo, Dec 2026). The upper Rhône is drawn by hand through approximate points. Map from Natural Earth (public domain); everything
   else is drawn (no emblems, no flags, no producer names). */
'use strict';
kitScenes(['hook', 'size', 'valley', 'climate', 'grapes', 'native', 'high', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-flower-crown-carrying-grape-basket.webp'], ['map', 'tools/social/pilot/vallesemap.js']]);
let VS = null; KIT.after = () => { VS = mapP(window.VALLESEMAP); };
const T = {
  svi: wordT(LI('hook'), 'svizzera', .1), rod: wordT(LI('hook'), 'rodano', .3), gra: wordT(LI('hook'), 'grande', .55), val: wordT(LI('hook'), 'vallese', .95),
  ett: wordT(LI('size'), 'ettari', .35), ter: wordT(LI('size'), 'terzo', .8),
  seg: wordT(LI('valley'), 'seguono', .15), cen: wordT(LI('valley'), 'cento', .45), bri: wordT(LI('valley'), 'briga', .7), gin: wordT(LI('valley'), 'ginevra', .95),
  alp: wordT(LI('climate'), 'alpino', .15), sec: wordT(LI('climate'), 'secco', .35), fav: wordT(LI('climate'), 'favonio', .6), asc: wordT(LI('climate'), 'caldo', .85),
  pn: wordT(LI('grapes'), 'nero', .25), cha: wordT(LI('grapes'), 'chasselas', .45), fen: wordT(LI('grapes'), 'fendant', .7), gam: wordT(LI('grapes'), 'gamay', .95),
  ant: wordT(LI('native'), 'antiche', .3), pa: wordT(LI('native'), 'arvine', .7), cor: wordT(LI('native'), 'cornalin', .95),
  vis: wordT(LI('high'), 'visperterminen', .1), m11: wordT(LI('high'), '1100', .55), eur: wordT(LI('high'), 'deuropa', .95),
  p2: wordT(LI('pay'), 'rodano', .9),
};
const PN = ['#4a3a6a', '#1a1230'], CHAS = ['#e0e69a', '#a8b048'], GAM = ['#5a3a7a', '#24123a'], ARV = ['#e8e4a0', '#b0a848'], CORN = ['#6a2a4a', '#2a0a1c'], RED = ['#a83a4a', '#5a1424'], WHITE = ['#f2eeb0', '#d6ce78'];
const RIV = ['r0', 'r1', 'r2', 'r3', 'r4', 'r5', 'r6', 'r7', 'r8', 'r9', 'r10', 'r11'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
function valaisMap(M, s, cx, cy, kv, kr) { drawMap(M, s, cx, cy, [['FRA', K.land2, '#8a6a3a', 2], ['ITA', K.land2, '#8a6a3a', 2], ['CHE', K.land, '#8a6a3a', 2.5], ['CHE/Valais', `rgba(184,134,43,${.1 + .4 * kv})`, `rgba(122,83,32,${.3 + .5 * kv})`, 3], ['lake:Lake Geneva', '#8fbcd4', '#3a6a9a', 2]]);
  if (kr > 0) { const pts = RIV.map((n) => M.pt[n]); c.save(); cam(cx, cy, s); riverLine(pts, kr, s, 8); c.restore(); } }
function pie(x, y, r, v, k, col) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  c.fillStyle = '#efe4c8'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.shadowColor = 'transparent'; if (v > 0) { c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * v); c.closePath(); c.fill(); }
  c.strokeStyle = K.foam; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); c.restore(); }
function alpValley(t, o = {}) {   // a deep Alpine valley: snowy peaks both sides, a river on the floor, terraced vines on the sunny side
  const dark = o.dark; const g = c.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, dark ? '#121a2a' : '#cfe0ee'); g.addColorStop(1, dark ? '#262c40' : '#f2ead8'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = dark ? '#262c3e' : '#8a8c96'; c.beginPath(); c.moveTo(-20, 1100); c.lineTo(-20, 560); c.lineTo(120, 420); c.lineTo(230, 560); c.lineTo(330, 470); c.lineTo(460, 900); c.lineTo(540, 1100); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(1100, 1100); c.lineTo(1100, 520); c.lineTo(960, 380); c.lineTo(860, 520); c.lineTo(760, 440); c.lineTo(620, 900); c.lineTo(540, 1100); c.closePath(); c.fill();
  c.fillStyle = dark ? 'rgba(230,236,246,.5)' : '#fbfaf6'; [[120, 420], [330, 470], [960, 380], [760, 440]].forEach(([x, y]) => { c.beginPath(); c.moveTo(x - 50, y + 64); c.lineTo(x, y); c.lineTo(x + 50, y + 64); c.closePath(); c.fill(); });
  const slope = new Path2D('M-20,1100 L-20,780 C120,700 280,760 420,900 L520,1100 Z'); c.fillStyle = dark ? '#1c2232' : '#a8bc78'; c.fill(slope); c.save(); c.clip(slope);
  c.strokeStyle = dark ? 'rgba(150,170,110,.3)' : '#8a7a5e'; c.lineWidth = 5; for (let i = 0; i < 10; i++) { c.beginPath(); c.moveTo(-20, 800 + i * 34); c.lineTo(520, 900 + i * 22); c.stroke(); } c.strokeStyle = dark ? 'rgba(150,170,110,.3)' : '#557a30'; c.lineWidth = 8; c.setLineDash([2, 16]);
  for (let i = 0; i < 10; i++) { c.beginPath(); c.moveTo(-20, 818 + i * 34); c.lineTo(520, 918 + i * 22); c.stroke(); } c.restore(); c.setLineDash([]);
  c.fillStyle = dark ? '#181e2c' : '#c8d4a8'; c.fillRect(-20, 1100, W + 40, 400); c.fillStyle = dark ? '#1a2a40' : '#7fb0cc'; c.beginPath(); c.moveTo(540, 1100); c.bezierCurveTo(500, 1200, 620, 1300, 560, 1500); c.lineTo(620, 1500); c.bezierCurveTo(680, 1300, 560, 1200, 580, 1100); c.closePath(); c.fill(); }
function warmWind(t, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = '#e08a3a'; c.lineWidth = 8; c.lineCap = 'round';
  for (let i = 0; i < 5; i++) { const y = 620 + i * 70, x0 = ((t * 220 + i * 210) % 1300) - 200; c.beginPath(); c.moveTo(x0, y); c.bezierCurveTo(x0 + 70, y - 24, x0 + 140, y + 24, x0 + 220, y); c.stroke(); } c.restore(); }
function terraces(t, k) {   // a very steep slope of narrow terraces held by dry stone walls, vines climbing to the top
  const g = c.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, '#cfe0ee'); g.addColorStop(1, '#f2ead8'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#8a8c96'; c.beginPath(); c.moveTo(560, 640); c.lineTo(760, 360); c.lineTo(900, 480); c.lineTo(1100, 300); c.lineTo(1100, 700); c.closePath(); c.fill(); c.fillStyle = '#fbfaf6'; c.beginPath(); c.moveTo(710, 430); c.lineTo(760, 360); c.lineTo(810, 430); c.closePath(); c.fill();
  for (let i = 0; i < 12; i++) { const kk = pop(t, k + (11 - i) * .05, .3); if (kk <= 0) continue; const y = 1380 - i * 62, x0 = 80 + i * 40; c.save(); c.globalAlpha = Math.min(1, kk); c.fillStyle = '#9a8a74'; c.fillRect(x0, y, 1100, 20); c.fillStyle = '#b4c488'; c.fillRect(x0, y - 42, 1100, 42);
    c.strokeStyle = '#557a30'; c.lineWidth = 7; c.lineCap = 'round'; for (let j = 0; j < 14; j++) { c.beginPath(); c.moveTo(x0 + 30 + j * 70, y - 6); c.lineTo(x0 + 30 + j * 70, y - 38); c.stroke(); } c.restore(); } }
function popGlass(x, y, s, k, cols, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); glass(0, 0, s, cols[0], cols[1], .5, t); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!VS) return; const M = VS.vs, cx = 500, cy = 280, s = 1.1; valaisMap(M, s, cx, cy, io(seg(t, T.val - .6, T.val + .2)), io(seg(t, T.rod - .5, T.rod + 1.2)));
  let [x, y] = atMap(560, 60, s, cx, cy); tag('Svizzera', x, y, pop(t, T.svi - .2, .45), true, 34); [x, y] = mapAt(M, 'r3', s, cx, cy); tag('Rodano', x, y - 60, pop(t, T.rod - .1, .45), false, 30);
  [x, y] = mapAt(M, 'sion', s, cx, cy); tag('Vallese', x + 40, y + 140, pop(t, T.val - .3, .45), true, 40); vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 84); }
function shSize(t) { bgPaper(t, .12); pie(540, 860, 260, (1 / 3) * io(seg(t, S.size + .1, T.ter + .3)), pop(t, S.size + .05, .45), K.wine); tag('≈ 1/3 del vino svizzero', 540, 1200, pop(t, T.ter - .3, .45), true, 36);
  const ka = pop(t, Math.min(T.ett - .4, S.size + .1), .45); if (ka > 0) { c.save(); c.globalAlpha = Math.min(1, ka); txt('≈ 5.200 ettari', 540, 480, 76, { serif: true, w: 800, col: K.wine }); c.restore(); } }
function shValley(t) { sea(false); if (!VS) return; const M = VS.vs, cx = 500, cy = 280, s = 1.15; valaisMap(M, s, cx, cy, 1, 1); const [bx, by] = mapAt(M, 'brig', s, cx, cy), [gx, gy] = mapAt(M, 'r11', s, cx, cy);
  const ka = io(seg(t, T.seg - .3, T.gin)); if (ka > 0) { const pts = RIV.map((n) => M.pt[n]); c.save(); cam(cx, cy, s); goldRoute(pts, ka, s, 9); c.restore(); }
  disc(bx, by, 10); tag('Briga', bx + 30, by - 56, pop(t, T.bri - .3, .45), true, 32); disc(gx, gy, 10); tag('Lago di Ginevra', gx + 40, gy - 56, pop(t, T.gin - .3, .45), true, 30);
  tag('> 100 km', 540, 1200, pop(t, T.cen - .3, .45), true, 40); vignette(); }
function shClimate(t) { alpValley(t); sun(840, 260, 70, t); warmWind(t, pop(t, T.fav - .4, .45)); tag('secco e soleggiato', 540, 560, pop(t, T.sec - .2, .45), true, 34); tag('favonio', 760, 900, pop(t, T.fav - .2, .45), true, 36);
  fadeB(1380, 1500); tag(TX.climate, 540, 1460, pop(t, T.asc, .45), true, 28); }
function shGrapes(t) { bgPaper(t, .12); [[230, 860, PN, 'Pinot Nero', T.pn], [540, 860, CHAS, 'Fendant (Chasselas)', T.fen], [850, 860, GAM, 'Gamay', T.gam]].forEach(([x, y, col, name, tt], i) => {
    grapes(x, y, .8 * Math.min(1.05, pop(t, Math.min(tt - .5, S.grapes + .1 + i * .15), .45)), col, (i - 1) * .05, i + 11); tag(name, x, y + 215, pop(t, tt - .25, .45), true, i === 1 ? 26 : 30); }); }
function shNative(t) { bgPaper(t, .12); grapes(320, 840, 1.0 * Math.min(1.05, pop(t, S.native + .05, .45)), ARV, .04, 14); grapes(760, 840, 1.0 * Math.min(1.05, pop(t, S.native + .25, .45)), CORN, -.04, 15);
  tag('Petite Arvine', 320, 1080, pop(t, T.pa - .3, .45), true, 36); tag('Cornalin', 760, 1080, pop(t, T.cor - .3, .45), true, 36); tag('uve antiche del posto', 540, 480, pop(t, T.ant - .2, .45), false, 34); }
function shHigh(t) { terraces(t, S.high + .05); const k = pop(t, T.m11 - .4, .45); if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(255,250,240,.9)'; rr(230, 470, 380, 120, 60); c.fill(); txt('≈ 1.100 m', 420, 552, 64, { serif: true, w: 800, col: K.wine }); c.restore(); }
  tag('Visperterminen', 420, 660, pop(t, T.vis - .2, .45), true, 34); fadeB(1380, 1500); tag('tra le più alte d’Europa', 540, 1460, pop(t, T.eur - .3, .45), true, 30); }
function shPay(t) { alpValley(t, { dark: true }); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(820, 1240, .75, WHITE[0], WHITE[1], .5, t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.size - .05, shSize, 0, 1], [S.valley - .05, shValley, 0, 0], [S.climate - .05, shClimate, 0, 1], [S.grapes - .05, shGrapes, 0, 1], [S.native - .05, shNative, 0, 1],
  [S.high - .05, shHigh, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
