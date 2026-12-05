/* Reel "The oldest winery in the world" (Dec 2026) — uses kit.js, uses art.js. The Areni-1 cave, near the village of Areni (Vayots Dzor,
   Armenia), excavated from 2007: a wine press for stomping grapes, a fermentation vat about 60 cm deep, storage jars, drinking cups,
   withered vines, grape skins and seeds; radiocarbon dates of about 4100–4000 BC; traces of malvidin, the pigment largely responsible
   for red wine's colour; about twenty burials around the press suggest a ritual use; the same cave gave a 5,500-year-old leather shoe,
   called the world's oldest (National Geographic, "Earliest known winery found in Armenian cave", 2011; World History Encyclopedia,
   "Areni Cave"). Map from Natural Earth (public domain); everything else is drawn; no person is shown. */
'use strict';
kitScenes(['hook', 'where', 'press', 'vat', 'finds', 'date', 'chem', 'ritual', 'shoe', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-traveller-with-wine-map-and-suitcase.webp'], ['map', 'tools/social/pilot/arenimap.js']]);
let AM = null; KIT.after = () => { AM = mapP(window.ARENIMAP); };
const T = {
  can: wordT(LI('hook'), 'cantina', .2), sei: wordT(LI('hook'), 'seimila', .85),
  gro: wordT(LI('where'), 'grotta', .3), arm: wordT(LI('where'), 'dellarmenia', .5), are: wordT(LI('where'), 'areni', .97),
  arc: wordT(LI('press'), 'archeologi', .1), vas: wordT(LI('press'), 'vasca', .5), pie: wordT(LI('press'), 'piedi', .97),
  rec: wordT(LI('vat'), 'recipiente', .3), ses: wordT(LI('vat'), 'sessanta', .5), fer: wordT(LI('vat'), 'fermentava', .97),
  sem: wordT(LI('finds'), 'semi', .1), buc: wordT(LI('finds'), 'bucce', .2), tra: wordT(LI('finds'), 'tralci', .35), cop: wordT(LI('finds'), 'coppe', .5), vasi: wordT(LI('finds'), 'vasi', .7),
  rad: wordT(LI('date'), 'radiocarbonio', .2), y41: wordT(LI('date'), '4100', .55), y40: wordT(LI('date'), '4000', .75),
  coc: wordT(LI('chem'), 'cocci', .15), mal: wordT(LI('chem'), 'malvidina', .4), ros: wordT(LI('chem'), 'rosso', .97),
  sep: wordT(LI('ritual'), 'sepolture', .3), rit: wordT(LI('ritual'), 'riti', .7), def: wordT(LI('ritual'), 'defunti', .97),
  sca: wordT(LI('shoe'), 'scarpa', .4), cuo: wordT(LI('shoe'), 'cuoio', .5), y55: wordT(LI('shoe'), '5500', .9),
  p2: wordT(LI('pay'), 'luva', .3),
};
const CLAY = ['#c8865a', '#8a4e2a'], JUICE = ['#7a1a4a', '#3a0420'];
/* ---------- drawings ---------- */
function cave(t, k = 1) {   // inside the cave: dark rock, the light of the entrance on the left
  const g = c.createRadialGradient(160, 700, 60, 400, 900, 1300); g.addColorStop(0, '#d8b88a'); g.addColorStop(.35, '#6a4a32'); g.addColorStop(1, '#2a1a12'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = 'rgba(20,10,5,.35)'; c.beginPath(); c.moveTo(0, 0); c.lineTo(W, 0); c.lineTo(W, 380); c.quadraticCurveTo(700, 300, 400, 420); c.quadraticCurveTo(200, 480, 0, 380); c.fill();
  c.fillStyle = '#4a3222'; c.fillRect(0, 1440, W, H - 1440); c.fillStyle = 'rgba(255,220,160,.06)'; for (let i = 0; i < 30; i++) { c.beginPath(); c.arc(rnd(i) * W, 1460 + rnd(i + 4) * 440, 6 + rnd(i + 8) * 12, 0, 7); c.fill(); } }
function darkPlate() { c.save(); c.globalAlpha = .78; c.fillStyle = '#1a100a'; rr(70, 1525, 940, 150, 75); c.fill(); c.restore(); }
function basin(x, y, s, k, t, tread) {   // a shallow clay basin, tilted towards a spout; grapes being trodden
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = CLAY[1]; c.beginPath(); c.ellipse(0, 20, 300, 90, -.06, 0, 7); c.fill(); c.fillStyle = CLAY[0]; c.beginPath(); c.ellipse(0, 0, 290, 80, -.06, 0, 7); c.fill();
  c.fillStyle = '#4a1a3a'; c.beginPath(); c.ellipse(0, 6, 250, 60, -.06, 0, 7); c.fill();
  for (let i = 0; i < 26; i++) { const a = rnd(i) * 6.28, r = rnd(i + 7), xx = Math.cos(a) * 220 * r, yy = Math.sin(a) * 48 * r; c.fillStyle = i % 3 ? '#5a2a6a' : '#3a1240'; c.beginPath(); c.arc(xx, yy, 14 * (1 - .5 * tread * rnd(i + 3)), 0, 7); c.fill(); }
  c.fillStyle = CLAY[0]; c.beginPath(); c.moveTo(280, -10); c.lineTo(360, 20); c.lineTo(350, 40); c.lineTo(276, 26); c.closePath(); c.fill(); c.restore(); }
function foot(x, y, s, a, left) { if (a <= 0) return; c.save(); c.globalAlpha = Math.min(1, a); c.translate(x, y); c.scale(left ? -s : s, s); c.fillStyle = 'rgba(240,220,200,.92)';
  c.beginPath(); c.ellipse(0, 0, 34, 70, .1, 0, 7); c.fill(); [[-26, -64, 11], [-8, -78, 10], [10, -80, 9], [26, -74, 8], [38, -62, 7]].forEach(([a, b, r]) => { c.beginPath(); c.arc(a, b, r, 0, 7); c.fill(); }); c.restore(); }
function juiceStream(x1, y1, x2, y2, k, t) { if (k <= 0) return; c.save(); c.strokeStyle = JUICE[0]; c.lineWidth = 14; c.lineCap = 'round'; c.globalAlpha = Math.min(1, k); c.setLineDash([24, 14]); c.lineDashOffset = -t * 80;
  c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo(x2, y1, x2, y2); c.stroke(); c.restore(); }
function vat(x, y, s, k, t, lvl, bub) {   // a deep clay vessel, cut open to show the juice fermenting
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = CLAY[1]; c.beginPath(); c.moveTo(-120, -200); c.quadraticCurveTo(-200, 40, -90, 220); c.lineTo(90, 220); c.quadraticCurveTo(200, 40, 120, -200); c.closePath(); c.fill();
  c.save(); c.beginPath(); c.moveTo(-96, -180); c.quadraticCurveTo(-170, 40, -72, 196); c.lineTo(72, 196); c.quadraticCurveTo(170, 40, 96, -180); c.closePath(); c.clip(); c.fillStyle = '#2a1a12'; c.fillRect(-200, -220, 400, 440);
  const top = 196 - 370 * lvl; const g = c.createLinearGradient(0, top, 0, 200); g.addColorStop(0, JUICE[0]); g.addColorStop(1, JUICE[1]); c.fillStyle = g; c.fillRect(-200, top, 400, 420);
  if (bub > 0) for (let i = 0; i < 16; i++) { const ph = (t * .5 + rnd(i)) % 1; c.fillStyle = `rgba(255,210,230,${.55 * bub})`; c.beginPath(); c.arc(-70 + rnd(i + 5) * 140, lerp(190, top + 8, ph), 5 + rnd(i + 2) * 5, 0, 7); c.fill(); }
  c.restore(); c.fillStyle = CLAY[0]; rr(-132, -214, 264, 32, 14); c.fill(); c.restore(); }
function ruler(x, y1, y2, k, label) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = '#f2e2c0'; c.lineWidth = 6; c.beginPath(); c.moveTo(x, y1); c.lineTo(x, y2); c.moveTo(x - 20, y1); c.lineTo(x + 20, y1); c.moveTo(x - 20, y2); c.lineTo(x + 20, y2); c.stroke(); c.restore(); tag(label, x, y2 + 60, k, true, 36); }
function cup(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = CLAY[0]; c.beginPath(); c.moveTo(-70, -40); c.lineTo(70, -40); c.quadraticCurveTo(64, 50, 0, 56); c.quadraticCurveTo(-64, 50, -70, -40); c.fill(); c.fillStyle = CLAY[1]; c.beginPath(); c.ellipse(0, -40, 70, 14, 0, 0, 7); c.fill(); c.restore(); }
function jar(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = CLAY[0]; c.beginPath(); c.moveTo(-34, -120); c.lineTo(34, -120); c.quadraticCurveTo(40, -80, 90, -40); c.quadraticCurveTo(120, 40, 50, 110); c.lineTo(-50, 110); c.quadraticCurveTo(-120, 40, -90, -40); c.quadraticCurveTo(-40, -80, -34, -120); c.fill();
  c.strokeStyle = CLAY[1]; c.lineWidth = 6; c.beginPath(); c.moveTo(-90, -10); c.quadraticCurveTo(0, 10, 90, -10); c.stroke(); c.restore(); }
function seeds(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * Math.min(k, 1.05), s * Math.min(k, 1.05)); [[-40, 0, .4], [0, -20, -.3], [40, 10, .9], [-10, 30, 1.6], [30, -40, .2]].forEach(([a, b, r]) => { c.save(); c.translate(a, b); c.rotate(r); c.fillStyle = '#8a5a2a'; c.beginPath(); c.moveTo(0, -22); c.quadraticCurveTo(16, 0, 0, 20); c.quadraticCurveTo(-16, 0, 0, -22); c.fill(); c.restore(); }); c.restore(); }
function skins(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * Math.min(k, 1.05), s * Math.min(k, 1.05)); [[-40, -10], [20, 20], [40, -30], [-10, 40]].forEach(([a, b], i) => { c.fillStyle = i % 2 ? '#4a1a4a' : '#6a2a5a'; c.beginPath(); c.moveTo(a - 30, b); c.quadraticCurveTo(a, b - 34, a + 30, b); c.quadraticCurveTo(a, b + 14, a - 30, b); c.fill(); }); c.restore(); }
function twig(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * Math.min(k, 1.05), s * Math.min(k, 1.05)); c.strokeStyle = '#7a5232'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(-80, 40); c.quadraticCurveTo(0, -10, 80, -40); c.moveTo(0, 8); c.quadraticCurveTo(20, -40, 50, -60); c.stroke();
  c.lineWidth = 5; c.beginPath(); c.moveTo(60, -44); c.bezierCurveTo(90, -70, 70, -90, 96, -100); c.stroke(); c.restore(); }
function iconDisc2(x, y, r, k, fn) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); disc(0, 0, r); fn(); c.restore(); }
function timeline(k, t, mark) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const x0 = 140, x1 = 940, y = 960; c.strokeStyle = K.bronze; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y); c.lineTo(x0 + (x1 - x0) * Math.min(1, k), y); c.stroke(); c.restore();
  txt(TX.bc, x0 + 60, y + 80, 40, { w: 800, col: K.ink }); txt(TX.today, x1 - 40, y + 80, 40, { w: 800, col: K.ink }); if (mark > 0) { pin(x0 + 60, y - 10, mark); } if (k > .9) { c.fillStyle = K.wine; c.beginPath(); c.arc(x1, y, 16, 0, 7); c.fill(); } }
function shard(x, y, s, k, stain) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = CLAY[0]; c.beginPath(); c.moveTo(-120, -60); c.lineTo(60, -90); c.lineTo(130, 10); c.lineTo(40, 90); c.lineTo(-110, 60); c.closePath(); c.fill();
  if (stain > 0) { c.fillStyle = `rgba(110,30,80,${.65 * Math.min(1, stain)})`; c.beginPath(); c.ellipse(-10, 0, 70, 40, .3, 0, 7); c.fill(); } c.restore(); }
function ring(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * Math.min(k, 1.05), s * Math.min(k, 1.05)); c.strokeStyle = '#6e1e50'; c.lineWidth = 8; const hex = (cx, cy) => { c.beginPath(); for (let i = 0; i < 6; i++) { const a = i * 1.0472 + .5236; c.lineTo(cx + Math.cos(a) * 46, cy + Math.sin(a) * 46); } c.closePath(); c.stroke(); };
  hex(-80, 0); hex(0, 0); hex(80, -46); c.beginPath(); c.moveTo(120, -70); c.lineTo(170, -100); c.moveTo(-126, 0); c.lineTo(-176, 0); c.stroke(); c.restore(); }
function stones(x, y, k, t) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28, xx = x + Math.cos(a) * 230, yy = y + Math.sin(a) * 80; c.fillStyle = i % 2 ? '#9a8a7a' : '#7a6a5a'; c.beginPath(); c.ellipse(xx, yy, 46, 30, 0, 0, 7); c.fill(); }
  c.restore(); }
function shoe(x, y, s, k) {   // a low leather shoe in one piece, laced over the instep (side view, toe to the right)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(20,10,5,.45)'; c.shadowBlur = 26; c.shadowOffsetY = 10;
  const g = c.createLinearGradient(0, -110, 0, 80); g.addColorStop(0, '#a8703e'); g.addColorStop(1, '#6e4220'); c.fillStyle = g;
  c.beginPath(); c.moveTo(-250, 70); c.quadraticCurveTo(-270, -10, -232, -86); c.quadraticCurveTo(-150, -64, -60, -78); c.quadraticCurveTo(40, -96, 110, -60); c.quadraticCurveTo(240, -20, 262, 40); c.quadraticCurveTo(262, 74, 220, 78); c.lineTo(-230, 80); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = '#3a2010'; c.beginPath(); c.ellipse(-150, -74, 86, 16, -.05, 0, 7); c.fill();
  c.fillStyle = '#4e2e14'; c.beginPath(); c.moveTo(-250, 70); c.lineTo(250, 70); c.quadraticCurveTo(262, 80, 220, 86); c.lineTo(-232, 88); c.closePath(); c.fill();
  c.strokeStyle = '#e8d0a0'; c.lineWidth = 6; c.lineCap = 'round'; for (let i = 0; i < 5; i++) { const x0 = -70 + i * 34; c.beginPath(); c.moveTo(x0, -84 + i * 4); c.lineTo(x0 + 30, -54 + i * 6); c.moveTo(x0 + 30, -88 + i * 5); c.lineTo(x0, -52 + i * 5); c.stroke(); }
  c.strokeStyle = 'rgba(40,20,5,.35)'; c.lineWidth = 3; c.setLineDash([10, 8]); c.beginPath(); c.moveTo(-236, 50); c.quadraticCurveTo(0, 56, 238, 44); c.stroke(); c.setLineDash([]); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { cave(t); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), true, 100); jar(540, 1150, 1.6, pop(t, .35, .5)); tag(TX.age, 540, 1440, pop(t, T.sei - .3, .45), true, 50); }
function shWhere(t) { sea(false); if (!AM) return; const M = AM.cau; const cm = camEase([[0, 500, 380, 1.05], [T.arm - .4, 540, 430, 2.1]], t);
  drawMap(M, cm[2], cm[0], cm[1], [['TUR', K.land2, '#b49a6c', 1.5], ['IRN', K.land2, '#b49a6c', 1.5], ['GEO', K.land2, '#b49a6c', 1.5], ['AZE', K.land2, '#b49a6c', 1.5], ['RUS', K.land2, '#b49a6c', 1.5], ['ARM', seg(t, T.arm - .3, T.arm + .3) > 0 ? '#e0b880' : K.land, '#8a6a3a', 2.5]]);
  const [x, y] = mapAt(M, 'areni', cm[2], cm[0], cm[1]); pin(x, y, pop(t, T.are - .4, .45)); tag(TX.where, x, y + 64, pop(t, T.are - .3, .45), true, 40); vignette(); }
function shPress(t) { cave(t); const tr = seg(t, T.vas, S.vat); basin(540, 1150, 1.25, pop(t, S.press + .05, .45), t, tr);
  for (let i = 0; i < 2; i++) { const ph = (t * 1.4 + i * .5) % 1, a = seg(t, T.pie - .5, T.pie) * (ph < .5 ? 1 : 1 - (ph - .5) * 2); foot(440 + i * 200, 1080 - 50 * Math.sin(ph * Math.PI), 1.1, a, i === 0); }
  tag(TX.press, 540, 470, pop(t, T.vas - .3, .45), true, 46); darkPlate(); }
function shVat(t) { cave(t); basin(330, 980, .8, 1, t, 1); vat(700, 1150, 1.1, pop(t, S.vat + .05, .45), t, .2 + .45 * io(seg(t, S.vat, T.fer)), seg(t, T.fer - .6, T.fer + .3));
  juiceStream(610, 990, 650, 950, pop(t, S.vat + .2, .45), t); ruler(930, 950, 1360, pop(t, T.ses - .4, .45), '60 cm'); tag(TX.vat, 540, 470, pop(t, T.rec - .3, .45), true, 46); darkPlate(); }
function shFinds(t) { cave(t); const L = [[T.sem, () => seeds(0, 0, 1, 1)], [T.buc, () => skins(0, 0, 1, 1)], [T.tra, () => twig(0, 0, .8, 1)], [T.cop, () => cup(0, 10, .9, 1)], [T.vasi, () => jar(0, 0, .55, 1)]];
  L.forEach(([a, fn], i) => iconDisc2(220 + (i % 3) * 320, 760 + Math.floor(i / 3) * 360 + (i > 2 ? 0 : 0) + (i > 2 ? 0 : 0), 130, pop(t, Math.min(a, S.finds + .1 + i * .25) - .3, .45), fn)); tag(TX.finds, 540, 470, pop(t, T.sem - .3, .45), true, 42); darkPlate(); }
function shDate(t) { bgPaper(t, .1); timeline(io(seg(t, S.date + .05, T.y41)), t, pop(t, T.y41 - .3, .45)); tag(TX.date, 540, 700, pop(t, T.y41 - .2, .45), true, 50);
  const k = pop(t, S.date + .1, .45); if (k > 0) { c.save(); c.translate(540, 1240); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); disc(0, 0, 120); txt('C-14', 0, 10, 64, { w: 800, col: K.wine }); c.restore(); } }
function shChem(t) { bgPaper(t, .1); shard(330, 900, 1.3, pop(t, S.chem + .05, .45), seg(t, T.coc - .2, T.mal)); ring(760, 760, 1.1, pop(t, T.mal - .4, .45)); glass(760, 1150, .8, '#7a1a3a', '#3a0a1a', .6, t * Math.min(1, pop(t, T.ros - .5, .45))); tag(TX.chem, 760, 590, pop(t, T.mal - .2, .45), true, 44); }
function shRitual(t) { cave(t); stones(540, 1160, pop(t, S.ritual + .05, .45), t); [[380, 1100], [700, 1110], [540, 1240]].forEach(([x, y], i) => cup(x, y, .6, pop(t, T.rit - .4 + i * .15, .4)));
  tag(TX.ritual, 540, 470, pop(t, T.rit - .2, .45), true, 46); darkPlate(); }
function shShoe(t) { cave(t); shoe(540, 1100, 1.4, pop(t, S.shoe + .1, .45)); tag(TX.shoe, 540, 470, pop(t, T.cuo - .2, .45), true, 44); darkPlate(); }
function shPay(t) { cave(t); for (let i = 0; i < 18; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 700, .4 + .4 * Math.sin(t * 2 + i), 6, 16); basin(540, 1250, .9, 1, t, .6); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 1, 0], [S.where - .05, shWhere, 0, 0], [S.press - .05, shPress, 1, 0], [S.vat - .05, shVat, 1, 0], [S.finds - .05, shFinds, 1, 0], [S.date - .05, shDate, 0, 1],
  [S.chem - .05, shChem, 0, 1], [S.ritual - .05, shRitual, 1, 0], [S.shoe - .05, shShoe, 1, 0], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
