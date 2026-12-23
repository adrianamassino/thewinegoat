/* Shared drawing kit for the footage + drawings reels (Dec 2026, from the Malbec reel): timing on spoken words, the paper look,
   labels and titles, the spoken captions, small pictures (grapes, glasses, flags, pins, weather, mountains, hourglass),
   map helpers, the "did you know?" and ending screens, and the shot machine with its dissolves.
   A topic that uses it says so in a comment ("uses kit.js"): render.js then loads this file before the topic, which sets
   KIT.CO (its scenes in order), SH (its shots) and, if it wants, KIT.askGoat (an image key) and KIT.overlay(t, dark). */
'use strict';
const KIT = { CO: [], askGoat: 'gRed', overlay: null, noCaps: [] };   // noCaps: scenes without the spoken captions
const BIG = 1e5; let CE = {};
function kitScenes(CO) { KIT.CO = CO; CO.forEach((s) => { if (!(s in S)) S[s] = BIG; });
  CE = {}; CO.forEach((s, i) => { if (S[s] >= BIG) { CE[s] = BIG; return; } const nx = CO.slice(i + 1).map((x) => S[x]).filter((v) => v < BIG); CE[s] = nx.length ? Math.min(...nx) : TL.dur; }); }
const LN = (scene, n = 0) => TL.lines.filter((l) => l.scene === scene)[n];
const LI = (scene, n = 0) => TL.lines.indexOf(LN(scene, n));
const LNt = (scene, n = 0) => { const l = LN(scene, n); return l ? l.t : BIG; };
const ANC = TL.anchors || {}, nw = (w) => w.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
function wordT(li, word, frac) { const l = TL.lines[li]; if (!l) return BIG; const words = l.text.split(' ');
  const a = ANC[l.scene + ':' + word] ?? ANC[word]; if (typeof a === 'number') return l.t + a * l.d; if (a) word = nw(a);
  const i = words.findIndex((w) => nw(w) === word);
  if (i < 0) return l.t + frac * l.d;
  const wt = words.map((w) => w.length + (/[,:.?]$/.test(w) ? 3 : 0) + 1.5), tot = wt.reduce((a, b) => a + b, 0);
  return l.t + wt.slice(0, i).reduce((a, b) => a + b, 0) / tot * l.d; }
const K = { paper: '#f6ecd4', paper2: '#ead7aa', ink: '#33240f', bronze: '#7a5320', gold: '#b8862b', goldL: '#e9c979', foam: '#fffaf0',
  wine: '#5e1230', wineL: '#8c2a4f', violet: '#5b2a7a', violetL: '#8b5bb0', sea: '#d6e4e3', seaD: '#b8cfcf', land: '#f6ead0', land2: '#ece0c4',
  border: '#b49a6c', river: '#3f7fa6', fr1: '#2b4a9b', fr3: '#c8303f', ar1: '#74acdf', sun: '#e9a92f', ice: '#cfe8f7', amber: '#d9a23a', amberD: '#a8661c' };
window.ready = (async (prev) => { await prev;
  const load = (k, src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => { IMG[k] = i; ok(); }; i.onerror = () => no(new Error(src)); i.src = src; });
  await Promise.all([load('wmd', 'img/wordmark.webp')]); return true; })(window.ready);
function kitLoad(list) {   // [[key, src], ...]: images, or scripts (.js) a topic needs before its first frame
  window.ready = (async (prev) => { await prev;
    const one = ([k, src]) => new Promise((ok, no) => { if (src.endsWith('.js')) { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(new Error(src)); document.head.appendChild(s); return; }
      const i = new Image(); i.onload = () => { IMG[k] = i; ok(); }; i.onerror = () => no(new Error(src)); i.src = src; });
    await Promise.all(list.map(one)); if (KIT.after) KIT.after(); return true; })(window.ready); }
/* ---------- look ---------- */
function bgPaper(t, warm = 0) {
  const g = c.createRadialGradient(540, 820, 80, 540, 900, 1300); g.addColorStop(0, '#fbf3df'); g.addColorStop(.5, K.paper); g.addColorStop(.85, K.paper2); g.addColorStop(1, '#d9bd82');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  if (warm > 0) { c.fillStyle = `rgba(140,42,79,${.08 * warm})`; c.fillRect(0, 0, W, H); }
  c.save(); c.globalAlpha = .35; const lg = c.createLinearGradient(0, 0, W, H); lg.addColorStop(0, 'rgba(255,255,255,.7)'); lg.addColorStop(.5, 'rgba(255,255,255,0)'); c.fillStyle = lg; c.fillRect(0, 0, W, H); c.restore();
  for (let i = 0; i < 26; i++) { const sp = 10 + rnd(i) * 22, y = H - ((t * sp + rnd(i * 3) * H) % H), x = rnd(i * 7) * W + Math.sin(t * .5 + i) * 20, r = 4 + rnd(i * 5) * 6;   // a few drifting grapes, barely there
    c.fillStyle = `rgba(94,18,48,${.05 + .05 * rnd(i * 2)})`; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); } }
function topShade(a) { const g = c.createLinearGradient(0, 0, 0, 760); g.addColorStop(0, `rgba(15,6,8,${a})`); g.addColorStop(1, 'rgba(15,6,8,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 760); }
function bottomShade(a) { const g = c.createLinearGradient(0, 1250, 0, H); g.addColorStop(0, 'rgba(15,6,8,0)'); g.addColorStop(1, `rgba(15,6,8,${a})`); c.fillStyle = g; c.fillRect(0, 1250, W, H - 1250); }
function brandX(dark, a = 1) { if (a <= 0) return; const im = IMG.logo; c.save(); c.globalAlpha = Math.min(1, a); if (dark) { c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 18; }
  c.drawImage(im, 64, 150, 96, 96 * im.height / im.width); const wm = dark ? IMG.wm : IMG.wmd, wh = 92; c.drawImage(wm, 170, 204 - wh / 2, wh * wm.width / wm.height, wh); c.restore(); }
function disc(x, y, r, o = {}) { if (!(r > 0)) return; c.save(); c.shadowColor = 'rgba(40,25,5,.38)'; c.shadowBlur = 34; c.shadowOffsetY = 10; c.fillStyle = o.bg || 'rgba(251,246,232,.97)';
  c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = o.ring || K.goldL; c.lineWidth = 8; c.beginPath(); c.arc(x, y, Math.max(0, r - 14), 0, 7); c.stroke(); c.restore(); }
function sparkle(x, y, k, n = 9, r0 = 40, col = '#d9a93a') { if (k <= 0 || k >= 1) return; c.save(); c.fillStyle = col; c.globalAlpha = 1 - k;
  for (let i = 0; i < n; i++) { const an = i / n * 7 + .3, r = r0 + out(k) * 70, yy = y + Math.sin(an) * r; if (yy > 1500 && yy < 1680) continue;   /* never over the subtitle line */
    c.beginPath(); c.arc(x + Math.cos(an) * r, yy, 7 * (1 - k) + 2, 0, 7); c.fill(); } c.restore(); }
function img(im, x, y, w, k, rot = 0) { if (k <= 0 || !im) return; c.save(); c.translate(x, y); c.scale(k, k); c.rotate(rot); c.drawImage(im, -w / 2, -w / 2 * im.height / im.width, w, w * im.height / im.width); c.restore(); }
/* a label pill: dark (places, the key word) or light (facts) */
function tag(s, x, y, k, dark, size = 40, fill) { if (k <= 0 || !s) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.font = `800 ${size}px "DM Sans"`; const w = c.measureText(s).width + size * 1.2, h = size * 1.6;
  c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 14; c.shadowOffsetY = 5; rr(-w / 2, -h / 2, w, h, h / 2); c.fillStyle = fill || (dark ? K.wine : K.foam); c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = K.gold; c.lineWidth = 4; c.stroke();
  txt(s, 0, 2, size, { w: 800, col: dark ? K.foam : K.bronze }); c.restore(); }
function title2(a, b, y, k, dark, size = 104) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k * 1.5); c.translate(540, y); const z = .94 + .06 * Math.min(k, 1); c.scale(z, z);
  if (dark) { c.shadowColor = 'rgba(10,4,6,.85)'; c.shadowBlur = 30; c.shadowOffsetY = 4; } else { c.shadowColor = 'rgba(255,250,235,.95)'; c.shadowBlur = 22; }
  fitTxt(a, 0, -size * .55, size, 960, { serif: true, w: 800, col: dark ? K.foam : K.ink }); if (b) fitTxt(b, 0, size * .62, size, 960, { serif: true, w: 800, col: dark ? '#f3d488' : K.wine }); c.restore(); }
function capsLight(t, dark) {   // the spoken words, a few at a time; the current word in gold
  const l = TL.lines.find((x) => t >= x.t - .05 && t < x.t + x.d + .18); if (!l || l.scene === 'end' || l.scene === 'ask' || l.i === 0 || (KIT.noCaps || []).includes(l.scene)) return;
  const words = l.text.split(' '), wt = words.map((w) => w.length + (/[,:.?]$/.test(w) ? 3 : 0) + 1.5), tot = wt.reduce((a, b) => a + b, 0);
  let acc = 0; const st = wt.map((x) => { const s = acc; acc += x; return l.t + (s / tot) * l.d; });
  const chunks = []; let cur = [];
  const wl = (w) => [...w].reduce((a, ch) => a + (/[　-鿿가-힯＀-￯]/.test(ch) ? 1.7 : 1), 0);
  words.forEach((w, i) => { const len = cur.reduce((a, j) => a + wl(words[j]) + 1, 0); if (cur.length && (len + wl(w) > 17 || cur.length >= 3)) { chunks.push(cur); cur = []; } cur.push(i); if (/[,:.?、。，！？!»]$/.test(w)) { chunks.push(cur); cur = []; } });
  if (cur.length) chunks.push(cur);
  let act = 0; st.forEach((s, i) => { if (t >= s) act = i; });
  const ch = chunks.find((g) => g.includes(act)), k = pop(t, st[ch[0]], .22);
  c.save(); c.translate(540, 1600); const sc = .92 + .08 * Math.min(k, 1.05); c.scale(sc, sc);
  let size = 80; c.font = `800 ${size}px "DM Sans"`; const up = ch.map((i) => words[i]); let ws = up.map((w) => c.measureText(w).width); const sp = 26; let tw = ws.reduce((a, b) => a + b, 0) + sp * (ch.length - 1);
  if (tw > 980) { size *= 980 / tw; c.font = `800 ${size}px "DM Sans"`; ws = up.map((w) => c.measureText(w).width); tw = ws.reduce((a, b) => a + b, 0) + sp * (ch.length - 1); }
  if (dark) { c.shadowColor = 'rgba(15,6,8,.9)'; c.shadowBlur = 24; c.shadowOffsetY = 4; } else { c.shadowColor = 'rgba(255,250,235,.95)'; c.shadowBlur = 22; }
  const now = dark ? '#f3d488' : K.wineL, past = dark ? K.foam : K.ink, next = dark ? 'rgba(255,250,240,.5)' : 'rgba(51,36,15,.35)';
  let x = -tw / 2; ch.forEach((i, n) => { txt(up[n], x, 0, size, { al: 'left', w: 800, col: i === act ? now : (i < act ? past : next) }); x += ws[n] + sp; });
  c.restore(); }

/* ---------- small pictures ---------- */
function bunch(x, y, s, dark = true, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  c.strokeStyle = '#6b4a22'; c.lineWidth = 8; c.beginPath(); c.moveTo(0, -95); c.quadraticCurveTo(8, -120, 26, -130); c.stroke();
  c.fillStyle = '#6f9a4c'; c.beginPath(); c.ellipse(-34, -104, 34, 20, -.5, 0, 7); c.fill(); c.strokeStyle = '#4f7a34'; c.lineWidth = 3; c.beginPath(); c.moveTo(-60, -96); c.lineTo(-10, -110); c.stroke();
  const rows = [5, 5, 4, 4, 3, 2, 1]; let yy = -80;
  rows.forEach((n) => { for (let i = 0; i < n; i++) { const xx = (i - (n - 1) / 2) * 30; const g = c.createRadialGradient(xx - 6, yy - 6, 2, xx, yy, 17);
    g.addColorStop(0, dark ? '#8a5aa8' : '#c48aa6'); g.addColorStop(1, dark ? '#2a1238' : '#6b2a4a'); c.fillStyle = g; c.beginPath(); c.arc(xx, yy, 16, 0, 7); c.fill();
    c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.arc(xx - 6, yy - 6, 4, 0, 7); c.fill(); } yy += 25; });
  c.restore(); }
function glass(x, y, s, col, col2, f = 1, t = 0) {   // a red-wine glass; col: the wine at the rim, col2: in the core
  c.save(); c.translate(x, y); c.scale(s, s);
  const bowl = () => { c.beginPath(); c.moveTo(-110, -230); c.bezierCurveTo(-128, -60, -86, 40, 0, 52); c.bezierCurveTo(86, 40, 128, -60, 110, -230); c.closePath(); };
  c.fillStyle = 'rgba(40,20,10,.16)'; c.beginPath(); c.ellipse(0, 262, 112, 18, 0, 0, 7); c.fill();
  c.save(); bowl(); c.clip(); c.fillStyle = 'rgba(255,255,255,.38)'; c.fillRect(-140, -240, 280, 300);
  const top = lerp(52, -96, f), wob = Math.sin(t * 2.4) * 3;
  const g = c.createRadialGradient(0, -20, 10, 0, -10, 140); g.addColorStop(0, col2); g.addColorStop(.75, col2); g.addColorStop(1, col);
  c.fillStyle = g; c.beginPath(); c.moveTo(-140, top + wob); c.quadraticCurveTo(0, top - wob, 140, top + wob); c.lineTo(140, 60); c.lineTo(-140, 60); c.closePath(); c.fill();
  c.fillStyle = col; c.globalAlpha = .9; c.beginPath(); c.ellipse(0, top, 104, 12, 0, 0, 7); c.fill(); c.globalAlpha = 1;
  c.restore();
  bowl(); c.strokeStyle = 'rgba(90,60,30,.7)'; c.lineWidth = 6; c.stroke();
  c.fillStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.ellipse(-62, -110, 10, 52, .12, 0, 7); c.fill();
  c.strokeStyle = 'rgba(90,60,30,.7)'; c.lineWidth = 10; c.beginPath(); c.moveTo(0, 52); c.lineTo(0, 250); c.stroke();
  c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(0, 256, 96, 16, 0, 0, 7); c.fill(); c.strokeStyle = 'rgba(90,60,30,.6)'; c.lineWidth = 5; c.stroke();
  c.restore(); }
function flagFR(x, y, w, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); const h = w * .66; c.shadowColor = 'rgba(0,0,0,.3)'; c.shadowBlur = 10; c.shadowOffsetY = 3;
  rr(-w / 2, -h / 2, w, h, 8); c.fillStyle = '#fff'; c.fill(); c.shadowColor = 'transparent'; c.save(); rr(-w / 2, -h / 2, w, h, 8); c.clip();
  c.fillStyle = K.fr1; c.fillRect(-w / 2, -h / 2, w / 3, h); c.fillStyle = K.fr3; c.fillRect(w / 6, -h / 2, w / 3, h); c.restore(); c.restore(); }
function flagAR(x, y, w, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); const h = w * .64; c.shadowColor = 'rgba(0,0,0,.3)'; c.shadowBlur = 10; c.shadowOffsetY = 3;
  rr(-w / 2, -h / 2, w, h, 8); c.fillStyle = '#fff'; c.fill(); c.shadowColor = 'transparent'; c.save(); rr(-w / 2, -h / 2, w, h, 8); c.clip();
  c.fillStyle = K.ar1; c.fillRect(-w / 2, -h / 2, w, h / 3); c.fillRect(-w / 2, h / 6, w, h / 3);
  c.fillStyle = '#f6b40e'; c.beginPath(); c.arc(0, 0, h * .11, 0, 7); c.fill(); c.restore(); c.restore(); }
function pin(x, y, k, col = K.wine) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.1); c.scale(z, z);
  c.fillStyle = 'rgba(30,10,10,.25)'; c.beginPath(); c.ellipse(0, 4, 16, 6, 0, 0, 7); c.fill();
  c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-30, -36, -26, -70, 0, -70); c.bezierCurveTo(26, -70, 30, -36, 0, 0); c.fill();
  c.strokeStyle = K.foam; c.lineWidth = 4; c.stroke(); c.fillStyle = K.foam; c.beginPath(); c.arc(0, -46, 10, 0, 7); c.fill(); c.restore(); }
function smooth(pts, closed) { const n = pts.length; c.beginPath(); if (!n) return;
  const P = (i) => pts[closed ? (i + n) % n : Math.max(0, Math.min(n - 1, i))];
  c.moveTo(P(0)[0], P(0)[1]);
  for (let i = 0; i < (closed ? n : n - 1); i++) { const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    c.bezierCurveTo(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]); }
  if (closed) c.closePath(); }
function partial(pts, k) { if (k >= 1) return pts; if (k <= 0) return [pts[0]]; const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); tot += d; }
  let left = tot * k; const o = [pts[0]]; for (let i = 1; i < pts.length; i++) { if (left >= L[i - 1]) { o.push(pts[i]); left -= L[i - 1]; } else { const f = left / L[i - 1]; o.push([lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)]); break; } } return o; }
function along(pts, k) { const q = partial(pts, cl(k)); const a = q[q.length - 1], b = q[Math.max(0, q.length - 2)]; return { x: a[0], y: a[1], an: Math.atan2(a[1] - b[1], a[0] - b[0]) }; }
function boat(x, y, s, an, sail) { c.save(); c.translate(x, y); c.scale(s, s);   // a barge on the river, a sailing ship at sea
  c.fillStyle = 'rgba(20,30,40,.25)'; c.beginPath(); c.ellipse(0, 10, 40, 8, 0, 0, 7); c.fill();
  c.fillStyle = '#6b3f1c'; c.beginPath(); c.moveTo(-40, -4); c.lineTo(40, -4); c.lineTo(28, 12); c.lineTo(-28, 12); c.closePath(); c.fill();
  if (sail) { c.strokeStyle = '#4a2a10'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, -4); c.lineTo(0, -62); c.stroke(); c.fillStyle = K.foam; c.beginPath(); c.moveTo(3, -58); c.quadraticCurveTo(34, -34, 3, -10); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(-3, -54); c.quadraticCurveTo(-26, -34, -3, -14); c.closePath(); c.fill(); c.strokeStyle = 'rgba(120,90,50,.6)'; c.lineWidth = 2; c.stroke(); }
  else { for (let i = 0; i < 3; i++) { c.fillStyle = '#8a5428'; c.beginPath(); c.ellipse(-22 + i * 22, -14, 10, 11, 0, 0, 7); c.fill(); c.strokeStyle = '#4a2a10'; c.lineWidth = 2; c.stroke(); } }
  c.restore(); }
function snowflake(x, y, r, a = 1, col = '#fff') { c.save(); c.translate(x, y); c.globalAlpha = a; c.strokeStyle = col; c.lineWidth = Math.max(2, r / 8); c.lineCap = 'round';
  for (let i = 0; i < 3; i++) { c.save(); c.rotate(i * Math.PI / 3); c.beginPath(); c.moveTo(0, -r); c.lineTo(0, r); c.moveTo(-r * .28, -r * .72); c.lineTo(0, -r * .44); c.lineTo(r * .28, -r * .72); c.moveTo(-r * .28, r * .72); c.lineTo(0, r * .44); c.lineTo(r * .28, r * .72); c.stroke(); c.restore(); }
  c.restore(); }
function sun(x, y, r, t) { c.save(); c.translate(x, y); c.fillStyle = K.sun; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.strokeStyle = K.sun; c.lineWidth = 6; c.lineCap = 'round';
  for (let i = 0; i < 10; i++) { const an = i / 10 * 7 + t * .4; c.beginPath(); c.moveTo(Math.cos(an) * (r + 10), Math.sin(an) * (r + 10)); c.lineTo(Math.cos(an) * (r + 26), Math.sin(an) * (r + 26)); c.stroke(); } c.restore(); }
function moon(x, y, r) { c.save(); c.translate(x, y); c.beginPath(); c.arc(0, 0, r, 0, 7); c.clip(); c.beginPath(); c.arc(0, 0, r, 0, Math.PI * 2, false); c.moveTo(r * 1.3, -r * .3); c.arc(r * .45, -r * .3, r * .85, 0, Math.PI * 2, true); c.fillStyle = '#f1e7c4'; c.fill('nonzero'); c.restore(); }   // a crescent, cut without erasing what lies behind it
function cloud(x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#9aa7b0';
  [[-40, 0, 34], [0, -18, 42], [42, 0, 32], [10, 10, 34]].forEach(([a, b, r]) => { c.beginPath(); c.arc(a, b, r, 0, 7); c.fill(); });
  c.strokeStyle = '#5f86a8'; c.lineWidth = 6; c.lineCap = 'round'; for (let i = 0; i < 4; i++) { const yy = 46 + ((t * 120 + i * 22) % 50); c.beginPath(); c.moveTo(-36 + i * 24, yy); c.lineTo(-44 + i * 24, yy + 16); c.stroke(); } c.restore(); }
function mountains(x, y, s, snow = true) { c.save(); c.translate(x, y); c.scale(s, s);
  [[-70, 0, 120, '#7d6a5a'], [40, 0, 150, '#6a5848'], [130, 0, 100, '#86735f']].forEach(([mx, my, h, col]) => { c.fillStyle = col; c.beginPath(); c.moveTo(mx - h * .8, my); c.lineTo(mx, my - h); c.lineTo(mx + h * .8, my); c.closePath(); c.fill();
    if (snow) { c.fillStyle = '#fbfaf6'; c.beginPath(); c.moveTo(mx - h * .27, my - h * .66); c.lineTo(mx, my - h); c.lineTo(mx + h * .27, my - h * .66); c.lineTo(mx + h * .1, my - h * .72); c.lineTo(mx, my - h * .64); c.lineTo(mx - h * .1, my - h * .72); c.closePath(); c.fill(); } });
  c.restore(); }
function helix(x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s); c.lineWidth = 6; c.lineCap = 'round';
  for (let i = 0; i < 9; i++) { const yy = -64 + i * 16, a = Math.sin(i * .8 + t * 2) * 30; c.strokeStyle = 'rgba(122,83,32,.45)'; c.beginPath(); c.moveTo(-a, yy); c.lineTo(a, yy); c.stroke(); }
  for (const sg of [1, -1]) { c.strokeStyle = sg > 0 ? K.wine : K.gold; c.beginPath(); for (let i = 0; i <= 40; i++) { const yy = -70 + i * 3.5, xx = sg * Math.sin(i * .2 * 1.8 + t * 2) * 30; i ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); }
  c.restore(); }
function hourglass(x, y, s, k) { c.save(); c.translate(x, y); c.scale(s, s); const w = 70, h = 92;
  const gl = () => { c.beginPath(); c.moveTo(-w, -h); c.lineTo(w, -h); c.bezierCurveTo(w, -h * .3, 14, -16, 12, 0); c.bezierCurveTo(14, 16, w, h * .3, w, h); c.lineTo(-w, h);
    c.bezierCurveTo(-w, h * .3, -14, 16, -12, 0); c.bezierCurveTo(-14, -16, -w, -h * .3, -w, -h); c.closePath(); };
  gl(); c.fillStyle = 'rgba(255,255,255,.6)'; c.fill(); c.save(); gl(); c.clip(); c.fillStyle = K.wineL;
  const topH = (1 - k) * (h - 10); if (topH > 1) c.fillRect(-w, -topH, 2 * w, topH);
  const bh = k * (h - 12); c.beginPath(); c.moveTo(-w, h); c.lineTo(-w, h - bh * .5); c.quadraticCurveTo(0, h - bh * 1.5, w, h - bh * .5); c.lineTo(w, h); c.closePath(); c.fill(); c.restore();
  gl(); c.strokeStyle = K.bronze; c.lineWidth = 8; c.lineJoin = 'round'; c.stroke(); c.fillStyle = K.bronze; rr(-w - 16, -h - 24, 2 * w + 32, 20, 8); c.fill(); rr(-w - 16, h + 4, 2 * w + 32, 20, 8); c.fill(); c.restore(); }

/* ---------- maps ---------- */
function cam(cx, cy, s) { c.translate(540, 880); c.scale(s, s); c.translate(-cx, -cy); }   // map point (cx, cy) at screen (540, 880), s screen px per map unit
function sea(dark) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, dark ? '#c4d8d8' : '#dce8e6'); g.addColorStop(1, dark ? '#a9c3c4' : '#c7dad8'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.globalAlpha = .18; c.strokeStyle = '#ffffff'; c.lineWidth = 2; for (let i = 0; i < 22; i++) { const y = 80 + i * 86; c.beginPath(); for (let x = 0; x <= W; x += 30) { const yy = y + Math.sin(x * .02 + i) * 6; x ? c.lineTo(x, yy) : c.moveTo(x, yy); } c.stroke(); } c.restore(); }
function mapTitle(s, k, y = 330) { if (k <= 0) return; tag(s, 540, y, k, true, 48); }
function vignette() { const g = c.createRadialGradient(540, 900, 500, 540, 900, 1250); g.addColorStop(0, 'rgba(60,30,10,0)'); g.addColorStop(1, 'rgba(60,30,10,.28)'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function riverLine(pts, k, s, w = 5) { if (k <= 0 || !pts.length) return; const q = partial(pts, k); c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
  smooth(q, false); c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = (w + 4) / s; c.stroke(); smooth(q, false); c.strokeStyle = K.river; c.lineWidth = w / s; c.stroke(); c.restore(); }
function goldRoute(pts, k, s, w = 9) { if (k <= 0) return; const q = partial(pts, k); c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
  smooth(q, false); c.strokeStyle = 'rgba(255,248,230,.95)'; c.lineWidth = (w + 7) / s; c.stroke();
  smooth(q, false); c.strokeStyle = K.gold; c.lineWidth = w / s; c.setLineDash([22 / s, 14 / s]); c.lineDashOffset = -NOW * 60 / s; c.stroke(); c.setLineDash([]); c.restore(); }
function atMap(x, y, s, cx, cy) { return [540 + (x - cx) * s, 880 + (y - cy) * s]; }   // a map point on screen, for labels drawn at screen size

function shAsk(t) { const a = S.ask, cm = LN('ask', 1); bgPaper(t, .4);
  const k = pop(t, a + .05, .4); c.save(); c.translate(540, 470); c.scale(k, k); fitTxt(TX.ask1, 0, -90, 170, 960, { serif: true, w: 800, col: K.ink }); fitTxt(TX.ask2, 0, 90, 170, 960, { serif: true, w: 800, col: K.wine }); c.restore();
  img(IMG[KIT.askGoat], 540, 1100, 430, pop(t, a + .35, .45), Math.sin(t * 2.5) * .03);
  if (cm) { const ck = pop(t, cm.t, .35); if (ck > 0) { c.save(); c.translate(540, 1440 + Math.sin(t * 6) * 5); c.scale(ck, ck); c.font = '700 54px "DM Sans"'; const w = c.measureText(TX.comment).width + 70, h = 96;
    c.shadowColor = 'rgba(80,50,10,.25)'; c.shadowBlur = 18; c.shadowOffsetY = 6; rr(-w / 2, -h / 2, w, h, h / 2); c.fillStyle = K.wine; c.fill(); c.shadowColor = 'transparent'; txt(TX.comment, 0, 2, 54, { w: 700, col: K.foam }); c.restore(); } } }
/* the ending keeps the brand's screens (logo, exam training, learning wine, where to find it) */
function shEnd(t) {
  const a = S.end, u = t - a, l = LN('end', 0), T1 = l.t + l.d * .2, T2 = l.t + l.d * .58, T3 = l.t + l.d + .15; bgPaper(t, .25);
  const logo = (x, y, w, k) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.fillStyle = K.foam; c.beginPath(); c.arc(0, w * .02, w * .64, 0, 7); c.fill(); c.strokeStyle = K.goldL; c.lineWidth = 6; c.stroke();
    const im = IMG.logo; c.drawImage(im, -w / 2, -w / 2 * im.height / im.width + 6, w, w * im.height / im.width); c.restore(); };
  const word = (y, ww, k) => { if (k <= 0) return; c.save(); c.translate(540, y); c.scale(k, k); const wm = IMG.wmd; c.drawImage(wm, -ww / 2, -ww / 2 * wm.height / wm.width, ww, ww * wm.height / wm.width); c.restore(); };
  if (t < T1) { logo(540, 660, 560, pop(t, a + .05, .5)); word(1220, 760, pop(t, a + .35, .4)); return; }
  if (t < T3) { const n = t < T2 ? 0 : 1, t0 = n ? T2 : T1, k = pop(t, t0, .4), bg = n ? K.wine : K.foam, col = n ? K.foam : K.ink;
    logo(540, 330, 190, 1);
    c.save(); c.translate(540, 900); c.scale(k, k); c.shadowColor = 'rgba(80,50,10,.3)'; c.shadowBlur = 40; c.shadowOffsetY = 16; rr(-440, -330, 880, 660, 56); c.fillStyle = bg; c.fill(); c.shadowColor = 'transparent';
    c.save(); c.translate(0, -170); c.scale(2.3, 2.3); doorIcon(n, col); c.restore();
    fitTxt(n ? TX.door2 : TX.door1, 0, 70, 96, 780, { serif: true, w: 800, col }); fitTxt(n ? TX.door2s : TX.door1s, 0, 190, 56, 780, { w: 500, col }); c.restore();
    for (let dd = 0; dd < 2; dd++) { c.fillStyle = dd === n ? K.ink : 'rgba(51,36,15,.3)'; c.beginPath(); c.arc(520 + dd * 40, 1330, 10, 0, 7); c.fill(); }
    return; }
  logo(540, 470, 330, pop(t, T3, .4)); word(830, 520, pop(t, T3 + .1, .4));
  const uk = pop(t, T3 + .25, .4), pu = 1 + .025 * Math.sin(u * 5); c.save(); c.translate(540, 1110); c.scale(uk * pu, uk * pu); rr(-420, -72, 840, 144, 72); c.fillStyle = K.ink; c.fill(); fitTxt(TX.url, 0, 5, 70, 760, { w: 800, col: K.goldL }); c.restore();
  badge(310, 1330, pop(t, T3 + .5, .4), TX.soon, 'App Store', false); badge(770, 1330, pop(t, T3 + .65, .4), TX.soon, 'Google Play', true);
}

let SH = []; const XF = .24, OFF = document.createElement('canvas'), OFF2 = document.createElement('canvas'); OFF.width = OFF2.width = W; OFF.height = OFF2.height = H;
const oc = OFF.getContext('2d'), oc2 = OFF2.getContext('2d');
function drawShots(t) { let i = 0; SH.forEach((s, j) => { if (t >= s[0]) i = j; });
  const k = i ? seg(t, SH[i][0], SH[i][0] + XF) : 1;
  if (k < 1) { const A = SH[i - 1], B = SH[i];
    A[1](t); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; oc.clearRect(0, 0, W, H); oc.drawImage(cv, 0, 0); c.clearRect(0, 0, W, H);
    B[1](t); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1;
    if (A[3] && B[3]) { c.save(); c.globalAlpha = 1 - io(k); c.drawImage(OFF, 0, 0); c.restore(); }   // paper over paper: no dip through the footage
    else { oc2.clearRect(0, 0, W, H); oc2.drawImage(cv, 0, 0); c.clearRect(0, 0, W, H); c.save(); c.globalAlpha = 1 - io(k); c.drawImage(OFF, 0, 0); c.globalAlpha = io(k); c.drawImage(OFF2, 0, 0); c.restore(); } }
  else SH[i][1](t);
  return (k < .5 ? SH[i - 1][2] : SH[i][2]) === 1; }
window.draw = function (t) {
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); NOW = t;
  const dark = drawShots(t);
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1;
  if (t < S.ask) brandX(dark, 1); if (KIT.overlay) KIT.overlay(t, dark);
  capsLight(t, dark);
  const fin = seg(t, 0, .35); if (fin < 1) { c.fillStyle = `rgba(20,8,10,${1 - fin})`; c.fillRect(0, 0, W, H); }
};
/* ---------- openers: something on screen from the first word of a scene ---------- */
function qmark(x, y, r, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); disc(0, 0, r); txt('?', 0, r * .1, r * 1.35, { serif: true, w: 800, col: K.wine }); c.restore(); }
function slotQ(x, y, r, k, mark = '?') {   // an empty place, dashed, waiting for what the voice is about to name
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k) * .85; c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = 'rgba(255,250,238,.55)'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill();
  c.setLineDash([16, 12]); c.lineDashOffset = -NOW * 20; c.strokeStyle = K.gold; c.lineWidth = 5; c.stroke(); c.setLineDash([]); if (mark) txt(mark, 0, r * .12, r * .9, { serif: true, w: 800, col: K.gold }); c.restore(); }
function scrollTale(x, y, s, k, text) {   // an old scroll: a tale, a legend
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(60,35,10,.3)'; c.shadowBlur = 26; c.shadowOffsetY = 10;
  const g = c.createLinearGradient(0, -140, 0, 140); g.addColorStop(0, '#f6e7c4'); g.addColorStop(.5, '#fbf0d6'); g.addColorStop(1, '#ecd5a4'); c.fillStyle = g; rr(-330, -130, 660, 260, 10); c.fill(); c.shadowColor = 'transparent';
  for (const yy of [-150, 150]) { const h = c.createLinearGradient(0, yy - 26, 0, yy + 26); h.addColorStop(0, '#d9b97c'); h.addColorStop(.5, '#f3dfb1'); h.addColorStop(1, '#b8924e'); c.fillStyle = h; rr(-360, yy - 26, 720, 52, 26); c.fill(); }
  fitTxt(text, 0, 8, 84, 580, { serif: true, w: 800, col: K.ink }); c.restore(); }
