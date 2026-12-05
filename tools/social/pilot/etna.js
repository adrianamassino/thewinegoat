/* Reel "Etna: vines on an active volcano" (Dec 2026) — uses kit.js, uses art.js. Etna is the highest active volcano in Europe; vineyards
   climb above 1,000 m; the soil is volcanic sand from lava flows of different ages, so the wines are told apart by "contrade", a little like
   the crus of Burgundy; Nerello Mascalese (red) and Carricante (white); pale, elegant reds with lively acidity, compared by some to Pinot
   Noir; many bush-trained vines (alberello), some over a hundred years old; phylloxera struggles in the volcanic sand, so many vines grow on
   their own roots; Etna was Sicily's first DOC, in 1968. Facts: WSET Level 3 (Sicily), Consorzio Etna DOC.
   Footage: Etna from Taormina (hook), the crater from above, the snowy crater with prickly pears (the last words); the rest is drawn; the
   map from Natural Earth. */
'use strict';
kitScenes(['hook', 'volcano', 'soil', 'contrade', 'grapes', 'style', 'bush', 'phyl', 'doc', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-daydreaming-on-wine-barrel.webp'], ['map', 'tools/social/pilot/etnamap.js']]);
let EM = null; KIT.after = () => { EM = mapP(window.ETNAMAP); };
const T = {
  h2: LNt('hook', 1),
  alt: wordT(LI('volcano'), 'alto', .3), mil: wordT(LI('volcano'), 'mille', .85),
  sab: wordT(LI('soil'), 'sabbia', .2), col: wordT(LI('soil'), 'colate', .45), car: wordT(LI('soil'), 'carattere', .95),
  con: wordT(LI('contrade'), 'contrade', .55), cru: wordT(LI('contrade'), 'cru', .8),
  ner: wordT(LI('grapes'), 'nerello', .4), cari: wordT(LI('grapes'), 'carricante', .95),
  chi: wordT(LI('style'), 'chiari', .25), aci: wordT(LI('style'), 'acidità', .55), pin: wordT(LI('style'), 'pinot', .95),
  alb: wordT(LI('bush'), 'alberello', .4), cen: wordT(LI('bush'), 'centanni', .95),
  fil: wordT(LI('phyl'), 'fillossera', .3), rad: wordT(LI('phyl'), 'radici', .95),
  pri: wordT(LI('doc'), 'prima', .3), y68: wordT(LI('doc'), '1968', .95),
  p2: wordT(LI('pay'), 'fuoco', .8),
};
const NR = ['#c0484a', '#6a1420'];
/* ---------- drawings ---------- */
function lavaSoil(x, y, s, k, t) {   // a section of the slope: sand on top, lava flows of different ages below, vines above
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.03); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 26; c.shadowOffsetY = 8;
  c.fillStyle = '#d8e4ea'; rr(-400, -330, 800, 660, 34); c.fill(); c.shadowColor = 'transparent'; c.save(); rr(-400, -330, 800, 660, 34); c.clip();
  const L = [['#5a524c', -150, 60], ['#2a2624', -90, 90], ['#7a4a36', 0, 80], ['#3a3634', 80, 110], ['#6a625a', 190, 160]];
  L.forEach(([col, y0, h], i) => { c.fillStyle = col; c.beginPath(); c.moveTo(-410, y0 + Math.sin(i) * 10); for (let j = 0; j <= 16; j++) c.lineTo(-410 + j * 52, y0 + Math.sin(j * .9 + i * 2) * 14); c.lineTo(410, y0 + h + 20); c.lineTo(-410, y0 + h + 20); c.closePath(); c.fill(); });
  c.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < 160; i++) { c.beginPath(); c.arc(-400 + rnd(i) * 800, -150 + rnd(i + 99) * 480, 2 + rnd(i + 7) * 3, 0, 7); c.fill(); }
  for (let i = 0; i < 4; i++) { const vx = -270 + i * 180; c.strokeStyle = '#6a4a2a'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(vx, -150); c.lineTo(vx, -230); c.stroke(); vineLeaf(vx - 30, -250, .28, 0, -.3 + Math.sin(t + i) * .04); vineLeaf(vx + 32, -258, .26, 0, .3); }
  c.restore(); c.restore(); }
function etnaTop(x, y, s, k, t, ck) {   // Etna seen from above: the summit, the slopes, a belt of vineyards cut into many contrade
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.03); c.scale(z, z);
  const g = c.createRadialGradient(0, 0, 20, 0, 0, 380); g.addColorStop(0, '#6a5a50'); g.addColorStop(.35, '#8a7a6a'); g.addColorStop(1, '#c8b890'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 380, 0, 7); c.fill();
  c.fillStyle = '#3a302a'; c.beginPath(); c.arc(0, 0, 40, 0, 7); c.fill(); c.fillStyle = 'rgba(230,120,40,.8)'; c.beginPath(); c.arc(0, 0, 18 + Math.sin(t * 3) * 3, 0, 7); c.fill();
  const n = 26; for (let i = 0; i < n; i++) { const a0 = -Math.PI * .95 + i * Math.PI * 1.55 / n, a1 = a0 + Math.PI * 1.55 / n * .92, on = Math.min(1, Math.max(0, ck * 1.4 - i / n * .4));
    c.fillStyle = `hsla(${90 + (i * 37) % 50}, ${40 + (i * 13) % 25}%, ${36 + (i * 7) % 18}%, ${.35 + .6 * on})`; c.beginPath(); c.arc(0, 0, 330, a0, a1); c.arc(0, 0, 250, a1, a0, true); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,250,235,.85)'; c.lineWidth = 3; c.stroke(); }
  c.restore(); }
function alberello(x, y, s, k, t) {   // a bush vine on its stake: an old, gnarled trunk, the shoots opening like a vase
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = 'rgba(60,45,30,.25)'; c.beginPath(); c.ellipse(0, 190, 220, 34, 0, 0, 7); c.fill();
  c.strokeStyle = '#b89a6a'; c.lineWidth = 10; c.beginPath(); c.moveTo(40, 190); c.lineTo(40, -300); c.stroke();
  c.strokeStyle = '#5e3f22'; c.lineCap = 'round'; c.lineWidth = 34; c.beginPath(); c.moveTo(0, 190); c.bezierCurveTo(-30, 120, 30, 70, -6, 20); c.bezierCurveTo(-24, -10, 10, -30, 0, -40); c.stroke();
  c.strokeStyle = 'rgba(255,240,220,.18)'; c.lineWidth = 4; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(-8 + i * 4, 170 - i * 30); c.bezierCurveTo(-20, 120 - i * 20, 16, 80 - i * 18, -4, 40 - i * 14); c.stroke(); }
  c.strokeStyle = '#6a4a2a'; c.lineWidth = 12; [[-150, -170], [-70, -230], [40, -240], [140, -180]].forEach(([a, b]) => { c.beginPath(); c.moveTo(0, -40); c.quadraticCurveTo(a * .4, b * .5, a, b); c.stroke(); });
  [[-150, -190, -.4], [-70, -250, -.1], [40, -262, .1], [140, -200, .4], [-110, -110, -.6], [100, -120, .6]].forEach(([a, b, r], i) => vineLeaf(a, b, .34, 0, r + Math.sin(t * 1.3 + i) * .04));
  [[-60, -110], [60, -120]].forEach(([a, b], i) => { c.save(); c.translate(a, b); c.scale(.5, .5); grapes(0, 0, 1, GR.black, 0, i + 2); c.restore(); }); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { topShade(.7); bottomShade(.5);   // footage: Etna seen from Taormina
  title2(TX.a1, TX.a2, 420, pop(t, .15, .5), true, 96); tag(TX.etna, 540, 1300, pop(t, T.h2 + .1, .45), true, 60); }
function shVolcano(t) { topShade(.6); bottomShade(.6);   // footage: the crater of Etna from above
  tag(TX.highest, 540, 440, pop(t, T.alt - .3, .45), true, 40); const mk = pop(t, T.mil - .4, .45); if (mk > 0) { c.save(); c.translate(540, 1260); const z = Math.min(mk, 1.05); c.scale(z, z); disc(0, 0, 110); vineLeaf(0, -30, .32, 0, 0); fitTxt(TX.m1000, 0, 48, 40, 180, { w: 800, col: K.wine }); c.restore(); } }
function shSoil(t) { bgPaper(t, .1); lavaSoil(540, 930, 1.0, pop(t, S.soil + .1, .5), t); tag(TX.sand, 540, 440, pop(t, T.sab - .25, .45), true, 50);
  const lk = pop(t, T.col - .2, .45); if (lk > 0) { c.save(); c.globalAlpha = Math.min(1, lk); c.strokeStyle = '#f2a23a'; c.lineWidth = 6; c.setLineDash([14, 10]); c.lineDashOffset = -NOW * 30; rr(150, 1000, 780, 230, 20); c.stroke(); c.restore(); } tag(TX.lava, 540, 1340, lk, false, 44); }
function shContrade(t) { bgPaper(t, .1); etnaTop(540, 930, 1.05, pop(t, S.contrade + .1, .5), t, io(seg(t, T.con - .6, T.con + .8))); tag(TX.contrade, 540, 430, pop(t, T.con - .3, .45), true, 54); tag(TX.cru, 540, 1390, pop(t, T.cru - .3, .45), false, 42); }
function shGrapes(t) { bgPaper(t, .1); [[300, T.ner, NR, TX.nm, TX.red, 0], [780, T.cari, GR.white, TX.car, TX.white, 1]].forEach(([x, at, cols, n, kind, i]) => { const k = pop(t, i ? at - .35 : S.grapes + .1, .45); if (k <= 0) return;
  c.save(); c.translate(x, 860); c.scale(Math.min(k, 1.05) * 1.3, Math.min(k, 1.05) * 1.3); grapes(0, 0, 1, cols, Math.sin(t * 1.2 + i) * .04, i * 3 + 2); c.restore(); tag(n, x, 1110, i ? k : pop(t, T.ner - .2, .45), true, 40); tag(kind, x, 1210, k, false, 36); }); }
function shStyle(t) { bgPaper(t, .1); glass(330, 920, Math.min(1, pop(t, S.style + .1, .45)), '#d0605a', '#8a2a30', .8, t); tag(TX.light, 330, 1240, pop(t, T.chi - .2, .45), false, 40);
  rate(720, 760, 5, pop(t, T.aci - .3, .45), TX.acid); const pk = pop(t, T.pin - .45, .45); if (pk > 0) { c.save(); c.translate(760, 1020); c.scale(Math.min(pk, 1.05) * .7, Math.min(pk, 1.05) * .7); grapes(0, 0, 1, GR.black, 0, 7); c.restore(); } tag(TX.pinot, 760, 1220, pk, true, 40); }
function shBush(t) { bgPaper(t, .1); alberello(540, 860, 1.25, pop(t, S.bush + .1, .5), t); tag(TX.alb, 540, 440, pop(t, T.alb - .3, .45), true, 52); tag(TX.y100, 540, 1340, pop(t, T.cen - .35, .45), true, 50); }
function shPhyl(t) { bgPaper(t, .1); const vk = pop(t, S.phyl + .1, .5); if (vk > 0) { c.save(); c.globalAlpha = Math.min(1, vk); const g = c.createLinearGradient(0, 900, 0, H); g.addColorStop(0, 'rgba(60,54,50,0)'); g.addColorStop(.2, 'rgba(60,54,50,.45)'); g.addColorStop(1, 'rgba(40,36,34,.6)'); c.fillStyle = g; c.fillRect(0, 900, W, H - 900); c.restore(); }
  roots(540, 1000, 1.15, vk); alberello(540, 800, .75, vk, t); louse(820, 520, 1.0, t, pop(t, T.fil - .3, .45)); crossX(820, 520, 140, pop(t, T.fil + .1, .4));
  tag(TX.phyl, 320, 520, pop(t, T.fil - .1, .45), true, 44); tag(TX.roots, 540, 1400, pop(t, T.rad - .3, .45), true, 46); }
function shDoc(t) { sea(false); if (!EM) return; const M = EM.si, [sx, sy] = M.pt.sc, [ex, ey] = M.pt.etna; const [cx, cy, s] = camEase([[0, sx, sy, .95], [T.pri - .3, ex - 120, ey + 20, 1.35]], t);
  drawMap(M, s, cx, cy, [['MLT', K.land2, '#b49a6c', 2], ['ITA', K.land2, '#b49a6c', 2], ['ITA:Sicily', K.land, '#8a6a3a', 3]]); const [px, py] = mapAt(M, 'etna', s, cx, cy); pin(px, py, pop(t, S.doc + .1, .4)); tag(TX.etna, px, py - 110, pop(t, S.doc + .2, .4), true, 42);
  const sk = pop(t, T.y68 - .4, .45); if (sk > 0) { c.save(); c.translate(540, 1300); const z = Math.min(sk, 1.05); c.scale(z, z); c.shadowColor = 'rgba(60,10,10,.35)'; c.shadowBlur = 18; c.fillStyle = '#8a1a2a'; c.beginPath(); for (let i = 0; i < 24; i++) { const an = i / 24 * Math.PI * 2, r = i % 2 ? 118 : 130; c.lineTo(Math.cos(an) * r, Math.sin(an) * r); } c.closePath(); c.fill();
    c.shadowColor = 'transparent'; fitTxt(TX.y1968, 0, 6, 70, 170, { serif: true, w: 800, col: '#ffe2d8' }); c.restore(); }
  tag(TX.doc, 540, 430, pop(t, T.pri - .2, .45), true, 46); vignette(); }
function shPay(t) { topShade(.55); bottomShade(.55);   // footage: the snowy crater, prickly pears below
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .3); }
SH = [[0, shHook, 1, 0], [S.volcano - .05, shVolcano, 1, 0], [S.soil - .05, shSoil, 0, 1], [S.contrade - .05, shContrade, 0, 1], [S.grapes - .05, shGrapes, 0, 1], [S.style - .05, shStyle, 0, 1],
  [S.bush - .05, shBush, 0, 1], [S.phyl - .05, shPhyl, 0, 1], [S.doc - .05, shDoc, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
