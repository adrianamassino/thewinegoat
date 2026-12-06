/* Reel "Brunello di Montalcino: the Sangiovese that waits" (Dec 2026) — uses kit.js, uses art.js. Brunello di Montalcino DOCG (DOC 1966,
   DOCG 1980): only in the comune of Montalcino (province of Siena); Sangiovese only, here called Brunello; at least two years in wood;
   released from 1 January of the fifth year after the harvest; Riserva one year later (Italian Wine Central, production rules, Dec 2026).
   Map from Natural Earth (public domain); everything else is drawn (no emblems, no producer names). */
'use strict';
kitScenes(['hook', 'where', 'grape', 'wood', 'release', 'riserva', 'docg', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-resting-by-barrel-with-red-wine.webp'], ['map', 'tools/social/pilot/brunellomap.js']]);
let BM = null; KIT.after = () => { BM = mapP(window.BRUNELLOMAP); };
const T = {
  tos: wordT(LI('hook'), 'toscana', .05), qua: wordT(LI('hook'), 'quattro', .45), ven: wordT(LI('hook'), 'venduto', .65), bru: wordT(LI('hook'), 'brunello', .85),
  com: wordT(LI('where'), 'comune', .3), mon: wordT(LI('where'), 'montalcino', .5), sie: wordT(LI('where'), 'siena', .95),
  san: wordT(LI('grape'), 'sangiovese', .4), br2: wordT(LI('grape'), 'brunello', .95),
  due: wordT(LI('wood'), 'due', .5), leg: wordT(LI('wood'), 'legno', .95),
  gen: wordT(LI('release'), 'gennaio', .4), qui: wordT(LI('release'), 'quinto', .55), vem: wordT(LI('release'), 'vendemmia', .95),
  ris: wordT(LI('riserva'), 'riserva', .2), piu: wordT(LI('riserva'), 'più', .95),
  y80: wordT(LI('docg'), '1980', .8),
  p2: wordT(LI('pay'), 'aspetta', .9),
};
const SAN = ['#7a3a5a', '#2e0e22'], RED = ['#a83a40', '#5a1418'];
/* ---------- drawings ---------- */
function cypress(x, y, h, dark) { c.save(); c.fillStyle = dark ? '#1a2230' : '#3e5a2e'; c.beginPath(); c.moveTo(x, y - h); c.quadraticCurveTo(x + h * .16, y - h * .5, x + h * .08, y); c.lineTo(x - h * .08, y); c.quadraticCurveTo(x - h * .16, y - h * .5, x, y - h); c.closePath(); c.fill(); c.restore(); }
function tuscany(dark) {   // a hilltop town above rolling hills, cypresses and vines
  const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, dark ? '#141a2a' : '#dce6ee'); g.addColorStop(1, dark ? '#2a2a3a' : '#f6ecd6'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const hill = new Path2D('M-20,1000 Q300,620 560,640 Q820,660 1100,940 L1100,1920 L-20,1920 Z'); c.fillStyle = dark ? '#232838' : '#c8b884'; c.fill(hill);
  c.fillStyle = dark ? '#2e2e3a' : '#d8c4a0'; [[400, 650, 90, 70], [490, 620, 80, 100], [570, 640, 100, 70], [660, 660, 70, 50]].forEach(([x, y, w, h]) => c.fillRect(x, y - h, w, h)); c.fillRect(515, 470, 36, 160);
  c.fillStyle = dark ? '#3a3a48' : '#b86a3a'; [[400, 580, 90], [490, 520, 80], [570, 570, 100], [660, 610, 70]].forEach(([x, y, w]) => { c.beginPath(); c.moveTo(x - 6, y); c.lineTo(x + w / 2, y - 26); c.lineTo(x + w + 6, y); c.closePath(); c.fill(); });
  [[300, 760, 120], [340, 770, 100], [780, 800, 120], [820, 810, 100]].forEach(([x, y, h]) => cypress(x, y, h, dark));
  const fields = new Path2D('M-20,1180 Q540,960 1100,1150 L1100,1920 L-20,1920 Z'); c.fillStyle = dark ? '#1a2030' : '#9cb072'; c.fill(fields);
  c.save(); c.clip(fields); c.strokeStyle = dark ? 'rgba(150,170,110,.35)' : '#5a7a34'; c.lineWidth = 12; c.lineCap = 'round'; c.setLineDash([2, 26]); for (let i = 0; i < 9; i++) { const y = 1100 + i * 80; c.beginPath(); for (let x = -40; x <= 1120; x += 20) c.lineTo(x, y + 18 * Math.sin(x / 220 + i)); c.stroke(); } c.restore(); }
function yearLine(x0, x1, y, n, v, k, labels, hi) {   // a line of years from the harvest to the release
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = 'rgba(122,83,32,.3)'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y); c.lineTo(x1, y); c.stroke();
  c.strokeStyle = K.wine; c.beginPath(); c.moveTo(x0, y); c.lineTo(lerp(x0, x1, Math.min(1, v)), y); c.stroke();
  for (let i = 0; i <= n; i++) { const x = lerp(x0, x1, i / n), on = v * n >= i - .02; c.fillStyle = on ? (i === hi ? K.gold : K.wine) : '#e8dcc0'; c.beginPath(); c.arc(x, y, i === hi ? 30 : 22, 0, 7); c.fill(); if (labels[i]) txt(labels[i], x, y + 70, 28, { w: 800, col: K.bronze }); }
  c.restore(); }
function popGlass(x, y, s, k, cols, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); glass(0, 0, s, cols[0], cols[1], .5, t); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { tuscany(false); const kc = t - (T.qua - .5); if (kc > 0) for (let i = 0; i < 4; i++) calendarPage(210 + i * 220, 1380, .3, pop(kc, i * .22, .4), String(i + 1), 'anno');
  tag('Toscana', 540, 900, pop(t, T.tos - .1, .45), true, 36); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 84); }
function shWhere(t) { sea(false); if (!BM) return; const M = BM.bm, [cx, cy, s] = camEase([[0, 500, 520, .9], [T.com - .3, 520, 560, 1.3]], t), kp = io(seg(t, T.mon - .4, T.mon + .3));
  drawMap(M, s, cx, cy, [['ITA', K.land2, '#8a6a3a', 2], ['ITA:Toscana', K.land, '#8a6a3a', 2.5], ['ITA/Siena', `rgba(184,134,43,${.08 + .25 * kp})`, `rgba(122,83,32,${.3 + .5 * kp})`, 3], ['ITA/Grosseto', null, 'rgba(138,106,58,.45)', 1.5], ['ITA/Arezzo', null, 'rgba(138,106,58,.45)', 1.5]]);
  let [x, y] = mapAt(M, 'montalcino', s, cx, cy); const kz = pop(t, T.com - .2, .45); if (kz > 0) { c.save(); c.globalAlpha = Math.min(1, kz); c.fillStyle = 'rgba(184,134,43,.3)'; c.beginPath(); c.arc(x, y, 120 * s / 1.3, 0, 7); c.fill(); c.strokeStyle = K.bronze; c.lineWidth = 4; c.setLineDash([12, 9]); c.stroke(); c.restore(); }
  pin(x, y, pop(t, T.mon - .35, .45)); tag('Montalcino', x, y - 100, pop(t, T.mon - .25, .45), true, 38);
  [x, y] = mapAt(M, 'siena', s, cx, cy); disc(x, y, 10); tag('Siena', x, y - 56, pop(t, S.where + .1, .45), false, 30); tag(TX.where, 540, 1470, pop(t, T.sie - .1, .45), true, 28); vignette(); }
function shGrape(t) { bgPaper(t, .12); grapes(540, 820, 1.4 * Math.min(1.05, pop(t, S.grape + .05, .45)), SAN, Math.sin(t) * .03, 6); tag('Sangiovese', 540, 1080, pop(t, T.san - .3, .45), true, 44);
  tag('= Brunello', 540, 1170, pop(t, T.br2 - .3, .45), false, 40); tag(TX.grape, 540, 1450, pop(t, T.br2, .45), true, 32); }
function shWood(t) { bgPaper(t, .12); barrelS(540, 840, 1.6, pop(t, S.wood + .05, .45)); const kd = pop(t, T.due - .3, .45);
  if (kd > 0) { c.save(); c.translate(860, 520); const z = Math.min(kd, 1.05); c.scale(z, z); disc(0, 0, 105); txt('2+', 0, 10, 72, { serif: true, w: 800, col: K.wine }); txt('anni', 0, 56, 28, { w: 800, col: K.bronze }); c.restore(); }
  tag(TX.wood, 540, 1450, pop(t, T.leg - .2, .45), true, 34); }
function shRelease(t) { bgPaper(t, .12); grapes(170, 640, .8 * Math.min(1.05, pop(t, S.release + .05, .45)), SAN, 0, 2); calendarPage(900, 620, .45, pop(t, Math.min(T.gen - .4, S.release + .15), .45), '1', 'gennaio');
  yearLine(140, 940, 1000, 5, io(seg(t, S.release + .2, T.vem + .2)), pop(t, S.release + .05, .45), ['vendemmia', '1', '2', '3', '4', '5° anno'], 5);
  bottleB(900, 1260, .55, pop(t, T.vem - .3, .45), { glass: '#2a0f16', label: '#f2e6c8', capsule: K.wine }); tag(TX.release, 540, 1460, pop(t, T.vem, .45), true, 24); }
function shRiserva(t) { bgPaper(t, .12); yearLine(140, 940, 900, 6, 5 / 6 + io(seg(t, T.ris - .2, T.piu)) / 6, 1, ['vendemmia', '', '', '', '', '5°', '6°'], 6);
  tag('Riserva', 940, 760, pop(t, T.ris - .2, .45), true, 40); const kb = pop(t, S.riserva + .1, .45); bottleB(540, 1200, .9, kb, { glass: '#2a0f16', label: '#f2e6c8', capsule: K.wine });
  if (kb > 0) { c.save(); c.translate(540, 1200); const z = .9 * Math.min(kb, 1.05); c.scale(z, z); fitTxt('Riserva', 0, 56, 26, 108, { serif: true, w: 800, col: K.ink }); c.restore(); } tag(TX.riserva, 540, 1450, pop(t, T.piu - .2, .45), true, 34); }
function shDocg(t) { bgPaper(t, .12); calendarPage(540, 720, .7, pop(t, S.docg + .05, .45), '1980', ''); stamp('DOCG', 540, 1120, pop(t, T.y80 - .2, .4), -.1); tag(TX.docg, 540, 1450, pop(t, T.y80, .45), true, 32); }
function shPay(t) { tuscany(true); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(760, 1250, .8, RED[0], RED[1], .5, t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.where - .05, shWhere, 0, 0], [S.grape - .05, shGrape, 0, 1], [S.wood - .05, shWood, 0, 1], [S.release - .05, shRelease, 0, 1], [S.riserva - .05, shRiserva, 0, 1],
  [S.docg - .05, shDocg, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
