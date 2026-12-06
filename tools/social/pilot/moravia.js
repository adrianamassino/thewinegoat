/* Reel "Moravia: the wine of the Czech Republic" (Dec 2026) — uses kit.js, uses art.js. Moravia has about 96% of the Czech vineyard area
   (16,241 of 16,945 ha at 31 Dec 2025, ÚKZÚZ vineyard register, via vinarskecentrum.cz); four sub-regions named after Znojmo, Mikulov, Velké
   Pavlovice and Slovácko; among the most planted grapes Grüner Veltliner, Müller Thurgau, Riesling (whites) and Blaufränkisch, Pinot Noir, Saint
   Laurent (reds) (vinarskecentrum.cz: statistics of grape varieties); Pálava, a 1953 cross of Gewürztraminer and Müller-Thurgau (winewithseth:
   Moravian wine region; Dec 2026). Maps from Natural Earth (public domain); the sub-regions are shown only as the towns they are named after;
   no emblems, no flags, no coats of arms, no producer names. */
'use strict';
kitScenes(['hook', 'size', 'zones', 'whites', 'reds', 'palava', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-flower-crown-carrying-grape-basket.webp'], ['map', 'tools/social/pilot/moraviamap.js']]);
let MV = null; KIT.after = () => { MV = mapP(window.MORAVIAMAP); };
const T = {
  rep: wordT(LI('hook'), 'repubblica', .2), mor: wordT(LI('hook'), 'moravia', .55), p96: wordT(LI('hook'), '96', .85),
  ha: wordT(LI('size'), '16000', .3), qua: wordT(LI('size'), 'quattro', .75),
  zno: wordT(LI('zones'), 'znojmo', .35), mik: wordT(LI('zones'), 'mikulov', .5), vel: wordT(LI('zones'), 'velké', .65), slo: wordT(LI('zones'), 'slovácko', .95),
  gru: wordT(LI('whites'), 'grüner', .5), mul: wordT(LI('whites'), 'müller', .75), rie: wordT(LI('whites'), 'riesling', .95),
  bla: wordT(LI('reds'), 'blaufränkisch', .35), pin: wordT(LI('reds'), 'pinot', .65), sai: wordT(LI('reds'), 'saint', .9),
  pal: wordT(LI('palava'), 'pálava', .2), y53: wordT(LI('palava'), '1953', .5), gew: wordT(LI('palava'), 'gewürztraminer', .75), mul2: wordT(LI('palava'), 'müller', .92),
  p2: wordT(LI('pay'), 'uve', .5),
};
const GV = ['#dce6a0', '#98a848'], MT = ['#e8eab8', '#a8b060'], RIE = ['#e0e6a0', '#a0a848'], BLA = ['#3a1a4a', '#140618'], PN = ['#5a2050', '#200818'], SL = ['#2a1438', '#0e0414'], GEW = ['#e8a0a8', '#b05868'], PAL = ['#f0c8a0', '#c08858'], WHITE = ['#eef0b0', '#b8b050'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function riverMap(M, s, cx, cy, names, w) { c.save(); cam(cx, cy, s); names.forEach((n) => { const p = M.riv[n]; if (p && p.length > 1) riverLine(p, 1, s, w); }); c.restore(); }
function bigCard(x, y, w, h, k, fill) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = fill || 'rgba(246,236,212,.94)'; c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 20; rr(-w / 2, -h / 2, w, h, 36); c.fill(); c.restore(); }
function bigNum(s, x, y, size, k, col = K.wine) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); fitTxt(s, 0, 0, size, 860, { serif: true, w: 800, col }); c.restore(); }
function moravianMap(t) { sea(false); if (!MV) return null; const M = MV.mv, [mx, my] = M.pt.mid, s = 1.35, cx = mx, cy = my - 20;
  drawMap(M, s, cx, cy, [['AUT', K.land2, '#8a6a3a', 2], ['SVK', K.land2, '#8a6a3a', 2], ['CZE', '#ecd6a4', '#6a4518', 3], ['CZE/Jihomoravský', 'rgba(140,42,79,.28)', 'rgba(94,18,48,.8)', 3], ['CZE/Zlínský', 'rgba(140,42,79,.28)', 'rgba(94,18,48,.8)', 3]]);
  riverMap(M, s, cx, cy, ['Dyje', 'Morava', 'Svratka'], 6); return { M, s, cx, cy }; }
function trio(t, cols, names, times, s0) { names.forEach((n, i) => { const x = 220 + i * 320, k = pop(t, i ? times[i] - .35 : s0 + .1, .45); grapes(x, 820, .78 * Math.min(1.05, k), cols[i], (i - 1) * .04, i + 2); tag(n, x, 1080, pop(t, times[i] - .25, .45), true, i === 1 && n.length > 13 ? 28 : 30); }); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!MV) return; const M = MV.eu, [zx, zy] = M.pt.cze, [mx, my] = M.pt.mor, [cx, cy, s] = camEase([[0, zx, zy + 20, 2.2], [T.mor - .4, mx - 10, my, 4.6]], t), km = io(seg(t, T.mor - .3, T.mor + .4));
  drawMap(M, s, cx, cy, [['land', K.land2, '#8a6a3a', 2.5], ['CZE', '#e9c06c', '#6a4518', 4], ['CZE/Jihomoravský', `rgba(140,42,79,${.1 + .65 * km})`, `rgba(94,18,48,${.3 + .6 * km})`, 3], ['CZE/Zlínský', `rgba(140,42,79,${.1 + .65 * km})`, `rgba(94,18,48,${.3 + .6 * km})`, 3]]);
  let [x, y] = mapAt(M, 'cze', s, cx, cy); tag('Repubblica Ceca', Math.max(220, Math.min(x, 860)), Math.max(640, Math.min(y - 40, 1300)), pop(t, T.rep - .2, .45) * (1 - io(seg(t, T.mor, T.mor + .5))), false, 36);
  [x, y] = mapAt(M, 'mor', s, cx, cy); tag('Moravia', Math.max(200, Math.min(x, 860)), Math.max(640, Math.min(y - 140, 1300)), pop(t, T.mor - .2, .45), true, 48);
  const kr = io(seg(t, T.p96 - .5, T.p96 + .4)); if (pop(t, T.p96 - .6, .45) > 0) { disc(820, 1330, 170, { bg: '#f6ecd4', ring: K.gold }); c.save(); c.lineWidth = 40; c.strokeStyle = '#e8dcc0'; c.beginPath(); c.arc(820, 1330, 130, 0, 7); c.stroke(); c.strokeStyle = K.wine; c.beginPath(); c.arc(820, 1330, 130, -Math.PI / 2, -Math.PI / 2 + .96 * kr * Math.PI * 2); c.stroke(); c.restore(); }
  bigNum('≈ 96%', 820, 1330, 54, pop(t, T.p96 - .35, .45)); tag('delle vigne ceche', 820, 1530, pop(t, T.p96 - .1, .45), false, 28); vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); }
function shSize(t) { const R = moravianMap(t); if (!R) return; const { M, s, cx, cy } = R; ['znojmo', 'mikulov', 'pavlovice', 'slovacko'].forEach((n, i) => { const [x, y] = mapAt(M, n, s, cx, cy); disc(x, y, 22 * Math.min(1.05, pop(t, T.qua - .4 + i * .1, .4)), { bg: ['#c0392b', '#8aa848', '#c9a43c', '#5f8fb0'][i], ring: K.foam }); });
  bigCard(540, 500, 760, 200, pop(t, S.size + .02, .45), K.wine); bigNum('≈ 16.000 ettari', 540, 500, 88, pop(t, Math.min(T.ha - .35, S.size + .1), .45), K.foam); tag('4 sottozone', 540, 1440, pop(t, T.qua - .2, .45), true, 36); vignette(); }
function shZones(t) { const R = moravianMap(t); if (!R) return; const { M, s, cx, cy } = R; [['znojmo', 'Znojmo', T.zno, -150, 60], ['mikulov', 'Mikulov', T.mik, -20, 90], ['pavlovice', 'Velké Pavlovice', T.vel, 60, -80], ['slovacko', 'Slovácko', T.slo, 40, 80]].forEach(([n, lab, tt, dx, dy], i) => {
  const [x, y] = mapAt(M, n, s, cx, cy); disc(x, y, 22, { bg: ['#c0392b', '#8aa848', '#c9a43c', '#5f8fb0'][i], ring: K.foam }); tag(lab, Math.max(170, Math.min(x + dx, 900)), y + dy, pop(t, i ? tt - .25 : Math.min(tt - .25, S.zones + .1), .45), true, 32); }); vignette(); }
function shWhites(t) { bgPaper(t, .12); const kd = pop(t, S.whites + .03, .45); if (kd > 0) disc(220, 820, 170 * Math.min(kd, 1.05), { bg: '#eef0cc', ring: '#98a848' }); tag('le uve più coltivate', 540, 420, pop(t, S.whites + .2, .45), false, 34);
  trio(t, [GV, MT, RIE], ['Grüner Veltliner', 'Müller Thurgau', 'Riesling'], [T.gru, T.mul, T.rie], S.whites); }
function shReds(t) { bgPaper(t, .12); const kd = pop(t, S.reds + .03, .45); if (kd > 0) disc(220, 820, 170 * Math.min(kd, 1.05), { bg: '#e3cfe6', ring: '#3a1a4a' }); tag('tra i rossi', 540, 420, pop(t, S.reds + .2, .45), true, 34);
  trio(t, [BLA, PN, SL], ['Blaufränkisch', 'Pinot Nero', 'Saint Laurent'], [T.bla, T.pin, T.sai], S.reds); }
function shPalava(t) { bgPaper(t, .12); const kd = pop(t, S.palava + .03, .45); if (kd > 0) disc(540, 660, 230 * Math.min(kd, 1.05), { bg: '#f8e2cc', ring: '#c08858' }); grapes(540, 660, .95 * Math.min(1.05, pop(t, S.palava + .1, .45)), PAL, 0, 6);
  tag('Pálava', 540, 920, pop(t, T.pal - .2, .45), true, 46); calendarPage(860, 500, .38, pop(t, T.y53 - .35, .45), '1953', '');
  grapes(270, 1180, .6 * Math.min(1.05, pop(t, T.gew - .4, .45)), GEW, -.05, 2); tag('Gewürztraminer', 270, 1370, pop(t, T.gew - .2, .45), false, 28); grapes(810, 1180, .6 * Math.min(1.05, pop(t, T.mul2 - .4, .45)), MT, .05, 3); tag('Müller Thurgau', 810, 1370, pop(t, T.mul2 - .2, .45), false, 28);
  arrowLine(330, 1080, 470, 900, io(seg(t, T.gew, T.gew + .5)), K.gold, 9); arrowLine(750, 1080, 610, 900, io(seg(t, T.mul2, T.mul2 + .5)), K.gold, 9); }
function shPay(t) { hills(t, { sky: ['#0d1322', '#22304a'] }); c.save(); c.fillStyle = 'rgba(8,10,20,.72)'; c.fillRect(0, 700, W, H - 700); c.restore(); c.save(); c.globalAlpha = .9; moon(820, 300, 46); c.restore();
  for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 70) * W, 100 + rnd(i + 90) * 420, 2.5, 0, 7); c.fill(); }
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(760, 1260, .85, WHITE[0], WHITE[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.size - .05, shSize, 0, 0], [S.zones - .05, shZones, 0, 0], [S.whites - .05, shWhites, 0, 1], [S.reds - .05, shReds, 0, 1], [S.palava - .05, shPalava, 0, 1],
  [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
