/* Reel "Finger Lakes: the Riesling of the lakes" (Dec 2026) — uses kit.js, uses art.js. The Finger Lakes, in New York State: eleven long, narrow
   lakes carved by glaciers, so deep that their beds drop below sea level; the water stores heat, and vineyards near the shores can be 10-15 °F
   (about 5-8 °C) warmer; Seneca, the deepest, rarely freezes; until the 1950s it was believed that European vines could not survive this cold;
   today their most famous grape is Riesling; an American Viticultural Area since 1982 (Wikipedia, Finger Lakes Wine Alliance, Dec 2026).
   Map from Natural Earth (public domain); the five small lakes are drawn by hand at their real places; everything else is drawn (no emblems,
   no flags, no producer names). */
'use strict';
kitScenes(['hook', 'glacier', 'effect', 'seneca', 'history', 'riesling', 'ava', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-beret-with-magnifying-glass.webp'], ['map', 'tools/social/pilot/fingerlakesmap.js']]);
let FL = null; KIT.after = () => { FL = mapP(window.FINGERLAKESMAP); };
const T = {
  ny: wordT(LI('hook'), 'new', .1), und: wordT(LI('hook'), 'undici', .35), dit: wordT(LI('hook'), 'dita', .75), fin: wordT(LI('hook'), 'finger', .9),
  ghi: wordT(LI('glacier'), 'ghiacciai', .25), pro: wordT(LI('glacier'), 'profondi', .5), liv: wordT(LI('glacier'), 'livello', .85),
  cal: wordT(LI('effect'), 'calore', .25), riv: wordT(LI('effect'), 'rive', .4), cin: wordT(LI('effect'), 'cinque', .7), ott: wordT(LI('effect'), 'otto', .8),
  sen: wordT(LI('seneca'), 'seneca', .25), pro2: wordT(LI('seneca'), 'profondo', .5), ghi2: wordT(LI('seneca'), 'ghiaccia', .75),
  cqt: wordT(LI('history'), 'cinquanta', .2), eur: wordT(LI('history'), 'europee', .55), fre: wordT(LI('history'), 'freddo', .95),
  rie: wordT(LI('riesling'), 'riesling', .85),
  y82: wordT(LI('ava'), '1982', .15), ric: wordT(LI('ava'), 'riconosciuta', .9),
  p2: wordT(LI('pay'), 'freschi', .85),
};
const RIES = ['#eef0a8', '#a8b048'], WHITE = ['#f4e6a2', '#d8c060'];
const LAKES11 = ['conesus', 'hemlock', 'canadice', 'honeoye', 'canandaigua', 'keuka', 'seneca', 'cayuga', 'owasco', 'skaneateles', 'otisco'];
const NEL = { canandaigua: 'lake:Canandaigua Lake', keuka: 'lake:Keuka Lake', seneca: 'lake:Seneca Lake', cayuga: 'lake:Cayuga Lake', owasco: 'lake:Owasco Lake', skaneateles: 'lake:Skaneateles Lake' };
const SMALL = { conesus: [13, .05], hemlock: [11, .02], canadice: [5, 0], honeoye: [7, .05], otisco: [9, -.25] };   // length in km, tilt
const LATU = { ny: 148, fl: 715 };   // map units per degree of latitude, for drawing the small lakes to scale
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
const lakeCol = (k) => `rgb(${Math.round(lerp(198, 63, k))},${Math.round(lerp(220, 127, k))},${Math.round(lerp(232, 182, k))})`;
function lakesMap(M, bn, s, cx, cy, kOf) {   // the land, then each of the eleven lakes coloured by kOf(name) in 0..1
  const L = [['CAN', K.land2, '#8a6a3a', 2], ['USA', K.land, '#8a6a3a', 2.5]]; if (M.P['USA/New York']) L.push(['USA/New York', null, 'rgba(122,83,32,.6)', 2.5]);
  if (M.P['lake:Lake Ontario']) L.push(['lake:Lake Ontario', '#b9d4e2', '#7aa4c0', 1.5], ['lake:Lake Erie', '#b9d4e2', '#7aa4c0', 1.5]);
  LAKES11.forEach((n) => { if (NEL[n] && M.P[NEL[n]]) L.push([NEL[n], lakeCol(kOf(n)), 'rgba(60,110,150,.6)', 1.2]); }); drawMap(M, s, cx, cy, L);
  c.save(); cam(cx, cy, s); Object.entries(SMALL).forEach(([n, [km, rot]]) => { const p = M.pt[n]; if (!p) return; const len = km / 111 * LATU[bn]; c.fillStyle = lakeCol(kOf(n));
    c.beginPath(); c.ellipse(p[0], p[1], Math.max(1.6 * LATU[bn] / 148, len * .09), len / 2, rot, 0, 7); c.fill(); c.strokeStyle = 'rgba(60,110,150,.6)'; c.lineWidth = 1.2 / s; c.stroke(); }); c.restore(); }
function valleySection(t, kg, kw, ks) {   // a lake valley in section: the glacier melts away (kg), the water fills it (kw), sea level line (ks)
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#cfdde4'); g.addColorStop(1, '#efe4cc'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const prof = () => { c.beginPath(); c.moveTo(-20, 700); c.lineTo(250, 720); c.bezierCurveTo(330, 760, 380, 1240, 540, 1260); c.bezierCurveTo(700, 1240, 750, 760, 830, 720); c.lineTo(1100, 700); c.lineTo(1100, H); c.lineTo(-20, H); c.closePath(); };
  c.fillStyle = '#a88a5a'; prof(); c.fill(); c.save(); prof(); c.clip(); c.fillStyle = 'rgba(80,60,30,.25)'; for (let i = 0; i < 6; i++) c.fillRect(-20, 760 + i * 120, W + 40, 12); c.restore();
  c.fillStyle = '#9cb06a'; c.fillRect(-20, 690, 290, 22); c.fillRect(820, 690, 300, 22);
  if (kw > 0) { c.save(); c.beginPath(); c.rect(0, lerp(1260, 740, kw), W, H); c.clip(); c.beginPath(); c.moveTo(250, 720); c.bezierCurveTo(330, 760, 380, 1240, 540, 1260); c.bezierCurveTo(700, 1240, 750, 760, 830, 720); c.closePath(); c.fillStyle = '#4f8fbf'; c.fill(); c.restore(); }
  if (kg > 0) { c.save(); c.globalAlpha = Math.min(1, kg); c.beginPath(); c.moveTo(230, 700); c.bezierCurveTo(330, 760, 380, 1240, 540, 1260); c.bezierCurveTo(700, 1240, 750, 760, 850, 700); c.lineTo(850, lerp(700, 560, kg)); c.quadraticCurveTo(540, lerp(700, 480, kg), 230, lerp(700, 560, kg)); c.closePath();
    const gg = c.createLinearGradient(0, 480, 0, 1260); gg.addColorStop(0, '#ffffff'); gg.addColorStop(1, '#bfe0f2'); c.fillStyle = gg; c.fill(); c.strokeStyle = 'rgba(120,170,200,.6)'; c.lineWidth = 3; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(300 + i * 100, 640); c.lineTo(340 + i * 80, 900); c.stroke(); } c.restore(); }
  if (ks > 0) { c.save(); c.globalAlpha = Math.min(1, ks); c.strokeStyle = K.wine; c.lineWidth = 6; c.setLineDash([22, 14]); c.beginPath(); c.moveTo(60, 1120); c.lineTo(1020, 1120); c.stroke(); c.restore(); } }
function vineSlope(x, y, s, flip) { c.save(); c.translate(x, y); c.scale(flip ? -s : s, s); c.fillStyle = '#9cb06a'; c.beginPath(); c.moveTo(0, 0); c.lineTo(300, -160); c.lineTo(300, 40); c.lineTo(0, 40); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(52,84,30,.8)'; c.lineWidth = 7; c.lineCap = 'round'; c.setLineDash([3, 13]); for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(20 + i * 40, -10 - i * 21); c.lineTo(300, -10 - i * 21 - 40); c.stroke(); } c.setLineDash([]); c.restore(); }
function heatWaves(x, y, w, k, t) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = 'rgba(232,120,40,.75)'; c.lineWidth = 7; c.lineCap = 'round';
  for (let i = 0; i < 5; i++) { const px = x - w / 2 + w * (i + .5) / 5; c.beginPath(); for (let j = 0; j <= 12; j++) { const yy = y - j * 10 - (t * 40 % 30), xx = px + Math.sin(j * .9 + t * 3 + i) * 10; j ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); } c.restore(); }
function nightLake(t) {   // a long lake at night between dark hills, the moon's glow on the water, vines in the foreground
  const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, '#0d1322'); g.addColorStop(1, '#2a2a40'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 70) * W, 120 + rnd(i + 90) * 420, 2.5, 0, 7); c.fill(); } c.save(); c.globalAlpha = .9; moon(560, 330, 46); c.restore();
  c.fillStyle = '#161c28'; c.beginPath(); c.moveTo(-20, 1000); c.bezierCurveTo(200, 900, 420, 900, 560, 960); c.bezierCurveTo(700, 900, 900, 910, 1100, 990); c.lineTo(1100, 1010); c.lineTo(-20, 1010); c.closePath(); c.fill();
  const w = c.createLinearGradient(0, 1000, 0, 1200); w.addColorStop(0, '#22304a'); w.addColorStop(1, '#18223a'); c.fillStyle = w; c.fillRect(0, 1000, W, 200);
  const r = c.createRadialGradient(560, 1090, 4, 560, 1090, 150); r.addColorStop(0, 'rgba(241,231,196,.5)'); r.addColorStop(1, 'rgba(241,231,196,0)'); c.save(); c.translate(560, 1090); c.scale(.6, 1); c.translate(-560, -1090); c.fillStyle = r; c.fillRect(380, 1000, 360, 200); c.restore();
  c.fillStyle = '#121a14'; c.beginPath(); c.moveTo(-20, H); c.lineTo(-20, 1220); c.bezierCurveTo(300, 1170, 780, 1170, 1100, 1220); c.lineTo(1100, H); c.closePath(); c.fill();
  c.save(); c.clip(); c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = 8; c.lineCap = 'round'; c.setLineDash([3, 15]); for (let i = -12; i <= 12; i++) { c.beginPath(); c.moveTo(540 + i * 24, 1190); c.lineTo(540 + i * 120, H + 40); c.stroke(); } c.setLineDash([]); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!FL) return; const M = FL.ny, f = M.pt.fl, [cx, cy, s] = camEase([[0, 520, 700, 1.0], [T.und - .5, f[0] - 7, f[1] - 8, 4.2]], t);
  lakesMap(M, 'ny', s, cx, cy, (n) => io(seg(t, T.und - .25 + LAKES11.indexOf(n) * .09, T.und + .1 + LAKES11.indexOf(n) * .09)));
  let [x, y] = mapAt(M, 'nys', s, cx, cy); tag('New York', x + 40, y + 40, pop(t, T.ny - .2, .45) * (1 - io(seg(t, T.und - .5, T.und - .1))), true, 40);
  [x, y] = mapAt(M, 'seneca', s, cx, cy); tag('Finger Lakes', 540, y + 230, pop(t, T.fin - .3, .45), true, 44); tag('11 laghi', 540, y - 230, pop(t, T.und, .45), false, 36);
  vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); }
function shGlacier(t) { valleySection(t, 1 - io(seg(t, T.ghi + .2, T.pro)), io(seg(t, T.ghi + .4, T.pro + .2)), io(seg(t, T.liv - .5, T.liv)));
  tag('ghiacciai', 540, 420, pop(t, T.ghi - .2, .45), true, 40); tag('livello del mare', 820, 1060, pop(t, T.liv - .2, .45), false, 30); tag('fondo sotto il livello del mare', 540, 1400, pop(t, T.liv, .45), true, 32); }
function shEffect(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#cfdde4'); g.addColorStop(1, '#efe4cc'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#4f8fbf'; rr(330, 1000, 420, 90, 30); c.fill(); vineSlope(330, 1040, 1.0, true); vineSlope(750, 1040, 1.0, false); c.fillStyle = '#a88a5a'; c.fillRect(-20, 1080, W + 40, H - 1080);
  heatWaves(540, 990, 360, io(seg(t, T.cal - .3, T.cal + .3)), t); thermoM(250, 650, .8, pop(t, T.riv - .2, .45), .72, '#d0302a'); thermoM(950, 560, .7, pop(t, T.riv, .45), .35, '#6aa8e0');
  tag('vicino al lago', 250, 860, pop(t, T.riv - .1, .45), false, 28); tag('lontano', 950, 740, pop(t, T.riv + .1, .45), false, 28); tag('da 5 a 8 °C in più', 540, 1300, pop(t, T.ott - .2, .45), true, 40); tag('l’acqua accumula calore', 540, 420, pop(t, S.effect + .1, .45), true, 34); }
function shSeneca(t) { sea(false); if (!FL) return; const M = FL.fl, cx = 520, cy = 250, s = 1.0, ks = io(seg(t, T.sen - .4, T.sen + .2));
  lakesMap(M, 'fl', s, cx, cy, (n) => n === 'seneca' ? .7 + .3 * ks : .55); let [x, y] = mapAt(M, 'seneca', s, cx, cy); tag('Seneca', x + 130, y - 40, pop(t, T.sen - .25, .45), true, 40);
  tag('il più profondo', x + 130, y + 50, pop(t, T.pro2 - .2, .45), false, 30); const kf = pop(t, T.ghi2 - .3, .45); if (kf > 0) snowflake(x - 150, y - 160, 40, Math.min(1, kf), '#6aa8e0');
  tag('ghiaccia di rado', 540, 1300, pop(t, T.ghi2 - .2, .45), true, 36); vignette(); tag('Finger Lakes', 540, 430, pop(t, S.seneca + .05, .45), false, 34); }
function shHistory(t) { bgPaper(t, .12); calendarPage(540, 430, .5, pop(t, S.history + .05, .45), '1950', 'anni'); const kv = pop(t, T.eur - .4, .45);
  if (kv > 0) { c.save(); c.translate(460, 1040); c.strokeStyle = '#5a3e26'; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-12, -100 * Math.min(1, kv), 0, -200 * Math.min(1, kv)); c.stroke(); c.restore();
    vineLeaf(410, 840, .45 * Math.min(1, kv), 0, -1); vineLeaf(520, 820, .45 * Math.min(1, kv), 0, 1); }
  tag('viti europee', 460, 1110, pop(t, T.eur - .2, .45), true, 34); qmark(760, 860, 90, pop(t, T.eur + .1, .45)); const kf = io(seg(t, T.fre - .6, T.fre + .2));
  if (kf > 0) for (let i = 0; i < 14; i++) snowflake(120 + rnd(i) * 840, 600 + ((t * 60 + rnd(i + 4) * 700) % 700), 14 + rnd(i + 8) * 12, kf, '#9ac0e0'); tag('freddo', 760, 1110, pop(t, T.fre - .25, .45), false, 34); }
function shRiesling(t) { bgPaper(t, .12); grapes(420, 760, 1.25 * Math.min(1.05, pop(t, S.riesling + .05, .45)), RIES, -.03, 4); tag('Riesling', 420, 1040, pop(t, T.rie - .3, .45), true, 46);
  const kg = pop(t, T.rie - .1, .45); if (kg > 0) { c.save(); c.translate(780, 860); const z = Math.min(kg, 1.05); c.scale(z, z); glass(0, 0, .75, WHITE[0], WHITE[1], .5, t); c.restore(); } }
function shAva(t) { bgPaper(t, .12); calendarPage(540, 520, .6, pop(t, S.ava + .05, .45), '1982', ''); stamp('AVA', 540, 930, pop(t, T.y82, .4), -.08);
  tag('zona viticola americana riconosciuta', 540, 1100, pop(t, T.ric - .3, .45), true, 32); }
function shPay(t) { nightLake(t); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(820, 1250, .8, WHITE[0], WHITE[1], .5, t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.glacier - .05, shGlacier, 0, 0], [S.effect - .05, shEffect, 0, 0], [S.seneca - .05, shSeneca, 0, 0], [S.history - .05, shHistory, 0, 1], [S.riesling - .05, shRiesling, 0, 1],
  [S.ava - .05, shAva, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
