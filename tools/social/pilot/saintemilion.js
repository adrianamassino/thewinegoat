/* Reel "Saint-Émilion: the stone village of Merlot" (Dec 2026) — uses kit.js, uses art.js. Saint-Émilion, Bordeaux right bank of the
   Dordogne: in 1999 the Jurisdiction of Saint-Émilion became the first vineyard listed as a UNESCO World Heritage cultural landscape; its
   monolithic church, carved out of limestone in the early 12th century, is Europe's largest underground church; soils of limestone,
   clay-limestone, sand and gravel; mostly Merlot with Cabernet Franc or Cabernet Sauvignon; the Saint-Émilion and Saint-Émilion Grand Cru
   appellations cover about 5,400 ha; the classification was created in 1955 and is reviewed about every ten years (Saint-Émilion tourist
   office, Connexion France, Wikipedia, Dec 2026). Map from Natural Earth (public domain); everything else is drawn (no emblems, no logos,
   no producer names). */
'use strict';
kitScenes(['hook', 'unesco', 'church', 'soils', 'grapes', 'size', 'class', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-beret-with-magnifying-glass.webp'], ['map', 'tools/social/pilot/saintemilionmap.js']]);
let SE = null; KIT.after = () => { SE = mapP(window.SAINTEMILIONMAP); };
const T = {
  bor: wordT(LI('hook'), 'bordeaux', .1), riv: wordT(LI('hook'), 'riva', .25), dor: wordT(LI('hook'), 'dordogna', .35), bgo: wordT(LI('hook'), 'borgo', .55), se: wordT(LI('hook'), 'saintémilion', .95),
  y99: wordT(LI('unesco'), '1999', .1), pri: wordT(LI('unesco'), 'primo', .25), une: wordT(LI('unesco'), 'dellunesco', .7), cul: wordT(LI('unesco'), 'culturale', .95),
  chi: wordT(LI('church'), 'chiesa', .15), cal: wordT(LI('church'), 'calcare', .35), sec: wordT(LI('church'), 'secolo', .55), sot: wordT(LI('church'), 'sotterranea', .85), eur: wordT(LI('church'), 'deuropa', .95),
  c2: wordT(LI('soils'), 'calcare', .5), arg: wordT(LI('soils'), 'argilla', .65), sab: wordT(LI('soils'), 'sabbia', .8), ghi: wordT(LI('soils'), 'ghiaia', .95),
  mer: wordT(LI('grapes'), 'merlot', .35), cf: wordT(LI('grapes'), 'franc', .65), cs: wordT(LI('grapes'), 'sauvignon', .95),
  den: wordT(LI('size'), 'denominazioni', .3), ett: wordT(LI('size'), 'ettari', .95),
  cla: wordT(LI('class'), 'classificazione', .2), y55: wordT(LI('class'), '1955', .45), rvs: wordT(LI('class'), 'rivista', .65), dieci: wordT(LI('class'), 'dieci', .85),
  p2: wordT(LI('pay'), 'merlot', .9),
};
const MER = ['#5a3a6a', '#22102a'], CFR = ['#6a4a7a', '#2a1430'], CSA = ['#3e2a56', '#140a24'], RED = ['#9a2a40', '#4a0a1c'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
function stoneVillage(dark, k = 1) {   // a village of pale limestone houses on a hillside, a tall spired bell tower, vines below
  const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, dark ? '#121a2a' : '#d8e4ea'); g.addColorStop(1, dark ? '#262c40' : '#f4ead6'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const hill = new Path2D('M-20,1000 C160,860 320,780 540,760 C760,740 920,820 1100,900 L1100,1920 L-20,1920 Z'); c.fillStyle = dark ? '#1e2434' : '#c8bc98'; c.fill(hill);
  const stone = dark ? '#2e3244' : '#e8dcc0', roof = dark ? '#3a2a30' : '#b8644a', ink = dark ? '#161a24' : '#8a7a5e';
  c.fillStyle = stone; c.fillRect(512, 470, 56, 300); c.beginPath(); c.moveTo(504, 474); c.lineTo(540, 330); c.lineTo(576, 474); c.closePath(); c.fill(); c.fillStyle = ink; rr(530, 520, 20, 40, 10); c.fill(); rr(530, 620, 20, 40, 10); c.fill();
  [[300, 820, 120, 80], [420, 790, 110, 90], [610, 785, 120, 95], [740, 800, 130, 85], [200, 860, 110, 70], [860, 840, 120, 75], [360, 880, 140, 80], [650, 880, 150, 80]].forEach(([x, y, w, h], i) => {
    c.fillStyle = stone; c.fillRect(x - w / 2, y - h, w, h); c.fillStyle = roof; c.beginPath(); c.moveTo(x - w / 2 - 8, y - h + 2); c.lineTo(x, y - h - 34); c.lineTo(x + w / 2 + 8, y - h + 2); c.closePath(); c.fill();
    c.fillStyle = ink; for (let j = 0; j < 2; j++) c.fillRect(x - w / 3 + j * w / 3, y - h * .62, 14, 18); });
  if (k > 0) { const vy = new Path2D('M-20,1040 C200,940 380,960 560,990 C760,1020 920,960 1100,980 L1100,1920 L-20,1920 Z'); c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = dark ? '#181e2c' : '#a2b67a'; c.fill(vy); c.clip(vy);
    c.strokeStyle = dark ? 'rgba(150,170,110,.35)' : '#557a30'; c.lineWidth = 9; c.lineCap = 'round'; c.setLineDash([2, 20]); for (let i = 0; i < 14; i++) { c.beginPath(); for (let x = -40; x <= 1120; x += 20) c.lineTo(x, 1000 + i * 48 + 18 * Math.sin(x / 220 + i * .6)); c.stroke(); } c.restore(); c.setLineDash([]); } }
function carvedChurch(t, k, kc) {   // the village above, the church carved below ground: arches and pillars cut in the limestone, the tower rising above
  bgPaper(t, .12); c.fillStyle = '#d6e2e6'; c.fillRect(0, 0, W, 700); const rock = c.createLinearGradient(0, 700, 0, 1400); rock.addColorStop(0, '#e8dcc0'); rock.addColorStop(1, '#cdbf9c'); c.fillStyle = rock; c.fillRect(0, 700, W, 760);
  c.fillStyle = 'rgba(150,130,90,.35)'; for (let i = 0; i < 60; i++) { c.beginPath(); c.ellipse(rnd(i) * W, 760 + rnd(i + 4) * 660, 10 + rnd(i + 2) * 16, 5 + rnd(i + 6) * 6, rnd(i) * 3, 0, 7); c.fill(); }
  c.fillStyle = '#e8dcc0'; c.fillRect(700, 420, 70, 280); c.beginPath(); c.moveTo(690, 424); c.lineTo(735, 260); c.lineTo(780, 424); c.closePath(); c.fill(); [[180, 700, 150, 90], [360, 700, 130, 110], [900, 700, 140, 95]].forEach(([x, y, w, h]) => { c.fillStyle = '#e4d6b6'; c.fillRect(x - w / 2, y - h, w, h); c.fillStyle = '#b8644a'; c.beginPath(); c.moveTo(x - w / 2 - 8, y - h); c.lineTo(x, y - h - 34); c.lineTo(x + w / 2 + 8, y - h); c.closePath(); c.fill(); });
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const cav = new Path2D(); cav.rect(150, 860, 780, 420); c.fillStyle = '#6a5a44'; c.fill(cav);
  for (let i = 0; i < 4; i++) { const x0 = 150 + i * 195; c.fillStyle = '#3e3428'; c.beginPath(); c.moveTo(x0 + 20, 1280); c.lineTo(x0 + 20, 960); c.quadraticCurveTo(x0 + 97, 880, x0 + 175, 960); c.lineTo(x0 + 175, 1280); c.closePath(); c.fill(); }
  c.fillStyle = '#cdbf9c'; for (let i = 0; i <= 4; i++) c.fillRect(140 + i * 195, 900, 28, 380); c.fillStyle = `rgba(255,220,150,${.25 + .15 * Math.sin(t * 2)})`; c.beginPath(); c.arc(540, 1180, 120 * kc, 0, 7); c.fill(); c.restore(); }
function soilSwatch(x, y, k, kind, label, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 18; c.shadowOffsetY = 6;
  const cols = { calcare: '#eeeadc', argilla: '#b0644a', sabbia: '#e2cc94', ghiaia: '#b4a68a' }; c.fillStyle = cols[kind]; rr(-190, -150, 380, 300, 28); c.fill(); c.shadowColor = 'transparent'; c.save(); rr(-190, -150, 380, 300, 28); c.clip();
  if (kind === 'calcare') { c.fillStyle = 'rgba(170,160,130,.5)'; for (let i = 0; i < 30; i++) { c.beginPath(); c.ellipse(-180 + rnd(i) * 360, -140 + rnd(i + 3) * 280, 8 + rnd(i + 5) * 12, 4 + rnd(i + 7) * 5, rnd(i) * 3, 0, 7); c.fill(); } }
  if (kind === 'argilla') { c.strokeStyle = 'rgba(80,30,20,.35)'; c.lineWidth = 5; for (let i = 0; i < 7; i++) { c.beginPath(); for (let xx = -190; xx <= 190; xx += 20) c.lineTo(xx, -130 + i * 42 + 6 * Math.sin(xx / 40 + i)); c.stroke(); } }
  if (kind === 'sabbia') { c.fillStyle = 'rgba(140,110,60,.5)'; for (let i = 0; i < 220; i++) { c.beginPath(); c.arc(-185 + rnd(i + 11) * 370, -145 + rnd(i + 13) * 290, 1.8 + rnd(i) * 2.2, 0, 7); c.fill(); } }
  if (kind === 'ghiaia') for (let i = 0; i < 26; i++) { const px = -170 + rnd(i + 21) * 340, py = -130 + rnd(i + 23) * 260, r = 14 + rnd(i + 25) * 18, gg = c.createRadialGradient(px - r * .3, py - r * .3, 2, px, py, r); gg.addColorStop(0, '#f0e8da'); gg.addColorStop(1, '#8c8478'); c.fillStyle = gg; c.beginPath(); c.ellipse(px, py, r, r * .78, rnd(i) * 3, 0, 7); c.fill(); }
  c.restore(); c.restore(); tag(label, x, y + 190, k, true, 34); }
function patchwork(t, k) {   // vineyards seen from above: plots with rows in different directions
  if (k <= 0) return; c.save(); for (let r = 0; r < 7; r++) for (let i = 0; i < 5; i++) { const kk = pop(t, k + (r * 5 + i) * .025, .3); if (kk <= 0) continue; const x0 = 40 + i * 205 + (r % 2) * 30, y0 = 560 + r * 120, w = 190, h = 110, a = rnd(r * 5 + i) * 1.4 - .7;
    c.save(); c.globalAlpha = Math.min(1, kk); c.fillStyle = (r + i) % 3 ? '#9db06a' : '#b4c084'; rr(x0, y0, w, h, 10); c.fill(); c.save(); rr(x0, y0, w, h, 10); c.clip(); c.translate(x0 + w / 2, y0 + h / 2); c.rotate(a);
      c.strokeStyle = 'rgba(70,100,40,.6)'; c.lineWidth = 4; c.setLineDash([2, 9]); for (let j = -8; j <= 8; j++) { c.beginPath(); c.moveTo(-160, j * 14); c.lineTo(160, j * 14); c.stroke(); } c.restore(); c.restore(); } c.restore(); }
function cycleArrow(x, y, r, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.rotate(t * .6); c.strokeStyle = K.gold; c.lineWidth = 16; c.lineCap = 'round';
  c.beginPath(); c.arc(0, 0, r, .2, Math.PI * 1.75); c.stroke(); const a = Math.PI * 1.75; c.fillStyle = K.gold; c.beginPath(); c.moveTo(Math.cos(a) * (r + 30), Math.sin(a) * (r + 30)); c.lineTo(Math.cos(a) * (r - 30), Math.sin(a) * (r - 30)); c.lineTo(Math.cos(a + .35) * r, Math.sin(a + .35) * r); c.closePath(); c.fill(); c.restore(); }
function popGlass(x, y, s, k, cols, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); glass(0, 0, s, cols[0], cols[1], .5, t); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!SE) return; const M = SE.se, [cx, cy, s] = camEase([[0, 480, 520, 1.0], [T.bgo - .3, 690, 470, 1.6]], t);
  drawMap(M, s, cx, cy, [['FRA', K.land2, '#8a6a3a', 2], ['FRA/Dordogne', '#e6dcc2', 'rgba(138,106,58,.6)', 2], ['FRA/Gironde', K.land, '#8a6a3a', 2.5]]);
  c.save(); cam(cx, cy, s); riverLine(M.riv.Garonne || [], 1, s, 6); riverLine(M.riv.Dordogne || [], io(seg(t, T.dor - .6, T.dor + .6)), s, 8); c.restore();
  let [x, y] = mapAt(M, 'bordeaux', s, cx, cy); disc(x, y, 10); tag('Bordeaux', x + 20, y + 56, pop(t, T.bor - .2, .45), false, 32);
  [x, y] = atMap(560, 360, s, cx, cy); tag('riva destra', x, y, pop(t, T.riv - .2, .45) * (1 - io(seg(t, T.se - .4, T.se))), false, 30);
  [x, y] = mapAt(M, 'saintemilion', s, cx, cy); pin(x, y, pop(t, T.se - .4, .45)); tag('Saint-Émilion', x, y - 110, pop(t, T.se - .3, .45), true, 38);
  vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 92); }
function shUnesco(t) { stoneVillage(false, pop(t, S.unesco + .05, .5)); calendarPage(220, 470, .42, pop(t, T.y99 - .3, .45), '1999', ''); medal(880, 460, .62, pop(t, T.pri - .2, .45), '1º');
  tag('paesaggio culturale', 540, 1180, pop(t, T.cul - .4, .45), true, 36); fadeB(1380, 1500); tag(TX.unesco, 540, 1460, pop(t, T.cul, .45), true, 30); }
function shChurch(t) { carvedChurch(t, pop(t, T.chi - .3, .5), io(seg(t, T.sot - .4, T.sot + .3))); tag('calcare', 820, 800, pop(t, T.cal - .2, .45), true, 34); tag('XII secolo', 300, 560, pop(t, T.sec - .3, .45), false, 32);
  tag(TX.church, 540, 1450, pop(t, T.eur - .3, .45), true, 30); }
function shSoils(t) { bgPaper(t, .12); soilSwatch(300, 640, pop(t, Math.min(T.c2 - .3, S.soils + .1), .45), 'calcare', 'calcare', t); soilSwatch(780, 640, pop(t, T.arg - .3, .45), 'argilla', 'argilla', t);
  soilSwatch(300, 1080, pop(t, T.sab - .3, .45), 'sabbia', 'sabbia', t); soilSwatch(780, 1080, pop(t, T.ghi - .3, .45), 'ghiaia', 'ghiaia', t); }
function shGrapes(t) { bgPaper(t, .12); grapes(540, 760, 1.35 * Math.min(1.05, pop(t, S.grapes + .05, .45)), MER, .03, 2); tag('Merlot', 540, 1000, pop(t, T.mer - .3, .45), true, 46);
  grapes(240, 1130, .7 * Math.min(1.05, pop(t, T.cf - .5, .45)), CFR, -.05, 5); tag('Cabernet Franc', 240, 1310, pop(t, T.cf - .3, .45), true, 30);
  grapes(840, 1130, .7 * Math.min(1.05, pop(t, T.cs - .5, .45)), CSA, .05, 6); tag('Cabernet Sauvignon', 840, 1310, pop(t, T.cs - .3, .45), true, 30); }
function shSize(t) { bgPaper(t, .12); patchwork(t, S.size + .05); const kt = pop(t, T.ett - .5, .45); if (kt > 0) { c.save(); c.globalAlpha = Math.min(1, kt); c.fillStyle = 'rgba(255,250,240,.85)'; rr(170, 340, 740, 150, 75); c.fill(); txt('≈ 5.400 ettari', 540, 440, 76, { serif: true, w: 800, col: K.wine }); c.restore(); }
  tag('2 denominazioni', 540, 1440, pop(t, T.den - .2, .45), true, 34); }
function shClass(t) { bgPaper(t, .12); calendarPage(540, 560, .5, pop(t, S.class + .05, .45), '1955', ''); cycleArrow(540, 1030, 190, pop(t, T.rvs - .3, .45), t);
  const kd = pop(t, T.dieci - .3, .45); if (kd > 0) { c.save(); c.globalAlpha = Math.min(1, kd); txt('≈ 10', 540, 1040, 84, { serif: true, w: 800, col: K.wine }); txt('anni', 540, 1100, 34, { w: 800, col: K.bronze }); c.restore(); }
  tag(TX.class, 540, 1440, pop(t, T.dieci, .45), true, 28); }
function shPay(t) { stoneVillage(true, 1); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(780, 1250, .8, RED[0], RED[1], .5, t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.unesco - .05, shUnesco, 0, 1], [S.church - .05, shChurch, 0, 1], [S.soils - .05, shSoils, 0, 1], [S.grapes - .05, shGrapes, 0, 1], [S.size - .05, shSize, 0, 1],
  [S.class - .05, shClass, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
