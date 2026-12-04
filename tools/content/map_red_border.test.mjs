// The red border of a demilitarised state and of "no access" (owner's brief of 21 November 2026, section 11; docs/plans/ui_fixes/README.md
// section 2). The game adds the selection colour to the border strip (installed gfx/FX/border.shader, pixel shader):
//   pulse = saturate(smoothstep(0, 1, (0.8 - |u - 0.5|) + sin(t * 2.5) * 0.15)) * a
//   rgb   = saturate(tex.rgb + sel.rgb * saturate(pulse - tex.a * 0.35)) * max(1, pulse);  alpha = max(tex.a, pulse - 0.2)
// so on the c3 country strip, whose halo is pale, a positive red washes out to pink. This test models that formula on the strip the
// build ships and holds every red the look sets to a red that stays red and nearly opaque at the pulse's dimmest moment.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { DATA } from './modules/map_look.mjs';
import { ZIN } from './lib/paths.mjs';

const look = DATA.looks[DATA.active], D = look.graphicsDefines;
const smooth = x => { const t = Math.min(1, Math.max(0, x)); return t * t * (3 - 2 * t); };
const sat = x => Math.min(1, Math.max(0, x));
// colour and alpha of the line at across-coordinate u, the pulse at its dimmest (sine -1)
function shade(tex, sel, u) {
  const pulse = sat(smooth(0.8 - Math.abs(u - 0.5) - 0.15)) * sel[3];
  const k = sat(pulse - tex[3] * 0.35);
  const rgb = [0, 1, 2].map(i => sat(tex[i] + sel[i] * k) * Math.max(1, pulse));
  return { rgb, alpha: sat(Math.max(tex[3], pulse - 0.2)) };
}
// the strip's halo: the brightest row with some opacity, as the game's 256 x 128 strip (rows across the border)
async function halo() {
  const { data, info } = await sharp(readFileSync(path.join(ZIN, ...look.borderStrip.split('/')))).ensureAlpha().resize(256, 128, { kernel: 'lanczos3' }).raw().toBuffer({ resolveWithObject: true });
  let best = null;
  for (let y = 0; y < info.height; y++) {
    const px = [0, 1, 2, 3].map(c => { let s = 0; for (let x = 0; x < info.width; x++) s += data[(y * info.width + x) * 4 + c]; return s / info.width / 255; });
    if (px[3] > 0.05 && (!best || px[0] + px[1] + px[2] > best[0] + best[1] + best[2])) best = px;
  }
  return best;
}
const isRed = ([r, g, b]) => r > 0.85 && g < 0.25 && b < 0.25;

// Owner answer 230 (27 November 2026): "the demilitarized zones look weird to me. Just reuse vanilla." ZIN's own colour for the demilitarised
// outline (1.0, -1.0, -1.0, 1.6, which cancelled the halo and filled the mesh) is gone: no look of data/map_look.json sets any
// BORDER_COLOR_DEMILITARIZED value, the written defines file carries none, and the shipped shaders and textures hold no demilitarised look
// (the module writes the night constants and the realm strip only).
test("Red border: the demilitarised outline is the base game's: no ZIN define, shader or texture overrides it", async () => {
  for (const [name, l] of Object.entries(DATA.looks)) assert.deepEqual(Object.keys(l.graphicsDefines).filter(k => /DEMILITARIZED/.test(k)), [], `look ${name} sets no demilitarised colour`);
  const { buildMapLook } = await import('./modules/map_look.mjs');
  const { Staged } = await import('./lib/core.mjs');
  const staged = new Staged();
  (await import('./modules/posteffect_volumes.mjs')).buildPosteffectVolumes(staged);
  await buildMapLook(staged);
  const lua = staged.files.get('common/defines/zin_map_look_defines.lua')?.toString('utf8') ?? '';
  assert.match(lua, /BORDER_COLOR_CUSTOM_HIGHLIGHTS/, 'the highlights are still written');
  assert.doesNotMatch(lua, /DEMILITARIZED/i, 'the defines file names no demilitarised value');
  for (const rel of staged.files.keys()) assert.doesNotMatch(rel, /demilit/i, `${rel} is no demilitarised texture`);
  assert.ok(![...staged.files.keys()].some(rel => /^gfx\/FX\/border/i.test(rel)), 'no border shader is replaced');
});

test('Red border: the "bad" highlights (no access, invalid build) stay red or orange on the halo; the other highlights are the base game\'s', async () => {
  const hl = D.BORDER_COLOR_CUSTOM_HIGHLIGHTS, h = await halo();
  assert.equal(hl.length, 15 * 4);
  const entry = i => hl.slice(i * 4, i * 4 + 4);
  for (const i of [1, 8]) assert(isRed(shade(h, entry(i), 0.5).rgb), `entry ${i}: ${shade(h, entry(i), 0.5).rgb.map(v => v.toFixed(2))}`);
  for (const i of [3, 11]) { const [r, g, b] = shade(h, entry(i), 0.5).rgb; assert(r > 0.85 && g > 0.15 && g < 0.55 && b < 0.2, `entry ${i} orange: ${[r, g, b].map(v => v.toFixed(2))}`); }
  const base = [0.0, 0.61, 0.75, 1.0, 1.0, 0.06, 0.0, 1.0, 0.1, 0.6, 0.2, 1.0, 0.8, 0.3, 0.0, 1.0, 0.0, 0.4, 0.8, 1.0, 0.3, 0.9, 0.3, 0.8, 0.7, 0.7, 0.0, 1.0, 0.1, 0.6, 0.2, 1.0,
    1.0, 0.06, 0.0, 1.0, 0.3, 0.9, 0.3, 0.8, 0.0, 0.4, 0.8, 1.0, 0.8, 0.3, 0.0, 1.0, 0.7, 0.7, 0.0, 1.0, 0.2, 0.61, 0.75, 1.0, 0.2, 0.61, 0.75, 1.0];
  for (let i = 0; i < 15; i++) if (![1, 3, 8, 11].includes(i)) assert.deepEqual(entry(i), base.slice(i * 4, i * 4 + 4), `entry ${i} is the base game's`);
});
