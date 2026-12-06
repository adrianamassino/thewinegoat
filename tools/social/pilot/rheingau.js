/* Reel "Rheingau: where the Rhine turns west" (Dec 2026) — uses kit.js, uses art.js. Rheingau, Germany: the Rhine, which flows north,
   bends west at Wiesbaden for about 30 km; south-facing slopes; the forested Taunus hills protect from cold winds; Riesling on about three
   quarters of the vineyards (2,355 of 3,117 ha, 2025); Spätburgunder (Pinot Noir) about 390 ha; a former Cistercian abbey, one of the
   best-preserved medieval monastic complexes in Germany; by tradition, the value of late harvest (Spätlese) was discovered here in 1775
   (Wines of Germany, Dec 2026). The abbey is drawn generically, not as a portrait of a building; no names of estates.
   Map from Natural Earth (public domain); everything else is drawn (no emblems, no producer names). */
'use strict';
kitScenes(['hook', 'slopes', 'taunus', 'riesling', 'pinot', 'abbey', 'spatlese', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-peering-over-open-wine-book.webp'], ['map', 'tools/social/pilot/rheingaumap.js']]);
let RG = null; KIT.after = () => { RG = mapP(window.RHEINGAUMAP); };
const T = {
  ger: wordT(LI('hook'), 'germania', .1), ren: wordT(LI('hook'), 'reno', .3), nor: wordT(LI('hook'), 'nord', .5), ove: wordT(LI('hook'), 'ovest', .75), rg: wordT(LI('hook'), 'rheingau', .95),
  tre: wordT(LI('slopes'), 'trenta', .2), vig: wordT(LI('slopes'), 'vigne', .45), sud: wordT(LI('slopes'), 'sud', .7), fiu: wordT(LI('slopes'), 'fiume', .95),
  col: wordT(LI('taunus'), 'colline', .3), tau: wordT(LI('taunus'), 'taunus', .55), ven: wordT(LI('taunus'), 'venti', .85), fre: wordT(LI('taunus'), 'freddi', .95),
  qua: wordT(LI('riesling'), 'quarti', .35), ri: wordT(LI('riesling'), 'riesling', .95),
  pin: wordT(LI('pinot'), 'pinot', .3), spb: wordT(LI('pinot'), 'spätburgunder', .95),
  abb: wordT(LI('abbey'), 'abbazia', .3), cis: wordT(LI('abbey'), 'cistercense', .4), con: wordT(LI('abbey'), 'conservati', .85), ge2: wordT(LI('abbey'), 'germania', .95),
  tra: wordT(LI('spatlese'), 'tradizione', .15), y75: wordT(LI('spatlese'), '1775', .4), ven2: wordT(LI('spatlese'), 'vendemmia', .7), sl: wordT(LI('spatlese'), 'spätlese', .95),
  p2: wordT(LI('pay'), 'ovest', .9),
};
const RIES = ['#d8e48a', '#94a838'], PN = ['#4a3a6a', '#1a1230'], RED = ['#a83a4a', '#5a1424'], WHITE = ['#f2eeb0', '#d6ce78'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
function riverSlopes(t, o = {}) {   // seen from the south bank: the river in front, vine slopes rising north to the wooded Taunus, the sun behind us
  const dark = o.dark; const g = c.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, dark ? '#121a2a' : '#d4e2ec'); g.addColorStop(1, dark ? '#262c40' : '#f4ead6'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const forest = new Path2D('M-20,700 C160,600 360,580 560,610 C760,640 900,580 1100,600 L1100,820 L-20,820 Z'); c.fillStyle = dark ? '#18202c' : (o.forest ? '#4e6e44' : '#7a9a6a'); c.fill(forest);
  if (o.forest) { c.save(); c.clip(forest); for (let i = 0; i < 40; i++) { const x = rnd(i) * 1120 - 20, y = 610 + rnd(i + 3) * 160; c.fillStyle = dark ? '#121822' : (i % 2 ? '#3e5a36' : '#567a4a'); c.beginPath(); c.moveTo(x, y - 60); c.lineTo(x + 26, y + 10); c.lineTo(x - 26, y + 10); c.closePath(); c.fill(); } c.restore(); }
  const slope = new Path2D('M-20,780 C200,720 420,730 620,760 C820,790 960,740 1100,750 L1100,1240 L-20,1240 Z'); c.fillStyle = dark ? '#1c2232' : '#a8bc78'; c.fill(slope); c.save(); c.clip(slope);
  c.strokeStyle = dark ? 'rgba(150,170,110,.2)' : '#557a30'; c.lineWidth = 8; c.lineCap = 'round'; c.setLineDash([2, 18]); for (let i = 0; i < 28; i++) { const x = -40 + i * 42; c.beginPath(); c.moveTo(x, 1240); c.lineTo(x + 40, 740); c.stroke(); } c.restore(); c.setLineDash([]);
  c.fillStyle = dark ? '#2a2e3e' : '#e6d8b8'; [[200, 1236, 70, 50], [270, 1236, 60, 64], [820, 1236, 80, 54], [900, 1236, 60, 44]].forEach(([x, y, w, h]) => c.fillRect(x, y - h, w, h));
  const rv = c.createLinearGradient(0, 1240, 0, 1440); rv.addColorStop(0, dark ? '#1a2638' : '#7fb0cc'); rv.addColorStop(1, dark ? '#101824' : '#5a90b0'); c.fillStyle = rv; c.fillRect(-20, 1240, W + 40, 220);
  c.strokeStyle = dark ? 'rgba(160,180,200,.2)' : 'rgba(255,255,255,.55)'; c.lineWidth = 4; for (let i = 0; i < 6; i++) { const yy = 1270 + i * 30, x0 = ((t * 50 + i * 190) % 1300) - 150; c.beginPath(); c.moveTo(x0, yy); c.lineTo(x0 + 90, yy); c.stroke(); } }
function compass(x, y, r, k) {   // a small compass: north up, the arrow points south, towards the river and the viewer
  if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 16; c.fillStyle = K.foam; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = K.gold; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, r - 8, 0, 7); c.stroke(); txt('N', 0, -r + 40, 30, { w: 800, col: K.bronze }); c.fillStyle = K.wine; c.beginPath(); c.moveTo(-18, -10); c.lineTo(18, -10); c.lineTo(0, r - 22); c.closePath(); c.fill();
  txt('S', 0, r + 36, 30, { w: 800, col: K.wine }); c.restore(); }
function sunGlow(k) { if (k <= 0) return; c.save(); const g = c.createLinearGradient(0, 1240, 0, 740); g.addColorStop(0, `rgba(255,214,120,${.35 * Math.min(1, k)})`); g.addColorStop(1, 'rgba(255,214,120,0)'); c.fillStyle = g; c.fillRect(0, 740, W, 500); c.restore(); }
function coldWind(t, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = '#6aa8e0'; c.lineWidth = 9; c.lineCap = 'round';
  for (let i = 0; i < 4; i++) { const x = 180 + i * 240, p = (t * .8 + i * .3) % 1, y0 = 260 + p * 200; c.beginPath(); c.moveTo(x, y0); c.lineTo(x, y0 + 160); c.stroke(); c.beginPath(); c.moveTo(x - 24, y0 + 136); c.lineTo(x, y0 + 172); c.lineTo(x + 24, y0 + 136); c.stroke(); } c.restore(); }
function pie(x, y, r, v, k, col) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  c.fillStyle = '#efe4c8'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.shadowColor = 'transparent'; if (v > 0) { c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * v); c.closePath(); c.fill(); }
  c.strokeStyle = K.foam; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); c.restore(); }
function abbey(x, y, s, k, dark) {   // a plain medieval abbey: a long church with a small bell turret, a cloister of round arches
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); const wall = dark ? '#2e3244' : '#e4d6b8', roof = dark ? '#262a36' : '#7a6a5a', ink = dark ? '#161a24' : '#8a7a5e';
  c.fillStyle = wall; c.fillRect(-300, -170, 420, 170); c.fillStyle = roof; c.beginPath(); c.moveTo(-316, -166); c.lineTo(-90, -260); c.lineTo(136, -166); c.closePath(); c.fill(); c.fillStyle = wall; c.fillRect(-120, -330, 50, 90); c.fillStyle = roof; c.beginPath(); c.moveTo(-130, -326); c.lineTo(-95, -390); c.lineTo(-60, -326); c.closePath(); c.fill();
  c.fillStyle = ink; for (let i = 0; i < 5; i++) { rr(-270 + i * 80, -130, 26, 60, 13); c.fill(); } c.fillStyle = wall; c.fillRect(120, -110, 220, 110); c.fillStyle = ink; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(136 + i * 52, 0); c.lineTo(136 + i * 52, -50); c.arc(156 + i * 52, -50, 20, Math.PI, 0); c.lineTo(176 + i * 52, 0); c.closePath(); c.fill(); } c.restore(); }
function sealedLetter(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.rotate(Math.sin(t * 1.5) * .04); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 18; c.shadowOffsetY = 6;
  c.fillStyle = '#f2e6c8'; rr(-160, -100, 320, 200, 10); c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = 'rgba(122,83,32,.45)'; c.lineWidth = 4; c.beginPath(); c.moveTo(-160, -100); c.lineTo(0, 20); c.lineTo(160, -100); c.stroke();
  c.fillStyle = '#a8282e'; c.beginPath(); c.arc(0, 20, 30, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.25)'; c.beginPath(); c.arc(-8, 12, 10, 0, 7); c.fill(); c.restore(); }
function popGlass(x, y, s, k, cols, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); glass(0, 0, s, cols[0], cols[1], .5, t); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!RG) return; const M = RG.rg, cx = 520, cy = 330, s = 1.0;
  drawMap(M, s, cx, cy, [['DEU', K.land, '#8a6a3a', 2], ['DEU/Rheinland-Pfalz', '#e6dcc2', 'rgba(138,106,58,.6)', 2]]); c.save(); cam(cx, cy, s);
  const kr = io(seg(t, T.ren - .5, T.ove + .4)); riverLine(M.riv.Rhine || [], 1, s, 9); riverLine(M.riv.Main || [], 1, s, 6); c.restore();
  const ka = io(seg(t, T.nor - .3, T.nor + .5)), kw = io(seg(t, T.ove - .4, T.ove + .4)); let [x, y] = mapAt(M, 'mainz', s, cx, cy); arrowLine(x + 160, y + 300, x + 120, y + 60, ka, '#2f6f9f', 12);
  const [wx, wy] = mapAt(M, 'ruedesheim', s, cx, cy); arrowLine(x - 40, y - 70, wx + 80, wy - 70, kw, K.gold, 12); tag('Reno', x + 200, y + 240, pop(t, T.ren - .2, .45), true, 34);
  tag('ovest', (x + wx) / 2, y - 140, pop(t, T.ove - .2, .45), true, 34); [x, y] = mapAt(M, 'eltville', s, cx, cy); tag('Rheingau', x, y - 200, pop(t, T.rg - .3, .45), true, 40);
  vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); }
function shSlopes(t) { riverSlopes(t, {}); sunGlow(pop(t, T.sud - .3, .6)); compass(880, 430, 90, pop(t, T.sud - .4, .45)); const kd = io(seg(t, T.tre - .3, T.tre + .6)); if (kd > 0) { c.save(); c.strokeStyle = K.wine; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(80, 1300); c.lineTo(80 + 920 * kd, 1300); c.stroke(); c.restore(); }
  tag('≈ 30 km', 540, 1360, pop(t, T.tre, .45), true, 34); tag('vigne rivolte a sud', 540, 960, pop(t, T.sud - .2, .45), true, 36); }
function shTaunus(t) { riverSlopes(t, { forest: true }); coldWind(t, pop(t, T.ven - .4, .45)); tag('Taunus', 540, 650, pop(t, T.tau - .3, .45), true, 40); const kx = pop(t, T.fre - .2, .4); if (kx > 0) noEntry(860, 560, 50, kx);
  fadeB(1380, 1500); tag(TX.taunus, 540, 1460, pop(t, T.fre, .45), true, 30); }
function shRiesling(t) { bgPaper(t, .12); grapes(320, 840, 1.15 * Math.min(1.05, pop(t, S.riesling + .05, .45)), RIES, .04, 3); pie(770, 840, 210, .75 * io(seg(t, S.riesling + .2, T.qua + .4)), pop(t, S.riesling + .1, .45), '#9ab83a');
  tag('≈ 3/4', 770, 1100, pop(t, T.qua - .2, .45), true, 40); tag('Riesling', 320, 1080, pop(t, T.ri - .3, .45), true, 44); tag(TX.riesling, 540, 1450, pop(t, T.ri, .45), true, 30); }
function shPinot(t) { bgPaper(t, .12); grapes(340, 840, 1.1 * Math.min(1.05, pop(t, S.pinot + .05, .45)), PN, -.04, 5); popGlass(780, 880, .9, pop(t, T.pin, .45), RED, t);
  tag('Pinot Nero', 340, 1080, pop(t, T.pin - .2, .45), true, 40); tag('Spätburgunder', 780, 1220, pop(t, T.spb - .4, .45), true, 40); }
function shAbbey(t) { riverSlopes(t, { forest: true }); abbey(560, 860, 1.05, pop(t, T.abb - .4, .5), false); tag('abbazia cistercense', 540, 1010, pop(t, T.cis - .2, .45), true, 36); tag('medievale', 540, 520, pop(t, T.con - .4, .45), false, 32);
  fadeB(1380, 1500); tag(TX.abbey, 540, 1460, pop(t, T.ge2 - .2, .45), true, 30); }
function shSpatlese(t) { bgPaper(t, .12); calendarPage(270, 560, .45, pop(t, Math.min(T.y75 - .4, S.spatlese + .15), .45), '1775', ''); sealedLetter(780, 560, .9, pop(t, S.spatlese + .05, .45), t);
  grapes(540, 980, 1.05 * Math.min(1.05, pop(t, Math.min(T.ven2 - .5, S.spatlese + .3), .45)), ['#e2c25a', '#a07a28'], .04, 9); tag('Spätlese = vendemmia tardiva', 540, 1240, pop(t, T.sl - .3, .45), true, 32);
  tag(TX.spatlese, 540, 1440, pop(t, T.sl, .45), true, 26); }
function shPay(t) { riverSlopes(t, { dark: true, forest: true }); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(780, 1130, .8, WHITE[0], WHITE[1], .5, t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.slopes - .05, shSlopes, 0, 1], [S.taunus - .05, shTaunus, 0, 1], [S.riesling - .05, shRiesling, 0, 1], [S.pinot - .05, shPinot, 0, 1], [S.abbey - .05, shAbbey, 0, 1],
  [S.spatlese - .05, shSpatlese, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
