/* Reel "Albana: Italy's first white DOCG" (Dec 2026) — uses kit.js, uses art.js. In 1987 Albana became Italy's first white wine to earn DOCG
   status; renamed Romagna Albana in 2011; at least 95% Albana; four DOCG styles: secco, amabile, dolce, passito; an unusual tannic grip from
   the grape's thick skins; peach, apricot, citrus peel, acacia, almond; passito: honey, dried apricot (Wine with Seth, "Albana di Romagna DOCG").
   The legend: in 435 Galla Placidia was served the wine in a simple terracotta jug and said it should be drunk in gold ("berti in oro"),
   and the village became Bertinoro (Wikipedia, "Romagna Albana"). Map from Natural Earth (public domain); everything else is drawn (no
   portraits). */
'use strict';
kitScenes(['hook', 'y1987', 'legend', 'bert', 'rules', 'tann', 'aromas', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-lying-on-wine-books-with-vine-leaves.webp'], ['map', 'tools/social/pilot/albanamap.js']]);
let AM = null; KIT.after = () => { AM = mapP(window.ALBANAMAP); };
const T = {
  pri: wordT(LI('hook'), 'primo', .1), rom: wordT(LI('hook'), 'romagna', .7), alb: wordT(LI('hook'), 'lalbana', .97),
  y87: wordT(LI('y1987'), '1987', .3), y11: wordT(LI('y1987'), '2011', .55),
  y435: wordT(LI('legend'), '435', .3), bro: wordT(LI('legend'), 'brocca', .6), oro: wordT(LI('legend'), 'oro', .97),
  fra: wordT(LI('bert'), 'frase', .25), ber: wordT(LI('bert'), 'bertinoro', .97),
  p95: wordT(LI('rules'), '95', .2), sec: wordT(LI('rules'), 'secco', .65), ama: wordT(LI('rules'), 'amabile', .75), dol: wordT(LI('rules'), 'dolce', .85), pas: wordT(LI('rules'), 'passito', .97),
  buc: wordT(LI('tann'), 'buccia', .2), tan: wordT(LI('tann'), 'tannino', .6),
  pes: wordT(LI('aromas'), 'pesca', .15), alb2: wordT(LI('aromas'), 'albicocca', .3), man: wordT(LI('aromas'), 'mandorla', .45), mie: wordT(LI('aromas'), 'miele', .75),
  p2: wordT(LI('pay'), 'da', .6),
};
const AB = ['#e8d47a', '#b0902a'], GOLD = ['#f0d070', '#c09020'], ST = [['#f4ecbc', '#dccd74'], ['#f0dc90', '#d0b448'], ['#ecc860', '#c09020'], ['#e0a038', '#9a5a10']];
/* ---------- drawings ---------- */
function abunch(x, y, s, k, t, n = 3) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(0, 0, 1, AB, Math.sin(t * .8 + n) * .03, n); c.restore(); }
function jug(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#c87a48'; c.beginPath(); c.moveTo(-60, -120); c.lineTo(60, -120); c.quadraticCurveTo(130, 0, 75, 130); c.lineTo(-75, 130); c.quadraticCurveTo(-130, 0, -60, -120); c.fill();
  c.strokeStyle = '#c87a48'; c.lineWidth = 18; c.beginPath(); c.arc(95, -20, 52, -1.2, 1.2); c.stroke(); c.fillStyle = '#a85a30'; c.beginPath(); c.moveTo(-70, -120); c.quadraticCurveTo(-110, -112, -140, -70); c.lineTo(-118, -60); c.quadraticCurveTo(-96, -94, -60, -108); c.fill(); c.restore(); }
function goblet(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); const g = c.createLinearGradient(-110, 0, 110, 0); g.addColorStop(0, '#a8761c'); g.addColorStop(.5, '#f6dc7a'); g.addColorStop(1, '#a8761c'); c.fillStyle = g;
  c.beginPath(); c.moveTo(-110, -160); c.lineTo(110, -160); c.quadraticCurveTo(100, 10, 20, 40); c.lineTo(20, 150); c.lineTo(80, 180); c.lineTo(-80, 180); c.lineTo(-20, 150); c.lineTo(-20, 40); c.quadraticCurveTo(-100, 10, -110, -160); c.fill();
  c.fillStyle = 'rgba(255,255,255,.4)'; c.beginPath(); c.ellipse(-50, -90, 12, 50, .1, 0, 7); c.fill(); c.restore(); for (let i = 0; i < 6; i++) sparkle(x + (rnd(i) - .5) * 260 * s, y - 120 * s + (rnd(i + 3) - .5) * 200 * s, Math.min(1, k) * (.5 + .5 * Math.sin(t * 3 + i)), 7, 30); }
function berry(x, y, r, k) {   // a white grape cut in half: a thick skin around the pulp
  if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#b8a040'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.fillStyle = '#eee6b0'; c.beginPath(); c.arc(0, 0, r * .78, 0, 7); c.fill();
  c.fillStyle = '#b89a6a'; [[-.25, .1], [.25, .1]].forEach(([a, b]) => { c.beginPath(); c.ellipse(a * r, b * r, r * .1, r * .16, a * 2, 0, 7); c.fill(); }); c.restore(); }
function apricot(x, y, r) { c.save(); c.translate(x, y); const g = c.createRadialGradient(-r * .2, -r * .2, 3, 0, 0, r * .7); g.addColorStop(0, '#ffc070'); g.addColorStop(1, '#e07a20'); c.fillStyle = g; c.beginPath(); c.arc(0, r * .05, r * .55, 0, 7); c.fill();
  c.strokeStyle = 'rgba(160,70,10,.45)'; c.lineWidth = r * .05; c.beginPath(); c.moveTo(0, -r * .45); c.quadraticCurveTo(r * .18, 0, 0, r * .55); c.stroke(); c.restore(); }
function almond(x, y, r) { c.save(); c.translate(x, y); c.rotate(.5); const g = c.createRadialGradient(-r * .1, -r * .2, 3, 0, 0, r * .6); g.addColorStop(0, '#e0b888'); g.addColorStop(1, '#a8733e'); c.fillStyle = g;
  c.beginPath(); c.moveTo(0, -r * .6); c.bezierCurveTo(r * .42, -r * .3, r * .38, r * .4, 0, r * .62); c.bezierCurveTo(-r * .38, r * .4, -r * .42, -r * .3, 0, -r * .6); c.fill(); c.restore(); }
function meterH(x, y, w, v, k, col, ticks) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x, y - 34, w, 68, 34); c.fill(); c.fillStyle = col; rr(x, y - 34, Math.max(68, w * v), 68, 34); c.fill();
  if (ticks) ticks.forEach(([u, s]) => { c.fillStyle = K.bronze; c.fillRect(x + w * u - 2, y + 38, 4, 16); txt(s, x + w * u, y + 78, 30, { w: 800, col: K.bronze }); }); c.restore(); }
function rosette(x, y, s, k, text) {   // a prize rosette: pleated ring, two tails, the number in the middle
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = K.wineL; [[-1, -.25], [1, .25]].forEach(([sg, rot]) => { c.save(); c.rotate(rot);
    c.beginPath(); c.moveTo(sg * 20, 40); c.lineTo(sg * 60, 210); c.lineTo(sg * 30, 186); c.lineTo(sg * 8, 220); c.lineTo(-sg * 20, 50); c.closePath(); c.fill(); c.restore(); });
  c.shadowColor = 'rgba(60,20,30,.35)'; c.shadowBlur = 20; c.shadowOffsetY = 8; c.fillStyle = K.wine; c.beginPath(); for (let i = 0; i <= 48; i++) { const an = i / 48 * Math.PI * 2, r = i % 2 ? 112 : 128; i ? c.lineTo(Math.cos(an) * r, Math.sin(an) * r) : c.moveTo(Math.cos(an) * r, Math.sin(an) * r); } c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = K.foam; c.beginPath(); c.arc(0, 0, 86, 0, 7); c.fill(); c.strokeStyle = K.gold; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, 74, 0, 7); c.stroke(); fitTxt(text, 0, 8, 92, 120, { serif: true, w: 800, col: K.wine }); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); glass(330, 1160, 1.0 * Math.min(1.05, pop(t, .35, .5)), GOLD[0], GOLD[1], .5, t);
  rosette(780, 960, 1.15, pop(t, T.pri - .3, .45), '1º'); abunch(780, 1300, .55, pop(t, T.alb - .5, .45), t, 3); }
function shY1987(t) { bgPaper(t, .12); bottleB(320, 1130, 1.15, pop(t, S.y1987 + .05, .45), { glass: '#e6d48a', label: '#f2e6c8', band: K.gold }); stamp(TX.y1987, 760, 760, pop(t, T.y87 - .35, .4), -.08, K.wine);
  const k = pop(t, T.y11 - .35, .45); if (k > 0) { tag('2011', 760, 980, k, false, 34); tag(TX.name, 760, 1080, k, true, 38); } }
function shLegend(t) { bgPaper(t, .14); calendarPage(300, 600, .55, pop(t, S.legend + .05, .45), '435', ''); jug(330, 1150, 1.1, pop(t, T.bro - .4, .45)); goblet(790, 1130, 1.1, pop(t, T.oro - .5, .45), t);
  tag(TX.legend, 540, 1460, pop(t, T.oro - .35, .45), true, 46); }
function shBert(t) { sea(false); if (!AM) return; const M = AM.ro, [cx, cy, s] = camEase([[0, 500, 471, 1.0], [S.bert + .3, 560, 500, 1.4]], t);
  drawMap(M, s, cx, cy, [['SMR', K.land2, '#b49a6c', 1], ['ITA', K.land, '#8a6a3a', 2], ['ITA:Toscana', K.land2, 'rgba(138,106,58,.5)', 1.5], ['ITA:Marche', K.land2, 'rgba(138,106,58,.5)', 1.5], ['ITA/Bologna', null, 'rgba(138,106,58,.5)', 1.5], ['ITA/Ravenna', null, 'rgba(138,106,58,.5)', 1.5], ['ITA/Rimini', null, 'rgba(138,106,58,.5)', 1.5], ['ITA/Forlì-Cesena', 'rgba(201,166,70,.25)', K.wine, 2]]);
  [['bologna', 'Bologna'], ['ravenna', 'Ravenna']].forEach(([p, n]) => { const [x, y] = mapAt(M, p, s, cx, cy); disc(x, y, 10, { fill: K.bronze }); tag(n, Math.max(x, 110), y - 46, 1, false, 30); });
  const [x, y] = mapAt(M, 'bertinoro', s, cx, cy), k = pop(t, T.ber - .5, .45); if (k > 0) { pin(x, y, k, K.gold); tag(TX.bert, x, y - 92, k, true, 38); sparkle(x, y - 40, k, 9, 80); } tag(TX.legend, 540, 1470, pop(t, S.bert + .15, .45), false, 40); vignette(); }
function shRules(t) { bgPaper(t, .12); abunch(230, 650, .85, pop(t, S.rules + .05, .45), t, 4); meterH(400, 650, 540, .95 * io(seg(t, S.rules + .15, T.p95 + .3)), pop(t, S.rules + .1, .45), K.gold, [[.95, '95%']]);
  tag(TX.min95, 540, 470, pop(t, S.rules + .2, .45), true, 40);
  [['secco', T.sec], ['amabile', T.ama], ['dolce', T.dol], ['passito', T.pas]].forEach(([n, a], i) => { const x = 170 + i * 247, kg = pop(t, S.rules + .2 + i * .08, .45); if (kg > 0) glass(x, 1170, .55 * Math.min(1.05, kg), ST[i][0], ST[i][1], .5 * io(seg(t, a - .5, a)), t + i); tag(n, x, 1420, pop(t, a - .35, .45), i === 3, 30); }); }
function shTann(t) { bgPaper(t, .1); berry(540, 920, 240, pop(t, S.tann + .05, .45)); const ka = pop(t, T.buc - .2, .45); if (ka > 0) { arrowLine(880, 640, 760, 760, Math.min(1, ka), K.wine, 8); tag('buccia spessa', 860, 600, ka, true, 34); }
  tag(TX.tann, 540, 1360, pop(t, T.tan - .4, .45), true, 40); }
function shAromas(t) { bgPaper(t, .1); glass(290, 1150, 1.0 * Math.min(1.05, pop(t, S.aromas + .05, .45)), GOLD[0], GOLD[1], .5, t);
  [['peach', T.pes, 600], [apricot, T.alb2, 820], [almond, T.man, 1040], ['honey', T.mie, 1300]].forEach(([fn, a, y]) => aromaDisc(fn, 800, y, pop(t, a - .45, .45), null, { r: 90 })); tag(TX.aromas, 540, 470, pop(t, T.pes - .3, .45), true, 42);
  tag('passito', 800, 1430, pop(t, T.mie - .35, .45), false, 30); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); goblet(540, 1220, .9, 1, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.y1987 - .05, shY1987, 0, 1], [S.legend - .05, shLegend, 0, 1], [S.bert - .05, shBert, 0, 0], [S.rules - .05, shRules, 0, 1], [S.tann - .05, shTann, 0, 1],
  [S.aromas - .05, shAromas, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
