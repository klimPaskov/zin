// The minimap picture (owner decision K130; spec 07_interface/02_full_ui_reskin.md, MA-053): gfx/minimap/minimap.dds, the whole of Aoaz
// in the minimap.gui widget. Vanilla ships a picture of Earth; ZIN's is derived from its own map files, so it follows every map write.
//
// The land colour comes from the land colour map (map/terrain/colormap_rgb_cityemissivemask_a.dds, half the map's size) and the water
// colour from the first water colour map (colormap_water_0.dds, the same size); each half-size texel takes them in the share of water
// pixels under it (map/provinces.bmp with the sea and lake provinces of definition.csv). The composite is reduced to the vanilla size with
// an area filter and written as vanilla's format (A8R8G8B8, one mip, opaque). Code only resizes and converts the map's own pictures.
//
//   minimapRgba({ layers, land, water, size })  -> RGBA at `size` (pure; the test feeds synthetic layers)
//   buildMinimap(staged, { root })             -> { file, size } after staging the DDS
import { readFileSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { ZIN } from '../lib/paths.mjs';
import { readMapLayers, readDdsRgba, boxDownsample, ddsA8R8G8B8Mips } from '../lib/map_raster.mjs';

export const DATA = JSON.parse(readFileSync(new URL('../data/map_derived.json', import.meta.url), 'utf8'));

// layers: { width, height, water } at full map size; land, water: { width, height, data } RGBA at half size.
export async function minimapRgba({ layers, land, water, size }) {
  const hw = layers.width / 2, hh = layers.height / 2;
  if (land.width !== hw || land.height !== hh || water.width !== hw || water.height !== hh) throw new Error(`colour maps are ${land.width}x${land.height} and ${water.width}x${water.height}, expected half the map (${hw}x${hh})`);
  const share = boxDownsample(Buffer.from(layers.water.map(v => v * 255)), layers.width, layers.height, 1, 2);
  const rgb = Buffer.alloc(hw * hh * 3);
  for (let i = 0; i < hw * hh; i++) {
    const s = share[i];
    for (let c = 0; c < 3; c++) rgb[i * 3 + c] = Math.round((land.data[i * 4 + c] * (255 - s) + water.data[i * 4 + c] * s) / 255);
  }
  const out = await sharp(rgb, { raw: { width: hw, height: hh, channels: 3 } }).resize(size[0], size[1], { fit: 'fill', kernel: 'lanczos3' }).ensureAlpha(1).raw().toBuffer();
  return out;
}

export async function buildMinimap(staged, { root = ZIN, data = DATA.minimap } = {}) {
  const layers = readMapLayers(root);
  const land = await readDdsRgba(readFileSync(path.join(root, data.landColormap)));
  const water = await readDdsRgba(readFileSync(path.join(root, data.waterColormap)));
  const rgba = await minimapRgba({ layers, land, water, size: data.size });
  staged.add(data.file, ddsA8R8G8B8Mips(rgba, data.size[0], data.size[1], 1));
  return { file: data.file, size: data.size };
}
