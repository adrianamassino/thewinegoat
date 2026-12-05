/* Reel "Barbera: high acidity, low tannin" (Dec 2026) — uses kit.js, uses art.js. Barbera: deep colour, full body, low tannins, high
   acidity; in 2000 the third most-planted red grape in Italy, after Sangiovese and Montepulciano; young wines smell of fresh red cherries and
   blackberries; many producers use toasted oak barrels, adding vanilla and ageing potential; century-old vines still exist (Wikipedia,
   "Barbera"). Barbera d'Asti: DOC 1970, DOCG 2008, province of Asti and part of Alessandria, at least 90% Barbera; intense ruby turning
   garnet with age; Nizza DOCG since 2014, at least 18 months of ageing, 6 in wood (langhe.net, "Barbera d'Asti DOCG"). Map from Natural Earth
   (public domain); everything else is drawn. */
'use strict';
kitScenes(['hook', 'rank', 'color', 'fruit', 'asti', 'area', 'nizza', 'oak', 'old', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-burgundy-hat-with-grape-basket.webp'], ['map', 'tools/social/pilot/barberamap.js']]);
let BM = null; KIT.after = () => { BM = mapP(window.BARBERAMAP); };
const T = {
  aci: wordT(LI('hook'), 'acidità', .45), tan: wordT(LI('hook'), 'tannino', .75), bar: wordT(LI('hook'), 'barbera', .97),
  ter: wordT(LI('rank'), 'terzo', .3), san: wordT(LI('rank'), 'sangiovese', .75), mon: wordT(LI('rank'), 'montepulciano', .97),
  rub: wordT(LI('color'), 'rubino', .3), ann: wordT(LI('color'), 'anni', .65), gra: wordT(LI('color'), 'granato', .97),
  gio: wordT(LI('fruit'), 'giovane', .2), cil: wordT(LI('fruit'), 'ciliegia', .6), mor: wordT(LI('fruit'), 'more', .97),
  das: wordT(LI('asti'), 'dasti', .5), y70: wordT(LI('asti'), '1970', .7), y08: wordT(LI('asti'), '2008', .97),
  ast: wordT(LI('area'), 'asti', .25), ale: wordT(LI('area'), 'alessandria', .55), p90: wordT(LI('area'), '90', .8),
  y14: wordT(LI('nizza'), '2014', .1), niz: wordT(LI('nizza'), 'nizza', .35), dic: wordT(LI('nizza'), 'diciotto', .7), leg: wordT(LI('nizza'), 'legno', .97),
  bot: wordT(LI('oak'), 'botti', .3), tos: wordT(LI('oak'), 'tostato', .45), van: wordT(LI('oak'), 'vaniglia', .75), lon: wordT(LI('oak'), 'longevità', .97),
  vig: wordT(LI('old'), 'viti', .5), cen: wordT(LI('old'), 'cento', .9),
  p2: wordT(LI('pay'), 'generosa', .5),
};
const BAR = ['#3a2050', '#120a22'], RUBY = ['#8a0c2e', '#3a0414'], GARNET = ['#8a2a20', '#3a0c08'], SAN = ['#5a1a3a', '#1e0612'];
/* ---------- drawings ---------- */
function bbunch(x, y, s, k, t, n = 3, cols = BAR) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(0, 0, 1, cols, Math.sin(t * .8 + n) * .03, n); c.restore(); }
function lerpC(a, b, u) { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], u))).join(',')})`; }
function meterV(x, base, h, v, k, col) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x - 45, base - h, 90, h, 45); c.fill(); c.fillStyle = col; const hh = Math.max(90, h * v); rr(x - 45, base - hh, 90, hh, 45); c.fill(); c.restore(); }
function block(x, y, w, h, k, num, col) { if (k <= 0) return; const hh = h * io(Math.min(1, k)); c.save(); c.fillStyle = col; rr(x - w / 2, y - hh, w, hh, 14); c.fill(); if (hh > 80) txt(num, x, y - hh + 70, 76, { serif: true, w: 800, col: '#fffaf0' }); c.restore(); }
function drop(x, y, r, k, col) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = col; c.beginPath(); c.moveTo(0, -r * 1.4); c.bezierCurveTo(r * .9, -r * .3, r, r * .9, 0, r); c.bezierCurveTo(-r, r * .9, -r * .9, -r * .3, 0, -r * 1.4); c.fill();
  c.fillStyle = 'rgba(255,255,255,.3)'; c.beginPath(); c.ellipse(-r * .35, -r * .1, r * .14, r * .3, .3, 0, 7); c.fill(); c.restore(); }
function oldVine(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = '#6b4a2a'; c.lineCap = 'round'; c.lineWidth = 46;
  c.beginPath(); c.moveTo(0, 260); c.bezierCurveTo(-50, 140, 50, 70, -10, -40); c.bezierCurveTo(-50, -110, 40, -150, 80, -180); c.stroke(); c.lineWidth = 20; c.beginPath(); c.moveTo(-10, -40); c.quadraticCurveTo(-110, -90, -170, -170); c.stroke();
  c.strokeStyle = 'rgba(40,25,10,.35)'; c.lineWidth = 5; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(-14 + (i % 2) * 18, 230 - i * 50); c.quadraticCurveTo(0, 210 - i * 50, 14 - (i % 2) * 20, 190 - i * 50); c.stroke(); }
  [[80, -200, .3], [-170, -190, -.4], [20, -230, 0], [-80, -150, .2]].forEach(([a, b, r]) => vineLeaf(a, b, .5, 0, r)); c.restore(); }
function cityDot(M, p, n, s, cx, cy, dx = 0, dy = -46) { const [x, y] = mapAt(M, p, s, cx, cy); disc(x, y, 10, { fill: K.bronze }); tag(n, x + dx, y + dy, 1, false, 30); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); bbunch(300, 1060, 1.1, pop(t, .35, .5), t, 4);
  meterV(650, 1330, 560, .9 * io(seg(t, T.aci - .3, T.aci + .4)), pop(t, T.aci - .5, .45), K.wine); tag(TX.acid, 650, 1420, pop(t, T.aci - .3, .45), true, 34);
  meterV(900, 1330, 560, .16 * io(seg(t, T.tan - .3, T.tan + .3)), pop(t, T.tan - .5, .45), K.gold); tag(TX.tann, 900, 1495, pop(t, T.tan - .3, .45), false, 34); }
function shRank(t) { bgPaper(t, .12); const base = 1380, k3 = pop(t, S.rank + .05, .5), k1 = pop(t, T.san - .4, .5), k2 = pop(t, T.mon - .4, .5);
  block(540, base, 270, 440, k1, '1', '#c9a646'); block(270, base, 270, 330, k2, '2', '#b8b8c0'); block(810, base, 270, 240, k3, '3', K.wine);
  bbunch(540, 860, .48, k1, t, 2, SAN); tag('Sangiovese', 540, 1250, k1, false, 30); bbunch(270, 970, .48, k2, t, 3, SAN); tag('Montepulciano', 270, 1290, k2, false, 28);
  bbunch(810, 1060, .5, k3, t, 4); tag('Barbera', 810, 1310, k3, true, 32); tag(TX.rank, 540, 470, pop(t, T.ter - .35, .45), true, 40); }
function shColor(t) { bgPaper(t, .1); const u = io(seg(t, T.ann - .3, T.gra)); glass(330, 1150, 1.05 * Math.min(1.05, pop(t, S.color + .05, .45)), lerpC(RUBY[0], GARNET[0], u), lerpC(RUBY[1], GARNET[1], u), .6, t);
  drop(790, 760, 80, pop(t, T.rub - .4, .45), RUBY[0]); tag('rubino', 790, 900, pop(t, T.rub - .3, .45), false, 34); drop(790, 1120, 80, pop(t, T.gra - .45, .45), GARNET[0]); tag('granato', 790, 1260, pop(t, T.gra - .35, .45), false, 34);
  arrowLine(790, 930, 790, 1000, seg(t, T.ann - .3, T.ann + .2), K.gold, 8); tag(TX.color, 540, 470, pop(t, T.rub - .2, .45), true, 42); }
function shFruit(t) { bgPaper(t, .1); glass(300, 1150, 1.0 * Math.min(1.05, pop(t, S.fruit + .05, .45)), RUBY[0], RUBY[1], .6, t);
  aromaDisc('cherry', 790, 760, pop(t, T.cil - .45, .45), null, { r: 115 }); aromaDisc('blackberry', 790, 1070, pop(t, T.mor - .45, .45), null, { r: 105 }); tag(TX.fruit, 540, 470, pop(t, T.gio - .2, .45), true, 44); }
function pmMap(t, layers, cam) { sea(false); if (!BM) return null; const M = BM.pm, [cx, cy, s] = cam || [500, 390, 1.0];
  drawMap(M, s, cx, cy, [['FRA', K.land2, '#b49a6c', 2], ['CHE', K.land2, '#b49a6c', 2], ['ITA', K.land, '#8a6a3a', 2], ['ITA:Piemonte', 'rgba(201,166,70,.12)', '#8a6a3a', 2], ['ITA/Cuneo', null, 'rgba(138,106,58,.5)', 1.5], ['ITA/Turin', null, 'rgba(138,106,58,.5)', 1.5], ...layers]);
  c.save(); cam_(cx, cy, s); riverLine(M.riv.Tanaro || [], .9, s, 5); riverLine(M.riv.Po || [], .9, s, 6); c.restore(); return { M, cx, cy, s }; }
function cam_(cx, cy, s) { cam(cx, cy, s); }
function shAsti(t) { const ka = seg(t, T.das - .4, T.das), m = pmMap(t, [['ITA/Asti', `rgba(140,42,79,${.1 + .4 * ka})`, K.wine, 2.5], ['ITA/Alessandria', null, 'rgba(138,106,58,.6)', 1.5]]); if (!m) return;
  const { M, cx, cy, s } = m; cityDot(M, 'torino', 'Torino', s, cx, cy); const [x, y] = mapAt(M, 'asti', s, cx, cy), k = pop(t, T.das - .3, .45); if (k > 0) { pin(x, y, k); tag('Asti', x, y - 92, k, true, 34); }
  stamp(TX.doc, 300, 450, pop(t, T.y70 - .3, .4), -.1); stamp(TX.docg, 780, 450, pop(t, T.y08 - .3, .4), .08, K.wine); tag(TX.asti, 540, 1470, pop(t, S.asti + .15, .45), true, 46); vignette(); }
function shArea(t) { const ka = seg(t, T.ale - .4, T.ale), m = pmMap(t, [['ITA/Asti', 'rgba(140,42,79,.45)', K.wine, 2.5], ['ITA/Alessandria', `rgba(140,42,79,${.05 + .3 * ka})`, K.wine, 2]]); if (!m) return;
  const { M, cx, cy, s } = m; [['asti', 'Asti', S.area + .05], ['alessandria', 'Alessandria', T.ale - .3]].forEach(([p, n, a]) => { const [x, y] = mapAt(M, p, s, cx, cy), k = pop(t, a, .45); if (k > 0) { pin(x, y, k); tag(n, x, y - 92, k, true, 32); } });
  bbunch(540, 1180, .5, pop(t, T.p90 - .5, .45), t, 3); tag(TX.min90, 540, 1470, pop(t, T.p90 - .35, .45), true, 44); vignette(); }
function shNizza(t) { const kz = camEase([[0, 500, 390, 1.0], [S.nizza + .2, 530, 420, 1.9]], t), m = pmMap(t, [['ITA/Asti', 'rgba(140,42,79,.3)', K.wine, 2.5], ['ITA/Alessandria', null, 'rgba(138,106,58,.6)', 1.5]], kz); if (!m) return;
  const { M, cx, cy, s } = m, [x, y] = mapAt(M, 'nizza', s, cx, cy), k = pop(t, T.niz - .35, .45); if (k > 0) { c.save(); c.globalAlpha = .35 * Math.min(1, k); c.fillStyle = K.wine; c.beginPath(); c.arc(x, y, 90, 0, 7); c.fill(); c.restore(); pin(x, y, k); tag('Nizza Monferrato', x, y - 92, k, true, 32); }
  stamp(TX.nizza, 540, 560, pop(t, T.y14 - .2, .4), .06, K.wine); const kh = pop(t, T.dic - .4, .45); if (kh > 0) { c.save(); c.globalAlpha = Math.min(1, kh); hourglass(860, 1180, .7 * Math.min(kh, 1.05), seg(t, T.dic - .2, S.oak)); c.restore(); }
  tag(TX.n18, 540, 1470, pop(t, T.dic - .3, .45), true, 44); vignette(); }
function shOak(t) { bgPaper(t, .16); [[270, 1300], [540, 1300], [810, 1300], [405, 1030], [675, 1030]].forEach(([x, y], i) => barrelS(x, y, .85, pop(t, S.oak + .05 + i * .08, .4)));
  const kg = seg(t, T.tos - .3, T.tos + .4); if (kg > 0) { c.save(); const g = c.createRadialGradient(540, 1300, 10, 540, 1300, 220); g.addColorStop(0, `rgba(255,150,40,${.55 * kg})`); g.addColorStop(1, 'rgba(255,150,40,0)'); c.fillStyle = g; c.fillRect(300, 1080, 480, 440); c.restore(); }
  aromaDisc('vanilla', 800, 660, pop(t, T.van - .45, .45), null, { r: 110 }); const kh = pop(t, T.lon - .5, .45); if (kh > 0) { c.save(); c.globalAlpha = Math.min(1, kh); hourglass(290, 660, .65 * Math.min(kh, 1.05), seg(t, T.lon - .3, S.old)); c.restore(); }
  tag(TX.oak, 540, 470, pop(t, T.tos - .3, .45), true, 42); }
function shOld(t) { bgPaper(t, .14); oldVine(400, 1050, 1.15, pop(t, S.old + .05, .5)); bbunch(330, 1010, .45, pop(t, T.vig - .4, .45), t, 3); calendarPage(800, 760, .6, pop(t, T.cen - .45, .45), '100', 'anni');
  tag(TX.old, 540, 1460, pop(t, T.cen - .35, .45), true, 46); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(540, 1250, .95, RUBY[0], RUBY[1], .6, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.rank - .05, shRank, 0, 1], [S.color - .05, shColor, 0, 1], [S.fruit - .05, shFruit, 0, 1], [S.asti - .05, shAsti, 0, 0], [S.area - .05, shArea, 0, 0],
  [S.nizza - .05, shNizza, 0, 0], [S.oak - .05, shOak, 0, 1], [S.old - .05, shOld, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
