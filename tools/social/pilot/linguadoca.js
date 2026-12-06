/* Reel "Languedoc: the largest vineyard in France" (Dec 2026) — uses kit.js, uses art.js. The Languedoc, on the Mediterranean: France's biggest
   vineyard (not Bordeaux); the first vines were planted near Narbonne by the Greeks in the 5th century BC; hot, dry summers and the tramontane,
   a north-west wind that dries the vineyards even more; the garrigue, scrub of thyme and rosemary, whose scent is found in the wines; red grapes of
   the South: Grenache, Syrah, Carignan, Mourvèdre, Cinsault; for decades it made more wine than needed, the main source of the European "wine
   lake", then turned to quality; at Limoux, documents of 1531 already mention a sparkling wine, perhaps the oldest in the world (Wikipedia:
   Languedoc-Roussillon wine, Limoux wine; Aude tourism; France.fr; Decanter; Dec 2026). Maps from Natural Earth (public domain); everything else
   is drawn (no emblems, no flags, no religious symbols, no producer names, no people). */
'use strict';
kitScenes(['hook', 'greeks', 'climate', 'garrigue', 'grapes', 'lake', 'limoux', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-cutting-grapes-with-secateurs.webp'], ['map', 'tools/social/pilot/linguadocamap.js']]);
let LG = null; KIT.after = () => { LG = mapP(window.LINGUADOCAMAP); };
const T = {
  gra: wordT(LI('hook'), 'grande', .1), fra: wordT(LI('hook'), 'francia', .3), bor: wordT(LI('hook'), 'bordeaux', .5), lin: wordT(LI('hook'), 'linguadoca', .8), med: wordT(LI('hook'), 'mediterraneo', .97),
  pri: wordT(LI('greeks'), 'prime', .1), gre: wordT(LI('greeks'), 'greci', .35), nar: wordT(LI('greeks'), 'narbona', .55), sec: wordT(LI('greeks'), 'secolo', .8),
  cal: wordT(LI('climate'), 'caldo', .15), tra: wordT(LI('climate'), 'tramontana', .45), nw: wordT(LI('climate'), 'nordovest', .65), asc: wordT(LI('climate'), 'asciuga', .8),
  gar: wordT(LI('garrigue'), 'garrigue', .3), tim: wordT(LI('garrigue'), 'timo', .5), ros: wordT(LI('garrigue'), 'rosmarino', .6), pro: wordT(LI('garrigue'), 'profumo', .75),
  ros2: wordT(LI('grapes'), 'rosse', .2), grn: wordT(LI('grapes'), 'grenache', .5), syr: wordT(LI('grapes'), 'syrah', .6), car: wordT(LI('grapes'), 'carignan', .7), mou: wordT(LI('grapes'), 'mourvèdre', .85), cin: wordT(LI('grapes'), 'cinsault', .97),
  dec: wordT(LI('lake'), 'decenni', .1), nec: wordT(LI('lake'), 'necessario', .3), lag: wordT(LI('lake'), 'lago', .55), qua: wordT(LI('lake'), 'qualità', .97),
  lim: wordT(LI('limoux'), 'limoux', .1), y31: wordT(LI('limoux'), '1531', .3), spu: wordT(LI('limoux'), 'spumante', .6), ant: wordT(LI('limoux'), 'antico', .9),
  p2: wordT(LI('pay'), 'garrigue', .45),
};
const RED = ['#8e1c34', '#3c0616'], GRS = [['#6a1a3a', '#2a0614'], ['#3a1a40', '#0a0410'], ['#4a1030', '#1a0410'], ['#2a1a3a', '#08040e'], ['#b0405a', '#4a0a20']], WHITE = ['#f4e6a2', '#d8c060'];
const LAND2 = ['ESP', 'AND', 'ITA', 'CHE', 'DEU', 'BEL', 'LUX', 'GBR', 'PRT', 'MCO'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function lrMap(s, cx, cy, kl) { sea(false); const M = LG.lr; drawMap(M, s, cx, cy, [['ESP', K.land2, '#8a6a3a', 2], ['AND', K.land2, '#8a6a3a', 2], ['FRA', K.land, '#8a6a3a', 2.5],
  ...['Gard', 'Hérault', 'Aude'].map((n) => ['FRA/' + n, `rgba(140,42,79,${kl})`, 'rgba(94,18,48,.45)', 2])]); return M; }
function windNW(t, k) {   // the tramontane: arrows blowing from the north-west towards the south-east
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.lineCap = 'round'; for (let i = 0; i < 4; i++) { const x0 = 40 + i * 150, y0 = 330 + i * 40, l = 420 * Math.min(1, k), dx = l * .78, dy = l * .62;
    c.beginPath(); for (let s = 0; s <= 1; s += .04) { const w = 10 * Math.sin(s * 9 - t * 5 + i); const x = x0 + dx * s - w * .6, y = y0 + dy * s + w * .78; s ? c.lineTo(x, y) : c.moveTo(x, y); }
    c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 15; c.stroke(); c.strokeStyle = '#5f9cc6'; c.lineWidth = 7; c.stroke(); c.save(); c.translate(x0 + dx, y0 + dy); c.rotate(Math.atan2(dy, dx)); c.fillStyle = '#5f9cc6'; c.beginPath(); c.moveTo(24, 0); c.lineTo(-6, -16); c.lineTo(-6, 16); c.closePath(); c.fill(); c.restore(); }
  c.restore(); }
function dryField(t, dark) { const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, dark ? '#0d1322' : '#e6eef0'); g.addColorStop(1, dark ? '#2a2438' : '#f6ead0'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = dark ? '#151a14' : '#b8a07a'; c.beginPath(); c.moveTo(-20, 1000); [[0, 900], [200, 860], [420, 900], [640, 840], [860, 880], [1100, 850]].forEach(([a, b]) => c.lineTo(a, b)); c.lineTo(1100, 1000); c.closePath(); c.fill();
  c.fillStyle = dark ? '#121410' : '#d4b98a'; c.fillRect(0, 990, W, H - 990); if (!dark) { c.strokeStyle = 'rgba(120,90,50,.35)'; c.lineWidth = 3; for (let i = 0; i < 14; i++) { let x = rnd(i + 3) * W, y = 1030 + rnd(i + 7) * 600; c.beginPath(); c.moveTo(x, y); for (let j = 0; j < 4; j++) { x += (rnd(i * 4 + j) - .5) * 90; y += (rnd(i * 4 + j + 9) - .5) * 50; c.lineTo(x, y); } c.stroke(); } }
  c.save(); c.strokeStyle = dark ? 'rgba(0,0,0,.6)' : 'rgba(70,100,40,.7)'; c.lineCap = 'round'; for (let i = 0; i < 9; i++) { const y = 1040 + i * 60, w = 6 + i; c.lineWidth = w; c.setLineDash([w * .6, w * 1.8]); c.beginPath(); c.moveTo(-20, y + 20); c.quadraticCurveTo(540, y - 20, W + 20, y + 20); c.stroke(); } c.setLineDash([]); c.restore(); }
function scrub(x, y, s, k, dark) {   // a clump of garrigue: low rounded bushes with small flowers
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); [[-60, 0, 70, '#5a6a3a'], [20, -20, 80, '#4a5a30'], [80, 6, 60, '#62703e']].forEach(([a, b, r, col]) => { c.fillStyle = dark ? '#0e120c' : col; c.beginPath(); c.ellipse(a, b, r, r * .7, 0, Math.PI, 0); c.fill(); });
  if (!dark) for (let i = 0; i < 14; i++) { c.fillStyle = i % 2 ? '#8a7ac8' : '#f0e6f4'; c.beginPath(); c.arc(-110 + rnd(i + 2) * 230, -70 + rnd(i + 5) * 60, 5, 0, 7); c.fill(); } c.restore(); }
function sprig(x, y, s, k, kind) {   // a sprig of thyme (small round leaves) or rosemary (needles, blue flowers)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 12; c.strokeStyle = '#6a5a3a'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 120); c.quadraticCurveTo(10, 0, -6, -130); c.stroke(); c.shadowColor = 'transparent';
  for (let i = 0; i < 9; i++) { const yy = 100 - i * 26, xx = Math.sin(i) * 3; [-1, 1].forEach((d) => { c.save(); c.translate(xx, yy); c.rotate(d * (kind === 'r' ? 1.1 : .8)); c.fillStyle = kind === 'r' ? '#4a6a4a' : '#7a9a5a';
    c.beginPath(); kind === 'r' ? c.ellipse(0, -22, 4, 22, 0, 0, 7) : c.ellipse(0, -10, 8, 11, 0, 0, 7); c.fill(); c.restore(); }); }
  if (kind === 'r') for (let i = 0; i < 4; i++) { c.fillStyle = '#7a8ad8'; c.beginPath(); c.arc(-14 + i * 9, -120 + i * 22, 7, 0, 7); c.fill(); } c.restore(); }
function aroma(x, y, t, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k) * .85; c.strokeStyle = '#7a9a5a'; c.lineWidth = 6; c.lineCap = 'round'; for (let i = 0; i < 3; i++) { c.beginPath(); for (let s = 0; s <= 1; s += .05) { const yy = y - s * 220, xx = x - 50 + i * 50 + Math.sin(s * 8 + t * 3 + i) * 16; s ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); } c.restore(); }
function wineLake(k, t) {   // a basin filling with wine: the 'wine lake'
  if (k <= 0) return; c.save(); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8; c.fillStyle = '#e8d6b0'; rr(110, 900, 860, 480, 40); c.fill(); c.shadowColor = 'transparent';
  rr(110, 900, 860, 480, 40); c.clip(); const top = lerp(1380, 960, Math.min(1, k)); c.fillStyle = '#7a1c36'; c.beginPath(); c.moveTo(100, 1400); for (let x = 100; x <= 980; x += 20) c.lineTo(x, top + Math.sin(x * .02 + t * 2) * 8); c.lineTo(980, 1400); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(255,220,230,.35)'; c.lineWidth = 4; for (let i = 1; i < 4; i++) { c.beginPath(); for (let x = 100; x <= 980; x += 24) { const yy = top + i * 40 + Math.sin(x * .02 + t * 1.5 + i) * 6; x === 100 ? c.moveTo(x, yy) : c.lineTo(x, yy); } c.stroke(); } c.restore();
  c.save(); c.strokeStyle = '#a8865a'; c.lineWidth = 8; rr(110, 900, 860, 480, 40); c.stroke(); c.restore(); }
function nightMed(t) { dryField(t, true); c.save(); c.globalAlpha = .9; moon(800, 300, 46); c.restore(); for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 70) * W, 100 + rnd(i + 90) * 420, 2.5, 0, 7); c.fill(); }
  for (let i = 0; i < 4; i++) scrub(100 + i * 300, 1000 + (i % 2) * 30, .8, 1, true); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!LG) return; const M = LG.fr, [cx, cy, s] = camEase([[0, 500, 520, 1.9], [T.lin - .8, 560, 680, 2.6]], t), kb = io(seg(t, T.bor - .3, T.bor + .3)) * (1 - io(seg(t, T.lin - .4, T.lin + .2))), kl = io(seg(t, T.lin - .3, T.lin + .4));
  drawMap(M, s, cx, cy, [...LAND2.map((n) => [n, K.land2, '#8a6a3a', 2]), ['FRA', '#f2dca8', '#7a5320', 3], ['FRA/Gironde', `rgba(184,134,43,${.05 + .45 * kb})`, `rgba(122,83,32,${.2 + .5 * kb})`, 2],
    ...['Gard', 'Hérault', 'Aude'].map((n) => ['FRA/' + n, `rgba(140,42,79,${.08 + .55 * kl})`, `rgba(94,18,48,${.2 + .6 * kl})`, 2])]);
  let [x, y] = mapAt(M, 'frc', s, cx, cy); tag('Francia', x, y, pop(t, T.fra - .2, .45) * (1 - io(seg(t, T.lin - .8, T.lin - .3))), true, 42);
  [x, y] = mapAt(M, 'bordeaux', s, cx, cy); tag('Bordeaux', x, y - 80, pop(t, T.bor - .2, .45) * (1 - io(seg(t, T.lin - .4, T.lin))), false, 34);
  [x, y] = mapAt(M, 'lingc', s, cx, cy); tag('Linguadoca', x - 20, y - 150, pop(t, T.lin - .3, .45), true, 46); medal(x + 230, y - 300, .55, pop(t, T.gra - .2, .45) * io(seg(t, T.lin - .4, T.lin)), '1');
  [x, y] = mapAt(M, 'med', s, cx, cy); tag('Mediterraneo', x + 20, y + 60, pop(t, T.med - .3, .45), false, 32); vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); }
function shGreeks(t) { if (!LG) { sea(false); return; } const s = 1.35, cx = 480, cy = 380, M = lrMap(s, cx, cy, .2); const [nx, ny] = mapAt(M, 'narbonne', s, cx, cy), [qx, qy] = mapAt(M, 'sea0', s, cx, cy);
  const kv = pop(t, S.greeks + .1, .45); if (kv > 0) [[-60, -50], [50, -70], [-80, 40], [70, 30], [0, -120]].forEach(([a, b], i) => vineLeaf(nx + a, ny + b, .26 * Math.min(1, kv), 0, i * .7 - 1)); tag('le prime vigne', nx - 40, ny - 200, pop(t, S.greeks + .15, .45), true, 32);
  const kb = io(seg(t, T.gre - .6, T.nar)); if (kb > 0) { c.save(); c.strokeStyle = 'rgba(94,18,48,.6)'; c.lineWidth = 5; c.setLineDash([12, 12]); c.beginPath(); c.moveTo(qx + 260, qy + 180); c.lineTo(lerp(qx + 260, nx + 50, kb), lerp(qy + 180, ny + 40, kb)); c.stroke(); c.setLineDash([]); c.restore();
    boat(lerp(qx + 260, nx + 60, kb), lerp(qy + 180, ny + 50, kb), 2.2, 0, true); } tag('i Greci', qx + 130, qy + 110, pop(t, T.gre - .2, .45), true, 36);
  pin(nx, ny, pop(t, T.nar - .4, .45)); tag('Narbona', nx + 150, ny + 50, pop(t, T.nar - .3, .45), true, 34); calendarPage(820, 560, .42, pop(t, T.sec - .4, .45), 'V sec.', 'avanti Cristo'); vignette(); }
function shClimate(t) { dryField(t, false); const ks = pop(t, S.climate + .05, .5); if (ks > 0) { c.save(); c.translate(840, 380); const z = Math.min(ks, 1.05) * 1.7; c.scale(z, z); sun(0, 0, 60, t); c.restore(); }
  tag('caldo e secco', 840, 560, pop(t, T.cal - .2, .45), true, 36); windNW(t, io(seg(t, T.tra - .4, T.tra + .6))); tag('tramontana', 260, 300, pop(t, T.tra - .2, .45), true, 38); tag('da nord-ovest', 260, 370, pop(t, T.nw - .2, .45), false, 30); }
function shGarrigue(t) { dryField(t, false); for (let i = 0; i < 4; i++) scrub(140 + i * 270, 1010 + (i % 2) * 40, 1.0, pop(t, S.garrigue + .05 + i * .07, .4), false); tag('garrigue', 540, 1150, pop(t, T.gar - .2, .45), true, 40);
  sprig(260, 560, 1.1, pop(t, T.tim - .3, .45), 't'); tag('timo', 260, 740, pop(t, T.tim - .2, .45), true, 32); sprig(520, 560, 1.1, pop(t, T.ros - .3, .45), 'r'); tag('rosmarino', 520, 740, pop(t, T.ros - .2, .45), true, 32);
  const kg = pop(t, T.pro - .5, .45); if (kg > 0) { c.save(); c.translate(830, 700); const z = Math.min(kg, 1.05) * .8; c.scale(z, z); glass(0, 0, 1, RED[0], RED[1], .55, t); c.restore(); aroma(830, 520, t, kg); } tag('anche nei vini', 830, 880, pop(t, T.pro, .45), false, 30); }
function shGrapes(t) { bgPaper(t, .12); tag('uve rosse del Sud', 540, 420, pop(t, S.grapes + .08, .45), true, 36);
  [[T.grn, 'Grenache', 250, 680], [T.syr, 'Syrah', 540, 680], [T.car, 'Carignan', 830, 680], [T.mou, 'Mourvèdre', 380, 1030], [T.cin, 'Cinsault', 700, 1030]].forEach(([tt, n, x, y], i) => {
    grapes(x, y, .62 * Math.min(1.05, pop(t, i ? tt - .35 : S.grapes + .12, .45)), GRS[i], (i % 2 ? .04 : -.04), i + 2); tag(n, x, y + 150, pop(t, tt - .25, .45), true, 30); }); }
function shLake(t) { bgPaper(t, .12); const kq = io(seg(t, T.qua - .6, T.qua)); for (let i = 0; i < 5; i++) barrelS(160 + i * 190, 760 + (i % 2) * 24, .55, pop(t, S.lake + .05 + i * .06, .4) * (1 - kq));
  c.save(); c.globalAlpha = 1 - kq; wineLake(io(seg(t, T.nec - .5, T.lag + .3)), t); c.restore(); tag('più vino del necessario', 540, 500, pop(t, T.nec - .3, .45) * (1 - kq), true, 34); tag('«lago di vino» europeo', 540, 1060, pop(t, T.lag - .2, .45) * (1 - kq), false, 34);
  bottleB(540, 900, 1.1, pop(t, T.qua - .3, .45), { glass: '#2a0a14', capsule: '#7a1428' }); stamp('qualità', 540, 1260, pop(t, T.qua - .1, .4), -.08); }
function shLimoux(t) { if (!LG) { sea(false); return; } const s = 1.35, cx = 480, cy = 380, M = lrMap(s, cx, cy, .28); c.save(); c.fillStyle = 'rgba(246,236,212,.3)'; c.fillRect(0, 0, W, H); c.restore(); const [lx, ly] = mapAt(M, 'limoux', s, cx, cy);
  pin(lx, ly, pop(t, S.limoux + .05, .45)); tag('Limoux', lx + 10, ly + 60, pop(t, S.limoux + .1, .45), true, 40); calendarPage(760, 560, .5, pop(t, T.y31 - .35, .45), '1531', 'documenti');
  flute(760, 1180, 1.0, pop(t, T.spu - .4, .45), t); tag('vino spumante', 760, 1360, pop(t, T.spu - .2, .45), true, 32); tag('forse il più antico del mondo', 540, 1440, pop(t, T.ant - .3, .45), false, 30); }
function shPay(t) { nightMed(t); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(700, 1260, .7, RED[0], RED[1], .5, t); flute(860, 1250, .62, 1, t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.greeks - .05, shGreeks, 0, 0], [S.climate - .05, shClimate, 0, 0], [S.garrigue - .05, shGarrigue, 0, 0], [S.grapes - .05, shGrapes, 0, 1], [S.lake - .05, shLake, 0, 1],
  [S.limoux - .05, shLimoux, 0, 0], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
