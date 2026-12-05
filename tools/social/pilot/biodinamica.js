/* Reel "What is biodynamic wine?" (Dec 2026) — uses kit.js, uses art.js. Biodynamics comes from the Agriculture Course, eight lectures
   given by Rudolf Steiner (Austrian philosopher) at Whitsun 1924 in Koberwitz near Breslau (today Kobierzyce, Poland); the farm is seen as
   one living organism; like organic farming, no synthetic chemicals; special preparations: horn manure (500, cow manure in a cow horn
   buried over winter) and horn silica (501, ground quartz in a horn buried over summer, then sprayed on the leaves); many tasks follow
   a calendar of Moon and planets; the effect of the preparations is still debated by scientists, yet many famous producers practise it
   (Section for Agriculture, Goetheanum "Biodynamic agriculture"). Everything is drawn; no portrait of real people, no certification marks. */
'use strict';
kitScenes(['hook', 'steiner', 'organism', 'organic', 'p500', 'p501', 'cal', 'debate', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-with-grape-and-vine-leaf-crown.webp']]);
const T = {
  ott: wordT(LI('hook'), 'otto', .6), y24: wordT(LI('hook'), '1924', .95),
  ste: wordT(LI('steiner'), 'steiner', .25), fil: wordT(LI('steiner'), 'filosofo', .45), kob: wordT(LI('steiner'), 'koberwitz', .7), pol: wordT(LI('steiner'), 'polonia', .95),
  fat: wordT(LI('organism'), 'fattoria', .55), org: wordT(LI('organism'), 'organismo', .85),
  bio: wordT(LI('organic'), 'biologico', .3), sin: wordT(LI('organic'), 'sintesi', .95),
  pre: wordT(LI('p500'), 'preparati', .2), let: wordT(LI('p500'), 'letame', .45), cor: wordT(LI('p500'), 'corno', .65), inv: wordT(LI('p500'), 'linverno', .95),
  qua: wordT(LI('p501'), 'quarzo', .25), est: wordT(LI('p501'), 'lestate', .55), spr: wordT(LI('p501'), 'spruzzata', .8),
  cal: wordT(LI('cal'), 'calendario', .45), lun: wordT(LI('cal'), 'luna', .75), pia: wordT(LI('cal'), 'pianeti', .95),
  dis: wordT(LI('debate'), 'discussi', .35), pro: wordT(LI('debate'), 'produttori', .75),
  p2: wordT(LI('pay'), 'vivente', .95),
};
const SOIL = '#7a5232', SKY = ['#d6e8f0', '#f4ecd2'];
/* ---------- drawings ---------- */
function board(x, y, s, k, t) {   // a lecture blackboard with chalk sketches: sun, moon, a plant, an arrow loop
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#7a5232'; rr(-330, -230, 660, 460, 18); c.fill(); c.fillStyle = '#2e4a3a'; rr(-306, -206, 612, 412, 10); c.fill();
  c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 6; c.lineCap = 'round'; const d = Math.min(1, k);
  c.beginPath(); c.arc(-180, -90, 46, 0, 7 * d); c.stroke(); for (let i = 0; i < 8; i++) { const an = i / 8 * 6.28; c.beginPath(); c.moveTo(-180 + Math.cos(an) * 60, -90 + Math.sin(an) * 60); c.lineTo(-180 + Math.cos(an) * 78, -90 + Math.sin(an) * 78); c.stroke(); }
  c.beginPath(); c.arc(170, -100, 46, -1.2, 2.2); c.quadraticCurveTo(140, -100, 158, -146); c.stroke();
  c.beginPath(); c.moveTo(0, 150); c.lineTo(0, 20); c.moveTo(0, 70); c.quadraticCurveTo(-60, 40, -80, 70); c.moveTo(0, 50); c.quadraticCurveTo(60, 20, 80, 50); c.stroke();
  c.beginPath(); c.ellipse(0, 40, 200, 140, 0, .3, 2.6); c.stroke(); c.fillStyle = '#fff'; txt('1924', 210, 150, 46, { w: 800, col: 'rgba(255,255,255,.9)' }); c.restore(); }
function cow(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#fbf6ec'; rr(-110, -60, 200, 110, 46); c.fill(); c.fillStyle = '#3a2a22'; [[-50, -30, 30], [30, 10, 24], [70, -40, 18]].forEach(([a, b, r]) => { c.beginPath(); c.ellipse(a, b, r, r * .8, .4, 0, 7); c.fill(); });
  c.fillStyle = '#fbf6ec'; rr(80, -100, 80, 80, 30); c.fill(); c.fillStyle = '#e8b0a8'; rr(110, -50, 54, 34, 16); c.fill(); c.strokeStyle = '#d8c09a'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(100, -96); c.lineTo(84, -124); c.moveTo(140, -96); c.lineTo(156, -124); c.stroke();
  c.fillStyle = '#3a2a22'; c.beginPath(); c.arc(128, -72, 6, 0, 7); c.fill(); c.strokeStyle = '#fbf6ec'; c.lineWidth = 16; [-80, -40, 30, 60].forEach((lx) => { c.beginPath(); c.moveTo(lx, 40); c.lineTo(lx, 96); c.stroke(); }); c.restore(); }
function heap(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#6a4a2a'; c.beginPath(); c.moveTo(-130, 40); c.quadraticCurveTo(0, -150, 130, 40); c.closePath(); c.fill();
  c.fillStyle = '#86b84a'; [[-60, -20], [20, -50], [60, 0]].forEach(([a, b], i) => { c.save(); c.translate(a, b); c.rotate(i); c.beginPath(); c.ellipse(0, 0, 22, 9, 0, 0, 7); c.fill(); c.restore(); }); c.restore(); }
function cycle(x, y, r, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = K.gold; c.lineWidth = 10; c.lineCap = 'round';
  for (let i = 0; i < 3; i++) { const a0 = i * 2.094 + .35, a1 = a0 + 1.35 * Math.min(1, k); c.beginPath(); c.arc(x, y, r, a0, a1); c.stroke(); const ax = x + Math.cos(a1) * r, ay = y + Math.sin(a1) * r, d = a1 + Math.PI / 2; c.fillStyle = K.gold; c.beginPath(); c.moveTo(ax + Math.cos(d) * 26, ay + Math.sin(d) * 26); c.lineTo(ax + Math.cos(d + 2.4) * 22, ay + Math.sin(d + 2.4) * 22); c.lineTo(ax + Math.cos(d - 2.4) * 22, ay + Math.sin(d - 2.4) * 22); c.fill(); } c.restore(); }
function flask(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = 'rgba(220,235,245,.7)'; c.strokeStyle = '#7a8a96'; c.lineWidth = 8;
  c.beginPath(); c.moveTo(-30, -150); c.lineTo(30, -150); c.lineTo(30, -60); c.lineTo(110, 110); c.quadraticCurveTo(120, 140, 90, 140); c.lineTo(-90, 140); c.quadraticCurveTo(-120, 140, -110, 110); c.lineTo(-30, -60); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#8ac43a'; c.beginPath(); c.moveTo(-74, 50); c.lineTo(74, 50); c.lineTo(104, 112); c.quadraticCurveTo(112, 130, 88, 130); c.lineTo(-88, 130); c.quadraticCurveTo(-112, 130, -104, 112); c.closePath(); c.fill(); c.restore(); }
function horn(x, y, s, k, fill, rot = 0) {   // a cow horn, tip down; fill 'manure' | 'quartz'
  if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); const z = s * Math.min(k, 1.05); c.scale(z, z); const g = c.createLinearGradient(-60, -120, 60, 120); g.addColorStop(0, '#f2e6cc'); g.addColorStop(1, '#a88a5a'); c.fillStyle = g;
  c.beginPath(); c.moveTo(-70, -120); c.quadraticCurveTo(-60, 40, 30, 130); c.quadraticCurveTo(10, 30, 70, -120); c.closePath(); c.fill(); c.fillStyle = fill === 'quartz' ? '#eef2f6' : '#5a3a22'; c.beginPath(); c.ellipse(0, -120, 70, 22, 0, 0, 7); c.fill();
  if (fill === 'quartz') { c.fillStyle = '#c8d6e4'; [[-30, -126], [10, -130], [36, -118]].forEach(([a, b]) => { c.beginPath(); c.moveTo(a, b - 14); c.lineTo(a + 10, b); c.lineTo(a, b + 10); c.lineTo(a - 10, b); c.closePath(); c.fill(); }); } c.restore(); }
function crystal(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); [[-40, 0, -.3, 130], [10, -10, .1, 170], [55, 4, .4, 110]].forEach(([a, b, r, h]) => { c.save(); c.translate(a, b); c.rotate(r); c.fillStyle = 'rgba(225,236,248,.95)'; c.strokeStyle = '#9ab4c6'; c.lineWidth = 5;
  c.beginPath(); c.moveTo(-24, 40); c.lineTo(-24, -h + 40); c.lineTo(0, -h + 6); c.lineTo(24, -h + 40); c.lineTo(24, 40); c.closePath(); c.fill(); c.stroke(); c.restore(); }); c.restore(); }
function sprayer(x, y, s, k, t, on) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#c9a45a'; rr(-60, -100, 120, 170, 24); c.fill(); c.fillStyle = '#8a6a3a'; c.fillRect(40, -80, 120, 14);
  if (on) for (let i = 0; i < 12; i++) { const ph = (t * 1.2 + i / 12) % 1; c.fillStyle = `rgba(106,166,214,${1 - ph})`; c.beginPath(); c.arc(160 + ph * 160, -74 + (rnd(i) - .5) * 120 * ph, 7, 0, 7); c.fill(); } c.restore(); }
function moonPhase(x, y, r, ph) { c.save(); c.translate(x, y); c.beginPath(); c.arc(0, 0, r, 0, 7); c.clip(); c.fillStyle = '#f1e7c4'; c.fillRect(-r, -r, 2 * r, 2 * r); c.fillStyle = '#2a2a3a'; c.beginPath(); c.arc(r * 2 * (ph * 2 - 1), 0, r * 1.02, 0, 7); c.fill(); c.restore();
  c.save(); c.strokeStyle = 'rgba(42,42,58,.5)'; c.lineWidth = 2; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); c.restore(); }
function plateCap() { c.save(); c.globalAlpha = .88; c.fillStyle = '#faf4e4'; rr(70, 1525, 940, 150, 75); c.fill(); c.restore(); }   // keeps dark captions readable over dark soil
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .1); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); calendarPage(540, 980, 1.05, pop(t, T.y24 - .5, .45), '1924', TX.lessons);
  [[230, 1420, -.6], [850, 1420, .6]].forEach(([a, b, r], i) => vineLeaf(a, b, .9, 0, r * Math.min(1, pop(t, .4 + i * .15, .5)))); }
function shSteiner(t) { bgPaper(t, .1); board(540, 900, 1.25, pop(t, S.steiner + .05, .5), t); tag(TX.steiner, 540, 520, pop(t, T.ste - .3, .45), true, 50); tag(TX.kob, 540, 1270, pop(t, T.kob - .3, .45), false, 40); }
function shOrganism(t) { bgPaper(t, .1); cycle(540, 950, 330, seg(t, T.org - .8, T.org + .2)); cow(300, 760, .9, pop(t, S.organism + .05, .45)); heap(800, 790, .9, pop(t, S.organism + .25, .45));
  const vk = pop(t, S.organism + .45, .45); if (vk > 0) { c.save(); c.translate(540, 1260); c.scale(.6 * Math.min(vk, 1.05), .6 * Math.min(vk, 1.05)); grapes(0, 0, 1, GR.black, Math.sin(t) * .04, 3); c.restore(); } vineLeaf(470, 1150, .6, 0, -.5); vineLeaf(610, 1150, .6, 0, .5);
  tag(TX.organism, 540, 430, pop(t, T.fat - .3, .45), true, 44); }
function shOrganic(t) { bgPaper(t, .1); flask(540, 900, 1.3, pop(t, S.organic + .05, .45)); crossX(540, 900, 220, pop(t, T.sin - .4, .4)); tag(TX.nochem, 540, 1300, pop(t, T.sin - .3, .45), true, 46);
  [[220, 1440, -.5], [860, 1440, .5]].forEach(([a, b, r]) => vineLeaf(a, b, .8, 0, r)); }
function shP500(t) { const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, '#dfe8ee'); g.addColorStop(1, '#f2f4f2'); c.fillStyle = g; c.fillRect(0, 0, W, 1000); c.fillStyle = SOIL; c.fillRect(0, 1000, W, H - 1000);
  for (let i = 0; i < 18; i++) { const ph = (t * .1 + rnd(i)) % 1; snowflake(60 + rnd(i * 3) * 960, lerp(380, 990, ph), 14 + rnd(i) * 12, .8, '#9ac4e6'); } c.fillStyle = '#fbfdff'; c.fillRect(0, 990, W, 16);
  const dk = io(seg(t, T.cor + .2, CE.p500 - .2)); horn(540, lerp(760, 1260, dk), 1.2, pop(t, T.let - .4, .45), 'manure', .15); tag(TX.p500, 540, 470, pop(t, T.inv - .5, .45), true, 42); tag('500', 820, 640, pop(t, T.pre - .3, .45), false, 46); plateCap(); }
function shP501(t) { const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, '#cfe6ef'); g.addColorStop(1, '#f6ecd4'); c.fillStyle = g; c.fillRect(0, 0, W, 1000); c.fillStyle = SOIL; c.fillRect(0, 1000, W, H - 1000); sun(850, 420, 90, t);
  crystal(260, 900, 1, pop(t, T.qua - .4, .45)); horn(560, 1230, 1, pop(t, T.est - .4, .45), 'quartz', -.1); sprayer(300, 1300, .9, pop(t, T.spr - .5, .45), t, seg(t, T.spr - .3, T.spr) > 0);
  [[700, 1040, -.3], [800, 1000, .4], [880, 1080, .9]].forEach(([a, b, r]) => vineLeaf(a, b, .55, 0, r * Math.min(1, pop(t, T.spr - .3, .45)))); tag(TX.p501, 540, 560, pop(t, T.est - .3, .45), true, 42); tag(TX.spray, 760, 1450, pop(t, T.spr - .2, .45), false, 38); tag('501', 820, 680, pop(t, T.qua - .3, .45), false, 46); plateCap(); }
function shCal(t) { bgPaper(t, .1); const k = pop(t, S.cal + .05, .45); if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = K.foam; rr(140, 640, 800, 640, 30); c.fill(); c.fillStyle = K.wine; rr(140, 640, 800, 100, [30, 30, 0, 0]); c.fill(); c.restore();
    for (let i = 0; i < 28; i++) { const cx = 210 + (i % 7) * 110, cy = 800 + Math.floor(i / 7) * 115, a = pop(t, T.lun - .8 + i * .03, .3); if (a > 0) { c.save(); c.globalAlpha = Math.min(1, a); moonPhase(cx, cy, 30, (i / 28 + .02) % 1); c.restore(); } } }
  [[220, 520, '#e0a03a', 22], [540, 470, '#c86a4a', 30], [860, 520, '#8a9ab8', 18]].forEach(([x, y, col, r], i) => { const pk = pop(t, T.pia - .4 + i * .1, .45); if (pk > 0) { c.save(); c.translate(x, y); c.scale(Math.min(pk, 1.05), Math.min(pk, 1.05)); disc(0, 0, r, { bg: col }); c.restore(); } });
  tag(TX.cal, 540, 1360, pop(t, T.cal - .3, .45), true, 44); }
function shDebate(t) { bgPaper(t, .1); magnifier(330, 900, 150, pop(t, S.debate + .05, .45)); qmark(330, 900, 70, pop(t, T.dis - .3, .45)); horn(780, 900, .9, pop(t, S.debate + .2, .45), 'manure', .2);
  tag(TX.debate, 540, 470, pop(t, T.dis - .3, .45), true, 46); for (let i = 0; i < 3; i++) { const bk = pop(t, T.pro - .4 + i * .12, .45); if (bk > 0) bottleB(330 + i * 210, 1300, .75, bk, { glass: '#2c3e30' }); } }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#10221a'); g.addColorStop(1, '#2a4a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); moon(260, 760, 60); sun(820, 760, 70, t);
  c.save(); c.translate(540, 1280); c.scale(.85, .85); grapes(0, 0, 1, GR.black, Math.sin(t) * .04, 3); c.restore(); [[440, 1120, -.6], [640, 1120, .6]].forEach(([a, b, r]) => vineLeaf(a, b, .7, 0, r)); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.steiner - .05, shSteiner, 0, 1], [S.organism - .05, shOrganism, 0, 1], [S.organic - .05, shOrganic, 0, 1], [S.p500 - .05, shP500, 0, 1], [S.p501 - .05, shP501, 0, 1],
  [S.cal - .05, shCal, 0, 1], [S.debate - .05, shDebate, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
