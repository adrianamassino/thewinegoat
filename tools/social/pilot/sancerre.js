/* Reel "Sancerre: the village of three soils" (Dec 2026) — uses kit.js, uses art.js. Sancerre, a hilltop village in the Central Loire, on
   the left bank: white from Sauvignon Blanc, reds and rosés from Pinot Noir; three soils: terres blanches (marls) and caillottes
   (limestone), about 40% each, silex (flinty clay) about 20%; AOC 1936 for the white, 1959 for reds and rosés (Wine with Seth, Loire Valley
   Wine Bureau figures, Dec 2026). Map from Natural Earth (public domain); everything else is drawn (no emblems, no producer names). */
'use strict';
kitScenes(['hook', 'where', 'grape', 'red', 'soils', 'share', 'aoc', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-peering-over-open-wine-book.webp'], ['map', 'tools/social/pilot/sancerremap.js']]);
let SN = null; KIT.after = () => { SN = mapP(window.SANCERREMAP); };
const T = {
  loi: wordT(LI('hook'), 'loira', .05), bor: wordT(LI('hook'), 'borgo', .2), col: wordT(LI('hook'), 'collina', .4), bia: wordT(LI('hook'), 'bianco', .75), san: wordT(LI('hook'), 'sancerre', .95),
  cen: wordT(LI('where'), 'centrale', .35), riv: wordT(LI('where'), 'riva', .6), fiu: wordT(LI('where'), 'fiume', .95),
  sau: wordT(LI('grape'), 'sauvignon', .7),
  ros: wordT(LI('red'), 'rossi', .4), rsa: wordT(LI('red'), 'rosati', .6), pin: wordT(LI('red'), 'pinot', .85),
  tre: wordT(LI('soils'), 'tre', .35), ter: wordT(LI('soils'), 'terres', .6), cai: wordT(LI('soils'), 'caillottes', .8), sil: wordT(LI('soils'), 'silex', .95),
  p40: wordT(LI('share'), '40', .45), sl2: wordT(LI('share'), 'silex', .75), p20: wordT(LI('share'), '20', .95),
  y36: wordT(LI('aoc'), '1936', .35), y59: wordT(LI('aoc'), '1959', .95),
  p2: wordT(LI('pay'), 'suoli', .9),
};
const SAU = ['#d8e48a', '#98a838'], PN = ['#6a4a7a', '#28142e'], WHITE = ['#f0ecb0', '#d8d07a'], RED = ['#b83a4a', '#681424'], ROSE = ['#f4a8a0', '#e07a78'];
/* ---------- drawings ---------- */
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
function hilltop(t, dark) {   // a village on top of a steep hill, vines on the slopes, the river below
  const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, dark ? '#141a2a' : '#d4e2ec'); g.addColorStop(1, dark ? '#2a2a3a' : '#f2ead6'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.save(); c.translate(0, 150);
  const hill = new Path2D('M-20,1300 Q200,1200 330,860 Q420,640 540,630 Q660,640 750,860 Q880,1200 1100,1300 L1100,1920 L-20,1920 Z'); c.fillStyle = dark ? '#222838' : '#a8b880'; c.fill(hill);
  c.save(); c.clip(hill); c.strokeStyle = dark ? 'rgba(150,170,110,.3)' : '#5d7d38'; c.lineWidth = 10; c.lineCap = 'round'; c.setLineDash([2, 22]); for (let i = 0; i < 12; i++) { const y = 760 + i * 52; c.beginPath(); c.moveTo(-20, y); c.lineTo(W + 20, y + 4); c.stroke(); } c.restore();
  c.fillStyle = dark ? '#2e2e3a' : '#e2d2b4'; [[440, 650, 70, 60], [505, 630, 70, 80], [575, 650, 70, 60]].forEach(([x, y, w, h]) => c.fillRect(x, y - h, w, h)); c.fillRect(520, 470, 40, 180);
  c.fillStyle = dark ? '#3a3a48' : '#6a6a7a'; c.beginPath(); c.moveTo(512, 472); c.lineTo(540, 420); c.lineTo(568, 472); c.closePath(); c.fill();
  c.fillStyle = dark ? '#3a3a48' : '#b86a3a'; [[440, 590, 70], [505, 550, 70], [575, 590, 70]].forEach(([x, y, w]) => { c.beginPath(); c.moveTo(x - 6, y); c.lineTo(x + w / 2, y - 24); c.lineTo(x + w + 6, y); c.closePath(); c.fill(); });
  c.fillStyle = dark ? '#161a26' : '#8ab0c0'; c.fillRect(-20, 1300, W + 40, H - 1300); c.strokeStyle = dark ? 'rgba(255,255,255,.06)' : 'rgba(255,255,255,.5)'; c.lineWidth = 4;
  for (let i = 0; i < 6; i++) { const y = 1340 + i * 90, d = (t * 26 + i * 50) % 140; c.beginPath(); for (let x = -140 + d; x < W; x += 140) { c.moveTo(x, y); c.quadraticCurveTo(x + 30, y - 8, x + 60, y); } c.stroke(); } c.restore(); }
function soilBlock(x, y, w, h, k, kind) {   // a block of soil: 0 terres blanches (white marl), 1 caillottes (stony limestone), 2 silex (flint in clay)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 20; c.shadowOffsetY = 8;
  c.fillStyle = ['#ece4d2', '#d8c8a0', '#a8704a'][kind]; rr(-w / 2, -h / 2, w, h, 18); c.fill(); c.shadowColor = 'transparent'; c.save(); rr(-w / 2, -h / 2, w, h, 18); c.clip();
  for (let i = 0; i < 40; i++) { const px = -w / 2 + rnd(i + kind * 50) * w, py = -h / 2 + rnd(i + 7 + kind * 50) * h;
    if (kind === 0) { c.fillStyle = 'rgba(160,140,110,.35)'; c.beginPath(); c.arc(px, py, 3 + rnd(i) * 4, 0, 7); c.fill(); }
    else if (kind === 1) { c.fillStyle = i % 2 ? '#f4ead2' : '#c0ac80'; c.beginPath(); c.ellipse(px, py, 10 + rnd(i) * 12, 7 + rnd(i + 2) * 8, rnd(i + 4) * 3, 0, 7); c.fill(); }
    else if (i < 14) { c.fillStyle = '#3a3a44'; c.beginPath(); c.ellipse(px, py, 14 + rnd(i) * 14, 9 + rnd(i + 2) * 9, rnd(i + 4) * 3, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.arc(px - 5, py - 4, 4, 0, 7); c.fill(); } }
  c.restore(); c.restore(); }
function popGlass(x, y, s, k, cols, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); glass(0, 0, s, cols[0], cols[1], .5, t); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { hilltop(t, false); tag('Loira', 820, 1530, pop(t, T.loi - .1, .45), true, 34); title2(TX.a1, TX.a2, 330, pop(t, .15, .5), false, 96); }
function shWhere(t) { sea(false); if (!SN) return; const M = SN.sc2, [cx, cy, s] = camEase([[0, 500, 420, .9], [T.cen - .3, 640, 440, 1.25]], t), kp = io(seg(t, T.riv - .4, T.riv + .3));
  drawMap(M, s, cx, cy, [['FRA', K.land2, '#8a6a3a', 2], ['FRA/Loiret', K.land, 'rgba(138,106,58,.6)', 2], ['FRA/Loir-et-Cher', K.land, 'rgba(138,106,58,.6)', 2], ['FRA/Nièvre', K.land, 'rgba(138,106,58,.6)', 2],
    ['FRA/Cher', `rgba(184,134,43,${.1 + .3 * kp})`, `rgba(122,83,32,${.3 + .5 * kp})`, 3]]);
  c.save(); cam(cx, cy, s); riverLine(M.riv.Loire || [], 1, s, 9); c.restore();
  let [x, y] = mapAt(M, 'orleans', s, cx, cy); disc(x, y, 9); tag('Orléans', x, y - 54, pop(t, S.where + .1, .45), false, 28); [x, y] = mapAt(M, 'tours', s, cx, cy); disc(x, y, 9); tag('Tours', x + 20, y - 54, pop(t, S.where + .2, .45), false, 28);
  [x, y] = mapAt(M, 'sancerre', s, cx, cy); pin(x, y, pop(t, T.cen - .2, .45)); tag('Sancerre', x - 140, y - 70, pop(t, T.cen, .45), true, 36); tag(TX.where, 540, 1470, pop(t, T.fiu - .2, .45), true, 30); vignette(); }
function shGrape(t) { bgPaper(t, .12); grapes(360, 820, 1.2 * Math.min(1.05, pop(t, S.grape + .05, .45)), SAU, .04, 2); popGlass(780, 880, .9, pop(t, S.grape + .25, .45), WHITE, t);
  tag('Sauvignon Blanc', 360, 1080, pop(t, T.sau - .4, .45), true, 40); tag(TX.grape, 540, 1450, pop(t, T.sau, .45), true, 34); }
function shRed(t) { bgPaper(t, .12); grapes(260, 820, 1.0 * Math.min(1.05, pop(t, S.red + .05, .45)), PN, .04, 5); tag('Pinot Noir', 260, 1040, pop(t, T.pin - .3, .45), true, 38);
  popGlass(620, 880, .75, pop(t, T.ros - .3, .45), RED, t); popGlass(880, 880, .75, pop(t, T.rsa - .3, .45), ROSE, t); tag(TX.red, 540, 1450, pop(t, T.pin, .45), true, 34); }
function shSoils(t) { bgPaper(t, .12); const L = [['terres blanches', T.ter], ['caillottes', T.cai], ['silex', T.sil]];
  L.forEach(([n, tt], i) => { const x = 200 + i * 340; soilBlock(x, 860, 280, 380, pop(t, Math.min(tt - .4, S.soils + .1 + i * .15), .45), i); tag(n, x, 1110, pop(t, tt - .3, .45), true, 30); });
  const kn = pop(t, T.tre - .3, .45); if (kn > 0) { c.save(); c.globalAlpha = Math.min(1, kn); txt('3 suoli', 540, 560, 76, { serif: true, w: 800, col: K.wine }); c.restore(); } }
function shShare(t) { bgPaper(t, .12); const u = io(seg(t, S.share + .1, S.share + 1.0)), x0 = 120, w = 840, y = 820; const seg3 = [[.4, '#ece4d2', 'terres blanches', '≈40%'], [.4, '#d8c8a0', 'caillottes', '≈40%'], [.2, '#a8704a', 'silex', '≈20%']];
  c.save(); c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 18; c.fillStyle = '#efe6d0'; rr(x0, y - 90, w, 180, 30); c.fill(); c.restore();
  let a = 0; seg3.forEach(([f, col, n, p], i) => { const k = Math.min(1, Math.max(0, u * 3 - i)); if (k > 0) { c.save(); rr(x0, y - 90, w, 180, 30); c.clip(); c.fillStyle = col; c.fillRect(x0 + w * a, y - 90, w * f * k, 180); c.restore();
    txt(p, x0 + w * (a + f / 2), y + 18, 44, { serif: true, w: 800, col: i === 2 ? K.foam : K.ink }); tag(n, x0 + w * (a + f / 2), y + 170, k, false, 26); } a += f; });
  tag(TX.share, 540, 1450, pop(t, T.p20 - .2, .45), true, 32); }
function shAoc(t) { bgPaper(t, .12); calendarPage(300, 760, .55, pop(t, S.aoc + .05, .45), '1936', 'bianco'); calendarPage(780, 760, .55, pop(t, T.y59 - .4, .45), '1959', 'rossi e rosati');
  stamp('AOC', 540, 1150, pop(t, T.y36, .4), -.1); tag(TX.aoc, 540, 1450, pop(t, T.y59, .45), true, 28); }
function shPay(t) { hilltop(t, true); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 560, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(820, 1230, .7, WHITE[0], WHITE[1], .5, t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.where - .05, shWhere, 0, 0], [S.grape - .05, shGrape, 0, 1], [S.red - .05, shRed, 0, 1], [S.soils - .05, shSoils, 0, 1], [S.share - .05, shShare, 0, 1],
  [S.aoc - .05, shAoc, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
