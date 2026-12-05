/* App reels kit (Dec 2026): a phone that shows real screens of The Wine Goat app, captured with Playwright (DPR 2, 390×844 CSS px),
   with taps, glowing highlights, stickers and confetti. Loaded by the app reels after kit.js and art.js (kitLoad([['ak', 'tools/social/pilot/appkit.js']])).
   A screen list F is [[time, key, scroll0, scroll1, t0, t1, transition, barsKey]]: 'slide' for a new page, a short cross-fade otherwise;
   scroll in CSS px (full-page captures), eased from t0 to t1; barsKey: a viewport capture of the same page whose fixed bars are laid over. */
const SW = 390, SHH = 844;
window.AK = {
  geom(s, cx, cy) { const w = 540 * s, h = w * SHH / SW, b = 22 * s; return { x: cx - w / 2, y: cy - h / 2, w, h, b, r: 64 * s }; },
  screen(g, key, a = 1, scroll = 0, dx = 0, bars = null) { const im = IMG[key]; if (!im || a <= 0) return; const sc = im.width / SW; c.save(); c.globalAlpha *= a; rr(g.x, g.y, g.w, g.h, g.r); c.clip(); c.translate(dx, 0);
    const sy = Math.max(0, Math.min(im.height - SHH * sc, scroll * sc)); c.drawImage(im, 0, sy, im.width, SHH * sc, g.x, g.y, g.w, g.h);
    const bt = bars && IMG[bars]; if (bt) { const ts = bt.width / SW, part = (x, y, w, h) => c.drawImage(bt, x * ts, y * ts, w * ts, h * ts, g.x + x * g.w / SW, g.y + y * g.h / SHH, w * g.w / SW, h * g.h / SHH);
      part(0, 771, 390, 73); part(246, 708, 130, 54); part(332, 8, 48, 48); }   // the bars that stay fixed while the page scrolls
    c.restore(); },
  scrollOf(f, t) { return f[2] == null ? 0 : (f[3] == null ? f[2] : lerp(f[2], f[3], io(seg(t, f[4], f[5])))); },
  phone(t, F, g, k = 1) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.shadowColor = 'rgba(40,20,10,.38)'; c.shadowBlur = 70; c.shadowOffsetY = 26; c.fillStyle = '#18121a';
    rr(g.x - g.b, g.y - g.b, g.w + 2 * g.b, g.h + 2 * g.b, g.r + g.b); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = '#2a2230'; rr(g.x - g.b * .45, g.y - g.b * .45, g.w + g.b * .9, g.h + g.b * .9, g.r + g.b * .5); c.fill();
    let i = 0; F.forEach((f, j) => { if (t >= f[0]) i = j; }); const f = F[i], p = F[i - 1], slide = f[6] === 'slide', kf = i ? seg(t, f[0], f[0] + (slide ? .34 : .14)) : 1;
    if (kf < 1 && slide) { const e = io(kf); AK.screen(g, p[1], 1, AK.scrollOf(p, t), -e * g.w * .35, p[7]); c.save(); c.globalAlpha = .25 * e; c.fillStyle = '#000'; rr(g.x, g.y, g.w, g.h, g.r); c.fill(); c.restore(); AK.screen(g, f[1], 1, AK.scrollOf(f, t), (1 - e) * g.w, f[7]); }
    else { if (kf < 1) AK.screen(g, p[1], 1, AK.scrollOf(p, t), 0, p[7]); AK.screen(g, f[1], kf, AK.scrollOf(f, t), 0, f[7]); } c.restore(); },
  at(g, x, y) { return [g.x + x * g.w / SW, g.y + y * g.h / SHH]; },
  tap(t, g, t0, x, y) { const u = (t - t0) / .55; if (u < -.35 || u > 1) return; const [px, py] = AK.at(g, x, y); c.save();
    if (u < .15) { c.fillStyle = `rgba(40,20,30,${.28 * Math.min(1, (u + .35) / .3)})`; c.beginPath(); c.arc(px, py, 34 * g.w / 540, 0, 7); c.fill(); }
    if (u > 0) { c.strokeStyle = `rgba(233,201,121,${.95 * (1 - u)})`; c.lineWidth = 8 * g.w / 540; c.beginPath(); c.arc(px, py, (26 + 60 * u) * g.w / 540, 0, 7); c.stroke(); } c.restore(); },
  glow(t, g, t0, t1, b) { const k = seg(t, t0, t0 + .3) * (1 - seg(t, t1 - .3, t1)); if (k <= 0 || !b) return; const [x0, y0] = AK.at(g, b[0] - 6, b[1] - 6), [x1, y1] = AK.at(g, b[0] + b[2] + 6, b[1] + b[3] + 6);
    c.save(); rr(g.x, g.y, g.w, g.h, g.r); c.clip(); c.strokeStyle = `rgba(233,201,121,${k * (.75 + .25 * Math.sin(t * 6))})`; c.lineWidth = 7 * g.w / 540; c.shadowColor = 'rgba(233,201,121,.8)'; c.shadowBlur = 18; rr(x0, y0, x1 - x0, y1 - y0, 18 * g.w / 540); c.stroke(); c.restore(); },
  sticker(s, y, k, rot = -.03) { if (k <= 0 || !s) return; c.save(); c.translate(540, y); c.rotate(rot); const z = Math.min(k, 1.05); c.scale(z, z); c.font = '800 50px "DM Sans"'; const w = Math.min(880, c.measureText(s).width + 80), h = 92;
    c.shadowColor = 'rgba(60,20,30,.35)'; c.shadowBlur = 20; c.shadowOffsetY = 8; c.fillStyle = K.wine; rr(-w / 2, -h / 2, w, h, h / 2); c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = K.goldL; c.lineWidth = 4; rr(-w / 2 + 6, -h / 2 + 6, w - 12, h - 12, h / 2 - 6); c.stroke();
    fitTxt(s, 0, 4, 50, w - 70, { w: 800, col: K.foam }); c.restore(); },
  stickers(t, list, y = 250) { list.forEach(([a, b, s]) => { if (t >= a - .05 && t < b) AK.sticker(s, y, pop(t, a, .45) * (1 - seg(t, b - .25, b))); }); },
  confetti(t, t0, x, y) { const u = t - t0; if (u < 0 || u > 1.4) return; const C = [K.goldL, '#7ab04a', K.wineL, '#5aa0c0']; c.save();
    for (let i = 0; i < 26; i++) { const a = rnd(i) * 6.28, v = 260 + rnd(i + 3) * 380, xx = x + Math.cos(a) * v * u, yy = y + Math.sin(a) * v * u + 420 * u * u; c.globalAlpha = Math.max(0, 1 - u / 1.4); c.fillStyle = C[i % 4]; c.save(); c.translate(xx, yy); c.rotate(u * 8 + i); c.fillRect(-9, -5, 18, 10); c.restore(); } c.restore(); },
  plate(t, t0) { c.save(); c.globalAlpha = .9 * seg(t, t0, t0 + .4); c.fillStyle = '#faf4e4'; rr(70, 1525, 940, 150, 75); c.fill(); c.restore(); },
  meta(k) { return (window.APPMETA || {})[k] || {}; },
};
