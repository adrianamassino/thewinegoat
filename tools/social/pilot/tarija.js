/* Reel "Tarija: high-altitude vineyards in Bolivia" (Dec 2026) — uses kit.js, uses art.js. Tarija, Bolivia: vineyards between 1,600 and
   2,150 m; around 80% of Bolivia's wine industry is based in Tarija (Wikipedia: Bolivian wine); vines came with the Spanish, and tradition credits
   Franciscan monks with planting the first vine in Tarija (Wikipedia); at high altitude the sunlight is intense, and Tannat's thicker skin resists
   it (NPR, 15 Oct 2019); singani, the national spirit, is made from Muscat of Alexandria (Wikipedia; NPR; Dec 2026). Maps from Natural Earth
   (public domain); everything else is drawn (no people, no religious symbols, no emblems, no flags, no producer names). */
'use strict';
kitScenes(['hook', 'share', 'history', 'sun', 'singani', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-harvesting-grapes-in-vineyard.webp'], ['map', 'tools/social/pilot/tarijamap.js']]);
let TJ = null; KIT.after = () => { TJ = mapP(window.TARIJAMAP); };
const T = {
  bol: wordT(LI('hook'), 'bolivia', .08), tar: wordT(LI('hook'), 'tarija', .3), vig: wordT(LI('hook'), 'vigne', .4), m16: wordT(LI('hook'), '1600', .6), m21: wordT(LI('hook'), '2150', .8), quo: wordT(LI('hook'), 'quota', .97),
  cuo: wordT(LI('share'), 'cuore', .2), p80: wordT(LI('share'), '80', .75), set: wordT(LI('share'), 'settore', .95),
  pri: wordT(LI('history'), 'prime', .05), spa: wordT(LI('history'), 'spagnoli', .3), tra: wordT(LI('history'), 'tradizione', .6), fra: wordT(LI('history'), 'frati', .85),
  alt: wordT(LI('sun'), 'alta', .05), sol: wordT(LI('sun'), 'sole', .2), tan: wordT(LI('sun'), 'tannat', .6), buc: wordT(LI('sun'), 'buccia', .85),
  mos: wordT(LI('singani'), 'moscato', .2), sin: wordT(LI('singani'), 'singani', .55), naz: wordT(LI('singani'), 'nazionale', .8),
  p2: wordT(LI('pay'), 'sole', .5),
};
const TAN = ['#2a1030', '#0c0410'], MUS = ['#f0d890', '#c09838'], RED = ['#6a1030', '#2a0410'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function bigCard(x, y, w, h, k, fill) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = fill || 'rgba(246,236,212,.94)'; c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 20; rr(-w / 2, -h / 2, w, h, 36); c.fill(); c.restore(); }
function bigNum(s, x, y, size, k, col = K.wine) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); fitTxt(s, 0, 0, size, 860, { serif: true, w: 800, col }); c.restore(); }
function altRuler(x, y0, y1, k, kb) {   // a height scale from 0 to 2,500 m, with the band of the vineyards (1,600–2,150 m)
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const yAt = (m) => lerp(y0, y1, m / 2500); c.fillStyle = 'rgba(246,236,212,.95)'; c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 18; rr(x - 150, y1 - 60, 330, y0 - y1 + 120, 30); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = K.ink; c.lineWidth = 6; c.beginPath(); c.moveTo(x, y0); c.lineTo(x, y1); c.stroke(); [0, 500, 1000, 1500, 2000, 2500].forEach((m) => { const y = yAt(m); c.beginPath(); c.moveTo(x - 16, y); c.lineTo(x + 16, y); c.stroke(); txt(m ? m.toLocaleString('it-IT') : '0', x - 80, y + 2, 26, { w: 800, col: K.bronze }); });
  if (kb > 0) { const ya = yAt(1600), yb = lerp(ya, yAt(2150), Math.min(1, kb)); c.fillStyle = '#6f9a44'; rr(x + 24, yb, 60, ya - yb, 12); c.fill(); for (let i = 0; i < 4; i++) vineLeaf(x + 54, ya - 20 - i * ((ya - yb) / 4), .16, 0, i - 1.5); } c.restore(); }
function heart(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = K.wine; c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 18; c.beginPath(); c.moveTo(0, 60);
  c.bezierCurveTo(-120, -20, -90, -130, 0, -70); c.bezierCurveTo(90, -130, 120, -20, 0, 60); c.fill(); c.restore(); }
function mission(x, y, s, k) {   // an adobe building with an arched door and a small bell gable (no cross)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 16; c.shadowOffsetY = 6; c.fillStyle = '#e8d2b0'; c.fillRect(-200, -150, 400, 150); c.shadowColor = 'transparent';
  c.beginPath(); c.moveTo(-70, -150); c.lineTo(-70, -230); c.quadraticCurveTo(0, -290, 70, -230); c.lineTo(70, -150); c.closePath(); c.fill(); c.fillStyle = '#5a3a28'; rr(-36, -80, 72, 80, [36, 36, 0, 0]); c.fill(); c.fillStyle = '#3a2a20'; rr(-18, -225, 36, 44, [18, 18, 0, 0]); c.fill();
  c.fillStyle = '#c8a070'; c.fillRect(-200, -158, 400, 12); c.restore(); }
function berry(x, y, r, k, thick) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#2a1030'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.fillStyle = '#c8d89a'; c.beginPath(); c.arc(0, 0, r - thick, 0, 7); c.fill();
  c.fillStyle = '#8a6a3a'; [[-.3, .1], [.25, -.15], [.05, .32]].forEach(([a, b]) => { c.beginPath(); c.ellipse(a * r, b * r, r * .09, r * .14, a, 0, 7); c.fill(); }); c.restore(); }
function potStill(x, y, s, k, t) {   // a copper pot still: the pot over a fire, the swan neck, the cooling tank
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 16; c.shadowOffsetY = 6;
  const g = c.createLinearGradient(-120, 0, 120, 0); g.addColorStop(0, '#a85a2a'); g.addColorStop(.5, '#e09858'); g.addColorStop(1, '#8a4a20'); c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, 130, 110, 0, 0, 7); c.fill();
  c.beginPath(); c.moveTo(-40, -100); c.quadraticCurveTo(0, -200, 40, -100); c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = '#b8682e'; c.lineWidth = 18; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -170); c.quadraticCurveTo(100, -230, 230, -90); c.stroke();
  c.fillStyle = '#6a7a8a'; rr(210, -100, 90, 170, 14); c.fill(); c.fillStyle = '#4a4a4a'; c.fillRect(-120, 100, 240, 30); for (let i = 0; i < 5; i++) { c.fillStyle = `rgba(240,${120 + 40 * Math.sin(t * 8 + i)},40,.9)`; c.beginPath(); c.moveTo(-80 + i * 40, 150); c.quadraticCurveTo(-90 + i * 40, 110 - 20 * Math.abs(Math.sin(t * 6 + i)), -70 + i * 40, 100); c.quadraticCurveTo(-60 + i * 40, 130, -80 + i * 40, 150); c.fill(); } c.restore(); }
function clearBottle(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = 'rgba(220,235,245,.9)'; c.strokeStyle = '#7a9aaa'; c.lineWidth = 5;
  c.beginPath(); c.moveTo(-50, 140); c.lineTo(-50, -20); c.quadraticCurveTo(-50, -60, -18, -76); c.lineTo(-18, -150); c.lineTo(18, -150); c.lineTo(18, -76); c.quadraticCurveTo(50, -60, 50, -20); c.lineTo(50, 140); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#5a4a3a'; c.fillRect(-20, -170, 40, 24); c.fillStyle = K.foam; c.fillRect(-42, 10, 84, 70); txt('singani', 0, 46, 22, { w: 800, col: K.wine }); c.restore(); }
function andes(t, dark) { const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, dark ? '#0d1322' : '#c4dcf0'); g.addColorStop(1, dark ? '#2a2438' : '#f6ead0'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = dark ? '#16141c' : '#a89a8a'; c.beginPath(); c.moveTo(-20, 1000); [[80, 640], [240, 760], [420, 560], [600, 740], [780, 600], [980, 720], [1100, 660]].forEach(([x, y]) => c.lineTo(x, y)); c.lineTo(1100, 1000); c.closePath(); c.fill();
  c.fillStyle = dark ? '#121410' : '#b8a074'; c.fillRect(0, 980, W, H - 980); c.save(); c.strokeStyle = dark ? '#0a120a' : '#4f7a2a'; c.lineCap = 'round'; for (let i = 0; i < 9; i++) { const y = 1030 + i * 48, w = 8 + i; c.lineWidth = w; c.setLineDash([w * .7, w * 1.6]); c.beginPath(); c.moveTo(-20, y); c.lineTo(W + 20, y); c.stroke(); } c.setLineDash([]); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!TJ) return; const M = TJ.sa, [sx, sy] = M.pt.sac, [bx, by] = M.pt.bol, [tx, ty] = M.pt.tarija, [cx, cy, s] = camEase([[0, sx, sy, 2.0], [T.bol + .1, bx, by + 20, 3.4], [T.tar + .4, tx + 22, ty + 8, 7]], t);
  const kb = io(seg(t, T.bol - .2, T.bol + .4)), kt = io(seg(t, T.tar - .2, T.tar + .4)); drawMap(M, s, cx, cy, [['land', K.land2, '#8a6a3a', 2.5], ['BOL', `rgba(233,192,108,${.4 + .5 * kb})`, '#6a4518', 3], ['BOL/Tarija', `rgba(140,42,79,${.1 + .7 * kt})`, `rgba(94,18,48,${.3 + .6 * kt})`, 3]]);
  let [x, y] = mapAt(M, 'bol', s, cx, cy); tag('Bolivia', Math.max(180, Math.min(x, 880)), Math.max(640, Math.min(y, 1400)), pop(t, T.bol - .15, .45), false, 38);
  [x, y] = mapAt(M, 'tarija', s, cx, cy); tag('Tarija', Math.max(180, Math.min(x - 160, 880)), Math.min(y + 40, 1420), pop(t, T.tar - .2, .45), true, 46);
  altRuler(880, 1380, 620, pop(t, T.vig - .3, .45), io(seg(t, T.m16 - .3, T.m21 + .3))); tag('1.600 – 2.150 m', 830, 1480, pop(t, T.m21 - .2, .45), true, 32);
  vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); }
function shShare(t) { bgPaper(t, .12); heart(540, 640, 1.6, pop(t, S.share + .03, .45)); tag('il cuore del vino boliviano', 540, 860, pop(t, T.cuo - .2, .45), true, 34);
  const kr = io(seg(t, T.p80 - .5, T.p80 + .4)); if (pop(t, T.p80 - .6, .45) > 0) { c.save(); c.lineWidth = 50; c.strokeStyle = '#e8dcc0'; c.beginPath(); c.arc(540, 1170, 160, 0, 7); c.stroke(); c.strokeStyle = K.wine; c.beginPath(); c.arc(540, 1170, 160, -Math.PI / 2, -Math.PI / 2 + .8 * kr * Math.PI * 2); c.stroke(); c.restore(); }
  bigNum('≈ 80%', 540, 1170, 70, pop(t, T.p80 - .35, .45)); tag('del settore', 540, 1400, pop(t, T.set - .2, .45), false, 32); }
function shHistory(t) { const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, '#cfdce6'); g.addColorStop(1, '#eef0e8'); c.fillStyle = g; c.fillRect(0, 0, W, H); const km = io(seg(t, T.tra - .6, T.tra));
  if (km < 1) { c.save(); c.globalAlpha = 1 - km; c.fillStyle = '#6fa6cc'; c.fillRect(0, 900, W, H - 900); boat(lerp(200, 640, io(seg(t, S.history, T.spa + .6))), 900, 3.2, 0, true); vineLeaf(lerp(200, 640, io(seg(t, S.history, T.spa + .6))) + 70, 820, .25, 0, .3);
    tag('con gli spagnoli', 540, 1180, pop(t, T.spa - .2, .45), true, 36); tag('le prime viti', 540, 420, pop(t, S.history + .15, .45), false, 34); c.restore(); }
  if (km > 0) { c.save(); c.globalAlpha = km; c.fillStyle = '#b8a074'; c.fillRect(0, 1000, W, H - 1000); mission(540, 1000, 1.3, km); for (let i = 0; i < 3; i++) { const x = 200 + i * 340 - (i === 1 ? 0 : 0); if (i === 1) continue; c.strokeStyle = '#6a4a2a'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, 1120); c.lineTo(x, 1040); c.stroke(); vineLeaf(x, 1030, .3, 0, i - 1); }
    tag('secondo la tradizione', 540, 420, pop(t, T.tra - .2, .45), false, 32); tag('i frati francescani', 540, 1260, pop(t, T.fra - .2, .45), true, 36); c.restore(); } }
function shSun(t) { andes(t, false); const ks = pop(t, S.sun + .03, .45); if (ks > 0) { c.save(); c.translate(820, 330); c.strokeStyle = '#f0b43c'; c.lineWidth = 14; c.lineCap = 'round'; for (let i = 0; i < 14; i++) { const an = i / 14 * 6.283 + t * .2; c.beginPath(); c.moveTo(Math.cos(an) * 110 * ks, Math.sin(an) * 110 * ks); c.lineTo(Math.cos(an) * 160 * ks, Math.sin(an) * 160 * ks); c.stroke(); } c.restore(); sun(820, 330, 90 * Math.min(ks, 1.05), t); }
  tag('sole fortissimo', 760, 540, pop(t, T.sol - .2, .45), true, 34); grapes(280, 640, .8 * Math.min(1.05, pop(t, T.tan - .45, .45)), TAN, -.04, 3); tag('Tannat', 280, 860, pop(t, T.tan - .2, .45), true, 40);
  if (pop(t, T.buc - .5, .45) > 0) disc(700, 1150, 220 * Math.min(1.05, pop(t, T.buc - .5, .45)), { bg: '#f6ecd4', ring: '#2a1030' }); berry(700, 1150, 160, pop(t, T.buc - .4, .45), 34); tag('buccia spessa', 700, 1420, pop(t, T.buc - .2, .45), false, 32); }
function shSingani(t) { bgPaper(t, .12); const kd = pop(t, S.singani + .03, .45); if (kd > 0) disc(250, 720, 200 * Math.min(kd, 1.05), { bg: '#f3e2a8', ring: '#c09838' }); grapes(250, 720, .8 * Math.min(1.05, pop(t, S.singani + .1, .45)), MUS, -.04, 4);
  tag('Moscato d’Alessandria', 300, 960, pop(t, T.mos - .2, .45), true, 30); arrowLine(380, 720, 520, 720, io(seg(t, T.mos + .2, T.sin - .4)), K.gold, 10); potStill(660, 760, .8, pop(t, T.sin - .6, .45), t);
  clearBottle(820, 1180, 1.0, pop(t, T.sin - .3, .45)); tag('singani', 820, 1420, pop(t, T.sin - .2, .45), true, 40); tag('il distillato nazionale', 400, 1300, pop(t, T.naz - .2, .45), false, 30); }
function shPay(t) { andes(t, true); c.save(); c.globalAlpha = .9; moon(820, 300, 46); c.restore(); for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 70) * W, 100 + rnd(i + 90) * 420, 2.5, 0, 7); c.fill(); }
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(760, 1260, .85, RED[0], RED[1], .55, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.share - .05, shShare, 0, 1], [S.history - .05, shHistory, 0, 0], [S.sun - .05, shSun, 0, 0], [S.singani - .05, shSingani, 0, 1],
  [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
