/* Reel "Toro: the old vines of the Duero" (Dec 2026) — uses kit.js, uses art.js. Toro DO (1987), along the Duero in Spain: Tinta de Toro,
   a local form of Tempranillo; sandy soils kept phylloxera out, many vines still on their own roots, ungrafted; more than half the vineyards
   over 40 years old; vineyards between 620 and 840 m; an extreme continental climate, from -11 °C to 37 °C, 350-400 mm of rain (Wine with
   Seth, Decanter, Dec 2026). Map from Natural Earth (public domain); everything else is drawn (no emblems, no producer names). */
'use strict';
kitScenes(['hook', 'grape', 'sand', 'old', 'altitude', 'climate', 'do', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-resting-by-barrel-with-red-wine.webp'], ['map', 'tools/social/pilot/toromap.js']]);
let TM = null; KIT.after = () => { TM = mapP(window.TOROMAP); };
const T = {
  spa: wordT(LI('hook'), 'spagna', .1), due: wordT(LI('hook'), 'duero', .3), ant: wordT(LI('hook'), 'antichissime', .8), tor: wordT(LI('hook'), 'toro', .95),
  tin: wordT(LI('grape'), 'tinta', .4), tem: wordT(LI('grape'), 'tempranillo', .95),
  sab: wordT(LI('sand'), 'sabbiosi', .15), fil: wordT(LI('sand'), 'fillossera', .35), rad: wordT(LI('sand'), 'radici', .7), inn: wordT(LI('sand'), 'innesto', .95),
  met: wordT(LI('old'), 'metà', .3), qua: wordT(LI('old'), 'quarantanni', .9),
  m620: wordT(LI('altitude'), '620', .45), m840: wordT(LI('altitude'), '840', .75),
  est: wordT(LI('climate'), 'estremo', .3), und: wordT(LI('climate'), 'undici', .55), tre: wordT(LI('climate'), 'trentasette', .75), pio: wordT(LI('climate'), 'piove', .92),
  do: wordT(LI('do'), 'denominazione', .2), y87: wordT(LI('do'), '1987', .9),
  p2: wordT(LI('pay'), 'duero', .9),
};
const TT = ['#4a2a4e', '#160a1c'], RED = ['#8e1c34', '#3c0616'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
function bushVine(x, y, s, k, dark) {   // an old, gnarled free-standing vine (bush-trained), thick twisted trunk and short arms
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = dark ? '#3a2e2a' : '#5a3e26'; c.lineCap = 'round'; c.lineJoin = 'round';
  c.lineWidth = 26; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-18, -40, 16, -70, -4, -110); c.stroke(); c.lineWidth = 12;
  [[-4, -110, -70, -150, -96, -136], [-4, -110, -20, -170, -6, -196], [-4, -110, 50, -160, 84, -150], [-4, -110, 40, -130, 70, -112]].forEach(([a, b, cx, cy, ex, ey]) => { c.beginPath(); c.moveTo(a, b); c.quadraticCurveTo(cx, cy, ex, ey); c.stroke(); });
  if (!dark) [[-96, -150], [-6, -212], [84, -166]].forEach(([lx, ly], i) => vineLeaf(lx, ly, .3, 0, i - 1)); c.restore(); }
function sandSection(x0, y0, w, h, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const g = c.createLinearGradient(0, y0, 0, y0 + h); g.addColorStop(0, '#ead49c'); g.addColorStop(1, '#d2b478'); c.fillStyle = g; rr(x0, y0, w, h, 26); c.fill();
  c.fillStyle = 'rgba(140,110,60,.45)'; for (let i = 0; i < 320; i++) { c.beginPath(); c.arc(x0 + rnd(i + 51) * w, y0 + rnd(i + 57) * h, 1.6 + rnd(i) * 2.4, 0, 7); c.fill(); } c.restore(); }
function ownRoots(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = 'rgba(90,62,38,.85)'; c.lineWidth = 6; c.lineCap = 'round';
  for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(i * 20, 60 * k, i * 46, 140 * k, i * 60, 230 * k); c.stroke(); } c.restore(); }
function heightBand(x, y0, y1, a, b, k, labA, labB) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = K.bronze; c.lineWidth = 6; c.beginPath(); c.moveTo(x, y0); c.lineTo(x, y1); c.stroke();
  for (let i = 0; i <= 10; i++) { const yy = lerp(y0, y1, i / 10); c.beginPath(); c.moveTo(x - 14, yy); c.lineTo(x + 14, yy); c.stroke(); }
  const ya = lerp(y0, y1, a), yb = lerp(y0, y1, b); c.fillStyle = 'rgba(94,18,48,.25)'; rr(x - 24, yb, 48, ya - yb, 12); c.fill(); c.restore(); tag(labA, x + 140, ya, k, false, 30); tag(labB, x + 140, yb, k, true, 30); }
function pie(x, y, r, v, k, col) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  c.fillStyle = '#efe4c8'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.shadowColor = 'transparent'; if (v > 0) { c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * v); c.closePath(); c.fill(); }
  c.strokeStyle = K.foam; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); c.restore(); }
function plain(dark) { const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, dark ? '#121a2a' : '#dfe4e6'); g.addColorStop(1, dark ? '#262c40' : '#f4e8cc'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = dark ? '#1c2232' : '#d8bc84'; c.fillRect(-20, 900, W + 40, H - 900); c.fillStyle = dark ? '#232838' : '#c8aa70'; c.beginPath(); c.moveTo(-20, 910); c.bezierCurveTo(300, 860, 700, 880, 1100, 860); c.lineTo(1100, 940); c.lineTo(-20, 940); c.closePath(); c.fill(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!TM) return; const M = TM.es, [cx, cy, s] = camEase([[0, 470, 430, 1.0], [T.due - .2, 360, 300, 1.7]], t), kz = io(seg(t, T.tor - .5, T.tor + .2));
  drawMap(M, s, cx, cy, [['FRA', K.land2, '#8a6a3a', 2], ['PRT', K.land2, '#8a6a3a', 2], ['ESP', K.land, '#8a6a3a', 2.5], ['ESP/Zamora', `rgba(184,134,43,${.1 + .35 * kz})`, `rgba(122,83,32,${.3 + .5 * kz})`, 2]]);
  c.save(); cam(cx, cy, s); riverLine(M.riv.Duero || [], io(seg(t, T.due - .6, T.due + .8)), s, 8); c.restore();
  let [x, y] = atMap(560, 560, s, cx, cy); tag('Spagna', x, y, pop(t, T.spa - .2, .45) * (1 - io(seg(t, T.due - .3, T.due + .2))), true, 34); [x, y] = atMap(230, 215, s, cx, cy); tag('Duero', x, y, pop(t, T.due - .1, .45), true, 32);
  [x, y] = mapAt(M, 'toro', s, cx, cy); pin(x, y, pop(t, T.tor - .4, .45)); tag('Toro', x + 20, y - 100, pop(t, T.tor - .3, .45), true, 38); vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); }
function shGrape(t) { bgPaper(t, .12); grapes(540, 800, 1.35 * Math.min(1.05, pop(t, S.grape + .05, .45)), TT, .03, 4); tag('Tinta de Toro', 540, 1060, pop(t, T.tin - .3, .45), true, 44);
  tag('= Tempranillo', 540, 1170, pop(t, T.tem - .4, .45), false, 36); }
function shSand(t) { bgPaper(t, .12); sandSection(90, 860, 900, 480, pop(t, S.sand + .05, .45)); bushVine(540, 872, 1.3, pop(t, S.sand + .1, .45), false); ownRoots(540, 872, 1.0, io(seg(t, T.rad - .5, T.rad + .4)));
  louse(860, 640, .8, t, pop(t, T.fil - .4, .45)); crossX(860, 640, 80, pop(t, T.fil - .1, .4)); tag('sabbia', 260, 1290, pop(t, T.sab - .2, .45), true, 36); tag('radici proprie · senza innesto', 540, 1430, pop(t, T.inn - .4, .45), true, 30); }
function shOld(t) { plain(false); for (let i = 0; i < 5; i++) bushVine(140 + i * 200, 1000 + (i % 2) * 40, .95, pop(t, S.old + .05 + i * .1, .4), false); pie(540, 470, 150, .55 * io(seg(t, S.old + .2, T.met + .3)), pop(t, S.old + .1, .45), K.wine);
  tag('più di metà', 540, 660, pop(t, T.met - .2, .45), true, 34); tag('oltre 40 anni', 540, 1250, pop(t, T.qua - .3, .45), true, 38); }
function shAltitude(t) { plain(false); for (let i = 0; i < 4; i++) bushVine(400 + i * 170, 1000, .75, pop(t, S.altitude + .1 + i * .1, .4), false); heightBand(160, 1300, 420, .62, .84, pop(t, S.altitude + .05, .45), '620 m', '840 m');
  fadeB(1380, 1500); tag(TX.altitude, 540, 1460, pop(t, T.m840, .45), true, 32); }
function shClimate(t) { bgPaper(t, .12); thermoM(300, 780, .9, pop(t, S.climate + .05, .45), .1, '#6aa8e0'); thermoM(780, 780, .9, pop(t, S.climate + .15, .45), .92, '#d0302a'); const ks = pop(t, S.climate + .1, .45); if (ks > 0) snowflake(300, 420, 30, Math.min(1, ks), '#9ac0e0'); if (pop(t, S.climate + .15, .45) > 0) sun(780, 420, 50, t);
  const ku = pop(t, T.und - .3, .45); if (ku > 0) { c.save(); c.globalAlpha = Math.min(1, ku); txt('−11 °C', 300, 1080, 64, { serif: true, w: 800, col: '#2f6f9f' }); c.restore(); }
  const kt = pop(t, T.tre - .3, .45); if (kt > 0) { c.save(); c.globalAlpha = Math.min(1, kt); txt('37 °C', 780, 1080, 64, { serif: true, w: 800, col: '#b3262e' }); c.restore(); }
  tag('poca pioggia', 540, 1260, pop(t, T.pio - .3, .45), true, 34); tag(TX.climate, 540, 1440, pop(t, T.pio, .45), true, 28); }
function shDo(t) { bgPaper(t, .12); calendarPage(540, 700, .6, pop(t, S.do + .05, .45), '1987', ''); stamp('DO', 540, 1150, pop(t, T.y87 - .3, .4), -.1); bushVine(220, 1300, .6, pop(t, S.do + .2, .4), false); bushVine(860, 1300, .6, pop(t, S.do + .3, .4), false); }
function shPay(t) { plain(true); for (let i = 0; i < 4; i++) bushVine(140 + i * 160, 1000, .8, 1, true); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16);
  glass(820, 1250, .8, RED[0], RED[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.grape - .05, shGrape, 0, 1], [S.sand - .05, shSand, 0, 1], [S.old - .05, shOld, 0, 1], [S.altitude - .05, shAltitude, 0, 1], [S.climate - .05, shClimate, 0, 1],
  [S.do - .05, shDo, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
