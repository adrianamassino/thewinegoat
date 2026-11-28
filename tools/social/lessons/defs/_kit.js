// Shared imports and small composition helpers for lesson defs (language-neutral).
'use strict';
const D = require('../../lib/illus2');
const E = require('../../lib/illus3');
const F = require('../../lib/illus4');
const X = require('../../lib/illus5');
const K = require('../../lib/illus6');
const { PH } = require('../../lib/photos');
// compose several drawings on one canvas: parts = [[svg, x, y, w, h], ...]; arrows = [[x1, y, x2, at], ...]
const scene = (w, h, parts, arrows = [], extra = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}">${parts.map(([s, x, y, ww, hh, a]) => (a ? `<g data-at="${a}">${K.fit(s, x, y, ww, hh)}</g>` : K.fit(s, x, y, ww, hh))).join('')}${arrows.map(([x1, y, x2, a]) => K.arrowR(x1, y, x2, a)).join('')}${extra}</svg>`;
const cta = (text, at = 's2') => `<div data-at="${at}" style="margin-top:30px;display:flex;justify-content:center"><span class="cta-pill">${text}</span></div>`;
const row = (items, gap = 30) => `<div style="display:flex;justify-content:center;align-items:flex-end;gap:${gap}px;margin-top:30px">${items.join('')}</div>`;
const ph = (p, o = {}) => ({ src: p.src, pos: o.pos || 'center', h: o.h || 1000, textTop: o.textTop });
module.exports = { D, E, F, X, K, PH, scene, cta, row, ph };
