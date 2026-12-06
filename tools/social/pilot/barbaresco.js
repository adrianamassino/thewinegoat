/* Reel "Barbaresco: the other great Nebbiolo" (Dec 2026) — uses kit.js, uses art.js. Barbaresco DOCG (DOCG 1980, among the first in Italy):
   Nebbiolo only; four communes — Barbaresco, Neive, Treiso and part of Alba (San Rocco Seno d'Elvio) — in the province of Cuneo, on the hills
   above the Tanaro; at least 26 months of ageing, 9 of them in wood (Barolo: 38); Riserva at least 50 months; 66 "menzioni geografiche
   aggiuntive", the official vineyard areas that may appear on the label (production rules via the Consorzio and Wine with Seth, Dec 2026).
   The commune dots are placed approximately and the zone is a rough outline; the river is drawn by hand in a side view, not on the map.
   Map from Natural Earth (public domain); everything else is drawn (no emblems, no producer names, no vineyard names). */
'use strict';
kitScenes(['hook', 'comuni', 'tanaro', 'aging', 'riserva', 'mga', 'docg', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-with-grape-and-vine-leaf-crown.webp'], ['map', 'tools/social/pilot/barbarescomap.js']]);
let BB = null, DOTS = []; KIT.after = () => { BB = mapP(window.BARBARESCOMAP); DOTS = zoneDots(BB.bb, 66); };
const T = {
  bar: wordT(LI('hook'), 'barolo', .1), neb: wordT(LI('hook'), 'nebbiolo', .6), bbs: wordT(LI('hook'), 'barbaresco', .95),
  qua: wordT(LI('comuni'), 'quattro', .1), cb: wordT(LI('comuni'), 'barbaresco', .45), nei: wordT(LI('comuni'), 'neive', .6), alb: wordT(LI('comuni'), 'alba', .95),
  col: wordT(LI('tanaro'), 'colline', .3), tan: wordT(LI('tanaro'), 'tanaro', .95),
  m26: wordT(LI('aging'), '26', .3), leg: wordT(LI('aging'), 'legno', .55), anno: wordT(LI('aging'), 'anno', .7), bo2: wordT(LI('aging'), 'barolo', .95),
  ris: wordT(LI('riserva'), 'riserva', .3), m50: wordT(LI('riserva'), '50', .95),
  n66: wordT(LI('mga'), '66', .1), zon: wordT(LI('mga'), 'zone', .6), eti: wordT(LI('mga'), 'etichetta', .95),
  y80: wordT(LI('docg'), '1980', .2), docg: wordT(LI('docg'), 'docg', .45), ita: wordT(LI('docg'), 'ditalia', .95),
  p2: wordT(LI('pay'), 'langhe', .9),
};
const NEB = ['#8e5c88', '#40193a'], RED = ['#b0444e', '#62182a'], WOOD = '#9a6a3a';
/* ---------- drawings ---------- */
function zoneDots(M, n) {   // n points spread inside the zone outline (map units), placed once
  const P = M.P.zona, out = []; if (!P) return out; c.save(); c.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; out.length < n && i < 4000; i++) { const x = 540 + rnd(i * 2 + 1) * 260, y = 150 + rnd(i * 2 + 2) * 300; if (c.isPointInPath(P, x, y) && out.every(([a, b]) => Math.hypot(a - x, b - y) > 15)) out.push([x, y]); }
  c.restore(); return out; }
function tower(x, y, s, dark) {   // a tall square brick tower on a hilltop, a few houses at its foot
  c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = dark ? '#2e2c38' : '#c4a68a'; [[-90, -40, 70, 40], [30, -46, 80, 46], [-30, -30, 50, 30]].forEach(([a, b, w, h]) => c.fillRect(a, b, w, h));
  c.fillStyle = dark ? '#34303e' : '#b07a5a'; c.fillRect(-24, -190, 48, 190); for (let i = 0; i < 4; i++) c.fillRect(-24 + i * 14, -204, 8, 16);
  c.fillStyle = dark ? '#1c1a24' : '#6e4a36'; c.fillRect(-6, -160, 12, 22); c.restore(); }
function softHills(dark) {   // the softer hills around Barbaresco, rows of vines on the slopes, the tower on the far hill
  const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, dark ? '#131828' : '#dde6e6'); g.addColorStop(1, dark ? '#282a3a' : '#f5ead2'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const far = new Path2D('M-20,900 C140,780 300,780 430,840 C560,900 700,720 850,730 C980,740 1040,800 1100,810 L1100,1920 L-20,1920 Z'),
    mid = new Path2D('M-20,1040 C200,920 380,950 560,1020 C740,1090 900,950 1100,980 L1100,1920 L-20,1920 Z'),
    near = new Path2D('M-20,1220 C260,1120 620,1170 1100,1130 L1100,1920 L-20,1920 Z');
  const rows = (p, y0, y1, n, col, w, ph) => { c.save(); c.clip(p); c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.setLineDash([2, w * 2.4]);
    for (let i = 0; i < n; i++) { const y = lerp(y0, y1, i / (n - 1)); c.beginPath(); for (let x = -40; x <= 1120; x += 20) c.lineTo(x, y + 26 * Math.sin(x / 240 + i * .7 + ph)); c.stroke(); } c.restore(); };
  tower(850, 734, 1, dark); c.fillStyle = dark ? '#222838' : '#bccaa2'; c.fill(far); rows(far, 760, 980, 7, dark ? 'rgba(150,170,110,.3)' : '#80a058', 7, 0);
  c.fillStyle = dark ? '#1b2130' : '#a2b67a'; c.fill(mid); rows(mid, 960, 1180, 7, dark ? 'rgba(150,170,110,.35)' : '#5f8038', 9, 1.3);
  c.fillStyle = dark ? '#151a25' : '#8ca464'; c.fill(near); rows(near, 1180, 1700, 9, dark ? 'rgba(150,170,110,.4)' : '#4f6e2e', 12, 2.1); }
function riverView(t, k) {   // the hills seen from the valley floor, the river at their foot
  const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, '#d6e4ea'); g.addColorStop(1, '#f4ecd8'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const hill = new Path2D('M-20,1060 C120,880 300,760 470,800 C620,835 700,640 860,650 C990,660 1050,760 1100,800 L1100,1200 L-20,1200 Z');
  tower(860, 652, .9, false); c.fillStyle = '#a8bc84'; c.fill(hill); c.save(); c.clip(hill); c.strokeStyle = '#5f8038'; c.lineWidth = 9; c.lineCap = 'round'; c.setLineDash([2, 20]);
  for (let i = 0; i < 12; i++) { c.beginPath(); for (let x = -40; x <= 1120; x += 20) c.lineTo(x, 700 + i * 46 + 40 * Math.sin(x / 260 + i * .5)); c.stroke(); } c.restore(); c.setLineDash([]);
  c.fillStyle = '#c8d4a8'; c.fillRect(-20, 1140, W + 40, 360); const kr = Math.min(1, k); if (kr <= 0) return;
  c.save(); c.globalAlpha = kr; const rv = new Path2D('M-20,1250 C200,1220 400,1300 620,1270 C820,1245 960,1290 1100,1260 L1100,1360 C960,1390 820,1345 620,1372 C400,1400 200,1320 -20,1350 Z');
  c.fillStyle = '#7fb0cc'; c.fill(rv); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 4; for (let i = 0; i < 6; i++) { const x0 = ((t * 60 + i * 210) % 1300) - 120; c.beginPath(); c.moveTo(x0, 1300 + (i % 3) * 18); c.lineTo(x0 + 70, 1300 + (i % 3) * 18); c.stroke(); } c.restore(); }
function ageBar(x, y, w, months, max, v, k, label, wood, col) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const u = w / max, L = Math.max(70, u * months * v);
  c.fillStyle = 'rgba(122,83,32,.12)'; rr(x, y - 36, u * months, 72, 36); c.fill(); c.save(); rr(x, y - 36, L, 72, 36); c.clip(); c.fillStyle = col || K.wine; c.fillRect(x, y - 36, L, 72);
  if (wood) { c.fillStyle = WOOD; c.fillRect(x, y - 36, Math.min(L, u * wood), 72); } c.restore(); txt(label, x + 8, y - 60, 36, { w: 800, col: K.bronze, al: 'left' });
  if (v > .98) txt(months + ' mesi', x + u * months - 86, y + 12, 30, { w: 800, col: K.foam }); c.restore(); }
function bracket(x0, x1, y, k, label) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = K.gold; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y - 22); c.lineTo(x0, y); c.lineTo(x1, y); c.lineTo(x1, y - 22); c.stroke(); c.restore(); tag(label, (x0 + x1) / 2, y + 56, k, true, 30); }
function labelCard(x, y, k, t) {   // a plain label: the name of the wine, then a highlighted line where the official area goes
  if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 22; c.shadowOffsetY = 8; c.fillStyle = K.foam; rr(-250, -150, 500, 300, 18); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = K.gold; c.lineWidth = 3; rr(-234, -134, 468, 268, 12); c.stroke(); txt('Barbaresco', 0, -46, 58, { serif: true, w: 800, col: K.wine });
  const hl = .5 + .5 * Math.sin(t * 4); c.fillStyle = `rgba(184,134,43,${.25 + .25 * hl})`; rr(-170, 0, 340, 44, 22); c.fill(); c.fillStyle = 'rgba(122,83,32,.5)'; rr(-130, 13, 260, 18, 9); c.fill();
  c.fillStyle = 'rgba(122,83,32,.22)'; rr(-120, 76, 240, 16, 8); c.fill(); c.restore(); }
function popGlass(x, y, s, k, cols, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); glass(0, 0, s, cols[0], cols[1], .5, t); c.restore(); }
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
/* ---------- shots ---------- */
function shHook(t) { softHills(false); grapes(300, 1180, .95 * Math.min(1.05, pop(t, T.neb - .3, .45)), NEB, .05, 5); tag('Nebbiolo', 300, 1400, pop(t, T.neb - .1, .45), true, 34);
  popGlass(760, 1150, .8, pop(t, T.bbs - .4, .45), RED, t); tag('Langhe · Piemonte', 540, 640, pop(t, T.bar - .2, .45), true, 34); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 100); }
function shComuni(t) { sea(false); if (!BB) return; const M = BB.bb, [cx, cy, s] = camEase([[0, 470, 470, .95], [T.qua - .1, 640, 330, 1.9]], t);
  drawMap(M, s, cx, cy, [['ITA', K.land2, '#8a6a3a', 2], ['ITA/Asti', '#e6dcc2', 'rgba(138,106,58,.6)', 2], ['ITA/Cuneo', K.land, '#8a6a3a', 2.5],
    ['zona', `rgba(94,18,48,${.08 + .16 * io(seg(t, T.qua - .3, T.qua + .4))})`, `rgba(94,18,48,${.25 + .5 * io(seg(t, T.qua - .3, T.qua + .4))})`, 3, 10]]);
  let [x, y] = mapAt(M, 'barolo', s, cx, cy); disc(x, y, 10); tag('Barolo', x, y + 52, pop(t, S.comuni + .1, .45), false, 30);
  const dot = (name, k) => { const [xx, yy] = mapAt(M, name, s, cx, cy); if (k <= 0) return [xx, yy]; c.save(); c.translate(xx, yy); const z = Math.min(k, 1.1); c.scale(z, z); disc(0, 0, 16, { bg: K.wine, ring: K.goldL }); c.restore(); return [xx, yy]; };
  [x, y] = dot('barbaresco', pop(t, T.cb - .3, .4)); tag('Barbaresco', x, y - 58, pop(t, T.cb - .2, .45), true, 32);
  [x, y] = dot('neive', pop(t, T.nei - .3, .4)); tag('Neive', x + 70, y + 54, pop(t, T.nei - .2, .45), true, 30);
  [x, y] = dot('treiso', pop(t, T.nei + .1, .4)); tag('Treiso', x + 20, y + 58, pop(t, T.nei + .2, .45), true, 30);
  [x, y] = dot('sanrocco', pop(t, T.alb - .4, .4)); tag('Alba (in parte)', x - 90, y + 56, pop(t, T.alb - .3, .45), true, 30);
  const kd = pop(t, T.qua, .45); if (kd > 0) { c.save(); c.translate(850, 1260); const z = Math.min(kd, 1.05); c.scale(z, z); disc(0, 0, 96); txt('4', 0, 16, 84, { serif: true, w: 800, col: K.wine }); txt('comuni', 0, 56, 24, { w: 800, col: K.bronze }); c.restore(); }
  tag(TX.comuni, 540, 1470, pop(t, T.alb, .45), true, 28); vignette(); }
function shTanaro(t) { riverView(t, pop(t, S.tanaro + .05, .5)); tag('colline', 420, 900, pop(t, T.col - .2, .45), true, 36); tag('Tanaro', 560, 1320, pop(t, T.tan - .3, .45), true, 40);
  fadeB(1380, 1500); tag(TX.tanaro, 540, 1460, pop(t, T.tan, .45), true, 32); }
function shAging(t) { bgPaper(t, .12); barrelS(540, 520, .75, pop(t, S.aging + .05, .45)); const u = 820 / 38;
  ageBar(130, 860, 820, 26, 38, io(seg(t, S.aging + .15, T.m26 + .4)), pop(t, S.aging + .1, .45), 'Barbaresco', 9 * io(seg(t, T.leg - .4, T.leg + .2)) || 0.0001);
  tag('9 nel legno', 130 + u * 4.5, 960, pop(t, T.leg - .2, .45), false, 28);
  ageBar(130, 1140, 820, 38, 38, io(seg(t, T.anno - .5, T.bo2)), pop(t, T.anno - .6, .45), 'Barolo', 0, '#8a7a6a');
  bracket(130 + u * 26, 130 + u * 38, 1240, pop(t, T.bo2 - .1, .45), '1 anno in meno'); }
function shRiserva(t) { bgPaper(t, .12); const kb = pop(t, S.riserva + .05, .45); if (kb > 0) { bottleB(540, 560, .9, kb, { glass: '#2a1a1e', capsule: '#7a1428' }); const kl = Math.min(1, kb); c.save(); c.globalAlpha = kl; txt('Riserva', 540, 610, 26, { serif: true, w: 800, col: K.wine }); c.restore(); }
  ageBar(130, 960, 820, 26, 52, 1, pop(t, S.riserva + .1, .45), 'Barbaresco', 0, '#8a7a6a');
  ageBar(130, 1220, 820, 50, 52, io(seg(t, T.ris - .2, T.m50 + .3)), pop(t, T.ris - .3, .45), 'Riserva', 0); tag(TX.riserva, 540, 1440, pop(t, T.m50, .45), true, 32); }
function shMga(t) { sea(false); if (!BB) return; const M = BB.bb, cx = 650, cy = 300, s = 2.3;
  drawMap(M, s, cx, cy, [['ITA', K.land2, '#8a6a3a', 2], ['ITA/Cuneo', K.land, '#8a6a3a', 2.5], ['zona', 'rgba(94,18,48,.16)', 'rgba(94,18,48,.6)', 3, 10]]);
  const n = Math.round(66 * io(seg(t, S.mga + .1, T.n66 + .5))); DOTS.slice(0, n).forEach(([mx, my], i) => { const [x, y] = atMap(mx, my, s, cx, cy); disc(x, y, 9, { bg: i % 3 ? K.gold : K.wine, ring: K.foam }); });
  const kn = pop(t, S.mga + .1, .45); if (kn > 0) { c.save(); c.globalAlpha = Math.min(1, kn); disc(540, 330, 110); txt(String(n), 540, 352, 84, { serif: true, w: 800, col: K.wine }); c.restore(); }
  labelCard(540, 1210, pop(t, T.eti - .6, .45), t); tag(TX.mga, 540, 1470, pop(t, T.zon, .45), true, 30); vignette(); }
function shDocg(t) { bgPaper(t, .12); laurel(540, 760, 1.05, pop(t, T.ita - .6, .5)); calendarPage(540, 740, .62, pop(t, S.docg + .05, .45), '1980', ''); stamp('DOCG', 540, 1170, pop(t, T.docg - .2, .4), .08);
  tag(TX.docg, 540, 1440, pop(t, T.ita - .2, .45), true, 32); }
function shPay(t) { softHills(true); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(760, 1250, .8, RED[0], RED[1], .5, t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.comuni - .05, shComuni, 0, 0], [S.tanaro - .05, shTanaro, 0, 1], [S.aging - .05, shAging, 0, 1], [S.riserva - .05, shRiserva, 0, 1], [S.mga - .05, shMga, 0, 0],
  [S.docg - .05, shDocg, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
