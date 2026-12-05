/* Reel "Vermentino: the white of the sea" (Dec 2026) — uses kit.js, uses art.js. Grown for centuries in northern Italy, southern France,
   Corsica and Sardinia, mostly near the coast; known as Pigato in Liguria, Favorita in Piedmont and Rolle in southern France (Jancis
   Robinson, "Italians grab Vermentino now"); Vermentino di Gallura, north-east Sardinia, DOC 1975 and DOCG 1996, the only DOCG wine of
   Sardinia (Italian Wine Central; ItaliaOggi 2023); vineyards on granite hills; floral, sapid (Sardegna Turismo, "Vermentino: fragranza
   di mare, sole e vento"); since the 2022 harvest French producers may no longer write "Vermentino" on labels (EU rule adopted in 2018,
   protecting the Italian designations) (wein.plus, 2022). Map from Natural Earth (public domain); everything else is drawn. */
'use strict';
kitScenes(['hook', 'where', 'names', 'gallura', 'granite', 'aroma', 'rule', 'food', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-sunglasses-lounging-in-wine-glass.webp'], ['map', 'tools/social/pilot/vermentinomap.js']]);
let VM = null; KIT.after = () => { VM = mapP(window.VERMENTINOMAP); };
const T = {
  mar: wordT(LI('hook'), 'mare', .7), ver: wordT(LI('hook'), 'vermentino', .95),
  sar: wordT(LI('where'), 'sardegna', .2), lig: wordT(LI('where'), 'liguria', .35), tos: wordT(LI('where'), 'toscana', .55), cor: wordT(LI('where'), 'corsica', .7), fra: wordT(LI('where'), 'francia', .97),
  pig: wordT(LI('names'), 'pigato', .4), fav: wordT(LI('names'), 'favorita', .7), rol: wordT(LI('names'), 'rolle', .97),
  ne: wordT(LI('gallura'), 'nordest', .2), gal: wordT(LI('gallura'), 'gallura', .5), doc: wordT(LI('gallura'), 'docg', .7), y96: wordT(LI('gallura'), '1996', .97),
  gra: wordT(LI('granite'), 'granito', .6), ven: wordT(LI('granite'), 'vento', .97),
  fio: wordT(LI('aroma'), 'fiori', .3), agr: wordT(LI('aroma'), 'agrumi', .5), sap: wordT(LI('aroma'), 'sapido', .97),
  y22: wordT(LI('rule'), '2022', .2), eti: wordT(LI('rule'), 'etichetta', .4), vr2: wordT(LI('rule'), 'vermentino', .65), ro2: wordT(LI('rule'), 'rolle', .97),
  pes: wordT(LI('food'), 'pesce', .3), fru: wordT(LI('food'), 'frutti', .55),
  p2: wordT(LI('pay'), 'che', .4),
};
const WH = ['#f2ecb0', '#dcd388'];
/* ---------- drawings ---------- */
function waves(y, t, k, col = '#5aa0c0', amp = 14) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); for (let j = 0; j < 3; j++) { c.fillStyle = j ? `rgba(90,160,192,${.5 - j * .12})` : col; c.beginPath(); c.moveTo(0, H);
  for (let x = 0; x <= W; x += 20) c.lineTo(x, y + j * 70 + Math.sin(x / 90 + t * (1.6 - j * .3) + j) * amp); c.lineTo(W, H); c.closePath(); c.fill(); } c.restore(); }
function coastMap(t, cm, hl) { if (!VM) return null; const M = VM.ty, [cx, cy, s] = cm;
  const lay = [['FRA', K.land2, '#b49a6c', 1.5], ['ITA', K.land, '#8a6a3a', 2.5], ['MCO', K.land2, null, 0]];
  [['ITA:Sardegna', 'sar'], ['ITA:Liguria', 'lig'], ['ITA:Toscana', 'tos'], ['FRA:Corse', 'cor'], ["FRA:Provence-Alpes-Côte-d'Azur", 'fra'], ['FRA:Occitanie', 'fra2'], ['ITA:Piemonte', 'pie'], ['ITA/Olbia-Tempio', 'gal']].forEach(([key, h]) => {
    const k = hl[h] || 0; lay.push([key, k > 0 ? `rgba(206,190,92,${.75 * Math.min(1, k)})` : null, 'rgba(138,106,58,.55)', 1.5]); });
  drawMap(M, s, cx, cy, lay); return M; }
function lemon(x, y, r) { c.save(); c.translate(x, y); c.fillStyle = '#f2d23a'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.fillStyle = '#fbf0a8'; c.beginPath(); c.arc(0, 0, r * .82, 0, 7); c.fill();
  c.strokeStyle = '#f2d23a'; c.lineWidth = r * .08; for (let i = 0; i < 8; i++) { c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(i * .785) * r * .8, Math.sin(i * .785) * r * .8); c.stroke(); } c.restore(); }
function blossom(x, y, r) { c.save(); c.translate(x, y); c.fillStyle = '#f6d8e2'; c.strokeStyle = '#c88aa0'; c.lineWidth = r * .05; for (let i = 0; i < 5; i++) { c.save(); c.rotate(i * 1.2566); c.beginPath(); c.ellipse(0, -r * .5, r * .3, r * .5, 0, 0, 7); c.fill(); c.stroke(); c.restore(); }
  c.fillStyle = '#f2c23a'; c.beginPath(); c.arc(0, 0, r * .22, 0, 7); c.fill(); c.restore(); }
function salt(x, y, r) { c.save(); c.translate(x, y); c.fillStyle = '#e8f0f6'; c.strokeStyle = '#7a8a96'; c.lineWidth = r * .06; [[-.32, .12, .42], [.3, .22, .36], [0, -.28, .4], [.38, -.25, .28], [-.34, -.36, .26]].forEach(([a, b, z]) => { c.save(); c.translate(a * r, b * r); c.rotate(a * 3); rr(-z * r / 2, -z * r / 2, z * r, z * r, z * r * .15); c.fill(); c.stroke(); c.restore(); }); c.restore(); }
function graniteHills(t, k) {   // granite boulders among vines on a windy hill, the sea behind
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#cfe6ef'); g.addColorStop(.55, '#eaf2ef'); g.addColorStop(1, '#efe4c8'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#5aa0c0'; c.fillRect(0, 900, W, 90); c.fillStyle = '#b8a878'; c.beginPath(); c.moveTo(0, 1000); c.quadraticCurveTo(360, 880, 700, 960); c.quadraticCurveTo(900, 1010, W, 930); c.lineTo(W, H); c.lineTo(0, H); c.closePath(); c.fill();
  c.strokeStyle = '#5f8a3a'; c.lineWidth = 12; c.lineCap = 'round'; for (let r = 0; r < 6; r++) { const y = 1080 + r * 85; c.beginPath(); for (let x = 60; x < 1020; x += 40) { c.moveTo(x, y + Math.sin(x * .01 + r) * 8); c.lineTo(x + 18, y - 22 + Math.sin(x * .01 + r) * 8); } c.stroke(); }
  [[230, 1010, 120], [820, 1030, 150], [520, 1240, 90], [920, 1400, 110]].forEach(([x, y, r], i) => { const kk = Math.min(1, k * 1.4 - i * .2); if (kk <= 0) return; c.save(); c.globalAlpha = kk; const gg = c.createLinearGradient(x - r, y - r, x + r, y + r); gg.addColorStop(0, '#d8d0c6'); gg.addColorStop(1, '#8a8278');
    c.fillStyle = gg; c.beginPath(); c.moveTo(x - r, y + r * .5); c.quadraticCurveTo(x - r * 1.1, y - r * .6, x - r * .2, y - r * .8); c.quadraticCurveTo(x + r * .9, y - r * .9, x + r, y + r * .5); c.closePath(); c.fill();
    c.fillStyle = 'rgba(60,50,40,.25)'; for (let j = 0; j < 12; j++) { c.beginPath(); c.arc(x - r * .7 + rnd(j + i * 9) * r * 1.4, y - r * .5 + rnd(j + i * 5) * r, 4, 0, 7); c.fill(); } c.restore(); }); }
function windLines(t, k) { if (k <= 0) return; c.save(); c.strokeStyle = `rgba(255,255,255,${.85 * Math.min(1, k)})`; c.lineWidth = 9; c.lineCap = 'round'; for (let i = 0; i < 5; i++) { const ph = (t * .5 + i / 5) % 1, x = -200 + ph * 1500, y = 560 + i * 90;
  c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + 80, y - 30, x + 160, y + 30, x + 260, y - 10); c.stroke(); } c.restore(); }
function wineBottle(x, y, s, k, word, cross, t) { if (k <= 0) return; bottleB(x, y, s * Math.min(k, 1.05), 1, { glass: '#a8b878', capsule: '#e8e0c8', label: '#fbf6ea', band: '#c8a060' });
  c.save(); c.translate(x, y + 40 * s); c.scale(s * Math.min(k, 1.05), s * Math.min(k, 1.05)); fitTxt(word, 0, 6, 36, 120, { serif: true, w: 800, col: K.ink }); c.restore(); if (cross > 0) crossX(x, y + 40 * s, 90 * s, cross); }
function fishPlate(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 20; c.fillStyle = '#f8f2e6'; c.beginPath(); c.ellipse(0, 0, 300, 110, 0, 0, 7); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = '#b8c4cc'; c.beginPath(); c.moveTo(-170, 0); c.quadraticCurveTo(-40, -80, 120, -10); c.lineTo(190, -60); c.lineTo(170, 10); c.lineTo(190, 70); c.lineTo(120, 20); c.quadraticCurveTo(-40, 80, -170, 0); c.fill();
  c.fillStyle = '#333'; c.beginPath(); c.arc(-120, -8, 8, 0, 7); c.fill(); c.strokeStyle = '#8a98a2'; c.lineWidth = 4; for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(-40 + i * 40, 0, 26, -1, 1); c.stroke(); }
  [[-230, 40], [230, 50]].forEach(([a, b]) => { c.fillStyle = '#e8b27a'; c.beginPath(); c.moveTo(a - 40, b); c.quadraticCurveTo(a, b - 60, a + 40, b); c.closePath(); c.fill(); c.strokeStyle = '#c88a4a'; c.lineWidth = 3; for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(a, b - 6); c.lineTo(a + i * 15, b - 40); c.stroke(); } });
  lemon(60, 70, 34); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#f6ecd4'); g.addColorStop(1, '#e8f0ec'); c.fillStyle = g; c.fillRect(0, 0, W, H); sun(860, 640, 70, t);
  waves(1330, t, pop(t, .2, .6)); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 100); glass(540, 1080, 1.05, WH[0], WH[1], .6, t * Math.min(1, pop(t, T.mar - .6, .45) + .01)); }
function shWhere(t) { sea(false); if (!VM) return; const cm = [463, 612, 1.6];
  const M = coastMap(t, cm, { sar: seg(t, T.sar - .3, T.sar + .3), lig: seg(t, T.lig - .3, T.lig + .3), tos: seg(t, T.tos - .3, T.tos + .3), cor: seg(t, T.cor - .3, T.cor + .3), fra: seg(t, T.fra - .3, T.fra + .3) });
  const NW = TX.where.split(' · '); [['gallura', NW[0], T.sar, 0, 70], ['liguria', NW[1], T.lig, 0, 66], ['toscana', NW[2], T.tos, 30, 66], ['corsica', NW[3], T.cor, 0, 66], ['provenza', NW[4], T.fra, 0, 66]].forEach(([p, n, a, dx, dy]) => {
    const [x, y] = mapAt(M, p, cm[2], cm[0], cm[1]); const k = pop(t, a - .3, .45); pin(x, y, k); tag(n, x + dx, y + dy, k, false, 34); }); vignette(); }
function shNames(t) { sea(false); if (!VM) return; const cm = camEase([[0, 463, 612, 1.6], [S.names + .2, 380, 470, 2.0]], t);
  const M = coastMap(t, cm, { lig: seg(t, T.pig - .4, T.pig), pie: seg(t, T.fav - .4, T.fav), fra: seg(t, T.rol - .4, T.rol), fra2: seg(t, T.rol - .4, T.rol) });
  const NN = TX.names.split(' · '); [['liguria', NN[0], T.pig, 30, 64], ['piemonte', NN[1], T.fav, -20, -72], ['provenza', NN[2], T.rol, 0, 66]].forEach(([p, n, a, dx, dy]) => { const [x, y] = mapAt(M, p, cm[2], cm[0], cm[1]); const k = pop(t, a - .3, .45); pin(x, y, k); tag(n, x + dx, Math.max(330, y + dy), k, true, 40); });
  vignette(); }
function shGallura(t) { sea(false); if (!VM) return; const cm = camEase([[0, 463, 612, 1.6], [T.ne - .3, 525, 790, 3.2]], t);
  const M = coastMap(t, cm, { sar: 1, gal: seg(t, T.gal - .4, T.gal + .2) }); const [x, y] = mapAt(M, 'gallura', cm[2], cm[0], cm[1]); pin(x, y, pop(t, T.gal - .3, .45)); tag('Gallura', x, y + 66, pop(t, T.gal - .2, .45), false, 40);
  medal(830, 1270, .9, pop(t, T.doc - .3, .45), 'DOCG'); tag(TX.gallura, 540, 470, pop(t, T.gal - .1, .45), true, 40); tag(TX.only, 540, 560, pop(t, T.doc - .1, .45), false, 36); vignette(); }
function plateBand() { c.save(); c.globalAlpha = .88; c.fillStyle = '#faf4e4'; rr(70, 1525, 940, 150, 75); c.fill(); c.restore(); }
function shGranite(t) { graniteHills(t, seg(t, S.granite, T.gra + .2) + .2); windLines(t, seg(t, T.ven - .6, T.ven)); tag(TX.granite, 540, 470, pop(t, T.gra - .3, .45), true, 46); plateBand(); }
function shAroma(t) { bgPaper(t, .1); glass(300, 1250, 1.05, WH[0], WH[1], .6, t);
  [[blossom, 780, 640, T.fio], [lemon, 780, 930, T.agr], [salt, 780, 1220, T.sap]].forEach(([fn, x, y, a]) => aromaDisc(fn, x, y, pop(t, a - .4, .45), null, { r: 110 })); tag(TX.aroma, 540, 470, pop(t, T.fio - .2, .45), true, 42); }
function shRule(t) { bgPaper(t, .1); calendarPage(260, 700, .45, pop(t, S.rule + .1, .45), '2022', ''); flagVert(820, 700, 200, pop(t, S.rule + .2, .45), ['#0055a4', '#f4f5f0', '#ef4135']);
  const sw = seg(t, T.ro2 - .5, T.ro2); wineBottle(540, 1180, 1.25, pop(t, T.eti - .4, .45), sw < .5 ? 'Vermentino' : 'Rolle', sw < .5 ? pop(t, T.vr2 - .1, .4) : 0, t); tag(TX.rule, 540, 470, pop(t, T.y22 - .2, .45), true, 42); }
function shFood(t) { bgPaper(t, .1); fishPlate(500, 1230, 1.1, pop(t, S.food + .05, .45)); glass(830, 960, .75, WH[0], WH[1], .6, t); tag(TX.food, 540, 470, pop(t, T.pes - .2, .45), true, 44); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#101a2a'); g.addColorStop(1, '#1d3a4a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 700, .4 + .4 * Math.sin(t * 2 + i), 6, 16); waves(1430, t, 1, '#2a5a74', 10); glass(540, 1180, .9, WH[0], WH[1], .6, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.where - .05, shWhere, 0, 0], [S.names - .05, shNames, 0, 0], [S.gallura - .05, shGallura, 0, 0], [S.granite - .05, shGranite, 0, 0], [S.aroma - .05, shAroma, 0, 1],
  [S.rule - .05, shRule, 0, 1], [S.food - .05, shFood, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
