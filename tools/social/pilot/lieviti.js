/* Reel "Yeasts: who turns grapes into wine?" (Dec 2026) — uses kit.js, uses art.js. Yeasts are microscopic single-celled fungi; they turn
   the sugar of the must into alcohol and carbon dioxide, releasing heat and aroma compounds (esters…); the main wine yeast is
   Saccharomyces cerevisiae, the same species as bread and beer yeast; indigenous ("wild") yeasts come from the vineyard and the winery,
   cultured (selected) yeasts are chosen for predictability; dead yeast cells settle as lees, and lees contact (autolysis) gives bread-
   crust and brioche notes, as in Champagne (Decanter "Wine yeast"; Britannica "Wine: fermentation"). Everything is drawn. */
'use strict';
kitScenes(['hook', 'eat', 'heat', 'sacch', 'wild', 'sel', 'lees', 'brioche', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-pressing-grapes-in-basket-press.webp']]);
const T = {
  h2: LNt('hook', 1), occ: wordT(LI('hook', 1), 'occhio', .75),
  zuc: wordT(LI('eat'), 'zucchero', .25), alc: wordT(LI('eat'), 'alcol', .72), ani: wordT(LI('eat'), 'anidride', .85),
  cal: wordT(LI('heat'), 'calore', .55), pro: wordT(LI('heat'), 'profumi', .9),
  sac: wordT(LI('sacch'), 'saccharomyces', .35), pan: wordT(LI('sacch'), 'pane', .85), bir: wordT(LI('sacch'), 'birra', .97),
  vig: wordT(LI('wild'), 'vigna', .45), can: wordT(LI('wild'), 'cantina', .65), ind: wordT(LI('wild'), 'indigeni', .95),
  sel: wordT(LI('sel'), 'selezionati', .65), pre: wordT(LI('sel'), 'prevedibili', .95),
  muo: wordT(LI('lees'), 'muoiono', .45), fon: wordT(LI('lees'), 'fondo', .75), fec: wordT(LI('lees'), 'fecce', .95),
  pa2: wordT(LI('brioche'), 'pane', .6), bri: wordT(LI('brioche'), 'brioche', .72), cha: wordT(LI('brioche'), 'champagne', .95),
  p2: wordT(LI('pay'), 'loro', .95),
};
const MUST = ['#7a1a3a', '#3a0a1a'];
/* ---------- drawings ---------- */
function lens(x, y, r, k, t, n = 7) {   // a magnifying glass showing yeast cells budding inside
  if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z);
  c.save(); c.beginPath(); c.arc(0, 0, r, 0, 7); c.clip(); c.fillStyle = '#fff6dc'; c.fillRect(-r, -r, 2 * r, 2 * r);
  for (let i = 0; i < n; i++) { const a = i / n * 6.28 + t * .15, d = r * (.25 + .45 * rnd(i)); yeast(Math.cos(a) * d, Math.sin(a) * d, r * (.13 + .05 * rnd(i + 4)), { rot: rnd(i) * 3 + Math.sin(t + i) * .2 }); } c.restore();
  c.strokeStyle = '#4a3a2a'; c.lineWidth = r * .12; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); c.lineCap = 'round'; c.lineWidth = r * .22; c.beginPath(); c.moveTo(r * .72, r * .72); c.lineTo(r * 1.35, r * 1.35); c.stroke(); c.restore(); }
function eye(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#fff'; c.strokeStyle = K.ink; c.lineWidth = 8;
  c.beginPath(); c.moveTo(-90, 0); c.quadraticCurveTo(0, -70, 90, 0); c.quadraticCurveTo(0, 70, -90, 0); c.fill(); c.stroke(); c.fillStyle = '#6a8ab0'; c.beginPath(); c.arc(0, 0, 30, 0, 7); c.fill(); c.fillStyle = K.ink; c.beginPath(); c.arc(0, 0, 14, 0, 7); c.fill(); c.restore(); }
function dropW(x, y, s, k, col = '#9a2a3a') { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = col; c.beginPath(); c.moveTo(0, -60); c.bezierCurveTo(30, -20, 46, 6, 46, 26); c.arc(0, 26, 46, 0, Math.PI); c.bezierCurveTo(-46, 6, -30, -20, 0, -60); c.fill();
  c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(-16, 20, 9, 16, -.3, 0, 7); c.fill(); c.restore(); }
function loaf(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#c98a3e'; c.beginPath(); c.moveTo(-130, 40); c.bezierCurveTo(-140, -70, -60, -100, 0, -100); c.bezierCurveTo(60, -100, 140, -70, 130, 40); c.closePath(); c.fill();
  c.strokeStyle = '#8a5420'; c.lineWidth = 9; c.lineCap = 'round'; [-60, 0, 60].forEach((d) => { c.beginPath(); c.moveTo(d - 26, -50); c.lineTo(d + 26, -76); c.stroke(); }); c.fillStyle = '#a8692a'; c.fillRect(-130, 30, 260, 16); c.restore(); }
function mug(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = 'rgba(235,240,245,.55)'; c.strokeStyle = '#9aa6b0'; c.lineWidth = 8; rr(-70, -110, 140, 200, 18); c.fill(); c.stroke();
  c.fillStyle = '#f0b43a'; rr(-60, -70, 120, 150, 12); c.fill(); c.fillStyle = '#fffaf0'; [[-46, -84, 30], [-10, -92, 34], [28, -86, 30], [50, -74, 22]].forEach(([a, b, r]) => { c.beginPath(); c.arc(a, b, r, 0, 7); c.fill(); });
  c.strokeStyle = '#9aa6b0'; c.lineWidth = 14; c.beginPath(); c.arc(86, -10, 40, -1.3, 1.3); c.stroke(); for (let i = 0; i < 6; i++) bubble(-40 + i * 16, 60 - ((t * 60 + i * 37) % 120), 5, .9); c.restore(); }
function sachet(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 20; c.shadowOffsetY = 8;
  c.fillStyle = '#e9edf2'; c.beginPath(); c.moveTo(-130, -170); c.lineTo(130, -170); c.lineTo(120, 170); c.lineTo(-120, 170); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = '#c8d0d8'; for (let i = -120; i < 130; i += 20) c.fillRect(i, -170, 10, 18); c.fillStyle = K.wine; rr(-96, -100, 192, 150, 18); c.fill(); yeast(0, -25, 40, {}); c.restore(); }
function target(x, y, r, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); ['#b3262e', '#fffaf0', '#b3262e', '#fffaf0'].forEach((col, i) => { c.fillStyle = col; c.beginPath(); c.arc(0, 0, r * (1 - i * .24), 0, 7); c.fill(); });
  c.strokeStyle = K.ink; c.lineWidth = 8; c.beginPath(); c.moveTo(r * 1.1, -r * 1.1); c.lineTo(0, 0); c.stroke(); c.restore(); }
function vessel(x, y, s, k, t, settle) {   // a glass fermenting vessel; settle 0..1: the yeasts sink and lie on the bottom
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  c.fillStyle = 'rgba(200,215,225,.35)'; c.strokeStyle = '#8aa0ae'; c.lineWidth = 10; c.beginPath(); c.moveTo(-60, -420); c.lineTo(60, -420); c.lineTo(60, -330); c.bezierCurveTo(230, -300, 250, -200, 250, -100); c.lineTo(250, 240); c.quadraticCurveTo(250, 290, 200, 290); c.lineTo(-200, 290); c.quadraticCurveTo(-250, 290, -250, 240); c.lineTo(-250, -100); c.bezierCurveTo(-250, -200, -230, -300, -60, -330); c.closePath(); c.fill(); c.stroke();
  c.save(); c.beginPath(); c.rect(-244, -150, 488, 434); c.clip(); c.fillStyle = MUST[0]; c.globalAlpha = .82; c.fillRect(-244, -150, 488, 440); c.globalAlpha = 1;
  for (let i = 0; i < 22; i++) { const x0 = (rnd(i) - .5) * 420, y0 = -110 + rnd(i + 3) * 300, yb = 250 - rnd(i + 7) * 24; const yy = lerp(y0 + Math.sin(t * 1.5 + i) * 10, yb, io(Math.min(1, settle * (1.2 + rnd(i) * .5)))); yeast(x0, yy, 16, { rot: rnd(i) * 3, dead: settle > .6 ? 1 : 0 }); }
  if (settle > .5) { c.fillStyle = 'rgba(214,200,170,.9)'; c.beginPath(); c.moveTo(-244, 284); c.lineTo(-244, 268 - 14 * (settle - .5) * 2); c.quadraticCurveTo(0, 252 - 20 * (settle - .5) * 2, 244, 268 - 14 * (settle - .5) * 2); c.lineTo(244, 284); c.fill(); }
  c.restore(); c.restore(); }
function brioche(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#d89a3a'; c.beginPath(); c.moveTo(-130, 60); c.lineTo(-100, -40); c.lineTo(100, -40); c.lineTo(130, 60); c.closePath(); c.fill();
  c.strokeStyle = '#b07428'; c.lineWidth = 6; for (let i = -100; i <= 100; i += 40) { c.beginPath(); c.moveTo(i, -36); c.lineTo(i * 1.2, 58); c.stroke(); }
  c.fillStyle = '#e8a848'; c.beginPath(); c.arc(0, -70, 70, Math.PI, 0); c.fill(); c.beginPath(); c.arc(0, -126, 34, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.3)'; c.beginPath(); c.ellipse(-20, -96, 18, 10, -.4, 0, 7); c.fill(); c.restore(); }
function bubP(x, y, r, a) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(160,200,230,.35)'; c.strokeStyle = '#6a9ec4'; c.lineWidth = Math.max(2, r * .18); c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.stroke();
  c.fillStyle = '#fff'; c.beginPath(); c.arc(x - r * .35, y - r * .35, r * .22, 0, 7); c.fill(); c.restore(); }   // a bubble that shows on paper
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .1); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 100); glass(330, 1180, .95, MUST[0], MUST[1], .7, t * Math.min(1, pop(t, .35, .5)));
  lens(680, 980, 230, pop(t, .5, .55), t); eye(300, 1430, .9, pop(t, T.occ - .5, .45)); crossX(300, 1430, 80, pop(t, T.occ - .2, .4)); tag(TX.tiny, 680, 1330, pop(t, T.occ - .1, .45), true, 40); }
function shEat(t) { bgPaper(t, .1); const ek = pop(t, S.eat + .05, .5); if (ek > 0) { c.save(); c.translate(540, 900); const z = Math.min(ek, 1.05); c.scale(z, z); yeast(0, 0, 130, { rot: Math.sin(t * 2) * .08 }); c.restore(); }
  for (let i = 0; i < 6; i++) { const ph = (t * .5 + i / 6) % 1, k = seg(t, T.zuc - .5, T.zuc); if (k > 0) sugar(lerp(120 + i * 30, 470, ph), 520 + Math.sin(i * 2) * 60 + ph * 330, .9 * (1 - ph * .7) * Math.min(1, k * 2), ph * 3); }
  tag(TX.sugar, 230, 430, pop(t, T.zuc - .3, .45), true, 42);
  dropW(330, 1270, 1.3, pop(t, T.alc - .5, .45)); tag(TX.alc, 330, 1420, pop(t, T.alc - .3, .45), true, 42);
  const bk = seg(t, T.ani - .6, T.ani); if (bk > 0) for (let i = 0; i < 12; i++) { const ph = (t * .45 + rnd(i)) % 1; bubP(760 + (rnd(i + 3) - .5) * 160, lerp(1350, 1000, ph), 12 + rnd(i) * 14, bk * (1 - ph)); }
  tag(TX.co2, 760, 1420, pop(t, T.ani - .3, .45), true, 40); }
function shHeat(t) { bgPaper(t, .1); const lv = .2 + .6 * io(seg(t, T.cal - .6, T.cal + .8)); thermoM(270, 1000, 1.25, pop(t, S.heat + .05, .45), lv); tag(TX.heat, 270, 1300, pop(t, T.cal - .3, .45), true, 44);
  const ak = seg(t, T.pro - .7, T.pro + .2), yk = pop(t, S.heat + .1, .45) * (1 - ak);   // the busy yeasts, until the aromas take their place
  if (yk > 0) { c.save(); c.globalAlpha = Math.min(1, yk); [[720, 760, 70], [880, 960, 56], [700, 1120, 62], [900, 1220, 44]].forEach(([x, y, r], i) => yeast(x + Math.sin(t * 2 + i) * 10, y + Math.cos(t * 1.7 + i) * 10, r * Math.min(1, yk), { rot: Math.sin(t + i) * .3 })); c.restore(); }
  if (ak > 0) { [['cherry', 700, 700], ['rose', 870, 900], ['vanilla', 690, 1100]].forEach(([k, x, y], i) => aromaDisc(k, x, y, pop(t, T.pro - .6 + i * .15, .45), null, { r: 100 })); }
  tag(TX.aromas, 760, 1330, pop(t, T.pro - .3, .45), true, 44); }
function shSacch(t) { bgPaper(t, .12); const k = pop(t, S.sacch + .05, .5); if (k > 0) { c.save(); c.translate(540, 820); const z = Math.min(k, 1.05); c.scale(z, z); yeast(0, 0, 170, { rot: Math.sin(t) * .05 }); c.restore(); }
  tag(TX.sc, 540, 520, pop(t, T.sac - .2, .45), true, 46); loaf(300, 1300, 1.1, pop(t, T.pan - .4, .45)); tag(TX.bread, 300, 1430, pop(t, T.pan - .2, .45), false, 40); mug(780, 1280, 1.05, pop(t, T.bir - .4, .45), t); tag(TX.beer, 780, 1430, pop(t, T.bir - .2, .45), false, 40); }
function shWild(t) { bgPaper(t, .1); const vk = pop(t, S.wild + .05, .45); if (vk > 0) { c.save(); c.translate(280, 900); c.scale(.85 * Math.min(vk, 1.05), .85 * Math.min(vk, 1.05)); grapes(0, 0, 1, GR.black, Math.sin(t) * .04, 3); c.restore(); }
  barrelS(800, 960, .95, pop(t, T.can - .5, .45)); tag(TX.vine, 280, 1200, pop(t, T.vig - .3, .45), false, 40); tag(TX.cellar, 800, 1200, pop(t, T.can - .3, .45), false, 40);
  const fk = seg(t, S.wild + .3, S.wild + 1.2); for (let i = 0; i < 9; i++) { const ph = (t * .12 + rnd(i)) % 1, x = lerp(i % 2 ? 800 : 280, 540, ph), y = lerp(860, 560, ph) + Math.sin(t * 2 + i) * 20; if (fk > 0) { c.save(); c.globalAlpha = fk * Math.min(1, (1 - ph) * 3); yeast(x, y, 22, { rot: i }); c.restore(); } }
  tag(TX.wild, 540, 440, pop(t, T.ind - .3, .45), true, 50); }
function shSel(t) { bgPaper(t, .1); sachet(330, 950, 1.2, pop(t, S.sel + .05, .45)); target(790, 920, 150, pop(t, T.pre - .6, .45)); tag(TX.sel, 330, 1260, pop(t, T.sel - .3, .45), true, 44); tag(TX.pred, 790, 1180, pop(t, T.pre - .3, .45), false, 40); }
function shLees(t) { bgPaper(t, .1); vessel(540, 1000, 1.25, pop(t, S.lees + .05, .45), t, seg(t, T.muo - .4, T.fon + .3)); tag(TX.lees, 540, 1430, pop(t, T.fec - .3, .45), true, 50); }
function shBrioche(t) { bgPaper(t, .12); const fk = pop(t, T.cha - .45, .45), vk = pop(t, S.brioche + .02, .4) * (1 - Math.min(1, fk));   // the wine on its lees, then the Champagne flute
  if (vk > 0) { c.save(); c.globalAlpha = Math.min(1, vk); vessel(290, 1080, .85, 1, t, 1); c.restore(); } flute(300, 1180, 1.05, fk, t);
  brioche(760, 1060, 1.3, pop(t, T.bri - .5, .45)); loaf(760, 1320, .8, pop(t, T.pa2 - .4, .45));
  tag(TX.brioche, 540, 470, pop(t, T.pa2 - .3, .45), true, 48); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#24101a'); g.addColorStop(1, '#4a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28 + t * .2, d = 220 + 60 * rnd(i); yeast(540 + Math.cos(a) * d, 1180 + Math.sin(a) * d * .7, 30 + 10 * rnd(i + 2), { rot: i + t * .3 }); }
  glass(540, 1240, .9, MUST[0], MUST[1], .7, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.eat - .05, shEat, 0, 1], [S.heat - .05, shHeat, 0, 1], [S.sacch - .05, shSacch, 0, 1], [S.wild - .05, shWild, 0, 1], [S.sel - .05, shSel, 0, 1],
  [S.lees - .05, shLees, 0, 1], [S.brioche - .05, shBrioche, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
