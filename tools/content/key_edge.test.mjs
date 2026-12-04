// The key's rim peel (lib/key_residue.mjs keyEdgeCleanup): key-tinted pixels on the silhouette's rim are cleared, key-tinted
// paint inside the picture and ordinary rim pixels are kept.
import test from 'node:test';
import assert from 'node:assert/strict';
import { keyEdgeCleanup, keySpecks } from './lib/key_residue.mjs';

const W = 7, H = 7;
const canvas = () => new Uint8ClampedArray(W * H * 4);
const put = (buf, x, y, rgba) => buf.set(rgba, (y * W + x) * 4);
const BROWN = [110, 70, 40, 255], PINK = [220, 60, 210, 255];
// A 5 x 5 opaque brown square on transparent ground, centred.
const square = () => { const b = canvas(); for (let y = 1; y < 6; y++) for (let x = 1; x < 6; x++) put(b, x, y, BROWN); return b; };

test('a key-tinted pixel on the rim is cleared', () => {
  const b = square(); put(b, 1, 3, PINK);
  assert.equal(keySpecks(b), 1);
  assert.equal(keyEdgeCleanup(b, W), 1);
  assert.equal(keySpecks(b), 0);
  assert.equal(b[(3 * W + 1) * 4 + 3], 0);
});

test('key-tinted paint inside the picture is left for the gate', () => {
  const b = square(); put(b, 3, 3, PINK);
  assert.equal(keyEdgeCleanup(b, W), 0);
  assert.equal(keySpecks(b), 1);
});

test('ordinary rim pixels are kept', () => {
  const b = square();
  assert.equal(keyEdgeCleanup(b, W), 0);
  let opaque = 0; for (let i = 3; i < b.length; i += 4) if (b[i]) opaque++;
  assert.equal(opaque, 25);
});

test('a two-pixel pink fringe is peeled in two passes, and no deeper', () => {
  const b = square(); put(b, 1, 3, PINK); put(b, 2, 3, PINK); put(b, 3, 3, PINK);
  assert.equal(keyEdgeCleanup(b, W), 2);
  assert.equal(keySpecks(b), 1);
});

test('deep key-magenta near the rim is cleared, a painted field deeper in is kept', async () => {
  const { keyNearRim } = await import('./lib/key_residue.mjs');
  const w = 15, b = new Uint8ClampedArray(w * w * 4);
  for (let y = 1; y < 14; y++) for (let x = 1; x < 14; x++) b.set(BROWN, (y * w + x) * 4);
  const DEEP = [176, 2, 145, 255];
  b.set(DEEP, (7 * w + 3) * 4);   // two pixels in from the rim
  b.set(DEEP, (7 * w + 7) * 4);   // the middle, six pixels in
  assert.equal(keyNearRim(b, w), 1);
  assert.equal(b[(7 * w + 3) * 4 + 3], 0);
  assert.equal(b[(7 * w + 7) * 4 + 3], 255);
});
