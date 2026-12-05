/* Reel "DOCG, DOC, IGT: the Italian wine pyramid" (Dec 2026) — uses kit.js, uses art.js. Four steps: wine without a denomination, IGT,
   DOC, DOCG; under EU law DOC and DOCG are PDO (DOP), IGT is PGI (IGP); a wine must have been DOC for at least seven years to become DOCG;
   each DOCG bottle carries a seal with a series and an identification number; Barolo, Brunello di Montalcino and Vino Nobile di
   Montepulciano became DOCG in 1980; about 80 DOCG and over 330 DOC today (Wine with Seth, "Italian Wine Classification", 2026 counts:
   79 DOCG, 332 DOC). Everything is drawn (no State emblem, no real labels, no brands). */
'use strict';
kitScenes(['hook', 'base', 'igt', 'doc', 'docg', 'dop', 'seven', 'seal', 'first', 'count', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-with-glasses-and-pencil-on-wine-books.webp']]);
const T = {
  et: wordT(LI('hook'), 'sulletichetta', .6), pir: wordT(LI('hook'), 'piramide', .97),
  bas: wordT(LI('base'), 'base', .2), den: wordT(LI('base'), 'denominazione', .97),
  igt: wordT(LI('igt'), 'ligt', .1), tip: wordT(LI('igt'), 'tipica', .55), igp: wordT(LI('igt'), 'unigp', .97),
  doc: wordT(LI('doc'), 'doc', .25), con: wordT(LI('doc'), 'controllata', .97),
  cim: wordT(LI('docg'), 'cima', .2), dg: wordT(LI('docg'), 'docg', .35), gar: wordT(LI('docg'), 'garantita', .97),
  eur: wordT(LI('dop'), 'europea', .3), dop: wordT(LI('dop'), 'dop', .97),
  set: wordT(LI('seven'), 'sette', .9),
  con2: wordT(LI('seal'), 'contrassegno', .7), num: wordT(LI('seal'), 'numero', .97),
  y80: wordT(LI('first'), '1980', .3), bar: wordT(LI('first'), 'barolo', .55), bru: wordT(LI('first'), 'brunello', .7), nob: wordT(LI('first'), 'nobile', .9),
  ott: wordT(LI('count'), 'ottanta', .5), tre: wordT(LI('count'), 'trecentotrenta', .97),
  p2: wordT(LI('pay'), 'docg', .95),
};
const TIERS = [['Vino', '#e8dcc0', 900], ['IGT', '#d8b870', 700], ['DOC', '#a8543a', 500], ['DOCG', '#5e1230', 300]];
/* ---------- drawings ---------- */
function pyramid(t, cy, s, ks, lit, dim) {   // four steps of the pyramid, bottom to top; ks[i] 0..1 shows each step, lit = the step to highlight
  c.save(); c.translate(540, cy); c.scale(s, s); TIERS.forEach(([n, col, w], i) => { const k = ks[i]; if (k <= 0) return; const y = -i * 160, w2 = i < 3 ? TIERS[i + 1][2] + 60 : w - 120;
    c.save(); c.globalAlpha = Math.min(1, k) * (lit < 0 || lit === i || !dim ? 1 : .45); c.translate(0, (1 - Math.min(1, k)) * 40); c.fillStyle = col; c.beginPath(); c.moveTo(-w / 2, y); c.lineTo(w / 2, y); c.lineTo(w2 / 2, y - 150); c.lineTo(-w2 / 2, y - 150); c.closePath(); c.fill();
    if (lit === i) { c.strokeStyle = K.gold; c.lineWidth = 8; c.stroke(); } txt(n, 0, y - 74, i === 0 ? 64 : 58, { serif: true, w: 800, col: i < 2 ? K.ink : K.foam }); c.restore(); }); c.restore(); }
function bracket(x, y0, y1, k, label, dark) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = dark ? K.wine : K.bronze; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y0); c.lineTo(x + 30, y0); c.lineTo(x + 30, y1); c.lineTo(x, y1); c.stroke(); c.restore();
  tag(label, x + 96, (y0 + y1) / 2, k, dark, 38); }
function sealedNeck(x, y, s, k, n) {   // the neck of a bottle with a numbered strip across the capsule (generic, no emblem)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#2a0a14'; c.beginPath(); c.moveTo(-60, 400); c.lineTo(-60, 150); c.bezierCurveTo(-60, 60, -36, 40, -34, -40); c.lineTo(-34, -260); c.lineTo(34, -260); c.lineTo(34, -40);
  c.bezierCurveTo(36, 40, 60, 60, 60, 150); c.lineTo(60, 400); c.closePath(); c.fill(); c.fillStyle = K.wine; rr(-40, -280, 80, 200, 10); c.fill();
  c.save(); c.rotate(-.04); c.fillStyle = '#f4e8d4'; rr(-150, -200, 300, 64, 10); c.fill(); c.strokeStyle = '#8aa86a'; c.lineWidth = 6; rr(-142, -192, 284, 48, 8); c.stroke(); txt(n, 0, -168, 30, { w: 800, col: K.ink }); c.restore(); c.restore(); }
function counter(v, x, y, size, unit, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); txt(v, x, y, size, { serif: true, w: 800, col: K.wine }); txt(unit, x, y + size * .62, size * .34, { w: 800, col: K.bronze }); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .14); pyramid(t, 1300, .9, TIERS.map((_, i) => pop(t, T.pir - .8 + i * .15, .45)), -1, false); const k = pop(t, T.et - .4, .45); if (k > 0) for (let i = 0; i < 3; i++) qmark(240 + i * 300, 620, 46, k); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 92); }
function shBase(t) { bgPaper(t, .12); pyramid(t, 1300, 1.0, [pop(t, S.base + .05, .45), 0, 0, 0], 0, true); tag('senza denominazione', 540, 560, pop(t, T.den - .4, .45), true, 40); }
function shIgt(t) { bgPaper(t, .12); pyramid(t, 1300, 1.0, [1, pop(t, S.igt + .05, .45), 0, 0], 1, true); tag('Indicazione Geografica Tipica', 540, 520, pop(t, T.tip - .5, .45), false, 34); tag('in Europa: IGP', 540, 620, pop(t, T.igp - .4, .45), true, 40); }
function shDoc(t) { bgPaper(t, .12); pyramid(t, 1300, 1.0, [1, 1, pop(t, S.doc + .05, .45), 0], 2, true); tag('Denominazione di Origine Controllata', 540, 560, pop(t, T.con - .6, .45), true, 32); }
function shDocg(t) { bgPaper(t, .12); pyramid(t, 1300, 1.0, [1, 1, 1, pop(t, S.docg + .05, .45)], 3, true); tag('G = Garantita', 540, 560, pop(t, T.gar - .5, .45), true, 46); }
function shDop(t) { bgPaper(t, .12); pyramid(t, 1300, .92, [1, 1, 1, 1], -1, false); const s = .92, y = (i) => 1300 - (i * 160 + 150) * s, yb = (i) => 1300 - i * 160 * s;
  bracket(760, y(3), yb(2), pop(t, T.dop - .5, .45), 'DOP', true); bracket(820, y(1), yb(1), pop(t, T.dop - .2, .45), 'IGP', false); tag('Unione Europea', 540, 560, pop(t, T.eur - .3, .45), false, 40); }
function shSeven(t) { bgPaper(t, .12); const k = pop(t, S.seven + .05, .45); tag('DOC', 150, 900, k, true, 44); for (let i = 0; i < 7; i++) { const ki = pop(t, S.seven + .3 + i * .18, .4); if (ki > 0) calendarPage(270 + i * 92, 900, .2, ki, String(i + 1), 'anno'); }
  tag('DOCG', 950, 900, pop(t, T.set - .1, .45), true, 44); tag(TX.seven, 540, 1150, pop(t, T.set - .3, .45), false, 40); }
function shSeal(t) { bgPaper(t, .12); sealedNeck(540, 1000, 1.25, pop(t, S.seal + .05, .45), 'DOCG · ' + String(Math.round(1234567 * io(seg(t, T.con2 - .3, T.num)))).padStart(7, '0')); tag(TX.seal, 540, 1420, pop(t, T.num - .4, .45), true, 40); }
function shFirst(t) { bgPaper(t, .12); calendarPage(540, 560, .55, pop(t, S.first + .05, .45), '1980', ''); stamp('DOCG', 800, 600, pop(t, S.first + .25, .4), -.08); [['Barolo', T.bar], ['Brunello di Montalcino', T.bru], ['Vino Nobile di Montepulciano', T.nob]].forEach(([n, tt], i) => {
    const x = 190 + i * 325, k = pop(t, tt - .45, .45), kb = pop(t, Math.min(tt - .45, S.first + .3 + i * .15), .45); bottleB(x, 1080, .85, kb, { glass: '#2a0a14', label: '#f2e6c8', band: K.wine }); if (k > 0) { c.save(); c.translate(x, 1080); c.scale(.85 * Math.min(kb, 1.05), .85 * Math.min(kb, 1.05)); c.globalAlpha = Math.min(1, k); fitTxt(n, 0, 70, 30, 120, { serif: true, w: 800, col: K.ink }); c.restore(); }
    tag(n, x, i === 1 ? 1410 : 1330, k, true, 28); }); }
function shCount(t) { bgPaper(t, .12); counter('~' + Math.round(80 * io(seg(t, S.count + .1, T.ott + .2))), 270, 860, 170, 'DOCG', pop(t, S.count + .05, .45)); counter(Math.round(330 * io(seg(t, T.ott, T.tre + .2))) + '+', 810, 860, 170, 'DOC', pop(t, T.ott - .2, .45));
  tag(TX.count, 540, 1300, pop(t, T.tre - .4, .45), true, 36); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); pyramid(t, 1460, .8, [1, 1, 1, 1], 3, false); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.base - .05, shBase, 0, 1], [S.igt - .05, shIgt, 0, 1], [S.doc - .05, shDoc, 0, 1], [S.docg - .05, shDocg, 0, 1], [S.dop - .05, shDop, 0, 1], [S.seven - .05, shSeven, 0, 1],
  [S.seal - .05, shSeal, 0, 1], [S.first - .05, shFirst, 0, 1], [S.count - .05, shCount, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
