/* Reel "Grignolino: the pale red with many pips" (Dec 2026) — uses kit.js, uses art.js. Grignolino, Piedmont: native to the Monferrato
   hills between Asti and Casale; the name from "grignole", the Asti dialect word for the pips (the berries have many); firm tannins from
   the pips despite the pale colour; lively acidity; Grignolino d'Asti DOC (1973) and Grignolino del Monferrato Casalese DOC (1974), both at
   least 90% Grignolino (Wikipedia, Decanter, Wine with Seth, LMR, Dec 2026). Map from Natural Earth (public domain); everything else is
   drawn (no emblems, no producer names). */
'use strict';
kitScenes(['hook', 'where', 'name', 'tannin', 'acid', 'docs', 'grape', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-with-glasses-and-pencil-on-wine-books.webp'], ['map', 'tools/social/pilot/grignolinomap.js']]);
let GR2 = null; KIT.after = () => { GR2 = mapP(window.GRIGNOLINOMAP); };
const T = {
  pie: wordT(LI('hook'), 'piemonte', .1), chi: wordT(LI('hook'), 'chiaro', .35), gri: wordT(LI('hook'), 'grignolino', .9),
  col: wordT(LI('where'), 'colline', .2), mon: wordT(LI('where'), 'monferrato', .45), ast: wordT(LI('where'), 'asti', .75), cas: wordT(LI('where'), 'casale', .95),
  grg: wordT(LI('name'), 'grignole', .2), vin: wordT(LI('name'), 'vinaccioli', .55), tan: wordT(LI('name'), 'tanti', .95),
  tnn: wordT(LI('tannin'), 'tannini', .4), chr: wordT(LI('tannin'), 'chiaro', .95),
  aci: wordT(LI('acid'), 'unacidità', .5), viv: wordT(LI('acid'), 'vivace', .95),
  y73: wordT(LI('docs'), '1973', .45), y74: wordT(LI('docs'), '1974', .95),
  g90: wordT(LI('grape'), '90', .9),
  p2: wordT(LI('pay'), 'carattere', .9),
};
const GRG = ['#8a5a8c', '#3e1a40'], PALE = ['#e07a86', '#b03a4a'];
/* ---------- drawings ---------- */
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
let HP2 = null;
function hillPaths() { if (HP2) return HP2; const f = new Path2D(); f.moveTo(-20, 980); f.quadraticCurveTo(200, 720, 420, 860); f.quadraticCurveTo(640, 980, 820, 800); f.quadraticCurveTo(960, 700, 1100, 820); f.lineTo(1100, H); f.lineTo(-20, H); f.closePath();
  const m = new Path2D(); m.moveTo(-20, 1140); m.quadraticCurveTo(300, 900, 620, 1060); m.quadraticCurveTo(860, 1170, 1100, 1000); m.lineTo(1100, H); m.lineTo(-20, H); m.closePath();
  const n = new Path2D(); n.moveTo(-20, 1300); n.quadraticCurveTo(520, 1130, 1100, 1260); n.lineTo(1100, H); n.lineTo(-20, H); n.closePath(); HP2 = [f, m, n]; return HP2; }
function rowsOn(path, y0, y1, n, col, w) { c.save(); c.clip(path); c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.setLineDash([2, w * 2.2]);
  for (let i = 0; i < n; i++) { const y = lerp(y0, y1, i / Math.max(1, n - 1)); c.beginPath(); for (let x = -40; x <= 1120; x += 20) c.lineTo(x, y + 18 * Math.sin(x / 240 + i * .8)); c.stroke(); } c.restore(); }
function monferrato(dark) {   // the rolling hills of Monferrato, all in vines
  const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, dark ? '#141a2a' : '#d8e4ec'); g.addColorStop(1, dark ? '#2a2a3a' : '#f4ecd8'); c.fillStyle = g; c.fillRect(0, 0, W, H); const [f, m, n] = hillPaths();
  c.fillStyle = dark ? '#232838' : '#b4c49a'; c.fill(f); rowsOn(f, 760, 1000, 7, dark ? 'rgba(150,170,110,.3)' : '#7a9850', 7);
  c.fillStyle = dark ? '#1c2230' : '#9cb072'; c.fill(m); rowsOn(m, 940, 1180, 7, dark ? 'rgba(150,170,110,.35)' : '#5a7a34', 9);
  c.fillStyle = dark ? '#161b26' : '#88a060'; c.fill(n); rowsOn(n, 1180, 1700, 9, dark ? 'rgba(150,170,110,.4)' : '#4f6e2e', 12); }
function berrySection(x, y, r, k, nSeeds, glow) {   // a grape berry cut open: skin, pale flesh and the pips
  if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 30; c.shadowOffsetY = 10;
  c.fillStyle = GRG[1]; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.shadowColor = 'transparent'; const g = c.createRadialGradient(-r * .2, -r * .2, 10, 0, 0, r * .9); g.addColorStop(0, '#e8f0c8'); g.addColorStop(1, '#c8d898'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, r * .88, 0, 7); c.fill();
  for (let i = 0; i < nSeeds; i++) { const a = -Math.PI / 2 + i * Math.PI * 2 / nSeeds, px = Math.cos(a) * r * .38, py = Math.sin(a) * r * .38; c.save(); c.translate(px, py); c.rotate(a + Math.PI / 2);
    c.fillStyle = '#8a5a24'; c.beginPath(); c.moveTo(0, -r * .2); c.bezierCurveTo(r * .14, -r * .1, r * .12, r * .14, 0, r * .18); c.bezierCurveTo(-r * .12, r * .14, -r * .14, -r * .1, 0, -r * .2); c.fill();
    if (glow > 0) { c.strokeStyle = `rgba(233,201,121,${glow})`; c.lineWidth = 8; c.stroke(); } c.fillStyle = 'rgba(255,255,255,.3)'; c.beginPath(); c.ellipse(-r * .03, -r * .06, r * .03, r * .07, 0, 0, 7); c.fill(); c.restore(); }
  c.restore(); }
function meterH(x, y, w, v, k, col, label, ticks) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x, y - 34, w, 68, 34); c.fill(); c.fillStyle = col; rr(x, y - 34, Math.max(68, w * v), 68, 34); c.fill();
  if (label) txt(label, x + 10, y - 66, 36, { w: 800, col: K.bronze, al: 'left' }); if (ticks) ticks.forEach(([u, s]) => { c.fillStyle = K.bronze; c.fillRect(x + w * u - 2, y + 38, 4, 16); txt(s, x + w * u, y + 78, 30, { w: 800, col: K.bronze }); }); c.restore(); }
function labelBottle(x, y, s, k, lines) {   // a bottle with our own plain label text
  bottleB(x, y, s, k, { glass: '#3a1418', label: '#f6ecd4', capsule: K.wine }); if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  c.fillStyle = '#f6ecd4'; rr(-58, 4, 116, 108, 6); c.fill(); lines.forEach(([str, yy, sz], i) => fitTxt(str, 0, yy, sz, 104, { serif: i === 0, w: 800, col: i === 0 ? K.ink : K.wine })); c.restore(); }
function popGlass(x, y, s, k, cols, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); glass(0, 0, s, cols[0], cols[1], .5, t); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { monferrato(false); popGlass(540, 1480, .95, pop(t, T.chi - .3, .45), PALE, t); tag('Piemonte', 540, 640, pop(t, T.pie - .1, .45), true, 36); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); }
function shWhere(t) { sea(false); if (!GR2) return; const M = GR2.gr, [cx, cy, s] = camEase([[0, 520, 500, .95], [T.mon - .3, 530, 380, 1.3]], t), kp = io(seg(t, T.mon - .4, T.mon + .3));
  drawMap(M, s, cx, cy, [['ITA', K.land2, '#8a6a3a', 2], ['ITA:Lombardia', '#e6dcc2', 'rgba(138,106,58,.6)', 2], ['ITA:Liguria', '#e6dcc2', 'rgba(138,106,58,.6)', 2], ['ITA:Piemonte', K.land, '#8a6a3a', 2.5],
    ['ITA/Asti', `rgba(184,134,43,${.08 + .3 * kp})`, `rgba(122,83,32,${.3 + .5 * kp})`, 3], ['ITA/Alessandria', `rgba(184,134,43,${.08 + .3 * kp})`, `rgba(122,83,32,${.3 + .5 * kp})`, 3]]);
  c.save(); cam(cx, cy, s); riverLine(M.riv.Po || [], 1, s, 6); riverLine(M.riv.Tanaro || [], 1, s, 4); c.restore();
  [[470, 420], [540, 330], [600, 440], [500, 300], [430, 330]].forEach(([mx, my], i) => { const [x, y] = atMap(mx, my, s, cx, cy), k = pop(t, T.col - .2 + i * .07, .4); if (k <= 0) return;
    c.save(); c.translate(x, y); const z = Math.min(k, 1.05) * s / 1.3; c.scale(z, z); c.fillStyle = '#9db06a'; c.beginPath(); c.moveTo(-60, 20); c.quadraticCurveTo(0, -60, 60, 20); c.closePath(); c.fill();
    c.strokeStyle = '#5d7d38'; c.lineWidth = 4; c.setLineDash([2, 9]); c.lineCap = 'round'; for (let r = 0; r < 3; r++) { c.beginPath(); c.moveTo(-40 + r * 6, 8 - r * 14); c.lineTo(40 - r * 6, 8 - r * 14); c.stroke(); } c.restore(); });
  let [x, y] = mapAt(M, 'asti', s, cx, cy); pin(x, y, pop(t, T.ast - .35, .45)); tag('Asti', x, y + 60, pop(t, T.ast - .25, .45), true, 36);
  [x, y] = mapAt(M, 'casale', s, cx, cy); pin(x, y, pop(t, T.cas - .35, .45)); tag('Casale', x, y - 100, pop(t, T.cas - .25, .45), true, 36);
  tag(TX.where, 540, 1470, pop(t, T.mon - .1, .45), true, 28); vignette(); }
function shName(t) { bgPaper(t, .12); const kw = pop(t, S.name + .05, .45); if (kw > 0) { c.save(); c.globalAlpha = Math.min(1, kw); txt('«grignole»', 540, 470, 96, { serif: true, w: 800, col: K.wine }); c.restore(); }
  berrySection(540, 930, 240, pop(t, S.name + .1, .45), 4, .9 * io(seg(t, T.vin - .3, T.vin + .2)) * (1 - io(seg(t, T.tan + .6, T.tan + 1.2))));
  arrowLine(540, 520, 540, 640, io(seg(t, T.vin - .4, T.vin)), K.gold, 8); tag('vinaccioli', 540, 1230, pop(t, T.vin - .3, .45), true, 38); tag(TX.name, 540, 1450, pop(t, T.tan - .3, .45), true, 30); }
function shTannin(t) { bgPaper(t, .12); popGlass(290, 880, .95, pop(t, S.tannin + .05, .45), PALE, t);
  meterH(520, 760, 420, .28, pop(t, S.tannin + .15, .45), '#e8a0a8', 'colore'); meterH(520, 1020, 420, .9 * io(seg(t, T.tnn - .3, T.tnn + .5)), pop(t, T.tnn - .5, .45), K.wine, 'tannini');
  tag(TX.tannin, 540, 1450, pop(t, T.chr - .3, .45), true, 32); }
function shAcid(t) { bgPaper(t, .12); popGlass(540, 820, .95, pop(t, S.acid + .05, .45), PALE, t); meterH(140, 1250, 800, .85 * io(seg(t, T.aci - .3, T.viv + .2)), pop(t, S.acid + .1, .45), '#c8b840', 'acidità');
  tag(TX.acid, 540, 1450, pop(t, T.viv - .2, .45), true, 34); }
function shDocs(t) { bgPaper(t, .12); labelBottle(300, 930, 1.35, pop(t, S.docs + .05, .45), [['Grignolino', 36, 19], ['d’Asti', 80, 24]]); labelBottle(780, 930, 1.35, pop(t, S.docs + .2, .45), [['Grignolino', 30, 19], ['del Monferrato', 64, 15], ['Casalese', 92, 18]]);
  tag('1973', 300, 1260, pop(t, T.y73 - .3, .45), true, 40); tag('1974', 780, 1260, pop(t, T.y74 - .3, .45), true, 40); }
function shGrape(t) { bgPaper(t, .12); grapes(540, 820, 1.35 * Math.min(1.05, pop(t, S.grape + .05, .45)), GRG, Math.sin(t) * .03, 5); tag('Grignolino', 540, 1060, pop(t, S.grape + .2, .45), true, 40);
  meterH(140, 1250, 800, .9 * io(seg(t, S.grape + .3, T.g90 + .2)), pop(t, S.grape + .15, .45), K.wine, null, [[.9, '90%']]); tag(TX.grape, 540, 1450, pop(t, T.g90, .45), true, 30); }
function shPay(t) { monferrato(true); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16);
  glass(760, 1250, .8, PALE[0], PALE[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.where - .05, shWhere, 0, 0], [S.name - .05, shName, 0, 1], [S.tannin - .05, shTannin, 0, 1], [S.acid - .05, shAcid, 0, 1], [S.docs - .05, shDocs, 0, 1],
  [S.grape - .05, shGrape, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
