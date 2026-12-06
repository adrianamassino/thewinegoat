/* Reel "Sonoma: fog, ocean and many grapes" (Dec 2026) — uses kit.js, uses art.js. Sonoma County, California, Napa's adjacent and larger
   neighbour: about 24,000 ha of vines in 19 AVAs; ocean fog drifts into the valleys, with daily temperature swings of 40 °F (about 22 °C) or more;
   Pinot Noir is the claim to fame of the Russian River Valley; Dry Creek Valley is Zinfandel country with old vines; Cabernet Sauvignon reigns in
   Alexander Valley; more than 60 grape varieties and more than 425 wineries (Decanter: Sonoma County AVAs; Sonoma County Tourism: wine country;
   Dec 2026). Maps from Natural Earth (public domain); the county outlines are drawn by hand (approximate); no emblems, no flags, no producer names. */
'use strict';
kitScenes(['hook', 'size', 'fog', 'russian', 'drycreek', 'alexander', 'many', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-sunglasses-sitting-on-barrel-with-wine.webp'], ['map', 'tools/social/pilot/sonomamap.js']]);
let SN = null; KIT.after = () => { SN = mapP(window.SONOMAMAP); };
const T = {
  nap: wordT(LI('hook'), 'napa', .1), cal: wordT(LI('hook'), 'california', .3), gra: wordT(LI('hook'), 'grande', .65), son: wordT(LI('hook'), 'sonoma', .97),
  ha: wordT(LI('size'), '24000', .3), z19: wordT(LI('size'), '19', .7),
  neb: wordT(LI('fog'), 'nebbia', .25), gio: wordT(LI('fog'), 'giorno', .45), not: wordT(LI('fog'), 'notte', .55), g20: wordT(LI('fog'), '20', .9),
  rrv: wordT(LI('russian'), 'russian', .2), pin: wordT(LI('russian'), 'pinot', .85),
  dcv: wordT(LI('drycreek'), 'dry', .2), zin: wordT(LI('drycreek'), 'zinfandel', .6), vec: wordT(LI('drycreek'), 'vecchie', .85),
  alx: wordT(LI('alexander'), 'alexander', .3), cab: wordT(LI('alexander'), 'cabernet', .8),
  v60: wordT(LI('many'), '60', .4), c425: wordT(LI('many'), '425', .8),
  p2: wordT(LI('pay'), 'e', .35),
};
const PN = ['#4a2a4e', '#160a1c'], ZI = ['#3a1030', '#100410'], CS = ['#2a1a3a', '#08040e'], RED = ['#8e1c34', '#3c0616'], CH = ['#eef0b0', '#b8b050'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function coastHills(t, dark, fog) {   // the coast seen from the land: ocean on the left, hills and vineyards, fog coming in
  const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, dark ? '#0d1322' : '#c8d8e2'); g.addColorStop(1, dark ? '#22304a' : '#eef0e8'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = dark ? '#16243a' : '#7fb0cc'; c.fillRect(0, 860, 380, 260); [[860, 120, dark ? '#121a14' : '#9ab07c', 1], [990, 140, dark ? '#0f1610' : '#86a066', 3], [1150, 150, dark ? '#0c120c' : '#6f8e50', 5]].forEach(([y, amp, col, ph], i) => { c.fillStyle = col; c.beginPath(); c.moveTo(i ? -20 : 300, H);
    for (let x = i ? -20 : 300; x <= W + 20; x += 20) c.lineTo(x, y - amp * (.5 + .5 * Math.sin(x / 220 + ph))); c.lineTo(W + 20, H); c.closePath(); c.fill(); });
  c.save(); c.strokeStyle = dark ? 'rgba(0,0,0,.6)' : 'rgba(40,70,24,.8)'; c.lineCap = 'round'; for (let i = 0; i < 9; i++) { const y = 1190 + i * 48, w = 5 + i; c.lineWidth = w; c.setLineDash([w * .6, w * 1.7]); c.beginPath(); c.moveTo(-20, y + 20); c.quadraticCurveTo(540, y - 24, W + 20, y + 20); c.stroke(); } c.setLineDash([]); c.restore();
  if (fog > 0) fogBands(t, 760, 1180, fog); }
function oldVine(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = '#4a3220'; c.lineCap = 'round'; c.lineJoin = 'round'; c.lineWidth = 50; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-40, -60, 40, -110, -10, -170); c.stroke();
  c.lineWidth = 22; [[-10, -170, -110, -230, -170, -200], [-10, -170, -40, -280, 10, -320], [-10, -170, 90, -240, 160, -220]].forEach(([a, b, cx, cy, ex, ey]) => { c.beginPath(); c.moveTo(a, b); c.quadraticCurveTo(cx, cy, ex, ey); c.stroke(); });
  [[-176, -222], [6, -340], [168, -240]].forEach(([lx, ly], i) => vineLeaf(lx, ly, .45, 0, i - 1)); c.restore(); }
function riverIcon(x, y, w, k, t) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = '#5f9cc6'; c.lineWidth = 26; c.lineCap = 'round'; c.beginPath(); for (let i = 0; i <= 40; i++) { const u = i / 40, xx = x - w / 2 + w * u, yy = y + Math.sin(u * 7 + t) * 26; i ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke();
  c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 5; c.stroke(); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!SN) return; const M = SN.ca, [sx, sy] = M.pt.son, [cx, cy, s] = camEase([[0, 420, 520, 1.9], [T.cal + .1, sx + 20, sy + 10, 9]], t), kn = io(seg(t, T.nap - .2, T.nap + .4)), ks = io(seg(t, T.son - .4, T.son + .3));
  drawMap(M, s, cx, cy, [['MEX', K.land2, '#8a6a3a', 2], ['USA', K.land2, '#8a6a3a', 2], ['USA/California', '#f2dca8', '#7a5320', 3], ['nap', `rgba(184,134,43,${.15 + .4 * kn})`, `rgba(122,83,32,${.3 + .5 * kn})`, 3], ['son', `rgba(140,42,79,${.12 + .55 * ks})`, `rgba(94,18,48,${.3 + .6 * ks})`, 3]]);
  let [x, y] = mapAt(M, 'cac', s, cx, cy); tag('California', x, y, pop(t, T.cal - .2, .45) * (1 - io(seg(t, T.cal + .1, T.cal + .5))), true, 40);
  [x, y] = mapAt(M, 'nap', s, cx, cy); tag('Napa Valley', x + 140, y - 60, pop(t, T.nap - .1, .45), false, 32); [x, y] = mapAt(M, 'son', s, cx, cy); tag('più grande', x - 40, y - 200, pop(t, T.gra - .2, .45), false, 32);
  pin(x, y, pop(t, T.son - .45, .45)); tag('Sonoma', x - 40, y + 190, pop(t, T.son - .35, .45), true, 48); vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); }
function shSize(t) { sea(false); if (!SN) return; const M = SN.sn, s = 1.2, cx = 480, cy = 420; drawMap(M, s, cx, cy, [['USA', K.land, '#8a6a3a', 2.5], ['nap', 'rgba(184,134,43,.2)', 'rgba(122,83,32,.5)', 2], ['son', 'rgba(140,42,79,.45)', 'rgba(94,18,48,.9)', 3]]);
  const k19 = io(seg(t, T.z19 - .5, T.z19 + .4)); for (let i = 0; i < 19; i++) { if (i / 19 > k19) break; const [x, y] = atMap(340 + rnd(i + 5) * 240, 200 + rnd(i + 11) * 260, s, cx, cy); disc(x, y, 16, { bg: K.wine, ring: K.goldL }); }
  let [x, y] = mapAt(M, 'nap', s, cx, cy); tag('Napa', x + 30, y, pop(t, S.size + .1, .45), false, 30); tag('Sonoma', 360, 420, pop(t, S.size + .08, .45), true, 36);
  const kn = pop(t, T.ha - .35, .45); if (kn > 0) { c.save(); c.fillStyle = `rgba(246,236,212,${.9 * Math.min(1, kn)})`; rr(140, 1180, 800, 230, 40); c.fill(); c.restore(); c.save(); c.translate(540, 1270); const z = Math.min(kn, 1.05); c.scale(z, z); txt('≈ 24.000 ettari', 0, 0, 76, { serif: true, w: 800, col: K.wine }); c.restore(); }
  tag('19 zone del vino', 540, 1370, pop(t, T.z19 - .2, .45), true, 32); vignette(); }
function shFog(t) { coastHills(t, false, 1.6 * io(seg(t, S.fog + .05, T.neb + .4))); tag('nebbia dall’oceano', 540, 420, pop(t, T.neb - .3, .45), true, 36);
  const ks = pop(t, T.gio - .3, .45); if (ks > 0) { c.save(); c.translate(250, 600); const z = Math.min(ks, 1.05) * 1.1; c.scale(z, z); sun(0, 0, 60, t); c.restore(); } const km = pop(t, T.not - .3, .45); if (km > 0) { c.save(); c.globalAlpha = Math.min(1, km); moon(830, 600, 60); c.restore(); }
  thermoM(250, 900, .7, pop(t, T.gio - .1, .45), .75); thermoM(830, 900, .7, pop(t, T.not - .1, .45), .25, '#3f86c6'); tag('giorno', 250, 1070, pop(t, T.gio, .45), false, 30); tag('notte', 830, 1070, pop(t, T.not, .45), false, 30);
  tag('> 20 °C di differenza', 540, 760, pop(t, T.g20 - .3, .45), true, 34); }
function shRussian(t) { bgPaper(t, .12); riverIcon(540, 1250, 900, pop(t, S.russian + .05, .45), t); tag('Russian River Valley', 540, 420, pop(t, T.rrv - .2, .45), true, 36);
  grapes(540, 800, 1.2 * Math.min(1.05, pop(t, T.pin - .6, .45)), PN, -.03, 3); tag('Pinot Nero', 540, 1080, pop(t, T.pin - .3, .45), true, 42); }
function shDrycreek(t) { bgPaper(t, .12); c.fillStyle = '#c49a6a'; rr(80, 1200, 500, 100, 26); c.fill(); oldVine(330, 1220, .9, pop(t, S.drycreek + .05, .45)); tag('Dry Creek Valley', 540, 420, pop(t, T.dcv - .2, .45), true, 36);
  grapes(800, 820, 1.0 * Math.min(1.05, pop(t, T.zin - .4, .45)), ZI, .03, 4); tag('Zinfandel', 800, 1060, pop(t, T.zin - .3, .45), true, 40); tag('vecchie vigne', 330, 1350, pop(t, T.vec - .3, .45), false, 30); }
function shAlexander(t) { bgPaper(t, .12); tag('Alexander Valley', 540, 420, pop(t, T.alx - .2, .45), true, 36); grapes(540, 920, 1.15 * Math.min(1.05, pop(t, S.alexander + .1, .45)), CS, -.02, 5);
  crown(540, 640, .62, pop(t, T.cab - .6, .45), t); tag('Cabernet Sauvignon', 540, 1180, pop(t, T.cab - .3, .45), true, 40); }
function shMany(t) { bgPaper(t, .12); const cols = [PN, CH, ZI, ['#d8e8a0', '#8aa848'], ['#b0405a', '#4a0a20'], ['#f0d890', '#c09838']]; const k60 = .2 + .8 * io(seg(t, S.many + .05, T.v60 + .2));
  for (let i = 0; i < 60; i++) { if (i / 60 > k60) break; const x = 150 + (i % 10) * 87, y = 560 + Math.floor(i / 10) * 95, cl = cols[i % 6]; c.fillStyle = cl[0]; c.beginPath(); c.arc(x, y, 30, 0, 7); c.fill(); c.fillStyle = cl[1]; c.beginPath(); c.arc(x + 8, y + 8, 14, 0, 7); c.fill(); }
  tag('> 60 varietà', 540, 430, pop(t, T.v60 - .2, .45), true, 40); tag('> 425 cantine', 540, 1240, pop(t, T.c425 - .3, .45), true, 40); }
function shPay(t) { coastHills(t, true, .7); c.save(); c.globalAlpha = .9; moon(820, 300, 46); c.restore(); for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 70) * W, 100 + rnd(i + 90) * 420, 2.5, 0, 7); c.fill(); }
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(690, 1260, .7, CH[0], CH[1], .5, t); glass(850, 1250, .7, RED[0], RED[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.size - .05, shSize, 0, 0], [S.fog - .05, shFog, 0, 0], [S.russian - .05, shRussian, 0, 1], [S.drycreek - .05, shDrycreek, 0, 1], [S.alexander - .05, shAlexander, 0, 1],
  [S.many - .05, shMany, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
