/* Reel "Orvieto: the wine born in the caves" (Dec 2026) — uses kit.js, uses art.js. Orvieto stands at about 300 m on a cliff of volcanic
   tuff; under the town more than 1,200 man-made cavities, most of them cellars; in the cool caves the fermentation stopped before the end
   and some sugar stayed in the wine, so the traditional Orvieto was sweet, today mostly dry; Grechetto and Procanico (Trebbiano Toscano)
   together at least 60%; a Muffa Nobile (noble rot) version too; DOC since 1971, in Umbria and Lazio (AIS Lombardia ViniPlus, Orvieto
   Sotterranea, Italian Wine Central and research notes, Dec 2026). Map from Natural Earth (public domain); everything else is drawn
   (no emblems, no real buildings, no producer names). */
'use strict';
kitScenes(['hook', 'rupe', 'grotte', 'freddo', 'dolce', 'uve', 'muffa', 'doc', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-peering-over-open-wine-book.webp'], ['map', 'tools/social/pilot/orvietomap.js']]);
let OV = null; KIT.after = () => { OV = mapP(window.ORVIETOMAP); };
const T = {
  umb: wordT(LI('hook'), 'umbria', .05), rup: wordT(LI('hook'), 'rupe', .45), gro: wordT(LI('hook'), 'grotte', .8), orv: wordT(LI('hook'), 'lorvieto', .95),
  vul: wordT(LI('rupe'), 'vulcanico', .35), m3: wordT(LI('rupe'), '300', .85),
  c12: wordT(LI('grotte'), '1200', .35), sca: wordT(LI('grotte'), 'scavate', .5), can: wordT(LI('grotte'), 'cantine', .95),
  fre: wordT(LI('freddo'), 'fresco', .05), fer: wordT(LI('freddo'), 'fermava', .45), zuc: wordT(LI('freddo'), 'zucchero', .95),
  dol: wordT(LI('dolce'), 'dolce', .45), ogg: wordT(LI('dolce'), 'oggi', .55), sec: wordT(LI('dolce'), 'secco', .95),
  gre: wordT(LI('uve'), 'grechetto', .3), pro: wordT(LI('uve'), 'procanico', .45), tre: wordT(LI('uve'), 'trebbiano', .6), p60: wordT(LI('uve'), '60', .9),
  muf: wordT(LI('muffa'), 'muffa', .7), nob: wordT(LI('muffa'), 'nobile', .9),
  y71: wordT(LI('doc'), '1971', .35), um2: wordT(LI('doc'), 'umbria', .7), laz: wordT(LI('doc'), 'lazio', .9),
  p2: wordT(LI('pay'), 'città', .9),
};
const GRE = ['#e8e49a', '#aaa44c'], PRO = ['#e2e6b0', '#9aa456'], TUF = ['#d4ac6a', '#b48a4c', '#946c36'];
/* ---------- drawings ---------- */
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
function cliff(x0, x1, top, base, k, t, o = {}) {   // the tuff cliff: steep walls, a flat top with a town of generic houses and towers; o.caves 0..1 opens arches in the walls
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const dk = o.dark;
  const wall = () => { c.beginPath(); c.moveTo(x0 - 60, base); c.lineTo(x0, top + 40); c.lineTo(x0 + 30, top); c.lineTo(x1 - 30, top); c.lineTo(x1, top + 40); c.lineTo(x1 + 60, base); c.closePath(); };
  const g = c.createLinearGradient(0, top, 0, base); g.addColorStop(0, dk ? '#3a2a1a' : TUF[0]); g.addColorStop(1, dk ? '#22180e' : TUF[2]); c.fillStyle = g; wall(); c.fill();
  if (!dk) { c.save(); wall(); c.clip(); c.strokeStyle = 'rgba(110,70,30,.35)'; c.lineWidth = 4; for (let x = x0 - 40; x < x1 + 60; x += 26) { c.beginPath(); c.moveTo(x, top); c.lineTo(x + 8 * Math.sin(x), base); c.stroke(); }
    c.fillStyle = 'rgba(120,80,40,.3)'; for (let i = 0; i < 120; i++) { c.beginPath(); c.arc(x0 + rnd(i) * (x1 - x0), top + 20 + rnd(i + 4) * (base - top - 20), 2 + rnd(i + 2) * 3, 0, 7); c.fill(); } c.restore(); }
  const HS = [[0, 70, 90], [.07, 110, 70], [.13, 80, 80], [.2, 150, 44], [.25, 90, 90], [.33, 120, 76], [.41, 85, 70], [.48, 190, 60], [.53, 100, 84], [.61, 130, 70], [.68, 90, 76], [.75, 160, 46], [.8, 100, 80], [.88, 76, 70], [.94, 110, 56]];
  HS.forEach(([u, h, w], i) => { const hx = x0 + 30 + u * (x1 - x0 - 90); c.fillStyle = dk ? '#1a140e' : ['#e8d6b0', '#dcc49a', '#d0b48a', '#e4cca4'][i % 4]; c.fillRect(hx, top - h, w, h); c.fillStyle = dk ? '#120e0a' : '#a8582e';
    if (h < 140) { c.beginPath(); c.moveTo(hx - 6, top - h); c.lineTo(hx + w / 2, top - h - 26); c.lineTo(hx + w + 6, top - h); c.closePath(); c.fill(); } else { c.fillRect(hx - 4, top - h - 10, w + 8, 12); }
    c.fillStyle = dk ? `rgba(255,200,110,${.6 + .3 * Math.sin(t * 2 + i)})` : 'rgba(70,50,30,.5)'; for (let j = 0; j < Math.floor(h / 40); j++) c.fillRect(hx + w / 2 - 6, top - h + 20 + j * 36, 12, 16); });
  if (o.caves > 0) { const n = 9; for (let i = 0; i < n; i++) { if (i / n > o.caves) break; const cx = x0 + 40 + (i % 3) * (x1 - x0 - 80) / 2 + (Math.floor(i / 3) % 2) * 60, cy = top + 120 + Math.floor(i / 3) * ((base - top - 180) / 3);
    c.fillStyle = '#2a1a0e'; c.beginPath(); c.moveTo(cx - 36, cy + 40); c.lineTo(cx - 36, cy); c.arc(cx, cy, 36, Math.PI, 0); c.lineTo(cx + 36, cy + 40); c.closePath(); c.fill(); } }
  c.restore(); }
function plain(top, dk) { c.fillStyle = dk ? '#1c2418' : '#9fb070'; c.fillRect(0, top, W, H - top); if (!dk) { c.fillStyle = '#86a556'; for (let r = 0; r < 4; r++) for (let x = 20; x < W; x += 40) { c.beginPath(); c.arc(x + (r % 2) * 20, top + 40 + r * 40, 6, 0, 7); c.fill(); } } }
function section(t, kc, kb) {   // the cliff cut open: rows of caves dug in the tuff, some of them cellars with barrels
  const top = 520, base = 1400; c.save(); const g = c.createLinearGradient(0, top, 0, base); g.addColorStop(0, TUF[0]); g.addColorStop(1, TUF[2]); c.fillStyle = g; c.fillRect(0, top, W, base - top);
  c.fillStyle = 'rgba(120,80,40,.3)'; for (let i = 0; i < 260; i++) { c.beginPath(); c.arc(rnd(i) * W, top + rnd(i + 4) * (base - top), 2 + rnd(i + 2) * 3, 0, 7); c.fill(); } c.restore();
  for (let i = 0; i < 36; i++) { const k = seg(kc, i / 40, i / 40 + .1); if (k <= 0) continue; const col = i % 6, row = Math.floor(i / 6), cx = 110 + col * 172 + (row % 2) * 40, cy = top + 90 + row * 140, r = 40 + rnd(i) * 14;
    c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = '#2e1c10'; c.beginPath(); c.moveTo(cx - r, cy + 42); c.lineTo(cx - r, cy); c.arc(cx, cy, r, Math.PI, 0); c.lineTo(cx + r, cy + 42); c.closePath(); c.fill();
    if (kb > 0 && i % 3 !== 1) { c.globalAlpha = Math.min(1, kb); barrelS(cx, cy + 14, .14 + rnd(i + 1) * .02, 1); } c.restore(); } }
function vatCold(x, y, s, k, t, still, sugar) {   // a vat of fermenting wine in the cave: bubbles that slow down and stop (still 0..1); sugar cubes stay in the wine
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(1.05, k); c.scale(z, z); c.fillStyle = '#6a4a2c'; rr(-180, -220, 360, 440, 30); c.fill(); c.fillStyle = '#3a2614'; rr(-160, -200, 320, 400, 22); c.fill();
  const wg = c.createLinearGradient(0, -150, 0, 190); wg.addColorStop(0, '#ecd98a'); wg.addColorStop(1, '#c8a64e'); c.fillStyle = wg; rr(-150, -150, 300, 340, 18); c.fill();
  c.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < 18; i++) { const sp = 1 - still, u = (t * .8 * sp + rnd(i)) % 1; if (rnd(i + 9) > sp + .05) continue; c.beginPath(); c.arc(-130 + rnd(i + 2) * 260, 180 - u * 320, 6, 0, 7); c.fill(); }
  if (sugar > 0) { c.save(); c.globalAlpha = Math.min(1, sugar); cubes(0, 120, .9, 3); c.restore(); } c.restore(); }
function noble(x, y, s, k, t) { if (k <= 0) return; grapes(x, y, s * Math.min(1.05, k), ['#c8b070', '#7a6a3a'], Math.sin(t) * .03, 9); c.save(); c.globalAlpha = Math.min(1, k) * .85;
  for (let i = 0; i < 40; i++) { const px = x + (rnd(i) - .5) * 150 * s, py = y - 60 * s + rnd(i + 3) * 200 * s; c.fillStyle = i % 2 ? 'rgba(150,140,160,.7)' : 'rgba(200,196,206,.7)'; c.beginPath(); c.arc(px, py, (4 + rnd(i + 5) * 6) * s, 0, 7); c.fill(); } c.restore(); }
function meterH(x, y, w, v, k, col, ticks) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x, y - 34, w, 68, 34); c.fill(); c.fillStyle = col; rr(x, y - 34, Math.max(68, w * v), 68, 34); c.fill();
  if (ticks) ticks.forEach(([u, s]) => { c.fillStyle = K.bronze; c.fillRect(x + w * u - 2, y + 38, 4, 16); txt(s, x + w * u, y + 78, 30, { w: 800, col: K.bronze }); }); c.restore(); }
function skyBg(dk) { const g = c.createLinearGradient(0, 0, 0, 1100); g.addColorStop(0, dk ? '#141a2a' : '#d6e2ea'); g.addColorStop(1, dk ? '#2e2a36' : '#f4ead6'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
/* ---------- shots ---------- */
function shHook(t) { skyBg(false); plain(1240, false); cliff(180, 900, 900, 1260, pop(t, .2, .5), t, { caves: io(seg(t, T.gro - .4, T.gro + .8)) });
  tag('Umbria', 540, 640, pop(t, T.umb, .45), true, 36); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); }
function shRupe(t) { skyBg(false); plain(1300, false); cliff(120, 960, 760, 1320, pop(t, S.rupe + .05, .45), t); fadeB(1440, 1540);
  tag('tufo vulcanico', 540, 1100, pop(t, T.vul - .3, .45), true, 40);
  const km = pop(t, T.m3 - .3, .45); if (km > 0) { c.save(); c.globalAlpha = Math.min(1, km); c.strokeStyle = K.wine; c.lineWidth = 5; c.setLineDash([16, 10]); c.beginPath(); c.moveTo(0, 620); c.lineTo(W, 620); c.stroke(); c.setLineDash([]); c.restore(); tag('circa 300 m', 860, 560, km, true, 36); } }
function shGrotte(t) { skyBg(false); cliff(-80, 1160, 520, 560, 1, t); section(t, io(seg(t, S.grotte + .05, T.c12 + 1.2)), pop(t, T.can - .4, .45)); fadeB(1400, 1520);
  const kc = pop(t, T.c12 - .2, .45); if (kc > 0) { c.save(); c.globalAlpha = Math.min(1, kc); disc(860, 300, 150); txt('1.200+', 860, 285, 72, { serif: true, w: 800, col: K.wine }); txt('cavità', 860, 345, 32, { w: 800, col: K.bronze }); c.restore(); }
  tag(TX.grotte, 540, 1460, pop(t, T.can - .2, .45), true, 32); }
function shFreddo(t) { const g = c.createRadialGradient(540, 820, 100, 540, 820, 900); g.addColorStop(0, '#5a4028'); g.addColorStop(1, '#2a1a0e'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.strokeStyle = 'rgba(212,172,106,.35)'; c.lineWidth = 30; c.beginPath(); c.arc(540, 900, 560, Math.PI, 0); c.stroke();
  vatCold(430, 900, 1.05, pop(t, S.freddo + .05, .45), t, io(seg(t, T.fer - .4, T.fer + .8)), pop(t, T.zuc - .5, .45)); thermoM(850, 820, 1.1, pop(t, S.freddo + .2, .45), .25, '#5a9ad0');
  tag(TX.freddo, 540, 1460, pop(t, T.fer, .45), true, 32); }
function shDolce(t) { bgPaper(t, .1); const L = TX.dolce.split(' · '); glass(300, 940, .82 * Math.min(1.05, pop(t, S.dolce + .05, .45)), '#e8c060', '#c08a2a', .5, t); c.save(); c.globalAlpha = Math.min(1, pop(t, T.dol - .3, .45)); cubes(300, 1260, .8, 3); c.restore();
  tag(L[0], 300, 1380, pop(t, T.dol - .2, .45), true, 34); glass(780, 940, .82 * Math.min(1.05, pop(t, T.ogg - .3, .45)), '#f2f0c8', '#dcd898', .5, t); tag(L[1], 780, 1380, pop(t, T.sec - .4, .45), true, 30); }
function shUve(t) { bgPaper(t, .1); grapes(300, 720, .8 * Math.min(1.05, pop(t, S.uve + .05, .45)), GRE, Math.sin(t) * .03, 2); tag('Grechetto', 300, 1000, pop(t, T.gre - .2, .45), true, 40);
  grapes(780, 720, .8 * Math.min(1.05, pop(t, T.pro - .5, .45)), PRO, -Math.sin(t) * .03, 5); tag('Procanico', 780, 1000, pop(t, T.pro - .2, .45), true, 40); tag('Trebbiano Toscano', 780, 1080, pop(t, T.tre - .2, .45), false, 28);
  meterH(140, 1250, 800, .6 * io(seg(t, T.tre, T.p60 + .4)), pop(t, T.tre - .2, .45), K.gold, [[.6, '60%']]); tag(TX.uve, 540, 1460, pop(t, T.p60, .45), true, 30); }
function shMuffa(t) { bgPaper(t, .1); noble(540, 800, 1.1, pop(t, S.muffa + .05, .45), t); magnifier(760, 660, 110, pop(t, T.muf - .3, .45)); tag(TX.muffa, 540, 1300, pop(t, T.muf - .2, .45), true, 40); }
function shDoc(t) { sea(false); if (!OV) return; const M = OV.ov, [cx, cy, s] = camEase([[0, 480, 470, .95], [S.doc + .3, 470, 450, 1.15]], t);
  const lakes = Object.keys(M.P).filter((k) => k.startsWith('lake:')).map((k) => [k, '#b8d2de', '#7fa6b8', 1.5]);
  drawMap(M, s, cx, cy, [['ITA', K.land2, '#8a6a3a', 2], ['ITA:Toscana', K.land2, '#8a6a3a', 2], ['ITA:Umbria', K.land, '#8a6a3a', 2.5], ['ITA:Lazio', '#efe2c4', '#8a6a3a', 2.5], ...lakes]);
  c.save(); cam(cx, cy, s); riverLine(M.riv.Tevere || [], 1, s, 6); c.restore();
  let [x, y] = mapAt(M, 'orvieto', s, cx, cy); pin(x, y, pop(t, S.doc + .05, .45)); tag('Orvieto', x + 120, y - 40, pop(t, S.doc + .15, .45), true, 36);
  [x, y] = atMap(700, 200, s, cx, cy); tag('Umbria', x, y, pop(t, T.um2 - .3, .45), false, 34); [x, y] = atMap(300, 750, s, cx, cy); tag('Lazio', x, y, pop(t, T.laz - .3, .45), false, 34);
  calendarPage(860, 1160, .45, pop(t, T.y71 - .45, .45), '1971', ''); stamp('DOC', 860, 1320, pop(t, T.y71 - .15, .4), -.1); vignette(); }
function shPay(t) { skyBg(true); plain(1240, true); cliff(180, 900, 900, 1260, 1, t, { dark: true }); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16);
  glass(820, 1330, .7, '#ecd98a', '#c8a64e', .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.rupe - .05, shRupe, 0, 1], [S.grotte - .05, shGrotte, 0, 1], [S.freddo - .05, shFreddo, 1, 0], [S.dolce - .05, shDolce, 0, 1], [S.uve - .05, shUve, 0, 1],
  [S.muffa - .05, shMuffa, 0, 1], [S.doc - .05, shDoc, 0, 0], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
