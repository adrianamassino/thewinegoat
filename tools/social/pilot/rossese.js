/* Reel "Rossese di Dolceacqua: the first DOC wine of Liguria" (Dec 2026) — uses kit.js, uses art.js. Rossese di Dolceacqua DOC (January
   1972, the first DOC of Liguria), inland from Imperia near the French border; steep terraces with dry-stone walls, all work by hand;
   Rossese, identical by DNA to Provence's Tibouren; 33 smaller geographical units may appear on labels (EU notice 2025); Monet painted the
   village's medieval bridge in 1884 (Linkiesta, Wine with Seth, EUR-Lex, Dec 2026). The bridge here is a plain drawing, not the painting.
   Map from Natural Earth (public domain); everything else is drawn (no emblems, no producer names). */
'use strict';
kitScenes(['hook', 'where', 'doc', 'terraces', 'dna', 'crus', 'monet', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-traveller-with-wine-map-and-suitcase.webp'], ['map', 'tools/social/pilot/rossesemap.js']]);
let RS = null; KIT.after = () => { RS = mapP(window.ROSSESEMAP); };
const T = {
  lig: wordT(LI('hook'), 'liguria', .1), fra: wordT(LI('hook'), 'francia', .3), pri: wordT(LI('hook'), 'primato', .6), dol: wordT(LI('hook'), 'dolceacqua', .95),
  imp: wordT(LI('where'), 'imperia', .4), bor: wordT(LI('where'), 'borgo', .75), do2: wordT(LI('where'), 'dolceacqua', .95),
  y72: wordT(LI('doc'), '1972', .15), pr2: wordT(LI('doc'), 'prima', .6), lg2: wordT(LI('doc'), 'liguria', .95),
  ter: wordT(LI('terraces'), 'terrazze', .3), mur: wordT(LI('terraces'), 'muretti', .55), man: wordT(LI('terraces'), 'mano', .95),
  dna: wordT(LI('dna'), 'dna', .45), tib: wordT(LI('dna'), 'tibouren', .8), prv: wordT(LI('dna'), 'provenza', .95),
  eti: wordT(LI('crus'), 'etichetta', .15), tre: wordT(LI('crus'), 'trentatré', .8), sot: wordT(LI('crus'), 'sottozone', .95),
  y84: wordT(LI('monet'), '1884', .1), mon: wordT(LI('monet'), 'monet', .25), dip: wordT(LI('monet'), 'dipinse', .6), pon: wordT(LI('monet'), 'ponte', .8),
  p2: wordT(LI('pay'), 'liguria', .9),
};
const RGR = ['#7a4a7a', '#2e1030'], RW = ['#c8485e', '#78182e'];
/* ---------- drawings ---------- */
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
function humpBridge(x, y, w, h, k, dark) {   // a medieval stone bridge with one high, humped arch
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.translate(x, y); const top = new Path2D(); top.moveTo(-w / 2, 0); top.quadraticCurveTo(0, -h * 1.9, w / 2, 0); top.lineTo(w / 2, 46); top.lineTo(-w / 2, 46); top.closePath();
  c.fillStyle = dark ? '#2a2a36' : '#b8a888'; c.fill(top); c.save(); c.clip(top); c.strokeStyle = dark ? 'rgba(255,255,255,.06)' : 'rgba(90,70,40,.3)'; c.lineWidth = 3;
  for (let r = 0; r < 14; r++) { const yy = 40 - r * 22; c.beginPath(); c.moveTo(-w / 2, yy); c.lineTo(w / 2, yy); c.stroke(); for (let i = 0; i < 16; i++) { const xx = -w / 2 + (i + (r % 2) * .5) * w / 14; c.beginPath(); c.moveTo(xx, yy); c.lineTo(xx, yy - 22); c.stroke(); } } c.restore();
  c.fillStyle = dark ? '#141824' : '#8ab0c0'; c.beginPath(); c.moveTo(-w * .36, 46); c.quadraticCurveTo(0, -h * 1.15, w * .36, 46); c.closePath(); c.fill();
  c.strokeStyle = dark ? '#3a3a48' : '#8a7a5a'; c.lineWidth = 6; c.beginPath(); c.moveTo(-w / 2, -2); c.quadraticCurveTo(0, -h * 1.9 - 6, w / 2, -2); c.stroke(); c.restore(); }
function terraceBands(bands, k, dark) {   // terraces: on each band the soil with a row of vines, and below it the dry-stone wall
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k);
  bands.forEach(([x0, x1, ya, dy]) => { c.fillStyle = dark ? '#1e2230' : '#c9b48a'; c.fillRect(x0, ya, x1 - x0, dy); c.fillStyle = dark ? '#2a2e3c' : '#a8987a'; c.fillRect(x0, ya + dy * .55, x1 - x0, dy * .45);
    c.strokeStyle = dark ? 'rgba(255,255,255,.05)' : 'rgba(80,60,30,.35)'; c.lineWidth = 2;
    for (let r = 0; r < 2; r++) { const yy = ya + dy * (.55 + r * .22); c.beginPath(); c.moveTo(x0, yy); c.lineTo(x1, yy); c.stroke(); for (let xx = x0 + (r ? 22 : 0); xx < x1; xx += 44) { c.beginPath(); c.moveTo(xx, yy); c.lineTo(xx, yy + dy * .22); c.stroke(); } }
    for (let xx = x0 + 26; xx < x1 - 10; xx += 48) { if (dark) { c.fillStyle = 'rgba(150,170,110,.25)'; c.beginPath(); c.arc(xx, ya + dy * .22, dy * .14, 0, 7); c.fill(); continue; }
      c.strokeStyle = '#6a4a2c'; c.lineWidth = 5; c.beginPath(); c.moveTo(xx, ya + dy * .55); c.lineTo(xx, ya + dy * .22); c.stroke(); c.fillStyle = (xx / 48 | 0) % 2 ? '#6f9a3e' : '#5d8a34'; c.beginPath(); c.arc(xx, ya + dy * .18, dy * .16, 0, 7); c.fill(); } });
  c.restore(); }
function valley(t, dark) {   // sky, far mountains, terraced slopes on both sides, the stream and the bridge
  const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, dark ? '#121a2a' : '#d4e2ec'); g.addColorStop(1, dark ? '#262c40' : '#f2ead6'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = dark ? '#1e2434' : '#a8b4b8'; c.beginPath(); c.moveTo(-20, 900); [[160, 640], [360, 760], [560, 600], [760, 720], [960, 620], [1100, 700]].forEach(([x, y]) => c.lineTo(x, y)); c.lineTo(1100, 900); c.closePath(); c.fill();
  const L = [], R = []; for (let i = 0; i < 6; i++) { L.push([-20, 80 + 340 * (i + 1) / 6, 760 + i * 90, 90]); R.push([1000 - 340 * (i + 1) / 6, 1100, 740 + i * 94, 94]); } terraceBands(L, 1, dark); terraceBands(R, 1, dark);
  c.fillStyle = dark ? '#161a26' : '#8ab0c0'; c.fillRect(-20, 1300, W + 40, H - 1300); c.strokeStyle = dark ? 'rgba(255,255,255,.06)' : 'rgba(255,255,255,.5)'; c.lineWidth = 4;
  for (let i = 0; i < 6; i++) { const y = 1340 + i * 90, d = (t * 26 + i * 50) % 140; c.beginPath(); for (let x = -140 + d; x < W; x += 140) { c.moveTo(x, y); c.quadraticCurveTo(x + 30, y - 8, x + 60, y); } c.stroke(); }
  humpBridge(540, 1300, 520, 150, 1, dark); }
function dnaHelix(x0, x1, y, amp, u, t) {   // a DNA double helix drawn from left to right
  if (u <= 0) return; c.save(); const xe = lerp(x0, x1, Math.min(1, u)); c.lineCap = 'round';
  for (let x = x0; x < xe; x += 26) { const a = (x - x0) / 60 + t, y1 = y + Math.sin(a) * amp, y2 = y - Math.sin(a) * amp; c.strokeStyle = 'rgba(122,83,32,.4)'; c.lineWidth = 6; c.beginPath(); c.moveTo(x, y1); c.lineTo(x, y2); c.stroke(); }
  for (const sg of [1, -1]) { c.strokeStyle = sg > 0 ? K.wine : K.gold; c.lineWidth = 12; c.beginPath(); for (let x = x0; x <= xe; x += 8) { const a = (x - x0) / 60 + t; c.lineTo(x, y + sg * Math.sin(a) * amp); } c.stroke(); } c.restore(); }
function easel(x, y, s, k, u) {   // an easel with a canvas: a plain arch bridge sketched as u goes 0..1
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = '#8a5a2a'; c.lineWidth = 16; c.lineCap = 'round';
  c.beginPath(); c.moveTo(-150, 360); c.lineTo(0, -320); c.lineTo(150, 360); c.moveTo(0, -320); c.lineTo(0, 380); c.moveTo(-170, 90); c.lineTo(170, 90); c.stroke();
  c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 20; c.shadowOffsetY = 8; c.fillStyle = '#fbf6e8'; rr(-230, -260, 460, 340, 6); c.fill(); c.shadowColor = 'transparent';
  c.save(); rr(-220, -250, 440, 320, 4); c.clip(); c.fillStyle = '#cfe0ea'; c.fillRect(-220, -250, 440, 320 * Math.min(1, u * 2)); if (u > .3) { c.globalAlpha = Math.min(1, (u - .3) * 2.5); c.fillStyle = '#9ab06a'; c.fillRect(-220, -10, 440, 90);
    c.fillStyle = '#a89878'; c.beginPath(); c.moveTo(-170, 40); c.quadraticCurveTo(0, -160, 170, 40); c.lineTo(170, 60); c.lineTo(-170, 60); c.closePath(); c.fill(); c.fillStyle = '#7aa8b8'; c.beginPath(); c.moveTo(-120, 62); c.quadraticCurveTo(0, -80, 120, 62); c.closePath(); c.fill(); }
  c.restore(); c.restore(); }
function palette(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.rotate(-.2); c.fillStyle = '#c89a5a'; c.beginPath(); c.ellipse(0, 0, 130, 90, 0, 0, 7); c.fill();
  c.fillStyle = K.paper; c.beginPath(); c.arc(60, 30, 22, 0, 7); c.fill(); ['#c84040', '#3a6ab0', '#e8c040', '#5a9a40', '#f4f0e0'].forEach((col, i) => { c.fillStyle = col; c.beginPath(); c.arc(-80 + i * 34, -38 + (i % 2) * 18, 16, 0, 7); c.fill(); }); c.restore(); }
function plots(x0, y0, cols, rows, sz, gp, t, t0, dt) {   // 33 small sub-zones, like patches of a hillside
  let n = 0; for (let r = 0; r < rows; r++) for (let i = 0; i < cols; i++) { if (n >= 33) return; const k = pop(t, t0 + n * dt, .3); n++; if (k <= 0) continue;
    const x = x0 + i * (sz + gp) + (r % 2) * sz * .3, y = y0 + r * (sz + gp); c.save(); c.translate(x + sz / 2, y + sz / 2); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = ['#8fae54', '#7a9a48', '#9db86a', '#6f8f40'][n % 4]; rr(-sz / 2, -sz / 2, sz, sz, 14); c.fill();
    c.fillStyle = 'rgba(60,90,30,.5)'; for (let d = 0; d < 3; d++) { c.beginPath(); c.arc(-sz * .25 + d * sz * .25, sz * .1 * (d % 2 ? 1 : -1), sz * .08, 0, 7); c.fill(); } c.restore(); } }
function popGlass(x, y, s, k, cols, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); glass(0, 0, s, cols[0], cols[1], .5, t); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { valley(t, false); popGlass(820, 1520, .7, pop(t, T.pri - .3, .45), RW, t); tag('Liguria', 540, 640, pop(t, T.lig - .1, .45), true, 36); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 90); }
function shWhere(t) { sea(false); if (!RS) return; const M = RS.rs, [cx, cy, s] = camEase([[0, 500, 420, .95], [T.imp - .3, 430, 450, 1.45]], t), kp = io(seg(t, T.imp - .4, T.imp + .3));
  drawMap(M, s, cx, cy, [['FRA', '#ddd0b0', '#8a6a3a', 2], ['MCO', '#ddd0b0', '#8a6a3a', 1], ['ITA', K.land2, '#8a6a3a', 2], ['ITA:Piemonte', '#e6dcc2', 'rgba(138,106,58,.6)', 2], ['ITA:Liguria', K.land, '#8a6a3a', 2.5],
    ['ITA/Imperia', `rgba(184,134,43,${.08 + .3 * kp})`, `rgba(122,83,32,${.3 + .5 * kp})`, 3]]);
  let [x, y] = atMap(150, 380, s, cx, cy); tag('Francia', x, y, pop(t, S.where + .05, .45), false, 34);
  [x, y] = mapAt(M, 'imperia', s, cx, cy); disc(x, y, 10 * Math.min(1, pop(t, T.imp - .3, .45))); tag('Imperia', x, y + 56, pop(t, T.imp - .25, .45), false, 30);
  [x, y] = mapAt(M, 'dolceacqua', s, cx, cy); pin(x, y, pop(t, T.bor - .35, .45)); tag('Dolceacqua', x, y - 100, pop(t, T.bor - .25, .45), true, 36);
  tag(TX.where, 540, 1470, pop(t, T.do2 - .2, .45), true, 28); vignette(); }
function shDoc(t) { bgPaper(t, .12); calendarPage(320, 760, .62, pop(t, S.doc + .05, .45), '1972', ''); medal(770, 760, .95, pop(t, T.pr2 - .35, .45), '1ª'); stamp('DOC', 540, 1180, pop(t, T.lg2 - .4, .4), -.1);
  tag(TX.doc, 540, 1450, pop(t, T.lg2, .45), true, 32); }
function shTerraces(t) { const g = c.createLinearGradient(0, 0, 0, 800); g.addColorStop(0, '#d4e2ec'); g.addColorStop(1, '#f2ead6'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const B = []; for (let i = 0; i < 8; i++) B.push([-20, 1100, 380 + i * 140, 140]); terraceBands(B, pop(t, S.terraces + .05, .45), false);
  const kb = pop(t, T.man - .5, .45); if (kb > 0) { c.save(); c.translate(820, 1180); const z = Math.min(kb, 1.05); c.scale(z, z); c.fillStyle = '#b8864a'; c.beginPath(); c.moveTo(-80, -40); c.lineTo(80, -40); c.lineTo(60, 50); c.lineTo(-60, 50); c.closePath(); c.fill();
    c.strokeStyle = '#8a5a2a'; c.lineWidth = 4; for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(i * 30, -40); c.lineTo(i * 24, 50); c.stroke(); } grapes(-30, -60, .32, RGR, .2, 1); grapes(30, -64, .3, RGR, -.2, 3); c.restore(); }
  tag('muretti a secco', 300, 1060, pop(t, T.mur - .3, .45), true, 32); fadeB(1380, 1540); tag(TX.terraces, 540, 1450, pop(t, T.man - .2, .45), true, 26); }
function shDna(t) { bgPaper(t, .12); grapes(290, 760, .95 * Math.min(1.05, pop(t, S.dna + .05, .45)), RGR, .04, 2); tag('Rossese', 290, 960, pop(t, S.dna + .15, .45), true, 36); tag('Liguria', 290, 1030, pop(t, S.dna + .25, .45), false, 28);
  grapes(790, 760, .95 * Math.min(1.05, pop(t, T.tib - .4, .45)), RGR, -.04, 6); tag('Tibouren', 790, 960, pop(t, T.tib - .3, .45), true, 36); tag('Provenza', 790, 1030, pop(t, T.prv - .3, .45), false, 28);
  const ke = pop(t, T.tib - .1, .45); if (ke > 0) { c.save(); c.globalAlpha = Math.min(1, ke); txt('=', 540, 790, 130, { serif: true, w: 800, col: K.wine }); c.restore(); }
  dnaHelix(140, 940, 1230, 46, io(seg(t, T.dna - .4, T.dna + 1.2)), t * .8); tag(TX.dna, 540, 1450, pop(t, T.prv, .45), true, 30); }
function shCrus(t) { bgPaper(t, .12); const kn = pop(t, S.crus + .05, .45); if (kn > 0) { c.save(); c.globalAlpha = Math.min(1, kn); txt('33', 540, 560, 190, { serif: true, w: 800, col: K.wine }); txt('sottozone', 540, 650, 44, { w: 800, col: K.bronze }); c.restore(); }
  plots(110, 760, 9, 4, 86, 10, t, S.crus + .1, .05); tag(TX.crus, 540, 1450, pop(t, T.sot - .3, .45), true, 30); }
function shMonet(t) { bgPaper(t, .12); calendarPage(220, 520, .42, pop(t, S.monet + .05, .45), '1884', ''); easel(620, 900, 1.0, pop(t, S.monet + .1, .45), io(seg(t, T.dip - .5, T.pon + .5))); palette(250, 1150, .9, pop(t, T.mon - .3, .45));
  tag(TX.monet, 540, 1450, pop(t, T.pon, .45), true, 28); }
function shPay(t) { valley(t, true); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 560, .4 + .4 * Math.sin(t * 2 + i), 6, 16);
  glass(800, 1180, .75, RW[0], RW[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.where - .05, shWhere, 0, 0], [S.doc - .05, shDoc, 0, 1], [S.terraces - .05, shTerraces, 0, 1], [S.dna - .05, shDna, 0, 1], [S.crus - .05, shCrus, 0, 1],
  [S.monet - .05, shMonet, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
