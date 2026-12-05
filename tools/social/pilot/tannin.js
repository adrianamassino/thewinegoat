/* Reel "why does red wine dry your mouth?" (Dec 2026) — uses kit.js. Tannins: from skins, seeds, stems and oak; they bind the
   proteins of saliva, which stops lubricating (rough, astringent: strong tea, an unripe persimmon); red wine ferments with its
   skins, white almost always without; high-tannin and gentle grapes; they soften with time; protein and fat soften them;
   balance of tannin, acidity and fruit. Facts: WSET Level 2–3 (tannin, winemaking, food and wine).
   Footage: a red wine pour (hook), dark grapes on the vine (the grapes); the rest is drawn. */
'use strict';
kitScenes(['hook', 'what', 'how', 'feel', 'redwhite', 'grapes', 'age', 'food', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];   // the hook's titles already say it
kitLoad([['gAsk', 'img/goats/goat-with-red-wine-cheese-and-figs.webp']]);
const T = {
  h2: LNt('hook', 1),
  sk: wordT(LI('what'), 'bucce', .15), se: wordT(LI('what'), 'semi', .25), st: wordT(LI('what'), 'raspi', .35), oak: wordT(LI('what'), 'legno', .8),
  bind: wordT(LI('how'), 'legano', .2), prot: wordT(LI('how'), 'proteine', .45), lub: wordT(LI('how'), 'lubrificare', .9),
  rough: wordT(LI('feel'), 'ruvida', .3), tea: wordT(LI('feel'), 'tè', .7), kaki: wordT(LI('feel'), 'cachi', .9),
  red: LNt('redwhite'), white: LNt('redwhite', 1), noskin: wordT(LI('redwhite', 1), 'senza', .5),
  g1: wordT(LI('grapes'), 'nebbiolo', .55), g2: wordT(LI('grapes'), 'cabernet', .7), g3: wordT(LI('grapes'), 'tannat', .95),
  g4: wordT(LI('grapes', 1), 'pinot', .6), g5: wordT(LI('grapes', 1), 'gamay', .95),
  soft: wordT(LI('age'), 'ammorbidiscono', .35), young: wordT(LI('age'), 'giovane', .75),
  steak: wordT(LI('food'), 'bistecca', .12), fat: wordT(LI('food'), 'grassi', .45), softer: wordT(LI('food'), 'morbido', .95),
  b1: wordT(LI('pay'), 'tannini', .55), b2: wordT(LI('pay'), 'acidità', .75), b3: wordT(LI('pay'), 'frutto', .95),
};
const RED = ['#7a1430', '#3a0614'];
/* ---------- pictures ---------- */
function berryCut(x, y, r, ks) {   // a red grape cut in half: skin, pulp, seeds, stem; ks: how much each part glows [skin, seeds, stem]
  c.save(); c.translate(x, y);
  const stem = () => { c.beginPath(); c.moveTo(0, -r); c.quadraticCurveTo(r * .1, -r * 1.35, r * .5, -r * 1.5); c.lineTo(r * .9, -r * 1.65); };
  if (ks[2] > 0) { c.save(); c.globalAlpha = ks[2] * .8; c.strokeStyle = K.goldL; c.lineWidth = 46 * r / 200; c.lineCap = 'round'; stem(); c.stroke(); c.restore(); }
  c.strokeStyle = '#6b4a22'; c.lineWidth = 18 * r / 200; c.lineCap = 'round'; stem(); c.stroke();
  if (ks[0] > 0) { c.save(); c.globalAlpha = ks[0] * .8; c.fillStyle = K.goldL; c.beginPath(); c.arc(0, 0, r + 22, 0, 7); c.fill(); c.restore(); }
  c.fillStyle = '#3c0f2a'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill();   // skin
  const pg = c.createRadialGradient(-r * .2, -r * .2, 4, 0, 0, r); pg.addColorStop(0, '#d8e8a6'); pg.addColorStop(1, '#9cba62'); c.fillStyle = pg; c.beginPath(); c.arc(0, 0, r * .84, 0, 7); c.fill();   // pulp
  c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(-r * .38, -r * .42, r * .16, r * .08, -.7, 0, 7); c.fill();
  for (const [sx, sy, rot] of [[-r * .24, r * .16, .5], [r * .24, r * .14, -.5], [0, -r * .2, 0]]) { c.save(); c.translate(sx, sy); c.rotate(rot);
    if (ks[1] > 0) { c.save(); c.globalAlpha = ks[1] * .85; c.fillStyle = K.goldL; c.beginPath(); c.ellipse(0, 0, r * .16, r * .23, 0, 0, 7); c.fill(); c.restore(); }
    c.fillStyle = '#8a5a2a'; c.beginPath(); c.ellipse(0, 0, r * .1, r * .16, 0, 0, 7); c.fill(); c.restore(); }
  c.restore(); }
function barrelSmall(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); const g = c.createLinearGradient(-90, 0, 90, 0); g.addColorStop(0, '#6b3f1c'); g.addColorStop(.5, '#a8692f'); g.addColorStop(1, '#6b3f1c'); c.fillStyle = g;
  c.beginPath(); c.moveTo(-70, -100); c.quadraticCurveTo(-100, 0, -70, 100); c.lineTo(70, 100); c.quadraticCurveTo(100, 0, 70, -100); c.closePath(); c.fill();
  c.strokeStyle = '#3a2410'; c.lineWidth = 9; [-60, 60].forEach((yy) => { c.beginPath(); c.moveTo(-86, yy); c.quadraticCurveTo(0, yy + 8, 86, yy); c.stroke(); });
  c.strokeStyle = 'rgba(58,36,16,.45)'; c.lineWidth = 3; [-36, 0, 36].forEach((xx) => { c.beginPath(); c.moveTo(xx, -100); c.quadraticCurveTo(xx * 1.25, 0, xx, 100); c.stroke(); }); c.restore(); }
function protein(x, y, r) { c.save(); c.fillStyle = '#7fb7e0'; for (let i = 0; i < 7; i++) { const an = i / 7 * 7; c.beginPath(); c.arc(x + Math.cos(an) * r * .5, y + Math.sin(an) * r * .5, r * .5, 0, 7); c.fill(); }
  c.fillStyle = 'rgba(255,255,255,.45)'; c.beginPath(); c.arc(x - r * .3, y - r * .3, r * .2, 0, 7); c.fill(); c.restore(); }
function tanninChain(x, y, s, rot) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.strokeStyle = '#6b3d1a'; c.fillStyle = '#b07636'; c.lineWidth = 6; c.lineJoin = 'round';
  for (let i = 0; i < 4; i++) { c.beginPath(); for (let j = 0; j < 6; j++) { const an = j / 6 * Math.PI * 2; c.lineTo(i * 38 + Math.cos(an) * 16, (i % 2 ? 10 : -10) + Math.sin(an) * 16); } c.closePath(); c.fill(); c.stroke(); } c.restore(); }
function teaCup(x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s);
  c.strokeStyle = 'rgba(160,140,120,.55)'; c.lineWidth = 5; c.lineCap = 'round'; for (let i = 0; i < 3; i++) { const ox = -30 + i * 30, ph = t * 2 + i; c.beginPath(); c.moveTo(ox, -60); c.bezierCurveTo(ox + 14 * Math.sin(ph), -85, ox - 14 * Math.sin(ph), -105, ox + 6 * Math.sin(ph), -130); c.stroke(); }
  c.fillStyle = '#efe6d6'; c.strokeStyle = '#a08060'; c.lineWidth = 5; c.beginPath(); c.ellipse(0, 64, 104, 16, 0, 0, 7); c.fill(); c.stroke();
  c.fillStyle = '#f7f2ea'; c.beginPath(); c.moveTo(-74, -42); c.lineTo(74, -42); c.quadraticCurveTo(70, 52, 0, 58); c.quadraticCurveTo(-70, 52, -74, -42); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.arc(84, 2, 22, -1.2, 1.2); c.stroke(); c.fillStyle = '#4a1f08'; c.beginPath(); c.ellipse(0, -42, 70, 12, 0, 0, 7); c.fill(); c.restore(); }
function kaki(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); const g = c.createRadialGradient(-18, -10, 6, 0, 6, 72); g.addColorStop(0, '#f3c463'); g.addColorStop(.6, '#e48a2a'); g.addColorStop(1, '#c4661a'); c.fillStyle = g; c.beginPath(); c.ellipse(0, 6, 72, 62, 0, 0, 7); c.fill();
  c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(-30, -16, 12, 7, -.6, 0, 7); c.fill();
  c.fillStyle = '#5f7f2e'; for (let i = 0; i < 4; i++) { c.save(); c.translate(0, -52); c.rotate(i * Math.PI / 2 + .4); c.beginPath(); c.ellipse(0, -14, 12, 22, 0, 0, 7); c.fill(); c.restore(); }
  c.fillStyle = '#4a3a1a'; c.fillRect(-4, -70, 8, 16); c.restore(); }
function tank(x, y, s, col, skins, t) { c.save(); c.translate(x, y); c.scale(s, s); c.save(); rr(-170, -260, 340, 520, 40); c.clip();
  const g = c.createLinearGradient(-170, 0, 170, 0); g.addColorStop(0, '#cfd5da'); g.addColorStop(.5, '#f3f5f6'); g.addColorStop(1, '#bfc6cc'); c.fillStyle = g; c.fillRect(-170, -260, 340, 520);
  const w = c.createLinearGradient(0, -150, 0, 260); w.addColorStop(0, col[0]); w.addColorStop(1, col[1]); c.fillStyle = w; c.beginPath(); c.moveTo(-170, -150);
  for (let xx = -170; xx <= 170; xx += 20) c.lineTo(xx, -150 + Math.sin(t * 2 + xx * .03) * 5); c.lineTo(170, 260); c.lineTo(-170, 260); c.closePath(); c.fill();
  if (skins) { for (let i = 0; i < 28; i++) { const sx = -152 + (i % 14) * 23.5, sy = -146 + Math.floor(i / 14) * 20 + Math.sin(t * 2 + i) * 3; c.fillStyle = i % 3 ? '#2a0718' : '#4a0c28'; c.beginPath(); c.ellipse(sx, sy, 15, 9, i, 0, 7); c.fill(); }
    for (let i = 0; i < 12; i++) { const yy = 230 - ((t * 60 + i * 37) % 360), xx = -120 + rnd(i) * 240; c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.arc(xx, yy, 5, 0, 7); c.fill(); } }   // fermentation bubbles
  c.restore(); c.strokeStyle = '#7d868e'; c.lineWidth = 8; rr(-170, -260, 340, 520, 40); c.stroke();
  c.fillStyle = '#9aa3ab'; rr(-40, -282, 80, 26, 8); c.fill(); c.restore(); }
function bars(x, y, n, k) { c.save(); c.globalAlpha = Math.min(1, k); for (let i = 0; i < 5; i++) { c.fillStyle = i < n ? K.goldL : 'rgba(255,255,255,.16)'; rr(x + i * 50, y - 20, 38, 40, 10); c.fill(); } c.restore(); }
function steak(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = '#f4eee2'; c.beginPath(); c.ellipse(10, 40, 230, 120, 0, 0, 7); c.fill(); c.strokeStyle = '#d9cdb4'; c.lineWidth = 6; c.stroke();   // the plate
  c.fillStyle = '#6b2f1c'; c.beginPath(); c.moveTo(-150, -30); c.bezierCurveTo(-140, -110, 60, -120, 140, -60); c.bezierCurveTo(190, 0, 120, 90, 0, 90); c.bezierCurveTo(-120, 90, -170, 40, -150, -30); c.fill();
  c.strokeStyle = '#f0d8b0'; c.lineWidth = 12; c.beginPath(); c.moveTo(-110, -40); c.bezierCurveTo(-60, -70, 40, -70, 100, -40); c.stroke();
  c.strokeStyle = 'rgba(30,10,5,.5)'; c.lineWidth = 10; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-90 + i * 55, -10); c.lineTo(-50 + i * 55, 50); c.stroke(); }
  c.fillStyle = '#5f8a3a'; c.beginPath(); c.ellipse(150, 50, 26, 12, -.5, 0, 7); c.fill(); c.restore(); }
function lemon(x, y, r) { c.save(); c.translate(x, y); c.fillStyle = '#f2cf3a'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.fillStyle = '#fcefa4'; c.beginPath(); c.arc(0, 0, r * .84, 0, 7); c.fill();
  c.strokeStyle = '#f2cf3a'; c.lineWidth = r * .09; for (let i = 0; i < 8; i++) { const an = i / 8 * Math.PI * 2; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(an) * r * .84, Math.sin(an) * r * .84); c.stroke(); } c.restore(); }
function cherries(x, y, r) { c.save(); c.translate(x, y); c.strokeStyle = '#5f7f2e'; c.lineWidth = r * .1; c.lineCap = 'round';
  c.beginPath(); c.moveTo(-r * .5, r * .1); c.quadraticCurveTo(-r * .3, -r * .8, r * .15, -r); c.moveTo(r * .5, r * .15); c.quadraticCurveTo(r * .4, -r * .55, r * .15, -r); c.stroke();
  [[-r * .5, r * .38], [r * .5, r * .43]].forEach(([a, b]) => { const g = c.createRadialGradient(a - r * .15, b - r * .15, 2, a, b, r * .46); g.addColorStop(0, '#e2464f'); g.addColorStop(1, '#8e0f1f'); c.fillStyle = g; c.beginPath(); c.arc(a, b, r * .44, 0, 7); c.fill(); }); c.restore(); }

/* ---------- shots ---------- */
function shHook(t) {   // footage: red wine poured into a glass, on white
  const vg = c.createLinearGradient(0, 0, 0, 600); vg.addColorStop(0, 'rgba(255,255,255,.8)'); vg.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = vg; c.fillRect(0, 0, W, 600);
  const k1 = pop(t, .3, .5), k2 = pop(t, T.h2, .45);
  if (k1 > 0) { c.save(); c.globalAlpha = Math.min(1, k1 * 1.5); c.translate(540, 340); const z = .94 + .06 * Math.min(k1, 1); c.scale(z, z); c.shadowColor = 'rgba(255,255,255,.95)'; c.shadowBlur = 26;
    fitTxt(TX.q1, 0, 0, 118, 940, { serif: true, w: 800, col: K.ink }); c.restore(); }
  if (k2 > 0) { c.save(); c.translate(540, 458); c.scale(Math.min(k2, 1.05), Math.min(k2, 1.05)); c.shadowColor = 'rgba(255,255,255,.95)'; c.shadowBlur = 26; fitTxt(TX.q2, 0, 0, 104, 940, { serif: true, w: 800, col: K.wine }); c.restore(); } }
function shWhat(t) { bgPaper(t, .1); const ks = [seg(t, T.sk - .2, T.sk + .3), seg(t, T.se - .2, T.se + .3), seg(t, T.st - .2, T.st + .3)];
  const bk = pop(t, T.oak - .2, .45), sh = io(seg(t, T.oak - .3, T.oak + .3));
  berryCut(lerp(540, 430, sh), 930, lerp(270, 240, sh), ks);
  tag(TX.skins, lerp(250, 190, sh), 620, pop(t, T.sk - .1, .4), true, 46); tag(TX.seeds, lerp(540, 430, sh), 1270, pop(t, T.se - .1, .4), true, 46); tag(TX.stems, lerp(860, 790, sh), 500, pop(t, T.st - .1, .4), true, 46);
  if (bk > 0) { c.save(); c.translate(850, 1060); c.scale(Math.min(bk, 1.05) * .8, Math.min(bk, 1.05) * .8); barrelSmall(0, 0, 1); c.restore(); tag(TX.oak, 760, 1370, bk, false, 40); } }
function shHow(t) { bgPaper(t, .05); const a = S.how, bnd = seg(t, T.bind - .2, T.lub + .2), dry = seg(t, T.prot, T.lub + .4);
  const sg = c.createRadialGradient(540, 890, 50, 540, 890, 470); sg.addColorStop(0, `rgba(150,205,240,${.6 - .45 * dry})`); sg.addColorStop(1, 'rgba(150,205,240,0)'); c.fillStyle = sg; c.beginPath(); c.arc(540, 890, 470, 0, 7); c.fill();
  for (let i = 0; i < 9; i++) { const bx = 262 + (i % 3) * 255, by = 660 + Math.floor(i / 3) * 230, jx = Math.sin(t * 2 + i) * 10 * (1 - bnd), jy = Math.cos(t * 1.7 + i) * 10 * (1 - bnd);
    const g = io(seg(t, T.bind - .2 + i * .06, T.bind + .5 + i * .06)), sink = g * (40 + 40 * rnd(i));
    protein(bx + jx, by + jy + sink, 50); tanninChain(lerp(bx + 190, bx + 42, g), by - 18 + sink, 1, (rnd(i) - .5) * .6); }
  tag(TX.saliva, 540, 440, pop(t, a + .1, .4), false, 46, '#e6f2fa'); tag(TX.proteins + ' + ' + TX.tannins, 540, 1350, pop(t, T.prot - .1, .4), true, 44); }
function tongue(x, y, s, dry, t) { c.save(); c.translate(x, y); c.scale(s, s);
  const shape = () => { c.beginPath(); c.moveTo(-170, -120); c.bezierCurveTo(-195, 60, -120, 205, 0, 212); c.bezierCurveTo(120, 205, 195, 60, 170, -120); c.quadraticCurveTo(0, -152, -170, -120); c.closePath(); };
  const g = c.createRadialGradient(0, -10, 20, 0, 20, 230); g.addColorStop(0, lerp(0, 1, dry) > .5 ? '#e8a2a4' : '#f5a3ae'); g.addColorStop(1, '#d66b7c'); c.fillStyle = g; shape(); c.fill();
  c.save(); shape(); c.clip();
  for (let i = 0; i < 90; i++) { const px = (rnd(i) - .5) * 330, py = -110 + rnd(i + 50) * 310, sh = cl(dry * 1.5 - rnd(i + 99) * .5); if (sh <= 0) continue;   // dry, rough papillae
    c.fillStyle = `rgba(140,70,60,${.5 * sh})`; c.beginPath(); c.arc(px, py, 4 + rnd(i + 7) * 5, 0, 7); c.fill(); }
  c.globalAlpha = 1 - dry; c.fillStyle = 'rgba(255,255,255,.6)'; c.beginPath(); c.ellipse(-70, -40, 34, 14, -.4, 0, 7); c.fill(); c.beginPath(); c.ellipse(80, 10, 26, 10, .3, 0, 7); c.fill(); c.globalAlpha = 1;   // the shine of saliva
  c.restore();
  c.strokeStyle = 'rgba(150,50,70,.5)'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -105); c.quadraticCurveTo(6, 40, 0, 160); c.stroke();
  c.restore(); }
function shFeel(t) { bgPaper(t, .1); const a = S.feel, dry = io(seg(t, T.rough - .4, T.rough + .8)), lift = io(seg(t, T.tea - .5, T.tea));
  tag(TX.rough, 540, 430, pop(t, T.rough - .1, .45), true, 52);
  const ok = pop(t, a + .05, .45); if (ok > 0) { c.save(); c.translate(540, lerp(860, 760, lift)); const z = Math.min(ok, 1.05) * lerp(1.15, .9, lift); c.scale(z, z); tongue(0, 0, 1, dry, t); c.restore(); }
  const tk = pop(t, T.tea - .15, .45); if (tk > 0) { c.save(); c.translate(300, 1200); c.scale(Math.min(tk, 1.05) * 1.25, Math.min(tk, 1.05) * 1.25); teaCup(0, 0, 1, t); c.restore(); tag(TX.tea, 300, 1395, tk, false, 40); }
  const kk = pop(t, T.kaki - .15, .45); if (kk > 0) { c.save(); c.translate(790, 1200); c.scale(Math.min(kk, 1.05) * 1.3, Math.min(kk, 1.05) * 1.3); kaki(0, 0, 1); c.restore(); tag(TX.kaki, 790, 1395, kk, false, 40); } }
function shRedWhite(t) { bgPaper(t, .1); const r = pop(t, T.red - .05, .45), w = pop(t, T.white - .1, .45), dim = 1 - .45 * seg(t, T.white - .2, T.white + .2);
  c.save(); c.globalAlpha = dim; if (r > 0) { c.save(); c.translate(290, 900); c.scale(Math.min(r, 1.04) * .95, Math.min(r, 1.04) * .95); tank(0, 0, 1, RED, true, t); c.restore(); } c.restore();
  c.save(); c.globalAlpha = dim; tag(TX.red, 290, 1215, r, true, 46); tag(TX.withSkins, 290, 1305, pop(t, T.red + .5, .4), false, 38); tag(TX.high, 290, 560, pop(t, T.red + 1.6, .4), true, 38); c.restore();
  if (w > 0) { c.save(); c.translate(790, 900); c.scale(Math.min(w, 1.04) * .95, Math.min(w, 1.04) * .95); tank(0, 0, 1, ['#f1e4a2', '#cdb55c'], false, t); c.restore();
    tag(TX.white, 790, 1215, w, false, 46, '#fff3c9'); tag(TX.noSkins, 790, 1305, pop(t, T.noskin, .4), false, 38); tag(TX.low, 790, 560, pop(t, T.noskin + .9, .4), false, 38); } }
function shGrapes(t) { topShade(.5); bottomShade(.6);   // footage: dark grapes on the vine
  const a = S.grapes, ck = seg(t, a + .05, a + .45); if (ck <= 0) return;
  c.save(); c.globalAlpha = io(ck); c.fillStyle = 'rgba(30,8,18,.8)'; rr(80, 470, 920, 830, 48); c.fill(); c.strokeStyle = 'rgba(233,201,121,.55)'; c.lineWidth = 3; c.stroke(); c.restore();
  tag(TX.high, 540, 560, pop(t, a + .2, .4), true, 40);
  [[TX.g1, T.g1, 5], [TX.g2, T.g2, 4], [TX.g3, T.g3, 5], [TX.g4, T.g4, 2], [TX.g5, T.g5, 1]].forEach(([n, at, lv], i) => { const k = pop(t, at - .15, .45); if (k <= 0) return;
    const y = i < 3 ? 670 + i * 110 : 1100 + (i - 3) * 110; c.save(); c.globalAlpha = Math.min(1, k); c.translate(lerp(60, 0, Math.min(k, 1)), 0); fitTxt(n, 150, y, 58, 470, { al: 'left', serif: true, w: 800, col: K.foam }); c.restore(); bars(690, y, lv, k); });
  tag(TX.low, 540, 990, pop(t, T.g4 - .45, .4), false, 40); }
function shAge(t) { bgPaper(t, .15); const a = S.age, p = io(seg(t, a + .2, T.soft + .5));
  hourglass(540, 560, .85, seg(t, a, T.young + 1.2)); tag(TX.time, 540, 400, pop(t, a + .1, .4), true, 44);
  const N = 44, pts = []; for (let i = 0; i <= N; i++) { const f = i / N, jag = 95 * Math.pow(1 - f, 1.5) * (i % 2 ? 1 : -1); pts.push([140 + f * 800, 900 + jag + Math.sin(f * Math.PI * 2.5) * 34 * f]); }   // harsh on the left, soft on the right
  const q = partial(pts, p); c.save(); c.strokeStyle = K.wine; c.lineWidth = 15; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); q.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke();
  c.strokeStyle = K.gold; c.lineWidth = 6; c.beginPath(); c.moveTo(140, 1075); c.lineTo(140 + 790 * p, 1075); c.stroke(); if (p > .97) { c.fillStyle = K.gold; c.beginPath(); c.moveTo(962, 1075); c.lineTo(930, 1057); c.lineTo(930, 1093); c.closePath(); c.fill(); } c.restore();
  tag(TX.young, 300, 1180, pop(t, T.young - .1, .4), false, 42, '#f7e1e6'); tag(TX.soft, 780, 1180, pop(t, T.soft, .4), true, 42); }
function shFood(t) { bgPaper(t, .15); const sk = pop(t, T.steak - .15, .45), u = io(seg(t, T.fat - .1, T.softer));
  if (sk > 0) { c.save(); c.translate(350, 1010); c.scale(Math.min(sk, 1.05) * 1.25, Math.min(sk, 1.05) * 1.25); steak(0, 0, 1); c.restore(); }
  glass(800, 820, .82, RED[0], RED[1], .8, t);
  const bk = Math.min(1, pop(t, T.fat - .3, .4)); if (bk > 0) { c.save(); c.globalAlpha = bk; fitTxt(TX.tannins, 800, 1112, 40, 360, { w: 800, col: K.bronze });
    rr(620, 1146, 360, 46, 23); c.fillStyle = 'rgba(255,255,255,.75)'; c.fill(); c.strokeStyle = K.gold; c.lineWidth = 3; c.stroke(); rr(620, 1146, 360 * lerp(.92, .38, u), 46, 23); c.fillStyle = K.wine; c.fill(); c.restore(); }
  tag(TX.steak, 350, 1260, pop(t, T.fat - .1, .4), false, 40); tag(TX.softer, 540, 430, pop(t, T.softer - .25, .45), true, 46); }
function shPay(t) { bgPaper(t, .25); const P = [[540, 680], [255, 1170], [825, 1170]], ats = [T.b1, T.b2, T.b3];
  const tk = pop(t, S.pay + .15, .45); if (tk > 0) { c.save(); c.translate(540, 400); c.scale(Math.min(tk, 1.05), Math.min(tk, 1.05)); c.shadowColor = 'rgba(255,250,235,.95)'; c.shadowBlur = 22; fitTxt(TX.balance, 0, 0, 112, 940, { serif: true, w: 800, col: K.wine }); c.restore(); }
  const ek = io(seg(t, T.b1 - .1, T.b3 + .5)); if (ek > 0) { const q = partial([...P, P[0]], ek); c.save(); c.strokeStyle = K.gold; c.lineWidth = 9; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); q.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); c.restore(); }
  const gk = pop(t, T.b3 + .35, .5); if (gk > 0) { c.save(); c.translate(540, 1010); c.scale(Math.min(gk, 1.05), Math.min(gk, 1.05)); glass(0, 0, .5, RED[0], RED[1], .75, t); c.restore(); sparkle(540, 980, seg(t, T.b3 + .5, T.b3 + 1.3), 12, 110); }
  P.forEach(([x, y], i) => { const k = pop(t, ats[i] - .12, .45); if (k <= 0) return; c.save(); c.translate(x, y); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); disc(0, 0, 112);
    if (i === 0) bunch(0, 22, .62, true); else if (i === 1) lemon(0, 0, 62); else cherries(0, 6, 70); c.restore();
    tag([TX.b1, TX.b2, TX.b3][i], x, y + (i ? 150 : -150), k, true, 42); }); }
SH = [[0, shHook, 0, 0], [S.what - .05, shWhat, 0, 1], [S.how - .05, shHow, 0, 1], [S.feel - .05, shFeel, 0, 1], [S.redwhite - .05, shRedWhite, 0, 1], [S.grapes - .05, shGrapes, 1, 0],
  [S.age - .05, shAge, 0, 1], [S.food - .05, shFood, 0, 1], [S.pay - .05, shPay, 0, 1], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
