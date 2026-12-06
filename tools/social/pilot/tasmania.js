/* Reel "Tasmania: the island of bubbles" (Dec 2026) — uses kit.js, uses art.js. Tasmania, the island south of mainland Australia: the most southerly
   Australian wine region; a cool maritime climate, with westerly winds off the Southern Ocean; one of the first Australian regions planted with
   vines, the source of cuttings for the first vineyards of Victoria and South Australia; about 2,100 ha of vines (2,084 ha); Pinot Noir the most
   planted grape, then Chardonnay; more than 40% of its production is sparkling wine (Wine Australia info sheet 2024, Wikipedia, Dec 2026).
   Map from Natural Earth (public domain); everything else is drawn (no emblems, no flags, no producer names). */
'use strict';
kitScenes(['hook', 'south', 'climate', 'cuttings', 'size', 'pinot', 'bubbles', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-sunglasses-lounging-in-wine-glass.webp'], ['map', 'tools/social/pilot/tasmaniamap.js']]);
let TS = null; KIT.after = () => { TS = mapP(window.TASMANIAMAP); };
const T = {
  sud: wordT(LI('hook'), 'sud', .05), mar: wordT(LI('hook'), 'mare', .3), iso: wordT(LI('hook'), 'isola', .5), tas: wordT(LI('hook'), 'tasmania', .93),
  sud2: wordT(LI('south'), 'sud', .6),
  mar2: wordT(LI('climate'), 'marittimo', .3), ove: wordT(LI('climate'), 'ovest', .45), oce: wordT(LI('climate'), 'oceano', .85),
  pri: wordT(LI('cuttings'), 'prime', .1), tal: wordT(LI('cuttings'), 'talee', .45), vic: wordT(LI('cuttings'), 'victoria', .75), mer: wordT(LI('cuttings'), 'meridionale', .95),
  ha: wordT(LI('size'), '2100', .75),
  pin: wordT(LI('pinot'), 'pinot', .5), cha: wordT(LI('pinot'), 'chardonnay', .9),
  bol: wordT(LI('bubbles'), 'bollicine', .45), p40: wordT(LI('bubbles'), '40', .7), spu: wordT(LI('bubbles'), 'spumante', .95),
  p2: wordT(LI('pay'), 'bollicine', .85),
};
const PN = ['#4a2a4e', '#160a1c'], CH = ['#eef0b0', '#b8b050'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function pie(x, y, r, v, k, col) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  c.fillStyle = '#efe4c8'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.shadowColor = 'transparent'; if (v > 0) { c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * v); c.closePath(); c.fill(); }
  c.strokeStyle = K.foam; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); c.restore(); }
function numDisc(x, y, n, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.35)'; c.shadowBlur = 16; c.shadowOffsetY = 5;
  c.fillStyle = K.wine; c.beginPath(); c.arc(0, 0, 40, 0, 7); c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = K.goldL; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, 33, 0, 7); c.stroke(); txt(n, 0, 3, 46, { serif: true, w: 800, col: K.foam }); c.restore(); }
function vRows(y0, y1, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#a9bd7c'); g.addColorStop(1, '#7f9a52'); c.fillStyle = g; rr(60, y0, 960, y1 - y0, 28); c.fill();
  c.save(); rr(60, y0, 960, y1 - y0, 28); c.clip(); c.strokeStyle = 'rgba(52,84,30,.75)'; c.lineCap = 'round'; for (let i = -12; i <= 12; i++) { c.lineWidth = 7; c.setLineDash([3, 15]); c.beginPath(); c.moveTo(540 + i * 14, y0 - 10); c.lineTo(540 + i * 120, y1 + 20); c.stroke(); } c.setLineDash([]); c.restore(); c.restore(); }
function westWind(t, k, x0, y0, len) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.lineCap = 'round';
  for (let i = 0; i < 4; i++) { const y = y0 + i * 130, l = len * Math.min(1, k); c.beginPath(); for (let s = 0; s <= l; s += 8) { const w = 10 * Math.sin(s / 30 - t * 5 + i); s ? c.lineTo(x0 + s, y + w) : c.moveTo(x0, y + w); }
    c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 15; c.stroke(); c.strokeStyle = '#5f9cc6'; c.lineWidth = 7; c.stroke(); c.fillStyle = '#5f9cc6'; c.beginPath(); c.moveTo(x0 + l + 24, y); c.lineTo(x0 + l - 6, y - 16); c.lineTo(x0 + l - 6, y + 16); c.closePath(); c.fill(); } c.restore(); }
function curveArrow(x0, y0, x1, y1, k, bend) { if (k <= 0) return; const mx = (x0 + x1) / 2 + bend, my = (y0 + y1) / 2 - Math.abs(bend) * .6, pts = []; for (let i = 0; i <= 30; i++) { const u = i / 30 * Math.min(1, k); pts.push([(1 - u) * (1 - u) * x0 + 2 * u * (1 - u) * mx + u * u * x1, (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * my + u * u * y1]); }
  c.save(); c.lineCap = 'round'; c.strokeStyle = 'rgba(255,250,235,.95)'; c.lineWidth = 16; c.beginPath(); pts.forEach(([a, b], i) => i ? c.lineTo(a, b) : c.moveTo(a, b)); c.stroke(); c.strokeStyle = K.wine; c.lineWidth = 8; c.stroke();
  const [ax, ay] = pts[pts.length - 1], [bx, by] = pts[pts.length - 2], an = Math.atan2(ay - by, ax - bx); c.translate(ax, ay); c.rotate(an); c.fillStyle = K.wine; c.beginPath(); c.moveTo(14, 0); c.lineTo(-14, -14); c.lineTo(-14, 14); c.closePath(); c.fill(); c.restore(); return [ax, ay]; }
function nightIsland(t) { const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, '#0d1322'); g.addColorStop(1, '#25304a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 70) * W, 100 + rnd(i + 90) * 420, 2.5, 0, 7); c.fill(); } c.save(); c.globalAlpha = .9; moon(300, 320, 46); c.restore();
  c.fillStyle = '#1a2a40'; c.fillRect(0, 980, W, H - 980); c.save(); c.globalAlpha = .3; c.strokeStyle = '#ffffff'; c.lineWidth = 3; for (let i = 0; i < 9; i++) { const y = 1010 + i * 60; c.beginPath(); for (let x = -20; x <= W + 20; x += 24) { const yy = y + Math.sin(x * .02 + t * 1.5 + i) * 5; x < 0 ? c.moveTo(x, yy) : c.lineTo(x, yy); } c.stroke(); } c.restore();
  c.fillStyle = '#121a14'; c.beginPath(); c.moveTo(380, 985); c.bezierCurveTo(500, 880, 700, 860, 860, 900); c.bezierCurveTo(960, 930, 1040, 960, 1100, 985); c.closePath(); c.fill(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!TS) return; const M = TS.au, [cx, cy, s] = camEase([[0, 520, 470, .95], [T.mar - .6, 760, 760, 3.2]], t), kt = io(seg(t, T.iso - .3, T.iso + .4));
  drawMap(M, s, cx, cy, [['PNG', K.land2, '#8a6a3a', 2], ['IDN', K.land2, '#8a6a3a', 2], ['AUS', K.land, '#8a6a3a', 2.5], ['AUS/Tasmania', `rgba(140,42,79,${.1 + .4 * kt})`, `rgba(122,83,32,${.4 + .5 * kt})`, 2]]);
  let [x, y] = mapAt(M, 'auc', s, cx, cy); tag('Australia', x, y, pop(t, .4, .45) * (1 - io(seg(t, T.mar - .6, T.mar - .2))), true, 40);
  [x, y] = mapAt(M, 'bass', s, cx, cy); tag('mare', x - 60, y, pop(t, T.mar - .1, .45), false, 32); [x, y] = mapAt(M, 'tas', s, cx, cy); tag('Tasmania', x, y + 190, pop(t, T.tas - .35, .45), true, 46);
  vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); }
function tasMap(t, s, cx, cy) { sea(false); drawMap(TS.ta, s, cx, cy, [['AUS', K.land, '#8a6a3a', 2.5]]); }
function shSouth(t) { if (!TS) { sea(false); return; } tasMap(t, 1.3, 500, 820); const ka = pop(t, T.sud2 - .5, .45);
  if (ka > 0) { c.save(); c.globalAlpha = Math.min(1, ka); arrowLine(540, 1140, 540, 1140 + 260 * Math.min(1, ka), 1, '#fffaf0', 30); arrowLine(540, 1140, 540, 1140 + 260 * Math.min(1, ka), 1, K.wine, 16); c.restore(); }
  tag('la più a sud dell’Australia', 540, 1460, pop(t, T.sud2 - .2, .45), true, 34); vignette(); tag('Tasmania', 540, 420, pop(t, S.south + .05, .45), true, 42); }
function shClimate(t) { if (!TS) { sea(false); return; } tasMap(t, 1.3, 500, 820); westWind(t, io(seg(t, T.ove - .4, T.ove + .5)), 20, 640, 330);
  tag('Oceano Antartico', 220, 1330, pop(t, T.oce - .25, .45), true, 34); tag('fresco e marittimo', 540, 420, pop(t, S.climate + .08, .45), true, 38); tag('ovest', 160, 560, pop(t, T.ove - .1, .45), false, 30); vignette(); }
function shCuttings(t) { sea(false); if (!TS) return; const M = TS.au, cx = 690, cy = 700, s = 2.0, kv = io(seg(t, T.vic - .4, T.vic + .2)), ks = io(seg(t, T.mer - .4, T.mer + .2));
  drawMap(M, s, cx, cy, [['AUS', K.land, '#8a6a3a', 2.5], ['AUS/Victoria', `rgba(184,134,43,${.08 + .35 * kv})`, 'rgba(122,83,32,.5)', 2], ['AUS/South Australia', `rgba(184,134,43,${.08 + .35 * ks})`, 'rgba(122,83,32,.5)', 2], ['AUS/Tasmania', 'rgba(140,42,79,.4)', '#8a6a3a', 2]]);
  const [tx, ty] = mapAt(M, 'launceston', s, cx, cy), [mx, my] = mapAt(M, 'melbourne', s, cx, cy), [ax, ay] = mapAt(M, 'adelaide', s, cx, cy);
  const e1 = curveArrow(tx, ty - 10, mx + 10, my + 30, io(seg(t, T.tal - .3, T.vic)), -60), e2 = curveArrow(tx - 10, ty, ax + 30, ay + 20, io(seg(t, T.vic - .1, T.mer)), 120);
  if (e1) vineLeaf(e1[0] + 30, e1[1] - 30, .22, 0, .3); if (e2) vineLeaf(e2[0] + 30, e2[1] - 30, .22, 0, -.3);
  tag('Victoria', mx + 40, my - 90, pop(t, T.vic - .2, .45), true, 32); tag('Australia Meridionale', ax, ay - 90, pop(t, T.mer - .2, .45), true, 32); tag('talee', tx + 120, ty + 60, pop(t, T.tal - .2, .45), false, 30);
  vignette(); tag('tra le prime viti d’Australia', 540, 1460, pop(t, T.pri - .1, .45) * (1 - io(seg(t, T.tal - .3, T.tal))), false, 30); }
function shSize(t) { bgPaper(t, .12); vRows(1080, 1400, pop(t, S.size + .05, .45)); const kn = pop(t, T.ha - .35, .45);
  if (kn > 0) { c.save(); c.translate(540, 600); const z = Math.min(kn, 1.05); c.scale(z, z); txt('≈ 2.100', 0, 0, 160, { serif: true, w: 800, col: K.wine }); c.restore(); } tag('ettari di vigne', 540, 760, pop(t, T.ha + .1, .45), false, 38); }
function shPinot(t) { bgPaper(t, .12); grapes(330, 760, 1.15 * Math.min(1.05, pop(t, S.pinot + .1, .45)), PN, -.03, 3); numDisc(180, 560, '1', pop(t, T.pin - .2, .45)); tag('Pinot Nero', 330, 1020, pop(t, T.pin - .2, .45), true, 40);
  grapes(780, 800, .95 * Math.min(1.05, pop(t, T.cha - .4, .45)), CH, .03, 4); numDisc(640, 620, '2', pop(t, T.cha - .2, .45)); tag('Chardonnay', 780, 1020, pop(t, T.cha - .2, .45), true, 40); tag('le uve più coltivate', 540, 420, pop(t, S.pinot + .08, .45), true, 34); }
function shBubbles(t) { bgPaper(t, .12); { const kd = pop(t, S.bubbles + .05, .45); if (kd > 0) disc(320, 790, 275 * Math.min(kd, 1.05), { bg: '#b9d0e0', ring: '#5f8fb0' }); } flute(330, 860, 1.2, pop(t, S.bubbles + .1, .45), t); pie(780, 760, 170, .4 * io(seg(t, T.p40 - .5, T.p40 + .05)), pop(t, T.bol, .45), '#d9b44a');
  tag('bollicine', 330, 1180, pop(t, T.bol - .2, .45), true, 40); tag('più del 40% è spumante', 780, 980, pop(t, T.p40, .45), false, 32); }
function shPay(t) { nightIsland(t); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); flute(820, 1230, .75, 1, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.south - .05, shSouth, 0, 0], [S.climate - .05, shClimate, 0, 0], [S.cuttings - .05, shCuttings, 0, 0], [S.size - .05, shSize, 0, 1], [S.pinot - .05, shPinot, 0, 1],
  [S.bubbles - .05, shBubbles, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
