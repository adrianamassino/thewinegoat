/* Reel "Colares: the wine born in the sand" (Dec 2026) — uses kit.js, uses art.js. Colares DOC, Portugal's Atlantic coast north-west of
   Lisbon, between the ocean and the Sintra hills; demarcated on 18 September 1908, one of Portugal's first designated wine regions; vines
   planted in sand dunes over clay, roots reaching the clay layer; phylloxera cannot survive in loose sand, and the rules require vineyards on
   sand and ungrafted; reds at least 80% Ramisco, whites at least 80% Malvasia de Colares; dried-reed palisades protect the low vines from the
   salty Atlantic wind (Wine with Seth, "Colares DOC"; Jancis Robinson, "Colares"). Map from Natural Earth (public domain); everything else
   is drawn (no emblems, no flags, no producer names). */
'use strict';
kitScenes(['hook', 'where', 'y1908', 'sand', 'phyllo', 'franco', 'grapes', 'wind', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-lying-on-wine-books-with-vine-leaves.webp'], ['map', 'tools/social/pilot/colaresmap.js']]);
let CM = null; KIT.after = () => { CM = mapP(window.COLARESMAP); };
const T = {
  sab: wordT(LI('hook'), 'sabbia', .4), oce: wordT(LI('hook'), 'alloceano', .7), col: wordT(LI('hook'), 'colares', .95),
  cos: wordT(LI('where'), 'costa', .15), lis: wordT(LI('where'), 'lisbona', .45), sin: wordT(LI('where'), 'sintra', .97),
  del: wordT(LI('y1908'), 'delimitata', .3), y08: wordT(LI('y1908'), '1908', .45), pri: wordT(LI('y1908'), 'prime', .8),
  sa2: wordT(LI('sand'), 'sabbia', .35), rad: wordT(LI('sand'), 'radici', .55), arg: wordT(LI('sand'), 'argilla', .97),
  fil: wordT(LI('phyllo'), 'fillossera', .45), sop: wordT(LI('phyllo'), 'sopravvivere', .97),
  inn: wordT(LI('franco'), 'innestate', .45), dis: wordT(LI('franco'), 'disciplinare', .97),
  ros: wordT(LI('grapes'), 'rosso', .08), ram: wordT(LI('grapes'), 'ramisco', .42), bia: wordT(LI('grapes'), 'bianco', .5), mal: wordT(LI('grapes'), 'malvasia', .8),
  bar: wordT(LI('wind'), 'barriere', .1), can: wordT(LI('wind'), 'canne', .25), ven: wordT(LI('wind'), 'vento', .7), sal: wordT(LI('wind'), 'salato', .85),
  p2: wordT(LI('pay'), 'sabbia', .9),
};
const RED = ['#8a1a34', '#3a0614'], WHT = ['#f2e6a8', '#d4bc62'], SAND = ['#ecd9a8', '#d6bd84'], CLAY = ['#b0663e', '#7a3e20'], SEA = ['#8fb8c8', '#5a8aa2'];
/* ---------- drawings ---------- */
function ocean(y0, y1, t) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, SEA[0]); g.addColorStop(1, SEA[1]); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0);
  c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 4; for (let i = 0; i < 6; i++) { const yy = y0 + 24 + i * (y1 - y0 - 30) / 6; c.beginPath(); for (let x = 0; x <= W; x += 20) c.lineTo(x, yy + Math.sin(x / 50 + t * 2 + i) * 5); c.stroke(); } }
function dunes(y0, t) {   // sand dunes from y0 down, with a soft ripple pattern
  const g = c.createLinearGradient(0, y0, 0, y0 + 500); g.addColorStop(0, SAND[0]); g.addColorStop(1, SAND[1]); c.fillStyle = g; c.beginPath(); c.moveTo(0, y0 + 30);
  for (let x = 0; x <= W; x += 30) c.lineTo(x, y0 + 30 * Math.sin(x / 210) + 14 * Math.sin(x / 70 + 1)); c.lineTo(W, H); c.lineTo(0, H); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(170,140,90,.35)'; c.lineWidth = 3; for (let i = 0; i < 9; i++) { const yy = y0 + 70 + i * 50; c.beginPath(); for (let x = 0; x <= W; x += 24) c.lineTo(x, yy + 8 * Math.sin(x / 60 + i)); c.stroke(); } }
function creeper(x, y, s, k, t, cols) {   // a low vine creeping over the sand: a short trunk, arms lying along the ground, leaves and a few bunches
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = '#5a3a22'; c.lineCap = 'round'; c.lineWidth = 18;
  c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -30); c.stroke(); c.lineWidth = 11; [[-1, 200], [1, 220], [-1, 120], [1, 110]].forEach(([d, L], i) => { c.beginPath(); c.moveTo(0, -30); c.quadraticCurveTo(d * L * .5, -40 - i * 4, d * L, -12 + i * 3); c.stroke(); });
  [[-180, -40], [-100, -60], [-30, -76], [60, -66], [140, -50], [200, -34]].forEach(([lx, ly], i) => vineLeaf(lx, ly, .5, 0, -.3 + i * .12 + Math.sin(t * 1.4 + i) * .04));
  if (cols) [[-120, -10], [90, -6]].forEach(([gx, gy], i) => grapes(gx, gy, .3, cols, .1 - i * .2, i)); c.restore(); }
function reedFence(x0, x1, y, h, k, sway) {   // a palisade of dried reeds standing in the sand
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); for (let x = x0; x <= x1; x += 13) { const hh = h * (.85 + .15 * rnd(x)), bend = sway * (.6 + .4 * rnd(x + 3));
    c.strokeStyle = rnd(x + 1) > .5 ? '#c8a86a' : '#b8965a'; c.lineWidth = 9; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + bend * .3, y - hh * .5, x + bend, y - hh); c.stroke(); }
  c.fillStyle = '#8a6a3a'; c.fillRect(x0 - 6, y - h * .55, x1 - x0 + 12, 10); c.restore(); }
function windLines(x0, x1, y, k, t, stop) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k) * .8; c.strokeStyle = '#5f8fa8'; c.lineWidth = 8; c.lineCap = 'round';
  for (let i = 0; i < 6; i++) { const yy = y + i * 46, p = (t * .7 + rnd(i)) % 1, xa = x0 + (x1 - x0) * p, xb = Math.min(stop, xa + 140); if (xb <= xa) continue; c.beginPath(); c.moveTo(xa, yy); c.quadraticCurveTo((xa + xb) / 2, yy - 12, xb, yy); c.stroke(); } c.restore(); }
function card(x, y, k, t, cols, name, sub) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 18; c.shadowOffsetY = 6;
  c.fillStyle = K.foam; rr(-210, -250, 420, 500, 32); c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = K.goldL; c.lineWidth = 5; rr(-196, -236, 392, 472, 26); c.stroke(); grapes(0, -40, .85, cols, Math.sin(t + x) * .03, 3);
  fitTxt(name, 0, 148, 44, 360, { serif: true, w: 800, col: K.ink }); fitTxt(sub, 0, 204, 32, 360, { w: 800, col: K.bronze }); c.restore(); }
function graftedVine(x, y, s, k, own) {   // a vine trunk with its roots: own = one piece, otherwise a graft knot between two woods
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); roots(0, 0, .8, 1); c.lineCap = 'round';
  c.strokeStyle = own ? '#6a4428' : '#8a6a4a'; c.lineWidth = 30; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -120); c.stroke(); c.strokeStyle = '#6a4428'; c.beginPath(); c.moveTo(0, -120); c.lineTo(0, -260); c.stroke();
  if (!own) { c.fillStyle = '#c8a46a'; rr(-26, -136, 52, 30, 10); c.fill(); c.strokeStyle = '#8a6a3a'; c.lineWidth = 3; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-24, -130 + i * 9); c.lineTo(24, -126 + i * 9); c.stroke(); } }
  vineLeaf(-50, -300, .55, 0, -.4); vineLeaf(50, -300, .55, 0, .4); vineLeaf(0, -340, .55, 0, 0); c.restore(); }
function check(x, y, r, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); disc(0, 0, r, { bg: '#3a7a3a', ring: '#cfe6b0' }); c.strokeStyle = '#fff'; c.lineWidth = r * .18; c.lineCap = 'round'; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(-r * .42, 0); c.lineTo(-r * .1, r * .32); c.lineTo(r * .46, -r * .3); c.stroke(); c.restore(); }
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
function beach(t) { const g = c.createLinearGradient(0, 0, 0, 760); g.addColorStop(0, '#cfe0ea'); g.addColorStop(1, '#f2ead8'); c.fillStyle = g; c.fillRect(0, 0, W, H); ocean(700, 930, t); dunes(900, t); }
/* ---------- shots ---------- */
function shHook(t) { beach(t); creeper(420, 1180, 1.25, pop(t, T.sab - .4, .5), t, RED); fadeB(1330, 1480); glass(860, 1300, .72 * Math.min(1.05, pop(t, T.col - .45, .45)), RED[0], RED[1], .55, t); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); }
function shWhere(t) { sea(false); if (!CM) return; const M = CM.co, [cx, cy, s] = camEase([[0, 520, 520, 1.1], [S.where + .2, 430, 500, 1.55]], t);
  drawMap(M, s, cx, cy, [['PRT', K.land, '#8a6a3a', 2], ['PRT/Lisboa', 'rgba(140,42,79,.08)', 'rgba(138,106,58,.5)', 1.5], ['PRT/Setúbal', null, 'rgba(138,106,58,.4)', 1.5]]);
  let [x, y] = mapAt(M, 'lisbona', s, cx, cy); disc(x, y, 10); tag('Lisbona', x, y + 46, pop(t, T.lis - .3, .45), false, 32); [x, y] = mapAt(M, 'sintra', s, cx, cy); disc(x, y, 9); tag('Sintra', x + 40, y + 50, pop(t, T.sin - .35, .45), false, 30);
  [x, y] = mapAt(M, 'colares', s, cx, cy); const k = pop(t, S.where + .3, .45); if (k > 0) { pin(x, y, k); tag('Colares', x, y - 96, k, true, 36); }
  [x, y] = atMap(175, 650, s, cx, cy); tag('Oceano Atlantico', x, y, pop(t, T.cos - .2, .45), false, 26); tag(TX.where, 540, 1470, pop(t, T.lis - .2, .45), true, 32); vignette(); }
function shY1908(t) { bgPaper(t, .12); bottleB(360, 1100, 1.1, pop(t, S.y1908 + .05, .45), { glass: '#1f2a1c', label: '#f2e6c8', band: K.wine }); calendarPage(770, 760, .6, pop(t, T.y08 - .5, .45), '1908', '');
  tag(TX.y1908, 540, 1440, pop(t, T.del - .3, .45), true, 38); }
function shSand(t) { bgPaper(t, .1); const k = pop(t, S.sand + .05, .45); if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); const g = c.createLinearGradient(0, 760, 0, 1180); g.addColorStop(0, SAND[0]); g.addColorStop(1, SAND[1]); c.fillStyle = g; c.fillRect(0, 760, W, 420);
    c.fillStyle = 'rgba(170,140,90,.4)'; for (let i = 0; i < 160; i++) { c.beginPath(); c.arc(rnd(i) * W, 770 + rnd(i + 5) * 400, 2 + rnd(i + 2) * 3, 0, 7); c.fill(); }
    const g2 = c.createLinearGradient(0, 1180, 0, 1420); g2.addColorStop(0, CLAY[0]); g2.addColorStop(1, CLAY[1]); c.fillStyle = g2; c.fillRect(0, 1180, W, 240); c.restore(); }
  creeper(540, 770, 1.0, k, t, RED); const kr = seg(t, T.rad - .4, T.arg); if (kr > 0) { c.save(); c.strokeStyle = '#6a4428'; c.lineCap = 'round'; for (let i = 0; i < 5; i++) { const dx = (i - 2) * 40; c.lineWidth = 9 - Math.abs(i - 2) * 2;
      c.beginPath(); const yEnd = 770 + (1300 - 770) * kr; c.moveTo(540, 770); c.bezierCurveTo(540 + dx, 900, 540 + dx * 1.6, 1050, 540 + dx * 2.2, yEnd); c.stroke(); } c.restore(); }
  fadeB(1380, 1470); tag('sabbia', 180, 840, pop(t, T.sa2 - .3, .45), false, 34); tag('argilla', 180, 1240, pop(t, T.arg - .4, .45), true, 34); tag(TX.sand, 540, 1460, pop(t, T.rad - .3, .45), true, 34); }
function shPhyllo(t) { bgPaper(t, .1); dunes(1000, t); fadeB(1380, 1480); louse(540, 820, 2.2, t, pop(t, S.phyllo + .05, .45)); noEntry(540, 820, 230, pop(t, T.sop - .5, .4)); tag(TX.phyllo, 540, 1440, pop(t, T.fil - .3, .45), true, 32); }
function shFranco(t) { bgPaper(t, .12); graftedVine(320, 1150, 1.1, pop(t, S.franco + .05, .45), false); crossX(320, 980, 70, pop(t, T.inn - .3, .4)); graftedVine(760, 1150, 1.1, pop(t, S.franco + .2, .45), true); check(760, 980, 60, pop(t, T.inn, .4));
  tag('innestata', 320, 1380, pop(t, S.franco + .1, .45), false, 32); tag(TX.franco, 760, 1380, pop(t, S.franco + .25, .45), true, 32); }
function shGrapes(t) { bgPaper(t, .1); const L = TX.grapes.split(' · '); card(300, 920, pop(t, Math.min(T.ram - .45, S.grapes + .1), .45), t, RED, 'Ramisco', L[0].split(':')[0] + ' · 80%+'); card(780, 920, pop(t, Math.min(T.mal - .45, S.grapes + .35), .45), t, WHT, 'Malvasia de Colares', L[1].split(':')[0] + ' · 80%+'); }
function shWind(t) { beach(t); fadeB(1330, 1480); const kf = pop(t, T.bar - .3, .45); creeper(700, 1220, 1.0, pop(t, S.wind + .05, .45), t, RED); creeper(940, 1290, .8, pop(t, S.wind + .15, .45), t, RED);
  windLines(-100, 900, 1010, pop(t, S.wind + .1, .45), t, kf > 0 ? 400 : 1200); reedFence(410, 560, 1320, 380, kf, 8 * Math.sin(t * 2)); tag(TX.wind, 540, 1460, pop(t, T.ven - .3, .45), true, 30); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); c.save(); c.globalAlpha = .35; dunes(1250, t); c.restore(); creeper(400, 1330, 1.0, 1, t, RED); glass(800, 1290, .75, RED[0], RED[1], .55, t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.where - .05, shWhere, 0, 0], [S.y1908 - .05, shY1908, 0, 1], [S.sand - .05, shSand, 0, 1], [S.phyllo - .05, shPhyllo, 0, 1], [S.franco - .05, shFranco, 0, 1],
  [S.grapes - .05, shGrapes, 0, 1], [S.wind - .05, shWind, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
