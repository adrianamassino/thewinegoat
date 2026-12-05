/* Reel "Erbaluce di Caluso: light in the name" (Dec 2026) — uses kit.js, uses art.js. A white from near Turin; a local legend links it to
   Albaluce, a mythical figure; DOC 1967, DOCG 2010; 33 communes in the province of Turin around Caluso; vines on a moraine amphitheatre
   left by glaciers; 100% Erbaluce; high acidity is its defining trait; dry, metodo classico spumante (at least 15 months on the lees) and
   passito (winewithseth.com, "Erbaluce di Caluso DOCG"). Map from Natural Earth (public domain); everything else is drawn (no people). */
'use strict';
kitScenes(['hook', 'legend', 'doc', 'zone', 'moraine', 'grape', 'acid', 'styles', 'spum', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-in-flower-crown-carrying-grape-basket.webp'], ['map', 'tools/social/pilot/erbalucemap.js']]);
let EM = null; KIT.after = () => { EM = mapP(window.ERBALUCEMAP); };
const T = {
  tor: wordT(LI('hook'), 'torino', .15), luc: wordT(LI('hook'), 'luce', .55), erb: wordT(LI('hook'), 'lerbaluce', .8),
  leg: wordT(LI('legend'), 'leggenda', .15), alb: wordT(LI('legend'), 'albaluce', .6),
  y67: wordT(LI('doc'), '1967', .35), dcg: wordT(LI('doc'), 'docg', .6), y10: wordT(LI('doc'), '2010', .95),
  tre: wordT(LI('zone'), 'trentatré', .25), to2: wordT(LI('zone'), 'torino', .65), cal: wordT(LI('zone'), 'caluso', .97),
  anf: wordT(LI('moraine'), 'anfiteatro', .45), ghi: wordT(LI('moraine'), 'ghiacciai', .95),
  sol: wordT(LI('grape'), 'solo', .4),
  aci: wordT(LI('acid'), 'unacidità', .75), alt: wordT(LI('acid'), 'alta', .97),
  sec: wordT(LI('styles'), 'secco', .3), spu: wordT(LI('styles'), 'spumante', .5), pas: wordT(LI('styles'), 'passito', .95),
  qui: wordT(LI('spum'), 'quindici', .6), lie: wordT(LI('spum'), 'lieviti', .95),
  p2: wordT(LI('pay'), 'luce', .7),
};
const GOLD = ['#efe39a', '#c8b24a'], ERB = ['#e8cc70', '#a8862a'], SWEET = ['#e0a040', '#8a5010'];
/* ---------- drawings ---------- */
function ebunch(x, y, s, k, t, n = 3) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); grapes(0, 0, 1, ERB, Math.sin(t * .8 + x) * .03, n); c.restore(); }
function rays(x, y, r, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); c.globalAlpha = Math.min(1, k) * .9; for (let i = 0; i < 18; i++) { const an = i / 18 * Math.PI * 2 + t * .15; c.fillStyle = i % 2 ? 'rgba(255,220,120,.5)' : 'rgba(255,236,170,.35)';
  c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(an - .09) * r, Math.sin(an - .09) * r); c.lineTo(Math.cos(an + .09) * r, Math.sin(an + .09) * r); c.closePath(); c.fill(); } const g = c.createRadialGradient(0, 0, 10, 0, 0, r * .45); g.addColorStop(0, 'rgba(255,240,190,.95)'); g.addColorStop(1, 'rgba(255,240,190,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, r * .45, 0, 7); c.fill(); c.restore(); }
function sunrise(t, k) {   // dawn over the hills: a half sun on the horizon, pink sky
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#f6d8c0'); g.addColorStop(.55, '#f8e8c8'); g.addColorStop(1, '#e8d8a8'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.globalAlpha = Math.min(1, k); rays(540, 1060, 760, 1, t); c.fillStyle = '#f2b24a'; c.beginPath(); c.arc(540, 1060, 150, Math.PI, 0); c.fill(); c.restore();
  c.fillStyle = '#9aa870'; c.beginPath(); c.moveTo(0, 1060); c.quadraticCurveTo(300, 980, 560, 1060); c.quadraticCurveTo(800, 1120, 1080, 1030); c.lineTo(1080, H); c.lineTo(0, H); c.fill();
  c.fillStyle = '#86965e'; c.beginPath(); c.moveTo(0, 1200); c.quadraticCurveTo(400, 1110, 1080, 1220); c.lineTo(1080, H); c.lineTo(0, H); c.fill(); }
function glacierArc(t, k, u) {   // a glacier tongue that pushes stones into a curved ridge (the moraine), then melts away; vines on the ridge
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const ice = 1 - seg(u, .55, 1); if (ice > 0) { c.globalAlpha = Math.min(1, k) * ice; const g = c.createLinearGradient(0, 520, 0, 1100); g.addColorStop(0, '#f2f8fc'); g.addColorStop(1, '#c8dce8'); c.fillStyle = g;
    c.beginPath(); c.moveTo(380, 480); c.lineTo(700, 480); c.quadraticCurveTo(720, 1000 - 200 * (1 - u), 540, 1060 - 200 * (1 - u)); c.quadraticCurveTo(360, 1000 - 200 * (1 - u), 380, 480); c.fill(); } c.globalAlpha = Math.min(1, k);
  const r = seg(u, .1, .7); c.fillStyle = '#a89a80'; c.beginPath(); c.moveTo(140, 1060); c.quadraticCurveTo(540, 1500, 940, 1060); c.quadraticCurveTo(540, 1500 - 120 * r, 140, 1060); c.fill();
  for (let i = 0; i < 40; i++) { const a = i / 40, px = lerp(160, 920, a), py = 1060 + Math.sin(a * Math.PI) * 330 - 30 * r; c.fillStyle = i % 2 ? '#8a7e6a' : '#c8bca0'; c.beginPath(); c.arc(px, py + (rnd(i) - .5) * 26, 8 + rnd(i + 2) * 8, 0, 7); c.fill(); }
  const kv = seg(u, .75, 1); if (kv > 0) for (let i = 0; i < 9; i++) { const a = .1 + i * .1, px = lerp(160, 920, a), py = 1060 + Math.sin(a * Math.PI) * 330 - 50; c.fillStyle = '#6a8a3a'; c.beginPath(); c.arc(px, py - 20, 18 * kv, 0, 7); c.fill(); } c.restore(); }
function ring(x, y, r, w, u, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.lineCap = 'round'; c.lineWidth = w; c.strokeStyle = 'rgba(122,83,32,.16)'; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke();
  if (u > 0) { c.strokeStyle = K.gold; c.beginPath(); c.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + u * Math.PI * 2); c.stroke(); } c.restore(); }
function gauge(x, y, r, u) { c.save(); c.translate(x, y + r * .25); c.lineCap = 'round'; c.lineWidth = r * .2; c.strokeStyle = 'rgba(122,83,32,.2)'; c.beginPath(); c.arc(0, 0, r * .72, Math.PI, 0); c.stroke();
  const g = c.createLinearGradient(-r, 0, r, 0); g.addColorStop(0, '#c8d86a'); g.addColorStop(1, '#5aa040'); c.strokeStyle = g; c.beginPath(); c.arc(0, 0, r * .72, Math.PI, Math.PI + Math.max(.01, u) * Math.PI); c.stroke();
  const an = Math.PI + u * Math.PI; c.strokeStyle = K.ink; c.lineWidth = r * .07; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(an) * r * .6, Math.sin(an) * r * .6); c.stroke(); c.fillStyle = K.ink; c.beginPath(); c.arc(0, 0, r * .1, 0, 7); c.fill(); c.restore(); }
function dessertGlass(x, y, s, k, t, cols) { if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.save(); c.beginPath(); c.moveTo(-70, -150); c.bezierCurveTo(-80, -40, -50, 20, 0, 26); c.bezierCurveTo(50, 20, 80, -40, 70, -150); c.closePath(); c.clip();
  const g = c.createLinearGradient(0, -90, 0, 26); g.addColorStop(0, cols[0]); g.addColorStop(1, cols[1]); c.fillStyle = g; c.fillRect(-90, -80 + Math.sin(t * 2) * 2, 180, 120); c.restore(); c.strokeStyle = 'rgba(120,110,90,.6)'; c.lineWidth = 4;
  c.beginPath(); c.moveTo(-70, -150); c.bezierCurveTo(-80, -40, -50, 20, 0, 26); c.bezierCurveTo(50, 20, 80, -40, 70, -150); c.stroke(); c.fillStyle = 'rgba(230,225,210,.9)'; rr(-5, 24, 10, 100, 4); c.fill(); c.beginPath(); c.ellipse(0, 128, 56, 12, 0, 0, 7); c.fill(); c.restore(); }
function bottleSide(x, y, s, k, lees) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(Math.PI / 2); bottleB(0, 0, s, k, { glass: '#2c3a1c', label: '#f2e6c8', band: K.gold, capsule: '#c9a24a' }); c.restore();
  if (lees > 0) { const z = s * Math.min(k, 1.05); c.save(); c.globalAlpha = lees; c.fillStyle = '#efe2b8'; c.beginPath(); c.ellipse(x - 60 * z, y + 56 * z, 100 * z, 9 * z, 0, 0, 7); c.fill(); c.restore(); } }
/* ---------- shots ---------- */
function shHook(t) { bgPaper(t, .12); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); glass(290, 1240, .95 * Math.min(1.05, pop(t, .35, .5)), GOLD[0], GOLD[1], .5, t);
  rays(770, 1050, 380, seg(t, T.luc - .4, T.luc + .3), t); ebunch(770, 1050, .7, pop(t, .5, .5), t, 4); }
function shLegend(t) { sunrise(t, seg(t, S.legend, T.alb)); tag(TX.legend, 540, 470, pop(t, T.alb - .35, .45), true, 40); for (let i = 0; i < 10; i++) sparkle(200 + rnd(i) * 680, 600 + rnd(i + 4) * 300, (t * .5 + i / 10) % 1, 7, 18, '#fff2c0'); }
function shDoc(t) { bgPaper(t, .12); bottleB(540, 1240, .95, pop(t, S.doc + .05, .45), { glass: '#c9d2a0', label: '#f2e6c8', band: K.gold, capsule: '#c9a24a' }); stamp(TX.doc, 290, 760, pop(t, T.y67 - .35, .4), -.1);
  const ka = seg(t, T.dcg - .6, T.dcg - .1); if (ka > 0) arrowLine(440, 760, 440 + 170 * ka, 760, 1, K.gold, 10); stamp(TX.docg, 790, 760, pop(t, T.dcg - .3, .4), .08, K.wine); }
function shZone(t) { sea(false); if (!EM) return; const M = EM.cv, s = 1.12, cx = 470, cy = 1150, kt = seg(t, T.to2 - .4, T.to2);
  drawMap(M, s, cx, cy, [['CHE', K.land2, '#b49a6c', 1.5], ['ITA', K.land2, '#8a6a3a', 2], ['ITA:Piemonte', K.land, '#8a6a3a', 2], ...['Biella', 'Vercelli', 'Novara', 'Asti'].map((p) => ['ITA/' + p, null, 'rgba(138,106,58,.45)', 1.5]), ['ITA/Torino', `rgba(140,42,79,${.06 + .3 * kt})`, K.wine, 2]]);
  [['torino', 'Torino', 46], ['ivrea', 'Ivrea', -46]].forEach(([p, n, dy]) => { const [x, y] = mapAt(M, p, s, cx, cy); disc(x, y, 10); tag(n, x, y + dy, 1, false, 30); });
  const [x, y] = mapAt(M, 'caluso', s, cx, cy), k = pop(t, S.zone + .1, .45); if (k > 0) { pin(x, y, k); tag('Caluso', x + 40, y - 92, k, true, 36); }
  const kb = pop(t, T.tre - .3, .45); if (kb > 0) { c.save(); c.translate(900, 470); c.scale(Math.min(kb, 1.05), Math.min(kb, 1.05)); disc(0, 0, 70, { bg: K.wine }); txt('33', 0, 22, 66, { serif: true, w: 800, col: K.foam }); c.restore(); }
  tag(TX.zone, 540, 1470, pop(t, T.tre - .2, .45), true, 38); vignette(); }
function shMoraine(t) { bgPaper(t, .08); glacierArc(t, pop(t, S.moraine + .05, .45), io(seg(t, S.moraine + .1, T.ghi + .6))); tag(TX.moraine, 540, 470, pop(t, T.anf - .3, .45), true, 40); }
function shGrape(t) { bgPaper(t, .1); ring(540, 900, 260, 32, io(seg(t, S.grape + .1, T.sol + .6)), pop(t, S.grape + .05, .45)); ebunch(540, 890, .9, pop(t, S.grape + .1, .45), t, 4); tag(TX.grape, 540, 1300, pop(t, T.sol - .3, .45), true, 46); }
function shAcid(t) { bgPaper(t, .12); glass(300, 1160, 1.0 * Math.min(1.05, pop(t, S.acid + .05, .45)), GOLD[0], GOLD[1], .5, t);
  aromaDisc((x, y, r) => gauge(x, y, r, .9 * io(seg(t, T.aci - .3, T.alt + .3))), 770, 900, pop(t, S.acid + .15, .45), null, { r: 150 }); tag(TX.acid, 770, 1140, pop(t, T.aci - .3, .45), true, 40); }
function shStyles(t) { bgPaper(t, .12); const L = TX.styles.split(' · '); glass(230, 1170, .78 * Math.min(1.05, pop(t, T.sec - .4, .45)), GOLD[0], GOLD[1], .5, t); flute(540, 1110, .85, pop(t, T.spu - .4, .45), t, GOLD[0]);
  dessertGlass(850, 1150, 1.1, pop(t, T.pas - .45, .45), t, SWEET); [[230, T.sec], [540, T.spu], [850, T.pas]].forEach(([x, a], i) => tag(L[i], x, 1420, pop(t, a - .3, .45), i === 2, 36)); ebunch(540, 640, .55, pop(t, S.styles + .05, .45), t, 3); }
function shSpum(t) { bgPaper(t, .12); flute(230, 1150, .95, pop(t, S.spum + .05, .45), t, GOLD[0]); bottleSide(600, 1110, .85, pop(t, S.spum + .15, .45), seg(t, T.lie - .6, T.lie));
  calendarPage(830, 760, .5, pop(t, T.qui - .45, .45), '15', 'mesi'); tag(TX.spum, 540, 470, pop(t, T.qui - .3, .45), true, 36); }
function shPay(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1420'); g.addColorStop(1, '#3a1a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H); rays(540, 1150, 520, .8, t);
  glass(540, 1290, .95, GOLD[0], GOLD[1], .5, t); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.legend - .05, shLegend, 0, 0], [S.doc - .05, shDoc, 0, 1], [S.zone - .05, shZone, 0, 0], [S.moraine - .05, shMoraine, 0, 1], [S.grape - .05, shGrape, 0, 1],
  [S.acid - .05, shAcid, 0, 1], [S.styles - .05, shStyles, 0, 1], [S.spum - .05, shSpum, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
