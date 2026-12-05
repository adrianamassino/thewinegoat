/* Reel "Cinque Terre: vineyards above the sea" (Dec 2026) — uses kit.js, uses art.js. Cinque Terre DOC (D.P.R. 29 May 1973): terraced
   vineyards held up by dry-stone walls on slopes of 35–50%, the main work done entirely by hand, many small monorails with carts to carry
   materials and people; main grapes Bosco, Albarola and Vermentino; Sciacchetrà from partly dried grapes, at least 19% vol total, released
   from 1 October of the year after the harvest (disciplinare "Cinque Terre" e "Cinque Terre Sciacchetrà", art. 2, 5, 6, 9; Le Cinque
   Terre.org). Map from Natural Earth (public domain); everything else is drawn (no emblems, no people). */
'use strict';
kitScenes(['hook', 'y1973', 'walls', 'hand', 'rail', 'grapes', 'sciac', 'rules', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-leaping-by-grapevine.webp'], ['map', 'tools/social/pilot/cinqueterremap.js']]);
let QM = null; KIT.after = () => { QM = mapP(window.CINQUETERREMAP); };
const T = {
  ter: wordT(LI('hook'), 'terrazze', .6), mar: wordT(LI('hook'), 'mare', .95),
  doc: wordT(LI('y1973'), 'doc', .15), y73: wordT(LI('y1973'), '1973', .9),
  mur: wordT(LI('walls'), 'muretti', .35), sec: wordT(LI('walls'), 'secco', .45), pen: wordT(LI('walls'), 'pendenze', .6), p50: wordT(LI('walls'), '50', .95),
  lav: wordT(LI('hand'), 'lavoro', .15), man: wordT(LI('hand'), 'mano', .95),
  sal: wordT(LI('rail'), 'salire', .2), mon: wordT(LI('rail'), 'monorotaie', .65), car: wordT(LI('rail'), 'carrelli', .95),
  bos: wordT(LI('grapes'), 'bosco', .5), alb: wordT(LI('grapes'), 'albarola', .75), ver: wordT(LI('grapes'), 'vermentino', .97),
  app: wordT(LI('sciac'), 'appassire', .35), sci: wordT(LI('sciac'), 'sciacchetrà', .7), dol: wordT(LI('sciac'), 'dolce', .97),
  g19: wordT(LI('rules'), '19', .2), ott: wordT(LI('rules'), 'ottobre', .7), ven: wordT(LI('rules'), 'vendemmia', .97),
  p2: wordT(LI('pay'), 'mare', .95),
};
const WG = ['#eef0b0', '#b4ae52'], AMB = ['#e8a84a', '#9a5a12'], SEA = ['#7fb0c8', '#4f85a2'], HOUSE = ['#e8a06a', '#f0d070', '#d8705a', '#f2e2b0', '#c8b0d0', '#e8c890'];
/* ---------- drawings ---------- */
function seaBand(y0, y1, t) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, SEA[0]); g.addColorStop(1, SEA[1]); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0);
  c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 4; for (let i = 0; i < 8; i++) { const yy = y0 + 20 + i * (y1 - y0 - 20) / 8, x = (rnd(i) * 900 + t * 30) % 1200 - 60; c.beginPath(); c.moveTo(x, yy); c.lineTo(x + 90, yy); c.stroke(); } }
function cliffTerraces(k, t) {   // a steep slope of narrow terraces, stone walls and vine rows, coming down from the top right to the sea at the bottom left
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = '#9a8a62'; c.beginPath(); c.moveTo(W, 480); c.lineTo(W, 1215); c.lineTo(-20, 1270); c.lineTo(-20, 1240); c.closePath(); c.fill();
  for (let i = 0; i < 13; i++) { const f = i / 13, ya = 520 + f * 730, xa = W - (W + 40) * Math.min(1, f * 1.2 + .1), yb = ya + 58; c.fillStyle = '#d8ccb0'; c.beginPath(); c.moveTo(xa, ya + 40); c.lineTo(W, ya + 40 - 60 * (1 - f)); c.lineTo(W, ya + 58 - 60 * (1 - f)); c.lineTo(xa, yb); c.closePath(); c.fill();
    c.fillStyle = i % 2 ? '#86a556' : '#7c9c4e'; c.beginPath(); c.moveTo(xa, ya); c.lineTo(W, ya - 60 * (1 - f)); c.lineTo(W, ya + 40 - 60 * (1 - f)); c.lineTo(xa, ya + 40); c.closePath(); c.fill();
    c.fillStyle = '#5d7d38'; for (let x = xa + 16; x < W; x += 30) { const yy = ya + 20 - 60 * (1 - f) * (x - xa) / (W - xa); c.beginPath(); c.arc(x, yy, 6, 0, 7); c.fill(); } }
  c.restore(); }
function village(x, y, s, k) {   // a cluster of tall pastel houses by the sea (drawn, generic)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); const H0 = [[-150, 180, 60], [-90, 230, 64], [-26, 200, 58], [32, 260, 66], [98, 210, 60], [158, 170, 56], [-120, 130, 70], [60, 150, 64]];
  H0.forEach(([hx, hh, hw], i) => { c.fillStyle = HOUSE[i % HOUSE.length]; c.fillRect(hx, -hh, hw, hh); c.fillStyle = '#a84a2a'; c.fillRect(hx - 4, -hh - 12, hw + 8, 14); c.fillStyle = 'rgba(60,50,40,.55)';
    for (let r = 0; r < Math.floor(hh / 60); r++) for (let q = 0; q < 2; q++) c.fillRect(hx + 10 + q * (hw - 32), -hh + 24 + r * 56, 12, 22); });
  c.restore(); }
function stoneWall(x, y, w, h, k) {   // a dry-stone wall: irregular stones without mortar
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = '#8a7a62'; c.fillRect(x, y, w, h); let yy = y + 4, row = 0;
  while (yy < y + h - 10) { let xx = x + (row % 2 ? -30 : 0); const rh = 50 + rnd(row) * 30; while (xx < x + w) { const sw = 70 + rnd(xx + row * 13) * 70, g = 2 + rnd(xx + row) * 3; c.fillStyle = ['#cbbd9c', '#bfae8a', '#d6c9aa', '#b4a27e'][Math.floor(rnd(xx * 3 + row) * 4)];
      c.beginPath(); c.moveTo(Math.max(x, xx + g), yy + g + rnd(xx) * 6); c.lineTo(Math.min(x + w, xx + sw - g), yy + g); c.lineTo(Math.min(x + w, xx + sw - g - 4), yy + rh - g); c.lineTo(Math.max(x, xx + g + 4), yy + rh - g - rnd(xx + 1) * 6); c.closePath(); c.fill(); xx += sw; } yy += rh; row++; }
  c.restore(); }
function slopeBadge(x, y, k, a) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); c.fillStyle = '#9fb26e'; c.beginPath(); c.moveTo(-160, 90); c.lineTo(160, 90); c.lineTo(160, 90 - 320 * a); c.closePath(); c.fill();
  c.strokeStyle = K.wine; c.lineWidth = 6; c.beginPath(); c.arc(-160, 90, 90, -Math.atan(a), 0); c.stroke(); txt(Math.round(a * 100) + '%', 60, 60, 44, { serif: true, w: 800, col: K.wine }); c.restore(); }
function secateurs(x, y, s, k, t) {   // pruning shears, opening and closing
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); const o = .25 + .2 * Math.sin(t * 4); [o, -o].forEach((a, i) => { c.save(); c.rotate(a);
    c.fillStyle = i ? '#b0302a' : '#c8402e'; rr(-16, 10, 32, 170, 16); c.fill(); c.fillStyle = '#c8ccd2'; c.beginPath(); c.moveTo(-10, 12); c.quadraticCurveTo(i ? -40 : 40, -70, 0, -150); c.quadraticCurveTo(10, -60, 10, 12); c.closePath(); c.fill(); c.restore(); });
  c.fillStyle = '#5a5a60'; c.beginPath(); c.arc(0, 10, 12, 0, 7); c.fill(); c.restore(); }
function crate(x, y, s, k, n) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); for (let i = 0; i < n; i++) grapes(-100 + i * 70, -40 - (i % 2) * 16, .38, WG, (i - 1) * .2, i);
  c.fillStyle = '#c89a5a'; c.fillRect(-160, -30, 320, 110); c.strokeStyle = '#9a6a32'; c.lineWidth = 6; [0, 36, 72].forEach((yy) => { c.beginPath(); c.moveTo(-160, -30 + yy + 18); c.lineTo(160, -30 + yy + 18); c.stroke(); }); c.restore(); }
function monorail(k, t, u) {   // a monorail climbing the terraces, with a small cart carrying crates; u 0..1 moves the cart up
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const x0 = 120, y0 = 1380, x1 = 980, y1 = 520; c.strokeStyle = '#6a6a70'; c.lineWidth = 14; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
  c.strokeStyle = '#4a4a50'; c.lineWidth = 5; for (let i = 0; i <= 20; i++) { const f = i / 20, px = lerp(x0, x1, f), py = lerp(y0, y1, f); c.beginPath(); c.moveTo(px, py); c.lineTo(px, py + 40); c.stroke(); }
  const px = lerp(x0, x1, .1 + .75 * u), py = lerp(y0, y1, .1 + .75 * u); c.save(); c.translate(px, py); c.rotate(Math.atan2(y1 - y0, x1 - x0) * .25); c.fillStyle = '#d8a030'; rr(-90, -110, 180, 90, 14); c.fill(); c.fillStyle = '#6a4a2a'; rr(-60, -150, 120, 44, 8); c.fill();
  grapes(-20, -150, .25, WG, 0, 1); grapes(30, -150, .25, WG, 0, 2); c.fillStyle = '#3a3a40'; [-50, 50].forEach((wx) => { c.beginPath(); c.arc(wx, -16, 18, 0, 7); c.fill(); }); c.restore(); c.restore(); }
function gcard(x, y, k, t, name) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 18; c.shadowOffsetY = 6; c.fillStyle = K.foam; rr(-150, -200, 300, 400, 28); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = K.goldL; c.lineWidth = 5; rr(-138, -188, 276, 376, 22); c.stroke(); grapes(0, -30, .62, WG, Math.sin(t + x) * .03, 3); fitTxt(name, 0, 140, 40, 250, { serif: true, w: 800, col: K.ink }); c.restore(); }
function rack(x, y, s, k, t, dry) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#a8804a'; c.fillRect(-300, 0, 600, 22); c.fillRect(-280, 22, 18, 120); c.fillRect(262, 22, 18, 120);
  c.fillStyle = '#c89a5a'; for (let i = 0; i < 9; i++) c.fillRect(-290 + i * 70, -6, 50, 10); const cols = [lerpCol(WG[0], '#d8a85a', dry), lerpCol(WG[1], '#8a5a1a', dry)]; for (let i = 0; i < 5; i++) grapes(-240 + i * 120, -60, .48 * (1 - .15 * dry), cols, (i % 2 ? .2 : -.2), i); c.restore(); }
function lerpCol(a, b, u) { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], u)).toString(16).padStart(2, '0')).join(''); }
function dessertGlass(x, y, s, k, t, cols) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.save(); c.beginPath(); c.moveTo(-70, -150); c.bezierCurveTo(-80, -40, -50, 20, 0, 26); c.bezierCurveTo(50, 20, 80, -40, 70, -150); c.closePath(); c.clip();
  const g = c.createLinearGradient(0, -90, 0, 26); g.addColorStop(0, cols[0]); g.addColorStop(1, cols[1]); c.fillStyle = g; c.fillRect(-90, -80 + Math.sin(t * 2) * 2, 180, 120); c.restore(); c.strokeStyle = 'rgba(120,110,90,.6)'; c.lineWidth = 4;
  c.beginPath(); c.moveTo(-70, -150); c.bezierCurveTo(-80, -40, -50, 20, 0, 26); c.bezierCurveTo(50, 20, 80, -40, 70, -150); c.stroke(); c.fillStyle = 'rgba(230,225,210,.9)'; rr(-5, 24, 10, 100, 4); c.fill(); c.beginPath(); c.ellipse(0, 128, 56, 12, 0, 0, 7); c.fill(); c.restore(); }
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
function coast(t, k) { const g = c.createLinearGradient(0, 0, 0, 700); g.addColorStop(0, '#cfe0ea'); g.addColorStop(1, '#f2ead8'); c.fillStyle = g; c.fillRect(0, 0, W, H); seaBand(1180, 1500, t); cliffTerraces(k, t); village(230, 1250, .9, k); }
/* ---------- shots ---------- */
function shHook(t) { coast(t, pop(t, .2, .6)); fadeB(1380, 1500); title2(TX.a1, TX.a2, 330, pop(t, .15, .5), false, 96); }
function shY1973(t) { sea(false); if (!QM) return; const M = QM.lt, [cx, cy, s] = camEase([[0, 470, 420, 1.2], [S.y1973 + .2, 545, 520, 2.6]], t);
  drawMap(M, s, cx, cy, [['ITA', K.land2, '#8a6a3a', 2], ['ITA:Liguria', K.land, '#8a6a3a', 2], ['ITA/La Spezia', 'rgba(140,42,79,.12)', K.wine, 2]]);
  ['monterosso', 'vernazza', 'corniglia', 'manarola', 'riomaggiore'].forEach((p, i) => { const [x, y] = mapAt(M, p, s, cx, cy); disc(x, y, 12 * Math.min(1, pop(t, S.y1973 + .3 + i * .1, .4)), { bg: K.wine }); });
  let [x, y] = mapAt(M, 'vernazza', s, cx, cy); tag('Cinque Terre', x - 110, y - 70, pop(t, S.y1973 + .4, .45), true, 36); [x, y] = mapAt(M, 'laspezia', s, cx, cy); disc(x, y, 10); tag('La Spezia', x + 30, y + 50, pop(t, S.y1973 + .6, .45), false, 30);
  calendarPage(860, 560, .45, pop(t, T.y73 - .5, .45), '1973', ''); stamp('DOC', 860, 800, pop(t, T.y73 - .2, .4), -.1); vignette(); }
function shWalls(t) { bgPaper(t, .1); stoneWall(0, 700, W, 520, pop(t, S.walls + .05, .45)); c.fillStyle = '#86a556'; c.fillRect(0, 650, W, 54 * Math.min(1, pop(t, S.walls + .05, .45))); slopeBadge(540, 470, pop(t, T.pen - .4, .45), .35 + .15 * io(seg(t, T.pen, T.p50)));
  tag(TX.walls, 540, 1330, pop(t, T.mur - .3, .45), true, 34); }
function shHand(t) { bgPaper(t, .12); secateurs(330, 900, 1.3, pop(t, S.hand + .05, .45), t); grapes(560, 820, .8 * Math.min(1.05, pop(t, S.hand + .2, .45)), WG, Math.sin(t) * .04, 2); crate(780, 1150, 1.0, pop(t, T.man - .6, .45), 3);
  tag(TX.hand, 540, 1380, pop(t, T.man - .4, .45), true, 38); }
function shRail(t) { coast(t, 1); c.fillStyle = 'rgba(246,236,212,.25)'; c.fillRect(0, 0, W, H); monorail(pop(t, S.rail + .05, .45), t, seg(t, S.rail + .1, T.car + .4)); fadeB(1380, 1500); tag(TX.rail, 540, 1450, pop(t, T.mon - .3, .45), true, 38); }
function shGrapes(t) { bgPaper(t, .1); [['Bosco', T.bos], ['Albarola', T.alb], ['Vermentino', T.ver]].forEach(([n, tt], i) => gcard(200 + i * 340, 900, pop(t, Math.min(tt - .45, S.grapes + .1 + i * .15), .45), t, n)); }
function shSciac(t) { bgPaper(t, .12); rack(540, 700, 1.15, pop(t, S.sciac + .05, .45), t, io(seg(t, S.sciac + .1, T.sci))); dessertGlass(540, 1200, 1.55, pop(t, T.sci - .45, .45), t, AMB); tag(TX.sciac, 540, 1420, pop(t, T.sci - .3, .45), true, 38); }
function shRules(t) { bgPaper(t, .12); const k = pop(t, S.rules + .05, .45); if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); txt(String(Math.round(19 * io(seg(t, S.rules + .1, T.g19 + .2)))) + '°', 320, 800, 220, { serif: true, w: 800, col: K.wine }); txt('almeno, in tutto', 320, 950, 40, { w: 800, col: K.bronze }); c.restore(); }
  calendarPage(780, 820, .6, pop(t, T.ott - .5, .45), '1 ottobre', 'anno dopo'); dessertGlass(540, 1230, .9, pop(t, S.rules + .2, .45), t, AMB); tag(TX.rules, 540, 1440, pop(t, T.ven - .5, .45), true, 28); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); c.save(); c.globalAlpha = .45; cliffTerraces(1, t); c.restore(); c.fillStyle = 'rgba(28,20,32,.45)'; c.fillRect(0, 0, W, H);
  dessertGlass(540, 1280, 1.3, 1, t, AMB); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.y1973 - .05, shY1973, 0, 0], [S.walls - .05, shWalls, 0, 1], [S.hand - .05, shHand, 0, 1], [S.rail - .05, shRail, 0, 1], [S.grapes - .05, shGrapes, 0, 1],
  [S.sciac - .05, shSciac, 0, 1], [S.rules - .05, shRules, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
