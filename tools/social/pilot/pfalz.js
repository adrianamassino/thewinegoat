/* Reel "Pfalz: the Riesling region" (Dec 2026) — uses kit.js, uses art.js. The Pfalz (Palatinate), in south-west Germany between the Rhine and
   the Haardt mountains, on the border with Alsace: the largest Riesling area in the world (about 6,000 ha, a quarter of its vines); Germany's second
   wine region after Rheinhessen, about 23,600 ha; the Haardt shields it from Atlantic weather, making it one of Germany's warmest and driest
   regions; crossed by the German Wine Route, about 85 km of villages and vineyards; also Germany's largest red-wine region, Dornfelder the most
   planted red (Wines of Germany: Pfalz; Wine with Seth: Pfalz, quoting Pfalzwein e.V.; Dec 2026). Maps from Natural Earth (public domain); the
   wine area is drawn by hand (approximate); no emblems, no flags, no coats of arms, no producer names. */
'use strict';
kitScenes(['hook', 'where', 'size', 'shield', 'road', 'riesling', 'reds', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-with-trophy-on-wine-books.webp'], ['map', 'tools/social/pilot/pfalzmap.js']]);
let PF = null; KIT.after = () => { PF = mapP(window.PFALZMAP); };
const T = {
  rie: wordT(LI('hook'), 'riesling', .2), ger: wordT(LI('hook'), 'germania', .55), pal: wordT(LI('hook'), 'palatinato', .75), pfa: wordT(LI('hook'), 'pfalz', .95),
  sud: wordT(LI('where'), 'sudovest', .2), ren: wordT(LI('where'), 'reno', .45), mon: wordT(LI('where'), 'montagne', .6), als: wordT(LI('where'), 'lalsazia', .95),
  sec: wordT(LI('size'), 'seconda', .15), ass: wordT(LI('size'), 'lassia', .55), ha: wordT(LI('size'), '23600', .85),
  haa: wordT(LI('shield'), 'haardt', .25), atl: wordT(LI('shield'), 'atlantico', .5), cal: wordT(LI('shield'), 'calde', .75),
  str: wordT(LI('road'), 'strada', .3), km: wordT(LI('road'), '85', .7), pae: wordT(LI('road'), 'paesi', .85),
  uno: wordT(LI('riesling'), 'uno', .2), rie2: wordT(LI('riesling'), 'riesling', .4), ha6: wordT(LI('riesling'), '6000', .65), qua: wordT(LI('riesling'), 'quarto', .9),
  gra: wordT(LI('reds'), 'grande', .3), dor: wordT(LI('reds'), 'dornfelder', .95),
  p2: wordT(LI('pay'), 'vino', .5),
};
const RI = ['#d8e8a0', '#8aa848'], DO = ['#3a1030', '#100410'], WHITE = ['#f4e6a2', '#d8c060'], RED = ['#8e1c34', '#3c0616'], RIV = ['Rhine', 'Rhein', 'Rhin'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function numDisc(x, y, n, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.35)'; c.shadowBlur = 16; c.shadowOffsetY = 5;
  c.fillStyle = K.wine; c.beginPath(); c.arc(0, 0, 40, 0, 7); c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = K.goldL; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, 33, 0, 7); c.stroke(); txt(n, 0, 3, 46, { serif: true, w: 800, col: K.foam }); c.restore(); }
function pie(x, y, r, v, k, col) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  c.fillStyle = '#efe4c8'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.shadowColor = 'transparent'; if (v > 0) { c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * v); c.closePath(); c.fill(); }
  c.strokeStyle = K.foam; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); c.restore(); }
function rivers(M, s, cx, cy, k) { c.save(); cam(cx, cy, s); RIV.forEach((n) => { const p = M.riv[n]; if (p && p.length > 1) riverLine(p, k, s, 7); }); c.restore(); }
function podium(x, y, w, h, n, label, k, top) { if (k <= 0) return; const hh = h * Math.min(1, k); c.save(); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 20; c.shadowOffsetY = 8; c.fillStyle = top ? K.wine : '#a8505e'; rr(x - w / 2, y - hh, w, hh, [18, 18, 0, 0]); c.fill(); c.shadowColor = 'transparent';
  if (k > .5) txt(n, x, y - hh + 70, 84, { serif: true, w: 800, col: K.foam }); c.restore(); tag(label, x, y + 50, k, true, 32); }
function ridgeSide(t, dark) {   // a cross-section: the Haardt mountains to the west, the vineyard plain to the east
  const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, dark ? '#0d1322' : '#d6e2ea'); g.addColorStop(1, dark ? '#2a2438' : '#f6ead0'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = dark ? '#141c16' : '#5f7a4a'; c.beginPath(); c.moveTo(-20, 1200); [[0, 820], [90, 700], [180, 760], [270, 640], [360, 720], [440, 860], [520, 1040], [560, 1200]].forEach(([a, b]) => c.lineTo(a, b)); c.closePath(); c.fill();
  c.fillStyle = dark ? '#10160f' : '#4a6438'; c.beginPath(); c.moveTo(-20, 1200); [[0, 900], [120, 820], [240, 880], [340, 820], [420, 960], [480, 1200]].forEach(([a, b]) => c.lineTo(a, b)); c.closePath(); c.fill();
  c.fillStyle = dark ? '#161a10' : '#c9b47a'; c.fillRect(0, 1160, W, H - 1160); c.save(); c.strokeStyle = dark ? 'rgba(0,0,0,.6)' : 'rgba(70,100,40,.75)'; c.lineCap = 'round';
  for (let i = 0; i < 9; i++) { const y = 1190 + i * 44, w = 5 + i; c.lineWidth = w; c.setLineDash([w * .6, w * 1.6]); c.beginPath(); c.moveTo(500, y); c.lineTo(W + 20, y + 10); c.stroke(); } c.setLineDash([]); c.restore(); }
function rainArrows(t, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); for (let i = 0; i < 3; i++) { const y = 520 + i * 110, x0 = -40 + ((t * 60 + i * 40) % 60); c.strokeStyle = '#6f8fa8'; c.lineWidth = 12; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x0, y); c.lineTo(x0 + 190 * Math.min(1, k), y + 30); c.stroke(); } c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!PF) return; const M = PF.de, [px, py] = M.pt.pfalz, [cx, cy, s] = camEase([[0, 500, 600, 1.6], [T.pal - .9, px + 20, py - 30, 4.6]], t), kp = io(seg(t, T.pal - .2, T.pal + .5));
  drawMap(M, s, cx, cy, [['FRA', K.land2, '#8a6a3a', 2], ['CHE', K.land2, '#8a6a3a', 2], ['AUT', K.land2, '#8a6a3a', 2], ['CZE', K.land2, '#8a6a3a', 2], ['POL', K.land2, '#8a6a3a', 2], ['DNK', K.land2, '#8a6a3a', 2],
    ['NLD', K.land2, '#8a6a3a', 2], ['BEL', K.land2, '#8a6a3a', 2], ['LUX', K.land2, '#8a6a3a', 2], ['ITA', K.land2, '#8a6a3a', 2], ['SVN', K.land2, '#8a6a3a', 2], ['DEU', '#f2dca8', '#7a5320', 3], ['pfw', `rgba(140,42,79,${.15 + .5 * kp})`, `rgba(94,18,48,${.3 + .6 * kp})`, 2.5]]);
  rivers(M, s, cx, cy, 1); let [x, y] = mapAt(M, 'dec', s, cx, cy); tag('Germania', x, y, pop(t, T.ger - .2, .45) * (1 - io(seg(t, T.pal - .9, T.pal - .4))), true, 42);
  const kq = pop(t, T.rie - .3, .45) * (1 - io(seg(t, T.ger - .2, T.ger + .3))); if (kq > 0) { grapes(760, 1200, .7 * Math.min(1.05, kq), RI, .05, 3); qmark(900, 1060, 60, kq); }
  [x, y] = mapAt(M, 'pfalz', s, cx, cy); pin(x + 10, y - 20, pop(t, T.pfa - .45, .45)); tag('Palatinato', x - 220, y + 40, pop(t, T.pal - .25, .45), false, 34); tag('Pfalz', x + 10, y + 200, pop(t, T.pfa - .35, .45), true, 48);
  vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); }
function pfMap(t, s, cx, cy, kw) { sea(false); const M = PF.pf; drawMap(M, s, cx, cy, [['FRA', K.land2, '#8a6a3a', 2], ['DEU', K.land, '#8a6a3a', 2.5], ['pfw', `rgba(140,42,79,${kw})`, 'rgba(94,18,48,.75)', 3]]); rivers(M, s, cx, cy, 1); return M; }
function shWhere(t) { if (!PF) { sea(false); return; } const s = 1.05, cx = 480, cy = 430, M = pfMap(t, s, cx, cy, .35); const km = pop(t, T.mon - .3, .45);
  if (km > 0) ['h0', 'h1', 'h2', 'h3', 'h4'].forEach((n, i) => { const [x, y] = mapAt(M, n, s, cx, cy); c.save(); c.globalAlpha = Math.min(1, km); mountains(x - 110 - (i % 2) * 60, y + 30, .48, false); c.restore(); });
  let [x, y] = mapAt(M, 'rhine', s, cx, cy); tag('Reno', x + 40, y, pop(t, T.ren - .2, .45), true, 34); [x, y] = mapAt(M, 'alsace', s, cx, cy); tag('Alsazia', x, y, pop(t, T.als - .3, .45), true, 34);
  [x, y] = mapAt(M, 'h2', s, cx, cy); tag('montagne', x - 230, y - 120, pop(t, T.mon - .2, .45), false, 30); [x, y] = mapAt(M, 'neustadt', s, cx, cy); tag('Pfalz', x + 10, y + 40, pop(t, S.where + .1, .45), true, 36);
  tag('sud-ovest della Germania', 540, 420, pop(t, S.where + .08, .45), true, 34); vignette(); }
function shSize(t) { bgPaper(t, .12); podium(360, 1180, 260, 300, '2', 'Pfalz', pop(t, S.size + .05, .45), false); podium(700, 1180, 260, 420, '1', 'Assia Renana', pop(t, T.ass - .4, .45), true);
  tag('seconda regione del vino tedesca', 540, 420, pop(t, T.sec - .2, .45), true, 32); const kn = pop(t, T.ha - .35, .45);
  if (kn > 0) { c.save(); c.translate(540, 600); const z = Math.min(kn, 1.05); c.scale(z, z); txt('≈ 23.600', 0, 0, 130, { serif: true, w: 800, col: K.wine }); c.restore(); } tag('ettari', 540, 720, pop(t, T.ha + .1, .45), false, 34); }
function shShield(t) { ridgeSide(t, false); tag('Haardt', 240, 560, pop(t, T.haa - .2, .45), true, 36);
  const kc = pop(t, T.atl - .6, .45); if (kc > 0) { c.save(); c.translate(150, 420); const z = Math.min(kc, 1.05) * 1.1; c.scale(z, z); cloud(0, 0, 1, t); c.restore(); } rainArrows(t, io(seg(t, T.atl - .5, T.atl + .3)));
  tag('maltempo atlantico', 200, 300, pop(t, T.atl - .2, .45), false, 30); const ks = pop(t, S.shield + .05, .5); if (ks > 0) { c.save(); c.translate(820, 520); const z = Math.min(ks, 1.05) * 1.6; c.scale(z, z); sun(0, 0, 60, t); c.restore(); }
  tag('tra le zone più calde e asciutte', 760, 760, pop(t, T.cal - .2, .45), true, 30); tag('della Germania', 760, 830, pop(t, T.cal, .45), false, 28); }
function shRoad(t) { if (!PF) { sea(false); return; } const s = 1.35, cx = 520, cy = 400, M = pfMap(t, s, cx, cy, .3), names = ['bockenheim', 'duerkheim', 'neustadt', 'landau', 'schweigen'];
  const pts = names.map((n) => M.pt[n]), kr = io(seg(t, T.str - .3, T.km + .3)); c.save(); cam(cx, cy, s); goldRoute(pts, kr, s, 12); c.restore();
  names.forEach((n, i) => { const [x, y] = mapAt(M, n, s, cx, cy); disc(x, y, 18 * pop(t, T.str - .3 + i * .25, .4), { bg: K.wine, ring: K.goldL }); });
  tag('Strada del Vino Tedesca', 540, 420, pop(t, T.str - .2, .45), true, 34); let [x, y] = mapAt(M, 'landau', s, cx, cy); tag('≈ 85 km', x + 200, y - 40, pop(t, T.km - .2, .45), true, 40);
  tag('paesi e vigneti', x + 200, y + 40, pop(t, T.pae - .2, .45), false, 30); vignette(); }
function shRiesling(t) { bgPaper(t, .12); grapes(330, 800, 1.2 * Math.min(1.05, pop(t, S.riesling + .1, .45)), RI, -.03, 3); numDisc(170, 580, '1', pop(t, T.uno - .2, .45)); tag('Riesling', 330, 1090, pop(t, T.rie2 - .2, .45), true, 42);
  const kn = pop(t, T.ha6 - .35, .45); if (kn > 0) { c.save(); c.translate(780, 520); const z = Math.min(kn, 1.05); c.scale(z, z); txt('≈ 6.000 ha', 0, 0, 70, { serif: true, w: 800, col: K.wine }); c.restore(); }
  pie(780, 820, 160, .25 * io(seg(t, T.qua - .5, T.qua + .05)), pop(t, T.qua - .7, .45), '#9ab84a'); tag('un quarto delle vigne', 780, 1020, pop(t, T.qua - .1, .45), false, 30); }
function shReds(t) { bgPaper(t, .12); const kg = pop(t, S.reds + .05, .45), u = io(seg(t, T.dor - .8, T.dor - .3)); if (kg > 0) { c.save(); c.translate(lerp(540, 780, u), lerp(820, 860, u)); const z = Math.min(kg, 1.05) * lerp(1.15, .8, u); c.scale(z, z); glass(0, 0, 1, RED[0], RED[1], .55, t); c.restore(); }
  medal(540, 520, .7, pop(t, T.gra - .3, .45), '1'); tag('la più grande regione di vino rosso della Germania', 540, 700, pop(t, T.gra - .1, .45), true, 26);
  grapes(320, 900, 1.0 * Math.min(1.05, pop(t, T.dor - .5, .45)), DO, -.03, 5); tag('Dornfelder', 320, 1150, pop(t, T.dor - .3, .45), true, 40); tag('il rosso più coltivato', 320, 1220, pop(t, T.dor - .1, .45), false, 28); }
function shPay(t) { ridgeSide(t, true); c.save(); c.globalAlpha = .9; moon(820, 300, 46); c.restore(); for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 70) * W, 100 + rnd(i + 90) * 420, 2.5, 0, 7); c.fill(); }
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(700, 1260, .7, WHITE[0], WHITE[1], .5, t); glass(860, 1250, .7, RED[0], RED[1], .5, t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.where - .05, shWhere, 0, 0], [S.size - .05, shSize, 0, 1], [S.shield - .05, shShield, 0, 0], [S.road - .05, shRoad, 0, 0], [S.riesling - .05, shRiesling, 0, 1],
  [S.reds - .05, shReds, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
