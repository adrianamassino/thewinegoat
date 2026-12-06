/* Reel "The Bekaa Valley: the wine of Lebanon" (Dec 2026) — uses kit.js, uses art.js. The Bekaa, in Lebanon, between two mountain ranges, where most
   of the country's wine is made: about 120 km long, on average about 1,000 m high; almost no rain in summer, sunshine almost all year; the
   Phoenicians spread wine across the Mediterranean; in Baalbek, in the valley, the great Roman temple known as the temple of Bacchus, with vines
   carved in the stone; in 1857 the Jesuits planted Cinsault; today also Cabernet Sauvignon and local white grapes such as Obeidi and Merwah
   (Wikipedia: Lebanese wine, Beqaa Valley, Dec 2026). Map from Natural Earth (public domain): only Lebanon is outlined; everything else is drawn
   (no flags, no emblems, no cedar, no human figures, no producer names). */
'use strict';
kitScenes(['hook', 'size', 'climate', 'phoen', 'bacchus', 'jesuits', 'grapes', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-with-glasses-and-pencil-on-wine-books.webp'], ['map', 'tools/social/pilot/bekaamap.js']]);
let BK = null; KIT.after = () => { BK = mapP(window.BEKAAMAP); };
const T = {
  lib: wordT(LI('hook'), 'libano', .05), cat: wordT(LI('hook'), 'catene', .2), mon: wordT(LI('hook'), 'montagne', .3), val: wordT(LI('hook'), 'valle', .45), par: wordT(LI('hook'), 'parte', .65), bek: wordT(LI('hook'), 'bekaa', .95),
  km: wordT(LI('size'), '120', .3), alt: wordT(LI('size'), 'chilometro', .8),
  pio: wordT(LI('climate'), 'piove', .25), sol: wordT(LI('climate'), 'sole', .65),
  fen: wordT(LI('phoen'), 'fenici', .2), med: wordT(LI('phoen'), 'mediterraneo', .85),
  baa: wordT(LI('bacchus'), 'baalbek', .1), tem: wordT(LI('bacchus'), 'tempio', .4), bac: wordT(LI('bacchus'), 'bacco', .6), sco: wordT(LI('bacchus'), 'scolpite', .85),
  y57: wordT(LI('jesuits'), '1857', .2), ges: wordT(LI('jesuits'), 'gesuiti', .5), cin: wordT(LI('jesuits'), 'cinsault', .9),
  cab: wordT(LI('grapes'), 'cabernet', .35), bia: wordT(LI('grapes'), 'bianche', .55), obe: wordT(LI('grapes'), 'lobeidi', .8), mer: wordT(LI('grapes'), 'merwah', .95),
  p2: wordT(LI('pay'), 'montagne', .85),
};
const CIN = ['#b04060', '#4a0e22'], CAB = ['#2c2048', '#0f0a1c'], OBE = ['#f0eab0', '#b8b050'], MER = ['#f4dc90', '#c09a3a'], RED = ['#8e1c34', '#3c0616'];
const ML = ['ml1', 'ml2', 'ml3', 'ml4', 'ml5'], AL = ['al1', 'al2', 'al3', 'al4', 'al5'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function peak(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 8; c.shadowOffsetY = 3;
  c.fillStyle = '#8a7462'; c.beginPath(); c.moveTo(-60, 0); c.lineTo(0, -80); c.lineTo(60, 0); c.closePath(); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = '#6e5a4c'; c.beginPath(); c.moveTo(0, -80); c.lineTo(60, 0); c.lineTo(14, 0); c.closePath(); c.fill();
  c.fillStyle = '#fbfaf6'; c.beginPath(); c.moveTo(-18, -56); c.lineTo(0, -80); c.lineTo(18, -56); c.lineTo(6, -60); c.lineTo(0, -52); c.lineTo(-6, -60); c.closePath(); c.fill(); c.restore(); }
function lbMap(M, s, cx, cy, kv) { drawMap(M, s, cx, cy, [['SYR', K.land2, null, 0], ['ISR', K.land2, null, 0], ['PSX', K.land2, null, 0], ['JOR', K.land2, null, 0], ['LBN', K.land, '#8a6a3a', 3],
  ['LBN/Beqaa', `rgba(156,176,106,${.12 + .45 * kv})`, `rgba(110,130,70,${.2 + .5 * kv})`, 2]]); }
function ranges(M, s, cx, cy, k1, k2) { ML.forEach((n, i) => { const [x, y] = mapAt(M, n, s, cx, cy); peak(x, y + 30, .75, k1(i)); }); AL.forEach((n, i) => { const [x, y] = mapAt(M, n, s, cx, cy); peak(x, y + 30, .75, k2(i)); }); }
function galley(x, y, s, t) {   // an ancient merchant ship with a square sail and amphorae on deck
  c.save(); c.translate(x, y); c.scale(s, s); c.rotate(Math.sin(t * 1.4) * .03); c.fillStyle = 'rgba(20,30,40,.25)'; c.beginPath(); c.ellipse(0, 40, 200, 18, 0, 0, 7); c.fill();
  c.fillStyle = '#7a4a24'; c.beginPath(); c.moveTo(-210, -10); c.quadraticCurveTo(0, 70, 210, -10); c.lineTo(230, -50); c.lineTo(190, -20); c.lineTo(-190, -20); c.lineTo(-240, -60); c.closePath(); c.fill();
  c.strokeStyle = '#4a2a10'; c.lineWidth = 8; c.beginPath(); c.moveTo(0, -20); c.lineTo(0, -280); c.stroke(); c.fillStyle = '#efe2c4'; rr(-120, -270, 240, 190, 8); c.fill(); c.fillStyle = '#b3262e'; for (let i = 0; i < 3; i++) c.fillRect(-120, -250 + i * 60, 240, 18);
  [-130, -70, 70, 130].forEach((ax) => { c.fillStyle = '#c0703e'; c.beginPath(); c.moveTo(ax - 10, -20); c.quadraticCurveTo(ax - 26, -50, ax - 8, -76); c.lineTo(ax + 8, -76); c.quadraticCurveTo(ax + 26, -50, ax + 10, -20); c.closePath(); c.fill(); c.fillRect(ax - 6, -86, 12, 12); });
  c.restore(); }
function waves(y0, t, dark) { const g = c.createLinearGradient(0, y0, 0, H); g.addColorStop(0, dark ? '#1a2a40' : '#6fa3c0'); g.addColorStop(1, dark ? '#0e1a2c' : '#3f7fa6'); c.fillStyle = g; c.fillRect(0, y0, W, H - y0);
  c.save(); c.globalAlpha = .35; c.strokeStyle = '#ffffff'; c.lineWidth = 4; for (let i = 0; i < 8; i++) { const y = y0 + 30 + i * 60; c.beginPath(); for (let x = -20; x <= W + 20; x += 24) { const yy = y + Math.sin(x * .02 + t * 1.5 + i) * 6; x < 0 ? c.moveTo(x, yy) : c.lineTo(x, yy); } c.stroke(); } c.restore(); }
function temple(x, y, s, k, kv) {   // a large Roman temple, partly ruined, vines carved on its columns (kv)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 10;
  c.fillStyle = '#dcc8a0'; c.fillRect(-380, -60, 760, 60); c.fillRect(-350, -90, 700, 30); c.shadowColor = 'transparent';
  for (let i = 0; i < 8; i++) { const cx = -315 + i * 90, h = i === 6 ? 260 : 420; c.fillStyle = '#ecdcb8'; c.fillRect(cx - 24, -90 - h, 48, h); c.fillStyle = 'rgba(120,90,50,.18)'; c.fillRect(cx + 8, -90 - h, 10, h);
    if (i !== 6) { c.fillStyle = '#e0cca4'; c.fillRect(cx - 34, -90 - h - 26, 68, 26); }
    if (kv > 0) { c.save(); c.globalAlpha = Math.min(1, kv); c.strokeStyle = '#8a7a4e'; c.lineWidth = 5; c.beginPath(); for (let yy = 0; yy <= h * kv; yy += 10) { const xx = cx + Math.sin(yy / 30) * 18; yy ? c.lineTo(xx, -90 - yy) : c.moveTo(xx, -90); } c.stroke();
      c.fillStyle = '#9a8a5a'; for (let j = 1; j < 5; j++) { const yy = j * h / 5; if (yy > h * kv) break; c.beginPath(); c.ellipse(cx + Math.sin(yy / 30) * 18 + (j % 2 ? 14 : -14), -90 - yy, 12, 8, j % 2 ? .6 : -.6, 0, 7); c.fill(); } c.restore(); } }
  c.fillStyle = '#e4d2ac'; c.fillRect(-350, -536, 560, 40); c.beginPath(); c.moveTo(-360, -536); c.lineTo(-90, -650); c.lineTo(120, -560); c.lineTo(120, -536); c.closePath(); c.fill(); c.restore(); }
function twoRidges(t, dark) { const g = c.createLinearGradient(0, 0, 0, 1100); g.addColorStop(0, dark ? '#0d1322' : '#cfdbe0'); g.addColorStop(1, dark ? '#2a2438' : '#f2e6cc'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = dark ? '#1c1c2c' : '#8a7c6a'; c.beginPath(); c.moveTo(-20, 1300); c.lineTo(-20, 700); [[80, 620], [200, 700], [300, 640], [420, 820], [480, 1000], [500, 1300]].forEach(([a, b]) => c.lineTo(a, b)); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(1100, 1300); c.lineTo(1100, 680); [[1000, 610], [880, 690], [780, 640], [660, 820], [600, 1000], [580, 1300]].forEach(([a, b]) => c.lineTo(a, b)); c.closePath(); c.fill();
  c.fillStyle = dark ? '#121a14' : '#9cb06a'; c.beginPath(); c.moveTo(-20, H); c.lineTo(-20, 1240); c.bezierCurveTo(300, 1120, 780, 1120, 1100, 1240); c.lineTo(1100, H); c.closePath(); c.fill();
  c.save(); c.clip(); c.strokeStyle = dark ? 'rgba(0,0,0,.45)' : 'rgba(52,84,30,.75)'; c.lineWidth = 8; c.lineCap = 'round'; c.setLineDash([3, 15]); for (let i = -12; i <= 12; i++) { c.beginPath(); c.moveTo(540 + i * 24, 1150); c.lineTo(540 + i * 120, H + 40); c.stroke(); } c.setLineDash([]); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!BK) return; const M = BK.lb, [cx, cy, s] = camEase([[0, 470, 560, .85], [T.val - .5, 560, 520, 1.25]], t), kv = io(seg(t, T.val - .3, T.val + .4));
  lbMap(M, s, cx, cy, kv); ranges(M, s, cx, cy, (i) => pop(t, T.cat - .3 + i * .07, .35), (i) => pop(t, T.mon - .3 + i * .07, .35));
  let [x, y] = mapAt(M, 'lib', s, cx, cy); tag('Libano', x, y, pop(t, T.lib - .2, .45) * (1 - io(seg(t, T.val - .5, T.val - .1))), true, 40);
  [x, y] = mapAt(M, 'vc', s, cx, cy); grapes(x + 40, y + 70, .5 * Math.min(1.05, pop(t, T.par - .3, .45)), RED, .05, 2); tag('Bekaa', x, y - 20, pop(t, T.bek - .35, .45), true, 46);
  vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); }
function shSize(t) { sea(false); if (!BK) return; const M = BK.lb, cx = 560, cy = 520, s = 1.25; lbMap(M, s, cx, cy, 1); ranges(M, s, cx, cy, () => 1, () => 1);
  const [ax, ay] = mapAt(M, 'vn', s, cx, cy), [bx, by] = mapAt(M, 'vs', s, cx, cy), kl = io(seg(t, S.size + .05, T.km));
  if (kl > 0) { c.save(); c.strokeStyle = K.wine; c.lineWidth = 9; c.setLineDash([24, 14]); c.lineCap = 'round'; c.beginPath(); c.moveTo(ax, ay); c.lineTo(lerp(ax, bx, kl), lerp(ay, by, kl)); c.stroke(); c.restore(); }
  tag('≈ 120 km', (ax + bx) / 2 + 150, (ay + by) / 2, pop(t, T.km - .25, .45), true, 40); vignette(); tag('in media ≈ 1 km d’altezza', 540, 1440, pop(t, T.alt - .3, .45), true, 34); }
function shClimate(t) { bgPaper(t, .18); const ks = pop(t, S.climate + .05, .5); if (ks > 0) { c.save(); c.translate(540, 760); const z = Math.min(ks, 1.05) * 2.4; c.scale(z, z); sun(0, 0, 60, t); c.restore(); }
  const kc = pop(t, T.pio - .3, .45); if (kc > 0) { c.save(); c.translate(820, 420); const z = Math.min(kc, 1.05); c.scale(z, z); cloud(0, 0, 1.2, t); c.restore(); crossX(820, 450, 90, pop(t, T.pio - .1, .4)); }
  tag('d’estate: quasi mai pioggia', 540, 1110, pop(t, T.pio, .45), false, 34); tag('sole quasi tutto l’anno', 540, 1240, pop(t, T.sol - .2, .45), true, 38); }
function shPhoen(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#cfdde4'); g.addColorStop(1, '#f2e6cc'); c.fillStyle = g; c.fillRect(0, 0, W, H); waves(980, t, false);
  const kb = io(seg(t, S.phoen + .05, T.med + .3)); galley(lerp(820, 420, kb), 990 + Math.sin(t * 2) * 6, 1.1, t); arrowLine(300, 1300, 80, 1300, pop(t, T.med - .4, .45), K.gold, 12);
  tag('Fenici', 540, 520, pop(t, T.fen - .2, .45), true, 46); tag('Mediterraneo', 540, 1420, pop(t, T.med - .2, .45), false, 38); }
function shBacchus(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#d8e2e4'); g.addColorStop(.6, '#f2e6cc'); g.addColorStop(1, '#d8c494'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#cbb488'; c.fillRect(0, 1180, W, H - 1180); temple(540, 1190, 1.0, pop(t, S.bacchus + .05, .5), io(seg(t, T.sco - .5, T.sco + .4)));
  tag('Baalbek', 540, 380, pop(t, T.baa - .2, .45), true, 40); tag('il tempio detto di Bacco', 540, 1300, pop(t, T.bac - .2, .45), true, 34); tag('viti scolpite nella pietra', 540, 1420, pop(t, T.sco - .1, .45), false, 30); }
function shJesuits(t) { bgPaper(t, .12); calendarPage(540, 450, .55, pop(t, S.jesuits + .05, .45), '1857', ''); tag('i gesuiti', 540, 700, pop(t, T.ges - .2, .45), false, 36);
  grapes(540, 940, 1.15 * Math.min(1.05, pop(t, T.cin - .4, .45)), CIN, .03, 4); tag('Cinsault', 540, 1200, pop(t, T.cin - .3, .45), true, 46); }
function shGrapes(t) { bgPaper(t, .12); grapes(300, 560, .9 * Math.min(1.05, pop(t, S.grapes + .05, .45)), CIN, -.04, 1); tag('Cinsault', 300, 740, pop(t, S.grapes + .1, .45), true, 32);
  grapes(780, 560, .9 * Math.min(1.05, pop(t, T.cab - .35, .45)), CAB, .04, 2); tag('Cabernet Sauvignon', 780, 740, pop(t, T.cab - .25, .45), true, 30);
  tag('uve bianche del posto', 540, 880, pop(t, T.bia - .2, .45), false, 34);
  grapes(300, 1090, .9 * Math.min(1.05, pop(t, T.obe - .35, .45)), OBE, -.04, 3); tag('Obeidi', 300, 1270, pop(t, T.obe - .25, .45), true, 32);
  grapes(780, 1090, .9 * Math.min(1.05, pop(t, T.mer - .35, .45)), MER, .04, 4); tag('Merwah', 780, 1270, pop(t, T.mer - .25, .45), true, 32); }
function shPay(t) { twoRidges(t, true); for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 70) * W, 120 + rnd(i + 90) * 420, 2.5, 0, 7); c.fill(); }
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(820, 1250, .8, RED[0], RED[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.size - .05, shSize, 0, 0], [S.climate - .05, shClimate, 0, 1], [S.phoen - .05, shPhoen, 0, 0], [S.bacchus - .05, shBacchus, 0, 0], [S.jesuits - .05, shJesuits, 0, 1],
  [S.grapes - .05, shGrapes, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
