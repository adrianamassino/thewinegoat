/* Reel "Schioppettino: the red saved by a whisker" (Dec 2026) — uses kit.js, uses art.js. Schioppettino, Friuli, near the Slovenian
   border: the name recalls the "schioppo" (gunshot, little crack), perhaps for the crunchy berries or for a wine that once popped its
   corks; recorded at a wedding in 1282; after phylloxera French varieties replaced it and it nearly disappeared, fewer than 100 vines left
   in the 1960s; a 1978 European decree encouraged planting it again in the province of Udine; Prepotto sub-zone since 2008; a typical
   peppery note (Wine with Seth, Wikipedia and research notes, Dec 2026). Map from Natural Earth (public domain); everything else is drawn
   (no emblems, no weapons, no producer names). */
'use strict';
kitScenes(['hook', 'name', 'old', 'crisi', 'poche', 'rinascita', 'prepotto', 'pepe', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-daydreaming-on-wine-barrel.webp'], ['map', 'tools/social/pilot/schioppettinomap.js']]);
let SM = null; KIT.after = () => { SM = mapP(window.SCHIOPPETTINOMAP); };
const T = {
  fri: wordT(LI('hook'), 'friuli', .05), slo: wordT(LI('hook'), 'slovenia', .4), sch: wordT(LI('hook'), 'schioppettino', .95),
  sp: wordT(LI('name'), 'schioppo', .2), cro: wordT(LI('name'), 'croccanti', .55), tap: wordT(LI('name'), 'tappi', .95),
  y82: wordT(LI('old'), '1282', .3), mat: wordT(LI('old'), 'matrimonio', .9),
  fil: wordT(LI('crisi'), 'fillossera', .15), fra: wordT(LI('crisi'), 'francesi', .5), sco: wordT(LI('crisi'), 'scomparve', .95),
  ses: wordT(LI('poche'), 'sessanta', .3), cen: wordT(LI('poche'), 'cento', .8),
  y78: wordT(LI('rinascita'), '1978', .1), dec: wordT(LI('rinascita'), 'decreto', .25), udi: wordT(LI('rinascita'), 'udine', .95),
  pre: wordT(LI('prepotto'), 'prepotto', .15), sot: wordT(LI('prepotto'), 'sottozona', .6), y08: wordT(LI('prepotto'), '2008', .9),
  pep: wordT(LI('pepe'), 'pepe', .9),
  p2: wordT(LI('pay'), 'soffio', .9),
};
const SCH = ['#7a4a8a', '#2a0e30'], FRG = ['#d8e08a', '#94a240'];
/* ---------- drawings ---------- */
function burst(x, y, r, k, col) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(1.05, k); c.scale(z, z); c.fillStyle = col || '#f3d488'; c.beginPath();
  for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2, rr2 = i % 2 ? r * .62 : r; c.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2); } c.closePath(); c.fill(); c.restore(); }
function crackBerry(x, y, r, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(1.05, k); c.scale(z, z); const g = c.createRadialGradient(-r * .3, -r * .3, r * .1, 0, 0, r); g.addColorStop(0, SCH[0]); g.addColorStop(1, SCH[1]);
  c.fillStyle = g; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.strokeStyle = '#f6ecd4'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(-r * .2, -r * .7); c.lineTo(0, -r * .2); c.lineTo(-r * .15, r * .1); c.lineTo(r * .1, r * .6); c.stroke(); c.restore(); }
function corkBottle(x, y, s, k, t, u) {   // a bottle whose cork flies off (u 0..1)
  if (k <= 0) return; bottleB(x, y, s, k, { glass: '#2a0f1e', label: '#f2e6c8', capsule: '#2a0f1e' }); if (u <= 0) return; c.save(); const cy = y - 270 * s - u * 260, cx = x + u * 120;
  c.translate(cx, cy); c.rotate(u * 6); c.fillStyle = '#c8a064'; rr(-22, -34, 44, 68, 10); c.fill(); c.restore(); burst(x, y - 260 * s, 60 * s, Math.min(1, u * 3) * (1 - u), '#f3d488'); }
function parchment(x, y, s, k, big) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(1.05, k); c.scale(z, z); c.rotate(-.04); c.shadowColor = 'rgba(60,35,10,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 10;
  c.fillStyle = '#f2e2b8'; c.beginPath(); c.moveTo(-220, -280); c.lineTo(220, -280); c.quadraticCurveTo(200, 0, 220, 280); c.lineTo(-220, 280); c.quadraticCurveTo(-200, 0, -220, -280); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = 'rgba(90,60,30,.45)'; c.lineWidth = 5; for (let i = 0; i < 9; i++) { const yy = -150 + i * 44; c.beginPath(); c.moveTo(-160, yy); c.lineTo(160 - (i % 3) * 40, yy); c.stroke(); }
  txt(big, 0, -210, 70, { serif: true, w: 800, col: K.wine }); c.restore(); }
function rings(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(80,50,5,.35)'; c.shadowBlur = 14;
  [[-36, '#d9a52e'], [36, '#f0c850']].forEach(([dx, col]) => { c.strokeStyle = col; c.lineWidth = 18; c.beginPath(); c.arc(dx, 0, 62, 0, 7); c.stroke(); }); c.restore(); }
function vineIcon(x, y, s, k, cols, fade) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k) * (fade ?? 1); c.translate(x, y); c.scale(s, s); c.strokeStyle = '#6a4a2c'; c.lineWidth = 12; c.lineCap = 'round';
  c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(10, -80, 0, -170); c.stroke(); vineLeaf(-40, -190, .34, 0, -.5); vineLeaf(40, -195, .34, 0, .5); vineLeaf(0, -230, .34, 0, 0); grapes(10, -110, .3, cols, .05, 2); c.restore(); }
function paperDoc(x, y, s, k) {   // an official paper with a plain red seal (no emblem)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(1.05, k); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 22; c.shadowOffsetY = 8; c.fillStyle = '#fffaf0'; rr(-180, -240, 360, 480, 12); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = 'rgba(90,70,40,.35)'; for (let i = 0; i < 8; i++) { rr(-130, -170 + i * 44, 260 - (i % 3) * 50, 14, 7); c.fill(); } c.fillStyle = '#b3262e'; c.beginPath(); c.arc(100, 170, 46, 0, 7); c.fill(); c.fillStyle = '#d8484e'; c.beginPath(); c.arc(100, 170, 30, 0, 7); c.fill(); c.restore(); }
function pepper(x, y, n, k, t) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); for (let i = 0; i < n; i++) { const a = rnd(i) * 7, d = 140 + rnd(i + 3) * 220, px = x + Math.cos(a) * d, py = y + Math.sin(a) * d * .8 + Math.sin(t * 2 + i) * 4, r = 10 + rnd(i + 5) * 6;
  const g = c.createRadialGradient(px - r * .3, py - r * .3, 1, px, py, r); g.addColorStop(0, '#5a4a40'); g.addColorStop(1, '#1a120e'); c.fillStyle = g; c.beginPath(); c.arc(px, py, r, 0, 7); c.fill();
  c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = 2; c.beginPath(); c.arc(px, py, r * .6, 0, 3); c.stroke(); } c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!SM) return; const M = SM.sc, [cx, cy, s] = camEase([[0, 480, 560, .95], [T.slo, 520, 520, 1.2]], t);
  drawMap(M, s, cx, cy, [['SVN', '#e2d5b6', '#a89270', 2], ['ITA', K.land2, '#8a6a3a', 2], ['ITA:Friuli-Venezia Giulia', K.land, '#8a6a3a', 2.5], ['ITA/Udine', null, 'rgba(138,106,58,.45)', 1.5], ['ITA/Gorizia', null, 'rgba(138,106,58,.45)', 1.5]]);
  const kb = pop(t, T.slo - .2, .45); if (kb > 0) drawMap(M, s, cx, cy, [['SVN', null, `rgba(184,134,43,${Math.min(1, kb)})`, 6]]);
  let [x, y] = atMap(250, 700, s, cx, cy); tag('Friuli', x, y, pop(t, T.fri, .45), true, 38); [x, y] = atMap(850, 420, s, cx, cy); tag('Slovenia', Math.min(x, 920), y, pop(t, T.slo - .1, .45), false, 34);
  [x, y] = mapAt(M, 'prepotto', s, cx, cy); pin(x, y, pop(t, T.slo + .3, .45)); grapes(860, 1330, .55 * Math.min(1.05, pop(t, T.sch - .5, .45)), SCH, Math.sin(t) * .04, 3);
  title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); vignette(); }
function shName(t) { bgPaper(t, .12); const k = pop(t, S.name + .05, .45); if (k > 0) { burst(540, 560, 230, k, '#f3e0a0'); c.save(); c.globalAlpha = Math.min(1, k); txt('«schioppo»', 540, 570, 96, { serif: true, w: 800, col: K.wine }); c.restore(); }
  for (let i = 0; i < 3; i++) crackBerry(220 + i * 120, 1050 + (i % 2) * 40, 52, pop(t, T.cro - .4 + i * .12, .4), t); tag('acini croccanti', 340, 1240, pop(t, T.cro - .2, .45), false, 32);
  corkBottle(800, 1080, .95, pop(t, T.cro + .2, .45), t, io(seg(t, T.tap - .5, T.tap + .4))); tag('tappi che saltano', 800, 1400, pop(t, T.tap - .3, .45), false, 32); }
function shOld(t) { bgPaper(t, .14); parchment(400, 880, 1.15, pop(t, S.old + .05, .45), '1282'); rings(780, 1180, .9, pop(t, T.mat - .4, .45)); tag(TX.old, 540, 1440, pop(t, T.mat - .2, .45), true, 32); }
function shCrisi(t) { bgPaper(t, .12); louse(200, 560, .7, t, pop(t, T.fil - .3, .45)); tag('fillossera', 200, 700, pop(t, T.fil - .1, .45), true, 30);
  for (let i = 0; i < 4; i++) { const x = 230 + i * 210, sw = io(seg(t, T.fra - .4 + i * .2, T.fra + .1 + i * .2)); vineIcon(x, 1260, .95, pop(t, S.crisi + .05 + i * .08, .45), SCH, 1 - sw); vineIcon(x, 1260, .95, sw, FRG); }
  tag(TX.crisi, 540, 1440, pop(t, T.fra, .45), true, 32); }
function shPoche(t) { bgPaper(t, .12); const k = pop(t, S.poche + .05, .45); if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); txt('anni Sessanta', 540, 560, 60, { serif: true, w: 800, col: K.bronze }); c.restore(); }
  const kc = pop(t, T.cen - .4, .45); if (kc > 0) { c.save(); c.globalAlpha = Math.min(1, kc); txt('meno di 100', 540, 760, 120, { serif: true, w: 800, col: K.wine }); txt('viti', 540, 860, 50, { w: 800, col: K.bronze }); c.restore(); }
  for (let i = 0; i < 3; i++) vineIcon(380 + i * 160, 1300, .7, pop(t, S.poche + .2 + i * .15, .45), SCH); }
function shRinascita(t) { bgPaper(t, .12); calendarPage(290, 660, .55, pop(t, S.rinascita + .05, .45), '1978', ''); paperDoc(780, 760, .85, pop(t, T.dec - .3, .45));
  for (let i = 0; i < 5; i++) vineIcon(160 + i * 190, 1330, .7, pop(t, T.udi - .9 + i * .15, .45), SCH); tag('provincia di Udine', 540, 1440, pop(t, T.udi - .3, .45), true, 34); }
function shPrepotto(t) { sea(false); if (!SM) return; const M = SM.sc, [cx, cy, s] = camEase([[0, 520, 520, 1.2], [S.prepotto + .2, 560, 520, 2.0]], t);
  drawMap(M, s, cx, cy, [['SVN', '#e2d5b6', '#a89270', 2], ['ITA', K.land2, '#8a6a3a', 2], ['ITA:Friuli-Venezia Giulia', K.land, '#8a6a3a', 2.5], ['ITA/Udine', null, 'rgba(138,106,58,.45)', 1.5], ['ITA/Gorizia', null, 'rgba(138,106,58,.45)', 1.5]]);
  let [x, y] = mapAt(M, 'prepotto', s, cx, cy); pin(x, y, pop(t, S.prepotto + .05, .45)); tag('Prepotto', x - 150, y - 40, pop(t, T.pre - .2, .45), true, 38);
  [x, y] = mapAt(M, 'cividale', s, cx, cy); disc(x, y, 10); [x, y] = atMap(760, 500, s, cx, cy); tag('Slovenia', Math.min(x, 940), y, pop(t, S.prepotto + .2, .45), false, 30);
  calendarPage(860, 1180, .42, pop(t, T.y08 - .45, .45), '2008', ''); tag(TX.prepotto, 540, 1470, pop(t, T.sot - .2, .45), true, 32); vignette(); }
function shPepe(t) { bgPaper(t, .1); glass(540, 900, .95 * Math.min(1.05, pop(t, S.pepe + .05, .45)), '#8a2a4a', '#3a0a1e', .5, t); pepper(540, 860, 22, pop(t, T.pep - .5, .45), t); tag(TX.pepe, 540, 1400, pop(t, T.pep - .3, .45), true, 40); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#16121e'); g.addColorStop(1, '#2e1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); vineIcon(260, 1600, 1.3, 1, SCH, .9);
  glass(760, 1300, .8, '#8a2a4a', '#3a0a1e', .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.name - .05, shName, 0, 1], [S.old - .05, shOld, 0, 1], [S.crisi - .05, shCrisi, 0, 1], [S.poche - .05, shPoche, 0, 1], [S.rinascita - .05, shRinascita, 0, 1],
  [S.prepotto - .05, shPrepotto, 0, 0], [S.pepe - .05, shPepe, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
