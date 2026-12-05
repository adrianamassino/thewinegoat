/* Reel "Why wine bottles are dark" (Dec 2026) — uses kit.js, uses art.js. Light, above all blue and ultraviolet, starts reactions in
   wine that give "lightstrike" (gusto di luce): smells of cooked cabbage and damp cardboard, in clear glass in as little as an hour;
   amber glass blocks 90% or more of the harmful light, green roughly half (upwards of 50%, depending on the shade), clear glass as little
   as 10%; sparkling wines and rosés in clear bottles are the most at risk; so wine is kept in the dark (Jancis Robinson, "The increasing
   problem of lightstrike"; Fracassetti et al., Trends in Food Science & Technology 2021). Everything is drawn. */
'use strict';
kitScenes(['hook', 'light', 'taste', 'fast', 'amber', 'green', 'clear', 'risk', 'dark', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-resting-by-barrel-with-red-wine.webp']]);
const T = {
  scu: wordT(LI('hook'), 'scure', .9), h2: LNt('hook', 1), luc: wordT(LI('hook', 1), 'luce', .9),
  blu: wordT(LI('light'), 'blu', .35), ult: wordT(LI('light'), 'ultravioletta', .5), rea: wordT(LI('light'), 'reazioni', .75),
  gus: wordT(LI('taste'), 'gusto', .35), cav: wordT(LI('taste'), 'cavolo', .65), car: wordT(LI('taste'), 'cartone', .85),
  fre: wordT(LI('fast'), 'fretta', .25), tra: wordT(LI('fast'), 'trasparente', .6), ora: wordT(LI('fast'), 'unora', .95),
  amb: wordT(LI('amber'), 'ambra', .25), nov: wordT(LI('amber'), 'novanta', .45), ver: wordT(LI('green'), 'verde', .2), met: wordT(LI('green'), 'metà', .9),
  tr2: wordT(LI('clear'), 'trasparente', .3), die: wordT(LI('clear'), 'dieci', .8),
  ris: wordT(LI('risk'), 'rischio', .2), spu: wordT(LI('risk'), 'spumanti', .5), ros: wordT(LI('risk'), 'rosati', .75),
  bui: wordT(LI('dark'), 'buio', .9), p2: wordT(LI('pay'), 'amico', .7),
};
const GL = [['#6a3a10', 'ambra', .9, 'p90'], ['#2f5a2a', 'verde', .5, 'p50'], ['rgba(225,236,230,.92)', 'trasparente', .1, 'p10']];
/* ---------- drawings ---------- */
function rays(x, y, t, k, cols = ['rgba(120,120,255,.28)', 'rgba(170,110,255,.24)', 'rgba(255,220,120,.22)']) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); for (let i = 0; i < 9; i++) { const an = .55 + i * .09 + Math.sin(t + i) * .01;
  c.strokeStyle = cols[i % cols.length]; c.lineWidth = 26; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(an) * 1500, y + Math.sin(an) * 1500); c.stroke(); } c.restore(); }
function clock(x, y, r, k, u) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); disc(0, 0, r, { bg: '#fffaf0' }); c.fillStyle = 'rgba(176,38,46,.25)'; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r - 22, -Math.PI / 2, -Math.PI / 2 + u * Math.PI * 2); c.closePath(); c.fill();
  c.strokeStyle = K.ink; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(-Math.PI / 2 + u * Math.PI * 2) * (r - 34), Math.sin(-Math.PI / 2 + u * Math.PI * 2) * (r - 34)); c.stroke(); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -(r - 60) * .6); c.stroke(); c.restore(); }
function blockBar(x, y, k, frac, lab) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(94,18,48,.12)'; rr(x - 26, y - 300, 52, 300, 14); c.fill(); const f = frac * Math.min(1, k); c.fillStyle = K.wine; rr(x - 26, y - 300 * f, 52, 300 * f, 14); c.fill(); c.restore(); tag(lab, x, y + 50, k, true, 40); }
function lightCol(t, i, k, kb) { const [glassC, name, frac, lab] = GL[i], x = 200 + i * 340; bottleB(x, 760, .9, k, { glass: glassC, capsule: '#7a1428', band: K.wine }); tag(TX[['amber', 'green', 'clear'][i]], x, 1040, k, false, 38); blockBar(x, 1420, kb, frac, TX[lab]); }
function cellarDark(t, a = 1) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#120a08'); g.addColorStop(1, '#2a1810'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#3a2418'; for (let r = 0; r < 7; r++) for (let i = 0; i < 8; i++) { const x = 120 + i * 120 + (r % 2) * 60, y = 640 + r * 120; c.beginPath(); c.arc(x, y, 44, 0, 7); c.fill(); c.fillStyle = '#1e120c'; c.beginPath(); c.arc(x, y, 30, 0, 7); c.fill(); c.fillStyle = '#5a1420'; c.beginPath(); c.arc(x, y, 14, 0, 7); c.fill(); c.fillStyle = '#3a2418'; }
  const lg = c.createRadialGradient(540, 420, 10, 540, 420, 420); lg.addColorStop(0, `rgba(255,190,110,${.35 * a})`); lg.addColorStop(1, 'rgba(255,190,110,0)'); c.fillStyle = lg; c.fillRect(0, 0, W, 1000); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .1); rays(-60, -60, t, seg(t, T.h2 - .6, T.h2 + .4)); [0, 1, 2].forEach((i) => bottleB(250 + i * 290, 1000, 1, pop(t, .3 + i * .12, .45), { glass: GL[i][0], capsule: '#7a1428', band: K.wine }));
  title2(TX.a1, TX.a2, 400, pop(t, .15, .5), false, 92); tag(TX.light, 540, 1380, pop(t, T.luc - .3, .45), true, 56); }
function shLight(t) { bgPaper(t, .1); sun(150, 300, 80, t); rays(150, 300, t, seg(t, S.light, S.light + .6)); bottleB(640, 1000, 1.2, pop(t, S.light + .1, .45), { glass: GL[2][0], capsule: '#7a1428', label: '#f6ecd4', band: K.wine });
  const mk = pop(t, T.rea - .4, .45); if (mk > 0) { molecule(640, 960, .45, t, mk); sparkle(640, 960, seg(t, T.rea - .2, T.rea + .6), 10, 50, '#8a7ae0'); }
  tag(TX.uv, 540, 470, pop(t, T.blu - .2, .45), true, 46); tag(TX.react, 640, 1330, pop(t, T.rea - .3, .45), false, 44); }
function shTaste(t) { bgPaper(t, .1); glass(540, 860, Math.min(1, pop(t, S.taste + .05, .45)), '#f2e4a0', '#d9c060', .8, t); qmark(760, 600, 60, pop(t, S.taste + .3, .45));
  stamp(TX.gl, 540, 470, pop(t, T.gus - .3, .4), -.06); aromaDisc('cabbage', 280, 1240, pop(t, T.cav - .3, .45), TX.cab, { r: 96 }); aromaDisc('cardboard', 800, 1240, pop(t, T.car - .3, .45), TX.card, { r: 96 }); }
function shFast(t) { bgPaper(t, .1); sun(880, 330, 70, t); rays(880, 330, t, .8, ['rgba(255,220,120,.25)']); bottleB(330, 960, 1.1, pop(t, S.fast + .05, .45), { glass: GL[2][0], capsule: '#7a1428', band: K.wine });
  clock(780, 900, 150, pop(t, T.fre - .3, .45), io(seg(t, T.fre, CE.fast - .2))); tag(TX.clear, 330, 1290, pop(t, T.tra - .3, .45), false, 40); tag(TX.hour, 780, 1130, pop(t, T.ora - .4, .45), true, 46); }
function shAmber(t) { bgPaper(t, .1); lightCol(t, 0, pop(t, S.amber + .05, .45), pop(t, T.nov - .3, .5)); tag(TX.block, 540, 430, pop(t, S.amber + .2, .45), true, 46); }
function shGreen(t) { bgPaper(t, .1); lightCol(t, 0, 1, 1); lightCol(t, 1, pop(t, S.green + .05, .45), pop(t, T.met - .4, .5)); tag(TX.block, 540, 430, 1, true, 46); }
function shClear(t) { bgPaper(t, .1); lightCol(t, 0, 1, 1); lightCol(t, 1, 1, 1); lightCol(t, 2, pop(t, S.clear + .05, .45), pop(t, T.die - .4, .5)); tag(TX.block, 540, 430, 1, true, 46); }
function shRisk(t) { bgPaper(t, .1); flute(330, 960, 1.15, pop(t, S.risk + .1, .45), t, '#f2e2a0'); bottleB(770, 960, 1.05, pop(t, S.risk + .25, .45), { glass: 'rgba(240,170,185,.95)', capsule: '#e0a0b0', label: '#fff6f0', band: '#e0708a' });
  warn(540, 520, 80, pop(t, T.ris - .3, .45)); tag(TX.spark, 330, 1290, pop(t, T.spu - .3, .45), false, 40); tag(TX.rose, 770, 1290, pop(t, T.ros - .3, .45), false, 40); tag(TX.risk, 540, 1420, pop(t, T.ris - .1, .45), true, 46); }
function shDark(t) { cellarDark(t, 1 - seg(t, T.bui - .4, T.bui + .4) * .6); tag(TX.dark, 540, 430, pop(t, T.bui - .3, .45), true, 56); }
function shPay(t) { cellarDark(t, .5); const cg = c.createRadialGradient(540, 1400, 10, 540, 1400, 300); cg.addColorStop(0, 'rgba(255,200,120,.35)'); cg.addColorStop(1, 'rgba(255,200,120,0)'); c.fillStyle = cg; c.fillRect(0, 1000, W, 800);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .3); }
SH = [[0, shHook, 0, 1], [S.light - .05, shLight, 0, 1], [S.taste - .05, shTaste, 0, 1], [S.fast - .05, shFast, 0, 1], [S.amber - .05, shAmber, 0, 1], [S.green - .05, shGreen, 0, 1],
  [S.clear - .05, shClear, 0, 1], [S.risk - .05, shRisk, 0, 1], [S.dark - .05, shDark, 1, 0], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
