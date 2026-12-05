/* Reel "Barossa, vines older than 150 years" (Dec 2026) — uses kit.js, uses art.js. Barossa Valley, South Australia, near Adelaide;
   vines planted by European settlers from the 1840s (Shiraz 1843, Grenache 1850, Mourvèdre 1853…) still in production; South
   Australia's strict quarantine kept phylloxera out, so most vines are on their own roots; the Barossa Old Vine Charter (Yalumba 2007,
   Barossa Grape & Wine Association 2009): Old Vine 35+ years, Survivor 70+, Centenarian 100+, Ancestor 125+ (winewithseth.com
   "Barossa Old Vine Charter"; Wine Australia). Everything is drawn; the map from Natural Earth. */
'use strict';
kitScenes(['hook', 'where', 'old', 'phyl', 'roots', 'charter', 'levels', 'less', 'grapes', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-daydreaming-on-wine-barrel.webp'], ['map', 'tools/social/pilot/barossamap.js']]);
let BM = null; KIT.after = () => { BM = mapP(window.BAROSSAMAP); };
const T = {
  cen: wordT(LI('hook'), 'centocinquantanni', .9),
  bv: wordT(LI('where'), 'barossa', .35), adl: wordT(LI('where'), 'adelaide', .9),
  col: wordT(LI('old'), 'coloni', .55), ott: wordT(LI('old'), 'dellottocento', .92),
  fil: wordT(LI('phyl'), 'fillossera', .15), eur: wordT(LI('phyl'), 'deuropa', .38), mer: wordT(LI('phyl'), 'meridionale', .62), qua: wordT(LI('phyl'), 'quarantena', .9),
  rad: wordT(LI('roots'), 'radici', .7), inn: wordT(LI('roots'), 'innesto', .95),
  y09: wordT(LI('charter'), '2009', .08), car: wordT(LI('charter'), 'carta', .55), vec: wordT(LI('charter'), 'vecchie', .95),
  ov: wordT(LI('levels'), 'old', .03), sv: wordT(LI('levels'), 'survivor', .42), cv: wordT(LI('levels'), 'centenarian', .62), av: wordT(LI('levels'), 'ancestor', .84),
  men: wordT(LI('less'), 'meno', .4), pro: wordT(LI('less'), 'profonde', .95),
  shz: wordT(LI('grapes'), 'shiraz', .3), gre: wordT(LI('grapes'), 'grenache', .75), mou: wordT(LI('grapes'), 'mourvèdre', .95),
  p2: wordT(LI('pay'), 'piantata', .9),
};
const BARK = '#6b4a2e', BARK2 = '#4e3420', SOIL = '#8a5a34', SKY = ['#cfe6ef', '#f6ecd4'];
/* ---------- drawings ---------- */
function oldVine(x, y, s, k, t, o = {}) {   // a gnarled bush vine: thick twisted trunk (girth 0..1), short arms, leaves and bunches
  if (k <= 0) return; const g = o.girth ?? 1, n = o.bunches ?? 4; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  const w = 26 + 44 * g; c.fillStyle = BARK; c.beginPath(); c.moveTo(-w, 0); c.bezierCurveTo(-w - 10, -90, -w * .4, -150, -w * .7, -240); c.lineTo(w * .7, -240); c.bezierCurveTo(w * .4, -160, w + 14, -80, w, 0); c.closePath(); c.fill();
  c.strokeStyle = BARK2; c.lineWidth = 5; c.lineCap = 'round'; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-w * .7 + i * w * .45, -10); c.bezierCurveTo(-w * .4 + i * w * .4, -90, -w * .9 + i * w * .5, -150, -w * .5 + i * w * .35, -230); c.stroke(); }
  c.strokeStyle = BARK; c.lineWidth = 18 + 10 * g; [[-1, -.5], [1, .4], [-.3, -.1]].forEach(([d, b], i) => { c.beginPath(); c.moveTo(d * w * .3, -235); c.quadraticCurveTo(d * 90, -300 - i * 20, d * 150 + b * 20, -330 - i * 30); c.stroke(); });
  [[-150, -340, -.6], [150, -340, .5], [-50, -380, -.2], [40, -400, .3], [-110, -300, -1], [120, -290, 1]].forEach(([a, b, r]) => vineLeaf(a, b, .55, 0, r));
  const B = [[-120, -250], [130, -245], [-30, -275], [60, -270], [-170, -280], [170, -280]]; B.slice(0, n).forEach(([a, b], i) => { c.save(); c.translate(a, b + 60); c.scale(.42, .42); grapes(0, 0, 1, o.cols || GR.black, Math.sin(t + i) * .05, 2); c.restore(); });
  c.restore(); }
function ship(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.rotate(Math.sin(t * 1.4) * .04);
  c.fillStyle = '#5a3a22'; c.beginPath(); c.moveTo(-200, 0); c.lineTo(200, 0); c.lineTo(160, 70); c.lineTo(-170, 70); c.closePath(); c.fill(); c.fillStyle = '#7a5232'; c.fillRect(-190, -6, 380, 14);
  c.fillStyle = '#4a3020'; [-90, 40].forEach((mx, i) => { c.fillRect(mx - 6, -300 + i * 40, 12, 300 - i * 40); });
  c.fillStyle = '#fbf6e8'; [[-90, -290, 130, 120], [-90, -160, 150, 120], [40, -250, 120, 105], [40, -135, 135, 105]].forEach(([mx, my, w, h]) => { c.beginPath(); c.moveTo(mx - w / 2, my); c.quadraticCurveTo(mx, my - 18, mx + w / 2, my); c.quadraticCurveTo(mx + w / 2 + 10, my + h / 2, mx + w / 2, my + h); c.lineTo(mx - w / 2, my + h); c.quadraticCurveTo(mx - w / 2 + 12, my + h / 2, mx - w / 2, my); c.fill(); });
  c.fillStyle = '#b3262e'; c.beginPath(); c.moveTo(-90, -300); c.lineTo(-40, -288); c.lineTo(-90, -276); c.fill(); c.restore(); }
function waves(y, t, col, a = 1) { c.save(); c.globalAlpha = a; c.fillStyle = col; c.beginPath(); c.moveTo(0, H); c.lineTo(0, y); for (let x = 0; x <= W; x += 20) c.lineTo(x, y + Math.sin(x / 70 + t * 2) * 12); c.lineTo(W, H); c.closePath(); c.fill(); c.restore(); }
function sickVine(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = '#7a6448'; c.lineWidth = 22; c.lineCap = 'round';
  c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -180); c.quadraticCurveTo(-60, -230, -120, -210); c.moveTo(0, -180); c.quadraticCurveTo(70, -240, 130, -200); c.stroke();
  [[-120, -220, -1.2], [130, -210, 1.1], [-20, -250, -.3]].forEach(([a, b, r]) => { c.save(); c.globalAlpha = .9; vineLeaf(a, b, .45, 1, r + .6); c.restore(); }); c.restore(); }
function shield(x, y, s, k, col = '#2e7a4a') { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(20,40,20,.35)'; c.shadowBlur = 18;
  c.fillStyle = col; c.beginPath(); c.moveTo(0, -120); c.lineTo(100, -80); c.quadraticCurveTo(100, 60, 0, 130); c.quadraticCurveTo(-100, 60, -100, -80); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = '#fff'; c.lineWidth = 16; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(-42, 4); c.lineTo(-8, 40); c.lineTo(50, -34); c.stroke(); c.restore(); }
function soilSection(y0) { const g = c.createLinearGradient(0, 0, 0, y0); g.addColorStop(0, SKY[0]); g.addColorStop(1, SKY[1]); c.fillStyle = g; c.fillRect(0, 0, W, y0);
  c.fillStyle = SOIL; c.fillRect(0, y0, W, H - y0); c.fillStyle = 'rgba(60,35,15,.25)'; for (let i = 0; i < 90; i++) { c.beginPath(); c.arc(rnd(i) * W, y0 + 20 + rnd(i + 5) * (H - y0 - 20), 3 + rnd(i + 2) * 6, 0, 7); c.fill(); } }
function deepRoots(x, y, s, k) { if (k <= 0) return; c.save(); c.strokeStyle = '#d8c09a'; c.lineCap = 'round'; const L = Math.min(1, k);
  [[-160, 520, 12], [-60, 640, 14], [40, 700, 16], [140, 560, 12], [220, 460, 9], [-240, 420, 9]].forEach(([dx, d, w], i) => { c.lineWidth = w * s; c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + dx * .3 * s, y + d * .3 * s * L, x + dx * s, y + d * .6 * s * L, x + dx * 1.2 * s, y + d * s * L); c.stroke(); });
  c.restore(); }
function plateCap() { c.save(); c.globalAlpha = .88; c.fillStyle = '#faf4e4'; rr(70, 1525, 940, 150, 75); c.fill(); c.restore(); }   // keeps dark captions readable over dark soil
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .1); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 100); oldVine(540, 1420, 1.55, pop(t, .35, .55), t);
  const b = pop(t, T.cen - .4, .45); if (b > 0) { c.save(); c.translate(860, 760); c.scale(Math.min(b, 1.05), Math.min(b, 1.05)); disc(0, 0, 110, { bg: K.wine }); txt('150+', 0, -6, 64, { w: 800, col: '#fff' }); txt('anni', 0, 48, 32, { w: 700, col: K.goldL }); c.restore(); } }
function shWhere(t) { sea(false); if (!BM) return; const M = BM.au, [ax, ay] = M.pt.barossa, [cx0] = M.pt.center;
  const [cx, cy, s] = camEase([[0, cx0, 589, 1.66], [T.bv - .5, ax, ay, 6.2]], t);
  drawMap(M, s, cx, cy, [...['IDN', 'PNG', 'TLS', 'MYS', 'PHL', 'BRN', 'SLB'].map((k) => [k, K.land2, '#b49a6c', 2]), ['AUS', K.land, '#8a6a3a', 3], ['AUS/South Australia', '#d9b27a', '#8a6a3a', 2.5]]);
  const [bx, by] = mapAt(M, 'barossa', s, cx, cy), [dx, dy] = mapAt(M, 'adelaide', s, cx, cy);
  pin(bx, by, pop(t, T.bv - .2, .45)); tag(TX.bv, bx, by - 150, pop(t, T.bv - .1, .45), true, 50);
  const ak = pop(t, T.adl - .3, .45); if (ak > 0) { c.save(); c.globalAlpha = Math.min(1, ak); c.fillStyle = K.ink; c.beginPath(); c.arc(dx, dy, 14, 0, 7); c.fill(); c.restore(); } tag(TX.adl, dx, dy + 70, ak, false, 42);
  tag(TX.au, 540, 400, pop(t, S.where + .1, .45), true, 56); vignette(); }
function shOld(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#f3e6c6'); g.addColorStop(1, '#e9d6a8'); c.fillStyle = g; c.fillRect(0, 0, W, H); sun(850, 420, 90, t);
  const p = seg(t, S.old, CE.old + .3); ship(lerp(260, 760, p), 1220, 1.15, pop(t, S.old + .05, .5), t); waves(1290, t, '#7fb0c8'); waves(1340, t + 1, '#5f93b0');
  tag(TX.y1800, 540, 440, pop(t, T.ott - .5, .45), true, 56); plateCap(); }
function shPhyl(t) { bgPaper(t, .1); const half = seg(t, T.mer - .5, T.mer + .3);
  sickVine(290, 1180, 1.25, pop(t, S.phyl + .05, .45), t); for (let i = 0; i < 4; i++) louse(200 + i * 60, 1210 + (i % 2) * 40, .5, t + i, pop(t, T.fil - .3 + i * .08, .4));
  tag(TX.phyl, 290, 1330, pop(t, T.fil - .2, .45), true, 42); tag(TX.eu, 290, 560, pop(t, T.eur - .3, .45), false, 46);
  if (half > 0) { c.save(); c.globalAlpha = Math.min(1, half); c.strokeStyle = 'rgba(122,83,32,.4)'; c.lineWidth = 6; c.setLineDash([18, 16]); c.beginPath(); c.moveTo(540, 520); c.lineTo(540, 1420); c.stroke(); c.restore(); }
  flagAU(790, 560, 170, pop(t, T.mer - .4, .45)); oldVine(790, 1240, .85, pop(t, T.mer - .2, .45), t, { girth: .5, bunches: 3 }); shield(790, 900, .8, pop(t, T.qua - .4, .45)); tag(TX.quar, 790, 1330, pop(t, T.qua - .2, .45), true, 42); }
function shRoots(t) { soilSection(900); deepRoots(540, 900, 1, seg(t, S.roots + .1, T.rad + .4)); oldVine(540, 905, 1.2, pop(t, S.roots + .05, .45), t, { girth: .8, bunches: 4 });
  tag(TX.own, 540, 1180, pop(t, T.rad - .3, .45), true, 48); const nk = pop(t, T.inn - .4, .45);
  if (nk > 0) { c.save(); c.translate(540, 1320); c.scale(Math.min(nk, 1.05), Math.min(nk, 1.05)); disc(0, 0, 80, { bg: '#fff8ea' }); c.strokeStyle = BARK; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(-26, 40); c.lineTo(0, 0); c.lineTo(26, -40); c.stroke(); c.strokeStyle = '#c9a45a'; c.lineWidth = 10; c.beginPath(); c.moveTo(-22, 6); c.lineTo(22, -6); c.stroke(); c.restore(); }
  crossX(540, 1320, 70, pop(t, T.inn - .2, .4)); tag(TX.nograft, 540, 1440, pop(t, T.inn - .1, .45), false, 40); plateCap(); }
function shCharter(t) { bgPaper(t, .12); scrollTale(540, 880, 1.15, pop(t, S.charter + .05, .5), TX.charter); laurel(540, 1260, 1, pop(t, T.vec - .6, .45));
  stamp('2009', 820, 600, pop(t, T.y09 - .1, .4)); oldVine(540, 1520, .55, pop(t, T.vec - .4, .45), t, { girth: .7, bunches: 2 }); }
function shLevels(t) { bgPaper(t, .1); const L = [[TX.ov, '35+', T.ov, .15], [TX.sv, '70+', T.sv, .4], [TX.cv, '100+', T.cv, .7], [TX.av, '125+', T.av, 1]];
  L.forEach(([name, yrs, a, g], i) => { const x = 150 + i * 260, k = pop(t, a - .3, .45); oldVine(x, 1330, .5 + i * .05, k, t, { girth: g, bunches: 2 + (i % 2) });
    const tk = pop(t, a - .1, .45); if (tk > 0) { c.save(); c.globalAlpha = Math.min(1, tk); txt(yrs, x, 1440, 56, { w: 800, col: K.wine }); txt('anni', x, 1492, 30, { w: 700, col: K.bronze }); c.restore(); } tag(name, x, 660 - i * 40, tk, true, 34); }); }
function shLess(t) { soilSection(1000); deepRoots(300, 1000, .9, seg(t, T.pro - .8, T.pro + .2)); oldVine(300, 1005, 1, pop(t, S.less + .05, .45), t, { girth: 1, bunches: 2 });
  c.save(); c.globalAlpha = Math.min(1, pop(t, S.less + .2, .45)); c.strokeStyle = BARK; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(790, 1000); c.lineTo(790, 800); c.quadraticCurveTo(700, 760, 660, 700); c.moveTo(790, 800); c.quadraticCurveTo(880, 760, 920, 700); c.stroke(); c.restore();
  if (pop(t, S.less + .2, .45) > 0) { [[680, 690, -.5], [910, 690, .5], [790, 640, 0]].forEach(([a, b, r]) => vineLeaf(a, b, .5, 0, r)); [[660, 760], [740, 780], [830, 780], [910, 760], [700, 830], [880, 830]].forEach(([a, b], i) => { c.save(); c.translate(a, b + 40); c.scale(.36, .36); grapes(0, 0, 1, GR.black, Math.sin(t + i) * .05, 2); c.restore(); }); }
  c.save(); c.strokeStyle = '#d8c09a'; c.lineWidth = 7; c.lineCap = 'round'; const rk = Math.min(1, pop(t, S.less + .3, .45)); [[-60, 120], [0, 160], [60, 120]].forEach(([dx, d]) => { c.beginPath(); c.moveTo(790, 1000); c.lineTo(790 + dx, 1000 + d * rk); c.stroke(); }); c.restore();
  tag(TX.less, 300, 520, pop(t, T.men - .3, .45), true, 50); tag(TX.deep, 300, 1450, pop(t, T.pro - .4, .45), false, 44); plateCap(); }
function shGrapes(t) { bgPaper(t, .1); [[TX.shz, T.shz, 230, GR.black], [TX.gre, T.gre, 540, GR.red], [TX.mou, T.mou, 850, GR.black]].forEach(([n, a, x, col], i) => {
    const k = pop(t, S.grapes + .05 + i * .18, .45); if (k > 0) { c.save(); c.translate(x, 900); c.scale(.75 * Math.min(k, 1.05), .75 * Math.min(k, 1.05)); grapes(0, 0, 1, col, Math.sin(t + i) * .04, 3); c.restore(); } tag(n, x, 1180, pop(t, a - .3, .45), true, 42); }); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a1a10'); g.addColorStop(1, '#5a3418'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 24; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); oldVine(540, 1640, 1.35, 1, t, { girth: 1, bunches: 6 }); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.where - .05, shWhere, 0, 1], [S.old - .05, shOld, 0, 1], [S.phyl - .05, shPhyl, 0, 1], [S.roots - .05, shRoots, 0, 1], [S.charter - .05, shCharter, 0, 1],
  [S.levels - .05, shLevels, 0, 1], [S.less - .05, shLess, 0, 1], [S.grapes - .05, shGrapes, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
