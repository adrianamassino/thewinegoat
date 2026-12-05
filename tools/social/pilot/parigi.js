/* Reel "The Judgment of Paris, 1976" (Dec 2026) — uses kit.js, uses art.js. On 24 May 1976 an English wine merchant held a blind tasting in
   Paris: French wines against Californian ones; the judges were leading names of French wine; nobody knew what they were tasting; among the
   whites a California Chardonnay won, among the reds a Napa Valley Cabernet Sauvignon; a single journalist was there (Time), and the news
   went round the world; it showed that great wines could come from outside France; thirty years later (2006) the tasting was repeated and
   Californian reds won again. Facts: Time magazine (1976), Decanter, Smithsonian (National Museum of American History).
   Footage: the Eiffel Tower over the Seine (hook and the last words); the rest is drawn; the world map from Natural Earth. */
'use strict';
kitScenes(['hook', 'setup', 'judges', 'blind', 'white', 'red', 'press', 'effect', 'rematch', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-lying-on-wine-books-with-vine-leaves.webp'], ['map', 'tools/social/pilot/silkmap.js']]);
let WM = null; KIT.after = () => { WM = mapP(window.SILKMAP); };
const T = {
  h2: LNt('hook', 1),
  cie: wordT(LI('setup'), 'cieca', .55), fra: wordT(LI('setup'), 'francesi', .75), cal: wordT(LI('setup'), 'californiani', .95),
  giu: wordT(LI('judges'), 'giudici', .2), fr2: wordT(LI('judges'), 'francese', .95),
  ass: wordT(LI('blind'), 'assaggiando', .95),
  bia: wordT(LI('white'), 'bianchi', .3), cha: wordT(LI('white'), 'chardonnay', .7), ca2: wordT(LI('white'), 'california', .95),
  ros: wordT(LI('red'), 'rossi', .2), cab: wordT(LI('red'), 'cabernet', .5), nap: wordT(LI('red'), 'napa', .9),
  gio: wordT(LI('press'), 'giornalista', .3), mon: wordT(LI('press'), 'mondo', .95),
  fuo: wordT(LI('effect'), 'fuori', .8),
  tre: wordT(LI('rematch'), 'trentanni', .1), ro2: wordT(LI('rematch'), 'rossi', .6), ca3: wordT(LI('rematch'), 'californiani', .95),
  p2: wordT(LI('pay'), 'storia', .8),
};
const PALE = ['#f4ecb8', '#dcc878'], RED = ['#7a1a3a', '#2a0818'];
const WSX = 1000 / (360 * Math.cos(13.5 * Math.PI / 180)), wxy = (lon, lat) => [(lon + 180) * 1000 / 360, (84 - lat) * WSX];
/* ---------- drawings ---------- */
function bag(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#c8a26a'; c.beginPath(); c.moveTo(-70, 260); c.lineTo(-62, -150); c.lineTo(-40, -190); c.lineTo(40, -190); c.lineTo(62, -150); c.lineTo(70, 260); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(120,80,30,.45)'; c.lineWidth = 4; c.beginPath(); c.moveTo(-62, -150); c.lineTo(62, -150); c.stroke(); for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(-50 + i * 25, -186); c.lineTo(-54 + i * 26, -150); c.stroke(); }
  c.fillStyle = '#fffaf0'; c.beginPath(); c.arc(0, 40, 52, 0, 7); c.fill(); txt('?', 0, 46, 72, { serif: true, w: 800, col: K.wine }); c.restore(); }
function judge(x, y, s, k, t, i) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = ['#33240f', '#5e1230', '#3a4a5a'][i % 3]; c.beginPath(); c.arc(0, -70, 30, 0, 7); c.fill();
  c.beginPath(); c.moveTo(-44, 20); c.quadraticCurveTo(-44, -34, 0, -34); c.quadraticCurveTo(44, -34, 44, 20); c.closePath(); c.fill(); c.fillStyle = '#fffaf0'; c.save(); c.rotate(Math.sin(t * 2 + i) * .08); rr(16, -60, 46, 56, 6); c.fill(); c.fillStyle = K.wine; txt(String(10 + (i * 7) % 9), 39, -30, 26, { w: 800, col: K.wine }); c.restore(); c.restore(); }
function newspaper(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.rotate(-.06); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  c.fillStyle = '#f6f2e6'; rr(-260, -330, 520, 660, 10); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = K.ink; rr(-220, -290, 440, 60, 6); c.fill(); fitTxt('1976', 0, -258, 44, 400, { serif: true, w: 800, col: '#f6f2e6' });
  c.fillStyle = '#33240f'; rr(-220, -200, 440, 26, 6); c.fill(); rr(-220, -160, 320, 26, 6); c.fill(); c.fillStyle = 'rgba(51,36,15,.35)'; for (let i = 0; i < 12; i++) { rr(-220, -100 + i * 32, i % 4 === 3 ? 260 : 440, 10, 4); c.fill(); }
  c.fillStyle = '#c9b48e'; rr(30, -100, 190, 150, 6); c.fill(); flagUS(125, -25, 120, 1); c.restore(); }
function globe(x, y, r, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#7fb0c8'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.save(); c.beginPath(); c.arc(0, 0, r, 0, 7); c.clip();
  c.fillStyle = '#9ac27a'; const o = (t * 40) % (r * 2); [[-.5, -.3, .35, .25], [.3, .2, .4, .3], [-.1, .5, .25, .18], [.6, -.5, .2, .15]].forEach(([a, b, w, h]) => { c.beginPath(); c.ellipse(((a * r + o + r) % (r * 2.4)) - r * 1.2, b * r, w * r, h * r, .3, 0, 7); c.fill(); }); c.restore();
  c.strokeStyle = K.gold; c.lineWidth = 6; c.setLineDash([14, 10]); c.lineDashOffset = -NOW * 40; c.beginPath(); c.ellipse(0, 0, r * 1.35, r * .45, -.3, 0, 7); c.stroke(); c.setLineDash([]); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { topShade(.7); bottomShade(.5);   // footage: the Eiffel Tower over the Seine
  title2(TX.a1, TX.a2, 420, pop(t, .15, .5), true, 100); tag(TX.judgment, 540, 1300, pop(t, T.h2 + .1, .45), true, 54); }
function shSetup(t) { bgPaper(t, .1); const bk = io(seg(t, T.cie - .3, T.cie + .3));
  [[180, 0], [300, 1], [780, 2], [900, 3]].forEach(([x, i]) => { const k = pop(t, S.setup + .1 + i * .12, .45); if (bk < 1) { c.save(); c.globalAlpha = 1 - bk; bottleB(x, 900, .75, k, { glass: i < 2 ? '#2a3a22' : '#2a2a3a' }); c.restore(); } bag(x, 900, .78, Math.min(k, 1) * bk); });
  flagFR(240, 560, 130, pop(t, T.fra - .3, .45)); flagUS(840, 560, 130, pop(t, T.cal - .3, .45)); const vk = pop(t, S.setup + .4, .45); if (vk > 0) { c.save(); c.translate(540, 900); c.scale(Math.min(vk, 1.05), Math.min(vk, 1.05)); disc(0, 0, 66); txt('VS', 0, 4, 46, { w: 800, col: K.wine }); c.restore(); }
  tag(TX.fr, 240, 1180, pop(t, T.fra - .2, .45), true, 40); tag(TX.us, 840, 1180, pop(t, T.cal - .2, .45), true, 40); tag(TX.blind, 540, 430, pop(t, T.cie - .2, .45), true, 52); }
function shJudges(t) { bgPaper(t, .1); const k0 = pop(t, S.judges + .1, .45); if (k0 > 0) { c.save(); c.globalAlpha = Math.min(1, k0); c.fillStyle = '#7a5530'; rr(90, 1000, 900, 40, 12); c.fill(); c.fillStyle = '#fbf5e6'; rr(80, 975, 920, 30, 10); c.fill(); c.restore(); }
  for (let i = 0; i < 9; i++) judge(150 + i * 97, 940, .9, pop(t, S.judges + .1 + i * .08, .4), t, i); flagFR(540, 560, 130, pop(t, T.fr2 - .4, .45)); tag(TX.judges, 540, 1200, pop(t, T.giu - .2, .45), true, 48); }
function shBlind(t) { bgPaper(t, .1); for (let i = 0; i < 4; i++) { const x = 200 + i * 227, k = pop(t, S.blind + .1 + i * .1, .45); bag(x, 860, .7, k); }
  tag(TX.blind, 540, 430, pop(t, S.blind + .2, .45), true, 52); const qk = pop(t, T.ass - .5, .45); if (qk > 0) { c.save(); c.translate(540, 1270); c.scale(Math.min(qk, 1.05), Math.min(qk, 1.05)); disc(0, 0, 70); txt('?', 0, 6, 90, { serif: true, w: 800, col: K.wine }); c.restore(); } }
function shWhite(t) { bgPaper(t, .1); glass(360, 900, Math.min(1, pop(t, S.white + .1, .45)), PALE[0], PALE[1], .8, t); medal(760, 760, 1.0, pop(t, T.ca2 - .4, .45), '1'); flagUS(760, 1030, 150, pop(t, T.ca2 - .3, .45));
  tag(TX.white, 540, 430, pop(t, T.bia - .2, .45), true, 50); tag(TX.ch, 360, 1220, pop(t, T.cha - .2, .45), true, 42); tag(TX.winner, 760, 1180, pop(t, T.ca2 - .2, .45), false, 38); }
function shRed(t) { bgPaper(t, .1); glass(360, 900, Math.min(1, pop(t, S.red + .1, .45)), RED[0], RED[1], .8, t); medal(760, 760, 1.0, pop(t, T.nap - .5, .45), '1'); flagUS(760, 1030, 150, pop(t, T.nap - .4, .45));
  tag(TX.red, 540, 430, pop(t, T.ros - .2, .45), true, 50); tag(TX.cs, 360, 1220, pop(t, T.cab - .2, .45), true, 40); tag(TX.napa, 760, 1180, pop(t, T.nap - .2, .45), false, 40); }
function shPress(t) { bgPaper(t, .1); newspaper(380, 900, .9, pop(t, S.press + .1, .5), t); globe(820, 820, 120, pop(t, T.mon - .5, .45), t);
  tag(TX.press, 380, 470, pop(t, T.gio - .2, .45), true, 44); tag(TX.world, 820, 1040, pop(t, T.mon - .3, .45), false, 40); }
function shEffect(t) { sea(false); if (!WM) return; const M = WM.w, [cx, cy] = wxy(10, 5), s = 1.02; drawMap(M, s, cx, cy, [['land', K.land, '#b49a6c', 1.2]]);
  const P = [[-122.3, 38.3], [-70.6, -33.4], [-68.8, -32.9], [138.9, -34.5], [173.9, -41.5], [18.86, -33.93], [151.2, -32.6], [-1, 45]];
  P.forEach(([lo, la], i) => { const [mx, my] = wxy(lo, la), x = 540 + (mx - cx) * s, y = 880 + (my - cy) * s; pin(x, y, pop(t, S.effect + .3 + i * .18, .4), i === P.length - 1 ? K.gold : K.wine); });
  tag(TX.beyond, 540, 430, pop(t, T.fuo - .4, .45), true, 40); vignette(); }
function shRematch(t) { bgPaper(t, .1); calendarPage(330, 860, 1.0, pop(t, S.rematch + .1, .5), '2006', monthName(4)); medal(760, 760, 1.0, pop(t, T.ca3 - .45, .45), '1'); flagUS(760, 1030, 150, pop(t, T.ca3 - .35, .45));
  glass(760, 1260, .5 * Math.min(1, pop(t, T.ro2 - .3, .45)), RED[0], RED[1], .8, t); tag(TX.y2006, 540, 430, pop(t, T.tre - .2, .45), true, 50); tag(TX.again, 330, 1200, pop(t, T.ca3 - .2, .45), true, 40); }
function shPay(t) { topShade(.55); bottomShade(.55);   // footage: a boat on the Seine, the Eiffel Tower behind
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .3); }
SH = [[0, shHook, 1, 0], [S.setup - .05, shSetup, 0, 1], [S.judges - .05, shJudges, 0, 1], [S.blind - .05, shBlind, 0, 1], [S.white - .05, shWhite, 0, 1], [S.red - .05, shRed, 0, 1],
  [S.press - .05, shPress, 0, 1], [S.effect - .05, shEffect, 0, 1], [S.rematch - .05, shRematch, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
