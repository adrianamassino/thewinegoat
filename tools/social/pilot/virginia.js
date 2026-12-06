/* Reel "Virginia: Jefferson's dream" (Dec 2026) — uses kit.js, uses art.js. In 1619 the Virginia House of Burgesses required each male colonist
   to plant and tend at least ten grapevines (Acte 12); Thomas Jefferson tried several times at Monticello but never harvested a crop or produced a
   bottle of wine; the Norton grape, an American variety, credited to Dr Daniel Norton around 1817; Viognier became Virginia's official signature
   grape in May 2011; today Virginia has hundreds of wineries (over 275 in 2016) (Virginia Tourism: everything Virginia wine; Dec 2026). Maps
   from Natural Earth (public domain); the house is a generic drawing, not a portrait of a real building; no people, no emblems, no flags, no
   producer names. */
'use strict';
kitScenes(['hook', 'jefferson', 'norton', 'viognier', 'today', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-riding-scooter-with-grape-basket.webp'], ['map', 'tools/social/pilot/virginiamap.js']]);
let VA = null; KIT.after = () => { VA = mapP(window.VIRGINIAMAP); };
const T = {
  y19: wordT(LI('hook'), '1619', .05), vir: wordT(LI('hook'), 'virginia', .2), leg: wordT(LI('hook'), 'legge', .35), col: wordT(LI('hook'), 'colono', .55), die: wordT(LI('hook'), 'dieci', .85), vit: wordT(LI('hook'), 'viti', .97),
  jef: wordT(LI('jefferson'), 'jefferson', .1), mon: wordT(LI('jefferson'), 'monticello', .45), bot: wordT(LI('jefferson'), 'bottiglia', .85),
  y17: wordT(LI('norton'), '1817', .2), nor: wordT(LI('norton'), 'norton', .7), ame: wordT(LI('norton'), 'americana', .95),
  y11: wordT(LI('viognier'), '2011', .05), sim: wordT(LI('viognier'), 'simbolo', .55), vio: wordT(LI('viognier'), 'viognier', .95),
  cen: wordT(LI('today'), 'centinaia', .7), can: wordT(LI('today'), 'cantine', .95),
  p2: wordT(LI('pay'), 'diventato', .45),
};
const NOR = ['#2a1a4a', '#0c0618'], VIO = ['#f0c878', '#c08a30'], RED = ['#8e1c34', '#3c0616'], WHITE = ['#f4e2a0', '#d0b058'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function sapling(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = '#6a4a2a'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -70); c.stroke(); c.fillStyle = '#7a5a3a'; c.fillRect(-22, -6, 44, 12); vineLeaf(-16, -82, .2, 0, -.5); vineLeaf(18, -96, .2, 0, .5); c.restore(); }
function manor(x, y, s, k, dark) {   // a generic brick country house with a white portico and a small dome
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = dark ? 'transparent' : 'rgba(40,25,5,.3)'; c.shadowBlur = 16; c.shadowOffsetY = 6;
  c.fillStyle = dark ? '#1a1a22' : '#a8503a'; c.fillRect(-300, -160, 600, 160); c.shadowColor = 'transparent'; c.fillStyle = dark ? '#22222a' : '#e8e4d8'; c.beginPath(); c.arc(0, -160, 90, Math.PI, 0); c.fill(); c.fillRect(-100, -170, 200, 14);
  c.fillStyle = dark ? '#2a2a32' : '#f4f0e6'; c.beginPath(); c.moveTo(-120, -160); c.lineTo(0, -230); c.lineTo(120, -160); c.closePath(); c.fill(); for (let i = 0; i < 4; i++) c.fillRect(-100 + i * 62, -150, 20, 150);
  if (!dark) { c.fillStyle = '#e8e4d8'; [-250, -190, 170, 230].forEach((a) => c.fillRect(a - 18, -120, 36, 60)); } c.restore(); }
function wineryDots(M, s, cx, cy, k) { if (k <= 0) return; const P = M.P['USA/Virginia']; if (!P) return; const n = Math.floor(90 * Math.min(1, k)); let shown = 0;
  for (let i = 0; i < 400 && shown < n; i++) { const mx = rnd(i * 7 + 1) * M.w, my = rnd(i * 7 + 3) * M.h; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); const inside = c.isPointInPath(P, mx, my); c.restore(); if (!inside) continue; shown++;
    const [x, y] = atMap(mx, my, s, cx, cy); c.fillStyle = K.wine; c.beginPath(); c.moveTo(x - 9, y + 8); c.lineTo(x - 9, y - 4); c.lineTo(x, y - 12); c.lineTo(x + 9, y - 4); c.lineTo(x + 9, y + 8); c.closePath(); c.fill(); } }
function ridge(t, dark) { const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, dark ? '#0d1322' : '#d4e0ea'); g.addColorStop(1, dark ? '#22304a' : '#f2ecdc'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  [[880, 70, dark ? '#1a2030' : '#9ab0c8', 1], [980, 90, dark ? '#141a24' : '#86a0b8', 3], [1100, 110, dark ? '#0e1410' : '#8aa870', 5]].forEach(([y, amp, col, ph]) => { c.fillStyle = col; c.beginPath(); c.moveTo(-20, H); for (let x = -20; x <= W + 20; x += 20) c.lineTo(x, y - amp * (.5 + .5 * Math.sin(x / 260 + ph))); c.lineTo(W + 20, H); c.closePath(); c.fill(); });
  c.save(); c.strokeStyle = dark ? '#08100a' : '#4f7a2a'; c.lineCap = 'round'; for (let i = 0; i < 9; i++) { const y = 1150 + i * 46, w = 8 + i; c.lineWidth = w; c.setLineDash([w * .7, w * 1.6]); c.beginPath(); c.moveTo(-20, y); c.lineTo(W + 20, y); c.stroke(); } c.setLineDash([]); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!VA) return; const M = VA.us, [ux, uy] = M.pt.usc, [vx, vy] = M.pt.va, [cx, cy, s] = camEase([[0, ux, uy + 20, 2.2], [T.vir, vx, vy + 30, 4.2]], t), kv = io(seg(t, T.vir - .2, T.vir + .4));
  drawMap(M, s, cx, cy, [['land', K.land2, '#8a6a3a', 2.5], ['USA', '#ecd6a4', '#6a4518', 3], ['USA/Virginia', `rgba(140,42,79,${.15 + .65 * kv})`, `rgba(94,18,48,${.4 + .6 * kv})`, 3]]);
  let [x, y] = mapAt(M, 'va', s, cx, cy); tag('Virginia', Math.max(200, Math.min(x - 60, 860)), Math.max(640, y - 130), pop(t, T.vir - .2, .45), true, 46); calendarPage(860, 700, .4, pop(t, T.y19 - .3, .45), '1619', '');
  scrollTale(540, 1080, .55, pop(t, T.leg - .35, .45), 'la legge'); for (let i = 0; i < 10; i++) sapling(130 + i * 91, 1400, .8, pop(t, T.die - .5 + i * .06, .35)); tag('almeno 10 viti per colono', 540, 1500, pop(t, T.vit - .2, .45), true, 30);
  vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); }
function shJefferson(t) { ridge(t, false); manor(540, 900, 1.1, pop(t, S.jefferson + .03, .45)); tag('Thomas Jefferson', 540, 420, pop(t, T.jef - .2, .45), true, 40); tag('Monticello', 540, 980, pop(t, T.mon - .25, .45), false, 36);
  bottleB(800, 1250, .7, pop(t, T.bot - .5, .45), { glass: '#2f3a24', capsule: '#c9a43c', label: '#f6ecd4', band: K.wine }); crossX(800, 1250, 100, pop(t, T.bot - .2, .45)); tag('nessuna bottiglia', 760, 1440, pop(t, T.bot - .1, .45), false, 30); }
function shNorton(t) { bgPaper(t, .12); const kd = pop(t, S.norton + .03, .45); if (kd > 0) disc(400, 820, 270 * Math.min(kd, 1.05), { bg: '#dcd0e8', ring: '#2a1a4a' }); grapes(400, 820, 1.1 * Math.min(1.05, pop(t, S.norton + .1, .45)), NOR, -.04, 3);
  calendarPage(830, 560, .42, pop(t, T.y17 - .35, .45), '1817', 'intorno al'); tag('Norton', 400, 1140, pop(t, T.nor - .25, .45), true, 46); tag('un’uva americana', 400, 1230, pop(t, T.ame - .3, .45), false, 32); }
function shViognier(t) { bgPaper(t, .12); const kd = pop(t, S.viognier + .03, .45); if (kd > 0) disc(400, 820, 270 * Math.min(kd, 1.05), { bg: '#f8e6c0', ring: '#c08a30' }); grapes(400, 820, 1.1 * Math.min(1.05, pop(t, S.viognier + .1, .45)), VIO, .04, 4);
  calendarPage(830, 560, .42, pop(t, T.y11 - .3, .45), '2011', ''); medal(830, 1000, .85, pop(t, T.sim - .4, .45), '★'); tag('uva simbolo ufficiale', 540, 1300, pop(t, T.sim - .2, .45), false, 32); tag('Viognier', 400, 1140, pop(t, T.vio - .3, .45), true, 46); }
function shToday(t) { sea(false); if (!VA) return; const M = VA.va, [vx, vy] = M.pt.vac, s = 1.25, cx = vx, cy = vy - 40;
  drawMap(M, s, cx, cy, [['USA', K.land2, '#8a6a3a', 2], ...['West Virginia', 'Maryland', 'North Carolina', 'Kentucky', 'Tennessee', 'Delaware', 'Pennsylvania'].map((n) => ['USA/' + n, K.land2, '#8a6a3a', 2]), ['USA/Virginia', '#ecd6a4', '#6a4518', 4]]);
  wineryDots(M, s, cx, cy, io(seg(t, S.today, T.cen + .4))); tag('centinaia di cantine', 540, 1420, pop(t, T.cen - .2, .45), true, 36); let [x, y] = mapAt(M, 'vac', s, cx, cy); tag('Virginia', Math.max(200, x - 120), y - 160, pop(t, S.today + .05, .45), false, 36); vignette(); }
function shPay(t) { ridge(t, true); c.save(); c.globalAlpha = .9; moon(820, 300, 46); c.restore(); for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 70) * W, 100 + rnd(i + 90) * 420, 2.5, 0, 7); c.fill(); }
  manor(260, 1020, .55, 1, true); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(700, 1260, .8, WHITE[0], WHITE[1], .5, t); glass(860, 1250, .75, RED[0], RED[1], .55, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.jefferson - .05, shJefferson, 0, 0], [S.norton - .05, shNorton, 0, 1], [S.viognier - .05, shViognier, 0, 1], [S.today - .05, shToday, 0, 0],
  [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
