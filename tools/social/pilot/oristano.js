/* Reel "Vernaccia di Oristano: the wine under a veil" (Dec 2026) — uses kit.js, uses art.js. Vernaccia di Oristano DOC (1971), the first
   DOC of Sardinia: only Vernaccia grapes, lower Tirso valley; matured in oak or chestnut barrels that are not filled to the top, where a
   film of yeasts, the flor, forms by itself on the surface; an ageing like that of Fino Sherry, but the wine is usually not fortified;
   Superiore at least 3 years, Riserva at least 4; 20 comuni of the province of Oristano (production rules and research notes, Dec 2026).
   Map from Natural Earth (public domain); everything else is drawn (no emblems, no producer names). */
'use strict';
kitScenes(['hook', 'doc', 'grape', 'barrels', 'flor', 'sherry', 'ageing', 'zone', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-wine-barrel-among-grapevines.webp'], ['map', 'tools/social/pilot/oristanomap.js']]);
let OM = null; KIT.after = () => { OM = mapP(window.ORISTANOMAP); };
const T = {
  sar: wordT(LI('hook'), 'sardegna', .1), vel: wordT(LI('hook'), 'velo', .5), ver: wordT(LI('hook'), 'vernaccia', .8),
  y71: wordT(LI('doc'), '1971', .15), pri: wordT(LI('doc'), 'prima', .55), sa2: wordT(LI('doc'), 'sardegna', .9),
  sol: wordT(LI('grape'), 'solo', .1), vrn: wordT(LI('grape'), 'vernaccia', .4), val: wordT(LI('grape'), 'valle', .75), tir: wordT(LI('grape'), 'tirso', .92),
  bot: wordT(LI('barrels'), 'botti', .25), rov: wordT(LI('barrels'), 'rovere', .35), cas: wordT(LI('barrels'), 'castagno', .55), pie: wordT(LI('barrels'), 'piene', .95),
  sup: wordT(LI('flor'), 'superficie', .1), pel: wordT(LI('flor'), 'pellicola', .55), lie: wordT(LI('flor'), 'lieviti', .75), flo: wordT(LI('flor'), 'flor', .95),
  she: wordT(LI('sherry'), 'sherry', .4), fin: wordT(LI('sherry'), 'fino', .48), sl: wordT(LI('sherry'), 'solito', .62), frt: wordT(LI('sherry'), 'fortificato', .9),
  sp: wordT(LI('ageing'), 'superiore', .1), tre: wordT(LI('ageing'), 'tre', .4), ris: wordT(LI('ageing'), 'riserva', .65), qua: wordT(LI('ageing'), 'quattro', .95),
  ven: wordT(LI('zone'), 'venti', .35), com: wordT(LI('zone'), 'comuni', .45), ori: wordT(LI('zone'), 'oristano', .95),
  p2: wordT(LI('pay'), 'velo', .9),
};
const VRN = ['#f0d890', '#c09a3a'];   // Vernaccia: a white grape, golden
const OAK = ['#8a5a2e', '#b4824a', '#6e4420'], CHE = ['#7a3e24', '#a0583a', '#5a2a16'];
/* ---------- drawings ---------- */
function barrelLying(x, y, s, k, t, o = {}) {   // a barrel on its side with its front cut away: the wine, the empty space above it, the veil of flor (o.flor 0..1)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); const wd = o.wood || OAK, lv = o.level ?? .74, wy = 157 - lv * 314;
  const outer = () => { c.beginPath(); c.moveTo(-280, -150); c.quadraticCurveTo(0, -215, 280, -150); c.lineTo(280, 150); c.quadraticCurveTo(0, 215, -280, 150); c.closePath(); };
  const inner = () => { c.beginPath(); c.moveTo(-252, -128); c.quadraticCurveTo(0, -186, 252, -128); c.lineTo(252, 128); c.quadraticCurveTo(0, 186, -252, 128); c.closePath(); };
  c.fillStyle = o.dark ? '#120c08' : '#7a5a36'; [-170, 170].forEach((xx) => { c.beginPath(); c.moveTo(xx - 60, 230); c.lineTo(xx - 40, 170); c.lineTo(xx + 40, 170); c.lineTo(xx + 60, 230); c.closePath(); c.fill(); });
  c.shadowColor = 'rgba(40,25,5,.35)'; c.shadowBlur = 26; c.shadowOffsetY = 10; const g = c.createLinearGradient(0, -210, 0, 210); g.addColorStop(0, wd[1]); g.addColorStop(.5, wd[0]); g.addColorStop(1, wd[2]); c.fillStyle = g; outer(); c.fill(); c.shadowColor = 'transparent';
  c.save(); outer(); c.clip(); c.fillStyle = 'rgba(30,30,34,.75)'; [-196, -112, 112, 196].forEach((xx) => c.fillRect(xx - 12, -220, 24, 440)); c.restore();
  c.save(); inner(); c.clip(); c.fillStyle = '#2e1a0e'; c.fillRect(-260, -200, 520, 400);
  const wg = c.createLinearGradient(0, wy, 0, 190); wg.addColorStop(0, '#e6ae4c'); wg.addColorStop(1, '#a8661c'); c.fillStyle = wg; c.fillRect(-260, wy, 520, 400);
  c.strokeStyle = 'rgba(255,240,200,.35)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-260, wy + 1); c.lineTo(260, wy + 1); c.stroke();
  if (o.flor > 0) { const fw = 520 * Math.min(1, o.flor); c.fillStyle = '#f6f1e2'; c.beginPath(); c.moveTo(-260, wy + 12);
    for (let xx = -260; xx <= -260 + fw; xx += 14) c.lineTo(xx, wy - 9 - 5 * Math.sin(xx / 17 + t * 2) - 5 * rnd(Math.floor(xx + 400))); c.lineTo(-260 + fw, wy + 12); c.closePath(); c.fill();
    c.fillStyle = 'rgba(200,190,160,.6)'; for (let xx = -250; xx < -260 + fw; xx += 26) { c.beginPath(); c.arc(xx + 8 * rnd(xx + 9), wy - 2, 4, 0, 7); c.fill(); } }
  if (o.empty > 0) { c.strokeStyle = `rgba(233,201,121,${Math.min(1, o.empty)})`; c.lineWidth = 7; c.setLineDash([18, 12]); c.lineDashOffset = -t * 30; c.beginPath(); c.moveTo(-230, wy - 22); c.lineTo(230, wy - 22); c.lineTo(230, -140); c.quadraticCurveTo(0, -176, -230, -140); c.closePath(); c.stroke(); c.setLineDash([]); }
  c.restore(); c.fillStyle = '#4a2a14'; c.beginPath(); c.ellipse(0, -186, 26, 10, 0, 0, 7); c.fill(); c.restore(); }
function sardinia(sx, sy, s, k, hi) {   // the island, small, drawn from the map; screen centre (sx, sy), s screen px per map unit
  if (k <= 0 || !OM) return; const M = OM.or; c.save(); c.globalAlpha = Math.min(1, k); drawMap(M, s, 500 - (sx - 540) / s, 860 - (sy - 880) / s, [['ITA:Sardegna', '#e4cf9c', '#8a6a3a', 2.5], ...(hi ? [['ITA:Sardegna', null, K.gold, 6]] : [])]); c.restore(); }
function valley(x, y, w, h, k, t) {   // a wide valley with a river, the vines on the plain (a drawing, not a map)
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.save(); rr(x, y, w, h, 30); c.clip(); const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#d4e2ea'); g.addColorStop(1, '#efe6cc'); c.fillStyle = g; c.fillRect(x, y, w, h);
  c.fillStyle = '#a8b878'; c.beginPath(); c.moveTo(x, y + h * .28); c.quadraticCurveTo(x + w * .22, y + h * .16, x + w * .36, y + h * .45); c.lineTo(x, y + h * .6); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(x + w, y + h * .24); c.quadraticCurveTo(x + w * .8, y + h * .18, x + w * .64, y + h * .45); c.lineTo(x + w, y + h * .6); c.closePath(); c.fill();
  c.fillStyle = '#d8cf9a'; c.fillRect(x, y + h * .45, w, h * .55); c.fillStyle = '#7f9650'; for (let r = 0; r < 6; r++) for (let i = 0; i < 9; i++) { const px = x + 20 + i * (w - 40) / 8, py = y + h * .52 + r * h * .08; if (Math.abs(px - (x + w * .5 + Math.sin(r) * 30)) > 46) { c.beginPath(); c.arc(px, py, 6, 0, 7); c.fill(); } }
  c.strokeStyle = '#fff'; c.lineWidth = 20; c.lineCap = 'round'; const riv = () => { c.beginPath(); c.moveTo(x + w * .5, y + h * .4); c.bezierCurveTo(x + w * .38, y + h * .6, x + w * .62, y + h * .78, x + w * .48, y + h + 10); };
  riv(); c.stroke(); c.strokeStyle = K.river; c.lineWidth = 12; riv(); c.stroke(); c.restore(); c.strokeStyle = K.gold; c.lineWidth = 6; rr(x, y, w, h, 30); c.stroke(); c.restore(); }
function spirit(x, y, s, k) {   // a small bottle of spirit, for "fortified"
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = 'rgba(226,238,242,.95)'; c.strokeStyle = '#7a8a90'; c.lineWidth = 6;
  c.beginPath(); c.moveTo(-16, -120); c.lineTo(16, -120); c.lineTo(16, -72); c.quadraticCurveTo(52, -62, 52, -20); c.lineTo(52, 92); c.quadraticCurveTo(52, 112, 32, 112); c.lineTo(-32, 112); c.quadraticCurveTo(-52, 112, -52, 92); c.lineTo(-52, -20); c.quadraticCurveTo(-52, -62, -16, -72); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#7a8a90'; rr(-22, -144, 44, 28, 6); c.fill(); txt('alcol', 0, 34, 28, { w: 800, col: '#4a5a60' }); c.restore(); }
function yeasts(x, y, r, k, t) {   // a lens on the veil: yeast cells, some budding
  if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.save(); c.beginPath(); c.arc(0, 0, r, 0, 7); c.clip(); c.fillStyle = '#fbf7ea'; c.fillRect(-r, -r, 2 * r, 2 * r);
  for (let i = 0; i < 16; i++) { const a = rnd(i) * 7, d = rnd(i + 3) * r * .8, px = Math.cos(a) * d, py = Math.sin(a) * d, rot = rnd(i + 5) * 3; c.save(); c.translate(px, py); c.rotate(rot + Math.sin(t + i) * .1);
    c.fillStyle = '#e8d9a8'; c.strokeStyle = '#b8a060'; c.lineWidth = 3; c.beginPath(); c.ellipse(0, 0, 22, 15, 0, 0, 7); c.fill(); c.stroke(); if (i % 3 === 0) { c.beginPath(); c.ellipse(26, -4, 10, 8, 0, 0, 7); c.fill(); c.stroke(); } c.restore(); }
  c.restore(); c.restore(); magnifier(x, y, r, k); }
function yearBar(x, y, w, years, maxY, v, k, label) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const L = Math.max(80, w / maxY * years * v); c.fillStyle = 'rgba(122,83,32,.14)'; rr(x, y - 40, w, 80, 40); c.fill();
  c.fillStyle = '#c8902e'; rr(x, y - 40, L, 80, 40); c.fill(); txt(label, x + 10, y - 66, 38, { w: 800, col: K.bronze, al: 'left' }); c.restore(); }
function meterH(x, y, w, v, k, col, ticks) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x, y - 34, w, 68, 34); c.fill(); c.fillStyle = col; rr(x, y - 34, Math.max(68, w * v), 68, 34); c.fill();
  if (ticks) ticks.forEach(([u, s]) => { c.fillStyle = K.bronze; c.fillRect(x + w * u - 2, y + 38, 4, 16); txt(s, x + w * u, y + 78, 30, { w: 800, col: K.bronze }); }); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .14); sardinia(850, 670, .23, pop(t, T.sar - .2, .5), false); tag('Sardegna', 850, 900, pop(t, T.sar, .45), false, 30);
  barrelLying(470, 1180, 1.3, pop(t, .25, .5), t, { flor: io(seg(t, T.vel - .4, T.vel + .9)) }); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 92); }
function shDoc(t) { bgPaper(t, .12); sardinia(300, 960, .34, pop(t, S.doc + .05, .45), pop(t, T.sa2 - .3, .45) > 0); calendarPage(780, 740, .6, pop(t, T.y71 - .3, .45), '1971', ''); medal(780, 1130, .9, pop(t, T.pri - .3, .45), '1ª');
  tag(TX.doc, 540, 1470, pop(t, T.sa2 - .2, .45), true, 34); }
function shGrape(t) { bgPaper(t, .1); grapes(280, 800, .8 * Math.min(1.05, pop(t, S.grape + .05, .45)), VRN, Math.sin(t) * .03, 2); valley(520, 560, 480, 500, pop(t, T.val - .4, .45), t);
  tag('Tirso', 760, 1000, pop(t, T.tir - .25, .45), true, 34); meterH(140, 1220, 800, io(seg(t, S.grape + .15, T.vrn + .5)), pop(t, S.grape + .1, .45), K.gold, [[1, '100%']]);
  tag(TX.grape, 540, 1440, pop(t, T.tir - .1, .45), true, 32); }
function shBarrels(t) { bgPaper(t, .12); const ke = io(seg(t, T.pie - .4, T.pie + .3));
  barrelLying(540, 690, .95, pop(t, S.barrels + .05, .45), t, { level: .74, empty: ke }); tag('rovere', 540, 470, pop(t, T.rov - .3, .45), true, 36);
  barrelLying(540, 1170, .95, pop(t, T.cas - .5, .45), t, { level: .74, wood: CHE, empty: ke }); tag('castagno', 540, 950, pop(t, T.cas - .3, .45), true, 36);
  tag(TX.barrels, 540, 1470, pop(t, T.pie - .2, .45), true, 30); }
function shFlor(t) { bgPaper(t, .12); barrelLying(540, 900, 1.75, pop(t, S.flor + .05, .45), t, { flor: io(seg(t, T.sup, T.pel + .6)) }); yeasts(780, 560, 150, pop(t, T.lie - .3, .45), t);
  tag(TX.flor, 540, 1470, pop(t, T.flo - .3, .45), true, 36); }
function shSherry(t) { bgPaper(t, .12); const L = [TX.sherry.split(',')[0].replace('come uno ', ''), 'Vernaccia di Oristano'];
  barrelLying(285, 1010, .82, pop(t, S.sherry + .05, .45), t, { flor: 1 }); barrelLying(795, 1010, .82, pop(t, S.sherry + .2, .45), t, { flor: 1 });
  tag(L[0], 285, 790, pop(t, T.she - .3, .45), true, 34); tag(L[1], 795, 790, pop(t, S.sherry + .25, .45), true, 30);
  const ke = pop(t, T.fin, .45); if (ke > 0) { c.save(); c.globalAlpha = Math.min(1, ke); txt('≈', 540, 1000, 120, { serif: true, w: 800, col: K.wine }); c.restore(); }
  spirit(285, 560, .9, pop(t, T.sl - .2, .45)); spirit(795, 560, .9, pop(t, T.sl, .45)); crossX(795, 560, 120, pop(t, T.frt - .2, .45));
  tag(TX.sherry, 540, 1440, pop(t, T.frt - .1, .45), true, 30); }
function shAgeing(t) { bgPaper(t, .12); const x = 140, w = 800, u = w / 4;
  yearBar(x, 780, w, 3, 4, io(seg(t, S.ageing + .15, T.tre + .5)), pop(t, S.ageing + .05, .45), 'Superiore'); yearBar(x, 1030, w, 4, 4, io(seg(t, T.ris - .1, T.qua + .4)), pop(t, T.ris - .3, .45), 'Riserva');
  const ka = pop(t, S.ageing + .1, .45); if (ka > 0) { c.save(); c.globalAlpha = Math.min(1, ka); c.fillStyle = K.bronze; for (let i = 0; i <= 4; i++) { c.fillRect(x + u * i - 2, 1120, 4, 22); txt(String(i), x + u * i, 1180, 34, { w: 800, col: K.bronze }); } txt('anni, almeno', 540, 1250, 34, { w: 800, col: K.bronze }); c.restore(); }
  tag(TX.ageing, 540, 1440, pop(t, T.qua - .3, .45), true, 34); }
function shZone(t) { sea(false); if (!OM) return; const M = OM.or, [cx, cy, s] = camEase([[0, 560, 900, .55], [S.zone + .2, 600, 930, .62]], t), kp = io(seg(t, T.ori - .5, T.ori + .3));
  drawMap(M, s, cx, cy, [['FRA', K.land2, '#8a6a3a', 1.5], ['ITA:Sardegna', K.land, '#8a6a3a', 2.5], ['ITA/Oristrano', `rgba(184,134,43,${.15 + .35 * kp})`, `rgba(122,83,32,${.4 + .6 * kp})`, 3]]);
  let [x, y] = mapAt(M, 'oristano', s, cx, cy); pin(x, y, pop(t, S.zone + .05, .45)); tag('Oristano', x, y + 50, pop(t, S.zone + .15, .45), true, 32);
  const kc = pop(t, T.ven - .3, .45); if (kc > 0) { c.save(); c.globalAlpha = Math.min(1, kc); disc(935, 1090, 140); txt(String(Math.round(20 * io(seg(t, T.ven - .3, T.com + .3)))), 935, 1070, 120, { serif: true, w: 800, col: K.wine }); txt('comuni', 935, 1150, 34, { w: 800, col: K.bronze }); c.restore(); }
  tag(TX.zone, 540, 1470, pop(t, T.ori - .2, .45), true, 32); vignette(); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1e1812'); g.addColorStop(1, '#3a2a18'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); barrelLying(400, 1180, 1.05, 1, t, { flor: 1, dark: true });
  glass(820, 1300, .75, '#eab65a', '#b8741e', .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.doc - .05, shDoc, 0, 1], [S.grape - .05, shGrape, 0, 1], [S.barrels - .05, shBarrels, 0, 1], [S.flor - .05, shFlor, 0, 1], [S.sherry - .05, shSherry, 0, 1],
  [S.ageing - .05, shAgeing, 0, 1], [S.zone - .05, shZone, 0, 0], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
