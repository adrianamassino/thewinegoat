/* Reel "ice wine: why harvest at −8 °C at night?" (Dec 2026) — uses kit.js. Grapes left on the vine into winter until a hard frost;
   in the berries the water freezes while sugar and acidity stay in a few drops of thick juice; picked by hand at night or at
   dawn at −7/−8 °C; pressed frozen, the ice stays in the press; tiny yields; very sweet but fresh; Germany, Austria and above all
   Canada (Icewine, the largest producer); Riesling, Vidal, Cabernet Franc; no freezer, the frost must come in the vineyard;
   rarer in Germany with milder winters. Facts: WSET Level 3 (sweet wines; Germany, Canada), VQA Ontario, Deutsches Weininstitut.
   Footage: a soap bubble freezing at sunset (hook), a snowy forest path (the last words); the rest is drawn; map from Natural Earth. */
'use strict';
kitScenes(['hook', 'wait', 'frozen', 'harvest', 'press', 'yield', 'taste', 'where', 'grapes', 'rule', 'climate', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-flower-crown-carrying-grape-basket.webp'], ['map', 'tools/social/pilot/icewinemap.js']]);
let IM = null; KIT.after = () => { const M = window.ICEWINEMAP.na; IM = { ...M, P: Object.fromEntries(Object.entries(M.p).map(([k, d]) => [k, new Path2D(d)])) }; };
const T = {
  h2: LNt('hook', 1),
  vine: wordT(LI('wait'), 'vite', .2), frost: wordT(LI('wait'), 'gelo', .7), winter: wordT(LI('wait'), 'inverno', .95),
  ice: wordT(LI('frozen'), 'ghiaccio', .3), sugar: wordT(LI('frozen'), 'zuccheri', .5), acid: wordT(LI('frozen'), 'acidità', .6), juice: wordT(LI('frozen'), 'succo', .9),
  hand: wordT(LI('harvest'), 'mano', .25), night: wordT(LI('harvest'), 'notte', .4), dawn: wordT(LI('harvest'), 'alba', .55), temp: wordT(LI('harvest'), 'sette', .75),
  press: wordT(LI('press'), 'pigia', .2), icep: wordT(LI('press'), 'ghiaccio', .55), drops: wordT(LI('press'), 'dolcissimo', .95),
  vinew: wordT(LI('yield'), 'vite', .6), glass: wordT(LI('yield'), 'bicchiere', .95),
  sweet: wordT(LI('taste'), 'dolce', .3), fresh: wordT(LI('taste'), 'fresco', .45), peach: wordT(LI('taste'), 'pesca', .75), apricot: wordT(LI('taste'), 'albicocca', .85), honey: wordT(LI('taste'), 'miele', .95),
  de: wordT(LI('where'), 'germania', .1), at: wordT(LI('where'), 'austria', .2), ca: wordT(LI('where'), 'canada', .4), first: wordT(LI('where'), 'primo', .55), icew: wordT(LI('where'), 'icewine', .95),
  ries: wordT(LI('grapes'), 'riesling', .2), vidal: wordT(LI('grapes'), 'vidal', .4), cf: wordT(LI('grapes'), 'cabernet', .65), red: wordT(LI('grapes'), 'rosso', .95),
  freezer: wordT(LI('rule'), 'freezer', .3), vineyard: wordT(LI('rule'), 'vigna', .95),
  warm: wordT(LI('climate'), 'miti', .3), rare: wordT(LI('climate'), 'raro', .95),
  p2: wordT(LI('pay'), 'coraggio', .45),
};
const ICE = ['#e8b84a', '#f8e6a0'];
/* ---------- pictures ---------- */
function wbunch(x, y, s, rot = 0, frost = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);   // white grapes; frost 0..1 covers them in ice
  c.strokeStyle = '#6b4a22'; c.lineWidth = 8; c.beginPath(); c.moveTo(0, -95); c.quadraticCurveTo(8, -120, 26, -130); c.stroke();
  const rows = [5, 5, 4, 4, 3, 2, 1]; let yy = -80;
  rows.forEach((n) => { for (let i = 0; i < n; i++) { const xx = (i - (n - 1) / 2) * 30, g = c.createRadialGradient(xx - 6, yy - 6, 2, xx, yy, 17);
    g.addColorStop(0, frost > .5 ? '#f6f1d8' : '#f1e8a6'); g.addColorStop(1, frost > .5 ? '#b8a86a' : '#b49a3e'); c.fillStyle = g; c.beginPath(); c.arc(xx, yy, 16 * (1 - frost * .1), 0, 7); c.fill();
    if (frost > 0) { c.strokeStyle = `rgba(255,255,255,${.9 * frost})`; c.lineWidth = 4; c.beginPath(); c.arc(xx, yy, 15, 3.4, 6); c.stroke(); c.fillStyle = `rgba(230,244,255,${.35 * frost})`; c.beginPath(); c.arc(xx, yy, 16, 0, 7); c.fill(); }
    c.fillStyle = 'rgba(255,255,255,.4)'; c.beginPath(); c.arc(xx - 6, yy - 6, 4, 0, 7); c.fill(); } yy += 25; });
  c.restore(); }
function thermo(x, y, s, v, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * Math.min(k, 1.05), s * Math.min(k, 1.05));   // v: 0 (warm) .. 1 (−8 °C)
  rr(-26, -200, 52, 250, 26); c.fillStyle = 'rgba(255,255,255,.9)'; c.fill(); c.strokeStyle = '#7d868e'; c.lineWidth = 5; c.stroke();
  c.fillStyle = v > .6 ? '#3a8fd0' : '#c8303f'; c.beginPath(); c.arc(0, 70, 42, 0, 7); c.fill(); rr(-12, lerp(-170, 20, v), 24, lerp(250, 60, v), 12); c.fill();
  c.strokeStyle = 'rgba(80,90,100,.6)'; c.lineWidth = 3; for (let i = 0; i < 7; i++) { c.beginPath(); c.moveTo(14, -170 + i * 30); c.lineTo(26, -170 + i * 30); c.stroke(); } c.restore(); }
function iceCrystal(x, y, r, a, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.globalAlpha = a; c.fillStyle = 'rgba(220,240,255,.85)'; c.strokeStyle = '#9ac8e8'; c.lineWidth = 3;
  c.beginPath(); for (let i = 0; i < 6; i++) { const an = i / 6 * Math.PI * 2; c.lineTo(Math.cos(an) * r, Math.sin(an) * r); } c.closePath(); c.fill(); c.stroke(); c.restore(); }
function goldDrop(x, y, r) { c.save(); c.translate(x, y); const g = c.createRadialGradient(-r * .3, -r * .3, 2, 0, 0, r * 1.2); g.addColorStop(0, '#fff2b0'); g.addColorStop(1, '#d99a1e'); c.fillStyle = g;
  c.beginPath(); c.moveTo(0, -r * 1.4); c.bezierCurveTo(r * .8, -r * .3, r, 0, r, r * .3); c.arc(0, r * .3, r, 0, Math.PI); c.bezierCurveTo(-r, 0, -r * .8, -r * .3, 0, -r * 1.4); c.fill(); c.restore(); }
function basketPress(x, y, s, t, k) { c.save(); c.translate(x, y); c.scale(s, s);   // a basket press, seen from the front
  c.fillStyle = '#6b4a2a'; rr(-230, 120, 460, 40, 10); c.fill(); c.fillStyle = '#8a6a44'; rr(-210, 160, 30, 90, 6); c.fill(); rr(180, 160, 30, 90, 6); c.fill();
  c.strokeStyle = '#4a4a4a'; c.lineWidth = 16; c.beginPath(); c.moveTo(0, -330); c.lineTo(0, -150); c.stroke();
  c.fillStyle = '#3a3a3a'; rr(-120, -350, 240, 30, 10); c.fill(); rr(-14, -380, 28, 40, 8); c.fill();
  const down = lerp(0, 60, k); c.fillStyle = '#8a6a44'; rr(-170, -170 + down, 340, 40, 8); c.fill();   // the plate
  c.save(); rr(-170, -130 + down, 340, 250 - down, 10); c.clip(); c.fillStyle = '#e9eef2'; c.fillRect(-170, -140, 340, 270);
  for (let i = 0; i < 34; i++) { const bx = -150 + (i % 9) * 37, by = -110 + down + Math.floor(i / 9) * 50 * (1 - k * .3); iceCrystal(bx, by + 30, 18, .95, i); } c.restore();
  c.strokeStyle = '#7a5a34'; c.lineWidth = 8; for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(-160 + i * 40, -130 + down); c.lineTo(-160 + i * 40, 120); c.stroke(); }
  c.strokeStyle = '#3a3a3a'; c.lineWidth = 10; [-60 + down / 2, 40 + down / 3].forEach((yy) => { c.beginPath(); c.moveTo(-176, yy); c.lineTo(176, yy); c.stroke(); });
  c.restore(); }
function vineBare(x, y, s, t, snow) { c.save(); c.translate(x, y); c.scale(s, s);   // a vine in winter: bare canes on a wire, bunches still hanging
  c.strokeStyle = '#6b4a2a'; c.lineWidth = 22; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 300); c.bezierCurveTo(-14, 200, 12, 100, 0, 0); c.stroke();
  c.strokeStyle = '#8a8a8a'; c.lineWidth = 4; c.beginPath(); c.moveTo(-460, 0); c.lineTo(460, 0); c.stroke();
  c.strokeStyle = '#6b4a2a'; c.lineWidth = 12; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-200, -30, -420, -8); c.moveTo(0, 0); c.quadraticCurveTo(200, -30, 420, -8); c.stroke();
  if (snow > 0) { c.strokeStyle = `rgba(255,255,255,${snow})`; c.lineWidth = 8; c.beginPath(); c.moveTo(-410, -16); c.quadraticCurveTo(-200, -40, 0, -10); c.quadraticCurveTo(200, -40, 410, -16); c.stroke(); }
  c.restore(); }
function snowfall(t, a, n = 60) { if (a <= 0) return; c.save(); for (let i = 0; i < n; i++) { const sp = 40 + rnd(i) * 70, y = (t * sp + rnd(i + 3) * H) % H, x = (rnd(i + 7) * W + Math.sin(t + i) * 30) % W; snowflake(x, y, 6 + rnd(i + 9) * 8, a * (.5 + rnd(i) * .5), '#ffffff'); } c.restore(); }
function freezer(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#eef2f5'; rr(-110, -170, 220, 340, 20); c.fill(); c.strokeStyle = '#9aa3ab'; c.lineWidth = 6; c.stroke();
  c.beginPath(); c.moveTo(-110, -40); c.lineTo(110, -40); c.stroke(); c.fillStyle = '#9aa3ab'; rr(70, -140, 14, 70, 6); c.fill(); rr(70, -10, 14, 90, 6); c.fill(); snowflake(-30, -110, 30, 1, '#7fb7e0'); c.restore(); }
function noX(x, y, r, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); c.strokeStyle = '#c8303f'; c.lineWidth = 20; c.lineCap = 'round'; c.beginPath(); c.moveTo(-r, -r); c.lineTo(r, r); c.moveTo(r, -r); c.lineTo(-r, r); c.stroke(); c.restore(); }
function flagH(x, y, w, k, cols) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); const h = w * .6; c.shadowColor = 'rgba(0,0,0,.3)'; c.shadowBlur = 10; c.shadowOffsetY = 3;
  rr(-w / 2, -h / 2, w, h, 8); c.fillStyle = '#fff'; c.fill(); c.shadowColor = 'transparent'; c.save(); rr(-w / 2, -h / 2, w, h, 8); c.clip(); cols.forEach((col, i) => { c.fillStyle = col; c.fillRect(-w / 2, -h / 2 + i * h / cols.length, w, h / cols.length + 1); }); c.restore(); c.restore(); }
function flagCA(x, y, w, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); const h = w * .5; c.shadowColor = 'rgba(0,0,0,.3)'; c.shadowBlur = 10; c.shadowOffsetY = 3;
  rr(-w / 2, -h / 2, w, h, 8); c.fillStyle = '#fff'; c.fill(); c.shadowColor = 'transparent'; c.save(); rr(-w / 2, -h / 2, w, h, 8); c.clip(); c.fillStyle = '#d52b1e'; c.fillRect(-w / 2, -h / 2, w / 4, h); c.fillRect(w / 4, -h / 2, w / 4, h);
  const r = h * .32; c.beginPath(); c.moveTo(0, -r); c.lineTo(r * .25, -r * .45); c.lineTo(r * .6, -r * .6); c.lineTo(r * .45, -r * .1); c.lineTo(r * .85, 0); c.lineTo(r * .5, r * .3); c.lineTo(r * .1, r * .3); c.lineTo(r * .08, r * .9); c.lineTo(-r * .08, r * .9); c.lineTo(-r * .1, r * .3); c.lineTo(-r * .5, r * .3); c.lineTo(-r * .85, 0); c.lineTo(-r * .45, -r * .1); c.lineTo(-r * .6, -r * .6); c.lineTo(-r * .25, -r * .45); c.closePath(); c.fill(); c.restore(); c.restore(); }
function peach(x, y, r) { c.save(); c.translate(x, y); const g = c.createRadialGradient(-r * .3, -r * .3, 4, 0, 0, r); g.addColorStop(0, '#ffd08a'); g.addColorStop(.6, '#f49a5a'); g.addColorStop(1, '#d9603a'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill();
  c.strokeStyle = 'rgba(170,70,30,.4)'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -r); c.quadraticCurveTo(r * .25, 0, 0, r); c.stroke(); c.fillStyle = '#5f8a3a'; c.beginPath(); c.ellipse(r * .3, -r * .95, r * .32, r * .14, -.4, 0, 7); c.fill(); c.restore(); }
function honeyJar(x, y, r) { c.save(); c.translate(x, y); c.fillStyle = '#e8a51e'; rr(-r * .7, -r * .5, r * 1.4, r * 1.3, r * .25); c.fill(); c.fillStyle = '#b07a3a'; rr(-r * .78, -r * .8, r * 1.56, r * .34, r * .1); c.fill();
  c.fillStyle = 'rgba(255,255,255,.35)'; rr(-r * .5, -r * .3, r * .2, r * .8, r * .1); c.fill(); c.restore(); }

/* ---------- shots ---------- */
function shHook(t) { topShade(.6); bottomShade(.35);   // footage: a soap bubble freezing at sunset
  const k1 = pop(t, .3, .5), k2 = pop(t, T.h2, .45);
  if (k1 > 0) { c.save(); c.globalAlpha = Math.min(1, k1 * 1.5); c.translate(540, 430); const z = .94 + .06 * Math.min(k1, 1); c.scale(z, z); c.shadowColor = 'rgba(10,4,6,.85)'; c.shadowBlur = 30; fitTxt(TX.q1, 0, 0, 116, 960, { serif: true, w: 800, col: K.foam }); c.restore(); }
  if (k2 > 0) { c.save(); c.translate(540, 580); c.scale(Math.min(k2, 1.05), Math.min(k2, 1.05)); c.shadowColor = 'rgba(10,4,6,.85)'; c.shadowBlur = 30; fitTxt(TX.q2, 0, 0, 92, 940, { serif: true, w: 800, col: '#cfe8f7' }); c.restore(); } }
function winterSky(t, cold) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, cold > .5 ? '#a9c4d8' : '#e9dcc0'); g.addColorStop(1, cold > .5 ? '#eef3f6' : '#f6ecd4'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = `rgba(255,255,255,${cold})`; c.beginPath(); c.moveTo(0, 1420); c.quadraticCurveTo(540, 1360, W, 1420); c.lineTo(W, H); c.lineTo(0, H); c.closePath(); c.fill(); }
function shWait(t) { const a = S.wait, cold = seg(t, T.frost - .8, T.frost + .2); winterSky(t, cold);
  vineBare(540, 1050, 1, t, seg(t, T.winter - .4, T.winter + .3));
  for (let i = 0; i < 3; i++) wbunch(330 + i * 210, 1170, .9, (i - 1) * .08, seg(t, T.frost - .2 + i * .1, T.frost + .6 + i * .1));
  for (let i = 0; i < 8; i++) { const p = seg(t, a + i * .25, a + 1.6 + i * .25); if (p <= 0 || p >= 1) continue; c.save(); c.translate(200 + rnd(i) * 680 + Math.sin(p * 9 + i) * 40, 980 + p * 500); c.rotate(p * 6 + i); c.fillStyle = `rgba(190,120,40,${1 - p})`; c.beginPath(); c.ellipse(0, 0, 26, 14, 0, 0, 7); c.fill(); c.restore(); }   // the last leaves fall
  snowfall(t, seg(t, T.frost - .3, T.frost + .5));
  thermo(900, 620, 1.1, seg(t, T.frost - .6, T.frost + .4), pop(t, T.frost - .7, .4));
  tag(TX.vine, 540, 470, pop(t, T.vine - .1, .4), true, 44); tag(TX.frost, 540, 560, pop(t, T.frost - .1, .4), false, 40, '#e6f2fa'); tag(TX.winter, 540, 1500, pop(t, T.winter - .1, .4), true, 40); }
function shFrozen(t) { const g = c.createRadialGradient(540, 900, 80, 540, 900, 1100); g.addColorStop(0, '#f3f8fb'); g.addColorStop(1, '#c9dce8'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const a = S.frozen, R = 380, fz = io(seg(t, T.ice - .5, T.sugar));
  c.save(); c.translate(540, 900); c.fillStyle = '#d8c878'; c.beginPath(); c.arc(0, 0, R + 18, 0, 7); c.fill(); const pg = c.createRadialGradient(-80, -80, 20, 0, 0, R); pg.addColorStop(0, '#fbf6d8'); pg.addColorStop(1, '#e6d890'); c.fillStyle = pg; c.beginPath(); c.arc(0, 0, R, 0, 7); c.fill();
  c.beginPath(); c.arc(0, 0, R, 0, 7); c.clip();
  for (let i = 0; i < 46; i++) { const an = rnd(i) * Math.PI * 2, rr2 = Math.sqrt(rnd(i + 5)) * (R - 40), x = Math.cos(an) * rr2, y = Math.sin(an) * rr2, d = Math.hypot(x, y) / R, k = cl(fz * 1.6 - (1 - d) * .6);
    if (k > 0) iceCrystal(x, y, 22 + rnd(i + 2) * 22, k * .95, i); }
  const dk = pop(t, T.sugar - .1, .45); if (dk > 0) { const n = 5; for (let i = 0; i < n; i++) { const an = i / n * Math.PI * 2 + .4; c.save(); c.translate(Math.cos(an) * 70, Math.sin(an) * 70); c.scale(Math.min(dk, 1.05), Math.min(dk, 1.05)); goldDrop(0, 0, 26); c.restore(); } }
  c.restore();
  tag(TX.ice, 540, 420, pop(t, T.ice - .1, .4), false, 46, '#e6f2fa'); tag(TX.juice, 540, 1360, pop(t, T.juice - .2, .45), true, 46);
  tag(TX.sugar, 300, 1450, pop(t, T.sugar, .4), false, 38); tag(TX.acid, 780, 1450, pop(t, T.acid, .4), false, 38); }
function shHarvest(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0c1830'); g.addColorStop(.7, '#1c2c4a'); g.addColorStop(1, '#3a4a64'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const a = S.harvest, dawn = seg(t, T.dawn - .4, T.dawn + .6);
  if (dawn > 0) { const dg = c.createLinearGradient(0, 900, 0, H); dg.addColorStop(0, 'rgba(255,170,110,0)'); dg.addColorStop(1, `rgba(255,170,110,${.55 * dawn})`); c.fillStyle = dg; c.fillRect(0, 900, W, H - 900); }
  for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(255,255,255,${.4 + .4 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i) * W, rnd(i + 9) * 800, 2 + rnd(i + 3) * 2, 0, 7); c.fill(); }
  c.save(); c.beginPath(); c.arc(820, 330, 70, 0, 7); c.clip(); c.beginPath(); c.arc(820, 330, 70, 0, Math.PI * 2); c.arc(852, 309, 60, Math.PI * 2, 0, true); c.fillStyle = '#f1e7c4'; c.fill(); c.restore();   // the moon, a crescent
  c.fillStyle = '#e4ebf0'; c.beginPath(); c.moveTo(0, 1400); c.quadraticCurveTo(540, 1350, W, 1400); c.lineTo(W, 1490); c.quadraticCurveTo(540, 1530, 0, 1490); c.closePath(); c.fill();
  vineBare(540, 1120, .9, t, 1); for (let i = 0; i < 3; i++) wbunch(360 + i * 180, 1230, .8, (i - 1) * .08, 1);
  const hk = pop(t, T.hand - .2, .45); if (hk > 0) { c.save(); c.translate(850, 1380); c.scale(Math.min(hk, 1.05), Math.min(hk, 1.05));   // a crate filling up with frozen bunches
    c.fillStyle = '#8a6a44'; rr(-120, -40, 240, 90, 10); c.fill(); c.strokeStyle = '#5a4428'; c.lineWidth = 4; for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(-120 + i * 60, -40); c.lineTo(-120 + i * 60, 50); c.stroke(); }
    const n = Math.min(3, Math.floor(seg(t, T.hand, T.temp + .5) * 4)); for (let i = 0; i < n; i++) wbunch(-70 + i * 70, -50, .45, Math.PI / 2 + (i % 2 ? .3 : -.3), 1); c.restore(); }
  const lk = seg(t, T.night - .3, T.night + .3); if (lk > 0) { c.save(); c.globalAlpha = .35 * lk; const lg = c.createRadialGradient(560, 1180, 20, 560, 1180, 420); lg.addColorStop(0, 'rgba(255,250,220,1)'); lg.addColorStop(1, 'rgba(255,250,220,0)'); c.fillStyle = lg; c.beginPath(); c.arc(560, 1180, 420, 0, 7); c.fill(); c.restore(); }
  thermo(170, 700, 1, 1, pop(t, T.temp - .5, .4));
  tag(TX.hand, 540, 470, pop(t, T.hand - .1, .4), true, 44); tag(TX.night, 540, 560, pop(t, T.night - .1, .4), false, 40, '#e6f2fa'); tag(TX.temp, 300, 920, pop(t, T.temp - .1, .45), true, 46); }
function shPress(t) { bgPaper(t, .05); const a = S.press, k = io(seg(t, T.press - .2, T.icep + .3)), dk = seg(t, T.icep, T.drops + .4);
  basketPress(540, 860, 1.25, t, k);
  if (dk > 0) { const n = Math.floor(dk * 8); for (let i = 0; i < 4; i++) { const p = (t * 1.2 + i / 4) % 1; c.fillStyle = '#e8b84a'; c.beginPath(); c.arc(540, 1080 + p * 170, 9, 0, 7); c.fill(); } c.save(); c.translate(540, 1330); glass(0, 0, .42, ICE[0], ICE[1], .25 + .5 * dk, t); c.restore(); }
  tag(TX.press, 300, 480, pop(t, T.press - .1, .4), true, 44); tag(TX.ice, 800, 560, pop(t, T.icep - .1, .4), false, 40, '#e6f2fa'); tag(TX.drops, 780, 1420, pop(t, T.drops - .3, .45), true, 42); }
function shYield(t) { bgPaper(t, .1); const vk = pop(t, S.yield + .05, .45), ak = io(seg(t, T.vinew, T.glass - .2)), gk = pop(t, T.glass - .3, .45);
  if (vk > 0) { c.save(); c.translate(540, 700); c.scale(Math.min(vk, 1.05) * .95, Math.min(vk, 1.05) * .95); vineBare(0, 0, 1, t, 0); for (let i = 0; i < 4; i++) wbunch(-300 + i * 200, 120, .95, (i - 1.5) * .06, .6); c.restore(); }
  if (ak > 0) { c.save(); c.strokeStyle = K.gold; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(540, 1030); c.lineTo(540, lerp(1030, 1140, ak)); c.stroke(); if (ak > .95) { c.fillStyle = K.gold; c.beginPath(); c.moveTo(540, 1170); c.lineTo(518, 1134); c.lineTo(562, 1134); c.closePath(); c.fill(); } c.restore(); }
  if (gk > 0) { c.save(); c.translate(540, 1330); c.scale(Math.min(gk, 1.05), Math.min(gk, 1.05)); glass(0, 0, .62, ICE[0], ICE[1], .7, t); c.restore(); }
  tag(TX.glass, 540, 420, gk, true, 50); }
function shTaste(t) { bgPaper(t, .1); glass(540, 900, 1.05, ICE[0], ICE[1], .8, t);
  const I = [[TX.peach, T.peach, 230, 760], [TX.apricot, T.apricot, 850, 760], [TX.honey, T.honey, 540, 1330]];
  tag(TX.sweet, 330, 470, pop(t, T.sweet - .1, .4), true, 46); tag(TX.fresh, 750, 470, pop(t, T.fresh - .1, .4), false, 46, '#e6f2fa');
  I.forEach(([n, at, x, y], i) => { const k = pop(t, at - .2, .45); if (k <= 0) return; c.save(); c.translate(x, y); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); disc(0, 0, 105);
    if (i === 0) peach(0, 4, 62); else if (i === 1) { peach(-14, 6, 50); c.fillStyle = 'rgba(255,170,60,.35)'; c.beginPath(); c.arc(-14, 6, 50, 0, 7); c.fill(); } else honeyJar(0, 6, 60); c.restore(); tag(n, x + (i === 2 ? 210 : 0), y + (i === 2 ? 0 : 140), k, false, 36); }); }
function shWhere(t) { sea(false); const a = S.where, s = 1.12, cx = 520, cy = 200;
  c.save(); cam(cx, cy, s); c.fillStyle = K.land2; c.fill(IM.P.land); c.strokeStyle = '#b49a6c'; c.lineWidth = 1.5 / s; c.stroke(IM.P.land);
  [['CAN', T.ca], ['DEU', T.de], ['AUT', T.at]].forEach(([k, at]) => { const kk = seg(t, at - .3, at + .2); if (kk > 0) { c.save(); c.globalAlpha = kk; c.fillStyle = k === 'CAN' ? '#f3c9c4' : '#f6e2b0'; c.fill(IM.P[k]); c.strokeStyle = '#8a6a3a'; c.lineWidth = 2 / s; c.stroke(IM.P[k]); c.restore(); } });
  c.restore();
  const P = (p) => atMap(p[0], p[1], s, cx, cy), [nx, ny] = P(IM.pt.niagara), [rx, ry] = P(IM.pt.rhein), [wx, wy] = P(IM.pt.wachau);
  pin(rx, ry, pop(t, T.de - .1, .4)); pin(wx, wy, pop(t, T.at - .1, .4)); pin(nx, ny, pop(t, T.ca - .1, .4), '#c8303f');
  flagH(rx - 70, ry - 150, 96, pop(t, T.de, .4), ['#000000', '#dd0000', '#ffce00']); flagH(wx - 40, wy + 120, 96, pop(t, T.at, .4), ['#ed2939', '#ffffff', '#ed2939']); flagCA(nx + 30, ny - 150, 130, pop(t, T.ca, .4));
  tag(TX.germany + ' · ' + TX.austria, 800, 1120, pop(t, T.at, .4), true, 40); tag(TX.canada, 260, 1120, pop(t, T.ca, .4), true, 44, '#b8242f'); tag(TX.first, 260, 1205, pop(t, T.first - .1, .4), false, 36);
  tag(TX.icewine, 260, 1290, pop(t, T.icew - .2, .45), false, 44, '#fff3c9'); tag('Eiswein', 800, 1205, pop(t, T.at + .3, .4), false, 44, '#fff3c9'); vignette(); }
function shGrapes(t) { bgPaper(t, .1); const G = [[TX.ries, T.ries, 250, false], [TX.vidal, T.vidal, 540, false], [TX.cabfranc, T.cf, 830, true]];
  G.forEach(([n, at, x, red]) => { const k = pop(t, at - .25, .45); if (k <= 0) return; c.save(); c.translate(x, 900); c.scale(Math.min(k, 1.05) * 1.25, Math.min(k, 1.05) * 1.25); if (red) bunch(0, 0, 1, true); else wbunch(0, 0, 1, 0, .4); c.restore(); tag(n, x, 1150, k, true, 40); });
  const rk = pop(t, T.red - .3, .45); if (rk > 0) { c.save(); c.translate(830, 1340); c.scale(Math.min(rk, 1.05), Math.min(rk, 1.05)); glass(0, 0, .5, '#c0392b', '#e8705a', .7, t); c.restore(); } tag(TX.icewine + ' ' + TX.red, 830, 1490, rk, false, 36); }
function shRule(t) { bgPaper(t, .1); const fk = pop(t, T.freezer - .3, .45), xk = pop(t, T.freezer + .2, .4), vk = pop(t, T.vineyard - .6, .45);
  if (fk > 0) { c.save(); c.translate(290, 900); c.scale(Math.min(fk, 1.05) * 1.15, Math.min(fk, 1.05) * 1.15); freezer(0, 0, 1); c.restore(); } noX(290, 900, 150, xk); tag(TX.freezer, 290, 1160, fk, true, 40);
  if (vk > 0) { c.save(); c.translate(790, 900); c.scale(Math.min(vk, 1.05), Math.min(vk, 1.05)); c.fillStyle = '#eef3f6'; c.beginPath(); c.arc(0, 0, 200, 0, 7); c.fill(); c.strokeStyle = K.goldL; c.lineWidth = 8; c.stroke();
    c.save(); c.beginPath(); c.arc(0, 0, 192, 0, 7); c.clip(); vineBare(0, 40, .42, t, 1); for (let i = 0; i < 3; i++) wbunch(-110 + i * 110, 90, .5, 0, 1); snowfall(t, 1, 20); c.restore(); c.restore(); }
  tag(TX.vineyard, 790, 1160, vk, true, 40); }
function shClimate(t) { bgPaper(t, .15); const a = S.climate, u = io(seg(t, a + .2, T.warm + .6)), rk = pop(t, T.rare - .3, .45);
  thermo(540, 860, 1.6, 1 - u, 1); sun(800, 560, 70 * u, t); for (let i = 0; i < 5; i++) snowflake(260 + i * 30, 600 + i * 60, 26, 1 - u, '#7fb7e0');
  tag(TX.warm, 540, 430, pop(t, T.warm - .2, .4), true, 46);
  if (rk > 0) { flagH(400, 1310, 100, rk, ['#000000', '#dd0000', '#ffce00']); tag(TX.rare, 640, 1310, rk, false, 42); } }
function shPay(t) { topShade(.45); bottomShade(.55);   // footage: a snowy forest path
  const k1 = pop(t, S.pay - .1, .45), k2 = pop(t, T.p2 - .3, .45);
  if (k1 > 0) { c.save(); c.globalAlpha = Math.min(1, k1); c.translate(540, 470); c.shadowColor = 'rgba(10,20,40,.85)'; c.shadowBlur = 30; fitTxt(TX.pay1, 0, 0, 104, 920, { serif: true, w: 800, col: K.foam }); c.restore(); }
  if (k2 > 0) { c.save(); c.globalAlpha = Math.min(1, k2); c.translate(540, 600); c.shadowColor = 'rgba(10,20,40,.85)'; c.shadowBlur = 30; fitTxt(TX.pay2, 0, 0, 84, 920, { serif: true, w: 800, col: '#cfe8f7' }); c.restore(); } }
SH = [[0, shHook, 1, 0], [S.wait - .05, shWait, 0, 1], [S.frozen - .05, shFrozen, 0, 1], [S.harvest - .05, shHarvest, 1, 1], [S.press - .05, shPress, 0, 1], [S.yield - .05, shYield, 0, 1],
  [S.taste - .05, shTaste, 0, 1], [S.where - .05, shWhere, 0, 1], [S.grapes - .05, shGrapes, 0, 1], [S.rule - .05, shRule, 0, 1], [S.climate - .05, shClimate, 0, 1], [S.pay - .05, shPay, 1, 0],
  [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
