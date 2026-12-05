/* Reel "Ripasso: the wine that passes twice" (Dec 2026) — uses kit.js, uses art.js. Valpolicella Ripasso: a finished Valpolicella is combined
   with the drained but still fermenting skins left over from Amarone or Recioto; DOC since 2010; 45-95% Corvina and/or Corvinone, 5-30%
   Rondinella; at least 12.5% vol (13% Superiore) (Italian Wine Central, "Valpolicella Ripasso DOC"). The name means "re-pass"; the
   refermentation gives more alcohol, phenolics and extract than a basic Valpolicella; it suits winter dishes, meat, cold cuts and
   medium-aged cheese (Consorzio Valpolicella, "Valpolicella Ripasso DOC"). Map from Natural Earth (public domain); everything else is drawn. */
'use strict';
kitScenes(['hook', 'name', 'how', 'ferm', 'more', 'doc', 'grapes', 'alc', 'food', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-pressing-grapes-in-basket-press.webp'], ['map', 'tools/social/pilot/ripassomap.js']]);
let RM = null; KIT.after = () => { RM = mapP(window.RIPASSOMAP); };
const T = {
  vpl: wordT(LI('hook'), 'valpolicella', .35), fer: wordT(LI('hook'), 'fermenta', .55), due: wordT(LI('hook'), 'due', .7), rip: wordT(LI('hook'), 'ripasso', .97),
  rpr: wordT(LI('name'), 'ripassare', .35), rpt: wordT(LI('name'), 'ripassato', .7), vin: wordT(LI('name'), 'vinacce', .97),
  fin: wordT(LI('how'), 'finito', .25), ver: wordT(LI('how'), 'versa', .4), buc: wordT(LI('how'), 'bucce', .55), ama: wordT(LI('how'), 'dallamarone', .75), rec: wordT(LI('how'), 'recioto', .97),
  frm: wordT(LI('ferm'), 'fermentando', .5), rpa: wordT(LI('ferm'), 'riparte', .97),
  alc: wordT(LI('more'), 'alcol', .25), est: wordT(LI('more'), 'estratto', .4), str: wordT(LI('more'), 'struttura', .6),
  y10: wordT(LI('doc'), '2010', .9),
  cor: wordT(LI('grapes'), 'corvina', .55), crn: wordT(LI('grapes'), 'corvinone', .7), ron: wordT(LI('grapes'), 'rondinella', .97),
  p12: wordT(LI('alc'), '125', .3), p13: wordT(LI('alc'), '13', .7),
  pia: wordT(LI('food'), 'piatti', .2), car: wordT(LI('food'), 'carni', .4), sal: wordT(LI('food'), 'salumi', .55), frg: wordT(LI('food'), 'formaggi', .75),
  p2: wordT(LI('pay'), 'che', .5),
};
const VAL = ['#9a1a3a', '#4a0818'], RIP = ['#6a0a26', '#22020c'], VGR = ['#3a1440', '#12041a'];
/* ---------- drawings ---------- */
function vbunch(x, y, s, k, t, n = 3) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(0, 0, 1, VGR, Math.sin(t * .8 + n) * .03, n); c.restore(); }
function loop(x, y, r, k, t) {   // two turns of an arrow: the wine passes twice
  if (k <= 0) return; c.save(); c.translate(x, y); c.strokeStyle = K.gold; c.lineWidth = 12; c.lineCap = 'round'; const u = Math.min(1, k) * 2 * 6.283 * .92;
  c.beginPath(); for (let a = 0; a <= u; a += .05) { const rr2 = r * (1 - a / 20); c.lineTo(Math.cos(a - 1.57) * rr2, Math.sin(a - 1.57) * rr2); } c.stroke(); c.restore(); }
function vat(x, y, s, k, t, o = {}) {   // a vat of dark skins; o.wine (0-1) = how much wine covers them, o.fizz = fermentation bubbles
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#8a6a3a'; rr(-230, -150, 460, 320, 26); c.fill(); c.fillStyle = '#4a2a2a'; rr(-210, -110, 420, 260, 18); c.fill();
  for (let i = 0; i < 26; i++) { c.fillStyle = i % 2 ? '#2a0a1a' : '#4a1430'; c.beginPath(); c.ellipse(-190 + rnd(i) * 380, -60 + rnd(i + 5) * 190 + Math.sin(t * 2 + i) * 3, 17, 10, rnd(i + 2) * 3, 0, 7); c.fill(); }
  const w = o.wine || 0; if (w > 0) { c.save(); c.globalAlpha = .82; c.fillStyle = VAL[0]; rr(-210, 150 - 260 * w, 420, 260 * w, 18); c.fill(); c.restore(); }
  if (o.fizz) for (let i = 0; i < 16; i++) { const ph = (t * .7 + rnd(i)) % 1; c.fillStyle = `rgba(255,230,230,${.75 * o.fizz})`; c.beginPath(); c.arc(-190 + rnd(i + 4) * 380, 130 - ph * 230, 5 + rnd(i + 9) * 6, 0, 7); c.fill(); }
  c.restore(); }
function pourStream(x1, y1, x2, y2, k, col) { if (k <= 0) return; c.save(); c.strokeStyle = col; c.lineWidth = 18; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo(x2, y1, x2, lerp(y1, y2, Math.min(1, k))); c.stroke(); c.restore(); }
function card(x, y, lab, k, t, hot = false, n = 3) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 18; c.fillStyle = hot ? K.wine : K.foam; rr(-150, -125, 300, 250, 26); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = K.gold; c.lineWidth = 4; c.stroke(); grapes(0, -30, .32, VGR, 0, n); fitTxt(lab, 0, 84, 38, 260, { serif: true, w: 800, col: hot ? K.foam : K.wine }); c.restore(); }
function pairBar(x, y, lab, a, b, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); txt(lab, x, y - 50, 36, { w: 800, col: K.bronze }); c.fillStyle = 'rgba(122,83,32,.12)'; rr(x - 60, y, 50, 360, 25); c.fill(); rr(x + 10, y, 50, 360, 25); c.fill();
  c.fillStyle = VAL[0]; rr(x - 60, y + 360 - 360 * a, 50, 360 * a, 25); c.fill(); c.fillStyle = RIP[0]; const hb = 360 * b; if (hb > 0) { rr(x + 10, y + 360 - hb, 50, Math.max(50, hb), 25); c.fill(); } c.restore(); }
function steak(x, y, r) { c.save(); c.fillStyle = '#a8402a'; c.beginPath(); c.ellipse(x, y, r * .6, r * .42, -.3, 0, 7); c.fill(); c.strokeStyle = '#f0e0c0'; c.lineWidth = r * .08; c.beginPath(); c.ellipse(x, y, r * .6, r * .42, -.3, 0, 7); c.stroke(); c.strokeStyle = 'rgba(60,20,10,.6)'; c.lineWidth = 5; [-.25, 0, .25].forEach((d) => { c.beginPath(); c.moveTo(x - r * .3, y + d * r); c.lineTo(x + r * .3, y + d * r - r * .15); c.stroke(); }); c.restore(); }
function salami(x, y, r) { [[-.2, -.1], [.22, .12]].forEach(([a, b]) => { c.fillStyle = '#b8485a'; c.beginPath(); c.arc(x + a * r, y + b * r, r * .32, 0, 7); c.fill(); c.fillStyle = '#f4dcd0'; for (let i = 0; i < 7; i++) { c.beginPath(); c.arc(x + a * r + (rnd(i) - .5) * r * .4, y + b * r + (rnd(i + 3) - .5) * r * .4, r * .04, 0, 7); c.fill(); } }); }
function cheeseW(x, y, r) { c.save(); c.fillStyle = '#f0d890'; c.beginPath(); c.moveTo(x - r * .55, y + r * .3); c.lineTo(x + r * .55, y + r * .3); c.lineTo(x + r * .45, y - r * .3); c.closePath(); c.fill(); c.fillStyle = '#c8a050'; c.fillRect(x - r * .55, y + r * .3, r * 1.1, r * .12); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 100); glass(540, 1180, .95 * Math.min(1.05, pop(t, .35, .5)), RIP[0], RIP[1], .6, t); loop(540, 1060, 260, seg(t, T.fer - .3, T.due + .3), t);
  const k = pop(t, T.due - .3, .45); if (k > 0) { c.save(); c.translate(860, 760); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); txt('2×', 0, 0, 120, { serif: true, w: 800, col: K.wine }); c.restore(); } }
function shName(t) { bgPaper(t, .12); vat(540, 1150, 1.05, pop(t, S.name + .05, .45), t, { wine: .55 * io(seg(t, T.rpt - .3, T.vin + .2)) }); pourStream(250, 720, 470, 1040, seg(t, T.rpt - .4, T.rpt + .2), VAL[0]);
  tag(TX.name, 540, 470, pop(t, S.name + .15, .45), true, 50); tag('vinacce', 540, 1440, pop(t, T.vin - .35, .45), false, 38); }
function shHow(t) { bgPaper(t, .12); bottleB(230, 1060, .9, pop(t, S.how + .05, .45), { glass: '#2a0a14', label: '#f2e6c8', band: K.wine }); tag(TX.vp, 230, 1360, pop(t, S.how + .15, .45), false, 34);
  const kv = seg(t, T.ver - .3, T.ver + .4); if (kv > 0) arrowLine(380, 1060, lerp(380, 520, kv), 1060, 1, K.gold, 10); vat(760, 1080, .72, pop(t, T.buc - .4, .45), t, {});
  tag(TX.pom, 760, 1320, pop(t, T.ama - .35, .45), true, 32); }
function shFerm(t) { bgPaper(t, .12); vat(540, 1100, 1.1, pop(t, S.ferm + .05, .45), t, { wine: .7, fizz: io(seg(t, T.frm - .5, T.frm + .2)) }); tag(TX.ferm, 540, 470, pop(t, T.rpa - .45, .45), true, 48); }
function shMore(t) { bgPaper(t, .1); [['alcol', T.alc, .55, .72], ['estratto', T.est, .5, .74], ['struttura', T.str, .48, .76]].forEach(([n, a, b0, b1], i) => pairBar(260 + i * 280, 860, n, b0, b1 * io(seg(t, a - .4, a + .2)), pop(t, S.more + .05 + i * .1, .45)));   // the tracks are there from the start, the Ripasso bar grows at its word
  const kl = pop(t, S.more + .1, .45); if (kl > 0) { disc(170, 1340, 16 * Math.min(1, kl), { fill: VAL[0] }); disc(640, 1340, 16 * Math.min(1, kl), { fill: RIP[0] }); }   // the legend: light bar = Valpolicella, dark bar = Ripasso
  tag('Valpolicella', 330, 1340, kl, false, 32); tag(TX.a1, 760, 1340, pop(t, S.more + .2, .45), true, 32); tag(TX.more, 540, 470, pop(t, T.alc - .3, .45), true, 36); }
function shDoc(t) { sea(false); if (!RM) return; const M = RM.vp, s = 1.0, cx = 500, cy = 378;
  drawMap(M, s, cx, cy, [['ITA', K.land, '#8a6a3a', 2], ...['Trento', 'Vicenza', 'Brescia', 'Mantova'].map((p) => ['ITA/' + p, K.land2, 'rgba(138,106,58,.5)', 1.5]), ['ITA/Verona', 'rgba(201,166,70,.25)', K.wine, 2]]);
  c.save(); cam(cx, cy, s); riverLine(M.riv.Adige || [], 1, s, 7); c.globalAlpha = .4; c.fillStyle = K.wine; c.beginPath(); c.ellipse(430, 360, 130, 70, -.1, 0, 7); c.fill(); c.restore();
  [['negrar', 'Negrar'], ['fumane', 'Fumane'], ['marano', 'Marano']].forEach(([p, n], i) => { const [x, y] = mapAt(M, p, s, cx, cy), k = pop(t, S.doc + .1 + i * .12, .45); if (k > 0) { disc(x, y, 9, { fill: K.bronze }); tag(n, x + (i === 1 ? -70 : 70), y + (i === 2 ? -30 : 10), k, false, 28); } });
  const [vx, vy] = mapAt(M, 'verona', s, cx, cy); pin(vx, vy, 1); tag('Verona', vx + 10, vy - 92, 1, true, 32); stamp('DOC 2010', 540, 560, pop(t, T.y10 - .35, .4), .06, K.wine);
  tag(TX.vp, 540, 1470, pop(t, S.doc + .15, .45), true, 46); vignette(); }
function shGrapes(t) { bgPaper(t, .1); card(195, 1000, 'Corvina', pop(t, T.cor - .35, .45), t, true, 4); card(540, 1000, 'Corvinone', pop(t, T.crn - .35, .45), t, true, 3); card(885, 1000, 'Rondinella', pop(t, T.ron - .35, .45), t, false, 2);
  tag(TX.grapes, 540, 1300, pop(t, S.grapes + .1, .45), false, 34); vbunch(540, 620, .6, pop(t, S.grapes + .05, .45), t, 3); }
function shAlc(t) { bgPaper(t, .12); glass(300, 1150, 1.0 * Math.min(1.05, pop(t, S.alc + .05, .45)), RIP[0], RIP[1], .6, t); const u = io(seg(t, T.p12 - .4, T.p12 + .3)) * 12.5 + io(seg(t, T.p13 - .4, T.p13 + .2)) * .5;
  const f = (v) => 520 + 440 * Math.max(0, v - 10) / 4;   // the bar runs from 10% to 14%, so 12.5 and 13 sit apart
  c.save(); c.globalAlpha = Math.min(1, pop(t, S.alc + .1, .45)); c.fillStyle = 'rgba(122,83,32,.15)'; rr(520, 1010, 440, 72, 36); c.fill(); c.fillStyle = K.wine; rr(520, 1010, Math.max(72, f(u) - 520), 72, 36); c.fill();
  c.fillStyle = K.bronze; c.fillRect(f(12.5) - 2, 1090, 4, 20); txt('12,5%', f(12.5), 1146, 34, { w: 800, col: K.bronze }); c.fillRect(f(13) - 2, 972, 4, 20); txt('13% Superiore', f(13), 950, 30, { w: 800, col: K.wine }); c.restore();
  tag(TX.alc, 540, 470, pop(t, T.p12 - .3, .45), true, 40); }
function shFood(t) { bgPaper(t, .1); glass(540, 1240, .8 * Math.min(1.05, pop(t, S.food + .05, .45)), RIP[0], RIP[1], .6, t); aromaDisc(steak, 260, 760, pop(t, T.car - .45, .45), null, { r: 105 });
  aromaDisc(salami, 540, 640, pop(t, T.sal - .45, .45), null, { r: 105 }); aromaDisc(cheeseW, 820, 760, pop(t, T.frg - .45, .45), null, { r: 105 }); tag(TX.food, 540, 470, pop(t, T.pia - .2, .45), true, 42); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(540, 1250, .95, RIP[0], RIP[1], .6, t); loop(540, 1130, 240, 1, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.name - .05, shName, 0, 1], [S.how - .05, shHow, 0, 1], [S.ferm - .05, shFerm, 0, 1], [S.more - .05, shMore, 0, 1], [S.doc - .05, shDoc, 0, 0],
  [S.grapes - .05, shGrapes, 0, 1], [S.alc - .05, shAlc, 0, 1], [S.food - .05, shFood, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
