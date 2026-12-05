/* Reel "Cabernet Franc: the hidden parent" (Dec 2026) — uses kit.js, uses art.js. Cabernet Franc is a parent of Cabernet Sauvignon (with
   Sauvignon Blanc, DNA 1997) and of Merlot (with Magdeleine Noire des Charentes); the great red of the Loire (Chinon, Bourgueil,
   Saumur-Champigny); on Bordeaux's right bank it is blended with Merlot; it buds and ripens at least a week before Cabernet Sauvignon and
   does well in cooler climates; raspberry, leafy notes and, in the Loire, pencil shavings; usually lighter and softer than Cabernet
   Sauvignon (Jancis Robinson, "Cabernet Franc"; WSET Level 3). Everything is drawn; the Loire map is schematic. */
'use strict';
kitScenes(['hook', 'dna', 'loire', 'bdx', 'early', 'aroma', 'style', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-beret-with-magnifying-glass.webp']]);
const T = {
  sau: wordT(LI('hook'), 'sauvignon', .2), mer: wordT(LI('hook'), 'merlot', .35), gen: wordT(LI('hook'), 'genitore', .55), fra: wordT(LI('hook'), 'franc', .97),
  dna: wordT(LI('dna'), 'dna', .9),
  loi: wordT(LI('loire'), 'loira', .45), chi: wordT(LI('loire'), 'chinon', .6), bou: wordT(LI('loire'), 'bourgueil', .75), sau2: wordT(LI('loire'), 'saumurchampigny', .97),
  bdx: wordT(LI('bdx'), 'bordeaux', .15), des: wordT(LI('bdx'), 'destra', .5), me2: wordT(LI('bdx'), 'merlot', .97),
  set: wordT(LI('early'), 'settimana', .3), sa3: wordT(LI('early'), 'sauvignon', .5), fre: wordT(LI('early'), 'freschi', .97),
  lam: wordT(LI('aroma'), 'lampone', .25), fog: wordT(LI('aroma'), 'foglie', .45), mat: wordT(LI('aroma'), 'matita', .75),
  leg: wordT(LI('style'), 'leggero', .35),
  p2: wordT(LI('pay'), 'famoso', .45),
};
const CF = ['#a8304a', '#5a1028'], CSV = ['#5a1030', '#24040e'];
/* ---------- drawings ---------- */
function box(x, y, w, k, name, col, big) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 16; c.fillStyle = col; rr(-w / 2, -60, w, 120, 26); c.fill(); c.shadowColor = 'transparent';
  fitTxt(name, 0, 4, big ? 46 : 38, w - 30, { w: 800, col: '#fff' }); c.restore(); }
function link(x1, y1, x2, y2, k, col = K.bronze) { if (k <= 0) return; c.save(); c.strokeStyle = col; c.lineWidth = 8; c.lineCap = 'round'; c.globalAlpha = Math.min(1, k); const my = (y1 + y2) / 2; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x1, my); c.lineTo(x2, my); c.lineTo(x2, lerp(my, y2, Math.min(1, k))); c.stroke(); c.restore(); }
function loire(k, t) { if (k <= 0) return; const X0 = 80, Y0 = 620, Wc = 920, Hc = 720; c.save(); c.globalAlpha = Math.min(1, k); c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 24; c.fillStyle = '#efe4c4'; rr(X0, Y0, Wc, Hc, 40); c.fill(); c.shadowColor = 'transparent';
  c.beginPath(); rr(X0, Y0, Wc, Hc, 40); c.clip(); c.strokeStyle = '#7fb0d8'; c.lineCap = 'round'; c.lineWidth = 34; c.beginPath(); c.moveTo(X0 - 20, 930); c.bezierCurveTo(300, 880, 520, 960, 700, 900); c.bezierCurveTo(820, 860, 920, 880, X0 + Wc + 20, 850); c.stroke();
  c.lineWidth = 18; c.beginPath(); c.moveTo(470, 935); c.bezierCurveTo(520, 1020, 600, 1080, 640, Y0 + Hc + 20); c.stroke(); c.restore(); }
function bunch(x, y, s, k, col, t, n = 3) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * Math.min(k, 1.05), s * Math.min(k, 1.05)); grapes(0, 0, 1, col, Math.sin(t + n) * .04, n); c.restore(); }
function check(x, y, r, k, col = '#3a8a4a') { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = col; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = r * .22; c.lineCap = 'round'; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(-r * .45, 0); c.lineTo(-r * .1, r * .35); c.lineTo(r * .5, -r * .35); c.stroke(); c.restore(); }
function raspberry(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#5f8f2e'; c.beginPath(); c.ellipse(0, -52, 30, 10, 0, 0, 7); c.fill(); for (let r = 0; r < 5; r++) { const m = 4 - Math.abs(r - 1.6) | 0 || 2; for (let i = 0; i < m + 1; i++) { const xx = (i - m / 2) * 22, yy = -34 + r * 20;
  const g = c.createRadialGradient(xx - 4, yy - 4, 2, xx, yy, 13); g.addColorStop(0, '#f0607a'); g.addColorStop(1, '#a81838'); c.fillStyle = g; c.beginPath(); c.arc(xx, yy, 12, 0, 7); c.fill(); } } c.restore(); }
function pencil(x, y, s) { c.save(); c.translate(x, y); c.rotate(-.6); c.scale(s, s); c.fillStyle = '#e9b42a'; c.fillRect(-90, -16, 140, 32); c.fillStyle = '#f2d6a0'; c.beginPath(); c.moveTo(50, -16); c.lineTo(90, 0); c.lineTo(50, 16); c.closePath(); c.fill(); c.fillStyle = '#3a3a3a'; c.beginPath(); c.moveTo(78, -5); c.lineTo(90, 0); c.lineTo(78, 5); c.closePath(); c.fill();
  c.fillStyle = '#c8a070'; c.fillRect(-100, -16, 12, 32); c.restore(); c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = '#c8a070'; c.lineWidth = 5; [[-30, 50], [10, 60], [40, 44]].forEach(([a, b]) => { c.beginPath(); c.arc(a, b, 14, 0, 4.5); c.stroke(); }); c.restore(); }
function aDisc(x, y, r, k, draw) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); disc(0, 0, r); draw(); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .1); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 100); const fk = pop(t, T.fra - .4, .45), sk = pop(t, T.sau - .3, .45), mk = pop(t, T.mer - .3, .45);
  box(280, 1250, 420, sk, TX.cs, '#4a1a2a'); box(800, 1250, 340, mk, TX.mer, K.wine); link(540, 960, 280, 1190, seg(t, T.fra - .3, T.fra + .3)); link(540, 960, 800, 1190, seg(t, T.fra - .3, T.fra + .3)); box(540, 900, 440, fk, 'Cabernet Franc', '#7a1a3a', true);
  const qk = pop(t, T.gen - .3, .45) * (1 - fk); if (qk > 0) qmark(540, 900, 80, qk); }
function shDna(t) { bgPaper(t, .1); helix(540, 960, 2.6, t); tag(TX.dna, 540, 470, pop(t, T.dna - .3, .45), true, 56); }
function shLoire(t) { bgPaper(t, .1); loire(pop(t, S.loire + .05, .5), t); tag(TX.loire, 540, 470, pop(t, T.loi - .3, .45), true, 50); const N = TX.apps.split(' · ');
  [[620, 1090, T.chi, N[0], 620, 1180], [560, 840, T.bou, N[1], 560, 750], [300, 980, T.sau2, N[2], 300, 1080]].forEach(([x, y, a, n, lx, ly]) => { pin(x, y, pop(t, a - .3, .45)); tag(n, lx, ly, pop(t, a - .2, .45), false, 34); }); }
function shBdx(t) { bgPaper(t, .1); tag(TX.bdx, 540, 470, pop(t, T.bdx - .2, .45), true, 46); bunch(300, 860, .95, pop(t, S.bdx + .1, .45), CF, t, 3); tag('Cabernet Franc', 300, 1060, pop(t, S.bdx + .1, .45), false, 32);
  bunch(780, 860, .95, pop(t, T.me2 - .5, .45), GR.black, t, 4); tag(TX.mer, 780, 1060, pop(t, T.me2 - .4, .45), false, 34); const gk = pop(t, T.me2 - .2, .45); if (gk > 0) glass(540, 1300, .6 * Math.min(gk, 1.05), '#7a1a3a', '#3a0a1a', .65, t); }
function shEarly(t) { bgPaper(t, .1); tag(TX.week, 540, 470, pop(t, T.set - .3, .45), true, 46); arrowLine(150, 600, 930, 600, seg(t, S.early + .05, T.sa3), K.goldL, 8);
  bunch(300, 900, 1.05, pop(t, S.early + .1, .45), CF, t, 3); check(410, 760, 46, pop(t, T.set, .45)); bunch(780, 900, 1.05, pop(t, T.sa3 - .4, .45), ['#a8a070', '#4a3a4a'], t, 4); tag(TX.cs, 780, 1110, pop(t, T.sa3 - .3, .45), false, 32);
  const ck = pop(t, T.fre - .5, .45); if (ck > 0) { cloud(540, 1320, 1.5 * Math.min(ck, 1), t); snowflake(430, 1420, 30, Math.min(1, ck), '#6aa6d6'); } tag(TX.cool, 540, 1450, pop(t, T.fre - .3, .45), false, 38); }
function shAroma(t) { bgPaper(t, .1); glass(300, 1250, 1.05, CF[0], CF[1], .62, t); [[640, T.lam, TX.rasp, () => raspberry(0, 10, 1.3)], [940, T.fog, TX.leaf, () => vineLeaf(0, 0, .75, 0, 0)], [1240, T.mat, TX.pencil, () => pencil(-10, -10, 1)]]
    .forEach(([y, a, lab, d]) => { const k = pop(t, a - .4, .45); aDisc(780, y, 105, k, d); tag(lab, 780, y + 140, k, false, 34); }); }
function shStyle(t) { bgPaper(t, .1); glass(330, 1220, 1.05, CF[0], CF[1], .62, t); tag('Cabernet Franc', 330, 900, 1, true, 34); glass(760, 1220, 1.05, CSV[0], CSV[1], .62, t); tag(TX.cs, 760, 900, 1, false, 32); tag(TX.light, 540, 520, pop(t, T.leg - .3, .45), true, 46); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); box(280, 1380, 400, 1, TX.cs, '#4a1a2a'); box(800, 1380, 320, 1, TX.mer, K.wine); link(540, 1110, 280, 1320, 1, K.goldL); link(540, 1110, 800, 1320, 1, K.goldL); box(540, 1050, 420, 1, 'Cabernet Franc', '#7a1a3a', true);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.dna - .05, shDna, 0, 1], [S.loire - .05, shLoire, 0, 1], [S.bdx - .05, shBdx, 0, 1], [S.early - .05, shEarly, 0, 1], [S.aroma - .05, shAroma, 0, 1],
  [S.style - .05, shStyle, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
