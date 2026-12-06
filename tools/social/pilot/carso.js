/* Reel "Carso: wine between stone and wind" (Dec 2026) — uses kit.js, uses art.js. The Carso, a windswept limestone plateau above Trieste, on
   the border with Slovenia: the Carso DOC was approved in 1985 and is tiny, 57 ha of registered vines; bare rock everywhere, more than a month
   to break up the stone for one hectare of vineyard; red soil gathered in the dolines and carried to the vineyards; the spring bora can break the
   tender shoots; the grapes are Vitovska and Malvasia (Istriana) for whites, Terrano for reds; some cellars are carved into the rock, down to
   25 m (Decanter: Carso-Kras, the windswept plateau; Dec 2026). Maps from Natural Earth (public domain); the plateau outline is drawn by hand
   (approximate); no emblems, no flags, no coats of arms, no producer names. */
'use strict';
kitScenes(['hook', 'doc', 'rock', 'doline', 'bora', 'grapes', 'cellars', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-with-glasses-and-pencil-on-wine-books.webp'], ['map', 'tools/social/pilot/carsomap.js']]);
let CS = null; KIT.after = () => { CS = mapP(window.CARSOMAP); };
const T = {
  tri: wordT(LI('hook'), 'trieste', .1), slo: wordT(LI('hook'), 'slovenia', .35), alt: wordT(LI('hook'), 'altopiano', .55), ven: wordT(LI('hook'), 'vento', .85), car: wordT(LI('hook'), 'carso', .97),
  den: wordT(LI('doc'), 'denominazione', .1), y85: wordT(LI('doc'), '1985', .4), ha: wordT(LI('doc'), '57', .8),
  roc: wordT(LI('rock'), 'roccia', .1), mes: wordT(LI('rock'), 'mese', .7), spa: wordT(LI('rock'), 'spaccare', .85),
  ros: wordT(LI('doline'), 'rossa', .12), dol: wordT(LI('doline'), 'doline', .35), por: wordT(LI('doline'), 'porta', .8),
  pri: wordT(LI('bora'), 'primavera', .1), bor: wordT(LI('bora'), 'bora', .35), rom: wordT(LI('bora'), 'rompere', .6),
  vit: wordT(LI('grapes'), 'vitovska', .3), mal: wordT(LI('grapes'), 'malvasia', .45), ter: wordT(LI('grapes'), 'terrano', .8),
  sca: wordT(LI('cellars'), 'scavate', .4), m25: wordT(LI('cellars'), '25', .8),
  p2: wordT(LI('pay'), 'e', .45),
};
const VI = ['#e8eaa8', '#a8a848'], MA = ['#f0d890', '#c09838'], TE = ['#5a1440', '#1c0416'], RED = ['#8e1c34', '#3c0616'], WHITE = ['#f4e6a2', '#d8c060'], RED_SOIL = '#a8452e';
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function karst(t, dark) {   // the plateau: grey stony ground, white rocks breaking through, low scrub
  const g = c.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, dark ? '#0d1322' : '#cfdbe4'); g.addColorStop(1, dark ? '#22304a' : '#eef0ea'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = dark ? '#1a1c1a' : '#9a9a8a'; c.fillRect(0, 880, W, H - 880); for (let i = 0; i < 46; i++) { const x = rnd(i + 3) * W, y = 900 + rnd(i + 7) * 900, r = 20 + rnd(i) * 40; c.fillStyle = dark ? '#262826' : (i % 2 ? '#e8e6dc' : '#d4d2c6');
    c.beginPath(); c.moveTo(x - r, y + r * .3); c.lineTo(x - r * .5, y - r * .5); c.lineTo(x + r * .6, y - r * .4); c.lineTo(x + r, y + r * .3); c.closePath(); c.fill(); }
  if (!dark) for (let i = 0; i < 14; i++) { c.fillStyle = '#6a7a4a'; c.beginPath(); c.ellipse(rnd(i + 40) * W, 900 + rnd(i + 50) * 120, 40, 18, 0, Math.PI, 0); c.fill(); } }
function crack(x, y, k) { if (k <= 0) return; c.save(); c.strokeStyle = '#3a3a34'; c.lineWidth = 6; c.lineCap = 'round'; const n = Math.ceil(6 * Math.min(1, k)); for (let i = 0; i < n; i++) { const an = i / 6 * 6.28 + .3; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(an) * 70, y + Math.sin(an) * 50); c.lineTo(x + Math.cos(an + .3) * 120, y + Math.sin(an + .3) * 80); c.stroke(); } c.restore(); }
function boulder(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 20; c.shadowOffsetY = 8; c.fillStyle = '#e4e2d6';
  c.beginPath(); c.moveTo(-160, 60); c.lineTo(-120, -70); c.lineTo(-20, -110); c.lineTo(110, -80); c.lineTo(170, 40); c.lineTo(60, 80); c.closePath(); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = 'rgba(150,146,130,.45)'; c.beginPath(); c.moveTo(-20, -110); c.lineTo(110, -80); c.lineTo(170, 40); c.lineTo(60, 80); c.closePath(); c.fill(); c.restore(); }
function dolineSection(x, y, k, kr) {   // a section of the ground: limestone with a bowl-shaped doline full of red soil
  c.save(); c.fillStyle = '#d8d4c4'; rr(x - 440, y - 40, 880, 420, 30); c.fill(); c.save(); rr(x - 440, y - 40, 880, 420, 30); c.clip(); c.strokeStyle = 'rgba(150,146,130,.5)'; c.lineWidth = 4; for (let i = 0; i < 8; i++) { c.beginPath(); c.moveTo(x - 440, y + i * 50); c.lineTo(x + 440, y + i * 50 + 10); c.stroke(); }
  c.fillStyle = '#7a8a5a'; c.fillRect(x - 440, y - 40, 880, 26); const d = Math.min(1, k); c.fillStyle = RED_SOIL; c.beginPath(); c.moveTo(x - 260 * d, y - 14); c.quadraticCurveTo(x, y + 300 * d, x + 260 * d, y - 14); c.closePath(); c.fill(); c.restore(); c.restore(); }
function barrow(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#6a6a72'; c.beginPath(); c.moveTo(-90, -60); c.lineTo(80, -60); c.lineTo(50, 10); c.lineTo(-60, 10); c.closePath(); c.fill();
  c.fillStyle = RED_SOIL; c.beginPath(); c.ellipse(-5, -64, 80, 22, 0, Math.PI, 0); c.fill(); c.strokeStyle = '#4a3a2a'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(80, -50); c.lineTo(170, -20); c.moveTo(60, 10); c.lineTo(40, 60); c.stroke();
  c.fillStyle = '#2a2a2a'; c.beginPath(); c.arc(-70, 30, 30, 0, 7); c.fill(); c.restore(); }
function boraWind(t, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.lineCap = 'round'; for (let i = 0; i < 6; i++) { const x0 = 1100 - i * 40, y0 = 300 + i * 110, l = 760 * Math.min(1, k), dx = -l * .85, dy = l * .45;
  c.beginPath(); for (let s = 0; s <= 1; s += .04) { const w = 12 * Math.sin(s * 10 - t * 9 + i); const x = x0 + dx * s + w * .45, y = y0 + dy * s + w * .85; s ? c.lineTo(x, y) : c.moveTo(x, y); }
  c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 16; c.stroke(); c.strokeStyle = '#4a7aa6'; c.lineWidth = 8; c.stroke(); } c.restore(); }
function shoot(x, y, s, k, bend, broken) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = '#6a4a2a'; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -80); c.stroke();
  c.strokeStyle = '#6a9a3a'; c.lineWidth = 8; c.beginPath(); c.moveTo(0, -80); c.quadraticCurveTo(-60 * bend, -150, -120 * bend - (broken ? 20 : 0), broken ? -90 : -210); c.stroke(); vineLeaf(-120 * bend - (broken ? 20 : 0), broken ? -90 : -220, .4, 0, -1 - bend); c.restore(); }
function cellarSection(t, k, kd) { const g = c.createLinearGradient(0, 0, 0, 500); g.addColorStop(0, '#cfdbe4'); g.addColorStop(1, '#eef0ea'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.fillStyle = '#7a8a5a'; c.fillRect(0, 470, W, 30);
  for (let i = 0; i < 6; i++) { c.strokeStyle = '#4f6e2e'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(120 + i * 160, 470); c.lineTo(120 + i * 160, 420); c.stroke(); vineLeaf(120 + i * 160, 410, .2, 0, i * .5 - 1); }
  const r = c.createLinearGradient(0, 500, 0, H); r.addColorStop(0, '#d8d4c4'); r.addColorStop(1, '#b8b4a2'); c.fillStyle = r; c.fillRect(0, 500, W, H - 500); c.strokeStyle = 'rgba(150,146,130,.5)'; c.lineWidth = 4; for (let i = 0; i < 20; i++) { c.beginPath(); c.moveTo(0, 540 + i * 64); c.lineTo(W, 550 + i * 64); c.stroke(); }
  if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = '#3a2a1e'; c.beginPath(); c.moveTo(380, 1420); c.lineTo(380, 1250); c.quadraticCurveTo(620, 1130, 860, 1250); c.lineTo(860, 1420); c.closePath(); c.fill(); for (let i = 0; i < 3; i++) barrelS(480 + i * 140, 1370, .42, 1); c.restore(); }
  if (kd > 0) { c.save(); c.strokeStyle = K.wine; c.lineWidth = 8; const yb = lerp(500, 1300, Math.min(1, kd)); c.beginPath(); c.moveTo(200, 500); c.lineTo(200, yb); c.stroke(); c.fillStyle = K.wine; c.beginPath(); c.moveTo(200, yb + 24); c.lineTo(182, yb - 6); c.lineTo(218, yb - 6); c.closePath(); c.fill(); c.restore(); } }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!CS) return; const M = CS.it, [kx, ky] = M.pt.carso, [cx, cy, s] = camEase([[0, 380, 330, 2.2], [T.tri - .2, kx - 10, ky + 20, 8]], t), kc = io(seg(t, T.car - .4, T.car + .3));
  drawMap(M, s, cx, cy, [['land', K.land2, '#8a6a3a', 2], ['ITA', '#f2dca8', '#7a5320', 3], ['SVN', K.land2, '#8a6a3a', 2.5], ['carso', `rgba(140,42,79,${.12 + .55 * kc})`, `rgba(94,18,48,${.3 + .6 * kc})`, 3]]);
  let [x, y] = mapAt(M, 'trieste', s, cx, cy); disc(x, y, 16 * pop(t, T.tri - .2, .45), { bg: K.wine, ring: K.goldL }); tag('Trieste', x - 90, y + 80, pop(t, T.tri - .1, .45), true, 34);
  [x, y] = mapAt(M, 'svn', s, cx, cy); tag('Slovenia', Math.min(x - 120, 900), Math.max(y, 640), pop(t, T.slo - .2, .45), false, 34); boraWind(t, io(seg(t, T.ven - .4, T.ven + .5)) * .9);
  [x, y] = mapAt(M, 'carso', s, cx, cy); tag('Carso', x + 20, y - 160, pop(t, T.car - .35, .45), true, 48); vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); }
function shDoc(t) { sea(false); if (!CS) return; const M = CS.ts, s = 1.1, cx = 470, cy = 420; drawMap(M, s, cx, cy, [['HRV', K.land2, '#8a6a3a', 2], ['SVN', K.land2, '#8a6a3a', 2], ['ITA', K.land, '#7a5320', 3], ['carso', 'rgba(140,42,79,.5)', 'rgba(94,18,48,.9)', 3]]);
  let [x, y] = mapAt(M, 'carso', s, cx, cy); tag('denominazione Carso', x, y - 40, pop(t, S.doc + .08, .45), true, 34); calendarPage(860, 560, .4, pop(t, T.y85 - .35, .45), '1985', '');
  const kn = pop(t, T.ha - .35, .45); if (kn > 0) { c.save(); c.fillStyle = `rgba(246,236,212,${.9 * Math.min(1, kn)})`; rr(160, 1180, 760, 230, 40); c.fill(); c.restore(); c.save(); c.translate(540, 1280); const z = Math.min(kn, 1.05); c.scale(z, z); txt('57 ettari', 0, 0, 96, { serif: true, w: 800, col: K.wine }); c.restore(); }
  tag('piccolissima', 540, 1380, pop(t, T.ha + .1, .45), false, 30); vignette(); }
function shRock(t) { karst(t, false); boulder(540, 1130, 1.6, pop(t, S.rock + .05, .45)); crack(540, 1090, io(seg(t, T.spa - .4, T.spa + .4))); tag('la roccia affiora ovunque', 540, 420, pop(t, T.roc - .2, .45), true, 34);
  calendarPage(820, 620, .42, pop(t, T.mes - .35, .45), '> 1', 'mese'); tag('per un ettaro di vigna', 540, 1380, pop(t, T.mes - .1, .45), false, 30); }
function shDoline(t) { bgPaper(t, .12); dolineSection(540, 760, io(seg(t, S.doline + .05, T.dol)), 1); tag('terra rossa', 540, 980, pop(t, T.ros - .2, .45), true, 36); tag('dolina', 540, 640, pop(t, T.dol - .2, .45), false, 32);
  barrow(lerp(300, 760, io(seg(t, T.por - .6, T.por + .8))), 1360, .9, pop(t, T.por - .7, .45)); tag('nelle vigne', 820, 1450, pop(t, T.por, .45), false, 30); }
function shBora(t) { karst(t, false); const kb = io(seg(t, T.bor - .4, T.bor + .5)); boraWind(t, kb); for (let i = 0; i < 3; i++) shoot(260 + i * 270, 1180, 1.1, pop(t, S.bora + .05 + i * .08, .4), .3 + kb * .9, i === 1 && t > T.rom);
  tag('bora', 760, 300, pop(t, T.bor - .2, .45), true, 44); tag('in primavera', 300, 420, pop(t, T.pri - .2, .45), false, 32); tag('tralci appena nati', 540, 1390, pop(t, T.rom - .2, .45), true, 30); }
function shGrapes(t) { bgPaper(t, .12); tag('bianchi', 380, 420, pop(t, T.vit - .4, .45), false, 30); grapes(240, 780, .9 * Math.min(1.05, pop(t, S.grapes + .1, .45)), VI, -.04, 2); tag('Vitovska', 240, 990, pop(t, T.vit - .2, .45), true, 34);
  grapes(520, 780, .9 * Math.min(1.05, pop(t, T.mal - .4, .45)), MA, .03, 3); tag('Malvasia', 520, 990, pop(t, T.mal - .2, .45), true, 34);
  tag('rosso', 830, 420, pop(t, T.ter - .5, .45), false, 30); grapes(830, 780, .95 * Math.min(1.05, pop(t, T.ter - .4, .45)), TE, .04, 4); tag('Terrano', 830, 990, pop(t, T.ter - .2, .45), true, 34); }
function shCellars(t) { cellarSection(t, pop(t, S.cellars + .05, .45), io(seg(t, T.m25 - .6, T.m25 + .3))); tag('cantine scavate nella roccia', 620, 640, pop(t, T.sca - .2, .45), true, 32); tag('fino a 25 m', 330, 1200, pop(t, T.m25 - .2, .45), true, 36); }
function shPay(t) { karst(t, true); c.save(); c.globalAlpha = .9; moon(820, 300, 46); c.restore(); for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 70) * W, 100 + rnd(i + 90) * 420, 2.5, 0, 7); c.fill(); }
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(690, 1260, .7, WHITE[0], WHITE[1], .5, t); glass(850, 1250, .7, RED[0], RED[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.doc - .05, shDoc, 0, 0], [S.rock - .05, shRock, 0, 0], [S.doline - .05, shDoline, 0, 1], [S.bora - .05, shBora, 0, 0], [S.grapes - .05, shGrapes, 0, 1],
  [S.cellars - .05, shCellars, 0, 0], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
