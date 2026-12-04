// The Company of the heir (owner decision K133: "einar should have lots of companions as well diversely"; design: the accepted addendum
// docs/plans/einar_watch/k133_addendum.md, sections A and G, tranche C1). A companion is a roster entry (tools/content/data/mech_company.json),
// not a character; the join calls sit in event options that already fire (tools/content/data/events_world_einar_*.json). Each companion is
// in one of four states, kept as global flags: with him, parted (alive, gone home), fallen, missing (believed dead). The arrays
// global.zin_company (with him, in join order) and global.zin_company_behind (parted, fallen or missing) hold roster ids.
//
// The watch reads the Company:
// - Ward by part (zin_watch_rebuild_ward: global.zin_company_ward plus the envoys);
// - the strike's "a companion falls" result (zin_watch_lose_companion: the most recently joined companion who is not protected);
// - the canon ambush (zin_company_crew_fate: global.zin_einar_ambush_result is the only rule);
// - partings and late joins at each move (zin_company_check_partings, after zin_watch_set_stop).
// Stops are named by key (K134: the stop list grows and ids move), so an id is looked up in the watch's data at build time.
import { L, render, fileText, comment, readJson, Loc, HEADER } from '../lib/mech_journey_lib.mjs';
import { cw, raw, assertModifiers } from '../lib/core.mjs';
import { withSoldiers } from '../lib/manpower.mjs';

export const NS = 'zin_company';

export function companyScripts({ data, watch }) {
  const C = withSoldiers(data.constants);
  const k = name => { if (!(name in C)) throw new Error(`Unknown company constant ${name}`); return `constant:${NS}.${name}`; };
  // Partings compare the stop's place in the visit order (K134: ids are stable keys, the road visits them out of id order).
  const stopOrder = key => { const s = watch.stops.find(x => x.key === key); if (!s) throw new Error(`Unknown stop ${key}`); return s.order; };
  const R = data.roster;
  const wardOf = e => (e.part === 'token' ? null : k(data.parts[e.part]));
  const effects = [], triggers = [];
  const E = (name, ...body) => effects.push({ name, body });
  const T = (name, ...body) => triggers.push({ name, body });
  const flag = (e, st) => `zin_co_${e.key}_${st}`;
  // One branch per roster entry on the temporary zin_arg_co.
  const perCo = (fn, entries = R) => entries.map((e, i) => L(i === 0 ? 'if' : 'else_if', `limit = { check_variable = { zin_arg_co = ${e.id} } }`, ...fn(e)));
  const ward = (e, sign) => (wardOf(e) ? [`${sign === '-' ? 'subtract_from' : 'add_to'}_variable = { global.zin_company_ward = ${wardOf(e)} }`] : []);
  const toBehind = 'add_to_array = { array = global.zin_company_behind value = zin_arg_co }';
  const fromCompany = 'remove_from_array = { array = global.zin_company value = zin_arg_co }';
  const done = ['zin_company_recount = yes', 'set_temp_variable = { zin_arg_co = 0 }'];

  E('zin_company_recount', '# The count with him (roster plus envoys), read by the strike and the window; then Ward is rebuilt.',
    'set_variable = { global.zin_watch_companions = global.zin_company^num }', 'add_to_variable = { global.zin_watch_companions = global.zin_watch_envoys^num }',
    'zin_watch_rebuild_ward = yes');
  E('zin_company_join', '# zin_arg_co joins him, once: a companion who parted, fell or went missing does not join again (zin_company_return brings back the missing).',
    ...perCo(e => [L('if', `limit = { NOT = { has_global_flag = ${flag(e, 'with')} } NOT = { has_global_flag = ${flag(e, 'parted')} } NOT = { has_global_flag = ${flag(e, 'fallen')} } NOT = { has_global_flag = ${flag(e, 'missing')} } }`,
      `set_global_flag = ${flag(e, 'with')}`, 'add_to_array = { array = global.zin_company value = zin_arg_co }', `set_variable = { global.zin_co_home_${e.key} = THIS }`, ...ward(e, '+'))]), ...done);
  E('zin_company_part', '# zin_arg_co leaves him alive and goes home.',
    ...perCo(e => [L('if', `limit = { has_global_flag = ${flag(e, 'with')} }`, `clr_global_flag = ${flag(e, 'with')}`, `set_global_flag = ${flag(e, 'parted')}`, fromCompany, toBehind, ...ward(e, '-'))]), ...done);
  E('zin_company_fall', '# zin_arg_co dies with him (from his side, or while missing).',
    ...perCo(e => [L('if', `limit = { has_global_flag = ${flag(e, 'with')} }`, `clr_global_flag = ${flag(e, 'with')}`, `set_global_flag = ${flag(e, 'fallen')}`, fromCompany, toBehind, ...ward(e, '-')),
      L('else_if', `limit = { has_global_flag = ${flag(e, 'missing')} }`, `clr_global_flag = ${flag(e, 'missing')}`, `set_global_flag = ${flag(e, 'fallen')}`)]), ...done);
  E('zin_company_missing', '# zin_arg_co is lost from his side and believed dead.',
    ...perCo(e => [L('if', `limit = { has_global_flag = ${flag(e, 'with')} }`, `clr_global_flag = ${flag(e, 'with')}`, `set_global_flag = ${flag(e, 'missing')}`, fromCompany, toBehind, ...ward(e, '-'))]), ...done);
  E('zin_company_return', '# zin_arg_co, believed dead, comes back to his side.',
    ...perCo(e => [L('if', `limit = { has_global_flag = ${flag(e, 'missing')} }`, `clr_global_flag = ${flag(e, 'missing')}`, `set_global_flag = ${flag(e, 'with')}`,
      'remove_from_array = { array = global.zin_company_behind value = zin_arg_co }', 'add_to_array = { array = global.zin_company value = zin_arg_co }', ...ward(e, '+'))]), ...done);
  for (const e of R) for (const act of ['join', 'part', 'fall', 'missing', 'return'])
    E(`zin_company_${act}_${e.key}`, `set_temp_variable = { zin_arg_co = ${e.id} }`, `zin_company_${act} = yes`);

  E('zin_company_check_partings',
    '# Called when he moves (after zin_watch_set_stop): companions part at their stop (data partsAt), and one who waits for him joins when he',
    '# reaches the stop it waits for (data waitsFor).',
    ...R.filter(e => e.partsAt).map(e => L('if', `limit = { has_global_flag = ${flag(e, 'with')} check_variable = { global.zin_watch_stop_order > ${stopOrder(e.partsAt) - 1} } }`, `zin_company_part_${e.key} = yes`)),
    ...R.filter(e => e.rejoinsAtStage).map(e => L('if', `limit = { has_global_flag = ${flag(e, 'parted')} check_variable = { global.zin_einar_stage > ${e.rejoinsAtStage - 1} } }`,
      `clr_global_flag = ${flag(e, 'parted')}`, `set_global_flag = ${flag(e, 'with')}`, `remove_from_array = { array = global.zin_company_behind value = ${e.id} }`, `add_to_array = { array = global.zin_company value = ${e.id} }`,
      ...ward(e, '+'), 'zin_company_recount = yes')),
    ...R.filter(e => e.waitsFor).map(e => L('if', `limit = { has_global_flag = ${e.waitsFor.flag} check_variable = { global.zin_watch_stop_order > ${stopOrder(e.waitsFor.stop) - 1} } }`,
      `clr_global_flag = ${e.waitsFor.flag}`, `zin_company_join_${e.key} = yes`)));

  // A strike never takes the canon figures before their time (addendum A, How companions are lost 1).
  const safe = R.filter(e => e.safeUntilStage);
  T('zin_company_safe_from_strike', '# zin_co_v (a roster id) is protected from a strike at this stage.',
    L('OR', ...safe.map(e => L('AND', `check_variable = { zin_co_v = ${e.id} }`, `check_variable = { global.zin_einar_stage < ${e.safeUntilStage} }`))));
  E('zin_company_strike_victim', '# Sets the temporary zin_co_victim to the most recently joined companion a strike can take; 0 when none.',
    'set_temp_variable = { zin_co_victim = 0 }',
    L('for_each_loop', 'array = global.zin_company', 'value = zin_co_v', L('if', 'limit = { NOT = { zin_company_safe_from_strike = yes } }', 'set_temp_variable = { zin_co_victim = zin_co_v }')));

  const crew = R.filter(e => e.crew), survivors = R.filter(e => e.survivor);
  E('zin_company_envoys_fall', '# Every envoy aboard dies with the crew.',
    'clear_temp_array = zin_co_senders', L('for_each_scope_loop', 'array = global.zin_watch_envoys', 'add_to_temp_array = { array = zin_co_senders value = THIS }'),
    L('for_each_scope_loop', 'array = zin_co_senders', 'zin_company_envoy_fell = yes'), 'clear_array = global.zin_watch_envoys');
  E('zin_company_crew_fate',
    '# The canon ambush of stage 7, by the journey\'s result only (global.zin_einar_ambush_result): 1, everyone aboard dies, envoys included;',
    `# 2, ${survivors.map(e => e.name).join(' and ')} live if aboard, otherwise the earliest living companions, ${C.crew_survivors} in all, live; 3, everyone lives.`,
    L('if', 'limit = { check_variable = { global.zin_einar_ambush_result = 1 } }',
      'clear_temp_array = zin_co_fallers', L('for_each_loop', 'array = global.zin_company', 'value = zin_co_v', 'add_to_temp_array = { array = zin_co_fallers value = zin_co_v }'),
      L('for_each_loop', 'array = zin_co_fallers', 'value = zin_co_v', 'set_temp_variable = { zin_arg_co = zin_co_v }', 'zin_company_fall = yes'),
      'zin_company_envoys_fall = yes'),
    L('else_if', 'limit = { check_variable = { global.zin_einar_ambush_result = 2 } }',
      'clear_temp_array = zin_co_live', 'clear_temp_array = zin_co_fallers',
      ...survivors.map(e => L('if', `limit = { has_global_flag = ${flag(e, 'with')} }`, `add_to_temp_array = { array = zin_co_live value = ${e.id} }`)),
      L('for_each_loop', 'array = global.zin_company', 'value = zin_co_v',
        L('if', `limit = { NOT = { is_in_array = { array = zin_co_live value = zin_co_v } } check_variable = { zin_co_live^num < ${k('crew_survivors')} } }`, 'add_to_temp_array = { array = zin_co_live value = zin_co_v }')),
      L('for_each_loop', 'array = global.zin_company', 'value = zin_co_v',
        L('if', 'limit = { NOT = { is_in_array = { array = zin_co_live value = zin_co_v } } }', 'add_to_temp_array = { array = zin_co_fallers value = zin_co_v }')),
      L('for_each_loop', 'array = zin_co_fallers', 'value = zin_co_v', 'set_temp_variable = { zin_arg_co = zin_co_v }', 'zin_company_fall = yes'),
      'zin_company_envoys_fall = yes'),
    'zin_company_recount = yes');
  E('zin_company_all_part', '# He is lost (the fall): every companion with him goes home.',
    'clear_temp_array = zin_co_parting', L('for_each_loop', 'array = global.zin_company', 'value = zin_co_v', 'add_to_temp_array = { array = zin_co_parting value = zin_co_v }'),
    L('for_each_loop', 'array = zin_co_parting', 'value = zin_co_v', 'set_temp_variable = { zin_arg_co = zin_co_v }', 'zin_company_part = yes'),
    'zin_company_envoys_go_home = yes', 'zin_company_recount = yes');
  E('zin_company_envoys_go_home', '# Every envoy aboard comes home alive.',
    'clear_temp_array = zin_co_senders', L('for_each_scope_loop', 'array = global.zin_watch_envoys', 'add_to_temp_array = { array = zin_co_senders value = THIS }'),
    L('for_each_scope_loop', 'array = zin_co_senders', 'zin_company_envoy_home = yes'), 'clear_array = global.zin_watch_envoys');
  E('zin_company_envoys_home', '# He is taken: the envoys aboard go home.', 'zin_company_envoys_go_home = yes', 'zin_company_recount = yes');
  void crew;

  // ============================================================================================ the Following (K133 addendum B, C4)
  // Bands of people pledged to him by his deeds: global.zin_following_bands (band ids) and global.zin_following_homes (their home realms) are
  // parallel arrays, oldest first. Sworn realms: global.zin_following_realms, country flag zin_following_sworn, variable zin_following_promise.
  const B = data.following.bands;
  const perBand = (fn, v = 'zin_fo_id') => B.map((b, i) => L(i === 0 ? 'if' : 'else_if', `limit = { check_variable = { ${v} = ${b.id} } }`, ...fn(b)));
  E('zin_following_add_band', '# zin_arg_band pledges to him, its home the scope (once; a lost band does not return; at most band_cap).',
    ...perBand(b => [L('if', `limit = { NOT = { has_global_flag = zin_band_${b.key} } NOT = { has_global_flag = zin_band_${b.key}_lost } check_variable = { global.zin_following_bands^num < ${k('band_cap')} } }`,
      `set_global_flag = zin_band_${b.key}`, 'add_to_array = { array = global.zin_following_bands value = zin_arg_band }', 'add_to_array = { array = global.zin_following_homes value = THIS }')], 'zin_arg_band'),
    'set_temp_variable = { zin_arg_band = 0 }', 'zin_company_recount = yes');
  for (const b of B) E(`zin_following_add_${b.key}`, `set_temp_variable = { zin_arg_band = ${b.id} }`, 'zin_following_add_band = yes');
  E('zin_following_lose_at', '# The band at index zin_arg_index of the Following is lost (it goes home and does not come back).',
    L('if', 'limit = { check_variable = { zin_arg_index > -1 } check_variable = { zin_arg_index < global.zin_following_bands^num } }',
      'set_temp_variable = { zin_fo_id = global.zin_following_bands^zin_arg_index }',
      ...perBand(b => [`clr_global_flag = zin_band_${b.key}`, `set_global_flag = zin_band_${b.key}_lost`]),
      'remove_from_array = { array = global.zin_following_bands index = zin_arg_index }', 'remove_from_array = { array = global.zin_following_homes index = zin_arg_index }'),
    'set_temp_variable = { zin_arg_index = -1 }', 'zin_company_recount = yes');
  E('zin_following_lose_oldest', '# The oldest band is lost ("the tokens grow old").', 'set_temp_variable = { zin_arg_index = 0 }', 'zin_following_lose_at = yes');
  E('zin_following_lose_newest', '# The newest band is lost.', 'set_temp_variable = { zin_arg_index = global.zin_following_bands^num }', 'subtract_from_temp_variable = { zin_arg_index = 1 }', 'zin_following_lose_at = yes');
  E('zin_following_strike_breaks', '# A blow seen to succeed in the land of a band breaks that band (its home realm keeps him now).',
    'set_temp_variable = { zin_arg_index = -1 }',
    L('if', 'limit = { zin_einar_has_host = yes }',
      L('for_each_loop', 'array = global.zin_following_homes', 'index = zin_fo_i', 'value = zin_fo_h',
        L('if', 'limit = { check_variable = { zin_arg_index = -1 } check_variable = { zin_fo_h = global.zin_einar_host } }', 'set_temp_variable = { zin_arg_index = zin_fo_i }'))),
    'zin_following_lose_at = yes');
  E('zin_following_road_count', '# Sets the temporary zin_fo_road to the number of bands whose home realm is on his road this leg ("doors open").',
    'set_temp_variable = { zin_fo_road = 0 }',
    L('for_each_loop', 'array = global.zin_following_homes', 'value = zin_fo_h', L('if', 'limit = { is_in_array = { array = global.zin_watch_road value = zin_fo_h } }', 'add_to_temp_variable = { zin_fo_road = 1 }')));
  E('zin_following_pulse',
    '# Each journey pulse: every band_delay_step days of delay not yet counted loses the oldest band; every band_held_days held captive loses the',
    '# newest; a sworn realm whose Regard falls below the sworn line, or that was named striking at him, lapses.',
    L('if', `limit = { check_variable = { global.zin_einar_delay > global.zin_following_delay_counted } }`,
      'set_temp_variable = { zin_fo_d = global.zin_einar_delay }', 'subtract_from_temp_variable = { zin_fo_d = global.zin_following_delay_counted }',
      L('if', `limit = { NOT = { check_variable = { zin_fo_d < ${k('band_delay_step')} } } }`, `add_to_variable = { global.zin_following_delay_counted = ${k('band_delay_step')} }`, 'zin_following_lose_oldest = yes')),
    L('if', 'limit = { has_global_flag = zin_watch_captive }',
      L('if', 'limit = { NOT = { has_variable = global.zin_following_held_mark } }', 'set_variable = { global.zin_following_held_mark = global.zin_einar_clock }'),
      'set_temp_variable = { zin_fo_d = global.zin_einar_clock }', 'subtract_from_temp_variable = { zin_fo_d = global.zin_following_held_mark }',
      L('if', `limit = { NOT = { check_variable = { zin_fo_d < ${k('band_held_days')} } } }`, `add_to_variable = { global.zin_following_held_mark = ${k('band_held_days')} }`, 'zin_following_lose_newest = yes')),
    L('else', 'clear_variable = global.zin_following_held_mark'),
    'clear_temp_array = zin_fo_lapsed',
    L('for_each_scope_loop', 'array = global.zin_following_realms',
      L('if', `limit = { OR = { check_variable = { zin_einar_regard < ${k('sworn_regard')} } has_country_flag = zin_watch_exposed } }`, 'add_to_temp_array = { array = zin_fo_lapsed value = THIS }')),
    L('for_each_scope_loop', 'array = zin_fo_lapsed', 'clr_country_flag = zin_following_sworn', 'clear_variable = zin_following_promise', 'remove_from_array = { array = global.zin_following_realms value = THIS }'));
  E('zin_following_swear', '# The scope swears to him (Promise Him Spears, or the journey\'s stronger oath): it keeps the promised levy for the Return.',
    L('if', 'limit = { NOT = { has_country_flag = zin_following_sworn } }', 'set_country_flag = zin_following_sworn', 'add_to_array = { array = global.zin_following_realms value = THIS }',
      `set_variable = { zin_following_promise = ${k('promise_manpower')} }`));
  T('zin_following_can_promise', '# A friend with the Trail, from the West to his return, who never struck at him and is not sworn yet.',
    'zin_watch_has_trail = yes', 'zin_einar_friend = yes', 'check_variable = { global.zin_einar_stage > 2 }', 'check_variable = { global.zin_einar_stage < 9 }',
    'NOT = { is_in_array = { array = global.zin_watch_strikers value = THIS } }', 'NOT = { has_country_flag = zin_following_sworn }', 'NOT = { zin_einar_is_host = yes }');

  // ============================================================================================ the Return and the crown (C5)
  E('zin_following_muster',
    '# The scope is the Host at the Return: each band of the Following becomes divisions of its own people, beside the survivors (K133 addendum B).',
    '# create_unit runs from a state: the Host\'s capital, or the Magical Forest\'s for a court in exile.',
    L('if', 'limit = { check_variable = { num_owned_states > 0 } }', L('capital_scope', 'save_event_target_as = zin_following_muster_state')),
    L('else', `${data.musterFallbackTag} = { if = { limit = { exists = yes } capital_scope = { save_event_target_as = zin_following_muster_state } } }`),
    'zin_company_return_commanders = yes',
    L('if', 'limit = { has_event_target = zin_following_muster_state }',
      ...B.map(b => L('if', `limit = { has_global_flag = zin_band_${b.key} }`,
        `division_template = { name = "${b.name}" regiments = { ${b.unit} = { x = 0 y = 0 } ${b.unit} = { x = 0 y = 1 } ${b.unit} = { x = 1 y = 0 } ${b.unit} = { x = 1 y = 1 } } }`,
        `set_temp_variable = { zin_fo_n = ${b.divisions} }`,
        L('for_loop_effect', 'end = zin_fo_n', L('event_target:zin_following_muster_state', `create_unit = { division = "name = \\"${b.name}\\" division_template = \\"${b.name}\\" start_experience_factor = 0.3" owner = PREV }`))))));
  E('zin_company_return_commanders', '# The scope is the Host at the Return: each companion of data.returnCommanders still with him leads one of its corps.',
    ...(data.returnCommanders ?? []).map(rc => L('if', `limit = { has_global_flag = zin_co_${rc.key}_with }`, `recruit_character = ${rc.character}`,
      L(rc.character, L('add_corps_commander_role', `skill = ${rc.skill}`, `attack_skill = ${rc.attack_skill}`, `defense_skill = ${rc.defense_skill}`, `planning_skill = ${rc.planning_skill}`, `logistics_skill = ${rc.logistics_skill}`)))));
  E('zin_following_keep_promise', '# The scope, sworn, keeps its promise at the Return (.94): it joins the Host\'s league and sends the promised levy and arms.',
    'zin_einar_join_coalition = yes', 'set_temp_variable = { zin_arg_manpower = zin_following_promise }', `set_temp_variable = { zin_arg_equipment = ${k('promise_arms')} }`, 'zin_einar_aid_host = yes');
  E('zin_following_break_promise', '# The scope, sworn, refuses at the Return: his Regard falls, its marks are forgotten, and the Host remembers the broken promise.',
    `set_temp_variable = { zin_arg_value = ${k('promise_broken_regard')} }`, 'zin_einar_add_regard = yes', 'set_variable = { zin_watch_oath_marks = 0 }',
    L('if', 'limit = { zin_einar_has_host = yes }', L('var:global.zin_einar_host', 'add_opinion_modifier = { target = PREV modifier = zin_following_promise_broken }')),
    'clr_country_flag = zin_following_sworn', 'remove_from_array = { array = global.zin_following_realms value = THIS }');
  E('zin_company_pick_survivors', `# At the crown: the first ${C.survivors_named} companions still with him are named in the crowning (.130).`,
    'clear_array = global.zin_company_survivors',
    L('for_each_loop', 'array = global.zin_company', 'value = zin_co_v', L('if', `limit = { check_variable = { global.zin_company_survivors^num < ${k('survivors_named')} } NOT = { check_variable = { zin_co_v = ${R.find(e => e.part === 'token').id} } } }`, 'add_to_array = { array = global.zin_company_survivors value = zin_co_v }')));
  E('zin_company_reward', '# At the crown, what the king owes (K133 addendum A): the home realm of each companion who lived, fell or parted gains Oath-marks; one who fell for him is remembered; the senders of living envoys are paid and their envoys come home.',
    L('for_each_scope_loop', 'array = global.zin_watch_envoys', `add_to_variable = { zin_watch_oath_marks = ${k('oath_envoy_lived')} }`), 'zin_company_envoys_go_home = yes',
    ...R.filter(e => e.part !== 'token').map(e => L('if', `limit = { has_variable = global.zin_co_home_${e.key} }`,
      L(`var:global.zin_co_home_${e.key}`, L('if', 'limit = { exists = yes }',
        L('if', `limit = { has_global_flag = ${flag(e, 'with')} }`, `add_to_variable = { zin_watch_oath_marks = ${k('oath_lived')} }`),
        L('else_if', `limit = { has_global_flag = ${flag(e, 'fallen')} }`, `add_to_variable = { zin_watch_oath_marks = ${k('oath_fell')} }`, `set_temp_variable = { zin_arg_value = ${k('fell_regard')} }`, 'zin_einar_add_regard = yes'),
        L('else_if', `limit = { has_global_flag = ${flag(e, 'parted')} }`, `add_to_variable = { zin_watch_oath_marks = ${k('oath_parted')} }`))))));
  // ============================================================================================ realm-sent companions (C3)
  T('zin_company_free_member', '# The scope has a court member it can send: an advisor not hired, neither its leader nor a unit leader, not away already.',
    L('any_character', 'is_advisor = yes', 'NOT = { is_hired_as_advisor = yes }', 'is_country_leader = no', 'is_unit_leader = no', 'NOT = { has_character_flag = zin_co_away }'));
  E('zin_company_send', '# The scope (a friend) sends a member of its court to walk with him: Ward as a guide (the recount), and the empty chair at home.',
    L('random_character', 'limit = { is_advisor = yes NOT = { is_hired_as_advisor = yes } is_country_leader = no is_unit_leader = no NOT = { has_character_flag = zin_co_away } }',
      'set_character_flag = zin_co_away'),
    'add_ideas = zin_company_walks_with_him', 'zin_company_recount = yes');
  E('zin_company_envoy_home', '# The scope\'s envoy comes home alive: the chair is filled again.',
    L('every_character', 'limit = { has_character_flag = zin_co_away }', 'clr_character_flag = zin_co_away'),
    'remove_ideas = zin_company_walks_with_him', 'clr_country_flag = zin_watch_envoy_aboard', 'remove_from_array = { array = global.zin_watch_envoys value = THIS }');
  E('zin_company_envoy_fell', '# The scope\'s envoy fell on his road: he is retired, and the court remembers him.',
    L('random_character', 'limit = { has_character_flag = zin_co_away }', 'clr_character_flag = zin_co_away', L('PREV', 'retire_character = PREV')),
    'remove_ideas = zin_company_walks_with_him', `add_timed_idea = { idea = zin_company_remembered_dead days = ${C.remembered_days} }`,
    'clr_country_flag = zin_watch_envoy_aboard', 'remove_from_array = { array = global.zin_watch_envoys value = THIS }');
  return { effects, triggers };
}

// The recall decision of the realm-sent companions (C3), in the watch's aid category.
export function envoyDecisions({ data }) {
  return [L('zin_watch_aid', L('zin_company_recall_envoy', 'icon = GFX_decision_zin_company_recall_envoy', 'allowed = { always = yes }',
    L('visible', 'has_country_flag = zin_watch_envoy_aboard'), L('available', 'has_country_flag = zin_watch_envoy_aboard'),
    L('complete_effect', 'custom_effect_tooltip = zin_company_tt_recall', L('hidden_effect', 'zin_company_envoy_home = yes', 'zin_company_recount = yes')),
    L('ai_will_do', `base = ${data.envoys.ai.recall}`)))];
}

// The names of the survivors at the crowning (.130): zin_company_survivor_<n> picks the nth entry of global.zin_company_survivors.
export function survivorLoc({ data }) {
  const n = data.constants.survivors_named, out = [];
  for (let i = 1; i <= n; i++) out.push(L('defined_text', `name = zin_company_survivor_${i}`,
    ...data.roster.map(e => L('text', L('trigger', `check_variable = { global.zin_company_survivors^${i - 1} = ${e.id} }`), `localization_key = zin_co_${e.key}`))));
  out.push(L('defined_text', 'name = zin_company_survivors_line',
    ...Array.from({ length: n }, (_, j) => n - j).map(c => L('text', L('trigger', `check_variable = { global.zin_company_survivors^num > ${c - 1} }`), `localization_key = zin_company_survivors_${c}`)),
    L('text', 'localization_key = zin_company_survivors_0')));
  return out;
}

// The decision of the Following (category zin_watch_aid of the watch): Promise Him Spears.
export function followingDecisions({ data }) {
  const C = withSoldiers(data.constants), half = C.promise_cost / 2;
  const tt = (key, ...cond) => L('custom_trigger_tooltip', `tooltip = ${key}`, ...cond);
  return [L('zin_watch_aid', L('zin_following_promise_spears', 'icon = GFX_decision_zin_following_promise_spears', 'allowed = { always = yes }',
    L('visible', 'has_global_flag = zin_einar_awake', 'zin_watch_in_watch = yes', 'zin_einar_friend = yes', 'NOT = { has_country_flag = zin_following_sworn }', 'check_variable = { global.zin_einar_stage > 2 }', 'check_variable = { global.zin_einar_stage < 9 }'),
    L('available', tt('zin_watch_tt_has_trail', 'zin_watch_has_trail = yes'), tt('zin_watch_tt_friend', 'zin_einar_friend = yes'), tt('zin_following_tt_road_stage', 'check_variable = { global.zin_einar_stage > 2 }', 'check_variable = { global.zin_einar_stage < 9 }'),
      tt('zin_following_tt_never_struck', L('NOT', 'is_in_array = { array = global.zin_watch_strikers value = THIS }')), tt('zin_watch_tt_not_host', L('NOT', 'zin_einar_is_host = yes'))),
    // the cost halves for a realm that heeded his warning, so it is a custom cost (the engine's cost field takes one number)
    L('custom_cost_trigger', L('OR', L('AND', 'has_country_flag = zin_einar_heeded', `has_political_power > ${half - 0.01}`), `has_political_power > ${C.promise_cost - 0.01}`)),
    'custom_cost_text = zin_following_promise_cost',
    L('complete_effect', 'custom_effect_tooltip = zin_following_tt_promise',
      L('if', 'limit = { has_country_flag = zin_einar_heeded }', `add_political_power = -${half}`), L('else', `add_political_power = -${C.promise_cost}`),
      L('hidden_effect', 'zin_following_swear = yes')),
    L('ai_will_do', `base = ${data.following.ai?.promise ?? 5}`, L('modifier', 'factor = 2', 'has_country_flag = zin_einar_heeded'))))];
}

export async function buildEinarCompany(staged, ctx = {}) {
  const data = ctx.companyData ?? await readJson('mech_company.json');
  const watch = ctx.watchData ?? await readJson('mech_watch.json');
  const S = companyScripts({ data, watch });
  const files = [];
  const put = (rel, text) => { staged.text(rel, text); files.push(rel); };
  put(`common/script_constants/${NS}.txt`, fileText(comment('Tuning of the Company (tools/content/data/mech_company.json).'),
    render(L(NS, L('schema', 'any_key = yes', 'data = int'), ...Object.entries(data.constants).map(([key, v]) => `${key} = ${v}`)))));
  put(`common/scripted_effects/${NS}.txt`, fileText(comment('Effects of the Company. Arguments are temporary variables zin_arg_<name> set just before the call.'), ...S.effects.map(d => render(L(d.name, ...d.body)))));
  put(`common/scripted_triggers/${NS}.txt`, fileText(comment('Triggers of the Company.'), ...S.triggers.map(d => render(L(d.name, ...d.body)))));
  put(`common/decisions/${NS}.txt`, fileText(comment('The decision of the Following (K133 addendum B): Promise Him Spears, in the watch\'s aid category.'), ...followingDecisions({ data }).map(n => render(n))));
  put(`interface/${NS}.gfx`, `${fileText(comment('Sprites of the Company and the Following, registered before their art (interim catalog textures; pending list: docs/einar_watch.md, Icons).'))}spriteTypes = {\n${Object.entries(data.art.sprites).map(([name, tex]) => `\tspriteType = {\n\t\tname = "${name}"\n\t\ttexturefile = "${tex}"\n\t}`).join('\n')}\n}\n`);
  put(`common/decisions/${NS}_envoys.txt`, fileText(comment('The recall of the realm-sent companions (K133 addendum A, C3).'), ...envoyDecisions({ data }).map(n => render(n))));
  const ideas = {};
  for (const [id, i] of Object.entries(data.envoys.ideas)) {
    await assertModifiers(`company idea ${id}`, i.modifier);
    ideas[id] = { picture: `zin_${i.picture}`, allowed: raw('{ always = no }'), allowed_civil_war: raw('{ always = yes }'), removal_cost: -1, modifier: i.modifier };
  }
  put(`common/ideas/${NS}.txt`, `${HEADER}\nideas = {\n\tcountry = {\n${cw(ideas, 2)}\t}\n}\n`);
  put(`common/scripted_localisation/${NS}.txt`, fileText(comment('The names of the companions who live to see him crowned (.130).'), ...survivorLoc({ data }).map(n => render(n))));
  put(`common/opinion_modifiers/${NS}.txt`, fileText(comment('The Following\'s opinion modifiers.'), render(L('opinion_modifiers', L('zin_following_promise_broken', `value = ${data.following.promiseBrokenOpinion}`)))));
  const loc = new Loc(NS);
  for (const e of data.roster) { loc.add(`zin_co_${e.key}`, e.name); loc.add(`zin_co_${e.key}_desc`, e.tip); }
  for (const [id, i] of Object.entries(data.envoys.ideas)) { loc.add(id, i.name); loc.add(`${id}_desc`, i.desc); }
  for (const [key, v] of Object.entries(data.loc)) loc.add(key, v);
  staged.loc(NS, loc.entries);
  files.push(`localisation/english/${NS}_l_english.yml`);
  return { files, effects: S.effects.map(e => e.name), triggers: S.triggers.map(t => t.name), localisation: loc.entries };
}
