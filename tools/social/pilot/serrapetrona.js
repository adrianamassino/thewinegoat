/* Reel "Vernaccia di Serrapetrona: the red sparkling wine that ferments three times" (Dec 2026) — uses kit.js, uses art.js. Marche,
   Serrapetrona and parts of two nearby comuni, province of Macerata: Vernaccia Nera at least 85%; a first fermentation from fresh grapes
   picked in autumn; at least 40% of the grapes dried until January, then added to the wine for a second fermentation; a third in an
   autoclave for the bubbles; dry or sweet; DOCG since 2004 (production rules via Wine with Seth and research notes, Dec 2026). Map from
   Natural Earth (public domain); everything else is drawn (no emblems, no producer names). */
'use strict';
kitScenes(['hook', 'where', 'grape', 'f1', 'f2', 'f3', 'styles', 'docg', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-raising-golden-trophy-on-rock.webp'], ['map', 'tools/social/pilot/serrapetronamap.js']]);
let SR = null; KIT.after = () => { SR = mapP(window.SERRAPETRONAMAP); };
const T = {
  mar: wordT(LI('hook'), 'marche', .1), spu: wordT(LI('hook'), 'spumante', .3), tre: wordT(LI('hook'), 'tre', .6), ver: wordT(LI('hook'), 'vernaccia', .85),
  ser: wordT(LI('where'), 'serrapetrona', .2), due: wordT(LI('where'), 'due', .5), mac: wordT(LI('where'), 'macerata', .95),
  vn: wordT(LI('grape'), 'vernaccia', .4), p85: wordT(LI('grape'), 'l85', .9),
  pr: wordT(LI('f1'), 'prima', .1), fr: wordT(LI('f1'), 'fresca', .55), au: wordT(LI('f1'), 'autunno', .95),
  p40: wordT(LI('f2'), '40', .1), app: wordT(LI('f2'), 'appassisce', .35), gen: wordT(LI('f2'), 'gennaio', .5), agg: wordT(LI('f2'), 'aggiunge', .7), sec: wordT(LI('f2'), 'seconda', .9),
  te: wordT(LI('f3'), 'terza', .1), aut: wordT(LI('f3'), 'autoclave', .45), bol: wordT(LI('f3'), 'bollicine', .95),
  sc: wordT(LI('styles'), 'secca', .55), dl: wordT(LI('styles'), 'dolce', .9),
  y04: wordT(LI('docg'), '2004', .8),
  p2: wordT(LI('pay'), 'volte', .9),
};
const VN = ['#6a3a6a', '#24081e'], RED = '#b8344a';
/* ---------- drawings ---------- */
function steps(t, cur, ks, y = 480) {   // the three fermentations as a row of numbered discs, the current one large
  for (let i = 0; i < 3; i++) { const k = ks[i]; if (k <= 0) continue; const x = 240 + i * 300, r = i === cur ? 86 : 62; c.save(); c.globalAlpha = Math.min(1, k) * (i === cur ? 1 : .55);
    if (i < 2) { c.strokeStyle = K.bronze; c.lineWidth = 6; c.setLineDash([12, 10]); c.beginPath(); c.moveTo(x + 70, y); c.lineTo(x + 230, y); c.stroke(); c.setLineDash([]); }
    disc(x, y, r, { bg: i === cur ? K.wine : 'rgba(251,246,232,.97)', ring: K.goldL }); txt(String(i + 1), x, y + 4, i === cur ? 80 : 56, { serif: true, w: 800, col: i === cur ? K.foam : K.wine }); c.restore(); } }
function tankR(x, y, s, k, t, bub, fill) { if (k <= 0) return; tankS(x, y, s, k, t, { fill: fill || '#8a2038', level: 120, bubbles: bub }); }
function raisins(x, y, s, k, dry) {   // a bunch on a drying rack, shrinking and darkening as it dries (dry 0..1)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(1.05, k); c.scale(z, z); c.strokeStyle = '#8a6a44'; c.lineWidth = 10; c.beginPath(); c.moveTo(-200, 160); c.lineTo(200, 160); c.stroke();
  for (let i = -3; i <= 3; i++) { c.lineWidth = 4; c.beginPath(); c.moveTo(i * 60, 160); c.lineTo(i * 60, 200); c.stroke(); }
  const col = [`rgb(${Math.round(lerp(106, 70, dry))},${Math.round(lerp(58, 30, dry))},${Math.round(lerp(106, 40, dry))})`, '#1a0610']; grapes(0, 0, 1 - .25 * dry, col, 0, 4);
  if (dry > .2) { c.strokeStyle = `rgba(30,10,20,${.5 * dry})`; c.lineWidth = 3; for (let i = 0; i < 14; i++) { const px = -60 + rnd(i) * 120, py = -60 + rnd(i + 3) * 160; c.beginPath(); c.arc(px, py, 8, 0, 3); c.stroke(); } } c.restore(); }
function autoclave(x, y, s, k, t, p) {   // a closed steel tank with a pressure gauge (p 0..1) and bubbles rising inside the window
  if (k <= 0) return; tankS(x, y, s, k, t, { fill: '#a02a44', level: 110, bubbles: true }); c.save(); c.translate(x + 120 * s, y - 230 * s); const z = s * Math.min(1.05, k); c.scale(z, z);
  c.fillStyle = '#f6f8fa'; c.strokeStyle = '#5a646e'; c.lineWidth = 8; c.beginPath(); c.arc(0, 0, 58, 0, 7); c.fill(); c.stroke(); c.strokeStyle = '#b3262e'; c.lineWidth = 7; c.lineCap = 'round';
  const a = -Math.PI * .75 + p * Math.PI * 1.5; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 44, Math.sin(a) * 44); c.stroke(); c.restore(); }
function redFlute(x, y, s, k, t) { flute(x, y, s, k, t, RED); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .16); redFlute(540, 1180, 1.6, pop(t, T.spu - .4, .45), t); steps(t, -1, [0, 1, 2].map((i) => pop(t, T.tre - .2 + i * .2, .4)), 600);
  grapes(220, 1160, .6 * Math.min(1.05, pop(t, .3, .45)), VN, -.1, 2); grapes(860, 1180, .55 * Math.min(1.05, pop(t, .45, .45)), VN, .1, 5); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 80); }
function shWhere(t) { sea(false); if (!SR) return; const M = SR.sp, [cx, cy, s] = camEase([[0, 520, 500, .85], [T.ser, 470, 520, 1.5]], t), kp = io(seg(t, T.mac - .5, T.mac + .2));
  drawMap(M, s, cx, cy, [['ITA', K.land2, '#8a6a3a', 2], ['ITA:Umbria', K.land2, '#8a6a3a', 2], ['ITA:Marche', K.land, '#8a6a3a', 2.5], ['ITA/Macerata', `rgba(184,134,43,${.12 + .3 * kp})`, `rgba(122,83,32,${.3 + .6 * kp})`, 3]]);
  let [x, y] = mapAt(M, 'macerata', s, cx, cy); disc(x, y, 11); tag('Macerata', x + 40, y - 50, pop(t, T.mac - .3, .45), false, 32);
  [x, y] = mapAt(M, 'serrapetrona', s, cx, cy); pin(x, y, pop(t, S.where + .05, .45)); tag('Serrapetrona', x - 60, y + 60, pop(t, T.ser - .2, .45), true, 34);
  [x, y] = atMap(720, 620, s, cx, cy); tag('Marche', Math.min(x, 900), y, pop(t, S.where + .2, .45), false, 32); vignette(); }
function shGrape(t) { bgPaper(t, .1); grapes(540, 760, .95 * Math.min(1.05, pop(t, S.grape + .05, .45)), VN, Math.sin(t) * .03, 3); tag('Vernaccia Nera', 540, 1060, pop(t, T.vn - .2, .45), true, 44);
  meterH(140, 1230, 800, .85 * io(seg(t, S.grape + .2, T.p85 + .4)), pop(t, S.grape + .1, .45), K.wineL, [[.85, '85%']]); }
function shF1(t) { bgPaper(t, .12); steps(t, 0, [1, 1, 1].map((v, i) => pop(t, S.f1 + .05 + i * .1, .4))); grapes(300, 960, .75 * Math.min(1.05, pop(t, T.fr - .4, .45)), VN, 0, 1);
  tankR(760, 1000, .8, pop(t, S.f1 + .2, .45), t, true); tag('uva fresca · autunno', 300, 1300, pop(t, T.au - .4, .45), true, 32); }
function shF2(t) { bgPaper(t, .12); steps(t, 1, [1, 1, 1]); raisins(300, 900, .75, pop(t, S.f2 + .05, .45), io(seg(t, T.app - .2, T.gen + .4))); calendarPage(300, 1240, .32, pop(t, T.gen - .4, .45), 'gennaio', '');
  const ka = io(seg(t, T.agg - .3, T.agg + .5)); if (ka > 0) arrowLine(430, 900, 600, 960, ka); tankR(760, 1000, .8, pop(t, S.f2 + .1, .45), t, t > T.agg);
  const k4 = pop(t, T.p40 - .2, .45); if (k4 > 0) { c.save(); c.globalAlpha = Math.min(1, k4); disc(150, 640, 90); txt('40%', 150, 646, 52, { serif: true, w: 800, col: K.wine }); c.restore(); }
  tag(TX.f2, 540, 1440, pop(t, T.sec - .3, .45), true, 30); }
function shF3(t) { bgPaper(t, .12); steps(t, 2, [1, 1, 1]); autoclave(340, 1000, .85, pop(t, S.f3 + .05, .45), t, io(seg(t, T.aut - .3, T.bol))); tag('autoclave', 340, 1340, pop(t, T.aut - .2, .45), true, 34);
  redFlute(800, 1030, 1.2, pop(t, T.bol - .5, .45), t); tag('bollicine', 800, 1340, pop(t, T.bol - .3, .45), true, 34); }
function shStyles(t) { bgPaper(t, .1); redFlute(330, 1000, 1.25, pop(t, S.styles + .05, .45), t); tag('secca', 330, 1330, pop(t, T.sc - .3, .45), true, 38);
  redFlute(760, 1000, 1.25, pop(t, S.styles + .2, .45), t); c.save(); c.globalAlpha = Math.min(1, pop(t, T.dl - .3, .45)); cubes(890, 1180, .7, 3); c.restore(); tag('dolce', 760, 1330, pop(t, T.dl - .3, .45), true, 38); }
function shDocg(t) { bgPaper(t, .12); bottleB(340, 1000, 1.45, pop(t, S.docg + .05, .45), { glass: '#2a0f1e', label: '#f2e6c8', capsule: RED });
  const kb = pop(t, S.docg + .05, .45); if (kb > 0) { c.save(); c.translate(340, 1000); const z = 1.45 * Math.min(kb, 1.05); c.scale(z, z); txt('Vernaccia', 0, 40, 21, { serif: true, w: 800, col: K.ink }); txt('Serrapetrona', 0, 72, 16, { serif: true, w: 800, col: K.ink }); c.restore(); }
  calendarPage(780, 760, .6, pop(t, T.y04 - .5, .45), '2004', ''); stamp('DOCG', 780, 1160, pop(t, T.y04 - .2, .4), -.1); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); redFlute(540, 1240, 1.0, 1, t);
  for (let i = 0; i < 3; i++) { c.save(); c.globalAlpha = .9; disc(300 + i * 240, 900, 40, { bg: K.wine, ring: K.goldL }); txt(String(i + 1), 300 + i * 240, 904, 40, { serif: true, w: 800, col: K.foam }); c.restore(); }
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
function meterH(x, y, w, v, k, col, ticks) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x, y - 34, w, 68, 34); c.fill(); c.fillStyle = col; rr(x, y - 34, Math.max(68, w * v), 68, 34); c.fill();
  if (ticks) ticks.forEach(([u, s]) => { c.fillStyle = K.bronze; c.fillRect(x + w * u - 2, y + 38, 4, 16); txt(s, x + w * u, y + 78, 30, { w: 800, col: K.bronze }); }); c.restore(); }
SH = [[0, shHook, 0, 1], [S.where - .05, shWhere, 0, 0], [S.grape - .05, shGrape, 0, 1], [S.f1 - .05, shF1, 0, 1], [S.f2 - .05, shF2, 0, 1], [S.f3 - .05, shF3, 0, 1],
  [S.styles - .05, shStyles, 0, 1], [S.docg - .05, shDocg, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
