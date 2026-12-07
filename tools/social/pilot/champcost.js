/* Reel "why does Champagne cost so much?" — v4 after the owner's third review (Dec 2026): "the photos are blurry and
   low quality, and placed in a banal way: make something of high quality".
   Look: real footage where good free footage exists (pour, champagne tower, vineyard hills, grapes dripping into a glass,
   a flute) — cut in GitHub Actions by footage.py and shown under the drawings — and, for the cellar steps that have no
   free footage, full-resolution photos framed in a gold arch over their own blurred light. Drawn scenes (bottle, riddling,
   disgorging, the big Prosecco autoclave) stay on champagne paper. Every step leaves a round picture badge at the top;
   at the end they all drop into the glass. Text on screen: the opening question, the spoken captions, a few numbers.
   v5 (owner, Dec 2026: "the Prosecco part must go deeper: compare all the methods for sparkling wine"): the one Prosecco line
   becomes six — classic, transfer, Martinotti/Charmat, Asti, ancestral, carbonation — each with its own drawing, a row of
   six method badges at the top (the current one in gold) and two or three facts as chips.
   Then (owner: "it is also the terroir, unique in the world but for a bit of southern England: chalk"): a line on the chalk,
   over the vineyard hills and a map of the Channel where the chalk of Champagne and of southern England light up; the
   ending names it too, and a chalk badge joins the row of what you pay for.
   v6 (owner: "a beginner does not understand: list the methods first, explain bread and brioche; 'craie' in Italian, and check
   it, the soils are a mix with fossils"): the terroir, checked against the Comité Champagne, is a cut through a Champagne
   hillside (marl, limestone, a little sand, then the chalk, "gesso" as in the Comité's Italian material; fossils pop when
   named) and then the map, where the same chalk crosses the Channel; before the bottle a drawn scene says how bubbles are
   born (yeast eats sugar, makes alcohol and carbon dioxide; in an open vat the gas leaves: a still wine); before the
   methods a numbered list of the six, whose icons then fly up into the row of method badges. */
'use strict';
const CO = ['hook', 'terroir', 'eng', 'hand', 'juice', 'how', 'bottle', 'wait', 'cellar', 'riddle', 'disg', 'list', 'classic', 'transfer', 'charmat', 'asti', 'ancestral', 'gas', 'pay', 'ask', 'end'];
/* v7 (owner: "too long, make two videos: Champagne, then the methods for sparkling wine"): one renderer, two cuts. A scene the
   cut leaves out starts at BIG ("never"): its shot, badge and marks never come, and each scene ends where the next one present starts. */
const BIG = 1e5; CO.forEach((s) => { if (!(s in S)) S[s] = BIG; });
const CE = {}; CO.forEach((s, i) => { if (S[s] >= BIG) { CE[s] = BIG; return; } const nx = CO.slice(i + 1).map((x) => S[x]).filter((v) => v < BIG); CE[s] = nx.length ? Math.min(...nx) : TL.dur; });
const LN = (scene, n = 0) => TL.lines.filter((l) => l.scene === scene)[n];
const LI = (scene, n = 0) => TL.lines.indexOf(LN(scene, n));
const LNt = (scene, n = 0) => { const l = LN(scene, n); return l ? l.t : BIG; };
const K = { paper: '#f6ecd4', paper2: '#ead7aa', edge: '#c9a463', ink: '#33240f', bronze: '#7a5320', gold: '#b8862b', goldL: '#e9c979', foam: '#fffaf0', green: '#2f5a3f' };
const PH = ['harvest-secateurs-hd', 'cellar-chalk-tunnel-hd', 'cellar-dusty-tour-hd', 'cellar-racks-ay-hd', 'bottles-shelf-hd', 'tank-steel-1-hd'];

window.ready = (async (prev) => { await prev;
  const load = (k, src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => { IMG[k] = i; ok(); }; i.onerror = () => no(new Error(src)); i.src = src; });
  await Promise.all([load('wmd', 'img/wordmark.webp'), load('gPress', 'img/goats/goat-pressing-grapes-in-basket-press.webp'), load('gBunch', 'img/goats/goat-looking-back-with-grape-bunch.webp'),
    ...PH.map((n) => load('p:' + n, `tools/social/assets/photos/${n}.jpg`))]);
  return true; })(window.ready);

/* ---------- timing: when a word is said (same estimate as the captions; a fraction of the line if the word is not found) ---------- */
/* the scenes are timed on Italian words; another language's script names its own word for each in "anchors"
   ({"gesso": "craie"} or, for one line only, {"bottle:lievito": "levure"}); a number there is a fraction of the line */
const ANC = TL.anchors || {}, nw = (w) => w.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
function wordT(li, word, frac) { const l = TL.lines[li]; if (!l) return BIG; const words = l.text.split(' ');
  const a = ANC[l.scene + ':' + word] ?? ANC[word]; if (typeof a === 'number') return l.t + a * l.d; if (a) word = nw(a);
  const i = words.findIndex((w) => nw(w) === word);
  if (i < 0) return l.t + frac * l.d;
  const wt = words.map((w) => w.length + (/[,:.?]$/.test(w) ? 3 : 0) + 1.5), tot = wt.reduce((a, b) => a + b, 0);
  return l.t + wt.slice(0, i).reduce((a, b) => a + b, 0) / tot * l.d; }
const T = {
  soil: wordT(LI('terroir'), 'mosaico', .3) - .3, gesso: wordT(LI('terroir'), 'gesso', .5), marne: wordT(LI('terroir'), 'marne', .56), calc: wordT(LI('terroir'), 'calcare', .62),
  mari: wordT(LI('terroir'), 'mari', .82), foss: wordT(LI('terroir'), 'fossili', .95),
  passa: wordT(LI('eng'), 'passa', .3), manica: wordT(LI('eng'), 'manica', .45), riaff: wordT(LI('eng'), 'riaffiora', .6), sud: wordT(LI('eng'), 'sud', .8),
  hand1: S.hand,
  kg: wordT(LI('juice'), '160', .07), press: wordT(LI('juice'), 'spremere', .45), litres: wordT(LI('juice'), '102', .71),
  hLiev: wordT(LI('how'), 'lievito', .4), hMang: wordT(LI('how'), 'mangia', .46), hZuc: wordT(LI('how'), 'zucchero', .55), hTras: wordT(LI('how'), 'trasforma', .64),
  hAlc: wordT(LI('how'), 'alcol', .78), hCO2: wordT(LI('how'), 'anidride', .86),
  hVasca: wordT(LI('how', 1), 'vasca', .3), hGas: wordT(LI('how', 1), 'gas', .55), hFermo: wordT(LI('how', 1), 'fermo', .82),
  bZuc: wordT(LI('bottle'), 'zucchero', .12), bLiev: wordT(LI('bottle'), 'lievito', .22), bSec: wordT(LI('bottle'), 'seconda', .36), trap: wordT(LI('bottle'), 'chiuso', .86),
  each: wordT(LI('bottle'), 'ogni', .56) - .1,
  m15: wordT(LI('wait'), 'quindici', .72), vint: LNt('wait', 1), y3: wordT(LI('wait', 1), 'anni', .82),
  gal: wordT(LI('cellar'), 'in', .39) - .1,
  dep: wordT(LI('riddle'), 'finché', .5) - .3,
  plug: wordT(LI('disg'), 'toglie', .34), dose: wordT(LI('disg'), 'aggiunge', .6),
  auto: S.charmat, big: wordT(LI('charmat'), 'autoclave', .45), weeks: wordT(LI('charmat'), 'poche', .6),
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
  const wl = (w) => [...w].reduce((a, ch) => a + (/[\u3000-\u9fff\uac00-\ud7af\uff00-\uffef]/.test(ch) ? 1.7 : 1), 0);   // CJK characters are twice as wide
  words.forEach((w, i) => { const len = cur.reduce((a, j) => a + wl(words[j]) + 1, 0); if (cur.length && (len + wl(w) > 17 || cur.length >= 3)) { chunks.push(cur); cur = []; } cur.push(i); if (/[,:.?、。，！？]$/.test(w)) { chunks.push(cur); cur = []; } });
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
  else if (n === 7) {   // chalk under the vines: the terroir
    c.beginPath(); c.moveTo(-34, -6); c.lineTo(34, -6); c.stroke(); rr(-34, 0, 68, 34, 8); c.lineWidth = 5; c.stroke();
    for (const [x, y] of [[-20, 12], [-2, 22], [16, 10], [24, 26], [-24, 27]]) { c.beginPath(); c.arc(x, y, 3.2, 0, 7); c.fill(); }
    c.lineWidth = 5; c.beginPath(); c.moveTo(0, -6); c.lineTo(0, -26); c.moveTo(0, -18); c.quadraticCurveTo(-12, -30, -18, -22); c.moveTo(0, -22); c.quadraticCurveTo(12, -36, 18, -28); c.stroke(); }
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
const BT = [CE.eng - .5, CE.hand - .55, T.litres + .55, CE.bottle - .45, CE.wait - .55, CE.cellar - .55, CE.riddle - .55, CE.disg - .45], BI = [7, 0, 1, 2, 3, 4, 5, 6];
const BX = (i) => 540 + (i - 3.5) * 118, BY = 330;
function badgeIcon(i, x, y, k, a = 1, dark = false) { if (k <= 0 || a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(k, k);
  c.shadowColor = 'rgba(20,12,4,.45)'; c.shadowBlur = 16; c.shadowOffsetY = 5; c.fillStyle = dark ? 'rgba(26,15,4,.66)' : K.foam; c.beginPath(); c.arc(0, 0, 44, 0, 7); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = dark ? K.goldL : K.gold; c.lineWidth = dark ? 3 : 5; c.beginPath(); c.arc(0, 0, 38, 0, 7); c.stroke(); c.scale(.8, .8); icon(BI[i], dark ? K.goldL : K.bronze); c.restore(); }
function badgeRow(t, dark) { if (t >= S.pay) return; const vis = 1 - seg(t, S.list - .05, S.list + .25); if (vis <= 0) return;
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
  const k = S.hand < BIG ? pop(t, l2 + .15, .5) : 0;   // the hourglass belongs to the Champagne cut ("you pay for time")
  if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); hourglassLine(540, 560, 1.25 * Math.min(k, 1.04), seg(t, l2 + .3, S.hand + .4)); c.restore(); } }
function shHills(t) { topShade(.4); bottomShade(.55); }   // footage: vineyard hills at sunset
function shHand(t) { inArch(t, [['harvest-secateurs-hd', T.hand1, S.juice + .3, { s0: 1.02, s1: 1.12, x0: .42, y0: .42, x1: .45, y1: .38 }]]); }
function shJuice(t) {   // footage: white grapes on the vine (160 kg), then sparkling wine poured into a glass (at most 102 litres)
  topShade(.45); bottomShade(.45);
  const sw = io(seg(t, T.litres - .25, T.litres + .25)), k1 = pop(t, T.kg, .45) * (1 - sw), k2 = pop(t, T.litres, .45);
  const num = (s, x, k, col, size) => { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.shadowColor = 'rgba(15,8,2,.85)'; c.shadowBlur = 34; c.translate(x, 470); c.scale(Math.min(k, 1.06), Math.min(k, 1.06)); fitTxt(s, 0, 0, size, 900, { serif: true, w: 800, col }); c.restore(); };
  num(TX.kgN, 540 - sw * 260, k1, K.foam, 150); num(TX.lN, 540 + (1 - Math.min(1, k2)) * 260, k2, '#f3d488', 170); }

const GX = (q) => 540 + (q - 2) * 190, GY = (r) => 750 + r * 280;
function shBottle(t) { bgChamp(t, 0); const e = T.each, g = io(seg(t, e, e + .7)), zt = T.bZuc - .3, lt = T.bLiev - .3, capT = T.bSec, tr = T.trap, fz = seg(t, tr - .15, tr + .6);
  // one bottle: sugar and yeast go in, the crown cap closes it, the second fermentation ... in every single bottle; the gas stays in: bubbles
  if (g > 0) for (let r = 0; r < 3; r++) for (let q = 0; q < 5; q++) { if (r === 1 && q === 2) continue; const k = pop(t, e + .3 + (r * 5 + q) * .045, .35);
    if (k > 0) bottle({ x: GX(q), y: GY(r), s: .2 * k, cap: 'crown', noShadow: true, inside: () => fizz(t, 12, fz, r * 5 + q) }); }
  bottle({ x: lerp(540, GX(2), g), y: lerp(1010, GY(1), g), s: lerp(.78, .2, g), cap: t > capT ? 'crown' : 'none', capY: t > capT ? -70 * (1 - out(seg(t, capT, capT + .25))) : 0, noShadow: g > .05, inside: () => {
    YST.slice(0, 4).forEach((q, j) => { const d = out(seg(t, lt + j * .14, lt + .6 + j * .14)); yeast(q[0] * .8, lerp(-1300, q[1], d) + Math.sin(t * 2 + j) * 4, 28, { mouth: .3 }); });
    CUBES.forEach((q, j) => { const d = out(seg(t, zt + j * .12, zt + .5 + j * .12)); sugar(q[0], lerp(-1300, q[1] - 40, d), .85 * (1 - seg(t, capT + .4, tr)), t + j); });
    fizz(t, 30, fz, 3); } });
  facts(t, [[TX.cBottle2, capT + .15], [TX.hTrap, tr]], 470);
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
  facts(t, [[TX.cDose, T.dose + .35]], 470);
}
function shTank(t) { inArch(t, [["tank-steel-1-hd", S.charmat, T.auto + .3, { s0: 1.3, s1: 1.22, x0: .5, y0: .78, x1: .45, y1: .22 }]]); }
function autoclave(t, press, plate = TX.prosecco) {   // world coordinates: tank from x 300 to 900, dome top ~ y 250, floor at y 1430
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
  if (plate) { c.save(); c.shadowColor = 'rgba(40,30,10,.3)'; c.shadowBlur = 12; rr(X - 190, 640, 380, 110, 16); c.fillStyle = K.foam; c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = K.gold; c.lineWidth = 6; rr(X - 176, 654, 352, 82, 10); c.stroke();
  fitTxt(plate, X, 697, 64, 320, { serif: true, w: 800, col: K.bronze }); c.restore(); }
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
function shAutoclave(t) { bgChamp(t, 0); const a = T.auto, z = io(seg(t, a, T.big + .45)), zoom = lerp(1.75, .62, z), fx = lerp(600, 540, z), fy = lerp(1260, 820, z);
  // starts at the foot of the tank, next to a goat and a Champagne bottle, then pulls back to show how big it is
  c.save(); c.translate(540, 960); c.scale(zoom, zoom); c.translate(-fx, -fy);
  autoclave(t, seg(t, T.big, CE.charmat));
  bottle({ x: 440, y: 1430 - 75, s: .145, cap: 'cork', cage: 1, foil: 1, solid: 1, label: 1, noShadow: true });
  img(IMG.gBunch, 760, 1430 - 140, 170, 1, Math.sin(t * 2.4) * .02);
  c.restore();
  const wk = seg(t, T.weeks, CE.charmat - .25); calendarWeeks(190, 760, pop(t, T.weeks - .1, .4), wk);
  const hg = pop(t, T.weeks + .5, .4); if (hg > 0) { c.save(); c.translate(890, 760); c.scale(hg, hg); disc(0, 0, 80); hourglass(0, 0, .52, .08 + seg(t, T.weeks, CE.charmat + 4) * .2); c.restore(); }
  facts(t, [[TX.cTank, a + .5], [TX.cWeeks, T.weeks], [TX.cFresh, wordT(LI('charmat'), 'prosecco', .9) - .2]]);
}
function shPay(t) { const a = S.pay, s0 = (i) => a + .2 + i * .26, arr = (i) => s0(i) + .5;   // footage: a flute; every badge drops into it
  const glow = seg(t, T.years - .1, T.years + .5); if (glow > 0) { const gg = c.createRadialGradient(540, 780, 40, 540, 820, 620); gg.addColorStop(0, `rgba(255,225,150,${.35 * glow})`); gg.addColorStop(1, 'rgba(255,225,150,0)'); c.fillStyle = gg; c.fillRect(0, 200, W, 1300); }
  BT.forEach((bt, i) => { if (!(bt < a)) return; const f = seg(t, s0(i), arr(i));   // only the badges this cut has shown if (f >= 1) { sparkle(540, PAY.rim, seg(t, arr(i), arr(i) + .5), 8, 30, '#b8862b'); return; }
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

/* ---------- the terroir: chalk, the same as in southern England ---------- */
const CM = {"w":1000,"h":900,"p":{"FR":"M74,940L71,938L76,935L81,934L82,928L82,921L83,917L88,915L99,915L108,919L112,918L114,920L111,922L116,926L120,927L123,931L126,933L132,934L126,930L121,924L112,916L109,915L106,913L102,911L86,910L82,912L79,916L75,916L72,919L65,918L61,912L58,911L55,911L54,914L50,913L40,906L40,905L48,909L53,907L48,899L46,903L45,896L41,892L51,888L55,889L54,892L61,887L54,885L56,883L50,880L52,873L59,874L59,873L51,868L43,868L37,867L41,865L35,864L37,866L32,864L31,868L29,869L24,867L18,868L14,868L11,865L9,860L4,857L10,856L11,860L15,859L16,856L20,860L23,860L31,852L32,849L28,850L28,852L22,847L26,848L24,845L13,846L10,849L4,850L5,848L2,849L2,843L0,838L-1,848L2,853L1,855L-4,849L-6,852L-10,849L-14,851L-18,846L-21,855L-21,860L-17,867L-23,866L-24,861L-21,853L-22,843L-27,838L-24,831L-15,828L-15,824L-18,824L-19,821L-22,821L-20,826L-26,828L-25,830L-29,835L-33,829L-38,824L-40,824L-40,818L-40,818L-38,819L-34,813L-39,817L-40,817L-40,646L-40,646L-36,646L-40,640L-40,637L-40,637L-39,635L-36,634L-32,629L-27,631L-23,634L-24,636L-20,637L-16,635L-3,632L1,628L3,632L0,642L1,638L10,632L13,630L16,631L15,637L17,639L13,644L10,648L10,649L18,639L23,640L24,643L19,645L23,649L31,651L29,657L32,660L34,664L40,672L41,679L40,681L45,686L51,690L48,694L50,695L53,699L54,694L61,694L68,687L71,686L81,681L78,678L86,678L86,680L90,680L96,675L98,672L99,676L102,678L95,684L97,686L105,682L105,687L108,694L110,690L112,694L114,689L117,689L116,686L127,685L129,690L130,698L133,705L132,709L137,706L134,703L135,702L134,696L132,694L129,686L134,682L136,679L141,679L140,678L152,677L152,681L149,685L148,689L150,692L155,694L163,695L172,695L178,693L189,695L201,694L205,696L201,691L197,690L195,687L190,685L189,680L185,675L185,662L181,658L186,653L188,645L189,645L190,641L188,639L192,626L188,630L186,625L188,618L186,616L189,608L189,595L190,593L195,595L196,594L188,591L187,594L185,585L185,582L182,579L180,574L183,575L182,570L180,572L174,566L175,564L171,565L169,561L171,553L168,542L165,539L166,535L170,533L172,523L170,516L162,512L164,504L168,504L171,507L174,507L177,511L188,515L199,521L203,519L206,521L209,520L214,515L221,513L236,517L239,528L239,531L236,532L236,535L231,537L230,541L233,553L240,564L241,571L239,577L243,576L246,579L248,579L248,574L252,571L266,574L279,580L298,584L305,586L310,585L317,588L324,589L329,593L335,595L345,602L348,600L366,597L377,593L381,588L389,583L417,580L423,578L427,574L419,578L410,578L400,576L393,573L388,572L384,570L381,564L382,561L389,551L395,536L403,531L420,525L421,523L444,513L453,511L463,512L509,501L515,498L520,494L535,484L544,475L547,466L551,461L555,461L565,467L568,465L565,463L567,461L563,460L560,455L555,452L555,445L556,438L559,434L563,434L558,429L561,422L562,407L566,405L563,400L563,390L563,382L564,376L569,364L567,353L567,350L571,348L575,347L581,341L584,339L606,331L608,332L612,330L629,329L648,324L649,324L656,325L665,323L671,321L671,321L673,324L674,336L679,343L679,346L675,351L677,359L675,362L679,368L685,369L688,373L692,377L694,383L696,385L706,390L711,384L716,380L731,377L735,379L740,390L743,391L745,397L743,399L743,405L746,414L746,422L747,424L755,429L763,427L767,424L770,425L770,430L777,430L782,432L786,438L786,453L787,460L790,464L795,456L802,456L806,456L812,460L815,460L822,458L826,459L829,463L834,467L836,473L839,474L841,471L845,474L845,476L841,479L836,492L836,495L842,496L844,507L837,512L835,514L835,522L841,525L851,525L868,530L871,530L887,523L891,523L894,520L896,512L896,506L908,494L911,493L912,496L916,495L917,497L916,506L914,505L912,510L912,514L906,527L908,530L913,532L915,536L914,541L912,545L913,549L912,556L913,557L919,558L923,556L928,557L932,562L938,564L943,572L947,576L950,576L957,575L962,580L960,587L961,589L964,589L965,587L972,591L978,603L977,607L980,610L988,605L994,607L995,605L999,602L1006,604L1010,601L1015,603L1021,610L1030,613L1034,620L1040,620L1040,940ZM-40,880L-38,878L-31,884L-25,891L-25,891L-20,893L-20,897L-23,898L-32,896L-39,891L-39,889L-40,882L-40,880Z","DE":"M1040,358L1039,357L1031,359L1031,355L1029,346L1032,345L1036,348L1038,348L1040,346L1040,358Z","LU":"M1040,620L1034,620L1030,613L1021,610L1015,603L1018,602L1022,597L1021,595L1024,589L1026,587L1026,583L1021,580L1024,576L1023,574L1018,572L1018,569L1015,563L1010,560L1009,554L1011,552L1010,548L1013,549L1009,544L1014,534L1018,531L1020,528L1019,524L1023,521L1023,517L1025,514L1027,508L1035,503L1037,497L1040,495L1040,620Z","BE":"M1040,495L1037,497L1035,503L1027,508L1025,514L1023,517L1023,521L1019,524L1020,528L1018,531L1014,534L1009,544L1013,549L1010,548L1011,552L1009,554L1010,560L1015,563L1018,569L1018,572L1023,574L1024,576L1021,580L1026,583L1026,587L1024,589L1021,595L1022,597L1018,602L1015,603L1010,601L1006,604L999,602L995,605L994,607L988,605L980,610L977,607L978,603L972,591L965,587L964,589L961,589L960,587L962,580L957,575L950,576L947,576L943,572L938,564L932,562L928,557L923,556L919,558L913,557L912,556L913,549L912,545L914,541L915,536L913,532L908,530L906,527L912,514L912,510L914,505L916,506L917,497L916,495L912,496L911,493L908,494L896,506L896,512L894,520L891,523L887,523L871,530L868,530L851,525L841,525L835,522L835,514L837,512L844,507L842,496L836,495L836,492L841,479L845,476L845,474L841,471L839,474L836,473L834,467L829,463L826,459L822,458L815,460L812,460L806,456L802,456L795,456L790,464L787,460L786,453L786,438L782,432L777,430L770,430L770,425L767,424L763,427L755,429L747,424L746,422L746,414L743,405L743,399L745,397L743,391L740,390L735,379L731,377L716,380L711,384L706,390L696,385L694,383L692,377L688,373L685,369L679,368L675,362L677,359L675,351L679,346L679,343L674,336L673,324L671,321L671,321L678,318L693,308L716,296L739,283L763,277L764,284L763,292L764,296L767,299L773,302L778,301L779,295L780,294L790,293L806,299L808,303L808,306L811,309L823,310L826,309L831,305L845,299L850,296L854,290L856,283L859,286L860,290L865,296L864,301L867,296L864,295L863,289L861,284L864,284L870,287L875,287L877,286L877,282L874,279L875,273L873,271L885,266L891,268L889,275L891,276L895,276L901,277L903,276L912,266L917,264L921,267L922,271L920,276L921,278L915,276L917,279L924,280L930,283L935,280L940,274L941,270L943,269L947,271L949,276L947,281L947,286L951,291L952,296L954,298L960,298L962,301L962,307L968,306L980,307L989,303L994,305L996,307L997,315L999,317L1006,319L1009,322L1016,321L1019,322L1022,327L1027,327L1028,329L1026,333L1029,336L1024,337L1025,339L1023,344L1020,345L1021,349L1019,353L1015,360L1019,360L1015,368L1011,369L1003,378L1005,384L1012,388L1010,394L1015,395L1018,392L1022,396L1031,395L1033,396L1040,396L1040,495Z","GB":"M-40,146L-39,146L-36,142L-35,146L-21,145L-18,142L-18,139L-21,141L-26,140L-31,136L-33,137L-40,137L-40,49L-40,49L-40,49L-35,44L-28,44L-14,36L-7,28L-1,19L2,8L6,2L6,-3L8,-5L11,-3L18,-6L16,-8L8,-7L6,-8L2,-18L2,-22L5,-26L13,-34L19,-38L13,-37L11,-40L467,-40L467,-40L465,-39L455,-31L452,-29L442,-18L436,-14L434,-10L444,-10L450,-4L457,8L459,7L465,8L471,14L471,10L477,2L480,-6L484,-13L488,-17L493,-19L499,-19L504,-18L505,-20L512,-18L521,-17L529,-13L534,-11L539,-13L534,-16L565,-5L577,3L601,25L606,33L607,41L610,51L608,67L610,75L608,78L604,90L599,102L592,111L592,123L585,143L573,146L572,150L567,155L557,165L550,155L547,154L542,149L539,149L545,155L551,158L550,161L543,161L537,158L529,160L532,161L549,164L551,163L551,166L542,174L548,177L551,174L549,180L542,186L533,190L524,190L518,180L511,184L507,188L506,193L501,195L494,193L486,196L491,199L492,201L496,199L502,198L511,194L513,198L511,201L512,206L511,208L510,212L507,215L511,216L508,221L502,225L496,229L491,230L482,228L478,227L475,229L464,229L457,230L453,237L448,238L455,238L458,235L465,233L482,238L484,241L483,244L476,243L472,246L466,247L469,251L478,252L482,254L482,248L484,248L485,253L487,258L510,262L523,259L558,259L561,261L559,266L557,270L552,270L553,277L554,281L554,288L553,295L550,300L547,303L540,305L536,307L533,307L526,311L517,310L510,315L503,325L503,336L499,337L484,330L480,331L469,341L464,342L440,345L435,347L433,350L429,352L424,358L418,357L412,354L408,354L404,350L397,348L378,339L374,338L371,339L368,337L353,341L334,339L316,343L314,341L312,342L312,346L309,348L298,340L298,337L303,334L296,327L289,326L285,329L282,336L279,336L277,333L282,325L280,324L271,324L275,328L274,334L272,335L268,333L267,330L261,325L257,322L253,317L242,309L245,311L254,325L254,330L243,330L244,333L231,334L226,340L222,337L212,335L203,337L195,335L190,336L185,340L184,336L177,334L174,331L170,336L175,334L178,340L183,342L182,346L185,348L180,352L180,354L178,355L167,354L160,349L140,344L137,341L130,342L127,346L126,352L129,355L125,360L126,354L124,349L104,328L86,319L76,319L71,321L65,319L57,323L53,321L42,323L38,328L29,331L24,328L22,320L20,319L22,331L16,337L12,345L12,348L13,356L7,355L4,359L6,363L11,364L10,368L7,369L4,374L1,372L0,375L-5,377L-10,384L-11,393L-19,394L-25,391L-27,392L-30,388L-35,379L-40,374L-40,217L-40,217L-39,217L-19,218L-15,217L-3,219L3,218L16,223L25,224L38,229L42,234L54,235L66,234L77,235L81,234L79,237L81,239L84,234L85,219L87,217L88,213L92,209L90,207L93,205L96,206L101,202L109,194L113,192L121,191L123,189L134,175L138,173L141,166L152,157L161,153L162,149L158,152L151,153L146,159L139,162L129,172L129,172L123,176L118,177L111,180L106,181L98,180L95,176L90,181L81,184L76,188L74,191L71,192L72,196L69,201L65,200L57,202L31,195L29,194L25,186L20,180L16,181L11,175L12,170L10,161L4,152L-8,152L-11,153L-13,155L-11,161L-16,160L-19,158L-22,160L-25,158L-31,161L-34,159L-36,161L-40,159L-40,146ZM278,347L279,351L278,353L273,354L268,357L266,365L254,367L250,366L232,349L228,349L224,350L227,346L232,343L242,339L241,342L246,340L253,334L256,335L271,343L276,345ZM293,333L294,338L286,335L292,329L294,331ZM504,251L506,254L506,258L503,259L491,257L487,254L485,249L487,245L489,243L502,249Z","NL":"M1040,346L1038,348L1036,348L1032,345L1029,346L1031,355L1031,359L1039,357L1040,358L1040,396L1040,396L1033,396L1031,395L1022,396L1018,392L1015,395L1010,394L1012,388L1005,384L1003,378L1011,369L1015,368L1019,360L1015,360L1019,353L1021,349L1020,345L1023,344L1025,339L1024,337L1029,336L1026,333L1028,329L1027,327L1022,327L1019,322L1016,321L1009,322L1006,319L999,317L997,315L996,307L994,305L989,303L980,307L968,306L962,307L962,301L960,298L954,298L952,296L951,291L947,286L947,281L949,276L947,271L943,269L941,270L940,274L935,280L930,283L924,280L917,279L915,276L921,278L920,276L922,271L921,267L917,264L912,266L903,276L901,277L895,276L891,276L889,275L891,268L885,266L873,271L875,273L874,279L877,282L877,286L875,287L870,287L864,284L861,284L859,276L854,277L845,276L841,274L835,269L829,267L824,274L821,276L815,277L811,273L804,270L800,266L792,267L786,265L782,261L780,257L776,251L777,247L788,241L817,240L822,242L824,247L821,251L831,252L836,255L840,258L843,267L847,270L853,270L855,271L864,270L865,266L865,263L860,258L849,254L844,254L841,252L833,244L842,241L851,242L857,245L855,241L849,240L847,238L847,231L851,229L854,229L851,226L843,223L842,221L842,215L840,211L835,207L830,209L823,210L822,205L825,203L835,200L842,203L845,201L841,193L842,187L839,178L841,175L846,176L850,176L853,174L869,156L883,138L895,119L902,101L903,94L905,90L911,57L915,41L920,30L921,24L922,17L924,12L932,14L930,19L933,22L937,23L941,23L948,18L958,16L980,-2L983,-6L990,-8L992,-12L996,-24L998,-29L1004,-35L1008,-36L1011,-40L1040,-40ZM763,277L781,273L784,271L791,276L801,280L804,283L815,286L817,285L828,281L831,275L838,277L840,282L845,285L849,285L852,282L856,283L854,290L850,296L845,299L831,305L826,309L823,310L811,309L808,306L808,303L806,299L790,293L780,294L779,295L778,301L773,302L767,299L764,296L763,292L764,284ZM840,228L846,231L845,236L841,237L831,238L825,235L823,230L814,224L810,228L806,228L803,225L803,219L807,217L816,216L832,219ZM940,-12L942,-11L940,-6L937,-2L932,2L930,7L926,7L922,6L921,1L924,-8L926,-12L931,-16L937,-25L940,-25L942,-13ZM954,-40L943,-30L940,-31L940,-31L944,-36L948,-40L954,-40Z"},"champ":[[788,609],[843,617],[879,682],[870,759],[828,817],[797,786],[805,713],[793,652]],"eng":[[[150,308],[189,261],[237,224],[294,196],[350,168],[429,134]],[[264,262],[318,263],[383,263],[447,265],[510,288],[546,303]],[[260,296],[312,314],[365,329],[422,354]]],"artois":[[571,354],[620,400],[693,449]],"link":[[546,303],[597,339],[670,464],[762,573],[812,633]],"lab":{"reims":[817,643],"london":[395,225],"paris":[625,700]}};
const CMP = {}; Object.keys(CM.p).forEach((k) => { CMP[k] = new Path2D(CM.p[k]); });
function smooth(pts, closed) { const n = pts.length; c.beginPath(); if (!n) return;
  const P = (i) => pts[closed ? (i + n) % n : Math.max(0, Math.min(n - 1, i))];
  c.moveTo(P(0)[0], P(0)[1]);
  for (let i = 0; i < (closed ? n : n - 1); i++) { const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    c.bezierCurveTo(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]); }
  if (closed) c.closePath(); }
function partial(pts, k) { if (k >= 1) return pts; const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); tot += d; }
  let left = tot * k; const out = [pts[0]]; for (let i = 1; i < pts.length; i++) { if (left >= L[i - 1]) { out.push(pts[i]); left -= L[i - 1]; } else { const f = left / L[i - 1]; out.push([lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)]); break; } } return out; }
function chalkBand(pts, k, closed) { if (k <= 0) return; c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
  if (closed) { c.globalAlpha = Math.min(1, k * 1.6); smooth(pts, true); c.shadowColor = 'rgba(255,255,255,.95)'; c.shadowBlur = 30 * k; c.fillStyle = '#fffdf6'; c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = K.gold; c.lineWidth = 6; c.stroke();
    c.save(); smooth(pts, true); c.clip(); c.fillStyle = 'rgba(201,164,99,.35)'; for (let i = 0; i < 40; i++) { c.beginPath(); c.arc(760 + rnd(i) * 160, 590 + rnd(i * 3) * 240, 2.5 + rnd(i * 7) * 3, 0, 7); c.fill(); } c.restore(); }
  else { const q = partial(pts, k); smooth(q, false); c.strokeStyle = K.gold; c.lineWidth = 50; c.stroke(); smooth(q, false); c.shadowColor = 'rgba(255,255,255,.9)'; c.shadowBlur = 22; c.strokeStyle = '#fffdf6'; c.lineWidth = 38; c.stroke(); }
  c.restore(); }
/* a label pill: dark (places, the key word) or light (facts) */
function tag(s, x, y, k, dark, size = 40) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.font = `800 ${size}px "DM Sans"`; const w = c.measureText(s).width + size * 1.2, h = size * 1.6;
  c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 14; c.shadowOffsetY = 5; rr(-w / 2, -h / 2, w, h, h / 2); c.fillStyle = dark ? '#7a1838' : K.foam; c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = K.gold; c.lineWidth = 4; c.stroke();
  txt(s, 0, 2, size, { w: 800, col: dark ? K.foam : K.bronze }); c.restore(); }
function shTerroir(t) { topShade(.5); bottomShade(.5);   // footage: vineyard hills; the title says what the hills hide
  const k = pop(t, S.terroir + .15, .5), a = 1 - seg(t, T.soil - .35, T.soil); if (k > 0 && a > 0) { c.save(); c.globalAlpha = a; c.shadowColor = 'rgba(15,8,2,.9)'; c.shadowBlur = 36; titleTxt(TX.tUnique, 560, 104, '#f3d488', Math.min(k, 1) * a); c.restore(); } }

/* v6: a cut through a Champagne hillside, woods on the plateau and vines on the slope; under them marl, limestone, a little
   sand, then the chalk. Each is lit when it is named, the ancient sea washes over them, and their fossils appear. */
const SB = { x: 70, y: 450, w: 940, h: 880 }, SBB = SB.y + SB.h;
const surf = (x) => { const u = cl((x - 300) / 600); return 640 + 380 * u * u * (3 - 2 * u); }, sdip = (x) => (x - SB.x) * .05;
const SL = [['tMarl', 640, '#d9d0bd'], ['tLime', 728, '#eee2c4'], [null, 812, '#e2c48e'], ['tChalk', 848, '#fbf8ef']];
const VN = [470, 552, 634, 716, 798, 880, 962];
function layerPath(i) { const top = (x) => SL[i][1] + sdip(x), bot = (x) => (i + 1 < SL.length ? SL[i + 1][1] + sdip(x) : SBB + 10);
  c.beginPath(); c.moveTo(SB.x - 10, top(SB.x - 10)); for (let x = SB.x; x <= SB.x + SB.w + 10; x += 20) c.lineTo(x, top(x));
  for (let x = SB.x + SB.w + 10; x >= SB.x - 10; x -= 20) c.lineTo(x, bot(x)); c.closePath(); }
function groundPath() { c.beginPath(); c.moveTo(SB.x - 10, surf(SB.x)); for (let x = SB.x; x <= SB.x + SB.w + 10; x += 10) c.lineTo(x, surf(x)); c.lineTo(SB.x + SB.w + 10, SBB + 10); c.lineTo(SB.x - 10, SBB + 10); c.closePath(); }
function belemnite(x, y, rot, s) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); const g = c.createLinearGradient(0, -7, 0, 7); g.addColorStop(0, '#c08a4a'); g.addColorStop(1, '#7a4f22');
  c.fillStyle = g; c.beginPath(); c.moveTo(-30, -6); c.lineTo(16, -6); c.quadraticCurveTo(36, 0, 16, 6); c.lineTo(-30, 6); c.quadraticCurveTo(-35, 0, -30, -6); c.fill();
  c.strokeStyle = 'rgba(255,240,210,.7)'; c.lineWidth = 2; c.beginPath(); c.moveTo(-26, -2); c.lineTo(14, -2); c.stroke(); c.restore(); }
function urchin(x, y, rot, s) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);   // a heart-shaped sea urchin, as found in the chalk
  c.fillStyle = '#dcc89a'; c.strokeStyle = '#9b7d45'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -20); c.bezierCurveTo(14, -30, 32, -16, 26, 4); c.bezierCurveTo(20, 22, 6, 26, 0, 26);
  c.bezierCurveTo(-6, 26, -20, 22, -26, 4); c.bezierCurveTo(-32, -16, -14, -30, 0, -20); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle = 'rgba(120,90,40,.75)'; c.lineWidth = 2.5; for (let i = 0; i < 5; i++) { c.save(); c.rotate(i * Math.PI * 2 / 5); c.beginPath(); c.ellipse(0, -11, 3.5, 9, 0, 0, 7); c.stroke(); c.restore(); } c.restore(); }
function shell(x, y, rot, s) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);   // a small ribbed shell
  c.fillStyle = '#e6d3a6'; c.strokeStyle = '#9b7d45'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 16); c.lineTo(-24, -6); c.arc(0, -6, 24, Math.PI, 0); c.closePath(); c.fill(); c.stroke();
  c.lineWidth = 2; for (let i = 1; i < 6; i++) { const an = Math.PI + i * Math.PI / 6; c.beginPath(); c.moveTo(0, 16); c.lineTo(Math.cos(an) * 24, -6 + Math.sin(an) * 24); c.stroke(); } c.restore(); }
const FOS = [['b', 520, 1110, .4], ['b', 700, 1215, -.3], ['b', 880, 1090, .9], ['b', 430, 1262, .2], ['b', 950, 1250, -.6], ['b', 330, 1190, 1.2], ['b', 620, 1300, -.1],
  ['u', 610, 1015, .2], ['u', 800, 1160, -.3], ['u', 410, 1110, .5], ['u', 960, 1010, .1], ['s', 470, 790, .3], ['s', 150, 790, -.4], ['s', 420, 712, .6], ['s', 140, 700, -.2]];
function shSoil(t) { bgChamp(t, 0); const bk = io(seg(t, T.soil - .05, T.soil + .45));
  c.save(); c.translate(540, SB.y + SB.h / 2); c.scale(lerp(.95, 1, bk), lerp(.95, 1, bk)); c.translate(-540, -(SB.y + SB.h / 2));
  c.save(); c.shadowColor = 'rgba(60,40,10,.25)'; c.shadowBlur = 40; c.shadowOffsetY = 14; rr(SB.x, SB.y, SB.w, SB.h, 36); c.fillStyle = '#f4ead2'; c.fill(); c.restore();
  c.save(); rr(SB.x, SB.y, SB.w, SB.h, 36); c.clip();
  const sky = c.createLinearGradient(0, SB.y, 0, 1000); sky.addColorStop(0, '#fbf5e6'); sky.addColorStop(1, '#f1e4c5'); c.fillStyle = sky; c.fillRect(SB.x, SB.y, SB.w, SB.h);
  // the layers, cut by the slope
  c.save(); groundPath(); c.clip();
  SL.forEach((L, i) => { layerPath(i); c.fillStyle = L[2]; c.fill(); });
  c.save(); layerPath(0); c.clip(); c.strokeStyle = 'rgba(120,105,80,.35)'; c.lineWidth = 3;   // marl: fine wavy beds
  for (let y = 650; y < 800; y += 18) { c.beginPath(); for (let x = SB.x; x <= SB.x + SB.w; x += 20) c.lineTo(x, y + sdip(x) + Math.sin(x * .03 + y) * 3); c.stroke(); } c.restore();
  c.save(); layerPath(1); c.clip(); c.strokeStyle = 'rgba(150,120,70,.4)'; c.lineWidth = 3;   // limestone: blocks
  for (let r = 0; r < 3; r++) { const y0 = 728 + r * 28; c.beginPath(); for (let x = SB.x; x <= SB.x + SB.w; x += 20) c.lineTo(x, y0 + sdip(x)); c.stroke();
    for (let x = SB.x + (r % 2) * 45; x <= SB.x + SB.w; x += 90) { c.beginPath(); c.moveTo(x, y0 + sdip(x)); c.lineTo(x, y0 + 28 + sdip(x)); c.stroke(); } } c.restore();
  c.save(); layerPath(2); c.clip(); for (let i = 0; i < 140; i++) { c.fillStyle = `rgba(150,110,50,${.3 + rnd(i) * .3})`; c.beginPath(); c.arc(SB.x + rnd(i * 3) * SB.w, 812 + rnd(i * 5) * 90, 1.6 + rnd(i * 7) * 2, 0, 7); c.fill(); } c.restore();
  c.save(); layerPath(3); c.clip(); for (let i = 0; i < 160; i++) { c.fillStyle = `rgba(200,182,140,${.18 + rnd(i) * .22})`; c.beginPath(); c.arc(SB.x + rnd(i * 11) * SB.w, 850 + rnd(i * 13) * 500, 1.5 + rnd(i * 17) * 2.5, 0, 7); c.fill(); }
    c.fillStyle = 'rgba(95,95,105,.3)'; for (let r = 0; r < 2; r++) for (let i = 0; i < 16; i++) { const x = SB.x + 30 + i * 60 + (r ? 30 : 0), y = 1040 + r * 150 + sdip(x) + Math.sin(i * 1.7) * 6; c.beginPath(); c.ellipse(x, y, 16, 7, .2, 0, 7); c.fill(); } c.restore();
  // a layer lights up when it is named
  [[0, T.marne], [1, T.calc], [3, T.gesso]].forEach(([i, w]) => { const h = seg(t, w - .1, w + .3) * (1 - seg(t, w + 1.3, w + 2)); if (h <= 0) return;
    c.save(); layerPath(i); c.fillStyle = `rgba(233,201,121,${.4 * h})`; c.fill(); c.strokeStyle = `rgba(184,134,43,${h})`; c.lineWidth = 5; c.stroke(); c.restore(); });
  // the roots of the vines, down into the rock
  VN.forEach((x, v) => { const y = surf(x); c.strokeStyle = 'rgba(92,60,28,.6)'; c.lineCap = 'round';
    for (const [dx, len] of [[-26, 140 + rnd(v) * 80], [22, 100 + rnd(v * 3) * 90], [-4, 190 + rnd(v * 5) * 70]]) { const ex = x + dx, ey = y + len; c.lineWidth = 4.5; c.beginPath(); c.moveTo(x, y + 4); c.bezierCurveTo(x + dx * .2, y + len * .3, ex - dx * .6, y + len * .65, ex, ey); c.stroke();
      c.lineWidth = 2.5; for (const f of [.45, .7]) { const bx = lerp(x, ex, f), by = lerp(y, ey, f), sd = rnd(v * 7 + len) > .5 ? 1 : -1; c.beginPath(); c.moveTo(bx, by); c.quadraticCurveTo(bx + sd * 18, by + 8, bx + sd * 26, by + 30); c.stroke(); } } });
  // fossils, when they are named
  FOS.forEach(([k, x, y, rot], j) => { const a0 = T.foss - .12 + j * .05, fk = pop(t, a0, .4); if (fk <= 0) return; const s = Math.min(fk, 1.08);
    if (k === 'b') belemnite(x, y, rot, s * 1.35); else if (k === 'u') urchin(x, y, rot, s * 1.2); else shell(x, y, rot, s * 1.05);
    sparkle(x, y, seg(t, a0, a0 + .6), 7, 22, '#d9a93a'); });
  c.restore();
  // the ground line, the woods on the plateau and the vines on the slope
  c.strokeStyle = '#6b4a22'; c.lineWidth = 10; c.lineJoin = 'round'; c.beginPath(); for (let x = SB.x; x <= SB.x + SB.w; x += 10) c.lineTo(x, surf(x) + 2); c.stroke();
  for (const [x, r] of [[110, 40], [168, 48], [232, 42], [292, 36]]) { const y = surf(x); c.fillStyle = '#6b4a22'; rr(x - 6, y - 40, 12, 40, 3); c.fill();
    c.fillStyle = '#4f7a45'; c.beginPath(); c.arc(x, y - 40 - r * .6, r, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.12)'; c.beginPath(); c.arc(x - r * .3, y - 40 - r * .9, r * .45, 0, 7); c.fill(); }
  VN.forEach((x, v) => { const y = surf(x); c.strokeStyle = '#5b3d1e'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 6, y - 34, x - 3, y - 58); c.stroke();
    c.fillStyle = '#6f9a4c'; c.beginPath(); c.ellipse(x - 20, y - 62, 21, 12, -.4, 0, 7); c.fill(); c.beginPath(); c.ellipse(x + 17, y - 70, 19, 11, .5, 0, 7); c.fill();
    c.fillStyle = v % 3 ? '#c9c46a' : '#5a3a6e'; for (const [a, b] of [[-3, -44], [5, -44], [1, -36]]) { c.beginPath(); c.arc(x + a, y + b, 5, 0, 7); c.fill(); } });
  // the ancient sea: a blue wash and a wave line, while it is named
  const sk = seg(t, T.mari - .35, T.mari + .15) * (1 - seg(t, T.foss + .5, T.foss + 1.2)); if (sk > 0) { c.fillStyle = `rgba(96,160,196,${.3 * sk})`; c.fillRect(SB.x, SB.y + 40, SB.w, SB.h);
    c.strokeStyle = `rgba(255,255,255,${.85 * sk})`; c.lineWidth = 6; c.beginPath(); for (let x = SB.x; x <= SB.x + SB.w; x += 10) c.lineTo(x, SB.y + 40 + Math.sin(x * .03 + t * 3) * 9); c.stroke(); }
  c.restore(); c.strokeStyle = K.edge; c.lineWidth = 6; rr(SB.x, SB.y, SB.w, SB.h, 36); c.stroke();
  c.restore();
  tag(TX.tMarl, 250, 693, pop(t, T.marne - .1, .4), false); tag(TX.tLime, 250, 779, pop(t, T.calc - .1, .4), false); tag(TX.tChalk, 250, 1000, pop(t, T.gesso - .1, .4), true, 46);
  facts(t, [[TX.tSea, T.mari - .1], [TX.tFoss, T.foss]]); }

/* the map: the same chalk runs under the Channel and comes up again in southern England */
function shChalk(t) { bgChamp(t, 0); const a = S.eng, oy = 440, sc = .94, mk = io(seg(t, a - .1, a + .5));
  c.save(); c.translate(540, oy + CM.h * sc / 2); c.scale(lerp(.94, 1, mk), lerp(.94, 1, mk)); c.translate(-540, -(oy + CM.h * sc / 2));
  c.save(); c.translate(540 - CM.w * sc / 2, oy); c.scale(sc, sc);
  c.save(); rr(0, 0, CM.w, CM.h, 40); c.clip(); c.fillStyle = '#dbe8ee'; c.fillRect(0, 0, CM.w, CM.h);
  for (let i = 0; i < 9; i++) { c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 3; c.beginPath(); const yy = 380 + i * 22 + Math.sin(t * 1.2 + i) * 4; c.moveTo(60 + i * 18, yy); c.quadraticCurveTo(200 + i * 18, yy - 10, 330 + i * 18, yy); c.stroke(); }
  Object.keys(CMP).forEach((k) => { c.fillStyle = k === 'FR' || k === 'GB' ? '#f1e3c4' : '#e4d9c6'; c.fill(CMP[k]); c.strokeStyle = 'rgba(160,120,50,.75)'; c.lineWidth = 3; c.stroke(CMP[k]); });
  chalkBand(CM.champ, seg(t, a + .05, a + .6), true);
  chalkBand(CM.artois, seg(t, T.passa - .1, T.passa + .5), false);
  const lk = seg(t, T.manica - .35, T.manica + .65); if (lk > 0) { c.save(); smooth(partial(CM.link.slice().reverse(), lk), false); c.setLineDash([14, 16]); c.lineDashOffset = -t * 40; c.strokeStyle = '#7a1838'; c.lineWidth = 7; c.lineCap = 'round'; c.stroke(); c.restore(); }
  CM.eng.forEach((b, i) => chalkBand(b, seg(t, T.riaff - .2 + i * .18, T.riaff + .5 + i * .18), false));
  c.restore(); c.strokeStyle = K.edge; c.lineWidth = 6; rr(0, 0, CM.w, CM.h, 40); c.stroke(); c.restore();
  const pin = (x, y, s, k, dark) => tag(s, 540 - CM.w * sc / 2 + x * sc, oy + y * sc, k, dark);
  pin(CM.lab.reims[0] - 60, CM.lab.reims[1] - 120, TX.tChamp, pop(t, a + .3, .4), true);
  pin(CM.lab.london[0] - 40, CM.lab.london[1] - 110, TX.tEng, pop(t, T.sud + .1, .4), true);
  pin(700, 330, TX.tSame, pop(t, T.sud + .7, .4), false);
  c.restore(); }

/* ---------- the sparkling methods compared (v5) ---------- */
const MK = ['classic', 'transfer', 'charmat', 'asti', 'ancestral', 'gas'];
const MN = { classic: 'mClassic', transfer: 'mTransfer', charmat: 'mCharmat', asti: 'mAsti', ancestral: 'mAnc', gas: 'mGas' };
const ME = { classic: 'eClassic', charmat: 'eCharmat', asti: 'eAsti', ancestral: 'eAnc', gas: 'eGas' };
const MX = (i) => 540 + (i - 2.5) * 132, MY = 330;
function micon(k, col) { c.save(); c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 5; c.lineCap = 'round'; c.lineJoin = 'round';
  const bpath = () => { c.beginPath(); c.moveTo(-12, 30); c.lineTo(-12, -2); c.quadraticCurveTo(-12, -12, -5, -16); c.lineTo(-5, -30); c.lineTo(5, -30); c.lineTo(5, -16); c.quadraticCurveTo(12, -12, 12, -2); c.lineTo(12, 30); c.closePath(); };
  const bot = (x, y, s, inside) => { c.save(); c.translate(x, y); c.scale(s, s); if (inside) { c.save(); bpath(); c.clip(); inside(); c.restore(); } bpath(); c.stroke(); c.restore(); };
  const tank = (x, y, s) => { c.save(); c.translate(x, y); c.scale(s, s); rr(-16, -24, 32, 46, 10); c.stroke(); c.beginPath(); c.moveTo(-10, 22); c.lineTo(-10, 32); c.moveTo(10, 22); c.lineTo(10, 32); c.stroke();
    c.lineWidth = 3.5; c.beginPath(); c.arc(-3, -9, 6, 0, 7); c.stroke(); c.restore(); };
  if (k === 'classic') bot(0, 0, 1, () => { for (const [a, b] of [[-6, 25], [2, 26], [8, 22], [-1, 19], [-8, 19]]) { c.beginPath(); c.arc(a, b, 3.4, 0, 7); c.fill(); } });
  else if (k === 'transfer') { bot(-19, 3, .72); c.lineWidth = 4; c.beginPath(); c.moveTo(-14, -22); c.quadraticCurveTo(0, -38, 14, -24); c.stroke(); c.beginPath(); c.moveTo(14, -24); c.lineTo(6, -26); c.moveTo(14, -24); c.lineTo(12, -16); c.stroke(); tank(20, 6, .72); }
  else if (k === 'charmat') tank(0, 0, 1.1);
  else if (k === 'asti') { tank(-8, 3, .95); c.save(); c.translate(20, -18); c.lineWidth = 3.5; for (let i = 0; i < 3; i++) { c.rotate(Math.PI / 3); c.beginPath(); c.moveTo(0, -11); c.lineTo(0, 11); c.stroke(); } c.restore(); }
  else if (k === 'ancestral') bot(0, 0, 1, () => { c.globalAlpha = .42; c.fillRect(-14, -6, 28, 40); c.globalAlpha = 1; for (const [a, b] of [[-5, 8], [4, 14], [-2, 22], [6, 2]]) { c.beginPath(); c.arc(a, b, 2.4, 0, 7); c.fill(); } });
  else if (k === 'gas') { rr(-13, -20, 26, 52, 11); c.stroke(); c.beginPath(); c.moveTo(-6, -20); c.lineTo(-6, -29); c.lineTo(6, -29); c.lineTo(6, -20); c.stroke(); c.font = '800 13px "DM Sans"'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('CO₂', 0, 7); }
  c.restore(); }
/* v6: the list of the six methods, named one by one; then their icons fly up into the row of method badges */
const LT = ['classico', 'trasferimento', 'martinotti', 'asti', 'ancestrale', 'gassificazione'].map((w, i) => wordT(LI('list'), w, .55 + i * .08));
const LX = 262, LY = (i) => 600 + i * 128;
function shList(t) { bgChamp(t, 0); const a = S.list, fl = seg(t, S.classic - .7, S.classic - .3);
  const tk = pop(t, a + .2, .45); if (tk > 0) titleTxt(TX.listT, 470, 84, K.bronze, Math.min(tk, 1) * (1 - fl));
  let named = -1; LT.forEach((x, i) => { if (t >= x - .1) named = i; });
  MK.forEach((k, i) => { const sk = pop(t, a + .3 + i * .1, .35), sa = .35 * Math.min(1, sk) * (1 - fl) * (1 - seg(t, LT[i] - .1, LT[i] + .15)); if (sa > 0) { c.save(); c.globalAlpha = sa; c.translate(150, LY(i)); c.scale(Math.min(sk, 1.05), Math.min(sk, 1.05));   // six empty numbered places first: the one just seen is only one of them
    c.strokeStyle = K.bronze; c.lineWidth = 4; c.beginPath(); c.arc(0, 0, 34, 0, 7); c.stroke(); txt(String(i + 1), 0, 3, 44, { serif: true, w: 800, col: K.bronze });
    c.strokeStyle = 'rgba(122,83,32,.6)'; c.lineWidth = 4; c.setLineDash([3, 14]); c.lineCap = 'round'; c.beginPath(); c.moveTo(70, 0); c.lineTo(700, 0); c.stroke(); c.restore(); }
    const kk = pop(t, LT[i] - .1, .4); if (kk <= 0) return; c.save(); c.globalAlpha = Math.min(1, kk) * (1 - fl);
    c.save(); c.translate(150, LY(i)); c.scale(Math.min(kk, 1.05), Math.min(kk, 1.05)); c.fillStyle = i === named ? K.gold : K.bronze; c.beginPath(); c.arc(0, 0, 34, 0, 7); c.fill(); txt(String(i + 1), 0, 3, 44, { serif: true, w: 800, col: K.foam }); c.restore();
    let size = 58; c.font = `800 ${size}px "DM Sans"`; const m = c.measureText(TX[MN[k]]).width; if (m > 690) size *= 690 / m;
    txt(TX[MN[k]], 330 + (1 - Math.min(1, kk)) * 40, LY(i) + 2, size, { al: 'left', w: 800, col: i === named ? K.gold : K.ink }); c.restore(); }); }
/* the row of six method badges, the current one in gold, and the method's number, name and best-known wines */
function methodRow(t) { if (t < S.list || t >= S.pay) return;
  const vis = 1 - seg(t, S.pay - .4, S.pay - .05); if (vis <= 0) return;
  const fly = io(seg(t, S.classic - .6, S.classic - .05)); let cur = -1, named = -1;
  if (t >= S.classic - .05) MK.forEach((k, i) => { if (t >= S[k] - .05) cur = i; }); else if (t < S.classic - .6) LT.forEach((x, i) => { if (t >= x - .1) named = i; });
  MK.forEach((k, i) => { const kk = pop(t, LT[i] - .1, .4); if (kk <= 0) return; const on = cur >= 0 ? i === cur : i === named, past = cur >= 0 && i < cur;
    const sc = lerp(1, on ? 1 : .74, fly) * Math.min(kk, 1.05), x = lerp(LX, MX(i), fly), y = lerp(LY(i), MY, fly) - Math.sin(fly * Math.PI) * 60;
    c.save(); c.globalAlpha = vis * (cur < 0 || on ? 1 : past ? .85 : .45); c.translate(x, y); c.scale(sc, sc);
    c.shadowColor = 'rgba(40,25,5,.32)'; c.shadowBlur = 14; c.shadowOffsetY = 4; c.fillStyle = on ? K.gold : K.foam; c.beginPath(); c.arc(0, 0, 46, 0, 7); c.fill(); c.shadowColor = 'transparent';
    c.strokeStyle = on ? K.foam : K.goldL; c.lineWidth = 4; c.beginPath(); c.arc(0, 0, 39, 0, 7); c.stroke(); micon(k, on ? K.foam : K.bronze); c.restore();
    if (on && cur >= 0) sparkle(MX(i), MY, seg(t, S[k] - .05, S[k] + .5), 9, 40, '#d9a93a'); });
  MK.forEach((k, i) => { const a0 = S[k], a1 = i < MK.length - 1 ? S[MK[i + 1]] : S.pay, a = Math.min(seg(t, a0 - .12, a0 + .22), 1 - seg(t, a1 - .18, a1 + .02)) * vis; if (a <= 0) return;
    const dy = (1 - out(seg(t, a0 - .12, a0 + .4))) * 26; c.save(); c.globalAlpha = a;
    c.save(); c.shadowColor = 'rgba(60,40,10,.18)'; c.shadowBlur = 18; c.shadowOffsetY = 6; rr(110, 400 + dy, 860, ME[k] ? 160 : 108, 34); c.fillStyle = 'rgba(251,246,232,.94)'; c.fill(); c.restore();   // a paper plaque: the name reads over any drawing
    c.fillStyle = K.gold; c.beginPath(); c.arc(180, 454 + dy, 32, 0, 7); c.fill(); txt(String(i + 1), 180, 457 + dy, 40, { serif: true, w: 800, col: K.foam });
    fitTxt(TX[MN[k]], 577, 452 + dy, 70, 690, { serif: true, w: 800, col: K.bronze });
    if (ME[k]) fitTxt(TX[ME[k]], 577, 520 + dy, 36, 690, { w: 700, col: K.gold }); c.restore(); }); }

/* v6: how bubbles are born. The yeast eats the sugar and makes alcohol and carbon dioxide; in an open vat the gas leaves */
function arrowQ(x0, y0, x1, y1, cx, cy, k) { if (k <= 0) return; const q = (u) => [(1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * cx + u * u * x1, (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * cy + u * u * y1];
  c.save(); c.strokeStyle = K.gold; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); for (let i = 0; i <= 24; i++) { const [x, y] = q(i / 24 * k); if (i) c.lineTo(x, y); else c.moveTo(x, y); } c.stroke();
  if (k > .9) { const [xa, ya] = q(.92), [xb, yb] = q(1), an = Math.atan2(yb - ya, xb - xa); c.fillStyle = K.gold; c.beginPath(); c.moveTo(xb + Math.cos(an) * 16, yb + Math.sin(an) * 16);
    c.lineTo(xb + Math.cos(an + 2.4) * 30, yb + Math.sin(an + 2.4) * 30); c.lineTo(xb + Math.cos(an - 2.4) * 30, yb + Math.sin(an - 2.4) * 30); c.closePath(); c.fill(); } c.restore(); }
function gasBubble(x, y, r, a) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(156,203,224,.4)'; c.strokeStyle = 'rgba(47,110,143,.85)'; c.lineWidth = Math.max(2, r * .2);
  c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(x - r * .35, y - r * .35, r * .22, 0, 7); c.fill(); c.restore(); }
function vat(t, k, bub, gone) { c.save(); c.translate(540, 1255); c.scale(k, k); c.translate(0, -1300);
  c.fillStyle = 'rgba(80,55,20,.2)'; c.beginPath(); c.ellipse(0, 1302, 260, 22, 0, 0, 7); c.fill();
  c.fillStyle = '#7f868d'; for (const lx of [-150, 0, 150]) { rr(lx - 14, 1230, 28, 70, 6); c.fill(); }
  const g = c.createLinearGradient(-210, 0, 210, 0); [[0, '#5d646b'], [.12, '#a6aeb5'], [.3, '#eef2f4'], [.5, '#b8bfc5'], [.7, '#f1f4f6'], [.88, '#8c939a'], [1, '#5a6066']].forEach(([o, col]) => g.addColorStop(o, col));
  c.fillStyle = g; c.beginPath(); c.moveTo(-210, 790); c.lineTo(-210, 1210); c.ellipse(0, 1210, 210, 40, 0, Math.PI, 0, true); c.lineTo(210, 790); c.ellipse(0, 790, 210, 40, 0, 0, Math.PI, false); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(50,56,62,.55)'; c.lineWidth = 4; c.stroke();
  // a window: the wine full of rising bubbles while it ferments
  c.save(); rr(-130, 880, 260, 300, 26); c.fillStyle = '#3e454b'; c.fill(); rr(-120, 890, 240, 280, 20); c.clip(); const wg = c.createLinearGradient(0, 890, 0, 1170); wg.addColorStop(0, '#f6e7a0'); wg.addColorStop(1, '#d8b24a'); c.fillStyle = wg; c.fillRect(-120, 890, 240, 280);
  for (let i = 0; i < 22; i++) { const kk = ((t * (.45 + rnd(i) * .5) + rnd(i * 3)) % 1); bubble((rnd(i * 7) - .5) * 210, lerp(1170, 885, kk), 4 + rnd(i * 5) * 6, bub * .9 * Math.min(1, kk * 5) * (1 - kk * kk)); } c.restore();
  // the open top: the wine's surface, and the gas leaving it
  c.fillStyle = '#4b5157'; c.beginPath(); c.ellipse(0, 790, 210, 40, 0, 0, 7); c.fill(); const sg = c.createLinearGradient(0, 770, 0, 830); sg.addColorStop(0, '#f3dc8c'); sg.addColorStop(1, '#d8b24a');
  c.fillStyle = sg; c.beginPath(); c.ellipse(0, 800, 194, 30, 0, 0, 7); c.fill(); c.strokeStyle = '#8a9198'; c.lineWidth = 10; c.beginPath(); c.ellipse(0, 790, 210, 40, 0, 0, 7); c.stroke();
  for (let i = 0; i < 26; i++) { const sp = .35 + rnd(i) * .4 + gone * .25, kk = ((t * sp + rnd(i * 3)) % 1), x = (rnd(i * 7) - .5) * 330 + Math.sin(t * 2 + i) * 14 + kk * kk * (rnd(i * 11) - .5) * 260, y = lerp(800, 450, kk);
    gasBubble(x, y, 7 + rnd(i * 5) * 9, bub * Math.min(1, kk * 6) * (1 - kk)); }
  c.restore(); }
function stillGlass(x, y, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k);   // a glass of still wine: a flat surface, no bubbles
  const bowl = () => { c.beginPath(); c.moveTo(-70, -150); c.quadraticCurveTo(-78, 10, 0, 22); c.quadraticCurveTo(78, 10, 70, -150); };
  c.save(); bowl(); c.closePath(); c.clip(); c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(-90, -160, 180, 200);
  const g = c.createLinearGradient(0, -70, 0, 22); g.addColorStop(0, '#f6e7a0'); g.addColorStop(1, '#d8b24a'); c.fillStyle = g; c.fillRect(-90, -70, 180, 100); c.restore();
  c.strokeStyle = 'rgba(184,134,43,.9)'; c.lineWidth = 4; c.beginPath(); c.moveTo(-66, -70); c.lineTo(66, -70); c.stroke();
  c.strokeStyle = K.bronze; c.lineWidth = 6; c.lineCap = 'round'; bowl(); c.stroke(); c.beginPath(); c.moveTo(0, 22); c.lineTo(0, 130); c.stroke(); c.beginPath(); c.ellipse(0, 136, 60, 12, 0, 0, 7); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 5; c.beginPath(); c.moveTo(-48, -128); c.quadraticCurveTo(-56, -40, -26, -6); c.stroke(); c.restore(); }
const CUBES3 = [[-46, 26], [44, 34], [-2, -40]];
function shHow(t) { bgChamp(t, 0); const l2 = LN('how', 1).t, f1 = 1 - io(seg(t, l2 - .4, l2 + .05));
  if (f1 > 0) { c.save(); c.globalAlpha = f1;
    const yk = pop(t, T.hLiev - .15, .45), zk = pop(t, T.hZuc - .15, .4), eat = (j) => io(seg(t, T.hZuc + .3 + j * .2, T.hZuc + .85 + j * .2)), chew = seg(t, T.hZuc + .35, T.hZuc + 1.4), chewing = chew > 0 && chew < 1;
    const tk = pop(t, S.how + .15, .45); if (tk > 0) titleTxt(TX.howT, 480, 84, K.bronze, Math.min(tk, 1) * f1);
    c.save(); c.shadowColor = 'rgba(60,40,10,.35)'; c.shadowBlur = 14; c.shadowOffsetY = 5;
    CUBES3.forEach(([dx, dy], j) => { const e = eat(j); if (zk <= 0 || e >= 1) return; sugar(lerp(760 + dx * 1.2, 345, e), lerp(720 + dy * 1.2, 762, e), 1.9 * Math.min(zk, 1.04) * (1 - e * .8), (j - 1) * .35 * (1 - e)); }); c.restore();
    if (yk > 0) { c.save(); c.translate(330, 720); const z = Math.min(yk, 1.05) * (1 + (chewing ? .04 * Math.sin(t * 9) : 0)); c.scale(z, z); yeast(0, 0, 105, { mouth: chewing ? .55 + .45 * Math.abs(Math.sin(t * 10)) : .25 }); c.restore(); }
    tag(TX.hYeast, 330, 890, yk, false); tag(TX.hSugar, 760, 890, zk * (1 - eat(2)), false);
    const ak = seg(t, T.hTras - .1, T.hTras + .45); arrowQ(330, 935, 330, 1035, 330, 985, ak); arrowQ(400, 930, 705, 1050, 640, 930, ak);
    const alk = pop(t, T.hAlc - .1, .45); if (alk > 0) { c.save(); c.translate(330, 1160); c.scale(Math.min(alk, 1.05), Math.min(alk, 1.05)); disc(0, 0, 105); c.save(); c.scale(2.3, 2.3); icon(1, K.gold); c.restore(); txt('%', 0, 28, 46, { w: 800, col: K.foam }); c.restore(); }
    tag(TX.hAlc, 330, 1305, alk, false);
    const cok = pop(t, T.hCO2 - .1, .45); if (cok > 0) { c.save(); c.translate(760, 1160); c.scale(Math.min(cok, 1.05), Math.min(cok, 1.05)); disc(0, 0, 105, { bg: '#2f6e8f', ring: '#9ccbe0' });
      c.save(); c.beginPath(); c.arc(0, 0, 84, 0, 7); c.clip(); for (let i = 0; i < 14; i++) { const kk = ((t * (.5 + rnd(i) * .5) + rnd(i * 3)) % 1); bubble((rnd(i * 7) - .5) * 130, lerp(80, -90, kk), 6 + rnd(i * 5) * 7, .55 * f1 * (1 - kk * kk)); } c.restore();
      txt('CO₂', 0, 4, 66, { w: 800, col: '#fff' }); c.restore(); }
    tag(TX.hCO2, 760, 1305, cok, false);
    c.restore(); }
  // the first fermentation, in an open vat: the gas leaves, the wine stays still
  const vk = pop(t, l2 - .1, .5), bub = 1 - seg(t, T.hFermo - .2, T.hFermo + .5); if (vk > 0) vat(t, Math.min(vk, 1.03), bub, seg(t, T.hGas - .3, T.hGas + .3));
  stillGlass(880, 1110, pop(t, T.hFermo - .05, .45));
  facts(t, [[TX.hFirst, l2 + .35], [TX.hGone, T.hGas], [TX.hStill, T.hFermo]]); }
/* the facts of a method: pills that pop in one after the other, wrapped on two lines above the captions */
function facts(t, list, y0 = 1372) { const pad = 30, size = 40, gap = 16, maxW = 980; c.font = `700 ${size}px "DM Sans"`;
  const it = list.filter((f) => f[0]).map(([s, at]) => ({ s, at, w: c.measureText(s).width + pad * 2 })); const rows = [[]]; let rw = 0;
  it.forEach((f) => { if (rows[rows.length - 1].length && rw + gap + f.w > maxW) { rows.push([]); rw = 0; } rows[rows.length - 1].push(f); rw += (rw ? gap : 0) + f.w; });
  rows.forEach((row, r) => { const tw = row.reduce((a, f) => a + f.w, 0) + gap * (row.length - 1); let x = 540 - tw / 2; const y = y0 + r * 84 - (rows.length - 1) * 30;
    row.forEach((f) => { const k = pop(t, f.at, .38); if (k > 0) { c.save(); c.translate(x + f.w / 2, y); const sc = Math.min(k, 1.06); c.scale(sc, sc); c.globalAlpha = Math.min(1, k * 1.4);
      c.shadowColor = 'rgba(60,40,10,.22)'; c.shadowBlur = 14; c.shadowOffsetY = 5; rr(-f.w / 2, -34, f.w, 68, 34); c.fillStyle = K.foam; c.fill(); c.shadowColor = 'transparent';
      c.strokeStyle = K.goldL; c.lineWidth = 4; c.stroke(); txt(f.s, 0, 2, size, { w: 700, col: K.bronze }); c.restore(); } x += f.w + gap; }); }); }
function bread(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s);   // a brioche: the smell that comes from the lees
  const g = c.createRadialGradient(-14, -24, 6, 0, 0, 74); g.addColorStop(0, '#f0b45a'); g.addColorStop(.6, '#c97a26'); g.addColorStop(1, '#8a4c12');
  c.fillStyle = '#b07a3a'; c.beginPath(); c.moveTo(-50, 8); for (let i = 0; i <= 10; i++) { const xx = -50 + i * 10; c.lineTo(xx, i % 2 ? 44 : 40); } c.lineTo(50, 8); c.closePath(); c.fill();
  c.fillStyle = g; c.beginPath(); c.ellipse(0, 4, 58, 34, 0, 0, 7); c.fill(); c.beginPath(); c.arc(0, -34, 24, 0, 7); c.fill();
  c.strokeStyle = 'rgba(110,60,10,.6)'; c.lineWidth = 4; c.beginPath(); c.ellipse(0, 4, 58, 34, 0, 0, 7); c.stroke(); c.beginPath(); c.arc(0, -34, 24, 0, 7); c.stroke();
  c.fillStyle = 'rgba(255,240,200,.55)'; c.beginPath(); c.ellipse(-20, -6, 16, 7, -.4, 0, 7); c.fill(); c.beginPath(); c.ellipse(-7, -42, 8, 5, -.4, 0, 7); c.fill(); c.restore(); }
function funnel(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = K.bronze; c.fillStyle = K.goldL; c.lineWidth = 6; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(-40, -30); c.lineTo(40, -30); c.lineTo(8, 10); c.lineTo(8, 36); c.lineTo(-8, 36); c.lineTo(-8, 10); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle = 'rgba(122,83,32,.6)'; c.lineWidth = 3; for (const xx of [-24, -12, 0, 12, 24]) { c.beginPath(); c.moveTo(xx, -24); c.lineTo(xx * .4, 2); c.stroke(); } c.restore(); }
function cylinder(t, k) {   // a CO2 gas cylinder with its valve
  const g = c.createLinearGradient(-80, 0, 80, 0); [[0, '#5b6670'], [.25, '#a9b6c0'], [.45, '#e3eaef'], [.7, '#8e9ba6'], [1, '#4c5660']].forEach(([o, col]) => g.addColorStop(o, col));
  c.fillStyle = 'rgba(60,40,10,.18)'; c.beginPath(); c.ellipse(0, 236, 110, 16, 0, 0, 7); c.fill();
  c.fillStyle = g; c.beginPath(); c.moveTo(-78, 228); c.lineTo(-78, -170); c.bezierCurveTo(-78, -240, 78, -240, 78, -170); c.lineTo(78, 228); c.quadraticCurveTo(0, 244, -78, 228); c.fill();
  c.strokeStyle = 'rgba(40,48,56,.6)'; c.lineWidth = 5; c.stroke();
  c.fillStyle = '#2f6e8f'; rr(-78, -60, 156, 120, 6); c.fill(); txt('CO₂', 0, 2, 62, { w: 800, col: '#fff' });
  c.fillStyle = '#6d7780'; rr(-20, -262, 40, 46, 6); c.fill(); c.fillStyle = '#b3261e'; c.beginPath(); c.arc(0, -276, 26, 0, 7); c.fill(); c.strokeStyle = '#7d1913'; c.lineWidth = 6; c.beginPath(); c.moveTo(-26, -276); c.lineTo(26, -276); c.stroke(); }
function shClassic(t) { bgChamp(t, 0); const a = S.classic, li = LI('classic'), bt = wordT(li, 'pane', .82);
  // one bottle, standing, its lees resting at the bottom: the method just seen, now with its name
  const bk = pop(t, a + .05, .5); if (bk > 0) bottle({ x: 540, y: 990, s: .56 * Math.min(1, bk), cap: 'crown', inside: () => {
    for (let i = 0; i < 13; i++) yeast(-118 + (i % 7) * 39 + (i > 6 ? 20 : 0), -34 - (i > 6 ? 44 : 0), 22, { sleep: 1, rot: rnd(i) * 1.2 - .6 }); fizz(t, 18, .9, 4); } });
  const tk = pop(t, a + .55, .45); if (tk > 0) { c.save(); c.translate(205, 800); c.scale(tk, tk); disc(0, 0, 92); hourglass(0, 0, .55, .12 + seg(t, a, CE.classic) * .75); c.restore(); }
  const k2 = pop(t, bt - .1, .45); if (k2 > 0) { c.save(); c.translate(875, 800); c.scale(k2, k2); disc(0, 0, 92); bread(0, 6, 1); c.restore(); }
  facts(t, [[TX.cBottle, a + .35], [TX.cLees, wordT(li, 'mesi', .45)], [TX.cBread, bt]]); }
function shTransfer(t) { bgChamp(t, 0); const a = S.transfer, li = LI('transfer'), ft = wordT(li, 'filtra', .72);
  // the second fermentation in the bottle, then the wine poured through a filter into a tank
  const bk = pop(t, a + .05, .45); if (bk > 0) bottle({ x: 290, y: 1010, s: .42 * Math.min(1, bk), cap: 'crown', inside: () => { for (let i = 0; i < 8; i++) yeast(-92 + i * 26, -34, 19, { sleep: 1 }); fizz(t, 12, .9, 7); } });
  const tk = pop(t, a + .45, .5); if (tk > 0) { const s = .4 * Math.min(1, tk); c.save(); c.translate(790, 1010); c.scale(s, s); c.translate(-600, -840); autoclave(t, .55 + seg(t, ft, CE.transfer) * .3, null); c.restore(); }
  const fl = seg(t, ft - 1.2, ft - .2); if (fl > 0) { c.save(); c.globalAlpha = Math.min(1, fl * 3); c.strokeStyle = K.gold; c.lineWidth = 16; c.lineCap = 'round'; c.setLineDash([2, 28]); c.lineDashOffset = -t * 140;
    c.beginPath(); c.moveTo(290, 760); c.quadraticCurveTo(540, 520, 745, 735); c.stroke(); c.setLineDash([]); c.restore(); }
  const fk = pop(t, ft - .35, .45); if (fk > 0) { c.save(); c.translate(530, 640); c.scale(fk, fk); disc(0, 0, 76); funnel(0, -2, 1); c.restore(); }
  facts(t, [[TX.cBottle, a + .9], [TX.cFilter, ft]]); }
function shAsti(t) { bgChamp(t, 0); const a = S.asti, li = LI('asti'), st = wordT(li, 'fermata', .5), sw = wordT(li, 'dolce', .78);
  // one fermentation in the tank, stopped by the cold: sweet and low in alcohol
  const tk = pop(t, a + .05, .5); if (tk > 0) { const s = .52 * Math.min(1, tk); c.save(); c.translate(540, 1000); c.scale(s, s); c.translate(-600, -840); autoclave(t, seg(t, a, st) * .8, 'Asti'); c.restore(); }
  const sk = pop(t, st - .1, .45); if (sk > 0) { c.save(); c.translate(870, 720); c.scale(sk, sk); disc(0, 0, 88, { ring: '#9ccbe0' }); c.rotate(t * .6); c.scale(1.7, 1.7); icon(6, '#2c6e8f'); c.restore(); }
  const gk = pop(t, sw - .1, .45); if (gk > 0) { c.save(); c.translate(210, 720); c.scale(gk, gk); disc(0, 0, 88); sugar(-16, 8, 1.3, .25); sugar(22, -14, 1.05, -.2); c.restore(); }
  facts(t, [[TX.cOne, a + .7], [TX.cSweet, sw]]); }
function shAncestral(t) { bgChamp(t, 0); const a = S.ancestral, li = LI('ancestral'), bt = wordT(li, 'imbottiglia', .3), lt = wordT(li, 'lievito', .88);
  // a single fermentation that ends in the bottle: hazy, with its yeast still inside
  const bk = pop(t, a + .05, .5); if (bk > 0) bottle({ x: 540, y: 990, s: .56 * Math.min(1, bk), cap: 'crown', inside: () => {
    c.fillStyle = 'rgba(236,212,150,.62)'; c.fillRect(-170, -950, 340, 960);
    for (let i = 0; i < 80; i++) { const x = (rnd(i * 3) - .5) * 250, y = -930 + ((rnd(i) * 880 + t * (18 + rnd(i * 5) * 26)) % 890); c.fillStyle = `rgba(140,100,45,${.3 + rnd(i * 7) * .35})`; c.beginPath(); c.arc(x, y, 3 + rnd(i * 11) * 5, 0, 7); c.fill(); }
    for (let i = 0; i < 9; i++) yeast(-104 + i * 26, -30, 19, { mouth: .3 }); fizz(t, 10, .7, 2); } });
  const ok = pop(t, a + .6, .45); if (ok > 0) { c.save(); c.translate(205, 800); c.scale(ok, ok); disc(0, 0, 88); txt('1', -6, 4, 96, { serif: true, w: 800, col: K.bronze }); txt('×', 34, 22, 44, { w: 800, col: K.gold }); c.restore(); }
  const yk = pop(t, lt - .1, .45); if (yk > 0) { c.save(); c.translate(875, 800); c.scale(yk, yk); disc(0, 0, 88); yeast(0, 4, 40, { mouth: .7 }); c.restore(); }
  facts(t, [[TX.cOne, bt - .3], [TX.cCloudy, lt]]); }
function shGas(t) { bgChamp(t, 0); const a = S.gas, li = LI('gas'), ct = wordT(li, 'anidride', .42), bt = wordT(li, 'bibita', .9);
  // carbon dioxide from a cylinder, straight into the wine: big bubbles that do not last
  const ck = pop(t, a + .05, .5); if (ck > 0) { c.save(); c.translate(310, 1020); const s = Math.min(1, ck); c.scale(s, s); cylinder(t); c.restore(); }
  const bk = pop(t, a + .35, .5); if (bk > 0) bottle({ x: 770, y: 1010, s: .44 * Math.min(1, bk), cap: 'crown', inside: () => { const on = seg(t, ct + .2, ct + .7);
    for (let i = 0; i < 16; i++) { const sp = 420 + rnd(i) * 260, k = ((t * sp / 900 + rnd(i * 3) * 6) % 1), y = lerp(-40, -900, k), x = (rnd(i * 7) - .5) * 210; bubble(x, y, 15 + rnd(i * 5) * 18, on * (1 - k)); } } });
  const hk = seg(t, ct - .3, ct + .3); if (hk > 0) { c.save(); c.strokeStyle = '#3c4650'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(310, 1020 - 276 * Math.min(1, ck));
    const ex = lerp(330, 770, hk), ey = lerp(700, 792, hk); c.bezierCurveTo(320, 640, ex - 160, 610, ex, ey); c.stroke(); c.restore(); }
  const sk = pop(t, bt - .1, .45); if (sk > 0) { c.save(); c.translate(540, 1150); c.scale(sk, sk); disc(0, 0, 72); c.fillStyle = '#b3261e'; rr(-26, -42, 52, 84, 12); c.fill(); c.fillStyle = K.foam; rr(-26, -10, 52, 20, 2); c.fill();
    c.fillStyle = '#d9dde1'; rr(-20, -50, 40, 10, 4); c.fill(); for (let i = 0; i < 5; i++) bubble(-10 + rnd(i) * 30, -62 - ((t * 60 + i * 14) % 40), 4 + rnd(i * 3) * 3, .9); c.restore(); }
  facts(t, [[TX.cCO2, ct], [TX.cBig, ct + 1.2]]); }

const SH = [[0, shHook, 1, 0], [LN('hook', 1).t - .02, shTower, 1, 0], [S.terroir - .05, shTerroir, 1, 0], [T.soil, shSoil, 0, 1], [S.eng - .05, shChalk, 0, 1], [S.hand, shHand, 1, 1], [S.juice - .05, shJuice, 1, 0],
  [S.how - .05, shHow, 0, 1], [S.bottle, shBottle, 0, 1], [S.wait, shWait, 1, 1], [S.cellar, shCellar, 1, 1], [S.riddle, shRiddle1, 1, 1], [T.dep, shRiddle2, 0, 1], [S.disg, shDisg, 0, 1],
  [S.list, shList, 0, 1], [S.classic, shClassic, 0, 1], [S.transfer, shTransfer, 0, 1], [S.charmat, shAutoclave, 0, 1], [S.asti, shAsti, 0, 1], [S.ancestral, shAncestral, 0, 1], [S.gas, shGas, 0, 1],
  [S.pay - .05, shPay, TL.id === 'bollicine-metodi' ? 1 : 0, 0]   /* the methods reel ends on a night shot (fireworks): light captions and logo there */, [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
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
  badgeRow(t, dark); methodRow(t);
  // the logo steps aside while the autoclave pulls back, so the tank and its label never run under it
  if (t < S.end) brandX(dark, t > T.auto - .15 && t < T.big + .75 ? Math.max(1 - seg(t, T.auto - .15, T.auto + .15), seg(t, T.big + .35, T.big + .75)) : 1);
  capsLight(t, dark);
  const fin = seg(t, 0, .35); if (fin < 1) { c.fillStyle = `rgba(20,12,4,${1 - fin})`; c.fillRect(0, 0, W, H); }
};
