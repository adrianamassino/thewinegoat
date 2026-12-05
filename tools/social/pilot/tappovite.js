/* Reel "Screw cap: a cheap wine?" (Dec 2026) — uses kit.js, uses art.js. The wine screw cap was developed in the late 1960s and early
   1970s by a French company at the request of an Australian winery; first commercial use in 1972 by a Swiss winery; in July 2000 a group
   of Clare Valley Riesling producers (Australia) bottled under screw cap; it reduces cork taint (though TCA is still possible) and keeps
   freshness; in New Zealand it went from 1% of bottles in 2001 to 70% in 2004; its effect on decades-long ageing is still debated
   (Wikipedia, "Screw cap (wine)"; Jancis Robinson, "Australian consumers won over by screwcaps"). No brand is named or drawn. */
'use strict';
kitScenes(['hook', 'born', 'first', 'clare', 'taint', 'fresh', 'nz', 'debate', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-detective-with-magnifying-glass-and-red-wine.webp']]);
const T = {
  vit: wordT(LI('hook'), 'vite', .3), sca: wordT(LI('hook'), 'scadente', .95),
  ses: wordT(LI('born'), 'sessanta', .35), aus: wordT(LI('born'), 'australiana', .7), fra: wordT(LI('born'), 'francese', .97),
  com: wordT(LI('first'), 'commerciale', .4), y72: wordT(LI('first'), '1972', .7), svi: wordT(LI('first'), 'svizzera', .97),
  y00: wordT(LI('clare'), '2000', .05), rie: wordT(LI('clare'), 'riesling', .4), cla: wordT(LI('clare'), 'clare', .55),
  tap: wordT(LI('taint'), 'tappo', .4), rov: wordT(LI('taint'), 'rovinare', .6), sug: wordT(LI('taint'), 'sughero', .97),
  fre: wordT(LI('fresh'), 'freschezza', .45), aro: wordT(LI('fresh'), 'aromatici', .97),
  nz: wordT(LI('nz'), 'zelanda', .2), y01: wordT(LI('nz'), '2001', .6), p70: wordT(LI('nz'), '70', .8), y04: wordT(LI('nz'), '2004', .97),
  inv: wordT(LI('debate'), 'invecchiamento', .35), dib: wordT(LI('debate'), 'dibattito', .7),
  p2: wordT(LI('pay'), 'fare', .7),
};
const WH = ['#f1edb8', '#ddd38a'];
/* ---------- drawings ---------- */
function capBottle(x, y, s, k, o = {}) {   // a bottle closed with a screw cap (a long silver capsule with a thread line)
  if (k <= 0) return; const tall = o.tall; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(20,10,5,.4)'; c.shadowBlur = 24; c.fillStyle = o.glass || '#4a5a2a';
  if (tall) { c.beginPath(); c.moveTo(-18, -300); c.lineTo(18, -300); c.lineTo(18, -170); c.bezierCurveTo(30, -100, 62, -80, 62, 0); c.lineTo(62, 200); c.quadraticCurveTo(62, 218, 44, 218); c.lineTo(-44, 218); c.quadraticCurveTo(-62, 218, -62, 200); c.lineTo(-62, 0); c.bezierCurveTo(-62, -80, -30, -100, -18, -170); c.closePath(); c.fill(); }
  else { c.beginPath(); c.moveTo(-19, -250); c.lineTo(19, -250); c.lineTo(19, -150); c.quadraticCurveTo(21, -108, 62, -90); c.quadraticCurveTo(72, -82, 72, -58); c.lineTo(72, 170); c.quadraticCurveTo(72, 192, 50, 192); c.lineTo(-50, 192); c.quadraticCurveTo(-72, 192, -72, 170); c.lineTo(-72, -58); c.quadraticCurveTo(-72, -82, -62, -90); c.quadraticCurveTo(-21, -108, -19, -150); c.closePath(); c.fill(); }
  c.shadowColor = 'transparent'; const top = tall ? -300 : -250, g = c.createLinearGradient(-22, 0, 22, 0); g.addColorStop(0, '#8a929a'); g.addColorStop(.45, '#f2f4f6'); g.addColorStop(1, '#7a828a'); c.fillStyle = g; rr(-22, top - 16, 44, 110, 6); c.fill();
  c.strokeStyle = 'rgba(90,98,106,.7)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-22, top + 20); c.lineTo(22, top + 20); c.stroke(); c.fillStyle = 'rgba(255,255,255,.14)'; rr(tall ? -52 : -60, -40, 12, 200, 6); c.fill();
  c.fillStyle = '#f6ecd4'; rr(-50, 30, 100, 90, 6); c.fill(); c.restore(); }
function cork(x, y, s, k, rot = 0) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#d3a565'; rr(-50, -110, 100, 220, 20); c.fill(); c.fillStyle = 'rgba(120,80,30,.35)'; for (let i = 0; i < 16; i++) { c.beginPath(); c.arc(-40 + rnd(i) * 80, -95 + rnd(i + 30) * 190, 3 + rnd(i + 60) * 4, 0, 7); c.fill(); }
  c.fillStyle = '#7a2a44'; c.beginPath(); c.ellipse(0, 108, 50, 12, 0, 0, 7); c.fill(); c.restore(); }
function flagCH(x, y, w, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); c.fillStyle = '#da291c'; rr(-w / 2, -w / 2, w, w, 8); c.fill(); c.fillStyle = '#fff'; const a = w * .19, b = w * .6; c.fillRect(-a / 2, -b / 2, a, b); c.fillRect(-b / 2, -a / 2, b, a); c.restore(); }
function bars(x, y, k, a, b, t) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const H0 = 560; c.fillStyle = 'rgba(122,83,32,.15)'; rr(x - 250, y - H0, 160, H0, 20); c.fill(); rr(x + 90, y - H0, 160, H0, 20); c.fill();
  c.fillStyle = '#9aa4ac'; const ha = Math.max(14, H0 * .01 * a), hb = H0 * .7 * b; rr(x - 250, y - ha, 160, ha, 10); c.fill(); rr(x + 90, y - hb, 160, hb, 20); c.fill(); c.restore();
  txt('1%', x - 170, y - ha - 40, 48, { w: 800, col: K.ink }); if (b > 0) txt('70%', x + 170, y - hb - 40, 48, { w: 800, col: K.ink }); txt('2001', x - 170, y + 50, 40, { w: 800, col: K.bronze }); txt('2004', x + 170, y + 50, 40, { w: 800, col: K.bronze }); }
function mustyLines(x, y, k, t) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = '#8a8a6a'; c.lineWidth = 7; c.lineCap = 'round'; for (let i = 0; i < 3; i++) { c.beginPath(); for (let j = 0; j <= 10; j++) { const u = j / 10; c.lineTo(x - 50 + i * 50 + Math.sin(u * 9 + t * 3 + i) * 12, y - u * 130); } c.stroke(); } c.restore(); }
function aromaUp(x, y, k, t) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = '#b07ac0'; c.lineWidth = 7; c.lineCap = 'round'; for (let i = 0; i < 3; i++) { const ph = (t * .5 + i / 3) % 1; c.beginPath(); for (let j = 0; j <= 12; j++) { const u = j / 12; c.lineTo(x - 50 + i * 50 + Math.sin(u * 8 + i) * 16, y - u * 150 - ph * 30); } c.stroke(); } c.restore(); }
function balance(x, y, s, k, t, L, R) {   // scales gently rocking; L and R draw what sits on each pan (local units, pan rim at 0,0)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = K.bronze; c.fillStyle = K.bronze; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -60); c.lineTo(0, 160); c.moveTo(-70, 160); c.lineTo(70, 160); c.stroke();
  const a = Math.sin(t * 1.4) * .08; c.save(); c.translate(0, -60); c.rotate(a); c.beginPath(); c.moveTo(-200, 0); c.lineTo(200, 0); c.stroke(); [-200, 200].forEach((d) => { c.beginPath(); c.moveTo(d, 0); c.lineTo(d - 50, 90); c.moveTo(d, 0); c.lineTo(d + 50, 90); c.stroke(); c.beginPath(); c.ellipse(d, 94, 64, 14, 0, 0, Math.PI); c.fill(); const f = d < 0 ? L : R; if (f) { c.save(); c.translate(d, 94); c.rotate(-a); f(); c.restore(); } }); c.restore(); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .1); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); capBottle(420, 1140, 1.3, pop(t, .35, .5)); medal(800, 900, 1, pop(t, T.sca - .4, .45), '★'); }
function shBorn(t) { bgPaper(t, .1); tag(TX.y70, 540, 470, pop(t, T.ses - .3, .45), true, 50); flagAU(300, 760, 260, pop(t, T.aus - .4, .45)); flagVert(780, 760, 260, pop(t, T.fra - .4, .45), ['#0055a4', '#f4f5f0', '#ef4135']); capBottle(540, 1250, .9, pop(t, S.born + .1, .45)); }
function shFirst(t) { bgPaper(t, .1); calendarPage(330, 760, .6, pop(t, S.first + .1, .45), '1972', ''); flagCH(780, 760, 220, pop(t, T.svi - .4, .45)); capBottle(540, 1250, .9, 1, { glass: '#a8b878' }); tag(TX.y72, 540, 470, pop(t, T.y72 - .2, .45), true, 46); }
function shClare(t) { bgPaper(t, .1); capBottle(330, 1150, 1.1, pop(t, S.clare + .05, .45), { tall: true, glass: '#7a8a3a' }); glass(760, 1250, .95, WH[0], WH[1], .6, t); tag(TX.clare, 540, 470, pop(t, T.cla - .3, .45), true, 46); }
function shTaint(t) { bgPaper(t, .1); cork(300, 1000, 1.4, pop(t, S.taint + .1, .45), -.2); crossX(300, 1000, 140, pop(t, T.sug - .3, .45)); glass(760, 1250, .95, '#7a1a3a', '#3a0a1a', .6, t); mustyLines(760, 960, seg(t, T.rov - .5, T.rov + .3) * (1 - seg(t, T.sug, T.sug + .5)), t); tag(TX.taint, 540, 470, pop(t, T.tap - .2, .45), true, 42); }
function shFresh(t) { bgPaper(t, .1); capBottle(300, 1150, 1.1, 1, { tall: true, glass: '#7a8a3a' }); glass(760, 1250, .95, WH[0], WH[1], .6, t); aromaUp(760, 960, pop(t, T.fre - .4, .45), t); tag(TX.fresh, 540, 470, pop(t, T.fre - .2, .45), true, 48); }
function shNz(t) { bgPaper(t, .1); flagNZ(540, 640, 200, pop(t, T.nz - .4, .45)); bars(540, 1300, pop(t, T.y01 - .5, .45), 1, io(seg(t, T.p70 - .6, T.p70 + .3)), t); tag(TX.nz, 540, 470, pop(t, T.nz - .3, .45), true, 40); }
function shDebate(t) { bgPaper(t, .1); const ck = pop(t, T.inv - .2, .45), bk = pop(t, T.inv, .45); balance(540, 1020, 1.2, pop(t, S.debate + .05, .45), t, () => cork(0, -22, .42, ck, 1.57), () => capBottle(0, -64, .333, bk)); qmark(540, 700, 64, pop(t, T.dib - .4, .45)); tag(TX.debate, 540, 470, pop(t, T.dib - .3, .45), true, 40); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); cork(330, 1240, .9, 1, -.2); capBottle(760, 1250, .9, 1); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.born - .05, shBorn, 0, 1], [S.first - .05, shFirst, 0, 1], [S.clare - .05, shClare, 0, 1], [S.taint - .05, shTaint, 0, 1], [S.fresh - .05, shFresh, 0, 1],
  [S.nz - .05, shNz, 0, 1], [S.debate - .05, shDebate, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
