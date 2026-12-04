// Catalog focus badges (K195; lib/catalog_badges.mjs with data/focus_catalog_badges.json): the sheet list, its checks and the cut.
// The test builds no game files. The wiring into the presentation build is held by presentation.test.mjs.
//   node --test tools/content/focus_catalog_badges.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import sharp from 'sharp';
import { rawFile } from './lib/paths.mjs';
import { loadCatalogBadges, checkCatalogBadges, catalogBadgeKeys, catalogBadgeRaw, cutCatalogBadges, CATALOG_BADGE_STATUS } from './lib/catalog_badges.mjs';

const read = rel => JSON.parse(readFileSync(new URL(rel, import.meta.url), 'utf8'));
const ICON_KEYS = read('./data/presentation-cells.json').icons.flatMap(s => s.keys);
const FAMILIES = read('./data/focus_badges.json').families;
const sheetOf = over => ({ sheet: 'focus-catalog-b01', cols: 2, rows: 1, keys: ['fort_wall', 'envoy'], frames: ['war', 'court'], status: 'planned', ...over });

test('the sheet list of the repository has no problem', () => {
  const { sheets } = loadCatalogBadges();
  assert.deepEqual(checkCatalogBadges(sheets, ICON_KEYS, FAMILIES), []);
  for (const s of sheets) assert(CATALOG_BADGE_STATUS.includes(s.status), s.sheet);
});

test('an accepted sheet of the repository has its picture in the art store', () => {
  for (const s of loadCatalogBadges().sheets) if (catalogBadgeKeys(s).length) assert(existsSync(rawFile(catalogBadgeRaw(s))), `${s.sheet}: ${catalogBadgeRaw(s)} is missing`);
});

test('a planned sheet ships no key; an accepted sheet ships all but its held-back keys', () => {
  assert.deepEqual(catalogBadgeKeys(sheetOf({})), []);
  assert.deepEqual(catalogBadgeKeys(sheetOf({ status: 'accepted' })), ['fort_wall', 'envoy']);
  assert.deepEqual(catalogBadgeKeys(sheetOf({ status: 'accepted', exclude: ['envoy'] })), ['fort_wall']);
});

test('the checks name a wrong sheet name, status, grid, frame count, family, key, repeated key and held-back key', () => {
  const problems = s => checkCatalogBadges(s, ICON_KEYS, FAMILIES).join(' | ');
  assert.deepEqual(checkCatalogBadges([sheetOf({})], ICON_KEYS, FAMILIES), []);
  assert.match(problems([sheetOf({ sheet: 'focus-aenor-b01' })]), /is named focus-catalog-b<nn>/);
  assert.match(problems([sheetOf({ status: 'done' })]), /status done is not one of/);
  assert.match(problems([sheetOf({ cols: 4, rows: 3 })]), /2 keys do not fill a grid of 4 by 3/);
  assert.match(problems([sheetOf({ frames: ['war'] })]), /2 keys but 1 frames/);
  assert.match(problems([sheetOf({ frames: ['war', 'gilded'] })]), /unknown frame family gilded/);
  assert.match(problems([sheetOf({ keys: ['fort_wall', 'no_such_icon'] })]), /no_such_icon is not a catalog key/);
  assert.match(problems([sheetOf({}), sheetOf({ sheet: 'focus-catalog-b02' })]), /fort_wall is already on focus-catalog-b01/);
  assert.match(problems([sheetOf({ exclude: ['coin_chest'] })]), /excluded key coin_chest is not on the sheet/);
});

test('the cut gives one badge of the focus size per shipped key, each from its own cell, and leaves the held-back key out', async () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'zin-catalog-badges-'));
  try {
    // A sheet of two painted shapes on a transparent ground: a red block on the left, a blue one on the right.
    const W = 400, H = 200, blob = (c, w, h) => sharp({ create: { width: w, height: h, channels: 4, background: c } }).png().toBuffer();
    const file = path.join(dir, 'sheet.png');
    await sharp({ create: { width: W, height: H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
      .composite([{ input: await blob({ r: 200, g: 20, b: 20, alpha: 1 }, 120, 100), left: 40, top: 50 }, { input: await blob({ r: 20, g: 20, b: 200, alpha: 1 }, 100, 120), left: 250, top: 40 }])
      .png().toFile(file);
    const size = { w: 100, h: 88 };
    const all = await cutCatalogBadges(file, sheetOf({ status: 'accepted' }), size);
    assert.deepEqual([...all.keys()], ['fort_wall', 'envoy']);
    const centre = b => { const i = (44 * size.w + 50) * 4; return [b[i], b[i + 1], b[i + 2], b[i + 3]]; };
    for (const [, p] of all) assert.equal(p.buf.length, size.w * size.h * 4);
    const [r1, , b1, a1] = centre(all.get('fort_wall').buf), [r2, , b2, a2] = centre(all.get('envoy').buf);
    assert(a1 === 255 && r1 > 150 && b1 < 80, 'the first cell is the red block');
    assert(a2 === 255 && b2 > 150 && r2 < 80, 'the second cell is the blue block');
    assert.equal(all.get('fort_wall').cell, 0);
    assert.equal(all.get('envoy').cell, 1);
    // The corners stay transparent: the outline is the painting's own.
    assert.equal(all.get('fort_wall').buf[3], 0);
    const held = await cutCatalogBadges(file, sheetOf({ status: 'accepted', exclude: ['envoy'] }), size);
    assert.deepEqual([...held.keys()], ['fort_wall']);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
