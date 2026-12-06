/* Reel "Lake Neusiedl: the shallow lake of sweet wines" (Dec 2026) — uses kit.js, uses art.js. Lake Neusiedl, a steppe lake on the
   Austria-Hungary border: 315 km², no more than 1.8 m deep; shared with Hungary, UNESCO cultural landscape since 2001; Pannonian climate,
   hot dry summers and mild autumns; autumn mists favour noble rot; Ruster Ausbruch, Austria's first DAC only for sweet wine (2020);
   Zweigelt, the red of the area (Wine with Seth "Neusiedlersee DAC", Dec 2026). Map from Natural Earth (public domain); everything else is
   drawn (no emblems, no UNESCO logo, no producer names). */
'use strict';
kitScenes(['hook', 'size', 'border', 'climate', 'mist', 'sweet', 'zweigelt', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-daydreaming-on-wine-barrel.webp'], ['map', 'tools/social/pilot/neusiedlmap.js']]);
let NL = null; KIT.after = () => { NL = mapP(window.NEUSIEDLMAP); };
const T = {
  aus: wordT(LI('hook'), 'austria', .1), ung: wordT(LI('hook'), 'ungheria', .25), lag: wordT(LI('hook'), 'lago', .45), vig: wordT(LI('hook'), 'vigne', .75), neu: wordT(LI('hook'), 'neusiedl', .95),
  m300: wordT(LI('size'), '300', .25), pro: wordT(LI('size'), 'profondo', .7), ott: wordT(LI('size'), 'ottanta', .95),
  ung2: wordT(LI('border'), 'ungheria', .3), y01: wordT(LI('border'), '2001', .5), une: wordT(LI('border'), 'dellunesco', .95),
  pan: wordT(LI('climate'), 'pannonico', .2), cal: wordT(LI('climate'), 'caldo', .45), mit: wordT(LI('climate'), 'mite', .95),
  aut: wordT(LI('mist'), 'autunno', .1), neb: wordT(LI('mist'), 'nebbie', .45), muf: wordT(LI('mist'), 'muffa', .85),
  rus: wordT(LI('sweet'), 'ruster', .3), pri: wordT(LI('sweet'), 'prima', .55), dol: wordT(LI('sweet'), 'dolci', .95),
  ros: wordT(LI('zweigelt'), 'rosso', .3), zw: wordT(LI('zweigelt'), 'zweigelt', .95),
  p2: wordT(LI('pay'), 'nebbia', .9),
};
const ZW = ['#5a2a4a', '#20081c'], RED = ['#9a2a40', '#4a0a1c'], GOLD = ['#f2c860', '#c88a20'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
function lakeMap(M, s, cx, cy, kh) { drawMap(M, s, cx, cy, [['HUN', K.land2, '#8a6a3a', 2], ['AUT', K.land, '#8a6a3a', 2.5], ['AUT/Burgenland', 'rgba(184,134,43,.15)', 'rgba(122,83,32,.4)', 2]]);
  const P = M.P['lake:Neusiedlersee']; if (P) { c.save(); cam(cx, cy, s); c.fillStyle = '#8fbcd4'; c.fill(P); c.strokeStyle = '#3a6a9a'; c.lineWidth = 2 / s; c.stroke(P);
    if (kh > 0) { const hu = M.P.HUN; if (hu) { c.save(); c.clip(P); c.fillStyle = `rgba(94,18,48,${.35 * kh})`; c.fill(hu); c.restore(); } } c.restore(); } }
function shallowLake(t, k) {   // the lake in section: very wide, very shallow; a depth pole
  const g = c.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, '#d6e4ea'); g.addColorStop(1, '#f2ead8'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.fillStyle = '#c8b48a'; c.fillRect(-20, 960, W + 40, H - 960);
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = '#7fb0cc'; c.beginPath(); c.moveTo(40, 900); c.lineTo(1040, 900); c.quadraticCurveTo(1000, 960, 960, 960); c.lineTo(120, 960); c.quadraticCurveTo(80, 960, 40, 900); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 4; for (let i = 0; i < 5; i++) { const x0 = ((t * 50 + i * 230) % 1100) - 50; c.beginPath(); c.moveTo(x0, 912); c.lineTo(x0 + 70, 912); c.stroke(); } c.restore(); }
function depthPole(x, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = K.foam; rr(x - 14, 820, 28, 150, 8); c.fill(); c.fillStyle = '#b3262e'; for (let i = 0; i < 3; i++) c.fillRect(x - 14, 840 + i * 40, 28, 16); c.restore();
  arrowLine(x + 60, 900, x + 60, 962, k, K.wine, 6); }
function reeds(x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = '#8a8a4a'; c.lineWidth = 4; c.lineCap = 'round'; for (let i = 0; i < 9; i++) { const a = Math.sin(t * 1.5 + i) * .06; c.save(); c.rotate(a); c.beginPath(); c.moveTo(i * 10 - 40, 0); c.lineTo(i * 10 - 40, -90 - (i % 3) * 20); c.stroke();
  c.fillStyle = '#7a5a3a'; c.beginPath(); c.ellipse(i * 10 - 40, -100 - (i % 3) * 20, 4, 14, 0, 0, 7); c.fill(); c.restore(); } c.restore(); }
function rotBunch(x, y, s, k, rot) { if (k <= 0) return; grapes(x, y, s * Math.min(1.05, k), ['#e2c25a', '#a07a28'], .04, 9); if (rot <= 0) return; c.save(); c.globalAlpha = Math.min(1, rot); for (let i = 0; i < 40; i++) { c.fillStyle = 'rgba(200,200,190,.75)';
  c.beginPath(); c.arc(x + (rnd(i) - .5) * 160 * s, y - 40 * s + rnd(i + 3) * 200 * s, (4 + rnd(i + 5) * 5) * s, 0, 7); c.fill(); } c.restore(); }
function halfBottle(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(20,10,5,.4)'; c.shadowBlur = 22; c.shadowOffsetY = 8;
  c.fillStyle = 'rgba(210,150,40,.95)'; c.beginPath(); c.moveTo(-12, -420); c.lineTo(12, -420); c.lineTo(13, -300); c.bezierCurveTo(16, -250, 46, -220, 48, -170); c.lineTo(48, -16); c.quadraticCurveTo(48, 0, 30, 0); c.lineTo(-30, 0); c.quadraticCurveTo(-48, 0, -48, -16); c.lineTo(-48, -170); c.bezierCurveTo(-46, -220, -16, -250, -13, -300); c.closePath(); c.fill();
  c.shadowColor = 'transparent'; c.fillStyle = '#6a3a1a'; rr(-15, -438, 30, 40, 5); c.fill(); c.fillStyle = K.foam; rr(-40, -150, 80, 90, 6); c.fill(); c.strokeStyle = K.gold; c.lineWidth = 3; rr(-35, -145, 70, 80, 5); c.stroke(); c.restore(); }
function popGlass(x, y, s, k, cols, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); glass(0, 0, s, cols[0], cols[1], .5, t); c.restore(); }
function nightLake(t) { const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, '#121a2a'); g.addColorStop(1, '#262c40'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#1a2638'; c.fillRect(-20, 900, W + 40, 200); c.fillStyle = '#181e2c'; c.fillRect(-20, 1100, W + 40, H - 1100); c.strokeStyle = 'rgba(150,170,110,.3)'; c.lineWidth = 7; c.lineCap = 'round'; c.setLineDash([2, 16]);
  for (let i = 0; i < 8; i++) { c.beginPath(); c.moveTo(-20, 1130 + i * 50); c.lineTo(1100, 1120 + i * 52); c.stroke(); } c.setLineDash([]); fogBands(t, 880, 1120, .55); reeds(120, 1110, .9, t); reeds(960, 1110, .8, t + 1); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!NL) return; const M = NL.nl, [cx, cy, s] = camEase([[0, 500, 420, .95], [T.lag - .2, 480, 360, 1.35]], t); lakeMap(M, s, cx, cy, 0);
  let [x, y] = atMap(220, 250, s, cx, cy); tag('Austria', x, y, pop(t, T.aus - .2, .45), true, 34); [x, y] = atMap(760, 620, s, cx, cy); tag('Ungheria', x, y, pop(t, T.ung - .2, .45), false, 34);
  [x, y] = mapAt(M, 'illmitz', s, cx, cy); tag('lago di Neusiedl', x + 120, y - 120, pop(t, T.neu - .3, .45), true, 36); vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 90); }
function shSize(t) { shallowLake(t, pop(t, S.size + .05, .5)); depthPole(700, pop(t, T.pro - .4, .45)); reeds(120, 960, 1, t); reeds(980, 960, .9, t + 2);
  const ka = pop(t, T.m300 - .3, .45); if (ka > 0) { c.save(); c.globalAlpha = Math.min(1, ka); c.fillStyle = 'rgba(255,250,240,.9)'; rr(250, 470, 580, 140, 70); c.fill(); txt('> 300 km²', 540, 565, 76, { serif: true, w: 800, col: K.wine }); c.restore(); }
  tag('max 1,8 m', 700, 1080, pop(t, T.ott - .5, .45), true, 40); fadeB(1380, 1500); tag(TX.size, 540, 1460, pop(t, T.ott, .45), true, 28); }
function shBorder(t) { sea(false); if (!NL) return; const M = NL.nl, cx = 470, cy = 380, s = 1.4; lakeMap(M, s, cx, cy, io(seg(t, T.ung2 - .5, T.ung2 + .4)));
  let [x, y] = atMap(560, 640, s, cx, cy); tag('Ungheria', x + 120, y, pop(t, T.ung2 - .3, .45), true, 34); [x, y] = atMap(260, 260, s, cx, cy); tag('Austria', x, y, pop(t, S.border + .1, .45), false, 32);
  const ku = pop(t, T.y01 - .3, .45); if (ku > 0) { c.save(); c.translate(820, 360); const z = Math.min(ku, 1.05); c.scale(z, z); disc(0, 0, 110); txt('2001', 0, -2, 54, { serif: true, w: 800, col: K.wine }); txt('UNESCO', 0, 46, 24, { w: 800, col: K.bronze }); c.restore(); }
  tag(TX.border, 540, 1470, pop(t, T.une - .2, .45), true, 28); vignette(); }
function shClimate(t) { bgPaper(t, .12); const g = c.createLinearGradient(0, 0, W, 0); g.addColorStop(0, 'rgba(246,210,140,.55)'); g.addColorStop(.5, 'rgba(246,210,140,.55)'); g.addColorStop(.5, 'rgba(226,170,110,.35)'); g.addColorStop(1, 'rgba(226,170,110,.35)'); c.fillStyle = g; c.fillRect(0, 300, W, 1100);
  sun(270, 600, 90, t); thermoM(270, 1000, .75, pop(t, S.climate + .05, .45), .85, '#d0302a'); const ka = pop(t, T.mit - .6, .45); if (ka > 0) { c.save(); c.globalAlpha = Math.min(1, ka);
    for (let i = 0; i < 6; i++) vineLeaf(700 + (i % 3) * 110, 540 + Math.floor(i / 3) * 140 + Math.sin(t + i) * 10, .35, .8, i); c.restore(); thermoM(810, 1000, .75, ka, .55, '#e08a3a'); }
  tag('estate calda e secca', 270, 1240, pop(t, T.cal - .2, .45), true, 30); tag('autunno mite', 810, 1240, pop(t, T.mit - .3, .45), true, 30); tag('clima pannonico', 540, 400, pop(t, T.pan - .2, .45), false, 36); }
function shMist(t) { nightLakeDay(t); rotBunch(540, 760, 1.25, pop(t, S.mist + .1, .45), io(seg(t, T.muf - .6, T.muf + .3))); tag('nebbie d’autunno', 540, 1180, pop(t, T.neb - .2, .45), true, 34); tag('muffa nobile', 540, 1290, pop(t, T.muf - .2, .45), true, 36); }
function nightLakeDay(t) { const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, '#dfe6ea'); g.addColorStop(1, '#eee8da'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.fillStyle = '#9cc0d4'; c.fillRect(-20, 980, W + 40, 160); c.fillStyle = '#c8b48a'; c.fillRect(-20, 1140, W + 40, H - 1140);
  reeds(120, 1140, .9, t); reeds(960, 1140, .8, t + 1); fogBands(t, 900, 1200, .9); fogBands(t + 3, 500, 900, .5); }
function shSweet(t) { bgPaper(t, .12); halfBottle(360, 1100, 1.25, pop(t, S.sweet + .05, .45)); popGlass(760, 900, .85, pop(t, S.sweet + .3, .45), GOLD, t);
  tag('Ruster Ausbruch', 540, 1220, pop(t, T.rus - .2, .45), true, 40); tag('prima DAC solo per vini dolci', 540, 1340, pop(t, T.pri, .45), false, 30); }
function shZweigelt(t) { bgPaper(t, .12); grapes(340, 840, 1.15 * Math.min(1.05, pop(t, S.zweigelt + .05, .45)), ZW, .04, 6); popGlass(780, 880, .9, pop(t, T.ros - .1, .45), RED, t); tag('Zweigelt', 340, 1090, pop(t, T.zw - .4, .45), true, 44); }
function shPay(t) { nightLake(t); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(760, 1240, .8, GOLD[0], GOLD[1], .5, t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.size - .05, shSize, 0, 1], [S.border - .05, shBorder, 0, 0], [S.climate - .05, shClimate, 0, 1], [S.mist - .05, shMist, 0, 1], [S.sweet - .05, shSweet, 0, 1],
  [S.zweigelt - .05, shZweigelt, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
