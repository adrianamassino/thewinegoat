/* Reel "Ruchè: the red saved by a parish priest" (Dec 2026) — uses kit.js, uses art.js. The Ruchè grape is strictly local, found almost only
   around Castagnole Monferrato (province of Asti); it was once eaten as a table grape or made into sweet wine for the family; in the
   1960s the parish priest of Castagnole made it on its own and as a dry red; DOC 1987, DOCG 2010; seven communes on the Monferrato hills;
   at least 90% Ruchè, the rest Barbera and/or Brachetto; an intense, slightly aromatic nose that can turn spicy with ageing (the DOCG
   rules and their EU technical sheet). Map from Natural Earth (public domain); everything else is drawn (no people). */
'use strict';
kitScenes(['hook', 'where', 'table', 'priest', 'doc', 'comuni', 'grape', 'nose', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-daydreaming-on-wine-barrel.webp'], ['map', 'tools/social/pilot/ruchemap.js']]);
let RM = null; KIT.after = () => { RM = mapP(window.RUCHEMAP); };
const T = {
  rar: wordT(LI('hook'), 'raro', .45), prf: wordT(LI('hook'), 'profumato', .65), ruc: wordT(LI('hook'), 'ruchè', .95),
  sol: wordT(LI('where'), 'solo', .3), cas: wordT(LI('where'), 'castagnole', .55), ast: wordT(LI('where'), 'asti', .95),
  tav: wordT(LI('table'), 'tavola', .4), dol: wordT(LI('table'), 'dolce', .75), fam: wordT(LI('table'), 'famiglia', .95),
  ses: wordT(LI('priest'), 'sessanta', .2), par: wordT(LI('priest'), 'parroco', .35), pur: wordT(LI('priest'), 'purezza', .65), sec: wordT(LI('priest'), 'secco', .95),
  y87: wordT(LI('doc'), '1987', .35), dcg: wordT(LI('doc'), 'docg', .6), y10: wordT(LI('doc'), '2010', .95),
  set: wordT(LI('comuni'), 'sette', .3), col: wordT(LI('comuni'), 'colline', .65),
  p90: wordT(LI('grape'), '90', .3), bar: wordT(LI('grape'), 'barbera', .8), bra: wordT(LI('grape'), 'brachetto', .95),
  int: wordT(LI('nose'), 'intenso', .2), aro: wordT(LI('nose'), 'aromatico', .45), spe: wordT(LI('nose'), 'speziato', .95),
  p2: wordT(LI('pay'), 'salvato', .45),
};
const RUBY = ['#9a2040', '#40081a'], RCH = ['#5a1a3a', '#1e0612'], BAR = ['#3a1430', '#10040e'], BRA = ['#9a3050', '#4a0a20'];
/* ---------- drawings ---------- */
function rbunch(x, y, s, k, t, n = 3, cols = RCH) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(0, 0, 1, cols, Math.sin(t * .8 + x) * .03, n); c.restore(); }
function bowl(x, y, s, k, t) {   // a bowl of table grapes
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(-60, -70, .42, RCH, -.2, 3); grapes(60, -64, .4, RCH, .25, 2); grapes(0, -96, .38, RCH, 0, 3);
  c.shadowColor = 'rgba(60,35,10,.3)'; c.shadowBlur = 20; c.shadowOffsetY = 8; const g = c.createLinearGradient(0, -40, 0, 90); g.addColorStop(0, '#f2e6cc'); g.addColorStop(1, '#c8b48a'); c.fillStyle = g;
  c.beginPath(); c.moveTo(-190, -30); c.quadraticCurveTo(-170, 90, 0, 96); c.quadraticCurveTo(170, 90, 190, -30); c.closePath(); c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = '#a8946a'; c.lineWidth = 5; c.stroke();
  c.fillStyle = '#c8b48a'; rr(-60, 92, 120, 22, 8); c.fill(); c.restore(); }
function carafe(x, y, s, k, col) {   // a home carafe of sweet red
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.save(); c.beginPath(); c.moveTo(-30, -180); c.lineTo(30, -180); c.lineTo(34, -110); c.bezierCurveTo(130, -60, 130, 120, 70, 150); c.lineTo(-70, 150); c.bezierCurveTo(-130, 120, -130, -60, -34, -110); c.closePath();
  c.fillStyle = 'rgba(235,240,240,.45)'; c.fill(); c.clip(); c.fillStyle = col; c.fillRect(-140, -20, 280, 180); c.restore(); c.strokeStyle = 'rgba(120,110,90,.6)'; c.lineWidth = 5;
  c.beginPath(); c.moveTo(-30, -180); c.lineTo(30, -180); c.lineTo(34, -110); c.bezierCurveTo(130, -60, 130, 120, 70, 150); c.lineTo(-70, 150); c.bezierCurveTo(-130, 120, -130, -60, -34, -110); c.closePath(); c.stroke();
  c.fillStyle = 'rgba(255,255,255,.4)'; c.beginPath(); c.ellipse(-56, 20, 10, 60, .1, 0, 7); c.fill(); c.restore(); }
function tower(x, y, h, k) {   // a village bell tower: brick shaft, open belfry, pyramid roof; (x, y) is the foot
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.translate(x, y); const w = 150, g = c.createLinearGradient(-w / 2, 0, w / 2, 0); g.addColorStop(0, '#b0603a'); g.addColorStop(.5, '#d0805a'); g.addColorStop(1, '#a0502e');
  c.fillStyle = g; c.fillRect(-w / 2, -h, w, h); c.strokeStyle = 'rgba(90,40,20,.25)'; c.lineWidth = 2; for (let yy = -h + 20; yy < 0; yy += 22) { c.beginPath(); c.moveTo(-w / 2, yy); c.lineTo(w / 2, yy); c.stroke(); }
  c.fillStyle = '#3a2418'; [-34, 34].forEach((dx) => { c.beginPath(); c.moveTo(dx - 22, -h + 150); c.lineTo(dx - 22, -h + 80); c.arc(dx, -h + 80, 22, Math.PI, 0); c.lineTo(dx + 22, -h + 150); c.closePath(); c.fill(); });
  c.fillStyle = K.gold; c.beginPath(); c.arc(-34, -h + 104, 13, 0, 7); c.fill(); c.fillStyle = '#e8dcc0'; c.fillRect(-w / 2 - 10, -h + 150, w + 20, 14); c.fillRect(-w / 2 - 10, -h, w + 20, 16);
  c.fillStyle = '#8a3a22'; c.beginPath(); c.moveTo(-w / 2 - 14, -h); c.lineTo(0, -h - 120); c.lineTo(w / 2 + 14, -h); c.closePath(); c.fill(); c.fillStyle = '#3a2418'; rr(-26, -110, 52, 110, [26, 26, 0, 0]); c.fill(); c.restore(); }
function steps(t, k1, k2, kg) {   // two steps, DOC then DOCG, and a glass that climbs
  c.save(); [[300, 1300, 260, k1, TX.doc], [780, 1300, 470, k2, TX.docg]].forEach(([x, y, h, k, lab], i) => { if (k <= 0) return; const hh = h * io(Math.min(1, k)); c.fillStyle = i ? K.wine : '#c8a86a'; rr(x - 200, y - hh, 400, hh, [18, 18, 0, 0]); c.fill();
    if (k > .6) fitTxt(lab, x, y - hh + 70, 52, 360, { serif: true, w: 800, col: i ? K.foam : K.ink }); }); c.restore();
  if (kg > 0) { const u = io(seg(kg, 0, 1)), x = lerp(300, 780, u), y = lerp(1300 - 260, 1300 - 470, u) - Math.sin(u * Math.PI) * 120; glass(x, y - 130, .55, RUBY[0], RUBY[1], .55, t); } }
function card(x, y, lab, k, t, hot, cols, w = 300) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 18;
  c.fillStyle = hot ? K.wine : K.foam; rr(-w / 2, -120, w, 240, 24); c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = K.gold; c.lineWidth = 4; c.stroke(); grapes(0, -30, .32, cols, 0, 3);
  fitTxt(lab, 0, 80, 38, w - 40, { serif: true, w: 800, col: hot ? K.foam : K.wine }); c.restore(); }
function meterH(x, y, w, v, k, col, ticks) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x, y - 34, w, 68, 34); c.fill(); c.fillStyle = col; rr(x, y - 34, Math.max(68, w * v), 68, 34); c.fill();
  if (ticks) ticks.forEach(([u, s]) => { c.fillStyle = K.bronze; c.fillRect(x + w * u - 2, y + 38, 4, 16); txt(s, x + w * u, y + 78, 30, { w: 800, col: K.bronze }); }); c.restore(); }
function scent(x, y, k, t) {   // wavy lines of scent rising from the glass
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k) * .8; c.strokeStyle = K.wineL; c.lineWidth = 6; c.lineCap = 'round';
  for (let i = -1; i <= 1; i++) { c.beginPath(); for (let j = 0; j <= 20; j++) { const yy = y - j * 14, xx = x + i * 48 + Math.sin(j * .6 + t * 3 + i) * 14; j ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); } c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); glass(300, 1230, 1.0 * Math.min(1.05, pop(t, .35, .5)), RUBY[0], RUBY[1], .55, t);
  rbunch(770, 1020, .75, pop(t, .5, .5), t, 4); magnifier(840, 1080, 120, pop(t, T.rar - .3, .45)); scent(300, 900, seg(t, T.prf - .3, T.prf + .3), t); }
function shWhere(t) { sea(false); if (!RM) return; const M = RM.mf, [cx, cy, s] = camEase([[0, 520, 800, 1.2], [S.where + .3, 500, 800, 1.35]], t), ka = seg(t, T.ast - .4, T.ast);
  drawMap(M, s, cx, cy, [['ITA', K.land2, '#8a6a3a', 2], ['ITA:Piemonte', K.land, '#8a6a3a', 2], ...['Torino', 'Cuneo', 'Vercelli', 'Alessandria'].map((p) => ['ITA/' + p, null, 'rgba(138,106,58,.45)', 1.5]),
    ['ITA/Asti', `rgba(140,42,79,${.08 + .3 * ka})`, K.wine, 2.5]]);
  [['asti', 'Asti', 46], ['alessandria', 'Alessandria', -46]].forEach(([p, n, dy]) => { const [x, y] = mapAt(M, p, s, cx, cy); disc(x, y, 10); tag(n, Math.min(x, 930), y + dy, 1, false, 30); });
  const [x, y] = mapAt(M, 'castagnole', s, cx, cy), k = pop(t, T.cas - .35, .45); if (k > 0) { pin(x, y, k); tag('Castagnole Monferrato', x, y - 92, k, true, 34); } tag(TX.where, 540, 1470, pop(t, T.sol - .2, .45), true, 38); vignette(); }
function shTable(t) { bgPaper(t, .12); bowl(330, 1080, 1.0, pop(t, S.table + .05, .45), t); carafe(790, 1100, .9, pop(t, T.dol - .4, .45), '#7a1a34'); tag(TX.table, 540, 470, pop(t, T.tav - .3, .45), true, 36); }
function shPriest(t) { bgPaper(t, .12); tower(280, 1420, 720, pop(t, S.priest + .05, .45)); calendarPage(860, 650, .42, pop(t, T.ses - .35, .45), '’60', 'anni');
  rbunch(700, 900, .55, pop(t, T.pur - .4, .45), t, 3); const ka = seg(t, T.pur - .1, T.sec - .3); if (ka > 0) arrowLine(700, 1010, 700, 1010 + 100 * ka, 1, K.gold, 10);
  glass(700, 1330, .7 * Math.min(1.05, pop(t, T.sec - .45, .45)), RUBY[0], RUBY[1], .55, t); tag(TX.priest, 540, 470, pop(t, T.par - .2, .45), true, 36); }
function shDoc(t) { bgPaper(t, .1); steps(t, pop(t, S.doc + .05, .5), pop(t, T.dcg - .35, .5), seg(t, T.dcg - .2, T.y10)); tag('1987', 300, 1400, pop(t, T.y87 - .3, .45), false, 38); tag('2010', 780, 1400, pop(t, T.y10 - .3, .45), true, 38); }
function shComuni(t) { hills(t, {}); sun(860, 560, 60, t); const kb = pop(t, T.set - .3, .45); if (kb > 0) { c.save(); c.translate(220, 620); c.scale(Math.min(kb, 1.05), Math.min(kb, 1.05)); disc(0, 0, 80, { bg: K.wine }); txt('7', 0, 26, 92, { serif: true, w: 800, col: K.foam }); c.restore(); }
  c.save(); c.globalAlpha = .88; c.fillStyle = '#faf4e4'; rr(70, 1525, 940, 150, 75); c.fill(); c.restore(); tag(TX.comuni, 540, 470, pop(t, T.col - .4, .45), true, 40); }
function shGrape(t) { bgPaper(t, .1); card(540, 700, 'Ruchè', pop(t, S.grape + .05, .45), t, true, RCH, 340); meterH(140, 1000, 800, .9 * io(seg(t, S.grape + .1, T.p90 + .3)), pop(t, S.grape + .1, .45), K.wine, [[.9, '90%']]);
  card(370, 1290, 'Barbera', pop(t, T.bar - .35, .45), t, false, BAR, 280); card(710, 1290, 'Brachetto', pop(t, T.bra - .35, .45), t, false, BRA, 280); tag(TX.min90, 540, 470, pop(t, T.p90 - .3, .45), true, 42); }
function shNose(t) { bgPaper(t, .12); glass(330, 1180, 1.0 * Math.min(1.05, pop(t, S.nose + .05, .45)), RUBY[0], RUBY[1], .55, t); scent(330, 880, seg(t, T.int - .4, T.int), t);
  aromaDisc('blossom', 790, 760, pop(t, T.aro - .35, .45), null, { r: 100 }); aromaDisc('spice', 790, 1100, pop(t, T.spe - .45, .45), null, { r: 100 }); tag(TX.nose, 540, 470, pop(t, T.int - .2, .45), true, 34); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); c.save(); c.globalAlpha = .55; tower(300, 1560, 640, 1); c.restore(); glass(640, 1260, .95, RUBY[0], RUBY[1], .55, t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.where - .05, shWhere, 0, 0], [S.table - .05, shTable, 0, 1], [S.priest - .05, shPriest, 0, 1], [S.doc - .05, shDoc, 0, 1], [S.comuni - .05, shComuni, 0, 0],
  [S.grape - .05, shGrape, 0, 1], [S.nose - .05, shNose, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
