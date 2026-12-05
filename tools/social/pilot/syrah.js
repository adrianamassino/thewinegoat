/* Reel "Syrah or Shiraz?" (Dec 2026) — uses kit.js, uses art.js. One grape, two names, two styles: born in the northern Rhône (steep slopes of
   granite and schist); the story that it comes from Shiraz in Persia is a legend: DNA (Bowers et al., 1999) shows its parents are Dureza and
   Mondeuse Blanche, two old grapes of south-east France; Côte-Rôtie, Hermitage, Cornas; Rhône Syrah smells of blackberry, violet, black pepper —
   the pepper is rotundone, the same molecule as in peppercorns (AWRI, 2008); James Busby brought it to Australia in 1832, where it is called
   Shiraz; in the Barossa Valley some Shiraz vines were planted in the 1840s; Australian Shiraz is riper: black fruit, chocolate, sweet spice;
   the name on the label often hints at the style. Facts: WSET Level 3 (Syrah/Shiraz, Northern Rhône, Australia), AWRI.
   Footage: green Australian hills (Barossa line), French hills from a drone (the last words); the rest is drawn; maps from Natural Earth. */
'use strict';
kitScenes(['hook', 'origin', 'myth', 'rhone', 'pepper', 'rotund', 'australia', 'barossa', 'style', 'label', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-leaping-with-glass-of-red-wine.webp'], ['map', 'tools/social/pilot/syrahmap.js']]);
let YM = null; KIT.after = () => { YM = mapP(window.SYRAHMAP); };
const T = {
  sy: wordT(LI('hook'), 'syrah', .05), sh: wordT(LI('hook'), 'shiraz', .3), h2: LNt('hook', 1), same: wordT(LI('hook', 1), 'stessa', .3), styles: wordT(LI('hook', 1), 'stili', .95),
  fra: wordT(LI('origin'), 'francia', .15), rod: wordT(LI('origin'), 'rodano', .45), gra: wordT(LI('origin'), 'granito', .8),
  per: wordT(LI('myth'), 'persiana', .3), dna: wordT(LI('myth'), 'dna', .55), gen: wordT(LI('myth'), 'genitori', .75), fr2: wordT(LI('myth'), 'francesi', .97),
  cr: wordT(LI('rhone'), 'côterôtie', .45), he: wordT(LI('rhone'), 'hermitage', .7), co: wordT(LI('rhone'), 'cornas', .95),
  mora: wordT(LI('pepper'), 'mora', .45), vio: wordT(LI('pepper'), 'violetta', .65), pep: wordT(LI('pepper'), 'pepe', .9),
  real: wordT(LI('rotund'), 'reale', .25), rot: wordT(LI('rotund'), 'rotundone', .5), mol: wordT(LI('rotund'), 'molecola', .75), grani: wordT(LI('rotund'), 'grani', .95),
  y32: wordT(LI('australia'), '1832', .1), aus: wordT(LI('australia'), 'australia', .45), shz: wordT(LI('australia'), 'shiraz', .95),
  bar: wordT(LI('barossa'), 'barossa', .15), old: wordT(LI('barossa'), 'centosettantanni', .9),
  hot: wordT(LI('style'), 'caldo', .25), nera: wordT(LI('style'), 'nera', .55), cio: wordT(LI('style'), 'cioccolato', .75), spe: wordT(LI('style'), 'spezie', .95),
  lab: wordT(LI('label'), 'etichetta', .3), fre: wordT(LI('label'), 'fresco', .75), ric: wordT(LI('label'), 'ricco', .97),
  p2: wordT(LI('pay'), 'modi', .6),
};
const SY = ['#5a1a48', '#22051c'];   // Syrah in the glass: deep purple
const wxy = (lon, lat) => [(lon + 180) * 1000 / 360, (75 - lat) * 2.8123];   // the world box of syrahmap.js
/* ---------- pictures ---------- */
function slope(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);   // a steep hillside of granite, terraced, with vines
  c.fillStyle = '#b8a48a'; c.beginPath(); c.moveTo(-180, 120); c.lineTo(160, -150); c.lineTo(180, 120); c.closePath(); c.fill();
  for (let i = 0; i < 6; i++) { const yy = 90 - i * 42, xx = -150 + i * 52; c.fillStyle = '#8f7a62'; rr(xx, yy, 120, 12, 4); c.fill(); c.strokeStyle = '#4f7a2a'; c.lineWidth = 6; c.lineCap = 'round'; for (let j = 0; j < 3; j++) { c.beginPath(); c.moveTo(xx + 20 + j * 34, yy); c.lineTo(xx + 20 + j * 34, yy - 26); c.stroke(); } }
  for (let i = 0; i < 14; i++) { c.fillStyle = rnd(i) > .5 ? '#d8ccbc' : '#9a8a78'; c.beginPath(); c.arc(-120 + rnd(i + 3) * 280, 60 + rnd(i + 5) * 50, 6 + rnd(i) * 8, 0, 7); c.fill(); } c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { const g = c.createRadialGradient(540, 900, 80, 540, 900, 1150); g.addColorStop(0, '#4a1238'); g.addColorStop(1, '#14040e'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const q = 1 - seg(t, T.h2 - .55, T.h2 - .2);
  if (q > 0) title2(TX.q1, TX.q2, 420, pop(t, .15, .5) * q, true, 110); else title2(TX.a1, TX.a2, 420, pop(t, T.h2 - .15, .5), true, 104);
  [[300, T.sy, TX.syrah, flagFR, '#2a3a22'], [780, T.sh, TX.shiraz, flagAU, '#2a2a3a']].forEach(([x, at, n, fl, gl]) => { const k = pop(t, at - .25, .45); bottleB(x, 880, .95, k, { glass: gl });
    tag(n, x, 1140, k, true, 50); fl(x, 1250, 110, pop(t, at - .1, .45)); });
  const qk = pop(t, T.sh + .1, .4) * q; if (qk > 0) { c.save(); c.translate(540, 880); c.scale(Math.min(qk, 1.05), Math.min(qk, 1.05)); disc(0, 0, 70); txt('?', 0, 6, 90, { serif: true, w: 800, col: K.wine }); c.restore(); }
  const ek = pop(t, T.same - .25, .45); if (ek > 0) { c.save(); c.translate(540, 880); c.scale(Math.min(ek, 1.05), Math.min(ek, 1.05)); disc(0, 0, 70); txt('=', 0, 4, 100, { serif: true, w: 800, col: K.wine }); c.restore(); sparkle(540, 880, seg(t, T.same - .1, T.same + .6), 12, 90); } }
function shOrigin(t) { sea(false); if (!YM) return; const M = YM.fr, s = 1.0, cx = 560, cy = 560, zk = io(seg(t, T.rod - .4, T.rod + .3));
  drawMap(M, s, cx, cy, [['ESP', K.land2, '#b49a6c', 2], ['ITA', K.land2, '#b49a6c', 2], ['CHE', K.land2, '#b49a6c', 2], ['DEU', K.land2, '#b49a6c', 2], ['BEL', K.land2, '#b49a6c', 2], ['LUX', K.land2, '#b49a6c', 2], ['NLD', K.land2, '#b49a6c', 2], ['GBR', K.land2, '#b49a6c', 2], ['FRA', K.land, '#8a6a3a', 4]]);
  c.save(); cam(cx, cy, s); riverLine(M.riv['Rhône'], seg(t, T.rod - .6, T.rod + .4), s, 6); c.restore();
  if (zk > 0) { c.save(); c.globalAlpha = zk; drawMap(M, s, cx, cy, [['north', 'rgba(140,42,79,.5)', K.wine, 4, 12]]); c.restore(); }
  const [lx, ly] = mapAt(M, 'lyon', s, cx, cy); c.fillStyle = K.ink; c.beginPath(); c.arc(lx, ly, 9, 0, 7); c.fill(); txt('Lyon', lx + 18, ly - 6, 32, { al: 'left', w: 800, col: K.ink });
  tag(TX.rhone, 540, 450, pop(t, T.rod - .2, .45), true, 50); flagFR(320, 560, 120, pop(t, T.fra - .2, .45));
  slope(800, 1290, .8, pop(t, T.gra - .35, .45)); tag(TX.slopes, 540, 1460, pop(t, T.gra - .2, .45), false, 36); vignette(); }
function shMyth(t) { bgPaper(t, .1); const lk = pop(t, S.myth + .15, .5), dk = pop(t, T.dna - .2, .45), mv = io(seg(t, T.dna - .6, T.dna + .05)), py = lerp(860, 470, mv), ps = lerp(1.05, .62, mv);
  if (lk > 0) { c.save(); c.globalAlpha = 1 - .45 * mv; scrollTale(540, py, ps, lk, TX.persia); c.restore(); }   // the tale, on an old scroll, from the first word
  stamp(TX.legend, 540 + 230 * ps, py + 95 * ps, pop(t, T.dna - .15, .45), .12);
  const sq = pop(t, T.dna + .1, .45); [[270, T.gen - .3], [810, T.gen + .05]].forEach(([x, at]) => slotQ(x, 960, 120, sq * (1 - seg(t, at, at + .25))));
  if (dk > 0) { c.save(); c.translate(540, 720); c.scale(Math.min(dk, 1.05), Math.min(dk, 1.05)); helix(0, 0, 1, t); c.restore(); tag(TX.dna, 700, 720, dk, false, 36); }
  const P = [[TX.p1, T.gen - .1, 270, GR.black], [TX.p2, T.gen + .25, 810, GR.white]];
  P.forEach(([n, at, x, cols], i) => { const k = pop(t, at - .2, .45); if (k <= 0) return; c.save(); c.translate(x, 960); c.scale(Math.min(k, 1.05) * .95, Math.min(k, 1.05) * .95); grapes(0, 0, 1, cols, Math.sin(t * 1.3 + i) * .04, i * 5); c.restore();
    tag(n, x, 1130, k, true, i ? 32 : 36); const lk2 = seg(t, at + .2, at + .8); if (lk2 > 0) { c.save(); c.strokeStyle = K.gold; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, 1170); c.quadraticCurveTo(x, 1250, lerp(x, 540, lk2), lerp(1170, 1250, lk2)); c.stroke(); c.restore(); } });
  const ck = pop(t, T.fr2 - .35, .45); if (ck > 0) { c.save(); c.translate(540, 1300); c.scale(Math.min(ck, 1.05) * .8, Math.min(ck, 1.05) * .8); grapes(0, 0, 1, GR.black, 0, 8); c.restore(); tag(TX.french, 540, 1440, ck, false, 34); flagFR(720, 1300, 80, ck); } }
function shRhone(t) { sea(false); if (!YM) return; const M = YM.rh, s = .98, cx = 500, cy = 470;
  drawMap(M, s, cx, cy, [['FRA', K.land, '#b49a6c', 2]]); c.save(); cam(cx, cy, s); riverLine(M.riv['Rhône'], 1, s, 9); c.restore();
  [['vienne', 'Vienne'], ['valence', 'Valence']].forEach(([n, lab]) => { const [x, y] = mapAt(M, n, s, cx, cy); c.fillStyle = K.ink; c.beginPath(); c.arc(x, y, 9, 0, 7); c.fill(); txt(lab, x + 18, y - 6, 32, { al: 'left', w: 800, col: K.ink }); });
  [['cote', 'ampuis', TX.cote, T.cr], ['hermitage', 'tain', TX.hermitage, T.he], ['cornas', 'cornas', TX.cornas, T.co]].forEach(([z, p, lab, at], i) => { const k = pop(t, at - .3, .45); if (k <= 0) return;
    c.save(); c.globalAlpha = Math.min(1, k); drawMap(M, s, cx, cy, [[z, 'rgba(140,42,79,.55)', K.wine, 4]]); c.restore(); const [x, y] = mapAt(M, p, s, cx, cy); pin(x, y, k); tag(lab, x - 230, y - 10, k, true, 42); });
  vignette(); }
function shPepper(t) { bgPaper(t, .15); glass(540, 930, .95, SY[0], SY[1], .8, t);
  [['blackberry', TX.blackberry, T.mora, 210, 700, false], ['violet', TX.violet, T.vio, 870, 700, false], ['peppercorns', TX.pepper, T.pep, 540, 1330, true]].forEach(([f, n, a, x, y, up]) => aromaDisc(f, x, y, pop(t, a - .2, .45), n, { r: 100, above: up })); }
function shRotund(t) { bgPaper(t, .1);
  molecule(540, 690, 1.05, t, pop(t, T.rot - .2, .5)); tag(TX.rotundone, 540, 450, pop(t, T.rot - .2, .45), true, 50);
  aromaDisc('peppercorns', 270, 1150, pop(t, T.grani - .35, .45), null, { r: 120 });
  const gk = pop(t, S.rotund + .1, .45), gm = io(seg(t, T.rot - .75, T.rot - .15)); if (gk > 0) { c.save(); c.translate(lerp(540, 810, gm), lerp(860, 1150, gm)); const gz = Math.min(gk, 1.05) * lerp(.95, .55, gm); c.scale(gz, gz); glass(0, 0, 1, SY[0], SY[1], .8, t); c.restore(); }   // the glass first, big; it steps aside for the molecule
  const ek = pop(t, T.mol - .2, .45); if (ek > 0) { c.save(); c.translate(540, 1150); c.scale(Math.min(ek, 1.05), Math.min(ek, 1.05)); disc(0, 0, 66); txt('=', 0, 4, 96, { serif: true, w: 800, col: K.wine }); c.restore(); }
  tag(TX.same, 540, 1390, pop(t, T.mol - .1, .45), false, 40); }
function shAustralia(t) { sea(false); if (!YM) return; const M = YM.w, s = 1.05, cx = 600, cy = 200;
  drawMap(M, s, cx, cy, [['land', K.land, '#b49a6c', 1.5]]);
  const R = [[4.85, 45.1], [-9, 38], [-19, 15], [-6, -18], [18, -37], [60, -42], [110, -41], [151.2, -33.9]].map(([a, b]) => wxy(a, b)), rk = io(seg(t, T.y32, T.aus + .2));
  c.save(); cam(cx, cy, s); goldRoute(R, rk, s, 7); c.restore(); const [ox, oy] = mapAt(M, 'rhone', s, cx, cy); pin(ox, oy, 1, K.gold);
  const [ax, ay] = mapAt(M, 'sydney', s, cx, cy); pin(ax, ay, pop(t, T.aus - .2, .45)); flagAU(ax - 60, ay + 120, 120, pop(t, T.aus - .1, .45));
  tag(TX.y1832, 540, 470, pop(t, T.y32 - .2, .45), true, 54); tag(TX.shiraz, 540, 1250, pop(t, T.shz - .3, .45), true, 60); vignette(); }
function shBarossa(t) { topShade(.6); bottomShade(.55);   // footage: green hills in Australia
  tag(TX.barossa, 540, 460, pop(t, T.bar - .2, .45), true, 54);
  const k = pop(t, T.old - .5, .5); if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); c.translate(540, 880); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); c.shadowColor = 'rgba(10,4,6,.85)'; c.shadowBlur = 30; fitTxt('170+', 0, 0, 200, 900, { serif: true, w: 800, col: '#f3d488' }); c.restore(); tag(TX.old, 540, 1040, k, false, 40); } }
function shStyle(t) { bgPaper(t, .25); sun(860, 470, 50, t); tag(TX.warm, 470, 460, pop(t, T.hot - .2, .45), true, 44);
  glass(540, 930, .95, SY[0], SY[1], .8, t);
  [['blackberry', TX.blackfruit, T.nera, 210, 760, false], ['chocolate', TX.chocolate, T.cio, 870, 760, false], ['spice', TX.spice, T.spe, 540, 1330, true]].forEach(([f, n, a, x, y, up]) => aromaDisc(f, x, y, pop(t, a - .2, .45), n, { r: 100, above: up })); }
function shLabel(t) { bgPaper(t, .1); const k = pop(t, T.lab - .3, .45), bk = pop(t, S.label + .1, .45);
  bottleB(300, 860, 1.0, bk, { glass: '#2a3a22' }); bottleB(780, 860, 1.0, bk, { glass: '#2a2a3a', band: '#b8862b' });
  tag(TX.syrah, 300, 1130, k, true, 48); tag(TX.shiraz, 780, 1130, k, true, 48);
  const fk = pop(t, T.fre - .3, .45), rk = pop(t, T.ric - .3, .45); if (fk > 0) snowflake(300, 560, 50 * Math.min(fk, 1), Math.min(1, fk), '#7fb0d8'); if (rk > 0) sun(780, 560, 46 * Math.min(rk, 1), t);
  tag(TX.fresh, 300, 1240, fk, false, 40); tag(TX.rich, 780, 1240, rk, false, 40); }
function shPay(t) { topShade(.55); bottomShade(.55);   // footage: French hills from a drone
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .3); }
SH = [[0, shHook, 1, 1], [S.origin - .05, shOrigin, 0, 1], [S.myth - .05, shMyth, 0, 1], [S.rhone - .05, shRhone, 0, 1], [S.pepper - .05, shPepper, 0, 1], [S.rotund - .05, shRotund, 0, 1],
  [S.australia - .05, shAustralia, 0, 1], [S.barossa - .05, shBarossa, 1, 0], [S.style - .05, shStyle, 0, 1], [S.label - .05, shLabel, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
