// Spirits L1 · How spirits are made in four stages. Facts: app/spirits/s1 + s2 (four stages; sugar vs starch raw
// materials; fermentation: yeast -> alcohol + CO2 + congeners; ethanol boils lower than water; pot still: pot, still head,
// condenser; post-distillation: colourless new spirit, oak, flavours/sugar/colour, dilution with water).
// Imagery: no wine imagery (grain, sugar, yeast, stills, barrel, spirit bottle, tasting glass).
'use strict';
const { D, E, K, scene } = require('./_kit');
module.exports = {
  course: 'spirits', level: 1, bg: 'course', music: 'swing',
  imagery: 'Drawings: copper pot still, tasting glass of amber spirit, pile of grain, sugar cubes, yeast cells, bubbles, kettle, cloud of vapour, drop, column still, oak barrel, spirit bottle',
  tile: (t) => ({ variant: 'solid', tone: 'course', arc: t.cover.arc, arcSize: 64, arcR: 1000, art: `<div style="display:flex;gap:30px;align-items:flex-end">${D.potStill(300)}${D.glencairn(130, 'amber')}</div>`, artTop: 620, sub: t.cover.sub }),
  scenes: (t) => {
    const L = (i) => t.scenes[i].labels;
    return [
      { titleSize: 120, vis: K.figure({ art: scene(760, 370, [[D.potStill(330), 120, 10, 360, 360], [D.glencairn(150, 'amber'), 500, 120, 170, 250, 's1+1']]), chips: [{ text: L(0).four, at: 's2' }] }) },
      { titleSize: 110, vis: K.figure({ art: scene(760, 370, [[K.I.sugar(), 80, 80, 260, 260, 's2'], [K.I.grainPile(), 420, 120, 300, 220, 's3']]), chips: [{ text: L(1).sugar, at: 's2' }, { text: L(1).starch, at: 's3' }] }) },
      { titleSize: 110, vis: K.steps([{ art: K.I.sugar(), label: L(2).sugar, at: 's1', n: 1 }, { art: K.I.yeast(), label: L(2).yeast, at: 's2', n: 2 }, { art: K.I.bubbles(), label: L(2).out, at: 's2+1.2', n: 3 }]) },
      { titleSize: 110, vis: K.figure({ art: scene(760, 370, [[D.potStill(330), 200, 10, 360, 360], [K.I.flame(), 120, 230, 90, 130, 's2']]), chips: [{ text: L(3).boil, at: 's2' }, { text: L(3).strong, at: 's3' }] }) },
      { titleSize: 110, vis: K.steps([{ art: K.I.kettle(), label: L(4).pot, at: 's1', n: 1 }, { art: K.I.cloud(), label: L(4).head, at: 's2', n: 2 }, { art: K.I.drop('#eef6fa'), label: L(4).cond, at: 's2+1.4', n: 3 }]) },
      { titleSize: 104, vis: K.steps([{ art: D.barrel(200), label: L(5).oak, at: 's2+0.5', n: 1 }, { art: K.I.sugar(), label: L(5).add, at: 's2+1.5', n: 2 }, { art: K.I.drop('#eef6fa'), label: L(5).water, at: 's2+2.5', n: 3 }, { art: D.whiskyBottle(120), label: L(5).bottle, at: 's2+3.3', n: 4 }], { cols: 4, artH: 230 }) },
      { titleSize: 110, vis: K.figure({ art: scene(760, 290, [[K.I.grainPile(), 20, 120, 180, 140], [K.I.yeast(), 210, 90, 160, 170], [D.potStill(220), 380, 20, 200, 260], [D.barrel(160), 590, 110, 160, 160]]),
        chips: [{ text: L(6).a, at: 's1' }, { text: L(6).b, at: 's1+0.6' }, { text: L(6).c, at: 's1+1.2' }, { text: L(6).d, at: 's1+1.8' }] }) },
    ];
  },
};
