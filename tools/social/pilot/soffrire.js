/* Reel "Must the vine suffer?" (Dec 2026) — uses kit.js, uses art.js. Very fertile soils give excessive vigour: many leaves that shade the
   bunches and large crops of less concentrated grapes; poorer, free-draining soils (stony hillsides) limit vigour and push roots deep;
   mild water stress at the right moment slows shoot growth, but severe stress shuts the vine down and the grapes do not ripen; the aim is
   a balance between leaves and fruit (WSET Level 3: vine growth, vigour, water). Everything is drawn. */
'use strict';
kitScenes(['hook', 'rich', 'leaves', 'poor', 'hill', 'thirst', 'stop', 'balance', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-resting-by-barrel-with-red-wine.webp']]);
const T = {
  ver: wordT(LI('hook'), 'vero', .97),
  fer: wordT(LI('rich'), 'fertile', .7), cre: wordT(LI('rich'), 'troppo', .95),
  fog: wordT(LI('leaves'), 'foglie', .2), omb: wordT(LI('leaves'), 'ombra', .45), uva: wordT(LI('leaves'), 'uva', .75), con: wordT(LI('leaves'), 'concentrata', .95),
  pov: wordT(LI('poor'), 'povero', .3), rad: wordT(LI('poor'), 'radici', .75),
  col: wordT(LI('hill'), 'colline', .55), sco: wordT(LI('hill'), 'scorre', .9),
  set: wordT(LI('thirst'), 'sete', .2), fo2: wordT(LI('thirst'), 'foglie', .95),
  str: wordT(LI('stop'), 'stress', .45), blo: wordT(LI('stop'), 'blocca', .7), mat: wordT(LI('stop'), 'matura', .95),
  equ: wordT(LI('balance'), 'lequilibrio', .4), gra: wordT(LI('balance'), 'grappoli', .95),
  p2: wordT(LI('pay'), 'sofferente', .95),
};
const SKY = ['#d6e8f0', '#f4ecd2'], DARK = '#4a3020', LIGHT = '#c9b48e';
/* ---------- drawings ---------- */
function vineP(x, y, s, k, t, o = {}) {   // a vine on a short trunk: o.leaves (how leafy), o.bunches, o.wilt 0..1, o.col (grapes), o.shade (bunches darkened)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); const wl = o.wilt || 0;
  c.strokeStyle = '#5a3d22'; c.lineWidth = 26; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -200); c.stroke(); c.lineWidth = 14;
  c.beginPath(); c.moveTo(0, -200); c.quadraticCurveTo(-80, -230 + wl * 60, -170, -210 + wl * 90); c.moveTo(0, -200); c.quadraticCurveTo(80, -230 + wl * 60, 170, -210 + wl * 90); c.stroke();
  const n = o.leaves ?? 6, L = [[-170, -250], [170, -250], [-90, -300], [90, -300], [0, -330], [-230, -200], [230, -200], [-140, -360], [140, -360], [-40, -390], [40, -400], [-200, -320], [200, -320], [0, -440]];
  const B = [[-120, -190], [120, -190], [-40, -220], [50, -215], [-190, -170], [190, -170], [0, -180], [-80, -150], [80, -150]];
  B.slice(0, o.bunches ?? 3).forEach(([a, b], i) => { c.save(); c.translate(a, b + 70); c.scale(.36, .36); grapes(0, 0, 1, o.col || GR.black, Math.sin(t + i) * .05, 2); if (o.shade) { const sg = c.createRadialGradient(0, 30, 20, 0, 30, 230); sg.addColorStop(0, `rgba(20,40,15,${.42 * o.shade})`); sg.addColorStop(1, 'rgba(20,40,15,0)'); c.fillStyle = sg; c.beginPath(); c.arc(0, 30, 230, 0, 7); c.fill(); } c.restore(); });
  L.slice(0, n).forEach(([a, b], i) => { c.save(); if (wl) c.globalAlpha = 1; vineLeaf(a, b + wl * 70, .55 - wl * .1, wl > .5 ? 1 : 0, (i % 3 - 1) * .6 + wl * (a < 0 ? -1 : 1) * .9); c.restore(); });
  c.restore(); }
function soil(y0, col, stones) { const g = c.createLinearGradient(0, 0, 0, y0); g.addColorStop(0, SKY[0]); g.addColorStop(1, SKY[1]); c.fillStyle = g; c.fillRect(0, 0, W, y0); c.fillStyle = col; c.fillRect(0, y0, W, H - y0);
  if (stones) for (let i = 0; i < 70; i++) { const px = rnd(i) * W, py = y0 + 14 + rnd(i + 5) * (H - y0 - 14), r = 10 + rnd(i + 2) * 22; c.fillStyle = ['#a89a84', '#bdb09a', '#8e8270'][i % 3]; c.beginPath(); c.ellipse(px, py, r, r * .75, rnd(i) * 3, 0, 7); c.fill(); }
  else { c.fillStyle = 'rgba(20,10,5,.25)'; for (let i = 0; i < 80; i++) { c.beginPath(); c.arc(rnd(i) * W, y0 + 20 + rnd(i + 5) * (H - y0 - 20), 3 + rnd(i + 2) * 5, 0, 7); c.fill(); } } }
function rootsDeep(x, y, s, k) { if (k <= 0) return; c.save(); c.strokeStyle = '#e8d4a8'; c.lineCap = 'round'; const L = Math.min(1, k);
  [[-160, 520, 12], [-60, 640, 14], [40, 700, 16], [140, 560, 12], [220, 460, 9], [-240, 420, 9]].forEach(([dx, d, w]) => { c.lineWidth = w * s; c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + dx * .3 * s, y + d * .3 * s * L, x + dx * s, y + d * .6 * s * L, x + dx * 1.2 * s, y + d * s * L); c.stroke(); }); c.restore(); }
function rootsShallow(x, y, s, k) { if (k <= 0) return; c.save(); c.strokeStyle = '#c8a878'; c.lineCap = 'round'; const L = Math.min(1, k); [[-260, 120, 12], [-120, 160, 12], [120, 160, 12], [260, 120, 12]].forEach(([dx, d, w]) => { c.lineWidth = w * s; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + dx * .5 * s * L, y + d * s * L, x + dx * s * L, y + d * .6 * s * L); c.stroke(); }); c.restore(); }
function dropG(x, y, r, a) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.fillStyle = '#6aa6d6'; c.beginPath(); c.moveTo(x, y - r * 1.6); c.quadraticCurveTo(x + r * 1.1, y, x, y + r); c.quadraticCurveTo(x - r * 1.1, y, x, y - r * 1.6); c.fill(); c.restore(); }
function cracks(y0, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = '#5a3a1a'; c.lineWidth = 6; c.lineCap = 'round'; for (let i = 0; i < 9; i++) { let x = 60 + i * 120, y = y0 + 30; c.beginPath(); c.moveTo(x, y); for (let j = 0; j < 4; j++) { x += (rnd(i * 4 + j) - .5) * 80; y += 60 + rnd(j + i) * 40; c.lineTo(x, y); } c.stroke(); } c.restore(); }
function balanceB(x, y, s, k, tilt, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#8a6a3a'; rr(-120, 300, 240, 34, 12); c.fill(); c.fillRect(-12, -40, 24, 344);
  c.save(); c.translate(0, -40); c.rotate(tilt); c.fillStyle = '#6a4a2a'; rr(-330, -12, 660, 24, 12); c.fill(); [-1, 1].forEach((d) => { c.save(); c.translate(d * 310, 0); c.rotate(-tilt); c.strokeStyle = '#6a4a2a'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 0); c.lineTo(-110, 190); c.moveTo(0, 0); c.lineTo(110, 190); c.stroke();
    c.fillStyle = '#b8862b'; c.beginPath(); c.ellipse(0, 196, 140, 26, 0, 0, 7); c.fill(); if (d < 0) { [[-60, 150, -.4], [10, 140, .2], [70, 155, .6], [-20, 100, 0]].forEach(([a, b, r]) => vineLeaf(a, b, .42, 0, r)); } else { c.save(); c.translate(0, 120); c.scale(.42, .42); grapes(0, 0, 1, GR.black, 0, 2); c.restore(); } c.restore(); }); c.restore(); c.restore(); }
function plateCap() { c.save(); c.globalAlpha = .88; c.fillStyle = '#faf4e4'; rr(70, 1525, 940, 150, 75); c.fill(); c.restore(); }   // keeps dark captions readable over dark soil
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .1); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); vineP(540, 1440, 1.35, pop(t, .35, .55), t, { leaves: 9, bunches: 5 }); qmark(830, 760, 90, pop(t, T.ver - .5, .45)); }
function shRich(t) { soil(1050, DARK, false); vineP(540, 1055, 1.25, pop(t, S.rich + .05, .45), t, { leaves: 9 + Math.round(5 * seg(t, T.cre - .6, T.cre + .4)), bunches: 4 }); rootsShallow(540, 1055, 1, pop(t, S.rich + .2, .45));
  tag(TX.rich, 540, 1240, pop(t, T.fer - .3, .45), true, 46); plateCap(); }
function shLeaves(t) { soil(1050, DARK, false); vineP(540, 1055, 1.35, 1, t, { leaves: 14, bunches: 9, shade: seg(t, T.omb - .4, T.omb + .3) }); tag(TX.leaves, 540, 360, pop(t, T.fog - .3, .45), true, 46);
  tag(TX.shade, 540, 1180, pop(t, T.omb - .3, .45), false, 40); tag(TX.big, 540, 1290, pop(t, T.con - .5, .45), true, 40); plateCap(); }
function shPoor(t) { soil(1000, LIGHT, true); rootsDeep(540, 1000, 1, seg(t, T.rad - .6, T.rad + .5)); vineP(540, 1005, 1.15, pop(t, S.poor + .05, .45), t, { leaves: 6, bunches: 3 });
  tag(TX.poor, 540, 420, pop(t, T.pov - .3, .45), true, 46); tag(TX.roots, 540, 1440, pop(t, T.rad - .3, .45), false, 42); }
function shHill(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, SKY[0]); g.addColorStop(1, SKY[1]); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = LIGHT; c.beginPath(); c.moveTo(0, 700); c.lineTo(W, 1350); c.lineTo(W, H); c.lineTo(0, H); c.closePath(); c.fill(); for (let i = 0; i < 40; i++) { const px = rnd(i) * W, py = 700 + px * (650 / W) + 30 + rnd(i + 4) * 500; c.fillStyle = ['#a89a84', '#bdb09a', '#8e8270'][i % 3]; c.beginPath(); c.ellipse(px, py, 12 + rnd(i) * 14, 9 + rnd(i) * 10, 0, 0, 7); c.fill(); }
  [[200, 820], [420, 960], [640, 1100], [860, 1240]].forEach(([vx, vy], i) => vineP(vx, vy, .45, pop(t, S.hill + .05 + i * .1, .45), t, { leaves: 5, bunches: 2 }));
  const rk = seg(t, T.sco - .8, T.sco + .3); if (rk > 0) for (let i = 0; i < 10; i++) { const ph = (t * .5 + i / 10) % 1, px = lerp(100, 1000, ph), py = 700 + px * (650 / W) + 6; dropG(px, py, 12, rk * Math.min(1, (1 - ph) * 3)); }
  cloud(300, 420, 1.3, t); tag(TX.hill, 760, 620, pop(t, T.col - .3, .45), true, 44); tag(TX.drain, 600, 1420, pop(t, T.sco - .3, .45), false, 40); }
function shThirst(t) { soil(1050, LIGHT, true); sun(840, 420, 90, t); vineP(500, 1055, 1.2, 1, t, { leaves: Math.round(lerp(9, 6, seg(t, T.fo2 - .8, T.fo2))), bunches: 4 });
  const gk = pop(t, T.set - .3, .45); if (gk > 0) { dropG(220, 640, 40, Math.min(1, gk)); c.save(); c.globalAlpha = Math.min(1, gk); c.fillStyle = '#fffaf0'; rr(170, 720, 100, 220, 20); c.fill(); c.fillStyle = '#6aa6d6'; rr(170, 860, 100, 80, 20); c.fill(); c.restore(); }
  tag(TX.thirst, 300, 1000, gk, true, 42); tag(TX.slowleaf, 500, 1260, pop(t, T.fo2 - .4, .45), false, 40); }
function shStop(t) { soil(1050, '#b89a6a', false); cracks(1050, seg(t, S.stop, S.stop + .8)); sun(840, 420, 110, t); thermoM(200, 820, .8, pop(t, T.str - .4, .45), .92, '#e0602a');
  vineP(560, 1055, 1.2, 1, t, { leaves: 6, bunches: 4, wilt: io(seg(t, T.blo - .6, T.blo + .4)), col: GR.white }); tag(TX.stop, 560, 400, pop(t, T.str - .3, .45), true, 46); tag(TX.unripe, 560, 1250, pop(t, T.mat - .4, .45), true, 42); }
function shBalance(t) { bgPaper(t, .1); const tl = .25 * (1 - io(seg(t, T.equ - .6, T.equ + .4))) * Math.cos(t * 2); balanceB(540, 1000, 1.25, pop(t, S.balance + .05, .45), tl, t); tag(TX.balance, 540, 470, pop(t, T.equ - .3, .45), true, 54); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1e1a10'); g.addColorStop(1, '#46341a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); vineP(540, 1620, 1.4, 1, t, { leaves: 8, bunches: 5 }); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.rich - .05, shRich, 0, 1], [S.leaves - .05, shLeaves, 0, 1], [S.poor - .05, shPoor, 0, 1], [S.hill - .05, shHill, 0, 1], [S.thirst - .05, shThirst, 0, 1],
  [S.stop - .05, shStop, 0, 1], [S.balance - .05, shBalance, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
