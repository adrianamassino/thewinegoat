/* Reel "Sagrantino: a red full of tannin" (Dec 2026) — uses kit.js, uses art.js. Montefalco Sagrantino comes from Montefalco (province of
   Perugia, Umbria) and parts of Bevagna, Gualdo Cattaneo, Castel Ritaldi and Giano dell'Umbria; 100% Sagrantino; "one of the most tannic
   varieties in the world" (Linkiesta), "very high tannin content … highly astringent when young" (Wikipedia); long used mainly for passito;
   almost disappeared in the 1960s, brought back by a few growers; DOC 1979, DOCG 1992; at least 37 months of ageing, at least 12 in wood;
   for the passito the bunches dry on racks for at least 2 months (Consorzio Tutela Vini Montefalco; Italian Wine Central; Wikipedia).
   Map from Natural Earth (public domain); everything else is drawn. */
'use strict';
kitScenes(['hook', 'where', 'passito', 'sixties', 'docg', 'tannin', 'aging', 'rack', 'food', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-wine-barrel-among-grapevines.webp'], ['map', 'tools/social/pilot/sagrantinomap.js']]);
let SM = null; KIT.after = () => { SM = mapP(window.SAGRANTINOMAP); };
const T = {
  tan: wordT(LI('hook'), 'tanniche', .35), umb: wordT(LI('hook'), 'umbria', .7), sag: wordT(LI('hook'), 'sagrantino', .95),
  mon: wordT(LI('where'), 'montefalco', .2), per: wordT(LI('where'), 'perugia', .55), com: wordT(LI('where'), 'comuni', .85),
  pas: wordT(LI('passito'), 'passito', .45), dol: wordT(LI('passito'), 'dolce', .7), app: wordT(LI('passito'), 'appassite', .95),
  ses: wordT(LI('sixties'), 'sessanta', .15), sco: wordT(LI('sixties'), 'scomparendo', .35), vit: wordT(LI('sixties'), 'viticoltori', .6), vi2: wordT(LI('sixties'), 'vita', .97),
  y79: wordT(LI('docg'), '1979', .2), doc: wordT(LI('docg'), 'doc', .5), y92: wordT(LI('docg'), '1992', .75), dcg: wordT(LI('docg'), 'docg', .97),
  ast: wordT(LI('tannin'), 'astringente', .4), asc: wordT(LI('tannin'), 'asciuga', .8),
  m37: wordT(LI('aging'), '37', .4), aff: wordT(LI('aging'), 'affinamento', .6), m12: wordT(LI('aging'), '12', .85), leg: wordT(LI('aging'), 'legno', .97),
  anc: wordT(LI('rack'), 'ancora', .25), due: wordT(LI('rack'), 'due', .65), gra: wordT(LI('rack'), 'graticci', .97),
  car: wordT(LI('food'), 'carne', .45), sel: wordT(LI('food'), 'selvaggina', .7), frm: wordT(LI('food'), 'formaggi', .9),
  p2: wordT(LI('pay'), 'chiede', .5),
};
const SAG = ['#4a1638', '#12030c'], DEEP = ['#5a0f2a', '#1c0410'], WOOD = '#9a6434';
/* ---------- drawings ---------- */
function mixH(a, b, u) { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * u).toString(16).padStart(2, '0')).join(''); }
function rbunch(x, y, s, k, t, d = 0, n = 3, rot = 0) {   // a dark Sagrantino bunch; d 0..1 = how far it has dried (smaller, browner)
  if (k <= 0) return; const cols = [mixH(SAG[0], '#6a3a2a', d * .6), mixH(SAG[1], '#2a1008', d * .5)]; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05) * (1 - .16 * d); c.scale(z, z);
  grapes(0, 0, 1, cols, rot + Math.sin(t * .7 + n) * .03, n); c.restore(); }
function meterV(x, y, h, v, k, col, lab) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x - 44, y - h, 88, h, 44); c.fill();
  c.fillStyle = col; const hh = Math.max(88, h * v * Math.min(1, k)); rr(x - 44, y - hh, 88, hh, 44); c.fill(); c.restore(); if (lab) tag(lab, x, y + 64, k, false, 34); }
function rack(x, y, w, k, tiers = 1) {   // wooden racks (graticci): cane mats on a frame, one above the other
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = '#6a4424'; const top = y - (tiers - 1) * 230;
  [-w / 2 - 14, w / 2 - 6].forEach((a) => { rr(x + a, top - 40, 20, (tiers - 1) * 230 + 200, 6); c.fill(); });
  for (let i = 0; i < tiers; i++) { const yy = top + i * 230; c.fillStyle = '#d8b878'; rr(x - w / 2, yy - 12, w, 24, 6); c.fill(); c.strokeStyle = 'rgba(122,83,32,.55)'; c.lineWidth = 3;
    for (let j = 1; j < 36; j++) { const xx = x - w / 2 + j * w / 36; c.beginPath(); c.moveTo(xx, yy - 12); c.lineTo(xx, yy + 12); c.stroke(); } } c.restore(); }
function vinePlant(x, y, s, k, young = false, fade = 0) {   // a vine on a stake: trunk, two arms, leaves (young: thin, light green)
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k) * (1 - fade); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.lineCap = 'round';
  c.strokeStyle = '#b49a6c'; c.lineWidth = 6; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -260); c.stroke();
  c.strokeStyle = young ? '#7a6a3a' : '#5a3a1e'; c.lineWidth = young ? 9 : 18; c.beginPath(); c.moveTo(4, 0); c.quadraticCurveTo(14, -90, 2, -170); c.stroke();
  c.lineWidth = young ? 6 : 11; c.beginPath(); c.moveTo(2, -170); c.quadraticCurveTo(-60, -190, -110, -176); c.moveTo(2, -170); c.quadraticCurveTo(60, -194, 112, -180); c.stroke(); c.restore();
  const L = young ? [[-60, -200, .34], [52, -206, .3]] : [[-96, -206, .42], [-40, -222, .38], [40, -224, .4], [98, -210, .42]];
  c.save(); c.globalAlpha = Math.min(1, k) * (1 - fade); L.forEach(([a, b, zz], i) => vineLeaf(x + a * s, y + b * s, zz * s * (young ? .9 : 1), 0, (i % 2 ? .4 : -.4))); c.restore(); }
function cracks(x, y, w, h, k) {   // dry, cracked earth (the feeling of tannin drying the mouth): mud cells that open up as k grows
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k * 1.5); c.fillStyle = '#8a5a2a'; rr(x - w / 2, y - h / 2, w, h, 40); c.fill(); c.clip();
  const nx = 7, ny = 3, cw = w / nx, ch = h / ny, P = (i, j) => [x - w / 2 + i * cw + (i > 0 && i < nx ? (rnd(i * 7 + j) - .5) * cw * .5 : 0), y - h / 2 + j * ch + (j > 0 && j < ny ? (rnd(i + j * 11) - .5) * ch * .5 : 0)];
  const gap = 3 + 9 * Math.min(1, k); for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const q = [P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)], mx = q.reduce((a, p) => a + p[0], 0) / 4, my = q.reduce((a, p) => a + p[1], 0) / 4;
    c.fillStyle = (i + j) % 2 ? '#dcbc8c' : '#d2b07e'; c.beginPath(); q.forEach(([px, py], n) => { const dx = px - mx, dy = py - my, L = Math.hypot(dx, dy), f = Math.max(0, (L - gap) / L); n ? c.lineTo(mx + dx * f, my + dy * f) : c.moveTo(mx + dx * f, my + dy * f); }); c.closePath(); c.fill(); }
  c.restore(); }
function steak(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#3a3a3a'; rr(-170, -110, 340, 220, 24); c.fill();
  c.strokeStyle = '#555'; c.lineWidth = 8; for (let i = 0; i < 7; i++) { c.beginPath(); c.moveTo(-150 + i * 50, -100); c.lineTo(-150 + i * 50, 100); c.stroke(); }
  c.fillStyle = '#7a3a22'; c.beginPath(); c.ellipse(0, 0, 130, 80, -.15, 0, 7); c.fill(); c.fillStyle = '#f0d8b0'; c.beginPath(); c.ellipse(-96, 10, 26, 50, -.2, 0, 7); c.fill();
  c.strokeStyle = '#3a1a0a'; c.lineWidth = 9; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-70 + i * 46, -56); c.lineTo(-20 + i * 46, 56); c.stroke(); } c.restore(); }
function stewPot(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 7; c.lineCap = 'round'; for (let i = 0; i < 3; i++) { const ph = (t * .5 + i / 3) % 1; c.globalAlpha = Math.sin(ph * Math.PI) * .8; c.beginPath();
    c.moveTo(-50 + i * 50, -110 - ph * 90); c.bezierCurveTo(-70 + i * 50, -150 - ph * 90, -30 + i * 50, -170 - ph * 90, -50 + i * 50, -210 - ph * 90); c.stroke(); } c.globalAlpha = 1;
  c.fillStyle = '#2e2a2a'; c.beginPath(); c.moveTo(-150, -90); c.lineTo(150, -90); c.quadraticCurveTo(150, 110, 0, 110); c.quadraticCurveTo(-150, 110, -150, -90); c.fill();
  rr(-190, -70, 50, 24, 10); c.fill(); rr(140, -70, 50, 24, 10); c.fill(); c.fillStyle = '#6a2414'; c.beginPath(); c.ellipse(0, -90, 150, 30, 0, 0, 7); c.fill();
  c.fillStyle = '#8a3a1e'; [[-60, -94], [10, -86], [70, -96], [-10, -100]].forEach(([a, b]) => { c.beginPath(); c.ellipse(a, b, 26, 14, .3, 0, 7); c.fill(); }); c.restore(); }
function cheese(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#e8c870'; c.beginPath(); c.moveTo(-150, 70); c.lineTo(150, 70); c.lineTo(110, -60); c.closePath(); c.fill();
  c.fillStyle = '#b8862b'; c.beginPath(); c.moveTo(-150, 70); c.lineTo(150, 70); c.lineTo(150, 96); c.lineTo(-150, 96); c.closePath(); c.fill(); c.fillStyle = '#9a6a1e'; c.beginPath(); c.moveTo(150, 70); c.lineTo(110, -60); c.lineTo(122, -60); c.lineTo(162, 70); c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,255,255,.35)'; [[20, 30], [70, 10], [-40, 50]].forEach(([a, b]) => { c.beginPath(); c.arc(a, b, 5, 0, 7); c.fill(); }); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 100);
  rbunch(430, 1060, 1.5, pop(t, .35, .5), t, 0, 4); meterV(830, 1340, 600, .95 * io(seg(t, T.tan - .5, T.tan + .4)), pop(t, T.tan - .6, .45), K.wine, TX.tan);
  sparkle(830, 760, seg(t, T.tan + .2, T.tan + .9), 10, 70); }
function shWhere(t) { sea(false); if (!SM) return; const M = SM.um, cm = camEase([[0, 540, 520, 1.0], [T.mon - .5, 470, 420, 2.2]], t), [cx, cy, s] = cm, pk = io(seg(t, T.per - .4, T.per + .2));
  drawMap(M, s, cx, cy, [['ITA', K.land, '#8a6a3a', 2.5], ['ITA:Toscana', K.land2, 'rgba(138,106,58,.5)', 1.5], ['ITA:Marche', K.land2, 'rgba(138,106,58,.5)', 1.5], ['ITA:Lazio', K.land2, 'rgba(138,106,58,.5)', 1.5],
    ['ITA:Umbria', '#efe0bd', K.wine, 3], ['ITA/Perugia', `rgba(140,42,79,${.12 + .3 * pk})`, 'rgba(138,106,58,.6)', 1.5]]);
  c.save(); cam(cx, cy, s); riverLine(M.riv.Tevere || [], 1, s, 5); c.restore();
  const [mx, my] = mapAt(M, 'montefalco', s, cx, cy); pin(mx, my, pop(t, T.mon - .3, .45)); tag('Montefalco', mx, my - 92, pop(t, T.mon - .25, .45), true, 40);
  const [px, py] = mapAt(M, 'perugia', s, cx, cy); const kp = pop(t, T.per - .3, .45); if (kp > 0) { disc(px, py, 12, { fill: K.bronze }); tag('Perugia', px, py - 52, kp, false, 34); }
  ['bevagna', 'gualdo', 'castelritaldi', 'giano'].forEach((p, i) => { const [x, y] = mapAt(M, p, s, cx, cy), k = pop(t, T.com - .4 + i * .1, .4); if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); disc(x, y, 11, { fill: K.wineL }); c.restore(); } });
  tag(TX.where, 540, 1470, pop(t, T.umb - 1, .45), true, 46); vignette(); }
function shPassito(t) { bgPaper(t, .16); sun(860, 430, 90, t); const d = io(seg(t, S.passito + .3, T.app + .2)); rack(500, 1010, 720, pop(t, S.passito + .05, .45));
  [[260, 0], [410, 1], [560, 2], [710, 3]].forEach(([x, i]) => rbunch(x, 940, .62, pop(t, S.passito + .15 + i * .1, .4), t, d, i + 2, (i % 2 ? .2 : -.2)));
  const k = pop(t, T.dol - .45, .45); if (k > 0) { glass(540, 1380, .62 * Math.min(k, 1.05), DEEP[0], DEEP[1], .5, t); cubes(780, 1330, 1, 3); }
  tag(TX.passito, 540, 560, pop(t, T.pas - .3, .45), true, 48); }
function shSixties(t) { bgPaper(t, .1); calendarPage(540, 520, .75, pop(t, T.ses - .4, .45), '’60', TX.anni);
  for (let i = 0; i < 5; i++) { const x = 180 + i * 180, f = seg(t, T.sco - .4 + i * .14, T.sco + .1 + i * .14) * (i === 2 ? .55 : .95); vinePlant(x, 1330, .9, pop(t, S.sixties + .1, .45), false, t < T.vit ? f : .95 * (i !== 2)); }
  for (let i = 0; i < 5; i++) { const k = pop(t, T.vit - .2 + i * .1, .45); if (k > 0) vinePlant(180 + i * 180, 1330, .9, k, true); }
  tag(TX.sixties, 540, 820, pop(t, T.sco - .3, .45) * (1 - seg(t, T.vit - .3, T.vit)), true, 44); tag(TX.saved, 540, 820, pop(t, T.vit - .1, .45), true, 44);
  if (t > T.vit) for (let i = 0; i < 5; i++) sparkle(180 + i * 180, 1080, seg(t, T.vit + i * .1, T.vi2 + .6), 7, 40); }
function shDocg(t) { bgPaper(t, .12); bottleB(540, 1080, 1.35, pop(t, S.docg + .05, .45), { glass: '#2a1018', label: '#f2e6c8', band: K.wine });
  stamp(TX.doc, 300, 600, pop(t, T.y79 - .2, .4), -.14); stamp(TX.docg, 780, 760, pop(t, T.y92 - .2, .4), .1, K.wine); }
function shTannin(t) { bgPaper(t, .1); cracks(540, 1330, 900, 360, seg(t, T.asc - .4, T.asc + .5)); glass(380, 980, 1.05 * Math.min(1.05, pop(t, S.tannin + .05, .45)), DEEP[0], DEEP[1], .6, t);
  meterV(800, 1100, 560, .95 * io(seg(t, S.tannin + .2, T.ast + .2)), pop(t, S.tannin + .1, .45), K.wine, null); tag(TX.tannin, 540, 520, pop(t, T.ast - .3, .45), true, 52); }
function shAging(t) { bgPaper(t, .12); const u = io(seg(t, T.m37 - .3, S.rack - .4));
  tag(TX.m37, 540, 470, pop(t, T.m37 - .3, .45), true, 54); barrelS(300, 1250, .9, pop(t, T.m12 - .4, .45)); tag(TX.m12, 300, 1450, pop(t, T.leg - .5, .45), false, 40);
  const k = pop(t, S.aging + .05, .45); if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); for (let i = 0; i < 37; i++) { const r = Math.floor(i / 10), col = i % 10, x = 205 + col * 74, y = 640 + r * 74, on = i < Math.round(37 * u);
      c.fillStyle = on ? (i < 12 ? WOOD : K.wineL) : 'rgba(122,83,32,.16)'; rr(x - 30, y - 30, 60, 60, 14); c.fill(); if (i < 12 && t > T.m12 - .3) { c.strokeStyle = K.gold; c.lineWidth = 4; c.stroke(); } } c.restore(); }
  bottleB(760, 1260, .95, pop(t, T.aff - .3, .45), { glass: '#2a1018', label: '#f2e6c8', band: K.wine }); }
function shRack(t) { bgPaper(t, .18); const d = io(seg(t, S.rack + .2, S.food - .2)); rack(540, 1240, 820, pop(t, S.rack + .05, .45), 3);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 4; i++) rbunch(260 + i * 186, 1240 - (2 - r) * 230 - 70, .5, pop(t, S.rack + .15 + (r * 4 + i) * .05, .35), t, d, (i + r) % 3 + 2, (i % 2 ? .25 : -.2));
  calendarPage(830, 470, .5, pop(t, T.due - .4, .45), '2', TX.mesi); tag(TX.rack, 430, 470, pop(t, T.anc - .2, .45), true, 40); }
function shFood(t) { bgPaper(t, .12); steak(300, 1000, .95, pop(t, T.car - .4, .45)); stewPot(770, 1030, .95, pop(t, T.sel - .4, .45), t); cheese(540, 1390, .95, pop(t, T.frm - .4, .45));
  glass(540, 760, .55 * Math.min(1.05, pop(t, S.food + .05, .45)), DEEP[0], DEEP[1], .6, t); tag(TX.food, 540, 470, pop(t, S.food + .1, .45), true, 44); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(540, 1250, .95, DEEP[0], DEEP[1], .6, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.where - .05, shWhere, 0, 0], [S.passito - .05, shPassito, 0, 1], [S.sixties - .05, shSixties, 0, 1], [S.docg - .05, shDocg, 0, 1], [S.tannin - .05, shTannin, 0, 1],
  [S.aging - .05, shAging, 0, 1], [S.rack - .05, shRack, 0, 1], [S.food - .05, shFood, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
