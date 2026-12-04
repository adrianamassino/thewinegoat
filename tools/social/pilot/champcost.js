/* Reel "why does Champagne cost so much?" — v4 after the owner's third review (Dec 2026): "the photos are blurry and
   low quality, and placed in a banal way: make something of high quality".
   Look: real footage where good free footage exists (pour, champagne tower, vineyard hills, grapes dripping into a glass,
   a flute) — cut in GitHub Actions by footage.py and shown under the drawings — and, for the cellar steps that have no
   free footage, full-resolution photos framed in a gold arch over their own blurred light. Drawn scenes (bottle, riddling,
   disgorging, the big Prosecco autoclave) stay on champagne paper. Every step leaves a round picture badge at the top;
   at the end they all drop into the glass. Text on screen: the opening question, the spoken captions, a few numbers. */
'use strict';
const CO = ['hook', 'hand', 'juice', 'bottle', 'wait', 'cellar', 'riddle', 'disg', 'pros', 'pay', 'ask', 'end'];
const CE = {}; CO.forEach((s, i) => { CE[s] = i + 1 < CO.length ? S[CO[i + 1]] : TL.dur; });
const LN = (scene, n = 0) => TL.lines.filter((l) => l.scene === scene)[n];
const LI = (scene, n = 0) => TL.lines.indexOf(LN(scene, n));
const K = { paper: '#f6ecd4', paper2: '#ead7aa', edge: '#c9a463', ink: '#33240f', bronze: '#7a5320', gold: '#b8862b', goldL: '#e9c979', foam: '#fffaf0', green: '#2f5a3f' };
const PH = ['harvest-secateurs-hd', 'cellar-chalk-tunnel-hd', 'cellar-dusty-tour-hd', 'cellar-racks-ay-hd', 'bottles-shelf-hd', 'tank-steel-1-hd'];

window.ready = (async (prev) => { await prev;
  const load = (k, src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => { IMG[k] = i; ok(); }; i.onerror = () => no(new Error(src)); i.src = src; });
  await Promise.all([load('wmd', 'img/wordmark.webp'), load('gPress', 'img/goats/goat-pressing-grapes-in-basket-press.webp'), load('gBunch', 'img/goats/goat-looking-back-with-grape-bunch.webp'),
    ...PH.map((n) => load('p:' + n, `tools/social/assets/photos/${n}.jpg`))]);
  return true; })(window.ready);

/* ---------- timing: when a word is said (same estimate as the captions; a fraction of the line if the word is not found) ---------- */
function wordT(li, word, frac) { const l = TL.lines[li]; if (!l) return 0; const words = l.text.split(' ');
  const i = words.findIndex((w) => w.toLowerCase().replace(/[^\p{L}\d]/gu, '') === word);
  if (i < 0) return l.t + frac * l.d;
  const wt = words.map((w) => w.length + (/[,:.?]$/.test(w) ? 3 : 0) + 1.5), tot = wt.reduce((a, b) => a + b, 0);
  return l.t + wt.slice(0, i).reduce((a, b) => a + b, 0) / tot * l.d; }
const T = {
  hand1: S.hand + 1.45,
  kg: wordT(LI('juice'), '160', .07), press: wordT(LI('juice'), 'spremere', .45), litres: wordT(LI('juice'), '102', .71),
  each: wordT(LI('bottle'), 'ogni', .56) - .1,
  m15: wordT(LI('wait'), 'quindici', .72), vint: LN('wait', 1).t, y3: wordT(LI('wait', 1), 'anni', .82),
  gal: wordT(LI('cellar'), 'in', .39) - .1,
  dep: wordT(LI('riddle'), 'finché', .5) - .3,
  plug: wordT(LI('disg'), 'toglie', .34), dose: wordT(LI('disg'), 'aggiunge', .6),
  auto: S.pros + 1.55, big: wordT(LI('pros'), 'grandi', .53), weeks: wordT(LI('pros'), 'poche', .76),
  years: wordT(LI('pay'), 'anni', .72),
};

/* ---------- photos: framed in a gold arch over their own blurred, dimmed light ---------- */
const ARCH = { x: 100, y: 430, w: 880, h: 1010 };
function archPath(g = 0) { const { x, y, w, h } = ARCH; c.beginPath(); c.moveTo(x + g, y + h - g); c.lineTo(x + g, y + w / 2); c.arc(x + w / 2, y + w / 2, w / 2 - g, Math.PI, 0); c.lineTo(x + w - g, y + h - g); c.closePath(); }
function coverAt(im, x, y, w, h, s, fx, fy) { const sc = Math.max(w / im.width, h / im.height) * s, dw = im.width * sc, dh = im.height * sc;
  c.drawImage(im, x + Math.min(0, Math.max(w - dw, w / 2 - fx * dw)), y + Math.min(0, Math.max(h - dh, h / 2 - fy * dh)), dw, dh); }
function inArch(t, ph) {   // ph: [[photo, from, to, {s0, s1, x0, y0, x1, y1, desat}], ...] shown one after the other, dissolving
  let i = 0; ph.forEach((p, j) => { if (t >= p[1]) i = j; });
  const k = i ? seg(t, ph[i][1], ph[i][1] + .45) : 1;
  const at = (p) => { const [n, a, b, q = {}] = p, u = seg(t, a, b);
    return { im: IMG['p:' + n], s: lerp(q.s0 || 1.0, q.s1 || 1.08, u), fx: lerp(q.x0 ?? .5, q.x1 ?? q.x0 ?? .5, u), fy: lerp(q.y0 ?? .5, q.y1 ?? q.y0 ?? .5, u), desat: q.desat || 0 }; };
  const layers = i && k < 1 ? [[at(ph[i - 1]), 1], [at(ph[i]), k]] : [[at(ph[i]), 1]];
  for (const [p, a] of layers) { c.save(); c.globalAlpha = a; c.filter = 'blur(36px) brightness(.48) saturate(1.2)'; coverAt(p.im, -80, -80, W + 160, H + 160, 1.1 + (p.s - 1) * .6, 1 - p.fx, p.fy); c.restore(); }
  c.save(); c.fillStyle = 'rgba(40,24,6,.22)'; c.fillRect(0, 0, W, H); c.restore();
  c.save(); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 70; c.shadowOffsetY = 26; archPath(); c.fillStyle = '#1a1006'; c.fill(); c.restore();
  c.save(); archPath(); c.clip();
  for (const [p, a] of layers) { c.save(); c.globalAlpha = a; coverAt(p.im, ARCH.x, ARCH.y, ARCH.w, ARCH.h, p.s, p.fx, p.fy);
    if (p.desat) { c.globalCompositeOperation = 'saturation'; c.fillStyle = `rgba(128,128,128,${p.desat})`; c.fillRect(ARCH.x, ARCH.y, ARCH.w, ARCH.h); } c.restore(); }
  c.globalCompositeOperation = 'soft-light'; c.fillStyle = 'rgba(233,201,121,.22)'; c.fillRect(ARCH.x, ARCH.y, ARCH.w, ARCH.h); c.globalCompositeOperation = 'source-over';
  const ig = c.createLinearGradient(0, ARCH.y + ARCH.h - 300, 0, ARCH.y + ARCH.h); ig.addColorStop(0, 'rgba(20,12,4,0)'); ig.addColorStop(1, 'rgba(20,12,4,.3)'); c.fillStyle = ig; c.fillRect(ARCH.x, ARCH.y, ARCH.w, ARCH.h);
  c.restore();
  c.save(); archPath(); c.strokeStyle = 'rgba(233,201,121,.95)'; c.lineWidth = 3; c.stroke(); archPath(-16); c.strokeStyle = 'rgba(233,201,121,.45)'; c.lineWidth = 1.5; c.stroke(); c.restore(); }
function topShade(a) { const g = c.createLinearGradient(0, 0, 0, 760); g.addColorStop(0, `rgba(15,8,2,${a})`); g.addColorStop(1, 'rgba(15,8,2,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 760); }
function bottomShade(a) { const g = c.createLinearGradient(0, 1250, 0, H); g.addColorStop(0, 'rgba(15,8,2,0)'); g.addColorStop(1, `rgba(15,8,2,${a})`); c.fillStyle = g; c.fillRect(0, 1250, W, H - 1250); }

/* ---------- look ---------- */
function bgChamp(t, warm = 0) {
  const g = c.createRadialGradient(540, 820, 80, 540, 900, 1300); g.addColorStop(0, '#fbf3df'); g.addColorStop(.5, K.paper); g.addColorStop(.85, K.paper2); g.addColorStop(1, '#d9bd82');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  if (warm > 0) { c.fillStyle = `rgba(201,164,99,${.22 * warm})`; c.fillRect(0, 0, W, H); }
  c.save(); c.globalAlpha = .35; const lg = c.createLinearGradient(0, 0, W, H); lg.addColorStop(0, 'rgba(255,255,255,.7)'); lg.addColorStop(.5, 'rgba(255,255,255,0)'); c.fillStyle = lg; c.fillRect(0, 0, W, H); c.restore();
  for (let i = 0; i < 34; i++) { const sp = 18 + rnd(i) * 34, y = H - ((t * sp + rnd(i * 3) * H) % H), x = rnd(i * 7) * W + Math.sin(t * .7 + i) * 26, r = 3 + rnd(i * 5) * 7;
    c.strokeStyle = `rgba(184,134,43,${.18 + .2 * rnd(i * 2)})`; c.lineWidth = 2; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); }
}
function brandX(dark, a = 1) { if (a <= 0) return; const im = IMG.logo; c.save(); c.globalAlpha = Math.min(1, a); if (dark) { c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 18; }
  c.drawImage(im, 64, 150, 96, 96 * im.height / im.width); const wm = dark ? IMG.wm : IMG.wmd, wh = 92; c.drawImage(wm, 170, 204 - wh / 2, wh * wm.width / wm.height, wh); c.restore(); }
function titleTxt(s, y, size, col, k = 1) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); fitTxt(s, 540, y, size, 960, { serif: true, w: 800, col }); c.restore(); }
function bigNum(s, x, y, k, col) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.shadowColor = 'rgba(255,250,235,.95)'; c.shadowBlur = 26; fitTxt(s, 0, 0, 116, 460, { serif: true, w: 800, col }); c.restore(); }
function disc(x, y, r, o = {}) { c.save(); c.shadowColor = 'rgba(40,25,5,.38)'; c.shadowBlur = 34; c.shadowOffsetY = 10; c.fillStyle = o.bg || 'rgba(251,246,232,.97)';
  c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = o.ring || K.goldL; c.lineWidth = 8; c.beginPath(); c.arc(x, y, r - 14, 0, 7); c.stroke(); c.restore(); }
function sparkle(x, y, k, n = 9, r0 = 40, col = '#d9a93a') { if (k <= 0 || k >= 1) return; c.save(); c.fillStyle = col; c.globalAlpha = 1 - k;
  for (let i = 0; i < n; i++) { const an = i / n * 7 + .3, r = r0 + out(k) * 70; c.beginPath(); c.arc(x + Math.cos(an) * r, y + Math.sin(an) * r, 7 * (1 - k) + 2, 0, 7); c.fill(); } c.restore(); }
function capsLight(t, dark) {   // the spoken words, a few at a time; the current word in gold
  const l = TL.lines.find((x) => t >= x.t - .05 && t < x.t + x.d + .18); if (!l || l.scene === 'end' || l.scene === 'ask' || l.i === 0) return;
  const words = l.text.split(' '), wt = words.map((w) => w.length + (/[,:.?]$/.test(w) ? 3 : 0) + 1.5), tot = wt.reduce((a, b) => a + b, 0);
  let acc = 0; const st = wt.map((x) => { const s = acc; acc += x; return l.t + (s / tot) * l.d; });
  const chunks = []; let cur = [];
  words.forEach((w, i) => { const len = cur.reduce((a, j) => a + words[j].length + 1, 0); if (cur.length && (len + w.length > 17 || cur.length >= 3)) { chunks.push(cur); cur = []; } cur.push(i); if (/[,:.?]$/.test(w)) { chunks.push(cur); cur = []; } });
  if (cur.length) chunks.push(cur);
  let act = 0; st.forEach((s, i) => { if (t >= s) act = i; });
  const ch = chunks.find((g) => g.includes(act)), k = pop(t, st[ch[0]], .22);
  c.save(); c.translate(540, 1560); const sc = .92 + .08 * Math.min(k, 1.05); c.scale(sc, sc);
  let size = 80; c.font = `800 ${size}px "DM Sans"`; const up = ch.map((i) => words[i]); let ws = up.map((w) => c.measureText(w).width); const sp = 26; let tw = ws.reduce((a, b) => a + b, 0) + sp * (ch.length - 1);
  if (tw > 980) { size *= 980 / tw; c.font = `800 ${size}px "DM Sans"`; ws = up.map((w) => c.measureText(w).width); tw = ws.reduce((a, b) => a + b, 0) + sp * (ch.length - 1); }
  if (dark) { c.shadowColor = 'rgba(15,8,2,.9)'; c.shadowBlur = 24; c.shadowOffsetY = 4; } else { c.shadowColor = 'rgba(255,250,235,.95)'; c.shadowBlur = 22; }
  const now = dark ? '#f3d488' : K.gold, past = dark ? K.foam : K.ink, next = dark ? 'rgba(255,250,240,.5)' : 'rgba(51,36,15,.35)';
  let x = -tw / 2; ch.forEach((i, n) => { txt(up[n], x, 0, size, { al: 'left', w: 800, col: i === act ? now : (i < act ? past : next) }); x += ws[n] + sp; });
  c.restore(); }

/* ---------- small pictures ---------- */
function hourglass(x, y, s, k) { c.save(); c.translate(x, y); c.scale(s, s); const w = 70, h = 92;
  const glass = () => { c.beginPath(); c.moveTo(-w, -h); c.lineTo(w, -h); c.bezierCurveTo(w, -h * .3, 14, -16, 12, 0); c.bezierCurveTo(14, 16, w, h * .3, w, h); c.lineTo(-w, h);
    c.bezierCurveTo(-w, h * .3, -14, 16, -12, 0); c.bezierCurveTo(-14, -16, -w, -h * .3, -w, -h); c.closePath(); };
  glass(); c.fillStyle = 'rgba(255,255,255,.6)'; c.fill();
  c.save(); glass(); c.clip(); c.fillStyle = K.gold;
  const topH = (1 - k) * (h - 10); if (topH > 1) c.fillRect(-w, -topH, 2 * w, topH);
  const bh = k * (h - 12); c.beginPath(); c.moveTo(-w, h); c.lineTo(-w, h - bh * .5); c.quadraticCurveTo(0, h - bh * 1.5, w, h - bh * .5); c.lineTo(w, h); c.closePath(); c.fill();
  if (k > 0 && k < 1) c.fillRect(-3, -2, 6, h - bh * .9);
  c.restore();
  glass(); c.strokeStyle = K.bronze; c.lineWidth = 8; c.lineJoin = 'round'; c.stroke();
  c.fillStyle = K.bronze; rr(-w - 16, -h - 24, 2 * w + 32, 20, 8); c.fill(); rr(-w - 16, h + 4, 2 * w + 32, 20, 8); c.fill();
  c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(-w + 18, -h + 16); c.lineTo(-w + 26, -h * .42); c.stroke();
  c.restore(); }
function icon(n, col = K.bronze) { c.save(); c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 6; c.lineCap = 'round'; c.lineJoin = 'round';
  if (n === 0) {        // a bunch of grapes: picked by hand
    c.beginPath(); c.moveTo(2, -22); c.quadraticCurveTo(6, -32, 16, -36); c.stroke(); c.beginPath(); c.ellipse(-10, -30, 12, 6, -.5, 0, 7); c.fill();
    for (const [x, y] of [[-17, -12], [0, -12], [17, -12], [-8.5, 4], [8.5, 4], [0, 20]]) { c.beginPath(); c.arc(x, y, 9, 0, 7); c.fill(); } }
  else if (n === 1) {   // a drop of must: little juice from a lot of grapes
    c.beginPath(); c.moveTo(0, -34); c.bezierCurveTo(10, -18, 24, -4, 24, 10); c.arc(0, 10, 24, 0, Math.PI); c.bezierCurveTo(-24, -4, -10, -18, 0, -34); c.fill();
    c.fillStyle = 'rgba(255,255,255,.65)'; c.beginPath(); c.ellipse(-9, 8, 5, 9, .3, 0, 7); c.fill(); }
  else if (n === 2) {   // a bottle: the bubbles are made inside it
    rr(-15, -4, 30, 42, 8); c.fill(); c.beginPath(); c.moveTo(-15, 2); c.quadraticCurveTo(-14, -14, -7, -18); c.lineTo(7, -18); c.quadraticCurveTo(14, -14, 15, 2); c.fill(); rr(-6, -34, 12, 20, 3); c.fill(); rr(-8, -40, 16, 8, 3); c.fill(); }
  else if (n === 3) hourglass(0, 0, .3, .55);   // time
  else if (n === 4) {   // a gallery dug into the chalk
    c.beginPath(); c.moveTo(-28, 34); c.lineTo(-28, 2); c.arc(0, 2, 28, Math.PI, 0); c.lineTo(28, 34); c.stroke(); c.lineWidth = 4;
    c.beginPath(); c.moveTo(-14, 34); c.lineTo(-14, 6); c.arc(0, 6, 14, Math.PI, 0); c.lineTo(14, 34); c.stroke(); c.lineWidth = 6; c.beginPath(); c.moveTo(-38, 36); c.lineTo(38, 36); c.stroke(); }
  else if (n === 5) {   // turning: riddling
    const a0 = -.3 * Math.PI, a1 = 1.35 * Math.PI, r = 24; c.beginPath(); c.arc(0, 0, r, a0, a1); c.stroke();
    const ex = Math.cos(a1) * r, ey = Math.sin(a1) * r, dx = -Math.sin(a1), dy = Math.cos(a1);
    for (const sd of [-1, 1]) { const an = Math.atan2(-dy, -dx) + sd * .6; c.beginPath(); c.moveTo(ex, ey); c.lineTo(ex + Math.cos(an) * 14, ey + Math.sin(an) * 14); c.stroke(); } }
  else if (n === 6) {   // ice: disgorging
    for (let i = 0; i < 3; i++) { c.save(); c.rotate(i * Math.PI / 3); c.beginPath(); c.moveTo(0, -32); c.lineTo(0, 32); c.moveTo(-9, -23); c.lineTo(0, -14); c.lineTo(9, -23); c.moveTo(-9, 23); c.lineTo(0, 14); c.lineTo(9, 23); c.stroke(); c.restore(); } }
  c.restore(); }
function bunch(x, y, s, col, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  c.strokeStyle = '#6b4a22'; c.lineWidth = 8; c.beginPath(); c.moveTo(0, -95); c.quadraticCurveTo(8, -120, 26, -130); c.stroke();
  c.fillStyle = '#6f9a4c'; c.beginPath(); c.ellipse(-34, -104, 34, 20, -.5, 0, 7); c.fill();
  const rows = [5, 5, 4, 4, 3, 2, 1]; let yy = -80;
  rows.forEach((n) => { for (let i = 0; i < n; i++) { const xx = (i - (n - 1) / 2) * 30; const g = c.createRadialGradient(xx - 6, yy - 6, 2, xx, yy, 17);
    g.addColorStop(0, col === 'w' ? '#f6f1b8' : '#9a74b4'); g.addColorStop(1, col === 'w' ? '#b6b85a' : '#45275a'); c.fillStyle = g; c.beginPath(); c.arc(xx, yy, 16, 0, 7); c.fill(); } yy += 25; });
  c.restore(); }
function img(im, x, y, w, k, rot = 0) { if (k <= 0 || !im) return; c.save(); c.translate(x, y); c.scale(k, k); c.rotate(rot); c.drawImage(im, -w / 2, -w / 2 * im.height / im.width, w, w * im.height / im.width); c.restore(); }
function flute(x, y, s, f, t) { c.save(); c.translate(x, y); c.scale(s, s);
  c.save(); c.beginPath(); c.moveTo(-90, -440); c.quadraticCurveTo(-96, -40, -10, 40); c.lineTo(10, 40); c.quadraticCurveTo(96, -40, 90, -440); c.closePath(); c.clip();
  c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(-100, -450, 200, 500);
  const h = 470 * f; const g = c.createLinearGradient(0, 40 - h, 0, 40); g.addColorStop(0, '#fbefb8'); g.addColorStop(1, '#e2c25c'); c.fillStyle = g; c.fillRect(-100, 40 - h, 200, h);
  for (let i = 0; i < 18; i++) { const sp = 120 + rnd(i) * 160, yy = 30 - ((t * sp + rnd(i * 3) * 400) % Math.max(1, h)), xx = (rnd(i * 7) - .5) * 120; if (h > 20) bubble(xx, yy, 4 + rnd(i) * 6, .9); } c.restore();
  c.beginPath(); c.moveTo(-90, -440); c.quadraticCurveTo(-96, -40, -10, 40); c.lineTo(-10, 330); c.lineTo(-110, 360); c.lineTo(110, 360); c.lineTo(10, 330); c.lineTo(10, 40); c.quadraticCurveTo(96, -40, 90, -440); c.closePath();
  c.strokeStyle = 'rgba(122,83,32,.65)'; c.lineWidth = 7; c.stroke();
  c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(-62, -400); c.quadraticCurveTo(-66, -150, -30, -40); c.stroke();
  c.restore(); }
function lock(x, y, col) { c.save(); c.translate(x, y); c.fillStyle = col; c.strokeStyle = col; c.lineWidth = 6; rr(-16, -6, 32, 26, 5); c.fill(); c.beginPath(); c.arc(0, -8, 11, Math.PI, 0); c.stroke(); c.restore(); }
function pitcher(x, y, rot, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); c.scale(k, k);   // the small jug of dosage liqueur
  c.fillStyle = K.foam; c.strokeStyle = K.bronze; c.lineWidth = 6; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(-40, -50); c.lineTo(-66, -62); c.lineTo(-46, -26); c.quadraticCurveTo(-54, 14, -36, 50); c.lineTo(36, 50); c.quadraticCurveTo(52, 10, 40, -50); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(42, -36); c.bezierCurveTo(82, -36, 84, 22, 44, 26); c.stroke();
  c.fillStyle = K.goldL; c.beginPath(); c.ellipse(-2, -48, 36, 6, 0, 0, 7); c.fill(); c.fillStyle = K.gold; rr(-46, -4, 92, 14, 4); c.fill(); c.restore(); }
function jug(x, y, k, fill, t) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k);   // a glass measuring jug
  const body = () => { c.beginPath(); c.moveTo(-112, -230); c.lineTo(-150, -262); c.lineTo(-120, -196); c.lineTo(-140, 132); c.quadraticCurveTo(-142, 160, -112, 160); c.lineTo(112, 160); c.quadraticCurveTo(142, 160, 140, 132); c.lineTo(112, -230); c.closePath(); };
  c.save(); body(); c.clip(); c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(-160, -270, 320, 440);
  const h = 380 * .8 * fill, g = c.createLinearGradient(0, 160 - h, 0, 160); g.addColorStop(0, '#f6e7a0'); g.addColorStop(1, '#d8b24a'); c.fillStyle = g; c.fillRect(-160, 160 - h, 320, h);
  c.restore();
  body(); c.strokeStyle = K.bronze; c.lineWidth = 8; c.lineJoin = 'round'; c.stroke();
  c.beginPath(); c.moveTo(116, -190); c.bezierCurveTo(215, -190, 225, 60, 136, 80); c.stroke();
  c.lineWidth = 5; for (let i = 0; i < 6; i++) { const yy = 120 - i * 56, w = i % 2 ? 26 : 46; c.beginPath(); c.moveTo(-104, yy); c.lineTo(-104 + w, yy); c.stroke(); }
  const ly = 160 - 380 * .8; c.strokeStyle = '#a5322a'; c.lineWidth = 6; c.setLineDash([18, 10]); c.beginPath(); c.moveTo(-150, ly); c.lineTo(150, ly); c.stroke(); c.setLineDash([]);
  lock(-180, ly, '#a5322a'); c.restore(); }

/* ---------- the row of picture badges: one per step that adds to the price ---------- */
const BT = [CE.hand - .55, T.litres + .55, CE.bottle - .45, CE.wait - .55, CE.cellar - .55, CE.riddle - .55, CE.disg - .45];
const BX = (i) => 540 + (i - 3) * 122, BY = 330;
function badgeIcon(i, x, y, k, a = 1, dark = false) { if (k <= 0 || a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(k, k);
  c.shadowColor = 'rgba(20,12,4,.45)'; c.shadowBlur = 16; c.shadowOffsetY = 5; c.fillStyle = dark ? 'rgba(26,15,4,.66)' : K.foam; c.beginPath(); c.arc(0, 0, 44, 0, 7); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = dark ? K.goldL : K.gold; c.lineWidth = dark ? 3 : 5; c.beginPath(); c.arc(0, 0, 38, 0, 7); c.stroke(); c.scale(.8, .8); icon(i, dark ? K.goldL : K.bronze); c.restore(); }
function badgeRow(t, dark) { if (t >= S.pay) return; const vis = 1 - seg(t, S.pros - .05, S.pros + .25); if (vis <= 0) return;
  BT.forEach((bt, i) => { const k = pop(t, bt, .4); if (k > 0) { badgeIcon(i, BX(i), BY, k, vis, dark); sparkle(BX(i), BY, seg(t, bt, bt + .55), 9, 40, dark ? '#f3d488' : '#d9a93a'); } }); }
/* ---------- shots: each draws a full frame; consecutive shots cross-dissolve ---------- */
function hourglassLine(x, y, s, k) {   // the same hourglass, drawn as fine gold lines over footage
  c.save(); c.translate(x, y); c.scale(s, s); const w = 70, h = 92, gold = '#f3d488';
  const glass = () => { c.beginPath(); c.moveTo(-w, -h); c.lineTo(w, -h); c.bezierCurveTo(w, -h * .3, 14, -16, 12, 0); c.bezierCurveTo(14, 16, w, h * .3, w, h); c.lineTo(-w, h);
    c.bezierCurveTo(-w, h * .3, -14, 16, -12, 0); c.bezierCurveTo(-14, -16, -w, -h * .3, -w, -h); c.closePath(); };
  c.save(); glass(); c.clip(); c.fillStyle = 'rgba(243,212,136,.85)';
  const topH = (1 - k) * (h - 10); if (topH > 1) c.fillRect(-w, -topH, 2 * w, topH);
  const bh = k * (h - 12); c.beginPath(); c.moveTo(-w, h); c.lineTo(-w, h - bh * .5); c.quadraticCurveTo(0, h - bh * 1.5, w, h - bh * .5); c.lineTo(w, h); c.closePath(); c.fill();
  if (k > 0 && k < 1) for (let i = 0; i < 9; i++) { const yy = ((NOW * 3 + i / 9) % 1) * (h - bh * .9); c.beginPath(); c.arc((rnd(i) - .5) * 4, yy, 2.2, 0, 7); c.fill(); }
  c.restore();
  c.shadowColor = 'rgba(243,212,136,.8)'; c.shadowBlur = 18; glass(); c.strokeStyle = gold; c.lineWidth = 3.5; c.lineJoin = 'round'; c.stroke();
  c.beginPath(); c.moveTo(-w - 18, -h - 12); c.lineTo(w + 18, -h - 12); c.moveTo(-w - 18, h + 12); c.lineTo(w + 18, h + 12); c.lineWidth = 5; c.lineCap = 'round'; c.stroke();
  for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(sd * (w + 8), -h - 12); c.lineTo(sd * (w + 8), h + 12); c.lineWidth = 3; c.stroke(); }
  c.restore(); }
function shHook(t) { const l2 = LN('hook', 1).t;   // footage: champagne poured into a crystal glass
  topShade(.6); bottomShade(.35);
  const qa = 1 - seg(t, l2 - .3, l2 - .05);
  if (qa > 0) { c.save(); c.shadowColor = 'rgba(15,8,2,.9)'; c.shadowBlur = 40; titleTxt(TX.q1, 420, 98, K.foam, qa * pop(t, .3, .4)); titleTxt(TX.q2, 535, 108, '#f3d488', qa * pop(t, .7, .4)); c.restore(); } }
function shTower(t) { const l2 = LN('hook', 1).t;   // footage: a champagne tower; "you pay for time": a fine gold hourglass
  topShade(.45); bottomShade(.5);
  const k = pop(t, l2 + .15, .5); if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); hourglassLine(540, 560, 1.25 * Math.min(k, 1.04), seg(t, l2 + .3, S.hand + .4)); c.restore(); } }
function shHills(t) { topShade(.4); bottomShade(.55); }   // footage: vineyard hills at sunset
function shHand(t) { inArch(t, [['harvest-secateurs-hd', T.hand1, S.juice + .3, { s0: 1.02, s1: 1.12, x0: .42, y0: .42, x1: .45, y1: .38 }]]); }
function shJuice(t) {   // footage: white grapes on the vine (160 kg), then sparkling wine poured into a glass (at most 102 litres)
  topShade(.45); bottomShade(.45);
  const sw = io(seg(t, T.litres - .25, T.litres + .25)), k1 = pop(t, T.kg, .45) * (1 - sw), k2 = pop(t, T.litres, .45);
  const num = (s, x, k, col, size) => { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.shadowColor = 'rgba(15,8,2,.85)'; c.shadowBlur = 34; c.translate(x, 470); c.scale(Math.min(k, 1.06), Math.min(k, 1.06)); fitTxt(s, 0, 0, size, 900, { serif: true, w: 800, col }); c.restore(); };
  num(TX.kgN, 540 - sw * 260, k1, K.foam, 150); num(TX.lN, 540 + (1 - Math.min(1, k2)) * 260, k2, '#f3d488', 170); }

const GX = (q) => 540 + (q - 2) * 190, GY = (r) => 720 + r * 280;
function shBottle(t) { bgChamp(t, 0); const a = S.bottle, e = T.each, g = io(seg(t, e, e + .7)), capT = a + 1.25;
  // one bottle: sugar and yeast go in, the crown cap closes it, the bubbles are born inside ... and so in every single bottle
  if (g > 0) for (let r = 0; r < 3; r++) for (let q = 0; q < 5; q++) { if (r === 1 && q === 2) continue; const k = pop(t, e + .3 + (r * 5 + q) * .045, .35);
    if (k > 0) bottle({ x: GX(q), y: GY(r), s: .2 * k, cap: 'crown', noShadow: true, inside: () => fizz(t, 12, 1, r * 5 + q) }); }
  bottle({ x: lerp(540, GX(2), g), y: lerp(980, GY(1), g), s: lerp(.78, .2, g), cap: t > capT ? 'crown' : 'none', capY: t > capT ? -70 * (1 - out(seg(t, capT, capT + .25))) : 0, noShadow: g > .05, inside: () => {
    YST.slice(0, 4).forEach((q, j) => { const d = out(seg(t, a + .25 + j * .14, a + .85 + j * .14)); yeast(q[0] * .8, lerp(-1300, q[1], d) + Math.sin(t * 2 + j) * 4, 28, { mouth: .3 }); });
    CUBES.forEach((q, j) => { const d = out(seg(t, a + .1 + j * .12, a + .6 + j * .12)); sugar(q[0], lerp(-1300, q[1] - 40, d), .85 * (1 - seg(t, a + 1.7, e)), t + j); });
    fizz(t, 30, seg(t, a + 1.4, a + 2.3), 3); } });
}
function shWait(t) { inArch(t, [['cellar-chalk-tunnel-hd', S.wait, S.cellar + .3, { s0: 1.0, s1: 1.12, x0: .5, y0: .58, y1: .5 }]]);
  const months = Math.round(lerp(lerp(0, 15, out(seg(t, S.wait + .3, T.m15 + .3))), 36, io(seg(t, T.vint + .1, T.y3 - .1)))), yrs = seg(t, T.y3, T.y3 + .3);
  const k = pop(t, S.wait + .3, .45); if (k <= 0) return;
  c.save(); c.translate(540, ARCH.y + ARCH.h - 210); c.scale(k * .72, k * .72); disc(0, 0, 230);
  c.lineWidth = 22; c.lineCap = 'round'; c.strokeStyle = 'rgba(184,134,43,.18)'; c.beginPath(); c.arc(0, 0, 172, 0, 7); c.stroke();
  c.strokeStyle = K.gold; c.beginPath(); c.arc(0, 0, 172, -Math.PI / 2, -Math.PI / 2 + months / 36 * Math.PI * 2); c.stroke();
  if (yrs < 1) { c.save(); c.globalAlpha = 1 - yrs; txt(String(months), 0, -18, 150, { serif: true, w: 800, col: K.ink }); txt(TX.months, 0, 80, 44, { w: 700, col: K.bronze }); c.restore(); }
  if (yrs > 0) { c.save(); c.globalAlpha = Math.min(1, yrs * 1.5); const s = back(yrs); c.scale(s, s); txt('3', 0, -20, 172, { serif: true, w: 800, col: K.gold }); txt(TX.years, 0, 84, 48, { w: 700, col: K.bronze }); c.restore(); }
  c.restore(); }
function shCellar(t) { inArch(t, [['cellar-dusty-tour-hd', S.cellar, T.gal + .45, { s0: 1.5, s1: 1.58, x0: .12, x1: .16, y0: .52, y1: .48, desat: .72 }],
  ['cellar-racks-ay-hd', T.gal, S.riddle + .3, { s0: 1.0, s1: 1.16, x0: .36, y0: .46, x1: .34, y1: .43 }]]); }
function shRiddle1(t) { inArch(t, [['bottles-shelf-hd', S.riddle, T.dep + .3, { s0: 1.06, s1: 1.16, x0: .44, y0: .6, x1: .52, y1: .5 }]]); }
function shRiddle2(t) { bgChamp(t, .25); const a = T.dep + .15, n = 4, st = Math.max(.45, (CE.riddle - a - .35) / n);
  // a turn and a bit more tilt every day, until the bottle stands on its head and the deposit rests on the cap
  const step = Math.max(0, Math.min(n, Math.floor((t - a) / st))), sub = t < a ? 0 : step >= n ? 0 : io(seg(t - a - step * st, 0, .3)), p = Math.min(1, (step + sub) / n);
  const th = lerp(.6, .94, p) * Math.PI, s = .62, H0 = { x: 780, y: 1200 };     // the neck pivots in the hole of the rack
  const cx = H0.x - 515 * s * Math.sin(th), cy = H0.y + 515 * s * Math.cos(th);
  // the plank of the riddling rack behind, with its holes
  c.save(); c.translate(H0.x + 30, H0.y - 40); c.rotate(-.18); const wg = c.createLinearGradient(-170, 0, 170, 0); wg.addColorStop(0, '#9b6d3c'); wg.addColorStop(.5, '#c79a63'); wg.addColorStop(1, '#8a5f31');
  c.fillStyle = wg; c.shadowColor = 'rgba(60,35,10,.35)'; c.shadowBlur = 24; rr(-150, -560, 300, 900, 18); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = 'rgba(60,35,12,.55)'; for (const yy of [-430, 300]) { c.beginPath(); c.ellipse(0, yy, 70, 46, 0, 0, 7); c.fill(); }
  c.strokeStyle = 'rgba(90,60,25,.35)'; c.lineWidth = 3; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(-130 + i * 52, -540); c.lineTo(-130 + i * 52 + 8, 320); c.stroke(); } c.restore();
  c.save(); c.translate(H0.x, H0.y); c.rotate(-.18); c.fillStyle = 'rgba(60,35,12,.6)'; c.beginPath(); c.ellipse(0, 0, 70, 46, 0, 0, 7); c.fill(); c.restore();
  bottle({ x: cx, y: cy, s, rot: th, cap: 'crown', noShadow: true, inside: () => {
    const yc = lerp(-300, -945, io(p)), spread = lerp(190, 30, p);
    for (let i = 0; i < 52; i++) { const yy = Math.min(-60, yc + (rnd(i) - .5) * 2 * spread), hw = yy > -500 ? 118 : yy > -790 ? lerp(118, 32, (-500 - yy) / 290) : 30;
      const xx = hw * lerp(.9, .1, p) * (.82 + rnd(i * 3) * .18) + (rnd(i * 5) - .5) * lerp(10, 40, p);
      c.fillStyle = `rgba(110,80,40,${.75 + rnd(i * 7) * .2})`; c.beginPath(); c.arc(xx, yy, 5 + rnd(i * 2) * 5, 0, 7); c.fill(); }
    const tw = (step + sub) * Math.PI / 2; c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 16; c.lineCap = 'round'; const mx = Math.sin(tw) * 92;   // the chalk mark shows each quarter turn
    c.beginPath(); c.moveTo(mx, -50); c.lineTo(mx, -170); c.stroke(); } });
  // the front edge of the hole, over the neck
  c.save(); c.translate(H0.x, H0.y); c.rotate(-.18); c.strokeStyle = '#8a5f31'; c.lineWidth = 16; c.beginPath(); c.ellipse(0, 0, 66, 42, 0, .15, Math.PI - .15); c.stroke(); c.restore();
  // the turning arrow by the base, a little jump on every turn
  const bx = cx - 515 * s * Math.sin(th) * .95, by = cy + 515 * s * Math.cos(th) * .95, jk = step < n ? 1 + .25 * Math.sin(seg(t - a - step * st, 0, .3) * Math.PI) : 1;
  c.save(); c.translate(Math.max(120, bx - 40), Math.max(470, by - 60)); c.scale(jk * pop(t, a, .35), jk * pop(t, a, .35)); disc(0, 0, 70); c.rotate(t * 1.5); c.scale(1.1, 1.1); icon(5); c.restore();
}
function shDisg(t) { bgChamp(t, 0); const a = S.disg, up = io(seg(t, T.plug - .5, T.plug)), pp = seg(t, T.plug, T.plug + .8), dr = seg(t, T.dose, T.dose + .75), ck = seg(t, CE.disg - 1.05, CE.disg - .65);
  // the neck, head down, in a bath of ice; the bottle turns up, the frozen plug of deposit shoots out, a drop of dosage, the cork
  const tray = 1 - io(seg(t, T.plug - .55, T.plug - .1));
  if (tray > 0) { c.save(); c.globalAlpha = tray; c.translate(540, 1270 + (1 - tray) * 200);
    c.fillStyle = 'rgba(170,215,235,.9)'; rr(-300, -70, 600, 150, 30); c.fill(); for (let i = 0; i < 10; i++) { c.fillStyle = 'rgba(255,255,255,.85)'; rr(-270 + i * 56, -60 + (i % 2) * 34, 44, 38, 9); c.fill(); }
    c.restore();
    c.save(); c.globalAlpha = tray; c.translate(880, 1120); const sk = pop(t, a + .3, .4); c.scale(sk, sk); disc(0, 0, 74, { ring: '#9ccbe0' }); c.rotate(t * .8); icon(6, '#2c6e8f'); c.restore(); }
  const rot = lerp(Math.PI, 2 * Math.PI, up), by = lerp(900, 1000, up), BS = .7;
  bottle({ x: 540, y: by, s: BS, rot, ice: seg(t, a + .2, a + 1.1) * (1 - pp), cap: pp > 0 ? (ck > 0 ? 'cork' : 'none') : 'crown', cage: ck, capY: ck > 0 ? -90 * (1 - out(ck)) : 0, level: lerp(.88, .95, dr),
    solid: seg(t, CE.disg - .55, CE.disg - .15) * .9, label: seg(t, CE.disg - .5, CE.disg - .1), noShadow: up < .9, inside: () => {
      if (pp <= 0) { c.fillStyle = 'rgba(110,80,40,.95)'; c.beginPath(); c.ellipse(0, -950, 28, 34, 0, 0, 7); c.fill(); }
      fizz(t, 16, .7, 9); } });
  if (pp > 0 && pp < 1) { const top = by - 515 * BS, x = 540 + out(pp) * 360, y = top - out(pp) * 330 + pp * pp * 420;   // the frozen plug flies away
    c.save(); c.translate(x, y); c.rotate(pp * 7); c.fillStyle = '#e9f4f8'; rr(-40, -30, 80, 60, 14); c.fill(); c.fillStyle = 'rgba(110,80,40,.9)'; rr(-22, -12, 44, 26, 9); c.fill(); c.restore();
    for (let i = 0; i < 12; i++) { const an = -Math.PI / 2 + (rnd(i) - .5) * 1.6, r = out(pp) * (120 + rnd(i * 3) * 140); bubble(540 + Math.cos(an) * r, top + Math.sin(an) * r, 6 + rnd(i) * 8, 1 - pp); } }
  if (dr > 0 && dr < 1) { const top = by - 515 * BS;   // a small jug tips one golden drop into the neck
    pitcher(650, top - 150, -.62 * out(seg(dr, 0, .3)), 1.2 * pop(t, T.dose, .3));
    const dy = lerp(top - 165, top + 40, seg(dr, .3, .8) ** 2); if (dr > .3 && dr < .82) { c.fillStyle = '#e2b84a'; c.beginPath(); c.arc(542, dy, 15, 0, 7); c.fill(); c.beginPath(); c.moveTo(542 - 15, dy); c.quadraticCurveTo(542, dy - 40, 542 + 15, dy); c.fill(); } }
}
function shTank(t) { inArch(t, [['tank-steel-1-hd', S.pros, T.auto + .3, { s0: 1.3, s1: 1.22, x0: .5, y0: .78, x1: .45, y1: .22 }]]); }
function autoclave(t, press) {   // world coordinates: tank from x 300 to 900, dome top ~ y 250, floor at y 1430
  const X = 600, L = 300, R = 900, top = 380, bot = 1230, floor = 1430, rx = (R - L) / 2;
  c.fillStyle = 'rgba(80,55,20,.2)'; c.beginPath(); c.ellipse(X, floor + 4, 430, 34, 0, 0, 7); c.fill();
  for (const lx of [L + 80, X, R - 80]) { c.fillStyle = '#7f868d'; rr(lx - 17, bot + 40, 34, floor - bot - 40, 6); c.fill(); c.fillStyle = '#5f666d'; rr(lx - 34, floor - 16, 68, 20, 6); c.fill(); }
  const g = c.createLinearGradient(L, 0, R, 0); [[0, '#5d646b'], [.1, '#9aa2a9'], [.26, '#eef2f4'], [.4, '#b2b9bf'], [.56, '#f4f7f8'], [.72, '#a1a8af'], [.88, '#798087'], [1, '#555b61']].forEach(([o, col]) => g.addColorStop(o, col));
  c.fillStyle = g; c.beginPath(); c.moveTo(L, top); c.lineTo(L, bot); c.ellipse(X, bot, rx, 92, 0, Math.PI, 0, true); c.lineTo(R, top); c.ellipse(X, top, rx, 130, 0, 0, Math.PI, true); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(50,56,62,.55)'; c.lineWidth = 4; c.stroke();
  c.strokeStyle = 'rgba(50,56,62,.3)'; c.lineWidth = 3; for (const y of [560, 760, 960, 1160]) { c.beginPath(); c.ellipse(X, y, rx, 26, 0, 0, Math.PI); c.stroke(); }
  c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(X - 70, top - 60, 120, 30, -.1, 0, 7); c.fill();
  // pipe and valve on the dome, pipe down the side
  c.strokeStyle = '#8a9198'; c.lineWidth = 26; c.lineCap = 'round'; c.beginPath(); c.moveTo(X + 40, top - 120); c.lineTo(X + 40, top - 190); c.lineTo(R + 70, top - 190); c.lineTo(R + 70, 1180); c.lineTo(R, 1180); c.stroke();
  c.fillStyle = '#b3261e'; c.beginPath(); c.arc(R + 70, 700, 34, 0, 7); c.fill(); c.strokeStyle = '#7d1913'; c.lineWidth = 7; c.beginPath(); c.arc(R + 70, 700, 34, 0, 7); c.moveTo(R + 36, 700); c.lineTo(R + 104, 700); c.moveTo(R + 70, 666); c.lineTo(R + 70, 734); c.stroke();
  // the name plate
  c.save(); c.shadowColor = 'rgba(40,30,10,.3)'; c.shadowBlur = 12; rr(X - 190, 640, 380, 110, 16); c.fillStyle = K.foam; c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = K.gold; c.lineWidth = 6; rr(X - 176, 654, 352, 82, 10); c.stroke();
  fitTxt(TX.prosecco, X, 697, 64, 320, { serif: true, w: 800, col: K.bronze }); c.restore();
  // the pressure gauge: the needle rises as the bubbles build up
  c.save(); c.translate(L + 130, 520); c.fillStyle = '#4b5157'; c.beginPath(); c.arc(0, 0, 70, 0, 7); c.fill(); c.fillStyle = K.foam; c.beginPath(); c.arc(0, 0, 58, 0, 7); c.fill();
  c.strokeStyle = '#b3261e'; c.lineWidth = 9; c.beginPath(); c.arc(0, 0, 46, -.35, .75); c.stroke();
  c.strokeStyle = K.ink; c.lineWidth = 4; for (let i = 0; i <= 8; i++) { const an = lerp(-3.9, .75, i / 8); c.beginPath(); c.moveTo(Math.cos(an) * 40, Math.sin(an) * 40); c.lineTo(Math.cos(an) * 52, Math.sin(an) * 52); c.stroke(); }
  const na = lerp(-3.9, .45, out(press)) + Math.sin(t * 40) * .02 * (press > 0 && press < 1); c.strokeStyle = '#b3261e'; c.lineWidth = 6; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(na) * 46, Math.sin(na) * 46); c.stroke();
  c.fillStyle = K.ink; c.beginPath(); c.arc(0, 0, 8, 0, 7); c.fill(); c.restore();
  // the sight glass: wine full of bubbles racing up
  c.save(); rr(R - 120, 500, 52, 640, 26); c.fillStyle = '#3e454b'; c.fill(); rr(R - 112, 508, 36, 624, 18); c.clip();
  const sg = c.createLinearGradient(0, 520, 0, 1130); sg.addColorStop(0, '#f6e7a0'); sg.addColorStop(1, '#d8b24a'); c.fillStyle = sg; c.fillRect(R - 112, 560, 36, 580);
  for (let i = 0; i < 26; i++) { const sp = 300 + rnd(i) * 300 + press * 300, y = 1130 - ((t * sp + rnd(i * 3) * 600) % 580), x = R - 94 + (rnd(i * 7) - .5) * 20; bubble(x, y, 3 + rnd(i) * 4, .5 + press * .5); }
  c.restore();
  // the manhole door
  c.save(); c.translate(X, 1110); const dg = c.createLinearGradient(-110, 0, 110, 0); dg.addColorStop(0, '#8d949b'); dg.addColorStop(.5, '#e4e9ec'); dg.addColorStop(1, '#8d949b');
  c.fillStyle = dg; c.beginPath(); c.ellipse(0, 0, 112, 84, 0, 0, 7); c.fill(); c.strokeStyle = '#4b5157'; c.lineWidth = 8; c.stroke();
  c.fillStyle = '#4b5157'; for (let i = 0; i < 12; i++) { const an = i / 12 * Math.PI * 2; c.beginPath(); c.arc(Math.cos(an) * 96, Math.sin(an) * 70, 6, 0, 7); c.fill(); }
  c.strokeStyle = '#5d646b'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(-60, 0); c.lineTo(60, 0); c.stroke(); c.restore();
}
function calendarWeeks(x, y, k, u) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k);
  c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 16; c.shadowOffsetY = 6; c.fillStyle = K.foam; rr(-86, -76, 172, 160, 18); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = K.gold; rr(-86, -76, 172, 40, [18, 18, 0, 0]); c.fill(); c.fillStyle = K.bronze; rr(-50, -92, 14, 32, 6); c.fill(); rr(36, -92, 14, 32, 6); c.fill();
  for (let r = 0; r < 3; r++) { for (let d = 0; d < 7; d++) { c.fillStyle = 'rgba(122,83,32,.45)'; c.beginPath(); c.arc(-63 + d * 21, -8 + r * 34, 6, 0, 7); c.fill(); }
    const s = seg(u, r * .22, r * .22 + .2); if (s > 0) { c.strokeStyle = '#2f7a4a'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(-74, -8 + r * 34); c.lineTo(lerp(-74, 74, s), -8 + r * 34); c.stroke(); } }
  c.restore(); }
function shAutoclave(t) { bgChamp(t, 0); const a = T.auto, z = io(seg(t, a, T.big + .45)), zoom = lerp(1.75, 1, z), fx = lerp(600, 540, z), fy = lerp(1260, 960, z);
  // starts at the foot of the tank, next to a goat and a Champagne bottle, then pulls back to show how big it is
  c.save(); c.translate(540, 960); c.scale(zoom, zoom); c.translate(-fx, -fy);
  autoclave(t, seg(t, T.big, CE.pros));
  bottle({ x: 440, y: 1430 - 75, s: .145, cap: 'cork', cage: 1, foil: 1, solid: 1, label: 1, noShadow: true });
  img(IMG.gBunch, 760, 1430 - 140, 170, 1, Math.sin(t * 2.4) * .02);
  c.restore();
  const wk = seg(t, T.weeks, CE.pros - .25); calendarWeeks(930, 330, pop(t, T.weeks - .1, .4), wk);
  const hg = pop(t, T.weeks + .5, .4); if (hg > 0) { c.save(); c.translate(170, 1250); c.scale(hg, hg); disc(0, 0, 80); hourglass(0, 0, .52, .08 + seg(t, T.weeks, CE.pros + 4) * .2); c.restore(); }
}
function shPay(t) { const a = S.pay, s0 = (i) => a + .2 + i * .26, arr = (i) => s0(i) + .5;   // footage: a flute; every badge drops into it
  const glow = seg(t, T.years - .1, T.years + .5); if (glow > 0) { const gg = c.createRadialGradient(540, 780, 40, 540, 820, 620); gg.addColorStop(0, `rgba(255,225,150,${.35 * glow})`); gg.addColorStop(1, 'rgba(255,225,150,0)'); c.fillStyle = gg; c.fillRect(0, 200, W, 1300); }
  BT.forEach((_, i) => { const f = seg(t, s0(i), arr(i)); if (f >= 1) { sparkle(540, PAY.rim, seg(t, arr(i), arr(i) + .5), 8, 30, '#b8862b'); return; }
    const x = lerp(BX(i), 540, io(f)), y = lerp(BY, PAY.rim, io(f)) - Math.sin(f * Math.PI) * 120; badgeIcon(i, x, y, lerp(1, .38, f) * seg(t, a - .15, a + .15), 1 - seg(f, .8, 1), false); });
  if (glow > 0) for (let i = 0; i < 12; i++) { const an = i / 12 * Math.PI * 2 + t * .6, r = 340 + Math.sin(t * 3 + i) * 30, k = .5 + .5 * Math.sin(t * 5 + i * 2);
    c.save(); c.globalAlpha = glow * k; c.translate(540 + Math.cos(an) * r * .7, 860 + Math.sin(an) * r); c.rotate(.785); c.fillStyle = '#b8862b'; rr(-8, -8, 16, 16, 3); c.fill(); c.restore(); } }
const PAY = { rim: 700 };
function shAsk(t) { const a = S.ask, cm = LN('ask', 1); bgChamp(t, .4);
  const k = pop(t, a + .05, .4); c.save(); c.translate(540, 470); c.scale(k, k); fitTxt(TX.ask1, 0, -90, 170, 960, { serif: true, w: 800, col: K.ink }); fitTxt(TX.ask2, 0, 90, 170, 960, { serif: true, w: 800, col: K.gold }); c.restore();
  img(IMG.gBunch, 540, 1110, 420, pop(t, a + .35, .45), Math.sin(t * 2.5) * .03);
  if (cm) { const ck = pop(t, cm.t, .35); if (ck > 0) { c.save(); c.translate(540, 1440 + Math.sin(t * 6) * 5); c.scale(ck, ck); c.font = '700 54px "DM Sans"'; const w = c.measureText(TX.comment).width + 70, h = 96;
    c.shadowColor = 'rgba(80,50,10,.25)'; c.shadowBlur = 18; c.shadowOffsetY = 6; rr(-w / 2, -h / 2, w, h, h / 2); c.fillStyle = K.gold; c.fill(); c.shadowColor = 'transparent'; txt(TX.comment, 0, 2, 54, { w: 700, col: K.foam }); c.restore(); } }
}
/* the ending keeps the brand's screens (logo, exam training, learning wine, where to find it), in champagne colours */
function shEnd(t) {
  const a = S.end, u = t - a, l = LN('end', 0), T1 = l.t + l.d * .2, T2 = l.t + l.d * .58, T3 = l.t + l.d + .15; bgChamp(t, .25);
  const logo = (x, y, w, k) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.fillStyle = K.foam; c.beginPath(); c.arc(0, w * .02, w * .64, 0, 7); c.fill(); c.strokeStyle = K.goldL; c.lineWidth = 6; c.stroke();
    const im = IMG.logo; c.drawImage(im, -w / 2, -w / 2 * im.height / im.width + 6, w, w * im.height / im.width); c.restore(); };
  const word = (y, ww, k) => { if (k <= 0) return; c.save(); c.translate(540, y); c.scale(k, k); const wm = IMG.wmd; c.drawImage(wm, -ww / 2, -ww / 2 * wm.height / wm.width, ww, ww * wm.height / wm.width); c.restore(); };
  if (t < T1) { logo(540, 660, 560, pop(t, a + .05, .5)); word(1220, 760, pop(t, a + .35, .4)); return; }
  if (t < T3) { const n = t < T2 ? 0 : 1, t0 = n ? T2 : T1, k = pop(t, t0, .4), bg = n ? K.gold : K.foam, col = n ? K.foam : K.ink;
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

/* shots: [start, draw, dark look (captions, badges, brand), opaque (1) or footage showing through (0)] */
const SH = [[0, shHook, 1, 0], [LN('hook', 1).t - .02, shTower, 1, 0], [S.hand, shHills, 1, 0], [T.hand1, shHand, 1, 1], [S.juice - .05, shJuice, 1, 0],
  [S.bottle, shBottle, 0, 1], [S.wait, shWait, 1, 1], [S.cellar, shCellar, 1, 1], [S.riddle, shRiddle1, 1, 1], [T.dep, shRiddle2, 0, 1], [S.disg, shDisg, 0, 1],
  [S.pros, shTank, 1, 1], [T.auto, shAutoclave, 0, 1], [S.pay - .05, shPay, 0, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]];
const XF = .24, OFF = document.createElement('canvas'), OFF2 = document.createElement('canvas'); OFF.width = OFF2.width = W; OFF.height = OFF2.height = H;
const oc = OFF.getContext('2d'), oc2 = OFF2.getContext('2d');
function drawShots(t) { let i = 0; SH.forEach((s, j) => { if (t >= s[0]) i = j; });
  const k = i ? seg(t, SH[i][0], SH[i][0] + XF) : 1;
  if (k < 1) { const A = SH[i - 1], B = SH[i];
    A[1](t); c.setTransform(1, 0, 0, 1, 0, 0); oc.clearRect(0, 0, W, H); oc.drawImage(cv, 0, 0); c.clearRect(0, 0, W, H);
    B[1](t); c.setTransform(1, 0, 0, 1, 0, 0);
    if (A[3] && B[3]) { c.save(); c.globalAlpha = 1 - io(k); c.drawImage(OFF, 0, 0); c.restore(); }   // paper over paper: no dip through the footage
    else { oc2.clearRect(0, 0, W, H); oc2.drawImage(cv, 0, 0); c.clearRect(0, 0, W, H); c.save(); c.globalAlpha = 1 - io(k); c.drawImage(OFF, 0, 0); c.globalAlpha = io(k); c.drawImage(OFF2, 0, 0); c.restore(); } }
  else SH[i][1](t);
  return (k < .5 ? SH[i - 1][2] : SH[i][2]) === 1; }
window.draw = function (t) {
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); NOW = t;
  const dark = drawShots(t);
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1;
  badgeRow(t, dark);
  // the logo steps aside while the autoclave pulls back, so the tank and its label never run under it
  if (t < S.end) brandX(dark, t > T.auto - .15 && t < T.big + .75 ? Math.max(1 - seg(t, T.auto - .15, T.auto + .15), seg(t, T.big + .35, T.big + .75)) : 1);
  capsLight(t, dark);
  const fin = seg(t, 0, .35); if (fin < 1) { c.fillStyle = `rgba(20,12,4,${1 - fin})`; c.fillRect(0, 0, W, H); }
};
