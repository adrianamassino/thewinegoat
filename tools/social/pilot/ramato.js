/* Reel "Pinot Grigio ramato: copper-coloured" (Dec 2026) — uses kit.js, uses art.js. Ramato comes from rame, copper; Pinot Grigio skins have a
   rosy-grey tone (hence gris/grigio); leaving the skins in contact with the juice gives the copper hue — short contact a slight peach tinge,
   longer contact richer shades, up to a deep orange; Pinot Grigio reached Italy in the mid-19th century and ramato was made in Friuli, its
   historic heartland, up to the 1960s, when the dry, untinted style spread; some Friulian producers kept making it (Decanter, "What is ramato
   wine?"). Map from Natural Earth (public domain); everything else is drawn. */
'use strict';
kitScenes(['hook', 'name', 'skins', 'contact', 'time', 'arrive', 'sixties', 'friuli', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-winking-with-glass-of-red-wine.webp'], ['map', 'tools/social/pilot/ramatomap.js']]);
let RM = null; KIT.after = () => { RM = mapP(window.RAMATOMAP); };
const T = {
  gri: wordT(LI('hook'), 'grigio', .5), ram: wordT(LI('hook'), 'rame', .97),
  rmt: wordT(LI('name'), 'ramati', .25), rm2: wordT(LI('name'), 'rame', .45), col: wordT(LI('name'), 'colore', .97),
  ver: wordT(LI('skins'), 'verde', .35), buc: wordT(LI('skins'), 'buccia', .55), gro: wordT(LI('skins'), 'grigiorosata', .7), nom: wordT(LI('skins'), 'nome', .97),
  mos: wordT(LI('contact'), 'mosto', .2), bu2: wordT(LI('contact'), 'bucce', .55), co2: wordT(LI('contact'), 'colore', .97),
  bre: wordT(LI('time'), 'breve', .15), pes: wordT(LI('time'), 'pesca', .35), lun: wordT(LI('time'), 'lungo', .5), ara: wordT(LI('time'), 'allarancio', .97),
  ott: wordT(LI('arrive'), 'ottocento', .4), fri: wordT(LI('arrive'), 'friuli', .75),
  ses: wordT(LI('sixties'), 'sessanta', .2), chi: wordT(LI('sixties'), 'chiaro', .55),
  frl: wordT(LI('friuli'), 'friuli', .2), sme: wordT(LI('friuli'), 'smesso', .8),
  p2: wordT(LI('pay'), 'un', .5),
};
const PALE = ['#f6efc4', '#dccf80'], PEACH = ['#f6d2b0', '#e0a070'], COPPER = ['#e8a070', '#b85a2a'], ORANGE = ['#f0a04a', '#b85410'], SKIN = ['#c9a2ac', '#7e5a66'];
const lerpC = (a, b, u) => { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * u).toString(16).padStart(2, '0')).join(''); };
/* ---------- drawings ---------- */
function wbunch(x, y, s, k, cols, t, n = 3) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(0, 0, 1, cols, Math.sin(t * .8 + n) * .03, n); c.restore(); }
function copperSheet(x, y, s, k, t) {   // a polished copper sheet with a moving sheen
  if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(-.12); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(60,25,5,.35)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  const g = c.createLinearGradient(-200, -120, 200, 120); g.addColorStop(0, '#8a3a12'); g.addColorStop(.4, '#e89a5a'); g.addColorStop(.6, '#f6c08a'); g.addColorStop(1, '#9a4a1e'); c.fillStyle = g; rr(-200, -120, 400, 240, 18); c.fill(); c.shadowColor = 'transparent';
  c.save(); rr(-200, -120, 400, 240, 18); c.clip(); const sx = -320 + ((t * .5) % 1) * 640; c.fillStyle = 'rgba(255,240,220,.35)'; c.beginPath(); c.moveTo(sx, -140); c.lineTo(sx + 60, -140); c.lineTo(sx - 20, 140); c.lineTo(sx - 80, 140); c.closePath(); c.fill(); c.restore();
  c.fillStyle = 'rgba(255,255,255,.25)'; rr(-180, -100, 360, 14, 7); c.fill(); c.restore(); }
function vat(x, y, s, k, t, u) {   // a vat cut open: juice with skins floating; u 0..1 = how much colour the juice has taken
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.35)'; c.shadowBlur = 24; c.fillStyle = '#8a6a3a'; rr(-230, -200, 460, 420, 30); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = lerpC(PALE[0], COPPER[1], u); rr(-205, -150, 410, 345, 20); c.fill(); for (let i = 0; i < 26; i++) { const px = -180 + rnd(i) * 360, py = -130 + rnd(i + 5) * 60 + Math.sin(t * 2 + i) * 6; c.fillStyle = SKIN[i % 2]; c.beginPath(); c.ellipse(px, py, 18, 10, rnd(i + 2) * 3, 0, 7); c.fill(); }
  c.strokeStyle = '#6a4a22'; c.lineWidth = 10; [-120, 0, 120].forEach((yy) => { c.beginPath(); c.moveTo(-230, yy); c.lineTo(230, yy); c.stroke(); }); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104);
  [[PALE, 250], [COPPER, 540], [ORANGE, 830]].forEach(([cl, x], i) => glass(x, 1160, .82 * Math.min(1.05, pop(t, .35 + i * .15, .45)), cl[0], cl[1], .5, t + i)); sparkle(540, 1000, seg(t, T.ram - .3, T.ram + .6), 10, 90); }
function shName(t) { bgPaper(t, .12); copperSheet(330, 1000, 1, pop(t, T.rm2 - .4, .45), t); glass(800, 1120, .9 * Math.min(1.05, pop(t, T.rmt - .4, .45)), COPPER[0], COPPER[1], .5, t); tag(TX.name, 540, 520, pop(t, T.rmt - .2, .45), true, 50); }
function shSkins(t) { bgPaper(t, .1); const kg = pop(t, S.skins + .05, .45) * (1 - seg(t, T.buc - .3, T.buc + .1)); if (kg > 0) { wbunch(540, 1050, 1.25, kg, GR.white, t, 4); crossX(540, 1050, 160, pop(t, T.ver - .1, .4) * (1 - seg(t, T.buc - .3, T.buc + .1))); }
  wbunch(540, 1050, 1.3, pop(t, T.buc - .2, .45), SKIN, t, 5); tag(TX.skins, 540, 520, pop(t, T.gro - .4, .45), true, 50); }
function shContact(t) { bgPaper(t, .12); vat(540, 1100, 1.25, pop(t, S.contact + .05, .45), t, io(seg(t, T.bu2 - .3, T.co2 + .3))); tag(TX.contact, 540, 520, pop(t, T.mos - .2, .45), true, 50); }
function shTime(t) { bgPaper(t, .1); const G = [[PEACH, T.pes, TX.hours], [COPPER, T.lun, TX.days], [ORANGE, T.ara, TX.orange]];
  G.forEach(([cl, a, lab], i) => { const x = 220 + i * 320, k0 = pop(t, S.time + .05 + i * .1, .45), u = io(seg(t, a - .45, a)), k = pop(t, a - .45, .45), z = .78 * Math.min(1.05, k0);   // empty glasses first, each fills at its word
    if (k0 > 0) { if (u > 0) glass(x, 1080, z, cl[0], cl[1], .5 * u, t + i); else glass(x, 1080, z, 'rgba(0,0,0,0)', 'rgba(0,0,0,0)', 0, t + i); } if (lab) tag(lab, x, 1360, k, false, 36); });
  const k = seg(t, T.bre - .2, T.ara); if (k > 0) arrowLine(150, 1460, lerp(150, 930, k), 1460, 1, K.gold, 10); }
function shArrive(t) { sea(false); if (!RM) return; const M = RM.fv, s = 1.0, cx = 500, cy = 420, kf = seg(t, T.fri - .4, T.fri);
  drawMap(M, s, cx, cy, [['SVN', K.land2, '#b49a6c', 2], ['AUT', K.land2, '#b49a6c', 2], ['HRV', K.land2, '#b49a6c', 2], ['ITA', K.land, '#8a6a3a', 2.5], ['ITA:Veneto', K.land2, 'rgba(138,106,58,.5)', 1.5],
    ['ITA:Friuli-Venezia Giulia', `rgba(201,120,70,${.15 + .5 * kf})`, K.wine, 3]]);
  [['udine', 'Udine'], ['gorizia', 'Gorizia']].forEach(([p, n], i) => { const [x, y] = mapAt(M, p, s, cx, cy), k = pop(t, T.fri - .2 + i * .15, .45); if (k > 0) { disc(x, y, 12, { fill: K.bronze }); tag(n, x, y - 52, k, false, 32); } });
  calendarPage(830, 1360, .5, pop(t, T.ott - .4, .45), '1850', ''); tag(TX.y1850, 830, 1530 - 60, pop(t, T.ott - .3, .45), false, 32); tag(TX.friuli, 300, 1380, pop(t, T.fri - .3, .45), true, 46); vignette(); }
function shSixties(t) { bgPaper(t, .1); calendarPage(540, 560, .7, pop(t, T.ses - .4, .45), '’60', TX.anni); const u = io(seg(t, T.chi - .6, T.chi + .3));
  glass(540, 1180, 1.0 * Math.min(1.05, pop(t, S.sixties + .1, .45)), lerpC(COPPER[0], PALE[0], u), lerpC(COPPER[1], PALE[1], u), .5, t); tag(TX.sixties, 540, 1440, pop(t, T.chi - .3, .45), true, 40); }
function shFriuli(t) { sea(false); if (!RM) return; const M = RM.fv, s = 1.0, cx = 500, cy = 420;
  drawMap(M, s, cx, cy, [['SVN', K.land2, '#b49a6c', 2], ['AUT', K.land2, '#b49a6c', 2], ['HRV', K.land2, '#b49a6c', 2], ['ITA', K.land2, '#b49a6c', 2], ['ITA:Friuli-Venezia Giulia', 'rgba(201,120,70,.55)', K.wine, 3]]);
  vignette(); glass(840, 1250, .75 * Math.min(1.05, pop(t, T.frl - .4, .45)), COPPER[0], COPPER[1], .5, t); tag(TX.keep, 540, 1470, pop(t, T.sme - .5, .45), true, 40);
  if (t > T.sme - .2) for (let i = 0; i < 5; i++) sparkle(720 + i * 60, 1080 + (i % 2) * 60, seg(t, T.sme - .2 + i * .1, T.sme + .8), 7, 36); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(380, 1250, .85, PALE[0], PALE[1], .5, t); glass(700, 1250, .85, COPPER[0], COPPER[1], .5, t + 1);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.name - .05, shName, 0, 1], [S.skins - .05, shSkins, 0, 1], [S.contact - .05, shContact, 0, 1], [S.time - .05, shTime, 0, 1], [S.arrive - .05, shArrive, 0, 0],
  [S.sixties - .05, shSixties, 0, 1], [S.friuli - .05, shFriuli, 0, 0], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
