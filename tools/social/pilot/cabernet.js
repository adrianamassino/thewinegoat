/* Reel "Cabernet Sauvignon: a red grape with a white parent" (Dec 2026) — uses kit.js, uses art.js. The most planted wine grape in the world
   (about 340,000 ha, OIV data for 2015); in 1997 a DNA study at the University of California, Davis (Bowers & Meredith, Nature Genetics) found
   its parents: Cabernet Franc and Sauvignon Blanc, hence the name; probably born by chance in the 17th century in south-west France;
   small berries, thick skins: deep colour, high tannin; ripens late, likes warmth: in Bordeaux on the Left Bank (Médoc, Graves), on gravel
   that holds the heat; grown everywhere (California, Chile, Australia, Bolgheri in Tuscany); blackcurrant, black cherry, sometimes green
   bell pepper; with oak and age cedar, vanilla, tobacco. Facts: WSET Level 3 (Cabernet Sauvignon, Bordeaux), OIV.
   Footage: vineyards from a drone (hook), a walk between vine rows (the last words); the rest is drawn; maps from Natural Earth. */
'use strict';
kitScenes(['hook', 'dna', 'name', 'born', 'skin', 'late', 'world', 'taste', 'oak', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-winking-with-glass-of-red-wine.webp'], ['map', 'tools/social/pilot/cabernetmap.js']]);
let CM = null; KIT.after = () => { CM = mapP(window.CABERNETMAP); };
const T = {
  most: wordT(LI('hook'), 'piantata', .7), h2: LNt('hook', 1), white: wordT(LI('hook', 1), 'bianca', .95),
  y97: wordT(LI('dna'), '1997', .05), dna: wordT(LI('dna'), 'dna', .2), cal: wordT(LI('dna'), 'california', .45), par: wordT(LI('dna'), 'genitori', .6), cf: wordT(LI('dna'), 'franc', .82), sb: wordT(LI('dna'), 'blanc', .97),
  sei: wordT(LI('born'), 'seicento', .3), fra: wordT(LI('born'), 'francia', .55), spo: wordT(LI('born'), 'spontaneo', .85),
  small: wordT(LI('skin'), 'piccoli', .2), thick: wordT(LI('skin'), 'spessa', .4), dark: wordT(LI('skin'), 'scuri', .75), tan: wordT(LI('skin'), 'tannini', .95),
  tardi: wordT(LI('late'), 'tardi', .1), hot: wordT(LI('late'), 'caldo', .25), bdx: wordT(LI('late'), 'bordeaux', .4), left: wordT(LI('late'), 'sinistra', .55), grav: wordT(LI('late'), 'ghiaia', .75), heat: wordT(LI('late'), 'calore', .95),
  ca: wordT(LI('world'), 'california', .25), cl: wordT(LI('world'), 'cile', .4), au: wordT(LI('world'), 'australia', .55), bo: wordT(LI('world'), 'bolgheri', .95),
  cas: wordT(LI('taste'), 'ribes', .3), bch: wordT(LI('taste'), 'ciliegia', .55), pep: wordT(LI('taste'), 'peperone', .9),
  bot: wordT(LI('oak'), 'botte', .2), ced: wordT(LI('oak'), 'cedro', .55), van: wordT(LI('oak'), 'vaniglia', .75), tob: wordT(LI('oak'), 'tabacco', .95),
  p2: wordT(LI('pay'), 'classico', .7),
};
const CS = ['#6a1028', '#2a0410'];   // Cabernet in the glass: deep, almost opaque
/* ---------- pictures ---------- */
function cutBerry(x, y, r, k, skinK) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z);
  c.fillStyle = '#240818'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill();   // the thick skin
  if (skinK > 0) { c.strokeStyle = `rgba(233,201,121,${skinK})`; c.lineWidth = 10; c.beginPath(); c.arc(0, 0, r + 12, 0, 7); c.stroke(); }
  const g = c.createRadialGradient(-r * .2, -r * .2, 4, 0, 0, r * .8); g.addColorStop(0, '#e7d0b0'); g.addColorStop(1, '#b8866e'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, r * .8, 0, 7); c.fill();
  c.fillStyle = '#7a4a22'; [[-r * .22, r * .1, .5], [r * .22, r * .08, -.5], [0, -r * .25, 0]].forEach(([a, b, rt]) => { c.save(); c.translate(a, b); c.rotate(rt); c.beginPath(); c.ellipse(0, 0, r * .08, r * .14, 0, 0, 7); c.fill(); c.restore(); });
  c.restore(); }
function word(s, x, y, size, col, a = 1) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.shadowColor = 'rgba(255,250,235,.9)'; c.shadowBlur = 16; txt(s, x, y, size, { al: 'left', serif: true, w: 800, col }); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { topShade(.65); bottomShade(.5);   // footage: vineyards from a drone
  const q = 1 - seg(t, T.h2 - .55, T.h2 - .2);
  if (q > 0) { title2(TX.t1, TX.t2, 420, pop(t, .15, .5) * q, true, 96); const hk = pop(t, T.most - .2, .5) * q; if (hk > 0) { c.save(); c.globalAlpha = Math.min(1, hk); c.translate(540, 980); c.scale(Math.min(hk, 1.05), Math.min(hk, 1.05));
    c.shadowColor = 'rgba(10,4,6,.85)'; c.shadowBlur = 30; fitTxt(TX.ha, 0, 0, 110, 960, { serif: true, w: 800, col: '#f3d488' }); c.restore(); } tag(TX.source, 540, 1110, hk, false, 30); }
  if (q <= 0) { title2(TX.a1, TX.a2, 420, pop(t, T.h2 - .15, .5), true, 104); const wk = pop(t, T.white - .45, .5); if (wk > 0) { c.save(); c.translate(540, 1000); c.scale(Math.min(wk, 1.05) * 2, Math.min(wk, 1.05) * 2); grapes(0, 0, 1, GR.white, Math.sin(t * 1.5) * .04, 3); c.restore(); sparkle(540, 1000, seg(t, T.white - .2, T.white + .6), 12, 140, '#f3e6a0'); } } }
function shDna(t) { bgPaper(t, .1);
  const hk = pop(t, S.dna + .2, .45); if (hk > 0) { c.save(); c.translate(540, 560); c.scale(Math.min(hk, 1.05) * 1.2, Math.min(hk, 1.05) * 1.2); helix(0, 0, 1, t); c.restore(); }
  tag(TX.y1997, 330, 560, pop(t, T.y97 - .15, .45), true, 44); tag(TX.uc, 540, 440, pop(t, T.cal - .3, .45), false, 34);
  const sq = pop(t, S.dna + .45, .45); [[260, 860, T.cf - .35], [820, 860, T.sb - .35], [540, 1255, T.par - .2]].forEach(([x, y, at]) => slotQ(x, y, 115, sq * (1 - seg(t, at, at + .25))));   // the family tree waits, empty
  const P = [[TX.cf, T.cf, 260, GR.black], [TX.sb, T.sb, 820, GR.white]];
  P.forEach(([n, at, x, cols], i) => { const k = pop(t, at - .35, .45); if (k <= 0) return; c.save(); c.translate(x, 860); c.scale(Math.min(k, 1.05) * 1.15, Math.min(k, 1.05) * 1.15); grapes(0, 0, 1, cols, Math.sin(t * 1.2 + i) * .04, i * 4); c.restore();
    tag(n, x, 1050, k, true, 36); const lk = seg(t, at, at + .6); if (lk > 0) { c.save(); c.strokeStyle = K.gold; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, 1090); c.quadraticCurveTo(x, 1180, lerp(x, 540, lk), lerp(1090, 1180, lk)); c.stroke(); c.restore(); } });
  const ck = pop(t, T.par - .2, .5); if (ck > 0) { c.save(); c.translate(540, 1255); c.scale(Math.min(ck, 1.05) * 1.05, Math.min(ck, 1.05) * 1.05); grapes(0, 0, 1, GR.black, 0, 9); c.restore(); c.fillStyle = K.wine; txt('?', 540, 1250, 90 * Math.min(ck, 1), { serif: true, w: 800, col: K.goldL }); } }
function shName(t) { bgPaper(t, .2); const a = S.name, u = io(seg(t, a + .45, a + 1.9)), size = 82;
  c.font = `800 ${size}px Fraunces`; const w = (s) => c.measureText(s).width;
  const [c1, f1] = TX.cf.split(' '), [s1, b1] = TX.sb.split(' '), [cc, ss] = TX.cs.split(' ');
  const totA = w(c1 + ' ' + f1), totB = w(s1 + ' ' + b1), totC = w(cc + ' ' + ss), xA = 540 - totA / 2, xB = 540 - totB / 2, xC = 540 - totC / 2;
  const k = pop(t, a + .05, .45); if (k <= 0) return;
  word(c1, lerp(xA, xC, u), lerp(720, 1080, u), size, K.ink, Math.min(1, k)); word(f1, xA + w(c1 + ' '), 720 + 160 * u, size, K.bronze, Math.min(1, k) * (1 - u));
  word(s1, lerp(xB, xC + w(cc + ' '), u), lerp(900, 1080, u), size, K.ink, Math.min(1, k)); word(b1, xB + w(s1 + ' '), 900 + 160 * u, size, K.bronze, Math.min(1, k) * (1 - u));
  const gk = seg(t, a + 1.7, a + 2.4); if (gk > 0) { c.save(); c.globalAlpha = gk; c.strokeStyle = K.gold; c.lineWidth = 6; c.beginPath(); c.moveTo(xC, 1150); c.lineTo(xC + totC * gk, 1150); c.stroke(); c.restore(); }
  sparkle(540, 1080, seg(t, a + 1.8, a + 2.6), 14, 160); }
function shBorn(t) { sea(false); if (!CM) return; const M = CM.fr, s = 1.0, cx = 420, cy = 520, gk = io(seg(t, T.fra - .4, T.fra + .3));
  drawMap(M, s, cx, cy, [['ESP', K.land2, '#b49a6c', 2], ['ITA', K.land2, '#b49a6c', 2], ['CHE', K.land2, '#b49a6c', 2], ['DEU', K.land2, '#b49a6c', 2], ['BEL', K.land2, '#b49a6c', 2], ['LUX', K.land2, '#b49a6c', 2], ['NLD', K.land2, '#b49a6c', 2],
    ['GBR', K.land2, '#b49a6c', 2], ['AND', K.land2, '#b49a6c', 2], ['FRA', K.land, '#8a6a3a', 4], ['FRA/Gironde', `rgba(140,42,79,${.15 + .4 * gk})`, K.wine, 3]]);
  const [bx, by] = mapAt(M, 'bordeaux', s, cx, cy); pin(bx, by, pop(t, T.fra - .1, .4)); txt(TX.bordeaux, bx + 30, by + 40, 36, { al: 'left', w: 800, col: K.ink });
  tag(TX.c17, 540, 450, pop(t, T.sei - .2, .45), true, 50); tag(TX.france, 640, 700, pop(t, T.fra - .2, .45), false, 40);
  const sk = pop(t, T.spo - .3, .45); if (sk > 0) { c.save(); c.translate(540, 1320); c.scale(Math.min(sk, 1.05) * .7, Math.min(sk, 1.05) * .7); grapes(-110, 0, 1, GR.black, -.1, 1); grapes(110, 0, 1, GR.white, .1, 4); c.restore(); tag(TX.chance, 540, 1440, sk, true, 40); }
  vignette(); }
function shSkin(t) { bgPaper(t, .1);
  cutBerry(330, 840, 190, pop(t, T.small - .3, .5), seg(t, T.thick - .2, T.thick + .3) * (1 - .5 * seg(t, T.dark, T.dark + .5)));
  tag(TX.small, 330, 560, pop(t, T.small - .15, .45), false, 40); tag(TX.thick, 330, 1110, pop(t, T.thick - .15, .45), true, 42);
  const gk = pop(t, T.dark - .35, .45); if (gk > 0) { c.save(); c.translate(790, 860); c.scale(Math.min(gk, 1.05) * .8, Math.min(gk, 1.05) * .8); glass(0, 0, 1, CS[0], CS[1], .82, t); c.restore(); }
  tag(TX.dark, 790, 560, gk, true, 40); rate(560, 1340, 5, pop(t, T.tan - .3, .4), TX.tannin); }
function shLate(t) { sea(false); if (!CM) return; const M = CM.bdx, s = 1.0, cx = 520, cy = 520, lk = io(seg(t, T.left - .4, T.left + .3));
  drawMap(M, s, cx, cy, [['FRA', K.land, '#b49a6c', 2], ['FRA/Gironde', '#f6ebcf', 'rgba(138,106,58,.6)', 3]]);
  c.save(); cam(cx, cy, s); riverLine(M.riv.Garonne, 1, s, 7); riverLine(M.riv.Dordogne, 1, s, 7); c.restore();
  if (lk > 0) { c.save(); c.globalAlpha = lk; drawMap(M, s, cx, cy, [['medoc', 'rgba(140,42,79,.45)', K.wine, 4, 14], ['graves', 'rgba(140,42,79,.45)', K.wine, 4, 14], ['right', 'rgba(184,134,43,.25)', 'rgba(138,106,58,.7)', 3, 12]]); c.restore(); }
  const [bx, by] = mapAt(M, 'bordeaux', s, cx, cy); c.fillStyle = K.ink; c.beginPath(); c.arc(bx, by, 11, 0, 7); c.fill(); txt(TX.bordeaux, bx + 22, by + 2, 38, { al: 'left', w: 800, col: K.ink });
  const [px, py] = mapAt(M, 'pauillac', s, cx, cy); tag(TX.left, px - 120, py - 60, pop(t, T.left - .2, .45), true, 40); tag(TX.medoc, px - 150, py + 20, pop(t, T.left, .45), false, 30);
  tag(TX.late, 540, 450, pop(t, T.tardi - .2, .45), true, 46); sun(880, 470, 46, t);
  const gk = pop(t, T.grav - .35, .45); if (gk > 0) { c.save(); c.globalAlpha = Math.min(1, gk); pebbles(540, 1180, 760, 210, seg(t, T.heat - .6, T.heat + .3), t); c.restore(); tag(TX.gravel, 540, 1180, gk, true, 40); tag(TX.heat, 540, 1440, pop(t, T.heat - .3, .45), false, 36); }
  vignette(); }
function shWorld(t) { sea(false); if (!CM) return; const M = CM.w, s = 1.05, cx = 500, cy = 200;
  drawMap(M, s, cx, cy, [['land', K.land, '#b49a6c', 1.5]]);
  const [ox, oy] = mapAt(M, 'bordeaux', s, cx, cy); pin(ox, oy, 1, K.gold);
  const L = [['napa', TX.napa, T.ca], ['chile', TX.chile, T.cl], ['coonawarra', TX.australia, T.au], ['bolgheri', TX.bolgheri, T.bo]];
  L.forEach(([k, n, at], i) => { const [x, y] = mapAt(M, k, s, cx, cy); pin(x, y, pop(t, at - .1, .4)); tag(n, 540, 1150 + i * 78, pop(t, at - .05, .4), true, 38); });
  tag(TX.bordeaux, 540, 470, pop(t, S.world + .1, .4), false, 40, '#fff3c9'); vignette(); }
function shTaste(t) { bgPaper(t, .15); glass(540, 930, .95, CS[0], CS[1], .8, t);
  [['blackcurrant', TX.cassis, T.cas, 210, 700, false], ['blackcherry', TX.bcherry, T.bch, 870, 700, false], ['pepper', TX.pepper, T.pep, 540, 1330, true]].forEach(([f, n, a, x, y, up]) => aromaDisc(f, x, y, pop(t, a - .2, .45), n, { r: 100, above: up })); }
function shOak(t) { bgPaper(t, .25); barrelS(540, 760, 1.05, pop(t, T.bot - .3, .5)); tag(TX.years, 540, 450, pop(t, T.bot - .1, .45), true, 44);
  [['cedar', TX.cedar, T.ced, 200], ['vanilla', TX.vanilla, T.van, 540], ['tobacco', TX.tobacco, T.tob, 880]].forEach(([f, n, a, x]) => aromaDisc(f, x, 1170, pop(t, a - .2, .45), n, { r: 100 })); }
function shPay(t) { topShade(.55); bottomShade(.55);   // footage: walking between vine rows
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .3); }
SH = [[0, shHook, 1, 0], [S.dna - .05, shDna, 0, 1], [S.name - .05, shName, 0, 1], [S.born - .05, shBorn, 0, 1], [S.skin - .05, shSkin, 0, 1], [S.late - .05, shLate, 0, 1],
  [S.world - .05, shWorld, 0, 1], [S.taste - .05, shTaste, 0, 1], [S.oak - .05, shOak, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
