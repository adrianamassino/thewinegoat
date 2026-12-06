/* Reel "Styria: the Sauvignon of the steep hills" (Dec 2026) — uses kit.js, uses art.js. Styria (Steiermark), in the south of Austria on the
   border with Slovenia: over 70% of the vineyards are on slopes steeper than 26%; about 5,100 ha in three areas (the DACs Südsteiermark, Vulkanland
   Steiermark and Weststeiermark); Mediterranean influence tempered by cool Alpine air; Sauvignon Blanc is the most planted grape of Südsteiermark
   (21%); Chardonnay is called Morillon; the Klapotetz, a wind-driven wooden rattle that scares the birds away (winewithseth: Steiermark (Styria);
   steiermark.wine: Südsteiermark; Dec 2026). Maps from Natural Earth (public domain); the three areas are approximate dots; everything else is
   drawn (no emblems, no flags, no coats of arms, no producer names). */
'use strict';
kitScenes(['hook', 'slopes', 'size', 'climate', 'sauvignon', 'morillon', 'klapotetz', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-detective-with-magnifying-glass-and-red-wine.webp'], ['map', 'tools/social/pilot/stiriamap.js']]);
let ST = null; KIT.after = () => { ST = mapP(window.STIRIAMAP); };
const T = {
  aus: wordT(LI('hook'), 'austria', .12), slo: wordT(LI('hook'), 'slovenia', .35), col: wordT(LI('hook'), 'colline', .7), sti: wordT(LI('hook'), 'stiria', .97),
  p70: wordT(LI('slopes'), '70', .2), ver: wordT(LI('slopes'), 'versanti', .5), p26: wordT(LI('slopes'), '26', .8),
  ha: wordT(LI('size'), '5100', .4), tre: wordT(LI('size'), 'tre', .85),
  med: wordT(LI('climate'), 'mediterraneo', .45), ari: wordT(LI('climate'), 'aria', .7), alp: wordT(LI('climate'), 'alpi', .95),
  sim: wordT(LI('sauvignon'), 'simbolo', .15), sau: wordT(LI('sauvignon'), 'sauvignon', .35), sud: wordT(LI('sauvignon'), 'sud', .7), piu: wordT(LI('sauvignon'), 'coltivata', .95),
  cha: wordT(LI('morillon'), 'chardonnay', .2), nom: wordT(LI('morillon'), 'nome', .6), mor: wordT(LI('morillon'), 'morillon', .9),
  kla: wordT(LI('klapotetz'), 'klapotetz', .3), mul: wordT(LI('klapotetz'), 'mulinello', .45), rum: wordT(LI('klapotetz'), 'rumore', .7), ucc: wordT(LI('klapotetz'), 'uccelli', .95),
  p2: wordT(LI('pay'), 'e', .25),
};
const SAU = ['#d8e8a0', '#8aa848'], CHA = ['#f0d890', '#c09838'], WHITE = ['#eef0b0', '#b8b050'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function riverMap(M, s, cx, cy, names, w) { c.save(); cam(cx, cy, s); names.forEach((n) => { const p = M.riv[n]; if (p && p.length > 1) riverLine(p, 1, s, w); }); c.restore(); }
function bellHill(px, py, half, base, col, rowc, dark, rows) {   // a steep, rounded hill like a bell, with rows of vines running down its sides
  const shape = () => { c.beginPath(); c.moveTo(px - half, base); c.bezierCurveTo(px - half * .45, base, px - half * .32, py, px, py); c.bezierCurveTo(px + half * .32, py, px + half * .45, base, px + half, base); c.closePath(); };
  shape(); c.fillStyle = col; c.fill(); if (!rows) return; c.save(); shape(); c.clip(); c.strokeStyle = rowc; c.lineCap = 'round'; c.lineWidth = dark ? 5 : 6; c.setLineDash([6, 12]);
  for (let i = -7; i <= 7; i++) { c.beginPath(); c.moveTo(px + i * half * .05, py + 10); c.quadraticCurveTo(px + i * half * .14, py + (base - py) * .45, px + i * half * .2, base); c.stroke(); } c.setLineDash([]); c.restore(); }
function steepHills(t, dark, front = true, alps = false) {   // the Styrian hills: steep green domes, vines down the slopes, one steep hillside in front; far away, the Alps
  const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, dark ? '#0d1322' : '#cfdfe8'); g.addColorStop(1, dark ? '#22304a' : '#f1eedc'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  if (alps) { c.save(); c.globalAlpha = .85; mountains(170, 690, 2.2, true); mountains(520, 660, 1.7, true); c.restore(); }
  bellHill(250, 620, 420, 1180, dark ? '#141c16' : '#a9c48a', dark ? 'rgba(0,0,0,.5)' : 'rgba(60,100,40,.55)', dark, true);
  bellHill(830, 540, 400, 1180, dark ? '#121a14' : '#9dbb7c', dark ? 'rgba(0,0,0,.5)' : 'rgba(60,100,40,.55)', dark, true);
  bellHill(560, 760, 380, 1240, dark ? '#101810' : '#8daf6c', dark ? 'rgba(0,0,0,.55)' : 'rgba(50,90,30,.6)', dark, true);
  if (!dark) { [[90, 1040], [1000, 1010], [440, 1120]].forEach(([x, y], i) => { c.fillStyle = '#5f7f45'; c.beginPath(); c.ellipse(x, y, 34, 46, 0, 0, 7); c.fill(); c.fillStyle = '#6a4a2a'; c.fillRect(x - 5, y + 40, 10, 26); }); }
  if (!front) { c.fillStyle = dark ? '#0c120c' : '#7a9d5c'; c.fillRect(0, 1230, W, H - 1230); return; }
  const fr = () => { c.beginPath(); c.moveTo(-20, 1560); c.lineTo(-20, 1470); c.lineTo(1100, 860); c.lineTo(1100, 1560); c.closePath(); };
  fr(); c.fillStyle = dark ? '#0c140c' : '#7fa35e'; c.fill(); c.save(); fr(); c.clip(); c.strokeStyle = dark ? 'rgba(0,0,0,.6)' : 'rgba(40,80,24,.8)'; c.lineCap = 'round';
  for (let i = 0; i < 9; i++) { const w = 7 + i * .8; c.lineWidth = w; c.setLineDash([w * .7, w * 1.8]); c.beginPath(); c.moveTo(-20, 1500 + i * 44); c.lineTo(1100, 890 + i * 44); c.stroke(); } c.setLineDash([]); c.restore();
  c.fillStyle = dark ? '#0a100a' : '#6b8d4e'; c.fillRect(0, 1555, W, H - 1555); }
function slopeMark(k, kl) {   // the angle of the hillside, measured against the horizontal
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const x0 = 120, y0 = 1405, L = 470, an = Math.atan2(610, 1120);
  c.strokeStyle = K.foam; c.lineWidth = 8; c.setLineDash([16, 12]); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0 + L * Math.min(1, k), y0); c.stroke(); c.setLineDash([]);
  c.strokeStyle = K.wine; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0 + L * Math.cos(an) * Math.min(1, k), y0 - L * Math.sin(an) * Math.min(1, k)); c.stroke();
  c.strokeStyle = K.gold; c.lineWidth = 7; c.beginPath(); c.arc(x0, y0, 190, -an * Math.min(1, kl), 0); c.stroke(); c.restore(); }
function bigCard(x, y, w, h, k) { if (k <= 0) return; c.save(); c.fillStyle = `rgba(246,236,212,${.93 * Math.min(1, k)})`; c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 20; rr(x - w / 2, y - h / 2, w, h, 40); c.fill(); c.restore(); }
function bigNum(s, x, y, size, k, col = K.wine) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); fitTxt(s, 0, 0, size, 860, { serif: true, w: 800, col }); c.restore(); }
function airArrow(pts, k, col, t) {   // a broad curved arrow of air, drawn along the points
  if (k <= 0) return; const p = partial(pts, Math.min(1, k)); if (p.length < 2) return; c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
  c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 52; smoothPath(p); c.stroke(); c.strokeStyle = col; c.lineWidth = 36; smoothPath(p); c.stroke();
  const [ax, ay] = p[p.length - 1], [bx, by] = p[p.length - 2], an = Math.atan2(ay - by, ax - bx); c.translate(ax, ay); c.rotate(an); c.fillStyle = col; c.beginPath(); c.moveTo(46, 0); c.lineTo(-20, -50); c.lineTo(-20, 50); c.closePath(); c.fill();
  c.restore(); for (let i = 0; i < 3; i++) { const q = ((t * .5 + i / 3) % 1) * Math.min(1, k), P = along(pts, q); c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.arc(P.x, P.y, 7, 0, 7); c.fill(); } }
function smoothPath(p) { c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length - 1; i++) { const mx = (p[i][0] + p[i + 1][0]) / 2, my = (p[i][1] + p[i + 1][1]) / 2; c.quadraticCurveTo(p[i][0], p[i][1], mx, my); } c.lineTo(p[p.length - 1][0], p[p.length - 1][1]); }
function klapotetz(x, y, s, k, t, dark, spin = 1) {   // the wooden bird rattle: a tall pole, a wheel of blades turned by the wind, a tail of twigs, hammers on a board
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); const wood = dark ? '#151510' : '#7a5230', wood2 = dark ? '#1c1c16' : '#9a6a3e';
  c.shadowColor = dark ? 'transparent' : 'rgba(40,25,5,.3)'; c.shadowBlur = 14; c.shadowOffsetY = 6; c.fillStyle = wood; c.fillRect(-14, -560, 28, 560); c.shadowColor = 'transparent';
  c.strokeStyle = wood; c.lineWidth = 10; c.beginPath(); c.moveTo(-60, 0); c.lineTo(0, -120); c.lineTo(60, 0); c.stroke();
  c.fillStyle = wood2; c.fillRect(-40, -590, 300, 22); c.strokeStyle = dark ? '#20201a' : '#c8b48a'; c.lineWidth = 4; c.lineCap = 'round';
  for (let i = 0; i < 11; i++) { const an = -.55 + i * .11; c.beginPath(); c.moveTo(250, -579); c.lineTo(250 + Math.cos(an) * 150, -579 + Math.sin(an) * 150); c.stroke(); }
  c.fillStyle = wood2; c.fillRect(30, -548, 190, 16); for (let i = 0; i < 4; i++) { const ph = Math.sin(t * 14 * spin + i * 1.7), hx = 60 + i * 44, hy = -580 + 18 + Math.max(0, ph) * -10;
    c.strokeStyle = wood; c.lineWidth = 6; c.beginPath(); c.moveTo(hx, -568); c.lineTo(hx, hy + 14); c.stroke(); c.fillStyle = wood; rr(hx - 12, hy + 10, 24, 14, 4); c.fill(); }
  c.save(); c.translate(-40, -579); c.rotate(t * 5 * spin); for (let i = 0; i < 8; i++) { c.save(); c.rotate(i * Math.PI / 4); c.fillStyle = dark ? '#1a1a14' : (i % 2 ? '#b07a48' : '#9a6a3e'); c.beginPath(); c.moveTo(10, -10); c.lineTo(170, -26); c.lineTo(176, 22); c.lineTo(10, 10); c.closePath(); c.fill(); c.restore(); }
  c.fillStyle = dark ? '#0c0c08' : '#5a3a20'; c.beginPath(); c.arc(0, 0, 22, 0, 7); c.fill(); c.restore(); c.restore(); }
function noise(x, y, k, t) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = K.wine; c.lineWidth = 8; c.lineCap = 'round';
  for (let i = 0; i < 3; i++) { const r = 40 + i * 34 + ((t * 60) % 34); c.beginPath(); c.arc(x, y, r, -.7, .7); c.stroke(); } c.restore(); }
function birds(t, k, x0, y0) { if (k <= 0) return; c.save(); c.strokeStyle = '#2a2a30'; c.lineWidth = 7; c.lineCap = 'round'; c.lineJoin = 'round';
  for (let i = 0; i < 6; i++) { const q = Math.min(1, k) , x = x0 + i * 70 + q * (380 + i * 40), y = y0 + (i % 3) * 60 - q * (520 + i * 30), f = Math.sin(t * 16 + i) * 14, w = 34;
    c.beginPath(); c.moveTo(x - w, y - 6 + f); c.quadraticCurveTo(x - w * .4, y - 16, x, y); c.quadraticCurveTo(x + w * .4, y - 16, x + w, y - 6 + f); c.stroke(); } c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!ST) return; const M = ST.at, [ax, ay] = M.pt.aut, [sx, sy] = M.pt.sud, [cx, cy, s] = camEase([[0, ax, ay + 30, 2.3], [Math.max(T.slo + .3, 2.2), ax + 40, ay + 60, 2.9], [T.col + .2, sx - 10, sy - 50, 6.2]], t);
  const ks = io(seg(t, T.col - .2, T.sti + .2)), kv = io(seg(t, T.slo - .3, T.slo + .3));
  drawMap(M, s, cx, cy, [['land', K.land2, '#8a6a3a', 2.5], ['AUT', '#e9c06c', '#6a4518', 4], ['SVN', `rgba(214,190,140,${.7 + .3 * kv})`, '#6a4518', 3 + kv], ['AUT/Steiermark', `rgba(140,42,79,${.1 + .55 * ks})`, `rgba(94,18,48,${.25 + .65 * ks})`, 3]]);
  riverMap(M, s, cx, cy, ['Mur', 'Drau'], 6); let [x, y] = mapAt(M, 'aut', s, cx, cy); tag('Austria', Math.max(170, Math.min(x, 900)), Math.max(640, Math.min(y, 1350)), pop(t, T.aus - .2, .45) * (1 - io(seg(t, T.col, T.col + .5))), false, 38);
  [x, y] = mapAt(M, 'svn', s, cx, cy); tag('Slovenia', Math.max(170, Math.min(x, 880)), Math.max(700, Math.min(y + 40, 1420)), pop(t, T.slo - .2, .45), false, 36);
  [x, y] = mapAt(M, 'styc', s, cx, cy); tag('Stiria', Math.max(200, Math.min(x, 880)), Math.max(660, Math.min(y, 1300)), pop(t, T.sti - .35, .45), true, 48);
  vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); }
function shSlopes(t) { steepHills(t, false); const kc = pop(t, S.slopes + .05, .45); bigCard(540, 470, 760, 300, kc); bigNum('> 70%', 540, 450, 130, pop(t, T.p70 - .35, .45)); tag('delle vigne', 540, 580, pop(t, T.p70 + .05, .45), false, 32);
  slopeMark(io(seg(t, T.ver - .3, T.ver + .4)), io(seg(t, T.p26 - .4, T.p26 + .2))); tag('pendenza oltre il 26%', 560, 1250, pop(t, T.p26 - .2, .45), true, 34); }
function shSize(t) { sea(false); if (!ST) return; const M = ST.st, [mx, my] = M.pt.mid, s = 1.8, cx = mx, cy = my + 10;
  drawMap(M, s, cx, cy, [['HUN', K.land2, '#8a6a3a', 2], ['HRV', K.land2, '#8a6a3a', 2], ['SVN', K.land2, '#8a6a3a', 2.5], ['AUT', '#f2dca8', '#7a5320', 3], ['AUT/Steiermark', 'rgba(140,42,79,.32)', 'rgba(94,18,48,.85)', 3]]);
  riverMap(M, s, cx, cy, ['Mur', 'Drau'], 7); const kt = io(seg(t, T.tre - .5, T.tre + .4));
  [['west', '#c0392b'], ['sud', '#8aa848'], ['vulk', '#c9a43c']].forEach(([n, col], i) => { const [x, y] = mapAt(M, n, s, cx, cy); const k = pop(t, T.tre - .35 + i * .12, .45); if (k > 0) { disc(x, y, 46 * Math.min(k, 1.05), { bg: col, ring: K.foam }); } });
  let [x, y] = mapAt(M, 'graz', s, cx, cy); disc(x, y, 14, { bg: K.ink, ring: K.foam }); tag('Graz', x + 110, y - 10, pop(t, S.size + .1, .45), false, 30);
  [x, y] = mapAt(M, 'svn', s, cx, cy); tag('Slovenia', Math.min(x, 900), Math.min(y + 120, 1420), pop(t, S.size + .15, .45), false, 32);
  bigCard(540, 430, 820, 230, pop(t, S.size + .02, .45)); bigNum('≈ 5.100 ettari', 540, 430, 104, pop(t, T.ha - .35, .45)); [x, y] = mapAt(M, 'sud', s, cx, cy); tag('3 zone', x, y + 190, pop(t, T.tre - .2, .45) * kt, true, 36); vignette(); }
function shClimate(t) { steepHills(t, false, false, true); sun(900, 330, 62 * Math.min(1.05, pop(t, S.climate + .03, .45)), t);
  airArrow([[1000, 1480], [820, 1180], [620, 980], [520, 820]], io(seg(t, T.med - .5, T.med + .5)), '#e0782a', t); tag('Mediterraneo', 760, 1430, pop(t, T.med - .2, .45), true, 36);
  airArrow([[120, 520], [300, 640], [420, 760], [480, 820]], io(seg(t, T.ari - .4, T.ari + .6)), '#4a8ac8', t); tag('aria fresca delle Alpi', 330, 330, pop(t, T.ari - .2, .45), false, 32); }
function shSauvignon(t) { bgPaper(t, .12); const kd = pop(t, S.sauvignon + .03, .45); if (kd > 0) disc(540, 860, 300 * Math.min(kd, 1.05), { bg: '#e6efc4', ring: '#8aa848' });
  grapes(540, 860, 1.25 * Math.min(1.05, pop(t, S.sauvignon + .1, .45)), SAU, -.04, 3); tag('l’uva simbolo', 540, 420, pop(t, T.sim - .2, .45), false, 34); tag('Sauvignon Blanc', 540, 1220, pop(t, T.sau - .2, .45), true, 44);
  medal(860, 560, .9, pop(t, T.piu - .4, .45), '1ª'); tag('la più coltivata', 540, 1320, pop(t, T.piu - .3, .45), false, 32); tag('nella Stiria del Sud', 540, 1400, pop(t, T.sud - .2, .45), false, 30); }
function shMorillon(t) { bgPaper(t, .12); const kd = pop(t, S.morillon + .03, .45); if (kd > 0) disc(540, 800, 280 * Math.min(kd, 1.05), { bg: '#f3e2a8', ring: '#c09838' });
  grapes(540, 800, 1.15 * Math.min(1.05, pop(t, S.morillon + .1, .45)), CHA, .04, 5); const km = io(seg(t, T.mor - .4, T.mor + .2));
  tag('Chardonnay', 540 - 230 * km, 1180, pop(t, T.cha - .2, .45), false, 42); arrowLine(400, 1290, 680, 1290, km, K.gold, 9); tag('Morillon', 540 + 230 * km, 1180 + 220 * km, pop(t, T.mor - .3, .45), true, 46);
  tag('un altro nome', 540, 420, pop(t, T.nom - .2, .45), false, 34); }
function shKlapotetz(t) { steepHills(t, false, false); const kw = io(seg(t, T.mul - .3, T.mul + .5)), sp = .3 + .7 * kw;
  klapotetz(560, 1240, 1.2, pop(t, S.klapotetz + .03, .45), t, false, sp); tag('Klapotetz', 560, 1360, pop(t, T.kla - .2, .45), true, 46);
  if (kw > 0) { c.save(); c.globalAlpha = Math.min(1, kw); c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 9; c.lineCap = 'round'; for (let i = 0; i < 4; i++) { const y = 360 + i * 70, x = ((t * 420 + i * 260) % 1300) - 260; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 90, y - 24, x + 180, y); c.stroke(); } c.restore(); }
  tag('a vento', 260, 470, pop(t, T.mul - .1, .45), false, 32); noise(860, 540, io(seg(t, T.rum - .3, T.rum + .3)), t); tag('rumore', 870, 420, pop(t, T.rum - .2, .45), false, 32);
  birds(t, io(seg(t, T.ucc - .7, T.ucc + 1.2)), 120, 1080); tag('via gli uccelli!', 330, 760, pop(t, T.ucc - .2, .45), true, 32); }
function shPay(t) { steepHills(t, true, false); c.save(); c.globalAlpha = .9; moon(820, 300, 46); c.restore(); for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 70) * W, 100 + rnd(i + 90) * 420, 2.5, 0, 7); c.fill(); }
  klapotetz(250, 1250, .85, 1, t, true, .5); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16);
  glass(760, 1260, .8, WHITE[0], WHITE[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.slopes - .05, shSlopes, 0, 0], [S.size - .05, shSize, 0, 0], [S.climate - .05, shClimate, 0, 0], [S.sauvignon - .05, shSauvignon, 0, 1], [S.morillon - .05, shMorillon, 0, 1],
  [S.klapotetz - .05, shKlapotetz, 0, 0], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
