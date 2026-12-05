/* Reel "Nero d'Avola: the black of Avola" (Dec 2026) — uses kit.js, uses art.js. Named after Avola, a small town near Siracusa in
   south-east Sicily; first described in 1696 as 'Calavrisi', hence the synonym Calabrese, which has nothing to do with Calabria (a
   dialect name meaning 'grape of Avola'); grown almost all over Sicily, it loves sun and heat; full, soft reds, black cherry, plum, a
   touch of spice; with Frappato it makes Cerasuolo di Vittoria, Sicily's only DOCG (wein.plus, "Nero d'Avola"; Falstaff, "Nero
   d'Avola"; Decanter, "Cerasuolo di Vittoria: 50 years of Sicily's only DOCG wine"). Map from Natural Earth (public domain). */
'use strict';
kitScenes(['hook', 'where', 'y1696', 'calabrese', 'island', 'style', 'cerasuolo', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-sunglasses-in-vine-covered-barrel.webp'], ['map', 'tools/social/pilot/nerodavolamap.js']]);
let NM = null; KIT.after = () => { NM = mapP(window.NERODAVOLAMAP); };
const T = {
  nom: wordT(LI('hook'), 'nome', .1), dav: wordT(LI('hook'), 'davola', .7),
  sir: wordT(LI('where'), 'siracusa', .5), sic: wordT(LI('where'), 'sicilia', .97),
  y96: wordT(LI('y1696'), '1696', .45), cal: wordT(LI('y1696'), 'calavrisi', .97),
  cbr: wordT(LI('calabrese'), 'calabrese', .25), cbi: wordT(LI('calabrese'), 'calabria', .4), dia: wordT(LI('calabrese'), 'dialetto', .65), avo: wordT(LI('calabrese'), 'avola', .97),
  is: wordT(LI('island'), 'sicilia', .5), sol: wordT(LI('island'), 'sole', .75),
  pie: wordT(LI('style'), 'pieni', .2), cil: wordT(LI('style'), 'ciliegia', .5), pru: wordT(LI('style'), 'prugna', .7), spz: wordT(LI('style'), 'spezie', .97),
  fra: wordT(LI('cerasuolo'), 'frappato', .2), cer: wordT(LI('cerasuolo'), 'cerasuolo', .45), vit: wordT(LI('cerasuolo'), 'vittoria', .6), doc: wordT(LI('cerasuolo'), 'docg', .85),
  p2: wordT(LI('pay'), 'tutta', .7),
};
const RED = ['#6a1030', '#2a040e'], FRAP = ['#c8405a', '#7a1430'];
/* ---------- drawings ---------- */
function sicily(t, cm, fill = '#d9b27a', layersOnly) { if (!NM) return null; const M = NM.si, [cx, cy, s] = cm; drawMap(M, s, cx, cy, [['MLT', K.land2, '#b49a6c', 1.5], ['ITA', K.land, '#8a6a3a', 2.5], ['ITA:Sicily', fill, '#8a6a3a', 2.5]]); return M; }
function bunch(x, y, s, k, col, t, n = 3) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * Math.min(k, 1.05), s * Math.min(k, 1.05)); grapes(0, 0, 1, col, Math.sin(t + n) * .04, n); c.restore(); }
function oldBook(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(-.05); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#6a3a1e'; rr(-230, -160, 460, 320, 14); c.fill(); c.fillStyle = '#f2e2b8'; rr(-210, -140, 205, 280, 6); c.fill(); rr(5, -140, 205, 280, 6); c.fill();
  c.strokeStyle = 'rgba(122,83,32,.45)'; c.lineWidth = 5; for (let i = 0; i < 6; i++) { [-108, 108].forEach((d) => { c.beginPath(); c.moveTo(d - 80, -100 + i * 40); c.lineTo(d + 80, -100 + i * 40); c.stroke(); }); } c.restore(); }
function signpost(x, y, s, k, word) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#7a5232'; c.fillRect(-12, -200, 24, 360); c.fillStyle = '#c8a060'; c.beginPath(); c.moveTo(-160, -200); c.lineTo(150, -200); c.lineTo(200, -150); c.lineTo(150, -100); c.lineTo(-160, -100); c.closePath(); c.fill();
  c.restore(); c.save(); c.translate(x, y); c.scale(z, z); fitTxt(word, 10, -150, 64, 290, { serif: true, w: 800, col: K.ink }); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .1); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 100); bunch(330, 1080, 1.4, pop(t, .35, .5), GR.black, t, 3); glass(780, 1250, 1, RED[0], RED[1], .65, t * Math.min(1, pop(t, T.dav - .5, .45))); }
function shWhere(t) { sea(false); if (!NM) return; const M = NM.si, [ax, ay] = M.pt.avola; const cm = camEase([[0, 500, 380, .98], [T.sir - .6, ax - 60, ay - 60, 2.2]], t); sicily(t, cm);
  const [px, py] = mapAt(M, 'avola', cm[2], cm[0], cm[1]), [sx, sy] = mapAt(M, 'siracusa', cm[2], cm[0], cm[1]); pin(px, py, pop(t, S.where + .3, .45)); tag('Avola', px - 30, py + 64, pop(t, S.where + .4, .45), true, 44);
  const dk = pop(t, T.sir - .3, .45); if (dk > 0) { c.save(); c.globalAlpha = Math.min(1, dk); c.fillStyle = K.ink; c.beginPath(); c.arc(sx, sy, 14, 0, 7); c.fill(); c.restore(); } tag('Siracusa', sx, sy - 60, dk, false, 38); vignette(); }
function shY1696(t) { bgPaper(t, .1); calendarPage(540, 640, .6, pop(t, T.y96 - .3, .45), '1696', ''); oldBook(540, 1130, 1, pop(t, S.y1696 + .2, .45)); tag(TX.calavrisi, 540, 1350, pop(t, T.cal - .4, .45), true, 50); }
function shCalabrese(t) { bgPaper(t, .1); tag(TX.calabrese, 540, 520, pop(t, T.cbr - .3, .45), true, 54); tag(TX.notcal, 540, 680, pop(t, T.cbi - .2, .45), false, 40); const u = io(seg(t, T.dia - .6, T.dia - .1)); signpost(440, 1180, 1.1, pop(t, T.dia - .3, .45), 'Avola'); bunch(lerp(540, 830, u), lerp(1120, 1350, u), lerp(1.1, .6, u), pop(t, S.calabrese + .05, .45), GR.black, t, 2); }
function shIsland(t) { sea(false); if (!NM) return; const M = NM.si, cm = [500, 370, .98]; sicily(t, cm); const P = [[.3, .4], [.45, .5], [.6, .45], [.75, .6], [.55, .7], [.35, .6], [.2, .55], [.7, .35], [.85, .65]];
  P.forEach(([u, v], i) => { const k = pop(t, S.island + .2 + i * .15, .4); if (k <= 0) return; const [x, y] = atMap(M.w * u, M.h * v, cm[2], cm[0], cm[1]); bunch(x, y, .28, k, GR.black, t, i); });
  sun(950, 470, 64 * Math.min(1, pop(t, T.sol - .3, .45) + .001), t); tag(TX.island, 540, 470, pop(t, T.is - .3, .45), true, 44); tag(TX.sun, 760, 1330, pop(t, T.sol - .2, .45), false, 40); vignette(); }
function shStyle(t) { bgPaper(t, .1); glass(300, 1250, 1.05, RED[0], RED[1], .65, t); tag(TX.full, 300, 560, pop(t, T.pie - .3, .45), true, 42); [['blackcherry', 780, 640, T.cil, TX.cherry], ['plum', 780, 940, T.pru, TX.plum], ['spice', 780, 1240, T.spz, TX.spice]].forEach(([k, x, y, a, lab]) => aromaDisc(k, x, y, pop(t, a - .4, .45), lab, { r: 105 })); }
function shCerasuolo(t) { bgPaper(t, .1); const fk = pop(t, T.fra - .4, .45); bunch(280, 860, .9, pop(t, S.cerasuolo + .05, .45), GR.black, t, 3); tag('Nero d’Avola', 280, 1070, pop(t, S.cerasuolo + .05, .45), false, 32); bunch(800, 860, .9, fk, FRAP, t, 4); tag(TX.frappato, 800, 1070, fk, false, 36);
  const gk = pop(t, T.cer - .4, .45); if (gk > 0) glass(540, 1320, .62 * Math.min(gk, 1.05), '#a8304a', '#5a1028', .65, t); tag(TX.cerasuolo, 540, 470, pop(t, T.cer - .2, .45), true, 46); tag(TX.only, 540, 580, pop(t, T.doc - .3, .45), false, 38); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  if (NM) { const M = NM.si; drawMap(M, .9, 500, 330, [['ITA:Sicily', 'rgba(243,212,136,.22)', 'rgba(243,212,136,.6)', 2]]); }
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(540, 1300, .85, RED[0], RED[1], .65, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.where - .05, shWhere, 0, 0], [S.y1696 - .05, shY1696, 0, 1], [S.calabrese - .05, shCalabrese, 0, 1], [S.island - .05, shIsland, 0, 0], [S.style - .05, shStyle, 0, 1],
  [S.cerasuolo - .05, shCerasuolo, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
