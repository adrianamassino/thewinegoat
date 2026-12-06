/* Reel "Timorasso: the white that came back from almost nothing" (Dec 2026) — uses kit.js, uses art.js. Timorasso, a white grape of the
   Colli Tortonesi around Tortona (province of Alessandria, south-east Piemonte): almost gone in the 1980s, about 3–4 ha in 2000, several
   hundred hectares today; on labels often "Derthona", the ancient name of Tortona; a white with lively acidity that can age for a long time
   (Il Sole 24 Ore and research notes, Dec 2026). Map from Natural Earth (public domain); everything else is drawn (no emblems, no producer
   names). */
'use strict';
kitScenes(['hook', 'where', 'crisis', 'y2000', 'today', 'derthona', 'style', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-leaping-by-grapevine.webp'], ['map', 'tools/social/pilot/timorassomap.js']]);
let TM = null; KIT.after = () => { TM = mapP(window.TIMORASSOMAP); };
const T = {
  pie: wordT(LI('hook'), 'piemonte', .2), bia: wordT(LI('hook'), 'bianco', .4), nul: wordT(LI('hook'), 'nulla', .7), tim: wordT(LI('hook'), 'timorasso', .95),
  col: wordT(LI('where'), 'colli', .25), tor: wordT(LI('where'), 'tortonesi', .45), wt: wordT(LI('where'), 'tortona', .9),
  ott: wordT(LI('crisis'), 'ottanta', .4), sco: wordT(LI('crisis'), 'scomparso', .85),
  y2: wordT(LI('y2000'), '2000', .12), tre: wordT(LI('y2000'), 'tre', .7), qua: wordT(LI('y2000'), 'quattro', .8), ett: wordT(LI('y2000'), 'ettari', .95),
  ogg: wordT(LI('today'), 'oggi', .05), cen: wordT(LI('today'), 'centinaia', .7), et2: wordT(LI('today'), 'ettari', .95),
  eti: wordT(LI('derthona'), 'etichetta', .1), der: wordT(LI('derthona'), 'derthona', .5), ant: wordT(LI('derthona'), 'antico', .7), to2: wordT(LI('derthona'), 'tortona', .95),
  aci: wordT(LI('style'), 'dallacidità', .3), viv: wordT(LI('style'), 'vivace', .45), inv: wordT(LI('style'), 'invecchiare', .8), lun: wordT(LI('style'), 'lungo', .95),
  p2: wordT(LI('pay'), 'nulla', .9),
};
const TIM = ['#ece78f', '#b5ab42'], WHITE = ['#f1ebaa', '#d9cf6e'];
/* ---------- drawings ---------- */
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
let HP = null;
function hillPaths() { if (HP) return HP; const f = new Path2D(); f.moveTo(-20, 1000); f.lineTo(120, 820); f.quadraticCurveTo(230, 820, 320, 860); f.lineTo(520, 760); f.quadraticCurveTo(630, 800, 720, 840); f.lineTo(900, 780);
  f.quadraticCurveTo(1010, 820, 1100, 860); f.lineTo(1100, H); f.lineTo(-20, H); f.closePath();
  const m = new Path2D(); m.moveTo(-20, 1120); m.quadraticCurveTo(260, 880, 560, 1000); m.quadraticCurveTo(820, 1090, 1100, 920); m.lineTo(1100, H); m.lineTo(-20, H); m.closePath();
  const n = new Path2D(); n.moveTo(-20, H); n.lineTo(-20, 1120); n.quadraticCurveTo(540, 1020, 1100, 1110); n.lineTo(1100, H); n.closePath(); HP = [f, m, n]; return HP; }
function rowsOn(path, y0, y1, n, u, col, w) {   // vineyard rows across one band of hills, appearing from left to right as u goes 0..1
  if (u <= 0) return; c.save(); c.clip(path); c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.setLineDash([2, w * 2.2]);
  for (let i = 0; i < n; i++) { const y = lerp(y0, y1, i / Math.max(1, n - 1)), x1 = lerp(-40, 1120, Math.min(1, Math.max(0, u * 1.4 - i * .4 / n))); if (x1 <= -20) continue; c.beginPath();
    for (let x = -40; x <= x1; x += 20) c.lineTo(x, y + 16 * Math.sin(x / 260 + i * .7)); c.stroke(); }
  c.restore(); }
function landscape(dark, U) {   // sky, far hills, near hills, the slope in front; U = [far, mid, near] rows progress, or null for bare hills
  const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, dark ? '#141a2a' : '#d6e2ea'); g.addColorStop(1, dark ? '#2a2a3a' : '#f3ecd8'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const [f, m, n] = hillPaths(), rc = dark ? ['rgba(150,170,110,.3)', 'rgba(150,170,110,.35)', 'rgba(150,170,110,.4)'] : ['#6f8f4a', '#4f6e2e', '#6a8a3a'];
  c.fillStyle = dark ? '#232838' : '#b8c4a6'; c.fill(f); if (U) rowsOn(f, 800, 1000, 7, U[0], rc[0], 7);
  c.fillStyle = dark ? '#1c2230' : '#a2b47c'; c.fill(m); if (U) rowsOn(m, 900, 1130, 8, U[1], rc[1], 9);
  c.fillStyle = dark ? '#161b26' : '#c4ad82'; c.fill(n); if (U) rowsOn(n, 1120, 1400, 7, U[2], rc[2], 13); }
function stakes(y, n, h, k) {   // a row of bare wooden stakes with a wire: an empty vineyard
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const x0 = 60, x1 = 1020; c.strokeStyle = 'rgba(80,60,40,.45)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x0, y - h * .7); c.lineTo(x1, y - h * .7); c.stroke();
  c.fillStyle = '#8a6a44'; for (let i = 0; i < n; i++) { const x = lerp(x0, x1, i / (n - 1)); rr(x - h * .05, y - h, h * .1, h, 3); c.fill(); } c.restore(); }
function tmVine(x, y, s, k, fruit, fade) {   // one vine: trunk, three leaves, a white bunch if fruit
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k) * (fade ?? 1); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = '#6a4a2c'; c.lineWidth = 12; c.lineCap = 'round';
  c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(10, -80, 0, -170); c.stroke(); vineLeaf(-40, -190, .34, 0, -.5); vineLeaf(40, -195, .34, 0, .5); vineLeaf(0, -230, .34, 0, 0);
  if (fruit > 0) { const f = Math.min(1.05, fruit); grapes(14, -110, .32 * f, TIM, .05, 2); } c.restore(); }
function ghostVine(x, y, s, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k) * .5; c.translate(x, y); c.scale(s, s); c.strokeStyle = 'rgba(122,83,32,.5)'; c.lineWidth = 5; c.setLineDash([10, 10]);
  c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(10, -80, 0, -170); c.stroke(); c.beginPath(); c.arc(0, -205, 46, 0, 7); c.stroke(); c.restore(); }
function haCell(x, y, sz, k, kind) {   // one hectare of the grid: empty, planted, or "maybe" (hatched)
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = kind === 1 ? '#8fae54' : 'rgba(122,83,32,.14)'; rr(x, y, sz, sz, 8); c.fill();
  if (kind === 1) { c.fillStyle = '#5d7d38'; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { c.beginPath(); c.arc(x + sz * (.22 + i * .28), y + sz * (.22 + j * .28), sz * .07, 0, 7); c.fill(); } }
  if (kind === 2) { c.save(); rr(x, y, sz, sz, 8); c.clip(); c.strokeStyle = '#8fae54'; c.lineWidth = 6; for (let i = -sz; i < sz * 2; i += 16) { c.beginPath(); c.moveTo(x + i, y); c.lineTo(x + i - sz, y + sz); c.stroke(); } c.restore();
    c.strokeStyle = '#6a8a3a'; c.lineWidth = 4; c.setLineDash([8, 6]); rr(x + 2, y + 2, sz - 4, sz - 4, 7); c.stroke(); }
  c.restore(); }
function sandGlass(x, y, s, k, u) {   // long ageing: the sand runs from the top bulb to the bottom one as u goes 0..1
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 20; c.shadowOffsetY = 8;
  c.fillStyle = '#8a5a2a'; rr(-130, -230, 260, 34, 12); c.fill(); rr(-130, 196, 260, 34, 12); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = '#6a4220'; rr(-118, -196, 18, 392, 8); c.fill(); rr(100, -196, 18, 392, 8); c.fill();
  const bulb = (sg) => { c.beginPath(); c.moveTo(-86, sg * -196); c.bezierCurveTo(-96, sg * -80, -14, sg * -40, -10, 0); c.lineTo(10, 0); c.bezierCurveTo(14, sg * -40, 96, sg * -80, 86, sg * -196); c.closePath(); };
  c.fillStyle = 'rgba(220,236,244,.55)'; bulb(1); c.fill(); bulb(-1); c.fill();
  c.save(); bulb(1); c.clip(); c.fillStyle = '#e0b860'; const top = lerp(-150, -20, u); c.fillRect(-100, top, 200, 200); c.restore();
  c.save(); bulb(-1); c.clip(); c.fillStyle = '#e0b860'; const h = 170 * u; c.beginPath(); c.moveTo(-100, 196); c.lineTo(-100, 196 - h * .6); c.quadraticCurveTo(0, 196 - h * 1.4, 100, 196 - h * .6); c.lineTo(100, 196); c.closePath(); c.fill(); c.restore();
  if (u > 0 && u < 1) { c.fillStyle = '#e0b860'; c.fillRect(-3, 0, 6, 190 - 170 * u * .9); }
  c.strokeStyle = 'rgba(90,70,40,.55)'; c.lineWidth = 5; bulb(1); c.stroke(); bulb(-1); c.stroke(); c.restore(); }
function meterH(x, y, w, v, k, col, label) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x, y - 34, w, 68, 34); c.fill(); c.fillStyle = col; rr(x, y - 34, Math.max(68, w * v), 68, 34); c.fill();
  if (label) txt(label, x + 10, y - 66, 38, { w: 800, col: K.bronze, al: 'left' }); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { landscape(false, null); [1240, 1400, 1580, 1780].forEach((y, i) => stakes(y, 9 + i, 70 + i * 34, pop(t, S.hook + .05 + i * .08, .4)));
  const g = io(seg(t, T.bia - .3, T.nul + .3)); tmVine(540, 1640, 2.1 * Math.max(.2, g), pop(t, T.bia - .4, .45), pop(t, T.tim - .4, .45));
  tag('Piemonte', 540, 640, pop(t, T.pie - .2, .45), true, 36); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); }
function shWhere(t) { sea(false); if (!TM) return; const M = TM.tm, [cx, cy, s] = camEase([[0, 500, 540, .9], [T.col - .3, 520, 600, 1.35]], t), kp = io(seg(t, T.col - .4, T.col + .3));
  drawMap(M, s, cx, cy, [['ITA', K.land2, '#8a6a3a', 2], ['ITA:Lombardia', '#e6dcc2', 'rgba(138,106,58,.6)', 2], ['ITA:Liguria', '#e6dcc2', 'rgba(138,106,58,.6)', 2], ['ITA:Emilia-Romagna', '#e6dcc2', 'rgba(138,106,58,.6)', 2],
    ['ITA:Piemonte', K.land, '#8a6a3a', 2.5], ['ITA/Alessandria', `rgba(184,134,43,${.08 + .25 * kp})`, `rgba(122,83,32,${.3 + .5 * kp})`, 3]]);
  c.save(); cam(cx, cy, s); riverLine(M.riv.Po || [], 1, s, 6); c.restore();
  [[440, 560], [520, 640], [600, 720], [460, 720], [560, 820], [660, 830]].forEach(([mx, my], i) => { const [x, y] = atMap(mx, my, s, cx, cy), k = pop(t, T.col - .2 + i * .07, .4); if (k <= 0) return;
    c.save(); c.translate(x, y); const z = Math.min(k, 1.05) * s / 1.35; c.scale(z, z); c.fillStyle = '#9db06a'; c.beginPath(); c.moveTo(-60, 20); c.quadraticCurveTo(0, -60, 60, 20); c.closePath(); c.fill();
    c.strokeStyle = '#5d7d38'; c.lineWidth = 4; c.setLineDash([2, 9]); c.lineCap = 'round'; for (let r = 0; r < 3; r++) { c.beginPath(); c.moveTo(-40 + r * 6, 8 - r * 14); c.lineTo(40 - r * 6, 8 - r * 14); c.stroke(); } c.restore(); });
  let [x, y] = mapAt(M, 'tortona', s, cx, cy); pin(x, y, pop(t, T.wt - .35, .45)); tag('Tortona', x - 10, y - 100, pop(t, T.wt - .25, .45), true, 36);
  [x, y] = atMap(250, 520, s, cx, cy); tag('Piemonte', x, y, pop(t, S.where + .05, .45), false, 30);
  tag(TX.where, 540, 1470, pop(t, T.tor - .2, .45), true, 28); vignette(); }
function shCrisis(t) { bgPaper(t, .1); calendarPage(540, 520, .5, pop(t, S.crisis + .05, .45), '’80', 'anni'); const go = io(seg(t, T.ott - .2, T.sco + .4));
  for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { const n = r * 6 + i, x = 140 + i * 160, y = 1000 + r * 170, keep = n === 8 || n === 15, d = keep ? 0 : Math.min(1, Math.max(0, go * 1.6 - rnd(n + 4) * .6));
    if (d > .02) ghostVine(x, y, .7, d); tmVine(x, y, .7, pop(t, S.crisis + .05 + n * .02, .35), 0, 1 - d); }
  tag(TX.crisis, 540, 1450, pop(t, T.sco - .3, .45), true, 30); }
function shY2000(t) { bgPaper(t, .1); calendarPage(270, 520, .48, pop(t, S.y2000 + .05, .45), '2000', ''); const sz = 58, gp = 8, x0 = 540 - (12 * sz + 11 * gp) / 2, y0 = 800;
  for (let r = 0; r < 8; r++) for (let i = 0; i < 12; i++) { const solid = (r === 3 && (i === 5 || i === 6)) || (r === 4 && i === 5), maybe = r === 4 && i === 6;
    const k = solid ? pop(t, T.tre - .35 + (i - 5) * .12 + (r - 3) * .2, .45) : maybe ? pop(t, T.qua - .3, .45) : pop(t, S.y2000 + .05 + (r * 12 + i) * .004, .3);
    haCell(x0 + i * (sz + gp), y0 + r * (sz + gp), sz, k, solid ? 1 : maybe ? 2 : 0); }
  const kc = pop(t, T.ett - .3, .45); if (kc > 0) { c.save(); c.globalAlpha = Math.min(1, kc); txt('3–4', 740, 520, 120, { serif: true, w: 800, col: K.wine }); txt('ettari', 740, 600, 40, { w: 800, col: K.bronze }); c.restore(); }
  tag(TX.y2000, 540, 1450, pop(t, T.ett - .1, .45), true, 30); }
function shToday(t) { const u = io(seg(t, S.today + .1, T.et2 + .3)); landscape(false, [u, u * 1.1 - .05, u * 1.2 - .1]);
  c.save(); c.globalAlpha = Math.min(1, pop(t, S.today + .05, .45)); calendarPage(540, 520, .42, 1, 'oggi', ''); c.restore();
  fadeB(1380, 1530); tag(TX.today, 540, 1450, pop(t, T.cen - .3, .45), true, 30); }
function shDerthona(t) { bgPaper(t, .1); const kb = pop(t, S.derthona + .05, .45); bottleB(330, 960, 1.4, kb, { glass: '#5f6e34', label: '#f6ecd4', capsule: '#c9b24a', band: '#8a9a3a' });
  if (kb > 0) { c.save(); c.translate(330, 960); const z = 1.4 * Math.min(kb, 1.05); c.scale(z, z); fitTxt('Derthona', 0, 56, 24, 110, { serif: true, w: 800, col: K.ink }); c.restore(); }
  const kl = pop(t, T.der - .3, .45); if (kl > 0) { c.save(); c.globalAlpha = Math.min(1, kl); c.strokeStyle = K.gold; c.lineWidth = 6; c.beginPath(); c.arc(330, 1040, 150, 0, 7); c.stroke(); c.restore(); }
  scrollTale(760, 700, .5, pop(t, T.ant - .45, .45), 'Derthona'); arrowLine(760, 800, 760, 930, io(seg(t, T.ant - .1, T.to2 - .1)), K.gold, 8); tag('Tortona', 760, 1000, pop(t, T.to2 - .3, .45), true, 40);
  tag(TX.derthona, 540, 1450, pop(t, T.to2, .45), true, 28); }
function shStyle(t) { bgPaper(t, .1); const kg = pop(t, S.style + .05, .45); if (kg > 0) { c.save(); c.translate(290, 880); const z = Math.min(kg, 1.05); c.scale(z, z); glass(0, 0, .95, WHITE[0], WHITE[1], .55, t); c.restore(); }
  sandGlass(780, 860, .95, pop(t, T.inv - .4, .45), io(seg(t, T.inv - .2, T.lun + 1.2)));
  meterH(140, 1270, 800, .88 * io(seg(t, T.aci - .2, T.viv + .3)), pop(t, T.aci - .4, .45), '#b8b040', 'acidità');
  tag(TX.style, 540, 1450, pop(t, T.lun - .3, .45), true, 30); }
function shPay(t) { landscape(true, [1, 1, 1]); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16);
  glass(760, 1250, .8, WHITE[0], WHITE[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.where - .05, shWhere, 0, 0], [S.crisis - .05, shCrisis, 0, 1], [S.y2000 - .05, shY2000, 0, 1], [S.today - .05, shToday, 0, 1], [S.derthona - .05, shDerthona, 0, 1],
  [S.style - .05, shStyle, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
