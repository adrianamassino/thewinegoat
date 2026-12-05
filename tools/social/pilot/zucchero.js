/* Reel "Sugar in wine? In Italy, no" (Dec 2026) — uses kit.js, uses art.js. Chaptalisation is named after the French chemist Jean-Antoine
   Chaptal, who advocated it from 1801 in Napoleon's service; the sugar added to the must is fermented into alcohol, it is not meant to make
   the wine sweet (Wikipedia, "Chaptalization"). EU rules (Reg. 1308/2013, Annex VIII, Part I): the natural alcoholic strength may be raised by
   at most 3% vol in wine-growing zone A, 2% in zone B, 1.5% in zones C; sucrose may be added only by dry sugaring, and not in the vineyards of
   Italy, Greece, Spain, Cyprus and Portugal (nor, save by exception, in some southern French departments), where concentrated grape must is
   used instead; Germany bans enrichment for Prädikatswein; chaptalisation is prohibited in Australia, California, Argentina and South Africa
   (Wikipedia). Maps from Natural Earth (public domain); everything else is drawn. */
'use strict';
kitScenes(['hook', 'name', 'when', 'purpose', 'why', 'zones', 'italy', 'germany', 'world', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-with-glasses-and-pencil-on-wine-books.webp'], ['map', 'tools/social/pilot/zuccheromap.js']]);
let ZM = null; KIT.after = () => { ZM = mapP(window.ZUCCHEROMAP); };
const T = {
  zuc: wordT(LI('hook'), 'zucchero', .25), eur: wordT(LI('hook'), 'deuropa', .6), si: wordT(LI('hook'), 'sì', .7), ita: wordT(LI('hook'), 'italia', .9), no: wordT(LI('hook'), 'no', .97),
  zz: wordT(LI('name'), 'zuccheraggio', .2), cha: wordT(LI('name'), 'chaptalisation', .45), chi: wordT(LI('name'), 'chimico', .6), cht: wordT(LI('name'), 'chaptal', .97),
  y01: wordT(LI('when'), '1801', .25), nap: wordT(LI('when'), 'napoleone', .97),
  mos: wordT(LI('purpose'), 'mosto', .2), fer: wordT(LI('purpose'), 'fermentazione', .45), alc: wordT(LI('purpose'), 'alcol', .65), dol: wordT(LI('purpose'), 'dolce', .97),
  fre: wordT(LI('why'), 'freddi', .2), mat: wordT(LI('why'), 'matura', .5), leg: wordT(LI('why'), 'leggero', .97),
  cli: wordT(LI('zones'), 'clima', .25), fr2: wordT(LI('zones'), 'fredde', .4), g3: wordT(LI('zones'), '3', .7), cal: wordT(LI('zones'), 'calde', .9), g15: wordT(LI('zones'), '15', .97),
  it2: wordT(LI('italy'), 'italia', .08), spa: wordT(LI('italy'), 'spagna', .15), por: wordT(LI('italy'), 'portogallo', .22), gre: wordT(LI('italy'), 'grecia', .3), usa: wordT(LI('italy'), 'usare', .55), con: wordT(LI('italy'), 'concentrato', .97),
  ger: wordT(LI('germany'), 'germania', .15), pre: wordT(LI('germany'), 'pregiati', .4), prd: wordT(LI('germany'), 'prädikatswein', .6), arr: wordT(LI('germany'), 'arricchire', .97),
  vie: wordT(LI('world'), 'vietato', .3), aus: wordT(LI('world'), 'australia', .55), ca2: wordT(LI('world'), 'california', .7), arg: wordT(LI('world'), 'argentina', .85), saf: wordT(LI('world'), 'sudafrica', .97),
  p2: wordT(LI('pay'), 'ma', .5),
};
const MUST = ['#c9b25a', '#8a6a1e'], RED = ['#7a1430', '#2a0610'], PALE = ['#e8a0a8', '#a8505e'];
/* ---------- drawings ---------- */
function cube(x, y, s, rot = 0, a = 1) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = '#fffdf8'; c.strokeStyle = 'rgba(150,130,100,.6)'; c.lineWidth = 3; rr(-30, -30, 60, 60, 9); c.fill(); c.stroke();
  c.fillStyle = 'rgba(200,190,170,.35)'; for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(-18 + (i % 3) * 18, -18 + Math.floor(i / 3) * 18, 3, 0, 7); c.fill(); } c.restore(); }
function yeastC(x, y, r, k, t, i = 0) {   // a yeast cell with a bud, gently pulsing
  if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05) * (1 + .05 * Math.sin(t * 5 + i)); c.scale(z, z); c.shadowColor = 'rgba(60,40,10,.3)'; c.shadowBlur = 12; c.fillStyle = '#e9bd5a'; c.strokeStyle = '#8a5a14'; c.lineWidth = r * .14;
  c.beginPath(); c.arc(r * .8, -r * .62, r * .42, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.stroke(); c.shadowColor = 'transparent'; c.fillStyle = 'rgba(138,90,20,.35)'; [[.2, .25, .16], [-.3, .2, .12], [.1, -.25, .1]].forEach(([a, b, q]) => { c.beginPath(); c.arc(a * r, b * r, q * r, 0, 7); c.fill(); });
  c.fillStyle = 'rgba(255,255,255,.6)'; c.beginPath(); c.arc(-r * .4, -r * .42, r * .2, 0, 7); c.fill(); c.restore(); }
function flask(x, y, s, k) {   // a chemist's flask
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = 'rgba(220,235,245,.55)'; c.strokeStyle = '#5a6a78'; c.lineWidth = 7;
  c.beginPath(); c.moveTo(-26, -150); c.lineTo(-26, -60); c.lineTo(-110, 90); c.quadraticCurveTo(-120, 120, -86, 120); c.lineTo(86, 120); c.quadraticCurveTo(120, 120, 110, 90); c.lineTo(26, -60); c.lineTo(26, -150); c.closePath(); c.fill(); c.stroke();
  c.save(); c.clip(); c.fillStyle = 'rgba(201,178,90,.75)'; c.fillRect(-130, 30, 260, 100); c.restore(); c.fillStyle = '#5a6a78'; rr(-38, -168, 76, 22, 8); c.fill(); c.restore(); }
function bicorne(x, y, s, k) {   // a black two-pointed hat with a tricolour cockade (an object, no person)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(20,10,5,.35)'; c.shadowBlur = 20; c.fillStyle = '#1e1a1c';
  c.beginPath(); c.moveTo(-260, 40); c.quadraticCurveTo(-120, -170, 0, -150); c.quadraticCurveTo(120, -170, 260, 40); c.quadraticCurveTo(0, -10, -260, 40); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = '#c9a646'; c.lineWidth = 6; c.beginPath(); c.moveTo(-240, 30); c.quadraticCurveTo(0, -18, 240, 30); c.stroke();
  [['#2b4a9b', 34], ['#fff', 24], ['#c8303f', 13]].forEach(([col, r]) => { c.fillStyle = col; c.beginPath(); c.arc(40, -60, r, 0, 7); c.fill(); }); c.restore(); }
function mustJar(x, y, s, k) {   // a jar of concentrated grape must: thick golden-brown syrup
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.35)'; c.shadowBlur = 22; c.fillStyle = 'rgba(235,240,245,.6)'; rr(-110, -130, 220, 260, 40); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = 'rgba(120,130,140,.7)'; c.lineWidth = 6; c.stroke(); c.save(); rr(-104, -124, 208, 248, 36); c.clip(); const g = c.createLinearGradient(0, -60, 0, 130); g.addColorStop(0, '#b8862b'); g.addColorStop(1, '#6a3a12'); c.fillStyle = g; c.fillRect(-110, -50, 220, 190); c.restore();
  c.fillStyle = '#7a5320'; rr(-96, -160, 192, 40, 12); c.fill(); c.fillStyle = K.foam; rr(-70, -20, 140, 80, 12); c.fill(); grapes(0, 22, .22, GR.red, 0, 2); c.restore(); }
function bar(x, y, w, v, k, col, lab, icon) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x, y - 40, w, 80, 40); c.fill(); c.fillStyle = col; rr(x, y - 40, Math.max(80, w * v), 80, 40); c.fill(); c.restore(); if (lab) tag(lab, x + w / 2, y + 84, k, false, 36); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 100); glass(540, 1240, 1.05 * Math.min(1.05, pop(t, .3, .5)), RED[0], RED[1], .6, t);
  for (let i = 0; i < 4; i++) { const ph = seg(t, T.zuc - .4 + i * .2, T.zuc + .5 + i * .2); if (ph <= 0 || ph >= 1) continue; cube(500 + (i % 2) * 70, lerp(620, 1080, ph * ph), .8, i + ph * 2, 1 - seg(ph, .85, 1)); }
  const k = pop(t, T.ita - .3, .45); if (k > 0) { flagIT(830, 1520, 170, k); noEntry(830, 1520, 110, pop(t, T.no - .1, .4)); } }
function shName(t) { bgPaper(t, .12); const k1 = pop(t, T.zz - .3, .45), k2 = pop(t, T.cha - .3, .45);
  if (k1 > 0) { c.save(); c.translate(540, 560); c.scale(Math.min(k1, 1.05), Math.min(k1, 1.05)); txt(TX.w1, 0, 0, 108, { serif: true, w: 800, col: K.wine }); c.restore(); }
  if (k2 > 0) { c.save(); c.translate(540, 720); c.scale(Math.min(k2, 1.05), Math.min(k2, 1.05)); txt(TX.w2, 0, 0, 84, { serif: true, w: 800, col: K.bronze }); c.restore(); flagFR(540, 860, 120, k2); }
  flask(540, 1230, 1.1, pop(t, T.chi - .4, .45)); tag(TX.chaptal, 540, 1500, pop(t, T.cht - .4, .45), true, 46); }
function shWhen(t) { bgPaper(t, .12); calendarPage(540, 640, .85, pop(t, S.when + .05, .45), '1801', ''); bicorne(540, 1250, 1.2, pop(t, T.nap - .6, .45)); }
function shPurpose(t) { bgPaper(t, .1); tankS(380, 1150, 1.1, pop(t, S.purpose + .05, .45), t, { fill: MUST[0], level: 140 });
  for (let i = 0; i < 5; i++) { const ph = seg(t, S.purpose + .3 + i * .15, S.purpose + 1.1 + i * .15); if (ph > 0 && ph < 1) cube(330 + (i % 3) * 50, lerp(620, 900, ph), .6, i * 1.3, 1 - seg(ph, .8, 1)); }
  for (let i = 0; i < 4; i++) yeastC(740 + (i % 2) * 150, 820 + Math.floor(i / 2) * 150, 50, pop(t, T.fer - .4 + i * .1, .4), t, i);
  tag(TX.purpose, 800, 1130, pop(t, T.alc - .4, .45), true, 44); tag(TX.notsweet, 540, 1440, pop(t, T.dol - .5, .45), false, 40); }
function shWhy(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#cdd8de'); g.addColorStop(1, '#eef0ea'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  cloud(300, 560, 1.2, t); cloud(760, 480, 1, t + 3); for (let i = 0; i < 14; i++) { const ph = (t * .2 + rnd(i)) % 1; snowflake(80 + rnd(i + 2) * 920, lerp(560, 1700, ph), 10 + rnd(i + 5) * 10, .8); }
  thermoM(200, 1180, 1, pop(t, T.fre - .4, .45), .18, '#3a7ab8'); const k = pop(t, T.mat - .4, .45); if (k > 0) { c.save(); c.translate(540, 1040); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); grapes(0, 0, .8, ['#9ab86a', '#5a7a2a'], 0, 3); c.restore(); }
  glass(820, 1320, .7 * Math.min(1.05, pop(t, T.leg - .5, .45)), PALE[0], PALE[1], .4, t); tag(TX.why, 540, 380, pop(t, T.fre - .2, .45), true, 48); }
function shZones(t) { bgPaper(t, .1); thermoM(170, 1050, 1.1, pop(t, S.zones + .05, .45), lerp(.2, .85, io(seg(t, T.fr2, T.cal))), lerp(0, 1, seg(t, T.fr2, T.cal)) > .5 ? '#d9822b' : '#3a7ab8');
  snowflake(360, 780, 46, Math.min(1, pop(t, S.zones + .15, .45)), '#3a7ab8'); bar(330, 900, 620, io(seg(t, T.g3 - .3, T.g3 + .4)), pop(t, S.zones + .15, .45), '#3a7ab8', TX.zA);
  if (t > S.zones + .2) sun(380, 1220, 46 * Math.min(1, pop(t, S.zones + .3, .45)), t); bar(330, 1330, 620, .5 * io(seg(t, T.g15 - .3, T.g15 + .4)), pop(t, S.zones + .3, .45), '#d9822b', TX.zC);
  tag(TX.zones, 540, 470, pop(t, S.zones + .1, .45), true, 46); }
function shItaly(t) { sea(false); if (!ZM) return; const M = ZM.eu, s = .9, cx = 520, cy = 500, A = (a) => .15 + .45 * seg(t, a - .3, a);
  drawMap(M, s, cx, cy, [['land', K.land2, '#b49a6c', 1.2], ['ITA', `rgba(200,48,63,${A(T.it2)})`, '#8a2a2a', 2], ['ESP', `rgba(200,48,63,${A(T.spa)})`, '#8a2a2a', 2], ['PRT', `rgba(200,48,63,${A(T.por)})`, '#8a2a2a', 2],
    ['GRC', `rgba(200,48,63,${A(T.gre)})`, '#8a2a2a', 2], ['CYP', `rgba(200,48,63,${A(T.gre)})`, '#8a2a2a', 2]]);
  const k = pop(t, T.usa - .45, .45); if (k > 0) { cube(290, 1340, 1.5, -.1); noEntry(290, 1340, 90, k); } mustJar(740, 1310, .8, pop(t, T.con - .7, .45)); tag(TX.must, 740, 1478, pop(t, T.con - .4, .45), true, 34);
  tag(TX.italy, 540, 380, pop(t, T.it2 - .2, .45), true, 40); vignette(); }
function shGermany(t) { sea(false); if (!ZM) return; const M = ZM.eu, cm = camEase([[0, 520, 470, 1.0], [T.ger - .3, 520, 330, 2.0]], t), [cx, cy, s] = cm;
  drawMap(M, s, cx, cy, [['land', K.land2, '#b49a6c', 1.2], ['DEU', `rgba(201,166,70,${.2 + .5 * seg(t, T.ger - .3, T.ger)})`, K.bronze, 2.5]]);
  const k = pop(t, T.prd - .4, .45); if (k > 0) { c.save(); c.translate(540, 1380); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); c.fillStyle = K.foam; rr(-300, -70, 600, 140, 70); c.fill(); fitTxt(TX.germany, 0, 6, 64, 540, { serif: true, w: 800, col: K.wine }); c.restore(); }
  const ka = pop(t, T.arr - .5, .45); if (ka > 0) { cube(860, 1180, 1.2, .15); noEntry(860, 1180, 80, ka); } vignette(); }
function shWorld(t) { sea(false); if (!ZM) return; const M = ZM.wd, s = 1.0, cx = 500, cy = 400, A = (a) => .2 + .5 * seg(t, a - .3, a);
  drawMap(M, s, cx, cy, [['land', K.land2, '#b49a6c', 1.2], ['AUS', `rgba(200,48,63,${A(T.aus)})`, '#8a2a2a', 2], ['USA', `rgba(200,48,63,${.1 + .2 * seg(t, T.ca2 - .3, T.ca2)})`, '#8a2a2a', 1.5], ['ARG', `rgba(200,48,63,${A(T.arg)})`, '#8a2a2a', 2], ['ZAF', `rgba(200,48,63,${A(T.saf)})`, '#8a2a2a', 2]]);
  [['australia', T.aus], ['california', T.ca2], ['argentina', T.arg], ['sudafrica', T.saf]].forEach(([p, a]) => { const [x, y] = mapAt(M, p, s, cx, cy); pin(x, y, pop(t, a - .3, .45), '#a8202a'); });
  const k = pop(t, T.vie - .3, .45); if (k > 0) { cube(540, 1150, 1.5, -.12); noEntry(540, 1150, 90, k); } tag(TX.world, 540, 1360, pop(t, T.aus - .3, .45), true, 34); vignette(); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(540, 1250, .95, RED[0], RED[1], .6, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.name - .05, shName, 0, 1], [S.when - .05, shWhen, 0, 1], [S.purpose - .05, shPurpose, 0, 1], [S.why - .05, shWhy, 0, 1], [S.zones - .05, shZones, 0, 1],
  [S.italy - .05, shItaly, 0, 0], [S.germany - .05, shGermany, 0, 0], [S.world - .05, shWorld, 0, 0], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
