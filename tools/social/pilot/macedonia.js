/* Reel "North Macedonia: the land of the black stallion" (Dec 2026) — uses kit.js, uses art.js. The name Vranec means "black stallion";
   it covers about 10,800 ha in North Macedonia, the world's biggest grower; it is the offspring of Kratošija (aka Primitivo) and Duljenga
   (Jancis Robinson: North Macedonia, a new wine story); it claims Montenegro as its birthplace; 24,600 of the 28,213 vineyard ha are in the
   Vardar river valley; summer days climb above 40 °C and drop by 15–20 °C overnight (Falstaff: North Macedonia, Balkan wine zenith); the
   hottest and driest part of the Balkans; the Ottomans ruled for five centuries, suppressing wine; Stanušina, the only genuinely indigenous grape
   in commercial production, 290 ha (Jancis Robinson). Maps from Natural Earth (public domain; the Vardar is the line Natural Earth names
   "Treska", alternate name Vardar); the horse is a drawing; no people, no religious symbols (a full moon, never a crescent), no emblems, no flags,
   no coats of arms, no producer names. */
'use strict';
kitScenes(['hook', 'where', 'parent', 'vardar', 'heat', 'night', 'ottoman', 'stanusina', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-sunglasses-lounging-in-wine-glass.webp'], ['map', 'tools/social/pilot/macedoniamap.js']]);
let MK = null; KIT.after = () => { MK = mapP(window.MACEDONIAMAP); };
const T = {
  mac: wordT(LI('hook'), 'macedonia', .1), uva: wordT(LI('hook'), 'rossa', .4), sig: wordT(LI('hook'), 'significa', .6), sta: wordT(LI('hook'), 'stallone', .75), vra: wordT(LI('hook'), 'vranec', .97),
  mon: wordT(LI('where'), 'montenegro', .3), qui: wordT(LI('where'), 'qui', .55), piu: wordT(LI('where'), 'più', .75), h11: wordT(LI('where'), '11000', .9),
  dna: wordT(LI('parent'), 'dna', .1), gen: wordT(LI('parent'), 'genitori', .45), kra: wordT(LI('parent'), 'kratošija', .65), pri: wordT(LI('parent'), 'primitivo', .95),
  nov: wordT(LI('vardar'), 'nove', .15), val: wordT(LI('vardar'), 'valle', .6), var: wordT(LI('vardar'), 'vardar', .95),
  cal: wordT(LI('heat'), 'caldo', .3), bal: wordT(LI('heat'), 'balcani', .55), g40: wordT(LI('heat'), '40', .9),
  not: wordT(LI('night'), 'notte', .15), sce: wordT(LI('night'), 'scendere', .6), g15: wordT(LI('night'), '15', .8),
  sec: wordT(LI('ottoman'), 'secoli', .25), ott: wordT(LI('ottoman'), 'ottomani', .5), ost: wordT(LI('ottoman'), 'ostacolato', .95),
  aut: wordT(LI('stanusina'), 'autoctona', .3), stn: wordT(LI('stanusina'), 'stanušina', .75), h29: wordT(LI('stanusina'), '290', .9),
  p2: wordT(LI('pay'), 'stallone', .4),
};
const VRA = ['#2a0e24', '#0a0208'], KRA = ['#4a1830', '#1a0610'], STA = ['#a83a4a', '#5a1420'], RED = ['#7a0a24', '#2c0410'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function bigCard(x, y, w, h, k, fill) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = fill || 'rgba(246,236,212,.94)'; c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 20; rr(-w / 2, -h / 2, w, h, 36); c.fill(); c.restore(); }
function bigNum(s, x, y, size, k, col = K.wine) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); fitTxt(s, 0, 0, size, 860, { serif: true, w: 800, col }); c.restore(); }
function horseHead(x, y, s, k, col = '#14080e') {   // a black horse's head in profile, facing right, with its mane
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = col;
  c.beginPath(); c.moveTo(-95, 150); c.bezierCurveTo(-120, 60, -100, -40, -52, -112); c.lineTo(-48, -178); c.lineTo(-14, -124); c.bezierCurveTo(30, -112, 60, -80, 86, -24);
  c.bezierCurveTo(104, 12, 132, 36, 134, 60); c.bezierCurveTo(136, 88, 110, 100, 84, 92); c.bezierCurveTo(60, 86, 40, 70, 22, 64); c.bezierCurveTo(6, 72, 4, 100, 24, 150); c.closePath(); c.fill();
  c.strokeStyle = col; c.lineWidth = 16; c.lineCap = 'round'; for (let i = 0; i < 6; i++) { const a = -110 + i * 42; c.beginPath(); c.moveTo(-70 - i * 6, a); c.quadraticCurveTo(-118 - i * 4, a + 18, -112 - i * 3, a + 44); c.stroke(); }
  c.fillStyle = '#f6ecd4'; c.beginPath(); c.arc(32, -50, 8, 0, 7); c.fill(); c.fillStyle = '#3a2a30'; c.beginPath(); c.ellipse(116, 62, 7, 4, .5, 0, 7); c.fill(); c.restore(); }
function fullMoon(x, y, r) { c.save(); const g = c.createRadialGradient(x, y, r * .6, x, y, r * 2.4); g.addColorStop(0, 'rgba(250,240,200,.35)'); g.addColorStop(1, 'rgba(250,240,200,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r * 2.4, 0, 7); c.fill();
  c.fillStyle = '#f1e7c4'; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.fillStyle = 'rgba(200,188,150,.6)'; [[-.3, -.2, .22], [.25, .15, .16], [-.05, .35, .12]].forEach(([a, b, q]) => { c.beginPath(); c.arc(x + a * r, y + b * r, q * r, 0, 7); c.fill(); }); c.restore(); }
function dryGround(y, k) { c.fillStyle = '#d8b47a'; c.fillRect(0, y, W, H - y); if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = '#9a7446'; c.lineWidth = 5; c.lineCap = 'round';
  for (let i = 0; i < 14; i++) { let px = rnd(i) * W, py = y + 40 + rnd(i + 3) * (H - y - 80); c.beginPath(); c.moveTo(px, py); for (let j = 0; j < 4; j++) { px += (rnd(i * 7 + j) - .5) * 120; py += (rnd(i * 5 + j) - .3) * 60; c.lineTo(px, py); } c.stroke(); } c.restore(); }
function heatWaves(y, t, k) { if (k <= 0) return; c.save(); c.globalAlpha = .5 * Math.min(1, k); c.strokeStyle = '#f0a040'; c.lineWidth = 6; c.lineCap = 'round'; for (let i = 0; i < 5; i++) { const x = 160 + i * 190, off = (t * 60 + i * 30) % 80;
  c.beginPath(); for (let j = 0; j <= 10; j++) { const yy = y - j * 18 - off, xx = x + Math.sin(j * .9 + t * 4) * 12; j ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); } c.restore(); }
function vineDot(x, y, k) { if (k <= 0) return; const z = Math.min(1.05, k); c.save(); c.translate(x, y); c.scale(z, z); c.fillStyle = '#5e8a32'; c.beginPath(); c.arc(0, -6, 9, 0, 7); c.fill(); c.fillStyle = '#4a2a40'; c.beginPath(); c.arc(4, 4, 5, 0, 7); c.fill(); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!MK) return; const M = MK.bk, [mx, my] = M.pt.mkd, [cx, cy, s] = camEase([[0, ...M.pt.cam0, 1.41], [T.mac + .2, mx, my + 22, 3.22]], t);
  const km = io(seg(t, T.mac - .3, T.mac + .4)); drawMap(M, s, cx, cy, [['land', K.land2, '#8a6a3a', 2.5], ['MKD', `rgba(140,42,79,${.2 + .35 * km})`, 'rgba(94,18,48,.95)', 3 + 2 * km]]);
  let [x, y] = mapAt(M, 'mkd', s, cx, cy); tag('Macedonia del Nord', Math.max(260, Math.min(x, 820)), y - 20, pop(t, T.mac - .1, .45), true, 40);
  const kh = pop(t, T.sta - .45, .45); if (kh > 0) disc(300, 1230, 200 * Math.min(1.05, kh), { bg: '#f6ecd4', ring: K.gold }); horseHead(290, 1240, .95, kh); tag('«stallone nero»', 300, 1470, pop(t, T.sta - .2, .45), false, 32);
  const kv = pop(t, T.vra - .45, .45); if (kv > 0) disc(800, 1230, 200 * Math.min(1.05, kv), { bg: '#e8d0dc', ring: '#2a0e24' }); grapes(800, 1230, .8 * Math.min(1.05, kv), VRA, .04, 3); tag('Vranec', 800, 1470, pop(t, T.vra - .2, .45), true, 40);
  vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 92); }
function shWhere(t) { sea(false); if (!MK) return; const M = MK.bk, [mx, my] = M.pt.mkd, [nx, ny] = M.pt.mne, s = 3.08, cx = (mx + nx) / 2 + 7.7, cy = (my + ny) / 2 + 15; const kn = io(seg(t, T.mon - .4, T.mon + .3));
  drawMap(M, s, cx, cy, [['land', K.land2, '#8a6a3a', 2.5], ['MNE', `rgba(184,134,43,${.15 + .45 * kn})`, '#6a4518', 3], ['MKD', 'rgba(140,42,79,.55)', 'rgba(94,18,48,.95)', 5]]);
  let [x, y] = mapAt(M, 'mne', s, cx, cy); tag('Montenegro', x, y - 40, pop(t, T.mon - .2, .45), false, 34); const [x2, y2] = mapAt(M, 'mkd', s, cx, cy); arrowLine(x + 60, y + 40, x2 - 80, y2 - 30, io(seg(t, T.mon + .1, T.qui + .2)), K.gold, 9);
  tag('Macedonia del Nord', x2, y2 + 110, pop(t, T.qui - .2, .45), true, 34); medal(x2 + 40, y2 - 160, .9, pop(t, T.piu - .35, .45), '1'); bigCard(540, 1330, 600, 150, pop(t, T.h11 - .4, .45), K.wine); bigNum('≈ 11.000 ettari', 540, 1330, 70, pop(t, T.h11 - .35, .45), K.foam); vignette(); }
function shParent(t) { bgPaper(t, .12); c.save(); c.globalAlpha = Math.min(1, pop(t, S.parent + .02, .45)); helix(190, 620, .9, t); c.restore(); tag('DNA', 190, 860, pop(t, T.dna - .2, .45), true, 36);
  const kk = pop(t, T.kra - .45, .45); if (kk > 0) disc(600, 640, 200 * Math.min(1.05, kk), { bg: '#ecd3dc', ring: '#4a1830' }); grapes(600, 640, .78 * Math.min(1.05, kk), KRA, -.04, 4); tag('Kratošija', 600, 880, pop(t, T.kra - .25, .45), true, 38);
  tag('= Primitivo', 860, 500, pop(t, T.pri - .3, .45), false, 32); arrowLine(600, 930, 600, 1060, io(seg(t, T.gen - .2, T.gen + .4)), K.gold, 10); tag('uno dei genitori', 330, 1000, pop(t, T.gen - .2, .45), false, 30);
  const kv = pop(t, S.parent + .05, .45); if (kv > 0) disc(600, 1240, 170 * Math.min(1.05, kv), { bg: '#e8d0dc', ring: '#2a0e24' }); grapes(600, 1240, .66 * Math.min(1.05, kv), VRA, .03, 3); tag('Vranec', 600, 1440, pop(t, S.parent + .15, .45), true, 36); }
function shVardar(t) { sea(false); if (!MK) return; const M = MK.mk, s = 1.05, cx = M.pt.mid[0] + 20, cy = M.pt.mid[1] + 29, kr = io(seg(t, S.vardar, T.val + .3)), riv = M.riv.Treska || [];
  drawMap(M, s, cx, cy, [['land', K.land2, '#8a6a3a', 2.5], ['MKD', '#ecd6a4', '#6a4518', 4]]); c.save(); cam(cx, cy, s); riverLine(riv, kr, s, 9); c.restore();
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); const ins = []; for (let i = 0; i < 60; i++) { const f = .06 + .9 * (i / 60), p = along(riv, f), side = i % 2 ? 1 : -1, d = 14 + rnd(i) * 30, px = p.x - Math.sin(p.an) * d * side, py = p.y + Math.cos(p.an) * d * side; if (c.isPointInPath(M.P.MKD, px, py)) ins.push([px, py]); } c.restore();
  ins.forEach(([px, py], i) => { const [x, y] = atMap(px, py, s, cx, cy); vineDot(x, y, pop(t, T.nov - .3 + i * .02, .35)); });
  const [rx, ry] = mapAt(M, 'veles', s, cx, cy); tag('valle del Vardar', rx + 170, ry - 40, pop(t, T.var - .35, .45), true, 34);
  for (let i = 0; i < 10; i++) { const k = pop(t, T.nov - .2 + i * .05, .35); if (k <= 0) continue; const x = 165 + i * 83, y = 1330; c.save(); c.globalAlpha = i < 9 ? 1 : .35; grapes(x, y, .26 * Math.min(1.05, k), i < 9 ? VRA : ['#c8c0b0', '#8a8478'], 0, i); c.restore(); }
  tag('9 vigne su 10', 540, 1460, pop(t, T.nov - .1, .45), true, 34); vignette(); }
function shHeat(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#f6c87a'); g.addColorStop(.55, '#f7e2b0'); c.fillStyle = g; c.fillRect(0, 0, W, H); dryGround(1180, pop(t, S.heat + .05, .45));
  const ks = pop(t, S.heat + .02, .45); if (ks > 0) sun(300, 600, 110 * Math.min(1.05, ks), t); heatWaves(1170, t, pop(t, T.cal - .3, .45)); thermoM(800, 820, 1.25, pop(t, S.heat + .1, .45), lerp(.45, .95, io(seg(t, T.g40 - .8, T.g40 + .2))));
  tag('il clima più caldo e secco dei Balcani', 540, 420, pop(t, T.bal - .4, .45), true, 30); bigCard(800, 1290, 360, 130, pop(t, T.g40 - .3, .45), K.wine); bigNum('> 40 °C', 800, 1290, 64, pop(t, T.g40 - .25, .45), K.foam); }
function shNight(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0b1224'); g.addColorStop(1, '#2a3050'); c.fillStyle = g; c.fillRect(0, 0, W, H); fullMoon(300, 520, 80);
  for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 30) * W, 80 + rnd(i + 50) * 700, 2.5, 0, 7); c.fill(); }
  c.fillStyle = '#141a14'; c.beginPath(); c.moveTo(-20, H); for (let x = -20; x <= W + 20; x += 20) c.lineTo(x, 1180 - 90 * (.5 + .5 * Math.sin(x / 230))); c.lineTo(W + 20, H); c.closePath(); c.fill();
  thermoM(800, 820, 1.25, pop(t, S.night + .02, .45), lerp(.95, .55, io(seg(t, T.sce - .3, T.g15 + .6))), '#3a7ab0'); arrowLine(620, 640, 620, 900, io(seg(t, T.sce - .3, T.sce + .4)), '#9ac8e8', 10);
  bigCard(540, 1330, 700, 140, pop(t, T.g15 - .35, .45), '#1e3a5a'); bigNum('15–20 gradi in meno', 540, 1330, 60, pop(t, T.g15 - .3, .45), K.foam); tag('di notte', 300, 760, pop(t, T.not - .3, .45), false, 34); }
function shOttoman(t) { bgPaper(t, .12); const kh = pop(t, S.ottoman + .02, .45); if (kh > 0) { c.save(); const z = Math.min(1.05, kh); c.translate(300, 860); c.scale(z * 1.5, z * 1.5); hourglass(0, 0, 1, kh); c.restore(); }
  tag('5 secoli', 300, 1120, pop(t, T.sec - .3, .45), true, 40); tag('sotto gli Ottomani', 540, 420, pop(t, T.ott - .3, .45), false, 34);
  bottleB(780, 880, 1.15, pop(t, S.ottoman + .1, .45), { glass: '#2a1a1e', label: '#f4ead2', band: K.wine }); noEntry(780, 880, 200, pop(t, T.ost - .45, .45)); tag('il vino ostacolato', 780, 1190, pop(t, T.ost - .25, .45), true, 32); }
function shStanusina(t) { bgPaper(t, .12); const kd = pop(t, S.stanusina + .03, .45); if (kd > 0) disc(540, 820, 280 * Math.min(kd, 1.05), { bg: '#f2d8dc', ring: '#a83a4a' }); grapes(540, 820, 1.1 * Math.min(1.05, pop(t, S.stanusina + .1, .45)), STA, -.04, 5);
  tag('l’unica uva davvero autoctona', 540, 420, pop(t, T.aut - .3, .45), false, 32); tag('Stanušina', 540, 1150, pop(t, T.stn - .25, .45), true, 46); bigCard(540, 1330, 440, 130, pop(t, T.h29 - .35, .45), K.wine); bigNum('≈ 290 ettari', 540, 1330, 60, pop(t, T.h29 - .3, .45), K.foam); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, 1100); g.addColorStop(0, '#2a1430'); g.addColorStop(.6, '#a84a3a'); g.addColorStop(1, '#f0a050'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.fillStyle = '#f8d070'; c.beginPath(); c.arc(300, 1010, 120, 0, 7); c.fill(); c.restore();
  [[1010, 90, '#2a1420', 0], [1110, 120, '#1a0c14', 2]].forEach(([y, a, col, ph]) => { c.fillStyle = col; c.beginPath(); c.moveTo(-20, H); for (let x = -20; x <= W + 20; x += 20) c.lineTo(x, y - a * (.5 + .5 * Math.sin(x / 210 + ph))); c.lineTo(W + 20, H); c.closePath(); c.fill(); });
  c.save(); c.strokeStyle = 'rgba(240,170,90,.8)'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(80, H); c.bezierCurveTo(300, 1500, 160, 1300, 420, 1180); c.stroke(); c.restore(); c.fillStyle = '#0e060a'; c.fillRect(0, 1240, W, H - 1240);
  for (let i = 0; i < 18; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 640, .4 + .4 * Math.sin(t * 2 + i), 6, 16); horseHead(640, 950, .8, 1, '#12060c'); glass(840, 1290, .85, RED[0], RED[1], .55, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.where - .05, shWhere, 0, 0], [S.parent - .05, shParent, 0, 1], [S.vardar - .05, shVardar, 0, 0], [S.heat - .05, shHeat, 0, 1], [S.night - .05, shNight, 1, 0],
  [S.ottoman - .05, shOttoman, 0, 1], [S.stanusina - .05, shStanusina, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
