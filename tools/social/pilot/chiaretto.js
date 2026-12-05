/* Reel "Chiaretto di Bardolino: the rosé of Lake Garda" (Dec 2026) — uses kit.js, uses art.js. Eastern shore of Lake Garda, province of
   Verona; the Bardolino grapes, mostly Corvina (35–95%) with Rondinella (5–40%); a short skin contact gives a pale pink; dry, at most 9 g/l
   of sugar; the "Chiaretto Revolution" started in 2014 to give it an identity apart from red Bardolino; the denomination renamed Chiaretto di
   Bardolino in 2018; rosé on Garda said to go back to Roman times (Wine with Seth, "Chiaretto di Bardolino DOC"). Map and lakes from Natural
   Earth (public domain); everything else is drawn (no emblems, no producer names). */
'use strict';
kitScenes(['hook', 'where', 'grapes', 'skins', 'color', 'dry', 'y2014', 'y2018', 'roman', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-winking-with-glass-of-red-wine.webp'], ['map', 'tools/social/pilot/chiarettomap.js']]);
let BM = null; KIT.after = () => { BM = mapP(window.CHIARETTOMAP); };
const T = {
  gar: wordT(LI('hook'), 'garda', .2), ros: wordT(LI('hook'), 'rosato', .4), chi: wordT(LI('hook'), 'chiaretto', .8),
  spo: wordT(LI('where'), 'sponda', .3), ori: wordT(LI('where'), 'orientale', .45), ver: wordT(LI('where'), 'verona', .97),
  cor: wordT(LI('grapes'), 'corvina', .7), ron: wordT(LI('grapes'), 'rondinella', .97),
  buc: wordT(LI('skins'), 'bucce', .55), ore: wordT(LI('skins'), 'ore', .97),
  ros2: wordT(LI('color'), 'rosa', .8), chia: wordT(LI('color'), 'chiaro', .97),
  sec: wordT(LI('dry'), 'secco', .2), g9: wordT(LI('dry'), '9', .55),
  y14: wordT(LI('y2014'), '2014', .1), rev: wordT(LI('y2014'), 'revolution', .35), ros3: wordT(LI('y2014'), 'rosso', .97),
  y18: wordT(LI('y2018'), '2018', .2), uff: wordT(LI('y2018'), 'ufficialmente', .6),
  rom: wordT(LI('roman'), 'romana', .97),
  p2: wordT(LI('pay'), 'suo', .95),
};
const ROSE = ['#f8c0c4', '#e2848e'], RED = ['#8a1a34', '#3a0614'], BLK = ['#4a2a5a', '#1e0a26'], LAKE = ['#8fb6c9', '#5f8fa8'];
/* ---------- drawings ---------- */
function lakeScene(t) { const g = c.createLinearGradient(0, 0, 0, 820); g.addColorStop(0, '#d6e2ec'); g.addColorStop(1, '#f6ecdc'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#aab0c0'; c.beginPath(); c.moveTo(0, 840); for (let x = 0; x <= W; x += 30) c.lineTo(x, 760 - 90 * Math.sin(x / 300 + .4) - 30 * Math.sin(x / 80)); c.lineTo(W, 840); c.closePath(); c.fill();
  const lg = c.createLinearGradient(0, 840, 0, 1080); lg.addColorStop(0, LAKE[0]); lg.addColorStop(1, LAKE[1]); c.fillStyle = lg; c.fillRect(0, 840, W, 240);
  c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 4; for (let i = 0; i < 7; i++) { const yy = 860 + i * 30, x = (rnd(i) * 900 + t * 26) % 1200 - 60; c.beginPath(); c.moveTo(x, yy); c.lineTo(x + 80, yy); c.stroke(); }
  c.fillStyle = '#a3b46e'; c.fillRect(0, 1080, W, 500); c.strokeStyle = '#738c46'; c.lineWidth = 7; for (let i = 0; i < 9; i++) { const y = 1110 + i * 42; c.beginPath(); for (let x = -20; x <= W + 20; x += 40) c.lineTo(x, y + 6 * Math.sin(x / 120 + i)); c.stroke(); } }
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
function gcard(x, y, k, t, cols, name) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 18; c.shadowOffsetY = 6; c.fillStyle = K.foam; rr(-200, -230, 400, 460, 30); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = K.goldL; c.lineWidth = 5; rr(-186, -216, 372, 432, 24); c.stroke(); grapes(0, -40, .8, cols, Math.sin(t + x) * .03, 3); fitTxt(name, 0, 160, 46, 340, { serif: true, w: 800, col: K.ink }); c.restore(); }
function tankCut(x, y, s, k, t, tint) {   // a small tank in section: pink must with grape skins at the top
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#cfd4d8'; rr(-170, -260, 340, 520, 40); c.fill(); c.save(); rr(-150, -240, 300, 480, 30); c.clip();
  const g = c.createLinearGradient(0, -200, 0, 240); g.addColorStop(0, lerpCol('#f6e6c0', ROSE[0], tint)); g.addColorStop(1, lerpCol('#e8d0a0', ROSE[1], tint)); c.fillStyle = g; c.fillRect(-160, -200, 320, 440);
  c.fillStyle = '#4a2a5a'; for (let i = 0; i < 34; i++) { c.beginPath(); c.ellipse(-130 + rnd(i) * 260, -190 + rnd(i + 4) * 50 + Math.sin(t * 2 + i) * 3, 14, 7, rnd(i + 2) * 3, 0, 7); c.fill(); } c.restore(); c.restore(); }
function lerpCol(a, b, u) { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], u)).toString(16).padStart(2, '0')).join(''); }
function clock(x, y, r, k, t, frac) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); disc(0, 0, r, { bg: K.foam }); c.strokeStyle = K.ink; c.lineCap = 'round';
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; c.lineWidth = 4; c.beginPath(); c.moveTo(Math.cos(a) * r * .72, Math.sin(a) * r * .72); c.lineTo(Math.cos(a) * r * .82, Math.sin(a) * r * .82); c.stroke(); }
  const a = -Math.PI / 2 + frac * Math.PI * 2; c.lineWidth = 8; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * r * .5, Math.sin(a) * r * .5); c.stroke(); c.lineWidth = 5; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a * 12) * r * .68, Math.sin(a * 12) * r * .68); c.stroke(); c.restore(); }
function roseBottle(x, y, s, k, word) { bottleB(x, y, s, k, { glass: '#f2dcd8', label: '#fbf3e6', band: '#e2848e' }); if (k > 0) { c.save(); c.translate(x, y); c.scale(s * Math.min(k, 1.05), s * Math.min(k, 1.05)); c.globalAlpha = .5; c.fillStyle = ROSE[1]; c.fillRect(-60, -60, 120, 220);
  c.globalAlpha = 1; if (word) fitTxt(word, 0, 70, 28, 124, { serif: true, w: 800, col: K.ink }); c.restore(); } }
function columns(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#e6dcc4'; c.strokeStyle = 'rgba(120,100,70,.45)'; c.lineWidth = 3;
  [[-220, 420], [0, 420], [220, 260]].forEach(([cx, h]) => { c.fillRect(cx - 44, -h, 88, h); for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(cx + i * 16, -h + 6); c.lineTo(cx + i * 16, -6); c.stroke(); } c.fillRect(cx - 62, -20, 124, 20); if (h > 300) c.fillRect(cx - 62, -h - 26, 124, 26); });
  c.fillRect(-282, -486, 340, 40); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { lakeScene(t); fadeB(1340, 1480); glass(540, 1290, .95 * Math.min(1.05, pop(t, T.ros - .3, .45)), ROSE[0], ROSE[1], .55, t); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 92); }
function shWhere(t) { sea(false); if (!BM) return; const M = BM.ch, [cx, cy, s] = camEase([[0, 520, 560, 1.15], [S.where + .2, 470, 560, 1.7]], t), ko = seg(t, T.ori - .3, T.ori + .2);
  const lakes = Object.keys(M.P).filter((k) => k.startsWith('lake:')).map((k) => [k, '#b8d2de', '#7fa6b8', 1.5]);
  drawMap(M, s, cx, cy, [['ITA', K.land2, '#8a6a3a', 2], ['ITA:Veneto', K.land, '#8a6a3a', 2], ['ITA/Verona', `rgba(140,42,79,${.05 + .22 * ko})`, K.wine, 2.5], ...lakes]);
  [['garda', 'Garda', 70, -10], ['lazise', 'Lazise', 80, 10], ['peschiera', 'Peschiera', 70, 40]].forEach(([p, n, dx, dy]) => { const [px, py] = mapAt(M, p, s, cx, cy); disc(px, py, 10); tag(n, px + dx, py + dy, pop(t, T.spo - .2, .45), false, 28); });
  let [x, y] = mapAt(M, 'bardolino', s, cx, cy); const k = pop(t, S.where + .3, .45); if (k > 0) { pin(x, y, k); tag('Bardolino', x + 110, y - 60, k, true, 34); }
  [x, y] = mapAt(M, 'verona', s, cx, cy); disc(x, y, 11); tag('Verona', x - 20, y + 50, pop(t, T.ver - .35, .45), false, 30); [x, y] = atMap(250, 380, s, cx, cy); tag('Lago di Garda', x, y, pop(t, S.where + .2, .45), false, 28);
  tag(TX.where, 540, 1470, pop(t, T.ori - .2, .45), true, 32); vignette(); }
function shGrapes(t) { bgPaper(t, .1); gcard(300, 920, pop(t, Math.min(T.cor - .45, S.grapes + .1), .45), t, BLK, 'Corvina'); gcard(780, 920, pop(t, Math.min(T.ron - .45, S.grapes + .3), .45), t, BLK, 'Rondinella'); }
function shSkins(t) { bgPaper(t, .12); tankCut(360, 980, 1.0, pop(t, S.skins + .05, .45), t, io(seg(t, S.skins + .2, T.ore))); clock(800, 860, 150, pop(t, T.ore - .6, .45), t, .1 + .25 * seg(t, T.ore - .6, T.ore + .5)); tag(TX.skins, 540, 1420, pop(t, T.ore - .4, .45), true, 38); }
function shColor(t) { bgPaper(t, .12); const k = pop(t, S.color + .05, .45); if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); const cols = ['#fbe6e0', '#f8c8c4', '#f0a0a6', '#d8606e', '#a02a44', '#5a0a1e'];
    cols.forEach((col, i) => { c.fillStyle = col; rr(120 + i * 145, 640, 120, 120, 26); c.fill(); }); c.strokeStyle = K.gold; c.lineWidth = 10; rr(120 + 1 * 145 - 10, 630, 140, 140, 32); c.stroke(); c.restore(); }
  glass(540, 1250, 1.05 * Math.min(1.05, pop(t, T.ros2 - .5, .45)), ROSE[0], ROSE[1], .55, t); tag('rosa chiaro', 400, 860, pop(t, T.chia - .4, .45), true, 40); }
function shDry(t) { bgPaper(t, .12); const k = pop(t, S.dry + .05, .45); if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); const X0 = 150, X1 = 930, PX = (X1 - X0) / 20; c.fillStyle = 'rgba(122,83,32,.15)'; rr(X0, 820, X1 - X0, 80, 40); c.fill();
    c.fillStyle = '#e2848e'; rr(X0, 820, Math.max(80, 9 * PX * io(seg(t, S.dry + .1, T.g9 + .2))), 80, 40); c.fill(); [0, 9, 20].forEach((g) => { c.fillStyle = K.bronze; c.fillRect(X0 + g * PX - 2, 910, 4, 18); txt(String(g), X0 + g * PX, 960, 34, { w: 800, col: K.bronze }); });
    txt('grammi di zucchero per litro', 540, 1030, 34, { w: 700, col: K.bronze }); c.restore(); } cubes(540, 640, 1.0, Math.min(3, Math.floor(seg(t, S.dry + .2, T.g9) * 4))); tag(TX.dry, 540, 1240, pop(t, T.g9 - .3, .45), true, 38); }
function shY2014(t) { bgPaper(t, .12); calendarPage(540, 560, .5, pop(t, T.y14 - .4, .45), '2014', ''); roseBottle(330, 1080, 1.0, pop(t, T.rev - .4, .45), 'Chiaretto'); bottleB(750, 1080, 1.0, pop(t, T.ros3 - .6, .45), { glass: '#2a0a14', label: '#f2e6c8', band: K.wine });
  const k = pop(t, T.ros3 - .4, .45); if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = K.gold; c.lineWidth = 8; c.setLineDash([18, 14]); c.beginPath(); c.moveTo(540, 800); c.lineTo(540, 1360); c.stroke(); c.restore(); }
  tag(TX.y2014, 540, 1440, pop(t, T.rev - .3, .45), true, 36); }
function shY2018(t) { bgPaper(t, .12); roseBottle(380, 1080, 1.15, pop(t, S.y2018 + .05, .45), 'Chiaretto di Bardolino'); calendarPage(780, 760, .6, pop(t, T.y18 - .5, .45), '2018', ''); tag(TX.y2018, 540, 1420, pop(t, T.uff - .3, .45), true, 32); }
function shRoman(t) { bgPaper(t, .12); columns(470, 1200, .95, pop(t, S.roman + .05, .45)); glass(840, 1200, .7 * Math.min(1.05, pop(t, S.roman + .3, .45)), ROSE[0], ROSE[1], .55, t); tag(TX.roman, 540, 1420, pop(t, T.rom - .5, .45), true, 32);
  txt('si dice…', 540, 560, 56, { serif: true, w: 800, col: K.bronze }); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); c.fillStyle = 'rgba(95,143,168,.35)'; c.fillRect(0, 1120, W, 110); glass(540, 1300, .95, ROSE[0], ROSE[1], .55, t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.where - .05, shWhere, 0, 0], [S.grapes - .05, shGrapes, 0, 1], [S.skins - .05, shSkins, 0, 1], [S.color - .05, shColor, 0, 1], [S.dry - .05, shDry, 0, 1],
  [S.y2014 - .05, shY2014, 0, 1], [S.y2018 - .05, shY2018, 0, 1], [S.roman - .05, shRoman, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
