/* Reel "Lugana: the white between two regions" (Dec 2026) — uses kit.js, uses art.js. Lugana DOC (D.P.R. 21 July 1967): south of Lake
   Garda, all of Sirmione and parts of Desenzano, Lonato, Pozzolengo (Brescia, Lombardy) and Peschiera del Garda (Verona, Veneto); at least
   90% Turbiana, also called Trebbiano di Lugana; stratified clay soils of morainic origin, hard in drought and muddy in the rain; types
   Lugana, Superiore, Riserva (24 months, 6 in bottle), Vendemmia Tardiva, Spumante; written mentions of the wine in 1595 and 1693
   (disciplinare "Lugana", art. 1–3, 5, 9). Map and lakes from Natural Earth (public domain); everything else is drawn (no emblems). */
'use strict';
kitScenes(['hook', 'where', 'y1967', 'grape', 'soil', 'types', 'riserva', 'history', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-straw-hat-carrying-grape-basket.webp'], ['map', 'tools/social/pilot/luganamap.js']]);
let GM = null; KIT.after = () => { GM = mapP(window.LUGANAMAP); };
const T = {
  gar: wordT(LI('hook'), 'garda', .2), reg: wordT(LI('hook'), 'regioni', .75), lug: wordT(LI('hook'), 'lugana', .95),
  sud: wordT(LI('where'), 'sud', .15), lom: wordT(LI('where'), 'lombardia', .3), ven: wordT(LI('where'), 'veneto', .4), sir: wordT(LI('where'), 'sirmione', .52), des: wordT(LI('where'), 'desenzano', .64),
  lon: wordT(LI('where'), 'lonato', .74), poz: wordT(LI('where'), 'pozzolengo', .86), pes: wordT(LI('where'), 'peschiera', .97),
  y67: wordT(LI('y1967'), '1967', .8),
  p90: wordT(LI('grape'), '90', .2), tur: wordT(LI('grape'), 'turbiana', .4), tre: wordT(LI('grape'), 'trebbiano', .8),
  arg: wordT(LI('soil'), 'argille', .2), mor: wordT(LI('soil'), 'morenica', .45), sic: wordT(LI('soil'), 'siccità', .65), fan: wordT(LI('soil'), 'fangose', .8), pio: wordT(LI('soil'), 'pioggia', .97),
  sup: wordT(LI('types'), 'superiore', .35), ris: wordT(LI('types'), 'riserva', .5), vt: wordT(LI('types'), 'tardiva', .78), spu: wordT(LI('types'), 'spumante', .97),
  v24: wordT(LI('riserva'), 'ventiquattro', .5), sei: wordT(LI('riserva'), 'sei', .75), bot: wordT(LI('riserva'), 'bottiglia', .97),
  doc: wordT(LI('history'), 'documenti', .7), cin: wordT(LI('history'), 'cinquecento', .97),
  p2: wordT(LI('pay'), 'regioni', .9),
};
const WHT = ['#f4eca8', '#d8c46a'], GOLD = ['#f0c860', '#b07a1a'], TUR = ['#e8eaa8', '#a8a44e'], LAKE = ['#8fb6c9', '#5f8fa8'];
/* ---------- drawings ---------- */
function lakeScene(t, k) { const g = c.createLinearGradient(0, 0, 0, 820); g.addColorStop(0, '#d2e2ea'); g.addColorStop(1, '#f2ead8'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#a8b4bc'; c.beginPath(); c.moveTo(0, 820); for (let x = 0; x <= W; x += 30) c.lineTo(x, 760 - 70 * Math.sin(x / 260 + 1) - 30 * Math.sin(x / 90)); c.lineTo(W, 820); c.closePath(); c.fill();
  const lg = c.createLinearGradient(0, 820, 0, 1040); lg.addColorStop(0, LAKE[0]); lg.addColorStop(1, LAKE[1]); c.fillStyle = lg; c.fillRect(0, 820, W, 220);
  c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 4; for (let i = 0; i < 7; i++) { const yy = 840 + i * 28, x = (rnd(i) * 900 + t * 26) % 1200 - 60; c.beginPath(); c.moveTo(x, yy); c.lineTo(x + 80, yy); c.stroke(); }
  c.fillStyle = '#9fb26e'; c.beginPath(); c.moveTo(0, 1040); for (let x = 0; x <= W; x += 30) c.lineTo(x, 1030 - 20 * Math.sin(x / 300)); c.lineTo(W, H); c.lineTo(0, H); c.closePath(); c.fill();
  c.strokeStyle = '#6f8a44'; c.lineWidth = 7; for (let i = 0; i < 9; i++) { const y = 1070 + i * 42; c.beginPath(); for (let x = -20; x <= W + 20; x += 40) c.lineTo(x, y + 6 * Math.sin(x / 120 + i)); c.stroke(); } }
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
function meterH(x, y, w, v, k, col, ticks) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x, y - 34, w, 68, 34); c.fill(); c.fillStyle = col; rr(x, y - 34, Math.max(68, w * v), 68, 34); c.fill();
  if (ticks) ticks.forEach(([u, s]) => { c.fillStyle = K.bronze; c.fillRect(x + w * u - 2, y + 38, 4, 16); txt(s, x + w * u, y + 78, 30, { w: 800, col: K.bronze }); }); c.restore(); }
function clayPanel(x, y, w, h, k, t, wet) {   // a block of clay: dry and cracked under the sun, or muddy with puddles under the rain
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.beginPath(); rr(x - w / 2, y, w, h, 26); c.save(); c.clip();
  c.fillStyle = wet ? '#8a6446' : '#c8a070'; c.fillRect(x - w / 2, y, w, h);
  if (!wet) { c.strokeStyle = '#8a6440'; c.lineWidth = 5; for (let i = 0; i < 14; i++) { let px = x - w / 2 + rnd(i) * w, py = y + rnd(i + 3) * h; c.beginPath(); c.moveTo(px, py); for (let j = 0; j < 4; j++) { px += (rnd(i * 5 + j) - .5) * 120; py += (rnd(i * 7 + j) - .5) * 120; c.lineTo(px, py); } c.stroke(); } }
  else { c.fillStyle = 'rgba(140,180,200,.75)'; for (let i = 0; i < 6; i++) { c.beginPath(); c.ellipse(x - w / 2 + 50 + rnd(i) * (w - 100), y + 40 + rnd(i + 2) * (h - 80), 40 + rnd(i + 4) * 40, 12 + rnd(i + 5) * 8, 0, 0, 7); c.fill(); }
    c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 3; for (let i = 0; i < 6; i++) { const p = (t * 1.2 + rnd(i + 9)) % 1; c.beginPath(); c.arc(x - w / 2 + 50 + rnd(i) * (w - 100), y + 40 + rnd(i + 2) * (h - 80), 10 + p * 30, 0, 7); c.stroke(); } }
  c.restore(); c.restore(); }
function rainCloud(x, y, k, t) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = '#9aa6b0'; [[-60, 0, 60], [0, -30, 70], [70, 0, 58]].forEach(([a, b, r]) => { c.beginPath(); c.arc(x + a, y + b, r, 0, 7); c.fill(); }); c.fillRect(x - 110, y, 230, 50);
  c.strokeStyle = '#6a9ab8'; c.lineWidth = 5; c.lineCap = 'round'; for (let i = 0; i < 7; i++) { const p = (t * 1.4 + i / 7) % 1, xx = x - 90 + i * 30; c.beginPath(); c.moveTo(xx, y + 70 + p * 120); c.lineTo(xx - 10, y + 100 + p * 120); c.stroke(); } c.restore(); }
function sparkBottle(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#2c3a26'; c.beginPath(); c.moveTo(-90, 260); c.lineTo(-90, -40); c.bezierCurveTo(-90, -120, -34, -140, -30, -210); c.lineTo(-30, -300); c.lineTo(30, -300); c.lineTo(30, -210);
  c.bezierCurveTo(34, -140, 90, -120, 90, -40); c.lineTo(90, 260); c.quadraticCurveTo(90, 280, 70, 280); c.lineTo(-70, 280); c.quadraticCurveTo(-90, 280, -90, 260); c.closePath(); c.fill(); c.fillStyle = '#c9a646'; c.beginPath(); c.moveTo(-34, -306); c.lineTo(34, -306); c.lineTo(38, -160); c.lineTo(-38, -160); c.closePath(); c.fill();
  c.fillStyle = '#f4ecd6'; rr(-78, 20, 156, 170, 12); c.fill(); c.restore(); }
function scroll(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 22; c.shadowOffsetY = 8;
  c.fillStyle = '#efe0b8'; rr(-220, -260, 440, 520, 18); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = '#e2cf9c'; rr(-240, -280, 480, 44, 22); c.fill(); rr(-240, 236, 480, 44, 22); c.fill();
  c.fillStyle = 'rgba(90,60,30,.45)'; for (let i = 0; i < 8; i++) { rr(-170, -200 + i * 46, 340 - (i % 3) * 50, 12, 6); c.fill(); } c.fillStyle = '#9a1e2a'; c.beginPath(); c.arc(130, 180, 44, 0, 7); c.fill(); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { lakeScene(t, 1); fadeB(1330, 1480); glass(860, 1290, .75 * Math.min(1.05, pop(t, T.lug - .45, .45)), WHT[0], WHT[1], .5, t); grapes(300, 1250, .7 * Math.min(1.05, pop(t, .5, .45)), TUR, Math.sin(t) * .03, 3);
  title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); }
function shWhere(t) { sea(false); if (!GM) return; const M = GM.lg, [cx, cy, s] = camEase([[0, 470, 470, 1.1], [S.where + .25, 400, 540, 1.6]], t), kl = seg(t, T.lom - .3, T.lom + .2), kv = seg(t, T.ven - .3, T.ven + .2);
  const lakes = Object.keys(M.P).filter((k) => k.startsWith('lake:')).map((k) => [k, '#b8d2de', '#7fa6b8', 1.5]);
  drawMap(M, s, cx, cy, [['ITA', K.land2, '#8a6a3a', 2], ['ITA:Lombardia', `rgba(184,134,43,${.05 + .25 * kl})`, '#8a6a3a', 2.5], ['ITA:Veneto', `rgba(140,42,79,${.05 + .25 * kv})`, '#8a6a3a', 2.5], ['ITA/Brescia', null, 'rgba(138,106,58,.45)', 1.5], ['ITA/Verona', null, 'rgba(138,106,58,.45)', 1.5], ...lakes]);
  let [x, y] = atMap(500, 190, s, cx, cy); tag('Lago di Garda', x, y, pop(t, S.where + .2, .45), false, 28); [x, y] = atMap(200, 300, s, cx, cy); tag('Lombardia', x, y, pop(t, T.lom - .3, .45), false, 32); [x, y] = atMap(640, 400, s, cx, cy); tag('Veneto', x, y, pop(t, T.ven - .3, .45), true, 32);
  [['sirmione', 'Sirmione', T.sir, 0, -52], ['desenzano', 'Desenzano', T.des, -40, 52], ['lonato', 'Lonato', T.lon, -40, -52], ['pozzolengo', 'Pozzolengo', T.poz, 0, 52], ['peschiera', 'Peschiera', T.pes, 60, -52]].forEach(([p, n, tt, dx, dy]) => {
    const [px, py] = mapAt(M, p, s, cx, cy), k = pop(t, tt - .35, .45); if (k > 0) { disc(px, py, 12 * Math.min(1, k), { bg: K.wine }); tag(n, px + dx, py + dy, k, true, 28); } });
  tag(TX.where, 540, 1470, pop(t, T.sud - .2, .45), true, 32); vignette(); }
function shY1967(t) { bgPaper(t, .12); bottleB(360, 1100, 1.1, pop(t, S.y1967 + .05, .45), { glass: '#b9c48a', label: '#f4ecd6', band: K.gold }); calendarPage(770, 760, .6, pop(t, T.y67 - .5, .45), '1967', ''); stamp('DOC', 770, 1150, pop(t, T.y67 - .2, .4), -.1); }
function shGrape(t) { bgPaper(t, .1); grapes(540, 760, .95 * Math.min(1.05, pop(t, S.grape + .05, .45)), TUR, Math.sin(t) * .03, 4); meterH(140, 1110, 800, .9 * io(seg(t, S.grape + .15, T.p90 + .4)), pop(t, S.grape + .1, .45), K.gold, [[.9, '90%']]);
  tag('Turbiana', 540, 1290, pop(t, T.tur - .3, .45), true, 44); tag('Trebbiano di Lugana', 540, 1390, pop(t, T.tre - .4, .45), false, 34); }
function shSoil(t) { bgPaper(t, .1); const k = pop(t, S.soil + .05, .45); clayPanel(290, 760, 440, 480, k, t, false); clayPanel(790, 760, 440, 480, k, t, true); sun(290, 600, 60, t); rainCloud(790, 560, pop(t, S.soil + .2, .45), t);
  tag('siccità', 290, 1300, pop(t, T.sic - .3, .45), false, 34); tag('pioggia', 790, 1300, pop(t, T.pio - .4, .45), false, 34); tag(TX.soil, 540, 1430, pop(t, T.mor - .3, .45), true, 34); }
function shTypes(t) { bgPaper(t, .12); const L = TX.types.split(' · '), TT = [T.sup, T.ris, T.vt, T.spu]; L.forEach((n, i) => { const x = 170 + i * 247, k = pop(t, Math.min(TT[i] - .45, S.types + .1 + i * .12), .45);
    if (i < 3) bottleB(x, 1000, .72, k, { glass: i === 2 ? '#c89a3a' : '#b9c48a', label: '#f4ecd6', band: [K.gold, K.wine, K.bronze][i] }); else sparkBottle(x, 1000, .72, k); tag(n, x, 1290, k, true, 28); }); }
function shRiserva(t) { bgPaper(t, .12); const k = pop(t, S.riserva + .05, .45), u = seg(t, S.riserva + .2, T.v24 + .2); if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); for (let i = 0; i < 24; i++) { const x = 120 + (i % 12) * 72, y = 760 + Math.floor(i / 12) * 110, on = i < u * 24;
      c.fillStyle = on ? (i >= 18 ? K.wine : K.gold) : 'rgba(122,83,32,.15)'; rr(x, y, 60, 84, 14); c.fill(); if (on) txt(String(i + 1), x + 30, y + 44, 28, { w: 800, col: K.foam }); } c.restore(); }
  bottleB(830, 1230, .5, pop(t, T.sei - .3, .45), { glass: '#b9c48a', label: '#f4ecd6', band: K.wine }); tag('24 mesi', 330, 1080, pop(t, T.v24 - .3, .45), false, 38); tag('6 in bottiglia', 620, 1080, pop(t, T.sei - .3, .45), true, 34);
  tag(TX.riserva, 540, 1440, pop(t, T.bot - .4, .45), true, 34); }
function shHistory(t) { bgPaper(t, .12); scroll(400, 1000, 1.0, pop(t, S.history + .05, .45)); calendarPage(820, 640, .48, pop(t, T.cin - .55, .45), 'XVI', 'secolo'); glass(820, 1180, .6 * Math.min(1.05, pop(t, T.doc - .4, .45)), WHT[0], WHT[1], .5, t);
  tag(TX.history, 540, 1440, pop(t, T.cin - .3, .45), true, 36); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); c.fillStyle = 'rgba(95,143,168,.35)'; c.fillRect(0, 1100, W, 120); glass(540, 1300, .85, WHT[0], WHT[1], .5, t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.where - .05, shWhere, 0, 0], [S.y1967 - .05, shY1967, 0, 1], [S.grape - .05, shGrape, 0, 1], [S.soil - .05, shSoil, 0, 1], [S.types - .05, shTypes, 0, 1],
  [S.riserva - .05, shRiserva, 0, 1], [S.history - .05, shHistory, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
