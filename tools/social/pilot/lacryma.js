/* Reel "Lacryma Christi: the wine of Vesuvius" (Dec 2026) — uses kit.js, uses art.js. Lacryma Christi del Vesuvio, within the Vesuvio
   DOC (1983): the name means "tears of Christ", and a legend says the vines grew where his tears fell (told as a legend); the red at least
   50% Piedirosso, the white at least 45% Caprettone or Coda di Volpe; at least 12% vol, more than plain Vesuvio; vines on volcanic sand,
   pumice and lapilli, soils that hold moisture; also sparkling and liquoroso (production rules and research notes, Dec 2026). Map from
   Natural Earth (public domain); everything else is drawn (no emblems, no religious images, no producer names). */
'use strict';
kitScenes(['hook', 'name', 'doc', 'rosso', 'bianco', 'alcohol', 'soil', 'water', 'styles', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-leaping-with-glass-of-red-wine.webp'], ['map', 'tools/social/pilot/lacrymamap.js']]);
let VM = null; KIT.after = () => { VM = mapP(window.LACRYMAMAP); };
const T = {
  ves: wordT(LI('hook'), 'vesuvio', .3), sac: wordT(LI('hook'), 'sacro', .7), lac: wordT(LI('hook'), 'lacryma', .85),
  lcr: wordT(LI('name'), 'lacrime', .2), leg: wordT(LI('name'), 'leggenda', .5), vit: wordT(LI('name'), 'viti', .6), cad: wordT(LI('name'), 'caddero', .85),
  dv: wordT(LI('doc'), 'vesuvio', .4), y83: wordT(LI('doc'), '1983', .9),
  met: wordT(LI('rosso'), 'metà', .6), pie: wordT(LI('rosso'), 'piedirosso', .85),
  p45: wordT(LI('bianco'), '45', .45), cap: wordT(LI('bianco'), 'caprettone', .6), cod: wordT(LI('bianco'), 'coda', .8),
  g12: wordT(LI('alcohol'), '12', .35), sem: wordT(LI('alcohol'), 'semplice', .75), av: wordT(LI('alcohol'), 'vesuvio', .9),
  sab: wordT(LI('soil'), 'sabbia', .35), pom: wordT(LI('soil'), 'pomici', .7), lap: wordT(LI('soil'), 'lapilli', .9),
  tra: wordT(LI('water'), 'trattengono', .4), umi: wordT(LI('water'), 'lumidità', .8),
  spu: wordT(LI('styles'), 'spumante', .6), liq: wordT(LI('styles'), 'liquorosa', .9),
  p2: wordT(LI('pay'), 'vulcano', .85),
};
const PR = ['#a8505a', '#4a0e1e'], CAP = ['#e6e8a2', '#a9b04a'];   // Piedirosso (red), Caprettone / Coda di Volpe (white)
const MT = [[-60, 1330], [120, 1190], [250, 1020], [330, 880], [372, 812], [404, 786], [430, 770], [458, 788], [490, 806], [530, 822], [580, 760], [640, 650], [676, 618], [770, 612], [806, 632], [880, 740], [980, 880], [1140, 1080], [1140, 1330]];
/* ---------- drawings ---------- */
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
function mtnY(x) { for (let i = 0; i < MT.length - 2; i++) { const [a, b] = MT[i], [d, e] = MT[i + 1]; if (x >= a && x <= d) return lerp(b, e, (x - a) / (d - a)); } return 1330; }
function vesuvius(t, o = {}) {   // the volcano from the bay: Monte Somma on the left, the higher cone on the right, vines on the lower slopes, the sea in front
  const g = c.createLinearGradient(0, 0, 0, 1330); g.addColorStop(0, o.dark ? '#161824' : '#d4e0e8'); g.addColorStop(1, o.dark ? '#3a2a30' : '#f4e8d2'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const shape = () => { c.beginPath(); c.moveTo(MT[0][0], MT[0][1]); MT.forEach(([x, y]) => c.lineTo(x, y)); c.closePath(); };
  c.save(); shape(); c.clip(); const m = c.createLinearGradient(0, 600, 0, 1330); m.addColorStop(0, o.dark ? '#1c161a' : '#6e6058'); m.addColorStop(.45, o.dark ? '#221c1e' : '#8a7c68'); m.addColorStop(1, o.dark ? '#1a2018' : '#8f9a62'); c.fillStyle = m; c.fillRect(0, 580, W, 760);
  if (!o.dark) { c.strokeStyle = 'rgba(60,45,35,.25)'; c.lineWidth = 4; for (let i = 0; i < 9; i++) { const x = 600 + i * 26; c.beginPath(); c.moveTo(x + 40, 640); c.lineTo(x - 30 + i * 8, 860); c.stroke(); }
    c.fillStyle = '#5d7d38'; for (let r = 0; r < 6; r++) { const yy = 1300 - r * 46; for (let x = 10; x < W; x += 30) if (mtnY(x) < yy - 10) { c.beginPath(); c.arc(x + (r % 2) * 14, yy, 7, 0, 7); c.fill(); } } }
  c.restore(); c.fillStyle = o.dark ? '#141c26' : '#9cc0cc'; c.fillRect(0, 1325, W, H - 1325); c.strokeStyle = o.dark ? 'rgba(200,210,230,.12)' : 'rgba(255,255,255,.5)'; c.lineWidth = 4;
  for (let i = 0; i < 8; i++) { const yy = 1350 + i * 22, x = (rnd(i) * 900 + t * 25 * (1 + rnd(i + 1))) % 1200 - 80; c.beginPath(); c.moveTo(x, yy); c.lineTo(x + 70 + rnd(i + 2) * 60, yy); c.stroke(); } }
function tear(x, y, s, a = 1) { c.save(); c.translate(x, y); c.scale(s, s); c.globalAlpha = a; c.fillStyle = '#8fc4e4'; c.strokeStyle = '#4a8ab8'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -30); c.bezierCurveTo(14, -8, 20, 6, 20, 14); c.arc(0, 14, 20, 0, Math.PI); c.bezierCurveTo(-20, 6, -14, -8, 0, -30); c.fill(); c.stroke();
  c.fillStyle = 'rgba(255,255,255,.7)'; c.beginPath(); c.ellipse(-7, 10, 4, 7, -.4, 0, 7); c.fill(); c.restore(); }
function sprout(x, y, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(1.05, k); c.scale(z, z); c.strokeStyle = '#4f6e2c'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(6, -24, 0, -46); c.stroke(); vineLeaf(10, -50, .2, 0, .4); vineLeaf(-12, -34, .16, 0, -.6); c.restore(); }
function cone(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(1.05, k); c.scale(z, z); c.fillStyle = '#7a6a5c'; c.beginPath(); c.moveTo(-70, 30); c.lineTo(-18, -40); c.lineTo(18, -40); c.lineTo(70, 30); c.closePath(); c.fill();
  c.fillStyle = '#4a3e36'; c.beginPath(); c.ellipse(0, -40, 18, 5, 0, 0, 7); c.fill(); c.restore(); }
function pie(x, y, r, v, k, col, lab) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(1.05, k); c.scale(z, z); c.fillStyle = 'rgba(122,83,32,.15)'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill();
  if (v > 0) { c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + v * Math.PI * 2); c.closePath(); c.fill(); }
  c.strokeStyle = K.gold; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); if (lab) txt(lab, r * .45, 0, 64, { serif: true, w: 800, col: K.foam }); c.restore(); }
function meterH(x, y, w, v, k, col, ticks) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x, y - 34, w, 68, 34); c.fill(); c.fillStyle = col; rr(x, y - 34, Math.max(68, w * v), 68, 34); c.fill();
  if (ticks) ticks.forEach(([u, s]) => { c.fillStyle = K.bronze; c.fillRect(x + w * u - 2, y + 38, 4, 16); txt(s, x + w * u, y + 78, 30, { w: 800, col: K.bronze }); }); c.restore(); }
function bar(x, y, w, v, k, col, label, val) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.14)'; rr(x, y - 40, w, 80, 40); c.fill(); c.fillStyle = col; rr(x, y - 40, Math.max(80, w * v), 80, 40); c.fill();
  txt(label, x + 10, y - 66, 38, { w: 800, col: K.bronze, al: 'left' }); if (val) txt(val, x + Math.max(80, w * v) - 60, y + 3, 40, { w: 800, col: K.foam }); c.restore(); }
function soil(t, k, kw) {   // the ground in section: volcanic sand, pale pumice stones full of holes, dark lapilli; a vine above with its roots; kw 0..1 fills the pores with water
  const y0 = 720; c.save(); c.globalAlpha = Math.min(1, k); const g = c.createLinearGradient(0, 0, 0, y0); g.addColorStop(0, '#d6e2e8'); g.addColorStop(1, '#f2e8d4'); c.fillStyle = g; c.fillRect(0, 0, W, y0);
  c.fillStyle = '#4a4648'; c.fillRect(0, y0, W, H - y0); for (let i = 0; i < 420; i++) { c.fillStyle = i % 3 ? 'rgba(20,18,20,.5)' : 'rgba(170,160,150,.45)'; c.fillRect(rnd(i) * W, y0 + rnd(i + 3) * (H - y0), 4, 4); }
  for (let i = 0; i < 46; i++) { const [x, y] = lapAt(i), r = 9 + rnd(i + 9) * 9; c.fillStyle = i % 2 ? '#2a1c1a' : '#5a2c24'; c.beginPath(); c.ellipse(x, y, r, r * .8, rnd(i) * 3, 0, 7); c.fill(); }
  PUM.forEach(([x, y, r], i) => { c.fillStyle = '#d8d3c8'; c.beginPath(); c.ellipse(x, y, r, r * .72, rnd(i) * 2, 0, 7); c.fill(); for (let j = 0; j < 9; j++) { const hx = x + (rnd(i * 13 + j) - .5) * r * 1.3, hy = y + (rnd(i * 7 + j + 2) - .5) * r * .9, hr = 4 + rnd(j + i) * 6;
    c.fillStyle = '#9a958a'; c.beginPath(); c.arc(hx, hy, hr, 0, 7); c.fill(); if (kw > 0) { c.fillStyle = `rgba(80,150,210,${.9 * Math.min(1, kw * 1.4 - j * .04)})`; c.beginPath(); c.arc(hx, hy, hr * .8, 0, 7); c.fill(); } } });
  c.strokeStyle = '#8a6a44'; c.lineWidth = 6; c.lineCap = 'round'; [[-1, 320], [-.4, 520], [.3, 600], [1, 380], [.1, 700]].forEach(([d, L], i) => { c.beginPath(); c.moveTo(540, y0); c.bezierCurveTo(540 + d * 60, y0 + L * .3, 540 + d * 160, y0 + L * .6, 540 + d * 220 + (i % 2 ? 20 : -20), y0 + L); c.stroke(); });
  c.fillStyle = '#86a556'; c.fillRect(0, y0 - 12, W, 14); c.strokeStyle = '#6a4a2c'; c.lineWidth = 16; c.beginPath(); c.moveTo(540, y0); c.bezierCurveTo(530, 650, 556, 600, 540, 520); c.stroke();
  [[480, 500, -.5], [600, 490, .5], [540, 450, 0], [430, 540, -.9], [650, 540, .9]].forEach(([x, y, r]) => vineLeaf(x, y, .42, 0, r)); grapes(500, 600, .32, PR, .1, 2); c.restore(); }
const lapAt = (i) => (i < 3 ? [[230, 1225], [385, 1250], [300, 1318]][i] : [rnd(i + 40) * W, 760 + rnd(i + 70) * 680]), LAPH = [0, 1, 2];
const PUM = [[180, 900, 70], [760, 860, 80], [420, 1060, 60], [930, 1120, 72], [140, 1260, 66], [640, 1250, 76], [330, 1380, 50], [860, 1400, 58]];
/* ---------- shots ---------- */
function shHook(t) { vesuvius(t); const k = pop(t, T.lac - .5, .45); bottleB(860, 1110, .95, k, { glass: '#2a0f16', label: '#f2e6c8', capsule: K.wine });
  if (k > 0) { c.save(); c.translate(860, 1110); const z = .95 * Math.min(k, 1.05); c.scale(z, z); txt('Lacryma', 0, 38, 25, { serif: true, w: 800, col: K.ink }); txt('Christi', 0, 74, 25, { serif: true, w: 800, col: K.ink }); c.restore(); }
  tag('Vesuvio', 720, 540, pop(t, T.ves - .2, .45), true, 36); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 92); }
function shName(t) { vesuvius(t); fadeB(1440, 1540); const L = TX.name.split(' · '), k = pop(t, T.lcr - .3, .45);
  if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); c.shadowColor = 'rgba(255,250,235,.95)'; c.shadowBlur = 22; fitTxt(L[0], 540, 300, 96, 960, { serif: true, w: 800, col: K.wine }); c.restore(); }
  tag(L[1], 540, 430, pop(t, T.leg - .3, .45), true, 36);
  for (let i = 0; i < 8; i++) { const x = 120 + i * 120 + (i % 2) * 30, a = T.vit - .4 + i * .14, u = seg(t, a, a + .8), yl = mtnY(x) + 30; if (u > 0 && u < 1) tear(x, lerp(-60, yl, u * u), 1); sprout(x, yl, pop(t, a + .8, .4)); } }
function shDoc(t) { sea(false); if (!VM) return; const M = VM.vs, [cx, cy, s] = camEase([[0, 460, 440, 1.1], [S.doc + .3, 470, 430, 1.35]], t);
  drawMap(M, s, cx, cy, [['ITA', K.land2, '#8a6a3a', 2], ['ITA:Campania', K.land, '#8a6a3a', 2], ['ITA/Napoli', null, 'rgba(138,106,58,.5)', 1.5], ['ITA/Salerno', null, 'rgba(138,106,58,.5)', 1.5], ['ITA/Caserta', null, 'rgba(138,106,58,.5)', 1.5]]);
  let [x, y] = mapAt(M, 'napoli', s, cx, cy); disc(x, y, 11); tag('Napoli', x - 20, y + 50, pop(t, S.doc + .2, .45), false, 30);
  [x, y] = mapAt(M, 'vesuvio', s, cx, cy); cone(x, y, 1.1, pop(t, S.doc + .05, .45)); tag('Vesuvio', x + 30, y - 90, pop(t, T.dv - .3, .45), true, 36);
  calendarPage(860, 430, .5, pop(t, T.y83 - .45, .45), '1983', ''); stamp('DOC', 860, 610, pop(t, T.y83 - .15, .4), -.1);
  tag(TX.doc, 540, 1470, pop(t, T.y83, .45), true, 36); vignette(); }
function shRosso(t) { bgPaper(t, .1); grapes(300, 820, .9 * Math.min(1.05, pop(t, S.rosso + .05, .45)), PR, Math.sin(t) * .03, 3); pie(770, 820, 200, .5 * io(seg(t, S.rosso + .2, T.met + .3)), pop(t, S.rosso + .1, .45), PR[1], seg(t, T.met, T.met + .2) > 0 ? '50%' : '');
  tag(TX.rosso, 540, 1300, pop(t, T.pie - .3, .45), true, 38); }
function shBianco(t) { bgPaper(t, .1); grapes(300, 780, .9 * Math.min(1.05, pop(t, S.bianco + .05, .45)), CAP, Math.sin(t) * .03, 5);
  tag('Caprettone', 770, 680, pop(t, T.cap - .3, .45), true, 40); const ko = pop(t, T.cod - .4, .45); if (ko > 0) { c.save(); c.globalAlpha = Math.min(1, ko); txt('o', 770, 790, 48, { serif: true, w: 800, col: K.bronze }); c.restore(); } tag('Coda di Volpe', 770, 900, pop(t, T.cod - .2, .45), true, 40);
  meterH(140, 1150, 800, .45 * io(seg(t, S.bianco + .2, T.p45 + .4)), pop(t, S.bianco + .1, .45), K.gold, [[.45, '45%']]); tag(TX.bianco, 540, 1440, pop(t, T.cod + .3, .45), true, 30); }
function shAlcohol(t) { bgPaper(t, .12); bar(140, 760, 800, 12 / 14 * io(seg(t, S.alcohol + .15, T.g12 + .4)), pop(t, S.alcohol + .05, .45), K.wine, 'Lacryma Christi', seg(t, T.g12, T.g12 + .3) > 0 ? '12°' : '');
  bar(140, 1010, 800, 10.5 / 14 * io(seg(t, T.sem - .2, T.av + .3)), pop(t, T.sem - .4, .45), '#b8a07a', 'Vesuvio', '');
  const kl = pop(t, T.g12 - .1, .45); if (kl > 0) { const x = 140 + 800 * 12 / 14; c.save(); c.globalAlpha = Math.min(1, kl); c.strokeStyle = K.gold; c.lineWidth = 5; c.setLineDash([14, 10]); c.beginPath(); c.moveTo(x, 640); c.lineTo(x, 1110); c.stroke(); c.setLineDash([]); c.restore(); }
  tag(TX.alcohol, 540, 1300, pop(t, T.g12 + .2, .45), true, 42); }
function shSoil(t) { soil(t, pop(t, S.soil + .05, .45), 0); fadeB(1400, 1520); const L = TX.soil.split(' · ');
  tag(L[0], 300, 790, pop(t, T.sab - .3, .45), true, 34); tag(L[1], 760, 760, pop(t, T.pom - .3, .45), false, 34); tag(L[2], 300, 1150, pop(t, T.lap - .3, .45), true, 34);
  const kl = pop(t, T.lap - .3, .45); if (kl > 0) { c.save(); c.globalAlpha = Math.min(1, kl); c.strokeStyle = K.goldL; c.lineWidth = 5; LAPH.forEach((i) => { const [x, y] = lapAt(i); c.beginPath(); c.arc(x, y, 26, 0, 7); c.stroke(); }); c.restore(); } }
function shWater(t) { const kw = io(seg(t, S.water + .1, T.umi + .4)); soil(t, 1, kw); fadeB(1400, 1520); cloud(300, 220, 1.3, t); cloud(800, 260, 1.1, t + .5);
  for (let i = 0; i < 10; i++) { const x = 140 + i * 90, u = ((t - S.water) * .9 + rnd(i)) % 1; tear(x, lerp(330, 760, u), .55, Math.min(1, (1 - u) * 3)); }
  tag(TX.water, 540, 1440, pop(t, T.tra - .2, .45), true, 36); }
function shStyles(t) { bgPaper(t, .1); const ks = pop(t, S.styles + .05, .45); if (ks > 0) { c.save(); c.globalAlpha = Math.min(1, ks); c.fillStyle = 'rgba(184,134,43,.16)'; c.beginPath(); c.arc(320, 900, 250, 0, 7); c.fill(); c.beginPath(); c.arc(770, 900, 250, 0, 7); c.fill(); c.restore(); }
  flute(320, 1000, 1.25, ks, t, '#f0d878'); tag('spumante', 320, 1330, pop(t, T.spu - .3, .45), true, 38);
  glass(770, 1050, .75 * Math.min(1.05, pop(t, S.styles + .2, .45)), '#d0882e', '#8a3a12', .45, t); tag('liquoroso', 770, 1330, pop(t, T.liq - .3, .45), true, 38); }
function shPay(t) { vesuvius(t, { dark: true }); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16);
  const g = c.createRadialGradient(723, 640, 10, 723, 640, 260); g.addColorStop(0, 'rgba(240,140,60,.35)'); g.addColorStop(1, 'rgba(240,140,60,0)'); c.fillStyle = g; c.fillRect(400, 380, 650, 520);
  glass(780, 1280, .8, '#a83a4a', '#5a1424', .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.name - .05, shName, 0, 1], [S.doc - .05, shDoc, 0, 0], [S.rosso - .05, shRosso, 0, 1], [S.bianco - .05, shBianco, 0, 1], [S.alcohol - .05, shAlcohol, 0, 1],
  [S.soil - .05, shSoil, 0, 1], [S.water - .05, shWater, 0, 1], [S.styles - .05, shStyles, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
