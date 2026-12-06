/* Reel "Cirò: the red of the Ionian coast" (Dec 2026) — uses kit.js, uses art.js. Cirò, province of Crotone, around Cirò and Cirò
   Marina on the Ionian coast of Calabria: the red from Gaglioppo (at least 80% in the DOC), the white from Greco Bianco; DOC in 1969, the
   first of Calabria; since 2025 Cirò Classico is the region's first DOCG (Gaglioppo at least 90%, at least 36 months of ageing, 6 of them
   in wood); it is told that in antiquity the wine of this land was offered to Olympic winners (told as a tradition) (production rules and
   research notes, Dec 2026). Map from Natural Earth (public domain); everything else is drawn (no emblems, no producer names). */
'use strict';
kitScenes(['hook', 'where', 'grape', 'bianco', 'doc', 'docg', 'classico', 'legend', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-with-red-wine-cheese-and-figs.webp'], ['map', 'tools/social/pilot/ciromap.js']]);
let CI = null; KIT.after = () => { CI = mapP(window.CIROMAP); };
const T = {
  cal: wordT(LI('hook'), 'calabria', .05), ion: wordT(LI('hook'), 'ionio', .3), cir: wordT(LI('hook'), 'cirò', .95),
  cro: wordT(LI('where'), 'crotone', .4), wc: wordT(LI('where'), 'cirò', .7), mar: wordT(LI('where'), 'marina', .95),
  gag: wordT(LI('grape'), 'gaglioppo', .35), p80: wordT(LI('grape'), 'l80', .9),
  gre: wordT(LI('bianco'), 'greco', .75),
  y69: wordT(LI('doc'), '1969', .1), pri: wordT(LI('doc'), 'prima', .55), dca: wordT(LI('doc'), 'calabria', .9),
  y25: wordT(LI('docg'), '2025', .1), cla: wordT(LI('docg'), 'classico', .4), dg: wordT(LI('docg'), 'docg', .75),
  p90: wordT(LI('classico'), '90', .3), tre: wordT(LI('classico'), 'tre', .6), sei: wordT(LI('classico'), 'sei', .8), leg: wordT(LI('classico'), 'legno', .95),
  ant: wordT(LI('legend'), 'nellantichità', .3), vin: wordT(LI('legend'), 'vincitori', .8), oli: wordT(LI('legend'), 'olimpiadi', .95),
  p2: wordT(LI('pay'), 'antiche', .9),
};
const GAG = ['#b0485a', '#4e0e22'], GRE = ['#eceaa6', '#b2ae52'];
/* ---------- drawings ---------- */
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
function coast(t, o = {}) {   // hills of vines coming down to a calm sea on the right, the sun low
  const dk = o.dark, g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, dk ? '#141828' : '#f2d8a8'); g.addColorStop(1, dk ? '#2c2438' : '#f6ead2'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  if (!dk) { c.fillStyle = 'rgba(240,180,90,.9)'; c.beginPath(); c.arc(820, 700, 70, 0, 7); c.fill(); } else { moon(900, 720, 44); }
  const sg = c.createLinearGradient(0, 760, 0, 1400); sg.addColorStop(0, dk ? '#1a2a40' : '#7fb0c8'); sg.addColorStop(1, dk ? '#0e1a2a' : '#5a8eaa'); c.fillStyle = sg; c.fillRect(0, 760, W, 700);
  c.strokeStyle = dk ? 'rgba(220,220,240,.25)' : 'rgba(255,240,210,.7)'; c.lineWidth = 4; for (let i = 0; i < 9; i++) { const yy = 790 + i * 30, w = 60 + i * 18; c.beginPath(); c.moveTo(820 - w / 2 + Math.sin(t + i) * 10, yy); c.lineTo(820 + w / 2 + Math.sin(t + i) * 10, yy); c.stroke(); }
  c.fillStyle = dk ? '#1c2018' : '#a8a464'; c.beginPath(); c.moveTo(-20, 680); c.quadraticCurveTo(260, 600, 460, 760); c.quadraticCurveTo(560, 900, 640, 1460); c.lineTo(-20, 1460); c.closePath(); c.fill();
  c.fillStyle = dk ? '#232a1e' : '#8e9654'; c.beginPath(); c.moveTo(-20, 900); c.quadraticCurveTo(300, 820, 500, 1000); c.quadraticCurveTo(600, 1150, 700, 1460); c.lineTo(-20, 1460); c.closePath(); c.fill();
  if (!dk) { c.fillStyle = '#5d7d38'; for (let r = 0; r < 9; r++) { const yy = 940 + r * 52; for (let x = 10; x < 640; x += 30) { const edge = 500 + (yy - 1000) * .5; if (x < edge) { c.beginPath(); c.arc(x + (r % 2) * 14, yy, 6, 0, 7); c.fill(); } } } }
  c.fillStyle = dk ? '#20281a' : '#c8b884'; c.fillRect(0, 1460, W, H - 1460); }
function amphora(x, y, s, k) {   // an ancient black amphora with a light band of running scrolls (generic, no real object)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  const body = () => { c.beginPath(); c.moveTo(-44, -300); c.lineTo(44, -300); c.lineTo(40, -220); c.bezierCurveTo(150, -190, 170, 40, 60, 190); c.lineTo(24, 250); c.lineTo(50, 280); c.lineTo(-50, 280); c.lineTo(-24, 250); c.lineTo(-60, 190); c.bezierCurveTo(-170, 40, -150, -190, -40, -220); c.closePath(); };
  c.strokeStyle = '#1e1612'; c.lineWidth = 18; c.lineCap = 'round'; for (const sg of [-1, 1]) { c.beginPath(); c.moveTo(sg * 40, -270); c.bezierCurveTo(sg * 120, -280, sg * 140, -200, sg * 104, -170); c.stroke(); }
  c.shadowColor = 'rgba(40,20,10,.35)'; c.shadowBlur = 24; c.shadowOffsetY = 10; c.fillStyle = '#241a14'; body(); c.fill(); c.shadowColor = 'transparent';
  c.save(); body(); c.clip(); c.fillStyle = '#c8743c'; c.fillRect(-200, -90, 400, 120); c.strokeStyle = '#241a14'; c.lineWidth = 7; for (let i = -4; i <= 4; i++) { const cx = i * 42; c.beginPath(); c.arc(cx, -30, 16, Math.PI, 2.6 * Math.PI); c.stroke(); }
  c.fillStyle = '#c8743c'; c.fillRect(-200, 60, 400, 10); c.fillRect(-200, -120, 400, 8); c.restore(); c.restore(); }
function meterH(x, y, w, v, k, col, ticks) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x, y - 34, w, 68, 34); c.fill(); c.fillStyle = col; rr(x, y - 34, Math.max(68, w * v), 68, 34); c.fill();
  if (ticks) ticks.forEach(([u, s]) => { c.fillStyle = K.bronze; c.fillRect(x + w * u - 2, y + 38, 4, 16); txt(s, x + w * u, y + 78, 30, { w: 800, col: K.bronze }); }); c.restore(); }
function yearBar(x, y, w, years, maxY, v, k, label, wood) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const u = w / maxY, L = Math.max(80, u * years * v); c.fillStyle = 'rgba(122,83,32,.14)'; rr(x, y - 40, w, 80, 40); c.fill();
  c.save(); rr(x, y - 40, L, 80, 40); c.clip(); c.fillStyle = K.wine; c.fillRect(x, y - 40, L, 80); if (wood) { c.fillStyle = '#9a6a3a'; c.fillRect(x, y - 40, Math.min(L, u * wood), 80); } c.restore();
  txt(label, x + 10, y - 66, 36, { w: 800, col: K.bronze, al: 'left' }); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { coast(t); const k = pop(t, T.cir - .5, .45); bottleB(400, 1140, .95, k, { glass: '#2a0f16', label: '#f2e6c8', capsule: K.wine });
  if (k > 0) { c.save(); c.translate(400, 1140); const z = .95 * Math.min(k, 1.05); c.scale(z, z); fitTxt('Cirò', 0, 56, 34, 110, { serif: true, w: 800, col: K.ink }); c.restore(); }
  tag('Mar Ionio', 760, 980, pop(t, T.ion - .2, .45), false, 34); tag('Calabria', 250, 780, pop(t, T.cal, .45), true, 36); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); }
function shWhere(t) { sea(false); if (!CI) return; const M = CI.ci, [cx, cy, s] = camEase([[0, 560, 640, .75], [T.cro, 600, 560, 1.05]], t), kp = io(seg(t, T.cro - .3, T.cro + .4));
  drawMap(M, s, cx, cy, [['ITA', K.land2, '#8a6a3a', 2], ['ITA:Calabria', K.land, '#8a6a3a', 2.5], ['ITA/Crotone', `rgba(184,134,43,${.1 + .3 * kp})`, `rgba(122,83,32,${.3 + .6 * kp})`, 3], ['ITA/Cosenza', null, 'rgba(138,106,58,.45)', 1.5], ['ITA/Catanzaro', null, 'rgba(138,106,58,.45)', 1.5]]);
  let [x, y] = mapAt(M, 'crotone', s, cx, cy); disc(x, y, 11); tag('Crotone', x - 130, y, pop(t, T.cro - .2, .45), false, 30);
  [x, y] = mapAt(M, 'ciro', s, cx, cy); pin(x, y, pop(t, T.wc - .3, .45)); tag('Cirò', x - 110, y - 50, pop(t, T.wc - .2, .45), true, 36);
  [x, y] = mapAt(M, 'ciromarina', s, cx, cy); pin(x, y, pop(t, T.mar - .4, .45)); tag('Cirò Marina', x + 40, y + 70, pop(t, T.mar - .3, .45), true, 32);
  [x, y] = atMap(980, 760, s, cx, cy); tag('Mar Ionio', Math.min(x, 900), y, pop(t, S.where + .2, .45), false, 30); vignette(); }
function shGrape(t) { bgPaper(t, .1); grapes(540, 760, .95 * Math.min(1.05, pop(t, S.grape + .05, .45)), GAG, Math.sin(t) * .03, 3); tag('Gaglioppo', 540, 1060, pop(t, T.gag - .2, .45), true, 44);
  meterH(140, 1220, 800, .8 * io(seg(t, S.grape + .2, T.p80 + .4)), pop(t, S.grape + .1, .45), K.wineL, [[.8, '80%']]); tag(TX.grape, 540, 1440, pop(t, T.p80, .45), true, 34); }
function shBianco(t) { bgPaper(t, .1); grapes(330, 800, .85 * Math.min(1.05, pop(t, S.bianco + .05, .45)), GRE, Math.sin(t) * .03, 6); glass(760, 900, .75 * Math.min(1.05, pop(t, S.bianco + .25, .45)), '#f0eab4', '#d8cc84', .45, t);
  tag('Greco Bianco', 540, 1300, pop(t, T.gre - .2, .45), true, 46); }
function shDoc(t) { bgPaper(t, .12); bottleB(330, 1000, 1.45, pop(t, S.doc + .05, .45), { glass: '#2a0f16', label: '#f2e6c8', capsule: K.wine });
  const kb = pop(t, S.doc + .05, .45); if (kb > 0) { c.save(); c.translate(330, 1000); const z = 1.45 * Math.min(kb, 1.05); c.scale(z, z); fitTxt('Cirò', 0, 56, 34, 110, { serif: true, w: 800, col: K.ink }); c.restore(); }
  calendarPage(780, 720, .6, pop(t, T.y69 - .3, .45), '1969', ''); medal(780, 1110, .95, pop(t, T.pri - .3, .45), '1ª'); tag(TX.doc, 540, 1440, pop(t, T.dca - .3, .45), true, 34); }
function shDocg(t) { bgPaper(t, .12); calendarPage(300, 700, .55, pop(t, S.docg + .05, .45), '2025', ''); crown(760, 700, .8, pop(t, T.dg - .4, .45), t); stamp('DOCG', 760, 900, pop(t, T.dg - .2, .4), -.08);
  tag('Cirò Classico', 540, 1150, pop(t, T.cla - .2, .45), true, 48); tag(TX.docg, 540, 1440, pop(t, T.dg, .45), false, 30); }
function shClassico(t) { bgPaper(t, .12); const L = TX.classico.split(' · '); meterH(140, 640, 800, .9 * io(seg(t, S.classico + .15, T.p90 + .4)), pop(t, S.classico + .05, .45), K.wineL, [[.9, '90%']]);
  txt('Gaglioppo', 150, 560, 38, { w: 800, col: K.bronze, al: 'left' }); yearBar(140, 1010, 800, 3, 3, io(seg(t, T.tre - .3, T.sei + .5)), pop(t, T.tre - .5, .45), 'anni, almeno', .5);
  tag('6 mesi in legno', 280, 1120, pop(t, T.leg - .4, .45), false, 30); const ka = pop(t, T.tre - .4, .45); if (ka > 0) { c.save(); c.globalAlpha = Math.min(1, ka); for (let i = 1; i <= 3; i++) txt(String(i), 140 + 800 / 3 * i - 30, 1013, 36, { w: 800, col: K.foam }); c.restore(); }
  tag(TX.classico, 540, 1440, pop(t, T.leg, .45), true, 30); }
function shLegend(t) { bgPaper(t, .14); amphora(330, 960, 1.1, pop(t, S.legend + .05, .45)); laurel(760, 900, .8, pop(t, T.vin - .4, .45));
  const kc = pop(t, T.oli - .4, .45); if (kc > 0) { c.save(); c.globalAlpha = Math.min(1, kc); txt('vincitori', 760, 860, 44, { serif: true, w: 800, col: K.wine }); c.restore(); }
  tag(TX.legend, 540, 1440, pop(t, T.oli - .2, .45), true, 32); }
function shPay(t) { coast(t, { dark: true }); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16);
  glass(780, 1250, .8, '#a83a4a', '#5a1424', .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.where - .05, shWhere, 0, 0], [S.grape - .05, shGrape, 0, 1], [S.bianco - .05, shBianco, 0, 1], [S.doc - .05, shDoc, 0, 1], [S.docg - .05, shDocg, 0, 1],
  [S.classico - .05, shClassico, 0, 1], [S.legend - .05, shLegend, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
