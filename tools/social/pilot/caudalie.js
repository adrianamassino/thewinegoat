/* Reel "How long does a sip of wine last?" (Dec 2026) — uses kit.js, uses art.js. After swallowing, aromas stay in the mouth for a few
   seconds: the persistence (length, finish); in France it is measured in caudalies, one caudalie = one second; from Latin cauda, tail;
   up to about five seconds is a short finish; the most complex wines last ten seconds or more; in the WSET Systematic Approach to
   Tasting, length is one of the quality indicators with balance, intensity and complexity (wein.plus glossary, "Caudalie"; WSET Level 3
   SAT). Everything is drawn. */
'use strict';
kitScenes(['hook', 'finish', 'unit', 'latin', 'count', 'short', 'long', 'wset', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-with-glasses-and-pencil-on-wine-books.webp']]);
const T = {
  dur: wordT(LI('hook'), 'dura', .2), bev: wordT(LI('hook'), 'bevuto', .95),
  sor: wordT(LI('finish'), 'sorso', .15), sec: wordT(LI('finish'), 'secondo', .75), per: wordT(LI('finish'), 'persistenza', .97),
  cau: wordT(LI('unit'), 'caudalie', .45), ca1: wordT(LI('unit'), 'caudalia', .7), se2: wordT(LI('unit'), 'secondo', .97),
  lat: wordT(LI('latin'), 'cauda', .45), cod: wordT(LI('latin'), 'coda', .6),
  deg: wordT(LI('count'), 'deglutito', .35), con: wordT(LI('count'), 'conta', .45), spa: wordT(LI('count'), 'spariscono', .97),
  cin: wordT(LI('short'), 'cinque', .3), cor: wordT(LI('short'), 'corta', .97),
  die: wordT(LI('long'), 'dieci', .55), dpi: wordT(LI('long'), '~', .95),
  lun: wordT(LI('wset'), 'lunghezza', .2), equ: wordT(LI('wset'), 'equilibrio', .65), int: wordT(LI('wset'), 'intensità', .8), com: wordT(LI('wset'), 'complessità', .97),
  p2: wordT(LI('pay'), 'finisce', .5),
};
const RED = ['#7a1a3a', '#3a0a1a'];
/* ---------- drawings ---------- */
function watch(x, y, r, k, sec, t) {   // a stopwatch showing whole seconds in the middle; the hand sweeps once every 10 s
  if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#b8862b'; rr(-26, -r - 46, 52, 40, 10); c.fill(); rr(-12, -r - 16, 24, 20, 4); c.fill();
  disc(0, 0, r); c.strokeStyle = K.bronze; c.lineCap = 'round'; for (let i = 0; i < 10; i++) { const an = i / 10 * 6.28 - Math.PI / 2; c.lineWidth = 6; c.beginPath(); c.moveTo(Math.cos(an) * (r - 40), Math.sin(an) * (r - 40)); c.lineTo(Math.cos(an) * (r - 62), Math.sin(an) * (r - 62)); c.stroke(); }
  const an = (sec % 10) / 10 * 6.28 - Math.PI / 2; c.strokeStyle = K.wine; c.lineWidth = 10; c.beginPath(); c.moveTo(Math.cos(an) * r * .5, Math.sin(an) * r * .5); c.lineTo(Math.cos(an) * (r - 54), Math.sin(an) * (r - 54)); c.stroke();   // a ring pointer, the seconds in the middle
  txt(String(Math.max(0, Math.floor(sec))), 0, r * .05, r * .62, { serif: true, w: 800, col: K.ink }); c.restore(); }
function comet(x, y, s, k, len, t) {   // a drop of wine with a long fading tail: the wine's 'cauda'
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); const L = 560 * len;
  const g = c.createLinearGradient(-L, 0, 0, 0); g.addColorStop(0, 'rgba(122,26,58,0)'); g.addColorStop(1, 'rgba(122,26,58,.85)'); c.fillStyle = g; c.beginPath(); c.moveTo(0, -46); c.quadraticCurveTo(-L * .5, -20 + Math.sin(t * 2) * 8, -L, 0); c.quadraticCurveTo(-L * .5, 20 + Math.sin(t * 2 + 1) * 8, 0, 46); c.closePath(); c.fill();
  c.fillStyle = RED[0]; c.beginPath(); c.arc(0, 0, 52, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.4)'; c.beginPath(); c.arc(-16, -18, 12, 0, 7); c.fill(); c.restore(); }
function aromaTrail(x, y, k, fade, t) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k) * (1 - fade); c.strokeStyle = '#b07ac0'; c.lineWidth = 7; c.lineCap = 'round';
  for (let i = 0; i < 3; i++) { const ph = (t * .4 + i / 3) % 1; c.beginPath(); for (let j = 0; j <= 14; j++) { const u = j / 14; c.lineTo(x - 60 + i * 60 + Math.sin(u * 8 + i + t) * 18, y - u * 170 - ph * 40); } c.stroke(); } c.restore(); }
function lenBar(x, y, w, v, k, col, marks) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x - w / 2, y - 26, w, 52, 26); c.fill(); c.fillStyle = col; rr(x - w / 2, y - 26, Math.max(52, w * v), 52, 26); c.fill();
  c.strokeStyle = K.bronze; c.lineWidth = 4; for (let i = 0; i <= 12; i += 2) { const xx = x - w / 2 + i / 12 * w; c.beginPath(); c.moveTo(xx, y + 34); c.lineTo(xx, y + 50); c.stroke(); txt(String(i), xx, y + 78, 28, { w: 800, col: K.bronze }); } c.restore(); }
function scales(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = K.bronze; c.fillStyle = K.bronze; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -80); c.lineTo(0, 80); c.moveTo(-50, 80); c.lineTo(50, 80); c.stroke();
  const a = Math.sin(t * 1.5) * .06; c.save(); c.translate(0, -70); c.rotate(a); c.beginPath(); c.moveTo(-100, 0); c.lineTo(100, 0); c.stroke(); [-100, 100].forEach((d) => { c.beginPath(); c.moveTo(d, 0); c.lineTo(d - 30, 60); c.moveTo(d, 0); c.lineTo(d + 30, 60); c.stroke(); c.beginPath(); c.ellipse(d, 64, 40, 10, 0, 0, Math.PI); c.fill(); }); c.restore(); c.restore(); }
function dial(x, y, s, k, v) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.lineWidth = 22; c.lineCap = 'round'; c.strokeStyle = 'rgba(122,83,32,.18)'; c.beginPath(); c.arc(0, 30, 90, Math.PI, 0); c.stroke();
  c.strokeStyle = K.wine; c.beginPath(); c.arc(0, 30, 90, Math.PI, Math.PI + Math.PI * v); c.stroke(); c.restore(); }
function layers(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); ['#e9c979', '#b07ac0', '#7a1a3a', '#5aa84a'].forEach((col, i) => { c.fillStyle = col; c.globalAlpha = .75; c.beginPath(); c.arc(Math.cos(i * 1.57 + t * .5) * 34, Math.sin(i * 1.57 + t * .5) * 34, 52, 0, 7); c.fill(); }); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .1); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 100); glass(330, 1250, 1.05, RED[0], RED[1], .6, t); watch(780, 1000, 190, pop(t, T.dur - .4, .45), Math.max(0, t - T.dur + .4) * 2, t); }
function shFinish(t) { bgPaper(t, .1); glass(330, 1250, 1.05, RED[0], RED[1], .45, t); aromaTrail(330, 950, pop(t, T.sor, .45), 0, t); watch(780, 900, 180, pop(t, S.finish + .1, .45), Math.max(0, t - T.sor), t); tag(TX.persist, 540, 470, pop(t, T.per - .4, .45), true, 50); }
function shUnit(t) { bgPaper(t, .1); watch(540, 1000, 240, pop(t, S.unit + .05, .45), 1, t); const k = pop(t, T.ca1 - .3, .45); if (k > 0) { c.save(); c.translate(540, 560); const z = Math.min(k, 1.05); c.scale(z, z); tag(TX.unit, 0, 0, 1, true, 54); c.restore(); } }
function shLatin(t) { bgPaper(t, .1); const wk = pop(t, S.latin + .05, .45); if (wk > 0) { c.save(); c.translate(540, 780); const z = Math.min(wk, 1.05); c.scale(z, z); txt('cauda', 0, 0, 170, { serif: true, w: 800, col: K.wine }); c.restore(); }
  comet(760, 1180, 1.05, pop(t, T.lat - .4, .45), io(seg(t, T.lat - .2, T.cod + .6)), t); tag(TX.cauda, 540, 520, pop(t, T.cod - .3, .45), true, 54); }
function shCount(t) { bgPaper(t, .1); const run = Math.max(0, t - T.con + .2); glass(300, 1250, 1, RED[0], RED[1], .45, t); aromaTrail(300, 960, 1, seg(t, T.spa - .8, T.spa), t); watch(780, 950, 200, pop(t, T.deg - .4, .45), Math.min(run, 9.99), t); tag(TX.count, 540, 470, pop(t, T.con - .3, .45), true, 50); }
function shShort(t) { bgPaper(t, .1); lenBar(540, 1000, 820, 5 / 12 * io(seg(t, S.short + .1, T.cin + .3)), pop(t, S.short + .05, .45), '#e9a23a'); tag(TX.short, 540, 760, pop(t, T.cor - .5, .45), true, 46); comet(500, 1350, .6, pop(t, S.short + .2, .45), .35, t); }
function shLong(t) { bgPaper(t, .1); lenBar(540, 1000, 820, lerp(5 / 12, 1, io(seg(t, S.long + .1, T.die + .4))), 1, '#5aa84a'); tag(TX.long, 540, 760, pop(t, T.die - .3, .45), true, 46); comet(700, 1350, .6, 1, lerp(.35, 1, io(seg(t, S.long + .1, T.dpi))), t); }
function shWset(t) { bgPaper(t, .1); const L = TX.blic.split(' · '); [[300, 760, T.equ, 0, (k) => scales(300, 760, .9, k, t)], [780, 760, T.lun, 1, (k) => lenBar(780, 760, 300, .9, k, '#5aa84a')], [300, 1180, T.int, 2, (k) => dial(300, 1180, 1.1, k, .8)], [780, 1180, T.com, 3, (k) => layers(780, 1180, 1.1, k, t)]]
    .forEach(([x, y, a, i, draw]) => { const k = pop(t, a - .4, .45); if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); disc(0, 0, 170, { ring: i === 1 ? K.gold : K.goldL }); c.restore(); draw(k); tag(L[i], x, y + 200, k, i === 1, 36); }); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); comet(820, 1250, 1, 1, 1, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.finish - .05, shFinish, 0, 1], [S.unit - .05, shUnit, 0, 1], [S.latin - .05, shLatin, 0, 1], [S.count - .05, shCount, 0, 1], [S.short - .05, shShort, 0, 1],
  [S.long - .05, shLong, 0, 1], [S.wset - .05, shWset, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
