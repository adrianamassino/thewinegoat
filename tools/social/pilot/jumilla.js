/* Reel "Jumilla: the land of Monastrell" (Dec 2026) — uses kit.js, uses art.js. Jumilla, in south-east Spain between Murcia and Albacete: a DO
   since 1966; Monastrell covers more than 85% of the vines; vineyards between 400 and 800 m, about 300 mm of rain a year, more than 3,000 hours
   of sun; phylloxera arrived only in 1989 (until then the vines grew ungrafted) and cut production by 60% in the next five years (Wikipedia:
   Jumilla DO, Dec 2026). Map from Natural Earth (public domain); everything else is drawn (no emblems, no flags, no producer names). */
'use strict';
kitScenes(['hook', 'do', 'monastrell', 'altitude', 'sun', 'phyl', 'drop', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-on-wine-barrel-raising-red-wine.webp'], ['map', 'tools/social/pilot/jumillamap.js']]);
let JM = null; KIT.after = () => { JM = mapP(window.JUMILLAMAP); };
const T = {
  spa: wordT(LI('hook'), 'spagna', .15), mur: wordT(LI('hook'), 'murcia', .3), alb: wordT(LI('hook'), 'albacete', .45), mon: wordT(LI('hook'), 'monastrell', .75), jum: wordT(LI('hook'), 'jumilla', .95),
  den: wordT(LI('do'), 'denominazione', .35), y66: wordT(LI('do'), '1966', .9),
  mon2: wordT(LI('monastrell'), 'monastrell', .2), p85: wordT(LI('monastrell'), '85', .65),
  m400: wordT(LI('altitude'), '400', .25), m800: wordT(LI('altitude'), '800', .35), pio: wordT(LI('altitude'), 'piove', .55), mm: wordT(LI('altitude'), '300', .8),
  sol: wordT(LI('sun'), 'sole', .35), h3: wordT(LI('sun'), '3000', .8),
  fil: wordT(LI('phyl'), 'fillossera', .1), y89: wordT(LI('phyl'), '1989', .4), inn: wordT(LI('phyl'), 'innesto', .95),
  cin: wordT(LI('drop'), 'cinque', .15), cro: wordT(LI('drop'), 'crollò', .6), p60: wordT(LI('drop'), '60', .9),
  p2: wordT(LI('pay'), 'altopiani', .85),
};
const MON = ['#3a2050', '#120618'], RED = ['#7a1c3a', '#2c0614'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function pie(x, y, r, v, k, col) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  c.fillStyle = '#efe4c8'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.shadowColor = 'transparent'; if (v > 0) { c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * v); c.closePath(); c.fill(); }
  c.strokeStyle = K.foam; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); c.restore(); }
function bushVine(x, y, s, k, dark) {   // a free-standing bush vine (goblet), thick short trunk and arms
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = dark ? '#2a2420' : '#5a3e26'; c.lineCap = 'round'; c.lineJoin = 'round';
  c.lineWidth = 24; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-14, -30, 12, -60, -2, -90); c.stroke(); c.lineWidth = 11;
  [[-2, -90, -60, -130, -84, -118], [-2, -90, -16, -150, -4, -172], [-2, -90, 44, -140, 76, -130]].forEach(([a, b, cx, cy, ex, ey]) => { c.beginPath(); c.moveTo(a, b); c.quadraticCurveTo(cx, cy, ex, ey); c.stroke(); });
  if (!dark) [[-84, -132], [-4, -188], [76, -146]].forEach(([lx, ly], i) => vineLeaf(lx, ly, .28, 0, i - 1)); c.restore(); }
function plateau(t, dark) { const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, dark ? '#0d1322' : '#d4e0e6'); g.addColorStop(1, dark ? '#2a2438' : '#f4e6c6'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = dark ? '#1c1c2c' : '#b9a690'; c.beginPath(); c.moveTo(-20, 900); [[140, 820], [300, 860], [460, 790], [640, 850], [820, 780], [1000, 840], [1100, 820]].forEach(([a, b]) => c.lineTo(a, b)); c.lineTo(1100, 920); c.lineTo(-20, 920); c.closePath(); c.fill();
  c.fillStyle = dark ? '#191414' : '#c9a878'; c.fillRect(0, 900, W, H - 900); c.fillStyle = dark ? 'rgba(0,0,0,.25)' : 'rgba(120,90,50,.18)'; for (let i = 0; i < 60; i++) { c.beginPath(); c.ellipse(rnd(i + 3) * W, 940 + rnd(i + 7) * 900, 18, 5, 0, 0, 7); c.fill(); } }
function bars(x0, y0, k, t) {   // production over five years, falling to 40%
  const v = [1, .8, .62, .48, .4]; for (let i = 0; i < 5; i++) { const kk = pop(t, k + i * .15, .35); if (kk <= 0) continue; const h = 520 * v[i] * Math.min(1, kk), x = x0 + i * 150;
    c.fillStyle = i ? '#a84a5a' : K.wine; rr(x, y0 - h, 100, h, 12); c.fill(); txt(String(i + 1), x + 50, y0 + 44, 34, { w: 800, col: K.bronze }); } }
function nightPlateau(t) { plateau(t, true); for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 70) * W, 100 + rnd(i + 90) * 420, 2.5, 0, 7); c.fill(); }
  c.save(); c.globalAlpha = .9; moon(820, 300, 46); c.restore(); for (let i = 0; i < 5; i++) bushVine(120 + i * 200, 1120 + (i % 2) * 40, .8, 1, true); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!JM) return; const M = JM.es, j = M.pt.jumilla, [cx, cy, s] = camEase([[0, 440, 600, 1.0], [T.mur - .6, j[0] - 15, j[1] - 25, 3.2]], t), km = io(seg(t, T.mur - .3, T.mur + .3)), ka = io(seg(t, T.alb - .3, T.alb + .3));
  drawMap(M, s, cx, cy, [['FRA', K.land2, '#8a6a3a', 2], ['PRT', K.land2, '#8a6a3a', 2], ['ESP', K.land, '#8a6a3a', 2.5], ['ESP/Murcia', `rgba(184,134,43,${.08 + .35 * km})`, `rgba(122,83,32,${.3 + .5 * km})`, 2], ['ESP/Albacete', `rgba(150,170,110,${.08 + .35 * ka})`, `rgba(122,83,32,${.3 + .5 * ka})`, 2]]);
  let [x, y] = mapAt(M, 'madrid', s, cx, cy); tag('Spagna', x, y, pop(t, T.spa - .2, .45) * (1 - io(seg(t, T.mur - .6, T.mur - .2))), true, 40);
  [x, y] = mapAt(M, 'murcia', s, cx, cy); tag('Murcia', x + 60, y + 70, pop(t, T.mur - .2, .45), false, 34); [x, y] = mapAt(M, 'albacete', s, cx, cy); tag('Albacete', x - 30, y - 70, pop(t, T.alb - .2, .45), false, 34);
  [x, y] = mapAt(M, 'jumilla', s, cx, cy); grapes(x + 190, y - 20, .5 * Math.min(1.05, pop(t, T.mon - .3, .45)), MON, .05, 2); pin(x, y, pop(t, T.jum - .45, .45)); tag('Jumilla', x - 130, y + 40, pop(t, T.jum - .35, .45), true, 44);
  vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); }
function shDo(t) { bgPaper(t, .12); bottleB(540, 860, 1.3, pop(t, S.do + .05, .45), { glass: '#2a0a14', capsule: '#7a1428' }); stamp('DO', 540, 1240, pop(t, T.den - .2, .4), -.08); calendarPage(860, 470, .45, pop(t, T.y66 - .35, .45), '1966', ''); }
function shMonastrell(t) { bgPaper(t, .12); grapes(330, 780, 1.2 * Math.min(1.05, pop(t, S.monastrell + .05, .45)), MON, -.03, 4); tag('Monastrell', 330, 1060, pop(t, T.mon2 - .2, .45), true, 42);
  pie(780, 800, 170, .85 * io(seg(t, T.p85 - .5, T.p85 + .05)), pop(t, T.p85 - .7, .45), '#5a3a7a'); tag('più dell’85% delle vigne', 780, 1020, pop(t, T.p85, .45), false, 30); }
function shAltitude(t) { plateau(t, false); for (let i = 0; i < 4; i++) bushVine(360 + i * 190, 1100 + (i % 2) * 50, .85, pop(t, S.altitude + .05 + i * .08, .4), false);
  c.save(); c.strokeStyle = K.bronze; c.lineWidth = 6; c.beginPath(); c.moveTo(120, 1300); c.lineTo(120, 560); c.stroke(); for (let i = 0; i <= 8; i++) { const yy = lerp(1300, 560, i / 8); c.beginPath(); c.moveTo(106, yy); c.lineTo(134, yy); c.stroke(); } c.restore();
  tag('400 m', 240, 1240, pop(t, T.m400 - .2, .45), true, 32); tag('800 m', 240, 620, pop(t, T.m800 - .2, .45), true, 32); const kc = pop(t, T.pio - .3, .45); if (kc > 0) { c.save(); c.translate(820, 420); const z = Math.min(kc, 1.05); c.scale(z, z); cloud(0, 0, 1.1, t); c.restore(); }
  tag('≈ 300 mm l’anno', 820, 600, pop(t, T.mm - .2, .45), true, 34); }
function shSun(t) { bgPaper(t, .18); const ks = pop(t, S.sun + .05, .5); if (ks > 0) { c.save(); c.translate(540, 760); const z = Math.min(ks, 1.05) * 2.5; c.scale(z, z); sun(0, 0, 60, t); c.restore(); }
  const kn = pop(t, T.h3 - .35, .45); if (kn > 0) { c.save(); c.translate(540, 1200); const z = Math.min(kn, 1.05); c.scale(z, z); txt('> 3.000 ore di sole', 0, 0, 84, { serif: true, w: 800, col: '#b8862b' }); c.restore(); } }
function shPhyl(t) { bgPaper(t, .12); louse(300, 520, .9, t, pop(t, S.phyl + .05, .45)); tag('fillossera', 300, 680, pop(t, T.fil - .1, .45), true, 34); calendarPage(780, 520, .5, pop(t, T.y89 - .35, .45), '1989', '');
  c.fillStyle = '#c9a878'; rr(140, 1050, 800, 300, 26); c.fill(); bushVine(540, 1060, 1.1, pop(t, T.inn - .9, .45), false); const kr = io(seg(t, T.inn - .6, T.inn)); if (kr > 0) { c.save(); c.strokeStyle = 'rgba(90,62,38,.85)'; c.lineWidth = 6; c.lineCap = 'round';
    for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(540, 1060); c.bezierCurveTo(540 + i * 20, 1060 + 60 * kr, 540 + i * 46, 1060 + 140 * kr, 540 + i * 60, 1060 + 230 * kr); c.stroke(); } c.restore(); } tag('senza innesto', 540, 1420, pop(t, T.inn - .25, .45), true, 36); }
function shDrop(t) { bgPaper(t, .12); bars(170, 1150, S.drop + .05, t); tag('in 5 anni', 540, 400, pop(t, T.cin - .2, .45), false, 36); tag('−60%', 800, 640, pop(t, T.p60 - .3, .45), true, 56); tag('produzione', 540, 1300, pop(t, T.cro - .2, .45), false, 32); }
function shPay(t) { nightPlateau(t); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(820, 1250, .8, RED[0], RED[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.do - .05, shDo, 0, 1], [S.monastrell - .05, shMonastrell, 0, 1], [S.altitude - .05, shAltitude, 0, 0], [S.sun - .05, shSun, 0, 1], [S.phyl - .05, shPhyl, 0, 1],
  [S.drop - .05, shDrop, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
