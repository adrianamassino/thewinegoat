/* Reel "Fondillón: the wine that waits ten years" (Dec 2026) — uses kit.js, uses art.js. Fondillón, Alicante (Spain): Monastrell picked
   very ripe (often over-ripe on the vine); it reaches an alcohol level like a fortified wine's, but without any added alcohol; oxidative
   style, called "rancio", usually semi-sweet; at least ten years in wood; from a single vintage or from a solera; with blue cheeses and
   chocolate (DOP Alicante rules and research notes, Dec 2026). Map from Natural Earth (public domain); everything else is drawn (no
   emblems, no producer names). */
'use strict';
kitScenes(['hook', 'grape', 'nofort', 'style', 'barrel', 'solera', 'pair', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-resting-by-barrel-with-red-wine.webp'], ['map', 'tools/social/pilot/fondillonmap.js']]);
let FD = null; KIT.after = () => { FD = mapP(window.FONDILLONMAP); };
const T = {
  ali: wordT(LI('hook'), 'alicante', .08), spa: wordT(LI('hook'), 'spagna', .2), ros: wordT(LI('hook'), 'rosso', .35), die: wordT(LI('hook'), 'dieci', .6), bot: wordT(LI('hook'), 'botte', .75), fon: wordT(LI('hook'), 'fondillón', .95),
  mon: wordT(LI('grape'), 'monastrell', .4), mat: wordT(LI('grape'), 'maturo', .95),
  gra: wordT(LI('nofort'), 'gradazione', .2), sim: wordT(LI('nofort'), 'simile', .3), frt: wordT(LI('nofort'), 'fortificati', .55), sen: wordT(LI('nofort'), 'senza', .7), alc: wordT(LI('nofort'), 'alcol', .95),
  oss: wordT(LI('style'), 'ossidativo', .25), ran: wordT(LI('style'), 'rancio', .45), sem: wordT(LI('style'), 'semidolce', .9),
  bo2: wordT(LI('barrel'), 'botte', .3), di2: wordT(LI('barrel'), 'dieci', .8), ann: wordT(LI('barrel'), 'anni', .95),
  sol: wordT(LI('solera'), 'sola', .35), anna: wordT(LI('solera'), 'annata', .45), sle: wordT(LI('solera'), 'solera', .9),
  frm: wordT(LI('pair'), 'formaggi', .35), erb: wordT(LI('pair'), 'erborinati', .6), cio: wordT(LI('pair'), 'cioccolato', .9),
  p2: wordT(LI('pay'), 'aspettare', .9),
};
const MON = ['#5c4c7c', '#20142c'], FON = ['#c0702e', '#6a2a12'];
/* ---------- drawings ---------- */
function abvTube(x, y, h, v, k, col, label) {   // a tall tube filling from the bottom: the alcohol level
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 18; c.shadowOffsetY = 6; c.fillStyle = '#fffaf0'; rr(x - 55, y - h, 110, h, 55); c.fill(); c.shadowColor = 'transparent';
  c.save(); rr(x - 42, y - h + 13, 84, h - 26, 42); c.clip(); c.fillStyle = col; const top = y - 13 - (h - 26) * v; c.fillRect(x - 50, top, 100, h); c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(x - 30, top, 12, h); c.restore();
  c.strokeStyle = 'rgba(90,60,30,.4)'; c.lineWidth = 3; for (let i = 1; i < 6; i++) { const yy = y - 13 - (h - 26) * i / 6; c.beginPath(); c.moveTo(x + 22, yy); c.lineTo(x + 40, yy); c.stroke(); }
  if (label) tag(label, x, y + 56, 1, false, 30); c.restore(); }
function flask(x, y, s, k) {   // a bottle of spirit: clear glass, a cork, a plain label "alcol"
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 18; c.shadowOffsetY = 6;
  c.fillStyle = 'rgba(225,238,244,.95)'; c.beginPath(); c.moveTo(-22, -150); c.lineTo(22, -150); c.lineTo(22, -96); c.quadraticCurveTo(70, -80, 70, -30); c.lineTo(70, 96); c.quadraticCurveTo(70, 116, 50, 116); c.lineTo(-50, 116); c.quadraticCurveTo(-70, 116, -70, 96); c.lineTo(-70, -30); c.quadraticCurveTo(-70, -80, -22, -96); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = 'rgba(200,225,240,.9)'; rr(-62, -10, 124, 118, 14); c.fill(); c.fillStyle = '#b08a5a'; rr(-18, -176, 36, 34, 6); c.fill();
  c.fillStyle = K.foam; rr(-52, 10, 104, 58, 8); c.fill(); txt('alcol', 0, 48, 30, { w: 800, col: K.bronze }); c.strokeStyle = 'rgba(90,110,130,.5)'; c.lineWidth = 4; c.beginPath(); c.moveTo(-22, -150); c.lineTo(22, -150); c.stroke(); c.restore(); }
function airSwirl(x, y, s, k, t, flip) {   // a curl of air drifting toward the glass
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k) * .75; c.translate(x, y); c.scale(flip ? -s : s, s); c.strokeStyle = '#8ab0c8'; c.lineWidth = 9; c.lineCap = 'round'; const d = Math.sin(t * 2) * 8;
  c.beginPath(); c.moveTo(-120, 0 + d); c.bezierCurveTo(-60, -30 + d, 0, 30 - d, 50, 0); c.arc(70, -18, 26, Math.PI * .8, Math.PI * 2.4); c.stroke();
  c.beginPath(); c.moveTo(-100, 46 - d); c.bezierCurveTo(-50, 26, 0, 66, 40, 46); c.stroke(); c.restore(); }
function sweetScale(x, y, w, v, k) {   // secco · semidolce · dolce, with a marker
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const g = c.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, '#f2e6c8'); g.addColorStop(1, '#d49a4a'); c.fillStyle = g; rr(x, y - 22, w, 44, 22); c.fill();
  [[0, 'secco'], [.5, 'semidolce'], [1, 'dolce']].forEach(([u, s]) => { c.fillStyle = K.bronze; c.fillRect(x + w * u - 2, y + 26, 4, 14); txt(s, Math.min(x + w - 50, Math.max(x + 50, x + w * u)), y + 76, 30, { w: 800, col: K.bronze }); });
  if (v > 0) { const mx = x + w * .5 * Math.min(1, v); c.fillStyle = K.wine; c.beginPath(); c.moveTo(mx, y - 30); c.lineTo(mx - 22, y - 66); c.lineTo(mx + 22, y - 66); c.closePath(); c.fill(); disc(mx, y, 26, { bg: K.wine, ring: K.goldL }); }
  c.restore(); }
function yearDots(x0, x1, y, n, v, k) {   // ten years in wood: one disc per year
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); for (let i = 0; i < n; i++) { const x = lerp(x0, x1, i / (n - 1)), on = v * n > i + .5;
    c.fillStyle = on ? K.wine : 'rgba(122,83,32,.14)'; c.beginPath(); c.arc(x, y, 34, 0, 7); c.fill(); txt(String(i + 1), x, y + 12, 32, { w: 800, col: on ? K.foam : 'rgba(122,83,32,.5)' }); } c.restore(); }
function lyingBarrel(x, y, s, k) {   // a barrel on its side, as in a solera
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 16; c.shadowOffsetY = 6;
  const g = c.createLinearGradient(0, -70, 0, 70); g.addColorStop(0, '#b07a42'); g.addColorStop(.5, '#8a5a2a'); g.addColorStop(1, '#6a3e1a'); c.fillStyle = g;
  c.beginPath(); c.moveTo(-90, -60); c.quadraticCurveTo(0, -84, 90, -60); c.quadraticCurveTo(104, 0, 90, 60); c.quadraticCurveTo(0, 84, -90, 60); c.quadraticCurveTo(-104, 0, -90, -60); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = '#4a4a4a'; c.lineWidth = 8; [-56, 56].forEach((xx) => { c.beginPath(); c.moveTo(xx, -76); c.quadraticCurveTo(xx + (xx > 0 ? 8 : -8), 0, xx, 76); c.stroke(); });
  c.fillStyle = '#5a3416'; c.beginPath(); c.ellipse(0, -2, 10, 10, 0, 0, 7); c.fill(); c.restore(); }
function cheese(x, y, s, k) {   // a wedge of blue cheese: top face, front face, rind
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); const h = 120;
  const top = new Path2D('M-190,10 L150,-70 L175,25 Z'), front = new Path2D(`M-190,10 L175,25 L175,${25 + h} L-190,${10 + h} Z`), rind = new Path2D(`M175,25 L150,-70 L150,${-70 + h} L175,${25 + h} Z`);
  c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 22; c.shadowOffsetY = 10; c.fillStyle = '#efe4c4'; c.fill(front); c.shadowColor = 'transparent'; c.fill(front); c.fillStyle = '#faf3dc'; c.fill(top); c.fillStyle = '#c9b47e'; c.fill(rind);
  const veins = (path, y0, y1, n0) => { c.save(); c.clip(path); c.strokeStyle = 'rgba(64,96,124,.8)'; c.lineCap = 'round'; c.lineJoin = 'round';
    for (let i = 0; i < 8; i++) { c.lineWidth = 5 + rnd(n0 + i) * 6; c.beginPath(); let px = -170 + rnd(n0 + i + 3) * 300, py = lerp(y0, y1, rnd(n0 + i + 7)); c.moveTo(px, py); for (let j = 0; j < 4; j++) { px += 16 + rnd(n0 + i * 5 + j) * 22; py += (rnd(n0 + i * 3 + j) - .5) * 30; c.lineTo(px, py); } c.stroke(); }
    c.fillStyle = 'rgba(64,96,124,.6)'; for (let i = 0; i < 22; i++) { c.beginPath(); c.arc(-170 + rnd(n0 + i + 11) * 330, lerp(y0, y1, rnd(n0 + i + 17)), 3 + rnd(n0 + i) * 4, 0, 7); c.fill(); } c.restore(); };
  veins(front, 20, 10 + h, 1); veins(top, -60, 20, 40); c.strokeStyle = 'rgba(120,96,50,.35)'; c.lineWidth = 3; c.stroke(top); c.stroke(front); c.restore(); }
function chocolate(x, y, s, k) {   // a bar of dark chocolate, one square broken off
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.rotate(-.12); c.shadowColor = 'rgba(40,25,5,.35)'; c.shadowBlur = 20; c.shadowOffsetY = 8;
  for (let r = 0; r < 4; r++) for (let i = 0; i < 3; i++) { if (r === 0 && i === 2) continue; const px = -150 + i * 100, py = -200 + r * 100; c.fillStyle = '#4a2a18'; rr(px, py, 96, 96, 10); c.fill(); c.shadowColor = 'transparent';
    c.fillStyle = '#5e3620'; rr(px + 12, py + 12, 72, 72, 8); c.fill(); c.fillStyle = 'rgba(255,255,255,.08)'; rr(px + 12, py + 12, 72, 16, 6); c.fill(); }
  c.save(); c.translate(140, -260); c.rotate(.5); c.fillStyle = '#4a2a18'; rr(-48, -48, 96, 96, 10); c.fill(); c.fillStyle = '#5e3620'; rr(-36, -36, 72, 72, 8); c.fill(); c.restore(); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (FD) { const M = FD.fd, [cx, cy, s] = camEase([[0, 560, 470, .8], [T.ali - .2, 620, 470, 1.15]], t), kp = io(seg(t, T.ali - .3, T.ali + .4));
    drawMap(M, s, cx, cy, [['ESP', K.land2, '#8a6a3a', 2], ['ESP:Murcia', '#e6dcc2', 'rgba(138,106,58,.6)', 2], ['ESP:Valenciana', K.land, '#8a6a3a', 2.5], ['ESP/Alicante', `rgba(184,134,43,${.08 + .3 * kp})`, `rgba(122,83,32,${.3 + .5 * kp})`, 3]]);
    let [x, y] = mapAt(M, 'alicante', s, cx, cy); pin(x, y, pop(t, T.ali - .25, .45)); tag('Alicante', x + 130, y - 96, pop(t, T.ali - .1, .45), true, 36);
    [x, y] = atMap(300, 250, s, cx, cy); tag('Spagna', x, y, pop(t, T.spa - .3, .45), false, 32); }
  const kc = pop(t, T.die - .45, .45); if (kc > 0) { c.save(); c.globalAlpha = Math.min(1, kc); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 26; c.shadowOffsetY = 8; c.fillStyle = 'rgba(251,246,232,.96)'; rr(590, 1170, 440, 410, 30); c.fill(); c.restore(); }
  barrelS(715, 1400, .7, pop(t, T.bot - .4, .45)); const kd = pop(t, T.die - .3, .45);
  if (kd > 0) { c.save(); c.translate(905, 1300); const z = Math.min(kd, 1.05); c.scale(z, z); disc(0, 0, 100); txt('almeno', 0, -42, 24, { w: 800, col: K.bronze }); txt('10', 0, 16, 74, { serif: true, w: 800, col: K.wine }); txt('anni', 0, 54, 26, { w: 800, col: K.bronze }); c.restore(); }
  vignette(); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); }
function shGrape(t) { bgPaper(t, .12); sun(850, 420, 70, t); grapes(540, 900, 1.35 * Math.min(1.05, pop(t, S.grape + .05, .45)), MON, .05, 3);
  tag('Monastrell', 540, 1110, pop(t, T.mon - .3, .45), true, 40); const kr = pop(t, T.mat - .8, .45);
  if (kr > 0) { c.save(); c.globalAlpha = Math.min(1, kr); c.fillStyle = 'rgba(122,83,32,.15)'; rr(140, 1236, 800, 68, 34); c.fill(); c.fillStyle = K.wine; rr(140, 1236, Math.max(68, 800 * .95 * io(seg(t, T.mat - .7, T.mat + .5))), 68, 34); c.fill();
    txt('maturazione', 150, 1204, 36, { w: 800, col: K.bronze, al: 'left' }); c.restore(); }
  tag(TX.grape, 540, 1450, pop(t, T.mat - .1, .45), true, 30); }
function shNofort(t) { bgPaper(t, .12); const kg = pop(t, S.nofort + .05, .45); if (kg > 0) { c.save(); c.globalAlpha = Math.min(1, kg); txt('gradazione', 540, 430, 54, { serif: true, w: 800, col: K.bronze }); c.restore(); }
  abvTube(330, 1000, 440, .8 * io(seg(t, S.nofort + .05, S.nofort + 1.1)), kg, FON[0], 'Fondillón'); abvTube(750, 1000, 440, .82 * io(seg(t, T.frt - .3, T.frt + .5)), pop(t, T.sim - .2, .45), '#8a5a9a', 'vini fortificati');
  const ke = pop(t, T.frt, .45); if (ke > 0) { c.save(); c.globalAlpha = Math.min(1, ke); txt('≈', 540, 800, 110, { serif: true, w: 800, col: K.wine }); c.restore(); }
  flask(540, 1250, .8, pop(t, T.sen - .4, .45)); crossX(540, 1245, 110, pop(t, T.alc - .4, .4)); tag(TX.nofort, 540, 1450, pop(t, T.alc - .2, .45), true, 28); }
function shStyle(t) { bgPaper(t, .12); const kg = pop(t, S.style + .05, .45); if (kg > 0) { c.save(); c.translate(540, 800); const z = Math.min(kg, 1.05); c.scale(z, z); glass(0, 0, 1, FON[0], FON[1], .55, t); c.restore(); }
  airSwirl(260, 650, 1, pop(t, T.oss - .4, .45), t, false); airSwirl(820, 700, .9, pop(t, T.oss - .25, .45), t, true);
  tag('«rancio»', 540, 1120, pop(t, T.ran - .3, .45), true, 44); sweetScale(160, 1300, 760, io(seg(t, T.sem - .5, T.sem + .2)), pop(t, T.sem - .7, .45));
  tag(TX.style, 540, 1460, pop(t, T.sem, .45), true, 26); }
function shBarrel(t) { bgPaper(t, .12); barrelS(540, 780, 1.45, pop(t, S.barrel + .05, .45)); yearDots(140, 940, 1170, 10, io(seg(t, S.barrel + .2, T.ann + .2)), pop(t, S.barrel + .1, .45));
  tag(TX.barrel, 540, 1450, pop(t, T.di2 - .2, .45), true, 30); }
function shSolera(t) { bgPaper(t, .12); lyingBarrel(270, 960, 1.3, pop(t, S.solera + .05, .45)); calendarPage(270, 680, .38, pop(t, S.solera + .1, .45), '1', 'annata');
  tag('una sola annata', 270, 1110, pop(t, T.anna - .2, .45), false, 30);
  const ks = (r, i) => pop(t, T.sle - 1.2 + r * .15 + i * .05, .4); [[1180, 0], [1010, 1], [840, 2]].forEach(([y, r]) => { lyingBarrel(700, y, .9, ks(r, 0)); lyingBarrel(900, y, .9, ks(r, 1)); });
  const ka = io(seg(t, T.sle - .3, T.sle + .7)); arrowLine(1018, 850, 1018, 990, ka, K.gold, 7); arrowLine(1018, 1020, 1018, 1160, ka, K.gold, 7);
  tag('solera', 800, 1300, pop(t, T.sle - .2, .45), true, 36); c.save(); c.globalAlpha = Math.min(1, pop(t, T.sle - .5, .45)); txt('o', 520, 990, 60, { serif: true, w: 800, col: K.bronze }); c.restore();
  tag(TX.solera, 540, 1450, pop(t, T.sle, .45), true, 30); }
function shPair(t) { bgPaper(t, .12); const kg = pop(t, S.pair + .05, .45); if (kg > 0) { c.save(); c.translate(540, 760); const z = Math.min(kg, 1.05); c.scale(z, z); glass(0, 0, .75, FON[0], FON[1], .5, t); c.restore(); } cheese(290, 1090, .9, pop(t, T.frm - .3, .45)); chocolate(810, 1110, .78, pop(t, T.cio - .4, .45));
  tag(TX.pair, 540, 1450, pop(t, T.cio - .1, .45), true, 30); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1e1416'); g.addColorStop(1, '#3a2218'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.globalAlpha = .55; barrelS(330, 1260, 1.05, 1); c.restore(); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16);
  glass(760, 1250, .8, FON[0], FON[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.grape - .05, shGrape, 0, 1], [S.nofort - .05, shNofort, 0, 1], [S.style - .05, shStyle, 0, 1], [S.barrel - .05, shBarrel, 0, 1], [S.solera - .05, shSolera, 0, 1],
  [S.pair - .05, shPair, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
