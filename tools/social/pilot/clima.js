/* Reel "Cool or warm climate: same grape, another wine" (Dec 2026) — uses kit.js, uses art.js. Most of the world's vineyards lie between
   30° and 50° of latitude, north and south (closer to the equator it is too hot, further away too cold); in cool climates grapes ripen
   slowly and keep high acidity: lighter wines, lower alcohol, fresh fruit (green apple, lemon, redcurrant); in warm climates they ripen
   fast with more sugar: more alcohol, fuller body, riper fruit; e.g. a Chablis Chardonnay and a Californian one; altitude and the sea
   also shape the climate (WSET Level 2/3; winewithseth.com "Latitude and the wine belt"). Everything is drawn; the globe is schematic. */
'use strict';
kitScenes(['hook', 'belt', 'why', 'cool', 'coolwine', 'warm', 'warmwine', 'same', 'more', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-traveller-with-wine-map-and-suitcase.webp']]);
const T = {
  div: wordT(LI('hook'), 'diversi', .5), cli: wordT(LI('hook'), 'clima', .95),
  lat: wordT(LI('belt'), 'latitudine', .65), nor: wordT(LI('belt'), 'nord', .78), sud: wordT(LI('belt'), 'sud', .88),
  cal: wordT(LI('why'), 'caldo', .45), fre: wordT(LI('why'), 'freddo', .95),
  pia: wordT(LI('cool'), 'piano', .55), aci: wordT(LI('cool'), 'acidità', .95),
  leg: wordT(LI('coolwine'), 'leggeri', .2), alc: wordT(LI('coolwine'), 'alcol', .4), fr2: wordT(LI('coolwine'), 'fresca', .65), mel: wordT(LI('coolwine'), 'mela', .75), lim: wordT(LI('coolwine'), 'limone', .88), rib: wordT(LI('coolwine'), 'ribes', .97),
  fre3: wordT(LI('warm'), 'fretta', .55), zuc: wordT(LI('warm'), 'zucchero', .95),
  alc2: wordT(LI('warmwine'), 'alcol', .3), cor: wordT(LI('warmwine'), 'corpo', .5), mat: wordT(LI('warmwine'), 'matura', .95),
  cha: wordT(LI('same'), 'chablis', .35), cal2: wordT(LI('same'), 'california', .6), dv2: wordT(LI('same'), 'diversi', .95),
  alt: wordT(LI('more'), 'laltitudine', .6), mar: wordT(LI('more'), 'mare', .78),
  p2: wordT(LI('pay'), 'vino', .95),
};
const PALE = ['#f1efc0', '#dedb8e'], DEEP = ['#f2d27a', '#d9a63a'], ICE = '#6aa6d6', HOT = '#e0602a';
/* ---------- drawings ---------- */
function globe(x, y, r, k, t, o = {}) {   // a schematic globe: latitude lines, the 30–50° bands (o.band), the equator and the poles (o.zones)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(30,50,70,.3)'; c.shadowBlur = 30;
  c.fillStyle = '#bcdcec'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.shadowColor = 'transparent'; c.save(); c.beginPath(); c.arc(0, 0, r, 0, 7); c.clip();
  const Y = (lat) => -lat / 90 * r;   // a linear latitude scale: the bands read better than on a true sphere
  c.fillStyle = '#c8d8a0'; [[-.55, -.45, .35, .25], [.15, -.25, .4, .3], [.4, .35, .3, .35], [-.45, .45, .25, .25]].forEach(([a, b, w, h]) => { c.beginPath(); c.ellipse(a * r, b * r, w * r, h * r, .4, 0, 7); c.fill(); });
  if (o.zones) { const zk = o.zones; c.globalAlpha = zk * .75; c.fillStyle = HOT; c.fillRect(-r, Y(30), 2 * r, Y(-30) - Y(30)); c.fillStyle = '#e8f4fb'; c.fillRect(-r, -r, 2 * r, Y(50) + r); c.fillRect(-r, Y(-50), 2 * r, r - Y(-50)); c.globalAlpha = 1; }
  if (o.band) { c.globalAlpha = o.band * .85; c.fillStyle = '#7a1a3a'; [[50, 30], [-30, -50]].forEach(([a, b]) => c.fillRect(-r, Y(a), 2 * r, Y(b) - Y(a))); c.globalAlpha = 1;
    for (let i = 0; i < 14; i++) { const lat = (i % 2 ? -1 : 1) * (33 + rnd(i) * 14), hw = Math.sqrt(Math.max(0, r * r - Y(lat) * Y(lat))) * .85, xx = (rnd(i + 3) - .5) * 2 * hw; c.save(); c.globalAlpha = Math.min(1, o.band * 1.5); c.translate(xx, Y(lat)); c.scale(.16, .16); grapes(0, 0, 1, GR.black, 0, 2); c.restore(); } }
  c.strokeStyle = 'rgba(40,70,100,.35)'; c.lineWidth = 3; [-60, -30, 30, 60].forEach((lat) => { c.beginPath(); c.moveTo(-r, Y(lat)); c.lineTo(r, Y(lat)); c.stroke(); });
  c.strokeStyle = 'rgba(40,70,100,.7)'; c.lineWidth = 5; c.setLineDash([16, 12]); c.beginPath(); c.moveTo(-r, 0); c.lineTo(r, 0); c.stroke(); c.restore();
  c.strokeStyle = '#5a7a8a'; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); c.restore(); }
function lemon(x, y, s, k, rot = 0) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#f2d23a'; c.beginPath(); c.ellipse(0, 0, 90, 64, 0, 0, 7); c.fill();
  c.beginPath(); c.ellipse(96, 0, 14, 12, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(-96, 0, 14, 12, 0, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(-26, -24, 30, 12, -.3, 0, 7); c.fill(); c.restore(); }
function appleG(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); const g = c.createRadialGradient(-30, -30, 10, 0, 0, 120); g.addColorStop(0, '#c4e26a'); g.addColorStop(1, '#6a9a2a'); c.fillStyle = g;
  c.beginPath(); c.moveTo(0, -70); c.bezierCurveTo(60, -110, 130, -60, 120, 20); c.bezierCurveTo(110, 100, 50, 120, 0, 100); c.bezierCurveTo(-50, 120, -110, 100, -120, 20); c.bezierCurveTo(-130, -60, -60, -110, 0, -70); c.fill();
  c.strokeStyle = '#5a3d22'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -70); c.lineTo(8, -120); c.stroke(); vineLeaf(40, -118, .32, 0, .8); c.restore(); }
function currant(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.strokeStyle = '#5f7f2e'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(-60, -80); c.quadraticCurveTo(0, -40, 60, 70); c.stroke();
  [[-40, -40], [-14, -6], [12, 24], [36, 54], [-36, 10], [6, 60]].forEach(([a, b]) => { const g = c.createRadialGradient(a - 6, b - 6, 2, a, b, 22); g.addColorStop(0, '#f0606a'); g.addColorStop(1, '#a8102a'); c.fillStyle = g; c.beginPath(); c.arc(a, b, 20, 0, 7); c.fill(); }); c.restore(); }
function bigBottle(x, y, s, k, lab) { if (k <= 0) return; bottleB(x, y, s, k, { glass: '#a8b878', capsule: '#c9b06a' }); c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#f6ecd4'; rr(-58, 2, 116, 112, 6); c.fill();
  fitTxt(lab, 0, 62, 30, 100, { serif: true, w: 800, col: K.wine }); c.restore(); }
function sugarPile(x, y, k, t) { for (let i = 0; i < 5; i++) { const kk = seg(k * 5, i, i + 1); if (kk > 0) sugar(x + (i % 3 - 1) * 60 + (i > 2 ? 30 : 0), y - (i > 2 ? 52 : 0), Math.min(1, kk) * 1.1, (i - 2) * .1); } }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .1); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); const gk = pop(t, .3, .5);
  if (gk > 0) { c.save(); c.translate(540, 760); c.scale(.6 * Math.min(gk, 1.05), .6 * Math.min(gk, 1.05)); grapes(0, 0, 1, GR.white, Math.sin(t) * .04, 3); c.restore(); }
  const sp = io(seg(t, T.div - .5, T.div + .4)); glass(lerp(540, 300, sp), 1350, .95 * Math.min(1, pop(t, T.div - .5, .45)), PALE[0], PALE[1], .55, t); glass(lerp(540, 780, sp), 1350, .95 * Math.min(1, pop(t, T.div - .5, .45)), DEEP[0], DEEP[1], .75, t);
  const ck = pop(t, T.cli - .5, .45); if (ck > 0) { snowflake(300, 960, 50 * Math.min(1, ck), Math.min(1, ck), ICE); sun(780, 960, 46 * Math.min(1, ck), t); } }
function shBelt(t) { bgPaper(t, .1); globe(540, 980, 400, pop(t, S.belt + .05, .5), t, { band: seg(t, T.lat - .6, T.lat + .2) }); tag(TX.belt, 540, 460, pop(t, T.lat - .3, .45), true, 46);
  tag('30°–50° N', 900, 980 - 40 / 90 * 400, pop(t, T.nor - .3, .45), false, 32); tag('30°–50° S', 900, 980 + 40 / 90 * 400, pop(t, T.sud - .3, .45), false, 32); tag(TX.eq, 180, 980, pop(t, T.sud, .45), false, 30); }
function shWhy(t) { bgPaper(t, .1); globe(540, 980, 400, 1, t, { band: 1, zones: Math.max(seg(t, T.cal - .5, T.cal), 0) }); tag(TX.hot, 540, 980, pop(t, T.cal - .3, .45), true, 42);
  tag(TX.cold, 540, 600, pop(t, T.fre - .4, .45), false, 40); tag(TX.cold, 540, 1360, pop(t, T.fre - .3, .45), false, 40); }
function shCool(t) { bgPaper(t, .1); cloud(260, 560, 1.4, t); snowflake(150, 700, 34, 1, ICE); thermoM(250, 1100, 1.05, pop(t, S.cool + .05, .45), .28, ICE);
  const gk = pop(t, S.cool + .2, .45); if (gk > 0) { c.save(); c.translate(720, 860); c.scale(.7 * Math.min(gk, 1.05), .7 * Math.min(gk, 1.05)); grapes(0, 0, 1, GR.white, Math.sin(t) * .03, 3); c.restore(); }
  tag(TX.slow, 720, 1170, pop(t, T.pia - .3, .45), false, 40); tag(TX.acid, 720, 1320, pop(t, T.aci - .3, .45), true, 46); }
function shCoolwine(t) { bgPaper(t, .1); glass(300, 1200, 1.1, PALE[0], PALE[1], .5, t); tag(TX.light, 300, 520, pop(t, T.leg - .3, .45), true, 42); tag(TX.lessalc, 300, 620, pop(t, T.alc - .3, .45), false, 38);
  appleG(780, 650, .75, pop(t, T.mel - .4, .45)); lemon(780, 920, .85, pop(t, T.lim - .4, .45), -.2); currant(780, 1180, .9, pop(t, T.rib - .4, .45)); tag(TX.fresh, 780, 1360, pop(t, T.fr2 - .3, .45), true, 40); }
function shWarm(t) { bgPaper(t, .1); sun(800, 540, 110, t); thermoM(250, 1100, 1.05, pop(t, S.warm + .05, .45), .85, HOT);
  const gk = pop(t, S.warm + .2, .45); if (gk > 0) { c.save(); c.translate(720, 900); c.scale(.7 * Math.min(gk, 1.05), .7 * Math.min(gk, 1.05)); grapes(0, 0, 1, GR.gold, Math.sin(t) * .03, 3); c.restore(); }
  tag(TX.fast, 720, 1200, pop(t, T.fre3 - .3, .45), false, 40); sugarPile(720, 1360, seg(t, T.zuc - .6, T.zuc + .2), t); tag(TX.sugar, 720, 1450, pop(t, T.zuc - .2, .45), true, 42); }
function shWarmwine(t) { bgPaper(t, .1); glass(300, 1200, 1.2, DEEP[0], DEEP[1], .8, t); tag(TX.alc, 300, 500, pop(t, T.alc2 - .3, .45), true, 42); tag(TX.body, 300, 600, pop(t, T.cor - .3, .45), true, 42);
  [['plum', 780, 700], ['prune', 780, 960], ['blackberry', 780, 1220]].forEach(([k, x, y], i) => aromaDisc(k, x, y, pop(t, T.mat - .6 + i * .15, .45), null, { r: 100 })); tag(TX.ripe, 780, 1380, pop(t, T.mat - .3, .45), true, 40); }
function shSame(t) { bgPaper(t, .1); bigBottle(300, 1050, 1.5, pop(t, T.cha - .4, .45), TX.chab); bigBottle(780, 1050, 1.5, pop(t, T.cal2 - .4, .45), TX.cal);
  const a = pop(t, T.cha - .2, .45), b = pop(t, T.cal2 - .2, .45); if (a > 0) { snowflake(300, 560, 50 * Math.min(1, a), Math.min(1, a), ICE); } if (b > 0) sun(780, 560, 54 * Math.min(1, b), t); neq(540, 1050, 60, pop(t, T.dv2 - .4, .45)); }
function shMore(t) { bgPaper(t, .1);
  const gk = 1 - seg(t, T.alt - .8, T.alt - .3); if (gk > 0) { c.save(); c.globalAlpha = gk; globe(540, 960, 360, pop(t, S.more + .02, .4), t, { band: 1 }); c.restore(); }   // the latitude belt first…
  const lk = pop(t, T.alt - .55, .45); if (lk <= 0) return; const X0 = 70, Y0 = 640, Wc = 940, Hc = 760, B = Y0 + Hc;   // …then a landscape: a mountain with vines on its slopes, and the sea
  c.save(); c.globalAlpha = Math.min(1, lk); c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 24; c.fillStyle = '#fffaf0'; rr(X0, Y0, Wc, Hc, 40); c.fill(); c.shadowColor = 'transparent';
  c.beginPath(); rr(X0, Y0, Wc, Hc, 40); c.clip(); const g = c.createLinearGradient(0, Y0, 0, B); g.addColorStop(0, '#cfe4ee'); g.addColorStop(1, '#f4ecd2'); c.fillStyle = g; c.fillRect(X0, Y0, Wc, Hc);
  const PK = [360, 790], L = X0 - 40, R = 700, base = B;   // the mountain: green slopes, rock and snow at the top
  c.fillStyle = '#8aa85a'; c.beginPath(); c.moveTo(L, base); c.lineTo(PK[0], PK[1]); c.lineTo(R, base); c.closePath(); c.fill();
  const at = (y) => { const u = (y - PK[1]) / (base - PK[1]); return [PK[0] - (PK[0] - L) * u, PK[0] + (R - PK[0]) * u]; };
  c.fillStyle = '#86735f'; const [ra, rb] = at(960); c.beginPath(); c.moveTo(ra, 960); c.lineTo(PK[0], PK[1]); c.lineTo(rb, 960); c.closePath(); c.fill();
  c.fillStyle = '#fbfaf6'; const [sa, sb] = at(860); c.beginPath(); c.moveTo(sa, 860); c.lineTo(PK[0], PK[1]); c.lineTo(sb, 860); c.lineTo(PK[0] + 14, 878); c.lineTo(PK[0] - 10, 862); c.closePath(); c.fill();
  const vk = seg(t, T.alt - .3, T.alt + .6); for (let r = 0; r < 6; r++) { const y = 1010 + r * 62, [a, b] = at(y); for (let x = a + 30; x < b - 30; x += 34) { if (rnd(r * 31 + x) > vk * 1.2) continue; c.fillStyle = '#4f7a2a'; c.beginPath(); c.arc(x, y, 9, 0, 7); c.fill(); c.fillStyle = '#6b4a22'; c.fillRect(x - 2, y + 6, 4, 12); } }
  const sk = seg(t, T.mar - .5, T.mar + .2); if (sk > 0) { c.fillStyle = '#7fb0c8'; c.beginPath(); c.moveTo(X0 + Wc, B); const sl = 1180 + (1 - sk) * 240; c.lineTo(620, B); c.lineTo(620, sl); for (let x = 620; x <= X0 + Wc; x += 20) c.lineTo(x, sl + Math.sin(x / 60 + t * 2) * 12); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 7; c.lineCap = 'round'; for (let i = 0; i < 3; i++) { const ph = (t * .5 + i / 3) % 1, x0 = 940 - ph * 300, y0 = 1010 + i * 50; c.globalAlpha = Math.min(1, lk) * sk * Math.sin(ph * Math.PI); c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(x0 - 60, y0 - 26, x0 - 120, y0); c.stroke(); } }
  c.restore(); thermoM(520, 860, .5, pop(t, T.alt - .1, .45), .22, ICE);
  tag(TX.alt, 360, 720, pop(t, T.alt - .3, .45), true, 44); tag(TX.sea, 830, 1090, pop(t, T.mar - .3, .45), true, 44); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#14202a'); g.addColorStop(1, '#2a3a4a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(330, 1320, 1, PALE[0], PALE[1], .55, t); glass(750, 1320, 1, DEEP[0], DEEP[1], .75, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.belt - .05, shBelt, 0, 1], [S.why - .05, shWhy, 0, 1], [S.cool - .05, shCool, 0, 1], [S.coolwine - .05, shCoolwine, 0, 1], [S.warm - .05, shWarm, 0, 1],
  [S.warmwine - .05, shWarmwine, 0, 1], [S.same - .05, shSame, 0, 1], [S.more - .05, shMore, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
