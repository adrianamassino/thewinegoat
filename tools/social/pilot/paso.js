/* Reel "Paso Robles: California of limestone" (Dec 2026) — uses kit.js, uses art.js. Fewer than 20 wineries in 1990, more than 200 today;
   grapes first introduced by Spanish missionaries at Mission San Miguel Arcángel; Ignacy Jan Paderewski, the Polish pianist and statesman,
   established a vineyard on his ranch and planted Zinfandel (Wikipedia: Paso Robles AVA; pasowine.com: region history, early 1920s); AVA
   established in 1983, eleven districts approved in 2014 (pasowine.com; Wikipedia); a day–night swing of up to about 50 °F (100 °F by day,
   50 °F at night, about 28 °C); the Templeton Gap lets fog and wind from Morro Bay through the mountains; calcareous soils, an ancient seabed
   full of fossils (Wine Folly: Paso Robles terroir); more than 60 grape varieties, from Cabernet Sauvignon to the Rhône grapes such as Syrah
   (pasowine.com: geography and climate; Wikipedia). Maps from Natural Earth (public domain); the mountain line and the eleven districts are
   drawn schematically (not the real boundaries); no people (no portrait of the pianist), no religious symbols, no emblems, no flags, no coats
   of arms, no producer names. */
'use strict';
kitScenes(['hook', 'mission', 'piano', 'ava', 'swing', 'gap', 'soils', 'grapes', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-sunglasses-sitting-on-barrel-with-wine.webp'], ['map', 'tools/social/pilot/pasomap.js']]);
let PZ = null; KIT.after = () => { PZ = mapP(window.PASOMAP); };
const T = {
  pas: wordT(LI('hook'), 'paso', .05), cal: wordT(LI('hook'), 'california', .25), y90: wordT(LI('hook'), '1990', .35), m20: wordT(LI('hook'), '20', .5), ogg: wordT(LI('hook'), 'oggi', .75), p200: wordT(LI('hook'), '200', .95),
  vit: wordT(LI('mission'), 'viti', .15), mis: wordT(LI('mission'), 'missionari', .45), smg: wordT(LI('mission'), 'miguel', .95),
  nov: wordT(LI('piano'), 'novecento', .1), pia: wordT(LI('piano'), 'pianista', .2), pad: wordT(LI('piano'), 'paderewski', .35), min: wordT(LI('piano'), 'ministro', .55), zin: wordT(LI('piano'), 'zinfandel', .8), ran: wordT(LI('piano'), 'ranch', .97),
  y83: wordT(LI('ava'), '1983', .3), y14: wordT(LI('ava'), '2014', .55), und: wordT(LI('ava'), 'undici', .85),
  gio: wordT(LI('swing'), 'giorno', .1), not: wordT(LI('swing'), 'notte', .25), sce: wordT(LI('swing'), 'scendere', .6), g30: wordT(LI('swing'), '30', .9),
  fre: wordT(LI('gap'), 'fresca', .1), neb: wordT(LI('gap'), 'nebbia', .25), pac: wordT(LI('gap'), 'pacifico', .35), var: wordT(LI('gap'), 'varco', .55), mon: wordT(LI('gap'), 'montagne', .7), tgap: wordT(LI('gap'), 'templeton', .9),
  calc: wordT(LI('soils'), 'calcarei', .3), fon: wordT(LI('soils'), 'fondali', .6), fos: wordT(LI('soils'), 'fossili', .95),
  ses: wordT(LI('grapes'), 'sessanta', .3), cab: wordT(LI('grapes'), 'cabernet', .75), syr: wordT(LI('grapes'), 'syrah', .97),
  p2: wordT(LI('pay'), 'calcare', .6),
};
const ZIN = ['#5a1838', '#200614'], CAB = ['#2c1236', '#0a040e'], SYR = ['#3a1840', '#14061a'], RED = ['#7a0a24', '#2c0410'];
const VAR = [['#3a1840', '#14061a'], ['#5a1838', '#200614'], ['#dfe6a8', '#a8b060'], ['#8e2a46', '#3a0a1a'], ['#efd890', '#c09a3a'], ['#2c1236', '#0a040e'], ['#b04a5a', '#601a2a'], ['#e8e0b0', '#b8a860']];
const RANGE = [[219, 77], [312, 192], [394, 284], [519, 499], [594, 592]];   // a schematic line of mountains between the coast and the valley (map units of the 'pz' box), with a gap between the 3rd and 4th
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function bigCard(x, y, w, h, k, fill) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.fillStyle = fill || 'rgba(246,236,212,.94)'; c.shadowColor = 'rgba(40,25,5,.25)'; c.shadowBlur = 20; rr(-w / 2, -h / 2, w, h, 36); c.fill(); c.restore(); }
function bigNum(s, x, y, size, k, col = K.wine) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); fitTxt(s, 0, 0, size, 860, { serif: true, w: 800, col }); c.restore(); }
function hBar(y, label, w, k, kn, num, col) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); txt(label, 170, y, 40, { w: 800, col: K.ink }); c.fillStyle = col; rr(250, y - 34, Math.max(12, w * kn), 68, 20); c.fill(); c.restore(); if (kn > .9) tag(num, Math.min(250 + w + 130, 900), y, Math.min(1, (kn - .9) * 10), true, 34); }
function pianoKeys(x, y, w, k, t) {   // a piano keyboard, white and black keys, a few keys pressed in turn
  if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); const n = 14, kw = w / n; c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 20; c.fillStyle = '#2a1a14'; rr(-w / 2 - 18, -150, w + 36, 290, 18); c.fill(); c.shadowColor = 'transparent';
  for (let i = 0; i < n; i++) { const down = Math.floor(t * 4) % n === i; c.fillStyle = down ? '#e8dcc0' : '#fbf8f0'; rr(-w / 2 + i * kw + 2, -120 + (down ? 4 : 0), kw - 4, 240, [0, 0, 8, 8]); c.fill(); }
  [0, 1, 3, 4, 5, 7, 8, 10, 11, 12].forEach((i) => { c.fillStyle = '#1a1210'; rr(-w / 2 + (i + 1) * kw - kw * .3, -120, kw * .6, 150, [0, 0, 6, 6]); c.fill(); }); c.restore(); }
function note(x, y, s, a) { c.save(); c.translate(x, y); c.scale(s, s); c.globalAlpha = a; c.fillStyle = K.wine; c.beginPath(); c.ellipse(0, 0, 18, 13, -.4, 0, 7); c.fill(); c.fillRect(13, -70, 6, 70); c.beginPath(); c.moveTo(19, -70); c.quadraticCurveTo(44, -50, 36, -24); c.quadraticCurveTo(34, -44, 19, -50); c.fill(); c.restore(); }
function fence(x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.fillStyle = '#8a5a30'; for (let i = 0; i < 5; i++) { rr(-200 + i * 100, -110, 22, 130, 4); c.fill(); } rr(-210, -90, 420, 18, 6); c.fill(); rr(-210, -40, 420, 18, 6); c.fill(); c.restore(); }
function puzzle(x, y, w, h, k, ks) {   // the appellation as one rounded block; then split into eleven pieces (schematic, not the real districts)
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.fillStyle = '#e0c690'; rr(x - w / 2, y - h / 2, w, h, 40); c.fill(); c.shadowColor = 'transparent';
  if (ks > 0) { const rows = [4, 4, 3], rh = h / 3; let n = 0; rows.forEach((m, r) => { const cw = w / m; for (let i = 0; i < m; i++, n++) { const g = 10 * ks; c.fillStyle = ['#c8963a', '#a8603a', '#8a9a5a', '#b07a8a', '#d8b060', '#9a6a4a'][n % 6]; c.globalAlpha = Math.min(1, k) * Math.min(1, ks * 1.5);
      rr(x - w / 2 + i * cw + g, y - h / 2 + r * rh + g, cw - 2 * g, rh - 2 * g, 18); c.fill(); fitTxt(String(n + 1), x - w / 2 + i * cw + cw / 2, y - h / 2 + r * rh + rh / 2, 44, cw - 30, { w: 800, col: K.foam }); } }); }
  c.restore(); }
function shell(x, y, r, rot, kind) { c.save(); c.translate(x, y); c.rotate(rot); c.strokeStyle = 'rgba(120,100,70,.8)'; c.lineWidth = 4; c.fillStyle = 'rgba(250,244,228,.9)';
  if (kind) { c.beginPath(); for (let i = 0; i <= 60; i++) { const a = i * .32, rr2 = r * (.08 + i / 60 * .92); i ? c.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2) : c.moveTo(0, 0); } c.stroke(); }
  else { c.beginPath(); c.moveTo(0, r * .6); c.quadraticCurveTo(-r, r * .2, -r * .8, -r * .4); c.quadraticCurveTo(0, -r * 1.1, r * .8, -r * .4); c.quadraticCurveTo(r, r * .2, 0, r * .6); c.fill(); c.stroke(); for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(0, r * .55); c.lineTo(i * r * .32, -r * .7); c.stroke(); } } c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!PZ) return; const M = PZ.us, [ax, ay] = M.pt.cac, s = 1.8, cx = ax + 6.25, cy = ay + 3.1; drawMap(M, s, cx, cy, [['land', K.land2, '#8a6a3a', 2], ['USA', '#ecd6a4', '#6a4518', 3], ['USA/California', 'rgba(140,42,79,.3)', 'rgba(94,18,48,.9)', 3]]);
  let [x, y] = mapAt(M, 'paso', s, cx, cy); pin(x, y, pop(t, T.pas - .2, .45)); tag('Paso Robles', x - 190, y + 40, pop(t, T.pas, .45), true, 38); [x, y] = mapAt(M, 'cac', s, cx, cy); tag('California', x + 60, y - 80, pop(t, T.cal - .2, .45), false, 32);
  hBar(1290, '1990', 60, pop(t, T.y90 - .3, .45), io(seg(t, T.m20 - .4, T.m20 + .2)), '< 20 cantine', '#a8603a'); hBar(1420, 'oggi', 560, pop(t, T.ogg - .3, .45), io(seg(t, T.ogg, T.p200 + .2)), '> 200', K.wine);
  vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 92); }
function shMission(t) { sea(false); if (!PZ) return; const M = PZ.pz, s = 1.6, cx = 520, cy = 300; drawMap(M, s, cx, cy, [['land', '#ecd6a4', '#6a4518', 3]]);
  let [x, y] = mapAt(M, 'paso', s, cx, cy); pin(x, y, pop(t, S.mission - .05, .4)); tag('Paso Robles', x + 210, y + 10, pop(t, S.mission, .4), false, 30);
  [x, y] = mapAt(M, 'sanmiguel', s, cx, cy); pin(x, y, pop(t, T.smg - .4, .45), K.gold); tag('San Miguel', x + 200, y - 20, pop(t, T.smg - .25, .45), true, 36);
  for (let i = 0; i < 9; i++) { const k = pop(t, T.vit - .2 + i * .08, .4); if (k <= 0) continue; const vx = x - 160 + (i % 3) * 60 + (Math.floor(i / 3) % 2) * 30, vy = y - 150 + Math.floor(i / 3) * 50; c.save(); c.translate(vx, vy); c.scale(Math.min(1.05, k), Math.min(1.05, k)); vineLeaf(0, 0, .3, 0, 0); c.restore(); }
  tag('le prime viti', 300, 1350, pop(t, Math.min(T.vit - .1, S.mission - .05), .4), true, 32); tag('missionari spagnoli', 540, 420, pop(t, T.mis - .3, .45), false, 34); vignette(); }
function shPiano(t) { bgPaper(t, .12); pianoKeys(540, 600, 760, pop(t, S.piano + .02, .45), t); for (let i = 0; i < 5; i++) { const ph = ((t * .5 + i * .2) % 1); note(260 + i * 140, 420 - ph * 120, .8, Math.sin(ph * Math.PI) * Math.min(1, pop(t, T.pia - .2, .45))); }
  calendarPage(870, 980, .36, pop(t, T.nov - .35, .45), 'Novecento', 'inizio del'); tag('pianista polacco', 540, 830, pop(t, T.pia - .2, .45), true, 34); tag('primo ministro', 540, 920, pop(t, T.min - .3, .45), false, 30);
  const kz = pop(t, T.zin - .45, .45); if (kz > 0) disc(300, 1150, 170 * Math.min(1.05, kz), { bg: '#ecd3dc', ring: '#5a1838' }); grapes(300, 1150, .66 * Math.min(1.05, kz), ZIN, -.04, 3); tag('Zinfandel', 300, 1350, pop(t, T.zin - .25, .45), true, 38);
  fence(780, 1250, 1, pop(t, T.ran - .4, .45)); tag('nel suo ranch', 780, 1350, pop(t, T.ran - .25, .45), false, 30); }
function shAva(t) { bgPaper(t, .12); calendarPage(250, 520, .4, pop(t, T.y83 - .35, .45), '1983', ''); calendarPage(830, 520, .4, pop(t, T.y14 - .35, .45), '2014', '');
  puzzle(540, 1010, 760, 480, pop(t, S.ava + .02, .45), io(seg(t, T.y14 - .1, T.und + .2))); tag('la denominazione', 540, 720, pop(t, S.ava + .15, .45), false, 32); tag('11 distretti', 540, 1320, pop(t, T.und - .3, .45), true, 40); }
function shSwing(t) { const kn = io(seg(t, T.not - .4, T.sce + .4)), g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, `rgb(${Math.round(lerp(150, 14, kn))},${Math.round(lerp(200, 20, kn))},${Math.round(lerp(236, 44, kn))})`); g.addColorStop(.7, `rgb(${Math.round(lerp(246, 40, kn))},${Math.round(lerp(232, 46, kn))},${Math.round(lerp(200, 80, kn))})`); c.fillStyle = g; c.fillRect(0, 0, W, H);
  if (kn < 1) { c.save(); c.globalAlpha = 1 - kn; sun(260, lerp(560, 900, kn), 90, t); c.restore(); } if (kn > 0) { c.save(); c.globalAlpha = kn; moon(260, lerp(900, 560, kn), 70); for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,248,220,${(.3 + .3 * Math.sin(t * 2 + i)) * kn})`; c.beginPath(); c.arc(rnd(i + 70) * W, 80 + rnd(i + 90) * 600, 2.5, 0, 7); c.fill(); } c.restore(); }
  c.fillStyle = `rgb(${Math.round(lerp(150, 20, kn))},${Math.round(lerp(150, 28, kn))},${Math.round(lerp(90, 20, kn))})`; c.beginPath(); c.moveTo(-20, H); for (let x = -20; x <= W + 20; x += 20) c.lineTo(x, 1150 - 80 * (.5 + .5 * Math.sin(x / 220))); c.lineTo(W + 20, H); c.closePath(); c.fill();
  thermoM(800, 800, 1.25, pop(t, S.swing + .02, .45), lerp(.92, .3, io(seg(t, T.sce - .3, T.g30 + .5))), kn > .5 ? '#3a7ab0' : '#d0302a'); tag('giorno', 260, 760, pop(t, T.gio - .2, .45) * (1 - kn), false, 32); tag('notte', 260, 760, kn > .5 ? 1 : 0, true, 32);
  bigCard(540, 1330, 700, 140, pop(t, T.g30 - .4, .45), K.wine); bigNum('quasi 30 gradi in meno', 540, 1330, 54, pop(t, T.g30 - .35, .45), K.foam); }
function shGap(t) { sea(false); if (!PZ) return; const M = PZ.pz, s = 1.25, cx = 470, cy = 380; drawMap(M, s, cx, cy, [['land', '#ecd6a4', '#6a4518', 3]]);
  RANGE.forEach(([mx, my], i) => { const [x, y] = atMap(mx, my, s, cx, cy); const k = pop(t, S.gap - .05 + i * .05, .35); if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); mountains(x - 40, y + 30, .75, false); c.restore(); } });
  const kf = io(seg(t, T.neb - .3, T.neb + .6)); fogBands(t, 900, 1300, kf * .9); let [x, y] = mapAt(M, 'pacific', s, cx, cy); tag('Pacifico', x + 40, y + 120, pop(t, T.pac - .3, .45), true, 34);
  const [gx, gy] = mapAt(M, 'gap', s, cx, cy), [px, py] = mapAt(M, 'paso', s, cx, cy); arrowLine(gx - 260, gy + 200, gx - 20, gy + 10, io(seg(t, T.var - .4, T.var + .3)), '#5f8fb0', 12); arrowLine(gx + 20, gy - 10, px - 40, py + 20, io(seg(t, T.var, T.mon + .3)), '#5f8fb0', 12);
  pin(px, py, pop(t, S.gap - .05, .4)); tag('Paso Robles', px + 190, py - 20, pop(t, S.gap, .4), false, 30); tag('Templeton Gap', gx + 60, gy + 130, pop(t, T.tgap - .35, .45), true, 36); tag('aria fresca e nebbia', 540, 420, pop(t, T.fre - .2, .45), false, 32); vignette(); }
function shSoils(t) { bgPaper(t, .12); const k = pop(t, S.soils + .02, .45); if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; const g = c.createLinearGradient(0, 640, 0, 1300); g.addColorStop(0, '#efe6d0'); g.addColorStop(1, '#cfc2a2'); c.fillStyle = g; rr(130, 640, 820, 640, 30); c.fill(); c.shadowColor = 'transparent';
    c.strokeStyle = 'rgba(160,140,100,.35)'; c.lineWidth = 5; for (let i = 1; i < 7; i++) { c.beginPath(); c.moveTo(130, 640 + i * 90); for (let x = 130; x <= 950; x += 40) c.lineTo(x, 640 + i * 90 + Math.sin(x * .02 + i) * 8); c.stroke(); }
    c.fillStyle = '#6a8a3a'; c.fillRect(130, 622, 820, 22); for (let i = 0; i < 5; i++) { const vx = 210 + i * 165; c.strokeStyle = '#6a4a2a'; c.lineWidth = 7; c.beginPath(); c.moveTo(vx, 630); c.lineTo(vx, 560); c.stroke(); vineLeaf(vx, 540, .45, 0, Math.sin(t + i) * .1); } c.restore(); }
  const kf = io(seg(t, T.fon - .5, T.fos + .2)); for (let i = 0; i < 9; i++) { if (kf * 9 < i) continue; shell(200 + rnd(i * 3) * 680, 720 + rnd(i * 3 + 1) * 500, 26 + rnd(i) * 22, rnd(i + 5) * 6, i % 2); }
  magnifier(700, 1000, 120, pop(t, T.fos - .45, .45)); tag('calcarei', 540, 420, pop(t, T.calc - .3, .45), true, 40); tag('antichi fondali marini', 540, 1420, pop(t, T.fon - .3, .45), false, 32); tag('fossili', 760, 1180, pop(t, T.fos - .25, .45), true, 34); }
function shGrapes(t) { bgPaper(t, .12); for (let i = 0; i < 64; i++) { const k = pop(t, S.grapes - .05 + i * .006, .25); if (k <= 0) continue; const x = 150 + (i % 8) * 111, y = 560 + Math.floor(i / 8) * 104, hi = (i === 19 && t > T.cab - .4) || (i === 44 && t > T.syr - .4);
    grapes(x, y, (hi ? .36 : .24) * Math.min(1.05, k), i === 19 ? CAB : (i === 44 ? SYR : VAR[(i * 5) % VAR.length]), 0, i); }
  tag('Cabernet Sauvignon', 150 + 3 * 111, 560 + 2 * 104 - 80, pop(t, T.cab - .3, .45), true, 30); tag('Syrah', 150 + 4 * 111, 560 + 5 * 104 - 80, pop(t, T.syr - .3, .45), true, 32);
  bigCard(540, 420, 560, 130, pop(t, T.ses - .35, .45), K.wine); bigNum('> 60 varietà', 540, 420, 62, pop(t, T.ses - .3, .45), K.foam); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, 1100); g.addColorStop(0, '#26183a'); g.addColorStop(.6, '#b0603c'); g.addColorStop(1, '#f2c070'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.save(); c.fillStyle = '#ffe090'; c.beginPath(); c.arc(760, 1000, 100, 0, 7); c.fill(); c.restore();
  [[980, 100, '#3a2030', 0], [1080, 120, '#24141e', 2], [1190, 140, '#140a10', 4]].forEach(([y, a, col, ph]) => { c.fillStyle = col; c.beginPath(); c.moveTo(-20, H); for (let x = -20; x <= W + 20; x += 20) c.lineTo(x, y - a * (.5 + .5 * Math.sin(x / 250 + ph))); c.lineTo(W + 20, H); c.closePath(); c.fill(); });
  c.save(); c.strokeStyle = '#0a0608'; c.lineCap = 'round'; for (let i = 0; i < 7; i++) { const y = 1260 + i * 56, w = 8 + i; c.lineWidth = w; c.setLineDash([w * .7, w * 1.6]); c.beginPath(); c.moveTo(-20, y); c.lineTo(W + 20, y); c.stroke(); } c.setLineDash([]); c.restore();
  for (let i = 0; i < 18; i++) sparkle(80 + rnd(i) * 920, 760 + rnd(i + 3) * 640, .4 + .4 * Math.sin(t * 2 + i), 6, 16); glass(300, 1290, .85, RED[0], RED[1], .55, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.mission - .05, shMission, 0, 0], [S.piano - .05, shPiano, 0, 1], [S.ava - .05, shAva, 0, 1], [S.swing - .05, shSwing, 1, 0], [S.gap - .05, shGap, 0, 0],
  [S.soils - .05, shSoils, 0, 1], [S.grapes - .05, shGrapes, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
