/* Reel "Villány: Hungary's Cabernet Franc" (Dec 2026) — uses kit.js, uses art.js. Villány, in the south of Hungary near the Croatian border,
   famous for red wine: the vineyards face south, on the Villány Hills, which stretch for about 25 km; a continental climate with Mediterranean
   influence, one of the warmest areas of Hungary; 2,433 ha of vines; Cabernet Franc is the flagship grape, with its own designation, Villányi Franc:
   only Cabernet Franc, at least one year in oak; the Super Premium category needs an extra year in bottle (Wines of Hungary: Villányi Franc;
   Dec 2026). Maps from Natural Earth (public domain); the plan of the hills is a drawing (schematic); no emblems, no flags, no coats of arms,
   no producer names. */
'use strict';
kitScenes(['hook', 'hills', 'climate', 'size', 'franc', 'rules', 'super', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-pressing-grapes-in-basket-press.webp'], ['map', 'tools/social/pilot/villanymap.js']]);
let VY = null; KIT.after = () => { VY = mapP(window.VILLANYMAP); };
const T = {
  ung: wordT(LI('hook'), 'ungheria', .12), cro: wordT(LI('hook'), 'croazia', .3), fam: wordT(LI('hook'), 'famosa', .6), ros: wordT(LI('hook'), 'rosso', .8), vil: wordT(LI('hook'), 'villány', .97),
  sud: wordT(LI('hills'), 'sud', .2), col: wordT(LI('hills'), 'colline', .45), km: wordT(LI('hills'), '25', .85),
  con: wordT(LI('climate'), 'continentale', .2), med: wordT(LI('climate'), 'mediterraneo', .5), cal: wordT(LI('climate'), 'calde', .85),
  ha: wordT(LI('size'), '2400', .6),
  pun: wordT(LI('franc'), 'punta', .15), cab: wordT(LI('franc'), 'cabernet', .3), den: wordT(LI('franc'), 'denominazione', .6), vf: wordT(LI('franc'), 'villányi', .9),
  sol: wordT(LI('rules'), 'solo', .1), inv: wordT(LI('rules'), 'invecchia', .55), ann: wordT(LI('rules'), 'anno', .75), leg: wordT(LI('rules'), 'legno', .95),
  sup: wordT(LI('super'), 'super', .25), rip: wordT(LI('super'), 'riposa', .5), bot: wordT(LI('super'), 'bottiglia', .95),
  p2: wordT(LI('pay'), 'e', .3),
};
const CF = ['#3a2450', '#14081e'], RED = ['#8e1c34', '#3c0616'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function riverMap(M, s, cx, cy, names, w) { c.save(); cam(cx, cy, s); names.forEach((n) => { const p = M.riv[n]; if (p && p.length > 1) riverLine(p, 1, s, w); }); c.restore(); }
function bigCard(x, y, w, h, k) { if (k <= 0) return; c.save(); c.fillStyle = `rgba(246,236,212,${.93 * Math.min(1, k)})`; c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 20; rr(x - w / 2, y - h / 2, w, h, 40); c.fill(); c.restore(); }
function bigNum(s, x, y, size, k, col = K.wine) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); fitTxt(s, 0, 0, size, 860, { serif: true, w: 800, col }); c.restore(); }
function ridgePlan(t, k, kv, ks) {   // the hills seen from above: a long ridge from west to east, the vines on its southern side, the sun to the south
  c.fillStyle = '#e4dcc0'; c.fillRect(0, 0, W, H); c.strokeStyle = 'rgba(150,130,90,.18)'; c.lineWidth = 2; for (let i = 0; i < 30; i++) { c.beginPath(); c.moveTo(0, 300 + i * 50); c.lineTo(W, 300 + i * 50); c.stroke(); }
  if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); const top = (x) => 700 - 50 * Math.sin(x / 140) - 30 * Math.sin(x / 61 + 1), bot = (x) => 860 + 30 * Math.sin(x / 120 + 2);
    c.beginPath(); for (let x = 60; x <= 1020; x += 20) c.lineTo(x, top(x)); for (let x = 1020; x >= 60; x -= 20) c.lineTo(x, bot(x)); c.closePath(); const g = c.createLinearGradient(0, 640, 0, 880); g.addColorStop(0, '#8a7656'); g.addColorStop(1, '#b49a6a'); c.fillStyle = g; c.fill();
    c.strokeStyle = '#6a5636'; c.lineWidth = 5; c.beginPath(); for (let x = 70; x <= 1010; x += 20) c.lineTo(x, (top(x) + bot(x)) / 2 - 10); c.stroke(); c.restore(); }
  if (kv > 0) { c.save(); c.lineCap = 'round'; for (let r = 0; r < 6; r++) { const y = 900 + r * 40, x0 = 100 + r * 12, x1 = lerp(x0, 980 - r * 12, Math.min(1, kv)); c.strokeStyle = r % 2 ? '#5f8a34' : '#4f7a2a'; c.lineWidth = 14; c.setLineDash([12, 14]); c.beginPath(); c.moveTo(x0, y); c.lineTo(x1, y); c.stroke(); } c.setLineDash([]); c.restore(); }
  if (ks > 0) { sun(540, 1340, 70 * Math.min(1.05, ks), t); c.save(); c.globalAlpha = Math.min(1, ks) * .8; c.strokeStyle = '#e8b040'; c.lineWidth = 7; c.lineCap = 'round'; for (let i = -3; i <= 3; i++) { const an = -Math.PI / 2 + i * .32; c.beginPath(); c.moveTo(540 + Math.cos(an) * 110, 1340 + Math.sin(an) * 110); c.lineTo(540 + Math.cos(an) * 230, 1340 + Math.sin(an) * 230); c.stroke(); } c.restore(); } }
function compass(x, y, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = K.foam; c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 14; c.beginPath(); c.arc(0, 0, 80, 0, 7); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = K.gold; c.lineWidth = 5; c.stroke(); c.fillStyle = K.ink; c.beginPath(); c.moveTo(0, -60); c.lineTo(14, 0); c.lineTo(-14, 0); c.closePath(); c.fill(); c.fillStyle = K.wine; c.beginPath(); c.moveTo(0, 60); c.lineTo(14, 0); c.lineTo(-14, 0); c.closePath(); c.fill();
  txt('N', 0, -98, 30, { w: 800, col: K.ink }); txt('S', 0, 104, 30, { w: 800, col: K.wine }); c.restore(); }
function measure(x0, x1, y, k, label) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = K.wine; c.lineWidth = 7; c.lineCap = 'round'; const xm = lerp((x0 + x1) / 2, x1, Math.min(1, k)), xl = lerp((x0 + x1) / 2, x0, Math.min(1, k));
  c.beginPath(); c.moveTo(xl, y); c.lineTo(xm, y); c.moveTo(xl, y - 22); c.lineTo(xl, y + 22); c.moveTo(xm, y - 22); c.lineTo(xm, y + 22); c.stroke(); c.restore(); tag(label, (x0 + x1) / 2, y - 60, k, true, 36); }
function warmHills(t, dark) { hills(t, { sky: dark ? ['#0d1322', '#22304a'] : ['#f3d6a0', '#fbefd8'] }); if (dark) { c.save(); c.fillStyle = 'rgba(8,10,20,.72)'; c.fillRect(0, 700, W, H - 700); c.restore(); } }
function bottleRack(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#7a5230'; rr(-300, -180, 600, 360, 20); c.fill(); c.fillStyle = '#3a2416'; rr(-280, -160, 560, 320, 14); c.fill();
  for (let r = 0; r < 3; r++) for (let q = 0; q < 2; q++) { c.save(); c.translate(-130 + q * 260, -100 + r * 100); c.fillStyle = '#1e2a1a'; rr(-120, -34, 200, 68, 30); c.fill(); rr(70, -14, 60, 28, 10); c.fill(); c.fillStyle = '#c9a43c'; c.fillRect(118, -15, 16, 30); c.fillStyle = K.foam; c.fillRect(-60, -30, 70, 60); c.restore(); } c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!VY) return; const M = VY.hu, [hx, hy] = M.pt.hun, [vx, vy] = M.pt.villany, [cx, cy, s] = camEase([[0, hx, hy + 20, 2.2], [T.cro + .1, hx - 20, hy + 40, 2.4], [T.ros, vx + 10, vy - 20, 5.4]], t);
  const kv = io(seg(t, T.fam - .3, T.vil + .2)); drawMap(M, s, cx, cy, [['land', K.land2, '#8a6a3a', 2.5], ['HUN', '#e9c06c', '#6a4518', 4], ['HRV', `rgba(214,190,140,${.7 + .3 * io(seg(t, T.cro - .3, T.cro + .3))})`, '#6a4518', 3]]);
  riverMap(M, s, cx, cy, ['Danube', 'Donau', 'Drau'], 6); let [x, y] = mapAt(M, 'hun', s, cx, cy); tag('Ungheria', Math.max(170, Math.min(x, 900)), Math.max(640, Math.min(y, 1400)), pop(t, T.ung - .2, .45) * (1 - io(seg(t, T.fam, T.fam + .5))), true, 40);
  [x, y] = mapAt(M, 'hrv', s, cx, cy); tag('Croazia', Math.max(170, Math.min(x, 900)), Math.max(700, Math.min(y, 1420)), pop(t, T.cro - .2, .45), false, 36);
  [x, y] = mapAt(M, 'villany', s, cx, cy); disc(x, y, 22 * pop(t, T.fam - .3, .45), { bg: K.wine, ring: K.goldL }); glass(x + 170, y - 40, .55 * kv, RED[0], RED[1], .55, t); tag('vino rosso', x + 170, y + 110, pop(t, T.ros - .2, .45), false, 30);
  tag('Villány', x - 40, y - 120, pop(t, T.vil - .35, .45), true, 48); vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); }
function shHills(t) { ridgePlan(t, pop(t, S.hills - .03, .45), io(seg(t, T.sud - .5, T.sud + .6)), pop(t, T.sud - .2, .45)); compass(910, 440, pop(t, S.hills + .05, .45));
  tag('le vigne guardano a sud', 540, 1480, pop(t, T.sud - .1, .45), true, 32); tag('colline di Villány', 470, 640, pop(t, T.col - .2, .45), false, 34); measure(80, 1000, 520, pop(t, T.km - .35, .45), '≈ 25 km'); }
function shClimate(t) { warmHills(t, false); sun(540, 470, 80 * Math.min(1.05, pop(t, S.climate + .03, .45)), t);
  snowflake(250, 760, 46 * Math.min(1.05, pop(t, T.con - .3, .45)), 1, '#5f8fb0'); tag('clima continentale', 540, 760, pop(t, T.con - .2, .45), false, 34);
  const km = io(seg(t, T.med - .5, T.med + .4)); if (km > 0) arrowLine(120, 1400, 430, 1080, km, '#e0782a', 22); tag('si sente il Mediterraneo', 600, 1200, pop(t, T.med - .2, .45), true, 32);
  thermoM(900, 920, .8, pop(t, T.cal - .6, .45), .3 + .65 * io(seg(t, T.cal - .5, T.cal + .4))); tag('una delle zone più calde dell’Ungheria', 540, 1440, pop(t, T.cal - .2, .45), false, 28); }
function shSize(t) { warmHills(t, false); bigCard(540, 620, 820, 240, pop(t, S.size + .02, .45)); bigNum('≈ 2.400 ettari', 540, 620, 104, pop(t, Math.min(T.ha - .35, S.size + .08), .45)); tag('di vigne', 540, 790, pop(t, T.ha, .45), false, 32); }
function shFranc(t) { bgPaper(t, .12); const kd = pop(t, S.franc + .03, .45); if (kd > 0) disc(380, 820, 270 * Math.min(kd, 1.05), { bg: '#ddd0e6', ring: '#5a3a7a' });
  grapes(380, 820, 1.1 * Math.min(1.05, pop(t, S.franc + .1, .45)), CF, -.04, 4); tag('l’uva di punta', 540, 420, pop(t, T.pun - .2, .45), false, 34); tag('Cabernet Franc', 380, 1140, pop(t, T.cab - .2, .45), true, 40);
  bottleB(800, 900, .95, pop(t, T.den - .4, .45), { glass: '#1e2a1a', capsule: '#7a2a3a', label: '#f6ecd4', band: K.wine }); tag('Villányi Franc', 800, 1240, pop(t, T.vf - .3, .45), true, 38); tag('una denominazione tutta sua', 540, 1350, pop(t, T.den - .2, .45), false, 30); }
function shRules(t) { bgPaper(t, .12); const kr = pop(t, S.rules + .03, .45); if (kr > 0) { c.save(); c.lineWidth = 50; c.strokeStyle = '#e8dcc0'; c.beginPath(); c.arc(330, 700, 180, 0, 7); c.stroke(); c.strokeStyle = K.wine; c.beginPath(); c.arc(330, 700, 180, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * io(seg(t, S.rules, T.sol + .5))); c.stroke(); c.restore(); }
  grapes(330, 700, .6 * Math.min(1.05, kr), CF, 0, 4); tag('solo Cabernet Franc', 330, 960, pop(t, T.sol - .2, .45), true, 32);
  barrelS(760, 1100, .9, pop(t, T.inv - .4, .45)); calendarPage(780, 620, .42, pop(t, T.ann - .4, .45), '≥ 1', 'anno'); tag('almeno un anno in legno', 540, 1400, pop(t, T.leg - .3, .45), false, 32); }
function shSuper(t) { bgPaper(t, .12); const kd = pop(t, S.super + .03, .45); if (kd > 0) disc(540, 960, 330 * Math.min(kd, 1.05), { bg: '#f3e2a8', ring: K.gold }); bottleRack(540, 960, 1.0, pop(t, S.super + .08, .45));
  tag('Super Premium', 540, 520, pop(t, T.sup - .2, .45), true, 42); calendarPage(860, 640, .36, pop(t, T.rip - .35, .45), '+ 1', 'anno'); tag('un altro anno in bottiglia', 540, 1380, pop(t, T.bot - .3, .45), false, 32); }
function shPay(t) { warmHills(t, true); c.save(); c.globalAlpha = .9; moon(820, 300, 46); c.restore(); for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 70) * W, 100 + rnd(i + 90) * 420, 2.5, 0, 7); c.fill(); }
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(690, 1260, .8, CF[0], CF[1], .55, t); glass(850, 1250, .7, RED[0], RED[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.hills - .05, shHills, 0, 0], [S.climate - .05, shClimate, 0, 0], [S.size - .05, shSize, 0, 0], [S.franc - .05, shFranc, 0, 1], [S.rules - .05, shRules, 0, 1],
  [S.super - .05, shSuper, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
