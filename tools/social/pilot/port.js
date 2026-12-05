/* Reel "why is Port sweet and strong?" (Dec 2026) — uses kit.js. Fermentation stopped halfway by grape spirit at 77%: the yeast
   stops, the sugar stays, the wine ends around 20%. The Douro (narrow terraces, picked by hand, UNESCO), demarcated in 1756,
   foot treading in granite lagares, the English merchants and London, then Ruby, Tawny and Vintage.
   Facts: Wine Folly (spirit 77% ABV, terraces too narrow for tractors, lagares, 1756, Tawny, Vintage), WSET (19–22% ABV).
   Maps: Natural Earth (mkmap_port.py). */
'use strict';
kitScenes(['hook', 'ferm', 'spirit', 'douro', 'y1756', 'tread', 'london', 'ruby', 'tawny', 'vintage', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk';
kitLoad([['gAsk', 'img/goats/goat-in-sunglasses-sitting-on-barrel-with-wine.webp'], ['map', 'tools/social/pilot/portmap.js']]);
let PM = null; KIT.after = () => { const M = window.PORTMAP.pt; PM = { ...M, P: Object.fromEntries(Object.entries(M.p).map(([k, d]) => [k, new Path2D(d)])) }; };
const T = {
  h2: LNt('hook', 1), half: wordT(LI('hook', 1), 'metà', .85),
  yeast: wordT(LI('ferm'), 'lievito', .15), sug: wordT(LI('ferm'), 'zucchero', .4), alc: wordT(LI('ferm'), 'alcol', .55), dry: wordT(LI('ferm'), 'secco', .95),
  add: wordT(LI('spirit'), 'aggiunge', .5), d77: wordT(LI('spirit'), '77', .85),
  stop: wordT(LI('spirit', 1), 'ferma', .2), rest: wordT(LI('spirit', 1), 'resta', .45), d20: wordT(LI('spirit', 1), '20', .9),
  douro: wordT(LI('douro'), 'douro', .2), port: wordT(LI('douro'), 'portogallo', .4), terr: wordT(LI('douro'), 'terrazze', .55), hand: wordT(LI('douro'), 'mano', .95),
  y56: wordT(LI('y1756'), '1756', .9), first: wordT(LI('y1756'), 'prime', .3),
  feet: wordT(LI('tread'), 'piedi', .55), lag: wordT(LI('tread'), 'lagares', .95),
  merch: wordT(LI('london'), 'mercanti', .2), lon: wordT(LI('london'), 'londra', .95),
  rubyD: wordT(LI('ruby'), 'frutta', .9), tawnyA: wordT(LI('tawny'), 'ambrato', .55), tawnyD: wordT(LI('tawny'), 'caramello', .95), vinDec: wordT(LI('vintage'), 'decenni', .95),
  e1: wordT(LI('pay'), 'dolce', .05), e2: wordT(LI('pay'), 'aggiunta', .7),
};
const PORT = { ruby: ['#8d1430', '#4a0616'], tawny: ['#c0712a', '#7a3a12'], vintage: ['#5a0a1e', '#22020a'] };

/* ---------- pictures ---------- */
function vat(x, y, s, fill, col, t) {   // an open fermentation vat, cut open to show the wine
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = 'rgba(60,35,10,.2)'; c.beginPath(); c.ellipse(0, 330, 300, 30, 0, 0, 7); c.fill();
  c.save(); c.beginPath(); c.moveTo(-260, -300); c.lineTo(260, -300); c.lineTo(240, 320); c.lineTo(-240, 320); c.closePath(); c.clip();
  const g = c.createLinearGradient(-260, 0, 260, 0); g.addColorStop(0, '#d9dde0'); g.addColorStop(.5, '#f6f7f8'); g.addColorStop(1, '#c6ccd1'); c.fillStyle = g; c.fillRect(-270, -310, 540, 640);
  const top = lerp(320, -260, fill); const w2 = c.createLinearGradient(0, top, 0, 320); w2.addColorStop(0, col[0]); w2.addColorStop(1, col[1]); c.fillStyle = w2; c.fillRect(-270, top + Math.sin(t * 2) * 3, 540, 330 - top);
  c.restore(); c.strokeStyle = '#7d868e'; c.lineWidth = 10; c.beginPath(); c.moveTo(-260, -300); c.lineTo(-240, 320); c.lineTo(240, 320); c.lineTo(260, -300); c.stroke();
  c.lineWidth = 8; [-150, 0, 150].forEach((yy) => { c.beginPath(); c.moveTo(-262 + (yy + 300) * .033, yy); c.lineTo(262 - (yy + 300) * .033, yy); c.stroke(); }); c.restore(); }
function spiritBottle(x, y, s, rot, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); c.scale(s * Math.min(k, 1.05), s * Math.min(k, 1.05));
  c.fillStyle = 'rgba(235,245,250,.9)'; c.strokeStyle = '#6b7c88'; c.lineWidth = 6; c.beginPath(); c.moveTo(-60, 160); c.lineTo(-60, -40); c.quadraticCurveTo(-60, -90, -22, -110); c.lineTo(-22, -190); c.lineTo(22, -190); c.lineTo(22, -110); c.quadraticCurveTo(60, -90, 60, -40); c.lineTo(60, 160); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#f4e6c2'; rr(-50, 10, 100, 100, 10); c.fill(); txt(TX.deg77, 0, 62, 44, { w: 800, col: K.bronze }); c.restore(); }
function sleepZ(x, y, t, a) { if (a <= 0) return; c.save(); c.globalAlpha = a; for (let i = 0; i < 3; i++) { const u = (t * .6 + i / 3) % 1; c.globalAlpha = a * (1 - u); txt('z', x + u * 40 + i * 8, y - u * 90, 30 + i * 8, { w: 800, col: '#6b7c88' }); } c.restore(); }
function gauge2(x, y, h, v, col, label, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.translate(x, y);
  rr(-34, -h, 68, h, 34); c.fillStyle = 'rgba(255,255,255,.75)'; c.fill(); c.strokeStyle = K.bronze; c.lineWidth = 5; c.stroke();
  c.save(); rr(-34, -h, 68, h, 34); c.clip(); c.fillStyle = col; c.fillRect(-34, -h * v, 68, h * v); c.restore(); tag(label, 0, 54, 1, false, 34); c.restore(); }
function portGlass(x, y, s, cols, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);   // a small port glass
  const bowl = () => { c.beginPath(); c.moveTo(-80, -150); c.bezierCurveTo(-92, -30, -60, 40, 0, 46); c.bezierCurveTo(60, 40, 92, -30, 80, -150); c.closePath(); };
  c.save(); bowl(); c.clip(); c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(-100, -160, 200, 220); const g = c.createRadialGradient(0, -20, 6, 0, -10, 100); g.addColorStop(0, cols[1]); g.addColorStop(1, cols[0]);
  c.fillStyle = g; c.fillRect(-100, -70 + Math.sin(t * 2.2) * 2, 200, 130); c.restore(); bowl(); c.strokeStyle = 'rgba(90,60,30,.7)'; c.lineWidth = 5; c.stroke();
  c.lineWidth = 9; c.beginPath(); c.moveTo(0, 46); c.lineTo(0, 170); c.stroke(); c.fillStyle = 'rgba(255,255,255,.6)'; c.beginPath(); c.ellipse(0, 176, 70, 13, 0, 0, 7); c.fill(); c.strokeStyle = 'rgba(90,60,30,.6)'; c.lineWidth = 4; c.stroke();
  c.fillStyle = 'rgba(255,255,255,.7)'; c.beginPath(); c.ellipse(-42, -88, 7, 34, .1, 0, 7); c.fill(); c.restore(); }
function barrel(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  const g = c.createLinearGradient(-90, 0, 90, 0); g.addColorStop(0, '#6b3f1c'); g.addColorStop(.5, '#a8692f'); g.addColorStop(1, '#6b3f1c'); c.fillStyle = g;
  c.beginPath(); c.moveTo(-70, -100); c.quadraticCurveTo(-100, 0, -70, 100); c.lineTo(70, 100); c.quadraticCurveTo(100, 0, 70, -100); c.closePath(); c.fill();
  c.strokeStyle = '#3a2410'; c.lineWidth = 9; [-60, 60].forEach((yy) => { c.beginPath(); c.moveTo(-86, yy); c.quadraticCurveTo(0, yy + 8, 86, yy); c.stroke(); }); c.restore(); }
function feet(x, y, t, k) { if (k <= 0) return; for (const [dx, ph] of [[-70, 0], [70, Math.PI]]) { const up = Math.max(0, Math.sin(t * 6 + ph)) * 60; c.save(); c.translate(x + dx, y - up); c.globalAlpha = Math.min(1, k);
  c.fillStyle = '#e0b38e'; c.strokeStyle = '#a8764e'; c.lineWidth = 4; c.beginPath(); c.moveTo(-22, -260); c.lineTo(22, -260); c.lineTo(26, -30); c.quadraticCurveTo(60, -10, 62, 14); c.lineTo(-30, 14); c.quadraticCurveTo(-34, -10, -26, -30); c.closePath(); c.fill(); c.stroke(); c.restore(); } }

/* ---------- shots ---------- */
function shHook(t) { const g = c.createRadialGradient(540, 980, 60, 540, 980, 1100); g.addColorStop(0, '#4a0e1a'); g.addColorStop(.55, '#22060c'); g.addColorStop(1, '#0e0306'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  portGlass(540, 1060, 2.4, PORT.ruby, pop(t, .2, .6), t);
  title2(TX.q1, TX.q2, 470, pop(t, .3, .5), true, 124);
  const sk = pop(t, T.half - .2, .45); tag(TX.stop, 540, 1430, sk, true, 48); }
function shFerm(t) { bgPaper(t, .1); const a = S.ferm, e = CE.ferm, u = seg(t, T.sug - .2, T.dry);
  vat(540, 940, 1.05, .78, ['#a01c3c', '#5a0a1e'], t);
  for (let i = 0; i < 8; i++) { const x = 380 + (i % 4) * 105, y = 760 + Math.floor(i / 4) * 160 + Math.sin(t * 3 + i) * 8; yeast(x, y, 30, { mouth: .5 + .5 * Math.sin(t * 8 + i) }); }
  for (let i = 0; i < 6; i++) if (rnd(i) > u) sugar(420 + i * 45, 1080 + (i % 2) * 40, 1.0, i * .3);
  gauge2(140, 1260, 340, 1 - u, '#f0e2b8', TX.sugar, pop(t, a + .2, .4)); gauge2(940, 1260, 340, u * .55, K.wineL, TX.alcohol, pop(t, T.alc - .1, .4));
  tag(TX.dry, 540, 410, pop(t, T.dry - .1, .45), true, 48); }
function shSpirit(t) { bgPaper(t, .1); const a = S.spirit, pr = seg(t, T.add - .3, T.add + .9), stopped = seg(t, T.stop - .2, T.stop + .4), l2 = LNt('spirit', 1);
  vat(540, 940, 1.05, .82, ['#a01c3c', '#5a0a1e'], t);
  for (let i = 0; i < 8; i++) { const x = 380 + (i % 4) * 105, y = 760 + Math.floor(i / 4) * 160 + Math.sin(t * 3 + i) * 8 * (1 - stopped); yeast(x, y, 30, { sleep: stopped > .5 ? 1 : 0, mouth: (1 - stopped) * (.5 + .5 * Math.sin(t * 8 + i)) }); if (stopped > .5) sleepZ(x + 20, y - 30, t + i, stopped); }
  for (let i = 0; i < 6; i++) if (rnd(i) > .5) sugar(420 + i * 45, 1080 + (i % 2) * 40, 1.0, i * .3);
  const bk = pop(t, a + .1, .45) * (1 - seg(t, l2 + .4, l2 + .8)); spiritBottle(790, 470, 1.05, lerp(0, -2.1, pr), bk);
  if (pr > .3 && pr < 1) { c.save(); c.strokeStyle = 'rgba(230,240,246,.9)'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(640, 520); c.quadraticCurveTo(600, 560, 590, 660); c.stroke(); c.restore(); }
  tag(TX.spirit, 540, 330, pop(t, T.add, .4) * (1 - seg(t, l2 - .2, l2 + .1)), true, 46);
  gauge2(140, 1260, 340, .5, '#f0e2b8', TX.sugar, 1); gauge2(940, 1260, 340, lerp(.28, .6, seg(t, T.add, T.d77 + .8)), K.wineL, TX.alcohol, 1);
  tag(TX.sweet, 300, 410, pop(t, T.rest - .1, .45), false, 44, '#fff3d6'); tag(TX.deg20, 800, 410, pop(t, T.d20 - .1, .45), true, 44); }
function shDouro(t) { topShade(.5); bottomShade(.5);   // footage: the Douro valley, Portugal
  tag(TX.douro, 540, 420, pop(t, T.douro - .1, .4), true, 60); tag(TX.portugal, 540, 520, pop(t, T.port - .1, .4), false, 42);
  tag(TX.terraces, 300, 1250, pop(t, T.terr - .1, .4), false, 42); tag(TX.hand, 780, 1340, pop(t, T.hand - .1, .4), false, 42); tag(TX.unesco, 540, 640, pop(t, T.hand + .2, .4), false, 38, '#eaf1f8'); }
function shMapPT(t, mode) { sea(false); const M = PM, a = mode ? S.london : S.y1756;
  const z = mode ? io(seg(t, a - .1, a + 1.4)) : 0, s = lerp(3.2, 1.25, z), cx = lerp(M.pt.regua[0] + 20, 500, z), cy = lerp(M.pt.regua[1] - 120, 640, z);
  c.save(); cam(cx, cy, s); Object.entries(M.P).forEach(([k, p]) => { c.fillStyle = k === 'PRT' ? K.land : K.land2; c.fill(p); c.strokeStyle = k === 'PRT' ? '#8a6a3a' : K.border; c.lineWidth = (k === 'PRT' ? 2.6 : 1.6) / s; c.stroke(p); });
  riverLine(M.riv.douro, mode ? 1 : seg(t, a + .1, a + 1.1), s, 7);
  const dz = M.riv.douro.filter((p) => p[0] >= M.pt.regua[0] - 6 && p[0] <= M.pt.regua[0] + 70); if (dz.length > 1) { c.save(); c.lineCap = 'round'; c.globalAlpha = mode ? .8 : seg(t, a + .6, a + 1.2); smooth(dz, false); c.strokeStyle = 'rgba(184,134,43,.55)'; c.lineWidth = 46 / s; c.stroke(); c.restore(); }
  if (mode) goldRoute(M.sea, seg(t, T.merch, T.lon + .2), s, 8);
  c.restore();
  const pt = (p) => atMap(p[0], p[1], s, cx, cy), [px, py] = pt(M.pt.porto), [rx, ry] = pt(M.pt.regua), [lx, ly] = pt(M.pt.london);
  pin(px, py, 1); tag(TX.porto, px - 10, py + 70, 1, true, mode ? 36 : 44);
  if (!mode) { tag(TX.douro, rx + 60, ry - 110, pop(t, a + .7, .4), false, 46);
    const k = pop(t, T.y56 - .25, .45); if (k > 0) { c.save(); c.translate(560, 560); c.rotate(-.12); const zz = lerp(2.0, 1, Math.min(1, seg(t, T.y56 - .25, T.y56))); c.scale(zz, zz); c.globalAlpha = Math.min(1, k);
      c.strokeStyle = K.wine; c.lineWidth = 12; rr(-200, -84, 400, 168, 26); c.stroke(); fitTxt(TX.y1756, 0, 6, 110, 360, { serif: true, w: 800, col: K.wine }); c.restore(); } }
  else { const sk = seg(t, T.merch, T.lon + .2); if (sk > 0 && sk < 1) { const b = along(M.sea, sk), [x, y] = pt([b.x, b.y]); boat(x, y - 10, 1, b.an, true); }
    pin(lx, ly, pop(t, T.lon - .1, .4), K.fr1); tag(TX.london, lx - 40, ly + 70, pop(t, T.lon, .4), true, 44); tag(TX.merchants, 540, 330, pop(t, T.merch - .1, .4), false, 46); }
  vignette(); }
function shY1756(t) { shMapPT(t, 0); }
function shLondon(t) { shMapPT(t, 1); }
function treader(x, t, ph, trouser, skin, k) {   // one person treading, seen from the knees down: rolled-up trousers, legs, purple feet
  [-62, 62].forEach((dx, j) => { const up = Math.max(0, Math.sin(t * 5.2 + ph + j * Math.PI)) * 86 * Math.min(1, k), lx = x + dx;
    c.save(); c.translate(lx, -up);
    c.fillStyle = trouser; c.beginPath(); c.moveTo(-58, 0); c.lineTo(58, 0); c.lineTo(52, 600); c.lineTo(-52, 600); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.18)'; rr(-56, 560, 112, 52, 14); c.fill(); c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-54, 586); c.lineTo(54, 586); c.stroke();   // the rolled-up cuff
    const g = c.createLinearGradient(0, 610, 0, 1010); g.addColorStop(0, skin); g.addColorStop(.62, skin); g.addColorStop(.8, '#8a3a5a'); g.addColorStop(1, '#5a1030'); c.fillStyle = g;
    c.beginPath(); c.moveTo(-40, 610); c.bezierCurveTo(-52, 700, -44, 780, -30, 900); c.quadraticCurveTo(-46, 960, -40, 1000); c.quadraticCurveTo(0, 1024, 40, 1000); c.quadraticCurveTo(46, 960, 30, 900); c.bezierCurveTo(44, 780, 52, 700, 40, 610); c.closePath(); c.fill();
    c.restore(); }); }
function shTread(t) { bgPaper(t, .1);
  c.save(); c.strokeStyle = 'rgba(122,83,32,.12)'; c.lineWidth = 3; for (let r = 0; r < 7; r++) { const y = 300 + r * 84; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke();   // the cellar wall
    for (let i = 0; i < 7; i++) { const x = (r % 2 ? 80 : 0) + i * 170; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 84); c.stroke(); } } c.restore();
  const lk = pop(t, S.tread + .05, .5), fk = pop(t, Math.min(T.feet - .6, S.tread + .4), .5);
  if (fk > 0) { c.save(); c.translate(0, lerp(-260, 0, Math.min(1, fk))); treader(330, t, 0, '#34466a', '#e2b48e', fk); treader(750, t, 1.7, '#a8865a', '#c99670', fk); c.restore(); }
  const fade = c.createLinearGradient(0, 240, 0, 640); fade.addColorStop(0, 'rgba(246,236,212,1)'); fade.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = fade; c.fillRect(0, 0, W, 640); c.fillStyle = 'rgba(246,236,212,1)'; c.fillRect(0, 0, W, 240);
  if (lk > 0) { c.save(); c.globalAlpha = Math.min(1, lk);
    const m = c.createLinearGradient(0, 930, 0, 1280); m.addColorStop(0, 'rgba(120,16,52,.93)'); m.addColorStop(1, 'rgba(60,4,24,.98)'); c.fillStyle = m; c.beginPath(); c.moveTo(130, 935);   // the must
    for (let x = 130; x <= 950; x += 20) c.lineTo(x, 935 + Math.sin(t * 4 + x * .04) * 6); c.lineTo(950, 1272); c.lineTo(130, 1272); c.closePath(); c.fill();
    for (let i = 0; i < 40; i++) { const x = 150 + rnd(i) * 780, y = 945 + rnd(i + 40) * 300 + Math.sin(t * 2 + i) * 4; c.fillStyle = i % 3 ? 'rgba(40,4,20,.75)' : 'rgba(150,40,90,.6)'; c.beginPath(); c.ellipse(x, y, 13, 7, i, 0, 7); c.fill(); }
    c.fillStyle = 'rgba(230,170,200,.55)'; for (let i = 0; i < 30; i++) { c.beginPath(); c.arc(140 + i * 28, 936 + Math.sin(t * 4 + i) * 5, 9 + rnd(i) * 6, 0, 7); c.fill(); }   // the foam
    const sg = c.createLinearGradient(0, 860, 0, 1340); sg.addColorStop(0, '#b4afa6'); sg.addColorStop(1, '#77726a'); c.fillStyle = sg;   // the granite: walls and floor of the lagar, cut open
    c.beginPath(); c.moveTo(70, 860); c.lineTo(130, 860); c.lineTo(130, 1272); c.lineTo(950, 1272); c.lineTo(950, 860); c.lineTo(1010, 860); c.lineTo(1010, 1340); c.lineTo(70, 1340); c.closePath(); c.fill();
    for (let i = 0; i < 160; i++) { const side = i % 3, x = side === 0 ? 72 + rnd(i) * 56 : side === 1 ? 952 + rnd(i) * 56 : 72 + rnd(i) * 936, y = side === 2 ? 1274 + rnd(i + 5) * 64 : 862 + rnd(i + 5) * 476;
      c.fillStyle = i % 2 ? 'rgba(40,36,30,.35)' : 'rgba(255,255,255,.35)'; c.beginPath(); c.arc(x, y, 2 + rnd(i + 9) * 3, 0, 7); c.fill(); }
    c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(70, 860, 60, 10); c.fillRect(950, 860, 60, 10); c.restore(); }
  for (let p = 0; p < 4; p++) { const x = [268, 392, 688, 812][p], ph = [0, Math.PI, 1.7, 1.7 + Math.PI][p], q = ((t * 5.2 + ph) / (2 * Math.PI) % 1 + 1) % 1;   // splashes when a foot comes down
    if (q > .5 && q < .72 && fk > .5) { const u = (q - .5) / .22; for (let i = 0; i < 5; i++) { const dx = (i - 2) * 26, h = 70 * Math.sin(u * Math.PI) * (.6 + rnd(i + p * 9) * .6); c.fillStyle = `rgba(120,16,52,${.85 * (1 - u)})`; c.beginPath(); c.arc(x + dx * (1 + u), 930 - h, 7, 0, 7); c.fill(); } } }
  tag(TX.feet, 540, 470, pop(t, T.feet - .1, .4), true, 46); tag(TX.lagares, 540, 1440, pop(t, T.lag - .1, .4), false, 46); }
function shStyles(t) { bgPaper(t, .15); const cols = [[TX.ruby, TX.rubyD, PORT.ruby, S.ruby], [TX.tawny, TX.tawnyD, PORT.tawny, S.tawny], [TX.vintage, TX.vintageD, PORT.vintage, S.vintage]];
  cols.forEach(([n, d, col, at], i) => { const x = 220 + i * 320, on = t >= at - .1, cur = on && (i === 2 || t < cols[i + 1][3] - .1), k = pop(t, at - .05, .45); if (k <= 0) return;
    c.save(); c.globalAlpha = cur ? 1 : .55; portGlass(x, 760, cur ? 1.15 : .95, col, k, t);
    if (i === 0) barrel(x, 1120, .9, k); if (i === 1) { barrel(x - 50, 1120, .5, k); barrel(x + 50, 1120, .5, k); }
    if (i === 2) { c.save(); c.translate(x, 1100); c.scale(.55 * Math.min(k, 1), .55 * Math.min(k, 1)); c.fillStyle = '#1d0a0e'; rr(-55, -150, 110, 300, 30); c.fill(); rr(-22, -230, 44, 90, 10); c.fill(); c.fillStyle = '#e9dcb8'; rr(-45, -40, 90, 90, 6); c.fill(); c.restore(); }
    tag(n, x, 960, k, true, 50, i === 1 ? '#8a4a16' : K.wine); c.restore();
    if (cur) tag(d, 540, 1330, pop(t, at + .4, .45), false, 44); });
  tag(TX.decades, 540, 420, pop(t, T.vinDec - .1, .45), true, 44); }
function shPay(t) { topShade(.55); bottomShade(.55);   // footage: the Douro at sunset
  const k1 = pop(t, T.e1 - .3, .45), k2 = pop(t, T.e2 - .3, .45);
  if (k1 > 0) { c.save(); c.globalAlpha = Math.min(1, k1); c.translate(540, 480); c.shadowColor = 'rgba(10,4,6,.85)'; c.shadowBlur = 30; fitTxt(TX.end1, 0, 0, 96, 900, { serif: true, w: 800, col: K.foam }); c.restore(); }
  if (k2 > 0) { c.save(); c.globalAlpha = Math.min(1, k2); c.translate(540, 620); c.shadowColor = 'rgba(10,4,6,.85)'; c.shadowBlur = 30; fitTxt(TX.end2, 0, 0, 80, 920, { serif: true, w: 800, col: '#f3d488' }); c.restore(); } }
SH = [[0, shHook, 1, 1], [S.ferm - .05, shFerm, 0, 1], [S.spirit - .05, shSpirit, 0, 1], [S.douro - .05, shDouro, 1, 0], [S.y1756 - .05, shY1756, 0, 1], [S.tread - .05, shTread, 0, 1],
  [S.london - .05, shLondon, 0, 1], [S.ruby - .05, shStyles, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
