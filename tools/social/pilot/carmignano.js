/* Reel "Carmignano: protected since 1716" (Dec 2026) — uses kit.js, uses art.js. In 1716 an edict of Grand Duke Cosimo III de' Medici set the
   bounds of four wine areas (Chianti, Carmignano, Pomino, Val d'Arno di Sopra) and protected their names; a small area on the hills
   around Carmignano, near Prato; Sangiovese was blended with Cabernet already in the 1800s; in 1975 Carmignano was the first DOC to allow
   Cabernet officially; DOCG since 1990; Sangiovese at least 50%, Cabernet 10-20%; the Riserva ages at least three years (Wikipedia,
   "Carmignano DOCG"). Map from Natural Earth (public domain); everything else is drawn (no coats of arms). */
'use strict';
kitScenes(['hook', 'y1716', 'where', 'cab', 'y1975', 'docg', 'rules', 'ris', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-reading-wine-books-with-red-wine.webp'], ['map', 'tools/social/pilot/carmignanomap.js']]);
let CM = null; KIT.after = () => { CM = mapP(window.CARMIGNANOMAP); };
const T = {
  pro: wordT(LI('hook'), 'protetto', .4), leg: wordT(LI('hook'), 'legge', .55), y16: wordT(LI('hook'), '1716', .75),
  ban: wordT(LI('y1716'), 'bando', .15), med: wordT(LI('y1716'), 'medici', .45), con: wordT(LI('y1716'), 'confini', .55), qua: wordT(LI('y1716'), 'quattro', .65), car: wordT(LI('y1716'), 'carmignano', .85),
  pic: wordT(LI('where'), 'piccola', .25), col: wordT(LI('where'), 'colline', .45), cr2: wordT(LI('where'), 'carmignano', .7), pra: wordT(LI('where'), 'prato', .97),
  ott: wordT(LI('cab'), 'nellottocento', .3), san: wordT(LI('cab'), 'sangiovese', .55), cab: wordT(LI('cab'), 'cabernet', .97),
  y75: wordT(LI('y1975'), '1975', .15), pri: wordT(LI('y1975'), 'prima', .35), cb2: wordT(LI('y1975'), 'cabernet', .97),
  y90: wordT(LI('docg'), '1990', .4), dcg: wordT(LI('docg'), 'docg', .9),
  sg2: wordT(LI('rules'), 'sangiovese', .15), met: wordT(LI('rules'), 'metà', .45), cb3: wordT(LI('rules'), 'cabernet', .65), p20: wordT(LI('rules'), '20', .97),
  ris: wordT(LI('ris'), 'riserva', .3), tre: wordT(LI('ris'), 'tre', .8),
  p2: wordT(LI('pay'), 'protetto', .4),
};
const RUBY = ['#8a1a34', '#3a0614'], SAN = ['#4a1438', '#16040e'], CAB = ['#2a0e2a', '#0a0208'];
/* ---------- drawings ---------- */
function decree(x, y, w, h, k, rot = -.03) {   // a printed edict: a parchment with a heading, lines and a wax seal
  if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(60,40,10,.35)'; c.shadowBlur = 24; c.fillStyle = '#efdcb0'; rr(-w / 2, -h / 2, w, h, 14); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = 'rgba(110,70,30,.6)'; rr(-w / 2 + 60, -h / 2 + 50, w - 120, 22, 6); c.fill(); c.strokeStyle = 'rgba(110,70,30,.45)'; c.lineWidth = 4;
  for (let i = 0; i < 9; i++) { const yy = -h / 2 + 110 + i * (h - 220) / 8; c.beginPath(); c.moveTo(-w / 2 + 50, yy); c.lineTo(w / 2 - 50 - (i % 3) * 30, yy); c.stroke(); }
  c.fillStyle = '#b3262e'; c.beginPath(); c.arc(w / 2 - 80, h / 2 - 70, 32, 0, 7); c.fill(); c.fillStyle = '#8a1a20'; c.beginPath(); c.arc(w / 2 - 80, h / 2 - 70, 19, 0, 7); c.fill(); c.restore(); }
function zoneCard(x, y, lab, k, hot) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05) * (1 + .06 * hot); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 16; c.fillStyle = hot > .5 ? K.wine : K.foam; rr(-210, -70, 420, 140, 22); c.fill();
  c.shadowColor = 'transparent'; c.strokeStyle = K.gold; c.lineWidth = 4 + 4 * hot; c.stroke(); fitTxt(lab, 0, 14, 40, 380, { serif: true, w: 800, col: hot > .5 ? K.foam : K.wine }); c.restore(); }
function cbunch(x, y, s, k, t, n = 3, cols = SAN) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(0, 0, 1, cols, Math.sin(t * .8 + x) * .03, n); c.restore(); }
function stackBar(x, y, w, k, uS, uC) {   // Sangiovese at least 50%, Cabernet 10-20% (hatched part: the allowed range), the rest other grapes
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x, y - 50, w, 100, 30); c.fill(); c.fillStyle = SAN[0]; rr(x, y - 50, Math.max(60, w * .5 * uS), 100, 30); c.fill();
  if (uC > 0) { c.fillStyle = CAB[0]; c.fillRect(x + w * .5, y - 50, w * .1 * Math.min(1, uC * 2), 100); if (uC > .5) { c.save(); c.beginPath(); c.rect(x + w * .6, y - 50, w * .1, 100); c.clip(); c.strokeStyle = CAB[0]; c.lineWidth = 10;
    for (let i = -6; i < 12; i++) { c.beginPath(); c.moveTo(x + w * .6 + i * 22, y + 50); c.lineTo(x + w * .6 + i * 22 + 60, y - 50); c.stroke(); } c.restore(); } }
  [[.5, '50%']].forEach(([v, s]) => { c.fillStyle = K.bronze; c.fillRect(x + w * v - 2, y + 54, 4, 20); txt(s, x + w * v, y + 104, 30, { w: 800, col: K.bronze }); }); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 100); glass(290, 1240, .95 * Math.min(1.05, pop(t, .35, .5)), RUBY[0], RUBY[1], .55, t);
  decree(770, 1100, 380, 500, pop(t, T.leg - .4, .45), .05); calendarPage(800, 760, .4, pop(t, T.y16 - .4, .45), '1716', ''); }
function shY1716(t) { bgPaper(t, .1); crown(540, 560, .6, pop(t, S.y1716 + .05, .45), t); const Z = ['Chianti', 'Carmignano', 'Pomino', 'Val d’Arno di Sopra'];
  Z.forEach((n, i) => zoneCard(540, 820 + i * 170, n, pop(t, T.qua - .4 + i * .12, .45), i === 1 ? seg(t, T.car - .3, T.car) : 0)); tag(TX.y1716, 540, 430, pop(t, T.ban - .3, .45), true, 36); }
function shWhere(t) { sea(false); if (!CM) return; const M = CM.tc, [cx, cy, s] = camEase([[0, 500, 480, 1.1], [S.where + .2, 470, 470, 1.3]], t), kp = seg(t, T.pra - .5, T.pra);
  drawMap(M, s, cx, cy, [['ITA', K.land2, '#8a6a3a', 2], ['ITA:Toscana', K.land, '#8a6a3a', 2.5], ['ITA/Firenze', null, 'rgba(138,106,58,.45)', 1.5], ['ITA/Pistoia', null, 'rgba(138,106,58,.45)', 1.5], ['ITA/Prato', `rgba(140,42,79,${.08 + .3 * kp})`, K.wine, 2]]);
  [['firenze', 'Firenze', 46], ['prato', 'Prato', -46], ['pistoia', 'Pistoia', -46]].forEach(([p, n, dy]) => { const [x, y] = mapAt(M, p, s, cx, cy); disc(x, y, 10); tag(n, x, y + dy, 1, false, 30); });
  const [x, y] = mapAt(M, 'carmignano', s, cx, cy), k = pop(t, T.cr2 - .35, .45); if (k > 0) { pin(x, y, k); tag('Carmignano', x, y - 92, k, true, 36); } tag(TX.where, 540, 1470, pop(t, T.col - .3, .45), true, 36); vignette(); }
function shCab(t) { bgPaper(t, .1); cbunch(300, 760, .75, pop(t, T.san - .4, .45), t, 4, SAN); cbunch(780, 760, .75, pop(t, T.cab - .4, .45), t, 3, CAB); tag('Sangiovese', 300, 990, pop(t, T.san - .3, .45), true, 36); tag('Cabernet', 780, 990, pop(t, T.cab - .3, .45), false, 36);
  glass(540, 1330, .65 * Math.min(1.05, pop(t, S.cab + .05, .45)), RUBY[0], RUBY[1], .55, t); const [cb, ...cs] = 'XIX secolo'.split(' '); calendarPage(870, 470, .36, pop(t, T.ott - .4, .45), cb, cs.join(' ')); }
function shY1975(t) { bgPaper(t, .12); bottleB(320, 1130, 1.1, pop(t, S.y1975 + .05, .45), { glass: '#2a0a14', label: '#f2e6c8', band: K.wine }); stamp('DOC 1975', 760, 780, pop(t, T.y75 - .3, .4), -.08);
  cbunch(760, 1080, .6, pop(t, T.cb2 - .45, .45), t, 3, CAB); tag(TX.y1975, 540, 1430, pop(t, T.pri - .3, .45), true, 34); }
function shDocg(t) { bgPaper(t, .12); glass(330, 1180, 1.0 * Math.min(1.05, pop(t, S.docg + .05, .45)), RUBY[0], RUBY[1], .55, t); calendarPage(790, 760, .5, pop(t, T.y90 - .4, .45), '1990', ''); stamp('DOCG', 790, 1130, pop(t, T.dcg - .3, .4), .08, K.wine); }
function shRules(t) { bgPaper(t, .1); stackBar(140, 1000, 800, pop(t, S.rules + .05, .45), io(seg(t, S.rules + .1, T.met)), seg(t, T.cb3 - .3, T.p20)); cbunch(300, 700, .55, pop(t, T.sg2 - .4, .45), t, 3, SAN); cbunch(780, 700, .55, pop(t, T.cb3 - .4, .45), t, 3, CAB);
  tag(TX.rules, 540, 1300, pop(t, T.met - .3, .45), true, 34); }
function shRis(t) { bgPaper(t, .12); const kh = pop(t, S.ris + .05, .45); if (kh > 0) { c.save(); c.translate(300, 1000); const z = Math.min(1.05, kh); c.scale(z, z); hourglass(0, 0, 1.3, io(seg(t, S.ris + .2, T.tre + .5))); c.restore(); }
  calendarPage(780, 760, .5, pop(t, T.tre - .45, .45), '3', 'anni'); bottleB(780, 1220, .8, pop(t, T.ris - .4, .45), { glass: '#2a0a14', label: '#f2e6c8', band: K.wine }); tag(TX.ris, 540, 470, pop(t, T.ris - .3, .45), true, 38); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); decree(760, 1240, 300, 400, 1, .06); glass(380, 1270, .95, RUBY[0], RUBY[1], .55, t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.y1716 - .05, shY1716, 0, 1], [S.where - .05, shWhere, 0, 0], [S.cab - .05, shCab, 0, 1], [S.y1975 - .05, shY1975, 0, 1], [S.docg - .05, shDocg, 0, 1],
  [S.rules - .05, shRules, 0, 1], [S.ris - .05, shRis, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
