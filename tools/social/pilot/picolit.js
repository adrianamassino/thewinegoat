/* Reel "Picolit: few berries, great value" (Dec 2026) — uses kit.js, uses art.js. Picolit bunches are small and loose, about 15 to 30 berries;
   flowers often shatter because the pollen is largely sterile, so the vine needs a pollinator such as Verduzzo nearby; Count Fabio Asquini, in
   the 18th century, exported some 100,000 bottles (50 cl, made in Murano) to royal courts across Europe; the grapes are semi-dried for 10 to
   90 days; after phylloxera only around 20 growers worked the variety in the 1980s–90s; the DOCG covers barely 60 ha, yields capped at 40
   quintals per hectare (The World of Fine Wine, "Picolit: Friuli's finest gem"). Maps from Natural Earth (public domain); everything else is
   drawn (no portrait). */
'use strict';
kitScenes(['hook', 'berries', 'pollen', 'history', 'murano', 'dry', 'decline', 'today', 'rese', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-reading-wine-books-with-red-wine.webp'], ['map', 'tools/social/pilot/picolitmap.js']]);
let PM = null; KIT.after = () => { PM = mapP(window.PICOLITMAP); };
const T = {
  fri: wordT(LI('hook'), 'friuli', .3), poc: wordT(LI('hook'), 'pochissimi', .6), pic: wordT(LI('hook'), 'picolit', .95),
  n15: wordT(LI('berries'), '15', .3), n30: wordT(LI('berries'), '30', .4), fio: wordT(LI('berries'), 'fiori', .6), cad: wordT(LI('berries'), 'cadono', .7),
  pol: wordT(LI('pollen'), 'polline', .3), fer: wordT(LI('pollen'), 'fertile', .5), alt: wordT(LI('pollen'), 'unaltra', .8),
  set: wordT(LI('history'), 'settecento', .1), asq: wordT(LI('history'), 'conte', .3), bot: wordT(LI('history'), 'bottiglie', .65), cor: wordT(LI('history'), 'corti', .85),
  mez: wordT(LI('murano'), 'mezzo', .4), mur: wordT(LI('murano'), 'murano', .97),
  pas: wordT(LI('dry'), 'passito', .15), die: wordT(LI('dry'), 'dieci', .55), tre: wordT(LI('dry'), 'tre', .85),
  fil: wordT(LI('decline'), 'fillossera', .2), ven: wordT(LI('decline'), 'ventina', .8),
  ses: wordT(LI('today'), 'sessantina', .75),
  res: wordT(LI('rese'), 'rese', .1), q40: wordT(LI('rese'), '40', .75),
  p2: wordT(LI('pay'), 'ma', .5),
};
const GOLD = ['#f2d27a', '#b9862a'], BER = ['#e2e6a0', '#9aa646'];
/* ---------- drawings ---------- */
function sparse(x, y, s, k, t, n = 20, d = 0) {   // a loose bunch with few berries (Picolit), d 0..1 = drying (golden, smaller)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.rotate(Math.sin(t * .8) * .03); c.strokeStyle = '#7a5a2a'; c.lineWidth = 7; c.lineCap = 'round';
  c.beginPath(); c.moveTo(0, -190); c.lineTo(0, 140); [[-1, -120, 80], [1, -80, 90], [-1, -20, 80], [1, 30, 70], [-1, 80, 50]].forEach(([dd, yy, L]) => { c.moveTo(0, yy); c.quadraticCurveTo(dd * L * .5, yy + 10, dd * L, yy + 40); }); c.stroke();
  vineLeaf(40, -200, .5, 0, .3); const P = []; for (let i = 0; i < 40; i++) P.push([(rnd(i) - .5) * 190 * (1 - i / 60), -130 + rnd(i + 7) * 280]);
  P.slice(0, n).forEach(([bx, by], i) => { const r = 20 * (1 - .2 * d), g = c.createRadialGradient(bx - 6, by - 6, 2, bx, by, r); g.addColorStop(0, d > .3 ? GOLD[0] : BER[0]); g.addColorStop(1, d > .3 ? GOLD[1] : BER[1]); c.fillStyle = g; c.beginPath(); c.arc(bx, by, r, 0, 7); c.fill(); });
  c.restore(); }
function flowerFall(x, y, t, t0, k) { if (k <= 0) return; for (let i = 0; i < 14; i++) { const ph = ((t - t0) * .5 + rnd(i)) % 1; if (t < t0) continue; const px = x + (rnd(i + 3) - .5) * 300 + Math.sin(ph * 6 + i) * 20, py = y + ph * 600;
  c.save(); c.globalAlpha = k * (1 - ph); c.fillStyle = '#f4f0d8'; c.beginPath(); c.arc(px, py, 7, 0, 7); c.fill(); c.fillStyle = '#d8c060'; c.beginPath(); c.arc(px, py, 3, 0, 7); c.fill(); c.restore(); } }
function smallBottle(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(30,20,10,.35)'; c.shadowBlur = 16;
  const g = c.createLinearGradient(-50, 0, 50, 0); g.addColorStop(0, 'rgba(120,150,110,.75)'); g.addColorStop(.45, 'rgba(210,230,200,.85)'); g.addColorStop(1, 'rgba(110,140,100,.75)'); c.fillStyle = g;
  c.beginPath(); c.moveTo(-14, -160); c.lineTo(14, -160); c.lineTo(14, -110); c.quadraticCurveTo(52, -80, 50, -20); c.lineTo(50, 120); c.quadraticCurveTo(50, 135, 35, 135); c.lineTo(-35, 135); c.quadraticCurveTo(-50, 135, -50, 120); c.lineTo(-50, -20); c.quadraticCurveTo(-52, -80, -14, -110); c.closePath(); c.fill();
  c.shadowColor = 'transparent'; c.fillStyle = GOLD[0]; c.globalAlpha = .85; rr(-46, 0, 92, 130, 12); c.fill(); c.globalAlpha = 1; c.fillStyle = '#7a5232'; rr(-16, -178, 32, 22, 6); c.fill(); c.restore(); }
function bottleGrid(x, y, n, k) { for (let i = 0; i < n; i++) { const kk = seg(k, i / n * .6, i / n * .6 + .4); if (kk <= 0) continue; smallBottle(x + (i % 5) * 110, y + Math.floor(i / 5) * 140, .42, kk, 0); } }
function meterH(x, y, w, v, k, col, lab) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x, y - 40, w, 80, 40); c.fill(); c.fillStyle = col; rr(x, y - 40, Math.max(80, w * v), 80, 40); c.fill(); c.restore(); if (lab) tag(lab, x + w / 2, y + 100, k, true, 40); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); sparse(540, 1080, 1.6, pop(t, .35, .5), t, Math.round(lerp(40, 22, seg(t, T.poc - .3, T.poc + .5)))); }
function shBerries(t) { bgPaper(t, .1); sparse(420, 1000, 1.7, 1, t, 22); flowerFall(420, 700, t, T.fio - .3, seg(t, T.fio - .3, T.fio)); const k = pop(t, T.n15 - .3, .45);
  if (k > 0) { c.save(); c.translate(820, 820); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); txt('15–30', 0, 0, 96, { serif: true, w: 800, col: K.wine }); c.restore(); } tag(TX.berries, 540, 1440, pop(t, T.n30 - .2, .45), true, 42); }
function shPollen(t) { bgPaper(t, .1); sparse(330, 1030, 1.15, 1, t, 22); sparse(780, 1030, 1.15, pop(t, T.alt - .4, .45), t + 2, 36);
  const k = seg(t, T.pol - .3, T.pol + .3); if (k > 0) for (let i = 0; i < 16; i++) { c.save(); c.globalAlpha = k * .9; c.fillStyle = '#e9c03a'; c.beginPath(); c.arc(260 + rnd(i) * 150, 760 + rnd(i + 4) * 120, 6, 0, 7); c.fill(); c.restore(); }
  crossX(330, 820, 60, pop(t, T.fer - .2, .4) * (1 - seg(t, T.alt, T.alt + .4))); const d = seg(t, T.alt, T.alt + 1.5); if (d > 0) for (let i = 0; i < 12; i++) { const ph = (d * 1.2 + rnd(i)) % 1; c.save(); c.globalAlpha = Math.sin(ph * Math.PI);
    c.fillStyle = '#e9c03a'; c.beginPath(); c.arc(lerp(760, 360, ph), 820 + Math.sin(ph * 6 + i) * 60, 6, 0, 7); c.fill(); c.restore(); }
  tag(TX.pollen, 330, 1400, pop(t, T.fer - .3, .45), false, 36); tag(TX.helper, 780, 1400, pop(t, T.alt - .3, .45), false, 36); }
function shHistory(t) { sea(false); if (!PM) return; const M = PM.eu, s = 1.0, cx = 500, cy = 360;
  drawMap(M, s, cx, cy, [['land', K.land2, '#b49a6c', 1.2], ['ITA', K.land, '#8a6a3a', 2]]); const u = M.pt.udine, kr = io(seg(t, T.bot - .3, T.cor + .4));
  c.save(); cam(cx, cy, s); ['paris', 'vienna'].forEach((p) => { const q = M.pt[p]; goldRoute([u, [(u[0] + q[0]) / 2, (u[1] + q[1]) / 2 - 40], q], kr, s, 6); }); c.restore();
  ['paris', 'vienna'].forEach((p, i) => { const [x, y] = mapAt(M, p, s, cx, cy); crown(x, y - 34, .55, seg(t, T.cor - .3 + i * .05, T.cor + .2 + i * .05), t); });
  const [ux, uy] = mapAt(M, 'udine', s, cx, cy); pin(ux, uy, 1, K.gold); calendarPage(820, 1380, .5, pop(t, T.set - .4, .45), '1700', TX.y1700); tag(TX.bottles, 330, 1400, pop(t, T.bot - .3, .45), true, 38); vignette(); }
function shMurano(t) { bgPaper(t, .12); [260, 420, 580, 740].forEach((x, i) => smallBottle(x + 40, 1080, 1.05, pop(t, S.murano + .05 + i * .1, .4), t)); tag(TX.murano, 540, 1430, pop(t, T.mez - .3, .45), true, 44);
  if (t > T.mur - .3) for (let i = 0; i < 4; i++) sparkle(300 + i * 160, 960, seg(t, T.mur - .3 + i * .1, T.mur + .6), 8, 50); }
function shDry(t) { bgPaper(t, .16); const d = io(seg(t, T.pas, S.decline - .2)); c.save(); c.fillStyle = '#d8b878'; rr(120, 1180, 840, 30, 10); c.fill(); c.restore();
  [250, 440, 630, 820].forEach((x, i) => sparse(x, 1040, .55, pop(t, S.dry + .05 + i * .08, .4), t + i, 20, d)); calendarPage(540, 600, .6, pop(t, T.die - .4, .45), '10–90', TX.days); }
function shDecline(t) { bgPaper(t, .1); louse(250, 800, 1.2, t, pop(t, T.fil - .35, .45)); bottleGrid(480, 830, 20, io(seg(t, T.ven - .9, T.ven + .2))); tag(TX.growers, 540, 1440, pop(t, T.ven - .3, .45), true, 42); }
function shToday(t) { sea(false); if (!PM) return; const M = PM.co, s = 1.0, cx = 500, cy = 430;
  drawMap(M, s, cx, cy, [['SVN', K.land2, '#b49a6c', 2], ['ITA', K.land, '#8a6a3a', 2], ['ITA/Udine', 'rgba(201,166,70,.25)', K.bronze, 2], ['ITA/Gorizia', null, 'rgba(138,106,58,.6)', 1.5]]);
  ['cividale', 'rosazzo', 'cialla'].forEach((p, i) => { const [x, y] = mapAt(M, p, s, cx, cy), k = pop(t, S.today + .2 + i * .15, .4); if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k) * .5; c.fillStyle = K.wine; c.beginPath(); c.arc(x, y, 60, 0, 7); c.fill(); c.restore(); } });
  [['cividale', 'Cividale'], ['udine', 'Udine']].forEach(([p, n]) => { const [x, y] = mapAt(M, p, s, cx, cy); disc(x, y, 11, { fill: K.bronze }); tag(n, x, y - 50, 1, false, 32); }); tag(TX.ha, 540, 1470, pop(t, T.ses - .4, .45), true, 46); vignette(); }
function shRese(t) { bgPaper(t, .12); sparse(250, 1000, 1.05, 1, t, 22); meterH(420, 1000, 540, .4 * io(seg(t, T.res - .2, T.q40 + .3)), pop(t, T.res - .3, .45), K.gold, TX.rese); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(540, 1250, .8, GOLD[0], GOLD[1], .4, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.berries - .05, shBerries, 0, 1], [S.pollen - .05, shPollen, 0, 1], [S.history - .05, shHistory, 0, 0], [S.murano - .05, shMurano, 0, 1], [S.dry - .05, shDry, 0, 1],
  [S.decline - .05, shDecline, 0, 1], [S.today - .05, shToday, 0, 0], [S.rese - .05, shRese, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
