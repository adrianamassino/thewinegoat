/* Reel "Coonawarra: the strip of red earth" (Dec 2026) — uses kit.js, uses art.js. Coonawarra, South Australia, near the Southern Ocean:
   a strip of terra rossa about 27 km long and 2 km wide; a thin layer of clay, red from iron oxides, over limestone, with an aquifer of
   pure water beneath; a cool climate with cold nights thanks to the nearby ocean; one of the coolest places in Australia to ripen Cabernet
   Sauvignon (Coonawarra Vignerons, Dec 2026). Map from Natural Earth (public domain); everything else is drawn (no emblems, no producer
   names). */
'use strict';
kitScenes(['hook', 'where', 'strip', 'soil', 'water', 'climate', 'cab', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-harvesting-grapes-in-vineyard.webp'], ['map', 'tools/social/pilot/coonawarramap.js']]);
let CW = null; KIT.after = () => { CW = mapP(window.COONAWARRAMAP); };
const T = {
  aus: wordT(LI('hook'), 'australia', .05), ros: wordT(LI('hook'), 'rossa', .4), cab: wordT(LI('hook'), 'cabernet', .75), coo: wordT(LI('hook'), 'coonawarra', .95),
  mer: wordT(LI('where'), 'meridionale', .4), oce: wordT(LI('where'), 'oceano', .8),
  lun: wordT(LI('strip'), 'lunga', .45), k27: wordT(LI('strip'), '27', .55), lar: wordT(LI('strip'), 'larga', .8), due: wordT(LI('strip'), 'due', .95),
  arg: wordT(LI('soil'), 'argilla', .35), fer: wordT(LI('soil'), 'ferro', .6), cal: wordT(LI('soil'), 'calcare', .95),
  fal: wordT(LI('water'), 'falda', .7), acq: wordT(LI('water'), 'pura', .95),
  oc2: wordT(LI('climate'), 'alloceano', .2), fre: wordT(LI('climate'), 'fresco', .6), not: wordT(LI('climate'), 'notti', .85),
  fr2: wordT(LI('cab'), 'freschi', .35), cs: wordT(LI('cab'), 'cabernet', .85),
  p2: wordT(LI('pay'), 'rossa', .9),
};
const CABG = ['#4a3a6a', '#160c22'], RED = ['#9a2a3a', '#4a0a18'], TR = '#b0462e';
/* ---------- drawings ---------- */
function crescent(x, y, r, bg) { c.save(); c.fillStyle = '#f1e7c4'; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.fillStyle = bg; c.beginPath(); c.arc(x + r * .45, y - r * .3, r * .85, 0, 7); c.fill(); c.restore(); }
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
function stripLand(t, dark, u) {   // the flat land seen from above: a long band of red earth with vines across pale fields
  c.fillStyle = dark ? '#1a1e28' : '#d8cc9e'; c.fillRect(0, 0, W, H); for (let i = 0; i < 9; i++) { c.fillStyle = dark ? 'rgba(255,255,255,.02)' : (i % 2 ? 'rgba(150,140,90,.18)' : 'rgba(120,150,90,.14)'); c.fillRect(0, i * 220, W, 110); }
  const w = 260; c.save(); c.beginPath(); c.moveTo(540 - w / 2 - 40, -20); c.bezierCurveTo(540 - w / 2 + 60, 600, 540 - w / 2 - 60, 1200, 540 - w / 2 + 20, H + 20); c.lineTo(540 + w / 2 + 20, H + 20); c.bezierCurveTo(540 + w / 2 - 60, 1200, 540 + w / 2 + 60, 600, 540 + w / 2 - 40, -20); c.closePath();
  c.fillStyle = dark ? '#3a1a16' : TR; c.fill(); c.clip(); const n = Math.floor(30 * (u ?? 1)); c.strokeStyle = dark ? 'rgba(150,170,110,.35)' : '#3e6a2a'; c.lineWidth = 8; c.lineCap = 'round'; c.setLineDash([2, 16]);
  for (let i = 0; i < n; i++) { const y = 20 + i * 64; c.beginPath(); c.moveTo(300, y); c.lineTo(780, y); c.stroke(); } c.restore(); }
function section(y0, k, opts) {   // the ground cut open: vines on a thin red layer, white limestone, the water table below
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const red = opts.red ?? 1;
  c.fillStyle = '#efe8d6'; c.fillRect(0, y0, W, H - y0); c.strokeStyle = 'rgba(150,140,110,.35)'; c.lineWidth = 3; for (let i = 0; i < 26; i++) { const x = rnd(i) * W, y = y0 + 160 + rnd(i + 9) * 600; c.beginPath(); c.ellipse(x, y, 30 + rnd(i + 3) * 30, 12, rnd(i) * 3, 0, 7); c.stroke(); }
  c.fillStyle = TR; c.globalAlpha = Math.min(1, k) * red; c.beginPath(); c.moveTo(0, y0 - 10); for (let x = 0; x <= W; x += 40) c.lineTo(x, y0 + 110 + 12 * Math.sin(x / 90)); c.lineTo(W, y0 - 10); c.closePath(); c.fill(); c.globalAlpha = Math.min(1, k);
  if (opts.water > 0) { const wy = y0 + 640; c.fillStyle = `rgba(90,150,200,${.6 * opts.water})`; c.fillRect(0, wy, W, H - wy); c.strokeStyle = `rgba(255,255,255,${.6 * opts.water})`; c.lineWidth = 4; for (let i = 0; i < 3; i++) { c.beginPath(); for (let x = 0; x <= W; x += 30) c.lineTo(x, wy + 30 + i * 50 + 6 * Math.sin(x / 60 + i + opts.t * 2)); c.stroke(); } }
  c.fillStyle = '#5d7d38'; for (let i = 0; i < 5; i++) { const x = 140 + i * 200; c.strokeStyle = '#5a3e24'; c.lineWidth = 10; c.beginPath(); c.moveTo(x, y0); c.lineTo(x, y0 - 120); c.stroke(); c.beginPath(); c.arc(x, y0 - 140, 50, 0, 7); c.fill();
    c.strokeStyle = 'rgba(110,80,40,.7)'; c.lineWidth = 4; for (let j = 0; j < 4; j++) { c.beginPath(); c.moveTo(x, y0); c.quadraticCurveTo(x + (j - 1.5) * 30, y0 + 120, x + (j - 1.5) * 50, y0 + 220 + j * 30); c.stroke(); } }
  c.restore(); }
function popGlass(x, y, s, k, cols, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); glass(0, 0, s, cols[0], cols[1], .5, t); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { stripLand(t, false, io(seg(t, S.hook + .05, T.coo))); const tg = c.createLinearGradient(0, 0, 0, 560); tg.addColorStop(0, 'rgba(246,236,212,.92)'); tg.addColorStop(.75, 'rgba(246,236,212,.7)'); tg.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = tg; c.fillRect(0, 0, W, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); tag('Australia', 540, 620, pop(t, T.aus - .1, .45), true, 36);
  popGlass(540, 1450, .8, pop(t, T.cab - .3, .45), RED, t); }
function shWhere(t) { sea(false); if (!CW) return; const M = CW.cw, [cx, cy, s] = camEase([[0, 560, 560, 1.2], [T.mer - .2, 600, 600, 1.35]], t), kp = io(seg(t, T.mer - .4, T.mer + .3));
  drawMap(M, s, cx, cy, [['AUS', K.land2, '#8a6a3a', 2], ['AUS/Victoria', '#e6dcc2', 'rgba(138,106,58,.6)', 2], ['AUS/South Australia', `rgba(184,134,43,${.08 + .25 * kp})`, `rgba(122,83,32,${.3 + .5 * kp})`, 3]]);
  c.save(); cam(cx, cy, s); riverLine(M.riv.Murray || [], 1, s, 5); c.restore();
  let [x, y] = mapAt(M, 'adelaide', s, cx, cy); disc(x, y, 10); tag('Adelaide', x + 20, y - 54, pop(t, S.where + .1, .45), false, 30);
  [x, y] = mapAt(M, 'coonawarra', s, cx, cy); pin(x, y, pop(t, S.where + .3, .45)); tag('Coonawarra', x - 60, y - 100, pop(t, S.where + .4, .45), true, 36);
  [x, y] = atMap(380, 900, s, cx, cy); tag('Oceano Australe', x, y, pop(t, T.oce - .3, .45), false, 32); tag(TX.where, 540, 1470, pop(t, T.oce, .45), true, 28); vignette(); }
function shStrip(t) { stripLand(t, false, 1); const kl = io(seg(t, T.lun - .3, T.k27 + .3)), kw = io(seg(t, T.lar - .3, T.due));
  if (kl > 0) { c.save(); c.globalAlpha = Math.min(1, kl * 2); arrowLine(860, 900, 860, 900 - 600 * kl, 1, K.wine, 10); arrowLine(860, 900, 860, 900 + 560 * kl, 1, K.wine, 10); c.restore(); tag('≈ 27 km', 860, 900, pop(t, T.k27 - .2, .45), true, 40); }
  if (kw > 0) { c.save(); c.globalAlpha = Math.min(1, kw * 2); arrowLine(540, 1180, 540 - 150 * kw, 1180, 1, K.ink, 8); arrowLine(540, 1180, 540 + 150 * kw, 1180, 1, K.ink, 8); c.restore(); tag('≈ 2 km', 540, 1250, pop(t, T.due - .3, .45), true, 36); }
  fadeB(1400, 1540); tag(TX.strip, 540, 1460, pop(t, T.due, .45), true, 34); }
function shSoil(t) { bgPaper(t, .12); section(720, pop(t, S.soil + .05, .45), { red: 1, water: 0, t }); tag('argilla rossa', 260, 800, pop(t, T.fer - .4, .45), true, 32); tag('calcare', 540, 1180, pop(t, T.cal - .3, .45), true, 36);
  tag(TX.soil, 540, 1460, pop(t, T.cal, .45), true, 28); }
function shWater(t) { bgPaper(t, .12); section(600, 1, { red: 1, water: io(seg(t, T.fal - .5, T.fal + .3)), t }); tag('falda d’acqua', 540, 1340, pop(t, T.fal - .2, .45), true, 36); tag(TX.water, 540, 1460, pop(t, T.acq, .45), true, 28); }
function shClimate(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a3a5a'); g.addColorStop(1, '#5a7a9a'); c.fillStyle = g; c.fillRect(0, 0, W, H); moon(820, 380, 70);
  c.fillStyle = '#3a6a8a'; c.fillRect(0, 1180, W, H - 1180); c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 4; for (let i = 0; i < 5; i++) { const y = 1220 + i * 80, d = (t * 40 + i * 60) % 160; c.beginPath(); for (let x = -160 + d; x < W; x += 160) { c.moveTo(x, y); c.quadraticCurveTo(x + 30, y - 8, x + 60, y); } c.stroke(); }
  for (let i = 0; i < 4; i++) { const k = io(seg(t, T.oc2 - .3 + i * .15, T.oc2 + .6 + i * .15)); if (k <= 0) continue; c.save(); c.globalAlpha = k * .8; c.strokeStyle = '#cfe6f4'; c.lineWidth = 10; c.lineCap = 'round'; const y = 820 + i * 80; c.beginPath(); c.moveTo(80, y); c.bezierCurveTo(300, y - 40, 500, y + 40, 80 + 760 * k, y); c.stroke(); c.restore(); }
  thermoM(300, 560, .8, pop(t, S.climate + .05, .45), .3, '#6aa8e0'); tag('notti fredde', 540, 1100, pop(t, T.not - .3, .45), true, 36); }
function shCab(t) { bgPaper(t, .12); grapes(340, 820, 1.2 * Math.min(1.05, pop(t, S.cab + .05, .45)), CABG, .04, 5); popGlass(780, 880, .9, pop(t, S.cab + .25, .45), RED, t); tag('Cabernet Sauvignon', 340, 1080, pop(t, T.cs - .4, .45), true, 38);
  thermoM(560, 560, .5, pop(t, T.fr2 - .3, .45), .35, '#6aa8e0'); tag(TX.cab, 540, 1450, pop(t, T.cs, .45), true, 34); }
function shPay(t) { stripLand(t, true, 1); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(760, 1250, .8, RED[0], RED[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.where - .05, shWhere, 0, 0], [S.strip - .05, shStrip, 0, 1], [S.soil - .05, shSoil, 0, 1], [S.water - .05, shWater, 0, 1], [S.climate - .05, shClimate, 1, 0],
  [S.cab - .05, shCab, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
