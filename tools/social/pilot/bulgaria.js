/* Reel "Bulgaria: Mavrud and the grapes of Melnik" (Dec 2026) — uses kit.js, uses art.js. Bulgaria has made wine for thousands of years
   (evidence from at least 4000 BCE; the Thracians held wine sacred); two PGI zones, the Danubian Plain in the north and the Thracian Lowlands in
   the south (south of the Balkan Mountains); Mavrud, grown mostly around Asenovgrad; Shiroka Melnishka Loza at Melnik, Bulgaria's smallest town;
   Melnik 55, created from it in 1963; Rubin, a 1944 cross of Syrah and Nebbiolo (winewithseth: Bulgaria's indigenous varieties; Dec 2026). Maps
   from Natural Earth (public domain); the mountain line is drawn as symbols and the two zones only as the halves north and south of it
   (approximate); no emblems, no flags, no coats of arms, no producer names. */
'use strict';
kitScenes(['hook', 'zones', 'mavrud', 'melnik', 'm55', 'rubin', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-cutting-grapes-with-secateurs.webp'], ['map', 'tools/social/pilot/bulgariamap.js']]);
let BU = null; KIT.after = () => { BU = mapP(window.BULGARIAMAP); };
const T = {
  bul: wordT(LI('hook'), 'bulgaria', .08), mig: wordT(LI('hook'), 'migliaia', .4), ant: wordT(LI('hook'), 'nellantichità', .7), sac: wordT(LI('hook'), 'sacro', .97),
  due: wordT(LI('zones'), 'due', .35), dan: wordT(LI('zones'), 'danubio', .55), nor: wordT(LI('zones'), 'nord', .62), bal: wordT(LI('zones'), 'balcani', .97),
  mav: wordT(LI('mavrud'), 'mavrud', .4), ase: wordT(LI('mavrud'), 'asenovgrad', .95),
  mel: wordT(LI('melnik'), 'melnik', .2), pic: wordT(LI('melnik'), 'piccola', .45), shi: wordT(LI('melnik'), 'shiroka', .8),
  y63: wordT(LI('m55'), '1963', .5), m55: wordT(LI('m55'), '55', .95),
  rub: wordT(LI('rubin'), 'rubin', .1), y44: wordT(LI('rubin'), '1944', .6), syr: wordT(LI('rubin'), 'syrah', .8), neb: wordT(LI('rubin'), 'nebbiolo', .95),
  p2: wordT(LI('pay'), 'nuove', .4),
};
const MAV = ['#3a1028', '#14040e'], SML = ['#5a1a3a', '#24061a'], M55 = ['#6a1a40', '#2a0618'], SYH = ['#2a1438', '#0e0414'], NEB = ['#8a2a3a', '#3a0a14'], RUB = ['#7a0a2a', '#300410'], RED = ['#8e1c34', '#3c0616'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function riverMap(M, s, cx, cy, names, w) { c.save(); cam(cx, cy, s); names.forEach((n) => { const p = M.riv[n]; if (p && p.length > 1) riverLine(p, 1, s, w); }); c.restore(); }
function peakB(x, y, h, k) { if (k <= 0) return; const z = Math.min(k, 1.05); c.save(); c.translate(x, y); c.scale(z, z); c.fillStyle = '#7d6a5a'; c.beginPath(); c.moveTo(-h * .75, 0); c.lineTo(0, -h); c.lineTo(h * .75, 0); c.closePath(); c.fill();
  c.fillStyle = '#fbfaf6'; c.beginPath(); c.moveTo(-h * .24, -h * .68); c.lineTo(0, -h); c.lineTo(h * .24, -h * .68); c.lineTo(0, -h * .62); c.closePath(); c.fill(); c.restore(); }
function amphoraG(x, y, s, k, glow) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); if (glow > 0) { const g = c.createRadialGradient(0, 0, 20, 0, 0, 330); g.addColorStop(0, `rgba(255,220,120,${.75 * glow})`); g.addColorStop(1, 'rgba(255,220,120,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 330, 0, 7); c.fill(); }
  c.fillStyle = '#b86a3e'; c.beginPath(); c.moveTo(-30, -220); c.lineTo(30, -220); c.lineTo(34, -170); c.bezierCurveTo(130, -120, 120, 60, 20, 170); c.lineTo(0, 230); c.lineTo(-20, 170); c.bezierCurveTo(-120, 60, -130, -120, -34, -170); c.closePath(); c.fill();
  c.strokeStyle = '#8a4a2a'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(-34, -200); c.quadraticCurveTo(-90, -190, -70, -130); c.moveTo(34, -200); c.quadraticCurveTo(90, -190, 70, -130); c.stroke(); c.restore(); }
function smallTown(x, y, s, k) {   // a tiny town of white houses with red roofs, on a slope
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#c8b48a'; c.beginPath(); c.moveTo(-260, 120); c.quadraticCurveTo(0, -60, 260, 120); c.closePath(); c.fill();
  [[-150, 70], [-70, 30], [10, 10], [90, 30], [170, 70]].forEach(([a, b]) => { c.fillStyle = '#f6f0e2'; c.fillRect(a - 34, b - 40, 68, 40); c.fillStyle = '#a8503a'; c.beginPath(); c.moveTo(a - 42, b - 40); c.lineTo(a, b - 74); c.lineTo(a + 42, b - 40); c.closePath(); c.fill(); c.fillStyle = '#5a3a28'; c.fillRect(a - 8, b - 22, 16, 22); }); c.restore(); }
function cross3(t, a, b, child, la, lb, lc, ta, tb, tc, yr, tyr) {   // two grapes on top, an arrow to the new grape below, and the year
  grapes(260, 640, .62 * Math.min(1.05, pop(t, ta - .35, .45)), a, -.05, 2); tag(la, 260, 830, pop(t, ta - .2, .45), false, 30); grapes(820, 640, .62 * Math.min(1.05, pop(t, tb - .35, .45)), b, .05, 3); tag(lb, 820, 830, pop(t, tb - .2, .45), false, 30);
  arrowLine(330, 880, 480, 1000, io(seg(t, Math.max(ta, tb) - .1, Math.max(ta, tb) + .4)), K.gold, 10); arrowLine(750, 880, 600, 1000, io(seg(t, Math.max(ta, tb) - .1, Math.max(ta, tb) + .4)), K.gold, 10);
  const kc = pop(t, tc - .45, .45); if (kc > 0) disc(540, 1150, 170 * Math.min(1.05, kc), { bg: '#ecd3d6', ring: '#7a1a34' }); grapes(540, 1150, .7 * Math.min(1.05, kc), child, 0, 5); tag(lc, 540, 1360, pop(t, tc - .25, .45), true, 40);
  calendarPage(540, 420, .4, pop(t, tyr - .35, .45), yr, ''); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!BU) return; const M = BU.bg, [bx, by] = M.pt.bgc, [cx, cy, s] = camEase([[0, bx, by + 40, 1.6], [T.bul + .2, bx, by + 60, 2.1]], t);
  drawMap(M, s, cx, cy, [['land', K.land2, '#8a6a3a', 2.5], ['BGR', '#e9c06c', '#6a4518', 4]]); riverMap(M, s, cx, cy, ['Danube', 'Donau'], 6); let [x, y] = mapAt(M, 'bgc', s, cx, cy); tag('Bulgaria', Math.max(200, Math.min(x, 860)), Math.max(640, Math.min(y - 30, 1300)), pop(t, T.bul - .15, .45), true, 48);
  amphoraG(820, 1270, .7, pop(t, T.mig - .4, .45), io(seg(t, T.sac - .5, T.sac + .3))); tag('da migliaia di anni', 360, 1300, pop(t, T.mig - .2, .45), false, 30); tag('sacro', 820, 1500, pop(t, T.sac - .25, .45), true, 34);
  vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); }
function shZones(t) { sea(false); if (!BU) return; const M = BU.bg, [bx, by] = M.pt.bgc, s = 2.3, cx = bx, cy = by + 20; drawMap(M, s, cx, cy, [['land', K.land2, '#8a6a3a', 2.5], ['BGR', '#ecd6a4', '#6a4518', 4]]);
  const line = ['b0', 'b1', 'b2', 'b3', 'b4', 'b5', 'b6'].map((n) => M.pt[n]), kn = io(seg(t, T.dan - .4, T.dan + .3)), ks = io(seg(t, T.bal - .6, T.bal + .2));
  c.save(); cam(cx, cy, s); c.clip(M.P.BGR); const [a0, a1] = [line[0], line[line.length - 1]];
  if (kn > 0) { c.fillStyle = `rgba(95,143,176,${.45 * kn})`; c.beginPath(); c.moveTo(a0[0] - 400, a0[1]); line.forEach(([x, y]) => c.lineTo(x, y)); c.lineTo(a1[0] + 400, a1[1]); c.lineTo(a1[0] + 400, a1[1] - 900); c.lineTo(a0[0] - 400, a0[1] - 900); c.closePath(); c.fill(); }
  if (ks > 0) { c.fillStyle = `rgba(200,140,60,${.45 * ks})`; c.beginPath(); c.moveTo(a0[0] - 400, a0[1]); line.forEach(([x, y]) => c.lineTo(x, y)); c.lineTo(a1[0] + 400, a1[1]); c.lineTo(a1[0] + 400, a1[1] + 900); c.lineTo(a0[0] - 400, a0[1] + 900); c.closePath(); c.fill(); } c.restore();
  riverMap(M, s, cx, cy, ['Danube', 'Donau'], 7); line.forEach((p, i) => { const [x, y] = atMap(p[0], p[1], s, cx, cy); peakB(x, y + 20, 64, pop(t, T.bal - .9 + i * .06, .4)); });
  let [x, y] = mapAt(M, 'north', s, cx, cy); tag('pianura del Danubio', Math.max(240, Math.min(x, 840)), y - 30, pop(t, T.dan - .2, .45), true, 32); [x, y] = mapAt(M, 'south', s, cx, cy); tag('a sud dei Balcani', Math.max(240, Math.min(x, 840)), y + 40, pop(t, T.bal - .3, .45), true, 32);
  tag('2 zone', 540, 420, pop(t, Math.min(T.due - .2, S.zones + .1), .45), false, 36); vignette(); }
function shMavrud(t) { bgPaper(t, .12); const kd = pop(t, S.mavrud + .03, .45); if (kd > 0) disc(400, 820, 280 * Math.min(kd, 1.05), { bg: '#e8d0dc', ring: '#3a1028' }); grapes(400, 820, 1.15 * Math.min(1.05, pop(t, S.mavrud + .1, .45)), MAV, -.04, 3);
  tag('Mavrud', 400, 1150, pop(t, T.mav - .25, .45), true, 46); tag('uva rossa tipica', 540, 420, pop(t, S.mavrud + .2, .45), false, 34); pin(820, 1000, pop(t, T.ase - .5, .45)); tag('Asenovgrad', 820, 1080, pop(t, T.ase - .3, .45), false, 32); }
function shMelnik(t) { bgPaper(t, .12); const kd = pop(t, S.melnik + .03, .45); if (kd > 0) disc(540, 600, 230 * Math.min(kd, 1.05), { bg: '#eee2c8', ring: K.gold }); smallTown(540, 620, 1.1, pop(t, S.melnik + .08, .45));
  tag('Melnik', 540, 410, pop(t, T.mel - .2, .45), true, 42); tag('la città più piccola del Paese', 540, 880, pop(t, T.pic - .2, .45), false, 30);
  grapes(540, 1110, .8 * Math.min(1.05, pop(t, T.shi - .5, .45)), SML, .03, 4); tag('Shiroka Melnishka Loza', 540, 1330, pop(t, T.shi - .25, .45), true, 32); }
function shM55(t) { bgPaper(t, .12); const kd = pop(t, S.m55 + .03, .45); if (kd > 0) disc(540, 700, 230 * Math.min(kd, 1.05), { bg: '#e8d0dc', ring: '#5a1a3a' }); grapes(540, 700, .9 * Math.min(1.05, pop(t, S.m55 + .1, .45)), SML, -.03, 4);
  tag('da quest’uva', 540, 960, pop(t, S.m55 + .25, .45), false, 30); arrowLine(540, 1010, 540, 1110, io(seg(t, T.y63 - .3, T.y63 + .3)), K.gold, 10); grapes(540, 1250, .75 * Math.min(1.05, pop(t, T.m55 - .5, .45)), M55, .03, 6);
  tag('Melnik 55', 540, 1440, pop(t, T.m55 - .3, .45), true, 40); calendarPage(860, 520, .38, pop(t, T.y63 - .35, .45), '1963', ''); }
function shRubin(t) { bgPaper(t, .12); cross3(t, SYH, NEB, RUB, 'Syrah', 'Nebbiolo', 'Rubin', T.syr, T.neb, S.rubin + .1, '1944', T.y44); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, '#0d1322'); g.addColorStop(1, '#22304a'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.save(); c.globalAlpha = .9; moon(820, 300, 46); c.restore();
  for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 70) * W, 100 + rnd(i + 90) * 420, 2.5, 0, 7); c.fill(); }
  c.fillStyle = '#16141c'; c.beginPath(); c.moveTo(-20, 1050); [[120, 820], [300, 900], [480, 760], [660, 880], [840, 780], [1100, 900]].forEach(([x, y]) => c.lineTo(x, y)); c.lineTo(1100, 1050); c.closePath(); c.fill(); c.fillStyle = '#0c120c'; c.fillRect(0, 1040, W, H - 1040);
  c.save(); c.strokeStyle = '#08100a'; c.lineCap = 'round'; for (let i = 0; i < 9; i++) { const y = 1080 + i * 46, w = 8 + i; c.lineWidth = w; c.setLineDash([w * .7, w * 1.6]); c.beginPath(); c.moveTo(-20, y); c.lineTo(W + 20, y); c.stroke(); } c.setLineDash([]); c.restore();
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(760, 1260, .85, RED[0], RED[1], .55, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.zones - .05, shZones, 0, 0], [S.mavrud - .05, shMavrud, 0, 1], [S.melnik - .05, shMelnik, 0, 1], [S.m55 - .05, shM55, 0, 1], [S.rubin - .05, shRubin, 0, 1],
  [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
