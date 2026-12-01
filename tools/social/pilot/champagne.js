/* Pilot reel "who puts the bubbles in Champagne": every frame is drawn on a canvas from the time alone (draw(t)),
   so the renderer (render.js) can step through it frame by frame. Timeline and labels are injected as window.TL / window.TX. */
'use strict';
const W = 1080, H = 1920;
const cv = document.getElementById('c'), c = cv.getContext('2d');
const TL = window.TL, TX = window.TX, IMG = {};
const C = { cream: '#fbf7f1', plum: '#3e0f22', plum2: '#2c0917', burg: '#6b1f3a', gold: '#d4a23a', goldS: '#e8c77a', ink: '#2b0c19',
  glass: '#2f6b4f', glassD: '#1d4735', wine: '#f0d98a', wine2: '#e2c25c', night: '#170710' };

/* ---------- helpers ---------- */
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const seg = (t, a, b) => cl((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const io = (k) => (k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
const out = (k) => 1 - Math.pow(1 - k, 3);
const back = (k) => { const s = 1.9; const x = k - 1; return 1 + (s + 1) * x * x * x + s * x * x; };
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const pop = (t, a, d = .35) => { const k = seg(t, a, a + d); return k <= 0 ? 0 : back(k); };
const S = {}; TL.lines.forEach((l) => { if (!(l.scene in S)) S[l.scene] = l.t; });
const L = TL.lines.map((l) => l.t);
const ORDER = ['hook', 'base', 'tirage', 'ferm', 'press', 'lees', 'riddle', 'disg', 'dose', 'method', 'ask', 'end'];
const E = {}; ORDER.forEach((s, i) => { E[s] = i + 1 < ORDER.length ? S[ORDER[i + 1]] : TL.dur; });

function txt(s, x, y, size, o = {}) {
  c.font = `${o.w || 700} ${size}px ${o.serif ? 'Fraunces' : '"DM Sans"'}`;
  c.textAlign = o.al || 'center'; c.textBaseline = o.base || 'middle';
  if (o.stroke) { c.lineJoin = 'round'; c.lineWidth = o.sw || 10; c.strokeStyle = o.stroke; c.strokeText(s, x, y); }
  c.fillStyle = o.col || C.ink; c.fillText(s, x, y);
}
function rr(x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r); }
function chip(s, x, y, k, o = {}) {           // label that pops in (k = 0..1): dark glass with a fine gold edge, or solid gold for key facts
  if (k <= 0) return; let size = o.size || 44; const gold = o.bg === C.gold, wt = gold ? 700 : 500;
  c.font = `${wt} ${size}px "DM Sans"`; let w = c.measureText(s).width + size * 1.3;
  if (w > 1000) { size *= 1000 / w; c.font = `${wt} ${size}px "DM Sans"`; w = c.measureText(s).width + size * 1.3; }
  x = Math.max(30 + w / 2, Math.min(1050 - w / 2, x));
  c.save(); c.translate(x, y); c.scale(k, k); const h = size * 1.8;
  c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  rr(-w / 2, -h / 2, w, h, h / 2); c.fillStyle = gold ? C.goldS : 'rgba(28,6,15,.78)'; c.fill(); c.shadowColor = 'transparent';
  if (!gold) { c.strokeStyle = 'rgba(232,199,122,.75)'; c.lineWidth = 2.5; c.stroke(); }
  txt(s, 0, 2, size, { col: gold ? C.ink : C.cream, w: wt }); c.restore();
}
function pointer(x1, y1, x2, y2, k, col) {    // fine line from a label to the thing it names
  if (k <= 0) return; c.save(); c.strokeStyle = 'rgba(232,199,122,.9)'; c.lineWidth = 3; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(lerp(x1, x2, k), lerp(y1, y2, k)); c.stroke();
  if (k >= 1) { c.fillStyle = C.goldS; c.beginPath(); c.arc(x2, y2, 8, 0, 7); c.fill(); c.strokeStyle = 'rgba(232,199,122,.35)'; c.lineWidth = 3; c.beginPath(); c.arc(x2, y2, 17, 0, 7); c.stroke(); } c.restore();
}
function cover(img, x, y, w, h, zoom = 1, ox = .5, oy = .5) {   // object-fit: cover with a slow zoom
  const s = Math.max(w / img.width, h / img.height) * zoom, dw = img.width * s, dh = img.height * s;
  c.drawImage(img, x + (w - dw) * ox, y + (h - dh) * oy, dw, dh);
}

/* ---------- the bottle (local coordinates: base centre = 0,0, neck up = -y, 1030 tall) ---------- */
function bottlePath(g = 0) {
  const R = 150 - g, n = 52 - g * .55, b = -g * 1.6;
  c.beginPath(); c.moveTo(-R + 26, b); c.quadraticCurveTo(0, b - (g ? 70 : 0), R - 26, b);
  c.quadraticCurveTo(R, b, R, b - 26); c.lineTo(R, -500);
  c.bezierCurveTo(R, -640, n, -665, n, -790); c.lineTo(n - 2, -985);
  if (!g) { c.lineTo(62, -985); c.quadraticCurveTo(68, -1008, 62, -1030); c.lineTo(-62, -1030); c.quadraticCurveTo(-68, -1008, -62, -985); }
  else c.lineTo(-(n - 2), -985);
  c.lineTo(-(n - 2), -985); c.lineTo(-n, -790); c.bezierCurveTo(-n, -665, -R, -640, -R, -500); c.lineTo(-R, b - 26);
  c.quadraticCurveTo(-R, b, -R + 26, b); c.closePath();
}
/* p: {x,y (centre), s, rot, level 0..1, solid 0..1 (finished, opaque look), cap: 'none'|'crown'|'cork', capY, foil 0..1, label 0..1,
       ice 0..1, inside(fn drawn clipped to the wine)} */
function bottle(p) {
  c.save(); c.translate(p.x, p.y); c.rotate(p.rot || 0); c.scale(p.s || 1, p.s || 1); c.translate(0, 515);
  if (p.bulge) c.scale(1 + p.bulge, 1);
  // soft shadow on the floor
  if (!p.noShadow) { c.save(); c.globalAlpha = .18; c.fillStyle = '#000'; c.beginPath(); c.ellipse(0, 6, 170, 16, 0, 0, 7); c.fill(); c.restore(); }
  if (!p.noShadow) { const hg = c.createRadialGradient(0, -470, 60, 0, -470, 640); hg.addColorStop(0, 'rgba(255,214,120,.26)'); hg.addColorStop(1, 'rgba(255,214,120,0)'); c.fillStyle = hg; c.fillRect(-660, -1130, 1320, 1320); }
  // glass back
  bottlePath(0); c.fillStyle = '#bfd9c8'; c.fill();
  // wine
  c.save(); bottlePath(16); c.clip();
  const top = lerp(-20, -935, p.level == null ? 1 : p.level);
  const gr = c.createLinearGradient(-150, 0, 150, 0); gr.addColorStop(0, C.wine2); gr.addColorStop(.45, C.wine); gr.addColorStop(1, C.wine2);
  c.fillStyle = gr; c.fillRect(-160, top, 320, -top + 10);
  const vg = c.createLinearGradient(0, -940, 0, 0); vg.addColorStop(0, 'rgba(255,250,215,.42)'); vg.addColorStop(.5, 'rgba(255,240,180,.05)'); vg.addColorStop(1, 'rgba(176,120,20,.34)'); c.fillStyle = vg; c.fillRect(-160, top, 320, -top + 10);
  if (p.level != null && p.level < 1 && p.level > 0) { c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(-160, top, 320, 7); }
  if (p.ice) { c.globalAlpha = p.ice; const ig = c.createLinearGradient(0, -985, 0, -840); ig.addColorStop(0, '#dff3ff'); ig.addColorStop(1, 'rgba(160,215,245,.0)');
    c.fillStyle = ig; c.fillRect(-60, -990, 120, 160); c.globalAlpha = 1; }
  if (p.inside) p.inside();
  c.restore();
  // glass outline + highlight
  bottlePath(0); c.lineWidth = 12; c.strokeStyle = '#2a6349'; c.lineJoin = 'round'; c.stroke(); bottlePath(0); c.lineWidth = 3; c.strokeStyle = 'rgba(190,240,215,.55)'; c.stroke();
  c.save(); bottlePath(16); c.clip(); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 11; c.lineCap = 'round';
  c.beginPath(); c.moveTo(-112, -80); c.lineTo(-112, -470); c.stroke(); c.beginPath(); c.moveTo(-112, -30); c.lineTo(-112, -48); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,.22)'; c.lineWidth = 7; c.beginPath(); c.moveTo(116, -120); c.lineTo(116, -420); c.stroke(); c.beginPath(); c.moveTo(-30, -800); c.lineTo(-30, -960); c.stroke(); c.restore();
  // finished look: opaque dark glass, label, foil
  if (p.solid) { c.save(); c.globalAlpha = p.solid; bottlePath(0); const sg = c.createLinearGradient(-150, 0, 150, 0);
    sg.addColorStop(0, '#12301f'); sg.addColorStop(.3, '#2c6a49'); sg.addColorStop(.55, '#173f2b'); sg.addColorStop(1, '#0c2417'); c.fillStyle = sg; c.fill();
    c.strokeStyle = '#0c2417'; c.lineWidth = 6; c.stroke(); c.fillStyle = 'rgba(255,255,255,.22)'; rr(-120, -470, 16, 400, 8); c.fill(); c.restore(); }
  if (p.label) { c.save(); c.globalAlpha = Math.min(1, p.label); c.translate(0, -250); c.scale(back(cl(p.label)), back(cl(p.label)));
    rr(-118, -110, 236, 220, 16); c.fillStyle = C.cream; c.fill(); c.strokeStyle = C.gold; c.lineWidth = 5; rr(-104, -96, 208, 192, 10); c.stroke();
    txt('Champagne', 0, -22, 32, { serif: true, w: 600, col: C.burg }); txt('BRUT', 0, 34, 26, { w: 800, col: C.gold }); c.restore(); }
  // closures
  const cy = -1030 + (p.capY || 0);
  if (p.cap === 'crown') { c.save(); c.translate(0, cy); c.fillStyle = '#c9ccd3'; c.strokeStyle = '#6d7480'; c.lineWidth = 5;
    c.beginPath(); c.moveTo(-74, 22); c.lineTo(-66, -14); c.quadraticCurveTo(0, -30, 66, -14); c.lineTo(74, 22);
    for (let i = 6; i >= -6; i--) c.lineTo(i * 12, 22 + (i % 2 ? 10 : 0)); c.closePath(); c.fill(); c.stroke(); c.restore(); }
  if (p.cap === 'cork') { c.save(); c.translate(0, cy); c.fillStyle = '#d9b27c'; c.strokeStyle = '#8a6535'; c.lineWidth = 5;
    c.beginPath(); c.moveTo(-44, 40); c.lineTo(-48, -6); c.quadraticCurveTo(-84, -30, -70, -74); c.quadraticCurveTo(0, -104, 70, -74);
    c.quadraticCurveTo(84, -30, 48, -6); c.lineTo(44, 40); c.closePath(); c.fill(); c.stroke();
    if (p.cage) { c.globalAlpha = cl(p.cage); c.strokeStyle = '#8f8f96'; c.lineWidth = 5; c.beginPath(); c.moveTo(-60, 46); c.lineTo(60, 46);
      for (const x of [-48, -18, 18, 48]) { c.moveTo(x, 46); c.quadraticCurveTo(x * 1.5, -30, x * .5, -92); } c.stroke();
      c.fillStyle = C.gold; c.beginPath(); c.ellipse(0, -94, 34, 9, 0, 0, 7); c.fill(); } c.restore(); }
  if (p.foil) { c.save(); c.globalAlpha = cl(p.foil); const fg = c.createLinearGradient(-70, 0, 70, 0); fg.addColorStop(0, '#b98522'); fg.addColorStop(.4, '#f0cf7d'); fg.addColorStop(1, '#a8761a');
    c.fillStyle = fg; c.beginPath(); c.moveTo(-64, -700); c.lineTo(-58, -1000); c.quadraticCurveTo(-84, -1060, -66, -1110); c.quadraticCurveTo(0, -1140, 66, -1110);
    c.quadraticCurveTo(84, -1060, 58, -1000); c.lineTo(64, -700); c.quadraticCurveTo(0, -676, -64, -700); c.fill(); c.restore(); }
  c.restore();
}
function bubble(x, y, r, a = 1) { if (a <= 0 || r <= 0) return; c.save(); c.globalAlpha = a; c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = Math.max(2, r * .22);
  c.fillStyle = 'rgba(255,255,255,.28)'; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.stroke();
  c.fillStyle = '#fff'; c.beginPath(); c.arc(x - r * .35, y - r * .35, r * .22, 0, 7); c.fill(); c.restore(); }
function fizz(t, n, a = 1, seed = 0) {        // steady stream of rising bubbles inside the bottle
  for (let i = 0; i < n; i++) { const sp = 150 + rnd(i + seed) * 190, ph = rnd(i * 3 + seed) * 6, k = ((t * sp / 900 + ph) % 1);
    const y = lerp(-30, -930, k), half = y > -500 ? 118 : y > -790 ? lerp(118, 32, (-500 - y) / 290) : 30;
    const x = (rnd(i * 7 + seed) * 2 - 1) * half + Math.sin(t * 3 + i) * 6; bubble(x, y, 5 + rnd(i * 5) * 9, a * Math.min(1, k * 6) * (1 - k * k)); } }
function yeast(x, y, r, o = {}) {             // cartoon yeast cell: a round body with a bud, eyes and a mouth
  c.save(); c.translate(x, y); c.rotate(o.rot || 0); const dead = o.dead || 0;
  c.fillStyle = dead ? '#a79c93' : '#f6dfa6'; c.strokeStyle = dead ? '#6f655e' : '#b4862f'; c.lineWidth = r * .16;
  c.beginPath(); c.arc(r * .78, -r * .62, r * .42, 0, 7); c.fill(); c.stroke();
  c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.stroke();
  c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.arc(-r * .4, -r * .45, r * .22, 0, 7); c.fill();
  c.strokeStyle = c.fillStyle = dead ? '#4a423d' : '#4a2a12'; c.lineWidth = r * .13; c.lineCap = 'round';
  for (const s of [-1, 1]) { const ex = s * r * .36, ey = -r * .1;
    if (dead) { c.beginPath(); c.moveTo(ex - r * .13, ey - r * .13); c.lineTo(ex + r * .13, ey + r * .13); c.moveTo(ex + r * .13, ey - r * .13); c.lineTo(ex - r * .13, ey + r * .13); c.stroke(); }
    else if (o.sleep) { c.beginPath(); c.arc(ex, ey, r * .14, .1, 3.04); c.stroke(); }
    else { c.beginPath(); c.arc(ex, ey, r * .13, 0, 7); c.fill(); } }
  c.beginPath(); const m = o.mouth == null ? .25 : o.mouth;
  if (dead) { c.moveTo(-r * .2, r * .42); c.lineTo(r * .2, r * .42); c.stroke(); }
  else if (m > .5) { c.ellipse(0, r * .38, r * .22, r * .22 * m, 0, 0, 7); c.fill(); }
  else { c.arc(0, r * .25, r * .3, .25, 2.9); c.stroke(); }
  c.restore(); }
function sugar(x, y, s, rot = 0) { if (s <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  rr(-24, -24, 48, 48, 9); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = '#c9c2d6'; c.lineWidth = 5; c.stroke();
  c.fillStyle = '#e6e0f0'; for (const [a, b] of [[-10, -8], [8, 4], [-4, 10], [10, -12]]) { c.beginPath(); c.arc(a, b, 3, 0, 7); c.fill(); } c.restore(); }

/* ---------- backgrounds ---------- */
let NOW = 0;
function bgDay() { const g = c.createRadialGradient(540, 760, 60, 540, 900, 1350); g.addColorStop(0, '#8a2146'); g.addColorStop(.42, '#521229'); g.addColorStop(1, '#1c0610'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const lg = c.createLinearGradient(0, 0, 0, 1500); lg.addColorStop(0, 'rgba(255,224,160,.16)'); lg.addColorStop(1, 'rgba(255,224,160,0)'); c.fillStyle = lg; c.beginPath(); c.moveTo(380, 0); c.lineTo(700, 0); c.lineTo(1120, 1500); c.lineTo(-40, 1500); c.closePath(); c.fill();
  const fg = c.createRadialGradient(540, 1410, 10, 540, 1410, 560); fg.addColorStop(0, 'rgba(255,214,140,.20)'); fg.addColorStop(1, 'rgba(255,214,140,0)'); c.save(); c.translate(0, 1410); c.scale(1, .22); c.translate(0, -1410); c.fillStyle = fg; c.fillRect(-100, 800, 1300, 1200); c.restore();
  for (let i = 0; i < 46; i++) { const sp = 12 + rnd(i) * 30, y = H - ((NOW * sp + rnd(i * 3) * H) % H), x = rnd(i * 7) * W + Math.sin(NOW * .6 + i) * 30, a = .10 + .25 * (.5 + .5 * Math.sin(NOW * 1.3 + i * 2));
    c.fillStyle = `rgba(255,226,170,${a})`; c.beginPath(); c.arc(x, y, 2 + rnd(i * 5) * 3.5, 0, 7); c.fill(); } }
function bgCellar(t, a) { if (a <= 0) return; c.save(); c.globalAlpha = a;
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(14,4,9,.82)'); g.addColorStop(1, 'rgba(30,7,17,.55)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  // vault of bricks
  c.strokeStyle = 'rgba(232,199,122,.10)'; c.lineWidth = 5;
  for (let k = 0; k < 5; k++) { c.beginPath(); c.ellipse(540, 1500, 520 + k * 120, 1180 + k * 150, 0, Math.PI, 2 * Math.PI); c.stroke(); }
  for (let i = 0; i < 26; i++) { const an = Math.PI + (i + .5) / 26 * Math.PI; for (let k = 0; k < 4; k++) { if ((i + k) % 2) continue;
    const r1 = [520 + k * 120, 1180 + k * 150], r2 = [520 + (k + 1) * 120, 1180 + (k + 1) * 150];
    c.beginPath(); c.moveTo(540 + Math.cos(an) * r1[0], 1500 + Math.sin(an) * r1[1]); c.lineTo(540 + Math.cos(an) * r2[0], 1500 + Math.sin(an) * r2[1]); c.stroke(); } }
  // racks of sleeping bottles left and right
  for (let r = 0; r < 9; r++) for (let k = 0; k < 2; k++) for (const sd of [-1, 1]) { const x = 540 + sd * (430 + k * 96 + (r % 2) * 48), y = 760 + r * 84;
    c.fillStyle = 'rgba(47,107,79,.35)'; c.beginPath(); c.arc(x, y, 38, 0, 7); c.fill(); c.strokeStyle = 'rgba(232,199,122,.16)'; c.lineWidth = 4; c.stroke();
    c.fillStyle = 'rgba(10,30,20,.6)'; c.beginPath(); c.arc(x, y, 14, 0, 7); c.fill(); }
  // lamp and its swaying cone of light
  const sw = Math.sin(t * .9) * .05; c.translate(540, 0); c.rotate(sw);
  const lg = c.createRadialGradient(0, 330, 20, 0, 700, 900); lg.addColorStop(0, 'rgba(255,214,130,.42)'); lg.addColorStop(.5, 'rgba(255,190,90,.10)'); lg.addColorStop(1, 'rgba(255,190,90,0)');
  c.fillStyle = lg; c.beginPath(); c.moveTo(-60, 300); c.lineTo(60, 300); c.lineTo(620, 1700); c.lineTo(-620, 1700); c.closePath(); c.fill();
  c.strokeStyle = '#5b4630'; c.lineWidth = 6; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 250); c.stroke();
  c.fillStyle = '#7a5a2c'; c.beginPath(); c.moveTo(-70, 310); c.quadraticCurveTo(0, 200, 70, 310); c.closePath(); c.fill();
  c.fillStyle = '#ffe2a0'; c.beginPath(); c.ellipse(0, 314, 44, 14, 0, 0, 7); c.fill(); c.restore(); }
function brand(dark, a = 1) { if (a <= 0) return; c.save(); c.globalAlpha = a; const im = IMG.logo; c.drawImage(im, 64, 150, 96, 96 * im.height / im.width);
  const wmk = IMG.wm, wh = 92; c.drawImage(wmk, 170, 204 - wh / 2, wh * wmk.width / wmk.height, wh); c.restore(); }   // the brand is always written in lowercase: the wordmark itself

/* ---------- captions: the spoken words, a few at a time, the current one in gold ---------- */
function captions(t) {
  const l = TL.lines.find((x) => t >= x.t - .05 && t < x.t + x.d + .18); if (!l || l.scene === 'end' || l.scene === 'ask' || l.i === 0) return;
  const words = l.text.split(' ').map((w) => w.replace(/\u00a0/g, ' ')), wt = words.map((w) => w.length + (/[,:.?]$/.test(w) ? 3 : 0) + 1.5), tot = wt.reduce((a, b) => a + b, 0);
  let acc = 0; const st = wt.map((x) => { const s = acc; acc += x; return l.t + (s / tot) * l.d; });
  const chunks = []; let cur = [];
  words.forEach((w, i) => { const len = cur.reduce((a, j) => a + words[j].length + 1, 0);
    if (cur.length && (len + w.length > 17 || cur.length >= 3)) { chunks.push(cur); cur = []; } cur.push(i); if (/[,:.?]$/.test(w)) { chunks.push(cur); cur = []; } });
  if (cur.length) chunks.push(cur);
  let act = 0; st.forEach((s, i) => { if (t >= s) act = i; });
  const ch = chunks.find((g) => g.includes(act)), k = pop(t, st[ch[0]], .22);
  c.save(); c.translate(540, 1510); c.scale(.92 + .08 * Math.min(k, 1.05), .92 + .08 * Math.min(k, 1.05));
  let size = 88; c.font = `600 ${size}px Fraunces`; let ws = ch.map((i) => c.measureText(words[i]).width), sp = 24, tw = ws.reduce((a, b) => a + b, 0) + sp * (ch.length - 1);
  if (tw > 980) { size *= 980 / tw; c.font = `600 ${size}px Fraunces`; ws = ch.map((i) => c.measureText(words[i]).width); tw = ws.reduce((a, b) => a + b, 0) + sp * (ch.length - 1); }
  c.shadowColor = 'rgba(10,2,6,.85)'; c.shadowBlur = 26; c.shadowOffsetY = 4;
  let x = -tw / 2; ch.forEach((i, n) => { txt(words[i], x, 0, size, { al: 'left', serif: true, w: 600, col: i === act ? '#f3d488' : (i < act ? C.cream : 'rgba(251,247,241,.5)') }); x += ws[n] + sp; });
  c.restore();
}

/* ---------- scenes ---------- */
const P0 = { x: 540, y: 885, s: 1, rot: 0 };
function goat(im, x, y, w, k, rot = 0) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.rotate(rot); c.drawImage(im, -w / 2, -w / 2 * im.height / im.width, w, w * im.height / im.width); c.restore(); }
function fitTxt(s, x, y, size, maxW, o) { c.font = `${o.w || 700} ${size}px ${o.serif ? 'Fraunces' : '"DM Sans"'}`; const m = c.measureText(s).width; txt(s, x, y, m > maxW ? size * maxW / m : size, o); }
function sHook(t) {
  const u = t - S.hook, l1 = TL.lines[0], l2 = L[1], grow = io(seg(t, l2 + .85, l2 + 1.7)), see = io(seg(t, l2 + 1.15, l2 + 1.95));
  // ambient bubbles rising through the light
  for (let i = 0; i < 30; i++) { const sp = 120 + rnd(i) * 220, y = 1500 - ((t * sp + rnd(i * 3) * 1400) % 1400), x = 540 + (rnd(i * 7) - .5) * 900 + Math.sin(t * 1.4 + i) * 22; bubble(x, y, 5 + rnd(i * 5) * 13, .42 * (1 - grow) * Math.min(1, (1500 - y) / 200) * Math.min(1, (y - 250) / 300)); }
  const rise = out(seg(u, -.2, .7));
  bottle({ x: 540, y: lerp(lerp(1160, 1040, rise), 885, grow) + Math.sin(t * 2.2) * 5, s: lerp(.76, 1, grow), solid: 1 - see, label: 1 - see, cap: 'cork', cage: 1 - see, foil: 1 - see, inside: () => fizz(t, 36, see) });
  // the question, one word at a time with the voice
  const qa = 1 - seg(t, l2 - .28, l2 - .04); if (qa > 0) { c.save(); c.globalAlpha = qa; c.shadowColor = 'rgba(10,2,6,.8)'; c.shadowBlur = 30;
    [[TX.q1, 360, C.cream], [TX.q2, 480, '#f3d488']].forEach(([line, y, col], n) => { const ws = line.split(' ').map((w) => w.replace(/\u00a0/g, ' ')); line = line.replace(/\u00a0/g, ' '); let size = 112; c.font = `800 ${size}px Fraunces`; let tw = c.measureText(line).width; if (tw > 980) { size *= 980 / tw; c.font = `800 ${size}px Fraunces`; tw = c.measureText(line).width; }
      const all = (TX.q1 + ' ' + TX.q2).split(' ').length, off = n ? TX.q1.split(' ').length : 0; let x = 540 - tw / 2; const spw = c.measureText(' ').width;
      ws.forEach((w, i) => { const k = pop(t, l1.t + (off + i) / all * l1.d * .82, .3), ww = c.measureText(w).width; if (k > 0) { c.save(); c.translate(x + ww / 2, y + (1 - Math.min(k, 1)) * 30); c.scale(k, k); txt(w, 0, 0, size, { serif: true, w: 800, col }); c.restore(); c.font = `800 ${size}px Fraunces`; } x += ww + spw; }); });
    c.restore(); }
  const nk = pop(t, l2 + .02, .35) * (1 - seg(t, l2 + .8, l2 + 1.05)); if (nk > 0) { c.save(); c.translate(540, 410); c.scale(nk, nk); c.shadowColor = 'rgba(10,2,6,.8)'; c.shadowBlur = 30; fitTxt(TX.nobody, 0, 0, 150, 900, { serif: true, w: 800, col: '#f3d488' }); c.restore(); }
}
function sBase(t) {
  const u = t - S.base, lv = io(seg(u, .15, 1.7));   // the open bottle is filled with still wine
  if (lv < 1 && u > .1) { const sg = c.createLinearGradient(529, 0, 551, 0); sg.addColorStop(0, C.wine2); sg.addColorStop(.5, '#fbeeb0'); sg.addColorStop(1, C.wine2); c.fillStyle = sg; rr(529, 0, 22, 1150, 11); c.fill(); }
  bottle({ ...P0, level: lv });
  chip(TX.still, 250, 620, pop(t, S.base + 1.0), {}); pointer(330, 660, 450, 780, seg(t, S.base + 1.2, S.base + 1.5), C.goldS);
  chip(TX.zero, 830, 980, pop(t, S.base + 1.9), { bg: C.gold, col: C.ink });
}
const CUBES = [[-70, -70], [30, -52], [84, -150]], YST = [[-20, -160], [-96, -250], [70, -300], [0, -420], [-60, -40], [96, -60]];
function drop(t, t0, tx, ty) { const k = seg(t, t0, t0 + .75); if (k <= 0) return null; const fall = Math.min(1, k * 1.6), sink = seg(k, .62, 1);
  return [lerp(0, tx, io(sink)), lerp(-1400, -880, fall * fall) + (fall >= 1 ? lerp(0, ty + 880, out(sink)) : 0), k]; }
function sTirage(t) {
  const a = S.tirage, capT = L[4], cap = seg(t, capT + .1, capT + .5);
  const things = () => {
    CUBES.forEach((q, i) => { const d = drop(t, a + .9 + i * .28, q[0], q[1]); if (d) sugar(d[0], d[1] + Math.sin(t * 2 + i) * 4, 1, i + t * .2); });
    YST.forEach((q, i) => { const d = drop(t, a + 2.0 + i * .2, q[0], q[1]); if (d) yeast(d[0] + Math.sin(t * 1.7 + i) * 6, d[1] + Math.cos(t * 2.1 + i) * 6, 30, { rot: Math.sin(t + i) * .2 }); }); };
  // things falling through the air above the neck are drawn unclipped
  c.save(); c.translate(540, 885 + 515);
  CUBES.forEach((q, i) => { const k = seg(t, a + .9 + i * .28, a + .9 + i * .28 + .3); if (k > 0 && k < 1) sugar(0, lerp(-1500, -1040, k * k), 1, i); });
  YST.forEach((q, i) => { const k = seg(t, a + 2.0 + i * .2, a + 2.0 + i * .2 + .3); if (k > 0 && k < 1) yeast(0, lerp(-1500, -1040, k * k), 30); }); c.restore();
  const sq = cap > 0 && cap < 1 ? Math.sin(cap * Math.PI) * .03 : 0;
  bottle({ ...P0, s: 1, bulge: -sq, cap: t > capT ? 'crown' : 'none', capY: lerp(-420, 0, cap < 1 ? cap * cap : 1), inside: things });
  chip(TX.sugar, 232, 1150, pop(t, a + 1.3)); pointer(300, 1190, 470, 1330, seg(t, a + 1.5, a + 1.8), C.goldS);
  chip(TX.yeast, 850, 900, pop(t, a + 2.5)); pointer(790, 940, 620, 1090, seg(t, a + 2.7, a + 3.0), C.goldS);
  chip(TX.crown, 800, 420, pop(t, capT + .55), { bg: C.gold, col: C.ink }); pointer(720, 400, 628, 372, seg(t, capT + .7, capT + .95), C.gold);
  // "like a beer": a little beer bottle pops up and clinks
  const bk = pop(t, capT + 1.0, .4); if (bk > 0) { c.save(); c.translate(250, 560); c.scale(bk, bk); c.rotate(-.18 + Math.sin(t * 6) * .05);
    c.fillStyle = '#8a4b14'; rr(-42, -40, 84, 200, 18); c.fill(); c.beginPath(); c.moveTo(-42, -30); c.quadraticCurveTo(-40, -120, -16, -150); c.lineTo(-16, -210); c.lineTo(16, -210); c.lineTo(16, -150); c.quadraticCurveTo(40, -120, 42, -30); c.fill();
    c.fillStyle = C.cream; rr(-42, 20, 84, 76, 6); c.fill(); c.fillStyle = '#c9ccd3'; rr(-22, -226, 44, 20, 5); c.fill(); c.restore(); }
}
function sFerm(t) {
  const a = S.ferm, b = L[6], zoom = 1 + .32 * io(seg(t, a + .2, a + 1.4)) - .32 * io(seg(t, b + 1.6, E.ferm));
  c.save(); c.translate(540, 1400); c.scale(zoom, zoom); c.translate(-540, -1400);
  const hit = t > b ? Math.sin((t - b) * 22) * 3 * (1 - seg(t, b, b + 1.6)) : 0;
  bottle({ ...P0, cap: 'crown', capY: hit, inside: () => {
    const eat = seg(t, a + 1.2, a + 5.0);
    CUBES.forEach((q, i) => sugar(q[0], q[1], 1 - cl(eat * 1.25 - i * .08), i));
    YST.forEach((q, i) => { const tg = CUBES[i % 3], k = io(seg(t, a + .5 + i * .12, a + 1.6 + i * .12)), back2 = io(seg(t, b, b + 1.2));
      const x = lerp(lerp(q[0], tg[0] + (i < 3 ? -52 : 52), k), q[0], back2), y = lerp(lerp(q[1], tg[1] - (i % 2) * 40, k), q[1], back2);
      yeast(x + Math.sin(t * 5 + i) * 3, y + Math.cos(t * 4 + i) * 3, 30, { mouth: eat > 0 && eat < 1 && k >= 1 ? .5 + .5 * Math.abs(Math.sin(t * 9 + i)) : .25 });
      // CO2 bubbles leave each yeast
      for (let n = 0; n < 7; n++) { const born = a + 1.5 + n * .62 + i * .1, life = t - born; if (life < 0) continue;
        const stop = -905 + (n % 3) * 26, yy = Math.max(stop, y - 40 - life * 230), px = x + Math.sin(life * 3 + n) * 18 + (rnd(n * 9 + i) - .5) * 60;
        const dis = t > b ? seg(t, b + .7 + rnd(n + i) * .6, b + 1.5 + rnd(n + i) * .6) : 0, xx = yy < -500 ? px * lerp(1, .22, cl((-500 - yy) / 290)) : px;
        bubble(xx, yy, (9 + rnd(n * 3 + i) * 8) * (1 - dis), 1 - dis); } });
    if (t > b + 1.3) fizz(t, 16, seg(t, b + 1.3, b + 2.4) * .0 );
  } });
  c.restore();
  chip('CO₂', 835, 760, pop(t, a + 3.4), { bg: C.gold, col: C.ink, size: 56 }); pointer(775, 790, 640, 900, seg(t, a + 3.6, a + 3.9), C.goldS);
  chip(TX.dissolved, 540, 330 + 0, pop(t, b + 1.5), { bg: C.cream, col: C.burg, size: 46 });
}
function gauge(x, y, r, v, t, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k);
  c.shadowColor = 'rgba(0,0,0,.4)'; c.shadowBlur = 30; c.fillStyle = C.cream; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.shadowColor = 'transparent';
  c.lineWidth = 16; c.strokeStyle = '#b9b0a8'; c.stroke(); const A0 = Math.PI * .75, A1 = Math.PI * 2.25, an = (b) => lerp(A0, A1, b / 8);
  c.lineWidth = 22; c.lineCap = 'butt'; c.strokeStyle = '#7fb069'; c.beginPath(); c.arc(0, 0, r - 40, an(0), an(3)); c.stroke();
  c.strokeStyle = C.gold; c.beginPath(); c.arc(0, 0, r - 40, an(3), an(5)); c.stroke(); c.strokeStyle = '#d7263d'; c.beginPath(); c.arc(0, 0, r - 40, an(5), an(8)); c.stroke();
  for (let b = 0; b <= 8; b++) { const q = an(b); c.strokeStyle = C.ink; c.lineWidth = 6; c.beginPath(); c.moveTo(Math.cos(q) * (r - 64), Math.sin(q) * (r - 64)); c.lineTo(Math.cos(q) * (r - 22), Math.sin(q) * (r - 22)); c.stroke();
    if (b % 2 === 0) txt(String(b), Math.cos(q) * (r - 92), Math.sin(q) * (r - 92), 34, { w: 800 }); }
  const q = an(v) + Math.sin(t * 40) * .012 * (v > 5 ? 1 : 0); c.strokeStyle = C.burg; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(-Math.cos(q) * 24, -Math.sin(q) * 24); c.lineTo(Math.cos(q) * (r - 70), Math.sin(q) * (r - 70)); c.stroke();
  c.fillStyle = C.burg; c.beginPath(); c.arc(0, 0, 20, 0, 7); c.fill(); txt('bar', 0, r * .52, 38, { w: 700, col: '#7a6a70' }); c.restore(); }
function sPress(t) {
  const a = S.press, mv = io(seg(t, a, a + .6)) - io(seg(t, E.press - .5, E.press)), v = 6 * out(seg(t, a + .5, a + 2.0));
  const strain = seg(t, a + 1.2, a + 2.2) * (1 - seg(t, E.press - .5, E.press));
  bottle({ ...P0, x: lerp(540, 330, mv), s: lerp(1, .86, mv), bulge: strain * (.035 + .012 * Math.sin(t * 18)), cap: 'crown', inside: () => { YST.forEach((q, i) => yeast(q[0], q[1] + Math.sin(t * 2 + i) * 4, 30)); } });
  if (strain > 0) { c.save(); c.globalAlpha = strain; c.strokeStyle = C.goldS; c.lineWidth = 7; c.lineCap = 'round'; for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) { const yy = 880 + i * 150, xx = 330 + sd * (178 + 12 * Math.sin(t * 12 + i));
    c.beginPath(); c.moveTo(xx, yy); c.lineTo(xx + sd * 34, yy); c.stroke(); } c.restore(); }
  gauge(770, 760, 230, v, t, mv);
  const n = Math.round(v); c.save(); c.globalAlpha = mv; txt(`${n} bar`, 770, 1085, 120, { serif: true, w: 800, col: C.goldS }); c.restore();
  // car tyre for scale
  const ty = pop(t, L[7] + 2.3, .4) * mv; if (ty > 0) { c.save(); c.translate(770, 1300); c.scale(ty, ty); c.rotate(t * .8);
    c.fillStyle = '#26262b'; c.beginPath(); c.arc(0, 0, 92, 0, 7); c.fill(); c.fillStyle = '#c9ccd3'; c.beginPath(); c.arc(0, 0, 52, 0, 7); c.fill();
    c.strokeStyle = '#26262b'; c.lineWidth = 8; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(i * 1.2566) * 50, Math.sin(i * 1.2566) * 50); c.stroke(); } c.restore();
    chip(TX.tyre, 770, 1420, ty, { size: 38, bg: C.cream, col: C.ink }); }
}
function ring(x, y, r, k, col) { c.lineWidth = 22; c.lineCap = 'round'; c.strokeStyle = 'rgba(251,247,241,.15)'; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke();
  c.strokeStyle = col; c.beginPath(); c.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + k * Math.PI * 2); c.stroke(); }
function sLees(t) {
  const a = S.lees, k = io(seg(t, a, a + 1.0));
  // the bottle lies down among its neighbours
  for (let i = 0; i < 4; i++) { const n = pop(t, a + .7 + i * .12, .4); if (n > 0) { c.save(); c.globalAlpha = Math.min(1, n) * .55;
    bottle({ x: 540 + (i % 2 ? 40 : -40), y: 1060 + (i < 2 ? -215 : 215), s: .62, rot: (i % 2 ? -1 : 1) * Math.PI / 2, cap: 'crown', noShadow: 1, solid: .65 }); c.restore(); } }
  const sl = seg(t, a + 2.0, E.lees);
  bottle({ x: 540, y: lerp(885, 1060, k), s: lerp(1, .78, k), rot: k * Math.PI / 2, cap: 'crown', noShadow: k > .2, inside: () => {
    YST.forEach((q, i) => { const d = cl(sl * 1.6 - i * .1), x = lerp(q[0], 96 + (i % 2) * 22, io(d)), y = lerp(q[1], -90 - i * 62, io(d));
      yeast(x, y, 30, { sleep: sl > .05 && d < .5, dead: d >= .5 ? 1 : 0, rot: -Math.PI / 2 * k }); }); } });
  // the months go by
  const m1 = seg(t, L[8] + 2.0, L[8] + 3.6), m2 = seg(t, L[8] + 4.0, L[8] + 5.3), months = Math.round(lerp(lerp(0, 15, out(m1)), 36, io(m2)));
  const ck = pop(t, a + 1.0, .4); if (ck > 0) { c.save(); c.translate(540, 500); c.scale(ck, ck); ring(0, 0, 170, months / 36, m2 > 0 ? C.goldS : C.cream);
    txt(String(months), 0, -14, 150, { serif: true, w: 800, col: C.cream }); txt(TX.months, 0, 84, 42, { w: 700, col: C.goldS }); c.restore(); }
  chip(TX.nv, 172, 500, pop(t, L[8] + 3.5), { size: 34, bg: C.cream, col: C.ink });
  chip(TX.vintage, 898, 500, pop(t, L[8] + 5.2), { size: 34, bg: C.gold, col: C.ink });
  for (let i = 0; i < 3; i++) { const z = ((t * .5 + i * .33) % 1); if (sl > .05 && sl < .6) { c.save(); c.globalAlpha = (1 - z) * .9; txt('z', 660 + z * 60 + i * 20, 950 - z * 120, 40 + i * 14, { w: 800, col: C.cream }); c.restore(); } }
}
function sRiddle(t) {
  const a = S.riddle, b = L[10], end = b + 5.0, steps = 8, g = seg(t, b + .3, end), st = Math.min(steps, Math.floor(g * steps)), fr = cl((g * steps - st) * 2.2);
  const prog = (st + io(fr)) / steps, rot = Math.PI / 2 + prog * (Math.PI / 2) * .96, twist = Math.sin(fr * Math.PI) * (g < 1 ? 1 : 0);
  // the riddling rack: a slanted board with a hole
  const rk = io(seg(t, b - .2, b + .5)); if (rk > 0) { c.save(); c.globalAlpha = rk; c.translate(540, 1010);
    c.fillStyle = '#7a4a22'; c.strokeStyle = '#4e2c10'; c.lineWidth = 8; c.beginPath(); c.moveTo(-60, -520); c.lineTo(60, -520); c.lineTo(330, 520); c.lineTo(210, 520); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(60, -520); c.lineTo(-60, -520); c.lineTo(-330, 520); c.lineTo(-210, 520); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#4e2c10'; rr(-190, 180, 380, 30, 10); c.fill(); c.restore(); }
  const zoom = lerp(.78, .7, rk);
  bottle({ x: 540, y: lerp(1060, 960, rk), s: zoom, rot, cap: 'crown', noShadow: 1, inside: () => {
    // sediment: dead yeast along the lower side, then sliding to the neck
    const sl = io(seg(prog, .05, 1));
    for (let i = 0; i < 46; i++) { const y0 = -60 - rnd(i) * 520, x0 = 118 + rnd(i * 3) * 14, y1 = -975 + rnd(i * 5) * 150 * (1 - 0), x1 = (rnd(i * 7) - .5) * 70 * (.4 + (y1 + 975) / 300);
      const d = cl(sl * 1.5 - rnd(i * 11) * .5), x = lerp(x0, x1, io(d)), y = lerp(y0, y1, io(d)); c.fillStyle = i % 3 ? '#8d8279' : '#b3a79c'; c.beginPath(); c.arc(x, y, 7 + rnd(i * 2) * 6, 0, 7); c.fill(); }
    YST.forEach((q, i) => { const d = cl(sl * 1.4 - i * .06); yeast(lerp(96 + (i % 2) * 22, (i % 3 - 1) * 16, io(d)), lerp(-90 - i * 62, -960 + i * 22, io(d)), 26, { dead: 1, rot: -rot }); }); } });
  // quarter-turn arrows and the day counter
  if (twist > .05) { c.save(); c.globalAlpha = twist; c.translate(540, 960); c.strokeStyle = C.goldS; c.lineWidth = 12; c.lineCap = 'round';
    c.beginPath(); c.arc(0, 0, 330, -.5 + prog, .25 + prog); c.stroke(); const q = .25 + prog; c.fillStyle = C.goldS; c.beginPath(); c.moveTo(Math.cos(q) * 330 + 26, Math.sin(q) * 330); c.lineTo(Math.cos(q) * 330 - 26, Math.sin(q) * 330 - 6); c.lineTo(Math.cos(q) * 330 - 6, Math.sin(q) * 330 + 34); c.fill(); c.restore(); }
  chip(TX.deposit, 800, 760, pop(t, a + .7) * (1 - seg(t, b - .3, b)), { bg: C.cream, col: C.ink }); pointer(760, 800, 640, 1040, seg(t, a + .9, a + 1.2) * (1 - seg(t, b - .3, b)), C.cream);
  chip(`${TX.day} ${Math.min(steps, st + 1) * 1}`, 250, 470, pop(t, b + .4), { bg: C.gold, col: C.ink, size: 50 });
  chip(TX.riddling, 800, 470, pop(t, b + 1.4), { bg: C.cream, col: C.burg, size: 46 });
}
function sDisg(t) {
  const a = S.disg, flipT = a + 2.15, popT = a + 3.75;
  const dip = io(seg(t, a + .1, a + .7)) - io(seg(t, flipT - .35, flipT)), fl = io(seg(t, flipT, flipT + .7));
  const ice = seg(t, a + .7, a + 1.7), gone = t > popT, shake = gone ? Math.sin((t - popT) * 50) * 12 * (1 - seg(t, popT, popT + .5)) : 0;
  const by = lerp(lerp(960, 1010, dip), 885, fl), rot = Math.PI * (1 + fl), s = lerp(.7, 1, fl);
  // icy bath
  const bk = io(seg(t, a, a + .4)) * (1 - seg(t, flipT + .2, flipT + .7)); const drawBath = (front) => { if (bk <= 0) return; c.save(); c.globalAlpha = bk; c.translate(540, 1330);
    if (!front) { rr(-260, -70, 520, 190, 30); c.fillStyle = '#35566b'; c.fill(); }
    else { rr(-260, -20, 520, 140, 30); c.fillStyle = 'rgba(160,215,245,.82)'; c.fill(); c.strokeStyle = '#dff3ff'; c.lineWidth = 8; rr(-260, -70, 520, 190, 30); c.stroke();
      for (let i = 0; i < 6; i++) { c.save(); c.translate(-200 + i * 80, 20 + Math.sin(t * 2 + i) * 6 + (i % 2) * 40); c.rotate(i + t * .2); rr(-20, -20, 40, 40, 8); c.fillStyle = 'rgba(255,255,255,.75)'; c.fill(); c.restore(); } }
    c.restore(); };
  drawBath(false);
  c.save(); c.translate(shake, 0);
  bottle({ x: 540, y: by, s, rot, cap: gone ? 'none' : 'crown', noShadow: fl < .9, ice: gone ? 0 : ice, inside: () => {
    if (!gone) { for (let i = 0; i < 46; i++) { c.fillStyle = i % 3 ? '#8d8279' : '#b3a79c'; c.beginPath(); c.arc((rnd(i * 7) - .5) * 60, -975 + rnd(i * 5) * 110, 7 + rnd(i * 2) * 6, 0, 7); c.fill(); }
      YST.forEach((q, i) => yeast((i % 3 - 1) * 16, -960 + i * 22, 26, { dead: 1, rot: -rot })); }
    else fizz(t, 22, seg(t, popT, popT + .5), 5);
    if (!gone && fl > .9) fizz(t, 10, .6, 9); } });
  c.restore(); drawBath(true);
  chip('−27 °C', 830, 1200, pop(t, a + .8) * bk, { bg: '#dff3ff', col: '#12384d', size: 54 });
  // the plug of ice flies out
  if (gone) { const u = t - popT, py = 885 - 515 - 40 - u * 1500 + u * u * 500, a2 = 1 - seg(u, .7, 1.1); c.save(); c.globalAlpha = a2; c.translate(540 + u * 120, py); c.rotate(u * 6);
    rr(-34, -52, 68, 104, 16); c.fillStyle = '#cfeaf8'; c.fill(); c.strokeStyle = '#8dc4e0'; c.lineWidth = 6; c.stroke(); for (let i = 0; i < 6; i++) { c.fillStyle = '#8d8279'; c.beginPath(); c.arc((rnd(i) - .5) * 40, (rnd(i * 3) - .5) * 70, 7, 0, 7); c.fill(); }
    c.fillStyle = '#c9ccd3'; rr(-44, -70, 88, 22, 6); c.fill(); c.restore();
    for (let i = 0; i < 26; i++) { const an = -Math.PI / 2 + (rnd(i) - .5) * 1.5, sp = 500 + rnd(i * 3) * 900, x = 540 + Math.cos(an) * sp * u, y = 330 + Math.sin(an) * sp * u + 700 * u * u; bubble(x, y, 6 + rnd(i * 5) * 12, 1 - seg(u, .3, .9)); }
    const st = pop(t, popT, .25) * (1 - seg(u, .7, 1.0)); if (st > 0) { c.save(); c.translate(790, 420); c.scale(st, st); c.rotate(.12); c.fillStyle = C.gold; c.beginPath();
      for (let i = 0; i < 20; i++) { const r = i % 2 ? 100 : 170, q = i / 20 * 6.2832; c.lineTo(Math.cos(q) * r, Math.sin(q) * r); } c.closePath(); c.fill(); txt('POP!', 0, 4, 64, { w: 800, col: C.ink }); c.restore(); } }
  goat(IMG.cheers, 215, 1230, 300, pop(t, popT + .2, .4) * (1 - seg(t, E.disg - .3, E.disg)), Math.sin(t * 5) * .06);
  chip(TX.disg, 250, 520, pop(t, popT + .5), { bg: C.cream, col: C.burg, size: 46 });
}
function sDose(t) {
  const a = S.dose, b = L[13];
  // dropper
  const dk = io(seg(t, a + .1, a + .6)) - io(seg(t, a + 2.6, a + 3.1)); if (dk > 0) { c.save(); c.translate(540, lerp(-260, 250, dk));
    c.fillStyle = C.burg; c.beginPath(); c.ellipse(0, -150, 46, 70, 0, 0, 7); c.fill(); rr(-20, -100, 40, 200, 10); c.fillStyle = 'rgba(255,255,255,.75)'; c.fill(); c.strokeStyle = '#b9b0a8'; c.lineWidth = 5; c.stroke();
    c.fillStyle = '#c8922e'; rr(-15, -20, 30, 115, 8); c.fill(); c.restore();
    for (let i = 0; i < 3; i++) { const u = seg(t, a + .8 + i * .5, a + 1.25 + i * .5); if (u > 0 && u < 1) { c.fillStyle = '#c8922e'; c.beginPath(); c.arc(540, lerp(360, 470, u * u), 13, 0, 7); c.fill(); } } }
  const cork = seg(t, b + .05, b + .4), cage = seg(t, b + .8, b + 1.2), foil = seg(t, b + 1.6, b + 2.1), fin = io(seg(t, b + 1.9, b + 2.6));
  const sq = cork > 0 && cork < 1 ? Math.sin(cork * Math.PI) * .03 : 0;
  bottle({ ...P0, bulge: -sq, cap: t > b ? 'cork' : 'none', capY: lerp(-460, 0, cork * cork), cage, foil: foil ? back(foil) : 0, solid: fin, label: seg(t, b + 2.0, b + 2.4), inside: () => fizz(t, 26, 1, 5) });
  // sweetness slider
  const sk = pop(t, a + .9, .4) * (1 - seg(t, b - .3, b)); if (sk > 0) { c.save(); c.translate(540, 1470 - 1470 + 300 * 0 + 1470); c.restore();
    c.save(); c.translate(860, 760); c.scale(sk, sk); rr(-14, -260, 28, 520, 14); const g = c.createLinearGradient(0, -260, 0, 260); g.addColorStop(0, '#f7ecc9'); g.addColorStop(1, '#c8922e'); c.fillStyle = g; c.fill();
    const kn = lerp(200, -190, io(seg(t, a + 1.4, a + 2.9))) + (t < a + 1.4 ? 0 : 0); c.fillStyle = C.burg; c.beginPath(); c.arc(0, kn, 34, 0, 7); c.fill(); c.strokeStyle = C.cream; c.lineWidth = 7; c.stroke();
    txt(TX.brut, 0, -318, 46, { w: 700, col: C.cream }); txt(TX.sweet, 0, 318, 46, { w: 700, col: C.goldS }); c.restore(); }
  chip(TX.cork, 240, 430, pop(t, b + .4) * (1 - seg(t, b + .9, b + 1.1)), {}); chip(TX.cage, 240, 430, pop(t, b + 1.1) * (1 - seg(t, b + 2.0, b + 2.2)), {});
  goat(IMG.cheers, 880, 1200, 300, pop(t, b + 2.2, .4), Math.sin(t * 4) * .05);
  if (fin > 0) for (let i = 0; i < 10; i++) { const q = i / 10 * 6.283 + t, r = 300 + Math.sin(t * 4 + i) * 30; c.save(); c.globalAlpha = fin * (.5 + .5 * Math.sin(t * 6 + i)); c.translate(540 + Math.cos(q) * r, 880 + Math.sin(q) * r * 1.5);
    c.fillStyle = C.gold; c.beginPath(); for (let j = 0; j < 8; j++) { const rr2 = j % 2 ? 6 : 22, an = j / 8 * 6.283; c.lineTo(Math.cos(an) * rr2, Math.sin(an) * rr2); } c.fill(); c.restore(); }
}
/* The name of the method, and the reminder that other sparkling wines get their bubbles differently (Prosecco: in a closed tank). */
function sMethod(t) {
  const a = S.method, b = TL.lines.filter((l) => l.scene === 'method')[1].t, mv = io(seg(t, b - .1, b + .7));
  bottle({ x: lerp(540, 285, mv), y: lerp(885, 1010, mv), s: lerp(1, .68, mv), solid: 1, label: 1, cap: 'cork', cage: 1, foil: 1 });
  chip(TX.method, lerp(540, 285, mv), lerp(330, 520, mv), pop(t, a + .15, .4), { bg: C.gold, col: C.ink, size: lerp(64, 40, mv) });
  chip(TX.must, 540, 1380, pop(t, a + 1.7, .35) * (1 - mv), { size: 46 });
  // the closed tank where Prosecco gets its bubbles
  const k = out(seg(t, b + .1, b + .9)); if (k > 0) { c.save(); c.translate(lerp(1400, 775, k), 960);
    const hg = c.createRadialGradient(0, -40, 60, 0, -40, 520); hg.addColorStop(0, 'rgba(255,214,120,.20)'); hg.addColorStop(1, 'rgba(255,214,120,0)'); c.fillStyle = hg; c.fillRect(-520, -560, 1040, 1040);
    c.fillStyle = '#6d7480'; for (const x of [-120, 120]) { rr(x - 14, 300, 28, 120, 8); c.fill(); }
    const tg = c.createLinearGradient(-190, 0, 190, 0); tg.addColorStop(0, '#7e8694'); tg.addColorStop(.3, '#e3e7ec'); tg.addColorStop(.6, '#aab1bc'); tg.addColorStop(1, '#6a7280');
    rr(-190, -360, 380, 690, 110); c.fillStyle = tg; c.fill(); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 3; c.stroke();
    c.strokeStyle = 'rgba(60,66,77,.5)'; c.lineWidth = 4; for (const y of [-200, 180]) { c.beginPath(); c.moveTo(-188, y); c.lineTo(188, y); c.stroke(); }
    rr(-34, -410, 68, 60, 14); c.fillStyle = '#5c6470'; c.fill(); rr(-60, -428, 120, 22, 8); c.fill();
    c.save(); c.beginPath(); c.arc(0, -20, 118, 0, 7); c.clip(); const wg = c.createLinearGradient(0, -140, 0, 100); wg.addColorStop(0, '#fbeeb0'); wg.addColorStop(1, C.wine2); c.fillStyle = wg; c.fillRect(-130, -150, 260, 260);
    for (let i = 0; i < 22; i++) { const sp = 90 + rnd(i) * 150, y = 100 - ((t * sp + rnd(i * 3) * 240) % 240), x = (rnd(i * 7) - .5) * 220 + Math.sin(t * 3 + i) * 6; bubble(x, y, 5 + rnd(i * 5) * 9, .9); } c.restore();
    c.strokeStyle = '#4b5260'; c.lineWidth = 16; c.beginPath(); c.arc(0, -20, 118, 0, 7); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 3; c.beginPath(); c.arc(0, -20, 127, 0, 7); c.stroke();
    for (let i = 0; i < 8; i++) { const q = i / 8 * 6.283; c.fillStyle = '#353b46'; c.beginPath(); c.arc(Math.cos(q) * 118, -20 + Math.sin(q) * 118, 6, 0, 7); c.fill(); }
    c.restore(); }
  chip(TX.prosecco, 775, 520, pop(t, b + .9, .35), { bg: C.gold, col: C.ink, size: 46 });
  chip(TX.tank, 775, 1430 - 60, pop(t, b + 2.2, .35), { size: 38 });
  chip(TX.inbottle, 285, 1430 - 60, pop(t, b + 1.6, .35), { size: 38 });
}
function sAsk(t) {
  const a = S.ask, u = t - a, cm0 = 0, cm = TL.lines.find((l, i) => l.scene === 'ask' && i > TL.lines.findIndex((x) => x.scene === 'ask')); bgDay();
  for (let i = 0; i < 30; i++) { const sp = 120 + rnd(i) * 220, y = 1700 - ((t * sp + rnd(i * 3) * 1600) % 1600), x = rnd(i * 7) * W + Math.sin(t * 1.4 + i) * 22; bubble(x, y, 5 + rnd(i * 5) * 13, .35); }
  const k = pop(t, a + .05, .4); c.save(); c.translate(540, 640); c.scale(k, k); c.rotate(-.03);
  fitTxt(TX.ask1, 0, -100, 180, 960, { serif: true, w: 800, col: C.cream }); fitTxt(TX.ask2, 0, 100, 180, 960, { serif: true, w: 800, col: C.goldS }); c.restore();
  goat(IMG.cheers, 540, 1150, 400, pop(t, a + .4, .45), Math.sin(t * 3) * .04);
  if (cm) { const ck = pop(t, cm.t, .35); chip(TX.comment, 540, 1500 + Math.sin(t * 6) * 6, ck, { bg: C.gold, col: C.ink, size: 58 });
    if (ck > 0) for (let i = 0; i < 3; i++) { const z = ((t - cm.t) * .9 + i * .33) % 1; c.save(); c.globalAlpha = (1 - z) * .9; c.translate(330 + i * 210, 1400 - z * 160); c.scale(.6 + z * .5, .6 + z * .5);
      rr(-46, -34, 92, 62, 20); c.fillStyle = C.cream; c.fill(); c.beginPath(); c.moveTo(-20, 26); c.lineTo(-30, 52); c.lineTo(6, 26); c.fill(); c.fillStyle = C.burg; for (const d of [-22, 0, 22]) { c.beginPath(); c.arc(d, -3, 6, 0, 7); c.fill(); } c.restore(); } }
}
function badge(x, y, k, small, big, play) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); rr(-215, -62, 430, 124, 22); c.fillStyle = '#0d0d10'; c.fill(); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 3; c.stroke();
  c.fillStyle = C.cream; if (play) { c.beginPath(); c.moveTo(-170, -34); c.lineTo(-116, 0); c.lineTo(-170, 34); c.closePath(); c.fill(); } else { rr(-172, -40, 50, 80, 10); c.fill(); c.fillStyle = '#0d0d10'; rr(-165, -30, 36, 54, 4); c.fill(); }
  txt(small, -92, -22, 27, { al: 'left', w: 500, col: C.cream }); txt(big, -92, 20, 44, { al: 'left', w: 700, col: C.cream }); c.restore(); }
function doorIcon(n, col) { c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 9; c.lineCap = 'round'; c.lineJoin = 'round';
  if (!n) { c.beginPath(); c.arc(0, -8, 34, 0, 7); c.stroke(); c.beginPath(); c.moveTo(-18, 22); c.lineTo(-26, 58); c.lineTo(0, 44); c.lineTo(26, 58); c.lineTo(18, 22); c.stroke(); c.beginPath(); c.moveTo(-13, -8); c.lineTo(-3, 3); c.lineTo(15, -19); c.stroke(); }
  else { c.beginPath(); c.moveTo(-30, -44); c.quadraticCurveTo(-36, 16, 0, 20); c.quadraticCurveTo(36, 16, 30, -44); c.closePath(); c.stroke(); c.beginPath(); c.moveTo(0, 20); c.lineTo(0, 54); c.moveTo(-22, 56); c.lineTo(22, 56); c.stroke(); c.globalAlpha = .55; c.beginPath(); c.moveTo(-27, -14); c.quadraticCurveTo(-26, 14, 0, 16); c.quadraticCurveTo(26, 14, 27, -14); c.closePath(); c.fill(); c.globalAlpha = 1; } }
/* The ending is four calm screens, one idea each: the brand, what you can do there (exam training, then learning about wine), where to find it. */
function sEnd(t) {
  const a = S.end, u = t - a, l = TL.lines.find((x) => x.scene === 'end'), T1 = l.t + l.d * .2, T2 = l.t + l.d * .58, T3 = l.t + l.d + .15;
  const g = c.createRadialGradient(540, 700, 80, 540, 900, 1500); g.addColorStop(0, '#a3264f'); g.addColorStop(.45, '#7a1838'); g.addColorStop(1, '#2c0917'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 26; i++) { const sp = 90 + rnd(i) * 160, y = H + 60 - ((u * sp + rnd(i * 3) * 2200) % 2100), x = rnd(i * 7) * W + Math.sin(u * 1.5 + i) * 26; bubble(x, y, 8 + rnd(i * 5) * 22, .32); }
  const im = IMG.logo, wm = IMG.wm;
  const logo = (x, y, w, k) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.rotate(Math.sin(u * 2.4) * .025); c.fillStyle = 'rgba(251,247,241,.96)'; c.beginPath(); c.arc(0, w * .02, w * .64, 0, 7); c.fill();
    c.drawImage(im, -w / 2, -w / 2 * im.height / im.width + 6, w, w * im.height / im.width); c.restore(); };
  const word = (y, ww, k) => { if (k <= 0) return; c.save(); c.translate(540, y); c.scale(k, k); c.drawImage(wm, -ww / 2, -ww / 2 * wm.height / wm.width, ww, ww * wm.height / wm.width); c.restore(); };
  if (t < T1) { logo(540, 660, 560, pop(t, a + .05, .5)); word(1220, 760, pop(t, a + .35, .4)); return; }
  if (t < T3) { const n = t < T2 ? 0 : 1, t0 = n ? T2 : T1, k = pop(t, t0, .4), bg = n ? C.gold : C.cream, col = n ? C.ink : C.burg;
    logo(540, 330, 190, 1);
    c.save(); c.translate(540, 900); c.scale(k, k); c.rotate((n ? 1 : -1) * .012); c.shadowColor = 'rgba(0,0,0,.35)'; c.shadowBlur = 40; c.shadowOffsetY = 16; rr(-440, -330, 880, 660, 56); c.fillStyle = bg; c.fill(); c.shadowColor = 'transparent';
    c.save(); c.translate(0, -170); c.scale(2.3, 2.3); doorIcon(n, col); c.restore();
    fitTxt(n ? TX.door2 : TX.door1, 0, 70, 96, 780, { serif: true, w: 800, col }); fitTxt(n ? TX.door2s : TX.door1s, 0, 190, 56, 780, { w: 500, col }); c.restore();
    for (let d = 0; d < 2; d++) { c.fillStyle = d === n ? C.cream : 'rgba(251,247,241,.35)'; c.beginPath(); c.arc(520 + d * 40, 1330, 10, 0, 7); c.fill(); }
    return; }
  logo(540, 470, 330, pop(t, T3, .4)); word(830, 520, pop(t, T3 + .1, .4));
  const uk = pop(t, T3 + .25, .4), pu = 1 + .025 * Math.sin(u * 5); c.save(); c.translate(540, 1110); c.scale(uk * pu, uk * pu); rr(-420, -72, 840, 144, 72); c.fillStyle = C.cream; c.fill(); fitTxt(TX.url, 0, 5, 70, 760, { w: 800, col: C.burg }); c.restore();
  badge(310, 1330, pop(t, T3 + .5, .4), TX.soon, 'App Store', false); badge(770, 1330, pop(t, T3 + .65, .4), TX.soon, 'Google Play', true);
}

/* ---------- frame ---------- */
const SC = { hook: sHook, base: sBase, tirage: sTirage, ferm: sFerm, press: sPress, lees: sLees, riddle: sRiddle, disg: sDisg, dose: sDose, method: sMethod, ask: sAsk, end: sEnd };
function sceneAt(t) { let s = ORDER[0]; for (const n of ORDER) if (t >= S[n]) s = n; return s; }
window.draw = function (t) {
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); NOW = t;
  const s = sceneAt(t), dark = io(seg(t, S.ferm - .25, S.ferm + .9)) - io(seg(t, S.dose - .2, S.dose + .5));
  if (s !== 'ask' && s !== 'end') { bgDay(); bgCellar(t, dark); }
  SC[s](t);
  if (s !== 'end') brand(true, 1);
  captions(t);
  const fin = seg(t, 0, .35); if (fin < 1) { c.fillStyle = `rgba(28,6,16,${1 - fin})`; c.fillRect(0, 0, W, H); }
};
window.ready = (async () => {
  const load = (k, src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => { IMG[k] = i; ok(); }; i.onerror = () => no(new Error(src)); i.src = src; });
  await Promise.all([load('logo', 'img/logo-emblem.webp'), load('wm', 'img/wordmark-light.webp'), load('think', 'img/goat-think.webp'), load('cheers', 'img/goat-cheers.webp'), load('toast', 'img/photos/wine-glasses-toast-sylvester-happy-new-year-sparkling-wine-pixabay-6897648.webp'),
    ]);
  await Promise.all(['600 40px Fraunces', '800 40px Fraunces', '500 40px "DM Sans"', '700 40px "DM Sans"', '800 40px "DM Sans"'].map((f) => document.fonts.load(f, 'Aą' + JSON.stringify(window.TX) + window.TL.lines.map((l) => l.text).join(' '))));
  return true;
})();
