/* Reel "Phylloxera: the insect that nearly destroyed European wine" (Dec 2026) — uses kit.js, uses art.js. Grape phylloxera, an
   aphid-like insect about 1 mm long (UC IPM, NSW DPI), came from North America with imported vines around 1860; in France it was
   first noticed in 1863 at Pujaut (Gard); it feeds on the roots, and the vine slowly dies; over about fifteen years it devastated more
   than 40% of French vineyards, then spread across most of Europe; the remedy: grafting European vines onto resistant American
   rootstocks, still the norm in most of the world; it is not a pest in sandy soils, and Chile has never had it (Wikipedia, Great French
   Wine Blight; UC IPM; WSET Level 3). The insect is much enlarged, drawn by us; the maps from Natural Earth (the spread across Europe is a
   picture of the idea, not a survey). Footage: grapes on the vine (last words). */
'use strict';
kitScenes(['hook', 'came', 'first', 'roots', 'damage', 'europe', 'graft', 'today', 'safe', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-detective-with-magnifying-glass-and-red-wine.webp'], ['map', 'tools/social/pilot/fillosseramap.js']]);
let FM = null; KIT.after = () => { FM = mapP(window.FILLOSSERAMAP); };
const T = {
  mil: wordT(LI('hook'), 'millimetro', .4), dis: wordT(LI('hook'), 'distrutto', .7), h2: LNt('hook', 1), fil: wordT(LI('hook', 1), 'fillossera', .7),
  ame: wordT(LI('came'), 'america', .3), ott: wordT(LI('came'), 'dellottocento', .6), vit: wordT(LI('came'), 'viti', .85),
  y63: wordT(LI('first'), '1863', .5), sud: wordT(LI('first'), 'sud', .8),
  rad: wordT(LI('roots'), 'radici', .35), muo: wordT(LI('roots'), 'muore', .95),
  qui: wordT(LI('damage'), 'quindici', .2), qua: wordT(LI('damage'), 'quaranta', .6), fra: wordT(LI('damage'), 'francesi', .95),
  dif: wordT(LI('europe'), 'diffuse', .4), eur: wordT(LI('europe'), 'europa', .9),
  sol: wordT(LI('graft'), 'soluzione', .1), inn: wordT(LI('graft'), 'innestare', .3), eu2: wordT(LI('graft'), 'europee', .45), am2: wordT(LI('graft'), 'americane', .65), res: wordT(LI('graft'), 'resistono', .85),
  mon: wordT(LI('today'), 'mondo', .45), ins: wordT(LI('today'), 'innestate', .95),
  sab: wordT(LI('safe'), 'sabbiosi', .25), cil: wordT(LI('safe'), 'cile', .7),
  p2: wordT(LI('pay'), 'cambiato', .6),
};
/* ---------- drawings ---------- */
const EUB = { lon0: -12, lat1: 72, k: Math.cos(48 * Math.PI / 180) }; EUB.sx = 1000 / (44 * EUB.k);
const eup = (lon, lat) => [(lon - EUB.lon0) * EUB.k * EUB.sx, (EUB.lat1 - lat) * EUB.sx];
const WXY = (lon, lat) => [(lon + 180) * 1000 / 360, (84 - lat) * 1000 / (360 * Math.cos(13.5 * Math.PI / 180))];
const SPOTS = [[4.8, 44], [3.5, 43.6], [-0.6, 44.8], [4.7, 47], [4, 49.1], [1.5, 47.4], [7.4, 48.2], [-2.5, 42.5], [-3.7, 39], [-7.8, 41.2], [-8.6, 41.6], [11.2, 43.5], [8, 44.7], [12.3, 45.6], [14.7, 41], [15, 37.5],
  [7, 49.9], [8.2, 49.8], [16, 48.3], [21.4, 48.1], [17.6, 46.8], [22, 44], [25.5, 42.6], [23, 38], [28.5, 46.5], [14.5, 45.9], [6.5, 46.5], [-9.1, 38.8]];
function vineIcon(x, y, s, dead, t, graft) { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = dead ? '#8a8070' : '#5a3a1e'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-8, -50, 0, -100); c.stroke();
  if (graft) { c.fillStyle = '#c8a46a'; rr(-12, -46, 24, 16, 5); c.fill(); }
  [[-34, -112, -.5], [30, -118, .4], [0, -140, 0]].forEach(([a, b, r]) => vineLeaf(a, b, .3, dead, r + Math.sin(t * 1.4 + a) * .04)); if (!dead) { c.save(); c.translate(10, -84); c.scale(.32, .32); grapes(0, 0, 1, GR.black, 0, 2); c.restore(); }
  c.restore(); }
function soilBox(y, h) { const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#8e6c44'); g.addColorStop(1, '#4a3420'); c.fillStyle = g; c.fillRect(0, y, W, h); c.fillStyle = '#6f8f3c'; c.fillRect(0, y - 12, W, 16); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .15); const mk = pop(t, .4, .5); magnifier(540, 920, 290, mk); louse(540, 930, 2.2, t, mk); title2(TX.a1, TX.a2, 400, pop(t, .15, .5), false, 92);
  tag(TX.name, 540, 1330, pop(t, T.fil - .3, .45), true, 64); }
function shCame(t) { sea(false); if (!FM) return; const M = FM.w, [mx, my] = WXY(-35, 42); const [cx, cy, s] = camEase([[0, mx, my, 2.5]], t);
  drawMap(M, s, cx, cy, [['land', K.land, '#b49a6c', 1.5]]); const R = [[-74, 40.7], [-55, 42], [-35, 44], [-15, 45], [-5, 46], [-1.2, 45.5]].map(([a, b]) => WXY(a, b)), rk = io(seg(t, S.came + .3, T.vit + .2));
  c.save(); cam(cx, cy, s); goldRoute(R, rk, s, 7); c.restore(); const q = partial(R, rk), [bx, by] = q[q.length - 1]; const [sx, sy] = atMap(bx, by, s, cx, cy); if (rk > 0 && rk < 1) boat(sx, sy - 6, 1.6, 0, true);
  const [ux, uy] = atMap(...WXY(-74, 40.7), s, cx, cy); pin(ux, uy, pop(t, T.ame - .3, .4)); tag(TX.usa, ux + 40, uy + 90, pop(t, T.ame - .2, .4), true, 44);
  tag(TX.y1860, 540, 430, pop(t, T.ott - .3, .45), false, 46); louse(860, 1380, .7, t, pop(t, T.vit - .2, .45)); vignette(); }
function shFirst(t) { sea(false); if (!FM) return; const M = FM.eu, [ex, ey] = M.pt.ec, [px, py] = M.pt.pujaut; const [cx, cy, s] = camEase([[0, ex, ey, 1.3], [T.y63 - .5, px, py - 30, 3.4]], t);
  drawMap(M, s, cx, cy, [...['ESP', 'PRT', 'ITA', 'CHE', 'BEL', 'LUX', 'DEU', 'AUT', 'NLD', 'GBR', 'IRL', 'DNK', 'CZE', 'POL', 'MAR', 'DZA', 'TUN', 'AND', 'MCO', 'LIE', 'SVN', 'HRV', 'HUN', 'SVK'].map((k) => [k, K.land2, '#b49a6c', 2]), ['FRA', K.land, '#8a6a3a', 3]]);
  const [qx, qy] = mapAt(M, 'pujaut', s, cx, cy); pin(qx, qy, pop(t, T.y63 - .3, .4)); tag(TX.y1863, qx, qy - 130, pop(t, T.y63 - .2, .4), true, 56); flagFR(540, 400, 150, pop(t, S.first + .05, .45));
  tag(TX.south, 540, 1420, pop(t, T.sud - .3, .45), false, 46); vignette(); }
function shRoots(t) { bgPaper(t, .1); soilBox(880, 700); const die = seg(t, T.muo - 1.4, T.muo + .3); c.save(); c.translate(540, 880); c.rotate(die * .08); vineIcon(0, 0, 2.6 - die * .2, die * .9, t, false); c.restore();
  roots(540, 880, 1.6, 1); const lk = pop(t, T.rad - .4, .45); [[440, 1160], [640, 1220], [520, 1320]].forEach(([x, y], i) => louse(x, y, .32, t + i, lk));
  tag(TX.roots, 540, 1480, pop(t, T.rad - .2, .45), true, 44); tag(TX.dies, 840, 470, pop(t, T.muo - .3, .45), false, 44); }
function shDamage(t) { bgPaper(t, .1); flagFR(540, 420, 140, pop(t, S.damage + .05, .45)); const dk = seg(t, T.qua - .5, T.qua + .6);
  for (let i = 0; i < 10; i++) { const x = 180 + (i % 5) * 180, y = 860 + Math.floor(i / 5) * 300, dead = i < 4 ? Math.min(1, dk * 1.6 - i * .12) : i === 4 ? .45 * seg(dk, .6, 1) : 0; const k = pop(t, S.damage + .1 + i * .05, .35); if (k <= 0) continue;
    c.save(); c.globalAlpha = Math.min(1, k); vineIcon(x, y, 1.1, Math.max(0, dead), t, false); c.restore(); }
  tag(TX.y15, 540, 560, pop(t, T.qui - .3, .45), false, 44); tag(TX.p40, 540, 1330, pop(t, T.qua - .2, .45), true, 60); tag(TX.fr, 540, 1450, pop(t, T.fra - .3, .45), false, 40); }
function shEurope(t) { sea(false); if (!FM) return; const M = FM.eu, [ex, ey] = M.pt.ec; const s = 1.3, cx = ex, cy = ey + 40;
  drawMap(M, s, cx, cy, [...['MAR', 'DZA', 'TUN', 'LBY', 'EGY', 'TUR', 'RUS', 'BLR', 'UKR', 'MDA', 'LTU', 'LVA', 'EST', 'FIN', 'SWE', 'NOR', 'CYP'].map((k) => [k, K.land2, '#b49a6c', 2]),
    ...['FRA', 'ESP', 'PRT', 'ITA', 'CHE', 'BEL', 'LUX', 'DEU', 'AUT', 'NLD', 'GBR', 'IRL', 'DNK', 'CZE', 'POL', 'HUN', 'SVK', 'SVN', 'HRV', 'BIH', 'SRB', 'MNE', 'ALB', 'MKD', 'GRC', 'BGR', 'ROU', 'KOS', 'LIE', 'MCO', 'SMR', 'AND'].map((k) => [k, K.land, '#8a6a3a', 2])]);
  const u = seg(t, S.europe, T.eur + .3), o = eup(4.8, 44), D = SPOTS.map(([a, b]) => { const p = eup(a, b); return [p, Math.hypot(p[0] - o[0], p[1] - o[1])]; }), md = Math.max(...D.map((d) => d[1]));
  D.forEach(([p, d], i) => { const k = seg(u * md * 1.15, d - 10, d + 30); if (k <= 0) return; const [x, y] = atMap(p[0], p[1], s, cx, cy); c.fillStyle = `rgba(176,38,46,${.75 * k})`; c.beginPath(); c.arc(x, y, 12 + 10 * k + Math.sin(t * 3 + i) * 2, 0, 7); c.fill(); });
  tag(TX.europe, 540, 1450, pop(t, T.eur - .4, .45), true, 50); vignette(); }
function shGraft(t) { bgPaper(t, .1); soilBox(1000, 600); const k1 = pop(t, T.eu2 - .4, .45), k2 = pop(t, T.am2 - .4, .45), k3 = pop(t, T.inn - .2, .45);
  if (k2 > 0) { c.save(); c.globalAlpha = Math.min(1, k2); roots(540, 1000, 1.5, 1); c.strokeStyle = '#7a5530'; c.lineWidth = 26; c.lineCap = 'round'; c.beginPath(); c.moveTo(540, 1000); c.lineTo(540, 900); c.stroke(); c.restore(); flagUS(800, 1250, 130, k2); tag(TX.am, 540, 1450, k2, true, 44); }
  if (k1 > 0) { c.save(); c.globalAlpha = Math.min(1, k1); c.translate(540, 900 - (1 - Math.min(1, k1)) * 60); vineIcon(0, 0, 2.4, 0, t, false); c.restore(); tag(TX.eu, 540, 430, k1, true, 44); }
  if (k3 > 0) { c.save(); c.translate(540, 905); c.scale(Math.min(k3, 1.05), Math.min(k3, 1.05)); c.fillStyle = '#c8a46a'; rr(-34, -22, 68, 44, 10); c.fill(); c.strokeStyle = '#8a6a3a'; c.lineWidth = 4; for (let i = -1; i <= 1; i++) { c.beginPath(); c.moveTo(-34, i * 12); c.lineTo(34, i * 12 + 6); c.stroke(); } c.restore(); tag(TX.graft, 790, 900, k3, false, 44); }
  if (t < T.eu2 - .4) { slotQ(540, 760, 90, pop(t, S.graft + .05, .4)); } }
function shToday(t) { bgPaper(t, .1); for (let r = 0; r < 3; r++) for (let i = 0; i < 5; i++) { const k = pop(t, S.today + .05 + (r * 5 + i) * .04, .35); if (k <= 0) continue; c.save(); c.globalAlpha = Math.min(1, k); vineIcon(150 + i * 195, 720 + r * 270, .9, 0, t, true); c.restore(); }
  tag(TX.today, 540, 430, pop(t, T.mon - .4, .45), true, 50); tag(TX.graft, 540, 1450, pop(t, T.ins - .3, .45), false, 46); }
function shSafe(t) { bgPaper(t, .1); const sk = pop(t, S.safe + .05, .45); if (sk > 0) { c.save(); c.globalAlpha = Math.min(1, sk); c.fillStyle = '#e8cf94'; c.beginPath(); c.moveTo(0, 1150); c.quadraticCurveTo(160, 1000, 330, 1100); c.quadraticCurveTo(450, 1030, 560, 1150); c.lineTo(560, 1350); c.lineTo(0, 1350); c.closePath(); c.fill();
    c.fillStyle = 'rgba(180,140,80,.35)'; for (let i = 0; i < 40; i++) { c.beginPath(); c.arc(rnd(i) * 540, 1120 + rnd(i + 5) * 220, 3, 0, 7); c.fill(); } c.restore(); vineIcon(270, 1110, 1.2, 0, t, false); }
  tag(TX.sand, 280, 1430, pop(t, T.sab - .3, .45), false, 40); flagCL(790, 900, 230, pop(t, T.cil - .4, .45)); tag(TX.chile, 790, 1110, pop(t, T.cil - .2, .45), true, 52); }
function shPay(t) { topShade(.55); bottomShade(.55); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .3); }   // footage: grapes on the vine
SH = [[0, shHook, 0, 1], [S.came - .05, shCame, 0, 1], [S.first - .05, shFirst, 0, 1], [S.roots - .05, shRoots, 0, 1], [S.damage - .05, shDamage, 0, 1], [S.europe - .05, shEurope, 0, 1],
  [S.graft - .05, shGraft, 0, 1], [S.today - .05, shToday, 0, 1], [S.safe - .05, shSafe, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
