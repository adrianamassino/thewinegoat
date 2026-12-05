/* Reel "Riesling: the white wine that smells of petrol" (Dec 2026) — uses kit.js, uses art.js. Riesling is the most planted grape in Germany;
   first named in a document of 1435 ("riesslingen", Rüsselsheim); on the Mosel it grows on slate slopes among the steepest in Europe; very high
   acidity, so the best wines age for decades; from bone dry to very sweet ("trocken" on the label = dry); young: citrus, green apple, peach,
   white flowers; with age a note like kerosene, which sommeliers call "petrol" (idrocarburo): it comes from TDN, a molecule that forms more in
   sun-exposed grapes (Australia). Facts: WSET Level 3 (Germany, Riesling), Wines of Germany (DWI), AWRI on TDN.
   Footage: the closing words only; everything else is drawn; the map from Natural Earth. */
'use strict';
kitScenes(['hook', 'who', 'born', 'mosel', 'acid', 'styles', 'young', 'petrol', 'tdn', 'fault', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-peering-over-open-wine-book.webp'], ['map', 'tools/social/pilot/rieslingmap.js']]);
let RM = null; KIT.after = () => { RM = mapP(window.RIESLINGMAP); };
const T = {
  h2: LNt('hook', 1),
  rie: wordT(LI('who'), 'riesling', .2), ger: wordT(LI('who'), 'germania', .95),
  doc: wordT(LI('born'), 'documento', .3), y35: wordT(LI('born'), '1435', .9),
  mos: wordT(LI('mosel'), 'mosella', .15), ard: wordT(LI('mosel'), 'ardesia', .5), rip: wordT(LI('mosel'), 'ripidi', .85),
  acid: wordT(LI('acid'), 'acidità', .2), inv: wordT(LI('acid'), 'invecchiano', .75), dec: wordT(LI('acid'), 'decenni', .95),
  sec: wordT(LI('styles'), 'secco', .2), dol: wordT(LI('styles'), 'dolcissimo', .4), tro: wordT(LI('styles'), 'trocken', .75),
  agr: wordT(LI('young'), 'agrumi', .35), mel: wordT(LI('young'), 'mela', .5), pes: wordT(LI('young'), 'pesca', .7), fio: wordT(LI('young'), 'fiori', .9),
  ker: wordT(LI('petrol'), 'kerosene', .5), idro: wordT(LI('petrol'), 'idrocarburo', .95),
  tdn: wordT(LI('tdn'), 'tdn', .25), sole: wordT(LI('tdn'), 'sole', .7), aus: wordT(LI('tdn'), 'australia', .95),
  dif: wordT(LI('fault'), 'difetto', .3), fir: wordT(LI('fault'), 'firma', .85),
  p2: wordT(LI('pay'), 'profumo', .6),
};
const PALE = ['#f6eeb8', '#e6d27e'], AGED = ['#e8b84a', '#b8801c'];
const hx = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mixC = (a, b, k) => { const A = hx(a), B = hx(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], k))).join(',')})`; };
/* ---------- drawings ---------- */
function slateSlope(x, y, s, k) {   // a very steep hillside of dark slate, with rows of vines, the river at its foot
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  c.fillStyle = '#7fb0c8'; rr(-230, 118, 460, 34, 10); c.fill();
  const g = c.createLinearGradient(-200, 120, 160, -170); g.addColorStop(0, '#5c6168'); g.addColorStop(1, '#3a3e44'); c.fillStyle = g;
  c.beginPath(); c.moveTo(-220, 122); c.lineTo(150, -175); c.lineTo(220, -150); c.lineTo(220, 122); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(200,205,212,.35)'; c.lineWidth = 3; for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(-180 + i * 40, 122); c.lineTo(-180 + i * 40 + 90, 40); c.stroke(); }
  c.lineCap = 'round'; for (let i = 0; i < 7; i++) { const bx = -170 + i * 50, by = 92 - i * 40; c.strokeStyle = '#6a4a2a'; c.lineWidth = 5; c.beginPath(); c.moveTo(bx, by); c.lineTo(bx, by - 30); c.stroke();
    c.fillStyle = '#5f9a3a'; c.beginPath(); c.arc(bx - 6, by - 34, 11, 0, 7); c.arc(bx + 8, by - 30, 10, 0, 7); c.fill(); }
  c.restore(); }
function meter(x, y, k, f) {   // five bars, like a signal meter, filled up to f (0..1)
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); for (let i = 0; i < 5; i++) { const h = 36 + i * 22, on = f * 5 > i + .2; c.fillStyle = on ? K.wine : 'rgba(94,18,48,.15)'; rr(x - 110 + i * 46, y - h, 34, h, 8); c.fill(); } c.restore(); }
function labelDE(x, y, k, hi) {   // a German wine label: the grape, and the word that says how dry it is
  if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  c.fillStyle = '#fbf5e6'; rr(-240, -110, 480, 220, 18); c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = K.gold; c.lineWidth = 4; rr(-222, -92, 444, 184, 12); c.stroke();
  fitTxt('Riesling', 0, -28, 70, 400, { serif: true, w: 800, col: K.ink }); fitTxt('trocken', 0, 50, 46, 400, { w: 800, col: K.wine });
  if (hi > 0) { c.font = '800 46px "DM Sans"'; const w = c.measureText('trocken').width; c.strokeStyle = K.gold; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(-w / 2, 84); c.lineTo(-w / 2 + w * hi, 84); c.stroke(); }
  c.restore(); }
function tdnMol(x, y, s, t, k) {   // TDN (1,1,6-trimethyl-1,2-dihydronaphthalene), drawn as chemists do: two fused rings, three methyl groups
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.rotate(Math.sin(t * .8) * .03);
  disc(0, 0, 210); c.strokeStyle = K.ink; c.lineWidth = 7; c.lineCap = 'round'; c.lineJoin = 'round';
  const A = [[-52, -60], [-104, -30], [-104, 30], [-52, 60], [0, 30], [0, -30]], B = [[52, -60], [104, -30], [104, 30], [52, 60], [0, 30], [0, -30]];
  const ring = (P) => { c.beginPath(); P.forEach(([a, b], i) => (i ? c.lineTo(a, b) : c.moveTo(a, b))); c.closePath(); c.stroke(); }; ring(A); ring(B);
  c.beginPath(); c.moveTo(-92, 26); c.lineTo(-52, 49); c.stroke();   // C3=C4
  c.beginPath(); c.arc(52, 0, 34, 0, 7); c.stroke();   // the aromatic ring
  c.beginPath(); c.moveTo(-52, -60); c.lineTo(-86, -110); c.moveTo(-52, -60); c.lineTo(-18, -110); c.moveTo(104, 30); c.lineTo(156, 60); c.stroke(); c.restore(); }
function person(x, y, s, col = K.ink) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.beginPath(); c.arc(0, -46, 20, 0, 7); c.fill(); c.beginPath(); c.moveTo(-28, 10); c.quadraticCurveTo(-28, -22, 0, -22); c.quadraticCurveTo(28, -22, 28, 10); c.closePath(); c.fill(); c.restore(); }
function heart(x, y, s, col = K.wine) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.beginPath(); c.moveTo(0, 18); c.bezierCurveTo(-34, -6, -26, -36, 0, -22); c.bezierCurveTo(26, -36, 34, -6, 0, 18); c.fill(); c.restore(); }
function balance(x, y, s, k, tilt, t) {   // a pair of scales; tilt > 0: the right pan goes down
  if (k <= 0) return null; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = K.bronze; rr(-90, 300, 180, 26, 10); c.fill(); rr(-12, -20, 24, 330, 8); c.fill();
  const L = [-300 * Math.cos(tilt), -300 * Math.sin(tilt)], R = [300 * Math.cos(tilt), 300 * Math.sin(tilt)];
  c.strokeStyle = K.bronze; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(L[0], L[1]); c.lineTo(R[0], R[1]); c.stroke(); c.fillStyle = K.gold; c.beginPath(); c.arc(0, 0, 18, 0, 7); c.fill();
  const pan = ([px, py]) => { c.strokeStyle = 'rgba(122,83,32,.8)'; c.lineWidth = 4; c.beginPath(); c.moveTo(px, py); c.lineTo(px - 90, py + 160); c.moveTo(px, py); c.lineTo(px + 90, py + 160); c.stroke();
    c.fillStyle = K.gold; c.beginPath(); c.moveTo(px - 110, py + 160); c.lineTo(px + 110, py + 160); c.quadraticCurveTo(px, py + 230, px - 110, py + 160); c.fill(); };
  pan(L); pan(R); c.restore(); return [[x + L[0] * z, y + (L[1] + 150) * z], [x + R[0] * z, y + (R[1] + 150) * z]]; }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .2);
  title2(TX.a1, TX.a2, 420, pop(t, .15, .5), false, 88);
  glass(330, 1010, Math.min(1, pop(t, .4, .45)), PALE[0], PALE[1], .8, t); fuelPump(780, 990, .95, pop(t, .8, .45), t);
  const qk = pop(t, 1.3, .4); if (qk > 0) { c.save(); c.translate(560, 980); c.scale(Math.min(qk, 1.05), Math.min(qk, 1.05)); disc(0, 0, 62); txt(t < T.h2 + .25 ? '?' : '=', 0, 6, 84, { serif: true, w: 800, col: K.wine }); c.restore(); }
  sparkle(330, 900, seg(t, T.h2 + .4, T.h2 + 1.3), 12, 150); tag(TX.plus, 540, 1340, pop(t, T.h2 + .7, .45), true, 54); }
function shWho(t) { bgPaper(t, .15); const bk = pop(t, S.who + .1, .5);
  if (bk > 0) { c.save(); c.translate(540, 830); c.scale(Math.min(bk, 1.05) * 1.9, Math.min(bk, 1.05) * 1.9); grapes(0, 0, 1, GR.white, Math.sin(t * 1.2) * .04, 3); c.restore(); }
  flagDE(540, 420, 150, pop(t, T.ger - .45, .45)); medal(830, 640, .85, pop(t, T.ger - .2, .45), '1');
  tag(TX.riesling, 540, 1160, pop(t, T.rie - .2, .45), true, 62); tag(TX.n1, 540, 1270, pop(t, T.ger - .1, .45), false, 40); }
function shBorn(t) { bgPaper(t, .2); scrollTale(540, 920, 1.15, pop(t, S.born + .1, .5), TX.old);
  const yk = pop(t, T.y35 - .35, .5); if (yk > 0) { c.save(); c.globalAlpha = Math.min(1, yk); c.translate(540, 560); const z = Math.min(yk, 1.05); c.scale(z, z); c.shadowColor = 'rgba(255,250,235,.9)'; c.shadowBlur = 20;
    fitTxt(TX.y1435, 0, 0, 180, 800, { serif: true, w: 800, col: K.wine }); c.restore(); }
  const wk = pop(t, T.y35 + .1, .4); if (wk > 0) { c.save(); c.translate(880, 1070); const z = Math.min(wk, 1.05); c.scale(z, z); c.shadowColor = 'rgba(60,10,10,.35)'; c.shadowBlur = 14;
    c.fillStyle = '#a3222c'; c.beginPath(); for (let i = 0; i < 16; i++) { const an = i / 16 * Math.PI * 2, r = i % 2 ? 50 : 56; c.lineTo(Math.cos(an) * r, Math.sin(an) * r); } c.closePath(); c.fill(); c.shadowColor = 'transparent';
    c.strokeStyle = 'rgba(255,200,190,.45)'; c.lineWidth = 4; c.beginPath(); c.arc(0, 0, 36, 0, 7); c.stroke(); txt('R', 0, 4, 44, { serif: true, w: 800, col: '#ffd8cf' }); c.restore(); }
  tag(TX.doc, 540, 1260, pop(t, T.doc - .2, .45), false, 42); }
function shMosel(t) { sea(false); if (!RM) return; const M = RM.de, [dx, dy] = M.pt.dc, [mx, my] = M.pt.mz;
  const [cx, cy, s] = camEase([[0, dx, dy - 18, 1.15], [T.mos - .4, mx, my + 14, 7.2]], t), zk = seg(s, 1.6, 6);
  drawMap(M, s, cx, cy, [...['FRA', 'LUX', 'BEL', 'NLD', 'CHE', 'AUT', 'CZE', 'POL', 'DNK', 'ITA', 'LIE', 'GBR', 'SVN', 'HRV', 'SVK', 'HUN', 'SWE'].map((k) => [k, K.land2, '#b49a6c', 2]), ['DEU', K.land, '#8a6a3a', 3.5]]);
  c.save(); cam(cx, cy, s); ['Rhein', 'Rhine', 'Rhin'].forEach((r) => riverLine(M.riv[r] || [], 1, s, 5));
  const mk = seg(t, T.mos - .5, T.mos + .6); if (mk > 0) { c.save(); c.globalAlpha = .35 * mk; c.strokeStyle = '#7fc0e8'; c.lineWidth = 26 / s; c.lineCap = 'round'; c.lineJoin = 'round'; smooth(M.riv.Mosel, false); c.stroke(); c.restore(); }
  riverLine(M.riv.Mosel, 1, s, lerp(5, 9, mk)); c.restore();
  if (zk > 0) [['trier', 'Trier', -1], ['koblenz', 'Koblenz', 1]].forEach(([p, n, side]) => { const [px, py] = mapAt(M, p, s, cx, cy); c.save(); c.globalAlpha = zk; c.fillStyle = K.ink; c.beginPath(); c.arc(px, py, 10, 0, 7); c.fill();
    txt(n, px + side * 22, py - 4, 34, { al: side > 0 ? 'left' : 'right', w: 800, col: K.ink }); c.restore(); });
  tag(TX.mosel, 540, 430, pop(t, T.mos - .2, .45), true, 56);
  const ck = pop(t, T.ard - .45, .45); if (ck > 0) { c.save(); c.translate(540, 1300); const z = Math.min(ck, 1.03); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 26; c.shadowOffsetY = 8;
    c.fillStyle = 'rgba(251,246,232,.97)'; rr(-400, -190, 800, 330, 30); c.fill(); c.restore(); slateSlope(400, 1300, .72, ck); }
  tag(TX.slate, 760, 1210, pop(t, T.ard - .2, .45), true, 42); tag(TX.steep, 540, 1390, pop(t, T.rip - .3, .45), false, 34); vignette(); }
function shAcid(t) { bgPaper(t, .1);
  aromaDisc('lemon', 290, 640, pop(t, S.acid + .1, .45), null, { r: 120 }); meter(290, 990, pop(t, T.acid - .3, .45), io(seg(t, T.acid - .1, T.acid + .7))); tag(TX.acid, 290, 1080, pop(t, T.acid - .2, .45), true, 44);
  bottleB(790, 700, .95, pop(t, T.inv - .7, .45)); const hk = pop(t, T.inv - .4, .45); if (hk > 0) { c.save(); c.translate(790, 1010); c.scale(Math.min(hk, 1.05) * .8, Math.min(hk, 1.05) * .8); hourglass(0, 0, 1, seg(t, T.inv - .2, T.inv + 2.4)); c.restore(); }
  tag(TX.decades, 790, 1160, pop(t, T.dec - .25, .45), true, 44); }
function shStyles(t) { bgPaper(t, .1);
  [[PALE, 0], [['#f0d978', '#d4ae40'], 1], [AGED, 3]].forEach(([col, n], i) => { const x = 240 + i * 300, k = pop(t, S.styles + .1 + i * .25, .45); if (k <= 0) return; glass(x, 900, .7 * Math.min(k, 1.05), col[0], col[1], .8, t); if (n) cubes(x + 92, 1075, .72 * Math.min(1, k), n); });
  const bk = pop(t, T.sec - .3, .45); if (bk > 0) { c.save(); c.globalAlpha = Math.min(1, bk); const g = c.createLinearGradient(170, 0, 910, 0); g.addColorStop(0, PALE[0]); g.addColorStop(1, AGED[1]); c.fillStyle = g; rr(170, 1190, 740, 26, 13); c.fill(); c.restore(); }
  tag(TX.dry, 240, 1270, pop(t, T.sec - .2, .45), false, 38); tag(TX.sweet, 840, 1270, pop(t, T.dol - .2, .45), false, 38);
  labelDE(540, 490, pop(t, T.tro - .5, .45), io(seg(t, T.tro - .1, T.tro + .4))); tag(TX.trocken, 540, 655, pop(t, T.tro + .1, .45), true, 40); }
function shYoung(t) { bgPaper(t, .15); glass(540, 900, Math.min(1, pop(t, S.young + .1, .45)), PALE[0], PALE[1], .8, t); tag(TX.young, 540, 430, pop(t, S.young + .25, .45), true, 48);
  [['lemon', TX.citrus, T.agr, 190, 650], ['apple', TX.apple, T.mel, 890, 650], ['peach', TX.peach, T.pes, 190, 1150], ['blossom', TX.flowers, T.fio, 890, 1150]].forEach(([f, n, a, x, y]) => aromaDisc(f, x, y, pop(t, a - .3, .45), n, { r: 96 })); }
function shPetrol(t) { bgPaper(t, .1); const ag = io(seg(t, S.petrol + .3, T.ker - .2));
  glass(330, 930, .95 * Math.min(1, pop(t, S.petrol + .1, .45)), mixC(PALE[0], AGED[0], ag), mixC(PALE[1], AGED[1], ag), .8, t);
  const hk = pop(t, S.petrol + .2, .45); if (hk > 0) { c.save(); c.translate(330, 575); c.scale(Math.min(hk, 1.05) * .55, Math.min(hk, 1.05) * .55); hourglass(0, 0, 1, ag); c.restore(); }
  tag(TX.old2, 330, 1240, pop(t, S.petrol + .3, .45), false, 40);
  fuelPump(780, 900, .95, pop(t, T.ker - .45, .45), t); tag(TX.kero, 780, 1240, pop(t, T.ker - .2, .45), false, 40);
  tag(TX.petrol, 540, 440, pop(t, T.idro - .35, .45), true, 58); }
function shTdn(t) { bgPaper(t, .1); tdnMol(540, 680, 1.15, t, pop(t, S.tdn + .1, .5)); tag(TX.tdn, 540, 410, pop(t, T.tdn - .25, .45), true, 56);
  const sk = pop(t, T.sole - .5, .45); if (sk > 0) { sun(220, 1020, 56 * Math.min(1, sk), t); c.save(); c.translate(330, 1150); c.scale(Math.min(sk, 1.05) * .95, Math.min(sk, 1.05) * .95); grapes(0, 0, 1, GR.gold, Math.sin(t * 1.3) * .04, 5); c.restore(); }
  tag(TX.sun, 330, 1350, pop(t, T.sole - .2, .45), false, 38); flagAU(790, 1110, 220, pop(t, T.aus - .45, .45)); tag(TX.au, 790, 1270, pop(t, T.aus - .2, .45), true, 42); }
function shFault(t) { bgPaper(t, .15); const tilt = lerp(-.1, .2, io(seg(t, T.fir - .9, T.fir + .2))), P = balance(540, 700, 1.0, pop(t, S.fault + .1, .5), tilt, t);
  if (P) { const [[lx, ly], [rx, ry]] = P, k1 = pop(t, T.dif - .3, .45), k2 = pop(t, T.fir - .6, .45);
    if (k1 > 0) { person(lx, ly + 2, Math.min(k1, 1.05) * .9, '#7a6a5a'); tag(TX.fault, lx, ly + 150, k1, false, 38); }
    if (k2 > 0) { const z = Math.min(k2, 1.05); [[-60, 4], [0, -16], [60, 4]].forEach(([a, b], i) => heart(rx + a, ry + b, z * (1 + .06 * Math.sin(t * 5 + i)) * 1.1)); } }
  tag(TX.sign, 540, 1380, pop(t, T.fir - .2, .45), true, 46); }
function shPay(t) { topShade(.55); bottomShade(.55);   // footage
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .3); }
SH = [[0, shHook, 0, 1], [S.who - .05, shWho, 0, 1], [S.born - .05, shBorn, 0, 1], [S.mosel - .05, shMosel, 0, 1], [S.acid - .05, shAcid, 0, 1], [S.styles - .05, shStyles, 0, 1],
  [S.young - .05, shYoung, 0, 1], [S.petrol - .05, shPetrol, 0, 1], [S.tdn - .05, shTdn, 0, 1], [S.fault - .05, shFault, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
