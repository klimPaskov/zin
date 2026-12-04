// The named-constant patcher (modules/shader_constants.mjs): only the named constants of the installed include change, and a missing
// or repeated name stops the build (docs/plans/map_style/proposal.md 5.4, "the shader patch test").
import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { GAME } from './lib/paths.mjs';
import { patchConstants, patchedInclude } from './modules/shader_constants.mjs';

const SAMPLE = [
  '', 'ConstantBuffer( 0 )', '',
  'static const float TERRAIN_TILE_FREQ \t\t\t= 128.0f;',
  'static const float WATER_COLOR_LIGHTNESS = 0.5;',
  'static const float3 SNOW_COLOR \t\t\t\t\t= float3( 0.46, 0.48, 0.69 );',
  '// static const float3 SNOW_COLOR = float3( 0.8f, 0.8f, 0.8f );',
  'static const float COLORMAP_OVERLAY_STRENGTH \t= 0.75f; // the colour map over the tiles',
  'static const float TWICE = 1.0f;', 'static const float TWICE = 2.0f;', '',
].join('\n');

test('a number keeps the line, its trailing f and its comment; a commented definition is not a definition', () => {
  const { text, changed } = patchConstants(SAMPLE, { COLORMAP_OVERLAY_STRENGTH: 0.9, TERRAIN_TILE_FREQ: 64, WATER_COLOR_LIGHTNESS: 0.4, SNOW_COLOR: [0.9, 0.88, 0.8] });
  const before = SAMPLE.split('\n'), after = text.split('\n');
  assert.equal(after.length, before.length);
  const differing = after.flatMap((l, i) => l === before[i] ? [] : [i + 1]);
  assert.deepEqual(differing, changed.map(c => c.line).sort((a, b) => a - b));
  assert.equal(after[3], 'static const float TERRAIN_TILE_FREQ \t\t\t= 64.0f;');
  assert.equal(after[4], 'static const float WATER_COLOR_LIGHTNESS = 0.4;');
  assert.equal(after[5], 'static const float3 SNOW_COLOR \t\t\t\t\t= float3( 0.9, 0.88, 0.8 );');
  assert.equal(after[6], before[6]);
  assert.equal(after[7], 'static const float COLORMAP_OVERLAY_STRENGTH \t= 0.9f; // the colour map over the tiles');
});

test('a value already set changes nothing, and patching twice gives the same text', () => {
  assert.deepEqual(patchConstants(SAMPLE, { COLORMAP_OVERLAY_STRENGTH: 0.75 }).changed, []);
  const once = patchConstants(SAMPLE, { COLORMAP_OVERLAY_STRENGTH: 0.9 }).text;
  assert.equal(patchConstants(once, { COLORMAP_OVERLAY_STRENGTH: 0.9 }).text, once);
});

test('a missing name, a repeated name and a value of the wrong kind stop the build', () => {
  assert.throws(() => patchConstants(SAMPLE, { NO_SUCH_CONSTANT: 1 }), /NO_SUCH_CONSTANT is not defined/);
  assert.throws(() => patchConstants(SAMPLE, { TWICE: 3 }), /TWICE is defined 2 times/);
  assert.throws(() => patchConstants(SAMPLE, { SNOW_COLOR: 0.5 }), /takes an array/);
  assert.throws(() => patchConstants(SAMPLE, { SNOW_COLOR: [1, 2] }), /takes 3 numbers/);
  assert.throws(() => patchConstants(SAMPLE, { TERRAIN_TILE_FREQ: [1, 2, 3] }), /a float constant takes no numbers/);
});

test('the installed constants.fxh: the two T0 constants are found once, and only their lines change', { skip: !existsSync(path.join(GAME, 'gfx/FX/constants.fxh')) }, () => {
  const file = 'gfx/FX/constants.fxh';
  const vanilla = readFileSync(path.join(GAME, file));
  const r = patchedInclude({ file, values: { COLORMAP_OVERLAY_STRENGTH: 0.9, TERRAIN_TILE_FREQ: 64 } });
  assert.equal(r.vanillaSha256, createHash('sha256').update(vanilla).digest('hex'));
  assert.deepEqual(r.changed.map(c => c.name).sort(), ['COLORMAP_OVERLAY_STRENGTH', 'TERRAIN_TILE_FREQ']);
  const before = vanilla.toString('latin1').split('\n'), after = r.text.split('\n');
  assert.equal(after.length, before.length);
  assert.equal(after.filter((l, i) => l !== before[i]).length, 2);
  assert.match(r.text, /static const float COLORMAP_OVERLAY_STRENGTH\s*= 0\.9f;/);
  assert.match(r.text, /static const float TERRAIN_TILE_FREQ\s*= 64\.0f;/);
  // the same bytes back when nothing is asked to change
  assert.equal(Buffer.from(patchedInclude({ file, values: { COLORMAP_OVERLAY_STRENGTH: 0.75 } }).text, 'latin1').equals(vanilla), true);
});
