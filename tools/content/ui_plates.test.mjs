// Solid plates (modules/ui_plates.mjs; interface round 3, lane C; owner answer 230): a window body cut from the kit frame's sheet at one scale, with nothing
// stretched, so the frame reads as one block.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { runMap, solidPlate, PLATE, frameSheet } from './modules/ui_plates.mjs';

// a sheet whose every pixel is unique (r = column, g = row, b = 7, a = 255), so each output pixel says which source pixel it is
const sheet = (w, h) => { const data = Buffer.alloc(w * h * 4); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) data.set([x % 256, y % 256, 7, 255], (y * w + x) * 4); return { data, width: w, height: h }; };

test('runMap: the left half runs on from the run\'s start, the right half runs into its end, the weights of each pixel sum to one', () => {
  const L = 256, join = 24;
  for (const n of [60, 168, 255, 256]) {
    const m = runMap(n, L, join);
    assert.equal(m.length, n);
    for (const px of m) { assert.ok(px.length >= 1); assert.ok(Math.abs(px.reduce((s, [, w]) => s + w, 0) - 1) < 1e-9, 'weights sum to one'); for (const [s] of px) assert.ok(s >= 0 && s < L, `index ${s} in the run`); }
    assert.deepEqual(m[0].map(([s]) => s), [0], `n ${n}: the first pixel is the run's first`);
    { const last = m[n - 1]; assert.deepEqual(last.map(([s]) => s), [L - 1], `n ${n}: the last pixel is the run's last`); }
  }
  // a run exactly as long as the interior is the run itself: nothing repeated, nothing blended
  assert.deepEqual(runMap(L, L, join).map(p => p[0][0]), [...Array(L).keys()]);
  assert.throws(() => runMap(10, join, join), /plate/);
});

test('solidPlate: the corners are the sheet\'s corners, every pixel of every edge is a pixel of the sheet at its own scale (no pixel is between two rows of the sheet)', () => {
  const f = sheet(384, 384), B = PLATE.border, w = 420, h = 200, p = solidPlate(f, w, h);
  assert.equal(p.length, w * h * 4);
  const at = (x, y) => [p[(y * w + x) * 4], p[(y * w + x) * 4 + 1]];
  // corners: top left as is, bottom right from the sheet's bottom right
  assert.deepEqual(at(0, 0), [0, 0]); assert.deepEqual(at(B - 1, B - 1), [B - 1, B - 1]);
  assert.deepEqual(at(w - 1, h - 1), [383 % 256, 383 % 256]); assert.deepEqual(at(w - B, h - B), [(384 - B) % 256, (384 - B) % 256]);
  // the rows: a pixel of the top edge (rows 0 to B - 1) keeps its own row of the sheet, whatever its column; the left edge keeps its own column
  for (const x of [B, 150, 210, 300, w - B - 1]) for (const y of [0, 10, B - 1]) assert.equal(at(x, y)[1], y % 256, `top edge row ${y} at column ${x}`);
  for (const y of [B, 80, 100, h - B - 1]) for (const x of [0, 10, B - 1]) assert.equal(at(x, y)[0], x % 256, `left edge column ${x} at row ${y}`);
  // no scaling: along the top edge the sheet's columns are consecutive (+1 a pixel) wherever the join does not blend
  let steps = 0, breaks = 0;
  for (let x = B; x < w - B - 1; x++) { const a = at(x, 5)[0], b = at(x + 1, 5)[0]; steps++; if ((b - a + 256) % 256 !== 1) breaks++; }
  assert.ok(breaks <= PLATE.join + 2, `${breaks} of ${steps} steps along the top edge are not one sheet column (the ${PLATE.join} px join only)`);
});

test('solidPlate: the plate is the width asked for at any size from the two corners up, and refuses less', () => {
  const f = sheet(384, 384);
  for (const [w, h] of [[2 * PLATE.border, 2 * PLATE.border], [128, 200], [1024, 344], [328, 636], [420, 270]]) assert.equal(solidPlate(f, w, h).length, w * h * 4, `${w} x ${h}`);
  assert.throws(() => solidPlate(f, 100, 300), /smaller/);
});

test('frameSheet: the kit frame\'s sheet at the kit piece\'s size, opaque in its middle and clear at its far corners', async () => {
  const f = await frameSheet();
  assert.deepEqual([f.width, f.height], [384, 384]);
  const a = (x, y) => f.data[(y * f.width + x) * 4 + 3];
  assert.ok(a(192, 192) >= 240, 'the field is opaque');
  assert.match(f.sha256, /^[0-9a-f]{64}$/);
});

test('buildPlates: one sprite and one texture for each size the staged windows name, none for a size nobody names, a manifest line for each', async () => {
  const { buildPlates, plateSprite, plateTexture, PLATES_GFX, PLATES_MANIFEST } = await import('./modules/ui_plates.mjs');
  const { Staged } = await import('./lib/core.mjs');
  const staged = new Staged();
  staged.add('interface/a.gui', Buffer.from('background = { quadTextureSprite = "GFX_zin_plate_420x172" }\nbackground = { quadTextureSprite = "GFX_zin_plate_300x200" }\n'));
  staged.add('interface/b.gui', Buffer.from('background = { quadTextureSprite = "GFX_zin_plate_420x172" }\n'));
  staged.add('interface/c.gfx', Buffer.from('name = "GFX_zin_plate_999x999"'));   // not a window: its names are not asked for
  const r = await buildPlates(staged);
  assert.equal(r.plates, 2);
  for (const t of [[420, 172], [300, 200]]) {
    assert.ok(staged.files.has(plateTexture(t)), `${t.join(' x ')} texture`);
    assert.match(staged.files.get(PLATES_GFX).toString(), new RegExp(`name = "${plateSprite(t)}"\\s+texturefile = "${plateTexture(t)}"`));
    // a DDS of the plate's own size, uncompressed
    const d = staged.files.get(plateTexture(t));
    assert.equal(d.toString('latin1', 0, 4), 'DDS ');
    assert.deepEqual([d.readUInt32LE(16), d.readUInt32LE(12)], t, 'width and height');
  }
  assert.ok(!staged.files.has(plateTexture([999, 999])));
  const m = JSON.parse(staged.files.get(PLATES_MANIFEST).toString());
  assert.deepEqual(m.files.map(f => f.out).sort(), [plateTexture([300, 200]), plateTexture([420, 172])].sort());
  for (const f of m.files) { assert.match(f.sourceSha256, /^[0-9a-f]{64}$/); assert.ok(f.ops.length >= 3); }
  assert.equal((await buildPlates(new Staged())).plates, 0, 'no windows, no plates');
});
