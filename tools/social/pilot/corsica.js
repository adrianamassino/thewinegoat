/* Reel "Corsica: the island's wine" (Dec 2026) — uses kit.js, uses art.js. Corsica: vines from the 6th century BC; about 6,000 ha (CIV Corse
   5,798 ha; FranceAgriMer 6,123 ha in 2024; Visit Corsica 6,200 ha) and nine appellations; the first, in 1968, was Patrimonio, on the north
   coast around the Gulf of Saint-Florent; rosé is about 70% of the wine; typical grapes Niellucciu and Sciaccarellu (reds), Vermentinu (whites);
   granite in the west, schist in the east; 2,470 to 2,885 hours of sun a year (winewithseth: Corsica; Visit Corsica: wines; Dec 2026). Maps from
   Natural Earth (public domain); the line between granite and schist is drawn by hand (approximate); no emblems, no flags, no coats of arms,
   no producer names. */
'use strict';
kitScenes(['hook', 'size', 'patrimonio', 'rose', 'grapes', 'soils', 'sun', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-wine-barrel-among-grapevines.webp'], ['map', 'tools/social/pilot/corsicamap.js']]);
let CR = null; KIT.after = () => { CR = mapP(window.CORSICAMAP); };
const T = {
  cor: wordT(LI('hook'), 'corsica', .1), vit: wordT(LI('hook'), 'viti', .35), ses: wordT(LI('hook'), 'sesto', .7), cri: wordT(LI('hook'), 'cristo', .97),
  ha: wordT(LI('size'), '6000', .5), nov: wordT(LI('size'), 'nove', .8),
  pri: wordT(LI('patrimonio'), 'prima', .08), y68: wordT(LI('patrimonio'), '1968', .3), pat: wordT(LI('patrimonio'), 'patrimonio', .55), nor: wordT(LI('patrimonio'), 'nord', .8),
  ros: wordT(LI('rose'), 'rosato', .65), p70: wordT(LI('rose'), '70', .95),
  nie: wordT(LI('grapes'), 'niellucciu', .3), sci: wordT(LI('grapes'), 'sciaccarellu', .45), red: wordT(LI('grapes'), 'rossi', .6), ver: wordT(LI('grapes'), 'vermentinu', .75), bia: wordT(LI('grapes'), 'bianchi', .95),
  ove: wordT(LI('soils'), 'ovest', .1), gra: wordT(LI('soils'), 'granito', .4), est: wordT(LI('soils'), 'est', .6), sch: wordT(LI('soils'), 'scisto', .9),
  h25: wordT(LI('sun'), '2500', .5), h29: wordT(LI('sun'), '2900', .7), sol: wordT(LI('sun'), 'sole', .95),
  p2: wordT(LI('pay'), 'e', .45),
};
const NIE = ['#7a1a3a', '#3a0618'], SCI = ['#b04a5a', '#5a1020'], VMT = ['#e0e6a0', '#a0a848'], ROSE = ['#f4a8ae', '#d0607a'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function bigCard(x, y, w, h, k) { if (k <= 0) return; c.save(); c.fillStyle = `rgba(246,236,212,${.93 * Math.min(1, k)})`; c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 20; rr(x - w / 2, y - h / 2, w, h, 40); c.fill(); c.restore(); }
function bigNum(s, x, y, size, k, col = K.wine) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); fitTxt(s, 0, 0, size, 860, { serif: true, w: 800, col }); c.restore(); }
function islandPath(M) { const P = new Path2D(); ['FRA/Haute-Corse', 'FRA/Corse-du-Sud'].forEach((k) => { if (M.P[k]) P.addPath(M.P[k]); }); return P; }
function rocks(M, s, cx, cy, kg, ks, t) {   // inside the island: granite to the west (speckled pink-grey), schist to the east (grey-green, in layers)
  const [x0, y0] = mapAt(M, 'g0', s, cx, cy), [x1, y1] = mapAt(M, 'g1', s, cx, cy), dx = x1 - x0, dy = y1 - y0, top = [x0 - dx * 3, y0 - dy * 3], bot = [x1 + dx * 3, y1 + dy * 3];
  c.save(); cam(cx, cy, s); c.clip(islandPath(M)); c.translate(cx, cy); c.scale(1 / s, 1 / s); c.translate(-540, -880);
  if (kg > 0) { c.save(); c.beginPath(); c.moveTo(top[0], top[1]); c.lineTo(bot[0], bot[1]); c.lineTo(-400, bot[1]); c.lineTo(-400, top[1]); c.closePath(); c.clip(); c.globalAlpha = Math.min(1, kg);
    c.fillStyle = '#d8bfb8'; c.fillRect(-400, -400, 1900, 2800); for (let i = 0; i < 900; i++) { const x = rnd(i * 3 + 1) * 1100 - 10, y = 300 + rnd(i * 3 + 2) * 1500; c.fillStyle = i % 3 === 0 ? '#3a3236' : (i % 3 === 1 ? '#f8f2ee' : '#b88a8a'); c.beginPath(); c.arc(x, y, 3 + rnd(i) * 4, 0, 7); c.fill(); } c.restore(); }
  if (ks > 0) { c.save(); c.beginPath(); c.moveTo(top[0], top[1]); c.lineTo(bot[0], bot[1]); c.lineTo(1500, bot[1]); c.lineTo(1500, top[1]); c.closePath(); c.clip(); c.globalAlpha = Math.min(1, ks);
    c.fillStyle = '#9fae9e'; c.fillRect(-400, -400, 1900, 2800); c.strokeStyle = '#6a7a6c'; c.lineWidth = 5; for (let i = 0; i < 70; i++) { const y = 200 + i * 24; c.beginPath(); for (let x = -20; x <= 1100; x += 30) c.lineTo(x, y + 10 * Math.sin(x / 50 + i) + x * .25); c.stroke(); } c.restore(); }
  c.restore(); }
function sunRays(x, y, r, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = '#f0b43c'; c.lineCap = 'round'; c.lineWidth = 16;
  for (let i = 0; i < 16; i++) { const an = i / 16 * 6.283 + t * .2, l = r * (1.25 + .12 * Math.sin(t * 3 + i)); c.beginPath(); c.moveTo(Math.cos(an) * r * 1.08, Math.sin(an) * r * 1.08); c.lineTo(Math.cos(an) * l, Math.sin(an) * l); c.stroke(); }
  const g = c.createRadialGradient(-r * .3, -r * .3, r * .1, 0, 0, r); g.addColorStop(0, '#fff3b0'); g.addColorStop(1, '#f2a92a'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.restore(); }
function miniBottle(x, y, s, k, col) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 10; c.shadowOffsetY = 4; c.fillStyle = col;
  c.beginPath(); c.moveTo(-26, 80); c.lineTo(-26, -10); c.quadraticCurveTo(-26, -40, -9, -50); c.lineTo(-9, -90); c.lineTo(9, -90); c.lineTo(9, -50); c.quadraticCurveTo(26, -40, 26, -10); c.lineTo(26, 80); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = K.foam; c.fillRect(-20, 0, 40, 40); c.fillStyle = '#c9a43c'; c.fillRect(-9, -96, 18, 14); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!CR) return; const M = CR.med, [kx, ky] = M.pt.corse, [cx, cy, s] = camEase([[0, kx + 40, ky - 20, 2.0], [T.cor + .1, kx + 10, ky + 20, 4.6]], t), kc = io(seg(t, T.cor - .3, T.cor + .4));
  drawMap(M, s, cx, cy, [['land', K.land2, '#8a6a3a', 2.5], ['FRA', '#ecd6a4', '#6a4518', 3], ['ITA', K.land2, '#8a6a3a', 3], ['FRA/Haute-Corse', `rgba(140,42,79,${.2 + .6 * kc})`, null, 0], ['FRA/Corse-du-Sud', `rgba(140,42,79,${.2 + .6 * kc})`, null, 0]]);
  let [x, y] = mapAt(M, 'corse', s, cx, cy); tag('Corsica', Math.min(x + 260, 860), y - 60, pop(t, T.cor - .2, .45), true, 46);
  for (let i = 0; i < 3; i++) vineLeaf(x - 40 + i * 40, y + 40 - i * 60, .3 * Math.min(1.05, pop(t, T.vit - .3 + i * .1, .45)), 0, i - 1);
  calendarPage(830, 1260, .42, pop(t, T.ses - .35, .45), 'VI sec.', 'a.C.'); vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); }
function shSize(t) { bgPaper(t, .12); const kc = pop(t, S.size - .02, .4); if (kc > 0) { c.save(); c.translate(540, 500); const z = Math.min(kc, 1.05); c.scale(z, z); c.fillStyle = K.wine; c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 20; rr(-410, -120, 820, 240, 40); c.fill(); c.restore(); }
  bigNum('≈ 6.000 ettari', 540, 500, 104, pop(t, Math.min(T.ha - .35, S.size + .08), .45), '#f6ecd4');
  const cols = ['#7a1a3a', '#f0a0a8', '#e0d890', '#7a1a3a', '#f0a0a8', '#e0d890', '#7a1a3a', '#f0a0a8', '#e0d890'];
  for (let i = 0; i < 9; i++) { const r = i < 5 ? 0 : 1, q = i < 5 ? i : i - 5, x = r ? 300 + q * 160 : 220 + q * 160, y = r ? 1170 : 920; miniBottle(x, y, 1.2, pop(t, T.nov - .4 + i * .07, .35), ['#2f3a24', '#3a2a30', '#2a3a3a'][i % 3]); }
  tag('9 denominazioni', 540, 1400, pop(t, T.nov - .2, .45), true, 38); }
function shPatrimonio(t) { sea(false); if (!CR) return; const M = CR.co, [ix, iy] = M.pt.isl, s = 1.6, cx = ix + 40, cy = iy - 30;
  drawMap(M, s, cx, cy, [['ITA', K.land2, '#8a6a3a', 3], ['FRA/Haute-Corse', '#ecd6a4', '#6a4518', 3], ['FRA/Corse-du-Sud', '#ecd6a4', '#6a4518', 3]]);
  let [x, y] = mapAt(M, 'patrimonio', s, cx, cy); disc(x, y, 22 * pop(t, S.patrimonio + .03, .45), { bg: K.wine, ring: K.goldL }); tag('Patrimonio', Math.min(x + 150, 900), y + 10, pop(t, T.pat - .25, .45), true, 40);
  tag('la prima', Math.min(x + 150, 900), y - 90, pop(t, T.pri - .1, .45), false, 32); tag('costa nord', Math.max(200, x - 210), y - 120, pop(t, T.nor - .2, .45), false, 32);
  calendarPage(840, 1150, .42, pop(t, T.y68 - .35, .45), '1968', ''); vignette(); }
function shRose(t) { bgPaper(t, .12); const kd = pop(t, S.rose + .03, .45); if (kd > 0) disc(330, 860, 260 * Math.min(kd, 1.05), { bg: '#f8dade', ring: '#d0607a' });
  glass(330, 930, 1.15, ROSE[0], ROSE[1], .5, t); tag('rosato', 330, 1200, pop(t, T.ros - .2, .45), true, 42); tag('il vino più prodotto', 540, 420, pop(t, S.rose + .2, .45), false, 34);
  const kr = io(seg(t, T.p70 - .5, T.p70 + .4)); if (pop(t, T.p70 - .6, .45) > 0) { c.save(); c.lineWidth = 46; c.strokeStyle = '#e8dcc0'; c.beginPath(); c.arc(800, 860, 150, 0, 7); c.stroke(); c.strokeStyle = '#d0607a'; c.beginPath(); c.arc(800, 860, 150, -Math.PI / 2, -Math.PI / 2 + .7 * kr * Math.PI * 2); c.stroke(); c.restore(); }
  bigNum('≈ 70%', 800, 860, 64, pop(t, T.p70 - .35, .45)); }
function shGrapes(t) { bgPaper(t, .12); const kd = pop(t, S.grapes + .03, .45); if (kd > 0) disc(380, 800, 330 * Math.min(kd, 1.05), { bg: '#f1dde0', ring: '#7a1a3a' });
  tag('rossi', 380, 430, pop(t, T.red - .3, .45), true, 32); grapes(250, 800, .8 * Math.min(1.05, pop(t, S.grapes + .1, .45)), NIE, -.04, 2); tag('Niellucciu', 250, 1050, pop(t, T.nie - .2, .45), false, 32);
  grapes(520, 800, .8 * Math.min(1.05, pop(t, T.sci - .45, .45)), SCI, .04, 3); tag('Sciaccarellu', 520, 1050, pop(t, T.sci - .25, .45), false, 32);
  tag('bianchi', 850, 430, pop(t, T.bia - .4, .45), true, 32); grapes(850, 800, .8 * Math.min(1.05, pop(t, T.ver - .45, .45)), VMT, .05, 4); tag('Vermentinu', 850, 1050, pop(t, T.ver - .25, .45), false, 32); }
function shSoils(t) { sea(false); if (!CR) return; const M = CR.co, [ix, iy] = M.pt.isl, s = 1.6, cx = ix + 40, cy = iy - 30;
  drawMap(M, s, cx, cy, [['ITA', K.land2, '#8a6a3a', 3], ['FRA/Haute-Corse', '#ecd6a4', null, 0], ['FRA/Corse-du-Sud', '#ecd6a4', null, 0]]);
  rocks(M, s, cx, cy, io(seg(t, Math.min(T.gra - .6, S.soils + .02), T.gra + .3)), io(seg(t, T.sch - .5, T.sch + .3)), t); drawMap(M, s, cx, cy, [['FRA/Haute-Corse', null, '#6a4518', 3], ['FRA/Corse-du-Sud', null, '#6a4518', 3]]);
  let [x, y] = mapAt(M, 'west', s, cx, cy); tag('granito', x - 120, y + 60, pop(t, T.gra - .2, .45), true, 40); tag('ovest', 120, 700, pop(t, T.ove - .2, .45), false, 32);
  [x, y] = mapAt(M, 'east', s, cx, cy); tag('scisto', Math.min(x + 140, 940), y - 40, pop(t, T.sch - .2, .45), true, 40); tag('est', 960, 1000, pop(t, T.est - .2, .45), false, 32); vignette(); }
function shSun(t) { bgPaper(t, .2); sunRays(540, 760, 190, pop(t, S.sun + .03, .5), t); bigCard(540, 1220, 820, 200, pop(t, T.h25 - .5, .45)); bigNum(t < T.h29 - .3 ? '2.500' : '2.500 – 2.900', 540, 1220, 96, pop(t, T.h25 - .35, .45));
  tag('ore di sole l’anno', 540, 1400, pop(t, T.sol - .3, .45), true, 36); tag('ogni anno', 540, 420, pop(t, S.sun + .25, .45), false, 32); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, 1100); g.addColorStop(0, '#0d1322'); g.addColorStop(1, '#22304a'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.save(); c.globalAlpha = .9; moon(820, 300, 46); c.restore();
  for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 70) * W, 100 + rnd(i + 90) * 420, 2.5, 0, 7); c.fill(); }
  if (CR) { const M = CR.co, [ix, iy] = M.pt.isl; drawMap(M, .9, ix, iy - 60, [['FRA/Haute-Corse', '#141c1a', '#2a3a3a', 2], ['FRA/Corse-du-Sud', '#141c1a', '#2a3a3a', 2]]); }
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(780, 1260, .85, ROSE[0], ROSE[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.size - .05, shSize, 0, 1], [S.patrimonio - .05, shPatrimonio, 0, 0], [S.rose - .05, shRose, 0, 1], [S.grapes - .05, shGrapes, 0, 1], [S.soils - .05, shSoils, 0, 0],
  [S.sun - .05, shSun, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
