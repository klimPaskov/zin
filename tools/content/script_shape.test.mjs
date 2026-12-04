// Tests for checks/script_shape.mjs, the late gates of the 1.20.1 boot of 27 November 2026.
//   node --test tools/content/script_shape.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { checkMapBuildingRows, checkIteratorLimits } from './checks/script_shape.mjs';

const files = o => new Map(Object.entries(o).map(([k, v]) => [k, Buffer.from(v)]));
const buildings = (supply) => `buildings = {\n\tsupply_node = {\n${supply}\t\tcentered = yes\n\t}\n\tnuclear_reactor = {\n\t\tshow_on_map = 1\n\t\tspawn_point = nuclear_reactor_spawn\n\t}\n\tnuclear_reactor_spawn = {\n\t\tbase_cost = 0\n\t}\n}\n`;
const rows = '1;supply_node;3643.00;10.40;2005.00;3.50;0\n2;supply_node;3063.00;9.80;2010.00;0.50;0\n1;nuclear_reactor_spawn;10.00;9.00;20.00;0.00;0\n1;floating_harbor;1.00;9.00;2.00;0.00;5\n';

test('map building rows: a building with rows keeps its show_on_map; spawn-point rows and engine ids pass', () => {
  assert.deepEqual(checkMapBuildingRows(files({ 'common/buildings/00_buildings.txt': buildings('\t\tshow_on_map = 1\n'), 'map/buildings.txt': rows })).errors, []);
});

test('Negative: rows of a building with no show_on_map are reported, with their count', () => {
  const r = checkMapBuildingRows(files({ 'common/buildings/00_buildings.txt': buildings(''), 'map/buildings.txt': rows }));
  assert.equal(r.errors.length, 1);
  assert.match(r.errors[0], /2 rows of supply_node.*no show_on_map.*mesh entity doesn't exist: supply_node/);
});

test('trigger iterators: limit is reported inside any_ and all_, nested or not; effect iterators keep theirs', () => {
  const ok = 'zin_x = {\n\thappened = {\n\t\tany_controlled_state = { zin_is_site = yes }\n\t\tNOT = { any_state = { zin_is_site = yes NOT = { is_controlled_by = ROOT } } }\n\t}\n}\nzin_e = { every_owned_state = { limit = { is_coastal = yes } add_manpower = 1 } }\n';
  assert.deepEqual(checkIteratorLimits(files({ 'common/achievements/zin_a.txt': ok })).errors, []);
  const bad = 'zin_x = {\n\thappened = {\n\t\tall_state = { limit = { zin_is_site = yes } is_controlled_by = ROOT }\n\t\tOR = { any_country = {\n\t\t\tlimit = { exists = yes }\n\t\t\thas_war = yes\n\t\t} }\n\t}\n}\n';
  const r = checkIteratorLimits(files({ 'common/achievements/zin_a.txt': bad, 'interface/zin.gui': 'all_x = { limit = { } }' }));
  assert.equal(r.errors.length, 2);
  assert.match(r.errors[0], /zin_x > happened > all_state holds a limit/);
  assert.match(r.errors[1], /zin_x > happened > OR > any_country holds a limit/);
  assert.equal(r.counts.files, 1, 'only common/, events/ and history/ script is read');
});

test('province buildings: a provincial type with no province fails; with a province, a [P] meta_effect province or a state type it passes', async () => {
  const { checkProvinceBuildings } = await import('./checks/script_shape.mjs');
  const defs = 'buildings = {\n\tsupply_node = {\n\t\tprovince_max = 1\n\t}\n\tarms_factory = {\n\t\tmax_level = 20\n\t}\n}\n';
  const ok = 'zin_a = {\n\tcapital_scope = { add_building_construction = { type = arms_factory level = 1 } }\n\t1 = { add_building_construction = { type = supply_node level = 1 province = 2017 } }\n\thidden_effect = { meta_effect = { text = { add_building_construction = { type = supply_node level = 1 province = [P] } } P = "[?zin_state_main_province]" } }\n}\n';
  assert.deepEqual(checkProvinceBuildings(files({ 'common/buildings/00_buildings.txt': defs, 'common/scripted_effects/zin_a.txt': ok })).errors, []);
  const bad = 'focus_tree = {\n\tfocus = {\n\t\tid = zin_x\n\t\tcompletion_reward = {\n\t\t\tcapital_scope = {\n\t\t\t\tadd_building_construction = { type = supply_node level = 1 instant_build = yes }\n\t\t\t}\n\t\t}\n\t}\n}\n';
  const r = checkProvinceBuildings(files({ 'common/buildings/00_buildings.txt': defs, 'common/national_focus/zin_x.txt': bad }));
  assert.equal(r.errors.length, 1);
  assert.match(r.errors[0], /zin_x\.txt:6: focus_tree > focus > completion_reward > capital_scope > add_building_construction builds the province building supply_node with no province/);
});
