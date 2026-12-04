// The map colours of the realms: the colour of each country file (the political map) and its interface colour (color_ui).
//
//   assignMapColours(countries, { zin }) -> Map tag -> { rgb, uiRgb, banner, source }
//       rgb      the map colour; uiRgb the interface colour (rgb with lightness raised to thresholds.ui_min_lightness)
//       repaired true when the second pass placed it again (water, twin, culture start or a clash with one)
//       source   'override' (data/world/map_colours.json), 'banner' (the realm's own field tincture, unchanged), 'culture' (the start
//                tincture of map_colours.json starts, unchanged) or 'nudged'
//   neighbourPairs(zin, tags) -> sorted [tagA, tagB] pairs of realms that share a land border (provinces.bmp, states, definition.csv)
//   measureMapColours(assignment, pairs, thresholds, water) -> counts of distinct colours, duplicate groups, close pairs, near neighbours,
//       neighbour twins (CIEDE2000 below neighbour_twin_delta_e2000) and
//       realms near the water (sea, lake and river as the game draws them: map_colours.json water.colours)
//   deltaE76, deltaE2000, srgbToLab, labToSrgb, hexToRgb
//
// The rule (data/world/map_colours.json holds the thresholds and the rule text): every realm starts from its banner's dominant tincture,
// its lightness clamped to the band; realms are placed in a fixed order (most land neighbours first, then tag); each takes the colour nearest
// its banner that is at least `neighbour_delta_e` from each realm it borders, at least `distinct_delta_e` from every other placed realm and
// (second pass) at least `water_delta_e` from each water colour, so no land reads as sea, lake or river: the realms that the first pass left
// in the colour of water are placed again with that floor too, as is the later realm of each pair of neighbours whose colours read as one
// (CIEDE2000 below `neighbour_twin_delta_e2000`), and every other realm keeps its colour. A realm named in `starts` is placed
// first in the second pass, from that tincture of its culture's palette instead of its banner ground (a sea realm whose banner is the sea's
// colour), and the realms that clash with that tincture are placed again after it.
// Candidates are the banner colour itself and then a grid of the sRGB cube, so the result is the same on every run.
import { readFileSync } from 'node:fs';
import { loadMap, FRAME } from './map_features.mjs';
import { ZIN } from './paths.mjs';

const CONFIG_FILE = new URL('../data/world/map_colours.json', import.meta.url);
const HERALDRY_FILE = new URL('../data/world/heraldry.json', import.meta.url);
// The banner ground of the realms that came from the roster additions (heraldry/additions_banners.mjs): heraldry.json designs the first 155 realms only.
const ADDITION_BANNERS_FILE = new URL('../data/world/heraldry_additions_banners.json', import.meta.url);
export const MAP_COLOURS = JSON.parse(readFileSync(CONFIG_FILE, 'utf8'));

export const hexToRgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));

// ---------------------------------------------------------------------------------------------------------- colour spaces
const WHITE = [0.95047, 1.0, 1.08883];
const DELTA = 6 / 29;
const toLinear = c => { const v = c / 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
const fromLinear = v => { const c = v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055; return Math.min(255, Math.max(0, Math.round(c * 255))); };

export function srgbToLab([r, g, b]) {
  const R = toLinear(r), G = toLinear(g), B = toLinear(b);
  const X = (0.4124564 * R + 0.3575761 * G + 0.1804375 * B) / WHITE[0];
  const Y = 0.2126729 * R + 0.7151522 * G + 0.0721750 * B;
  const Z = (0.0193339 * R + 0.1191920 * G + 0.9503041 * B) / WHITE[2];
  const f = t => (t > DELTA ** 3 ? Math.cbrt(t) : t / (3 * DELTA ** 2) + 4 / 29);
  const fx = f(X), fy = f(Y), fz = f(Z);
  return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)];
}

export function labToSrgb([L, a, b]) {
  const fy = (L + 16) / 116, fx = fy + a / 500, fz = fy - b / 200;
  const finv = t => (t > DELTA ? t ** 3 : 3 * DELTA ** 2 * (t - 4 / 29));
  const X = finv(fx) * WHITE[0], Y = L > 8 ? fy ** 3 : L / (24389 / 27), Z = finv(fz) * WHITE[2];
  const R = 3.2404542 * X - 1.5371385 * Y - 0.4985314 * Z;
  const G = -0.9692660 * X + 1.8760108 * Y + 0.0415560 * Z;
  const B = 0.0556434 * X - 0.2040259 * Y + 1.0572252 * Z;
  return [fromLinear(R), fromLinear(G), fromLinear(B)];
}

export const deltaE76 = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);

// CIEDE2000 (Sharma, Wu and Dalal 2005): Delta E with the corrections for hue, chroma and lightness that make equal numbers look equally
// different. Delta E 1976 overstates the difference of saturated colours, so two bordering reds or greens can pass the 1976 floor and still
// read as one realm; the neighbour twin floor is measured with this.
export function deltaE2000([L1, a1, b1], [L2, a2, b2]) {
  const rad = Math.PI / 180, C1 = Math.hypot(a1, b1), C2 = Math.hypot(a2, b2), Cm = (C1 + C2) / 2;
  const G = 0.5 * (1 - Math.sqrt(Cm ** 7 / (Cm ** 7 + 25 ** 7)));
  const ap1 = (1 + G) * a1, ap2 = (1 + G) * a2, Cp1 = Math.hypot(ap1, b1), Cp2 = Math.hypot(ap2, b2);
  const hue = (b, a) => { const v = Math.atan2(b, a) / rad; return v < 0 ? v + 360 : v; };
  const hp1 = Cp1 === 0 ? 0 : hue(b1, ap1), hp2 = Cp2 === 0 ? 0 : hue(b2, ap2);
  const dL = L2 - L1, dC = Cp2 - Cp1;
  let dh = 0;
  if (Cp1 * Cp2 !== 0) { dh = hp2 - hp1; if (dh > 180) dh -= 360; else if (dh < -180) dh += 360; }
  const dH = 2 * Math.sqrt(Cp1 * Cp2) * Math.sin(dh * rad / 2);
  const Lm = (L1 + L2) / 2, Cpm = (Cp1 + Cp2) / 2;
  let hm = hp1 + hp2;
  if (Cp1 * Cp2 !== 0) hm = Math.abs(hp1 - hp2) > 180 ? (hp1 + hp2 + (hp1 + hp2 < 360 ? 360 : -360)) / 2 : (hp1 + hp2) / 2;
  const T = 1 - 0.17 * Math.cos((hm - 30) * rad) + 0.24 * Math.cos(2 * hm * rad) + 0.32 * Math.cos((3 * hm + 6) * rad) - 0.2 * Math.cos((4 * hm - 63) * rad);
  const dTheta = 30 * Math.exp(-(((hm - 275) / 25) ** 2));
  const RC = 2 * Math.sqrt(Cpm ** 7 / (Cpm ** 7 + 25 ** 7));
  const SL = 1 + 0.015 * (Lm - 50) ** 2 / Math.sqrt(20 + (Lm - 50) ** 2), SC = 1 + 0.045 * Cpm, SH = 1 + 0.015 * Cpm * T;
  const RT = -Math.sin(2 * dTheta * rad) * RC;
  return Math.sqrt((dL / SL) ** 2 + (dC / SC) ** 2 + (dH / SH) ** 2 + RT * (dC / SC) * (dH / SH));
}

// ---------------------------------------------------------------------------------------------------------- neighbours
// Land provinces of two realms that share an edge, scanned right and down over the frame (no wrap across the frame edge).
export function neighbourPairs(zin, tags) {
  const map = loadMap(zin), realms = new Set(tags), ownerOf = new Map();
  const owner = p => {
    if (ownerOf.has(p)) return ownerOf.get(p);
    let o = null;
    if (map.typeOf.get(p) === 'land' && map.provinceState.has(p)) o = map.byId.get(map.provinceState.get(p)).owner;
    if (!realms.has(o)) o = null;
    ownerOf.set(p, o);
    return o;
  };
  const pairs = new Set();
  const pair = (a, b) => { if (a && b && a !== b) pairs.add(a < b ? `${a}|${b}` : `${b}|${a}`); };
  const { width, height } = FRAME;
  let prevRow = null;
  for (let y = 0; y < height; y++) {
    const row = new Array(width);
    for (let x = 0; x < width; x++) row[x] = owner(map.provinceAt(x, y));
    for (let x = 0; x < width; x++) {
      if (x + 1 < width) pair(row[x], row[x + 1]);
      if (prevRow) pair(prevRow[x], row[x]);
    }
    prevRow = row;
  }
  return [...pairs].map(s => s.split('|')).sort((p, q) => (p[0] + p[1]) < (q[0] + q[1]) ? -1 : (p[0] + p[1]) > (q[0] + q[1]) ? 1 : 0);
}

// ---------------------------------------------------------------------------------------------------------- assignment
const clampLightness = (lab, { min, max }) => [Math.min(max, Math.max(min, lab[0])), lab[1], lab[2]];

// Every sRGB colour on the grid whose lightness lies in the band, in a fixed order.
function gridCandidates(step, { min, max }, minChroma = 0) {
  const levels = [];
  for (let v = 0; v < 255; v += step) levels.push(v);
  levels.push(255);
  const out = [];
  for (const r of levels) for (const g of levels) for (const b of levels) {
    const lab = srgbToLab([r, g, b]);
    if (lab[0] >= min && lab[0] <= max && Math.hypot(lab[1], lab[2]) >= minChroma) out.push({ rgb: [r, g, b], lab });
  }
  return out;
}

export function assignMapColours(countries, { zin = ZIN, config = MAP_COLOURS } = {}) {
  const t = config.thresholds, band = t.lightness;
  const heraldry = JSON.parse(readFileSync(HERALDRY_FILE, 'utf8'));
  // A realm's map colour starts from its banner ground; a ground that is white, grey or black (chroma under min_chroma) gives land that
  // reads as snow or bare stone on the political map, so such a realm starts from the first tincture of its field that has colour
  // (owner, 15 November 2026: the map is a main priority; Kingson, Hunhun and the Klungori Guard were near-white).
  const minChroma = t.min_chroma ?? 0;
  const chromaOf = lab => Math.hypot(lab[1], lab[2]);
  const groundOf = c => (c.field.tinctures.find(x => chromaOf(srgbToLab(hexToRgb(x.hex))) >= minChroma) ?? c.field.tinctures[0]).hex;
  const bannerOf = new Map(heraldry.countries.map(c => [c.tag, groundOf(c)]));
  for (const [tag, hex] of Object.entries(JSON.parse(readFileSync(ADDITION_BANNERS_FILE, 'utf8')).banners)) if (!bannerOf.has(tag)) bannerOf.set(tag, hex);
  const tags = countries.map(c => c.tag);
  for (const tag of tags) if (!bannerOf.has(tag)) throw new Error(`Map colours: realm ${tag} has no banner in heraldry.json or heraldry_additions_banners.json`);
  const pairs = neighbourPairs(zin, tags);
  const adjacent = new Map(tags.map(tag => [tag, new Set()]));
  for (const [a, b] of pairs) { adjacent.get(a).add(b); adjacent.get(b).add(a); }

  const placed = new Map(); // tag -> { rgb, lab, source, banner }
  for (const [tag, o] of Object.entries(config.overrides ?? {})) {
    if (!bannerOf.has(tag)) throw new Error(`Map colours: override for unknown realm ${tag}`);
    placed.set(tag, { rgb: o.rgb, lab: srgbToLab(o.rgb), source: 'override', banner: bannerOf.get(tag) });
  }
  // A realm whose banner ground is the colour of water starts from another tincture of its own culture's palette (config.starts).
  const startOf = new Map();
  for (const [tag, s] of Object.entries(config.starts ?? {})) {
    const record = heraldry.countries.find(c => c.tag === tag);
    const tincture = record && heraldry.cultures?.[record.culture]?.palette?.find(p => p.name === s.tincture);
    if (!tincture) throw new Error(`Map colours: start for ${tag} names "${s.tincture}", which is not in its culture's palette`);
    startOf.set(tag, tincture.hex);
  }
  const water = Object.values(config.water?.colours ?? {}).map(rgb => srgbToLab(rgb));
  const clearOfWater = lab => water.every(w => deltaE76(lab, w) >= t.water_delta_e);
  const coarse = gridCandidates(t.grid_step, band, minChroma);
  const fine = gridCandidates(t.repair_grid_step ?? t.grid_step, band, minChroma);
  // Places one realm: the first candidate (its start colour, then the grid nearest it) that keeps every floor against the realms placed so far.
  const place = (tag, { useStart, avoidWater, grid, lightnessWeight = 1, twinFloor = 0 }) => {
    const bannerRgb = hexToRgb((useStart && startOf.get(tag)) || bannerOf.get(tag));
    const bannerLab = srgbToLab(bannerRgb);
    const startRgb = labToSrgb(clampLightness(bannerLab, band));
    const start = srgbToLab(startRgb);
    const distance = grid.map(c => Math.hypot((c.lab[0] - start[0]) * lightnessWeight, c.lab[1] - start[1], c.lab[2] - start[2]));
    const idx = grid.map((_, i) => i).sort((i, j) => (distance[i] - distance[j]) || (i - j));
    const candidates = [{ rgb: startRgb, lab: start }, ...idx.map(i => grid[i])];
    const neighbours = adjacent.get(tag);
    let chosen = null;
    for (const c of candidates) {
      let ok = (!avoidWater || clearOfWater(c.lab)) && chromaOf(c.lab) >= minChroma;
      if (ok) for (const [other, p] of placed) {
        const need = neighbours.has(other) ? t.neighbour_delta_e : t.distinct_delta_e;
        if (deltaE76(c.lab, p.lab) < need || (twinFloor && neighbours.has(other) && deltaE2000(c.lab, p.lab) < twinFloor)) { ok = false; break; }
      }
      if (ok) { chosen = c; break; }
    }
    if (!chosen) throw new Error(`Map colours: no colour for ${tag} keeps ${t.neighbour_delta_e} from its neighbours, ${t.distinct_delta_e} from the rest and ${t.water_delta_e} from the water`);
    const source = chosen.rgb.join(',') !== bannerRgb.join(',') ? 'nudged' : (useStart && startOf.has(tag)) ? 'culture' : 'banner';
    placed.set(tag, { rgb: chosen.rgb, lab: chosen.lab, source, banner: bannerOf.get(tag) });
  };
  const order = tags.filter(tag => !placed.has(tag))
    .sort((a, b) => (adjacent.get(b).size - adjacent.get(a).size) || (a < b ? -1 : a > b ? 1 : 0));
  // First pass: every realm from its banner, by the neighbour and distinct floors.
  for (const tag of order) place(tag, { useStart: false, avoidWater: false, grid: coarse });
  // Second pass, a local repair; every realm it does not lift keeps its first-pass colour. Lifted are: each realm in `starts`, the realms
  // whose colour is too close to a starts realm's culture tincture (its neighbours by the neighbour floor, the rest by the distinct floor),
  // the realms that came out in the colour of water, and the later realm of each neighbour twin. The starts realms are placed first, from their culture tincture; then the others in
  // the first-pass order, all with the water floor too, on the finer grid of repair_grid_step (so a lifted realm finds a free colour near its
  // own), ranked with lightness counting repair_lightness_weight of hue and chroma (so it goes lighter or darker before it changes hue).
  const startLab = tag => srgbToLab(labToSrgb(clampLightness(srgbToLab(hexToRgb(startOf.get(tag))), band)));
  const starts = order.filter(tag => startOf.has(tag));
  const clashes = tag => starts.some(s => s !== tag && deltaE76(placed.get(tag).lab, startLab(s)) < (adjacent.get(s).has(tag) ? t.neighbour_delta_e : t.distinct_delta_e));
  // a twin: a realm whose colour reads as that of a neighbour placed before it (CIEDE2000 below neighbour_twin_delta_e2000); the later one is lifted
  const rank = new Map(order.map((tag, i) => [tag, i]));
  // (a realm fixed by an override has no rank and counts as placed before every other, so its neighbour is the one lifted)
  const twin = tag => [...adjacent.get(tag)].some(o => (rank.get(o) ?? -1) < rank.get(tag) && placed.has(o) && deltaE2000(placed.get(tag).lab, placed.get(o).lab) < t.neighbour_twin_delta_e2000);
  const rest = order.filter(tag => !startOf.has(tag) && (clashes(tag) || !clearOfWater(placed.get(tag).lab) || twin(tag)));
  const repair = { avoidWater: true, grid: fine, lightnessWeight: t.repair_lightness_weight ?? 1, twinFloor: t.neighbour_twin_delta_e2000 };
  const repaired = new Set([...starts, ...rest]);
  for (const tag of repaired) placed.delete(tag);
  for (const tag of starts) place(tag, { useStart: true, ...repair });
  for (const tag of rest) place(tag, { useStart: false, ...repair });

  const out = new Map();
  for (const tag of tags) {
    const p = placed.get(tag);
    const lifted = [Math.max(p.lab[0], t.ui_min_lightness), p.lab[1], p.lab[2]];
    out.set(tag, { rgb: p.rgb, uiRgb: labToSrgb(lifted), banner: p.banner, source: p.source, repaired: repaired.has(tag) });
  }
  return out;
}

// ---------------------------------------------------------------------------------------------------------- measurement
export function measureMapColours(assignment, pairs, thresholds = MAP_COLOURS.thresholds, water = MAP_COLOURS.water?.colours ?? {}) {
  const entries = [...assignment].map(([tag, v]) => ({ tag, rgb: v.rgb, lab: srgbToLab(v.rgb) }));
  const byKey = new Map();
  for (const e of entries) byKey.set(e.rgb.join(','), [...(byKey.get(e.rgb.join(',')) ?? []), e.tag]);
  const duplicateGroups = [...byKey.values()].filter(g => g.length > 1);
  const lab = new Map(entries.map(e => [e.tag, e.lab]));
  let identicalPairs = 0, lowest = { de: Infinity, a: null, b: null };
  for (let i = 0; i < entries.length; i++) for (let j = i + 1; j < entries.length; j++) {
    const de = deltaE76(entries[i].lab, entries[j].lab);
    if (de < thresholds.distinct_delta_e) identicalPairs++;
    if (de < lowest.de) lowest = { de, a: entries[i].tag, b: entries[j].tag };
  }
  const nearNeighbours = [], twins = [];
  for (const [a, b] of pairs) {
    const de = deltaE76(lab.get(a), lab.get(b));
    if (de < thresholds.neighbour_delta_e) nearNeighbours.push({ a, b, de: Math.round(de * 10) / 10 });
    const de2000 = deltaE2000(lab.get(a), lab.get(b));
    if (de2000 < thresholds.neighbour_twin_delta_e2000) twins.push({ a, b, de2000: Math.round(de2000 * 10) / 10 });
  }
  const nearWater = [];
  for (const e of entries) for (const [kind, rgb] of Object.entries(water)) {
    const de = deltaE76(e.lab, srgbToLab(rgb));
    if (de < thresholds.water_delta_e) nearWater.push({ tag: e.tag, water: kind, de: Math.round(de * 10) / 10 });
  }
  return { realms: entries.length, distinct: byKey.size, duplicateGroups, identicalPairs, neighbourPairs: pairs.length, nearNeighbours, twins, nearWater, lowest };
}
