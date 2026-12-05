/* Reel "Falanghina: one name, two grapes" (Dec 2026) — uses kit.js, uses art.js. A white grape of Campania of very old origin; the name may come
   from the Latin falanga, the stake that held the vine up (a widespread idea, not proven, as the Sannio rules themselves say); there are
   two distinct Falanghine: Flegrea, near Naples, and Beneventana, in the Sannio; the Sannio (province of Benevento) is the largest area,
   DOC Falanghina del Sannio since 2011; in the Campi Flegrei it grows on volcanic, sandy soils, where ungrafted vines survive because
   phylloxera cannot live in sand; still, sparkling and passito; some think it was behind Falernian, the most famous wine of ancient Rome,
   but it is not proven (Wikipedia, "Falanghina"; the DOC rules; winewithseth.com). Map from Natural Earth (public domain); everything else
   is drawn. */
'use strict';
kitScenes(['hook', 'name', 'two', 'sannio', 'flegrei', 'franco', 'styles', 'falerno', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-leaping-by-grapevine.webp'], ['map', 'tools/social/pilot/falanghinamap.js']]);
let FM = null; KIT.after = () => { FM = mapP(window.FALANGHINAMAP); };
const T = {
  bia: wordT(LI('hook'), 'bianca', .45), ant: wordT(LI('hook'), 'antichissime', .95),
  lat: wordT(LI('name'), 'latino', .2), fal: wordT(LI('name'), 'falanga', .3), pal: wordT(LI('name'), 'palo', .42), ipo: wordT(LI('name'), 'unipotesi', .7), prv: wordT(LI('name'), 'provata', .97),
  due: wordT(LI('two'), 'due', .3), fle: wordT(LI('two'), 'flegrea', .45), ben: wordT(LI('two'), 'beneventana', .8),
  gra: wordT(LI('sannio'), 'grande', .25), bnv: wordT(LI('sannio'), 'benevento', .65), y11: wordT(LI('sannio'), '2011', .97),
  cam: wordT(LI('flegrei'), 'campi', .15), vul: wordT(LI('flegrei'), 'vulcanici', .7), sab: wordT(LI('flegrei'), 'sabbiosi', .95),
  pie: wordT(LI('franco'), 'piede', .35), inn: wordT(LI('franco'), 'innesto', .55), fil: wordT(LI('franco'), 'fillossera', .75), sb2: wordT(LI('franco'), 'sabbia', .97),
  fer: wordT(LI('styles'), 'ferma', .3), spu: wordT(LI('styles'), 'spumante', .55), pas: wordT(LI('styles'), 'passita', .95),
  frn: wordT(LI('falerno'), 'falerno', .4), rom: wordT(LI('falerno'), 'roma', .7), dim: wordT(LI('falerno'), 'dimostrato', .97),
  p2: wordT(LI('pay'), 'due', .6),
};
const PALE = ['#f0e8a8', '#c8b85a'], FLE = ['#e2dc8a', '#a49a3a'], BEN = ['#d8c870', '#9a8628'], SWEET = ['#e8a838', '#9a5a10'];
/* ---------- drawings ---------- */
function fbunch(x, y, s, k, t, n = 3, cols = FLE) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(0, 0, 1, cols, Math.sin(t * .8 + x) * .03, n); c.restore(); }
function amphora(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(60,35,10,.3)'; c.shadowBlur = 22; c.shadowOffsetY = 10;
  const g = c.createLinearGradient(-120, 0, 120, 0); g.addColorStop(0, '#a8582e'); g.addColorStop(.45, '#d88a52'); g.addColorStop(1, '#94481f'); c.fillStyle = g;   // a tall, slender transport amphora with two handles and a pointed foot
  c.beginPath(); c.moveTo(-34, -300); c.lineTo(34, -300); c.lineTo(40, -230); c.bezierCurveTo(130, -180, 130, 120, 30, 250); c.lineTo(12, 320); c.lineTo(-12, 320); c.lineTo(-30, 250); c.bezierCurveTo(-130, 120, -130, -180, -40, -230); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = '#94481f'; c.lineWidth = 14; c.lineCap = 'round'; [-1, 1].forEach((sg) => { c.beginPath(); c.moveTo(sg * 38, -270); c.quadraticCurveTo(sg * 100, -280, sg * 92, -180); c.stroke(); });
  c.fillStyle = 'rgba(255,255,255,.18)'; c.beginPath(); c.ellipse(-50, -40, 16, 110, .05, 0, 7); c.fill(); c.restore(); }
function stakeVine(x, y, s, k, t, kt) {   // a vine trained up a wooden stake, tied with willow (kt shows the ties)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#9a7040'; rr(-14, -560, 28, 600, 8); c.fill(); c.fillStyle = 'rgba(255,240,210,.25)'; c.fillRect(-8, -550, 6, 580);
  c.strokeStyle = '#6a4a2a'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(24, 40); c.bezierCurveTo(60, -100, -40, -220, 20, -380); c.quadraticCurveTo(50, -460, 0, -520); c.stroke();
  if (kt > 0) { c.strokeStyle = `rgba(200,160,60,${kt})`; c.lineWidth = 7; [-120, -300, -460].forEach((yy) => { c.beginPath(); c.ellipse(4, yy, 30, 10, 0, 0, 7); c.stroke(); }); }
  vineLeaf(-70, -420, .4, 0, -.5); vineLeaf(80, -300, .42, 0, .5); vineLeaf(-60, -200, .36, 0, -.3); vineLeaf(10, -560, .38, 0, 0); grapes(60, -230, .3, FLE, Math.sin(t) * .03, 3); c.restore(); }
function card(x, y, lab, k, t, cols) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 18; c.fillStyle = K.foam; rr(-190, -160, 380, 320, 26); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = K.gold; c.lineWidth = 4; c.stroke(); grapes(0, -44, .44, cols, Math.sin(t * .8 + x) * .03, 4); fitTxt(lab, 0, 112, 44, 340, { serif: true, w: 800, col: K.wine }); c.restore(); }
function sandSection(x, y, w, h, k, t) {   // sandy volcanic soil in section, grey-black grains
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#9a8e7e'); g.addColorStop(1, '#6a6056'); c.fillStyle = g; c.fillRect(x - w / 2, y, w, h);
  for (let i = 0; i < 260; i++) { c.fillStyle = i % 3 ? 'rgba(40,36,34,.55)' : 'rgba(230,220,200,.5)'; c.beginPath(); c.arc(x - w / 2 + rnd(i) * w, y + rnd(i + 11) * h, 2 + rnd(i + 3) * 4, 0, 7); c.fill(); } c.restore(); }
function vineRoots(x, y, s, k, t) {   // a vine on its own roots (no graft), the roots in the sand; (x, y) is ground level
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = '#6a4a2a'; c.lineCap = 'round'; c.lineWidth = 14; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(12, -90, 0, -190); c.stroke();
  c.lineWidth = 8; c.beginPath(); c.moveTo(0, -180); c.quadraticCurveTo(-60, -200, -110, -190); c.moveTo(0, -180); c.quadraticCurveTo(60, -200, 110, -190); c.stroke(); vineLeaf(-96, -230, .45, 0, -.4); vineLeaf(96, -230, .45, 0, .4); vineLeaf(0, -260, .5, 0, 0); grapes(-46, -150, .26, FLE, 0, 3);
  c.strokeStyle = '#7a5530'; for (let i = 0; i < 7; i++) { const an = -.9 + i * .3; c.lineWidth = 7 - Math.abs(i - 3); c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(Math.sin(an) * 60, 80, Math.sin(an) * 140, 160, Math.sin(an) * 190 + rnd(i) * 30, 260 + rnd(i + 2) * 60); c.stroke(); } c.restore(); }
function dessertGlass(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.save(); c.beginPath(); c.moveTo(-70, -150); c.bezierCurveTo(-80, -40, -50, 20, 0, 26); c.bezierCurveTo(50, 20, 80, -40, 70, -150); c.closePath(); c.clip();
  const g = c.createLinearGradient(0, -90, 0, 26); g.addColorStop(0, SWEET[0]); g.addColorStop(1, SWEET[1]); c.fillStyle = g; c.fillRect(-90, -80 + Math.sin(t * 2) * 2, 180, 120); c.restore(); c.strokeStyle = 'rgba(120,110,90,.6)'; c.lineWidth = 4;
  c.beginPath(); c.moveTo(-70, -150); c.bezierCurveTo(-80, -40, -50, 20, 0, 26); c.bezierCurveTo(50, 20, 80, -40, 70, -150); c.stroke(); c.fillStyle = 'rgba(230,225,210,.9)'; rr(-5, 24, 10, 100, 4); c.fill(); c.beginPath(); c.ellipse(0, 128, 56, 12, 0, 0, 7); c.fill(); c.restore(); }
function cmMap(t, cam, kB) { sea(false); if (!FM) return null; const M = FM.cm, [cx, cy, s] = cam;
  drawMap(M, s, cx, cy, [['ITA', K.land2, '#8a6a3a', 2], ['ITA:Campania', K.land, '#8a6a3a', 2.5], ...['Napoli', 'Caserta', 'Avellino', 'Salerno'].map((p) => ['ITA/' + p, null, 'rgba(138,106,58,.45)', 1.5]),
    ['ITA/Benevento', `rgba(140,42,79,${.06 + .32 * kB})`, kB > 0 ? K.wine : 'rgba(138,106,58,.45)', 2]]); return { M, cx, cy, s }; }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); glass(280, 1240, .95 * Math.min(1.05, pop(t, .35, .5)), PALE[0], PALE[1], .5, t);
  fbunch(560, 1180, .5, pop(t, T.bia - .4, .45), t, 3); amphora(820, 1170, .85, pop(t, T.ant - .5, .5)); }
function shName(t) { bgPaper(t, .12); stakeVine(470, 1420, 1.25, pop(t, S.name + .05, .45), t, seg(t, T.pal - .3, T.pal + .3)); tag(TX.name, 540, 470, pop(t, T.fal - .3, .45), true, 40); qmark(820, 900, 70, pop(t, T.ipo - .25, .4)); }
function shTwo(t) { bgPaper(t, .1); const L = TX.two.split(' · '); card(300, 900, L[0], pop(t, S.two + .1, .45) * (1 + .06 * Math.sin(Math.PI * seg(t, T.fle - .3, T.fle + .3))), t, FLE); card(780, 900, L[1], pop(t, S.two + .2, .45) * (1 + .06 * Math.sin(Math.PI * seg(t, T.ben - .3, T.ben + .3))), t, BEN);
  tag('Napoli', 300, 1130, pop(t, T.fle + .2, .45), false, 34); tag('Sannio', 780, 1130, pop(t, T.ben + .2, .45), true, 34);
  const kd = pop(t, S.two + .05, .45); if (kd > 0) { c.save(); c.translate(540, 560); c.scale(Math.min(kd, 1.05), Math.min(kd, 1.05)); disc(0, 0, 70, { bg: K.wine }); txt('2', 0, 24, 80, { serif: true, w: 800, col: K.foam }); c.restore(); } }
function shSannio(t) { const m = cmMap(t, camEase([[0, 520, 820, 1.2], [S.sannio + .2, 600, 760, 1.5]], t), seg(t, T.bnv - .4, T.bnv)); if (!m) return; const { M, cx, cy, s } = m;
  const [nx, ny] = mapAt(M, 'napoli', s, cx, cy); disc(nx, ny, 10); tag('Napoli', nx, ny + 46, 1, false, 30);
  const [x, y] = mapAt(M, 'benevento', s, cx, cy), k = pop(t, T.bnv - .35, .45); if (k > 0) { pin(x, y, k); tag('Benevento', x, y - 92, k, true, 34); }
  calendarPage(880, 560, .38, pop(t, T.y11 - .45, .45), '2011', 'DOC'); tag(TX.sannio, 540, 1470, pop(t, T.gra - .3, .45), true, 38); vignette(); }
function shFlegrei(t) { const m = cmMap(t, camEase([[0, 600, 760, 1.5], [S.flegrei + .1, 300, 980, 2.6]], t), 0); if (!m) return; const { M, cx, cy, s } = m;
  const [nx, ny] = mapAt(M, 'napoli', s, cx, cy); disc(nx, ny, 10); tag('Napoli', nx + 20, ny + 46, 1, false, 30);
  const [x, y] = mapAt(M, 'pozzuoli', s, cx, cy), k = pop(t, T.cam - .3, .45); if (k > 0) { pin(x, y, k); tag('Campi Flegrei', x - 20, y - 92, k, true, 34); }
  const ks = pop(t, T.vul - .4, .45); if (ks > 0) { c.save(); c.translate(820, 560); const z = Math.min(ks, 1.05); c.scale(z, z); c.beginPath(); c.arc(0, 0, 150, 0, 7); c.save(); c.clip(); sandSection(0, -150, 300, 300, 1, t); c.restore();
    c.strokeStyle = K.gold; c.lineWidth = 8; c.stroke(); c.restore(); } tag(TX.flegrei, 540, 1470, pop(t, T.vul - .3, .45), true, 34); vignette(); }
function shFranco(t) { bgPaper(t, .1); sandSection(540, 1010, 1080, 520, 1, t); vineRoots(470, 1010, 1.15, pop(t, S.franco + .05, .45), t);
  const kl = pop(t, T.fil - .4, .45); if (kl > 0) { louse(820, 1220, 1.0, t, kl); crossX(820, 1220, 110, pop(t, T.sb2 - .3, .4)); } tag(TX.franco, 540, 470, pop(t, T.pie - .3, .45), true, 40); }
function shStyles(t) { bgPaper(t, .12); const L = TX.styles.split(' · '); glass(230, 1170, .78 * Math.min(1.05, pop(t, T.fer - .4, .45)), PALE[0], PALE[1], .5, t); flute(540, 1110, .85, pop(t, T.spu - .4, .45), t, PALE[0]);
  dessertGlass(850, 1150, 1.1, pop(t, T.pas - .45, .45), t); [[230, T.fer], [540, T.spu], [850, T.pas]].forEach(([x, a], i) => tag(L[i], x, 1420, pop(t, a - .3, .45), i === 2, 36)); fbunch(540, 640, .55, pop(t, S.styles + .05, .45), t, 3); }
function shFalerno(t) { bgPaper(t, .12); amphora(360, 1100, 1.05, pop(t, S.falerno + .05, .45)); qmark(790, 900, 80, pop(t, T.dim - .4, .4)); tag(TX.falerno, 540, 470, pop(t, T.frn - .3, .45), true, 40);
  const kr = pop(t, T.rom - .35, .45); if (kr > 0) tag('Roma', 790, 1180, kr, false, 36); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); fbunch(360, 1200, .6, 1, t, 3, FLE); fbunch(720, 1200, .6, 1, t + 1, 3, BEN);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.name - .05, shName, 0, 1], [S.two - .05, shTwo, 0, 1], [S.sannio - .05, shSannio, 0, 0], [S.flegrei - .05, shFlegrei, 0, 0], [S.franco - .05, shFranco, 0, 1],
  [S.styles - .05, shStyles, 0, 1], [S.falerno - .05, shFalerno, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
