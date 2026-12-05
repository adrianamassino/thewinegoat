/* Reel "The grapes change colour" (Dec 2026) — uses kit.js, uses art.js. Véraison (invaiatura) is the onset of ripening: before it the
   berries are green, small, hard and very acidic; then red varieties turn red and purple, white ones become lighter and more
   translucent; from then on sugar rises, acidity falls and the berries swell; in the northern hemisphere it usually starts in late July;
   harvest comes about one to two months later (Wine Folly, "Veraison: when grapes turn red" — 30–70 days; Penn State Extension,
   "Veraison to harvest"; WSET Level 3, "The growing season"). Everything is drawn. */
'use strict';
kitScenes(['hook', 'name', 'before', 'red', 'white', 'sugar', 'when', 'harvest', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-harvesting-grapes-in-vineyard.webp']]);
const T = {
  gio: wordT(LI('hook'), 'giorni', .35), col: wordT(LI('hook'), 'colore', .95),
  inv: wordT(LI('name'), 'invaiatura', .3), mat: wordT(LI('name'), 'maturazione', .95),
  ver: wordT(LI('before'), 'verde', .35), pic: wordT(LI('before'), 'piccola', .5), dur: wordT(LI('before'), 'dura', .65), aci: wordT(LI('before'), 'acida', .95),
  ros: wordT(LI('red'), 'rosse', .4), rsi: wordT(LI('red'), 'rossi', .65), vio: wordT(LI('red'), 'viola', .95),
  bia: wordT(LI('white'), 'bianche', .35), tra: wordT(LI('white'), 'trasparenti', .95),
  zuc: wordT(LI('sugar'), 'zucchero', .2), acd: wordT(LI('sugar'), 'lacidità', .45), ing: wordT(LI('sugar'), 'ingrossano', .95),
  emi: wordT(LI('when'), 'emisfero', .3), lug: wordT(LI('when'), 'luglio', .95),
  ven: wordT(LI('harvest'), 'vendemmia', .2), mes: wordT(LI('harvest'), 'mesi', .8),
  p2: wordT(LI('pay'), 'annuncia', .7),
};
const GREEN = ['#b8d07a', '#5f8f2e'], PURPLE = ['#7a5aa0', '#1e0a2e'], REDB = ['#d05060', '#6a1028'], GOLDT = ['#f4ecb0', '#c8b048'];
/* ---------- drawings ---------- */
const hx = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), mix = (a, b, u) => { const A = hx(a), B = hx(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], u))).join(',')})`; };
function vbunch(x, y, s, k, u, to, t, o = {}) {   // a bunch whose berries turn one by one from green to the colour 'to' (u 0..1); o.mid: a red stage on the way (red grapes); o.glow: translucent berries
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.rotate(Math.sin(t * .8) * .03); c.strokeStyle = '#6b4a22'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -96); c.quadraticCurveTo(10, -122, 30, -132); c.stroke();
  c.fillStyle = '#5f8f2e'; c.beginPath(); c.moveTo(26, -128); c.quadraticCurveTo(80, -170, 104, -118); c.quadraticCurveTo(70, -96, 26, -128); c.fill();
  const rows = [5, 6, 5, 5, 4, 3, 2, 1]; let yy = -78, n = 0; const R = 16 * (o.size || 1);
  rows.forEach((m, r) => { for (let i = 0; i < m; i++) { const xx = (i - (m - 1) / 2) * 30 + (rnd(r * 9 + i) - .5) * 5, v = Math.max(0, Math.min(1, (u - rnd(n * 3 + 1) * .6) / .4)); n++;
    let a, b; if (o.mid && v < .5) { a = mix(GREEN[0], REDB[0], v * 2); b = mix(GREEN[1], REDB[1], v * 2); } else if (o.mid) { a = mix(REDB[0], to[0], (v - .5) * 2); b = mix(REDB[1], to[1], (v - .5) * 2); } else { a = mix(GREEN[0], to[0], v); b = mix(GREEN[1], to[1], v); }
    const g = c.createRadialGradient(xx - 6, yy - 6, 2, xx, yy, R + 1); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.globalAlpha = o.glow ? 1 - .25 * v : 1; c.beginPath(); c.arc(xx, yy, R, 0, 7); c.fill(); c.globalAlpha = 1;
    c.fillStyle = 'rgba(255,255,255,.28)'; c.beginPath(); c.arc(xx - 6, yy - 6, 4, 0, 7); c.fill(); } yy += 24; }); c.restore(); }
function meterV(x, y, h, v, k, col, lab) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x - 44, y - h, 88, h, 44); c.fill(); c.fillStyle = col; const hh = Math.max(88, h * v); rr(x - 44, y - hh, 88, hh, 44); c.fill(); c.restore(); tag(lab, x, y + 60, k, false, 36); }
function summer(x, y, s, k, t, hl) {   // a summer month page: a sun on top, the days, the last week circled
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.fillStyle = K.foam; rr(-260, -260, 520, 520, 30); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = K.wine; rr(-260, -260, 520, 110, [30, 30, 0, 0]); c.fill(); c.restore(); sun(x - 0, y - 205 * z, 34 * z, t); c.save(); c.translate(x, y); c.scale(z, z);
  for (let i = 0; i < 31; i++) { const cx = -195 + (i % 7) * 65, cy = -100 + Math.floor(i / 7) * 70, last = i >= 24; c.fillStyle = last ? K.wine : 'rgba(122,83,32,.35)'; c.beginPath(); c.arc(cx, cy, last ? 14 + 8 * hl : 11, 0, 7); c.fill(); } c.restore(); }
function crate(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); for (let i = 0; i < 5; i++) { c.save(); c.translate(-120 + i * 60, -40 - (i % 2) * 20); c.scale(.38, .38); grapes(0, 0, 1, GR.black, 0, i); c.restore(); }
  c.fillStyle = '#c08a4a'; rr(-170, -30, 340, 130, 12); c.fill(); c.fillStyle = '#a06a30'; for (let i = 0; i < 3; i++) { rr(-150, -10 + i * 38, 300, 14, 6); c.fill(); } c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .1); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); vbunch(540, 1120, 2.4, pop(t, .3, .5), .15 + .6 * io(seg(t, T.gio - .3, T.col + .3)), PURPLE, t, { mid: true }); }
function shName(t) { bgPaper(t, .1); vbunch(540, 1080, 2.3, 1, .5 + .08 * Math.sin(t * .8), PURPLE, t, { mid: true }); tag(TX.inv, 540, 470, pop(t, T.inv - .3, .45), true, 56); }
function shBefore(t) { bgPaper(t, .1); vbunch(380, 1050, 1.7, pop(t, S.before + .05, .45), 0, PURPLE, t, { size: .85 }); tag(TX.before, 540, 470, pop(t, T.pic - .3, .45), true, 40); meterV(820, 1300, 600, .9, pop(t, T.aci - .5, .45), '#5aa84a', TX.acid); }
function shRed(t) { bgPaper(t, .1); vbunch(540, 1060, 2.4, 1, io(seg(t, T.ros - .4, T.vio + .3)), PURPLE, t, { mid: true }); tag(TX.red, 540, 470, pop(t, T.ros - .3, .45), true, 50); }
function shWhite(t) { bgPaper(t, .1); vbunch(540, 1060, 2.4, pop(t, S.white + .05, .45), io(seg(t, T.bia - .3, T.tra + .3)), GOLDT, t, { glow: true }); tag(TX.white, 540, 470, pop(t, T.bia - .3, .45), true, 50); }
function shSugar(t) { bgPaper(t, .1); const g = io(seg(t, T.zuc - .3, T.ing + .3)); vbunch(330, 1020, 1.6 + .5 * seg(t, T.ing - .8, T.ing + .3), 1, 1, PURPLE, t, { mid: true, size: 1 + .2 * seg(t, T.ing - .8, T.ing + .3) });
  meterV(700, 1300, 600, .2 + .7 * g, pop(t, T.zuc - .4, .45), '#e9a23a', TX.sugar); meterV(900, 1300, 600, .85 - .55 * g, pop(t, T.acd - .4, .45), '#5aa84a', TX.acid); }
function shWhen(t) { bgPaper(t, .1); summer(540, 950, 1.2, pop(t, S.when + .05, .45), t, seg(t, T.lug - .6, T.lug)); tag(TX.when, 540, 470, pop(t, T.lug - .4, .45), true, 50); }
function shHarvest(t) { bgPaper(t, .1); vbunch(260, 1000, 1.4, 1, .9, PURPLE, t, { mid: true }); arrowLine(400, 1000, 600, 1000, seg(t, T.ven - .3, T.mes - .3)); crate(800, 1060, 1.1, pop(t, T.ven, .45), t); tag(TX.harvest, 540, 470, pop(t, T.mes - .4, .45), true, 42); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#2e1a30'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); vbunch(540, 1250, 1.9, 1, .6 + .2 * Math.sin(t * .7), PURPLE, t, { mid: true }); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.name - .05, shName, 0, 1], [S.before - .05, shBefore, 0, 1], [S.red - .05, shRed, 0, 1], [S.white - .05, shWhite, 0, 1], [S.sugar - .05, shSugar, 0, 1],
  [S.when - .05, shWhen, 0, 1], [S.harvest - .05, shHarvest, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
