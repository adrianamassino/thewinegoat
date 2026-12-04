/* Reel "why does Champagne cost so much?" — v2 after the owner's review (Dec 2026): it must not look like the first
   Champagne reel, and the backgrounds must be champagne-coloured, not red.
   Look: pale champagne paper, warm gold light, dark bronze ink. Idea that runs through the reel: a long receipt prints one
   line for every reason that adds to the price, until the total: "years of waiting".
   Uses the shared kit in champagne.js only for low-level drawing (bottle, bubbles, yeast, sugar, ring, text) — no shared scene. */
'use strict';
const CO = ['hook', 'hand', 'juice', 'bottle', 'wait', 'cellar', 'riddle', 'disg', 'pros', 'pay', 'ask', 'end'];
const CE = {}; CO.forEach((s, i) => { CE[s] = i + 1 < CO.length ? S[CO[i + 1]] : TL.dur; });
const LN = (scene, n) => TL.lines.filter((l) => l.scene === scene)[n];
const K = { paper: '#f6ecd4', paper2: '#ead7aa', edge: '#c9a463', ink: '#33240f', bronze: '#7a5320', gold: '#b8862b', goldL: '#e9c979', foam: '#fffaf0', green: '#2f5a3f' };

window.ready = (async (prev) => { await prev;
  const load = (k, src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => { IMG[k] = i; ok(); }; i.onerror = () => no(new Error(src)); i.src = src; });
  await Promise.all([load('wmd', 'img/wordmark.webp'), load('gCut', 'img/goats/goat-cutting-grapes-with-secateurs.webp'), load('gPress', 'img/goats/goat-pressing-grapes-in-basket-press.webp'),
    load('gSleep', 'img/goats/goat-sleeping-on-grape-bunches.webp'), load('gBunch', 'img/goats/goat-looking-back-with-grape-bunch.webp')]);
  return true; })(window.ready);

/* ---------- look ---------- */
function bgChamp(t, warm = 0) {
  const g = c.createRadialGradient(540, 820, 80, 540, 900, 1300); g.addColorStop(0, '#fbf3df'); g.addColorStop(.5, K.paper); g.addColorStop(.85, K.paper2); g.addColorStop(1, '#d9bd82');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  if (warm > 0) { c.fillStyle = `rgba(201,164,99,${.22 * warm})`; c.fillRect(0, 0, W, H); }
  // fine diagonal light and slow rising golden bubbles
  c.save(); c.globalAlpha = .35; const lg = c.createLinearGradient(0, 0, W, H); lg.addColorStop(0, 'rgba(255,255,255,.7)'); lg.addColorStop(.5, 'rgba(255,255,255,0)'); c.fillStyle = lg; c.fillRect(0, 0, W, H); c.restore();
  for (let i = 0; i < 34; i++) { const sp = 18 + rnd(i) * 34, y = H - ((t * sp + rnd(i * 3) * H) % H), x = rnd(i * 7) * W + Math.sin(t * .7 + i) * 26, r = 3 + rnd(i * 5) * 7;
    c.strokeStyle = `rgba(184,134,43,${.18 + .2 * rnd(i * 2)})`; c.lineWidth = 2; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); }
}
function brandD() { const im = IMG.logo; c.drawImage(im, 64, 150, 96, 96 * im.height / im.width); const wm = IMG.wmd, wh = 92; c.drawImage(wm, 170, 204 - wh / 2, wh * wm.width / wm.height, wh); }
function tag(s, x, y, k, o = {}) { if (k <= 0) return; const size = o.size || 44; c.save(); c.translate(x, y); c.scale(k, k);
  c.font = `${o.w || 700} ${size}px "DM Sans"`; const w = c.measureText(s).width + size * 1.1, h = size * 1.75;
  c.shadowColor = 'rgba(80,50,10,.25)'; c.shadowBlur = 18; c.shadowOffsetY = 6; rr(-w / 2, -h / 2, w, h, h / 2); c.fillStyle = o.bg || K.ink; c.fill(); c.shadowColor = 'transparent';
  txt(s, 0, 2, size, { w: o.w || 700, col: o.col || K.goldL }); c.restore(); }
function titleTxt(s, y, size, col, k = 1) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); fitTxt(s, 540, y, size, 960, { serif: true, w: 800, col }); c.restore(); }
function capsLight(t) {   // the spoken words, a few at a time: dark ink, the current word in deep gold
  const l = TL.lines.find((x) => t >= x.t - .05 && t < x.t + x.d + .18); if (!l || l.scene === 'end' || l.scene === 'ask' || l.i === 0) return;
  const words = l.text.split(' '), wt = words.map((w) => w.length + (/[,:.?]$/.test(w) ? 3 : 0) + 1.5), tot = wt.reduce((a, b) => a + b, 0);
  let acc = 0; const st = wt.map((x) => { const s = acc; acc += x; return l.t + (s / tot) * l.d; });
  const chunks = []; let cur = [];
  words.forEach((w, i) => { const len = cur.reduce((a, j) => a + words[j].length + 1, 0); if (cur.length && (len + w.length > 17 || cur.length >= 3)) { chunks.push(cur); cur = []; } cur.push(i); if (/[,:.?]$/.test(w)) { chunks.push(cur); cur = []; } });
  if (cur.length) chunks.push(cur);
  let act = 0; st.forEach((s, i) => { if (t >= s) act = i; });
  const ch = chunks.find((g) => g.includes(act)), k = pop(t, st[ch[0]], .22);
  c.save(); c.translate(540, 1540); const sc = .92 + .08 * Math.min(k, 1.05); c.scale(sc, sc);
  let size = 92; c.font = `800 ${size}px "DM Sans"`; let up = ch.map((i) => words[i].toUpperCase()), ws = up.map((w) => c.measureText(w).width), sp = 26, tw = ws.reduce((a, b) => a + b, 0) + sp * (ch.length - 1);
  if (tw > 980) { size *= 980 / tw; c.font = `800 ${size}px "DM Sans"`; ws = up.map((w) => c.measureText(w).width); tw = ws.reduce((a, b) => a + b, 0) + sp * (ch.length - 1); }
  c.shadowColor = 'rgba(255,250,235,.95)'; c.shadowBlur = 22;
  let x = -tw / 2; ch.forEach((i, n) => { txt(up[n], x, 0, size, { al: 'left', w: 800, col: i === act ? K.gold : (i < act ? K.ink : 'rgba(51,36,15,.35)') }); x += ws[n] + sp; });
  c.restore(); }

/* ---------- the receipt that grows through the reel ---------- */
const RC = [['hand', 'r1'], ['juice', 'r2'], ['bottle', 'r3'], ['wait', 'r4'], ['cellar', 'r5'], ['riddle', 'r6'], ['disg', 'r7']];
function receipt(t, mode) {   // mode 0: small, top right; 1: big, centre (the total)
  const n = RC.filter(([s]) => t >= CE[s] - .7).length; if (!n && !mode) return;
  const big = io(seg(t, S.pay - .1, S.pay + .7)) * (mode ? 1 : 0);
  const x = lerp(800, 540, big), y = lerp(300, 330, big), w = lerp(400, 860, big), rowH = lerp(46, 92, big), fs = lerp(23, 44, big);
  const rows = Math.max(1, n), h = 96 + rows * rowH + (mode ? lerp(0, 230, big) : 30);
  c.save(); c.shadowColor = 'rgba(80,50,10,.22)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(x + w / 2, y); c.lineTo(x + w / 2, y + h);
  for (let i = 0; i <= 14; i++) c.lineTo(x + w / 2 - i * w / 14, y + h + (i % 2 ? 14 : 0));
  c.closePath(); c.fillStyle = K.foam; c.fill(); c.shadowColor = 'transparent';
  txt(TX.rTitle, x, y + 48, fs * 1.15, { w: 800, col: K.ink });
  c.strokeStyle = 'rgba(51,36,15,.35)'; c.setLineDash([8, 8]); c.lineWidth = 2; c.beginPath(); c.moveTo(x - w / 2 + 24, y + 78); c.lineTo(x + w / 2 - 24, y + 78); c.stroke(); c.setLineDash([]);
  RC.slice(0, n).forEach(([s, k], i) => { const a = pop(t, CE[s] - .7, .35); c.save(); c.globalAlpha = Math.min(1, a);
    txt('+ ' + TX[k], x - w / 2 + 28, y + 110 + i * rowH, fs, { al: 'left', w: 600, col: K.ink }); c.restore(); });
  if (mode && big > .5) { const ty = y + 120 + rows * rowH; c.strokeStyle = K.ink; c.lineWidth = 3; c.beginPath(); c.moveTo(x - w / 2 + 24, ty - 20); c.lineTo(x + w / 2 - 24, ty - 20); c.stroke();
    txt(TX.total, x - w / 2 + 28, ty + 40, fs * 1.05, { al: 'left', w: 800, col: K.ink });
    const tk = pop(t, S.pay + 1.1, .45); if (tk > 0) { c.save(); c.translate(x + 150, ty + 120); c.rotate(-.08); c.scale(tk, tk); fitTxt(TX.pay, 0, 0, 74, 520, { serif: true, w: 800, col: K.gold }); c.restore(); } }
  c.restore(); }

/* ---------- drawings ---------- */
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
  const h = 470 * f; const g = c.createLinearGradient(0, 40 - h, 0, 40); g.addColorStop(0, '#fbefb8'); g.addColorStop(1, '#e2c25c'); c.fillStyle = g; c.fillRect(-100, 40 - h, 200, h);
  for (let i = 0; i < 16; i++) { const sp = 120 + rnd(i) * 160, yy = 30 - ((t * sp + rnd(i * 3) * 400) % Math.max(1, h)), xx = (rnd(i * 7) - .5) * 120; if (h > 20) bubble(xx, yy, 4 + rnd(i) * 6, .9); } c.restore();
  c.beginPath(); c.moveTo(-90, -440); c.quadraticCurveTo(-96, -40, -10, 40); c.lineTo(-10, 330); c.lineTo(-110, 360); c.lineTo(110, 360); c.lineTo(10, 330); c.lineTo(10, 40); c.quadraticCurveTo(96, -40, 90, -440); c.closePath();
  c.strokeStyle = 'rgba(122,83,32,.65)'; c.lineWidth = 7; c.stroke(); c.restore(); }

/* ---------- scenes ---------- */
function cHook(t) {
  const l2 = LN('hook', 1).t;
  // two flutes clink, then the question
  const ck = io(seg(t, .2, 1.1)), hit = seg(t, 1.0, 1.4);
  flute(lerp(160, 430, ck), 980, .9, .75, t); flute(lerp(920, 650, ck), 980, .9, .75, t);
  if (hit > 0 && hit < 1) for (let i = 0; i < 10; i++) { const an = i / 10 * 7, r = 40 + hit * 160; c.fillStyle = `rgba(184,134,43,${1 - hit})`; c.beginPath(); c.arc(540 + Math.cos(an) * r, 600 + Math.sin(an) * r, 8, 0, 7); c.fill(); }
  const qa = 1 - seg(t, l2 - .25, l2); titleTxt(TX.q1, 340, 92, K.ink, qa * pop(t, .3, .4)); titleTxt(TX.q2, 450, 100, K.gold, qa * pop(t, .7, .4));
  const k2 = pop(t, l2 + .1, .4); if (k2 > 0) { titleTxt(TX.notwine, 340, 70, K.ink, k2); titleTxt(TX.time, 450, 104, K.gold, pop(t, l2 + .9, .4)); }
  receipt(t, 0);
}
function cHand(t) {
  const a = S.hand, d = CE.hand - a;
  for (let r = 0; r < 4; r++) { const y = 1230 - r * 80; c.strokeStyle = `rgba(122,83,32,${.5 - r * .1})`; c.lineWidth = 5; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke();
    for (let i = 0; i < 8; i++) { c.fillStyle = `rgba(111,154,76,${.8 - r * .15})`; const x = 60 + i * 140 + (r % 2) * 70; c.beginPath(); c.ellipse(x, y - 30, 46 - r * 6, 26 - r * 3, 0, 0, 7); c.fill(); } }
  img(IMG.gCut, 330, 940, 470, pop(t, a + .2, .5), Math.sin(t * 2) * .02);
  const n = Math.floor(seg(t, a + .6, CE.hand - .3) * 6);
  for (let i = 0; i < n; i++) bunch(690 + (i % 3) * 95, 1140 - Math.floor(i / 3) * 60, .55, i % 2 ? 'w' : 'b', (rnd(i) - .5) * .6);
  c.fillStyle = '#a7773f'; rr(600, 1150, 330, 90, 14); c.fill(); c.fillStyle = '#7d5526'; rr(600, 1185, 330, 12, 4); c.fill();
  tag(TX.hand, 540, 1340, pop(t, a + .3), { size: 46 });
  receipt(t, 0);
}
function cJuice(t) {
  const a = S.juice, d = CE.juice - a, fill = io(seg(t, a + 1.2, a + d - .6));
  img(IMG.gPress, 300, 960, 460, pop(t, a + .15, .5));
  tag(TX.kg, 300, 1260, pop(t, a + .5), { size: 40 });
  const jk = pop(t, a + .9, .5); if (jk > 0) { c.save(); c.translate(790, 980); c.scale(jk, jk);
    c.save(); rr(-130, -230, 260, 380, 34); c.clip(); const h = 380 * .8 * fill; const g = c.createLinearGradient(0, 150 - h, 0, 150); g.addColorStop(0, '#f6e7a0'); g.addColorStop(1, '#d8b24a'); c.fillStyle = g; c.fillRect(-130, 150 - h, 260, h); c.restore();
    rr(-130, -230, 260, 380, 34); c.strokeStyle = K.bronze; c.lineWidth = 8; c.stroke();
    c.strokeStyle = '#b3261e'; c.lineWidth = 5; c.setLineDash([16, 10]); c.beginPath(); c.moveTo(-150, 150 - 380 * .8); c.lineTo(150, 150 - 380 * .8); c.stroke(); c.setLineDash([]); c.restore(); }
  tag(TX.litres, 790, 1260, pop(t, a + d - .9), { size: 46, bg: K.gold, col: K.foam });
  tag(TX.max, 790, 760, pop(t, a + d - .5), { size: 34, bg: '#b3261e', col: K.foam });
  receipt(t, 0);
}
function cBottle(t) {
  const a = S.bottle, d = CE.bottle - a;
  for (let i = 0; i < 7; i++) { const k = pop(t, a + .1 + i * .08, .35); if (k <= 0) continue; const x = 90 + i * 150, big = i === 3;
    c.save(); c.globalAlpha = big ? 1 : .6; bottle({ x, y: 1000, s: (big ? .62 : .4) * k, cap: 'crown', noShadow: true, inside: () => {
      if (!big) { fizz(t, 6, .6, i); return; } YST.slice(0, 4).forEach((q, j) => yeast(q[0] * .8, q[1] + Math.sin(t * 2 + j) * 4, 26));
      CUBES.forEach((q, j) => sugar(q[0], q[1] - 40, .8 * (1 - seg(t, a + 1.2, a + d)), t + j)); fizz(t, 24, seg(t, a + 1, a + 2), 3); } }); c.restore(); }
  tag(TX.second, 540, 1300, pop(t, a + .3), { size: 42 });
  receipt(t, 0);
}
function cWait(t) {
  const a = S.wait, l2 = LN('wait', 1).t;
  img(IMG.gSleep, 540, 1090, 520, pop(t, a + .15, .5));
  const months = Math.round(lerp(lerp(0, 15, out(seg(t, a + .4, a + 1.8))), 36, io(seg(t, l2 + .1, l2 + 1.3))));
  const ck = pop(t, a + .2, .4); if (ck > 0) { c.save(); c.translate(540, 720); c.scale(ck, ck); ring(0, 0, 150, months / 36, K.gold);
    txt(String(months), 0, -12, 130, { serif: true, w: 800, col: K.ink }); txt(TX.months, 0, 74, 38, { w: 700, col: K.bronze }); c.restore(); }
  for (let i = 0; i < 3; i++) { const z = ((t * .5 + i * .33) % 1); c.save(); c.globalAlpha = (1 - z) * .8; txt('z', 700 + z * 60 + i * 22, 980 - z * 120, 40 + i * 12, { w: 800, col: K.bronze }); c.restore(); }
  receipt(t, 0);
}
function cCellar(t) {
  const a = S.cellar, u = t - a;
  // a chalk gallery drawn in warm light: arches receding, bottles sleeping on both sides
  for (let k = 0; k < 8; k++) { const z = ((k + u * .4) % 8) / 8, sc = 1 / (1 - z * .9), r = 80 * sc; c.save(); c.globalAlpha = Math.min(1, (1 - z) * 1.5);
    c.strokeStyle = 'rgba(122,83,32,.45)'; c.lineWidth = 3 * sc; c.beginPath(); c.ellipse(540, 930, r * 1.15, r * 1.5, 0, Math.PI, 2 * Math.PI); c.stroke();
    c.beginPath(); c.moveTo(540 - r * 1.15, 930); c.lineTo(540 - r * 1.15, 930 + r * 1.4); c.moveTo(540 + r * 1.15, 930); c.lineTo(540 + r * 1.15, 930 + r * 1.4); c.stroke();
    for (const sd of [-1, 1]) for (let j = 0; j < 4; j++) { const x = 540 + sd * r * .9, y = 930 - r * .3 + j * r * .34; c.fillStyle = 'rgba(47,90,63,.85)'; c.beginPath(); c.arc(x, y, r * .07, 0, 7); c.fill(); }
    c.restore(); }
  tag(TX.chalk, 400, 1300, pop(t, a + .3), { size: 42 });
  tag(TX.millions, 540, 1390, pop(t, a + 1.6), { size: 40, bg: K.gold, col: K.foam });
  receipt(t, 0);
}
function cRiddle(t) {
  const a = S.riddle;
  // a wall of bottle bases, as seen from behind the riddling rack: every day each one turns an eighth, with a chalk mark
  const turn = Math.floor((t - a) / .55), sub = io(((t - a) % .55) / .3);
  for (let r = 0; r < 4; r++) for (let q = 0; q < 5; q++) { const x = 150 + q * 195, y = 820 + r * 150, k = pop(t, a + (r * 5 + q) * .03, .3); if (k <= 0) continue;
    c.save(); c.translate(x, y); c.scale(k, k); c.rotate((turn + sub) * Math.PI / 4 * ((r + q) % 2 ? 1 : -1));
    c.fillStyle = '#d9c59a'; c.beginPath(); c.arc(0, 0, 76, 0, 7); c.fill(); c.fillStyle = K.green; c.beginPath(); c.arc(0, 0, 60, 0, 7); c.fill();
    c.fillStyle = '#1f3d2a'; c.beginPath(); c.arc(0, 0, 26, 0, 7); c.fill(); c.strokeStyle = K.foam; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -56); c.lineTo(0, -36); c.stroke(); c.restore(); }
  tag(TX.riddling, 540, 1390, pop(t, a + .3), { size: 42 });
  receipt(t, 0);
}
function cDisg(t) {
  const a = S.disg, d = CE.disg - a, pp = seg(t, a + 1.6, a + 2.3), drop = seg(t, a + d - 1.4, a + d - .7);
  // the neck upside down in an ice bath, the frozen plug of deposit shoots out, then a drop of dosage
  c.save(); c.translate(420, 900);
  c.fillStyle = 'rgba(190,225,240,.85)'; rr(-260, 120, 520, 160, 30); c.fill(); for (let i = 0; i < 9; i++) { c.fillStyle = 'rgba(255,255,255,.8)'; rr(-230 + i * 52, 140 + (i % 2) * 30, 40, 34, 8); c.fill(); }
  c.fillStyle = K.green; rr(-62, -420, 124, 560, 50); c.fill(); c.fillStyle = 'rgba(255,255,255,.25)'; rr(-44, -400, 18, 520, 9); c.fill();
  if (pp < 1) { c.fillStyle = '#c9ccd3'; rr(-48, 120 + pp * 0, 96, 40, 10); c.fill(); }
  c.restore();
  if (pp > 0) { const y = 1020 - pp * 600, x = 420 + pp * 260; c.save(); c.translate(x, y); c.rotate(pp * 6); c.fillStyle = '#e7eef2'; rr(-36, -26, 72, 52, 12); c.fill(); c.fillStyle = '#a58c62'; rr(-20, -10, 40, 22, 8); c.fill(); c.restore(); }
  tag('−27 °C', 250, 1250, pop(t, a + .4), { size: 40, bg: '#2c6e8f', col: K.foam });
  tag(TX.disg, 540, 1390, pop(t, a + 1.8), { size: 42 });
  if (drop > 0) { c.fillStyle = K.goldL; c.beginPath(); c.arc(420, lerp(820, 1020, drop), 22, 0, 7); c.fill(); tag(TX.dosage, 830, 1250, pop(t, a + d - 1.2), { size: 40, bg: K.gold, col: K.foam }); }
  receipt(t, 0);
}
function cPros(t) {
  const a = S.pros, d = CE.pros - a;
  // two receipts side by side: Champagne's long one, Prosecco's short one
  const k1 = pop(t, a + .2, .4), k2 = pop(t, a + .7, .4);
  const mini = (x, k, title, rows, col) => { if (k <= 0) return; c.save(); c.translate(x, 330); c.scale(k, k); const w = 420, h = 110 + rows.length * 60;
    c.shadowColor = 'rgba(80,50,10,.22)'; c.shadowBlur = 24; c.beginPath(); c.moveTo(-w / 2, 0); c.lineTo(w / 2, 0); c.lineTo(w / 2, h); for (let i = 0; i <= 12; i++) c.lineTo(w / 2 - i * w / 12, h + (i % 2 ? 14 : 0)); c.closePath(); c.fillStyle = K.foam; c.fill(); c.shadowColor = 'transparent';
    txt(title, 0, 52, 44, { serif: true, w: 800, col }); rows.forEach((r, i) => txt(r, -w / 2 + 26, 120 + i * 60, 30, { al: 'left', w: 600, col: K.ink })); c.restore(); };
  mini(290, k1, TX.champagne, RC.map(([, k]) => '+ ' + TX[k]), K.gold);
  mini(790, k2, TX.prosecco, ['+ ' + TX.p1, '+ ' + TX.p2], K.green);
  tag(TX.years, 290, 1320, pop(t, a + 1.4), { size: 46, bg: K.gold, col: K.foam });
  tag(TX.weeks, 790, 1320, pop(t, a + d - 1.2), { size: 46, bg: K.green, col: K.foam });
}
function cPay(t) { const a = S.pay; flute(200, 1060, .55, io(seg(t, a + .3, CE.pay - .3)), t); receipt(t, 1); }
function cAsk(t) {
  const a = S.ask, cm = LN('ask', 1); bgChamp(t, .4);
  const k = pop(t, a + .05, .4); c.save(); c.translate(540, 470); c.scale(k, k); fitTxt(TX.ask1, 0, -90, 170, 960, { serif: true, w: 800, col: K.ink }); fitTxt(TX.ask2, 0, 90, 170, 960, { serif: true, w: 800, col: K.gold }); c.restore();
  img(IMG.gBunch, 540, 1110, 420, pop(t, a + .35, .45), Math.sin(t * 2.5) * .03);
  if (cm) tag(TX.comment, 540, 1440 + Math.sin(t * 6) * 5, pop(t, cm.t, .35), { size: 54, bg: K.gold, col: K.foam });
}
/* the ending keeps the brand's four screens (logo, exam training, learning wine, where to find it), redrawn in champagne colours */
function cEnd(t) {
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

const CS = { hook: cHook, hand: cHand, juice: cJuice, bottle: cBottle, wait: cWait, cellar: cCellar, riddle: cRiddle, disg: cDisg, pros: cPros, pay: cPay, ask: cAsk, end: cEnd };
window.draw = function (t) {
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); NOW = t;
  let s = CO[0]; for (const n of CO) if (t >= S[n]) s = n;
  if (s !== 'ask' && s !== 'end') bgChamp(t, s === 'cellar' || s === 'wait' ? .5 : 0);
  CS[s](t);
  // a soft flash of light between scenes, like a camera flash on bubbles
  const st = S[s], fl = 1 - seg(t, st, st + .25); if (s !== 'hook' && fl > 0) { c.fillStyle = `rgba(255,250,235,${fl * .8})`; c.fillRect(0, 0, W, H); }
  if (s !== 'end') brandD();
  capsLight(t);
  const fin = seg(t, 0, .35); if (fin < 1) { c.fillStyle = `rgba(246,236,212,${1 - fin})`; c.fillRect(0, 0, W, H); }
};
