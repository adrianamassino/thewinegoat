/* Reel "Retsina: the wine that smells of pine" (Dec 2026) — uses kit.js, uses art.js. Retsina is a Greek white (or rosé) resinated wine;
   small pieces of Aleppo pine resin are added to the must during fermentation, and at racking the wine is clarified and the solids are
   removed; the flavour is said to come from sealing wine vessels, especially amphorae, with Aleppo pine resin in ancient times, when oxygen
   spoiled many wines within a year; Columella and Pliny the Elder wrote about resin; the traditional grape is Savatiano, with Assyrtiko and
   Rhoditis sometimes blended in; the EU protects the name; much less resin is used today than traditionally (Wikipedia, "Retsina").
   Savatiano is planted mostly in central Greece, particularly Attica near Athens, and its acidity is naturally low (Wikipedia, "Savatiano").
   Map from Natural Earth (public domain); everything else is drawn (no emblems). */
'use strict';
kitScenes(['hook', 'resin', 'remove', 'amph', 'air', 'rome', 'grape', 'blend', 'eu', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-leaping-by-grapevine.webp'], ['map', 'tools/social/pilot/retsinamap.js']]);
let GM = null; KIT.after = () => { GM = mapP(window.RETSINAMAP); };
const T = {
  gre: wordT(LI('hook'), 'grecia', .15), pin: wordT(LI('hook'), 'pino', .6), ret: wordT(LI('hook'), 'retsina', .97),
  fer: wordT(LI('resin'), 'fermentazione', .2), mos: wordT(LI('resin'), 'mosto', .35), pez: wordT(LI('resin'), 'pezzetti', .5), res: wordT(LI('resin'), 'resina', .65),
  tra: wordT(LI('remove'), 'travaso', .15), pul: wordT(LI('remove'), 'pulisce', .35), tog: wordT(LI('remove'), 'toglie', .6), pro: wordT(LI('remove'), 'profumo', .97),
  ant: wordT(LI('amph'), 'antichissima', .25), anf: wordT(LI('amph'), 'anfore', .45), sig: wordT(LI('amph'), 'sigillavano', .65),
  ari: wordT(LI('air'), 'laria', .05), ann: wordT(LI('air'), 'anno', .4), fuo: wordT(LI('air'), 'fuori', .65), sap: wordT(LI('air'), 'sapore', .97),
  rom: wordT(LI('rome'), 'romani', .35), clm: wordT(LI('rome'), 'columella', .7), pli: wordT(LI('rome'), 'plinio', .85),
  sav: wordT(LI('grape'), 'savatiano', .35), att: wordT(LI('grape'), 'attica', .75), ate: wordT(LI('grape'), 'atene', .97),
  aci: wordT(LI('blend'), 'acidità', .2), ass: wordT(LI('blend'), 'assyrtiko', .7), rho: wordT(LI('blend'), 'rhoditis', .97),
  prt: wordT(LI('eu'), 'protetto', .2), men: wordT(LI('eu'), 'meno', .7),
  p2: wordT(LI('pay'), 'con', .55),
};
const RET = ['#f2e4a4', '#d8bc5e'], WHITE = ['#e8e09a', '#b8a848'], RESIN = '#c98a2a';
/* ---------- drawings ---------- */
function wbunch(x, y, s, k, t, n = 3) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(0, 0, 1, WHITE, Math.sin(t * .8 + n) * .03, n); c.restore(); }
function pine(x, y, s, k, t) {   // an Aleppo pine: a leaning trunk and an open, cloud-like crown
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = '#7a5232'; c.lineCap = 'round'; c.lineWidth = 34;
  c.beginPath(); c.moveTo(0, 300); c.bezierCurveTo(10, 150, -40, 40, 20, -80); c.stroke(); c.lineWidth = 16; c.beginPath(); c.moveTo(5, 60); c.quadraticCurveTo(80, 20, 140, -40); c.moveTo(-5, 120); c.quadraticCurveTo(-80, 80, -130, 20); c.stroke();
  const sway = Math.sin(t * 1.3) * 4; [[20, -150, 120, '#3f6a3a'], [-120, -10, 90, '#4a7a42'], [150, -70, 95, '#4a7a42'], [-40, -90, 100, '#56884c'], [90, -190, 80, '#56884c']].forEach(([a, b, r, col]) => {
    c.fillStyle = col; c.beginPath(); c.ellipse(a + sway, b, r * 1.25, r * .7, 0, 0, 7); c.fill(); });
  c.fillStyle = RESIN; c.beginPath(); c.ellipse(-6, 170, 9, 14, 0, 0, 7); c.fill(); c.restore(); }
function rdrop(x, y, r, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); const g = c.createRadialGradient(-r * .3, -r * .3, 2, 0, 0, r * 1.3); g.addColorStop(0, '#f6c870'); g.addColorStop(1, '#a8661a'); c.fillStyle = g;
  c.beginPath(); c.moveTo(0, -r * 1.4); c.bezierCurveTo(r * .9, -r * .3, r, r * .9, 0, r); c.bezierCurveTo(-r, r * .9, -r * .9, -r * .3, 0, -r * 1.4); c.fill(); c.fillStyle = 'rgba(255,255,255,.4)'; c.beginPath(); c.ellipse(-r * .35, -r * .1, r * .14, r * .3, .3, 0, 7); c.fill(); c.restore(); }
function chunk(x, y, r, rot) { c.save(); c.translate(x, y); c.rotate(rot); c.fillStyle = RESIN; c.beginPath(); c.moveTo(-r, -r * .5); c.lineTo(r * .4, -r * .9); c.lineTo(r, r * .2); c.lineTo(-r * .2, r * .8); c.closePath(); c.fill(); c.fillStyle = 'rgba(255,230,160,.5)'; c.beginPath(); c.arc(-r * .2, -r * .2, r * .25, 0, 7); c.fill(); c.restore(); }
function vat(x, y, s, k, t, o = {}) {   // an open fermentation vat: pale must, bubbles, resin chunks (o.n = how many chunks are in it)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#8a6a3a'; rr(-230, -150, 460, 320, 26); c.fill(); c.fillStyle = '#efe2a8'; rr(-210, -110, 420, 260, 18); c.fill();
  for (let i = 0; i < 14; i++) { const ph = (t * .6 + rnd(i)) % 1; c.fillStyle = 'rgba(255,255,255,.7)'; c.beginPath(); c.arc(-190 + rnd(i + 4) * 380, 130 - ph * 230, 5 + rnd(i + 9) * 6, 0, 7); c.fill(); }
  for (let i = 0; i < (o.n || 0); i++) chunk(-150 + rnd(i + 20) * 300, -80 + rnd(i + 30) * 50 + Math.sin(t * 2 + i) * 4, 16, rnd(i) * 3); c.restore(); }
function amphora(x, y, s, k, seal) {   // a plain amphora; seal (0-1) = the resin plug in its mouth
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(60,35,10,.3)'; c.shadowBlur = 22; c.shadowOffsetY = 10;
  const g = c.createLinearGradient(-150, 0, 150, 0); g.addColorStop(0, '#a8582e'); g.addColorStop(.45, '#d88a52'); g.addColorStop(1, '#94481f'); c.fillStyle = g;
  c.beginPath(); c.moveTo(-44, -300); c.lineTo(44, -300); c.quadraticCurveTo(40, -230, 60, -200); c.bezierCurveTo(190, -150, 170, 120, 40, 260); c.lineTo(0, 330); c.lineTo(-40, 260); c.bezierCurveTo(-170, 120, -190, -150, -60, -200); c.quadraticCurveTo(-40, -230, -44, -300); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = '#94481f'; c.lineWidth = 16; c.beginPath(); c.moveTo(-50, -270); c.bezierCurveTo(-130, -280, -140, -200, -96, -170); c.moveTo(50, -270); c.bezierCurveTo(130, -280, 140, -200, 96, -170); c.stroke();
  c.fillStyle = 'rgba(255,255,255,.18)'; c.beginPath(); c.ellipse(-70, -40, 22, 110, .05, 0, 7); c.fill();
  if (seal > 0) { c.fillStyle = RESIN; c.globalAlpha = Math.min(1, seal); c.beginPath(); c.ellipse(0, -304, 52, 18, 0, 0, 7); c.fill(); c.fillRect(-46, -304, 92, 26 * Math.min(1, seal)); c.globalAlpha = 1; } c.restore(); }
function airArrow(x1, y1, x2, y2, k, blocked) { if (k <= 0) return; const u = Math.min(1, k), x = lerp(x1, x2, u), y = lerp(y1, y2, u); arrowLine(x1, y1, x, y, 1, blocked ? 'rgba(110,140,170,.9)' : '#6e8caa', 9);
  if (u > .3) tag('aria', (x1 + x) / 2, (y1 + y) / 2 - 40, Math.min(1, (u - .3) * 3), false, 28); }
function scentWaves(x, y, k, t) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k) * .8; c.strokeStyle = '#5a8a4c'; c.lineWidth = 6; c.lineCap = 'round';
  for (let i = 0; i < 3; i++) { const yy = y - i * 46 - (t * 30 % 46); c.beginPath(); c.moveTo(x - 70 + i * 20, yy); c.bezierCurveTo(x - 30, yy - 24, x + 10, yy + 24, x + 60 - i * 10, yy); c.stroke(); } c.restore(); }
function card(x, y, lab, k, t, hot = false, n = 3) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 18; c.fillStyle = hot ? K.wine : K.foam; rr(-160, -125, 320, 250, 26); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = K.gold; c.lineWidth = 4; c.stroke(); grapes(0, -30, .34, WHITE, 0, n); fitTxt(lab, 0, 84, 40, 280, { serif: true, w: 800, col: hot ? K.foam : K.wine }); c.restore(); }
function meterH(x, y, w, v, k, col) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x, y - 32, w, 64, 32); c.fill(); c.fillStyle = col; rr(x, y - 32, Math.max(64, w * v), 64, 32); c.fill(); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .14); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 100); flagGR(540, 610, 120, pop(t, .4, .45)); pine(300, 1100, .95, pop(t, .5, .5), t);
  glass(780, 1180, .85 * Math.min(1.05, pop(t, T.ret - .6, .45)), RET[0], RET[1], .5, t); scentWaves(560, 1000, seg(t, T.pin - .2, T.pin + .4), t); }
function shResin(t) { bgPaper(t, .12); const n = Math.round(6 * seg(t, T.pez - .1, T.res + .3)); vat(540, 1150, 1.1, pop(t, S.resin + .05, .45), t, { n });
  if (t > T.pez - .4 && t < T.res + .6) for (let i = 0; i < 4; i++) { const u = ((t - T.pez + .4) * 1.4 + i * .25) % 1; chunk(400 + i * 90, lerp(620, 1000, u), 18, t * 2 + i); }
  tag(TX.resin, 540, 500, pop(t, T.res - .3, .45), true, 46); tag(TX.must, 540, 1450, pop(t, S.resin + .2, .45), false, 38); }
function shRemove(t) { bgPaper(t, .12); const u = seg(t, T.tra - .2, T.tog); vat(320, 1150, .8, pop(t, S.remove + .05, .45), t, { n: 6 });
  arrowLine(520, 1080, lerp(520, 650, u), 1080, u > 0 ? 1 : 0, K.gold, 10); glass(800, 1180, .85 * Math.min(1.05, pop(t, T.pul - .4, .45)), RET[0], RET[1], .5 * io(seg(t, T.pul - .4, T.tog)), t);
  scentWaves(810, 860, seg(t, T.pro - .5, T.pro + .2), t); tag(TX.remove, 540, 500, pop(t, T.tog - .35, .45), true, 44); }
function shAmph(t) { bgPaper(t, .16); amphora(540, 1060, 1.25, pop(t, S.amph + .05, .45), seg(t, T.sig - .3, T.sig + .3)); rdrop(800, 760, 46, pop(t, T.sig - .2, .45));
  tag(TX.amph, 540, 470, pop(t, T.anf - .3, .45), true, 44); }
function shAir(t) { bgPaper(t, .14); amphora(540, 1100, 1.05, pop(t, S.air + .05, .45), 1); const ka = seg(t, S.air + .1, T.ann);
  airArrow(170, 640, 430, 760, ka, true); airArrow(910, 640, 650, 760, ka, true); crossX(540, 760, 40, pop(t, T.fuo - .3, .4)); calendarPage(860, 1280, .45, pop(t, T.ann - .45, .45), '1', 'anno');
  scentWaves(540, 640, seg(t, T.sap - .5, T.sap + .2), t); tag(TX.air, 540, 470, pop(t, S.air + .15, .45), true, 42); }
function shRome(t) { bgPaper(t, .14); laurel(540, 640, 1.1, pop(t, S.rome + .05, .45)); scrollTale(540, 1080, 1.2, pop(t, T.rom - .3, .45), TX.rome); }
function shGrape(t) { sea(false); if (!GM) return; const M = GM.gr, [cx, cy, s] = camEase([[0, 500, 511, 1.0], [T.att - .6, 500, 570, 1.5]], t), ka = seg(t, T.att - .4, T.att);
  drawMap(M, s, cx, cy, [['ALB', K.land2, '#b49a6c', 2], ['MKD', K.land2, '#b49a6c', 2], ['BGR', K.land2, '#b49a6c', 2], ['TUR', K.land2, '#b49a6c', 2], ['GRC', K.land, '#8a6a3a', 2], ['GRC/Attiki', `rgba(140,42,79,${.1 + .45 * ka})`, K.wine, 2.5]]);
  const [x, y] = mapAt(M, 'atene', s, cx, cy), k = pop(t, T.ate - .35, .45); if (k > 0) { pin(x, y, k); tag('Atene', x + 10, y - 92, k, true, 34); }
  wbunch(x - 170, y - 40, .42, pop(t, T.sav - .3, .45), t, 3); tag(TX.sav, 540, 1470, pop(t, T.sav - .2, .45), true, 46); vignette(); }
function shBlend(t) { bgPaper(t, .1); card(540, 780, 'Savatiano', pop(t, S.blend + .05, .45), t, true, 3); meterH(370, 1000, 340, .28, pop(t, T.aci - .35, .45), K.wine); tag(TX.lowacid, 540, 1080, pop(t, T.aci - .25, .45), false, 34);
  card(290, 1290, 'Assyrtiko', pop(t, T.ass - .35, .45), t, false, 4); card(790, 1290, 'Rhoditis', pop(t, T.rho - .35, .45), t, false, 2);
  [[290, 1110, T.ass], [790, 1110, T.rho]].forEach(([x, y, a]) => { const k = pop(t, a - .45, .4); if (k > 0) txt('+', x, y + 20, 70 * Math.min(1, k), { serif: true, w: 800, col: K.gold }); }); }
function shEu(t) { bgPaper(t, .12); bottleB(330, 1130, 1.1, pop(t, S.eu + .05, .45), { glass: '#9ab86a', label: '#f2e6c8', band: K.wine }); stamp(TX.eu, 700, 620, pop(t, T.prt - .3, .4), .1, K.wine);
  const u = io(seg(t, T.men - .3, T.men + .4)); [[680, 1000], [800, 1000], [920, 1000]].forEach(([x, y], i) => rdrop(x, y, 46 * (i === 1 ? 1 - .45 * u : 1 - u), pop(t, S.eu + .2 + i * .1, .45) * (i === 1 ? 1 : 1 - u)));
  tag(TX.less, 800, 1200, pop(t, T.men - .25, .45), true, 40); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(540, 1250, .95, RET[0], RET[1], .5, t); scentWaves(560, 950, 1, t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.resin - .05, shResin, 0, 1], [S.remove - .05, shRemove, 0, 1], [S.amph - .05, shAmph, 0, 1], [S.air - .05, shAir, 0, 1], [S.rome - .05, shRome, 0, 1],
  [S.grape - .05, shGrape, 0, 0], [S.blend - .05, shBlend, 0, 1], [S.eu - .05, shEu, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
