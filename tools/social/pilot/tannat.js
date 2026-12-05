/* Reel "Tannat: from France to Uruguay" (Dec 2026) — uses kit.js, uses art.js. Tannat is native to south-western France, its historic home
   is Madiran, near the Pyrenees; thick skins, very high tannin levels (Wikipedia, "Tannat"); around 1870 the Basque-French immigrant Pascual
   Harriague brought it to the department of Salto, Uruguay, where it is also called Harriague; Uruguay is the world's leading producer of
   Tannat, 26.5% of its vineyard area in 2024/25 (Uruguay XXI, the government's promotion agency); in 1990 a Madiran winemaker tested adding
   controlled oxygen, which led to micro-oxygenation (Wikipedia). Maps from Natural Earth (public domain); everything else is drawn; the
   Uruguayan flag is simplified (the sun without a face). */
'use strict';
kitScenes(['hook', 'madiran', 'skins', 'uruguay', 'harriague', 'today', 'micro', 'food', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-traveller-with-wine-map-and-suitcase.webp'], ['map', 'tools/social/pilot/tannatmap.js']]);
let TM = null; KIT.after = () => { TM = mapP(window.TANNATMAP); };
const T = {
  uru: wordT(LI('hook'), 'delluruguay', .35), fra: wordT(LI('hook'), 'francia', .7), tan: wordT(LI('hook'), 'tannat', .95),
  mad: wordT(LI('madiran'), 'madiran', .3), sud: wordT(LI('madiran'), 'sudovest', .5), pir: wordT(LI('madiran'), 'pirenei', .97),
  buc: wordT(LI('skins'), 'bucce', .1), tni: wordT(LI('skins'), 'tannini', .3), pot: wordT(LI('skins'), 'potente', .75), ast: wordT(LI('skins'), 'astringente', .97),
  y70: wordT(LI('uruguay'), '1870', .1), imm: wordT(LI('uruguay'), 'immigrato', .25), har: wordT(LI('uruguay'), 'harriague', .5), uy: wordT(LI('uruguay'), 'uruguay', .8), sal: wordT(LI('uruguay'), 'salto', .97),
  chi: wordT(LI('harriague'), 'chiama', .6), ha2: wordT(LI('harriague'), 'harriague', .97),
  pri: wordT(LI('today'), 'primo', .3), mon: wordT(LI('today'), 'mondo', .5), qua: wordT(LI('today'), 'quarto', .8),
  y90: wordT(LI('micro'), '1990', .1), mic: wordT(LI('micro'), 'microossigenazione', .4), oss: wordT(LI('micro'), 'ossigeno', .65), amm: wordT(LI('micro'), 'ammorbidire', .85),
  asa: wordT(LI('food'), 'lasado', .5), bra: wordT(LI('food'), 'brace', .97),
  p2: wordT(LI('pay'), 'di', .5),
};
const TAN = ['#3a1840', '#0c0210'], DEEP = ['#4a0a28', '#16030c'], UYB = '#1f4fa8';
/* ---------- drawings ---------- */
function flagUY(x, y, w, k) { flagHorz(x, y, w, k, ['#fff', UYB, '#fff', UYB, '#fff', UYB, '#fff', UYB, '#fff'], (fw, fh) => {   // nine stripes, a white canton with a golden sun (simplified)
  const cw = fh * 5 / 9; c.fillStyle = '#fff'; c.fillRect(-fw / 2, -fh / 2, cw, cw); const sx = -fw / 2 + cw / 2, sy = -fh / 2 + cw / 2, r = cw * .2; c.fillStyle = '#f2b928'; c.strokeStyle = '#c58a1a'; c.lineWidth = 2;
  for (let i = 0; i < 16; i++) { const q = i / 16 * 6.283, r2 = i % 2 ? r * 1.7 : r * 2.05; c.beginPath(); c.moveTo(sx + Math.cos(q - .12) * r * .9, sy + Math.sin(q - .12) * r * .9); c.lineTo(sx + Math.cos(q) * r2, sy + Math.sin(q) * r2); c.lineTo(sx + Math.cos(q + .12) * r * .9, sy + Math.sin(q + .12) * r * .9); c.fill(); }
  c.beginPath(); c.arc(sx, sy, r, 0, 7); c.fill(); c.stroke(); }); }
function bunchD(x, y, s, k, t, n = 4) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(0, 0, 1, TAN, Math.sin(t * .8 + n) * .03, n); c.restore(); }
function berryCut(x, y, r, k, skin) {   // a grape berry cut in half: skin ring (thickness skin), pulp and seeds
  if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(30,10,20,.35)'; c.shadowBlur = 24; c.fillStyle = '#1e0818'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = '#4a1a3a'; c.beginPath(); c.arc(0, 0, r - 6, 0, 7); c.fill(); const g = c.createRadialGradient(0, 0, 10, 0, 0, r - skin); g.addColorStop(0, '#dfe7b0'); g.addColorStop(1, '#b8c48a'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, r - skin, 0, 7); c.fill();
  c.fillStyle = '#7a4a1e'; [[-.22, -.1, .4], [.2, .12, -.5], [0, .3, .1]].forEach(([a, b, q]) => { c.save(); c.translate(a * r, b * r); c.rotate(q); c.beginPath(); c.ellipse(0, 0, r * .07, r * .12, 0, 0, 7); c.fill(); c.restore(); });
  c.restore(); }
function meterV(x, y, h, v, k, col, lab) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x - 44, y - h, 88, h, 44); c.fill();
  c.fillStyle = col; const hh = Math.max(88, h * v * Math.min(1, k)); rr(x - 44, y - hh, 88, hh, 44); c.fill(); c.restore(); if (lab) tag(lab, x, y + 64, k, false, 34); }
function pie(x, y, r, v, k, txtv) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 20; c.fillStyle = K.land2; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = K.wine; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + 6.283 * v); c.closePath(); c.fill(); c.strokeStyle = K.foam; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke();
  if (txtv) { c.fillStyle = K.foam; c.beginPath(); c.arc(0, 0, r * .45, 0, 7); c.fill(); txt(txtv, 0, 6, r * .3, { serif: true, w: 800, col: K.wine }); } c.restore(); }
function o2(x, y, r, a) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(200,230,250,.85)'; c.strokeStyle = '#5a9ac0'; c.lineWidth = 3; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.stroke(); txt('O₂', x, y + 2, r * .9, { w: 800, col: '#2a5a80' }); c.restore(); }
function parrilla(x, y, s, k, t) {   // an asado grill: embers, a grate, meat and sausages
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#2e2622'; rr(-330, 60, 660, 70, 16); c.fill();
  for (let i = 0; i < 26; i++) { const g = .5 + .5 * Math.sin(t * 3 + i * 1.7); c.fillStyle = `rgba(${220 + 35 * g},${80 + 60 * g},30,.9)`; c.beginPath(); c.arc(-300 + rnd(i) * 600, 90 + rnd(i + 4) * 30, 14 + rnd(i + 2) * 10, 0, 7); c.fill(); }
  c.strokeStyle = '#4a4440'; c.lineWidth = 8; c.beginPath(); c.moveTo(-340, 30); c.lineTo(340, 30); c.stroke(); for (let i = 0; i < 14; i++) { c.lineWidth = 5; c.beginPath(); c.moveTo(-320 + i * 49, -10); c.lineTo(-320 + i * 49, 34); c.stroke(); }
  [[-170, 0, 140, 60], [60, -4, 130, 56]].forEach(([a, b, w, h]) => { c.fillStyle = '#7a3a22'; c.beginPath(); c.ellipse(a, b, w, h, 0, 0, 7); c.fill(); c.strokeStyle = '#3a1a0a'; c.lineWidth = 8; for (let j = 0; j < 4; j++) { c.beginPath(); c.moveTo(a - w * .6 + j * w * .38, b - h * .6); c.lineTo(a - w * .3 + j * w * .38, b + h * .6); c.stroke(); } });
  c.fillStyle = '#8a3020'; [[250, -6], [250, 30]].forEach(([a, b]) => { rr(a - 70, b - 16, 140, 32, 16); c.fill(); });
  c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 6; c.lineCap = 'round'; for (let i = 0; i < 3; i++) { const ph = (t * .45 + i / 3) % 1; c.globalAlpha = Math.sin(ph * Math.PI) * .7; c.beginPath(); c.moveTo(-120 + i * 140, -60 - ph * 120); c.quadraticCurveTo(-150 + i * 140, -110 - ph * 120, -120 + i * 140, -160 - ph * 120); c.stroke(); }
  c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 100); bunchD(540, 1140, 1.3, pop(t, .35, .5), t);
  flagFR(260, 760, 190, pop(t, T.fra - .35, .45)); flagUY(820, 760, 200, pop(t, T.uru - .35, .45)); const k = seg(t, T.fra, T.fra + .7); if (k > 0) arrowLine(380, 760, 700, 760, k, K.gold, 9); }
function shMadiran(t) { sea(false); if (!TM) return; const M = TM.sw, cm = camEase([[0, 500, 450, 1.0], [T.mad - .5, 500, 600, 1.5]], t), [cx, cy, s] = cm;
  drawMap(M, s, cx, cy, [['ESP', K.land2, '#b49a6c', 2], ['AND', K.land2, '#b49a6c', 2], ['FRA', K.land, '#8a6a3a', 2.5], ['FRA/Gers', `rgba(140,42,79,${.12 * seg(t, T.mad - .3, T.mad)})`, 'rgba(138,106,58,.5)', 1.5],
    ['FRA/Hautes-Pyrénées', `rgba(140,42,79,${.12 * seg(t, T.mad - .3, T.mad)})`, 'rgba(138,106,58,.5)', 1.5], ['FRA/Pyrénées-Atlantiques', `rgba(140,42,79,${.12 * seg(t, T.mad - .3, T.mad)})`, 'rgba(138,106,58,.5)', 1.5]]);
  c.save(); cam(cx, cy, s); (M.riv.Adour ? riverLine(M.riv.Adour, 1, s, 5) : 0); (M.riv.Garonne ? riverLine(M.riv.Garonne, 1, s, 5) : 0); c.restore();
  const km = pop(t, T.pir - .5, .5); if (km > 0) { c.save(); c.globalAlpha = Math.min(1, km); ['pyr1', 'pyr2', 'pyr3'].forEach((p, i) => { const [x, y] = mapAt(M, p, s, cx, cy); mountains(x - 30, y + 40, .55 + .08 * (i % 2), true); }); c.restore(); const [px, py] = mapAt(M, 'pyr2', s, cx, cy); tag(TX.pyr, px, py + 110, km, false, 38); }
  const [mx, my] = mapAt(M, 'madiran', s, cx, cy); pin(mx, my, pop(t, T.mad - .3, .45)); tag('Madiran', mx, my - 92, pop(t, T.mad - .25, .45), true, 42);
  vignette(); }
function shSkins(t) { bgPaper(t, .1); berryCut(400, 960, 250, pop(t, S.skins + .05, .45), lerp(14, 42, io(seg(t, T.buc - .2, T.buc + .5)))); tag(TX.skins, 540, 470, pop(t, T.buc - .2, .45), true, 46);
  meterV(820, 1220, 560, .96 * io(seg(t, T.tni - .3, T.tni + .6)), pop(t, T.tni - .45, .45), K.wine, TX.tan); glass(400, 1500, .55 * Math.min(1.05, pop(t, T.pot - .4, .45)), DEEP[0], DEEP[1], .6, t); }
function shUruguay(t) { sea(false); if (!TM) return; const M = TM.at, s = .98, cx = 500, cy = 480;
  drawMap(M, s, cx, cy, [['land', K.land2, '#b49a6c', 1.5], ['FRA', 'rgba(43,74,155,.35)', '#2b4a9b', 2], ['URY', `rgba(31,79,168,${.25 + .4 * seg(t, T.uy - .4, T.uy)})`, UYB, 2.5]]);
  const a = M.pt.madiran, b = M.pt.salto, R = [a, [a[0] - 80, a[1] + 60], [a[0] - 200, a[1] + 300], [b[0] + 260, b[1] - 260], [b[0] + 60, b[1] - 30], b], rk = io(seg(t, T.imm - .2, T.uy + .2));
  c.save(); cam(cx, cy, s); goldRoute(R, rk, s, 7); c.restore(); if (rk > 0 && rk < 1) { const p = along(R, rk), [x, y] = atMap(p.x, p.y, s, cx, cy); boat(x, y - 10, 1.1, 0, true); }
  const [mx, my] = mapAt(M, 'madiran', s, cx, cy); pin(mx, my, 1, K.gold); const [sx, sy] = mapAt(M, 'salto', s, cx, cy); pin(sx, sy, pop(t, T.sal - .3, .45)); tag('Salto', sx + 110, sy + 20, pop(t, T.sal - .25, .45), true, 40);
  calendarPage(830, 1360, .5, pop(t, T.y70 - .3, .45), '1870', ''); tag(TX.imm, 330, 1420, pop(t, T.imm - .2, .45), false, 36); vignette(); }
function shHarriague(t) { bgPaper(t, .12); const k = pop(t, S.harriague + .05, .45); bottleB(300, 1120, 1.1, k, { glass: '#2a1018', label: '#f2e6c8', band: UYB });
  const kk = pop(t, T.ha2 - .4, .45); if (kk > 0) { c.save(); c.translate(680, 940); c.scale(Math.min(kk, 1.05), Math.min(kk, 1.05)); txt('Harriague', 0, 0, 92, { serif: true, w: 800, col: K.wine }); c.restore(); }
  tag(TX.harriague, 680, 1080, pop(t, T.chi - .3, .45), true, 40); flagUY(680, 1300, 220, pop(t, S.harriague + .2, .45)); }
function shToday(t) { sea(false); if (!TM) return; const M = TM.uy, s = .95, cx = 500, cy = 420;
  drawMap(M, s, cx, cy, [['ARG', K.land2, '#b49a6c', 2], ['BRA', K.land2, '#b49a6c', 2], ['URY', '#efe0bd', UYB, 3], ['URY/Salto', 'rgba(140,42,79,.25)', 'rgba(138,106,58,.6)', 1.5], ['URY/Canelones', 'rgba(140,42,79,.25)', 'rgba(138,106,58,.6)', 1.5]]);
  medal(270, 1130, .9, pop(t, T.pri - .35, .45), '1°'); tag(TX.first, 270, 1390, pop(t, T.mon - .3, .45), true, 36);
  pie(760, 1150, 170, .265 * io(seg(t, T.qua - .4, T.qua + .4)), pop(t, T.qua - .55, .45), '¼'); tag(TX.today, 760, 1390, pop(t, T.qua - .3, .45), true, 36); vignette(); }
function shMicro(t) { bgPaper(t, .1); tankS(420, 1150, 1.15, pop(t, S.micro + .05, .45), t, { fill: DEEP[0], level: 120 }); calendarPage(820, 620, .55, pop(t, T.y90 - .3, .45), '1990', 'Madiran');
  const k = seg(t, T.oss - .5, T.oss + 2.2); if (k > 0) for (let i = 0; i < 7; i++) { const ph = (t * .5 + i / 7) % 1; o2(380 + Math.sin(i * 2.1 + t) * 70, lerp(1400, 1000, ph), 30, Math.min(1, k * 2) * Math.sin(ph * Math.PI)); }
  tag(TX.micro, 540, 470, pop(t, T.mic - .4, .45), true, 44); tag(TX.soft, 800, 1260, pop(t, T.amm - .3, .45), false, 36); }
function shFood(t) { bgPaper(t, .12); parrilla(540, 1230, 1.25, pop(t, T.asa - .5, .45), t); glass(800, 800, .6 * Math.min(1.05, pop(t, S.food + .05, .45)), DEEP[0], DEEP[1], .6, t); flagUY(300, 760, 190, pop(t, S.food + .1, .45));
  tag(TX.food, 540, 470, pop(t, T.asa - .3, .45), true, 52); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(540, 1250, .95, DEEP[0], DEEP[1], .6, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.madiran - .05, shMadiran, 0, 0], [S.skins - .05, shSkins, 0, 1], [S.uruguay - .05, shUruguay, 0, 0], [S.harriague - .05, shHarriague, 0, 1], [S.today - .05, shToday, 0, 0],
  [S.micro - .05, shMicro, 0, 1], [S.food - .05, shFood, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
