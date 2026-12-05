/* Reel "why is Amarone so powerful?" (Dec 2026) — uses kit.js. Valpolicella, north of Verona; Corvina, Corvinone, Rondinella; the best
   bunches dried on racks or in crates in airy lofts (fruttai) for 3–4 months, losing about a third of their weight; fermented dry,
   often 15% abv or more; the name from "amaro" (dry, unlike the sweet Recioto); the legend of a forgotten Recioto; Ripasso made on
   its pomace; dried cherry, raisin, chocolate, spice. Facts: WSET Level 3 (Italy: Veneto), Consorzio Tutela Vini Valpolicella.
   Footage: an autumn vineyard (the last words); the rest is drawn, maps from Natural Earth (amaronemap.js). */
'use strict';
kitScenes(['hook', 'where', 'grapes', 'dry', 'months', 'ferm', 'name', 'legend', 'ripasso', 'taste', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk';
kitLoad([['gAsk', 'img/goats/goat-resting-by-barrel-with-red-wine.webp'], ['map', 'tools/social/pilot/amaronemap.js']]);
let AM = null; KIT.after = () => { const M = window.AMARONEMAP, P = (b) => ({ ...b, P: Object.fromEntries(Object.entries(b.p).map(([k, d]) => [k, new Path2D(d)])) }); AM = { it: P(M.it), vr: P(M.vr) }; };
const T = {
  h2: LNt('hook', 1),
  valpo: wordT(LI('where'), 'valpolicella', .35), hills: wordT(LI('where'), 'colline', .55), verona: wordT(LI('where'), 'verona', .95),
  g1: wordT(LI('grapes'), 'corvina', .6), g2: wordT(LI('grapes'), 'corvinone', .78), g3: wordT(LI('grapes'), 'rondinella', .95),
  racks: wordT(LI('dry'), 'graticci', .45), crates: wordT(LI('dry'), 'cassette', .6), air: wordT(LI('dry'), 'daria', .75), loft: wordT(LI('dry'), 'fruttai', .95),
  months: wordT(LI('months'), 'mesi', .3), weight: wordT(LI('months'), 'peso', .55), sugar: wordT(LI('months'), 'zuccheri', .65), aroma: wordT(LI('months'), 'aromi', .72), colour: wordT(LI('months'), 'colore', .8),
  dryw: wordT(LI('ferm'), 'secchi', .4), alc: wordT(LI('ferm'), 'alcol', .6), abv: wordT(LI('ferm'), '15', .8),
  amarone: wordT(LI('name'), 'amarone', .15), amaro: wordT(LI('name'), 'amaro', .3), secco: wordT(LI('name'), 'secco', .45), recioto: wordT(LI('name'), 'recioto', .7), dolce: wordT(LI('name'), 'dolce', .95),
  chance: wordT(LI('legend'), 'caso', .3), forgot: wordT(LI('legend'), 'dimenticato', .6), much: wordT(LI('legend'), 'troppo', .95),
  pomace: wordT(LI('ripasso'), 'vinacce', .15), valpow: wordT(LI('ripasso'), 'valpolicella', .7), ripasso: wordT(LI('ripasso'), 'ripasso', .95),
  cherry: wordT(LI('taste'), 'ciliegia', .25), raisin: wordT(LI('taste'), 'uvetta', .55), choc: wordT(LI('taste'), 'cioccolato', .7), spice: wordT(LI('taste'), 'spezie', .95),
  p2: wordT(LI('pay'), 'tanto', .3),
};
const DARK = ['#4a0818', '#16020a'];
/* ---------- pictures ---------- */
function raisinBunch(x, y, s, k, rot = 0) {   // a bunch of red grapes; k 0..1: drying into raisins (smaller, darker, wrinkled)
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  c.strokeStyle = '#6b4a22'; c.lineWidth = 8; c.beginPath(); c.moveTo(0, -95); c.quadraticCurveTo(8, -120, 26, -130); c.stroke();
  const rows = [5, 5, 4, 4, 3, 2, 1]; let yy = -80; const r = 16 * (1 - .3 * k);
  rows.forEach((n) => { for (let i = 0; i < n; i++) { const xx = (i - (n - 1) / 2) * 30 * (1 - .12 * k), g = c.createRadialGradient(xx - 6, yy - 6, 2, xx, yy, r + 1);
    g.addColorStop(0, k > .5 ? '#8a4a5a' : '#8a5aa8'); g.addColorStop(1, k > .5 ? '#2a0a14' : '#2a1238'); c.fillStyle = g; c.beginPath(); c.arc(xx, yy, r, 0, 7); c.fill();
    if (k > .3) { c.strokeStyle = `rgba(0,0,0,${.35 * k})`; c.lineWidth = 2; c.beginPath(); c.arc(xx + 3, yy + 2, r * .55, 3.6, 5.2); c.stroke(); }
    c.fillStyle = `rgba(255,255,255,${.35 * (1 - k * .7)})`; c.beginPath(); c.arc(xx - 6, yy - 6, 4, 0, 7); c.fill(); } yy += 25 * (1 - .12 * k); });
  c.restore(); }
function rack(x, y, w, k, t, crate) {   // a cane rack (or a crate) with bunches lying on it
  c.save(); c.translate(x, y);
  if (crate) { c.fillStyle = '#c9a46a'; rr(-w / 2, -40, w, 60, 8); c.fill(); c.strokeStyle = '#9a7440'; c.lineWidth = 4; for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(-w / 2 + i * w / 6, -40); c.lineTo(-w / 2 + i * w / 6, 20); c.stroke(); } }
  else { c.strokeStyle = '#b48a4a'; c.lineWidth = 6; c.beginPath(); c.moveTo(-w / 2, 20); c.lineTo(w / 2, 20); c.stroke(); c.strokeStyle = '#d4b070'; c.lineWidth = 3; for (let i = 0; i < 26; i++) { c.beginPath(); c.moveTo(-w / 2 + i * w / 25, 14); c.lineTo(-w / 2 + i * w / 25, 26); c.stroke(); } }
  const n = Math.round(w / 110); for (let i = 0; i < n; i++) raisinBunch(-w / 2 + 60 + i * (w - 120) / Math.max(1, n - 1), crate ? -50 : 0, .42, k, Math.PI / 2 + (i % 2 ? .2 : -.2));
  c.restore(); }
function wind(x, y, w, t, a) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.strokeStyle = '#7fb0c8'; c.lineWidth = 5; c.lineCap = 'round';
  for (let i = 0; i < 3; i++) { const p = (t * .5 + i / 3) % 1, xx = x + p * w; c.globalAlpha = a * Math.sin(p * Math.PI); c.beginPath(); for (let j = 0; j <= 16; j++) { const px = xx + j * 9, py = y + i * 34 + Math.sin(j * .6 + t * 4) * 7; j ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke(); } c.restore(); }
function sugarCubes(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); [[-30, 14], [30, 14], [0, -26]].forEach(([a, b]) => { c.fillStyle = '#fbfbf6'; rr(a - 26, b - 26, 52, 52, 8); c.fill(); c.strokeStyle = '#cfc8b4'; c.lineWidth = 3; c.stroke();
  c.fillStyle = 'rgba(200,190,170,.5)'; for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(a - 14 + rnd(i + a) * 28, b - 14 + rnd(i + b + 3) * 28, 2, 0, 7); c.fill(); } }); c.restore(); }
function aromaIcon(x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = K.wineL; c.lineWidth = 8; c.lineCap = 'round'; for (let i = 0; i < 3; i++) { c.beginPath(); for (let j = 0; j <= 12; j++) { const yy = 40 - j * 8, xx = -30 + i * 30 + Math.sin(j * .7 + t * 3 + i) * 10; j ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); } c.restore(); }
function dropIcon(x, y, s, col = '#5a0a1e') { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.beginPath(); c.moveTo(0, -50); c.bezierCurveTo(30, -10, 40, 10, 40, 22); c.arc(0, 22, 40, 0, Math.PI); c.bezierCurveTo(-40, 10, -30, -10, 0, -50); c.fill();
  c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(-14, 18, 7, 13, .3, 0, 7); c.fill(); c.restore(); }
function gaugeV(x, y, h, v, col, lab, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); rr(x - 26, y - h, 52, h, 26); c.fillStyle = 'rgba(255,255,255,.75)'; c.fill(); c.strokeStyle = K.gold; c.lineWidth = 4; c.stroke();
  c.save(); rr(x - 26, y - h, 52, h, 26); c.clip(); c.fillStyle = col; c.fillRect(x - 26, y - h * v, 52, h * v); c.restore(); c.restore(); tag(lab, x, y + 48, k, false, 32); }
function cobweb(x, y, r, a) { if (a <= 0) return; c.save(); c.translate(x, y); c.globalAlpha = a; c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 2;
  for (let i = 0; i < 6; i++) { const an = Math.PI / 2 * i / 5; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(an) * r, Math.sin(an) * r); c.stroke(); }
  for (let j = 1; j <= 4; j++) { c.beginPath(); for (let i = 0; i < 6; i++) { const an = Math.PI / 2 * i / 5, rr2 = r * j / 4; i ? c.lineTo(Math.cos(an) * rr2, Math.sin(an) * rr2) : c.moveTo(Math.cos(an) * rr2, Math.sin(an) * rr2); } c.stroke(); } c.restore(); }
function barrelSide(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s);   // a barrel lying on its side, seen from the front
  const g = c.createLinearGradient(0, -110, 0, 110); g.addColorStop(0, '#6a3e1c'); g.addColorStop(.5, '#a06a34'); g.addColorStop(1, '#5a3416'); c.fillStyle = g;
  c.beginPath(); c.moveTo(-150, -100); c.quadraticCurveTo(0, -130, 150, -100); c.quadraticCurveTo(170, 0, 150, 100); c.quadraticCurveTo(0, 130, -150, 100); c.quadraticCurveTo(-170, 0, -150, -100); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(40,24,10,.45)'; c.lineWidth = 3; [-60, -20, 20, 60].forEach((yy) => { c.beginPath(); c.moveTo(-158, yy); c.quadraticCurveTo(0, yy * 1.15, 158, yy); c.stroke(); });
  c.strokeStyle = '#2e1c0c'; c.lineWidth = 9; [-110, 110].forEach((xx) => { c.beginPath(); c.moveTo(xx, -112); c.quadraticCurveTo(xx * 1.12, 0, xx, 112); c.stroke(); }); c.restore(); }
function vat(x, y, s, col, t, skins) { c.save(); c.translate(x, y); c.scale(s, s); c.save(); rr(-150, -200, 300, 400, 30); c.clip();
  const g = c.createLinearGradient(-150, 0, 150, 0); g.addColorStop(0, '#cfd5da'); g.addColorStop(.5, '#f3f5f6'); g.addColorStop(1, '#bfc6cc'); c.fillStyle = g; c.fillRect(-150, -200, 300, 400);
  const w = c.createLinearGradient(0, -110, 0, 200); w.addColorStop(0, col[0]); w.addColorStop(1, col[1]); c.fillStyle = w; c.fillRect(-150, -110 + Math.sin(t * 2) * 3, 300, 320);
  if (skins) for (let i = 0; i < 22; i++) { c.fillStyle = i % 3 ? '#1e0410' : '#3a0a20'; c.beginPath(); c.ellipse(-130 + (i % 11) * 26, -104 + Math.floor(i / 11) * 18 + Math.sin(t * 2 + i) * 3, 14, 8, i, 0, 7); c.fill(); }
  c.restore(); c.strokeStyle = '#7d868e'; c.lineWidth = 7; rr(-150, -200, 300, 400, 30); c.stroke(); c.restore(); }
function bottle(x, y, s, col, lab) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; rr(-55, -150, 110, 300, 30); c.fill(); rr(-22, -235, 44, 100, 12); c.fill();
  c.fillStyle = 'rgba(255,255,255,.18)'; rr(-42, -130, 14, 250, 7); c.fill(); c.fillStyle = '#efe2c2'; rr(-46, -30, 92, 100, 8); c.fill(); c.strokeStyle = K.gold; c.lineWidth = 3; c.stroke();
  if (lab) fitTxt(lab, 0, 20, 22, 80, { serif: true, w: 800, col: K.wine }); c.restore(); }
function cherry2(x, y, r) { c.save(); c.translate(x, y); c.strokeStyle = '#5f7f2e'; c.lineWidth = r * .12; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -r * .3); c.quadraticCurveTo(r * .2, -r * 1.1, r * .7, -r * 1.25); c.stroke();
  const g = c.createRadialGradient(-r * .2, -r * .1, 2, 0, r * .1, r * .62); g.addColorStop(0, '#c2263a'); g.addColorStop(1, '#4a0614'); c.fillStyle = g; c.beginPath(); c.arc(0, r * .15, r * .58, 0, 7); c.fill();
  c.fillStyle = 'rgba(255,255,255,.4)'; c.beginPath(); c.ellipse(-r * .2, -r * .05, r * .1, r * .16, .4, 0, 7); c.fill(); c.restore(); }
function chocolate(x, y, r) { c.save(); c.translate(x, y); c.rotate(-.2); c.fillStyle = '#4a2a16'; rr(-r * .8, -r * .55, r * 1.6, r * 1.1, 8); c.fill(); c.strokeStyle = '#2e180a'; c.lineWidth = 4;
  for (let i = 1; i < 3; i++) { c.beginPath(); c.moveTo(-r * .8 + i * r * 1.6 / 3, -r * .55); c.lineTo(-r * .8 + i * r * 1.6 / 3, r * .55); c.stroke(); } c.beginPath(); c.moveTo(-r * .8, 0); c.lineTo(r * .8, 0); c.stroke(); c.restore(); }
function spices(x, y, r) { c.save(); c.translate(x, y); c.fillStyle = '#8a4a1c'; c.save(); c.rotate(-.5); rr(-r * .9, -r * .14, r * 1.8, r * .28, r * .14); c.fill(); c.strokeStyle = '#5a2e10'; c.lineWidth = 3; c.stroke(); c.restore();   // cinnamon
  c.save(); c.translate(r * .25, r * .3); c.fillStyle = '#6a3a1a'; c.beginPath(); for (let i = 0; i < 16; i++) { const an = i / 16 * Math.PI * 2, rr2 = i % 2 ? r * .18 : r * .46; c.lineTo(Math.cos(an) * rr2, Math.sin(an) * rr2); } c.closePath(); c.fill(); c.restore(); c.restore(); }   // star anise
function stamp(s, x, y, k, rot = -.14) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); const z = lerp(1.6, 1, Math.min(1, k)); c.scale(z, z); c.globalAlpha = Math.min(1, k * 1.4);
  c.font = '800 64px "DM Sans"'; const w = c.measureText(s).width + 60; c.strokeStyle = '#c0392b'; c.lineWidth = 7; rr(-w / 2, -50, w, 100, 14); c.stroke(); txt(s, 0, 4, 64, { w: 800, col: '#c0392b' }); c.restore(); }
function drawMap(M, s, cx, cy, layers) { c.save(); cam(cx, cy, s); for (const [k, fill, stroke, lw] of layers) { const p = M.P[k]; if (!p) continue; if (fill) { c.fillStyle = fill; c.fill(p); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw / s; c.stroke(p); } } c.restore(); }

/* ---------- shots ---------- */
function shHook(t) { const g = c.createRadialGradient(540, 980, 60, 540, 980, 1100); g.addColorStop(0, '#4a0e1a'); g.addColorStop(.55, '#22060c'); g.addColorStop(1, '#0e0306'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const dk = seg(t, T.h2 - .3, T.h2 + 1.2); raisinBunch(260, 1260, 1.05 * (1 + .02 * Math.sin(t * 2)), dk, -.3); raisinBunch(830, 1290, .95, dk, .35);
  glass(540, 1060, 1.3, DARK[0], DARK[1], .82, t);
  title2(TX.q1, null, 460, pop(t, .3, .5), true, 128); const k2 = pop(t, T.h2 - .2, .45); if (k2 > 0) { c.save(); c.translate(540, 610); c.scale(Math.min(k2, 1.05), Math.min(k2, 1.05)); c.shadowColor = 'rgba(10,4,6,.85)'; c.shadowBlur = 30; fitTxt(TX.q2, 0, 0, 84, 940, { serif: true, w: 800, col: '#f3d488' }); c.restore(); } }
function shWhere(t) { sea(false); const a = S.where, M = AM.vr, z = io(seg(t, a, T.verona + .4)), s = lerp(1.0, 1.1, z), cx = 560, cy = lerp(610, 585, z);
  drawMap(M, s, cx, cy, [['ITA', K.land, null, 0], ['VR', '#efe2c2', '#a07848', 3], ['garda', '#9cc8de', '#6a9ab4', 2]]);
  c.save(); cam(cx, cy, s); riverLine(M.riv.adige, seg(t, a, a + 1), s, 7); riverLine(M.riv.mincio, seg(t, a + .2, a + 1.2), s, 5); c.restore();
  const vk = seg(t, T.valpo - .25, T.valpo + .45); if (vk > 0) { c.save(); cam(cx, cy, s); c.globalAlpha = vk; c.fillStyle = 'rgba(94,18,48,.32)'; c.fill(M.P.valpo); c.strokeStyle = K.wine; c.lineWidth = 4 / s; c.setLineDash([12 / s, 8 / s]); c.stroke(M.P.valpo); c.restore(); }
  const P = (p) => atMap(p[0], p[1], s, cx, cy), [vx, vy] = P(M.pt.verona), [qx, qy] = P(M.pt.valpo), [gx, gy] = P(M.pt.garda);
  for (let i = 0; i < 3; i++) { const hk = pop(t, T.hills - .2 + i * .1, .4); if (hk > 0) mountains(qx - 120 + i * 120, qy + 30, .42 * Math.min(hk, 1.05), false); }
  pin(vx, vy, pop(t, Math.min(T.verona - .3, a + .4), .4)); tag(TX.verona, vx, vy + 60, pop(t, Math.min(T.verona - .2, a + .5), .4), true, 44);
  tag(TX.valpo, qx, qy - 110, pop(t, T.valpo, .45), true, 50); tag(TX.garda, gx - 20, gy, pop(t, a + .6, .4), false, 34, '#e6f2fa');
  const ak = seg(t, T.verona - .1, T.verona + .5); if (ak > 0) { c.save(); c.strokeStyle = K.gold; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(vx, vy - 86); c.lineTo(vx, lerp(vy - 86, qy - 6, ak)); c.stroke();
    if (ak > .95) { c.fillStyle = K.gold; c.beginPath(); c.moveTo(vx, qy - 26); c.lineTo(vx - 18, qy + 6); c.lineTo(vx + 18, qy + 6); c.closePath(); c.fill(); } c.restore(); }
  vignette();
  const ik = pop(t, a + .15, .45); if (ik > 0) { const I = AM.it, sc = .26; c.save(); c.translate(870, 1290); c.scale(Math.min(ik, 1.05), Math.min(ik, 1.05));   // where it is in Italy
    c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 20; rr(-150, -165, 300, 330, 26); c.fillStyle = 'rgba(232,240,240,.96)'; c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = K.gold; c.lineWidth = 3; c.stroke();
    c.save(); rr(-150, -165, 300, 330, 26); c.clip(); c.translate(-I.w * sc / 2, -I.h * sc / 2 - 10); c.scale(sc, sc); for (const k of ['FRA', 'CHE', 'AUT', 'SVN', 'HRV', 'DEU', 'BIH', 'TUN']) if (I.P[k]) { c.fillStyle = K.land2; c.fill(I.P[k]); }
    c.fillStyle = K.land; c.fill(I.P.ITA); c.strokeStyle = '#8a6a3a'; c.lineWidth = 3 / sc; c.stroke(I.P.ITA);
    const [ix, iy] = I.pt.verona; c.fillStyle = '#c8303f'; c.beginPath(); c.arc(ix, iy, 9 / sc, 0, 7); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 3 / sc; c.stroke(); c.restore();
    c.restore(); tag(TX.italy, 870, 1470, ik, true, 30); } }
function shGrapes(t) { bgPaper(t, .1); const G = [[TX.corvina, T.g1, 270, 1], [TX.corvinone, T.g2, 540, 1.15], [TX.rondinella, T.g3, 810, .92]];
  tag(TX.local, 540, 450, pop(t, S.grapes + .1, .4), true, 46);
  G.forEach(([n, at, x, sz]) => { const k = pop(t, at - .25, .45); if (k <= 0) return; c.save(); c.translate(x, 900); c.scale(Math.min(k, 1.05) * 1.3 * sz, Math.min(k, 1.05) * 1.3 * sz); bunch(0, 0, 1, true, Math.sin(t * 1.5 + x) * .04); c.restore(); tag(n, x, 1180, k, true, 40); }); }
function shDry(t) { bgPaper(t, .1); const a = S.dry;
  c.save(); c.fillStyle = 'rgba(122,83,32,.08)'; rr(70, 420, 940, 1010, 30); c.fill(); c.strokeStyle = 'rgba(122,83,32,.25)'; c.lineWidth = 4; c.stroke(); c.restore();   // the loft
  c.save(); c.fillStyle = '#d6e8ef'; rr(110, 470, 200, 240, 12); c.fill(); c.strokeStyle = '#8a6a3a'; c.lineWidth = 8; c.stroke(); c.beginPath(); c.moveTo(210, 470); c.lineTo(210, 710); c.moveTo(110, 590); c.lineTo(310, 590); c.stroke(); c.restore();   // the window
  wind(330, 540, 520, t, seg(t, T.air - .5, T.air + .2));
  const rk = pop(t, Math.min(T.racks - .3, a + .4), .45), ck = pop(t, T.crates - .25, .45);
  [800, 960, 1120].forEach((y, i) => { const k = pop(t, a + .3 + i * .15, .45); if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); rack(540, y, 760, 0, t, false); c.restore(); } });
  if (ck > 0) { c.save(); c.globalAlpha = Math.min(1, ck); rack(330, 1300, 360, 0, t, true); rack(750, 1300, 360, 0, t, true); c.restore(); }
  tag(TX.racks, 860, 700, rk, true, 40); tag(TX.crates, 540, 1390, ck, true, 40); tag(TX.air, 640, 470, pop(t, T.air, .4), false, 34, '#e6f2fa'); tag(TX.fruttaio, 540, 380, pop(t, T.loft - .15, .45), true, 50); }
function shMonths(t) { bgPaper(t, .1); const a = S.months, dk = io(seg(t, a + .2, T.weight + .3));
  const fmt = (m) => { try { return new Intl.DateTimeFormat(TL.lang, { month: 'short' }).format(new Date(2026, m, 15)); } catch (e) { return String(m + 1); } };
  const MS = [9, 10, 11, 0]; MS.forEach((m, i) => { const on = seg(t, a + .2 + i * (T.months - a) / 4, a + .4 + i * (T.months - a) / 4), x = 225 + i * 210;
    c.save(); c.translate(x, 470); const z = .9 + .1 * on; c.scale(z, z); c.fillStyle = on > .5 ? K.wine : 'rgba(255,255,255,.7)'; rr(-90, -55, 180, 110, 22); c.fill(); c.strokeStyle = K.gold; c.lineWidth = 3; c.stroke();
    txt(fmt(m).replace('.', '').toUpperCase(), 0, 4, 44, { w: 800, col: on > .5 ? K.foam : K.bronze }); c.restore(); });
  tag(TX.months, 540, 590, pop(t, T.months - .2, .4), true, 40);
  raisinBunch(540, 930, 1.75, dk);
  const wk = pop(t, T.weight - .3, .45); if (wk > 0) { c.save(); c.globalAlpha = Math.min(1, wk); rr(260, 1140, 560, 44, 22); c.fillStyle = 'rgba(255,255,255,.75)'; c.fill(); c.strokeStyle = K.gold; c.lineWidth = 3; c.stroke();
    rr(260, 1140, 560 * lerp(1, .66, io(seg(t, T.weight - .3, T.weight + .4))), 44, 22); c.fillStyle = K.wineL; c.fill(); c.restore(); } tag(TX.weight, 540, 1235, pop(t, T.weight, .4), true, 40);
  const IK = [[TX.sugar, T.sugar, 250], [TX.aroma, T.aroma, 540], [TX.colour, T.colour, 830]];
  IK.forEach(([n, at, x], i) => { const k = pop(t, at - .2, .4); if (k <= 0) return; c.save(); c.translate(x, 1380); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); disc(0, 0, 70);
    if (i === 0) sugarCubes(0, 4, .62); else if (i === 1) aromaIcon(0, 4, .8, t); else dropIcon(0, 0, .72); c.restore(); tag(n, x, 1478, k, false, 32); }); }
function shFerm(t) { bgPaper(t, .1); const a = S.ferm, u = io(seg(t, a + .3, T.abv));
  vat(540, 900, 1.3, DARK, t, true);
  for (let i = 0; i < 16; i++) { const p = (t * .7 + rnd(i)) % 1; c.fillStyle = `rgba(255,255,255,${.5 * Math.sin(p * Math.PI)})`; c.beginPath(); c.arc(400 + rnd(i + 3) * 280, 1120 - p * 260, 6 + rnd(i) * 6, 0, 7); c.fill(); }
  gaugeV(150, 1100, 380, lerp(.85, .05, u), '#f2d27a', TX.sugar, pop(t, a + .1, .4)); gaugeV(930, 1100, 380, lerp(.05, .78, u), K.wine, TX.abv, pop(t, a + .1, .4));
  tag(TX.dry, 540, 520, pop(t, T.dryw - .15, .4), true, 50); tag(TX.abv, 540, 1300, pop(t, T.abv - .1, .45), true, 50); }
function shName(t) { bgPaper(t, .15); const a = S.name, k1 = pop(t, T.amaro - .3, .45), grow = io(seg(t, T.amaro + .2, T.secco - .1));
  qmark(540, 560, 150, pop(t, a + .1, .45) * (1 - seg(t, T.amaro - .5, T.amaro - .25)));   // "E il nome?"
  if (k1 > 0) { c.save(); c.translate(540, 520); c.scale(Math.min(k1, 1.05), Math.min(k1, 1.05)); c.shadowColor = 'rgba(255,250,235,.95)'; c.shadowBlur = 22;
    fitTxt(grow < .5 ? '«' + TX.amaro + '»' : TX.amarone, 0, 0, 130, 940, { serif: true, w: 800, col: K.wine }); c.restore(); }
  const ak = pop(t, T.secco - .3, .45), rk = pop(t, T.recioto - .2, .45);
  if (ak > 0) { c.save(); c.translate(300, 960); c.scale(Math.min(ak, 1.05), Math.min(ak, 1.05)); glass(0, 0, 1, DARK[0], DARK[1], .8, t); c.restore(); tag(TX.amarone, 300, 1270, ak, true, 44); tag(TX.secco, 300, 1355, pop(t, T.secco, .4), false, 38); }
  if (rk > 0) { c.save(); c.translate(780, 960); c.scale(Math.min(rk, 1.05), Math.min(rk, 1.05)); glass(0, 0, .85, '#8a1a3a', '#4a0818', .6, t); c.restore(); sugarCubes(880, 1150, .55 * Math.min(1, pop(t, T.dolce - .2, .4)));
    tag(TX.recioto, 780, 1270, rk, true, 44, '#8a2a4f'); tag(TX.dolce, 780, 1355, pop(t, T.dolce - .1, .4), false, 38); } }
function shLegend(t) { const g = c.createRadialGradient(540, 900, 80, 540, 900, 1000); g.addColorStop(0, '#3a2414'); g.addColorStop(1, '#120a04'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const a = S.legend; barrelSide(540, 980, 2.1); cobweb(220, 720, 180, seg(t, T.forgot - .6, T.forgot)); cobweb(860, 760, 120, seg(t, T.forgot - .4, T.forgot + .2));
  for (let i = 0; i < 20; i++) { const p = (t * .08 + rnd(i)) % 1; c.fillStyle = `rgba(255,240,210,${.25 * Math.sin(p * Math.PI)})`; c.beginPath(); c.arc(rnd(i + 5) * W, 400 + p * 1100, 3, 0, 7); c.fill(); }   // dust in the light
  tag(TX.forgotten, 540, 520, pop(t, T.forgot - .2, .45), false, 42); stamp(TX.legend, 540, 1330, pop(t, T.chance - .1, .4)); }
function shRipasso(t) { bgPaper(t, .1); const a = S.ripasso, pk = pop(t, T.pomace - .25, .45), vk = pop(t, T.valpow - .4, .45), mv = io(seg(t, T.valpow - .2, T.valpow + .6)), bk = pop(t, T.ripasso - .3, .45);
  if (pk > 0) { c.save(); c.translate(240, 860); c.scale(Math.min(pk, 1.05), Math.min(pk, 1.05)); c.fillStyle = '#2a0612'; c.beginPath(); c.ellipse(0, 60, 170, 70, 0, 0, 7); c.fill();   // the pomace: a heap of dark skins
    for (let i = 0; i < 26; i++) { const an = rnd(i) * Math.PI, r = 40 + rnd(i + 3) * 120; c.fillStyle = i % 2 ? '#4a0c22' : '#1a0208'; c.beginPath(); c.ellipse(Math.cos(an) * r, 60 - Math.sin(an) * r * .5, 22, 12, i, 0, 7); c.fill(); } c.restore(); }
  tag(TX.vinacce, 240, 1010, pk, true, 36);
  if (vk > 0) { c.save(); c.translate(780, 870); c.scale(Math.min(vk, 1.05) * .9, Math.min(vk, 1.05) * .9); vat(0, 0, 1, ['#9a1a3a', '#5a0a20'], t, mv > .5); c.restore(); tag(TX.valpowine, 780, 1100, vk, true, 38); }
  if (mv > 0 && mv < 1) for (let i = 0; i < 8; i++) { const p = cl(mv * 1.4 - i * .05), x = lerp(260, 760, p), y = 820 - Math.sin(p * Math.PI) * 220; c.fillStyle = '#2a0612'; c.beginPath(); c.ellipse(x + i * 8, y + i * 6, 16, 9, i, 0, 7); c.fill(); }
  if (bk > 0) { c.save(); c.translate(540, 1300); c.scale(Math.min(bk, 1.05), Math.min(bk, 1.05)); bottle(0, 0, .72, '#3a0612', TX.ripasso); c.restore(); tag(TX.ripasso, 760, 1320, bk, true, 48); } }
function shTaste(t) { bgPaper(t, .2); glass(540, 900, 1.1, DARK[0], DARK[1], .8, t);
  const I = [[TX.cherry, T.cherry, 230, 640], [TX.raisin, T.raisin, 850, 640], [TX.choc, T.choc, 230, 1180], [TX.spice, T.spice, 850, 1180]];
  I.forEach(([n, at, x, y], i) => { const k = pop(t, at - .2, .45); if (k <= 0) return; c.save(); c.translate(x, y); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); disc(0, 0, 110);
    if (i === 0) cherry2(0, 10, 80); else if (i === 1) raisinBunch(0, 20, .5, 1); else if (i === 2) chocolate(0, 0, 70); else spices(0, 0, 80); c.restore(); tag(n, x, y + 150, k, false, 34); }); }
function shPay(t) { topShade(.55); bottomShade(.55);   // footage: a vineyard in autumn colours
  const k1 = pop(t, S.pay - .1, .45), k2 = pop(t, T.p2 - .2, .45);
  if (k1 > 0) { c.save(); c.globalAlpha = Math.min(1, k1); c.translate(540, 470); c.shadowColor = 'rgba(10,4,6,.85)'; c.shadowBlur = 30; fitTxt(TX.pay1, 0, 0, 112, 920, { serif: true, w: 800, col: K.foam }); c.restore(); }
  if (k2 > 0) { c.save(); c.globalAlpha = Math.min(1, k2); c.translate(540, 610); c.shadowColor = 'rgba(10,4,6,.85)'; c.shadowBlur = 30; fitTxt(TX.pay2, 0, 0, 112, 920, { serif: true, w: 800, col: '#f3d488' }); c.restore(); } }
SH = [[0, shHook, 1, 1], [S.where - .05, shWhere, 0, 1], [S.grapes - .05, shGrapes, 0, 1], [S.dry - .05, shDry, 0, 1], [S.months - .05, shMonths, 0, 1], [S.ferm - .05, shFerm, 0, 1],
  [S.name - .05, shName, 0, 1], [S.legend - .05, shLegend, 1, 1], [S.ripasso - .05, shRipasso, 0, 1], [S.taste - .05, shTaste, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
