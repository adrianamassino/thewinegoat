/* Reel "Ningxia: vines buried in winter" (Dec 2026) — uses kit.js, uses art.js. Ningxia, China: vineyards at the foot of the Helan
   mountains, near the Yellow River, at about 1,200 m; about 200 mm of rain a year, irrigation essential; winters bitterly cold, in some
   years below -25 °C, so before winter the pruned vines are bent down and covered with earth; mostly red grapes such as Cabernet Sauvignon;
   in 2011 a Ningxia red won an International Trophy at a major wine competition in London (Decanter, Dec 2026). The mountain marks are
   placed approximately. Map from Natural Earth (public domain); everything else is drawn (no emblems, no flags, no producer names). */
'use strict';
kitScenes(['hook', 'where', 'high', 'cold', 'bury', 'grapes', 'award', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-sleeping-on-grape-bunches.webp'], ['map', 'tools/social/pilot/ningxiamap.js']]);
let NX = null; KIT.after = () => { NX = mapP(window.NINGXIAMAP); };
const T = {
  cin: wordT(LI('hook'), 'cina', .1), inv: wordT(LI('hook'), 'inverno', .5), sep: wordT(LI('hook'), 'sepolte', .8), nx: wordT(LI('hook'), 'ningxia', .95),
  pie: wordT(LI('where'), 'piedi', .3), hel: wordT(LI('where'), 'helan', .5), fiu: wordT(LI('where'), 'fiume', .8), gia: wordT(LI('where'), 'giallo', .95),
  m12: wordT(LI('high'), '1200', .2), pio: wordT(LI('high'), 'piove', .5), mm: wordT(LI('high'), 'millimetri', .9),
  gel: wordT(LI('cold'), 'gelidi', .3), ven: wordT(LI('cold'), 'venticinque', .85), gra: wordT(LI('cold'), 'gradi', .95),
  pri: wordT(LI('bury'), 'prima', .15), pie2: wordT(LI('bury'), 'piegano', .6), ter: wordT(LI('bury'), 'terra', .95),
  ros: wordT(LI('grapes'), 'rosse', .4), cs: wordT(LI('grapes'), 'sauvignon', .95),
  y11: wordT(LI('award'), '2011', .15), tro: wordT(LI('award'), 'trofeo', .7), lon: wordT(LI('award'), 'londra', .95),
  p2: wordT(LI('pay'), 'linverno', .9),
};
const CSA = ['#3e2a56', '#140a24'], RED = ['#9a2a40', '#4a0a1c'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
function desert(t, o = {}) {   // a dry plain at the foot of bare mountains; rows of vines; o.snow turns it to a winter night
  const night = o.snow; const g = c.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, night ? '#101828' : '#e4dcc4'); g.addColorStop(1, night ? '#2a3248' : '#f6ecd4'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = night ? '#3a4460' : '#a89a84'; c.beginPath(); c.moveTo(-20, 860); [[80, 640], [200, 720], [320, 560], [460, 700], [600, 540], [760, 690], [880, 600], [1000, 700], [1100, 650], [1100, 880], [-20, 880]].forEach(([x, y]) => c.lineTo(x, y)); c.closePath(); c.fill();
  if (night) { c.fillStyle = 'rgba(240,244,250,.75)'; [[320, 560], [600, 540], [880, 600], [80, 640]].forEach(([x, y]) => { c.beginPath(); c.moveTo(x - 50, y + 60); c.lineTo(x, y); c.lineTo(x + 50, y + 60); c.closePath(); c.fill(); }); }
  c.fillStyle = night ? '#1c2232' : '#d8c49a'; c.fillRect(-20, 860, W + 40, H - 860); c.strokeStyle = night ? 'rgba(200,210,230,.25)' : '#7a8a4a'; c.lineWidth = 8; c.lineCap = 'round'; c.setLineDash(night ? [] : [2, 18]);
  for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(-20, 900 + i * 60 + i * i * 4); c.lineTo(1100, 890 + i * 62 + i * i * 4); c.stroke(); } c.setLineDash([]);
  if (night) for (let i = 0; i < 40; i++) snowflake((rnd(i) * 1100 + t * 30 * (rnd(i + 2) + .5)) % 1100, ((rnd(i + 5) * 1500) + t * 60 * (rnd(i + 3) + .5)) % 1500, 6 + rnd(i) * 6, .8); }
function rainGauge(x, y, s, k, level) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 16; c.fillStyle = 'rgba(255,255,255,.85)'; rr(-60, -240, 120, 280, 20); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = '#6aa8e0'; rr(-46, 26 - 250 * level, 92, 250 * level, 12); c.fill(); c.strokeStyle = 'rgba(60,40,20,.5)'; c.lineWidth = 3; for (let i = 0; i < 9; i++) { const yy = 20 - i * 28; c.beginPath(); c.moveTo(30, yy); c.lineTo(46, yy); c.stroke(); } c.restore(); }
function heightScale(x, y0, y1, k, v, label) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = K.bronze; c.lineWidth = 6; c.beginPath(); c.moveTo(x, y0); c.lineTo(x, y1); c.stroke();
  for (let i = 0; i <= 6; i++) { const yy = lerp(y0, y1, i / 6); c.beginPath(); c.moveTo(x - 16, yy); c.lineTo(x + 16, yy); c.stroke(); } const ym = lerp(y0, y1, v); c.fillStyle = K.wine; c.beginPath(); c.moveTo(x + 24, ym); c.lineTo(x + 60, ym - 20); c.lineTo(x + 60, ym + 20); c.closePath(); c.fill(); c.restore(); tag(label, x + 170, ym, k, true, 34); }
function buriedVine(x, y, s, bend, cover) {   // a pruned vine: bent down to the ground, then covered by a mound of earth
  c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#c8b48a'; c.fillRect(-160, 0, 320, 40); c.save(); c.rotate(-bend * Math.PI * .45); c.strokeStyle = '#6a4a2c'; c.lineWidth = 16; c.lineCap = 'round';
  c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-10, -80, 0, -160); c.stroke(); c.lineWidth = 9; c.beginPath(); c.moveTo(0, -150); c.lineTo(-50, -190); c.moveTo(0, -150); c.lineTo(46, -196); c.stroke(); c.restore();
  if (cover > 0) { c.fillStyle = '#9a7a52'; c.beginPath(); c.moveTo(-200, 4); c.quadraticCurveTo(-30, 4 - 120 * cover, 150, 4); c.closePath(); c.fill(); c.fillStyle = 'rgba(60,40,20,.25)'; for (let i = 0; i < 18; i++) { c.beginPath(); c.arc(-170 + rnd(i) * 300, -8 - rnd(i + 3) * 60 * cover, 4, 0, 7); c.fill(); } } c.restore(); }
function trophy(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.rotate(Math.sin(t * 1.5) * .02); c.shadowColor = 'rgba(60,35,5,.4)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  const g = c.createLinearGradient(-120, -200, 120, 100); g.addColorStop(0, '#fff0a8'); g.addColorStop(.5, '#e2b43a'); g.addColorStop(1, '#a8761c'); c.fillStyle = g; c.beginPath(); c.moveTo(-110, -200); c.lineTo(110, -200); c.quadraticCurveTo(110, -40, 0, -10); c.quadraticCurveTo(-110, -40, -110, -200); c.fill();
  c.lineWidth = 18; c.strokeStyle = '#d0a038'; c.beginPath(); c.arc(-118, -140, 46, Math.PI * .5, Math.PI * 1.5); c.stroke(); c.beginPath(); c.arc(118, -140, 46, -Math.PI * .5, Math.PI * .5); c.stroke(); c.fillStyle = '#c89a30'; c.fillRect(-16, -14, 32, 90); rr(-90, 70, 180, 46, 10); c.fill(); c.restore(); }
function popGlass(x, y, s, k, cols, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); glass(0, 0, s, cols[0], cols[1], .5, t); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!NX) return; const M = NX.cn, [cx, cy, s] = camEase([[0, 560, 400, .95], [T.nx - .5, 520, 340, 1.6]], t), kh = io(seg(t, T.nx - .5, T.nx + .2));
  drawMap(M, s, cx, cy, [['land', K.land2, null, 0], ['MNG', K.land2, '#8a6a3a', 2], ['CHN', K.land, '#8a6a3a', 2.5], ['CHN/Ningxia', `rgba(94,18,48,${.15 + .5 * kh})`, `rgba(94,18,48,${.3 + .6 * kh})`, 3]]);
  let [x, y] = atMap(640, 470, s, cx, cy); tag('Cina', x, y, pop(t, T.cin - .2, .45) * (1 - kh), true, 36); [x, y] = mapAt(M, 'yinchuan', s, cx, cy); pin(x, y, pop(t, T.nx - .3, .45)); tag('Ningxia', x, y - 100, pop(t, T.nx - .2, .45), true, 38);
  vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); }
function shWhere(t) { sea(false); if (!NX) return; const M = NX.nx, cx = 520, cy = 560, s = 1.0;
  drawMap(M, s, cx, cy, [['CHN', K.land2, '#8a6a3a', 2], ['CHN/Inner Mongol', '#e6dcc2', 'rgba(138,106,58,.6)', 2], ['CHN/Ningxia', K.land, '#8a6a3a', 3]]); c.save(); cam(cx, cy, s); riverLine(M.riv.Huang || [], io(seg(t, T.fiu - .7, T.gia + .4)), s, 9); c.restore();
  const km = pop(t, Math.min(T.hel - .4, S.where + .1), .45); ['h1', 'h2', 'h3'].forEach((n) => { const [x, y] = mapAt(M, n, s, cx, cy); if (km > 0) { c.save(); c.translate(x, y); c.scale(Math.min(km, 1.05), Math.min(km, 1.05)); mountains(0, 30, .8, false); c.restore(); } });
  let [x, y] = mapAt(M, 'h2', s, cx, cy); tag('monti Helan', x - 170, y - 40, pop(t, T.hel - .2, .45), true, 32); [x, y] = mapAt(M, 'yinchuan', s, cx, cy); disc(x, y, 10);
  [x, y] = atMap(700, 300, s, cx, cy); tag('Fiume Giallo', x, y, pop(t, T.gia - .3, .45), true, 32); vignette(); }
function shHigh(t) { desert(t); sun(860, 420, 70, t); heightScale(170, 1300, 560, pop(t, S.high + .05, .45), .55, '≈ 1.200 m'); rainGauge(760, 1150, .9, pop(t, T.pio - .3, .45), .12);
  tag('≈ 200 mm l’anno', 760, 1260, pop(t, T.mm - .3, .45), true, 30); }
function shCold(t) { desert(t, { snow: true }); moon(820, 420, 70); thermoM(250, 760, .8, pop(t, S.cold + .05, .45), .6 - .55 * io(seg(t, T.gel - .3, T.ven)), '#6aa8e0');
  const kt = pop(t, T.ven - .3, .45); if (kt > 0) { c.save(); c.globalAlpha = Math.min(1, kt); c.fillStyle = 'rgba(255,250,240,.9)'; rr(430, 700, 460, 140, 70); c.fill(); txt('−25 °C', 660, 795, 76, { serif: true, w: 800, col: '#2f6f9f' }); c.restore(); }
  tag(TX.cold, 540, 1440, pop(t, T.gra, .45), true, 30); }
function shBury(t) { bgPaper(t, .12); const b = io(seg(t, T.pie2 - .6, T.pie2 + .4)), cv = io(seg(t, T.ter - .8, T.ter + .3));
  for (let i = 0; i < 3; i++) buriedVine(220 + i * 320, 1000, .95, b, cv); tag('piegate', 540, 760, pop(t, T.pie2 - .2, .45), true, 36); tag('coperte di terra', 540, 1150, pop(t, T.ter - .3, .45), true, 36);
  tag(TX.bury, 540, 1440, pop(t, T.ter, .45), true, 30); }
function shGrapes(t) { bgPaper(t, .12); grapes(360, 840, 1.2 * Math.min(1.05, pop(t, S.grapes + .05, .45)), CSA, .04, 3); popGlass(790, 880, .9, pop(t, T.ros - .2, .45), RED, t);
  tag('Cabernet Sauvignon', 360, 1090, pop(t, T.cs - .3, .45), true, 36); tag(TX.grapes, 540, 1450, pop(t, T.ros, .45), true, 32); }
function shAward(t) { bgPaper(t, .12); calendarPage(270, 560, .45, pop(t, T.y11 - .3, .45), '2011', ''); trophy(720, 760, 1.2, pop(t, Math.min(T.tro - .4, S.award + .2), .45), t); laurel(720, 720, 1.1, pop(t, T.tro - .2, .5));
  tag('Londra', 720, 1080, pop(t, T.lon - .3, .45), true, 36); tag(TX.award, 540, 1440, pop(t, T.lon, .45), true, 30); }
function shPay(t) { desert(t, { snow: true }); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(760, 1240, .8, RED[0], RED[1], .5, t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.where - .05, shWhere, 0, 0], [S.high - .05, shHigh, 0, 1], [S.cold - .05, shCold, 1, 0], [S.bury - .05, shBury, 0, 1], [S.grapes - .05, shGrapes, 0, 1],
  [S.award - .05, shAward, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
