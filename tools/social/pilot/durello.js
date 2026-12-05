/* Reel "Lessini Durello: the sparkling wine of the hard-skinned grape" (Dec 2026) — uses kit.js, uses art.js. Lessini Durello DOC (1987):
   at least 85% Durella, a grape with thick skins and very high natural acidity, its name from 'dura' (hard); the Lessini Mountains north of
   Verona and Vicenza, 250–800 m, soils mostly volcanic basalt over limestone; tank (Martinotti) and traditional method; traditional method at
   least 24 months on the lees, Riserva at least 36 (Wine with Seth, "Lessini Durello DOC"). Map and lakes from Natural Earth (public
   domain); everything else is drawn (no emblems, no producer names). */
'use strict';
kitScenes(['hook', 'name', 'acid', 'where', 'soil', 'doc', 'grape', 'methods', 'lees', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-with-magnifying-glass-behind-wine-books.webp'], ['map', 'tools/social/pilot/durellomap.js']]);
let DM = null; KIT.after = () => { DM = mapP(window.DURELLOMAP); };
const T = {
  bdu: wordT(LI('hook'), 'dura', .7), dur: wordT(LI('hook'), 'durello', .97),
  dla: wordT(LI('name'), 'durella', .4), dra: wordT(LI('name'), 'dura', .97),
  spe: wordT(LI('acid'), 'spessa', .4), aci: wordT(LI('acid'), 'altissima', .97),
  les: wordT(LI('where'), 'lessini', .2), ver: wordT(LI('where'), 'verona', .5), vic: wordT(LI('where'), 'vicenza', .65), met: wordT(LI('where'), 'metri', .97),
  bas: wordT(LI('soil'), 'basalto', .75), vul: wordT(LI('soil'), 'vulcanico', .97),
  y87: wordT(LI('doc'), '1987', .9),
  p85: wordT(LI('grape'), 'l85', .5),
  mar: wordT(LI('methods'), 'martinotti', .3), aut: wordT(LI('methods'), 'autoclave', .5), cla: wordT(LI('methods'), 'classico', .97),
  m24: wordT(LI('lees'), '24', .4), ris: wordT(LI('lees'), 'riserva', .75), m36: wordT(LI('lees'), '36', .97),
  p2: wordT(LI('pay'), 'dura', .95),
};
const DUR = ['#e6ec9e', '#9aa440'], FIZZ = '#f0e4a0';
/* ---------- drawings ---------- */
function sparkBottle(x, y, s, k, o = {}) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(20,20,10,.4)'; c.shadowBlur = 26; c.shadowOffsetY = 10;
  c.fillStyle = '#2c3a26'; c.beginPath(); c.moveTo(-90, 260); c.lineTo(-90, -40); c.bezierCurveTo(-90, -120, -34, -140, -30, -210); c.lineTo(-30, -300); c.lineTo(30, -300); c.lineTo(30, -210); c.bezierCurveTo(34, -140, 90, -120, 90, -40); c.lineTo(90, 260); c.quadraticCurveTo(90, 280, 70, 280); c.lineTo(-70, 280); c.quadraticCurveTo(-90, 280, -90, 260); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = '#c9a646'; c.beginPath(); c.moveTo(-34, -306); c.lineTo(34, -306); c.lineTo(38, -160); c.lineTo(-38, -160); c.closePath(); c.fill(); c.fillStyle = '#f4ecd6'; rr(-78, 20, 156, 170, 12); c.fill(); c.strokeStyle = '#c9a646'; c.lineWidth = 4; rr(-70, 28, 140, 154, 9); c.stroke();
  if (o.word) fitTxt(o.word, 0, 104, 30, 124, { serif: true, w: 800, col: K.ink }); c.restore(); }
function thickBerry(x, y, r, k, t) {   // one berry cut in half: a thick skin ring around the pale pulp, two pips
  if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#8a9a38'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.fillStyle = '#eef0c0'; c.beginPath(); c.arc(0, 0, r * .72, 0, 7); c.fill();
  c.fillStyle = '#b8a060'; [[-r * .2, r * .1, .4], [r * .2, -r * .05, -.5]].forEach(([px, py, a]) => { c.save(); c.translate(px, py); c.rotate(a); c.beginPath(); c.ellipse(0, 0, r * .08, r * .16, 0, 0, 7); c.fill(); c.restore(); });
  c.strokeStyle = K.wine; c.lineWidth = 6; c.setLineDash([10, 8]); c.beginPath(); c.arc(0, 0, r * .86, -2.4, -1.2); c.stroke(); c.setLineDash([]); c.restore(); }
function meterH(x, y, w, v, k, col, ticks) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x, y - 34, w, 68, 34); c.fill(); c.fillStyle = col; rr(x, y - 34, Math.max(68, w * v), 68, 34); c.fill();
  if (ticks) ticks.forEach(([u, s]) => { c.fillStyle = K.bronze; c.fillRect(x + w * u - 2, y + 38, 4, 16); txt(s, x + w * u, y + 78, 30, { w: 800, col: K.bronze }); }); c.restore(); }
function basalt(y0, k, t) {   // dark volcanic basalt in columns under a strip of vines
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = '#3a3a42'; c.fillRect(0, y0, W, 520); for (let i = 0; i < 14; i++) { const x = i * 80 + (i % 2) * 10; c.fillStyle = i % 2 ? '#44444c' : '#34343c'; c.beginPath(); c.moveTo(x, y0); c.lineTo(x + 76, y0); c.lineTo(x + 70, y0 + 520); c.lineTo(x + 6, y0 + 520); c.closePath(); c.fill(); }
  c.strokeStyle = 'rgba(20,20,24,.7)'; c.lineWidth = 3; for (let j = 1; j < 5; j++) { c.beginPath(); for (let x = 0; x <= W; x += 40) c.lineTo(x, y0 + j * 100 + 10 * Math.sin(x / 50 + j)); c.stroke(); }
  c.fillStyle = '#86a556'; c.fillRect(0, y0 - 30, W, 34); c.fillStyle = '#5d7d38'; for (let x = 20; x < W; x += 54) { c.beginPath(); c.arc(x, y0 - 34, 13, 0, 7); c.fill(); } c.restore(); }
function bar(x, y, w, v, k, col, label, val) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.14)'; rr(x, y - 40, w, 80, 40); c.fill(); c.fillStyle = col; rr(x, y - 40, Math.max(80, w * v), 80, 40); c.fill();
  txt(label, x + 10, y - 66, 36, { w: 800, col: K.bronze, al: 'left' }); txt(val, x + Math.max(80, w * v) - 52, y + 3, 40, { w: 800, col: K.foam }); c.restore(); }
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .14); grapes(330, 1000, 1.0 * Math.min(1.05, pop(t, .3, .5)), DUR, Math.sin(t) * .03, 3); flute(760, 1240, 1.25, pop(t, T.dur - .5, .45), t, FIZZ); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 92); }
function shName(t) { bgPaper(t, .1); const k = pop(t, S.name + .05, .45); if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); txt('Durella', 540, 760, 190, { serif: true, w: 800, col: K.ink }); c.restore(); }
  const kd = pop(t, T.dra - .4, .45); if (kd > 0) { c.save(); c.globalAlpha = Math.min(1, kd); c.strokeStyle = K.wine; c.lineWidth = 10; rr(540 - 330, 650, 380, 220, 30); c.stroke(); txt('dura', 400, 1000, 110, { serif: true, w: 800, col: K.wine }); c.restore(); }
  grapes(780, 1180, .6 * Math.min(1.05, pop(t, S.name + .3, .45)), DUR, .1, 2); tag(TX.name, 540, 1420, pop(t, T.dra - .3, .45), true, 40); }
function shAcid(t) { bgPaper(t, .1); thickBerry(360, 880, 230, pop(t, S.acid + .05, .45), t); tag('buccia spessa', 360, 1180, pop(t, T.spe - .3, .45), true, 34);
  meterH(640, 880, 360, io(seg(t, T.spe, T.aci)), pop(t, T.spe - .2, .45), '#a8b43a'); tag('acidità', 820, 780, pop(t, T.spe, .45), false, 34); tag(TX.acid, 540, 1420, pop(t, T.aci - .4, .45), true, 34); }
function shWhere(t) { sea(false); if (!DM) return; const M = DM.ld, [cx, cy, s] = camEase([[0, 500, 520, 1.15], [S.where + .2, 470, 520, 1.45]], t);
  const lakes = Object.keys(M.P).filter((k) => k.startsWith('lake:')).map((k) => [k, '#b8d2de', '#7fa6b8', 1.5]);
  drawMap(M, s, cx, cy, [['ITA', K.land2, '#8a6a3a', 2], ['ITA:Veneto', K.land, '#8a6a3a', 2], ['ITA/Verona', null, 'rgba(138,106,58,.55)', 1.5], ['ITA/Vicenza', null, 'rgba(138,106,58,.55)', 1.5], ...lakes]);
  let [x, y] = mapAt(M, 'lessini', s, cx, cy); const km = pop(t, T.les - .4, .45); if (km > 0) { c.save(); c.globalAlpha = Math.min(1, km); mountains(x, y + 40, .9 * Math.min(1, km), false); c.restore(); tag('Monti Lessini', x, y - 110, km, true, 34); }
  [['verona', 'Verona', T.ver], ['vicenza', 'Vicenza', T.vic]].forEach(([p, n, tt]) => { const [px, py] = mapAt(M, p, s, cx, cy); disc(px, py, 11); tag(n, px, py + 48, pop(t, tt - .35, .45), false, 32); });
  tag(TX.where, 540, 1470, pop(t, T.met - .5, .45), true, 34); vignette(); }
function shSoil(t) { bgPaper(t, .1); basalt(820, pop(t, S.soil + .05, .45), t); fadeB(1300, 1440); tag(TX.soil, 540, 1430, pop(t, T.bas - .3, .45), true, 40); grapes(540, 620, .55 * Math.min(1.05, pop(t, S.soil + .2, .45)), DUR, .05, 1); }
function shDoc(t) { bgPaper(t, .12); sparkBottle(380, 1080, 1.15, pop(t, S.doc + .05, .45), { word: 'Durello' }); calendarPage(780, 760, .62, pop(t, T.y87 - .5, .45), '1987', ''); stamp('DOC', 780, 1160, pop(t, T.y87 - .2, .4), -.1); }
function shGrape(t) { bgPaper(t, .1); grapes(540, 760, .95 * Math.min(1.05, pop(t, S.grape + .05, .45)), DUR, Math.sin(t) * .03, 4); meterH(140, 1110, 800, .85 * io(seg(t, S.grape + .15, T.p85 + .4)), pop(t, S.grape + .1, .45), K.gold, [[.85, '85%']]);
  tag(TX.grape, 540, 1300, pop(t, T.p85 - .2, .45), true, 42); }
function shMethods(t) { bgPaper(t, .12); const L = TX.methods.split(' · '); tankS(300, 1000, .95, pop(t, Math.min(T.mar - .4, S.methods + .1), .45), t, { fill: '#f0e2a0', level: .7, bubbles: true }); tag(L[0], 300, 1330, pop(t, T.mar - .3, .45), true, 32);
  sparkBottle(780, 980, 1.0, pop(t, T.cla - .6, .45)); tag(L[1], 780, 1330, pop(t, T.cla - .4, .45), true, 32); }
function shLees(t) { bgPaper(t, .12); bar(140, 820, 800, 24 / 36 * io(seg(t, S.lees + .2, T.m24 + .2)), pop(t, S.lees + .05, .45), K.wineL, 'metodo classico', '24'); bar(140, 1080, 800, io(seg(t, T.ris, T.m36 + .2)), pop(t, T.ris - .3, .45), K.wine, 'Riserva', '36');
  txt('mesi sui lieviti, almeno', 540, 620, 40, { w: 800, col: K.bronze }); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); grapes(360, 1180, .8, DUR, .05, 3); flute(700, 1330, 1.1, 1, t, FIZZ);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.name - .05, shName, 0, 1], [S.acid - .05, shAcid, 0, 1], [S.where - .05, shWhere, 0, 0], [S.soil - .05, shSoil, 0, 1], [S.doc - .05, shDoc, 0, 1],
  [S.grape - .05, shGrape, 0, 1], [S.methods - .05, shMethods, 0, 1], [S.lees - .05, shLees, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
