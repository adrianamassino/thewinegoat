/* Reel "Constantia: Napoleon's wine" (Dec 2026) — uses kit.js, uses art.js. Constantia, near Cape Town: the estate was founded in 1685 by the
   governor of the Cape colony; an unfortified sweet wine made mostly from Muscat (Muscat de Frontignan); a favourite of kings and emperors,
   Frederick the Great, Queen Victoria and Napoleon, who had it shipped to him in exile on St Helena; Jane Austen mentions it in Sense and
   Sensibility (1811); phylloxera and powdery mildew (oidium) devastated the vineyards in the late 19th century and production stopped; the sweet
   wine came back in 1986 (Wikipedia: Constantia (wine); Dec 2026). Maps from Natural Earth (public domain); everything else is drawn (no
   portraits, no emblems, no flags, no coats of arms, no producer names, no historical bottle shapes). */
'use strict';
kitScenes(['hook', 'y1685', 'sweet', 'kings', 'austen', 'decline', 'revival', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-lying-on-wine-books-with-vine-leaves.webp'], ['map', 'tools/social/pilot/constantiamap.js']]);
let CO = null; KIT.after = () => { CO = mapP(window.CONSTANTIAMAP); };
const T = {
  nap: wordT(LI('hook'), 'napoleone', .1), esi: wordT(LI('hook'), 'esilio', .4), ele: wordT(LI('hook'), 'santelena', .55), suda: wordT(LI('hook'), 'sudafrica', .75), con: wordT(LI('hook'), 'constantia', .97),
  ten: wordT(LI('y1685'), 'tenuta', .05), y85: wordT(LI('y1685'), '1685', .3), cap: wordT(LI('y1685'), 'capo', .55), gov: wordT(LI('y1685'), 'governatore', .8),
  dol: wordT(LI('sweet'), 'dolce', .25), for: wordT(LI('sweet'), 'fortificato', .5), mos: wordT(LI('sweet'), 'moscato', .95),
  re: wordT(LI('kings'), 're', .15), fed: wordT(LI('kings'), 'federico', .5), vit: wordT(LI('kings'), 'vittoria', .78), nap2: wordT(LI('kings'), 'napoleone', .95),
  aus: wordT(LI('austen'), 'austen', .2), rag: wordT(LI('austen'), 'ragione', .5), y11: wordT(LI('austen'), '1811', .9),
  ott: wordT(LI('decline'), 'ottocento', .2), fil: wordT(LI('decline'), 'fillossera', .35), oid: wordT(LI('decline'), 'oidio', .45), dev: wordT(LI('decline'), 'devastarono', .55), fer: wordT(LI('decline'), 'fermò', .97),
  tor: wordT(LI('revival'), 'tornato', .6), y86: wordT(LI('revival'), '1986', .9),
  p2: wordT(LI('pay'), 'da', .6),
};
const MUS = ['#f0d890', '#c09838'], AMBER = ['#e0a640', '#9a5a10'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function bicorne(x, y, s, k, dark) {   // a plain two-cornered hat, black with a gold edge (no cockade)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = dark ? 'transparent' : 'rgba(40,25,5,.35)'; c.shadowBlur = 18; c.shadowOffsetY = 8;
  c.fillStyle = '#1c1a22'; c.beginPath(); c.moveTo(-170, 30); c.quadraticCurveTo(-120, -20, -60, -70); c.quadraticCurveTo(0, -120, 60, -70); c.quadraticCurveTo(120, -20, 170, 30); c.quadraticCurveTo(0, 0, -170, 30); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = '#d9b45a'; c.lineWidth = 8; c.beginPath(); c.moveTo(-170, 30); c.quadraticCurveTo(0, 0, 170, 30); c.stroke(); c.restore(); }
function capeHouse(x, y, s, k) {   // a white farmhouse of the Cape: thatched roof, a curved gable over the door
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 16; c.shadowOffsetY = 6;
  c.fillStyle = '#5a4a32'; c.beginPath(); c.moveTo(-170, -80); c.lineTo(-130, -150); c.lineTo(130, -150); c.lineTo(170, -80); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = '#fbf8f0'; c.fillRect(-160, -80, 320, 120); c.beginPath(); c.moveTo(-55, -80); c.lineTo(-55, -150); c.bezierCurveTo(-55, -190, -30, -200, -20, -215); c.quadraticCurveTo(0, -240, 20, -215); c.bezierCurveTo(30, -200, 55, -190, 55, -150); c.lineTo(55, -80); c.closePath(); c.fill();
  c.strokeStyle = '#c8bca0'; c.lineWidth = 3; c.stroke(); c.fillStyle = '#4a6a3a'; rr(-22, -40, 44, 80, [20, 20, 0, 0]); c.fill(); c.fillStyle = '#6a8a9a'; [-120, -80, 80, 120].forEach((a) => { c.fillRect(a - 14, -50, 28, 40); }); c.restore(); }
function spiritBot(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = 'rgba(220,235,245,.85)'; c.strokeStyle = '#7a9aaa'; c.lineWidth = 5;
  c.beginPath(); c.moveTo(-50, 90); c.lineTo(-50, -20); c.quadraticCurveTo(-50, -60, -18, -70); c.lineTo(-18, -120); c.lineTo(18, -120); c.lineTo(18, -70); c.quadraticCurveTo(50, -60, 50, -20); c.lineTo(50, 90); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#5a4a3a'; c.fillRect(-20, -138, 40, 22); c.fillStyle = K.foam; c.fillRect(-40, 0, 80, 50); txt('alcol', 0, 26, 24, { w: 800, col: K.ink }); c.restore(); }
function openBook(x, y, s, k, t) {   // an open book, the lines of text, a quill
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.35)'; c.shadowBlur = 26; c.shadowOffsetY = 10; c.fillStyle = '#7a2a3a'; rr(-330, -200, 660, 420, 18); c.fill(); c.shadowColor = 'transparent';
  [-1, 1].forEach((d) => { c.fillStyle = '#fbf6e8'; c.beginPath(); c.moveTo(0, -180); c.quadraticCurveTo(d * 150, -215, d * 310, -185); c.lineTo(d * 310, 190); c.quadraticCurveTo(d * 150, 160, 0, 195); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(80,60,40,.35)'; c.lineWidth = 6; for (let i = 0; i < 8; i++) { const yy = -130 + i * 38; c.beginPath(); c.moveTo(d * 40, yy); c.lineTo(d * (i === 7 ? 180 : 270), yy - 6 * d * 0); c.stroke(); } });
  c.strokeStyle = 'rgba(80,60,40,.4)'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, -180); c.lineTo(0, 195); c.stroke();
  c.save(); c.translate(250, -150); c.rotate(-.6 + Math.sin(t * 2) * .03); c.fillStyle = '#f4efe2'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(40, -120, 10, -260); c.quadraticCurveTo(-40, -120, 0, 0); c.fill(); c.strokeStyle = '#8a7a60'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 20); c.lineTo(8, -250); c.stroke(); c.restore(); c.restore(); }
function sickVine(x, y, s, k, kp, ko) {   // a vine whose leaves turn brown (phylloxera at the roots) and white with powder (powdery mildew)
  c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = '#6a4a2a'; c.lineWidth = 18; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -150); c.quadraticCurveTo(-60, -200, -110, -230); c.moveTo(0, -150); c.quadraticCurveTo(60, -200, 110, -240); c.stroke();
  [[-110, -250, -.4], [-40, -230, .1], [40, -250, -.1], [110, -260, .4], [0, -300, 0]].forEach(([a, b, r], i) => { vineLeaf(a, b, .55, Math.max(0, Math.min(.45, kp * .55 - i * .02)), r + kp * .25 * (a < 0 ? -1 : 1));
    if (ko > 0) { c.fillStyle = `rgba(255,255,255,${.85 * Math.min(1, ko)})`; for (let j = 0; j < 7; j++) { c.beginPath(); c.arc(a + (rnd(i * 9 + j) - .5) * 70, b + (rnd(i * 7 + j + 3) - .5) * 60, 7 + rnd(j + i) * 7, 0, 7); c.fill(); } } });
  c.restore(); }
function tableMountain(dark) { c.fillStyle = dark ? '#121620' : '#8a8a7a'; c.beginPath(); c.moveTo(-20, 1150); c.lineTo(80, 980); c.lineTo(200, 760); c.lineTo(880, 750); c.lineTo(960, 900); c.lineTo(1100, 1080); c.lineTo(1100, 1250); c.lineTo(-20, 1250); c.closePath(); c.fill();
  c.fillStyle = dark ? '#0c1018' : '#76766a'; c.beginPath(); c.moveTo(880, 750); c.lineTo(1000, 640); c.lineTo(1060, 720); c.lineTo(1100, 760); c.lineTo(1100, 1080); c.lineTo(960, 900); c.closePath(); c.fill(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!CO) return; const M = CO.sa, [hx, hy] = M.pt.helena, [mx, my] = M.pt.mid, [cx, cy, s] = camEase([[0, mx - 30, my - 70, 2.2], [T.con + .3, mx - 10, my - 80, 2.45]], t);
  drawMap(M, s, cx, cy, [['land', K.land2, '#8a6a3a', 2.5], ['ZAF', '#e9c06c', '#6a4518', 4], ['SHN', '#e9c06c', '#6a4518', 4]]);
  const route = [M.pt.cape, [M.pt.cape[0] - 120, M.pt.cape[1] - 60], [hx + 60, hy + 40], [hx, hy]], kr = io(seg(t, T.suda - .3, T.con + .2));
  c.save(); cam(cx, cy, s); goldRoute(route, kr, s, 12); c.restore(); if (kr > 0 && kr < 1) { const P = along(route, kr), [sx, sy] = atMap(P.x, P.y, s, cx, cy); barrelS(sx, sy - 30, .35, 1); }
  let [x, y] = mapAt(M, 'helena', s, cx, cy); disc(x, y, 18 * pop(t, Math.min(T.ele - .3, .1), .45), { bg: K.wine, ring: K.goldL }); bicorne(x + 120, y - 190, .75, pop(t, T.nap - .3, .45));
  tag('Napoleone in esilio', Math.max(220, Math.min(x + 140, 860)), y - 80, pop(t, T.esi - .2, .45), false, 32); tag('Sant’Elena', Math.max(170, Math.min(x, 880)), y + 80, pop(t, T.ele - .2, .45), true, 38);
  [x, y] = mapAt(M, 'zaf', s, cx, cy); tag('Sudafrica', Math.min(x, 880), Math.min(y, 1400), pop(t, T.suda - .2, .45), false, 36);
  [x, y] = mapAt(M, 'cape', s, cx, cy); disc(x, y, 16 * pop(t, T.con - .4, .45), { bg: K.wine, ring: K.goldL }); tag('Constantia', Math.max(200, Math.min(x - 40, 860)), Math.min(y + 90, 1440), pop(t, T.con - .3, .45), true, 42);
  vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); }
function shY1685(t) { sea(false); if (!CO) return; const M = CO.cp, [kx, ky] = M.pt.constantia, s = 2.2, cx = kx + 30, cy = ky + 40;
  drawMap(M, s, cx, cy, [['ZAF', '#ecd6a4', '#6a4518', 3.5]]); let [x, y] = mapAt(M, 'cape', s, cx, cy); disc(x, y, 16 * pop(t, T.cap - .3, .45), { bg: K.ink, ring: K.foam }); tag('Città del Capo', Math.min(x + 200, 880), y - 30, pop(t, T.cap - .2, .45), false, 32);
  [x, y] = mapAt(M, 'constantia', s, cx, cy); disc(x, y, 18 * pop(t, S.y1685 + .03, .45), { bg: K.wine, ring: K.goldL }); capeHouse(x + 20, y + 250, .7, pop(t, S.y1685 + .05, .45)); tag('la tenuta', x + 20, y + 330, pop(t, T.ten - .1, .45), true, 34);
  calendarPage(850, 440, .42, pop(t, T.y85 - .35, .45), '1685', ''); tag('il governatore della colonia', 540, 1420, pop(t, T.gov - .2, .45), false, 30); vignette(); }
function shSweet(t) { bgPaper(t, .12); const kd = pop(t, S.sweet + .03, .45); if (kd > 0) disc(400, 830, 270 * Math.min(kd, 1.05), { bg: '#f3dfa8', ring: '#c08a2a' });
  glass(400, 900, 1.25, AMBER[0], AMBER[1], .5, t); tag('vino dolce', 400, 1200, pop(t, T.dol - .2, .45), true, 40);
  spiritBot(830, 520, .9, pop(t, T.for - .5, .45)); noEntry(830, 510, 120, pop(t, T.for - .3, .45)); tag('non fortificato', 830, 700, pop(t, T.for - .2, .45), false, 30);
  grapes(800, 1000, .8 * Math.min(1.05, pop(t, T.mos - .45, .45)), MUS, .05, 5); tag('Moscato', 800, 1200, pop(t, T.mos - .25, .45), true, 36); }
function shKings(t) { bgPaper(t, .12); const kd = pop(t, S.kings + .03, .45); if (kd > 0) disc(540, 640, 220 * Math.min(kd, 1.05), { bg: '#f3dfa8', ring: '#c08a2a' }); glass(540, 700, 1.0, AMBER[0], AMBER[1], .5, t);
  tag('re, regine e imperatori', 540, 380, pop(t, T.re - .2, .45), true, 36);
  crown(200, 1050, .62, pop(t, T.fed - .35, .45), t); tag('Federico il Grande', 200, 1220, pop(t, T.fed - .2, .45), false, 28);
  crown(540, 1060, .52, pop(t, T.vit - .4, .45), t + 1); tag('la regina Vittoria', 540, 1220, pop(t, T.vit - .2, .45), false, 28);
  bicorne(880, 1090, .78, pop(t, T.nap2 - .4, .45)); tag('Napoleone', 880, 1220, pop(t, T.nap2 - .25, .45), false, 28); }
function shAusten(t) { bgPaper(t, .12); const kd = pop(t, S.austen + .03, .45); if (kd > 0) disc(540, 860, 300 * Math.min(kd, 1.05), { bg: '#ecd3d6', ring: '#7a2a3a' });
  openBook(540, 880, 1.15, pop(t, S.austen + .08, .45), t); tag('Jane Austen', 540, 1190, pop(t, T.aus - .2, .45), true, 42); tag('«Ragione e sentimento»', 540, 1290, pop(t, T.rag - .2, .45), false, 34);
  calendarPage(820, 460, .4, pop(t, T.y11 - .35, .45), '1811', ''); }
function shDecline(t) { bgPaper(t, .12); const kd = pop(t, S.decline + .03, .45); calendarPage(300, 470, .42, kd, 'XIX sec.', 'fine');
  const kp = io(seg(t, T.fil - .2, T.dev + .5)), ko = io(seg(t, T.oid - .2, T.oid + .6)); sickVine(320, 1240, 1.1, 1, kp, ko); sickVine(760, 1260, 1.0, 1, kp, ko);
  magnifier(780, 520, 150, pop(t, T.fil - .4, .45)); if (pop(t, T.fil - .3, .45) > 0) louse(780, 520, .7, t, pop(t, T.fil - .3, .45)); tag('fillossera', 780, 720, pop(t, T.fil - .2, .45), true, 32); tag('oidio', 560, 860, pop(t, T.oid - .2, .45), true, 32);
  tag('la produzione si fermò', 540, 1440, pop(t, T.fer - .5, .45), false, 32); }
function shRevival(t) { bgPaper(t, .12); const kd = pop(t, S.revival + .03, .45); if (kd > 0) disc(540, 880, 280 * Math.min(kd, 1.05), { bg: '#f3dfa8', ring: '#c08a2a' });
  const ku = io(seg(t, T.tor - .4, T.tor + .5)); bottleB(540, lerp(1060, 880, ku), 1.05, pop(t, S.revival + .08, .45), { glass: '#c08a2a', capsule: '#7a2a3a', label: '#f6ecd4', band: '#b8862b' });
  for (let i = 0; i < 10; i++) sparkle(540 + Math.cos(i * .63 + t) * 300, 880 + Math.sin(i * .63 + t) * 300, ku * (.5 + .5 * Math.sin(t * 3 + i)), 6, 18);
  calendarPage(830, 450, .42, pop(t, T.y86 - .35, .45), '1986', ''); tag('è tornato', 540, 1300, pop(t, T.tor - .2, .45), true, 40); tag('vino dolce di Constantia', 540, 1400, pop(t, S.revival + .3, .45), false, 30); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, 1100); g.addColorStop(0, '#0d1322'); g.addColorStop(1, '#2a2438'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.save(); c.globalAlpha = .9; moon(820, 300, 46); c.restore();
  for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 70) * W, 100 + rnd(i + 90) * 420, 2.5, 0, 7); c.fill(); } tableMountain(true);
  c.fillStyle = '#10203a'; c.fillRect(0, 1250, W, H - 1250); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16);
  glass(760, 1260, .85, AMBER[0], AMBER[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .4); }
SH = [[0, shHook, 0, 0], [S.y1685 - .05, shY1685, 0, 0], [S.sweet - .05, shSweet, 0, 1], [S.kings - .05, shKings, 0, 1], [S.austen - .05, shAusten, 0, 1], [S.decline - .05, shDecline, 0, 1],
  [S.revival - .05, shRevival, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
