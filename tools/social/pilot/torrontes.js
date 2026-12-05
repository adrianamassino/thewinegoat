/* Reel "Torrontés: it smells sweet, but it is dry" (Dec 2026) — uses kit.js, uses art.js. Argentina's white grape: born in South America
   from a natural cross of Muscat of Alexandria with a red grape brought by the Spanish (Listán Prieto, "Criolla Chica"); from Muscat it took
   its scent (rose, jasmine, peach), but it is usually made dry; the most famous comes from Salta, in the north, in the valleys around
   Cafayate, where vineyards reach about 3,000 m, among the highest in the world; strong sun and cold nights give scented, fresh wines;
   good with spicy food and empanadas. Facts: WSET Level 3 (Argentina), Wines of Argentina, Wine Grapes (Robinson, Harding, Vouillamoz).
   Footage: a starry sky over the mountains (the last words); the rest is drawn; the map from Natural Earth. */
'use strict';
kitScenes(['hook', 'born', 'aroma', 'dry', 'salta', 'alt', 'sun', 'food', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-riding-scooter-with-grape-basket.webp'], ['map', 'tools/social/pilot/torrontesmap.js']]);
let AM = null; KIT.after = () => { AM = mapP(window.TORRONTESMAP); };
const T = {
  h2: LNt('hook', 1), sec0: wordT(LI('hook'), 'secco', .95), tor: wordT(LI('hook', 1), 'torrontés', .25),
  mos: wordT(LI('born'), 'moscato', .55), ros: wordT(LI('born'), 'rossa', .8), spa: wordT(LI('born'), 'spagnoli', .97),
  rosa: wordT(LI('aroma'), 'rosa', .55), gel: wordT(LI('aroma'), 'gelsomino', .75), pes: wordT(LI('aroma'), 'pesca', .95),
  sec: wordT(LI('dry'), 'secco', .5), sor: wordT(LI('dry'), 'sorprende', .95),
  sal: wordT(LI('salta'), 'salta', .4), caf: wordT(LI('salta'), 'cafayate', .95),
  tre: wordT(LI('alt'), 'tremila', .5), alt: wordT(LI('alt'), 'alti', .85),
  sole: wordT(LI('sun'), 'sole', .1), not: wordT(LI('sun'), 'notti', .35), fre: wordT(LI('sun'), 'freschi', .95),
  spz: wordT(LI('food'), 'speziata', .5), emp: wordT(LI('food'), 'empanadas', .95),
  p2: wordT(LI('pay'), 'inganna', .7),
};
const PALE = ['#f6f0c4', '#e4d488'];
/* ---------- drawings ---------- */
function floaters(x, y, t, k) { if (k <= 0) return; [['rose', -150, 0], ['jasmine', 0, -40], ['peach', 150, 0]].forEach(([f, dx, dy], i) => { const p = (t * .18 + i / 3) % 1;
  c.save(); c.globalAlpha = Math.min(1, k) * Math.sin(p * Math.PI); aromaDisc(f, x + dx + Math.sin(t + i) * 20, y + dy - p * 150, 1, null, { r: 56 }); c.restore(); }); }
function sugarNo(x, y, r, k, xk) { if (k <= 0) return; aromaDisc((a, b, rr2) => cubes(a, b + 6, rr2 / 70, 3), x, y, k, null, { r }); crossX(x, y, r * .85, xk); }
function altitude(x, y, s, k, f, t) {   // the Andes in profile, an altitude scale, a vineyard high on the slope
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.03); c.scale(z, z);
  const g = c.createLinearGradient(0, -420, 0, 300); g.addColorStop(0, '#c9a27a'); g.addColorStop(1, '#8a6a4a'); c.fillStyle = g; c.beginPath(); c.moveTo(-460, 300); c.lineTo(-300, -40); c.lineTo(-170, -160); c.lineTo(-40, -340); c.lineTo(60, -250); c.lineTo(170, -420); c.lineTo(300, -200); c.lineTo(460, 0); c.lineTo(460, 300); c.closePath(); c.fill();
  c.fillStyle = '#fbfbf6'; c.beginPath(); c.moveTo(130, -360); c.lineTo(170, -420); c.lineTo(215, -350); c.quadraticCurveTo(170, -330, 130, -360); c.fill();
  c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 5; c.setLineDash([12, 10]); c.beginPath(); c.moveTo(-480, -150); c.lineTo(480, -150); c.stroke(); c.setLineDash([]);
  for (let i = 0; i < 5; i++) { const vx = -238 + i * 24, vy = -128 - i * 17; c.strokeStyle = '#6a4a2a'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(vx, vy + 6); c.lineTo(vx, vy - 22); c.stroke(); c.fillStyle = '#4f8f2a'; c.beginPath(); c.arc(vx - 6, vy - 26, 11, 0, 7); c.arc(vx + 7, vy - 22, 10, 0, 7); c.fill(); }
  c.strokeStyle = K.gold; c.lineWidth = 4; c.beginPath(); c.arc(-190, -170, 70, 0, 7); c.stroke();
  c.fillStyle = 'rgba(255,255,255,.92)'; rr(-470, -300, 34, 600, 17); c.fill(); c.fillStyle = K.wine; const h = 450 * f; rr(-466, 296 - h, 26, h, 13); c.fill();
  [[0, '0'], [150, '1000'], [300, '2000'], [450, '3000']].forEach(([dy, n]) => { c.fillStyle = K.ink; rr(-436, 296 - dy - 2, 16, 4, 2); c.fill(); txt(n, -410, 296 - dy, 26, { al: 'left', w: 800, col: K.ink }); }); c.restore(); }
function empanadas(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#c8b090'; c.beginPath(); c.ellipse(0, 60, 330, 70, 0, 0, 7); c.fill();
  [[-130, 10, -.15], [110, 20, .2]].forEach(([a, b, rot]) => { c.save(); c.translate(a, b); c.rotate(rot); const g = c.createLinearGradient(0, -90, 0, 40); g.addColorStop(0, '#f2c46a'); g.addColorStop(1, '#c8862a'); c.fillStyle = g;
    c.beginPath(); c.moveTo(-130, 30); c.quadraticCurveTo(0, -150, 130, 30); c.closePath(); c.fill(); c.strokeStyle = '#a8661e'; c.lineWidth = 6; for (let i = 0; i < 11; i++) { const p = i / 10, px = lerp(-124, 124, p); c.beginPath(); c.moveTo(px, 30); c.lineTo(px + 8, 16); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(-30, -40, 40, 12, -.3, 0, 7); c.fill(); c.restore(); });
  c.save(); c.translate(250, -60); c.rotate(.6); c.fillStyle = '#d0262e'; c.beginPath(); c.moveTo(-60, 0); c.quadraticCurveTo(0, -22, 50, -4); c.quadraticCurveTo(58, 4, 46, 9); c.quadraticCurveTo(0, 18, -60, 0); c.fill(); c.fillStyle = '#4f8a2a'; rr(44, -12, 22, 20, 7); c.fill(); c.restore(); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .2); title2(TX.a1, TX.a2, 400, pop(t, .15, .5), false, 92); const gk = pop(t, .4, .45);
  glass(420, 980, .85 * Math.min(1, gk), PALE[0], PALE[1], .8, t); floaters(420, 770, t, gk); sugarNo(800, 1040, 100, pop(t, T.sec0 - .4, .45), pop(t, T.sec0 - .15, .4));
  flagAR(540, 1240, 140, pop(t, T.tor - .3, .45)); tag(TX.tor, 540, 1380, pop(t, T.tor - .2, .45), true, 58); }
function shBorn(t) { bgPaper(t, .1); const sq = pop(t, S.born + .2, .45), ck = pop(t, S.born + .1, .5);
  [[270, 760, T.mos - .3], [810, 760, T.ros - .3]].forEach(([x, y, at]) => slotQ(x, y, 118, sq * (1 - seg(t, at, at + .25))));
  if (ck > 0) { c.save(); c.translate(540, 1180); c.scale(Math.min(ck, 1.05) * 1.1, Math.min(ck, 1.05) * 1.1); grapes(0, 0, 1, GR.white, 0, 9); c.restore(); tag(TX.tor, 540, 1370, ck, true, 44); flagAR(720, 1110, 90, ck); }
  [[270, T.mos, GR.gold, TX.mosc, 0], [810, T.ros, GR.black, TX.criolla, 1]].forEach(([x, at, cols, n, i]) => { const k = pop(t, at - .3, .45); if (k <= 0) return; c.save(); c.translate(x, 760); c.scale(Math.min(k, 1.05) * 1.1, Math.min(k, 1.05) * 1.1); grapes(0, 0, 1, cols, Math.sin(t * 1.2 + i) * .04, i * 4 + 2); c.restore();
    tag(n, x, 950, k, true, 30); if (i) flagES(900, 640, 80, pop(t, T.spa - .3, .45)); const lk = seg(t, at + .1, at + .7); if (lk > 0) { c.save(); c.strokeStyle = K.gold; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, 995); c.quadraticCurveTo(x, 1080, lerp(x, 540, lk), lerp(995, 1080, lk)); c.stroke(); c.restore(); } }); }
function shAroma(t) { bgPaper(t, .15); glass(540, 930, Math.min(1, pop(t, S.aroma + .1, .45)), PALE[0], PALE[1], .8, t);
  [['rose', TX.rose, T.rosa, 200, 640], ['jasmine', TX.jasmine, T.gel, 880, 640], ['peach', TX.peach, T.pes, 540, 1360]].forEach(([f, n, a, x, y]) => aromaDisc(f, x, y, pop(t, a - .3, .45), n, { r: 100 })); }
function shDry(t) { bgPaper(t, .15); glass(380, 900, Math.min(1, pop(t, S.dry + .1, .45)), PALE[0], PALE[1], .8, t); sugarNo(780, 820, 120, pop(t, S.dry + .25, .45), pop(t, T.sec - .2, .4));
  tag(TX.dry, 780, 1030, pop(t, T.sec - .1, .45), true, 54); sparkle(380, 760, seg(t, T.sor - .4, T.sor + .5), 12, 160); }
function shSalta(t) { sea(false); if (!AM) return; const M = AM.ar, [ax, ay] = M.pt.ac, [sx0, sy0] = M.pt.salta, gk = io(seg(t, T.sal - .4, T.sal + .3));
  const [cx, cy, s] = camEase([[0, ax, ay - 40, 1.05], [T.sal - .5, sx0 - 10, sy0 + 40, 3.2]], t);
  drawMap(M, s, cx, cy, [...['CHL', 'BOL', 'PRY', 'BRA', 'URY', 'PER'].map((k) => [k, K.land2, '#b49a6c', 2]), ['ARG', K.land, '#8a6a3a', 3], ['ARG/Salta', `rgba(140,42,79,${.08 + .36 * gk})`, `rgba(94,18,48,${.3 + .6 * gk})`, 2.5]]);
  const [px, py] = mapAt(M, 'salta', s, cx, cy), [qx, qy] = mapAt(M, 'cafayate', s, cx, cy); pin(px, py, pop(t, T.sal - .2, .4)); tag(TX.salta, px + 120, py - 50, pop(t, T.sal - .1, .4), true, 44);
  pin(qx, qy, pop(t, T.caf - .3, .4)); tag(TX.cafayate, qx - 40, qy + 80, pop(t, T.caf - .2, .4), true, 42); flagAR(540, 400, 140, pop(t, S.salta + .1, .45)); vignette(); }
function shAlt(t) { bgPaper(t, .1); altitude(560, 960, 1.0, pop(t, S.alt + .1, .5), io(seg(t, S.alt + .3, T.tre + .2)), t);
  tag(TX.m3000, 760, 470, pop(t, T.tre - .2, .45), true, 60); tag(TX.high, 540, 1380, pop(t, T.alt - .35, .45), false, 42); }
function shSun(t) { bgPaper(t, .1); const dk = pop(t, S.sun + .05, .45), nk = pop(t, T.not - .35, .45);
  if (dk > 0) { c.save(); c.globalAlpha = Math.min(1, dk); const g = c.createLinearGradient(0, 300, 0, 1150); g.addColorStop(0, '#fbe3a0'); g.addColorStop(1, '#f3c770'); c.fillStyle = g; rr(60, 330, 450, 800, 40); c.fill(); c.restore(); sun(285, 600, 86 * Math.min(1, pop(t, T.sole - .3, .45)), t); }
  if (nk > 0) { c.save(); c.globalAlpha = Math.min(1, nk); const g = c.createLinearGradient(0, 300, 0, 1150); g.addColorStop(0, '#0f1730'); g.addColorStop(1, '#22325a'); c.fillStyle = g; rr(570, 330, 450, 800, 40); c.fill();
    c.fillStyle = '#f1e7c4'; c.beginPath(); c.arc(795, 600, 66, 0, 7); c.fill(); c.fillStyle = '#16203c'; c.beginPath(); c.arc(825, 580, 58, 0, 7); c.fill();
    c.fillStyle = '#fff'; for (let i = 0; i < 16; i++) { c.globalAlpha = Math.min(1, nk) * (.4 + .6 * Math.abs(Math.sin(t * 1.4 + i))); c.beginPath(); c.arc(610 + rnd(i) * 370, 380 + rnd(i + 9) * 680, 2 + rnd(i + 3) * 2, 0, 7); c.fill(); } c.restore(); snowflake(795, 860, 34, Math.min(1, nk), '#bcd8f0'); }
  tag(TX.sun, 285, 1040, pop(t, T.sole - .2, .45), true, 42); tag(TX.cold, 795, 1040, nk, false, 42); glass(540, 1300, .5 * Math.min(1, pop(t, T.fre - .6, .45)), PALE[0], PALE[1], .8, t); }
function shFood(t) { bgPaper(t, .15); empanadas(470, 980, 1.15, pop(t, S.food + .1, .5)); glass(880, 860, .6 * Math.min(1, pop(t, S.food + .3, .45)), PALE[0], PALE[1], .8, t);
  tag(TX.spicy, 540, 460, pop(t, T.spz - .3, .45), true, 48); tag(TX.emp, 470, 1260, pop(t, T.emp - .3, .45), true, 50); }
function shPay(t) { topShade(.55); bottomShade(.55);   // footage: a starry sky over the mountains
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .3); }
SH = [[0, shHook, 0, 1], [S.born - .05, shBorn, 0, 1], [S.aroma - .05, shAroma, 0, 1], [S.dry - .05, shDry, 0, 1], [S.salta - .05, shSalta, 0, 1], [S.alt - .05, shAlt, 0, 1],
  [S.sun - .05, shSun, 0, 1], [S.food - .05, shFood, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
