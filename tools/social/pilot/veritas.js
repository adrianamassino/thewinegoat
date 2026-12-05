/* Reel "In vino veritas" (Dec 2026) — uses kit.js, uses art.js. The idea is ancient: the Greek poet Alcaeus wrote "wine, dear boy, and
   truth" (fr. 366); Pliny the Elder (Naturalis Historia 14.141, 1st century AD) says truth is by now attributed to wine; Herodotus
   (Histories 1.133) tells that the Persians debated important matters drunk and reconsidered them sober; Tacitus (Germania 22) that the
   Germans discussed affairs at feasts because wine does not let one hide one's thoughts; Erasmus put it in his Adagia (I.vii.17)
   (Wikipedia, "In vino veritas"; OIV, "Oenocultural note"). No portraits: eras are shown as objects. */
'use strict';
kitScenes(['hook', 'greek', 'latin', 'persians', 'germans', 'erasmus', 'today', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-reading-wine-books-with-red-wine.webp']]);
const T = {
  ver: wordT(LI('hook'), 'veritas', .3), vt: wordT(LI('hook'), 'verità', .97),
  alc: wordT(LI('greek'), 'alceo', .45), gv: wordT(LI('greek'), 'verità', .97),
  pli: wordT(LI('latin'), 'plinio', .05), sec: wordT(LI('latin'), 'secolo', .3), lv: wordT(LI('latin'), 'vino', .97),
  per: wordT(LI('persians'), 'persiani', .25), ubr: wordT(LI('persians'), 'ubriachi', .6), sob: wordT(LI('persians'), 'sobri', .97),
  tac: wordT(LI('germans'), 'tacito', .05), ger: wordT(LI('germans'), 'germani', .25), ban: wordT(LI('germans'), 'banchetto', .5), pen: wordT(LI('germans'), 'pensieri', .97),
  era: wordT(LI('erasmus'), 'erasmo', .25), prv: wordT(LI('erasmus'), 'proverbi', .97),
  bic: wordT(LI('today'), 'bicchiere', .5), pns: wordT(LI('today'), 'pensa', .97),
  p2: wordT(LI('pay'), 'duemila', .7),
};
const RED = ['#7a1a3a', '#3a0a1a'];
/* ---------- drawings ---------- */
function amphora(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#c0663a'; c.beginPath(); c.moveTo(-30, -230); c.lineTo(30, -230); c.lineTo(34, -170); c.bezierCurveTo(150, -130, 140, 80, 40, 200); c.lineTo(0, 260); c.lineTo(-40, 200); c.bezierCurveTo(-140, 80, -150, -130, -34, -170); c.closePath(); c.fill();
  c.strokeStyle = '#c0663a'; c.lineWidth = 16; [-1, 1].forEach((d) => { c.beginPath(); c.moveTo(d * 30, -200); c.quadraticCurveTo(d * 110, -210, d * 80, -110); c.stroke(); }); c.fillStyle = '#2a1a10'; c.fillRect(-110, -60, 220, 16); c.fillRect(-100, 20, 200, 10);
  c.fillStyle = '#2a1a10'; for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(-80 + i * 32, -20, 8, 0, 7); c.fill(); } c.restore(); }
function lyre(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = '#b8862b'; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(-80, 120); c.quadraticCurveTo(-140, -40, -70, -140); c.moveTo(80, 120); c.quadraticCurveTo(140, -40, 70, -140); c.moveTo(-90, -100); c.lineTo(90, -100); c.moveTo(-80, 120); c.lineTo(80, 120); c.stroke();
  c.strokeStyle = '#e8e0c8'; c.lineWidth = 4; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(-40 + i * 20, -100); c.lineTo(-40 + i * 20, 120); c.stroke(); } c.restore(); }
function scroll(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#f2e2b8'; rr(-200, -150, 400, 300, 8); c.fill(); c.fillStyle = '#d8c08a'; [-1, 1].forEach((d) => { rr(d * 200 - 24, -170, 48, 340, 24); c.fill(); });
  c.strokeStyle = 'rgba(122,83,32,.5)'; c.lineWidth = 6; c.lineCap = 'round'; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(-150, -100 + i * 40); c.lineTo(i === 5 ? 20 : 150, -100 + i * 40); c.stroke(); } c.restore(); }
function cup(x, y, s, k, col, water) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#c8a050'; c.beginPath(); c.moveTo(-90, -60); c.lineTo(90, -60); c.quadraticCurveTo(80, 50, 0, 60); c.quadraticCurveTo(-80, 50, -90, -60); c.fill();
  c.fillStyle = water ? '#a8d0ec' : col; c.beginPath(); c.ellipse(0, -60, 90, 20, 0, 0, 7); c.fill(); c.fillStyle = '#c8a050'; c.fillRect(-12, 60, 24, 60); c.beginPath(); c.ellipse(0, 124, 60, 14, 0, 0, 7); c.fill(); c.restore(); }
function horn(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(-.3); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#e8d8b0'; c.beginPath(); c.moveTo(-160, -50); c.quadraticCurveTo(0, -90, 160, -10); c.quadraticCurveTo(170, 10, 150, 20); c.quadraticCurveTo(0, -20, -160, 50); c.closePath(); c.fill();
  c.fillStyle = '#b8862b'; rr(-170, -56, 30, 112, 10); c.fill(); rr(-20, -60, 20, 90, 6); c.fill(); c.fillStyle = RED[0]; c.beginPath(); c.ellipse(-158, 0, 12, 48, 0, 0, 7); c.fill(); c.restore(); }
function table(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#8a5a30'; rr(-380, -20, 760, 50, 12); c.fill(); c.fillRect(-340, 30, 30, 160); c.fillRect(310, 30, 30, 160);
  c.fillStyle = '#d4a050'; c.beginPath(); c.ellipse(-150, -40, 80, 34, 0, 0, 7); c.fill(); c.fillStyle = '#c0663a'; c.beginPath(); c.arc(140, -60, 50, Math.PI, 0); c.fill(); c.restore(); }
function book(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#7a1a3a'; rr(-220, -150, 440, 300, 16); c.fill(); c.fillStyle = '#fbf3dc'; c.beginPath(); c.moveTo(0, -130); c.quadraticCurveTo(-100, -150, -200, -130); c.lineTo(-200, 130); c.quadraticCurveTo(-100, 110, 0, 130); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(0, -130); c.quadraticCurveTo(100, -150, 200, -130); c.lineTo(200, 130); c.quadraticCurveTo(100, 110, 0, 130); c.closePath(); c.fill(); c.strokeStyle = 'rgba(122,83,32,.45)'; c.lineWidth = 5; for (let i = 0; i < 5; i++) { [-1, 1].forEach((d) => { c.beginPath(); c.moveTo(d * 30, -80 + i * 40); c.lineTo(d * 170, -80 + i * 40); c.stroke(); }); } c.restore(); }
function bubbleT(x, y, w, k, s, ink = K.wine) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 20; c.fillStyle = K.foam; rr(-w / 2, -80, w, 160, 60); c.fill(); c.beginPath(); c.moveTo(-60, 70); c.lineTo(-110, 140); c.lineTo(-10, 70); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  fitTxt(s, 0, 4, 54, w - 60, { serif: true, w: 800, col: ink }); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 124); glass(540, 1200, 1.2, RED[0], RED[1], .6, t); sparkle(540, 980, seg(t, T.vt - .4, T.vt + .5), 12, 110); }
function shGreek(t) { bgPaper(t, .1); amphora(300, 1050, 1.1, pop(t, S.greek + .05, .45)); lyre(780, 1000, 1, pop(t, T.alc - .4, .45)); tag(TX.greek, 540, 470, pop(t, T.alc - .2, .45), true, 46); }
function shLatin(t) { bgPaper(t, .1); scroll(540, 980, 1.3, pop(t, S.latin + .05, .45)); tag(TX.latin, 540, 470, pop(t, T.pli - .1, .45), true, 42); }
function shPersians(t) { bgPaper(t, .1); cup(300, 1000, 1.2, pop(t, S.persians + .05, .45), RED[0], false); cup(780, 1000, 1.2, pop(t, T.sob - .5, .45), RED[0], true); arrowLine(440, 960, 640, 960, seg(t, T.ubr, T.sob - .2)); tag(TX.persians, 540, 470, pop(t, Math.min(T.per - .3, S.persians + .2), .45), true, 42); }
function shGermans(t) { bgPaper(t, .1); table(540, 1200, 1.1, pop(t, S.germans + .05, .45), t); horn(540, 900, 1.2, pop(t, T.ger - .3, .45), t); tag(TX.germans, 540, 470, pop(t, T.ger - .2, .45), true, 46); }
function shErasmus(t) { bgPaper(t, .1); book(540, 1000, 1.3, pop(t, Math.min(T.era - .4, S.erasmus + .1), .45)); tag(TX.erasmus, 540, 470, pop(t, T.era - .2, .45), true, 46); }
function shToday(t) { bgPaper(t, .1); glass(380, 1200, 1.1, RED[0], RED[1], .45, t); bubbleT(720, 760, 320, pop(t, T.pns - .6, .45), '...', K.wine); tag(TX.today, 540, 470, pop(t, T.bic - .3, .45), true, 46); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); amphora(260, 1260, .6, 1); scroll(540, 1240, .6, 1); glass(820, 1280, .7, RED[0], RED[1], .6, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.greek - .05, shGreek, 0, 1], [S.latin - .05, shLatin, 0, 1], [S.persians - .05, shPersians, 0, 1], [S.germans - .05, shGermans, 0, 1], [S.erasmus - .05, shErasmus, 0, 1],
  [S.today - .05, shToday, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
