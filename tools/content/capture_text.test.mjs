// The capture text check (checks/capture_text.mjs): ink height and contrast of a text region of a game capture.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { measureRegion, contrast } from './checks/capture_text.mjs';

// A 40 x 20 navy ground with a light 'glyph' block of rows 4 to 15 (12 px), one empty row at 9 inside it (a thin stroke's gap).
function picture({ ink = [230, 220, 200], ground = [12, 36, 61], top = 4, bottom = 15, gapRow = 9 } = {}) {
  const width = 40, height = 20, channels = 3, data = Buffer.alloc(width * height * channels);
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const on = y >= top && y <= bottom && y !== gapRow && x >= 10 && x < 30 && (x % 3 !== 0);
    data.set(on ? ink : ground, (y * width + x) * channels);
  }
  return { data, width, channels };
}

test('ink height spans the line and bridges a one-row gap', () => {
  const m = measureRegion(picture(), [0, 0, 40, 20]);
  assert.equal(m.ink, 12);
});

test('contrast is the ink core against the ground, light or dark ink alike', () => {
  const light = measureRegion(picture(), [0, 0, 40, 20]);
  assert.ok(Math.abs(light.contrast - contrast([230, 220, 200], [12, 36, 61])) < 0.05);
  const dark = measureRegion(picture({ ink: [40, 30, 20], ground: [235, 220, 190] }), [0, 0, 40, 20]);
  assert.ok(dark.contrast > 10);
  assert.equal(dark.ink, 12);
});

test('a red figure on navy fails 4.5:1 as the audit measured', () => {
  assert.ok(contrast([216, 80, 63], [11, 35, 60]) < 4.5);
});
