/* Reel "Sherry: a wine that ages under a veil of yeast" (Dec 2026) — uses kit.js. Andalusia: Jerez, Sanlúcar de Barrameda, El Puerto de
   Santa María; the name is how the English said Jerez; albariza, the white soil that holds water; Palomino, neutral and low in acid;
   casks not filled to the top, a veil of yeast (flor) grows: it protects from air and gives bread, almond, salty notes (Fino, Manzanilla);
   fortified more, the flor dies, the wine breathes, darkens, tastes of nuts (Oloroso); the solera: drawn from the oldest casks, topped
   up with younger wine, so every bottle blends many years. Facts: WSET Level 3 (fortified wines: Sherry), Consejo Regulador Jerez.
   Footage: the sea at Cádiz (the last words); the rest is drawn; maps from Natural Earth (sherrymap.js). */
'use strict';
kitScenes(['hook', 'where', 'name', 'soil', 'grape', 'flor', 'fino', 'oloroso', 'solera', 'mix', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk';
kitLoad([['gAsk', 'img/goats/goat-laughing-in-wine-barrel-with-two-glasses.webp'], ['map', 'tools/social/pilot/sherrymap.js']]);
let SM = null; KIT.after = () => { const M = window.SHERRYMAP, P = (b) => ({ ...b, P: Object.fromEntries(Object.entries(b.p).map(([k, d]) => [k, new Path2D(d)])) }); SM = { ib: P(M.ib), an: P(M.an) }; };
const T = {
  h2: LNt('hook', 1),
  spain: wordT(LI('where'), 'spagna', .2), andal: wordT(LI('where'), 'andalusia', .35), jerez: wordT(LI('where'), 'jerez', .45), sanl: wordT(LI('where'), 'sanlúcar', .55), puerto: wordT(LI('where'), 'puerto', .8),
  sherry: wordT(LI('name'), 'sherry', .25), english: wordT(LI('name'), 'inglesi', .7), jerez2: wordT(LI('name'), 'jerez', .95),
  albariza: wordT(LI('soil'), 'sullalbariza', .3), white: wordT(LI('soil'), 'bianchissima', .5), sun: wordT(LI('soil'), 'sole', .75), water: wordT(LI('soil'), 'lacqua', .95),
  palomino: wordT(LI('grape'), 'palomino', .45), neutral: wordT(LI('grape'), 'neutro', .75), acid: wordT(LI('grape'), 'acido', .95),
  casks: wordT(LI('flor'), 'botti', .2), notfull: wordT(LI('flor'), 'riempite', .3), surface: wordT(LI('flor'), 'superficie', .55), veil: wordT(LI('flor'), 'velo', .75), flor: wordT(LI('flor'), 'flor', .97),
  air: wordT(LI('fino'), 'dallaria', .2), bread: wordT(LI('fino'), 'pane', .4), almond: wordT(LI('fino'), 'mandorla', .47), salt: wordT(LI('fino'), 'salsedine', .55), fino: wordT(LI('fino'), 'fino', .7), manz: wordT(LI('fino'), 'manzanilla', .85),
  fort: wordT(LI('oloroso'), 'fortifica', .15), dies: wordT(LI('oloroso'), 'muore', .35), breathes: wordT(LI('oloroso'), 'respira', .5), dark: wordT(LI('oloroso'), 'scurisce', .62), nuts: wordT(LI('oloroso'), 'noci', .78), olo: wordT(LI('oloroso'), 'loloroso', .95),
  rows: wordT(LI('solera'), 'sovrapposte', .25), draw: wordT(LI('solera'), 'preleva', .4), old: wordT(LI('solera'), 'vecchie', .55), refill: wordT(LI('solera'), 'rabbocca', .65), young: wordT(LI('solera'), 'giovane', .85), solera: wordT(LI('solera'), 'solera', .97),
  bottle: wordT(LI('mix'), 'bottiglia', .25), years: wordT(LI('mix'), 'annate', .8),
  p2: wordT(LI('pay'), 'pazienza', .7),
};
const FINO = ['#e8d47a', '#f6eab0'], OLO = ['#8a4a1a', '#c07a38'];
/* ---------- pictures ---------- */
function bota(x, y, s, t, o) {   // a sherry cask cut open: wine (colour o.wine, 0 fino .. 1 oloroso) filled to 5/6, the flor veil (o.flor 0..1), air above
  c.save(); c.translate(x, y); c.scale(s, s); const R = 300;
  c.fillStyle = '#3a2410'; c.beginPath(); c.arc(0, 0, R + 34, 0, 7); c.fill(); c.strokeStyle = '#1a1006'; c.lineWidth = 14; [R + 14, R + 30].forEach((r) => { c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); });
  c.save(); c.beginPath(); c.arc(0, 0, R, 0, 7); c.clip(); c.fillStyle = o.dark ? '#2a1a0c' : '#efe3c4'; c.fillRect(-R, -R, 2 * R, 2 * R);   // the air
  const lvl = -R * .42, wob = Math.sin(t * 1.5) * 4, wc = o.wine || 0;
  const g = c.createLinearGradient(0, lvl, 0, R); g.addColorStop(0, wc > .5 ? '#c27a32' : '#f0dc8a'); g.addColorStop(1, wc > .5 ? '#7a3a12' : '#d9b850'); c.fillStyle = g;
  if (wc > 0 && wc < 1) { const g2 = c.createLinearGradient(0, lvl, 0, R); g2.addColorStop(0, '#f0dc8a'); g2.addColorStop(1, '#d9b850'); c.fillStyle = g2; c.fillRect(-R, lvl + wob, 2 * R, R * 2); c.globalAlpha = wc; c.fillStyle = (() => { const g3 = c.createLinearGradient(0, lvl, 0, R); g3.addColorStop(0, '#c27a32'); g3.addColorStop(1, '#7a3a12'); return g3; })(); }
  c.fillRect(-R, lvl + wob, 2 * R, R * 2); c.globalAlpha = 1;
  const f = o.flor || 0; if (f > 0) { const th = 26 * f; c.fillStyle = `rgba(250,246,232,${Math.min(1, f * 1.2)})`; c.beginPath(); c.moveTo(-R, lvl + wob - th / 2);
    for (let xx = -R; xx <= R; xx += 12) c.lineTo(xx, lvl + wob - th / 2 - 5 * Math.sin(xx * .09 + t * 2) * f - 4 * rnd(Math.floor(xx + 400)) * f); c.lineTo(R, lvl + wob + th / 2); c.lineTo(-R, lvl + wob + th / 2); c.closePath(); c.fill();
    c.fillStyle = `rgba(220,210,180,${.7 * f})`; for (let i = 0; i < 40; i++) { c.beginPath(); c.arc(-R + rnd(i) * 2 * R, lvl + wob - 4 + rnd(i + 5) * 8, 4 + rnd(i + 3) * 5, 0, 7); c.fill(); } }
  c.restore(); c.restore(); }
function airArrows(x, y, t, k, bounce) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = '#7fb0c8'; c.fillStyle = '#7fb0c8'; c.lineWidth = 7; c.lineCap = 'round';
  for (let i = 0; i < 3; i++) { const p = (t * .8 + i / 3) % 1, xx = x - 160 + i * 160, yy0 = y - 150; let yy = yy0 + p * 150; if (bounce && p > .6) yy = yy0 + (1.2 - p) * 150;
    c.beginPath(); c.moveTo(xx, yy - 60); c.lineTo(xx, yy); c.stroke(); const dn = !(bounce && p > .6); c.beginPath(); if (dn) { c.moveTo(xx - 14, yy - 8); c.lineTo(xx, yy + 10); c.lineTo(xx + 14, yy - 8); } else { c.moveTo(xx - 14, yy - 52); c.lineTo(xx, yy - 70); c.lineTo(xx + 14, yy - 52); } c.fill(); }
  c.restore(); }
function bread(x, y, r) { c.save(); c.translate(x, y); const g = c.createRadialGradient(-r * .2, -r * .3, 4, 0, 0, r); g.addColorStop(0, '#e9b86a'); g.addColorStop(1, '#a8661c'); c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, r, r * .62, 0, 0, 7); c.fill();
  c.strokeStyle = 'rgba(255,240,210,.7)'; c.lineWidth = 5; for (let i = -1; i <= 1; i++) { c.beginPath(); c.moveTo(i * r * .4 - r * .12, -r * .3); c.lineTo(i * r * .4 + r * .12, r * .1); c.stroke(); } c.restore(); }
function almond(x, y, r) { c.save(); c.translate(x, y); c.rotate(-.5); const g = c.createRadialGradient(-r * .2, -r * .2, 2, 0, 0, r); g.addColorStop(0, '#d8a46a'); g.addColorStop(1, '#8a5428'); c.fillStyle = g;
  c.beginPath(); c.moveTo(0, -r); c.bezierCurveTo(r * .7, -r * .5, r * .6, r * .6, 0, r * .9); c.bezierCurveTo(-r * .6, r * .6, -r * .7, -r * .5, 0, -r); c.fill(); c.strokeStyle = 'rgba(90,50,20,.4)'; c.lineWidth = 2; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-r * .3 + i * r * .2, -r * .5); c.lineTo(-r * .3 + i * r * .2, r * .5); c.stroke(); } c.restore(); }
function saltCrystals(x, y, r) { c.save(); c.translate(x, y); for (let i = 0; i < 9; i++) { const a = rnd(i) * 7, d = rnd(i + 4) * r * .6; c.save(); c.translate(Math.cos(a) * d, Math.sin(a) * d); c.rotate(rnd(i + 2)); c.fillStyle = '#ffffff'; c.strokeStyle = '#b8c8d0'; c.lineWidth = 2; rr(-r * .18, -r * .18, r * .36, r * .36, 3); c.fill(); c.stroke(); c.restore(); } c.restore(); }
function walnut(x, y, r) { c.save(); c.translate(x, y); const g = c.createRadialGradient(-r * .3, -r * .3, 4, 0, 0, r); g.addColorStop(0, '#c89a62'); g.addColorStop(1, '#7a5228'); c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, r, r * .85, 0, 0, 7); c.fill();
  c.strokeStyle = 'rgba(80,50,20,.6)'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, -r * .85); c.lineTo(0, r * .85); c.stroke(); for (let i = 0; i < 6; i++) { c.beginPath(); c.arc((i % 2 ? 1 : -1) * r * .45, -r * .5 + Math.floor(i / 2) * r * .5, r * .2, 0, Math.PI); c.stroke(); } c.restore(); }
function barrelRow(cx, y, n, s, col) { for (let i = 0; i < n; i++) { const x = cx + (i - (n - 1) / 2) * 250 * s; c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = '#3a2410'; c.beginPath(); c.arc(0, 0, 110, 0, 7); c.fill(); c.strokeStyle = '#1a1006'; c.lineWidth = 8; c.beginPath(); c.arc(0, 0, 100, 0, 7); c.stroke(); c.beginPath(); c.arc(0, 0, 82, 0, 7); c.stroke();
  c.fillStyle = col; c.beginPath(); c.arc(0, 0, 60, 0, 7); c.fill(); c.fillStyle = '#1a1006'; c.beginPath(); c.arc(0, -44, 10, 0, 7); c.fill(); c.restore(); } }
function wbunch(x, y, s, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.strokeStyle = '#6b4a22'; c.lineWidth = 8; c.beginPath(); c.moveTo(0, -95); c.quadraticCurveTo(8, -120, 26, -130); c.stroke();
  c.fillStyle = '#6f9a4c'; c.beginPath(); c.ellipse(-34, -104, 34, 20, -.5, 0, 7); c.fill(); const rows = [5, 5, 4, 4, 3, 2, 1]; let yy = -80;
  rows.forEach((n) => { for (let i = 0; i < n; i++) { const xx = (i - (n - 1) / 2) * 30, g = c.createRadialGradient(xx - 6, yy - 6, 2, xx, yy, 17); g.addColorStop(0, '#f0eba0'); g.addColorStop(1, '#a8a048'); c.fillStyle = g; c.beginPath(); c.arc(xx, yy, 16, 0, 7); c.fill();
    c.fillStyle = 'rgba(255,255,255,.4)'; c.beginPath(); c.arc(xx - 6, yy - 6, 4, 0, 7); c.fill(); } yy += 25; }); c.restore(); }
function drawMap(M, s, cx, cy, layers) { c.save(); cam(cx, cy, s); for (const [k, fill, stroke, lw] of layers) { const p = M.P[k]; if (!p) continue; if (fill) { c.fillStyle = fill; c.fill(p); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw / s; c.stroke(p); } } c.restore(); }
function cellarBg() { const g = c.createRadialGradient(540, 900, 80, 540, 900, 1100); g.addColorStop(0, '#3a2a18'); g.addColorStop(1, '#120a04'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.strokeStyle = 'rgba(255,235,200,.05)'; c.lineWidth = 3; for (let r = 0; r < 22; r++) { const y = r * 90; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); for (let i = 0; i < 7; i++) { const x = (r % 2 ? 90 : 0) + i * 180; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 90); c.stroke(); } } }

/* ---------- shots ---------- */
function shHook(t) { cellarBg(); const a = 0, f = io(seg(t, .3, 2.2));
  bota(540, 1060, 1.15, t, { flor: f, dark: true });
  title2(TX.q1, null, 440, pop(t, .3, .5), true, 128); const k2 = pop(t, T.h2 - .9, .45); if (k2 > 0) { c.save(); c.translate(540, 590); c.scale(Math.min(k2, 1.05), Math.min(k2, 1.05)); c.shadowColor = 'rgba(10,4,6,.85)'; c.shadowBlur = 30; fitTxt(TX.q2, 0, 0, 80, 940, { serif: true, w: 800, col: '#f3d488' }); c.restore(); }
  const vk = pop(t, 1.2, .45); if (vk > 0) { const B = 1060 - 300 * .42 * 1.15; tag(TX.flor, 790, B - 70, vk, false, 40, '#fffaf0'); c.save(); c.strokeStyle = K.goldL; c.lineWidth = 5; c.globalAlpha = Math.min(1, vk); c.beginPath(); c.moveTo(735, B - 40); c.lineTo(660, B - 8); c.stroke(); c.restore(); } }
function shWhere(t) { sea(false); const a = S.where, M = SM.an, s = .98, cx = 470, cy = 620;
  drawMap(M, s, cx, cy, [['MAR', K.land2, '#b49a6c', 2], ['PRT', K.land2, '#b49a6c', 2], ['ESP', K.land, '#8a6a3a', 3], ['Sevilla', null, 'rgba(138,106,58,.45)', 2], ['Huelva', null, 'rgba(138,106,58,.45)', 2], ['Málaga', null, 'rgba(138,106,58,.45)', 2]]);
  const ck = seg(t, T.andal - .2, T.andal + .4); if (ck > 0) { c.save(); cam(cx, cy, s); c.globalAlpha = ck; c.fillStyle = '#f2dfb0'; c.fill(M.P['Cádiz']); c.strokeStyle = '#a07848'; c.lineWidth = 3 / s; c.stroke(M.P['Cádiz']); c.restore(); }
  c.save(); cam(cx, cy, s); riverLine(M.riv.guadalquivir, seg(t, a, a + 1.2), s, 8); c.restore();
  const P = (p) => atMap(p[0], p[1], s, cx, cy), J = P(M.pt.jerez), SL = P(M.pt.sanlucar), EP = P(M.pt.puerto);
  const tk = seg(t, T.puerto - .2, T.puerto + .6); if (tk > 0) { const q = partial([SL, J, EP, SL], io(tk)); c.save(); c.fillStyle = `rgba(184,134,43,${.25 * tk})`; c.beginPath(); c.moveTo(...SL); c.lineTo(...J); c.lineTo(...EP); c.closePath(); c.fill();
    c.strokeStyle = K.gold; c.lineWidth = 8; c.lineJoin = 'round'; c.beginPath(); q.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); c.restore(); }
  pin(J[0], J[1], pop(t, T.jerez - .1, .4)); pin(SL[0], SL[1], pop(t, T.sanl - .1, .4)); pin(EP[0], EP[1], pop(t, T.puerto - .1, .4));
  tag(TX.jerez, J[0] + 90, J[1] - 90, pop(t, T.jerez, .4), true, 44); tag(TX.sanlucar, SL[0] - 30, SL[1] - 100, pop(t, T.sanl, .4), true, 40); tag(TX.puerto, EP[0] + 40, EP[1] + 70, pop(t, T.puerto, .4), true, 40);
  tag(TX.andalusia, 640, 470, pop(t, T.andal - .1, .4), false, 46); tag(TX.atlantic, 250, 1180, pop(t, a + .5, .4), false, 32, '#e6f2fa'); tag(TX.triangle, 540, 1430, pop(t, T.puerto + .4, .45), true, 42);
  vignette();
  const ik = pop(t, a + .15, .45); if (ik > 0) { const I = SM.ib, sc = .27; c.save(); c.translate(880, 1180); c.scale(Math.min(ik, 1.05), Math.min(ik, 1.05));
    c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 20; rr(-150, -115, 300, 230, 24); c.fillStyle = 'rgba(232,240,240,.96)'; c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = K.gold; c.lineWidth = 3; c.stroke();
    c.save(); rr(-150, -115, 300, 230, 24); c.clip(); c.translate(-I.w * sc / 2, -I.h * sc / 2); c.scale(sc, sc); for (const k of ['PRT', 'FRA', 'AND', 'MAR', 'DZA']) if (I.P[k]) { c.fillStyle = K.land2; c.fill(I.P[k]); }
    c.fillStyle = K.land; c.fill(I.P.ESP); c.strokeStyle = '#8a6a3a'; c.lineWidth = 3 / sc; c.stroke(I.P.ESP); const [ix, iy] = I.pt.jerez; c.fillStyle = '#c8303f'; c.beginPath(); c.arc(ix, iy, 10 / sc, 0, 7); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 3 / sc; c.stroke(); c.restore();
    c.restore(); tag(TX.spain, 880, 1320, ik, true, 30); } }
function shName(t) { bgPaper(t, .1); const a = S.name, jk = pop(t, a + .1, .45), sk = pop(t, T.sherry - .2, .45), ek = pop(t, T.english - .3, .45), ar = io(seg(t, T.sherry - .4, T.sherry));
  if (jk > 0) { c.save(); c.translate(540, 620); c.scale(Math.min(jk, 1.05), Math.min(jk, 1.05)); c.shadowColor = 'rgba(255,250,235,.95)'; c.shadowBlur = 22; fitTxt(TX.jerez, 0, 0, 150, 900, { serif: true, w: 800, col: K.ink }); c.restore(); }
  if (ar > 0) { c.save(); c.strokeStyle = K.gold; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(540, 720); c.lineTo(540, lerp(720, 840, ar)); c.stroke(); if (ar > .95) { c.fillStyle = K.gold; c.beginPath(); c.moveTo(540, 872); c.lineTo(518, 836); c.lineTo(562, 836); c.closePath(); c.fill(); } c.restore(); }
  if (sk > 0) { c.save(); c.translate(540, 980); c.scale(Math.min(sk, 1.05), Math.min(sk, 1.05)); c.shadowColor = 'rgba(255,250,235,.95)'; c.shadowBlur = 22; fitTxt('Sherry', 0, 0, 170, 900, { serif: true, w: 800, col: K.wine }); c.restore(); }
  if (ek > 0) { const u = (t - T.english) * .25; c.save(); c.globalAlpha = Math.min(1, ek); boat(lerp(250, 830, cl(u + .3)), 1250, 2.6, 0, true); c.restore(); } tag(TX.english, 540, 1400, ek, false, 40); }
function shSoil(t) { const g = c.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, '#9ccbe6'); g.addColorStop(1, '#e8f2f6'); c.fillStyle = g; c.fillRect(0, 0, W, 900); const a = S.soil;
  sun(860, 380, 80, t);
  const sg = c.createLinearGradient(0, 880, 0, H); sg.addColorStop(0, '#fbfaf4'); sg.addColorStop(1, '#e6e1d2'); c.fillStyle = sg; c.fillRect(0, 880, W, H - 880);
  c.fillStyle = 'rgba(190,180,160,.35)'; for (let i = 0; i < 90; i++) { c.beginPath(); c.arc(rnd(i) * W, 900 + rnd(i + 3) * 1000, 3 + rnd(i + 5) * 6, 0, 7); c.fill(); }
  const wk = seg(t, T.water - .8, T.water + .2); if (wk > 0) for (let i = 0; i < 26; i++) { const x = 80 + rnd(i + 20) * 920, y = 1080 + rnd(i + 30) * 420; c.save(); c.globalAlpha = wk; dropIconS(x, y, .3 + rnd(i) * .15); c.restore(); }
  for (let i = 0; i < 4; i++) { const x = 180 + i * 240; c.save(); c.translate(x, 880);   // low bush vines
    c.strokeStyle = '#6b4a2a'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -60); c.moveTo(0, -60); c.lineTo(-50, -110); c.moveTo(0, -60); c.lineTo(50, -110); c.moveTo(0, -60); c.lineTo(0, -120); c.stroke();
    for (let j = 0; j < 9; j++) { const lx = -80 + (j % 5) * 40 + (j > 4 ? 20 : 0), ly = j > 4 ? -150 : -120, g = c.createRadialGradient(lx - 8, ly - 8, 2, lx, ly, 34); g.addColorStop(0, '#8ab858'); g.addColorStop(1, '#4f7a2a');
      c.fillStyle = g; c.beginPath(); for (let k = 0; k < 5; k++) { const an = -Math.PI / 2 + k / 5 * Math.PI * 2, r2 = k % 2 ? 22 : 32; c.lineTo(lx + Math.cos(an) * r2, ly + Math.sin(an) * r2); } c.closePath(); c.fill(); }
    for (let j = 0; j < 2; j++) { const bx = -30 + j * 60; for (let k = 0; k < 6; k++) { c.fillStyle = '#d6cf78'; c.beginPath(); c.arc(bx + (k % 3 - 1) * 10, -80 + Math.floor(k / 3) * 12 + (k % 3 === 1 ? 4 : 0), 7, 0, 7); c.fill(); } }
    c.strokeStyle = 'rgba(107,74,42,.6)'; c.lineWidth = 6; c.beginPath(); c.moveTo(0, 0); c.lineTo(-30, 120); c.moveTo(0, 0); c.lineTo(36, 160); c.stroke(); c.restore(); }
  tag(TX.albariza, 540, 1000, pop(t, T.albariza - .1, .45), true, 50); tag(TX.white, 540, 1100, pop(t, T.white - .1, .4), false, 40); tag(TX.water, 540, 1460, pop(t, T.water - .2, .45), false, 40, '#e6f2fa'); }
function dropIconS(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#5aa8d8'; c.beginPath(); c.moveTo(0, -50); c.bezierCurveTo(30, -10, 40, 10, 40, 22); c.arc(0, 22, 40, 0, Math.PI); c.bezierCurveTo(-40, 10, -30, -10, 0, -50); c.fill(); c.restore(); }
function shGrape(t) { bgPaper(t, .1); const k = pop(t, T.palomino - .3, .5);
  if (k > 0) { c.save(); c.translate(540, 880); c.scale(Math.min(k, 1.05) * 2.1, Math.min(k, 1.05) * 2.1); wbunch(0, 0, 1, Math.sin(t * 1.3) * .04); c.restore(); }
  tag(TX.palomino, 540, 460, pop(t, T.palomino - .15, .45), true, 54); tag(TX.neutral, 330, 1290, pop(t, T.neutral - .1, .4), false, 42); tag(TX.lowacid, 750, 1290, pop(t, T.acid - .2, .4), false, 42); }
function shFlor(t) { bgPaper(t, .1); const f = io(seg(t, T.surface - .2, T.flor + .3));
  bota(540, 930, 1.15, t, { flor: f }); const B = 930 - 300 * .42 * 1.15;
  tag(TX.space, 540, 470, pop(t, T.notfull - .2, .4), false, 40); c.save(); c.globalAlpha = Math.min(1, pop(t, T.notfull, .4)); c.strokeStyle = K.gold; c.lineWidth = 6; c.setLineDash([12, 10]); c.beginPath(); c.moveTo(250, B - 100); c.lineTo(830, B - 100); c.stroke(); c.restore();
  tag(TX.yeast, 540, 1390, pop(t, T.veil - .2, .45), false, 42, '#fffaf0'); tag(TX.flor, 540, 1480, pop(t, T.flor - .15, .45), true, 50); }
function shFino(t) { bgPaper(t, .1); bota(540, 820, .95, t, { flor: 1 }); airArrows(540, 560, t, pop(t, T.air - .3, .4), true);
  tag(TX.air, 860, 450, pop(t, T.air - .2, .4), false, 36, '#e6f2fa');
  const I = [[TX.bread, T.bread, 200], [TX.almond, T.almond, 420], [TX.salt, T.salt, 640]];
  I.forEach(([n, at, x], i) => { const k = pop(t, at - .15, .4); if (k <= 0) return; c.save(); c.translate(x, 1240); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); disc(0, 0, 88); if (i === 0) bread(0, 0, 58); else if (i === 1) almond(0, 0, 50); else saltCrystals(0, 0, 70); c.restore(); tag(n, x, 1360, k, false, 32); });
  const gk = pop(t, T.fino - .2, .45); if (gk > 0) { c.save(); c.translate(890, 1230); c.scale(Math.min(gk, 1.05), Math.min(gk, 1.05)); glass(0, 0, .5, FINO[0], FINO[1], .6, t); c.restore(); }
  tag(TX.fino, 890, 1400, gk, true, 40); tag(TX.manzanilla, 890, 1480, pop(t, T.manz - .2, .4), true, 36); }
function shOloroso(t) { bgPaper(t, .1); const fd = 1 - io(seg(t, T.dies - .4, T.dies + .3)), dk = io(seg(t, T.dark - .4, T.dark + .6)), pk = seg(t, T.fort - .3, T.dies - .2);
  bota(540, 860, 1.0, t, { flor: fd, wine: dk });
  if (pk > 0 && pk < 1) { c.save(); c.translate(820, 420); c.rotate(.9); c.fillStyle = '#e9eef2'; rr(-40, -120, 80, 200, 20); c.fill(); rr(-16, -170, 32, 60, 8); c.fill(); c.strokeStyle = '#9aa3ab'; c.lineWidth = 4; c.stroke(); c.restore();
    c.save(); c.strokeStyle = 'rgba(220,230,240,.9)'; c.lineWidth = 8; c.beginPath(); c.moveTo(700, 500); c.quadraticCurveTo(640, 560, 620, 700); c.stroke(); c.restore(); }
  tag(TX.fortify, 820, 590, pop(t, T.fort - .1, .4) * (1 - seg(t, T.dies, T.dies + .4)), true, 40); airArrows(540, 640, t, pop(t, T.breathes - .3, .4), false);
  tag(TX.dies, 300, 470, pop(t, T.dies - .1, .4), false, 40);
  const nk = pop(t, T.nuts - .2, .45); if (nk > 0) { c.save(); c.translate(300, 1300); c.scale(Math.min(nk, 1.05), Math.min(nk, 1.05)); disc(0, 0, 90); walnut(0, 0, 56); c.restore(); } tag(TX.nuts, 300, 1420, nk, false, 34);
  const ok = pop(t, T.olo - .3, .45); if (ok > 0) { c.save(); c.translate(780, 1290); c.scale(Math.min(ok, 1.05), Math.min(ok, 1.05)); glass(0, 0, .55, OLO[0], OLO[1], .6, t); c.restore(); } tag(TX.oloroso, 780, 1460, ok, true, 44, '#7a3a12'); }
function shSolera(t) { cellarBg(); const a = S.solera, rk = (i) => pop(t, T.rows - .5 + i * .15, .45);
  const ROWS = [[640, 3, '#f0dc8a'], [900, 3, '#e2c470'], [1160, 4, '#d4ac58']];   // top (young) .. bottom (old, the solera)
  ROWS.forEach(([y, n, col], i) => { const k = rk(i); if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); barrelRow(540, y, n, .95, col); c.restore(); });
  const flow = (x1, y1, x2, y2, p) => { if (p <= 0) return; c.save(); c.strokeStyle = '#f3d488'; c.lineWidth = 9; c.lineCap = 'round'; c.setLineDash([2, 18]); c.lineDashOffset = -t * 60; c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo((x1 + x2) / 2 + 100, (y1 + y2) / 2, x2, y2); c.globalAlpha = Math.min(1, p); c.stroke(); c.restore(); };
  flow(640, 1250, 880, 1390, seg(t, T.draw - .2, T.draw + .4)); const bk = pop(t, T.draw, .4); if (bk > 0) { c.save(); c.translate(920, 1430); c.scale(Math.min(bk, 1.05) * .45, Math.min(bk, 1.05) * .45); c.fillStyle = '#2a3a1a'; rr(-55, -150, 110, 300, 30); c.fill(); rr(-22, -235, 44, 100, 12); c.fill(); c.fillStyle = '#efe2c2'; rr(-46, -30, 92, 100, 8); c.fill(); c.restore(); }
  flow(410, 990, 410, 1070, seg(t, T.refill - .2, T.refill + .4)); flow(670, 730, 670, 810, seg(t, T.refill + .1, T.refill + .7)); flow(120, 470, 300, 560, seg(t, T.young - .3, T.young + .3));
  tag(TX.old, 540, 1310, pop(t, T.old - .1, .4), true, 36); tag(TX.young, 540, 515, pop(t, T.young - .2, .4), false, 36); tag(TX.draw, 870, 1300, pop(t, T.draw, .4), false, 30); tag(TX.refill, 880, 780, pop(t, T.refill, .4), false, 30);
  const sk = pop(t, T.solera - .25, .45); if (sk > 0) { c.save(); c.translate(540, 380); c.scale(Math.min(sk, 1.05), Math.min(sk, 1.05)); c.shadowColor = 'rgba(10,4,6,.85)'; c.shadowBlur = 24; fitTxt(TX.solera, 0, 0, 120, 900, { serif: true, w: 800, col: '#f3d488' }); c.restore(); } }
function shMix(t) { bgPaper(t, .15); const a = S.mix, bk = pop(t, T.bottle - .3, .45);
  const Y = ['1998', '2004', '2009', '2013', '2017', '2021']; Y.forEach((y, i) => { const p = seg(t, a + .2 + i * .25, a + 1.6 + i * .25); if (p <= 0) return; const an = i / Y.length * Math.PI * 2, r = lerp(420, 40, io(p));
    c.save(); c.globalAlpha = 1 - io(seg(p, .7, 1)); txt(y, 540 + Math.cos(an) * r, 880 + Math.sin(an) * r * .8, 64, { w: 800, col: K.bronze }); c.restore(); });
  if (bk > 0) { c.save(); c.translate(540, 900); c.scale(Math.min(bk, 1.05), Math.min(bk, 1.05)); c.save(); rr(-90, -230, 180, 470, 50); c.clip(); ['#f0dc8a', '#e2c470', '#d4ac58', '#c08a3a', '#a86a2a'].forEach((col, i) => { c.fillStyle = col; c.fillRect(-90, -120 + i * 72, 180, 74); }); c.restore();
    c.fillStyle = 'rgba(30,40,20,.35)'; rr(-90, -230, 180, 470, 50); c.fill(); c.fillStyle = '#2a3a1a'; rr(-30, -340, 60, 130, 14); c.fill(); c.fillStyle = 'rgba(255,255,255,.2)'; rr(-70, -200, 18, 400, 9); c.fill(); c.restore(); }
  tag(TX.years, 540, 1380, pop(t, T.years - .2, .45), true, 48); }
function shPay(t) { topShade(.45); bottomShade(.55);   // footage: the sea at Cádiz
  const k1 = pop(t, S.pay - .1, .45), k2 = pop(t, T.p2 - .3, .45);
  if (k1 > 0) { c.save(); c.globalAlpha = Math.min(1, k1); c.translate(540, 470); c.shadowColor = 'rgba(10,20,40,.85)'; c.shadowBlur = 30; fitTxt(TX.pay1, 0, 0, 108, 920, { serif: true, w: 800, col: K.foam }); c.restore(); }
  if (k2 > 0) { c.save(); c.globalAlpha = Math.min(1, k2); c.translate(540, 610); c.shadowColor = 'rgba(10,20,40,.85)'; c.shadowBlur = 30; fitTxt(TX.pay2, 0, 0, 96, 920, { serif: true, w: 800, col: '#f3d488' }); c.restore(); } }
SH = [[0, shHook, 1, 1], [S.where - .05, shWhere, 0, 1], [S.name - .05, shName, 0, 1], [S.soil - .05, shSoil, 0, 1], [S.grape - .05, shGrape, 0, 1], [S.flor - .05, shFlor, 0, 1],
  [S.fino - .05, shFino, 0, 1], [S.oloroso - .05, shOloroso, 0, 1], [S.solera - .05, shSolera, 1, 1], [S.mix - .05, shMix, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
