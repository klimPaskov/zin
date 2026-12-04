// The watch on Einar, tranche T4 (docs/specs/04_mechanics/einar_watch.md: Strike, The captive, The heir falls, Game rule): the owner's
// "kill him or capture" (K131). Called by mech_einar_watch.mjs; returns scripted triggers and effects, decisions by category, events and the
// rule. The strike is one roll from a weighted list whose weights are computed from Reach and Ward (random_list takes variable weights:
// effects documentation 5413 to 5430). Shadowing and the knives are the decision twins of two operations (mech_einar_watch_t4b.mjs), for a
// realm with no agents to send; the ambush, the snatch by picked soldiers and the storming rescue are open to every realm.
import { L } from '../lib/mech_journey_lib.mjs';
import { withSoldiers } from '../lib/manpower.mjs';

export const RESULTS = ['nothing', 'unseen', 'seen', 'wounded', 'companion', 'taken', 'slain'];
export const KINDS = { ambush: 1, knives: 2, snatch: 3 };

export function watchStrikeCaptive({ data, TAG, k }) {
  const X = withSoldiers(data.t4.literals), A = X.ai;
  const triggers = [], effects = [];
  const T = (name, ...body) => triggers.push({ name, body });
  const E = (name, ...body) => effects.push({ name, body });
  const tt = (key, ...cond) => L('custom_trigger_tooltip', `tooltip = ${key}`, ...cond);
  const hid = (...b) => L('hidden_effect', ...b);
  const NS = 'zin_watch';
  const rule = o => `has_game_rule = { rule = zin_rule_einar_fate option = ${o} }`;
  const res = n => `set_variable = { global.zin_watch_last_result = ${RESULTS.indexOf(n)} }`;

  // ============================================================================================ triggers
  // Fresh: the tidings are younger than the freshness line (the day of the tidings plus the line is still ahead of today).
  T('zin_watch_trail_is_fresh', 'zin_watch_has_trail = yes', 'has_variable = zin_watch_fresh_until', 'NOT = { check_variable = { global.zin_einar_clock > zin_watch_fresh_until } }');
  T('zin_watch_lethal_allowed', 'NOT = { ' + rule('SACRED') + ' }',
    L('OR', 'is_ai = no',
      L('AND', rule('MERCILESS'), 'check_variable = { global.zin_einar_stage > 1 }'),
      L('AND', rule('OPEN'), 'check_variable = { global.zin_einar_stage > 7 }', 'NOT = { zin_einar_historical = yes }'),
      L('AND', 'check_variable = { global.zin_einar_stage > 8 }', 'NOT = { ' + rule('HISTORICAL') + ' }')));
  T('zin_watch_capture_allowed', L('OR', 'is_ai = no', L('AND', 'NOT = { ' + rule('HISTORICAL') + ' }', 'NOT = { zin_einar_historical = yes }')));
  T('zin_watch_can_strike', 'zin_watch_can_act = yes', `NOT = { check_variable = { zin_watch_mark < ${k('mark_strike')} } }`);
  // The reach rule (lead, T4 dispositions): a realm strikes only where it can reach him: it borders the realm that keeps him, it hears what
  // happens in that land by the news reach rules (K61), or it has a web of agents or riders there. Checked against the host's land only.
  T('zin_watch_in_reach', 'zin_einar_has_host = yes', L('OR', 'any_neighbor_country = { zin_einar_is_host = yes }', 'has_country_flag = zin_watch_thread_net', 'has_country_flag = zin_watch_thread_border',
    ...data.lands.map(land => L('AND', `var:global.zin_einar_host = { has_country_flag = zin_realm_land_${land} }`, `zin_hears_in_${land} = yes`))));
  T('zin_watch_is_captor', 'has_variable = global.zin_watch_captor', L('var:global.zin_watch_captor', 'tag = PREV'));
  // The garrison that can hold a prisoner; has_army_size takes a number, so the constant's value is written in.
  T('zin_watch_has_prison', `has_army_size = { size > ${data.constants.prison_army - 1} }`);
  T('zin_watch_reach_prison', 'has_variable = global.zin_watch_captor', L('OR', 'has_war_with = var:global.zin_watch_captor', 'any_neighbor_country = { zin_watch_is_captor = yes }'));

  E('zin_watch_stamp_fresh', '# The tidings of the scope were just stamped: they stay fresh for the freshness line (a strike needs fresh tidings).',
    'set_variable = { zin_watch_fresh_until = zin_watch_seen_day }', `add_to_variable = { zin_watch_fresh_until = ${k('fresh_days')} }`);
  // ============================================================================================ the Mark and the blow
  E('zin_watch_shadow', '# The scope shadows him on this leg: the Mark rises (zin_arg_bonus: more, for agents on his road).',
    `add_to_variable = { zin_watch_mark = ${k('mark_gain')} }`, 'add_to_variable = { zin_watch_mark = zin_arg_bonus }', 'set_temp_variable = { zin_arg_bonus = 0 }', `clamp_variable = { var = zin_watch_mark min = 0 max = ${k('mark_max')} }`,
    'add_to_array = { array = global.zin_watch_shadowers value = THIS }', 'add_to_variable = { zin_watch_ui_tick = 1 }');
  E('zin_watch_marks_reset', '# He moved on: every Mark is spent.',
    L('for_each_scope_loop', 'array = global.zin_watch_shadowers', 'set_variable = { zin_watch_mark = 0 }'), 'clear_array = global.zin_watch_shadowers');
  const w = (name, expr) => [`set_temp_variable = { ${name} = ${expr} }`];
  E('zin_watch_resolve_strike',
    '# The scope strikes; zin_arg_kind is 1 an ambush, 2 knives, 3 the snatch (zin_arg_bonus: Reach the agents of an operation add). A blow aimed at a believed place that is false or old lands on',
    '# nothing (and exposure is likelier). Otherwise Reach (half the Clarity, the Mark, the blow\'s own bonus, the means) meets Ward in one',
    '# weighted roll: turned back unseen (Ward), turned back and seen (Ward halved), wounded (Reach), a companion falls (Reach halved, if he has',
    '# any), taken (Reach halved, not by knives, if capture is allowed), slain (Reach a third, not by the snatch, if his death is allowed).',
    'set_country_flag = zin_watch_struck', 'add_to_array = { array = global.zin_watch_strikers value = THIS }',
    L('if', 'limit = { OR = { has_country_flag = zin_watch_on_ghost_trail NOT = { check_variable = { zin_watch_seen_leg = global.zin_watch_leg } } NOT = { check_variable = { zin_watch_seen_place = global.zin_watch_place } } } }',
      res('nothing'), `set_temp_variable = { zin_arg_value = ${k('exposure_ghost')} }`, 'zin_watch_roll_exposure = yes'),
    L('else',
      ...w('zin_watch_reach', 'zin_watch_clarity'), `divide_temp_variable = { zin_watch_reach = ${k('reach_clarity_div')} }`, 'add_to_temp_variable = { zin_watch_reach = zin_watch_mark }',
      L('if', 'limit = { check_variable = { zin_arg_kind = 1 } }', `add_to_temp_variable = { zin_watch_reach = ${k('reach_ambush')} }`, 'set_temp_variable = { zin_watch_means = num_divisions }', `divide_temp_variable = { zin_watch_means = ${k('reach_army_div')} }`, 'add_to_temp_variable = { zin_watch_reach = zin_watch_means }'),
      L('else_if', 'limit = { check_variable = { zin_arg_kind = 2 } }', `add_to_temp_variable = { zin_watch_reach = ${k('reach_knives')} }`),
      L('else', `add_to_temp_variable = { zin_watch_reach = ${k('reach_snatch')} }`),
      'add_to_temp_variable = { zin_watch_reach = zin_arg_bonus }',
      ...w('zin_w_unseen', 'global.zin_watch_ward'),
      ...w('zin_w_seen', 'global.zin_watch_ward'), `divide_temp_variable = { zin_w_seen = ${k('w_seen_div')} }`,
      ...w('zin_w_wounded', 'zin_watch_reach'),
      'set_temp_variable = { zin_w_companion = 0 }',
      L('if', 'limit = { check_variable = { global.zin_watch_companions > 0 } }', 'set_temp_variable = { zin_w_companion = zin_watch_reach }', `divide_temp_variable = { zin_w_companion = ${k('w_companion_div')} }`),
      'set_temp_variable = { zin_w_taken = 0 }',
      L('if', 'limit = { NOT = { check_variable = { zin_arg_kind = 2 } } zin_watch_capture_allowed = yes }', 'set_temp_variable = { zin_w_taken = zin_watch_reach }', `divide_temp_variable = { zin_w_taken = ${k('w_taken_div')} }`),
      'set_temp_variable = { zin_w_slain = 0 }',
      L('if', 'limit = { NOT = { check_variable = { zin_arg_kind = 3 } } zin_watch_lethal_allowed = yes }', 'set_temp_variable = { zin_w_slain = zin_watch_reach }', `divide_temp_variable = { zin_w_slain = ${k('w_slain_div')} }`),
      L('random_list',
        L('zin_w_unseen', res('unseen')),
        L('zin_w_seen', res('seen'), 'zin_watch_expose = yes', `add_to_variable = { global.zin_watch_ward = ${k('w_seen_div')} }`),
        L('zin_w_wounded', res('wounded'), 'zin_following_strike_breaks = yes', 'zin_watch_wound_him = yes', `set_temp_variable = { zin_arg_value = ${k('exposure_base')} }`, 'zin_watch_roll_exposure = yes'),
        L('zin_w_companion', res('companion'), 'zin_following_strike_breaks = yes', 'zin_watch_lose_companion = yes', `set_temp_variable = { zin_arg_value = ${k('exposure_base')} }`, 'zin_watch_roll_exposure = yes'),
        L('zin_w_taken', res('taken'), 'zin_following_strike_breaks = yes', 'zin_watch_take_captive = yes'),
        L('zin_w_slain', res('slain'), 'set_temp_variable = { zin_arg_value = 0 }', 'zin_watch_slay = yes'))),
    'set_variable = { zin_watch_mark = 0 }', 'set_temp_variable = { zin_arg_kind = 0 }', 'set_temp_variable = { zin_arg_bonus = 0 }', 'add_to_variable = { zin_watch_ui_tick = 1 }',
    `country_event = { id = ${NS}.20 }`,
    L('if', 'limit = { check_variable = { global.zin_watch_last_result > 2 } }',
      L('for_each_scope_loop', 'array = global.zin_watchers', L('if', 'limit = { NOT = { tag = PREV } zin_watch_has_trail = yes is_ai = no }', `country_event = { id = ${NS}.21 }`))));
  E('zin_watch_roll_exposure', '# zin_arg_value: the chance in 100 that the scope is seen and named (zin_watch_expose); each band of his Following at home on this leg adds band_exposure (K133 C4).',
    'zin_following_road_count = yes', 'multiply_temp_variable = { zin_fo_road = constant:zin_company.band_exposure }', 'add_to_temp_variable = { zin_arg_value = zin_fo_road }',
    'set_temp_variable = { zin_watch_roll = random }', 'multiply_temp_variable = { zin_watch_roll = 100 }',
    L('if', 'limit = { check_variable = { zin_watch_roll < zin_arg_value } }', 'zin_watch_expose = yes'), 'set_temp_variable = { zin_arg_value = 0 }');
  E('zin_watch_expose',
    '# The scope is named as the hand that struck: to his host, to him (Regard collapses) and to every watcher with the Trail; his friends turn on',
    '# it, and a strike after the naming is a strike at the line of Aen.',
    L('if', 'limit = { NOT = { has_country_flag = zin_watch_exposed } }',
      'set_country_flag = zin_watch_exposed', 'set_variable = { global.zin_watch_exposed_by = THIS }',
      `set_temp_variable = { zin_arg_value = ${k('exposure_regard')} }`, 'multiply_temp_variable = { zin_arg_value = -1 }', 'zin_einar_add_regard = yes',
      L('for_each_scope_loop', 'array = global.zin_watchers',
        L('if', 'limit = { NOT = { tag = PREV } zin_watch_has_trail = yes }', 'add_opinion_modifier = { target = PREV modifier = zin_watch_struck_at_him }', 'set_temp_variable = { zin_arg_eyes = PREV }', 'zin_watch_see_eyes = yes', L('if', 'limit = { is_ai = no }', `country_event = { id = ${NS}.22 }`)))));
  E('zin_watch_wound_him', '# He is wounded: the journey\'s wound, delay, and Ward falls until he heals or healers reach him.',
    `set_temp_variable = { zin_arg_days = ${k('wound_days')} }`, 'zin_einar_wound = yes',
    `set_temp_variable = { zin_arg_value = ${k('wound_delay')} }`, 'zin_einar_add_delay = yes',
    'set_global_flag = zin_watch_wounded', 'clr_global_flag = zin_watch_healed', 'zin_watch_rebuild_ward = yes');
  E('zin_watch_lose_companion',
    '# One companion falls (K133 addendum A): the most recently joined companion a strike can take (zin_company_strike_victim); with none, an',
    '# envoy aboard; with neither, the blow wounds him instead.',
    'zin_company_strike_victim = yes',
    L('if', 'limit = { check_variable = { zin_co_victim > 0 } }', 'set_temp_variable = { zin_arg_co = zin_co_victim }', 'zin_company_fall = yes'),
    L('else_if', 'limit = { check_variable = { global.zin_watch_envoys^num > 0 } }',
      L('random_scope_in_array', 'array = global.zin_watch_envoys', 'zin_company_envoy_fell = yes'), 'zin_company_recount = yes'),
    L('else', res('wounded'), 'zin_watch_wound_him = yes'));
  E('zin_watch_canon_ambush',
    '# The stage 7 ambush of the journey, read by the watch: the crew\'s fate follows the journey\'s result alone (K133 addendum A, conflict 5;',
    '# ships and escorts weaken the ambush in zin_einar_compute_ambush instead of sparing the crew here).',
    'zin_company_crew_fate = yes',
    '# K133: after the ambush he is at Yeldenne on the map, and one who waited for him there joins.', 'zin_watch_set_stop = yes', 'zin_company_check_partings = yes');

  // ============================================================================================ the captive
  E('zin_watch_take_captive', '# The scope takes him: the road closes, the journey releases him, and his friends hear of it at their own Clarity.',
    'set_global_flag = zin_watch_captive', 'set_variable = { global.zin_watch_captor = THIS }', 'set_variable = { global.zin_watch_captive_since = global.zin_einar_clock }', 'set_variable = { global.zin_watch_escape_long_at = global.zin_einar_clock }', `add_to_variable = { global.zin_watch_escape_long_at = ${k('escape_long_days')} }`,
    'set_variable = { zin_watch_bond = 0 }', 'set_country_flag = zin_watch_is_captor_flag',
    'zin_einar_clear_host = yes', 'zin_company_envoys_home = yes',
    L('for_each_scope_loop', 'array = global.zin_watchers', L('if', 'limit = { NOT = { tag = PREV } zin_watch_has_trail = yes is_ai = no }', `country_event = { id = ${NS}.23 }`)));
  E('zin_watch_captive_tick', '# Each journey pulse while he is held: the delay grows.',
    L('if', 'limit = { has_global_flag = zin_watch_captive NOT = { has_global_flag = zin_watch_kept } }', `set_temp_variable = { zin_arg_value = ${k('captive_delay')} }`, 'zin_einar_add_delay = yes'),
    L('if', `limit = { has_global_flag = zin_watch_held_by_deliverer check_variable = { global.zin_einar_clock > global.zin_watch_palace_until } }`,
      'set_variable = { global.zin_watch_killer = global.zin_watch_captor }', 'clr_global_flag = zin_watch_captive', 'set_temp_variable = { zin_arg_value = 0 }', 'zin_watch_fall = yes'),
    L('if', 'limit = { has_global_flag = zin_watch_captive NOT = { has_global_flag = zin_watch_kept } NOT = { has_global_flag = zin_watch_held_by_deliverer } has_variable = global.zin_watch_captor }',
      L('var:global.zin_watch_captor', 'zin_watch_escape_check = yes')),
    L('if', `limit = { has_global_flag = zin_watch_kept NOT = { has_global_flag = zin_watch_seekers_came } check_variable = { global.zin_einar_clock > global.zin_watch_seekers_at } }`,
      'set_global_flag = zin_watch_seekers_came', L('var:global.zin_watch_captor', `country_event = { id = ${NS}.27 }`)));
  E('zin_watch_escape_check',
    '# The scope is his captor, at each journey pulse (a scheduled check, never an engine mean-time event over every country). The chance in',
    '# 1000 starts at the base and rises late in the road, with a weak garrison, after a long hold and with many friends watching.',
    `set_temp_variable = { zin_watch_esc = ${k('escape_base_pm')} }`,
    L('if', 'limit = { check_variable = { global.zin_einar_stage > 4 } }', `multiply_temp_variable = { zin_watch_esc = ${k('escape_late_pct')} }`, 'divide_temp_variable = { zin_watch_esc = 100 }'),
    L('if', 'limit = { NOT = { zin_watch_has_prison = yes } }', `multiply_temp_variable = { zin_watch_esc = ${k('escape_weak_pct')} }`, 'divide_temp_variable = { zin_watch_esc = 100 }'),
    L('if', 'limit = { check_variable = { global.zin_einar_clock > global.zin_watch_escape_long_at } }', `multiply_temp_variable = { zin_watch_esc = ${k('escape_long_pct')} }`, 'divide_temp_variable = { zin_watch_esc = 100 }'),
    L('if', 'limit = { check_variable = { global.zin_watch_friends^num > 2 } }', `multiply_temp_variable = { zin_watch_esc = ${k('escape_friends_pct')} }`, 'divide_temp_variable = { zin_watch_esc = 100 }'),
    'set_temp_variable = { zin_watch_roll = random }', 'multiply_temp_variable = { zin_watch_roll = 1000 }',
    L('if', 'limit = { check_variable = { zin_watch_roll < zin_watch_esc } }', `country_event = { id = ${NS}.28 }`));
  E('zin_watch_free', '# He is free: the scope (the payer or the rescuer) becomes his host, the road opens, and the delay of the captivity stays.',
    'clr_global_flag = zin_watch_captive', 'clr_global_flag = zin_watch_kept', 'clr_global_flag = zin_watch_held_by_deliverer',
    L('if', 'limit = { has_variable = global.zin_watch_captor }', L('var:global.zin_watch_captor', 'clr_country_flag = zin_watch_is_captor_flag')),
    'clear_variable = global.zin_watch_captor',
    `set_temp_variable = { zin_arg_value = ${k('free_delay')} }`, 'zin_einar_add_delay = yes',
    'zin_einar_set_host = yes');
  E('zin_watch_slay',
    '# The scope kills him. zin_arg_value 1: openly (the Bloodguilt is known at once); 0: in secret (it may come to light). The one way into',
    '# zin_einar_lost from the watch is zin_watch_fall.',
    'set_variable = { global.zin_watch_killer = THIS }',
    L('if', 'limit = { check_variable = { zin_arg_value = 1 } }', 'set_global_flag = zin_watch_open_killing'),
    'set_temp_variable = { zin_arg_value = 0 }',
    'clr_global_flag = zin_watch_captive', 'zin_watch_fall = yes');
  E('zin_watch_fall', '# The heir falls: the journey\'s lost heir, and Bloodguilt at once if the killing was open.',
    L('if', 'limit = { NOT = { has_global_flag = zin_einar_lost } }',
      'zin_einar_lose_heir = yes', 'zin_company_all_part = yes',
      L('for_each_scope_loop', 'array = global.zin_watchers', L('if', 'limit = { zin_watch_has_trail = yes is_ai = no }', `country_event = { id = ${NS}.31 }`)),
      L('if', 'limit = { has_global_flag = zin_watch_open_killing }', 'zin_watch_bloodguilt_known = yes')));
  E('zin_watch_bloodguilt_known', '# The killer is known: the lasting mark, his friends\' claims and the Light\'s condemnation (Bloodguilt).',
    L('if', 'limit = { has_variable = global.zin_watch_killer NOT = { has_global_flag = zin_watch_bloodguilt_known } }',
      'set_global_flag = zin_watch_bloodguilt_known',
      L('var:global.zin_watch_killer', 'add_ideas = zin_watch_bloodguilt'),
      L('for_each_scope_loop', 'array = global.zin_watchers',
        L('if', 'limit = { NOT = { is_in_array = { array = global.zin_watch_strikers value = THIS } } }', L('var:global.zin_watch_killer', 'reverse_add_opinion_modifier = { target = PREV modifier = zin_watch_killed_him }'),
          L('if', 'limit = { zin_einar_friend = yes }', 'create_wargoal = { type = topple_government target = var:global.zin_watch_killer }'),
          L('if', 'limit = { is_ai = no }', `country_event = { id = ${NS}.32 }`)))));
  E('zin_watch_reveal_on_deliverer',
    '# When the Deliverer is revealed (zin_afrit_revealed), a realm that sold him the heir is known for it, and a killing done in the',
    '# Deliverer\'s hands is Bloodguilt.',
    L('if', 'limit = { has_global_flag = zin_afrit_revealed NOT = { has_global_flag = zin_watch_deliverer_secret_out } }',
      'set_global_flag = zin_watch_deliverer_secret_out',
      L('for_each_scope_loop', 'array = global.zin_watchers', L('if', 'limit = { has_country_flag = zin_watch_sold_to_deliverer }', 'add_ideas = zin_watch_sold_the_heir')),
      L('if', 'limit = { has_global_flag = zin_einar_lost has_variable = global.zin_watch_killer }', 'zin_watch_bloodguilt_known = yes')));

  // ============================================================================================ decisions
  const awake = 'has_global_flag = zin_einar_awake';
  const trail = tt('zin_watch_tt_has_trail', 'zin_watch_has_trail = yes');
  const fresh = tt('zin_watch_tt_fresh', 'zin_watch_trail_is_fresh = yes');
  const mark = tt('zin_watch_tt_mark', 'zin_watch_can_strike = yes');
  const markHigh = tt('zin_watch_tt_mark_high', `NOT = { check_variable = { zin_watch_mark < ${k('mark_high')} } }`);
  const open = tt('zin_watch_tt_road_open', 'zin_watch_can_act = yes');
  const notHost = tt('zin_watch_tt_not_host', L('NOT', 'zin_einar_is_host = yes'));
  const captor = tt('zin_watch_tt_is_captor', 'zin_watch_is_captor = yes');
  const ai = (base, ...mods) => L('ai_will_do', `base = ${base}`, ...mods);
  const D = (cat, id, { visible = [], available = [], cost, extra = [], effect, ai: aiBlock, target }) => ({ cat, id, body: [
    'allowed = { always = yes }', ...(target ?? []), L('visible', awake, ...visible), L('available', ...available),
    ...(cost !== undefined ? [`cost = ${cost}`] : []), ...extra, L('complete_effect', ...effect), aiBlock ?? ai(0)] });
  const strike = (id, kind, extra) => D('zin_watch_strike', id, { visible: ['zin_watch_in_watch = yes', 'zin_watch_has_trail = yes', 'NOT = { zin_einar_is_host = yes }', ...(extra.visible ?? [])],
    available: [open, trail, fresh, notHost, kind === 2 ? markHigh : mark, tt('zin_watch_tt_in_reach', 'zin_watch_in_reach = yes'), ...(extra.available ?? [])], cost: extra.cost, extra: extra.extra ?? [],
    effect: ['custom_effect_tooltip = zin_watch_tt_strike', ...(extra.pay ?? []), hid(`set_temp_variable = { zin_arg_kind = ${kind} }`, 'zin_watch_resolve_strike = yes')], ai: ai(extra.ai) });
  const decisions = [
    D('zin_watch_strike', 'zin_watch_shadow', { visible: ['zin_watch_in_watch = yes', 'zin_watch_has_trail = yes', 'NOT = { zin_einar_is_host = yes }', 'zin_watch_no_agents = yes'], available: [open, trail, notHost], cost: X.shadow_cost, extra: ['days_re_enable = 14'],
      effect: ['custom_effect_tooltip = zin_watch_tt_shadow', hid('zin_watch_shadow = yes')], ai: ai(A.shadow) }),
    strike('zin_watch_ambush', KINDS.ambush, { visible: ['check_variable = { global.zin_einar_stage < 9 }'], available: [tt('zin_watch_tt_strike_allowed', 'check_variable = { global.zin_einar_stage < 9 }'), tt('zin_watch_tt_command', `command_power > ${X.ambush_command - 1}`)],
      pay: [`add_command_power = -${X.ambush_command}`], ai: A.ambush }),
    strike('zin_watch_knives', KINDS.knives, { visible: ['zin_watch_no_agents = yes'], available: [tt('zin_watch_tt_lethal_allowed', 'zin_watch_lethal_allowed = yes')], cost: X.knives_cost, ai: A.knives }),
    strike('zin_watch_snatch', KINDS.snatch, { visible: ['check_variable = { global.zin_einar_stage < 9 }'], available: [tt('zin_watch_tt_strike_allowed', 'check_variable = { global.zin_einar_stage < 9 }'), tt('zin_watch_tt_capture_allowed', 'zin_watch_capture_allowed = yes'), tt('zin_watch_tt_prison', 'zin_watch_has_prison = yes'), tt('zin_watch_tt_command', `command_power > ${X.snatch_command - 1}`)],
      cost: X.snatch_cost, pay: [`add_command_power = -${X.snatch_command}`], ai: A.snatch }),
    D('zin_watch_captive', 'zin_watch_hold_him', { target: ['target_array = global.zin_watch_friends', L('target_trigger', 'FROM = { NOT = { tag = ROOT } }')], visible: ['zin_watch_is_captor = yes'], available: [captor, tt('zin_watch_tt_not_kept', L('NOT', 'has_global_flag = zin_watch_kept'))], extra: ['days_re_enable = 90'],
      effect: ['custom_effect_tooltip = zin_watch_tt_hold', hid(L('FROM', `country_event = { id = ${NS}.24 }`))], ai: ai(A.demand) }),
    D('zin_watch_captive', 'zin_watch_ask_ransom', { target: ['target_array = global.zin_watch_friends', L('target_trigger', 'FROM = { NOT = { tag = ROOT } }')], visible: ['zin_watch_is_captor = yes'], available: [captor, tt('zin_watch_tt_not_kept', L('NOT', 'has_global_flag = zin_watch_kept'))], extra: ['days_re_enable = 60'],
      effect: ['custom_effect_tooltip = zin_watch_tt_ransom', hid(L('FROM', `country_event = { id = ${NS}.25 }`))], ai: ai(A.ransom_ask) }),
    D('zin_watch_captive', 'zin_watch_hand_over', { visible: ['zin_watch_is_captor = yes', `NOT = { tag = ${TAG.worshipdom} }`], available: [captor, tt('zin_watch_tt_deliverer_exists', `${TAG.worshipdom} = { exists = yes }`, L('NOT', `tag = ${TAG.worshipdom}`)), tt('zin_watch_tt_not_kept', L('NOT', 'has_global_flag = zin_watch_kept'))],
      effect: ['custom_effect_tooltip = zin_watch_tt_hand_over', 'add_ideas = zin_watch_deliverers_favour',
        hid('set_country_flag = zin_watch_sold_to_deliverer', 'clr_country_flag = zin_watch_is_captor_flag', `${TAG.worshipdom} = { set_variable = { global.zin_watch_captor = THIS } set_country_flag = zin_watch_is_captor_flag }`,
          'set_global_flag = zin_watch_held_by_deliverer', 'set_variable = { global.zin_watch_palace_until = global.zin_einar_clock }', `add_to_variable = { global.zin_watch_palace_until = ${k('palace_window')} }`)], ai: ai(A.hand_over) }),
    D('zin_watch_captive', 'zin_watch_honour', { visible: ['zin_watch_is_captor = yes', 'NOT = { has_global_flag = zin_watch_kept }'], available: [captor, tt('zin_watch_tt_before_naming', L('NOT', 'has_global_flag = zin_einar_named'))], cost: X.honour_cost, extra: ['days_re_enable = 30'],
      effect: ['custom_effect_tooltip = zin_watch_tt_honour', hid(`add_to_variable = { zin_watch_bond = ${k('bond_gain')} }`)], ai: ai(A.honour) }),
    D('zin_watch_captive', 'zin_watch_turn', { visible: ['zin_watch_is_captor = yes', 'NOT = { has_global_flag = zin_watch_kept }'], available: [captor, tt('zin_watch_tt_before_naming', L('NOT', 'has_global_flag = zin_einar_named')), tt('zin_watch_tt_bond', `NOT = { check_variable = { zin_watch_bond < ${k('turn_bond')} } }`)],
      effect: ['custom_effect_tooltip = zin_watch_tt_turn', hid('set_global_flag = zin_watch_kept', 'set_variable = { global.zin_watch_seekers_at = global.zin_einar_clock }', `add_to_variable = { global.zin_watch_seekers_at = ${k('kept_seek_days')} }`,
        'set_temp_variable = { zin_arg_role = 2 }', 'zin_einar_set_host = yes', `country_event = { id = ${NS}.34 }`)], ai: ai(A.turn) }),
    D('zin_watch_captive', 'zin_watch_kill_quietly', { visible: ['zin_watch_is_captor = yes', 'NOT = { has_global_flag = zin_watch_kept }'], available: [captor, tt('zin_watch_tt_lethal_allowed', 'zin_watch_lethal_allowed = yes')],
      effect: ['custom_effect_tooltip = zin_watch_tt_kill', hid('set_temp_variable = { zin_arg_value = 0 }', 'zin_watch_slay = yes')], ai: ai(A.kill_quiet) }),
    D('zin_watch_captive', 'zin_watch_kill_openly', { visible: ['zin_watch_is_captor = yes', 'NOT = { has_global_flag = zin_watch_kept }'], available: [captor, tt('zin_watch_tt_lethal_allowed', 'zin_watch_lethal_allowed = yes')],
      effect: ['custom_effect_tooltip = zin_watch_tt_kill', hid('set_temp_variable = { zin_arg_value = 1 }', 'zin_watch_slay = yes')], ai: ai(A.kill_open) }),
    D('zin_watch_captive', 'zin_watch_rescue', { visible: ['has_global_flag = zin_watch_captive', 'NOT = { zin_watch_is_captor = yes }', 'zin_watch_has_trail = yes'],
      available: [tt('zin_watch_tt_captive', 'has_global_flag = zin_watch_captive', L('NOT', 'zin_watch_is_captor = yes')), trail, tt('zin_watch_tt_reach_prison', 'zin_watch_reach_prison = yes'), tt('zin_watch_tt_command', `command_power > ${X.rescue_command - 1}`), `has_manpower > ${X.rescue_manpower - 1}`],
      extra: ['days_re_enable = 60'],
      effect: ['custom_effect_tooltip = zin_watch_tt_rescue', `add_command_power = -${X.rescue_command}`,
        hid(`set_temp_variable = { zin_watch_chance = ${k('rescue_base')} }`, 'set_temp_variable = { zin_watch_means = num_divisions }', `divide_temp_variable = { zin_watch_means = ${k('rescue_army_div')} }`, 'add_to_temp_variable = { zin_watch_chance = zin_watch_means }',
          'set_temp_variable = { zin_watch_roll = random }', 'multiply_temp_variable = { zin_watch_roll = 100 }',
          L('if', 'limit = { check_variable = { zin_watch_roll < zin_watch_chance } }', 'zin_watch_add_oath_mark = yes', 'zin_watch_free = yes', `country_event = { id = ${NS}.29 }`),
          L('else', `add_manpower = -${X.rescue_manpower}`, `country_event = { id = ${NS}.30 }`))], ai: ai(A.rescue) }),
    D('zin_watch_captive', 'zin_watch_raise_banner', { visible: ['has_global_flag = zin_einar_lost', 'NOT = { has_global_flag = zin_watch_banner_raised }'],
      available: [tt('zin_watch_tt_heir_lost', 'has_global_flag = zin_einar_lost'), tt('zin_watch_tt_banner_free', L('NOT', 'has_global_flag = zin_watch_banner_raised')),
        tt('zin_watch_tt_first_friend', `NOT = { check_variable = { zin_einar_regard < ${k('banner_regard')} } }`), L('NOT', 'is_in_array = { array = global.zin_watch_strikers value = THIS }')],
      cost: X.banner_cost,
      effect: ['custom_effect_tooltip = zin_watch_tt_banner', 'add_ideas = zin_watch_banner_without_a_king',
        hid('set_global_flag = zin_watch_banner_raised', 'set_variable = { global.zin_watch_banner_by = THIS }',
          L('if', 'limit = { NOT = { is_faction_leader = yes } }', 'create_faction = zin_watch_banner_faction'),
          L('for_each_scope_loop', 'array = global.zin_watch_friends', L('if', 'limit = { NOT = { tag = ROOT } }', `country_event = { id = ${NS}.33 }`)))], ai: ai(A.banner) }),
  ];
  return { triggers, effects, decisions };
}
