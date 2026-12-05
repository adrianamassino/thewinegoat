/* Reel "Bagnoli Friularo: the red born from the marshes" (Dec 2026) — uses kit.js, uses art.js. Bagnoli Friularo DOCG (DOC 1995, DOCG
   2011): at least 90% Raboso Piave, locally called Friularo; 14 communes in the province of Padua, Classico only in Bagnoli di Sopra; first
   written record in 954, when Benedictine monks reclaimed the marshland; Vendemmia Tardiva harvested after 11 November (St Martin's Day);
   at least 12 months of ageing, Riserva 24; nicknamed "vin da viajo" (travel wine) for lasting on sea voyages under Venice (Wine with Seth,
   "Bagnoli Friularo DOCG"). Map from Natural Earth (public domain); everything else is drawn (no emblems, no coats of arms). */
'use strict';
kitScenes(['hook', 'grape', 'docg', 'zone', 'monks', 'late', 'ageing', 'viajo', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-daydreaming-on-wine-barrel.webp'], ['map', 'tools/social/pilot/friularomap.js']]);
let FM = null; KIT.after = () => { FM = mapP(window.FRIULAROMAP); };
const T = {
  pad: wordT(LI('hook'), 'padova', .25), cur: wordT(LI('hook'), 'curioso', .6), fri: wordT(LI('hook'), 'friularo', .97),
  loc: wordT(LI('grape'), 'locale', .3), rab: wordT(LI('grape'), 'raboso', .5), p90: wordT(LI('grape'), '90', .97),
  y95: wordT(LI('docg'), '1995', .4), y11: wordT(LI('docg'), '2011', .97),
  qua: wordT(LI('zone'), 'quattordici', .2), cla: wordT(LI('zone'), 'classico', .6), sop: wordT(LI('zone'), 'sopra', .97),
  y954: wordT(LI('monks'), '954', .25), mon: wordT(LI('monks'), 'monaci', .5), pal: wordT(LI('monks'), 'paludi', .97),
  tar: wordT(LI('late'), 'tardiva', .25), nov: wordT(LI('late'), 'novembre', .7), mar: wordT(LI('late'), 'martino', .97),
  m12: wordT(LI('ageing'), '12', .4), ris: wordT(LI('ageing'), 'riserva', .7), m24: wordT(LI('ageing'), '24', .97),
  via: wordT(LI('viajo'), 'viajo', .2), vig: wordT(LI('viajo'), 'viaggio', .35), mare: wordT(LI('viajo'), 'mare', .97),
  p2: wordT(LI('pay'), 'paludi', .95),
};
const RAB = ['#5a2a5a', '#1e0820'], RED = ['#7a1028', '#2a040c'], WATER = ['#9cbcc4', '#6a96a2'];
/* ---------- drawings ---------- */
function marsh(y0, t, k) {   // a flat wetland: still water, reed beds, a low horizon
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const g = c.createLinearGradient(0, y0, 0, y0 + 260); g.addColorStop(0, WATER[0]); g.addColorStop(1, WATER[1]); c.fillStyle = g; c.fillRect(0, y0, W, 260);
  c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 4; for (let i = 0; i < 6; i++) { const yy = y0 + 30 + i * 36, x = (rnd(i) * 900 + t * 20) % 1200 - 60; c.beginPath(); c.moveTo(x, yy); c.lineTo(x + 80, yy); c.stroke(); }
  for (let i = 0; i < 70; i++) { const x = rnd(i) * W, h = 60 + rnd(i + 3) * 120, b = y0 + 40 + rnd(i + 5) * 200, sw = Math.sin(t * 1.5 + i) * 6; c.strokeStyle = rnd(i + 7) > .5 ? '#8a9a4a' : '#a8a860'; c.lineWidth = 5; c.beginPath(); c.moveTo(x, b); c.quadraticCurveTo(x + sw * .5, b - h * .5, x + sw, b - h); c.stroke();
    if (rnd(i + 9) > .7) { c.fillStyle = '#7a5a2a'; c.beginPath(); c.ellipse(x + sw, b - h - 14, 6, 18, 0, 0, 7); c.fill(); } } c.restore(); }
function meterH(x, y, w, v, k, col, ticks) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x, y - 34, w, 68, 34); c.fill(); c.fillStyle = col; rr(x, y - 34, Math.max(68, w * v), 68, 34); c.fill();
  if (ticks) ticks.forEach(([u, s]) => { c.fillStyle = K.bronze; c.fillRect(x + w * u - 2, y + 38, 4, 16); txt(s, x + w * u, y + 78, 30, { w: 800, col: K.bronze }); }); c.restore(); }
function monastery(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 20; c.shadowOffsetY = 8;
  c.fillStyle = '#e4d6b8'; c.fillRect(-260, -200, 340, 200); c.beginPath(); c.moveTo(-280, -200); c.lineTo(-90, -300); c.lineTo(100, -200); c.closePath(); c.fillStyle = '#a65a3a'; c.fill();
  c.fillStyle = '#ddcdab'; c.fillRect(100, -380, 120, 380); c.fillStyle = '#a65a3a'; c.beginPath(); c.moveTo(90, -380); c.lineTo(160, -460); c.lineTo(230, -380); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = '#5a4430'; c.beginPath(); c.moveTo(-130, 0); c.lineTo(-130, -90); c.arc(-90, -90, 40, Math.PI, 0); c.lineTo(-50, 0); c.closePath(); c.fill(); c.beginPath(); c.moveTo(144, -300); c.lineTo(144, -330); c.arc(160, -330, 16, Math.PI, 0); c.lineTo(176, -300); c.closePath(); c.fill(); c.restore(); }
function bar(x, y, w, v, k, col, label, val) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.14)'; rr(x, y - 40, w, 80, 40); c.fill(); c.fillStyle = col; rr(x, y - 40, Math.max(80, w * v), 80, 40); c.fill();
  txt(label, x + 10, y - 66, 36, { w: 800, col: K.bronze, al: 'left' }); txt(val, x + Math.max(80, w * v) - 52, y + 3, 40, { w: 800, col: K.foam }); c.restore(); }
function ship(x, y, s, k, t) {   // a merchant sailing ship with barrels on deck (drawn, generic)
  if (k <= 0) return; c.save(); c.translate(x, y + Math.sin(t * 1.6) * 8); c.rotate(Math.sin(t * 1.2) * .03); const z = s * Math.min(k, 1.05); c.scale(z, z);
  c.fillStyle = '#6b3f1c'; c.beginPath(); c.moveTo(-260, -20); c.lineTo(260, -20); c.lineTo(200, 90); c.lineTo(-200, 90); c.closePath(); c.fill(); c.fillStyle = '#8a5a2c'; c.fillRect(-250, -34, 500, 18);
  c.strokeStyle = '#4a2a10'; c.lineWidth = 10; [-90, 90].forEach((mx) => { c.beginPath(); c.moveTo(mx, -20); c.lineTo(mx, -420); c.stroke(); });
  c.fillStyle = K.foam; [[-90, 360], [90, 320]].forEach(([mx, hh]) => { c.beginPath(); c.moveTo(mx - 110, -400); c.quadraticCurveTo(mx, -400 + hh * .5 - 60, mx - 110, -400 + hh); c.lineTo(mx + 110, -400 + hh); c.quadraticCurveTo(mx + 30, -400 + hh * .5 - 60, mx + 110, -400); c.closePath(); c.fill(); });
  [-170, -20, 130].forEach((bx) => { c.save(); c.translate(bx, -60); c.scale(.32, .32); barrelS(0, 0, 1, 1); c.restore(); }); c.restore(); }
function waves(y0, t) { const g = c.createLinearGradient(0, y0, 0, y0 + 400); g.addColorStop(0, '#7aa8bc'); g.addColorStop(1, '#4a7a90'); c.fillStyle = g; c.beginPath(); c.moveTo(0, y0);
  for (let x = 0; x <= W; x += 20) c.lineTo(x, y0 + 12 * Math.sin(x / 60 + t * 2)); c.lineTo(W, y0 + 400); c.lineTo(0, y0 + 400); c.closePath(); c.fill(); }
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .14); marsh(1000, t, pop(t, .2, .6)); fadeB(1300, 1460); glass(540, 1180, .95 * Math.min(1.05, pop(t, T.fri - .5, .45)), RED[0], RED[1], .55, t); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); }
function shGrape(t) { bgPaper(t, .1); grapes(540, 760, .95 * Math.min(1.05, pop(t, S.grape + .05, .45)), RAB, Math.sin(t) * .03, 4); meterH(140, 1110, 800, .9 * io(seg(t, S.grape + .15, T.p90 + .3)), pop(t, S.grape + .1, .45), K.wine, [[.9, '90%']]);
  tag('Friularo = Raboso Piave', 540, 1300, pop(t, T.rab - .3, .45), true, 38); }
function shDocg(t) { bgPaper(t, .12); calendarPage(280, 820, .6, pop(t, S.docg + .05, .45), '1995', ''); stamp('DOC', 280, 1120, pop(t, T.y95 - .2, .4), -.1); arrowLine(430, 820, 640, 820, pop(t, T.y95 + .2, .45), K.gold, 10);
  calendarPage(800, 820, .6, pop(t, T.y11 - .5, .45), '2011', ''); stamp('DOCG', 800, 1120, pop(t, T.y11 - .2, .4), -.1); }
function shZone(t) { sea(false); if (!FM) return; const M = FM.fr, [cx, cy, s] = camEase([[0, 520, 450, 1.1], [S.zone + .2, 480, 460, 1.4]], t), kp = seg(t, S.zone, T.qua + .2);
  drawMap(M, s, cx, cy, [['ITA', K.land2, '#8a6a3a', 2], ['ITA:Veneto', K.land, '#8a6a3a', 2], ['ITA/Padova', `rgba(140,42,79,${.05 + .25 * kp})`, K.wine, 2.5], ['ITA/Venezia', null, 'rgba(138,106,58,.45)', 1.5], ['ITA/Rovigo', null, 'rgba(138,106,58,.45)', 1.5]]);
  let [x, y] = mapAt(M, 'padova', s, cx, cy); disc(x, y, 11); tag('Padova', x, y - 50, 1, false, 32); [x, y] = mapAt(M, 'venezia', s, cx, cy); disc(x, y, 10); tag('Venezia', x - 100, y + 48, 1, false, 30);
  [x, y] = mapAt(M, 'bagnoli', s, cx, cy); const k = pop(t, T.cla - .3, .45); if (k > 0) { pin(x, y, k); tag('Bagnoli di Sopra', x, y - 96, k, true, 34); }
  const kb = pop(t, T.qua - .3, .45); if (kb > 0) { c.save(); c.translate(900, 470); c.scale(Math.min(kb, 1.05), Math.min(kb, 1.05)); disc(0, 0, 80, { bg: K.wine }); txt('14', 0, 26, 70, { serif: true, w: 800, col: K.foam }); c.restore(); }
  tag(TX.zone, 540, 1470, pop(t, T.qua - .2, .45), true, 30); vignette(); }
function shMonks(t) { bgPaper(t, .12); marsh(1080, t, pop(t, S.monks + .05, .45)); monastery(470, 1090, .95, pop(t, S.monks + .15, .45)); fadeB(1300, 1440); calendarPage(860, 600, .45, pop(t, T.y954 - .45, .45), '954', 'anno');
  tag(TX.monks, 540, 1430, pop(t, T.mon - .3, .45), true, 34); }
function shLate(t) { bgPaper(t, .14); grapes(330, 900, 1.0 * Math.min(1.05, pop(t, S.late + .05, .45)), RAB, Math.sin(t) * .04, 3); vineLeaf(220, 700, .9, .9, -.4); vineLeaf(450, 680, .8, .7, .3);
  for (let i = 0; i < 6; i++) { const p = (t * .2 + rnd(i)) % 1; vineLeaf(600 + rnd(i + 2) * 420, 400 + p * 900, .35, .8 + rnd(i) * .2, t + i); }
  calendarPage(800, 800, .6, pop(t, T.nov - .55, .45), '11', 'novembre'); tag(TX.late, 540, 1420, pop(t, T.tar - .2, .45), true, 30); }
function shAgeing(t) { bgPaper(t, .12); bar(140, 820, 800, .5 * io(seg(t, S.ageing + .2, T.m12 + .2)), pop(t, S.ageing + .05, .45), K.wineL, 'Friularo', '12'); bar(140, 1080, 800, io(seg(t, T.ris, T.m24 + .2)), pop(t, T.ris - .3, .45), K.wine, 'Riserva', '24');
  txt('mesi di affinamento, almeno', 540, 620, 40, { w: 800, col: K.bronze }); }
function shViajo(t) { const g = c.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, '#d2e2ea'); g.addColorStop(1, '#f2ead8'); c.fillStyle = g; c.fillRect(0, 0, W, H); waves(1100, t); ship(540, 1080, 1.05, pop(t, S.viajo + .05, .45), t); fadeB(1320, 1460);
  tag('«vin da viajo»', 540, 420, pop(t, T.via - .3, .45), true, 46); tag(TX.viajo, 540, 1440, pop(t, T.vig - .3, .45), false, 32); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); c.save(); c.globalAlpha = .4; marsh(1180, t, 1); c.restore(); glass(540, 1300, .95, RED[0], RED[1], .55, t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.grape - .05, shGrape, 0, 1], [S.docg - .05, shDocg, 0, 1], [S.zone - .05, shZone, 0, 0], [S.monks - .05, shMonks, 0, 1], [S.late - .05, shLate, 0, 1],
  [S.ageing - .05, shAgeing, 0, 1], [S.viajo - .05, shViajo, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
