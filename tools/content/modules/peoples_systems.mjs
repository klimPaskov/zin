// The peoples' systems (docs/specs/04_mechanics/peoples/: 00_framework.md and one spec per roster people; owner answers 273 to 275, 284).
//   const out = await buildPeoplesSystems(staged, { countries })     build.mjs, after realm life (whose batch calls zin_pp_pulse)
//   node tools/content/modules/peoples_systems.mjs check [outDir]     builds into a fresh staged set, runs the checks, optionally writes it
// Every realm gets its roster people's folk flag zin_folk_<people>; each people with a built system (modules/peoples/<key>.mjs) gets its
// values, state values, ties, decision category, missions and events. The pulse runs through realm life's weekly batches (K34): no
// every-country on_monthly. The people-wide layers run in the story block zin_story_tick_peoples (convention C6).
// Every state also gets its land kind at start (state flags zin_pp_land_<kind>, from the majority terrain of its provinces in
// map/definition.csv), since the game has no state terrain trigger.
// Writes:
//   common/script_constants/zin_pp.txt, common/scripted_triggers/zin_pp.txt, common/scripted_effects/zin_pp_common.txt and
//   zin_pp_<key>.txt, common/dynamic_modifiers/zin_pp.txt, common/ideas/zin_pp.txt, common/opinion_modifiers/zin_pp.txt,
//   common/decisions/categories/zin_pp.txt, common/decisions/zin_pp_<key>.txt, common/on_actions/zin_pp.txt, events/zin_pp_common.txt and
//   events/zin_pp_<key>.txt, interface/zz_zin_pp.gfx, localisation/english/zin_pp_l_english.yml; the People's Ways panel's files
//   (modules/peoples_panel.mjs), its pictures' gfx/interface/zin_pp/picture_<people>.dds and interface/zz_zin_pp_pictures.gfx
import { readFile, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { Staged, assertModifiers } from '../lib/core.mjs';
import { ZIN } from '../lib/paths.mjs';
import { Loc, Sprites, loadCatalogKeys, hdr, format, list, blk, num, category, wordProblems, notCp1252, unknownCommands } from '../lib/mech_court_lib.mjs';
import { renderMechEvents, structureProblems, textProblems, aiFromVariable } from './events_mech.mjs';
import { loadPictures } from './events_world.mjs';
import { countryTable } from '../lib/roster.mjs';
import { writePeopleDecision, explainAvailable } from './peoples/kit.mjs';
import { soldiers } from '../lib/manpower.mjs';

const MOD = 'peoples_systems';
const SPEC = 'docs/specs/04_mechanics/peoples/00_framework.md';
const here = path.dirname(fileURLToPath(import.meta.url));
// The peoples whose systems are built: every roster people of tranches 1 and 2 of the README's build order, less the retired ones.
export const BUILT = ['men', 'elves', 'orcs', 'goblins', 'dwarves', 'demons', 'the_dead',
  'sun_elves', 'giants', 'trolls', 'yeti', 'venkir', 'streimai', 'chalgwyn', 'kuthar', 'gwyrrith', 'nurioth', 'selaar', 'koldrok', 'ulvkarn',
  'rudthel', 'esiroth', 'chorwyn', 'tiruun', 'hoolshiin', 'suunaq', 'dunorar', 'baazir', 'taxum', 'nuurlen', 'shemaar',
  'ents', 'tree_people', 'tzorrin', 'rokas_people', 'arcanists', 'nyelith', 'devils', 'ushkaal', 'dark_elves', 'mycids', 'gnomes', 'dwarf_goblins', 'small_folk'];
// Retired peoples: they leave the panel and the peoples' systems and get no look (owner answer 338; the Ulvkarn stay by answer 347). Answer 346
// retires the Orveil (module iselwen) and makes the Kaar golems the works of the Tholmis golem-makers, whose system waits for a Tholmis people
// in the roster. Their modules stay on disk for that and for the record, but nothing builds them; the roster's realm-to-people mapping is the
// world lane's.
export const RETIRED = ['ulazek', 'meqqar', 'tzurkan', 'rundhrem', 'groonar', 'zhavesh', 'lumwen', 'kaar', 'iselwen'];
// Common tuning (category zin_pp, keys common_*).
export const COMMON = {
  bw_width: 60, raid_infra: 1.5, raid_arms: 150, raid_men: 1500, raid_xp: 3, raid_loss_arms: 150, raid_cause_days: 365,
  gates_days: 180, cede_opinion: 25, refuse_opinion: -15,
  // the shared AI leans (aiLeans): against a realm with more hosts, against one with half as many, a peaceful verb at war, authority short
  ai_stronger: 0.2, ai_weaker: 2, ai_peace_at_war: 0.33, ai_short: 0.5, ai_short_below: 50,
};
// Block keys of decisions, events and effect arguments that the command check reads as commands.
const SCRIPT_KEYS = ['regiments', 'x', 'y', 'division_names_group', 'input', 'operators', 'industrial_complex', 'instant_build', 'level', 'immediate', 'is_triggered_only', 'option', 'timeout_days', 'hidden', 'add_namespace', 'activation', 'ai_will_do', 'allowed', 'available', 'complete_effect',
  'cost', 'days_mission_timeout', 'days_re_enable', 'days_remove', 'is_good', 'on_map_mode', 'state_target', 'target_array', 'target_root_trigger', 'target_trigger', 'timeout_effect',
  'visible', 'fire_only_once', 'cancel_trigger', 'remove_effect', 'custom_cost_trigger', 'custom_cost_text', 'icon', 'attacker', 'defender', 'change_state_after_war', 'combat_width',
  'dig_in_factor', 'minimum_duration_in_days', 'num_provinces', 'on_cancel', 'on_lose', 'on_win', 'transfer_troops', 'repair_speed_modifier', 'ideology', 'ruling_party', 'size',
  'end_wars', 'end_civil_wars', 'keep_subjects', 'freedom_level', 'autonomy_state', 'producer', 'scope', 'flag', 'idea', 'capital_scope', 'active', 'country', 'relation', 'bonus', 'category', 'uses'];
const LANDS = ['forest', 'hills', 'mountain', 'desert', 'marsh', 'plains'];

// ------------------------------------------------------------------------------------------------ land kinds of the states
export async function stateLands(root = ZIN) {
  const terrain = new Map();
  for (const line of (await readFile(path.join(root, 'map/definition.csv'), 'utf8')).split(/\r?\n/)) {
    const f = line.split(';');
    if (f.length > 6 && f[4] === 'land') terrain.set(Number(f[0]), f[6]);
  }
  const out = new Map();
  for (const name of (await readdir(path.join(root, 'history/states'))).filter(n => n.endsWith('.txt')).sort()) {
    const text = await readFile(path.join(root, 'history/states', name), 'utf8');
    const id = Number(/\bid\s*=\s*(\d+)/.exec(text)?.[1]);
    const provs = (/\bprovinces\s*=\s*\{([^}]*)\}/.exec(text)?.[1] ?? '').trim().split(/\s+/).filter(Boolean).map(Number);
    if (!id || !provs.length) continue;
    const count = {};
    for (const p of provs) { const t = terrain.get(p); if (t) count[t === 'urban' ? 'plains' : t] = (count[t === 'urban' ? 'plains' : t] ?? 0) + 1; }
    const best = Object.entries(count).filter(([t]) => LANDS.includes(t)).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0];
    if (best) out.set(id, best[0]);
  }
  return out;
}

// ------------------------------------------------------------------------------------------------ the common layer
function commonScript(P, loc, regions = []) {
  const E = {}, T = {};
  // ROOT and FROM share a land of Aoaz (realm life's zin_realm_land_<region> flags): the reach of the peoples who cross water without ships.
  T.zin_pp_same_land = regions.length ? `OR = {\n${regions.map(r => `AND = { ROOT = { has_country_flag = zin_realm_land_${r} } FROM = { has_country_flag = zin_realm_land_${r} } }`).join('\n')}
}` : 'always = no';
  // THIS shares a land with ROOT (in any_country and every_country blocks of a decision).
  T.zin_pp_shares_land_with_root = regions.length ? `OR = {\n${regions.map(r => `AND = { has_country_flag = zin_realm_land_${r} ROOT = { has_country_flag = zin_realm_land_${r} } }`).join('\n')}\n}` : 'always = no';
  T.zin_pp_land_highland = 'OR = {\nhas_state_flag = zin_pp_land_hills\nhas_state_flag = zin_pp_land_mountain\n}';
  T.zin_pp_open_course = list('# The free course of the age: the systems\' verbs that move land between tier A or B realms and story realms are closed on the historical path.',
    'NOT = { zin_rules_is_historical = yes }');
  // A realm the expansion verbs may act against or on (country scope): not a story realm whose wars and lands its story owns, not a great
  // power on the historical path, and on the historical path only tier C realms.
  T.zin_pp_fair_target = list('# The verbs may reach this realm (country scope).', 'exists = yes', 'has_capitulated = no',
    'NOT = { zin_realm_story_war_side = yes }',
    'OR = {\nNOT = { zin_rules_is_historical = yes }\nAND = {\nNOT = { zin_realm_tier_a = yes }\nNOT = { zin_realm_tier_b = yes }\n}\n}',
    'OR = {\nhas_global_flag = zin_war_of_last_crowns\nNOT = { zin_realm_tier_a = yes }\n}');
  T.zin_pp_fifth_age = 'has_global_flag = zin_pp_fifth_age';
  // In a targeted decision: ROOT has at least twice FROM's divisions (and at least one).
  T.zin_pp_outnumbers_twofold = list('# ROOT has at least twice the divisions of FROM (a targeted decision\'s target_trigger).', 'ROOT = { num_divisions > 0 }',
    'set_temp_variable = { zin_t_theirs = FROM.num_divisions }', 'multiply_temp_variable = { zin_t_theirs = 2 }', 'ROOT = { NOT = { check_variable = { num_divisions < zin_t_theirs } } }');
  // The common cause of the systems: a grievance that lets the holder justify against the scoped realm (realm life's cause form).
  T.zin_pp_has_cause_on_from = 'has_dynamic_modifier = { modifier = zin_pp_cause scope = FROM }';
  E.zin_pp_scan = list('# The realm\'s neighbouring states, foreign (array zin_pp_nbr) and wild (array zin_pp_wild). Scope: the realm, saved as zin_pp_self.',
    'clear_array = zin_pp_nbr', 'clear_array = zin_pp_wild',
    'every_owned_state = {', 'every_neighbor_state = {', 'limit = {', 'impassable = no', 'NOT = { is_owned_by = event_target:zin_pp_self }', '}',
    'if = {', 'limit = { zin_state_has_owner = yes }', 'event_target:zin_pp_self = {', 'if = { limit = { NOT = { is_in_array = { zin_pp_nbr = PREV } } } add_to_array = { zin_pp_nbr = PREV } }', '}', '}',
    'else = {', 'event_target:zin_pp_self = {', 'if = { limit = { NOT = { is_in_array = { zin_pp_wild = PREV } } } add_to_array = { zin_pp_wild = PREV } }', '}', '}',
    '}', '}');
  E.zin_pp_pulse = list('# The people\'s pulse of one realm, called by realm life\'s weekly batch right after zin_realm_pulse. Scope: the realm; ROOT is the world runner.',
    'save_event_target_as = zin_pp_self',
    'if = { limit = { has_capitulated = no } zin_pp_scan = yes }',
    '# the old fronts: an owned state in enemy hands keeps the mark of the war for the rest of the game',
    'if = { limit = { has_war = yes } every_owned_state = { limit = { NOT = { is_controlled_by = event_target:zin_pp_self } NOT = { has_state_flag = zin_pp_war_field } } set_state_flag = zin_pp_war_field } }',
    P.map((p, i) => `${i ? 'else_if' : 'if'} = {\nlimit = { ${folkTest(p)} }\n${p.K('pulse')} = yes\n}`),
    '# the ties this realm carries for other peoples (tribute, pacts, debts): the tied side of each',
    P.flatMap(p => p.tiedLines.map(t => `if = {\nlimit = { has_variable = ${t.tie}_by }\n${list(t.lines)}\n}`)));
  E.zin_story_tick_peoples = list('# The people-wide layers (story block peoples of zin_story_tick, convention C6). Scope: the world runner.',
    '# the month of the year (1 to 12) for the seasonal peoples: the game keeps no month variable', 'add_to_variable = { global.zin_pp_month = 1 }', 'if = { limit = { check_variable = { global.zin_pp_month > 12 } } set_variable = { global.zin_pp_month = 1 } }',
    'if = {', 'limit = {', 'NOT = { has_global_flag = zin_pp_fifth_age }', 'OR = {', 'has_global_flag = zin_ending_lost_cause', 'has_global_flag = zin_ending_children_of_volgan', 'has_global_flag = zin_ending_ashen_throne', 'date > 1760.2.28', '}', '}',
    'set_global_flag = zin_pp_fifth_age', '}',
    P.filter(p => p.tickLines.length).map(p => `${p.K('tick')} = yes`));
  E.zin_pp_raid = list('# A raid without war on event_target:zin_pp_state. Scope: the raider. The raider takes arms, men and craft; the state loses roads and',
    '# the owner its arms, and the owner may answer (zin_pp_common.1, and realm life\'s Punish the Raiders for a year).',
    'save_event_target_as = zin_pp_raider',
    'event_target:zin_pp_state = {', `damage_building = { type = infrastructure damage = ${num(COMMON.raid_infra)} repair_speed_modifier = -0.25 }`,
    'set_state_flag = { flag = zin_pp_raided days = 180 }', 'if = { limit = { zin_state_has_owner = yes } OWNER = { save_event_target_as = zin_pp_victim } }', '}',
    `add_equipment_to_stockpile = { type = zin_arms_equipment amount = ${COMMON.raid_arms} }`,
    `add_manpower = ${soldiers(COMMON.raid_men)}`, `army_experience = ${COMMON.raid_xp}`,
    'if = {', 'limit = { has_event_target = zin_pp_victim }', 'event_target:zin_pp_victim = {',
    `add_equipment_to_stockpile = { type = zin_arms_equipment amount = -${COMMON.raid_loss_arms} }`,
    'set_country_flag = { flag = zin_realm_raided_recently days = 365 }', 'set_variable = { zin_realm_last_raider = PREV }', 'zin_pp_on_raided = yes', 'country_event = { id = zin_pp_common.1 }', '}', '}');
  E.zin_pp_on_raided = list('# The people of the raided realm answers a raid (event_target:zin_pp_raider). Scope: the raided realm.', 'save_event_target_as = zin_pp_raided_realm',
    P.filter(p => p.effects[p.K('on_raided')]).map(p => `if = { limit = { ${folkTest(p)} } ${p.K('on_raided')} = yes }`));
  // The cession ask: zin_arg_chance is the owner's AI chance of saying yes (5 to 95); the asker's people answers with its own effects.
  E.zin_pp_cede_ask = list('# Asks the owner of event_target:zin_pp_state to cede it. Scope: the asker. Argument zin_arg_chance: the owner\'s AI chance (5 to 95).',
    'save_event_target_as = zin_pp_asker',
    'event_target:zin_pp_state = {', 'if = {', 'limit = { zin_state_has_owner = yes }', 'OWNER = {', 'set_variable = { zin_pp_ask_chance = zin_arg_chance }', 'country_event = { id = zin_pp_common.10 }', '}', '}', '}');
  E.zin_pp_settle = list('# Settles the wild state event_target:zin_pp_state: owner, controller and a core. Scope: the settler.',
    'event_target:zin_pp_state = {', 'if = {', 'limit = { zin_state_has_owner = no impassable = no }', 'transfer_state_to = PREV', 'add_core_of = PREV', 'set_state_flag = zin_pp_settled', '}', '}');
  // The Fifth Age's leagues and unions: an invitation that the invited realm answers (zin_pp_common.40 and .41).
  E.zin_pp_league_invite = list('# Invites event_target:zin_pp_realm into THIS realm\'s faction. Scope: the holder (in a faction). Argument zin_arg_chance: the AI chance of yes (5 to 95).',
    'save_event_target_as = zin_pp_holder',
    'event_target:zin_pp_realm = {', 'if = {', 'limit = { is_in_faction = no is_subject = no }', 'set_variable = { zin_pp_join_chance = zin_arg_chance }', 'country_event = { id = zin_pp_common.40 }', '}', '}');
  E.zin_pp_subject_offer = list('# Offers event_target:zin_pp_realm the oath of a sworn realm of THIS realm. Scope: the holder. Argument zin_arg_chance: the AI chance of yes (5 to 95).',
    'save_event_target_as = zin_pp_holder',
    'event_target:zin_pp_realm = {', 'if = {', 'limit = { is_subject = no NOT = { tag = event_target:zin_pp_holder } }', 'set_variable = { zin_pp_join_chance = zin_arg_chance }', 'country_event = { id = zin_pp_common.41 }', '}', '}');
  // The old fronts: every state a realm owned and lost control of in a war keeps the mark (the Fifth Age verbs of the burned and emptied land).
  T.zin_pp_old_front = list('# A state fought over in a war (state scope): its owner lost control of it at least once.', 'has_state_flag = zin_pp_war_field');
  E.zin_pp_on_ceded = list('# The asker\'s people answers a cession (the land is already its). Scope: the asker.',
    P.filter(p => p.effects[p.K('on_ceded')]).map(p => `if = { limit = { ${folkTest(p)} } ${p.K('on_ceded')} = yes }`));
  E.zin_pp_on_refused = list('# The asker\'s people answers a refusal: a claim, and the people\'s own answer. Scope: the asker.',
    'event_target:zin_pp_state = { add_claim_by = PREV }',
    P.filter(p => p.effects[p.K('on_refused')]).map(p => `if = { limit = { ${folkTest(p)} } ${p.K('on_refused')} = yes }`));
  loc.set('zin_pp_cede_refused_tt', 'We claim the land we were refused.');
  return { E, T };
}
// The shared AI leans of a people's decision (probability audit, 28 November 2026: most weights were flat, and the verbs that take land,
// raid or bind a realm kept their weight at war and against stronger realms). A verb that reaches into another realm is aggressive; a verb
// of war is one whose own conditions ask for a war. Aggressive verbs: never at war (unless a verb of war), never against a tier A realm,
// a fifth of the weight against a realm with more hosts, and double against one with half as many. Peaceful verbs: a third at war.
// Every verb: half the weight while authority is short. Tuning: COMMON.ai_*.
const AGGRESSIVE = /\b(border_war = yes|zin_pp_raid = yes|zin_pp_cede_ask = yes|add_claim_by|set_autonomy|annex_country|transfer_state_to|modifier = zin_pp_cause|zin_pp_league_invite|zin_pp_subject_offer)\b/;
function aiLeans(d) {
  const text = `${d.effect ?? ''}`;
  const warVerb = /has_war = yes/.test(`${d.available ?? ''}\n${d.visible ?? ''}\n${d.rootTrigger ?? ''}`);
  const out = [];
  // the realm the verb reaches: FROM (a realm), FROM's owner (a state), or none
  const them = d.stateTarget ? 'FROM = { zin_state_has_owner = yes OWNER = { NOT = { tag = ROOT } ' : d.target ? 'FROM = { NOT = { tag = ROOT } ' : null;
  const close = d.stateTarget ? '} }' : '}';
  if (AGGRESSIVE.test(text) && them) {
    if (!warVerb) out.push('modifier = {\nfactor = 0\nhas_war = yes\n}');
    out.push(`modifier = {\nfactor = 0\n${them}zin_realm_tier_a = yes ${close}\n}`);
    out.push(`modifier = {\nfactor = ${num(COMMON.ai_stronger)}\n${them}set_temp_variable = { zin_t_theirs = num_divisions } ${close}\ncheck_variable = { num_divisions < zin_t_theirs }\n}`);
    out.push(`modifier = {\nfactor = ${num(COMMON.ai_weaker)}\n${them}set_temp_variable = { zin_t_theirs = num_divisions } multiply_temp_variable = { zin_t_theirs = 2 } ${close}\nnum_divisions > 0\nNOT = { check_variable = { num_divisions < zin_t_theirs } }\n}`);
  } else if (!warVerb) out.push(`modifier = {\nfactor = ${num(COMMON.ai_peace_at_war)}\nhas_war = yes\n}`);
  out.push(`modifier = {\nfactor = ${num(COMMON.ai_short)}\nhas_political_power < ${COMMON.ai_short_below}\n}`);
  return out.join('\n');
}
// The long run's counters (lead, 28 November 2026): every use of a people's decision by an AI realm, read from the save by zin-longrun.
//   global.zin_pp_use_<decision>        uses of the decision
//   global.zin_pp_use_<people>          uses of all the people's decisions; global.zin_pp_use_fifth: of the Fifth Age verbs
//   aggressive verbs only (the AGGRESSIVE rule of aiLeans):
//   global.zin_pp_agg_tier_a / _tier_b / _tier_c          by the target realm's tier (zin_realm_tier_a, zin_realm_tier_b, neither)
//   global.zin_pp_agg_weaker / _even / _stronger           by host ratio: the target has more divisions / neither / at most half ours
//   global.zin_pp_agg_at_war                               used while the realm was at war (0 expected, except verbs of war)
function aiCounters(p, d) {
  const them = d.stateTarget ? 'FROM = { zin_state_has_owner = yes OWNER = { NOT = { tag = ROOT } ' : d.target ? 'FROM = { NOT = { tag = ROOT } ' : null;
  const close = d.stateTarget ? '} }' : '}';
  const add = v => `add_to_variable = { global.zin_pp_${v} = 1 }`;
  const out = [add(`use_${d.id.replace(/^zin_pp_/, '')}`), add(`use_${p.key}`), d.fifth ? add('use_fifth') : ''];
  if (AGGRESSIVE.test(`${d.effect ?? ''}`) && them) {
    out.push(`if = { limit = { ${them}zin_realm_tier_a = yes ${close} } ${add('agg_tier_a')} }`,
      `else_if = { limit = { ${them}zin_realm_tier_b = yes ${close} } ${add('agg_tier_b')} }`,
      `else_if = { limit = { ${them}exists = yes ${close} } ${add('agg_tier_c')} }`,
      `if = { limit = { ${them}set_temp_variable = { zin_t_theirs = num_divisions } ${close} check_variable = { num_divisions < zin_t_theirs } } ${add('agg_weaker')} }`,
      `else_if = { limit = { ${them}set_temp_variable = { zin_t_theirs = num_divisions } multiply_temp_variable = { zin_t_theirs = 2 } ${close} num_divisions > 0 NOT = { check_variable = { num_divisions < zin_t_theirs } } } ${add('agg_stronger')} }`,
      `else_if = { limit = { ${them}exists = yes ${close} } ${add('agg_even')} }`,
      `if = { limit = { has_war = yes } ${add('agg_at_war')} }`);
  }
  return `hidden_effect = {\nif = {\nlimit = { is_ai = yes }\n${list(out)}\n}\n}`;
}
const folkTest = p => (p.folks.length === 1 ? `has_country_flag = zin_folk_${p.folks[0]}` : `OR = { ${p.folks.map(f => `has_country_flag = zin_folk_${f}`).join(' ')} }`);

function commonEvents(P) {
  const askDesc = [
    ...P.filter(p => p.askText).map(p => ({ if: `event_target:zin_pp_asker = { ${folkTest(p)} }`, text: p.askText })),
    { text: '[zin_pp_asker.GetName] has sent to us about [zin_pp_state.GetName]. They want the land for their own, and offer friendship if we give it and long memory if we do not.' },
  ];
  return [
    { id: 1, kind: 'country', picture: 'generic_wilds', title: 'Raiders Gone Back Over the Border', fired_by: 'zin_pp_raid (any people\'s raid without war)',
      desc: 'Raiders of [zin_pp_raider.GetName] came over the border by night and were gone by morning. The road in [zin_pp_state.GetName] is broken, the stores were broken open and the arms in them are gone. The headmen want to know what we mean to do.',
      options: [
        { text: 'Mark them. We will ride after them when we are ready.', effect: [`add_dynamic_modifier = { modifier = zin_realm_cb_raiders scope = event_target:zin_pp_raider days = ${COMMON.raid_cause_days} }`], tip: 'We may justify a war against the raiders for a year.',
          ai: 'base = 30\nmodifier = {\nadd = 30\nhas_country_leader_with_trait = zin_trait_temper_vengeful\n}\nmodifier = {\nadd = -25\nhas_war = yes\n}' },
        { text: 'Bar the gates and post watchmen on every ford.', effect: ['add_political_power = -25', `set_country_flag = { flag = zin_pp_gates_barred days = ${COMMON.gates_days} }`], tip: 'No raid without war can reach us for half a year.',
          trigger: ['has_political_power > 24'], ai: 'base = 30\nmodifier = {\nadd = 20\nhas_country_leader_with_trait = zin_trait_temper_cautious\n}' },
        { text: 'Count the losses and let it go.', effect: ['add_stability = -0.02'], ai: 'base = 10' },
      ] },
    { id: 10, kind: 'country', picture: 'generic_court', title: 'A Land Asked Of Us', fired_by: 'zin_pp_cede_ask (a people\'s cession verb)', desc: askDesc,
      options: [
        { text: 'Let them have it. It was never truly ours.', aiVar: { name: 'zin_pp_ask_chance' }, tip: '[zin_pp_state.GetName] passes to [zin_pp_asker.GetName], and they will remember the gift.',
          effect: ['event_target:zin_pp_state = { transfer_state_to = event_target:zin_pp_asker }', `add_opinion_modifier = { target = event_target:zin_pp_asker modifier = zin_pp_land_given }`,
            'event_target:zin_pp_asker = { add_opinion_modifier = { target = PREV modifier = zin_pp_land_given } }', 'event_target:zin_pp_asker = { country_event = { id = zin_pp_common.11 } }'] },
        { text: 'No. What is ours stays ours.', aiVar: { name: 'zin_pp_ask_chance', inverse: true }, tip: '[zin_pp_asker.GetName] will claim the land.',
          effect: ['event_target:zin_pp_asker = { add_opinion_modifier = { target = PREV modifier = zin_pp_land_refused } }', 'event_target:zin_pp_asker = { country_event = { id = zin_pp_common.12 } }'] },
      ] },
    { id: 11, kind: 'country', picture: 'generic_peace', title: 'The Land Is Given', fired_by: 'zin_pp_common.10, option a',
      desc: 'The envoys came back with a sealed answer: [zin_pp_state.GetName] is ours. The old owners have taken down their banner there and the roads are open to our people.',
      options: [{ text: 'It is done, and well done.', effect: ['zin_pp_on_ceded = yes'], ai: 1 }] },
    { id: 12, kind: 'country', picture: 'generic_court', title: 'The Land Is Refused', fired_by: 'zin_pp_common.10, option b',
      desc: 'The answer from [zin_pp_state.GetName] was short: the land stays where it is. Our envoys were fed, thanked and sent home before dark.',
      options: [{ text: 'Then we will hold the claim until the day comes.', effect: ['custom_effect_tooltip = zin_pp_cede_refused_tt', 'hidden_effect = { zin_pp_on_refused = yes }'], ai: 1 }] },
    { id: 40, kind: 'country', picture: 'concord_council', title: 'A League Asks For Us', fired_by: 'zin_pp_league_invite (a people\'s Fifth Age league)',
      desc: 'Envoys of [zin_pp_holder.GetName] have come with a charter and a seat kept empty for us. They are gathering the realms bound to them into one league, [zin_pp_holder.GetFactionName], and they ask us to sit with them.',
      options: [
        { text: 'Take the seat.', aiVar: { name: 'zin_pp_join_chance' }, tip: 'We join [zin_pp_holder.GetFactionName].',
          effect: ['event_target:zin_pp_holder = { add_to_faction = PREV }', 'event_target:zin_pp_holder = { add_opinion_modifier = { target = PREV modifier = zin_pp_land_given } }'] },
        { text: 'We sit on our own bench.', aiVar: { name: 'zin_pp_join_chance', inverse: true }, tip: '[zin_pp_holder.GetName] will remember the empty seat.',
          effect: ['event_target:zin_pp_holder = { add_opinion_modifier = { target = PREV modifier = zin_pp_land_refused } }'] },
      ] },
    { id: 41, kind: 'country', picture: 'generic_court', title: 'An Oath Asked Of Us', fired_by: 'zin_pp_subject_offer (a people\'s Fifth Age union)',
      desc: 'The lords of [zin_pp_holder.GetName] ask us to swear to them as a sworn realm: our own laws and our own lords, their banner over ours in war. They ask it and do not demand it, and they say the age is too hard for small realms to stand alone.',
      options: [
        { text: 'We swear.', aiVar: { name: 'zin_pp_join_chance' }, tip: 'We become a sworn realm of [zin_pp_holder.GetName].',
          effect: ['event_target:zin_pp_holder = { set_autonomy = { target = PREV autonomy_state = zin_autonomy_sworn_realm end_wars = no } }'] },
        { text: 'We keep our own crown.', aiVar: { name: 'zin_pp_join_chance', inverse: true }, tip: '[zin_pp_holder.GetName] thinks less of us.',
          effect: ['event_target:zin_pp_holder = { add_opinion_modifier = { target = PREV modifier = zin_pp_land_refused } }'] },
      ] },
    { id: 30, kind: 'country', picture: 'generic_war', title: 'The Border Holds', fired_by: 'start_border_war of a people\'s system: the defender won',
      desc: 'The fighting on our border is over and our men still stand on their own ground. The attackers have gone back the way they came, carrying their dead.',
      options: [{ text: 'Honour the garrison.', effect: ['add_war_support = 0.02'], ai: 1 }] },
    { id: 31, kind: 'country', picture: 'generic_war', title: 'The Border Breaks', fired_by: 'start_border_war of a people\'s system: the defender lost',
      desc: 'Our garrison on the border could not hold. The land they fought over is lost, and the survivors are coming home along the roads with what they could carry.',
      options: [{ text: 'We will not forget it.', effect: ['add_stability = -0.02'], ai: 1 }] },
    { id: 32, kind: 'country', picture: 'generic_peace', title: 'The Border Quiet Again', fired_by: 'start_border_war of a people\'s system: cancelled',
      desc: 'The fighting on the border has died away without a victor. Both sides have pulled their men back from the line.',
      options: [{ text: 'Keep the watch.', ai: 1 }] },
  ];
}

// ------------------------------------------------------------------------------------------------ build
export async function loadPeople(keys = BUILT, ctx = {}) {
  const out = [];
  // each people's Fifth Age stage (peoples/fifth.mjs) is added to its system after the system itself
  const { addFifthAge } = await import(pathToFileURL(path.join(here, 'peoples', 'fifth.mjs')).href);
  for (const k of keys) {
    if (!existsSync(path.join(here, 'peoples', `${k}.mjs`))) continue;
    const mod = await import(pathToFileURL(path.join(here, 'peoples', `${k}.mjs`)).href);
    out.push(addFifthAge(await mod.default(ctx), ctx));
  }
  return out;
}

export async function buildPeoplesSystems(staged, { countries = countryTable(), root = ZIN, people } = {}) {
  const byName = new Map(countries.map(c => [c.name, c]));
  const P = people ?? await loadPeople(BUILT, { countries, byName, tagOf: n => byName.get(n)?.tag });
  const loc = new Loc(), sprites = new Sprites(await loadCatalogKeys()), problems = [];
  // Decisions, spirits, modifiers and opinions share one localisation key space: one id may name only one of them.
  {
    const seen = new Map(), clashes = [];
    for (const p of P) for (const [kind, ids] of [['decision', p.decisions.map(d => d.id)], ['idea', Object.keys(p.ideas)], ['modifier', Object.keys(p.dynamic)], ['opinion', Object.keys(p.opinions)]])
      for (const id of ids) { if (seen.has(id)) clashes.push(`${id}: ${seen.get(id)} and ${kind}`); else seen.set(id, kind); }
    if (clashes.length) throw new Error(`The peoples' systems name two things alike (${clashes.length}):\n  ${clashes.join('\n  ')}`);
  }
  const files = new Map(), binary = new Map();   // binary: the panel pictures' DDS
  const put = (rel, text) => { files.set(rel, text); };
  const rosterPeoples = [...new Set(countries.map(c => c.people ?? c.gamePeople ?? 'men'))].sort();

  // constants
  const C = { ...Object.fromEntries(Object.entries(COMMON).map(([k, v]) => [`common_${k}`, v])) };
  for (const p of P) for (const [k, v] of Object.entries(p.constants)) C[`${p.key}_${k}`] = v;
  put('common/script_constants/zin_pp.txt', format(`${hdr(MOD, SPEC, 'Tuning of the peoples\' systems. Fixed point. Keys: common_<name> and <people>_<name>.')}\nzin_pp = {\nschema = {\nany_key = yes\ndata = fixed_point\n}\n${Object.entries(C).map(([k, v]) => `${k} = ${num(v)}`).join('\n')}\n}\n`));

  // triggers and effects
  const common = commonScript(P, loc, [...new Set(countries.map(c => c.region).filter(Boolean))].sort());
  const triggers = { ...common.T };
  for (const p of P) Object.assign(triggers, p.triggers);
  for (const f of rosterPeoples) triggers[`zin_folk_is_${f}`] = `has_country_flag = zin_folk_${f}`;
  put('common/scripted_triggers/zin_pp.txt', format(`${hdr(MOD, SPEC, 'Triggers of the peoples\' systems: the folk of a realm, the targets the verbs may reach, and each people\'s own.')}\n${Object.entries(triggers).sort(([a], [b]) => a.localeCompare(b, 'en')).map(([n, b]) => blk(n, b)).join('\n')}\n`));
  put('common/scripted_effects/zin_pp_common.txt', format(`${hdr(MOD, SPEC, 'The common effects of the peoples\' systems: the pulse, the scan, the raid, the cession ask, settling wild land.')}\n${Object.entries(common.E).map(([n, b]) => blk(n, b)).join('\n')}\n`));
  for (const p of P) {
    const E = { ...p.effects };
    E[p.K('pulse')] = list(`# The monthly pulse of a realm of ${p.name}. Scope: the realm (event_target:zin_pp_self); ROOT is the world runner.`, p.pulseLines);
    if (p.tickLines.length) E[p.K('tick')] = list(`# The people-wide layer of ${p.name}, once a month. Scope: the world runner.`, p.tickLines);
    put(`common/scripted_effects/zin_pp_${p.key}.txt`, format(`${hdr(MOD, p.spec, `The system of ${p.name}.`)}\n${Object.entries(E).map(([n, b]) => blk(n, b)).join('\n')}\n`));
  }

  // dynamic modifiers, ideas, opinions
  const dyn = [], ideas = [], ops = [];
  for (const p of P) {
    for (const [id, d] of Object.entries(p.dynamic)) {
      loc.set(id, d.name); if (d.desc) loc.set(`${id}_desc`, d.desc);
      sprites.use(`GFX_modifiers_${id}`, d.icon ?? 'generic');
      const mods = Object.fromEntries((d.lines ?? Object.entries(d.mods ?? {})).map(([k, v]) => [k, v]));
      await assertModifiers(id, mods).catch(e => problems.push(e.message));
      dyn.push(blk(id, list(`icon = GFX_modifiers_${id}`, blk('enable', d.enable ?? 'always = yes'), d.remove ? blk('remove_trigger', d.remove) : '', Object.entries(mods).map(([k, v]) => `${k} = ${typeof v === 'number' ? num(v) : v}`))));
    }
    for (const [id, i] of Object.entries(p.ideas)) {
      loc.set(id, i.name); loc.set(`${id}_desc`, i.desc);
      await assertModifiers(id, i.modifier).catch(e => problems.push(e.message));
      sprites.use(`GFX_idea_${id}`, i.picture);
      ideas.push(blk(id, list(`picture = ${id}`, 'allowed = { always = no }', 'allowed_civil_war = { always = yes }', 'removal_cost = -1', blk('modifier', Object.entries(i.modifier).map(([k, v]) => `${k} = ${num(v)}`).join('\n')))));
    }
    for (const [id, o] of Object.entries(p.opinions)) { loc.set(id, o.name); ops.push(blk(id, list(`value = ${num(o.value)}`, o.decay !== undefined ? `decay = ${num(o.decay)}` : '', o.min !== undefined ? `min_trust = ${num(o.min)}` : ''))); }
  }
  loc.set('zin_pp_land_given', 'Land given'); loc.set('zin_pp_land_refused', 'Land refused');
  loc.set('zin_pp_cause', 'A Grievance'); loc.set('zin_pp_cause_desc', 'A wrong done to us by this realm, by the reckoning of our own people. We may justify a war against it.');
  sprites.use('GFX_modifiers_zin_pp_cause', 'sword_shield');
  dyn.push(blk('zin_pp_cause', 'icon = GFX_modifiers_zin_pp_cause\nenable = { always = yes }\ngenerate_wargoal_tension_against = 1'));
  ops.push(blk('zin_pp_land_given', `value = ${COMMON.cede_opinion}\ndecay = 0.5`), blk('zin_pp_land_refused', `value = ${COMMON.refuse_opinion}\ndecay = 0.25`));
  put('common/dynamic_modifiers/zin_pp.txt', format(`${hdr(MOD, SPEC, 'The values of the peoples\' systems as modifiers: each line is a variable the system\'s refresh sets.')}\n${dyn.join('\n')}\n`));
  put('common/ideas/zin_pp.txt', format(`${hdr(MOD, SPEC, 'The spirits of the peoples\' systems.')}\nideas = {\ncountry = {\n${ideas.join('\n')}\n}\n}\n`));
  put('common/opinion_modifiers/zin_pp.txt', format(`${hdr(MOD, SPEC, 'Opinion modifiers of the peoples\' systems.')}\nopinion_modifiers = {\n${ops.join('\n')}\n}\n`));

  // decisions: the conditions in plain words first
  const valueNames = Object.fromEntries(P.flatMap(p => p.values.map(v => [v.var, v.name])));
  for (const p of P) for (const d of p.decisions) if (d.available) d.available = explainAvailable(d.available, valueNames, `${d.id}_avail_tt`, loc);
  // the AI leans every system shares (the probability audit of 28 November 2026): appended to each decision's own weight
  for (const p of P) for (const d of p.decisions) if (!d.mission && !d.answer && d.ai !== undefined) d.ai = `${d.ai}\n${aiLeans(d)}`;
  // the long run's counters, taken before the effect runs (the counters read the target as it was when the AI chose it)
  for (const p of P) for (const d of p.decisions) if (!d.mission && d.effect) d.effect = `${aiCounters(p, d)}\n${d.effect}`;
  const cats = [];
  for (const p of P) {
    const id = `zin_pp_${p.key}`;
    cats.push(category(id, { title: p.cat.title, desc: p.cat.desc, art: p.cat.icon, priority: p.cat.priority ?? 40, visible: p.cat.visible ?? folkTest(p), scriptedGui: 'zin_pp_panel_open' }, loc, sprites));
    let text = `${id} = {\n${p.decisions.filter(d => !d.answer).map(d => writePeopleDecision(d, loc, sprites)).join('\n')}\n}\n`;
    if (p.answers) {
      const aid = `zin_pp_${p.key}_answer`;
      cats.push(category(aid, { title: p.answers.title, desc: p.answers.desc, art: p.answers.icon, priority: 41, visible: p.answers.visible }, loc, sprites));
      text += `${aid} = {\n${p.decisions.filter(d => d.answer).map(d => writePeopleDecision(d, loc, sprites)).join('\n')}\n}\n`;
    }
    put(`common/decisions/zin_pp_${p.key}.txt`, format(`${hdr(MOD, p.spec, `The decisions and missions of ${p.name}.`)}\n${text}`));
  }
  put('common/decisions/categories/zin_pp.txt', format(`${hdr(MOD, SPEC, 'The categories of the peoples\' systems: one per people, and the living\'s answers.')}\n${cats.join('\n')}\n`));

  // the People's Ways panel (modules/peoples_panel.mjs): the window, its scripted GUIs, the fill effect and each people's names
  {
    const pp = await import('./peoples_panel.mjs');
    const pictures = await pp.panelPictures(root, P);
    put('interface/zin_pp_panel.gui', pp.panelGui(P, pictures));
    put('common/scripted_guis/zin_pp_panel.txt', format(pp.panelScriptedGui()));
    put('common/scripted_localisation/zin_pp_panel.txt', format(pp.panelLocalisation(P, folkTest, loc, pictures)));
    put('common/scripted_effects/zin_pp_panel.txt', format(`${hdr(MOD, SPEC, 'The fill of the People\'s Ways panel.')}\n${blk('zin_pp_panel_fill', pp.panelFill(P, folkTest, pictures))}\n`));
    pp.panelText(loc);
    const pics = await pp.pictureFiles(pictures);
    put('interface/zz_zin_pp_pictures.gfx', pics.gfx);
    for (const [rel, bytes] of pics.files) binary.set(rel, bytes);
  }

  // native raids of the peoples (common/raids; the night raids' category zin_night_raids of lib/inst_intrigue.mjs, vanilla precedent
  // land_infiltration_raids.txt): a raid's outcome scope is the raid instance, so every effect enters var:target_state or var:actor_country
  const raids = P.flatMap(p => (p.raids ?? []).map(r => ({ ...r, p })));
  if (raids.length) {
    const lv = ['failure', 'limited_success', 'success', 'critical_success'];
    const ents = ['raid_failed_entity', 'land_raids_limited_success_entity', 'land_raids_success_entity', 'land_raids_critical_success_entity'];
    const out = raids.map(r => {
      loc.set(`raid_type_${r.id}`, r.name); loc.set(`raid_type_${r.id}_desc`, r.desc);
      const icon = `GFX_zin_raid_${r.id.replace('zin_raid_', '')}`;
      sprites.use(icon, r.art); sprites.use(`${icon}_target`, r.art);
      const levels = lv.map((l, i) => blk(l, list(blk('victim_effects', r.victim[i] ?? ''), blk('actor_effects', list(`raid_damage_units = {\norg_damage = ${num(i === 3 ? 0.1 : 0.6)}\nstr_damage = ${num(i === 3 ? 0.05 : 0.5)}\nratio = yes\n}`, `raid_add_unit_experience = ${num(i === 3 ? 0.2 : 0.1)}`, 'add_raid_history_entry = yes', r.actor[i] ?? '')),
        blk('visual_effect', `entity = "${ents[i]}"\nanimation = "attack"`)))).join('\n');
      return blk(r.id, list(`days_to_prepare = ${r.days}`, `days_re_enable = ${r.again}`, `speed_multiplier = ${num(r.speed)}`, 'category = zin_night_raids', `custom_map_icon = ${icon}`, `target_icon = ${icon}_target`,
        'launch_sound = raid_land_launchable_sound', blk('unit_model', `entity = infantry_entity\ndefault_entity = ${r.entity}`), `command_power = ${r.cp}`, 'fire_only_once = no', blk('arrow', 'type = land'),
        blk('unit_requirements', blk('battalion_types', `${r.unit} = { min = ${r.min} }`)),
        blk('ai_will_do', list('base = 2', blk('modifier', 'factor = 0\nNOT = { has_war_with = FROM }'), blk('modifier', 'factor = 1.5\ncommand_power > 50'))),
        blk('visible', folkTest(r.p)), blk('show_target', 'has_war_with = FROM'), blk('available', ''), blk('launchable', 'has_war_with = FROM'),
        blk('target_type', blk('building', `type = ${r.building}`)), blk('starting_point', 'building_types = { supply_node }\nallow_faction_buildings = yes'),
        blk('success_factors', blk('success', list('base = 0.5', blk('experience', 'weight = 0.25\nstart_weight = -0.2\nreference = 1.0'), blk('organisation', 'weight = 0.1\nstart_weight = -0.1\nreference = 100'),
          blk('strength', 'weight = 0.1\nstart_weight = -0.1\nreference = 1'), blk('enemy_units', 'reference = 4\nweight = -0.4'), blk('intel', 'weight = 0.2\nreference = 100')))),
        blk('success_levels', levels)));
    });
    put('common/raids/zin_pp_raids.txt', format(`${hdr(MOD, SPEC, 'The native raids of the peoples\' systems (category zin_night_raids).')}\ntypes = {\n${out.join('\n')}\n}\n`));
  }

  // events
  const pictures = await loadPictures();
  const sets = [{ namespace: 'zin_pp_common', file: 'events/zin_pp_common.txt', declaresNamespace: true, note: 'the common events of the peoples\' systems', events: commonEvents(P) },
    ...P.map(p => ({ namespace: `zin_pp_${p.key}`, file: `events/zin_pp_${p.key}.txt`, declaresNamespace: true, note: `the events of ${p.name}`, events: p.events }))];
  problems.push(...structureProblems(sets, pictures), ...await textProblems(sets));
  const ev = await renderMechEvents(sets);
  for (const [rel, text] of ev.files) put(rel, text.replace(/^# Generated by the ZIN content builder \(modules\/events_mech\.mjs[^\n]*\n# [^\n]*\n/, `${hdr(MOD, SPEC, 'Events of the peoples\' systems.')}\n`));
  for (const [k, v] of Object.entries(ev.loc.entries())) loc.set(k, v);
  const defined = new Set(sets.flatMap(s => s.events.map(e => `${s.namespace}.${e.id}`)));
  for (const id of ev.fired) if (id.startsWith('zin_pp_') && !defined.has(id)) problems.push(`${id} is fired and not written`);

  // on_actions: folk flags, land kinds, the start values of each built people
  const lands = await stateLands(root);
  const folkLines = countries.map(c => `${c.tag} = { set_country_flag = zin_folk_${c.people ?? c.gamePeople ?? 'men'} }`);
  const landLines = [...lands].sort((a, b) => a[0] - b[0]).map(([s, k]) => `${s} = { set_state_flag = zin_pp_land_${k} }`);
  const starts = P.filter(p => p.startupLines.length || p.startLate.length).map(p => `every_country = {\nlimit = { ${folkTest(p)} }\n${list(p.startupLines, p.startLate)}\n}`);
  put('common/on_actions/zin_pp.txt', format(`${hdr(MOD, SPEC, 'on_startup: the folk flag of every realm (its roster people), the land kind of every state, and the start values of each people\'s system.')}
on_actions = {
on_startup = {
effect = {
set_variable = { global.zin_pp_month = 2 }
${folkLines.join('\n')}
${landLines.join('\n')}
${starts.join('\n')}
}
}
}
`));

  // the extra text, then sprites and the checks
  for (const p of P) for (const [k, v] of Object.entries(p.loc)) loc.set(k, v);
  put('interface/zz_zin_pp.gfx', sprites.text(hdr(MOD, SPEC, 'Sprites of the peoples\' systems: decision icons, categories, modifiers and spirits (catalog icons until the art pass).')));
  const mine = new Set([...SCRIPT_KEYS, ...Object.keys(triggers), ...Object.keys(common.E), ...P.flatMap(p => Object.keys(p.effects)), ...P.map(p => p.K('pulse')), ...P.map(p => p.K('tick'))]);
  for (const [rel, text] of files) if (/^(common\/(scripted_effects|scripted_triggers|decisions)|events)\//.test(rel) && !rel.includes('/categories/'))
    for (const k of await unknownCommands(text, mine)) problems.push(`${rel}: ${k} is neither documented nor a ZIN name`);
  const entries = loc.entries();
  problems.push(...await wordProblems(entries), ...notCp1252(entries));
  for (const p of P) if (!p.cat) problems.push(`${p.key}: no category`);
  for (const [rel, text] of files) { let d = 0; for (const ch of text.replace(/#[^\n]*/g, '').replace(/"[^"\n]*"/g, '')) { if (ch === '{') d++; else if (ch === '}') d--; if (d < 0) break; } if (d !== 0) problems.push(`${rel}: unbalanced braces (${d})`); }
  if (problems.length) throw new Error(`The peoples' systems break the rules (${problems.length}):\n  ${problems.slice(0, 60).join('\n  ')}`);
  for (const [rel, text] of files) staged.text(rel, text);
  for (const [rel, bytes] of binary) staged.files.set(rel, bytes);
  staged.loc('zin_pp', entries);
  return { built: P.map(p => p.key), waiting: rosterPeoples.filter(f => !P.some(p => p.folks.includes(f))),
    counts: { decisions: P.reduce((n, p) => n + p.decisions.length, 0), events: P.reduce((n, p) => n + p.events.length, 0), keys: Object.keys(entries).length, landStates: lands.size },
    hooks: Object.fromEntries(P.map(p => [p.key, p.hooks])) };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href && process.argv[2] === 'check') {
  const staged = new Staged();
  const out = await buildPeoplesSystems(staged);
  console.log(JSON.stringify({ built: out.built, counts: out.counts, waiting: out.waiting.length }, null, 1));
  if (process.argv[3]) { await staged.write(process.argv[3]); console.log(`written to ${process.argv[3]}`); }
}
