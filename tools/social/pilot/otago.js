/* Reel "Central Otago: Pinot Noir from the deep south" (Dec 2026) — uses kit.js, uses art.js. Central Otago, New Zealand's South Island: among
   the southernmost wine regions in the world; the country's only true continental climate, with large daily and seasonal swings; mountains
   up to about 3,700 m shield it from the sea; vineyards at about 300 m on average; free-draining schist soils, irrigation generally
   essential; Pinot Noir over 80% of plantings; the first vines were planted by a French gold miner during the Otago gold rush of the 1860s
   (Wikipedia "Central Otago wine region", Dec 2026). Map from Natural Earth (public domain); everything else is drawn (no emblems, no flags,
   no producer names, no portraits). */
'use strict';
kitScenes(['hook', 'climate', 'mountains', 'altitude', 'schist', 'pinot', 'gold', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-riding-scooter-with-grape-basket.webp'], ['map', 'tools/social/pilot/otagomap.js']]);
let OT = null; KIT.after = () => { OT = mapP(window.OTAGOMAP); };
const T = {
  nz: wordT(LI('hook'), 'zelanda', .1), sud: wordT(LI('hook'), 'sud', .6), ot: wordT(LI('hook'), 'otago', .95),
  con: wordT(LI('climate'), 'continentale', .4), sba: wordT(LI('climate'), 'sbalzi', .55), gio: wordT(LI('climate'), 'giorno', .7), not: wordT(LI('climate'), 'notte', .8), sta: wordT(LI('climate'), 'stagioni', .95),
  m37: wordT(LI('mountains'), '3700', .35), rip: wordT(LI('mountains'), 'riparano', .6), mar: wordT(LI('mountains'), 'mare', .95),
  med: wordT(LI('altitude'), 'media', .4), m300: wordT(LI('altitude'), '300', .8),
  sci: wordT(LI('schist'), 'scisto', .3), dre: wordT(LI('schist'), 'drenano', .5), irr: wordT(LI('schist'), 'lirrigazione', .95),
  p80: wordT(LI('pinot'), '80', .3), pn: wordT(LI('pinot'), 'noir', .95),
  cer: wordT(LI('gold'), 'cercatore', .35), fra: wordT(LI('gold'), 'francese', .5), cor: wordT(LI('gold'), 'corsa', .65), ott: wordT(LI('gold'), 'dellottocento', .95),
  p2: wordT(LI('pay'), 'montagne', .9),
};
const PN = ['#4a3a6a', '#1a1230'], RED = ['#a83a4a', '#5a1424'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
function basin(t, o = {}) {   // a dry inland basin: snowy ranges behind, a blue lake, terraces of vines on brown schist hills
  const dark = o.dark; const g = c.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, dark ? '#121a2a' : '#cfe0ee'); g.addColorStop(1, dark ? '#262c40' : '#f2ead8'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = dark ? '#262c3e' : '#8a8c96'; c.beginPath(); c.moveTo(-20, 820); [[60, 560], [180, 680], [300, 500], [440, 660], [560, 520], [700, 690], [820, 540], [960, 680], [1100, 580], [1100, 840], [-20, 840]].forEach(([x, y]) => c.lineTo(x, y)); c.closePath(); c.fill();
  c.fillStyle = dark ? 'rgba(230,236,246,.5)' : '#fbfaf6'; [[60, 560], [300, 500], [560, 520], [820, 540], [1100, 580]].forEach(([x, y]) => { c.beginPath(); c.moveTo(x - 44, y + 56); c.lineTo(x, y); c.lineTo(x + 44, y + 56); c.lineTo(x + 18, y + 46); c.lineTo(x, y + 60); c.lineTo(x - 18, y + 46); c.closePath(); c.fill(); });
  c.fillStyle = dark ? '#2a2630' : '#b49a76'; c.beginPath(); c.moveTo(-20, 900); c.bezierCurveTo(200, 760, 420, 800, 600, 860); c.bezierCurveTo(780, 920, 940, 800, 1100, 820); c.lineTo(1100, 1000); c.lineTo(-20, 1000); c.closePath(); c.fill();
  const lk = c.createLinearGradient(0, 960, 0, 1060); lk.addColorStop(0, dark ? '#1a2a40' : '#5aa0c8'); lk.addColorStop(1, dark ? '#122030' : '#3a80b0'); c.fillStyle = lk; c.beginPath(); c.ellipse(300, 1010, 420, 50, 0, 0, 7); c.fill();
  const hill = new Path2D('M380,1500 L380,1100 C520,980 700,960 860,1000 C960,1030 1040,1040 1100,1050 L1100,1500 Z'); c.fillStyle = dark ? '#1c2030' : '#c4a878'; c.fill(hill); c.save(); c.clip(hill);
  c.strokeStyle = dark ? 'rgba(150,170,110,.35)' : '#5f7e36'; c.lineWidth = 9; c.lineCap = 'round'; c.setLineDash([2, 18]); for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(380, 1080 + i * 40); c.bezierCurveTo(600, 1000 + i * 40, 820, 1020 + i * 40, 1100, 1060 + i * 38); c.stroke(); } c.restore(); c.setLineDash([]);
  c.fillStyle = dark ? '#181c28' : '#b8a070'; c.fillRect(-20, 1060, 420, 440); }
function schistBlock(x0, y0, w, h, k, t) {   // schist in section: thin silvery layers with glints of mica
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = '#8e8c90'; rr(x0, y0, w, h, 26); c.fill(); c.save(); rr(x0, y0, w, h, 26); c.clip();
  for (let i = 0; i < 16; i++) { c.fillStyle = i % 2 ? '#a4a2a8' : '#7c7a82'; c.beginPath(); c.moveTo(x0, y0 + i * h / 14); for (let x = x0; x <= x0 + w; x += 30) c.lineTo(x, y0 + i * h / 14 + 10 * Math.sin(x / 60 + i) + (x - x0) * .08); c.lineTo(x0 + w, y0 + h); c.lineTo(x0, y0 + h); c.closePath(); c.fill(); }
  for (let i = 0; i < 40; i++) { const gl = .5 + .5 * Math.sin(t * 3 + i * 1.7); c.fillStyle = `rgba(255,255,255,${.5 * gl})`; c.beginPath(); c.ellipse(x0 + rnd(i + 3) * w, y0 + rnd(i + 7) * h, 7, 2.5, .2, 0, 7); c.fill(); } c.restore(); c.restore(); }
function drops(x0, x1, y0, y1, t, k, col = '#5aa0d8') { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = col; for (let i = 0; i < 12; i++) { const p = (t * .6 + rnd(i)) % 1, x = lerp(x0, x1, rnd(i + 9)), y = lerp(y0, y1, p);
  c.beginPath(); c.moveTo(x, y - 14); c.quadraticCurveTo(x + 10, y, x, y + 8); c.quadraticCurveTo(x - 10, y, x, y - 14); c.fill(); } c.restore(); }
function pie(x, y, r, v, k, col) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  c.fillStyle = '#efe4c8'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.shadowColor = 'transparent'; if (v > 0) { c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * v); c.closePath(); c.fill(); }
  c.strokeStyle = K.foam; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); c.restore(); }
function goldPan(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.rotate(Math.sin(t * 2) * .08); c.shadowColor = 'rgba(40,25,5,.35)'; c.shadowBlur = 20; c.shadowOffsetY = 8;
  c.fillStyle = '#7a6a5a'; c.beginPath(); c.ellipse(0, 0, 220, 70, 0, 0, 7); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = '#5a4e44'; c.beginPath(); c.ellipse(0, -6, 180, 50, 0, 0, 7); c.fill(); c.fillStyle = '#9a8a74'; c.beginPath(); c.ellipse(0, -2, 140, 34, 0, 0, 7); c.fill(); c.restore();
  for (let i = 0; i < 5; i++) nugget(x - 80 * s + i * 40 * s, y - 6 * s + (i % 2) * 10 * s, .32 * s, k, t + i); }
function sprout(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = '#6a4a2c'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -90); c.stroke(); vineLeaf(-22, -96, .24, 0, -.5); vineLeaf(22, -108, .24, 0, .5); c.restore(); }
function popGlass(x, y, s, k, cols, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); glass(0, 0, s, cols[0], cols[1], .5, t); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!OT) return; const M = OT.nz, [cx, cy, s] = camEase([[0, 540, 600, .95], [T.sud - .2, 420, 760, 1.25]], t), ko = io(seg(t, T.ot - .6, T.ot + .2));
  drawMap(M, s, cx, cy, [['NZL', K.land, '#8a6a3a', 2.5], ['NZL/Otago', `rgba(94,18,48,${.08 + .4 * ko})`, `rgba(94,18,48,${.25 + .6 * ko})`, 3]]);
  let [x, y] = atMap(560, 420, s, cx, cy); tag('Nuova Zelanda', x, y, pop(t, T.nz - .2, .45) * (1 - io(seg(t, T.sud - .3, T.sud + .2))), true, 34); [x, y] = mapAt(M, 'queenstown', s, cx, cy);
  pin(x + 40, y, pop(t, T.ot - .4, .45)); tag('Central Otago', x + 40, y - 100, pop(t, T.ot - .3, .45), true, 36); vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 92); }
function shClimate(t) { const g = c.createLinearGradient(0, 0, W, 0); g.addColorStop(0, '#f6e2a8'); g.addColorStop(.5, '#f6e2a8'); g.addColorStop(.5, '#20283c'); g.addColorStop(1, '#20283c'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  sun(270, 560, 90, t); thermoM(270, 980, .85, pop(t, S.climate + .05, .45), .85, '#d0302a'); const kn = pop(t, T.not - .4, .45); if (kn > 0) { c.save(); c.globalAlpha = Math.min(1, kn); moon(810, 560, 80); for (let i = 0; i < 8; i++) snowflake(680 + rnd(i) * 260, 700 + rnd(i + 2) * 200, 10, .9); c.restore(); }
  thermoM(810, 980, .85, kn, .85 - .7 * io(seg(t, T.not - .3, T.not + .6)), '#6aa8e0'); const pg = c.createLinearGradient(0, 1250, 0, 1420); pg.addColorStop(0, 'rgba(246,236,212,0)'); pg.addColorStop(1, K.paper); c.fillStyle = pg; c.fillRect(0, 1250, W, H - 1250);
  tag('clima continentale', 540, 1300, pop(t, T.con - .3, .45), true, 36); tag('giorno · notte · stagioni', 540, 1400, pop(t, T.sta - .4, .45), false, 30); }
function shMountains(t) { const g = c.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, '#cfe0ee'); g.addColorStop(1, '#f2ead8'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const sg = c.createLinearGradient(0, 1000, 0, H); sg.addColorStop(0, '#7fb0c8'); sg.addColorStop(1, '#4f8aa8'); c.fillStyle = sg; c.fillRect(-20, 1000, 260, H - 1000);
  const km = pop(t, S.mountains + .05, .5); if (km > 0) { c.save(); c.globalAlpha = Math.min(1, km); c.fillStyle = '#7a7c86'; c.beginPath(); c.moveTo(200, 1040); c.lineTo(320, 700); c.lineTo(420, 820); c.lineTo(520, 560); c.lineTo(640, 780); c.lineTo(720, 700); c.lineTo(800, 1040); c.closePath(); c.fill();
    c.fillStyle = '#fbfaf6'; [[320, 700], [520, 560], [720, 700]].forEach(([x, y]) => { c.beginPath(); c.moveTo(x - 50, y + 70); c.lineTo(x, y); c.lineTo(x + 50, y + 70); c.closePath(); c.fill(); }); c.restore(); }
  c.fillStyle = '#c4a878'; c.fillRect(780, 1000, 320, 500); c.strokeStyle = '#5f7e36'; c.lineWidth = 8; c.lineCap = 'round'; c.setLineDash([2, 16]); for (let i = 0; i < 8; i++) { c.beginPath(); c.moveTo(800, 1040 + i * 50); c.lineTo(1100, 1030 + i * 52); c.stroke(); } c.setLineDash([]);
  c.fillStyle = '#b8a070'; c.fillRect(200, 1040, 600, 460); const kw = io(seg(t, T.rip - .4, T.mar)); if (kw > 0) { c.save(); c.strokeStyle = '#2f6f9f'; c.lineWidth = 10; c.lineCap = 'round'; for (let i = 0; i < 3; i++) { const y = 820 + i * 70, x1 = lerp(40, 300, kw); c.beginPath(); c.moveTo(40, y); c.lineTo(x1, y); c.stroke(); } c.restore(); crossX(330, 890, 60, pop(t, T.mar - .3, .4)); }
  tag('fino a 3.700 m', 520, 480, pop(t, T.m37 - .3, .45), true, 34); tag('mare', 120, 1120, pop(t, T.mar - .4, .45), true, 32); tag('vigne', 940, 960, pop(t, S.mountains + .3, .45), false, 30);
  fadeB(1380, 1500); tag(TX.mountains, 540, 1460, pop(t, T.mar, .45), true, 32); }
function shAltitude(t) { basin(t); const k = pop(t, S.altitude + .05, .45); if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = K.bronze; c.lineWidth = 6; c.setLineDash([14, 10]); c.beginPath(); c.moveTo(100, 1080); c.lineTo(1000, 1080); c.stroke(); c.restore(); }
  tag('≈ 300 m', 720, 1180, pop(t, T.m300 - .3, .45), true, 40); tag(TX.altitude, 540, 1440, pop(t, T.m300, .45), true, 32); }
function shSchist(t) { bgPaper(t, .12); schistBlock(90, 760, 900, 480, pop(t, S.schist + .05, .45), t); sprout(300, 760, 1.1, pop(t, S.schist + .2, .4)); sprout(540, 760, 1.1, pop(t, S.schist + .3, .4)); sprout(780, 760, 1.1, pop(t, S.schist + .4, .4));
  drops(140, 940, 800, 1220, t, io(seg(t, T.dre - .4, T.dre + .3))); const ki = pop(t, T.irr - .6, .45); if (ki > 0) { c.save(); c.globalAlpha = Math.min(1, ki); c.strokeStyle = '#2a2a2a'; c.lineWidth = 10; c.beginPath(); c.moveTo(60, 720); c.lineTo(1020, 720); c.stroke(); c.restore();
    drops(200, 880, 726, 756, t * 1.5, ki, '#3a90d0'); } tag('scisto', 540, 1000, pop(t, T.sci - .2, .45), true, 40); tag('irrigazione', 540, 640, pop(t, T.irr - .3, .45), true, 34); }
function shPinot(t) { bgPaper(t, .12); grapes(320, 840, 1.15 * Math.min(1.05, pop(t, S.pinot + .05, .45)), PN, .04, 4); pie(770, 840, 210, .8 * io(seg(t, S.pinot + .2, T.p80 + .4)), pop(t, S.pinot + .1, .45), K.wine);
  tag('> 80%', 770, 1100, pop(t, T.p80 - .2, .45), true, 40); tag('Pinot Noir', 320, 1080, pop(t, T.pn - .3, .45), true, 44); }
function shGold(t) { bgPaper(t, .12); goldPan(540, 760, 1.15, pop(t, S.gold + .05, .45), t); tag('cercatore d’oro francese', 540, 560, pop(t, T.fra - .3, .45), true, 32);
  for (let i = 0; i < 4; i++) sprout(240 + i * 200, 1160, 1.0, pop(t, S.gold + .1 + i * .1, .4)); c.fillStyle = '#c8b48a'; c.fillRect(120, 1160, 840, 26); tag('corsa all’oro · anni 1860', 540, 1290, pop(t, T.ott - .5, .45), true, 30); }
function shPay(t) { basin(t, { dark: true }); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(760, 1250, .8, RED[0], RED[1], .5, t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.climate - .05, shClimate, 0, 1], [S.mountains - .05, shMountains, 0, 1], [S.altitude - .05, shAltitude, 0, 1], [S.schist - .05, shSchist, 0, 1], [S.pinot - .05, shPinot, 0, 1],
  [S.gold - .05, shGold, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
