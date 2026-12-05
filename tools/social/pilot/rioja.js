/* Reel "Rioja: Crianza, Reserva, Gran Reserva" (Dec 2026) — uses kit.js, uses art.js. Rioja, northern Spain, along the Ebro; Tempranillo
   ("temprano" = early: it ripens early). Ageing for red Rioja: Crianza at least 2 years, 1 in barrel; Reserva at least 3 years, 1 in barrel;
   Gran Reserva at least 5 years, 2 in barrel and 2 in bottle; the back-label seal says it (red, garnet, blue); traditionally American oak:
   vanilla and coconut; the wine leaves the winery ready to drink. Facts: Consejo Regulador DOCa Rioja, WSET Level 3 (Spain).
   Everything is drawn (the cellar at the end too); the map from Natural Earth. */
'use strict';
kitScenes(['hook', 'who', 'name', 'crianza', 'reserva', 'gran', 'seal', 'oak', 'ready', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-sunglasses-sitting-on-barrel-with-wine.webp'], ['map', 'tools/social/pilot/riojamap.js']]);
let RJ = null; KIT.after = () => { RJ = mapP(window.RIOJAMAP); };
const T = {
  h2: LNt('hook', 1), lab: wordT(LI('hook', 1), 'letichetta', .3),
  spa: wordT(LI('who'), 'spagna', .25), ebr: wordT(LI('who'), 'ebro', .5), tem: wordT(LI('who'), 'tempranillo', .95),
  tmp: wordT(LI('name'), 'temprano', .3), ant: wordT(LI('name'), 'anticipo', .95),
  cri: wordT(LI('crianza'), 'crianza', .05), due: wordT(LI('crianza'), 'due', .3), bot: wordT(LI('crianza'), 'botte', .95),
  res: wordT(LI('reserva'), 'reserva', .05), tre: wordT(LI('reserva'), 'tre', .3), bot2: wordT(LI('reserva'), 'botte', .95),
  gra: wordT(LI('gran'), 'gran', .05), cin: wordT(LI('gran'), 'cinque', .3), bb: wordT(LI('gran'), 'botte', .7), bott: wordT(LI('gran'), 'bottiglia', .95),
  bol: wordT(LI('seal'), 'bollino', .4), ros: wordT(LI('seal'), 'rosso', .7), gr2: wordT(LI('seal'), 'granata', .85), blu: wordT(LI('seal'), 'blu', .95),
  que: wordT(LI('oak'), 'quercia', .3), van: wordT(LI('oak'), 'vaniglia', .8), coc: wordT(LI('oak'), 'cocco', .95),
  pro: wordT(LI('ready'), 'pronto', .8),
  p2: wordT(LI('pay'), 'etichetta', .8),
};
const RJW = ['#8a2a3a', '#3a0a14'], SEALS = ['#c8262e', '#7a1a2a', '#2a4a9a'];
/* ---------- drawings ---------- */
function timeline(x, y, k, total, barrel, bottle, t0, t) {   // 0..5 years: the barrel part (brown), the bottle part (green), the rest (light)
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const W0 = 860, u = W0 / 5, L = x - W0 / 2, f = io(seg(t, t0, t0 + 1.6)) * total;
  c.fillStyle = 'rgba(94,18,48,.08)'; rr(L, y, W0, 70, 20); c.fill();
  const seg2 = (a, b, col) => { const e = Math.min(b, f); if (e <= a) return; c.fillStyle = col; rr(L + a * u, y, (e - a) * u, 70, 12); c.fill(); };
  seg2(0, barrel, '#8a5a2a'); seg2(barrel, total - bottle, '#d8c8a8'); seg2(total - bottle, total, '#3a6a3a');
  c.strokeStyle = 'rgba(40,25,5,.35)'; c.lineWidth = 3; for (let i = 0; i <= 5; i++) { c.beginPath(); c.moveTo(L + i * u, y + 78); c.lineTo(L + i * u, y + 96); c.stroke(); txt(String(i), L + i * u, y + 122, 30, { w: 800, col: K.ink }); }
  if (f > 0) { barrelS(L + Math.min(barrel, f) * u / 2, y - 70, .42, 1); } if (bottle && f > total - bottle) bottleB(L + (total - bottle / 2) * u, y - 95, .32, 1, { glass: '#2a3a22' }); c.restore(); }
function alarm(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.rotate(Math.sin(t * 20) * .04 * (Math.sin(t * 2) > .5 ? 1 : 0));
  c.fillStyle = K.gold; [-1, 1].forEach((sd) => { c.beginPath(); c.arc(sd * 60, -78, 26, 0, 7); c.fill(); }); disc(0, 0, 100, { bg: '#fffaf0' }); c.strokeStyle = K.ink; c.lineWidth = 9; c.lineCap = 'round';
  c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -52); c.moveTo(0, 0); c.lineTo(36, 10); c.stroke(); c.restore(); }
function backLabel(x, y, k, which, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.04); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  c.fillStyle = '#fbf5e6'; rr(-260, -170, 520, 340, 20); c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = 'rgba(120,100,70,.35)'; c.lineWidth = 3; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(-220, -110 + i * 34); c.lineTo(40 - (i % 2) * 60, -110 + i * 34); c.stroke(); }
  const col = SEALS[which] || SEALS[0]; c.fillStyle = col; c.beginPath(); for (let i = 0; i < 24; i++) { const an = i / 24 * Math.PI * 2, r = i % 2 ? 70 : 78; c.lineTo(150 + Math.cos(an) * r, 40 + Math.sin(an) * r); } c.closePath(); c.fill();
  c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 4; c.beginPath(); c.arc(150, 40, 54, 0, 7); c.stroke(); fitTxt('DOCa', 150, 44, 30, 90, { w: 800, col: '#fff' }); c.restore(); }
function cellar(t) {   // the closing picture: a vaulted cellar with rows of barrels (drawn)
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1a0f0a'); g.addColorStop(.5, '#3a2416'); g.addColorStop(1, '#140a06'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.strokeStyle = 'rgba(200,150,90,.25)'; c.lineWidth = 26; for (let i = 0; i < 4; i++) { const r = 620 - i * 120; c.beginPath(); c.arc(540, 1100, r, Math.PI, 0); c.stroke(); }
  const lg = c.createRadialGradient(540, 900, 20, 540, 900, 520); lg.addColorStop(0, 'rgba(255,190,110,.45)'); lg.addColorStop(1, 'rgba(255,190,110,0)'); c.fillStyle = lg; c.fillRect(0, 300, W, 1200);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 5; i++) { const s = .55 - r * .12, x = 540 + (i - 2) * 230 * (1 - r * .25), y = 1450 - r * 150; barrelS(x, y, s, 1); } }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .2); title2(TX.a1, TX.a2, 400, pop(t, .15, .5), false, 92);
  [[240, TX.crianza, .4], [540, TX.reserva, .6], [840, TX.gran, .8]].forEach(([x, n, d], i) => { const k = pop(t, d, .45); bottleB(x, 900, .95, k, { glass: '#2a2a22', band: SEALS[i] }); tag(n, x, 1160, k, true, 36); });
  tag(TX.label, 540, 1300, pop(t, T.lab, .45), false, 42); }
function shWho(t) { sea(false); if (!RJ) return; const M = RJ.es, [ex, ey] = M.pt.ec, [rx, ry] = M.pt.rc; const [cx, cy, s] = camEase([[0, ex, ey, 1.05], [T.ebr - .4, rx, ry + 20, 2.6]], t), gk = io(seg(t, T.ebr - .2, T.tem));
  drawMap(M, s, cx, cy, [...['PRT', 'FRA', 'AND', 'MAR', 'DZA', 'GIB'].map((k) => [k, K.land2, '#b49a6c', 2]), ['ESP', K.land, '#8a6a3a', 3], ['ESP/La Rioja', `rgba(140,42,79,${.1 + .4 * gk})`, `rgba(94,18,48,${.3 + .6 * gk})`, 3]]);
  c.save(); cam(cx, cy, s); riverLine(M.riv.Ebro || [], io(seg(t, T.ebr - .6, T.ebr + .6)), s, 7); c.restore(); const [lx, ly] = mapAt(M, 'logrono', s, cx, cy); tag(TX.rioja, lx + 40, ly - 90, pop(t, T.tem - .5, .45), true, 46);
  flagES(540, 400, 140, pop(t, S.who + .1, .45)); tag(TX.temp, 540, 1400, pop(t, T.tem - .2, .45), true, 52); vignette(); }
function shName(t) { bgPaper(t, .1); const bk = pop(t, S.name + .1, .5); if (bk > 0) { c.save(); c.translate(330, 880); c.scale(Math.min(bk, 1.05) * 1.4, Math.min(bk, 1.05) * 1.4); grapes(0, 0, 1, RJW, Math.sin(t * 1.2) * .04, 3); c.restore(); }
  alarm(790, 860, 1.0, pop(t, T.ant - .6, .45), t); tag(TX.temp, 330, 1150, bk, true, 40); tag(TX.early, 540, 430, pop(t, T.tmp - .2, .45), true, 52); }
function shCrianza(t) { bgPaper(t, .1); tag(TX.crianza, 540, 470, pop(t, S.crianza + .1, .45), true, 66); timeline(540, 900, pop(t, S.crianza + .2, .45), 2, 1, 0, T.due - .3, t); tag(TX.y2, 540, 650, pop(t, T.due - .2, .45), false, 46); tag(TX.barrel, 290, 1140, pop(t, T.bot - .3, .45), false, 38); }
function shReserva(t) { bgPaper(t, .1); tag(TX.reserva, 540, 470, pop(t, S.reserva + .1, .45), true, 66); timeline(540, 900, pop(t, S.reserva + .2, .45), 3, 1, 0, T.tre - .3, t); tag(TX.y3, 540, 650, pop(t, T.tre - .2, .45), false, 46); tag(TX.barrel, 290, 1140, pop(t, T.bot2 - .3, .45), false, 38); }
function shGran(t) { bgPaper(t, .1); tag(TX.gran, 540, 470, pop(t, S.gran + .1, .45), true, 66); timeline(540, 900, pop(t, S.gran + .2, .45), 5, 2, 2, T.cin - .3, t); tag(TX.y5, 540, 650, pop(t, T.cin - .2, .45), false, 46);
  tag(TX.barrel, 300, 1140, pop(t, T.bb - .3, .45), false, 38); tag(TX.bottle, 800, 1140, pop(t, T.bott - .3, .45), false, 38); }
function shSeal(t) { bgPaper(t, .1); const which = t < T.gr2 - .2 ? 0 : t < T.blu - .2 ? 1 : 2; backLabel(540, 820, pop(t, S.seal + .1, .45), which, t);
  [[300, T.ros, 0, TX.crianza], [540, T.gr2, 1, TX.reserva], [780, T.blu, 2, TX.gran]].forEach(([x, a, i, n]) => { const k = pop(t, a - .3, .45); if (k <= 0) return; c.save(); c.translate(x, 1190); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); c.fillStyle = SEALS[i]; c.beginPath(); c.arc(0, 0, 50, 0, 7); c.fill(); c.restore(); tag(n, x, 1290, k, false, 30); });
  tag(TX.seal, 540, 430, pop(t, T.bol - .3, .45), true, 50); }
function shOak(t) { bgPaper(t, .1); barrelS(540, 720, 1.5, pop(t, S.oak + .1, .5)); tag(TX.oak, 540, 430, pop(t, T.que - .2, .45), true, 50);
  aromaDisc('vanilla', 300, 1150, pop(t, T.van - .3, .45), TX.vanilla, { r: 100 }); aromaDisc('coconut', 780, 1150, pop(t, T.coc - .3, .45), TX.coconut, { r: 100 }); }
function shReady(t) { bgPaper(t, .15); glass(380, 900, Math.min(1, pop(t, S.ready + .1, .45)), RJW[0], RJW[1], .8, t); bottleB(720, 860, 1.0, pop(t, S.ready + .25, .45), { glass: '#2a2a22', band: SEALS[2] });
  const ck = pop(t, T.pro - .4, .45); if (ck > 0) { c.save(); c.translate(880, 620); c.scale(Math.min(ck, 1.05), Math.min(ck, 1.05)); disc(0, 0, 70, { bg: '#3a7a3a' }); c.strokeStyle = '#fff'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(-26, 0); c.lineTo(-6, 22); c.lineTo(30, -20); c.stroke(); c.restore(); }
  tag(TX.ready, 540, 1260, pop(t, T.pro - .25, .45), true, 50); }
function shPay(t) { cellar(t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .3); }
SH = [[0, shHook, 0, 1], [S.who - .05, shWho, 0, 1], [S.name - .05, shName, 0, 1], [S.crianza - .05, shCrianza, 0, 1], [S.reserva - .05, shReserva, 0, 1], [S.gran - .05, shGran, 0, 1],
  [S.seal - .05, shSeal, 0, 1], [S.oak - .05, shOak, 0, 1], [S.ready - .05, shReady, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
