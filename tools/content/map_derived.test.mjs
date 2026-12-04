// Map textures derived from ZIN's own map files (K130): the minimap, the fog and sparkle map, and the colour grade volumes.
// Unit tests on synthetic layers, then the real map files of the checkout (read only; nothing is written).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { Staged } from './lib/core.mjs';
import { ZIN, GAME } from './lib/paths.mjs';
import { ddsInfo } from './lib/dds_info.mjs';
import { readBmp, ddsA8R8G8B8Mips, ddsDxt5Mips, ddsDxt1, MAX_TEXTURE_FILE_BYTES, fullMipCount, readDdsRgba } from './lib/map_raster.mjs';
import { decodeRgba } from './lib/image_codec.mjs';

test('the DXT5 writer: a grey ramp with a varying alpha reads back within the format\'s error, with every mip level in the file', async () => {
  const w = 20, h = 12, rgba = Buffer.alloc(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4, g = 40 + x * 9; rgba[i] = rgba[i + 1] = rgba[i + 2] = g; rgba[i + 3] = (x < 10 ? 30 : 255 - y * 12); }
  const levels = fullMipCount(w, h), bytes = ddsDxt5Mips(rgba, w, h, levels), info = ddsInfo(bytes);
  assert.deepEqual([info.format, info.width, info.height, info.mips], ['bc3', w, h, levels]);
  let expected = 128;
  for (let l = 0, cw = w, ch = h; l < levels; l++, cw = Math.max(1, cw >> 1), ch = Math.max(1, ch >> 1)) expected += Math.max(1, (cw + 3) >> 2) * Math.max(1, (ch + 3) >> 2) * 16;
  assert.equal(bytes.length, expected);
  const back = await decodeRgba(bytes, 'dds');
  const data = back.data ?? back.rgba ?? back;
  let worst = 0;
  for (let i = 0; i < w * h * 4; i++) worst = Math.max(worst, Math.abs(data[i] - rgba[i]));
  assert.ok(worst <= 12, `worst channel error ${worst}`);
});
test('the DXT1 writer: an opaque colour ramp reads back within the error of the format, 8 bytes a 4 x 4 block, no alpha', async () => {
  const w = 20, h = 12, rgba = Buffer.alloc(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4; rgba[i] = 30 + x * 10; rgba[i + 1] = 60 + y * 12; rgba[i + 2] = 90; rgba[i + 3] = 255; }
  const bytes = ddsDxt1(rgba, w, h), info = ddsInfo(bytes);
  assert.deepEqual([info.format, info.width, info.height], ['bc1', w, h]);
  assert.equal(bytes.length, 128 + 5 * 3 * 8);
  const back = await decodeRgba(bytes, 'dds');
  const data = back.data ?? back.rgba ?? back;
  let worst = 0;
  for (let i = 0; i < w * h * 4; i++) worst = Math.max(worst, Math.abs(data[i] - rgba[i]));
  assert.ok(worst <= 24, `worst channel error ${worst}`);
});
import { minimapRgba, buildMinimap, DATA } from './modules/ui_minimap.mjs';
import { coastDistance, fowRgba, buildFow } from './modules/map_fow.mjs';
import { baseBlocks, regionBoxes, posteffectText, buildPosteffectVolumes } from './modules/posteffect_volumes.mjs';
import { FRAME, GEOGRAPHY_FILE } from './lib/map_features.mjs';

// A 16 x 8 map: the left half land rising to the right, the right half water.
function synthetic() {
  const width = 16, height = 8, water = new Uint8Array(width * height), height8 = Buffer.alloc(width * height);
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) { const i = y * width + x; water[i] = x >= 8 ? 1 : 0; height8[i] = x >= 8 ? 89 : 100 + x * 10; }
  return { width, height, water, height8 };
}
const flat = (w, h, rgb) => ({ width: w, height: h, data: Buffer.from(Array.from({ length: w * h }, () => [...rgb, 255]).flat()) });

test('the BMP reader turns bottom-up rows and BGR into a top-left RGB raster', () => {
  const w = 2, h = 2, stride = 8, buf = Buffer.alloc(54 + stride * h);
  buf.write('BM', 0, 'ascii'); buf.writeUInt32LE(54, 10); buf.writeInt32LE(w, 18); buf.writeInt32LE(h, 22); buf.writeUInt16LE(24, 28);
  buf[54 + stride] = 3; buf[54 + stride + 1] = 2; buf[54 + stride + 2] = 1; // top-left pixel is the last stored row, BGR 3 2 1
  const r = readBmp(buf);
  assert.deepEqual([...r.data.subarray(0, 3)], [1, 2, 3]);
});

test('the DDS writer gives the vanilla A8R8G8B8 layout and a full mip chain', () => {
  const rgba = Buffer.alloc(8 * 4 * 4, 200);
  const one = ddsInfo(ddsA8R8G8B8Mips(rgba, 8, 4, 1)), all = ddsInfo(ddsA8R8G8B8Mips(rgba, 8, 4, fullMipCount(8, 4)));
  assert.equal(one.format, 'a8r8g8b8'); assert.equal(one.mips, 1);
  assert.equal(all.mips, 4); assert.equal(ddsA8R8G8B8Mips(rgba, 8, 4, 4).length, 128 + (32 + 8 + 2 + 1) * 4);
});

test('the minimap takes the land colour on land and the water colour on water', async () => {
  const layers = synthetic();
  const out = await minimapRgba({ layers, land: flat(8, 4, [200, 150, 50]), water: flat(8, 4, [20, 40, 120]), size: [8, 4] });
  assert.equal(out.length, 8 * 4 * 4);
  assert.deepEqual([...out.subarray(0, 4)], [200, 150, 50, 255]);
  assert.deepEqual([...out.subarray(7 * 4, 7 * 4 + 4)], [20, 40, 120, 255]);
});

test('coast distance grows away from land', () => {
  const water = new Uint8Array([0, 1, 1, 1, 1]);
  assert.deepEqual([...coastDistance(water, 5, 1)], [0, 1, 2, 3, 4]);
});

test('the fog map is grey, flat-sparkled on land and sparkles more on the open sea', () => {
  const { rgba, width, height } = fowRgba({ layers: synthetic(), params: { ...DATA.fow, coastFadePixels: 3 } });
  assert.equal(width, 8); assert.equal(height, 4);
  const px = x => [...rgba.subarray((1 * width + x) * 4, (1 * width + x) * 4 + 4)];
  assert.equal(px(1)[3], DATA.fow.landAlpha);
  assert.equal(px(1)[0], px(1)[1]); assert.equal(px(1)[1], px(1)[2]);
  assert.ok(px(7)[3] > px(4)[3], 'open sea sparkles more than the coast');
  assert.ok(px(4)[0] > px(7)[0], 'the fog is brighter at the coast than on the open sea');
});

const VANILLA_LIKE = 'posteffect_values = {\n\tname = standard\n\tlut = "gfx/world/a.tga"\n\tBLOOM_WIDTH = 1.5\n}\nposteffect_values = {\n\tname = default\n\tinherit = standard\n}\n';

test('the base blocks are read from the installed file, and a missing one fails', () => {
  const b = baseBlocks(VANILLA_LIKE, ['standard', 'default']);
  assert.deepEqual(b[0].entries.map(e => e.k), ['lut', 'BLOOM_WIDTH']);
  assert.throws(() => baseBlocks(VANILLA_LIKE, ['max_distance']), /max_distance/);
});

test('a region polygon becomes a box in map coordinates, z counted from the bottom', () => {
  const geo = { regions: [{ id: 'region_a', name: 'A', polygons: [[[0.1, 0.1], [0.3, 0.1], [0.3, 0.2], [0.1, 0.2]], [[0.9, 0.9], [0.901, 0.9], [0.901, 0.901]]] }] };
  const boxes = regionBoxes(geo, { width: 1000, height: 500 }, { minBoxPixels: 10 });
  assert.equal(boxes.length, 1, 'the speck is too small for a box');
  assert.deepEqual(boxes[0], { name: 'zin_a', region: 'region_a', centre: [200, 425], size: [200, 50] });
});

test('the real map: minimap and fog map in the vanilla formats, from the map files of the checkout', async () => {
  const s = new Staged();
  const m = await buildMinimap(s), f = buildFow(s);
  const mi = ddsInfo(s.files.get(m.file)), fi = ddsInfo(s.files.get(f.file));
  assert.deepEqual([mi.format, mi.width, mi.height, mi.mips], ['a8r8g8b8', 268, 97, 1]);
  const map = readBmp(readFileSync(path.join(ZIN, 'map', 'heightmap.bmp')));
  assert.deepEqual([fi.format, fi.width, fi.height, fi.mips], ['bc3', map.width / 2, map.height / 2, fullMipCount(map.width / 2, map.height / 2)]);
  // the game refuses a texture file above sixteen mebibytes
  for (const file of [m.file, f.file]) assert.ok(s.files.get(file).length < MAX_TEXTURE_FILE_BYTES, `${file} is ${s.files.get(file).length} bytes`);
  const d = await readDdsRgba(s.files.get(m.file));
  assert.ok(d.data.every((v, i) => i % 4 !== 3 || v === 255), 'the minimap is opaque');
});

test('the real map: the colour grade keeps the engine blocks and has no Earth box', () => {
  const s = new Staged();
  const r = buildPosteffectVolumes(s);
  const text = s.files.get(r.file).toString('utf8');
  for (const name of DATA.posteffect.baseBlocks) assert.match(text, new RegExp(`name = ${name}\\n`));
  for (const h of DATA.posteffect.heightVolumes) assert.ok(text.includes(`name = "${h.name}"`));
  for (const earth of ['Brazil', 'Africa_volume', 'japan', 'australia', 'EuropeandRussia', 'greenland']) assert.ok(!text.includes(earth), earth);
  const vanilla = readFileSync(path.join(GAME, 'gfx', 'posteffect_volumes.txt'), 'latin1');
  assert.notEqual(text, vanilla);
  const geo = JSON.parse(readFileSync(GEOGRAPHY_FILE, 'utf8'));
  const boxes = regionBoxes(geo, FRAME, DATA.posteffect);
  assert.equal(boxes.length, r.boxes);
  assert.ok(new Set(boxes.map(b => b.region)).size === geo.regions.length, 'every region has a box');
  for (const b of boxes) {
    assert.ok(b.centre[0] - b.size[0] / 2 >= 0 && b.centre[0] + b.size[0] / 2 <= FRAME.width, `${b.name} inside the map's width`);
    assert.ok(b.centre[1] - b.size[1] / 2 >= 0 && b.centre[1] + b.size[1] / 2 <= FRAME.height, `${b.name} inside the map's height`);
  }
  const text2 = posteffectText({ base: [], regions: [], boxes: [], opts: DATA.posteffect });
  assert.match(text2, /posteffect_volumes = \{/);
});
