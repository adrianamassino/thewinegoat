/* Reel "Nero di Troia: a name from legend" (Dec 2026) — uses kit.js, uses art.js. The name probably comes from the town of Troia (province of
   Foggia), whose legendary founder was Diomedes, the Greek hero of the Trojan war; grown above all in northern Apulia, around Andria and
   Barletta; Castel del Monte, the octagonal 13th-century castle of Frederick II, UNESCO World Heritage since 1996; Castel del Monte Nero
   di Troia Riserva DOCG since 2011: at least 90% Nero di Troia, two years of ageing, one of them in wood; a late-ripening, thick-skinned,
   tannic grape (Wikipedia, "Uva di Troia"; wein.plus; the DOCG rules; winewithseth.com). Map from Natural Earth (public domain);
   everything else is drawn (the castle in plan, a wooden horse and a helmet: no people). */
'use strict';
kitScenes(['hook', 'town', 'legend', 'where', 'castle', 'docg', 'rules', 'grape', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-burgundy-hat-with-grape-basket.webp'], ['map', 'tools/social/pilot/nerotroiamap.js']]);
let NM = null; KIT.after = () => { NM = mapP(window.NEROTROIAMAP); };
const T = {
  epi: wordT(LI('hook'), 'epico', .65), tro: wordT(LI('hook'), 'troia', .95),
  prb: wordT(LI('town'), 'probabilmente', .3), tr2: wordT(LI('town'), 'troia', .5), fog: wordT(LI('town'), 'foggia', .95),
  leg: wordT(LI('legend'), 'leggenda', .2), dio: wordT(LI('legend'), 'diomede', .55), gue: wordT(LI('legend'), 'guerra', .85),
  nor: wordT(LI('where'), 'nord', .4), and: wordT(LI('where'), 'andria', .8), bar: wordT(LI('where'), 'barletta', .95),
  cas: wordT(LI('castle'), 'castel', .15), ott: wordT(LI('castle'), 'ottagonale', .45), y96: wordT(LI('castle'), '1996', .95),
  y11: wordT(LI('docg'), '2011', .15), ris: wordT(LI('docg'), 'riserva', .8), dcg: wordT(LI('docg'), 'docg', .95),
  p90: wordT(LI('rules'), '90', .25), inv: wordT(LI('rules'), 'invecchiare', .6), leg2: wordT(LI('rules'), 'legno', .95),
  tar: wordT(LI('grape'), 'tardiva', .3), buc: wordT(LI('grape'), 'buccia', .55), tan: wordT(LI('grape'), 'tannini', .95),
  p2: wordT(LI('pay'), 'nome', .55),
};
const DARK = ['#5a0a2a', '#1a0208'], NDT = ['#2e0e2a', '#0c020a'];
/* ---------- drawings ---------- */
function nbunch(x, y, s, k, t, n = 3) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(0, 0, 1, NDT, Math.sin(t * .8 + x) * .03, n); c.restore(); }
function horse(x, y, s, k, t) {   // a wooden horse on a wheeled platform; (x, y) is the middle of the platform
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); const wood = c.createLinearGradient(0, -420, 0, 0); wood.addColorStop(0, '#c08a4a'); wood.addColorStop(1, '#8a5a28');
  c.fillStyle = '#6a4220'; rr(-230, -30, 460, 44, 10); c.fill(); [-160, -50, 60, 170].forEach((wx) => { c.fillStyle = '#4a2e16'; c.beginPath(); c.arc(wx, 30, 34, 0, 7); c.fill(); c.fillStyle = '#a87a40'; c.beginPath(); c.arc(wx, 30, 12, 0, 7); c.fill(); });
  c.fillStyle = wood; [[-150, -170], [-90, -170], [90, -170], [150, -170]].forEach(([lx, ly]) => c.fillRect(lx - 16, ly, 32, 150));
  rr(-200, -320, 400, 170, 70); c.fill(); c.beginPath(); c.moveTo(110, -290); c.lineTo(170, -470); c.lineTo(250, -470); c.lineTo(230, -270); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(160, -470); c.quadraticCurveTo(190, -560, 260, -540); c.lineTo(330, -470); c.quadraticCurveTo(320, -430, 270, -440); c.lineTo(240, -430); c.closePath(); c.fill();
  c.fillStyle = '#5a3418'; c.beginPath(); c.moveTo(150, -470); c.quadraticCurveTo(110, -420, 120, -330); c.lineTo(150, -330); c.quadraticCurveTo(150, -420, 175, -470); c.fill();
  c.beginPath(); c.moveTo(-195, -280); c.quadraticCurveTo(-260, -250, -250, -150); c.lineTo(-232, -150); c.quadraticCurveTo(-236, -230, -190, -250); c.fill(); c.fillStyle = '#2a1608'; c.beginPath(); c.arc(270, -500, 9, 0, 7); c.fill();
  c.strokeStyle = 'rgba(70,40,15,.35)'; c.lineWidth = 3; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(-190, -300 + i * 32); c.lineTo(190, -300 + i * 32); c.stroke(); } c.restore(); }
function helmet(x, y, s, k) {   // a bronze Greek helmet with a red crest, in profile
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#b3262e'; c.beginPath(); c.moveTo(-170, -150); c.quadraticCurveTo(-40, -330, 170, -190); c.quadraticCurveTo(40, -250, -110, -130); c.closePath(); c.fill();
  const g = c.createLinearGradient(-160, -200, 160, 160); g.addColorStop(0, '#f0c870'); g.addColorStop(.5, '#c8902e'); g.addColorStop(1, '#8a5a16'); c.fillStyle = g; c.shadowColor = 'rgba(60,35,5,.35)'; c.shadowBlur = 22; c.shadowOffsetY = 8;
  c.beginPath(); c.moveTo(-150, 160); c.lineTo(-170, -20); c.quadraticCurveTo(-150, -190, 10, -190); c.quadraticCurveTo(170, -180, 170, 0); c.lineTo(150, 120); c.lineTo(60, 170); c.lineTo(60, 60); c.lineTo(110, 10); c.lineTo(20, 0); c.lineTo(-20, 60); c.lineTo(-40, 170); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = 'rgba(90,50,10,.6)'; c.lineWidth = 5; c.stroke(); c.fillStyle = 'rgba(255,240,200,.35)'; c.beginPath(); c.ellipse(-70, -110, 60, 22, -.4, 0, 7); c.fill(); c.restore(); }
function octoCastle(x, y, r, k) {   // the castle seen from above: an octagon with an octagonal tower at each corner and an octagonal courtyard
  if (k <= 0) return; const oct = (cx, cy, rr2, rot = Math.PI / 8) => { c.beginPath(); for (let i = 0; i < 8; i++) { const an = rot + i * Math.PI / 4; i ? c.lineTo(cx + Math.cos(an) * rr2, cy + Math.sin(an) * rr2) : c.moveTo(cx + Math.cos(an) * rr2, cy + Math.sin(an) * rr2); } c.closePath(); };
  c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.rotate(.05); c.shadowColor = 'rgba(60,40,15,.35)'; c.shadowBlur = 30; c.fillStyle = '#e6d2a6'; oct(0, 0, r); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = '#a8905e'; c.lineWidth = 8; c.stroke(); for (let i = 0; i < 8; i++) { const an = Math.PI / 8 + i * Math.PI / 4, tx = Math.cos(an) * r, ty = Math.sin(an) * r; c.fillStyle = '#d8c290'; oct(tx, ty, r * .2); c.fill(); c.stroke(); }
  c.fillStyle = '#b9d0a0'; oct(0, 0, r * .45); c.fill(); c.stroke(); c.strokeStyle = 'rgba(140,110,60,.4)'; c.lineWidth = 3; for (let i = 0; i < 8; i++) { const an = Math.PI / 8 + i * Math.PI / 4; c.beginPath(); c.moveTo(Math.cos(an) * r * .45, Math.sin(an) * r * .45); c.lineTo(Math.cos(an) * r, Math.sin(an) * r); c.stroke(); } c.restore(); }
function berrySection(x, y, r, k, ks) {   // a grape cut in half: a thick dark skin around the pulp, two seeds; ks lights up the skin
  if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = NDT[0]; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.fillStyle = '#e8d8c0'; c.beginPath(); c.arc(0, 0, r * .74, 0, 7); c.fill();
  if (ks > 0) { c.strokeStyle = `rgba(201,166,70,${ks})`; c.lineWidth = 8; c.setLineDash([16, 10]); c.beginPath(); c.arc(0, 0, r * .87, 0, 7); c.stroke(); c.setLineDash([]); }
  c.fillStyle = '#8a6a3a'; [[-.22, .05, .4], [.22, -.02, -.4]].forEach(([a, b, rot]) => { c.save(); c.translate(a * r, b * r); c.rotate(rot); c.beginPath(); c.ellipse(0, 0, r * .08, r * .14, 0, 0, 7); c.fill(); c.restore(); }); c.restore(); }
function clock(x, y, r, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); disc(0, 0, r); c.strokeStyle = K.ink; c.lineWidth = r * .06; c.lineCap = 'round';
  for (let i = 0; i < 12; i++) { const an = i / 12 * Math.PI * 2; c.beginPath(); c.moveTo(Math.cos(an) * r * .62, Math.sin(an) * r * .62); c.lineTo(Math.cos(an) * r * .7, Math.sin(an) * r * .7); c.stroke(); }
  const h = -Math.PI / 2 + (11.2 / 12) * Math.PI * 2, m = -Math.PI / 2 + (.9 + .02 * Math.sin(t)) * Math.PI * 2; c.lineWidth = r * .08; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(h) * r * .36, Math.sin(h) * r * .36); c.stroke();
  c.lineWidth = r * .05; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(m) * r * .54, Math.sin(m) * r * .54); c.stroke(); c.restore(); }
function meterH(x, y, w, v, k, col, ticks) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x, y - 34, w, 68, 34); c.fill(); c.fillStyle = col; rr(x, y - 34, Math.max(68, w * v), 68, 34); c.fill();
  if (ticks) ticks.forEach(([u, s]) => { c.fillStyle = K.bronze; c.fillRect(x + w * u - 2, y + 38, 4, 16); txt(s, x + w * u, y + 78, 30, { w: 800, col: K.bronze }); }); c.restore(); }
function puMap(t, cam, kF, kB) { sea(false); if (!NM) return null; const M = NM.pu, [cx, cy, s] = cam;
  drawMap(M, s, cx, cy, [['ITA', K.land2, '#8a6a3a', 2], ['ITA:Apulia', K.land, '#8a6a3a', 2.5], ...['Bari', 'Avellino', 'Potenza'].map((p) => ['ITA/' + p, null, 'rgba(138,106,58,.45)', 1.5]),
    ['ITA/Foggia', `rgba(140,42,79,${.06 + .3 * kF})`, kF > 0 ? K.wine : 'rgba(138,106,58,.45)', 2], ['ITA/Barletta-Andria Trani', `rgba(140,42,79,${.06 + .3 * kB})`, kB > 0 ? K.wine : 'rgba(138,106,58,.45)', 2]]);
  return { M, cx, cy, s }; }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); glass(280, 1240, .95 * Math.min(1.05, pop(t, .35, .5)), DARK[0], DARK[1], .55, t); horse(700, 1330, .82, pop(t, T.epi - .45, .5), t); }
function shTown(t) { const m = puMap(t, camEase([[0, 500, 660, 1.5], [S.town + .2, 330, 620, 1.6]], t), seg(t, T.fog - .4, T.fog), 0); if (!m) return; const { M, cx, cy, s } = m;
  const [fx, fy] = mapAt(M, 'foggia', s, cx, cy); disc(fx, fy, 10); tag('Foggia', fx + 30, fy - 46, 1, false, 30);
  const [x, y] = mapAt(M, 'troia', s, cx, cy), k = pop(t, T.tr2 - .35, .45); if (k > 0) { pin(x, y, k); tag('Troia', x, y - 92, k, true, 36); } tag(TX.town, 540, 1470, pop(t, T.prb - .2, .45), true, 38); vignette(); }
function shLegend(t) { bgPaper(t, .12); helmet(540, 930, 1.35, pop(t, S.legend + .05, .45)); c.save(); c.strokeStyle = 'rgba(63,127,166,.55)'; c.lineWidth = 6; for (let i = 0; i < 3; i++) { c.beginPath(); for (let x = 60; x <= 1020; x += 20) { const yy = 1300 + i * 40 + Math.sin(x * .03 + t * 2 + i) * 10; x > 60 ? c.lineTo(x, yy) : c.moveTo(x, yy); } c.stroke(); } c.restore();
  tag(TX.legend, 540, 470, pop(t, T.dio - .3, .45), true, 36); }
function shWhere(t) { const m = puMap(t, camEase([[0, 330, 620, 1.6], [S.where + .1, 560, 660, 1.6]], t), 0, seg(t, T.nor - .2, T.and)); if (!m) return; const { M, cx, cy, s } = m;
  const [bx, by] = mapAt(M, 'bari', s, cx, cy); disc(bx, by, 10); tag('Bari', bx, by + 46, 1, false, 30);
  [['barletta', 'Barletta', T.bar, -92], ['andria', 'Andria', T.and, 64]].forEach(([p, n, a, dy]) => { const [x, y] = mapAt(M, p, s, cx, cy), k = pop(t, a - .35, .45); if (k > 0) { disc(x, y, 14 * Math.min(1, k), { bg: K.wine }); tag(n, x + (dy > 0 ? -40 : 40), y + dy, k, dy < 0, 34); } });
  tag(TX.where, 540, 1470, pop(t, T.nor - .3, .45), true, 38); vignette(); }
function shCastle(t) { bgPaper(t, .1); octoCastle(540, 960, 300, pop(t, S.castle + .05, .45)); calendarPage(880, 560, .38, pop(t, T.y96 - .45, .45), '1996', ''); tag(TX.castle, 470, 470, pop(t, T.cas - .3, .45), true, 36); }
function shDocg(t) { bgPaper(t, .12); bottleB(320, 1130, 1.15, pop(t, S.docg + .05, .45), { glass: '#1e0610', label: '#f2e6c8', band: K.wine }); tag('Riserva', 320, 1410, pop(t, T.ris - .35, .45), false, 34);
  calendarPage(780, 760, .5, pop(t, T.y11 - .4, .45), '2011', ''); stamp('DOCG', 780, 1130, pop(t, T.dcg - .3, .4), .1, K.wine); }
function shRules(t) { bgPaper(t, .12); meterH(140, 620, 800, .9 * io(seg(t, S.rules + .1, T.p90 + .3)), pop(t, S.rules + .05, .45), K.wine, [[.9, '90%']]); tag(TX.min90, 540, 790, pop(t, T.p90 - .3, .45), true, 38);
  const kh = pop(t, T.inv - .4, .45); if (kh > 0) { c.save(); c.translate(300, 1120); const z = Math.min(1.05, kh); c.scale(z, z); hourglass(0, 0, 1.2, io(seg(t, T.inv - .2, T.leg2 + .4))); c.restore(); }
  const kb = pop(t, T.leg2 - .45, .45); if (kb > 0) { c.save(); c.globalAlpha = Math.min(1, kb); barrelS(780, 1140, .8, 1); c.restore(); } tag(TX.age, 540, 1420, pop(t, T.inv - .3, .45), false, 38); }
function shGrape(t) { bgPaper(t, .12); const L = TX.grape.split(' · '); clock(270, 700, 110, pop(t, T.tar - .35, .45), t); tag(L[0], 270, 860, pop(t, T.tar - .3, .45), false, 34);
  berrySection(700, 820, 210, pop(t, S.grape + .05, .45), seg(t, T.buc - .3, T.buc + .2)); tag(L[1], 700, 1080, pop(t, T.buc - .3, .45), true, 36);
  nbunch(540, 1290, .5, pop(t, T.tan - .45, .45), t, 3); tag(L[2], 540, 1460, pop(t, T.tan - .3, .45), true, 36); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); c.save(); c.globalAlpha = .5; horse(780, 1470, .55, 1, t); c.restore(); glass(400, 1260, .95, DARK[0], DARK[1], .55, t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.town - .05, shTown, 0, 0], [S.legend - .05, shLegend, 0, 1], [S.where - .05, shWhere, 0, 0], [S.castle - .05, shCastle, 0, 1], [S.docg - .05, shDocg, 0, 1],
  [S.rules - .05, shRules, 0, 1], [S.grape - .05, shGrape, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
