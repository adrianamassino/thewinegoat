/* Reel "Ischia: the wine of Nestor's Cup" (Dec 2026) — uses kit.js, uses art.js. Nestor's Cup, found on Ischia (San Montano necropolis), c. 735–720
   BC, bears one of the earliest extant Greek inscriptions, about drinking from the cup and desire (Wikipedia: Nestor's Cup, Pithekoussai;
   winewithseth: "an engraved inscription in praise of wine and love"); Euboean Greeks settled the island in the 8th century BC and planted vines;
   DOC since 1966, among Italy's first (winewithseth: "Italy's second DOC"; Discover Campania: "the oldest DOC in Italy"); Biancolella and Forastera,
   Piedirosso (Per' e Palummo); steep terraced vineyards harvested by hand, some plots with monorail trolleys; Monte Epomeo, a horst of green tuff
   (winewithseth: Ischia DOC). Maps from Natural Earth (public domain); the cup is a generic drawing with abstract marks (not the real text); the
   sea route is drawn through the open sea (approximate); no people, no gods or religious symbols, no emblems, no flags, no coats of arms, no
   producer names. */
'use strict';
kitScenes(['hook', 'nestor', 'greeks', 'doc', 'grapes', 'terraces', 'rail', 'tuff', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-leaping-by-grapevine.webp'], ['map', 'tools/social/pilot/ischiamap.js']]);
let IS = null; KIT.after = () => { IS = mapP(window.ISCHIAMAP); };
const T = {
  isc: wordT(LI('hook'), 'ischia', .05), cop: wordT(LI('hook'), 'coppa', .35), ant: wordT(LI('hook'), 'antiche', .55), gre: wordT(LI('hook'), 'greche', .75), vin: wordT(LI('hook'), 'vino', .97),
  nes: wordT(LI('nestor'), 'nestore', .2), y27: wordT(LI('nestor'), '2700', .5), amo: wordT(LI('nestor'), 'allamore', .95),
  por: wordT(LI('greeks'), 'portarono', .3), eub: wordT(LI('greeks'), 'delleubea', .5), sec: wordT(LI('greeks'), 'secolo', .75),
  y66: wordT(LI('doc'), '1966', .15), pri: wordT(LI('doc'), 'prime', .6), doc: wordT(LI('doc'), 'doc', .75),
  bia: wordT(LI('grapes'), 'biancolella', .3), fora: wordT(LI('grapes'), 'forastera', .45), pie: wordT(LI('grapes'), 'piedirosso', .7), pal: wordT(LI('grapes'), 'palummo', .97),
  rip: wordT(LI('terraces'), 'ripide', .45), man: wordT(LI('terraces'), 'mano', .95),
  giu: wordT(LI('rail'), 'giù', .45), mon: wordT(LI('rail'), 'monorotaie', .95),
  epo: wordT(LI('tuff'), 'epomeo', .2), cen: wordT(LI('tuff'), 'centro', .4), tuf: wordT(LI('tuff'), 'tufo', .75), ver: wordT(LI('tuff'), 'verde', .85),
  p2: wordT(LI('pay'), 'terrazze', .45),
};
const BIA = ['#eef0b0', '#c0b860'], FORA = ['#f2e2a0', '#c8a850'], PIED = ['#6a1a3a', '#280818'], WHITE = ['#f2ecb0', '#c8b858'];
const ROUTE = ['euboea', 'r1', 'r2', 'r3', 'r4', 'r5', 'r6', 'r7', 'r8', 'ischia'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function bigCard(x, y, w, h, k, fill) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = fill || 'rgba(246,236,212,.94)'; c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 20; rr(-w / 2, -h / 2, w, h, 36); c.fill(); c.restore(); }
function bigNum(s, x, y, size, k, col = K.wine) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); fitTxt(s, 0, 0, size, 860, { serif: true, w: 800, col }); c.restore(); }
function cup(x, y, s, k, t) {   // an ancient clay drinking cup: a deep bowl, two horizontal handles, a low foot, painted bands and a line of engraved marks
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.35)'; c.shadowBlur = 26; c.shadowOffsetY = 10;
  c.fillStyle = '#d9a774'; c.beginPath(); c.moveTo(-200, -110); c.lineTo(200, -110); c.bezierCurveTo(196, 40, 120, 110, 0, 112); c.bezierCurveTo(-120, 110, -196, 40, -200, -110); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = '#c8956a'; rr(-60, 108, 120, 26, 8); c.fill(); rr(-90, 130, 180, 20, 8); c.fill(); c.strokeStyle = '#c8956a'; c.lineWidth = 16; c.lineCap = 'round';
  c.beginPath(); c.moveTo(-200, -80); c.quadraticCurveTo(-270, -80, -250, -30); c.quadraticCurveTo(-230, 0, -188, -20); c.stroke(); c.beginPath(); c.moveTo(200, -80); c.quadraticCurveTo(270, -80, 250, -30); c.quadraticCurveTo(230, 0, 188, -20); c.stroke();
  c.fillStyle = '#4a2a1a'; c.fillRect(-196, -100, 392, 14); c.fillRect(-180, 30, 360, 10); for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(-170 + i * 30, -70); c.lineTo(-155 + i * 30, -48); c.lineTo(-140 + i * 30, -70); c.strokeStyle = '#4a2a1a'; c.lineWidth = 5; c.stroke(); }
  c.strokeStyle = 'rgba(60,30,15,.85)'; c.lineWidth = 4; for (let i = 0; i < 22; i++) { const xx = -150 + i * 14, yy = -10 + Math.sin(i) * 2; c.beginPath(); if (i % 3 === 0) { c.moveTo(xx, yy - 10); c.lineTo(xx + 6, yy + 10); c.lineTo(xx + 12, yy - 10); } else if (i % 3 === 1) { c.moveTo(xx, yy - 10); c.lineTo(xx, yy + 10); c.moveTo(xx, yy); c.lineTo(xx + 9, yy); } else { c.arc(xx + 5, yy, 7, 0, 7); } c.stroke(); }
  c.restore(); }
function heart(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#c0304a'; c.beginPath(); c.moveTo(0, 40); c.bezierCurveTo(-90, -20, -50, -90, 0, -50); c.bezierCurveTo(50, -90, 90, -20, 0, 40); c.fill(); c.restore(); }
function terraceSea(t, rail) {   // a steep coast: curved terraces with stone walls, vines on each, the sea below; optionally a monorail with a small cart
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#cfe2ec'); g.addColorStop(.45, '#f2ead6'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#5a9ab8'; c.fillRect(0, 1420, W, H - 1420); c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 4; for (let i = 0; i < 4; i++) { const yy = 1450 + i * 50; c.beginPath(); for (let x = 0; x <= W; x += 30) { const v = yy + Math.sin(x * .02 + t * 1.5 + i) * 5; x ? c.lineTo(x, v) : c.moveTo(x, v); } c.stroke(); }
  for (let i = 0; i < 7; i++) { const y0 = 560 + i * 125, bend = 60 + i * 10; c.fillStyle = i % 2 ? '#b8a27a' : '#c6b088'; c.beginPath(); c.moveTo(-20, y0 + 40); c.quadraticCurveTo(540, y0 - bend, W + 20, y0 + 40); c.lineTo(W + 20, y0 + 120); c.quadraticCurveTo(540, y0 + 120 - bend, -20, y0 + 120); c.closePath(); c.fill();
    c.fillStyle = '#9a9488'; c.beginPath(); c.moveTo(-20, y0 + 40); c.quadraticCurveTo(540, y0 - bend, W + 20, y0 + 40); c.lineTo(W + 20, y0 + 70); c.quadraticCurveTo(540, y0 + 30 - bend, -20, y0 + 70); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(70,66,60,.5)'; c.lineWidth = 2; for (let j = 0; j < 16; j++) { const xx = j * 70 + (i % 2) * 35, yy = y0 + 40 - bend * (1 - Math.pow((xx - 540) / 560, 2)) + 8; c.strokeRect(xx - 30, yy, 60, 22); }
    for (let j = 0; j < 9; j++) { const xx = 60 + j * 120 + (i % 2) * 50, yy = y0 + 40 - bend * (1 - Math.pow((xx - 540) / 560, 2)); c.strokeStyle = '#5a4026'; c.lineWidth = 5; c.beginPath(); c.moveTo(xx, yy); c.lineTo(xx, yy - 44); c.stroke(); c.fillStyle = j % 2 ? '#5e8a32' : '#6e9a3c'; c.beginPath(); c.arc(xx, yy - 54, 20, 0, 7); c.fill(); } }
  if (rail) { c.strokeStyle = '#6a6a72'; c.lineWidth = 10; c.beginPath(); c.moveTo(820, 480); c.lineTo(420, 1420); c.stroke(); c.lineWidth = 4; for (let i = 0; i < 26; i++) { const f = i / 26, xx = lerp(820, 420, f), yy = lerp(480, 1420, f); c.beginPath(); c.moveTo(xx - 22, yy - 6); c.lineTo(xx + 22, yy + 6); c.stroke(); }
    const f = ((t * .12) % 1), xx = lerp(820, 420, f), yy = lerp(480, 1420, f); c.save(); c.translate(xx, yy); c.rotate(-1.17 + Math.PI / 2); c.fillStyle = '#c88a3a'; rr(-60, -40, 120, 60, 10); c.fill(); c.restore(); grapes(xx, yy - 50, .3, PIED, 0, 2); grapes(xx + 30, yy - 44, .26, BIA, 0, 4); } }
function crate(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(-40, -40, .32, BIA, 0, 2); grapes(30, -46, .32, BIA, 0, 5); c.fillStyle = '#b07a40'; rr(-110, -30, 220, 90, 10); c.fill(); c.strokeStyle = '#7a5020'; c.lineWidth = 5; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-110, -10 + i * 26); c.lineTo(110, -10 + i * 26); c.stroke(); } c.restore(); }
function tuffBlock(x, y, w, h, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.fillStyle = '#8fa486'; rr(x - w / 2, y - h / 2, w, h, 24); c.fill(); c.shadowColor = 'transparent'; c.save(); rr(x - w / 2, y - h / 2, w, h, 24); c.clip();
  for (let i = 0; i < 260; i++) { c.fillStyle = ['#a8bc9c', '#6f8a6a', '#c8d4b8', '#5a6e58'][i % 4]; c.beginPath(); c.arc(x - w / 2 + rnd(i * 2) * w, y - h / 2 + rnd(i * 2 + 1) * h, 2 + rnd(i) * 6, 0, 7); c.fill(); } c.restore(); c.restore(); }
function islandSil(x, y, s, col) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.beginPath(); c.moveTo(-420, 0); c.quadraticCurveTo(-330, -40, -220, -70); c.quadraticCurveTo(-120, -110, -60, -190); c.lineTo(-20, -210); c.quadraticCurveTo(40, -160, 120, -100); c.quadraticCurveTo(260, -50, 420, 0); c.closePath(); c.fill(); c.restore(); }
/* ---------- shots ---------- */
function isLayers() { return [['land', '#ecd6a4', '#6a4518', 3]]; }
function shHook(t) { sea(false); if (!IS) return; const M = IS.na, [ax, ay] = M.pt.cam, [ix, iy] = M.pt.ischia, [cx, cy, s] = camEase([[0, ax, ay + 20, 1.1], [T.isc + .3, ix + 6, iy + 6, 7.5]], t); drawMap(M, s, cx, cy, isLayers());
  let [x, y] = mapAt(M, 'napoli', s, cx, cy); const kn = 1 - io(seg(t, T.isc, T.isc + .9)); pin(x, y, kn, K.gold); tag('Napoli', x + 120, y - 30, kn, false, 30); [x, y] = mapAt(M, 'ischia', s, cx, cy); tag('Ischia', x, y - 230 * Math.min(1, s / 7.5), pop(t, T.isc - .1, .45), true, 46);
  const kc = pop(t, T.cop - .45, .45); if (kc > 0) { disc(540, 1320, 230 * Math.min(1.05, kc), { bg: '#f6ecd4', ring: K.gold }); cup(540, 1320, .8, kc, t); } tag('una delle più antiche iscrizioni greche', 540, 1600, pop(t, T.ant - .2, .45), false, 28);
  vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 92); }
function shNestor(t) { bgPaper(t, .12); cup(540, 760, 1.6, pop(t, S.nestor - .05, .4), t); tag('Coppa di Nestore', 540, 1090, pop(t, T.nes - .2, .45), true, 42); bigCard(540, 1230, 520, 130, pop(t, T.y27 - .4, .45), K.wine); bigNum('> 2.700 anni', 540, 1230, 62, pop(t, T.y27 - .35, .45), K.foam);
  const ka = pop(t, T.amo - .45, .45); if (ka > 0) { glass(400, 1470, .5, WHITE[0], WHITE[1], .5, t); heart(680, 1400, 1.0, ka); } }
function shGreeks(t) { sea(false); if (!IS) return; const M = IS.med, [ax, ay] = M.pt.cam, s = 1.3; drawMap(M, s, ax, ay, [['land', K.land2, '#8a6a3a', 2], ['ITA', '#ecd6a4', '#6a4518', 3], ['GRC', '#ecd6a4', '#6a4518', 3]]);
  const kr = io(seg(t, T.por - .4, S.greeks + 3.6)), pts = ROUTE.map((n) => M.pt[n]); c.save(); cam(ax, ay, s); goldRoute(pts, kr, s, 10); c.restore(); const p = along(pts, kr), [bx, by] = atMap(p.x, p.y, s, ax, ay); if (kr > 0) boat(bx, by - 6, 1.7, 0, true);
  let [x, y] = mapAt(M, 'euboea', s, ax, ay); pin(x, y, pop(t, S.greeks - .05, .4), K.gold); tag('Eubea', x + 20, y - 110, pop(t, T.eub - .3, .45), true, 36); [x, y] = mapAt(M, 'ischia', s, ax, ay); pin(x, y, pop(t, S.greeks, .4)); tag('Ischia', x - 40, y - 100, pop(t, S.greeks + .1, .45), false, 34);
  calendarPage(820, 1380, .38, pop(t, T.sec - .4, .45), 'VIII sec.', 'a.C.'); vignette(); }
function shDoc(t) { bgPaper(t, .12); calendarPage(270, 560, .42, pop(t, S.doc - .05, .4), '1966', ''); bottleB(700, 900, 1.2, pop(t, S.doc + .05, .45), { glass: '#c8c890', label: '#f4ead2', band: K.wine }); stamp('DOC', 700, 960, io(seg(t, T.doc - .35, T.doc + .25)), -.16, '#8c2a4f');
  tag('tra le prime d’Italia', 540, 1360, pop(t, T.pri - .3, .45), true, 36); }
function shGrapes(t) { bgPaper(t, .12); [[230, BIA, 'Biancolella', T.bia, S.grapes - .05], [540, FORA, 'Forastera', T.fora, T.fora - .45], [850, PIED, 'Piedirosso', T.pie, T.pie - .45]].forEach(([x, col, nm, tt, t0], i) => { const k = pop(t, t0, .4);
  if (k > 0) disc(x, 860, 140 * Math.min(1.05, k), { bg: i < 2 ? '#f2f0d0' : '#ecd3dc', ring: i < 2 ? '#b0b060' : '#6a1a3a' }); grapes(x, 860, .5 * Math.min(1.05, k), col, 0, i + 2); tag(nm, x, 1050, pop(t, tt - .25, .45), true, 30); });
  tag('bianche', 385, 600, pop(t, T.bia - .3, .45), false, 30); tag('= Per’ e Palummo', 850, 1140, pop(t, T.pal - .5, .45), false, 30); }
function shTerraces(t) { terraceSea(t, false); tag('terrazze ripide', 540, 430, pop(t, T.rip - .3, .45), true, 40); crate(760, 1290, 1.0, pop(t, T.man - .5, .45)); tag('vendemmia a mano', 760, 1400, pop(t, T.man - .3, .45), false, 30); }
function shRail(t) { terraceSea(t, true); tag('piccole monorotaie', 540, 430, pop(t, T.mon - .5, .45), true, 40); tag('l’uva scende', 300, 1360, pop(t, T.giu - .3, .45), false, 30); }
function shTuff(t) { sea(false); if (!IS) return; const M = IS.na, [ix, iy] = M.pt.ischia, s = 7.5, cx = ix + 6, cy = iy + 30; drawMap(M, s, cx, cy, isLayers()); const [x, y] = mapAt(M, 'epomeo', s, cx, cy);
  const km = pop(t, Math.min(T.epo - .4, S.tuff - .05), .4); if (km > 0) { c.save(); c.globalAlpha = Math.min(1, km); mountains(x - 50, y + 40, 1.0, false); c.restore(); } tag('monte Epomeo', x, y + 90, pop(t, T.epo - .2, .45), true, 36); tag('al centro dell’isola', x, y + 170, pop(t, T.cen - .3, .45), false, 28);
  tuffBlock(540, 1380, 520, 220, pop(t, T.tuf - .4, .45)); tag('tufo verde vulcanico', 540, 1540, pop(t, T.ver - .3, .45), true, 32); vignette(); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, 1100); g.addColorStop(0, '#22183a'); g.addColorStop(.6, '#c0603c'); g.addColorStop(1, '#f4c070'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.fillStyle = '#ffe090'; c.beginPath(); c.arc(790, 1040, 90, Math.PI, 0); c.fill();
  c.fillStyle = '#3a2a40'; c.fillRect(0, 1040, W, H - 1040); c.strokeStyle = 'rgba(255,210,140,.35)'; c.lineWidth = 4; for (let i = 0; i < 6; i++) { const yy = 1080 + i * 50; c.beginPath(); for (let x = 0; x <= W; x += 30) { const v = yy + Math.sin(x * .02 + t * 1.5 + i) * 5; x ? c.lineTo(x, v) : c.moveTo(x, v); } c.stroke(); }
  islandSil(420, 1046, 1.0, '#140a12'); for (let i = 0; i < 18; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 640, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(820, 1340, .85, WHITE[0], WHITE[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.nestor - .05, shNestor, 0, 1], [S.greeks - .05, shGreeks, 0, 0], [S.doc - .05, shDoc, 0, 1], [S.grapes - .05, shGrapes, 0, 1], [S.terraces - .05, shTerraces, 0, 0],
  [S.rail - .05, shRail, 0, 0], [S.tuff - .05, shTuff, 0, 0], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
