/* Reel "Montepulciano: the town and the grape" (Dec 2026) — uses kit.js, uses art.js. The Montepulciano grape is grown in central Italy
   (Abruzzo, Marche, Molise, Lazio, Umbria, Apulia); after Sangiovese it is Italy's second most widely dispersed indigenous variety; not to
   be confused with Vino Nobile di Montepulciano, the Tuscan wine named after the town and made mainly from Sangiovese; the grape is not
   grown around the town itself; its name refers to the Montepulciano area but its origin is more likely in Abruzzo; the idea that it is
   Sangiovese is contradicted by ampelography and DNA profiling; deep colour, moderately low acidity, soft tannins; late ripening, so rare in
   the north; "Cerasuolo" is the pink wine made by a short maceration (Wikipedia, "Montepulciano (grape)"). Map from Natural Earth (public
   domain); everything else is drawn. */
'use strict';
kitScenes(['hook', 'grape', 'nobile', 'origin', 'dna', 'rank', 'style', 'late', 'rose', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-with-magnifying-glass-behind-wine-books.webp'], ['map', 'tools/social/pilot/montepulcianomap.js']]);
let MM = null; KIT.after = () => { MM = mapP(window.MONTEPULCIANOMAP); };
const T = {
  mp1: wordT(LI('hook'), 'montepulciano', .45), cre: wordT(LI('hook'), 'cresce', .97),
  cen: wordT(LI('grape'), 'centro', .5), abr: wordT(LI('grape'), 'dellabruzzo', .97),
  nob: wordT(LI('nobile'), 'nobile', .1), pae: wordT(LI('nobile'), 'paese', .45), tos: wordT(LI('nobile'), 'toscana', .6), san: wordT(LI('nobile'), 'sangiovese', .97),
  ric: wordT(LI('origin'), 'richiama', .3), nat: wordT(LI('origin'), 'nata', .8), ab2: wordT(LI('origin'), 'abruzzo', .97),
  sg: wordT(LI('dna'), 'sangiovese', .3), dna: wordT(LI('dna'), 'dna', .97),
  s3: wordT(LI('rank'), 'sangiovese', .2), dif: wordT(LI('rank'), 'diffusa', .8),
  col: wordT(LI('style'), 'colore', .25), mor: wordT(LI('style'), 'morbidi', .6), bas: wordT(LI('style'), 'bassa', .97),
  tar: wordT(LI('late'), 'tardi', .3), nor: wordT(LI('late'), 'nord', .8),
  mac: wordT(LI('rose'), 'macerazione', .3), ros: wordT(LI('rose'), 'rosato', .6), cil: wordT(LI('rose'), 'ciliegia', .8), cer: wordT(LI('rose'), 'cerasuolo', .97),
  p2: wordT(LI('pay'), 'due', .55),
};
const MON = ['#3a1440', '#12041a'], SAN = ['#5a1a3a', '#1e0612'], DEEP = ['#5a0a3a', '#1a0212'], NOB = ['#8a1a2a', '#3a0810'], ROSE = ['#f58a98', '#d64560'], GREEN = ['#a8c070', '#6a8a3a'];
/* ---------- drawings ---------- */
function mbunch(x, y, s, k, t, n = 3, cols = MON) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(0, 0, 1, cols, Math.sin(t * .8 + n) * .03, n); c.restore(); }
function town(x, y, s, k) {   // a hill town: a hill, houses and a tower (generic)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#9ab86a'; c.beginPath(); c.ellipse(0, 150, 260, 120, 0, Math.PI, 0); c.fill();
  [[-150, 40, 70, 90, '#d9a46a'], [-80, 10, 80, 120, '#e2b37a'], [10, -10, 70, 140, '#d39a5e'], [90, 20, 80, 110, '#e8bd86'], [-20, 60, 90, 80, '#cf9258']].forEach(([a, b, w, h, col]) => {
    c.fillStyle = col; c.fillRect(a, b - h + 90, w, h); c.fillStyle = '#a8442a'; c.beginPath(); c.moveTo(a - 8, b - h + 90); c.lineTo(a + w / 2, b - h + 60); c.lineTo(a + w + 8, b - h + 90); c.fill();
    c.fillStyle = 'rgba(70,40,20,.45)'; c.fillRect(a + w * .3, b - h + 115, 12, 18); });
  c.fillStyle = '#c98a50'; c.fillRect(30, -190, 50, 200); c.fillStyle = '#a8442a'; c.fillRect(24, -205, 62, 20); c.fillStyle = 'rgba(70,40,20,.45)'; c.fillRect(48, -150, 14, 26); c.restore(); }
function card(x, y, lab, k, t, hot = false, n = 3, cols = MON) {
  if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 18; c.fillStyle = hot ? K.wine : K.foam; rr(-170, -130, 340, 260, 26); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = K.gold; c.lineWidth = 4; c.stroke(); grapes(0, -32, .34, cols, 0, n); fitTxt(lab, 0, 86, 40, 300, { serif: true, w: 800, col: hot ? K.foam : K.wine }); c.restore(); }
function block(x, y, w, h, k, num) { if (k <= 0) return; const hh = h * io(Math.min(1, k)); c.save(); c.fillStyle = num === '1' ? '#c9a646' : '#b8b8c0'; rr(x - w / 2, y - hh, w, hh, 14); c.fill();
  if (hh > 80) txt(num, x, y - hh + 70, 80, { serif: true, w: 800, col: '#fffaf0' }); c.restore(); }
function feather(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(-.5); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#efe6d6'; c.beginPath(); c.moveTo(0, -120); c.quadraticCurveTo(70, -20, 0, 120); c.quadraticCurveTo(-70, -20, 0, -120); c.fill();
  c.strokeStyle = '#b8a888'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, -110); c.lineTo(0, 150); c.stroke(); c.lineWidth = 2; for (let i = 0; i < 9; i++) { const yy = -90 + i * 22; c.beginPath(); c.moveTo(0, yy); c.lineTo(-40 + Math.abs(i - 4) * 5, yy - 16); c.moveTo(0, yy); c.lineTo(40 - Math.abs(i - 4) * 5, yy - 16); c.stroke(); } c.restore(); }
function drop(x, y, r, k, col) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = col; c.beginPath(); c.moveTo(0, -r * 1.4); c.bezierCurveTo(r * .9, -r * .3, r, r * .9, 0, r); c.bezierCurveTo(-r, r * .9, -r * .9, -r * .3, 0, -r * 1.4); c.fill();
  c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(-r * .35, -r * .1, r * .14, r * .3, .3, 0, 7); c.fill(); c.restore(); }
function lowBar(x, y, w, v, k, col) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x - w / 2, y - 26, w, 52, 26); c.fill(); c.fillStyle = col; rr(x - w / 2, y - 26, Math.max(52, w * v), 52, 26); c.fill(); c.restore(); }
function vatP(x, y, s, k, t, u) {   // an open vat: the must turns pink while the skins sit in it for a short time
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#8a6a3a'; rr(-200, -160, 400, 330, 26); c.fill();
  c.fillStyle = lerpC('#f2e6b0', ROSE[0], u); rr(-180, -120, 360, 270, 18); c.fill();
  for (let i = 0; i < 18; i++) { c.fillStyle = i % 2 ? '#3a1440' : '#5a2050'; c.beginPath(); c.ellipse(-160 + rnd(i) * 320, -100 + rnd(i + 5) * 60 + Math.sin(t * 2 + i) * 5, 15, 9, rnd(i + 2) * 3, 0, 7); c.fill(); } c.restore(); }
function lerpC(a, b, u) { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], u))).join(',')})`; }
function northSign(x, y, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); disc(0, 0, 110); arrowLine(0, 60, 0, -60, 1, K.wine, 12); txt('N', 0, 95, 44, { serif: true, w: 800, col: K.wine }); c.restore(); snowflake(x + 110, y - 100, 26 * Math.min(1, k), Math.min(1, k), '#8fb4d0'); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 92); mbunch(290, 1060, 1.0, pop(t, .35, .5), t, 4); tag(TX.uva, 290, 1350, pop(t, .5, .45), false, 40);
  town(800, 1150, .95, pop(t, T.cre - 1.1, .45)); tag(TX.paese, 800, 1350, pop(t, T.cre - .95, .45), false, 40);
  const ka = seg(t, T.cre - .5, T.cre); if (ka > 0) arrowLine(430, 1060, lerp(430, 610, ka), 1060, 1, K.gold, 9); crossX(520, 1060, 44, pop(t, T.cre - .15, .4)); }
function centre(t) { if (!MM) return null; const M = MM.ci, s = 1.0, cx = 500, cy = 408; return { M, s, cx, cy }; }
const BASE = [['HRV', K.land2, '#b49a6c', 2], ['SMR', K.land2, '#b49a6c', 1], ['ITA', K.land, '#8a6a3a', 2]];
const REG = ['Toscana', 'Umbria', 'Lazio', 'Marche', 'Molise', 'Emilia-Romagna', 'Campania', 'Apulia'].map((r) => ['ITA:' + r, null, 'rgba(138,106,58,.5)', 1.5]);
function shGrape(t) { sea(false); const m = centre(t); if (!m) return; const { M, s, cx, cy } = m, kc = seg(t, T.cen - .5, T.cen), ka = seg(t, T.abr - .5, T.abr);
  drawMap(M, s, cx, cy, [...BASE, ...REG, ...['Toscana', 'Umbria', 'Marche', 'Lazio', 'Molise'].map((r) => ['ITA:' + r, `rgba(201,166,70,${.22 * kc})`, null, 0]), ['ITA:Abruzzo', `rgba(140,42,79,${.12 + .45 * ka})`, K.wine, 2.5]]);
  const [px, py] = mapAt(M, 'pescara', s, cx, cy); mbunch(px - 90, py + 60, .5, pop(t, T.abr - .45, .45), t, 3); tag(TX.abr, px - 90, py - 70, pop(t, T.abr - .3, .45), true, 38);
  tag(TX.grape, 540, 1470, pop(t, S.grape + .2, .45), true, 44); vignette(); }
function shNobile(t) { sea(false); const m = centre(t); if (!m) return; const { M, s, cx, cy } = m, kt = seg(t, T.tos - .5, T.tos);
  drawMap(M, s, cx, cy, [...BASE, ...REG, ['ITA:Toscana', `rgba(201,166,70,${.08 + .25 * kt})`, '#8a6a3a', 2], ['ITA/Siena', `rgba(201,166,70,${.15 + .35 * kt})`, K.wine, 2], ['ITA:Abruzzo', 'rgba(140,42,79,.18)', 'rgba(140,42,79,.6)', 2]]);
  const [x, y] = mapAt(M, 'montepulciano', s, cx, cy), kp = pop(t, S.nobile + .05, .45); if (kp > 0) { pin(x, y, kp); tag('Montepulciano', x + 10, y - 92, kp, true, 34); }
  glass(230, 1180, .55 * Math.min(1.05, pop(t, T.san - .7, .45)), NOB[0], NOB[1], .55, t); tag(TX.nobile, 540, 1470, pop(t, T.san - .4, .45), true, 44); vignette(); }
function shOrigin(t) { sea(false); const m = centre(t); if (!m) return; const { M, s, cx, cy } = m, ka = seg(t, T.nat - .4, T.ab2);
  drawMap(M, s, cx, cy, [...BASE, ...REG, ['ITA/Siena', 'rgba(201,166,70,.3)', 'rgba(140,42,79,.5)', 1.5], ['ITA:Abruzzo', `rgba(140,42,79,${.12 + .45 * ka})`, K.wine, 2.5]]);
  const [x, y] = mapAt(M, 'montepulciano', s, cx, cy); pin(x, y, 1); tag('Montepulciano', x + 10, y - 92, 1, true, 34); const kr = seg(t, T.ric, T.nat);
  if (kr > 0) { c.save(); cam(cx, cy, s); goldRoute([M.pt.montepulciano, [(M.pt.montepulciano[0] + M.pt.pescara[0]) / 2, Math.min(M.pt.montepulciano[1], M.pt.pescara[1]) - 120], [M.pt.pescara[0] - 60, M.pt.pescara[1] + 20]], kr, s); c.restore(); }
  const [px, py] = mapAt(M, 'pescara', s, cx, cy); qmark(px - 40, py - 120, 44, pop(t, T.ab2 - .4, .4)); tag(TX.origin, 540, 1470, pop(t, T.nat - .3, .45), true, 46); vignette(); }
function shDna(t) { bgPaper(t, .1); const kh = pop(t, S.dna + .05, .45); if (kh > 0) { c.save(); c.globalAlpha = Math.min(1, kh); helix(540, 620, 2.2, t); c.restore(); }
  card(290, 1080, 'Montepulciano', pop(t, S.dna + .1, .45), t, true, 4); card(790, 1080, 'Sangiovese', pop(t, T.sg - .3, .45), t, false, 2, SAN); neq(540, 1080, 56, pop(t, T.sg + .1, .4));
  tag(TX.dna, 540, 1420, pop(t, T.dna - .35, .45), true, 46); }
function shRank(t) { bgPaper(t, .12); const k1 = pop(t, S.rank + .05, .5), k2 = pop(t, T.dif - .6, .5);
  block(600, 1380, 300, 420, k1, '1'); block(300, 1380, 300, 280, k2, '2'); mbunch(600, 860, .55, k1, t, 2, SAN); tag('Sangiovese', 600, 1270, pop(t, T.s3 - .2, .45), false, 34);
  mbunch(300, 1000, .55, k2, t, 4); tag('Montepulciano', 300, 1300, k2, true, 32); if (t > T.dif - .3) for (let i = 0; i < 5; i++) sparkle(300 + (rnd(i) - .5) * 300, 980 + (rnd(i + 2) - .5) * 260, seg(t, T.dif - .3 + i * .08, T.dif + .7), 8, 60);
  tag(TX.rank, 540, 470, pop(t, T.dif - .35, .45), true, 44); }
function shStyle(t) { bgPaper(t, .1); glass(290, 1150, 1.0 * Math.min(1.05, pop(t, S.style + .05, .45)), DEEP[0], DEEP[1], .6, t);
  drop(790, 640, 70, pop(t, T.col - .4, .45), DEEP[0]); tag(TX.color, 790, 780, pop(t, T.col - .3, .45), false, 34);
  feather(790, 980, .8, pop(t, T.mor - .45, .45)); tag(TX.tann, 790, 1120, pop(t, T.mor - .35, .45), false, 34);
  lowBar(790, 1270, 300, .3, pop(t, T.bas - .5, .45), K.wine); tag(TX.acid, 790, 1360, pop(t, T.bas - .4, .45), false, 34); }
function shLate(t) { bgPaper(t, .14); sun(880, 560, 62, t); const u = io(seg(t, S.late, T.nor)); mbunch(320, 1000, 1.1, pop(t, S.late + .05, .45), t, 4, [lerpC(GREEN[0], MON[0], u), lerpC(GREEN[1], MON[1], u)]);
  const kh = pop(t, S.late + .15, .45); if (kh > 0) { c.save(); c.globalAlpha = Math.min(1, kh); hourglass(760, 880, .9 * Math.min(kh, 1.05), seg(t, S.late, S.rose)); c.restore(); }
  tag(TX.late, 540, 470, pop(t, T.tar - .35, .45), true, 46); northSign(760, 1230, pop(t, T.nor - .35, .45)); tag(TX.north, 540, 1470, pop(t, T.nor - .2, .45), true, 46); }
function shRose(t) { bgPaper(t, .12); vatP(320, 1060, .95, pop(t, S.rose + .05, .45), t, io(seg(t, T.mac - .2, T.ros))); tag(TX.mac, 320, 1330, pop(t, T.mac - .25, .45), false, 34);
  aromaDisc('cherry', 790, 680, pop(t, T.cil - .45, .45), null, { r: 105 }); const kg = pop(t, S.rose + .15, .45), ug = io(seg(t, T.ros - .5, T.ros + .1)), zg = .85 * Math.min(1.05, kg);   // the glass waits empty, then fills pink
  if (kg > 0) { if (ug > 0) glass(790, 1150, zg, ROSE[0], ROSE[1], .55 * ug, t); else glass(790, 1150, zg, 'rgba(0,0,0,0)', 'rgba(0,0,0,0)', 0, t); } tag(TX.rose, 790, 1440, pop(t, T.cer - .35, .45), true, 48); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(380, 1250, .85, DEEP[0], DEEP[1], .6, t); glass(700, 1250, .85, NOB[0], NOB[1], .55, t + 1);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.grape - .05, shGrape, 0, 0], [S.nobile - .05, shNobile, 0, 0], [S.origin - .05, shOrigin, 0, 0], [S.dna - .05, shDna, 0, 1], [S.rank - .05, shRank, 0, 1],
  [S.style - .05, shStyle, 0, 1], [S.late - .05, shLate, 0, 1], [S.rose - .05, shRose, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
