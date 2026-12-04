/* Reel "why does Champagne cost so much?" (style asked by the owner, Dec 2026: one surprising question, dark cinematic
   backgrounds, big word-by-word captions, one idea per scene, a share prompt at the end).
   Loaded after champagne.js (shared kit: bottle, bubbles, yeast, chips, captions, riddling, disgorging, ask, ending) and goat.js. */
'use strict';
const CO = ['hook', 'hand', 'juice', 'bottle', 'wait', 'cellar', 'riddle', 'disg', 'pros', 'pay', 'ask', 'end'];
const CE = {}; CO.forEach((s, i) => { CE[s] = i + 1 < CO.length ? S[CO[i + 1]] : TL.dur; });
const LN = (scene, n) => TL.lines.filter((l) => l.scene === scene)[n];
// the kit's riddling and disgorging scenes read these
E.disg = CE.disg; E.riddle = CE.riddle; L[10] = S.riddle + .1;

function hourglass(x, y, s, t, k, flow) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * k, s * k);
  const sandTop = 1 - flow, sandBot = flow;
  c.fillStyle = '#7a4a22'; rr(-150, -250, 300, 34, 12); c.fill(); rr(-150, 216, 300, 34, 12); c.fill();
  c.strokeStyle = '#4e2c10'; c.lineWidth = 14; for (const sx of [-130, 130]) { c.beginPath(); c.moveTo(sx, -216); c.lineTo(sx, 216); c.stroke(); }
  const glass = () => { c.beginPath(); c.moveTo(-105, -216); c.quadraticCurveTo(-105, -60, -14, -10); c.lineTo(-14, 10); c.quadraticCurveTo(-105, 60, -105, 216); c.lineTo(105, 216);
    c.quadraticCurveTo(105, 60, 14, 10); c.lineTo(14, -10); c.quadraticCurveTo(105, -60, 105, -216); c.closePath(); };
  glass(); c.fillStyle = 'rgba(223,243,255,.16)'; c.fill();
  c.save(); glass(); c.clip(); c.fillStyle = '#f0cf7d';
  const ht = 190 * sandTop; c.fillRect(-110, -10 - ht, 220, ht);
  const hb = 190 * sandBot; c.beginPath(); c.moveTo(-110, 216); c.lineTo(110, 216); c.lineTo(110, 216 - hb * .7); c.quadraticCurveTo(0, 216 - hb * 1.25, -110, 216 - hb * .7); c.closePath(); c.fill();
  if (flow < .99) { c.fillRect(-3, -12, 6, 228 - hb); for (let i = 0; i < 6; i++) { c.beginPath(); c.arc((rnd(i) - .5) * 6, ((t * 300 + i * 40) % 220), 3, 0, 7); c.fill(); } }
  c.restore(); glass(); c.strokeStyle = 'rgba(223,243,255,.75)'; c.lineWidth = 6; c.stroke(); c.restore(); }

function bunch(x, y, s, col, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  c.strokeStyle = '#6b4a22'; c.lineWidth = 8; c.beginPath(); c.moveTo(0, -95); c.quadraticCurveTo(8, -120, 26, -130); c.stroke();
  c.fillStyle = '#4f8a3c'; c.beginPath(); c.ellipse(-34, -104, 34, 20, -.5, 0, 7); c.fill();
  const rows = [5, 5, 4, 4, 3, 2, 1]; let yy = -80;
  rows.forEach((n, r) => { for (let i = 0; i < n; i++) { const xx = (i - (n - 1) / 2) * 30; const g = c.createRadialGradient(xx - 6, yy - 6, 2, xx, yy, 17);
    g.addColorStop(0, col === 'w' ? '#f3f0a6' : '#8a5aa8'); g.addColorStop(1, col === 'w' ? '#b9c25a' : '#3b1d4f'); c.fillStyle = g; c.beginPath(); c.arc(xx, yy, 16, 0, 7); c.fill(); } yy += 25; });
  c.restore(); }

function crate(x, y, s, n) { c.save(); c.translate(x, y); c.scale(s, s);
  for (let i = 0; i < Math.min(n, 9); i++) bunch(-110 + (i % 5) * 55, -40 - Math.floor(i / 5) * 40 + rnd(i) * 10, .55, i % 3 ? 'w' : 'b', (rnd(i * 3) - .5) * .8);
  c.fillStyle = '#9a6a34'; c.strokeStyle = '#5c3a17'; c.lineWidth = 6; rr(-190, -30, 380, 150, 12); c.fill(); c.stroke();
  for (const yy of [10, 60]) { c.beginPath(); c.moveTo(-180, yy); c.lineTo(180, yy); c.stroke(); } c.restore(); }

function vines(t, a) { if (a <= 0) return; c.save(); c.globalAlpha = a;
  for (let r = 0; r < 5; r++) { const y = 1180 - r * 70, sc = 1 - r * .13; c.strokeStyle = `rgba(90,60,30,${.8 - r * .12})`; c.lineWidth = 6 * sc;
    c.beginPath(); c.moveTo(-40, y); c.lineTo(1120, y); c.stroke();
    for (let i = 0; i < 9; i++) { const x = 40 + i * 125 + (r % 2) * 60; c.fillStyle = `rgba(79,138,60,${.85 - r * .14})`;
      for (let j = 0; j < 4; j++) { c.beginPath(); c.ellipse(x + (j - 1.5) * 26 * sc, y - 34 * sc + Math.sin(t * 1.2 + i + j) * 3, 30 * sc, 20 * sc, j, 0, 7); c.fill(); } } }
  c.restore(); }

function cHook(t) {
  const l2 = LN('hook', 1).t, g = io(seg(t, l2, l2 + .8));
  for (let i = 0; i < 30; i++) { const sp = 120 + rnd(i) * 220, y = 1500 - ((t * sp + rnd(i * 3) * 1400) % 1400), x = 540 + (rnd(i * 7) - .5) * 900 + Math.sin(t * 1.4 + i) * 22; bubble(x, y, 5 + rnd(i * 5) * 13, .35); }
  const bx = lerp(540, 330, g), bs = lerp(.8, .72, g), by = lerp(1010, 980, g) + Math.sin(t * 2.2) * 5;
  bottle({ x: bx, y: by, s: bs, solid: 1, label: 1, cap: 'cork', cage: 1, foil: 1 });
  // a price tag swinging from the neck, with a question mark
  const tk = pop(t, S.hook + .5, .5); if (tk > 0) { c.save(); c.translate(bx + 40, by - 380 * bs); c.rotate(.35 + Math.sin(t * 2.6) * .12); c.scale(tk, tk);
    c.strokeStyle = C.goldS; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 0); c.lineTo(60, 60); c.stroke(); c.translate(60, 60);
    c.fillStyle = C.goldS; c.beginPath(); c.moveTo(0, 0); c.lineTo(70, -30); c.lineTo(220, -30); c.lineTo(220, 110); c.lineTo(70, 110); c.closePath(); c.fill();
    c.fillStyle = C.ink; c.beginPath(); c.arc(30, 40, 10, 0, 7); c.fill(); txt('€ ?', 150, 42, 76, { serif: true, w: 800, col: C.ink }); c.restore(); }
  hourglass(790, 960, .9, t, pop(t, l2 + .3, .5), seg(t, l2 + .3, CE.hook + 2));
  chip(TX.time, 790, 1320, pop(t, l2 + 1.0), { bg: C.gold, col: C.ink, size: 48 });
  // the question as a title, until the second line starts
  const qa = 1 - seg(t, l2 - .3, l2); if (qa > 0) { c.save(); c.globalAlpha = qa; c.shadowColor = 'rgba(10,2,6,.8)'; c.shadowBlur = 30;
    fitTxt(TX.q1, 540, 345, 92, 960, { serif: true, w: 800, col: C.cream }); fitTxt(TX.q2, 540, 455, 100, 960, { serif: true, w: 800, col: C.goldS }); c.restore(); }
}
function cHand(t) {
  const a = S.hand, d = CE.hand - a; vines(t, io(seg(t, a, a + .6)));
  const n = Math.floor(seg(t, a + .8, a + d - .4) * 9);
  for (let i = 0; i < 9; i++) { const t0 = a + .8 + (i / 9) * (d - 1.2), k = seg(t, t0, t0 + .55); if (k <= 0 || k >= 1) continue;
    const x = lerp(240 + (i % 3) * 300, 540, k), y = lerp(1000, 1210, k * k); bunch(x, y, .9, i % 3 ? 'w' : 'b', k * 2); }
  // the hand and its secateurs, snipping
  const hx = 260 + (n % 3) * 300 + Math.sin(t * 3) * 8, sn = Math.abs(Math.sin(t * 7)) * .35; c.save(); c.translate(hx, 900); c.rotate(-.4);
  c.fillStyle = '#e0b48c'; rr(-44, -30, 120, 70, 30); c.fill(); for (let i = 0; i < 4; i++) { rr(60, -30 + i * 17, 46, 16, 8); c.fill(); }
  c.strokeStyle = '#b8232f'; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(70, 50); c.lineTo(170, 20 - sn * 30); c.moveTo(70, 50); c.lineTo(170, 70 + sn * 30); c.stroke();
  c.strokeStyle = '#c9ccd3'; c.lineWidth = 8; c.beginPath(); c.moveTo(170, 20 - sn * 30); c.lineTo(230, 34); c.moveTo(170, 70 + sn * 30); c.lineTo(230, 46); c.stroke(); c.restore();
  crate(540, 1270, .95, n);
  chip(TX.hand, 540, 470, pop(t, a + .3), { bg: C.gold, col: C.ink, size: 54 });
  chip(TX.bunch, 540, 590, pop(t, a + 2.2), { size: 42 });
}
function cJuice(t) {
  const a = S.juice, d = CE.juice - a, k1 = pop(t, a + .2, .5), fill = io(seg(t, a + 1.6, a + d - .8));
  // left: a heap of 160 kg of grapes
  if (k1 > 0) { c.save(); c.translate(270, 1080); c.scale(k1, k1); for (let i = 0; i < 14; i++) bunch(-150 + (i % 5) * 75 + (Math.floor(i / 5) % 2) * 36, 60 - Math.floor(i / 5) * 70, .7, i % 3 ? 'w' : 'b', (rnd(i) - .5) * .7); c.restore(); }
  chip(TX.kg, 270, 1290, pop(t, a + .6), { size: 44 });
  // the arrow of the press
  const ar = seg(t, a + 1.2, a + 1.7); if (ar > 0) { c.save(); c.strokeStyle = C.goldS; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(440, 1000); c.lineTo(lerp(440, 600, ar), 1000); c.stroke();
    if (ar >= 1) { c.fillStyle = C.goldS; c.beginPath(); c.moveTo(625, 1000); c.lineTo(590, 975); c.lineTo(590, 1025); c.fill(); } c.restore(); }
  // right: a measuring jug filling to 102 L, with the legal limit drawn on it
  const jk = pop(t, a + 1.0, .5); if (jk > 0) { c.save(); c.translate(830, 1020); c.scale(jk, jk);
    c.save(); rr(-150, -260, 300, 420, 40); c.clip(); const h = 400 * .82 * fill; const g = c.createLinearGradient(0, 160 - h, 0, 160); g.addColorStop(0, '#f6e7a0'); g.addColorStop(1, C.wine2); c.fillStyle = g; c.fillRect(-150, 160 - h, 300, h);
    c.fillStyle = 'rgba(255,255,255,.45)'; c.fillRect(-150, 160 - h, 300, 6); c.restore();
    rr(-150, -260, 300, 420, 40); c.strokeStyle = 'rgba(223,243,255,.85)'; c.lineWidth = 10; c.stroke();
    c.strokeStyle = '#e8564e'; c.lineWidth = 6; c.setLineDash([18, 12]); c.beginPath(); c.moveTo(-170, 160 - 400 * .82); c.lineTo(170, 160 - 400 * .82); c.stroke(); c.setLineDash([]);
    c.restore(); }
  chip(TX.litres, 830, 1290, pop(t, a + d - .9), { bg: C.gold, col: C.ink, size: 50 });
  chip(TX.max, 830, 640, pop(t, a + d - .5), { bg: '#e8564e', col: C.cream, size: 40 });
}
function cBottle(t) {
  const a = S.bottle, d = CE.bottle - a;
  // a row of bottles: each one is its own small winery
  for (let i = 0; i < 5; i++) { const k = pop(t, a + .15 + i * .12, .4); if (k <= 0) continue; const x = 140 + i * 200, big = i === 2;
    c.save(); c.globalAlpha = big ? 1 : .55; bottle({ x, y: 960, s: (big ? .78 : .5) * k, cap: 'crown', noShadow: !big, inside: () => {
      if (!big) { fizz(t, 8, .6, i); return; } YST.slice(0, 4).forEach((q, j) => yeast(q[0] * .8, q[1] + Math.sin(t * 2 + j) * 4, 26));
      CUBES.forEach((q, j) => sugar(q[0], q[1] - 40, .8 * (1 - seg(t, a + 1.5, a + d)), t + j)); fizz(t, 26, seg(t, a + 1.2, a + 2.2), 3); } }); c.restore(); }
  chip(TX.second, 540, 470, pop(t, a + .4), { bg: C.gold, col: C.ink, size: 46 });
  chip(TX.onebyone, 540, 1360, pop(t, a + 1.6), { size: 42 });
}
function cWait(t) {
  const a = S.wait, l2 = LN('wait', 1).t;
  const months = Math.round(lerp(lerp(0, 15, out(seg(t, a + .5, a + 2.2))), 36, io(seg(t, l2 + .2, l2 + 1.6))));
  const ck = pop(t, a + .2, .4); if (ck > 0) { c.save(); c.translate(540, 820); c.scale(ck * 1.35, ck * 1.35); ring(0, 0, 170, months / 36, t > l2 ? C.goldS : C.cream);
    txt(String(months), 0, -14, 150, { serif: true, w: 800, col: C.cream }); txt(TX.months, 0, 84, 42, { w: 700, col: C.goldS }); c.restore(); }
  chip(TX.nv, 540, 1180, pop(t, a + 2.0) * (1 - seg(t, LN('wait', 1).t, LN('wait', 1).t + .3)), { size: 44, bg: C.cream, col: C.ink });
  chip(TX.vintage, 540, 1180, pop(t, l2 + .4), { size: 44, bg: C.gold, col: C.ink });
  for (let i = 0; i < 3; i++) { const z = ((t * .5 + i * .33) % 1); c.save(); c.globalAlpha = (1 - z) * .8; txt('z', 820 + z * 60 + i * 20, 560 - z * 120, 44 + i * 14, { w: 800, col: C.cream }); c.restore(); }
}
function cCellar(t) {
  const a = S.cellar, u = t - a;
  // a chalk tunnel seen from inside, the camera slowly moving forward between racks of bottles
  const g = c.createRadialGradient(540, 900, 40, 540, 900, 1100); g.addColorStop(0, '#f3e6c8'); g.addColorStop(.18, '#9c8a6a'); g.addColorStop(.6, '#3a2a1e'); g.addColorStop(1, '#120a07'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let k = 0; k < 9; k++) { const z = ((k + u * .45) % 9) / 9, sc = 1 / (1 - z * .92), r = 90 * sc; c.save(); c.globalAlpha = Math.min(1, (1 - z) * 1.6) * .9;
    c.strokeStyle = 'rgba(243,230,200,.55)'; c.lineWidth = 3 * sc; c.beginPath(); c.ellipse(540, 900, r * 1.15, r * 1.6, 0, Math.PI, 2 * Math.PI); c.lineTo(540 + r * 1.15, 900 + r * 1.5); c.moveTo(540 - r * 1.15, 900); c.lineTo(540 - r * 1.15, 900 + r * 1.5); c.stroke();
    for (const sd of [-1, 1]) for (let j = 0; j < 5; j++) for (let q = 0; q < 2; q++) { const x = 540 + sd * (r * 1.0 - q * r * .16), y = 900 - r * .4 + j * r * .34, rr0 = r * .075;
      c.fillStyle = 'rgba(30,60,40,.95)'; c.beginPath(); c.arc(x, y, rr0, 0, 7); c.fill(); c.fillStyle = 'rgba(240,207,125,.8)'; c.beginPath(); c.arc(x, y, rr0 * .35, 0, 7); c.fill(); }
    c.restore(); }
  chip(TX.millions, 540, 450, pop(t, a + .4), { bg: C.gold, col: C.ink, size: 46 });
  chip(TX.chalk, 540, 1340, pop(t, a + 2.6), { size: 42 });
}
function cPros(t) {
  const a = S.pros, d = CE.pros - a;
  bottle({ x: 285, y: 1010, s: .66, solid: 1, label: 1, cap: 'cork', cage: 1, foil: 1 });
  chip(TX.champagne, 285, 520, pop(t, a + .1), { bg: C.gold, col: C.ink, size: 44 });
  chip(TX.years, 285, 1340, pop(t, a + .4), { bg: C.cream, col: C.burg, size: 46 });
  const k = out(seg(t, a + .3, a + 1.1)); if (k > 0) { c.save(); c.translate(lerp(1400, 775, k), 960);
    const tg = c.createLinearGradient(-190, 0, 190, 0); tg.addColorStop(0, '#7e8694'); tg.addColorStop(.3, '#e3e7ec'); tg.addColorStop(.6, '#aab1bc'); tg.addColorStop(1, '#6a7280');
    c.fillStyle = '#6d7480'; for (const x of [-120, 120]) { rr(x - 14, 300, 28, 120, 8); c.fill(); }
    rr(-190, -360, 380, 690, 110); c.fillStyle = tg; c.fill(); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 3; c.stroke();
    rr(-34, -410, 68, 60, 14); c.fillStyle = '#5c6470'; c.fill();
    c.save(); c.beginPath(); c.arc(0, -20, 118, 0, 7); c.clip(); const wg = c.createLinearGradient(0, -140, 0, 100); wg.addColorStop(0, '#fbeeb0'); wg.addColorStop(1, C.wine2); c.fillStyle = wg; c.fillRect(-130, -150, 260, 260);
    for (let i = 0; i < 26; i++) { const sp = 140 + rnd(i) * 200, y = 100 - ((t * sp + rnd(i * 3) * 240) % 240), x = (rnd(i * 7) - .5) * 220 + Math.sin(t * 3 + i) * 6; bubble(x, y, 5 + rnd(i * 5) * 9, .9); } c.restore();
    c.strokeStyle = '#4b5260'; c.lineWidth = 16; c.beginPath(); c.arc(0, -20, 118, 0, 7); c.stroke(); c.restore(); }
  chip(TX.prosecco, 775, 520, pop(t, a + 1.0), { bg: C.gold, col: C.ink, size: 44 });
  chip(TX.tank, 775, 620, pop(t, a + 1.6), { size: 38 });
  chip(TX.weeks, 775, 1340, pop(t, a + d - 1.2), { bg: C.cream, col: C.burg, size: 46 });
}
function cPay(t) {
  const a = S.pay, d = CE.pay - a, f = io(seg(t, a + .3, a + d - .4));
  // a flute filling with Champagne, an hourglass running beside it
  c.save(); c.translate(430, 1000); const fl = () => { c.beginPath(); c.moveTo(-90, -440); c.quadraticCurveTo(-96, -40, -10, 40); c.lineTo(-10, 330); c.lineTo(-110, 360); c.lineTo(110, 360); c.lineTo(10, 330); c.lineTo(10, 40); c.quadraticCurveTo(96, -40, 90, -440); c.closePath(); };
  c.save(); c.beginPath(); c.moveTo(-90, -440); c.quadraticCurveTo(-96, -40, -10, 40); c.lineTo(10, 40); c.quadraticCurveTo(96, -40, 90, -440); c.closePath(); c.clip();
  const h = 470 * f; const g = c.createLinearGradient(0, 40 - h, 0, 40); g.addColorStop(0, '#fbeeb0'); g.addColorStop(1, C.wine2); c.fillStyle = g; c.fillRect(-100, 40 - h, 200, h);
  for (let i = 0; i < 18; i++) { const sp = 120 + rnd(i) * 160, y = 30 - ((t * sp + rnd(i * 3) * 400) % Math.max(1, h)), x = (rnd(i * 7) - .5) * 120; if (h > 20) bubble(x, y, 4 + rnd(i) * 6, .85); } c.restore();
  fl(); c.strokeStyle = 'rgba(223,243,255,.85)'; c.lineWidth = 8; c.stroke(); c.restore();
  hourglass(800, 980, .8, t, pop(t, a + .3, .5), seg(t, a + .3, CE.pay + 1));
  chip(TX.pay, 540, 450, pop(t, a + d - 1.5), { bg: C.gold, col: C.ink, size: 58 });
}

const CS = { hook: cHook, hand: cHand, juice: cJuice, bottle: cBottle, wait: cWait, cellar: cCellar, riddle: sRiddle, disg: sDisg, pros: cPros, pay: cPay, ask: sAsk, end: sEnd };
window.draw = function (t) {
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); NOW = t;
  let s = CO[0]; for (const n of CO) if (t >= S[n]) s = n;
  if (s !== 'ask' && s !== 'end' && s !== 'cellar') { bgDay(); bgCellar(t, s === 'wait' || s === 'riddle' || s === 'disg' ? .85 : 0); }
  CS[s](t);
  // a short dip to black between scenes, as a cut
  const st = S[s], cut = 1 - seg(t, st, st + .22); if (s !== 'hook' && cut > 0) { c.fillStyle = `rgba(14,4,9,${cut * .85})`; c.fillRect(0, 0, W, H); }
  if (s !== 'end') brand(true, 1);
  captions(t);
  const fin = seg(t, 0, .35); if (fin < 1) { c.fillStyle = `rgba(28,6,16,${1 - fin})`; c.fillRect(0, 0, W, H); }
};
