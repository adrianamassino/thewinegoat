/* Reel "Acidity: why some wines make your mouth water" (Dec 2026) — uses kit.js, uses art.js. Acidity makes the mouth water; almost all
   wines have a pH between 3 and 4 (lemon juice about 2, water 7); the main grape acids are tartaric and malic (malic, from Latin malum,
   "apple", is the acid of green apples); as grapes ripen acidity falls and sugar rises; cool climates keep more acidity; malolactic
   conversion turns malic into the softer lactic acid; acidity gives freshness and goes well with fatty food (Wine Folly "Understanding
   acidity in wine"; WSET Level 2/3 systematic approach). Everything is drawn. */
'use strict';
kitScenes(['hook', 'ph', 'acids', 'malic', 'ripe', 'climate', 'malo', 'food', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-winking-with-glass-of-red-wine.webp']]);
const T = {
  acq: wordT(LI('hook'), 'lacquolina', .45), aci: wordT(LI('hook'), 'acidità', .95),
  ph: wordT(LI('ph'), 'ph', .7), tre: wordT(LI('ph'), '3', .88),
  tar: wordT(LI('acids'), 'tartarico', .8), mal: wordT(LI('acids'), 'malico', .97),
  mel: wordT(LI('malic'), 'mele', .8),
  mat: wordT(LI('ripe'), 'matura', .3), sce: wordT(LI('ripe'), 'scende', .6), sal: wordT(LI('ripe'), 'sale', .95),
  fre: wordT(LI('climate'), 'freschi', .15), con: wordT(LI('climate'), 'conserva', .3), nor: wordT(LI('climate'), 'nord', .8),
  mlo: wordT(LI('malo'), 'malolattica', .3), lat: wordT(LI('malo'), 'lattico', .75), mor: wordT(LI('malo'), 'morbido', .95),
  fr2: wordT(LI('food'), 'fresco', .4), gra: wordT(LI('food'), 'grassi', .95),
  p2: wordT(LI('pay'), 'vino', .95),
};
const WH = ['#f1edb8', '#ddd38a'];
/* ---------- drawings ---------- */
function mouth(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#c8485a'; c.beginPath(); c.moveTo(-120, 0); c.quadraticCurveTo(-60, -60, 0, -34); c.quadraticCurveTo(60, -60, 120, 0); c.quadraticCurveTo(0, 90, -120, 0); c.fill();
  c.strokeStyle = '#8a2232'; c.lineWidth = 7; c.beginPath(); c.moveTo(-110, 2); c.quadraticCurveTo(0, 30, 110, 2); c.stroke(); for (let i = 0; i < 3; i++) { const ph = (t * .7 + i / 3) % 1; drop2(-60 + i * 60, 60 + ph * 120, 1 - ph); } c.restore(); }
function drop2(x, y, a) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.fillStyle = '#7ab8e0'; c.beginPath(); c.moveTo(x, y - 22); c.quadraticCurveTo(x + 16, y, x, y + 14); c.quadraticCurveTo(x - 16, y, x, y - 22); c.fill(); c.restore(); }
function lemon(x, y, s, k, rot = 0) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#f2d23a'; c.beginPath(); c.ellipse(0, 0, 90, 64, 0, 0, 7); c.fill();
  c.beginPath(); c.ellipse(96, 0, 14, 12, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(-96, 0, 14, 12, 0, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(-26, -24, 30, 12, -.3, 0, 7); c.fill(); c.restore(); }
function appleG(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); const g = c.createRadialGradient(-30, -30, 10, 0, 0, 120); g.addColorStop(0, '#c4e26a'); g.addColorStop(1, '#6a9a2a'); c.fillStyle = g;
  c.beginPath(); c.moveTo(0, -70); c.bezierCurveTo(60, -110, 130, -60, 120, 20); c.bezierCurveTo(110, 100, 50, 120, 0, 100); c.bezierCurveTo(-50, 120, -110, 100, -120, 20); c.bezierCurveTo(-130, -60, -60, -110, 0, -70); c.fill();
  c.strokeStyle = '#5a3d22'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -70); c.lineTo(8, -120); c.stroke(); vineLeaf(40, -118, .32, 0, .8); c.restore(); }
function phBar(x, y, w, k, t) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const cols = ['#d83a2a', '#e8602a', '#f0902a', '#f2c02a', '#e2d23a', '#b8d23a', '#7ac43a', '#3aaa5a', '#2a9a8a', '#2a7ab8', '#3a5ab8', '#5a3ab0', '#6a2a9a', '#5a1a7a', '#4a0a5a'];
  const sw = w / 15; cols.forEach((col, i) => { c.fillStyle = col; rr(x - w / 2 + i * sw, y - 40, sw - 4, 80, 10); c.fill(); txt(String(i), x - w / 2 + i * sw + sw / 2 - 2, y + 82, 30, { w: 700, col: K.bronze }); }); c.restore(); }
function bracket(x1, x2, y, k, col = K.wine) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = col; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y + 30); c.lineTo(x1, y); c.lineTo(x2, y); c.lineTo(x2, y + 30); c.stroke(); c.restore(); }
function acidDisc(x, y, k, name, col) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); disc(0, 0, 150, { bg: col }); c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 10; c.lineJoin = 'round';
  c.beginPath(); for (let i = 0; i < 6; i++) { const an = i / 6 * 6.28 + .52; c.lineTo(Math.cos(an) * 64, Math.sin(an) * 64 - 18); } c.closePath(); c.stroke(); c.beginPath(); c.moveTo(64 * Math.cos(.52), 64 * Math.sin(.52) - 18); c.lineTo(110, 40); c.moveTo(-64 * Math.cos(.52), 64 * Math.sin(.52) - 18); c.lineTo(-110, 40); c.stroke();
  c.restore(); tag(name, x, y + 200, k, true, 42); }
function chart(x, y, w, h, k, t, a = 1) {   // acidity falls, sugar rises, as the grapes ripen; a: the axes' opacity
  if (a <= 0) return; c.save(); c.globalAlpha = Math.min(1, a); c.strokeStyle = K.bronze; c.lineWidth = 6; c.beginPath(); c.moveTo(x, y - h); c.lineTo(x, y); c.lineTo(x + w, y); c.stroke();
  const p = Math.min(1, k), n = 30, m = Math.round(n * p); [['#3aaa5a', (u) => y - h * (.9 - .65 * u)], ['#b3262e', (u) => y - h * (.12 + .7 * u * u)]].forEach(([col, f]) => { c.strokeStyle = col; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); for (let i = 0; i <= m; i++) { const u = i / n; i ? c.lineTo(x + u * w, f(u)) : c.moveTo(x, f(0)); } c.stroke(); });
  c.restore(); }
function milk(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#fbfbf6'; c.strokeStyle = '#c8ccd4'; c.lineWidth = 8;
  c.beginPath(); c.moveTo(-60, -110); c.lineTo(60, -110); c.lineTo(60, -70); c.lineTo(90, -30); c.lineTo(90, 150); c.lineTo(-90, 150); c.lineTo(-90, -30); c.lineTo(-60, -70); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#6aa6d6'; rr(-70, -150, 140, 44, 12); c.fill(); c.fillStyle = '#e8f0fa'; rr(-70, 20, 160, 70, 10); c.fill(); c.restore(); }
function cheese(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#f2c84a'; c.beginPath(); c.moveTo(-150, 60); c.lineTo(150, 60); c.lineTo(150, -20); c.lineTo(-150, -90); c.closePath(); c.fill();
  c.fillStyle = '#e0b43a'; c.beginPath(); c.moveTo(-150, -90); c.lineTo(150, -20); c.lineTo(150, -6); c.lineTo(-150, -76); c.fill(); c.fillStyle = '#d9a42a'; [[-60, 10, 18], [40, 30, 14], [90, -4, 10], [-110, -30, 12]].forEach(([a, b, r]) => { c.beginPath(); c.arc(a, b, r, 0, 7); c.fill(); }); c.restore(); }
function lvlBar(x, y, h, v, k, col, lab) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x - 40, y - h, 80, h, 20); c.fill(); c.fillStyle = col; const hh = h * v * Math.min(1, k); rr(x - 40, y - hh, 80, hh, 20); c.fill(); c.restore(); if (lab) txt(lab, x, y + 44, 30, { w: 700, col: K.bronze }); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .1); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); glass(330, 1250, 1.1, WH[0], WH[1], .7, t * Math.min(1, pop(t, .3, .5))); mouth(760, 1000, 1.25, pop(t, T.acq - .5, .45), t); lemon(780, 1400, .9, pop(t, T.aci - .5, .45), -.3); }
function shPh(t) { bgPaper(t, .1); phBar(540, 980, 960, pop(t, S.ph + .05, .5), t); const sw = 960 / 15, X = (v) => 540 - 480 + v * sw + sw / 2 - 2;
  bracket(X(3), X(4), 880, pop(t, T.tre - .5, .45)); tag(TX.ph, (X(3) + X(4)) / 2, 790, pop(t, T.tre - .4, .45), true, 50); glass((X(3) + X(4)) / 2, 700, .45 * Math.min(1, pop(t, T.tre - .4, .45)), WH[0], WH[1], .7, t);
  lemon(X(2), 1240, .7, pop(t, T.ph - .2, .45)); tag(TX.lemon, X(2), 1340, pop(t, T.ph, .45), false, 34); const wk = pop(t, T.ph + .2, .45); if (wk > 0) { c.save(); c.translate(X(7), 1230); c.scale(Math.min(wk, 1.05), Math.min(wk, 1.05)); drop2(0, 0, 1); c.scale(3, 3); drop2(0, 0, 1); c.restore(); } tag(TX.water, X(7), 1340, wk, false, 34); }
function shAcids(t) { bgPaper(t, .1); const gk = pop(t, S.acids + .05, .45); if (gk > 0) { c.save(); c.translate(540, 640); c.scale(1.45 * Math.min(gk, 1.05), 1.45 * Math.min(gk, 1.05)); grapes(0, 0, 1, GR.white, Math.sin(t) * .04, 3); c.restore(); }
  const ta = pop(t, T.tar - .4, .45), ma = pop(t, T.mal - .4, .45);   // two '?' wait where the two acids will appear
  if (ta <= 0) qmark(290, 1150, 110, pop(t, S.acids + .35, .45)); if (ma <= 0) qmark(790, 1150, 110, pop(t, S.acids + .5, .45));
  acidDisc(290, 1150, ta, TX.tart, '#b07ac0'); acidDisc(790, 1150, ma, TX.mal, '#7aa83a'); }
function shMalic(t) { bgPaper(t, .1); acidDisc(300, 900, pop(t, S.malic + .05, .45), TX.mal, '#7aa83a'); arrowLine(470, 900, 610, 900, seg(t, T.mel - .9, T.mel - .4)); appleG(790, 880, 1.25, pop(t, T.mel - .5, .45)); tag(TX.apple, 790, 1100, pop(t, T.mel - .2, .45), true, 44); }
function shRipe(t) { bgPaper(t, .1); const u = seg(t, S.ripe + .1, CE.ripe - .2); chart(170, 1180, 740, 560, Math.max(.02, u), t, pop(t, S.ripe + .02, .4));
  const gk = pop(t, S.ripe + .05, .45); if (gk > 0) { const col = u < .5 ? GR.white : GR.red; c.save(); c.translate(820, 470); c.scale(.85 * Math.min(gk, 1.05), .85 * Math.min(gk, 1.05)); grapes(0, 0, 1, col, 0, 2); c.restore(); }
  tag(TX.acid, 330, 600, pop(t, T.sce - .4, .45), true, 40); tag(TX.sugar, 780, 1270, pop(t, T.sal - .4, .45), true, 40); }
function shClimate(t) { bgPaper(t, .1); const lk = pop(t, S.climate + .05, .45), rk = pop(t, S.climate + .3, .45);
  if (lk > 0) { cloud(290, 560, 1.4, t); snowflake(200, 680, 30, Math.min(1, lk), '#9ac4e6'); } if (rk > 0) sun(790, 560, 80, t);
  [[290, GR.white, lk, .85, TX.cool], [790, GR.red, rk, .45, TX.warm]].forEach(([x, col, k, v, lab]) => { if (k > 0) { c.save(); c.translate(x, 900); c.scale(.5 * Math.min(k, 1.05), .5 * Math.min(k, 1.05)); grapes(0, 0, 1, col, 0, 2); c.restore(); }
    lvlBar(x, 1360, 300, v, pop(t, T.con - .3, .45), '#3aaa5a', ''); tag(lab, x, 1120, k, true, 40); }); txt(TX.acid, 540, 1250, 36, { w: 800, col: K.bronze }); }
function shMalo(t) { bgPaper(t, .1); appleG(260, 940, .95, pop(t, S.malo + .05, .45)); tag(TX.mal, 260, 1120, pop(t, S.malo + .1, .45), false, 38); arrowLine(420, 940, 620, 940, seg(t, T.mlo - .2, T.lat - .3));
  milk(800, 940, 1.05, pop(t, T.lat - .5, .45)); tag(TX.lac, 800, 1170, pop(t, T.lat - .2, .45), false, 38); tag(TX.malo, 540, 520, pop(t, T.mlo - .3, .45), true, 42); tag(TX.soft, 540, 1330, pop(t, T.mor - .4, .45), true, 46); }
function shFood(t) { bgPaper(t, .1); glass(320, 1150, 1.05, WH[0], WH[1], .7, t); cheese(770, 1080, 1.1, pop(t, T.gra - .5, .45)); tag(TX.fresh, 320, 560, pop(t, T.fr2 - .3, .45), true, 46); tag(TX.fat, 770, 1250, pop(t, T.gra - .3, .45), true, 44);
  const hk = pop(t, T.gra - .1, .45); if (hk > 0) { c.save(); c.translate(545, 900); c.scale(Math.min(hk, 1.05), Math.min(hk, 1.05)); c.fillStyle = K.wine; c.beginPath(); c.moveTo(0, 30); c.bezierCurveTo(-60, -10, -40, -70, 0, -40); c.bezierCurveTo(40, -70, 60, -10, 0, 30); c.fill(); c.restore(); } }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#10221a'); g.addColorStop(1, '#2a4a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 24; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(540, 1300, 1.15, WH[0], WH[1], .7, t); lemon(800, 1500, .7, 1, -.3); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.ph - .05, shPh, 0, 1], [S.acids - .05, shAcids, 0, 1], [S.malic - .05, shMalic, 0, 1], [S.ripe - .05, shRipe, 0, 1], [S.climate - .05, shClimate, 0, 1],
  [S.malo - .05, shMalo, 0, 1], [S.food - .05, shFood, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
