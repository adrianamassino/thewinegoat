/* Reel "La Mancha: the largest wine region in the world" (Dec 2026) — uses kit.js, uses art.js. La Mancha, in Spain, the land of Don Quixote:
   the world's largest wine-producing area; the DO La Mancha alone has more than 150,000 ha of vines (164,553 ha / about 152,500 ha in 2022); a
   plateau at about 700 m; an extreme climate, up to 45 °C in summer and −15 °C in winter; 300–400 mm of rain a year and about 3,000 hours of sun;
   the most planted grape is the white, drought-resistant Airén, once the most planted grape in the world; among the reds, Tempranillo, locally
   called Cencibel (Foods & Wines from Spain, ICEX: La Mancha DO; wein.plus; Wikipedia: Airén; Dec 2026). Maps from Natural Earth (public domain);
   the DO outline is drawn by hand (approximate); the windmills are drawn; no emblems, no flags, no producer names, no characters or people. */
'use strict';
kitScenes(['hook', 'size', 'plateau', 'climate', 'dry', 'airen', 'cencibel', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-straw-hat-carrying-grape-basket.webp'], ['map', 'tools/social/pilot/lamanchamap.js']]);
let LM = null; KIT.after = () => { LM = mapP(window.LAMANCHAMAP); };
const T = {
  gra: wordT(LI('hook'), 'grande', .2), spa: wordT(LI('hook'), 'spagna', .5), chi: wordT(LI('hook'), 'chisciotte', .75), lam: wordT(LI('hook'), 'mancha', .97),
  den: wordT(LI('size'), 'denominazione', .2), ha: wordT(LI('size'), '150000', .7),
  alt: wordT(LI('plateau'), 'altopiano', .5), m700: wordT(LI('plateau'), '700', .85),
  est: wordT(LI('climate'), 'estremo', .2), sta: wordT(LI('climate'), 'destate', .35), g45: wordT(LI('climate'), '45', .6), inv: wordT(LI('climate'), 'dinverno', .8), m15: wordT(LI('climate'), '15', .95),
  pio: wordT(LI('dry'), 'piove', .05), mm: wordT(LI('dry'), '400', .35), sol: wordT(LI('dry'), 'sole', .65), h3: wordT(LI('dry'), '3000', .9),
  air: wordT(LI('airen'), 'lairén', .25), sic: wordT(LI('airen'), 'siccità', .55), tem: wordT(LI('airen'), 'tempo', .7),
  ros: wordT(LI('cencibel'), 'rossi', .15), tpr: wordT(LI('cencibel'), 'tempranillo', .45), cen: wordT(LI('cencibel'), 'cencibel', .95),
  p2: wordT(LI('pay'), 'e', .35),
};
const AI = ['#eef0b0', '#b8b050'], TE = ['#3a1a40', '#0a0410'], WHITE = ['#f4e6a2', '#d8c060'], RED = ['#8e1c34', '#3c0616'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function windmill(x, y, s, k, t, dark) {   // a white windmill of the plain: tower, conical cap, four lattice sails turning slowly
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = dark ? 'transparent' : 'rgba(40,25,5,.3)'; c.shadowBlur = 16; c.shadowOffsetY = 6;
  c.fillStyle = dark ? '#1a1a22' : '#fbf7ee'; c.beginPath(); c.moveTo(-44, 0); c.lineTo(-34, -150); c.lineTo(34, -150); c.lineTo(44, 0); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = dark ? '#121218' : '#4a3a30'; c.beginPath(); c.moveTo(-42, -148); c.lineTo(0, -196); c.lineTo(42, -148); c.closePath(); c.fill(); if (!dark) { c.fillStyle = '#3a2a20'; rr(-10, -40, 20, 40, 8); c.fill(); }
  c.save(); c.translate(0, -160); c.rotate(t * .6); for (let i = 0; i < 4; i++) { c.save(); c.rotate(i * Math.PI / 2); c.fillStyle = dark ? 'rgba(20,20,28,.9)' : 'rgba(240,232,214,.95)'; c.strokeStyle = dark ? '#0c0c12' : '#6a5a48'; c.lineWidth = 3;
    c.fillRect(6, -6, 120, 26); c.strokeRect(6, -6, 120, 26); c.beginPath(); for (let j = 1; j < 5; j++) { c.moveTo(6 + j * 24, -6); c.lineTo(6 + j * 24, 20); } c.stroke(); c.restore(); }
  c.fillStyle = dark ? '#0c0c12' : '#5a4a3a'; c.beginPath(); c.arc(0, 0, 9, 0, 7); c.fill(); c.restore(); c.restore(); }
function plain(t, dark) {   // the high plain: a wide flat horizon, red-brown earth, rows of vines
  const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, dark ? '#0d1322' : '#cfe0ee'); g.addColorStop(1, dark ? '#2a2438' : '#f6ead0'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = dark ? '#1a1612' : '#b9805a'; c.fillRect(0, 960, W, H - 960); c.save(); c.strokeStyle = dark ? 'rgba(0,0,0,.55)' : 'rgba(70,96,40,.8)'; c.lineCap = 'round';
  for (let i = 0; i < 12; i++) { const y = 990 + i * i * 6 + i * 20, w = 4 + i * 1.2; c.lineWidth = w; c.setLineDash([w * .7, w * 1.8]); c.beginPath(); c.moveTo(-20, y); c.lineTo(W + 20, y); c.stroke(); } c.setLineDash([]); c.restore(); }
function bigNum(s, x, y, size, k, col) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); txt(s, 0, 0, size, { serif: true, w: 800, col: col || K.wine }); c.restore(); }
function crackedSoil(x, y, w, h, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = '#c9965e'; rr(x - w / 2, y - h / 2, w, h, 24); c.fill(); c.save(); rr(x - w / 2, y - h / 2, w, h, 24); c.clip(); c.strokeStyle = 'rgba(90,50,20,.55)'; c.lineWidth = 4;
  for (let i = 0; i < 12; i++) { let px = x - w / 2 + rnd(i + 31) * w, py = y - h / 2 + rnd(i + 37) * h; c.beginPath(); c.moveTo(px, py); for (let j = 0; j < 4; j++) { px += (rnd(i * 4 + j) - .5) * 90; py += (rnd(i * 4 + j + 9) - .5) * 60; c.lineTo(px, py); } c.stroke(); } c.restore(); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!LM) return; const M = LM.es, [ax, ay] = M.pt.lm, [cx, cy, s] = camEase([[0, 470, 430, 2.4], [T.chi - .6, ax, ay + 20, 4.2]], t), kl = io(seg(t, T.lam - .4, T.lam + .3));
  drawMap(M, s, cx, cy, [['land', K.land2, '#8a6a3a', 2], ['ESP', '#f2dca8', '#7a5320', 3], ['ESP:Castilla-La Mancha', 'rgba(184,134,43,.15)', 'rgba(122,83,32,.6)', 2], ['dolm', `rgba(140,42,79,${.1 + .5 * kl})`, `rgba(94,18,48,${.3 + .6 * kl})`, 3]]);
  let [x, y] = mapAt(M, 'spc', s, cx, cy); tag('Spagna', x, y, pop(t, T.spa - .2, .45) * (1 - io(seg(t, T.chi - .6, T.chi - .1))), true, 42);
  [x, y] = mapAt(M, 'lm', s, cx, cy); const kw = pop(t, T.chi - .3, .45); [[-170, -40, .55], [150, -70, .5], [-40, 120, .45], [210, 110, .5]].forEach(([a, b, z], i) => windmill(x + a, y + b, z, kw > 0 ? Math.min(1, kw - i * .1) : 0, t, false));
  tag('La Mancha', x, y + 260, pop(t, T.lam - .35, .45), true, 48); vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 92); }
function shSize(t) { sea(false); if (!LM) return; const M = LM.lm, s = 1.05, cx = 480, cy = 470; drawMap(M, s, cx, cy, [['ESP', K.land, '#8a6a3a', 2.5], ['ESP:Castilla-La Mancha', 'rgba(184,134,43,.12)', 'rgba(122,83,32,.6)', 2], ['dolm', 'rgba(140,42,79,.55)', 'rgba(94,18,48,.9)', 3]]);
  const [x, y] = mapAt(M, 'lmc', s, cx, cy); tag('denominazione La Mancha', x, y - 40, pop(t, S.size + .08, .45), true, 34); vignette();
  const kn = pop(t, T.ha - .35, .45); if (kn > 0) { c.save(); c.fillStyle = `rgba(246,236,212,${.9 * Math.min(1, kn)})`; rr(140, 1180, 800, 230, 40); c.fill(); c.restore(); } bigNum('> 150.000', 540, 1270, 104, kn); tag('ettari di vigne', 540, 1370, pop(t, T.ha + .1, .45), false, 32); }
function shPlateau(t) { plain(t, false); const ka = pop(t, S.plateau + .05, .45); [[200, 960, .7], [880, 960, .6]].forEach(([x, y, z]) => windmill(x, y, z, ka, t, false));
  const kb = io(seg(t, T.alt - .3, T.m700)); if (kb > 0) { c.save(); c.fillStyle = 'rgba(246,236,212,.85)'; rr(70, lerp(1500, 940, kb) - 20, 110, lerp(0, 560, kb) + 40, 20); c.fill(); c.strokeStyle = K.bronze; c.lineWidth = 6; c.beginPath(); c.moveTo(125, 1500); c.lineTo(125, lerp(1500, 960, kb)); c.stroke();
    for (let i = 0; i <= 7; i++) { const yy = lerp(1500, 960, i / 7); if (yy < lerp(1500, 960, kb) - 1) continue; c.beginPath(); c.moveTo(105, yy); c.lineTo(145, yy); c.stroke(); } c.restore(); }
  tag('0 m', 230, 1500, pop(t, T.alt - .1, .45), false, 28); tag('altopiano', 540, 560, pop(t, T.alt - .2, .45), true, 40); tag('≈ 700 m', 250, 960, pop(t, T.m700 - .3, .45), true, 40); }
function shClimate(t) { bgPaper(t, .12); tag('clima estremo', 540, 420, pop(t, S.climate + .08, .45), true, 40); c.save(); c.fillStyle = 'rgba(233,169,47,.18)'; rr(60, 520, 460, 800, 40); c.fill(); c.fillStyle = 'rgba(95,156,198,.18)'; rr(560, 520, 460, 800, 40); c.fill(); c.restore();
  const ks = pop(t, T.sta - .3, .45); if (ks > 0) { c.save(); c.translate(290, 650); const z = Math.min(ks, 1.05); c.scale(z, z); sun(0, 0, 60, t); c.restore(); } thermoM(290, 1020, .95, pop(t, T.sta - .1, .45), .3 + .65 * io(seg(t, T.g45 - .4, T.g45 + .2)));
  tag('45 °C', 290, 1240, pop(t, T.g45 - .2, .45), true, 40); const kw = pop(t, T.inv - .3, .45); if (kw > 0) { c.save(); c.globalAlpha = Math.min(1, kw); snowflake(790, 650, 70, 1, '#5f9cc6'); c.restore(); }
  thermoM(790, 1020, .95, pop(t, T.inv - .1, .45), .6 - .5 * io(seg(t, T.m15 - .4, T.m15 + .2)), '#3f86c6'); tag('−15 °C', 790, 1240, pop(t, T.m15 - .2, .45), true, 40); }
function shDry(t) { bgPaper(t, .12); crackedSoil(540, 1250, 860, 260, pop(t, S.dry + .05, .45)); const kc = pop(t, T.pio - .1, .45); if (kc > 0) { c.save(); c.translate(300, 600); const z = Math.min(kc, 1.05) * 1.5; c.scale(z, z); cloud(0, 0, 1, t); c.restore(); }
  tag('300–400 mm l’anno', 300, 830, pop(t, T.mm - .3, .45), true, 32); const ks = pop(t, T.sol - .3, .45); if (ks > 0) { c.save(); c.translate(780, 600); const z = Math.min(ks, 1.05) * 1.5; c.scale(z, z); sun(0, 0, 60, t); c.restore(); }
  tag('≈ 3.000 ore di sole', 780, 830, pop(t, T.h3 - .3, .45), true, 32); }
function shAiren(t) { bgPaper(t, .12); grapes(330, 800, 1.2 * Math.min(1.05, pop(t, S.airen + .1, .45)), AI, -.03, 3); tag('Airén', 330, 1080, pop(t, T.air - .2, .45), true, 44); tag('bianca', 330, 1150, pop(t, T.air + .3, .45), false, 30);
  crackedSoil(780, 760, 300, 180, pop(t, T.sic - .4, .45)); const ks = pop(t, T.sic - .4, .45); if (ks > 0) { c.save(); c.translate(780, 600); const z = Math.min(ks, 1.05) * .8; c.scale(z, z); sun(0, 0, 60, t); c.restore(); } tag('resiste alla siccità', 780, 900, pop(t, T.sic - .2, .45), false, 30);
  medal(780, 1130, .6, pop(t, T.tem - .3, .45), '1'); tag('un tempo la più coltivata al mondo', 540, 1400, pop(t, T.tem - .1, .45), true, 28); }
function shCencibel(t) { bgPaper(t, .12); tag('tra i rossi', 540, 420, pop(t, S.cencibel + .08, .45), true, 36); grapes(540, 820, 1.2 * Math.min(1.05, pop(t, S.cencibel + .1, .45)), TE, -.03, 5);
  tag('Tempranillo', 300, 1140, pop(t, T.tpr - .2, .45), true, 40); const ke = pop(t, T.cen - .4, .45); if (ke > 0) { c.save(); c.translate(540, 1140); const z = Math.min(ke, 1.05); c.scale(z, z); txt('=', 0, 4, 80, { serif: true, w: 800, col: K.wine }); c.restore(); }
  tag('Cencibel', 780, 1140, pop(t, T.cen - .3, .45), true, 40); }
function shPay(t) { plain(t, true); c.save(); c.globalAlpha = .9; moon(820, 300, 46); c.restore(); for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 70) * W, 100 + rnd(i + 90) * 420, 2.5, 0, 7); c.fill(); }
  [[160, 970, .7], [380, 965, .55], [930, 970, .65]].forEach(([x, y, z]) => windmill(x, y, z, 1, t, true)); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16);
  glass(690, 1260, .7, WHITE[0], WHITE[1], .5, t); glass(850, 1250, .7, RED[0], RED[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.size - .05, shSize, 0, 0], [S.plateau - .05, shPlateau, 0, 0], [S.climate - .05, shClimate, 0, 1], [S.dry - .05, shDry, 0, 1], [S.airen - .05, shAiren, 0, 1],
  [S.cencibel - .05, shCencibel, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
