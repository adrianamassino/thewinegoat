/* Reel "Egri Bikavér: bull's blood" (Dec 2026) — uses kit.js, uses art.js. Egri Bikavér (bull's blood) from Eger, northern Hungary; the
   legend: in the 1552 Ottoman siege the defenders drank red wine, and seeing their red beards the Turks thought they drank bull's blood;
   the town's own tourist site says the legend is probably not true, red grapes came to Hungary later; the name is first written in 1846,
   in a drinking song by a Hungarian poet; a blend of at least three varieties, Kékfrankos the anchor; Superior: at least five varieties,
   at least 12 months in wooden cask (visiteger.com; Wikipedia, "Egri Bikavér"). Map from Natural Earth (public domain); everything else
   is drawn (no people, no flags or emblems). */
'use strict';
kitScenes(['hook', 'where', 'siege', 'beards', 'myth', 'y1846', 'blend', 'superior', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-sunglasses-sitting-on-barrel-with-wine.webp'], ['map', 'tools/social/pilot/bikavermap.js']]);
let BM = null; KIT.after = () => { BM = mapP(window.BIKAVERMAP); };
const T = {
  san: wordT(LI('hook'), 'sangue', .45), tor: wordT(LI('hook'), 'toro', .6), egr: wordT(LI('hook'), 'legri', .95),
  eg2: wordT(LI('where'), 'eger', .55), nor: wordT(LI('where'), 'nord', .75),
  y52: wordT(LI('siege'), '1552', .3), ass: wordT(LI('siege'), 'lassedio', .45), dif: wordT(LI('siege'), 'difensori', .75), ros: wordT(LI('siege'), 'rosso', .97),
  bar: wordT(LI('beards'), 'barbe', .35), sg2: wordT(LI('beards'), 'sangue', .8),
  leg: wordT(LI('myth'), 'leggenda', .4), uve: wordT(LI('myth'), 'uve', .55), tar: wordT(LI('myth'), 'tardi', .95),
  isc: wordT(LI('y1846'), 'iscritto', .3), y46: wordT(LI('y1846'), '1846', .45), can: wordT(LI('y1846'), 'canzone', .65),
  sol: wordT(LI('blend'), 'sola', .25), tre: wordT(LI('blend'), 'tre', .5), kek: wordT(LI('blend'), 'kékfrankos', .97),
  sup: wordT(LI('superior'), 'superior', .2), cin: wordT(LI('superior'), 'cinque', .5), bot: wordT(LI('superior'), 'botte', .97),
  p2: wordT(LI('pay'), 'nato', .45),
};
const BLOOD = ['#8a1020', '#3a0410'], KEK = ['#3a1838', '#12040e'], VAR = [['#3a1838', '#12040e'], ['#5a1a3a', '#1e0612'], ['#4a1430', '#160410'], ['#6a2040', '#24060e'], ['#2e1030', '#0a020a']];
/* ---------- drawings ---------- */
function bbunch(x, y, s, k, t, n = 3, cols = KEK) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(0, 0, 1, cols, Math.sin(t * .8 + x) * .03, n); c.restore(); }
function bull(x, y, s, k, col = '#5a3a2a') {   // a bull's head seen from the front: broad face, curved horns, pale muzzle
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#efe4cc'; c.strokeStyle = '#b8a888'; c.lineWidth = 4;
  [-1, 1].forEach((sg) => { c.beginPath(); c.moveTo(sg * 70, -90); c.bezierCurveTo(sg * 170, -110, sg * 230, -170, sg * 200, -250); c.bezierCurveTo(sg * 190, -190, sg * 140, -140, sg * 80, -50); c.closePath(); c.fill(); c.stroke(); });
  c.fillStyle = col; [-1, 1].forEach((sg) => { c.beginPath(); c.ellipse(sg * 118, -40, 46, 22, sg * -.4, 0, 7); c.fill(); });
  c.beginPath(); c.moveTo(-100, -110); c.quadraticCurveTo(0, -150, 100, -110); c.quadraticCurveTo(120, 20, 70, 120); c.lineTo(-70, 120); c.quadraticCurveTo(-120, 20, -100, -110); c.fill();
  c.fillStyle = '#c89a8a'; c.beginPath(); c.ellipse(0, 110, 82, 54, 0, 0, 7); c.fill(); c.fillStyle = '#5a2a22'; [-1, 1].forEach((sg) => { c.beginPath(); c.ellipse(sg * 30, 112, 12, 18, 0, 0, 7); c.fill(); });
  c.fillStyle = '#1a0e08'; [-1, 1].forEach((sg) => { c.beginPath(); c.arc(sg * 48, -30, 11, 0, 7); c.fill(); }); c.restore(); }
function fortress(x, y, s, k) {   // a castle on a hill: walls with battlements and a round tower; (x, y) is the foot of the hill
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#9aa870'; c.beginPath(); c.moveTo(-380, 0); c.quadraticCurveTo(0, -260, 380, 0); c.closePath(); c.fill();
  const st = c.createLinearGradient(0, -420, 0, -120); st.addColorStop(0, '#d8cdb4'); st.addColorStop(1, '#b4a586'); c.fillStyle = st; c.fillRect(-260, -300, 520, 150);
  for (let i = 0; i < 11; i++) c.fillRect(-260 + i * 50, -324, 26, 26); c.fillRect(-60, -440, 120, 290); for (let i = 0; i < 4; i++) c.fillRect(-60 + i * 34, -464, 20, 26);
  c.fillStyle = '#4a3a2a'; rr(-30, -230, 60, 80, [30, 30, 0, 0]); c.fill(); c.fillRect(-10, -400, 20, 46); c.restore(); }
function goblet(x, y, s, k, t, tilt, drip) {   // a metal cup; tilt makes it spill, drip shows red drops
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.rotate(tilt); const g = c.createLinearGradient(-90, 0, 90, 0); g.addColorStop(0, '#9a8a6a'); g.addColorStop(.5, '#e6d8b0'); g.addColorStop(1, '#8a7a5a');
  c.fillStyle = g; c.beginPath(); c.moveTo(-90, -150); c.lineTo(90, -150); c.quadraticCurveTo(84, -30, 14, 0); c.lineTo(14, 90); c.lineTo(60, 120); c.lineTo(-60, 120); c.lineTo(-14, 90); c.lineTo(-14, 0); c.quadraticCurveTo(-84, -30, -90, -150); c.fill();
  c.fillStyle = BLOOD[0]; c.beginPath(); c.ellipse(0, -150, 90, 16, 0, 0, 7); c.fill(); c.restore();
  if (drip > 0) for (let i = 0; i < 6; i++) { const p = (t * .8 + i / 6) % 1; c.fillStyle = BLOOD[0]; c.beginPath(); c.arc(x + 110 * s + Math.sin(i) * 10, y - 140 * s + p * 260 * s, 9 * s * drip, 0, 7); c.fill(); } }
function songSheet(x, y, s, k, t) {   // a sheet of music with notes
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.rotate(-.05); c.shadowColor = 'rgba(60,40,10,.3)'; c.shadowBlur = 20; c.fillStyle = '#f4e8c8'; rr(-220, -280, 440, 560, 12); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = 'rgba(90,60,30,.55)'; c.lineWidth = 2.5; for (let st = 0; st < 3; st++) for (let l = 0; l < 5; l++) { const yy = -200 + st * 160 + l * 14; c.beginPath(); c.moveTo(-180, yy); c.lineTo(180, yy); c.stroke(); }
  c.fillStyle = '#3a2418'; c.strokeStyle = '#3a2418'; c.lineWidth = 4; for (let st = 0; st < 3; st++) for (let i = 0; i < 6; i++) { const nx = -150 + i * 58, ny = -200 + st * 160 + ((i * 3 + st) % 5) * 7 + Math.sin(t * 3 + i + st) * 2;
    c.beginPath(); c.ellipse(nx, ny + 28, 11, 8, -.4, 0, 7); c.fill(); c.beginPath(); c.moveTo(nx + 10, ny + 26); c.lineTo(nx + 10, ny - 20); c.stroke(); } c.restore(); }
function hourglassK(x, y, s, k, u) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); hourglass(0, 0, s, u); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); glass(290, 1240, .95 * Math.min(1.05, pop(t, .35, .5)), BLOOD[0], BLOOD[1], .55, t); bull(760, 1120, 1.05, pop(t, T.tor - .4, .5)); }
function shWhere(t) { c.fillStyle = K.land2; c.fillRect(0, 0, W, H); if (!BM) return; const M = BM.hu, s = 1.15, cx = 520, cy = 980, ke = seg(t, T.eg2 - .4, T.eg2);
  drawMap(M, s, cx, cy, [...['SVK', 'AUT', 'SRB', 'ROU', 'UKR', 'HRV', 'POL', 'CZE'].map((k) => [k, K.land2, '#b49a6c', 2]), ['HUN', K.land, '#8a6a3a', 2], ['HUN/Budapest', null, 'rgba(138,106,58,.5)', 1.5], ['HUN/Heves', `rgba(140,42,79,${.08 + .32 * ke})`, K.wine, 2]]);
  const [bx, by] = mapAt(M, 'budapest', s, cx, cy); disc(bx, by, 10); tag('Budapest', bx, by + 46, 1, false, 30);
  const [x, y] = mapAt(M, 'eger', s, cx, cy), k = pop(t, T.eg2 - .35, .45); if (k > 0) { pin(x, y, k); tag('Eger', x, y - 92, k, true, 38); } tag(TX.where, 540, 1470, pop(t, T.nor - .3, .45), true, 40); vignette(); }
function shSiege(t) { bgPaper(t, .1); fortress(540, 1300, 1.1, pop(t, S.siege + .05, .45)); calendarPage(860, 560, .42, pop(t, T.y52 - .45, .45), '1552', ''); goblet(250, 760, .7, pop(t, T.ros - .45, .45), t, 0, 0);
  tag(TX.y1552, 470, 470, pop(t, T.ass - .3, .45), true, 38); }
function shBeards(t) { bgPaper(t, .12); goblet(300, 980, 1.0, pop(t, S.beards + .05, .45), t, .5 * seg(t, T.bar - .3, T.bar + .3), seg(t, T.bar - .1, T.bar + .4)); bull(770, 900, .9, pop(t, T.sg2 - .45, .45)); qmark(900, 640, 56, pop(t, T.sg2 - .2, .4));
  tag(TX.beards, 540, 1400, pop(t, T.bar - .2, .45), true, 38); }
function shMyth(t) { bgPaper(t, .12); bull(540, 720, .8, pop(t, S.myth + .05, .45)); stamp(TX.myth, 540, 1000, pop(t, T.leg - .3, .4), -.08); bbunch(330, 1290, .55, pop(t, T.uve - .4, .45), t, 3, BLOOD);
  hourglassK(750, 1290, 1.0, pop(t, T.tar - .5, .45), io(seg(t, T.tar - .4, T.tar + 1))); }
function shY1846(t) { bgPaper(t, .12); songSheet(360, 980, 1.0, pop(t, S.y1846 + .05, .45), t); calendarPage(800, 760, .5, pop(t, T.y46 - .45, .45), '1846', ''); glass(800, 1280, .55 * Math.min(1.05, pop(t, T.can - .4, .45)), BLOOD[0], BLOOD[1], .55, t);
  tag(TX.y1846, 540, 470, pop(t, T.isc - .3, .45), true, 38); }
function shBlend(t) { bgPaper(t, .1); const n = 3; for (let i = 0; i < n; i++) bbunch(250 + i * 290, 700, (i === 0 ? 1.0 + .2 * io(seg(t, T.kek - .4, T.kek + .2)) : 1.0), pop(t, S.blend + .05 + i * .25, .45), t, 3, VAR[i]);
  const ka = seg(t, T.tre + .3, T.kek - .3); if (ka > 0) [250, 540, 830].forEach((x) => arrowLine(x, 900, lerp(x, 540, ka), lerp(900, 1040, ka), 1, K.gold, 8));
  glass(540, 1300, 1.0 * Math.min(1.05, pop(t, S.blend + .05, .45)), BLOOD[0], BLOOD[1], .55, t); tag('Kékfrankos', 250, 520, pop(t, T.kek - .35, .45), true, 34); tag(TX.blend, 540, 470, pop(t, T.tre - .3, .45), false, 36); }
function shSuperior(t) { bgPaper(t, .12); for (let i = 0; i < 5; i++) bbunch(150 + i * 195, 740, .7, pop(t, S.superior + .15 + i * .15, .45), t, 3, VAR[i]); const kb = pop(t, T.bot - .5, .45);
  if (kb > 0) { c.save(); c.globalAlpha = Math.min(1, kb); barrelS(540, 1200, 1.0, 1); c.restore(); } stamp('Superior', 540, 470, pop(t, S.superior + .1, .4), -.06, K.wine); tag(TX.superior, 540, 1420, pop(t, T.cin - .3, .45), true, 36); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 860, .4 + .4 * Math.sin(t * 2 + i), 6, 16); c.save(); c.globalAlpha = .45; bull(780, 1150, .8, 1); c.restore(); glass(400, 1260, .95, BLOOD[0], BLOOD[1], .55, t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.where - .05, shWhere, 0, 0], [S.siege - .05, shSiege, 0, 1], [S.beards - .05, shBeards, 0, 1], [S.myth - .05, shMyth, 0, 1], [S.y1846 - .05, shY1846, 0, 1],
  [S.blend - .05, shBlend, 0, 1], [S.superior - .05, shSuperior, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
