// The top bar against its concept (owner answer 208: "it has to be closer to the preview that was made for it"): every element of the
// generated bar stands on its box of concept b (data/ui/topbar_concept_boxes.json, measured at 1600 x 900) within 2 px, and equal pitches
// stay equal. docs/plans/interface_r3/lane_a/topbar_concept_map.md maps each concept element to the game's.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { X10, x10Geometry, conceptBoxes } from './ui_topbar_x10.mjs';
import { topbarOverrides } from './ui_topbar_layout.mjs';

const json = rel => JSON.parse(readFileSync(new URL(rel, import.meta.url), 'utf8'));
const K156 = json('../data/ui/topbar_k156.json'), CB = conceptBoxes(), TOL = 2;
const near = (a, b, what, tol = TOL) => { for (let i = 0; i < a.length; i++) assert.ok(Math.abs(a[i] - b[i]) <= tol, `${what}: [${a}] against the concept's [${b}] (within ${tol} px)`); };
const centre = b => [b[0] + b[2] / 2, b[1] + b[3] / 2];

test('concept: the bar is laid from the concept\'s boxes (concept mode on)', () => {
  assert.ok(X10.concept, 'topbar_b13.json concept');
  assert.equal(CB.screen.join('x'), '1600x900');
});

test('concept: the flag at the concept\'s field size in the housing\'s own opening; the housing near the concept\'s', () => {
  // the flag shows in the housing's opening (its mask, modules/ui_topbar_x10.mjs): the opening is the flag field the player sees
  const [x, y, w, h] = X10.housing.opening, [fx, fy, fw, fh] = CB.flag.field.inner;
  // the flag is the element: never smaller than the concept's field, its centre near the field's
  assert.ok(w >= fw - TOL && h >= fh - TOL, `the flag ${w} x ${h} no smaller than the concept's ${fw} x ${fh}`);
  near(centre([x, y, w, h]), centre([fx, fy, fw, fh]), 'the flag\'s centre', 3);
  // the housing is the carving round it (v4, drawn to the concept's opening share): at the concept's size
  near([0, 0, X10.housing.width, X10.housing.height], CB.flag.housing.outer, 'the housing');
});

test('concept: the seven values and the five lesser values on the concept\'s pills, their signs on its signs, one height per row', () => {
  const X = x10Geometry(X10.data, K156), vals = X.upper[0].vals;
  assert.equal(vals.length, CB.upper.values.length);
  vals.forEach((c, i) => {
    const cv = CB.upper.values[i];
    // a pill may only grow, to hold its widest real figure; its place and height are the concept's
    near([c.label[0], c.label[1], c.label[3]], [cv.outer[0], cv.outer[1], cv.outer[3]], `${c.v.key} pill`);
    assert.ok(c.label[2] >= cv.outer[2] - TOL, `${c.v.key} pill no narrower than the concept's (${c.label[2]} against ${cv.outer[2]})`);
    near(centre([...c.sign, X10.concept.sign, X10.concept.sign]), centre(cv.sign), `${c.v.key} sign centre`);
  });
  // the lesser values on the concept's pitch from its first, or on the date housing's option ii pitch (answer 224: the values closer)
  X.lesser.forEach((c, i) => {
    const cv = CB.upper.lesser[i], dx = X10.concept.lesserPitch ? CB.upper.lesser[0].outer[0] + i * X10.concept.lesserPitch - cv.outer[0] : 0;
    near([c.label[0], c.label[1], c.label[3]], [cv.outer[0] + dx, cv.outer[1], cv.outer[3]], `${c.key} pill`);
    assert.ok(c.label[2] >= cv.outer[2] - TOL && c.label[2] <= cv.outer[2] + TOL, `${c.key} pill width ${c.label[2]} against ${cv.outer[2]}`);
    near(centre([...c.sign, X10.concept.lesserSign, X10.concept.lesserSign]), centre([cv.sign[0] + dx, ...cv.sign.slice(1)]), `${c.key} sign centre`);
  });
  // one top and one height per row (the owner faulted inconsistent sizes)
  for (const row of [vals.map(c => c.label), X.lesser.map(c => c.label)]) assert.equal(new Set(row.map(l => `${l[1]}/${l[3]}`)).size, 1, 'one top and height per row');
});

test('concept: the window buttons at the concept\'s frame (47 x 39 at x 215, y 63), one pitch; the fourteen end where the concept\'s thirteen end', () => {
  // the spec (docs/plans/interface_r3/lane_a/topbar_224_spec.md, owner answer 224): the frame measured on the concept; the game's fourteen
  // on a 50 px pitch end at the concept's thirteenth's right edge (x 912), so the corner keeps the concept's place
  const B = { ...K156.layout.buttons, ...X10.data.layout.buttons }, n = B.groups.flat().length;
  const xs = [...Array(n).keys()].map(k => Math.round(B.x + k * B.pitch));
  near([xs[0], B.y, B.cell[0], B.cell[1]], [215, 63, 47, 39], 'the first frame');
  const pitches = xs.slice(1).map((x, i) => x - xs[i]);
  assert.ok(Math.max(...pitches) - Math.min(...pitches) <= 1, `equal pitches: ${pitches}`);
  assert.equal(n, CB.lower.buttons.length + 1, 'the game\'s fourteen buttons: the concept drew thirteen');
  near([xs[n - 1] + B.cell[0]], [215 + 12 * 54 + 47 + 2], 'the last frame\'s right edge');
  assert.ok(B.emblem >= 28, `glyphs at the concept's size (about 29 x 25): ${B.emblem}`);
});

test('concept: the corner on the concept\'s boxes: the year plate and three plates on one line, the large buttons on the next, the lantern ring', () => {
  const X = x10Geometry(X10.data, K156), S = X10.layout.strip, cc = X10.concept.corner, left = cc.x0 + S.field[0], top = S.field[1];
  const scr = b => [b[0] + left, b[1] + top, b[2], b[3]], K = CB.corner;
  near(scr(X.strip.age.label), K.yearPlate.outer, 'the year plate');
  near(scr(X.strip.m1.label), K.regency.outer, 'the word plate');
  K.values.forEach((v, i) => near(scr(X.strip[`m${i + 2}`].label).slice(0, 2), v.outer.slice(0, 2), `figure plate ${i + 1}`));
  // each large button's field (its seat less the gilt rim, centred) on the concept's field
  const E = X10.data.layout.end.buttons, cols = E.columns.map(c => cc.screen + c.x);
  K.buttons.forEach((b, i) => near([cols[i] + Math.round((E.size[0] - b.inner[2]) / 2), E.columns[i].rows[0] + Math.round((E.size[1] - b.inner[3]) / 2)], b.inner.slice(0, 2), `corner button ${i + 1} field`));
  // the panel key: a sixth seat on the same row and pitch, clear of the ring
  const key = left + S.panel[0];
  assert.equal(key - cols[cols.length - 1], cols[1] - cols[0], 'the panel key on the pitch');
  assert.ok(key + E.size[0] <= K.lantern.ring.outer[0], `the panel key (to ${key + E.size[0]}) clear of the ring (${K.lantern.ring.outer[0]})`);
  near([cc.ring.at[0], cc.ring.at[1]], [K.lantern.ring.outer[0], K.lantern.ring.outer[1]], 'the lantern ring', 6);
});

test('concept: the ratio bars stand under their pills, never over a figure (the 29 November render: the bars lay over the lower third of three pills)', () => {
  const raw = topbarOverrides()['interface/topbar.gui'].raw, row = X10.concept.valueRow, foot = row.top + row.h;
  const bars = ['industrial_ratio_bar', 'fuel_ratio_bar', 'supply_ratio_bar'];
  for (const b of bars) {
    const y = Number(/y\s*=\s*(-?\d+)/.exec(raw[b].position)[1]);
    assert.ok(y >= foot, `${b} at y ${y} starts at or below the pill row's foot (${foot})`);
  }
});
