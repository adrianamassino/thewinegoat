/* Reel "Mileștii Mici: the record underground" (Dec 2026) — uses kit.js, uses art.js. The largest wine collection in the world is underground in
   Moldova, at Mileștii Mici, near the capital Chișinău; in 2005 it entered the Guinness World Records with more than 1.5 million bottles; the
   galleries were an old limestone mine; about 200 km in all, 55 km used for wine; so long that visits are made by car; a constant 12–14 °C with high
   humidity (Guinness World Records: largest wine cellar by number of bottles; Wikipedia: Mileștii Mici (winery); National Geographic; Dec 2026).
   Maps from Natural Earth (public domain); everything else is drawn (no emblems, no flags, no logos, no producer names, no people). */
'use strict';
kitScenes(['hook', 'name', 'record', 'mine', 'tunnels', 'cars', 'climate', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-resting-by-barrel-with-red-wine.webp'], ['map', 'tools/social/pilot/milestiimap.js']]);
let MM = null; KIT.after = () => { MM = mapP(window.MILESTIIMAP); };
const T = {
  col: wordT(LI('hook'), 'collezione', .25), mon: wordT(LI('hook'), 'mondo', .5), sot: wordT(LI('hook'), 'sottoterra', .7), mol: wordT(LI('hook'), 'moldavia', .95),
  mil: wordT(LI('name'), 'mileștii', .35), cap: wordT(LI('name'), 'capitale', .7), chi: wordT(LI('name'), 'chișinău', .95),
  y05: wordT(LI('record'), '2005', .1), gui: wordT(LI('record'), 'guinness', .35), mio: wordT(LI('record'), 'milione', .7), bot: wordT(LI('record'), 'bottiglie', .95),
  gal: wordT(LI('mine'), 'gallerie', .2), cav: wordT(LI('mine'), 'cava', .7), cal: wordT(LI('mine'), 'calcare', .95),
  k200: wordT(LI('tunnels'), '200', .3), k55: wordT(LI('tunnels'), '55', .65), vin: wordT(LI('tunnels'), 'vino', .95),
  lun: wordT(LI('cars'), 'lunghe', .3), aut: wordT(LI('cars'), 'auto', .95),
  gra: wordT(LI('climate'), 'gradi', .35), umi: wordT(LI('climate'), 'umidità', .55), con: wordT(LI('climate'), 'conservare', .85),
  p2: wordT(LI('pay'), 'sottoterra', .85),
};
const RED = ['#8e1c34', '#3c0616'], LIME = '#e8dcc0', LIMED = '#cbb894';
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function rack(x, y, cols, rows, r, k, dark) {   // a wine rack seen from the front: rows of bottle bottoms
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = dark ? '#2a1c14' : '#6a4a30'; rr(x - cols * r - 12, y - rows * r - 12, cols * r * 2 + 24, rows * r * 2 + 24, 12); c.fill();
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) { const cx = x - cols * r + r + i * r * 2, cy = y - rows * r + r + j * r * 2; c.fillStyle = (i + j) % 3 ? '#2a3a22' : '#3a1420'; c.beginPath(); c.arc(cx, cy, r * .82, 0, 7); c.fill();
    c.fillStyle = 'rgba(255,240,200,.25)'; c.beginPath(); c.arc(cx - r * .25, cy - r * .25, r * .22, 0, 7); c.fill(); } c.restore(); }
function earthBand(y0, y1, k, t) {   // a section of the ground: limestone with a tunnel full of racks
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#8a6a46'); g.addColorStop(.12, LIME); g.addColorStop(1, LIMED); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0);
  c.fillStyle = '#5a7a3a'; c.fillRect(0, y0 - 10, W, 16); c.fillStyle = 'rgba(150,130,100,.35)'; for (let i = 0; i < 40; i++) { c.beginPath(); c.ellipse(rnd(i + 3) * W, y0 + 30 + rnd(i + 7) * (y1 - y0 - 40), 6 + rnd(i) * 8, 3 + rnd(i + 1) * 4, rnd(i) * 3, 0, 7); c.fill(); }
  const ty = (y0 + y1) / 2 + 30; c.fillStyle = '#3a2a1e'; c.beginPath(); c.moveTo(80, ty + 90); c.lineTo(80, ty - 30); c.quadraticCurveTo(540, ty - 160, 1000, ty - 30); c.lineTo(1000, ty + 90); c.closePath(); c.fill();
  for (let i = 0; i < 5; i++) rack(180 + i * 180, ty + 20, 4, 3, 14, 1, false); c.fillStyle = 'rgba(255,214,140,.8)'; for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(270 + i * 180, ty - 70, 8 + Math.sin(t * 3 + i) * 1.5, 0, 7); c.fill(); } c.restore(); }
function limestone(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, LIME); g.addColorStop(1, LIMED); c.fillStyle = g; c.fillRect(0, 0, W, H); c.fillStyle = 'rgba(150,130,100,.3)';
  for (let i = 0; i < 90; i++) { c.beginPath(); c.ellipse(rnd(i + 13) * W, rnd(i + 17) * H, 6 + rnd(i) * 10, 3 + rnd(i + 2) * 5, rnd(i) * 3, 0, 7); c.fill(); }
  c.strokeStyle = 'rgba(140,118,86,.35)'; c.lineWidth = 3; for (let i = 0; i < 12; i++) { const y = 120 + i * 150; c.beginPath(); for (let x = -20; x <= W + 20; x += 30) { const yy = y + Math.sin(x * .01 + i) * 12; x < 0 ? c.moveTo(x, yy) : c.lineTo(x, yy); } c.stroke(); } }
function arch(x, y, w, h, k, col) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = col || '#3a2a1e'; c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(x - w / 2, y - h * .55); c.quadraticCurveTo(x, y - h * 1.25, x + w / 2, y - h * .55); c.lineTo(x + w / 2, y); c.closePath(); c.fill(); c.restore(); }
function tunnelView(t, dark) {   // looking down a long gallery: walls of racks, lamps, the vanishing point
  c.fillStyle = dark ? '#120c08' : '#2a1e16'; c.fillRect(0, 0, W, H); const vx = 540, vy = 820; c.save();
  for (let i = 14; i >= 0; i--) { const f = Math.pow(.82, i), w = 1100 * f, h = 1500 * f; c.fillStyle = `rgba(${200 - i * 9},${170 - i * 8},${120 - i * 6},1)`; c.beginPath(); c.moveTo(vx - w / 2, vy + h * .45); c.lineTo(vx - w / 2, vy - h * .2); c.quadraticCurveTo(vx, vy - h * .62, vx + w / 2, vy - h * .2); c.lineTo(vx + w / 2, vy + h * .45); c.closePath(); c.fill();
    c.fillStyle = `rgba(42,30,22,${.9})`; c.beginPath(); const w2 = w * .9, h2 = h * .9; c.moveTo(vx - w2 / 2, vy + h2 * .45); c.lineTo(vx - w2 / 2, vy - h2 * .2); c.quadraticCurveTo(vx, vy - h2 * .62, vx + w2 / 2, vy - h2 * .2); c.lineTo(vx + w2 / 2, vy + h2 * .45); c.closePath(); c.fill();
    c.fillStyle = `rgba(255,214,140,${.9 - i * .05})`; c.beginPath(); c.arc(vx, vy - h * .5, 10 * f + 2, 0, 7); c.fill(); }
  c.fillStyle = '#4a3a2e'; c.beginPath(); c.moveTo(0, H); c.lineTo(vx - 40, vy + 40); c.lineTo(vx + 40, vy + 40); c.lineTo(W, H); c.closePath(); c.fill(); c.restore();
  for (let i = 0; i < 4; i++) { const f = Math.pow(.7, i); rack(vx - 420 * f - 30, vy + 80 * f, 2, 4, 26 * f, 1, true); rack(vx + 420 * f + 30, vy + 80 * f, 2, 4, 26 * f, 1, true); } }
function car(x, y, s, k) {   // a small car seen from behind, tail lights on
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#d8d0c0'; rr(-110, -90, 220, 90, 24); c.fill(); c.fillStyle = '#c8c0b0'; rr(-80, -150, 160, 70, 20); c.fill();
  c.fillStyle = '#3a4a5a'; rr(-66, -140, 132, 50, 12); c.fill(); c.fillStyle = '#e0302a'; rr(-104, -70, 36, 18, 6); c.fill(); rr(68, -70, 36, 18, 6); c.fill(); c.fillStyle = '#1a1a1a'; rr(-100, -6, 40, 22, 6); c.fill(); rr(60, -6, 40, 22, 6); c.fill(); c.restore(); }
function curvyTunnels(x0, y0, k, k55) { const pts = []; for (let i = 0; i <= 60; i++) { const u = i / 60; pts.push([x0 + Math.sin(u * 12) * 260 + (u - .5) * 300, y0 + u * 820]); }
  c.save(); c.lineCap = 'round'; c.lineJoin = 'round'; const q = partial(pts, Math.min(1, k)); smooth(q, false); c.strokeStyle = '#7a6448'; c.lineWidth = 36; c.stroke(); if (k55 > 0) { const q2 = partial(pts, .275 * Math.min(1, k55)); smooth(q2, false); c.strokeStyle = K.wine; c.lineWidth = 36; c.stroke(); } c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!MM) return; const M = MM.eu, [mx, my] = M.pt.mda, [cx, cy, s] = camEase([[0, 600, 430, 2.4], [T.mon - .3, mx, my + 30, 6.5]], t), km = io(seg(t, T.mol - .4, T.mol + .3));
  drawMap(M, s, cx, cy, [['land', K.land2, '#8a6a3a', 2], ['MDA', `rgba(140,42,79,${.15 + .5 * km})`, `rgba(94,18,48,${.4 + .5 * km})`, 3]]);
  const [x, y] = mapAt(M, 'mda', s, cx, cy); earthBand(1160, 1560, pop(t, T.sot - .35, .45), t); tag('sottoterra', 540, 1210, pop(t, T.sot - .2, .45), true, 36);
  tag('la più grande collezione di vino', 540, 620, pop(t, T.col - .2, .45) * (1 - io(seg(t, T.sot - .5, T.sot - .1))), false, 30); pin(x, y, pop(t, T.mol - .45, .45)); tag('Moldavia', x, y + 160, pop(t, T.mol - .35, .45), true, 46);
  vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); }
function shName(t) { sea(false); if (!MM) return; const M = MM.md, s = 1.5, cx = 560, cy = 560;
  drawMap(M, s, cx, cy, [['ROU', K.land2, '#8a6a3a', 2], ['UKR', K.land2, '#8a6a3a', 2], ['MDA', K.land, '#7a5320', 3]]); c.save(); cam(cx, cy, s); ['Dniester', 'Prut'].forEach((n) => { const p = M.riv[n]; if (p && p.length > 1) riverLine(p, 1, s, 7); }); c.restore();
  let [x, y] = mapAt(M, 'chisinau', s, cx, cy); disc(x, y - 20, 20 * pop(t, T.cap - .3, .45), { bg: K.wine, ring: K.goldL }); tag('Chișinău, la capitale', x + 30, y - 110, pop(t, T.chi - .3, .45), true, 32);
  [x, y] = mapAt(M, 'milestii', s, cx, cy); pin(x, y + 10, pop(t, S.name + .05, .45)); tag('Mileștii Mici', x - 20, y + 170, pop(t, T.mil - .2, .45), true, 40); vignette(); }
function shRecord(t) { bgPaper(t, .12); rack(540, 1020, 9, 5, 40, pop(t, S.record + .05, .45), false); calendarPage(290, 560, .42, pop(t, T.y05 - .35, .45), '2005', ''); stamp('record', 760, 560, pop(t, T.gui - .2, .4), -.1);
  const kn = pop(t, T.mio - .4, .45); if (kn > 0) { c.save(); c.fillStyle = `rgba(246,236,212,${.92 * Math.min(1, kn)})`; rr(130, 1290, 820, 200, 40); c.fill(); c.restore(); }
  if (kn > 0) { c.save(); c.translate(540, 1370); const z = Math.min(kn, 1.05); c.scale(z, z); txt('> 1,5 milioni', 0, 0, 86, { serif: true, w: 800, col: K.wine }); c.restore(); } tag('di bottiglie', 540, 1460, pop(t, T.bot - .2, .45), false, 30); }
function shMine(t) { limestone(t); arch(540, 1300, 560, 520, pop(t, S.mine + .05, .45)); tag('gallerie', 540, 560, pop(t, T.gal - .2, .45), true, 38); tag('una vecchia cava di calcare', 540, 1400, pop(t, T.cav - .2, .45), true, 32); }
function shTunnels(t) { limestone(t); curvyTunnels(540, 380, .35 + .65 * io(seg(t, S.tunnels - .05, T.k200 + .3)), io(seg(t, T.k55 - .4, T.k55 + .4))); tag('≈ 200 km di gallerie', 540, 330, pop(t, T.k200 - .2, .45), true, 34);
  tag('55 km per il vino', 760, 620, pop(t, T.k55 - .2, .45), true, 32); }
function shCars(t) { tunnelView(t, false); const kc = pop(t, T.aut - .7, .45), u = io(seg(t, T.aut - .5, T.aut + 2.5)); car(540, lerp(1360, 1150, u), lerp(1.3, .7, u), kc); tag('così lunghe', 540, 380, pop(t, T.lun - .2, .45), true, 36); tag('visite in auto', 540, 1440, pop(t, T.aut - .3, .45), true, 34); }
function shClimate(t) { tunnelView(t, false); thermoM(250, 760, .9, pop(t, S.climate + .05, .45), .42, '#3f86c6'); tag('12-14 °C', 250, 980, pop(t, T.gra - .2, .45), true, 36);
  const kd = pop(t, T.umi - .3, .45); if (kd > 0) { c.save(); c.translate(820, 720); const z = Math.min(kd, 1.05) * 1.1; c.scale(z, z); c.fillStyle = '#5f9cc6'; c.beginPath(); c.moveTo(0, -80); c.bezierCurveTo(50, -10, 56, 40, 0, 56); c.bezierCurveTo(-56, 40, -50, -10, 0, -80); c.fill(); c.restore(); }
  tag('umidità', 820, 900, pop(t, T.umi - .2, .45), true, 34); tag('ideale per conservare il vino', 540, 1400, pop(t, T.con - .3, .45), true, 30); }
function shPay(t) { tunnelView(t, true); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(820, 1300, .8, RED[0], RED[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.name - .05, shName, 0, 0], [S.record - .05, shRecord, 0, 1], [S.mine - .05, shMine, 0, 1], [S.tunnels - .05, shTunnels, 0, 1], [S.cars - .05, shCars, 1, 0],
  [S.climate - .05, shClimate, 1, 0], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
