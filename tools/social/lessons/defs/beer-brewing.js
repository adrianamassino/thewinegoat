// Beer L1 · How beer is brewed. Facts: app/beer/b1 (four ingredients malt, water, hops, yeast; malting: steeping,
// germination (enzymes), kilning with warm air (colour, aromas); milling + hot water = mash, enzymes turn starch into
// sugars, wort vs spent grains; boil with hops, early for bitterness, late for aroma, rapid cooling; ale yeast fast,
// fairly warm, fruity/spicy; lager yeast slower, cooler, less aroma; carbonation from fermentation or added CO2;
// bottles, cans, kegs). No wine imagery; no hop-cone drawing (it reads like grapes): hop pellets instead.
'use strict';
const { D, E, K, scene } = require('./_kit');
module.exports = {
  course: 'beer', level: 1, bg: 'course', music: 'folk',
  imagery: 'Drawings: pint of golden beer, barley ear, grain pile, water drop, warm kiln air, brew kettle, hop pellets, yeast cells, bubbles, brown beer bottle',
  tile: (t) => ({ variant: 'solid', tone: 'course', arc: t.cover.arc, arcSize: 68, arcR: 1000, art: `<div style="display:flex;gap:30px;align-items:flex-end">${D.barley(90)}${D.beerGlass(200, 'gold')}</div>`, artTop: 620, sub: t.cover.sub }),
  scenes: (t) => {
    const L = (i) => t.scenes[i].labels;
    return [
      { titleSize: 120, vis: K.figure({ art: scene(760, 370, [[D.barley(90), 120, 10, 110, 360], [D.beerGlass(200, 'gold'), 280, 20, 220, 350], [K.I.pellets(), 520, 230, 200, 120, 's1+1.5']]), chips: [{ text: L(0).four, at: 's1' }] }) },
      { titleSize: 110, vis: K.steps([{ art: K.I.drop('#dff0fb'), label: L(1).steep, at: 's2', n: 1 }, { art: K.I.grainPile(), label: L(1).germ, at: 's2+1.6', n: 2 }, { art: K.I.warm(), label: L(1).kiln, at: 's3', n: 3 }]) },
      { titleSize: 110, vis: K.steps([{ art: K.I.grainPile(), label: L(2).grist, at: 's1', n: 1 }, { art: K.I.kettle(), label: L(2).mash, at: 's1+1.4', n: 2 }, { art: K.I.drop('#e8b84a'), label: L(2).wort, at: 's3', n: 3 }]) },
      { titleSize: 110, vis: K.figure({ art: scene(760, 290, [[K.I.kettle(), 160, 10, 240, 270], [K.I.pellets(), 440, 120, 240, 150, 's1+0.8']]), chips: [{ text: L(3).boil, at: 's1' }, { text: L(3).early, at: 's2' }, { text: L(3).late, at: 's2+1.5' }] }) },
      { titleSize: 110, vis: K.versus({ art: K.I.yeast(), title: L(4).leftT, rows: [L(4).l1, L(4).l2] }, { art: K.I.yeast(), title: L(4).rightT, rows: [L(4).r1, L(4).r2] }, { colAt: ['s2', 's3'], rowAt: [['s2', 's2+1'], ['s3', 's3+1']] }) },
      { titleSize: 110, vis: K.steps([{ art: K.I.bubbles(), label: L(5).carb, at: 's1', n: 1 }, { art: E.beerBottle(110, 'brown'), label: L(5).pack, at: 's1+2.5', n: 2 }], { artH: 300 }) },
      { titleSize: 110, vis: K.figure({ art: scene(760, 290, [[K.I.grainPile(), 20, 110, 170, 140], [K.I.kettle(), 210, 30, 160, 220], [K.I.pellets(), 390, 140, 160, 100], [D.beerGlass(150, 'gold'), 570, 10, 170, 270]]),
        chips: [{ text: L(6).a, at: 's1' }, { text: L(6).b, at: 's1+0.5' }, { text: L(6).c, at: 's1+1' }, { text: L(6).d, at: 's1+1.5' }] }) },
    ];
  },
};
