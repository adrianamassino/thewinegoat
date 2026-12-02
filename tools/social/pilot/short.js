/* Short reels (about 25 s): one question, the answer, two facts, "did you know?", the ending. Loaded after champagne.js (shared kit)
   and goat.js. One file for every short topic: TX.kind picks the illustration. Scenes: hook, a, f1, f2, ask, end.
   Every frame is drawn from the time alone. */
'use strict';
const KO = [...new Set(TL.lines.map((l) => l.scene))];     // hook, a, f1..fN, ask, end
const KE = {}; KO.forEach((s, i) => { KE[s] = i + 1 < KO.length ? S[KO[i + 1]] : TL.dur; });
const mix = (a, b, k) => { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), x = p(a), y = p(b); return `rgb(${x.map((v, i) => Math.round(lerp(v, y[i], cl(k)))).join(',')})`; };
const WINE = { red: '#7a1230', rose: '#f08a9b', white: '#f1dd8c', clear: '#f4ecc9', gold: '#f3d77a', brown: '#8a5a2a' };

/* ---------- one colour world per topic, so the covers on a profile grid are not all alike ---------- */
const THEME = { rose: ['#d0557a', '#8a2648', '#2c0a19'], swirl: ['#2f7a5c', '#16432f', '#06170f'], tears: ['#3f55b4', '#1c2767', '#080b24'],
  lying: ['#a8702c', '#5c3912', '#1e1104'], brut: ['#b3922f', '#63500f', '#1d1704'], cold: ['#2f8fb8', '#125370', '#041a26'], method: ['#7a4bb5', '#3d2069', '#120824'] };
function bgDay() { const th = THEME[TX.kind] || ['#8a2146', '#521229', '#1c0610'];
  const g = c.createRadialGradient(540, 760, 60, 540, 900, 1350); g.addColorStop(0, th[0]); g.addColorStop(.42, th[1]); g.addColorStop(1, th[2]); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const lg = c.createLinearGradient(0, 0, 0, 1500); lg.addColorStop(0, 'rgba(255,224,160,.16)'); lg.addColorStop(1, 'rgba(255,224,160,0)'); c.fillStyle = lg; c.beginPath(); c.moveTo(380, 0); c.lineTo(700, 0); c.lineTo(1120, 1500); c.lineTo(-40, 1500); c.closePath(); c.fill();
  const fg = c.createRadialGradient(540, 1410, 10, 540, 1410, 560); fg.addColorStop(0, 'rgba(255,214,140,.20)'); fg.addColorStop(1, 'rgba(255,214,140,0)'); c.save(); c.translate(0, 1410); c.scale(1, .22); c.translate(0, -1410); c.fillStyle = fg; c.fillRect(-100, 800, 1300, 1200); c.restore();
  for (let i = 0; i < 46; i++) { const sp = 12 + rnd(i) * 30, y = H - ((NOW * sp + rnd(i * 3) * H) % H), x = rnd(i * 7) * W + Math.sin(NOW * .6 + i) * 30, a = .10 + .25 * (.5 + .5 * Math.sin(NOW * 1.3 + i * 2));
    c.fillStyle = `rgba(255,226,170,${a})`; c.beginPath(); c.arc(x, y, 2 + rnd(i * 5) * 3.5, 0, 7); c.fill(); } }

/* ---------- wine glass (local coords: bowl centre 0,0; rim at -230, bowl bottom at 150, foot at 440) ---------- */
function bowlPath() { c.beginPath(); c.moveTo(-150, -230); c.bezierCurveTo(-205, -60, -150, 150, 0, 150); c.bezierCurveTo(150, 150, 205, -60, 150, -230); }
/* o: {x, y, s, rot, level 0..1, col, slosh (surface tilt, radians), tears 0..1, bubbles 0..1, foam 0..1, t} */
function glass(o) {
  c.save(); c.translate(o.x, o.y); c.rotate(o.rot || 0); c.scale(o.s || 1, o.s || 1);
  c.save(); c.globalAlpha = .28; c.fillStyle = '#000'; c.beginPath(); c.ellipse(0, 452, 150, 18, 0, 0, 7); c.fill(); c.restore();
  const hg = c.createRadialGradient(0, -20, 40, 0, -20, 520); hg.addColorStop(0, 'rgba(255,214,120,.16)'); hg.addColorStop(1, 'rgba(255,214,120,0)'); c.fillStyle = hg; c.fillRect(-540, -560, 1080, 1080);
  const lv = cl(o.level || 0), ys = lerp(150, -215, lv), tl = Math.tan(o.slosh || 0);
  c.save(); bowlPath(); c.closePath(); c.clip();
  if (lv > 0) { c.fillStyle = o.col; c.beginPath(); c.moveTo(-230, ys - tl * 230); c.lineTo(230, ys + tl * 230); c.lineTo(230, 170); c.lineTo(-230, 170); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.22)'; c.beginPath(); c.ellipse(0, ys, 210, 13, Math.atan(tl), 0, 7); c.fill();
    const sh = c.createLinearGradient(-190, 0, 190, 0); sh.addColorStop(0, 'rgba(0,0,0,.22)'); sh.addColorStop(.3, 'rgba(0,0,0,0)'); sh.addColorStop(.75, 'rgba(255,255,255,.08)'); sh.addColorStop(1, 'rgba(0,0,0,.18)'); c.fillStyle = sh; c.fillRect(-230, ys - 40, 460, 240); }
  if (o.tears > 0) for (let i = 0; i < 6; i++) { const x = -128 + i * 51 + (rnd(i) - .5) * 14, top = -205 + rnd(i * 3) * 30, ph = ((o.t * (.22 + rnd(i * 5) * .1) + rnd(i * 9)) % 1), yd = lerp(top, ys, ph);
      c.globalAlpha = o.tears * .32; c.strokeStyle = o.col; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, top); c.lineTo(x, yd); c.stroke();
      c.globalAlpha = o.tears * .9; c.fillStyle = o.col; c.beginPath(); c.ellipse(x, yd, 9, 13, 0, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.arc(x - 3, yd - 4, 3, 0, 7); c.fill(); c.globalAlpha = 1; }
  if (o.bubbles > 0 && lv > 0) for (let i = 0; i < 26; i++) { const ph = ((o.t * (.35 + rnd(i) * .35) + rnd(i * 3)) % 1), x = (rnd(i * 7) - .5) * 44 + Math.sin(o.t * 3 + i) * 5 + (i % 3 - 1) * 46, y = lerp(140, ys + 6, ph); bubble(x, y, 3.5 + rnd(i * 5) * 4.5, o.bubbles * .95); }
  if (o.foam > 0 && lv > 0) for (let i = 0; i < 34; i++) { const x = (rnd(i * 3) - .5) * 330, y = ys - rnd(i * 5) * 150 * o.foam + Math.sin(o.t * 5 + i) * 4; c.fillStyle = `rgba(255,252,240,${.85 * Math.min(1, o.foam * 2)})`; c.beginPath(); c.arc(x, y, 16 + rnd(i) * 22, 0, 7); c.fill(); }
  c.restore();
  c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = 'rgba(251,247,241,.9)'; c.lineWidth = 7; bowlPath(); c.stroke();
  c.beginPath(); c.moveTo(0, 150); c.lineTo(0, 430); c.stroke(); c.lineWidth = 9; c.beginPath(); c.moveTo(-6, 150); c.quadraticCurveTo(0, 190, 0, 230); c.moveTo(6, 150); c.quadraticCurveTo(0, 190, 0, 230); c.stroke();
  c.lineWidth = 7; c.fillStyle = 'rgba(251,247,241,.14)'; c.beginPath(); c.ellipse(0, 438, 128, 20, 0, 0, 7); c.fill(); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 6; c.beginPath(); c.moveTo(-128, -180); c.bezierCurveTo(-158, -70, -138, 40, -92, 100); c.stroke();
  c.restore();
}
/* ---------- a bunch of grapes ---------- */
function grapes(x, y, s, col, k = 1) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * k, s * k);
  c.strokeStyle = '#5b3b1a'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -150); c.quadraticCurveTo(10, -200, 46, -226); c.stroke();
  c.fillStyle = '#5f9a3a'; c.beginPath(); c.moveTo(6, -160); c.bezierCurveTo(-60, -250, -170, -210, -150, -120); c.bezierCurveTo(-110, -150, -50, -130, 6, -160); c.fill(); c.strokeStyle = '#3f7426'; c.lineWidth = 5; c.beginPath(); c.moveTo(4, -160); c.quadraticCurveTo(-70, -190, -130, -140); c.stroke();
  const rows = [4, 5, 4, 3, 2, 1]; rows.forEach((n, r) => { for (let i = 0; i < n; i++) { const gx = (i - (n - 1) / 2) * 62 + (r % 2) * 4, gy = -110 + r * 54; const g = c.createRadialGradient(gx - 12, gy - 14, 4, gx, gy, 36); g.addColorStop(0, mix(col, '#ffffff', .45)); g.addColorStop(.5, col); g.addColorStop(1, mix(col, '#000000', .45)); c.fillStyle = g; c.beginPath(); c.arc(gx, gy, 34, 0, 7); c.fill(); } });
  c.restore(); }
/* ---------- a thermometer: v 0 (cold) .. 1 (warm) ---------- */
function thermo(x, y, s, v, k = 1) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * k, s * k); const col = mix('#58b7f0', '#f0553a', v), h = lerp(60, 330, v);
  c.shadowColor = 'rgba(0,0,0,.4)'; c.shadowBlur = 24; rr(-30, -380, 60, 420, 30); c.fillStyle = 'rgba(251,247,241,.96)'; c.fill(); c.beginPath(); c.arc(0, 60, 58, 0, 7); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = col; c.beginPath(); c.arc(0, 60, 42, 0, 7); c.fill(); rr(-14, 40 - h, 28, h, 14); c.fill();
  c.strokeStyle = 'rgba(62,15,34,.55)'; c.lineWidth = 4; for (let i = 0; i < 7; i++) { c.beginPath(); c.moveTo(34, -20 - i * 50); c.lineTo(i % 2 ? 50 : 60, -20 - i * 50); c.stroke(); }
  c.restore(); }
/* ---------- a still-wine bottle that can lie down: wine keeps a horizontal surface (local: base centre 0,0, 760 tall) ---------- */
function btlPath() { c.beginPath(); c.moveTo(-105, 0); c.lineTo(-105, -430); c.bezierCurveTo(-105, -520, -38, -520, -38, -600); c.lineTo(-38, -760); c.lineTo(38, -760); c.lineTo(38, -600); c.bezierCurveTo(38, -520, 105, -520, 105, -430); c.lineTo(105, 0); c.quadraticCurveTo(0, 18, -105, 0); c.closePath(); }
/* o: {x, y (pivot = bottle centre), s, rot, fill 0..1 (share of the height filled when upright), col, cork 0..1 (1 healthy, 0 dried), t} */
function stillBottle(o) {
  const s = o.s || 1, rot = o.rot || 0; c.save(); c.translate(o.x, o.y); c.scale(s, s);
  c.save(); c.globalAlpha = .28; c.fillStyle = '#000'; const lying = Math.abs(Math.sin(rot)); c.beginPath(); c.ellipse(0, lerp(392, 118, lying), lerp(120, 380, lying), 18, 0, 0, 7); c.fill(); c.restore();
  c.rotate(rot); c.translate(0, 380);
  c.save(); btlPath(); c.clip(); c.fillStyle = 'rgba(40,70,48,.55)'; c.fillRect(-120, -780, 240, 800);
  // wine: horizontal in the world. Volume is kept roughly constant by moving the surface with the tilt.
  c.translate(0, -380); c.rotate(-rot); const up = lerp(-380 + 760 * (1 - o.fill), -105 + 210 * (1 - .93), lying); c.fillStyle = o.col; c.fillRect(-900, up, 1800, 1800);
  c.fillStyle = 'rgba(255,255,255,.14)'; c.fillRect(-900, up, 1800, 10); c.restore();
  // cork in the neck (shrinks and darkens when it dries)
  const ck = cl(o.cork === undefined ? 1 : o.cork), cw = lerp(52, 74, ck); c.fillStyle = mix('#8d6238', '#d9b27a', ck); rr(-cw / 2, -758, cw, 120, 8); c.fill(); c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 3; c.stroke();
  c.fillStyle = 'rgba(90,55,25,.5)'; for (let i = 0; i < 5; i++) { c.beginPath(); c.arc((rnd(i) - .5) * cw * .7, -740 + rnd(i * 3) * 90, 4, 0, 7); c.fill(); }
  c.strokeStyle = 'rgba(251,247,241,.9)'; c.lineWidth = 7; c.lineJoin = 'round'; btlPath(); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(-78, -60); c.lineTo(-78, -410); c.stroke();
  c.restore();
}
function wisps(x, y, t, a, n = 5, col = 'rgba(243,212,136,') { if (a <= 0) return; c.save(); c.lineCap = 'round'; c.lineWidth = 9;
  for (let i = 0; i < n; i++) { const ph = (t * .28 + i / n) % 1, bx = x + (i - (n - 1) / 2) * 62, yy = y - ph * 330; c.strokeStyle = col + (a * Math.sin(ph * Math.PI) * .9) + ')';
    c.beginPath(); for (let j = 0; j <= 12; j++) { const py = yy - j * 9, px = bx + Math.sin(py * .035 + i * 2 + t * 1.5) * 20; j ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke(); } c.restore(); }
function cross(x, y, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.fillStyle = '#d8433c'; c.beginPath(); c.arc(0, 0, 44, 0, 7); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(-17, -17); c.lineTo(17, 17); c.moveTo(17, -17); c.lineTo(-17, 17); c.stroke(); c.restore(); }
function tick(x, y, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.fillStyle = '#3fa56b'; c.beginPath(); c.arc(0, 0, 44, 0, 7); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 10; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(-19, 2); c.lineTo(-5, 16); c.lineTo(20, -14); c.stroke(); c.restore(); }
const page = (t, a, b, fn) => { const i = io(seg(t, a - .25, a + .25)), o = b === undefined ? 0 : io(seg(t, b - .25, b + .25)); if (i <= 0 || o >= 1) return; c.save(); c.translate((1 - i) * 1200 - o * 1200, 0); fn(); c.restore(); };   // a picture that slides in at a and out at b
function arrow(x1, y1, x2, y2, k, col = '#f3d488') { if (k <= 0) return; const x = lerp(x1, x2, k), y = lerp(y1, y2, k), an = Math.atan2(y2 - y1, x2 - x1); c.save(); c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x, y); c.stroke();
  c.translate(x, y); c.rotate(an); c.beginPath(); c.moveTo(18, 0); c.lineTo(-12, -16); c.lineTo(-12, 16); c.closePath(); c.fill(); c.restore(); }

/* ---------- the illustrations: one evolving picture per topic. T = scene starts {a, f1, f2, ask} ---------- */
const ILL = {
  rose(t, T) {                                   // black grapes, clear juice, colour from the skins: hours = rosé, days = red; then direct pressing, blending, serving
    page(t, -1, T.f3, () => {
      const k1 = seg(t, T.f1 + .2, T.f1 + 1.6), hrs = io(seg(t, T.f2 + .1, T.f2 + 1.3)), dys = io(seg(t, T.f2m, T.f2m + 1.3));
      const col = hrs <= 0 ? WINE.clear : dys <= 0 ? mix(WINE.clear, WINE.rose, hrs) : mix(WINE.rose, WINE.red, dys);
      grapes(300, 830 + Math.sin(t * 2) * 6, .9, '#4a1d5c', pop(t, .15, .5));
      glass({ x: 700, y: 900, s: 1.02, level: lerp(0, .55, io(k1)), col, t });
      if (k1 > 0 && k1 < 1) { c.strokeStyle = WINE.clear; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(380, 900); c.quadraticCurveTo(600, 560, 690, 830); c.stroke(); }
      chip(TX.c1, 700, 560, pop(t, T.f1 + .5) * (1 - seg(t, T.f2 - .2, T.f2)), {});
      chip(TX.c2, 300, 1120, pop(t, T.f1 + 2.2) * (1 - seg(t, T.f2 - .2, T.f2)), { bg: C.gold, col: C.ink, size: 46 });
      chip(TX.c3, 700, 560, pop(t, T.f2 + .3) * (1 - seg(t, T.f2m - .2, T.f2m)), { bg: C.gold, col: C.ink, size: 52 });
      chip(TX.c4, 700, 560, pop(t, T.f2m + .2), { bg: C.gold, col: C.ink, size: 52 });
    });
    if (T.f3) page(t, T.f3, T.f4, () => {                 // direct pressing: squeezed at once, a paler rosé
      const sq = io(seg(t, T.f3 + .5, T.f3 + 1.5)), fill = io(seg(t, T.f3 + .9, T.f3 + 2.2));
      c.save(); c.translate(300, 860); c.scale(1 + sq * .12, 1 - sq * .22); grapes(0, 0, .9, '#4a1d5c'); c.restore();
      c.fillStyle = '#8d6238'; rr(140, lerp(520, 640, sq), 320, 46, 12); c.fill(); rr(140, 1040 - sq * 20, 320, 46, 12); c.fill(); rr(284, lerp(380, 500, sq), 32, 150, 10); c.fill();
      glass({ x: 720, y: 900, s: 1.02, level: .55 * fill, col: '#f7c3c0', t });
      if (fill > 0 && fill < 1) { c.strokeStyle = '#f7c3c0'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(430, 1000); c.quadraticCurveTo(620, 600, 710, 830); c.stroke(); }
      chip(TX.c5, 300, 440, pop(t, T.f3 + .3), {}); chip(TX.c6, 720, 560, pop(t, T.f3 + 2.2), { bg: C.gold, col: C.ink, size: 48 });
    });
    if (T.f4) page(t, T.f4, T.f5, () => {                 // blending white and red: not allowed in the EU, except for rosé Champagne
      const f4 = TL.lines.find((l) => l.scene === 'f4'), m = f4.t + f4.d * (TX.split4 || .55), ex = seg(t, m, m + .4);
      glass({ x: 250, y: 700, s: .6, level: .55, col: WINE.white, t }); glass({ x: 830, y: 700, s: .6, level: .55, col: WINE.red, t: t + 2 });
      c.save(); c.shadowColor = 'rgba(10,2,6,.8)'; c.shadowBlur = 24; txt('+', 540, 700, 150, { serif: true, w: 800, col: C.cream }); c.restore();
      arrow(540, 860, 540, 960, seg(t, T.f4 + .5, T.f4 + .9));
      glass({ x: 540, y: 1160, s: .62, level: .55 * seg(t, T.f4 + .8, T.f4 + 1.4), col: WINE.rose, bubbles: ex, t });
      cross(700, 1090, pop(t, T.f4 + 1.5) * (1 - ex)); tick(700, 1090, pop(t, m + .2));
      chip(TX.c7, 540, 440, pop(t, T.f4 + 1.6) * (1 - ex), {}); chip(TX.c8, 540, 440, pop(t, m + .1), { bg: C.gold, col: C.ink, size: 52 });
    });
    if (T.f5) page(t, T.f5, undefined, () => {            // served chilled
      const cool = io(seg(t, T.f5 + .3, T.f5 + 1.5));
      glass({ x: 660, y: 930, s: 1.06, level: .5, col: WINE.rose, t }); thermo(250, 1010, .95, lerp(.75, .15, cool));
      chip(TX.c9, 250, 520, pop(t, T.f5 + .9), { bg: C.gold, col: C.ink, size: 56 });
    });
  },
  swirl(t, T) {                                  // swirling: more air, more aromas; fill only a third; tulip shape; hold the stem
    page(t, -1, T.f3, () => {
    const sw = seg(t, T.a - .2, T.a + .4), third = seg(t, T.f2 - .1, T.f2 + .3);
    glass({ x: 540 + Math.sin(t * 7.5) * 16 * sw, y: 960, s: 1.12, level: .34, col: WINE.red, slosh: Math.sin(t * 7.5) * .2 * sw, t });
    wisps(540, 640, t, seg(t, T.a + .3, T.a + 1));
    chip(TX.c1, 250, 620, pop(t, T.f1 + .4), {}); arrow(250, 670, 430, 800, seg(t, T.f1 + .6, T.f1 + 1));
    chip(TX.c2, 830, 520, pop(t, T.f1 + 1.6), { bg: C.gold, col: C.ink, size: 48 });
    if (third > 0) { c.save(); c.globalAlpha = third; c.strokeStyle = '#f3d488'; c.lineWidth = 5; c.setLineDash([14, 12]); c.beginPath(); c.moveTo(330, 990); c.lineTo(750, 990); c.stroke(); c.restore(); }
    chip(TX.c3, 860, 990, pop(t, T.f2 + .3), { bg: C.gold, col: C.ink, size: 50 });
    });
    if (T.f3) page(t, T.f3, T.f4, () => {                 // the bowl narrows at the top and holds the aromas
      glass({ x: 540, y: 900, s: 1.08, level: .34, col: WINE.red, t }); wisps(540, 630, t, .9, 3);
      arrow(240, 570, 370, 650, seg(t, T.f3 + .5, T.f3 + .9)); arrow(840, 570, 710, 650, seg(t, T.f3 + .5, T.f3 + .9));
      chip(TX.c4, 540, 440, pop(t, T.f3 + .8), { bg: C.gold, col: C.ink, size: 50 });
    });
    if (T.f4) page(t, T.f4, undefined, () => {            // hold it by the stem: the hand does not warm the wine
      glass({ x: 600, y: 900, s: 1.12, level: .34, col: WINE.red, t });
      const k = seg(t, T.f4 + .5, T.f4 + 1); c.save(); c.globalAlpha = k * (.6 + .4 * Math.sin(t * 5)); c.strokeStyle = '#f3d488'; c.lineWidth = 8; rr(556, 1090, 88, 250, 44); c.stroke(); c.restore();
      thermo(230, 1030, .85, .2, pop(t, T.f4 + 1.2, .4)); chip(TX.c5, 600, 1450 - 40, pop(t, T.f4 + .7), { bg: C.gold, col: C.ink, size: 50 });
    });
  },
  tears(t, T) {                                  // tears: alcohol (and sugar), not quality
    page(t, -1, T.f3, () => {
    const tk = seg(t, .6, 1.6);
    glass({ x: 540, y: 960, s: 1.12, level: .3, col: WINE.red, slosh: Math.sin(t * 1.3) * .03, tears: tk, t });
    chip(TX.c1, 250, 640, pop(t, T.f1 + .4), {}); arrow(250, 690, 420, 800, seg(t, T.f1 + .6, T.f1 + 1));
    chip(TX.c2, 300, 1200, pop(t, T.f2 + .2), { bg: C.gold, col: C.ink, size: 50 });
    chip(TX.c3, 760, 1200, pop(t, T.f2m + .2), { size: 50 }); cross(940, 1130, pop(t, T.f2m + .5));
    });
    if (T.f3) page(t, T.f3, undefined, () => {            // a fortified sweet wine: many slow tears
      glass({ x: 540, y: 960, s: 1.12, level: .3, col: '#5a0d22', slosh: Math.sin(t * 1.3) * .03, tears: 1, t: t * .45 }); glass({ x: 540, y: 960, s: 1.12, level: .3, col: '#5a0d22', tears: .8, t: t * .45 + 7.3 });
      chip(TX.c4, 280, 600, pop(t, T.f3 + .5), { bg: C.gold, col: C.ink, size: 50 }); chip(TX.c5, 800, 1260, pop(t, T.f3 + 1.6), {});
    });
  },
  lying(t, T) {                                  // lying keeps the cork moist; standing, it dries and lets air in
    page(t, -1, T.f3, () => {
    const lay = io(seg(t, T.a - .1, T.a + .9)) - io(seg(t, T.f2 - .1, T.f2 + .8)), dry = seg(t, T.f2 + .9, T.f2 + 2.6);
    stillBottle({ x: 540, y: 940, s: 1.02, rot: lay * Math.PI / 2, fill: .8, col: mix(WINE.red, '#6e3220', seg(t, T.f2m, T.f2m + 1.5) * .8), cork: 1 - dry, t });
    chip(TX.c1, 760, 640, pop(t, T.f1 + .5) * (1 - seg(t, T.f2 - .3, T.f2 - .05)), { bg: C.gold, col: C.ink, size: 50 }); pointer(820, 690, 880, 900, seg(t, T.f1 + .7, T.f1 + 1) * (1 - seg(t, T.f2 - .3, T.f2 - .05)));
    chip(TX.c2, 800, 520, pop(t, T.f2 + 1.1), {}); pointer(740, 560, 572, 600, seg(t, T.f2 + 1.3, T.f2 + 1.6));
    for (let i = 0; i < 3; i++) arrow(360 + i * 14, 400 + i * 50, 500, 560 + i * 8, seg(t, T.f2m - .3 + i * .15, T.f2m + .2 + i * .15) * (i ? .999 : 1), '#9fd3ff');
    chip(TX.c3, 270, 360, pop(t, T.f2m - .3), { size: 46 });
    chip(TX.c4, 540, 1380 - 60, pop(t, T.f2m + .9), { bg: C.gold, col: C.ink, size: 50 });
    });
    if (T.f3) page(t, T.f3, T.f4, () => {                 // the right place: cool, dark, steady
      stillBottle({ x: 600, y: 960, s: .95, rot: Math.PI / 2, fill: .8, col: WINE.red, t }); thermo(180, 900, .8, .18, pop(t, T.f3 + .4, .4));
      const f3 = TL.lines.find((l) => l.scene === 'f3'); [TX.c5, TX.c6, TX.c7].forEach((x, i) => chip(x, 280 + i * 250, 560 + (i % 2) * 90, pop(t, f3.t + f3.d * (.3 + i * .22)), { bg: C.gold, col: C.ink, size: 48 }));
    });
    if (T.f4) page(t, T.f4, undefined, () => {            // screw cap: it can stand
      stillBottle({ x: 540, y: 940, s: 1.02, rot: 0, fill: .8, col: WINE.white, cork: 1, t });
      c.fillStyle = '#b9bcc4'; rr(498, 548, 84, 150, 10); c.fill(); c.strokeStyle = 'rgba(0,0,0,.3)'; c.lineWidth = 3; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(500, 566 + i * 12); c.lineTo(580, 566 + i * 12); c.stroke(); }
      chip(TX.c8, 800, 520, pop(t, T.f4 + .4), {}); tick(760, 760, pop(t, T.f4 + 1.5)); chip(TX.c9, 540, 1400, pop(t, T.f4 + 1.4), { bg: C.gold, col: C.ink, size: 50 });
    });
  },
  brut(t, T) {                                   // Brut is drier than Extra Dry: sugar per litre
    page(t, -1, T.f3, () => {
    const two = io(seg(t, T.a - .1, T.a + .6)), win = seg(t, T.a + .1, T.a + .5);
    const col = (n) => { const x = n ? lerp(1400, 790, two) : 290, n0 = n ? 14 : 6, grow = seg(t, (n ? T.f2 : T.f1) + .3, (n ? T.f2 : T.f1) + 1.8);
      glass({ x, y: 900 - (n ? 0 : 18 * win * Math.abs(Math.sin(t * 3))), s: .74, level: .55, col: WINE.gold, bubbles: 1, t: t + n * 3 });
      c.save(); c.shadowColor = 'rgba(10,2,6,.8)'; c.shadowBlur = 24; fitTxt(n ? 'Extra Dry' : 'Brut', x, 600, 84, 440, { serif: true, w: 800, col: n ? C.cream : '#f3d488' }); c.restore();
      for (let i = 0; i < n0; i++) { const kk = pop(t, (n ? T.f2 : T.f1) + .3 + i * .1, .25); if (kk > 0) sugar(x - 128 + (i % 5) * 64, 1310 - Math.floor(i / 5) * 62, 1.05 * Math.min(kk, 1.1), (rnd(i + n * 9) - .5) * .3); }
      chip(n ? TX.c2 : TX.c1, x, 1420, pop(t, (n ? T.f2 : T.f1) + .9), { bg: C.gold, col: C.ink, size: 46 }); return grow; };
    if (two > 0) col(1); col(0);
    });
    if (T.f3) page(t, T.f3, undefined, () => {            // the whole ladder, from Brut Nature to Doux
      const rows = [['Brut Nature', '0–3', 3], ['Extra Brut', '0–6', 6], ['Brut', '< 12', 12], ['Extra Dry', '12–17', 17], ['Sec', '17–32', 32], ['Demi-Sec', '32–50', 50], ['Doux', '50 +', 62]];
      const hi = T.f4 && t >= T.f4 ? 6 : 0;
      rows.forEach(([n, g, v], i) => { const k = pop(t, T.f3 + .15 + i * .12, .3), y = 470 + i * 122; if (k <= 0) return; const on = i === hi, w = 40 + v * 7.4 * seg(t, T.f3 + .3 + i * .12, T.f3 + 1 + i * .12);
        c.save(); c.globalAlpha = Math.min(1, k); rr(430, y - 36, w, 72, 18); c.fillStyle = on ? '#f3d488' : 'rgba(251,247,241,.3)'; c.fill();
        c.shadowColor = 'rgba(10,2,6,.8)'; c.shadowBlur = 16; txt(n, 400, y, on ? 54 : 46, { al: 'right', serif: true, w: 800, col: on ? '#f3d488' : C.cream }); txt(g, 448 + w, y + 2, 38, { al: 'left', w: 700, col: on ? '#f3d488' : 'rgba(251,247,241,.8)' }); c.restore(); });
      chip(TX.c3, 540, 1390, pop(t, T.f3 + 1.2), { size: 44 });
    });
  },
  cold(t, T) {                                   // cold keeps the CO2 dissolved; warm = foam, then flat
    page(t, -1, T.f3, () => {
    const warm = io(seg(t, T.f2 - .1, T.f2 + 1)), cool = io(seg(t, T.a - .2, T.a + 1)) * (1 - warm), foam = Math.sin(Math.PI * seg(t, T.f2 + .5, T.f2m + .6)), flat = seg(t, T.f2m + .2, T.f2m + 1.4);
    glass({ x: 640, y: 930, s: 1.06, level: .6, col: WINE.gold, bubbles: (1 - flat), foam: foam * .9, t: t * lerp(1, 2.4, warm) });
    thermo(250, 1010, .95, lerp(.78, .1, cool) + warm * .75, pop(t, .5, .5));
    chip(TX.c1, 250, 520, pop(t, T.a + .8), { bg: C.gold, col: C.ink, size: 54 });
    chip(TX.c2, 720, 520, pop(t, T.f1 + .8) * (1 - seg(t, T.f2 - .2, T.f2)), {});
    chip(TX.c3, 720, 520, pop(t, T.f2 + .7) * (1 - seg(t, T.f2m, T.f2m + .2)), {});
    chip(TX.c4, 720, 520, pop(t, T.f2m + .4), { bg: C.gold, col: C.ink, size: 52 });
    });
    if (T.f3) page(t, T.f3, undefined, () => {            // opening: cold bottle, tilted, turn the bottle not the cork
      const tilt = io(seg(t, T.f3 + .3, T.f3 + 1.2)) * .5, turn = T.f4 ? seg(t, T.f4 + .3, T.f4 + .8) : 0;
      c.save(); c.translate(520, 1330); c.rotate(tilt); bottle({ x: 0, y: 0, s: .66, solid: 1, label: 1, cap: 'cork', cage: 1 - turn, foil: 1 }); c.restore();
      thermo(170, 760, .7, .12, pop(t, T.f3 + .2, .4)); chip(TX.c5, 300, 480, pop(t, T.f3 + 1), { bg: C.gold, col: C.ink, size: 48 });
      if (turn > 0) { c.save(); c.translate(640, 1080); c.strokeStyle = '#f3d488'; c.lineWidth = 9; c.lineCap = 'round'; const a0 = t * 2.4; c.beginPath(); c.ellipse(0, 0, 250, 70, tilt, a0, a0 + 4.6); c.stroke(); c.restore(); chip(TX.c6, 540, 1400, pop(t, T.f4 + .5), { bg: C.gold, col: C.ink, size: 50 }); chip('30°', 880, 640, pop(t, T.f4 + 1.4), {}); }
    });
  },
  method(t, T) {                                 // Champagne vs Prosecco: where the second fermentation happens (bottle vs tank), lees ageing, riddling and disgorgement
    const coin = (x, y, k) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.fillStyle = '#b8862b'; c.beginPath(); c.ellipse(0, 10, 62, 22, 0, 0, 7); c.fill(); c.fillStyle = '#f3d488'; c.beginPath(); c.ellipse(0, 0, 62, 22, 0, 0, 7); c.fill(); c.strokeStyle = '#b8862b'; c.lineWidth = 4; c.beginPath(); c.ellipse(0, 0, 44, 14, 0, 0, 7); c.stroke(); c.restore(); };
    const fizz = (x, y0, y1, w, n, a, sd = 0) => { for (let i = 0; i < n; i++) { const ph = (t * (.3 + rnd(i + sd) * .3) + rnd(i * 3 + sd)) % 1; bubble(x + (rnd(i * 7 + sd) - .5) * w + Math.sin(t * 3 + i) * 4, lerp(y0, y1, ph), 3 + rnd(i * 5) * 5, a * Math.sin(ph * Math.PI)); } };
    const lees = (x, y, w, a) => { if (a <= 0) return; c.save(); c.globalAlpha = a; c.fillStyle = '#e9dcb4'; for (let i = 0; i < 22; i++) { c.beginPath(); c.arc(x + (rnd(i * 3) - .5) * w, y + (rnd(i * 7) - .5) * 16, 5 + rnd(i) * 5, 0, 7); c.fill(); } c.restore(); };
    page(t, -1, T.f1, () => {                              // two bottles, two prices
      stillBottle({ x: 300, y: 1010, s: .78, fill: .86, col: WINE.gold, t }); stillBottle({ x: 780, y: 1010, s: .78, fill: .86, col: WINE.gold, t });
      fizz(300, 1290, 960, 120, 10, .8); fizz(780, 1290, 960, 120, 10, .8, 40);
      chip('Champagne', 300, 1400, pop(t, .2, .4), { bg: C.gold, col: C.ink, size: 52 }); chip('Prosecco', 780, 1400, pop(t, .35, .4), { size: 52 });
      for (let i = 0; i < 4; i++) coin(300, 640 - i * 26, pop(t, .5 + i * .12, .3)); coin(780, 640, pop(t, .6, .3));
    });
    page(t, T.f1, T.f2, () => {                            // still wine + sugar + yeast
      const go = seg(t, T.f1 + 1.6, T.f1 + 3.2);
      glass({ x: 540, y: 960, s: 1.1, level: .5, col: WINE.white, bubbles: seg(t, T.f1 + 3, T.f1 + 4), t });
      for (let i = 0; i < 3; i++) { const f = io(seg(go, i * .15, .6 + i * .15)); if (f > 0 && f < 1) sugar(470 + i * 70, lerp(470, 900, f), 1, f * 3 + i); }
      for (let i = 0; i < 14; i++) { const f = seg(go, .2 + rnd(i) * .3, .8 + rnd(i) * .2); if (f > 0 && f < 1) { c.fillStyle = '#e9dcb4'; c.beginPath(); c.arc(430 + rnd(i * 3) * 220, lerp(480, 900, f), 7, 0, 7); c.fill(); } }
      chip(TX.c1, 540, 480, pop(t, T.f1 + .5) * (1 - seg(t, T.f1 + 1.4, T.f1 + 1.6)), {}); chip(TX.c2, 540, 480, pop(t, T.f1 + 1.7), {});
      chip(TX.c3, 540, 1440, pop(t, T.f1 + 3.2), { bg: C.gold, col: C.ink, size: 52 });
    });
    page(t, T.f2, T.f3, () => {                            // Prosecco: one big pressure tank
      c.save(); c.translate(540, 980); c.fillStyle = '#7d8590'; rr(-200, 300, 40, 150, 8); c.fill(); rr(160, 300, 40, 150, 8); c.fill();
      const g = c.createLinearGradient(-230, 0, 230, 0); g.addColorStop(0, '#8e97a3'); g.addColorStop(.35, '#e6ebf0'); g.addColorStop(.7, '#b3bcc7'); g.addColorStop(1, '#727b87'); c.fillStyle = g; c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 30; rr(-230, -400, 460, 740, 170); c.fill(); c.shadowColor = 'transparent';
      c.strokeStyle = 'rgba(60,66,76,.5)'; c.lineWidth = 5; [-180, 130].forEach((y) => { c.beginPath(); c.moveTo(-228, y); c.lineTo(228, y); c.stroke(); });
      c.save(); c.beginPath(); c.arc(0, -20, 120, 0, 7); c.clip(); c.fillStyle = WINE.gold; c.fillRect(-130, -150, 260, 260); c.restore(); c.strokeStyle = '#4c535d'; c.lineWidth = 14; c.beginPath(); c.arc(0, -20, 120, 0, 7); c.stroke();
      c.fillStyle = '#fbf7f1'; c.beginPath(); c.arc(150, -300, 46, 0, 7); c.fill(); c.strokeStyle = '#4c535d'; c.lineWidth = 8; c.stroke(); c.strokeStyle = '#d8433c'; c.lineWidth = 7; c.lineCap = 'round'; const an = lerp(-2.4, -.5, io(seg(t, T.f2 + .4, T.f2 + 2))) + Math.sin(t * 9) * .03; c.beginPath(); c.moveTo(150, -300); c.lineTo(150 + Math.cos(an) * 32, -300 + Math.sin(an) * 32); c.stroke(); c.restore();
      fizz(540, 1060, 860, 190, 22, 1);
      chip(TX.c4, 540, 470, pop(t, T.f2 + .3), { bg: C.gold, col: C.ink, size: 52 }); chip(TX.c5, 240, 1460, pop(t, T.f2m - .2), {}); chip(TX.c6, 800, 1460, pop(t, T.f2m + .9), {});
    });
    page(t, T.f3, T.f4, () => {                            // Champagne: in every single bottle
      [230, 540, 850].forEach((x, i) => { const k = pop(t, T.f3 + .2 + i * .18, .35); if (k <= 0) return; stillBottle({ x, y: 1000 + (1 - Math.min(k, 1)) * 200, s: .66, fill: .86, col: WINE.gold, t }); fizz(x, 1230, 950, 100, 12, Math.min(k, 1), i * 30); });
      chip(TX.c7, 540, 470, pop(t, T.f3 + .5), { bg: C.gold, col: C.ink, size: 50 }); chip(TX.c8, 540, 1460, pop(t, T.f3 + 2), {});
    });
    page(t, T.f4, T.f5, () => {                            // lees ageing: the months go by
      stillBottle({ x: 540, y: 1080, s: .98, rot: Math.PI / 2, fill: .86, col: WINE.gold, t }); lees(600, 1168, 420, seg(t, T.f4 + .3, T.f4 + 1.2));
      const f4 = TL.lines.find((l) => l.scene === 'f4'), n = Math.round(lerp(0, 12, io(seg(t, T.f4 + .5, T.f4 + f4.d * .55)))), k = pop(t, T.f4 + .3, .4);
      c.save(); c.translate(540, 640); c.scale(k, k); c.shadowColor = 'rgba(10,2,6,.8)'; c.shadowBlur = 30; txt(String(n), 0, -60, 240, { serif: true, w: 800, col: '#f3d488' }); fitTxt(TX.c9, 0, 90, 62, 900, { w: 700, col: C.cream }); c.restore();
      wisps(540, 960, t, seg(t, T.f4 + f4.d * .6, T.f4 + f4.d * .6 + .6) * .8, 3); chip(TX.c10, 540, 1450, pop(t, T.f4 + f4.d * .62), { bg: C.gold, col: C.ink, size: 54 });
    });
    page(t, T.f5, undefined, () => {                       // riddling: neck down, the yeast gathers in the neck; then it is removed
      const f5 = TL.lines.find((l) => l.scene === 'f5'), tip = io(seg(t, T.f5 + .2, T.f5 + 1.6)), rot = lerp(Math.PI / 2, Math.PI * .86, tip), out = seg(t, T.f5 + f5.d * .42, T.f5 + f5.d * .42 + .5);
      stillBottle({ x: 540, y: 960 + Math.sin(t * 8) * 5 * tip * (1 - out), s: .98, rot, fill: .86, col: WINE.gold, t });
      const lx = 540 + Math.sin(rot) * 340, ly = 960 - Math.cos(rot) * 340; lees(lerp(600, lx, tip) + out * 260, lerp(1050, ly, tip) + out * 200, lerp(420, 50, tip), (1 - out) * .95);
      chip(TX.c11, 280, 520, pop(t, T.f5 + .5) * (1 - out), {}); chip(TX.c12, 280, 520, pop(t, T.f5 + f5.d * .42), {});
      chip(TX.c13, 540, 1460, pop(t, T.f5 + f5.d * .62), { bg: C.gold, col: C.ink, size: 54 });
    });
  },
};

/* ---------- scenes ---------- */
function kQuestion(t) {                          // the question, one word at a time with the voice; fades as the answer comes
  const l1 = TL.lines[0], l2 = L[1], qa = 1 - seg(t, l2 - .22, l2 - .02); if (qa <= 0) return;
  c.save(); c.globalAlpha = qa; c.shadowColor = 'rgba(10,2,6,.8)'; c.shadowBlur = 30;
  const rows = [TX.q1, TX.q2].filter(Boolean), all = rows.join(' ').split(' ').length; let off = 0;
  rows.forEach((line, n) => { const ws = line.split(' ').map((w) => w.replace(/ /g, ' ')); line = line.replace(/ /g, ' '); let size = 108; c.font = `800 ${size}px Fraunces`; let tw = c.measureText(line).width; if (tw > 980) { size *= 980 / tw; c.font = `800 ${size}px Fraunces`; tw = c.measureText(line).width; }
    let x = 540 - tw / 2; const spw = c.measureText(' ').width, y = 350 + n * 118, col = n === rows.length - 1 ? '#f3d488' : C.cream;
    ws.forEach((w, i) => { const k = Math.min(pop(t, l1.t + (off + i) / all * l1.d * .8, .28), 1.04), ww = c.measureText(w).width; if (k > 0) { c.save(); c.translate(x + ww / 2, y + (1 - Math.min(k, 1)) * 30); c.scale(k, k); txt(w, 0, 0, size, { serif: true, w: 800, col }); c.restore(); c.font = `800 ${size}px Fraunces`; } x += ww + spw; }); off += ws.length; });
  c.restore();
}
function kKey(t) {                               // the answer, big, while its sentence is spoken
  const a = S.a, k = pop(t, a + .02, .35) * (1 - seg(t, S.f1 - .3, S.f1 - .05)); if (k <= 0) return;
  c.save(); c.translate(540, 400); c.scale(k, k); c.rotate(-.02); c.shadowColor = 'rgba(10,2,6,.8)'; c.shadowBlur = 30; fitTxt(TX.key, 0, 0, 140, 940, { serif: true, w: 800, col: '#f3d488' }); c.restore();
}
function kAsk(t) {
  const a = S.ask, cm = TL.lines.find((l, i) => l.scene === 'ask' && i > TL.lines.findIndex((x) => x.scene === 'ask')); bgDay();
  for (let i = 0; i < 30; i++) { const sp = 120 + rnd(i) * 220, y = 1700 - ((t * sp + rnd(i * 3) * 1600) % 1600), x = rnd(i * 7) * W + Math.sin(t * 1.4 + i) * 22; bubble(x, y, 5 + rnd(i * 5) * 13, .3); }
  const k = pop(t, a + .05, .4); c.save(); c.translate(540, 560); c.scale(k, k); c.rotate(-.03); c.shadowColor = 'rgba(10,2,6,.8)'; c.shadowBlur = 30;
  fitTxt(TX.ask1, 0, -100, 180, 960, { serif: true, w: 800, col: C.cream }); fitTxt(TX.ask2, 0, 100, 180, 960, { serif: true, w: 800, col: C.goldS }); c.restore();
  const gin = out(seg(t, a + .1, a + .7)), jq = seg(t, a + .7, a + 1.2);
  drawGoat(c, t, { x: 540, y: lerp(2200, 1400, gin), s: .82, talk: 1, look: 0, wave: cm ? seg(t, cm.t, cm.t + .3) : 0, jump: jq > 0 && jq < 1 ? Math.sin(jq * Math.PI) * 60 : 0 });
  if (cm) chip(TX.comment, 540, 1530 + Math.sin(t * 6) * 6, pop(t, cm.t, .35), { bg: C.gold, col: C.ink, size: 58 });
}
window.draw = function (t) {
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); NOW = t;
  let s = KO[0]; for (const n of KO) if (t >= S[n]) s = n;
  if (s === 'end') sEnd(t); else if (s === 'ask') kAsk(t); else {
    bgDay();
    for (let i = 0; i < 22; i++) { const sp = 60 + rnd(i) * 120, y = 1700 - ((t * sp + rnd(i * 3) * 1500) % 1500), x = rnd(i * 7) * W + Math.sin(t * 1.2 + i) * 20; bubble(x, y, 4 + rnd(i * 5) * 9, .16); }
    const f2 = TL.lines.find((l) => l.scene === 'f2');
    ILL[TX.kind](t, { ...S, f2m: f2.t + f2.d * (TX.split || .5) });
    kQuestion(t); kKey(t);
  }
  if (s !== 'end') { brand(true, 1); if (TX.level) { c.save(); c.font = '700 34px "DM Sans"'; const lw = c.measureText(TX.level).width + 52; rr(1016 - lw, 168, lw, 62, 31); c.fillStyle = 'rgba(28,6,15,.6)'; c.fill(); c.strokeStyle = 'rgba(232,199,122,.8)'; c.lineWidth = 2; c.stroke(); txt(TX.level, 1016 - lw / 2, 201, 34, { w: 700, col: '#f3d488' }); c.restore(); } }
  captions(t);
  const fin = seg(t, 0, .35); if (fin < 1) { c.fillStyle = `rgba(28,6,16,${1 - fin})`; c.fillRect(0, 0, W, H); }
};
