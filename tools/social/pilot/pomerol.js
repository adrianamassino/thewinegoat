/* Reel "Pomerol: the great red without a classification" (Dec 2026) — uses kit.js, uses art.js. Pomerol, Bordeaux right bank, next to
   Libourne and Saint-Émilion: about 800 ha; Merlot about 80% of plantings, the rest mostly Cabernet Franc; clay and gravel over an iron-rich
   subsoil called "crasse de fer"; unlike Saint-Émilion, no official classification; AOC 1936 (Wine with Seth, Dec 2026). Map from Natural
   Earth (public domain); everything else is drawn (no emblems, no producer names). */
'use strict';
kitScenes(['hook', 'where', 'size', 'merlot', 'cabfranc', 'soil', 'noclass', 'aoc', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-with-magnifying-glass-behind-wine-books.webp'], ['map', 'tools/social/pilot/pomerolmap.js']]);
let PM = null; KIT.after = () => { PM = mapP(window.POMEROLMAP); };
const T = {
  bor: wordT(LI('hook'), 'bordeaux', .05), pic: wordT(LI('hook'), 'piccola', .2), fam: wordT(LI('hook'), 'famosissimi', .55), cla: wordT(LI('hook'), 'classifica', .8), pom: wordT(LI('hook'), 'pomerol', .95),
  riv: wordT(LI('where'), 'riva', .2), lib: wordT(LI('where'), 'libourne', .6), sem: wordT(LI('where'), 'saintémilion', .95),
  ott: wordT(LI('size'), 'ottocento', .7),
  mer: wordT(LI('merlot'), 'merlot', .3), p80: wordT(LI('merlot'), 'l80', .7),
  cf: wordT(LI('cabfranc'), 'cabernet', .7),
  arg: wordT(LI('soil'), 'argilla', .3), ghi: wordT(LI('soil'), 'ghiaia', .4), fer: wordT(LI('soil'), 'ferro', .65), cra: wordT(LI('soil'), 'crasse', .85),
  se2: wordT(LI('noclass'), 'saintémilion', .2), po2: wordT(LI('noclass'), 'pomerol', .35), uff: wordT(LI('noclass'), 'ufficiale', .95),
  y36: wordT(LI('aoc'), '1936', .8),
  p2: wordT(LI('pay'), 'classifica', .9),
};
const MER = ['#5a3a6a', '#22102a'], CFR = ['#6a4a7a', '#2a1430'], RED = ['#9a2a40', '#4a0a1c'];
/* ---------- drawings ---------- */
function plateau(dark) {   // a gentle plateau of small vineyard plots, a church spire on the horizon
  const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, dark ? '#121a2a' : '#d4e2ec'); g.addColorStop(1, dark ? '#262c40' : '#f2ead6'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = dark ? '#2a2e3a' : '#b8ac98'; c.fillRect(520, 640, 40, 200); c.beginPath(); c.moveTo(510, 642); c.lineTo(540, 540); c.lineTo(570, 642); c.closePath(); c.fill(); c.fillRect(460, 760, 160, 80);
  c.fillStyle = dark ? '#1c2230' : '#a8b878'; c.fillRect(-20, 830, W + 40, H - 830);
  const cols = dark ? ['#1a2030', '#1e2636'] : ['#9cb070', '#8aa060', '#a8b878', '#94a868']; for (let r = 0; r < 6; r++) for (let i = 0; i < 5; i++) { const y0 = 840 + Math.pow(r, 1.35) * 70, h = 60 + r * 26, x0 = -40 + i * 240 + (r % 2) * 90;
    c.fillStyle = cols[(r + i) % cols.length]; c.fillRect(x0, y0, 220, h); c.strokeStyle = dark ? 'rgba(150,170,110,.25)' : 'rgba(70,100,40,.45)'; c.lineWidth = 4; c.setLineDash([2, 10]); for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(x0 + 10, y0 + 10 + k * h / 4); c.lineTo(x0 + 210, y0 + 10 + k * h / 4); c.stroke(); } c.setLineDash([]); } }
function pie(x, y, r, v, k, col, rest) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  c.fillStyle = rest || '#efe4c8'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.shadowColor = 'transparent'; if (v > 0) { c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * v); c.closePath(); c.fill(); }
  c.strokeStyle = K.foam; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); c.restore(); }
function board(x, y, k, title, rows, crossed) {   // a ranking board: a title and numbered rows
  if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 22; c.shadowOffsetY = 8; c.fillStyle = K.foam; rr(-200, -260, 400, 520, 20); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = K.wine; rr(-200, -260, 400, 90, [20, 20, 0, 0]); c.fill(); fitTxt(title, 0, -200, 40, 360, { serif: true, w: 800, col: K.foam });
  for (let i = 0; i < rows; i++) { const yy = -120 + i * 80; txt(String(i + 1) + '.', -150, yy + 12, 34, { w: 800, col: K.bronze }); c.fillStyle = 'rgba(122,83,32,.25)'; rr(-110, yy - 8, 260 - (i % 2) * 50, 22, 11); c.fill(); }
  if (!rows) { c.fillStyle = 'rgba(122,83,32,.12)'; for (let i = 0; i < 5; i++) { rr(-150, -120 + i * 80, 300, 22, 11); c.fill(); } } c.restore(); }
function popGlass(x, y, s, k, cols, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); glass(0, 0, s, cols[0], cols[1], .5, t); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { plateau(false); popGlass(540, 1460, .8, pop(t, T.fam - .3, .45), RED, t); tag('Bordeaux', 540, 640, pop(t, T.bor - .1, .45), true, 36); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 90); }
function shWhere(t) { sea(false); if (!PM) return; const M = PM.pm, [cx, cy, s] = camEase([[0, 520, 520, .9], [T.riv - .3, 560, 470, 1.6]], t);
  drawMap(M, s, cx, cy, [['FRA', K.land2, '#8a6a3a', 2], ['FRA/Gironde', K.land, '#8a6a3a', 2.5], ['FRA/Dordogne', '#e6dcc2', 'rgba(138,106,58,.6)', 2]]);
  c.save(); cam(cx, cy, s); riverLine(M.riv.Dordogne || [], 1, s, 7); riverLine(M.riv.Garonne || [], 1, s, 7); c.restore();
  let [x, y] = mapAt(M, 'bordeaux', s, cx, cy); disc(x, y, 10); tag('Bordeaux', x - 30, y + 56, pop(t, S.where + .1, .45), false, 30);
  [x, y] = mapAt(M, 'libourne', s, cx, cy); disc(x, y, 9); tag('Libourne', x - 110, y + 40, pop(t, T.lib - .3, .45), false, 28);
  [x, y] = mapAt(M, 'saintemilion', s, cx, cy); disc(x, y, 9); tag('Saint-Émilion', x + 90, y + 60, pop(t, T.sem - .3, .45), false, 28);
  [x, y] = mapAt(M, 'pomerol', s, cx, cy); pin(x, y, pop(t, S.where + .3, .45)); tag('Pomerol', x + 20, y - 100, pop(t, S.where + .4, .45), true, 36); tag(TX.where, 540, 1470, pop(t, T.sem, .45), true, 28); vignette(); }
function shSize(t) { bgPaper(t, .12); for (let r = 0; r < 8; r++) for (let i = 0; i < 10; i++) { const k = pop(t, S.size + .05 + (r * 10 + i) * .008, .3); if (k <= 0) continue; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = (r + i) % 2 ? '#9db06a' : '#8fa660'; rr(150 + i * 80, 680 + r * 70, 72, 62, 8); c.fill(); c.restore(); }
  const kt = pop(t, T.ott - .3, .45); if (kt > 0) { c.save(); c.globalAlpha = Math.min(1, kt); txt('≈ 800 ettari', 540, 560, 84, { serif: true, w: 800, col: K.wine }); c.restore(); } tag(TX.size, 540, 1450, pop(t, T.ott, .45), true, 34); }
function shMerlot(t) { bgPaper(t, .12); grapes(320, 820, 1.15 * Math.min(1.05, pop(t, S.merlot + .05, .45)), MER, .04, 3); tag('Merlot', 320, 1060, pop(t, T.mer - .3, .45), true, 40);
  pie(780, 820, 200, .8 * io(seg(t, S.merlot + .2, T.p80 + .2)), pop(t, S.merlot + .1, .45), K.wine); tag('≈80%', 780, 1080, pop(t, T.p80 - .2, .45), true, 40); tag(TX.merlot, 540, 1450, pop(t, T.p80, .45), true, 32); }
function shCabfranc(t) { bgPaper(t, .12); grapes(320, 820, 1.0 * Math.min(1.05, pop(t, S.cabfranc + .05, .45)), CFR, -.04, 6); tag('Cabernet Franc', 320, 1040, pop(t, T.cf - .3, .45), true, 36);
  pie(780, 820, 200, .8, 1, K.wine, '#c8a860'); tag('il resto', 780, 1080, pop(t, S.cabfranc + .2, .45), false, 34); tag(TX.cabfranc, 540, 1450, pop(t, T.cf, .45), true, 30); }
function shSoil(t) { bgPaper(t, .12); const k = pop(t, S.soil + .05, .45); if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = '#9aa0a4'; c.fillRect(0, 560, W, 300);
    for (let i = 0; i < 70; i++) { c.fillStyle = i % 2 ? '#e6dcc8' : '#c8bca4'; c.beginPath(); c.ellipse(rnd(i) * W, 580 + rnd(i + 3) * 260, 14 + rnd(i + 5) * 14, 10 + rnd(i + 7) * 8, rnd(i) * 3, 0, 7); c.fill(); } c.restore(); }
  const kf = pop(t, T.fer - .4, .45); if (kf > 0) { c.save(); c.globalAlpha = Math.min(1, kf); const g = c.createLinearGradient(0, 860, 0, 1180); g.addColorStop(0, '#9a4a2a'); g.addColorStop(1, '#6a2a14'); c.fillStyle = g; c.fillRect(0, 860, W, 320); c.restore(); }
  tag('argilla e ghiaia', 540, 710, pop(t, T.ghi - .2, .45), true, 36); tag('crasse de fer', 540, 1020, pop(t, T.cra - .3, .45), true, 40); tag(TX.soil, 540, 1450, pop(t, T.cra, .45), true, 30); }
function shNoclass(t) { bgPaper(t, .12); board(300, 880, pop(t, S.noclass + .05, .45), 'Saint-Émilion', 5, false); board(780, 880, pop(t, T.po2 - .3, .45), 'Pomerol', 0, true); crossX(780, 900, 160, pop(t, T.uff - .5, .4));
  tag(TX.noclass, 540, 1450, pop(t, T.uff, .45), true, 32); }
function shAoc(t) { bgPaper(t, .12); calendarPage(540, 760, .75, pop(t, S.aoc + .05, .45), '1936', ''); stamp('AOC', 540, 1180, pop(t, T.y36 - .2, .4), -.1); tag(TX.aoc, 540, 1450, pop(t, T.y36, .45), true, 32); }
function shPay(t) { plateau(true); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(760, 1250, .8, RED[0], RED[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.where - .05, shWhere, 0, 0], [S.size - .05, shSize, 0, 1], [S.merlot - .05, shMerlot, 0, 1], [S.cabfranc - .05, shCabfranc, 0, 1], [S.soil - .05, shSoil, 0, 1],
  [S.noclass - .05, shNoclass, 0, 1], [S.aoc - .05, shAoc, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
