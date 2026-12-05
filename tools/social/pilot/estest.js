/* Reel "Est! Est!! Est!!!" (Dec 2026) — uses kit.js, uses art.js. The legend (local tradition): in 1111 a German bishop, Johannes Defuk,
   travelling to Rome, sent his servant Martino ahead to find inns with good wine and mark them 'Est' ("there is", in Latin); at
   Montefiascone he wrote 'Est! Est!! Est!!!'; the bishop stayed there until his death; his tomb is in the basilica of San Flaviano;
   today Est! Est!! Est!!! di Montefiascone is a DOC of Lazio, near Lake Bolsena (VisitItaly, "Montefiascone e la leggenda del vino
   Est! Est!! Est!!!"; FAI, "Basilica di San Flaviano"; wein.plus, "Est! Est!! Est!!! di Montefiascone"). It is told as a legend;
   no people are drawn and no producer's label is shown. */
'use strict';
kitScenes(['hook', 'legend', 'servant', 'est', 'mtf', 'stayed', 'tomb', 'doc', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-traveller-with-wine-map-and-suitcase.webp']]);
const T = {
  tre: wordT(LI('hook'), 'tre', .3), esc: wordT(LI('hook'), 'esclamativi', .5), hk: wordT(LI('hook'), '~', .97),
  leg: wordT(LI('legend'), 'leggenda', .05), y11: wordT(LI('legend'), '1111', .3), ves: wordT(LI('legend'), 'vescovo', .4), rom: wordT(LI('legend'), 'roma', .97),
  ser: wordT(LI('servant'), 'servo', .3), loc: wordT(LI('servant'), 'locande', .7),
  scr: wordT(LI('est'), 'scriveva', .5), est: wordT(LI('est'), 'est', .6), lat: wordT(LI('est'), 'latino', .8),
  mon: wordT(LI('mtf'), 'montefiascone', .1), bu2: wordT(LI('mtf'), 'buono', .5), sc2: wordT(LI('mtf'), 'scrisse', .7), e3: wordT(LI('mtf'), '~', .9),
  fer: wordT(LI('stayed'), 'fermò', .3),
  fla: wordT(LI('tomb'), 'flaviano', .45),
  doc: wordT(LI('doc'), 'doc', .55), bol: wordT(LI('doc'), 'bolsena', .97),
  p2: wordT(LI('pay'), 'recensione', .5),
};
const WH = ['#f1edb8', '#ddd38a'];
/* ---------- drawings ---------- */
function estMarks(x, y, size, k, n = 3, col = K.wine) {   // EST! EST!! EST!!! written like chalk, one by one
  const words = ['Est!', 'Est!!', 'Est!!!'].slice(0, n); c.save(); c.font = `800 ${size}px Fraunces`; const ws = words.map((w) => c.measureText(w + ' ').width), tot = ws.reduce((a, b) => a + b, 0); let px = x - tot / 2;
  words.forEach((w, i) => { const kk = Math.max(0, Math.min(1, k * n - i)); if (kk > 0) { c.save(); c.globalAlpha = kk; c.fillStyle = col; c.textAlign = 'left'; c.textBaseline = 'middle'; c.translate(px, y); c.rotate(-.04 + i * .02); c.fillText(w, 0, 0); c.restore(); } px += ws[i]; }); c.restore(); }
function door(x, y, s, k, mark, t, lamp = 1) {   // an inn door with a hanging sign; mark 0..1: 'Est' chalked on it
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#d6cbb4'; c.fillRect(-180, -300, 360, 420); c.fillStyle = '#6b4a2a'; c.beginPath(); c.moveTo(-110, 120); c.lineTo(-110, -150); c.arc(0, -150, 110, Math.PI, 0); c.lineTo(110, 120); c.closePath(); c.fill();
  c.strokeStyle = '#4a3018'; c.lineWidth = 6; for (let i = -1; i <= 1; i++) { c.beginPath(); c.moveTo(i * 55, -240); c.lineTo(i * 55, 120); c.stroke(); } c.fillStyle = '#d8b060'; c.beginPath(); c.arc(70, -20, 10, 0, 7); c.fill();
  c.strokeStyle = '#3a2a1a'; c.lineWidth = 6; c.beginPath(); c.moveTo(120, -260); c.lineTo(230, -260); c.moveTo(150, -260); c.lineTo(150, -230); c.moveTo(210, -260); c.lineTo(210, -230); c.stroke(); c.fillStyle = '#8a5a30'; rr(130, -230, 100, 70, 8); c.fill();
  c.save(); c.translate(180, -195); c.scale(.22, .22); grapes(0, 0, 1, GR.white, 0, 2); c.restore();
  if (mark > 0) { c.save(); c.globalAlpha = Math.min(1, mark); c.fillStyle = '#f6f2ea'; c.font = '800 66px Fraunces'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.translate(0, -60); c.rotate(-.06); c.fillText('Est', 0, 0); c.restore(); } c.restore(); }
function road(t, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = '#d8c8a0'; c.beginPath(); c.moveTo(380, 1560); c.bezierCurveTo(420, 1300, 760, 1200, 600, 1000); c.bezierCurveTo(500, 880, 620, 800, 560, 700); c.lineTo(590, 700); c.bezierCurveTo(660, 800, 540, 880, 640, 1000); c.bezierCurveTo(820, 1200, 520, 1300, 700, 1560); c.closePath(); c.fill(); c.restore(); }
function mitre(x, y, s, k) {   // a bishop's mitre (white, gold trim, two lappets) beside a crozier
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  c.strokeStyle = '#d4a03a'; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(190, 240); c.lineTo(190, -120); c.stroke(); c.lineWidth = 14; c.beginPath(); c.arc(150, -120, 40, 0, Math.PI, true); c.stroke();
  c.fillStyle = '#d4a03a'; [[-70, 100], [70, 100]].forEach(([a, b]) => { rr(a - 16, b, 32, 120, 6); c.fill(); });
  const P = () => { c.beginPath(); c.moveTo(-110, 110); c.lineTo(-100, -20); c.quadraticCurveTo(-90, -120, -12, -190); c.lineTo(0, -150); c.lineTo(12, -190); c.quadraticCurveTo(90, -120, 100, -20); c.lineTo(110, 110); c.closePath(); };
  c.fillStyle = '#f6f0e2'; P(); c.fill(); c.strokeStyle = '#d4a03a'; c.lineWidth = 10; c.lineJoin = 'round'; P(); c.stroke(); c.fillStyle = '#d4a03a'; c.fillRect(-12, -150, 24, 260); c.fillRect(-110, 60, 220, 26);
  c.fillStyle = '#b3262e'; c.beginPath(); c.arc(0, -40, 14, 0, 7); c.fill(); c.restore(); }
function hilltown(x, y, s, k, t, lake) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); if (lake) { c.fillStyle = '#7fb0d8'; c.beginPath(); c.ellipse(260, 160, 330, 70, 0, 0, 7); c.fill(); }
  c.fillStyle = '#8fae5a'; c.beginPath(); c.moveTo(-460, 220); c.quadraticCurveTo(-200, -60, 0, -80); c.quadraticCurveTo(200, -60, 460, 220); c.closePath(); c.fill(); c.fillStyle = '#4f7a2a'; for (let r = 0; r < 3; r++) for (let i = 0; i < 12; i++) { c.beginPath(); c.arc(-330 + i * 60 + r * 8, 120 + r * 34, 8, 0, 7); c.fill(); }
  [[-140, -80, 60, 70], [-70, -100, 60, 90], [0, -90, 70, 70], [80, -80, 56, 60]].forEach(([a, b, w, h]) => { c.fillStyle = '#efe2c6'; c.fillRect(a, b - h, w, h); c.fillStyle = '#9a4a2a'; c.beginPath(); c.moveTo(a - 8, b - h); c.lineTo(a + w / 2, b - h - 34); c.lineTo(a + w + 8, b - h); c.closePath(); c.fill(); });
  c.fillStyle = '#efe2c6'; c.beginPath(); c.arc(30, -200, 50, Math.PI, 0); c.fill(); c.fillRect(-20, -200, 100, 30); c.restore(); }
function basilica(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#e2d6bc'; c.beginPath(); c.moveTo(-260, 220); c.lineTo(-260, -60); c.lineTo(0, -220); c.lineTo(260, -60); c.lineTo(260, 220); c.closePath(); c.fill();
  c.fillStyle = '#5a3a22'; c.beginPath(); c.moveTo(-60, 220); c.lineTo(-60, 60); c.arc(0, 60, 60, Math.PI, 0); c.lineTo(60, 220); c.closePath(); c.fill(); c.strokeStyle = '#b8a888'; c.lineWidth = 10; c.beginPath(); c.arc(0, -60, 50, 0, 7); c.stroke();
  [-160, 160].forEach((d) => { c.fillStyle = '#5a3a22'; c.beginPath(); c.moveTo(d - 30, 120); c.lineTo(d - 30, 20); c.arc(d, 20, 30, Math.PI, 0); c.lineTo(d + 30, 120); c.closePath(); c.fill(); }); c.restore(); }
function slab(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#c8bca2'; rr(-220, -110, 440, 220, 10); c.fill(); c.strokeStyle = '#a89878'; c.lineWidth = 8; rr(-200, -90, 400, 180, 8); c.stroke(); c.restore(); estMarks(x, y, 64 * z, 1, 3, '#5a4a30'); }
function docBottle(x, y, s, k) { if (k <= 0) return; bottleB(x, y, s, k, { glass: '#a8b878', capsule: '#c9a24a' }); c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#f6ecd4'; rr(-58, 2, 116, 112, 6); c.fill(); c.restore(); estMarks(x, y + 58 * s, 18 * s, 1, 3); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); glass(540, 1200, 1.15, WH[0], WH[1], .6, t); estMarks(540, 760, 80, io(seg(t, T.tre - .3, T.esc + .3)), 3, K.gold); }
function shLegend(t) { bgPaper(t, .1); road(t, pop(t, S.legend + .05, .45)); calendarPage(260, 700, .5, pop(t, T.y11 - .3, .45), '1111', ''); mitre(540, 1150, 1.1, pop(t, T.ves - .3, .45)); tag(TX.bishop, 540, 1380, pop(t, T.ves - .2, .45), true, 42); tag(TX.a2, 760, 600, pop(t, T.leg - .2, .45), false, 40); }
function shServant(t) { bgPaper(t, .1); road(t, 1); [[330, 1080, 0], [760, 980, 1]].forEach(([x, y, i]) => door(x, y, .8, pop(t, T.loc - .6 + i * .2, .45), 0, t)); tag(TX.servant, 540, 520, pop(t, T.ser - .3, .45), true, 46); }
function shEst(t) { bgPaper(t, .1); door(540, 1100, 1.25, 1, seg(t, T.scr - .2, T.est + .3), t); tag(TX.est, 540, 520, pop(t, T.lat - .3, .45), true, 54); }
function shMtf(t) { bgPaper(t, .1); hilltown(540, 1250, 1, pop(t, T.mon - .3, .45), t, false); tag(TX.mtf, 540, 520, pop(t, T.mon - .1, .45), true, 50); estMarks(540, 760, 110, io(seg(t, T.sc2 - .2, T.e3 + .3))); }
function shStayed(t) { bgPaper(t, .1); hilltown(540, 1250, 1, 1, t, false); mitre(540, 860, .7, pop(t, T.fer - .4, .45)); estMarks(540, 560, 90, 1); }
function shTomb(t) { bgPaper(t, .1); basilica(540, 1000, 1.1, pop(t, S.tomb + .05, .45)); slab(540, 1380, .8, pop(t, T.fla - .2, .45)); tag(TX.tomb, 540, 520, pop(t, T.fla - .3, .45), true, 50); }
function shDoc(t) { bgPaper(t, .1); hilltown(540, 1200, .95, 1, t, true); docBottle(860, 1180, .9, pop(t, T.doc - .4, .45)); tag(TX.doc, 540, 520, pop(t, T.doc - .2, .45), true, 40); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1810'); g.addColorStop(1, '#3a2c14'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); estMarks(540, 1000, 100, 1, 3, '#f3d488'); glass(540, 1320, .7, WH[0], WH[1], .6, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.legend - .05, shLegend, 0, 1], [S.servant - .05, shServant, 0, 1], [S.est - .05, shEst, 0, 1], [S.mtf - .05, shMtf, 0, 1], [S.stayed - .05, shStayed, 0, 1],
  [S.tomb - .05, shTomb, 0, 1], [S.doc - .05, shDoc, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
