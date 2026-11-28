// Lesson kit (lessons-01+): reusable, language-neutral diagram layouts for explainer reels. All visible words come
// from the lesson's text file (tools/social/lessons/text/<lang>/<id>.json), so a translated file re-renders the same
// visual in another language. Layouts are tall (≈ 840×620 viewBox on a 900 px card) so the visual fills the screen.
// Animation hooks (see lib/illus5.js): data-at="s2" (appear when sentence 2 starts), data-draw for strokes.
'use strict';
const X = require('./illus5');

let N = 0;
const uid = (p) => `${p}6${++N}`;
const esc = (s) => String(s).replace(/&(?!amp;|lt;|gt;|#)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const at = (a) => (a == null ? '' : ` data-at="${a}"`);
const INK = '#2a1b20', BURG = '#7a1430', MUTED = '#6b5a60', GOLD = '#c8962a';
const lin = (id, stops, x1 = 0, y1 = 0, x2 = 1, y2 = 0) => `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`;
const rad = (id, stops, cx = 0.5, cy = 0.5, r = 0.5) => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</radialGradient>`;

// wrap text into lines: by words, or by characters for scripts written without spaces (CJK, Thai)
function wrap(text, max) {
  const t = String(text);
  if (!/\s/.test(t.trim()) && t.length > max) { const out = []; for (let i = 0; i < t.length; i += max) out.push(t.slice(i, i + max)); return out; }
  const words = t.split(/\s+/); const out = []; let cur = '';
  for (const w of words) { if ((cur + ' ' + w).trim().length > max && cur) { out.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); }
  if (cur) out.push(cur);
  return out;
}
const cjk = (t) => /[　-鿿가-힯฀-๿]/.test(String(t));
// multi-line text block; returns svg <text> with tspans. size in px; max = chars per line (auto for CJK/Thai)
function TB(x, y, text, { size = 30, weight = 800, fill = INK, anchor = 'middle', serif = false, italic = false, max = 22, lh = 1.18 } = {}) {
  const lines = wrap(text, cjk(text) ? Math.max(6, Math.round(max * 0.55)) : max);
  const fam = serif ? 'var(--serif)' : 'var(--sans)';
  return `<text x="${x}" y="${y}" style="font-family:${fam}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}"${italic ? ' font-style="italic"' : ''}>${lines.map((l, i) => `<tspan x="${x}" dy="${i ? size * lh : 0}">${esc(l)}</tspan>`).join('')}</text>`;
}
// place an existing drawing (an <svg viewBox=...> string from illus2/3/4/5) inside a box, keeping its aspect ratio
function fit(svgStr, x, y, w, h, { align = 'bottom' } = {}) {
  const vb = /viewBox="([\d.\s-]+)"/.exec(svgStr);
  const [vx, vy, vw, vh] = vb ? vb[1].trim().split(/\s+/).map(Number) : [0, 0, w, h];
  const s = Math.min(w / vw, h / vh); const dw = vw * s, dh = vh * s;
  const ox = x + (w - dw) / 2, oy = align === 'center' ? y + (h - dh) / 2 : y + h - dh;
  const inner = svgStr.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
  return `<svg x="${ox.toFixed(1)}" y="${oy.toFixed(1)}" width="${dw.toFixed(1)}" height="${dh.toFixed(1)}" viewBox="${vx} ${vy} ${vw} ${vh}" overflow="visible">${inner}</svg>`;
}
const card = (inner, vbH = 620, { w = 900, pad = 26, mt = 24 } = {}) => X.card(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 ${vbH}" width="${w - 2 * pad}" style="display:block;overflow:visible">${inner}</svg>`, { w, pad, mt });
const arrowR = (x1, y, x2, a) => `<g${at(a)}><path d="M${x1} ${y} L${x2 - 4} ${y}" stroke="${BURG}" stroke-width="6" stroke-linecap="round"/><path d="M${x2 - 18} ${y - 14} L${x2} ${y} L${x2 - 18} ${y + 14}" stroke="${BURG}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const arrowD = (x, y1, y2, a) => `<g${at(a)}><path d="M${x} ${y1} L${x} ${y2 - 4}" stroke="${BURG}" stroke-width="6" stroke-linecap="round"/><path d="M${x - 14} ${y2 - 18} L${x} ${y2} L${x + 14} ${y2 - 18}" stroke="${BURG}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const chip = (x, y, w, h, text, { a = null, fill = '#f6e3e8', ink = BURG, size = 28 } = {}) =>
  `<g${at(a)}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(h / 2, 28)}" fill="${fill}"/>${TB(x + w / 2, y + h / 2 + size * 0.35 - (wrap(text, Math.round(w / (size * 0.52))).length - 1) * size * 0.59, text, { size, fill: ink, max: Math.round(w / (size * 0.52)) })}</g>`;

/* ---------------- layouts ---------------- */

// big drawing on top, up to 4 key-term chips below (2 per row), each appearing with its sentence
function figure({ art, chips = [], artH = chips.length > 2 ? 290 : 370 }) {
  const rows = Math.ceil(chips.length / 2);
  const H = artH + 30 + rows * 96;
  const c = chips.map((ch, i) => {
    const full = chips.length % 2 === 1 && i === chips.length - 1;
    const w = full ? 800 : 392, x = full ? 20 : 20 + (i % 2) * 408, y = artH + 30 + Math.floor(i / 2) * 96;
    return chip(x, y, w, 80, ch.text, { a: ch.at, fill: ch.fill, ink: ch.ink, size: ch.size || 28 });
  }).join('');
  return card(`${art ? fit(art, 40, 0, 760, artH) : ''}${c}`, H);
}

// process steps in a grid (2 or 3 per row) with arrows; items: [{ art, label, at }]
function steps(items, { cols = items.length <= 3 ? items.length : (items.length === 4 ? 2 : 3), artH = cols >= 3 ? 290 : 320 } = {}) {
  const cw = 840 / cols, rowH = artH + 120;
  const rows = Math.ceil(items.length / cols);
  const out = items.map((it, i) => {
    const r = Math.floor(i / cols), c = i % cols, x = c * cw, y = r * rowH;
    const arrow = i ? (c ? arrowR(x - 26, y + artH / 2, x + 20, it.at) : arrowD(840 / 2, y - 40, y + 4, it.at)) : '';
    return `${arrow}<g${at(it.at)}><rect x="${x + 14}" y="${y}" width="${cw - 28}" height="${rowH - 24}" rx="26" fill="${it.fill || '#fbf3ea'}" stroke="#ead9c8" stroke-width="2"/>
      ${it.art ? fit(it.art, x + 30, y + 14, cw - 60, artH - 20) : ''}
      ${it.n != null ? `<circle cx="${x + 44}" cy="${y + 34}" r="22" fill="${BURG}"/><text x="${x + 44}" y="${y + 43}" style="font-family:var(--sans)" font-size="26" font-weight="800" fill="#fff" text-anchor="middle">${it.n}</text>` : ''}
      ${TB(x + cw / 2, y + artH + 30, it.label, { size: cols >= 4 ? 24 : cols === 3 ? 28 : 32, max: cols >= 4 ? 12 : cols === 3 ? 15 : 22 })}</g>`;
  }).join('');
  return card(out, rows * rowH - 24);
}

// two columns compared; left/right: { art, title, rows: [text], tone }, rowAt: [[...left times], [...right times]]
function versus(left, right, { artH = 250, rowAt = [[], []], colAt = [null, null] } = {}) {
  const col = (o, x, side) => {
    const rows = (o.rows || []).map((r, i) => `<g${at(rowAt[side][i])}>${TB(x + 200, artH + 120 + i * 76, r, { size: 26, weight: 700, max: 24 })}<circle cx="${x + 24}" cy="${artH + 112 + i * 76}" r="0" fill="none"/></g>`).join('');
    return `<g${at(colAt[side])}><rect x="${x}" y="0" width="400" height="${artH + 110 + (o.rows || []).length * 76}" rx="28" fill="${o.fill || (side ? '#fbeef0' : '#f3f6ea')}" stroke="#e6d6cc" stroke-width="2"/>
      ${o.art ? fit(o.art, x + 30, 16, 340, artH - 20) : ''}
      ${TB(x + 200, artH + 46, o.title, { size: 34, serif: true, fill: o.ink || BURG, max: 18 })}${rows}</g>`;
  };
  const H = artH + 110 + Math.max((left.rows || []).length, (right.rows || []).length) * 76;
  return card(col(left, 10, 0) + col(right, 430, 1), H);
}

// horizontal bars, e.g. ageing months: rows [{ label, total, part, at }], max, partLabel, totalUnit
function bars(rows, { max, partLabel = '', unit = '', partCol = '#8e5a2c', totCol = '#e2b552' } = {}) {
  const H = rows.length * 110 + 70;
  const out = rows.map((r, i) => {
    const y = 20 + i * 110, w = 520 * (r.total / max), pw = 520 * ((r.part || 0) / max);
    return `<g${at(r.at)}>${TB(150, y + 46, r.label, { size: 30, serif: true, anchor: 'end', max: 12 })}
      <rect x="170" y="${y + 10}" width="${Math.max(w, 6)}" height="56" rx="14" fill="${totCol}"/>
      ${pw ? `<rect x="170" y="${y + 10}" width="${pw}" height="56" rx="14" fill="${partCol}"/><rect x="170" y="${y + 10}" width="${pw}" height="56" rx="14" fill="url(#oakpat6)" opacity=".35"/>` : ''}
      ${TB(180 + Math.max(w, 6), y + 48, r.value || '', { size: 26, anchor: 'start', fill: INK, max: 30 })}</g>`;
  }).join('');
  const legend = partLabel ? `<rect x="170" y="${H - 44}" width="34" height="26" rx="6" fill="${partCol}"/>${TB(214, H - 23, partLabel, { size: 24, anchor: 'start', weight: 700, fill: MUTED, max: 40 })}` : '';
  return card(`<defs><pattern id="oakpat6" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="7" height="14" fill="#000"/></pattern></defs>${out}${legend}`, H);
}

// vertical checklist with icons: items [{ icon(svg), title, sub, at }]
function list(items, { iconW = 120 } = {}) {
  const rowH = 128;
  const out = items.map((it, i) => {
    const y = i * rowH;
    return `<g${at(it.at)}><rect x="0" y="${y}" width="840" height="${rowH - 16}" rx="24" fill="#fbf3ea" stroke="#ead9c8" stroke-width="2"/>
      ${it.icon ? fit(it.icon, 16, y + 8, iconW, rowH - 32, { align: 'center' }) : ''}
      ${TB(iconW + 40, y + 48, it.title, { size: 32, serif: true, anchor: 'start', fill: BURG, max: 30 })}
      ${it.sub ? TB(iconW + 40, y + 88, it.sub, { size: 24, weight: 600, anchor: 'start', fill: MUTED, max: 46 }) : ''}</g>`;
  }).join('');
  return card(out, items.length * rowH - 16);
}

/* ---------------- icons (painterly but compact; no wine imagery unless the name says so) ---------------- */
const svgI = (vb, inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="200">${inner}</svg>`;
const I = {
  apple: () => { const g = uid('ap'); return svgI('0 0 200 200', `<defs>${rad(g, [[0, '#d8f08a'], [0.7, '#86c040'], [1, '#4a8a1a']], 0.4, 0.35, 0.7)}</defs><path d="M100 50 C60 30 20 60 30 110 C40 160 80 185 100 170 C120 185 160 160 170 110 C180 60 140 30 100 50 Z" fill="url(#${g})"/><path d="M100 50 C100 35 105 22 115 14" stroke="#5a3a1a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M108 36 C130 20 150 24 156 34 C140 46 120 44 108 36 Z" fill="#5a9a2a"/><ellipse cx="68" cy="88" rx="14" ry="22" fill="#fff" opacity=".45" transform="rotate(-20 68 88)"/>`); },
  drop: (col = '#fff8e6') => svgI('0 0 200 200', `<path d="M100 20 C70 70 50 100 50 130 C50 160 72 182 100 182 C128 182 150 160 150 130 C150 100 130 70 100 20 Z" fill="${col}" stroke="#d8c8a0" stroke-width="5"/><ellipse cx="80" cy="128" rx="10" ry="20" fill="#fff" opacity=".8"/>`),
  butter: () => svgI('0 0 220 160', `<path d="M30 70 L150 40 L200 70 L80 100 Z" fill="#fff3a8"/><path d="M30 70 L80 100 L80 140 L30 110 Z" fill="#f0d860"/><path d="M80 100 L200 70 L200 110 L80 140 Z" fill="#f6e480"/><path d="M60 64 L160 40" stroke="#fff" stroke-width="5" opacity=".7"/>`),
  bacteria: () => svgI('0 0 220 200', [[60, 70, 20], [130, 60, -30], [150, 130, 10], [80, 140, -15]].map(([x, y, r]) => `<g transform="rotate(${r} ${x} ${y})"><rect x="${x - 34}" y="${y - 14}" width="68" height="28" rx="14" fill="#c8e0a8" stroke="#6a9a3a" stroke-width="4"/><circle cx="${x - 10}" cy="${y}" r="4" fill="#6a9a3a"/><circle cx="${x + 10}" cy="${y}" r="4" fill="#6a9a3a"/></g>`).join('')),
  sun: () => svgI('0 0 200 200', `<circle cx="100" cy="100" r="46" fill="#ffc531"/>${[...Array(12)].map((_, i) => { const a = (i * Math.PI) / 6; return `<path d="M${100 + 60 * Math.cos(a)} ${100 + 60 * Math.sin(a)} L${100 + 84 * Math.cos(a)} ${100 + 84 * Math.sin(a)}" stroke="#f0a818" stroke-width="9" stroke-linecap="round"/>`; }).join('')}`),
  cloud: () => svgI('0 0 240 160', `<path d="M60 130 C20 130 20 80 56 76 C58 40 110 30 126 62 C150 40 196 54 190 92 C220 96 222 130 190 130 Z" fill="#e8eef4" stroke="#b8c8d4" stroke-width="4"/>`),
  clock: () => svgI('0 0 200 200', `<circle cx="100" cy="100" r="80" fill="#fff" stroke="${BURG}" stroke-width="10"/><path d="M100 100 L100 50 M100 100 L136 120" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><circle cx="100" cy="100" r="8" fill="${BURG}"/>`),
  yeast: () => svgI('0 0 220 200', [[70, 90, 34], [130, 70, 24], [140, 130, 30], [90, 150, 20]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.82}" fill="#e8c46a" stroke="#9a7a2a" stroke-width="4"/><ellipse cx="${x - r * 0.3}" cy="${y - r * 0.3}" rx="${r * 0.25}" ry="${r * 0.15}" fill="#fff" opacity=".6"/>`).join('')),
  sugar: () => svgI('0 0 200 200', [[40, 90], [100, 70], [70, 130], [130, 120]].map(([x, y]) => `<g transform="translate(${x} ${y})"><path d="M0 14 L28 0 L56 14 L28 28 Z" fill="#fff"/><path d="M0 14 L28 28 L28 62 L0 48 Z" fill="#ece6dc"/><path d="M28 28 L56 14 L56 48 L28 62 Z" fill="#f6f2ea"/><path d="M0 14 L28 0 L56 14 L56 48 L28 62 L0 48 Z" fill="none" stroke="#c9b49a" stroke-width="2"/></g>`).join('')),
  bubbles: () => svgI('0 0 200 220', [[60, 180, 10], [90, 140, 14], [120, 100, 9], [80, 70, 16], [130, 40, 12], [140, 160, 8], [50, 110, 7]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#c8a83a" stroke-width="4"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.3}" r="${r * 0.25}" fill="#fff"/>`).join('')),
  flame: () => svgI('0 0 160 220', `<path d="M80 20 C100 70 140 90 130 150 C124 190 100 206 80 206 C56 206 32 190 30 150 C28 110 60 100 58 60 C70 76 76 90 80 20 Z" fill="#ff9a2a"/><path d="M80 90 C92 120 110 134 104 164 C100 186 90 194 80 194 C68 194 58 184 58 166 C58 140 76 132 80 90 Z" fill="#ffd34a"/>`),
  eye: () => svgI('0 0 240 160', `<path d="M20 80 C70 20 170 20 220 80 C170 140 70 140 20 80 Z" fill="#fff" stroke="${INK}" stroke-width="7"/><circle cx="120" cy="80" r="34" fill="#7a5a3a"/><circle cx="120" cy="80" r="16" fill="${INK}"/><circle cx="110" cy="70" r="7" fill="#fff"/>`),
  nose: () => svgI('0 0 200 220', `<path d="M90 20 C80 80 50 120 46 150 C44 176 70 186 92 178 C104 196 132 192 140 172 C160 172 168 150 150 140 C130 110 112 70 110 20" fill="#f3d2b8" stroke="#8a5a3a" stroke-width="6" stroke-linejoin="round"/><path d="M80 168 C86 160 96 160 100 168 M120 166 C126 158 136 158 140 166" stroke="#8a5a3a" stroke-width="5" fill="none"/>`),
  mouth: () => svgI('0 0 240 160', `<path d="M20 70 C60 40 100 50 120 60 C140 50 180 40 220 70 C190 130 50 130 20 70 Z" fill="#c8485e" stroke="#7a1a2a" stroke-width="6"/><path d="M30 72 C80 86 160 86 210 72" stroke="#7a1a2a" stroke-width="5" fill="none"/>`),
  star: () => svgI('0 0 200 200', `<path d="M100 18 L124 74 L184 78 L138 118 L152 178 L100 146 L48 178 L62 118 L16 78 L76 74 Z" fill="#f3c84a" stroke="#b8860b" stroke-width="5" stroke-linejoin="round"/>`),
  tank: (liq = '#7a1430', cap = true) => svgI('0 0 200 260', `<rect x="30" y="20" width="140" height="220" rx="22" fill="#d8dee2" stroke="#8a969e" stroke-width="5"/><rect x="40" y="70" width="120" height="160" rx="14" fill="${liq}"/>${cap ? `<rect x="40" y="70" width="120" height="44" rx="12" fill="#4a0a1a"/>${[...Array(10)].map((_, i) => `<circle cx="${52 + (i % 5) * 24}" cy="${82 + Math.floor(i / 5) * 20}" r="9" fill="#2a0410"/>`).join('')}` : ''}<path d="M48 90 L48 220" stroke="#fff" stroke-width="5" opacity=".35"/>`),
  press: () => svgI('0 0 220 240', `<rect x="40" y="90" width="140" height="120" rx="10" fill="#c9a06a" stroke="#7a5a30" stroke-width="5"/>${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${56 + i * 22} 96 L${56 + i * 22} 204" stroke="#7a5a30" stroke-width="4"/>`).join('')}<rect x="30" y="60" width="160" height="30" rx="8" fill="#6a4a2a"/><path d="M110 20 L110 60" stroke="#4a4a4a" stroke-width="12"/><path d="M80 20 L140 20" stroke="#4a4a4a" stroke-width="10" stroke-linecap="round"/><path d="M110 212 c-10 16 -10 26 0 26 c10 0 10 -10 0 -26 z" fill="#e8d07a"/>`),
  gravel: () => svgI('0 0 240 160', `<rect x="10" y="20" width="220" height="130" rx="16" fill="#d8ccb8"/>${[...Array(26)].map((_, i) => `<ellipse cx="${26 + (i * 37) % 200}" cy="${36 + Math.floor(i / 6) * 26 + (i % 3) * 4}" rx="${9 + (i % 4) * 3}" ry="${7 + (i % 3) * 2}" fill="${['#a89a88', '#c8bca8', '#8a7e6e', '#b8aa94'][i % 4]}" stroke="#6a5e50" stroke-width="1.5"/>`).join('')}`),
  clay: () => svgI('0 0 240 160', `<rect x="10" y="20" width="220" height="130" rx="16" fill="#9a6a4a"/>${[...Array(6)].map((_, i) => `<path d="M20 ${44 + i * 18} C80 ${38 + i * 18} 160 ${52 + i * 18} 220 ${44 + i * 18}" stroke="#7a4a2a" stroke-width="4" fill="none" opacity=".7"/>`).join('')}`),
  kettle: () => svgI('0 0 220 240', `<path d="M40 70 L180 70 L170 210 C170 222 160 230 148 230 L72 230 C60 230 50 222 50 210 Z" fill="#c87a3a" stroke="#7a4a1a" stroke-width="5"/><ellipse cx="110" cy="70" rx="70" ry="14" fill="#e8a060" stroke="#7a4a1a" stroke-width="4"/>${[0, 1, 2].map((i) => `<path d="M${80 + i * 30} 50 C${70 + i * 30} 36 ${92 + i * 30} 26 ${82 + i * 30} 10" stroke="#c8d0d4" stroke-width="6" fill="none" stroke-linecap="round"/>`).join('')}<path d="M70 90 L70 210" stroke="#fff" stroke-width="6" opacity=".3"/>`),
  pellets: () => svgI('0 0 220 140', [...Array(14)].map((_, i) => `<rect x="${20 + (i % 7) * 26}" y="${40 + Math.floor(i / 7) * 34 + (i % 2) * 6}" width="18" height="30" rx="8" fill="#6a9a3a" stroke="#3a6a1a" stroke-width="2" transform="rotate(${(i * 23) % 50 - 25} ${29 + (i % 7) * 26} ${55 + Math.floor(i / 7) * 34})"/>`).join('')),
  grainPile: () => svgI('0 0 240 160', `${[...Array(30)].map((_, i) => `<ellipse cx="${30 + (i * 29) % 180 + (i % 3) * 6}" cy="${130 - Math.floor(i / 7) * 18 + (i % 2) * 4}" rx="16" ry="8" fill="${['#e2c27a', '#d4b060', '#ecd090'][i % 3]}" stroke="#a8843a" stroke-width="2" transform="rotate(${(i * 31) % 60 - 30} ${30 + (i * 29) % 180} ${130 - Math.floor(i / 7) * 18})"/>`).join('')}`),
  peach: () => { const g = uid('pc'); return svgI('0 0 200 200', `<defs>${rad(g, [[0, '#ffd8a0'], [0.6, '#f8a060'], [1, '#d8603a']], 0.38, 0.35, 0.7)}</defs><circle cx="100" cy="110" r="70" fill="url(#${g})"/><path d="M100 44 C90 80 92 140 100 178" stroke="#d8603a" stroke-width="4" fill="none" opacity=".6"/><path d="M104 44 C120 20 150 22 160 30 C146 48 122 50 104 44 Z" fill="#6a9a3a"/>`); },
  pineapple: () => svgI('0 0 180 240', `<ellipse cx="90" cy="160" rx="54" ry="70" fill="#e8b030" stroke="#a87a10" stroke-width="4"/>${[...Array(5)].map((_, i) => `<path d="M${40 + i * 22} 100 L${60 + i * 22} 220 M${140 - i * 22} 100 L${120 - i * 22} 220" stroke="#a87a10" stroke-width="3" opacity=".6"/>`).join('')}${[[-30, 0], [-12, -10], [0, -16], [12, -10], [30, 0]].map(([dx, dy]) => `<path d="M90 96 C${90 + dx} ${60 + dy} ${90 + dx * 1.3} ${40 + dy} ${90 + dx * 1.2} ${20 + dy} C${90 + dx * 0.4} ${50 + dy} 90 70 90 96 Z" fill="#5a9a3a"/>`).join('')}`),
  lemonI: () => svgI('0 0 220 160', `<ellipse cx="110" cy="80" rx="80" ry="52" fill="#ffe14a" stroke="#d4a800" stroke-width="4"/><ellipse cx="30" cy="80" rx="12" ry="8" fill="#ffe14a" stroke="#d4a800" stroke-width="4"/><ellipse cx="88" cy="62" rx="22" ry="10" fill="#fff" opacity=".5"/>`),
  barrelSmall: () => svgI('0 0 160 160', `<ellipse cx="80" cy="80" rx="56" ry="66" fill="#a8703a" stroke="#5a3a1a" stroke-width="5"/><path d="M28 50 L132 50 M24 110 L136 110" stroke="#4a4a4a" stroke-width="7"/>`),
  vat: () => svgI('0 0 260 260', `<rect x="30" y="30" width="200" height="210" rx="20" fill="#9a6a3a" stroke="#5a3a1a" stroke-width="6"/>${[0, 1, 2, 3, 4].map((i) => `<path d="M${70 + i * 30} 34 L${70 + i * 30} 236" stroke="#6a4420" stroke-width="3"/>`).join('')}<path d="M30 80 L230 80 M30 190 L230 190" stroke="#4a4a4a" stroke-width="9"/>`),
  staves: () => svgI('0 0 240 160', [...Array(9)].map((_, i) => `<rect x="${20 + i * 22}" y="${30 + (i % 3) * 8}" width="16" height="${100 - (i % 3) * 8}" rx="3" fill="${['#c8945a', '#b8844a', '#d8a46a'][i % 3]}" stroke="#7a5a30" stroke-width="2" transform="rotate(${(i * 13) % 20 - 10} ${28 + i * 22} 80)"/>`).join('')),
  warm: () => svgI('0 0 220 200', `<rect x="20" y="40" width="180" height="120" rx="20" fill="#fbe2b0"/>${[0, 1, 2].map((i) => `<path d="M${60 + i * 50} 140 C${48 + i * 50} 110 ${72 + i * 50} 90 ${60 + i * 50} 60" stroke="#e08a2a" stroke-width="8" fill="none" stroke-linecap="round"/>`).join('')}`),
};

module.exports = { wrap, TB, fit, card, chip, figure, steps, versus, bars, list, I, arrowR, arrowD };
