/* Reel "Luxembourg: small country, great whites" (Dec 2026) — uses kit.js, uses art.js. Luxembourg makes wine along the Moselle, on the border with
   Germany: the vineyards follow the river for 42 km, from Schengen (the village of the 1985 European agreement) to Wasserbillig; about 1,200 ha in all
   (1,213 ha in 2024); vines grown here since Roman times; mostly white wines: Rivaner, Pinot Gris, Auxerrois, Pinot Blanc and Riesling; since 1991 the
   Crémant de Luxembourg, the country's sparkling wine (Luxembourg.public.lu: Moselle; Wine year 2024, Ministry of Agriculture; Wikipedia: Luxembourgish
   wine; Dec 2026). Maps from Natural Earth (public domain); everything else is drawn (no emblems, no flags, no coats of arms, no producer names). */
'use strict';
kitScenes(['hook', 'route', 'size', 'romans', 'whites', 'cremant', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-peering-over-open-wine-book.webp'], ['map', 'tools/social/pilot/lussemburgomap.js']]);
let LX = null; KIT.after = () => { LX = mapP(window.LUSSEMBURGOMAP); };
const T = {
  lus: wordT(LI('hook'), 'lussemburgo', .15), mos: wordT(LI('hook'), 'mosella', .55), ger: wordT(LI('hook'), 'germania', .95),
  km: wordT(LI('route'), '42', .25), sch: wordT(LI('route'), 'schengen', .4), acc: wordT(LI('route'), 'accordi', .6), was: wordT(LI('route'), 'wasserbillig', .95),
  ha: wordT(LI('size'), '1200', .4), pic: wordT(LI('size'), 'piccolissimo', .9),
  tem: wordT(LI('romans'), 'tempo', .4), rom: wordT(LI('romans'), 'romani', .7),
  bia: wordT(LI('whites'), 'bianchi', .25), riv: wordT(LI('whites'), 'rivaner', .4), pgr: wordT(LI('whites'), 'grigio', .55), aux: wordT(LI('whites'), 'auxerrois', .7), pbi: wordT(LI('whites'), 'bianco', .85), rie: wordT(LI('whites'), 'riesling', .97),
  y91: wordT(LI('cremant'), '1991', .2), cre: wordT(LI('cremant'), 'crémant', .45), spu: wordT(LI('cremant'), 'spumante', .85),
  p2: wordT(LI('pay'), 'grandi', .3),
};
const WH = [['#e8eaa8', '#a8a848'], ['#e0c0a0', '#a87860'], ['#f0d890', '#c09838'], ['#eef0b0', '#b8b050'], ['#d8e8a0', '#8aa848']], WHITE = ['#f4e6a2', '#d8c060'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function riverMap(M, s, cx, cy, names, w) { c.save(); cam(cx, cy, s); names.forEach((n) => { const p = M.riv[n]; if (p && p.length > 1) riverLine(p, 1, s, w); }); c.restore(); }
function moselle(t, dark) {   // the river valley: slopes of vines on both banks, the river in the middle
  const g = c.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, dark ? '#0d1322' : '#cfdce6'); g.addColorStop(1, dark ? '#22304a' : '#eef0e8'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = dark ? '#121a14' : '#88a46a'; c.beginPath(); c.moveTo(-20, 1200); c.lineTo(-20, 700); c.quadraticCurveTo(260, 640, 470, 1000); c.lineTo(470, 1200); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(W + 20, 1200); c.lineTo(W + 20, 680); c.quadraticCurveTo(820, 640, 610, 1000); c.lineTo(610, 1200); c.closePath(); c.fill();
  c.save(); c.strokeStyle = dark ? 'rgba(0,0,0,.6)' : 'rgba(40,70,24,.85)'; c.lineCap = 'round'; c.lineWidth = 8; c.setLineDash([5, 14]); for (let i = 0; i < 7; i++) { c.beginPath(); c.moveTo(-10, 740 + i * 60); c.lineTo(440 - i * 10, 1000 + i * 25); c.stroke(); c.beginPath(); c.moveTo(W + 10, 720 + i * 60); c.lineTo(640 + i * 10, 1000 + i * 25); c.stroke(); } c.setLineDash([]); c.restore();
  const r = c.createLinearGradient(0, 980, 0, 1250); r.addColorStop(0, dark ? '#1d3550' : '#8fc0dc'); r.addColorStop(1, dark ? '#10203a' : '#5f9cc6'); c.fillStyle = r; c.beginPath(); c.moveTo(470, 980); c.lineTo(610, 980); c.lineTo(900, H); c.lineTo(180, H); c.closePath(); c.fill(); }
function amphora(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 20; c.shadowOffsetY = 8; c.fillStyle = '#b86a3e';
  c.beginPath(); c.moveTo(-30, -220); c.lineTo(30, -220); c.lineTo(34, -170); c.bezierCurveTo(130, -120, 120, 60, 20, 170); c.lineTo(0, 230); c.lineTo(-20, 170); c.bezierCurveTo(-120, 60, -130, -120, -34, -170); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = '#8a4a2a'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(-34, -200); c.quadraticCurveTo(-90, -190, -70, -130); c.moveTo(34, -200); c.quadraticCurveTo(90, -190, 70, -130); c.stroke();
  c.strokeStyle = 'rgba(255,230,200,.35)'; c.lineWidth = 6; c.beginPath(); c.moveTo(-50, -100); c.quadraticCurveTo(-70, 0, -30, 100); c.stroke(); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!LX) return; const M = LX.eu, [lx, ly] = M.pt.lux, [cx, cy, s] = camEase([[0, 520, 470, 2.0], [T.lus + .1, lx + 10, ly + 10, 7]], t), kl = io(seg(t, T.lus - .3, T.lus + .4));
  drawMap(M, s, cx, cy, [['land', K.land2, '#8a6a3a', 2], ['FRA', K.land2, '#8a6a3a', 2], ['BEL', K.land2, '#8a6a3a', 2], ['DEU', '#ece0c4', '#8a6a3a', 2.5], ['LUX', `rgba(140,42,79,${.15 + .5 * kl})`, `rgba(94,18,48,${.4 + .5 * kl})`, 3]]);
  riverMap(M, s, cx, cy, ['Mosel'], 10); let [x, y] = mapAt(M, 'lux', s, cx, cy); tag('Lussemburgo', x - 60, y + 210, pop(t, T.lus - .2, .45), true, 44); tag('Mosella', x + 230, y + 40, pop(t, T.mos - .2, .45), false, 32);
  [x, y] = mapAt(M, 'deu', s, cx, cy); tag('Germania', Math.min(x, 900), Math.min(y, 1300), pop(t, T.ger - .2, .45), false, 34); vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); }
function shRoute(t) { sea(false); if (!LX) return; const M = LX.lx, s = 1.1, cx = 470, cy = 440; drawMap(M, s, cx, cy, [['FRA', K.land2, '#8a6a3a', 2], ['BEL', K.land2, '#8a6a3a', 2], ['DEU', K.land2, '#8a6a3a', 2], ['LUX', K.land, '#7a5320', 3]]);
  riverMap(M, s, cx, cy, ['Mosel', 'Sûre'], 9); const pts = ['schengen', 'mid', 'wasserbillig'].map((n) => M.pt[n]); c.save(); cam(cx, cy, s); goldRoute(pts, io(seg(t, S.route + .05, T.was)), s, 14); c.restore();
  let [x, y] = mapAt(M, 'schengen', s, cx, cy); disc(x, y, 18 * pop(t, T.sch - .3, .45), { bg: K.wine, ring: K.goldL }); tag('Schengen', x - 150, y + 20, pop(t, T.sch - .2, .45), true, 34); tag('accordi europei', x - 150, y + 90, pop(t, T.acc - .2, .45), false, 28);
  [x, y] = mapAt(M, 'wasserbillig', s, cx, cy); disc(x, y, 18 * pop(t, T.was - .3, .45), { bg: K.wine, ring: K.goldL }); tag('Wasserbillig', x + 20, y - 70, pop(t, T.was - .2, .45), true, 34);
  [x, y] = mapAt(M, 'mid', s, cx, cy); tag('42 km', x + 150, y + 40, pop(t, T.km - .2, .45), true, 40); vignette(); }
function shSize(t) { moselle(t, false); const kp = pop(t, S.size + .05, .45); if (kp > 0) { c.save(); c.fillStyle = `rgba(246,236,212,${.92 * Math.min(1, kp)})`; rr(140, 380, 800, 330, 40); c.fill(); c.restore(); }
  if (kp > 0) { c.save(); c.translate(540, 520); const z = Math.min(pop(t, T.ha - .35, .45), 1.05); if (z > 0) { c.scale(z, z); txt('≈ 1.200', 0, 0, 120, { serif: true, w: 800, col: K.wine }); } c.restore(); } tag('ettari in tutto', 540, 630, pop(t, T.ha + .1, .45), false, 32); tag('un vigneto piccolissimo', 540, 1380, pop(t, T.pic - .3, .45), true, 32); }
function shRomans(t) { bgPaper(t, .12); amphora(540, 860, 1.4, pop(t, S.romans + .05, .45)); tag('da molto tempo', 540, 420, pop(t, T.tem - .3, .45), false, 34); tag('già i Romani', 540, 1260, pop(t, T.rom - .2, .45), true, 40); }
function shWhites(t) { bgPaper(t, .12); tag('soprattutto bianchi', 540, 420, pop(t, S.whites + .08, .45), true, 36);
  [[T.riv, 'Rivaner', 230, 680], [T.pgr, 'Pinot Grigio', 540, 680], [T.aux, 'Auxerrois', 850, 680], [T.pbi, 'Pinot Bianco', 380, 1050], [T.rie, 'Riesling', 700, 1050]].forEach(([tt, n, x, y], i) => {
    grapes(x, y, .6 * Math.min(1.05, pop(t, i ? tt - .35 : S.whites + .12, .45)), WH[i], (i % 2 ? .04 : -.04), i + 2); tag(n, x, y + 150, pop(t, tt - .25, .45), true, 30); }); }
function shCremant(t) { bgPaper(t, .12); { const kd = pop(t, S.cremant + .05, .45); if (kd > 0) disc(320, 820, 270 * Math.min(kd, 1.05), { bg: '#e6cf8a', ring: '#b8862b' }); } flute(330, 900, 1.15, pop(t, S.cremant + .1, .45), t); calendarPage(780, 560, .45, pop(t, T.y91 - .35, .45), '1991', '');
  tag('Crémant de Luxembourg', 540, 1260, pop(t, T.cre - .2, .45), true, 36); tag('lo spumante del Paese', 540, 1340, pop(t, T.spu - .2, .45), false, 30); bottleB(800, 1000, .75, pop(t, T.cre - .5, .45), { glass: '#2f3a24', capsule: '#c9a43c', label: '#f6ecd4', band: '#b8862b' }); }
function shPay(t) { moselle(t, true); c.save(); c.globalAlpha = .9; moon(820, 300, 46); c.restore(); for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 70) * W, 100 + rnd(i + 90) * 420, 2.5, 0, 7); c.fill(); }
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(700, 1260, .7, WHITE[0], WHITE[1], .5, t); flute(860, 1250, .62, 1, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.route - .05, shRoute, 0, 0], [S.size - .05, shSize, 0, 0], [S.romans - .05, shRomans, 0, 1], [S.whites - .05, shWhites, 0, 1], [S.cremant - .05, shCremant, 0, 1],
  [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
