/* Reel "noble rot" (Dec 2026) — uses kit.js. Grapes that look rotten make some of the most famous sweet wines: Botrytis
   cinerea, morning mists and dry sunny afternoons, the berry shrivels and its sugar and acidity concentrate; the same fungus in
   the rain is grey rot. Sauternes (the cold Ciron meets the Garonne: mist), picking in several passes, berry by berry; Tokaj
   (a good picker gathers under 10 kg of aszú berries a day); apricot, honey, citrus; the best age beyond a hundred years.
   Facts: Ephytia/INRAE (noble rot), Wikipedia (Sauternes), Decanter (Tokaji Aszú). Maps: Natural Earth (mkmap_noble.py). */
'use strict';
kitScenes(['hook', 'fungus', 'climate', 'berry', 'grey', 'map', 'harvest', 'tokaj', 'taste', 'age', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk';
kitLoad([['gAsk', 'img/goats/goat-in-straw-hat-carrying-grape-basket.webp'], ['map', 'tools/social/pilot/noblemap.js']]);
let NM = null; KIT.after = () => { const M = window.NOBLEMAP; NM = { bdx: { ...M.bdx, fr: new Path2D(M.bdx.p.FRA) }, hu: { ...M.hu, P: Object.fromEntries(Object.entries(M.hu.p).map(([k, d]) => [k, new Path2D(d)])) } }; };
const T = {
  h2: LNt('hook', 1),
  fung: wordT(LI('fungus'), 'botrytis', .3), nob: wordT(LI('fungus'), 'nobile', .92),
  mist: wordT(LI('climate'), 'nebbie', .2), sun: wordT(LI('climate'), 'sole', .7),
  pore: wordT(LI('berry'), 'porosa', .3), evap: wordT(LI('berry'), 'evapora', .6), shr: wordT(LI('berry'), 'appassisce', .9),
  sug: wordT(LI('berry', 1), 'zuccheri', .05), acid: wordT(LI('berry', 1), 'acidità', .2), arom: wordT(LI('berry', 1), 'profumi', .8),
  rain: wordT(LI('grey'), 'pioggia', .22), grey: wordT(LI('grey'), 'grigia', .62), ruin: wordT(LI('grey'), 'rovina', .85),
  saut: wordT(LI('map'), 'sauternes', .1), bdx: wordT(LI('map'), 'bordeaux', .3), ciron: wordT(LI('map'), 'ciron', .62), gar: wordT(LI('map'), 'garonna', .95),
  pass: wordT(LI('harvest'), 'passaggi', .4), one: wordT(LI('harvest'), 'uno', .8),
  tok: wordT(LI('tokaj'), 'tokaj', .1), hun: wordT(LI('tokaj'), 'ungheria', .25), kg: wordT(LI('tokaj'), 'dieci', .75),
  apr: wordT(LI('taste'), 'albicocca', .25), hon: wordT(LI('taste'), 'miele', .35), cit: wordT(LI('taste'), 'agrumi', .45), fresh: wordT(LI('taste'), 'fresco', .75),
  cent: wordT(LI('age'), 'centanni', .85),
  e1: wordT(LI('pay'), 'fungo', .1), e2: wordT(LI('pay'), 'pazienza', .45),
};

/* ---------- pictures ---------- */
function wbunch(x, y, s, rot = 0, ripe = 0) {   // a bunch of white grapes (Sémillon), ripe 0..1 turns it golden-brown
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  c.strokeStyle = '#6b4a22'; c.lineWidth = 8; c.beginPath(); c.moveTo(0, -95); c.quadraticCurveTo(8, -120, 26, -130); c.stroke();
  c.fillStyle = '#6f9a4c'; c.beginPath(); c.ellipse(-34, -104, 34, 20, -.5, 0, 7); c.fill();
  const rows = [5, 5, 4, 4, 3, 2, 1]; let yy = -80;
  rows.forEach((n) => { for (let i = 0; i < n; i++) { const xx = (i - (n - 1) / 2) * 30, g = c.createRadialGradient(xx - 6, yy - 6, 2, xx, yy, 17);
    g.addColorStop(0, ripe > .5 ? '#e9c070' : '#f4eaa0'); g.addColorStop(1, ripe > .5 ? '#93622a' : '#b4a043'); c.fillStyle = g; c.beginPath(); c.arc(xx, yy, 16 * (1 - ripe * .15), 0, 7); c.fill();
    c.fillStyle = 'rgba(255,255,255,.4)'; c.beginPath(); c.arc(xx - 6, yy - 6, 4, 0, 7); c.fill(); } yy += 25; });
  c.restore(); }
function berry(x, y, r, shr, fuzz, t, grey = 0) {   // a big white-grape berry: shr 0..1 shrivels it (gold to brown), fuzz 0..1 the fungus on it, grey 0..1 grey rot
  c.save(); c.translate(x, y); const rr0 = r * lerp(1, .78, shr);
  const col1 = grey ? '#9aa09a' : (shr < .5 ? '#f3d77a' : '#d6a24e'), col2 = grey ? '#5d625c' : (shr < .5 ? '#b98a2a' : '#7a4a1c');
  const g = c.createRadialGradient(-rr0 * .35, -rr0 * .35, rr0 * .1, 0, 0, rr0 * 1.05); g.addColorStop(0, col1); g.addColorStop(1, col2);
  c.shadowColor = 'rgba(60,35,10,.3)'; c.shadowBlur = 30; c.shadowOffsetY = 12;
  c.fillStyle = g; c.beginPath(); for (let i = 0; i <= 60; i++) { const an = i / 60 * Math.PI * 2, w = 1 - shr * .07 * (Math.sin(an * 7 + 1) + Math.sin(an * 11 + 2) * .6); const xx = Math.cos(an) * rr0 * w, yy = Math.sin(an) * rr0 * w * 1.06; i ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.closePath(); c.fill();
  c.shadowColor = 'transparent';
  if (shr > .05) { c.strokeStyle = `rgba(90,50,15,${.5 * shr})`; c.lineWidth = 4; c.lineCap = 'round'; for (let i = 0; i < 9; i++) { const an = i / 9 * 7 + .4, a0 = rr0 * .2, a1 = rr0 * .85; c.beginPath(); c.moveTo(Math.cos(an) * a0, Math.sin(an) * a0);
    c.quadraticCurveTo(Math.cos(an + .25) * rr0 * .55, Math.sin(an + .25) * rr0 * .55, Math.cos(an + .1) * a1, Math.sin(an + .1) * a1); c.stroke(); } }
  c.fillStyle = 'rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(-rr0 * .38, -rr0 * .42, rr0 * .16, rr0 * .09, -.6, 0, 7); c.fill();
  if (fuzz > 0) { c.save(); c.globalAlpha = Math.min(1, fuzz); c.strokeStyle = grey ? 'rgba(235,235,230,.9)' : 'rgba(250,248,235,.85)'; c.lineWidth = 2;   // hyphae
    for (let i = 0; i < 70 * fuzz; i++) { const an = rnd(i) * 7, d = Math.sqrt(rnd(i * 3)) * rr0 * .95, sx = Math.cos(an) * d, sy = Math.sin(an) * d, L = 10 + rnd(i * 5) * 22;
      c.beginPath(); c.moveTo(sx, sy); c.quadraticCurveTo(sx + Math.cos(an * 3) * L * .6, sy + Math.sin(an * 3) * L * .6, sx + Math.cos(an * 2 + t) * L, sy + Math.sin(an * 2) * L); c.stroke(); } c.restore(); }
  c.strokeStyle = '#6b4a22'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -rr0 * 1.02); c.quadraticCurveTo(10, -rr0 * 1.25, 34, -rr0 * 1.34); c.stroke();
  c.restore(); }
function mistBands(t, y0, y1, a) { if (a <= 0) return; c.save(); for (let i = 0; i < 7; i++) { const y = lerp(y0, y1, i / 6) + Math.sin(t * .6 + i) * 14, x = ((t * (26 + i * 6) + i * 260) % (W + 600)) - 300;
  const g = c.createRadialGradient(x, y, 10, x, y, 300); g.addColorStop(0, `rgba(255,255,255,${.55 * a})`); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.beginPath(); c.ellipse(x, y, 420, 70, 0, 0, 7); c.fill(); } c.restore(); }
function wind(x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = '#7a9bb0'; c.lineWidth = 7; c.lineCap = 'round';
  [[-10, -30, 90], [0, 0, 120], [-20, 30, 80]].forEach(([dx, dy, L], i) => { const o = Math.sin(t * 3 + i) * 8; c.beginPath(); c.moveTo(dx - L / 2 + o, dy); c.lineTo(dx + L / 2 + o, dy); c.arc(dx + L / 2 + o, dy - 14, 14, Math.PI / 2, -Math.PI, true); c.stroke(); }); c.restore(); }
function drop(x, y, s, a, col = '#6fb0d8') { if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.beginPath(); c.moveTo(0, -18); c.bezierCurveTo(12, -2, 12, 12, 0, 14); c.bezierCurveTo(-12, 12, -12, -2, 0, -18); c.fill(); c.restore(); }
function gauge(x, y, h, v, col, label, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.translate(x, y);
  rr(-34, -h, 68, h, 34); c.fillStyle = 'rgba(255,255,255,.7)'; c.fill(); c.strokeStyle = K.bronze; c.lineWidth = 5; c.stroke();
  c.save(); rr(-34, -h, 68, h, 34); c.clip(); c.fillStyle = col; c.fillRect(-34, -h * v, 68, h * v); c.restore();
  tag(label, 0, 54, 1, false, 34); c.restore(); }
function apricot(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); const g = c.createRadialGradient(-12, -12, 4, 0, 0, 44); g.addColorStop(0, '#ffc46a'); g.addColorStop(1, '#e07a1f'); c.fillStyle = g; c.beginPath(); c.arc(0, 4, 40, 0, 7); c.fill();
  c.strokeStyle = 'rgba(160,70,10,.5)'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -34); c.quadraticCurveTo(10, 4, 0, 42); c.stroke(); c.fillStyle = '#5f8a3a'; c.beginPath(); c.ellipse(16, -40, 18, 9, -.5, 0, 7); c.fill(); c.restore(); }
function honey(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#e8a51e'; c.strokeStyle = '#9a6410'; c.lineWidth = 4;
  for (let i = 0; i < 3; i++) { const hx = (i - 1) * 34, hy = i === 1 ? -18 : 12; c.beginPath(); for (let j = 0; j < 6; j++) { const an = j / 6 * Math.PI * 2 + Math.PI / 6; c.lineTo(hx + Math.cos(an) * 20, hy + Math.sin(an) * 20); } c.closePath(); c.fill(); c.stroke(); } c.restore(); }
function citrus(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#f2d23b'; c.beginPath(); c.arc(0, 0, 40, 0, 7); c.fill(); c.fillStyle = '#fbeb8a'; c.beginPath(); c.arc(0, 0, 32, 0, 7); c.fill();
  c.strokeStyle = '#e3b81f'; c.lineWidth = 4; for (let i = 0; i < 8; i++) { const an = i / 8 * Math.PI * 2; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(an) * 30, Math.sin(an) * 30); c.stroke(); } c.restore(); }
function basket(x, y, s, n) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#b07a3a'; c.beginPath(); c.moveTo(-90, -20); c.lineTo(90, -20); c.lineTo(70, 70); c.lineTo(-70, 70); c.closePath(); c.fill();
  c.strokeStyle = '#7a4f22'; c.lineWidth = 4; for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(i * 24, -20); c.lineTo(i * 19, 70); c.stroke(); } for (let j = 0; j < 4; j++) { c.beginPath(); c.moveTo(-88 + j * 5, -2 + j * 20); c.lineTo(88 - j * 5, -2 + j * 20); c.stroke(); }
  for (let i = 0; i < n; i++) { const g = c.createRadialGradient(-4, -4, 2, 0, 0, 14); g.addColorStop(0, '#e2b45a'); g.addColorStop(1, '#8a5a22'); c.fillStyle = g; c.beginPath(); c.arc(-60 + (i % 7) * 20, -24 - Math.floor(i / 7) * 14, 12, 0, 7); c.fill(); }
  c.lineWidth = 8; c.strokeStyle = '#7a4f22'; c.beginPath(); c.arc(0, -20, 80, Math.PI, 0); c.stroke(); c.restore(); }

/* ---------- shots ---------- */
function botBunch(x, y, s, t, k) {   // a bunch of nobly rotten grapes: shrivelled, brown, velvety with the fungus
  c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = '#5a3a18'; c.lineWidth = 8; c.beginPath(); c.moveTo(0, -95); c.quadraticCurveTo(8, -120, 26, -130); c.stroke();
  c.fillStyle = '#7d8a3c'; c.beginPath(); c.ellipse(-34, -104, 34, 20, -.5, 0, 7); c.fill();
  const rows = [5, 5, 4, 4, 3, 2, 1]; let yy = -80, n = 0;
  rows.forEach((m) => { for (let i = 0; i < m; i++, n++) { const xx = (i - (m - 1) / 2) * 30, rot = rnd(n * 7) < .75 * k, r = rot ? 13 + rnd(n) * 2 : 16;
    const g = c.createRadialGradient(xx - 6, yy - 6, 2, xx, yy, 17); g.addColorStop(0, rot ? '#c98f4a' : '#f0d98a'); g.addColorStop(1, rot ? '#5e3514' : '#b38a2e'); c.fillStyle = g;
    c.beginPath(); for (let j = 0; j <= 16; j++) { const an = j / 16 * 7, w = rot ? 1 - .1 * Math.sin(an * 5 + n) : 1; j ? c.lineTo(xx + Math.cos(an) * r * w, yy + Math.sin(an) * r * w) : c.moveTo(xx + r * w, yy); } c.fill();
    if (rot) { c.fillStyle = 'rgba(235,228,210,.35)'; for (let q = 0; q < 5; q++) { c.beginPath(); c.arc(xx + (rnd(n * 3 + q) - .5) * 18, yy + (rnd(n * 5 + q) - .5) * 18, 2.5, 0, 7); c.fill(); } } } yy += 25; });
  c.restore(); }
function shHook(t) { const g = c.createRadialGradient(540, 980, 60, 540, 980, 1100); g.addColorStop(0, '#5a3516'); g.addColorStop(.55, '#2a1608'); g.addColorStop(1, '#120804'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  botBunch(540, 1090, 3.0 + .05 * Math.sin(t * .8), t, seg(t, .2, T.h2 - .2));
  const gk = seg(t, T.h2 + .1, T.h2 + 1.2); if (gk > 0) for (let i = 0; i < 14; i++) sparkle(540 + (rnd(i) - .5) * 700, 1000 + (rnd(i * 3) - .5) * 600, ((t - T.h2) * .7 + rnd(i * 5)) % 1, 6, 10, '#f3d488');
  title2(TX.q1, null, 470, pop(t, .3, .5), true, 128); const k2 = pop(t, T.h2 + .1, .5);
  if (k2 > 0) { c.save(); c.translate(540, 640); const z = Math.min(k2, 1.05); c.scale(z, z); c.shadowColor = 'rgba(10,4,6,.85)'; c.shadowBlur = 30; fitTxt(TX.q2, 0, 0, 120, 900, { serif: true, w: 800, col: '#f3d488' }); c.restore(); } }
function shFungus(t) { bgPaper(t, .1); const a = S.fungus, fz = seg(t, T.fung - .2, CE.fungus - .3);
  berry(540, 900, 230, 0, fz, t); c.save(); c.translate(540, 900); c.strokeStyle = K.bronze; c.lineWidth = 14; c.beginPath(); c.arc(0, 0, 330, 0, 7); c.stroke();   // the lens
  c.lineWidth = 26; c.lineCap = 'round'; c.beginPath(); c.moveTo(234, 234); c.lineTo(340, 340); c.stroke(); c.restore();
  tag(TX.fungus, 540, 420, pop(t, T.fung - .1, .4), true, 50); tag(TX.noble, 540, 1330, pop(t, T.nob - .15, .45), false, 58, '#fff3d6'); }
function shClimate(t) { bgPaper(t, .1); const ms = seg(t, T.mist - .4, T.mist + .2), sn = seg(t, T.sun - .3, T.sun + .3);
  // morning: mist over the bunch; afternoon: the mist lifts, sun and wind dry it
  const sky = c.createLinearGradient(0, 300, 0, 1400); sky.addColorStop(0, `rgba(170,190,205,${.35 * (1 - sn)})`); sky.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = sky; c.fillRect(0, 0, W, H);
  wbunch(540, 940, 2.1, 0, 0); mistBands(t, 650, 1200, ms * (1 - sn * .9));
  if (sn > 0) { c.save(); c.globalAlpha = sn; sun(830, 470, 70, t); wind(270, 560, 1.1, t); c.restore(); }
  tag(TX.morning + ' · ' + TX.mist, 540, 380, pop(t, T.mist - .1, .4) * (1 - sn), false, 46);
  tag(TX.afternoon + ' · ' + TX.sunwind, 540, 380, pop(t, T.sun - .1, .4), true, 46); }
function shBerry(t) { bgPaper(t, .1); const l2 = LNt('berry', 1), shr = seg(t, T.evap - .3, T.shr + .4), fz = .65;
  berry(540, 860, 260, shr, fz, t);
  const pk = pop(t, T.pore - .1, .4); tag(TX.skin, 540, 470, pk * (1 - seg(t, l2 - .2, l2 + .1)), false, 44);
  const ev = seg(t, T.evap - .2, l2 + .2); if (ev > 0 && ev < 1) for (let i = 0; i < 10; i++) { const u = (ev * 2.2 + rnd(i)) % 1, an = -Math.PI / 2 + (rnd(i * 3) - .5) * 1.6;   // water leaves through the skin
    drop(540 + Math.cos(an) * (240 + u * 260), 860 + Math.sin(an) * (240 + u * 260), 1.2, (1 - u) * .9); }
  if (ev > 0) tag(TX.water + ' ↑', 820, 520, pop(t, T.evap, .4) * (1 - seg(t, l2 - .2, l2 + .1)), false, 40, '#e6f2fa');
  const gk = seg(t, l2 - .1, l2 + .3); if (gk > 0) { gauge(200, 1290, 300, lerp(.3, .92, seg(t, T.sug, T.sug + 1.2)), K.amber, TX.sugar, pop(t, T.sug - .1, .4)); gauge(880, 1290, 300, lerp(.3, .85, seg(t, T.acid, T.acid + 1.2)), '#9ccf6b', TX.acid, pop(t, T.acid - .1, .4)); }
  const ak = pop(t, T.arom - .1, .45); if (ak > 0) { c.save(); c.translate(540, 1240); c.scale(Math.min(ak, 1.05), Math.min(ak, 1.05)); apricot(-110, 0, 1); honey(0, -6, 1); citrus(110, 0, 1); c.restore(); tag(TX.aromas, 540, 1360, ak, true, 42); } }
function shGrey(t) { bgPaper(t, .05); const rk = seg(t, T.rain - .3, T.rain + .3), gk = seg(t, T.grey - .3, T.grey + .5);
  c.save(); c.globalAlpha = 1 - .5 * gk; berry(300, 900, 180, .75, .7, t); c.restore(); tag(TX.noble, 300, 1150, 1 - gk * .5, false, 40, '#fff3d6');
  if (rk > 0) { c.save(); c.globalAlpha = rk; cloud(780, 520, 1.4, t); c.restore(); }
  if (gk > 0) { c.save(); c.globalAlpha = Math.min(1, gk * 1.4); berry(780, 900, 190, .3, 1, t, 1); c.restore(); tag(TX.grey, 780, 1150, pop(t, T.grey - .1, .4), true, 44, '#4a4f4a'); }
  tag(TX.rain, 780, 330, pop(t, T.rain - .1, .4), false, 42, '#e6eef4');
  const xk = pop(t, T.ruin - .1, .45); if (xk > 0) { c.save(); c.translate(780, 900); c.scale(Math.min(xk, 1.05), Math.min(xk, 1.05)); c.strokeStyle = '#b3261e'; c.lineWidth = 22; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-150, -150); c.lineTo(150, 150); c.moveTo(150, -150); c.lineTo(-150, 150); c.stroke(); c.restore(); tag(TX.ruined, 780, 1250, xk, true, 40, '#b3261e'); } }
function shMap(t) { sea(false); const B = NM.bdx, a = S.map, z = io(seg(t, a, T.ciron)), s = lerp(.98, 1.55, z), cx = lerp(500, 600, z), cy = lerp(430, 500, z);
  c.save(); cam(cx, cy, s); c.save(); c.shadowColor = 'rgba(70,40,10,.25)'; c.shadowBlur = 24; c.fillStyle = K.land; c.fill(B.fr); c.restore(); c.strokeStyle = '#8a6a3a'; c.lineWidth = 2.4 / s; c.stroke(B.fr);
  riverLine(B.riv.garonne, seg(t, a + .1, a + 1.1), s, 9); riverLine(B.riv.dordogne, seg(t, a + .2, a + 1.2), s, 7);
  const ck = seg(t, T.ciron - .4, T.ciron + .6); if (ck > 0) { const q = partial(B.riv.ciron, ck); c.save(); c.lineCap = 'round'; c.lineJoin = 'round'; smooth(q, false); c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 12 / s; c.stroke(); smooth(q, false); c.strokeStyle = '#7fc4ec'; c.lineWidth = 8 / s; c.stroke(); c.restore(); }
  c.restore();
  const pt = (p) => atMap(p[0], p[1], s, cx, cy), [bx, by] = pt(B.pt.bordeaux), [sx, sy] = pt(B.pt.sauternes), conf = pt(B.riv.ciron[B.riv.ciron.length - 1]);
  const mk = seg(t, T.gar - .2, CE.map); if (mk > 0) { c.save(); for (let i = 0; i < 9; i++) { const an = i / 9 * 7 + t * .3, r = 60 + 80 * ((t * .25 + rnd(i)) % 1), x = conf[0] + Math.cos(an) * r * 1.6, y = conf[1] + Math.sin(an) * r * .7;
    const g = c.createRadialGradient(x, y, 5, x, y, 120); g.addColorStop(0, `rgba(255,255,255,${.6 * mk})`); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, 120, 0, 7); c.fill(); } c.restore(); }
  pin(bx, by, pop(t, T.bdx - .1, .4)); tag(TX.bordeaux, bx, by - 110, pop(t, T.bdx, .4), true, 44);
  pin(sx, sy, pop(t, T.saut - .1, .45)); tag(TX.sauternes, sx - 40, sy + 70, pop(t, T.saut, .4), true, 50);
  const cm = B.riv.ciron[4], [cxm, cym] = pt(cm); tag(TX.ciron + ' · ' + TX.colder, cxm - 60, cym + 40, pop(t, T.ciron, .4), false, 40, '#e6f4fb');
  const gm = B.riv.garonne[Math.floor(B.riv.garonne.length * .55)], [gx, gy] = pt(gm); tag(TX.garonne, gx + 120, gy - 40, pop(t, T.gar, .4), false, 40);
  vignette(); tag(TX.mist, conf[0] + 150, conf[1] - 150, pop(t, T.gar + .3, .4), false, 44, '#ffffff'); }
function shHarvest(t) { bgPaper(t, .15); const a = S.harvest, e = CE.harvest, n = Math.floor(seg(t, a + .2, e - .3) * 18);
  wbunch(330, 820, 2.2, 0, 1); basket(780, 1050, 1.4, n);
  for (let i = 0; i < 3; i++) { const f = ((t - a) * .9 + i / 3) % 1, x = lerp(330, 780, io(f)), y = lerp(820, 990, io(f)) - Math.sin(f * Math.PI) * 220; const g = c.createRadialGradient(x - 4, y - 4, 2, x, y, 16); g.addColorStop(0, '#e2b45a'); g.addColorStop(1, '#8a5a22'); c.fillStyle = g; c.beginPath(); c.arc(x, y, 15, 0, 7); c.fill(); }
  tag(TX.passes, 540, 400, pop(t, T.pass - .1, .4), true, 48); tag(TX.oneByOne, 540, 1290, pop(t, T.one - .1, .4), false, 48, '#fff3d6');
  for (let p = 0; p < 4; p++) { const k = pop(t, T.pass + p * .25, .35); if (k <= 0) continue; c.save(); c.translate(390 + p * 100, 510); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); disc(0, 0, 40); txt(String(p + 1) + 'ª', 0, 3, 34, { w: 800, col: K.bronze }); c.restore(); } }
function shTokaj(t) { sea(false); const M = NM.hu, s = 1.06, cx = 500, cy = 330;
  c.save(); cam(cx, cy, s); Object.entries(M.P).forEach(([k, p]) => { if (k === 'HUN') return; c.fillStyle = K.land2; c.fill(p); c.strokeStyle = K.border; c.lineWidth = 1.6 / s; c.stroke(p); });
  const hk = seg(t, T.hun - .3, T.hun + .3); c.fillStyle = K.land; c.fill(M.P.HUN); c.fillStyle = `rgba(184,134,43,${.35 * hk})`; c.fill(M.P.HUN); c.strokeStyle = '#8a6a3a'; c.lineWidth = 2.6 / s; c.stroke(M.P.HUN);
  riverLine(M.riv.danube, 1, s, 5); riverLine(M.riv.tisa, 1, s, 5); c.restore();
  const [tx, ty] = atMap(M.pt.tokaj[0], M.pt.tokaj[1], s, cx, cy), [bx, by] = atMap(M.pt.budapest[0], M.pt.budapest[1], s, cx, cy);
  pin(bx, by, 1, '#6b6b6b'); txt('Budapest', bx, by + 40, 32, { w: 700, col: K.ink });
  pin(tx, ty, pop(t, T.tok - .1, .45)); tag(TX.tokaj, tx, ty - 110, pop(t, T.tok, .4), true, 52); tag(TX.hungary, 540, 330, pop(t, T.hun, .4), false, 46);
  const kk = pop(t, T.kg - .2, .45); if (kk > 0) { c.save(); c.translate(540, 1160); c.scale(Math.min(kk, 1.05), Math.min(kk, 1.05)); basket(0, 0, 1.2, 10); c.restore(); tag(TX.kg, 540, 1330, kk, true, 46); }
  vignette(); }
function shTaste(t) { topShade(.5); bottomShade(.55);   // footage: golden sweet wine
  [[apricot, T.apr, TX.apricot, 250], [honey, T.hon, TX.honey, 540], [citrus, T.cit, TX.citrus, 830]].forEach(([f, at, s, x]) => { const k = pop(t, at - .1, .45); if (k <= 0) return; c.save(); c.translate(x, 470); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); disc(0, 0, 90); f(0, 0, 1.15); c.restore(); tag(s, x, 600, k, false, 40); });
  tag(TX.sweetFresh, 540, 760, pop(t, T.fresh - .1, .45), true, 50); }
function shAge(t) { bgPaper(t, .2); const a = S.age, k = pop(t, a + .1, .5);
  hourglass(540, 720, 1.6, seg(t, a, CE.age)); if (k > 0) { c.save(); c.translate(540, 1080); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(255,250,235,.95)'; c.shadowBlur = 22; fitTxt(TX.years, 0, 0, 160, 900, { serif: true, w: 800, col: K.amberD }); c.restore(); } }
function shPay(t) { topShade(.55); bottomShade(.55);   // footage: a misty vineyard in the morning
  const k1 = pop(t, T.e1 - .3, .45), k2 = pop(t, T.e2 - .3, .45);
  if (k1 > 0) { c.save(); c.globalAlpha = Math.min(1, k1); c.translate(540, 480); c.shadowColor = 'rgba(10,4,6,.85)'; c.shadowBlur = 30; fitTxt(TX.end1, 0, 0, 96, 900, { serif: true, w: 800, col: K.foam }); c.restore(); }
  if (k2 > 0) { c.save(); c.globalAlpha = Math.min(1, k2); c.translate(540, 620); c.shadowColor = 'rgba(10,4,6,.85)'; c.shadowBlur = 30; fitTxt(TX.end2, 0, 0, 96, 900, { serif: true, w: 800, col: '#f3d488' }); c.restore(); } }
SH = [[0, shHook, 1, 1], [S.fungus - .05, shFungus, 0, 1], [S.climate - .05, shClimate, 0, 1], [S.berry - .05, shBerry, 0, 1], [S.grey - .05, shGrey, 0, 1], [S.map - .05, shMap, 0, 1],
  [S.harvest - .05, shHarvest, 0, 1], [S.tokaj - .05, shTokaj, 0, 1], [S.taste - .05, shTaste, 1, 0], [S.age - .05, shAge, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
