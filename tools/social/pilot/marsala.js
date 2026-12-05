/* Reel "Marsala: a Sicilian wine born of an English merchant" (Dec 2026) — uses kit.js, uses art.js. In 1773 the Englishman John
   Woodhouse sent the first documented shipment to England, adding grape spirit so it would survive the voyage (a fortified wine);
   Admiral Nelson ordered large quantities for his sailors; on 11 May 1860 Garibaldi and the Thousand landed at Marsala; a sweet
   Marsala still bears his name, Garibaldi Dolce (a traditional term of the DOC); white grapes: Grillo, Catarratto, Inzolia; ageing
   from Fine (1 year) to Vergine Stravecchio (10 years); dry, medium-dry or sweet (Italy Magazine, "Marsala – a taste of history";
   Consorzio / disciplinare Marsala DOC; WSET Level 3). Footage: the Sicilian coast near Marsala (hook, last words); the rest is drawn;
   the maps from Natural Earth (the route is a sketch). */
'use strict';
kitScenes(['hook', 'spirit', 'nelson', 'gar', 'gd', 'grapes', 'ages', 'styles', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-traveller-with-wine-map-and-suitcase.webp'], ['map', 'tools/social/pilot/marsalamap.js']]);
let MS = null; KIT.after = () => { MS = mapP(window.MARSALAMAP); };
const T = {
  ing: wordT(LI('hook'), 'inglese', .9), h2: LNt('hook', 1), y73: wordT(LI('hook', 1), '1773', .1), woo: wordT(LI('hook', 1), 'woodhouse', .35), car: wordT(LI('hook', 1), 'carico', .7), inn: wordT(LI('hook', 1), 'inghilterra', .95),
  acq: wordT(LI('spirit'), 'acquavite', .45), for: wordT(LI('spirit'), 'fortificato', .95),
  nel: wordT(LI('nelson'), 'nelson', .3), mar: wordT(LI('nelson'), 'marinai', .95),
  y60: wordT(LI('gar'), '1860', .1), gar: wordT(LI('gar'), 'garibaldi', .3), msl: wordT(LI('gar'), 'marsala', .7), mil: wordT(LI('gar'), 'mille', .95),
  nom: wordT(LI('gd'), 'nome', .7), gd: wordT(LI('gd'), 'garibaldi', .85),
  gri: wordT(LI('grapes'), 'grillo', .55), cat: wordT(LI('grapes'), 'catarratto', .75), inz: wordT(LI('grapes'), 'inzolia', .95),
  fin: wordT(LI('ages'), 'fine', .15), ver: wordT(LI('ages'), 'vergine', .7), die: wordT(LI('ages'), 'dieci', .95),
  sec: wordT(LI('styles'), 'secco', .45), sem: wordT(LI('styles'), 'semisecco', .7), dol: wordT(LI('styles'), 'dolce', .95),
  p2: wordT(LI('pay'), 'passaporto', .75),
};
const AMB = ['#c98a3a', '#7a3a12'];
/* ---------- drawings ---------- */
function ship(x, y, s, t, k = 1) { if (k <= 0) return; c.save(); c.translate(x, y + Math.sin(t * 1.6) * 6); c.rotate(Math.sin(t * 1.2) * .03); const z = s * Math.min(k, 1.05); c.scale(z, z);
  c.fillStyle = '#5a3a1e'; c.beginPath(); c.moveTo(-230, 0); c.lineTo(230, 0); c.lineTo(180, 90); c.lineTo(-190, 90); c.closePath(); c.fill(); c.fillStyle = '#c8a46a'; c.fillRect(-200, 20, 380, 10);
  c.fillStyle = '#2a1a0e'; for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(-150 + i * 60, 55, 9, 0, 7); c.fill(); }
  c.strokeStyle = '#3a2a1a'; c.lineWidth = 10; [-90, 60].forEach((mx) => { c.beginPath(); c.moveTo(mx, 0); c.lineTo(mx, -360); c.stroke(); });
  c.fillStyle = K.foam; [[-90, -340, 150, 130], [-90, -190, 170, 150], [60, -300, 130, 120], [60, -165, 150, 140]].forEach(([mx, my, w, h]) => { c.beginPath(); c.moveTo(mx - w / 2, my); c.quadraticCurveTo(mx, my + 20, mx + w / 2, my); c.lineTo(mx + w / 2 + 6, my + h); c.quadraticCurveTo(mx, my + h + 24, mx - w / 2 - 6, my + h); c.closePath(); c.fill(); });
  c.restore(); }
function seaBand(t, y = 1300) { c.fillStyle = '#5f9cc2'; c.fillRect(0, y, W, H - y); c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 5; for (let i = 0; i < 9; i++) { const yy = y + 40 + i * 60; c.beginPath(); for (let x = 0; x <= W; x += 20) { const v = yy + Math.sin(x / 60 + t * 2 + i) * 6; x ? c.lineTo(x, v) : c.moveTo(x, v); } c.stroke(); } }
function yearsBar(x, y, k, k1, k2) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const W0 = 860, L = x - W0 / 2, u = W0 / 10; c.fillStyle = 'rgba(94,18,48,.1)'; rr(L, y, W0, 60, 30); c.fill();
  c.fillStyle = AMB[0]; rr(L, y, u * 10 * Math.min(1, k2 > 0 ? 1 : k1 > 0 ? .1 : 0), 60, 30); c.fill(); [0, 1, 5, 10].forEach((v) => txt(String(v), L + v * u, y + 100, 30, { w: 800, col: K.ink })); c.restore();
  if (k1 > 0) { tag(TX.fine, L + u * 1, y - 70, k1, false, 34); } if (k2 > 0) tag(TX.verg, L + u * 7, y - 150, k2, true, 34); }
/* ---------- shots ---------- */
function shHook(t) { topShade(.65); bottomShade(.5); title2(TX.a1, TX.a2, 420, pop(t, .15, .5), true, 92); }   // footage: the Sicilian coast near Marsala
function shRoute(t) { sea(false); if (!MS) return; const M = MS.eu, [ex, ey] = M.pt.ec; const s = 1.45, cx = ex, cy = ey;
  drawMap(M, s, cx, cy, [...['FRA', 'ESP', 'PRT', 'CHE', 'BEL', 'LUX', 'DEU', 'AUT', 'NLD', 'DNK', 'MAR', 'DZA', 'TUN', 'LBY', 'MLT', 'AND', 'MCO', 'SVN', 'HRV', 'BIH', 'MNE', 'ALB', 'GRC', 'CZE', 'POL', 'HUN', 'SVK', 'SRB', 'KOS', 'NOR', 'SWE', 'IRL'].map((k) => [k, K.land2, '#b49a6c', 2]), ['ITA', K.land, '#8a6a3a', 2], ['GBR', K.land, '#8a6a3a', 2]]);
  const EUP = (lon, lat) => { const k = Math.cos(45 * Math.PI / 180), sx = 1000 / (36 * k); return [(lon + 14) * k * sx, (64 - lat) * sx]; };
  const R = [[12.43, 37.8], [9.5, 37.6], [3, 37.4], [-5.6, 36], [-9.6, 38.5], [-10.2, 44], [-6, 48.8], [-2, 50.3]].map(([a, b]) => EUP(a, b)), rk = io(seg(t, T.y73 - .3, T.inn + .3));
  c.save(); cam(cx, cy, s); goldRoute(R, rk, s, 7); c.restore(); const q = partial(R, rk), [bx, by] = q[q.length - 1]; if (rk > 0 && rk < 1) { const [sx, sy] = atMap(bx, by, s, cx, cy); boat(sx, sy - 6, 1.5, 0, true); }
  const [mx, my] = mapAt(M, 'marsala', s, cx, cy); pin(mx, my, pop(t, T.h2, .4)); tag('Marsala', mx + 20, my + 80, pop(t, T.h2 + .1, .4), true, 40);
  tag(TX.y1773, 540, 400, pop(t, T.y73 - .2, .45), true, 56); tag(TX.wh, 540, 520, pop(t, T.woo - .3, .45), false, 44); const [ex2, ey2] = atMap(...EUP(-1.5, 51.2), s, cx, cy); tag(TX.eng, ex2, ey2 - 80, pop(t, T.inn - .4, .45), true, 44); vignette(); }
function shSpirit(t) { bgPaper(t, .1); barrelS(330, 900, .9, pop(t, S.spirit + .05, .5)); tag(TX.brandy, 330, 1180, pop(t, T.acq - .3, .45), true, 46);
  bottleB(790, 900, 1, pop(t, T.for - .7, .45), { glass: '#3a2414', capsule: '#c8a46a', band: K.gold }); tag(TX.fort, 790, 1220, pop(t, T.for - .3, .45), false, 40); }
function shNelson(t) { const g = c.createLinearGradient(0, 0, 0, 1300); g.addColorStop(0, '#cfe3ef'); g.addColorStop(1, '#eef3f0'); c.fillStyle = g; c.fillRect(0, 0, W, H); seaBand(t);
  ship(540, 1220, 1.25, t, pop(t, S.nelson + .05, .5)); [[200, 1380], [320, 1400], [860, 1390]].forEach(([x, y], i) => barrelS(x, y, .3, pop(t, T.mar - .6 + i * .1, .4))); tag(TX.nelson, 540, 430, pop(t, T.nel - .2, .45), true, 50); }
function shGar(t) { sea(false); if (!MS) return; const M = MS.si, [sx0, sy0] = M.pt.sc, [mx, my] = M.pt.marsala; const [cx, cy, s] = camEase([[0, sx0, sy0, 1.2], [T.msl - .5, mx + 60, my, 2.4]], t);
  drawMap(M, s, cx, cy, [['TUN', K.land2, '#b49a6c', 2], ['MLT', K.land2, '#b49a6c', 2], ['ITA', K.land2, '#b49a6c', 2], ['ITA:Sicily', K.land, '#8a6a3a', 3]]);
  const [px, py] = mapAt(M, 'marsala', s, cx, cy); pin(px, py, pop(t, T.msl - .3, .4)); tag('Marsala', px + 10, py + 80, pop(t, T.msl - .2, .4), true, 44);
  const bk = seg(t, T.gar - .2, T.mil + .3); if (bk > 0) [0, 1].forEach((i) => boat(px - 220 + 160 * bk + i * 50, py - 60 + i * 50, 1.6, 0, true));
  flagIT(540, 400, 150, pop(t, S.gar + .05, .45)); tag(TX.y1860, 540, 560, pop(t, T.y60 - .2, .45), true, 56); tag(TX.mille, 540, 1420, pop(t, T.mil - .4, .45), false, 46); vignette(); }
function shGd(t) { bgPaper(t, .1); bottleB(540, 880, 1.3, pop(t, S.gd + .05, .5), { glass: '#3a2414', capsule: '#c8a46a', label: '#f6ecd4', band: K.wine }); tag(TX.gd, 540, 1300, pop(t, T.gd - .3, .45), true, 56); tag(TX.dolce, 540, 470, pop(t, T.nom - .5, .45), false, 44); }
function shGrapes(t) { bgPaper(t, .1); [[T.gri, TX.gri], [T.cat, TX.cat], [T.inz, TX.inz]].forEach(([a, lab], i) => { const x = 200 + i * 340, k0 = pop(t, S.grapes + .05 + i * .12, .4);
    if (k0 > 0) { c.save(); c.translate(x, 860); c.scale(.85 * Math.min(k0, 1.05), .85 * Math.min(k0, 1.05)); grapes(0, 0, 1, GR.white, Math.sin(t + i) * .04, i); c.restore(); } tag(lab, x, 1100, pop(t, a - .3, .45), true, 40); }); }
function shAges(t) { bgPaper(t, .1); bottleB(540, 640, .7, pop(t, S.ages + .05, .45), { glass: '#3a2414', capsule: '#c8a46a', band: K.gold }); yearsBar(540, 1080, pop(t, S.ages + .15, .45), pop(t, T.fin - .3, .45), pop(t, T.ver - .3, .45)); }
function shStyles(t) { bgPaper(t, .1); [[T.sec, 0, TX.secco], [T.sem, 1, TX.semi], [T.dol, 3, TX.dolce]].forEach(([a, n, lab], i) => { const x = 200 + i * 340, k0 = pop(t, S.styles + .05 + i * .1, .4), k = pop(t, a - .3, .45);
    glass(x, 960, .75 * Math.min(1, k0), AMB[0], AMB[1], .8, t); if (k > 0 && n) { c.save(); c.globalAlpha = Math.min(1, k); cubes(x, 640, .8, n); c.restore(); } tag(lab, x, 1220, k, i === 2, 40); }); }
function shPay(t) { topShade(.55); bottomShade(.55); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .3); }   // footage: the Sicilian coast
SH = [[0, shHook, 1, 0], [T.h2 - .05, shRoute, 0, 1], [S.spirit - .05, shSpirit, 0, 1], [S.nelson - .05, shNelson, 0, 1], [S.gar - .05, shGar, 0, 1], [S.gd - .05, shGd, 0, 1],
  [S.grapes - .05, shGrapes, 0, 1], [S.ages - .05, shAges, 0, 1], [S.styles - .05, shStyles, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
