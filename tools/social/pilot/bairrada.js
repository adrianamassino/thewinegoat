/* Reel "Bairrada: the land of Portuguese sparkling wine" (Dec 2026) — uses kit.js, uses art.js. Bairrada, between Aveiro and Coimbra near
   the Atlantic; about two thirds of Portugal's certified sparkling wine; the region's first sparkling wine was made in 1890 at the local
   school of viticulture (founded 1887, Anadia); Baga, thick-skinned, with firm tannins and acidity; DOC since 1979; sparkling wine with
   roast suckling pig, leitão (Rota da Bairrada, Wine with Seth, Wikipedia, Dec 2026). Map from Natural Earth (public domain); everything else
   is drawn (no emblems, no producer names). */
'use strict';
kitScenes(['hook', 'where', 'share', 'y1890', 'baga', 'doc', 'leitao', 'pay', 'ask', 'end']);
KIT.askGoat = 'gAsk'; KIT.noCaps = ['hook'];
kitLoad([['gAsk', 'img/goats/goat-laughing-in-wine-barrel-with-two-glasses.webp'], ['map', 'tools/social/pilot/bairradamap.js']]);
let BA = null; KIT.after = () => { BA = mapP(window.BAIRRADAMAP); };
const T = {
  por: wordT(LI('hook'), 'portogallo', .05), spu: wordT(LI('hook'), 'spumante', .7), bai: wordT(LI('hook'), 'bairrada', .95),
  ave: wordT(LI('where'), 'aveiro', .35), coi: wordT(LI('where'), 'coimbra', .55), atl: wordT(LI('where'), 'allatlantico', .95),
  ter: wordT(LI('share'), 'terzi', .4), cer: wordT(LI('share'), 'certificato', .7), pt2: wordT(LI('share'), 'portogallo', .95),
  y90: wordT(LI('y1890'), '1890', .1), scu: wordT(LI('y1890'), 'scuola', .3), pri: wordT(LI('y1890'), 'primo', .75), ba2: wordT(LI('y1890'), 'bairrada', .95),
  bag: wordT(LI('baga'), 'baga', .4), buc: wordT(LI('baga'), 'buccia', .55), tan: wordT(LI('baga'), 'tannini', .75), aci: wordT(LI('baga'), 'acidità', .9),
  y79: wordT(LI('doc'), '1979', .8),
  sp2: wordT(LI('leitao'), 'spumante', .25), mai: wordT(LI('leitao'), 'maialino', .6), lei: wordT(LI('leitao'), 'leitão', .95),
  p2: wordT(LI('pay'), 'bollicine', .9),
};
const BAGA = ['#4a3a6a', '#160c22'];
/* ---------- drawings ---------- */
function fadeB(y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(246,236,212,0)'); g.addColorStop(1, K.paper); c.fillStyle = g; c.fillRect(0, y0, W, H - y0); }
function plain(dark) {   // gentle hills near the ocean, with rows of vines
  const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, dark ? '#121a2a' : '#cfe0ea'); g.addColorStop(1, dark ? '#262c40' : '#f2ead6'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = dark ? '#1e2638' : '#a9c4b0'; c.beginPath(); c.moveTo(-20, 1060); c.quadraticCurveTo(300, 930, 620, 1000); c.quadraticCurveTo(880, 1050, 1100, 960); c.lineTo(1100, H); c.lineTo(-20, H); c.closePath(); c.fill();
  c.fillStyle = dark ? '#18202e' : '#93ae6a'; c.beginPath(); c.moveTo(-20, 1180); c.quadraticCurveTo(540, 1080, 1100, 1170); c.lineTo(1100, H); c.lineTo(-20, H); c.closePath(); c.fill();
  c.save(); c.strokeStyle = dark ? 'rgba(150,170,110,.35)' : '#5d7d38'; c.lineWidth = 12; c.lineCap = 'round'; c.setLineDash([2, 26]);
  for (let i = 0; i < 9; i++) { const y = 1200 + i * 80; c.beginPath(); for (let x = -40; x <= 1120; x += 20) c.lineTo(x, y + 14 * Math.sin(x / 300 + i)); c.stroke(); } c.restore(); }
function pie(x, y, r, v, k) { if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  c.fillStyle = '#efe4c8'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.shadowColor = 'transparent'; if (v > 0) { c.fillStyle = K.wine; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * v); c.closePath(); c.fill(); }
  c.strokeStyle = K.foam; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); c.restore(); }
function school(x, y, s, k) {   // a plain old school building (no emblem)
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 22; c.shadowOffsetY = 8;
  c.fillStyle = '#efe2c4'; c.fillRect(-220, -170, 440, 270); c.shadowColor = 'transparent'; c.fillStyle = '#b8643a'; c.beginPath(); c.moveTo(-250, -170); c.lineTo(0, -280); c.lineTo(250, -170); c.closePath(); c.fill();
  c.fillStyle = '#8a6a44'; rr(-36, 10, 72, 90, [30, 30, 0, 0]); c.fill(); c.fillStyle = '#7aa0b8'; for (const wx of [-170, -100, 100, 170]) for (const wy of [-130, -40]) { rr(wx - 22, wy, 44, 60, 4); c.fill(); }
  c.fillStyle = '#d8c8a4'; c.fillRect(-240, 100, 480, 22); c.restore(); }
function thickBerry(x, y, r, k, glow) {   // a Baga berry cut open: the thick dark skin around the pale pulp
  if (k <= 0) return; c.save(); c.translate(x, y); const z = Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8; c.fillStyle = BAGA[1]; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = '#3a2048'; c.beginPath(); c.arc(0, 0, r * .9, 0, 7); c.fill(); c.fillStyle = '#d8e4b8'; c.beginPath(); c.arc(0, 0, r * .68, 0, 7); c.fill();
  if (glow > 0) { c.strokeStyle = `rgba(233,201,121,${glow})`; c.lineWidth = 10; c.beginPath(); c.arc(0, 0, r * .79, 0, 7); c.stroke(); } c.fillStyle = '#8a5a24'; c.beginPath(); c.ellipse(-r * .15, 0, r * .08, r * .14, .3, 0, 7); c.fill(); c.beginPath(); c.ellipse(r * .15, r * .05, r * .08, r * .14, -.3, 0, 7); c.fill(); c.restore(); }
function meterH(x, y, w, v, k, col, label) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(122,83,32,.15)'; rr(x, y - 30, w, 60, 30); c.fill(); c.fillStyle = col; rr(x, y - 30, Math.max(60, w * v), 60, 30); c.fill();
  if (label) txt(label, x + 6, y - 58, 34, { w: 800, col: K.bronze, al: 'left' }); c.restore(); }
function piglet(x, y, s, k) {   // the roast suckling pig on a platter: crisp golden skin
  if (k <= 0) return; c.save(); c.translate(x, y); const z = s * Math.min(k, 1.05); c.scale(z, z); c.shadowColor = 'rgba(40,25,5,.3)'; c.shadowBlur = 26; c.shadowOffsetY = 10;
  c.fillStyle = '#f6f2ea'; c.beginPath(); c.ellipse(0, 60, 330, 92, 0, 0, 7); c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = '#d8ccb4'; c.lineWidth = 6; c.beginPath(); c.ellipse(0, 60, 300, 76, 0, 0, 7); c.stroke();
  c.fillStyle = '#9a5a24'; [[-80, 84], [-40, 90], [120, 88], [160, 82]].forEach(([lx, ly]) => { rr(lx - 14, ly - 30, 28, 42, 12); c.fill(); });
  const g = c.createLinearGradient(0, -110, 0, 80); g.addColorStop(0, '#e0a050'); g.addColorStop(1, '#8a4a1a'); c.fillStyle = g; c.beginPath(); c.ellipse(30, 0, 210, 100, 0, 0, 7); c.fill();
  c.beginPath(); c.ellipse(-190, 6, 82, 70, -.1, 0, 7); c.fill(); c.fillStyle = '#b86a2a'; c.beginPath(); c.ellipse(-262, 18, 26, 22, 0, 0, 7); c.fill(); c.fillStyle = '#6a3a14'; [[-268, 12], [-258, 24]].forEach(([nx, ny]) => { c.beginPath(); c.arc(nx, ny, 4, 0, 7); c.fill(); });
  c.fillStyle = '#c87a34'; c.beginPath(); c.moveTo(-200, -50); c.lineTo(-170, -100); c.lineTo(-150, -40); c.closePath(); c.fill(); c.fillStyle = '#4a2a10'; c.beginPath(); c.arc(-210, -8, 7, 0, 7); c.fill();
  c.strokeStyle = 'rgba(255,230,170,.45)'; c.lineWidth = 6; c.lineCap = 'round'; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(-60 + i * 50, -80); c.quadraticCurveTo(-50 + i * 50, -40, -60 + i * 50, 0); c.stroke(); }
  c.strokeStyle = '#8a4a1a'; c.lineWidth = 7; c.beginPath(); c.moveTo(236, -10); c.bezierCurveTo(270, -30, 270, 10, 250, 8); c.stroke(); c.restore(); }
function popFlute(x, y, s, k, t, col) { flute(x, y, s, k, t, col); }
/* ---------- shots ---------- */
function shHook(t) { plain(false); popFlute(400, 1380, 1.25, pop(t, S.hook + .05, .45), t); popFlute(680, 1400, 1.25, pop(t, S.hook + .2, .45), t, '#f0c8b0');
  for (let i = 0; i < 18; i++) { const p = (t * .25 + rnd(i)) % 1; c.fillStyle = 'rgba(255,255,255,.65)'; c.beginPath(); c.arc(80 + rnd(i + 4) * 920, lerp(1500, 700, p), 5 + rnd(i) * 7, 0, 7); c.fill(); }
  tag('Portogallo', 540, 620, pop(t, T.por - .1, .45), true, 36); title2(TX.a1, TX.a2, 360, pop(t, .15, .5), false, 96); }
function shWhere(t) { sea(false); if (!BA) return; const M = BA.ba, [cx, cy, s] = camEase([[0, 500, 520, .9], [T.ave - .3, 470, 520, 1.2]], t);
  drawMap(M, s, cx, cy, [['ESP', '#e2d5b6', '#a89270', 2], ['PRT', K.land2, '#8a6a3a', 2], ['PRT/Aveiro', K.land, 'rgba(138,106,58,.6)', 2], ['PRT/Coimbra', K.land, 'rgba(138,106,58,.6)', 2]]);
  c.save(); cam(cx, cy, s); riverLine(M.riv.Mondego || [], 1, s, 6); c.restore();
  const kz = pop(t, S.where + .1, .45); if (kz > 0) { const [zx, zy] = atMap(470, 520, s, cx, cy); c.save(); c.globalAlpha = Math.min(1, kz) * .3; c.fillStyle = K.gold; c.beginPath(); c.ellipse(zx, zy, 150 * s, 230 * s, .15, 0, 7); c.fill(); c.restore();
    c.save(); c.globalAlpha = Math.min(1, kz) * .8; c.strokeStyle = K.bronze; c.lineWidth = 4; c.setLineDash([14, 10]); c.beginPath(); c.ellipse(zx, zy, 150 * s, 230 * s, .15, 0, 7); c.stroke(); c.restore(); tag('Bairrada', zx + 40, zy, kz, true, 34); }
  let [x, y] = mapAt(M, 'aveiro', s, cx, cy); pin(x, y, pop(t, T.ave - .35, .45)); tag('Aveiro', x - 10, y - 100, pop(t, T.ave - .25, .45), false, 32);
  [x, y] = mapAt(M, 'coimbra', s, cx, cy); pin(x, y, pop(t, T.coi - .35, .45)); tag('Coimbra', x + 20, y + 60, pop(t, T.coi - .25, .45), false, 32);
  [x, y] = atMap(90, 700, s, cx, cy); tag('Atlantico', x, y, pop(t, T.atl - .4, .45), false, 30); tag(TX.where, 540, 1470, pop(t, T.atl - .1, .45), true, 28); vignette(); }
function shShare(t) { bgPaper(t, .12); pie(540, 820, 300, (2 / 3) * io(seg(t, S.share + .1, S.share + 1.2)), pop(t, S.share + .05, .45)); const kt = pop(t, T.ter - .2, .45);
  if (kt > 0) { c.save(); c.globalAlpha = Math.min(1, kt); disc(780, 600, 95); txt('≈ 2/3', 780, 618, 52, { serif: true, w: 800, col: K.wine }); c.restore(); } flute(300, 1180, .7, pop(t, T.cer - .4, .45), t);
  tag(TX.share, 540, 1450, pop(t, T.pt2 - .3, .45), true, 26); }
function shY1890(t) { bgPaper(t, .12); calendarPage(250, 560, .5, pop(t, S.y1890 + .05, .45), '1890', ''); school(560, 960, 1.0, pop(t, Math.min(T.scu - .4, S.y1890 + .15), .45));
  bottleB(880, 990, .95, pop(t, T.pri - .4, .45), { glass: '#2e4a2a', label: '#f6ecd4', capsule: '#d8b048', band: '#d8b048' });
  const kb = pop(t, T.pri - .2, .45); if (kb > 0) for (let i = 0; i < 9; i++) { const p = (t * .6 + rnd(i)) % 1; c.fillStyle = 'rgba(233,201,121,.8)'; c.beginPath(); c.arc(880 + (rnd(i + 3) - .5) * 60, lerp(720, 560, p), 5 + rnd(i) * 4, 0, 7); c.fill(); }
  tag(TX.y1890, 540, 1450, pop(t, T.ba2, .45), true, 30); }
function shBaga(t) { bgPaper(t, .12); grapes(280, 760, 1.0 * Math.min(1.05, pop(t, S.baga + .05, .45)), BAGA, .04, 2); tag('Baga', 280, 960, pop(t, T.bag - .3, .45), true, 40);
  thickBerry(760, 720, 170, pop(t, T.buc - .45, .45), .9 * io(seg(t, T.buc - .2, T.buc + .3))); tag('buccia spessa', 760, 940, pop(t, T.buc - .2, .45), false, 30);
  meterH(140, 1120, 800, .85 * io(seg(t, T.tan - .3, T.tan + .4)), pop(t, T.tan - .5, .45), K.wine, 'tannini'); meterH(140, 1290, 800, .85 * io(seg(t, T.aci - .3, T.aci + .4)), pop(t, T.aci - .5, .45), '#c8b840', 'acidità');
  tag(TX.baga, 540, 1450, pop(t, T.aci, .45), true, 28); }
function shDoc(t) { bgPaper(t, .12); calendarPage(540, 760, .75, pop(t, S.doc + .05, .45), '1979', ''); stamp('DOC', 540, 1180, pop(t, T.y79 - .2, .4), -.1); tag(TX.doc, 540, 1450, pop(t, T.y79, .45), true, 32); }
function shLeitao(t) { bgPaper(t, .14); flute(800, 760, .95, pop(t, S.leitao + .05, .45), t); piglet(470, 1100, 1.05, pop(t, S.leitao + .1, .45)); tag('leitão', 470, 1290, pop(t, T.lei - .3, .45), true, 40);
  tag(TX.leitao, 540, 1450, pop(t, T.lei, .45), true, 28); }
function shPay(t) { plain(true); for (let i = 0; i < 22; i++) sparkle(80 + rnd(i) * 920, 700 + rnd(i + 3) * 720, .4 + .4 * Math.sin(t * 2 + i), 6, 16);
  flute(420, 1240, 1.0, 1, t); flute(660, 1250, 1.0, 1, t, '#f0c8b0'); payTitle(TX.end1, TX.end2, t, S.pay - .1, T.p2 - .5); }
SH = [[0, shHook, 0, 1], [S.where - .05, shWhere, 0, 0], [S.share - .05, shShare, 0, 1], [S.y1890 - .05, shY1890, 0, 1], [S.baga - .05, shBaga, 0, 1], [S.doc - .05, shDoc, 0, 1],
  [S.leitao - .05, shLeitao, 0, 1], [S.pay - .05, shPay, 1, 0], [S.ask, shAsk, 0, 1], [S.end, shEnd, 0, 1]].filter((s) => s[0] < BIG / 2);
