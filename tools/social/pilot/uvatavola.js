/* Reel "Table grapes or wine grapes?" (Dec 2026) — uses kit.js, uses art.js. Both are nearly always Vitis vinifera, but different
   varieties; table grapes: large berries, thin skins, often seedless; wine grapes: small berries, thick skins, seeds — and the skins hold
   colour, aromas and tannins; at harvest wine grapes are sweeter (about 24–26 °Brix against 17–19) and more acidic; table grapes would
   give a wine poor in colour, aroma and alcohol; wine grapes are edible, but full of seeds (Wine Folly, "Table grapes vs wine grapes";
   VinePair, "The difference between wine grapes and table grapes"). Everything is drawn. */
'use strict';
kitScenes(['hook', 'same', 'table', 'wine', 'skin', 'sugar', 'result', 'eat', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-cutting-grapes-with-secateurs.webp']]);
const T = {
  vin: wordT(LI('hook'), 'vino', .2), tav: wordT(LI('hook'), 'tavola', .95),
  spe: wordT(LI('same'), 'specie', .35), eur: wordT(LI('same'), 'europea', .55), var: wordT(LI('same'), 'varietà', .85),
  gra: wordT(LI('table'), 'grandi', .35), sot: wordT(LI('table'), 'sottile', .55), sem: wordT(LI('table'), 'semi', .97),
  pic: wordT(LI('wine'), 'piccoli', .4), sps: wordT(LI('wine'), 'spessa', .7), se2: wordT(LI('wine'), 'semi', .97),
  buc: wordT(LI('skin'), 'buccia', .3), col: wordT(LI('skin'), 'colore', .6), aro: wordT(LI('skin'), 'aromi', .75), tan: wordT(LI('skin'), 'tannini', .97),
  ven: wordT(LI('sugar'), 'vendemmia', .25), dol: wordT(LI('sugar'), 'dolce', .75), aci: wordT(LI('sugar'), 'acida', .97),
  ott: wordT(LI('result'), 'otterrebbe', .4), pov: wordT(LI('result'), 'povero', .55),
  man: wordT(LI('eat'), 'mangiare', .35), se3: wordT(LI('eat'), 'semi', .97),
  p2: wordT(LI('pay'), 'perfetta', .7),
};
const TAB = ['#d8e8a0', '#9ab850'], WIN = ['#5a4a7a', '#160a22'];
/* ---------- drawings ---------- */
function tbunch(x, y, s, k, t) {   // a table-grape bunch: few, big, pale berries
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.rotate(Math.sin(t * .8) * .03); c.strokeStyle = '#6b4a22'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -120); c.quadraticCurveTo(10, -150, 30, -160); c.stroke();
  const rows = [3, 4, 3, 3, 2, 1]; let yy = -90; rows.forEach((m, r) => { for (let i = 0; i < m; i++) { const xx = (i - (m - 1) / 2) * 50, g = c.createRadialGradient(xx - 10, yy - 12, 3, xx, yy, 30); g.addColorStop(0, TAB[0]); g.addColorStop(1, TAB[1]); c.fillStyle = g; c.beginPath(); c.ellipse(xx, yy, 24, 29, 0, 0, 7); c.fill();
    c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.arc(xx - 8, yy - 10, 6, 0, 7); c.fill(); } yy += 40; }); c.restore(); }
function wbunch(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * Math.min(k, 1.05), s * Math.min(k, 1.05)); grapes(0, 0, 1, WIN, Math.sin(t) * .03, 3); c.restore(); }
function seed(x, y, s, rot) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = '#8a5a2a'; c.beginPath(); c.moveTo(0, -22); c.quadraticCurveTo(16, 0, 0, 20); c.quadraticCurveTo(-16, 0, 0, -22); c.fill(); c.fillStyle = 'rgba(255,255,255,.25)'; c.beginPath(); c.ellipse(-3, -4, 3, 8, 0, 0, 7); c.fill(); c.restore(); }
function section(x, y, r, k, kind, hl) {   // a berry cut in half: 'table' thin skin, no seeds; 'wine' thick dark skin, seeds; hl highlights the skin
  if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z);
  if (kind === 'table') { c.fillStyle = TAB[1]; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.fillStyle = '#eef4c8'; c.beginPath(); c.arc(0, 0, r - 8, 0, 7); c.fill(); c.fillStyle = 'rgba(200,220,140,.5)'; c.beginPath(); c.arc(0, 0, r * .5, 0, 7); c.fill(); }
  else { c.fillStyle = WIN[1]; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.fillStyle = '#e8d8c0'; c.beginPath(); c.arc(0, 0, r - 26, 0, 7); c.fill(); [[-24, -10, .5], [22, -14, -.4], [0, 26, 1.5]].forEach(([a, b, rt]) => seed(a * r / 100, b * r / 100, r / 90, rt));
    if (hl > 0) { c.strokeStyle = `rgba(233,201,121,${Math.min(1, hl)})`; c.lineWidth = 10; c.beginPath(); c.arc(0, 0, r + 12, 0, 7); c.stroke(); } }
  c.restore(); }
function meterV(x, y, h, v, k, col) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x - 40, y - h, 80, h, 40); c.fill(); c.fillStyle = col; const hh = Math.max(80, h * v * Math.min(1, k)); rr(x - 40, y - hh, 80, hh, 40); c.fill(); c.restore(); }
function bowl(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); for (let i = 0; i < 5; i++) { c.save(); c.translate(-120 + i * 60, -40 - (i % 2) * 24); c.scale(.4, .4); grapes(0, 0, 1, WIN, 0, i); c.restore(); }
  c.fillStyle = '#e8e0d0'; c.beginPath(); c.moveTo(-200, -20); c.lineTo(200, -20); c.quadraticCurveTo(180, 120, 0, 130); c.quadraticCurveTo(-180, 120, -200, -20); c.fill(); c.strokeStyle = '#c8bca2'; c.lineWidth = 6; c.beginPath(); c.ellipse(0, -20, 200, 20, 0, 0, 7); c.stroke(); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .1); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 100); tbunch(300, 1060, 1.5, pop(t, .35, .5), t); wbunch(780, 1060, 1.25, pop(t, T.vin - .3, .45), t); const k = pop(t, T.tav - .5, .45); if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); txt('vs', 540, 1060, 70, { serif: true, w: 800, col: K.bronze }); c.restore(); } }
function shSame(t) { bgPaper(t, .1); c.save(); c.strokeStyle = '#6b4a22'; c.lineWidth = 18; c.lineCap = 'round'; c.beginPath(); c.moveTo(100, 760); c.quadraticCurveTo(540, 680, 980, 760); c.stroke(); c.restore(); vineLeaf(540, 640, .9, 0, 0);
  tbunch(300, 980, 1.2, 1, t); wbunch(780, 960, 1.05, 1, t); tag(TX.same, 540, 1350, pop(t, T.spe - .3, .45), true, 40); tag(TX.table, 300, 1250, pop(t, T.var - .5, .45), false, 34); tag(TX.wine, 780, 1250, pop(t, T.var - .4, .45), false, 34); }
function shTable(t) { bgPaper(t, .1); tbunch(260, 1000, 1.1, 1, t); section(700, 980, 220, pop(t, T.gra - .4, .45), 'table'); tag(TX.table, 540, 470, pop(t, S.table + .1, .45), true, 46); tag(TX.big, 540, 1380, pop(t, T.sot - .3, .45), false, 32); }
function shWine(t) { bgPaper(t, .1); wbunch(260, 1000, 1.05, 1, t); section(720, 980, 150, pop(t, T.pic - .4, .45), 'wine', 0); tag(TX.wine, 540, 470, pop(t, S.wine + .1, .45), true, 46); tag(TX.small, 540, 1380, pop(t, T.sps - .3, .45), false, 32); }
function shSkin(t) { bgPaper(t, .1); section(540, 900, 230, 1, 'wine', seg(t, T.buc - .3, T.buc + .4)); const L = TX.skin.split(' · ');
  [[200, 1340, T.col], [540, 1380, T.aro], [880, 1340, T.tan]].forEach(([x, y, a], i) => tag(L[i], x, y, pop(t, a - .3, .45), true, 40)); }
function shSugar(t) { bgPaper(t, .1); tbunch(260, 640, .7, 1, t); wbunch(780, 640, .65, 1, t); const k = io(seg(t, T.ven - .2, T.aci));
  meterV(200, 1300, 480, .55 * k, pop(t, T.ven - .3, .45), '#e9a23a'); meterV(320, 1300, 480, .4 * k, pop(t, T.ven - .3, .45), '#5aa84a'); meterV(720, 1300, 480, .85 * k, pop(t, T.dol - .4, .45), '#e9a23a'); meterV(840, 1300, 480, .7 * k, pop(t, T.aci - .4, .45), '#5aa84a');
  tag(TX.sweet, 780, 1380, pop(t, T.dol - .3, .45), true, 38, '#c8841a'); tag(TX.acid, 780, 1450, pop(t, T.aci - .3, .45), true, 38, '#3a8a3a'); }
function shResult(t) { bgPaper(t, .1); tbunch(260, 980, .9, 1, t); arrowLine(400, 980, 560, 980, seg(t, T.ott - .5, T.ott)); glass(760, 1180, 1, '#e8b8b8', '#d8a0a0', .55, t); tag(TX.poor, 760, 520, pop(t, T.pov - .3, .45), true, 46); }
function shEat(t) { bgPaper(t, .1); bowl(540, 1100, 1.4, pop(t, S.eat + .05, .45), t); for (let i = 0; i < 3; i++) { const k = pop(t, T.se3 - .5 + i * .12, .4); if (k > 0) seed(380 + i * 160, 720 + Math.sin(t * 2 + i) * 10, 2 * Math.min(k, 1.05), .3 * i); } }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#2e1a30'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); wbunch(540, 1250, 1.6, 1, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.same - .05, shSame, 0, 1], [S.table - .05, shTable, 0, 1], [S.wine - .05, shWine, 0, 1], [S.skin - .05, shSkin, 0, 1], [S.sugar - .05, shSugar, 0, 1],
  [S.result - .05, shResult, 0, 1], [S.eat - .05, shEat, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
