/* Reel "Muscadet: the white that rests on its lees" (Dec 2026) — uses kit.js, uses art.js. Muscadet, Pays Nantais, near Nantes where
   the Loire runs to the Atlantic: Melon de Bourgogne (Melon B.); nothing to do with Muscat; "sur lie" wines stay on their fine lees until at
   least 1 March of the year after the harvest, which makes them rounder, sometimes with a slight prickle; all Muscadet appellations cap the
   alcohol at 12% vol; seven communal crus in Muscadet Sèvre et Maine, among them Clisson and Le Pallet (INAO rules via Wine with Seth, UK
   PDO register and research notes, Dec 2026). Map from Natural Earth (public domain); everything else is drawn (no emblems, no producer names). */
'use strict';
kitScenes(['hook', 'grape', 'moscato', 'surlie', 'round', 'alcohol', 'crus', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-resting-by-barrel-with-red-wine.webp'], ['map', 'tools/social/pilot/muscadetmap.js']]);
let MU = null; KIT.after = () => { MU = mapP(window.MUSCADETMAP); };
const T = {
  nan: wordT(LI('hook'), 'nantes', .1), loi: wordT(LI('hook'), 'loira', .25), atl: wordT(LI('hook'), 'latlantico', .45), lie: wordT(LI('hook'), 'lieviti', .8), mus: wordT(LI('hook'), 'muscadet', .95),
  mel: wordT(LI('grape'), 'melon', .5),
  nom: wordT(LI('moscato'), 'nome', .2), mos: wordT(LI('moscato'), 'moscato', .9),
  sur: wordT(LI('surlie'), 'sur', .2), fec: wordT(LI('surlie'), 'fecce', .4), mar: wordT(LI('surlie'), 'marzo', .75),
  rot: wordT(LI('round'), 'rotondo', .4), fri: wordT(LI('round'), 'frizzantezza', .9),
  leg: wordT(LI('alcohol'), 'leggero', .3), g12: wordT(LI('alcohol'), '12', .85),
  sev: wordT(LI('crus'), 'sèvre', .2), set: wordT(LI('crus'), 'sette', .5), cli: wordT(LI('crus'), 'clisson', .8), pal: wordT(LI('crus'), 'pallet', .95),
  p2: wordT(LI('pay'), 'fecce', .9),
};
const MEL = ['#e2e8a4', '#a2ac52'], MUS = ['#f2d886', '#c49a36'];
/* ---------- drawings ---------- */
function slim(x, y, s, k, name) {   // a tall, slim white-wine bottle with a pale label
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(1.05, k); c.scale(z, z); c.shadowColor = 'rgba(20,20,10,.35)'; c.shadowBlur = 24; c.shadowOffsetY = 10; c.fillStyle = '#6a7a46';
  c.beginPath(); c.moveTo(-18, -330); c.lineTo(18, -330); c.lineTo(18, -220); c.bezierCurveTo(20, -150, 62, -120, 62, -40); c.lineTo(62, 250); c.quadraticCurveTo(62, 270, 42, 270); c.lineTo(-42, 270); c.quadraticCurveTo(-62, 270, -62, 250); c.lineTo(-62, -40); c.bezierCurveTo(-62, -120, -20, -150, -18, -220); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = '#c9a646'; rr(-22, -346, 44, 70, 7); c.fill(); c.fillStyle = '#f6efd8'; rr(-56, 30, 112, 150, 10); c.fill(); c.strokeStyle = '#7aa0b8'; c.lineWidth = 4; rr(-48, 38, 96, 134, 8); c.stroke();
  if (name) fitTxt(name, 0, 106, 26, 92, { serif: true, w: 800, col: K.ink }); c.restore(); }
function vat(x, y, s, k, t, lees) {   // a tank seen in section: pale wine above, the fine lees settling into a layer at the bottom (lees 0..1)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(1.05, k); c.scale(z, z); const g = c.createLinearGradient(-200, 0, 200, 0); g.addColorStop(0, '#7e8a94'); g.addColorStop(.4, '#eef2f5'); g.addColorStop(1, '#6a747e');
  c.shadowColor = 'rgba(30,30,40,.35)'; c.shadowBlur = 28; c.shadowOffsetY = 10; c.fillStyle = g; rr(-200, -320, 400, 640, 40); c.fill(); c.shadowColor = 'transparent';
  c.save(); rr(-176, -296, 352, 592, 30); c.clip(); c.fillStyle = '#3a3f46'; c.fillRect(-180, -300, 360, 600); const wg = c.createLinearGradient(0, -240, 0, 296); wg.addColorStop(0, '#f4f0c4'); wg.addColorStop(1, '#e2d890'); c.fillStyle = wg; c.fillRect(-180, -240, 360, 540);
  const lh = 80 * lees; c.fillStyle = '#d8ccaa'; c.beginPath(); c.moveTo(-180, 296); c.lineTo(-180, 296 - lh); for (let xx = -180; xx <= 180; xx += 20) c.lineTo(xx, 296 - lh - 6 * Math.sin(xx / 30)); c.lineTo(180, 296); c.closePath(); c.fill();
  c.fillStyle = 'rgba(190,176,140,.9)'; for (let i = 0; i < 70; i++) { const px = -170 + rnd(i) * 340, py = -230 + ((rnd(i + 3) * 520 + (t * 30 * (.5 + rnd(i + 5)))) % 520) * (1 - lees * .5) + lees * 220; if (py < 296 - lh) { c.beginPath(); c.arc(px, py, 3 + rnd(i + 2) * 3, 0, 7); c.fill(); } }
  c.restore(); c.fillStyle = '#5a646e'; [-140, 140].forEach((xx) => c.fillRect(xx - 14, 320, 28, 60)); c.restore(); }
function bubbleGlass(x, y, s, k, t) { if (k <= 0) return; glass(x, y, s * Math.min(1.05, k), '#f0f0c0', '#dcd890', .45, t); c.save(); c.fillStyle = 'rgba(255,255,255,.85)';
  for (let i = 0; i < 14; i++) { const u = (t * .5 + rnd(i)) % 1, bx = x + (rnd(i + 2) - .5) * 120 * s, by = y + s * (20 - u * 110); c.globalAlpha = Math.min(1, k) * Math.sin(u * Math.PI); c.beginPath(); c.arc(bx, by, 4 * s + 2, 0, 7); c.fill(); } c.restore(); }
function capBar(x, y, w, v, k, cap) {   // the alcohol on a scale of 0 to 15%, with the ceiling at `cap`
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const X = (p) => x + p / 15 * w; c.fillStyle = 'rgba(122,83,32,.14)'; rr(x, y - 40, w, 80, 40); c.fill(); c.fillStyle = '#c8b060'; rr(x, y - 40, Math.max(80, X(cap * v) - x), 80, 40); c.fill();
  c.strokeStyle = '#d0262e'; c.lineWidth = 8; c.beginPath(); c.moveTo(X(cap), y - 70); c.lineTo(X(cap), y + 70); c.stroke(); c.fillStyle = 'rgba(208,38,46,.12)'; c.fillRect(X(cap), y - 40, x + w - X(cap), 80);
  c.fillStyle = K.bronze; [0, 5, 10, 15].forEach((p) => { c.fillRect(X(p) - 2, y + 46, 4, 16); txt(p + '°', X(p), y + 90, 30, { w: 800, col: K.bronze }); }); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!MU) return; const M = MU.mu, [cx, cy, s] = camEase([[0, 470, 330, 1.0], [T.lie - .3, 520, 320, 1.15]], t);
  drawMap(M, s, cx, cy, [['FRA', K.land2, '#8a6a3a', 2], ['FRA:Pays de la Loire', K.land, '#8a6a3a', 2], ['FRA/Loire-Atlantique', null, 'rgba(138,106,58,.5)', 1.5]]);
  c.save(); cam(cx, cy, s); riverLine((M.riv.Loire || []), io(seg(t, .1, T.loi + .6)), s, 9); c.restore();
  let [x, y] = mapAt(M, 'nantes', s, cx, cy); disc(x, y, 13); tag('Nantes', x + 20, y - 60, pop(t, T.nan - .2, .45), true, 36);
  const rv = M.riv.Loire || [[900, 250]], md = rv[Math.floor(rv.length * .45)]; [x, y] = atMap(md[0], md[1], s, cx, cy); tag('Loira', x, y - 50, pop(t, T.loi, .45), false, 32);
  [x, y] = atMap(90, 420, s, cx, cy); tag('Oceano Atlantico', Math.max(200, x), y, pop(t, T.atl - .2, .45), false, 32);
  slim(880, 1330, .75, pop(t, T.mus - .5, .45), 'Muscadet'); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); }
function shGrape(t) { bgPaper(t, .1); grapes(540, 800, 1.0 * Math.min(1.05, pop(t, S.grape + .05, .45)), MEL, Math.sin(t) * .03, 4); tag('Melon de Bourgogne', 540, 1200, pop(t, T.mel - .3, .45), true, 46); }
function shMoscato(t) { bgPaper(t, .1); slim(260, 960, .95, pop(t, S.moscato + .05, .45), 'Muscadet'); grapes(810, 860, .8 * Math.min(1.05, pop(t, T.mos - .5, .45)), MUS, -.05, 7);
  tag('Moscato', 810, 1180, pop(t, T.mos - .3, .45), false, 40); neq(540, 900, 100, pop(t, T.mos - .1, .45)); tag(TX.moscato, 540, 1400, pop(t, T.mos, .45), true, 40); }
function shSurlie(t) { bgPaper(t, .12); vat(370, 900, 1.0, pop(t, S.surlie + .05, .45), t, io(seg(t, T.fec - .3, T.mar + .3))); tag('fecce fini', 370, 1300, pop(t, T.fec - .1, .45), false, 34);
  calendarPage(800, 760, .62, pop(t, T.mar - .45, .45), '1', 'marzo'); tag('sur lie', 800, 1040, pop(t, T.sur - .2, .45), true, 44); tag(TX.surlie, 540, 1440, pop(t, T.mar + .2, .45), true, 30); }
function shRound(t) { bgPaper(t, .1); const kr = pop(t, T.rot - .4, .45); if (kr > 0) { c.save(); c.globalAlpha = Math.min(1, kr) * .9; c.strokeStyle = K.gold; c.lineWidth = 10; c.beginPath(); c.arc(540, 820, 330 * Math.min(1, kr), 0, 7); c.stroke(); c.restore(); }
  bubbleGlass(540, 900, 1.05, pop(t, S.round + .05, .45), t); const L = TX.round.split(' · '); tag(L[0], 540, 380, pop(t, T.rot - .2, .45), true, 40); tag(L[1], 540, 1300, pop(t, T.fri - .4, .45), false, 36); }
function shAlcohol(t) { bgPaper(t, .12); capBar(140, 900, 800, io(seg(t, S.alcohol + .15, T.g12 + .3)), pop(t, S.alcohol + .05, .45), 12); tag('12°', 140 + 800 * 12 / 15, 760, pop(t, T.g12 - .2, .45), true, 44);
  bubbleGlass(300, 600, .45, pop(t, T.leg - .4, .45), t); tag(TX.alcohol, 540, 1300, pop(t, T.g12, .45), true, 40); }
function shCrus(t) { sea(false); if (!MU) return; const M = MU.mu, [cx, cy, s] = camEase([[0, 560, 310, 1.4], [T.sev, 640, 320, 2.0]], t);
  drawMap(M, s, cx, cy, [['FRA', K.land2, '#8a6a3a', 2], ['FRA:Pays de la Loire', K.land, '#8a6a3a', 2], ['FRA/Loire-Atlantique', null, 'rgba(138,106,58,.5)', 1.5]]); c.save(); cam(cx, cy, s); riverLine(M.riv.Loire || [], 1, s, 9); c.restore();
  let [x, y] = mapAt(M, 'nantes', s, cx, cy); disc(x, y, 13); tag('Nantes', x - 10, y - 60, pop(t, S.crus + .1, .45), false, 32);
  [x, y] = mapAt(M, 'clisson', s, cx, cy); pin(x, y, pop(t, T.cli - .3, .45)); tag('Clisson', x + 40, y + 60, pop(t, T.cli - .2, .45), true, 34);
  [x, y] = mapAt(M, 'lepallet', s, cx, cy); pin(x, y, pop(t, T.pal - .4, .45)); tag('Le Pallet', x - 150, y + 10, pop(t, T.pal - .3, .45), true, 34);
  const kc = pop(t, T.set - .3, .45); if (kc > 0) { c.save(); c.globalAlpha = Math.min(1, kc); disc(860, 520, 130); txt('7', 860, 500, 120, { serif: true, w: 800, col: K.wine }); txt('cru', 860, 570, 34, { w: 800, col: K.bronze }); c.restore(); }
  tag(TX.crus, 540, 1470, pop(t, T.sev, .45), true, 32); vignette(); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#121a28'); g.addColorStop(1, '#22323e'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); moon(880, 760, 46);
  c.fillStyle = '#16283a'; c.fillRect(0, 1000, W, H - 1000); c.strokeStyle = 'rgba(220,230,240,.25)'; c.lineWidth = 4; for (let i = 0; i < 9; i++) { const yy = 1030 + i * 34, w = 40 + i * 24; c.beginPath(); c.moveTo(880 - w / 2 + Math.sin(t + i) * 8, yy); c.lineTo(880 + w / 2 + Math.sin(t + i) * 8, yy); c.stroke(); }
  glass(420, 1300, .8, '#f0f0c0', '#dcd890', .45, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.grape - .05, shGrape, 0, 1], [S.moscato - .05, shMoscato, 0, 1], [S.surlie - .05, shSurlie, 0, 1], [S.round - .05, shRound, 0, 1], [S.alcohol - .05, shAlcohol, 0, 1],
  [S.crus - .05, shCrus, 0, 0], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
