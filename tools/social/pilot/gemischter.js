/* Reel "Wiener Gemischter Satz: the field blend of Vienna" (Dec 2026) — uses kit.js, uses art.js. Vienna has vineyards within the city;
   its most typical wine is the Gemischter Satz ("mixed planting"): at least three white varieties grown together in the same Viennese
   vineyard, picked and pressed together; no variety above 50%, the third at least 10%; the basic wine dry, without prominent oak; DAC from
   the 2013 vintage (Wine with Seth and research notes, Dec 2026). Everything is drawn (no landmarks, no emblems, no producer names). */
'use strict';
kitScenes(['hook', 'name', 'rule1', 'rule2', 'rule3', 'dry', 'dac', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-straw-hat-carrying-grape-basket.webp']]);
const T = {
  vie: wordT(LI('hook'), 'vienna', .05), vig: wordT(LI('hook'), 'vigne', .2), cit: wordT(LI('hook'), 'città', .45), gem: wordT(LI('hook'), 'gemischter', .85),
  imp: wordT(LI('name'), 'impianto', .7), mis: wordT(LI('name'), 'misto', .95),
  ste: wordT(LI('rule1'), 'stesso', .15), tre: wordT(LI('rule1'), 'tre', .75), bia: wordT(LI('rule1'), 'bianche', .95),
  ven: wordT(LI('rule2'), 'vendemmiano', .2), pre: wordT(LI('rule2'), 'pressano', .55), ins: wordT(LI('rule2'), 'insieme', .9),
  p50: wordT(LI('rule3'), '50', .4), ter: wordT(LI('rule3'), 'terza', .6), p10: wordT(LI('rule3'), '10', .95),
  sec: wordT(LI('dry'), 'secco', .5), leg: wordT(LI('dry'), 'legno', .8),
  dac: wordT(LI('dac'), 'dac', .45), y13: wordT(LI('dac'), '2013', .9),
  p2: wordT(LI('pay'), 'vino', .9),
};
const V3 = [['#d4e48a', '#8aa23e'], ['#f0d880', '#b89430'], ['#f0d4c0', '#c09070']];   // three white grapes: green, golden, pinkish
/* ---------- drawings ---------- */
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
function vineHills(y, k, dk) {   // hills with rows of vines
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); [[y, 160, dk ? '#1c2418' : '#9fb070', 0], [y + 120, 120, dk ? '#22301e' : '#8aa25e', 2]].forEach(([yy, a, col, ph]) => {
    c.fillStyle = col; c.beginPath(); c.moveTo(-20, H); for (let x = -20; x <= W + 20; x += 20) c.lineTo(x, yy - a * (.5 + .5 * Math.sin(x / 210 + ph))); c.lineTo(W + 20, H); c.closePath(); c.fill();
    c.fillStyle = dk ? '#2e3e26' : '#5d7d38'; for (let r = 0; r < 4; r++) for (let x = 10; x < W; x += 28) { const top = yy - a * (.5 + .5 * Math.sin(x / 210 + ph)); c.beginPath(); c.arc(x + (r % 2) * 14, top + 26 + r * 26, 5, 0, 7); c.fill(); } }); c.restore(); }
function skyline(y, k, t, dk) {   // a generic city of blocks and roofs, lit windows at night
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const B = [[0, 150, 90], [90, 210, 70], [160, 120, 110], [270, 260, 60], [330, 170, 90], [420, 230, 80], [500, 140, 120], [620, 280, 54], [674, 180, 100], [774, 220, 76], [850, 130, 110], [960, 200, 80], [1040, 150, 60]];
  B.forEach(([x, h, w], i) => { c.fillStyle = dk ? '#141820' : ['#d8c8a8', '#ccb894', '#e0d0b0', '#c4b08c'][i % 4]; c.fillRect(x, y - h, w, h); c.fillStyle = dk ? '#0e1016' : '#a8582e'; c.fillRect(x - 3, y - h - 8, w + 6, 10);
    for (let r = 0; r < Math.floor(h / 36); r++) for (let j = 0; j < Math.floor(w / 30); j++) { c.fillStyle = dk ? `rgba(255,206,120,${rnd(i * 31 + r * 7 + j) > .4 ? .85 : .15})` : 'rgba(80,60,40,.35)'; c.fillRect(x + 10 + j * 30, y - h + 16 + r * 36, 12, 16); } });
  c.restore(); }
function mixedRow(y, s, k, t, n = 6) { for (let i = 0; i < n; i++) { const x = 540 - (n - 1) * 85 * s + i * 170 * s, kk = pop(t, k + i * .1, .4); if (kk <= 0) continue; c.save(); c.globalAlpha = Math.min(1, kk); c.translate(x, y); c.scale(s, s);
  c.strokeStyle = '#6a4a2c'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 120); c.quadraticCurveTo(8, 40, 0, -60); c.stroke(); vineLeaf(-40, -80, .34, 0, -.5); vineLeaf(40, -86, .34, 0, .5); grapes(6, 10, .34, V3[i % 3], .05, i); c.restore(); } }
function press(x, y, s, k, t, u) {   // a basket press: a slatted cylinder, a screw and a plate going down (u 0..1), juice running out
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(1.05, k); c.scale(z, z); c.fillStyle = '#7a5a36'; rr(-170, 150, 340, 40, 10); c.fill();
  c.fillStyle = '#b48a52'; rr(-130, -60, 260, 210, 12); c.fill(); c.strokeStyle = '#6a4a2c'; c.lineWidth = 6; for (let i = -5; i <= 5; i++) { c.beginPath(); c.moveTo(i * 24, -60); c.lineTo(i * 24, 150); c.stroke(); }
  c.fillStyle = '#5a646e'; c.fillRect(-10, -260, 20, 200 + u * 40); c.fillStyle = '#7a8a94'; rr(-120, -80 + u * 40, 240, 24, 6); c.fill(); c.fillRect(-90, -270, 180, 18);
  if (u > .2) { c.fillStyle = '#e8e0a0'; c.beginPath(); c.moveTo(150, 170); c.quadraticCurveTo(200, 200, 200, 260); c.lineTo(180, 260); c.quadraticCurveTo(180, 210, 150, 190); c.closePath(); c.fill(); } c.restore(); }
function crate(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(1.05, k); c.scale(z, z); for (let i = 0; i < 5; i++) grapes(-110 + i * 55, -40 - (i % 2) * 20, .3, V3[i % 3], (i - 2) * .2, i);
  c.fillStyle = '#c89a5a'; rr(-170, -20, 340, 130, 10); c.fill(); c.strokeStyle = '#8a6a3a'; c.lineWidth = 6; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-170, 10 + i * 34); c.lineTo(170, 10 + i * 34); c.stroke(); } c.restore(); }
function slim(x, y, s, k, name) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(1.05, k); c.scale(z, z); c.shadowColor = 'rgba(20,20,10,.35)'; c.shadowBlur = 24; c.shadowOffsetY = 10; c.fillStyle = '#5a6a3a';
  c.beginPath(); c.moveTo(-18, -330); c.lineTo(18, -330); c.lineTo(18, -220); c.bezierCurveTo(20, -150, 62, -120, 62, -40); c.lineTo(62, 250); c.quadraticCurveTo(62, 270, 42, 270); c.lineTo(-42, 270); c.quadraticCurveTo(-62, 270, -62, 250); c.lineTo(-62, -40); c.bezierCurveTo(-62, -120, -20, -150, -18, -220); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = '#c9a646'; rr(-22, -346, 44, 70, 7); c.fill(); c.fillStyle = '#f6efd8'; rr(-56, 20, 112, 170, 10); c.fill(); c.save(); c.translate(0, 105); c.rotate(-Math.PI / 2); fitTxt(name, 0, 0, 28, 156, { serif: true, w: 800, col: K.ink }); c.restore(); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, '#d2e0ea'); g.addColorStop(1, '#f2ead8'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  vineHills(820, pop(t, T.vig - .3, .5), false); skyline(1280, pop(t, .2, .5), t, false); c.fillStyle = '#9cc0cc'; c.fillRect(0, 1280, W, 70); c.fillStyle = '#a9b878'; c.fillRect(0, 1350, W, H - 1350);
  tag('Vienna', 540, 1060, pop(t, T.vie, .45), true, 40); tag('vigne in città', 540, 640, pop(t, T.cit - .2, .45), false, 34); slim(900, 1560, .7, pop(t, T.gem - .5, .45), 'Gemischter Satz');
  title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 88); }
function shName(t) { bgPaper(t, .12); const k = pop(t, S.name + .05, .45); if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); txt('Gemischter Satz', 540, 520, 92, { serif: true, w: 800, col: K.ink }); c.restore(); }
  arrowLine(540, 600, 540, 700, io(seg(t, T.imp - .5, T.imp))); const ki = pop(t, T.imp - .2, .45); if (ki > 0) { c.save(); c.globalAlpha = Math.min(1, ki); txt('«impianto misto»', 540, 790, 80, { serif: true, w: 800, col: K.wine }); c.restore(); }
  mixedRow(1180, .9, S.name + .2, t); }
function shRule1(t) { bgPaper(t, .1); mixedRow(1000, 1.05, S.rule1 + .05, t); for (let i = 0; i < 3; i++) { const k = pop(t, T.tre - .2 + i * .15, .4); if (k <= 0) continue; const x = 540 - 5 * 89 + i * 178; c.save(); c.globalAlpha = Math.min(1, k); disc(x, 640, 56, { bg: K.wine, ring: K.goldL }); txt(String(i + 1), x, 644, 56, { serif: true, w: 800, col: K.foam }); c.restore(); }
  tag(TX.rule1, 540, 1440, pop(t, T.bia - .3, .45), true, 30); }
function shRule2(t) { bgPaper(t, .1); crate(270, 900, 1.1, pop(t, S.rule2 + .05, .45), t); arrowLine(470, 900, 600, 900, io(seg(t, T.pre - .5, T.pre))); press(800, 900, .95, pop(t, S.rule2 + .2, .45), t, io(seg(t, T.pre - .2, T.ins + .3)));
  tag(TX.rule2, 540, 1300, pop(t, T.ins - .3, .45), true, 36); }
function shRule3(t) { bgPaper(t, .12); const x = 140, w = 800, y = 880, k = pop(t, S.rule3 + .05, .45), parts = [[.5, V3[0][1]], [.4, V3[1][1]], [.1, V3[2][1]]];
  if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.14)'; rr(x, y - 60, w, 120, 16); c.fill(); let xx = x; parts.forEach(([p, col], i) => { const ww = w * p * io(seg(t, S.rule3 + .1 + i * .3, S.rule3 + .5 + i * .3)); c.fillStyle = col; rr(xx, y - 60, Math.max(0, ww - 6), 120, 16); c.fill(); xx += w * p; }); c.restore(); }
  const km = pop(t, T.p50 - .3, .45); if (km > 0) { c.save(); c.globalAlpha = Math.min(1, km); c.strokeStyle = '#d0262e'; c.lineWidth = 8; c.beginPath(); c.moveTo(x + w * .5, y - 110); c.lineTo(x + w * .5, y + 110); c.stroke(); c.restore(); tag('al massimo 50%', x + w * .25, y - 170, km, true, 34); }
  tag('almeno 10%', x + w * .95, y + 170, pop(t, T.p10 - .3, .45), true, 34); [1, 2, 3].forEach((n, i) => { const kk = pop(t, S.rule3 + .4 + i * .3, .4); if (kk > 0) { c.save(); c.globalAlpha = Math.min(1, kk); txt(String(n), x + w * [.25, .7, .95][i], y + 4, 52, { serif: true, w: 800, col: K.foam }); c.restore(); } }); }
function shDry(t) { bgPaper(t, .1); glass(400, 940, .95 * Math.min(1.05, pop(t, S.dry + .05, .45)), '#eef0bc', '#d6da8e', .45, t); tag('secco', 400, 1300, pop(t, T.sec - .2, .45), true, 40);
  barrelS(820, 760, .6, pop(t, T.leg - .6, .45)); noEntry(820, 760, 120, pop(t, T.leg - .3, .45)); tag('senza legno in evidenza', 780, 980, pop(t, T.leg - .2, .45), false, 30); }
function shDac(t) { bgPaper(t, .12); slim(330, 1000, 1.25, pop(t, S.dac + .05, .45), 'Gemischter Satz'); calendarPage(780, 760, .6, pop(t, T.y13 - .5, .45), '2013', ''); stamp('DAC', 780, 1160, pop(t, T.dac - .2, .4), -.1); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#121826'); g.addColorStop(1, '#262a36'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); vineHills(1000, 1, true); skyline(1460, 1, t, true); c.fillStyle = '#10141c'; c.fillRect(0, 1460, W, H - 1460);
  glass(780, 1330, .75, '#eef0bc', '#d6da8e', .45, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.name - .05, shName, 0, 1], [S.rule1 - .05, shRule1, 0, 1], [S.rule2 - .05, shRule2, 0, 1], [S.rule3 - .05, shRule3, 0, 1], [S.dry - .05, shDry, 0, 1],
  [S.dac - .05, shDac, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
