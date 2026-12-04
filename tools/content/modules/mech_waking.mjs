// The Waking (docs/specs/04_mechanics/the_waking.md; owner brief of 21 November 2026 section 12, answers 25, 49, 50, 10).
//   await buildWaking(staged, { countries, zol })   called by buildZol at its end; `zol` is the tag of Umbravel.
// Umbravel's host stands from the first day and is bound in the dead north until the count of the world's dead passes the Waking.
// The count is kept by Umbravel's own monthly hook (on_monthly_<ZOL>, through zin_zol_monthly): one pass over every country that adds
// the rise of its casualties_k since the last month, weighted up for wars that are dark or dishonoured and down for a realm that burns its
// dead or gives quarter, plus the lumps of the deeds the engine reports (a broken pact, a sack at capitulation, an annexation, the end of
// a civil war). The count is never spent; a copy of each month's harvest goes into Umbravel's hoard, which feeds the hosts' manpower and
// bonds (zin_war_feed_deathless) and pays for new hosts. Five stages: the Binding, the Waking (the host may march), the Servant's Hour
// (the servant may take the field), the Long Stillness (held land falls silent), the Last Stirring (the Silent World can come).
// Writes:
//   common/script_constants/zin_waking.txt            every tuning value of data/mech_waking.json
//   common/scripted_triggers/zin_waking.txt           the dark and dishonoured wars, the stages, the beasts, the Silent World
//   common/scripted_effects/zin_waking.txt            the count, the stages, the feed of the hosts, the deeds, the beasts' month
//   common/scripted_localisation/zin_waking.txt       GetWakingStage
//   common/on_actions/zin_waking.txt                  the start, the deeds (on_declare_war, on_capitulation, on_annex, on_civil_war_end), the beasts' month
//   common/decisions/categories/zin_waking.txt, common/decisions/zin_waking.txt   the Dead Below (Umbravel) and the Fallen of This War (the living)
//   common/ideas/zin_waking.txt, common/dynamic_modifiers/zin_waking.txt, common/opinion_modifiers/zin_waking.txt
//   events/zin_waking.txt                             namespace zin_waking
//   interface/zz_zin_waking.gfx, localisation/english/zin_waking_l_english.yml
// The peoples of Aoaz do not know what the dead are to Zol (answer 49): no text states the rule, and the living's decisions say what is
// done and what people believe, never what it does to the count.
import { assertModifiers } from '../lib/core.mjs';
import { restGuard, restSet } from '../lib/event_rest.mjs';
import { Loc, Sprites, loadJson, loadCatalogKeys, hdr, format, list, blk, num, writeEvent, writeDecision, category, call, takeArgs, wordProblems, notCp1252 } from '../lib/mech_court_lib.mjs';
import { soldierRate } from '../lib/manpower.mjs';

const SPEC = 'docs/specs/04_mechanics/the_waking.md';
const MOD = 'mech_waking';
const K = key => `constant:zin_waking.${key}`;
const ge = (v, n) => `check_variable = { var = ${v} value = ${n} compare = greater_than_or_equals }`;
// Words that would explain what the dead are to Zol (the same rule as the Zol mechanic's text, mech_court.test.mjs).
export const FEEDING_WORDS = /\b(souls?|worship|sacrifice|blood|prayers?|feeds?|feeding)\b/i;

export async function buildWaking(staged, ctx) {
  const D = await loadJson('mech_waking.json');
  const byName = new Map(ctx.countries.map(c => [c.name, c]));
  const ZOL = ctx.zol ?? byName.get(D.realm)?.tag;
  const BLO = byName.get(D.beasts)?.tag;
  if (!ZOL) throw new Error('mech_waking: Umbravel is not in the roster');
  if (!BLO) throw new Error(`mech_waking: ${D.beasts} is not in the roster`);
  // the men the dead give are companies of the host (lib/manpower.mjs): the rate per dead is scaled
  const C = { ...D.constants, manpower_per_dead: soldierRate(D.constants.manpower_per_dead) };
  const stages = D.stages.filter(s => s.n > 0);
  for (let i = 1; i < stages.length; i++) if (!(C[stages[i].need] > C[stages[i - 1].need])) throw new Error(`mech_waking: the stage thresholds must rise (${stages[i].key})`);
  const loc = new Loc(), sprites = new Sprites(await loadCatalogKeys());
  sprites.decisionPrefix = 'zin_waking_';
  const triggers = {}, effects = {};

  // ---------------------------------------------------------------------------------------------- script constants
  staged.text('common/script_constants/zin_waking.txt', format(`${hdr(MOD, SPEC, 'Tuning of the Waking (tools/content/data/mech_waking.json). Counts are thousands of dead. Fixed point.')}
zin_waking = {
schema = {
any_key = yes
data = fixed_point
}
${Object.entries(C).map(([k, v]) => `${k} = ${num(v)}`).join('\n')}
}
`));

  // ---------------------------------------------------------------------------------------------- triggers
  triggers.zin_waking_war_is_dishonoured = list('# A war one of whose sides broke an oath to open it, or sacked a fallen realm (country scope).', 'OR = {', 'has_country_flag = zin_waking_dishonoured', 'any_enemy_country = { has_country_flag = zin_waking_dishonoured }', '}');
  // A war against or beside Volgan's hosts, or of a realm sworn to him by pact (zin_volgan_pact 2 or more, mech_dark.mjs and the Volgan powers).
  triggers.zin_waking_war_is_dark = list('# A dark war (country scope).', 'OR = {', 'zin_is_volgan = yes', 'check_variable = { zin_volgan_pact > 1.99 }', 'any_enemy_country = {\nOR = {\nzin_is_volgan = yes\ncheck_variable = { zin_volgan_pact > 1.99 }\n}\n}', '}');
  for (const s of stages) triggers[`zin_waking_reached_${s.key}`] = `has_global_flag = ${s.flag}`;
  // The hastened route rises at a share of the Waking (zols_mistake.md section 7, re-pointed at the count).
  triggers.zin_waking_hastened_ready = ge('global.zin_waking_dead', 'global.zin_waking_hasten_need');
  // The beasts of the Bloody Forest roam once the realm is Zol's beasts (owner answer 10). The roster sets zin_beasts_of_zol when the
  // Bloody Forest changes people; until then the hook below stays still.
  triggers.zin_waking_beasts_roam = list(`original_tag = ${BLO}`, 'has_country_flag = zin_beasts_of_zol');
  triggers.zin_waking_silent_world_ready = list('has_global_flag = zin_waking_4', 'NOT = { has_global_flag = zin_silent_world }', `${ZOL} = { num_of_controlled_states > ${D.silentStates - 1} }`);

  // ---------------------------------------------------------------------------------------------- effects: the count
  effects.zin_waking_startup = list('# Start values. Scope: any.',
    'set_variable = { global.zin_waking_dead = 0 }', 'set_variable = { global.zin_waking_month = 0 }', 'set_variable = { global.zin_waking_stage = 0 }',
    ...stages.map(s => `set_variable = { global.zin_waking_need_${s.n} = ${K(s.need)} }`),
    'set_variable = { global.zin_waking_next = global.zin_waking_need_1 }', `set_variable = { global.zin_waking_host_dead = ${K('host_dead')} }`,
    'set_variable = { global.zin_waking_hasten_need = global.zin_waking_need_1 }', `multiply_variable = { global.zin_waking_hasten_need = ${K('hasten_share')} }`,
    `if = {\nlimit = { country_exists = ${ZOL} }\n${ZOL} = { set_variable = { zin_waking_hoard = 0 } }\n}`,
    '# what every realm has lost before the first day is not counted',
    'every_country = { set_variable = { zin_dead_seen_k = casualties_k } }');
  effects.zin_waking_add_dead = list(
    '# Adds zin_arg_value thousand dead (already weighted) to the count and to Umbravel\'s hoard. Scope: any. The stage moves on the next month.',
    takeArgs('value'),
    'if = {', 'limit = { check_variable = { zin_value > 0 } }',
    'add_to_variable = { global.zin_waking_dead = zin_value }', 'add_to_variable = { global.zin_waking_month = zin_value }',
    `if = {\nlimit = { country_exists = ${ZOL} }\n${ZOL} = { add_to_variable = { zin_waking_hoard = zin_value } }\n}`, '}');
  effects.zin_waking_count_dead = list(
    '# The month\'s dead (Umbravel\'s own monthly hook; one pass over every country, the cost is in the spec). Scope: Umbravel.',
    '# Each country adds the rise of its casualties_k since last month. A fall (an engine reset) only moves the mark.',
    'set_temp_variable = { zin_wk_raw = 0 }', 'set_temp_variable = { zin_wk_sum = 0 }',
    'every_country = {', 'limit = { NOT = { zin_is_zol = yes } }',
    'if = {', 'limit = { NOT = { has_variable = zin_dead_seen_k } }', 'set_variable = { zin_dead_seen_k = casualties_k }', '}',
    'set_temp_variable = { zin_wk_d = casualties_k }', 'subtract_from_temp_variable = { zin_wk_d = zin_dead_seen_k }', 'set_variable = { zin_dead_seen_k = casualties_k }',
    'if = {', 'limit = { check_variable = { zin_wk_d > 0 } }',
    'add_to_temp_variable = { zin_wk_raw = zin_wk_d }',
    `set_temp_variable = { zin_wk_w = ${K('weight_base')} }`,
    `if = {\nlimit = { zin_waking_war_is_dark = yes }\nset_temp_variable = { zin_wk_w = ${K('weight_dark')} }\n}`,
    `if = {\nlimit = { zin_waking_war_is_dishonoured = yes }\nset_temp_variable = { zin_wk_w = ${K('weight_dishonour')} }\n}`,
    `if = {\nlimit = { has_country_flag = zin_waking_burns_dead }\nmultiply_temp_variable = { zin_wk_w = ${K('share_burned')} }\n}`,
    `if = {\nlimit = { has_country_flag = zin_waking_gives_quarter }\nmultiply_temp_variable = { zin_wk_w = ${K('share_quarter')} }\n}`,
    'multiply_temp_variable = { zin_wk_d = zin_wk_w }', 'add_to_temp_variable = { zin_wk_sum = zin_wk_d }', '}', '}',
    '# the world tick\'s raw tally of the dead (world_tension.mjs step 1 reads it from here)',
    'add_to_variable = { global.zin_world_dead_k = zin_wk_raw }',
    'set_temp_variable = { zin_arg_value = zin_wk_sum }', 'zin_waking_add_dead = yes');
  // The stages, in order, so a month that passes two thresholds reaches both.
  const reach = s => {
    const body = [`set_global_flag = ${s.flag}`, `set_variable = { global.zin_waking_stage = ${s.n} }`,
      `set_temp_variable = { zin_arg_value = ${K(s.dark)} }`, 'zin_world_add_gathering_dark = yes',
      `${ZOL} = { country_event = { id = zin_waking.${s.event} } }`];
    if (s.key === 'waking') body.push(
      `every_country = {\nlimit = {\nzin_is_zol_coast_country = yes\nNOT = { tag = ${ZOL} }\n}\ncountry_event = { id = zin_waking.2 days = 3 }\n}`,
      `${ZOL} = {\n${call('zin_zol_raise_host', { count: K('first_eshbein_free'), free: 1 })}\n}`);
    return body;
  };
  effects.zin_waking_update_stage = list('# Moves the stage on when the count passes the next threshold, and sets the next threshold for the panel. Scope: any.',
    ...stages.map(s => list('if = {', 'limit = {', `NOT = { has_global_flag = ${s.flag} }`, ge('global.zin_waking_dead', `global.zin_waking_need_${s.n}`), '}', ...reach(s), '}')),
    ...stages.map((s, i) => `${i ? 'else_if' : 'if'} = {\nlimit = { NOT = { has_global_flag = ${s.flag} } }\nset_variable = { global.zin_waking_next = global.zin_waking_need_${s.n} }\n}`),
    `else = {\nset_variable = { global.zin_waking_next = global.zin_waking_need_${stages.at(-1).n} }\n}`);
  // The catch-ups of an AI Umbravel that keeps history: the count is raised to the stage the historical course needs (zols_mistake.md).
  effects.zin_waking_keep_history = list('# zin_arg_stage: the stage the historical course has reached by this date. Scope: any.', takeArgs('stage'),
    ...stages.map(s => list('if = {', `limit = { check_variable = { zin_stage > ${s.n - 1} } }`, `if = {\nlimit = { check_variable = { global.zin_waking_dead < global.zin_waking_need_${s.n} } }\nset_variable = { global.zin_waking_dead = global.zin_waking_need_${s.n} }\n}`, '}')),
    'zin_waking_update_stage = yes');
  // The feed of the hosts: the empty stand-in of the warfare slice, now the hoard's monthly flow. Called monthly by zin_zol_monthly and
  // once more by two focuses of Umbravel's tree.
  effects.zin_war_feed_deathless = list('# A share of the hoard becomes manpower and bonds. Scope: Umbravel.',
    'if = {', 'limit = { check_variable = { zin_waking_hoard > 0 } }',
    'set_temp_variable = { zin_wk_f = zin_waking_hoard }', `multiply_temp_variable = { zin_wk_f = ${K('flow_share')} }`,
    'subtract_from_variable = { zin_waking_hoard = zin_wk_f }',
    'set_temp_variable = { zin_wk_m = zin_wk_f }', `multiply_temp_variable = { zin_wk_m = ${K('manpower_per_dead')} }`, 'round_temp_variable = zin_wk_m',
    'set_temp_variable = { zin_wk_b = zin_wk_f }', `multiply_temp_variable = { zin_wk_b = ${K('bonds_per_dead')} }`, 'round_temp_variable = zin_wk_b',
    'custom_effect_tooltip = zin_waking_feed_tt',
    'hidden_effect = {', 'add_manpower = zin_wk_m', 'add_equipment_to_stockpile = {\ntype = zin_deathless_equipment\namount = zin_wk_b\n}', '}', '}');
  effects.zin_waking_spend_hoard = list('# Spends zin_arg_value thousand of the hoard. Scope: Umbravel.', takeArgs('value'),
    'subtract_from_variable = { zin_waking_hoard = zin_value }', 'clamp_variable = { var = zin_waking_hoard min = 0 }');
  const timedFlag = (flag, days) => `set_temp_variable = { zin_wk_days = ${days} }\nset_country_flag = { flag = ${flag} days = zin_wk_days value = 1 }`;
  // The deeds the engine reports. A sack and a broken oath taint the doer for two years: every death in its wars counts double.
  effects.zin_waking_dishonour = list('# The scoped country broke an oath or sacked a fallen realm. Scope: country.', timedFlag('zin_waking_dishonoured', D.days.dishonour));
  effects.zin_waking_monthly = list('# Umbravel\'s month of the Waking (called first by zin_zol_monthly). Scope: Umbravel.',
    'set_variable = { global.zin_waking_month = 0 }', 'zin_waking_count_dead = yes', 'zin_waking_update_stage = yes',
    '# the Presence grows by the month\'s dead, at most power_month_cap a month',
    'set_temp_variable = { zin_arg_value = global.zin_waking_month }', `multiply_temp_variable = { zin_arg_value = ${K('power_per_dead')} }`,
    `clamp_temp_variable = { var = zin_arg_value max = ${K('power_month_cap')} }`, 'zin_zol_add_mistake_power = yes',
    '# the Long Stillness: land the hosts hold outside their own falls silent',
    'if = {', 'limit = { has_global_flag = zin_waking_3 }',
    `every_controlled_state = {\nlimit = {\nNOT = { is_owned_by = ${ZOL} }\nNOT = { has_dynamic_modifier = { modifier = zin_zol_deathfield } }\n}\nadd_dynamic_modifier = {\nmodifier = zin_zol_deathfield\ndays = ${D.days.deathfield}\n}\n}`, '}',
    'if = {', 'limit = { zin_waking_silent_world_ready = yes }', 'zin_waking_silent_world = yes', '}');
  // The Silent World is ending 9 of the world tick (world_tension.json; news zin_world.108, the Chronicle's heading); the world's own
  // check of the endings tests the same trigger, so whichever runs first reaches it and the other does nothing.
  effects.zin_waking_silent_world = list('# The dead win (K145): ending 9 of the world, once. Scope: any.',
    'if = {', 'limit = { NOT = { has_global_flag = zin_silent_world } }', 'set_global_flag = zin_silent_world',
    'set_temp_variable = { zin_arg_ending = 9 }', 'zin_world_reach_ending = yes', '}');

  // The beasts of the Bloody Forest (owner answer 10 and the ruling relayed on 21 November: the forest is at war with nobody at the start;
  // its beasts are a fear, and when they come at night they eat everyone in a village). Once the forest is Zol's beasts, rarely, a village in a
  // neighbour's border state is taken in the night (event zin_waking.20, with its choices); the nights come more often as the count of
  // the dead passes each stage. Open invasions of the neighbours begin only after the Waking, and only once the forest is Zol's beasts
  // (zin_beasts_of_zol, set by the roster when its people change). Scope: the Bloody Forest.
  const byStage = key => list(...[0, 1, 2, 3, 4].filter(n => C[`${key}_${n}`] !== undefined).map(n => `if = {\nlimit = { check_variable = { global.zin_waking_stage > ${n - 1} } }\nset_temp_variable = { zin_wk_c = ${K(`${key}_${n}`)} }\n}`));
  triggers.zin_waking_village_can_fall = list('# A border state of a neighbour where the beasts may take a village (state scope; ROOT is the Bloody Forest).',
    'NOT = { is_owned_by = ROOT }', 'NOT = { has_state_flag = zin_beast_watched }', 'NOT = { has_state_flag = zin_beast_edge_burned }', 'zin_state_has_owner = yes',
    `owner = {\nNOT = { ${restGuard('zin_waking.20').replace(/^NOT = \{ (.*) \}$/, '$1')} }\nNOT = { zin_is_zol = yes }\n}`);
  effects.zin_waking_beasts_month = list('# The beasts\' month. Scope: the Bloody Forest.',
    // the nights wait for the roster too (the lead, 21 November): the forest of men today has no beasts to send
    'if = {', 'limit = {', 'zin_waking_beasts_roam = yes', 'NOT = { has_country_flag = zin_beasts_gap }', '}',
    'set_temp_variable = { zin_wk_c = 0 }', byStage('raid_chance'), 'round_temp_variable = zin_wk_c',
    'meta_effect = {', 'text = {', 'random = {', 'chance = [C]',
    `random_owned_state = {\nlimit = { any_neighbor_state = { zin_waking_village_can_fall = yes } }\nrandom_neighbor_state = {\nlimit = { zin_waking_village_can_fall = yes }\nsave_event_target_as = zin_beast_village\n}\n}`,
    `if = {\nlimit = { has_event_target = zin_beast_village }\nset_temp_variable = { zin_wk_days = ${D.days.raid_gap} }\nset_country_flag = { flag = zin_beasts_gap days = zin_wk_days value = 1 }\nevent_target:zin_beast_village = { owner = { country_event = { id = zin_waking.20 } } }\n}`,
    '}', '}', 'C = "[?zin_wk_c|0]"', '}', '}',
    'if = {', 'limit = {', 'zin_waking_beasts_roam = yes', `check_variable = { global.zin_waking_stage > ${D.invasionStage - 1} }`, '}',
    'set_temp_variable = { zin_wk_c = 0 }', byStage('invasion_chance'), 'round_temp_variable = zin_wk_c',
    'meta_effect = {', 'text = {', 'random = {', 'chance = [C]',
    `random_neighbor_country = {\nlimit = {\nNOT = { has_war_with = ROOT }\nNOT = { zin_is_zol = yes }\nNOT = { is_subject_of = ROOT }\n}\nROOT = {\ndeclare_war_on = {\ntarget = PREV\ntype = annex_everything\n}\n}\n}`,
    '}', '}', 'C = "[?zin_wk_c|0]"', '}', '}');
  // The night: what the village's realm loses before it chooses. Scope: the realm (zin_waking.20 immediate).
  const R = D.raidChoices;
  effects.zin_waking_village_lost = list('# Scope: the realm that lost the village; the village is event_target:zin_beast_village.', restSet('zin_waking.20'),
    'event_target:zin_beast_village = {', `set_temp_variable = { zin_wk_p = ${K('village_people')} }`, 'add_manpower = zin_wk_p',
    `add_dynamic_modifier = {\nmodifier = zin_waking_beasts_night\ndays = ${D.days.beasts_night}\n}`, '}',
    call('zin_waking_add_dead', { value: K('lump_raid') }),
    `${BLO} = {\nevery_neighbor_country = {\nlimit = { NOT = { tag = ROOT } }\nadd_stability = ${C.dread_stability}\n}\n}`);

  // ---------------------------------------------------------------------------------------------- scripted localisation
  const stageLoc = D.stages.map(s => { loc.set(`zin_waking_stage_${s.key}`, D.text[`stage_${s.key}`]); return s; });
  staged.text('common/scripted_localisation/zin_waking.txt', format(`${hdr(MOD, SPEC, 'GetWakingStage: the stage of the Waking, for the category text.')}
defined_text = {
name = GetWakingStage
${stageLoc.slice().reverse().map(s => `text = {\ntrigger = { check_variable = { global.zin_waking_stage > ${s.n - 1} } }\nlocalization_key = zin_waking_stage_${s.key}\n}`).join('\n')}
}
`));

  // ---------------------------------------------------------------------------------------------- on_actions
  staged.text('common/on_actions/zin_waking.txt', format(`${hdr(MOD, SPEC, 'The start of the count, the deeds the engine reports, and the beasts\' month (on the Bloody Forest\'s own tag).')}
on_actions = {
on_startup = {
effect = {
# on_startup runs on no scope ("Invalid Scope ... provided: None"), so the start effect runs in one country.
random_country = {
zin_waking_startup = yes
}
}
}
# ROOT declares war on FROM. Declaring on a realm one holds a pact with, guarantees or shares a faction with breaks an oath.
on_declare_war = {
effect = {
if = {
limit = {
NOT = { zin_is_zol = yes }
OR = {
has_non_aggression_pact_with = FROM
has_guaranteed = FROM
is_in_faction_with = FROM
}
}
zin_waking_dishonour = yes
${call('zin_waking_add_dead', { value: K('lump_oath') })}
}
}
}
# ROOT capitulated to FROM: its towns are sacked. A winner already dishonoured sacks harder.
on_capitulation = {
effect = {
if = {
limit = { NOT = { zin_is_zol = yes } }
set_temp_variable = { zin_wk_s = ${K('lump_sack')} }
if = {
limit = { FROM = { has_country_flag = zin_waking_dishonoured } }
multiply_temp_variable = { zin_wk_s = ${K('weight_dishonour')} }
}
set_temp_variable = { zin_arg_value = zin_wk_s }
zin_waking_add_dead = yes
}
}
}
# ROOT annexed FROM: a crown ends.
on_annex = {
effect = {
${call('zin_waking_add_dead', { value: K('lump_annex') })}
}
}
# a civil war ends: kin killed kin
on_civil_war_end = {
effect = {
${call('zin_waking_add_dead', { value: K('lump_kinwar') })}
}
}
on_monthly_${BLO} = {
effect = {
zin_waking_beasts_month = yes
}
}
}
`));

  // ---------------------------------------------------------------------------------------------- ideas, modifiers, opinion
  for (const [id, i] of Object.entries(D.ideas)) { await assertModifiers(id, i.mods); loc.set(id, i.name); loc.set(`${id}_desc`, i.desc); }
  staged.text('common/ideas/zin_waking.txt', format(`${hdr(MOD, SPEC, 'Quarter Given: the living\'s clean war.')}
ideas = {
country = {
${Object.entries(D.ideas).map(([id, i]) => blk(id, `picture = zin_${i.picture}\nallowed = { always = no }\nallowed_civil_war = { always = yes }\nremoval_cost = -1\n${blk('modifier', Object.entries(i.mods).map(([k, v]) => `${k} = ${v}`).join('\n'))}`)).join('\n')}
}
}
`));
  const DM = D.dynamicModifier;
  await assertModifiers(DM.id, DM.mods);
  loc.set(DM.id, DM.name); loc.set(`${DM.id}_desc`, DM.desc); sprites.use(`GFX_modifiers_${DM.id}`, DM.art);
  staged.text('common/dynamic_modifiers/zin_waking.txt', format(`${hdr(MOD, SPEC, 'Beasts in the Night (states raided by the beasts of the Bloody Forest).')}\n${blk(DM.id, list(`icon = GFX_modifiers_${DM.id}`, Object.entries(DM.mods).map(([k, v]) => `${k} = ${v}`)))}\n`));
  loc.set(D.opinion.id, D.opinion.name);
  staged.text('common/opinion_modifiers/zin_waking.txt', format(`${hdr(MOD, SPEC, 'The guest\'s words: two neighbours trust each other less, fading a point a month.')}\nopinion_modifiers = {\n${blk(D.opinion.id, `value = ${D.whisperOpinion}\ndecay = 1`)}\n}\n`));

  // ---------------------------------------------------------------------------------------------- decisions
  for (const [k, v] of Object.entries(D.text)) if (typeof v === 'string' && k.endsWith('_tt')) loc.set(`zin_waking_${k}`, v);
  const cats = {
    zin_waking_dead: { ...D.text.category_dead, art: 'zol_sigil', picture: 'black_isles', allowed: `original_tag = ${ZOL}`, visible: 'zin_is_zol = yes', priority: 31 },
    zin_waking_living: { ...D.text.category_living, art: 'beacon', allowed: 'always = yes', visible: 'NOT = { zin_is_zol = yes }\nhas_war = yes', priority: 20 },
  };
  staged.text('common/decisions/categories/zin_waking.txt', format(`${hdr(MOD, SPEC, 'The Dead Below (Umbravel) and the Fallen of This War (every realm at war with the living).')}\n${Object.entries(cats).map(([id, c]) => category(id, c, loc, sprites)).join('\n')}\n`));
  const A = D.ai, T = D.decisions;
  const noPower = n => `modifier = {\nfactor = 0\nNOT = { has_political_power > ${n - 1} }\n}`;
  const zolDecisions = [
    { id: 'zin_waking_whisper', icon: 'vast_shadow', art: 'zol_sigil', ...T.whisper, visible: 'zin_is_zol = yes', cost: D.costs.whisper, cooldown: D.cooldowns.whisper,
      target: `FROM = {\nNOT = { zin_is_zol = yes }\nhas_war = no\nany_neighbor_country = {\nNOT = { zin_is_zol = yes }\nNOT = { is_in_faction_with = PREV }\n}\n}`,
      effect: list('custom_effect_tooltip = zin_waking_whisper_tt', 'hidden_effect = {', 'FROM = {',
        `random_neighbor_country = {\nlimit = {\nNOT = { zin_is_zol = yes }\nNOT = { is_in_faction_with = PREV }\nNOT = { is_subject_of = PREV }\nNOT = { PREV = { is_subject_of = PREV } }\n}\nadd_opinion_modifier = { target = PREV modifier = ${D.opinion.id} }\nPREV = { add_opinion_modifier = { target = PREV modifier = ${D.opinion.id} } }\nPREV = { add_ai_strategy = { type = antagonize id = PREV value = ${D.whisperStrategy} } }\n}`,
        `add_war_support = ${D.warSupport.whisper}`, 'country_event = { id = zin_waking.10 days = 2 }', '}', '}'),
      ai: `base = ${A.whisper.base}\n${noPower(A.whisper.noPowerBelow)}` },
    { id: 'zin_waking_grudge', icon: 'banner_black', art: 'banner_black', ...T.grudge, visible: 'zin_is_zol = yes', cost: D.costs.grudge, cooldown: D.cooldowns.grudge,
      target: `FROM = {\nNOT = { zin_is_zol = yes }\nhas_war = yes\nNOT = { has_war_with = ROOT }\n}`,
      effect: list('custom_effect_tooltip = zin_waking_grudge_tt', 'hidden_effect = {', 'FROM = {', `add_war_support = ${D.warSupport.grudge}`,
        `every_enemy_country = { add_war_support = ${D.warSupport.grudge_foe} }`, 'country_event = { id = zin_waking.11 days = 2 }', '}', '}'),
      ai: `base = ${A.grudge.base}\n${noPower(A.grudge.noPowerBelow)}` },
    { id: 'zin_waking_black_ship', icon: 'black_isles', art: 'black_isles', ...T.ship, visible: 'zin_is_zol = yes', cost: D.costs.ship, cooldown: D.cooldowns.ship,
      target: `FROM = {\nzin_is_zol_coast_country = yes\nNOT = { zin_is_zol = yes }\nNOT = { has_war_with = ROOT }\n}`,
      effect: list('custom_effect_tooltip = zin_waking_ship_tt', 'hidden_effect = {', call('zin_waking_add_dead', { value: K('lump_ship') }), 'FROM = { country_event = { id = zin_mistake.2 days = 5 } }', '}'),
      ai: `base = ${A.ship.base}\n${noPower(A.ship.noPowerBelow)}` },
  ];
  const darkAt = n => `check_variable = { global.zin_gathering_dark > ${n - 1} }`;
  const livingDecisions = [
    { id: 'zin_waking_burn_the_fallen', icon: 'beacon', art: 'beacon', ...T.burn, visible: 'NOT = { zin_is_zol = yes }', available: 'has_war = yes\nNOT = { has_country_flag = zin_waking_burns_dead }', cost: D.costs.burn,
      effect: list('custom_effect_tooltip = zin_waking_burn_tt', `add_war_support = ${D.warSupport.burn}`, 'hidden_effect = {', timedFlag('zin_waking_burns_dead', D.days.burn), '}'),
      ai: `base = ${A.burn.base}\nmodifier = {\nadd = ${A.burn.waking}\nhas_global_flag = zin_waking_1\n}\nmodifier = {\nadd = ${A.burn.cold}\nhas_country_flag = zin_region_cold_lands\n}\nmodifier = {\nadd = ${A.burn.dark}\n${darkAt(A.burn.darkAt)}\n}` },
    { id: 'zin_waking_give_quarter', icon: 'potent_blade', art: 'potent_blade', ...T.quarter, visible: 'NOT = { zin_is_zol = yes }', available: 'has_war = yes\nNOT = { has_country_flag = zin_waking_gives_quarter }', cost: D.costs.quarter,
      effect: list('custom_effect_tooltip = zin_waking_quarter_tt', `add_timed_idea = { idea = zin_waking_quarter days = ${D.days.quarter} }`, 'hidden_effect = {', timedFlag('zin_waking_gives_quarter', D.days.quarter), '}'),
      ai: `base = ${A.quarter.base}\nmodifier = {\nadd = ${A.quarter.waking}\nhas_global_flag = zin_waking_1\n}\nmodifier = {\nadd = ${A.quarter.dark}\n${darkAt(A.quarter.darkAt)}\n}` },
  ];
  staged.text('common/decisions/zin_waking.txt', format(`${hdr(MOD, SPEC, 'The Dead Below (Umbravel\'s deeds before and after the Waking) and the Fallen of This War (the living\'s answers).')}
zin_waking_dead = {
${zolDecisions.map(x => writeDecision({ ...x, allowed: `original_tag = ${ZOL}` }, loc, sprites)).join('\n')}
}
zin_waking_living = {
${livingDecisions.map(x => writeDecision(x, loc, sprites)).join('\n')}
}
`));

  // ---------------------------------------------------------------------------------------------- events
  const E = D.events;
  const pic = { 1: 'zol_rising', 2: 'black_isles_lights', 3: 'grave_muster', 4: 'zol_rising', 6: 'grave_muster', 10: 'southern_warning', 11: 'generic_war', 20: 'southern_warning' };
  const ev = Object.entries(E).map(([n, e]) => ({ id: Number(n), kind: 'country', title: e.title, desc: e.desc, picture: pic[n], options: [{ key: 'a', text: e.option }] }));
  // The village by the forest: the night's losses, then a choice with a cost (the ruling relayed on 21 November).
  const night = ev.find(e => e.id === 20), V = 'event_target:zin_beast_village';
  loc.set('zin_waking_watch_tt', 'Night watches guard this state for a year: no village of it will be taken.');
  loc.set('zin_waking_burn_edge_tt', 'For a year the beasts take no village of our states along the forest.');
  loc.set('zin_waking_abandon_tt', 'The hamlets nearest the trees are given up and their people brought in; the dread leaves the state.');
  night.immediate = 'zin_waking_village_lost = yes';
  night.options = [
    { key: 'a', text: E['20'].option, ai: R.ai.watch, effect: list(`add_political_power = -${R.watch_pp}`, 'custom_effect_tooltip = zin_waking_watch_tt', `hidden_effect = {\n${V} = { set_state_flag = { flag = zin_beast_watched days = ${D.days.watched} } }\n}`) },
    { key: 'b', text: E['20'].b, ai: R.ai.burn, effect: list(`add_stability = ${R.burn_stability}`, 'custom_effect_tooltip = zin_waking_burn_edge_tt', `hidden_effect = {\nevery_owned_state = {\nlimit = { any_neighbor_state = { is_owned_by = ${BLO} } }\nset_state_flag = { flag = zin_beast_edge_burned days = ${D.days.edge_burned} }\n}\n}`) },
    { key: 'c', text: E['20'].c, ai: R.ai.abandon, effect: list('custom_effect_tooltip = zin_waking_abandon_tt', `${V} = {\nset_temp_variable = { zin_wk_p = ${K('abandon_people')} }\nadd_manpower = zin_wk_p\ndamage_building = {\ntype = infrastructure\ndamage = ${R.abandon_infrastructure}\n}\nremove_dynamic_modifier = { modifier = zin_waking_beasts_night }\n}`) },
  ];
  const written = ev.map(e => writeEvent('zin_waking', e, loc));
  staged.text('events/zin_waking.txt', format(`${hdr(MOD, SPEC, 'Namespace zin_waking: the stages (Umbravel), the still sea (the north\'s coasts), the Silent World (news), the guest and the grudge, the beasts.')}\nadd_namespace = zin_waking\n${written.map(w => w.text).join('\n')}\n`));

  // ---------------------------------------------------------------------------------------------- scripts and text
  const blkAll = o => Object.entries(o).sort(([a], [b]) => a.localeCompare(b, 'en')).map(([n, b]) => blk(n, b)).join('\n');
  staged.text('common/scripted_triggers/zin_waking.txt', format(`${hdr(MOD, SPEC, 'Triggers of the Waking.')}\n${blkAll(triggers)}\n`));
  staged.text('common/scripted_effects/zin_waking.txt', format(`${hdr(MOD, SPEC, 'Effects of the Waking. Arguments are the temporary variables zin_arg_<name> (decision E1).')}\n${blkAll(effects)}\n`));
  staged.text('interface/zz_zin_waking.gfx', sprites.text(hdr(MOD, SPEC, 'Sprites of the Waking: decision icons, the categories and the beasts\' modifier. Every texture is an icon of the catalog.')));
  const entries = loc.entries();
  const problems = [...await wordProblems(entries), ...notCp1252(entries), ...Object.entries(entries).filter(([, v]) => FEEDING_WORDS.test(v)).map(([k, v]) => `${k}: says what the dead are to Zol (${v.match(FEEDING_WORDS)[0]})`), ...Object.entries(entries).filter(([, v]) => /Kusven|Afrit|Einar/.test(v)).map(([k]) => `${k}: forbidden name`)];
  if (problems.length) throw new Error(`mech_waking text breaks the rules (${problems.length}):\n  ${problems.slice(0, 30).join('\n  ')}`);
  staged.add('localisation/english/zin_waking_l_english.yml', loc.bytes());
  const defs = { triggers: Object.keys(triggers), effects: Object.keys(effects), decisions: [...zolDecisions, ...livingDecisions].map(x => x.id), categories: Object.keys(cats), events: written.map(w => w.id), ideas: Object.keys(D.ideas), dynamicModifiers: [DM.id], opinionModifiers: [D.opinion.id] };
  return { counts: Object.fromEntries(Object.entries(defs).map(([k, v]) => [k, v.length])), definitions: defs, tags: { zol: ZOL, beasts: BLO }, loc: entries };
}
