/* Shared drawings for the reels made after the first twelve. render.js loads this file (after kit.js, before the topic) when the
   topic's file says "uses art.js". A topic may override any of these by declaring a function with the same name.
   Contents: maps (mapP, drawMap, mapAt), small signs (rate, stamp, neq, warn, arrowLine), bottles and bunches (bottleB, grapes),
   the aroma icons (ARO, aromaDisc) and the closing title (payTitle). */
'use strict';
/* ---------- maps (made by mkmap.py) ---------- */
function mapP(M) { const o = {}; for (const [k, b] of Object.entries(M)) o[k] = { ...b, P: Object.fromEntries(Object.entries(b.p).map(([n, d]) => [n, new Path2D(d)])) }; return o; }
function drawMap(M, s, cx, cy, layers) { c.save(); cam(cx, cy, s); for (const [k, fill, stroke, lw, dash] of layers) { const p = M.P[k]; if (!p) continue;
  if (fill) { c.fillStyle = fill; c.fill(p); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw / s; if (dash) c.setLineDash([dash / s, dash * .6 / s]); c.stroke(p); c.setLineDash([]); } } c.restore(); }
function mapAt(M, name, s, cx, cy) { const p = M.pt[name]; return atMap(p[0], p[1], s, cx, cy); }
const camEase = (keys, t) => {   // keys: [[time, cx, cy, s], ...] sorted; eases from one framing to the next over 1.1 s
  let a = keys[0]; for (const k of keys) if (t >= k[0]) a = k; const i = keys.indexOf(a), b = keys[i + 1];
  if (!b || t < b[0]) { const p = keys[i - 1]; if (!p) return a.slice(1); const u = io(seg(t, a[0], a[0] + 1.1)); return [lerp(p[1], a[1], u), lerp(p[2], a[2], u), lerp(p[3], a[3], u)]; }
  return a.slice(1); };
/* ---------- signs ---------- */
function rate(x, y, n, k, lab, col = K.wine) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); for (let i = 0; i < 5; i++) { c.fillStyle = i < n ? col : 'rgba(94,18,48,.15)'; rr(x + i * 46, y - 18, 36, 36, 8); c.fill(); } c.restore(); tag(lab, x - 150, y, k, false, 34); }
function stamp(s, x, y, k, rot = -.14, col = '#b3262e') { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); const z = lerp(1.6, 1, Math.min(1, k)); c.scale(z, z); c.globalAlpha = Math.min(1, k * 1.4);
  c.font = '800 46px "DM Sans"'; const w = c.measureText(s.toUpperCase()).width + 50; c.strokeStyle = col; c.lineWidth = 6; rr(-w / 2, -40, w, 80, 12); c.stroke(); rr(-w / 2 + 9, -31, w - 18, 62, 8); c.lineWidth = 2; c.stroke();
  txt(s.toUpperCase(), 0, 3, 46, { w: 800, col }); c.restore(); }
function neq(x, y, r, k, col = K.wine) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); disc(0, 0, r); c.strokeStyle = col; c.lineWidth = r * .14; c.lineCap = 'round';
  c.beginPath(); c.moveTo(-r * .42, -r * .18); c.lineTo(r * .42, -r * .18); c.moveTo(-r * .42, r * .18); c.lineTo(r * .42, r * .18); c.moveTo(r * .3, -r * .52); c.lineTo(-r * .3, r * .52); c.stroke(); c.restore(); }
function warn(x, y, r, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); c.shadowColor = 'rgba(40,25,5,.35)'; c.shadowBlur = 20; c.shadowOffsetY = 6;
  c.fillStyle = '#f2b51e'; c.beginPath(); c.moveTo(0, -r); c.lineTo(r * 1.1, r * .8); c.lineTo(-r * 1.1, r * .8); c.closePath(); c.lineJoin = 'round'; c.lineWidth = r * .16; c.strokeStyle = '#f2b51e'; c.stroke(); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = K.ink; rr(-r * .09, -r * .45, r * .18, r * .75, r * .09); c.fill(); c.beginPath(); c.arc(0, r * .52, r * .11, 0, 7); c.fill(); c.restore(); }
function arrowLine(x1, y1, x2, y2, k, col = K.gold, w = 8) { if (k <= 0) return; const x = lerp(x1, x2, Math.min(1, k)), y = lerp(y1, y2, Math.min(1, k)), an = Math.atan2(y2 - y1, x2 - x1);
  c.save(); c.strokeStyle = col; c.fillStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x - Math.cos(an) * w * 2, y - Math.sin(an) * w * 2); c.stroke();
  c.translate(x, y); c.rotate(an); c.beginPath(); c.moveTo(0, 0); c.lineTo(-w * 3.2, -w * 2); c.lineTo(-w * 3.2, w * 2); c.closePath(); c.fill(); c.restore(); }
/* ---------- bottles, bunches ---------- */
function bottleB(x, y, s, k, o = {}) {   // a Bordeaux-shaped bottle, centre (x, y); o.glass, o.capsule, o.label (paper colour), o.band (label band colour)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(20,10,5,.45)'; c.shadowBlur = 26; c.shadowOffsetY = 10;
  c.fillStyle = o.glass || '#1f2e22'; c.beginPath(); c.moveTo(-19, -250); c.lineTo(19, -250); c.lineTo(19, -150); c.quadraticCurveTo(21, -108, 62, -90); c.quadraticCurveTo(72, -82, 72, -58); c.lineTo(72, 170);
  c.quadraticCurveTo(72, 192, 50, 192); c.lineTo(-50, 192); c.quadraticCurveTo(-72, 192, -72, 170); c.lineTo(-72, -58); c.quadraticCurveTo(-72, -82, -62, -90); c.quadraticCurveTo(-21, -108, -19, -150); c.closePath(); c.fill();
  c.shadowColor = 'transparent'; c.fillStyle = o.capsule || '#7a1428'; rr(-22, -264, 44, 40, 7); c.fill();
  c.fillStyle = 'rgba(255,255,255,.13)'; rr(-60, -62, 13, 225, 7); c.fill();
  c.fillStyle = o.label || '#f6ecd4'; rr(-64, -6, 128, 124, 8); c.fill(); c.strokeStyle = K.gold; c.lineWidth = 3; rr(-57, 1, 114, 110, 6); c.stroke();
  c.fillStyle = o.band || K.wine; rr(-57, 66, 114, 16, 2); c.fill(); c.fillStyle = 'rgba(51,36,15,.55)'; rr(-38, 22, 76, 9, 4); c.fill(); rr(-26, 40, 52, 7, 3); c.fill(); rr(-30, 92, 60, 6, 3); c.fill();
  c.restore(); }
function grapes(x, y, s, cols, rot = 0, n = 0) {   // a bunch: cols [light, dark]; n changes the berries' order a little
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.strokeStyle = '#6b4a22'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -96); c.quadraticCurveTo(10, -122, 30, -132); c.stroke();
  c.fillStyle = '#5f8f2e'; c.beginPath(); c.moveTo(26, -128); c.quadraticCurveTo(80, -170, 104, -118); c.quadraticCurveTo(70, -96, 26, -128); c.fill();
  const rows = [5, 6, 5, 5, 4, 3, 2, 1]; let yy = -78; rows.forEach((m, r) => { for (let i = 0; i < m; i++) { const xx = (i - (m - 1) / 2) * 30 + (rnd(r * 9 + i + n) - .5) * 5, g = c.createRadialGradient(xx - 6, yy - 6, 2, xx, yy, 17);
    g.addColorStop(0, cols[0]); g.addColorStop(1, cols[1]); c.fillStyle = g; c.beginPath(); c.arc(xx, yy, 16, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.28)'; c.beginPath(); c.arc(xx - 6, yy - 6, 4, 0, 7); c.fill(); } yy += 24; });
  c.restore(); }
const GR = { red: ['#8b5bb0', '#2e0f3c'], cherry: ['#e0505a', '#7a0f22'], black: ['#5a4a7a', '#160a22'], white: ['#e8eeaa', '#9fb046'], gold: ['#f2dc8a', '#c09a3a'], pink: ['#e8a0b8', '#9a4a6a'] };
/* ---------- aroma icons: draw centred on (x, y), about r wide ---------- */
const ARO = {
  cherry(x, y, r) { c.save(); c.translate(x, y); c.strokeStyle = '#5f7f2e'; c.lineWidth = r * .1; c.lineCap = 'round'; c.beginPath(); c.moveTo(-r * .4, 0); c.quadraticCurveTo(-r * .2, -r * .9, r * .2, -r); c.moveTo(r * .4, r * .05); c.quadraticCurveTo(r * .3, -r * .6, r * .2, -r); c.stroke();
    [[-r * .4, r * .3], [r * .4, r * .35]].forEach(([a, b]) => { const g = c.createRadialGradient(a - r * .12, b - r * .12, 2, a, b, r * .4); g.addColorStop(0, '#e2464f'); g.addColorStop(1, '#8e0f1f'); c.fillStyle = g; c.beginPath(); c.arc(a, b, r * .38, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.arc(a - r * .13, b - r * .13, r * .07, 0, 7); c.fill(); }); c.restore(); },
  plum(x, y, r) { c.save(); c.translate(x, y); c.rotate(-.2); const g = c.createRadialGradient(-r * .25, -r * .3, 3, 0, 0, r * .85); g.addColorStop(0, '#9b5bb8'); g.addColorStop(1, '#3d1450'); c.fillStyle = g; c.beginPath(); c.ellipse(0, r * .1, r * .62, r * .72, 0, 0, 7); c.fill();
    c.strokeStyle = 'rgba(30,8,40,.35)'; c.lineWidth = r * .04; c.beginPath(); c.moveTo(r * .05, -r * .58); c.quadraticCurveTo(r * .24, 0, r * .05, r * .78); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.2)'; c.beginPath(); c.ellipse(-r * .25, -r * .18, r * .13, r * .25, -.3, 0, 7); c.fill();
    c.strokeStyle = '#6b4a22'; c.lineWidth = r * .07; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -r * .6); c.lineTo(r * .08, -r * .86); c.stroke(); c.fillStyle = '#5f8f2e'; c.beginPath(); c.ellipse(r * .3, -r * .82, r * .22, r * .09, -.4, 0, 7); c.fill(); c.restore(); },
  herbs(x, y, r) { c.save(); c.translate(x, y); c.lineCap = 'round';
    c.save(); c.translate(-r * .15, 0); c.rotate(-.35); c.strokeStyle = '#6b5a2a'; c.lineWidth = r * .05; c.beginPath(); c.moveTo(0, r * .8); c.lineTo(0, -r * .8); c.stroke(); c.strokeStyle = '#3f6a3a'; c.lineWidth = r * .065;
    for (let i = 0; i < 9; i++) { const yy = r * .62 - i * r * .16; c.beginPath(); c.moveTo(0, yy); c.lineTo(-r * .26, yy - r * .12); c.moveTo(0, yy - r * .06); c.lineTo(r * .26, yy - r * .18); c.stroke(); } c.restore();
    c.save(); c.translate(r * .28, r * .05); c.rotate(.45); c.strokeStyle = '#7a5a3a'; c.lineWidth = r * .035; c.beginPath(); c.moveTo(0, r * .72); c.quadraticCurveTo(r * .1, 0, 0, -r * .68); c.stroke(); c.fillStyle = '#7fa05a';
    for (let i = 0; i < 12; i++) { const yy = r * .58 - i * r * .11, sg = i % 2 ? 1 : -1; c.beginPath(); c.ellipse(sg * r * .09, yy, r * .075, r * .045, sg * .6, 0, 7); c.fill(); } c.restore(); c.restore(); },
  leather(x, y, r) { c.save(); c.translate(x, y); c.rotate(-.12); const g = c.createLinearGradient(-r, -r, r, r); g.addColorStop(0, '#a3622e'); g.addColorStop(1, '#5a2e12'); c.fillStyle = g;
    const sh = (q) => { c.beginPath(); c.moveTo(-r * .75 * q, -r * .45 * q); c.quadraticCurveTo(-r * .2 * q, -r * .66 * q, r * .7 * q, -r * .5 * q); c.quadraticCurveTo(r * .86 * q, 0, r * .66 * q, r * .5 * q); c.quadraticCurveTo(0, r * .7 * q, -r * .7 * q, r * .46 * q); c.quadraticCurveTo(-r * .9 * q, 0, -r * .75 * q, -r * .45 * q); };
    sh(1); c.fill(); c.strokeStyle = '#efcf96'; c.lineWidth = r * .045; c.setLineDash([r * .09, r * .07]); sh(.8); c.stroke(); c.setLineDash([]);
    c.fillStyle = 'rgba(255,255,255,.12)'; c.beginPath(); c.ellipse(-r * .2, -r * .2, r * .3, r * .12, -.2, 0, 7); c.fill(); c.restore(); },
  earth(x, y, r) { c.save(); c.translate(x, y); const g = c.createRadialGradient(-r * .2, -r * .2, 4, 0, 0, r); g.addColorStop(0, '#8a6038'); g.addColorStop(1, '#4a2e16'); c.fillStyle = g;
    c.beginPath(); c.moveTo(-r * .85, r * .5); c.quadraticCurveTo(-r * .62, -r * .32, 0, -r * .42); c.quadraticCurveTo(r * .66, -r * .32, r * .85, r * .5); c.closePath(); c.fill();
    for (let i = 0; i < 18; i++) { c.fillStyle = ['#a8784a', '#3a2412', '#c8a070'][i % 3]; c.beginPath(); c.arc(-r * .55 + rnd(i) * r * 1.1, -r * .12 + rnd(i + 9) * r * .55, r * (.03 + rnd(i + 4) * .045), 0, 7); c.fill(); }
    c.strokeStyle = '#5f8f2e'; c.lineWidth = r * .05; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -r * .4); c.quadraticCurveTo(-r * .05, -r * .6, r * .08, -r * .74); c.stroke();
    c.fillStyle = '#6fa03a'; c.beginPath(); c.ellipse(r * .2, -r * .78, r * .14, r * .065, -.5, 0, 7); c.fill(); c.beginPath(); c.ellipse(-r * .1, -r * .64, r * .12, r * .055, .6, 0, 7); c.fill(); c.restore(); },
  tobacco(x, y, r) { c.save(); c.translate(x, y); c.rotate(-.6); const g = c.createLinearGradient(0, -r, 0, r); g.addColorStop(0, '#c08a40'); g.addColorStop(1, '#7a4a1c'); c.fillStyle = g;
    c.beginPath(); c.moveTo(0, -r * .92); c.bezierCurveTo(r * .58, -r * .5, r * .52, r * .5, 0, r * .92); c.bezierCurveTo(-r * .52, r * .5, -r * .58, -r * .5, 0, -r * .92); c.fill();
    c.strokeStyle = 'rgba(70,40,15,.6)'; c.lineWidth = r * .04; c.beginPath(); c.moveTo(0, -r * .86); c.lineTo(0, r * .86); c.stroke(); c.lineWidth = r * .025;
    for (let i = 0; i < 5; i++) { const yy = -r * .5 + i * r * .27; c.beginPath(); c.moveTo(0, yy); c.quadraticCurveTo(r * .2, yy - r * .08, r * .34, yy - r * .2); c.moveTo(0, yy); c.quadraticCurveTo(-r * .2, yy - r * .08, -r * .34, yy - r * .2); c.stroke(); } c.restore(); },
};
function aromaDisc(fn, x, y, k, label, o = {}) {   // fn: a name in ARO, or a drawing function (x, y, r)
  if (k <= 0) return; const r = o.r || 100, z = Math.min(k, 1.05); c.save(); if (o.alpha != null) c.globalAlpha = o.alpha; c.translate(x, y); c.scale(z, z); disc(0, 0, r);
  (typeof fn === 'string' ? ARO[fn] : fn)(0, 4, r * .66); c.restore(); if (label) tag(label, x, y + (o.above ? -(r + 42) : r + 42), k, false, o.size || 34); }
/* ---------- the closing title over footage (two lines) ---------- */
function payTitle(a, b, t, ta, tb) { const k1 = pop(t, ta, .45), k2 = pop(t, tb, .45);
  if (k1 > 0) { c.save(); c.globalAlpha = Math.min(1, k1); c.translate(540, 470); c.shadowColor = 'rgba(10,4,6,.85)'; c.shadowBlur = 30; fitTxt(a, 0, 0, 100, 920, { serif: true, w: 800, col: K.foam }); c.restore(); }
  if (k2 > 0) { c.save(); c.globalAlpha = Math.min(1, k2); c.translate(540, 600); c.shadowColor = 'rgba(10,4,6,.85)'; c.shadowBlur = 30; fitTxt(b, 0, 0, 100, 920, { serif: true, w: 800, col: '#f3d488' }); c.restore(); } }
