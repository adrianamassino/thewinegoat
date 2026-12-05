/* Reel "How many grapes in a bottle?" (Dec 2026) — uses kit.js, uses art.js. Cornell University (CALS, "Grapes 101"): one ton (2,000 lb,
   about 900 kg) of grapes gives about 150 gallons, 63 cases or 756 bottles, i.e. about 1.2 kg of grapes per bottle, roughly 600–800 grapes
   per bottle (so more than a hundred in a glass of 150 ml); skins, seeds and stems are left (the pomace); the free-run juice (mosto fiore)
   comes out almost without pressing; wines from dried grapes need much more fruit (the grapes lose water and weight); Italian production
   rules set a maximum yield per hectare; lower yields usually mean more concentrated grapes (WSET Level 3). Everything is drawn. */
'use strict';
kitScenes(['hook', 'calc', 'berries', 'glass', 'rest', 'free', 'dried', 'rules', 'less', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-cutting-grapes-with-secateurs.webp']]);
const T = {
  h2: LNt('hook', 1), kg: wordT(LI('hook', 1), 'chilo', .4),
  cor: wordT(LI('calc'), 'cornell', .2), nov: wordT(LI('calc'), 'novecento', .45), set: wordT(LI('calc'), 'settecentocinquanta', .8),
  sei: wordT(LI('berries'), 'seicento', .6), ott: wordT(LI('berries'), 'ottocento', .85),
  bic: wordT(LI('glass'), 'bicchiere', .4), cen: wordT(LI('glass'), 'cento', .9),
  buc: wordT(LI('rest'), 'bucce,', .5), sem: wordT(LI('rest'), 'semi', .62), ras: wordT(LI('rest'), 'raspi,', .75), vin: wordT(LI('rest'), 'vinacce', .95),
  suc: wordT(LI('free'), 'succo,', .2), mos: wordT(LI('free'), 'mosto', .8),
  app: wordT(LI('dried'), 'appassite', .3), acq: wordT(LI('dried'), 'acqua,', .75), pes: wordT(LI('dried'), 'peso', .95),
  dis: wordT(LI('rules'), 'disciplinari', .3), ett: wordT(LI('rules'), 'ettaro', .95),
  pia: wordT(LI('less'), 'pianta,', .3), con: wordT(LI('less'), 'concentrata', .95),
  p2: wordT(LI('pay'), 'chilo', .7),
};
const RD = ['#9a2a3a', '#4a0814'];
/* ---------- drawings ---------- */
function scaleB(x, y, s, k, tilt, t, left, right) {   // a pair of scales; left/right draw what sits on each pan
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#8a6a3a'; rr(-120, 300, 240, 34, 12); c.fill(); c.fillRect(-12, -40, 24, 344);
  c.save(); c.translate(0, -40); c.rotate(tilt); c.fillStyle = '#6a4a2a'; rr(-330, -12, 660, 24, 12); c.fill(); [-1, 1].forEach((d) => { c.save(); c.translate(d * 310, 0); c.rotate(-tilt);
    c.strokeStyle = '#6a4a2a'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 0); c.lineTo(-110, 190); c.moveTo(0, 0); c.lineTo(110, 190); c.stroke(); c.fillStyle = '#b8862b'; c.beginPath(); c.ellipse(0, 196, 140, 26, 0, 0, 7); c.fill();
    (d < 0 ? left : right)(0, 180); c.restore(); }); c.restore(); c.fillStyle = '#b8862b'; c.beginPath(); c.arc(0, -40, 26, 0, 7); c.fill(); c.restore(); }
function miniBottle(x, y, s, col = '#2a3a2a') { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; rr(-10, -60, 20, 26, 4); c.fill(); rr(-24, -40, 48, 100, 10); c.fill(); c.fillStyle = '#f4ead0'; rr(-18, -6, 36, 30, 4); c.fill(); c.restore(); }
function crates(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); for (let j = 0; j < 3; j++) for (let i = 0; i < 3 - j; i++) { const cx = -150 + i * 150 + j * 75, cy = -j * 110;
  c.fillStyle = '#a8784a'; rr(cx - 70, cy - 50, 140, 100, 8); c.fill(); c.fillStyle = '#8a5a34'; c.fillRect(cx - 70, cy - 10, 140, 10); c.save(); c.translate(cx, cy - 56); c.scale(.32, .32); grapes(0, 0, 1, GR.black, 0, 1); c.restore(); } c.restore(); }
function berryDots(x, y, w, h, n, k, col) {   // a bottle silhouette filled with berries
  c.save(); c.translate(x, y); c.beginPath(); c.moveTo(-34, -h / 2); c.lineTo(34, -h / 2); c.lineTo(34, -h / 2 + 120); c.quadraticCurveTo(w / 2, -h / 2 + 170, w / 2, -h / 2 + 260); c.lineTo(w / 2, h / 2); c.lineTo(-w / 2, h / 2); c.lineTo(-w / 2, -h / 2 + 260); c.quadraticCurveTo(-w / 2, -h / 2 + 170, -34, -h / 2 + 120); c.closePath();
  c.strokeStyle = 'rgba(80,60,40,.5)'; c.lineWidth = 6; c.stroke(); c.clip(); const m = Math.round(n * Math.min(1, k)); for (let i = 0; i < m; i++) { const col2 = i % 3 ? col[0] : col[1], bx = -w / 2 + 22 + (i % 10) * ((w - 44) / 9) + (Math.floor(i / 10) % 2) * 10, by = h / 2 - 24 - Math.floor(i / 10) * 34;
    const g = c.createRadialGradient(bx - 6, by - 6, 2, bx, by, 18); g.addColorStop(0, col2); g.addColorStop(1, col[1]); c.fillStyle = g; c.beginPath(); c.arc(bx, by, 16, 0, 7); c.fill(); } c.restore(); }
function pomace(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#5a2a3a'; c.beginPath(); c.moveTo(-260, 80); c.quadraticCurveTo(-200, -120, 0, -150); c.quadraticCurveTo(200, -120, 260, 80); c.closePath(); c.fill();
  for (let i = 0; i < 40; i++) { c.fillStyle = i % 2 ? '#7a3a4a' : '#3a1a2a'; c.beginPath(); c.ellipse(-220 + rnd(i) * 440, 60 - rnd(i + 4) * 170 * (1 - Math.abs(rnd(i) - .5)), 22, 12, rnd(i + 2) * 3, 0, 7); c.fill(); } c.restore(); }
function seedsIcon(x, y, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); c.fillStyle = '#8a5a2a'; [[-26, 0, .3], [0, -10, -.2], [26, 4, .5]].forEach(([a, b, r]) => { c.save(); c.translate(a, b); c.rotate(r); c.beginPath(); c.ellipse(0, 0, 12, 20, 0, 0, 7); c.fill(); c.restore(); }); c.restore(); }
function stemIcon(x, y, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); c.strokeStyle = '#7a8a3a'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -50); c.lineTo(0, 50);
  [[-1, -20], [1, 0], [-1, 20], [1, 36]].forEach(([d, yy]) => { c.moveTo(0, yy); c.lineTo(d * 34, yy + 18); }); c.stroke(); c.restore(); }
function skinIcon(x, y, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); c.fillStyle = '#5a2a4a'; c.beginPath(); c.moveTo(-40, 10); c.quadraticCurveTo(0, -50, 40, 10); c.quadraticCurveTo(0, -10, -40, 10); c.fill(); c.restore(); }
function pressB(x, y, s, k, t, flow) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#6a4a2a'; c.fillRect(-190, 150, 380, 40); c.fillStyle = '#8a6234'; for (let i = 0; i < 10; i++) c.fillRect(-160 + i * 33, -60, 22, 210);
  c.strokeStyle = '#3a2a1a'; c.lineWidth = 10; [-20, 90].forEach((yy) => { c.beginPath(); c.moveTo(-170, yy); c.lineTo(170, yy); c.stroke(); }); c.fillStyle = '#4a4a4a'; c.fillRect(-12, -300, 24, 240); c.fillRect(-130, -80, 260, 26);
  if (flow > 0) { c.fillStyle = '#e8e0a0'; c.fillRect(170, 168, 70, 12); c.fillRect(230, 168, 12, 60 * flow + Math.sin(t * 9) * 6); } c.restore(); }
function raisin(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); for (let i = 0; i < 18; i++) { const bx = (rnd(i) - .5) * 120 * (1 - i / 22), by = -60 + i * 9;
  c.fillStyle = i % 2 ? '#5a3a2a' : '#4a2a1e'; c.beginPath(); c.ellipse(bx, by, 22, 18, rnd(i) * 3, 0, 7); c.fill(); c.strokeStyle = 'rgba(30,15,10,.6)'; c.lineWidth = 3; c.beginPath(); c.moveTo(bx - 10, by); c.quadraticCurveTo(bx, by - 8, bx + 10, by + 2); c.stroke(); }
  c.strokeStyle = '#7a8a3a'; c.lineWidth = 7; c.beginPath(); c.moveTo(0, -80); c.lineTo(0, -120); c.stroke(); c.restore(); }
function docPage(x, y, s, k, title) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 22; c.shadowOffsetY = 8; c.fillStyle = '#fbf6ea'; rr(-200, -260, 400, 520, 18); c.fill(); c.shadowColor = 'transparent';
  fitTxt(title, 0, -190, 40, 340, { serif: true, w: 800, col: K.wine }); c.fillStyle = '#d8ccb0'; for (let i = 0; i < 8; i++) { rr(-150, -120 + i * 46, 300 - (i % 3) * 50, 14, 7); c.fill(); } c.restore(); }
function vineB(x, y, s, k, n, t, big) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = '#5a3d22'; c.lineWidth = 18; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 200); c.quadraticCurveTo(-14, 40, 0, -100); c.moveTo(0, -60); c.lineTo(-180, -120); c.moveTo(0, -60); c.lineTo(180, -120); c.stroke();
  [[-150, -150], [150, -150], [-60, -190], [70, -190], [0, -160]].forEach(([a, b], i) => vineLeaf(a, b, .5, 0, i - 2));
  const P = [[-120, -40], [120, -40], [-40, -10], [40, -10], [-170, -10], [170, -10]]; for (let i = 0; i < n; i++) { const [a, b] = P[i]; c.save(); c.translate(a, b); const sc = big ? .62 : .42; c.scale(sc, sc); grapes(0, 0, 1, big ? GR.black : GR.red, Math.sin(t + i) * .05, 3); c.restore(); } c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .1); title2(TX.a1, TX.a2, 380, pop(t, .15, .5), false, 104); const tl = .06 * Math.sin(Math.min(1, seg(t, .6, 2)) * Math.PI * 3) * (1 - seg(t, .6, 2));
  scaleB(540, 1000, 1, pop(t, .3, .5), tl, t, (a, b) => bottleB(a, b - 190, .5, 1, {}), (a, b) => { c.save(); c.translate(a, b - 110); c.scale(.62, .62); grapes(0, 0, 1, GR.black, 0, 3); c.restore(); });
  tag(TX.kg, 540, 1420, pop(t, T.kg - .3, .45), true, 64); }
function shCalc(t) { bgPaper(t, .1); tag(TX.cornell, 540, 400, pop(t, T.cor - .3, .45), false, 40); crates(250, 950, .95, pop(t, S.calc + .15, .45)); tag(TX.kg900, 250, 1180, pop(t, T.nov - .2, .45), true, 42);
  arrowLine(440, 900, 560, 900, seg(t, T.nov, T.set - .3), K.gold, 9); const bk = seg(t, T.set - .6, T.set + .6); for (let i = 0; i < Math.round(48 * bk); i++) miniBottle(640 + (i % 6) * 56, 740 + Math.floor(i / 6) * 70, .62);
  tag(TX.b750, 780, 1380, pop(t, T.set - .2, .45), true, 42); }
function shBerries(t) { bgPaper(t, .1); berryDots(540, 950, 300, 900, 200, seg(t, S.berries, T.ott), [GR.black[0], GR.black[1]]); tag(TX.berries, 540, 300 + 60, pop(t, T.sei - .3, .45), true, 50); }
function shGlass(t) { bgPaper(t, .1); glass(540, 1080, 1.2, RD[0], RD[1], .75, t); for (let i = 0; i < 12; i++) { const ph = (t * .6 + i / 12) % 1, x = 540 + (rnd(i) - .5) * 200, y = lerp(360, 900, ph);
  if (t > T.bic - .4) { c.save(); c.globalAlpha = (1 - ph) * seg(t, T.bic - .4, T.bic); const g = c.createRadialGradient(x - 6, y - 6, 2, x, y, 20); g.addColorStop(0, GR.black[0]); g.addColorStop(1, GR.black[1]); c.fillStyle = g; c.beginPath(); c.arc(x, y, 18, 0, 7); c.fill(); c.restore(); } }
  tag(TX.glass100, 540, 1400, pop(t, T.cen - .4, .45), true, 50); }
function shRest(t) { bgPaper(t, .1); pomace(540, 900, 1.3, pop(t, S.rest + .05, .5), t); skinIcon(250, 1220, pop(t, T.buc - .3, .4)); seedsIcon(540, 1220, pop(t, T.sem - .3, .4)); stemIcon(830, 1220, pop(t, T.ras - .3, .4));
  tag(TX.skins, 250, 1320, pop(t, T.buc - .2, .45), false, 36); tag(TX.seeds, 540, 1320, pop(t, T.sem - .2, .45), false, 36); tag(TX.stems, 830, 1320, pop(t, T.ras - .2, .45), false, 36); tag(TX.pomace, 540, 420, pop(t, T.vin - .4, .45), true, 54); }
function shFree(t) { bgPaper(t, .1); pressB(460, 900, 1, pop(t, S.free + .05, .5), t, seg(t, T.suc - .2, T.suc + .5)); glass(860, 1060, .6 * Math.min(1, pop(t, T.mos - .6, .45)), '#f4ecb8', '#e4d488', .7, t); tag(TX.free, 540, 420, pop(t, T.mos - .3, .45), true, 54); }
function shDried(t) { bgPaper(t, .1); const gk = pop(t, S.dried + .05, .45); if (gk > 0) { c.save(); c.translate(300, 860); c.scale(.85 * Math.min(gk, 1.05), .85 * Math.min(gk, 1.05)); grapes(0, 0, 1, GR.black, 0, 3); c.restore(); }
  arrowLine(450, 860, 620, 860, seg(t, T.app - .2, T.app + .5), K.gold, 9); raisin(780, 880, 1.3, pop(t, T.app + .2, .45)); for (let i = 0; i < 5; i++) { const ph = (t * .5 + i / 5) % 1; if (t > T.acq - .6) { c.save(); c.globalAlpha = (1 - ph) * seg(t, T.acq - .6, T.acq); c.fillStyle = '#6aa6d6'; c.beginPath(); c.ellipse(720 + i * 30, 720 - ph * 220, 10, 14, 0, 0, 7); c.fill(); c.restore(); } }
  tag(TX.dried, 540, 420, pop(t, T.app - .3, .45), true, 48); tag(TX.water, 780, 1200, pop(t, T.pes - .5, .45), false, 40); }
function shRules(t) { bgPaper(t, .1); docPage(540, 860, 1.1, pop(t, T.dis - .4, .5), TX.doc); tag(TX.yield, 540, 1260, pop(t, T.ett - .5, .45), true, 44); }
function shLess(t) { bgPaper(t, .1); vineB(290, 900, .95, pop(t, S.less + .05, .45), 6, t, false); vineB(790, 900, .95, pop(t, T.pia - .2, .45), 2, t, true);
  tag(TX.many, 290, 1200, pop(t, S.less + .2, .45), false, 38); tag(TX.few, 790, 1200, pop(t, T.pia, .45), false, 38); tag(TX.conc, 540, 420, pop(t, T.con - .4, .45), true, 48); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#24101a'); g.addColorStop(1, '#4a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  scaleB(540, 1150, .8, 1, 0, t, (a, b) => bottleB(a, b - 190, .5, 1, {}), (a, b) => { c.save(); c.translate(a, b - 110); c.scale(.62, .62); grapes(0, 0, 1, GR.black, 0, 3); c.restore(); }); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .3); }
SH = [[0, shHook, 0, 1], [S.calc - .05, shCalc, 0, 1], [S.berries - .05, shBerries, 0, 1], [S.glass - .05, shGlass, 0, 1], [S.rest - .05, shRest, 0, 1], [S.free - .05, shFree, 0, 1],
  [S.dried - .05, shDried, 0, 1], [S.rules - .05, shRules, 0, 1], [S.less - .05, shLess, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
