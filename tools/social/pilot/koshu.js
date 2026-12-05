/* Reel "Koshu: the grape with a hat" (Dec 2026) — uses kit.js, uses art.js. Koshu, Japan's signature grape, grown in Yamanashi at the foot
   of Mount Fuji; much rain, so growers cap each bunch with a small paper hat (against water and rot); the vines are trained high on
   pergolas (tana) so that air flows under the bunches; thought to have arrived more than a thousand years ago along the Silk Road; DNA:
   about 70% European vine (V. vinifera), the rest wild East Asian vines (Goto-Yamamoto et al., 2015); pink-violet berries, a light,
   delicate white wine; yuzu and white peach; good with sushi; in 2010 the first Japanese grape listed by the OIV.
   Footage: Mount Fuji over Lake Kawaguchi (Yamanashi), Mount Fuji over a sea of clouds (the last words); the rest is drawn; the map from
   Natural Earth. */
'use strict';
kitScenes(['hook', 'who', 'rain', 'pergola', 'silk', 'dna', 'skin', 'taste', 'food', 'oiv', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-harvesting-grapes-in-vineyard.webp'], ['map', 'tools/social/pilot/silkmap.js']]);
let WM = null; KIT.after = () => { WM = mapP(window.SILKMAP); };
const T = {
  h2: LNt('hook', 1),
  kos: wordT(LI('who'), 'koshu', .15), fuj: wordT(LI('who'), 'fuji', .95),
  pio: wordT(LI('rain'), 'piove', .15), cap: wordT(LI('rain'), 'cappellini', .35), muf: wordT(LI('rain'), 'muffe', .95),
  per: wordT(LI('pergola'), 'pergolati', .45), ari: wordT(LI('pergola'), 'laria', .7),
  mil: wordT(LI('silk'), 'mille', .4), set: wordT(LI('silk'), 'seta', .95),
  s70: wordT(LI('dna'), 'settanta', .4), eur: wordT(LI('dna'), 'europea', .6), sel: wordT(LI('dna'), 'selvatica', .85),
  ros: wordT(LI('skin'), 'rosaviolacei', .3), bia: wordT(LI('skin'), 'bianco', .7),
  yuz: wordT(LI('taste'), 'yuzu', .5), pes: wordT(LI('taste'), 'pesca', .85),
  sus: wordT(LI('food'), 'sushi', .9),
  y10: wordT(LI('oiv'), '2010', .1), pri: wordT(LI('oiv'), 'prima', .3), reg: wordT(LI('oiv'), 'registro', .8),
  p2: wordT(LI('pay'), 'tesoro', .8),
};
const KO = ['#d6b0c4', '#7a4a6a'], PALE = ['#f6f2d8', '#e4dca4'];
const WSX = 1000 / (360 * Math.cos(13.5 * Math.PI / 180)), wxy = (lon, lat) => [(lon + 180) * 1000 / 360, (84 - lat) * WSX];
/* ---------- drawings ---------- */
function kasa(x, y, s, k = 1) {   // the little paper hat a Koshu bunch wears against the rain
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 12; c.shadowOffsetY = 5;
  c.fillStyle = 'rgba(255,253,246,.96)'; c.beginPath(); c.moveTo(0, -64); c.lineTo(-118, 34); c.quadraticCurveTo(0, 62, 118, 34); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = 'rgba(180,165,135,.7)'; c.lineWidth = 3; c.stroke(); c.lineWidth = 2; [-60, 0, 60].forEach((a) => { c.beginPath(); c.moveTo(0, -62); c.lineTo(a, 44); c.stroke(); });
  c.fillStyle = '#9a8a6a'; rr(-6, -72, 12, 14, 3); c.fill(); c.restore(); }
function hatBunch(x, y, s, k, t, i = 0) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.rotate(Math.sin(t * 1.2 + i) * .03);
  c.save(); c.translate(0, 60); grapes(0, 0, 1, KO, 0, i + 2); c.restore(); kasa(0, -70, 1.05); c.restore(); }
function rainDrops(t, k, x0, x1, y0, y1) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k) * .8; c.strokeStyle = '#7fb0d8'; c.lineWidth = 5; c.lineCap = 'round';
  for (let i = 0; i < 40; i++) { const x = lerp(x0, x1, rnd(i)), p = (t * (1.1 + rnd(i + 2) * .6) + rnd(i + 5)) % 1, y = lerp(y0, y1, p); c.beginPath(); c.moveTo(x, y); c.lineTo(x - 6, y + 30); c.stroke(); } c.restore(); }
function pergola(x, y, s, k, t) {   // a high pergola (tana): posts, the canopy above, bunches with hats hanging under it
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  c.fillStyle = '#8a6a4a'; [-380, -130, 130, 380].forEach((a) => { rr(a - 10, -120, 20, 420, 6); c.fill(); });
  c.fillStyle = 'rgba(90,140,60,.95)'; c.beginPath(); c.ellipse(0, -150, 470, 70, 0, 0, 7); c.fill();
  for (let i = 0; i < 16; i++) vineLeaf(-430 + i * 58, -170 + Math.sin(i * 1.7) * 26, .32, 0, (rnd(i) - .5) * .8 + Math.sin(t * 1.3 + i) * .04);
  [-280, -20, 240].forEach((a, i) => hatBunch(a, -20, .62, 1, t, i)); c.restore(); }
function sushi(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  c.fillStyle = '#2a2a2a'; rr(-300, 40, 600, 40, 16); c.fill();
  [[-130, 0], [130, 0]].forEach(([a, b]) => { c.save(); c.translate(a, b); c.fillStyle = '#fbfbf6'; rr(-100, -30, 200, 70, 30); c.fill(); c.fillStyle = 'rgba(200,200,190,.5)'; for (let i = 0; i < 14; i++) { c.beginPath(); c.ellipse(-80 + rnd(i) * 160, -20 + rnd(i + 3) * 50, 8, 5, rnd(i) * 3, 0, 7); c.fill(); }
    const g = c.createLinearGradient(-110, -60, 110, -10); g.addColorStop(0, '#f58a5a'); g.addColorStop(1, '#e86a3a'); c.fillStyle = g; c.beginPath(); c.moveTo(-112, -24); c.quadraticCurveTo(-90, -78, 0, -74); c.quadraticCurveTo(100, -70, 114, -26); c.quadraticCurveTo(0, -36, -112, -24); c.fill();
    c.strokeStyle = 'rgba(255,240,230,.85)'; c.lineWidth = 6; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-70 + i * 45, -66); c.quadraticCurveTo(-60 + i * 45, -48, -76 + i * 45, -30); c.stroke(); } c.restore(); }); c.restore(); }
function register(x, y, s, k) {   // an open register, lines of names
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  c.fillStyle = '#5e1230'; rr(-330, -220, 660, 440, 20); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = '#fbf5e6'; rr(-310, -200, 300, 400, 10); c.fill(); rr(10, -200, 300, 400, 10); c.fill();
  c.strokeStyle = 'rgba(120,100,70,.35)'; c.lineWidth = 3; for (let i = 0; i < 9; i++) { [-280, 40].forEach((a) => { c.beginPath(); c.moveTo(a, -150 + i * 38); c.lineTo(a + 240 - (i % 3) * 40, -150 + i * 38); c.stroke(); }); } c.restore(); }
function pie(x, y, r, k, f, cols, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  c.fillStyle = cols[1]; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = cols[0]; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * f); c.closePath(); c.fill();
  c.strokeStyle = '#fbf5e6'; c.lineWidth = 6; c.stroke(); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .2); title2(TX.a1, TX.a2, 400, pop(t, .15, .5), false, 96); hatBunch(540, 860, 1.45, pop(t, .4, .5), t);
  [[200, 1220], [880, 1220]].forEach(([a, b], i) => hatBunch(a, b, .75, pop(t, T.h2 + .1 + i * .2, .45), t, i + 1)); tag(TX.umb, 540, 1400, pop(t, T.h2 + .5, .45), true, 44); }
function shWho(t) { topShade(.6); bottomShade(.55);   // footage: Mount Fuji over Lake Kawaguchi, Yamanashi
  flagJP(540, 330, 140, pop(t, S.who + .1, .45)); tag(TX.koshu, 540, 480, pop(t, T.kos - .2, .45), true, 62); tag(TX.fuji, 540, 1300, pop(t, T.fuj - .35, .45), true, 50); }
function shRain(t) { bgPaper(t, .1); const k = pop(t, S.rain + .1, .5); rainDrops(t, seg(t, S.rain, T.pio + .2), 120, 960, 300, 1350); hatBunch(540, 880, 1.4, k, t);
  for (let i = 0; i < 5; i++) { const p = (t * .9 + i / 5) % 1; c.save(); c.globalAlpha = (1 - p) * Math.min(1, k) * .8; c.strokeStyle = '#7fb0d8'; c.lineWidth = 4; c.beginPath(); c.arc(380 + i * 80, 700 + Math.sin(i) * 20, 10 + p * 30, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); c.restore(); }
  tag(TX.rain, 540, 430, pop(t, T.pio - .2, .45), true, 48); tag(TX.mould, 540, 1360, pop(t, T.muf - .3, .45), false, 44); }
function shPergola(t) { bgPaper(t, .1); pergola(540, 900, 1.0, pop(t, S.pergola + .1, .5), t); const ak = seg(t, T.ari - .5, T.ari + .3);
  if (ak > 0) for (let i = 0; i < 3; i++) arrowLine(120, 1040 + i * 60, 960, 1040 + i * 60, Math.min(1, ak * 1.3 - i * .15), K.gold, 6);
  tag(TX.pergola, 540, 430, pop(t, T.per - .3, .45), true, 50); tag(TX.air, 540, 1330, pop(t, T.ari - .2, .45), false, 44); }
function shSilk(t) { sea(false); if (!WM) return; const M = WM.w, [ax, ay] = wxy(70, 40), [jx, jy] = wxy(132, 36);
  const [cx, cy, s] = camEase([[0, ax, ay + 10, 3.2], [T.mil, jx - 40, jy + 4, 3.6]], t);
  drawMap(M, s, cx, cy, [['land', K.land2, '#b49a6c', 1.5], ['CHN', K.land, '#8a6a3a', 2], ['JPN', K.land, '#8a6a3a', 2]]);
  const R = [[44.8, 41.7], [55, 38], [66.96, 39.65], [76, 40], [88, 41], [100, 38], [108.94, 34.34], [118, 34.5], [126, 34], [131, 34.3], [135.8, 34.68], [138.57, 35.66]].map(([a, b]) => wxy(a, b)), rk = io(seg(t, S.silk + .15, T.set + .3));
  c.save(); cam(cx, cy, s); goldRoute(R, rk, s, 7); c.restore(); const [px, py] = mapAt(M, 'yamanashi', s, cx, cy); pin(px, py, pop(t, T.set - .1, .4));
  tag(TX.silk, 540, 430, pop(t, S.silk + .2, .45), true, 50); tag(TX.y1000, 540, 1400, pop(t, T.mil - .2, .45), true, 48); vignette(); }
function shDna(t) { bgPaper(t, .1); helix(540, 430, .85, t); const f = .7 * io(seg(t, T.s70 - .3, T.s70 + .6)); pie(540, 860, 260, pop(t, S.dna + .1, .5), f, ['#8a2a4f', '#c8b48a'], t);
  const k1 = pop(t, T.eur - .3, .45), k2 = pop(t, T.sel - .3, .45); if (k1 > 0) { c.save(); c.globalAlpha = Math.min(1, k1); fitTxt('70%', 640, 780, 74, 220, { serif: true, w: 800, col: K.foam }); c.restore(); }
  if (k2 > 0) { c.save(); c.globalAlpha = Math.min(1, k2); fitTxt('30%', 420, 760, 60, 200, { serif: true, w: 800, col: K.ink }); c.restore(); }
  tag(TX.eu, 540, 1210, k1, true, 44); tag(TX.wild, 540, 1310, k2, false, 40); }
function shSkin(t) { bgPaper(t, .1); const bk = pop(t, S.skin + .1, .5); if (bk > 0) { c.save(); c.translate(280, 860); c.scale(Math.min(bk, 1.05) * 1.3, Math.min(bk, 1.05) * 1.3); grapes(0, 0, 1, KO, Math.sin(t * 1.2) * .04, 6); c.restore(); }
  const lk = seg(t, T.ros + .1, T.bia - .4); if (lk > 0) arrowLine(450, 880, 620, 880, lk, K.gold); glass(800, 900, .9 * Math.min(1, pop(t, T.bia - .5, .45)), PALE[0], PALE[1], .8, t);
  tag(TX.pink, 280, 1150, pop(t, T.ros - .2, .45), true, 40); tag(TX.white, 800, 1210, pop(t, T.bia - .2, .45), true, 42); }
function shTaste(t) { bgPaper(t, .15); glass(540, 930, Math.min(1, pop(t, S.taste + .1, .45)), PALE[0], PALE[1], .8, t);
  aromaDisc('yuzu', 220, 660, pop(t, T.yuz - .3, .45), TX.yuzu, { r: 104 }); aromaDisc('peach', 860, 660, pop(t, T.pes - .3, .45), TX.peach, { r: 104 }); }
function shFood(t) { bgPaper(t, .15); sushi(500, 1000, 1.25, pop(t, S.food + .1, .5)); glass(880, 860, .6 * Math.min(1, pop(t, S.food + .3, .45)), PALE[0], PALE[1], .8, t);
  tag(TX.sushi, 540, 1320, pop(t, T.sus - .3, .45), true, 52); }
function shOiv(t) { bgPaper(t, .1); register(540, 860, 1.05, pop(t, S.oiv + .1, .5)); stamp(TX.y2010, 640, 900, pop(t, T.y10, .45), -.12, '#b3262e'); flagJP(540, 430, 130, pop(t, S.oiv + .2, .45));
  tag(TX.first, 540, 1250, pop(t, T.pri - .2, .45), true, 46); }
function shPay(t) { topShade(.55); bottomShade(.55);   // footage: Mount Fuji over a sea of clouds
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .3); }
SH = [[0, shHook, 0, 1], [S.who - .05, shWho, 1, 0], [S.rain - .05, shRain, 0, 1], [S.pergola - .05, shPergola, 0, 1], [S.silk - .05, shSilk, 0, 1], [S.dna - .05, shDna, 0, 1],
  [S.skin - .05, shSkin, 0, 1], [S.taste - .05, shTaste, 0, 1], [S.food - .05, shFood, 0, 1], [S.oiv - .05, shOiv, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
