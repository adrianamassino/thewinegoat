/* Reel "Jurançon: the sweet white of the Pyrenees" (Dec 2026) — uses kit.js, uses art.js. Jurançon, south of the town of Pau, south-west
   France: Petit Manseng and Gros Manseng at least half; for the sweet wines the grapes stay on the vine and shrivel (passerillage), not
   noble rot; Petit Manseng picked as late as late November or December; vines trained up to 2 m high to escape ground frosts; told that in
   1553 Jurançon was used at the baptism of the future king Henri IV; appellation 1936 (INAO via Wine with Seth and research notes, Dec
   2026). Map from Natural Earth (public domain); everything else is drawn (no emblems, no portraits, no producer names). */
'use strict';
kitScenes(['hook', 'where', 'grapes', 'passerillage', 'late', 'high', 'legend', 'aoc', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-with-grape-and-vine-leaf-crown.webp'], ['map', 'tools/social/pilot/juranconmap.js']]);
let JM = null; KIT.after = () => { JM = mapP(window.JURANCONMAP); };
const T = {
  pir: wordT(LI('hook'), 'pirenei', .15), dol: wordT(LI('hook'), 'dolce', .4), app: wordT(LI('hook'), 'appassite', .65), jur: wordT(LI('hook'), 'jurançon', .95),
  pau: wordT(LI('where'), 'pau', .5), fra: wordT(LI('where'), 'francia', .95),
  pet: wordT(LI('grapes'), 'petit', .4), gro: wordT(LI('grapes'), 'gros', .65), met: wordT(LI('grapes'), 'metà', .95),
  pia: wordT(LI('passerillage'), 'pianta', .45), aps: wordT(LI('passerillage'), 'appassisce', .65), muf: wordT(LI('passerillage'), 'muffa', .85),
  nov: wordT(LI('late'), 'novembre', .7), dic: wordT(LI('late'), 'dicembre', .95),
  due: wordT(LI('high'), 'due', .35), gel: wordT(LI('high'), 'gelate', .85),
  y53: wordT(LI('legend'), '1553', .3), bat: wordT(LI('legend'), 'battesimo', .65), enr: wordT(LI('legend'), 'enrico', .9),
  y36: wordT(LI('aoc'), '1936', .9),
  p2: wordT(LI('pay'), 'vite', .9),
};
const PM = ['#f2d070', '#c0862a'], GM = ['#e8e090', '#a8a040'];
/* ---------- drawings ---------- */
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
function pyrenees(y, k, dk) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const P = [[-40, 0], [60, -180], [160, -120], [260, -300], [360, -200], [470, -360], [580, -240], [690, -330], [800, -210], [900, -290], [1010, -170], [1120, -230], [1120, 0]];
  c.fillStyle = dk ? '#1e2232' : '#9aa4b6'; c.beginPath(); c.moveTo(-40, y); P.forEach(([x, h]) => c.lineTo(x, y + h)); c.closePath(); c.fill();
  if (!dk) { c.fillStyle = '#f6f8fb'; P.forEach(([x, h]) => { if (h > -250) return; c.beginPath(); c.moveTo(x - 50, y + h + 70); c.lineTo(x, y + h); c.lineTo(x + 46, y + h + 66); c.lineTo(x + 14, y + h + 50); c.lineTo(x, y + h + 62); c.lineTo(x - 16, y + h + 50); c.closePath(); c.fill(); }); } c.restore(); }
function dryBunch(x, y, s, dry, cols, rot = 0) {   // a bunch drying on the vine: smaller, golden-brown, wrinkled berries as dry goes 0..1
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.strokeStyle = '#6b4a22'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -96); c.quadraticCurveTo(10, -122, 30, -132); c.stroke();
  const rows = [5, 6, 5, 5, 4, 3, 2, 1]; let yy = -78; const r0 = 17 * (1 - .32 * dry); rows.forEach((m, rI) => { for (let i = 0; i < m; i++) { const xx = (i - (m - 1) / 2) * 30 + (rnd(rI * 9 + i) - .5) * 5, g = c.createRadialGradient(xx - 6, yy - 6, 2, xx, yy, r0);
    g.addColorStop(0, `rgb(${Math.round(lerp(parseInt(cols[0].slice(1, 3), 16), 200, dry))},${Math.round(lerp(parseInt(cols[0].slice(3, 5), 16), 130, dry))},${Math.round(lerp(parseInt(cols[0].slice(5, 7), 16), 50, dry))})`); g.addColorStop(1, dry > .5 ? '#7a4a14' : cols[1]);
    c.fillStyle = g; c.beginPath(); c.arc(xx, yy, r0, 0, 7); c.fill(); if (dry > .3) { c.strokeStyle = `rgba(70,40,10,${.6 * dry})`; c.lineWidth = 2; c.beginPath(); c.arc(xx + 3, yy - 2, r0 * .55, .3, 2.4); c.stroke(); } } yy += 26; }); c.restore(); }
function tallVine(x, y, h, k, t, dry, o = {}) {   // a vine trained high on a post, its bunches up near the top wire
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = o.dark ? '#1a1410' : '#7a5a36'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(x + 70, y); c.lineTo(x + 70, y - h - 40); c.stroke();
  c.strokeStyle = o.dark ? '#2a221a' : '#9a8a70'; c.lineWidth = 3; c.beginPath(); c.moveTo(x - 160, y - h); c.lineTo(x + 240, y - h); c.stroke(); c.strokeStyle = o.dark ? '#2a1f16' : '#6a4a2c'; c.lineWidth = 16; c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x - 10, y - h * .4, x + 14, y - h * .7, x, y - h); c.stroke();
  c.lineWidth = 8; c.beginPath(); c.moveTo(x, y - h); c.quadraticCurveTo(x - 80, y - h - 10, x - 150, y - h); c.moveTo(x, y - h); c.quadraticCurveTo(x + 80, y - h - 10, x + 160, y - h); c.stroke();
  for (let i = 0; i < 9; i++) { const lx = x - 160 + i * 40, ly = y - h - 30 - rnd(i) * 30; if (o.dark) { c.fillStyle = '#1f2d1c'; c.beginPath(); c.ellipse(lx, ly, 26, 17, rnd(i), 0, 7); c.fill(); } else vineLeaf(lx, ly, .28, o.red || 0, rnd(i) - .5); }
  if (!o.dark) { dryBunch(x - 70, y - h + 70, .32, dry, o.cols || PM, -.05); dryBunch(x + 80, y - h + 76, .3, dry, o.cols || PM, .05); } c.restore(); }
function frost(y, k, t) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const g = c.createLinearGradient(0, y - 120, 0, y + 40); g.addColorStop(0, 'rgba(220,236,250,0)'); g.addColorStop(1, 'rgba(220,236,250,.9)'); c.fillStyle = g; c.fillRect(0, y - 120, W, 160);
  for (let i = 0; i < 14; i++) snowflake(40 + i * 75 + rnd(i) * 20, y - 30 - rnd(i + 3) * 70 + Math.sin(t + i) * 4, 12 + rnd(i) * 8, .9, '#8ab0d0'); c.restore(); }
function goblet(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(1.05, k); c.scale(z, z); const g = c.createLinearGradient(-90, 0, 90, 0); g.addColorStop(0, '#9aa2aa'); g.addColorStop(.5, '#f4f6f8'); g.addColorStop(1, '#8a929a'); c.fillStyle = g;
  c.beginPath(); c.moveTo(-90, -120); c.lineTo(90, -120); c.quadraticCurveTo(90, 20, 14, 40); c.lineTo(14, 130); c.lineTo(70, 160); c.lineTo(-70, 160); c.lineTo(-14, 130); c.lineTo(-14, 40); c.quadraticCurveTo(-90, 20, -90, -120); c.closePath(); c.fill();
  c.fillStyle = '#e8b84a'; c.beginPath(); c.ellipse(0, -110, 82, 14, 0, 0, 7); c.fill(); c.restore(); }
function meterH(x, y, w, v, k, col, ticks) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x, y - 34, w, 68, 34); c.fill(); c.fillStyle = col; rr(x, y - 34, Math.max(68, w * v), 68, 34); c.fill();
  if (ticks) ticks.forEach(([u, s]) => { c.fillStyle = K.bronze; c.fillRect(x + w * u - 2, y + 38, 4, 16); txt(s, x + w * u, y + 78, 30, { w: 800, col: K.bronze }); }); c.restore(); }
function skyBg(dk) { const g = c.createLinearGradient(0, 0, 0, 1100); g.addColorStop(0, dk ? '#141a2a' : '#d6e2ea'); g.addColorStop(1, dk ? '#2e2a36' : '#f4ead6'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
/* ---------- shots ---------- */
function shHook(t) { skyBg(false); pyrenees(900, pop(t, T.pir - .3, .6)); c.fillStyle = '#a8b478'; c.fillRect(0, 900, W, H - 900);
  tallVine(300, 1500, 560, pop(t, .25, .5), t, io(seg(t, T.app - .5, T.app + 1)), {}); tallVine(780, 1500, 560, pop(t, .4, .5), t, io(seg(t, T.app - .4, T.app + 1.1)), {});
  tag('Pirenei', 540, 640, pop(t, T.pir, .45), false, 36); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); }
function shWhere(t) { sea(false); if (!JM) return; const M = JM.ju, [cx, cy, s] = camEase([[0, 520, 460, .9], [T.pau - .2, 540, 420, 1.2]], t);
  drawMap(M, s, cx, cy, [['ESP', '#e2d5b6', '#a89270', 2], ['FRA', K.land2, '#8a6a3a', 2], ['FRA/Pyrénées-Atlantiques', K.land, '#8a6a3a', 2.5]]);
  let [x, y] = atMap(500, 780, s, cx, cy); c.save(); c.globalAlpha = Math.min(1, pop(t, S.where + .1, .45)); mountains(x - 220, y, .7, true); mountains(x + 120, y + 20, .6, true); c.restore(); tag('Pirenei', x, y + 60, pop(t, S.where + .2, .45), false, 30);
  [x, y] = mapAt(M, 'pau', s, cx, cy); disc(x, y, 13); tag('Pau', x + 80, y - 40, pop(t, T.pau - .3, .45), true, 36);
  const kv = pop(t, T.pau, .45); if (kv > 0) { c.save(); c.globalAlpha = Math.min(1, kv) * .85; c.fillStyle = '#7aa04a'; for (let i = 0; i < 26; i++) { const a = 1.6 + rnd(i) * 1.6, d = 40 + rnd(i + 3) * 110; c.beginPath(); c.arc(x + Math.cos(a) * d, y + Math.abs(Math.sin(a)) * d * .8 + 30, 7, 0, 7); c.fill(); } c.restore(); }
  [x, y] = atMap(240, 120, s, cx, cy); tag('Francia', x, y, pop(t, T.fra - .3, .45), false, 34); vignette(); }
function shGrapes(t) { bgPaper(t, .1); dryBunch(300, 760, .85 * Math.min(1.05, pop(t, S.grapes + .05, .45)), 0, PM, Math.sin(t) * .03); tag('Petit Manseng', 300, 1060, pop(t, T.pet - .2, .45), true, 36);
  dryBunch(780, 760, 1.0 * Math.min(1.05, pop(t, S.grapes + .2, .45)), 0, GM, -Math.sin(t) * .03); tag('Gros Manseng', 780, 1060, pop(t, T.gro - .2, .45), true, 36);
  meterH(140, 1260, 800, .5 * io(seg(t, T.gro, T.met + .3)), pop(t, S.grapes + .1, .45), K.gold, [[.5, 'almeno 50%']]); }
function shPass(t) { skyBg(false); c.fillStyle = '#a8b478'; c.fillRect(0, 1380, W, H - 1380); fadeB(1440, 1540); const dr = io(seg(t, T.pia - .3, T.aps + .9));
  tallVine(440, 1380, 520, pop(t, S.passerillage + .05, .45), t, dr, { red: .35 * dr }); sun(860, 330, 70, t);
  const km = pop(t, T.muf - .3, .45); if (km > 0) { c.save(); c.globalAlpha = Math.min(1, km); c.fillStyle = '#b8b4c0'; for (let i = 0; i < 18; i++) { c.beginPath(); c.arc(860 + (rnd(i) - .5) * 120, 980 + (rnd(i + 2) - .5) * 120, 10 + rnd(i + 4) * 10, 0, 7); c.fill(); } c.restore(); noEntry(860, 980, 110, km); }
  tag('senza muffa nobile', 860, 1160, pop(t, T.muf - .2, .45), true, 30); tag(TX.passerillage, 540, 1470, pop(t, T.aps - .2, .45), false, 32); }
function shLate(t) { bgPaper(t, .12); dryBunch(300, 820, .95 * Math.min(1.05, pop(t, S.late + .05, .45)), .8, PM, Math.sin(t) * .03); tag('Petit Manseng', 300, 1120, pop(t, S.late + .2, .45), true, 34);
  const flip = io(seg(t, T.nov - .2, T.dic - .2)); calendarPage(780, 760, .55, pop(t, T.nov - .5, .45) * (1 - flip) + (flip > .5 ? 0 : 0), 'novembre', '');
  calendarPage(780, 760, .55, flip > .5 ? pop(t, T.dic - .4, .45) : 0, 'dicembre', ''); if (flip > .5) for (let i = 0; i < 6; i++) snowflake(680 + rnd(i) * 200, 560 + ((t * 60 + i * 50) % 300), 12, .8, '#8ab0d0');
  tag(TX.late, 540, 1440, pop(t, T.dic - .2, .45), true, 30); }
function shHigh(t) { skyBg(false); c.fillStyle = '#a8b478'; c.fillRect(0, 1380, W, H - 1380); frost(1380, pop(t, T.gel - .5, .45), t); tallVine(540, 1380, 560, pop(t, S.high + .05, .45), t, .3);
  const kr = pop(t, S.high + .1, .45); if (kr > 0) { c.save(); c.globalAlpha = Math.min(1, kr); const v = io(seg(t, S.high + .2, T.due + .4)); c.fillStyle = 'rgba(255,250,240,.9)'; rr(140, 1380 - 560 - 10, 40, 570, 10); c.fill(); c.fillStyle = K.wine; rr(146, 1380 - 560 * v, 28, 560 * v, 8); c.fill(); c.restore(); tag('2 m', 160, 760, pop(t, T.due, .45), true, 40); }
  fadeB(1440, 1540); tag(TX.high, 540, 1470, pop(t, T.gel - .2, .45), true, 30); }
function shLegend(t) { bgPaper(t, .14); calendarPage(300, 700, .55, pop(t, S.legend + .05, .45), '1553', ''); crown(760, 640, .7, pop(t, T.enr - .5, .45), t); goblet(760, 1010, .9, pop(t, S.legend + .3, .45));
  tag('Enrico IV', 760, 1260, pop(t, T.enr - .2, .45), true, 40); tag(TX.legend, 540, 1440, pop(t, T.bat, .45), false, 30); }
function shAoc(t) { bgPaper(t, .12); bottleB(340, 1000, 1.45, pop(t, S.aoc + .05, .45), { glass: '#3a2a10', label: '#f2e6c8', capsule: '#c8902e' });
  const kb = pop(t, S.aoc + .05, .45); if (kb > 0) { c.save(); c.translate(340, 1000); const z = 1.45 * Math.min(kb, 1.05); c.scale(z, z); fitTxt('Jurançon', 0, 56, 26, 110, { serif: true, w: 800, col: K.ink }); c.restore(); }
  calendarPage(780, 760, .6, pop(t, T.y36 - .5, .45), '1936', ''); stamp('AOC', 780, 1160, pop(t, T.y36 - .2, .4), -.1); }
function shPay(t) { skyBg(true); pyrenees(1100, 1, true); c.fillStyle = '#141a14'; c.fillRect(0, 1100, W, H - 1100); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16);
  tallVine(300, 1700, 520, 1, t, 1, { dark: true }); glass(780, 1300, .78, '#f0c060', '#c08a2a', .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.where - .05, shWhere, 0, 0], [S.grapes - .05, shGrapes, 0, 1], [S.passerillage - .05, shPass, 0, 1], [S.late - .05, shLate, 0, 1], [S.high - .05, shHigh, 0, 1],
  [S.legend - .05, shLegend, 0, 1], [S.aoc - .05, shAoc, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
