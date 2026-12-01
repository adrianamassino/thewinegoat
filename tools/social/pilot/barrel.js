/* Reel "how does wine breathe inside a barrel?". Loaded after champagne.js (shared kit: canvas, colours, labels, captions,
   stage, ending) and goat.js (the animated goat, our guide). Every frame is drawn from the time alone. */
'use strict';
const BO = ['hook', 'build', 'swell', 'oxy', 'angel', 'toast', 'size', 'ask', 'end'];
const BE = {}; BO.forEach((s, i) => { BE[s] = i + 1 < BO.length ? S[BO[i + 1]] : TL.dur; });
const LT = (scene, n) => TL.lines.filter((l) => l.scene === scene)[n].t;       // start of the n-th spoken line of a scene
const WOOD = ['#c8935a', '#a8703a', '#7d4f26'];

/* ---------- the barrel, lying on its side (local coords: centre 0,0; 700 x 400 at the ends, 536 high at the belly) ---------- */
const yTop = (x) => -200 - 68 * (1 - (x / 350) * (x / 350));
function barrelShape() { c.beginPath(); c.moveTo(-350, -200); c.quadraticCurveTo(0, -336, 350, -200); c.lineTo(350, 200); c.quadraticCurveTo(0, 336, -350, 200); c.closePath(); }
function staveBand(i) {            // the i-th of 8 staves as a closed band
  const y0 = -200 + i * 50, y1 = y0 + 50, k = (y) => y * 1.68; c.beginPath(); c.moveTo(-350, y0); c.quadraticCurveTo(0, k(y0), 350, y0); c.lineTo(350, y1); c.quadraticCurveTo(0, k(y1), -350, y1); c.closePath(); }
function hoop(x, a = 1) { if (a <= 0) return; const t = yTop(x); c.save(); c.globalAlpha = a; const g = c.createLinearGradient(x - 18, 0, x + 18, 0); g.addColorStop(0, '#2c2e33'); g.addColorStop(.45, '#8b9099'); g.addColorStop(1, '#3a3d44');
  c.fillStyle = g; rr(x - 18, t - 4, 36, -2 * t + 8, 6); c.fill(); c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = 3; c.stroke();
  c.fillStyle = '#1e2024'; for (const y of [t + 26, 0, -t - 26]) { c.beginPath(); c.arc(x, y, 5, 0, 7); c.fill(); } c.restore(); }
/* o: {x, y, s, rot, asm 0..1 (staves fly in), hoops 0..1 (hoops slide on), cut 0..1 (front opened), level 0..1, inside(fn), toast 0..1, glow} */
function barrel(o) {
  c.save(); c.translate(o.x, o.y); c.rotate(o.rot || 0); c.scale(o.s || 1, o.s || 1);
  if (o.glow !== 0) { const hg = c.createRadialGradient(0, 0, 80, 0, 0, 640); hg.addColorStop(0, 'rgba(255,214,120,.22)'); hg.addColorStop(1, 'rgba(255,214,120,0)'); c.fillStyle = hg; c.fillRect(-680, -680, 1360, 1360); }
  if (!o.noShadow) { c.save(); c.globalAlpha = .3; c.fillStyle = '#000'; c.beginPath(); c.ellipse(0, 300, 330, 26, 0, 0, 7); c.fill(); c.restore();
    c.fillStyle = '#5a3a1e'; for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(sd * 250, 300); c.lineTo(sd * 170, 300); c.lineTo(sd * 200, 240); c.closePath(); c.fill(); } }
  const asm = o.asm == null ? 1 : o.asm;
  for (let i = 0; i < 8; i++) { const k = out(cl(asm * 1.8 - i * .1)), dir = i < 4 ? -1 : 1; if (k <= 0) continue;
    c.save(); c.translate((1 - k) * (i % 2 ? 260 : -260), dir * (1 - k) * 760); c.rotate((1 - k) * (i % 2 ? .5 : -.5)); c.globalAlpha = Math.min(1, k * 3);
    staveBand(i); const g = c.createLinearGradient(0, -270, 0, 270); g.addColorStop(0, WOOD[0]); g.addColorStop(.55, WOOD[1]); g.addColorStop(1, WOOD[2]); c.fillStyle = g; c.fill();
    c.strokeStyle = 'rgba(60,34,14,.6)'; c.lineWidth = 4; c.stroke();
    c.save(); c.clip(); c.strokeStyle = 'rgba(70,40,16,.22)'; c.lineWidth = 3; for (let n = 0; n < 5; n++) { const gx = -330 + rnd(i * 9 + n) * 660, gy = (-200 + i * 50 + 25) * (1 + .5 * (1 - (gx / 350) * (gx / 350)));
      c.beginPath(); c.moveTo(gx - 46, gy); c.quadraticCurveTo(gx, gy + (rnd(n + i) - .5) * 14, gx + 46, gy); c.stroke(); } c.restore();
    c.restore(); }
  // the front opened: we look inside
  const cut = o.cut || 0; if (cut > 0) { c.save(); c.globalAlpha = cut; barrelShape(); c.clip();
    c.beginPath(); c.moveTo(-268, -176); c.quadraticCurveTo(0, -290, 268, -176); c.lineTo(268, 176); c.quadraticCurveTo(0, 290, -268, 176); c.closePath();
    c.fillStyle = WOOD[0]; c.fill(); c.strokeStyle = 'rgba(60,34,14,.7)'; c.lineWidth = 4; c.stroke();               // thickness of the staves
    c.beginPath(); c.moveTo(-268, -152); c.quadraticCurveTo(0, -262, 268, -152); c.lineTo(268, 152); c.quadraticCurveTo(0, 262, -268, 152); c.closePath();
    if (o.toast) { c.save(); c.strokeStyle = `rgba(58,26,8,${.9 * o.toast})`; c.lineWidth = 16; c.stroke(); c.restore(); }
    c.fillStyle = '#240b12'; c.fill(); c.clip();
    const lv = o.level == null ? .9 : o.level, top = lerp(250, -232, lv);
    const g = c.createLinearGradient(0, top, 0, 260); g.addColorStop(0, '#a01a44'); g.addColorStop(1, '#5c0d26'); c.fillStyle = g; c.fillRect(-300, top, 600, 520);
    c.fillStyle = 'rgba(255,200,210,.35)'; c.fillRect(-300, top, 600, 6);
    if (o.inside) o.inside(top);
    c.restore(); }
  const hk = o.hoops == null ? 1 : o.hoops;
  [-318, -196, 196, 318].forEach((x, i) => { const k = out(cl(hk * 1.6 - i * .15)); if (k > 0) { c.save(); c.translate((x < 0 ? -1 : 1) * (1 - k) * 700, 0); hoop(x, Math.min(1, k * 3)); c.restore(); } });
  if (asm >= 1 && hk >= 1) { c.fillStyle = '#5a3a1e'; rr(-26, yTop(0) - 16, 52, 26, 8); c.fill(); c.strokeStyle = '#2f1c0c'; c.lineWidth = 4; c.stroke(); }
  c.restore();
}

/* ---------- small characters ---------- */
function o2(x, y, r, a = 1) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate(x * .01);
  for (const dx of [-r * .62, r * .62]) { c.beginPath(); c.arc(dx, 0, r, 0, 7); c.fillStyle = '#bfe3ff'; c.fill(); c.strokeStyle = '#4f8fbd'; c.lineWidth = r * .16; c.stroke(); }
  txt('O₂', 0, 1, r * .85, { w: 800, col: '#1f4f72' }); c.restore(); }
function tannin(x, y, r, soft, t, i) {            // spiky and grumpy, then round and happy
  c.save(); c.translate(x, y); c.rotate(Math.sin(t * 2 + i) * .15); const sp = 1 - soft;
  c.beginPath(); for (let k = 0; k < 20; k++) { const q = k / 20 * 6.2832, rr2 = r * (k % 2 ? 1 : 1 + .55 * sp); c.lineTo(Math.cos(q) * rr2, Math.sin(q) * rr2); } c.closePath();
  c.fillStyle = soft > .5 ? '#d98bb0' : '#8e5ba6'; c.fill(); c.strokeStyle = '#3d1f4d'; c.lineWidth = r * .12; c.lineJoin = 'round'; c.stroke();
  c.fillStyle = '#2a1233'; for (const sd of [-1, 1]) { c.beginPath(); c.arc(sd * r * .32, -r * .12, r * .1, 0, 7); c.fill(); }
  c.strokeStyle = '#2a1233'; c.lineWidth = r * .1; c.lineCap = 'round';
  if (soft < .5) { for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(sd * r * .5, -r * .42); c.lineTo(sd * r * .16, -r * .28); c.stroke(); } c.beginPath(); c.arc(0, r * .46, r * .26, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); }
  else { c.beginPath(); c.arc(0, r * .12, r * .3, .2, 2.94); c.stroke(); }
  c.restore(); }
function angelDrop(x, y, s, t, a = 1) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(s, s); const fl = Math.sin(t * 14) * .35;
  c.fillStyle = 'rgba(255,255,255,.9)'; for (const sd of [-1, 1]) { c.save(); c.scale(sd, 1); c.rotate(-.3 + fl); c.beginPath(); c.ellipse(34, -6, 26, 12, 0, 0, 7); c.fill(); c.restore(); }
  c.beginPath(); c.moveTo(0, -30); c.bezierCurveTo(26, 0, 22, 26, 0, 28); c.bezierCurveTo(-22, 26, -26, 0, 0, -30); c.fillStyle = '#b3204f'; c.fill(); c.strokeStyle = '#5c0d26'; c.lineWidth = 4; c.stroke();
  c.strokeStyle = C.goldS; c.lineWidth = 5; c.beginPath(); c.ellipse(0, -44, 18, 6, 0, 0, 7); c.stroke();
  c.fillStyle = '#2a0b14'; for (const sd of [-1, 1]) { c.beginPath(); c.arc(sd * 8, 4, 3, 0, 7); c.fill(); } c.restore(); }
function flame(x, y, s, t, i) { c.save(); c.translate(x, y); c.scale(s * (1 + Math.sin(t * 13 + i) * .12), s * (1 + Math.sin(t * 17 + i * 2) * .18));
  for (const [col, k] of [['#e4572e', 1], ['#f6a43a', .68], ['#ffe08a', .36]]) { c.beginPath(); c.moveTo(0, -120 * k); c.bezierCurveTo(60 * k, -50 * k, 46 * k, 0, 0, 0); c.bezierCurveTo(-46 * k, 0, -60 * k, -50 * k, 0, -120 * k); c.fillStyle = col; c.fill(); }
  c.restore(); }
function question(t) {             // the title question, a word at a time with the voice, then the short answer
  const l1 = TL.lines[0], l2 = TL.lines[1].t, qa = 1 - seg(t, l2 - .28, l2 - .04);
  if (qa > 0) { c.save(); c.globalAlpha = qa; c.shadowColor = 'rgba(10,2,6,.8)'; c.shadowBlur = 30;
    [[TX.q1, 360, C.cream], [TX.q2, 480, '#f3d488']].forEach(([line, y, col], n) => { const ws = line.split(' '); let size = 112; c.font = `800 ${size}px Fraunces`; let tw = c.measureText(line).width; if (tw > 980) { size *= 980 / tw; c.font = `800 ${size}px Fraunces`; tw = c.measureText(line).width; }
      const all = (TX.q1 + ' ' + TX.q2).split(' ').length, off = n ? TX.q1.split(' ').length : 0; let x = 540 - tw / 2; const spw = c.measureText(' ').width;
      ws.forEach((w, i) => { const k = pop(t, l1.t + (off + i) / all * l1.d * .82, .3), ww = c.measureText(w).width; if (k > 0) { c.save(); c.translate(x + ww / 2, y + (1 - Math.min(k, 1)) * 30); c.scale(Math.min(k, 1.04), Math.min(k, 1.04)); txt(w, 0, 0, size, { serif: true, w: 800, col }); c.restore(); c.font = `800 ${size}px Fraunces`; } x += ww + spw; }); });
    c.restore(); }
  const nk = pop(t, l2 + .02, .35) * (1 - seg(t, BE.hook - .4, BE.hook - .1)); if (nk > 0) { c.save(); c.translate(540, 420); c.scale(nk, nk); c.shadowColor = 'rgba(10,2,6,.8)'; c.shadowBlur = 30; fitTxt(TX.nobody, 0, 0, 104, 960, { serif: true, w: 800, col: '#f3d488' }); c.restore(); }
}
const GOAT = { y: 1420, s: .62 };

/* ---------- scenes ---------- */
function bHook(t) {
  const u = t - S.hook, l2 = L[1], dropIn = out(seg(u, -.1, .7)), bounce = u > .7 ? Math.abs(Math.sin((u - .7) * 9)) * 26 * (1 - seg(u, .7, 1.5)) : 0;
  barrel({ x: 540, y: lerp(-400, 1010, dropIn) - bounce, s: .86, rot: (1 - dropIn) * -.5 });
  question(t);
  const gin = io(seg(u, .5, 1.9)); drawGoat(c, t, { ...GOAT, x: lerp(1300, 880, gin), walk: 1 - seg(u, 1.6, 1.9), flip: true, look: -.8, point: 0, talk: t > l2 ? 1 - seg(t, BE.hook - .5, BE.hook - .2) : 0, wave: seg(t, l2, l2 + .3) - seg(t, BE.hook - .5, BE.hook - .2) });
}
function bBuild(t) {
  const a = S.build, b = LT('build', 1), asm = seg(t, a + .1, a + 2.0), hk = seg(t, a + 1.9, a + 3.2);
  const clank = t > a + 2.2 && t < a + 3.3 ? Math.sin(t * 60) * 3 * (1 - seg(t, a + 2.2, a + 3.3)) : 0;
  barrel({ x: 540 + clank, y: 900, s: .9, asm, hoops: hk, noShadow: asm < 1 });
  chip(TX.staves, 270, 480, pop(t, a + 1.2), {}); pointer(330, 520, 430, 700, seg(t, a + 1.4, a + 1.7));
  chip(TX.hoops, 820, 480, pop(t, a + 2.6), {}); pointer(800, 520, 716, 660, seg(t, a + 2.8, a + 3.1));
  chip(TX.noglue, 680, 1250, pop(t, b + .2), { bg: C.gold, col: C.ink, size: 50 });
  drawGoat(c, t, { ...GOAT, x: 150, s: .5, y: 1440, look: .8, talk: 0, cheer: seg(t, b + .2, b + .6) - seg(t, BE.build - .4, BE.build - .1), happy: seg(t, b + .3, b + .6) - seg(t, BE.build - .4, BE.build - .1) });
}
function bSwell(t) {
  const a = S.swell, k = io(seg(t, a + 1.0, a + 2.6)), gap = lerp(46, 0, k);
  // two staves seen from very close, with the gap between them
  c.save(); c.translate(540, 860);
  for (const sd of [-1, 1]) { const y = sd * (gap / 2) + (sd < 0 ? -250 : 0), h = 250; const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, sd < 0 ? WOOD[0] : WOOD[1]); g.addColorStop(1, sd < 0 ? WOOD[1] : WOOD[2]);
    rr(-430, y, 860, h, 18); c.fillStyle = g; c.fill(); c.strokeStyle = 'rgba(60,34,14,.7)'; c.lineWidth = 6; c.stroke();
    c.strokeStyle = 'rgba(70,40,16,.25)'; c.lineWidth = 4; for (let n = 0; n < 9; n++) { const gx = -400 + rnd(n + sd * 7 + 9) * 800, gy = y + 40 + rnd(n * 3 + sd) * 170; c.beginPath(); c.moveTo(gx - 70, gy); c.quadraticCurveTo(gx, gy + (rnd(n) - .5) * 26, gx + 70, gy); c.stroke(); }
    // the wet wood darkens as it soaks
    c.fillStyle = `rgba(92,13,38,${.28 * k})`; rr(-430, y, 860, h, 18); c.fill(); }
  // wine drops try the gap: the first ones slip through, then the door is shut
  for (let i = 0; i < 9; i++) { const born = a + .2 + i * .42, u = t - born; if (u < 0 || u > 1.6) continue; const x = -320 + rnd(i * 5) * 640, open = seg(born, a + 2.3, a + 1.3);
    const yy = u < .5 ? lerp(-330, -gap / 2 - 22, (u / .5) * (u / .5)) : (open > .5 ? lerp(-gap / 2 - 22, 330, cl((u - .5) / .6)) : -gap / 2 - 22 - Math.abs(Math.sin((u - .5) * 9)) * 30 * (1 - cl((u - .5) / 1.1)));
    c.save(); c.translate(x, yy); c.beginPath(); c.moveTo(0, -30); c.bezierCurveTo(24, 0, 20, 24, 0, 26); c.bezierCurveTo(-20, 24, -24, 0, 0, -30); c.fillStyle = '#b3204f'; c.globalAlpha = 1 - seg(u, 1.3, 1.6); c.fill(); c.strokeStyle = '#5c0d26'; c.lineWidth = 4; c.stroke(); c.restore(); }
  c.restore();
  // swelling arrows
  if (k > 0 && k < 1) for (const sd of [-1, 1]) for (const x of [300, 780]) { c.save(); c.translate(x, 860 + sd * 150); c.strokeStyle = C.goldS; c.fillStyle = C.goldS; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, sd * 40); c.lineTo(0, -sd * 30); c.stroke();
    c.beginPath(); c.moveTo(-18, -sd * 22); c.lineTo(0, -sd * 52); c.lineTo(18, -sd * 22); c.closePath(); c.fill(); c.restore(); }
  chip(TX.swell, 540, 440, pop(t, a + 1.1), { size: 50 });
  chip(TX.sealed, 540, 1270, pop(t, a + 2.8), { bg: C.gold, col: C.ink, size: 50 });
  drawGoat(c, t, { ...GOAT, x: 900, s: .5, y: 1440, flip: true, look: -.6, tilt: .08, cheer: seg(t, a + 2.9, a + 3.3) - seg(t, BE.swell - .4, BE.swell - .1), jump: (() => { const q = seg(t, a + 3.0, a + 3.5); return q > 0 && q < 1 ? Math.sin(q * Math.PI) * 70 : 0; })() });
}
const TAN = [[-150, 60], [-40, 130], [80, 40], [170, 120], [-190, 150], [20, -10]];
function bOxy(t) {
  const a = S.oxy, b = LT('oxy', 1), open = io(seg(t, a, a + .7)), soft = seg(t, b + .2, b + 2.2);
  barrel({ x: 540, y: 900, s: .96, cut: open, level: .86, inside: () => {
    TAN.forEach((q, i) => { const sf = cl(soft * 1.8 - i * .14); tannin(q[0] + Math.sin(t * 1.3 + i) * 10, q[1] + Math.cos(t * 1.1 + i) * 8, 36, sf, t, i); });
    for (let i = 0; i < 6; i++) { const born = a + 1.6 + i * .55, u = t - born; if (u < 0) continue; const tx = TAN[i][0], ty = TAN[i][1], k = io(cl(u / 2.2)); o2(lerp((i % 2 ? 1 : -1) * 250, tx, k), lerp(-170, ty - 20, k), 15, (1 - seg(k, .85, 1)) * Math.min(1, u * 3)); }
  } });
  // oxygen drifting outside; a little of it seeps through the wood, slowly
  for (let i = 0; i < 12; i++) { const ph = rnd(i) * 6, sd = i % 2 ? 1 : -1, x = 540 + sd * (385 + rnd(i * 3) * 90) + Math.sin(t * .8 + ph) * 22, y = 520 + rnd(i * 7) * 760 + Math.cos(t * .7 + ph) * 30; o2(x, y, 20, .9 * open); }
  for (let i = 0; i < 6; i++) { const born = a + .9 + i * .55, u = t - born; if (u < 0 || u > .75) continue; const sd = i % 2 ? 1 : -1; o2(540 + sd * lerp(410, 255, u / .75), 730 + Math.sin(i) * 60, 16, 1); }
  chip(TX.o2, 180, 470, pop(t, a + .8), { size: 46 }); pointer(190, 510, 150, 640, seg(t, a + 1.0, a + 1.3));
  chip(TX.tannin, 860, 470, pop(t, b + .1) * (1 - seg(t, b + 1.6, b + 1.9)), { size: 46 });
  chip(TX.soft, 860, 470, pop(t, b + 1.9), { bg: C.gold, col: C.ink, size: 46 });
  drawGoat(c, t, { ...GOAT, x: 170, s: .46, y: 1450, look: .7, talk: 0, happy: seg(t, b + 2.0, b + 2.3) });
}
function bAngel(t) {
  const a = S.angel, b = LT('angel', 1), lv = lerp(.86, .7, io(seg(t, a + .4, b))) + .16 * io(seg(t, b + .5, b + 1.9));
  barrel({ x: 540, y: 980, s: .9, cut: 1, level: lv, inside: () => { TAN.forEach((q, i) => tannin(q[0] + Math.sin(t * 1.3 + i) * 10, q[1] + 30 + Math.cos(t * 1.1 + i) * 8, 34, 1, t, i)); } });
  for (let i = 0; i < 7; i++) { const born = a + .4 + i * .5, u = t - born; if (u < 0 || t > b + .6 + i * .1) continue; angelDrop(540 + (rnd(i * 3) - .5) * 420 + Math.sin(u * 2 + i) * 30, 660 - u * 170, .9 + rnd(i) * .5, t, Math.min(1, u * 3) * (1 - seg(660 - u * 170, 330, 250))); }
  // topping up through the bung hole
  const jk = io(seg(t, b + .2, b + .8)) - io(seg(t, b + 2.0, b + 2.5)); if (jk > 0) { c.save(); c.translate(lerp(1250, 700, jk), 520); c.rotate(-.75 * jk);
    c.fillStyle = '#d7dbe2'; c.strokeStyle = '#6d7480'; c.lineWidth = 6; rr(-70, -90, 140, 190, 22); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-70, -70); c.lineTo(-120, -96); c.lineTo(-70, -30); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.arc(92, 0, 44, -1.2, 1.2); c.lineWidth = 16; c.stroke(); c.restore();
    if (t > b + .7 && t < b + 2.0) { c.strokeStyle = '#b3204f'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(592, 470); c.quadraticCurveTo(548, 560, 540, 980 + yTop(0) * .9 - 6); c.stroke(); } }
  chip(TX.angels, 540, 330, pop(t, a + 1.0) * (1 - seg(t, b, b + .3)), { bg: C.gold, col: C.ink, size: 52 });
  chip(TX.topup, 290, 560, pop(t, b + .6), { size: 48 });
  drawGoat(c, t, { ...GOAT, x: 880, s: .46, y: 1450, flip: true, look: -.3, tilt: -.14 * (1 - seg(t, b, b + .4)), wave: seg(t, a + 1.2, a + 1.6) - seg(t, b - .2, b + .2) });
}
function bToast(t) {
  const a = S.toast, b = LT('toast', 1), to = seg(t, a + .6, b + .3);
  // the barrel stands open over a brazier; the fire toasts the inside
  c.save(); c.translate(540, 940);
  const hg = c.createRadialGradient(0, 60, 40, 0, 60, 620); hg.addColorStop(0, `rgba(255,170,60,${.34 + .08 * Math.sin(t * 9)})`); hg.addColorStop(1, 'rgba(255,170,60,0)'); c.fillStyle = hg; c.fillRect(-640, -620, 1280, 1280);
  for (let i = -3; i <= 3; i++) flame(i * 52, 240 - Math.abs(i) * 10, 2.3 - Math.abs(i) * .3, t, i);
  // staves standing in a ring (front view): upright planks, bulging, held by two hoops
  for (let i = 0; i < 9; i++) { const x = -240 + i * 60, bend = Math.abs(i - 4) / 4; c.save(); c.translate(x, 0);
    c.beginPath(); c.moveTo(-27, -300 + bend * 24); c.quadraticCurveTo(-27 + (i - 4) * 7, 0, -27, 300 - bend * 24); c.lineTo(27, 300 - bend * 24); c.quadraticCurveTo(27 + (i - 4) * 7, 0, 27, -300 + bend * 24); c.closePath();
    const g = c.createLinearGradient(0, -300, 0, 300); g.addColorStop(0, WOOD[0]); g.addColorStop(1, WOOD[1]); c.fillStyle = g; c.fill(); c.fillStyle = `rgba(58,26,8,${.62 * to * (1 - bend * .4)})`; c.fill(); c.strokeStyle = 'rgba(60,34,14,.7)'; c.lineWidth = 4; c.stroke(); c.restore(); }
  for (const y of [-210, 210]) { const g = c.createLinearGradient(0, y - 16, 0, y + 16); g.addColorStop(0, '#2c2e33'); g.addColorStop(.5, '#8b9099'); g.addColorStop(1, '#3a3d44'); c.fillStyle = g; rr(-292, y - 16, 584, 32, 8); c.fill(); }
  for (let i = -2; i <= 2; i++) flame(i * 60, 330, .9, t, i + 9);
  c.restore();
  chip(TX.toasting, 540, 400, pop(t, a + .7), { bg: C.gold, col: C.ink, size: 52 });
  // aromas rising: vanilla pod, clove (spice), toast
  [[TX.vanilla, 250, 0], [TX.spice, 540, 1], [TX.toasty, 830, 2]].forEach(([lab, x, n]) => { const k = pop(t, b + .5 + n * .8, .4); if (k <= 0) return; const y = 560 + Math.sin(t * 2 + n) * 10;
    c.save(); c.translate(x, y); c.scale(k, k); c.rotate(Math.sin(t * 1.5 + n) * .08);
    if (n === 0) { c.strokeStyle = '#3a1d0c'; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(-50, 40); c.quadraticCurveTo(0, -10, 50, -46); c.stroke(); c.fillStyle = '#fff3c4'; for (const [fx, fy] of [[40, -70], [64, -40]]) { c.beginPath(); for (let p = 0; p < 5; p++) { const q = p / 5 * 6.2832; c.ellipse(fx + Math.cos(q) * 13, fy + Math.sin(q) * 13, 11, 6, q, 0, 7); } c.fill(); } }
    else if (n === 1) { c.fillStyle = '#6b3a1c'; c.strokeStyle = '#3a1d0c'; c.lineWidth = 5; rr(-9, -10, 18, 66, 8); c.fill(); c.stroke(); c.beginPath(); for (let p = 0; p < 4; p++) { const q = p / 4 * 6.2832 + .78; c.ellipse(Math.cos(q) * 16, -22 + Math.sin(q) * 16, 15, 9, q, 0, 7); } c.fill(); c.stroke(); c.beginPath(); c.arc(0, -22, 10, 0, 7); c.fillStyle = '#8a5230'; c.fill(); }
    else { rr(-46, -44, 92, 92, 20); c.fillStyle = '#d99a4e'; c.fill(); c.strokeStyle = '#7a4a1c'; c.lineWidth = 8; c.stroke(); rr(-28, -26, 56, 56, 12); c.fillStyle = '#b8742f'; c.fill(); }
    c.restore(); chip(lab, x, 680, k, { size: 44 }); });
  drawGoat(c, t, { ...GOAT, x: 170, s: .46, y: 1450, look: .6, happy: seg(t, b + 2.2, b + 2.5), talk: 0, tilt: .08 });
}
function meter(x, y, k, v, label) { if (k <= 0) return; c.save(); c.translate(x, y); c.globalAlpha = Math.min(1, k); rr(-150, -14, 300, 28, 14); c.fillStyle = 'rgba(251,247,241,.16)'; c.fill();
  rr(-150, -14, 300 * v * Math.min(1, k), 28, 14); c.fillStyle = C.goldS; c.fill(); txt(label, 0, -44, 34, { w: 500, col: C.cream }); c.restore(); }
function bSize(t) {
  const a = S.size, b = LT('size', 1), sw = io(seg(t, b - .2, b + .5));
  // first: small barrique against a large cask; then: new against used
  const kA = 1 - sw; if (kA > 0) { c.save(); c.globalAlpha = kA;
    barrel({ x: 230, y: 1050, s: .4 * pop(t, a + .1, .4), glow: 0 }); barrel({ x: 740, y: 930, s: .74 * pop(t, a + .5, .4), glow: 0 });
    chip(TX.barrique, 230, 830, pop(t, a + .4), { size: 38 }); chip(TX.cask, 740, 560, pop(t, a + .8), { size: 40 });
    meter(230, 1320, seg(t, a + 1.6, a + 2.3), .9, TX.contact); meter(740, 1320, seg(t, a + 2.0, a + 2.7), .3, TX.contact); c.restore(); }
  if (sw > 0) { c.save(); c.globalAlpha = sw;
    barrel({ x: 290, y: 960, s: .56, glow: 0 }); c.save(); c.globalAlpha = sw * .78; barrel({ x: 790, y: 960, s: .56, glow: 0 }); c.restore();
    c.fillStyle = 'rgba(40,24,12,.38)'; c.save(); c.translate(790, 960); c.scale(.56, .56); barrelShape(); c.fill(); c.restore();
    chip(TX.new, 290, 660, pop(t, b + .3), { bg: C.gold, col: C.ink, size: 50 }); chip(TX.used, 790, 660, pop(t, b + 1.4), { size: 50 });
    for (const [x, n, s0] of [[290, 16, 0], [790, 4, 40]]) for (let i = 0; i < n; i++) { const sp = 60 + rnd(i + s0) * 90, life = ((t - b) * sp / 300 + rnd(i * 3 + s0)) % 1, px = x + (rnd(i * 7 + s0) - .5) * 300 + Math.sin(t * 2 + i) * 14;
      c.fillStyle = `rgba(243,212,136,${(1 - life) * .9})`; c.beginPath(); c.arc(px, 780 - life * 260, 9 + rnd(i) * 7, 0, 7); c.fill(); }
    chip(TX.aromas, 540, 1190, pop(t, b + .9), { size: 42 }); c.restore(); }
  if (sw > 0) { c.save(); c.globalAlpha = sw; drawGoat(c, t, { ...GOAT, x: 540, s: .34, y: 1470, look: Math.sin(t * 1.6), tilt: 0 }); c.restore(); }
}

function bAsk(t) {                 // the closing question, asked by the goat itself
  const a = S.ask, cm = TL.lines.filter((l) => l.scene === 'ask')[1]; bgDay();
  for (let i = 0; i < 30; i++) { const sp = 120 + rnd(i) * 220, y = 1700 - ((t * sp + rnd(i * 3) * 1600) % 1600), x = rnd(i * 7) * W + Math.sin(t * 1.4 + i) * 22; bubble(x, y, 5 + rnd(i * 5) * 13, .3); }
  const k = pop(t, a + .05, .4); c.save(); c.translate(540, 560); c.scale(k, k); c.rotate(-.03); c.shadowColor = 'rgba(10,2,6,.8)'; c.shadowBlur = 30;
  fitTxt(TX.ask1, 0, -100, 180, 960, { serif: true, w: 800, col: C.cream }); fitTxt(TX.ask2, 0, 100, 180, 960, { serif: true, w: 800, col: C.goldS }); c.restore();
  const gin = out(seg(t, a + .1, a + .7)), jq = seg(t, a + .7, a + 1.2);
  drawGoat(c, t, { x: 540, y: lerp(2200, 1400, gin), s: .82, talk: 1, look: 0, wave: cm ? seg(t, cm.t, cm.t + .3) : 0, jump: jq > 0 && jq < 1 ? Math.sin(jq * Math.PI) * 60 : 0 });
  if (cm) chip(TX.comment, 540, 1530 + Math.sin(t * 6) * 6, pop(t, cm.t, .35), { bg: C.gold, col: C.ink, size: 58 });
}
/* ---------- frame ---------- */
const BS = { hook: bHook, build: bBuild, swell: bSwell, oxy: bOxy, angel: bAngel, toast: bToast, size: bSize, ask: bAsk, end: sEnd };
window.draw = function (t) {
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); NOW = t;
  let s = BO[0]; for (const n of BO) if (t >= S[n]) s = n;
  const dark = io(seg(t, S.oxy - .2, S.oxy + .8)) - io(seg(t, S.toast - .3, S.toast + .4));
  if (s !== 'ask' && s !== 'end') { bgDay(); bgCellar(t, dark * .9); }
  BS[s](t);
  if (s !== 'end') brand(true, 1);
  captions(t);
  const fin = seg(t, 0, .35); if (fin < 1) { c.fillStyle = `rgba(28,6,16,${1 - fin})`; c.fillRect(0, 0, W, H); }
};
