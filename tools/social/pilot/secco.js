/* Reel "Fruity does not mean sweet" (Dec 2026) — uses kit.js, uses art.js. A dry wine has almost no sugar left: the yeasts turned it into
   alcohol; under EU/OIV rules a still wine is "dry" with at most 4 g/l of sugar, or up to 9 g/l when its total acidity is no more than
   2 g/l below the sugar (OIV, complementary definitions on sugar content); fruit aromas are perceived by the nose, sweetness only by the
   tongue; lots of fruit and low acidity can read as sweetness, and high alcohol adds a sweet impression; pinching the nose leaves only
   taste (WSET Level 2/3 systematic approach). Everything is drawn. */
'use strict';
kitScenes(['hook', 'dry', 'law', 'nose', 'tongue', 'trick', 'alc', 'test', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-beret-with-magnifying-glass.webp']]);
const T = {
  pro: wordT(LI('hook'), 'profuma', .3), dol: wordT(LI('hook'), 'dolce', .97),
  zuc: wordT(LI('dry'), 'zucchero', .5), alc: wordT(LI('dry'), 'alcol', .97),
  qua: wordT(LI('law'), '4', .45), nov: wordT(LI('law'), '9', .8), aci: wordT(LI('law'), 'lacidità', .92),
  nas: wordT(LI('nose'), 'naso', .45), fra: wordT(LI('nose'), 'fragola', .6), pes: wordT(LI('nose'), 'pesca', .72), pas: wordT(LI('nose'), 'passione', .97),
  lin: wordT(LI('tongue'), 'lingua', .95),
  cer: wordT(LI('trick'), 'cervello', .15), fru: wordT(LI('trick'), 'frutta', .45), poc: wordT(LI('trick'), 'acidità', .65), sem: wordT(LI('trick'), 'dolcezza', .97),
  al2: wordT(LI('alc'), 'alcol', .3), sw2: wordT(LI('alc'), 'dolce', .95),
  tap: wordT(LI('test'), 'tappati', .25), sen: wordT(LI('test'), 'senti', .7), sec: wordT(LI('test'), 'secco', .97),
  p2: wordT(LI('pay'), 'zucchero', .95),
};
const WH = ['#f1edb8', '#ddd38a'];
/* ---------- drawings ---------- */
function strawberry(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); const g = c.createRadialGradient(-20, -20, 6, 0, 0, 90); g.addColorStop(0, '#f2505a'); g.addColorStop(1, '#b0141e'); c.fillStyle = g;
  c.beginPath(); c.moveTo(0, 90); c.bezierCurveTo(-90, 20, -80, -60, 0, -50); c.bezierCurveTo(80, -60, 90, 20, 0, 90); c.fill(); c.fillStyle = '#f6e08a'; for (let i = 0; i < 12; i++) { c.beginPath(); c.ellipse(-40 + (i % 4) * 26 + (i > 7 ? 13 : 0), -20 + Math.floor(i / 4) * 30, 3, 5, 0, 0, 7); c.fill(); }
  c.fillStyle = '#4a8a2a'; for (let i = 0; i < 5; i++) { c.save(); c.translate(0, -52); c.rotate(-1.2 + i * .6); c.beginPath(); c.ellipse(0, -20, 10, 24, 0, 0, 7); c.fill(); c.restore(); } c.restore(); }
function peach(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); const g = c.createRadialGradient(-30, -30, 8, 0, 0, 100); g.addColorStop(0, '#fcd08a'); g.addColorStop(1, '#e8704a'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 86, 0, 7); c.fill();
  c.strokeStyle = 'rgba(180,70,40,.5)'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, -84); c.quadraticCurveTo(-24, 0, 0, 84); c.stroke(); vineLeaf(30, -90, .3, 0, .6); c.restore(); }
function passion(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#5a2a5a'; c.beginPath(); c.arc(0, 0, 84, 0, 7); c.fill(); c.fillStyle = '#f2c84a'; c.beginPath(); c.arc(16, -10, 58, 0, 7); c.fill();
  c.fillStyle = '#3a2a1a'; for (let i = 0; i < 10; i++) { c.beginPath(); c.arc(16 + Math.cos(i * .63) * 34 * rnd(i + 1), -10 + Math.sin(i * .63) * 34 * rnd(i + 4), 6, 0, 7); c.fill(); } c.restore(); }
function noseB(x, y, s, k, pin = 0) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = K.ink; c.lineWidth = 12; c.lineCap = 'round'; c.lineJoin = 'round'; c.fillStyle = '#f3d6bc';
  c.beginPath(); c.moveTo(-10, -130); c.quadraticCurveTo(10, -40, 70, 20); c.quadraticCurveTo(80, 50, 40, 56); c.quadraticCurveTo(10, 70, -30, 50); c.lineTo(-60, 40); c.lineTo(-60, -130); c.closePath(); c.fill(); c.stroke();
  if (pin > 0) { c.save(); c.globalAlpha = Math.min(1, pin); c.translate(30, 10); c.rotate(.5); c.fillStyle = '#c98a4a'; rr(-16, -110, 32, 150, 10); c.fill(); rr(22, -110, 32, 150, 10); c.fill(); c.fillStyle = '#9aa6b0'; c.beginPath(); c.arc(19, -10, 20, 0, 7); c.fill(); c.restore(); } c.restore(); }
function tongue(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#e8707a'; c.beginPath(); c.moveTo(-120, -90); c.quadraticCurveTo(-140, 120, 0, 150); c.quadraticCurveTo(140, 120, 120, -90); c.closePath(); c.fill();
  c.strokeStyle = '#c0485a'; c.lineWidth = 7; c.beginPath(); c.moveTo(0, -80); c.lineTo(0, 90); c.stroke(); c.fillStyle = 'rgba(255,255,255,.25)'; c.beginPath(); c.ellipse(-50, -20, 24, 40, 0, 0, 7); c.fill(); c.restore(); }
function brain(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#f2b8c0'; [[-60, -30, 70], [10, -50, 76], [70, -20, 64], [-30, 30, 66], [50, 34, 60]].forEach(([a, b, r]) => { c.beginPath(); c.arc(a, b, r, 0, 7); c.fill(); });
  c.strokeStyle = '#c87a8a'; c.lineWidth = 6; c.lineCap = 'round'; for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(-60 + i * 32, -10 + (i % 2) * 30, 26, 1 + i, 3 + i); c.stroke(); } c.restore();
  for (let i = 0; i < 3; i++) qmark(x - 120 + i * 120, y - 170 * s - Math.abs(Math.sin(t * 3 + i)) * 20, 34, k); }
function sugarBar(x, y, w, k, t) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.12)'; rr(x - w / 2, y - 30, w, 60, 30); c.fill(); const sx = (v) => x - w / 2 + v / 12 * w;
  c.fillStyle = '#8fb84a'; rr(sx(0), y - 30, sx(4) - sx(0), 60, 30); c.fill(); c.fillStyle = 'rgba(143,184,74,.45)'; c.fillRect(sx(4) - 10, y - 30, sx(9) - sx(4), 60); [0, 4, 9, 12].forEach((v) => txt(v + ' g/l', sx(v), y + 70, 28, { w: 700, col: K.bronze })); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .1); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 100); glass(540, 1320, 1.15, WH[0], WH[1], .7, t * Math.min(1, pop(t, .3, .5)));
  strawberry(230, 860, .7, pop(t, T.pro - .3, .45)); peach(850, 880, .65, pop(t, T.pro - .1, .45)); passion(240, 1180, .6, pop(t, T.pro + .1, .45)); sugar(850, 1200, 2 * Math.min(1, pop(t, T.dol - .5, .45)), .2); crossX(850, 1200, 80, pop(t, T.dol - .2, .4)); }
function shDry(t) { bgPaper(t, .1); const k = pop(t, S.dry + .05, .45); if (k > 0) { c.save(); c.translate(540, 900); const z = Math.min(k, 1.05); c.scale(z, z); yeast(0, 0, 120, { rot: Math.sin(t * 2) * .08 }); c.restore(); }
  const p = seg(t, T.zuc - .4, T.alc); for (let i = 0; i < 5; i++) { const ph = (t * .5 + i / 5) % 1; if (p > 0 && p < 1) sugar(lerp(150, 470, ph), 560 + ph * 300, .9 * (1 - ph * .6), ph * 3); } tag(TX.sugar, 220, 470, pop(t, T.zuc - .3, .45), true, 42);
  const dk = pop(t, T.alc - .4, .45); if (dk > 0) { c.save(); c.translate(800, 1260); c.scale(1.3 * Math.min(dk, 1.05), 1.3 * Math.min(dk, 1.05)); c.fillStyle = '#e8d87a'; c.beginPath(); c.moveTo(0, -60); c.bezierCurveTo(30, -20, 46, 6, 46, 26); c.arc(0, 26, 46, 0, Math.PI); c.bezierCurveTo(-46, 6, -30, -20, 0, -60); c.fill(); c.restore(); }
  tag(TX.alcohol, 800, 1420, pop(t, T.alc - .2, .45), true, 42); tag(TX.dry, 300, 1300, pop(t, T.alc, .45), true, 54); }
function shLaw(t) { bgPaper(t, .1); sugarBar(540, 1000, 880, pop(t, S.law + .05, .45), t); tag(TX.g4, 330, 820, pop(t, T.qua - .3, .45), true, 42); tag(TX.g9, 600, 1200, pop(t, T.nov - .3, .45), false, 36); tag(TX.dry, 540, 520, pop(t, S.law + .2, .45), true, 56); }
function shNose(t) { bgPaper(t, .1); noseB(300, 900, 1.4, pop(t, S.nose + .05, .45)); strawberry(780, 640, .7, pop(t, T.fra - .4, .45)); peach(780, 930, .7, pop(t, T.pes - .4, .45)); passion(780, 1220, .65, pop(t, T.pas - .4, .45));
  tag(TX.nose, 300, 1250, pop(t, T.nas - .3, .45), true, 42); }
function shTongue(t) { bgPaper(t, .1); tongue(540, 940, 1.5, pop(t, S.tongue + .05, .45)); sugar(540, 920, 1.6 * Math.min(1, pop(t, T.lin - .5, .45)), .1); tag(TX.tongue, 540, 1330, pop(t, T.lin - .3, .45), true, 46); }
function shTrick(t) { bgPaper(t, .1); brain(540, 880, 1.4, pop(t, T.cer - .3, .45), t); tag(TX.brain, 540, 470, pop(t, T.cer - .2, .45), true, 46); tag(TX.fruit, 300, 1220, pop(t, T.fru - .3, .45), false, 40); tag(TX.lowacid, 780, 1220, pop(t, T.poc - .3, .45), false, 40); }
function shAlc(t) { bgPaper(t, .1); glass(330, 1250, 1.1, WH[0], WH[1], .7, t); thermoM(800, 1000, .9, pop(t, T.al2 - .4, .45), .85, '#c98a2a'); txt('% vol', 800, 1210, 34, { w: 800, col: K.bronze }); tag(TX.alcsweet, 540, 520, pop(t, T.sw2 - .5, .45), true, 40); }
function shTest(t) { bgPaper(t, .1); noseB(300, 860, 1.3, 1, pop(t, T.tap - .2, .45)); tongue(780, 940, .9, pop(t, T.sen - .5, .45)); tag(TX.pinch, 300, 1150, pop(t, T.tap, .45), false, 40); tag(TX.test, 540, 1330, pop(t, T.sec - .5, .45), true, 40); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#24101a'); g.addColorStop(1, '#4a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(540, 1400, 1.1, WH[0], WH[1], .7, t); strawberry(260, 1300, .55, 1); peach(820, 1300, .5, 1); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.dry - .05, shDry, 0, 1], [S.law - .05, shLaw, 0, 1], [S.nose - .05, shNose, 0, 1], [S.tongue - .05, shTongue, 0, 1], [S.trick - .05, shTrick, 0, 1],
  [S.alc - .05, shAlc, 0, 1], [S.test - .05, shTest, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
