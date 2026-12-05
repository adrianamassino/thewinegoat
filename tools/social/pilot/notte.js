/* Reel "Harvest at night" (Dec 2026) — uses kit.js, uses art.js. In hot regions grapes are often picked at night: by day, in the sun,
   berries can go above 30 °C; warm grapes lose aromas and oxidise faster, and fermentation is harder to control; at night the fruit
   reaches the winery cool, so less energy is needed to chill it, and the pickers avoid the heat; by machine or by hand with head
   torches; done in California, Australia, Provence and now also in Bordeaux (Decanter, "Why are grapes picked at night?" 2018;
   phys.org/AFP, "Climate: Bordeaux winemakers harvest at night", 2023; CBS Sacramento, Lodi night harvest). No people are drawn. */
'use strict';
kitScenes(['hook', 'hot', 'lose', 'ferm', 'cool', 'energy', 'workers', 'how', 'where', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-sleeping-on-grape-bunches.webp']]);
const T = {
  cal: wordT(LI('hook'), 'calde', .35), not: wordT(LI('hook'), 'notte', .95),
  sol: wordT(LI('hot'), 'sole', .25), aci: wordT(LI('hot'), 'acini', .45), tre: wordT(LI('hot'), 'trenta', .8),
  pro: wordT(LI('lose'), 'profumi', .45), oss: wordT(LI('lose'), 'ossida', .7),
  fer: wordT(LI('ferm'), 'fermentazione', .3), con: wordT(LI('ferm'), 'controllare', .95),
  no2: wordT(LI('cool'), 'notte', .15), can: wordT(LI('cool'), 'cantina', .75), fre: wordT(LI('cool'), 'fresca', .97),
  ene: wordT(LI('energy'), 'energia', .6),
  lav: wordT(LI('workers'), 'lavora', .4), cad: wordT(LI('workers'), 'caldo', .95),
  mac: wordT(LI('how'), 'macchine', .35), man: wordT(LI('how'), 'mano', .6), lam: wordT(LI('how'), 'lampade', .85),
  cfa: wordT(LI('where'), 'california', .2), aus: wordT(LI('where'), 'australia', .4), prv: wordT(LI('where'), 'provenza', .6), bdx: wordT(LI('where'), 'bordeaux', .97),
  p2: wordT(LI('pay'), 'vendemmia', .7),
};
/* ---------- drawings ---------- */
function night(t, rows = true, moon = true) {   // a night sky with stars and (unless a title is there) the moon, dark vine rows below
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0e1530'); g.addColorStop(.6, '#1e2a50'); g.addColorStop(1, '#2a2440'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 60; i++) { const a = .3 + .7 * Math.abs(Math.sin(t * (.6 + rnd(i) * 1.4) + i)); c.fillStyle = `rgba(255,250,230,${a * .8})`; c.beginPath(); c.arc(rnd(i * 3) * W, 260 + rnd(i * 5) * 700, 1.5 + rnd(i * 7) * 2.5, 0, 7); c.fill(); }
  if (moon) { c.fillStyle = '#f4ecd0'; c.beginPath(); c.arc(930, 290, 56, 0, 7); c.fill(); c.fillStyle = 'rgba(200,190,160,.35)'; [[914, 274, 11], [946, 306, 8], [922, 314, 6]].forEach(([a, b, r]) => { c.beginPath(); c.arc(a, b, r, 0, 7); c.fill(); }); }
  if (rows) { c.fillStyle = '#141a2c'; c.beginPath(); c.moveTo(0, 1250); c.quadraticCurveTo(540, 1150, W, 1240); c.lineTo(W, H); c.lineTo(0, H); c.closePath(); c.fill();
    c.fillStyle = '#1e2a1e'; for (let r = 0; r < 4; r++) { const y = 1290 + r * 70; for (let i = 0; i < 18; i++) { c.beginPath(); c.arc(30 + i * 62 + (r % 2) * 30, y, 16 + r * 3, 0, 7); c.fill(); } } } }
function dayBg(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#f6e6b8'); g.addColorStop(1, '#f2d9a0'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function harvester(x, y, s, k, t, beam) {   // a straddle harvester over a vine row, its headlights on
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z);
  if (beam > 0) { c.save(); c.globalAlpha = .35 * beam; const g = c.createLinearGradient(140, 0, 600, 0); g.addColorStop(0, 'rgba(255,240,170,1)'); g.addColorStop(1, 'rgba(255,240,170,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(150, -150); c.lineTo(620, -260); c.lineTo(620, 60); c.lineTo(150, -100); c.closePath(); c.fill(); c.restore(); }
  c.fillStyle = '#b8402a'; c.beginPath(); c.moveTo(-160, 100); c.lineTo(-160, -220); c.lineTo(160, -220); c.lineTo(160, 100); c.lineTo(90, 100); c.lineTo(90, -60); c.quadraticCurveTo(0, -110, -90, -60); c.lineTo(-90, 100); c.closePath(); c.fill();
  c.fillStyle = '#d8d8c8'; rr(-110, -330, 200, 120, 14); c.fill(); c.fillStyle = 'rgba(120,170,200,.8)'; rr(-90, -312, 160, 70, 10); c.fill(); c.fillStyle = '#2a2a2a'; [[-130, 110], [130, 110]].forEach(([a, b]) => { c.beginPath(); c.arc(a, b, 46, 0, 7); c.fill(); });
  c.fillStyle = '#fff3b0'; c.beginPath(); c.arc(152, -150, 14, 0, 7); c.fill(); c.beginPath(); c.arc(152, -110, 10, 0, 7); c.fill(); c.restore(); }
function crate(x, y, s, k, col, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); for (let i = 0; i < 5; i++) { c.save(); c.translate(-120 + i * 60, -40 - (i % 2) * 20); c.scale(.38, .38); grapes(0, 0, 1, col, 0, i); c.restore(); }
  c.fillStyle = '#c08a4a'; rr(-170, -30, 340, 130, 12); c.fill(); c.fillStyle = '#a06a30'; for (let i = 0; i < 3; i++) { rr(-150, -10 + i * 38, 300, 14, 6); c.fill(); } c.restore(); }
function bunch(x, y, s, k, col, t, n = 3) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * Math.min(k, 1.05), s * Math.min(k, 1.05)); grapes(0, 0, 1, col, Math.sin(t + n) * .04, n); c.restore(); }
function waves(x, y, k, t, col = '#e0602a') { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = col; c.lineWidth = 7; c.lineCap = 'round'; for (let i = 0; i < 3; i++) { c.beginPath(); for (let j = 0; j <= 12; j++) { const u = j / 12; c.lineTo(x - 60 + i * 60 + Math.sin(u * 7 + t * 4 + i) * 10, y - u * 150); } c.stroke(); } c.restore(); }
function swirls(x, y, k, t, col = '#b07ac0') { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.strokeStyle = col; c.lineWidth = 7; c.lineCap = 'round'; for (let i = 0; i < 3; i++) { const ph = (t * .5 + i / 3) % 1; c.globalAlpha = Math.min(1, k) * (1 - ph);
  c.beginPath(); for (let j = 0; j <= 14; j++) { const u = j / 14; c.lineTo(x - 60 + i * 60 + Math.sin(u * 8 + i) * 18, y - u * 160 - ph * 120); } c.stroke(); } c.restore(); }
function chiller(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#dfe6ea'; rr(-180, -160, 360, 320, 24); c.fill(); c.strokeStyle = '#9aa6b0'; c.lineWidth = 8; rr(-180, -160, 360, 320, 24); c.stroke();
  c.save(); c.translate(-50, 0); c.rotate(t * 3); c.fillStyle = '#8aa0ae'; for (let i = 0; i < 4; i++) { c.rotate(Math.PI / 2); c.beginPath(); c.ellipse(0, -50, 22, 50, 0, 0, 7); c.fill(); } c.restore(); c.fillStyle = '#6a7a86'; c.beginPath(); c.arc(-50, 0, 16, 0, 7); c.fill(); snowflake(100, -40, 50, 1, '#6aa6d6');
  c.fillStyle = '#9aa6b0'; rr(60, 60, 90, 30, 8); c.fill(); c.restore(); }
function secateurs(x, y, s, k, rot) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#9aa4ac'; c.beginPath(); c.moveTo(0, 0); c.lineTo(-20, -130); c.quadraticCurveTo(10, -150, 30, -120); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(6, 0); c.lineTo(40, -110); c.quadraticCurveTo(46, -80, 26, -10); c.fill(); c.fillStyle = '#c0302a'; rr(-40, 0, 30, 140, 14); c.fill(); rr(14, 0, 30, 140, 14); c.fill(); c.restore(); }
function headlamp(x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.globalAlpha = .4; const g = c.createLinearGradient(0, 0, 500, 0); g.addColorStop(0, '#fff3b0'); g.addColorStop(1, 'rgba(255,243,176,0)'); c.fillStyle = g;
  c.beginPath(); c.moveTo(40, -20); c.lineTo(520, -140); c.lineTo(520, 140); c.lineTo(40, 20); c.closePath(); c.fill(); c.globalAlpha = 1; c.strokeStyle = '#3a3a44'; c.lineWidth = 18; c.beginPath(); c.ellipse(-80, 0, 110, 70, 0, 0, 7); c.stroke();
  c.fillStyle = '#5a5a66'; rr(-10, -40, 60, 80, 16); c.fill(); c.fillStyle = '#fff3b0'; c.beginPath(); c.arc(40, 0, 22, 0, 7); c.fill(); c.restore(); }
function earth(x, y, r, k, t, pins) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#2a3a6a'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill();
  c.save(); c.beginPath(); c.arc(0, 0, r, 0, 7); c.clip(); c.fillStyle = '#4a5a40'; [[-.55, -.45, .35, .25], [.15, -.25, .4, .3], [.4, .35, .3, .35], [-.45, .45, .25, .25]].forEach(([a, b, w, h]) => { c.beginPath(); c.ellipse(a * r, b * r, w * r, h * r, .4, 0, 7); c.fill(); }); c.restore();
  c.strokeStyle = '#6a8aa6'; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); pins.forEach(([a, b, kk]) => { if (kk <= 0) return; c.save(); c.translate(a * r, b * r); c.globalAlpha = Math.min(1, kk); c.fillStyle = '#fff3b0'; c.beginPath(); c.arc(0, 0, 16 * Math.min(kk, 1.05), 0, 7); c.fill();
    c.globalAlpha = .3 * Math.min(1, kk); c.beginPath(); c.arc(0, 0, 40, 0, 7); c.fill(); c.restore(); }); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { night(t, true, false); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), true, 104); harvester(lerp(-200, 420, io(seg(t, .3, T.not))), 1250, .9, 1, t, 1); crate(840, 1420, .9, pop(t, T.cal, .45), GR.black, t); }
function shHot(t) { dayBg(t); sun(820, 520, 110 * Math.min(1, pop(t, T.sol - .3, .45) + .001), t); bunch(400, 1000, 1.25, pop(t, S.hot + .05, .45), GR.black, t, 3); waves(400, 760, seg(t, T.aci - .3, T.tre), t);
  thermoM(820, 1080, .95, pop(t, T.aci - .3, .45), .2 + .65 * io(seg(t, T.aci, T.tre + .2)), '#d0302a'); tag(TX.c30, 820, 1420 - 20, pop(t, T.tre - .3, .45), true, 46); }
function shLose(t) { dayBg(t); const ok = seg(t, T.oss - .4, T.oss + .6); bunch(540, 1050, 1.3, 1, [lerpC('#5a4a7a', '#7a5a3a', ok), lerpC('#160a22', '#3a2010', ok)], t, 3); swirls(540, 820, seg(t, T.pro - .6, T.pro + .2), t);
  tag(TX.aroma, 300, 560, pop(t, T.pro - .3, .45), true, 42); tag(TX.ox, 780, 560, pop(t, T.oss - .3, .45), true, 42); }
function lerpC(a, b, u) { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], u)).toString(16).padStart(2, '0')).join(''); }
function shFerm(t) { dayBg(t); tankS(540, 1050, 1.05, pop(t, S.ferm + .05, .45), t, { fill: '#7a1a3a', level: 40, bubbles: true, heat: .5 * seg(t, T.fer, T.con) }); tag(TX.ferm, 540, 500, pop(t, T.con - .5, .45), true, 40); thermoM(880, 980, .7, pop(t, T.fer - .2, .45), .75, '#d0302a'); }
function shCool(t) { night(t, false); crate(540, 1150, 1.5, pop(t, S.cool + .05, .45), GR.black, t); thermoM(880, 980, .7, pop(t, T.fre - .6, .45), .25, '#6aa6d6'); tag(TX.cool, 540, 720, pop(t, T.fre - .3, .45), true, 46); }
function shEnergy(t) { night(t, false); chiller(400, 1050, 1.05, pop(t, S.energy + .05, .45), t); const v = .85 - .55 * io(seg(t, T.ene - .4, T.ene + .6)); c.save(); c.fillStyle = 'rgba(255,255,255,.15)'; rr(780, 760, 90, 520, 30); c.fill(); c.fillStyle = '#e9c979'; rr(780, 760 + 520 * (1 - v), 90, 520 * v, 30); c.fill(); c.restore();
  tag(TX.energy, 540, 600, pop(t, T.ene - .3, .45), true, 46); }
function shWorkers(t) { night(t, false); crate(360, 1150, 1.2, 1, GR.black, t); secateurs(760, 1080, 1.4, pop(t, T.lav - .4, .45), .4 + Math.sin(t * 3) * .05); sun(780, 650, 80, t); crossX(780, 650, 120, pop(t, T.cad - .4, .45)); tag(TX.workers, 540, 870, pop(t, T.cad - .3, .45), true, 44); }
function shHow(t) { night(t); harvester(330, 1240, .85, pop(t, T.mac - .4, .45), t, 1); headlamp(640, 820, .8, pop(t, T.man - .3, .45), t); tag(TX.lamp, 760, 1000, pop(t, T.lam - .3, .45), true, 42); }
function shWhere(t) { night(t, false); earth(540, 980, 380, pop(t, S.where + .05, .5), t, [[-.62, -.3, pop(t, T.cfa - .3, .4)], [.62, .42, pop(t, T.aus - .3, .4)], [.02, -.22, pop(t, T.prv - .3, .4)], [-.06, -.3, pop(t, T.bdx - .3, .4)]]);
  tag(TX.where, 540, 1440 - 20, pop(t, T.aus - .3, .45), true, 32); }
function shPay(t) { night(t, true, false); crate(540, 1380, 1.2, 1, GR.black, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 1, 0], [S.hot - .05, shHot, 0, 1], [S.lose - .05, shLose, 0, 1], [S.ferm - .05, shFerm, 0, 1], [S.cool - .05, shCool, 1, 0], [S.energy - .05, shEnergy, 1, 0],
  [S.workers - .05, shWorkers, 1, 0], [S.how - .05, shHow, 1, 0], [S.where - .05, shWhere, 1, 0], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
