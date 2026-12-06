/* Reel "Rheinhessen: the land of a thousand hills" (Dec 2026) — uses kit.js, uses art.js. Germany's largest wine-growing region, 27,657 ha;
   "a thousand hills and vines as far as the eye can see"; the Romans cultivated vines on the left bank of the Rhine; the oldest document
   referring to a German vineyard site concerns the Niersteiner Glöck; steep riverfront vineyards at Nierstein and Nackenheim on Rotliegendes,
   a red, slaty-sandy clay; more than a third of Germany's Müller-Thurgau and about 43% of its Silvaner (Wines of Germany: Rheinhessen); the
   Glöck is documented by a deed of donation of 742 and is completely surrounded by a centuries-old stone wall (Wikipedia: Niersteiner Glöck).
   Maps from Natural Earth (public domain); the outline of Rheinhessen is drawn by hand (approximate); no people, no religious symbols, no
   emblems, no flags, no coats of arms, no producer names. */
'use strict';
kitScenes(['hook', 'hills', 'romans', 'glock', 'wall', 'red', 'grapes', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-reading-wine-books-with-red-wine.webp'], ['map', 'tools/social/pilot/rheinhessenmap.js']]);
let RH = null; KIT.after = () => { RH = mapP(window.RHEINHESSENMAP); };
const T = {
  gra: wordT(LI('hook'), 'grande', .3), ger: wordT(LI('hook'), 'germania', .45), rhe: wordT(LI('hook'), 'rheinhessen', .65), ha: wordT(LI('hook'), '27600', .85),
  chi: wordT(LI('hills'), 'chiamano', .2), mil: wordT(LI('hills'), 'mille', .75), col: wordT(LI('hills'), 'colline', .95),
  vit: wordT(LI('romans'), 'viti', .2), rom: wordT(LI('romans'), 'romani', .95),
  nie: wordT(LI('glock'), 'nierstein', .08), glo: wordT(LI('glock'), 'glöck', .2), y742: wordT(LI('glock'), '742', .5), doc: wordT(LI('glock'), 'documento', .65), ted: wordT(LI('glock'), 'tedesco', .97),
  mur: wordT(LI('wall'), 'muro', .7), pie: wordT(LI('wall'), 'pietra', .95),
  ren: wordT(LI('red'), 'reno', .15), ros: wordT(LI('red'), 'rossa', .5), arg: wordT(LI('red'), 'unargilla', .65), ard: wordT(LI('red'), 'ardesia', .8), sab: wordT(LI('red'), 'sabbia', .97),
  ter: wordT(LI('grapes'), 'terzo', .2), mul: wordT(LI('grapes'), 'müller', .35), p40: wordT(LI('grapes'), '40', .75), sil: wordT(LI('grapes'), 'silvaner', .95),
  p2: wordT(LI('pay'), 'romani', .3),
};
const SIL = ['#e6ecb0', '#b0b468'], MT = ['#eef0b8', '#c0c070'], WHITE = ['#eef0b0', '#b8b050'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function bigCard(x, y, w, h, k, fill) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = fill || 'rgba(246,236,212,.94)'; c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 20; rr(-w / 2, -h / 2, w, h, 36); c.fill(); c.restore(); }
function bigNum(s, x, y, size, k, col = K.wine) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); fitTxt(s, 0, 0, size, 860, { serif: true, w: 800, col }); c.restore(); }
function amphoraR(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 20; c.fillStyle = '#c47a4a'; c.beginPath(); c.moveTo(-26, -240); c.lineTo(26, -240); c.lineTo(30, -190);
  c.bezierCurveTo(110, -170, 120, -40, 60, 110); c.quadraticCurveTo(30, 190, 0, 250); c.quadraticCurveTo(-30, 190, -60, 110); c.bezierCurveTo(-120, -40, -110, -170, -30, -190); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = '#9a5a32'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(-30, -220); c.quadraticCurveTo(-90, -220, -74, -150); c.moveTo(30, -220); c.quadraticCurveTo(90, -220, 74, -150); c.stroke();
  c.strokeStyle = 'rgba(255,240,220,.35)'; c.lineWidth = 6; c.beginPath(); c.moveTo(-60, -120); c.quadraticCurveTo(-80, -20, -40, 80); c.stroke(); c.restore(); }
function scrollDoc(x, y, s, k, big) {   // an old parchment with a year on it
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(60,35,10,.3)'; c.shadowBlur = 24; const g = c.createLinearGradient(0, -170, 0, 170); g.addColorStop(0, '#f6e7c4'); g.addColorStop(1, '#ead2a0'); c.fillStyle = g; rr(-260, -170, 520, 340, 12); c.fill(); c.shadowColor = 'transparent';
  for (const yy of [-180, 180]) { c.fillStyle = '#c9a56a'; rr(-285, yy - 22, 570, 44, 22); c.fill(); } c.strokeStyle = 'rgba(120,90,50,.45)'; c.lineWidth = 6; c.lineCap = 'round'; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-200, 60 + i * 34); c.lineTo(200 - i * 60, 60 + i * 34); c.stroke(); }
  fitTxt(big, 0, -40, 130, 440, { serif: true, w: 800, col: K.wine }); c.restore(); }
function walledVineyard(x, y, w, h, k, t, bigWall) {   // a vineyard enclosed by a stone wall, seen from above at an angle
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = '#9ab06a'; c.beginPath(); c.moveTo(x - w / 2 + 60, y - h / 2); c.lineTo(x + w / 2 - 60, y - h / 2); c.lineTo(x + w / 2, y + h / 2); c.lineTo(x - w / 2, y + h / 2); c.closePath(); c.fill();
  c.save(); c.clip(); c.strokeStyle = '#4f7a2a'; c.lineWidth = 10; c.setLineDash([9, 13]); for (let i = 0; i < 8; i++) { const yy = y - h / 2 + 30 + i * (h - 50) / 7; c.beginPath(); c.moveTo(x - w / 2, yy); c.lineTo(x + w / 2, yy); c.stroke(); } c.setLineDash([]); c.restore();
  const wt = bigWall ? 34 : 20; c.strokeStyle = '#b8a888'; c.lineWidth = wt; c.lineJoin = 'round'; c.beginPath(); c.moveTo(x - w / 2 + 60, y - h / 2); c.lineTo(x + w / 2 - 60, y - h / 2); c.lineTo(x + w / 2, y + h / 2); c.lineTo(x - w / 2, y + h / 2); c.closePath(); c.stroke();
  if (bigWall) { c.strokeStyle = 'rgba(110,96,70,.6)'; c.lineWidth = 3; const P = [[x - w / 2 + 60, y - h / 2], [x + w / 2 - 60, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]]; for (let e = 0; e < 4; e++) { const [a, b] = P[e], [cc, d] = P[(e + 1) % 4], n = 16;
    for (let i = 0; i < n; i++) { const px = lerp(a, cc, (i + .5) / n), py = lerp(b, d, (i + .5) / n); c.strokeRect(px - 12, py - wt / 2 + 3, 24, wt - 6); } } } c.restore(); }
function redSlope(t, k) {   // the steep red slope by the river: vines on red clay with slate and sand
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#d4e0ea'); g.addColorStop(.5, '#f2ead6'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.fillStyle = '#6aa0c0'; c.fillRect(0, 1240, W, H - 1240);
  c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 4; for (let i = 0; i < 5; i++) { const yy = 1280 + i * 60; c.beginPath(); for (let x = 0; x <= W; x += 30) { const v = yy + Math.sin(x * .02 + t * 1.5 + i) * 6; x ? c.lineTo(x, v) : c.moveTo(x, v); } c.stroke(); }
  const slope = () => { c.beginPath(); c.moveTo(-20, 1250); c.lineTo(-20, 620); c.quadraticCurveTo(300, 600, 620, 880); c.quadraticCurveTo(820, 1060, 1000, 1250); c.closePath(); }; c.fillStyle = `rgb(${Math.round(lerp(190, 168, k))},${Math.round(lerp(150, 70, k))},${Math.round(lerp(110, 56, k))})`; slope(); c.fill();
  c.save(); slope(); c.clip(); for (let i = 0; i < 140; i++) { const px = rnd(i) * 1000, py = 620 + rnd(i + 5) * 640; c.fillStyle = i % 3 ? 'rgba(90,40,40,.45)' : 'rgba(240,210,160,.6)'; c.beginPath(); c.ellipse(px, py, 9 + rnd(i + 2) * 8, 3, rnd(i + 9) * 3, 0, 7); c.fill(); }
  c.strokeStyle = '#3f6a22'; c.lineWidth = 9; c.setLineDash([8, 12]); for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(-20, 660 + i * 70); c.quadraticCurveTo(300, 640 + i * 70, 700, 940 + i * 50); c.stroke(); } c.setLineDash([]); c.restore(); }
function donutV(x, y, r, v, k, col, label) { if (k <= 0) return; disc(x, y, r + 60, { bg: '#fbf6e8', ring: K.goldL }); c.save(); c.lineWidth = 44; c.strokeStyle = '#e8dcc0'; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); c.strokeStyle = col; c.beginPath(); c.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + v * Math.min(1, k) * Math.PI * 2); c.stroke(); c.restore(); bigNum(label, x, y, 50, k); }
/* ---------- shots ---------- */
function rhLayers(k) { return [['land', K.land2, '#8a6a3a', 2], ['DEU', '#ecd6a4', '#6a4518', 3], ['rh', `rgba(140,42,79,${.25 + .45 * k})`, 'rgba(94,18,48,.95)', 3]]; }
function shHook(t) { sea(false); if (!RH) return; const M = RH.de, [dx, dy] = M.pt.de, [rx, ry] = M.pt.rh, [cx, cy, s] = camEase([[0, dx, dy + 20, 1.05], [T.rhe - .5, rx + 10, ry - 20, 3.6]], t), kr = io(seg(t, T.rhe - .4, T.rhe + .2));
  drawMap(M, s, cx, cy, rhLayers(kr)); c.save(); cam(cx, cy, s); if (M.riv.Rhine) riverLine(M.riv.Rhine, 1, s, 7); c.restore(); let [x, y] = mapAt(M, 'de', s, cx, cy); tag('Germania', x, y, pop(t, T.ger - .2, .45) * (1 - kr), false, 40);
  [x, y] = mapAt(M, 'rh', s, cx, cy); tag('Rheinhessen', x, y + 120, pop(t, T.rhe - .2, .45), true, 44); bigCard(540, 1380, 640, 150, pop(t, T.ha - .4, .45), K.wine); bigNum('≈ 27.600 ettari', 540, 1380, 70, pop(t, T.ha - .35, .45), K.foam);
  vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 92); }
function shHills(t) { hills(t, { sky: ['#cfdde6', '#f0e8d6'], drift: 1 }); tag('la terra delle', 540, 430, pop(t, S.hills + .02, .45), false, 36); bigCard(540, 560, 600, 130, pop(t, T.mil - .4, .45), K.wine); bigNum('mille colline', 540, 560, 66, pop(t, T.mil - .35, .45), K.foam); }
function shRomans(t) { bgPaper(t, .12); amphoraR(330, 900, 1.25, pop(t, S.romans + .02, .45)); grapes(760, 780, .9 * Math.min(1.05, pop(t, T.vit - .35, .45)), WHITE, .05, 4); vineLeaf(820, 620, .7 * Math.min(1, pop(t, T.vit - .25, .45)), 0, .3);
  tag('già i Romani', 540, 1330, pop(t, T.rom - .35, .45), true, 42); }
function shGlock(t) { sea(false); if (!RH) return; const M = RH.rz, [mx, my] = M.pt.mid, s = 1.25, cx = mx + 20, cy = my - 10; drawMap(M, s, cx, cy, [['land', K.land2, '#8a6a3a', 2], ['DEU', '#ecd6a4', '#6a4518', 3], ['rh', 'rgba(140,42,79,.3)', 'rgba(94,18,48,.95)', 3]]);
  c.save(); cam(cx, cy, s); ['Rhine', 'Main'].forEach((n) => { if (M.riv[n]) riverLine(M.riv[n], 1, s, 8); }); c.restore(); let [x, y] = mapAt(M, 'nierstein', s, cx, cy); pin(x, y, pop(t, S.glock - .05, .4)); tag('Nierstein', x + 150, y, pop(t, T.nie, .45), true, 38);
  [x, y] = mapAt(M, 'mainz', s, cx, cy); tag('Reno', x - 220, y - 70, pop(t, S.glock + .1, .45), false, 30); const kg = pop(t, T.glo - .3, .45); if (kg > 0) { disc(300, 1250, 170 * Math.min(1.05, kg), { bg: '#eef0dc', ring: K.gold }); c.save(); c.beginPath(); c.arc(300, 1250, 156, 0, 7); c.clip(); walledVineyard(300, 1250, 230, 170, 1, t, false); c.restore(); }
  tag('Glöck', 300, 1460, pop(t, T.glo - .15, .45), true, 38); scrollDoc(780, 1250, .55, pop(t, T.y742 - .4, .45), '742'); tag('il documento più antico', 780, 1460, pop(t, T.doc - .3, .45), false, 28); vignette(); }
function shWall(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#d8e4ec'); g.addColorStop(.55, '#f2ead6'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.fillStyle = '#cdb88a'; c.fillRect(0, 1180, W, H - 1180);
  walledVineyard(540, 980, 860, 520, pop(t, S.wall - .05, .4), t, io(seg(t, T.mur - .5, T.mur + .2)) > .5); tag('ancora oggi', 540, 520, pop(t, S.wall + .1, .45), false, 34); tag('un muro di pietra', 540, 1400, pop(t, T.mur - .3, .45), true, 38); }
function shRed(t) { redSlope(t, io(seg(t, S.red - .1, T.ros + .1))); tag('Reno', 860, 1380, pop(t, T.ren - .2, .45), false, 34); tag('terra rossa', 420, 520, pop(t, T.ros - .3, .45), true, 40);
  tag('argilla, ardesia e sabbia', 420, 1120, pop(t, T.arg - .3, .45), false, 30); }
function shGrapes(t) { bgPaper(t, .12); donutV(300, 900, 130, .36, Math.max(.02, io(seg(t, S.grapes - .05, T.mul + .3))), '#a8b050', '> 1/3'); tag('Müller Thurgau', 300, 1140, pop(t, T.mul - .25, .45), true, 32); tag('della Germania', 300, 1220, pop(t, T.mul - .1, .45), false, 26);
  donutV(790, 900, 130, .43, Math.max(.02, io(seg(t, T.p40 - .5, T.p40 + .3))), '#7a9a3a', '> 40%'); tag('Silvaner', 790, 1140, pop(t, T.sil - .3, .45), true, 36); tag('della Germania', 790, 1220, pop(t, T.sil - .15, .45), false, 26); grapes(540, 560, .5 * Math.min(1.05, pop(t, S.grapes - .05, .4)), SIL, 0, 3); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, 1100); g.addColorStop(0, '#24183a'); g.addColorStop(.6, '#a85a40'); g.addColorStop(1, '#f2c070'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.fillStyle = '#ffe090'; c.beginPath(); c.arc(760, 1000, 90, 0, 7); c.fill();
  [[960, 90, '#3a2234', 0], [1050, 110, '#26141e', 2], [1150, 130, '#160a10', 4], [1260, 120, '#0c0608', 6]].forEach(([y, a, col, ph]) => { c.fillStyle = col; c.beginPath(); c.moveTo(-20, H); for (let x = -20; x <= W + 20; x += 20) c.lineTo(x, y - a * (.5 + .5 * Math.sin(x / 200 + ph))); c.lineTo(W + 20, H); c.closePath(); c.fill(); });
  for (let i = 0; i < 18; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 640, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(300, 1320, .85, WHITE[0], WHITE[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.hills - .05, shHills, 0, 0], [S.romans - .05, shRomans, 0, 1], [S.glock - .05, shGlock, 0, 0], [S.wall - .05, shWall, 0, 0], [S.red - .05, shRed, 0, 0],
  [S.grapes - .05, shGrapes, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
