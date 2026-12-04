// Tests of checks/engine_forms.mjs and of the C3 technology names (checks/vanilla_refs.mjs): each rule against the form the first
// integrated Linux run logged (docs/plans/zin-errors/r3b_profile.md) and against the form the builder writes instead.
import test from 'node:test';
import assert from 'node:assert/strict';
import { checkEngineForms } from './checks/engine_forms.mjs';
import { definitions, references, danglingReferences } from './checks/vanilla_refs.mjs';

const tree = entries => new Map(Object.entries(entries).map(([k, v]) => [k, Buffer.from(v)]));
const rules = r => checkEngineForms(tree(r)).errors.map(e => e.rule);

test('rule_desc: a rule-level desc fails, option desc passes', () => {
  assert.deepEqual(rules({ 'common/game_rules/x.txt': 'zin_rule_a = {\n\tname = A\n\tdesc = A_DESC\n\tgroup = G\n\tdefault = { name = DEFAULT text = A_D desc = A_D_DESC }\n}\n' }), ['rule_desc']);
  assert.deepEqual(rules({ 'common/game_rules/x.txt': 'zin_rule_a = {\n\tname = A\n\tgroup = G\n\tdefault = { name = DEFAULT text = A_D desc = A_D_DESC }\n}\n' }), []);
});

test('opinion_var_target: target = var: fails; scoping to the variable and naming PREV passes', () => {
  assert.deepEqual(rules({ 'common/scripted_effects/x.txt': 'zin_x = {\n\tadd_opinion_modifier = { target = var:zin_arg_who modifier = m }\n}\n' }), ['opinion_var_target']);
  assert.deepEqual(rules({ 'common/scripted_effects/x.txt': 'zin_x = {\n\treverse_add_opinion_modifier = { target = var:global.zin_host modifier = m }\n}\n' }), ['opinion_var_target']);
  assert.deepEqual(rules({ 'common/scripted_effects/x.txt': 'zin_x = {\n\tvar:zin_arg_who = { reverse_add_opinion_modifier = { target = PREV modifier = m } }\n}\n' }), []);
});

test('effect_arguments: a ZIN scripted effect called with a block of KEY = value fails; temp variables and = yes pass', () => {
  const def = 'zin_politics_set_stance = { }\n';
  assert.deepEqual(rules({ 'common/scripted_effects/a.txt': def, 'common/scripted_effects/b.txt': 'zin_b = {\n\tzin_politics_set_stance = { STANCE = zin_crown_conquest }\n}\n' }), ['effect_arguments']);
  assert.deepEqual(rules({ 'common/scripted_effects/a.txt': def, 'common/scripted_effects/b.txt': 'zin_b = {\n\tset_temp_variable = { zin_arg_stance = 8 }\n\tzin_politics_set_stance = yes\n}\n' }), []);
});

test('convoy_types: a second convoy type fails', () => {
  const eq = types => `equipments = {\n\tconvoy = { is_archetype = yes type = convoy }\n${types.map(t => `\t${t} = { archetype = convoy }`).join('\n')}\n}\n`;
  assert.deepEqual(rules({ 'common/units/equipment/x.txt': eq(['convoy_0', 'convoy_1']) }), ['convoy_types']);
  assert.deepEqual(rules({ 'common/units/equipment/x.txt': eq(['convoy_1']) }), []);
});

test('recruit_on_actions and recruit_in_game: recruit_character outside history fails; history and the set_nationality move pass', () => {
  assert.deepEqual(rules({ 'common/on_actions/x.txt': 'on_actions = {\n\ton_startup = { effect = { AEN = { recruit_character = zin_a } } }\n}\n' }), ['recruit_on_actions']);
  assert.deepEqual(rules({ 'history/countries/AEN - Aenor.txt': 'capital = 1\nrecruit_character = zin_a\nset_politics = { }\n' }), []);
  assert.deepEqual(rules({ 'events/x.txt': 'country_event = {\n\tid = x.1\n\toption = { recruit_character = zin_a }\n}\n' }), ['recruit_in_game']);
  assert.deepEqual(rules({ 'events/x.txt': 'country_event = {\n\tid = x.1\n\toption = { if = { limit = { NOT = { has_character = zin_a } } zin_a = { set_nationality = PREV } } }\n}\n' }), []);
});

test('opinion_check_block: has_opinion_modifier with a target block fails; the targeted flag passes', () => {
  assert.deepEqual(rules({ 'common/scripted_triggers/x.txt': 'zin_x = {\n\thas_opinion_modifier = { target = FROM modifier = zin_m }\n}\n' }), ['opinion_check_block']);
  assert.deepEqual(rules({ 'common/scripted_triggers/x.txt': 'zin_x = {\n\thas_country_flag = zin_m_@FROM\n\thas_opinion_modifier = zin_m\n}\n' }), []);
});

test('decision_state_trigger: state_trigger in a decision fails; state_target passes', () => {
  const dec = k => `zin_cat = {\n\tzin_dec = {\n\t\t${k} = yes\n\t\ttarget_trigger = { FROM = { is_coastal = yes } }\n\t}\n}\n`;
  assert.deepEqual(rules({ 'common/decisions/x.txt': dec('state_trigger') }), ['decision_state_trigger']);
  assert.deepEqual(rules({ 'common/decisions/x.txt': dec('state_target') }), []);
});

test('trait_slot: a leader trait with slot fails', () => {
  assert.deepEqual(rules({ 'common/country_leader/x.txt': 'leader_traits = {\n\tzin_t = {\n\t\tslot = political_advisor\n\t\tstability_factor = 0.05\n\t}\n}\n' }), ['trait_slot']);
  assert.deepEqual(rules({ 'common/country_leader/x.txt': 'leader_traits = {\n\tzin_t = {\n\t\trandom = no\n\t\tstability_factor = 0.05\n\t}\n}\n' }), []);
});

test('iterator_as_effect: any_country in an effect fails; in its limit, a trigger or as every_country it passes', () => {
  assert.deepEqual(rules({ 'common/decisions/x.txt': 'zin_cat = {\n\tzin_dec = {\n\t\tcomplete_effect = {\n\t\t\tany_country = { limit = { tag = AEN } add_stability = 0.05 }\n\t\t}\n\t}\n}\n' }), ['iterator_as_effect']);
  assert.deepEqual(rules({ 'common/scripted_effects/x.txt': 'zin_x = {\n\tany_country = { limit = { tag = AEN } add_stability = 0.05 }\n}\n' }), ['iterator_as_effect']);
  assert.deepEqual(rules({ 'common/decisions/x.txt': 'zin_cat = {\n\tzin_dec = {\n\t\tavailable = { any_country = { tag = AEN } }\n\t\tcomplete_effect = {\n\t\t\tif = { limit = { any_country = { tag = AEN } } every_country = { limit = { tag = AEN } add_stability = 0.05 } }\n\t\t}\n\t}\n}\n' }), []);
});

test('random_list_trigger: a trigger block in a random_list option fails; modifier factor 0 passes', () => {
  assert.deepEqual(rules({ 'common/scripted_effects/x.txt': 'zin_x = {\n\trandom_list = {\n\t\t10 = { trigger = { has_country_flag = f } add_stability = 0.05 }\n\t\t10 = { }\n\t}\n}\n' }), ['random_list_trigger']);
  assert.deepEqual(rules({ 'common/scripted_effects/x.txt': 'zin_x = {\n\trandom_list = {\n\t\t10 = { modifier = { factor = 0 NOT = { has_country_flag = f } } add_stability = 0.05 }\n\t\t10 = { }\n\t}\n}\n' }), []);
});

test('strategy_execution: an execution_type or ordertype the game does not read fails; the documented values pass', () => {
  const strat = (ex, ord = 'front') => `zin_s = {
	ai_strategy = {
		type = front_control
		tag = AEN
		ordertype = ${ord}
		execution_type = ${ex}
	}
}
`;
  assert.deepEqual(rules({ 'common/ai_strategy/x.txt': strat('aggressive') }), ['strategy_execution']);
  assert.deepEqual(rules({ 'common/ai_strategy/x.txt': strat('rush', 'attack') }), ['strategy_execution']);
  for (const ex of ['careful', 'balanced', 'rush', 'rush_weak']) assert.deepEqual(rules({ 'common/ai_strategy/x.txt': strat(ex, 'invasion') }), []);
});

test('market_strategy_id and bonus_enum: an archetype as a market id fails; the category passes; the bonus enum must match the staged equipment', () => {
  const enums = list => `script_enum_equipment_category = {\n\tinfantry\n\tsupport\n}\nscript_enum_equipment_bonus_type = {\n${list.map(k => `\t${k}`).join('\n')}\n}\n`;
  const eq = 'equipments = {\n\tzin_arms_equipment = { is_archetype = yes type = infantry }\n\tzin_arms_equipment_0 = { archetype = zin_arms_equipment }\n\tzin_hull_x = { is_archetype = yes alias = heavy_cruiser }\n}\n';
  const strat = id => `zin_s = {\n\tai_strategy = {\n\t\ttype = equipment_market_for_sale_threshold\n\t\tid = ${id}\n\t\tvalue = 10\n\t}\n}\n`;
  const good = enums(['infantry', 'support', 'zin_arms_equipment', 'zin_arms_equipment_0', 'zin_hull_x', 'heavy_cruiser']);
  assert.deepEqual(rules({ 'common/script_enums.txt': good, 'common/units/equipment/x.txt': eq, 'common/ai_strategy/x.txt': strat('zin_arms_equipment') }), ['market_strategy_id']);
  assert.deepEqual(rules({ 'common/script_enums.txt': good, 'common/units/equipment/x.txt': eq, 'common/ai_strategy/x.txt': strat('infantry') }), []);
  assert.deepEqual(rules({ 'common/script_enums.txt': enums(['infantry', 'support', 'zin_arms_equipment', 'zin_arms_equipment_0', 'zin_hull_x', 'infantry_equipment_1']), 'common/units/equipment/x.txt': eq }), ['bonus_enum', 'bonus_enum']);
  // A buying strategy takes the archetype, a selling one the category.
  const buy = id => strat(id).replace('for_sale_threshold', 'buying_threshold');
  assert.deepEqual(rules({ 'common/script_enums.txt': good, 'common/units/equipment/x.txt': eq, 'common/ai_strategy/x.txt': buy('infantry') }), ['market_strategy_id']);
  assert.deepEqual(rules({ 'common/script_enums.txt': good, 'common/units/equipment/x.txt': eq, 'common/ai_strategy/x.txt': buy('zin_arms_equipment') }), []);
});

test('tech_gridbox: a root technology of a folder needs its gridbox in the tree window; a path child does not', () => {
  const techs = 'technologies = {\n\tzin_tech_a = {\n\t\tpath = { leads_to_tech = zin_tech_b research_cost_coeff = 1 }\n\t\tfolder = { name = zin_arms_folder position = { x = 0 y = 0 } }\n\t}\n\tzin_tech_b = {\n\t\tfolder = { name = zin_arms_folder position = { x = 0 y = 2 } }\n\t}\n}\n';
  const gui = box => `guiTypes = {\n\tcontainerWindowType = {\n\t\tname = "countrytechtreeview"\n\t\tcontainerWindowType = {\n\t\t\tname = "zin_arms_folder"\n\t\t\tgridboxtype = {\n\t\t\t\tname = "${box}"\n\t\t\t\tslotsize = { width = 70 height = 70 }\n\t\t\t}\n\t\t}\n\t}\n}\n`;
  assert.deepEqual(rules({ 'common/technologies/x.txt': techs, 'interface/countrytechtreeview.gui': gui('zin_tech_a_tree') }), []);
  assert.deepEqual(rules({ 'common/technologies/x.txt': techs, 'interface/countrytechtreeview.gui': gui('infantry_weapons_tree') }), ['tech_gridbox']);
  assert.deepEqual(rules({ 'common/technologies/x.txt': techs }), ['tech_gridbox']);
});

test('strategy_state_trigger is reported, not enforced: state_trigger on a garrison strategy', () => {
  const r = checkEngineForms(tree({ 'common/ai_strategy/x.txt': 'zin_s = {\n\tai_strategy = {\n\t\ttype = garrison\n\t\tvalue = 50\n\t\tstate_trigger = { is_coastal = yes }\n\t}\n\tai_strategy = {\n\t\ttype = front_unit_request\n\t\tvalue = 50\n\t\tstate_trigger = { is_coastal = yes }\n\t}\n}\n' }));
  assert.deepEqual([r.errors.length, r.reported.strategy_state_trigger], [0, ['common/ai_strategy/x.txt:5']]);
});

test('ship_variant: a modular hull ship needs version_name and the variant in its country history', () => {
  const eq = 'equipments = {\n\tzin_hull_galley = { is_archetype = yes module_slots = { fixed_propulsion_slot = { required = yes } } }\n\tzin_hull_galley_0 = { archetype = zin_hull_galley }\n}\n';
  const oob = v => `units = {\n\tfleet = {\n\t\ttask_force = {\n\t\t\tship = { name = "A" definition = zin_ship_galley equipment = { zin_hull_galley_0 = { amount = 1 owner = AEN${v ? ` version_name = "${v}"` : ''} } } }\n\t\t}\n\t}\n}\n`;
  const hist = 'capital = 1\ncreate_equipment_variant = {\n\tname = "Oared Galley"\n\ttype = zin_hull_galley_0\n\tmodules = { fixed_propulsion_slot = zin_mod_oars }\n}\n';
  assert.deepEqual(rules({ 'common/units/equipment/x.txt': eq, 'history/units/AEN_world.txt': oob(null), 'history/countries/AEN - Aenor.txt': hist }), ['ship_variant']);
  assert.deepEqual(rules({ 'common/units/equipment/x.txt': eq, 'history/units/AEN_world.txt': oob('Other Galley'), 'history/countries/AEN - Aenor.txt': hist }), ['ship_variant']);
  assert.deepEqual(rules({ 'common/units/equipment/x.txt': eq, 'history/units/AEN_world.txt': oob('Oared Galley'), 'history/countries/AEN - Aenor.txt': hist }), []);
});

test('C3 technology names: a vanilla or short technology name in ZIN set_technology or has_tech dangles; a ZIN technology does not', () => {
  const tech = { rel: 'common/technologies/zin_arms.txt', source: 'mod', text: 'technologies = {\n\t@cost = 1\n\tzin_tech_iron_arms = { research_cost = 1 }\n}\n' };
  const hist = body => ({ rel: 'history/countries/AEN - Aenor.txt', source: 'mod', text: body });
  const universe = definitions([{ rel: 'common/technologies/infantry.txt', source: 'game', text: 'technologies = {\n\tinfantry_weapons = { }\n\ttech_support = { }\n}\n' }]);
  const dangling = files => danglingReferences(files, universe).filter(r => r.cat === 'technology').map(r => r.name).sort();
  assert.deepEqual(definitions([tech]).get('technology') && [...definitions([tech]).get('technology').keys()], ['zin_tech_iron_arms']);
  assert.deepEqual(dangling([tech, hist('set_technology = {\n\tinfantry_weapons = 1\n\ttech_support = 1\n}\n')]), ['infantry_weapons', 'tech_support']);
  assert.deepEqual(dangling([tech, hist('set_technology = {\n\tiron_arms = 1\n}\n')]), ['iron_arms']);
  assert.deepEqual(dangling([tech, hist('set_technology = {\n\tzin_tech_iron_arms = 1\n\tpopup = no\n}\n'), { rel: 'events/x.txt', source: 'mod', text: 'x = {\n\ttrigger = { has_tech = zin_tech_iron_arms }\n}\n' }]), []);
  assert.deepEqual(references([{ rel: 'events/x.txt', source: 'mod', text: 'x = {\n\ttrigger = { has_tech = basic_train }\n}\n' }], universe).map(r => `${r.cat}:${r.name}`), ['technology:basic_train']);
});

test('advisor_script_role: an add_advisor_role with allowed or an effect block fails; slot, token, cost and traits pass', () => {
  const role = body => `zin_x = {
	add_advisor_role = { character = zin_a advisor = { slot = political_advisor idea_token = zin_a_adv ${body} traits = { zin_t } } }
}
`;
  assert.deepEqual(rules({ 'common/scripted_effects/x.txt': role('allowed = { original_tag = ALP }') }), ['advisor_script_role']);
  assert.deepEqual(rules({ 'common/scripted_effects/x.txt': role('on_add = { add_stability = 0.1 }') }), ['advisor_script_role']);
  assert.deepEqual(rules({ 'common/scripted_effects/x.txt': role('cost = 150') }), []);
});

test('unknown_trigger and unknown_effect: the names the game lacks fail, the real ones pass', () => {
  const dec = body => `zin_cat = {\n\tzin_dec = {\n\t\tavailable = {\n\t\t\t${body}\n\t\t}\n\t}\n}\n`;
  assert.deepEqual(rules({ 'common/decisions/x.txt': dec('navy_experience > 24') }), ['unknown_trigger']);
  assert.deepEqual(rules({ 'common/decisions/x.txt': dec('stability > 0.4') }), ['unknown_trigger']);
  assert.deepEqual(rules({ 'common/decisions/x.txt': dec('has_navy_experience > 24\n\t\t\thas_stability > 0.4') }), []);
  assert.deepEqual(rules({ 'common/decisions/x.txt': 'zin_cat = {\n\tzin_dec = {\n\t\tcomplete_effect = {\n\t\t\tnavy_experience = -25\n\t\t}\n\t}\n}\n' }), []);
  assert.deepEqual(rules({ 'common/scripted_effects/x.txt': 'zin_x = {\n\tif = {\n\t\tlimit = { has_global_event_target = zin_t }\n\t\tclear_country_flag = zin_f\n\t}\n}\n' }), ['unknown_trigger', 'unknown_effect']);
  assert.deepEqual(rules({ 'common/scripted_effects/x.txt': 'zin_x = {\n\tif = {\n\t\tlimit = { has_event_target = zin_t }\n\t\tclr_country_flag = zin_f\n\t}\n}\n' }), []);
});

test('targeted_modifier_nested: targeted_modifier inside an idea modifier fails; beside it passes', () => {
  const idea = body => `ideas = {\n\tcountry = {\n\t\tzin_i = {\n${body}\n\t\t}\n\t}\n}\n`;
  assert.deepEqual(rules({ 'common/ideas/x.txt': idea('\t\t\tmodifier = {\n\t\t\t\ttargeted_modifier = { tag = ZOL attack_bonus_against = 0.3 }\n\t\t\t}') }), ['targeted_modifier_nested']);
  assert.deepEqual(rules({ 'common/ideas/x.txt': idea('\t\t\ttargeted_modifier = { tag = ZOL attack_bonus_against = 0.3 }') }), []);
});

test('country_token: var: and OVERLORD in a country field fail; the scoped form passes', () => {
  assert.deepEqual(rules({ 'common/scripted_triggers/x.txt': 'zin_x = {\n\thas_opinion = { target = var:global.zin_convener value > 49 }\n}\n' }), ['country_token']);
  assert.deepEqual(rules({ 'common/scripted_triggers/x.txt': 'zin_x = {\n\thas_opinion = { target = OVERLORD value < 0 }\n}\n' }), ['country_token']);
  assert.deepEqual(rules({ 'common/scripted_effects/x.txt': 'zin_x = {\n\tadd_to_war = { targeted_alliance = var:global.zin_convener enemy = PREV hostility_reason = asked_to_join }\n}\n' }), ['country_token']);
  assert.deepEqual(rules({ 'common/scripted_effects/x.txt': 'zin_x = {\n\tannex_country = { target = var:global.zin_host }\n\tdiplomatic_relation = { country = var:zin_pick relation = non_aggression_pact active = yes }\n}\n' }), ['country_token', 'country_token']);
  assert.deepEqual(rules({ 'common/scripted_effects/x.txt': 'zin_x = {\n\tvar:global.zin_host = { PREV = { annex_country = { target = PREV } } }\n}\n' }), []);
});

test('null_token and prose_header: a null value and a header line without # fail', () => {
  assert.deepEqual(rules({ 'common/scripted_effects/x.txt': 'zin_x = {\n\tcapital_scope = { create_unit = { owner = PREV prioritize_location = null } }\n}\n' }), ['null_token']);
  assert.deepEqual(rules({ 'common/on_actions/x.txt': '# Generated.\n# on_startup: the draws\nmarked as known. on_capitulation: a court.\non_actions = {\n}\n' }), ['prose_header']);
  assert.deepEqual(rules({ 'common/on_actions/x.txt': '# Generated.\n# on_startup: the draws\n# marked as known.\non_actions = {\n}\n' }), []);
});

test('raid_requirements, raid_battalion and naval_terrain_unit: a raid needs real battalions and a water terrain real sub-units', () => {
  const units = 'sub_units = {\n\tzin_men_rangers = { }\n\tzin_ship_galley = { }\n}\n';
  const raid = req => `types = {\n\tzin_raid = {\n\t\tdays_to_prepare = 60\n${req}\n\t}\n}\n`;
  assert.deepEqual(rules({ 'common/units/x.txt': units, 'common/raids/x.txt': raid('') }), ['raid_requirements']);
  assert.deepEqual(rules({ 'common/units/x.txt': units, 'common/raids/x.txt': raid('\t\tunit_requirements = { battalion_types = { infantry = { min = 3 } } }') }), ['raid_battalion']);
  assert.deepEqual(rules({ 'common/units/x.txt': units, 'common/raids/x.txt': raid('\t\tunit_requirements = { battalion_types = { zin_men_rangers = { min = 2 } } }') }), []);
  const terrain = key => `categories = {\n\twater_deep_ocean = {\n\t\tnaval_terrain = yes\n\t\t${key} = {\n\t\t\tnavy_visibility = -0.15\n\t\t}\n\t}\n}\n`;
  assert.deepEqual(rules({ 'common/units/x.txt': units, 'common/terrain/00_terrain.txt': terrain('submarine') }), ['naval_terrain_unit']);
  assert.deepEqual(rules({ 'common/units/x.txt': units, 'common/terrain/00_terrain.txt': terrain('zin_ship_galley') }), []);
});

test('faction_default_group and division_names_group: two defaults of one group and an unknown names group fail', () => {
  const groups = 'zin_rule_group_joining = {\n\trules = {\n\t\tzin_join_a\n\t\tzin_join_b\n\t}\n}\n';
  const tpl = list => `zin_faction_x = {\n\tdefault_rules = {\n${list.map(r => `\t\t${r}`).join('\n')}\n\t}\n}\n`;
  assert.deepEqual(rules({ 'common/factions/rules/groups/x.txt': groups, 'common/factions/templates/x.txt': tpl(['zin_join_a', 'zin_join_b', 'war_rule']) }), ['faction_default_group']);
  assert.deepEqual(rules({ 'common/factions/rules/groups/x.txt': groups, 'common/factions/templates/x.txt': tpl(['zin_join_a', 'war_rule']) }), []);
  const names = 'ZIN_HOSTS_ICE = {\n\tname = "Ice"\n}\n';
  const effect = group => `zin_x = {\n\tdivision_template = {\n\t\tname = "W"\n\t\tdivision_names_group = ${group}\n\t}\n}\n`;
  assert.deepEqual(rules({ 'common/units/names_divisions/x.txt': names, 'common/scripted_effects/x.txt': effect('ZIN_HOSTS') }), ['division_names_group']);
  assert.deepEqual(rules({ 'common/units/names_divisions/x.txt': names, 'common/scripted_effects/x.txt': effect('ZIN_HOSTS_ICE') }), []);
});

test('startup_scope: a scripted effect or trigger in on_startup outside a country fails; inside random_country it passes', () => {
  const eff = 'zin_start = {\n\tset_global_flag = zin_x\n}\n';
  const trg = 'zin_on = {\n\tOR = {\n\t\thas_global_flag = a\n\t}\n}\n';
  const oa = body => `on_actions = {\n\ton_startup = {\n\t\teffect = {\n${body}\n\t\t}\n\t}\n}\n`;
  assert.deepEqual(rules({ 'common/scripted_effects/x.txt': eff, 'common/on_actions/x.txt': oa('\t\t\tif = {\n\t\t\t\tlimit = { NOT = { has_global_flag = f } }\n\t\t\t\tzin_start = yes\n\t\t\t}') }), ['startup_scope']);
  assert.deepEqual(rules({ 'common/scripted_triggers/x.txt': trg, 'common/on_actions/x.txt': oa('\t\t\tif = {\n\t\t\t\tlimit = { zin_on = yes }\n\t\t\t\tset_global_flag = f\n\t\t\t}') }), ['startup_scope']);
  assert.deepEqual(rules({ 'common/scripted_effects/x.txt': eff, 'common/scripted_triggers/x.txt': trg, 'common/on_actions/x.txt': oa('\t\t\trandom_country = {\n\t\t\t\tif = {\n\t\t\t\t\tlimit = { zin_on = yes }\n\t\t\t\t\tzin_start = yes\n\t\t\t\t}\n\t\t\t}') }), []);
});

test('stockpile_type: a stockpile effect naming an equipment no staged file defines fails', () => {
  const eq = 'equipments = {\n\tzin_arms_equipment = { is_archetype = yes }\n}\n';
  const eff = t => `zin_x = {\n\tadd_equipment_to_stockpile = { type = ${t} amount = 5 }\n}\n`;
  assert.deepEqual(rules({ 'common/units/equipment/x.txt': eq, 'common/scripted_effects/x.txt': eff('infantry_equipment') }), ['stockpile_type']);
  assert.deepEqual(rules({ 'common/units/equipment/x.txt': eq, 'common/scripted_effects/x.txt': eff('zin_arms_equipment') }), []);
});

test('fleet_port: a fleet in a province with no naval_base in a state history fails; a province with one passes', () => {
  const state = 'state = {\n\tid = 1\n\thistory = {\n\t\tbuildings = {\n\t\t\t2931 = { naval_base = 1 }\n\t\t}\n\t}\n\tprovinces = { 2931 2932 }\n}\n';
  const oob = p => `units = {\n\tfleet = {\n\t\tname = "F"\n\t\tnaval_base = ${p}\n\t\ttask_force = {\n\t\t\tname = "T"\n\t\t\tlocation = ${p}\n\t\t}\n\t}\n\tdivision = { name = "D" location = 2932 division_template = "x" }\n}\n`;
  assert.deepEqual(rules({ 'history/states/1-x.txt': state, 'history/units/AAA_world.txt': oob(2932) }), ['fleet_port', 'fleet_port']);
  assert.deepEqual(rules({ 'history/states/1-x.txt': state, 'history/units/AAA_world.txt': oob(2931) }), []);
});

test('create_unit_scope: create_unit in a country scope or a bare definition fails; a state id, capital_scope, a state iterator, a state target or a state variable passes', () => {
  const eff = body => ({ 'common/scripted_effects/x.txt': `zin_x = {\n${body}\n}\n` });
  const unit = 'create_unit = { division = "division_template = \\"H\\"" owner = PREV }';
  // The logged form (events/zin_afrit_mechanic.txt: "create_unit -- invalid scope state"): a tag scope, and the scripted effect body itself.
  assert.deepEqual(rules({ 'events/x.txt': `country_event = {\n\tid = x.1\n\timmediate = {\n\t\tWOR = { ${unit} }\n\t}\n}\n` }), ['create_unit_scope']);
  assert.deepEqual(rules(eff(`\tif = { limit = { always = yes } ${unit} }`)), ['create_unit_scope']);
  assert.deepEqual(rules(eff(`\tvar:global.zin_einar_host = { ${unit} }`)), ['create_unit_scope'], 'a variable never set to a state');
  assert.deepEqual(rules(eff(`\trandom_list = { 50 = { ${unit} } 50 = { } }`)), ['create_unit_scope'], 'a random_list weight is not a state id');
  assert.deepEqual(rules(eff(`\tcapital_scope = { save_event_target_as = zin_t }\n\tROOT = { save_event_target_as = zin_t }\n\tevent_target:zin_t = { ${unit} }`)), ['create_unit_scope'], 'a target also saved on a country');
  assert.deepEqual(rules(eff(`\trandom_country = { capital_scope = { ${unit} } }`)), []);
  assert.deepEqual(rules(eff(`\t123 = { for_loop_effect = { end = 2 ${unit} } }`)), []);
  assert.deepEqual(rules(eff(`\trandom_owned_state = { limit = { is_coastal = yes } meta_effect = { text = { ${unit} } P = "1" } }`)), []);
  assert.deepEqual(rules(eff(`\tevery_controlled_state = { save_event_target_as = zin_t }\n\tevent_target:zin_t = { ${unit} }`)), []);
  assert.deepEqual(rules(eff(`\trandom_state = { set_temp_variable = { zin_where = THIS } }\n\tvar:zin_where = { ${unit} }`)), []);
});

test('unguarded_clear: a bare clear and the clear of a regular target fail; the guarded clear of a global target passes', async () => {
  const { clearGlobalTarget } = await import('./lib/core.mjs');
  const eff = body => ({ 'common/scripted_effects/x.txt': `zin_x = {\n${body}\n\trandom_country = { save_global_event_target_as = zin_pick }\n}\n` });
  // The logged form (zin_world_schedule_tick: "Trying to remove undefined event target: zin_world_runner").
  assert.deepEqual(rules(eff('\tclear_global_event_target = zin_pick')), ['unguarded_clear']);
  assert.deepEqual(rules(eff('\tif = { limit = { NOT = { has_event_target = zin_pick } } clear_global_event_target = zin_pick }')), ['unguarded_clear'], 'a negated test is no guard');
  assert.deepEqual(rules(eff('\tif = { limit = { has_event_target = zin_other } clear_global_event_target = zin_pick }')), ['unguarded_clear']);
  assert.deepEqual(rules(eff(`\t${clearGlobalTarget('zin_pick')}`)), []);
  assert.deepEqual(rules(eff('\tif = { limit = { has_event_target = zin_pick } event_target:zin_pick = { clr_country_flag = f } clear_global_event_target = zin_pick }')), []);
  assert.deepEqual(rules({ 'common/scripted_effects/x.txt': 'zin_x = {\n\trandom_owned_state = { save_event_target_as = zin_muster }\n\tif = { limit = { has_event_target = zin_muster } clear_global_event_target = zin_muster }\n}\n' }), ['unguarded_clear'], 'a regular target cannot be cleared');
});
