/* Reel "Why are there roses in vineyards?" (Dec 2026) — uses kit.js, uses art.js. The classic answer: roses and vines both get powdery
   mildew (oidium: a white mould on leaves and berries), and roses were said to fall ill first, warning the grower; but according to
   the University of California (UC ANR), rose powdery mildew (Sphaerotheca pannosa) and grapevine powdery mildew (Uncinula/Erysiphe
   necator) are different fungi: they like similar humidity and temperature, so they may appear together, but a rose is not a reliable
   warning; a sulfur spray works on both. Today roses in vineyards are above all a tradition (California Winery Advisor).
   Footage: roses in bloom (hook, last words); the rest is drawn. */
'use strict';
kitScenes(['hook', 'oidio', 'first', 'ucal', 'two', 'same', 'sulfur', 'trad', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-flower-crown-carrying-grape-basket.webp']]);
const T = {
  fil: wordT(LI('hook'), 'filari', .55), h2: LNt('hook', 1), all: wordT(LI('hook', 1), 'lallarme', .9),
  oid: wordT(LI('oidio'), 'loidio', .4), muf: wordT(LI('oidio'), 'muffa', .6), fog: wordT(LI('oidio'), 'foglie', .8), aci: wordT(LI('oidio'), 'acini', .95),
  amm: wordT(LI('first'), 'ammalassero', .4), avv: wordT(LI('first'), 'avvisassero', .7),
  uni: wordT(LI('ucal'), 'luniversità', .3), aff: wordT(LI('ucal'), 'affidabile', .95),
  ros: wordT(LI('two'), 'rosa', .3), vit: wordT(LI('two'), 'vite', .55), fun: wordT(LI('two'), 'funghi', .85),
  con: wordT(LI('same'), 'condizioni', .25), ins: wordT(LI('same'), 'insieme', .9),
  zol: wordT(LI('sulfur'), 'zolfo', .3), due: wordT(LI('sulfur'), 'due', .95),
  tra: wordT(LI('trad'), 'tradizione', .9), p2: wordT(LI('pay'), 'allarme', .9),
};
/* ---------- drawings ---------- */
function roseFlower(x, y, r, col = '#d0304a', t = 0) { c.save(); c.translate(x, y); c.rotate(Math.sin(t * .8 + x) * .05); for (let l = 0; l < 3; l++) { const rr0 = r * (1 - l * .28), n = 5 + l; for (let i = 0; i < n; i++) { const an = i / n * Math.PI * 2 + l * .5;
  c.fillStyle = l === 2 ? '#8a1a2a' : l === 1 ? '#b8243a' : col; c.beginPath(); c.ellipse(Math.cos(an) * rr0 * .45, Math.sin(an) * rr0 * .45, rr0 * .55, rr0 * .42, an, 0, 7); c.fill(); } } c.fillStyle = '#6a0a1a'; c.beginPath(); c.arc(0, 0, r * .16, 0, 7); c.fill(); c.restore(); }
function roseLeaf(x, y, s, rot, powder) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = '#3f7a34'; c.beginPath(); c.moveTo(0, -60); c.quadraticCurveTo(44, -20, 0, 60); c.quadraticCurveTo(-44, -20, 0, -60); c.fill();
  c.strokeStyle = '#2a5a24'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -56); c.lineTo(0, 56); c.stroke(); if (powder) { c.fillStyle = `rgba(250,250,245,${.85 * powder})`; [[-8, -20, 14], [10, 10, 16], [-6, 30, 11]].forEach(([a, b, r]) => { c.beginPath(); c.arc(a, b, r, 0, 7); c.fill(); }); } c.restore(); }
function roseBush(x, y, s, k, t, powder = 0) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = '#3a5a24'; c.lineWidth = 8;
  [[-60, -220], [0, -260], [70, -210], [-110, -150], [110, -160]].forEach(([a, b]) => { c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(a * .3, b * .5, a, b); c.stroke(); });
  [[-40, -120, -.8], [40, -110, .8], [-90, -90, -1.2], [90, -100, 1.1], [0, -170, .1], [-70, -190, -.5], [60, -180, .6]].forEach(([a, b, r]) => roseLeaf(a, b, .7, r, powder));
  [[-60, -220], [0, -262], [70, -212], [-110, -152], [110, -162]].forEach(([a, b], i) => roseFlower(a, b, 40, i % 2 ? '#e0506a' : '#d0304a', t)); c.restore(); }
function powderVine(x, y, s, k, t, p) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); vineLeaf(0, -40, 1, 0, Math.sin(t) * .03);
  c.save(); c.translate(30, 150); c.scale(.8, .8); grapes(0, 0, 1, GR.black, 0, 3); c.restore(); if (p > 0) { c.fillStyle = `rgba(250,250,245,${.8 * p})`; for (let i = 0; i < 14; i++) { c.beginPath(); c.arc(-110 + rnd(i) * 220, -150 + rnd(i + 4) * 220, 10 + rnd(i + 2) * 22, 0, 7); c.fill(); }
    for (let i = 0; i < 12; i++) { c.beginPath(); c.arc(-20 + rnd(i + 30) * 100, 90 + rnd(i + 9) * 160, 8, 0, 7); c.fill(); } } c.restore(); }
function bell(x, y, s, k, t, ring) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.rotate(Math.sin(t * 14) * .2 * ring); c.fillStyle = '#e0b040';
  c.beginPath(); c.moveTo(-70, 60); c.quadraticCurveTo(-66, -60, 0, -70); c.quadraticCurveTo(66, -60, 70, 60); c.lineTo(84, 80); c.lineTo(-84, 80); c.closePath(); c.fill(); c.fillStyle = '#a87a20'; c.beginPath(); c.arc(0, 92, 16, 0, 7); c.fill(); c.beginPath(); c.arc(0, -78, 12, 0, 7); c.fill();
  if (ring > 0) { c.strokeStyle = `rgba(224,176,64,${ring})`; c.lineWidth = 6; c.lineCap = 'round'; [-1, 1].forEach((sd) => { for (let i = 0; i < 2; i++) { c.beginPath(); c.arc(0, 0, 110 + i * 30, sd > 0 ? -.5 : Math.PI - .5, sd > 0 ? .5 : Math.PI + .5); c.stroke(); } }); } c.restore(); }
function fungus(x, y, r, k, kind, lab, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); disc(0, 0, r, { bg: '#f4f8f0', ring: '#9aa4ae' }); c.save(); c.beginPath(); c.arc(0, 0, r - 18, 0, 7); c.clip();
  c.strokeStyle = kind ? '#7a8aa0' : '#8a7a9a'; c.lineWidth = 5; c.lineCap = 'round'; for (let i = 0; i < 7; i++) { const a = i * .9; c.beginPath(); c.moveTo(Math.cos(a) * -r, Math.sin(a) * -r * .6); c.quadraticCurveTo(0, Math.sin(i + t) * 20, Math.cos(a) * r, Math.sin(a) * r * .5); c.stroke(); }
  c.fillStyle = kind ? '#b8c4d8' : '#d0b8d8'; for (let i = 0; i < 6; i++) { const px = -r * .5 + rnd(i + kind * 9) * r, py = -r * .5 + rnd(i + 5 + kind * 9) * r; if (kind) { c.beginPath(); c.ellipse(px, py, 18, 10, i, 0, 7); c.fill(); } else { for (let j = 0; j < 4; j++) { c.beginPath(); c.arc(px, py - j * 16, 8, 0, 7); c.fill(); } } }
  c.restore(); c.restore(); tag(lab, x, y + r + 44, k, false, 34); }
function sulfurCloud(x, y, k, t) { if (k <= 0) return; for (let i = 0; i < 40; i++) { const ph = (t * .5 + rnd(i)) % 1, px = x + (rnd(i + 3) - .5) * 600 * ph, py = y + ph * 380 + Math.sin(t * 2 + i) * 10; c.fillStyle = `rgba(240,210,60,${.6 * k * (1 - ph)})`; c.beginPath(); c.arc(px, py, 6 + ph * 14, 0, 7); c.fill(); } }
function rowsAtDusk(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#f6d8a8'); g.addColorStop(.45, '#f0b27a'); g.addColorStop(.46, '#9aac6a'); g.addColorStop(1, '#5f7a3c'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 7; i++) { const x0 = 540 + (i - 3) * 60, x1 = 540 + (i - 3) * 420; c.strokeStyle = '#4f6a2c'; c.lineWidth = 18; c.beginPath(); c.moveTo(x0, 880); c.lineTo(x1, H); c.stroke(); }
  c.save(); c.globalAlpha = .88; c.fillStyle = '#faf4e4'; rr(70, 1525, 940, 150, 75); c.fill(); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { topShade(.6); bottomShade(.55); title2(TX.a1, TX.a2, 420, pop(t, .15, .5), true, 92);   // footage: red roses in bloom
  bell(540, 1220, 1, pop(t, T.all - .5, .45), t, seg(t, T.all - .3, T.all + .3)); tag(TX.alarm, 540, 1420, pop(t, T.all - .3, .45), true, 48); }
function shOidio(t) { bgPaper(t, .1); const p = seg(t, T.muf - .4, T.aci); roseBush(300, 1220, 1.1, pop(t, S.oidio + .05, .45), t, p); powderVine(780, 860, 1.05, pop(t, S.oidio + .2, .45), t, p);
  tag(TX.oidio, 540, 430, pop(t, T.oid - .3, .45), true, 56); tag(TX.white, 780, 1330, pop(t, T.muf - .2, .45), false, 40); }
function shFirst(t) { rowsAtDusk(t); roseBush(540, 1290, 1.25, pop(t, S.first + .05, .45), t, seg(t, T.amm - .4, T.amm + .4)); bell(800, 600, .8, pop(t, T.avv - .5, .45), t, seg(t, T.avv - .3, T.avv + .4)); tag(TX.first, 540, 430, pop(t, T.amm - .3, .45), true, 48); }
function shUcal(t) { bgPaper(t, .1); bell(540, 820, 1.2, pop(t, S.ucal + .05, .45), t, 0); stamp(TX.notrel, 540, 860, pop(t, T.aff - .4, .4), -.1); tag(TX.ucal, 540, 470, pop(t, T.uni - .2, .45), true, 42); }
function shTwo(t) { bgPaper(t, .1); fungus(280, 860, 190, pop(t, T.ros - .4, .45), 0, TX.rosef, t); fungus(800, 860, 190, pop(t, T.vit - .4, .45), 1, TX.vinef, t); neq(540, 860, 60, pop(t, T.fun - .5, .45));
  tag(TX.two, 540, 470, pop(t, T.fun - .3, .45), true, 50); }
function shSame(t) { bgPaper(t, .1); thermoM(220, 760, .8, pop(t, T.con - .4, .45), .55); const dk = pop(t, T.con - .2, .45); if (dk > 0) for (let i = 0; i < 3; i++) { c.save(); c.translate(860, 600 + i * 120); c.scale(Math.min(dk, 1.05), Math.min(dk, 1.05)); c.fillStyle = '#5aa0d8'; c.beginPath(); c.moveTo(0, -36); c.quadraticCurveTo(30, 0, 0, 30); c.quadraticCurveTo(-30, 0, 0, -36); c.fill(); c.restore(); }
  roseBush(380, 1340, .8, pop(t, T.ins - .7, .45), t, .8); powderVine(690, 1100, .7, pop(t, T.ins - .6, .45), t, .8); tag(TX.same, 540, 430, pop(t, T.con - .2, .45), true, 48); }
function shSulfur(t) { bgPaper(t, .1); roseBush(320, 1330, .9, 1, t, .6 * (1 - seg(t, T.zol, T.due))); powderVine(780, 1060, .8, 1, t, .6 * (1 - seg(t, T.zol, T.due))); sulfurCloud(540, 560, seg(t, T.zol - .4, T.zol + .2), t);
  tag(TX.sulfur, 540, 430, pop(t, T.zol - .3, .45), true, 52); tag(TX.both, 540, 1460, pop(t, T.due - .4, .45), false, 40); }
function shTrad(t) { rowsAtDusk(t); roseBush(540, 1300, 1.3, 1, t, 0); tag(TX.trad, 540, 430, pop(t, T.tra - .4, .45), true, 52); }
function shPay(t) { topShade(.55); bottomShade(.55); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .3); }   // footage: roses in bloom
SH = [[0, shHook, 1, 0], [S.oidio - .05, shOidio, 0, 1], [S.first - .05, shFirst, 0, 1], [S.ucal - .05, shUcal, 0, 1], [S.two - .05, shTwo, 0, 1], [S.same - .05, shSame, 0, 1],
  [S.sulfur - .05, shSulfur, 0, 1], [S.trad - .05, shTrad, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
