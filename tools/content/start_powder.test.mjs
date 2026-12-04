// Tests of checks/start_powder.mjs (owner decision K222: nobody holds black powder at the start).
import test from 'node:test';
import assert from 'node:assert/strict';
import { checkStartPowder } from './checks/start_powder.mjs';

const tree = entries => new Map(Object.entries(entries).map(([k, v]) => [k, Buffer.from(v)]));
const EQUIPMENT = 'equipments = {\n\tzin_gun_equipment = {\n\t\tis_archetype = yes\n\t\tcan_be_produced = {\n\t\t\thas_country_flag = zin_gunpowder\n\t\t}\n\t}\n\tzin_gun_equipment_1 = {\n\t\tarchetype = zin_gun_equipment\n\t}\n\tzin_blade_equipment = {\n\t\tis_archetype = yes\n\t}\n}\n';
const UNITS = 'sub_units = {\n\tzin_gunners = {\n\t\tneed = { zin_gun_equipment = 100 zin_blade_equipment = 20 }\n\t}\n\tzin_spears = {\n\t\tneed = { zin_blade_equipment = 100 }\n\t}\n}\n';
const TECHS = 'technologies = {\n\tzin_tech_guns = {\n\t\tenable_equipments = { zin_gun_equipment_1 }\n\t\tenable_subunits = { zin_gunners }\n\t}\n\tzin_tech_drill = {\n\t\tallow_branch = {\n\t\t\thas_country_flag = zin_gunpowder\n\t\t}\n\t}\n\tzin_tech_spears = {\n\t\tenable_subunits = { zin_spears }\n\t}\n}\n';
const base = { 'common/units/equipment/e.txt': EQUIPMENT, 'common/units/u.txt': UNITS, 'common/technologies/t.txt': TECHS };
const rules = extra => checkStartPowder(tree({ ...base, ...extra })).errors.map(e => e.rule).sort();

test('The powder sets come from the staged files: the flagged archetype, its variants, the sub-unit that needs it, and the technologies', () => {
  const r = checkStartPowder(tree(base));
  assert.deepEqual(r.sets.equipment, ['zin_gun_equipment', 'zin_gun_equipment_1']);
  assert.deepEqual(r.sets.subunits, ['zin_gunners']);
  assert.deepEqual(r.sets.technologies, ['zin_tech_drill', 'zin_tech_guns']);
});

test('A history that sets the powder flag or grants a powder technology fails; a plain history passes', () => {
  assert.deepEqual(rules({ 'history/countries/A - A.txt': 'capital = 1\nset_country_flag = zin_gunpowder\n' }), ['history_flag']);
  assert.deepEqual(rules({ 'history/countries/A - A.txt': 'set_technology = {\n\tzin_tech_spears = 1\n\tzin_tech_guns = 1\n}\n' }), ['history_technology']);
  assert.deepEqual(rules({ 'history/countries/A - A.txt': '# set_country_flag = zin_gunpowder\nset_technology = {\n\tzin_tech_spears = 1\n}\n' }), []);
});

test('A starting template with a powder battalion, and powder in a stockpile or on a line, fail', () => {
  const tmpl = sub => `division_template = {\n\tname = "Line"\n\tregiments = {\n\t\tzin_spears = { x = 0 y = 0 }\n\t\t${sub} = { x = 1 y = 0 }\n\t}\n}\n`;
  assert.deepEqual(rules({ 'history/units/A_world.txt': tmpl('zin_gunners') }), ['start_template']);
  assert.deepEqual(rules({ 'history/units/A_world.txt': tmpl('zin_spears') }), []);
  assert.deepEqual(rules({ 'history/units/A_world.txt': 'units = { }\nadd_equipment_to_stockpile = { type = zin_gun_equipment_1 amount = 20 producer = A }\n' }), ['start_stockpile']);
  assert.deepEqual(rules({ 'history/units/A_world.txt': 'add_equipment_production = {\n\tequipment = {\n\t\ttype = zin_gun_equipment_1\n\t}\n\trequested_factories = 1\n}\n' }), ['start_stockpile']);
  assert.deepEqual(rules({ 'history/units/A_world.txt': 'add_equipment_to_stockpile = { type = zin_blade_equipment_1 amount = 20 producer = A }\n' }), []);
});

// Hand-outs during the game: a focus, decision or event may give powder only under a powder guard (has_tech of a powder technology,
// the flag, or a guarded focus done); an event is guarded when every place that fires it is.
const focus = (id, body) => `\tfocus = {\n\t\tid = ${id}\n${body}\n\t}\n`;
const treeOf = (...fs) => ({ 'common/national_focus/t.txt': `focus_tree = {\n\tid = t\n${fs.join('')}}\n` });
const SALE = 'country_event = {\n\tid = t.2\n\tis_triggered_only = yes\n\toption = {\n\t\tname = t.2.a\n\t\tset_country_flag = zin_gunpowder\n\t}\n}\n';
test('A focus gives powder only when it, or every route of prerequisites to it, is guarded', () => {
  const secret = focus('secret', '\t\tavailable = {\n\t\t\tcustom_trigger_tooltip = {\n\t\t\t\ttooltip = x\n\t\t\t\thas_tech = zin_tech_guns\n\t\t\t}\n\t\t}');
  const gift = (id, more) => focus(id, `${more}\n\t\tcompletion_reward = {\n\t\t\tadd_equipment_to_stockpile = { type = zin_gun_equipment_1 amount = 10 }\n\t\t}`);
  assert.deepEqual(rules(treeOf(secret, gift('after', '\t\tprerequisite = { focus = secret }'))), []);
  assert.deepEqual(rules(treeOf(secret, gift('after', '\t\tavailable = { has_completed_focus = secret }'))), []);
  assert.deepEqual(rules(treeOf(secret, focus('other', ''), gift('after', '\t\tprerequisite = { focus = secret focus = other }'))), ['focus_handout']);
  assert.deepEqual(rules(treeOf(gift('bare', '\t\tavailable = { OR = { has_tech = zin_tech_guns has_tech = zin_tech_spears } }'))), ['focus_handout']);
  // an if whose limit holds the guard covers its body, and a blade gift is no hand-out
  assert.deepEqual(rules(treeOf(focus('iffed', '\t\tcompletion_reward = {\n\t\t\tif = {\n\t\t\t\tlimit = { has_country_flag = zin_gunpowder }\n\t\t\t\tadd_equipment_to_stockpile = { type = zin_gun_equipment amount = 5 }\n\t\t\t}\n\t\t\tadd_equipment_to_stockpile = { type = zin_blade_equipment amount = 5 }\n\t\t}'))), []);
});
test('An event that sets the flag is guarded by its trigger or by every place that fires it (the sale of powder)', () => {
  const secret = focus('secret', '\t\tavailable = { has_tech = zin_tech_guns }');
  const sell = (id, more) => focus(id, `${more}\n\t\tcompletion_reward = {\n\t\t\tif = {\n\t\t\t\tlimit = { country_exists = B }\n\t\t\t\tB = { country_event = t.2 }\n\t\t\t}\n\t\t}`);
  const ev = text => ({ 'events/t.txt': `add_namespace = t\n${text}` });
  assert.deepEqual(rules({ ...treeOf(secret, sell('sell', '\t\tprerequisite = { focus = secret }')), ...ev(SALE) }), []);
  // the fault of the delving holds' Fire for the Crossing: one more seller, reached by a route without the powder, opens the sale
  assert.deepEqual(rules({ ...treeOf(secret, sell('sell', '\t\tprerequisite = { focus = secret }'), sell('crossing', '')), ...ev(SALE) }), ['event_handout']);
  assert.deepEqual(rules({ ...treeOf(sell('crossing', '')), ...ev(SALE.replace('is_triggered_only = yes', 'is_triggered_only = yes\n\ttrigger = { has_tech = zin_tech_drill }')) }), []);
  // an event nobody fires is not guarded by anyone
  assert.deepEqual(rules(ev(SALE)), ['event_handout']);
});
test('Decisions need the guard in visible, available or allowed; scripted effects and on_actions may hand out nothing', () => {
  const dec = guard => ({ 'common/decisions/d.txt': `cat = {\n\tbuy_guns = {\n\t\tavailable = { ${guard} }\n\t\tcomplete_effect = {\n\t\t\tset_technology = { zin_tech_guns = 1 }\n\t\t}\n\t}\n}\n` });
  assert.deepEqual(rules(dec('has_country_flag = zin_gunpowder')), []);
  assert.deepEqual(rules(dec('has_political_power > 50')), ['decision_handout']);
  assert.deepEqual(rules({ 'common/scripted_effects/e.txt': 'arm_them = {\n\tdivision_template = {\n\t\tregiments = { zin_gunners = { x = 0 y = 0 } }\n\t}\n}\n' }), ['effect_handout']);
});
