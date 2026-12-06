/* Reel "Yarra Valley: the cool wine of Victoria" (Dec 2026) — uses kit.js, uses art.js. The Yarra Valley, near Melbourne, Victoria's oldest wine
   region: first vines planted in 1838; viticulture had stopped completely in the early 1900s (by 1921) and vines came back only in the 1960s; today
   one of Australia's cooler wine regions; the main grapes are Pinot Noir and Chardonnay, together more than two thirds of the vineyards (36% + 33%);
   about 2,800 ha of vines (2,837 ha) (Wine Australia, AWD info sheet Yarra Valley, 2024; Wine Yarra Valley: stats and facts; Dec 2026). Maps from
   Natural Earth (public domain); the river and the valley outline are drawn by hand (approximate); no emblems, no flags, no producer names. */
'use strict';
kitScenes(['hook', 'y1838', 'stop', 'revival', 'climate', 'grapes', 'size', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-daydreaming-on-wine-barrel.webp'], ['map', 'tools/social/pilot/yarramap.js']]);
let YR = null; KIT.after = () => { YR = mapP(window.YARRAMAP); };
const T = {
  mel: wordT(LI('hook'), 'melbourne', .1), aus: wordT(LI('hook'), 'australia', .25), ant: wordT(LI('hook'), 'antica', .6), vic: wordT(LI('hook'), 'victoria', .8), yar: wordT(LI('hook'), 'yarra', .9),
  y38: wordT(LI('y1838'), '1838', .8), nov: wordT(LI('stop'), 'novecento', .35), fer: wordT(LI('stop'), 'fermò', .8), tor: wordT(LI('revival'), 'tornarono', .3), ses: wordT(LI('revival'), 'sessanta', .9),
  fre: wordT(LI('climate'), 'fresche', .7), pin: wordT(LI('grapes'), 'pinot', .35), cha: wordT(LI('grapes'), 'chardonnay', .55), ter: wordT(LI('grapes'), 'terzi', .9), ha: wordT(LI('size'), '2800', .8),
  p2: wordT(LI('pay'), 'e', .45),
};
const PN = ['#4a2a4e', '#160a1c'], CH = ['#eef0b0', '#b8b050'], WHITE = ['#f4e6a2', '#d8c060'], RED = ['#8e1c34', '#3c0616'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function pie(x, y, r, v, k, col) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  c.fillStyle = '#efe4c8'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.shadowColor = 'transparent'; if (v > 0) { c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * v); c.closePath(); c.fill(); }
  c.strokeStyle = K.foam; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); c.restore(); }
function valleyHills(t, dark, vines, mist) {   // rolling hills of the valley; vines 0..1 shows the rows, mist adds low clouds
  const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, dark ? '#0d1322' : '#c4d2da'); g.addColorStop(1, dark ? '#22304a' : '#eef0e8'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  [[840, 110, dark ? '#121a16' : '#8fa889', 0], [980, 120, dark ? '#0f1612' : '#7a9a6a', 2], [1140, 150, dark ? '#0c120e' : '#6a8a52', 4]].forEach(([y, amp, col, ph]) => { c.fillStyle = col; c.beginPath(); c.moveTo(-20, H);
    for (let x = -20; x <= W + 20; x += 20) c.lineTo(x, y - amp * (.5 + .5 * Math.sin(x / 250 + ph))); c.lineTo(W + 20, H); c.closePath(); c.fill(); });
  if (vines > 0) { c.save(); c.globalAlpha = Math.min(1, vines); c.strokeStyle = dark ? 'rgba(0,0,0,.6)' : 'rgba(40,70,24,.85)'; c.lineCap = 'round'; for (let i = 0; i < 10; i++) { const y = 1180 + i * 46, w = 5 + i; c.lineWidth = w; c.setLineDash([w * .6, w * 1.7]);
    c.beginPath(); c.moveTo(-20, y + 20); c.quadraticCurveTo(540, y - 24, W + 20, y + 20); c.stroke(); } c.setLineDash([]); c.restore(); } if (mist > 0) fogBands(t, 760, 1100, mist); }
function bigNum(s, x, y, size, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); txt(s, 0, 0, size, { serif: true, w: 800, col: K.wine }); c.restore(); }
function sprouts(k, t) { for (let i = 0; i < 6; i++) { const kk = pop(k, i * .1, .5); if (kk <= 0) continue; const x = 140 + i * 160, y = 1250 + (i % 2) * 40; c.save(); c.translate(x, y); const z = Math.min(kk, 1.05); c.scale(z, z); c.strokeStyle = '#6a4a2a'; c.lineWidth = 8; c.lineCap = 'round';
  c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -70); c.stroke(); vineLeaf(-16, -78, .22, 0, -.5); vineLeaf(14, -96, .2, 0, .4); c.restore(); } }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!YR) return; const M = YR.au, [mx, my] = M.pt.melbourne, [cx, cy, s] = camEase([[0, 520, 470, .95], [T.aus + .2, mx - 30, my - 20, 3.6]], t), kv = io(seg(t, T.ant - .3, T.ant + .4)), kx = io(seg(t, T.vic - .15, T.vic + .35));
  if (kx < 1) { drawMap(M, s, cx, cy, [['PNG', K.land2, '#8a6a3a', 2], ['IDN', K.land2, '#8a6a3a', 2], ['AUS', K.land, '#8a6a3a', 2.5], ['AUS/Victoria', `rgba(184,134,43,${.1 + .4 * kv})`, `rgba(122,83,32,${.35 + .5 * kv})`, 2.5]]);
    let [x, y] = mapAt(M, 'auc', s, cx, cy); tag('Australia', x, y, pop(t, T.aus - .2, .45) * (1 - io(seg(t, T.aus + .2, T.aus + .6))), true, 40); [x, y] = mapAt(M, 'melbourne', s, cx, cy); disc(x, y, 16 * pop(t, T.mel - .2, .45), { bg: K.wine, ring: K.goldL });
    tag('Melbourne', x - 60, y + 80, pop(t, T.mel - .1, .45) * (1 - kx), true, 34); [x, y] = mapAt(M, 'vic', s, cx, cy); tag('Victoria', x, y - 60, pop(t, T.vic - .5, .45) * (1 - kx), false, 34); }
  if (kx > 0) { const P = YR.yv, s2 = 1.3, qx = 480, qy = 400; c.save(); c.globalAlpha = kx; sea(false); drawMap(P, s2, qx, qy, [['AUS', K.land, '#8a6a3a', 2.5], ['yvz', 'rgba(140,42,79,.45)', 'rgba(94,18,48,.85)', 3]]);
    c.save(); cam(qx, qy, s2); riverLine(['y0', 'y1', 'y2', 'y3', 'y4', 'y5'].map((n) => P.pt[n]), 1, s2, 8); c.restore(); c.restore();
    let [x, y] = mapAt(P, 'melbourne', s2, qx, qy); disc(x, y, 18 * kx, { bg: K.wine, ring: K.goldL }); tag('Melbourne', x - 40, y + 70, kx, true, 34); [x, y] = mapAt(P, 'yvc', s2, qx, qy);
    const kl = pop(t, T.yar - .4, .45); if (kl > 0) [[-60, -40], [50, -60], [-30, 50], [70, 30]].forEach(([a, b], i) => vineLeaf(x + a, y + b, .22 * Math.min(1, kl), 0, i * .7 - 1)); tag('Yarra Valley', x, y + 160, pop(t, T.yar - .3, .45), true, 46); }
  vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); }
function shY1838(t) { valleyHills(t, false, io(seg(t, S.y1838 + .05, T.y38)), 0); calendarPage(540, 600, .6, pop(t, T.y38 - .35, .45), '1838', ''); tag('le prime viti', 540, 380, pop(t, S.y1838 + .1, .45), true, 36); }
function shStop(t) { const kv = 1 - io(seg(t, T.fer - .6, T.fer + .3)); valleyHills(t, false, kv, 0); tag('inizio del Novecento', 540, 420, pop(t, T.nov - .3, .45), true, 36); crossX(540, 1290, 130, pop(t, T.fer - .3, .45)); }
function shRevival(t) { valleyHills(t, false, 0, 0); sprouts(io(seg(t, T.tor - .4, T.ses + .2)), t); calendarPage(540, 600, .5, pop(t, S.revival + .05, .45), 'anni ’60', ''); tag('le vigne tornano', 540, 380, pop(t, T.tor - .2, .45), true, 36); }
function shClimate(t) { valleyHills(t, false, 1, 1.2); thermoM(820, 620, .9, pop(t, S.climate + .05, .45), .32, '#3f86c6'); tag('fresca', 820, 830, pop(t, S.climate + .15, .45), true, 36); tag('tra le zone più fresche d’Australia', 540, 420, pop(t, T.fre - .3, .45), true, 30); }
function shGrapes(t) { bgPaper(t, .12); grapes(300, 760, 1.05 * Math.min(1.05, pop(t, S.grapes + .1, .45)), PN, -.03, 2); tag('Pinot Nero', 300, 1000, pop(t, T.pin - .2, .45), true, 38);
  grapes(780, 760, 1.05 * Math.min(1.05, pop(t, T.cha - .4, .45)), CH, .03, 3); tag('Chardonnay', 780, 1000, pop(t, T.cha - .2, .45), true, 38);
  pie(540, 1250, 120, .69 * io(seg(t, T.ter - .6, T.ter + .1)), pop(t, T.ter - .8, .45), K.wine); tag('più di 2/3 delle vigne', 540, 1410, pop(t, T.ter - .1, .45), false, 30); }
function shSize(t) { valleyHills(t, false, 1, 0); const kp = pop(t, S.size + .05, .45); if (kp > 0) { c.save(); c.fillStyle = `rgba(246,236,212,${.9 * Math.min(1, kp)})`; rr(140, 480, 800, 300, 40); c.fill(); c.restore(); }
  bigNum('≈ 2.800', 540, 600, 130, pop(t, T.ha - .35, .45)); tag('ettari di vigne', 540, 720, pop(t, T.ha + .1, .45), false, 34); }
function shPay(t) { valleyHills(t, true, 1, .6); c.save(); c.globalAlpha = .9; moon(820, 300, 46); c.restore(); for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 70) * W, 100 + rnd(i + 90) * 420, 2.5, 0, 7); c.fill(); }
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(690, 1260, .7, CH[0], CH[1], .5, t); glass(850, 1250, .7, RED[0], RED[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.y1838 - .05, shY1838, 0, 0], [S.stop - .05, shStop, 0, 0], [S.revival - .05, shRevival, 0, 0], [S.climate - .05, shClimate, 0, 0], [S.grapes - .05, shGrapes, 0, 1],
  [S.size - .05, shSize, 0, 0], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
