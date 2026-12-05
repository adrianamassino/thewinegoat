/* Reel "Cin cin: where does it come from?" (Dec 2026) — uses kit.js, uses art.js. 'Brindisi' comes from Spanish 'brindis', and before that
   from German 'bring dir's' ("I offer it to you"), spread in the Renaissance by the Landsknechts; 'cin cin' probably comes from the
   Chinese courtesy formula qǐng qǐng ("please, please"), brought to Europe by sailors and traders; it also echoes the sound of glasses;
   in the most formal etiquette glasses are raised, not clinked, looking each other in the eye (Open, "La parola della settimana:
   brindisi", 2020; Geopop, "Cin cin: significato e origine"). Everything is drawn; no people. */
'use strict';
kitScenes(['hook', 'word', 'german', 'soldiers', 'cincin', 'sailors', 'sound', 'etiquette', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-laughing-in-wine-barrel-with-two-glasses.webp']]);
const T = {
  bri: wordT(LI('hook'), 'brindare', .4), cin: wordT(LI('hook'), 'cin', .8),
  par: wordT(LI('word'), 'brindisi', .4), spa: wordT(LI('word'), 'spagnolo', .75), bds: wordT(LI('word'), 'brindis', .97),
  ted: wordT(LI('german'), 'tedesco', .2), bring: wordT(LI('german'), 'bring', .3), por: wordT(LI('german'), 'porgo', .5), sal: wordT(LI('german'), 'salute', .97),
  rin: wordT(LI('soldiers'), 'rinascimento', .15), lan: wordT(LI('soldiers'), 'lanzichenecchi', .7),
  cne: wordT(LI('cincin'), 'cinese', .4), qin: wordT(LI('cincin'), 'qǐng', .5), cor: wordT(LI('cincin'), 'cortesia', .7), pre: wordT(LI('cincin'), 'prego', .9),
  mar: wordT(LI('sailors'), 'marinai', .4), cna: wordT(LI('sailors'), 'cina', .97),
  suo: wordT(LI('sound'), 'suono', .7), bic: wordT(LI('sound'), 'bicchieri', .97),
  gal: wordT(LI('etiquette'), 'galateo', .15), toc: wordT(LI('etiquette'), 'toccano', .5), alz: wordT(LI('etiquette'), 'alzano', .65), occ: wordT(LI('etiquette'), 'occhi', .97),
  p2: wordT(LI('pay'), 'brindisi', .9),
};
const RED = ['#7a1a3a', '#3a0a1a'], SP = ['#f2e2a0', '#e2c25c'];
/* ---------- drawings ---------- */
function tiltGlass(x, y, s, rot, cols, t) { c.save(); c.translate(x, y); c.rotate(rot); glass(0, 0, s, cols[0], cols[1], .6, t); c.restore(); }
function clink(x, y, k, t, gap = 0, s = .95) {   // two glasses meeting at their rims (gap > 0 keeps them apart)
  const d = lerp(320, 92 + gap, Math.min(1, k)) * s / .95; tiltGlass(x - d, y, s, .28, RED, t); tiltGlass(x + d, y, s, -.28, SP, t); }
function rings(x, y, k, t) { if (k <= 0 || k >= 1) return; c.save(); c.strokeStyle = K.gold; c.lineCap = 'round'; for (let i = 0; i < 3; i++) { const r = 40 + (k * 3 + i) % 3 * 60; c.globalAlpha = (1 - k) * (1 - ((k * 3 + i) % 3) / 3); c.lineWidth = 8; c.beginPath(); c.arc(x, y, r, -2.4, -.7); c.stroke(); } c.restore(); }
function bubbleS(x, y, w, k, txtS, col = K.foam, ink = K.wine, size = 56, tail = 1) {   // a speech bubble with a word
  if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 20; c.fillStyle = col; rr(-w / 2, -80, w, 160, 60); c.fill();
  c.beginPath(); c.moveTo(tail * 40, 70); c.lineTo(tail * 90, 140); c.lineTo(tail * 110, 70); c.closePath(); c.fill(); c.shadowColor = 'transparent'; fitTxt(txtS, 0, 4, size, w - 60, { serif: true, w: 800, col: ink }); c.restore(); }
function plumedHat(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#c8402a'; c.beginPath(); c.ellipse(0, 40, 200, 46, 0, 0, 7); c.fill(); c.fillStyle = '#e8c070'; c.beginPath(); c.ellipse(0, 0, 130, 70, 0, Math.PI, 0); c.fill();
  c.strokeStyle = '#f4f0e8'; c.lineCap = 'round'; for (let i = 0; i < 5; i++) { c.lineWidth = 22 - i * 3; c.beginPath(); c.moveTo(60, -30); c.quadraticCurveTo(160 + i * 10, -160 - i * 20 + Math.sin(t * 2 + i) * 8, 240 - i * 30, -60 - i * 30); c.stroke(); }
  c.fillStyle = '#5a7ab0'; rr(-120, -10, 240, 26, 8); c.fill(); c.restore(); }
function ship(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y + Math.sin(t * 2) * 6); c.rotate(Math.sin(t * 1.6) * .03); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#6b4a2a'; c.beginPath(); c.moveTo(-200, 0); c.lineTo(200, 0); c.lineTo(150, 70); c.lineTo(-150, 70); c.closePath(); c.fill();
  c.fillStyle = '#5a3a1e'; c.fillRect(-6, -300, 12, 300); c.fillRect(-120, -200, 8, 200); c.fillStyle = '#f6f0e0'; c.beginPath(); c.moveTo(10, -290); c.quadraticCurveTo(140, -200, 10, -40); c.closePath(); c.fill(); c.beginPath(); c.moveTo(-110, -190); c.quadraticCurveTo(-30, -120, -110, -50); c.closePath(); c.fill();
  c.fillStyle = '#b3262e'; c.beginPath(); c.moveTo(6, -300); c.lineTo(60, -285); c.lineTo(6, -270); c.closePath(); c.fill(); c.restore(); }
function waves(y, t) { c.save(); c.fillStyle = '#6aa0c8'; c.beginPath(); c.moveTo(0, H); c.lineTo(0, y); for (let x = 0; x <= W; x += 20) c.lineTo(x, y + Math.sin(x / 70 + t * 2) * 12); c.lineTo(W, H); c.closePath(); c.fill(); c.restore(); }
function eyes(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); [-90, 90].forEach((d) => { c.fillStyle = '#fff'; c.beginPath(); c.ellipse(d, 0, 60, 36, 0, 0, 7); c.fill(); c.strokeStyle = K.ink; c.lineWidth = 6; c.stroke(); c.fillStyle = '#5a3a2a'; c.beginPath(); c.arc(d + 12, 0, 20, 0, 7); c.fill(); c.fillStyle = '#111'; c.beginPath(); c.arc(d + 14, 0, 9, 0, 7); c.fill(); }); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .1); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 110); const k = io(seg(t, .4, T.cin - .1)); clink(540, 1180, k, t); rings(540, 900, seg(t, T.cin - .1, T.cin + .9), t); sparkle(540, 920, seg(t, T.cin - .1, T.cin + .7), 10, 80); }
function shWord(t) { bgPaper(t, .1); const k = pop(t, S.word + .05, .45); if (k > 0) { c.save(); c.translate(540, 700); const z = Math.min(k, 1.05); c.scale(z, z); txt('brindisi', 0, 0, 130, { serif: true, w: 800, col: K.wine }); c.restore(); }
  arrowLine(540, 820, 540, 960, seg(t, T.spa - .4, T.spa)); bubbleS(540, 1120, 520, pop(t, T.bds - .4, .45), TX.brindis, '#f2d06a', K.ink); }
function shGerman(t) { bgPaper(t, .1); bubbleS(540, 620, 600, pop(t, T.bring - .3, .45), TX.german, '#e8e0d0', K.ink, 60); tag(TX.meaning, 540, 800, pop(t, T.por - .3, .45), true, 48);
  const mv = io(seg(t, T.sal - 1.2, T.sal)); tiltGlass(lerp(320, 520, mv), 1250, .95, .28 * mv, RED, t); tiltGlass(760, 1250, .95, -.2 * mv, SP, t); }
function shSoldiers(t) { bgPaper(t, .1); plumedHat(480, 980, 1.3, pop(t, S.soldiers + .1, .45), t); tag(TX.lanz, 540, 1250, pop(t, T.lan - .4, .45), true, 48); bubbleS(780, 600, 400, pop(t, T.rin, .45), TX.german, '#e8e0d0', K.ink, 48, -1); }
function shCincin(t) { bgPaper(t, .1); bubbleS(540, 700, 560, pop(t, T.qin - .4, .45), TX.qing, '#f6e0d8', '#b3262e', 72); tag(TX.polite, 540, 900, pop(t, T.pre - .5, .45), true, 50); clink(540, 1230, io(seg(t, S.cincin, T.cne)), t, 0, .85); }
function shSailors(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#cfe4ee'); g.addColorStop(1, '#f4ecd2'); c.fillStyle = g; c.fillRect(0, 0, W, H); waves(1220, t); ship(lerp(820, 460, seg(t, S.sailors, CE.sailors)), 1200, 1.1, pop(t, S.sailors + .05, .45), t);
  tag(TX.sailors, 540, 560, pop(t, T.mar - .3, .45), true, 46); bubbleS(840, 780, 360, pop(t, T.cna - .5, .45), TX.qing, '#f6e0d8', '#b3262e', 48); plateBand(); }
function plateBand() { c.save(); c.globalAlpha = .88; c.fillStyle = '#faf4e4'; rr(70, 1525, 940, 150, 75); c.fill(); c.restore(); }   // keeps captions readable over the sea
function shSound(t) { bgPaper(t, .1); const k = io(seg(t, S.sound, T.suo - .1)); clink(540, 1180, k, t); rings(540, 900, seg(t, T.suo - .1, T.bic + .6), t); tag(TX.sound, 540, 520, pop(t, T.suo - .3, .45), true, 46); }
function shEtiquette(t) { bgPaper(t, .1); tag(TX.etiquette, 540, 470, pop(t, T.gal - .2, .45), true, 40); const up = io(seg(t, T.alz - .5, T.alz + .2)); tiltGlass(330, 1250 - 120 * up, .95, .1, RED, t); tiltGlass(750, 1250 - 120 * up, .95, -.1, SP, t);
  crossX(540, 1080, 70, pop(t, T.toc - .2, .45)); eyes(540, 700, .9, pop(t, T.occ - .6, .45)); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); bubbleS(270, 790, 380, 1, TX.german, '#e8e0d0', K.ink, 44); bubbleS(810, 790, 340, 1, TX.brindis, '#f2d06a', K.ink, 48, -1); bubbleS(540, 980, 340, 1, TX.qing, '#f6e0d8', '#b3262e', 48);
  clink(540, 1300, 1, t, 0, .75); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.word - .05, shWord, 0, 1], [S.german - .05, shGerman, 0, 1], [S.soldiers - .05, shSoldiers, 0, 1], [S.cincin - .05, shCincin, 0, 1], [S.sailors - .05, shSailors, 0, 0],
  [S.sound - .05, shSound, 0, 1], [S.etiquette - .05, shEtiquette, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
