// The landscape strips writer (modules/ui_terrain_strips.mjs; data/ui/terrain_strips.json).
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { DATA, MANIFEST, sheetCells, coverBox, buildTerrainStrips } from './modules/ui_terrain_strips.mjs';
import { rawFile, GAME } from './lib/paths.mjs';
import { readDdsRgba } from './lib/map_raster.mjs';
import { LUMA } from './lib/image_codec.mjs';

test('the data names one strip per cell, each at its vanilla texture path', () => {
  assert.equal(DATA.strips.length, DATA.sheet.cols * DATA.sheet.rows);
  assert.equal(new Set(DATA.strips.map(s => s.texture)).size, DATA.strips.length);
  for (const [k, s] of DATA.strips.entries()) {
    const winter = k % 2 === 1;
    assert.equal(s.season, winter ? 'winter' : 'summer');
    assert.equal(s.sprite, `GFX_terrain_${s.terrain}${winter ? '_winter' : ''}`);
    assert.equal(s.texture, `gfx/interface/terrains/terrain_${s.terrain}${winter ? '_winter' : ''}.dds`);
  }
});

test('sheetCells finds a grid of lit cells on black and refuses a wrong count', () => {
  const W = 40, H = 30, rgb = Buffer.alloc(W * H * 3);
  const paint = (x0, y0, x1, y1) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) rgb.fill(200, (y * W + x) * 3, (y * W + x) * 3 + 3); };
  paint(2, 2, 18, 13); paint(22, 2, 38, 13); paint(2, 16, 18, 28); paint(22, 16, 38, 28);
  assert.deepEqual(sheetCells(rgb, W, H, { cols: 2, rows: 2, ground: 40 }), [
    { x0: 2, y0: 2, x1: 18, y1: 13 }, { x0: 22, y0: 2, x1: 38, y1: 13 }, { x0: 2, y0: 16, x1: 18, y1: 28 }, { x0: 22, y0: 16, x1: 38, y1: 28 }]);
  assert.throws(() => sheetCells(rgb, W, H, { cols: 2, rows: 3, ground: 40 }), /2 x 2 cells, expected 2 x 3/);
});

test('coverBox centres a crop at the strip aspect', () => {
  assert.deepEqual(coverBox({ x0: 0, y0: 0, x1: 826, y1: 200 }, 413, 70), { left: 0, top: 30, width: 826, height: 140 });
  assert.deepEqual(coverBox({ x0: 10, y0: 0, x1: 1010, y1: 70 }, 413, 70), { left: 303, top: 0, width: 413, height: 70 });
});

const sheet = rawFile(DATA.sheet.file);
test('the accepted sheet gives 14 strips of 413 x 70 in the vanilla 24-bit format, each with a manifest line', { skip: !existsSync(sheet) && 'the strips sheet is not in this checkout' }, async () => {
  const files = new Map(), staged = { add: (p, b) => files.set(p, b) };
  const r = await buildTerrainStrips(staged);
  assert.equal(r.strips.length, 14);
  for (const s of DATA.strips) {
    const b = files.get(s.texture);
    assert.ok(b, s.texture);
    assert.equal(b.readUInt32LE(12), 70); assert.equal(b.readUInt32LE(16), 413);
    assert.equal(b.length, 128 + 413 * 70 * 3);
    if (existsSync(`${GAME}/${s.texture}`)) assert.deepEqual(b.subarray(0, 128), readFileSync(`${GAME}/${s.texture}`).subarray(0, 128), `${s.texture} has the vanilla header`);
  }
  assert.ok(files.has(`art/source/${DATA.sheet.file}`));
  const manifest = JSON.parse(files.get(MANIFEST).toString('utf8'));
  assert.deepEqual(manifest.files.map(f => f.out).sort(), DATA.strips.map(s => s.texture).sort());
  for (const f of manifest.files) assert.equal(f.source, `art/source/${DATA.sheet.file}`);
});

// The rows are luma free (lib/ui_plan.mjs) because the engine text over a strip is light (land combat air support, combat log date and losses):
// a strip may be darker than vanilla's, never lighter, so that text keeps at least vanilla's contrast.
const meanLuma = d => { let s = 0, n = 0; for (let i = 0; i < d.length; i += 4) { const a = d[i + 3] / 255; s += a * (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]); n += a; } return s / n; };
const lumaClass = l => (l < LUMA.dark ? 0 : l < LUMA.light ? 1 : 2);
test('no strip is in a lighter luminance class than the vanilla strip it replaces', { skip: (!existsSync(sheet) || !existsSync(`${GAME}/${DATA.strips[0].texture}`)) && 'the sheet or the installed game is missing' }, async () => {
  const files = new Map();
  await buildTerrainStrips({ add: (p, b) => files.set(p, b) });
  for (const s of DATA.strips) {
    const ours = meanLuma((await readDdsRgba(files.get(s.texture))).data), vanilla = meanLuma((await readDdsRgba(readFileSync(`${GAME}/${s.texture}`))).data);
    assert.ok(lumaClass(ours) <= lumaClass(vanilla), `${s.texture}: luma ${Math.round(ours)} is lighter in class than vanilla's ${Math.round(vanilla)}`);
  }
});
