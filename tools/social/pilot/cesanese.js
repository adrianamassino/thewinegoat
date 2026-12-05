/* Reel "Cesanese del Piglio: Lazio's red DOCG" (Dec 2026) — uses kit.js, uses art.js. The only red DOCG of Lazio; DOC in 1973, DOCG in 2008;
   from the hills east of Rome, in the province of Frosinone (Ciociaria); the zone covers Piglio and Serrone and parts of Acuto, Anagni and
   Paliano; at least 90% Cesanese (di Affile and/or Comune); the grape may already have been grown in Roman times (some ampelographers think
   so); violet, black cherry, blackberry, lively acidity, a slightly bitter finish; the Superiore Riserva ages at least 20 months, 6 of them
   in bottle (Wikipedia, "Cesanese del Piglio", "Cesanese Comune"; the DOCG rules). Map from Natural Earth (public domain); everything else
   is drawn (no emblems). */
'use strict';
kitScenes(['hook', 'docg', 'where', 'comuni', 'grape', 'romans', 'taste', 'ris', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-resting-by-barrel-with-red-wine.webp'], ['map', 'tools/social/pilot/cesanesemap.js']]);
let LM = null; KIT.after = () => { LM = mapP(window.CESANESEMAP); };
const T = {
  sol: wordT(LI('hook'), 'solo', .3), dg0: wordT(LI('hook'), 'docg', .5), ces: wordT(LI('hook'), 'cesanese', .75),
  y73: wordT(LI('docg'), '1973', .35), dcg: wordT(LI('docg'), 'docg', .75), y08: wordT(LI('docg'), '2008', .97),
  col: wordT(LI('where'), 'colline', .2), est: wordT(LI('where'), 'est', .3), rom: wordT(LI('where'), 'roma', .4), fro: wordT(LI('where'), 'frosinone', .7), cio: wordT(LI('where'), 'ciociaria', .97),
  cin: wordT(LI('comuni'), 'cinque', .3), pig: wordT(LI('comuni'), 'piglio', .45), ser: wordT(LI('comuni'), 'serrone', .55), acu: wordT(LI('comuni'), 'acuto', .65), ana: wordT(LI('comuni'), 'anagni', .8), pal: wordT(LI('comuni'), 'paliano', .97),
  p90: wordT(LI('grape'), '90', .3), aff: wordT(LI('grape'), 'affile', .75), cmn: wordT(LI('grape'), 'comune', .97),
  stu: wordT(LI('romans'), 'studiosi', .3), clt: wordT(LI('romans'), 'coltivata', .6), rm2: wordT(LI('romans'), 'roma', .97),
  vio: wordT(LI('taste'), 'viola', .15), cil: wordT(LI('taste'), 'ciliegia', .3), mor: wordT(LI('taste'), 'more', .45), fin: wordT(LI('taste'), 'finale', .8),
  ris: wordT(LI('ris'), 'riserva', .25), ven: wordT(LI('ris'), 'venti', .55), sei: wordT(LI('ris'), 'sei', .75),
  p2: wordT(LI('pay'), 'del', .6),
};
const RUBY = ['#8a1a3a', '#3a0616'], CES = ['#4a1a40', '#16061a'];
/* ---------- drawings ---------- */
function card(x, y, lab, k, t, hot) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05) * (1 + .05 * hot); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 18;
  c.fillStyle = hot > .5 ? K.wine : K.foam; rr(-180, -130, 360, 260, 26); c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = K.gold; c.lineWidth = 4 + 4 * hot; c.stroke();
  grapes(0, -32, .34, CES, Math.sin(t * .8 + x) * .03, 3); fitTxt(lab, 0, 86, 38, 320, { serif: true, w: 800, col: hot > .5 ? K.foam : K.wine }); c.restore(); }
function meterH(x, y, w, v, k, col, ticks) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x, y - 34, w, 68, 34); c.fill(); c.fillStyle = col; rr(x, y - 34, Math.max(68, w * v), 68, 34); c.fill();
  if (ticks) ticks.forEach(([u, s]) => { c.fillStyle = K.bronze; c.fillRect(x + w * u - 2, y + 38, 4, 16); txt(s, x + w * u, y + 78, 30, { w: 800, col: K.bronze }); }); c.restore(); }
function hillsIcon(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  [[-34, 0, 46, '#8fa860'], [30, 4, 40, '#7a9a50'], [0, 10, 56, '#a3b870']].forEach(([dx, dy, r, col]) => { c.fillStyle = col; c.beginPath(); c.arc(dx, dy, r, Math.PI, 0); c.fill(); c.strokeStyle = 'rgba(70,90,40,.6)'; c.lineWidth = 3; c.stroke(); });
  c.strokeStyle = 'rgba(60,80,30,.55)'; c.lineWidth = 2.5; for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(i * 16 - 8, 4); c.lineTo(i * 16 + 8, -24); c.stroke(); } c.restore(); }
function column(x, y, h, k) {   // a Roman column: base, fluted shaft, Ionic capital; (x, y) is the foot
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.translate(x, y); const w = 120, g = c.createLinearGradient(-w / 2, 0, w / 2, 0); g.addColorStop(0, '#d8ccb4'); g.addColorStop(.4, '#f4ecdc'); g.addColorStop(1, '#bfb19a');
  c.fillStyle = '#cfc2a8'; rr(-100, -36, 200, 36, 6); c.fill(); rr(-84, -60, 168, 26, 6); c.fill(); c.fillStyle = g; c.fillRect(-w / 2, -h + 70, w, h - 130);
  c.strokeStyle = 'rgba(120,105,80,.35)'; c.lineWidth = 3; for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(i * 22, -h + 76); c.lineTo(i * 22, -66); c.stroke(); }
  c.fillStyle = '#e4d8c0'; rr(-96, -h + 40, 192, 34, 8); c.fill(); c.strokeStyle = '#a89a80'; c.lineWidth = 6; [-1, 1].forEach((sg) => { c.beginPath(); c.arc(sg * 84, -h + 66, 22, 0, 7); c.stroke(); c.beginPath(); c.arc(sg * 84, -h + 66, 9, 0, 7); c.stroke(); });
  c.fillStyle = '#d8ccb4'; rr(-110, -h + 10, 220, 34, 6); c.fill(); c.restore(); }
function climbingVine(x, y, h, u, t) {   // a vine winding up the column (u 0..1 how far it has grown)
  if (u <= 0) return; c.save(); c.translate(x, y); c.strokeStyle = '#6a4a2a'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); const n = 60, m = Math.floor(n * u);
  for (let i = 0; i <= m; i++) { const yy = -i / n * (h - 60), xx = Math.sin(i / n * Math.PI * 4) * 74; i ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke();
  for (let i = 6; i <= m; i += 9) { const yy = -i / n * (h - 60), xx = Math.sin(i / n * Math.PI * 4) * 74; vineLeaf(xx + (xx > 0 ? 30 : -30), yy - 10, .34, 0, xx > 0 ? .5 : -.5); }
  if (u > .55) grapes(60, -h * .42, .3, CES, Math.sin(t) * .03, 3); if (u > .9) grapes(-58, -h * .78, .26, CES, Math.sin(t + 1) * .03, 2); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 92); laurel(540, 1100, 1.0, pop(t, .45, .5));
  bottleB(540, 1110, 1.05, pop(t, .3, .5), { glass: '#2a0a14', label: '#f2e6c8', band: K.wine }); stamp('DOCG', 790, 860, pop(t, T.dg0 - .25, .4), .12, K.wine); }
function shDocg(t) { bgPaper(t, .1); medal(300, 860, 1.3, pop(t, S.docg + .05, .45), 'DOC'); tag('1973', 300, 1120, pop(t, T.y73 - .3, .45), false, 40);
  const ka = seg(t, T.dcg - .6, T.dcg - .1); if (ka > 0) arrowLine(430, 860, 430 + 200 * ka, 860, 1, K.gold, 10); medal(780, 860, 1.6, pop(t, T.dcg - .3, .45), 'DOCG'); tag('2008', 780, 1180, pop(t, T.y08 - .3, .45), true, 44); }
function shWhere(t) { sea(false); if (!LM) return; const M = LM.la, s = 1.0, cx = 500, cy = 385, kf = seg(t, T.fro - .4, T.fro);
  drawMap(M, s, cx, cy, [['ITA', K.land2, '#8a6a3a', 2], ['ITA:Lazio', K.land, '#8a6a3a', 2.5], ...['Roma', 'Latina', 'Rieti'].map((p) => ['ITA/' + p, null, 'rgba(138,106,58,.45)', 1.5]),
    ['ITA/Frosinone', `rgba(140,42,79,${.08 + .35 * kf})`, K.wine, 2.5]]);
  const [rx, ry] = mapAt(M, 'roma', s, cx, cy), [px, py] = mapAt(M, 'piglio', s, cx, cy); disc(rx, ry, 12, { fill: K.bronze }); tag('Roma', rx, ry + 50, pop(t, S.where + .05, .45), false, 34);
  const ke = io(seg(t, T.est - .3, T.rom + .3)); if (ke > 0) { c.save(); cam(cx, cy, s); goldRoute([M.pt.roma, [M.pt.roma[0] + 160, M.pt.roma[1] - 40], [M.pt.piglio[0] - 30, M.pt.piglio[1] - 6]], ke, s); c.restore(); tag(TX.rome, (rx + px) / 2, ry - 110, pop(t, T.est - .2, .45), true, 34); }
  hillsIcon(px, py + 10, 1.0, pop(t, T.col - .3, .45)); tag(TX.where, 540, 1470, pop(t, T.fro - .3, .45), true, 40); vignette(); }
function shComuni(t) { sea(false); if (!LM) return; const M = LM.la, [cx, cy, s] = camEase([[0, 500, 385, 1.0], [S.comuni + .1, 560, 375, 4.0]], t);
  drawMap(M, s, cx, cy, [['ITA', K.land2, '#8a6a3a', 2], ['ITA:Lazio', K.land, '#8a6a3a', 2.5], ...['Roma', 'Latina', 'Rieti'].map((p) => ['ITA/' + p, null, 'rgba(138,106,58,.45)', 1.5]),
    ['ITA/Frosinone', 'rgba(140,42,79,.3)', K.wine, 2.5]]);
  const P = [['piglio', 'Piglio', T.pig, 116, -84], ['serrone', 'Serrone', T.ser, -110, -70], ['acuto', 'Acuto', T.acu, 130, 0], ['anagni', 'Anagni', T.ana, 100, 64], ['paliano', 'Paliano', T.pal, -120, 64]]; let n = 0;
  P.forEach(([id, name, a, dx, dy]) => { const k = pop(t, a - .25, .4); if (k <= 0) return; n++; const [x, y] = mapAt(M, id, s, cx, cy); c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = 'rgba(94,18,48,.55)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y); c.lineTo(x + dx * .8, y + dy * .8); c.stroke(); c.restore();
    disc(x, y, 18 * Math.min(1, k), { bg: id === 'piglio' ? K.wine : K.bronze }); tag(name, x + dx, y + dy, k, id === 'piglio', 34); });
  const kb = pop(t, T.cin - .3, .45); if (kb > 0) { c.save(); c.translate(900, 470); c.scale(Math.min(kb, 1.05), Math.min(kb, 1.05)); disc(0, 0, 66, { bg: K.wine }); txt(String(n), 0, 18, 64, { serif: true, w: 800, col: K.foam }); c.restore(); } vignette(); }
function shGrape(t) { bgPaper(t, .1); card(300, 740, 'Cesanese di Affile', pop(t, S.grape + .05, .45), t, seg(t, T.aff - .3, T.aff)); card(780, 740, 'Cesanese Comune', pop(t, S.grape + .15, .45), t, seg(t, T.cmn - .3, T.cmn));
  txt('o', 540, 768, 56, { serif: true, w: 800, col: K.bronze }); meterH(140, 1130, 800, .9 * io(seg(t, S.grape + .1, T.p90 + .3)), pop(t, S.grape + .1, .45), K.wine, [[.9, '90%']]);
  tag(TX.min90, 540, 1330, pop(t, T.p90 - .3, .45), true, 42); }
function shRomans(t) { bgPaper(t, .12); column(400, 1420, 760, pop(t, S.romans + .05, .45)); climbingVine(400, 1360, 700, io(seg(t, S.romans + .2, T.rm2)), t);
  qmark(790, 900, 70, pop(t, T.stu - .2, .4)); tag(TX.romans, 540, 470, pop(t, T.clt - .3, .45), true, 40); }
function shTaste(t) { bgPaper(t, .12); glass(280, 1160, 1.0 * Math.min(1.05, pop(t, S.taste + .05, .45)), RUBY[0], RUBY[1], .55, t); const L = TX.taste.split(' · ');
  aromaDisc('violet', 780, 520, pop(t, T.vio - .35, .45), L[0], { r: 90 }); aromaDisc('blackcherry', 780, 800, pop(t, T.cil - .35, .45), L[1], { r: 90 }); aromaDisc('blackberry', 780, 1080, pop(t, T.mor - .35, .45), L[2], { r: 90 });
  tag(L[3], 680, 1340, pop(t, T.fin - .3, .45), true, 36); }
function shRis(t) { bgPaper(t, .12); bottleB(300, 1130, 1.1, pop(t, S.ris + .05, .45), { glass: '#2a0a14', label: '#f2e6c8', band: K.wine }); tag('Riserva', 300, 1400, pop(t, T.ris - .3, .45), true, 34);
  calendarPage(780, 760, .5, pop(t, T.ven - .45, .45), '20', 'mesi'); calendarPage(780, 1160, .5, pop(t, T.sei - .45, .45), '6', 'in bottiglia'); tag(TX.ris, 540, 470, pop(t, T.ven - .3, .45), true, 36); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); laurel(540, 1150, .9, 1); glass(540, 1240, .95, RUBY[0], RUBY[1], .55, t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.docg - .05, shDocg, 0, 1], [S.where - .05, shWhere, 0, 0], [S.comuni - .05, shComuni, 0, 0], [S.grape - .05, shGrape, 0, 1], [S.romans - .05, shRomans, 0, 1],
  [S.taste - .05, shTaste, 0, 1], [S.ris - .05, shRis, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
