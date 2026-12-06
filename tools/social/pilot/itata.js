/* Reel "Itata: Chile's ancient vines" (Dec 2026) — uses kit.js, uses art.js. One of Chile's historic wine regions, in the south; the first vines
   came with the Spaniards in the 16th century (wineanorak: dry-grown Chile, Itata, first planted 1547; winewithseth: Itata valley, late 16th
   century); País — the Mission grape — is the dominant red, Moscatel de Alejandría the historic white, Cinsault the second red; dry-farmed,
   bush-trained vines, many 80 to 150-plus years old, some over 200 (wineanorak); granite-based soils, near the Pacific coast (winewithseth;
   wineanorak). Maps from Natural Earth (public domain); the ship and the vines are drawings; no people, no religious symbols, no emblems, no
   flags, no coats of arms, no producer names. */
'use strict';
kitScenes(['hook', 'history', 'pais', 'others', 'dry', 'old', 'granite', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-flower-crown-carrying-grape-basket.webp'], ['map', 'tools/social/pilot/itatamap.js']]);
let IT = null; KIT.after = () => { IT = mapP(window.ITATAMAP); };
const T = {
  cil: wordT(LI('hook'), 'cile', .15), ant: wordT(LI('hook'), 'antiche', .6), ita: wordT(LI('hook'), 'dellitata', .95),
  cin: wordT(LI('history'), 'cinquecento', .55), spa: wordT(LI('history'), 'spagnoli', .95),
  pai: wordT(LI('pais'), 'país', .4), cal: wordT(LI('pais'), 'california', .75), mis: wordT(LI('pais'), 'mission', .95),
  mos: wordT(LI('others'), 'moscatel', .3), cns: wordT(LI('others'), 'cinsault', .95),
  irr: wordT(LI('dry'), 'irrigano', .4), pio: wordT(LI('dry'), 'pioggia', .9),
  alb: wordT(LI('old'), 'alberello', .3), cen: wordT(LI('old'), 'centanni', .55), due: wordT(LI('old'), 'duecento', .95),
  gra: wordT(LI('granite'), 'granito', .4), pac: wordT(LI('granite'), 'pacifico', .8),
  p2: wordT(LI('pay'), 'pioggia', .3),
};
const PAIS = ['#c04a5a', '#6a1a2a'], MOS = ['#efe4a0', '#c8b050'], CNS = ['#7a2a4a', '#2a0a18'], RED = ['#b03a4a', '#5a1020'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function bigCard(x, y, w, h, k, fill) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = fill || 'rgba(246,236,212,.94)'; c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 20; rr(-w / 2, -h / 2, w, h, 36); c.fill(); c.restore(); }
function bigNum(s, x, y, size, k, col = K.wine) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); fitTxt(s, 0, 0, size, 860, { serif: true, w: 800, col }); c.restore(); }
function bush(x, y, s, k, t, dark) {   // an old bush vine (alberello): a short twisted trunk opening into a cup of arms, leaves on top
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = dark ? '#0e0a08' : 'rgba(80,60,30,.25)'; c.beginPath(); c.ellipse(0, 6, 90, 16, 0, 0, 7); c.fill();
  c.strokeStyle = dark ? '#0e0a08' : '#5a3a22'; c.lineCap = 'round'; c.lineWidth = 26; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-14, -30, 12, -60, 0, -90); c.stroke(); c.lineWidth = 14;
  [[-70, -150], [-30, -170], [30, -172], [74, -148]].forEach(([a, b]) => { c.beginPath(); c.moveTo(0, -86); c.quadraticCurveTo(a * .4, -120, a, b); c.stroke(); });
  if (!dark) [[-80, -170], [-30, -200], [30, -205], [84, -170], [0, -180]].forEach(([a, b], i) => vineLeaf(a, b, .42, 0, Math.sin(t * .8 + i + x) * .1)); else { c.fillStyle = '#0e0a08'; c.beginPath(); c.ellipse(0, -175, 110, 46, 0, 0, 7); c.fill(); }
  c.restore(); }
function faucet(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#8a9aa6'; rr(-120, -30, 160, 50, 14); c.fill(); rr(10, -30, 50, 110, 14); c.fill(); rr(-60, -70, 30, 50, 8); c.fill(); rr(-100, -84, 110, 22, 10); c.fill();
  c.fillStyle = '#5f8fb0'; c.beginPath(); c.ellipse(35, 110, 12, 18, 0, 0, 7); c.fill(); c.restore(); }
function graniteBlock(x, y, w, h, k, t) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.fillStyle = '#d8c4b4'; rr(x - w / 2, y - h / 2, w, h, 26); c.fill(); c.shadowColor = 'transparent'; c.save(); rr(x - w / 2, y - h / 2, w, h, 26); c.clip();
  const cols = ['#e8a890', '#7a7a80', '#2a2a30', '#f4f0ea', '#c08a78']; for (let i = 0; i < 520; i++) { c.fillStyle = cols[i % 5]; const px = x - w / 2 + rnd(i * 3) * w, py = y - h / 2 + rnd(i * 3 + 1) * h, r = 3 + rnd(i * 3 + 2) * 7; c.beginPath(); c.moveTo(px - r, py); c.lineTo(px, py - r * .8); c.lineTo(px + r, py + r * .2); c.lineTo(px - r * .2, py + r); c.closePath(); c.fill(); }
  c.fillStyle = '#7a9a4a'; c.fillRect(x - w / 2, y - h / 2, w, 40); c.restore(); for (let i = 0; i < 4; i++) bush(x - w / 2 + 110 + i * (w - 220) / 3, y - h / 2 + 14, .55, 1, t, false); c.restore(); }
function seaBand(x0, x1, y0, y1, t) { c.fillStyle = '#6aa8c0'; c.fillRect(x0, y0, x1 - x0, y1 - y0); c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 4; for (let i = 0; i < 8; i++) { const yy = y0 + 30 + i * (y1 - y0 - 40) / 8; c.beginPath(); for (let x = x0; x <= x1; x += 24) { const v = yy + Math.sin(x * .03 + t * 1.6 + i) * 6; x === x0 ? c.moveTo(x, v) : c.lineTo(x, v); } c.stroke(); } }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!IT) return; const M = IT.cl, [ax, ay] = M.pt.cam, [cx, cy, s] = camEase([[0, ax, ay - 40, 1.0], [T.ant - .3, ax - 20, ay + 20, 2.3]], t), ki = io(seg(t, T.ita - .5, T.ita + .2));
  drawMap(M, s, cx, cy, [['land', K.land2, '#8a6a3a', 2], ['ARG', K.land2, '#8a6a3a', 2], ['CHL', '#ecd6a4', '#6a4518', 3], ['CHL/Ñuble', `rgba(140,42,79,${.15 + .4 * ki})`, `rgba(94,18,48,${.4 + .5 * ki})`, 3]]);
  let [x, y] = mapAt(M, 'santiago', s, cx, cy); const ksa = 1 - io(seg(t, T.ant - .4, T.ant + .2)); pin(x, y, pop(t, T.cil - .1, .45) * ksa, K.gold); tag('Santiago', x + 140, y - 30, pop(t, T.cil, .45) * ksa, false, 30);
  [x, y] = mapAt(M, 'itata', s, cx, cy); pin(x, y, pop(t, T.ita - .45, .45)); tag('valle dell’Itata', x - 30, y + 70, pop(t, T.ita - .3, .45), true, 40); tag('Cile', 760, 1300, pop(t, T.cil - .2, .45), false, 40);
  vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); }
function shHistory(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#d8e6ee'); g.addColorStop(.62, '#f2ead6'); c.fillStyle = g; c.fillRect(0, 0, W, H); seaBand(0, W, 1080, H, t);
  const kb = io(seg(t, S.history - .05, T.spa + .2)); boat(lerp(160, 620, kb), 1100 + Math.sin(t * 2) * 4, 3.2, 0, true); c.fillStyle = '#c8b484'; c.beginPath(); c.moveTo(760, 1100); c.quadraticCurveTo(900, 1000, W + 20, 990); c.lineTo(W + 20, H); c.lineTo(760, H); c.closePath(); c.fill();
  for (let i = 0; i < 3; i++) bush(830 + i * 90, 1060 - i * 22, .45, pop(t, T.spa - .2 + i * .1, .4), t, false); calendarPage(270, 560, .42, pop(t, S.history + .02, .45), 'Cinquecento', 'nel'); tag('con gli spagnoli', 680, 620, pop(t, T.spa - .3, .45), true, 36); }
function shPais(t) { bgPaper(t, .12); const kd = pop(t, S.pais + .03, .45); if (kd > 0) disc(540, 820, 280 * Math.min(kd, 1.05), { bg: '#f2d6dc', ring: '#c04a5a' }); grapes(540, 820, 1.1 * Math.min(1.05, pop(t, S.pais + .1, .45)), PAIS, -.04, 3);
  tag('País', 540, 1150, pop(t, T.pai - .25, .45), true, 48); tag('l’uva rossa più diffusa', 540, 420, pop(t, S.pais + .2, .45), false, 34); tag('in California: Mission', 540, 1260, pop(t, T.mis - .4, .45), false, 32); }
function shOthers(t) { bgPaper(t, .12); const k1 = pop(t, S.others - .05, .4); if (k1 > 0) disc(300, 860, 220 * Math.min(1.05, k1), { bg: '#f2ecd0', ring: '#c8b050' }); grapes(300, 860, .86 * Math.min(1.05, k1), MOS, -.04, 2);
  tag('Moscatel de Alejandría', 300, 1130, pop(t, T.mos - .25, .45), true, 30); tag('bianco', 300, 1210, pop(t, T.mos - .1, .45), false, 28);
  const k2 = pop(t, T.cns - .45, .45); if (k2 > 0) disc(790, 860, 220 * Math.min(1.05, k2), { bg: '#ecd3dc', ring: '#7a2a4a' }); grapes(790, 860, .86 * Math.min(1.05, k2), CNS, .04, 4); tag('Cinsault', 790, 1130, pop(t, T.cns - .25, .45), true, 36); tag('rosso', 790, 1210, pop(t, T.cns - .1, .45), false, 28); }
function shDry(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#c4d0d8'); g.addColorStop(.6, '#efe6d2'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.fillStyle = '#c8b484'; c.fillRect(0, 1180, W, H - 1180);
  for (let i = 0; i < 5; i++) bush(140 + i * 200, 1200 + (i % 2) * 20, .8, pop(t, S.dry - .05 + i * .05, .35), t, false); const kc = pop(t, T.pio - .6, .45); if (kc > 0) { c.save(); c.globalAlpha = Math.min(1, kc); cloud(540, 600, 3.2, t); c.restore(); }
  faucet(830, 520, 1.0, pop(t, S.dry + .05, .45)); noEntry(830, 540, 150, pop(t, T.irr - .2, .45)); tag('niente irrigazione', 830, 760, pop(t, T.irr, .45), true, 30); tag('basta la pioggia', 300, 860, pop(t, T.pio - .3, .45), false, 34); }
function shOld(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#d8e2e8'); g.addColorStop(.6, '#f2ead6'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.fillStyle = '#cdb88a'; c.fillRect(0, 1020, W, H - 1020);
  [[200, 1080, .5], [460, 1070, .5], [720, 1080, .5], [960, 1070, .5], [330, 1250, .75], [760, 1260, .75], [540, 1450, 1.0]].forEach(([x, y, s], i) => bush(x, y, s, pop(t, S.old - .05 + i * .05, .35), t, false));
  tag('ad alberello', 540, 860, pop(t, T.alb - .3, .45), true, 36); bigCard(540, 430, 560, 130, pop(t, T.cen - .4, .45), K.wine); bigNum('> 100 anni', 540, 430, 64, pop(t, T.cen - .35, .45), K.foam); tag('alcune > 200', 540, 560, pop(t, T.due - .4, .45), false, 32); }
function shGranite(t) { bgPaper(t, .12); seaBand(0, 300, 760, 1340, t); graniteBlock(640, 1050, 700, 560, pop(t, S.granite + .02, .45), t); tag('granito', 640, 1410, pop(t, T.gra - .3, .45), true, 40); tag('oceano Pacifico', 170, 700, pop(t, T.pac - .35, .45), false, 30); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, 1100); g.addColorStop(0, '#22183a'); g.addColorStop(.6, '#b0603c'); g.addColorStop(1, '#f2c070'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.fillStyle = '#ffe090'; c.beginPath(); c.arc(300, 1010, 100, 0, 7); c.fill();
  c.fillStyle = '#140a10'; c.beginPath(); c.moveTo(-20, H); for (let x = -20; x <= W + 20; x += 20) c.lineTo(x, 1080 - 50 * (.5 + .5 * Math.sin(x / 260))); c.lineTo(W + 20, H); c.closePath(); c.fill();
  [[160, 1150, .55], [420, 1140, .55], [640, 1150, .55], [920, 1140, .55]].forEach(([x, y, s]) => bush(x, y, s, 1, t, true)); for (let i = 0; i < 18; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 640, .4 + .4 * Math.sin(t * 2 + i), 6, 16);
  glass(780, 1330, .85, RED[0], RED[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.history - .05, shHistory, 0, 0], [S.pais - .05, shPais, 0, 1], [S.others - .05, shOthers, 0, 1], [S.dry - .05, shDry, 0, 0], [S.old - .05, shOld, 0, 0],
  [S.granite - .05, shGranite, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
