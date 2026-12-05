/* Reel "Commandaria: the knights' sweet wine" (Dec 2026) — uses kit.js, uses art.js. Commandaria (Cyprus), called the world's oldest named wine
   still in production; made from Xynisteri and Mavro dried in the sun; by law only in 14 villages on the Troodos slopes (Limassol
   district); the name comes from the crusader knights (Templars, then Hospitallers), whose Kolossi estate was "La Grande Commanderie";
   Hesiod described a Cypriot wine of dried grapes; at least two years in oak by law; fermentation naturally reaches about 15% (Wikipedia,
   "Commandaria"). Map from Natural Earth (public domain); everything else is drawn (no people, no emblems or crosses). */
'use strict';
kitScenes(['hook', 'grapes', 'villages', 'name', 'hesiod', 'oak', 'alc', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-raising-golden-trophy-on-rock.webp'], ['map', 'tools/social/pilot/commandariamap.js']]);
let CY = null; KIT.after = () => { CY = mapP(window.COMMANDARIAMAP); };
const T = {
  dol: wordT(LI('hook'), 'dolce', .2), ant: wordT(LI('hook'), 'antico', .45), nom: wordT(LI('hook'), 'nome', .8), com: wordT(LI('hook'), 'commandaria', .97),
  xyn: wordT(LI('grapes'), 'xynisteri', .35), mav: wordT(LI('grapes'), 'mavro', .55), app: wordT(LI('grapes'), 'appassire', .8),
  qua: wordT(LI('villages'), 'quattordici', .45), tro: wordT(LI('villages'), 'troodos', .97),
  cav: wordT(LI('name'), 'cavalieri', .3), kol: wordT(LI('name'), 'kolossi', .6), gra: wordT(LI('name'), 'grande', .85),
  esi: wordT(LI('hesiod'), 'esiodo', .4), ap2: wordT(LI('hesiod'), 'appassite', .8),
  due: wordT(LI('oak'), 'due', .55), rov: wordT(LI('oak'), 'rovere', .95),
  fer: wordT(LI('alc'), 'fermentazione', .2), sol: wordT(LI('alc'), 'sola', .5), p15: wordT(LI('alc'), '15', .8),
  p2: wordT(LI('pay'), 'più', .6),
};
const AMB = ['#b8641a', '#5a2a06'], XYN = ['#e2d88a', '#a8983a'], MAV = ['#3a1430', '#10040e'], RAI = ['#8a5a2a', '#4a2a10'];
/* ---------- drawings ---------- */
function cbunch(x, y, s, k, t, n = 3, cols = XYN) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(0, 0, 1, cols, Math.sin(t * .8 + x) * .03, n); c.restore(); }
function dryingMat(x, y, s, k, u) {   // grapes drying on a woven mat: they darken and shrink as u goes from 0 to 1
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#d8c08a'; c.beginPath(); c.moveTo(-300, -40); c.lineTo(300, -40); c.lineTo(340, 60); c.lineTo(-340, 60); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(140,110,60,.5)'; c.lineWidth = 3; for (let i = -6; i <= 6; i++) { c.beginPath(); c.moveTo(i * 48, -40); c.lineTo(i * 54, 60); c.stroke(); }
  for (let i = 0; i < 16; i++) { const a = -250 + (i % 8) * 70 + (i > 7 ? 30 : 0), b = -28 + (i > 7 ? 46 : 0), r = lerp(17, 12, u), col = i % 2 ? `rgb(${lerp(226, 150, u)},${lerp(216, 100, u)},${lerp(138, 40, u)})` : `rgb(${lerp(70, 70, u)},${lerp(24, 30, u)},${lerp(60, 30, u)})`;
    c.fillStyle = col; c.beginPath(); c.arc(a, b, r, 0, 7); c.fill(); } c.restore(); }
function keep(x, y, s, k) {   // a square stone keep with battlements; (x, y) is the foot
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); const g = c.createLinearGradient(-170, 0, 170, 0); g.addColorStop(0, '#c8b48a'); g.addColorStop(.5, '#e6d6b0'); g.addColorStop(1, '#b09a70');
  c.fillStyle = g; c.fillRect(-170, -620, 340, 620); for (let i = 0; i < 6; i++) c.fillRect(-170 + i * 62, -660, 36, 42); c.strokeStyle = 'rgba(110,90,55,.25)'; c.lineWidth = 2; for (let yy = -600; yy < 0; yy += 40) { c.beginPath(); c.moveTo(-170, yy); c.lineTo(170, yy); c.stroke(); }
  c.fillStyle = '#4a3a2a'; [[-90, -470], [90, -470], [-90, -300], [90, -300]].forEach(([a, b]) => { rr(a - 18, b - 40, 36, 80, [18, 18, 0, 0]); c.fill(); }); rr(-36, -130, 72, 130, [36, 36, 0, 0]); c.fill(); c.restore(); }
function lyre(x, y, s, k) {   // an ancient lyre
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = '#a8761c'; c.lineWidth = 16; c.lineCap = 'round';
  c.beginPath(); c.moveTo(-60, 140); c.bezierCurveTo(-170, 60, -150, -120, -110, -200); c.moveTo(60, 140); c.bezierCurveTo(170, 60, 150, -120, 110, -200); c.stroke(); c.lineWidth = 12; c.beginPath(); c.moveTo(-130, -150); c.lineTo(130, -150); c.stroke();
  c.fillStyle = '#c8903a'; rr(-80, 110, 160, 60, 20); c.fill(); c.strokeStyle = 'rgba(250,240,210,.9)'; c.lineWidth = 3; for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(i * 22, -150); c.lineTo(i * 18, 120); c.stroke(); } c.restore(); }
function meterH(x, y, w, v, k, col, ticks) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x, y - 34, w, 68, 34); c.fill(); c.fillStyle = col; rr(x, y - 34, Math.max(68, w * v), 68, 34); c.fill();
  if (ticks) ticks.forEach(([u, s]) => { c.fillStyle = K.bronze; c.fillRect(x + w * u - 2, y + 38, 4, 16); txt(s, x + w * u, y + 78, 30, { w: 800, col: K.bronze }); }); c.restore(); }
function card(x, y, lab, k, t, cols) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 18; c.fillStyle = K.foam; rr(-170, -140, 340, 280, 26); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = K.gold; c.lineWidth = 4; c.stroke(); grapes(0, -36, .38, cols, Math.sin(t * .8 + x) * .03, 3); fitTxt(lab, 0, 96, 42, 300, { serif: true, w: 800, col: K.wine }); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); glass(290, 1240, .95 * Math.min(1.05, pop(t, .35, .5)), AMB[0], AMB[1], .45, t); sun(860, 640, 70, t);
  keep(760, 1440, .62, pop(t, T.ant - .4, .5)); }
function shGrapes(t) { bgPaper(t, .1); sun(880, 520, 64, t); const L = TX.grapes.split(' · '); card(300, 820, L[0], pop(t, T.xyn - .4, .45), t, XYN); card(700, 820, L[1], pop(t, T.mav - .4, .45), t, MAV);
  dryingMat(540, 1250, 1.0, pop(t, S.grapes + .05, .45), io(seg(t, T.app - .3, T.app + 1.2))); tag(TX.sun, 540, 1420, pop(t, T.app - .3, .45), true, 36); }
function shVillages(t) { sea(false); if (!CY) return; const M = CY.cy, [cx, cy, s] = camEase([[0, 480, 600, 1.0], [S.villages + .2, 400, 640, 1.7]], t), kl = seg(t, T.tro - .5, T.tro);
  drawMap(M, s, cx, cy, [...['CYN', 'CNM', 'ESB', 'WSB'].map((k) => [k, K.land2, '#b49a6c', 1.5]), ['CYP', K.land, '#8a6a3a', 2], ...['Nicosia', 'Paphos', 'Larnaca', 'Famagusta'].map((p) => ['CYP/' + p, null, 'rgba(138,106,58,.45)', 1.5]),
    ['CYP/Limassol', `rgba(140,42,79,${.1 + .3 * kl})`, K.wine, 2]]);
  [['limassol', 'Limassol', 46], ['nicosia', 'Nicosia', -46]].forEach(([p, n, dy]) => { const [x, y] = mapAt(M, p, s, cx, cy); disc(x, y, 10); tag(n, x, y + dy, 1, false, 30); });
  const [x, y] = mapAt(M, 'troodos', s, cx, cy), k = pop(t, T.tro - .35, .45); if (k > 0) { pin(x, y, k, K.gold); tag('Troodos', x, y - 92, k, true, 34); }
  const kb = pop(t, T.qua - .3, .45); if (kb > 0) { c.save(); c.translate(900, 470); c.scale(Math.min(kb, 1.05), Math.min(kb, 1.05)); disc(0, 0, 70, { bg: K.wine }); txt('14', 0, 22, 66, { serif: true, w: 800, col: K.foam }); c.restore(); }
  tag(TX.villages, 540, 1470, pop(t, T.qua - .2, .45), true, 38); vignette(); }
function shName(t) { bgPaper(t, .1); keep(380, 1420, 1.15, pop(t, S.name + .05, .45)); stamp('Commanderie', 790, 860, pop(t, T.gra - .35, .4), .08, K.wine); tag(TX.name, 540, 470, pop(t, T.kol - .3, .45), true, 36); }
function shHesiod(t) { bgPaper(t, .12); lyre(330, 960, 1.2, pop(t, S.hesiod + .05, .45)); cbunch(780, 900, .55, pop(t, T.ap2 - .5, .45), t, 3, RAI); tag(TX.hesiod, 330, 1290, pop(t, T.esi - .3, .45), true, 40); }
function shOak(t) { bgPaper(t, .12); const kb = pop(t, S.oak + .05, .45); if (kb > 0) { c.save(); c.globalAlpha = Math.min(1, kb); barrelS(320, 1150, .95, 1); barrelS(320, 830, .95, 1); c.restore(); }
  calendarPage(790, 900, .6, pop(t, T.due - .45, .45), '2', 'anni'); tag(TX.oak, 540, 470, pop(t, T.due - .3, .45), true, 38); }
function shAlc(t) { bgPaper(t, .12); glass(300, 1160, 1.0 * Math.min(1.05, pop(t, S.alc + .05, .45)), AMB[0], AMB[1], .45, t); meterH(480, 1000, 480, (15 / 20) * io(seg(t, T.sol - .2, T.p15 + .2)), pop(t, S.alc + .15, .45), K.amberD, [[15 / 20, '15%']]);
  tag(TX.alc, 540, 470, pop(t, T.p15 - .3, .45), true, 40); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); c.save(); c.globalAlpha = .45; keep(790, 1560, .55, 1); c.restore(); glass(400, 1260, .95, AMB[0], AMB[1], .45, t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.grapes - .05, shGrapes, 0, 1], [S.villages - .05, shVillages, 0, 0], [S.name - .05, shName, 0, 1], [S.hesiod - .05, shHesiod, 0, 1], [S.oak - .05, shOak, 0, 1],
  [S.alc - .05, shAlc, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
