/* Reel "Moscato di Scanzo: Italy's smallest DOCG" (Dec 2026) — uses kit.js, uses art.js. From the production rules (Scanzo o Moscato di
   Scanzo DOCG): only the comune of Scanzorosciate (province of Bergamo), flat land excluded; 100% Moscato di Scanzo; the grapes dry for at least
   21 days, to at least 280 g/l of sugar; at least two years of ageing; at least 17% vol in total; bottles of at most 750 ml; DOC 2002, DOCG
   2009. "Italy's smallest DOCG", about 12 ha in 2023, a black Moscato (Italian Wine Central). Map from Natural Earth (public domain);
   everything else is drawn. */
'use strict';
kitScenes(['hook', 'where', 'size', 'grape', 'drying', 'aging', 'alc', 'bottle', 'docg', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-beret-with-magnifying-glass.webp'], ['map', 'tools/social/pilot/scanzomap.js']]);
let SZ = null; KIT.after = () => { SZ = mapP(window.SCANZOMAP); };
const T = {
  pic: wordT(LI('hook'), 'piccola', .25), com: wordT(LI('hook'), 'comune', .6), sca: wordT(LI('hook'), 'scanzo', .97),
  scz: wordT(LI('where'), 'scanzorosciate', .15), col: wordT(LI('where'), 'colline', .35), ber: wordT(LI('where'), 'bergamo', .6), pia: wordT(LI('where'), 'pianura', .85),
  poc: wordT(LI('size'), 'pochissimi', .35), doz: wordT(LI('size'), 'dozzina', .75),
  sol: wordT(LI('grape'), 'sola', .3), ner: wordT(LI('grape'), 'nera', .97),
  d21: wordT(LI('drying'), '21', .3), zuc: wordT(LI('drying'), 'zucchero', .55), g280: wordT(LI('drying'), '280', .8),
  due: wordT(LI('aging'), 'due', .5), usc: wordT(LI('aging'), 'uscire', .97),
  pot: wordT(LI('alc'), 'potente', .3), a17: wordT(LI('alc'), '17', .65),
  bot: wordT(LI('bottle'), 'bottiglie', .2), c75: wordT(LI('bottle'), '75', .8),
  y02: wordT(LI('docg'), '2002', .35), y09: wordT(LI('docg'), '2009', .97),
  p2: wordT(LI('pay'), 'grande', .55),
};
const MOS = ['#5a1a4a', '#1a0414'], SWEET = ['#7a1a3a', '#2a0410'];
/* ---------- drawings ---------- */
function dbunch(x, y, s, k, t, d = 0, n = 3) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05) * (1 - .15 * d); c.scale(z, z); grapes(0, 0, 1, MOS, Math.sin(t * .8 + n) * .03, n); c.restore(); }
function tiles(x, y, n, k, cols = 4) {   // n vineyard plots, one hectare each
  for (let i = 0; i < n; i++) { const kk = seg(k, i / n * .7, i / n * .7 + .3); if (kk <= 0) continue; const xx = x + (i % cols) * 170, yy = y + Math.floor(i / cols) * 150; c.save(); c.globalAlpha = kk; c.fillStyle = '#9ab86a'; rr(xx - 70, yy - 60, 140, 120, 16); c.fill();
    c.strokeStyle = '#5f7a3a'; c.lineWidth = 6; for (let j = 0; j < 4; j++) { c.beginPath(); c.moveTo(xx - 55, yy - 40 + j * 26); c.lineTo(xx + 55, yy - 40 + j * 26); c.stroke(); } c.restore(); } }
function crate(x, y, s, k, t, d) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#b07a42'; rr(-200, 0, 400, 110, 14); c.fill(); c.strokeStyle = '#7a5232'; c.lineWidth = 6; [30, 70].forEach((yy) => { c.beginPath(); c.moveTo(-200, yy); c.lineTo(200, yy); c.stroke(); }); c.restore();
  [-120, 0, 120].forEach((a, i) => dbunch(x + a * s, y - 40 * s, .42 * s, k, t, d, i + 2)); }
function meterH(x, y, w, v, k, col, lab, ticks) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x, y - 40, w, 80, 40); c.fill(); c.fillStyle = col; rr(x, y - 40, Math.max(80, w * v), 80, 40); c.fill();
  if (ticks) ticks.forEach(([u, s]) => { c.fillStyle = K.bronze; c.fillRect(x + w * u - 2, y + 44, 4, 18); txt(s, x + w * u, y + 86, 30, { w: 800, col: K.bronze }); }); c.restore(); if (lab) tag(lab, x + w / 2, y - 100, k, true, 40); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 92); const k = pop(t, T.pic - .3, .45);
  if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = '#9ab86a'; c.beginPath(); c.arc(540, 1080, 26, 0, 7); c.fill(); c.restore(); } magnifier(540, 1080, 200 * Math.min(1, k), k); dbunch(540, 1085, .28, pop(t, T.com - .3, .45), t, 0, 3); }
function shWhere(t) { sea(false); if (!SZ) return; const M = SZ.bg, cm = camEase([[0, 500, 413, 1.0], [T.ber - .5, 450, 440, 1.6]], t), [cx, cy, s] = cm;
  drawMap(M, s, cx, cy, [['CHE', K.land2, '#b49a6c', 2], ['ITA', K.land, '#8a6a3a', 2], ['ITA/Lecco', null, 'rgba(138,106,58,.5)', 1.5], ['ITA/Brescia', null, 'rgba(138,106,58,.5)', 1.5], ['ITA/Milano', null, 'rgba(138,106,58,.5)', 1.5],
    ['ITA/Bergamo', `rgba(140,42,79,${.1 + .3 * seg(t, T.ber - .4, T.ber)})`, K.wine, 2.5]]);
  const [x, y] = mapAt(M, 'scanzo', s, cx, cy); pin(x, y, pop(t, T.scz - .3, .45)); tag('Scanzorosciate', x + 40, y - 96, pop(t, T.scz - .2, .45), true, 38); const [bx, by] = mapAt(M, 'bergamo', s, cx, cy), kb = pop(t, T.ber - .3, .45);
  if (kb > 0) { disc(bx, by, 12, { fill: K.bronze }); tag('Bergamo', bx - 90, by + 50, kb, false, 34); } tag(TX.flat, 540, 1470, pop(t, T.pia - .3, .45), true, 44); vignette(); }
function shSize(t) { bgPaper(t, .1); tiles(290, 700, 12, io(seg(t, S.size + .05, S.size + 1.3))); tag(TX.ha, 540, 1350, pop(t, T.doz - .3, .45), true, 50); }
function shGrape(t) { bgPaper(t, .12); dbunch(540, 1050, 1.5, pop(t, S.grape + .05, .45), t, 0, 4); tag(TX.grape, 540, 1420, pop(t, T.ner - .5, .45), true, 46); tag('Moscato di Scanzo', 540, 520, pop(t, T.sol - .2, .45), false, 46); }
function shDrying(t) { bgPaper(t, .16); const d = io(seg(t, S.drying, T.g280)); crate(330, 1000, 1.05, pop(t, S.drying + .05, .45), t, d); calendarPage(820, 680, .5, pop(t, T.d21 - .4, .45), '21', TX.days);
  meterH(170, 1380, 740, .9 * io(seg(t, T.zuc - .2, T.g280 + .2)), pop(t, T.zuc - .4, .45), K.gold, TX.g280, [[.9, '280']]); }
function shAging(t) { bgPaper(t, .1); const kh = pop(t, S.aging + .05, .45); if (kh > 0) { c.save(); c.globalAlpha = Math.min(1, kh); hourglass(360, 1050, 1.6 * Math.min(kh, 1.05), seg(t, S.aging, S.alc)); c.restore(); }
  calendarPage(780, 1000, .6, pop(t, T.due - .4, .45), '2', TX.years); tag(TX.y2, 540, 1430, pop(t, T.usc - .5, .45), true, 46); }
function shAlc(t) { bgPaper(t, .12); glass(300, 1120, .85 * Math.min(1.05, pop(t, S.alc + .05, .45)), SWEET[0], SWEET[1], .45, t);
  meterH(480, 1080, 480, (17 / 20) * io(seg(t, T.a17 - .4, T.a17 + .3)), pop(t, T.pot - .3, .45), K.wine, TX.alc, [[.75, '15'], [.85, '17']]); }
function shBottle(t) { bgPaper(t, .12); bottleB(400, 1100, 1.0, pop(t, T.bot - .4, .45), { glass: '#2a0a1a', label: '#f2e6c8', band: K.wine }); const k = pop(t, T.c75 - .4, .45);
  if (k > 0) { c.save(); c.translate(780, 980); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); txt('≤ 75 cl', 0, 0, 110, { serif: true, w: 800, col: K.wine }); c.restore(); } tag(TX.b75, 540, 1430, pop(t, T.c75 - .2, .45), true, 42); }
function shDocg(t) { bgPaper(t, .12); bottleB(540, 1120, 1.2, pop(t, S.docg + .05, .45), { glass: '#2a0a1a', label: '#f2e6c8', band: K.gold });
  stamp(TX.doc, 300, 640, pop(t, T.y02 - .25, .4), -.14); stamp(TX.docg, 780, 780, pop(t, T.y09 - .25, .4), .1, K.wine); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(540, 1250, .8, SWEET[0], SWEET[1], .45, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.where - .05, shWhere, 0, 0], [S.size - .05, shSize, 0, 1], [S.grape - .05, shGrape, 0, 1], [S.drying - .05, shDrying, 0, 1], [S.aging - .05, shAging, 0, 1],
  [S.alc - .05, shAlc, 0, 1], [S.bottle - .05, shBottle, 0, 1], [S.docg - .05, shDocg, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
