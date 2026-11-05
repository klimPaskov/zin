// The map colours of the realms: the colour of each country file (the political map) and its interface colour (color_ui).
//
//   assignMapColours(countries, { zin }) -> Map tag -> { rgb, uiRgb, banner, source }
//       rgb      the map colour; uiRgb the interface colour (rgb with lightness raised to thresholds.ui_min_lightness)
//       source   'override' (data/world/map_colours.json), 'banner' (the realm's own field tincture, unchanged) or 'nudged'
//   neighbourPairs(zin, tags) -> sorted [tagA, tagB] pairs of realms that share a land border (provinces.bmp, states, definition.csv)
//   measureMapColours(assignment, pairs, thresholds) -> counts of distinct colours, duplicate groups, close pairs and near neighbours
//   deltaE76, srgbToLab, labToSrgb, hexToRgb
//
// The rule (data/world/map_colours.json holds the thresholds and the rule text): every realm starts from its banner's dominant tincture,
// its lightness clamped to the band; realms are placed in a fixed order (most land neighbours first, then tag); each takes the colour nearest
// its banner that is at least `neighbour_delta_e` from each realm it borders and at least `distinct_delta_e` from every other placed realm.
// Candidates are the banner colour itself and then a grid of the sRGB cube, so the result is the same on every run.
import { readFileSync } from 'node:fs';
import { loadMap, FRAME } from './map_features.mjs';
import { ZIN } from './paths.mjs';

const CONFIG_FILE = new URL('../data/world/map_colours.json', import.meta.url);
const HERALDRY_FILE = new URL('../data/world/heraldry.json', import.meta.url);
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
function gridCandidates(step, { min, max }) {
  const levels = [];
  for (let v = 0; v < 255; v += step) levels.push(v);
  levels.push(255);
  const out = [];
  for (const r of levels) for (const g of levels) for (const b of levels) {
    const lab = srgbToLab([r, g, b]);
    if (lab[0] >= min && lab[0] <= max) out.push({ rgb: [r, g, b], lab });
  }
  return out;
}

export function assignMapColours(countries, { zin = ZIN, config = MAP_COLOURS } = {}) {
  const t = config.thresholds, band = t.lightness;
  const heraldry = JSON.parse(readFileSync(HERALDRY_FILE, 'utf8'));
  const bannerOf = new Map(heraldry.countries.map(c => [c.tag, c.field.tinctures[0].hex]));
  const tags = countries.map(c => c.tag);
  for (const tag of tags) if (!bannerOf.has(tag)) throw new Error(`Map colours: realm ${tag} has no banner in heraldry.json`);
  const pairs = neighbourPairs(zin, tags);
  const adjacent = new Map(tags.map(tag => [tag, new Set()]));
  for (const [a, b] of pairs) { adjacent.get(a).add(b); adjacent.get(b).add(a); }

  const placed = new Map(); // tag -> { rgb, lab, source, banner }
  for (const [tag, o] of Object.entries(config.overrides ?? {})) {
    if (!bannerOf.has(tag)) throw new Error(`Map colours: override for unknown realm ${tag}`);
    placed.set(tag, { rgb: o.rgb, lab: srgbToLab(o.rgb), source: 'override', banner: bannerOf.get(tag) });
  }
  const grid = gridCandidates(t.grid_step, band);
  const order = tags.filter(tag => !placed.has(tag))
    .sort((a, b) => (adjacent.get(b).size - adjacent.get(a).size) || (a < b ? -1 : a > b ? 1 : 0));
  for (const tag of order) {
    const bannerRgb = hexToRgb(bannerOf.get(tag));
    const bannerLab = srgbToLab(bannerRgb);
    const startRgb = labToSrgb(clampLightness(bannerLab, band));
    const start = srgbToLab(startRgb);
    const distance = grid.map(c => deltaE76(c.lab, start));
    const idx = grid.map((_, i) => i).sort((i, j) => (distance[i] - distance[j]) || (i - j));
    const candidates = [{ rgb: startRgb, lab: start }, ...idx.map(i => grid[i])];
    const neighbours = adjacent.get(tag);
    let chosen = null;
    for (const c of candidates) {
      let ok = true;
      for (const [other, p] of placed) {
        const need = neighbours.has(other) ? t.neighbour_delta_e : t.distinct_delta_e;
        if (deltaE76(c.lab, p.lab) < need) { ok = false; break; }
      }
      if (ok) { chosen = c; break; }
    }
    if (!chosen) throw new Error(`Map colours: no colour for ${tag} keeps ${t.neighbour_delta_e} from its neighbours and ${t.distinct_delta_e} from the rest`);
    const source = chosen.rgb.join(',') === bannerRgb.join(',') ? 'banner' : 'nudged';
    placed.set(tag, { rgb: chosen.rgb, lab: chosen.lab, source, banner: bannerOf.get(tag) });
  }

  const out = new Map();
  for (const tag of tags) {
    const p = placed.get(tag);
    const lifted = [Math.max(p.lab[0], t.ui_min_lightness), p.lab[1], p.lab[2]];
    out.set(tag, { rgb: p.rgb, uiRgb: labToSrgb(lifted), banner: p.banner, source: p.source });
  }
  return out;
}

// ---------------------------------------------------------------------------------------------------------- measurement
export function measureMapColours(assignment, pairs, thresholds = MAP_COLOURS.thresholds) {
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
  const nearNeighbours = [];
  for (const [a, b] of pairs) {
    const de = deltaE76(lab.get(a), lab.get(b));
    if (de < thresholds.neighbour_delta_e) nearNeighbours.push({ a, b, de: Math.round(de * 10) / 10 });
  }
  return { realms: entries.length, distinct: byKey.size, duplicateGroups, identicalPairs, neighbourPairs: pairs.length, nearNeighbours, lowest };
}
