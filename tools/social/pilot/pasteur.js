/* Reel "Pasteurised? Wine before milk" (Dec 2026) — uses kit.js, uses art.js. In 1863 Napoleon III asked Louis Pasteur to find out why so
   many French wines spoiled; under the microscope he found the culprits, microbes; he had already shown that yeasts, living things, carry
   out fermentation; other microbes turn wine into vinegar; his answer (Études sur le vin, 1866; patent 1865): heat the wine to 50–60 °C;
   the process took his name and was later used for beer and milk; it is not used for wines meant to age (Institut Pasteur, "Pasteur's
   work on wine"; Encyclopaedia Britannica, "Pasteurization"; Jancis Robinson, The Oxford Companion to Wine, "Pasteur"). No portraits:
   everything is drawn as objects. */
'use strict';
kitScenes(['hook', 'y1863', 'micro', 'yeast', 'vinegar', 'heat', 'name', 'today', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-lying-on-wine-books-with-vine-leaves.webp']]);
const T = {
  lat: wordT(LI('hook'), 'latte', .6), vin: wordT(LI('hook'), 'vino', .95),
  y63: wordT(LI('y1863'), '1863', .1), nap: wordT(LI('y1863'), 'napoleone', .2), pas: wordT(LI('y1863'), 'pasteur', .45), rov: wordT(LI('y1863'), 'rovinavano', .95),
  mic: wordT(LI('micro'), 'microscopio', .5), col: wordT(LI('micro'), 'colpevoli', .8), mi2: wordT(LI('micro'), 'microbi', .97),
  fer: wordT(LI('yeast'), 'fermentazione', .5), lie: wordT(LI('yeast'), 'lieviti', .75), viv: wordT(LI('yeast'), 'viventi', .97),
  mi3: wordT(LI('vinegar'), 'microbi', .2), ace: wordT(LI('vinegar'), 'aceto', .97),
  sca: wordT(LI('heat'), 'scaldare', .35), deg: wordT(LI('heat'), '5060', .55), eli: wordT(LI('heat'), 'eliminare', .8),
  pst: wordT(LI('name'), 'pastorizzazione', .45), bir: wordT(LI('name'), 'birra', .8), la2: wordT(LI('name'), 'latte', .97),
  inv: wordT(LI('today'), 'invecchiamento', .45), evo: wordT(LI('today'), 'evolvere', .97),
  p2: wordT(LI('pay'), 'pastorizzato', .7),
};
const RED = ['#7a1a3a', '#3a0a1a'], SOUR = ['#9a6a3a', '#5a3a1a'];
/* ---------- drawings ---------- */
function milkBottle(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 22;
  c.fillStyle = 'rgba(230,240,246,.95)'; c.beginPath(); c.moveTo(-44, -230); c.lineTo(44, -230); c.lineTo(44, -150); c.quadraticCurveTo(90, -110, 90, -40); c.lineTo(90, 170); c.quadraticCurveTo(90, 196, 64, 196); c.lineTo(-64, 196); c.quadraticCurveTo(-90, 196, -90, 170); c.lineTo(-90, -40); c.quadraticCurveTo(-90, -110, -44, -150); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = '#fdfdf8'; c.beginPath(); c.moveTo(-80, -30); c.lineTo(80, -30); c.lineTo(80, 168); c.quadraticCurveTo(80, 186, 60, 186); c.lineTo(-60, 186); c.quadraticCurveTo(-80, 186, -80, 168); c.closePath(); c.fill();
  c.fillStyle = '#6aa6d6'; rr(-50, -262, 100, 40, 10); c.fill(); c.fillStyle = 'rgba(255,255,255,.7)'; rr(-70, -20, 14, 180, 7); c.fill(); c.restore(); }
function microbe(x, y, s, rot, t, col = '#6a9a3a') {   // a rod-shaped bacterium with little flagella
  c.save(); c.translate(x, y); c.rotate(rot + Math.sin(t * 3 + x) * .15); c.scale(s, s); c.strokeStyle = col; c.lineWidth = 4; c.lineCap = 'round';
  c.beginPath(); for (let i = 0; i <= 10; i++) { const u = i / 10; c.lineTo(46 + u * 40, Math.sin(u * 9 + t * 8) * 6); } c.stroke();
  c.fillStyle = col; rr(-46, -16, 92, 32, 16); c.fill(); c.fillStyle = 'rgba(255,255,255,.35)'; rr(-34, -10, 40, 8, 4); c.fill(); c.restore(); }
function lensV(x, y, r, k, bg, inner) {   // a round microscope view; inner() draws inside it
  if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); disc(0, 0, r, { bg }); c.save(); c.beginPath(); c.arc(0, 0, r - 18, 0, 7); c.clip(); inner(); c.restore(); c.restore(); }
function microscope(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 20;
  c.fillStyle = '#3a3a44'; rr(-140, 200, 280, 50, 18); c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = '#4a4a56'; c.lineWidth = 34; c.lineCap = 'round'; c.beginPath(); c.moveTo(60, 200); c.quadraticCurveTo(110, 60, 30, -60); c.stroke();
  c.fillStyle = '#5a5a66'; rr(-110, 70, 160, 22, 8); c.fill(); c.save(); c.translate(-10, -60); c.rotate(-.45); c.fillStyle = '#b8862b'; rr(-30, -190, 60, 210, 14); c.fill(); c.fillStyle = '#d9a23a'; rr(-40, -216, 80, 40, 12); c.fill(); c.fillStyle = '#3a3a44'; rr(-22, 16, 44, 50, 8); c.fill(); c.restore();
  c.fillStyle = '#7a1a3a'; rr(-80, 50, 60, 20, 6); c.fill(); c.restore(); }
function letter(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.rotate(-.06); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 20; c.fillStyle = '#fbf3dc'; rr(-170, -120, 340, 240, 12); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = 'rgba(122,83,32,.45)'; c.lineWidth = 6; c.lineCap = 'round'; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(-130, -70 + i * 34); c.lineTo(i === 4 ? 30 : 130, -70 + i * 34); c.stroke(); }
  c.fillStyle = '#b3262e'; c.beginPath(); for (let i = 0; i < 14; i++) { const an = i / 14 * 6.28, rr2 = i % 2 ? 46 : 52; c.lineTo(110 + Math.cos(an) * rr2, 80 + Math.sin(an) * rr2); } c.closePath(); c.fill(); c.fillStyle = '#d8545a'; c.beginPath(); c.arc(110, 80, 28, 0, 7); c.fill(); c.restore(); }
function badGlass(x, y, s, k, t, a) {   // a glass of wine going off: it turns brown and cloudy, with wavy fumes
  if (k <= 0) return; const col = [lerpC(RED[0], SOUR[0], a), lerpC(RED[1], SOUR[1], a)]; glass(x, y, s * Math.min(k, 1.05), col[0], col[1], .6, t);
  if (a > .3) { c.save(); c.globalAlpha = Math.min(1, (a - .3) * 2); c.strokeStyle = '#8a9a5a'; c.lineWidth = 7; c.lineCap = 'round'; for (let i = 0; i < 3; i++) { c.beginPath(); for (let j = 0; j <= 10; j++) { const u = j / 10; c.lineTo(x - 50 + i * 50 + Math.sin(u * 7 + t * 3 + i) * 10, y - 250 * s - u * 80); } c.stroke(); } c.restore(); } }
function lerpC(a, b, u) { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], u))).join(',')})`; }
function cruet(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 20; c.fillStyle = 'rgba(225,235,240,.9)';
  c.beginPath(); c.moveTo(-24, -230); c.lineTo(24, -230); c.lineTo(24, -120); c.bezierCurveTo(130, -60, 130, 120, 90, 190); c.lineTo(-90, 190); c.bezierCurveTo(-130, 120, -130, -60, -24, -120); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.save(); c.clip(); c.fillStyle = '#b5652e'; c.fillRect(-140, 0, 280, 200); c.restore(); c.fillStyle = '#6b4a22'; rr(-30, -270, 60, 46, 12); c.fill(); c.restore(); }
function pot(x, y, s, k, t, hot) {   // a pot of hot water with a bottle standing in it, flames below
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  for (let i = 0; i < 5; i++) { const fx = -160 + i * 80, h = 70 + 20 * Math.sin(t * 9 + i * 2); c.fillStyle = '#e8762a'; c.beginPath(); c.moveTo(fx - 26, 250); c.quadraticCurveTo(fx - 20, 250 - h * .6, fx, 250 - h); c.quadraticCurveTo(fx + 20, 250 - h * .6, fx + 26, 250); c.fill(); c.fillStyle = '#f6c84a'; c.beginPath(); c.moveTo(fx - 12, 250); c.quadraticCurveTo(fx, 250 - h * .55, fx + 12, 250); c.fill(); }
  bottleB(0, -40, .8, 1, { glass: '#2c4a32', capsule: '#7a1428' });
  c.fillStyle = 'rgba(122,180,214,.55)'; rr(-200, -40, 400, 230, 10); c.fill(); c.fillStyle = '#8a929a'; c.beginPath(); c.moveTo(-220, -60); c.lineTo(220, -60); c.lineTo(200, 190); c.quadraticCurveTo(200, 210, 180, 210); c.lineTo(-180, 210); c.quadraticCurveTo(-200, 210, -200, 190); c.closePath();
  c.globalAlpha = .55; c.fill(); c.globalAlpha = 1; c.strokeStyle = '#6a727a'; c.lineWidth = 10; c.beginPath(); c.moveTo(-220, -60); c.lineTo(-200, 190); c.moveTo(220, -60); c.lineTo(200, 190); c.stroke(); c.fillStyle = '#6a727a'; rr(-250, -74, 60, 20, 8); c.fill(); rr(190, -74, 60, 20, 8); c.fill();
  if (hot > 0) { c.globalAlpha = hot; c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 7; c.lineCap = 'round'; for (let i = 0; i < 3; i++) { const ph = (t * .6 + i / 3) % 1; c.beginPath(); c.moveTo(-120 + i * 120, -80 - ph * 140); c.quadraticCurveTo(-140 + i * 120, -120 - ph * 140, -120 + i * 120, -160 - ph * 140); c.stroke(); } }
  c.restore(); }
function mug(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = 'rgba(235,240,245,.55)'; c.strokeStyle = '#9aa6b0'; c.lineWidth = 8; rr(-70, -110, 140, 200, 18); c.fill(); c.stroke();
  c.fillStyle = '#f0b43a'; rr(-60, -70, 120, 150, 12); c.fill(); c.fillStyle = '#fffaf0'; [[-46, -84, 30], [-10, -92, 34], [28, -86, 30], [50, -74, 22]].forEach(([a, b, r]) => { c.beginPath(); c.arc(a, b, r, 0, 7); c.fill(); });
  c.strokeStyle = '#9aa6b0'; c.lineWidth = 14; c.beginPath(); c.arc(84, -10, 44, -1.3, 1.3); c.stroke(); c.restore(); }
function rack(x, y, s, k, t) {   // bottles lying in a cellar rack, ageing
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#6b4a2a'; rr(-300, -200, 600, 400, 20); c.fill(); c.fillStyle = '#3a2614'; rr(-284, -184, 568, 368, 14); c.fill();
  for (let r = 0; r < 3; r++) for (let i = 0; i < 4; i++) { const bx = -210 + i * 140, by = -120 + r * 120; c.fillStyle = '#1f3a2a'; c.beginPath(); c.arc(bx, by, 44, 0, 7); c.fill(); c.fillStyle = '#7a1428'; c.beginPath(); c.arc(bx, by, 20, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.18)'; c.beginPath(); c.arc(bx - 14, by - 14, 10, 0, 7); c.fill(); }
  c.restore(); }
function check(x, y, r, k, col = '#3a8a4a') { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = col; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = r * .22; c.lineCap = 'round'; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(-r * .45, 0); c.lineTo(-r * .1, r * .35); c.lineTo(r * .5, -r * .35); c.stroke(); c.restore(); }
const BUGS = [[-60, -40, .5], [50, -70, -.8], [70, 40, .3], [-40, 60, 1.2], [0, 0, -.2], [-90, 20, 2]];
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .1); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); const mk = pop(t, T.lat - .45, .45), wk = pop(t, T.vin - .45, .45), dim = seg(t, T.vin - .3, T.vin + .2);
  c.save(); c.globalAlpha = 1 - .55 * dim; milkBottle(300, 1100, 1.25, mk); c.restore(); crossX(300, 1100, 110, pop(t, T.vin - .2, .45) * .9);
  bottleB(780, 1100, 1.3, wk, { glass: '#2c4a32', capsule: '#7a1428' }); check(900, 800, 52, pop(t, T.vin, .45)); }
function shY1863(t) { bgPaper(t, .1); calendarPage(540, 620, .7, pop(t, T.y63 - .3, .45), '1863', ''); letter(300, 1180, .95, pop(t, T.nap - .3, .45)); tag(TX.nap, 540, 880, pop(t, T.pas - .4, .45), true, 38);
  badGlass(790, 1250, .85, pop(t, T.rov - .9, .45), t, seg(t, T.rov - .7, T.rov + .5)); tag(TX.sick, 790, 1460, pop(t, T.rov - .3, .45), false, 34); }
function shMicro(t) { bgPaper(t, .1); microscope(290, 1050, 1.1, pop(t, S.micro + .05, .45)); const lk = pop(t, T.mic - .2, .45);
  lensV(770, 880, 210, lk, '#f6f1d4', () => { c.fillStyle = 'rgba(122,26,58,.18)'; c.fillRect(-220, -220, 440, 440); const bk = seg(t, T.col - .4, T.col + .4); BUGS.forEach(([a, b, r], i) => { if (bk * 6 > i) microbe(a * 1.4, b * 1.4, .8, r, t); }); });
  tag(TX.micro, 770, 1170, pop(t, T.mi2 - .3, .45), true, 46); }
function shYeast(t) { bgPaper(t, .1); lensV(540, 860, 260, pop(t, S.yeast + .05, .45), '#f6f1d4', () => { c.fillStyle = 'rgba(214,196,120,.25)'; c.fillRect(-270, -270, 540, 540);
    [[-90, -60, 70], [90, -40, 60], [-20, 90, 64], [120, 110, 44], [-140, 100, 40]].forEach(([a, b, r], i) => { const k = pop(t, S.yeast + .3 + i * .15, .4); if (k > 0) yeast(a, b, r * Math.min(k, 1.05), { rot: Math.sin(t + i) * .3 }); });
    for (let i = 0; i < 8; i++) { const ph = (t * .5 + rnd(i)) % 1; bubble(-200 + rnd(i + 3) * 400, 220 - ph * 440, 6 + 8 * rnd(i + 7), Math.sin(ph * Math.PI) * .8); } });
  tag(TX.yeast, 540, 1240, pop(t, T.lie - .3, .45), true, 44); }
function shVinegar(t) { bgPaper(t, .1); glass(270, 1150, .95, RED[0], RED[1], .6, t); arrowLine(420, 980, 640, 980, seg(t, T.mi3 - .2, T.ace - .4));
  const bk = pop(t, T.mi3 - .3, .45); if (bk > 0) [[470, 900, .3], [560, 860, -.4], [610, 920, 1]].forEach(([a, b, r], i) => microbe(a, b, .7 * Math.min(1, bk), r, t));
  cruet(800, 1080, 1.05, pop(t, T.ace - .5, .45)); tag(TX.vinegar, 800, 1370, pop(t, T.ace - .3, .45), true, 44); }
function shHeat(t) { bgPaper(t, .1); const hk = seg(t, T.sca - .3, T.deg + .4); pot(380, 1020, 1, pop(t, S.heat + .05, .45), t, hk); thermoM(830, 900, .9, pop(t, T.sca - .3, .45), .2 + .5 * io(hk), '#d0302a');
  tag(TX.heat, 830, 600, pop(t, T.deg - .3, .45), true, 48); const ek = pop(t, T.eli - .3, .45); if (ek > 0) { [[720, 1290, .3], [860, 1330, -.5], [960, 1270, .9]].forEach(([a, b, r]) => microbe(a, b, .6, r, t)); crossX(840, 1300, 120, ek); } }
function shName(t) { bgPaper(t, .1); const k = pop(t, T.pst - .4, .45); if (k > 0) { c.save(); c.translate(540, 560); const z = Math.min(k, 1.05); c.scale(z, z); txt(TX.past, 0, 0, 74, { serif: true, w: 800, col: K.wine }); c.restore(); }
  bottleB(220, 1110, 1, pop(t, S.name + .1, .45), { glass: '#2c4a32', capsule: '#7a1428' }); mug(540, 1150, 1.25, pop(t, T.bir - .4, .45), t); milkBottle(860, 1110, 1.05, pop(t, T.la2 - .4, .45));
  tag(TX.beer, 540, 1380, pop(t, T.bir - .2, .45), false, 38); tag(TX.milk, 860, 1380, pop(t, T.la2 - .2, .45), false, 38); }
function shToday(t) { bgPaper(t, .1); rack(540, 800, .95, pop(t, S.today + .05, .45), t); tag(TX.aging, 540, 1090, pop(t, T.inv - .3, .45), true, 40);
  const fk = pop(t, T.inv, .45); if (fk > 0) { thermoM(780, 1320, .6, fk, .7, '#d0302a'); crossX(780, 1300, 90, pop(t, T.inv + .3, .45)); } hourglass(300, 1320, 1.05, seg(t, S.today, CE.today)); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16);
  milkBottle(360, 1250, .95, 1); bottleB(720, 1230, 1.05, 1, { glass: '#2c4a32', capsule: '#7a1428' }); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.y1863 - .05, shY1863, 0, 1], [S.micro - .05, shMicro, 0, 1], [S.yeast - .05, shYeast, 0, 1], [S.vinegar - .05, shVinegar, 0, 1], [S.heat - .05, shHeat, 0, 1],
  [S.name - .05, shName, 0, 1], [S.today - .05, shToday, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
