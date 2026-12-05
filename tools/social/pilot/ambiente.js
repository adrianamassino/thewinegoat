/* Reel "Red at room temperature? Which room?" (Dec 2026) — uses kit.js, uses art.js. The rule dates from homes that were cooler, before
   modern central heating; full-bodied reds are best at about 15–18 °C; at 22 °C, the temperature of many homes, a red tastes more
   alcoholic and less fresh; light-bodied reds such as Beaujolais are good lightly chilled, about 13 °C; whites should not be served
   ice-cold, as too much cold mutes their aromas; tip: a red that is too warm can go in the fridge for about a quarter of an hour
   (WSET Level 2 Award in Wines, "Serving temperatures": light-bodied reds lightly chilled 13 °C, medium/full-bodied reds room
   temperature 15–18 °C; Jancis Robinson, "Serving temperature"). Everything is drawn. */
'use strict';
kitScenes(['hook', 'old', 'temp', 'warm', 'light', 'whites', 'trick', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-on-wine-barrel-raising-red-wine.webp']]);
const T = {
  amb: wordT(LI('hook'), 'ambiente', .45), qua: wordT(LI('hook'), 'quale', .8),
  cas: wordT(LI('old'), 'case', .35), fre: wordT(LI('old'), 'fresche', .55), ris: wordT(LI('old'), 'riscaldamento', .8), ogg: wordT(LI('old'), 'oggi', .97),
  str: wordT(LI('temp'), 'strutturati', .35), d15: wordT(LI('temp'), '15', .7), d18: wordT(LI('temp'), '18', .85),
  d22: wordT(LI('warm'), '22', .05), ca2: wordT(LI('warm'), 'case', .4), alc: wordT(LI('warm'), 'alcolico', .75), fr2: wordT(LI('warm'), 'fresco', .97),
  leg: wordT(LI('light'), 'leggeri', .15), bea: wordT(LI('light'), 'beaujolais', .3), fr3: wordT(LI('light'), 'freschi', .65), d13: wordT(LI('light'), '13', .9),
  bia: wordT(LI('whites'), 'bianchi', .15), gel: wordT(LI('whites'), 'gelati', .45), spe: wordT(LI('whites'), 'spegne', .75), pro: wordT(LI('whites'), 'profumi', .97),
  tru: wordT(LI('trick'), 'trucco', .1), cal: wordT(LI('trick'), 'caldo', .5), qrt: wordT(LI('trick'), 'quarto', .7), fri: wordT(LI('trick'), 'frigorifero', .97),
  p2: wordT(LI('pay'), 'cantina', .9),
};
const RED = ['#7a1a3a', '#3a0a1a'], LIGHT = ['#c0404e', '#8a1a2c'], WH = ['#f1edb8', '#ddd38a'];
/* ---------- drawings ---------- */
function tempScale(x, y, h, k, band, mark) {   // a vertical 0–25 °C scale; band [lo, hi, k] outlined in green; mark [value, k, colour] with a pointer
  if (k <= 0) return; const Y = (v) => y + h / 2 - v / 25 * h; c.save(); c.globalAlpha = Math.min(1, k);
  c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 18; c.fillStyle = '#fffaf0'; rr(x - 44, y - h / 2 - 34, 88, h + 68, 44); c.fill(); c.shadowColor = 'transparent';
  const g = c.createLinearGradient(0, Y(0), 0, Y(25)); g.addColorStop(0, '#6aa6d6'); g.addColorStop(.55, '#e9c979'); g.addColorStop(1, '#d0302a'); c.fillStyle = g; rr(x - 16, Y(25), 32, h, 16); c.fill();
  for (let v = 0; v <= 25; v += 5) { c.strokeStyle = K.bronze; c.lineWidth = 4; c.beginPath(); c.moveTo(x + 50, Y(v)); c.lineTo(x + 70, Y(v)); c.stroke(); txt(String(v), x + 106, Y(v) + 2, 32, { w: 800, col: K.bronze }); }
  txt('°C', x + 106, Y(25) - 56, 30, { w: 800, col: K.bronze });
  if (band && band[2] > 0) { c.globalAlpha = Math.min(1, k) * Math.min(1, band[2]); c.strokeStyle = '#2e8a4a'; c.lineWidth = 10; rr(x - 58, Y(band[1]) - 8, 116, Y(band[0]) - Y(band[1]) + 16, 20); c.stroke(); }
  if (mark && mark[1] > 0) { c.globalAlpha = Math.min(1, mark[1]); const yy = Y(mark[0]); c.fillStyle = mark[2] || K.wine; c.beginPath(); c.moveTo(x - 54, yy); c.lineTo(x - 100, yy - 26); c.lineTo(x - 100, yy + 26); c.closePath(); c.fill(); }
  c.restore(); }
function house(x, y, s, k, old, t, warm) {   // old: a stone house with a fireplace; otherwise a modern one with a radiator (warm 0..1: it glows)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 22;
  c.fillStyle = old ? '#cdbb9a' : '#f2ede4'; rr(-170, -120, 340, 300, 10); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = old ? '#8a4a2a' : '#4a5a6a'; c.beginPath(); c.moveTo(-200, -110); c.lineTo(0, -280); c.lineTo(200, -110); c.closePath(); c.fill();
  if (old) { c.fillStyle = '#7a6a5a'; rr(90, -270, 50, 110, 6); c.fill(); c.save(); rr(-170, -120, 340, 300, 10); c.clip(); c.strokeStyle = 'rgba(120,100,80,.45)'; c.lineWidth = 4; for (let r = 0; r < 5; r++) for (let i = 0; i < 5; i++) { rr(-200 + i * 82 + (r % 2) * 40, -100 + r * 56, 76, 50, 8); c.stroke(); } c.restore();
    c.fillStyle = '#6aa6d6'; rr(-120, -60, 90, 90, 8); c.fill(); c.fillStyle = '#5a3a22'; rr(30, 40, 90, 140, 10); c.fill(); }
  else { c.fillStyle = '#9ac4e6'; rr(-130, -70, 120, 100, 8); c.fill(); rr(30, -70, 110, 100, 8); c.fill(); c.fillStyle = '#5a4a3a'; rr(-40, 60, 80, 120, 8); c.fill();
    const w = Math.min(1, warm || 0); c.fillStyle = `rgba(${Math.round(lerp(160, 226, w))},${Math.round(lerp(168, 90, w))},${Math.round(lerp(176, 60, w))},1)`; rr(70, 90, 90, 70, 8); c.fill(); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 4; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(84 + i * 20, 98); c.lineTo(84 + i * 20, 152); c.stroke(); }
    if (w > 0) { c.globalAlpha = w; c.strokeStyle = '#e0602a'; c.lineWidth = 6; c.lineCap = 'round'; for (let i = 0; i < 3; i++) { c.beginPath(); for (let j = 0; j <= 8; j++) { const u = j / 8; c.lineTo(88 + i * 26 + Math.sin(u * 6 + t * 4 + i) * 6, 80 - u * 70); } c.stroke(); } } }
  c.restore(); }
function waves(x, y, k, t, col = '#e0602a') { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = col; c.lineWidth = 7; c.lineCap = 'round';
  for (let i = 0; i < 3; i++) { c.beginPath(); for (let j = 0; j <= 12; j++) { const u = j / 12; c.lineTo(x - 60 + i * 60 + Math.sin(u * 7 + t * 4 + i) * 10, y - u * 150); } c.stroke(); } c.restore(); }
function aromas(x, y, k, t, fade) {   // aroma swirls rising from a glass; fade 0..1 shrinks them away
  const a = Math.min(1, k) * (1 - fade); if (a <= 0) return; c.save(); c.globalAlpha = a; c.strokeStyle = '#b07ac0'; c.lineWidth = 7; c.lineCap = 'round';
  for (let i = 0; i < 3; i++) { const ph = (t * .5 + i / 3) % 1; c.beginPath(); for (let j = 0; j <= 14; j++) { const u = j / 14; c.lineTo(x - 50 + i * 50 + Math.sin(u * 8 + i) * 20 * (1 - fade), y - u * 160 * (1 - .6 * fade) - ph * 20); } c.stroke(); } c.restore(); }
function burgBottle(x, y, s, k, lab) {   // a Burgundy-shaped bottle (sloping shoulders) with a plain label
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(20,10,5,.4)'; c.shadowBlur = 24; c.fillStyle = '#2a3a26';
  c.beginPath(); c.moveTo(-18, -250); c.lineTo(18, -250); c.lineTo(18, -150); c.bezierCurveTo(30, -90, 84, -60, 84, 20); c.lineTo(84, 172); c.quadraticCurveTo(84, 194, 62, 194); c.lineTo(-62, 194); c.quadraticCurveTo(-84, 194, -84, 172); c.lineTo(-84, 20); c.bezierCurveTo(-84, -60, -30, -90, -18, -150); c.closePath(); c.fill();
  c.shadowColor = 'transparent'; c.fillStyle = '#7a1428'; rr(-21, -264, 42, 40, 7); c.fill(); c.fillStyle = '#f6ecd4'; rr(-70, 30, 140, 110, 8); c.fill(); c.fillStyle = 'rgba(255,255,255,.12)'; rr(-70, -40, 12, 200, 6); c.fill(); c.restore();
  c.save(); c.translate(x, y); c.scale(z, z); fitTxt(lab, 0, 86, 30, 124, { serif: true, w: 800, col: K.wine }); c.restore(); }
function fridge(x, y, s, k, t, open) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,40,50,.3)'; c.shadowBlur = 26; c.fillStyle = '#f4f6f8'; rr(-170, -320, 340, 640, 34); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = '#c3ccd4'; c.lineWidth = 6; rr(-170, -320, 340, 640, 34); c.stroke(); c.beginPath(); c.moveTo(-170, -90); c.lineTo(170, -90); c.stroke(); c.fillStyle = '#aab4bc'; rr(120, -250, 18, 110, 9); c.fill(); rr(120, -40, 18, 150, 9); c.fill();
  snowflake(0, 120, 70, .9, '#6aa6d6'); c.restore(); }
function clockQ(x, y, r, k, q) {   // a clock face; q 0..1 fills the first quarter of an hour
  if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); disc(0, 0, r); if (q > 0) { c.fillStyle = 'rgba(106,166,214,.45)'; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r - 26, -Math.PI / 2, -Math.PI / 2 + q * Math.PI / 2); c.closePath(); c.fill(); }
  c.fillStyle = K.bronze; for (let i = 0; i < 12; i++) { const an = i / 12 * 6.28; c.beginPath(); c.arc(Math.cos(an) * (r - 40), Math.sin(an) * (r - 40), i % 3 ? 5 : 9, 0, 7); c.fill(); }
  c.strokeStyle = K.ink; c.lineCap = 'round'; c.lineWidth = 12; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -(r - 80)); c.stroke(); const an = -Math.PI / 2 + q * Math.PI / 2; c.lineWidth = 8; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(an) * (r - 50), Math.sin(an) * (r - 50)); c.stroke();
  c.fillStyle = K.wine; c.beginPath(); c.arc(0, 0, 12, 0, 7); c.fill(); c.restore(); }
function ice(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); [[-60, 0, .2], [0, -14, -.15], [60, 4, .3], [-30, -60, -.3], [34, -64, .1]].forEach(([a, b, r]) => { c.save(); c.translate(a, b); c.rotate(r);
  c.fillStyle = 'rgba(210,234,248,.9)'; c.strokeStyle = '#8ab8d8'; c.lineWidth = 4; rr(-34, -34, 68, 68, 12); c.fill(); c.stroke(); c.fillStyle = 'rgba(255,255,255,.8)'; rr(-22, -24, 20, 12, 5); c.fill(); c.restore(); }); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .1); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 92); glass(380, 1180, 1.1, RED[0], RED[1], .65, t * Math.min(1, pop(t, .3, .5)));
  thermoM(780, 1080, 1, pop(t, T.amb - .5, .45), .55, '#d0302a'); qmark(780, 700, 90, pop(t, T.qua - .3, .45)); }
function shOld(t) { bgPaper(t, .1); const mv = io(seg(t, T.ris - .9, T.ris - .3)); house(lerp(540, 290, mv), 1000, lerp(1.35, 1.2, mv), pop(t, S.old + .05, .45), true, t); tag(TX.old, lerp(540, 290, mv), 1330, pop(t, T.cas - .2, .45), false, 38); snowflake(130, 560, 40, pop(t, T.fre - .3, .45), '#6aa6d6');
  house(800, 1000, 1.2, pop(t, T.ris - .6, .45), false, t, seg(t, T.ris - .2, T.ogg + .3)); tag(TX.modern, 800, 1330, pop(t, T.ris - .4, .45), false, 38); }
function shTemp(t) { bgPaper(t, .1); tempScale(250, 1000, 640, pop(t, S.temp + .05, .45), [15, 18, seg(t, T.d15 - .3, T.d18)], null); glass(700, 1180, 1.05, RED[0], RED[1], .65, t);
  tag(TX.t1518, 700, 640, pop(t, T.d18 - .3, .45), true, 50); }
function shWarm(t) { bgPaper(t, .1); tempScale(250, 1000, 640, 1, [15, 18, .35], [22, pop(t, T.d22 - .2, .45), '#d0302a']); tag(TX.t22, 700, 560, pop(t, T.d22 - .1, .45), true, 50);
  glass(700, 1180, 1.05, RED[0], RED[1], .65, t); waves(700, 900, seg(t, T.alc - .6, T.alc), t); tag(TX.alcohol, 700, 1480 - 40, pop(t, T.alc - .3, .45), false, 32); }
function shLight(t) { bgPaper(t, .1); tempScale(220, 1000, 640, 1, [12, 14, seg(t, T.d13 - .5, T.d13)], null); tag(TX.t13, 220, 600, pop(t, T.d13 - .3, .45), true, 38);
  burgBottle(560, 1080, 1.05, pop(t, T.bea - .5, .45), 'Beaujolais'); glass(850, 1180, .95, LIGHT[0], LIGHT[1], .6, t * Math.min(1, pop(t, S.light + .05, .45))); tag(TX.light, 720, 600, pop(t, T.leg - .3, .45), true, 42); }
function shWhites(t) { bgPaper(t, .1); glass(360, 1180, 1.05, WH[0], WH[1], .6, t); aromas(360, 880, pop(t, S.whites + .1, .45), t, seg(t, T.spe - .3, T.pro + .2)); ice(360, 1430, .9, pop(t, T.gel - .4, .45));
  tag(TX.whites, 360, 560, pop(t, T.bia - .3, .45), true, 44); tempScale(830, 960, 560, pop(t, T.gel - .5, .45), null, [4, pop(t, T.gel - .2, .45), '#6aa6d6']); tag(TX.icy, 700, 1380, pop(t, T.spe - .3, .45), false, 32); }
function shTrick(t) { bgPaper(t, .1); fridge(300, 1020, 1, pop(t, S.trick + .05, .45), t); clockQ(780, 800, 170, pop(t, T.qrt - .5, .45), io(seg(t, T.qrt - .2, CE.trick))); tag(TX.fridge, 700, 470, pop(t, T.fri - .3, .45), true, 42);
  const bk = pop(t, T.cal - .4, .45), mv = io(seg(t, T.fri - .4, T.fri + .5)); if (bk > 0) bottleB(lerp(780, 330, mv), lerp(1250, 1120, mv), lerp(.8, .55, mv), bk * (1 - .9 * seg(t, T.fri + .3, T.fri + .6)), { glass: '#2c4a32', capsule: '#7a1428' }); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1612'); g.addColorStop(1, '#3a2418'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.strokeStyle = 'rgba(200,170,120,.35)'; c.lineWidth = 26; c.beginPath(); c.moveTo(150, 1600); c.lineTo(150, 1000); c.arc(540, 1000, 390, Math.PI, 0); c.lineTo(930, 1600); c.stroke(); c.restore();
  for (let i = 0; i < 16; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); barrelS(330, 1340, .8, 1); barrelS(750, 1340, .8, 1); glass(540, 1180, .8, RED[0], RED[1], .65, t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.old - .05, shOld, 0, 1], [S.temp - .05, shTemp, 0, 1], [S.warm - .05, shWarm, 0, 1], [S.light - .05, shLight, 0, 1], [S.whites - .05, shWhites, 0, 1],
  [S.trick - .05, shTrick, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
