/* gx.js — the "Goat explains" look for reels (Dec 2026). A topic that uses it says so in a comment ("uses gx.js"): render.js
   then loads this file after champagne.js (whose helpers it builds on: c, W, H, TL, TX, IMG, seg, lerp, io, out, back, pop, rnd, rr).
   What it gives: the brand palette and type (Fraunces with a real italic), backgrounds with depth (plum, cream, gold, green,
   cellar), the goats as large die-cut stickers that sway, hop and enter with a bounce (the illustrations of
   tools/social/assets/goats-hd, upscaled from img/goats), speech bubbles, pills, ring stickers, kinetic headlines, karaoke
   captions in a pill placed above Instagram's own interface, a top bar (wordmark, course and level, progress), liquid and
   iris transitions, and a set of drawn objects with volume (butter, glasses, apple, milk, bacteria, molecule, switch…).
   Safe area: nothing essential above y = 250 or below y = 1500, nor at x > 930 in the lower third (Instagram buttons). */
'use strict';
const GX = (() => {
  const P = { cream: '#fdf8f3', paper: '#f8eee2', ink: '#2b1a20', wine: '#8c1d40', wine2: '#6e1532', plum: '#3e0f22', night: '#1d0613',
    gold: '#d4a23a', gold2: '#f3d58c', goldD: '#a87a1e', blush: '#fbe9ee', line: '#efe3d8', green: '#234a37', leaf: '#6f9a4c', butter: '#f7d657', lav: '#a98be0', lavD: '#7556bd' };
  const TAU = 6.2832, sin = Math.sin, cos = Math.cos;
  const ez = { spring: (k) => (k <= 0 ? 0 : k >= 1 ? 1 : 1 - Math.pow(2, -9 * k) * cos(k * 9.5)), outQ: (k) => 1 - Math.pow(1 - k, 4) };
  const st = (t, a, d = .4) => seg(t, a, a + d);                       // 0..1 from a over d seconds
  const spr = (t, a, d = .55) => ez.spring(st(t, a, d));              // springy 0..1 (overshoots a little)

  /* ---------- type ---------- */
  function font(size, o = {}) { c.font = `${o.it ? 'italic ' : ''}${o.w || (o.it ? 600 : 800)} ${size}px ${o.sans ? '"DM Sans"' : 'Fraunces'}`; try { c.letterSpacing = (o.ls || 0) + 'px'; } catch (e) { /* older Chromium */ } }
  function T(s, x, y, size, o = {}) {
    font(size, o); c.textAlign = o.al || 'center'; c.textBaseline = o.base || 'alphabetic';
    if (o.sh) { c.shadowColor = o.sh; c.shadowBlur = o.sb == null ? 26 : o.sb; c.shadowOffsetY = o.sy == null ? 6 : o.sy; }
    if (o.stroke) { c.lineJoin = 'round'; c.lineWidth = o.sw || 10; c.strokeStyle = o.stroke; c.strokeText(s, x, y); }
    c.fillStyle = o.col || P.ink; c.fillText(s, x, y); c.shadowColor = 'transparent'; c.shadowBlur = 0; c.shadowOffsetY = 0; try { c.letterSpacing = '0px'; } catch (e) { /* */ }
  }
  const TW = (s, size, o = {}) => { font(size, o); const w = c.measureText(s).width; try { c.letterSpacing = '0px'; } catch (e) { /* */ } return w; };
  const fit = (s, size, maxW, o = {}) => { const w = TW(s, size, o); return w > maxW ? size * maxW / w : size; };
  /* a headline line that rises out of a mask (k 0..1) */
  function rise(s, x, y, size, k, o = {}) { if (k <= 0) return; size = fit(s, size, o.max || 960, o); const e = ez.outQ(Math.min(1, k));
    c.save(); c.beginPath(); c.rect(0, y - size * 1.02, W, size * 1.36); c.clip(); c.globalAlpha = Math.min(1, k * 2.2); T(s, x, y + (1 - e) * size * 1.05, size, o); c.restore(); }
  /* a word that lands with a small overshoot */
  function slam(s, x, y, size, k, o = {}) { if (k <= 0) return; const e = ez.spring(Math.min(1, k)); c.save(); c.translate(x, y); const z = lerp(1.35, 1, e); c.scale(z, z); c.rotate((o.rot || 0) * e); c.globalAlpha = Math.min(1, k * 3); T(s, 0, 0, size, o); c.restore(); }

  /* ---------- small parts ---------- */
  function pill(s, x, y, k, o = {}) {       // a label: 'wine' (default), 'cream', 'gold', 'dark'
    if (k <= 0 || !s) return; const size = o.size || 44, kind = o.kind || 'wine'; font(size, { sans: true, w: 800 }); const w = c.measureText(s).width + size * 1.3, h = size * 1.75;
    c.save(); c.translate(x, y); const z = Math.min(k, 1.06); c.scale(z, z); c.rotate(o.rot || 0);
    c.shadowColor = 'rgba(30,8,16,.32)'; c.shadowBlur = 22; c.shadowOffsetY = 8; rr(-w / 2, -h / 2, w, h, h / 2);
    if (kind === 'wine') { const g = c.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2); g.addColorStop(0, P.wine); g.addColorStop(1, P.wine2); c.fillStyle = g; }
    else c.fillStyle = kind === 'gold' ? P.gold2 : kind === 'dark' ? 'rgba(29,6,19,.86)' : '#fffdf9';
    c.fill(); c.shadowColor = 'transparent'; if (kind !== 'gold') { c.strokeStyle = kind === 'cream' ? P.gold : 'rgba(243,213,140,.8)'; c.lineWidth = kind === 'cream' ? 4 : 3; c.stroke(); }
    T(s, 0, size * .35, size, { sans: true, w: 800, col: kind === 'wine' || kind === 'dark' ? '#fff8ee' : kind === 'gold' ? P.plum : P.wine2 }); c.restore();
  }
  function ringDisc(x, y, r, k, o = {}) {   // the cream disc with a gold ring that holds a picture
    if (k <= 0) return false; c.save(); c.translate(x, y); c.scale(k, k); c.rotate(o.rot || 0);
    c.shadowColor = 'rgba(30,8,16,.38)'; c.shadowBlur = 46; c.shadowOffsetY = 18; c.fillStyle = o.bg || '#fffaf3'; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill(); c.shadowColor = 'transparent';
    c.strokeStyle = o.ring || P.gold; c.lineWidth = o.lw || 10; c.beginPath(); c.arc(0, 0, r - (o.lw || 10) / 2, 0, TAU); c.stroke(); c.restore(); return true;
  }
  function bubbleSay(lines, x, y, k, o = {}) {   // speech bubble; (x, y) = tip of the tail
    if (k <= 0) return; const size = o.size || 54, ws = lines.map((s) => TW(s, size, { w: 600 })), w = Math.max(...ws) + size * 1.5, h = lines.length * size * 1.22 + size * .9, dir = o.dir || 1, up = 46;
    c.save(); c.translate(x, y); c.scale(k, k); c.rotate((o.rot || 0)); c.shadowColor = 'rgba(30,8,16,.3)'; c.shadowBlur = 30; c.shadowOffsetY = 10; c.fillStyle = '#fffdf9';
    const bx = dir > 0 ? -60 : -w + 60; rr(bx, -up - h, w, h, 40); c.fill(); c.beginPath(); c.moveTo(-22, -up - 2); c.lineTo(0, 0); c.lineTo(26, -up - 2); c.closePath(); c.fill(); c.shadowColor = 'transparent';
    lines.forEach((s, i) => T(s, bx + w / 2, -up - h + size * 1.15 + i * size * 1.22, size, { w: 600, col: o.col || P.plum })); c.restore();
  }
  function sparks(x, y, k, n = 10, r0 = 60, col = P.gold2) { if (k <= 0 || k >= 1) return; c.save(); c.fillStyle = col; c.globalAlpha = 1 - k;
    for (let i = 0; i < n; i++) { const an = i / n * TAU + .4, r = r0 + out(k) * 120, s = 16 * (1 - k) + 4; c.save(); c.translate(x + cos(an) * r, y + sin(an) * r); c.rotate(an);
      c.beginPath(); c.moveTo(0, -s); c.quadraticCurveTo(0, 0, s, 0); c.quadraticCurveTo(0, 0, 0, s); c.quadraticCurveTo(0, 0, -s, 0); c.quadraticCurveTo(0, 0, 0, -s); c.fill(); c.restore(); } c.restore(); }
  function star(x, y, s, a = 1, col = P.gold2) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.fillStyle = col; c.translate(x, y); c.beginPath(); c.moveTo(0, -s); c.quadraticCurveTo(0, 0, s, 0); c.quadraticCurveTo(0, 0, 0, s); c.quadraticCurveTo(0, 0, -s, 0); c.quadraticCurveTo(0, 0, 0, -s); c.fill(); c.restore(); }

  /* ---------- backgrounds ---------- */
  let GRAIN = null;
  function grain(a = .055) { if (!GRAIN) { GRAIN = new OffscreenCanvas(270, 480); const g = GRAIN.getContext('2d'), d = g.createImageData(270, 480); for (let i = 0; i < d.data.length; i += 4) { const v = 128 + (rnd(i * .37) - .5) * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); }
    c.save(); c.globalAlpha = a; c.globalCompositeOperation = 'overlay'; c.imageSmoothingEnabled = false; c.drawImage(GRAIN, 0, 0, W, H); c.restore(); }
  function vignette(a = .45, col = '18,4,10') { const g = c.createRadialGradient(540, 900, 560, 540, 960, 1300); g.addColorStop(0, `rgba(${col},0)`); g.addColorStop(1, `rgba(${col},${a})`); c.fillStyle = g; c.fillRect(0, 0, W, H); }
  function bokeh(t, n, col, a0, seed = 0) { for (let i = 0; i < n; i++) { const q = i + seed, r = 26 + rnd(q * 5) * 90, x = rnd(q * 7) * W + sin(t * .35 + q) * 40, y = (rnd(q * 3) * H + t * (8 + rnd(q) * 16)) % (H + 200) - 100;
    const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a0 * (.5 + .5 * rnd(q * 2))})`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); } }
  function bgPlum(t, o = {}) {
    const g = c.createRadialGradient(540, o.cy || 880, 60, 540, 960, 1350); g.addColorStop(0, o.c0 || '#8a2146'); g.addColorStop(.45, o.c1 || '#521229'); g.addColorStop(1, o.c2 || P.night); c.fillStyle = g; c.fillRect(0, 0, W, H);
    if (o.glow) { const [gx, gy, gr, ga] = o.glow, a = c.createRadialGradient(gx, gy, 0, gx, gy, gr); a.addColorStop(0, `rgba(246,198,106,${ga || .5})`); a.addColorStop(.5, `rgba(224,154,58,${(ga || .5) * .4})`); a.addColorStop(1, 'rgba(224,154,58,0)'); c.fillStyle = a; c.fillRect(0, 0, W, H); }
    bokeh(t, 12, '243,213,140', .13, o.seed || 0);
    for (let i = 0; i < 46; i++) { const x = rnd(i * 9.1) * W, y = (rnd(i * 4.3) * H - t * (10 + rnd(i) * 26)) % H, a = .12 + .3 * (.5 + .5 * sin(t * 1.6 + i * 2)); c.fillStyle = `rgba(243,213,140,${a})`; c.beginPath(); c.arc(x, (y + H) % H, 1.6 + rnd(i * 2) * 2.4, 0, TAU); c.fill(); }
    vignette(.5); grain();
  }
  function bgCream(t, o = {}) {
    c.fillStyle = o.base || P.cream; c.fillRect(0, 0, W, H);
    const blobs = o.blobs || [[860, 1180, 620, P.blush], [120, 520, 420, '#fdeedd']];
    blobs.forEach(([x, y, r, col], i) => { c.fillStyle = col; c.beginPath(); c.arc(x + sin(t * .4 + i) * 18, y + cos(t * .33 + i * 2) * 22, r, 0, TAU); c.fill(); });
    c.fillStyle = 'rgba(212,162,58,.20)'; for (let y = 290; y < 1500; y += 58) for (let x = 40 + ((y / 58) % 2) * 29; x < W; x += 58) { c.beginPath(); c.arc(x, y, 2.6, 0, TAU); c.fill(); }
    if (o.bands !== false) bands(); grain(.04);
  }
  /* the wine bands that frame the light worlds: the top one carries the wordmark, the bottom one sits under Instagram's own text */
  function bands(top = true, bottom = true) { const b = (y, h) => { const g = c.createLinearGradient(0, y, W, y + h); g.addColorStop(0, P.wine); g.addColorStop(1, P.wine2); c.fillStyle = g; c.fillRect(0, y, W, h); };
    if (top) { b(0, 250); c.fillStyle = P.gold; c.fillRect(0, 250, W, 6); } if (bottom) { b(1560, 360); c.fillStyle = P.gold; c.fillRect(0, 1554, W, 6); } }
  function bgGold(t, o = {}) {
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#fdf3cf'); g.addColorStop(.45, '#f6dc86'); g.addColorStop(1, '#e2ae42'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.save(); c.translate(o.sx == null ? 540 : o.sx, o.sy == null ? 760 : o.sy); c.rotate(t * .05); for (let i = 0; i < 14; i++) { c.rotate(TAU / 14); c.fillStyle = 'rgba(255,255,255,.13)'; c.beginPath(); c.moveTo(0, 0); c.lineTo(1700, -150); c.lineTo(1700, 150); c.closePath(); c.fill(); } c.restore();
    bokeh(t, 10, '255,255,255', .32, 40); vignette(.22, '120,70,10'); if (o.bands !== false) bands(); grain(.04);
  }
  function bgGreen(t, o = {}) {
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#f6fae8'); g.addColorStop(.55, '#e2efc0'); g.addColorStop(1, '#bcd789'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.save(); c.translate(900, 420); c.rotate(-t * .04); for (let i = 0; i < 12; i++) { c.rotate(TAU / 12); c.fillStyle = 'rgba(255,255,255,.22)'; c.beginPath(); c.moveTo(0, 0); c.lineTo(1600, -120); c.lineTo(1600, 120); c.closePath(); c.fill(); } c.restore();
    for (let i = 0; i < 9; i++) { const x = rnd(i * 7 + 3) * W + sin(t * .5 + i) * 30, y = (rnd(i * 5) * H + t * (14 + rnd(i) * 20)) % (H + 240) - 120, s = 46 + rnd(i * 3) * 50; c.save(); c.translate(x, y); c.rotate(t * .25 + i); c.fillStyle = 'rgba(111,154,76,.16)'; c.beginPath(); c.ellipse(0, 0, s, s * .5, 0, 0, TAU); c.fill(); c.restore(); }
    vignette(.18, '40,80,20'); if (o.bands !== false) bands(); grain(.04);
  }
  function barrelEnd(x, y, r, a = 1) { c.save(); c.globalAlpha = a; const g = c.createRadialGradient(x - r * .3, y - r * .35, r * .1, x, y, r); g.addColorStop(0, '#9a6234'); g.addColorStop(.7, '#5e3519'); g.addColorStop(1, '#2f170b'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
    c.strokeStyle = 'rgba(20,8,4,.55)'; c.lineWidth = r * .09; c.beginPath(); c.arc(x, y, r * .93, 0, TAU); c.stroke(); c.strokeStyle = 'rgba(255,214,150,.16)'; c.lineWidth = r * .03; c.beginPath(); c.arc(x, y, r * .8, -2.6, -.9); c.stroke();
    c.strokeStyle = 'rgba(20,8,4,.3)'; c.lineWidth = 3; for (let i = -3; i <= 3; i++) { const xx = x + i * r * .25, hh = Math.sqrt(Math.max(0, r * r * .78 - (i * r * .25) ** 2)); c.beginPath(); c.moveTo(xx, y - hh); c.lineTo(xx, y + hh); c.stroke(); }
    c.fillStyle = '#1c0c06'; c.beginPath(); c.arc(x, y, r * .07, 0, TAU); c.fill(); c.restore(); }
  function bgCellar(t) {
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1a0a10'); g.addColorStop(.5, '#3a1620'); g.addColorStop(1, '#170709'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    const a = c.createRadialGradient(540, 430, 30, 540, 520, 900); a.addColorStop(0, 'rgba(255,196,110,.5)'); a.addColorStop(.4, 'rgba(214,130,60,.2)'); a.addColorStop(1, 'rgba(214,130,60,0)'); c.fillStyle = a; c.fillRect(0, 0, W, H);
    c.fillStyle = 'rgba(12,4,6,.55)'; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 1100); c.quadraticCurveTo(40, 330, 540, 300); c.quadraticCurveTo(1040, 330, 1080, 1100); c.lineTo(1080, 0); c.closePath(); c.fill();   // the vault
    const rows = [[1010, 150, .5], [1200, 185, .72], [1420, 225, 1]]; rows.forEach(([y, r, al], j) => { for (let i = -1; i < 5; i++) { const x = (j % 2 ? 0 : r) + i * r * 2.06; if (Math.abs(x - 540) < r * (j === 2 ? 1.75 : 0)) continue; barrelEnd(x, y, r, al); } });
    const f = c.createLinearGradient(0, 1500, 0, H); f.addColorStop(0, 'rgba(12,4,6,0)'); f.addColorStop(1, 'rgba(12,4,6,.9)'); c.fillStyle = f; c.fillRect(0, 1500, W, 420);
    for (let i = 0; i < 30; i++) { const x = rnd(i * 9.1) * W + sin(t * .4 + i) * 30, y = 300 + (rnd(i * 4.3) * 1100 - t * (6 + rnd(i) * 12)) % 1100, al = .15 + .25 * (.5 + .5 * sin(t * 1.2 + i * 2)); c.fillStyle = `rgba(255,214,150,${al})`; c.beginPath(); c.arc(x, y < 300 ? y + 1100 : y, 1.6 + rnd(i * 2) * 2, 0, TAU); c.fill(); }
    vignette(.55); grain();
  }
  function shade(y0, y1, a0, a1, col = '24,6,14') { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, `rgba(${col},${a0})`); g.addColorStop(1, `rgba(${col},${a1})`); c.fillStyle = g; c.fillRect(0, Math.min(y0, y1), W, Math.abs(y1 - y0)); }

  /* ---------- the goats: die-cut stickers ---------- */
  const SPR = {};
  function sticker(key, img, o = {}) {      // builds the outlined sprite once
    const pad = o.pad == null ? 16 : o.pad, w = img.width + pad * 2, h = img.height + pad * 2, cv2 = new OffscreenCanvas(w, h), x = cv2.getContext('2d');
    if (pad) { for (let a = 0; a < 24; a++) x.drawImage(img, pad + cos(a / 24 * TAU) * pad, pad + sin(a / 24 * TAU) * pad); for (let a = 0; a < 12; a++) x.drawImage(img, pad + cos(a / 12 * TAU) * pad * .5, pad + sin(a / 12 * TAU) * pad * .5);
      x.globalCompositeOperation = 'source-in'; x.fillStyle = o.col || '#fffaf2'; x.fillRect(0, 0, w, h); x.globalCompositeOperation = 'source-over'; }
    x.drawImage(img, pad, pad); SPR[key] = { cv: cv2, w, h, base: o.base == null ? 1 : o.base };
  }
  /* sprite(key, x, y, hgt, o): (x, y) = where the feet stand, hgt = height on screen.
     o: k (scale in, 0..1+), flip, rot, sway (px at the head), sqy (squash/stretch), lift (px), shadow (false = none), a (alpha) */
  function sprite(key, x, y, hgt, o = {}) {
    const sp = SPR[key]; if (!sp) return; const k = o.k == null ? 1 : o.k; if (k <= 0) return; const w = sp.w * hgt / sp.h, sq = o.sqy || 0, lift = o.lift || 0;
    c.save(); c.translate(x, y); if (o.a != null) c.globalAlpha = o.a;
    if (o.shadow !== false) { const sw = w * .36 * (1 - Math.min(.5, lift / 400)) * Math.min(1, k); const g = c.createRadialGradient(0, 0, 0, 0, 0, sw); g.addColorStop(0, 'rgba(20,6,10,.42)'); g.addColorStop(1, 'rgba(20,6,10,0)'); c.save(); c.scale(1, .2); c.fillStyle = g; c.beginPath(); c.arc(0, 0, sw, 0, TAU); c.fill(); c.restore(); }
    c.translate(0, -lift); c.rotate(o.rot || 0); c.scale((o.flip ? -1 : 1) * k * (1 - sq * .6), k * (1 + sq)); const oy = hgt * (sp.base - 1);
    const sway = o.a != null && o.a < 1 ? 0 : o.sway || 0;   // no slices while it fades: where two slices overlap the picture would show stripes
    if (!sway) c.drawImage(sp.cv, -w / 2, -hgt - oy, w, hgt);
    else { const N = 30, sh = sp.h / N, dh = hgt / N; for (let i = 0; i < N; i++) { const f = Math.pow(1 - (i + .5) / N, 1.8); c.drawImage(sp.cv, 0, i * sh, sp.w, sh + 1, -w / 2 + sway * f, -hgt - oy + i * dh, w, dh + 1.2); } }
    c.restore();
  }
  const idle = (t, seed = 0, amp = 1) => ({ sway: sin(t * 1.9 + seed) * 9 * amp, sqy: sin(t * 2.6 + seed * 1.7) * .012 * amp });
  /* a goat that comes up from below with a bounce at t0; returns the options for sprite() */
  function hopIn(t, t0, seed = 0, o = {}) { const k = st(t, t0, o.d || .6); if (k <= 0) return { k: 0 }; const e = ez.spring(k), id = idle(t, seed, o.amp == null ? 1 : o.amp);
    return { k: 1, lift: -(1 - e) * (o.from || 620), sqy: id.sqy + (k < 1 ? sin(k * 3.14) * .05 : 0), sway: id.sway, a: Math.min(1, k * 4) }; }
  const hop = (t, t0, hgt = 60, d = .5) => { const k = st(t, t0, d); return k <= 0 || k >= 1 ? 0 : sin(k * 3.1416) * hgt; };   // one little jump

  /* ---------- top bar, progress, captions ---------- */
  function topBar(t, dark, a = 1) {
    if (a <= 0) return; c.save(); c.globalAlpha = a; const wm = dark ? IMG.wm : IMG.wmd, wh = 100, ww = wh * wm.width / wm.height;
    if (dark) { c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 18; } c.drawImage(wm, 56, 138, ww, wh); c.shadowColor = 'transparent';
    const s = TX.level; if (s) { font(34, { sans: true, w: 800, ls: 1 }); const w = c.measureText(s).width + 52, h = 62, x = 1024 - w, y = 157; rr(x, y, w, h, 31);
      c.fillStyle = dark ? P.gold2 : P.wine; c.fill(); T(s, x + w / 2, y + 43, 34, { sans: true, w: 800, ls: 1, col: dark ? P.plum : '#fff8ee' }); }
    c.restore();
  }
  function progress(t, dark, a = 1, y = 262) { if (a <= 0) return; const sc = GX.CO.filter((s) => S[s] < 1e4), n = sc.length, gap = 10, x0 = 56, wAll = W - 112, w = (wAll - gap * (n - 1)) / n; c.save(); c.globalAlpha = a;   // dark = over a dark picture; on a light world pass false and a y under the band
    sc.forEach((s, i) => { const a0 = S[s], a1 = i + 1 < n ? S[sc[i + 1]] : TL.dur, k = seg(t, a0, a1); rr(x0 + i * (w + gap), y, w, 8, 4); c.fillStyle = dark ? 'rgba(255,248,238,.28)' : 'rgba(62,15,34,.16)'; c.fill();
      if (k > 0) { rr(x0 + i * (w + gap), y, Math.max(8, w * k), 8, 4); c.fillStyle = dark ? P.gold2 : P.wine; c.fill(); } }); c.restore(); }
  function caps(t, o = {}) {                // the spoken words, a few at a time, in a pill; the word being said in gold
    const l = TL.lines.find((x) => t >= x.t - .04 && t < x.t + x.d + .16); if (!l || (GX.noCaps || []).includes(l.scene)) return;
    const words = l.text.split(' '), wt = words.map((w) => w.length + (/[,:.?]$/.test(w) ? 3 : 0) + 1.5), tot = wt.reduce((a, b) => a + b, 0); let acc = 0; const stt = wt.map((x) => { const s = acc; acc += x; return l.t + s / tot * l.d; });
    const chunks = []; let cur = []; words.forEach((w, i) => { const len = cur.reduce((a, j) => a + words[j].length + 1, 0); if (cur.length && (len + w.length > 20 || cur.length >= 4)) { chunks.push(cur); cur = []; } cur.push(i); if (/[,:.?!]$/.test(w)) { chunks.push(cur); cur = []; } }); if (cur.length) chunks.push(cur);
    let act = 0; stt.forEach((s, i) => { if (t >= s) act = i; }); const ch = chunks.find((g) => g.includes(act)), k = spr(t, stt[ch[0]], .3), size0 = o.size || 62, y = o.y || 1410;
    let size = size0; font(size, { sans: true, w: 800 }); let ws = ch.map((i) => c.measureText(words[i]).width); const sp = size * .3; let tw = ws.reduce((a, b) => a + b, 0) + sp * (ch.length - 1);
    if (tw > 820) { size *= 820 / tw; font(size, { sans: true, w: 800 }); ws = ch.map((i) => c.measureText(words[i]).width); tw = ws.reduce((a, b) => a + b, 0) + size * .3 * (ch.length - 1); }
    const pw = tw + size * 1.4, ph = size * 1.9; c.save(); c.translate(540, y); const z = .9 + .1 * Math.min(k, 1.04); c.scale(z, z); c.globalAlpha = Math.min(1, k * 2);
    c.shadowColor = 'rgba(20,6,10,.45)'; c.shadowBlur = 30; c.shadowOffsetY = 10; rr(-pw / 2, -ph / 2, pw, ph, ph / 2); c.fillStyle = 'rgba(46,10,26,.94)'; c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = 'rgba(243,213,140,.55)'; c.lineWidth = 3; c.stroke();
    let x = -tw / 2; ch.forEach((i, n) => { T(words[i], x, size * .35, size, { sans: true, w: 800, al: 'left', col: i === act ? P.gold2 : i < act ? '#fff8ee' : 'rgba(255,248,238,.5)' }); x += ws[n] + size * .3; }); c.restore();
  }

  /* ---------- transitions ---------- */
  /* a block of colour with a wavy edge that crosses the frame upwards: it covers everything at tb. Call after the scene is drawn. */
  function wave(t, tb, o = {}) { const h = o.d || .32, k = seg(t, tb - h, tb + h); if (k <= 0 || k >= 1) return; const top = lerp(H + 160, -H - 400, io(k)), col = o.col || P.wine, edge = o.edge || P.gold;
    const path = (yy, amp) => { c.beginPath(); c.moveTo(0, yy); for (let x = 0; x <= W; x += 40) c.lineTo(x, yy + sin(x * .011 + t * 9) * amp + sin(x * .023 - t * 6) * amp * .4); c.lineTo(W, yy + H + 560); c.lineTo(0, yy + H + 560); c.closePath(); };
    c.save(); path(top - 26, 36); c.fillStyle = edge; c.fill(); path(top, 36); c.fillStyle = col; c.fill();
    c.translate(0, top + H + 560); c.scale(1, -1); path(0, 36); c.fillStyle = col; c.fill(); c.restore(); }
  /* draws fn clipped to a growing circle (the next scene opens like an iris) */
  function iris(t, t0, d, cx, cy, fn) { const k = seg(t, t0, t0 + d); if (k <= 0) return false; const r = lerp(0, 2300, io(k)); c.save(); c.beginPath(); c.arc(cx, cy, r, 0, TAU); c.clip(); fn(); c.restore();
    if (k < 1) { c.strokeStyle = P.gold; c.lineWidth = 16 * (1 - k) + 4; c.beginPath(); c.arc(cx, cy, r, 0, TAU); c.stroke(); } return true; }

  return { P, TAU, ez, st, spr, font, T, TW, fit, rise, slam, pill, ringDisc, bubbleSay, sparks, star, grain, vignette, bokeh, bgPlum, bgCream, bgGold, bgGreen, bgCellar, bands, barrelEnd, shade,
    SPR, sticker, sprite, idle, hopIn, hop, topBar, progress, caps, wave, iris, CO: [], noCaps: [] };
})();
/* the wordmarks, the real italic of Fraunces, and the loader a topic uses for its pictures */
window.ready = (async (prev) => { await prev;
  const load = (k, src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => { IMG[k] = i; ok(); }; i.onerror = () => no(new Error(src)); i.src = src; });
  await Promise.all([load('wmd', 'img/wordmark.webp'), load('wm', 'img/wordmark-light.webp')]);
  const f = new FontFace('Fraunces', 'url(fonts/fraunces-600i.woff2)', { weight: '600', style: 'italic' }); document.fonts.add(await f.load()); await document.fonts.load('italic 600 40px Fraunces', 'Aa'); return true; })(window.ready);
function gxLoad(list, goats) {             // list: [[key, src]] plain pictures; goats: [[key, src, opts]] become stickers
  window.ready = (async (prev) => { await prev;
    const one = (k, src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => { IMG[k] = i; ok(i); }; i.onerror = () => no(new Error(src)); i.src = src; });
    await Promise.all((list || []).map(([k, s]) => one(k, s))); await Promise.all((goats || []).map(async ([k, s, o]) => { try { GX.sticker(k, await one(k, s), o || {}); } catch (e) { if (!TL.dbg) throw e; console.warn('missing ' + s); } })); return true; })(window.ready); }   // a local preview (TL.dbg) goes on without a missing goat
/* ---------- drawn objects with volume (GA.*): each takes its centre or base, a scale and options ---------- */
const GA = (() => {
  const { P, TAU } = GX, sin = Math.sin, cos = Math.cos;
  const lg = (x0, y0, x1, y1, stops) => { const g = c.createLinearGradient(x0, y0, x1, y1); stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s)); return g; };
  const rg = (x, y, r0, r1, stops) => { const g = c.createRadialGradient(x, y, r0, x, y, r1); stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s)); return g; };
  function floorShadow(y, rx, a = .3) { const g = c.createRadialGradient(0, 0, 0, 0, 0, rx); g.addColorStop(0, `rgba(30,8,14,${a})`); g.addColorStop(1, 'rgba(30,8,14,0)'); c.save(); c.translate(0, y); c.scale(1, .16); c.fillStyle = g; c.beginPath(); c.arc(0, 0, rx, 0, TAU); c.fill(); c.restore(); }
  /* a block of butter half out of its paper; (x, y) = centre */
  function butter(x, y, s, o = {}) { c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s * (1 - (o.sq || 0) * .5), s * (1 + (o.sq || 0)));
    const w = 330, h = 150, dx = 84, dy = -52, L = -w / 2, R = w / 2, Tp = -h / 2, B = h / 2; if (o.shadow !== false) floorShadow(B + 14, 250, .32);
    c.beginPath(); c.moveTo(R, Tp); c.lineTo(R + dx, Tp + dy); c.lineTo(R + dx, B + dy); c.lineTo(R, B); c.closePath(); c.fillStyle = lg(R, Tp, R + dx, B, ['#e9b232', '#c98a1c']); c.fill();
    c.beginPath(); c.moveTo(L, Tp); c.lineTo(L + dx, Tp + dy); c.lineTo(R + dx, Tp + dy); c.lineTo(R, Tp); c.closePath(); c.fillStyle = lg(0, Tp + dy, 0, Tp, ['#fff6c4', '#fde482']); c.fill();
    rr(L, Tp, w, h, 10); c.fillStyle = lg(0, Tp, 0, B, ['#fbdf6c', '#f1c23e']); c.fill();
    c.save(); c.globalAlpha = .75; c.fillStyle = '#fffbe0'; c.beginPath(); c.moveTo(L + 150, Tp + dy * .78); c.lineTo(L + 300, Tp + dy * .78); c.lineTo(L + 270, Tp + dy * .36); c.lineTo(L + 120, Tp + dy * .36); c.closePath(); c.fill(); c.restore();   // shine on top
    c.fillStyle = 'rgba(255,255,255,.4)'; rr(L + 130, Tp + 14, 170, 12, 6); c.fill();
    const pw = 128;                                                         // the paper, on the left third
    c.beginPath(); c.moveTo(L - 6, Tp - 4); c.lineTo(L - 6 + dx, Tp - 4 + dy); c.lineTo(L + pw + dx, Tp - 4 + dy); c.lineTo(L + pw, Tp - 4); c.closePath(); c.fillStyle = '#fffdf6'; c.fill();
    c.beginPath(); c.moveTo(L - 6, Tp - 4); c.lineTo(L + pw, Tp - 4); c.lineTo(L + pw - 18, B * .2); c.lineTo(L + pw, B + 5); c.lineTo(L - 6, B + 5); c.closePath(); c.fillStyle = lg(L, Tp, L + pw, B, ['#fffdf6', '#efe3d3']); c.fill();
    c.strokeStyle = P.wine; c.lineWidth = 7; for (const yy of [Tp + 34, Tp + 54]) { c.beginPath(); c.moveTo(L - 6, yy); c.lineTo(L + pw - 8 - (yy - Tp) * .1, yy); c.stroke(); }
    c.strokeStyle = P.gold; c.lineWidth = 4; c.beginPath(); c.moveTo(L - 6, Tp + 76); c.lineTo(L + pw - 16, Tp + 76); c.stroke();
    c.restore(); }
  const WINE = { gold: ['#fdf3c0', '#f0cf62', '#c9962a'], pale: ['#fafad8', '#e9eca8', '#c3cd74'], red: ['#b8305c', '#7a1736', '#3d0718'], amber: ['#f3c877', '#c9822e', '#8a4a1c'] };
  /* a wine glass; (x, y) = centre of the foot. o: kind, level 0..1, tilt (rad, the wine surface), line (outline colour), rot */
  function glass(x, y, s, o = {}) { const col = WINE[o.kind || 'gold'], line = o.line || 'rgba(255,253,246,.92)', lv = o.level == null ? .52 : o.level;
    c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s, s); if (o.shadow !== false) floorShadow(4, 150, .28);
    const bowl = () => { c.beginPath(); c.moveTo(-112, -520); c.bezierCurveTo(-152, -400, -112, -232, 0, -214); c.bezierCurveTo(112, -232, 152, -400, 112, -520); c.closePath(); };
    c.save(); bowl(); c.clip(); c.fillStyle = 'rgba(255,255,255,.13)'; c.fillRect(-160, -530, 320, 330);
    const ys = lerp(-222, -500, lv); c.save(); c.translate(0, ys); c.rotate(o.tilt || 0); c.fillStyle = lg(0, 0, 0, 300, col); c.fillRect(-260, 0, 520, 420);
    c.fillStyle = 'rgba(255,255,255,.28)'; c.beginPath(); c.ellipse(0, 0, 150, 11, 0, 0, TAU); c.fill(); c.restore();
    c.fillStyle = 'rgba(255,255,255,.2)'; c.beginPath(); c.ellipse(-66, -330, 13, 78, .16, 0, TAU); c.fill(); c.restore();
    c.lineJoin = 'round'; c.lineCap = 'round'; c.strokeStyle = line; c.lineWidth = 7; bowl(); c.stroke();
    c.lineWidth = 9; c.beginPath(); c.moveTo(0, -214); c.lineTo(0, -22); c.stroke(); c.lineWidth = 7; c.beginPath(); c.ellipse(0, -12, 96, 15, 0, 0, TAU); c.fillStyle = 'rgba(255,255,255,.16)'; c.fill(); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 6; c.beginPath(); c.moveTo(-92, -486); c.quadraticCurveTo(-118, -400, -98, -322); c.stroke();
    c.restore(); }
  function apple(x, y, s, o = {}) { c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s, s); if (o.shadow !== false) floorShadow(96, 120, .26);
    const body = () => { c.beginPath(); c.moveTo(0, -56); c.bezierCurveTo(44, -96, 112, -58, 102, 12); c.bezierCurveTo(96, 76, 46, 104, 0, 86); c.bezierCurveTo(-46, 104, -96, 76, -102, 12); c.bezierCurveTo(-112, -58, -44, -96, 0, -56); c.closePath(); };
    body(); c.fillStyle = rg(-30, -30, 8, 150, ['#dff58a', '#9fd040', '#5f9a2a', '#3f7420']); c.fill();
    c.save(); body(); c.clip(); c.fillStyle = 'rgba(40,80,10,.22)'; c.beginPath(); c.ellipse(40, 80, 120, 50, -.3, 0, TAU); c.fill(); c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(-48, -22, 15, 30, .45, 0, TAU); c.fill();
    c.fillStyle = 'rgba(255,255,240,.5)'; for (let i = 0; i < 12; i++) { c.beginPath(); c.arc(-70 + rnd(i * 3) * 150, -30 + rnd(i * 7) * 100, 2.2, 0, TAU); c.fill(); } c.restore();
    c.strokeStyle = '#5a3a1a'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -52); c.quadraticCurveTo(4, -82, 16, -100); c.stroke();
    c.save(); c.translate(20, -92); c.rotate(-.5); c.fillStyle = lg(0, -14, 0, 14, ['#7fb84a', '#3f7a22']); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(30, -26, 64, -4); c.quadraticCurveTo(32, 16, 0, 0); c.fill(); c.restore(); c.restore(); }
  /* a bottle of milk; (x, y) = centre of the base */
  function milk(x, y, s, o = {}) { c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s, s); if (o.shadow !== false) floorShadow(4, 110, .26);
    const body = () => { c.beginPath(); c.moveTo(-34, -292); c.lineTo(34, -292); c.lineTo(34, -236); c.bezierCurveTo(36, -200, 78, -196, 78, -150); c.lineTo(78, -22); c.quadraticCurveTo(78, 0, 56, 0); c.lineTo(-56, 0); c.quadraticCurveTo(-78, 0, -78, -22); c.lineTo(-78, -150); c.bezierCurveTo(-78, -196, -36, -200, -34, -236); c.closePath(); };
    body(); c.fillStyle = 'rgba(255,255,255,.55)'; c.fill(); c.save(); body(); c.clip(); c.fillStyle = lg(-78, 0, 78, 0, ['#ffffff', '#fffdf7', '#ebe3d6']); c.fillRect(-90, -226, 180, 240);
    c.fillStyle = 'rgba(255,255,255,.9)'; c.beginPath(); c.ellipse(0, -226, 60, 7, 0, 0, TAU); c.fill(); c.fillStyle = 'rgba(160,140,120,.16)'; c.fillRect(40, -300, 50, 310); c.restore();
    c.strokeStyle = 'rgba(120,90,70,.5)'; c.lineWidth = 5; c.lineJoin = 'round'; body(); c.stroke();
    rr(-42, -318, 84, 34, 10); c.fillStyle = lg(0, -318, 0, -284, [P.gold2, P.gold]); c.fill(); c.fillStyle = 'rgba(255,255,255,.8)'; rr(-58, -170, 14, 120, 7); c.fill(); c.restore(); }
  /* lactic bacteria: a little chain of beads with a face; (x, y) = the head. o: n, dir (1 = looks right), munch 0..1 */
  function bact(x, y, s, t, o = {}) { const n = o.n || 4, r = 27, dir = o.dir || 1; c.save(); c.translate(x, y); c.scale(s * dir, s); c.rotate(o.rot || 0);
    for (let i = n - 1; i >= 0; i--) { const bx = -i * r * 1.55, by = sin(t * 7 + i * 1.1 + (o.ph || 0)) * 9 * (i ? 1 : .5); c.fillStyle = rg(bx - 8, by - 9, 2, r * 1.3, ['#d9c8ff', P.lav, P.lavD]); c.beginPath(); c.arc(bx, by, r * (i ? .92 : 1.12), 0, TAU); c.fill();
      c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.ellipse(bx - 9, by - 11, 7, 4, -.6, 0, TAU); c.fill(); }
    const hy = sin(t * 7 + (o.ph || 0)) * 4.5; c.fillStyle = '#fff'; for (const ex of [1, 17]) { c.beginPath(); c.arc(ex, hy - 6, 7.5, 0, TAU); c.fill(); } c.fillStyle = '#2b1a20'; for (const ex of [3.5, 19.5]) { c.beginPath(); c.arc(ex, hy - 5.5, 3.6, 0, TAU); c.fill(); }
    c.strokeStyle = '#2b1a20'; c.lineWidth = 3.2; c.lineCap = 'round'; c.beginPath(); const m = o.munch || 0; if (m > .1) { c.fillStyle = '#5b2a4a'; c.ellipse(11, hy + 10, 7, 3 + 6 * m, 0, 0, TAU); c.fill(); } else { c.arc(10, hy + 6, 8, .25, 2.6); c.stroke(); }
    c.restore(); }
  /* diacetyl, ball and stick: four carbons in a zigzag, an oxygen double-bonded to each of the two in the middle */
  function molecule(x, y, s, t, k = 1) { if (k <= 0) return; c.save(); c.translate(x, y + sin(t * 1.6) * 10); c.scale(s * k, s * k); c.rotate(sin(t * .9) * .07);
    const C4 = [[-225, 60], [-75, -30], [75, 30], [225, -60]], O = [[-75, -210, 1], [75, 210, 2]]; const bond = (a, b, dbl) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), nx = -dy / l, ny = dx / l;
      for (const off of dbl ? [-13, 13] : [0]) { c.strokeStyle = '#3b2a30'; c.lineWidth = dbl ? 16 : 22; c.lineCap = 'round'; c.beginPath(); c.moveTo(a[0] + nx * off, a[1] + ny * off); c.lineTo(b[0] + nx * off, b[1] + ny * off); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 4; c.beginPath(); c.moveTo(a[0] + nx * (off - 4), a[1] + ny * (off - 4)); c.lineTo(b[0] + nx * (off - 4), b[1] + ny * (off - 4)); c.stroke(); } };
    floorShadow(300, 330, .28); bond(C4[0], C4[1]); bond(C4[1], C4[2]); bond(C4[2], C4[3]); O.forEach((o) => bond(C4[o[2]], o, true));
    const ball = (p, r, cols) => { c.fillStyle = rg(p[0] - r * .35, p[1] - r * .4, r * .08, r * 1.15, cols); c.beginPath(); c.arc(p[0], p[1], r, 0, TAU); c.fill(); c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(p[0] - r * .36, p[1] - r * .42, r * .2, r * .12, -.6, 0, TAU); c.fill(); };
    C4.forEach((p) => ball(p, 62, ['#8a8a96', '#4a4a56', '#22222a'])); O.forEach((p) => ball(p, 56, ['#ff9a8a', '#e04848', '#9c1d2a'])); c.restore(); }
  /* a big switch; k = where the knob is (0 = off, left; 1 = on, right) */
  function toggle(x, y, s, k, o = {}) { c.save(); c.translate(x, y); c.scale(s, s); const w = 300, h = 150, kk = Math.max(-.06, Math.min(1.06, k));
    c.shadowColor = 'rgba(30,8,16,.35)'; c.shadowBlur = 30; c.shadowOffsetY = 12; rr(-w / 2, -h / 2, w, h, h / 2); const on = Math.max(0, Math.min(1, k));
    const mix = (a, b) => a.map((v, i) => Math.round(lerp(v, b[i], on))); const c0 = mix([120, 96, 104], [212, 162, 58]), c1 = mix([86, 64, 72], [168, 122, 30]); c.fillStyle = lg(0, -h / 2, 0, h / 2, [`rgb(${c0})`, `rgb(${c1})`]); c.fill(); c.shadowColor = 'transparent';
    c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 5; c.stroke(); const kx = lerp(-w / 2 + h / 2, w / 2 - h / 2, kk);
    c.shadowColor = 'rgba(30,8,16,.4)'; c.shadowBlur = 16; c.shadowOffsetY = 6; c.fillStyle = rg(kx - 14, -16, 4, 80, ['#ffffff', '#fff6e6', '#ecdcc6']); c.beginPath(); c.arc(kx, 0, h / 2 - 14, 0, TAU); c.fill(); c.shadowColor = 'transparent';
    c.lineCap = 'round'; c.lineJoin = 'round'; c.lineWidth = 11; if (on > .5) { c.strokeStyle = P.goldD; c.beginPath(); c.moveTo(kx - 22, 2); c.lineTo(kx - 6, 18); c.lineTo(kx + 24, -16); c.stroke(); } else { c.strokeStyle = '#8a747a'; c.beginPath(); c.moveTo(kx - 17, -17); c.lineTo(kx + 17, 17); c.moveTo(kx + 17, -17); c.lineTo(kx - 17, 17); c.stroke(); }
    c.restore(); }
  /* a bunch of white grapes hanging from (x, y) */
  function wgrapes(x, y, s, o = {}) { c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s, s);
    c.strokeStyle = '#6b4a22'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 6); c.quadraticCurveTo(8, -24, 30, -36); c.stroke();
    c.save(); c.translate(-8, -6); c.rotate(-.35); c.fillStyle = lg(0, -30, 0, 30, ['#8fbf55', '#4f8a2a']); c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-30, -50, -96, -40, -104, 4); c.bezierCurveTo(-84, 0, -74, 20, -52, 16); c.bezierCurveTo(-40, 34, -14, 26, 0, 0); c.fill(); c.restore();
    const rows = [4, 5, 5, 4, 4, 3, 2, 1]; let yy = 26; rows.forEach((n, j) => { for (let i = 0; i < n; i++) { const xx = (i - (n - 1) / 2) * 33 + (j % 2 ? 4 : -4), q = j * 7 + i; c.fillStyle = rg(xx - 7, yy - 8, 2, 22, ['#f6f8c0', '#cfd96c', '#93a53a']); c.beginPath(); c.arc(xx, yy, 18.5, 0, TAU); c.fill();
      c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.arc(xx - 6, yy - 7, 4.2, 0, TAU); c.fill(); if (rnd(q) > .6) { c.fillStyle = 'rgba(150,120,40,.25)'; c.beginPath(); c.arc(xx + 5, yy + 6, 3, 0, TAU); c.fill(); } } yy += 28; }); c.restore(); }
  function lemon(x, y, s, o = {}) { c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s, s); c.fillStyle = '#f3c93a'; c.beginPath(); c.arc(0, 0, 70, 0, TAU); c.fill(); c.fillStyle = '#fff7cf'; c.beginPath(); c.arc(0, 0, 61, 0, TAU); c.fill();
    for (let i = 0; i < 8; i++) { c.save(); c.rotate(i / 8 * TAU); c.fillStyle = lg(0, 0, 0, -56, ['#ffe873', '#f7d046']); c.beginPath(); c.moveTo(0, -7); c.lineTo(19, -52); c.quadraticCurveTo(0, -62, -19, -52); c.closePath(); c.fill(); c.restore(); } c.fillStyle = '#fff7cf'; c.beginPath(); c.arc(0, 0, 7, 0, TAU); c.fill(); c.restore(); }
  /* a map pin standing on (x, y) */
  function pin(x, y, s, k, o = {}) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * k, s * k); c.fillStyle = 'rgba(20,6,10,.3)'; c.beginPath(); c.ellipse(0, 2, 26, 8, 0, 0, TAU); c.fill();
    c.shadowColor = 'rgba(20,6,10,.35)'; c.shadowBlur = 14; c.shadowOffsetY = 6; c.fillStyle = lg(0, -120, 0, 0, o.cols || [P.wine, P.wine2]); c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-18, -34, -50, -52, -50, -84); c.arc(0, -84, 50, Math.PI, 0); c.bezierCurveTo(50, -52, 18, -34, 0, 0); c.fill(); c.shadowColor = 'transparent';
    c.fillStyle = o.dot || P.gold2; c.beginPath(); c.arc(0, -84, 20, 0, TAU); c.fill(); c.restore(); }
  function plane(x, y, s, rot = 0, col = '#fffdf9') { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = col; c.beginPath(); c.moveTo(60, 0); c.lineTo(-52, -46); c.lineTo(-30, -4); c.lineTo(-52, 40); c.closePath(); c.fill(); c.fillStyle = 'rgba(62,15,34,.25)'; c.beginPath(); c.moveTo(60, 0); c.lineTo(-30, -4); c.lineTo(-52, 40); c.closePath(); c.fill(); c.restore(); }
  /* an arrow that draws itself along a curve (k 0..1) */
  function arrow(x0, y0, x1, y1, k, o = {}) { if (k <= 0) return; const bend = o.bend == null ? -60 : o.bend, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2 + bend, N = 40, kk = Math.min(1, k); c.save(); c.strokeStyle = o.col || P.wine; c.lineWidth = o.lw || 12; c.lineCap = 'round'; c.lineJoin = 'round';
    const pt = (u) => [(1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * cx + u * u * x1, (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * cy + u * u * y1]; c.beginPath(); for (let i = 0; i <= N; i++) { const p = pt(i / N * kk); if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); } c.stroke();
    const a = pt(kk), b = pt(Math.max(0, kk - .04)), an = Math.atan2(a[1] - b[1], a[0] - b[0]), hs = (o.lw || 12) * 2.6; c.fillStyle = o.col || P.wine; c.translate(a[0], a[1]); c.rotate(an); c.beginPath(); c.moveTo(hs, 0); c.lineTo(-hs * .5, -hs * .85); c.lineTo(-hs * .5, hs * .85); c.closePath(); c.fill(); c.restore(); }
  /* the taste of acidity as a line: jagged where it is sharp, a soft wave where it has turned; front = x where it changes */
  function acidLine(x0, x1, y, front, t, o = {}) { const amp = o.amp || 46, step = 34; c.save(); c.lineJoin = 'miter'; c.lineCap = 'round'; c.lineWidth = o.lw || 13;
    c.strokeStyle = o.sharp || '#6c9c2a'; c.beginPath(); let up = true, first = true; for (let x = x0; x <= Math.max(x0, front); x += step) { const yy = y + (up ? -amp : amp) * (first ? 0 : 1); if (first) c.moveTo(x, y); else c.lineTo(Math.min(x, front), yy); up = !up; first = false; } c.stroke();
    c.lineJoin = 'round'; c.strokeStyle = o.soft || P.gold; c.beginPath(); let f2 = true; for (let x = Math.min(front, x1); x <= x1; x += 8) { const yy = y + sin((x - x0) * .018 - t * 2.2) * amp * .55; if (f2) { c.moveTo(x, yy); f2 = false; } else c.lineTo(x, yy); } c.stroke(); c.restore(); }
  return { lg, rg, floorShadow, butter, glass, WINE, apple, milk, bact, molecule, toggle, wgrapes, lemon, pin, plane, arrow, acidLine };
})();
