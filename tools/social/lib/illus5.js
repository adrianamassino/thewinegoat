// Explainer diagrams for voiceover reels (batch 04b+): every step the voice explains gets a matching, animated visual.
// Animation hooks understood by templates/reel-viral.html:
//   data-at="s2"      element fades/slides in when sentence 2 of the scene starts ('e1' = sentence 1 ends, 'v' =
//                     after the voice, 's2+0.5' offsets; plain seconds also work) — build.js resolves them per scene
//   data-draw="s1"    an SVG stroke with pathLength="1" draws itself from that moment (data-dur = seconds, default 0.9)
//   data-shrink="s3"  an SVG group shrinks/wrinkles slightly from that moment (used for drying berries)
// Every diagram sits on a white card so it reads on cream, burgundy or course-coloured backgrounds.
'use strict';

let N = 0;
const uid = (p) => `${p}5${++N}`;
const svg = (vb, w, inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${w}" style="display:block;overflow:visible">${inner}</svg>`;
const lin = (id, stops, x1 = 0, y1 = 0, x2 = 1, y2 = 0) => `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`;
const rad = (id, stops, cx = 0.5, cy = 0.5, r = 0.5, fx = cx, fy = cy) => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}" fx="${fx}" fy="${fy}">${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</radialGradient>`;
const blur = (id, sd) => `<filter id="${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${sd}"/></filter>`;
const at = (a) => (a == null ? '' : ` data-at="${a}"`);
const draw = (a, dur) => (a == null ? '' : ` data-draw="${a}"${dur ? ` data-dur="${dur}"` : ''} pathLength="1"`);
const T = (x, y, txt, { size = 30, weight = 800, fill = '#2a1b20', anchor = 'middle', family = 'var(--sans)', italic = false, ls = 0 } = {}) =>
  `<text x="${x}" y="${y}" style="font-family:${family}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}"${italic ? ' font-style="italic"' : ''}${ls ? ` letter-spacing="${ls}"` : ''}>${txt}</text>`;
const SERIF = 'var(--serif)'; // CSS variable (style attribute) so localized font stacks apply to diagram text too
const BURG = '#7a1430', INK = '#2a1b20', MUTED = '#6b5a60', GOLD = '#c8962a';

// white card wrapper (HTML) around an SVG
const card = (inner, { w = 900, pad = 28, mt = 26 } = {}) => `<div style="width:${w}px;margin:${mt}px auto 0;background:#fffdf9;border-radius:34px;padding:${pad}px;box-shadow:0 18px 44px rgba(40,10,20,.22);box-sizing:border-box">${inner}</div>`;

// arrow (straight) with head; draws itself
const arrow = (x1, y1, x2, y2, { col = BURG, w = 5, a = null } = {}) => {
  const ang = Math.atan2(y2 - y1, x2 - x1), h = 16;
  const hx1 = x2 - h * Math.cos(ang - 0.45), hy1 = y2 - h * Math.sin(ang - 0.45);
  const hx2 = x2 - h * Math.cos(ang + 0.45), hy2 = y2 - h * Math.sin(ang + 0.45);
  return `<g${at(a)}><path d="M${x1} ${y1} L${x2} ${y2}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" fill="none"/><path d="M${hx1.toFixed(1)} ${hy1.toFixed(1)} L${x2} ${y2} L${hx2.toFixed(1)} ${hy2.toFixed(1)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g>`;
};

/* one grape berry (white grape: green-gold), optional state: 'fresh' | 'ripe' | 'shrivel' | 'botrytis' | 'frozen' */
function berry(cx, cy, r, state = 'fresh') {
  const g = uid('b');
  const col = { fresh: ['#e9f0b0', '#b8c860', '#6f8a2a'], ripe: ['#f6e7a0', '#d8b450', '#8a6a1a'], shrivel: ['#e8c47a', '#b88830', '#6a4a12'],
    botrytis: ['#e2c890', '#a8844a', '#5a4020'], frozen: ['#f4f8ec', '#c8d8b0', '#7f9670'] }[state];
  let body;
  if (state === 'shrivel' || state === 'botrytis') {
    const pts = []; const n = 18;
    for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; const rr = r * (0.86 + (i % 2 ? -0.07 : 0.05)); pts.push(`${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * 1.05 * Math.sin(a)).toFixed(1)}`); }
    body = `<polygon points="${pts.join(' ')}" fill="url(#${g})" stroke="${col[2]}" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M${cx - r * 0.5} ${cy - r * 0.2} q${r * 0.25} ${r * 0.18} ${r * 0.5} 0 M${cx - r * 0.35} ${cy + r * 0.3} q${r * 0.3} -${r * 0.15} ${r * 0.6} 0" stroke="${col[2]}" stroke-width="2" fill="none" opacity=".6"/>`;
  } else {
    body = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${g})" stroke="${col[2]}" stroke-width="1.2" stroke-opacity=".6"/>`;
  }
  const shine = `<ellipse cx="${cx - r * 0.35}" cy="${cy - r * 0.4}" rx="${r * 0.22}" ry="${r * 0.13}" fill="#fff" opacity="${state === 'shrivel' || state === 'botrytis' ? 0.35 : 0.8}" transform="rotate(-30 ${cx - r * 0.35} ${cy - r * 0.4})"/>`;
  const frost = state === 'frozen' ? `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#ffffff" stroke-width="${r * 0.16}" stroke-opacity=".75" stroke-dasharray="${r * 0.3} ${r * 0.12}"/>` : '';
  return `<defs>${rad(g, [[0, col[0]], [0.65, col[1]], [1, col[2]]], 0.38, 0.35, 0.7)}</defs>${body}${shine}${frost}`;
}

/* small bunch of white grapes built from berries */
function bunch(cx, top, r = 16, state = 'fresh', seed = 3) {
  const rows = [5, 6, 5, 4, 3, 2, 1];
  let out = `<path d="M${cx} ${top - 30} q6 18 0 32" stroke="#6a4a20" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  let y = top + r;
  rows.forEach((n, i) => {
    for (let k = 0; k < n; k++) { const x = cx + (k - (n - 1) / 2) * r * 1.75 + ((seed * (i + 1) * (k + 2)) % 5 - 2); out += berry(x, y, r, state); }
    y += r * 1.5;
  });
  return out;
}

/* ===================== SWEET WINES ===================== */

// Noble rot conditions: two panels, misty morning by a river, then a warm dry afternoon
function noblerotConditions(w = 900) {
  const panel = (x, morning) => {
    const sky = uid('sk');
    return `<g transform="translate(${x} 0)">
      <defs>${lin(sky, morning ? [[0, '#dfe6ea'], [1, '#f4f2ec']] : [[0, '#ffd98a'], [1, '#fff3d6']], 0, 0, 0, 1)}</defs>
      <rect x="0" y="0" width="400" height="340" rx="22" fill="url(#${sky})"/>
      <path d="M0 220 C80 170 170 150 260 175 C320 192 370 205 400 200 L400 340 L0 340 Z" fill="#9db46a"/>
      ${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${30 + i * 60} ${236 - i * 8} l40 -6" stroke="#5f7a34" stroke-width="7" stroke-linecap="round"/>`).join('')}
      <path d="M0 300 C120 285 260 312 400 292 L400 340 L0 340 Z" fill="#7fa8c8"/>
      <path d="M30 312 C110 302 200 320 300 308" stroke="#fff" stroke-width="3" opacity=".6" fill="none"/>
      ${morning
    ? `${[0, 1, 2].map((i) => `<path d="M${-10 + i * 30} ${190 + i * 32} C80 ${170 + i * 32} 180 ${205 + i * 32} 410 ${178 + i * 32}" stroke="#ffffff" stroke-width="${26 - i * 4}" stroke-linecap="round" fill="none" opacity=".78"/>`).join('')}
         <circle cx="320" cy="70" r="30" fill="#f6f2e2" opacity=".8"/>`
    : `<circle cx="300" cy="80" r="44" fill="#ffc531"/>${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = (i * Math.PI) / 4; return `<path d="M${300 + 56 * Math.cos(a)} ${80 + 56 * Math.sin(a)} L${300 + 74 * Math.cos(a)} ${80 + 74 * Math.sin(a)}" stroke="#f0a818" stroke-width="6" stroke-linecap="round"/>`; }).join('')}`}
    </g>`;
  };
  return card(svg('0 0 840 440', w - 56, `
    <g${at('s1')}>${panel(0, true)}${T(200, 400, 'Damp, misty mornings', { size: 32 })}</g>
    <g${at('s2')}>${panel(440, false)}${T(640, 400, 'Warm, dry afternoons', { size: 32 })}</g>`));
}

// How Botrytis works: berry -> tiny holes -> water out -> shrivelled berry, concentrated
function botrytisBerry(w = 900) {
  const holes = [[-30, -20], [18, -36], [34, 10], [-12, 28], [-40, 14], [6, -4]].map(([x, y]) => `<circle cx="${230 + x}" cy="${210 + y}" r="5" fill="#6a5a3a"/><circle cx="${230 + x}" cy="${210 + y}" r="9" fill="none" stroke="#9a9a8a" stroke-width="2" opacity=".7"/>`).join('');
  const drops = [[-40, 0], [0, -20], [40, -4]].map(([x, y], i) => `<g${at(`s2+${(i * 0.25).toFixed(2)}`)}><path d="M${230 + x} ${110 + y} c-12 18 -12 30 0 30 c12 0 12 -12 0 -30 z" fill="#7fb8e0"/>${arrow(230 + x, 100 + y, 230 + x, 50 + y, { col: '#5a9ad0', w: 4 })}</g>`).join('');
  return card(svg('0 0 840 420', w - 56, `
    ${berry(230, 210, 110, 'ripe')}
    <g${at('s1')}>${holes}${T(230, 375, 'Fungus makes tiny holes', { size: 30 })}</g>
    ${drops}<g${at('s2')}>${T(345, 70, 'water evaporates', { size: 26, fill: '#3a7ab0', anchor: 'start' })}</g>
    ${arrow(370, 210, 480, 210, { a: 's3', w: 6 })}
    <g${at('s3')}>${berry(620, 210, 82, 'botrytis')}
      ${T(620, 345, 'Sugar · acid · flavour', { size: 30, fill: BURG })}${T(620, 380, 'concentrated', { size: 26, weight: 600, fill: MUTED })}</g>`));
}

// Icewine: frozen bunch at below zero, then pressing: ice stays, a little rich juice runs out
function icewine(w = 900) {
  const ice = [0, 1, 2, 3, 4, 5, 6].map((i) => `<rect x="${560 + (i % 4) * 34}" y="${150 + Math.floor(i / 4) * 34}" width="26" height="26" rx="5" fill="#dff1ff" stroke="#8ec3ea" stroke-width="2" transform="rotate(${(i * 17) % 30 - 15} ${573 + (i % 4) * 34} ${163 + Math.floor(i / 4) * 34})"/>`).join('');
  return card(svg('0 0 840 440', w - 56, `
    <g>${bunch(170, 70, 17, 'frozen')}
      <g transform="translate(300 60)"><rect x="0" y="0" width="34" height="230" rx="17" fill="#eef4f8" stroke="#9aa8b4" stroke-width="2"/><circle cx="17" cy="248" r="30" fill="#2f7ad8"/><rect x="10" y="140" width="14" height="110" rx="7" fill="#2f7ad8"/>${T(60, 170, '< 0 °C', { size: 30, fill: '#2f6ab8', anchor: 'start' })}</g>
      ${T(200, 400, 'Frozen on the vine', { size: 30 })}</g>
    <g${at('s2')}>
      <path d="M520 110 L720 110 L700 290 L540 290 Z" fill="#c9b08a" stroke="#7a5a30" stroke-width="3"/>
      <rect x="505" y="80" width="230" height="30" rx="8" fill="#8a6a3a"/>
      ${arrow(620, 30, 620, 76, { w: 6 })}
      ${ice}
      ${T(620, 400, 'Pressed while frozen', { size: 30 })}</g>
    <g${at('s3')}>
      <path d="M620 296 c-10 16 -10 26 0 26 c10 0 10 -10 0 -26 z" fill="${GOLD}"/>
      <path d="M620 330 c-8 13 -8 21 0 21 c8 0 8 -8 0 -21 z" fill="${GOLD}"/>
      ${T(760, 180, 'ice stays', { size: 24, fill: '#3a7ab0', anchor: 'start' })}${T(650, 340, 'rich juice', { size: 24, fill: '#9a6a10', anchor: 'start' })}</g>`));
}

// Late harvest timeline: ripe (normal harvest) -> left longer -> riper, shrivelling
function lateHarvest(w = 900) {
  return card(svg('0 0 840 400', w - 56, `
    <path d="M60 300 L780 300" stroke="#d8c8b8" stroke-width="6" stroke-linecap="round"/>
    <g>${berry(150, 200, 62, 'fresh')}${T(150, 345, 'Normal harvest', { size: 26 })}<circle cx="150" cy="300" r="10" fill="${BURG}"/></g>
    <g${at('s1')}>${arrow(235, 200, 330, 200)}${berry(420, 200, 66, 'ripe')}${T(420, 345, 'Left on the vine', { size: 26 })}<circle cx="420" cy="300" r="10" fill="${BURG}"/></g>
    <g${at('s2')}>${arrow(510, 200, 600, 200)}${berry(690, 200, 56, 'shrivel')}${T(690, 345, 'Riper, shrivelling', { size: 26 })}<circle cx="690" cy="300" r="10" fill="${BURG}"/>
      ${T(690, 110, 'more sugar', { size: 26, fill: BURG })}</g>`));
}

// Drying after picking: bunches resting on racks indoors, water leaving
function dryingRacks(w = 900) {
  const shelf = (y) => `<rect x="80" y="${y}" width="680" height="14" rx="4" fill="#9a6a3a"/><path d="M80 ${y + 14} L760 ${y + 14}" stroke="#5a3a1a" stroke-width="2"/>`;
  const smallBunch = (x, y, st, s) => `<g transform="translate(${x} ${y}) scale(${s})">${bunch(0, 0, 13, st, x % 7)}</g>`;
  return card(svg('0 0 840 460', w - 56, `
    <rect x="60" y="20" width="720" height="350" rx="14" fill="#f3e9da" stroke="#c9b49a" stroke-width="3"/>
    <rect x="60" y="20" width="22" height="350" fill="#b08a5a"/><rect x="758" y="20" width="22" height="350" fill="#b08a5a"/>
    ${shelf(170)}${shelf(340)}
    <g>${[170, 330, 490, 650].map((x) => smallBunch(x, 52, 'ripe', 0.62)).join('')}</g>
    <g${at('s2')}>${[170, 330, 490, 650].map((x) => smallBunch(x, 222, 'shrivel', 0.58)).join('')}
      ${[250, 410, 570].map((x, i) => `<g${at(`s2+${(0.2 + i * 0.25).toFixed(2)}`)}><path d="M${x} 215 c-9 14 -9 23 0 23 c9 0 9 -9 0 -23 z" fill="#7fb8e0"/>${arrow(x, 205, x, 170, { col: '#5a9ad0', w: 4 })}</g>`).join('')}</g>
    ${T(420, 420, 'Picked, then dried indoors on racks', { size: 30 })}`));
}

// Fortification: fermenting juice + grape spirit -> yeast stops, sugar stays
function fortify(w = 900) {
  const yeast = (x, y, dead) => `<g><ellipse cx="${x}" cy="${y}" rx="13" ry="10" fill="${dead ? '#b8b0a8' : '#d8a84a'}" stroke="${dead ? '#8a8078' : '#8a6a1a'}" stroke-width="2"/>${dead ? `<path d="M${x - 8} ${y - 8} L${x + 8} ${y + 8} M${x + 8} ${y - 8} L${x - 8} ${y + 8}" stroke="#a3203a" stroke-width="3"/>` : `<circle cx="${x + 9}" cy="${y - 7}" r="5" fill="#d8a84a" stroke="#8a6a1a" stroke-width="1.5"/>`}</g>`;
  const sugar = (x, y) => `<rect x="${x}" y="${y}" width="20" height="20" rx="3" fill="#fff" stroke="#c9b49a" stroke-width="2"/>`;
  const tank = (x, dead) => `<rect x="${x}" y="90" width="230" height="250" rx="26" fill="#f6e7a8" stroke="#b8963a" stroke-width="3"/>
      <rect x="${x}" y="90" width="230" height="40" rx="20" fill="#fbf1c8"/>
      ${[[40, 170], [120, 210], [180, 160], [70, 260], [160, 290], [110, 140]].map(([a, b]) => yeast(x + a, b, dead)).join('')}
      ${[[20, 300], [90, 300], [190, 230], [60, 210], [140, 255]].map(([a, b]) => sugar(x + a, b)).join('')}`;
  return card(svg('0 0 840 450', w - 56, `
    <g>${tank(40, false)}${T(155, 385, 'Fermenting', { size: 28 })}${T(155, 418, 'yeast eat sugar', { size: 24, weight: 600, fill: MUTED })}</g>
    <g${at('s2')}><path d="M330 40 L330 150 L370 190 L410 150 L410 40 Z" fill="#eef2f4" stroke="#9aa8b4" stroke-width="3"/>${T(370, 120, '96%', { size: 26, fill: '#3a4a58' })}
      ${arrow(370, 200, 370, 255, { w: 6 })}${T(370, 300, 'grape spirit', { size: 24, fill: BURG })}</g>
    <g${at('s3')}>${tank(570, true)}${T(685, 385, 'Yeast die', { size: 28, fill: '#a3203a' })}${T(685, 418, 'sugar stays · 15–20% abv', { size: 24, weight: 600, fill: MUTED })}</g>
    <g${at('s3')}>${arrow(440, 215, 555, 215, { w: 6 })}</g>`));
}

// recap strip: five methods as icon chips
function sweetRecap(w = 900) {
  const chip = (x, label, icon, a) => `<g${at(a)}><rect x="${x}" y="0" width="150" height="200" rx="24" fill="#fff6e8" stroke="#e8d4b4" stroke-width="2"/>${icon(x + 75, 78)}${T(x + 75, 172, label, { size: 22 })}</g>`;
  return card(svg('0 0 840 210', w - 56, `
    ${chip(0, 'Noble rot', (x, y) => berry(x, y, 40, 'botrytis'), 's1')}
    ${chip(172, 'Frozen', (x, y) => berry(x, y, 40, 'frozen') + `<path d="M${x + 26} ${y - 40} l0 24 M${x + 14} ${y - 28} l24 0" stroke="#5a9ad0" stroke-width="4"/>`, 's1+0.4')}
    ${chip(344, 'Late harvest', (x, y) => berry(x, y, 38, 'shrivel'), 's1+0.8')}
    ${chip(516, 'Dried', (x, y) => `<rect x="${x - 50}" y="${y + 30}" width="100" height="8" rx="3" fill="#9a6a3a"/>` + berry(x, y - 2, 32, 'shrivel'), 's1+1.2')}
    ${chip(688, 'Fortified', (x, y) => `<path d="M${x - 18} ${y - 46} L${x - 18} ${y + 4} L${x} ${y + 24} L${x + 18} ${y + 4} L${x + 18} ${y - 46} Z" fill="#eef2f4" stroke="#9aa8b4" stroke-width="3"/><path d="M${x} ${y + 34} c-8 12 -8 20 0 20 c8 0 8 -8 0 -20 z" fill="${GOLD}"/>`, 's1+1.6')}`));
}

/* ===================== BURGUNDY ===================== */

// the quality pyramid, built bottom-up; hl = tier index to highlight (0 = regional ... 3 = grand cru)
function pyramid(w = 900, { build = true, hl = null, examples = false } = {}) {
  const tiers = [
    ['Regional', 'Bourgogne', '#e9d6c0', INK],
    ['Village', 'Gevrey-Chambertin', '#d9a7b4', INK],
    ['Premier Cru', 'village + vineyard', '#b4566e', '#fff'],
    ['Grand Cru', 'Chambertin', '#7a1430', '#fff'],
  ];
  const H = 100, base = 400, W0 = 780;
  const out = tiers.map(([name, eg, col, ink], i) => {
    const y = base - (i + 1) * H, wb = W0 - i * 170, wt = W0 - (i + 1) * 170;
    const x0 = 420 - wb / 2, x1 = 420 + wb / 2, t0 = 420 - Math.max(wt, 90) / 2, t1 = 420 + Math.max(wt, 90) / 2;
    const dim = hl != null && hl !== i;
    const a = build ? ` data-at="s${i + 2}"` : '';
    const shape = i === 3 ? `M${x0} ${y + H} L${x1} ${y + H} L420 ${y - 20} Z` : `M${x0} ${y + H} L${x1} ${y + H} L${t1} ${y + 6} L${t0} ${y + 6} Z`;
    return `<g${a} opacity="${dim ? 0.35 : 1}"><path d="${shape}" fill="${col}" stroke="#fff" stroke-width="4"/>
      ${T(420, y + (i === 3 ? 70 : 52), name, { size: i === 3 ? 28 : 32, fill: ink, family: SERIF })}
      ${examples && i < 3 ? T(420, y + 84, eg, { size: 22, weight: 600, fill: ink === '#fff' ? '#ffe6ec' : MUTED, italic: true }) : ''}</g>`;
  }).join('');
  return card(svg('0 -40 840 460', w - 56, out));
}

// schematic map of the Côte d'Or: east-facing escarpment from Dijon to Santenay, Côte de Nuits villages N -> S
function coteDorMap(w = 900) {
  const vil = [['Gevrey-Chambertin', 150], ['Vougeot', 225], ['Vosne-Romanée', 285], ['Nuits-Saint-Georges', 345]];
  return card(svg('0 0 840 560', w - 56, `
    <defs>${lin('hills5', [[0, '#c9b48a'], [1, '#e9dcc0']])}${lin('plain5', [[0, '#eef0d8'], [1, '#e2e8c8']])}</defs>
    <rect x="0" y="0" width="840" height="560" rx="22" fill="url(#plain5)"/>
    <path d="M0 0 L300 0 C320 120 290 240 330 360 C350 430 320 500 340 560 L0 560 Z" fill="url(#hills5)"/>
    <path d="M300 0 C320 120 290 240 330 360 C350 430 320 500 340 560" stroke="#7a9a3a" stroke-width="34" fill="none" opacity=".55"${draw('s1', 1.2)}/>
    ${T(120, 300, 'hills', { size: 26, fill: '#7a6040', italic: true, weight: 600 })}
    ${T(640, 520, 'Saône plain', { size: 26, fill: '#6a7a40', italic: true, weight: 600 })}
    <g>${T(330, 40, 'Dijon', { size: 28, anchor: 'start' })}<circle cx="315" cy="32" r="9" fill="${INK}"/></g>
    <g>${T(370, 530, 'Santenay', { size: 26, anchor: 'start' })}<circle cx="352" cy="522" r="8" fill="${INK}"/></g>
    <g${at('s1')}>${T(420, 105, 'Côte de Nuits', { size: 30, fill: BURG, anchor: 'start', family: SERIF })}</g>
    ${vil.map(([n, y], i) => `<g${at(`s2+${(i * 0.7).toFixed(1)}`)}><circle cx="${312 + (i % 2) * 6}" cy="${y}" r="11" fill="${BURG}" stroke="#fff" stroke-width="3"/>${T(340, y + 10, n, { size: 28, anchor: 'start' })}</g>`).join('')}
    <g transform="translate(760 70)">${T(0, -20, 'N', { size: 26 })}<path d="M0 -10 L12 30 L0 22 L-12 30 Z" fill="${INK}"/></g>
    <g${at('s1')}>${arrow(560, 200, 400, 200, { col: '#d4a23a', w: 5 })}${T(580, 208, 'east-facing slope', { size: 24, fill: '#9a6a10', anchor: 'start' })}</g>`));
}

// slope cross-section: village on flat land, premier/grand cru mid-slope, frost on the flat, westerly wind blocked
function slopeSection(w = 900) {
  return card(svg('0 0 840 470', w - 56, `
    <defs>${lin('sky5', [[0, '#e6f0f6'], [1, '#fbf8f0']], 0, 0, 0, 1)}${lin('soil5', [[0, '#c8a878'], [1, '#9a7a4a']], 0, 0, 0, 1)}</defs>
    <rect x="0" y="0" width="840" height="470" rx="22" fill="url(#sky5)"/>
    <path d="M0 90 C120 80 190 100 260 150 C360 220 470 300 600 330 C680 345 760 348 840 348 L840 470 L0 470 Z" fill="url(#soil5)"/>
    <path d="M0 90 C120 80 190 100 260 150 C360 220 470 300 600 330 C680 345 760 348 840 348" stroke="#6f8a3a" stroke-width="14" fill="none"/>
    ${T(70, 60, 'West', { size: 24, fill: MUTED })}${T(790, 60, 'East', { size: 24, fill: MUTED })}
    <g${at('s1')}><rect x="600" y="300" width="230" height="40" rx="8" fill="#9db46a" opacity=".9"/>${T(715, 405, 'Village', { size: 30, family: SERIF })}${T(715, 438, 'flat land, foot of slope', { size: 22, weight: 600, fill: MUTED })}</g>
    <g${at('s2')}><path d="M330 192 C380 230 430 262 480 282" stroke="${BURG}" stroke-width="26" stroke-linecap="round" fill="none" opacity=".9"/>
      ${T(300, 300, 'Premier &amp; Grand Cru', { size: 30, family: SERIF, fill: BURG })}${T(300, 333, 'mid-slope', { size: 24, weight: 600, fill: MUTED })}</g>
    <g${at('s3')}>${[0, 1, 2].map((i) => `<path d="M${640 + i * 60} ${282} l0 -24 M${628 + i * 60} ${270} l24 0 M${632 + i * 60} ${262} l16 16 M${648 + i * 60} ${262} l-16 16" stroke="#5a9ad0" stroke-width="3"/>`).join('')}
      ${T(720, 245, 'frost on the flat', { size: 22, fill: '#3a7ab0' })}${T(410, 420, 'shallow, well-drained soil', { size: 22, fill: '#fff' })}</g>
    <g${at('s4')}><circle cx="760" cy="120" r="34" fill="#ffc531"/>${arrow(720, 140, 520, 230, { col: '#e0a020', w: 4 })}${T(640, 110, 'sun from the east', { size: 22, fill: '#9a6a10', anchor: 'end' })}
      ${arrow(20, 180, 150, 180, { col: '#8aa0b0', w: 5 })}${T(20, 215, 'westerly winds', { size: 22, fill: '#5a7080', anchor: 'start' })}${T(20, 240, 'blocked by the hill', { size: 20, weight: 600, fill: '#5a7080', anchor: 'start' })}</g>`));
}

// a flat front label with numbered callouts. parts: [{ text, size, serif, color, call: {label, a} }]
function frontLabel(parts, { w = 900, a0 = null, title = '' } = {}) {
  let y = 70;
  const rows = parts.map((p) => {
    const sz = p.size || 34; y += sz + (p.gap || 18);
    const line = T(250, y, p.text, { size: sz, family: p.serif ? SERIF : 'var(--sans)', fill: p.color || INK, weight: p.weight || 800, ls: p.ls || 0 });
    const call = p.call ? `<g${at(p.call.a)}><path d="M${430} ${y - sz / 3} L${505} ${y - sz / 3}" stroke="${BURG}" stroke-width="3" stroke-dasharray="6 6"/><rect x="510" y="${y - sz / 3 - 26}" width="${p.call.w || 280}" height="52" rx="26" fill="${p.call.fill || BURG}"/>${T(510 + (p.call.w || 280) / 2, y - sz / 3 + 9, p.call.label, { size: 24, fill: '#fff' })}</g>` : '';
    return line + call;
  }).join('');
  const H = y + 70;
  return card(svg(`0 0 840 ${H}`, w - 56, `
    <g${at(a0)}><rect x="40" y="20" width="420" height="${H - 40}" rx="10" fill="#fbf6ea" stroke="#c9b49a" stroke-width="3"/>
    <rect x="54" y="34" width="392" height="${H - 68}" rx="6" fill="none" stroke="${GOLD}" stroke-width="2"/>${title ? T(250, 62, title, { size: 18, fill: MUTED, ls: 3 }) : ''}</g>${rows}`));
}

// two labels side by side for the trap (village vs grand cru)
function trap(w = 900) {
  const lab = (x, big, small, tag, col, a) => `<g${at(a)}><rect x="${x}" y="20" width="370" height="250" rx="10" fill="#fbf6ea" stroke="#c9b49a" stroke-width="3"/>
    <rect x="${x + 14}" y="34" width="342" height="222" rx="6" fill="none" stroke="${GOLD}" stroke-width="2"/>
    ${T(x + 185, 130, big, { size: big.length > 14 ? 34 : 46, family: SERIF })}${T(x + 185, 180, small, { size: 20, fill: MUTED, ls: 2 })}
    <rect x="${x + 65}" y="300" width="240" height="56" rx="28" fill="${col}"/>${T(x + 185, 338, tag, { size: 26, fill: '#fff' })}</g>`;
  return card(svg('0 0 840 380', w - 56, `
    ${lab(20, 'Gevrey-Chambertin', 'APPELLATION CONTRÔLÉE', '= Village', '#b4566e', 's3')}
    ${lab(450, 'Chambertin', 'GRAND CRU', '= Grand Cru', '#7a1430', 's4')}`));
}

module.exports = { card, noblerotConditions, botrytisBerry, icewine, lateHarvest, dryingRacks, fortify, sweetRecap, pyramid, coteDorMap, slopeSection, frontLabel, trap, berry, bunch };
