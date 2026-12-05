/* Reel "Albariño: the white of the Atlantic" (Dec 2026) — uses kit.js, uses art.js. Rías Baixas DO (Galicia, north-west Spain), established in
   1988; Albariño is over 90% of the planted vines; Atlantic climate: wet winters, sea fog, high rainfall, Condado do Tea (the warmest
   sub-zone) gets over 2,000 mm a year; vines trained along granite posts (parrales) and wires, protecting them from humidity and maximising
   summer sun; five sub-zones: Val do Salnés, O Rosal, Condado do Tea, Soutomaior, Ribeira do Ulla (Wikipedia, "Rías Baixas DO"). Maps from
   Natural Earth (public domain); everything else is drawn. */
'use strict';
kitScenes(['hook', 'where', 'do', 'climate', 'rain', 'parral', 'sun', 'zones', 'style', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-sunglasses-sitting-on-barrel-with-wine.webp'], ['map', 'tools/social/pilot/riasbaixasmap.js']]);
let RB = null; KIT.after = () => { RB = mapP(window.RIASMAP); };
const T = {
  gal: wordT(LI('hook'), 'galizia', .1), pio: wordT(LI('hook'), 'pioggia', .6), mar: wordT(LI('hook'), 'mare', .75), alb: wordT(LI('hook'), 'lalbariño', .97),
  ria: wordT(LI('where'), 'rías', .2), nor: wordT(LI('where'), 'nordovest', .45), ent: wordT(LI('where'), 'entra', .8),
  y88: wordT(LI('do'), '1988', .35), p90: wordT(LI('do'), '90', .7),
  inv: wordT(LI('climate'), 'inverni', .4), neb: wordT(LI('climate'), 'foschie', .6), pi2: wordT(LI('climate'), 'pioggia', .97),
  cal: wordT(LI('rain'), 'calda', .3), mm: wordT(LI('rain'), '2000', .6),
  umi: wordT(LI('parral'), 'dallumidità', .2), alt: wordT(LI('parral'), 'alte', .45), per: wordT(LI('parral'), 'pergole', .6), gra: wordT(LI('parral'), 'granito', .97),
  lon: wordT(LI('sun'), 'lontana', .4), sol: wordT(LI('sun'), 'sole', .97),
  cin: wordT(LI('zones'), 'cinque', .35), cos: wordT(LI('zones'), 'costa', .6), fiu: wordT(LI('zones'), 'fiumi', .97),
  fre: wordT(LI('style'), 'fresco', .3), pro: wordT(LI('style'), 'profumato', .5), aci: wordT(LI('style'), 'unacidità', .8),
  p2: wordT(LI('pay'), 'nato', .4),
};
const ALB = ['#e6eca8', '#9aae4a'], WINE = ['#f4f0c0', '#d6cf78'];
/* ---------- drawings ---------- */
function wbunch(x, y, s, k, t, n = 3) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(0, 0, 1, ALB, Math.sin(t * .8 + n) * .03, n); c.restore(); }
function waves(t, y, k = 1) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); for (let r = 0; r < 4; r++) { c.fillStyle = ['#7fb0c8', '#5f98b8', '#4a84a6', '#3a7094'][r]; c.beginPath(); c.moveTo(0, H);
  for (let x = 0; x <= W; x += 20) c.lineTo(x, y + r * 70 + Math.sin(x * .012 + t * 1.6 + r) * 18); c.lineTo(W, H); c.closePath(); c.fill(); } c.restore(); }
function rain(t, k, x0 = 0, x1 = W, y0 = 200, y1 = H) { if (k <= 0) return; c.save(); c.strokeStyle = `rgba(90,130,170,${.55 * Math.min(1, k)})`; c.lineWidth = 4; c.lineCap = 'round';
  for (let i = 0; i < 46; i++) { const ph = (t * (.9 + rnd(i) * .4) + rnd(i + 3)) % 1, x = x0 + rnd(i + 9) * (x1 - x0), y = lerp(y0, y1, ph); c.beginPath(); c.moveTo(x, y); c.lineTo(x - 10, y + 34); c.stroke(); } c.restore(); }
function gaugeCyl(x, y, v, k) {   // a rain gauge filling up
  if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = 'rgba(230,240,248,.7)'; rr(-90, -320, 180, 640, 30); c.fill(); c.strokeStyle = '#6a8aa0'; c.lineWidth = 6; c.stroke();
  c.fillStyle = '#5f98b8'; const h = 600 * v; rr(-80, 310 - h, 160, h, 22); c.fill(); c.strokeStyle = 'rgba(60,80,100,.6)'; c.lineWidth = 3; for (let i = 1; i < 10; i++) { c.beginPath(); c.moveTo(-90, 320 - i * 64); c.lineTo(-60, 320 - i * 64); c.stroke(); } c.restore(); }
function pergola(x, y, k, t, sunny = 0) {   // granite posts, wires overhead, vines with bunches hanging high
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); [-330, 0, 330].forEach((a) => { const g = c.createLinearGradient(x + a - 26, 0, x + a + 26, 0); g.addColorStop(0, '#8a8a8a'); g.addColorStop(.5, '#c8c6c0'); g.addColorStop(1, '#7a7a78'); c.fillStyle = g; rr(x + a - 26, y - 300, 52, 560, 8); c.fill();
    c.fillStyle = 'rgba(60,60,60,.25)'; for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(x + a - 10 + rnd(i + a) * 20, y - 260 + i * 90, 5, 0, 7); c.fill(); } });
  c.strokeStyle = 'rgba(80,80,80,.8)'; c.lineWidth = 4; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(x - 360, y - 300 + i * 8); c.lineTo(x + 360, y - 300 + i * 8); c.stroke(); }
  for (let i = 0; i < 9; i++) vineLeaf(x - 320 + i * 80, y - 330 - (i % 2) * 24, .5, 0, (i % 2 ? .4 : -.4)); [-240, -90, 90, 240].forEach((a, i) => wbunch(x + a, y - 200, .42, 1, t + i, i % 3 + 2));
  c.fillStyle = 'rgba(120,150,110,.5)'; rr(x - 420, y + 250, 840, 40, 20); c.fill(); if (sunny > 0) { c.fillStyle = `rgba(90,130,170,${.35 * (1 - sunny)})`; c.beginPath(); c.ellipse(x - 150, y + 262, 120, 18, 0, 0, 7); c.fill(); } c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#c9d6dc'); g.addColorStop(1, '#eef0ea'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  waves(t, 1450, pop(t, T.mar - .4, .45)); rain(t, seg(t, T.pio - .5, T.pio), 0, W, 500, 1450); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 100); wbunch(540, 1050, 1.25, pop(t, .35, .5), t, 4); }
function shWhere(t) { sea(false); if (!RB) return; const ib = RB.ib, ga = RB.ga, sw = seg(t, T.ent - .6, T.ent);
  if (sw < 1) { c.save(); c.globalAlpha = 1 - sw; drawMap(ib, 1.0, 500, 400, [['FRA', K.land2, '#b49a6c', 1.5], ['PRT', K.land2, '#b49a6c', 1.5], ['MAR', K.land2, '#b49a6c', 1.5], ['ESP', K.land, '#8a6a3a', 2], ['ESP:Galicia', `rgba(140,42,79,${.15 + .4 * seg(t, T.ria - .3, T.ria)})`, K.wine, 2.5]]);
    const [vx, vy] = mapAt(ib, 'vigo', 1.0, 500, 400); pin(vx, vy, pop(t, T.ria - .3, .45)); c.restore(); }
  if (sw > 0) { c.save(); c.globalAlpha = sw; drawMap(ga, .95, 500, 520, [['PRT', K.land2, '#b49a6c', 1.5], ['ESP', K.land, '#8a6a3a', 2], ['ESP/Pontevedra', 'rgba(140,42,79,.25)', K.wine, 2.5], ['ESP/La Coruña', null, 'rgba(138,106,58,.6)', 1.5]]); c.restore(); }
  tag(TX.where, 540, 1470, pop(t, T.ria - .2, .45), true, 46); vignette(); }
function shDo(t) { bgPaper(t, .1); stamp(TX.do, 330, 640, pop(t, S.do + .15, .4), -.12, K.wine); const u = io(seg(t, T.p90 - .5, T.p90 + .3)), k = pop(t, S.do + .25, .45);   // the empty ring is there from the start, it fills at 90
  if (k > 0) { c.save(); c.translate(680, 1080); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); c.lineWidth = 40; c.lineCap = 'round'; c.strokeStyle = 'rgba(122,83,32,.15)'; c.beginPath(); c.arc(0, 0, 200, 0, 7); c.stroke();
    c.strokeStyle = '#9aae4a'; c.beginPath(); c.arc(0, 0, 200, -Math.PI / 2, -Math.PI / 2 + 6.283 * .9 * u); c.stroke(); c.globalAlpha = seg(t, T.p90 - .5, T.p90 - .1); txt('90%+', 0, 10, 96, { serif: true, w: 800, col: K.wine }); c.restore(); }
  wbunch(300, 1140, .8, pop(t, S.do + .1, .45), t, 3); tag(TX.p90, 680, 1380, pop(t, T.p90 - .2, .45), true, 40); }
function shClimate(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#b8c6ce'); g.addColorStop(1, '#e4e8e4'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  cloud(300, 620, 1.4, t); cloud(780, 540, 1.2, t + 2); fogBands(t, 900, 1300, seg(t, T.neb - .5, T.neb + .3) * .9); rain(t, seg(t, T.pi2 - .6, T.pi2), 0, W, 700, 1700); waves(t, 1560, 1);
  tag(TX.climate, 540, 380, pop(t, T.inv - .3, .45), true, 42); }
function shRain(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#c4d0d6'); g.addColorStop(1, '#eceee8'); c.fillStyle = g; c.fillRect(0, 0, W, H); rain(t, 1, 0, W, 300, 1700);
  gaugeCyl(540, 1000, .9 * io(seg(t, T.cal - .3, T.mm + .4)), pop(t, S.rain + .05, .45)); const k = pop(t, T.mm - .4, .45); if (k > 0) { c.save(); c.translate(540, 520); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); txt('2.000 mm', 0, 0, 110, { serif: true, w: 800, col: '#2a5a80' }); c.restore(); }
  tag(TX.rain, 540, 1440, pop(t, T.mm - .2, .45), true, 40); }
function shParral(t) { bgPaper(t, .1); pergola(540, 1000, pop(t, S.parral + .05, .45), t); tag(TX.parral, 540, 470, pop(t, T.per - .4, .45), true, 44); const kg = pop(t, T.gra - .4, .45);
  if (kg > 0) { c.save(); c.strokeStyle = `rgba(233,201,121,${Math.min(1, kg)})`; c.lineWidth = 7; [-330, 0, 330].forEach((a) => { rr(540 + a - 40, 680, 80, 590, 14); c.stroke(); }); c.restore(); } }
function shSun(t) { bgPaper(t, .16); sun(880, 430, 80 * Math.min(1, pop(t, T.sol - .5, .45) + .001), t); pergola(540, 1000, 1, t, seg(t, T.lon - .3, T.lon + .6)); const k = seg(t, S.sun + .2, T.lon + .4);
  if (k > 0) for (let i = 0; i < 3; i++) arrowLine(120, 560 + i * 60, lerp(120, 940, k), 560 + i * 60, 1, 'rgba(120,160,190,.8)', 6); tag(TX.sun, 540, 1470, pop(t, T.lon - .2, .45), true, 44); }
function shZones(t) { sea(false); if (!RB) return; const M = RB.ga, s = .95, cx = 500, cy = 520;
  drawMap(M, s, cx, cy, [['PRT', K.land2, '#b49a6c', 1.5], ['ESP', K.land, '#8a6a3a', 2], ['ESP/Pontevedra', 'rgba(140,42,79,.25)', K.wine, 2.5], ['ESP/La Coruña', null, 'rgba(138,106,58,.6)', 1.5]]);
  ['cambados', 'ulla', 'soutomaior', 'salvaterra', 'orosal'].forEach((p, i) => { const [x, y] = mapAt(M, p, s, cx, cy); pin(x, y, pop(t, T.cin - .4 + i * .15, .4), K.wine); });
  tag(TX.zones, 540, 1470, pop(t, T.cin - .3, .45), true, 46); vignette(); }
function shStyle(t) { bgPaper(t, .1); glass(540, 1260, .95 * Math.min(1.05, pop(t, S.style + .05, .45)), WINE[0], WINE[1], .5, t); aromaDisc('peach', 250, 760, pop(t, T.pro - .45, .45), null, { r: 120 });
  aromaDisc('lemon', 830, 760, pop(t, T.aci - .45, .45), null, { r: 120 }); tag(TX.style, 540, 460, pop(t, T.fre - .3, .45), true, 42); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(540, 1250, .95, WINE[0], WINE[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.where - .05, shWhere, 0, 0], [S.do - .05, shDo, 0, 1], [S.climate - .05, shClimate, 0, 1], [S.rain - .05, shRain, 0, 1], [S.parral - .05, shParral, 0, 1],
  [S.sun - .05, shSun, 0, 1], [S.zones - .05, shZones, 0, 0], [S.style - .05, shStyle, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
