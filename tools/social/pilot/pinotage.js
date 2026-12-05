/* Reel "Pinotage: born in a garden" (Dec 2026) — uses kit.js, uses art.js. Abraham Izak Perold, Stellenbosch University's first professor
   of viticulture, crossed Pinot Noir with Cinsault (then called Hermitage in South Africa) in 1924 and planted the seeds in 1925, in his
   garden at the Welgevallen experimental farm; four seedlings; he left in 1927 and they were forgotten until lecturer Charlie Niehaus
   moved them to a nursery at Elsenburg; the first wine labelled Pinotage was the 1959 vintage (released 1961); bramble/red and black
   berries, soft tannins; South Africa's signature grape (WSET, "Polarising Pinotage: the famous South African grape re-examined", 2024;
   Decanter, "100 years of Pinotage"). No people are drawn; no producer's label is shown. */
'use strict';
kitScenes(['hook', 'cross', 'name', 'seeds', 'forgot', 'saved', 'first', 'taste', 'today', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-straw-hat-carrying-grape-basket.webp']]);
const T = {
  gia: wordT(LI('hook'), 'giardino', .4), per: wordT(LI('hook'), 'perso', .97),
  y25: wordT(LI('cross'), '1925', .05), stel: wordT(LI('cross'), 'stellenbosch', .35), sem: wordT(LI('cross'), 'semi', .6), inc: wordT(LI('cross'), 'incrocio', .7), ner: wordT(LI('cross'), 'nero', .85), cin: wordT(LI('cross'), 'cinsault', .97),
  ci2: wordT(LI('name'), 'cinsault', .2), her: wordT(LI('name'), 'hermitage', .45), pin: wordT(LI('name'), 'pinot', .6), piu: wordT(LI('name'), 'più', .7), pge: wordT(LI('name'), 'pinotage', .97),
  qua: wordT(LI('seeds'), 'quattro', .3), gi2: wordT(LI('seeds'), 'giardino', .9),
  lav: wordT(LI('forgot'), 'lavoro', .4), dim: wordT(LI('forgot'), 'dimenticate', .95),
  sal: wordT(LI('saved'), 'salvò', .1), nie: wordT(LI('saved'), 'niehaus', .45), tra: wordT(LI('saved'), 'trapiantò', .75), viv: wordT(LI('saved'), 'vivaio', .97),
  eti: wordT(LI('first'), 'etichetta', .7), y59: wordT(LI('first'), '1959', .97),
  fru: wordT(LI('taste'), 'frutti', .3), bos: wordT(LI('taste'), 'bosco', .45), tan: wordT(LI('taste'), 'tannini', .75),
  sim: wordT(LI('today'), 'simbolo', .6),
  p2: wordT(LI('pay'), 'salvato', .6),
};
const RED = ['#7a1a3a', '#3a0a1a'], SOIL = '#8a5a34';
/* ---------- drawings ---------- */
function bed(x, y, w, k) {   // a garden bed with a little picket fence behind it
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = '#e8dcc0'; for (let i = 0; i <= Math.floor(w / 60); i++) { const px = x - w / 2 + i * 60; rr(px - 12, y - 170, 24, 150, 6); c.fill(); c.beginPath(); c.moveTo(px - 12, y - 170); c.lineTo(px, y - 192); c.lineTo(px + 12, y - 170); c.fill(); }
  rr(x - w / 2 - 10, y - 140, w + 20, 16, 6); c.fill(); rr(x - w / 2 - 10, y - 80, w + 20, 16, 6); c.fill(); c.fillStyle = SOIL; rr(x - w / 2, y - 30, w, 90, 24); c.fill();
  c.fillStyle = 'rgba(60,35,15,.35)'; for (let i = 0; i < 18; i++) { c.beginPath(); c.arc(x - w / 2 + 30 + rnd(i) * (w - 60), y + rnd(i + 7) * 40, 5, 0, 7); c.fill(); } c.restore(); }
function sprout(x, y, s, g, t) {   // a seedling, g 0..1 how grown
  if (g <= 0) return; c.save(); c.translate(x, y); c.scale(s, s); const h = 30 + 110 * g; c.strokeStyle = '#5f8f2e'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(6 * Math.sin(t + x), -h / 2, 0, -h); c.stroke();
  c.fillStyle = '#7ab04a'; [[-1, .7], [1, .55], [-1, .35]].forEach(([d, f], i) => { if (g < .3 + i * .25) return; c.save(); c.translate(0, -h * f); c.rotate(d * .7); c.beginPath(); c.ellipse(d * 26, 0, 28, 13, 0, 0, 7); c.fill(); c.restore(); });
  c.fillStyle = '#7ab04a'; c.beginPath(); c.ellipse(-14, -h, 20, 10, -.6, 0, 7); c.fill(); c.beginPath(); c.ellipse(14, -h, 20, 10, .6, 0, 7); c.fill(); c.restore(); }
function weeds(x, y, w, g, t) { if (g <= 0) return; c.save(); c.strokeStyle = '#8aa04a'; c.lineCap = 'round'; for (let i = 0; i < 46; i++) { const px = x - w / 2 + rnd(i) * w, h = (60 + rnd(i + 3) * 200) * g; c.lineWidth = 6 + rnd(i + 9) * 4;
  c.beginPath(); c.moveTo(px, y); c.quadraticCurveTo(px + (rnd(i + 5) - .5) * 60 + Math.sin(t + i) * 6, y - h / 2, px + (rnd(i + 2) - .5) * 80, y - h); c.stroke(); } c.restore(); }
function cobweb(x, y, r, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k) * .7; c.strokeStyle = '#a89a86'; c.lineWidth = 3; c.translate(x, y); const A = (i) => Math.PI / 2 + i / 5 * Math.PI / 2;   // a web in a top-right corner
  for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(A(i)) * r, Math.sin(A(i)) * r); c.stroke(); }
  for (let j = 1; j <= 4; j++) { c.beginPath(); for (let i = 0; i < 6; i++) { const rr2 = r * j / 4.5; c.lineTo(Math.cos(A(i)) * rr2, Math.sin(A(i)) * rr2); } c.stroke(); } c.restore(); }
function potS(x, y, s, k, g, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#c0663a'; c.beginPath(); c.moveTo(-90, -40); c.lineTo(90, -40); c.lineTo(70, 110); c.lineTo(-70, 110); c.closePath(); c.fill();
  c.fillStyle = '#d4784a'; rr(-104, -66, 208, 40, 10); c.fill(); c.fillStyle = SOIL; rr(-86, -58, 172, 18, 8); c.fill(); c.restore(); sprout(x, y - 56 * z, z * 1.1, g, t); }
function trowel(x, y, s, k, rot) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#9aa4ac'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-50, -70, 0, -170); c.quadraticCurveTo(50, -70, 0, 0); c.fill();
  c.fillStyle = '#6a747c'; rr(-6, -4, 12, 50, 4); c.fill(); c.fillStyle = '#8a5a30'; rr(-16, 40, 32, 110, 14); c.fill(); c.restore(); }
function greenhouse(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = 'rgba(200,230,236,.55)'; c.strokeStyle = '#8aa0a8'; c.lineWidth = 8;
  c.beginPath(); c.moveTo(-220, 160); c.lineTo(-220, -40); c.lineTo(0, -190); c.lineTo(220, -40); c.lineTo(220, 160); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-220, -40); c.lineTo(220, -40); c.moveTo(-73, -140); c.lineTo(-73, 160); c.moveTo(73, -140); c.lineTo(73, 160); c.stroke(); c.restore(); }
function parts(list, x, y, size) {   // a word drawn in coloured pieces, centred: [[text, colour], ...]
  c.save(); c.font = `800 ${size}px Fraunces`; const ws = list.map(([s]) => c.measureText(s).width), tot = ws.reduce((a, b) => a + b, 0); let px = x - tot / 2;
  list.forEach(([s, col], i) => { c.fillStyle = col; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(s, px, y); px += ws[i]; }); c.restore(); }
function tableMtn(k, t) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const g = c.createLinearGradient(0, 600, 0, 1450); g.addColorStop(0, '#cfe4ee'); g.addColorStop(1, '#f4ecd2'); c.fillStyle = g; c.beginPath(); rr(80, 600, 920, 860, 40); c.fill();
  c.save(); c.beginPath(); rr(80, 600, 920, 860, 40); c.clip(); c.fillStyle = '#8a8a96'; c.beginPath(); c.moveTo(80, 1100); c.lineTo(200, 900); c.lineTo(300, 800); c.lineTo(760, 790); c.lineTo(850, 880); c.lineTo(1000, 1050); c.lineTo(1000, 1460); c.lineTo(80, 1460); c.closePath(); c.fill();
  c.fillStyle = '#8fae5a'; c.beginPath(); c.moveTo(80, 1150); c.quadraticCurveTo(540, 1020, 1000, 1140); c.lineTo(1000, 1460); c.lineTo(80, 1460); c.closePath(); c.fill(); c.fillStyle = '#4f7a2a';
  for (let r = 0; r < 5; r++) for (let i = 0; i < 16; i++) { c.beginPath(); c.arc(110 + i * 56 + (r % 2) * 20, 1190 + r * 52, 9, 0, 7); c.fill(); } c.restore(); c.restore(); }
function bunch(x, y, s, k, col, t, n = 3) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * Math.min(k, 1.05), s * Math.min(k, 1.05)); grapes(0, 0, 1, col, Math.sin(t + n) * .04, n); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .1); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); bed(540, 1250, 760, pop(t, .4, .5)); [300, 460, 620, 780].forEach((x, i) => sprout(x, 1235, 1, seg(t, T.gia - .6 + i * .12, T.gia + .6 + i * .12), t)); }
function shCross(t) { bgPaper(t, .1); calendarPage(250, 640, .55, pop(t, T.y25 - .3, .45), '1925', ''); tag(TX.sa, 690, 600, pop(t, T.stel - .3, .45), true, 40);
  const pk = pop(t, T.ner - .5, .45), ck = pop(t, T.cin - .5, .45); bunch(280, 1060, .85, pk, GR.black, t, 2); tag(TX.pn, 280, 1260, pk, false, 38); bunch(800, 1060, .95, ck, GR.red, t, 4); tag(TX.cin, 800, 1260, ck, false, 38);
  const xk = pop(t, T.inc - .3, .45); if (xk > 0) { c.save(); c.globalAlpha = Math.min(1, xk); txt('×', 540, 1050, 150, { serif: true, w: 800, col: K.wine }); c.restore(); }
  const sk = pop(t, T.sem - .3, .45); if (sk > 0) for (let i = 0; i < 4; i++) { c.save(); c.translate(450 + i * 60, 1380); c.rotate(.4 + i); c.fillStyle = '#8a5a2a'; c.beginPath(); c.ellipse(0, 0, 14 * Math.min(sk, 1.05), 8 * Math.min(sk, 1.05), 0, 0, 7); c.fill(); c.restore(); } }
function shName(t) { bgPaper(t, .1); const hk = seg(t, T.her - .4, T.her + .1); bunch(540, 1250, .95, pop(t, S.name + .05, .45) * (1 - seg(t, T.pin - .5, T.pin)), GR.red, t, 4); tag(TX.cin, 540, 560, pop(t, S.name + .05, .45) * (1 - hk), false, 46); tag(TX.herm, 540, 560, hk, true, 46);
  const pk = pop(t, T.pin - .3, .45); if (pk > 0) { c.save(); c.globalAlpha = Math.min(1, pk); const u = seg(t, T.pge - .6, T.pge + .1);
    parts([['Pinot', K.wine], [' + ', K.bronze], ['Hermit', `rgba(122,83,32,${1 - .75 * u})`], ['age', K.wine]], 540, 900, 92); c.restore(); }
  const fk = pop(t, T.pge - .35, .45); if (fk > 0) { c.save(); c.translate(540, 1180); const z = Math.min(fk, 1.05); c.scale(z, z); txt('Pinotage', 0, 0, 140, { serif: true, w: 800, col: K.wine }); c.restore(); sparkle(540, 1180, seg(t, T.pge - .2, T.pge + .6), 12, 120); } }
function shSeeds(t) { bgPaper(t, .1); bed(540, 1250, 760, 1); [300, 460, 620, 780].forEach((x, i) => sprout(x, 1235, 1.4, seg(t, S.seeds + .1 + i * .25, S.seeds + 1.2 + i * .25), t)); tag(TX.four, 540, 560, pop(t, T.qua - .3, .45), true, 50); }
function shForgot(t) { bgPaper(t, .12); bed(540, 1250, 760, 1); [300, 460, 620, 780].forEach((x) => sprout(x, 1235, 1.4, 1, t)); weeds(540, 1240, 760, seg(t, T.lav - .5, T.dim), t); cobweb(1000, 280, 230, seg(t, T.lav, T.dim));
  tag(TX.forgot, 540, 560, pop(t, T.dim - .4, .45), true, 50); }
function shSaved(t) { bgPaper(t, .1); const mv = io(seg(t, T.tra - .3, T.viv)); greenhouse(780, 1150, 1.05, pop(t, T.viv - .7, .45)); trowel(300, 1100, 1, pop(t, T.sal - .4, .45) * (1 - mv), -.5 + .2 * Math.sin(t * 3));
  potS(lerp(330, 780, mv), lerp(1240, 1220, mv), lerp(1, .85, mv), pop(t, T.nie - .4, .45), 1, t); tag(TX.saved, 540, 560, pop(t, T.sal - .2, .45), true, 50); }
function shFirst(t) { bgPaper(t, .12); const bk = pop(t, S.first + .05, .45); bottleB(540, 1080, 1.5, bk, { glass: '#2a2a22', capsule: '#7a1428' }); if (bk > 0) { c.save(); c.translate(540, 1080); const z = 1.5 * Math.min(bk, 1.05); c.scale(z, z); c.fillStyle = '#f6ecd4'; rr(-58, 4, 116, 104, 6); c.fill(); fitTxt('Pinotage', 0, 36, 22, 100, { serif: true, w: 800, col: K.wine }); fitTxt('1959', 0, 74, 30, 100, { serif: true, w: 800, col: K.ink }); c.restore(); }
  tag(TX.y1959, 540, 520, pop(t, T.y59 - .3, .45), true, 60); }
function shTaste(t) { bgPaper(t, .1); glass(300, 1250, 1.05, RED[0], RED[1], .65, t); [['blackberry', 780, 640, T.fru], ['blackcurrant', 780, 940, T.bos - .1], ['cherry', 780, 1240, T.bos + .1]].forEach(([k, x, y, a]) => aromaDisc(k, x, y, pop(t, a - .4, .45), null, { r: 100 }));
  tag(TX.berries, 300, 560, pop(t, T.bos - .3, .45), true, 42); tag(TX.soft, 300, 650, pop(t, T.tan - .3, .45), false, 38); }
function shToday(t) { bgPaper(t, .1); tableMtn(pop(t, S.today + .05, .5), t); bunch(800, 1000, .7, pop(t, S.today + .4, .45), GR.red, t, 3); tag(TX.symbol, 540, 500, pop(t, T.sim - .3, .45), true, 42); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1a1410'); g.addColorStop(1, '#3a2218'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); potS(540, 1360, 1.3, 1, 1, t); bunch(780, 1180, .6, 1, GR.red, t, 3); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.cross - .05, shCross, 0, 1], [S.name - .05, shName, 0, 1], [S.seeds - .05, shSeeds, 0, 1], [S.forgot - .05, shForgot, 0, 1], [S.saved - .05, shSaved, 0, 1],
  [S.first - .05, shFirst, 0, 1], [S.taste - .05, shTaste, 0, 1], [S.today - .05, shToday, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
