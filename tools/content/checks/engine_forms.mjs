// Engine-form checks over the staged tree: script forms the game parses but rejects at load or at run time, each taken from a
// group of the first integrated Linux run's error log (docs/plans/zin-errors/r3b_profile.md, fixes in r3b_fixes.md and
// powder_and_pass2_handoff.md).
//   rule_desc              a game rule carries desc only on its options ("Unexpected token: desc"; vanilla 00_game_rules.txt has none)
//   opinion_var_target     the target field of an opinion-modifier effect takes no var: token ("Malformed token: var:<name>")
//   effect_arguments       a ZIN scripted effect is called with `= yes`; a block of KEY = value arguments is read as effects
//                          ("Invalid effect 'STANCE'", then parser errors through the rest of the file; decision E1: temp variables)
//   convoy_types           one equipment of the convoy archetype ("Multiple convoy types are not supported")
//   recruit_on_actions     no recruit_character in an on_action: the game recruits a character only in history ("recruit_character should
//                          only happen in game/history files")
//   opinion_check_block    has_opinion_modifier takes a modifier name only ("Invalid trigger 'target'"); test the targeted flag that
//                          is set beside the modifier instead
//   recruit_in_game        no recruit_character anywhere outside history/ (the same log line): modules/late_characters.mjs makes every
//                          call during play a set_nationality move of a character recruited in its home realm's history
//   ship_variant           a ship of a modular hull names the variant (version_name) its country history creates ("Could not find proper
//                          equipment variant", "does not have any equipment variant for type")
//   decision_state_trigger a decision makes itself state-targeted with state_target ("Unexpected token: state_trigger"; vanilla writes
//                          state_target, the installed decisions _documentation.md misnames it)
//   trait_slot             a leader trait carries no slot ("Unknown modifier: slot"); the slot belongs to the character's advisor role
//   iterator_as_effect     an any_* iterator is a trigger and cannot run as an effect ("Invalid effect 'any_country'"); every_* or
//                          random_* with a limit is the effect
//   random_list_trigger    a random_list option takes no trigger block ("Invalid effect 'trigger'"); vanilla rules an option out with
//                          modifier = { factor = 0 ... }
//   market_strategy_id     the id of an equipment_market_* AI strategy that sells is an equipment category of script_enum_equipment_category
//                          ("Malformed token: zin_mounts_equipment"; vanilla writes infantry, support, train); the id of one that buys
//                          (equipment_market_buying_threshold, equipment_market_buy) is an equipment archetype ("Malformed token: infantry";
//                          vanilla writes infantry_equipment, support_equipment_1, convoy)
//   tech_gridbox           a technology placed in a folder with no path parent has a gridbox <technology>_tree in that folder's window of
//                          interface/countrytechtreeview.gui ("Found no grid box for tech"; lib/tech_tree_gui.mjs writes the windows)
//   bonus_enum             script_enum_equipment_bonus_type lists exactly the equipment categories and the staged equipment keys and
//                          hull aliases ("... is in script enum ... but is not an equipment type", "... is not in script enum ...")
//   advisor_script_role    an advisor role added by add_advisor_role carries no effect or trigger block ("advisor role created via script
//                          cannot contain any effects or triggers"): allowed, visible, available, ai_will_do, on_add, on_remove and
//                          do_effect belong to the database role in common/characters only
//   unknown_trigger        stability and the three experience pools are read with has_stability, has_army_experience, has_navy_experience and
//                          has_air_experience ("Invalid trigger 'stability'"); has_global_event_target is has_event_target
//   unknown_effect         clear_country_flag is clr_country_flag; reverse_remove_opinion_modifier does not exist (remove the modifier in the other scope)
//   targeted_modifier_nested  targeted_modifier is a block of an idea beside modifier ("Unknown modifier: targeted_modifier")
//   country_token          has_opinion target, add_to_war targeted_alliance, annex_country target and diplomatic_relation country take no var: and
//                          no OVERLORD ("Malformed token"); scope to the country and name the caller PREV
//   division_names_group   a division_names_group names a group of common/units/names_divisions ("refers to the unknown tag")
//   stockpile_type         add_equipment_to_stockpile names a staged equipment (a vanilla key no ZIN file defines logs "invalid database object")
//   null_token, prose_header  no value reads null, undefined or NaN; the first line of code of a script is not prose (a header comment line lost its #)
//   raid_requirements, raid_battalion, naval_terrain_unit  a raid has unit_requirements of real sub-units; a water terrain keys real sub-units
//   faction_default_group  a faction template defaults at most one rule of a rule group ("Default rule X replaces Y")
//   fleet_port             a fleet's location and naval_base are provinces that hold a naval_base in a state history ("Trying to move navy to land province with no port")
//   startup_scope          on_startup runs on no scope: a scripted effect or trigger there sits inside a country scope
//   create_unit_scope      create_unit runs inside the state it fills ("create_unit -- invalid scope state" in a country scope; the
//                          installed scripts call it from a state id, capital_scope, a state iterator or a decision's target state)
//   compare_token          has_manpower is compared, never set equal ("Not a valid compare token in trigger '='"): has_manpower > N
//   strategy_execution     an AI strategy's execution_type is careful, balanced, rush or rush_weak and its ordertype front or invasion
//                          ("Unexpected token: execution_type" for aggressive; installed common/ai_strategy/_documentation.md)
//   unguarded_clear        clear_global_event_target names a global target and sits in an if that tests has_event_target for it ("Trying
//                          to remove undefined event target"); lib/core.mjs clearGlobalTarget writes the guarded form
// Reported, not enforced: strategy_state_trigger (state_trigger on an AI strategy type the
// installed documentation does not give it; owned by the story AI slice).
// The technology names (set_technology, has_tech) are held by the C3 reference scan (checks/vanilla_refs.mjs, category technology).
import path from 'node:path';
import { parse, walk, scriptText } from '../lib/clausewitz.mjs';
import { folderGridboxes } from '../lib/tech_tree_gui.mjs';

const MARKET_BUY = new Set(['equipment_market_buying_threshold', 'equipment_market_buy']);
// Trigger names the game lacks and what is meant; effect names the game lacks and what is meant.
const BAD_TRIGGERS = { stability: 'has_stability', army_experience: 'has_army_experience', navy_experience: 'has_navy_experience', air_experience: 'has_air_experience' };
const BAD_EFFECTS = { clear_country_flag: 'clr_country_flag', reverse_remove_opinion_modifier: "remove_opinion_modifier inside the other country's scope" };
const COUNTRY_FIELDS = [['has_opinion', 'target'], ['add_to_war', 'targeted_alliance'], ['annex_country', 'target'], ['diplomatic_relation', 'country']];
const SCRIPT_ROLE_BLOCKS = new Set(['allowed', 'visible', 'available', 'ai_will_do', 'on_add', 'on_remove', 'do_effect']);
const OPINION_EFFECTS = new Set(['add_opinion_modifier', 'reverse_add_opinion_modifier', 'remove_opinion_modifier']);
const isScript = rel => /^(common|events|history)\/.*\.txt$/.test(rel);
const child = (block, key) => Array.isArray(block) ? block.find(x => x.k === key) : undefined;
// The blocks whose body runs as effects, and the blocks whose body is read as triggers (the nearest one decides).
const EFFECT_BLOCKS = new Set(['complete_effect', 'remove_effect', 'timeout_effect', 'cancel_effect', 'immediate', 'option', 'completion_reward', 'select_effect', 'on_add', 'on_remove', 'effect', 'hidden_effect', 'effect_tooltip', 'on_complete', 'on_cancel', 'on_activate', 'on_deactivate', 'after']);
const TRIGGER_BLOCKS = new Set(['limit', 'trigger', 'available', 'visible', 'allowed', 'modifier', 'ai_will_do', 'ai_chance', 'NOT', 'OR', 'AND', 'NOR', 'NAND', 'custom_trigger_tooltip', 'hidden_trigger', 'enable', 'abort', 'bypass', 'cancel_trigger', 'cancel', 'target_trigger', 'target_root_trigger', 'count_triggers', 'is_valid', 'can_be_produced', 'can_be_lend_leased', 'potential', 'allowed_civil_war', 'activation', 'remove_trigger', 'mean_time_to_happen', 'available_if_capitulated', 'take_states', 'state_trigger', 'country_trigger', 'meta_trigger']);
// AI strategy types that read a state_trigger (installed common/ai_strategy/_documentation.md).
const STATE_TRIGGER_STRATEGIES = new Set(['front_unit_request', 'front_control', 'force_concentration_front_factor', 'force_concentration_target_weight']);
// The values an AI strategy's execution_type and ordertype take (installed common/ai_strategy/_documentation.md, front_control).
export const STRATEGY_VALUES = { execution_type: new Set(['careful', 'balanced', 'rush', 'rush_weak']), ordertype: new Set(['front', 'invasion']) };

// The identifiers of a top-level block of a script_enums text (one identifier per line).
export function enumIdentifiers(text, key) {
  const m = new RegExp(`^${key}\\s*=\\s*\\{`, 'm').exec(text);
  if (!m) return null;
  let depth = 0, i = m.index + m[0].length - 1;
  for (; i < text.length; i++) { const c = text[i]; if (c === '#') { while (i < text.length && text[i] !== '\n') i++; continue; } if (c === '{') depth++; else if (c === '}' && --depth === 0) break; }
  return text.slice(m.index + m[0].length, i).split('\n').map(l => l.replace(/#.*/, '').trim()).filter(l => /^[A-Za-z0-9_]+$/.test(l));
}

// Is the entry at the end of `ancestors` in effect context? The nearest effect or trigger block decides; a scripted effect's body is an
// effect, a scripted trigger's a trigger.
function context(rel, ancestors) {
  for (let i = ancestors.length - 1; i >= 0; i--) {
    const k = ancestors[i].k;
    if (TRIGGER_BLOCKS.has(k)) return 'trigger';
    if (EFFECT_BLOCKS.has(k)) return 'effect';
  }
  const dir = path.posix.dirname(rel);
  if (dir === 'common/scripted_effects') return 'effect';
  return null;
}

// files: Map<rel, Buffer> (the staged tree). Returns { errors: [{ rule, rel, line, message }], reported: { rule: [ 'rel:line' ] } }.
export function checkEngineForms(files) {
  const errors = [], reported = { strategy_state_trigger: [] };
  const err = (rule, rel, line, message) => errors.push({ rule, rel, line, message });
  const parsed = new Map();
  for (const [rel, bytes] of files) if (isScript(rel)) parsed.set(rel, parse(scriptText(bytes)));

  // ZIN scripted effects, by name (the targets of effect_arguments).
  const effects = new Set();
  for (const [rel, ents] of parsed) if (path.posix.dirname(rel) === 'common/scripted_effects') for (const e of ents) if (e.k && Array.isArray(e.v)) effects.add(e.k);

  // Modular hulls (an archetype with module_slots) and their types; the variants each country history creates; every equipment key and
  // hull alias (the bonus enum).
  const modular = new Set(), archetypeOf = new Map(), created = new Map(), equipmentKeys = new Set(), aliases = new Set(), archetypes = new Set();
  for (const [rel, ents] of parsed) {
    if (!rel.startsWith('common/units/equipment/') || rel.includes('/modules/') || rel.includes('/upgrades/')) continue;
    for (const top of ents) if (top.k === 'equipments' && Array.isArray(top.v)) for (const eq of top.v) {
      if (!eq.k || !Array.isArray(eq.v)) continue;
      equipmentKeys.add(eq.k);
      if (child(eq.v, 'is_archetype')?.v === 'yes') archetypes.add(eq.k);
      if (child(eq.v, 'module_slots')) modular.add(eq.k);
      const a = child(eq.v, 'archetype')?.v;
      if (typeof a === 'string') archetypeOf.set(eq.k, a);
      const al = child(eq.v, 'alias')?.v;
      if (typeof al === 'string') aliases.add(al);
    }
  }
  const convoys = [...archetypeOf].filter(([, a]) => a === 'convoy').map(([k]) => k);
  if (convoys.length > 1) err('convoy_types', 'common/units/equipment', 0, `${convoys.length} convoy types (${convoys.join(', ')}); the game supports one`);
  const isModular = type => modular.has(type) || modular.has(archetypeOf.get(type));

  // The equipment categories and the bonus enum of the staged script_enums.txt.
  const enumsBytes = files.get('common/script_enums.txt');
  const enumsText = enumsBytes ? scriptText(enumsBytes) : null;
  const categories = enumsText ? new Set(enumIdentifiers(enumsText, 'script_enum_equipment_category') ?? []) : null;
  if (enumsText && equipmentKeys.size) {
    const listed = new Set(enumIdentifiers(enumsText, 'script_enum_equipment_bonus_type') ?? []);
    const want = new Set([...categories, ...equipmentKeys, ...aliases]);
    const extra = [...listed].filter(k => !want.has(k)), missing = [...want].filter(k => !listed.has(k));
    if (extra.length) err('bonus_enum', 'common/script_enums.txt', 0, `${extra.length} entries of script_enum_equipment_bonus_type are neither a category nor a staged equipment (${extra.slice(0, 6).join(', ')})`);
    if (missing.length) err('bonus_enum', 'common/script_enums.txt', 0, `${missing.length} staged equipment keys or aliases are missing from script_enum_equipment_bonus_type (${missing.slice(0, 6).join(', ')})`);
  }

  const nameGroups = new Set();
  for (const [rel, ents] of parsed) if (rel.startsWith('common/units/names_divisions/')) for (const e of ents) if (e.k && Array.isArray(e.v)) nameGroups.add(e.k);
  for (const [rel, ents] of parsed) {
    const dir = path.posix.dirname(rel);
    if (dir === 'common/game_rules') for (const r of ents) if (r.k && Array.isArray(r.v)) { const d = child(r.v, 'desc'); if (d) err('rule_desc', rel, d.line, `game rule ${r.k} has a rule-level desc`); }
    if (rel.startsWith('history/countries/')) {
      const tag = /^history\/countries\/([A-Z0-9]{3}) - /.exec(rel)?.[1];
      walk(ents, e => {
        if (e.k !== 'create_equipment_variant' || !Array.isArray(e.v)) return;
        const type = child(e.v, 'type')?.v, name = child(e.v, 'name')?.v;
        if (tag && type) (created.get(tag) ?? created.set(tag, new Set()).get(tag)).add(`${type}|${name}`);
      });
    }
    walk(ents, (e, a) => {
      if (OPINION_EFFECTS.has(e.k) && Array.isArray(e.v)) { const t = child(e.v, 'target'); if (typeof t?.v === 'string' && t.v.startsWith('var:')) err('opinion_var_target', rel, t.line, `${e.k} target = ${t.v}: scope to the variable's country and name the caller as PREV`); }
      if (e.k === 'add_advisor_role' && Array.isArray(e.v)) {
        const adv = child(e.v, 'advisor');
        if (Array.isArray(adv?.v)) for (const b of adv.v) if (SCRIPT_ROLE_BLOCKS.has(b.k)) err('advisor_script_role', rel, b.line ?? e.line, `add_advisor_role carries ${b.k}; only a database advisor role can hold effects or triggers`);
      }
      // Names the game does not know in a trigger or effect position (each taken from an error.log line of the Linux run).
      if (e.k && BAD_TRIGGERS[e.k] && !Array.isArray(e.v) && e.op && /^(common\/(decisions|national_focus|scripted_triggers|scripted_effects|on_actions|ai_strategy)|events)\//.test(rel) && context(rel, a) === 'trigger') err('unknown_trigger', rel, e.line, `${e.k} is not a trigger; write ${BAD_TRIGGERS[e.k]}`);
      if (e.k === 'has_global_event_target') err('unknown_trigger', rel, e.line, 'has_global_event_target is not a trigger; has_event_target also finds a global target');
      if (e.k === 'has_manpower' && e.op === '=' && !Array.isArray(e.v) && context(rel, a) === 'trigger') err('compare_token', rel, e.line, `has_manpower takes a comparison ("Not a valid compare token in trigger '='"): write has_manpower > ${Number(e.v) - 1}`);
      if (e.k && BAD_EFFECTS[e.k]) err('unknown_effect', rel, e.line, `${e.k} is not an effect; write ${BAD_EFFECTS[e.k]}`);
      if (e.k === 'modifier' && Array.isArray(e.v) && /^common\/(ideas|dynamic_modifiers)\//.test(rel) && e.v.some(x => x.k === 'targeted_modifier')) err('targeted_modifier_nested', rel, e.line, 'targeted_modifier is a block of the idea beside modifier, not inside it');
      // A field that takes a country token takes no var: or OVERLORD (the game logs "Malformed token").
      for (const [blockKey, field] of COUNTRY_FIELDS) {
        if (e.k !== blockKey || !Array.isArray(e.v)) continue;
        const t = child(e.v, field);
        if (typeof t?.v === 'string' && (t.v.startsWith('var:') || t.v === 'OVERLORD')) err('country_token', rel, t.line, `${blockKey} ${field} = ${t.v}: scope to that country and name the caller PREV`);
      }
      if (e.k === 'division_names_group' && typeof e.v === 'string' && nameGroups.size && !nameGroups.has(e.v)) err('division_names_group', rel, e.line, `division_names_group = ${e.v} names no group of common/units/names_divisions`);
      if (e.k === 'add_equipment_to_stockpile' && Array.isArray(e.v) && equipmentKeys.size) {
        const t = child(e.v, 'type')?.v;
        if (typeof t === 'string' && /^[a-z0-9_]+$/.test(t) && !equipmentKeys.has(t)) err('stockpile_type', rel, e.line, `add_equipment_to_stockpile type = ${t}, which no staged equipment defines`);
      }
      if (e.k === 'has_opinion_modifier' && Array.isArray(e.v)) err('opinion_check_block', rel, e.line, 'has_opinion_modifier takes a modifier name only; test the targeted flag set beside the modifier');
      if (e.k && a.length && effects.has(e.k) && Array.isArray(e.v) && e.v.some(x => x.k && /^[A-Z][A-Z0-9_]*$/.test(x.k))) err('effect_arguments', rel, e.line, `${e.k} is called with a block of arguments (${e.v.filter(x => x.k).map(x => x.k).join(', ')}); set zin_arg_* temp variables and call it with = yes`);
      if (e.k === 'recruit_character') {
        if (dir === 'common/on_actions') err('recruit_on_actions', rel, e.line, `recruit_character = ${e.v} in an on_action: recruit it in the country history`);
        else if (!rel.startsWith('history/')) err('recruit_in_game', rel, e.line, `recruit_character = ${e.v} during play: recruit it in a history and move it with set_nationality (modules/late_characters.mjs)`);
      }
      if (e.k === 'state_trigger' && rel.startsWith('common/decisions/') && a.length === 2) err('decision_state_trigger', rel, e.line, `decision ${a[1].k} writes state_trigger; the key is state_target`);
      if (e.k === 'state_trigger' && rel.startsWith('common/ai_strategy/') && a.at(-1)?.k === 'ai_strategy' && !STATE_TRIGGER_STRATEGIES.has(child(a.at(-1).v, 'type')?.v)) reported.strategy_state_trigger.push(`${rel}:${e.line}`);
      if (STRATEGY_VALUES[e.k] && rel.startsWith('common/ai_strategy/') && a.at(-1)?.k === 'ai_strategy' && !STRATEGY_VALUES[e.k].has(e.v)) err('strategy_execution', rel, e.line, `${e.k} = ${e.v}; the game reads ${[...STRATEGY_VALUES[e.k]].join(', ')}`);
      if (e.k === 'slot' && rel.startsWith('common/country_leader/') && a.length === 2) err('trait_slot', rel, e.line, `leader trait ${a[1].k} carries slot = ${e.v}`);
      if (e.k && /^any_[a-z_]+$/.test(e.k) && Array.isArray(e.v) && context(rel, a) === 'effect') err('iterator_as_effect', rel, e.line, `${e.k} runs as an effect; use every_${e.k.slice(4)} or random_${e.k.slice(4)} with a limit`);
      if (e.k === 'trigger' && a.length > 1 && a.at(-2).k === 'random_list' && a.at(-1).k !== 'random_list') err('random_list_trigger', rel, e.line, 'a random_list option has a trigger block; rule it out with modifier = { factor = 0 ... }');
      if (categories && e.k === 'ai_strategy' && Array.isArray(e.v) && /^equipment_market_/.test(child(e.v, 'type')?.v ?? '') && child(e.v, 'type').v !== 'equipment_market_trade_desire') {
        const id = child(e.v, 'id')?.v, type = child(e.v, 'type').v, buys = MARKET_BUY.has(type);
        if (typeof id === 'string' && buys && archetypes.size && !archetypes.has(id)) err('market_strategy_id', rel, e.line, `${type} names ${id}, which is not an equipment archetype`);
        else if (typeof id === 'string' && !buys && !categories.has(id)) err('market_strategy_id', rel, e.line, `${type} names ${id}, which is not an equipment category`);
      }
    });
  }
  // Whole-file forms: a script that reads null, undefined or NaN where a value belongs; a header whose comment line lost its #; a raid whose
  // battalions are not sub-units or that names none; a water terrain keyed by a type that is not a sub-unit; a faction template whose default
  // rules put two rules in one group (the game keeps only the last); a scripted effect or trigger called in on_startup outside any country.
  for (const [rel, bytes] of files) {
    if (!/^(common|events|history)\/.*\.txt$/.test(rel)) continue;
    const lines = scriptText(bytes).split('\n');
    lines.forEach((l, i) => { const code = l.replace(/"[^"]*"/g, '""').replace(/#.*/, ''); if (/[=<>]\s*(null|undefined|NaN)\b/.test(code)) err('null_token', rel, i + 1, `a value reads ${code.trim()}`); });
    const firstCode = lines.findIndex(l => l.trim() && !l.trim().startsWith('#'));
    if (firstCode > 0 && !rel.startsWith('common/synchronized_dynamic_tokens/') && !/[={}]/.test(lines[firstCode])) err('prose_header', rel, firstCode + 1, `the first code line is prose, not script: ${lines[firstCode].trim().slice(0, 60)}`);
  }
  const unitsDefined = new Set();
  for (const [rel, ents] of parsed) if (/^common\/units\/[^/]+\.txt$/.test(rel)) for (const top of ents) if (top.k === 'sub_units' && Array.isArray(top.v)) for (const u of top.v) if (u.k && Array.isArray(u.v)) unitsDefined.add(u.k);
  for (const [rel, ents] of parsed) {
    if (rel.startsWith('common/raids/')) for (const top of ents) if (top.k === 'types' && Array.isArray(top.v)) for (const t of top.v) if (t.k && Array.isArray(t.v)) {
      if (!t.v.some(x => x.k === 'unit_requirements')) err('raid_requirements', rel, t.line, `raid ${t.k} has no unit_requirements ("Missing or invalid requirements for raid type")`);
      if (unitsDefined.size) walk(t.v, x => { if (x.k === 'battalion_types' && Array.isArray(x.v)) for (const b of x.v) if (b.k && !unitsDefined.has(b.k)) err('raid_battalion', rel, b.line, `raid ${t.k} names ${b.k}, which is no sub-unit`); });
    }
    if (rel.startsWith('common/terrain/') && unitsDefined.size) for (const top of ents) if (top.k === 'categories' && Array.isArray(top.v)) for (const cat of top.v) if (Array.isArray(cat.v) && child(cat.v, 'naval_terrain')?.v === 'yes') for (const x of cat.v) if (x.k && x.k !== 'color' && Array.isArray(x.v) && !unitsDefined.has(x.k)) err('naval_terrain_unit', rel, x.line, `${cat.k} keys ${x.k}, which is no sub-unit ("sub unit not found for terrain")`);
  }
  const groupOfRule = new Map();
  for (const [rel, ents] of parsed) if (rel.startsWith('common/factions/rules/groups/')) for (const g of ents) if (g.k && Array.isArray(g.v)) for (const r of child(g.v, 'rules')?.v ?? []) if (r.v) groupOfRule.set(r.v, g.k);
  for (const [rel, ents] of parsed) if (rel.startsWith('common/factions/templates/')) for (const t of ents) if (t.k && Array.isArray(t.v)) {
    const seen = new Map();
    for (const r of child(t.v, 'default_rules')?.v ?? []) {
      const g = groupOfRule.get(r.v);
      if (!g) continue;
      if (seen.has(g)) err('faction_default_group', rel, t.line, `${t.k} defaults ${seen.get(g)} and ${r.v} of the group ${g}; the game keeps only the last`); else seen.set(g, r.v);
    }
  }
  const scriptedTriggers = new Set();
  for (const [rel, ents] of parsed) if (path.posix.dirname(rel) === 'common/scripted_triggers') for (const e of ents) if (e.k && Array.isArray(e.v)) scriptedTriggers.add(e.k);
  const PASS = new Set(['if', 'else', 'else_if', 'limit', 'hidden_effect', 'effect', 'NOT', 'OR', 'AND']);
  const scanStartup = (rel, block, inRandom) => {
    for (const x of block) {
      if (!x.k) continue;
      if (effects.has(x.k) || scriptedTriggers.has(x.k)) err('startup_scope', rel, x.line, `${x.k} is called in on_startup outside any country scope ("Invalid Scope ... provided: None"); wrap it in random_country = { ... }`);
      else if (Array.isArray(x.v) && (PASS.has(x.k) || x.k === 'random_list' || (inRandom && /^\d+$/.test(x.k)))) scanStartup(rel, x.v, x.k === 'random_list');
    }
  };
  for (const [rel, ents] of parsed) if (rel.startsWith('common/on_actions/')) for (const top of ents) if (top.k === 'on_actions' && Array.isArray(top.v)) for (const oa of top.v) if (oa.k === 'on_startup' && Array.isArray(oa.v)) scanStartup(rel, oa.v, false);
  // A fleet stands in a province that holds a naval_base in a state history ("Trying to move navy to land province with no port").
  const navalBaseProvinces = new Set();
  for (const [rel, bytes] of files) if (rel.startsWith('history/states/')) for (const m of scriptText(bytes).matchAll(/(\d+)\s*=\s*\{\s*naval_base\s*=\s*([1-9]\d*)\s*\}/g)) navalBaseProvinces.add(Number(m[1]));
  if (navalBaseProvinces.size) for (const [rel, ents] of parsed) if (rel.startsWith('history/units/')) walk(ents, (e, a) => {
    if (!['location', 'naval_base'].includes(e.k) || typeof e.v !== 'string' || !/^\d+$/.test(e.v)) return;
    const inFleet = a.some(x => x.k === 'fleet');
    if (inFleet && !navalBaseProvinces.has(Number(e.v))) err('fleet_port', rel, e.line, `a fleet ${e.k} is province ${e.v}, which holds no naval_base in any state history`);
  });
  checkScopedEffects(parsed, err);
  // Technology roots (placed in a folder, no path parent) and the gridboxes of the tree window.
  const placed = new Map(), children = new Set();
  for (const [rel, ents] of parsed) {
    if (!rel.startsWith('common/technologies/')) continue;
    for (const top of ents) if (top.k === 'technologies' && Array.isArray(top.v)) for (const te of top.v) {
      if (!te.k || !Array.isArray(te.v)) continue;
      for (const f of te.v.filter(x => x.k === 'folder' && Array.isArray(x.v))) { const n = child(f.v, 'name')?.v; if (n) (placed.get(te.k) ?? placed.set(te.k, []).get(te.k)).push({ folder: n, rel, line: te.line }); }
      for (const pth of te.v.filter(x => x.k === 'path' && Array.isArray(x.v))) { const to = child(pth.v, 'leads_to_tech')?.v; if (to && child(pth.v, 'ignore_for_layout')?.v !== 'yes') children.add(to); }
    }
  }
  if (placed.size) {
    const gui = files.get('interface/countrytechtreeview.gui');
    const boxes = gui ? folderGridboxes(scriptText(gui)) : new Map();
    for (const [tech, fs] of placed) {
      if (children.has(tech)) continue;
      for (const f of fs) if (!boxes.get(f.folder)?.has(`${tech}_tree`)) err('tech_gridbox', f.rel, f.line, `${tech} is a root of ${f.folder} with no gridbox ${tech}_tree in interface/countrytechtreeview.gui`);
    }
  }
  // Ships of a modular hull: version_name, and the variant in the owner's history.
  for (const [rel, ents] of parsed) {
    if (!rel.startsWith('history/units/')) continue;
    walk(ents, (e, a) => {
      if (e.k !== 'equipment' || a[a.length - 1]?.k !== 'ship' || !Array.isArray(e.v)) return;
      for (const pc of e.v) {
        if (!pc.k || !Array.isArray(pc.v) || !isModular(pc.k)) continue;
        const owner = child(pc.v, 'owner')?.v, version = child(pc.v, 'version_name')?.v;
        if (!version) { err('ship_variant', rel, pc.line, `a ship of the modular hull ${pc.k} names no version_name`); continue; }
        if (!created.get(owner)?.has(`${pc.k}|${version}`)) err('ship_variant', rel, pc.line, `${owner}'s history creates no ${pc.k} variant named "${version}"`);
      }
    });
  }
  return { errors, reported };
}

// create_unit_scope and unguarded_clear. The scope of an entry is read from its nearest scope-changing ancestor in its own file:
// a state id (not a random_list weight), capital_scope, an every_/random_ state iterator, or an event target or variable that every save
// (save_event_target_as, save_global_event_target_as, set_variable or set_temp_variable to THIS) puts on a state. Any other scope key
// (a tag, ROOT, FROM, PREV, owner, another iterator, a country target) is not a state; a definition with no scope key is not one either,
// because a scripted effect cannot know its caller.
const STATE_ITERATOR = /^(random|every)_([a-z]+_)*state$/;
const SCOPE_TOKEN = /^(ROOT|FROM|PREV|THIS|OWNER|CONTROLLER|owner|controller|overlord|OVERLORD|faction_leader)(\.|$)/;
const isScopeKey = k => /^\d+$/.test(k) || k === 'capital_scope' || (/^(random|every)_/.test(k) && k !== 'random_list') || (/^[A-Z][A-Z0-9]{2}$/.test(k) && !/^(AND|NOT|NOR|XOR)$/.test(k)) || SCOPE_TOKEN.test(k) || /^(event_target|var):/.test(k) || /^(for_each_scope_loop|random_scope_in_array|create_dynamic_country)$/.test(k);
function scopeOf(ancestors, stateNames = { targets: new Set(), vars: new Set() }) {
  for (let i = ancestors.length - 1; i >= 0; i--) {
    const k = ancestors[i].k;
    if (!k || !isScopeKey(k)) continue;
    if (/^\d+$/.test(k) && ancestors[i - 1]?.k === 'random_list') continue; // a weight, not a state
    if (/^\d+$/.test(k) || k === 'capital_scope' || STATE_ITERATOR.test(k)) return 'state';
    if (k.startsWith('event_target:')) return stateNames.targets.has(k.slice(13)) ? 'state' : 'other';
    if (k.startsWith('var:')) return stateNames.vars.has(k.slice(4)) ? 'state' : 'other';
    return 'other';
  }
  return 'none';
}
const SAVES = new Set(['save_event_target_as', 'save_global_event_target_as']);
function checkScopedEffects(parsed, err) {
  // Event targets and variables that only ever point at a state.
  const targetScopes = new Map(), varScopes = new Map(), globalTargets = new Set();
  const note = (map, name, scope) => (map.get(name) ?? map.set(name, new Set()).get(name)).add(scope);
  for (const ents of parsed.values()) walk(ents, (e, a) => {
    if (SAVES.has(e.k) && typeof e.v === 'string') { note(targetScopes, e.v, scopeOf(a)); if (e.k === 'save_global_event_target_as') globalTargets.add(e.v); }
    if ((e.k === 'set_variable' || e.k === 'set_temp_variable') && Array.isArray(e.v)) for (const x of e.v) if (x.k && x.v === 'THIS') note(varScopes, x.k, scopeOf(a));
  });
  const only = map => new Set([...map].filter(([, s]) => s.size === 1 && s.has('state')).map(([n]) => n));
  const stateNames = { targets: only(targetScopes), vars: only(varScopes) };
  for (const [rel, ents] of parsed) walk(ents, (e, a) => {
    if (e.k === 'create_unit' && Array.isArray(e.v) && scopeOf(a, stateNames) !== 'state') err('create_unit_scope', rel, e.line, 'create_unit outside a state scope ("create_unit -- invalid scope state"); run it inside the state it fills (capital_scope, a state id, a state iterator or a state event target)');
    if (e.k === 'clear_global_event_target' && typeof e.v === 'string') {
      if (!globalTargets.has(e.v)) err('unguarded_clear', rel, e.line, `clear_global_event_target = ${e.v}, which no file saves as a global target (a regular event target cannot be cleared; it ends with its effect chain)`);
      else if (!a.some(x => (x.k === 'if' || x.k === 'else_if') && Array.isArray(x.v) && x.v.some(l => l.k === 'limit' && Array.isArray(l.v) && l.v.some(t => t.k === 'has_event_target' && t.v === e.v)))) err('unguarded_clear', rel, e.line, `clear_global_event_target = ${e.v} outside an if that tests has_event_target = ${e.v} ("Trying to remove undefined event target"); write clearGlobalTarget (lib/core.mjs)`);
    }
  });
}

export function assertEngineForms(result) {
  if (!result.errors.length) return;
  const byRule = new Map();
  for (const e of result.errors) (byRule.get(e.rule) ?? byRule.set(e.rule, []).get(e.rule)).push(e);
  throw new Error(`Engine forms: ${result.errors.length} problems\n  ${[...byRule].map(([r, es]) => `${r} (${es.length}): ${es.slice(0, 5).map(e => `${e.rel}:${e.line} ${e.message}`).join('; ')}`).join('\n  ')}`);
}
