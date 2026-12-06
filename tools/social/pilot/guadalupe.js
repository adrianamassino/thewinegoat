/* Reel "Valle de Guadalupe: the wine of Mexico" (Dec 2026) — uses kit.js, uses art.js. Valle de Guadalupe, in Baja California, municipality of
   Ensenada, a short way south of the US border: it is estimated that most Mexican wine comes from here; Mediterranean climate, Pacific breezes and
   morning fog; about 250 mm of rain a year, almost all in winter; Bordeaux varieties dominate, Nebbiolo and Tempranillo are grown too; 6 wineries
   in 1999, more than 150 today (Wine with Seth, Wine Enthusiast, Dec 2026). Map from Natural Earth (public domain); everything else is drawn
   (no emblems, no flags, no producer names). */
'use strict';
kitScenes(['hook', 'share', 'where', 'climate', 'rain', 'grapes', 'boom', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-sunglasses-in-vine-covered-barrel.webp'], ['map', 'tools/social/pilot/guadalupemap.js']]);
let GM = null; KIT.after = () => { GM = mapP(window.GUADALUPEMAP); };
const T = {
  mes: wordT(LI('hook'), 'messico', .03), cuo: wordT(LI('hook'), 'cuore', .38), gua: wordT(LI('hook'), 'guadalupe', .88),
  mag: wordT(LI('share'), 'maggior', .55),
  bas: wordT(LI('where'), 'bassa', .1), ens: wordT(LI('where'), 'ensenada', .42), con: wordT(LI('where'), 'confine', .72), sta: wordT(LI('where'), 'stati', .9),
  med: wordT(LI('climate'), 'mediterraneo', .15), bre: wordT(LI('climate'), 'brezze', .35), pac: wordT(LI('climate'), 'pacifico', .45), neb: wordT(LI('climate'), 'nebbia', .6), vig: wordT(LI('climate'), 'vigne', .95),
  poc: wordT(LI('rain'), 'pochissimo', .12), mm: wordT(LI('rain'), '250', .4), inv: wordT(LI('rain'), 'dinverno', .88),
  bdx: wordT(LI('grapes'), 'bordeaux', .3), neb2: wordT(LI('grapes'), 'nebbiolo', .7), tem: wordT(LI('grapes'), 'tempranillo', .92),
  y99: wordT(LI('boom'), '1999', .1), sei: wordT(LI('boom'), 'sei', .48), ogg: wordT(LI('boom'), 'oggi', .55), c150: wordT(LI('boom'), 'centocinquanta', .85),
  p2: wordT(LI('pay'), 'pacifico', .85),
};
const BDX = ['#2c2048', '#0f0a1c'], NEB = ['#7a2a3e', '#3a0e1a'], TEM = ['#33244e', '#120a20'], RED = ['#8e1c34', '#3c0616'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function pie(x, y, r, v, k, col) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  c.fillStyle = '#efe4c8'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.shadowColor = 'transparent'; if (v > 0) { c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * v); c.closePath(); c.fill(); }
  c.strokeStyle = K.foam; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); c.restore(); }
function coast(t, dark) {   // the Pacific on the left, dry hills, a valley floor planted with vines
  const g = c.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, dark ? '#0d1426' : '#c9dde6'); g.addColorStop(1, dark ? '#25304a' : '#f6e6c6'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = dark ? '#1a2a40' : '#6fa3c0'; c.beginPath(); c.moveTo(-20, 860); c.lineTo(470, 860); c.bezierCurveTo(380, 980, 220, 1120, -20, 1330); c.closePath(); c.fill();
  c.save(); c.globalAlpha = dark ? .18 : .4; c.strokeStyle = '#ffffff'; c.lineWidth = 3; for (let i = 0; i < 8; i++) { const y = 885 + i * 34, x1 = 440 - i * 52; c.beginPath(); for (let x = -20; x < x1; x += 24) { const yy = y + Math.sin(x * .03 + t * 1.5 + i) * 4; x < 0 ? c.moveTo(x, yy) : c.lineTo(x, yy); } c.stroke(); } c.restore();
  c.fillStyle = dark ? '#1c2232' : '#c9ad7c'; c.beginPath(); c.moveTo(300, 870); [[420, 760], [560, 700], [700, 740], [860, 650], [1000, 700], [1120, 680]].forEach(([a, b]) => c.lineTo(a, b)); c.lineTo(1120, 1000); c.lineTo(300, 1000); c.closePath(); c.fill();
  c.fillStyle = dark ? '#161b28' : '#b39264'; c.beginPath(); c.moveTo(380, 960); [[520, 860], [680, 900], [820, 830], [980, 880], [1120, 850]].forEach(([a, b]) => c.lineTo(a, b)); c.lineTo(1120, 1080); c.lineTo(380, 1080); c.closePath(); c.fill();
  c.fillStyle = dark ? '#141c16' : '#9cb06a'; c.beginPath(); c.moveTo(250, 1500); c.bezierCurveTo(300, 1250, 420, 1100, 560, 1030); c.lineTo(1120, 1010); c.lineTo(1120, H); c.lineTo(250, H); c.closePath(); c.fill();
  c.save(); c.clip(); c.strokeStyle = dark ? 'rgba(0,0,0,.45)' : 'rgba(52,84,30,.75)'; c.lineWidth = 8; c.lineCap = 'round'; c.setLineDash([3, 15]);
  for (let i = -6; i <= 12; i++) { c.beginPath(); c.moveTo(760 + i * 26, 1010); c.lineTo(760 + i * 140, H + 40); c.stroke(); } c.setLineDash([]); c.restore();
  c.fillStyle = dark ? '#2a2a30' : '#e8d7a8'; c.beginPath(); c.moveTo(-20, 1330); c.bezierCurveTo(220, 1120, 380, 980, 470, 860); c.lineTo(520, 860); c.bezierCurveTo(420, 1000, 300, 1200, 250, 1500); c.lineTo(-20, 1600); c.closePath(); c.fill(); }
function breeze(t, k, x0, y0, x1, y1) {   // wavy arrows of cool air going from (x0, y0) towards (x1, y1)
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.lineCap = 'round'; const an = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0);
  for (let i = -1; i <= 1; i++) { c.save(); c.translate(x0 + i * 70 * Math.cos(an + Math.PI / 2), y0 + i * 70 * Math.sin(an + Math.PI / 2)); c.rotate(an); const len = L * (.75 + .1 * (1 - Math.abs(i))) * Math.min(1, k);
    c.beginPath(); for (let s = 0; s <= len; s += 8) { const w = 12 * Math.sin(s / 34 - t * 4 + i); s ? c.lineTo(s, w) : c.moveTo(s, w); }
    c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 16; c.stroke(); c.strokeStyle = '#5f9cc6'; c.lineWidth = 8; c.stroke();
    c.fillStyle = '#5f9cc6'; c.beginPath(); c.moveTo(len + 26, 0); c.lineTo(len - 6, -18); c.lineTo(len - 6, 18); c.closePath(); c.fill(); c.restore(); } c.restore(); }
function rainGauge(x, y, s, k, level) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 16; c.fillStyle = 'rgba(255,255,255,.85)'; rr(-60, -240, 120, 280, 20); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = '#6aa8e0'; rr(-46, 26 - 250 * level, 92, 250 * level, 12); c.fill(); c.strokeStyle = 'rgba(60,40,20,.5)'; c.lineWidth = 3; for (let i = 0; i < 9; i++) { const yy = 20 - i * 28; c.beginPath(); c.moveTo(30, yy); c.lineTo(46, yy); c.stroke(); } c.restore(); }
function winery(x, y, s, k) {   // a small winery: white walls, a tiled roof, an arched door, a barrel
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  c.fillStyle = '#fbf3e2'; c.fillRect(-60, -70, 120, 70); c.fillStyle = '#b3532e'; c.beginPath(); c.moveTo(-74, -66); c.lineTo(0, -112); c.lineTo(74, -66); c.closePath(); c.fill();
  c.fillStyle = '#6a3a22'; c.beginPath(); c.moveTo(-16, 0); c.lineTo(-16, -30); c.arc(0, -30, 16, Math.PI, 0); c.lineTo(16, 0); c.closePath(); c.fill();
  c.fillStyle = '#8a5a30'; c.beginPath(); c.ellipse(44, -16, 14, 16, 0, 0, 7); c.fill(); c.strokeStyle = '#4a2e16'; c.lineWidth = 3; c.beginPath(); c.moveTo(32, -16); c.lineTo(56, -16); c.stroke(); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!GM) return; const M = GM.mx, [cx, cy, s] = camEase([[0, 500, 380, 1.3], [T.cuo - .4, 280, 260, 3.6]], t), kb = io(seg(t, T.cuo - .4, T.cuo + .4));
  drawMap(M, s, cx, cy, [['USA', K.land2, '#8a6a3a', 2], ['GTM', K.land2, '#8a6a3a', 2], ['BLZ', K.land2, '#8a6a3a', 2], ['MEX', K.land, '#8a6a3a', 2.5], ['HND', K.land2, '#8a6a3a', 2], ['SLV', K.land2, '#8a6a3a', 2], ['CUB', K.land2, '#8a6a3a', 2], ['MEX/Baja California', `rgba(184,134,43,${.1 + .35 * kb})`, `rgba(122,83,32,${.3 + .5 * kb})`, 2]]);
  let [x, y] = mapAt(M, 'mexc', s, cx, cy); tag('Messico', x, y, pop(t, T.mes - .2, .45) * (1 - io(seg(t, T.cuo - .4, T.cuo))), true, 40);
  [x, y] = mapAt(M, 'guadalupe', s, cx, cy); pin(x, y, pop(t, T.gua - .7, .45)); tag('Valle de Guadalupe', x + 60, y - 100, pop(t, T.gua - .6, .45), true, 38);
  vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); }
function shShare(t) { bgPaper(t, .12); tag('si stima', 540, 420, pop(t, S.share + .08, .45), true, 38);
  pie(540, 820, 220, .75 * io(seg(t, S.share + .2, T.mag + .2)), pop(t, S.share + .1, .45), K.wine); tag('la maggior parte del vino messicano', 540, 1130, pop(t, T.mag - .1, .45), false, 34); }
function shWhere(t) { sea(false); if (!GM) return; const M = GM.bc, cx = 520, cy = 330, s = .95, kb = io(seg(t, T.bas - .3, T.bas + .4));
  drawMap(M, s, cx, cy, [['USA', K.land2, '#8a6a3a', 2], ['MEX', K.land, '#8a6a3a', 2.5], ['MEX/Baja California', `rgba(184,134,43,${.08 + .3 * kb})`, null, 0]]);
  const kc = io(seg(t, T.con - .4, T.con + .5)); if (kc > 0) { c.save(); cam(cx, cy, s); c.strokeStyle = K.wine; c.lineWidth = 9 / s; c.setLineDash([26 / s, 14 / s]); c.lineCap = 'round'; const a = M.pt.b0, b = M.pt.b1;
    c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(lerp(a[0], b[0], kc), lerp(a[1], b[1], kc)); c.stroke(); c.restore(); }
  let [x, y] = mapAt(M, 'usa', s, cx, cy); tag('Stati Uniti', x, y, pop(t, T.sta - .25, .45), false, 36); [x, y] = atMap(870, 760, s, cx, cy); tag('Bassa California', x, y, pop(t, T.bas - .2, .45), true, 34);
  [x, y] = mapAt(M, 'ensenada', s, cx, cy); pin(x, y, pop(t, T.ens - .35, .45), K.bronze); tag('Ensenada', x + 170, y - 30, pop(t, T.ens - .3, .45), false, 32);
  [x, y] = mapAt(M, 'guadalupe', s, cx, cy); pin(x, y, 1); tag('Valle de Guadalupe', x + 40, y - 100, 1, true, 34); vignette(); tag(TX.where, 540, 1460, pop(t, T.sta + .2, .45), true, 28); }
function shClimate(t) { coast(t, false); fogBands(t, 880, 1180, .2 + .6 * io(seg(t, T.neb - .5, T.neb + .5))); breeze(t, io(seg(t, T.bre - .4, T.bre + .5)), 200, 1000, 700, 1150);
  const ks = pop(t, S.climate + .05, .45); if (ks > 0) { c.save(); c.translate(830, 330); const z = Math.min(ks, 1.05); c.scale(z, z); sun(0, 0, 64, t); c.restore(); }
  tag('mediterraneo', 830, 460, pop(t, T.med - .2, .45), true, 34); tag('Pacifico', 190, 820, pop(t, T.pac - .25, .45), true, 36); tag('nebbia del mattino', 700, 960, pop(t, T.neb - .15, .45), false, 32);
  tag(TX.climate, 540, 1460, pop(t, T.vig - .1, .45), true, 26); }
function shRain(t) { bgPaper(t, .12); const kc = pop(t, S.rain + .05, .45); if (kc > 0) { c.save(); c.translate(540, 380); const z = Math.min(kc, 1.05); c.scale(z, z); cloud(0, 0, 1.6, t); c.restore(); }
  tag('piove pochissimo', 540, 580, pop(t, T.poc - .2, .45), true, 36); rainGauge(540, 960, 1.05, pop(t, S.rain + .2, .45), .3 * io(seg(t, S.rain + .3, T.mm)));
  const kn = pop(t, T.mm - .3, .45); if (kn > 0) { c.save(); c.translate(540, 1170); const z = Math.min(kn, 1.05); c.scale(z, z); txt('≈ 250 mm l’anno', 0, 0, 84, { serif: true, w: 800, col: '#2f6f9f' }); c.restore(); }
  tag('quasi solo d’inverno', 540, 1310, pop(t, T.inv - .3, .45), false, 34); }
function shGrapes(t) { bgPaper(t, .12); grapes(540, 600, 1.3 * Math.min(1.05, pop(t, S.grapes + .05, .45)), BDX, .02, 1); tag('uve di Bordeaux', 540, 880, pop(t, T.bdx - .3, .45), true, 40);
  grapes(300, 1100, .85 * Math.min(1.05, pop(t, T.neb2 - .35, .45)), NEB, -.05, 2); tag('Nebbiolo', 300, 1300, pop(t, T.neb2 - .3, .45), true, 34);
  grapes(780, 1100, .85 * Math.min(1.05, pop(t, T.tem - .35, .45)), TEM, .05, 3); tag('Tempranillo', 780, 1300, pop(t, T.tem - .3, .45), true, 34); }
function shBoom(t) { bgPaper(t, .12); const sw = t >= T.ogg - .2, kp = sw ? pop(t, T.ogg - .2, .4) : pop(t, S.boom + .05, .45); calendarPage(540, 400, .5, kp, sw ? 'oggi' : '1999', '');
  const k1 = 1 - io(seg(t, T.ogg - .35, T.ogg - .05));
  if (k1 > 0) { c.save(); c.globalAlpha = k1; for (let i = 0; i < 6; i++) winery(330 + (i % 3) * 210, 820 + Math.floor(i / 3) * 210, 1.1, pop(t, T.y99 + .1 + i * .12, .35)); c.restore(); tag('6 cantine', 540, 1140, pop(t, T.sei - .25, .45) * k1, true, 38); }
  if (t > T.ogg - .3) { const n = 150; for (let i = 0; i < n; i++) { const col = i % 15, row = Math.floor(i / 15); winery(120 + col * 60, 700 + row * 60, .36, pop(t, lerp(T.ogg - .1, T.c150 - .45, i / n), .25)); }
    tag('oltre 150 cantine', 540, 1340, pop(t, T.c150 - .25, .45), true, 40); } }
function shPay(t) { coast(t, true); fogBands(t, 900, 1150, .15); c.save(); c.globalAlpha = .9; moon(840, 300, 50); c.restore();
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(820, 1250, .8, RED[0], RED[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.share - .05, shShare, 0, 1], [S.where - .05, shWhere, 0, 0], [S.climate - .05, shClimate, 0, 0], [S.rain - .05, shRain, 0, 1], [S.grapes - .05, shGrapes, 0, 1],
  [S.boom - .05, shBoom, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
