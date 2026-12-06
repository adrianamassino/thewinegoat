/* Reel "Roero: the land of Arneis" (Dec 2026) — uses kit.js, uses art.js. Roero, across the Tanaro from the Langhe (left bank, north of
   Alba, province of Cuneo): sandy soils laid down when the sea covered the area; hills cut by steep escarpments, the "rocche"; Arneis, an old
   white grape grown here at least since the 15th century; in the 1970s little more than ten hectares were left; by tradition it was planted
   next to Nebbiolo to draw the birds; Roero DOCG since 2004, for Arneis and for the red from Nebbiolo (Wine with Seth, langhe.net, Dec 2026).
   The landscape is drawn generically, not as a map; no producer names, no emblems. */
'use strict';
kitScenes(['hook', 'sand', 'rocche', 'arneis', 'lost', 'birds', 'docg', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-looking-back-with-grape-bunch.webp']]);
const T = {
  lan: wordT(LI('hook'), 'langhe', .2), tan: wordT(LI('hook'), 'tanaro', .45), roe: wordT(LI('hook'), 'roero', .65), arn: wordT(LI('hook'), 'dellarneis', .95),
  sab: wordT(LI('sand'), 'sabbiosi', .25), mil: wordT(LI('sand'), 'milioni', .5), mar: wordT(LI('sand'), 'mare', .95),
  col: wordT(LI('rocche'), 'colline', .2), sca: wordT(LI('rocche'), 'scarpate', .7), roc: wordT(LI('rocche'), 'rocche', .95),
  bia: wordT(LI('arneis'), 'bianca', .35), qua: wordT(LI('arneis'), 'quattrocento', .95),
  set: wordT(LI('lost'), 'settanta', .3), die: wordT(LI('lost'), 'dieci', .75), ett: wordT(LI('lost'), 'ettari', .95),
  neb: wordT(LI('birds'), 'nebbiolo', .45), ucc: wordT(LI('birds'), 'uccelli', .7), ros: wordT(LI('birds'), 'rossa', .95),
  docg: wordT(LI('docg'), 'docg', .3), y04: wordT(LI('docg'), '2004', .4), arn2: wordT(LI('docg'), 'larneis', .7), ros2: wordT(LI('docg'), 'rosso', .8), neb2: wordT(LI('docg'), 'nebbiolo', .95),
  p2: wordT(LI('pay'), 'arneis', .9),
};
const ARN = ['#e6e29a', '#aaa848'], NEB = ['#8e5c88', '#40193a'], WHITE = ['#f2eeb0', '#d6ce78'], RED = ['#b0444e', '#62182a'];
/* ---------- drawings ---------- */
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
function sandCliff(x, y, w, h, dark) {   // a steep escarpment of pale sand and marl, woods on top
  c.save(); c.translate(x, y); c.fillStyle = dark ? '#2c2a32' : '#e2cc96'; c.beginPath(); c.moveTo(0, 0); c.lineTo(w * .15, -h); c.lineTo(w * .85, -h * .92); c.lineTo(w, 0); c.closePath(); c.fill();
  c.strokeStyle = dark ? 'rgba(10,10,20,.4)' : 'rgba(160,120,60,.45)'; c.lineWidth = 4; for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(w * (.15 - .15 * i / 6) , -h + h * i / 6); c.lineTo(w * (.85 + .15 * i / 6), -h * .92 + h * .92 * i / 6); c.stroke(); }
  c.fillStyle = dark ? '#1a2420' : '#5f7e46'; for (let i = 0; i < 7; i++) { c.beginPath(); c.arc(w * .15 + i * w * .11, -h - 10, 34, 0, 7); c.fill(); } c.restore(); }
function twoBanks(t, o = {}) {   // the Tanaro in the middle: Roero on the left with sandy cliffs and woods, the Langhe on the right with vine hills
  const dark = o.dark; const g = c.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, dark ? '#121a2a' : '#d6e4ea'); g.addColorStop(1, dark ? '#262c40' : '#f4ead6'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const lan = new Path2D('M560,1920 L560,860 C700,760 860,740 1100,780 L1100,1920 Z'); c.fillStyle = dark ? '#1c2232' : '#a8bc7a'; c.fill(lan); c.save(); c.clip(lan); c.strokeStyle = dark ? 'rgba(150,170,110,.3)' : '#557a30'; c.lineWidth = 8; c.lineCap = 'round'; c.setLineDash([2, 18]);
  for (let i = 0; i < 16; i++) { c.beginPath(); for (let x = 540; x <= 1120; x += 20) c.lineTo(x, 840 + i * 60 + 24 * Math.sin(x / 120 + i)); c.stroke(); } c.restore(); c.setLineDash([]);
  const roe = new Path2D('M-20,1920 L-20,820 C140,780 320,790 500,860 L500,1920 Z'); c.fillStyle = dark ? '#1e2230' : '#d8c08a'; c.fill(roe); c.save(); c.clip(roe); sandCliff(-40, 1060, 300, 200, dark); sandCliff(220, 1000, 260, 150, dark);
  c.fillStyle = dark ? '#18201c' : '#6a8a52'; for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(20 + i * 60, 830 + (i % 3) * 14, 40, 0, 7); c.fill(); } c.restore();
  c.fillStyle = dark ? '#1a2a40' : '#7fb0cc'; c.beginPath(); c.moveTo(500, 840); c.bezierCurveTo(470, 1100, 600, 1300, 520, 1920); c.lineTo(620, 1920); c.bezierCurveTo(700, 1300, 570, 1100, 560, 840); c.closePath(); c.fill();
  c.strokeStyle = dark ? 'rgba(160,180,200,.2)' : 'rgba(255,255,255,.6)'; c.lineWidth = 4; for (let i = 0; i < 6; i++) { const yy = 900 + ((t * 60 + i * 180) % 1000); c.beginPath(); c.moveTo(540, yy); c.lineTo(560, yy + 40); c.stroke(); } }
function seaSection(t, kSea, kShell) {   // sand layers in section with small shells; the old sea fades in above them
  bgPaper(t, .12); const cols = ['#ead49c', '#dcc088', '#e6cc94', '#d2b47c', '#e2c890']; cols.forEach((col, i) => { c.fillStyle = col; c.beginPath(); c.moveTo(60, 760 + i * 120); for (let x = 60; x <= 1020; x += 30) c.lineTo(x, 760 + i * 120 + 10 * Math.sin(x / 90 + i)); c.lineTo(1020, 1380); c.lineTo(60, 1380); c.closePath(); c.fill(); });
  c.fillStyle = 'rgba(140,110,60,.4)'; for (let i = 0; i < 260; i++) { c.beginPath(); c.arc(70 + rnd(i + 61) * 940, 770 + rnd(i + 67) * 600, 1.6 + rnd(i) * 2, 0, 7); c.fill(); }
  if (kShell > 0) { c.save(); c.globalAlpha = Math.min(1, kShell); for (let i = 0; i < 9; i++) { const x = 140 + rnd(i + 71) * 800, y = 820 + rnd(i + 73) * 520; c.save(); c.translate(x, y); c.rotate(rnd(i) * 3); c.fillStyle = '#f6efe0'; c.beginPath(); c.moveTo(0, 18); c.lineTo(-22, -10); c.quadraticCurveTo(0, -30, 22, -10); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(150,120,80,.6)'; c.lineWidth = 2; for (let j = -2; j <= 2; j++) { c.beginPath(); c.moveTo(0, 18); c.lineTo(j * 9, -16); c.stroke(); } c.restore(); } c.restore(); }
  if (kSea > 0) { c.save(); c.globalAlpha = Math.min(1, kSea); const g = c.createLinearGradient(0, 380, 0, 760); g.addColorStop(0, '#9cc4e0'); g.addColorStop(1, '#5a9cc4'); c.fillStyle = g; c.fillRect(60, 380, 960, 380);
    c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 5; for (let i = 0; i < 6; i++) { const y = 420 + i * 56, x0 = 80 + ((t * 40 + i * 70) % 140); c.beginPath(); for (let x = x0; x < 1000; x += 60) { c.moveTo(x, y); c.quadraticCurveTo(x + 15, y - 12, x + 30, y); } c.stroke(); } c.restore(); } }
function bird(x, y, s, t, i) { c.save(); c.translate(x, y); c.scale(s, s); const f = Math.sin(t * 9 + i) * 12; c.strokeStyle = '#3a3430'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(-30, -f); c.quadraticCurveTo(-14, -14, 0, 0); c.quadraticCurveTo(14, -14, 30, -f); c.stroke(); c.restore(); }
function vineRow(x, y, s, col, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = '#6a4a2c'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -140); c.stroke(); vineLeaf(-30, -150, .3, 0, -.5); vineLeaf(30, -160, .3, 0, .5);
  c.restore(); grapes(x, y - 90 * s, .38 * s * Math.min(1.05, k), col, 0, x % 7); }
function popGlass(x, y, s, k, cols, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); glass(0, 0, s, cols[0], cols[1], .5, t); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { twoBanks(t); tag('Langhe', 830, 700, pop(t, T.lan - .2, .45), true, 36); tag('Tanaro', 560, 1180, pop(t, T.tan - .2, .45), false, 32); tag('Roero', 250, 700, pop(t, T.roe - .2, .45), true, 40);
  grapes(250, 1270, .8 * Math.min(1.05, pop(t, T.arn - .4, .45)), ARN, .04, 3); tag('Arneis', 250, 1440, pop(t, T.arn - .2, .45), true, 34); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 110); }
function shSand(t) { seaSection(t, io(seg(t, T.mil - .3, T.mar + .2)), pop(t, T.mil - .2, .5)); tag('sabbia', 540, 1080, pop(t, T.sab - .2, .45), true, 40); tag('un antico mare', 540, 560, pop(t, T.mar - .4, .45), true, 36); }
function shRocche(t) { const g = c.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, '#d6e4ea'); g.addColorStop(1, '#f4ead6'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.fillStyle = '#c8b48a'; c.fillRect(-20, 1200, W + 40, H - 1200);
  sandCliff(60, 1210, 520, 520, false); sandCliff(520, 1210, 500, 420, false); tag('rocche', 540, 1300, pop(t, T.roc - .3, .45), true, 44); fadeB(1380, 1500); tag(TX.rocche, 540, 1460, pop(t, T.roc, .45), true, 30); }
function shArneis(t) { bgPaper(t, .12); grapes(540, 820, 1.3 * Math.min(1.05, pop(t, S.arneis + .05, .45)), ARN, .03, 5); tag('Arneis', 540, 1070, pop(t, T.bia - .2, .45), true, 46);
  calendarPage(830, 480, .4, pop(t, T.qua - .5, .45), 'XV', 'secolo'); tag(TX.arneis, 540, 1440, pop(t, T.qua, .45), true, 30); }
function shLost(t) { bgPaper(t, .12); const n = 36; for (let i = 0; i < n; i++) { const keep = i % 9 === 4, x = 160 + (i % 9) * 95, y = 640 + Math.floor(i / 9) * 150, k = keep ? 1 : 1 - io(seg(t, T.set - .3 + (i % 5) * .08, T.die));
    if (k <= 0) continue; c.save(); c.globalAlpha = k; vineRow(x, y + 120, .6, ARN, 1); c.restore(); }
  const kd = pop(t, T.die - .4, .45); if (kd > 0) { c.save(); c.globalAlpha = Math.min(1, kd); c.fillStyle = 'rgba(255,250,240,.9)'; rr(250, 400, 580, 130, 65); c.fill(); txt('≈ 10 ettari', 540, 490, 68, { serif: true, w: 800, col: K.wine }); c.restore(); }
  tag('anni Settanta', 540, 1340, pop(t, T.set - .2, .45), true, 36); }
function shBirds(t) { bgPaper(t, .12); for (let i = 0; i < 3; i++) vineRow(200 + i * 340, 1160, 1.1, NEB, pop(t, S.birds + .05 + i * .1, .4)); for (let i = 0; i < 2; i++) vineRow(370 + i * 340, 1160, 1.1, ARN, pop(t, S.birds + .2 + i * .1, .4));
  const kb = io(seg(t, T.ucc - .6, T.ucc + .8)); if (kb > 0) for (let i = 0; i < 5; i++) { const tx = 370 + (i % 2) * 340, x = lerp(100 + i * 200, tx + (i - 2) * 20, kb), y = lerp(420 + (i % 3) * 40, 930 + (i % 3) * 20, kb); bird(x, y, .9, t, i); }
  tag('Nebbiolo', 200, 1250, pop(t, T.neb - .3, .45), true, 30); tag('Arneis', 370, 1330, pop(t, T.neb - .1, .45), true, 30); tag(TX.birds, 540, 1440, pop(t, T.ros - .3, .45), true, 26); }
function shDocg(t) { bgPaper(t, .12); calendarPage(540, 520, .5, pop(t, S.docg + .05, .45), '2004', ''); stamp('DOCG', 540, 870, pop(t, T.docg - .2, .4), -.08);
  popGlass(360, 1050, .7, pop(t, T.arn2 - .3, .45), WHITE, t); popGlass(720, 1050, .7, pop(t, T.ros2 - .3, .45), RED, t); tag('Arneis', 360, 1290, pop(t, T.arn2 - .2, .45), true, 32); tag('Nebbiolo', 720, 1290, pop(t, T.neb2 - .2, .45), true, 32); }
function shPay(t) { twoBanks(t, { dark: true }); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(820, 1240, .78, WHITE[0], WHITE[1], .5, t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.sand - .05, shSand, 0, 1], [S.rocche - .05, shRocche, 0, 1], [S.arneis - .05, shArneis, 0, 1], [S.lost - .05, shLost, 0, 1], [S.birds - .05, shBirds, 0, 1],
  [S.docg - .05, shDocg, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
