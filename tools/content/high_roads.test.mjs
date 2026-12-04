// Tests for the High Roads module (owner decision K100: no railways, no trains). The pixel steps run on a synthetic sheet; the
// staged checks read the build in ZIN_STAGED (default <OS temp>/zin-content-staged).
//   node --test tools/content/high_roads.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import sharp from 'sharp';
import { parse } from './lib/clausewitz.mjs';
import { stagingDir, GAME, ZIN } from './lib/paths.mjs';
import {
  loadHighRoadsData, unseenEntities, graphicsDefines, keyToAlpha, roadRows, seamMetrics, roadTile, roadTexture, ddsMipped, UNSEEN, ENTITY_FILE, DEFINES_FILE,
  arrowPattern, dds24Mipped, vanillaHotspot, cursorFiles,
} from './modules/high_roads.mjs';

const STAGED = stagingDir(process.env.ZIN_STAGED);
const read = p => readFile(path.join(STAGED, p), 'utf8');
const data = await loadHighRoadsData();

const tri = t => 1 - Math.abs(2 * (t - Math.floor(t)) - 1);
// A synthetic strip tile: a magenta ground and a road of `rh` rows whose colours repeat every `period` columns, so its ends meet.
async function syntheticTile(rh, { w = 400, h = 400, period = 100, ramp = false } = {}) {
  const px = Buffer.alloc(w * h * 4);
  for (let i = 0; i < w * h; i++) px.set([255, 0, 255, 255], i * 4);
  const y0 = Math.floor((h - rh) / 2);
  for (let y = y0; y < y0 + rh; y++) for (let x = 0; x < w; x++) px.set([90 + (ramp ? x * 100 / w : tri(x / period) * 100), 80, 60, 255], (y * w + x) * 4);
  return sharp(px, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer();
}
const acc = data.acceptance;
const fiveTiles = rhs => Promise.all(rhs.map(r => syntheticTile(r)));

test('The key turns the magenta ground transparent and moves a mixed pixel away from the key', () => {
  const px = Buffer.from([255, 0, 255, 255, 120, 90, 60, 255, 220, 20, 200, 255]);
  const out = keyToAlpha(px, data.keyColour);
  assert.equal(out[3], 0);
  assert.deepEqual([...out.subarray(4, 8)], [120, 90, 60, 255]);
  assert(out[11] > 0 && out[11] < 255, 'a mixed pixel is half transparent');
  const away = (a, b, c) => Math.hypot(a - 255, b, c - 255);
  assert(away(out[8], out[9], out[10]) > away(220, 20, 200), 'its colour is unmixed from the key, so it moves away from it');
});

test('The road rows are the longest opaque run', async () => {
  const { data: raw, info } = await sharp(await syntheticTile(120)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const [y0, y1] = roadRows(keyToAlpha(raw, data.keyColour), info.width, info.height, acc.roadRowShare);
  assert.equal(y1 - y0, 120);
});

test('The seam metric tells a tile that repeats from one that does not', () => {
  const w = 200, h = 10, a = Buffer.alloc(w * h * 4), b = Buffer.alloc(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { a.set([tri(x / w) * 100, 80, 60, 255], (y * w + x) * 4); b.set([x, 80, 60, 255], (y * w + x) * 4); }
  assert(seamMetrics(a, w, h).excess < 2, 'a ramp that repeats has no seam');
  assert(seamMetrics(b, w, h).excess > 50, 'a ramp that does not repeat jumps at the joint');
});

test('A tile is cut and resized, never blended: the road is centred, measured, transparent around, and a seam is refused', async () => {
  const tile = await roadTile(await syntheticTile(120), data, 2);
  assert.deepEqual(tile.problems, []);
  assert.equal(tile.roadHeight, 19);
  let top = 64, bottom = -1;
  for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) if (tile.band[(y * 64 + x) * 4 + 3] > 127) { top = Math.min(top, y); bottom = Math.max(bottom, y); }
  assert.equal(bottom - top + 1, 19);
  assert(Math.abs((top + bottom) / 2 - 31.5) <= 1, 'centred in its band');
  assert.deepEqual([...tile.band.subarray(0, 4)], [0, 0, 0, 0], 'the corner of the band is clear');
  const seamed = await roadTile(await syntheticTile(120, { ramp: true }), data, 2);
  assert(seamed.problems.some(p => /seam excess/.test(p)), `a ramp over the whole width does not repeat: ${seamed.problems}`);
  const wrong = await roadTile(await syntheticTile(120), data, 5);
  assert(wrong.problems.some(p => /level 5 takes/.test(p)), 'a road too narrow for its level is refused');
});

test('A texture stacks five tiles, level 1 at the top, and refuses a level that is not wider than the one above', async () => {
  const tex = await roadTexture(await fiveTiles([88, 138, 188, 225, 282]), data);
  assert.equal(tex.width, 64); assert.equal(tex.height, 320);
  assert(tex.tiles.every((t, i) => i === 0 || t.roadHeight > tex.tiles[i - 1].roadHeight), 'heights grow with the level');
  await assert.rejects(async () => roadTexture(await fiveTiles([88, 138, 188, 150, 282]), data), /regenerate it/);
  await assert.rejects(async () => roadTexture(await fiveTiles([88, 138]), data), /2 tiles/);
});

test('The DDS is uncompressed A8R8G8B8 with the full mip chain of the vanilla road texture', async () => {
  const tex = await roadTexture(await fiveTiles([88, 138, 188, 225, 282]), data), bytes = ddsMipped(tex.rgba, tex.width, tex.height);
  assert.equal(bytes.toString('ascii', 0, 4), 'DDS ');
  assert.equal(bytes.readUInt32LE(12), 320);
  assert.equal(bytes.readUInt32LE(16), 64);
  assert.equal(bytes.readUInt32LE(28), data.mipLevels);
  assert.equal(bytes.readUInt32LE(88), 32);
  let total = 0, w = 64, h = 320;
  for (;;) { total += w * h * 4; if (w === 1 && h === 1) break; w = Math.max(1, w >> 1); h = Math.max(1, h >> 1); }
  assert.equal(bytes.length, 128 + total);
  const vanilla = path.join(GAME, 'gfx/models/supply/railroad.dds');
  if (existsSync(vanilla)) {
    const v = await readFile(vanilla);
    assert.equal(v.readUInt32LE(12), 320); assert.equal(v.readUInt32LE(16), 64); assert.equal(v.readUInt32LE(28), data.mipLevels, 'the same shape as the vanilla twin');
  }
});

test('The unseen entity sits on the engine empty mesh and takes no vanilla entity name; the bridge defines name it', async () => {
  const blocks = parse(unseenEntities(data)).filter(e => e.k === 'entity');
  // The supply hub's station is put on the empty mesh in ZIN's override of gfx/entities/buildings.asset (vanilla.test.mjs), not by a second entity of vanilla's name.
  assert.deepEqual(blocks.map(b => b.v.find(x => x.k === 'name').v), [UNSEEN]);
  assert.deepEqual(data.hiddenBuildingModels.map(h => h.building), ['supply_node']);
  for (const b of blocks) assert.equal(b.v.find(x => x.k === 'pdxmesh').v, 'empty_mesh');
  const lua = graphicsDefines(data, await readFile(`${GAME}/common/defines/00_graphics.lua`, 'utf8'));
  assert.match(lua, /NDefines_Graphics\.NGraphics\.RAILWAY_BRIDGE_ENTITY = "zin_high_road_unseen_entity"/);
  assert.match(lua, /NDefines_Graphics\.NGraphics\.RAILWAY_BRIDGE_LARGE_ENTITY = "zin_high_road_unseen_entity"/);
  assert.throws(() => graphicsDefines({ ...data, graphicsDefines: [{ key: 'RAILWAY_NO_SUCH', value: 1, why: 'x' }] }, 'RAILWAY_BRIDGE_ENTITY = 1'), /not a graphics define/);
});

test('The empty mesh the entities use is defined by the installed game', async () => {
  assert.match(await readFile(`${GAME}/gfx/entities/empty.gfx`, 'utf8'), /name = "empty_mesh"/);
  assert.match(await readFile(`${GAME}/gfx/entities/buildings.asset`, 'utf8'), /name = "building_supply_node"/, 'the station entity the hub no longer places exists in vanilla');
});

test('Staged: the build ships the unseen entity, the graphics defines and a train database with no model that draws', async () => {
  assert.equal(await read(ENTITY_FILE), unseenEntities(data));
  assert.match(await read(DEFINES_FILE), /RAILWAY_BRIDGE_ENTITY/);
  const db = (await read('gfx/train_gfx_database/generic.txt')).split(/\r?\n/).filter(l => !l.startsWith('#')).join(' ');
  assert.doesNotMatch(db, /locomotive|coal_equipment|european_train/, 'no locomotive or wagon model is named');
  assert.match(db, new RegExp(`entity = ${UNSEEN}`));
});

test('Staged: the ten accepted road tiles became two textures of the vanilla shape, with every tile as the manifest records it', async () => {
  const manifest = JSON.parse(await readFile(path.join(ZIN, data.manifest), 'utf8'));
  assert.equal(manifest.tiles.length, 10);
  for (const t of manifest.tiles) assert.equal(createHash('sha256').update(await readFile(path.join(ZIN, t.file))).digest('hex'), t.sha256, t.file);
  for (const t of data.roadTextures) {
    assert.equal(t.tiles.length, data.levels);
    for (const f of t.tiles) assert(manifest.tiles.some(m => m.file === f), `${f} is in the manifest`);
    const bytes = await readFile(path.join(STAGED, t.file));
    assert.equal(bytes.readUInt32LE(12), 320, t.file); assert.equal(bytes.readUInt32LE(16), 64, t.file); assert.equal(bytes.readUInt32LE(28), data.mipLevels, t.file);
    for (const kind of ['thin', 'normal', 'thick']) {
      const p = await readFile(path.join(STAGED, data.arrowPatterns.files[t.label][kind]));
      assert.equal(p.readUInt32LE(12), 128); assert.equal(p.readUInt32LE(28), 8); assert.equal(p.readUInt32LE(88), 24);
    }
  }
});

test('Staged: no installed railway picture is left on the map: the road line, the supply-map patterns and both cursors are ZIN files', async () => {
  const names = [...data.roadTextures.map(t => t.file), ...Object.values(data.arrowPatterns.files).flatMap(o => Object.values(o)), ...data.cursors.flatMap(c => [`gfx/cursors/${c.name}.cur`, `gfx/cursors/${c.name}.png`])];
  for (const f of names) assert(existsSync(path.join(STAGED, f)), `${f} is not staged, so the installed railway picture shows`);
});

test('The arrow pattern is 128 x 128, 24-bit with eight mips, black where the road is clear and bright where it is drawn', async () => {
  const tex = await roadTexture(await fiveTiles([88, 138, 188, 225, 282]), data), ap = data.arrowPatterns;
  const rgb = arrowPattern(tex, 3, { size: ap.size, tile: data.tile, bandHeight: data.tile.bandHeight });
  assert.equal(rgb.length, 128 * 128 * 3);
  assert.deepEqual([...rgb.subarray(0, 3)], [0, 0, 0], 'the corner is clear');
  const mid = (64 * 128 + 64) * 3;
  assert(rgb[mid] > 40, 'the middle of the road is drawn');
  const bytes = dds24Mipped(rgb, 128, 128, ap.mipLevels);
  assert.equal(bytes.readUInt32LE(12), 128); assert.equal(bytes.readUInt32LE(16), 128); assert.equal(bytes.readUInt32LE(28), 8); assert.equal(bytes.readUInt32LE(88), 24);
  const vanilla = path.join(GAME, 'gfx/maparrows/railway_pattern.dds');
  if (existsSync(vanilla)) { const v = await readFile(vanilla); assert.equal(v.readUInt32LE(28), 8); assert.equal(v.readUInt32LE(88), 24); assert.equal(v.length, bytes.length, 'the same size as the vanilla twin'); }
  for (const label of ['intact', 'broken']) assert.deepEqual(Object.keys(ap.files[label]).sort(), ['normal', 'thick', 'thin']);
});

test('The cursors are 32 x 32, keep the hotspot of the installed cursor and a PNG twin', async () => {
  for (const c of data.cursors) {
    const hot = vanillaHotspot(await readFile(`${GAME}/gfx/cursors/${c.name}.cur`));
    const files = await cursorFiles(path.join(ZIN, c.source), data.cursorSize, hot);
    assert.equal(files.cur.readUInt16LE(2), 2, 'a cursor file');
    assert.equal(files.cur[6], 32); assert.equal(files.cur[7], 32);
    assert.deepEqual([files.cur.readUInt16LE(10), files.cur.readUInt16LE(12)], hot);
    const meta = await sharp(files.png).metadata();
    assert.equal(meta.width, 32); assert.equal(meta.height, 32);
  }
  assert.deepEqual(data.cursors.map(c => c.name), ['build_railway_line', 'paint_railway']);
});
