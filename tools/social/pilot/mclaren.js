/* Reel "McLaren Vale: rocks 550 million years old" (Dec 2026) — uses kit.js, uses art.js. South of Adelaide, between the hills and the sea
   (winewithseth: McLaren Vale, about 40 km south of Adelaide); the first grapes are believed to have been planted in 1838; Mediterranean climate,
   warm summers, mild winters, cooling effect from ocean and ranges; around 90% red grapes, Shiraz 57%; still-producing vines more than 100 years
   old (Wine Australia: McLaren Vale regional profile); old Grenache vines from the late 1800s (winewithseth); more than 40 geologies, rocks from
   15,000 years to over 550 million years old; the geology map, first published in 2010; about 38% of vineyards certified organic or
   biodynamic, the highest share in Australia (McLaren Vale Grape Wine & Tourism Association: geology overview; sustainability). Maps from
   Natural Earth (public domain); the geology map is a generic drawing, not the real map; no people, no emblems, no flags, no coats of arms,
   no producer names. */
'use strict';
kitScenes(['hook', 'geo', 'map', 'climate', 'reds', 'old', 'organic', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-with-grape-and-vine-leaf-crown.webp'], ['map', 'tools/social/pilot/mclarenmap.js']]);
let MV = null; KIT.after = () => { MV = mapP(window.MCLARENMAP); };
const T = {
  ade: wordT(LI('hook'), 'adelaide', .15), col: wordT(LI('hook'), 'colline', .3), mar: wordT(LI('hook'), 'mare', .4), mcl: wordT(LI('hook'), 'mclaren', .5), vit: wordT(LI('hook'), 'viti', .7), y38: wordT(LI('hook'), '1838', .95),
  qua: wordT(LI('geo'), 'quaranta', .2), roc: wordT(LI('geo'), 'rocce', .5), y15: wordT(LI('geo'), '15000', .65), m550: wordT(LI('geo'), '550', .85),
  y10: wordT(LI('map'), '2010', .1), map: wordT(LI('map'), 'mappa', .55), geo2: wordT(LI('map'), 'geologica', .7),
  med: wordT(LI('climate'), 'mediterraneo', .25), est: wordT(LI('climate'), 'estati', .35), inv: wordT(LI('climate'), 'inverni', .5), mare: wordT(LI('climate'), 'mare', .7), coll: wordT(LI('climate'), 'colline', .85), rin: wordT(LI('climate'), 'rinfrescano', .97),
  p90: wordT(LI('reds'), '90', .15), ros: wordT(LI('reds'), 'rossa', .4), met: wordT(LI('reds'), 'metà', .75), shi: wordT(LI('reds'), 'shiraz', .95),
  gre: wordT(LI('old'), 'grenache', .45), cen: wordT(LI('old'), 'centanni', .95),
  bio: wordT(LI('organic'), 'biologici', .45), bdi: wordT(LI('organic'), 'biodinamici', .6), cer: wordT(LI('organic'), 'certificati', .75), p38: wordT(LI('organic'), '38', .95),
  p2: wordT(LI('pay'), 'rocce', .3),
};
const SHZ = ['#3a1030', '#12040e'], GRE = ['#8e2a46', '#3a0a1a'], WHG = ['#dfe6a8', '#a8b060'], RED = ['#7a0a24', '#2c0410'];
const GEOC = ['#c8553d', '#e0a458', '#7e9a6a', '#b07a9a', '#6a8caf', '#d8c27a', '#9a6a4a', '#c4b8a0', '#a8483a', '#8aa8a0', '#e8c8a0', '#5a7a5a'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function bigCard(x, y, w, h, k, fill) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = fill || 'rgba(246,236,212,.94)'; c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 20; rr(-w / 2, -h / 2, w, h, 36); c.fill(); c.restore(); }
function bigNum(s, x, y, size, k, col = K.wine) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); fitTxt(s, 0, 0, size, 860, { serif: true, w: 800, col }); c.restore(); }
function strata(x, y, w, h, k, t) {   // a cliff cut into many rock layers, young and pale on top, old and dark at the bottom
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.fillStyle = '#5a4a40'; rr(x - w / 2, y - h / 2, w, h, 24); c.fill(); c.shadowColor = 'transparent'; c.save(); rr(x - w / 2, y - h / 2, w, h, 24); c.clip();
  const n = 14, lh = h / n; for (let i = 0; i < n; i++) { const dark = i / n; c.fillStyle = GEOC[(i * 5) % GEOC.length]; c.beginPath(); c.moveTo(x - w / 2, y - h / 2 + i * lh); for (let j = 0; j <= 16; j++) c.lineTo(x - w / 2 + j * w / 16, y - h / 2 + i * lh + Math.sin(j * .7 + i * 1.3) * 9 + (j / 16) * 14);
    c.lineTo(x + w / 2, y + h / 2); c.lineTo(x - w / 2, y + h / 2); c.closePath(); c.fill(); c.fillStyle = `rgba(30,20,20,${.45 * dark})`; c.fill(); } c.restore(); c.restore(); }
function geoMap(x, y, w, h, k, t) {   // a folded paper map covered in coloured patches, like a geological map (generic, not the real one)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.35)'; c.shadowBlur = 30; c.shadowOffsetY = 12; c.fillStyle = '#fbf6e8'; rr(-w / 2, -h / 2, w, h, 12); c.fill(); c.shadowColor = 'transparent';
  c.save(); rr(-w / 2 + 24, -h / 2 + 24, w - 48, h - 48, 6); c.clip(); const nx = 8, ny = 6, cw = (w - 48) / nx, ch = (h - 48) / ny, J = (i, j) => [-w / 2 + 24 + i * cw + (i > 0 && i < nx ? (rnd(i * 31 + j * 7) - .5) * cw * .7 : 0), -h / 2 + 24 + j * ch + (j > 0 && j < ny ? (rnd(i * 13 + j * 29) - .5) * ch * .7 : 0)];
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const a = J(i, j), b = J(i + 1, j), cc = J(i + 1, j + 1), d = J(i, j + 1); c.fillStyle = GEOC[(i * 7 + j * 5) % GEOC.length]; c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.lineTo(...cc); c.lineTo(...d); c.closePath(); c.fill(); c.strokeStyle = 'rgba(60,40,30,.35)'; c.lineWidth = 2; c.stroke(); }
  c.restore(); c.strokeStyle = 'rgba(120,100,70,.25)'; c.lineWidth = 3; for (const f of [-1, 0, 1]) { c.beginPath(); c.moveTo(f * w / 3, -h / 2); c.lineTo(f * w / 3, h / 2); c.stroke(); } c.restore(); }
function oldVine(x, y, s, k, t) {   // an old bush vine: a thick twisted trunk, short arms, a crown of leaves
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#b8955e'; c.beginPath(); c.ellipse(0, 10, 220, 34, 0, 0, 7); c.fill();
  c.fillStyle = '#5a3a22'; c.beginPath(); c.moveTo(-40, 10); c.bezierCurveTo(-60, -60, 10, -90, -20, -160); c.bezierCurveTo(-40, -200, 0, -230, 20, -250); c.lineTo(50, -240); c.bezierCurveTo(30, -200, 20, -170, 40, -140); c.bezierCurveTo(70, -90, 20, -50, 40, 10); c.closePath(); c.fill();
  c.strokeStyle = '#4a2e1a'; c.lineWidth = 22; c.lineCap = 'round'; [[20, -240, -110, -310], [40, -240, 150, -320], [10, -200, -150, -230], [40, -190, 170, -230]].forEach(([a, b, cx2, cy2]) => { c.beginPath(); c.moveTo(a, b); c.quadraticCurveTo((a + cx2) / 2, cy2 + 40, cx2, cy2); c.stroke(); });
  c.strokeStyle = 'rgba(30,18,8,.5)'; c.lineWidth = 4; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(-30 + i * 10, 0); c.bezierCurveTo(-40 + i * 12, -60, 10 + i * 4, -100, -10 + i * 6, -170); c.stroke(); }
  [[-110, -330], [150, -340], [-150, -250], [170, -250], [-40, -330], [60, -350], [10, -300]].forEach(([a, b], i) => vineLeaf(a, b, .62, 0, Math.sin(t * .8 + i) * .12)); grapes(-60, -230, .3, GRE, 0, 2); grapes(110, -240, .3, GRE, 0, 4); c.restore(); }
function certBadge(x, y, r, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.fillStyle = '#e8f0d4'; c.beginPath(); for (let i = 0; i < 24; i++) { const an = i / 24 * Math.PI * 2, rr2 = i % 2 ? r : r * 1.08; c.lineTo(Math.cos(an) * rr2, Math.sin(an) * rr2); } c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = '#5e8a32'; c.lineWidth = 8; c.beginPath(); c.arc(0, 0, r * .82, 0, 7); c.stroke(); vineLeaf(0, -10, r / 180, 0, Math.sin(t) * .05); c.strokeStyle = K.wine; c.lineWidth = 16; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(-r * .25, r * .42); c.lineTo(-r * .05, r * .6); c.lineTo(r * .35, r * .25); c.stroke(); c.restore(); }
function donutV(x, y, r, v, k, col, label) { if (k <= 0) return; disc(x, y, r + 60, { bg: '#fbf6e8', ring: K.goldL }); c.save(); c.lineWidth = 44; c.strokeStyle = '#e8dcc0'; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); c.strokeStyle = col; c.beginPath(); c.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + v * Math.min(1, k) * Math.PI * 2); c.stroke(); c.restore(); bigNum(label, x, y, 50, k); }
function waves(y0, y1, t, col) { c.fillStyle = col; c.fillRect(0, y0, W, y1 - y0); c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 4; for (let i = 0; i < 5; i++) { const yy = y0 + 20 + i * (y1 - y0 - 30) / 5; c.beginPath(); for (let x = 0; x <= W; x += 30) { const v = yy + Math.sin(x * .02 + t * 1.6 + i) * 6; x ? c.lineTo(x, v) : c.moveTo(x, v); } c.stroke(); } }
function coastScene(t) {   // the sea on the left, a gentle vineyard slope in the middle, the hills on the right
  waves(1120, H, t, '#6aa8c0'); const hg = c.createLinearGradient(0, 880, 0, 1500); hg.addColorStop(0, '#9a8a62'); hg.addColorStop(1, '#7a6a48'); c.fillStyle = hg;
  c.beginPath(); c.moveTo(520, H); c.lineTo(520, 1090); c.quadraticCurveTo(680, 1010, 820, 930); c.quadraticCurveTo(900, 880, 980, 920); c.quadraticCurveTo(1040, 950, 1100, 900); c.lineTo(1100, H); c.closePath(); c.fill();
  const land = () => { c.beginPath(); c.moveTo(440, H); c.lineTo(330, 1168); c.bezierCurveTo(380, 1130, 430, 1132, 480, 1120); c.quadraticCurveTo(600, 1100, 700, 1062); c.quadraticCurveTo(770, 1040, 860, 1070); c.lineTo(860, H); c.closePath(); };
  const vg = c.createLinearGradient(0, 1060, 0, 1500); vg.addColorStop(0, '#b4c488'); vg.addColorStop(1, '#8ea462'); c.fillStyle = vg; land(); c.fill();
  c.strokeStyle = '#ead8a8'; c.lineWidth = 22; c.lineCap = 'round'; c.beginPath(); c.moveTo(452, H + 20); c.lineTo(334, 1166); c.stroke();
  c.save(); land(); c.clip(); c.strokeStyle = '#4f7a2a'; c.lineWidth = 9; c.setLineDash([7, 13]); for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(330, 1190 + i * 46); c.quadraticCurveTo(580, 1150 + i * 46 - 50, 880, 1100 + i * 46); c.stroke(); } c.setLineDash([]); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!MV) return; const kx = io(seg(t, T.mcl - .9, T.mcl - .1));
  if (kx < 1) { const M = MV.au, [cx, cy, s] = camEase([[0, 500, 470, 1.0], [1.5, 612, 650, 3.0]], t); drawMap(M, s, cx, cy, [['land', K.land2, '#8a6a3a', 2], ['AUS', '#ecd6a4', '#6a4518', 3], ['AUS/South Australia', 'rgba(140,42,79,.3)', 'rgba(94,18,48,.9)', 3]]);
    const [x, y] = mapAt(M, 'adelaide', s, cx, cy); pin(x, y, pop(t, T.ade - .3, .45)); tag('Adelaide', x + 120, y - 30, pop(t, T.ade - .2, .45), false, 34); }
  if (kx > 0) { c.save(); c.globalAlpha = kx; sea(false); const M = MV.sa, s = 1.45, cx = 520, cy = 420; drawMap(M, s, cx, cy, [['land', K.land2, '#8a6a3a', 2], ['AUS', '#ecd6a4', '#6a4518', 3]]);
    let [x, y] = mapAt(M, 'adelaide', s, cx, cy); pin(x, y, 1); tag('Adelaide', x + 130, y - 30, 1, false, 32); [x, y] = mapAt(M, 'mclaren', s, cx, cy); pin(x, y, pop(t, T.mcl - .2, .45), K.wine); tag('McLaren Vale', x + 40, y + 60, pop(t, T.mcl, .45), true, 40);
    [x, y] = mapAt(M, 'sea', s, cx, cy); tag('il mare', x, y, pop(t, T.mcl + .1, .45), false, 32); [x, y] = mapAt(M, 'hills', s, cx, cy); c.save(); mountains(x + 40, y + 10, .9, false); c.restore(); tag('le colline', x + 60, y + 60, pop(t, T.mcl + .2, .45), false, 30); c.restore(); }
  calendarPage(840, 1300, .42, pop(t, T.y38 - .4, .45), '1838', 'le prime viti'); vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 92); }
function shGeo(t) { bgPaper(t, .12); strata(430, 930, 560, 760, pop(t, S.geo + .02, .45), t); bigCard(540, 420, 640, 140, pop(t, T.qua - .3, .45), K.wine); bigNum('> 40 geologie', 540, 420, 66, pop(t, T.qua - .25, .45), K.foam);
  tag('15.000 anni', 850, 600, pop(t, T.y15 - .3, .45), false, 32); arrowLine(740, 600, 720, 600, pop(t, T.y15 - .2, .4), K.ink, 6); tag('> 550 milioni di anni', 800, 1260, pop(t, T.m550 - .35, .45), true, 30);
  const ka = io(seg(t, T.y15, T.m550)); arrowLine(880, 660, 880, lerp(660, 1200, ka), ka, K.gold, 10); }
function shMap(t) { bgPaper(t, .12); geoMap(540, 940, 860, 640, pop(t, S.map + .02, .45), t); calendarPage(860, 480, .4, pop(t, T.y10 - .35, .45), '2010', ''); tag('mappa geologica', 540, 1360, pop(t, T.geo2 - .3, .45), true, 38);
  magnifier(360, 860, 120, pop(t, T.map - .2, .45)); }
function shClimate(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#cfe0ea'); g.addColorStop(.55, '#f2ead6'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const ks = pop(t, T.est - .35, .45); if (ks > 0) { c.save(); c.globalAlpha = Math.min(1, ks); sun(280, 620, 90, t); c.restore(); } tag('estati calde', 280, 790, pop(t, T.est - .2, .45), true, 32);
  const kc = pop(t, T.inv - .35, .45); if (kc > 0) { c.save(); c.globalAlpha = Math.min(1, kc); cloud(800, 600, 1.7, t); c.restore(); } tag('inverni miti', 800, 790, pop(t, T.inv - .2, .45), true, 32); tag('clima mediterraneo', 540, 420, pop(t, Math.min(T.med - .3, S.climate + .1), .45), false, 34);
  coastScene(t);   arrowLine(110, 1080, 330, 1120, io(seg(t, T.mare - .3, T.mare + .3)), '#3a7ab0', 10); tag('il mare', 160, 1000, pop(t, T.mare - .25, .45), false, 30); arrowLine(940, 900, 780, 1060, io(seg(t, T.coll - .3, T.coll + .3)), '#3a7ab0', 10); tag('le colline', 940, 860, pop(t, T.coll - .25, .45), false, 30); }
function shReds(t) { bgPaper(t, .12); for (let i = 0; i < 10; i++) { const k = pop(t, S.reds - .05 + i * .02, .3); if (k <= 0) continue; grapes(150 + i * 87, 560, .3 * Math.min(1.05, k), i < 9 ? SHZ : WHG, 0, i); }
  bigCard(540, 760, 520, 130, pop(t, T.p90 - .3, .45), K.wine); bigNum('≈ 90% rossa', 540, 760, 60, pop(t, T.p90 - .25, .45), K.foam);
  donutV(540, 1150, 150, .57, io(seg(t, T.met - .4, T.shi + .3)), '#3a1030', '> 50%'); tag('Shiraz', 540, 1420, pop(t, T.shi - .3, .45), true, 42); }
function shOld(t) { bgPaper(t, .12); oldVine(540, 1150, 1.25, pop(t, S.old + .02, .45), t); tag('Grenache', 300, 520, pop(t, T.gre - .25, .45), true, 42); bigCard(780, 520, 400, 130, pop(t, T.cen - .4, .45), K.wine); bigNum('> 100 anni', 780, 520, 60, pop(t, T.cen - .35, .45), K.foam); }
function shOrganic(t) { bgPaper(t, .12); certBadge(330, 820, 190, pop(t, S.organic + .02, .45), t); tag('biologici', 330, 1080, pop(t, T.bio - .25, .45), true, 32); tag('biodinamici', 330, 1160, pop(t, T.bdi - .25, .45), true, 32); tag('certificati', 330, 1240, pop(t, T.cer - .25, .45), false, 30);
  donutV(800, 860, 120, .38, io(seg(t, T.p38 - .5, T.p38 + .4)), '#5e8a32', '≈ 38%'); medal(800, 1180, .8, pop(t, S.organic + .25, .45), '1'); tag('in Australia', 800, 1360, pop(t, S.organic + .4, .45), false, 30); tag('la quota più alta', 540, 420, pop(t, S.organic + .2, .45), false, 34); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, 1100); g.addColorStop(0, '#24163a'); g.addColorStop(.55, '#b0503c'); g.addColorStop(1, '#f2b060'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.fillStyle = '#ffd880'; c.beginPath(); c.arc(260, 1050, 110, Math.PI, 0); c.fill(); c.restore(); waves(1050, H, t, '#3a3050');
  c.fillStyle = '#2a1a1a'; c.beginPath(); c.moveTo(560, H); c.lineTo(560, 1080); c.lineTo(700, 900); c.lineTo(860, 960); c.lineTo(1100, 860); c.lineTo(1100, H); c.closePath(); c.fill();
  c.save(); c.beginPath(); c.moveTo(560, H); c.lineTo(560, 1080); c.lineTo(700, 900); c.lineTo(860, 960); c.lineTo(1100, 860); c.lineTo(1100, H); c.closePath(); c.clip(); for (let i = 0; i < 9; i++) { c.fillStyle = i % 2 ? 'rgba(160,80,60,.25)' : 'rgba(90,60,50,.25)'; c.fillRect(540, 900 + i * 60 + Math.sin(i) * 10, 600, 30); } c.restore();
  for (let i = 0; i < 18; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 640, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(820, 1300, .85, RED[0], RED[1], .55, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.geo - .05, shGeo, 0, 1], [S.map - .05, shMap, 0, 1], [S.climate - .05, shClimate, 0, 0], [S.reds - .05, shReds, 0, 1], [S.old - .05, shOld, 0, 1],
  [S.organic - .05, shOrganic, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
