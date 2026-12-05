/* Reel "Why pour wine into a decanter?" (Dec 2026) — uses kit.js, uses art.js. Two reasons: to separate an aged red from its sediment
   (stand the bottle upright for a day, pour slowly with a light under the neck, stop when the sediment reaches it), and to aerate a
   young, closed wine (a young full-bodied red an hour or more before serving); very old wines can fade quickly in the air (Wine
   Spectator, "Decanting 101"; WSET Level 3, wine service). Everything is drawn. */
'use strict';
kitScenes(['hook', 'sed', 'up', 'pour', 'air', 'time', 'old', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-reading-wine-books-with-red-wine.webp']]);
const T = {
  car: wordT(LI('hook'), 'caraffa', .9), h2: LNt('hook', 1), due: wordT(LI('hook', 1), 'due', .9),
  inv: wordT(LI('sed'), 'invecchiati', .3), dep: wordT(LI('sed'), 'deposito', .55), bot: wordT(LI('sed'), 'bottiglia', .95),
  pie: wordT(LI('up'), 'piedi', .35), gio: wordT(LI('up'), 'giorno', .5), fon: wordT(LI('up'), 'fondo', .95),
  pia: wordT(LI('pour'), 'piano', .2), luc: wordT(LI('pour'), 'luce', .4), fer: wordT(LI('pour'), 'ferma', .7), de2: wordT(LI('pour'), 'deposito', .95),
  oss: wordT(LI('air'), 'lossigeno', .2), gio2: wordT(LI('air'), 'giovani', .55), apr: wordT(LI('air'), 'aprirsi', .95),
  ora: wordT(LI('time'), 'unora', .55), ser: wordT(LI('time'), 'servirlo', .95),
  vec: wordT(LI('old'), 'vecchi', .4), spe: wordT(LI('old'), 'spegnersi', .8),
  p2: wordT(LI('pay'), 'scopo', .8),
};
const DW = ['#8a1a2a', '#3a0812'];
/* ---------- drawings ---------- */
function decanter(x, y, s, k, t, level = .45, swirl = 0) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  const shape = () => { c.beginPath(); c.moveTo(-34, -300); c.lineTo(34, -300); c.lineTo(30, -150); c.bezierCurveTo(60, -80, 230, 40, 230, 150); c.quadraticCurveTo(230, 210, 170, 210); c.lineTo(-170, 210); c.quadraticCurveTo(-230, 210, -230, 150); c.bezierCurveTo(-230, 40, -60, -80, -30, -150); c.closePath(); };
  c.fillStyle = 'rgba(255,255,255,.35)'; shape(); c.fill(); c.save(); shape(); c.clip(); const top = 210 - 300 * level; c.fillStyle = DW[0]; c.beginPath(); c.moveTo(-240, top + Math.sin(t * 3) * 8 * swirl);
  for (let xx = -240; xx <= 240; xx += 20) c.lineTo(xx, top + Math.sin(xx / 60 + t * 4) * 10 * swirl); c.lineTo(240, 220); c.lineTo(-240, 220); c.closePath(); c.fill(); c.restore();
  c.strokeStyle = 'rgba(120,110,90,.6)'; c.lineWidth = 6; shape(); c.stroke(); c.fillStyle = 'rgba(255,255,255,.4)'; rr(-180, 40, 20, 120, 10); c.fill(); c.restore(); }
function sedBottle(x, y, s, k, rot, settle, t) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); bottleB(0, 0, s, k, { glass: '#2a2a1e', capsule: '#7a1428', label: '#e8d8b0', band: '#8a5a2a' });
  c.scale(s * Math.min(k, 1.05), s * Math.min(k, 1.05)); c.fillStyle = 'rgba(40,20,10,.85)'; for (let i = 0; i < 40; i++) { const px = -55 + rnd(i) * 110, py0 = -40 + rnd(i + 5) * 200, py = lerp(py0, 170 - rnd(i + 2) * 18, settle); c.beginPath(); c.arc(px, py, 3 + rnd(i + 1) * 3, 0, 7); c.fill(); } c.restore(); }
function candle(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); const g = c.createRadialGradient(0, -120, 5, 0, -120, 160); g.addColorStop(0, 'rgba(255,210,120,.6)'); g.addColorStop(1, 'rgba(255,210,120,0)'); c.fillStyle = g; c.fillRect(-160, -280, 320, 320);
  c.fillStyle = '#f4ead0'; rr(-30, -80, 60, 160, 8); c.fill(); c.fillStyle = '#f2a83a'; c.beginPath(); c.ellipse(Math.sin(t * 7) * 3, -110, 14, 30 + Math.sin(t * 9) * 3, 0, 0, 7); c.fill(); c.fillStyle = '#fff2b0'; c.beginPath(); c.ellipse(0, -104, 6, 14, 0, 0, 7); c.fill(); c.restore(); }
function o2(x, y, r, a) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(255,255,255,.92)'; c.strokeStyle = 'rgba(63,127,166,.7)'; c.lineWidth = 4; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.stroke(); txt('O₂', x, y + 2, r * .7, { w: 800, col: '#3f7fa6' }); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .1); decanter(540, 1000, 1.25, pop(t, .3, .5), t, .42, .4); title2(TX.a1, '', 400, pop(t, .15, .5), false, 104);
  const dk = pop(t, T.due - .4, .45); if (dk > 0) { disc(250, 640, 70); txt('1', 250, 648, 80, { serif: true, w: 800, col: K.wine }); disc(830, 640, 70); txt('2', 830, 648, 80, { serif: true, w: 800, col: K.wine }); } tag(TX.two, 540, 1400, dk, true, 50); }
function shSed(t) { bgPaper(t, .1); sedBottle(540, 900, 1.3, pop(t, S.sed + .05, .5), -1.45 * (1 - seg(t, 0, 1)) * 0 + .0, 0, t); tag(TX.one, 540, 430, pop(t, S.sed + .1, .45), true, 50); tag(TX.old, 540, 1320, pop(t, T.inv - .3, .45), false, 44); }
function shUp(t) { bgPaper(t, .1); sedBottle(400, 900, 1.3, 1, 0, io(seg(t, T.gio - .2, T.fon + .2)), t); calendarPage(820, 720, .55, pop(t, T.gio - .5, .45), '24 h', ''); tag(TX.up, 540, 1360, pop(t, T.pie - .3, .45), true, 44); }
function shPour(t) { bgPaper(t, .1); const tilt = -1.15 * io(seg(t, S.pour, T.pia)); decanter(720, 1180, .75, 1, t, .1 + .25 * seg(t, T.pia, T.fer), .3); candle(380, 1150, 1, pop(t, T.luc - .4, .45), t);
  c.save(); c.translate(380, 760); c.rotate(tilt); bottleB(0, 0, 1.1, 1, { glass: 'rgba(40,40,30,.85)', capsule: '#7a1428', label: '#e8d8b0', band: '#8a5a2a' }); c.restore();
  if (t > T.pia) { c.fillStyle = DW[0]; c.fillRect(640 + Math.sin(t * 10) * 2, 860, 12, 260); } tag(TX.light, 380, 1400, pop(t, T.luc - .2, .45), false, 40); stamp(TX.stop, 760, 560, pop(t, T.fer - .2, .4), -.06); }
function shAir(t) { bgPaper(t, .1); decanter(540, 1000, 1.2, pop(t, S.air + .05, .5), t, .4, 1); for (let i = 0; i < 6; i++) { const ph = (t * .3 + i / 6) % 1; o2(i % 2 ? 860 : 220, 1300 - ph * 700, 46, seg(t, T.oss - .4, T.oss + .2) * Math.sin(ph * Math.PI)); }
  tag(TX.twoa, 540, 430, pop(t, S.air + .1, .45), true, 50); tag(TX.young, 540, 1430, pop(t, T.gio2 - .3, .45), false, 44); }
function shTime(t) { bgPaper(t, .1); decanter(330, 1000, .9, 1, t, .4, .3); const ck = pop(t, S.time + .1, .45); if (ck > 0) { c.save(); c.translate(790, 820); c.scale(Math.min(ck, 1.05), Math.min(ck, 1.05)); disc(0, 0, 140, { bg: '#fffaf0' }); const u = io(seg(t, S.time + .2, T.ora + .4));
    c.fillStyle = 'rgba(176,38,46,.25)'; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 118, -Math.PI / 2, -Math.PI / 2 + u * Math.PI * 2); c.closePath(); c.fill(); c.strokeStyle = K.ink; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(-Math.PI / 2 + u * Math.PI * 2) * 96, Math.sin(-Math.PI / 2 + u * Math.PI * 2) * 96); c.stroke(); c.restore(); }
  tag(TX.h1, 790, 1040, pop(t, T.ora - .3, .45), true, 50); }
function shOld(t) { bgPaper(t, .1); sedBottle(330, 920, 1.1, pop(t, S.old + .05, .45), 0, 1, t); const fade = seg(t, T.spe - .3, T.spe + 1); c.save(); c.globalAlpha = 1 - .7 * fade; glass(780, 900, .9, DW[0], DW[1], .8, t); c.restore();
  warn(780, 560, 70, pop(t, T.vec - .3, .45)); tag(TX.fragile, 330, 1300, pop(t, T.vec - .2, .45), true, 42); tag(TX.fade, 780, 1180, pop(t, T.spe - .3, .45), false, 42); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1a0c08'); g.addColorStop(1, '#3a1a10'); c.fillStyle = g; c.fillRect(0, 0, W, H); candle(240, 1360, 1.1, 1, t); decanter(560, 1260, .8, 1, t, .4, .2);
  glass(860, 1320, .6, DW[0], DW[1], .8, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .3); }
SH = [[0, shHook, 0, 1], [S.sed - .05, shSed, 0, 1], [S.up - .05, shUp, 0, 1], [S.pour - .05, shPour, 0, 1], [S.air - .05, shAir, 0, 1], [S.time - .05, shTime, 0, 1],
  [S.old - .05, shOld, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
