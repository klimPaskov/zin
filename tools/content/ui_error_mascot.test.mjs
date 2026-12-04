// The error mascot (owner answer 233): GFX_dog alone, on its own texture at the base game's 93 x 122, from an accepted source.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Staged } from './lib/core.mjs';
import { ddsInfo } from './lib/dds_info.mjs';
import { buildErrorMascot, GFX_FILE, TEXTURE } from './modules/ui_error_mascot.mjs';

test('the mascot declares GFX_dog only, on its own 93 x 122 texture', async () => {
  const staged = new Staged();
  await buildErrorMascot(staged);
  const gfx = staged.files.get(GFX_FILE).toString();
  assert.match(gfx, /name = "GFX_dog"/);
  assert.equal((gfx.match(/name = "/g) ?? []).length, 1);
  assert.ok(!gfx.includes('thisisdog.dds'));
  const info = ddsInfo(staged.files.get(TEXTURE));
  assert.equal(info.width, 93);
  assert.equal(info.height, 122);
});

test('a source without an accepting review line is refused', async () => {
  await assert.rejects(buildErrorMascot(new Staged(), { provenance: [] }), /not accepted/);
});
