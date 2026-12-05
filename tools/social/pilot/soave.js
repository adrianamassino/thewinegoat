/* Reel "Soave: the white named after its town" (Dec 2026) — uses kit.js, uses art.js. Soave (Veneto): DOC since 1968; at least 70%
   Garganega; the classico zone first delimited in 1927, around Soave and Monteforte d'Alpone; in 1931 Soave and Chianti were the first
   zones in Italy recognised by Royal Decree as able to produce fine wines; soils with much limestone to the west (near Soave), decomposed
   volcanic rock to the east (near Monteforte); Soave Superiore DOCG created in 2001 for the 2002 vintage; Recioto di Soave DOCG since 1998
   (Wikipedia, "Soave (wine)"). Map and lakes from Natural Earth (public domain); everything else is drawn (no emblems, no coats of arms). */
'use strict';
kitScenes(['hook', 'doc', 'grape', 'classico', 'y1931', 'soils', 'sup', 'recioto', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-riding-scooter-with-grape-basket.webp'], ['map', 'tools/social/pilot/soavemap.js']]);
let VM = null; KIT.after = () => { VM = mapP(window.SOAVEMAP); };
const T = {
  ven: wordT(LI('hook'), 'veneto', .1), pae: wordT(LI('hook'), 'paese', .6), soa: wordT(LI('hook'), 'soave', .95),
  y68: wordT(LI('doc'), '1968', .8),
  p70: wordT(LI('grape'), '70', .3), gar: wordT(LI('grape'), 'garganega', .95),
  cla: wordT(LI('classico'), 'classica', .12), y27: wordT(LI('classico'), '1927', .4), col: wordT(LI('classico'), 'colline', .6), mon: wordT(LI('classico'), 'monteforte', .85),
  y31: wordT(LI('y1931'), '1931', .1), chi: wordT(LI('y1931'), 'chianti', .3), dec: wordT(LI('y1931'), 'decreto', .65), pre: wordT(LI('y1931'), 'pregiati', .97),
  ove: wordT(LI('soils'), 'ovest', .1), cal: wordT(LI('soils'), 'calcare', .45), est: wordT(LI('soils'), 'est', .6), vul: wordT(LI('soils'), 'vulcanica', .97),
  sup: wordT(LI('sup'), 'superiore', .3), dg: wordT(LI('sup'), 'docg', .55), y02: wordT(LI('sup'), '2002', .97),
  rec: wordT(LI('recioto'), 'recioto', .2), dol: wordT(LI('recioto'), 'dolce', .45), y98: wordT(LI('recioto'), '1998', .97),
  p2: wordT(LI('pay'), 'paese', .9),
};
const GAR = ['#eef0b0', '#b4ae52'], WHITE = ['#f6eeb0', '#dccb70'], GOLD = ['#f0c860', '#b07a1a'], DRY = ['#d8b860', '#8a6420'];
/* ---------- drawings ---------- */
function merlons(x0, x1, y, h) {   // swallow-tail battlements along a wall top, from x0 to x1 at height y
  for (let x = x0; x < x1 - 20; x += 46) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - h); c.lineTo(x + 10, y - h * .65); c.lineTo(x + 20, y - h); c.lineTo(x + 30, y - h); c.lineTo(x + 30, y); c.closePath(); c.fill(); } }
function castleHill(x, y, s, k, t) {   // a walled hilltop castle with swallow-tail battlements and a keep, vines on the slopes (drawn, generic); (x, y) the foot of the hill
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  c.fillStyle = '#a9b878'; c.beginPath(); c.moveTo(-520, 0); c.bezierCurveTo(-300, -40, -160, -260, 0, -270); c.bezierCurveTo(160, -260, 300, -40, 520, 0); c.closePath(); c.fill();
  c.strokeStyle = '#7d8d4c'; c.lineWidth = 6; for (let i = -7; i <= 7; i++) { if (Math.abs(i) < 2) continue; c.beginPath(); c.moveTo(i * 66, -4); c.lineTo(i * 40, -150 + Math.abs(i) * 18); c.stroke(); }
  c.fillStyle = '#d8c8a6'; c.beginPath(); c.moveTo(-330, -70); c.lineTo(-150, -230); c.lineTo(-150, -200); c.lineTo(-330, -40); c.closePath(); c.fill(); c.beginPath(); c.moveTo(330, -70); c.lineTo(150, -230); c.lineTo(150, -200); c.lineTo(330, -40); c.closePath(); c.fill();
  c.fillRect(-170, -330, 340, 90); merlons(-170, 170, -330, 34); c.fillRect(-60, -470, 120, 160); merlons(-60, 60, -470, 34); [[-330, -150], [330, -150]].forEach(([tx]) => { c.fillRect(tx - 30, -150, 60, 100); merlons(tx - 30, tx + 30, -150, 26); });
  c.fillStyle = '#6a5440'; rr(-26, -300, 52, 60, [26, 26, 0, 0]); c.fill(); [-110, 110].forEach((wx) => { rr(wx - 10, -306, 20, 34, 10); c.fill(); }); rr(-12, -440, 24, 40, 12); c.fill(); c.restore(); }
function wbottle(x, y, s, k, word) { bottleB(x, y, s, k, { glass: '#b9c48a', label: '#f4ecd6', band: K.gold }); if (k > 0 && word) { c.save(); c.translate(x, y); c.scale(s * Math.min(k, 1.05), s * Math.min(k, 1.05)); fitTxt(word, 0, 70, 30, 120, { serif: true, w: 800, col: K.ink }); c.restore(); } }
function meterH(x, y, w, v, k, col, ticks) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x, y - 34, w, 68, 34); c.fill(); c.fillStyle = col; rr(x, y - 34, Math.max(68, w * v), 68, 34); c.fill();
  if (ticks) ticks.forEach(([u, s]) => { c.fillStyle = K.bronze; c.fillRect(x + w * u - 2, y + 38, 4, 16); txt(s, x + w * u, y + 78, 30, { w: 800, col: K.bronze }); }); c.restore(); }
function scroll(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 22; c.shadowOffsetY = 8;
  c.fillStyle = '#efe0b8'; rr(-220, -260, 440, 520, 18); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = '#e2cf9c'; rr(-240, -280, 480, 44, 22); c.fill(); rr(-240, 236, 480, 44, 22); c.fill();
  c.fillStyle = 'rgba(90,60,30,.45)'; for (let i = 0; i < 8; i++) { rr(-170, -200 + i * 46, 340 - (i % 3) * 50, 12, 6); c.fill(); } c.fillStyle = '#9a1e2a'; c.beginPath(); c.arc(130, 180, 44, 0, 7); c.fill(); c.fillStyle = '#7a1420'; c.beginPath(); c.arc(130, 180, 28, 0, 7); c.fill(); c.restore(); }
function soilSplit(y0, k, t, kl, kr) {   // the ground in section: limestone with shells to the west (left), dark volcanic rock to the east (right)
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const h = 560;
  c.fillStyle = '#e8dfc8'; c.fillRect(0, y0, 540, h); c.fillStyle = 'rgba(160,140,100,.35)'; for (let i = 0; i < 26; i++) { const px = 30 + rnd(i) * 480, py = y0 + 40 + rnd(i + 4) * (h - 80); c.beginPath(); c.ellipse(px, py, 18 + rnd(i + 2) * 22, 8 + rnd(i + 3) * 8, rnd(i + 6), 0, 7); c.fill(); }
  c.strokeStyle = 'rgba(140,110,70,.7)'; c.lineWidth = 3; for (let i = 0; i < 6; i++) { const px = 70 + rnd(i + 11) * 400, py = y0 + 70 + rnd(i + 13) * (h - 140); c.beginPath(); for (let a = 0; a < 12; a += .3) { const r = 2 + a * 1.6; c.lineTo(px + Math.cos(a) * r, py + Math.sin(a) * r); } c.stroke(); }
  c.fillStyle = '#3a3a40'; c.fillRect(540, y0, 540, h); c.strokeStyle = 'rgba(20,20,24,.6)'; c.lineWidth = 4; for (let i = 0; i < 9; i++) { const px = 560 + i * 58; c.beginPath(); c.moveTo(px, y0); c.lineTo(px + 6, y0 + h); c.stroke(); }
  c.fillStyle = 'rgba(120,110,120,.4)'; for (let i = 0; i < 30; i++) { c.beginPath(); c.arc(560 + rnd(i + 20) * 500, y0 + 20 + rnd(i + 30) * (h - 40), 4 + rnd(i) * 6, 0, 7); c.fill(); }
  c.fillStyle = '#8fae5e'; c.fillRect(0, y0 - 26, W, 30); c.fillStyle = '#5d7d38'; for (let x = 20; x < W; x += 54) { c.beginPath(); c.arc(x, y0 - 30, 12, 0, 7); c.fill(); }
  c.restore(); tag('ovest · calcare', 270, y0 + 120, kl, false, 36); tag('est · roccia vulcanica', 810, y0 + 120, kr, true, 34); }
function rack(x, y, s, k, t) {   // grapes drying on a rack (appassimento): bunches laid on a slatted frame
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#a8804a'; c.fillRect(-300, 0, 600, 22); c.fillRect(-280, 22, 18, 120); c.fillRect(262, 22, 18, 120);
  c.fillStyle = '#c89a5a'; for (let i = 0; i < 9; i++) c.fillRect(-290 + i * 70, -6, 50, 10); for (let i = 0; i < 5; i++) grapes(-240 + i * 120, -64, .5, DRY, (i % 2 ? .2 : -.2), i); c.restore(); }
function dessertGlass(x, y, s, k, t, cols) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.save(); c.beginPath(); c.moveTo(-70, -150); c.bezierCurveTo(-80, -40, -50, 20, 0, 26); c.bezierCurveTo(50, 20, 80, -40, 70, -150); c.closePath(); c.clip();
  const g = c.createLinearGradient(0, -90, 0, 26); g.addColorStop(0, cols[0]); g.addColorStop(1, cols[1]); c.fillStyle = g; c.fillRect(-90, -80 + Math.sin(t * 2) * 2, 180, 120); c.restore(); c.strokeStyle = 'rgba(120,110,90,.6)'; c.lineWidth = 4;
  c.beginPath(); c.moveTo(-70, -150); c.bezierCurveTo(-80, -40, -50, 20, 0, 26); c.bezierCurveTo(50, 20, 80, -40, 70, -150); c.stroke(); c.fillStyle = 'rgba(230,225,210,.9)'; rr(-5, 24, 10, 100, 4); c.fill(); c.beginPath(); c.ellipse(0, 128, 56, 12, 0, 0, 7); c.fill(); c.restore(); }
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); castleHill(480, 1330, 1.0, pop(t, .3, .55), t); fadeB(1330, 1480); glass(880, 1300, .72 * Math.min(1.05, pop(t, T.soa - .45, .45)), WHITE[0], WHITE[1], .5, t); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); }
function shDoc(t) { bgPaper(t, .12); wbottle(380, 1080, 1.15, pop(t, S.doc + .05, .45), 'Soave'); stamp(TX.doc, 770, 860, pop(t, T.y68 - .35, .4), -.08); grapes(760, 1180, .6 * Math.min(1.05, pop(t, S.doc + .2, .45)), GAR, .05, 2); }
function shGrape(t) { bgPaper(t, .1); grapes(540, 780, .95 * Math.min(1.05, pop(t, S.grape + .05, .45)), GAR, Math.sin(t) * .03, 4); meterH(140, 1130, 800, .7 * io(seg(t, S.grape + .15, T.p70 + .5)), pop(t, S.grape + .1, .45), K.gold, [[.7, '70%']]);
  tag(TX.grape, 540, 1340, pop(t, T.gar - .35, .45), true, 40); }
function shClassico(t) { sea(false); if (!VM) return; const M = VM.vr, [cx, cy, s] = camEase([[0, 560, 560, 1.15], [T.col - .3, 470, 560, 1.9]], t);
  const lakes = Object.keys(M.P).filter((k) => k.startsWith('lake:')).map((k) => [k, '#b8d2de', '#7fa6b8', 1.5]);
  drawMap(M, s, cx, cy, [['ITA', K.land2, '#8a6a3a', 2], ['ITA:Veneto', K.land, '#8a6a3a', 2], ['ITA/Verona', 'rgba(140,42,79,.12)', K.wine, 2.5], ['ITA/Vicenza', null, 'rgba(138,106,58,.45)', 1.5], ...lakes]);
  [['verona', 'Verona', 46], ['vicenza', 'Vicenza', 46]].forEach(([p, n, dy]) => { const [x, y] = mapAt(M, p, s, cx, cy); disc(x, y, 10); tag(n, x, y + dy, 1, false, 30); });
  let [x, y] = mapAt(M, 'soave', s, cx, cy), k = pop(t, S.classico + .3, .45); if (k > 0) { pin(x, y, k); tag('Soave', x - 30, y - 96, k, true, 36); }
  [x, y] = mapAt(M, 'monteforte', s, cx, cy); k = pop(t, T.mon - .4, .45); if (k > 0) { pin(x, y, k); tag('Monteforte d’Alpone', x + 60, y + 74, k, true, 32); }
  calendarPage(860, 560, .42, pop(t, T.y27 - .45, .45), '1927', ''); tag(TX.classico, 540, 1470, pop(t, T.cla - .2, .45), true, 36); vignette(); }
function shY1931(t) { bgPaper(t, .12); scroll(400, 1020, 1.0, pop(t, S.y1931 + .05, .45)); calendarPage(830, 620, .45, pop(t, T.y31 - .4, .45), '1931', '');
  tag('Soave', 800, 980, pop(t, T.y31 + .2, .45), true, 40); tag('Chianti', 800, 1080, pop(t, T.chi - .3, .45), true, 40); laurel(800, 1040, .55, pop(t, T.pre - .6, .45)); tag(TX.y1931, 540, 1440, pop(t, T.dec - .3, .45), false, 36); }
function shSoils(t) { bgPaper(t, .1); soilSplit(860, pop(t, S.soils + .05, .45), t, pop(t, T.cal - .35, .45), pop(t, T.vul - .5, .45)); fadeB(1330, 1440);
  const k = pop(t, S.soils + .1, .45); if (k > 0) { arrowLine(540, 640, 300, 640, Math.min(1, k), K.wine, 8); arrowLine(540, 640, 780, 640, Math.min(1, k), K.wine, 8); txt('O', 250, 642, 48, { serif: true, w: 800, col: K.wine }); txt('E', 830, 642, 48, { serif: true, w: 800, col: K.wine }); } }
function shSup(t) { bgPaper(t, .12); wbottle(380, 1080, 1.15, pop(t, S.sup + .05, .45), 'Superiore'); stamp('DOCG', 770, 1100, pop(t, T.dg - .3, .4), -.08); calendarPage(770, 680, .5, pop(t, T.y02 - .5, .45), '2002', 'vendemmia');
  tag(TX.sup, 540, 1440, pop(t, T.sup - .2, .45), true, 36); }
function shRecioto(t) { bgPaper(t, .12); rack(540, 760, 1.15, pop(t, S.recioto + .05, .45), t); dessertGlass(380, 1210, 1.45, pop(t, T.dol - .4, .45), t, GOLD); stamp('DOCG 1998', 780, 1180, pop(t, T.y98 - .5, .4), -.08);
  tag(TX.recioto, 540, 1440, pop(t, T.rec - .2, .45), true, 36); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); c.save(); c.globalAlpha = .55; castleHill(540, 1500, .9, 1, t); c.restore(); glass(540, 1330, .8, WHITE[0], WHITE[1], .5, t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.doc - .05, shDoc, 0, 1], [S.grape - .05, shGrape, 0, 1], [S.classico - .05, shClassico, 0, 0], [S.y1931 - .05, shY1931, 0, 1], [S.soils - .05, shSoils, 0, 1],
  [S.sup - .05, shSup, 0, 1], [S.recioto - .05, shRecioto, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
