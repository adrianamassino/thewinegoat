/* Reel "The wine in 62 cl bottles" (Dec 2026) — uses kit.js, uses art.js. Vin jaune, from the Jura (France), made only from Savagnin;
   aged in barrels for years without topping up, under a veil of yeasts that forms on the surface as part of the wine evaporates; it may
   only be released after six years and three months from the harvest; sold in the 62 cl clavelin, said to be what is left of a litre
   after those years; walnut and sometimes curry aromas; the Château-Chalon appellation makes only vin jaune (Comité Interprofessionnel
   des Vins du Jura, "Vin jaune"; cahier des charges AOC Château-Chalon; Jancis Robinson, The Oxford Companion to Wine, "vin jaune";
   WSET Level 3). Everything is drawn; no producer's bottle or label is shown. */
'use strict';
kitScenes(['hook', 'grape', 'barrel', 'veil', 'time', 'why62', 'clav', 'aroma', 'cc', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-wine-barrel-among-grapevines.webp']]);
const T = {
  jur: wordT(LI('hook'), 'jura', .1), fra: wordT(LI('hook'), 'francia', .2), vin: wordT(LI('hook'), 'vino', .45), bot: wordT(LI('hook'), 'bottiglie', .75), c62: wordT(LI('hook'), '62', .85),
  jau: wordT(LI('grape'), 'jaune', .25), gia: wordT(LI('grape'), 'giallo', .45), sav: wordT(LI('grape'), 'savagnin', .97),
  bat: wordT(LI('barrel'), 'botte', .25), ann: wordT(LI('barrel'), 'anni', .45), rab: wordT(LI('barrel'), 'rabboccato', .95),
  eva: wordT(LI('veil'), 'evapora', .2), sup: wordT(LI('veil'), 'superficie', .35), vel: wordT(LI('veil'), 'velo', .55), pro: wordT(LI('veil'), 'protegge', .8),
  sei: wordT(LI('time'), 'sei', .5), tre: wordT(LI('time'), 'tre', .7), ven: wordT(LI('time'), 'vendemmia', .97),
  b62: wordT(LI('why62'), 'bottiglia', .1), n62: wordT(LI('why62'), '62', .35), res: wordT(LI('why62'), 'resta', .55), lit: wordT(LI('why62'), 'litro', .7), an2: wordT(LI('why62'), 'anni', .97),
  cla: wordT(LI('clav'), 'clavelin', .8),
  noc: wordT(LI('aroma'), 'noce', .35), cur: wordT(LI('aroma'), 'curry', .95),
  cha: wordT(LI('cc'), 'châteauchalon', .35), sol: wordT(LI('cc'), 'solo', .7), ja2: wordT(LI('cc'), 'jaune', .97),
  p2: wordT(LI('pay'), 'dopo', .7),
};
const GOLD = ['#f0c850', '#c8901a'];
/* ---------- drawings ---------- */
function clavelin(x, y, s, k, o = {}) {   // the squat 62 cl clavelin: broad shoulders, a long neck; o.level 0..1 shows the wine inside (lighter glass)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(20,10,5,.4)'; c.shadowBlur = 26; c.shadowOffsetY = 10;
  const P = () => { c.beginPath(); c.moveTo(-20, -250); c.lineTo(20, -250); c.lineTo(22, -120); c.quadraticCurveTo(26, -70, 96, -54); c.quadraticCurveTo(116, -48, 116, -20); c.lineTo(116, 150); c.quadraticCurveTo(116, 176, 90, 176); c.lineTo(-90, 176); c.quadraticCurveTo(-116, 176, -116, 150); c.lineTo(-116, -20); c.quadraticCurveTo(-116, -48, -96, -54); c.quadraticCurveTo(-26, -70, -22, -120); c.closePath(); };
  c.fillStyle = o.light ? 'rgba(200,190,120,.45)' : '#5a5a22'; P(); c.fill(); c.shadowColor = 'transparent';
  if (o.level !== undefined) { c.save(); P(); c.clip(); const top = lerp(176, -60, Math.max(0, Math.min(1, o.level))); c.fillStyle = GOLD[0]; c.fillRect(-120, top, 240, 240); c.restore(); c.strokeStyle = 'rgba(120,110,60,.8)'; c.lineWidth = 6; P(); c.stroke(); }
  c.fillStyle = '#c9a24a'; rr(-24, -266, 48, 44, 8); c.fill(); if (o.label) { c.fillStyle = '#f6ecd4'; rr(-80, 10, 160, 110, 10); c.fill(); }
  c.fillStyle = 'rgba(255,255,255,.14)'; rr(-100, -20, 14, 160, 7); c.fill(); c.restore(); if (o.label) { c.save(); c.translate(x, y); c.scale(z, z); fitTxt(o.label, 0, 66, 34, 140, { serif: true, w: 800, col: K.wine }); c.restore(); } }
function literBottle(x, y, s, k, lv) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  const P = () => { c.beginPath(); c.moveTo(-20, -320); c.lineTo(20, -320); c.lineTo(20, -200); c.quadraticCurveTo(24, -150, 80, -130); c.quadraticCurveTo(96, -120, 96, -90); c.lineTo(96, 200); c.quadraticCurveTo(96, 222, 74, 222); c.lineTo(-74, 222); c.quadraticCurveTo(-96, 222, -96, 200); c.lineTo(-96, -90); c.quadraticCurveTo(-96, -120, -80, -130); c.quadraticCurveTo(-24, -150, -20, -200); c.closePath(); };
  c.fillStyle = 'rgba(220,225,200,.45)'; P(); c.fill(); c.save(); P(); c.clip(); const top = lerp(222, -130, lv); c.fillStyle = GOLD[0]; c.fillRect(-100, top, 200, 400); c.restore(); c.strokeStyle = 'rgba(120,110,60,.8)'; c.lineWidth = 6; P(); c.stroke(); c.restore(); }
function wisps(x, y, k, t, n = 3, col = 'rgba(160,150,120,.8)') { if (k <= 0) return; c.save(); c.strokeStyle = col; c.lineWidth = 7; c.lineCap = 'round';
  for (let i = 0; i < n; i++) { const ph = (t * .45 + i / n) % 1; c.globalAlpha = Math.min(1, k) * Math.sin(ph * Math.PI); c.beginPath(); for (let j = 0; j <= 10; j++) { const u = j / 10; c.lineTo(x - (n - 1) * 25 + i * 50 + Math.sin(u * 7 + t * 2 + i) * 12, y - ph * 60 - u * 110); } c.stroke(); } c.restore(); }
function cutBarrel(x, y, s, k, t, lv, veil, wk) {   // a barrel cut open: the wine (lv: its level), an air gap above, the veil of yeasts on the surface
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  const P = () => { c.beginPath(); c.moveTo(-300, -200); c.quadraticCurveTo(-360, 0, -300, 200); c.lineTo(300, 200); c.quadraticCurveTo(360, 0, 300, -200); c.closePath(); };
  c.shadowColor = 'rgba(40,25,5,.35)'; c.shadowBlur = 26; c.fillStyle = '#8a5a30'; P(); c.fill(); c.shadowColor = 'transparent'; c.save(); P(); c.clip();
  c.fillStyle = '#5a3a1e'; c.fillRect(-360, -220, 720, 440); c.fillStyle = '#f6ecd4'; c.globalAlpha = .18; c.fillRect(-340, -190, 680, 380); c.globalAlpha = 1;
  const top = lerp(190, -170, lv); c.fillStyle = GOLD[1]; c.fillRect(-340, top, 680, 400); const g = c.createLinearGradient(0, top, 0, 200); g.addColorStop(0, GOLD[0]); g.addColorStop(1, GOLD[1]); c.fillStyle = g; c.fillRect(-340, top, 680, 400);
  if (veil > 0) { c.globalAlpha = Math.min(1, veil); c.fillStyle = '#f4eedc'; c.beginPath(); c.moveTo(-340, top + 14); for (let x2 = -340; x2 <= 340; x2 += 20) c.lineTo(x2, top - 6 + Math.sin(x2 / 30 + t * 1.5) * 6 + (rnd(Math.round(x2 + 400)) - .5) * 6); c.lineTo(340, top + 18); c.closePath(); c.fill();
    c.fillStyle = 'rgba(230,220,190,.9)'; for (let i = 0; i < 14; i++) { c.beginPath(); c.arc(-320 + rnd(i) * 640, top + 2 + rnd(i + 5) * 8, 6 + rnd(i + 9) * 6, 0, 7); c.fill(); } c.globalAlpha = 1; }
  c.restore(); c.strokeStyle = '#4a3018'; c.lineWidth = 16; P(); c.stroke(); c.strokeStyle = '#6a6a72'; c.lineWidth = 14; [-170, 170].forEach((a) => { c.beginPath(); c.moveTo(a, -206); c.lineTo(a, 206); c.stroke(); });
  c.fillStyle = '#3a2414'; rr(-26, -226, 52, 30, 8); c.fill(); c.restore(); wisps(x, y - 236 * z, wk, t, 3); }
function walnut(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#b8864a'; c.beginPath(); c.ellipse(0, 0, 110, 92, 0, 0, 7); c.fill();
  c.strokeStyle = '#8a5a2a'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -92); c.lineTo(0, 92); c.stroke(); [[-1, 1], [1, 1]].forEach(([a]) => { for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(a * 20, -60 + i * 50); c.quadraticCurveTo(a * 60, -40 + i * 50, a * 90, -30 + i * 40); c.stroke(); } }); c.restore(); }
function curryBowl(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#e0a020'; c.beginPath(); c.ellipse(0, -20, 120, 60, 0, Math.PI, 0); c.fill();
  c.fillStyle = '#f0c040'; c.beginPath(); c.ellipse(-30, -40, 50, 24, 0, Math.PI, 0); c.fill(); c.fillStyle = '#7a4a2a'; c.beginPath(); c.moveTo(-140, -20); c.lineTo(140, -20); c.quadraticCurveTo(120, 80, 0, 84); c.quadraticCurveTo(-120, 80, -140, -20); c.fill();
  c.fillStyle = 'rgba(255,255,255,.2)'; c.beginPath(); c.ellipse(-70, 20, 26, 10, -.4, 0, 7); c.fill(); c.restore(); }
function village(x, y, s, k, t) {   // a hilltop village on a rocky spur, vines on the slopes below
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#a89a7a'; c.beginPath(); c.moveTo(-440, 300); c.lineTo(-300, 40); c.lineTo(-160, -40); c.lineTo(160, -50); c.lineTo(300, 30); c.lineTo(440, 300); c.closePath(); c.fill();
  c.fillStyle = '#8fae5a'; c.beginPath(); c.moveTo(-440, 300); c.lineTo(-330, 110); c.lineTo(330, 100); c.lineTo(440, 300); c.closePath(); c.fill(); c.fillStyle = '#4f7a2a'; for (let r = 0; r < 4; r++) for (let i = 0; i < 12; i++) { const xx = -330 + i * 60 + r * 8, yy = 140 + r * 42; c.beginPath(); c.arc(xx, yy, 8, 0, 7); c.fill(); }
  [[-130, -40, 70, 70], [-50, -40, 60, 90], [20, -40, 70, 60], [100, -40, 56, 80]].forEach(([a, b, w, h], i) => { c.fillStyle = '#efe2c6'; c.fillRect(a, b - h, w, h); c.fillStyle = '#9a4a2a'; c.beginPath(); c.moveTo(a - 8, b - h); c.lineTo(a + w / 2, b - h - 40); c.lineTo(a + w + 8, b - h); c.closePath(); c.fill(); });
  c.fillStyle = '#efe2c6'; c.fillRect(-12, -200, 40, 110); c.fillStyle = '#9a4a2a'; c.beginPath(); c.moveTo(-20, -200); c.lineTo(8, -250); c.lineTo(36, -200); c.closePath(); c.fill(); c.restore(); }
function vjGlass(x, y, s, t) { glass(x, y, s, GOLD[0], GOLD[1], .55, t); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .1); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); const mk = pop(t, T.jur - .3, .45); if (mk > 0) { c.save(); c.globalAlpha = Math.min(1, mk); mountains(300, 760, 1.2, true); c.restore(); }
  tag(TX.jura, 300, 850, pop(t, T.fra - .3, .45), false, 38); const gk = pop(t, T.vin - .4, .45); if (gk > 0) vjGlass(300, 1230, .8 * Math.min(gk, 1.05), t); clavelin(720, 1180, 1.35, pop(t, T.bot - .5, .45)); tag(TX.cl62, 720, 1460, pop(t, T.c62 - .3, .45), true, 50); }
function shGrape(t) { bgPaper(t, .1); vjGlass(320, 1180, 1.05, t); tag(TX.vj, 320, 560, pop(t, T.jau - .3, .45), true, 50); const gk = pop(t, T.sav - .5, .45);
  if (gk > 0) { c.save(); c.translate(780, 1000); c.scale(1.1 * Math.min(gk, 1.05), 1.1 * Math.min(gk, 1.05)); grapes(0, 0, 1, GR.gold, Math.sin(t) * .04, 3); c.restore(); } tag(TX.sav, 780, 1280, pop(t, T.sav - .3, .45), false, 44); }
function shBarrel(t) { bgPaper(t, .1); barrelS(540, 900, 1.25, pop(t, S.barrel + .05, .45)); const yk = pop(t, T.ann - .3, .45); if (yk > 0) for (let i = 0; i < 6; i++) calendarPage(170 + i * 148, 1300, .28, pop(t, T.ann - .3 + i * .1, .4), String(i + 1), '');
  tag(TX.barrel, 540, 520, pop(t, T.rab - .4, .45), true, 46); }
function shVeil(t) { bgPaper(t, .1); const lv = .78 - .1 * seg(t, T.eva - .5, CE.veil); cutBarrel(540, 980, 1.2, pop(t, S.veil + .05, .45), t, lv, seg(t, T.vel - .5, T.vel + .3), seg(t, T.eva - .6, T.eva + .2));
  tag(TX.evap, 540, 520, pop(t, T.eva - .3, .45), false, 42); tag(TX.veil, 540, 1360, pop(t, T.vel - .2, .45), true, 46); }
function shTime(t) { bgPaper(t, .1); for (let i = 0; i < 6; i++) calendarPage(200 + (i % 3) * 340, 760 + Math.floor(i / 3) * 400, .55, pop(t, S.time + .1 + i * .22, .4), String(i + 1), '');
  const qk = pop(t, T.tre - .3, .45); if (qk > 0) { c.save(); c.translate(540, 1420); const z = Math.min(qk, 1.05); c.scale(z, z); tag(TX.y6, 0, 0, 1, true, 52); c.restore(); } }
function shWhy62(t) { bgPaper(t, .1); const lv = 1 - .38 * io(seg(t, T.res - .4, T.an2)); literBottle(300, 1080, 1.15, pop(t, S.why62 + .05, .45), lv); tag(TX.liter, 300, 1420, pop(t, T.lit - .4, .45), false, 40);
  wisps(300, 690, seg(t, T.res - .4, T.an2), t, 3); arrowLine(470, 1100, 590, 1100, seg(t, T.n62 - .3, T.n62 + .2)); clavelin(790, 1140, 1.15, pop(t, T.n62 - .4, .45), { light: true, level: .95 }); tag(TX.cl62, 790, 1420, pop(t, T.n62 - .2, .45), true, 44); }
function shClav(t) { bgPaper(t, .12); clavelin(540, 1080, 1.8, pop(t, S.clav + .02, .4), { label: TX.vj }); tag(TX.clav, 540, 520, pop(t, T.cla - .4, .45), true, 56); }
function shAroma(t) { bgPaper(t, .1); vjGlass(540, 1300, .85, t); walnut(300, 820, 1.2, pop(t, T.noc - .4, .45)); tag(TX.nut, 300, 1010, pop(t, T.noc - .2, .45), false, 42); curryBowl(790, 850, 1.15, pop(t, T.cur - .5, .45)); tag(TX.curry, 790, 1010, pop(t, T.cur - .3, .45), false, 42); }
function shCc(t) { bgPaper(t, .1); village(540, 1080, 1.1, pop(t, S.cc + .05, .45), t); tag(TX.cc, 540, 520, pop(t, T.cha - .3, .45), true, 50); tag(TX.only, 540, 1440, pop(t, T.sol - .3, .45), false, 44); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1810'); g.addColorStop(1, '#3a2c14'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); clavelin(380, 1260, 1.05, 1); vjGlass(720, 1260, .8, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.grape - .05, shGrape, 0, 1], [S.barrel - .05, shBarrel, 0, 1], [S.veil - .05, shVeil, 0, 1], [S.time - .05, shTime, 0, 1], [S.why62 - .05, shWhy62, 0, 1],
  [S.clav - .05, shClav, 0, 1], [S.aroma - .05, shAroma, 0, 1], [S.cc - .05, shCc, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
