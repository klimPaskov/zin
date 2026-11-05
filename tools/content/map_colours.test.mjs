// Tests of the map colours of the realms (lib/map_colours.mjs, data/world/map_colours.json): every realm has its own colour, neighbours
// differ strongly, and Zol's Mistake is near-black. The real-data tests read the map of the repository (provinces.bmp, history/states).
import test from 'node:test';
import assert from 'node:assert/strict';
import { countryTable } from './lib/roster.mjs';
import { ZIN } from './lib/paths.mjs';
import { assignMapColours, neighbourPairs, measureMapColours, srgbToLab, labToSrgb, deltaE76, hexToRgb, MAP_COLOURS } from './lib/map_colours.mjs';

const T = MAP_COLOURS.thresholds;
const countries = countryTable();
const tags = countries.map(c => c.tag);
const pairs = neighbourPairs(ZIN, tags);
const assignment = assignMapColours(countries, { zin: ZIN });
const measured = measureMapColours(assignment, pairs, T);

test('CIELAB conversion: white is L 100, black is L 0, and an sRGB colour survives a round trip', () => {
  const white = srgbToLab([255, 255, 255]), black = srgbToLab([0, 0, 0]);
  assert.ok(Math.abs(white[0] - 100) < 0.1, `white L ${white[0]}`);
  assert.ok(Math.abs(black[0]) < 0.1, `black L ${black[0]}`);
  for (const rgb of [[47, 93, 138], [212, 173, 69], [10, 10, 12]]) {
    const back = labToSrgb(srgbToLab(rgb));
    assert.deepEqual(back, rgb);
  }
  assert.equal(deltaE76(white, white), 0);
});

test('Negative: identical colours and close neighbours are caught by the same check the build uses', () => {
  const same = new Map([['AAA', { rgb: [90, 90, 96] }], ['BBB', { rgb: [90, 90, 96] }], ['CCC', { rgb: [200, 40, 40] }]]);
  const m = measureMapColours(same, [['AAA', 'CCC']], T);
  assert.equal(m.distinct, 2);
  assert.equal(m.duplicateGroups.length, 1);
  assert.equal(m.identicalPairs, 1);
  const close = new Map([['AAA', { rgb: [100, 100, 100] }], ['BBB', { rgb: [110, 104, 100] }]]);
  const n = measureMapColours(close, [['AAA', 'BBB']], T);
  assert.equal(n.nearNeighbours.length, 1, 'a neighbour pair below the floor is reported');
});

test('Every realm of the roster has a colour, and the colours are distinct from each other', () => {
  assert.equal(assignment.size, countries.length);
  assert.deepEqual(measured.duplicateGroups, [], 'no two realms share an RGB colour');
  assert.equal(measured.identicalPairs, 0, `no two realms closer than ${T.distinct_delta_e} Delta E`);
  assert.equal(measured.distinct, countries.length);
});

test('Neighbouring realms (sharing a land border) differ by at least the neighbour floor', () => {
  assert.ok(pairs.length > 0, 'the province map yields land neighbour pairs');
  assert.deepEqual(measured.nearNeighbours, [], `neighbour pairs below ${T.neighbour_delta_e} Delta E`);
});

test('Zol\'s Mistake is near-black: the override is kept and its lightness is below 10', () => {
  const zol = assignment.get('ZOL');
  assert.equal(zol.source, 'override');
  assert.deepEqual(zol.rgb, MAP_COLOURS.overrides.ZOL.rgb);
  assert.ok(srgbToLab(zol.rgb)[0] < 10, `ZOL lightness ${srgbToLab(zol.rgb)[0]}`);
});

test('Each realm stays near its banner colour, and every interface colour is at least the lightness floor', () => {
  const worst = countries.map(c => {
    const a = assignment.get(c.tag);
    return { tag: c.tag, de: a.source === 'override' ? 0 : deltaE76(srgbToLab(a.rgb), srgbToLab(hexToRgb(a.banner))) };
  }).sort((x, y) => y.de - x.de)[0];
  assert.ok(worst.de <= 40, `${worst.tag} moved ${worst.de.toFixed(1)} Delta E from its banner`);
  for (const a of assignment.values()) assert.ok(srgbToLab(a.uiRgb)[0] >= T.ui_min_lightness - 1, 'interface colour lifted');
});

test('The assignment is deterministic: a second run gives the same colours', () => {
  const again = assignMapColours(countries, { zin: ZIN });
  for (const tag of tags) assert.deepEqual(again.get(tag).rgb, assignment.get(tag).rgb, tag);
});
