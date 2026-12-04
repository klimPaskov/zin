// Tests of the map colours of the realms (lib/map_colours.mjs, data/world/map_colours.json): every realm has its own colour, neighbours
// differ strongly and never read as one colour, no land is the colour of the sea, lakes or rivers, and Umbravel is near-black. The
// real-data tests read the map of the repository (provinces.bmp, history/states, rivers.bmp, map/terrain/colormap_water_0.dds).
import test from 'node:test';
import assert from 'node:assert/strict';
import { countryTable } from './lib/roster.mjs';
import { ZIN } from './lib/paths.mjs';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { assignMapColours, neighbourPairs, measureMapColours, srgbToLab, labToSrgb, deltaE76, deltaE2000, hexToRgb, MAP_COLOURS } from './lib/map_colours.mjs';
import { readBmp, readDdsRgba } from './lib/map_raster.mjs';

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

test('Umbravel is near-black: the override is kept and its lightness is below 10', () => {
  const zol = assignment.get('ZOL');
  assert.equal(zol.source, 'override');
  assert.deepEqual(zol.rgb, MAP_COLOURS.overrides.ZOL.rgb);
  assert.ok(srgbToLab(zol.rgb)[0] < 10, `ZOL lightness ${srgbToLab(zol.rgb)[0]}`);
});

test('Aenor is gold: the override is kept, and no neighbour of a fixed realm reads as its colour (the neighbour is the one moved)', () => {
  const aen = assignment.get('AEN');
  assert.equal(aen.source, 'override');
  assert.deepEqual(aen.rgb, MAP_COLOURS.overrides.AEN.rgb);
  const fixed = new Set(Object.keys(MAP_COLOURS.overrides));
  assert.deepEqual(measured.twins.filter(p => fixed.has(p.a) || fixed.has(p.b)), []);
});

test('Each realm stays near its banner colour, and every interface colour is at least the lightness floor', () => {
  const heraldry = JSON.parse(readFileSync(new URL('./data/world/heraldry.json', import.meta.url), 'utf8'));
  const startHex = tag => {
    const s = MAP_COLOURS.starts?.[tag];
    if (!s) return assignment.get(tag).banner;
    const culture = heraldry.countries.find(c => c.tag === tag).culture;
    return heraldry.cultures[culture].palette.find(p => p.name === s.tincture).hex;
  };
  const drift = countries.map(c => {
    const a = assignment.get(c.tag);
    // measured from the start (the banner, or the culture tincture of `starts`) with its lightness brought into the band, which is where
    // the assignment starts (a banner read from a flag picture can be darker than the band)
    const b = srgbToLab(hexToRgb(startHex(c.tag))), start = [Math.min(T.lightness.max, Math.max(T.lightness.min, b[0])), b[1], b[2]];
    return { tag: c.tag, repaired: a.repaired, de: a.source === 'override' ? 0 : deltaE76(srgbToLab(a.rgb), start) };
  }).sort((x, y) => y.de - x.de);
  // a first-pass realm stays within 46 of its banner (Ronnadh stands at 42.8 since the chroma floor and the lower ceiling of 15 November 2026); a realm lifted out of the colour of water or
  // of a neighbour twin has to leave its own colour, and may go up to 60
  const first = drift.find(d => !d.repaired), lifted = drift.find(d => d.repaired);
  assert.ok(first.de <= 46, `${first.tag} moved ${first.de.toFixed(1)} Delta E from its banner`);
  assert.ok(!lifted || lifted.de <= 60, `${lifted?.tag} was lifted ${lifted?.de.toFixed(1)} Delta E from its banner`);
  for (const a of assignment.values()) assert.ok(srgbToLab(a.uiRgb)[0] >= T.ui_min_lightness - 1, 'interface colour lifted');
});

test('No realm is white, grey or snow-pale on the map: every colour has chroma and sits under the lightness ceiling (overrides apart)', () => {
  const fixed = new Set(Object.keys(MAP_COLOURS.overrides));
  for (const [tag, a] of assignment) {
    if (fixed.has(tag)) continue;
    const [L, A, B] = srgbToLab(a.rgb);
    assert.ok(Math.hypot(A, B) >= T.min_chroma - 0.5, `${tag} chroma ${Math.hypot(A, B).toFixed(1)}`);
    assert.ok(L <= T.lightness.max + 0.5, `${tag} lightness ${L.toFixed(1)}`);
  }
});

test('The assignment is deterministic: a second run gives the same colours', () => {
  const again = assignMapColours(countries, { zin: ZIN });
  for (const tag of tags) assert.deepEqual(again.get(tag).rgb, assignment.get(tag).rgb, tag);
});

test('CIEDE2000 matches the published test pairs (Sharma, Wu and Dalal 2005)', () => {
  for (const [p, q, want] of [
    [[50, 2.6772, -79.7751], [50, 0, -82.7485], 2.0425],
    [[50, 2.5, 0], [50, 0, -2.5], 4.3065],
    [[2.0776, 0.0795, -1.135], [0.9033, -0.0636, -0.5514], 0.9082],
    [[60.2574, -34.0099, 36.2677], [60.4626, -34.1751, 39.4387], 1.2644],
  ]) assert.ok(Math.abs(deltaE2000(p, q) - want) < 1e-3, `${deltaE2000(p, q)} for ${want}`);
});

test('Negative: land in the colour of water and neighbours that read as one colour are caught', () => {
  // Lerendor's old colour, strait blue (42, 90, 130), 5.9 from the lakes; two reds that pass the Delta E 1976 floor and that CIEDE2000 puts at 9.6
  const land = new Map([['LER', { rgb: [42, 90, 130] }], ['NET', { rgb: [130, 70, 60] }], ['NEZ', { rgb: [170, 50, 50] }]]);
  const m = measureMapColours(land, [['NET', 'NEZ']], T);
  assert.ok(m.nearWater.some(w => w.tag === 'LER' && w.water === 'lake'), 'strait blue is within the floor of the lakes');
  assert.deepEqual(m.nearNeighbours, [], 'the reds pass the 1976 floor');
  assert.equal(m.twins.length, 1, 'and still read as one colour');
});

test('No realm is the colour of the sea, a lake or a river as the game draws them', () => {
  assert.deepEqual(Object.keys(MAP_COLOURS.water.colours), ['sea', 'lake', 'river']);
  assert.deepEqual(measured.nearWater, [], `realms within ${T.water_delta_e} Delta E of the water`);
});

test('No two bordering realms read as one colour (CIEDE2000)', () => {
  assert.deepEqual(measured.twins, [], `neighbour pairs below ${T.neighbour_twin_delta_e2000} CIEDE2000`);
});

test('Lerendor takes the kelp green of the Leren palette, not the strait blue of its banner, and its lands do not read as lakes', () => {
  const ler = assignment.get('LER');
  assert.equal(ler.source, 'culture');
  assert.equal(MAP_COLOURS.starts.LER.tincture, 'kelp green');
  const lab = srgbToLab(ler.rgb);
  for (const [kind, rgb] of Object.entries(MAP_COLOURS.water.colours)) assert.ok(deltaE76(lab, srgbToLab(rgb)) >= T.water_delta_e, `Lerendor against the ${kind}`);
});

test('The stored water colours are the colours of the water map (a new colormap_water_0.dds must update map_colours.json)', async () => {
  const kind = new Map();
  for (const line of readFileSync(path.join(ZIN, 'map/definition.csv'), 'utf8').split(/\r?\n/)) {
    const f = line.split(';');
    if (f.length >= 5) kind.set((Number(f[1]) << 16) | (Number(f[2]) << 8) | Number(f[3]), f[4]);
  }
  const provinces = readBmp(readFileSync(path.join(ZIN, 'map/provinces.bmp')));
  const rivers = readBmp(readFileSync(path.join(ZIN, 'map/rivers.bmp')));
  const water = await readDdsRgba(readFileSync(path.join(ZIN, 'map/terrain/colormap_water_0.dds')));
  const sx = water.width / provinces.width, sy = water.height / provinces.height;
  const samples = { sea: [], lake: [], river: [] };
  for (let y = 0; y < provinces.height; y += 3) for (let x = 0; x < provinces.width; x += 3) {
    const i = y * provinces.width + x;
    const k = kind.get((provinces.data[i * 3] << 16) | (provinces.data[i * 3 + 1] << 8) | provinces.data[i * 3 + 2]);
    // rivers.bmp is indexed: 0 to 11 are river pixels, 254 and 255 land and water
    const cls = k === 'sea' ? 'sea' : k === 'lake' ? 'lake' : (rivers.channels === 1 && rivers.data[i] < 12) ? 'river' : null;
    if (!cls) continue;
    const j = (Math.min(water.height - 1, Math.floor(y * sy)) * water.width + Math.min(water.width - 1, Math.floor(x * sx))) * 4;
    samples[cls].push([water.data[j], water.data[j + 1], water.data[j + 2]]);
  }
  const median = a => [0, 1, 2].map(c => { const v = a.map(p => p[c]).sort((p, q) => p - q); return v[Math.floor(v.length / 2)]; });
  for (const [cls, stored] of Object.entries(MAP_COLOURS.water.colours)) {
    assert.ok(samples[cls].length > 1000, `${cls}: ${samples[cls].length} samples`);
    const now = median(samples[cls]);
    assert.ok(deltaE76(srgbToLab(now), srgbToLab(stored)) < 2, `${cls}: the map draws ${now.join(',')}, map_colours.json stores ${stored.join(',')}`);
  }
});
