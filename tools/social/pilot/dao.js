/* Reel "Dão: the wines of granite" (Dec 2026) — uses kit.js, uses art.js. Dão, a plateau in central Portugal: one of the country's oldest
   demarcated wine regions (1908); sheltered on three sides by granite ranges, Serra do Caramulo, Serra da Estrela and Serra da Nave; sandy
   soils over granite rock; rainy winters, long warm dry summers; DNA research shows Touriga Nacional originated in Dão; Encruzado is the main
   white grape (Wikipedia "Dão DOC", Decanter, Observador, Dec 2026). The region outline and the mountain marks are approximate.
   Map from Natural Earth (public domain); everything else is drawn (no emblems, no producer names). */
'use strict';
kitScenes(['hook', 'y1908', 'mountains', 'granite', 'climate', 'touriga', 'encruzado', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-leaping-by-grapevine.webp'], ['map', 'tools/social/pilot/daomap.js']]);
let DM = null; KIT.after = () => { DM = mapP(window.DAOMAP); };
const T = {
  cen: wordT(LI('hook'), 'centro', .1), por: wordT(LI('hook'), 'portogallo', .25), alt: wordT(LI('hook'), 'altopiano', .45), mon: wordT(LI('hook'), 'montagne', .65), dao: wordT(LI('hook'), 'dão', .95),
  del: wordT(LI('y1908'), 'delimitate', .4), ant: wordT(LI('y1908'), 'antiche', .6), y08: wordT(LI('y1908'), '1908', .95),
  gra: wordT(LI('mountains'), 'granito', .1), tre: wordT(LI('mountains'), 'tre', .25), car: wordT(LI('mountains'), 'caramulo', .5), est: wordT(LI('mountains'), 'estrela', .75), nav: wordT(LI('mountains'), 'nave', .95),
  vig: wordT(LI('granite'), 'vigne', .1), sab: wordT(LI('granite'), 'sabbiosi', .45), roc: wordT(LI('granite'), 'roccia', .75), gr2: wordT(LI('granite'), 'granito', .95),
  inv: wordT(LI('climate'), 'dinverno', .1), pio: wordT(LI('climate'), 'piove', .25), lst: wordT(LI('climate'), 'lestate', .5), cal: wordT(LI('climate'), 'calda', .75), asc: wordT(LI('climate'), 'asciutta', .95),
  dna: wordT(LI('touriga'), 'dna', .25), tou: wordT(LI('touriga'), 'touriga', .45), qui: wordT(LI('touriga'), 'qui', .95),
  bia: wordT(LI('encruzado'), 'bianche', .3), imp: wordT(LI('encruzado'), 'importante', .6), enc: wordT(LI('encruzado'), 'lencruzado', .95),
  p2: wordT(LI('pay'), 'portogallo', .9),
};
const TOUR = ['#5a3268', '#1e0c28'], ENCR = ['#e4e6a0', '#a8ac50'], RED = ['#9a2a44', '#4a0a1e'], WHITE = ['#f2eeb0', '#d6ce78'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
function rangeMark(x, y, s, k) {   // a small granite range: grey peaks with pale rock
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); [[-60, 90, '#8a8a88'], [10, 120, '#7a7a7a'], [80, 80, '#969492']].forEach(([mx, h, col]) => {
    c.fillStyle = col; c.beginPath(); c.moveTo(mx - h * .85, 0); c.lineTo(mx, -h); c.lineTo(mx + h * .85, 0); c.closePath(); c.fill(); c.fillStyle = 'rgba(255,255,255,.22)'; c.beginPath(); c.moveTo(mx, -h); c.lineTo(mx + h * .85, 0); c.lineTo(mx + h * .3, 0); c.closePath(); c.fill(); });
  c.restore(); }
function graniteBlock(x0, y0, w, h, k) {   // granite in section: grey with black, white and pink grains
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = '#a4a2a0'; rr(x0, y0, w, h, 26); c.fill(); c.save(); rr(x0, y0, w, h, 26); c.clip();
  for (let i = 0; i < 420; i++) { const px = x0 + rnd(i) * w, py = y0 + rnd(i + 5) * h, r = 3 + rnd(i + 9) * 7, q = rnd(i + 13); c.fillStyle = q < .35 ? '#3a3836' : q < .7 ? '#eeeae4' : '#d8a8a0'; c.beginPath(); c.ellipse(px, py, r, r * .7, rnd(i) * 3, 0, 7); c.fill(); }
  c.strokeStyle = 'rgba(60,58,56,.35)'; c.lineWidth = 4; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(x0 + w * (.2 + i * .3), y0); c.lineTo(x0 + w * (.25 + i * .28), y0 + h); c.stroke(); } c.restore(); c.restore(); }
function sandLayer(x0, y0, w, h, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const g = c.createLinearGradient(0, y0, 0, y0 + h); g.addColorStop(0, '#e6d2a4'); g.addColorStop(1, '#cfb684'); c.fillStyle = g; rr(x0, y0, w, h, 26); c.fill();
  c.fillStyle = 'rgba(140,110,60,.45)'; for (let i = 0; i < 260; i++) { c.beginPath(); c.arc(x0 + rnd(i + 31) * w, y0 + rnd(i + 37) * h, 1.6 + rnd(i) * 2, 0, 7); c.fill(); } c.restore(); }
function vinePlant(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = '#6a4a2c'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-8, -50, 0, -100); c.stroke();
  c.lineWidth = 6; c.beginPath(); c.moveTo(0, -96); c.lineTo(-60, -110); c.moveTo(0, -96); c.lineTo(60, -112); c.stroke(); vineLeaf(-50, -128, .28, 0, -.4); vineLeaf(52, -130, .28, 0, .4); vineLeaf(0, -140, .3, 0, 0); c.restore(); }
function crackedGround(x0, y0, w, h, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = '#d8b880'; c.fillRect(x0, y0, w, h); c.strokeStyle = 'rgba(120,80,40,.55)'; c.lineWidth = 3;
  for (let i = 0; i < 9; i++) { let px = x0 + rnd(i + 3) * w, py = y0 + 10; c.beginPath(); c.moveTo(px, py); for (let j = 0; j < 5; j++) { px += (rnd(i * 9 + j) - .5) * 60; py += h / 5; c.lineTo(px, py); } c.stroke(); } c.restore(); }
function popGlass(x, y, s, k, cols, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); glass(0, 0, s, cols[0], cols[1], .5, t); c.restore(); }
function nightPlateau(t) { const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, '#121a2a'); g.addColorStop(1, '#262c40'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#20263a'; c.beginPath(); c.moveTo(-20, 980); c.lineTo(120, 800); c.lineTo(240, 900); c.lineTo(380, 760); c.lineTo(520, 930); c.lineTo(700, 780); c.lineTo(860, 900); c.lineTo(1000, 790); c.lineTo(1100, 860); c.lineTo(1100, 1100); c.lineTo(-20, 1100); c.closePath(); c.fill();
  c.fillStyle = '#181e2c'; c.fillRect(-20, 1040, W + 40, H - 1040); c.fillStyle = '#2a3042'; [[160, 1120, 70], [900, 1180, 90], [420, 1300, 50]].forEach(([x, y, r]) => { c.beginPath(); c.ellipse(x, y, r * 1.4, r, 0, 0, 7); c.fill(); });
  c.strokeStyle = 'rgba(150,170,110,.3)'; c.lineWidth = 7; c.lineCap = 'round'; c.setLineDash([2, 16]); for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(-20, 1080 + i * 60); c.lineTo(1100, 1060 + i * 64); c.stroke(); } c.setLineDash([]); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!DM) return; const M = DM.pt, [cx, cy, s] = camEase([[0, 470, 920, .52], [T.alt - .3, 500, 570, 1.35]], t), kd = io(seg(t, T.alt - .4, T.dao));
  drawMap(M, s, cx, cy, [['ESP', K.land2, '#8a6a3a', 2], ['PRT', K.land, '#8a6a3a', 2.5], ['dao', `rgba(94,18,48,${.1 + .3 * kd})`, `rgba(94,18,48,${.2 + .6 * kd})`, 3, 10]]);
  const km = pop(t, T.mon - .3, .45); [[427, 592, .42], [576, 675, .5], [526, 457, .4]].forEach(([mx, my, ms]) => { const [x, y] = atMap(mx, my, s, cx, cy); rangeMark(x, y, ms * 2.2 * Math.min(1, s / 1.35), km); });
  let [x, y] = atMap(250, 1050, s, cx, cy); tag('Portogallo', x, y, pop(t, T.por - .2, .45) * (1 - io(seg(t, T.alt - .3, T.alt + .3))), true, 34);
  [x, y] = mapAt(M, 'viseu', s, cx, cy); tag('Dão', x + 10, y - 20, pop(t, T.dao - .3, .45), true, 40); vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 100); }
function shY1908(t) { bgPaper(t, .12); calendarPage(540, 560, .6, pop(t, S.y1908 + .05, .45), '1908', ''); if (DM) { const M = DM.da, cx = 520, cy = 470, s = .95, k = io(seg(t, S.y1908 + .2, T.ant));
    c.save(); c.translate(0, 330); cam(cx, cy, s); c.fillStyle = `rgba(94,18,48,${.12 * k})`; c.fill(M.P.dao); c.strokeStyle = K.wine; c.lineWidth = 8 / s; c.lineJoin = 'round'; c.setLineDash([24 / s, 14 / s]); c.lineDashOffset = 0;
    c.save(); c.beginPath(); c.rect(-2000, -2000, 2000 + 520 + (k * 2 - 1) * 700, 6000); c.clip(); c.stroke(M.P.dao); c.restore(); c.restore(); }
  tag(TX.y1908, 540, 1440, pop(t, T.y08 - .2, .45), true, 32); }
function shMountains(t) { sea(false); if (!DM) return; const M = DM.da, cx = 520, cy = 380, s = 1.05;
  drawMap(M, s, cx, cy, [['PRT', K.land, '#8a6a3a', 2.5], ['dao', 'rgba(94,18,48,.2)', 'rgba(94,18,48,.7)', 3, 10]]);
  [['caramulo', T.car, 'Serra do Caramulo', -170, 90], ['estrela', T.est, 'Serra da Estrela', 40, 90], ['nave', T.nav, 'Serra da Nave', 30, -150]].forEach(([n, tt, lab, dx, dy], i) => {
    const [x, y] = mapAt(M, n, s, cx, cy); rangeMark(x, y + 30, 1.0, pop(t, Math.min(tt - .5, T.tre + i * .2), .45)); tag(lab, x + dx, y + dy, pop(t, tt - .3, .45), true, 30); });
  let [x, y] = mapAt(M, 'viseu', s, cx, cy); disc(x, y, 9); tag('Dão', x + 10, y + 52, pop(t, S.mountains + .1, .45), false, 32); tag(TX.mountains, 540, 1470, pop(t, T.nav, .45), true, 26); vignette(); }
function shGranite(t) { bgPaper(t, .12); sandLayer(90, 700, 900, 240, pop(t, S.granite + .05, .45)); graniteBlock(90, 960, 900, 400, pop(t, T.roc - .5, .45));
  for (let i = 0; i < 4; i++) vinePlant(220 + i * 210, 712, 1.0, pop(t, S.granite + .15 + i * .1, .4)); const kr = io(seg(t, T.sab - .2, T.roc)); if (kr > 0) { c.save(); c.strokeStyle = 'rgba(106,74,44,.75)'; c.lineWidth = 5; c.lineCap = 'round';
    for (let i = 0; i < 4; i++) for (let j = -1; j <= 1; j++) { const x0 = 220 + i * 210; c.beginPath(); c.moveTo(x0, 712); c.quadraticCurveTo(x0 + j * 40, 820, x0 + j * 70, 712 + 230 * kr); c.stroke(); } c.restore(); }
  tag('sabbia', 540, 860, pop(t, T.sab - .2, .45), true, 36); tag('granito', 540, 1180, pop(t, T.gr2 - .3, .45), true, 40); tag(TX.granite, 540, 1450, pop(t, T.gr2, .45), true, 32); }
function shClimate(t) { const g = c.createLinearGradient(0, 0, W, 0); g.addColorStop(0, '#9fb0c0'); g.addColorStop(.5, '#9fb0c0'); g.addColorStop(.5, '#f4dca0'); g.addColorStop(1, '#f4dca0'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const kw = pop(t, S.climate + .05, .45); if (kw > 0) { c.save(); c.globalAlpha = Math.min(1, kw); cloud(200, 560, 1.5, t); cloud(330, 700, 1.1, t); c.fillStyle = '#7a8a9a'; c.fillRect(0, 1100, W / 2, 300); c.restore(); }
  const ks = pop(t, T.lst - .3, .45); if (ks > 0) { c.save(); c.globalAlpha = Math.min(1, ks); sun(810, 600, 90, t); crackedGround(W / 2, 1100, W / 2, 300, 1); c.restore();
    thermoM(810, 900, .7, ks, .2 + .65 * io(seg(t, T.cal - .4, T.cal + .3)), '#d0302a'); }
  tag('inverno · pioggia', 270, 960, pop(t, T.pio - .2, .45), true, 30); tag('estate · calda e asciutta', 810, 1180, pop(t, T.asc - .4, .45), true, 26);
  fadeB(1360, 1500); tag(TX.climate, 540, 1460, pop(t, T.asc, .45), true, 26); }
function shTouriga(t) { bgPaper(t, .12); const kd = pop(t, S.touriga + .05, .45); if (kd > 0) { c.save(); c.globalAlpha = Math.min(1, kd); helix(250, 600, 2.4, t); c.restore(); }
  grapes(620, 820, 1.25 * Math.min(1.05, pop(t, S.touriga + .1, .45)), TOUR, -.04, 7); tag('Touriga Nacional', 620, 1090, pop(t, T.tou - .1, .45), true, 40);
  pin(860, 600, pop(t, T.qui - .5, .45)); tag('Dão', 860, 650, pop(t, T.qui - .4, .45), false, 32); tag(TX.touriga, 540, 1450, pop(t, T.qui, .45), true, 30); }
function shEncruzado(t) { bgPaper(t, .12); grapes(340, 840, 1.15 * Math.min(1.05, pop(t, S.encruzado + .05, .45)), ENCR, .05, 8); popGlass(780, 880, .9, pop(t, T.bia, .45), WHITE, t);
  medal(780, 520, .7, pop(t, T.imp - .2, .45), '1ª'); tag('Encruzado', 340, 1090, pop(t, T.enc - .4, .45), true, 40); }
function shPay(t) { nightPlateau(t); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16);
  glass(620, 1240, .72, RED[0], RED[1], .5, t); glass(860, 1240, .72, WHITE[0], WHITE[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.y1908 - .05, shY1908, 0, 1], [S.mountains - .05, shMountains, 0, 0], [S.granite - .05, shGranite, 0, 1], [S.climate - .05, shClimate, 0, 1], [S.touriga - .05, shTouriga, 0, 1],
  [S.encruzado - .05, shEncruzado, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
