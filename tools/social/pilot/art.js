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
  rose(x, y, r) { c.save(); c.translate(x, y); c.fillStyle = '#4f8a2a'; [-.9, .9].forEach((a) => { c.save(); c.rotate(a); c.beginPath(); c.ellipse(0, r * .6, r * .15, r * .34, 0, 0, 7); c.fill(); c.restore(); });
    [['#9e1036', 1], ['#c01f4a', .82], ['#d83a62', .64], ['#b5194a', .46], ['#e8708e', .28]].forEach(([col, q], i) => { c.fillStyle = col; c.beginPath();
      for (let j = 0; j < 5; j++) { const an = j / 5 * 6.283 + i * .63; c.ellipse(Math.cos(an) * r * .2 * q, Math.sin(an) * r * .2 * q, r * .44 * q, r * .3 * q, an, 0, 7); } c.fill(); });
    c.strokeStyle = 'rgba(90,0,25,.45)'; c.lineWidth = r * .035; c.beginPath(); c.arc(0, 0, r * .1, .3, 5.4); c.stroke(); c.restore(); },
  tar(x, y, r) { c.save(); c.translate(x, y); const g = c.createRadialGradient(-r * .2, -r * .2, 2, 0, 0, r); g.addColorStop(0, '#606060'); g.addColorStop(.4, '#1e1e1e'); g.addColorStop(1, '#050505'); c.fillStyle = g;
    c.beginPath(); c.moveTo(0, -r * .85); c.bezierCurveTo(r * .2, -r * .5, r * .62, -r * .1, r * .56, r * .3); c.bezierCurveTo(r * .5, r * .68, -r * .5, r * .68, -r * .56, r * .3); c.bezierCurveTo(-r * .62, -r * .1, -r * .2, -r * .5, 0, -r * .85); c.fill();
    c.fillStyle = 'rgba(255,255,255,.6)'; c.beginPath(); c.ellipse(-r * .22, r * .05, r * .07, r * .17, .3, 0, 7); c.fill(); c.restore(); },
  blackcurrant(x, y, r) { c.save(); c.translate(x, y); c.strokeStyle = '#5f7f2e'; c.lineWidth = r * .06; c.lineCap = 'round'; c.beginPath(); c.moveTo(-r * .1, -r * .85); c.quadraticCurveTo(r * .05, -r * .2, r * .1, r * .6); c.stroke();
    [[-.3, -.45, .2], [.2, -.3, .21], [-.28, -.02, .22], [.26, .1, .22], [-.1, .32, .23], [.3, .5, .2], [-.36, .58, .19]].forEach(([a, b, q], i) => { const g = c.createRadialGradient((a - q * .3) * r, (b - q * .3) * r, 1, a * r, b * r, q * r);
      g.addColorStop(0, '#5a3a6a'); g.addColorStop(1, '#120616'); c.fillStyle = g; c.beginPath(); c.arc(a * r, b * r, q * r, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.arc((a - q * .35) * r, (b - q * .35) * r, q * r * .25, 0, 7); c.fill(); });
    c.fillStyle = '#5f8f2e'; c.beginPath(); c.ellipse(r * .25, -r * .75, r * .3, r * .14, -.5, 0, 7); c.fill(); c.restore(); },
  blackcherry(x, y, r) { c.save(); c.translate(x, y); c.strokeStyle = '#5f7f2e'; c.lineWidth = r * .1; c.lineCap = 'round'; c.beginPath(); c.moveTo(-r * .4, 0); c.quadraticCurveTo(-r * .2, -r * .9, r * .2, -r); c.moveTo(r * .4, r * .05); c.quadraticCurveTo(r * .3, -r * .6, r * .2, -r); c.stroke();
    [[-r * .4, r * .3], [r * .4, r * .35]].forEach(([a, b]) => { const g = c.createRadialGradient(a - r * .12, b - r * .12, 2, a, b, r * .4); g.addColorStop(0, '#8a2a3a'); g.addColorStop(1, '#2a040c'); c.fillStyle = g; c.beginPath(); c.arc(a, b, r * .38, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.arc(a - r * .13, b - r * .13, r * .07, 0, 7); c.fill(); }); c.restore(); },
  pepper(x, y, r) { c.save(); c.translate(x, y); const g = c.createLinearGradient(-r * .6, 0, r * .6, 0); g.addColorStop(0, '#3f8a2a'); g.addColorStop(.5, '#6cc04a'); g.addColorStop(1, '#2f6a1e'); c.fillStyle = g;
    c.beginPath(); c.moveTo(-r * .55, -r * .35); c.bezierCurveTo(-r * .75, r * .2, -r * .5, r * .8, -r * .2, r * .72); c.quadraticCurveTo(0, r * .62, r * .2, r * .72); c.bezierCurveTo(r * .5, r * .8, r * .75, r * .2, r * .55, -r * .35); c.quadraticCurveTo(0, -r * .58, -r * .55, -r * .35); c.fill();
    c.strokeStyle = 'rgba(30,70,20,.45)'; c.lineWidth = r * .04; c.beginPath(); c.moveTo(-r * .18, -r * .4); c.quadraticCurveTo(-r * .24, r * .2, -r * .18, r * .66); c.moveTo(r * .18, -r * .4); c.quadraticCurveTo(r * .24, r * .2, r * .18, r * .66); c.stroke();
    c.fillStyle = '#3f6a22'; rr(-r * .12, -r * .72, r * .24, r * .34, r * .08); c.fill(); c.fillStyle = 'rgba(255,255,255,.3)'; c.beginPath(); c.ellipse(-r * .32, -r * .05, r * .06, r * .22, .1, 0, 7); c.fill(); c.restore(); },
  cedar(x, y, r) { c.save(); c.translate(x, y); c.rotate(-.35); const g = c.createLinearGradient(0, -r * .4, 0, r * .4); g.addColorStop(0, '#d49a5c'); g.addColorStop(1, '#9a5e2a'); c.fillStyle = g; rr(-r * .85, -r * .3, r * 1.7, r * .6, r * .08); c.fill();
    c.strokeStyle = 'rgba(110,60,20,.55)'; c.lineWidth = r * .03; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(-r * .8, -r * .2 + i * r * .1); c.bezierCurveTo(-r * .3, -r * .28 + i * r * .1, r * .2, -r * .1 + i * r * .1, r * .8, -r * .22 + i * r * .1); c.stroke(); }
    c.strokeStyle = '#c88a4a'; c.lineWidth = r * .07; c.beginPath(); c.arc(r * .35, r * .62, r * .16, 3.6, 7.6); c.stroke(); c.beginPath(); c.arc(-r * .35, r * .66, r * .13, 3.4, 7.2); c.stroke(); c.restore(); },
  vanilla(x, y, r) { c.save(); c.translate(x, y); c.lineCap = 'round'; [[-.2, '#3a2214'], [.15, '#4a2c18']].forEach(([a, col]) => { c.save(); c.rotate(a); c.strokeStyle = col; c.lineWidth = r * .16; c.beginPath(); c.moveTo(-r * .1, -r * .85); c.quadraticCurveTo(r * .12, 0, -r * .02, r * .85); c.stroke(); c.restore(); });
    c.fillStyle = '#f4ead0'; for (let i = 0; i < 5; i++) { c.save(); c.translate(r * .45, -r * .45); c.rotate(i / 5 * 6.283); c.beginPath(); c.ellipse(0, -r * .18, r * .1, r * .2, 0, 0, 7); c.fill(); c.restore(); }
    c.fillStyle = '#e8c860'; c.beginPath(); c.arc(r * .45, -r * .45, r * .08, 0, 7); c.fill(); c.restore(); },
  blackberry(x, y, r) { c.save(); c.translate(x, y); c.fillStyle = '#5f8f2e'; c.beginPath(); c.ellipse(r * .1, -r * .72, r * .34, r * .12, -.3, 0, 7); c.fill();
    for (let i = 0; i < 19; i++) { const row = Math.floor(i / 4.75), a = (i % 5 - 2) * r * .19 + (row % 2) * r * .09, b = -r * .45 + row * r * .24, rr2 = r * .15 * (1 - Math.abs(b) / (r * 1.6));
      const g = c.createRadialGradient(a - rr2 * .3, b - rr2 * .3, 1, a, b, rr2); g.addColorStop(0, '#6a3a7a'); g.addColorStop(1, '#14061c'); c.fillStyle = g; c.beginPath(); c.arc(a, b, rr2, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.4)'; c.beginPath(); c.arc(a - rr2 * .35, b - rr2 * .35, rr2 * .22, 0, 7); c.fill(); } c.restore(); },
  violet(x, y, r) { c.save(); c.translate(x, y); c.fillStyle = '#4f8a2a'; c.beginPath(); c.ellipse(-r * .45, r * .55, r * .3, r * .16, .5, 0, 7); c.fill(); c.beginPath(); c.ellipse(r * .45, r * .55, r * .3, r * .16, -.5, 0, 7); c.fill();
    [[0, -1, .36, '#6a3a9a'], [-.95, -.3, .32, '#7a4aaa'], [.95, -.3, .32, '#7a4aaa'], [-.6, .8, .3, '#5a2a8a'], [.6, .8, .3, '#5a2a8a']].forEach(([a, b, q, col]) => { c.fillStyle = col; c.beginPath(); c.ellipse(a * r * .32, b * r * .32, q * r, q * r * .78, Math.atan2(b, a) + 1.57, 0, 7); c.fill(); });
    c.fillStyle = '#f2c83a'; c.beginPath(); c.arc(0, 0, r * .1, 0, 7); c.fill(); c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = r * .02; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(0, r * .1); c.lineTo((i - 1) * r * .12, r * .38); c.stroke(); } c.restore(); },
  peppercorns(x, y, r) { c.save(); c.translate(x, y); [[-.35, .25, .2], [.05, .32, .21], [.42, .2, .2], [-.15, -.05, .21], [.25, -.08, .2], [.05, -.38, .19], [-.42, -.28, .18]].forEach(([a, b, q], i) => {
      const g = c.createRadialGradient((a - q * .3) * r, (b - q * .3) * r, 1, a * r, b * r, q * r); g.addColorStop(0, '#6a5a4a'); g.addColorStop(1, '#1a120c'); c.fillStyle = g; c.beginPath(); c.arc(a * r, b * r, q * r, 0, 7); c.fill();
      c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = r * .02; for (let j = 0; j < 3; j++) { c.beginPath(); c.arc(a * r + (rnd(i * 3 + j) - .5) * q * r, b * r + (rnd(i * 5 + j) - .5) * q * r, q * r * .35, rnd(j) * 3, rnd(j) * 3 + 2); c.stroke(); } }); c.restore(); },
  chocolate(x, y, r) { c.save(); c.translate(x, y); c.rotate(-.2); c.fillStyle = '#4a2a16'; rr(-r * .8, -r * .55, r * 1.6, r * 1.1, r * .1); c.fill(); c.fillStyle = '#6a3e22';
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { rr(-r * .72 + i * r * .37, -r * .47 + j * r * .34, r * .3, r * .27, r * .05); c.fill(); }
    c.fillStyle = '#c8a070'; c.beginPath(); c.moveTo(r * .8, -r * .55); c.lineTo(r * .45, -r * .55); c.lineTo(r * .8, -r * .1); c.closePath(); c.fill(); c.restore(); },
  spice(x, y, r) { c.save(); c.translate(x, y); [[-.25, -.5], [-.05, -.25]].forEach(([dx, rot]) => { c.save(); c.translate(dx * r, -r * .1); c.rotate(rot); c.fillStyle = '#9a5a2a'; rr(-r * .7, -r * .1, r * 1.4, r * .2, r * .1); c.fill(); c.strokeStyle = '#6a3a18'; c.lineWidth = r * .03; c.beginPath(); c.moveTo(-r * .7, 0); c.lineTo(r * .7, 0); c.stroke(); c.restore(); });
    c.save(); c.translate(r * .35, r * .4); c.fillStyle = '#7a3a1a'; c.beginPath(); for (let i = 0; i < 16; i++) { const an = i / 16 * 6.283, rad = i % 2 ? r * .1 : r * .32; c.lineTo(Math.cos(an) * rad, Math.sin(an) * rad); } c.closePath(); c.fill();
    c.fillStyle = '#c8803a'; for (let i = 0; i < 8; i++) { const an = i / 8 * 6.283; c.beginPath(); c.arc(Math.cos(an) * r * .17, Math.sin(an) * r * .17, r * .04, 0, 7); c.fill(); } c.restore(); c.restore(); },
  prune(x, y, r) { c.save(); c.translate(x, y); [[-.28, .1, -.4], [.3, .05, .5]].forEach(([a, b, rot]) => { c.save(); c.translate(a * r, b * r); c.rotate(rot); const g = c.createRadialGradient(-r * .1, -r * .12, 1, 0, 0, r * .42); g.addColorStop(0, '#5a3040'); g.addColorStop(1, '#1a0812'); c.fillStyle = g;
      c.beginPath(); c.ellipse(0, 0, r * .3, r * .4, 0, 0, 7); c.fill(); c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = r * .025; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-r * .2, -r * .25 + i * r * .15); c.quadraticCurveTo(0, -r * .3 + i * r * .15, r * .2, -r * .22 + i * r * .15); c.stroke(); }
      c.fillStyle = 'rgba(255,255,255,.22)'; c.beginPath(); c.ellipse(-r * .1, -r * .15, r * .05, r * .12, .3, 0, 7); c.fill(); c.restore(); }); c.restore(); },
};
function aromaDisc(fn, x, y, k, label, o = {}) {   // fn: a name in ARO, or a drawing function (x, y, r)
  if (k <= 0) return; const r = o.r || 100, z = Math.min(k, 1.05); c.save(); if (o.alpha != null) c.globalAlpha = o.alpha; c.translate(x, y); c.scale(z, z); disc(0, 0, r);
  (typeof fn === 'string' ? ARO[fn] : fn)(0, 4, r * .66); c.restore(); if (label) tag(label, x, y + (o.above ? -(r + 42) : r + 42), k, false, o.size || 34); }
/* ---------- the closing title over footage (two lines) ---------- */
function payTitle(a, b, t, ta, tb) { const k1 = pop(t, ta, .45), k2 = pop(t, tb, .45);
  if (k1 > 0) { c.save(); c.globalAlpha = Math.min(1, k1); c.translate(540, 470); c.shadowColor = 'rgba(10,4,6,.85)'; c.shadowBlur = 30; fitTxt(a, 0, 0, 100, 920, { serif: true, w: 800, col: K.foam }); c.restore(); }
  if (k2 > 0) { c.save(); c.globalAlpha = Math.min(1, k2); c.translate(540, 600); c.shadowColor = 'rgba(10,4,6,.85)'; c.shadowBlur = 30; fitTxt(b, 0, 0, 100, 920, { serif: true, w: 800, col: '#f3d488' }); c.restore(); } }
/* ---------- landscapes, seasons, crowns ---------- */
function hills(t, o = {}) {   // rolling vineyard hills in three layers, rows of vines following the slopes; o.sky [top, horizon]
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, o.sky ? o.sky[0] : '#cdd6d6'); g.addColorStop(.5, o.sky ? o.sky[1] : '#efe6d2'); g.addColorStop(1, '#d8c8a0'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  [[860, 120, '#b4c294', '#97a67a', 0], [1040, 150, '#93ab74', '#748d56', 2], [1260, 190, '#7b9a5a', '#5b7a3c', 5]].forEach(([y, amp, col, rowc, ph], i) => {
    const pts = []; for (let x = -20; x <= W + 20; x += 20) pts.push([x, y - amp * (.5 + .5 * Math.sin(x / 260 + ph + (o.drift ? t * .02 : 0)))]);
    const shape = () => { c.beginPath(); c.moveTo(-20, H); pts.forEach(([a, b]) => c.lineTo(a, b)); c.lineTo(W + 20, H); c.closePath(); };
    shape(); c.fillStyle = col; c.fill(); c.save(); shape(); c.clip(); c.strokeStyle = rowc; c.lineWidth = 3 + i * 1.6;
    for (let r = 0; r < 16; r++) { c.beginPath(); pts.forEach(([a, b], j) => { const yy = b + 18 + r * (22 + i * 11); j ? c.lineTo(a, yy) : c.moveTo(a, yy); }); c.stroke(); } c.restore(); }); }
function fogBands(t, y0, y1, a) { if (a <= 0) return; c.save(); for (let i = 0; i < 10; i++) { const y = lerp(y0, y1, i / 9) + Math.sin(t * .4 + i) * 14, x = ((t * (16 + i * 5) + i * 260) % (W + 1100)) - 550;
  c.save(); c.translate(x, y); c.scale(1, .2); const g = c.createRadialGradient(0, 0, 0, 0, 0, 560); g.addColorStop(0, `rgba(255,255,255,${.5 * a})`); g.addColorStop(.55, `rgba(255,255,255,${.25 * a})`); g.addColorStop(1, 'rgba(255,255,255,0)');
  c.fillStyle = g; c.fillRect(-560, -560, 1120, 1120); c.restore(); } c.restore(); }
function crown(x, y, s, k, t = 0) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.rotate(Math.sin(t * 1.5) * .03); c.shadowColor = 'rgba(60,35,5,.5)'; c.shadowBlur = 26; c.shadowOffsetY = 8;
  const g = c.createLinearGradient(0, -150, 0, 100); g.addColorStop(0, '#f8e08a'); g.addColorStop(.6, '#dcab3c'); g.addColorStop(1, '#a8741c'); c.fillStyle = g;
  c.beginPath(); c.moveTo(-165, 80); c.lineTo(-175, -60); c.lineTo(-90, 5); c.lineTo(-85, -120); c.lineTo(0, -10); c.lineTo(0, -10); c.lineTo(85, -120); c.lineTo(90, 5); c.lineTo(175, -60); c.lineTo(165, 80); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(-40, -20); c.lineTo(0, -150); c.lineTo(40, -20); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = '#b8862b'; rr(-170, 60, 340, 48, 12); c.fill(); [[-175, -60], [-85, -120], [0, -150], [85, -120], [175, -60]].forEach(([a, b]) => { c.fillStyle = '#fbeeb0'; c.beginPath(); c.arc(a, b, 15, 0, 7); c.fill(); });
  [[-95, 84, '#8c2a4f'], [0, 84, '#2b4a9b'], [95, 84, '#8c2a4f']].forEach(([a, b, col]) => { c.fillStyle = col; c.beginPath(); c.ellipse(a, b, 19, 14, 0, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.arc(a - 6, b - 4, 4, 0, 7); c.fill(); }); c.restore(); }
function laurel(x, y, s, k, col = K.gold) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = col; c.strokeStyle = col; c.lineWidth = 7; c.lineCap = 'round';
  for (const sg of [-1, 1]) { c.beginPath(); for (let i = 0; i <= 20; i++) { const an = Math.PI / 2 + sg * (.25 + i * .12), px = Math.cos(an) * 230 * 1.25, py = Math.sin(an) * 150; i ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke();
    for (let i = 0; i < 9; i++) { const an = Math.PI / 2 + sg * (.42 + i * .25), px = Math.cos(an) * 230 * 1.25, py = Math.sin(an) * 150; c.save(); c.translate(px, py); c.rotate(an + sg * 1.1); c.beginPath(); c.ellipse(0, -22, 11, 26, 0, 0, 7); c.fill(); c.restore(); } }
  c.restore(); }
function bloomBerry(x, y, r, bloom) { c.save(); c.translate(x, y); const g = c.createRadialGradient(-r * .3, -r * .3, r * .1, 0, 0, r); g.addColorStop(0, '#6c4c8c'); g.addColorStop(1, '#1c0a2a'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill();
  if (bloom > 0) { c.save(); c.beginPath(); c.arc(0, 0, r, 0, 7); c.clip(); c.globalAlpha = bloom; c.fillStyle = 'rgba(214,220,232,.5)'; c.fillRect(-r, -r, 2 * r, 2 * r);
    for (let i = 0; i < 320; i++) { c.fillStyle = `rgba(246,248,255,${.25 + rnd(i) * .4})`; c.beginPath(); c.arc(-r + rnd(i + 1) * 2 * r, -r + rnd(i + 2) * 2 * r, 1 + rnd(i + 3) * 2.6, 0, 7); c.fill(); } c.restore(); }
  c.fillStyle = 'rgba(255,255,255,.28)'; c.beginPath(); c.ellipse(-r * .36, -r * .36, r * .18, r * .1, -.6, 0, 7); c.fill(); c.restore(); }
function budIcon(x, y, s, frost = 0) { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = '#7a5a30'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(-70, 40); c.lineTo(70, 40); c.stroke();
  c.fillStyle = '#8ab858'; c.beginPath(); c.ellipse(0, -10, 16, 30, 0, 0, 7); c.fill(); c.fillStyle = '#6a9a3a'; c.beginPath(); c.ellipse(-20, -26, 18, 9, -.6, 0, 7); c.fill(); c.beginPath(); c.ellipse(20, -26, 18, 9, .6, 0, 7); c.fill();
  c.strokeStyle = '#6a9a3a'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 20); c.lineTo(0, 40); c.stroke(); c.restore(); }
function monthName(m) { try { return new Intl.DateTimeFormat(TL.lang, { month: 'short' }).format(new Date(2026, m, 15)).replace('.', ''); } catch (e) { return String(m + 1); } }
function barrelS(x, y, s, k = 1) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.35)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  const g = c.createLinearGradient(-150, 0, 150, 0); g.addColorStop(0, '#7a4a22'); g.addColorStop(.5, '#b07a42'); g.addColorStop(1, '#6a3e1a'); c.fillStyle = g;
  c.beginPath(); c.moveTo(-120, -150); c.quadraticCurveTo(-165, 0, -120, 150); c.lineTo(120, 150); c.quadraticCurveTo(165, 0, 120, -150); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = 'rgba(60,35,15,.45)'; c.lineWidth = 3; for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(i * 36, -150); c.quadraticCurveTo(i * 47, 0, i * 36, 150); c.stroke(); }
  c.strokeStyle = '#4a4a4a'; c.lineWidth = 14; [-110, -55, 55, 110].forEach((yy) => { const w2 = 120 + 45 * (1 - Math.pow(yy / 150, 2)); c.beginPath(); c.moveTo(-w2 + 4, yy); c.lineTo(w2 - 4, yy); c.stroke(); }); c.restore(); }
function pebbles(x, y, w, h, heat = 0, t = 0) {   // a gravel soil seen in section: round stones; heat 0..1 makes them glow and send up heat waves
  c.save(); c.translate(x, y); const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#c9b48e'); g.addColorStop(1, '#8a7452'); c.fillStyle = g; rr(-w / 2, 0, w, h, 24); c.fill();
  for (let i = 0; i < 60; i++) { const px = -w / 2 + 20 + rnd(i) * (w - 40), py = 16 + rnd(i + 7) * (h - 32), r = 10 + rnd(i + 3) * 18, gg = c.createRadialGradient(px - r * .3, py - r * .3, 2, px, py, r);
    gg.addColorStop(0, heat > 0 ? `rgb(${lerp(236, 250, heat)},${lerp(228, 190, heat)},${lerp(214, 120, heat)})` : '#ece4d6'); gg.addColorStop(1, '#8c8478'); c.fillStyle = gg; c.beginPath(); c.ellipse(px, py, r, r * .78, rnd(i) * 3, 0, 7); c.fill(); }
  if (heat > 0) { c.strokeStyle = `rgba(232,120,40,${.7 * heat})`; c.lineWidth = 7; c.lineCap = 'round'; for (let i = 0; i < 5; i++) { const px = -w / 2 + w * (i + .5) / 5; c.beginPath();
    for (let k = 0; k <= 12; k++) { const yy = -10 - k * 9 - (t * 40 % 30), xx = px + Math.sin(k * .9 + t * 3 + i) * 10; k ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); } }
  c.restore(); }
function flagAU(x, y, w, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); const h = w * .5; c.shadowColor = 'rgba(0,0,0,.3)'; c.shadowBlur = 10; c.shadowOffsetY = 3;
  c.fillStyle = '#012169'; c.fillRect(-w / 2, -h / 2, w, h); c.shadowColor = 'transparent'; c.save(); c.beginPath(); c.rect(-w / 2, -h / 2, w / 2, h / 2); c.clip();   // the Union Jack in the canton
  const ux = -w / 2, uy = -h / 2, uw = w / 2, uh = h / 2; c.strokeStyle = '#fff'; c.lineWidth = uh * .2; c.beginPath(); c.moveTo(ux, uy); c.lineTo(ux + uw, uy + uh); c.moveTo(ux + uw, uy); c.lineTo(ux, uy + uh); c.stroke();
  c.strokeStyle = '#c8102e'; c.lineWidth = uh * .07; c.beginPath(); c.moveTo(ux, uy); c.lineTo(ux + uw, uy + uh); c.moveTo(ux + uw, uy); c.lineTo(ux, uy + uh); c.stroke();
  c.fillStyle = '#fff'; c.fillRect(ux + uw * .42, uy, uw * .16, uh); c.fillRect(ux, uy + uh * .38, uw, uh * .24); c.fillStyle = '#c8103e'; c.fillRect(ux + uw * .455, uy, uw * .09, uh); c.fillRect(ux, uy + uh * .43, uw, uh * .14); c.restore();
  const star = (sx, sy, r, n = 7) => { c.beginPath(); for (let i = 0; i < n * 2; i++) { const an = -Math.PI / 2 + i * Math.PI / n, rad = i % 2 ? r * .45 : r; c.lineTo(sx + Math.cos(an) * rad, sy + Math.sin(an) * rad); } c.closePath(); c.fill(); };
  c.fillStyle = '#fff'; star(-w / 4, h / 4, h * .13); [[w * .25, -h * .32, .07], [w * .12, -h * .02, .07], [w * .38, -h * .1, .07], [w * .25, h * .32, .08], [w * .31, h * .08, .04]].forEach(([a, b, q]) => star(a, b, h * q, q < .05 ? 5 : 7)); c.restore(); }
function molecule(x, y, s, t, k = 1) {   // a stylised sesquiterpene skeleton (five- and seven-membered rings, a ketone): rotundone, drawn as chemists do
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.rotate(Math.sin(t * .6) * .04); c.strokeStyle = K.ink; c.lineWidth = 9; c.lineJoin = 'round'; c.lineCap = 'round';
  const P = (n, R, cx, cy, rot) => Array.from({ length: n }, (_, i) => [cx + R * Math.cos(rot + i / n * 6.283), cy + R * Math.sin(rot + i / n * 6.283)]);
  const hept = P(7, 120, 70, 0, Math.PI / 7), pent = P(5, 90, -128, -18, 0);
  const poly = (pts) => { c.beginPath(); pts.forEach(([a, b], i) => (i ? c.lineTo(a, b) : c.moveTo(a, b))); c.closePath(); c.stroke(); }; poly(hept); poly(pent);
  const top = pent[3]; c.beginPath(); c.moveTo(top[0], top[1]); c.lineTo(top[0] - 40, top[1] - 80); c.stroke(); c.beginPath(); c.moveTo(top[0] + 14, top[1] - 6); c.lineTo(top[0] - 26, top[1] - 86); c.stroke();
  txt('O', top[0] - 48, top[1] - 108, 54, { w: 800, col: '#c8303f' });
  const e = hept[2]; c.beginPath(); c.moveTo(e[0], e[1]); c.lineTo(e[0] + 30, e[1] + 100); c.lineTo(e[0] - 40, e[1] + 170); c.moveTo(e[0] + 30, e[1] + 100); c.lineTo(e[0] + 120, e[1] + 120); c.stroke();
  [hept[5], pent[1]].forEach(([a, b]) => { c.beginPath(); c.moveTo(a, b); c.lineTo(a + (a > 0 ? 60 : -60), b - 50); c.stroke(); }); c.restore(); }
/* ---------- flags ---------- */
function flagVert(x, y, w, k, cols) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); const h = w * .66; c.shadowColor = 'rgba(0,0,0,.3)'; c.shadowBlur = 10; c.shadowOffsetY = 3;
  rr(-w / 2, -h / 2, w, h, 8); c.fillStyle = '#fff'; c.fill(); c.shadowColor = 'transparent'; c.save(); rr(-w / 2, -h / 2, w, h, 8); c.clip(); cols.forEach((col, i) => { c.fillStyle = col; c.fillRect(-w / 2 + i * w / cols.length, -h / 2, w / cols.length + 1, h); }); c.restore(); c.restore(); }
function flagHorz(x, y, w, k, cols, extra) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); const h = w * .6; c.shadowColor = 'rgba(0,0,0,.3)'; c.shadowBlur = 10; c.shadowOffsetY = 3;
  rr(-w / 2, -h / 2, w, h, 8); c.fillStyle = '#fff'; c.fill(); c.shadowColor = 'transparent'; c.save(); rr(-w / 2, -h / 2, w, h, 8); c.clip(); cols.forEach((col, i) => { c.fillStyle = col; c.fillRect(-w / 2, -h / 2 + i * h / cols.length, w, h / cols.length + 1); }); c.restore(); if (extra) extra(w, h); c.restore(); }
const flagIT = (x, y, w, k) => flagVert(x, y, w, k, ['#009246', '#f4f5f0', '#ce2b37']);
function flagUS(x, y, w, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); const h = w * .6; c.shadowColor = 'rgba(0,0,0,.3)'; c.shadowBlur = 10; c.shadowOffsetY = 3;
  rr(-w / 2, -h / 2, w, h, 8); c.fillStyle = '#fff'; c.fill(); c.shadowColor = 'transparent'; c.save(); rr(-w / 2, -h / 2, w, h, 8); c.clip();
  c.fillStyle = '#b22234'; for (let i = 0; i < 7; i++) c.fillRect(-w / 2, -h / 2 + i * 2 * h / 13, w, h / 13); c.fillStyle = '#3c3b6e'; c.fillRect(-w / 2, -h / 2, w * .42, h * 7 / 13);
  c.fillStyle = '#fff'; for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) { c.beginPath(); c.arc(-w / 2 + w * .05 + i * w * .08, -h / 2 + h * .07 + j * h * .12, w * .012, 0, 7); c.fill(); } c.restore(); c.restore(); }
const flagHR = (x, y, w, k) => flagHorz(x, y, w, k, ['#ff0000', '#f4f5f0', '#171796'], (fw, fh) => { const s = fh * .42; c.save(); c.translate(0, -fh * .02);
  for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) { c.fillStyle = (i + j) % 2 ? '#fff' : '#ff0000'; c.fillRect(-s / 2 + i * s / 5, -s / 2 + j * s / 5, s / 5 + .5, s / 5 + .5); }
  c.strokeStyle = '#171796'; c.lineWidth = 2; c.strokeRect(-s / 2, -s / 2, s, s); c.restore(); });
const flagES = (x, y, w, k) => flagHorz(x, y, w, k, ['#c60b1e', '#ffc400', '#ffc400', '#c60b1e']);
const flagDE = (x, y, w, k) => flagHorz(x, y, w, k, ['#1a1a1a', '#dd0000', '#ffce00']);
const flagGR = (x, y, w, k) => flagHorz(x, y, w, k, ['#0d5eaf', '#fff', '#0d5eaf', '#fff', '#0d5eaf', '#fff', '#0d5eaf', '#fff', '#0d5eaf'], (fw, fh) => { c.fillStyle = '#0d5eaf'; c.fillRect(-fw / 2, -fh / 2, fw * .37, fh * 5 / 9); c.fillStyle = '#fff'; c.fillRect(-fw / 2 + fw * .15, -fh / 2, fw * .07, fh * 5 / 9); c.fillRect(-fw / 2, -fh / 2 + fh * 2 / 9, fw * .37, fh / 9); });
const flagPT = (x, y, w, k) => flagVert(x, y, w, k, ['#046a38', '#046a38', '#da291c', '#da291c', '#da291c']);
function nugget(x, y, s, k, t = 0) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.rotate(Math.sin(t) * .05); c.shadowColor = 'rgba(60,35,5,.4)'; c.shadowBlur = 20; c.shadowOffsetY = 6;
  const g = c.createRadialGradient(-30, -30, 6, 0, 0, 110); g.addColorStop(0, '#fff2a8'); g.addColorStop(.45, '#e8b632'); g.addColorStop(1, '#9a6a12'); c.fillStyle = g;
  c.beginPath(); [[-90, -10], [-60, -60], [-10, -70], [40, -50], [85, -20], [95, 30], [50, 65], [-20, 70], [-75, 45]].forEach(([a, b], i) => (i ? c.lineTo(a, b) : c.moveTo(a, b))); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(-30, -30, 18, 8, -.5, 0, 7); c.fill(); c.beginPath(); c.arc(30, 10, 6, 0, 7); c.fill(); c.restore(); }
/* ---------- small things for the stories ---------- */
function crossX(x, y, r, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); c.strokeStyle = '#d0262e'; c.lineWidth = r * .22; c.lineCap = 'round'; c.beginPath(); c.moveTo(-r, -r * .7); c.lineTo(r, r * .7); c.moveTo(r, -r * .7); c.lineTo(-r, r * .7); c.stroke(); c.restore(); }
function magnifier(x, y, r, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); c.fillStyle = 'rgba(220,235,245,.18)'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill();
  c.strokeStyle = K.ink; c.lineWidth = r * .12; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); c.strokeStyle = K.gold; c.lineWidth = r * .05; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke();
  c.strokeStyle = K.ink; c.lineWidth = r * .22; c.lineCap = 'round'; c.beginPath(); c.moveTo(r * .72, r * .72); c.lineTo(r * 1.45, r * 1.45); c.stroke(); c.restore(); }
function vineLeaf(x, y, s, red = 0, rot = 0) {   // a grape-vine leaf: five rounded, toothed lobes and a heart-shaped base; red 0..1 turns it from green to crimson (autumn)
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  const C = (a, b) => `rgb(${Math.round(lerp(a[0], b[0], red))},${Math.round(lerp(a[1], b[1], red))},${Math.round(lerp(a[2], b[2], red))})`;
  const col = C([104, 152, 62], [190, 30, 50]), lt = C([156, 196, 100], [236, 90, 78]), dk = C([58, 96, 36], [112, 12, 28]);
  const PI = Math.PI, LB = [[-PI / 2, 1, .42], [-PI / 2 - 1.2, .93, .38], [-PI / 2 + 1.2, .93, .38], [-PI / 2 - 2.2, .7, .34], [-PI / 2 + 2.2, .7, .34]], R = 150, N = 480;
  const rad = (a) => { let r = .6; for (const [la, ll, lw] of LB) { const d = Math.atan2(Math.sin(a - la), Math.cos(a - la)); r = Math.max(r, .6 + (ll - .6) * Math.exp(-((d / lw) ** 2))); }
    const ds = Math.atan2(Math.sin(a - PI / 2), Math.cos(a - PI / 2)); return r * (1 - .82 * Math.exp(-((ds / .2) ** 2))); };
  c.beginPath(); for (let i = 0; i <= N; i++) { const a = -PI / 2 + i * 2 * PI / N, f = (i * 36 / N) % 1, tooth = f < .7 ? f / .7 : (1 - f) / .3, r = rad(a) * R * (1 + .05 * tooth);
    const px = Math.cos(a) * r, py = Math.sin(a) * r; if (i) c.lineTo(px, py); else c.moveTo(px, py); } c.closePath();
  const g = c.createRadialGradient(0, -10, 10, 0, -10, R * 1.05); g.addColorStop(0, lt); g.addColorStop(1, col); c.fillStyle = g; c.fill(); c.strokeStyle = dk; c.lineWidth = 2.5; c.stroke();
  const P0 = [0, rad(PI / 2) * R]; c.lineCap = 'round';
  for (const [la, ll] of LB) { const ex = Math.cos(la) * ll * R * .88, ey = Math.sin(la) * ll * R * .88, an = Math.atan2(ey - P0[1], ex - P0[0]); c.lineWidth = 5; c.beginPath(); c.moveTo(P0[0], P0[1]); c.lineTo(ex, ey); c.stroke();
    c.lineWidth = 2.5; for (const u of [.38, .64]) { const qx = lerp(P0[0], ex, u), qy = lerp(P0[1], ey, u), L = R * .2 * (1 - u * .5); for (const sg of [-1, 1]) { const b = an + sg * .7; c.beginPath(); c.moveTo(qx, qy); c.lineTo(qx + Math.cos(b) * L, qy + Math.sin(b) * L); c.stroke(); } } }
  c.lineWidth = 9; c.beginPath(); c.moveTo(P0[0], P0[1]); c.quadraticCurveTo(8, P0[1] + 50, -4, P0[1] + 96); c.stroke(); c.restore(); }
function calendarPage(x, y, s, k, big, small) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.35)'; c.shadowBlur = 30; c.shadowOffsetY = 10;
  c.fillStyle = K.foam; rr(-200, -220, 400, 440, 30); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = K.wine; rr(-200, -220, 400, 110, [30, 30, 0, 0]); c.fill();
  c.fillStyle = K.goldL; [-120, 120].forEach((a) => { rr(a - 12, -256, 24, 52, 12); c.fill(); }); fitTxt(small, 0, -162, 52, 340, { w: 800, col: K.foam }); fitTxt(big, 0, 40, 190, 360, { serif: true, w: 800, col: K.ink }); c.restore(); }
const flagCL = (x, y, w, k) => flagHorz(x, y, w, k, ['#ffffff', '#d52b1e'], (fw, fh) => { c.fillStyle = '#0039a6'; c.fillRect(-fw / 2, -fh / 2, fw / 3, fh / 2); c.fillStyle = '#fff'; const sx = -fw / 2 + fw / 6, sy = -fh / 4, r = fh * .14; c.beginPath();
  for (let i = 0; i < 10; i++) { const an = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? r * .4 : r; c.lineTo(sx + Math.cos(an) * rad, sy + Math.sin(an) * rad); } c.closePath(); c.fill(); });
function louse(x, y, s, t, k = 1) {   // phylloxera, the tiny aphid-like insect, much enlarged
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.rotate(Math.sin(t * 2) * .05); c.strokeStyle = '#6a4a1a'; c.lineWidth = 6; c.lineCap = 'round';
  for (let i = 0; i < 3; i++) for (const sg of [-1, 1]) { const ph = Math.sin(t * 8 + i * 2 + (sg > 0 ? 1 : 0)) * 8; c.beginPath(); c.moveTo(sg * 30, -20 + i * 22); c.lineTo(sg * 70, -34 + i * 26 + ph); c.lineTo(sg * 92, -10 + i * 30 + ph); c.stroke(); }
  const g = c.createRadialGradient(-12, -16, 4, 0, 0, 70); g.addColorStop(0, '#e8c45a'); g.addColorStop(1, '#a8761c'); c.fillStyle = g; c.beginPath(); c.ellipse(0, 8, 46, 62, 0, 0, 7); c.fill();
  c.fillStyle = '#8a5a14'; c.beginPath(); c.ellipse(0, -58, 26, 22, 0, 0, 7); c.fill(); c.strokeStyle = '#6a4a1a'; c.lineWidth = 4; c.beginPath(); c.moveTo(-10, -76); c.quadraticCurveTo(-30, -110, -50, -112); c.moveTo(10, -76); c.quadraticCurveTo(30, -110, 50, -112); c.stroke();
  c.fillStyle = '#1a1208'; c.beginPath(); c.arc(-10, -62, 5, 0, 7); c.arc(10, -62, 5, 0, 7); c.fill(); c.strokeStyle = 'rgba(120,80,20,.5)'; c.lineWidth = 3; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-40, -10 + i * 20); c.quadraticCurveTo(0, -2 + i * 20, 40, -10 + i * 20); c.stroke(); } c.restore(); }
/* ---------- white-wine aromas and other small things (Riesling, Sauvignon Blanc, Chardonnay, Gewürztraminer) ---------- */
Object.assign(ARO, {
  lemon(x, y, r) { c.save(); c.translate(x, y); c.fillStyle = '#f0c92e'; c.beginPath(); c.arc(0, 0, r * .92, 0, 7); c.fill(); c.fillStyle = '#fcefa4'; c.beginPath(); c.arc(0, 0, r * .78, 0, 7); c.fill();
    c.strokeStyle = '#f0c92e'; c.lineWidth = r * .08; for (let i = 0; i < 8; i++) { const an = i / 8 * Math.PI * 2; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(an) * r * .78, Math.sin(an) * r * .78); c.stroke(); }
    c.fillStyle = '#fff6c8'; c.beginPath(); c.arc(0, 0, r * .1, 0, 7); c.fill(); c.restore(); },
  grapefruit(x, y, r) { c.save(); c.translate(x, y); c.fillStyle = '#f0a03a'; c.beginPath(); c.arc(0, 0, r * .92, 0, 7); c.fill(); c.fillStyle = '#f6b3a0'; c.beginPath(); c.arc(0, 0, r * .8, 0, 7); c.fill();
    c.strokeStyle = '#fbe3d6'; c.lineWidth = r * .07; for (let i = 0; i < 10; i++) { const an = i / 10 * Math.PI * 2; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(an) * r * .8, Math.sin(an) * r * .8); c.stroke(); } c.restore(); },
  apple(x, y, r) { c.save(); c.translate(x, y + r * .06); const s = r / 95; c.scale(s, s); const g = c.createRadialGradient(-22, -20, 8, 0, 0, 90); g.addColorStop(0, '#c9ea6a'); g.addColorStop(1, '#5f9a2a'); c.fillStyle = g;
    c.beginPath(); c.moveTo(0, -48); c.bezierCurveTo(40, -84, 96, -50, 88, 10); c.bezierCurveTo(82, 66, 40, 90, 0, 74); c.bezierCurveTo(-40, 90, -82, 66, -88, 10); c.bezierCurveTo(-96, -50, -40, -84, 0, -48); c.fill();
    c.fillStyle = 'rgba(255,255,255,.4)'; c.beginPath(); c.ellipse(-40, -20, 14, 24, .4, 0, 7); c.fill(); c.strokeStyle = '#5a3a1a'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -46); c.quadraticCurveTo(4, -72, 14, -88); c.stroke();
    c.fillStyle = '#4f8a2a'; c.beginPath(); c.ellipse(36, -78, 28, 13, -.5, 0, 7); c.fill(); c.restore(); },
  peach(x, y, r) { c.save(); c.translate(x, y + r * .05); const R = r * .85, g = c.createRadialGradient(-R * .3, -R * .3, 4, 0, 0, R); g.addColorStop(0, '#ffd08a'); g.addColorStop(.6, '#f49a5a'); g.addColorStop(1, '#d9603a'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, R, 0, 7); c.fill();
    c.strokeStyle = 'rgba(170,70,30,.4)'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -R); c.quadraticCurveTo(R * .25, 0, 0, R); c.stroke(); c.fillStyle = '#5f8a3a'; c.beginPath(); c.ellipse(R * .3, -R * .95, R * .32, R * .14, -.4, 0, 7); c.fill(); c.restore(); },
  blossom(x, y, r) { c.save(); c.translate(x, y); for (let i = 0; i < 5; i++) { c.save(); c.rotate(i * Math.PI * 2 / 5); c.fillStyle = '#fffdf6'; c.strokeStyle = '#e2d6b8'; c.lineWidth = r * .04; c.beginPath(); c.ellipse(0, -r * .46, r * .3, r * .44, 0, 0, 7); c.fill(); c.stroke(); c.restore(); }
    c.fillStyle = '#f2c94c'; c.beginPath(); c.arc(0, 0, r * .2, 0, 7); c.fill(); c.fillStyle = '#c99a1e'; for (let i = 0; i < 6; i++) { const an = i / 6 * Math.PI * 2; c.beginPath(); c.arc(Math.cos(an) * r * .1, Math.sin(an) * r * .1, r * .035, 0, 7); c.fill(); } c.restore(); },
  grass(x, y, r) { c.save(); c.translate(x, y + r * .5); c.lineCap = 'round'; [[-.55, -.9, '#6fae3a'], [-.25, -1.15, '#4f8f2a'], [.05, -1.25, '#7cc04a'], [.32, -1.05, '#5a9a30'], [.58, -.8, '#6fae3a']].forEach(([dx, h, col], i) => {
      c.strokeStyle = col; c.lineWidth = r * .14; c.beginPath(); c.moveTo(dx * r * .6, 0); c.quadraticCurveTo(dx * r * .7 + (i % 2 ? 1 : -1) * r * .12, h * r * .5, dx * r * 1.05, h * r); c.stroke(); }); c.restore(); },
  passion(x, y, r) { c.save(); c.translate(x, y); c.fillStyle = '#5a2a52'; c.beginPath(); c.arc(0, 0, r * .9, 0, 7); c.fill(); c.fillStyle = '#f2d04a'; c.beginPath(); c.arc(0, 0, r * .72, 0, 7); c.fill();
    c.fillStyle = '#2a1a10'; for (let i = 0; i < 14; i++) { const an = i * 2.4, rad = r * (.15 + .45 * ((i * 37) % 10) / 10); c.beginPath(); c.ellipse(Math.cos(an) * rad, Math.sin(an) * rad, r * .07, r * .05, an, 0, 7); c.fill(); } c.restore(); },
  lychee(x, y, r) { c.save(); c.translate(x, y); c.fillStyle = '#c8384a'; c.beginPath(); c.arc(-r * .2, 0, r * .72, 0, 7); c.fill(); c.fillStyle = 'rgba(120,20,30,.45)'; for (let i = 0; i < 18; i++) { const an = i * 2.4, rad = r * .62 * Math.sqrt((i + .5) / 18); c.beginPath(); c.arc(-r * .2 + Math.cos(an) * rad, Math.sin(an) * rad, r * .07, 0, 7); c.fill(); }
    c.fillStyle = '#f8f4ea'; c.strokeStyle = '#e0d4c0'; c.lineWidth = r * .04; c.beginPath(); c.arc(r * .42, r * .2, r * .48, 0, 7); c.fill(); c.stroke(); c.fillStyle = 'rgba(255,255,255,.8)'; c.beginPath(); c.ellipse(r * .3, r * .06, r * .12, r * .2, .4, 0, 7); c.fill(); c.restore(); },
  honey(x, y, r) { c.save(); c.translate(x, y); const s = r / 60; c.scale(s, s); c.fillStyle = '#e8a51e'; c.strokeStyle = '#9a6410'; c.lineWidth = 4;
    for (let i = 0; i < 3; i++) { const hx = (i - 1) * 34, hy = i === 1 ? -18 : 12; c.beginPath(); for (let j = 0; j < 6; j++) { const an = j / 6 * Math.PI * 2 + Math.PI / 6; c.lineTo(hx + Math.cos(an) * 20, hy + Math.sin(an) * 20); } c.closePath(); c.fill(); c.stroke(); } c.restore(); },
});
function fuelPump(x, y, s, k, t = 0) {   // an old petrol pump (the "petrol" note of aged Riesling)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 10;
  c.fillStyle = '#b3262e'; rr(-80, -150, 160, 300, 26); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = '#fffaf0'; rr(-84, -186, 168, 44, 20); c.fill(); c.fillStyle = '#d9a93a'; rr(-60, -176, 120, 24, 10); c.fill();
  c.fillStyle = '#eef4f2'; rr(-56, -118, 112, 74, 12); c.fill(); c.fillStyle = '#33240f'; for (let i = 0; i < 3; i++) rr(-44 + i * 32, -100, 24, 38, 5), c.fill();
  c.fillStyle = '#f2c94c'; c.beginPath(); c.moveTo(0, -10); c.bezierCurveTo(22, 20, 28, 34, 28, 44); c.arc(0, 44, 28, 0, Math.PI); c.bezierCurveTo(-28, 34, -22, 20, 0, -10); c.fill();
  c.fillStyle = '#4a3a2a'; rr(-100, 146, 200, 30, 10); c.fill(); c.strokeStyle = '#2a2a2a'; c.lineWidth = 12; c.lineCap = 'round'; const sw = Math.sin(t * 2) * 6;
  c.beginPath(); c.moveTo(80, -60); c.bezierCurveTo(150, -40, 150 + sw, 110, 120 + sw, 130); c.stroke(); c.fillStyle = '#2a2a2a'; c.save(); c.translate(124 + sw, 126); c.rotate(-.5); rr(-12, -46, 24, 60, 6); c.fill(); rr(-6, -70, 12, 30, 4); c.fill(); c.restore(); c.restore(); }
function medal(x, y, s, k, text) {   // a gold medal with a ribbon: first place
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = K.wine; c.beginPath(); c.moveTo(-50, -30); c.lineTo(-80, 130); c.lineTo(-48, 112); c.lineTo(-24, 140); c.lineTo(0, 0); c.fill();
  c.beginPath(); c.moveTo(50, -30); c.lineTo(80, 130); c.lineTo(48, 112); c.lineTo(24, 140); c.lineTo(0, 0); c.fill(); c.shadowColor = 'rgba(60,35,5,.35)'; c.shadowBlur = 20; c.shadowOffsetY = 8;
  const g = c.createRadialGradient(-24, -24, 6, 0, 0, 90); g.addColorStop(0, '#fff0a8'); g.addColorStop(.5, '#e2b43a'); g.addColorStop(1, '#a8761c'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 80, 0, 7); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = 'rgba(255,250,220,.7)'; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, 64, 0, 7); c.stroke(); fitTxt(text, 0, 6, 84, 110, { serif: true, w: 800, col: '#6a4a10' }); c.restore(); }
function cubes(x, y, s, n) {   // n sugar cubes in a little pile
  c.save(); c.translate(x, y); c.scale(s, s); [[-30, 14], [30, 14], [0, -26], [-60, -26], [60, -26]].slice(0, n).forEach(([a, b], i) => { c.shadowColor = 'rgba(60,40,10,.25)'; c.shadowBlur = 8; c.shadowOffsetY = 3; c.fillStyle = '#fefefb'; rr(a - 26, b - 26, 52, 52, 8); c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = '#a89a7a'; c.lineWidth = 4; c.stroke();
    c.fillStyle = 'rgba(200,190,170,.5)'; for (let j = 0; j < 6; j++) { c.beginPath(); c.arc(a - 14 + rnd(j + i * 7) * 28, b - 14 + rnd(j + i * 7 + 3) * 28, 2, 0, 7); c.fill(); } }); c.restore(); }
function flagNZ(x, y, w, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); const h = w * .5; c.shadowColor = 'rgba(0,0,0,.3)'; c.shadowBlur = 10; c.shadowOffsetY = 3;
  c.fillStyle = '#012169'; c.fillRect(-w / 2, -h / 2, w, h); c.shadowColor = 'transparent'; c.save(); c.beginPath(); c.rect(-w / 2, -h / 2, w / 2, h / 2); c.clip();   // the Union Jack in the canton
  const ux = -w / 2, uy = -h / 2, uw = w / 2, uh = h / 2; c.strokeStyle = '#fff'; c.lineWidth = uh * .2; c.beginPath(); c.moveTo(ux, uy); c.lineTo(ux + uw, uy + uh); c.moveTo(ux + uw, uy); c.lineTo(ux, uy + uh); c.stroke();
  c.strokeStyle = '#c8102e'; c.lineWidth = uh * .07; c.beginPath(); c.moveTo(ux, uy); c.lineTo(ux + uw, uy + uh); c.moveTo(ux + uw, uy); c.lineTo(ux, uy + uh); c.stroke();
  c.fillStyle = '#fff'; c.fillRect(ux + uw * .42, uy, uw * .16, uh); c.fillRect(ux, uy + uh * .38, uw, uh * .24); c.fillStyle = '#c8103e'; c.fillRect(ux + uw * .455, uy, uw * .09, uh); c.fillRect(ux, uy + uh * .43, uw, uh * .14); c.restore();
  const star = (sx, sy, r) => { c.beginPath(); for (let i = 0; i < 10; i++) { const an = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? r * .42 : r; c.lineTo(sx + Math.cos(an) * rad, sy + Math.sin(an) * rad); } c.closePath(); };
  [[w * .26, -h * .3, .09], [w * .13, -h * .02, .085], [w * .38, -h * .1, .075], [w * .26, h * .3, .1]].forEach(([a, b, q]) => { star(a, b, h * q * 1.35); c.fillStyle = '#fff'; c.fill(); star(a, b, h * q); c.fillStyle = '#c8102e'; c.fill(); }); c.restore(); }
Object.assign(ARO, {
  pineapple(x, y, r) { c.save(); c.translate(x, y + r * .18); c.fillStyle = '#4f8a2a'; for (let i = -2; i <= 2; i++) { c.save(); c.rotate(i * .32); c.beginPath(); c.ellipse(0, -r * .78, r * .1, r * .36, 0, 0, 7); c.fill(); c.restore(); }
    const g = c.createLinearGradient(0, -r * .5, 0, r * .7); g.addColorStop(0, '#f6c84a'); g.addColorStop(1, '#c9891e'); c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, r * .5, r * .66, 0, 0, 7); c.fill();
    c.save(); c.beginPath(); c.ellipse(0, 0, r * .5, r * .66, 0, 0, 7); c.clip(); c.strokeStyle = 'rgba(140,80,10,.55)'; c.lineWidth = r * .045; for (let i = -4; i <= 4; i++) { c.beginPath(); c.moveTo(i * r * .22 - r * .6, -r * .7); c.lineTo(i * r * .22 + r * .6, r * .7); c.stroke(); c.beginPath(); c.moveTo(i * r * .22 + r * .6, -r * .7); c.lineTo(i * r * .22 - r * .6, r * .7); c.stroke(); } c.restore(); c.restore(); },
  toast(x, y, r) { c.save(); c.translate(x, y); c.fillStyle = '#a8662a'; c.beginPath(); c.moveTo(-r * .7, r * .7); c.lineTo(-r * .7, -r * .2); c.bezierCurveTo(-r * .95, -r * .55, -r * .6, -r * .9, 0, -r * .85); c.bezierCurveTo(r * .6, -r * .9, r * .95, -r * .55, r * .7, -r * .2); c.lineTo(r * .7, r * .7); c.closePath(); c.fill();
    c.fillStyle = '#e8b86a'; c.beginPath(); c.moveTo(-r * .56, r * .58); c.lineTo(-r * .56, -r * .16); c.bezierCurveTo(-r * .78, -r * .46, -r * .5, -r * .72, 0, -r * .7); c.bezierCurveTo(r * .5, -r * .72, r * .78, -r * .46, r * .56, -r * .16); c.lineTo(r * .56, r * .58); c.closePath(); c.fill();
    c.fillStyle = 'rgba(150,90,30,.35)'; [[-.2, -.2], [.25, .05], [-.1, .3], [.2, -.4]].forEach(([a, b]) => { c.beginPath(); c.arc(a * r, b * r, r * .06, 0, 7); c.fill(); }); c.restore(); },
  butter(x, y, r) { c.save(); c.translate(x, y + r * .1); c.fillStyle = '#f6dc7a'; c.beginPath(); c.moveTo(-r * .8, -r * .1); c.lineTo(-r * .3, -r * .45); c.lineTo(r * .8, -r * .45); c.lineTo(r * .3, -r * .1); c.closePath(); c.fill();
    c.fillStyle = '#f2cf54'; rr(-r * .8, -r * .1, r * 1.1, r * .55, r * .06); c.fill(); c.fillStyle = '#e0b83a'; c.beginPath(); c.moveTo(r * .3, -r * .1); c.lineTo(r * .8, -r * .45); c.lineTo(r * .8, r * .1); c.lineTo(r * .3, r * .45); c.closePath(); c.fill(); c.restore(); },
  biscuit(x, y, r) { c.save(); c.translate(x, y); c.fillStyle = '#d9a25a'; rr(-r * .78, -r * .55, r * 1.56, r * 1.1, r * .16); c.fill(); c.strokeStyle = '#b97e3a'; c.lineWidth = r * .06; rr(-r * .66, -r * .43, r * 1.32, r * .86, r * .1); c.stroke();
    c.fillStyle = '#9a6228'; for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { c.beginPath(); c.arc(-r * .4 + i * r * .4, -r * .15 + j * r * .3, r * .05, 0, 7); c.fill(); } c.restore(); },
  ginger(x, y, r) { c.save(); c.translate(x, y); c.fillStyle = '#d8b06a'; c.strokeStyle = '#a8803a'; c.lineWidth = r * .05; [[-.35, .1, .32, .2, -.3], [.1, .05, .4, .22, .1], [.45, -.2, .22, .16, .7], [-.05, -.35, .2, .14, -.9], [-.55, -.25, .16, .12, -1.2]].forEach(([a, b, rx, ry, rot]) => { c.beginPath(); c.ellipse(a * r, b * r, rx * r, ry * r, rot, 0, 7); c.fill(); c.stroke(); });
    c.strokeStyle = 'rgba(140,100,40,.5)'; c.lineWidth = r * .03; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-r * .5 + i * r * .28, -r * .05); c.lineTo(-r * .45 + i * r * .28, r * .25); c.stroke(); } c.restore(); },
});
function oyster(x, y, s, rot = 0) {   // a small fossil oyster shell (Exogyra virgula, a comma-shaped shell)
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = '#e9e2d0'; c.strokeStyle = '#b8ab8a'; c.lineWidth = 3; c.beginPath(); c.moveTo(-22, 18); c.bezierCurveTo(-30, -10, -6, -30, 14, -24); c.bezierCurveTo(30, -18, 26, 2, 8, 6); c.bezierCurveTo(-4, 9, -6, 16, -22, 18); c.fill(); c.stroke();
  c.strokeStyle = 'rgba(150,135,100,.6)'; c.lineWidth = 2; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(4, -10, 8 + i * 5, Math.PI * .9, Math.PI * 1.9); c.stroke(); } c.restore(); }
function flute(x, y, s, k, t, col = '#f2e2a0') {   // a Champagne flute, with bubbles rising
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  c.save(); c.beginPath(); c.moveTo(-58, -260); c.bezierCurveTo(-62, -60, -44, 30, 0, 52); c.bezierCurveTo(44, 30, 62, -60, 58, -260); c.closePath(); c.clip();
  const g = c.createLinearGradient(0, -210, 0, 50); g.addColorStop(0, '#fff4c8'); g.addColorStop(1, col); c.fillStyle = g; c.fillRect(-70, -205, 140, 260);
  c.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < 16; i++) { const p = ((t * .35 + rnd(i) ) % 1), bx = -30 + rnd(i + 9) * 60 + Math.sin(t * 3 + i) * 3, by = 40 - p * 245; c.beginPath(); c.arc(bx, by, 2.5 + rnd(i + 3) * 3, 0, 7); c.fill(); } c.restore();
  c.strokeStyle = 'rgba(120,110,90,.55)'; c.lineWidth = 4; c.beginPath(); c.moveTo(-58, -260); c.bezierCurveTo(-62, -60, -44, 30, 0, 52); c.bezierCurveTo(44, 30, 62, -60, 58, -260); c.stroke();
  c.fillStyle = 'rgba(230,225,210,.9)'; rr(-5, 50, 10, 150, 4); c.fill(); c.beginPath(); c.ellipse(0, 204, 66, 14, 0, 0, 7); c.fill(); c.strokeStyle = 'rgba(120,110,90,.4)'; c.lineWidth = 3; c.stroke();
  c.fillStyle = 'rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(-36, -150, 6, 60, .05, 0, 7); c.fill(); c.restore(); }
Object.assign(ARO, {
  sage(x, y, r) { c.save(); c.translate(x, y + r * .2); c.strokeStyle = '#6a7a5a'; c.lineWidth = r * .06; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, r * .6); c.lineTo(0, -r * .5); c.stroke();
    [[-1, -.35, -.5], [1, -.15, .5], [-1, .1, -.6], [1, .3, .6], [0, -.62, 0]].forEach(([sd, yy, rot]) => { c.save(); c.translate(sd * r * .22, yy * r); c.rotate(rot); c.fillStyle = '#9aab88'; c.beginPath(); c.ellipse(0, 0, r * .2, r * .4, 0, 0, 7); c.fill();
      c.strokeStyle = 'rgba(70,90,60,.5)'; c.lineWidth = r * .025; c.beginPath(); c.moveTo(0, -r * .35); c.lineTo(0, r * .35); c.stroke(); c.restore(); }); c.restore(); },
  yuzu(x, y, r) { c.save(); c.translate(x, y); const g = c.createRadialGradient(-r * .25, -r * .3, 4, 0, 0, r * .85); g.addColorStop(0, '#fff07a'); g.addColorStop(1, '#d8b41a'); c.fillStyle = g; c.beginPath(); c.arc(0, r * .05, r * .78, 0, 7); c.fill();
    c.fillStyle = 'rgba(170,140,20,.35)'; for (let i = 0; i < 26; i++) { const an = i * 2.4, rad = r * .7 * Math.sqrt((i + .5) / 26); c.beginPath(); c.arc(Math.cos(an) * rad, r * .05 + Math.sin(an) * rad, r * .035, 0, 7); c.fill(); }
    c.fillStyle = '#4f8a2a'; c.beginPath(); c.ellipse(r * .25, -r * .78, r * .3, r * .12, -.4, 0, 7); c.fill(); c.restore(); },
  tomato(x, y, r) { c.save(); c.translate(x, y); [[-.32, .05, -.4], [.3, -.05, .5], [0, .3, .1]].forEach(([a, b, rot]) => { c.save(); c.translate(a * r, b * r); c.rotate(rot); c.fillStyle = '#a8321e'; c.beginPath(); c.ellipse(0, 0, r * .4, r * .28, 0, 0, 7); c.fill();
      c.fillStyle = 'rgba(255,170,120,.35)'; c.beginPath(); c.ellipse(-r * .08, -r * .06, r * .2, r * .1, 0, 0, 7); c.fill(); c.strokeStyle = 'rgba(90,20,10,.5)'; c.lineWidth = r * .03; c.beginPath(); c.ellipse(0, 0, r * .3, r * .18, 0, 0, 7); c.stroke(); c.restore(); }); c.restore(); },
  olive(x, y, r) { c.save(); c.translate(x, y); c.strokeStyle = '#6a5a3a'; c.lineWidth = r * .05; c.beginPath(); c.moveTo(-r * .7, -r * .5); c.quadraticCurveTo(0, -r * .7, r * .7, -r * .4); c.stroke();
    [[-.45, -.62, .5], [.35, -.58, -.4]].forEach(([a, b, rot]) => { c.save(); c.translate(a * r, b * r); c.rotate(rot); c.fillStyle = '#7a8a4a'; c.beginPath(); c.ellipse(0, 0, r * .32, r * .09, 0, 0, 7); c.fill(); c.restore(); });
    [[-.25, .1, '#4a5a2a'], [.25, .2, '#2a2a1a']].forEach(([a, b, col]) => { const g = c.createRadialGradient(a * r - r * .1, b * r - r * .1, 2, a * r, b * r, r * .35); g.addColorStop(0, '#9aaa5a'); g.addColorStop(1, col); c.fillStyle = g; c.beginPath(); c.ellipse(a * r, b * r, r * .26, r * .34, .2, 0, 7); c.fill(); }); c.restore(); },
  jasmine(x, y, r) { c.save(); c.translate(x, y); for (let i = 0; i < 5; i++) { c.save(); c.rotate(i * Math.PI * 2 / 5 + .3); c.fillStyle = '#fffef8'; c.strokeStyle = '#e6dcc4'; c.lineWidth = r * .03; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(r * .22, -r * .2, r * .2, -r * .7, 0, -r * .8); c.bezierCurveTo(-r * .2, -r * .7, -r * .22, -r * .2, 0, 0); c.fill(); c.stroke(); c.restore(); }
    c.fillStyle = '#f2e6a0'; c.beginPath(); c.arc(0, 0, r * .1, 0, 7); c.fill(); c.restore(); },
  grape(x, y, r) { c.save(); c.translate(x, y + r * .08); c.scale(r / 120, r / 120); grapes(0, 0, 1, GR.gold, 0, 1); c.restore(); },
  salt(x, y, r) { c.save(); c.translate(x, y + r * .1); for (let i = 0; i < 9; i++) { const a = (rnd(i) - .5) * r * 1.1, b = (rnd(i + 4) - .5) * r * .7, z = r * (.12 + rnd(i + 8) * .14); c.save(); c.translate(a, b); c.rotate(rnd(i + 2) * 2);
      c.fillStyle = '#ffffff'; c.strokeStyle = '#8a9aa6'; c.lineWidth = r * .035; c.fillRect(-z / 2, -z / 2, z, z); c.strokeRect(-z / 2, -z / 2, z, z); c.fillStyle = 'rgba(160,180,195,.45)'; c.fillRect(-z / 2, z * .1, z, z * .4); c.restore(); } c.restore(); },
});
const flagJP = (x, y, w, k) => flagHorz(x, y, w, k, ['#ffffff'], (fw, fh) => { c.fillStyle = '#bc002d'; c.beginPath(); c.arc(0, 0, fh * .3, 0, 7); c.fill(); });
function volcano(x, y, s, k, t) {   // a volcano in section: layers of ash, the conduit, smoke
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  const cone = () => { c.beginPath(); c.moveTo(-400, 230); c.lineTo(-110, -190); c.quadraticCurveTo(0, -215, 110, -190); c.lineTo(400, 230); c.closePath(); };
  c.save(); cone(); c.clip(); const g = c.createLinearGradient(0, -200, 0, 230); g.addColorStop(0, '#8a7a6a'); g.addColorStop(1, '#5a4a3e'); c.fillStyle = g; c.fillRect(-400, -220, 800, 460);
  for (let i = 0; i < 7; i++) { c.fillStyle = i % 2 ? 'rgba(230,220,200,.35)' : 'rgba(40,30,25,.25)'; c.beginPath(); c.moveTo(-420, 230 - i * 60); c.quadraticCurveTo(0, 200 - i * 60, 420, 230 - i * 60); c.lineTo(420, 260 - i * 60); c.quadraticCurveTo(0, 230 - i * 60, -420, 260 - i * 60); c.fill(); }
  const m = c.createLinearGradient(0, -200, 0, 230); m.addColorStop(0, '#f2a23a'); m.addColorStop(1, '#c8321e'); c.fillStyle = m; c.beginPath(); c.moveTo(-14, -200); c.lineTo(14, -200); c.lineTo(22, 240); c.lineTo(-22, 240); c.fill(); c.restore();
  c.fillStyle = '#c8321e'; c.beginPath(); c.ellipse(0, 250, 120, 36, 0, 0, 7); c.fill();
  for (let i = 0; i < 6; i++) { const p = (t * .25 + i / 6) % 1; c.fillStyle = `rgba(150,140,130,${.55 * (1 - p)})`; c.beginPath(); c.arc(Math.sin(i * 2 + t) * 30 * p, -220 - p * 260, 30 + p * 70, 0, 7); c.fill(); }
  c.restore(); }
function roots(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s, s); c.globalAlpha = Math.min(1, k); c.strokeStyle = '#7a5530'; c.lineCap = 'round';
  for (let i = 0; i < 7; i++) { const an = -.9 + i * .3; c.lineWidth = 8 - Math.abs(i - 3); c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(Math.sin(an) * 60, 80, Math.sin(an) * 140, 160, Math.sin(an) * 190 + rnd(i) * 30, 260 + rnd(i + 2) * 60); c.stroke(); } c.restore(); }
Object.assign(ARO, {
  coconut(x, y, r) { c.save(); c.translate(x, y + r * .08); c.fillStyle = '#6a4424'; c.beginPath(); c.arc(0, 0, r * .8, Math.PI * .05, Math.PI * .95); c.closePath(); c.fill(); c.fillStyle = '#fbf8f0'; c.beginPath(); c.ellipse(0, r * .02, r * .72, r * .2, 0, 0, 7); c.fill();
    c.strokeStyle = 'rgba(70,40,20,.6)'; c.lineWidth = r * .04; for (let i = 0; i < 7; i++) { c.beginPath(); c.moveTo(-r * .6 + i * r * .2, r * .25); c.lineTo(-r * .55 + i * r * .2, r * .6); c.stroke(); }
    c.fillStyle = '#8a5a34'; c.beginPath(); c.arc(r * .35, -r * .45, r * .32, 0, 7); c.fill(); c.fillStyle = '#5a3a1e'; [[.28, -.52], [.42, -.5], [.35, -.38]].forEach(([a, b]) => { c.beginPath(); c.arc(a * r, b * r, r * .05, 0, 7); c.fill(); }); c.restore(); },
});
/* ---------- Châteauneuf-du-Pape, Prosecco, Georgian qvevri, Madeira, Beaujolais Nouveau (Dec 2026) ---------- */
Object.assign(ARO, {
  strawberry(x, y, r) { c.save(); c.translate(x, y + r * .08); const s = r / 90; c.scale(s, s); const g = c.createRadialGradient(-22, -24, 6, 0, 0, 92); g.addColorStop(0, '#ff6f6a'); g.addColorStop(1, '#b3142a'); c.fillStyle = g;
    c.beginPath(); c.moveTo(0, 82); c.bezierCurveTo(-64, 54, -90, -6, -72, -40); c.bezierCurveTo(-54, -70, 54, -70, 72, -40); c.bezierCurveTo(90, -6, 64, 54, 0, 82); c.fill();
    c.fillStyle = '#ffe48a'; for (let i = 0; i < 16; i++) { const a = i * 2.39, d = 14 + (i * 17) % 46; c.beginPath(); c.ellipse(Math.cos(a) * d * .95, Math.sin(a) * d * .72 + 8, 3.4, 5.4, a, 0, 7); c.fill(); }
    c.fillStyle = '#3f8a2a'; for (let i = 0; i < 5; i++) { c.save(); c.translate(0, -56); c.rotate(-1.25 + i * .62); c.beginPath(); c.ellipse(0, -14, 9, 24, 0, 0, 7); c.fill(); c.restore(); } c.restore(); },
  raspberry(x, y, r) { c.save(); c.translate(x, y + r * .06); const s = r / 90; c.scale(s, s);
    [[-54, 3], [-28, 4], [-2, 5], [24, 4], [50, 3], [72, 2]].forEach(([yy, n]) => { for (let i = 0; i < n; i++) { const xx = (i - (n - 1) / 2) * 30, g = c.createRadialGradient(xx - 5, yy - 6, 2, xx, yy, 17); g.addColorStop(0, '#ff7f9e'); g.addColorStop(1, '#a8103a'); c.fillStyle = g; c.beginPath(); c.arc(xx, yy, 16, 0, 7); c.fill(); } });
    c.fillStyle = '#3f8a2a'; for (let i = 0; i < 4; i++) { c.save(); c.translate(0, -70); c.rotate(-1 + i * .66); c.beginPath(); c.ellipse(0, -10, 7, 18, 0, 0, 7); c.fill(); c.restore(); } c.restore(); },
  banana(x, y, r) { c.save(); c.translate(x, y); const s = r / 90; c.scale(s, s); c.rotate(-.3); const g = c.createLinearGradient(0, -30, 0, 50); g.addColorStop(0, '#ffe680'); g.addColorStop(1, '#e2ad18'); c.fillStyle = g;
    c.beginPath(); c.moveTo(-88, -10); c.quadraticCurveTo(0, 86, 88, -22); c.quadraticCurveTo(86, -36, 78, -32); c.quadraticCurveTo(0, 22, -82, -26); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(150,110,20,.45)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-74, -14); c.quadraticCurveTo(0, 56, 80, -26); c.stroke();
    c.fillStyle = '#5a4020'; c.beginPath(); c.arc(-86, -18, 7, 0, 7); c.fill(); c.save(); c.translate(84, -30); c.rotate(-.6); c.fillRect(-4, -14, 12, 16); c.restore(); c.restore(); },
  pear(x, y, r) { c.save(); c.translate(x, y + r * .08); const s = r / 95; c.scale(s, s); const g = c.createRadialGradient(-20, 14, 8, 0, 24, 92); g.addColorStop(0, '#e9ee86'); g.addColorStop(1, '#93a628'); c.fillStyle = g;
    c.beginPath(); c.moveTo(0, -70); c.bezierCurveTo(30, -70, 34, -30, 44, -6); c.bezierCurveTo(82, 30, 72, 88, 0, 88); c.bezierCurveTo(-72, 88, -82, 30, -44, -6); c.bezierCurveTo(-34, -30, -30, -70, 0, -70); c.fill();
    c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(-30, 34, 12, 22, .3, 0, 7); c.fill(); c.strokeStyle = '#5a3a1a'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -68); c.quadraticCurveTo(4, -86, 14, -96); c.stroke();
    c.fillStyle = '#4f8a2a'; c.beginPath(); c.ellipse(30, -88, 22, 10, -.5, 0, 7); c.fill(); c.restore(); },
});
const flagGE = (x, y, w, k) => flagHorz(x, y, w, k, ['#ffffff'], (fw, fh) => { c.fillStyle = '#e8112d'; const b = fh * .2; c.fillRect(-b / 2, -fh / 2, b, fh); c.fillRect(-fw / 2, -b / 2, fw, b);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sy]) => { const cx = sx * fw / 4, cy = sy * fh / 4, a = fh * .12, th = fh * .05; c.fillRect(cx - th / 2, cy - a, th, a * 2); c.fillRect(cx - a, cy - th / 2, a * 2, th); }); });
function ufo(x, y, s, k, t, beam = 0) {   // a flying saucer (a cartoon): dome, disc, blinking lights, a light beam below
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.rotate(Math.sin(t * 2.2) * .06);
  if (beam > 0) { const bg = c.createLinearGradient(0, 30, 0, 360); bg.addColorStop(0, `rgba(200,255,215,${.5 * beam})`); bg.addColorStop(1, 'rgba(200,255,215,0)'); c.fillStyle = bg; c.beginPath(); c.moveTo(-60, 30); c.lineTo(60, 30); c.lineTo(160, 360); c.lineTo(-160, 360); c.closePath(); c.fill(); }
  const dome = c.createRadialGradient(-22, -62, 6, 0, -30, 84); dome.addColorStop(0, '#effcff'); dome.addColorStop(1, '#6aa6c0'); c.fillStyle = dome; c.beginPath(); c.ellipse(0, -22, 72, 62, 0, Math.PI, 0); c.fill();
  const body = c.createLinearGradient(0, -34, 0, 42); body.addColorStop(0, '#e6eaee'); body.addColorStop(1, '#6a7480'); c.fillStyle = body; c.beginPath(); c.ellipse(0, 0, 175, 44, 0, 0, 7); c.fill();
  c.fillStyle = '#4a525c'; c.beginPath(); c.ellipse(0, 16, 112, 22, 0, 0, Math.PI); c.fill();
  for (let i = 0; i < 7; i++) { const on = (Math.floor(t * 6) + i) % 3 === 0; c.fillStyle = on ? '#ffe86a' : '#b8983a'; c.beginPath(); c.arc((i - 3) * 44, 8, 9, 0, 7); c.fill(); } c.restore(); }
function noEntry(x, y, r, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,0,0,.35)'; c.shadowBlur = 16;   // the "forbidden" sign
  c.strokeStyle = '#d0202a'; c.lineWidth = r * .17; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); const d = r * .7071; c.beginPath(); c.moveTo(-d, -d); c.lineTo(d, d); c.stroke(); c.restore(); }
function castleRuin(x, y, s, k, o = {}) {   // a ruined castle on a hill with vines: a tall keep and a broken wall (drawn, generic)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  if (!o.noHill) { c.fillStyle = o.hill || '#a4b070'; c.beginPath(); c.moveTo(-340, 130); c.quadraticCurveTo(0, -60, 340, 130); c.closePath(); c.fill();
    c.strokeStyle = o.rows || '#6f7d3c'; c.lineWidth = 6; for (let i = -6; i <= 6; i++) { c.beginPath(); c.moveTo(i * 52, 128); c.lineTo(i * 34, 46 + Math.abs(i) * 9); c.stroke(); } }
  const st = c.createLinearGradient(0, -280, 0, 40); st.addColorStop(0, o.light || '#f0e3c4'); st.addColorStop(1, o.dark || '#c3ad80'); c.fillStyle = st;
  c.beginPath(); c.moveTo(-170, 40); c.lineTo(-170, -58); [-140, -112, -84, -56, -28, 0, 28].forEach((xx, i) => c.lineTo(xx, -58 - (i % 2 ? 34 : 6))); c.lineTo(40, -70); c.lineTo(40, 40); c.closePath(); c.fill();
  c.fillRect(40, -250, 116, 290); for (let i = 0; i < 4; i++) c.fillRect(40 + i * 32, -280, 20, 32);
  c.fillStyle = o.win || '#5a4630'; [[98, -196], [98, -116]].forEach(([a, b]) => { c.beginPath(); c.moveTo(a - 11, b + 22); c.lineTo(a - 11, b); c.arc(a, b, 11, Math.PI, 0); c.lineTo(a + 11, b + 22); c.closePath(); c.fill(); });
  c.beginPath(); c.moveTo(-92, 40); c.lineTo(-92, 2); c.arc(-70, 2, 22, Math.PI, 0); c.lineTo(-48, 40); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(90,70,40,.3)'; c.lineWidth = 3; for (let r = 0; r < 9; r++) { c.beginPath(); c.moveTo(40, -226 + r * 30); c.lineTo(156, -226 + r * 30); c.stroke(); } c.restore(); }
function qvevri(x, y, s, k, o = {}) {   // a Georgian qvevri: an egg-shaped clay jar; o.buried (in the ground up to the neck), o.cut (seen in section: o.fill wine, o.level, o.skins), o.lid (stone lid)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  const body = () => { c.beginPath(); c.moveTo(-50, -252); c.lineTo(-56, -222); c.bezierCurveTo(-196, -162, -218, 44, -122, 192); c.quadraticCurveTo(-62, 272, 0, 288); c.quadraticCurveTo(62, 272, 122, 192); c.bezierCurveTo(218, 44, 196, -162, 56, -222); c.lineTo(50, -252); c.closePath(); };
  const inner = () => { c.save(); c.translate(0, 24); c.scale(.84, .86); body(); c.restore(); };
  if (o.buried) { const gg = c.createLinearGradient(0, -232, 0, 380); gg.addColorStop(0, '#8e6c44'); gg.addColorStop(1, '#4a3420'); c.fillStyle = gg; c.fillRect(-360, -232, 720, 620);
    c.fillStyle = 'rgba(255,240,210,.07)'; for (let i = 0; i < 46; i++) { c.beginPath(); c.arc(-340 + rnd(i) * 680, -200 + rnd(i + 9) * 570, 5 + rnd(i + 4) * 7, 0, 7); c.fill(); }
    c.fillStyle = '#6f8f3c'; c.fillRect(-360, -250, 720, 20); }
  c.shadowColor = 'rgba(40,20,5,.35)'; c.shadowBlur = o.buried ? 0 : 30; c.shadowOffsetY = 10;
  const g = c.createLinearGradient(-210, 0, 210, 0); g.addColorStop(0, '#93431e'); g.addColorStop(.42, '#d4804a'); g.addColorStop(1, '#73300f'); c.fillStyle = g; body(); c.fill(); c.shadowColor = 'transparent';
  if (o.cut) { inner(); c.fillStyle = '#2e1c10'; c.fill(); c.save(); inner(); c.clip(); const lv = o.level ?? -150; c.fillStyle = o.fill || '#d08a2a'; c.fillRect(-260, lv, 520, 600);
    c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(-260, lv, 520, 10);
    for (let i = 0; i < (o.skins || 0); i++) { const px = -150 + rnd(i * 3) * 300, py = lv + 20 + rnd(i * 5 + 1) * 380, kind = i % 5; c.fillStyle = kind === 0 ? '#5f7f2e' : kind === 1 ? '#c8a04a' : '#7a3c18';
      c.beginPath(); kind === 1 ? c.ellipse(px, py, 7, 5, i, 0, 7) : c.ellipse(px, py, 15, 8, i, 0, 7); c.fill(); } c.restore(); }
  c.strokeStyle = 'rgba(255,220,180,.35)'; c.lineWidth = 5; c.beginPath(); c.ellipse(0, -252, 50, 12, 0, 0, 7); c.stroke();
  if (o.lid) { const lk = Math.min(1, o.lid); c.save(); c.translate(0, -262 - (1 - lk) * 160); c.globalAlpha = lk; c.fillStyle = '#9a958a'; c.beginPath(); c.ellipse(0, 0, 92, 26, 0, 0, 7); c.fill(); c.fillStyle = '#b8b2a4'; c.beginPath(); c.ellipse(0, -8, 80, 18, 0, 0, 7); c.fill(); c.restore(); }
  c.restore(); }
function tankS(x, y, s, k, t, o = {}) {   // a stainless-steel tank with a window: o.fill (the wine), o.level (window px from the top), o.bubbles, o.heat 0..1 (a red-hot jacket), o.bunches (whole bunches inside), o.gauge
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(30,30,40,.35)'; c.shadowBlur = 30; c.shadowOffsetY = 10;
  const g = c.createLinearGradient(-170, 0, 170, 0); g.addColorStop(0, '#7e8a94'); g.addColorStop(.35, '#f2f5f7'); g.addColorStop(.62, '#b6c0c8'); g.addColorStop(1, '#66707a'); c.fillStyle = g;
  c.beginPath(); c.moveTo(-165, -200); c.quadraticCurveTo(0, -310, 165, -200); c.lineTo(165, 262); c.quadraticCurveTo(0, 304, -165, 262); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = '#56606a'; [-124, 124].forEach((a) => c.fillRect(a - 11, 274, 22, 84));
  if (o.heat) { c.strokeStyle = `rgba(226,70,40,${.75 * o.heat})`; c.lineWidth = 12; for (let i = 0; i < 7; i++) { c.beginPath(); c.moveTo(-165, -150 + i * 62); c.lineTo(165, -150 + i * 62); c.stroke(); } }
  const lv = o.level ?? 40; c.save(); rr(-112, -130, 224, 350, 32); c.clip(); c.fillStyle = 'rgba(40,46,52,.55)'; c.fillRect(-112, -130, 224, 350);
  if (o.fill) { c.fillStyle = o.fill; c.fillRect(-112, -130 + lv, 224, 360); }
  if (o.bunches) for (let i = 0; i < 6; i++) { c.save(); c.translate(-60 + (i % 3) * 60, 40 + Math.floor(i / 3) * 110 + Math.sin(t * 1.3 + i) * 4); c.scale(.42, .42); grapes(0, 0, 1, o.bunches, (i - 2.5) * .15, i); c.restore(); }
  if (o.bubbles) for (let i = 0; i < 28; i++) { const ph = (t * (.45 + (i % 5) * .11) + i * .37) % 1, bx = -92 + rnd(i) * 184, by = 214 - ph * (330 - lv);
    c.strokeStyle = `rgba(255,255,255,${.85 * (1 - ph * .5)})`; c.lineWidth = 3; c.beginPath(); c.arc(bx + Math.sin(t * 3 + i) * 5, by, 4 + (i % 4) * 1.6, 0, 7); c.stroke(); }
  c.restore(); c.strokeStyle = 'rgba(60,70,80,.7)'; c.lineWidth = 6; rr(-112, -130, 224, 350, 32); c.stroke();
  if (o.gauge) { disc(0, -214, 40, { bg: '#fffaf0', ring: '#9aa4ae' }); const an = -2.2 + (o.gauge === true ? .5 + .3 * Math.sin(t * 1.5) : o.gauge) * 2.6; c.strokeStyle = '#c0302a'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -214); c.lineTo(Math.cos(an) * 26, -214 + Math.sin(an) * 26); c.stroke(); }
  c.restore(); }
function tractor(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);   // a small farm tractor, facing left
  c.fillStyle = '#c23a2c'; rr(-160, -64, 214, 86, 16); c.fill(); rr(-36, -182, 118, 130, 14); c.fill(); c.fillStyle = '#cfe8f4'; rr(-18, -162, 82, 76, 8); c.fill();
  c.fillStyle = '#4a4a4a'; c.fillRect(-132, -118, 18, 58); c.fillStyle = '#262626'; c.beginPath(); c.arc(40, 40, 84, 0, 7); c.fill(); c.beginPath(); c.arc(-124, 58, 52, 0, 7); c.fill();
  c.fillStyle = '#e8b83a'; c.beginPath(); c.arc(40, 40, 36, 0, 7); c.fill(); c.beginPath(); c.arc(-124, 58, 22, 0, 7); c.fill(); c.restore(); }
function clapper(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);   // a film clapperboard that snaps now and then
  c.shadowColor = 'rgba(0,0,0,.35)'; c.shadowBlur = 24; c.shadowOffsetY = 8; c.fillStyle = '#262626'; rr(-180, -60, 360, 240, 16); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 4; [[-160, 30, 160, 30], [-160, 100, 160, 100], [0, 30, 0, 160]].forEach(([a, b, cc, d]) => { c.beginPath(); c.moveTo(a, b); c.lineTo(cc, d); c.stroke(); });
  const stripes = () => { c.fillStyle = '#fff'; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(-170 + i * 68, 0); c.lineTo(-138 + i * 68, -56); c.lineTo(-108 + i * 68, -56); c.lineTo(-140 + i * 68, 0); c.closePath(); c.fill(); } };
  c.save(); rr(-180, -60, 360, 58, 10); c.clip(); c.translate(0, -2); c.fillStyle = '#262626'; c.fillRect(-180, -60, 360, 60); stripes(); c.restore();
  const an = -.55 * Math.pow(Math.max(0, Math.sin(t * 2.2)), 4); c.save(); c.translate(-180, -64); c.rotate(an); c.translate(180, 0); c.fillStyle = '#262626'; rr(-180, -58, 360, 56, 10); c.fill(); c.save(); rr(-180, -58, 360, 56, 10); c.clip(); c.translate(0, -2); stripes(); c.restore(); c.restore();
  c.restore(); }
function thermoM(x, y, s, k, level, col = '#d0302a') { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);   // a thermometer; level 0..1
  c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 16; c.fillStyle = '#fffaf0'; rr(-36, -236, 72, 310, 36); c.fill(); c.beginPath(); c.arc(0, 92, 64, 0, 7); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = col; c.beginPath(); c.arc(0, 92, 46, 0, 7); c.fill(); const top = 56 - 262 * Math.max(0, Math.min(1, level)); rr(-15, top, 30, 100 - top, 15); c.fill();
  c.strokeStyle = 'rgba(60,40,20,.5)'; c.lineWidth = 4; for (let i = 0; i < 8; i++) { const yy = 36 - i * 32; c.beginPath(); c.moveTo(20, yy); c.lineTo(32, yy); c.stroke(); } c.restore(); }
/* ---------- Dom Pérignon, phylloxera, dark bottles, roses in vineyards, body (Dec 2026) ---------- */
Object.assign(ARO, {
  cabbage(x, y, r) { c.save(); c.translate(x, y + r * .05); const s = r / 90; c.scale(s, s);
    [[-46, 18, '#9cc06a'], [46, 18, '#9cc06a'], [0, 34, '#86ae56'], [-30, -20, '#b6d488'], [30, -20, '#b6d488'], [0, -6, '#cfe4a6']].forEach(([a, b, col]) => { c.fillStyle = col; c.beginPath(); c.ellipse(a, b, 52, 46, a / 90, 0, 7); c.fill(); });
    c.strokeStyle = 'rgba(70,110,40,.55)'; c.lineWidth = 4; for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(0, 30); c.quadraticCurveTo(i * 18, -10, i * 34, -40); c.stroke(); } c.restore(); },
  cardboard(x, y, r) { c.save(); c.translate(x, y + r * .1); const s = r / 90; c.scale(s, s); c.fillStyle = '#c89a5a'; c.beginPath(); c.moveTo(-70, -20); c.lineTo(0, -50); c.lineTo(70, -20); c.lineTo(70, 50); c.lineTo(0, 80); c.lineTo(-70, 50); c.closePath(); c.fill();
    c.fillStyle = '#b0844a'; c.beginPath(); c.moveTo(0, -50); c.lineTo(70, -20); c.lineTo(70, 50); c.lineTo(0, 80); c.closePath(); c.fill(); c.strokeStyle = '#8a6234'; c.lineWidth = 3; c.beginPath(); c.moveTo(-70, -20); c.lineTo(0, 10); c.lineTo(70, -20); c.moveTo(0, 10); c.lineTo(0, 80); c.stroke();
    c.fillStyle = 'rgba(90,120,160,.35)'; c.beginPath(); c.ellipse(-30, 30, 22, 14, .4, 0, 7); c.fill(); c.beginPath(); c.ellipse(34, 44, 16, 10, -.3, 0, 7); c.fill(); c.restore(); },
});
