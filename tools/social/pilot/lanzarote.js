/* Reel "Lanzarote: vines in volcanic ash" (Dec 2026) — uses kit.js, uses art.js. From 1730 to 1736 more than 30 volcanoes erupted on
   Lanzarote, burying a quarter of the island under lava and ash; rain on about 16 days a year, under 150 mm; in La Geria vines grow in
   deep hollows dug into the volcanic soil, each sheltered from the wind by a semicircular stone wall, the zoco; the ash layer traps
   humidity, protects the roots and reduces evaporation; the native grape is Malvasía Volcánica; the vines were never grafted onto
   American rootstock; a FAO Globally Important Agricultural Heritage System since 2025 (FAO newsroom "Lanzarote's volcanic miracle"
   and GIAHS page; Saveur: hollows dug so that the roots reach the soil below). Drawn, the map from Natural Earth; the last words over
   a sunset on Lanzarote (footage). */
'use strict';
kitScenes(['hook', 'erupt', 'dry', 'holes', 'zoco', 'ash', 'grape', 'ungraft', 'fao', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-leaping-by-grapevine.webp'], ['map', 'tools/social/pilot/lanzarotemap.js']]);
let LZ = null; KIT.after = () => { LZ = mapP(window.LANZAMAP); };
const T = {
  bu: wordT(LI('hook'), 'buche', .4), cen: wordT(LI('hook'), 'cenere', .75), h2: LNt('hook', 1), ger: wordT(LI('hook', 1), 'geria', .3), lan: wordT(LI('hook', 1), 'lanzarote', .6), can: wordT(LI('hook', 1), 'canarie', .95),
  y30: wordT(LI('erupt'), '1730', .15), tre: wordT(LI('erupt'), 'trenta', .45), qua: wordT(LI('erupt'), 'quarto', .7), lav: wordT(LI('erupt'), 'lava', .9),
  poc: wordT(LI('dry'), 'pochissimo', .35), mm: wordT(LI('dry'), 'centocinquanta', .7),
  sca: wordT(LI('holes'), 'scavarono', .3), rad: wordT(LI('holes'), 'radici', .65), ter: wordT(LI('holes'), 'terra', .85),
  mur: wordT(LI('zoco'), 'muretto', .3), ven: wordT(LI('zoco'), 'vento', .65), zoc: wordT(LI('zoco'), 'zoco', .95),
  cop: wordT(LI('ash'), 'coperta', .3), umi: wordT(LI('ash'), 'umidità', .6), eva: wordT(LI('ash'), 'evaporazione', .95),
  mal: wordT(LI('grape'), 'malvasía', .7),
  inn: wordT(LI('ungraft'), 'innestate', .6), ame: wordT(LI('ungraft'), 'americane', .95),
  y25: wordT(LI('fao'), '2025', .1), pat: wordT(LI('fao'), 'patrimoni', .6),
  p2: wordT(LI('pay'), 'eruzione', .8),
};
const ASH = '#2b2523', SOIL = '#8a5a34';
/* ---------- drawings ---------- */
function speckle(x, y, w, h, n, col, seed = 0) { c.fillStyle = col; for (let i = 0; i < n; i++) { c.beginPath(); c.arc(x + rnd(i + seed) * w, y + rnd(i * 3 + seed + 1) * h, 2 + rnd(i + seed + 5) * 4, 0, 7); c.fill(); } }
function pitTop(x, y, s, k, t, wall = 1) {   // a pit seen from above: the hollow, a vine inside, the half-moon stone wall (zoco) on the windward side
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); const g = c.createRadialGradient(0, 6, 8, 0, 0, 70); g.addColorStop(0, '#120e0d'); g.addColorStop(1, '#3a3230');
  c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, 70, 62, 0, 0, 7); c.fill(); c.fillStyle = '#5f8f3a'; [[-14, -6, 22], [14, -2, 24], [0, 14, 22], [-4, -18, 18]].forEach(([a, b, r]) => { c.beginPath(); c.arc(a, b, r, 0, 7); c.fill(); });
  c.fillStyle = '#86b84a'; c.beginPath(); c.arc(6, -8, 12, 0, 7); c.fill(); if (wall > 0) for (let i = 0; i <= 10; i++) { const an = Math.PI * (1.05 + i * .09), r = 92; c.fillStyle = i % 2 ? '#8a8078' : '#a89e92'; c.save(); c.translate(Math.cos(an) * r, Math.sin(an) * r); c.rotate(an + Math.PI / 2); rr(-17, -13, 34, 26, 8); c.fill(); c.restore(); }
  c.restore(); }
function geria(t, k, o = {}) {   // La Geria from above: black ash, pits with vines and half-moon walls
  c.fillStyle = ASH; c.fillRect(0, 0, W, H); speckle(0, 0, W, H, 420, 'rgba(120,100,90,.35)'); speckle(0, 0, W, H, 260, 'rgba(10,8,8,.5)', 77);
  for (let j = 0; j < 9; j++) for (let i = 0; i < 4; i++) { const x = 140 + i * 270 + (j % 2) * 135, y = 180 + j * 220; pitTop(x, y, o.s || .95, pop(t, (o.t0 || 0) + (i + j) * .06, .45) * k, t); } }
function cone(x, y, s, k, t, lava = 1) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#5a3a2a'; c.beginPath(); c.moveTo(-90, 40); c.lineTo(-24, -60); c.lineTo(24, -60); c.lineTo(90, 40); c.closePath(); c.fill();
  c.fillStyle = '#7a4a32'; c.beginPath(); c.moveTo(-24, -60); c.lineTo(-10, -60); c.lineTo(-50, 40); c.lineTo(-90, 40); c.closePath(); c.fill();
  if (lava) { c.fillStyle = '#f2702a'; c.beginPath(); c.moveTo(-18, -60); c.lineTo(18, -60); c.lineTo(8, -20); c.lineTo(30, 30); c.lineTo(-6, -10); c.closePath(); c.fill();
    for (let i = 0; i < 4; i++) { const ph = (t * .6 + i / 4) % 1; c.fillStyle = `rgba(90,80,76,${.7 * (1 - ph)})`; c.beginPath(); c.arc(Math.sin(i * 2 + t) * 14 + ph * 30, -80 - ph * 160, 24 + ph * 40, 0, 7); c.fill(); }
    c.fillStyle = '#ffb04a'; for (let i = 0; i < 5; i++) { const ph = (t * 1.2 + i / 5) % 1; c.beginPath(); c.arc((rnd(i) - .5) * 90 * ph, -64 - ph * 90 + ph * ph * 70, 6, 0, 7); c.fill(); } }
  c.restore(); }
function section(t, depth, o = {}) {   // ash over the old soil, a pit dug through the ash; depth 0..1 how far the pit is dug
  c.fillStyle = '#cfe0ea'; c.fillRect(0, 0, W, 640); const y0 = 640, y1 = 1060; c.fillStyle = SOIL; c.fillRect(0, y1, W, H - y1); speckle(0, y1, W, H - y1, 120, 'rgba(60,35,20,.35)', 9);
  c.fillStyle = ASH; c.beginPath(); c.moveTo(0, y0); c.lineTo(W, y0); c.lineTo(W, y1); c.lineTo(0, y1); c.closePath(); c.fill(); speckle(0, y0, W, y1 - y0, 160, 'rgba(130,110,100,.4)', 3);
  const d = io(Math.min(1, depth)); if (d > 0) { const bot = lerp(y0, y1 + 30, d), top = 360 * Math.min(1, d * 1.3); c.fillStyle = '#cfe0ea'; c.beginPath(); c.moveTo(540 - top, y0 - 1); c.lineTo(540 + top, y0 - 1); c.lineTo(540 + 90, bot); c.lineTo(540 - 90, bot); c.closePath(); c.fill();
    c.fillStyle = SOIL; c.fillRect(540 - 90, Math.min(bot, y1) , 180, Math.max(0, bot - y1 + 2)); }
  if (o.wall) { c.fillStyle = '#9a9088'; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { rr(110 + i * 62 + (j % 2) * 30, y0 - 46 - j * 44, 56, 40, 10); c.fill(); } }
  capPlate(); }
function capPlate(a = .88) { c.save(); c.globalAlpha = a; c.fillStyle = '#faf4e4'; rr(70, 1525, 940, 150, 75); c.fill(); c.restore(); }   // keeps the captions readable on dark ground
function vineIn(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = '#5a3d22'; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-10, -80, 6, -150); c.stroke();
  [[-50, -170, .5, -.4], [40, -190, .55, .4], [0, -230, .5, 0], [-70, -120, .45, -.8], [70, -130, .45, .8]].forEach(([a, b, sc, r]) => vineLeaf(a, b, sc, 0, r + Math.sin(t * 1.5) * .04)); c.save(); c.translate(30, -120); c.scale(.4, .4); grapes(0, 0, 1, GR.gold, Math.sin(t) * .05, 2); c.restore(); c.restore(); }
function gaugeR(x, y, s, k, level) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = 'rgba(255,255,255,.75)'; rr(-70, -260, 140, 460, 20); c.fill(); c.strokeStyle = '#6a7a86'; c.lineWidth = 6; rr(-70, -260, 140, 460, 20); c.stroke();
  c.fillStyle = '#6aa6d6'; rr(-62, 192 - 440 * level, 124, 440 * level, 14); c.fill(); c.fillStyle = '#6a7a86'; for (let i = 0; i < 9; i++) c.fillRect(30, 180 - i * 50, 40, 5); c.restore(); }
function quarterPie(x, y, r, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#e8dcc0'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.fillStyle = ASH; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, -Math.PI / 2, 0); c.closePath(); c.fill(); c.restore(); }
function windArrows(x, y, t, k, dir = 1) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k) * .9; c.strokeStyle = '#e8f2f8'; c.lineWidth = 8; c.lineCap = 'round';
  for (let i = 0; i < 4; i++) { const ph = (t * .8 + i / 4) % 1, yy = y + (i - 1.5) * 70, xx = x + dir * (ph * 300 - 150); c.beginPath(); c.moveTo(xx - dir * 70, yy); c.quadraticCurveTo(xx, yy - 18, xx + dir * 70, yy); c.stroke(); } c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { geria(t, 1, { t0: .1 }); const g = c.createLinearGradient(0, 0, 0, 700); g.addColorStop(0, 'rgba(0,0,0,.72)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 700); title2(TX.a1, TX.a2, 420, pop(t, .15, .5), true, 96); }
function shMap(t) { sea(false); if (!LZ) return; const M = LZ.ca, [lx, ly] = M.pt.lanzarote; const [cx, cy, s] = camEase([[T.h2, 500, 880, 1.1], [T.lan - .6, lx, ly, 7]], t);
  drawMap(M, s, cx, cy, [...['MAR', 'SAH', 'MRT', 'PRT', 'DZA'].map((k) => [k, K.land2, '#b49a6c', 2]), ['ESP', K.land, '#8a6a3a', 3]]); const [px, py] = mapAt(M, 'geria', s, cx, cy);
  pin(px, py, pop(t, T.ger - .3, .4)); tag(TX.geria, px, py + 70, pop(t, T.ger - .1, .45), true, 42); tag(TX.lanza, 540, 400, pop(t, T.lan - .3, .45), true, 60); tag(TX.canarie, 540, 490, pop(t, T.can - .3, .45), false, 42); vignette(); }
function shErupt(t) { sea(false); if (!LZ) return; const M = LZ.ca, [lx, ly] = M.pt.lanzarote, s = 7; drawMap(M, s, lx, ly, [['ESP', '#c8b49a', '#6a5a4a', 3]]);
  const [vx, vy] = mapAt(M, 'timanfaya', s, lx, ly); [[-60, -20, .9], [30, 40, .75], [-120, 70, .7], [60, -80, .6]].forEach(([dx, dy, sc], i) => cone(vx + dx, vy + dy, sc, pop(t, T.tre - .6 + i * .15, .45), t + i));
  tag(TX.years, 540, 400, pop(t, T.y30 - .2, .45), true, 60); tag(TX.volc, 540, 490, pop(t, T.tre - .2, .45), false, 44); quarterPie(860, 1260, 80, pop(t, T.qua - .3, .45)); tag(TX.quarter, 540, 1400, pop(t, T.lav - .5, .45), true, 40); vignette(); }
function shDry(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#f2d7a0'); g.addColorStop(1, '#f6ecd4'); c.fillStyle = g; c.fillRect(0, 0, W, H); sun(820, 520, 110 * Math.min(1, pop(t, S.dry + .05, .5)), t);
  gaugeR(400, 960, 1, pop(t, T.poc - .4, .45), .12 * seg(t, T.poc, T.mm)); tag(TX.rain, 540, 1360, pop(t, T.mm - .3, .45), true, 44); }
function shHoles(t) { section(t, seg(t, T.sca - .3, T.sca + 1.3)); vineIn(540, 1060, 1, pop(t, T.rad - .7, .5), t); roots(540, 1070, 1.1, seg(t, T.rad - .2, T.ter + .3));
  tag(TX.ash, 840, 700, pop(t, S.holes + .1, .45), true, 40); tag(TX.soil, 840, 1150, pop(t, T.ter - .3, .45), false, 40); tag(TX.holes, 540, 420, pop(t, T.sca - .2, .45), true, 52); }
function shZoco(t) { c.fillStyle = ASH; c.fillRect(0, 0, W, H); speckle(0, 0, W, H, 380, 'rgba(120,100,90,.35)', 4); pitTop(540, 960, 3.1, pop(t, S.zoco + .05, .5), t, 0);
  const wk = seg(t, T.mur - .5, T.mur + .6); if (wk > 0) { c.save(); c.translate(540, 960); c.scale(3.1, 3.1); for (let i = 0; i <= Math.round(10 * wk); i++) { const an = Math.PI * (1.05 + i * .09), r = 92; c.fillStyle = i % 2 ? '#8a8078' : '#a89e92'; c.save(); c.translate(Math.cos(an) * r, Math.sin(an) * r); c.rotate(an + Math.PI / 2); rr(-17, -13, 34, 26, 8); c.fill(); c.restore(); } c.restore(); }
  windArrows(540, 470, t, seg(t, T.ven - .5, T.ven), 1); tag(TX.wind, 180, 470, pop(t, T.ven - .3, .45), false, 40); tag(TX.zoco, 540, 1440, pop(t, T.zoc - .4, .45), true, 60); }
function shAsh(t) { section(t, 1); vineIn(540, 1060, 1, 1, t); roots(540, 1070, 1.1, 1); const dk = seg(t, T.umi - .8, T.umi + .4);
  for (let i = 0; i < 7; i++) { const ph = (t * .4 + i / 7) % 1, x = 120 + i * 140; c.fillStyle = `rgba(106,166,214,${dk * (1 - ph)})`; c.beginPath(); c.ellipse(x, 660 + ph * 380, 10, 14, 0, 0, 7); c.fill(); }
  const ek = pop(t, T.eva - .5, .45); if (ek > 0) { c.save(); c.globalAlpha = Math.min(1, ek); c.strokeStyle = '#d0302a'; c.lineWidth = 8; [260, 820].forEach((x) => { c.beginPath(); c.moveTo(x - 30, 600); c.quadraticCurveTo(x, 560, x + 30, 600); c.stroke(); }); c.restore(); crossX(260, 560, 50, ek); crossX(820, 560, 50, ek); }
  tag(TX.cover, 540, 420, pop(t, T.cop - .3, .45), true, 50); tag(TX.hum, 540, 1220, pop(t, T.umi - .3, .45), false, 40); tag(TX.evap, 540, 1300, pop(t, T.eva - .3, .45), false, 40); }
function shGrape(t) { bgPaper(t, .12); const gk = pop(t, S.grape + .05, .45); if (gk > 0) { c.save(); c.translate(330, 880); c.scale(1.1 * Math.min(gk, 1.05), 1.1 * Math.min(gk, 1.05)); grapes(0, 0, 1, GR.gold, Math.sin(t) * .04, 3); c.restore(); }
  glass(760, 980, .85 * Math.min(1, pop(t, S.grape + .3, .45)), '#f4e0a0', '#e0c068', .7, t); tag(TX.malv, 540, 1320, pop(t, T.mal - .4, .45), true, 50); }
function shUngraft(t) { section(t, 1); vineIn(540, 1060, 1, 1, t); roots(540, 1070, 1.1, 1); tag(TX.own, 840, 1150, pop(t, S.ungraft + .2, .45), false, 40);
  const nk = pop(t, T.inn - .4, .45); if (nk > 0) { c.save(); c.translate(260, 420); c.scale(Math.min(nk, 1.05), Math.min(nk, 1.05)); disc(0, 0, 110, { bg: '#fffaf0' }); c.strokeStyle = '#5a3d22'; c.lineWidth = 14; c.lineCap = 'round';
    c.beginPath(); c.moveTo(0, -70); c.lineTo(0, 70); c.stroke(); c.strokeStyle = '#b8862b'; c.lineWidth = 8; c.beginPath(); c.moveTo(-30, -6); c.lineTo(30, 6); c.stroke(); c.restore(); crossX(260, 420, 110, nk); }
  tag(TX.ungraft, 680, 420, pop(t, T.inn - .2, .45), true, 46); }
function shFao(t) { bgPaper(t, .15); scrollTale(540, 860, 1.15, pop(t, S.fao + .05, .5), TX.fao); tag(TX.faoyear, 540, 1180, pop(t, T.y25 - .2, .45), true, 50); laurel(540, 1320, 1, pop(t, T.pat - .3, .45)); }
function shPay(t) { topShade(.55); bottomShade(.5); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .3); }   // footage: sunset over the sea, Lanzarote
SH = [[0, shHook, 1, 0], [T.h2 - .05, shMap, 0, 1], [S.erupt - .05, shErupt, 0, 1], [S.dry - .05, shDry, 0, 1], [S.holes - .05, shHoles, 0, 1], [S.zoco - .05, shZoco, 1, 0],
  [S.ash - .05, shAsh, 0, 1], [S.grape - .05, shGrape, 0, 1], [S.ungraft - .05, shUngraft, 0, 1], [S.fao - .05, shFao, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
