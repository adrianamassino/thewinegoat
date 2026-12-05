/* Reel "Müller-Thurgau: a grape with a name and a surname" (Dec 2026) — uses kit.js, uses art.js. Created in 1882 by Hermann Müller, from the
   Swiss canton of Thurgau, at the Geisenheim grape breeding institute in Germany; a cross of Riesling with Madeleine Royale; also called
   Rivaner, especially for dry wines; used in northern Italy (Wikipedia, "Müller-Thurgau"). The breeder's pedigree said Riesling x Sylvaner,
   genetic testing found Madeleine Royale instead; early ripening, abundant crops, cooler climates; Germany's most prominent white grape until
   Riesling overtook it around the turn of the century (WineMaker, "Müller-Thurgau: Germany's other white grape"). Map from Natural Earth
   (public domain); everything else is drawn (no portraits). */
'use strict';
kitScenes(['hook', 'who', 'gei', 'name', 'dna', 'traits', 'de', 'rivaner', 'italy', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-with-magnifying-glass-behind-wine-books.webp'], ['map', 'tools/social/pilot/mullermap.js']]);
let UM = null; KIT.after = () => { UM = mapP(window.MULLERMAP); };
const T = {
  inv: wordT(LI('hook'), 'inventore', .35), dat: wordT(LI('hook'), 'data', .55), mt: wordT(LI('hook'), 'müllerthurgau', .97),
  y82: wordT(LI('who'), '1882', .25), her: wordT(LI('who'), 'hermann', .4), bot: wordT(LI('who'), 'botanico', .6), tur: wordT(LI('who'), 'turgovia', .97),
  gsh: wordT(LI('gei'), 'geisenheim', .25), ger: wordT(LI('gei'), 'germania', .4), ist: wordT(LI('gei'), 'istituto', .65),
  nom: wordT(LI('name'), 'nome', .55), ter: wordT(LI('name'), 'terra', .97),
  ris: wordT(LI('dna'), 'riesling', .3), sil: wordT(LI('dna'), 'silvaner', .4), dna: wordT(LI('dna'), 'dna', .55), mad: wordT(LI('dna'), 'madeleine', .9),
  pre: wordT(LI('traits'), 'presto', .15), tan: wordT(LI('traits'), 'tanta', .35), cli: wordT(LI('traits'), 'climi', .85),
  bia: wordT(LI('de'), 'bianca', .25), rie: wordT(LI('de'), 'riesling', .6), y2k: wordT(LI('de'), '2000', .97),
  riv: wordT(LI('rivaner'), 'rivaner', .97),
  ita: wordT(LI('italy'), 'italia', .25), nor: wordT(LI('italy'), 'nord', .97),
  p2: wordT(LI('pay'), 'nome', .55),
};
const MT = ['#dde08e', '#9aa03e'], RIE = ['#e0dc80', '#a09a34'], PALE = ['#f2ecbc', '#d8cd78'];
/* ---------- drawings ---------- */
function ubunch(x, y, s, k, t, n = 3, cols = MT) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(0, 0, 1, cols, Math.sin(t * .8 + n) * .03, n); c.restore(); }
function bulb(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); const g = c.createRadialGradient(0, -30, 10, 0, -20, 120); g.addColorStop(0, 'rgba(255,236,150,.9)'); g.addColorStop(1, 'rgba(255,236,150,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, -20, 120, 0, 7); c.fill();
  c.fillStyle = '#f8e48a'; c.beginPath(); c.arc(0, -30, 62, Math.PI * .8, Math.PI * 2.2); c.lineTo(24, 40); c.lineTo(-24, 40); c.closePath(); c.fill(); c.fillStyle = '#9a9a9a'; rr(-28, 40, 56, 40, 8); c.fill(); c.strokeStyle = '#7a7a7a'; c.lineWidth = 4; [52, 64].forEach((yy) => { c.beginPath(); c.moveTo(-28, yy); c.lineTo(28, yy); c.stroke(); }); c.restore(); }
function card(x, y, lab, k, t, hot = false, n = 3, cols = MT, sub) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 18; c.fillStyle = hot ? K.wine : K.foam; rr(-160, -125, 320, 250, 26); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = K.gold; c.lineWidth = 4; c.stroke(); grapes(0, -30, .32, cols, 0, n); fitTxt(lab, 0, 84, 38, 280, { serif: true, w: 800, col: hot ? K.foam : K.wine }); c.restore(); if (sub) tag(sub, x, y + 165, k, false, 28); }
function nameCard(x, y, k, top, big, sub) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 18; c.fillStyle = K.foam; rr(-210, -110, 420, 220, 24); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = K.gold; c.lineWidth = 4; c.stroke(); txt(top, 0, -50, 30, { w: 800, col: K.bronze }); fitTxt(big, 0, 30, 70, 360, { serif: true, w: 800, col: K.wine }); c.restore(); }
function hbar(x, y, w, v, k, col, lab) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = col; rr(x, y - 36, Math.max(72, w * v), 72, 36); c.fill(); c.restore(); tag(lab, x + 10 + Math.max(72, w * v) / 2, y, k, false, 30); }
function chMap(t, cam0, layers) { sea(false); if (!UM) return null; const M = UM.ch, [cx, cy, s] = cam0;
  drawMap(M, s, cx, cy, [['FRA', K.land2, '#b49a6c', 2], ['AUT', K.land2, '#b49a6c', 2], ['LIE', K.land2, '#b49a6c', 1], ['LUX', K.land2, '#b49a6c', 1], ['BEL', K.land2, '#b49a6c', 2], ['NLD', K.land2, '#b49a6c', 2], ...layers]);
  c.save(); cam(cx, cy, s); riverLine(M.riv.Rhine || [], 1, s, 6); c.restore(); return { M, cx, cy, s }; }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 92); ubunch(540, 1060, 1.0, pop(t, .35, .5), t, 4); bulb(250, 860, 1.1, pop(t, T.inv - .35, .45), t);
  calendarPage(830, 860, .5, pop(t, T.dat - .35, .45), '1882', ''); }
function shWho(t) { const kt = seg(t, T.tur - .5, T.tur), m = chMap(t, camEase([[0, 500, 815, 1.0], [S.who + .2, 600, 870, 1.6]], t), [['ITA', K.land2, '#b49a6c', 2], ['DEU', K.land2, '#b49a6c', 2], ['CHE', K.land, '#8a6a3a', 2], ['CHE/Thurgau', `rgba(140,42,79,${.12 + .45 * kt})`, K.wine, 2.5]]); if (!m) return;
  const { M, cx, cy, s } = m, [x, y] = mapAt(M, 'frauenfeld', s, cx, cy); tag('Turgovia', x + 20, y - 70, pop(t, T.tur - .35, .45), true, 36); calendarPage(860, 560, .45, pop(t, T.y82 - .35, .45), '1882', '');
  tag(TX.who, 540, 1470, pop(t, T.her - .3, .45), true, 42); vignette(); }
function shGei(t) { const m = chMap(t, camEase([[0, 600, 870, 1.6], [S.gei + .3, 470, 330, 1.6]], t), [['ITA', K.land2, '#b49a6c', 2], ['CHE', K.land2, '#b49a6c', 2], ['DEU', K.land, '#8a6a3a', 2], ['DEU/Hessen', 'rgba(201,166,70,.25)', '#8a6a3a', 2]]); if (!m) return;
  const { M, cx, cy, s } = m, [x, y] = mapAt(M, 'geisenheim', s, cx, cy), k = pop(t, T.gsh - .35, .45); if (k > 0) { pin(x, y, k); tag('Geisenheim', x, y - 92, k, true, 36); }
  ubunch(x + 210, y + 230, .45, pop(t, T.ist - .4, .45), t, 3); tag(TX.gei, 540, 1470, pop(t, T.ger - .3, .45), true, 44); vignette(); }
function shName(t) { bgPaper(t, .1); nameCard(300, 760, pop(t, S.name + .05, .45), 'cognome', 'Müller'); txt('+', 540, 785, 90 * Math.min(1, pop(t, T.nom, .4)), { serif: true, w: 800, col: K.gold });
  nameCard(780, 760, pop(t, T.ter - .4, .45), 'terra', 'Thurgau'); const k = pop(t, T.ter, .45); if (k > 0) { txt('=', 540, 1010, 90 * Math.min(1, k), { serif: true, w: 800, col: K.gold }); nameCard(540, 1230, k, '', TX.a1); } }
function shDna(t) { bgPaper(t, .1); const ks = seg(t, T.dna - .2, T.dna + .3); card(290, 700, 'Riesling', pop(t, T.ris - .35, .45), t, false, 3, RIE);
  c.save(); c.globalAlpha = 1 - .7 * ks; card(790, 700, 'Silvaner', pop(t, T.sil - .35, .45), t, false, 2); c.restore(); crossX(790, 700, 110, pop(t, T.dna - .1, .4));
  card(790, 700, 'Madeleine Royale', pop(t, T.mad - .45, .45) * (t > T.mad - .45 ? 1 : 0), t, false, 4); txt('×', 540, 725, 90 * Math.min(1, pop(t, T.ris, .4)), { serif: true, w: 800, col: K.gold });
  card(540, 1170, TX.a1, pop(t, S.dna + .05, .45), t, true, 4); const kh = pop(t, T.dna - .3, .45); if (kh > 0) { c.save(); c.globalAlpha = Math.min(1, kh); helix(900, 1200, 1.0, t); c.restore(); } }
function shTraits(t) { bgPaper(t, .14); const kq = pop(t, T.pre - .4, .45); if (kq > 0) { c.save(); c.globalAlpha = Math.min(1, kq); hourglass(250, 720, .7 * Math.min(kq, 1.05), .85); c.restore(); tag('presto', 250, 860, kq, false, 32); }   // early ripening: no month is claimed ubunch(540, 1000, 1.1, pop(t, S.traits + .05, .45), t, 4); ubunch(410, 1060, .7, pop(t, T.tan - .35, .45), t, 2); ubunch(670, 1060, .7, pop(t, T.tan - .25, .45), t, 3);
  const kc = pop(t, T.cli - .5, .45); if (kc > 0) { c.save(); c.globalAlpha = Math.min(1, kc); cloud(820, 690, 1.0, t); snowflake(900, 790, 26, 1, '#8fb4d0'); c.restore(); } tag(TX.traits, 540, 1440, pop(t, T.tan - .2, .45), true, 36); }
function shDe(t) { bgPaper(t, .1); const u = io(seg(t, T.rie - .3, T.y2k)); hbar(180, 760, 720, .9 - .45 * u, pop(t, S.de + .05, .45), K.gold, TX.a1); hbar(180, 940, 720, .5 + .45 * u, pop(t, T.rie - .45, .45), K.wine, 'Riesling');
  calendarPage(820, 1200, .5, pop(t, T.y2k - .45, .45), '2000', 'circa'); tag(TX.de, 540, 470, pop(t, T.bia - .3, .45), true, 40); }
function shRivaner(t) { bgPaper(t, .12); glass(300, 1150, .95 * Math.min(1.05, pop(t, S.rivaner + .05, .45)), PALE[0], PALE[1], .5, t); nameCard(760, 960, pop(t, T.riv - .5, .45), 'secco', 'Rivaner'); tag(TX.rivaner, 540, 470, pop(t, T.riv - .35, .45), true, 46); }
function shItaly(t) { const ki = seg(t, T.ita - .4, T.ita), m = chMap(t, camEase([[0, 470, 330, 1.6], [S.italy + .2, 600, 1300, 1.3]], t), [['DEU', K.land2, '#b49a6c', 2], ['CHE', K.land2, '#b49a6c', 2], ['ITA', `rgba(201,166,70,${.3 + .4 * ki})`, '#8a6a3a', 2]]); if (!m) return;
  ubunch(620, 1240, .5, pop(t, T.nor - .5, .45), t, 3); tag(TX.italy, 540, 1470, pop(t, T.ita - .3, .45), true, 44); vignette(); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(540, 1250, .95, PALE[0], PALE[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.who - .05, shWho, 0, 0], [S.gei - .05, shGei, 0, 0], [S.name - .05, shName, 0, 1], [S.dna - .05, shDna, 0, 1], [S.traits - .05, shTraits, 0, 1],
  [S.de - .05, shDe, 0, 1], [S.rivaner - .05, shRivaner, 0, 1], [S.italy - .05, shItaly, 0, 0], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
