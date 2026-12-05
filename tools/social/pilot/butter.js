/* Reel "why do some white wines taste of butter?" (Dec 2026) — uses kit.js. Malolactic conversion: lactic bacteria turn sharp malic
   acid (green apple) into softer lactic acid (milk) and make diacetyl, the molecule that gives butter its smell; nearly all reds,
   a choice for whites (Chardonnay, from Burgundy to California), usually avoided for Riesling and Sauvignon Blanc; creaminess also
   from the lees (bâtonnage); new oak adds vanilla and toast. Facts: WSET Level 2–3 (winemaking).
   Footage: butter melting in a pan (hook), white grapes on the vine (Chardonnay); the rest is drawn. */
'use strict';
kitScenes(['hook', 'malo', 'name', 'diac', 'redwhite', 'chard', 'fresh', 'lees', 'oak', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-reading-wine-books-with-red-wine.webp']]);
const T = {
  h2: LNt('hook', 1),
  malic: wordT(LI('malo'), 'malico', .3), apple: wordT(LI('malo'), 'mela', .45), lactic: wordT(LI('malo'), 'lattico', .62), milk: wordT(LI('malo'), 'latte', .95),
  mlf: wordT(LI('name'), 'malolattica', .6),
  diac: wordT(LI('diac'), 'diacetile', .3), butter: wordT(LI('diac'), 'burro', .7),
  reds: wordT(LI('redwhite'), 'rossi', .25), soft: wordT(LI('redwhite'), 'morbidi', .9), whites: wordT(LI('redwhite', 1), 'bianchi', .15), choice: wordT(LI('redwhite', 1), 'scelta', .6),
  chard: wordT(LI('chard'), 'chardonnay', .4), burg: wordT(LI('chard'), 'borgogna', .7), cal: wordT(LI('chard'), 'california', .9),
  ries: wordT(LI('fresh'), 'riesling', .05), sauv: wordT(LI('fresh'), 'sauvignon', .15), avoid: wordT(LI('fresh'), 'evitano', .5), fresh: wordT(LI('fresh'), 'freschi', .8),
  creamy: wordT(LI('lees'), 'cremosa', .15), lees: wordT(LI('lees'), 'fecce', .4), stir: wordT(LI('lees'), 'rimescolano', .7), baton: wordT(LI('lees'), 'bâtonnage', .95),
  oak: wordT(LI('oak'), 'botti', .2), vanilla: wordT(LI('oak'), 'vaniglia', .65), toast: wordT(LI('oak'), 'tostato', .9),
  p1: wordT(LI('pay'), 'burro', .05), p2: wordT(LI('pay'), 'vaniglia', .15), p3: wordT(LI('pay'), 'tostato', .3), choices: wordT(LI('pay'), 'scelte', .8),
};
const GOLD = ['#d9a531', '#f3dc8a'], RED = ['#7a1430', '#3a0614'];
/* ---------- pictures ---------- */
function wbunch(x, y, s, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);   // a bunch of white grapes
  c.strokeStyle = '#6b4a22'; c.lineWidth = 8; c.beginPath(); c.moveTo(0, -95); c.quadraticCurveTo(8, -120, 26, -130); c.stroke();
  c.fillStyle = '#6f9a4c'; c.beginPath(); c.ellipse(-34, -104, 34, 20, -.5, 0, 7); c.fill();
  const rows = [5, 5, 4, 4, 3, 2, 1]; let yy = -80;
  rows.forEach((n) => { for (let i = 0; i < n; i++) { const xx = (i - (n - 1) / 2) * 30, g = c.createRadialGradient(xx - 6, yy - 6, 2, xx, yy, 17);
    g.addColorStop(0, '#eef2a8'); g.addColorStop(1, '#9fb046'); c.fillStyle = g; c.beginPath(); c.arc(xx, yy, 16, 0, 7); c.fill();
    c.fillStyle = 'rgba(255,255,255,.4)'; c.beginPath(); c.arc(xx - 6, yy - 6, 4, 0, 7); c.fill(); } yy += 25; });
  c.restore(); }
function apple(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); const g = c.createRadialGradient(-22, -20, 8, 0, 0, 90); g.addColorStop(0, '#c9ea6a'); g.addColorStop(1, '#5f9a2a'); c.fillStyle = g;
  c.beginPath(); c.moveTo(0, -48); c.bezierCurveTo(40, -84, 96, -50, 88, 10); c.bezierCurveTo(82, 66, 40, 90, 0, 74); c.bezierCurveTo(-40, 90, -82, 66, -88, 10); c.bezierCurveTo(-96, -50, -40, -84, 0, -48); c.fill();
  c.fillStyle = 'rgba(255,255,255,.4)'; c.beginPath(); c.ellipse(-40, -20, 14, 24, .4, 0, 7); c.fill();
  c.strokeStyle = '#5a3a1a'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -46); c.quadraticCurveTo(4, -72, 14, -88); c.stroke();
  c.fillStyle = '#4f8a2a'; c.beginPath(); c.ellipse(36, -78, 28, 13, -.5, 0, 7); c.fill(); c.restore(); }
function milkGlass(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = 'rgba(40,20,10,.14)'; c.beginPath(); c.ellipse(0, 96, 70, 12, 0, 0, 7); c.fill();
  c.fillStyle = '#fffdf6'; c.beginPath(); c.moveTo(-62, -64); c.lineTo(62, -64); c.lineTo(52, 92); c.lineTo(-52, 92); c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.moveTo(-70, -100); c.lineTo(70, -100); c.lineTo(58, 96); c.lineTo(-58, 96); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(120,100,80,.55)'; c.lineWidth = 5; c.stroke(); c.fillStyle = '#f4ecd8'; c.beginPath(); c.ellipse(0, -64, 62, 9, 0, 0, 7); c.fill(); c.restore(); }
function coccus(x, y, s, rot) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = '#9b7fd0'; c.strokeStyle = '#6b52a0'; c.lineWidth = 3;
  [-26, 0, 26].forEach((dx) => { c.beginPath(); c.arc(dx, 0, 14, 0, 7); c.fill(); c.stroke(); }); c.fillStyle = 'rgba(255,255,255,.45)'; c.beginPath(); c.arc(-30, -5, 4, 0, 7); c.fill(); c.restore(); }
function arrow(x1, y1, x2, k, col = K.gold) { if (k <= 0) return; const x = lerp(x1, x2, k); c.save(); c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 10; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x - 20, y1); c.stroke(); c.beginPath(); c.moveTo(x + 6, y1); c.lineTo(x - 26, y1 - 22); c.lineTo(x - 26, y1 + 22); c.closePath(); c.fill(); c.restore(); }
function butterBlock(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = 'rgba(40,20,10,.15)'; c.beginPath(); c.ellipse(0, 62, 140, 16, 0, 0, 7); c.fill();
  c.fillStyle = '#eef1f4'; c.beginPath(); c.moveTo(-150, 0); c.lineTo(-10, -50); c.lineTo(150, -10); c.lineTo(150, 50); c.lineTo(10, 70); c.lineTo(-150, 40); c.closePath(); c.fill();   // the paper
  c.fillStyle = '#f7da6a'; c.beginPath(); c.moveTo(-110, -20); c.lineTo(10, -56); c.lineTo(120, -30); c.lineTo(0, 4); c.closePath(); c.fill();   // top
  c.fillStyle = '#f0c94a'; c.beginPath(); c.moveTo(-110, -20); c.lineTo(0, 4); c.lineTo(0, 50); c.lineTo(-110, 22); c.closePath(); c.fill();   // left face
  c.fillStyle = '#e2b53a'; c.beginPath(); c.moveTo(0, 4); c.lineTo(120, -30); c.lineTo(120, 14); c.lineTo(0, 50); c.closePath(); c.fill();   // right face
  c.fillStyle = 'rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(-20, -22, 34, 7, -.25, 0, 7); c.fill(); c.restore(); }
function molecule(x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s); c.rotate(Math.sin(t * .8) * .05);   // diacetyl, CH3-CO-CO-CH3
  const C = [[-180, 40], [-60, -20], [60, 20], [180, -40]], O = [[-60, -140], [60, 140]];
  c.strokeStyle = '#6a6a6a'; c.lineWidth = 14; c.lineCap = 'round';
  for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(...C[i]); c.lineTo(...C[i + 1]); c.stroke(); }
  [[1, 0], [2, 1]].forEach(([ci, oi]) => { const [cx, cy] = C[ci], [ox, oy] = O[oi]; c.strokeStyle = '#c0392b'; [-9, 9].forEach((d) => { c.beginPath(); c.moveTo(cx + d, cy); c.lineTo(ox + d, oy); c.stroke(); }); });
  C.forEach(([cx, cy]) => { const g = c.createRadialGradient(cx - 12, cy - 12, 4, cx, cy, 40); g.addColorStop(0, '#8a8a8a'); g.addColorStop(1, '#3a3a3a'); c.fillStyle = g; c.beginPath(); c.arc(cx, cy, 38, 0, 7); c.fill(); });
  O.forEach(([ox, oy]) => { const g = c.createRadialGradient(ox - 12, oy - 12, 4, ox, oy, 44); g.addColorStop(0, '#f06a5a'); g.addColorStop(1, '#a8231a'); c.fillStyle = g; c.beginPath(); c.arc(ox, oy, 42, 0, 7); c.fill(); });
  c.restore(); }
function toggle(x, y, s, on) { c.save(); c.translate(x, y); c.scale(s, s); rr(-70, -36, 140, 72, 36); c.fillStyle = lerp(0, 1, on) > .5 ? K.amber : '#c9bfae'; c.fill(); c.strokeStyle = K.gold; c.lineWidth = 4; c.stroke();
  c.fillStyle = '#fff'; c.shadowColor = 'rgba(0,0,0,.25)'; c.shadowBlur = 8; c.beginPath(); c.arc(lerp(-34, 34, on), 0, 28, 0, 7); c.fill(); c.restore(); }
function check(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(Math.min(k, 1.05) * s, Math.min(k, 1.05) * s); c.fillStyle = '#4f8a3a'; c.beginPath(); c.arc(0, 0, 40, 0, 7); c.fill();
  c.strokeStyle = '#fff'; c.lineWidth = 10; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(-18, 2); c.lineTo(-4, 16); c.lineTo(20, -14); c.stroke(); c.restore(); }
function noSign(x, y, r, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); c.strokeStyle = '#c8303f'; c.lineWidth = 18; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke();
  c.beginPath(); c.moveTo(-r * .7, -r * .7); c.lineTo(r * .7, r * .7); c.stroke(); c.restore(); }
function flagUS(x, y, w, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); const h = w * .6; c.shadowColor = 'rgba(0,0,0,.3)'; c.shadowBlur = 10; c.shadowOffsetY = 3;
  rr(-w / 2, -h / 2, w, h, 8); c.fillStyle = '#fff'; c.fill(); c.shadowColor = 'transparent'; c.save(); rr(-w / 2, -h / 2, w, h, 8); c.clip();
  c.fillStyle = '#b22234'; for (let i = 0; i < 7; i++) c.fillRect(-w / 2, -h / 2 + i * 2 * h / 13, w, h / 13); c.fillStyle = '#3c3b6e'; c.fillRect(-w / 2, -h / 2, w * .42, h * 7 / 13); c.restore(); c.restore(); }
function lemon(x, y, r) { c.save(); c.translate(x, y); c.fillStyle = '#f2cf3a'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.fillStyle = '#fcefa4'; c.beginPath(); c.arc(0, 0, r * .84, 0, 7); c.fill();
  c.strokeStyle = '#f2cf3a'; c.lineWidth = r * .09; for (let i = 0; i < 8; i++) { const an = i / 8 * Math.PI * 2; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(an) * r * .84, Math.sin(an) * r * .84); c.stroke(); } c.restore(); }
function vanillaPods(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.lineCap = 'round';
  [[-14, -.25], [0, 0], [14, .25]].forEach(([dx, rot]) => { c.save(); c.translate(dx, 0); c.rotate(rot); c.strokeStyle = '#3b2412'; c.lineWidth = 16; c.beginPath(); c.moveTo(0, -110); c.quadraticCurveTo(12, 0, 0, 110); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = 4; c.beginPath(); c.moveTo(-3, -100); c.quadraticCurveTo(8, 0, -3, 100); c.stroke(); c.restore(); });
  c.fillStyle = '#f4ecd0'; for (let i = 0; i < 5; i++) { const an = i / 5 * Math.PI * 2; c.beginPath(); c.ellipse(Math.cos(an) * 22 + 40, Math.sin(an) * 22 - 90, 18, 10, an, 0, 7); c.fill(); } c.fillStyle = '#e8c25a'; c.beginPath(); c.arc(40, -90, 10, 0, 7); c.fill(); c.restore(); }
function toastSlice(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); const sh = () => { c.beginPath(); c.moveTo(-90, 90); c.lineTo(-90, -40); c.bezierCurveTo(-120, -80, -90, -120, -40, -110); c.bezierCurveTo(-10, -130, 10, -130, 40, -110); c.bezierCurveTo(90, -120, 120, -80, 90, -40); c.lineTo(90, 90); c.closePath(); };
  c.fillStyle = '#9a5a1c'; sh(); c.fill(); c.save(); c.translate(0, 6); c.scale(.82, .82); const g = c.createRadialGradient(0, 0, 10, 0, 0, 120); g.addColorStop(0, '#f0c27a'); g.addColorStop(1, '#c98a3a'); c.fillStyle = g; sh(); c.fill(); c.restore();
  c.fillStyle = 'rgba(120,60,10,.25)'; for (let i = 0; i < 10; i++) { c.beginPath(); c.arc((rnd(i) - .5) * 120, (rnd(i + 9) - .5) * 140, 4, 0, 7); c.fill(); } c.restore(); }
function barrelCut(x, y, s, t, stir) {   // a barrel cut open: golden wine, the lees at the bottom, stirred up by the bâton
  c.save(); c.translate(x, y); c.scale(s, s);
  const out = () => { c.beginPath(); c.moveTo(-200, -260); c.quadraticCurveTo(-250, 0, -200, 260); c.lineTo(200, 260); c.quadraticCurveTo(250, 0, 200, -260); c.closePath(); };
  const g = c.createLinearGradient(-240, 0, 240, 0); g.addColorStop(0, '#6b3f1c'); g.addColorStop(.5, '#a8692f'); g.addColorStop(1, '#6b3f1c'); c.fillStyle = g; out(); c.fill();
  c.save(); c.scale(.86, .9); out(); c.clip(); const w = c.createLinearGradient(0, -260, 0, 260); w.addColorStop(0, '#f6e3a0'); w.addColorStop(1, '#d9ab3e'); c.fillStyle = w; c.fillRect(-260, -200, 520, 480);
  c.fillStyle = 'rgba(255,250,235,.55)'; c.fillRect(-260, -260, 520, 60);
  for (let i = 0; i < 90; i++) { const bx = (rnd(i) - .5) * 440, by0 = 230 - rnd(i + 3) * 40, sw = stir * (1 - rnd(i + 5) * .3);
    const an = t * (1.2 + rnd(i) * .8) + i, rr2 = 60 + rnd(i + 7) * 150, sx = bx * (1 - sw) + Math.cos(an) * rr2 * sw, sy = by0 * (1 - sw) + (Math.sin(an) * rr2 * .9 + 20) * sw;
    c.fillStyle = `rgba(240,232,205,${.85})`; c.beginPath(); c.arc(sx, sy, 6 + rnd(i + 11) * 5, 0, 7); c.fill(); }
  c.restore();
  c.strokeStyle = '#3a2410'; c.lineWidth = 16; [-150, 150].forEach((yy) => { c.beginPath(); c.moveTo(-232, yy); c.quadraticCurveTo(0, yy + 10, 232, yy); c.stroke(); });
  if (stir > 0) { const sx = Math.sin(t * 3) * 120 * stir; c.save(); c.translate(sx, 0); c.rotate(Math.sin(t * 3) * .25 * stir); c.fillStyle = '#7a4a22'; rr(-12, -420, 24, 520, 12); c.fill(); c.fillStyle = '#5a3416'; rr(-40, 80, 80, 30, 12); c.fill(); c.restore(); }
  c.restore(); }

/* ---------- shots ---------- */
function shHook(t) { topShade(.6); bottomShade(.35);   // footage: butter melting in a pan
  const k1 = pop(t, .3, .5), k2 = pop(t, T.h2, .45);
  if (k1 > 0) { c.save(); c.globalAlpha = Math.min(1, k1 * 1.5); c.translate(540, 430); const z = .94 + .06 * Math.min(k1, 1); c.scale(z, z); c.shadowColor = 'rgba(10,4,6,.85)'; c.shadowBlur = 30;
    fitTxt(TX.q1, 0, 0, 124, 940, { serif: true, w: 800, col: K.foam }); c.restore(); }
  if (k2 > 0) { c.save(); c.translate(540, 580); c.scale(Math.min(k2, 1.05), Math.min(k2, 1.05)); c.shadowColor = 'rgba(10,4,6,.85)'; c.shadowBlur = 30; fitTxt(TX.q2, 0, 0, 96, 940, { serif: true, w: 800, col: '#f3d488' }); c.restore(); } }
function shMalo(t) { bgPaper(t, .05); const ak = pop(t, Math.min(T.malic - .25, S.malo + .5), .45), mk = pop(t, T.lactic - .1, .45), ar = io(seg(t, T.apple + .2, T.lactic));
  if (ak > 0) { c.save(); c.translate(250, 900); c.scale(Math.min(ak, 1.05) * 1.35, Math.min(ak, 1.05) * 1.35); apple(0, 0, 1); c.restore(); }
  tag(TX.malic, 250, 1140, ak, true, 40); tag(TX.apple, 250, 1225, pop(t, T.apple - .1, .4), false, 36);
  arrow(410, 900, 680, ar); for (let i = 0; i < 4; i++) { const k = pop(t, S.malo + .05 + i * .12, .4); if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); coccus(460 + i * 62 + Math.sin(t * 3 + i) * 6, 790 + (i % 2) * 36 + Math.cos(t * 2.4 + i) * 6, .7 * Math.min(k, 1.05), Math.sin(t + i) * .5); c.restore(); } }
  tag(TX.bact, 545, 690, pop(t, S.malo + .3, .4), false, 38, '#efe6fa');
  if (mk > 0) { c.save(); c.translate(830, 900); c.scale(Math.min(mk, 1.05) * 1.25, Math.min(mk, 1.05) * 1.25); milkGlass(0, 0, 1); c.restore(); }
  tag(TX.lactic, 830, 1140, mk, true, 40); tag(TX.milk, 830, 1225, pop(t, T.milk - .15, .4), false, 36); }
function shName(t) { bgPaper(t, .15); const a = S.name, k = pop(t, a + .05, .5), w = TX.mlf.split(' '), h = Math.ceil(w.length / 2);
  title2(w.length > 1 ? w.slice(0, h).join(' ') : TX.mlf, w.length > 1 ? w.slice(h).join(' ') : null, 820, k, false, 112);
  const ck = pop(t, a + .5, .45); tag(TX.malic, 300, 1130, ck, false, 38, '#e9f3c8'); arrow(470, 1130, 610, io(seg(t, a + .7, a + 1.2)), K.gold); tag(TX.lactic, 790, 1130, pop(t, a + 1.1, .45), false, 38, '#fffaf0'); }
function shDiac(t) { bgPaper(t, .1); const mk = pop(t, T.diac - .3, .5), bk = pop(t, T.butter - .15, .45);
  if (mk > 0) { c.save(); c.translate(540, 790); c.scale(Math.min(mk, 1.05) * 1.45, Math.min(mk, 1.05) * 1.45); molecule(0, 0, 1, t); c.restore(); }
  tag(TX.diac, 540, 440, pop(t, T.diac - .1, .4), true, 50);
  if (bk > 0) { for (let i = 0; i < 3; i++) { const p = (t * .6 + i / 3) % 1; c.save(); c.globalAlpha = Math.sin(p * Math.PI) * .5 * Math.min(1, bk); c.strokeStyle = K.amber; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath();
      for (let j = 0; j <= 12; j++) { const yy = lerp(1050, 1170, j / 12) - p * 60, xx = 480 + i * 60 + Math.sin(j * .9 + t * 3 + i) * 16; j ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); c.restore(); }
    c.save(); c.translate(540, 1290); c.scale(Math.min(bk, 1.05) * 1.5, Math.min(bk, 1.05) * 1.5); butterBlock(0, 0, 1); c.restore(); }
  tag(TX.butter, 540, 1450, bk, false, 42); }
function shRedWhite(t) { bgPaper(t, .1); const r = pop(t, T.reds - .2, .45), w = pop(t, T.whites - .15, .45), dim = 1 - .4 * seg(t, T.whites - .2, T.whites + .2), on = io(cl(Math.sin(t * 2.2) * 1.4 + .5));
  c.save(); c.globalAlpha = dim; if (r > 0) { c.save(); c.translate(290, 880); c.scale(Math.min(r, 1.05), Math.min(r, 1.05)); glass(0, 0, 1, RED[0], RED[1], .8, t); c.restore(); }
  tag(TX.reds, 290, 1210, r, true, 46); check(290, 1310, 1, pop(t, T.reds + .5, .4)); tag(TX.almost, 290, 1410, pop(t, T.reds + .6, .4), false, 36); c.restore();
  if (w > 0) { c.save(); c.translate(790, 880); c.scale(Math.min(w, 1.05), Math.min(w, 1.05)); glass(0, 0, 1, GOLD[0], GOLD[1], .8, t); c.restore();
    tag(TX.whites, 790, 1210, w, false, 46, '#fff3c9'); const tk = pop(t, T.choice - .2, .4); if (tk > 0) { c.save(); c.translate(790, 1310); c.scale(Math.min(tk, 1.05), Math.min(tk, 1.05)); toggle(0, 0, 1, on); c.restore(); } tag(TX.choice, 790, 1410, pop(t, T.choice, .4), false, 36); } }
function shChard(t) { topShade(.6); bottomShade(.6);   // footage: white grapes on the vine
  const tk = pop(t, T.chard - .2, .45); if (tk > 0) { c.save(); c.translate(540, 470); c.scale(Math.min(tk, 1.05), Math.min(tk, 1.05)); c.shadowColor = 'rgba(10,4,6,.85)'; c.shadowBlur = 30; fitTxt(TX.chard, 0, 0, 128, 940, { serif: true, w: 800, col: K.foam }); c.restore(); }
  const bk = pop(t, T.burg - .15, .45), ck = pop(t, T.cal - .15, .45);
  flagFR(270, 1300, 120, bk); tag(TX.burg, 270, 1410, bk, true, 44); flagUS(810, 1300, 120, ck); tag(TX.cal, 810, 1410, ck, true, 44); }
function shFresh(t) { bgPaper(t, .1); const rk = pop(t, T.ries - .2, .45), sk = pop(t, T.sauv - .15, .45), bk = pop(t, T.avoid - .5, .4), nk = pop(t, T.avoid - .1, .4), fk = pop(t, T.fresh - .2, .45);
  if (rk > 0) { c.save(); c.translate(250, 800); c.scale(Math.min(rk, 1.05) * 1.35, Math.min(rk, 1.05) * 1.35); wbunch(0, 0, 1, -.06); c.restore(); } tag(TX.ries, 250, 1010, rk, true, 42);
  if (sk > 0) { c.save(); c.translate(830, 800); c.scale(Math.min(sk, 1.05) * 1.35, Math.min(sk, 1.05) * 1.35); wbunch(0, 0, 1, .06); c.restore(); } tag(TX.sauv, 830, 1010, sk, true, 42);
  if (bk > 0) { c.save(); c.translate(540, 560); c.scale(Math.min(bk, 1.05) * .62, Math.min(bk, 1.05) * .62); butterBlock(0, 0, 1); c.restore(); } noSign(540, 555, 92, nk);
  if (fk > 0) { c.save(); c.translate(400, 1230); c.scale(Math.min(fk, 1.05), Math.min(fk, 1.05)); lemon(0, 0, 62); c.restore(); c.save(); c.translate(680, 1225); c.scale(Math.min(fk, 1.05) * .75, Math.min(fk, 1.05) * .75); apple(0, 0, 1); c.restore(); }
  tag(TX.fresh, 540, 1380, fk, false, 42); }
function shLees(t) { bgPaper(t, .1); const st = io(seg(t, T.stir - .3, T.stir + .6));
  barrelCut(540, 960, 1.05, t, st);
  tag(TX.creamy, 540, 440, pop(t, T.creamy - .2, .45), true, 48);
  tag(TX.lees, 300, 1330, pop(t, T.lees - .1, .4), true, 42); tag(TX.dead, 300, 1415, pop(t, T.lees + .4, .4), false, 34);
  tag(TX.baton, 790, 1370, pop(t, T.baton - .2, .45), true, 46); }
function shOak(t) { bgPaper(t, .15); const ok = pop(t, T.oak - .3, .5), vk = pop(t, T.vanilla - .15, .45), tk = pop(t, T.toast - .15, .45);
  if (ok > 0) { c.save(); c.translate(540, 830); c.scale(Math.min(ok, 1.05) * 1.9, Math.min(ok, 1.05) * 1.9); barrel_(t); c.restore(); }
  tag(TX.oak, 540, 470, pop(t, T.oak - .1, .4), true, 46);
  if (vk > 0) { c.save(); c.translate(270, 1240); disc(0, 0, 130 * Math.min(vk, 1.05)); c.scale(Math.min(vk, 1.05) * .75, Math.min(vk, 1.05) * .75); vanillaPods(0, 10, 1); c.restore(); } tag(TX.vanilla, 270, 1420, vk, false, 40);
  if (tk > 0) { c.save(); c.translate(810, 1240); disc(0, 0, 130 * Math.min(tk, 1.05)); c.scale(Math.min(tk, 1.05) * .78, Math.min(tk, 1.05) * .78); toastSlice(0, 4, 1); c.restore(); } tag(TX.toast, 810, 1420, tk, false, 40); }
function barrel_(t) {   // a barrel lying on its side, seen from the front
  const g = c.createLinearGradient(0, -110, 0, 110); g.addColorStop(0, '#7a4a22'); g.addColorStop(.5, '#b4773a'); g.addColorStop(1, '#6b3f1c'); c.fillStyle = g;
  c.beginPath(); c.moveTo(-150, -100); c.quadraticCurveTo(0, -130, 150, -100); c.quadraticCurveTo(170, 0, 150, 100); c.quadraticCurveTo(0, 130, -150, 100); c.quadraticCurveTo(-170, 0, -150, -100); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(58,36,16,.45)'; c.lineWidth = 3; [-60, -20, 20, 60].forEach((yy) => { c.beginPath(); c.moveTo(-158, yy); c.quadraticCurveTo(0, yy * 1.15, 158, yy); c.stroke(); });
  c.strokeStyle = '#3a2410'; c.lineWidth = 9; [-110, 110].forEach((xx) => { c.beginPath(); c.moveTo(xx, -112); c.quadraticCurveTo(xx * 1.12, 0, xx, 112); c.stroke(); });
  c.fillStyle = '#3a2410'; c.beginPath(); c.arc(0, -4, 9, 0, 7); c.fill(); }
function shPay(t) { bgPaper(t, .25); const P = [[220, 640], [540, 590], [860, 640]], ats = [T.p1, T.p2, T.p3];
  P.forEach(([x, y], i) => { const k = pop(t, ats[i] - .15, .45); if (k <= 0) return; c.save(); c.translate(x, y); c.scale(Math.min(k, 1.05) * 1.12, Math.min(k, 1.05) * 1.12); disc(0, 0, 120);
    if (i === 0) { c.scale(.55, .55); butterBlock(0, 0, 1); } else if (i === 1) { c.scale(.62, .62); vanillaPods(0, 14, 1); } else { c.scale(.68, .68); toastSlice(0, 6, 1); } c.restore();
    tag([TX.butter, TX.vanilla, TX.toast][i], x, y + 180, k, false, 40); });
  const ck = pop(t, T.choices - .3, .5); if (ck > 0) { c.save(); c.translate(540, 1130); c.scale(Math.min(ck, 1.05), Math.min(ck, 1.05)); glass(0, -30, .8, GOLD[0], GOLD[1], .8, t); c.restore(); sparkle(540, 1040, seg(t, T.choices, T.choices + .8), 10, 120); }
  tag(TX.choices, 540, 1430, ck, true, 50); }
SH = [[0, shHook, 1, 0], [S.malo - .05, shMalo, 0, 1], [S.name - .05, shName, 0, 1], [S.diac - .05, shDiac, 0, 1], [S.redwhite - .05, shRedWhite, 0, 1], [S.chard - .05, shChard, 1, 0],
  [S.fresh - .05, shFresh, 0, 1], [S.lees - .05, shLees, 0, 1], [S.oak - .05, shOak, 0, 1], [S.pay - .05, shPay, 0, 1], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
