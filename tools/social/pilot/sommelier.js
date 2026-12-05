/* Reel "Sommelier: before the wine" (Dec 2026) — uses kit.js, uses art.js. In medieval France the sommelier was the officer in charge of
   the provisions carried by pack animals; the word comes from 'somme', the pack load (the same root as Italian 'soma'); later, at court,
   he was in charge of the lord's provisions, and over time the job narrowed to wine; today the sommelier chooses, keeps and serves wine
   at the right temperature and suggests pairings; some still wear the tastevin, the small silver tasting cup (Wiktionary, "sommelier";
   A Way with Words, "Origin of sommelier"; Merriam-Webster). No people are drawn. */
'use strict';
kitScenes(['hook', 'mules', 'word', 'court', 'wine', 'today', 'tastevin', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-riding-scooter-with-grape-basket.webp']]);
const T = {
  som: wordT(LI('hook'), 'sommelier', .1), vin: wordT(LI('hook'), 'vino', .95),
  med: wordT(LI('mules'), 'medioevo', .1), pro: wordT(LI('mules'), 'provviste', .55), mul: wordT(LI('mules'), 'mulo', .97),
  sme: wordT(LI('word'), 'somme', .3), sma: wordT(LI('word'), 'soma', .45), car: wordT(LI('word'), 'carico', .6),
  cor: wordT(LI('court'), 'corti', .2), pr2: wordT(LI('court'), 'provviste', .75),
  tem: wordT(LI('wine'), 'tempo', .2), vi2: wordT(LI('wine'), 'vino', .97),
  sce: wordT(LI('today'), 'sceglie', .2), con: wordT(LI('today'), 'conserva', .35), ser: wordT(LI('today'), 'serve', .45), abb: wordT(LI('today'), 'abbinamenti', .97),
  tas: wordT(LI('tastevin'), 'tastevin', .45), arg: wordT(LI('tastevin'), 'dargento', .8),
  p2: wordT(LI('pay'), '~', .55),
};
const RED = ['#7a1a3a', '#3a0a1a'];
/* ---------- drawings ---------- */
function mule(x, y, s, k, t, load = 1) {   // a pack mule, facing right, with saddle bags of provisions
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); const st = Math.sin(t * 5) * 6; c.strokeStyle = '#6a5a4a'; c.lineWidth = 22; c.lineCap = 'round';
  [[-110, st], [-70, -st], [90, -st], [130, st]].forEach(([a, b]) => { c.beginPath(); c.moveTo(a, 40); c.lineTo(a + b, 170); c.stroke(); });
  c.fillStyle = '#8a7a6a'; c.beginPath(); c.ellipse(0, 10, 170, 80, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(130, -20); c.quadraticCurveTo(190, -120, 230, -150); c.lineTo(270, -110); c.quadraticCurveTo(220, -60, 170, 30); c.closePath(); c.fill();
  c.beginPath(); c.ellipse(262, -130, 52, 32, .5, 0, 7); c.fill(); c.beginPath(); c.moveTo(222, -168); c.lineTo(214, -232); c.lineTo(240, -170); c.closePath(); c.fill(); c.beginPath(); c.moveTo(246, -170); c.lineTo(254, -236); c.lineTo(266, -164); c.closePath(); c.fill();
  c.fillStyle = '#2a2a2a'; c.beginPath(); c.arc(258, -142, 6, 0, 7); c.fill(); c.strokeStyle = '#6a5a4a'; c.lineWidth = 10; c.beginPath(); c.moveTo(-165, 0); c.quadraticCurveTo(-210, 40, -200, 100); c.stroke();
  if (load > 0) { c.globalAlpha = Math.min(1, load); c.fillStyle = '#b8864a'; rr(-120, -120, 110, 130, 18); c.fill(); rr(10, -120, 110, 130, 18); c.fill(); c.fillStyle = '#8a5a30'; c.fillRect(-130, -80, 260, 14);
    barrelS(-60, -150, .22, 1); c.fillStyle = '#d4a050'; c.beginPath(); c.ellipse(66, -140, 50, 26, 0, 0, 7); c.fill(); c.globalAlpha = 1; } c.restore(); }
function castle(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#d6cbb4'; c.fillRect(-260, -120, 520, 300);
  [[-260, -260, 120], [140, -260, 120], [-70, -320, 140]].forEach(([a, b, w]) => { c.fillRect(a, b, w, 400 + (b + 120)); for (let i = 0; i < 4; i++) c.fillRect(a + i * w / 3.5, b - 30, w / 7, 30); });
  for (let i = 0; i < 8; i++) c.fillRect(-260 + i * 70, -150, 35, 30); c.fillStyle = '#5a3a22'; c.beginPath(); c.moveTo(-50, 180); c.lineTo(-50, 70); c.arc(0, 70, 50, Math.PI, 0); c.lineTo(50, 180); c.closePath(); c.fill();
  c.fillStyle = '#8a7a5a'; [[-200, -200], [200, -200], [0, -250]].forEach(([a, b]) => { rr(a - 14, b, 28, 50, 14); c.fill(); }); c.fillStyle = '#b3262e'; c.beginPath(); c.moveTo(0, -350); c.lineTo(0, -430); c.lineTo(70, -405); c.lineTo(0, -380); c.fill(); c.restore(); }
function pantry(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#8a5a30'; rr(-260, -200, 520, 400, 16); c.fill(); c.fillStyle = '#5a3a1e'; rr(-240, -180, 480, 360, 10); c.fill();
  c.fillStyle = '#8a5a30'; c.fillRect(-240, -10, 480, 16); c.restore(); barrelS(x - 120 * z, y - 70 * z, .32 * z, 1); barrelS(x + 10 * z, y - 70 * z, .32 * z, 1); c.save(); c.translate(x, y); c.scale(z, z);
  c.fillStyle = '#d4a050'; [[150, -80], [-150, 90]].forEach(([a, b]) => { c.beginPath(); c.ellipse(a, b, 60, 34, 0, 0, 7); c.fill(); }); c.fillStyle = '#e8e0c0'; rr(-30, 60, 120, 80, 12); c.fill(); for (let i = 0; i < 3; i++) bottleB(-60 + i * 50 + 160, 100, .32, 1, { glass: '#2c4a32', capsule: '#7a1428' }); c.restore(); }
function rack(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#6b4a2a'; rr(-300, -200, 600, 400, 20); c.fill(); c.fillStyle = '#3a2614'; rr(-284, -184, 568, 368, 14); c.fill();
  for (let r = 0; r < 3; r++) for (let i = 0; i < 4; i++) { const bx = -210 + i * 140, by = -120 + r * 120; c.fillStyle = '#1f3a2a'; c.beginPath(); c.arc(bx, by, 44, 0, 7); c.fill(); c.fillStyle = '#7a1428'; c.beginPath(); c.arc(bx, by, 20, 0, 7); c.fill(); } c.restore(); }
function tastevin(x, y, s, k, t) {   // the silver tasting cup on its chain
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = '#b8bcc4'; c.lineWidth = 8; c.setLineDash([14, 8]); c.beginPath(); c.moveTo(-260, -420); c.quadraticCurveTo(0, -60, 260, -420); c.stroke(); c.setLineDash([]);
  const g = c.createLinearGradient(-160, 0, 160, 0); g.addColorStop(0, '#9aa0a8'); g.addColorStop(.4, '#f2f4f6'); g.addColorStop(1, '#8a9098'); c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, 170, 60, 0, 0, Math.PI); c.lineTo(-170, 0); c.fill();
  c.fillStyle = '#d8dce0'; c.beginPath(); c.ellipse(0, 0, 170, 40, 0, 0, 7); c.fill(); c.fillStyle = RED[0]; c.beginPath(); c.ellipse(0, 4, 130, 26, 0, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.35)'; for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(-90 + i * 36, 8 + (i % 2) * 6, 7, 0, 7); c.fill(); }
  c.strokeStyle = '#b8bcc4'; c.lineWidth = 14; c.beginPath(); c.arc(210, -10, 40, -1.6, 1.6); c.stroke(); c.restore(); }
function iconDisc(x, y, r, k, draw, lab) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); disc(0, 0, r); draw(); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .1); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); mule(500, 1150, 1.25, pop(t, .35, .5), t, 1); qmark(860, 760, 70, pop(t, T.vin - .4, .45)); }
function shMules(t) { hills(t, {}); mule(lerp(380, 560, seg(t, S.mules, CE.mules)), 1300, 1.1, 1, t, 1); tag(TX.middle, 540, 470, pop(t, T.med - .2, .45), true, 46); tag(TX.mule, 540, 580, pop(t, T.mul - .4, .45), false, 40); plateBand(); }
function plateBand() { c.save(); c.globalAlpha = .88; c.fillStyle = '#faf4e4'; rr(70, 1525, 940, 150, 75); c.fill(); c.restore(); }   // keeps captions readable over the hills
function shWord(t) { bgPaper(t, .1); const k = pop(t, T.sme - .3, .45); if (k > 0) { c.save(); c.translate(540, 650); const z = Math.min(k, 1.05); c.scale(z, z); txt('somme', 0, 0, 140, { serif: true, w: 800, col: K.wine }); c.restore(); }
  tag(TX.soma, 540, 820, pop(t, T.sma - .3, .45), true, 46); mule(500, 1240, 1, pop(t, S.word + .05, .45), t, 1); }
function shCourt(t) { bgPaper(t, .1); castle(300, 1080, .9, pop(t, S.court + .05, .45)); pantry(760, 1150, .75, pop(t, T.pr2 - .5, .45), t); tag(TX.court, 300, 560, pop(t, T.cor - .3, .45), true, 44); tag(TX.pantry, 760, 860, pop(t, T.pr2 - .3, .45), false, 40); }
function shWine(t) { bgPaper(t, .1); rack(540, 950, 1.15, pop(t, S.wine + .05, .45)); tag(TX.wine, 540, 1330, pop(t, T.vi2 - .5, .45), true, 50); }
function shToday(t) { bgPaper(t, .1); const L = TX.tasks.split(' · '); [[300, 700, T.sce, () => bottleB(0, 20, .5, 1, { glass: '#2c4a32', capsule: '#7a1428' })], [780, 700, T.con, () => barrelS(0, 0, .5, 1)],
    [300, 1150, T.ser, () => { thermoM(-40, 10, .4, 1, .5, '#d0302a'); glass(50, 60, .45, RED[0], RED[1], .6, t); }], [780, 1150, T.abb, () => { glass(-40, 60, .42, RED[0], RED[1], .6, t); c.fillStyle = '#a0522d'; c.beginPath(); c.ellipse(60, 70, 60, 26, 0, 0, 7); c.fill(); }]]
    .forEach(([x, y, a, d], i) => { const k = pop(t, a - .35, .45); iconDisc(x, y, 160, k, d); tag(L[i], x, y + 195, k, false, 38); }); }
function shTastevin(t) { bgPaper(t, .12); const tk = pop(t, T.tas - .4, .45), ck = pop(t, S.tastevin + .05, .45) * (1 - Math.min(1, tk));
  if (ck > 0) { c.save(); c.globalAlpha = Math.min(1, ck); c.translate(540, 1150); c.scale(1.4, 1.4); c.strokeStyle = '#b8bcc4'; c.lineWidth = 8; c.setLineDash([14, 8]); c.beginPath(); c.moveTo(-260, -420); c.quadraticCurveTo(0, -60, 260, -420); c.stroke(); c.restore(); }   // the chain alone, until the cup arrives
  tastevin(540, 1150, 1.4, tk, t); tag(TX.tastevin, 540, 520, pop(t, T.tas - .2, .45), true, 56); sparkle(560, 1120, seg(t, T.arg - .3, T.arg + .6), 10, 120); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); mule(330, 1260, .7, 1, t, 1); tastevin(780, 1280, .75, 1, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.mules - .05, shMules, 0, 0], [S.word - .05, shWord, 0, 1], [S.court - .05, shCourt, 0, 1], [S.wine - .05, shWine, 0, 1], [S.today - .05, shToday, 0, 1],
  [S.tastevin - .05, shTastevin, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
