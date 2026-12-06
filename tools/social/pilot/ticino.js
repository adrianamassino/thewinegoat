/* Reel "Ticino: the Merlot that speaks Italian" (Dec 2026) — uses kit.js, uses art.js. Ticino, in Italian-speaking Switzerland, between Lake
   Maggiore and Lake Lugano: in 1906, after phylloxera, the canton chose Merlot as its main grape; today Merlot covers about 70% of the vineyards
   (cantonal harvest report 2024: about 845 of 1,176 ha); about 1,200 ha of vines in all; 1,500-2,200 mm of rain a year but on few days, and much
   sun; white Merlot is made from red grapes, separating the juice from the skins at once; the old local grape Bondola survives (Wikipedia:
   Ticino wine region, Repubblica e Cantone Ticino, Dec 2026). Map from Natural Earth (public domain); everything else is drawn (no emblems,
   no flags, no coats of arms, no producer names). */
'use strict';
kitScenes(['hook', 'y1906', 'share', 'area', 'rain', 'bianco', 'bondola', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-laughing-in-wine-barrel-with-two-glasses.webp'], ['map', 'tools/social/pilot/ticinomap.js']]);
let TI = null; KIT.after = () => { TI = mapP(window.TICINOMAP); };
const T = {
  svi: wordT(LI('hook'), 'svizzera', .05), mag: wordT(LI('hook'), 'maggiore', .35), lug: wordT(LI('hook'), 'lugano', .55), mer: wordT(LI('hook'), 'merlot', .8), tic: wordT(LI('hook'), 'ticino', .95),
  y06: wordT(LI('y1906'), '1906', .1), fil: wordT(LI('y1906'), 'fillossera', .3), can: wordT(LI('y1906'), 'cantone', .5), mer2: wordT(LI('y1906'), 'merlot', .7),
  p70: wordT(LI('share'), '70', .6),
  ha: wordT(LI('area'), '1200', .7),
  pio: wordT(LI('rain'), 'piove', .05), mm: wordT(LI('rain'), '1500', .25), poc: wordT(LI('rain'), 'pochi', .6), sol: wordT(LI('rain'), 'sole', .9),
  bia: wordT(LI('bianco'), 'bianco', .3), ros: wordT(LI('bianco'), 'rossa', .5), suc: wordT(LI('bianco'), 'succo', .75), buc: wordT(LI('bianco'), 'bucce', .95),
  ant: wordT(LI('bondola'), 'antica', .5), bon: wordT(LI('bondola'), 'bondola', .9),
  p2: wordT(LI('pay'), 'italiano', .85),
};
const MERL = ['#4a3a7a', '#160a28'], BOND = ['#3a2a5a', '#120820'], RED = ['#8e1c34', '#3c0616'], WHITE = ['#f4e6a2', '#d8c060'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function pie(x, y, r, v, k, col) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  c.fillStyle = '#efe4c8'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.shadowColor = 'transparent'; if (v > 0) { c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * v); c.closePath(); c.fill(); }
  c.strokeStyle = K.foam; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); c.restore(); }
function swissMap(M, s, cx, cy, kt) { const L = [['FRA', K.land2, '#8a6a3a', 2], ['DEU', K.land2, '#8a6a3a', 2], ['AUT', K.land2, '#8a6a3a', 2], ['LIE', K.land2, '#8a6a3a', 2], ['ITA', K.land2, '#8a6a3a', 2], ['CHE', K.land, '#8a6a3a', 2.5],
  ['CHE/Ticino', `rgba(140,42,79,${.06 + .2 * kt})`, `rgba(122,83,32,${.35 + .45 * kt})`, 2]]; Object.keys(M.P).filter((k) => k.startsWith('lake:')).forEach((k) => L.push([k, '#9cc3dc', '#6a9ab8', 1.2])); drawMap(M, s, cx, cy, L); }
function vRows(y0, y1, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#a9bd7c'); g.addColorStop(1, '#7f9a52'); c.fillStyle = g; rr(60, y0, 960, y1 - y0, 28); c.fill();
  c.save(); rr(60, y0, 960, y1 - y0, 28); c.clip(); c.strokeStyle = 'rgba(52,84,30,.75)'; c.lineCap = 'round'; for (let i = -12; i <= 12; i++) { c.lineWidth = 7; c.setLineDash([3, 15]); c.beginPath(); c.moveTo(540 + i * 14, y0 - 10); c.lineTo(540 + i * 120, y1 + 20); c.stroke(); } c.setLineDash([]); c.restore(); c.restore(); }
function rainGauge(x, y, s, k, level) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 16; c.fillStyle = 'rgba(255,255,255,.85)'; rr(-60, -240, 120, 280, 20); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = '#6aa8e0'; rr(-46, 26 - 250 * level, 92, 250 * level, 12); c.fill(); c.strokeStyle = 'rgba(60,40,20,.5)'; c.lineWidth = 3; for (let i = 0; i < 9; i++) { const yy = 20 - i * 28; c.beginPath(); c.moveTo(30, yy); c.lineTo(46, yy); c.stroke(); } c.restore(); }
function dayGrid(x0, y0, k, t) {   // a month of days: a few rainy ones, the others sunny
  const rainy = [3, 9, 10, 17, 24, 25]; for (let i = 0; i < 30; i++) { const kk = pop(t, k + i * .03, .3); if (kk <= 0) continue; const x = x0 + (i % 6) * 120, y = y0 + Math.floor(i / 6) * 100;
    c.save(); c.translate(x, y); const z = Math.min(kk, 1.05); c.scale(z, z); c.fillStyle = 'rgba(255,255,255,.8)'; rr(-50, -40, 100, 80, 14); c.fill();
    if (rainy.includes(i)) { c.fillStyle = '#7a8a9a'; [[-14, -4, 16], [4, -12, 20], [20, -2, 14]].forEach(([a, b, r]) => { c.beginPath(); c.arc(a, b, r, 0, 7); c.fill(); }); c.strokeStyle = '#4f86c0'; c.lineWidth = 4; c.lineCap = 'round'; for (let j = 0; j < 3; j++) { c.beginPath(); c.moveTo(-14 + j * 14, 18); c.lineTo(-18 + j * 14, 30); c.stroke(); } }
    else { c.fillStyle = '#e9a92f'; c.beginPath(); c.arc(0, 0, 16, 0, 7); c.fill(); c.strokeStyle = '#e9a92f'; c.lineWidth = 4; for (let j = 0; j < 8; j++) { const an = j / 8 * 6.28; c.beginPath(); c.moveTo(Math.cos(an) * 22, Math.sin(an) * 22); c.lineTo(Math.cos(an) * 30, Math.sin(an) * 30); c.stroke(); } }
    c.restore(); } }
function skins(x, y, k, t) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); for (let i = 0; i < 9; i++) { c.fillStyle = i % 2 ? '#5a1030' : '#3a0a20'; c.beginPath(); c.ellipse(x - 90 + rnd(i) * 180, y + rnd(i + 3) * 60 + Math.sin(t * 2 + i) * 3, 18, 10, rnd(i + 5) * 3, 0, 7); c.fill(); } c.restore(); }
function nightLakeMts(t) { const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, '#0d1322'); g.addColorStop(1, '#2a2a40'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 70) * W, 100 + rnd(i + 90) * 380, 2.5, 0, 7); c.fill(); }
  c.fillStyle = '#181c2c'; c.beginPath(); c.moveTo(-20, 1000); [[120, 700], [260, 820], [400, 640], [560, 800], [700, 620], [860, 760], [1000, 660], [1100, 760]].forEach(([a, b]) => c.lineTo(a, b)); c.lineTo(1100, 1010); c.lineTo(-20, 1010); c.closePath(); c.fill();
  c.fillStyle = '#1e2a44'; c.fillRect(0, 1000, W, 200); for (let i = 0; i < 26; i++) { const x = 40 + rnd(i + 4) * 1000; c.fillStyle = `rgba(255,214,140,${.5 + .4 * Math.sin(t * 3 + i)})`; c.beginPath(); c.arc(x, 990 - rnd(i + 8) * 30, 3, 0, 7); c.fill(); c.fillStyle = 'rgba(255,214,140,.18)'; c.fillRect(x - 2, 1006, 4, 40 + rnd(i) * 60); }
  c.fillStyle = '#121a14'; c.beginPath(); c.moveTo(-20, H); c.lineTo(-20, 1220); c.bezierCurveTo(300, 1170, 780, 1170, 1100, 1220); c.lineTo(1100, H); c.closePath(); c.fill();
  c.save(); c.clip(); c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = 8; c.lineCap = 'round'; c.setLineDash([3, 15]); for (let i = -12; i <= 12; i++) { c.beginPath(); c.moveTo(540 + i * 24, 1190); c.lineTo(540 + i * 120, H + 40); c.stroke(); } c.setLineDash([]); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!TI) return; const M = TI.ch, p = M.pt.tic, [cx, cy, s] = camEase([[0, 500, 840, 1.0], [T.mag - .7, p[0] - 30, p[1] + 50, 3.2]], t); swissMap(M, s, cx, cy, io(seg(t, T.svi - .2, T.svi + .5)));
  let [x, y] = mapAt(M, 'chc', s, cx, cy); tag('Svizzera', x, y, pop(t, T.svi - .2, .45) * (1 - io(seg(t, T.mag - .7, T.mag - .3))), true, 40);
  [x, y] = mapAt(M, 'maggiore', s, cx, cy); tag('Lago Maggiore', x - 150, y + 30, pop(t, T.mag - .2, .45), false, 32); [x, y] = mapAt(M, 'ceresio', s, cx, cy); tag('Lago di Lugano', x + 130, y + 90, pop(t, T.lug - .2, .45), false, 32);
  [x, y] = mapAt(M, 'tic', s, cx, cy); grapes(x + 200, y - 30, .5 * Math.min(1.05, pop(t, T.mer - .3, .45)), MERL, .05, 2); tag('Ticino', x, y - 60, pop(t, T.tic - .35, .45), true, 46);
  vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); }
function shY1906(t) { bgPaper(t, .12); calendarPage(540, 430, .5, pop(t, S.y1906 + .05, .45), '1906', ''); louse(300, 760, .8, t, pop(t, T.fil - .3, .45)); tag('fillossera', 300, 900, pop(t, T.fil - .2, .45), false, 32);
  grapes(760, 780, 1.0 * Math.min(1.05, pop(t, T.mer2 - .4, .45)), MERL, .03, 3); medal(900, 640, .55, pop(t, T.mer2, .45), '1'); tag('Merlot: uva principale', 540, 1120, pop(t, T.mer2 + .1, .45), true, 38); tag('la scelta del cantone', 540, 640, pop(t, T.can - .2, .45), false, 30); }
function shShare(t) { bgPaper(t, .12); vRows(1150, 1420, pop(t, S.share + .05, .45)); pie(540, 720, 230, .7 * io(seg(t, S.share + .2, T.p70 + .05)), pop(t, S.share + .1, .45), '#4a3a7a');
  tag('Merlot: circa il 70% delle vigne', 540, 1020, pop(t, T.p70 - .2, .45), true, 36); }
function shArea(t) { sea(false); if (!TI) return; const M = TI.ti, cx = 560, cy = 800, s = .95; const L = [['ITA', K.land2, '#8a6a3a', 2], ['CHE', K.land, '#8a6a3a', 2.5], ['CHE/Ticino', 'rgba(140,42,79,.22)', 'rgba(122,83,32,.8)', 3]];
  Object.keys(M.P).filter((k) => k.startsWith('lake:')).forEach((k) => L.push([k, '#9cc3dc', '#6a9ab8', 1.2])); drawMap(M, s, cx, cy, L); c.save(); cam(cx, cy, s); riverLine(M.riv.Ticino || [], 1, s, 6); c.restore();
  vignette(); fadeT(0, 600); const kn = pop(t, T.ha - .35, .45); if (kn > 0) { c.save(); c.translate(540, 420); const z = Math.min(kn, 1.05); c.scale(z, z); txt('≈ 1.200 ettari', 0, 0, 110, { serif: true, w: 800, col: K.wine }); c.restore(); } }
function shRain(t) { bgPaper(t, .12); const kc = pop(t, S.rain + .05, .45); if (kc > 0) { c.save(); c.translate(300, 420); const z = Math.min(kc, 1.05); c.scale(z, z); cloud(0, 0, 1.5, t); c.restore(); }
  rainGauge(800, 560, .9, pop(t, S.rain + .15, .45), .85 * io(seg(t, S.rain + .2, T.mm))); const kn = pop(t, T.mm - .3, .45); if (kn > 0) { c.save(); c.translate(540, 770); const z = Math.min(kn, 1.05); c.scale(z, z); txt('1.500–2.200 mm l’anno', 0, 0, 62, { serif: true, w: 800, col: '#2f6f9f' }); c.restore(); }
  dayGrid(240, 920, T.poc - .4, t); tag('pochi giorni di pioggia, tanto sole', 540, 1430, pop(t, T.sol - .3, .45), true, 30); }
function shBianco(t) { bgPaper(t, .12); tag('Merlot bianco', 540, 400, pop(t, T.bia - .2, .45), true, 44); grapes(280, 780, 1.0 * Math.min(1.05, pop(t, S.bianco + .05, .45)), MERL, -.03, 5); tag('uva rossa', 280, 1010, pop(t, T.ros - .2, .45), false, 32);
  arrowLine(430, 780, 620, 780, pop(t, T.suc - .5, .45), K.gold, 12); const kg = pop(t, T.suc - .3, .45); if (kg > 0) { c.save(); c.translate(800, 820); const z = Math.min(kg, 1.05); c.scale(z, z); glass(0, 0, .72, WHITE[0], WHITE[1], .5, t); c.restore(); }
  tag('succo', 800, 1050, pop(t, T.suc - .1, .45), false, 32); skins(540, 1200, io(seg(t, T.buc - .5, T.buc)), t); tag('bucce', 540, 1330, pop(t, T.buc - .2, .45), true, 32); }
function shBondola(t) { bgPaper(t, .12); grapes(540, 760, 1.25 * Math.min(1.05, pop(t, S.bondola + .05, .45)), BOND, .03, 6); tag('uva antica del posto', 540, 420, pop(t, T.ant - .2, .45), false, 34); tag('Bondola', 540, 1040, pop(t, T.bon - .3, .45), true, 46); }
function shPay(t) { nightLakeMts(t); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(820, 1250, .8, RED[0], RED[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.y1906 - .05, shY1906, 0, 1], [S.share - .05, shShare, 0, 1], [S.area - .05, shArea, 0, 0], [S.rain - .05, shRain, 0, 1], [S.bianco - .05, shBianco, 0, 1],
  [S.bondola - .05, shBondola, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
