/* Reel "Bolgheri: Bordeaux grapes on the Tuscan coast" (Dec 2026) — uses kit.js, uses art.js. Bolgheri, a hamlet of Castagneto Carducci,
   province of Livorno; reached along the cypress avenue celebrated by Giosuè Carducci; from the 1970s, table wines of great quality, the
   "Super Tuscans"; DOC 1983 for white and rosé only, reds added in 1994; reds mostly from Cabernet Sauvignon, Merlot and Cabernet Franc;
   the sea nearby, winds that cool the vines through much of the year (Wine with Seth, Wikipedia "Bolgheri", italia.it, Dec 2026).
   The cypress avenue is drawn generically. Map from Natural Earth (public domain); everything else is drawn (no emblems, no producer names). */
'use strict';
kitScenes(['hook', 'where', 'cypress', 'super', 'doc', 'grapes', 'wind', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-sunglasses-in-vine-covered-barrel.webp'], ['map', 'tools/social/pilot/bolgherimap.js']]);
let BG = null; KIT.after = () => { BG = mapP(window.BOLGHERIMAP); };
const T = {
  cos: wordT(LI('hook'), 'costa', .1), ros: wordT(LI('hook'), 'rossi', .6), bor: wordT(LI('hook'), 'bordeaux', .8), bol: wordT(LI('hook'), 'bolgheri', .95),
  fra: wordT(LI('where'), 'frazione', .3), cas: wordT(LI('where'), 'castagneto', .5), liv: wordT(LI('where'), 'livorno', .95),
  via: wordT(LI('cypress'), 'viale', .3), cip: wordT(LI('cypress'), 'cipressi', .4), poe: wordT(LI('cypress'), 'poesia', .7), car: wordT(LI('cypress'), 'carducci', .95),
  set: wordT(LI('super'), 'settanta', .2), tav: wordT(LI('super'), 'tavola', .5), qua: wordT(LI('super'), 'qualità', .65), sup: wordT(LI('super'), 'supertuscan', .95),
  d83: wordT(LI('doc'), '1983', .25), bia: wordT(LI('doc'), 'bianchi', .45), rsa: wordT(LI('doc'), 'rosati', .55), d94: wordT(LI('doc'), '1994', .95),
  cs: wordT(LI('grapes'), 'sauvignon', .45), mer: wordT(LI('grapes'), 'merlot', .65), cf: wordT(LI('grapes'), 'franc', .95),
  mar: wordT(LI('wind'), 'mare', .2), ven: wordT(LI('wind'), 'vento', .45), ann: wordT(LI('wind'), 'dellanno', .95),
  p2: wordT(LI('pay'), 'toscana', .9),
};
const CSA = ['#3e2a56', '#140a24'], MER = ['#5a3a6a', '#22102a'], CFR = ['#6a4a7a', '#2a1430'], RED = ['#9a2a40', '#4a0a1c'], WHITE = ['#f2eeb0', '#d6ce78'], ROSE = ['#f4b0a8', '#d8706a'];
/* ---------- drawings ---------- */
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
function cypress(x, y, h, dark) { c.save(); c.translate(x, y); c.fillStyle = dark ? '#141c1c' : '#3e5a36'; c.beginPath(); c.moveTo(0, -h); c.bezierCurveTo(h * .16, -h * .7, h * .14, -h * .2, h * .06, 0); c.lineTo(-h * .06, 0); c.bezierCurveTo(-h * .14, -h * .2, -h * .16, -h * .7, 0, -h); c.closePath(); c.fill();
  c.fillStyle = dark ? 'rgba(255,255,255,.04)' : 'rgba(255,255,255,.12)'; c.beginPath(); c.moveTo(0, -h); c.bezierCurveTo(-h * .1, -h * .7, -h * .11, -h * .25, -h * .04, 0); c.lineTo(0, 0); c.closePath(); c.fill(); c.restore(); }
function coast(dark, t) {   // the Tuscan coast: the sea on the left, a plain of vines, hills with a hilltop village, a few cypresses
  const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, dark ? '#121a2a' : '#d4e4ee'); g.addColorStop(1, dark ? '#262c40' : '#f6ecd6'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = dark ? '#1c2232' : '#a8b4a0'; c.beginPath(); c.moveTo(200, 900); c.bezierCurveTo(400, 640, 640, 620, 820, 700); c.bezierCurveTo(940, 760, 1020, 740, 1100, 720); c.lineTo(1100, 1000); c.lineTo(200, 1000); c.closePath(); c.fill();
  c.fillStyle = dark ? '#2a2e3e' : '#e2d2b0'; [[640, 650, 40, 40], [690, 640, 50, 52], [740, 660, 40, 36]].forEach(([x, y, w, h]) => c.fillRect(x, y - h, w, h)); c.fillRect(676, 560, 22, 70);
  const sg = c.createLinearGradient(0, 900, 0, H); sg.addColorStop(0, dark ? '#1a2638' : '#7fb0c8'); sg.addColorStop(1, dark ? '#101824' : '#5a90b0'); c.fillStyle = sg; c.beginPath(); c.moveTo(-20, 900); c.lineTo(260, 900); c.bezierCurveTo(220, 1200, 160, 1500, 120, H); c.lineTo(-20, H); c.closePath(); c.fill();
  c.strokeStyle = dark ? 'rgba(160,180,200,.2)' : 'rgba(255,255,255,.55)'; c.lineWidth = 4; for (let i = 0; i < 8; i++) { const yy = 960 + i * 70, x0 = ((t * 30 + i * 90) % 220) - 60; c.beginPath(); c.moveTo(x0, yy); c.lineTo(x0 + 60, yy); c.stroke(); }
  const plain = new Path2D('M260,900 L1100,900 L1100,1920 L120,1920 C160,1500 220,1200 260,900 Z'); c.fillStyle = dark ? '#181e2c' : '#a6ba7a'; c.fill(plain); c.save(); c.clip(plain);
  c.strokeStyle = dark ? 'rgba(150,170,110,.35)' : '#557a30'; c.lineWidth = 7; c.lineCap = 'round'; c.setLineDash([2, 16]); for (let i = 0; i < 22; i++) { const xb = -200 + i * 80; c.beginPath(); c.moveTo(680 + (xb - 680) * .1, 905); c.lineTo(xb + 260, H + 40); c.stroke(); } c.restore(); c.setLineDash([]);
  [[860, 900, 150], [920, 905, 120], [980, 900, 160]].forEach(([x, y, h]) => cypress(x, y, h, dark)); }
function avenue(t, k) {   // a long straight avenue between two rows of cypresses, vanishing towards a village on a hill
  const g = c.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, '#d8e4ea'); g.addColorStop(1, '#f6ead2'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#b8b49a'; c.beginPath(); c.moveTo(-20, 780); c.bezierCurveTo(300, 640, 700, 640, 1100, 760); c.lineTo(1100, 820); c.lineTo(-20, 820); c.closePath(); c.fill();
  c.fillStyle = '#e2d4b4'; [[510, 720, 30, 30], [545, 712, 34, 40], [582, 724, 26, 26]].forEach(([x, y, w, h]) => c.fillRect(x, y - h, w, h)); c.fillStyle = '#b8c890'; c.fillRect(-20, 800, W + 40, H - 800);
  c.fillStyle = '#d8c8a0'; c.beginPath(); c.moveTo(500, 800); c.lineTo(580, 800); c.lineTo(860, H); c.lineTo(220, H); c.closePath(); c.fill(); const vx = 540, vy = 790;
  for (let i = 0; i < 16; i++) { const u = Math.pow(1 - i / 16, 2.2), kk = pop(t, k + (15 - i) * .04, .3); if (kk <= 0) continue; const y = vy + (1500 - vy) * u, h = 30 + 520 * u, off = 30 + 420 * u;
    c.save(); c.globalAlpha = Math.min(1, kk); cypress(vx - off, y, h, false); cypress(vx + off, y, h, false); c.restore(); } }
function poemPage(x, y, s, k) {   // an open page of verses and a quill (no text from the poem)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 20; c.shadowOffsetY = 8; c.fillStyle = K.foam; rr(-180, -130, 360, 260, 14); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = 'rgba(122,83,32,.35)'; for (let i = 0; i < 6; i++) { rr(-140, -92 + i * 36, 220 - (i % 3) * 40, 10, 5); c.fill(); } c.strokeStyle = '#6a4a2c'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(120, 90); c.lineTo(200, -110); c.stroke();
  c.fillStyle = '#efe4c8'; c.beginPath(); c.moveTo(200, -110); c.quadraticCurveTo(250, -40, 150, 30); c.quadraticCurveTo(160, -40, 200, -110); c.fill(); c.restore(); }
function plainBottle(x, y, s, k, label, star) { if (k <= 0) return; bottleB(x, y, s, k, { glass: '#2a1a1e', label: '#f6ecd4' }); c.save(); c.globalAlpha = Math.min(1, k); fitTxt(label, x, y + 60 * s, 20 * s, 110 * s, { w: 800, col: K.bronze }); c.restore();
  if (star > 0) for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2 + NOW * .3, r = 260 * s * Math.min(1, star); c.save(); c.globalAlpha = .6 * Math.min(1, star); c.strokeStyle = K.gold; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(x + Math.cos(a) * r * .72, y + Math.sin(a) * r * .72); c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); c.stroke(); c.restore(); } }
function popGlass(x, y, s, k, cols, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); glass(0, 0, s, cols[0], cols[1], .5, t); c.restore(); }
function windLines(t, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 7; c.lineCap = 'round';
  for (let i = 0; i < 9; i++) { const y = 760 + i * 70, x0 = ((t * 260 + i * 170) % 1400) - 200; c.beginPath(); c.moveTo(x0, y); c.bezierCurveTo(x0 + 80, y - 20, x0 + 160, y + 20, x0 + 240, y); c.stroke(); } c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { coast(false, t); grapes(560, 1190, .85 * Math.min(1.05, pop(t, T.bor - .4, .45)), CSA, .05, 4); tag('uve di Bordeaux', 560, 1390, pop(t, T.bor - .2, .45), true, 34);
  tag('Toscana · costa', 300, 600, pop(t, T.cos - .2, .45), true, 34); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 84); }
function shWhere(t) { sea(false); if (!BG) return; const M = BG.bg, [cx, cy, s] = camEase([[0, 480, 560, .95], [T.cas - .3, 470, 560, 1.25]], t), kl = io(seg(t, T.liv - .5, T.liv + .2));
  drawMap(M, s, cx, cy, [['ITA', K.land2, '#8a6a3a', 2], ['ITA/Pisa', '#e6dcc2', 'rgba(138,106,58,.6)', 2], ['ITA/Grosseto', '#e6dcc2', 'rgba(138,106,58,.6)', 2], ['ITA/Livorno', `rgba(232,216,180,${.7 + .3 * kl})`, '#8a6a3a', 2.5 + kl]]);
  let [x, y] = mapAt(M, 'livorno', s, cx, cy); disc(x, y, 9); tag('Livorno', x + 30, y - 48, pop(t, T.liv - .3, .45), false, 30);
  [x, y] = mapAt(M, 'castagneto', s, cx, cy); disc(x, y, 10); tag('Castagneto Carducci', x + 30, y + 58, pop(t, T.cas - .3, .45), true, 30);
  [x, y] = mapAt(M, 'bolgheri', s, cx, cy); pin(x, y, pop(t, S.where + .1, .45)); tag('Bolgheri', x - 10, y - 100, pop(t, S.where + .2, .45), true, 36); tag(TX.where, 540, 1470, pop(t, T.liv, .45), true, 28); vignette(); }
function shCypress(t) { avenue(t, S.cypress + .05); poemPage(780, 470, .75, pop(t, T.poe - .3, .45)); tag('viale dei cipressi', 540, 1150, pop(t, T.cip - .2, .45), true, 36); tag('Giosuè Carducci', 780, 640, pop(t, T.car - .4, .45), false, 32);
  fadeB(1380, 1500); tag(TX.cypress, 540, 1460, pop(t, T.car, .45), true, 30); }
function shSuper(t) { bgPaper(t, .12); const kc = pop(t, S.super + .05, .45); if (kc > 0) { c.save(); c.globalAlpha = Math.min(1, kc); txt('anni Settanta', 540, 470, 60, { serif: true, w: 800, col: K.wine }); c.restore(); }
  plainBottle(540, 900, 1.05, pop(t, S.super + .1, .45), 'vino da tavola', io(seg(t, T.qua - .3, T.qua + .4))); tag('Supertuscan', 540, 1260, pop(t, T.sup - .3, .45), true, 44); }
function shDoc(t) { bgPaper(t, .12); calendarPage(280, 560, .45, pop(t, S.doc + .05, .45), '1983', ''); popGlass(220, 960, .6, pop(t, Math.min(T.bia - .3, S.doc + .3), .45), WHITE, t); popGlass(360, 960, .6, pop(t, Math.min(T.rsa - .3, S.doc + .45), .45), ROSE, t);
  arrowLine(450, 600, 630, 600, io(seg(t, T.d94 - .9, T.d94 - .4)), K.gold, 10); calendarPage(800, 560, .45, pop(t, T.d94 - .5, .45), '1994', ''); popGlass(800, 960, .6, pop(t, T.d94 - .3, .45), RED, t);
  tag('bianchi · rosati', 290, 1240, pop(t, T.rsa - .1, .45), false, 30); tag('rossi', 800, 1240, pop(t, T.d94 - .2, .45), true, 32); tag(TX.doc, 540, 1440, pop(t, T.d94, .45), true, 26); }
function shGrapes(t) { bgPaper(t, .12); [[230, 860, CSA, 'Cabernet Sauvignon', T.cs], [540, 860, MER, 'Merlot', T.mer], [850, 860, CFR, 'Cabernet Franc', T.cf]].forEach(([x, y, col, name, tt], i) => {
    grapes(x, y, .8 * Math.min(1.05, pop(t, Math.min(tt - .5, S.grapes + .1 + i * .15), .45)), col, (i - 1) * .05, i + 7); tag(name, x, y + 215, pop(t, tt - .25, .45), true, 28); }); }
function shWind(t) { coast(false, t); windLines(t, pop(t, T.ven - .4, .5)); tag('mare', 120, 1150, pop(t, T.mar - .2, .45), true, 34); tag('vento', 620, 1180, pop(t, T.ven - .2, .45), true, 38);
  fadeB(1380, 1500); tag(TX.wind, 540, 1460, pop(t, T.ann - .2, .45), true, 32); }
function shPay(t) { coast(true, t); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(700, 1250, .8, RED[0], RED[1], .5, t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.where - .05, shWhere, 0, 0], [S.cypress - .05, shCypress, 0, 1], [S.super - .05, shSuper, 0, 1], [S.doc - .05, shDoc, 0, 1], [S.grapes - .05, shGrapes, 0, 1],
  [S.wind - .05, shWind, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
