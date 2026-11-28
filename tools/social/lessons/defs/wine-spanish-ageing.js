// Wine L3 · Spanish ageing terms (Rioja): Joven, Crianza, Reserva, Gran Reserva. Facts: app/l2 + app/index.html
// (Joven: no minimum, primary fruit, Genérico in Rioja; reds: Crianza 24 months total / 6 barrel, Reserva 36 / 12,
// Gran Reserva 60 / 18; Crianza first level with compulsory oak: vanilla, smoke, coconut; tannins soften; tertiary dried
// fruit, mushroom; Reservas developing on release; Rioja requires longer; Gran Reservas only in exceptional vintages).
'use strict';
const { D, E, K, scene } = require('./_kit');
module.exports = {
  course: 'wine', level: 3, bg: 'course', music: 'cinematic',
  imagery: 'Drawings: red-wine bottle with a generic Rioja label, glasses of ruby and garnet-red wine, oak barrel, ageing bars (total time and time in barrel)',
  tile: (t) => ({ variant: 'solid', tone: 'course', arc: t.cover.arc, arcSize: 60, arcR: 1000, art: `<div style="display:flex;gap:30px;align-items:flex-end">${E.labelBottle(150, { top: 'Spain', big: 'Rioja', small: 'GRAN RESERVA', bigSize: 34 })}${D.barrel(220)}</div>`, artTop: 600, sub: t.cover.sub }),
  scenes: (t) => {
    const L = (i) => t.scenes[i].labels;
    return [
      { titleSize: 100, vis: K.figure({ art: scene(760, 370, [[E.labelBottle(150, { top: 'Spain', big: 'Rioja', small: 'DOCa', bigSize: 34 }), 150, 0, 170, 370], [D.barrel(260), 380, 90, 280, 260, 's2']]), chips: [{ text: L(0).terms, at: 's2' }] }) },
      { titleSize: 120, vis: K.figure({ art: scene(760, 290, [[D.glassPhoto(150, 'ruby'), 300, 0, 160, 290]]), chips: [{ text: L(1).none, at: 's2' }, { text: L(1).fruit, at: 's2+1.2' }, { text: L(1).gen, at: 's3' }] }) },
      { titleSize: 110, vis: K.bars([{ label: L(2).cr, total: 24, part: 6, value: L(2).crV, at: 's2' }, { label: L(2).re, total: 36, part: 12, value: L(2).reV, at: 's3' }, { label: L(2).gr, total: 60, part: 18, value: L(2).grV, at: 's4' }], { max: 72, partLabel: L(2).legend }) },
      { titleSize: 110, vis: K.figure({ art: scene(760, 370, [[D.barrel(300), 100, 40, 330, 320], [D.glassPhoto(160, 'ruby'), 480, 0, 210, 370, 's2']]), chips: [{ text: L(3).oak, at: 's1+1' }, { text: L(3).soft, at: 's2' }] }) },
      { titleSize: 110, vis: K.figure({ art: scene(760, 370, [[D.glassPhoto(170, 'tawny'), 290, 0, 220, 370]]), chips: [{ text: L(4).tert, at: 's1+1' }, { text: L(4).dev, at: 's2' }] }) },
      { titleSize: 110, vis: K.list([{ icon: E.labelBottle(80, { top: 'Spain', big: 'Rioja', small: 'DOCa', bigSize: 34 }), title: L(5).rioja, sub: L(5).riojaSub, at: 's1' }, { icon: K.I.star(), title: L(5).gr, sub: L(5).grSub, at: 's2' }]) },
      { titleSize: 110, vis: K.bars([{ label: L(6).cr, total: 24, part: 6, value: '24 / 6', at: 's1' }, { label: L(6).re, total: 36, part: 12, value: '36 / 12', at: 's1+1' }, { label: L(6).gr, total: 60, part: 18, value: '60 / 18', at: 's1+2' }], { max: 72, partLabel: L(6).legend }) },
    ];
  },
};
