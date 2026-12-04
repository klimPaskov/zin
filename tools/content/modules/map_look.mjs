// The map's look (owner decisions K201 and K130; docs/plans/map_style/k201 and c1): the ground tiles, the colour grade by camera
// height, the night side and the demilitarized outline, from data/map_look.json. The colour map and the water colour maps are map
// outputs the map tool records (.hoi4-agent-world.json) and are not written here.
//
// Ground tiles: map/terrain/atlas0..2.dds and atlas_normal0..2.dds, a 4 x 4 grid of 512 px tiles (slot = row * 4 + column; the slot of
// each terrain index is the `texture` of common/terrain/00_terrain.txt). Each tile is a generated picture already cut seamless and
// levelled (art/source/map_look/<look>/tiles/tile_NN.png, 512 x 512, made by docs/plans/map_style/c1/c1_build.py from the generated
// pictures named in art/source/provenance.jsonl); this module only assembles them: the diffuse atlas with the matte alpha GLOSS, the
// normal atlas from each tile's luminance (wrapping, strength `normalStrength`, specular alpha `spec`), the full mip chain for atlas0
// (the box filter is exact per tile, the tiles being powers of two), and atlas1 and atlas2 as the half and quarter sizes (they are the
// texture-quality settings, not zoom levels; a Medium profile draws atlas1 at every zoom). The game's own atlas1 and atlas2 carry one level;
// with `fullMips` they carry the chain down to 4 x 4 as atlas0 does, which run b31 needed against the grain at far zoom.
// `enabled` false stages nothing (the look waits until the game has shown it).
// Grade tables: gfx/world/<name>.tga, the game's neutral colour cube (gfx/world/colorcorrection_neutral.tga) through a curve (gain
// with a soft shoulder, saturation, a warm white), named in the default, mid_distance and max_distance blocks of gfx/posteffect_volumes.txt.
// Night: gfx/FX/standardfuncsgfx.fxh with its named constants patched by modules/shader_constants.mjs (never written by hand).
// Defines: common/defines/zin_map_look_defines.lua, NDefines_Graphics.NGraphics values.
//
//   gradeTable(neutral, curve)      -> Buffer, the TGA with the neutral's header and footer and the graded cube
//   normalTile(rgb, size, strength) -> Uint8Array RGBA, the tangent normal packed as the shader reads it (.rbg - 0.5), alpha spec
//   buildMapLook(staged, { root, game, data }) -> { enabled, look, tiles, tables, night, defines }
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { ZIN, GAME } from '../lib/paths.mjs';
import { ddsDxt5Mips, ddsA8R8G8B8Mips } from '../lib/map_raster.mjs';
import { patchedInclude } from './shader_constants.mjs';

export const DATA = JSON.parse(readFileSync(new URL('../data/map_look.json', import.meta.url), 'utf8'));
const LUM = [0.2126, 0.7152, 0.0722];

export function gradeTable(neutral, { gain, knee, sat, warm }) {
  const out = Buffer.from(neutral);
  const w = neutral.readUInt16LE(12), h = neutral.readUInt16LE(14), idLen = neutral[0], off = 18 + idLen;
  for (let i = 0; i < w * h; i++) {
    const o = off + i * 3;
    let v = [neutral[o + 2] / 255, neutral[o + 1] / 255, neutral[o] / 255].map(x => {
      const y = x * gain;
      return y > knee ? knee + (1 - knee) * (1 - Math.exp(-(y - knee) / (1 - knee))) : y;
    });
    const g = v[0] * LUM[0] + v[1] * LUM[1] + v[2] * LUM[2];
    v = v.map((x, c) => Math.min(1, Math.max(0, (g + (x - g) * sat) * warm[c])));
    out[o + 2] = Math.round(v[0] * 255); out[o + 1] = Math.round(v[1] * 255); out[o] = Math.round(v[2] * 255);
  }
  return out;
}

export function normalTile(rgb, size, strength, spec) {
  const lum = new Float32Array(size * size);
  for (let i = 0; i < size * size; i++) lum[i] = (rgb[i * 3] * LUM[0] + rgb[i * 3 + 1] * LUM[1] + rgb[i * 3 + 2] * LUM[2]) / 255;
  const at = (x, y) => lum[((y + size) % size) * size + ((x + size) % size)];
  const out = new Uint8Array(size * size * 4), k = strength * size / 64;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const gx = (at(x + 1, y) - at(x - 1, y)) * 0.5, gz = (at(x, y + 1) - at(x, y - 1)) * 0.5;
    let nx = -gx * k, nz = -gz * k, ny = 1; const n = Math.hypot(nx, nz, ny); nx /= n; nz /= n; ny /= n;
    const o = (y * size + x) * 4;
    out[o] = Math.round((nx * 0.5 + 0.5) * 255); out[o + 1] = Math.round((nz * 0.5 + 0.5) * 255); out[o + 2] = Math.round((ny * 0.5 + 0.5) * 255); out[o + 3] = spec;
  }
  return out;
}

function halveRgba(a, w) {   // 2 x 2 box mean of a square RGBA buffer
  const h2 = w >> 1, out = new Uint8Array(h2 * h2 * 4);
  for (let y = 0; y < h2; y++) for (let x = 0; x < h2; x++) for (let c = 0; c < 4; c++) {
    const s = ((2 * y) * w + 2 * x) * 4 + c;
    out[(y * h2 + x) * 4 + c] = Math.round((a[s] + a[s + 4] + a[s + w * 4] + a[s + w * 4 + 4]) / 4);
  }
  return out;
}

export async function buildMapLook(staged, { root = ZIN, game = GAME, data = DATA } = {}) {
  if (!data.enabled) return { enabled: false };
  const look = data.looks[data.active];
  const T = data.tileSize, A = T * 4;
  const diffuse = new Uint8Array(A * A * 4), normal = new Uint8Array(A * A * 4);
  for (let slot = 0; slot < 16; slot++) {
    const file = path.join(root, ...look.tilesDir.split('/'), `tile_${String(slot).padStart(2, '0')}.png`);
    if (!existsSync(file)) throw new Error(`map look ${data.active}: ground tile ${slot} is missing (${file})`);
    const { data: rgb, info } = await sharp(readFileSync(file)).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    if (info.width !== T || info.height !== T) throw new Error(`map look: tile ${slot} is ${info.width} x ${info.height}, not ${T}`);
    const n = normalTile(rgb, T, look.normalStrength, look.spec);
    const ox = (slot % 4) * T, oy = Math.floor(slot / 4) * T;
    for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) {
      const d = ((oy + y) * A + ox + x) * 4, s = y * T + x;
      diffuse[d] = rgb[s * 3]; diffuse[d + 1] = rgb[s * 3 + 1]; diffuse[d + 2] = rgb[s * 3 + 2]; diffuse[d + 3] = look.gloss;
      normal.set(n.subarray(s * 4, s * 4 + 4), d);
    }
  }
  const levels = Math.log2(A) - Math.log2(4) + 1;                  // 2048 down to 4: as many levels as the game's atlas0 has
  for (const [name, rgba] of [['atlas', diffuse], ['atlas_normal', normal]]) {
    staged.add(`map/terrain/${name}0.dds`, ddsDxt5Mips(rgba, A, A, levels));
    const half = halveRgba(rgba, A), quarter = halveRgba(half, A >> 1);
    staged.add(`map/terrain/${name}1.dds`, ddsDxt5Mips(half, A >> 1, A >> 1, look.fullMips ? levels - 1 : 1));
    staged.add(`map/terrain/${name}2.dds`, ddsDxt5Mips(quarter, A >> 2, A >> 2, look.fullMips ? levels - 2 : 1));
  }
  // grade tables by camera height, named in the post-effect volumes the posteffect module staged
  const neutral = readFileSync(path.join(game, 'gfx', 'world', 'colorcorrection_neutral.tga'));
  for (const [name, curve] of Object.entries(look.grades)) staged.add(`gfx/world/${name}.tga`, gradeTable(neutral, curve));
  const pv = 'gfx/posteffect_volumes.txt';
  let text = staged.files.get(pv);
  if (text === undefined) throw new Error('map look: gfx/posteffect_volumes.txt is not staged yet (run after modules/posteffect_volumes.mjs)');
  text = Buffer.isBuffer(text) ? text.toString('utf8') : String(text);
  for (const [block, table] of Object.entries(look.gradeBlocks)) {
    const re = new RegExp(`(posteffect_values = \\{\\s*name = ${block}\\s[^}]*?lut = ")[^"]+(")`);
    if (!re.test(text)) throw new Error(`map look: no lut in the ${block} block of ${pv}`);
    text = text.replace(re, `$1gfx/world/${table}.tga$2`);
  }
  staged.files.set(pv, Buffer.from(text.endsWith('\n') ? text : text + '\n'));   // the volumes module's file, edited in place
  // night side and graphics defines
  const night = patchedInclude({ game, file: 'gfx/FX/standardfuncsgfx.fxh', values: look.night });
  staged.add(night.file, Buffer.from(night.text, 'latin1'));
  const lines = Object.entries(look.graphicsDefines).map(([k, v]) => `NDefines_Graphics.NGraphics.${k} = ${Array.isArray(v) ? `{ ${v.join(', ')} }` : v}`);
  staged.text('common/defines/zin_map_look_defines.lua', `-- The map look ${data.active} (modules/map_look.mjs, data/map_look.json).\n${lines.join('\n')}\n`);
  // the realm colours as see-through tints: the gradient-border opacities of gfx/FX/constants.fxh (named constants only)
  let fill = null;
  if (look.fill) { fill = patchedInclude({ game, file: 'gfx/FX/constants.fxh', values: look.fill }); staged.add(fill.file, Buffer.from(fill.text, 'latin1')); }
  // the realm border: the generated ink strip (256 x 128, the line at the game's footprint), as the three texture-quality strips
  if (look.borderStrip) {
    const file = path.join(root, ...look.borderStrip.split('/'));
    if (!existsSync(file)) throw new Error(`map look ${data.active}: the border strip is missing (${file})`);
    const sizes = [[256, 128, 9], [128, 64, 1], [64, 32, 1]];
    for (const [q, [w, h, n]] of sizes.entries()) {
      const rgba = await sharp(readFileSync(file)).ensureAlpha().resize(w, h, { kernel: 'lanczos3' }).raw().toBuffer();
      staged.add(`map/terrain/border_country_${q}.dds`, ddsA8R8G8B8Mips(new Uint8Array(rgba), w, h, n));   // uncompressed, as the game's own strips
    }
  }
  // the realms' names on the map: the bitmap font tahoma_60 (the game's interface/core.gfx) pointed at a face of the mod
  if (look.mapFont) staged.text('interface/zz_zin_map_names.gfx', ['# The map look (modules/map_look.mjs, data/map_look.json): the names on the map.', 'bitmapfonts = {',
    '\tbitmapfont = {', '\t\tname = "tahoma_60"', `\t\tfontfiles = { "${look.mapFont}" }`, '\t\tcolor = 0xffffffff', '\t}', '}'].join('\n'));
  return { enabled: true, look: data.active, tiles: 16, tables: Object.keys(look.grades), night: night.changed, defines: Object.keys(look.graphicsDefines),
    fill: fill?.changed ?? null, border: Boolean(look.borderStrip), mapFont: look.mapFont ?? null };
}
