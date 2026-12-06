/* Reel "Vale dos Vinhedos: the wine of Brazil" (Dec 2026) — uses kit.js, uses art.js. Vale dos Vinhedos, in the Serra Gaúcha hills of southern
   Brazil: from 1875 Italian immigrants from Veneto and Trentino settled here and began to make wine; in 2002 it became Brazil's first geographical
   indication (Indicação de Procedência), and in 2012 the country's first denomination of origin; Merlot is the identity grape for reds,
   Chardonnay for whites; traditional-method sparkling wines are made here too (Embrapa, Wine with Seth, Dec 2026). Map from Natural Earth
   (public domain); everything else is drawn (no emblems, no flags, no producer names). */
'use strict';
kitScenes(['hook', 'italians', 'ip', 'do', 'grapes', 'bubbles', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-traveller-with-wine-map-and-suitcase.webp'], ['map', 'tools/social/pilot/vinhedosmap.js']]);
let VM = null; KIT.after = () => { VM = mapP(window.VINHEDOSMAP); };
const T = {
  bra: wordT(LI('hook'), 'brasile', .1), ser: wordT(LI('hook'), 'serra', .3), sto: wordT(LI('hook'), 'storia', .6), vin: wordT(LI('hook'), 'vinhedos', .97),
  y75: wordT(LI('italians'), '1875', .08), ita: wordT(LI('italians'), 'italiani', .35), ven: wordT(LI('italians'), 'veneto', .5), tre: wordT(LI('italians'), 'trentino', .65), vin2: wordT(LI('italians'), 'vino', .97),
  y02: wordT(LI('ip'), '2002', .1), pri: wordT(LI('ip'), 'prima', .4), ind: wordT(LI('ip'), 'indicazione', .6),
  y12: wordT(LI('do'), '2012', .15), den: wordT(LI('do'), 'denominazione', .6),
  ros: wordT(LI('grapes'), 'rossi', .15), mer: wordT(LI('grapes'), 'merlot', .5), bia: wordT(LI('grapes'), 'bianchi', .7), cha: wordT(LI('grapes'), 'chardonnay', .95),
  spu: wordT(LI('bubbles'), 'spumanti', .45), met: wordT(LI('bubbles'), 'metodo', .8),
  p2: wordT(LI('pay'), 'italiane', .85),
};
const MER = ['#3a2a5a', '#120820'], CH = ['#eef0b0', '#b8b050'], RED = ['#8e1c34', '#3c0616'];
/* ---------- drawings ---------- */
function fadeT(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.paper); g.addColorStop(1, 'rgba(246,236,212,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y1); }
function steamer(x, y, s, t) {   // a small 19th-century steamship with a funnel and two masts
  c.save(); c.translate(x, y); c.scale(s, s); c.rotate(Math.sin(t * 1.4) * .02); c.fillStyle = 'rgba(20,30,40,.25)'; c.beginPath(); c.ellipse(0, 26, 130, 12, 0, 0, 7); c.fill();
  c.fillStyle = '#3a3a44'; c.beginPath(); c.moveTo(-130, -10); c.lineTo(130, -10); c.lineTo(108, 22); c.lineTo(-112, 22); c.closePath(); c.fill(); c.fillStyle = '#f2ead6'; c.fillRect(-70, -40, 120, 30);
  c.fillStyle = '#b3262e'; c.fillRect(-10, -86, 26, 46); c.fillStyle = '#2a2a30'; c.fillRect(-10, -92, 26, 8); c.strokeStyle = '#4a2a10'; c.lineWidth = 4; c.beginPath(); c.moveTo(-90, -10); c.lineTo(-90, -100); c.moveTo(80, -10); c.lineTo(80, -90); c.stroke();
  c.fillStyle = 'rgba(200,200,210,.6)'; for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(3 - i * 22 - (t * 20 % 22), -100 - i * 14, 10 + i * 4, 0, 7); c.fill(); } c.restore(); }
function oceanCrossing(t, k) {   // two coasts, Italy far up right and Brazil down left, a dotted route between them
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#cfe0e6'); g.addColorStop(1, '#9cc3d6'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.globalAlpha = .25; c.strokeStyle = '#ffffff'; c.lineWidth = 3; for (let i = 0; i < 18; i++) { const y = 120 + i * 100; c.beginPath(); for (let x = -20; x <= W + 20; x += 30) { const yy = y + Math.sin(x * .02 + t + i) * 6; x < 0 ? c.moveTo(x, yy) : c.lineTo(x, yy); } c.stroke(); } c.restore();
  c.fillStyle = K.land; c.beginPath(); c.moveTo(760, 300); c.bezierCurveTo(860, 330, 900, 420, 980, 520); c.lineTo(1100, 560); c.lineTo(1100, 260); c.closePath(); c.fill(); c.strokeStyle = '#8a6a3a'; c.lineWidth = 3; c.stroke();
  c.beginPath(); c.moveTo(-20, 1150); c.bezierCurveTo(120, 1180, 260, 1300, 300, 1460); c.lineTo(-20, 1500); c.closePath(); c.fill(); c.stroke();
  const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40; pts.push([(1 - u) * (1 - u) * 880 + 2 * u * (1 - u) * 700 + u * u * 200, (1 - u) * (1 - u) * 470 + 2 * u * (1 - u) * 1000 + u * u * 1250]); }
  c.save(); c.strokeStyle = K.wine; c.lineWidth = 7; c.setLineDash([16, 14]); c.lineCap = 'round'; c.beginPath(); pts.slice(0, Math.max(2, Math.round(40 * k) + 1)).forEach(([a, b], i) => i ? c.lineTo(a, b) : c.moveTo(a, b)); c.stroke(); c.restore();
  const p = pts[Math.min(40, Math.round(40 * k))]; steamer(p[0], p[1] - 10, .8, t); }
function hillsNight(t) { const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, '#0d1322'); g.addColorStop(1, '#2a2a40'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,248,220,${.3 + .3 * Math.sin(t * 2 + i)})`; c.beginPath(); c.arc(rnd(i + 70) * W, 100 + rnd(i + 90) * 420, 2.5, 0, 7); c.fill(); }
  c.fillStyle = '#1a1c2c'; c.beginPath(); c.moveTo(-20, 1050); c.bezierCurveTo(240, 860, 460, 880, 640, 940); c.bezierCurveTo(820, 980, 960, 880, 1100, 860); c.lineTo(1100, H); c.lineTo(-20, H); c.closePath(); c.fill();
  c.fillStyle = '#121a14'; c.beginPath(); c.moveTo(-20, H); c.lineTo(-20, 1220); c.bezierCurveTo(300, 1120, 780, 1110, 1100, 1220); c.lineTo(1100, H); c.closePath(); c.fill();
  c.save(); c.clip(); c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = 8; c.lineCap = 'round'; c.setLineDash([3, 15]); for (let i = -12; i <= 12; i++) { c.beginPath(); c.moveTo(540 + i * 24, 1140); c.lineTo(540 + i * 120, H + 40); c.stroke(); } c.setLineDash([]); c.restore(); }
/* ---------- shots ---------- */
function shHook(t) { sea(false); if (!VM) return; const M = VM.br, v = M.pt.vale, [cx, cy, s] = camEase([[0, 540, 640, .9], [T.ser - .6, v[0], v[1] - 30, 4.0]], t), kr = io(seg(t, T.ser - .4, T.ser + .3));
  const L = ['ARG', 'URY', 'PRY', 'BOL', 'PER', 'COL', 'VEN', 'GUY', 'SUR', 'CHL', 'ECU', 'PAN', 'CRI', 'NIC'].map((k) => [k, K.land2, '#8a6a3a', 2]); L.push(['BRA', K.land, '#8a6a3a', 2.5], ['BRA/Rio Grande do Sul', `rgba(140,42,79,${.08 + .3 * kr})`, `rgba(122,83,32,${.3 + .5 * kr})`, 2]); drawMap(M, s, cx, cy, L);
  let [x, y] = mapAt(M, 'brc', s, cx, cy); tag('Brasile', x, y, pop(t, T.bra - .2, .45) * (1 - io(seg(t, T.ser - .6, T.ser - .2))), true, 42);
  [x, y] = mapAt(M, 'vale', s, cx, cy); tag('Serra Gaúcha', x - 40, y + 150, pop(t, T.ser - .1, .45), false, 34); pin(x, y, pop(t, T.vin - .7, .45)); tag('Vale dos Vinhedos', x, y - 100, pop(t, T.vin - .6, .45), true, 40);
  vignette(); fadeT(0, 560); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 104); }
function shItalians(t) { oceanCrossing(t, io(seg(t, S.italians + .1, T.vin2 - .3))); calendarPage(220, 420, .45, pop(t, S.italians + .05, .45), '1875', '');
  tag('immigrati italiani', 760, 640, pop(t, T.ita - .2, .45), true, 34); tag('Veneto', 900, 220, pop(t, T.ven - .2, .45), false, 30); tag('Trentino', 900, 330, pop(t, T.tre - .2, .45), false, 30);
  tag('Italia', 960, 470, pop(t, S.italians + .15, .45), false, 30); tag('Brasile', 120, 1450, pop(t, S.italians + .25, .45), false, 30);
  grapes(430, 1300, .6 * Math.min(1.05, pop(t, T.vin2 - .4, .45)), RED, .05, 2); tag('vino', 430, 1430, pop(t, T.vin2 - .25, .45), true, 34); }
function shIp(t) { sea(false); if (!VM) return; const M = VM.rs, cx = 480, cy = 430, s = 1.5; drawMap(M, s, cx, cy, [['BRA', K.land, '#8a6a3a', 2.5], ['BRA/Rio Grande do Sul', 'rgba(140,42,79,.08)', 'rgba(122,83,32,.6)', 2]]);
  const [x, y] = mapAt(M, 'vale', s, cx, cy); const kv = io(seg(t, T.ind - .4, T.ind + .3)); if (kv > 0) { c.save(); c.globalAlpha = .6 * kv; c.fillStyle = '#9cb06a'; c.beginPath(); c.ellipse(x, y, 90, 60, -.3, 0, 7); c.fill(); c.restore(); }
  pin(x, y, 1); tag('Vale dos Vinhedos', x, y - 100, 1, true, 36); vignette(); calendarPage(540, 430, .5, pop(t, S.ip + .05, .45), '2002', ''); tag('la prima indicazione geografica del Brasile', 540, 1460, pop(t, T.pri, .45), true, 28); }
function shDo(t) { bgPaper(t, .12); calendarPage(540, 450, .55, pop(t, S.do + .05, .45), '2012', ''); stamp('DO', 540, 830, pop(t, T.den - .3, .4), -.08); medal(780, 860, .6, pop(t, T.den, .45), '1');
  tag('la prima denominazione d’origine del Brasile', 540, 1080, pop(t, T.den + .1, .45), true, 28); }
function shGrapes(t) { bgPaper(t, .12); grapes(320, 760, 1.15 * Math.min(1.05, pop(t, S.grapes + .1, .45)), MER, -.03, 3); tag('rossi: Merlot', 320, 1030, pop(t, T.mer - .2, .45), true, 36);
  grapes(780, 760, 1.15 * Math.min(1.05, pop(t, T.bia - .3, .45)), CH, .03, 4); tag('bianchi: Chardonnay', 780, 1030, pop(t, T.cha - .3, .45), true, 34); }
function shBubbles(t) { bgPaper(t, .12); flute(380, 860, 1.25, pop(t, S.bubbles + .05, .45), t); bottleB(760, 860, 1.25, pop(t, S.bubbles + .15, .45), { glass: '#2f3a24', capsule: '#c9a43c', label: '#f6ecd4', band: '#b8862b' });
  tag('spumanti', 380, 1180, pop(t, T.spu - .2, .45), true, 40); tag('metodo classico', 760, 1180, pop(t, T.met - .2, .45), false, 34); }
function shPay(t) { hillsNight(t); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16); flute(860, 1230, .7, 1, t); glass(700, 1250, .7, RED[0], RED[1], .5, t);
  payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 0], [S.italians - .05, shItalians, 0, 0], [S.ip - .05, shIp, 0, 0], [S.do - .05, shDo, 0, 1], [S.grapes - .05, shGrapes, 0, 1], [S.bubbles - .05, shBubbles, 0, 1],
  [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
