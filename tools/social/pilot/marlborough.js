/* Reel "Marlborough: New Zealand's Sauvignon Blanc" (Dec 2026) — uses kit.js, uses art.js. Marlborough, the north-eastern tip of the South
   Island: first commercial vines planted in 1973; today about 70% of the country's vineyards; sunny days and much cooler nights that keep
   the acidity; two main valleys, Wairau and Awatere; Sauvignon Blanc is the most planted variety (Wine with Seth, NZ Herald, Dec 2026).
   Map from Natural Earth (public domain); everything else is drawn (no emblems, no producer names). */
'use strict';
kitScenes(['hook', 'where', 'y1973', 'share', 'sun', 'valleys', 'sauv', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-sunglasses-sitting-on-barrel-with-wine.webp'], ['map', 'tools/social/pilot/marlboroughmap.js']]);
let MB = null; KIT.after = () => { MB = mapP(window.MARLBOROUGHMAP); };
const T = {
  nz: wordT(LI('hook'), 'zelanda', .1), sau: wordT(LI('hook'), 'sauvignon', .7), mar: wordT(LI('hook'), 'marlborough', .95),
  est: wordT(LI('where'), 'estremità', .3), isu: wordT(LI('where'), 'sud', .95),
  vig: wordT(LI('y1973'), 'vigne', .25), y73: wordT(LI('y1973'), '1973', .95),
  p70: wordT(LI('share'), '70', .5), pae: wordT(LI('share'), 'paese', .95),
  sol: wordT(LI('sun'), 'soleggiate', .2), not: wordT(LI('sun'), 'notte', .45), sce: wordT(LI('sun'), 'scende', .6), aci: wordT(LI('sun'), 'lacidità', .95),
  wai: wordT(LI('valleys'), 'wairau', .7), awa: wordT(LI('valleys'), 'awatere', .95),
  pia: wordT(LI('sauv'), 'piantata', .4), sb: wordT(LI('sauv'), 'sauvignon', .85),
  p2: wordT(LI('pay'), 'notte', .9),
};
const SB = ['#d8e48a', '#98a838'], WHITE = ['#eef0b0', '#d0d47a'];
/* ---------- drawings ---------- */
function crescent(x, y, r, bg) { c.save(); c.fillStyle = '#f1e7c4'; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.fillStyle = bg; c.beginPath(); c.arc(x + r * .45, y - r * .3, r * .85, 0, 7); c.fill(); c.restore(); }
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
function valley(dark, t) {   // a wide flat valley between ranges, rows of vines running to the hills
  const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, dark ? '#121a2a' : '#cfe2ee'); g.addColorStop(1, dark ? '#262c40' : '#f4ecd6'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = dark ? '#1e2434' : '#9aa8b0'; c.beginPath(); c.moveTo(-20, 860); [[120, 640], [280, 720], [420, 600], [600, 700], [760, 580], [920, 680], [1100, 620], [1100, 860]].forEach(([x, y]) => c.lineTo(x, y)); c.closePath(); c.fill();
  c.fillStyle = dark ? '#18202e' : '#a8b878'; c.fillRect(-20, 840, W + 40, H - 840);
  c.save(); c.strokeStyle = dark ? 'rgba(150,170,110,.35)' : '#4f6e2e'; c.lineWidth = 6; c.lineCap = 'round'; for (let i = 0; i < 24; i++) { const xb = -600 + i * 100; c.setLineDash([2, 12]); c.beginPath(); c.moveTo(540 + (xb - 540) * .08, 850); c.lineTo(xb + 200, H + 40); c.stroke(); } c.restore(); }
function pie(x, y, r, v, k, col) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  c.fillStyle = '#efe4c8'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.shadowColor = 'transparent'; if (v > 0) { c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * v); c.closePath(); c.fill(); }
  c.strokeStyle = K.foam; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); c.restore(); }
function sprout(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = '#8a6a44'; c.lineWidth = 8; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -120); c.stroke();
  c.strokeStyle = '#6a4a2c'; c.lineWidth = 12; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -60); c.stroke(); vineLeaf(-24, -110, .26, 0, -.5); vineLeaf(24, -124, .26, 0, .5); c.restore(); }
function popGlass(x, y, s, k, cols, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); glass(0, 0, s, cols[0], cols[1], .5, t); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { valley(false, t); sun(840, 520, 70, t); popGlass(540, 1420, .85, pop(t, T.sau - .3, .45), WHITE, t); tag('Nuova Zelanda', 540, 640, pop(t, T.nz - .1, .45), true, 36); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 88); }
function shWhere(t) { sea(false); if (!MB) return; const M = MB.mb, [cx, cy, s] = camEase([[0, 520, 640, .75], [T.est - .2, 610, 760, 1.3]], t), kp = io(seg(t, T.est - .3, T.est + .4));
  drawMap(M, s, cx, cy, [['NZL', K.land, '#8a6a3a', 2], ['NZL/Marlborough District', `rgba(184,134,43,${.15 + .4 * kp})`, `rgba(122,83,32,${.3 + .5 * kp})`, 3]]);
  c.save(); cam(cx, cy, s); riverLine(M.riv.Wairau || [], 1, s, 4); c.restore();
  let [x, y] = mapAt(M, 'blenheim', s, cx, cy); pin(x, y, pop(t, T.est - .2, .45)); tag('Marlborough', x + 40, y - 100, pop(t, T.est, .45), true, 36);
  [x, y] = atMap(400, 1050, s, cx, cy); tag('Isola del Sud', x, y, pop(t, T.isu - .4, .45), false, 32); tag(TX.where, 540, 1470, pop(t, T.isu, .45), true, 30); vignette(); }
function shY1973(t) { bgPaper(t, .12); calendarPage(540, 620, .6, pop(t, S.y1973 + .05, .45), '1973', ''); c.fillStyle = '#c8b48a'; c.fillRect(0, 1160, W, 40);
  for (let i = 0; i < 6; i++) sprout(140 + i * 160, 1170, 1.1, pop(t, S.y1973 + .3 + i * .12, .4)); tag(TX.y1973, 540, 1450, pop(t, T.y73 - .2, .45), true, 32); }
function shShare(t) { bgPaper(t, .12); pie(540, 860, 320, .7 * io(seg(t, S.share + .1, S.share + 1.1)), pop(t, S.share + .05, .45), '#7a9a48'); const kt = pop(t, T.p70 - .2, .45);
  if (kt > 0) { c.save(); c.globalAlpha = Math.min(1, kt); disc(800, 600, 100); txt('≈70%', 800, 618, 50, { serif: true, w: 800, col: K.wine }); c.restore(); } tag(TX.share, 540, 1450, pop(t, T.pae - .3, .45), true, 30); }
function shSun(t) { const g = c.createLinearGradient(0, 0, W, 0); g.addColorStop(0, '#f6e8c0'); g.addColorStop(.5, '#f6e8c0'); g.addColorStop(.5, '#20283c'); g.addColorStop(1, '#20283c'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  sun(270, 560, 90, t); thermoM(270, 1000, .9, pop(t, S.sun + .05, .45), .75, '#d0302a'); const kn = pop(t, T.not - .3, .45); if (kn > 0) { c.save(); c.globalAlpha = Math.min(1, kn); crescent(810, 560, 80, '#20283c'); c.restore(); }
  thermoM(810, 1000, .9, kn, .75 - .5 * io(seg(t, T.sce - .2, T.sce + .6)), '#6aa8e0'); const pg = c.createLinearGradient(0, 1250, 0, 1420); pg.addColorStop(0, 'rgba(246,236,212,0)'); pg.addColorStop(1, K.paper); c.fillStyle = pg; c.fillRect(0, 1250, W, H - 1250);
  tag('acidità', 540, 1300, pop(t, T.aci - .3, .45), true, 38); }
function shValleys(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#cfe2ee'); g.addColorStop(1, '#f4ecd6'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#9aa8b0'; c.beginPath(); c.moveTo(-20, 980); [[200, 860], [400, 920], [620, 830], [840, 900], [1100, 850], [1100, 1010], [-20, 1010]].forEach(([x, y]) => c.lineTo(x, y)); c.closePath(); c.fill();
  const v1 = pop(t, S.valleys + .05, .45), v2 = pop(t, T.awa - .5, .45);
  if (v1 > 0) { c.save(); c.globalAlpha = Math.min(1, v1); c.fillStyle = '#a8b878'; c.fillRect(0, 560, W, 300); c.strokeStyle = '#6aa8c8'; c.lineWidth = 10; c.beginPath(); c.moveTo(0, 720); c.bezierCurveTo(300, 680, 700, 760, 1080, 700); c.stroke(); c.restore(); tag('Wairau', 540, 640, pop(t, T.wai - .3, .45), true, 40); }
  if (v2 > 0) { c.save(); c.globalAlpha = Math.min(1, v2); c.fillStyle = '#b8c088'; c.fillRect(0, 1010, W, 260); c.strokeStyle = '#6aa8c8'; c.lineWidth = 8; c.beginPath(); c.moveTo(0, 1150); c.bezierCurveTo(300, 1120, 700, 1190, 1080, 1130); c.stroke(); c.restore(); tag('Awatere', 540, 1080, pop(t, T.awa - .3, .45), true, 40); }
  fadeB(1300, 1500); tag(TX.valleys, 540, 1450, pop(t, T.awa, .45), true, 32); }
function shSauv(t) { bgPaper(t, .12); grapes(360, 820, 1.2 * Math.min(1.05, pop(t, S.sauv + .05, .45)), SB, .04, 2); popGlass(780, 880, .9, pop(t, S.sauv + .25, .45), WHITE, t); tag('Sauvignon Blanc', 360, 1080, pop(t, T.sb - .4, .45), true, 40);
  medal(780, 520, .7, pop(t, T.pia - .2, .45), '1ª'); tag(TX.sauv, 540, 1450, pop(t, T.sb, .45), true, 30); }
function shPay(t) { valley(true, t); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(760, 1250, .8, WHITE[0], WHITE[1], .5, t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.where - .05, shWhere, 0, 0], [S.y1973 - .05, shY1973, 0, 1], [S.share - .05, shShare, 0, 1], [S.sun - .05, shSun, 0, 1], [S.valleys - .05, shValleys, 0, 1],
  [S.sauv - .05, shSauv, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
