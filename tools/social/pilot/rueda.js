/* Reel "Rueda: the land of Verdejo" (Dec 2026) — uses kit.js, uses art.js. Rueda, in the Duero valley in Spain, home of the Verdejo grape:
   already in the 15th century its wines were sold at the great fair of Medina del Campo; after phylloxera Verdejo almost disappeared, then it
   was saved and replanted; a DO since 1980, Verdejo now covers more than 85% of the vineyards; vineyards between 600 and 800 m, on pebbly
   soils left by the river; continental climate, about 2,600 hours of sun a year (Decanter, Wikipedia, Dec 2026). Map from Natural Earth
   (public domain); everything else is drawn (no emblems, no flags, no producer names). */
'use strict';
kitScenes(['hook', 'fair', 'saved', 'do', 'soils', 'climate', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-sunglasses-sitting-on-barrel-with-wine.webp'], ['map', 'tools/social/pilot/ruedamap.js']]);
let RM = null; KIT.after = () => { RM = mapP(window.RUEDAMAP); };
const T = {
  spa: wordT(LI('hook'), 'spagna', .05), due: wordT(LI('hook'), 'duero', .3), ver: wordT(LI('hook'), 'verdejo', .75), rue: wordT(LI('hook'), 'rueda', .95),
  qua: wordT(LI('fair'), 'quattrocento', .2), fie: wordT(LI('fair'), 'fiera', .65), med: wordT(LI('fair'), 'medina', .8),
  fil: wordT(LI('saved'), 'fillossera', .2), spa2: wordT(LI('saved'), 'sparire', .5), sal: wordT(LI('saved'), 'salvato', .75), rip: wordT(LI('saved'), 'ripiantato', .92),
  y80: wordT(LI('do'), '1980', .08), den: wordT(LI('do'), 'denominazione', .3), p85: wordT(LI('do'), '85', .75),
  m600: wordT(LI('soils'), '600', .25), m800: wordT(LI('soils'), '800', .35), cio: wordT(LI('soils'), 'ciottoli', .7), fiu: wordT(LI('soils'), 'fiume', .95),
  con: wordT(LI('climate'), 'continentale', .2), est: wordT(LI('climate'), 'destate', .25), inv: wordT(LI('climate'), 'dinverno', .5), h26: wordT(LI('climate'), '2600', .75),
  p2: wordT(LI('pay'), 'sole', .85),
};
const VERD = ['#eef0a8', '#a8b048'], WHITE = ['#f4e6a2', '#d8c060'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function pie(x, y, r, v, k, col) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  c.fillStyle = '#efe4c8'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.shadowColor = 'transparent'; if (v > 0) { c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * v); c.closePath(); c.fill(); }
  c.strokeStyle = K.foam; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); c.restore(); }
function stall(x, y, s, k, cols) {   // a market stall: a striped awning on poles, barrels and jugs on the counter
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 16; c.shadowOffsetY = 6;
  c.fillStyle = '#8a5a30'; c.fillRect(-130, -220, 12, 220); c.fillRect(118, -220, 12, 220); c.fillStyle = '#c8a070'; c.fillRect(-140, -70, 280, 70); c.shadowColor = 'transparent';
  for (let i = 0; i < 7; i++) { c.fillStyle = cols[i % 2]; c.beginPath(); c.moveTo(-150 + i * 43, -230); c.lineTo(-150 + (i + 1) * 43, -230); c.lineTo(-150 + (i + 1) * 43, -190); c.quadraticCurveTo(-150 + (i + .5) * 43, -170, -150 + i * 43, -190); c.closePath(); c.fill(); }
  c.fillStyle = cols[0]; c.beginPath(); c.moveTo(-160, -232); c.lineTo(0, -300); c.lineTo(160, -232); c.closePath(); c.fill();
  [[-80, -70], [0, -70]].forEach(([bx, by]) => { c.fillStyle = '#8a5a30'; c.beginPath(); c.ellipse(bx, by - 40, 34, 40, 0, 0, 7); c.fill(); c.strokeStyle = '#4a2e16'; c.lineWidth = 4; c.beginPath(); c.moveTo(bx - 34, by - 52); c.lineTo(bx + 34, by - 52); c.moveTo(bx - 34, by - 28); c.lineTo(bx + 34, by - 28); c.stroke(); });
  c.fillStyle = '#b8603a'; c.beginPath(); c.moveTo(70, -70); c.quadraticCurveTo(50, -110, 74, -128); c.lineTo(96, -128); c.quadraticCurveTo(120, -110, 100, -70); c.closePath(); c.fill(); c.restore(); }
function vineRow(x, y, s, k, dead) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = dead ? '#7a7066' : '#5a3e26'; c.lineWidth = 14; c.lineCap = 'round';
  c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-10, -60, 0, -120); c.stroke(); c.lineWidth = 7; c.beginPath(); c.moveTo(0, -110); c.lineTo(-50, -150); c.moveTo(0, -110); c.lineTo(46, -156); c.stroke(); c.restore();
  if (!dead) { vineLeaf(x - 50 * s, y - 160 * s * Math.min(k, 1), .3 * s * Math.min(k, 1), 0, -1); vineLeaf(x + 46 * s, y - 166 * s * Math.min(k, 1), .3 * s * Math.min(k, 1), 0, 1); }
  else { c.save(); c.fillStyle = 'rgba(150,130,100,.8)'; c.beginPath(); c.ellipse(x - 50 * s, y - 150 * s, 18 * s, 10 * s, .5, 0, 7); c.fill(); c.restore(); } }
function scaleBar(x, y0, y1, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = K.bronze; c.lineWidth = 6; c.beginPath(); c.moveTo(x, y0); c.lineTo(x, y1); c.stroke();
  for (let i = 0; i <= 8; i++) { const yy = lerp(y0, y1, i / 8); c.beginPath(); c.moveTo(x - 14, yy); c.lineTo(x + 14, yy); c.stroke(); } c.restore(); }
function nightPebbles(t) { const g = c.createLinearGradient(0, 0, 0, 1100); g.addColorStop(0, '#0d1322'); g.addColorStop(1, '#2a2a40'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#1a1a24'; c.fillRect(0, 1080, W, H - 1080); c.save(); c.globalAlpha = .55; pebbles(540, 1100, 1180, 420, 0, t); c.restore(); c.fillStyle = 'rgba(10,12,24,.55)'; c.fillRect(0, 1080, W, H - 1080);
  for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 70) * W, 120 + rnd(i + 90) * 460, 2.5, 0, 7); c.fill(); } }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!RM) return; const M = RM.es, r = M.pt.rueda, [cx, cy, s] = camEase([[0, 440, 560, 1.0], [T.due - .6, r[0], r[1] - 40, 3.2]], t);
  drawMap(M, s, cx, cy, [['FRA', K.land2, '#8a6a3a', 2], ['PRT', K.land2, '#8a6a3a', 2], ['ESP', K.land, '#8a6a3a', 2.5], ['ESP/Valladolid', `rgba(184,134,43,${.1 + .3 * io(seg(t, T.ver - .5, T.ver))})`, 'rgba(122,83,32,.5)', 2]]);
  c.save(); cam(cx, cy, s); riverLine(M.riv.Duero || [], io(seg(t, T.due - .6, T.due + .8)), s, 8); c.restore();
  let [x, y] = mapAt(M, 'madrid', s, cx, cy); tag('Spagna', x, y, pop(t, T.spa - .2, .45) * (1 - io(seg(t, T.due - .6, T.due - .2))), true, 40);
  [x, y] = atMap(r[0] - 40, r[1] - 52, s, cx, cy); tag('Duero', x, y, pop(t, T.due - .1, .45), false, 34);
  [x, y] = mapAt(M, 'rueda', s, cx, cy); grapes(x + 170, y - 40, .55 * Math.min(1.05, pop(t, T.ver - .35, .45)), VERD, .05, 2); tag('Verdejo', x + 170, y + 70, pop(t, T.ver - .25, .45), false, 32);
  pin(x, y, pop(t, T.rue - .45, .45)); tag('Rueda', x - 20, y - 100, pop(t, T.rue - .35, .45), true, 44); vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); }
function shFair(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#d8e2e4'); g.addColorStop(.55, '#f2e6cc'); g.addColorStop(1, '#d8c494'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#cbb488'; c.fillRect(0, 1180, W, H - 1180); calendarPage(540, 420, .48, pop(t, S.fair + .05, .45), 'XV', 'secolo');
  stall(220, 1180, .85, pop(t, T.fie - .6, .45), ['#b3262e', '#f6ecd4']); stall(540, 1160, .95, pop(t, T.fie - .45, .45), ['#2b4a9b', '#f6ecd4']); stall(860, 1180, .85, pop(t, T.fie - .3, .45), ['#b8862b', '#f6ecd4']);
  tag('fiera', 540, 640, pop(t, T.fie - .1, .45), false, 36); tag('Medina del Campo', 540, 1330, pop(t, T.med - .2, .45), true, 40); }
function shSaved(t) { bgPaper(t, .12); const kd = io(seg(t, T.fil, T.spa2 + .2)), kn = pop(t, T.sal - .3, .5);
  for (let i = 0; i < 5; i++) { const x = 160 + i * 190; c.save(); c.globalAlpha = 1 - .55 * kd; vineRow(x, 820, 1.0, pop(t, S.saved + .05 + i * .05, .4), kd > .5); c.restore(); }
  louse(540, 540, .9, t, pop(t, T.fil - .3, .45)); tag('fillossera', 540, 380, pop(t, T.fil - .2, .45), true, 36); tag('rischiò di sparire', 540, 920, pop(t, T.spa2 - .2, .45) * (1 - .7 * io(seg(t, T.sal - .3, T.sal))), false, 34);
  c.fillStyle = '#a88a5a'; c.fillRect(80, 1260, 920, 26); for (let i = 0; i < 5; i++) vineRow(160 + i * 190, 1260, .9, pop(t, T.sal - .2 + i * .08, .4), false);
  tag('salvato e ripiantato', 540, 1380, pop(t, T.rip - .2, .45), true, 36); }
function shDo(t) { bgPaper(t, .12); calendarPage(300, 450, .5, pop(t, S.do + .05, .45), '1980', ''); stamp('DO', 760, 460, pop(t, T.den - .2, .4), -.1);
  grapes(320, 900, 1.05 * Math.min(1.05, pop(t, T.p85 - .6, .45)), VERD, -.04, 5); pie(760, 900, 170, .85 * io(seg(t, T.p85 - .5, T.p85 + .05)), pop(t, T.p85 - .7, .45), '#a8b048');
  tag('Verdejo: più dell’85% delle vigne', 540, 1160, pop(t, T.p85 - .05, .45), true, 34); }
function shSoils(t) { bgPaper(t, .12); const kp = pop(t, S.soils + .05, .45); if (kp > 0) { c.save(); c.globalAlpha = Math.min(1, kp); pebbles(600, 900, 760, 420, 0, t); c.restore(); }
  vineRow(600, 900, 1.2, pop(t, S.soils + .15, .45), false); scaleBar(150, 1320, 520, pop(t, T.m600 - .4, .45)); tag('600 m', 270, 1100, pop(t, T.m600 - .2, .45), true, 32); tag('800 m', 270, 640, pop(t, T.m800 - .2, .45), true, 32);
  tag('ciottoli', 600, 1380, pop(t, T.cio - .2, .45), true, 38); const kr = io(seg(t, T.fiu - .5, T.fiu + .2)); if (kr > 0) { c.save(); c.strokeStyle = K.river; c.lineWidth = 34; c.lineCap = 'round'; c.globalAlpha = kr;
    c.beginPath(); c.moveTo(1000, 520); c.bezierCurveTo(900, 700, 1040, 820, 960, 1000); c.stroke(); c.restore(); } tag('lasciati dal fiume', 840, 520, pop(t, T.fiu - .2, .45), false, 30); }
function shClimate(t) { bgPaper(t, .12); tag('continentale', 540, 380, pop(t, S.climate + .08, .45), true, 40);
  const ks = pop(t, T.est - .3, .45); if (ks > 0) { c.save(); c.translate(300, 600); const z = Math.min(ks, 1.05); c.scale(z, z); sun(0, 0, 60, t); c.restore(); } thermoM(300, 860, .8, pop(t, T.est - .2, .45), .9, '#d0302a'); tag('d’estate: caldo e secco', 300, 1090, pop(t, T.est, .45), false, 28);
  const kw = pop(t, T.inv - .3, .45); if (kw > 0) snowflake(780, 600, 46, Math.min(1, kw), '#9ac0e0'); thermoM(780, 860, .8, pop(t, T.inv - .2, .45), .15, '#6aa8e0'); tag('d’inverno: freddo', 780, 1090, pop(t, T.inv, .45), false, 28);
  const kh = pop(t, T.h26 - .3, .45); if (kh > 0) { c.save(); c.translate(540, 1280); const z = Math.min(kh, 1.05); c.scale(z, z); txt('≈ 2.600 ore di sole', 0, 0, 72, { serif: true, w: 800, col: '#b8862b' }); c.restore(); } }
function shPay(t) { nightPebbles(t); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(820, 1250, .8, WHITE[0], WHITE[1], .5, t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.fair - .05, shFair, 0, 0], [S.saved - .05, shSaved, 0, 1], [S.do - .05, shDo, 0, 1], [S.soils - .05, shSoils, 0, 1], [S.climate - .05, shClimate, 0, 1],
  [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
