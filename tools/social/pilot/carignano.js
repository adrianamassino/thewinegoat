/* Reel "Carignano del Sulcis: the red that grows on sand" (Dec 2026) — uses kit.js, uses art.js. Carignano del Sulcis DOC (June 1977),
   south-west Sardinia, including the islands of Sant'Antioco and San Pietro; at least 85% Carignano; Superiore only from bush-trained
   (alberello) vines; sandy coastal soils where phylloxera cannot survive, so many vines were never grafted and some are over 100 years old
   (production rules via Wine with Seth and Italian Wine Central, Dec 2026). Map from Natural Earth (public domain); everything else is
   drawn (no emblems, no producer names). */
'use strict';
kitScenes(['hook', 'where', 'sand', 'franco', 'alberello', 'superiore', 'grape', 'doc', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-straw-hat-carrying-grape-basket.webp'], ['map', 'tools/social/pilot/carignanomap.js']]);
let CS = null; KIT.after = () => { CS = mapP(window.CARIGNANOMAP); };
const T = {
  sar: wordT(LI('hook'), 'sardegna', .2), sab: wordT(LI('hook'), 'sabbia', .6), car: wordT(LI('hook'), 'carignano', .85),
  iso: wordT(LI('where'), 'isole', .45), ant: wordT(LI('where'), 'santantioco', .7), pie: wordT(LI('where'), 'pietro', .95),
  sbb: wordT(LI('sand'), 'sabbiosi', .3), fil: wordT(LI('sand'), 'fillossera', .6), sop: wordT(LI('sand'), 'sopravvivere', .95),
  inn: wordT(LI('franco'), 'innestate', .4), cen: wordT(LI('franco'), 'cento', .85),
  alb: wordT(LI('alberello'), 'alberello', .4), bas: wordT(LI('alberello'), 'basse', .6), ces: wordT(LI('alberello'), 'cespugli', .95),
  sup: wordT(LI('superiore'), 'superiore', .2), al2: wordT(LI('superiore'), 'alberello', .95),
  c85: wordT(LI('grape'), 'l85', .9),
  y77: wordT(LI('doc'), '1977', .8),
  p2: wordT(LI('pay'), 'sabbia', .9),
};
const CAR = ['#5c3c6e', '#22102a'];
/* ---------- drawings ---------- */
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
function bushVine(x, y, s, k, fruit) {   // an old bush vine (alberello): a short gnarled trunk opening into a cup of arms
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = '#5a3e24'; c.lineCap = 'round'; c.lineJoin = 'round';
  c.lineWidth = 28; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-14, -40, 14, -70, 0, -110); c.stroke(); c.strokeStyle = '#4a321c'; c.lineWidth = 4; c.beginPath(); c.moveTo(-6, -12); c.bezierCurveTo(-14, -44, 8, -70, -4, -100); c.stroke();
  c.strokeStyle = '#5a3e24'; c.lineWidth = 15; [[-95, -170], [-40, -205], [42, -208], [98, -168]].forEach(([ax, ay], i) => { c.beginPath(); c.moveTo(0, -104); c.quadraticCurveTo(ax * .45, -128 - i * 3, ax, ay); c.stroke(); });
  [[-118, -200, -.6], [-64, -244, -.3], [0, -256, 0], [64, -248, .3], [120, -202, .6], [-30, -212, -.2], [36, -216, .2]].forEach(([lx, ly, r]) => vineLeaf(lx, ly, .42, 0, r));
  if (fruit > 0) { const f = Math.min(1.05, fruit); grapes(-58, -150, .34 * f, CAR, .1, 1); grapes(58, -148, .32 * f, CAR, -.1, 3); } c.restore(); }
function sandGround(y0, dark) {   // sand with soft ripples and grains
  const g = c.createLinearGradient(0, y0, 0, H); g.addColorStop(0, dark ? '#3a3020' : '#ecd8a8'); g.addColorStop(1, dark ? '#241c12' : '#d6b678'); c.fillStyle = g; c.fillRect(0, y0, W, H - y0);
  c.strokeStyle = dark ? 'rgba(255,240,200,.06)' : 'rgba(150,110,50,.22)'; c.lineWidth = 4; c.lineCap = 'round';
  for (let i = 0; i < 12; i++) { const y = y0 + 40 + i * (H - y0) / 12; c.beginPath(); for (let x = -20; x <= W + 20; x += 30) c.lineTo(x, y + 10 * Math.sin(x / 90 + i * 1.7)); c.stroke(); }
  c.fillStyle = dark ? 'rgba(255,240,200,.08)' : 'rgba(150,110,50,.3)'; for (let i = 0; i < 140; i++) { c.beginPath(); c.arc(rnd(i) * W, y0 + rnd(i + 50) * (H - y0), 2 + rnd(i + 9) * 2, 0, 7); c.fill(); } }
function seaBand(y0, y1, t, dark) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, dark ? '#1a2a3a' : '#7ab8c8'); g.addColorStop(1, dark ? '#23384a' : '#a8d4dc'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0);
  c.strokeStyle = dark ? 'rgba(255,255,255,.08)' : 'rgba(255,255,255,.55)'; c.lineWidth = 4; for (let i = 0; i < 4; i++) { const y = y0 + 24 + i * (y1 - y0) / 4, d = (t * 30 + i * 70) % 160; c.beginPath(); for (let x = -160 + d; x < W; x += 160) { c.moveTo(x, y); c.quadraticCurveTo(x + 30, y - 8, x + 60, y); } c.stroke(); } }
function skyBg(dark) { const g = c.createLinearGradient(0, 0, 0, 800); g.addColorStop(0, dark ? '#10182a' : '#cfe2ec'); g.addColorStop(1, dark ? '#24304a' : '#f2ead2'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function graftStem(x, y, s, k) {   // a grafted vine: the variety (top) joined onto a rootstock (bottom), with the tie at the joint
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.lineCap = 'round';
  c.strokeStyle = '#7a5a34'; c.lineWidth = 34; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 170); c.stroke(); c.strokeStyle = '#5a3e24'; c.beginPath(); c.moveTo(0, -10); c.lineTo(0, -200); c.stroke();
  c.strokeStyle = '#c9a04a'; c.lineWidth = 12; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-22, -24 + i * 16); c.lineTo(22, -14 + i * 16); c.stroke(); }
  vineLeaf(-40, -220, .4, 0, -.4); vineLeaf(40, -228, .4, 0, .4); roots(0, 170, .5, 1); c.restore(); }
function meterH(x, y, w, v, k, col, ticks) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x, y - 34, w, 68, 34); c.fill(); c.fillStyle = col; rr(x, y - 34, Math.max(68, w * v), 68, 34); c.fill();
  if (ticks) ticks.forEach(([u, s]) => { c.fillStyle = K.bronze; c.fillRect(x + w * u - 2, y + 38, 4, 16); txt(s, x + w * u, y + 78, 30, { w: 800, col: K.bronze }); }); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { skyBg(false); seaBand(640, 820, t, false); sandGround(800, false);
  [[200, 1000, .55], [540, 980, .5], [880, 1010, .55], [270, 1520, 1.1], [810, 1540, 1.15]].forEach(([x, y, s], i) => bushVine(x, y, s, pop(t, S.hook + .05 + i * .12, .45), pop(t, T.car - .6 + i * .08, .45)));
  tag('Sardegna sud-occidentale', 540, 600, pop(t, T.sar - .2, .45), true, 34); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 92); }
function shWhere(t) { sea(false); if (!CS) return; const M = CS.cs, [cx, cy, s] = camEase([[0, 520, 860, .55], [T.iso - .5, 330, 1400, 1.5]], t), kp = io(seg(t, S.where + .2, T.iso));
  drawMap(M, s, cx, cy, [['ITA', K.land, '#8a6a3a', 2.5], ['ITA/Carbonia-Iglesias', `rgba(184,134,43,${.1 + .35 * kp})`, `rgba(122,83,32,${.3 + .5 * kp})`, 3], ['ITA/Cagliari', null, 'rgba(138,106,58,.45)', 1.5], ['ITA/Medio Campidano', null, 'rgba(138,106,58,.45)', 1.5]]);
  let [x, y] = mapAt(M, 'santantioco', s, cx, cy); disc(x, y, 12 * Math.min(1, pop(t, T.ant - .4, .45))); tag('Sant’Antioco', x + 40, y + 70, pop(t, T.ant - .3, .45), true, 34);
  [x, y] = mapAt(M, 'carloforte', s, cx, cy); disc(x, y, 12 * Math.min(1, pop(t, T.pie - .4, .45))); tag('San Pietro', x - 20, y - 70, pop(t, T.pie - .3, .45), true, 34);
  [x, y] = atMap(560, 600, s, cx, cy); tag('Sardegna', x, y, pop(t, S.where + .05, .45), false, 32);
  tag(TX.where, 540, 1470, pop(t, T.pie, .45), true, 26); vignette(); }
function shSand(t) { skyBg(false); sandGround(700, false); bushVine(300, 720, .95, pop(t, S.sand + .05, .45), 1); roots(300, 720, 1.25, pop(t, S.sand + .2, .45));
  tag('sabbia', 300, 1250, pop(t, T.sbb - .2, .45), false, 36); louse(770, 1010, .95, t, pop(t, T.fil - .35, .45)); crossX(770, 1010, 120, pop(t, T.sop - .45, .4));
  fadeB(1380, 1540); tag(TX.sand, 540, 1450, pop(t, T.sop - .1, .45), true, 28); }
function shFranco(t) { bgPaper(t, .12); graftStem(270, 820, 1, pop(t, S.franco + .05, .45)); crossX(270, 800, 130, pop(t, T.inn - .35, .4)); tag('innesto', 270, 1140, pop(t, T.inn - .3, .45), false, 32);
  const ks = pop(t, S.franco + .15, .45); if (ks > 0) { c.save(); c.globalAlpha = Math.min(1, ks); c.fillStyle = '#e2c890'; rr(560, 1150, 420, 70, 20); c.fill(); c.restore(); }
  bushVine(770, 1160, 1.05, pop(t, S.franco + .15, .45), 1); roots(770, 1160, .7, pop(t, S.franco + .3, .45));
  const kc = pop(t, T.cen - .35, .45); if (kc > 0) { c.save(); c.translate(860, 520); const z = Math.min(kc, 1.05); c.scale(z, z); disc(0, 0, 105); txt('100+', 0, 6, 62, { serif: true, w: 800, col: K.wine }); txt('anni', 0, 52, 28, { w: 800, col: K.bronze }); c.restore(); }
  tag(TX.franco, 540, 1450, pop(t, T.cen, .45), true, 30); }
function shAlberello(t) { skyBg(false); sandGround(940, false); [[190, 1250, .9], [540, 1270, 1.0], [890, 1250, .9]].forEach(([x, y, s], i) => bushVine(x, y, s, pop(t, S.alberello + .05 + i * .1, .45), 1));
  const kb = pop(t, T.bas - .3, .45); if (kb > 0) { c.save(); c.globalAlpha = Math.min(1, kb); c.strokeStyle = K.wine; c.lineWidth = 5; c.setLineDash([12, 10]); c.beginPath(); c.moveTo(60, 960); c.lineTo(1020, 960); c.stroke(); c.restore(); }
  fadeB(1380, 1540); tag(TX.alberello, 540, 1450, pop(t, T.ces - .3, .45), true, 30); }
function shSuperiore(t) { bgPaper(t, .12); const ks = pop(t, S.superiore + .05, .45); if (ks > 0) { c.save(); c.globalAlpha = Math.min(1, ks); c.fillStyle = '#e2c890'; rr(90, 1030, 420, 64, 20); c.fill(); c.restore(); }
  bushVine(300, 1040, 1.0, ks, 1); tag('alberello', 300, 1150, pop(t, T.al2 - .3, .45), false, 32); arrowLine(500, 820, 600, 820, io(seg(t, T.al2 - .5, T.al2 + .1)), K.gold, 9);
  const kb = pop(t, T.sup - .3, .45); bottleB(780, 900, 1.3, kb, { glass: '#2a0f16', label: '#f2e6c8', capsule: K.wine });
  if (kb > 0) { c.save(); c.translate(780, 900); const z = 1.3 * Math.min(kb, 1.05); c.scale(z, z); fitTxt('Superiore', 0, 56, 22, 108, { serif: true, w: 800, col: K.ink }); c.restore(); }
  tag(TX.superiore, 540, 1450, pop(t, T.al2, .45), true, 30); }
function shGrape(t) { bgPaper(t, .12); grapes(540, 820, 1.35 * Math.min(1.05, pop(t, S.grape + .05, .45)), CAR, Math.sin(t) * .03, 4); tag('Carignano', 540, 1060, pop(t, S.grape + .2, .45), true, 40);
  meterH(140, 1250, 800, .85 * io(seg(t, S.grape + .3, T.c85 + .2)), pop(t, S.grape + .15, .45), K.wine, [[.85, '85%']]); tag(TX.grape, 540, 1450, pop(t, T.c85, .45), true, 30); }
function shDoc(t) { bgPaper(t, .12); calendarPage(540, 760, .75, pop(t, S.doc + .05, .45), '1977', ''); stamp('DOC', 540, 1180, pop(t, T.y77 - .2, .4), -.1); tag(TX.doc, 540, 1450, pop(t, T.y77, .45), true, 32); }
function shPay(t) { skyBg(true); seaBand(640, 820, t, true); sandGround(800, true); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16);
  c.save(); c.globalAlpha = .55; bushVine(260, 1500, 1.1, 1, 1); c.restore(); glass(760, 1250, .8, '#9a2a40', '#4a0a1c', .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.where - .05, shWhere, 0, 0], [S.sand - .05, shSand, 0, 1], [S.franco - .05, shFranco, 0, 1], [S.alberello - .05, shAlberello, 0, 1], [S.superiore - .05, shSuperiore, 0, 1],
  [S.grape - .05, shGrape, 0, 1], [S.doc - .05, shDoc, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
