// The fog tint and sea-sparkle map (owner decision K130; MA-028): map/terrain/fow_rgb_waterspec_a.dds. Vanilla's is Earth-shaped and the
// engine stretches it over Aoaz; ZIN's is derived from its own map files, at half the map's size like vanilla's.
//
// RGB is a grey fog tint: on land a base grey shaded by the relief of map/heightmap.bmp (a hillshade from the light direction of the data
// file), on water a grey that brightens toward the coast; alpha is the sparkle on water, low near the coast and full on the open sea, and a
// flat low value on land. The levels are vanilla's, measured on its own map (data/map_derived.json, fow.vanilla). Nothing is invented: every
// texel follows from the heightmap and the water provinces (map/provinces.bmp with definition.csv), so the map follows every map write.
// Written as DXT5 with the full mip chain, as the game's own is: uncompressed with its mips it passes sixteen mebibytes at the
// K128 map's size and the game refuses the file (lib/map_raster.mjs, MAX_TEXTURE_FILE_BYTES).
//
//   coastDistance(water, w, h)       -> Uint16Array of the chamfer distance (3-4 metric, in pixels) from each water texel to the nearest land
//   fowRgba({ layers, params })      -> RGBA at half the map's size (pure; the test feeds synthetic layers)
//   buildFow(staged, { root })       -> { file, width, height, mips } after staging the DDS
import { readFileSync } from 'node:fs';
import { ZIN } from '../lib/paths.mjs';
import { readMapLayers, boxDownsample, ddsDxt5Mips, fullMipCount } from '../lib/map_raster.mjs';

export const DATA = JSON.parse(readFileSync(new URL('../data/map_derived.json', import.meta.url), 'utf8'));

export function coastDistance(water, w, h) {
  const INF = 0xffff, d = new Uint16Array(w * h);
  for (let i = 0; i < w * h; i++) d[i] = water[i] ? INF : 0;
  const relax = (i, j, c) => { const v = d[j] + c; if (v < d[i]) d[i] = v > INF ? INF : v; };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x; if (!d[i]) continue;
    if (x > 0) relax(i, i - 1, 3);
    if (y > 0) { relax(i, i - w, 3); if (x > 0) relax(i, i - w - 1, 4); if (x < w - 1) relax(i, i - w + 1, 4); }
  }
  for (let y = h - 1; y >= 0; y--) for (let x = w - 1; x >= 0; x--) {
    const i = y * w + x; if (!d[i]) continue;
    if (x < w - 1) relax(i, i + 1, 3);
    if (y < h - 1) { relax(i, i + w, 3); if (x < w - 1) relax(i, i + w + 1, 4); if (x > 0) relax(i, i + w - 1, 4); }
  }
  for (let i = 0; i < w * h; i++) if (d[i] !== INF) d[i] = Math.round(d[i] / 3);
  return d;
}

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

export function fowRgba({ layers, params = DATA.fow }) {
  const w = layers.width / 2, h = layers.height / 2;
  const height = boxDownsample(Buffer.from(layers.height8), layers.width, layers.height, 1, 2);
  const share = boxDownsample(Buffer.from(layers.water.map(v => v * 255)), layers.width, layers.height, 1, 2);
  const water = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) water[i] = share[i] >= 128 ? 1 : 0;
  const dist = coastDistance(water, w, h);
  const [lx, ly] = params.lightDirection, out = Buffer.alloc(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x;
    let grey, alpha;
    if (water[i]) {
      const t = Math.min(1, dist[i] / params.coastFadePixels);
      grey = Math.round(params.seaGreyCoast + (params.seaGreyOpen - params.seaGreyCoast) * t);
      alpha = Math.round(params.seaAlphaCoast + (params.seaAlphaOpen - params.seaAlphaCoast) * t);
    } else {
      const dx = height[y * w + Math.min(w - 1, x + 1)] - height[y * w + Math.max(0, x - 1)];
      const dy = height[Math.min(h - 1, y + 1) * w + x] - height[Math.max(0, y - 1) * w + x];
      grey = clamp(Math.round(params.landGrey - params.landShadeGain * (dx * lx + dy * ly)), params.landGreyMin, params.landGreyMax);
      alpha = params.landAlpha;
    }
    out[i * 4] = out[i * 4 + 1] = out[i * 4 + 2] = grey;
    out[i * 4 + 3] = alpha;
  }
  return { rgba: out, width: w, height: h };
}

export function buildFow(staged, { root = ZIN, params = DATA.fow } = {}) {
  const layers = readMapLayers(root);
  const { rgba, width, height } = fowRgba({ layers, params });
  const mips = fullMipCount(width, height);
  staged.add(params.file, ddsDxt5Mips(rgba, width, height, mips));
  return { file: params.file, width, height, mips };
}
