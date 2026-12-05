/* Reel "Carmenère: the grape Chile called Merlot" (Dec 2026) — uses kit.js, uses art.js. An old Bordeaux grape, widely grown there in the
   18th century; after phylloxera (late 19th century) it was hardly replanted in France (difficult to grow); cuttings had reached Chile a few
   years before (1850s); there it grew mixed with Merlot and for over a century was taken for Merlot; in 1994 the French ampelographer
   Jean-Michel Boursiquot recognised it; 24 November is Carmenère Day in Chile; the name comes from carmine (crimson autumn leaves); black
   fruit, spice, a green-pepper note, soft tannins. Facts: WSET Level 3 (Chile), Wines of Chile.
   Footage: Chilean mountains at dusk (hook), withered grapes on bare vines (phylloxera line), a river in Patagonia at dusk (the last words);
   the rest is drawn; maps from Natural Earth. */
'use strict';
kitScenes(['hook', 'bordeaux', 'phyl', 'chile', 'confused', 'found', 'day', 'name', 'taste', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-with-magnifying-glass-behind-wine-books.webp'], ['map', 'tools/social/pilot/carmeneremap.js']]);
let CR = null; KIT.after = () => { CR = mapP(window.CARMENEREMAP); };
const T = {
  me: wordT(LI('hook'), 'merlot', .95), h2: LNt('hook', 1), other: wordT(LI('hook', 1), 'unaltra', .2), gone: wordT(LI('hook', 1), 'scomparsa', .95),
  car: wordT(LI('bordeaux'), 'carmenère', .1), bdx: wordT(LI('bordeaux'), 'bordeaux', .45), c18: wordT(LI('bordeaux'), 'settecento', .95),
  c19: wordT(LI('phyl'), 'dellottocento', .15), fil: wordT(LI('phyl'), 'fillossera', .25), rip: wordT(LI('phyl'), 'ripiantò', .6), diff: wordT(LI('phyl'), 'difficile', .85),
  cl: wordT(LI('chile'), 'cile', .95), prima: wordT(LI('chile'), 'prima', .3),
  mer: wordT(LI('confused'), 'merlot', .3), sec: wordT(LI('confused'), 'secolo', .55), dif: wordT(LI('confused'), 'differenza', .95),
  y94: wordT(LI('found'), '1994', .05), bou: wordT(LI('found'), 'boursiquot', .55), ric: wordT(LI('found'), 'riconobbe', .75), was: wordT(LI('found'), 'carmenère', .97),
  d24: wordT(LI('day'), '24', .4), gio: wordT(LI('day'), 'giornata', .75),
  carm: wordT(LI('name'), 'carminio', .3), aut: wordT(LI('name'), 'autunno', .5), fire: wordT(LI('name'), 'fuoco', .95),
  nf: wordT(LI('taste'), 'neri', .3), spe: wordT(LI('taste'), 'spezie', .45), pep: wordT(LI('taste'), 'peperone', .7), soft: wordT(LI('taste'), 'morbidi', .97),
  p2: wordT(LI('pay'), 'ritrovata', .6),
};
const CA = ['#6a1a3a', '#2a0618'];
const WSX = 1000 / (360 * Math.cos(13.5 * Math.PI / 180)), wxy = (lon, lat) => [(lon + 180) * 1000 / 360, (84 - lat) * WSX];   // the world box: lon -180..180, lat -57..84, 1000 wide
function dateParts() { const d = new Date(2026, 10, 24); try { return [new Intl.DateTimeFormat(TL.lang, { day: 'numeric' }).format(d), new Intl.DateTimeFormat(TL.lang, { month: 'long' }).format(d)]; } catch (e) { return ['24', '11']; } }
/* ---------- shots ---------- */
function shHook(t) { topShade(.65); bottomShade(.55);   // footage: mountains in Chile at dusk
  const q = 1 - seg(t, T.h2 - .55, T.h2 - .2); flagCL(540, 430, 130, pop(t, .2, .45) * q);
  const gk = pop(t, .4, .5); if (gk > 0) { c.save(); c.translate(540, 900); c.scale(Math.min(gk, 1.05) * 1.8, Math.min(gk, 1.05) * 1.8); grapes(0, 0, 1, GR.black, Math.sin(t * 1.4) * .04, 4); c.restore(); }
  tag(TX.merlot, 540, 1200, pop(t, T.me - .25, .45), true, 60); crossX(540, 1200, 130, pop(t, T.other - .2, .4));
  if (q <= 0) title2(TX.a1, TX.a2, 430, pop(t, T.h2 - .15, .5), true, 104); }
const NB = ['ESP', 'PRT', 'ITA', 'CHE', 'BEL', 'LUX', 'DEU', 'GBR', 'IRL', 'AND', 'MCO', 'NLD', 'AUT', 'CZE', 'DNK', 'SVN', 'HRV', 'DZA', 'TUN', 'MAR', 'LIE', 'SMR', 'VAT'].map((k) => [k, K.land2, '#b49a6c', 2]);
function shBordeaux(t) { sea(false); if (!CR) return; const M = CR.fr, [fx, fy] = M.pt.fc, [ux, uy] = M.pt.bordeaux, gk = io(seg(t, T.bdx - .4, T.bdx + .3));
  const [cx, cy, s] = camEase([[0, fx, fy - 70, 1.62], [T.bdx - .55, ux + 60, uy - 30, 2.1]], t);
  drawMap(M, s, cx, cy, [...NB, ['FRA', K.land, '#8a6a3a', 4], ['FRA/Gironde', `rgba(140,42,79,${.15 + .4 * gk})`, K.wine, 3]]);
  const [bx, by] = mapAt(M, 'bordeaux', s, cx, cy); pin(bx, by, pop(t, T.bdx - .1, .4)); tag(TX.bordeaux, bx + 190, by + 50, pop(t, T.bdx, .4), false, 38);
  tag(TX.carmenere, 540, 440, pop(t, T.car - .2, .45), true, 56); tag(TX.c18, 540, 545, pop(t, T.c18 - .25, .45), false, 40); vignette(); }
function shPhyl(t) { topShade(.6); bottomShade(.6);   // footage: withered grapes on bare vines
  tag(TX.c19, 540, 450, pop(t, T.c19 - .2, .45), false, 44); louse(540, 820, 1.7, t, pop(t, T.fil - .3, .5)); tag(TX.phyl, 540, 1080, pop(t, T.fil - .15, .45), true, 54);
  stamp(TX.gone, 540, 1230, pop(t, T.rip - .2, .45), -.08, '#e05050'); tag(TX.hard, 540, 1380, pop(t, T.diff - .25, .45), false, 38); }
function shChile(t) { sea(false); if (!CR) return; const M = CR.w, [ux, uy] = wxy(-0.58, 40), [vx, vy] = wxy(-35, 8);
  const [cx, cy, s] = camEase([[0, ux, uy, 2.9], [S.chile + .5, vx, vy, 2.35]], t);
  drawMap(M, s, cx, cy, [['land', K.land, '#b49a6c', 1.5]]);
  const R = [[-0.58, 44.84], [-12, 40], [-26, 12], [-34, -18], [-52, -45], [-67, -57], [-80, -48], [-74, -36], [-71.6, -33.05]].map(([a, b]) => wxy(a, b)), rk = io(seg(t, S.chile + .2, T.cl));
  c.save(); cam(cx, cy, s); goldRoute(R, rk, s, 7); c.restore(); const [ox, oy] = mapAt(M, 'bordeaux', s, cx, cy); pin(ox, oy, 1, K.gold);
  const [sx, sy] = mapAt(M, 'santiago', s, cx, cy); pin(sx, sy, pop(t, T.cl - .3, .45)); flagCL(sx + 160, sy + 60, 120, pop(t, T.cl - .2, .45));
  tag(TX.before, 540, 300, pop(t, T.prima - .2, .45), false, 44); tag(TX.chile, 540, 1450, pop(t, T.cl - .2, .45), true, 60); vignette(); }
function shConfused(t) { bgPaper(t, .1); const k1 = pop(t, S.confused + .1, .45), k2 = pop(t, T.mer - .1, .45);
  if (k1 > 0) { c.save(); c.translate(300, 880); c.scale(Math.min(k1, 1.05) * 1.4, Math.min(k1, 1.05) * 1.4); grapes(0, 0, 1, GR.black, Math.sin(t * 1.3) * .04, 2); c.restore(); }
  if (k2 > 0) { c.save(); c.translate(780, 880); c.scale(Math.min(k2, 1.05) * 1.4, Math.min(k2, 1.05) * 1.4); grapes(0, 0, 1, GR.black, Math.sin(t * 1.3 + 1) * .04, 2); c.restore(); }
  tag('?', 300, 1130, k1, false, 50); tag(TX.merlot, 780, 1130, k2, true, 46);
  const ek = pop(t, T.mer + .2, .45); if (ek > 0) { c.save(); c.translate(540, 880); c.scale(Math.min(ek, 1.05), Math.min(ek, 1.05)); disc(0, 0, 66); txt('=', 0, 4, 96, { serif: true, w: 800, col: K.wine }); c.restore(); }
  tag(TX.century, 540, 470, pop(t, T.sec - .25, .45), true, 48); }
function shFound(t) { bgPaper(t, .1); const lk = pop(t, S.found + .05, .45), rk = io(seg(t, T.ric - .2, T.was + .2));
  if (lk > 0) { c.save(); c.translate(540, 860); c.scale(Math.min(lk, 1.05) * 1.6, Math.min(lk, 1.05) * 1.6); grapes(0, 0, 1, GR.black, 0, 6); c.restore(); }
  magnifier(lerp(420, 640, rk), lerp(760, 820, rk), 150, pop(t, T.bou - .3, .45));
  tag(TX.y1994, 540, 450, pop(t, T.y94 - .2, .45), true, 54); tag(TX.expert, 540, 560, pop(t, T.bou - .25, .45), false, 38);
  const ck = pop(t, T.was - .35, .45); tag(TX.carmenere, 540, 1260, ck, true, 64); sparkle(540, 1260, seg(t, T.was - .2, T.was + .6), 14, 160); }
function shDay(t) { bgPaper(t, .2); const [dd, mm] = dateParts();
  calendarPage(540, 880, 1.25, pop(t, T.d24 - .3, .5), dd, mm);
  flagCL(540, 400, 140, pop(t, S.day + .05, .45)); tag(TX.day, 540, 1270, pop(t, T.gio - .3, .45), true, 46); }
const FL = [[150, 0, .9, .3], [880, .5, 1, .26], [330, 1.1, .8, .22], [760, 1.6, .95, .28], [980, 2.3, .85, .2], [80, 2.8, 1, .24]];
function shName(t) { bgPaper(t, .15); const rk = io(seg(t, T.aut - .3, T.fire + .2));
  for (const [x0, d, red, sc] of FL) { const u = t - (T.aut + d); if (u < 0) continue; const y = -120 + u * 330; if (y > 2050) continue;
    c.save(); c.globalAlpha = Math.min(1, u * 2) * .9; vineLeaf(x0 + Math.sin(u * 1.6 + x0) * 60, y, sc, red, Math.sin(u * 2 + x0) * .6); c.restore(); }
  vineLeaf(540, 900, 1.9, rk, Math.sin(t * 1.2) * .04); tag(TX.carmin, 540, 440, pop(t, T.carm - .2, .45), true, 54); }
function shTaste(t) { bgPaper(t, .15); glass(540, 900, .9, CA[0], CA[1], .8, t);
  [['blackberry', TX.blackfruit, T.nf, 190, 770], ['spice', TX.spice, T.spe, 890, 770], ['pepper', TX.pepper, T.pep, 540, 430]].forEach(([f, n, a, x, y]) => aromaDisc(f, x, y, pop(t, a - .2, .45), n, { r: 92 }));
  rate(560, 1400, 2, pop(t, T.soft - .3, .4), TX.soft); }
function shPay(t) { topShade(.55); bottomShade(.55);   // footage: a river in Patagonia at dusk
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .3); }
SH = [[0, shHook, 1, 0], [S.bordeaux - .05, shBordeaux, 0, 1], [S.phyl - .05, shPhyl, 1, 0], [S.chile - .05, shChile, 0, 1], [S.confused - .05, shConfused, 0, 1], [S.found - .05, shFound, 0, 1],
  [S.day - .05, shDay, 0, 1], [S.name - .05, shName, 0, 1], [S.taste - .05, shTaste, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
