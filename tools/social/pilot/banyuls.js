/* Reel "Banyuls: the sweet wine that ages in the sun" (Dec 2026) — uses kit.js, uses art.js. Banyuls AOC (1936), at the southern tip of
   France next to Spain: terraces of schist between the Pyrenees and the Mediterranean; Grenache at least 50%, 75% for the Grand Cru; a vin
   doux naturel: spirit is added during fermentation (mutage), the yeasts stop and the grape sugar stays, 15–20% vol; aged in casks or
   outdoors in glass containers in the sun; Grand Cru matured at least 30 months (INAO via Wikipedia, Gault&Millau and research notes,
   Dec 2026). Map from Natural Earth (public domain); everything else is drawn (no emblems, no producer names). */
'use strict';
kitScenes(['hook', 'terraces', 'grape', 'mutage', 'sugar', 'sun', 'aoc', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-sunglasses-lounging-in-wine-glass.webp'], ['map', 'tools/social/pilot/banyulsmap.js']]);
let BY = null; KIT.after = () => { BY = mapP(window.BANYULSMAP); };
const T = {
  fra: wordT(LI('hook'), 'francia', .15), spa: wordT(LI('hook'), 'spagna', .35), dol: wordT(LI('hook'), 'dolce', .6), sol: wordT(LI('hook'), 'sole', .85), ban: wordT(LI('hook'), 'banyuls', .97),
  ter: wordT(LI('terraces'), 'terrazze', .3), sci: wordT(LI('terraces'), 'scisto', .45), pir: wordT(LI('terraces'), 'pirenei', .7), med: wordT(LI('terraces'), 'mediterraneo', .95),
  gre: wordT(LI('grape'), 'grenache', .3), p50: wordT(LI('grape'), '50', .5), gc: wordT(LI('grape'), 'grand', .7), p75: wordT(LI('grape'), '75', .95),
  nat: wordT(LI('mutage'), 'naturale', .25), alc: wordT(LI('mutage'), 'alcol', .7), fer: wordT(LI('mutage'), 'fermano', .95),
  zuc: wordT(LI('sugar'), 'zucchero', .3), g15: wordT(LI('sugar'), '15', .75), g20: wordT(LI('sugar'), '20', .9),
  bot: wordT(LI('sun'), 'botte', .2), ape: wordT(LI('sun'), 'allaperto', .4), vet: wordT(LI('sun'), 'vetro', .7), sun: wordT(LI('sun'), 'sole', .95),
  y36: wordT(LI('aoc'), '1936', .25), agc: wordT(LI('aoc'), 'grand', .6), m30: wordT(LI('aoc'), '30', .9),
  p2: wordT(LI('pay'), 'sole', .9),
};
const GRN = ['#9a4a6a', '#3a0e26'];
/* ---------- drawings ---------- */
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
function slateHill(t, k, kv) {   // the Pyrenees behind, a steep slope of dark schist cut into terraces, coming down to the sea on the right
  const g = c.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, '#d8e4ec'); g.addColorStop(1, '#f2e8d6'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#9aa2b2'; c.beginPath(); c.moveTo(-20, 760); [[60, 560], [180, 620], [300, 500], [420, 600], [540, 470], [680, 590], [800, 520], [940, 640], [1100, 600], [1100, 760]].forEach(([x, y]) => c.lineTo(x, y)); c.closePath(); c.fill();
  c.fillStyle = '#5fa0c0'; c.fillRect(0, 1180, W, 300); c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 4; for (let i = 0; i < 7; i++) { const yy = 1200 + i * 34, x = (rnd(i) * 900 + t * 26) % 1200 - 80; c.beginPath(); c.moveTo(x, yy); c.lineTo(x + 90, yy); c.stroke(); }
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const n = 9;
  for (let i = 0; i < n; i++) { const y0 = 700 + i * 62, x1 = 1000 - i * 40 - (i > 5 ? (i - 5) * 60 : 0); c.fillStyle = i % 2 ? '#5a5c6a' : '#666878'; c.beginPath(); c.moveTo(-20, y0); c.lineTo(x1, y0 + 30); c.lineTo(x1 - 30, y0 + 62); c.lineTo(-20, y0 + 62); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(30,30,40,.45)'; c.lineWidth = 3; for (let x = 0; x < x1 - 30; x += 22) { c.beginPath(); c.moveTo(x, y0 + 30); c.lineTo(x + 16, y0 + 58); c.stroke(); }
    c.fillStyle = '#8a8c98'; c.beginPath(); c.moveTo(-20, y0 + 52); c.lineTo(x1 - 26, y0 + 56); c.lineTo(x1 - 30, y0 + 62); c.lineTo(-20, y0 + 62); c.closePath(); c.fill();
    if (kv > 0) { c.save(); c.globalAlpha = Math.min(1, kv); for (let x = 20; x < x1 - 50; x += 30) { c.fillStyle = '#86a556'; c.beginPath(); c.arc(x, y0 + 20 + (x / x1) * 22, 10, 0, 7); c.fill(); c.fillStyle = '#5d7d38'; c.beginPath(); c.arc(x + 3, y0 + 23 + (x / x1) * 22, 5, 0, 7); c.fill(); } c.restore(); } }
  c.restore(); }
function spirit(x, y, s, k, an) {   // a small bottle of spirit, tilted to pour
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.rotate(an || 0); c.fillStyle = 'rgba(226,238,242,.95)'; c.strokeStyle = '#7a8a90'; c.lineWidth = 6;
  c.beginPath(); c.moveTo(-16, -120); c.lineTo(16, -120); c.lineTo(16, -72); c.quadraticCurveTo(52, -62, 52, -20); c.lineTo(52, 92); c.quadraticCurveTo(52, 112, 32, 112); c.lineTo(-32, 112); c.quadraticCurveTo(-52, 112, -52, 92); c.lineTo(-52, -20); c.quadraticCurveTo(-52, -62, -16, -72); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#7a8a90'; rr(-22, -144, 44, 28, 6); c.fill(); txt('alcol', 0, 34, 28, { w: 800, col: '#4a5a60' }); c.restore(); }
function demijohn(x, y, s, k, t, o = {}) {   // a big round glass container of wine, outdoors
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(60,30,10,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 10;
  c.fillStyle = o.dark ? 'rgba(60,40,40,.9)' : 'rgba(210,230,220,.55)'; c.beginPath(); c.moveTo(-30, -250); c.lineTo(30, -250); c.lineTo(30, -190); c.bezierCurveTo(190, -170, 200, 160, 120, 200); c.lineTo(-120, 200); c.bezierCurveTo(-200, 160, -190, -170, -30, -190); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.save(); c.clip(); const g = c.createLinearGradient(0, -120, 0, 200); g.addColorStop(0, '#c86a3a'); g.addColorStop(1, '#7a2a1a'); c.fillStyle = g; c.fillRect(-200, -110, 400, 320); c.restore();
  c.strokeStyle = o.dark ? 'rgba(120,90,80,.7)' : 'rgba(140,170,160,.9)'; c.lineWidth = 6; c.beginPath(); c.moveTo(-30, -250); c.lineTo(30, -250); c.lineTo(30, -190); c.bezierCurveTo(190, -170, 200, 160, 120, 200); c.lineTo(-120, 200); c.bezierCurveTo(-200, 160, -190, -170, -30, -190); c.closePath(); c.stroke();
  c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.ellipse(-80, -40, 16, 70, .2, 0, 7); c.fill(); c.fillStyle = '#8a6a44'; rr(-34, -276, 68, 34, 8); c.fill(); c.restore(); }
function meterH(x, y, w, v, k, col, ticks) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x, y - 34, w, 68, 34); c.fill(); c.fillStyle = col; rr(x, y - 34, Math.max(68, w * v), 68, 34); c.fill();
  if (ticks) ticks.forEach(([u, s]) => { c.fillStyle = K.bronze; c.fillRect(x + w * u - 2, y + 38, 4, 16); txt(s, x + w * u, y + 78, 30, { w: 800, col: K.bronze }); }); c.restore(); }
function range(x, y, w, a, b, k, kr) {   // an alcohol scale 0–25% with the band a–b% marked
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const X = (p) => x + p / 25 * w; c.fillStyle = 'rgba(122,83,32,.14)'; rr(x, y - 40, w, 80, 40); c.fill();
  if (kr > 0) { c.fillStyle = K.wine; const L = (X(b) - X(a)) * Math.min(1, kr); rr(X(a), y - 40, L, 80, 18); c.fill(); }
  c.fillStyle = K.bronze; [0, 5, 10, 15, 20, 25].forEach((p) => { c.fillRect(X(p) - 2, y + 46, 4, 16); txt(p + '°', X(p), y + 90, 30, { w: 800, col: K.bronze }); }); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!BY) return; const M = BY.by, [cx, cy, s] = camEase([[0, 470, 520, .95], [T.ban - .6, 560, 560, 1.25]], t);
  drawMap(M, s, cx, cy, [['ESP', '#e2d5b6', '#a89270', 2], ['FRA', K.land2, '#8a6a3a', 2], ['FRA/Pyrénées-Orientales', K.land, '#8a6a3a', 2.5]]);
  let [x, y] = atMap(300, 330, s, cx, cy); tag('Francia', x, y, pop(t, T.fra - .2, .45), false, 36); [x, y] = atMap(260, 860, s, cx, cy); tag('Spagna', x, y, pop(t, T.spa - .2, .45), false, 36);
  [x, y] = atMap(900, 420, s, cx, cy); tag('Mediterraneo', Math.min(x, 900), y, pop(t, T.spa + .2, .45), false, 30);
  [x, y] = mapAt(M, 'banyuls', s, cx, cy); pin(x, y, pop(t, T.ban - .4, .45)); tag('Banyuls', x - 150, y - 40, pop(t, T.ban - .3, .45), true, 36);
  const ks = pop(t, T.sol - .3, .45); if (ks > 0) { c.save(); c.globalAlpha = Math.min(1, ks); sun(900, 1260, 70 * Math.min(1, ks), t); c.restore(); }
  title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); }
function shTerraces(t) { slateHill(t, pop(t, S.terraces + .05, .45), pop(t, T.ter, .45)); fadeB(1440, 1540);
  tag('scisto', 360, 1020, pop(t, T.sci - .2, .45), true, 40); tag('Pirenei', 540, 420, pop(t, T.pir - .2, .45), false, 36); tag('Mediterraneo', 840, 1300, pop(t, T.med - .3, .45), false, 34); }
function shGrape(t) { bgPaper(t, .1); grapes(540, 740, .95 * Math.min(1.05, pop(t, S.grape + .05, .45)), GRN, Math.sin(t) * .03, 5); tag('Grenache', 540, 1030, pop(t, T.gre - .2, .45), true, 44);
  const v = .5 * io(seg(t, T.p50 - .3, T.p50 + .3)) + .25 * io(seg(t, T.p75 - .5, T.p75 + .2)); meterH(140, 1220, 800, v, pop(t, S.grape + .2, .45), K.wineL, [[.5, '50%'], [.75, '75%']]);
  tag('Grand Cru', 140 + 800 * .75, 1130, pop(t, T.gc - .2, .45), false, 30); }
function shMutage(t) { bgPaper(t, .12); const stop = T.fer - .1; tankS(360, 980, 1.0, pop(t, S.mutage + .05, .45), t, { fill: '#8a2a3a', level: 140, bubbles: t < stop });
  const kb = pop(t, T.alc - .7, .45), pour = io(seg(t, T.alc - .4, T.alc + .2)); spirit(780, 640, .9, kb, -1.2 * pour);
  if (pour > .5 && t < T.fer + .6) { c.save(); c.strokeStyle = 'rgba(230,240,245,.9)'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(690, 620); c.quadraticCurveTo(560, 640, 480, 760); c.stroke(); c.restore(); }
  tag(TX.mutage, 540, 1440, pop(t, T.fer - .3, .45), true, 32); }
function shSugar(t) { bgPaper(t, .12); glass(330, 820, .8 * Math.min(1.05, pop(t, S.sugar + .05, .45)), '#c05a3a', '#6a1a20', .55, t); c.save(); c.globalAlpha = Math.min(1, pop(t, T.zuc - .3, .45)); cubes(760, 860, 1.2, 5); c.restore();
  range(140, 1220, 800, 15, 20, pop(t, T.g15 - .5, .45), io(seg(t, T.g15 - .2, T.g20 + .2))); tag(TX.sugar, 540, 1440, pop(t, T.g20, .45), true, 34); }
function shSun(t) { bgPaper(t, .12); const ks = pop(t, T.ape - .3, .45); if (ks > 0) { c.save(); c.globalAlpha = Math.min(1, ks); sun(800, 420, 80, t); c.restore(); }
  barrelS(270, 960, .9, pop(t, S.sun + .05, .45)); tag('in botte', 270, 1240, pop(t, T.bot - .2, .45), true, 36); demijohn(780, 960, .9, pop(t, T.vet - .5, .45), t); tag('al sole, nel vetro', 780, 1240, pop(t, T.vet - .2, .45), true, 34); }
function shAoc(t) { bgPaper(t, .12); calendarPage(320, 700, .6, pop(t, S.aoc + .05, .45), '1936', ''); stamp('AOC', 320, 960, pop(t, T.y36 - .1, .4), -.1);
  const kc = pop(t, T.agc - .3, .45); if (kc > 0) { c.save(); c.globalAlpha = Math.min(1, kc); disc(780, 760, 200); txt(String(Math.round(30 * io(seg(t, T.agc, T.m30 + .3)))), 780, 730, 150, { serif: true, w: 800, col: K.wine }); txt('mesi', 780, 830, 40, { w: 800, col: K.bronze }); c.restore(); }
  tag('Grand Cru', 780, 1010, pop(t, T.agc - .1, .45), true, 36); tag(TX.aoc, 540, 1440, pop(t, T.m30, .45), true, 32); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1424'); g.addColorStop(.6, '#5a2a30'); g.addColorStop(1, '#2a1418'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = 'rgba(240,150,70,.9)'; c.beginPath(); c.arc(540, 1080, 90, Math.PI, 0); c.fill(); c.fillStyle = '#20182a'; c.fillRect(0, 1080, W, H - 1080); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16);
  demijohn(300, 1330, .7, 1, t, { dark: true }); glass(800, 1300, .75, '#c05a3a', '#6a1a20', .55, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.terraces - .05, shTerraces, 0, 1], [S.grape - .05, shGrape, 0, 1], [S.mutage - .05, shMutage, 0, 1], [S.sugar - .05, shSugar, 0, 1], [S.sun - .05, shSun, 0, 1],
  [S.aoc - .05, shAoc, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
