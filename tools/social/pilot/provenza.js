/* Reel "Provence: the home of rosé" (Dec 2026) — uses kit.js, uses art.js. Provence: rosé is about 90% of its wine (winewithseth: ~91%);
   vines arrived with the Phocaean Greeks who founded Massalia (Marseille) around 600 BC; the largest appellation, Côtes de Provence, covers over
   20,000 ha; the mistral, a strong north wind, dries the air and protects the vines from disease; the pale colour comes from pressing red grapes
   right after harvest with very little skin contact; grapes Grenache, Cinsault, Syrah, Mourvèdre and the local Tibouren (winewithseth: Provence
   rosé; Wikipedia: Provence wine; Dec 2026). Maps from Natural Earth (public domain); the label of the appellation is placed approximately;
   everything else is drawn (no emblems, no flags, no coats of arms, no producer names). */
'use strict';
kitScenes(['hook', 'greeks', 'size', 'mistral', 'press', 'grapes', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-sunglasses-in-vine-covered-barrel.webp'], ['map', 'tools/social/pilot/provenzamap.js']]);
let PV = null; KIT.after = () => { PV = mapP(window.PROVENZAMAP); };
const T = {
  pro: wordT(LI('hook'), 'provenza', .1), pat: wordT(LI('hook'), 'patria', .3), ros: wordT(LI('hook'), 'rosato', .45), p90: wordT(LI('hook'), '90', .8),
  pri: wordT(LI('greeks'), 'prime', .1), gre: wordT(LI('greeks'), 'greci', .4), a600: wordT(LI('greeks'), '600', .6), mar: wordT(LI('greeks'), 'marsiglia', .97),
  den: wordT(LI('size'), 'grande', .25), cdp: wordT(LI('size'), 'côtes', .45), ha: wordT(LI('size'), '20000', .85),
  mis: wordT(LI('mistral'), 'mistral', .1), nor: wordT(LI('mistral'), 'nord', .35), asc: wordT(LI('mistral'), 'asciuga', .5), prt: wordT(LI('mistral'), 'protegge', .75), mal: wordT(LI('mistral'), 'malattie', .95),
  col: wordT(LI('press'), 'colore', .05), chi: wordT(LI('press'), 'chiarissimo', .2), pre: wordT(LI('press'), 'pressano', .45), sub: wordT(LI('press'), 'subito', .55), buc: wordT(LI('press'), 'bucce', .97),
  gr: wordT(LI('grapes'), 'grenache', .3), cin: wordT(LI('grapes'), 'cinsault', .45), syr: wordT(LI('grapes'), 'syrah', .6), mou: wordT(LI('grapes'), 'mourvèdre', .75), tib: wordT(LI('grapes'), 'tibouren', .97),
  p2: wordT(LI('pay'), 'rosato', .4),
};
const ROSE = ['#f4a8ae', '#d0607a'], GRE = ['#6a1a3a', '#2a0618'], CIN = ['#8a2a4a', '#3a0a1e'], SYH = ['#2a1438', '#0e0414'], MOU = ['#1e1028', '#08020c'], TIB = ['#7a2240', '#300818'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function bigCard(x, y, w, h, k, fill) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = fill || 'rgba(246,236,212,.94)'; c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 20; rr(-w / 2, -h / 2, w, h, 36); c.fill(); c.restore(); }
function bigNum(s, x, y, size, k, col = K.wine) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); fitTxt(s, 0, 0, size, 860, { serif: true, w: 800, col }); c.restore(); }
function provLand(t, dark) {   // Provence: dry hills, rows of vines, a few cypresses, the sea far away
  const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, dark ? '#0d1322' : '#cfe4f2'); g.addColorStop(1, dark ? '#22304a' : '#f6ecd6'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = dark ? '#1a2638' : '#9cc4dc'; c.fillRect(0, 760, W, 80); [[860, 90, dark ? '#16140f' : '#c8b88a', 1], [1000, 120, dark ? '#12100c' : '#b0a070', 3]].forEach(([y, amp, col, ph]) => { c.fillStyle = col; c.beginPath(); c.moveTo(-20, H); for (let x = -20; x <= W + 20; x += 20) c.lineTo(x, y - amp * (.5 + .5 * Math.sin(x / 200 + ph))); c.lineTo(W + 20, H); c.closePath(); c.fill(); });
  c.fillStyle = dark ? '#0e0c0a' : '#c8a878'; c.fillRect(0, 1100, W, H - 1100); c.save(); c.strokeStyle = dark ? '#0a120a' : '#5f8a34'; c.lineCap = 'round'; for (let i = 0; i < 9; i++) { const y = 1130 + i * 46, w = 8 + i; c.lineWidth = w; c.setLineDash([w * .7, w * 1.6]); c.beginPath(); c.moveTo(-20, y); c.lineTo(W + 20, y); c.stroke(); } c.setLineDash([]); c.restore();
  [[140, 1010, 150], [190, 1020, 120], [900, 980, 170]].forEach(([x, y, h]) => { c.fillStyle = dark ? '#0a120c' : '#3a5a30'; c.beginPath(); c.ellipse(x, y - h / 2, h * .12, h / 2, 0, 0, 7); c.fill(); }); }
function windLines(t, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.lineCap = 'round'; for (let i = 0; i < 7; i++) { const x0 = 120 + i * 140, y = ((t * 520 + i * 180) % 1200) + 180, l = 160;
  c.beginPath(); for (let s = 0; s <= 1; s += .1) { const yy = y + s * l, xx = x0 + 14 * Math.sin(s * 6 + t * 6 + i); s ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 14; c.stroke(); c.strokeStyle = '#4a7aa6'; c.lineWidth = 7; c.stroke(); } c.restore(); }
function shield(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 16; c.fillStyle = '#5f8a34'; c.beginPath(); c.moveTo(0, -110); c.quadraticCurveTo(70, -90, 100, -80);
  c.quadraticCurveTo(100, 40, 0, 110); c.quadraticCurveTo(-100, 40, -100, -80); c.quadraticCurveTo(-70, -90, 0, -110); c.closePath(); c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = K.foam; c.lineWidth = 14; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(-40, 0); c.lineTo(-8, 34); c.lineTo(48, -30); c.stroke(); c.restore(); }
function press(x, y, s, k, t, kj) {   // a basket press of wooden staves and iron hoops, red grapes inside, pale pink juice running out
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 16; c.shadowOffsetY = 6; c.fillStyle = '#6a4a2a'; c.fillRect(-170, 120, 340, 40); c.shadowColor = 'transparent';
  for (let i = 0; i < 9; i++) { c.fillStyle = i % 2 ? '#a8784a' : '#946a40'; c.fillRect(-140 + i * 31, -140, 26, 260); } c.fillStyle = '#4a4a4a'; c.fillRect(-146, -110, 292, 16); c.fillRect(-146, 70, 292, 16);
  c.fillStyle = '#3a1a2a'; for (let i = 0; i < 12; i++) { c.beginPath(); c.arc(-110 + (i % 6) * 44, -150 - Math.floor(i / 6) * 30, 22, 0, 7); c.fill(); } c.fillStyle = '#5a5a5a'; c.fillRect(-12, -330, 24, 160); c.fillRect(-150, -210, 300, 26);
  if (kj > 0) { c.fillStyle = '#f6c0c4'; c.fillRect(160, 136, 30, 20); c.beginPath(); c.moveTo(180, 156); c.quadraticCurveTo(200, 200 + 30 * Math.sin(t * 6), 190, 160 + 160 * Math.min(1, kj)); c.lineTo(178, 160 + 160 * Math.min(1, kj)); c.quadraticCurveTo(186, 200, 172, 156); c.fill(); } c.restore(); }
function colourStrip(x, y, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const cols = ['#fbe2e0', '#f6c0c4', '#ec9aa2', '#d86a7a', '#b83a52', '#8a1a34']; cols.forEach((cl, i) => { c.fillStyle = cl; rr(x - 300 + i * 100, y - 30, 96, 60, 14); c.fill(); });
  c.strokeStyle = K.wine; c.lineWidth = 6; rr(x - 304, y - 34, 104, 68, 16); c.stroke(); c.fillStyle = K.wine; c.beginPath(); c.moveTo(x - 252, y - 46); c.lineTo(x - 268, y - 70); c.lineTo(x - 236, y - 70); c.closePath(); c.fill(); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!PV) return; const M = PV.fr, [fx, fy] = M.pt.frc, [px, py] = M.pt.prov, [cx, cy, s] = camEase([[0, fx, fy + 20, 1.9], [T.pro + .2, px - 10, py - 20, 4.2]], t), kp = io(seg(t, T.pro - .2, T.pro + .5));
  drawMap(M, s, cx, cy, [['land', K.land2, '#8a6a3a', 2.5], ['FRA', '#ecd6a4', '#6a4518', 3], ...['Var', 'Bouches-du-Rhône', 'Vaucluse', 'Alpes-Maritimes', 'Alpes-de-Haute-Provence'].map((n) => ['FRA/' + n, `rgba(240,150,165,${.2 + .6 * kp})`, `rgba(176,64,96,${.3 + .6 * kp})`, 3])]);
  let [x, y] = mapAt(M, 'prov', s, cx, cy); tag('Provenza', Math.max(220, Math.min(x, 860)), Math.max(620, y - 160), pop(t, T.pro - .15, .45), true, 46);
  const kg = pop(t, T.ros - .4, .45); if (kg > 0) { disc(300, 1250, 190 * Math.min(kg, 1.05), { bg: '#f8dade', ring: '#d0607a' }); glass(300, 1300, .85, ROSE[0], ROSE[1], .5, t); } tag('patria del rosato', 300, 1500, pop(t, T.ros - .2, .45), true, 32);
  const kr = io(seg(t, T.p90 - .5, T.p90 + .4)); if (pop(t, T.p90 - .6, .45) > 0) { c.save(); c.lineWidth = 44; c.strokeStyle = '#e8dcc0'; c.beginPath(); c.arc(790, 1250, 140, 0, 7); c.stroke(); c.strokeStyle = '#d0607a'; c.beginPath(); c.arc(790, 1250, 140, -Math.PI / 2, -Math.PI / 2 + .9 * kr * Math.PI * 2); c.stroke(); c.restore(); }
  bigNum('≈ 90%', 790, 1250, 60, pop(t, T.p90 - .35, .45)); vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); }
function shGreeks(t) { sea(false); if (!PV) return; const M = PV.pv, [mx, my] = M.pt.mid, s = 1.5, cx = mx - 20, cy = my + 20;
  drawMap(M, s, cx, cy, [['ITA', K.land2, '#8a6a3a', 2], ['FRA', '#ecd6a4', '#6a4518', 3]]); let [x, y] = mapAt(M, 'marseille', s, cx, cy), [sx, sy] = mapAt(M, 'sea', s, cx, cy);
  const kb = io(seg(t, S.greeks, T.mar)); boat(lerp(sx + 120, x + 30, kb), lerp(sy + 40, y + 70, kb), 3, 0, true); vineLeaf(lerp(sx + 120, x + 30, kb) + 70, lerp(sy + 40, y + 70, kb) - 70, .22, 0, .3);
  tag('le prime viti', 540, 420, pop(t, S.greeks + .1, .45), false, 32); tag('con i Greci', Math.min(sx + 160, 880), sy + 200, pop(t, T.gre - .2, .45), true, 36);
  disc(x, y, 20 * pop(t, T.mar - .4, .45), { bg: K.wine, ring: K.goldL }); tag('Marsiglia', x - 60, y - 90, pop(t, T.mar - .3, .45), true, 38); calendarPage(860, 600, .42, pop(t, T.a600 - .35, .45), '600', 'a.C.'); vignette(); }
function shSize(t) { sea(false); if (!PV) return; const M = PV.pv, [mx, my] = M.pt.mid, s = 1.5, cx = mx - 20, cy = my + 20;
  drawMap(M, s, cx, cy, [['ITA', K.land2, '#8a6a3a', 2], ['FRA', '#ecd6a4', '#6a4518', 3], ...['Var', 'Bouches-du-Rhône', 'Vaucluse', 'Alpes-Maritimes', 'Alpes-de-Haute-Provence'].map((n) => ['FRA/' + n, null, 'rgba(106,69,24,.6)', 2])]);
  let [x, y] = mapAt(M, 'cdp', s, cx, cy); disc(x, y, 60 * pop(t, S.size + .03, .45), { bg: '#f0a0a8', ring: '#b04060' }); for (let i = 0; i < 3; i++) vineLeaf(x - 30 + i * 30, y - 6, .16 * Math.min(1, pop(t, S.size + .1, .45)), 0, i - 1);
  tag('Côtes de Provence', Math.min(x, 820), y - 110, pop(t, T.cdp - .25, .45), true, 38); tag('la denominazione più grande', 540, 420, pop(t, T.den - .3, .45), false, 32);
  bigCard(540, 1350, 640, 150, pop(t, T.ha - .45, .45), K.wine); c.save(); c.translate(540, 1350); const zh = Math.min(pop(t, T.ha - .35, .45), 1.05); if (zh > 0) { c.scale(zh, zh); fitTxt('> 20.000 ettari', 0, 0, 72, 580, { serif: true, w: 800, col: K.foam }); } c.restore(); vignette(); }
function shMistral(t) { provLand(t, false); const kw = io(seg(t, S.mistral - .05, T.mis + .5)); windLines(t, kw); tag('mistral', 540, 380, pop(t, Math.min(T.mis - .2, S.mistral + .05), .45), true, 44);
  arrowLine(900, 360, 900, 600, io(seg(t, T.nor - .4, T.nor + .3)), '#4a7aa6', 14); tag('da nord', 900, 300, pop(t, T.nor - .2, .45), false, 30);
  const ka = io(seg(t, T.asc - .3, T.asc + .8)); if (ka > 0 && ka < 1) for (let i = 0; i < 8; i++) { c.fillStyle = `rgba(90,150,200,${.8 * (1 - ka)})`; c.beginPath(); c.ellipse(220 + i * 90, 900 - ka * 200 - (i % 3) * 30, 10, 14, 0, 0, 7); c.fill(); }
  tag('asciuga l’aria', 300, 760, pop(t, T.asc - .2, .45), false, 32); shield(780, 1180, .9, pop(t, T.prt - .4, .45)); tag('protegge le vigne', 700, 1380, pop(t, T.prt - .2, .45), true, 32); }
function shPress(t) { bgPaper(t, .12); const kd = pop(t, S.press + .03, .45); if (kd > 0) { disc(540, 470, 150 * Math.min(kd, 1.05), { bg: '#f8dade', ring: '#d0607a' }); glass(540, 505, .7, ROSE[0], ROSE[1], .5, t); }
  tag('chiarissimo', 540, 660, pop(t, T.chi - .2, .45), true, 36); colourStrip(540, 790, pop(t, T.buc - .6, .45)); tag('pochissimo contatto con le bucce', 540, 880, pop(t, T.buc - .3, .45), false, 26);
  press(430, 1230, .8, pop(t, T.pre - .5, .45), t, io(seg(t, T.pre, T.sub + .5))); tag('subito dopo la vendemmia', 470, 1440, pop(t, T.sub - .2, .45), false, 28); }
function shGrapes(t) { bgPaper(t, .12); const kd = pop(t, S.grapes + .03, .45); if (kd > 0) disc(250, 700, 190 * Math.min(kd, 1.05), { bg: '#f8dade', ring: '#d0607a' });
  [[T.gr, 'Grenache', 250, 700, GRE], [T.cin, 'Cinsault', 540, 700, CIN], [T.syr, 'Syrah', 830, 700, SYH], [T.mou, 'Mourvèdre', 390, 1110, MOU], [T.tib, 'Tibouren', 690, 1110, TIB]].forEach(([tt, n, x, y, col], i) => {
    grapes(x, y, .62 * Math.min(1.05, pop(t, i ? tt - .35 : S.grapes + .1, .45)), col, (i % 2 ? .04 : -.04), i + 2); tag(n, x, y + 180, pop(t, tt - .25, .45), i === 4, 28); }); tag('la locale', 690, 1360, pop(t, T.tib - .3, .45), false, 26); }
function shPay(t) { provLand(t, true); c.save(); c.globalAlpha = .9; moon(820, 300, 46); c.restore(); for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 70) * W, 100 + rnd(i + 90) * 420, 2.5, 0, 7); c.fill(); }
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(760, 1260, .85, ROSE[0], ROSE[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.greeks - .05, shGreeks, 0, 0], [S.size - .05, shSize, 0, 0], [S.mistral - .05, shMistral, 0, 0], [S.press - .05, shPress, 0, 1], [S.grapes - .05, shGrapes, 0, 1],
  [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
