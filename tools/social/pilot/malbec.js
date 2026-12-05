/* Reel "Malbec: from Cahors to Mendoza" (Dec 2026). The owner asked: show that Malbec is a French grape, exactly where it
   comes from, how French and Argentine Malbec differ, and what the name means ("bad taste or something": checked — "mal bec",
   bad mouth, is a popular story without historical support; the accepted theory is a grower called Malbeck near Bordeaux).
   Facts checked against Wikipedia (Malbec, Cahors wine), the Cahors wine board (Boursiquot 2009: parents Prunelard ×
   Magdeleine Noire des Charentes, also Merlot's mother), Argentina's foreign ministry (Pouget, 1853, Malbec World Day) and
   INV 2025 (47,064 ha of Malbec in Argentina; the Cahors vineyard: 4,200 ha).
   Look: real footage where it adds something (a Mendoza vineyard under the Andes, a very dark pour, frost, the Andes at
   sunset), never used in another reel; drawn scenes on paper for the maps (Natural Earth, mkmap_malbec.py), the name, the
   family tree, the hectares and the side-by-side of the two wines. The spoken words run as captions. */
'use strict';
const CO = ['hook', 'origin', 'black', 'route', 'name', 'dna', 'trip', 'frost', 'ha', 'diff', 'fr', 'ar', 'pay', 'ask', 'end'];
const BIG = 1e5; CO.forEach((s) => { if (!(s in S)) S[s] = BIG; });
const CE = {}; CO.forEach((s, i) => { if (S[s] >= BIG) { CE[s] = BIG; return; } const nx = CO.slice(i + 1).map((x) => S[x]).filter((v) => v < BIG); CE[s] = nx.length ? Math.min(...nx) : TL.dur; });
const LN = (scene, n = 0) => TL.lines.filter((l) => l.scene === scene)[n];
const LI = (scene, n = 0) => TL.lines.indexOf(LN(scene, n));
const LNt = (scene, n = 0) => { const l = LN(scene, n); return l ? l.t : BIG; };
const K = { paper: '#f6ecd4', paper2: '#ead7aa', ink: '#33240f', bronze: '#7a5320', gold: '#b8862b', goldL: '#e9c979', foam: '#fffaf0',
  wine: '#5e1230', wineL: '#8c2a4f', violet: '#5b2a7a', violetL: '#8b5bb0', sea: '#d6e4e3', seaD: '#b8cfcf', land: '#f6ead0', land2: '#ece0c4',
  border: '#b49a6c', river: '#3f7fa6', fr1: '#2b4a9b', fr3: '#c8303f', ar1: '#74acdf', sun: '#e9a92f', ice: '#cfe8f7' };

window.ready = (async (prev) => { await prev;
  const load = (k, src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => { IMG[k] = i; ok(); }; i.onerror = () => no(new Error(src)); i.src = src; });
  const script = (src) => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(new Error(src)); document.head.appendChild(s); });
  await Promise.all([load('wmd', 'img/wordmark.webp'), load('gBeret', 'img/goats/goat-in-beret-with-magnifying-glass.webp'),
    load('gRed', 'img/goats/goat-detective-with-magnifying-glass-and-red-wine.webp'), script('tools/social/pilot/malbecmap.js')]);
  buildMaps(); return true; })(window.ready);

/* ---------- timing: when a word is said (a fraction of the line when the word is not found; other languages name their word in "anchors") ---------- */
const ANC = TL.anchors || {}, nw = (w) => w.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
function wordT(li, word, frac) { const l = TL.lines[li]; if (!l) return BIG; const words = l.text.split(' ');
  const a = ANC[l.scene + ':' + word] ?? ANC[word]; if (typeof a === 'number') return l.t + a * l.d; if (a) word = nw(a);
  const i = words.findIndex((w) => nw(w) === word);
  if (i < 0) return l.t + frac * l.d;
  const wt = words.map((w) => w.length + (/[,:.?]$/.test(w) ? 3 : 0) + 1.5), tot = wt.reduce((a, b) => a + b, 0);
  return l.t + wt.slice(0, i).reduce((a, b) => a + b, 0) / tot * l.d; }
const T = {
  born: LNt('hook', 1),
  sw: wordT(LI('origin'), 'sudovest', .12), cahors: wordT(LI('origin'), 'cahors', .5), lot: wordT(LI('origin'), 'lot', .9),
  cot: wordT(LI('origin', 1), 'côt', .45), aux: wordT(LI('origin', 1), 'auxerrois', .92),
  nero: wordT(LI('black'), 'nero', .9),
  medio: wordT(LI('route'), 'medioevo', .15), bdx: wordT(LI('route'), 'bordeaux', .55), eng: wordT(LI('route'), 'linghilterra', .92),
  mal: wordT(LI('name'), 'mal', .4), bocca: wordT(LI('name'), 'bocca', .6), aspro: wordT(LI('name'), 'aspro', .92),
  legg: wordT(LI('name', 1), 'leggenda', .1), teoria: wordT(LI('name', 1), 'teoria', .25), malbeck: wordT(LI('name', 1), 'malbeck', .7), bdx2: wordT(LI('name', 1), 'bordeaux', .95),
  dna: S.dna, prun: wordT(LI('dna'), 'prunelard', .4), magd: wordT(LI('dna'), 'magdeleine', .58), merlot: wordT(LI('dna'), 'merlot', .95), half: LNt('dna', 1),
  mid: wordT(LI('trip'), 'ottocento', .12), pouget: wordT(LI('trip'), 'pouget', .5), mza: wordT(LI('trip'), 'mendoza', .78), arg: wordT(LI('trip'), 'argentina', .95),
  y1956: wordT(LI('frost'), '1956', .45), vigne: wordT(LI('frost'), 'vigne', .85),
  ha: wordT(LI('ha'), '47000', .35), dieci: wordT(LI('ha'), 'dieci', .66), cahHa: wordT(LI('ha'), 'cahors', .95),
  frA: wordT(LI('fr'), 'terrazze', .1), frB: wordT(LI('fr'), 'calcare', .3), frC: wordT(LI('fr'), 'pioggia', .44), frD: wordT(LI('fr'), 'scuro', .6), frE: wordT(LI('fr'), 'tannico', .66),
  frF: wordT(LI('fr'), 'fresco', .72), frG: wordT(LI('fr'), 'migliora', .85),
  arA: wordT(LI('ar'), 'deserto', .1), arAn: wordT(LI('ar'), 'ande', .24), arB: wordT(LI('ar'), '1600', .34), arC: wordT(LI('ar'), 'sole', .46), arD: wordT(LI('ar'), 'notti', .54),
  arE: wordT(LI('ar'), 'viola', .72), arF: wordT(LI('ar'), 'fruttato', .8), arG: wordT(LI('ar'), 'tannini', .9),
  nascita: wordT(LI('pay'), 'nascita', .45), adoz: wordT(LI('pay'), 'dadozione', .9),
};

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
function disc(x, y, r, o = {}) { c.save(); c.shadowColor = 'rgba(40,25,5,.38)'; c.shadowBlur = 34; c.shadowOffsetY = 10; c.fillStyle = o.bg || 'rgba(251,246,232,.97)';
  c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = o.ring || K.goldL; c.lineWidth = 8; c.beginPath(); c.arc(x, y, r - 14, 0, 7); c.stroke(); c.restore(); }
function sparkle(x, y, k, n = 9, r0 = 40, col = '#d9a93a') { if (k <= 0 || k >= 1) return; c.save(); c.fillStyle = col; c.globalAlpha = 1 - k;
  for (let i = 0; i < n; i++) { const an = i / n * 7 + .3, r = r0 + out(k) * 70; c.beginPath(); c.arc(x + Math.cos(an) * r, y + Math.sin(an) * r, 7 * (1 - k) + 2, 0, 7); c.fill(); } c.restore(); }
function img(im, x, y, w, k, rot = 0) { if (k <= 0 || !im) return; c.save(); c.translate(x, y); c.scale(k, k); c.rotate(rot); c.drawImage(im, -w / 2, -w / 2 * im.height / im.width, w, w * im.height / im.width); c.restore(); }
/* a label pill: dark (places, the key word) or light (facts) */
function tag(s, x, y, k, dark, size = 40, fill) { if (k <= 0 || !s) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.font = `800 ${size}px "DM Sans"`; const w = c.measureText(s).width + size * 1.2, h = size * 1.6;
  c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 14; c.shadowOffsetY = 5; rr(-w / 2, -h / 2, w, h, h / 2); c.fillStyle = fill || (dark ? K.wine : K.foam); c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = K.gold; c.lineWidth = 4; c.stroke();
  txt(s, 0, 2, size, { w: 800, col: dark ? K.foam : K.bronze }); c.restore(); }
function title2(a, b, y, k, dark, size = 104) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k * 1.5); c.translate(540, y); const z = .94 + .06 * Math.min(k, 1); c.scale(z, z);
  if (dark) { c.shadowColor = 'rgba(10,4,6,.85)'; c.shadowBlur = 30; c.shadowOffsetY = 4; } else { c.shadowColor = 'rgba(255,250,235,.95)'; c.shadowBlur = 22; }
  fitTxt(a, 0, -size * .55, size, 960, { serif: true, w: 800, col: dark ? K.foam : K.ink }); if (b) fitTxt(b, 0, size * .62, size, 960, { serif: true, w: 800, col: dark ? '#f3d488' : K.wine }); c.restore(); }
function capsLight(t, dark) {   // the spoken words, a few at a time; the current word in gold
  const l = TL.lines.find((x) => t >= x.t - .05 && t < x.t + x.d + .18); if (!l || l.scene === 'end' || l.scene === 'ask' || l.i === 0) return;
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
function moon(x, y, r) { c.save(); c.translate(x, y); c.fillStyle = '#f1e7c4'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.arc(r * .45, -r * .3, r * .85, 0, 7); c.fill(); c.restore(); }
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

/* ---------- maps (Natural Earth) ---------- */
let MP = null;
function buildMaps() { const M = window.MALBECMAP, P = (d) => (d ? new Path2D(d) : null);
  MP = { fr: { ...M.fr, P: Object.fromEntries(Object.entries(M.fr.p).map(([k, d]) => [k, P(d)])), lotP: P(M.fr.lot) },
    w: { ...M.w, landP: P(M.w.land), P: Object.fromEntries(Object.entries(M.w.p).map(([k, d]) => [k, P(d)])) },
    ar: { ...M.ar, P: Object.fromEntries(Object.entries(M.ar.p).map(([k, d]) => [k, P(d)])) } }; }
function cam(cx, cy, s) { c.translate(540, 880); c.scale(s, s); c.translate(-cx, -cy); }   // map point (cx, cy) at screen (540, 880), s screen px per map unit
function sea(dark) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, dark ? '#c4d8d8' : '#dce8e6'); g.addColorStop(1, dark ? '#a9c3c4' : '#c7dad8'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.globalAlpha = .18; c.strokeStyle = '#ffffff'; c.lineWidth = 2; for (let i = 0; i < 22; i++) { const y = 80 + i * 86; c.beginPath(); for (let x = 0; x <= W; x += 30) { const yy = y + Math.sin(x * .02 + i) * 6; x ? c.lineTo(x, yy) : c.moveTo(x, yy); } c.stroke(); } c.restore(); }
function mapTitle(s, k, y = 330) { if (k <= 0) return; tag(s, 540, y, k, true, 48); }
function vignette() { const g = c.createRadialGradient(540, 900, 500, 540, 900, 1250); g.addColorStop(0, 'rgba(60,30,10,0)'); g.addColorStop(1, 'rgba(60,30,10,.28)'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function drawFR(s, fade = 1) { const F = MP.fr; c.lineJoin = 'round';
  Object.entries(F.P).forEach(([k, p]) => { if (k === 'FRA') return; c.fillStyle = K.land2; c.fill(p); c.strokeStyle = K.border; c.lineWidth = 1.6 / s; c.stroke(p); });
  c.save(); c.shadowColor = 'rgba(70,40,10,.28)'; c.shadowBlur = 24; c.fillStyle = K.land; c.fill(F.P.FRA); c.restore(); c.strokeStyle = '#8a6a3a'; c.lineWidth = 2.6 / s; c.stroke(F.P.FRA); }
function riverLine(pts, k, s, w = 5) { if (k <= 0 || !pts.length) return; const q = partial(pts, k); c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
  smooth(q, false); c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = (w + 4) / s; c.stroke(); smooth(q, false); c.strokeStyle = K.river; c.lineWidth = w / s; c.stroke(); c.restore(); }
function goldRoute(pts, k, s, w = 9) { if (k <= 0) return; const q = partial(pts, k); c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
  smooth(q, false); c.strokeStyle = 'rgba(255,248,230,.95)'; c.lineWidth = (w + 7) / s; c.stroke();
  smooth(q, false); c.strokeStyle = K.gold; c.lineWidth = w / s; c.setLineDash([22 / s, 14 / s]); c.lineDashOffset = -NOW * 60 / s; c.stroke(); c.setLineDash([]); c.restore(); }
function atMap(x, y, s, cx, cy) { return [540 + (x - cx) * s, 880 + (y - cy) * s]; }   // a map point on screen, for labels drawn at screen size

/* ---------- shots ---------- */
function shHook(t) { topShade(.55); bottomShade(.5);   // footage: a Mendoza vineyard under the Andes
  const k = pop(t, .25, .55); title2(TX.q1, TX.q2, 470, k, true, 118);
  flagAR(540, 300, 104, pop(t, .7, .4)); }
function shBorn(t) { topShade(.6); bottomShade(.5);   // footage: a very dark red wine poured
  const a = T.born, k = pop(t, a + .05, .5); title2(TX.born1, TX.born2, 470, k, true, 128); flagFR(540, 290, 110, pop(t, a + .3, .4)); }
function shOrigin(t) { sea(false); const F = MP.fr, a = S.origin;
  const z0 = Math.max(T.sw - .2, a + .9), z = io(seg(t, z0, Math.max(T.cahors + .35, z0 + 1.2))), s = lerp(1.18, 3.5, z), cx = lerp(560, F.pt.cahors[0] - 10, z), cy = lerp(520, F.pt.cahors[1] + 20, z);   // all of France first, then down to Cahors
  const fin = seg(t, a - .1, a + .5);
  c.save(); c.globalAlpha = fin; cam(cx, cy, s); drawFR(s);
  const lk = seg(t, T.cahors - .25, T.cahors + .45); if (lk > 0) { c.save(); c.globalAlpha = fin * lk; c.fillStyle = 'rgba(122,24,56,.55)'; c.fill(F.lotP); c.strokeStyle = K.wine; c.lineWidth = 3 / s; c.stroke(F.lotP); c.restore(); }
  ['garonne', 'dordogne', 'tarn'].forEach((r) => riverLine(F.riv[r], seg(t, a + .2, a + 1.2) * .999 + .001, s, 3.2));
  riverLine(F.riv.lot, seg(t, T.lot - .45, T.lot + .8), s, 7);
  const swk = seg(t, T.sw - .1, T.sw + .5) * (1 - seg(t, T.cahors - .2, T.cahors + .3)); if (swk > 0) { const g = c.createRadialGradient(430, 700, 10, 430, 700, 190); g.addColorStop(0, `rgba(184,134,43,${.45 * swk})`); g.addColorStop(1, 'rgba(184,134,43,0)'); c.fillStyle = g; c.fillRect(200, 450, 460, 500); }
  c.restore(); vignette();
  const [px, py] = atMap(F.pt.cahors[0], F.pt.cahors[1], s, cx, cy);
  if (z < .5) tag(TX.france, ...atMap(560, 430, s, cx, cy), fin * (1 - seg(z, .2, .45)), false, 46);
  const [swx, swy] = atMap(400, 650, s, cx, cy); tag(TX.southwest, cl(swx, 200, 880), cl(swy, 420, 1400), pop(t, T.sw, .4) * (1 - seg(t, T.cahors - .1, T.cahors + .2)), true, 48);
  pin(px, py, pop(t, T.cahors, .45)); tag(TX.cahors, px, py - 120, pop(t, T.cahors + .1, .4), true, 50);
  const lp = F.riv.lot[Math.floor(F.riv.lot.length * .25)], [lx, ly] = atMap(lp[0], lp[1], s, cx, cy); tag(TX.lot, lx + 40, ly + 90, pop(t, T.lot, .4), false, 40);
  tag(TX.cot, px - 220, py + 150, pop(t, T.cot, .45), false, 56, '#fff6e6'); tag(TX.aux, px + 200, py + 250, pop(t, T.aux, .45), false, 56, '#fff6e6'); }
function shBlack(t) { topShade(.6); bottomShade(.55);   // footage: dark wine; "black wine"
  const a = S.black, k = pop(t, T.nero - .15, .5); if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); c.translate(540, 560); const z = .9 + .1 * Math.min(k, 1); c.scale(z, z);
    c.shadowColor = 'rgba(0,0,0,.8)'; c.shadowBlur = 40; fitTxt(TX.black, 0, 0, 150, 960, { serif: true, w: 800, col: K.foam }); c.restore(); }
  tag(TX.cahors, 540, 360, pop(t, a + .2, .4), true, 44); }
function shRoute(t) { sea(false); const F = MP.fr, a = S.route, e = CE.route;
  const z = io(seg(t, a - .1, a + 1.2)), s = lerp(3.5, 1.72, z), cx = lerp(F.pt.cahors[0] - 10, 300, z), cy = lerp(F.pt.cahors[1] + 20, 415, z);
  c.save(); cam(cx, cy, s); drawFR(s); c.save(); c.globalAlpha = .5; c.fillStyle = 'rgba(122,24,56,.55)'; c.fill(F.lotP); c.restore();
  ['garonne', 'dordogne', 'tarn'].forEach((r) => riverLine(F.riv[r], 1, s, 3.2)); riverLine(F.riv.lot, 1, s, 5);
  const rk = seg(t, T.medio, T.bdx + .1), sk = seg(t, T.bdx + .25, Math.min(e - .3, T.eng + .5));
  goldRoute(F.route.river, rk, s); goldRoute(F.route.sea, sk, s);
  c.restore();
  const pt = (p) => atMap(p[0], p[1], s, cx, cy);
  pin(...pt(F.pt.cahors), 1); pin(...pt(F.pt.bordeaux), pop(t, T.bdx - .1, .4)); pin(...pt(F.pt.london), pop(t, T.eng - .1, .4), K.fr1);
  const [bx, by] = pt(F.pt.bordeaux); tag(TX.bordeaux, bx - 40, by + 70, pop(t, T.bdx, .4), true, 42);
  const [lx, ly] = pt(F.pt.london); tag(TX.england, lx + 40, ly - 110, pop(t, T.eng, .4), true, 42);
  const [cxx, cyy] = pt(F.pt.cahors); tag(TX.cahors, cxx + 90, cyy + 60, 1, false, 36);
  if (rk > 0 && rk < 1) { const b = along(F.route.river, rk), [x, y] = pt([b.x, b.y]); boat(x, y - 10, .9, b.an, false); }
  if (sk > 0 && sk < 1) { const b = along(F.route.sea, sk), [x, y] = pt([b.x, b.y]); boat(x, y - 10, 1, b.an, true); }
  vignette(); mapTitle(TX.middle, pop(t, T.medio - .1, .4)); }
function shName(t) { bgPaper(t, .3); const a = S.name, l2 = LNt('name', 1);
  const k1 = pop(t, T.mal - .1, .5), kc = pop(t, a + .1, .5), sh = io(seg(t, T.teoria - .2, T.teoria + .4));   // the legend card slides up and shrinks when the real theory comes
  c.save(); c.translate(540, lerp(640, 480, sh)); const zz = lerp(1, .72, sh); c.scale(zz, zz);
  if (kc > 0) { c.save(); c.scale(Math.min(kc, 1.05), Math.min(kc, 1.05)); c.shadowColor = 'rgba(80,40,10,.25)'; c.shadowBlur = 30; c.shadowOffsetY = 10; rr(-420, -200, 840, 400, 40); c.fillStyle = K.foam; c.fill(); c.shadowColor = 'transparent';
    c.strokeStyle = K.goldL; c.lineWidth = 6; rr(-400, -180, 800, 360, 30); c.stroke();
    const q = 1 - seg(t, T.mal - .4, T.mal - .1); if (q > 0) { c.globalAlpha = q; fitTxt('?', 0, 30, 240, 720, { serif: true, w: 800, col: K.wine }); }   // "E il nome?": a question mark until the word comes
    c.globalAlpha = Math.min(1, Math.max(0, k1)); fitTxt('«' + TX.malbec + '»', 0, -60, 150, 720, { serif: true, w: 800, col: K.wine }); c.globalAlpha = 1;
    const bk = pop(t, T.bocca - .1, .4); if (bk > 0) { c.globalAlpha = Math.min(1, bk); fitTxt('= ' + TX.badmouth, 0, 80, 70, 720, { w: 800, col: K.ink }); c.globalAlpha = 1; }
    c.restore(); }
  const sk = pop(t, T.legg - .05, .35); if (sk > 0) { c.save(); c.translate(170, 150); c.rotate(-.14); const z = lerp(2.2, 1, Math.min(1, seg(t, T.legg - .05, T.legg + .2))); c.scale(z, z); c.globalAlpha = Math.min(1, sk);
    c.font = '800 84px "DM Sans"'; const w = c.measureText(TX.legend).width + 80; c.strokeStyle = '#b3261e'; c.lineWidth = 12; rr(-w / 2, -66, w, 132, 22); c.stroke(); txt(TX.legend, 0, 4, 84, { w: 800, col: '#b3261e' }); c.restore(); }
  c.restore();
  const fk = pop(t, T.aspro - .2, .45) * (1 - sh); if (fk > 0) { c.save(); c.translate(540, 1110); c.scale(fk, fk); disc(0, 0, 120);   // a sour face: the "harsh taste" of the story
    c.strokeStyle = K.ink; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(-46, -26); c.lineTo(-18, -14); c.moveTo(46, -26); c.lineTo(18, -14); c.stroke();
    c.beginPath(); c.moveTo(-40, 42); c.quadraticCurveTo(-20, 22, 0, 40); c.quadraticCurveTo(20, 58, 40, 36); c.stroke(); c.restore(); tag(TX.sour, 540, 1290, fk, false, 44); }
  if (sh > 0) { const ck = pop(t, T.malbeck - .25, .5); tag(TX.theory, 540, 790, pop(t, T.teoria, .4), false, 42);
    if (ck > 0) { c.save(); c.translate(540, 1040); c.scale(Math.min(ck, 1.04), Math.min(ck, 1.04)); c.shadowColor = 'rgba(80,40,10,.3)'; c.shadowBlur = 34; c.shadowOffsetY = 12; rr(-400, -190, 800, 380, 30); c.fillStyle = '#fbf1dc'; c.fill(); c.shadowColor = 'transparent';
      c.strokeStyle = K.gold; c.lineWidth = 5; rr(-380, -170, 760, 340, 20); c.stroke(); c.lineWidth = 2; rr(-366, -156, 732, 312, 14); c.stroke();
      fitTxt('Malbeck', 0, -40, 130, 640, { serif: true, w: 800, col: K.ink }); fitTxt(TX.grower, 0, 70, 54, 640, { w: 700, col: K.bronze }); c.restore();
      tag(TX.bordeaux, 540, 1270, pop(t, T.bdx2 - .1, .4), true, 42); img(IMG.gBeret, 880, 1385, 260, pop(t, T.malbeck, .5), Math.sin(t * 2) * .03); } } }
function slotM(x, y, r, k) {   // an empty place in the family tree, dashed, with a question mark, until the voice names the grape
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k) * .85; c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = 'rgba(255,250,238,.55)'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill();
  c.setLineDash([16, 12]); c.lineDashOffset = -NOW * 20; c.strokeStyle = K.gold; c.lineWidth = 5; c.stroke(); c.setLineDash([]); fitTxt('?', 0, r * .12, r * .9, r * 1.4, { serif: true, w: 800, col: K.gold }); c.restore(); }
function shDna(t) { bgPaper(t, .2); const a = S.dna, PR = [270, 650], MA = [810, 650], MB = [420, 1090], ME = [830, 1090];
  helix(540, 330, 1.1, t); tag(TX.dna, 540, 455, pop(t, a + .1, .4), true, 44);
  const link = (p, q, k, col = K.gold) => { if (k <= 0) return; c.save(); c.strokeStyle = col; c.lineWidth = 12; c.lineCap = 'round'; const m = [(p[0] + q[0]) / 2, p[1] + 250];
    const e = partial([[p[0], p[1] + 175], m, [q[0], q[1] - 175]], k); smooth(e, false); c.stroke(); c.restore(); };
  link(PR, MB, seg(t, T.magd + .2, T.magd + .9)); link(MA, MB, seg(t, T.magd + .3, T.magd + 1.0)); link(MA, ME, seg(t, T.merlot - .2, T.merlot + .5));
  const kp = pop(t, T.prun - .15, .45), km = pop(t, T.magd - .15, .45), kb = pop(t, T.magd + .8, .45), ke = pop(t, T.merlot, .45);
  const sq = pop(t, a + .25, .45); [[PR, kp, 1.25], [MA, km, 1.25], [MB, kb, 1.4], [ME, ke, 1.25]].forEach(([p, k, z]) => slotM(p[0], p[1], 100 * z, sq * (1 - Math.min(1, Math.max(0, k) * 1.6))));
  bunch(PR[0], PR[1], 1.25 * Math.min(1, kp), true); bunch(MA[0], MA[1], 1.25 * Math.min(1, km), true); bunch(MB[0], MB[1], 1.4 * Math.min(1, kb), true, -.05); bunch(ME[0], ME[1], 1.25 * Math.min(1, ke), true, .05);
  const label = (s, x, y, k, size) => { if (k <= 0) return; c.save(); const z = Math.min(k, 1.05); c.translate(x, y); c.scale(z, z); c.font = `800 ${size}px "DM Sans"`;
    let lines = [s]; if (c.measureText(s).width > 470 && s.includes(' ')) { const ws = s.split(' '); let best = 1, bd = 1e9;   // a long name goes on two lines
      for (let i = 1; i < ws.length; i++) { const d = Math.abs(c.measureText(ws.slice(0, i).join(' ')).width - c.measureText(ws.slice(i).join(' ')).width); if (d < bd) { bd = d; best = i; } }
      lines = [ws.slice(0, best).join(' '), ws.slice(best).join(' ')]; }
    const w = Math.min(500, Math.max(...lines.map((q) => c.measureText(q).width)) + 48), h = size * (lines.length > 1 ? 2.7 : 1.7);
    c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 14; c.shadowOffsetY = 5; rr(-w / 2, -h / 2, w, h, size * .85); c.fillStyle = K.foam; c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = K.gold; c.lineWidth = 4; c.stroke();
    lines.forEach((q, i) => fitTxt(q, 0, 2 + (i - (lines.length - 1) / 2) * size * 1.08, size, w - 30, { w: 800, col: K.bronze })); c.restore(); };
  label(TX.p1, PR[0], PR[1] + 170, kp, 44); label(TX.p2, MA[0] - 20, PR[1] + 170, km, 44);
  tag(TX.kid, MB[0], MB[1] + 175, kb, true, 54); tag(TX.sib, ME[0], ME[1] + 165, ke, true, 50, K.violet);
  const hk = seg(t, T.half - .1, T.half + .5); if (hk > 0) { c.save(); c.strokeStyle = K.wineL; c.lineWidth = 9; c.lineCap = 'round'; c.setLineDash([2, 20]);
    const q = partial([[MB[0], 1330], [(MB[0] + ME[0]) / 2, 1405], [ME[0], 1325]], hk); smooth(q, false); c.stroke(); c.restore(); tag(TX.half, (MB[0] + ME[0]) / 2, 1430, pop(t, T.half + .2, .45), true, 50, K.wineL); } }
function shTrip(t) { const a = S.trip, e = CE.trip, Wm = MP.w, A = MP.ar;
  const zf = io(seg(t, T.mza - .3, T.mza + .9));   // the Atlantic, then down to Mendoza
  const cxw = lerp(470, Wm.pt.mendoza[0] + 40, zf), cyw = lerp(560, Wm.pt.mendoza[1] - 30, zf), sw = lerp(1.02, 3.6, zf);
  const swap = seg(t, T.mza + .55, T.mza + 1.0);
  sea(true);
  if (swap < 1) { c.save(); c.globalAlpha = 1 - swap; cam(cxw, cyw, sw);
    c.fillStyle = K.land2; c.fill(Wm.landP); c.strokeStyle = K.border; c.lineWidth = 1.4 / sw; c.stroke(Wm.landP);
    c.fillStyle = 'rgba(43,74,155,.35)'; c.fill(Wm.P.FRA); c.fillStyle = 'rgba(116,172,223,.55)'; c.fill(Wm.P.ARG); c.strokeStyle = '#5a7fa8'; c.lineWidth = 2 / sw; c.stroke(Wm.P.ARG);
    c.fillStyle = 'rgba(122,24,56,.6)'; c.globalAlpha = (1 - swap) * pop(t, T.mza - .1, .4) * .9; c.fill(Wm.P.MZA); c.globalAlpha = 1 - swap;
    const p0 = Wm.pt.cahors, p1 = Wm.pt.mendoza, ctrl = [p0[0] - 520, p0[1] + 180], arc = []; for (let i = 0; i <= 60; i++) { const u = i / 60; arc.push([(1 - u) * (1 - u) * p0[0] + 2 * u * (1 - u) * ctrl[0] + u * u * p1[0], (1 - u) * (1 - u) * p0[1] + 2 * u * (1 - u) * ctrl[1] + u * u * p1[1]]); }
    const ak = seg(t, T.mid - .1, T.mza - .1); goldRoute(arc, ak, sw, 8);
    c.restore();
    const pt = (p) => atMap(p[0], p[1], sw, cxw, cyw); c.save(); c.globalAlpha = 1 - swap;
    pin(...pt(Wm.pt.cahors), pop(t, a + .1, .4) * (1 - zf)); if (ak > 0 && ak < 1) { const b = along(arc, ak), [x, y] = pt([b.x, b.y]); boat(x, y - 8, 1.05, b.an, true); }
    pin(...pt(Wm.pt.mendoza), pop(t, T.mza - .15, .4)); c.restore(); }
  if (swap > 0) { const s2 = lerp(1.25, 1.6, seg(t, T.mza + .5, e)), cx2 = A.pt.mendoza[0] - 30, cy2 = A.pt.mendoza[1] + 60;
    c.save(); c.globalAlpha = swap; cam(cx2, cy2, s2); c.fillStyle = K.land2; c.fill(A.P.CHL); c.strokeStyle = K.border; c.lineWidth = 1.6 / s2; c.stroke(A.P.CHL);
    c.fillStyle = K.land; c.fill(A.P.ARG); c.strokeStyle = '#8a6a3a'; c.lineWidth = 2.4 / s2; c.stroke(A.P.ARG); c.fillStyle = 'rgba(122,24,56,.5)'; c.fill(A.P.MZA); c.strokeStyle = K.wine; c.lineWidth = 3 / s2; c.stroke(A.P.MZA);
    A.ridge.forEach((r) => { for (let i = 2; i < r.length - 2; i += 3) { const [x, y] = r[i]; if (y < 250 || y > 820) continue; c.save(); c.translate(x, y); const h = 26 + rnd(i) * 22; c.fillStyle = '#7d6a5a'; c.beginPath(); c.moveTo(-h * .7, 0); c.lineTo(0, -h); c.lineTo(h * .7, 0); c.closePath(); c.fill();
      c.fillStyle = '#fbfaf6'; c.beginPath(); c.moveTo(-h * .22, -h * .68); c.lineTo(0, -h); c.lineTo(h * .22, -h * .68); c.closePath(); c.fill(); c.restore(); } });
    c.restore(); const [mx, my] = atMap(A.pt.mendoza[0], A.pt.mendoza[1], s2, cx2, cy2); c.save(); c.globalAlpha = swap; pin(mx, my, 1); c.restore();
    tag(TX.mendoza, mx + 30, my - 120, pop(t, T.mza + .7, .4), true, 50); tag(TX.andes, mx - 250, my - 300, pop(t, T.mza + 1.0, .4), false, 44); tag(TX.argentina, mx + 160, my + 230, pop(t, T.arg, .4), false, 44); }
  vignette();
  tag(TX.mid1800, 540, 330, pop(t, T.mid - .1, .4) * (1 - seg(t, T.mza + .3, T.mza + .6)), true, 46);
  const nk = pop(t, T.pouget - .2, .45) * (1 - seg(t, T.mza + .2, T.mza + .5)); if (nk > 0) { c.save(); c.translate(540, 1300); c.scale(Math.min(nk, 1.04), Math.min(nk, 1.04)); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 20; c.shadowOffsetY = 8;
    rr(-380, -86, 760, 172, 30); c.fillStyle = K.foam; c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = K.gold; c.lineWidth = 4; c.stroke(); flagFR(-300, 0, 70, 1);
    fitTxt(TX.pouget, 40, -20, 54, 600, { serif: true, w: 800, col: K.ink }); fitTxt(TX.agronomist, 40, 42, 36, 600, { w: 700, col: K.bronze }); c.restore(); } }
function shFrost(t) { c.save(); c.fillStyle = 'rgba(150,190,230,.16)'; c.fillRect(0, 0, W, H); c.restore(); topShade(.55); bottomShade(.5);   // footage: frost on the vines
  const a = S.frost, k = pop(t, T.y1956 - .15, .5); for (let i = 0; i < 16; i++) { const x = rnd(i * 3) * W, y = ((t * (40 + rnd(i) * 40) + rnd(i * 5) * H) % H); snowflake(x, y, 10 + rnd(i * 7) * 16, .55); }
  if (k > 0) { c.save(); c.translate(540, 560); const z = .9 + .1 * Math.min(k, 1); c.scale(z, z); c.globalAlpha = Math.min(1, k); c.shadowColor = 'rgba(10,30,60,.8)'; c.shadowBlur = 40;
    fitTxt(TX.frostYear, 0, 0, 220, 900, { serif: true, w: 800, col: '#eaf6ff' }); c.restore(); snowflake(540, 330, 56, Math.min(1, k)); }
  tag(TX.frost, 540, 760, pop(t, a + .2, .4), false, 46, '#eef7fd'); tag(TX.cahors, 540, 870, pop(t, T.vigne - .2, .4), true, 42); }
function vineRows(x, y, w, h, col, t, dense = 1) { c.save(); rr(x, y, w, h, 18); c.clip(); c.fillStyle = col; c.fillRect(x, y, w, h);
  c.strokeStyle = 'rgba(255,255,255,.28)'; c.lineWidth = 4; for (let yy = y + 18; yy < y + h; yy += 26 / dense) { c.beginPath(); c.moveTo(x, yy); c.lineTo(x + w, yy + 10); c.stroke(); }
  c.fillStyle = 'rgba(40,90,40,.35)'; for (let yy = y + 18; yy < y + h; yy += 26 / dense) for (let xx = x + 12; xx < x + w; xx += 22) { c.beginPath(); c.arc(xx, yy + (xx - x) / w * 10 - 3, 5, 0, 7); c.fill(); } c.restore(); }
function shHa(t) { bgPaper(t, .2); const a = S.ha, big = 640, small = Math.round(big * Math.sqrt(4200 / 47064));
  const bk = io(seg(t, a + .05, Math.min(a + 1.1, T.ha))), nk = seg(t, T.ha - .35, T.ha), sk = io(seg(t, T.dieci - .5, T.dieci + .2));
  const bx = 540 - big / 2, by = 470;
  if (bk > 0) { const s = big * bk; c.save(); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 30; c.shadowOffsetY = 10; rr(bx, by + big - s, s, s, 18); c.fillStyle = K.ar1; c.fill(); c.restore();
    vineRows(bx, by + big - s, s, s, '#6fa7d8', t); c.save(); c.strokeStyle = '#fff'; c.lineWidth = 6; rr(bx, by + big - s, s, s, 18); c.stroke(); c.restore();
    flagAR(bx + 70, by + big - s + 50, 80, Math.min(1, bk * 1.2)); if (bk > .7 && nk > 0) { c.save(); c.globalAlpha = seg(bk, .7, 1) * nk; c.shadowColor = 'rgba(0,40,80,.6)'; c.shadowBlur = 18;
      fitTxt(TX.haAr, bx + big / 2, by + big / 2 - 30, 112, big - 60, { serif: true, w: 800, col: '#fff' }); fitTxt(TX.haArL, bx + big / 2, by + big / 2 + 60, 44, big - 60, { w: 800, col: '#fff' }); c.restore(); } }
  if (sk > 0) { const s = small * sk, x = bx + big - small - 26, y = by + big + 40; c.save(); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 20; c.shadowOffsetY = 8; rr(x, y, s, s, 12); c.fillStyle = K.wine; c.fill(); c.restore();
    vineRows(x, y, s, s, K.wineL, t, 1.4); flagFR(x - 70, y + 40, 70, sk);
    if (sk > .8) { c.save(); c.globalAlpha = seg(sk, .8, 1); fitTxt(TX.haFr, x - 230, y + 110, 56, 420, { serif: true, w: 800, col: K.wine }); fitTxt(TX.haFrL, x - 230, y + 168, 36, 420, { w: 700, col: K.bronze }); c.restore(); } }
  tag(TX.times, 540, 360, pop(t, T.dieci, .45), true, 54); }
function shCompare(t) { bgPaper(t, .15); const a = S.diff;
  title2(TX.same, TX.two, 330, pop(t, a + .05, .45), false, 84);
  // while Cahors is described the Mendoza side steps back, and the other way round
  const fon = seg(t, S.fr - .1, S.fr + .3), aon = seg(t, S.ar - .1, S.ar + .3), dimL = 1 - .45 * aon, dimR = 1 - .45 * fon * (1 - aon);
  [[300, true], [780, false]].forEach(([x, isF]) => { const k = pop(t, a + (isF ? .3 : .5), .45); if (k <= 0) return; const dim = isF ? dimL : dimR, z = Math.min(k, 1.03) * lerp(1, 1.06, isF ? fon * (1 - aon) : aon);
    c.save(); c.globalAlpha = Math.min(1, k) * dim; c.translate(x, 720); c.scale(z, z);
    if (isF) { cloud(10, -215, .75, t); glass(0, 0, .7, '#4a0b22', '#22040f', .9, t); flagFR(-118, -130, 58, 1); }
    else { mountains(-10, -160, .62); sun(120, -250, 34, t); glass(0, 0, .7, '#7a2a86', '#3e0d4a', .9, t); flagAR(-118, -130, 58, 1); }
    c.restore(); c.save(); c.globalAlpha = dim; tag(isF ? TX.cahors : TX.mendoza, x, 955, Math.min(1, k), true, 46, isF ? K.wine : '#3d6e9e'); c.restore(); });
  const list = (x, items, dim) => items.forEach(([s, at], i) => { const k = pop(t, at, .38); if (k <= 0 || !s) return; c.save(); c.globalAlpha = Math.min(1, k) * dim; c.translate(x, 1035 + i * 61); const z = Math.min(k, 1.05); c.scale(z, z);
    c.font = '700 38px "DM Sans"'; const w = Math.min(480, c.measureText(s).width + 52); rr(-w / 2, -27, w, 54, 27); c.fillStyle = i < 3 ? 'rgba(255,250,240,.96)' : (x < 540 ? '#f3dde4' : '#ece0f4'); c.fill(); c.strokeStyle = i < 3 ? K.goldL : (x < 540 ? K.wineL : K.violetL); c.lineWidth = 3; c.stroke();
    fitTxt(s, 0, 2, 38, w - 30, { w: 700, col: K.ink }); c.restore(); });
  list(300, [[TX.frA, T.frA], [TX.frB, T.frB], [TX.frC, T.frC], [TX.frD, T.frD], [TX.frE, T.frE], [TX.frF, T.frF], [TX.frG, T.frG]], dimL);
  list(780, [[TX.arA, T.arA], [TX.arB, T.arB], [TX.arC + ' · ' + TX.arD, T.arC], [TX.arE, T.arE], [TX.arF, T.arF], [TX.arG, T.arG]], dimR); }
function shPay(t) { topShade(.55); bottomShade(.55);   // footage: the Andes at sunset
  const k1 = pop(t, T.nascita - .3, .45), k2 = pop(t, T.adoz - .3, .45);
  if (k1 > 0) { c.save(); c.globalAlpha = Math.min(1, k1); c.translate(540, 480); c.shadowColor = 'rgba(10,4,6,.85)'; c.shadowBlur = 30; fitTxt(TX.end1, 0, 0, 92, 900, { serif: true, w: 800, col: K.foam }); c.restore(); flagFR(540, 360, 90, k1); }
  if (k2 > 0) { c.save(); c.globalAlpha = Math.min(1, k2); c.translate(540, 620); c.shadowColor = 'rgba(10,4,6,.85)'; c.shadowBlur = 30; fitTxt(TX.end2, 0, 0, 92, 900, { serif: true, w: 800, col: '#f3d488' }); c.restore(); flagAR(540, 750, 90, k2); } }
function shAsk(t) { const a = S.ask, cm = LN('ask', 1); bgPaper(t, .4);
  const k = pop(t, a + .05, .4); c.save(); c.translate(540, 470); c.scale(k, k); fitTxt(TX.ask1, 0, -90, 170, 960, { serif: true, w: 800, col: K.ink }); fitTxt(TX.ask2, 0, 90, 170, 960, { serif: true, w: 800, col: K.wine }); c.restore();
  img(IMG.gRed, 540, 1100, 430, pop(t, a + .35, .45), Math.sin(t * 2.5) * .03);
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

/* shots: [start, draw, dark look (captions, brand), opaque (1) or footage showing through (0)] */
const SH = [[0, shHook, 1, 0], [T.born - .05, shBorn, 1, 0], [S.origin - .05, shOrigin, 0, 1], [S.black - .05, shBlack, 1, 0], [S.route - .05, shRoute, 0, 1], [S.name - .05, shName, 0, 1],
  [S.dna - .05, shDna, 0, 1], [S.trip - .05, shTrip, 0, 1], [S.frost - .05, shFrost, 1, 0], [S.ha - .05, shHa, 0, 1], [S.diff - .05, shCompare, 0, 1],
  [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
const XF = .24, OFF = document.createElement('canvas'), OFF2 = document.createElement('canvas'); OFF.width = OFF2.width = W; OFF.height = OFF2.height = H;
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
  if (t < S.ask) brandX(dark, 1);
  capsLight(t, dark);
  const fin = seg(t, 0, .35); if (fin < 1) { c.fillStyle = `rgba(20,8,10,${1 - fin})`; c.fillRect(0, 0, W, H); }
};
