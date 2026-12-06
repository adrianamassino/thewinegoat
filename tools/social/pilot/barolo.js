/* Reel "Barolo: the king of wines, the wine of kings" (Dec 2026) — uses kit.js, uses art.js. Barolo DOCG (DOC 1966, DOCG 1980, among the
   first in Italy), eleven communes of the Langhe in the province of Cuneo; Nebbiolo only; marls prevail in the hills; at least 38 months of
   ageing, 18 in wood; Riserva at least 62 months; "il re dei vini, il vino dei re", as it is often called (production rules via Wine with
   Seth, Touring Club Italiano, Dec 2026). The dots on the map are the eleven communes, placed approximately. Map from Natural Earth (public
   domain); everything else is drawn (no emblems, no producer names). */
'use strict';
kitScenes(['hook', 'where', 'grape', 'soil', 'ageing', 'riserva', 'docg', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-raising-golden-trophy-on-rock.webp'], ['map', 'tools/social/pilot/barolomap.js']]);
let BL = null; KIT.after = () => { BL = mapP(window.BAROLOMAP); };
const T = {
  lan: wordT(LI('hook'), 'langhe', .1), re: wordT(LI('hook'), 're', .45), bar: wordT(LI('hook'), 'barolo', .95),
  und: wordT(LI('where'), 'undici', .2), co: wordT(LI('where'), 'comuni', .3), cun: wordT(LI('where'), 'cuneo', .95),
  neb: wordT(LI('grape'), 'nebbiolo', .9),
  col: wordT(LI('soil'), 'colline', .4), mar: wordT(LI('soil'), 'marne', .95),
  m38: wordT(LI('ageing'), '38', .45), m18: wordT(LI('ageing'), '18', .8),
  ris: wordT(LI('riserva'), 'riserva', .3), m62: wordT(LI('riserva'), '62', .95),
  y80: wordT(LI('docg'), '1980', .1), pri: wordT(LI('docg'), 'prime', .6), it: wordT(LI('docg'), 'ditalia', .95),
  p2: wordT(LI('pay'), 'langhe', .9),
};
const NEB = ['#8a5a86', '#3e1a36'], RED = ['#a83a4a', '#5a1424'];
const COMUNI = [['barolo', 'Barolo'], ['castiglione', ''], ['serralunga', ''], ['monforte', ''], ['novello', ''], ['lamorra', ''], ['verduno', ''], ['grinzane', ''], ['diano', ''], ['cherasco', ''], ['roddi', '']];
/* ---------- drawings ---------- */
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
function langhe(dark) {   // the rolling hills of the Langhe in rows of vines, a village on a hilltop
  const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, dark ? '#141a2a' : '#d8e2ea'); g.addColorStop(1, dark ? '#2a2a3a' : '#f4ead6'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const far = new Path2D('M-20,900 Q160,700 340,800 Q520,900 700,760 Q880,640 1100,780 L1100,1920 L-20,1920 Z'), mid = new Path2D('M-20,1060 Q300,860 600,980 Q860,1080 1100,940 L1100,1920 L-20,1920 Z'), near = new Path2D('M-20,1260 Q520,1080 1100,1220 L1100,1920 L-20,1920 Z');
  const rows = (p, y0, y1, n, col, w) => { c.save(); c.clip(p); c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.setLineDash([2, w * 2.2]); for (let i = 0; i < n; i++) { const y = lerp(y0, y1, i / (n - 1)); c.beginPath(); for (let x = -40; x <= 1120; x += 20) c.lineTo(x, y + 20 * Math.sin(x / 200 + i * .9)); c.stroke(); } c.restore(); };
  c.fillStyle = dark ? '#232838' : '#b4c49a'; c.fill(far); rows(far, 720, 960, 7, dark ? 'rgba(150,170,110,.3)' : '#7a9850', 7);
  if (!dark || true) { c.fillStyle = dark ? '#2a2a36' : '#c8b498'; [[640, 730, 60, 50], [690, 715, 50, 65], [735, 735, 46, 40]].forEach(([x, y, w, h]) => c.fillRect(x, y - h, w, h)); c.fillRect(700, 610, 26, 110); c.beginPath(); c.moveTo(690, 612); c.lineTo(713, 570); c.lineTo(736, 612); c.closePath(); c.fill(); }
  c.fillStyle = dark ? '#1c2230' : '#9cb072'; c.fill(mid); rows(mid, 900, 1150, 7, dark ? 'rgba(150,170,110,.35)' : '#5a7a34', 9);
  c.fillStyle = dark ? '#161b26' : '#88a060'; c.fill(near); rows(near, 1160, 1700, 9, dark ? 'rgba(150,170,110,.4)' : '#4f6e2e', 12); }
function monthBar(x, y, w, months, max, v, k, label, wood) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const u = w / max, L = Math.max(80, u * months * v); c.fillStyle = 'rgba(122,83,32,.14)'; rr(x, y - 40, w, 80, 40); c.fill();
  c.save(); rr(x, y - 40, L, 80, 40); c.clip(); c.fillStyle = K.wine; c.fillRect(x, y - 40, L, 80); if (wood) { c.fillStyle = '#9a6a3a'; c.fillRect(x, y - 40, Math.min(L, u * wood), 80); } c.restore();
  txt(label, x + 10, y - 66, 38, { w: 800, col: K.bronze, al: 'left' }); if (v > .98) txt(months + ' mesi', x + u * months - 90, y + 3, 32, { w: 800, col: K.foam }); c.restore(); }
function marlSection(x0, y0, w, h, k) {   // the hill cut open: layers of grey and pale marl
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const cols = ['#c8c0ae', '#b4ae9e', '#d4ccb8', '#a8a294', '#c0b8a4', '#b8b0a0'];
  const top = new Path2D(`M${x0},${y0 + 120} Q${x0 + w / 2},${y0 - 80} ${x0 + w},${y0 + 120} L${x0 + w},${y0 + h} L${x0},${y0 + h} Z`); c.save(); c.clip(top);
  cols.forEach((col, i) => { c.fillStyle = col; const yy = y0 + i * h / cols.length; c.beginPath(); c.moveTo(x0, yy + 30); for (let x = x0; x <= x0 + w; x += 30) c.lineTo(x, yy + 20 * Math.sin(x / 140 + i)); c.lineTo(x0 + w, y0 + h); c.lineTo(x0, y0 + h); c.closePath(); c.fill(); });
  c.strokeStyle = '#5d7d38'; c.lineWidth = 12; c.lineCap = 'round'; c.setLineDash([2, 26]); c.beginPath(); c.moveTo(x0, y0 + 120); c.quadraticCurveTo(x0 + w / 2, y0 - 80, x0 + w, y0 + 120); c.stroke(); c.restore(); c.restore(); }
function popGlass(x, y, s, k, cols, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); glass(0, 0, s, cols[0], cols[1], .5, t); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { langhe(false); crown(540, 1260, 1.0, pop(t, T.re - .3, .45), t); popGlass(540, 1520, .7, pop(t, T.re - .1, .45), RED, t); tag('Langhe', 540, 620, pop(t, T.lan - .1, .45), true, 36); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); }
function shWhere(t) { sea(false); if (!BL) return; const M = BL.bl, [cx, cy, s] = camEase([[0, 500, 500, .85], [T.und - .3, 520, 470, 1.25]], t);
  drawMap(M, s, cx, cy, [['ITA', K.land2, '#8a6a3a', 2], ['ITA/Asti', '#e6dcc2', 'rgba(138,106,58,.6)', 2], ['ITA/Cuneo', K.land, '#8a6a3a', 2.5]]);
  c.save(); cam(cx, cy, s); riverLine(M.riv.Tanaro || [], 1, s, 7); c.restore();
  COMUNI.forEach(([k, name], i) => { const [x, y] = mapAt(M, k, s, cx, cy), kk = pop(t, Math.min(T.und - .3, S.where + .1) + i * .06, .4); if (kk <= 0) return; c.save(); c.translate(x, y); const z = Math.min(kk, 1.1); c.scale(z, z); disc(0, 0, 18, { bg: K.wine, ring: K.goldL }); c.restore(); });
  let [x, y] = mapAt(M, 'barolo', s, cx, cy); tag('Barolo', x - 30, y + 60, pop(t, T.co, .45), true, 34); [x, y] = mapAt(M, 'alba', s, cx, cy); disc(x, y, 9); tag('Alba', x + 30, y - 46, pop(t, S.where + .1, .45), false, 28);
  const kd = pop(t, Math.min(T.co, S.where + .4), .45); if (kd > 0) { c.save(); c.translate(200, 1250); const z = Math.min(kd, 1.05); c.scale(z, z); disc(0, 0, 100); txt('11', 0, 14, 76, { serif: true, w: 800, col: K.wine }); txt('comuni', 0, 56, 24, { w: 800, col: K.bronze }); c.restore(); }
  tag(TX.where, 540, 1470, pop(t, T.cun - .2, .45), true, 28); vignette(); }
function shGrape(t) { bgPaper(t, .12); grapes(540, 820, 1.4 * Math.min(1.05, pop(t, S.grape + .05, .45)), NEB, Math.sin(t) * .03, 4); tag('Nebbiolo', 540, 1080, pop(t, T.neb - .4, .45), true, 44);
  stamp('100%', 820, 560, pop(t, T.neb - .1, .4), -.12); tag(TX.grape, 540, 1450, pop(t, T.neb, .45), true, 34); }
function shSoil(t) { bgPaper(t, .12); marlSection(60, 620, 960, 700, pop(t, S.soil + .05, .45)); tag('marne', 540, 1100, pop(t, T.mar - .3, .45), true, 44); tag(TX.soil, 540, 1450, pop(t, T.mar, .45), true, 32); }
function shAgeing(t) { bgPaper(t, .12); barrelS(540, 520, .8, pop(t, S.ageing + .05, .45)); monthBar(140, 900, 800, 38, 64, io(seg(t, S.ageing + .15, T.m38 + .4)), pop(t, S.ageing + .1, .45), 'Barolo', 18);
  tag('18 in legno', 140 + 800 * 9 / 64, 1020, pop(t, T.m18 - .2, .45), false, 30); tag(TX.ageing, 540, 1450, pop(t, T.m18, .45), true, 30); }
function shRiserva(t) { bgPaper(t, .12); barrelS(540, 520, .8, 1); monthBar(140, 900, 800, 38, 64, 1, 1, 'Barolo', 18); monthBar(140, 1200, 800, 62, 64, io(seg(t, T.ris - .2, T.m62 + .4)), pop(t, S.riserva + .05, .45), 'Riserva', 18);
  tag(TX.riserva, 540, 1450, pop(t, T.m62, .45), true, 32); }
function shDocg(t) { bgPaper(t, .12); calendarPage(540, 720, .7, pop(t, S.docg + .05, .45), '1980', ''); stamp('DOCG', 540, 1120, pop(t, T.pri - .4, .4), -.1); tag(TX.docg, 540, 1450, pop(t, T.it - .2, .45), true, 30); }
function shPay(t) { langhe(true); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); crown(760, 960, .6, 1, t); glass(760, 1260, .75, RED[0], RED[1], .5, t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.where - .05, shWhere, 0, 0], [S.grape - .05, shGrape, 0, 1], [S.soil - .05, shSoil, 0, 1], [S.ageing - .05, shAgeing, 0, 1], [S.riserva - .05, shRiserva, 0, 1],
  [S.docg - .05, shDocg, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
