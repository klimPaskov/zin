// The type size check (the owner's 'x1.2 now', data/ui/fonts.json size; docs/plans/ui_fixes/README.md sections 4 and 5): no label of a
// generated engine window is wider than its box, or taller than its box when it wraps, in the faces the build ships (art/source/fonts/zin),
// each face measured by the glyph table its definition names (lib/gui_lint.mjs faceFont; the typewriter faces draw the Garamond tables).
// The layout lint's text rule (L7) over every window ZIN writes from the base game's: the military, court and economy windows
// (modules/ui_military.mjs), the dialogs (modules/ui_dialogs.mjs) and the opening screens (modules/ui_frontend.mjs). A hidden box is not
// drawn and is not checked. A waiver names its element and why, and fails when nothing matches it any more.
// The faces kept at the base size are the owner's explicit exceptions (data/ui/fonts.json size.exceptions), each measured in its own glyph table
// like any face: zin_designer_stats (the Host Designer's stat rows, answer 107) and zin_army_name (the army card's name, answer 129). A new
// exception needs the owner's answer named in its reason and a line here.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { GAME } from './lib/paths.mjs';
import { lintGui, spriteIndex, locStrings } from './lib/gui_lint.mjs';

// A waiver ({ file, element, reason }) is a cut that cannot be mended inside its window's composition, waiting on the lead's choice
// among rendered options (docs/plans/ui_fixes/README.md section 5); remove it with the fix.
const WAIVE = [];
const BASE_SIZE = { zin_designer_stats: 'answer 107', zin_army_name: 'answer 129' };

test('the faces kept at the base size are exactly the owner\'s exceptions, each with its answer', async () => {
  const { readFileSync } = await import('node:fs');
  const size = JSON.parse(readFileSync(new URL('./data/ui/fonts.json', import.meta.url), 'utf8')).size;
  assert.deepEqual(size.exceptions.map(e => e.face).sort(), Object.keys(BASE_SIZE).sort());
  for (const e of size.exceptions) assert.ok(e.reason.includes(BASE_SIZE[e.face]), `${e.face} names the owner's ${BASE_SIZE[e.face]}`);
});

test('no label of a generated engine window is cut at the shipped type size', { skip: !existsSync(`${GAME}/interface/settings.gui`) && 'no installed game' }, async () => {
  const { militaryOverrides } = await import('./modules/ui_military.mjs');
  const { dialogOverrides } = await import('./modules/ui_dialogs.mjs');
  const { frontendOverrides } = await import('./modules/ui_frontend.mjs');
  const files = new Map([...militaryOverrides().files, ...dialogOverrides(), ...frontendOverrides()]);
  assert.ok(files.size > 50, `${files.size} windows`);
  const sprites = spriteIndex(), strings = locStrings(), cut = [], used = new Set();
  // the economy windows' own words (data/ui/economy_windows.json loc) are what the build writes: they stand over the applied tree's older text, so a
  // reworded head is measured as it will read and not as the last apply wrote it
  const { loadEconomyWindows } = await import('./modules/ui_layout.mjs');
  for (const [key, value] of Object.entries(loadEconomyWindows().loc ?? {})) strings.set(key, value);
  for (const [rel, text] of files) {
    if (!rel.endsWith('.gui')) continue;
    for (const f of await lintGui(text, { file: rel, sprites, strings, keys: false })) {
      if (f.rule !== 'L7') continue;
      const w = WAIVE.find(x => x.file === rel && x.element === f.element);
      if (w) { used.add(w); continue; }
      cut.push(`${rel} ${f.element}: ${f.message}`);
    }
  }
  assert.deepEqual(cut, [], `cut labels:\n${cut.join('\n')}`);
  assert.deepEqual(WAIVE.filter(w => !used.has(w)).map(w => `${w.file} ${w.element}`), [], 'stale waivers');
});
