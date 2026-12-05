/* Reel "Is wine vegan?" (Dec 2026) — uses kit.js, uses art.js. Fining (clarification) removes the particles that make a wine cloudy;
   traditional agents are animal products: egg albumin, milk casein, gelatine, isinglass (fish swim bladders); they bind the particles
   and settle with them, then are removed (Liebherr FreshMAG, "Vegan wine"); egg whites are a traditional fining for red wines, where they
   soften tannins (WSET Level 3); in the EU, wines from the 2012 harvest labelled after 30 June 2012 must declare egg or milk when they
   can be detected in the final product (FSAI, "Wine and Allergens"; Regulation (EU) 579/2012); vegan wines use plant or mineral agents
   such as pea protein or bentonite clay, or are not fined and settle naturally (Liebherr FreshMAG; WSET Level 3). Everything is drawn. */
'use strict';
kitScenes(['hook', 'fining', 'agents', 'how', 'tannin', 'removed', 'label', 'vegan', 'unfined', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-with-grape-and-vine-leaf-crown.webp']]);
const T = {
  uva: wordT(LI('hook'), 'luva', .3), veg: wordT(LI('hook'), 'vegano', .95),
  chi: wordT(LI('fining'), 'chiarifica', .3), lim: wordT(LI('fining'), 'limpido', .97),
  ani: wordT(LI('agents'), 'animale', .3), alb: wordT(LI('agents'), 'albume', .45), cas: wordT(LI('agents'), 'caseina', .6), gel: wordT(LI('agents'), 'gelatina', .8), pes: wordT(LI('agents'), 'pesce', .97),
  par: wordT(LI('how'), 'particelle', .3), cad: wordT(LI('how'), 'cadono', .7), fon: wordT(LI('how'), 'fondo', .97),
  alb2: wordT(LI('tannin'), 'lalbume', .1), ros: wordT(LI('tannin'), 'rossi', .6), tan: wordT(LI('tannin'), 'tannini', .97),
  tol: wordT(LI('removed'), 'tolte', .3), tra: wordT(LI('removed'), 'tracce', .97),
  eur: wordT(LI('label'), 'europa', .15), y12: wordT(LI('label'), '2012', .3), uov: wordT(LI('label'), 'uovo', .55), lat: wordT(LI('label'), 'latte', .65), eti: wordT(LI('label'), 'etichetta', .97),
  vg: wordT(LI('vegan'), 'vegani', .1), pis: wordT(LI('vegan'), 'pisello', .65), ben: wordT(LI('vegan'), 'bentonite', .97),
  aff: wordT(LI('unfined'), 'affatto', .35), sol: wordT(LI('unfined'), 'solo', .75), tem: wordT(LI('unfined'), 'tempo', .97),
  p2: wordT(LI('pay'), 'dipende', .4),
};
const RED = ['#7a1a3a', '#3a0a1a'], CLOUD = ['#9a5a6a', '#6a3a48'];
/* ---------- drawings ---------- */
function cloudyGlass(x, y, s, k, t, haze) {   // a red wine glass with a haze of floating particles (haze 0..1)
  if (k <= 0) return; const z = s * Math.min(k, 1.05); glass(x, y, z, haze > .5 ? CLOUD[0] : RED[0], haze > .5 ? CLOUD[1] : RED[1], .6, t); if (haze <= 0) return;
  c.save(); c.translate(x, y); c.scale(z, z); c.beginPath(); c.moveTo(-110, -230); c.bezierCurveTo(-128, -60, -86, 40, 0, 52); c.bezierCurveTo(86, 40, 128, -60, 110, -230); c.closePath(); c.clip();
  for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(230,210,190,${.55 * haze})`; c.beginPath(); c.arc(-90 + rnd(i) * 180, -40 + rnd(i + 3) * 90 + Math.sin(t * 1.5 + i) * 6, 3 + rnd(i + 7) * 4, 0, 7); c.fill(); } c.restore(); }
function egg(x, y, r) { c.save(); c.translate(x, y); c.fillStyle = '#f2e2c0'; c.beginPath(); c.ellipse(0, 0, r * .62, r * .8, 0, 0, 7); c.fill(); c.strokeStyle = '#b8966a'; c.lineWidth = r * .05; c.stroke(); c.fillStyle = 'rgba(255,255,255,.8)'; c.beginPath(); c.ellipse(-r * .2, -r * .3, r * .12, r * .2, -.4, 0, 7); c.fill(); c.restore(); }
function milk(x, y, r) { c.save(); c.translate(x, y); c.fillStyle = '#f6f8fa'; c.strokeStyle = '#a8b4bc'; c.lineWidth = r * .05; c.beginPath(); c.moveTo(-r * .22, -r * .8); c.lineTo(r * .22, -r * .8); c.lineTo(r * .22, -r * .55); c.quadraticCurveTo(r * .45, -r * .4, r * .45, -r * .1); c.lineTo(r * .45, r * .75); c.lineTo(-r * .45, r * .75); c.lineTo(-r * .45, -r * .1); c.quadraticCurveTo(-r * .45, -r * .4, -r * .22, -r * .55); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#5a8ac8'; rr(-r * .45, r * .05, r * .9, r * .32, 4); c.fill(); c.restore(); }
function jelly(x, y, r) { c.save(); c.translate(x, y); c.fillStyle = 'rgba(232,186,110,.85)'; c.strokeStyle = '#c8943a'; c.lineWidth = r * .05; rr(-r * .5, -r * .4, r, r * .8, r * .14); c.fill(); c.stroke(); c.fillStyle = 'rgba(255,255,255,.5)'; rr(-r * .38, -r * .3, r * .3, r * .12, 6); c.fill(); c.restore(); }
function fish(x, y, r) { c.save(); c.translate(x, y); c.fillStyle = '#8aa8b8'; c.beginPath(); c.moveTo(-r * .7, 0); c.quadraticCurveTo(-r * .1, -r * .5, r * .45, 0); c.lineTo(r * .75, -r * .32); c.lineTo(r * .7, 0); c.lineTo(r * .75, r * .32); c.lineTo(r * .45, 0); c.quadraticCurveTo(-r * .1, r * .5, -r * .7, 0); c.fill();
  c.fillStyle = '#233'; c.beginPath(); c.arc(-r * .42, -r * .06, r * .06, 0, 7); c.fill(); c.restore(); }
function pea(x, y, r) { c.save(); c.translate(x, y); c.rotate(-.3); c.fillStyle = '#6aa84a'; c.beginPath(); c.moveTo(-r * .8, 0); c.quadraticCurveTo(0, -r * .55, r * .8, 0); c.quadraticCurveTo(0, r * .35, -r * .8, 0); c.fill(); c.fillStyle = '#9ad06a'; for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(-r * .42 + i * r * .28, -r * .05, r * .14, 0, 7); c.fill(); } c.restore(); }
function clay(x, y, r) { c.save(); c.translate(x, y); c.fillStyle = '#b8a890'; c.beginPath(); c.moveTo(-r * .7, r * .3); c.quadraticCurveTo(-r * .6, -r * .5, 0, -r * .45); c.quadraticCurveTo(r * .7, -r * .4, r * .65, r * .3); c.closePath(); c.fill(); c.fillStyle = 'rgba(80,60,40,.25)'; for (let i = 0; i < 8; i++) { c.beginPath(); c.arc(-r * .4 + rnd(i) * r * .8, -r * .2 + rnd(i + 3) * r * .4, r * .05, 0, 7); c.fill(); } c.restore(); }
function tankCut(x, y, s, k, t, o = {}) {   // a vessel cut open: the wine, haze particles, the fining agent binding them and sinking, a sediment on the floor
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#c8ccd0'; rr(-220, -330, 440, 660, 40); c.fill(); c.fillStyle = '#9aa2a8'; rr(-200, -310, 400, 620, 30); c.fill();
  c.save(); rr(-196, -306, 392, 612, 28); c.clip(); c.fillStyle = '#2a1a1a'; c.fillRect(-200, -310, 400, 620); const g = c.createLinearGradient(0, -260, 0, 300); g.addColorStop(0, RED[0]); g.addColorStop(1, RED[1]); c.fillStyle = g; c.fillRect(-200, -260, 400, 570);
  const fall = o.fall || 0, haze = o.haze ?? 1, bind = o.bind || 0;
  for (let i = 0; i < 46; i++) { const x0 = -170 + rnd(i) * 340, y0 = -230 + rnd(i + 5) * 480, yy = lerp(y0, 270 + rnd(i + 9) * 25, io(fall)); c.fillStyle = `rgba(230,205,185,${.7 * haze})`; c.beginPath(); c.arc(x0 + Math.sin(t + i) * 4 * (1 - fall), yy, 5, 0, 7); c.fill();
    if (bind > 0 && i % 3 === 0) { c.fillStyle = `rgba(255,255,255,${.85 * bind})`; c.beginPath(); c.arc(x0 + 7, yy - 6, 7 * bind, 0, 7); c.fill(); } }
  if (o.sed > 0) { c.fillStyle = `rgba(200,180,160,${o.sed})`; c.fillRect(-200, 268, 400, 40); }
  if (o.trace > 0) for (let i = 0; i < 6; i++) { c.fillStyle = `rgba(255,255,255,${.9 * o.trace})`; c.beginPath(); c.arc(-140 + rnd(i + 30) * 280, -150 + rnd(i + 40) * 300, 5, 0, 7); c.fill(); }
  c.restore(); c.restore(); }
function backLabel(x, y, s, k, lines, hl) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.fillStyle = '#fbf6ea'; rr(-300, -220, 600, 440, 20); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = 'rgba(122,83,32,.25)'; for (let i = 0; i < 4; i++) rr(-240, -170 + i * 44, 480 - (i % 2) * 120, 16, 8), c.fill();
  if (hl > 0) { c.fillStyle = `rgba(233,201,121,${.5 * Math.min(1, hl)})`; rr(-260, 30, 520, 120, 16); c.fill(); } fitTxt(lines, 0, 92, 52, 500, { w: 800, col: K.wine }); c.restore(); }
function meterH(x, y, w, v, k, col, lab) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x - w / 2, y - 28, w, 56, 28); c.fill(); c.fillStyle = col; rr(x - w / 2, y - 28, Math.max(56, w * v), 56, 28); c.fill(); c.restore(); if (lab) tag(lab, x, y + 70, k, false, 34); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .1); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); const k = pop(t, .35, .5); if (k > 0) { c.save(); c.translate(320, 1060); c.scale(Math.min(k, 1.05) * 1.2, Math.min(k, 1.05) * 1.2); grapes(0, 0, 1, GR.black, Math.sin(t) * .03, 3); c.restore(); }
  glass(760, 1180, .95, RED[0], RED[1], .6, t); vineLeaf(560, 760, .7, 0, .3); qmark(860, 720, 60, pop(t, T.veg - .4, .45)); }
function shFining(t) { bgPaper(t, .1); cloudyGlass(330, 1180, 1, 1, t, 1); arrowLine(470, 1000, 600, 1000, seg(t, T.chi - .3, T.chi + .4)); cloudyGlass(760, 1180, 1, pop(t, T.chi, .45), t, 1 - io(seg(t, T.chi + .2, T.lim))); tag(TX.fining, 540, 470, pop(t, T.chi - .2, .45), true, 44); }
function shAgents(t) { bgPaper(t, .1); const L = TX.agents.split(' · ');
  [[egg, T.alb, 300, 760], [milk, T.cas, 780, 760], [jelly, T.gel, 300, 1180], [fish, T.pes, 780, 1180]].forEach(([fn, a, x, y], i) => aromaDisc(fn, x, y, pop(t, Math.min(a, S.agents + .2 + i * .3) - .4, .45), L[i], { r: 120 })); }
function shHow(t) { bgPaper(t, .1); const fall = seg(t, T.cad - .3, T.fon + .4); tankCut(540, 1060, 1.1, pop(t, S.how + .05, .45), t, { bind: seg(t, T.par - .2, T.par + .5), fall, sed: fall }); tag(TX.how, 540, 470, pop(t, T.par - .2, .45), true, 46); }
function shTannin(t) { bgPaper(t, .1); glass(330, 1200, 1.05, RED[0], RED[1], .6, t); aromaDisc(egg, 330, 700, pop(t, S.tannin + .1, .45), null, { r: 100 });
  meterH(760, 1000, 380, .9 - .45 * io(seg(t, T.tan - .6, T.tan + .3)), pop(t, T.ros - .4, .45), '#7a1a3a', TX.tannin); }
function shRemoved(t) { bgPaper(t, .1); tankCut(540, 1060, 1.1, 1, t, { haze: 0, sed: 1 - io(seg(t, T.tol - .3, T.tol + .5)), trace: seg(t, T.tra - .5, T.tra) }); if (seg(t, T.tra - .5, T.tra) > 0) magnifierAt(t); tag(TX.traces, 540, 470, pop(t, T.tra - .3, .45), true, 44); }
function magnifierAt(t) { const k = pop(t, T.tra - .4, .45); if (k <= 0) return; c.save(); c.translate(790, 820); c.scale(Math.min(k, 1.05), Math.min(k, 1.05)); c.strokeStyle = '#7a5320'; c.lineWidth = 16; c.beginPath(); c.arc(0, 0, 80, 0, 7); c.stroke(); c.lineWidth = 22; c.lineCap = 'round'; c.beginPath(); c.moveTo(58, 58); c.lineTo(140, 140); c.stroke(); c.restore(); }
function shLabel(t) { bgPaper(t, .1); calendarPage(260, 700, .45, pop(t, S.label + .1, .45), '2012', ''); bottleB(820, 900, .9, pop(t, S.label + .2, .45), { glass: '#2c4a32', capsule: '#7a1428' });
  backLabel(540, 1240, 1, pop(t, T.uov - .4, .45), TX.label, seg(t, T.eti - .4, T.eti + .2)); }
function shVegan(t) { bgPaper(t, .1); const L = TX.vegan.split(' · '); vineLeaf(540, 700, 1, 0, 0); aromaDisc(pea, 320, 1100, pop(t, T.pis - .4, .45), L[0], { r: 130 }); aromaDisc(clay, 760, 1100, pop(t, T.ben - .4, .45), L[1], { r: 130 }); }
function shUnfined(t) { bgPaper(t, .1); const k = io(seg(t, T.sol - .5, T.tem + .4)); tankCut(400, 1060, 1, 1, t, { fall: k, sed: k * .8 }); hourglass(820, 1000, 1.6, 1); tag(TX.unfined, 540, 470, pop(t, T.aff - .4, .45), true, 46); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(540, 1260, .95, RED[0], RED[1], .6, t); vineLeaf(760, 1000, .6, 0, .4); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.fining - .05, shFining, 0, 1], [S.agents - .05, shAgents, 0, 1], [S.how - .05, shHow, 0, 1], [S.tannin - .05, shTannin, 0, 1], [S.removed - .05, shRemoved, 0, 1],
  [S.label - .05, shLabel, 0, 1], [S.vegan - .05, shVegan, 0, 1], [S.unfined - .05, shUnfined, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
