/* Reel "Ribeira Sacra: vineyards in the canyons of Galicia" (Dec 2026) — uses kit.js, uses art.js. Ribeira Sacra DO (1996), Galicia,
   between the provinces of Lugo and Ourense: vines down the canyons of the Miño and the Sil on narrow terraces called socalcos; slopes
   close to 100% in places, everything done by hand; Mencía the main red grape; the name comes from an old document and, by tradition, recalls
   the monasteries along the Sil (Wikipedia and research notes, Dec 2026). Map from Natural Earth (public domain); everything else is drawn
   (no real buildings, no emblems, no producer names). */
'use strict';
kitScenes(['hook', 'where', 'canyons', 'socalcos', 'slope', 'grape', 'name', 'do', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-traveller-with-wine-map-and-suitcase.webp'], ['map', 'tools/social/pilot/ribeiramap.js']]);
let RM = null; KIT.after = () => { RM = mapP(window.RIBEIRAMAP); };
const T = {
  spa: wordT(LI('hook'), 'spagna', .2), agg: wordT(LI('hook'), 'aggrappate', .5), can: wordT(LI('hook'), 'canyon', .7), rib: wordT(LI('hook'), 'ribeira', .9),
  gal: wordT(LI('where'), 'galizia', .2), lug: wordT(LI('where'), 'lugo', .7), our: wordT(LI('where'), 'ourense', .95),
  cy: wordT(LI('canyons'), 'canyon', .45), min: wordT(LI('canyons'), 'miño', .8), sil: wordT(LI('canyons'), 'sil', .95),
  ter: wordT(LI('socalcos'), 'terrazze', .3), soc: wordT(LI('socalcos'), 'socalcos', .95),
  pen: wordT(LI('slope'), 'pendenza', .3), p100: wordT(LI('slope'), '100', .55), man: wordT(LI('slope'), 'mano', .95),
  men: wordT(LI('grape'), 'mencía', .9),
  doc: wordT(LI('name'), 'documento', .35), tra: wordT(LI('name'), 'tradizione', .55), mon: wordT(LI('name'), 'monasteri', .8),
  y96: wordT(LI('do'), '1996', .8),
  p2: wordT(LI('pay'), 'canyon', .9),
};
const MEN = ['#7a3a6a', '#2a0a24'];
/* ---------- drawings ---------- */
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
function canyon(x, y, w, h, k, t, o = {}) {   // a deep V-shaped canyon in section: steep walls cut into terraces of vines, the river at the bottom, a little mist
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.beginPath(); rr(x, y, w, h, o.r ?? 0); c.clip(); const dk = o.dark;
  const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, dk ? '#161c28' : '#d8e4ec'); g.addColorStop(1, dk ? '#262a34' : '#eef0e8'); c.fillStyle = g; c.fillRect(x, y, w, h);
  const bx = x + w / 2, by = y + h * .88, n = 9; for (const sg of [-1, 1]) { c.fillStyle = dk ? '#1c1a1e' : '#8a7a68'; c.beginPath(); c.moveTo(bx + sg * w * .06, by); c.lineTo(x + w / 2 + sg * w * .62, y + h * .12); c.lineTo(x + w / 2 + sg * w * .62, y + h); c.lineTo(bx + sg * w * .06, y + h); c.closePath(); c.fill();
    if (!dk) for (let i = 1; i < n; i++) { const u = i / n, xx = bx + sg * (w * .06 + u * w * .56), yy = by - u * (by - y - h * .12); c.strokeStyle = '#c8b898'; c.lineWidth = 5; c.beginPath(); c.moveTo(xx, yy); c.lineTo(x + w / 2 + sg * w * .62, yy); c.stroke();
      c.fillStyle = '#7aa04a'; for (let px = xx + sg * 16; Math.abs(px - bx) < w * .62; px += sg * 26) { c.beginPath(); c.arc(px, yy - 11, Math.max(6, w / 110), 0, 7); c.fill(); } } }
  c.fillStyle = dk ? '#1a2a3a' : '#6aa0bc'; c.beginPath(); c.ellipse(bx, by + 6, w * .07, 12, 0, 0, 7); c.fill(); c.fillRect(bx - w * .06, by, w * .12, y + h - by);
  if (!dk) { c.fillStyle = 'rgba(255,255,255,.35)'; for (let i = 0; i < 3; i++) { c.beginPath(); c.ellipse(bx + Math.sin(t * .4 + i) * 40, by - 40 - i * 40, w * .2, 16, 0, 0, 7); c.fill(); } }
  c.restore(); if (o.label) tag(o.label, bx, y + h + 46, o.kl ?? k, true, 36); }
function narrowTerraces(k, t) {   // a close look at the socalcos: narrow terraces held by stone walls, one row of vines each
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const n = 6; for (let i = 0; i < n; i++) { const y0 = 520 + i * 150, x0 = -40 + i * 110;
    c.fillStyle = '#8a7a62'; c.fillRect(x0, y0 + 40, W - x0 + 40, 110); let xx = x0, rw = i; while (xx < W) { const sw = 50 + rnd(xx + rw * 11) * 50; c.fillStyle = ['#cbbd9c', '#bfae8a', '#d6c9aa', '#b4a27e'][Math.floor(rnd(xx * 3 + rw) * 4)];
      rr(xx + 3, y0 + 46, sw - 6, 46, 6); c.fill(); rr(xx + 3 + sw / 2, y0 + 96, sw - 6, 46, 6); c.fill(); xx += sw; }
    c.fillStyle = '#9aa864'; c.fillRect(x0, y0, W - x0 + 40, 42); for (let px = x0 + 30; px < W; px += 58) { c.strokeStyle = '#6a4a2c'; c.lineWidth = 5; c.beginPath(); c.moveTo(px, y0 + 36); c.lineTo(px, y0 - 6); c.stroke(); vineLeaf(px, y0 - 18, .18, 0, rnd(px) - .5); } }
  c.restore(); }
function slopeBadge(x, y, k, a) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); c.fillStyle = '#8a7a68'; c.beginPath(); c.moveTo(-200, 120); c.lineTo(200, 120); c.lineTo(200, 120 - 400 * a); c.closePath(); c.fill();
  c.fillStyle = '#6d8d44'; for (let i = 1; i < 8; i++) { const px = -200 + i * 50, py = 120 - (i * 50) * a - 10; c.beginPath(); c.arc(px, py, 8, 0, 7); c.fill(); }
  c.strokeStyle = K.wine; c.lineWidth = 7; c.beginPath(); c.arc(-200, 120, 110, -Math.atan(a), 0); c.stroke(); if (a > .97) txt('quasi 100%', 60, 80, 46, { serif: true, w: 800, col: K.wine }); c.restore(); }
function basket(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(1.05, k); c.scale(z, z); for (let i = 0; i < 4; i++) grapes(-90 + i * 60, -40 - (i % 2) * 16, .3, MEN, (i - 1.5) * .2, i);
  c.fillStyle = '#c8a064'; c.beginPath(); c.moveTo(-150, -20); c.lineTo(150, -20); c.lineTo(120, 120); c.lineTo(-120, 120); c.closePath(); c.fill(); c.strokeStyle = '#8a6a3a'; c.lineWidth = 5;
  for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-145 + i * 4, 10 + i * 30); c.lineTo(145 - i * 4, 10 + i * 30); c.stroke(); } c.lineWidth = 10; c.beginPath(); c.arc(0, -20, 140, Math.PI, 0); c.stroke(); c.restore(); }
function monastery(x, y, s, k, dk) {   // a generic stone monastery by a river: a long church with a round apse and a bell gable
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(1.05, k); c.scale(z, z); c.globalAlpha = Math.min(1, k);
  c.fillStyle = dk ? '#1a1820' : '#cdbf9e'; c.fillRect(-220, -140, 360, 140); c.beginPath(); c.arc(140, -70, 70, -Math.PI / 2, Math.PI / 2); c.fill(); c.fillRect(-300, -100, 80, 100);
  c.fillStyle = dk ? '#121016' : '#a8582e'; c.beginPath(); c.moveTo(-240, -140); c.lineTo(-40, -220); c.lineTo(160, -140); c.closePath(); c.fill(); c.fillStyle = dk ? '#1a1820' : '#cdbf9e'; c.fillRect(-250, -300, 70, 160); c.beginPath(); c.moveTo(-260, -300); c.lineTo(-215, -350); c.lineTo(-170, -300); c.closePath(); c.fill();
  c.fillStyle = dk ? 'rgba(255,206,120,.8)' : '#5a4a3a'; c.beginPath(); c.arc(-215, -250, 14, Math.PI, 0); c.lineTo(-201, -224); c.lineTo(-229, -224); c.closePath(); c.fill(); for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(-170 + i * 80, -80, 14, Math.PI, 0); c.lineTo(-156 + i * 80, -40); c.lineTo(-184 + i * 80, -40); c.closePath(); c.fill(); }
  c.restore(); }
function meterH(x, y, w, v, k, col, ticks) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x, y - 34, w, 68, 34); c.fill(); c.fillStyle = col; rr(x, y - 34, Math.max(68, w * v), 68, 34); c.fill();
  if (ticks) ticks.forEach(([u, s]) => { c.fillStyle = K.bronze; c.fillRect(x + w * u - 2, y + 38, 4, 16); txt(s, x + w * u, y + 78, 30, { w: 800, col: K.bronze }); }); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { canyon(0, 0, W, H, 1, t); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); tag('Spagna', 540, 560, pop(t, T.spa - .1, .45), true, 36); }
function shWhere(t) { sea(false); if (!RM) return; const M = RM.rb, [cx, cy, s] = camEase([[0, 480, 420, .95], [T.lug - .2, 470, 420, 1.1]], t), kp = io(seg(t, T.lug - .4, T.our + .2));
  drawMap(M, s, cx, cy, [['PRT', '#e2d5b6', '#a89270', 2], ['ESP', K.land2, '#8a6a3a', 2], ['ESP:Galicia', K.land, '#8a6a3a', 2.5], ['ESP/Lugo', `rgba(184,134,43,${.1 + .25 * kp})`, 'rgba(122,83,32,.6)', 2.5], ['ESP/Orense', `rgba(184,134,43,${.1 + .25 * kp})`, 'rgba(122,83,32,.6)', 2.5]]);
  c.save(); cam(cx, cy, s); riverLine(M.riv.Sil || [], 1, s, 7); c.restore();
  let [x, y] = mapAt(M, 'lugo', s, cx, cy); disc(x, y, 11); tag('Lugo', x + 90, y + 10, pop(t, T.lug - .3, .45), true, 34); [x, y] = mapAt(M, 'ourense', s, cx, cy); disc(x, y, 11); tag('Ourense', x - 40, y + 60, pop(t, T.our - .3, .45), true, 34);
  [x, y] = atMap(200, 300, s, cx, cy); tag('Galizia', x, y, pop(t, T.gal - .2, .45), false, 36); vignette(); }
function shCanyons(t) { bgPaper(t, .12); canyon(40, 460, 480, 820, pop(t, S.canyons + .05, .45), t, { r: 30, label: 'Miño', kl: pop(t, T.min - .2, .45) });
  canyon(560, 460, 480, 820, pop(t, S.canyons + .2, .45), t + 1, { r: 30, label: 'Sil', kl: pop(t, T.sil - .2, .45) }); }
function shSocalcos(t) { const g = c.createLinearGradient(0, 0, 0, 600); g.addColorStop(0, '#d8e4ec'); g.addColorStop(1, '#f2ead8'); c.fillStyle = g; c.fillRect(0, 0, W, H); narrowTerraces(pop(t, S.socalcos + .05, .45), t); fadeB(1380, 1480);
  tag('socalcos', 540, 400, pop(t, T.soc - .3, .45), true, 52); tag(TX.socalcos, 540, 1440, pop(t, T.ter, .45), false, 32); }
function shSlope(t) { bgPaper(t, .12); slopeBadge(540, 820, pop(t, S.slope + .05, .45), .35 + .65 * io(seg(t, S.slope + .1, T.p100 + .3))); basket(540, 1180, .95, pop(t, S.slope + .3, .45)); tag('tutto a mano', 540, 1400, pop(t, T.man - .3, .45), true, 38); }
function shGrape(t) { bgPaper(t, .1); grapes(540, 820, 1.05 * Math.min(1.05, pop(t, S.grape + .05, .45)), MEN, Math.sin(t) * .03, 6); tag('Mencía', 540, 1180, pop(t, T.men - .4, .45), true, 52); }
function shName(t) { bgPaper(t, .12); scrollTale(540, 560, .9, pop(t, S.name + .05, .45), 'Ribeira Sacra'); const g = pop(t, T.mon - .5, .45);
  if (g > 0) { c.save(); c.globalAlpha = Math.min(1, g); c.fillStyle = '#6aa0bc'; c.fillRect(0, 1230, W, 70); c.restore(); } monastery(560, 1220, 1.1, g); tag('il Sil', 880, 1340, pop(t, T.mon - .2, .45), false, 30); tag(TX.name, 540, 1440, pop(t, T.tra, .45), true, 28); }
function shDo(t) { bgPaper(t, .12); bottleB(340, 1000, 1.45, pop(t, S.do + .05, .45), { glass: '#2a0f1e', label: '#f2e6c8', capsule: K.wine });
  const kb = pop(t, S.do + .05, .45); if (kb > 0) { c.save(); c.translate(340, 1000); const z = 1.45 * Math.min(kb, 1.05); c.scale(z, z); txt('Ribeira', 0, 40, 22, { serif: true, w: 800, col: K.ink }); txt('Sacra', 0, 72, 22, { serif: true, w: 800, col: K.ink }); c.restore(); }
  calendarPage(780, 760, .6, pop(t, T.y96 - .5, .45), '1996', ''); stamp('DO', 780, 1160, pop(t, T.y96 - .2, .4), -.1); }
function shPay(t) { canyon(0, 0, W, H, 1, t, { dark: true }); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16);
  glass(760, 1240, .8, '#8a2a4a', '#3a0a1e', .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.where - .05, shWhere, 0, 0], [S.canyons - .05, shCanyons, 0, 1], [S.socalcos - .05, shSocalcos, 0, 1], [S.slope - .05, shSlope, 0, 1], [S.grape - .05, shGrape, 0, 1],
  [S.name - .05, shName, 0, 1], [S.do - .05, shDo, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
