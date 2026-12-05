/* Reel "Vinho de Talha: the wine of the clay pots" (Dec 2026) — uses kit.js, uses art.js. Alentejo, southern Portugal: wine fermented
   in large clay pots (talhas) that can hold up to 2,000 litres; fermentation starts on its own, the grape mass stays in the pot; by
   tradition the talha is opened on St Martin's Day, 11 November, and the DOC rules keep the wine and the skins in the pot until then; the
   cork (batoque) in the hole about 30 cm from the bottom is pierced and replaced with a spout; talhas probably go back to Roman times,
   over two thousand years (Vinhos do Alentejo, "Vinho de Talha"; The Wine Detective, "Talha about it, part 2"). Map from Natural Earth
   (public domain); everything else is drawn (no emblems, no flags). */
'use strict';
kitScenes(['hook', 'where', 'size', 'ferment', 'martin', 'tap', 'old', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-sunglasses-in-vine-covered-barrel.webp'], ['map', 'tools/social/pilot/talhamap.js']]);
let TM = null; KIT.after = () => { TM = mapP(window.TALHAMAP); };
const T = {
  por: wordT(LI('hook'), 'portogallo', .1), anf: wordT(LI('hook'), 'anfore', .6), tal: wordT(LI('hook'), 'talha', .95),
  ale: wordT(LI('where'), 'nellalentejo', .35), sud: wordT(LI('where'), 'sud', .8),
  tls: wordT(LI('size'), 'talhas', .3), lit: wordT(LI('size'), 'litri', .95),
  mos: wordT(LI('ferment'), 'mosto', .15), spo: wordT(LI('ferment'), 'spontaneamente', .5), buc: wordT(LI('ferment'), 'bucce', .95),
  res: wordT(LI('martin'), 'resta', .3), mar: wordT(LI('martin'), 'martino', .75), nov: wordT(LI('martin'), 'novembre', .97),
  for: wordT(LI('tap'), 'fora', .25), sug: wordT(LI('tap'), 'sughero', .45), fon: wordT(LI('tap'), 'fondo', .65), spi: wordT(LI('tap'), 'spilla', .85),
  rom: wordT(LI('old'), 'romana', .6), ann: wordT(LI('old'), 'anni', .97),
  p2: wordT(LI('pay'), 'martino', .9),
};
const AMB = ['#e8b860', '#a86a1e'], RED = ['#9a1e3a', '#4a0818'], CLAY = ['#dc8a5e', '#a24e2a'];
/* ---------- drawings ---------- */
function talhaPath() { c.beginPath(); c.moveTo(-62, -330); c.lineTo(-74, -300); c.bezierCurveTo(-250, -262, -268, -60, -206, 80); c.bezierCurveTo(-156, 196, -96, 270, -72, 300); c.lineTo(72, 300);
  c.bezierCurveTo(96, 270, 156, 196, 206, 80); c.bezierCurveTo(268, -60, 250, -262, 74, -300); c.lineTo(62, -330); c.closePath(); }
function talha(x, y, s, k, t, o = {}) {   // a big clay pot: wide shoulders, a narrow foot, a thick rim; o.cut shows the inside, o.cork the cork near the foot, o.pierce 0..1 replaces it with a spout, o.flow 0..1 pours
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  c.fillStyle = 'rgba(60,30,10,.25)'; c.beginPath(); c.ellipse(0, 304, 150, 22, 0, 0, 7); c.fill(); c.shadowColor = 'rgba(60,30,10,.35)'; c.shadowBlur = 30; c.shadowOffsetY = 10;
  const g = c.createRadialGradient(-80, -120, 30, 0, -20, 330); g.addColorStop(0, CLAY[0]); g.addColorStop(1, CLAY[1]); c.fillStyle = g; talhaPath(); c.fill(); c.shadowColor = 'transparent';
  if (o.cut) { c.save(); talhaPath(); c.clip(); c.fillStyle = '#5a2a14'; c.beginPath(); c.moveTo(-50, -300); c.bezierCurveTo(-220, -250, -236, -60, -184, 70); c.bezierCurveTo(-140, 180, -86, 250, -64, 282); c.lineTo(64, 282);
      c.bezierCurveTo(86, 250, 140, 180, 184, 70); c.bezierCurveTo(236, -60, 220, -250, 50, -300); c.closePath(); c.fill(); c.clip();
    const lv = -170, mg = c.createLinearGradient(0, lv, 0, 290); mg.addColorStop(0, o.must || AMB[0]); mg.addColorStop(1, o.must2 || AMB[1]); c.fillStyle = mg; c.fillRect(-260, lv, 520, 600);
    c.fillStyle = '#6a3a5a'; for (let i = 0; i < 40; i++) { const px = -200 + rnd(i) * 400, py = lv + 6 + rnd(i + 3) * 60; c.beginPath(); c.ellipse(px, py + Math.sin(t * 2 + i) * 3, 12, 6, rnd(i + 5) * 3, 0, 7); c.fill(); }
    if (o.bubbles) { c.fillStyle = 'rgba(255,245,220,.7)'; for (let i = 0; i < 22; i++) { const p = (t * .35 + rnd(i)) % 1, py = 270 - p * 400; if (py < lv + 70) continue; c.beginPath(); c.arc(-150 + rnd(i + 7) * 300 + Math.sin(t * 3 + i) * 8, py, 5 + rnd(i + 2) * 6, 0, 7); c.fill(); } }
    c.restore(); }
  c.fillStyle = 'rgba(255,230,200,.18)'; c.beginPath(); c.ellipse(-120, -130, 40, 120, .25, 0, 7); c.fill();
  c.fillStyle = '#b65e34'; rr(-84, -352, 168, 36, 14); c.fill(); c.strokeStyle = 'rgba(90,40,15,.35)'; c.lineWidth = 4; c.beginPath(); c.moveTo(-232, -150); c.quadraticCurveTo(0, -120, 232, -150); c.stroke();
  if (o.cork) { const pr = o.pierce || 0; c.fillStyle = '#7a3c1c'; c.beginPath(); c.arc(0, 216, 30, 0, 7); c.fill();
    if (pr < 1) { c.fillStyle = '#c89a5a'; c.beginPath(); c.arc(0, 216, 22, 0, 7); c.fill(); c.fillStyle = 'rgba(90,60,20,.5)'; for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(-10 + rnd(i) * 20, 206 + rnd(i + 1) * 20, 2.5, 0, 7); c.fill(); } }
    if (pr > 0 && pr < 1) { c.strokeStyle = '#7d8790'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(120 - pr * 110, 216); c.lineTo(200 - pr * 110, 216); c.stroke(); }
    if (pr >= 1) { c.fillStyle = '#9a7a4a'; c.beginPath(); c.moveTo(-10, 206); c.lineTo(70, 220); c.lineTo(70, 232); c.lineTo(-10, 228); c.closePath(); c.fill(); }
    const fl = o.flow || 0; if (fl > 0) { c.strokeStyle = o.wine || AMB[0]; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(70, 226); c.quadraticCurveTo(96, 240, 104, 240 + 120 * Math.min(1, fl * 2)); c.stroke(); } }
  c.restore(); }
function jug(x, y, s, k, fill) {   // a small clay jug catching the wine
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#c87a4e'; c.beginPath(); c.moveTo(-40, -90); c.bezierCurveTo(-90, -40, -80, 60, -50, 90); c.lineTo(50, 90);
  c.bezierCurveTo(80, 60, 90, -40, 40, -90); c.closePath(); c.fill(); c.strokeStyle = '#a45a32'; c.lineWidth = 12; c.beginPath(); c.arc(78, -10, 34, -1.2, 1.2); c.stroke();
  c.fillStyle = '#b06a40'; rr(-48, -102, 96, 18, 9); c.fill(); if (fill > 0) { c.fillStyle = AMB[1]; c.beginPath(); c.ellipse(0, -88, 36 * fill, 8 * fill, 0, 0, 7); c.fill(); } c.restore(); }
function columns(x, y, s, k) {   // the remains of a Roman portico: three columns, one broken, a piece of architrave (drawn, generic); (x, y) the ground line
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#e6dcc4'; c.strokeStyle = 'rgba(120,100,70,.45)'; c.lineWidth = 3;
  [[-220, 420], [0, 420], [220, 250]].forEach(([cx, h]) => { c.fillRect(cx - 44, -h, 88, h); for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(cx + i * 16, -h + 6); c.lineTo(cx + i * 16, -6); c.stroke(); }
    c.fillRect(cx - 62, -20, 124, 20); if (h > 300) { c.fillRect(cx - 62, -h - 26, 124, 26); } else { c.beginPath(); c.moveTo(cx - 44, -h); c.lineTo(cx - 10, -h - 30); c.lineTo(cx + 20, -h - 8); c.lineTo(cx + 44, -h - 24); c.lineTo(cx + 44, -h); c.closePath(); c.fill(); } });
  c.fillRect(-282, -486, 340, 40); c.beginPath(); c.moveTo(58, -486); c.lineTo(110, -486); c.lineTo(80, -446); c.lineTo(58, -446); c.closePath(); c.fill(); c.restore(); }
function leaf(x, y, r, col) { c.save(); c.translate(x, y); c.rotate(r); c.fillStyle = col; c.beginPath(); c.moveTo(0, -26); c.quadraticCurveTo(22, -6, 0, 26); c.quadraticCurveTo(-22, -6, 0, -26); c.fill(); c.restore(); }
function litres(v, x, y, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const n = Math.round(v); txt(n >= 1000 ? `${Math.floor(n / 1000)}.${String(n % 1000).padStart(3, '0')}` : String(n), x, y, 120, { serif: true, w: 800, col: K.wine }); txt('litri', x, y + 76, 46, { w: 800, col: K.bronze }); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .14); talha(560, 1060, 1.15, pop(t, .3, .55), t); glass(880, 1300, .7 * Math.min(1.05, pop(t, T.tal - .45, .45)), AMB[0], AMB[1], .55, t); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); }
function shWhere(t) { sea(false); if (!TM) return; const M = TM.pt, [cx, cy, s] = camEase([[0, 500, 980, 1.0], [S.where + .15, 470, 1360, 1.3]], t), ka = seg(t, T.ale - .4, T.ale);
  drawMap(M, s, cx, cy, [['ESP', K.land2, '#b49a6c', 1.5], ['PRT', K.land, '#8a6a3a', 2.5], ...['Évora', 'Portalegre', 'Beja'].map((d) => [`PRT/${d}`, `rgba(140,42,79,${.06 + .32 * ka})`, K.wine, 2])]);
  [['lisbona', 'Lisbona', 46], ['porto', 'Porto', 46], ['evora', 'Évora', -46]].forEach(([p, n, dy]) => { const [x, y] = mapAt(M, p, s, cx, cy); disc(x, y, 10); tag(n, x, y + dy, 1, false, 30); });
  let [x, y] = atMap(560, 1520, s, cx, cy); tag('Alentejo', x, y, pop(t, T.ale - .2, .45), true, 40); tag(TX.where, 540, 1470, pop(t, T.sud - .3, .45), true, 36); vignette(); }
function shSize(t) { bgPaper(t, .12); talha(360, 1010, 1.25, pop(t, S.size + .05, .45), t); glass(740, 1310, .32 * Math.min(1.05, pop(t, S.size + .2, .45)), AMB[0], AMB[1], .55, t);
  litres(2000 * io(seg(t, T.tls, T.lit)), 810, 680, pop(t, T.tls - .3, .45)); tag(TX.size, 540, 1460, pop(t, T.lit - .3, .45), true, 40); }
function shFerment(t) { bgPaper(t, .12); talha(540, 1000, 1.25, pop(t, S.ferment + .05, .45), t, { cut: true, bubbles: true }); tag(TX.ferment, 540, 1460, pop(t, T.spo - .3, .45), true, 34); }
function shMartin(t) { bgPaper(t, .14); talha(400, 1060, 1.1, pop(t, S.martin + .05, .45), t); calendarPage(800, 700, .55, pop(t, T.mar - .5, .45), '11', 'novembre');
  for (let i = 0; i < 7; i++) { const p = (t * .18 + rnd(i)) % 1; leaf(560 + rnd(i + 2) * 480, 380 + p * 1000, t * 1.5 + i, ['#c8742a', '#a8481e', '#d8a03a'][i % 3]); }
  tag(TX.martin, 540, 1460, pop(t, T.mar - .3, .45), true, 36); }
function shTap(t) { bgPaper(t, .12); const pr = seg(t, T.for - .3, T.sug + .1), fl = seg(t, T.spi - .5, T.spi + .8); talha(470, 760, 1.35, pop(t, S.tap + .05, .45), t, { cork: true, pierce: pr, flow: fl });
  jug(470 + 104 * 1.35, 760 + 360 * 1.35 + 90, 1.0, pop(t, S.tap + .3, .45), fl); tag(TX.tap, 540, 1460, pop(t, T.fon - .4, .45), true, 34); }
function shOld(t) { bgPaper(t, .12); columns(540, 1250, 1.05, pop(t, S.old + .05, .45)); talha(780, 1100, .55, pop(t, S.old + .3, .45), t); tag(TX.old, 540, 470, pop(t, T.rom - .4, .45), true, 40);
  const k = pop(t, T.ann - .6, .45); if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); txt('oltre 2.000 anni', 540, 1420, 64, { serif: true, w: 800, col: K.wine }); c.restore(); } }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); talha(420, 1180, .85, 1, t); glass(800, 1300, .75, AMB[0], AMB[1], .55, t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.where - .05, shWhere, 0, 0], [S.size - .05, shSize, 0, 1], [S.ferment - .05, shFerment, 0, 1], [S.martin - .05, shMartin, 0, 1], [S.tap - .05, shTap, 0, 1],
  [S.old - .05, shOld, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
