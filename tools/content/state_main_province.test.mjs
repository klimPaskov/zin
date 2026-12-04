// Every state's main province (modules/state_main_province.mjs; the lead, 28 November 2026): the highest victory-point province or the
// first province, set once at the start; a focus reward's supply node is one node in that province, shown by an effect_tooltip.
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { Staged } from './lib/core.mjs';
import { mainProvinces, buildStateMainProvince, mainProvinceBuild, FILE } from './modules/state_main_province.mjs';

const fakeMod = () => {
  const root = mkdtempSync(path.join(os.tmpdir(), 'zin-smp-'));
  mkdirSync(path.join(root, 'history/states'), { recursive: true });
  writeFileSync(path.join(root, 'history/states/7-Seven.txt'), 'state = {\n\tid = 7\n\tprovinces = { 11 12 13 }\n\thistory = {\n\t\tvictory_points = { 12 2 }\n\t\tvictory_points = { 13 5.5 }\n\t}\n}\n');
  writeFileSync(path.join(root, 'history/states/8-Eight.txt'), 'state = {\n\tid = 8\n\tprovinces = { 21 22 }\n}\n');
  return root;
};

test('The main province is the highest victory-point province, else the first province', () => {
  assert.deepEqual([...mainProvinces(fakeMod())].sort(([a], [b]) => a - b), [[7, 13], [8, 21]]);
});

test('The start list sets the variable on every state once', () => {
  const s = new Staged();
  buildStateMainProvince(s, fakeMod());
  const t = s.files.get(FILE).toString('utf8');
  assert.match(t, /on_startup = \{[\s\S]*7 = \{ set_variable = \{ zin_state_main_province = 13 \} \}[\s\S]*8 = \{ set_variable = \{ zin_state_main_province = 21 \} \}/);
});

test('A supply node reward builds one node in the main province and shows it in its tooltip', () => {
  const t = mainProvinceBuild('supply_node', 1).join('\n');
  assert.match(t, /^effect_tooltip = \{ add_building_construction = \{ type = supply_node level = 1 /);
  assert.match(t, /hidden_effect = \{[\s\S]*check_variable = \{ zin_state_main_province > 0 \}[\s\S]*province = \[P\][\s\S]*P = "\[\?zin_state_main_province\]"/);
  assert.equal((t.match(/add_building_construction/g) ?? []).length, 2, 'the shown one and the built one');
});
