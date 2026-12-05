/* Reel "Piave Malanotte: the Raboso that dries" (Dec 2026) — uses kit.js, uses art.js. Piave Malanotte DOCG (recognised 22 December 2010):
   at least 70% Raboso Piave, at most 30% Raboso Veronese; very high acidity and firm tannins; 15–30% of the grapes dried on racks before
   pressing; at least 36 months of ageing, at least 12 in wood and 4 in bottle; along the Piave, provinces of Treviso and Venice; named after
   Borgo Malanotte in Tezze di Piave, linked to the Malanotti family (Wine with Seth, "Piave Malanotte DOCG"). Map and river from Natural
   Earth (public domain); everything else is drawn (no emblems, no coats of arms). */
'use strict';
kitScenes(['hook', 'docg', 'grape', 'traits', 'dried', 'ageing', 'zone', 'name', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-with-red-wine-cheese-and-figs.webp'], ['map', 'tools/social/pilot/malanottemap.js']]);
let PM = null; KIT.after = () => { PM = mapP(window.MALANOTTEMAP); };
const T = {
  aci: wordT(LI('hook'), 'altissima', .45), rab: wordT(LI('hook'), 'raboso', .65), mal: wordT(LI('hook'), 'malanotte', .97),
  y10: wordT(LI('docg'), '2010', .95),
  p70: wordT(LI('grape'), '70', .2), rpi: wordT(LI('grape'), 'piave', .4), rve: wordT(LI('grape'), 'veronese', .97),
  ac2: wordT(LI('traits'), 'acidità', .45), tan: wordT(LI('traits'), 'tannini', .8),
  p15: wordT(LI('dried'), '15', .15), p30: wordT(LI('dried'), '30', .3), app: wordT(LI('dried'), 'appassire', .5), pig: wordT(LI('dried'), 'pigiatura', .97),
  m36: wordT(LI('ageing'), '36', .4), m12: wordT(LI('ageing'), '12', .6), bot: wordT(LI('ageing'), 'botte', .7), m4: wordT(LI('ageing'), '4', .85),
  fiu: wordT(LI('zone'), 'piave', .4), tre: wordT(LI('zone'), 'treviso', .75), ven: wordT(LI('zone'), 'venezia', .97),
  bor: wordT(LI('name'), 'borgo', .35), tez: wordT(LI('name'), 'tezze', .6), fam: wordT(LI('name'), 'malanotti', .97),
  p2: wordT(LI('pay'), 'piave', .95),
};
const RAB = ['#5a2a5a', '#1e0820'], RED = ['#7a1028', '#2a040c'], DRY = ['#6a3a4a', '#2a0e16'];
/* ---------- drawings ---------- */
function lerpCol(a, b, u) { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], u)).toString(16).padStart(2, '0')).join(''); }
function meterH(x, y, w, v, k, col, ticks) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x, y - 34, w, 68, 34); c.fill(); c.fillStyle = col; rr(x, y - 34, Math.max(68, w * v), 68, 34); c.fill();
  if (ticks) ticks.forEach(([u, s]) => { c.fillStyle = K.bronze; c.fillRect(x + w * u - 2, y + 38, 4, 16); txt(s, x + w * u, y + 78, 30, { w: 800, col: K.bronze }); }); c.restore(); }
function rack(x, y, s, k, t, dry, n, mark) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#a8804a'; c.fillRect(-320, 0, 640, 22); c.fillRect(-300, 22, 18, 140); c.fillRect(282, 22, 18, 140);
  c.fillStyle = '#c89a5a'; for (let i = 0; i < 10; i++) c.fillRect(-312 + i * 64, -6, 44, 10); for (let i = 0; i < n; i++) { const d = i < mark ? dry : 0; grapes(-250 + i * 125, -58, .5 * (1 - .18 * d), [lerpCol(RAB[0], DRY[0], d), lerpCol(RAB[1], DRY[1], d)], (i % 2 ? .2 : -.2), i); } c.restore(); }
function village(x, y, s, k) {   // a small village with a bell tower (drawn, generic); (x, y) the ground line
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 16; c.shadowOffsetY = 6;
  [[-300, 150, 140, '#e8d6b4'], [-150, 190, 120, '#efdcc0'], [70, 170, 150, '#e4ceac'], [230, 140, 110, '#ecd8b6']].forEach(([hx, hh, hw, col]) => { c.fillStyle = col; c.fillRect(hx, -hh, hw, hh); c.fillStyle = '#a8543a'; c.beginPath(); c.moveTo(hx - 10, -hh); c.lineTo(hx + hw / 2, -hh - 50); c.lineTo(hx + hw + 10, -hh); c.closePath(); c.fill();
    c.fillStyle = 'rgba(70,50,30,.55)'; c.fillRect(hx + 20, -hh + 40, 24, 34); c.fillRect(hx + hw - 44, -hh + 40, 24, 34); c.fillRect(hx + hw / 2 - 14, -52, 28, 52); });
  c.fillStyle = '#dcc8a2'; c.fillRect(-40, -380, 80, 380); c.fillStyle = '#a8543a'; c.beginPath(); c.moveTo(-50, -380); c.lineTo(0, -460); c.lineTo(50, -380); c.closePath(); c.fill(); c.fillStyle = 'rgba(70,50,30,.6)'; c.fillRect(-16, -340, 32, 46);
  c.shadowColor = 'transparent'; c.fillStyle = '#9fb26e'; c.fillRect(-420, 0, 840, 24); c.restore(); }
function timeline36(k, t, u, kb, kbt) {   // 36 months in a row of cells: the first 12 marked by a barrel, the last 4 by a bottle
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); for (let i = 0; i < 36; i++) { const x = 100 + (i % 12) * 74, y = 650 + Math.floor(i / 12) * 100, on = i < u * 36;
    c.fillStyle = on ? (i < 12 ? '#a8703a' : (i >= 32 ? K.wine : K.gold)) : 'rgba(122,83,32,.14)'; rr(x, y, 62, 80, 14); c.fill(); if (on) txt(String(i + 1), x + 31, y + 42, 26, { w: 800, col: K.foam }); } c.restore();
  if (kb > 0) { barrelS(240, 1150, .8, kb); tag('12 in botte', 240, 1330, kb, true, 32); } if (kbt > 0) { bottleB(840, 1150, .55, kbt, { glass: '#2a0a14', label: '#f2e6c8', band: K.wine }); tag('4 in bottiglia', 840, 1330, kbt, true, 32); } }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .14); grapes(330, 1000, 1.0 * Math.min(1.05, pop(t, .3, .5)), RAB, Math.sin(t) * .03, 3); glass(760, 1240, .95 * Math.min(1.05, pop(t, T.mal - .5, .45)), RED[0], RED[1], .55, t);
  for (let i = 0; i < 6; i++) sparkle(330 + Math.cos(i) * 230, 1000 + Math.sin(i) * 230, pop(t, T.aci - .3, .5) * (.4 + .4 * Math.sin(t * 4 + i)), 6, 14); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); }
function shDocg(t) { bgPaper(t, .12); bottleB(380, 1080, 1.15, pop(t, S.docg + .05, .45), { glass: '#2a0a14', label: '#f2e6c8', band: K.wine }); calendarPage(780, 760, .62, pop(t, T.y10 - .55, .45), '2010', 'dicembre'); stamp('DOCG', 780, 1160, pop(t, T.y10 - .2, .4), -.1); }
function shGrape(t) { bgPaper(t, .1); grapes(540, 760, .95 * Math.min(1.05, pop(t, S.grape + .05, .45)), RAB, Math.sin(t) * .03, 4); meterH(140, 1110, 800, .7 * io(seg(t, S.grape + .15, T.p70 + .4)), pop(t, S.grape + .1, .45), K.wine, [[.7, '70%']]);
  tag('Raboso Piave', 540, 1290, pop(t, T.rpi - .3, .45), true, 40); tag('+ Raboso Veronese', 540, 1390, pop(t, T.rve - .4, .45), false, 32); }
function shTraits(t) { bgPaper(t, .1); grapes(540, 640, .6 * Math.min(1.05, pop(t, S.traits + .05, .45)), RAB, .05, 2); meterH(300, 920, 640, .92 * io(seg(t, T.ac2 - .3, T.ac2 + .5)), pop(t, S.traits + .1, .45), '#a8b43a'); txt('acidità', 180, 922, 38, { w: 800, col: K.ink });
  meterH(300, 1080, 640, .8 * io(seg(t, T.tan - .3, T.tan + .5)), pop(t, T.tan - .4, .45), K.wine); if (t > T.tan - .4) txt('tannini', 180, 1082, 38, { w: 800, col: K.ink }); tag(TX.traits, 540, 1300, pop(t, T.tan - .2, .45), true, 34); }
function shDried(t) { bgPaper(t, .12); const u = io(seg(t, T.app - .3, T.pig)); rack(540, 840, 1.4, pop(t, S.dried + .05, .45), t, u, 5, 1); const k = pop(t, T.p15 - .3, .45);
  if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); const X0 = 200, Wd = 680; c.fillStyle = 'rgba(122,83,32,.15)'; rr(X0, 1100, Wd, 70, 35); c.fill(); c.fillStyle = '#6a3a4a'; rr(X0 + Wd * .15, 1100, Wd * .15, 70, 0); c.fill();
    [[0, '0'], [.15, '15%'], [.3, '30%'], [1, '100%']].forEach(([f, s]) => { c.fillStyle = K.bronze; c.fillRect(X0 + Wd * f - 2, 1176, 4, 16); txt(s, X0 + Wd * f, 1218, 30, { w: 800, col: K.bronze }); }); c.restore(); }
  tag(TX.dried, 540, 1420, pop(t, T.p30 - .2, .45), true, 36); }
function shAgeing(t) { bgPaper(t, .12); timeline36(pop(t, S.ageing + .05, .45), t, seg(t, S.ageing + .1, T.m36 + .3), pop(t, T.bot - .4, .45), pop(t, T.m4 - .3, .45)); tag(TX.ageing, 540, 1460, pop(t, T.m36 - .3, .45), true, 32); }
function shZone(t) { sea(false); if (!PM) return; const M = PM.ml, [cx, cy, s] = camEase([[0, 500, 560, 1.1], [S.zone + .2, 480, 560, 1.35]], t), kt = seg(t, T.tre - .4, T.tre), kv = seg(t, T.ven - .4, T.ven);
  drawMap(M, s, cx, cy, [['ITA', K.land2, '#8a6a3a', 2], ['ITA:Veneto', K.land, '#8a6a3a', 2], ['ITA/Treviso', `rgba(140,42,79,${.05 + .25 * kt})`, K.wine, 2], ['ITA/Venezia', `rgba(140,42,79,${.05 + .25 * kv})`, K.wine, 2], ['ITA/Padova', null, 'rgba(138,106,58,.4)', 1.5]]);
  c.save(); cam(cx, cy, s); riverLine(M.riv.Piave || [], seg(t, S.zone, T.fiu + .5), s, 10); c.restore();
  [['treviso', 'Treviso', T.tre], ['venezia', 'Venezia', T.ven]].forEach(([p, n, tt]) => { const [px, py] = mapAt(M, p, s, cx, cy); disc(px, py, 11); tag(n, px, py + 50, pop(t, tt - .35, .45), false, 32); });
  const rv = M.riv.Piave || [[330, 250]], md = rv[Math.floor(rv.length * .62)]; let [x, y] = atMap(md[0], md[1], s, cx, cy); tag('Piave', x + 90, y, pop(t, T.fiu - .3, .45), true, 34); tag(TX.zone, 540, 1470, pop(t, T.fiu - .2, .45), true, 32); vignette(); }
function shName(t) { bgPaper(t, .12); village(540, 1180, 1.0, pop(t, S.name + .05, .45)); tag('Borgo Malanotte', 540, 560, pop(t, T.bor - .3, .45), true, 46); tag('Tezze di Piave', 540, 660, pop(t, T.tez - .3, .45), false, 36); tag(TX.name, 540, 1380, pop(t, T.fam - .5, .45), false, 30); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); c.strokeStyle = 'rgba(120,160,190,.5)'; c.lineWidth = 26; c.beginPath(); c.moveTo(-20, 1200); c.bezierCurveTo(300, 1100, 700, 1320, 1100, 1180); c.stroke();
  glass(540, 1300, .95, RED[0], RED[1], .55, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.docg - .05, shDocg, 0, 1], [S.grape - .05, shGrape, 0, 1], [S.traits - .05, shTraits, 0, 1], [S.dried - .05, shDried, 0, 1], [S.ageing - .05, shAgeing, 0, 1],
  [S.zone - .05, shZone, 0, 0], [S.name - .05, shName, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
