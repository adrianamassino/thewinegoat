/* Reel "Ahr: the red wine of the north" (Dec 2026) — uses kit.js, uses art.js. The Ahr, one of Germany's northernmost wine regions, famous for red
   wine: about 535 ha along 24 km of the Ahr river, which flows into the Rhine; red varieties on 79% of the vineyards, Pinot Noir about two thirds;
   steep, terraced slopes of slate, greenhouse-like in the steepest sites; in July 2021 (summer) a flood devastated the valley and most of its wineries; the
   growers sold bottles saved from the mud, still dirty, and raised millions to rebuild (Wines of Germany: Ahr; Wine with Seth: 2021 Ahr flood;
   Marketplace, Sept 2021; Dec 2026). Maps from Natural Earth (public domain); the Ahr river and the vineyards are drawn by hand (approximate);
   no emblems, no flags, no producer names, no people. */
'use strict';
kitScenes(['hook', 'size', 'red', 'slopes', 'greenhouse', 'flood', 'flutwein', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-winking-with-glass-of-red-wine.webp'], ['map', 'tools/social/pilot/ahrmap.js']]);
let AH = null; KIT.after = () => { AH = mapP(window.AHRMAP); };
const T = {
  nor: wordT(LI('hook'), 'nord', .3), ger: wordT(LI('hook'), 'germania', .45), ros: wordT(LI('hook'), 'rosso', .8), ahr: wordT(LI('hook'), 'lahr', .97),
  pic: wordT(LI('size'), 'piccola', .05), ha: wordT(LI('size'), '535', .3), km: wordT(LI('size'), '24', .5), fiu: wordT(LI('size'), 'fiume', .65), ren: wordT(LI('size'), 'reno', .97),
  qua: wordT(LI('red'), 'quattro', .15), ros2: wordT(LI('red'), 'rossa', .5), ter: wordT(LI('red'), 'terzi', .7), pin: wordT(LI('red'), 'pinot', .9),
  rip: wordT(LI('slopes'), 'ripidissimi', .45), trz: wordT(LI('slopes'), 'terrazze', .7), ard: wordT(LI('slopes'), 'ardesia', .95),
  mit: wordT(LI('greenhouse'), 'mite', .55), ser: wordT(LI('greenhouse'), 'serra', .95),
  lug: wordT(LI('flood'), 'nellestate', .1), all: wordT(LI('flood'), 'unalluvione', .4), can: wordT(LI('flood'), 'cantine', .95),
  bot: wordT(LI('flutwein'), 'bottiglie', .3), fan: wordT(LI('flutwein'), 'fango', .45), mil: wordT(LI('flutwein'), 'milioni', .8), ric: wordT(LI('flutwein'), 'ricostruire', .97),
  p2: wordT(LI('pay'), 'e', .45),
};
const PN = ['#4a2a4e', '#160a1c'], WH = ['#eef0b0', '#b8b050'], RED = ['#8e1c34', '#3c0616'], RIVC = '#3f7fa6';
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function pie(x, y, r, v, k, col) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  c.fillStyle = '#efe4c8'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.shadowColor = 'transparent'; if (v > 0) { c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * v); c.closePath(); c.fill(); }
  c.strokeStyle = K.foam; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); c.restore(); }
function ahrRiver(M, s, cx, cy, k) { const pts = []; for (let i = 0; i < 12; i++) pts.push(M.pt['a' + i]); c.save(); cam(cx, cy, s); riverLine(pts, k, s, 9); c.restore(); }
function slope(t, dark, terr) {   // a steep slate slope with terraces of vines, the river at its foot
  const g = c.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, dark ? '#0d1322' : '#d6e2ea'); g.addColorStop(1, dark ? '#2a2438' : '#f3ecdc'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = dark ? '#16161c' : '#5a5a66'; c.beginPath(); c.moveTo(-20, 1400); c.lineTo(-20, 420); c.lineTo(160, 380); c.lineTo(420, 560); c.lineTo(760, 900); c.lineTo(1100, 1260); c.lineTo(1100, 1400); c.closePath(); c.fill();
  if (terr > 0) { c.save(); c.globalAlpha = Math.min(1, terr); for (let i = 0; i < 9; i++) { const y0 = 470 + i * 95, x0 = 60 + i * 110; c.fillStyle = dark ? '#24242c' : '#a8a8b2'; c.fillRect(x0 - 150, y0, 280, 18);
    c.strokeStyle = dark ? '#0c120a' : '#5f8a34'; c.lineWidth = 16; c.lineCap = 'round'; c.setLineDash([10, 18]); c.beginPath(); c.moveTo(x0 - 135, y0 - 14); c.lineTo(x0 + 115, y0 - 14); c.stroke(); c.setLineDash([]);
    if (!dark) for (let j = 0; j < 4; j++) vineLeaf(x0 - 110 + j * 70, y0 - 30, .12, 0, j - 1.5); } c.restore(); }
  c.fillStyle = dark ? '#132036' : '#6fa6cc'; c.beginPath(); c.moveTo(-20, 1400); c.quadraticCurveTo(540, 1340, 1100, 1420); c.lineTo(1100, 1500); c.lineTo(-20, 1500); c.closePath(); c.fill(); c.fillStyle = dark ? '#121410' : '#9a9070'; c.fillRect(0, 1480, W, H - 1480); }
function greenhouse(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(255,190,90,.6)'; c.shadowBlur = 40; c.fillStyle = 'rgba(220,240,250,.85)';
  c.beginPath(); c.moveTo(-140, 0); c.lineTo(-140, -110); c.lineTo(0, -200); c.lineTo(140, -110); c.lineTo(140, 0); c.closePath(); c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = '#5a7a8a'; c.lineWidth = 6; c.stroke();
  c.lineWidth = 3; c.beginPath(); for (let i = -2; i <= 2; i++) { c.moveTo(i * 56, 0); c.lineTo(i * 56, i === 0 ? -200 : -110 - (2 - Math.abs(i)) * 45); } c.moveTo(-140, -60); c.lineTo(140, -60); c.stroke(); vineLeaf(-50, -40, .3, 0, -.4); vineLeaf(40, -50, .28, 0, .5); c.restore(); }
function winery(x, y, s, k, dark) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = dark ? '#3a3640' : '#e8dcc4'; c.fillRect(-150, -150, 300, 150); c.fillStyle = dark ? '#2a2630' : '#8a4a32';
  c.beginPath(); c.moveTo(-175, -146); c.lineTo(0, -250); c.lineTo(175, -146); c.closePath(); c.fill(); c.fillStyle = dark ? '#1a1820' : '#5a3a22'; rr(-40, -100, 80, 100, 8); c.fill(); c.fillStyle = dark ? '#4a4650' : '#9ab'; [-105, 105].forEach((a) => { rr(a - 25, -120, 50, 44, 6); c.fill(); }); c.restore(); }
function floodWater(y, k, t) { if (k <= 0) return; const top = lerp(1500, y, Math.min(1, k)); c.save(); c.fillStyle = 'rgba(120,96,64,.88)'; c.beginPath(); c.moveTo(-20, H); for (let x = -20; x <= W + 20; x += 20) c.lineTo(x, top + Math.sin(x * .025 + t * 3) * 10); c.lineTo(W + 20, H); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(255,245,225,.35)'; c.lineWidth = 4; for (let i = 1; i < 4; i++) { c.beginPath(); for (let x = -20; x <= W + 20; x += 24) { const yy = top + i * 40 + Math.sin(x * .02 + t * 2.4 + i) * 7; x < 0 ? c.moveTo(x, yy) : c.lineTo(x, yy); } c.stroke(); } c.restore(); }
function muddyBottle(x, y, s, k, seed) { bottleB(x, y, s, k, { glass: '#2a0a14', capsule: '#7a1428' }); if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = 'rgba(120,88,52,.85)';
  for (let i = 0; i < 6; i++) { c.beginPath(); c.ellipse(-30 + rnd(seed + i) * 60, -40 + rnd(seed + i + 9) * 150, 18 + rnd(i + seed) * 22, 10 + rnd(i + seed + 3) * 18, rnd(i) * 3, 0, 7); c.fill(); } c.restore(); }
function houseUp(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 18; c.fillStyle = K.wine; c.beginPath(); c.moveTo(-90, 0); c.lineTo(-90, -100); c.lineTo(0, -170); c.lineTo(90, -100); c.lineTo(90, 0); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = K.goldL; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -110); c.lineTo(0, -30); c.moveTo(-40, -70); c.lineTo(40, -70); c.stroke(); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!AH) return; const M = AH.de, [ax, ay] = M.pt.ahr, [cx, cy, s] = camEase([[0, 500, 600, 1.6], [T.ros - .9, ax + 40, ay - 10, 4.2]], t), ka = io(seg(t, T.ahr - .4, T.ahr + .3));
  drawMap(M, s, cx, cy, [...['FRA', 'CHE', 'AUT', 'CZE', 'POL', 'DNK', 'NLD', 'BEL', 'LUX', 'ITA', 'SVN'].map((n) => [n, K.land2, '#8a6a3a', 2]), ['DEU', '#f2dca8', '#7a5320', 3]]);
  c.save(); cam(cx, cy, s); ['Rhine', 'Rhein', 'Rhin'].forEach((n) => { const p = M.riv[n]; if (p && p.length > 1) riverLine(p, 1, s, 6); }); c.restore();
  let [x, y] = mapAt(M, 'dec', s, cx, cy); tag('Germania', x, y, pop(t, T.ger - .2, .45) * (1 - io(seg(t, T.ros - .9, T.ros - .4))), true, 42);
  [x, y] = mapAt(M, 'ahr', s, cx, cy); const kn = pop(t, T.nor - .3, .45); if (kn > 0) { c.save(); c.globalAlpha = Math.min(1, kn); arrowLine(x - 200, y + 60, x - 200, y - 160, 1, '#fffaf0', 26); arrowLine(x - 200, y + 60, x - 200, y - 160, 1, K.wine, 13); c.restore(); }
  tag('nord', x - 200, y + 110, kn, false, 30); const kg = pop(t, T.ros - .4, .45); if (kg > 0) { c.save(); c.translate(x + 210, y + 40); const z = Math.min(kg, 1.05) * .55; c.scale(z, z); glass(0, 0, 1, RED[0], RED[1], .55, t); c.restore(); }
  pin(x, y, pop(t, T.ahr - .45, .45)); tag('Ahr', x, y + 190, pop(t, T.ahr - .35, .45), true, 50); vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); }
function shSize(t) { sea(false); if (!AH) return; const M = AH.ah, s = 1.2, cx = 520, cy = 330; drawMap(M, s, cx, cy, [['DEU', K.land, '#8a6a3a', 2.5], ['vines', 'rgba(140,42,79,.6)', 'rgba(94,18,48,.9)', 3]]);
  c.save(); cam(cx, cy, s); ['Rhine', 'Rhein'].forEach((n) => { const p = M.riv[n]; if (p && p.length > 1) riverLine(p, 1, s, 12); }); c.restore(); ahrRiver(M, s, cx, cy, io(seg(t, S.size + .05, T.fiu)));
  tag('piccola', 540, 420, pop(t, S.size + .08, .45), true, 38); let [x, y] = mapAt(M, 'km', s, cx, cy); tag('≈ 535 ettari', x - 60, y - 90, pop(t, T.ha - .2, .45), true, 36); tag('24 km', x + 40, y + 250, pop(t, T.km - .2, .45), true, 36);
  [x, y] = mapAt(M, 'a1', s, cx, cy); tag('fiume Ahr', x + 30, y + 90, pop(t, T.fiu - .2, .45), false, 30); [x, y] = mapAt(M, 'rhine', s, cx, cy); tag('Reno', x, y - 60, pop(t, T.ren - .3, .45), true, 34); vignette(); }
function shRed(t) { bgPaper(t, .12); for (let i = 0; i < 5; i++) grapes(160 + i * 190, 640, .5 * Math.min(1.05, pop(t, S.red + .05 + i * .08, .4)), i === 4 ? WH : PN, (i % 2 ? .04 : -.04), i + 1);
  tag('quasi 4 su 5: uve rosse', 540, 820, pop(t, T.ros2 - .2, .45), true, 34); pie(540, 1130, 170, (2 / 3) * io(seg(t, T.ter - .5, T.ter + .1)), pop(t, T.ter - .7, .45), '#5a2a5e'); tag('2/3 Pinot Nero', 540, 1350, pop(t, T.pin - .2, .45), true, 36); }
function shSlopes(t) { slope(t, false, io(seg(t, T.trz - .6, T.trz))); tag('versanti ripidissimi', 360, 300, pop(t, T.rip - .2, .45), true, 36); tag('terrazze', 700, 620, pop(t, T.trz - .2, .45), false, 32); tag('ardesia', 300, 1000, pop(t, T.ard - .3, .45), true, 36); }
function shGreenhouse(t) { slope(t, false, 1); const ks = pop(t, S.greenhouse + .05, .5); if (ks > 0) { c.save(); c.translate(860, 300); const z = Math.min(ks, 1.05) * 1.4; c.scale(z, z); sun(0, 0, 60, t); c.restore(); }
  greenhouse(800, 820, 1.2, pop(t, T.ser - .5, .45), t); tag('clima mite', 360, 300, pop(t, T.mit - .2, .45), true, 36); tag('quasi una serra', 800, 880, pop(t, T.ser - .2, .45), true, 32); }
function shFlood(t) { const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, '#3a4250'); g.addColorStop(1, '#7a8290'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.fillStyle = '#4a4a52'; c.beginPath(); c.moveTo(-20, 1100); c.lineTo(-20, 600); c.lineTo(240, 520); c.lineTo(520, 700); c.lineTo(800, 560); c.lineTo(1100, 640); c.lineTo(1100, 1100); c.closePath(); c.fill();
  c.fillStyle = '#6a6458'; c.fillRect(0, 1000, W, H - 1000); winery(540, 1180, 1.3, pop(t, S.flood + .05, .45), false); for (let i = 0; i < 3; i++) { c.save(); c.translate(200 + i * 320, 300 + (i % 2) * 40); c.scale(1.4, 1.4); cloud(0, 0, 1, t + i); c.restore(); }
  floodWater(1110, io(seg(t, T.all - .3, T.can + .2)), t); calendarPage(820, 620, .42, pop(t, T.lug - .35, .45), '2021', 'estate'); tag('un’alluvione', 300, 680, pop(t, T.all - .2, .45), true, 36); }
function shFlutwein(t) { bgPaper(t, .12); c.fillStyle = '#8a6440'; rr(80, 1080, 920, 40, 16); c.fill(); [[220, 0], [400, .12], [580, .24], [760, .36]].forEach(([x, d], i) => muddyBottle(x, 1060, .8, pop(t, S.flutwein + .05 + d, .45), i * 7 + 3));
  tag('bottiglie salvate dal fango', 540, 520, pop(t, T.fan - .3, .45), true, 34); houseUp(880, 760, .9, pop(t, T.ric - .6, .45)); tag('milioni per ricostruire', 540, 1260, pop(t, T.mil - .2, .45), true, 34); }
function shPay(t) { slope(t, true, 1); c.save(); c.globalAlpha = .9; moon(860, 280, 46); c.restore(); for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 70) * W, 80 + rnd(i + 90) * 300, 2.5, 0, 7); c.fill(); }
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(820, 1280, .8, RED[0], RED[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.size - .05, shSize, 0, 0], [S.red - .05, shRed, 0, 1], [S.slopes - .05, shSlopes, 0, 0], [S.greenhouse - .05, shGreenhouse, 0, 0], [S.flood - .05, shFlood, 1, 0],
  [S.flutwein - .05, shFlutwein, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
