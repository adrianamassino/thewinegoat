/* Reel "Beaujolais Nouveau: a wine with a release date" (Dec 2026) — uses kit.js, uses art.js. Beaujolais Nouveau is released on the
   third Thursday of November; it goes from grape to bottle in under two months (bottled 6–8 weeks after harvest); the grape is Gamay,
   grown just north of Lyon; carbonic maceration: whole bunches in tanks full of carbon dioxide, the fermentation starts inside the
   uncrushed berries, giving light, fruity reds with little tannin (strawberry, raspberry, banana); a release date since 1951
   (15 November), the third Thursday since 1985; in the 1950s a race to bring the first case to Paris; the slogan "Le Beaujolais Nouveau
   est arrivé!". Facts: Wikipedia (Beaujolais nouveau), Euronews (2023), WSET Level 3 (Beaujolais, carbonic maceration).
   Footage: Paris, the Eiffel Tower and the Seine (the race), dark grapes on the vine (last words); the rest is drawn; the map from
   Natural Earth (the Beaujolais area is drawn by hand, approximate). */
'use strict';
kitScenes(['hook', 'fast', 'gamay', 'carbo', 'inside', 'taste', 'dates', 'race', 'slogan', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-laughing-in-wine-barrel-with-two-glasses.webp'], ['map', 'tools/social/pilot/beaujolaismap.js']]);
let BM = null; KIT.after = () => { BM = mapP(window.BEAUJOLAISMAP); };
const T = {
  fil: wordT(LI('hook'), 'film', .9), h2: LNt('hook', 1), bn: wordT(LI('hook', 1), 'beaujolais', .15), ter: wordT(LI('hook', 1), 'terzo', .6),
  uva: wordT(LI('fast'), 'dalluva', .2), bot: wordT(LI('fast'), 'bottiglia', .5), mes: wordT(LI('fast'), 'mesi', .95),
  gam: wordT(LI('gamay'), 'gamay', .3), nor: wordT(LI('gamay'), 'nord', .7), lio: wordT(LI('gamay'), 'lione', .95),
  car: wordT(LI('carbo'), 'carbonica', .4), gra: wordT(LI('carbo'), 'grappoli', .55), ani: wordT(LI('carbo'), 'anidride', .85),
  fer: wordT(LI('inside'), 'fermentazione', .2), aci: wordT(LI('inside'), 'acini', .65),
  leg: wordT(LI('taste'), 'leggero', .2), tan: wordT(LI('taste'), 'tannini', .4), fra: wordT(LI('taste'), 'fragola', .65), lam: wordT(LI('taste'), 'lampone', .8), ban: wordT(LI('taste'), 'banana', .95),
  y51: wordT(LI('dates'), '1951', .35), y85: wordT(LI('dates'), '1985', .6), gio: wordT(LI('dates'), 'giovedì', .85),
  cin: wordT(LI('race'), 'cinquanta', .15), cor: wordT(LI('race'), 'corsa', .45), par: wordT(LI('race'), 'parigi', .95),
  slo: wordT(LI('slogan'), 'slogan', .3), arr: wordT(LI('slogan'), 'arrivé', .95),
  p2: wordT(LI('pay'), 'giovane', .8),
};
const BJ = ['#d0405a', '#8a1430'];
/* ---------- drawings ---------- */
function cinemaBg(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1a0a10'); g.addColorStop(1, '#3a1018'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const sp = c.createRadialGradient(540, 860, 40, 540, 860, 620); sp.addColorStop(0, 'rgba(255,230,180,.32)'); sp.addColorStop(1, 'rgba(255,230,180,0)'); c.fillStyle = sp; c.fillRect(0, 200, W, 1400);
  [-1, 1].forEach((sd) => { for (let i = 0; i < 5; i++) { const x0 = sd < 0 ? i * 34 : W - i * 34, sw = Math.sin(t * .8 + i) * 6; const cg = c.createLinearGradient(x0 - 20, 0, x0 + 20, 0); cg.addColorStop(0, '#5a0a16'); cg.addColorStop(.5, '#a01a2a'); cg.addColorStop(1, '#5a0a16'); c.fillStyle = cg;
    c.beginPath(); c.moveTo(x0 - 24, 0); c.lineTo(x0 + 24, 0); c.quadraticCurveTo(x0 + 26 + sw, H / 2, x0 + 24 - sd * i * 10, H); c.lineTo(x0 - 24 - sd * i * 10, H); c.quadraticCurveTo(x0 - 26 + sw, H / 2, x0 - 24, 0); c.fill(); } }); }
function confetti(t, a = 1) { if (a <= 0) return; const cols = ['#d0405a', '#e9c979', '#5b8a3a', '#3f7fa6', '#8b5bb0']; for (let i = 0; i < 60; i++) { const x = rnd(i) * W + Math.sin(t * 2 + i) * 30, y = ((rnd(i + 4) * H + t * (120 + rnd(i + 7) * 120)) % (H + 80)) - 40;
  c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate(t * 3 + i); c.fillStyle = cols[i % 5]; c.fillRect(-9, -5, 18, 10); c.restore(); } }
function bigBerry(x, y, r, k, t, bub) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  c.fillStyle = '#3a1838'; c.beginPath(); c.ellipse(0, 0, r, r * 1.1, 0, 0, 7); c.fill(); c.shadowColor = 'transparent'; const g = c.createRadialGradient(-r * .2, -r * .2, 4, 0, 0, r * .9); g.addColorStop(0, '#eef2c8'); g.addColorStop(1, '#c9d690'); c.fillStyle = g;
  c.beginPath(); c.ellipse(0, 0, r * .86, r * .96, 0, 0, 7); c.fill(); c.save(); c.beginPath(); c.ellipse(0, 0, r * .86, r * .96, 0, 0, 7); c.clip();
  for (let i = 0; i < 26; i++) { const ph = (t * (.4 + (i % 4) * .1) + i * .41) % 1, bx = (rnd(i) - .5) * r * 1.4, by = r * .9 - ph * r * 1.8; c.globalAlpha = bub * (1 - Math.abs(ph - .5) * 1.4); c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.arc(bx, by, 5 + (i % 3) * 3, 0, 7); c.stroke(); } c.restore();
  c.fillStyle = 'rgba(120,90,40,.75)'; c.globalAlpha = 1; [[-r * .2, -r * .08], [r * .18, r * .1]].forEach(([a, b]) => { c.beginPath(); c.ellipse(a, b, r * .06, r * .11, .3, 0, 7); c.fill(); }); c.restore(); }
function co2(x, y, r, a) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(255,255,255,.9)'; c.strokeStyle = 'rgba(63,127,166,.7)'; c.lineWidth = 4; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.stroke(); txt('CO₂', x, y + 2, r * .62, { w: 800, col: '#3f7fa6' }); c.restore(); }
function van(x, y, s, t) { c.save(); c.translate(x, y + Math.abs(Math.sin(t * 14)) * -3); c.scale(s, s); c.fillStyle = '#8a1430'; rr(-150, -110, 220, 120, 18); c.fill(); rr(60, -80, 110, 90, 16); c.fill(); c.fillStyle = '#cfe8f4'; rr(90, -66, 56, 40, 8); c.fill();
  c.fillStyle = '#c8a46a'; [[-120, -170], [-50, -170], [20, -170], [-85, -228]].forEach(([a, b]) => { rr(a, b, 62, 58, 6); c.fill(); }); c.strokeStyle = '#8a6a3a'; c.lineWidth = 3; [[-120, -170], [-50, -170], [20, -170], [-85, -228]].forEach(([a, b]) => { c.beginPath(); c.moveTo(a, b + 29); c.lineTo(a + 62, b + 29); c.stroke(); });
  c.fillStyle = '#262626'; [-100, 110].forEach((a) => { c.beginPath(); c.arc(a, 14, 34, 0, 7); c.fill(); }); c.fillStyle = '#e8b83a'; [-100, 110].forEach((a) => { c.beginPath(); c.arc(a, 14, 13, 0, 7); c.fill(); });
  c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 5; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-190 - i * 30, -70 + i * 26); c.lineTo(-250 - i * 30, -70 + i * 26); c.stroke(); } c.restore(); }
function poster(x, y, k, text) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.04); c.scale(z, z); c.rotate(-.04); c.shadowColor = 'rgba(40,10,10,.4)'; c.shadowBlur = 30; c.shadowOffsetY = 10;
  c.fillStyle = '#fbf0dc'; rr(-420, -260, 840, 520, 20); c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = K.wine; c.lineWidth = 8; rr(-390, -230, 780, 460, 12); c.stroke();
  const words = text.split(' '), half = Math.ceil(words.length / 2); fitTxt(words.slice(0, half).join(' '), 0, -70, 92, 700, { serif: true, w: 800, col: K.wine }); fitTxt(words.slice(half).join(' '), 0, 60, 92, 700, { serif: true, w: 800, col: '#b0303a' }); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { cinemaBg(t); title2(TX.a1, TX.a2, 400, pop(t, .15, .5), true, 92); clapper(330, 900, .95, pop(t, .4, .5), t);
  calendarPage(800, 900, .62, pop(t, T.ter - .6, .45), '3°', TX.nov); tag(TX.bn, 540, 1180, pop(t, T.bn - .2, .45), true, 56); tag(TX.thu, 540, 1320, pop(t, T.ter - .2, .45), false, 44); }
function shFast(t) { bgPaper(t, .1); const gk = pop(t, S.fast + .05, .45); if (gk > 0) { c.save(); c.translate(220, 880); c.scale(Math.min(gk, 1.05) * .95, Math.min(gk, 1.05) * .95); grapes(0, 0, 1, GR.black, Math.sin(t) * .04, 1); c.restore(); }
  tag(TX.grape, 220, 1110, gk, false, 38); arrowLine(360, 880, 720, 880, io(seg(t, S.fast + .2, T.bot)), K.gold, 9); hourglass(540, 760, 1.1, 1); bottleB(860, 880, .9, pop(t, T.bot - .3, .45), { glass: '#2a1418', band: BJ[0] });
  tag(TX.bottle, 860, 1150, pop(t, T.bot - .2, .45), false, 38); tag(TX.m2, 540, 1300, pop(t, T.mes - .5, .45), true, 64); }
function shGamay(t) { sea(false); if (!BM) return; const M = BM.fr, [fx, fy] = M.pt.fc, [bx, by] = M.pt.bjc; const [cx, cy, s] = camEase([[0, fx, fy, 1.15], [T.gam, bx, by + 20, 5.2]], t);
  drawMap(M, s, cx, cy, [...['ESP', 'PRT', 'ITA', 'CHE', 'BEL', 'LUX', 'DEU', 'GBR', 'IRL', 'AND', 'MCO', 'NLD', 'AUT', 'CZE', 'DNK', 'SVN', 'HRV', 'DZA', 'TUN', 'MAR', 'LIE', 'SMR'].map((k) => [k, K.land2, '#b49a6c', 2]), ['FRA', K.land, '#8a6a3a', 3],
    ['FRA/Rhône', 'rgba(140,42,79,.08)', 'rgba(94,18,48,.35)', 2, 8], ['bj', `rgba(140,42,79,${.25 + .35 * seg(t, T.nor - .4, T.nor + .3)})`, K.wine, 3]]);
  const [lx, ly] = mapAt(M, 'lyon', s, cx, cy), [qx, qy] = mapAt(M, 'bjc', s, cx, cy); pin(lx, ly, pop(t, T.lio - .4, .4), K.bronze); tag(TX.lyon, lx + 10, ly + 80, pop(t, T.lio - .3, .4), false, 42);
  tag(TX.bj, qx, qy - 150, pop(t, T.nor - .3, .45), true, 50); flagFR(540, 400, 150, pop(t, S.gamay + .05, .45));
  const gk = pop(t, T.gam - .3, .45); if (gk > 0) { c.save(); c.translate(230, 1240); c.scale(Math.min(gk, 1.05) * .8, Math.min(gk, 1.05) * .8); disc(0, 0, 160); grapes(0, 16, .85, GR.black, 0, 3); c.restore(); tag(TX.gamay, 230, 1420, gk, true, 44); } vignette(); }
function shCarbo(t) { bgPaper(t, .1); tankS(540, 880, 1.15, pop(t, S.carbo + .05, .5), t, { level: 0, bunches: GR.black, gauge: true });
  const ck = seg(t, T.ani - .8, T.ani + .2); for (let i = 0; i < 6; i++) { const ph = (t * .25 + i / 6) % 1; co2(i % 2 ? 870 : 210, 1250 - ph * 700, 46, ck * Math.sin(ph * Math.PI)); }
  tag(TX.carbo, 540, 430, pop(t, T.car - .3, .45), true, 48); tag(TX.whole, 540, 1380, pop(t, T.gra - .2, .45), false, 44); }
function shInside(t) { bgPaper(t, .1); bigBerry(540, 880, 300, pop(t, S.inside + .05, .5), t, seg(t, T.fer - .3, T.fer + .4)); tag(TX.inside, 540, 1330, pop(t, T.aci - .3, .45), true, 52); co2(860, 560, 50, seg(t, T.fer, T.fer + .5)); }
function shTaste(t) { bgPaper(t, .15); glass(330, 820, Math.min(1, pop(t, S.taste + .05, .45)), BJ[0], BJ[1], .8, t); tag(TX.light, 330, 1080, pop(t, T.leg - .2, .45), true, 40);
  rate(700, 640, 1, pop(t, T.tan - .3, .45), TX.tannin); aromaDisc('strawberry', 700, 880, pop(t, T.fra - .3, .45), TX.straw, { r: 84 }); aromaDisc('raspberry', 880, 1090, pop(t, T.lam - .3, .45), TX.rasp, { r: 84 });
  aromaDisc('banana', 560, 1260, pop(t, T.ban - .3, .45), TX.banana, { r: 84 }); }
function shDates(t) { bgPaper(t, .1); const after = t >= T.y85 - .15; const ck = pop(t, S.dates + .05, .45), flip = pop(t, T.y85 - .15, .4);
  calendarPage(540, 840, .95, after ? Math.max(.3, flip) : ck, after ? '3°' : TX.y15, TX.nov); tag(after ? TX.y1985 : TX.y1951, 540, 430, after ? flip : pop(t, T.y51 - .3, .45), true, 64);
  tag(TX.thu2, 540, 1160, pop(t, T.gio - .3, .45), false, 50); }
function shRace(t) { topShade(.55); bottomShade(.5);   // footage: Paris, the Eiffel Tower and the Seine
  const u = seg(t, S.race + .2, CE.race), vk = pop(t, T.cor - .5, .4); if (vk > 0) van(lerp(-260, 1340, u), 1330, .9, t);
  tag(TX.fifties, 540, 430, pop(t, T.cin - .2, .45), true, 50); tag(TX.paris, 540, 560, pop(t, T.par - .4, .45), false, 50); }
function shSlogan(t) { bgPaper(t, .2); confetti(t, seg(t, T.arr - .6, T.arr)); poster(540, 880, pop(t, S.slogan + .05, .5), TX.arrive); }
function shPay(t) { topShade(.55); bottomShade(.55); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .3); }   // footage: dark grapes on the vine
SH = [[0, shHook, 1, 0], [S.fast - .05, shFast, 0, 1], [S.gamay - .05, shGamay, 0, 1], [S.carbo - .05, shCarbo, 0, 1], [S.inside - .05, shInside, 0, 1], [S.taste - .05, shTaste, 0, 1],
  [S.dates - .05, shDates, 0, 1], [S.race - .05, shRace, 1, 0], [S.slogan - .05, shSlogan, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
