/* Reel "Bierzo: Mencía among the mountains" (Dec 2026) — uses kit.js, uses art.js. Bierzo DO, in the north-west of Spain next to Galicia: a basin
   ringed by mountains; Mencía is the main grape (more than two thirds of the grapes), Godello the main white; the Camino de Santiago crosses it,
   and in the Middle Ages monasteries (above all the Cistercians) spread the vineyards; vineyards near Roman Bergidum are mentioned in the works of
   Strabo and Pliny the Elder; slate, quartzite and clay soils; since 2019 the label may name the village, or even the single vineyard (Consejo
   Regulador DO Bierzo press kit, Decanter, Dec 2026). Map from Natural Earth (public domain); everything else is drawn (no emblems, no
   producer names, no portraits). */
'use strict';
kitScenes(['hook', 'mencia', 'godello', 'camino', 'ancient', 'soils', 'classif', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-carrying-small-wine-barrel.webp'], ['map', 'tools/social/pilot/bierzomap.js']]);
let BM = null; KIT.after = () => { BM = mapP(window.BIERZOMAP); };
const T = {
  spa: wordT(LI('hook'), 'spagna', .28), gal: wordT(LI('hook'), 'galizia', .4), con: wordT(LI('hook'), 'conca', .57), mon: wordT(LI('hook'), 'montagne', .78), bie: wordT(LI('hook'), 'bierzo', .91),
  reg: wordT(LI('mencia'), 'regna', .12), men: wordT(LI('mencia'), 'mencía', .35), ter: wordT(LI('mencia'), 'terzi', .7),
  bia: wordT(LI('godello'), 'bianchi', .3), god: wordT(LI('godello'), 'godello', .9),
  cam: wordT(LI('camino'), 'cammino', .18), san: wordT(LI('camino'), 'santiago', .36), mona: wordT(LI('camino'), 'monasteri', .68), vig: wordT(LI('camino'), 'vigne', .95),
  dum: wordT(LI('ancient'), 'duemila', .1), str: wordT(LI('ancient'), 'strabone', .62), pli: wordT(LI('ancient'), 'plinio', .78),
  ard: wordT(LI('soils'), 'ardesia', .35), qua: wordT(LI('soils'), 'quarzite', .6), arg: wordT(LI('soils'), 'argilla', .85),
  y19: wordT(LI('classif'), '2019', .1), eti: wordT(LI('classif'), 'etichetta', .3), vil: wordT(LI('classif'), 'villaggio', .6), sin: wordT(LI('classif'), 'singolo', .85), vgn: wordT(LI('classif'), 'vigneto', .95),
  p2: wordT(LI('pay'), 'montagne', .85),
};
const MEN = ['#6a58a0', '#1c1236'], GOD = ['#eef0b0', '#a8b44c'], RED = ['#7a1c3a', '#2c0614'], WHITE = ['#f4e6a2', '#d8c060'];
const CAMINO = ['sjpp', 'pamplona', 'logrono', 'burgos', 'leon', 'astorga', 'ponferrada', 'villafranca', 'cebreiro', 'sarria', 'santiago'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function pie(x, y, r, v, k, col) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  c.fillStyle = '#efe4c8'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.shadowColor = 'transparent'; if (v > 0) { c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * v); c.closePath(); c.fill(); }
  c.strokeStyle = K.foam; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); c.restore(); }
function peak(x, y, s, k) {   // one small mountain with a snowy top
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 8; c.shadowOffsetY = 3;
  c.fillStyle = '#7d6a5a'; c.beginPath(); c.moveTo(-60, 0); c.lineTo(0, -80); c.lineTo(60, 0); c.closePath(); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = '#665446'; c.beginPath(); c.moveTo(0, -80); c.lineTo(60, 0); c.lineTo(14, 0); c.closePath(); c.fill();
  c.fillStyle = '#fbfaf6'; c.beginPath(); c.moveTo(-18, -56); c.lineTo(0, -80); c.lineTo(18, -56); c.lineTo(6, -60); c.lineTo(0, -52); c.lineTo(-6, -60); c.closePath(); c.fill(); c.restore(); }
function abbey(x, y, s, k) {   // a plain medieval monastery: a long church with a bell turret, a cloister of round arches
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); const wall = '#e4d6b8', roof = '#7a6a5a', ink = '#8a7a5e'; c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 20; c.shadowOffsetY = 8;
  c.fillStyle = wall; c.fillRect(-300, -170, 420, 170); c.shadowColor = 'transparent'; c.fillStyle = roof; c.beginPath(); c.moveTo(-316, -166); c.lineTo(-90, -260); c.lineTo(136, -166); c.closePath(); c.fill(); c.fillStyle = wall; c.fillRect(-120, -330, 50, 90); c.fillStyle = roof; c.beginPath(); c.moveTo(-130, -326); c.lineTo(-95, -390); c.lineTo(-60, -326); c.closePath(); c.fill();
  c.fillStyle = ink; for (let i = 0; i < 5; i++) { rr(-270 + i * 80, -130, 26, 60, 13); c.fill(); } c.fillStyle = wall; c.fillRect(120, -110, 220, 110); c.fillStyle = ink; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(136 + i * 52, 0); c.lineTo(136 + i * 52, -50); c.arc(156 + i * 52, -50, 20, Math.PI, 0); c.lineTo(176 + i * 52, 0); c.closePath(); c.fill(); } c.restore(); }
function soilBox(x, y, k, kind, label) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 18; c.shadowOffsetY = 6;
  const cols = { ardesia: '#4c5262', quarzite: '#e9ddd2', argilla: '#a8573f' }; c.fillStyle = cols[kind]; rr(-150, -115, 300, 230, 24); c.fill(); c.shadowColor = 'transparent'; c.save(); rr(-150, -115, 300, 230, 24); c.clip();
  if (kind === 'ardesia') { for (let i = -8; i < 10; i++) { c.fillStyle = i % 2 ? 'rgba(120,130,150,.35)' : 'rgba(20,24,34,.35)'; c.beginPath(); c.moveTo(-170, i * 26); c.lineTo(170, i * 26 - 40); c.lineTo(170, i * 26 - 28); c.lineTo(-170, i * 26 + 12); c.closePath(); c.fill(); }
    c.fillStyle = 'rgba(220,230,245,.25)'; c.beginPath(); c.moveTo(-150, -40); c.lineTo(60, -110); c.lineTo(110, -110); c.lineTo(-150, -10); c.closePath(); c.fill(); }
  if (kind === 'quarzite') { for (let i = 0; i < 16; i++) { const px = -150 + rnd(i + 41) * 300, py = -110 + rnd(i + 43) * 220, r = 18 + rnd(i + 45) * 22; c.fillStyle = i % 3 ? '#f8f4ee' : '#d9c4b8'; c.beginPath(); for (let j = 0; j < 5; j++) { const an = j / 5 * 6.28 + rnd(i * 5 + j); c.lineTo(px + Math.cos(an) * r, py + Math.sin(an) * r * .8); } c.closePath(); c.fill(); }
    c.strokeStyle = 'rgba(120,100,90,.35)'; c.lineWidth = 3; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(-150 + rnd(i + 61) * 300, -115); c.lineTo(-150 + rnd(i + 67) * 300, 115); c.stroke(); } }
  if (kind === 'argilla') { c.strokeStyle = 'rgba(70,24,14,.45)'; c.lineWidth = 4; for (let i = 0; i < 9; i++) { let px = -150 + rnd(i + 31) * 300, py = -110 + rnd(i + 37) * 220; c.beginPath(); c.moveTo(px, py); for (let j = 0; j < 4; j++) { px += (rnd(i * 4 + j) - .5) * 90; py += (rnd(i * 4 + j + 9) - .5) * 90; c.lineTo(px, py); } c.stroke(); } }
  c.restore(); c.restore(); tag(label, x, y + 156, k, true, 34); }
function slateBank(x, y, k) {   // a bank of tilted slate layers with a vine on top
  if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 18; c.shadowOffsetY = 6;
  c.fillStyle = '#5a6070'; rr(-300, -20, 600, 150, 22); c.fill(); c.shadowColor = 'transparent'; c.save(); rr(-300, -20, 600, 150, 22); c.clip();
  for (let i = -12; i < 14; i++) { c.fillStyle = i % 2 ? 'rgba(150,160,180,.35)' : 'rgba(25,28,40,.35)'; c.beginPath(); c.moveTo(i * 40, -30); c.lineTo(i * 40 + 70, 140); c.lineTo(i * 40 + 88, 140); c.lineTo(i * 40 + 18, -30); c.closePath(); c.fill(); }
  c.fillStyle = '#7a5a3a'; c.fillRect(-300, -20, 600, 26); c.restore();
  c.strokeStyle = '#5a3e26'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -20); c.quadraticCurveTo(-8, -70, 0, -120); c.stroke(); c.restore();
  vineLeaf(x - 46, y - 136 * Math.min(k, 1), .32 * Math.min(k, 1), 0, -1); vineLeaf(x + 44, y - 150 * Math.min(k, 1), .32 * Math.min(k, 1), 0, 1); }
function houses(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  [[-34, 0, 40, 34], [10, -6, 46, 44], [52, 2, 36, 30]].forEach(([a, b, w, h]) => { c.fillStyle = '#efe2c6'; c.fillRect(a - w / 2, b - h, w, h); c.fillStyle = '#7a4a34'; c.beginPath(); c.moveTo(a - w / 2 - 4, b - h + 2); c.lineTo(a, b - h - 24); c.lineTo(a + w / 2 + 4, b - h + 2); c.closePath(); c.fill(); }); c.restore(); }
function plot(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#9db06a'; rr(-50, -36, 100, 72, 10); c.fill();
  c.strokeStyle = 'rgba(52,84,30,.8)'; c.lineWidth = 5; c.setLineDash([2, 8]); for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(-40, i * 13); c.lineTo(40, i * 13); c.stroke(); } c.setLineDash([]); c.restore(); }
function basin(t, dark) {   // a valley ringed by mountains, vines on the valley floor
  const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, dark ? '#0d1322' : '#c7d6de'); g.addColorStop(1, dark ? '#242a40' : '#efe3c6'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = dark ? '#1a2034' : '#9aa4b4'; c.beginPath(); c.moveTo(-20, 900); [[120, 640], [260, 720], [400, 600], [540, 690], [680, 580], [820, 700], [960, 620], [1100, 760]].forEach(([a, b]) => c.lineTo(a, b)); c.lineTo(1100, 1000); c.lineTo(-20, 1000); c.closePath(); c.fill();
  c.fillStyle = dark ? '#151a28' : '#7c8696'; c.beginPath(); c.moveTo(-20, 1200); c.lineTo(-20, 760); c.lineTo(160, 860); c.lineTo(320, 1040); c.lineTo(420, 1200); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(1100, 1200); c.lineTo(1100, 800); c.lineTo(920, 880); c.lineTo(760, 1050); c.lineTo(660, 1200); c.closePath(); c.fill();
  c.fillStyle = dark ? '#121a14' : '#9cb06a'; c.beginPath(); c.moveTo(-20, H); c.lineTo(-20, 1230); c.bezierCurveTo(300, 1100, 780, 1100, 1100, 1230); c.lineTo(1100, H); c.closePath(); c.fill();
  c.save(); c.clip(); c.strokeStyle = dark ? 'rgba(0,0,0,.45)' : 'rgba(52,84,30,.75)'; c.lineWidth = 8; c.lineCap = 'round'; c.setLineDash([3, 15]); for (let i = -12; i <= 12; i++) { c.beginPath(); c.moveTo(540 + i * 24, 1130); c.lineTo(540 + i * 120, H + 40); c.stroke(); } c.setLineDash([]); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!BM) return; const M = BM.es, [cx, cy, s] = camEase([[0, 420, 600, 1.0], [T.gal - .3, 215, 380, 3.4]], t), kg = io(seg(t, T.gal - .3, T.gal + .4));
  const gal = `rgba(150,170,110,${.12 + .3 * kg})`; drawMap(M, s, cx, cy, [['FRA', K.land2, '#8a6a3a', 2], ['PRT', K.land2, '#8a6a3a', 2], ['ESP', K.land, '#8a6a3a', 2.5],
    ['ESP/La Coruña', gal, 'rgba(122,83,32,.4)', 1.5], ['ESP/Lugo', gal, 'rgba(122,83,32,.4)', 1.5], ['ESP/Orense', gal, 'rgba(122,83,32,.4)', 1.5], ['ESP/Pontevedra', gal, 'rgba(122,83,32,.4)', 1.5]]);
  let [x, y] = mapAt(M, 'madrid', s, cx, cy); tag('Spagna', x, y - 60, pop(t, T.spa - .2, .45) * (1 - io(seg(t, T.gal - .3, T.gal))), true, 40);
  [x, y] = atMap(118, 384, s, cx, cy); tag('Galizia', x, y, pop(t, T.gal - .2, .45), false, 38);
  [x, y] = mapAt(M, 'ponferrada', s, cx, cy); const kc = io(seg(t, T.con - .3, T.con + .3)); if (kc > 0) { c.save(); c.globalAlpha = .55 * kc; c.fillStyle = '#9cb06a'; c.beginPath(); c.ellipse(x, y - 10, 120 * kc, 85 * kc, 0, 0, 7); c.fill(); c.restore(); }
  for (let i = 0; i < 10; i++) { const an = -Math.PI / 2 + i / 10 * Math.PI * 2; peak(x + Math.cos(an) * 175, y - 10 + Math.sin(an) * 130 + 30, .62, pop(t, T.mon - .6 + i * .06, .35)); }
  pin(x, y, pop(t, T.bie - .45, .45)); tag('Bierzo', x, y + 70, pop(t, T.bie - .35, .45), true, 40);
  vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); }
function shMencia(t) { bgPaper(t, .12); crown(540, 400, .55, pop(t, S.mencia + .05, .45), t); grapes(540, 700, 1.2 * Math.min(1.05, pop(t, S.mencia + .15, .45)), MEN, .03, 2);
  tag('Mencía', 540, 950, pop(t, T.men - .3, .45), true, 46); pie(380, 1200, 130, .7 * io(seg(t, T.men, T.ter)), pop(t, T.men - .1, .45), '#4a3a7a'); tag('più di due terzi', 750, 1200, pop(t, T.ter - .2, .45), false, 34); }
function shGodello(t) { bgPaper(t, .12); grapes(400, 700, 1.15 * Math.min(1.05, pop(t, S.godello + .05, .45)), GOD, -.03, 4); tag('Godello', 400, 960, pop(t, T.god - .3, .45), true, 46);
  const kg = pop(t, T.bia - .2, .45); if (kg > 0) { c.save(); c.translate(790, 780); const z = Math.min(kg, 1.05); c.scale(z, z); glass(0, 0, .75, WHITE[0], WHITE[1], .5, t); c.restore(); }
  tag('bianchi', 790, 1060, pop(t, T.bia, .45), false, 32); medal(400, 1210, .7, pop(t, T.god - .1, .45), '1'); }
function shCamino(t) { sea(false); if (!BM) return; const M = BM.es, cx = 357, cy = 460, s = 1.6; drawMap(M, s, cx, cy, [['FRA', K.land2, '#8a6a3a', 2], ['PRT', K.land2, '#8a6a3a', 2], ['ESP', K.land, '#8a6a3a', 2.5]]);
  const kr = io(seg(t, T.cam - .6, T.san + .3)); c.save(); cam(cx, cy, s); goldRoute(CAMINO.map((n) => M.pt[n]), kr, s, 10); c.restore();
  let [x, y] = mapAt(M, 'santiago', s, cx, cy); pin(x, y, pop(t, T.san - .3, .45), K.bronze); tag('Santiago', x + 60, y - 100, pop(t, T.san - .2, .45), false, 30);
  [x, y] = atMap(420, 300, s, cx, cy); tag('Cammino di Santiago', x, y, pop(t, T.cam - .2, .45), true, 36);
  [x, y] = mapAt(M, 'ponferrada', s, cx, cy); pin(x, y, 1); tag('Bierzo', x + 20, y - 100, 1, true, 34);
  abbey(x - 40, y + 190, .2, pop(t, T.mona - .4, .45)); abbey(x + 130, y + 230, .2, pop(t, T.mona - .25, .45)); tag('monasteri medievali', x + 60, y + 300, pop(t, T.mona - .1, .45), false, 32);
  for (let i = 0; i < 6; i++) { const kv = pop(t, T.vig - .45 + i * .06, .35); if (kv > 0) vineLeaf(x - 120 + i * 60 + (i % 2) * 12, y + 70 + (i % 2) * 40, .22 * Math.min(kv, 1.05), 0, i - 2.5); }
  vignette(); tag(TX.camino, 540, 1460, pop(t, T.vig, .45), true, 30); }
function shAncient(t) { bgPaper(t, .12); const kh = pop(t, S.ancient + .05, .45); if (kh > 0) { c.save(); c.translate(540, 520); const z = Math.min(kh, 1.05); c.scale(z, z); hourglass(0, 0, .7, io(seg(t, S.ancient + .2, T.pli))); c.restore(); }
  tag('2.000 anni fa', 540, 360, pop(t, S.ancient + .12, .45), true, 42); scrollTale(540, 780, .8, pop(t, T.str - .35, .45), 'Strabone'); scrollTale(540, 1150, .8, pop(t, T.pli - .35, .45), 'Plinio il Vecchio'); }
function shSoils(t) { bgPaper(t, .12); slateBank(540, 400, pop(t, S.soils + .05, .45));
  soilBox(290, 770, pop(t, T.ard - .3, .45), 'ardesia', 'ardesia'); soilBox(790, 770, pop(t, T.qua - .3, .45), 'quarzite', 'quarzite'); soilBox(540, 1140, pop(t, T.arg - .3, .45), 'argilla', 'argilla'); }
function shClassif(t) { bgPaper(t, .12); calendarPage(540, 380, .5, pop(t, S.classif + .05, .45), '2019', ''); bottleB(230, 930, 1.2, pop(t, S.classif + .2, .45), { glass: '#2a1418', capsule: '#7a1428' });
  const kc = pop(t, T.eti - .3, .45); if (kc > 0) { c.save(); c.translate(660, 900); const z = Math.min(kc, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8; c.fillStyle = '#fbf3df'; rr(-230, -180, 460, 360, 22); c.fill(); c.shadowColor = 'transparent';
    c.strokeStyle = K.gold; c.lineWidth = 4; rr(-214, -164, 428, 328, 16); c.stroke(); txt('Bierzo', 0, -100, 64, { serif: true, w: 800, col: K.wine }); c.restore(); }
  tag('in etichetta', 660, 680, pop(t, T.eti - .2, .45), true, 32);
  const kv = pop(t, T.vil - .3, .45); if (kv > 0) { houses(520, 925, .8, kv); c.save(); c.globalAlpha = Math.min(1, kv); txt('villaggio', 690, 905, 44, { w: 800, col: K.ink }); c.restore(); }
  const ks = pop(t, T.sin - .3, .45); if (ks > 0) { plot(510, 1005, .8, ks); c.save(); c.globalAlpha = Math.min(1, ks); txt('singolo vigneto', 710, 1005, 40, { w: 800, col: K.ink }); c.restore(); }
  tag(TX.classif, 540, 1460, pop(t, T.vgn, .45), true, 28); }
function shPay(t) { basin(t, true); for (let i = 0; i < 26; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 70) * W, 120 + rnd(i + 90) * 420, 2.5, 0, 7); c.fill(); }
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(820, 1250, .8, RED[0], RED[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.mencia - .05, shMencia, 0, 1], [S.godello - .05, shGodello, 0, 1], [S.camino - .05, shCamino, 0, 0], [S.ancient - .05, shAncient, 0, 1], [S.soils - .05, shSoils, 0, 1],
  [S.classif - .05, shClassif, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
