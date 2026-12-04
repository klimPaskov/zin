// ZIN mechanic module: the Stranger's Road, the watch on Einar (docs/specs/04_mechanics/einar_watch.md, owner decision K131; build plan
// docs/plans/einar_watch/tranches.md). Tranche T1, sight: realms enter the watch, hold Clarity through threads, receive tidings late, and
// drop out when contact is lost. Each realm keeps its own picture (the believed leg and place and the day of the tidings); nothing is shared.
//
// Driving (no world-wide pulse): the journey's own seven-day pulse calls zin_watch_pulse, which walks only global.zin_watchers; every move
// of the heir (zin_einar_set_host, zin_einar_clear_host, zin_einar_advance_stage) calls zin_watch_new_leg, which stamps the true leg and
// sends tidings to each watcher as a delayed hidden event (zin_watch.1). The two tales are one-shot news to the lands near his road.
//
//   const result = await buildEinarWatch(staged, { countries });
//
// ctx.countries   the roster (countries named in the data resolve to tags)
// ctx.watchData   optional replacement of tools/content/data/mech_watch.json (negative tests)
//
// Returns { counts, definitions, files, localisation, constants, tags }.
import { HEADER, L, render, fileText, comment, readJson, makeRoster, Loc, eventLines } from '../lib/mech_journey_lib.mjs';
import { cw, raw, assertModifiers } from '../lib/core.mjs';
import { watchAidBendFair } from './mech_einar_watch_t3.mjs';
import { watchStrikeCaptive, RESULTS } from './mech_einar_watch_t4.mjs';
import { watchOperations } from './mech_einar_watch_t4b.mjs';

export const NS = 'zin_watch';
export const ARRAY = 'global.zin_watchers';
export const DLC_NET = 'La Resistance';

export function watchScripts({ data, TAG }) {
  const C = data.constants;
  const K = k => { if (!(k in C)) throw new Error(`Unknown watch constant ${k}`); return `constant:zin_watch.${k}`; };
  const used = new Set();
  const k = name => { used.add(name); return K(name); };
  const triggers = [], effects = [];
  const T = (name, ...body) => triggers.push({ name, body });
  const E = (name, ...body) => effects.push({ name, body });
  const tt = (key, ...cond) => L('custom_trigger_tooltip', `tooltip = ${key}`, ...cond);
  const awake = 'has_global_flag = zin_einar_awake';
  const tick = 'add_to_variable = { zin_watch_ui_tick = 1 }';
  const fire = (id, days) => `country_event = { id = ${NS}.${id}${days !== undefined ? ` days = ${days}` : ''} }`;
  const metaFire = (id, daysVar) => L('meta_effect', `text = { country_event = { id = ${NS}.${id} days = [D] } }`, `D = "[?${daysVar}]"`);

  // ============================================================================================ triggers
  T('zin_watch_in_watch', `is_in_array = { array = ${ARRAY} value = THIS }`);
  // K133: the Hidden Council (the Worshipdom's hidden masters) is no watcher before the naming; after it, its Houses follow him closely.
  T('zin_watch_council_barred', `tag = ${TAG.worshipdom}`, 'NOT = { has_global_flag = zin_einar_named }');
  T('zin_watch_council_sees_him', `${TAG.worshipdom} = { exists = yes zin_watch_in_watch = yes zin_watch_has_trail = yes }`);
  T('zin_watch_has_whisper', 'zin_watch_in_watch = yes', 'check_variable = { zin_watch_clarity > 0 }');
  T('zin_watch_has_trail', 'zin_watch_in_watch = yes', `NOT = { check_variable = { zin_watch_clarity < ${k('trail_line')} } }`);
  T('zin_watch_knows_name_trigger', 'has_country_flag = zin_watch_knows_name');
  // K133: the threads that put someone near him; without one, sight stops below the Trail line (spies are how the distant follow him).
  T('zin_watch_follows_close', L('OR', ...['hearth', 'border', 'net', 'listeners', 'house', 'envoy'].map(x => `has_country_flag = zin_watch_thread_${x}`)));
  T('zin_watch_road_open', 'NOT = { has_global_flag = zin_watch_captive }', 'NOT = { has_global_flag = zin_einar_lost }');
  T('zin_watch_near_host', 'zin_einar_has_host = yes', 'NOT = { zin_einar_is_host = yes }', 'any_neighbor_country = { zin_einar_is_host = yes }');
  T('zin_watch_is_seer', L('OR', ...data.seers.map(s => `tag = ${TAG[s]}`)));
  // Glo is a crystal of a New God's power: once he bears it, far-sight that reaches for him finds only light (spec, Why Glo blinds the seers).
  T('zin_watch_seers_blinded', 'check_variable = { global.zin_glo_state = 1 }', 'has_global_flag = zin_glo_with_einar');
  // The Net thread: the realm's own web of agents in the land that keeps him. The engine's network_strength names its target by tag, so the
  // host's tag is pasted in (meta_trigger); the threshold is the constant's value, written by the builder because the field takes a number.
  T('zin_watch_net_live', `has_dlc = "${DLC_NET}"`, 'zin_einar_has_host = yes', 'NOT = { zin_einar_is_host = yes }',
    L('meta_trigger', `text = { network_strength = { target = [H] value > ${C.net_line} } }`, 'H = "[global.zin_einar_host.GetTag]"'));
  used.add('net_line');
  T('zin_watch_listeners_live', 'has_country_flag = zin_watch_listeners', 'zin_einar_has_host = yes', 'check_variable = { zin_watch_listeners_on = global.zin_einar_host }');
  // Border strength: riders on a shared border, or an escort lent for this leg (T3).
  T('zin_watch_border_live', L('OR', L('AND', 'has_country_flag = zin_watch_riders_out', 'zin_watch_near_host = yes'), 'has_country_flag = zin_watch_escort_riding'));

  // ============================================================================================ joining and leaving
  E('zin_watch_join',
    '# The scope enters the watch (never the Hidden Council before the naming, K133). A full array admits no new AI watcher; a human is always admitted (spec, Feasibility notes: the fallback for',
    '# find_lowest_in_array, which compares the array\'s own elements and so cannot pick the weakest watcher).',
    L('if', 'limit = { NOT = { zin_watch_in_watch = yes } NOT = { zin_watch_council_barred = yes } }',
      L('if', `limit = { OR = { is_ai = no check_variable = { ${ARRAY}^num < ${k('watchers_cap')} } } }`,
        `add_to_array = { array = ${ARRAY} value = THIS }`,
        L('if', `limit = { check_variable = { zin_watch_clarity < ${k('clarity_join')} } }`, `set_variable = { zin_watch_clarity = ${k('clarity_join')} }`),
        'set_variable = { zin_watch_seen_day = global.zin_einar_clock }',
        tick)));
  E('zin_watch_gain_trail', '# K134: the scope learns where he walks (a sold crossing, a grave-shore that saw him): it joins the watch and holds at least the Trail.',
    'zin_watch_join = yes', L('if', `limit = { zin_watch_in_watch = yes check_variable = { zin_watch_clarity < ${k('trail_line')} } }`, `set_variable = { zin_watch_clarity = ${k('trail_line')} }`, 'zin_watch_receive_now = yes'));
  E('zin_watch_leave',
    '# The scope drops out of the watch: its threads are cut and its picture fades to nothing. The Name, once known, stays known.',
    `remove_from_array = { array = ${ARRAY} value = THIS }`,
    'set_variable = { zin_watch_clarity = 0 }',
    ...data.threads.map(t => `clr_country_flag = zin_watch_thread_${t.key}`),
    'clr_country_flag = zin_watch_riders_out',
    tick,
    L('if', 'limit = { exists = yes is_ai = no }', fire(6)));

  // ============================================================================================ threads
  const threadLive = {
    hearth: 'zin_einar_is_host = yes',
    envoy: 'has_country_flag = zin_watch_envoy_aboard',
    net: 'zin_watch_net_live = yes',
    house: 'has_country_flag = zin_watch_house_open',
    listeners: 'zin_watch_listeners_live = yes',
    border: 'zin_watch_border_live = yes',
  };
  E('zin_watch_recompute_threads',
    '# The scope is a watcher. Sets one flag per live thread, zin_watch_gain (the strongest live thread\'s gain) and zin_watch_delay (the',
    '# shortest delay of a live thread; -1 with no live thread). The seer is rolled in zin_watch_tend, not here.',
    'set_variable = { zin_watch_gain = 0 }', 'set_variable = { zin_watch_delay = -1 }',
    ...data.threads.filter(t => t.key !== 'seer').map(t => L('if', `limit = { ${threadLive[t.key]} }`,
      `set_country_flag = zin_watch_thread_${t.key}`,
      L('if', `limit = { check_variable = { zin_watch_gain < ${k(t.gain)} } }`, `set_variable = { zin_watch_gain = ${k(t.gain)} }`),
      t.delay === null ? L('if', 'limit = { always = yes }', 'set_variable = { zin_watch_delay = 0 }', `set_variable = { zin_watch_delay_source = ${data.threads.indexOf(t) + 1} }`)
        : L('if', `limit = { OR = { check_variable = { zin_watch_delay < 0 } check_variable = { zin_watch_delay > ${k(t.delay)} } } }`, `set_variable = { zin_watch_delay = ${k(t.delay)} }`, `set_variable = { zin_watch_delay_source = ${data.threads.indexOf(t) + 1} }`))),
    ...data.threads.filter(t => t.key !== 'seer').map(t => L('if', `limit = { NOT = { ${threadLive[t.key]} } }`, `clr_country_flag = zin_watch_thread_${t.key}`)));
  used.add('gain_seer');

  // ============================================================================================ the stops of the map (K133)
  const firstStop = stage => (data.stops.find(s => s.stage === stage) ?? data.stops[data.stops.length - 1]).id;
  const stopId = key => data.stops.find(s => s.key === key).id;
  E('zin_watch_stop_of_leg',
    '# Sets the temporary zin_arg_stop to the first stop of the stage in zin_arg_leg (for pictures that name a stage only: lies and ghost-trails).',
    ...[...new Set(data.stops.map(s => s.stage))].map((st, i) => L(i === 0 ? 'if' : 'else_if', `limit = { check_variable = { zin_arg_leg = ${st} } }`, `set_temp_variable = { zin_arg_stop = ${firstStop(st)} }`)),
    L('else', `set_temp_variable = { zin_arg_stop = ${firstStop(99)} }`));
  E('zin_watch_set_stop',
    '# K133: the stop of the map where he is now, from the stage, the host and the journey\'s flags (data.stops). Called when he moves.',
    'set_temp_variable = { zin_arg_leg = global.zin_einar_stage }', 'zin_watch_stop_of_leg = yes',
    L('if', 'limit = { check_variable = { global.zin_einar_stage = 2 } }',
      L('if', 'limit = { zin_einar_has_host = yes has_variable = global.zin_einar_ford_host check_variable = { global.zin_einar_host = global.zin_einar_ford_host } }', `set_temp_variable = { zin_arg_stop = ${stopId('winter_ford')} }`),
      L('else_if', `limit = { check_variable = { global.zin_watch_stop > ${stopId('bridge')} } }`, `set_temp_variable = { zin_arg_stop = ${stopId('bulligon')} }`)),
    L('if', 'limit = { check_variable = { global.zin_einar_stage = 4 } zin_einar_has_host = yes }', `set_temp_variable = { zin_arg_stop = ${stopId('wreck')} }`),
    L('if', 'limit = { check_variable = { global.zin_einar_stage = 7 } has_global_flag = zin_einar_ambush_done }', `set_temp_variable = { zin_arg_stop = ${stopId('yeldenne')} }`),
    L('if', 'limit = { check_variable = { global.zin_einar_stage = 8 } zin_einar_has_host = yes }',
      L('if', `limit = { var:global.zin_einar_host = { tag = ${TAG.magicalForest} } }`, `set_temp_variable = { zin_arg_stop = ${stopId('magical_lands')} }`),
      L('else_if', `limit = { var:global.zin_einar_host = { OR = { tag = ${TAG.mirolon} AND = { has_global_flag = zin_einar_s8_mirolon_fired has_variable = zin_realm_exile_court } } } }`, `set_temp_variable = { zin_arg_stop = ${stopId('mirolon')} }`)),
    '# K134: on the stage 8 road the road names the stop.',
    L('if', 'limit = { check_variable = { global.zin_einar_stage = 8 } has_variable = global.zin_einar_road_stop }', 'set_temp_variable = { zin_arg_stop = global.zin_einar_road_stop }'),
    'set_variable = { global.zin_watch_stop = zin_arg_stop }', 'set_temp_variable = { zin_arg_stop = 0 }',
    '# The place of the stop in the visit order (data.stops order): every later-on-the-road comparison reads it, since ids are stable keys.',
    ...data.stops.map((s, i) => L(i === 0 ? 'if' : 'else_if', `limit = { check_variable = { global.zin_watch_stop = ${s.id} } }`, `set_variable = { global.zin_watch_stop_order = ${s.order} }`)));

  // ============================================================================================ tidings
  E('zin_watch_push_tiding',
    '# The window keeps the last three tidings the scope received: the stage they named, the day they were stamped and their source',
    '# (zin_arg_source: 1 to 7 the threads in data order, 8 bought or shared, 9 asked after, 10 a rumour on the road).',
    'set_variable = { zin_watch_tid_leg_3 = zin_watch_tid_leg_2 }', 'set_variable = { zin_watch_tid_stop_3 = zin_watch_tid_stop_2 }', 'set_variable = { zin_watch_tid_day_3 = zin_watch_tid_day_2 }', 'set_variable = { zin_watch_tid_src_3 = zin_watch_tid_src_2 }',
    'set_variable = { zin_watch_tid_leg_2 = zin_watch_tid_leg_1 }', 'set_variable = { zin_watch_tid_stop_2 = zin_watch_tid_stop_1 }', 'set_variable = { zin_watch_tid_day_2 = zin_watch_tid_day_1 }', 'set_variable = { zin_watch_tid_src_2 = zin_watch_tid_src_1 }',
    'set_variable = { zin_watch_tid_leg_1 = zin_watch_seen_leg }', 'set_variable = { zin_watch_tid_stop_1 = zin_watch_seen_stop }', 'set_variable = { zin_watch_tid_day_1 = zin_watch_seen_day }', 'set_variable = { zin_watch_tid_src_1 = zin_arg_source }',
    'set_temp_variable = { zin_arg_source = 0 }');
  E('zin_watch_see_eyes',
    '# The scope has cause to think zin_arg_eyes watches him too (a trade at the Fair, a named striker, a known host). The list keeps the newest',
    `# entries, at most ${data.constants.eyes_cap}.`,
    L('if', 'limit = { NOT = { is_in_array = { array = zin_watch_eyes value = zin_arg_eyes } } NOT = { tag = zin_arg_eyes } }',
      'add_to_array = { array = zin_watch_eyes value = zin_arg_eyes }',
      L('if', `limit = { check_variable = { zin_watch_eyes^num > ${k('eyes_cap')} } }`, 'remove_from_array = { array = zin_watch_eyes index = 0 }'),
      'add_to_variable = { zin_watch_ui_tick = 1 }'));
  E('zin_watch_receive_now',
    '# The scope learns where he is today (his host, a glimpse of a seer).',
    'set_variable = { zin_watch_seen_leg = global.zin_watch_leg }', 'set_variable = { zin_watch_seen_place = global.zin_watch_place }', 'set_variable = { zin_watch_seen_stop = global.zin_watch_stop }',
    'set_variable = { zin_watch_seen_day = global.zin_einar_clock }', 'zin_watch_stamp_fresh = yes', 'zin_watch_true_news = yes',
    L('if', 'limit = { check_variable = { zin_arg_source = 0 } }', 'set_temp_variable = { zin_arg_source = 1 }'), 'zin_watch_push_tiding = yes', tick);
  E('zin_watch_post_tidings',
    '# zin_arg_days: tidings of where he is now set out for the scope and arrive that many days later (hidden event zin_watch.1). Only the',
    '# newest tidings on their way are kept; an older delivery that arrives first finds them not yet due and does nothing.',
    'set_variable = { zin_watch_pending_leg = global.zin_watch_leg }', 'set_variable = { zin_watch_pending_place = global.zin_watch_place }', 'set_variable = { zin_watch_pending_stop = global.zin_watch_stop }',
    'set_variable = { zin_watch_pending_day = global.zin_einar_clock }',
    'set_variable = { zin_watch_pending_due = global.zin_einar_clock }', 'add_to_variable = { zin_watch_pending_due = zin_arg_days }',
    'set_variable = { zin_watch_pending_src = zin_arg_source }', 'set_temp_variable = { zin_arg_source = 0 }',
    metaFire(1, 'zin_arg_days'),
    'set_temp_variable = { zin_arg_days = 0 }');
  E('zin_watch_receive_tidings',
    '# The scope is a watcher reached by delivery zin_watch.1: the newest tidings on their way become its picture once they are due.',
    '# Bought tidings may be a lie (T3): the watcher then believes it, and remembers the seller until true tidings set it right.',
    L('if', 'limit = { has_variable = zin_watch_pending_due NOT = { check_variable = { global.zin_einar_clock < zin_watch_pending_due } } }',
      'set_variable = { zin_watch_seen_leg = zin_watch_pending_leg }', 'set_variable = { zin_watch_seen_place = zin_watch_pending_place }', 'set_variable = { zin_watch_seen_stop = zin_watch_pending_stop }',
      'set_variable = { zin_watch_seen_day = zin_watch_pending_day }', 'clear_variable = zin_watch_pending_due', 'zin_watch_stamp_fresh = yes',
      'set_temp_variable = { zin_arg_source = zin_watch_pending_src }', 'zin_watch_push_tiding = yes',
      L('if', 'limit = { has_country_flag = zin_watch_pending_lie }', 'clr_country_flag = zin_watch_pending_lie', 'set_country_flag = zin_watch_on_ghost_trail', 'set_country_flag = zin_watch_bought_lie', 'set_variable = { zin_watch_lied_by = zin_watch_pending_by }'),
      L('else', 'zin_watch_true_news = yes'), tick));
  E('zin_watch_send_tidings',
    '# The scope is a watcher when he moves: its threads decide when the news reaches it (none: it hears nothing).',
    'zin_watch_recompute_threads = yes',
    L('if', 'limit = { check_variable = { zin_watch_delay = 0 } }', 'zin_watch_receive_now = yes'),
    L('else_if', 'limit = { check_variable = { zin_watch_delay > 0 } }', 'set_temp_variable = { zin_arg_days = zin_watch_delay }', 'set_temp_variable = { zin_arg_source = zin_watch_delay_source }', 'zin_watch_post_tidings = yes'),
    L('if', 'limit = { zin_einar_has_host = yes check_variable = { zin_watch_delay > -1 } }', 'set_temp_variable = { zin_arg_eyes = global.zin_einar_host }', 'zin_watch_see_eyes = yes'));

  // ============================================================================================ the name
  E('zin_watch_grant_name',
    '# The scope learns who he is: Einar, son of Ein, heir of Aen. A truth once known stays known.',
    L('if', 'limit = { has_global_flag = zin_einar_named NOT = { has_country_flag = zin_watch_knows_name } }', 'set_country_flag = zin_watch_knows_name', tick, L('if', 'limit = { is_ai = no }', fire(5))));

  // ============================================================================================ the pulse
  E('zin_watch_tend',
    '# The scope is a watcher at the journey pulse: threads, then Clarity rises with the strongest live thread or decays by the age of the',
    '# last tidings; the seers glimpse him now and then; a watcher at 0 is collected for leaving.',
    'zin_watch_recompute_threads = yes',
    L('if', 'limit = { has_country_flag = zin_watch_thread_hearth }', `set_variable = { zin_watch_clarity = ${k('clarity_max')} }`, 'zin_watch_receive_now = yes'),
    L('else_if', 'limit = { check_variable = { zin_watch_gain > 0 } }', 'add_to_variable = { zin_watch_clarity = zin_watch_gain }'),
    L('else',
      'set_temp_variable = { zin_watch_age = global.zin_einar_clock }', 'subtract_from_temp_variable = { zin_watch_age = zin_watch_seen_day }',
      `divide_temp_variable = { zin_watch_age = ${k('decay_age_days')} }`, 'round_temp_variable = zin_watch_age',
      `add_to_temp_variable = { zin_watch_age = ${k('decay_base')} }`, 'subtract_from_variable = { zin_watch_clarity = zin_watch_age }', tick),
    L('if', 'limit = { zin_watch_is_seer = yes NOT = { zin_watch_seers_blinded = yes } }',
      'set_temp_variable = { zin_watch_roll = random }', 'multiply_temp_variable = { zin_watch_roll = 100 }',
      L('if', `limit = { check_variable = { zin_watch_roll < ${k('seer_chance')} } }`,
        'set_country_flag = zin_watch_thread_seer', `add_to_variable = { zin_watch_clarity = ${k('gain_seer')} }`, 'set_temp_variable = { zin_arg_source = 7 }', 'zin_watch_receive_now = yes'),
      L('else', 'clr_country_flag = zin_watch_thread_seer')),
    L('if', 'limit = { zin_watch_seers_blinded = yes }', 'clr_country_flag = zin_watch_thread_seer'),
    `clamp_variable = { var = zin_watch_clarity min = 0 max = ${k('clarity_max')} }`,
    '# K133: a realm with no one near him (no hearth, border riders, web of agents, listeners, House or envoy) keeps only the Whisper.',
    L('if', 'limit = { NOT = { zin_watch_follows_close = yes } }', `clamp_variable = { var = zin_watch_clarity min = 0 max = ${k('distant_max')} }`),
    L('if', 'limit = { check_variable = { zin_watch_clarity < 1 } }', 'add_to_temp_array = { array = zin_watch_drop value = THIS }'));
  E('zin_watch_tell_tale',
    '# zin_arg_value: 1 or 2, the tale of his renown (news events zin_watch.3 and .4) reaches the realms of the land that keeps him and their',
    '# neighbours (the news reach rules of K61). Fires twice a game at most.',
    L('if', 'limit = { zin_einar_has_host = yes }',
      L('var:global.zin_einar_host',
        ...data.lands.map(land => L('if', `limit = { has_country_flag = zin_realm_land_${land} }`,
          L('every_country', `limit = { zin_hears_in_${land} = yes NOT = { zin_watch_in_watch = yes } }`,
            L('if', 'limit = { check_variable = { zin_arg_value = 1 } }', `news_event = { id = ${NS}.3 }`),
            L('else', `news_event = { id = ${NS}.4 }`)))))),
    'set_temp_variable = { zin_arg_value = 0 }');
  E('zin_watch_pulse',
    '# Called from the journey pulse (zin_einar_pulse), in the host\'s scope. Walks only the watchers array; no realm outside it is read.',
    L('if', `limit = { ${awake} }`,
      'clear_temp_array = zin_watch_drop',
      'zin_watch_captive_tick = yes', 'zin_watch_reveal_on_deliverer = yes', 'zin_following_pulse = yes',
      L('for_each_scope_loop', `array = ${ARRAY}`, 'zin_watch_tend = yes'),
      L('for_each_scope_loop', 'array = zin_watch_drop', 'zin_watch_leave = yes'),
      'clear_array = global.zin_watch_friends',
      L('for_each_scope_loop', `array = ${ARRAY}`, L('if', 'limit = { zin_einar_friend = yes }', 'add_to_array = { array = global.zin_watch_friends value = THIS }')),
      L('if', 'limit = { has_global_flag = zin_einar_named NOT = { has_global_flag = zin_watch_naming_told } }',
        'set_global_flag = zin_watch_naming_told',
        // The Nether knew since the First Age that an heir of Aen lives (K119); from the naming it knows whose name it is (K133).
        ...['galaElves', 'nether'].map(s => L('if', `limit = { ${TAG[s]} = { exists = yes } }`, L(TAG[s], 'zin_watch_grant_name = yes'))),
        L('if', 'limit = { zin_einar_has_host = yes }', L('var:global.zin_einar_host', 'zin_watch_grant_name = yes')),
        L('for_each_scope_loop', `array = ${ARRAY}`, L('if', 'limit = { zin_einar_friend = yes }', 'zin_watch_grant_name = yes')),
        // K133: from the naming the Council's spies know where he walks (owner: "but only after lerion"); its Houses are its net.
        L('if', `limit = { ${TAG.worshipdom} = { exists = yes } }`, L(TAG.worshipdom, 'zin_watch_join = yes', 'set_country_flag = zin_watch_house_open',
          `set_variable = { zin_watch_clarity = ${k('council_clarity')} }`, 'set_temp_variable = { zin_arg_source = 4 }', 'zin_watch_receive_now = yes'))),
      L('if', `limit = { check_variable = { global.zin_einar_renown > ${k('tale_renown_1')} } NOT = { has_global_flag = zin_watch_tale_1 } }`,
        'set_global_flag = zin_watch_tale_1', 'set_temp_variable = { zin_arg_value = 1 }', 'zin_watch_tell_tale = yes'),
      L('if', `limit = { check_variable = { global.zin_einar_renown > ${k('tale_renown_2')} } NOT = { has_global_flag = zin_watch_tale_2 } }`,
        'set_global_flag = zin_watch_tale_2', 'set_temp_variable = { zin_arg_value = 2 }', 'zin_watch_tell_tale = yes')));

  // ============================================================================================ a new leg
  E('zin_watch_new_leg',
    '# Called whenever he moves (a new host, a stage begins, he takes ship). Stamps the true leg and place, rebuilds the road (his host and',
    '# its neighbours), admits the host, sends tidings to every watcher, and offers riders to the neighbours that do not watch yet.',
    L('if', `limit = { ${awake} }`,
      'set_variable = { global.zin_watch_leg = global.zin_einar_stage }', 'zin_watch_set_stop = yes', 'zin_company_check_partings = yes',
      'set_variable = { global.zin_watch_place = 0 }',
      L('if', 'limit = { zin_einar_has_host = yes }', L('var:global.zin_einar_host', L('capital_scope', 'set_variable = { global.zin_watch_place = THIS }'))),
      '# K134: a road leg may name the place shown instead of the capital of the host (Cowl Strand, while the host is the Leren ship).',
      L('if', 'limit = { has_variable = global.zin_einar_road_place }', 'set_variable = { global.zin_watch_place = global.zin_einar_road_place }'),
      'set_variable = { global.zin_watch_leg_day = global.zin_einar_clock }',
      'zin_watch_leg_reset = yes',
      'clear_array = global.zin_watch_road',
      L('if', 'limit = { zin_einar_has_host = yes }',
        L('var:global.zin_einar_host',
          'add_to_array = { array = global.zin_watch_road value = THIS }',
          L('every_neighbor_country', 'add_to_array = { array = global.zin_watch_road value = THIS }'),
          'zin_watch_join = yes',
          L('if', 'limit = { check_variable = { global.zin_einar_stage > 7 } }', 'zin_watch_grant_name = yes'))),
      L('for_each_scope_loop', `array = ${ARRAY}`, 'zin_watch_send_tidings = yes'),
      L('if', 'limit = { zin_einar_has_host = yes zin_watch_road_open = yes }',
        L('var:global.zin_einar_host',
          L('every_neighbor_country', 'limit = { exists = yes NOT = { zin_watch_in_watch = yes } NOT = { check_variable = { zin_watch_riders_offered = global.zin_watch_leg } } }',
            'set_variable = { zin_watch_riders_offered = global.zin_watch_leg }', fire(2)))),
      '# K138: after the naming, a move may bring the hunters (mech_einar_hunt.mjs).',
      'zin_einar_hunt_on_leg = yes'));

  const t3 = watchAidBendFair({ data, TAG, k });
  const t4 = watchStrikeCaptive({ data, TAG, k });
  const ops = watchOperations({ data, k, dlc: DLC_NET });
  triggers.push(...t3.triggers, ...t4.triggers, ...ops.triggers); effects.push(...t3.effects, ...t4.effects, ...ops.effects);
  return { triggers, effects, used, decisions: [...t3.decisions, ...t4.decisions], ops };
}

export async function buildEinarWatch(staged, ctx = {}) {
  const data = ctx.watchData ?? await readJson('mech_watch.json');
  const roster = makeRoster(ctx.countries);
  const TAG = Object.fromEntries(Object.entries(data.countries).map(([key, name]) => [key, roster.tag(name)]));
  const C = data.constants;
  const loc = new Loc('zin_watch');
  const files = [];
  const put = (rel, text) => { staged.text(rel, text); files.push(rel); };
  const defs = { events: [], effects: [], triggers: [], decisions: [], categories: [], sprites: [] };

  const S = watchScripts({ data, TAG });
  // every constant of the table is read by a script (T1 reserves none; later tranches add their own)
  const reserved = new Set(['ask_cost', 'listeners_cost', 'listeners_days', 'riders_ai_base', 'riders_ai_friend', 'riders_ai_heard_factor', 'riders_ai_decline', 'ask_ai_base', 'listeners_ai_base', 'delay_ask', 'prison_army', 'ransom_oath', 'banner_regard']);
  const unused = Object.keys(C).filter(key => !S.used.has(key) && !reserved.has(key));
  if (unused.length) throw new Error(`Watch constants no script reads: ${unused.join(', ')}`);

  put('common/script_constants/zin_watch.txt', `${HEADER}\n# Tuning of the watch on Einar (tools/content/data/mech_watch.json).\nzin_watch = {\n\tschema = {\n\t\tany_key = yes\n\t\tdata = int\n\t}\n\n${Object.entries(C).map(([key, v]) => `\t${key} = ${v}`).join('\n')}\n}\n`);
  put('common/scripted_triggers/zin_watch.txt', fileText(comment('Triggers of the watch on Einar (the Stranger\'s Road).'), ...S.triggers.map(d => render(L(d.name, ...d.body)))));
  put('common/scripted_effects/zin_watch.txt', fileText(comment('Effects of the watch on Einar. Arguments are temporary variables zin_arg_<name> set just before the call.'), ...S.effects.map(d => render(L(d.name, ...d.body)))));
  defs.triggers.push(...S.triggers.map(t => t.name)); defs.effects.push(...S.effects.map(e => e.name));

  // ---------------------------------------------------------------------------------------------- scripted localisation
  const stk = data.loc;
  for (const [key, v] of Object.entries(stk)) loc.add(key, v);
  // The byname ladder (K133 addendum D) and its sentence-start and title forms: a form the data does not give is the mid-sentence name with
  // its first letter raised (start) or as it stands (title, since the public bynames are already capitalised).
  const BYNAMES = [
    ['OR = { has_country_flag = zin_watch_knows_name zin_chr_heir_known = yes }', 'zin_loc_einar_named'],
    ['check_variable = { global.zin_einar_stage < 9 } OR = { has_country_flag = zin_einar_denounced_him has_country_flag = zin_aenor_einar_denounced }', 'zin_loc_einar_impostor'],
    ['has_variable = global.zin_einar_ice_host var:global.zin_einar_ice_host = { tag = PREV }', 'zin_loc_einar_herd'],
    ['has_country_flag = zin_einar_stood_in_water', 'zin_loc_einar_water'],
    ['OR = { has_country_flag = zin_region_islands_of_the_south has_country_flag = zin_region_lands_of_the_sun } check_variable = { global.zin_einar_stage > 3 } check_variable = { global.zin_einar_stage < 6 }', 'zin_loc_einar_sea_hush'],
    ['check_variable = { global.zin_einar_stage > 6 }', 'zin_loc_einar_bearer'],
    ['has_global_flag = zin_einar_war_king', 'zin_loc_einar_war_king'],
    [null, 'zin_loc_einar_stranger']];
  for (const [, key] of BYNAMES) {
    const mid = stk[key];
    if (typeof mid !== 'string') throw new Error(`byname ${key} has no text in mech_watch.json loc`);
    if (!(`${key}_start` in stk)) loc.add(`${key}_start`, mid[0].toUpperCase() + mid.slice(1));
    if (!(`${key}_title` in stk)) loc.add(`${key}_title`, mid);
  }
  const clarityText = [
    ['check_variable = { zin_watch_clarity < 1 }', 'zin_watch_clarity_none'],
    [`check_variable = { zin_watch_clarity < ${C.trail_line} }`, 'zin_watch_clarity_whisper'],
    [`check_variable = { zin_watch_clarity < ${C.clarity_max} }`, 'zin_watch_clarity_trail'],
    [null, 'zin_watch_clarity_certain']];
  const legText = [...data.legs.map(l => [`check_variable = { zin_watch_seen_leg = ${l.stage} }`, `zin_watch_leg_${l.stage}`]), [null, 'zin_watch_leg_unknown']];
  const defined = (name, rows) => L('defined_text', `name = ${name}`, ...rows.map(([cond, key]) => L('text', ...(cond ? [L('trigger', cond)] : []), `localization_key = ${key}`)));
  put('common/scripted_localisation/zin_watch.txt', fileText(
    comment('K133 addendum D, the ladder of bynames: Einar only for a viewer who holds the Name (after the naming); the Impostor for a realm that\ndenounced him, until he returns; the herd name for the ice host\'s own people; the Man Who Stood in the Water for the ford folk; the Sea-Hush\nin the southern isles and the Lands of the Sun while he is among them; then the public bynames: the Bearer of the Green Light from Yeldenne,\nthe King Without a House from the West; else the Man from the Ice.'),
    // Three forms of one byname ladder: zin_loc_einar mid-sentence ("the man from the ice"), zin_loc_einar_start at the start of a sentence or
    // a heading ("The man from the ice"), zin_loc_einar_title inside a window title ("the Man from the Ice"; design system §2.1, title case).
    ...['', '_start', '_title'].map(form => render(defined(`zin_loc_einar${form}`, BYNAMES.map(([cond, key]) => [cond, `${key}${form}`])))),
    render(defined('zin_watch_clarity_text', clarityText)),
    render(defined('zin_watch_seen_leg_text', legText)),
    render(defined('zin_watch_strike_news_text', [['check_variable = { global.zin_watch_last_result = 3 }', 'zin_watch_strike_wounded'], ['check_variable = { global.zin_watch_last_result = 5 }', 'zin_watch_strike_taken'], ['check_variable = { global.zin_watch_last_result = 6 }', 'zin_watch_strike_slain'], [null, 'zin_watch_strike_failed']]))));

  // ---------------------------------------------------------------------------------------------- events
  const ev = { ...data.events }, events = [];
  const addEvent = e => { events.push(e); defs.events.push(`${NS}.${e.id}`); };
  const textOf = (id, extra = {}) => { const t = ev[id]; loc.add(`${NS}.${id}.t`, t.title); loc.add(`${NS}.${id}.d`, t.desc); for (const [o, v] of Object.entries(t.options)) loc.add(`${NS}.${id}.${o}`, v); return { title: `${NS}.${id}.t`, desc: `${NS}.${id}.d`, picture: `GFX_zin_evt_${t.picture}`, ...extra }; };
  addEvent({ id: 1, hidden: true, immediate: ['zin_watch_receive_tidings = yes'] });
  addEvent({ id: 2, ...textOf(2), trigger: [L('NOT', 'zin_watch_in_watch = yes'), 'zin_einar_has_host = yes'], options: [
    { name: `${NS}.2.a`, tooltip: 'zin_watch_tt_riders', effects: [L('hidden_effect', 'zin_watch_join = yes', 'set_country_flag = zin_watch_riders_out', 'zin_watch_send_tidings = yes')],
      ai: ['base = ' + C.riders_ai_base, L('modifier', `add = ${C.riders_ai_friend}`, 'zin_einar_friend = yes'), L('modifier', `factor = ${C.riders_ai_heard_factor}`, 'has_country_flag = zin_watch_heard_tale')] },
    { name: `${NS}.2.b`, ai: C.riders_ai_decline }] });
  addEvent({ id: 3, kind: 'news', ...textOf(3), options: [{ name: `${NS}.3.a`, effects: ['set_country_flag = zin_watch_heard_tale'] }] });
  addEvent({ id: 4, kind: 'news', ...textOf(4), options: [{ name: `${NS}.4.a`, effects: ['set_country_flag = zin_watch_heard_tale'] }] });
  addEvent({ id: 5, ...textOf(5), options: [{ name: `${NS}.5.a` }] });
  addEvent({ id: 6, ...textOf(6), options: [{ name: `${NS}.6.a` }] });
  // T3: the Whisper-Fair and false trails (events 10 to 13); their text is in data.t3.events.
  for (const [id, e] of Object.entries(data.t3.events)) if (e.desc && id !== '14') ev[id] = e;
  const XL = data.literals, XA = XL.ai;
  { // the Fair (spec): the seller names the ask (zin_watch.14), the buyer accepts or refuses (zin_watch.10, one text per ask)
    const e10 = data.t3.events['10'], e14 = data.t3.events['14'];
    loc.add(`${NS}.10.t`, e10.title); for (const [a, d] of Object.entries(e10.descs)) loc.add(`${NS}.10.d_${a}`, d); for (const [o, v] of Object.entries(e10.options)) loc.add(`${NS}.10.${o}`, v);
    const ask = n => `check_variable = { zin_watch_offer_ask = ${n} }`;
    addEvent({ id: 10, title: `${NS}.10.t`, desc: ['word', 'arms', 'coin'].map((a, n) => ({ trigger: [ask(n + 1)], key: `${NS}.10.d_${a}` })), picture: `GFX_zin_evt_${e10.picture}`, options: [
      { name: `${NS}.10.a`, trigger: [L('OR', L('NOT', ask(2)), `has_equipment = { zin_arms_equipment > ${XL.goods_arms - 1} }`)], effects: [
        L('if', `limit = { ${ask(1)} }`, L('var:zin_watch_offer_by', 'add_to_array = { array = zin_watch_debtors value = PREV }'), L('var:zin_watch_offer_by', 'reverse_add_opinion_modifier = { target = PREV modifier = zin_watch_bond }')),
        L('if', `limit = { ${ask(2)} }`, `add_equipment_to_stockpile = { type = zin_arms_equipment amount = -${XL.goods_arms} }`, L('var:zin_watch_offer_by', `add_equipment_to_stockpile = { type = zin_arms_equipment amount = ${XL.goods_arms} }`)),
        L('if', `limit = { ${ask(3)} }`, `add_timed_idea = { idea = zin_watch_purse_strain days = ${XL.coin_strain_days} }`, L('var:zin_watch_offer_by', `add_timed_idea = { idea = zin_watch_purse_filled days = ${XL.coin_strain_days} }`)),
        'zin_watch_take_offer = yes'],
        ai: [`base = ${XA.buy_accept}`, L('modifier', `factor = ${XA.buy_word_factor}`, ask(1)), L('modifier', `factor = ${XA.buy_false_tongue_factor}`, L('var:zin_watch_offer_by', 'has_country_flag = zin_watch_false_tongue'))] },
      { name: `${NS}.10.r`, ai: XA.buy_refuse }] });
    loc.add(`${NS}.14.t`, e14.title); loc.add(`${NS}.14.d`, e14.desc); for (const [o, v] of Object.entries(e14.options)) loc.add(`${NS}.14.${o}`, v);
    const send = n => [L('var:zin_watch_offer_to', `set_variable = { zin_watch_offer_ask = ${n} }`, `country_event = { id = ${NS}.10 }`)];
    addEvent({ id: 14, title: `${NS}.14.t`, desc: `${NS}.14.d`, picture: `GFX_zin_evt_${e14.picture}`, options: [
      { name: `${NS}.14.a`, effects: send(1), ai: XA.ask_word }, { name: `${NS}.14.b`, effects: send(2), ai: XA.ask_arms }, { name: `${NS}.14.c`, effects: send(3), ai: XA.ask_coin },
      { name: `${NS}.14.r`, ai: XA.ask_withdraw }] });
  }
  addEvent({ id: 11, ...textOf(11), options: [{ name: `${NS}.11.a` }] });
  addEvent({ id: 12, ...textOf(12), options: [
    { name: `${NS}.12.a`, effects: ['give_military_access = var:zin_watch_caller'], ai: XA.favour_grant },
    { name: `${NS}.12.b`, effects: [L('var:zin_watch_caller', 'add_opinion_modifier = { target = PREV modifier = zin_watch_broke_word }')], ai: XA.favour_break }] });
  addEvent({ id: 13, ...textOf(13), options: [{ name: `${NS}.13.a` }] });
  // T4: strike, the captive and the fall (events 20 to 34); their text is in data.t4.events.
  const E4 = data.t4.events, Y = data.t4.literals.ai, Y4 = data.t4.literals;
  for (const [id, e] of Object.entries(E4)) if (e.desc) ev[id] = e;
  { // event 20: the striker learns the result, one text per result
    const e = E4['20']; loc.add(`${NS}.20.t`, e.title); loc.add(`${NS}.20.a`, e.options.a);
    for (const r of RESULTS) loc.add(`${NS}.20.d_${r}`, e.descs[r]);
    addEvent({ id: 20, title: `${NS}.20.t`, desc: RESULTS.map((r, i) => ({ trigger: [`check_variable = { global.zin_watch_last_result = ${i} }`], key: `${NS}.20.d_${r}` })), picture: `GFX_zin_evt_${e.picture}`, options: [{ name: `${NS}.20.a` }] });
  }
  addEvent({ id: 21, ...textOf(21), options: [{ name: `${NS}.21.a` }] });
  addEvent({ id: 22, ...textOf(22), options: [{ name: `${NS}.22.a` }] });
  addEvent({ id: 23, ...textOf(23), options: [{ name: `${NS}.23.a` }] });
  addEvent({ id: 24, ...textOf(24), options: [
    { name: `${NS}.24.a`, trigger: [`has_equipment = { zin_arms_equipment > ${Y4.demand_arms - 1} }`], effects: [`add_equipment_to_stockpile = { type = zin_arms_equipment amount = -${Y4.demand_arms} }`, L('var:global.zin_watch_captor', `add_equipment_to_stockpile = { type = zin_arms_equipment amount = ${Y4.demand_arms} }`)], ai: Y.pay_demand },
    { name: `${NS}.24.b`, effects: [L('var:global.zin_watch_captor', 'reverse_add_opinion_modifier = { target = PREV modifier = zin_watch_held_him }')], ai: Y.refuse_demand }] });
  addEvent({ id: 25, ...textOf(25), options: [
    { name: `${NS}.25.a`, trigger: [`has_equipment = { zin_arms_equipment > ${Y4.ransom_arms - 1} }`, `has_political_power > ${Y4.ransom_cost - 1}`],
      effects: [`add_political_power = -${Y4.ransom_cost}`, `add_equipment_to_stockpile = { type = zin_arms_equipment amount = -${Y4.ransom_arms} }`,
        L('var:global.zin_watch_captor', `add_equipment_to_stockpile = { type = zin_arms_equipment amount = ${Y4.ransom_arms} }`, `country_event = { id = ${NS}.26 }`),
        L('var:global.zin_watch_captor', 'reverse_add_opinion_modifier = { target = PREV modifier = zin_watch_held_him }'),
        L('hidden_effect', 'add_to_variable = { zin_watch_oath_marks = constant:zin_watch.ransom_oath }', 'zin_watch_free = yes')], ai: Y.pay_ransom },
    { name: `${NS}.25.b`, ai: Y.refuse_ransom }] });
  addEvent({ id: 26, ...textOf(26), options: [{ name: `${NS}.26.a` }] });
  addEvent({ id: 27, ...textOf(27), options: [
    { name: `${NS}.27.a`, effects: [L('hidden_effect', 'clr_global_flag = zin_watch_kept', 'clr_global_flag = zin_watch_captive', 'clear_variable = global.zin_watch_captor', 'clr_country_flag = zin_watch_is_captor_flag',
      'set_temp_variable = { zin_arg_value = constant:zin_watch.banner_regard }', 'zin_einar_add_regard = yes', 'zin_watch_add_oath_mark = yes')], ai: Y.release },
    { name: `${NS}.27.b`, effects: [`add_stability = ${Y4.keep_stability}`, L('hidden_effect', 'set_temp_variable = { zin_arg_value = constant:zin_watch.banner_regard }', 'multiply_temp_variable = { zin_arg_value = -2 }', 'zin_einar_add_regard = yes',
      'clr_global_flag = zin_watch_kept', 'clr_country_flag = zin_watch_is_captor_flag', L(TAG.galaElves, 'zin_watch_free = yes'))], ai: Y.keep }] });
  for (const id of [29, 30, 31, 32, 34]) addEvent({ id, ...textOf(id), options: [{ name: `${NS}.${id}.a` }] });
  addEvent({ id: 33, ...textOf(33), options: [
    { name: `${NS}.33.a`, effects: [L('var:global.zin_watch_banner_by', 'add_to_faction = PREV')], ai: Y.join_banner },
    { name: `${NS}.33.b`, ai: Y.decline_banner }] });
  { // event 28: the chains break; fired by the scheduled check on the captor (zin_watch_escape_check) at the journey pulse
    const e = E4['28']; loc.add(`${NS}.28.t`, e.title); loc.add(`${NS}.28.d`, e.desc); loc.add(`${NS}.28.a`, e.options.a);
    addEvent({ id: 28, title: `${NS}.28.t`, desc: `${NS}.28.d`, picture: `GFX_zin_evt_${e.picture}`, immediate: [L('hidden_effect', 'clr_country_flag = zin_watch_is_captor_flag',
      L('if', 'limit = { check_variable = { global.zin_watch_friends^num > 0 } }', L('random_scope_in_array', 'array = global.zin_watch_friends', 'zin_watch_free = yes')),
      L('else', L(TAG.galaElves, 'zin_watch_free = yes')))], options: [{ name: `${NS}.28.a` }] });
  }
  // the fate rule (spec, Game rule): Open is the default
  {
    const r = data.t4.rule, R = r.id.toUpperCase();
    put('common/game_rules/zin_watch.txt', fileText(render(L(r.id, `name = "${R}"`, 'group = "RULE_GROUP_ZIN"',
      ...r.options.map((o, i) => L(i === 0 ? 'default' : 'option', `name = ${o.id}`, `text = "${R}_${o.id}"`, `desc = "${R}_${o.id}_DESC"`))))));
    loc.add(R, r.name); loc.add(`${R}_DESC`, r.desc);
    for (const o of r.options) { loc.add(`${R}_${o.id}`, o.name); loc.add(`${R}_${o.id}_DESC`, o.desc); }
  }
  for (const [key, v] of Object.entries(data.t4.loc)) loc.add(key, v);
  put('events/zin_watch.txt', fileText(`add_namespace = ${NS}`, ...events.map(e => render(eventLines({ ns: NS, ...e })))));

  // ---------------------------------------------------------------------------------------------- decisions
  for (const [key, v] of Object.entries(data.tooltips)) loc.add(key, v);
  const cat = data.category;
  loc.add(cat.id, cat.name); loc.add(`${cat.id}_desc`, cat.desc); defs.categories.push(cat.id);
  const awakeTT = L('custom_trigger_tooltip', 'tooltip = zin_watch_tt_awake', 'has_global_flag = zin_einar_awake');
  const dec = {
    zin_watch_ask_after: [
      'allowed = { always = yes }',
      L('visible', 'has_global_flag = zin_einar_awake', L('NOT', 'zin_watch_in_watch = yes'), L('OR', 'has_country_flag = zin_watch_heard_tale', 'zin_watch_near_host = yes')),
      L('available', awakeTT, L('custom_trigger_tooltip', 'tooltip = zin_watch_tt_host_known', 'zin_einar_has_host = yes'), L('custom_trigger_tooltip', 'tooltip = zin_watch_tt_road_open', 'zin_watch_road_open = yes')),
      `cost = ${C.ask_cost}`,
      L('complete_effect', 'custom_effect_tooltip = zin_watch_tt_join', 'custom_effect_tooltip = zin_watch_tt_ask',
        L('hidden_effect', 'zin_watch_join = yes', `set_temp_variable = { zin_arg_days = constant:zin_watch.delay_ask }`, 'set_temp_variable = { zin_arg_source = 9 }', 'zin_watch_post_tidings = yes')),
      L('ai_will_do', `base = ${C.ask_ai_base}`)],
    zin_watch_plant_listeners: [
      'allowed = { always = yes }',
      L('visible', 'has_global_flag = zin_einar_awake', 'zin_watch_in_watch = yes', L('NOT', `has_dlc = "${DLC_NET}"`)),
      L('available', L('custom_trigger_tooltip', 'tooltip = zin_watch_tt_host_known', 'zin_einar_has_host = yes', L('NOT', 'zin_einar_is_host = yes')),
        L('custom_trigger_tooltip', 'tooltip = zin_watch_tt_road_open', 'zin_watch_road_open = yes')),
      `cost = ${C.listeners_cost}`, `days_re_enable = ${C.listeners_days}`,
      L('complete_effect', 'custom_effect_tooltip = zin_watch_tt_listeners',
        L('hidden_effect', `set_country_flag = { flag = zin_watch_listeners days = ${C.listeners_days} value = 1 }`, 'set_variable = { zin_watch_listeners_on = global.zin_einar_host }', 'add_to_variable = { zin_watch_ui_tick = 1 }')),
      L('ai_will_do', `base = ${C.listeners_ai_base}`)],
    zin_watch_read_the_road: [
      'allowed = { always = yes }',
      L('visible', 'is_debug = yes', 'zin_watch_in_watch = yes'),
      L('complete_effect', 'log = "ZIN watch [THIS.GetTag]: clarity [?zin_watch_clarity], believed leg [?zin_watch_seen_leg] place [?zin_watch_seen_place] from day [?zin_watch_seen_day]; true leg [?global.zin_watch_leg] place [?global.zin_watch_place]; delay [?zin_watch_delay]; watchers [?global.zin_watchers^num]"'),
      L('ai_will_do', 'base = 0')],
  };
  for (const [id, body] of Object.entries(dec)) {
    const t = data.decisions[id];
    if (!t) throw new Error(`No text for decision ${id}`);
    loc.add(id, t.name); loc.add(`${id}_desc`, t.desc); defs.decisions.push(id);
  }
  // T3: aid, bend and the Whisper-Fair (mech_einar_watch_t3.mjs); their text is in data.t3.
  for (const [key, v] of Object.entries({ ...data.t3.tooltips, ...data.t4.tooltips })) loc.add(key, v);
  for (const [id, c] of Object.entries({ ...data.t3.categories, ...data.t4.categories })) { loc.add(id, c.name); loc.add(`${id}_desc`, c.desc); defs.categories.push(id); }
  const byCat = { [cat.id]: Object.entries(dec).map(([id, body]) => ({ id, body })) };
  for (const d of S.decisions) {
    const t = data.t3.decisions[d.id] ?? data.t4.decisions[d.id];
    if (!t) throw new Error(`No text for decision ${d.id}`);
    loc.add(d.id, t.name); loc.add(`${d.id}_desc`, t.desc); defs.decisions.push(d.id);
    (byCat[d.cat] ??= []).push(d);
  }
  const catVisible = { zin_watch_seek: L('OR', 'zin_watch_in_watch = yes', 'has_country_flag = zin_watch_heard_tale', 'zin_watch_near_host = yes'),
    zin_watch_captive: L('OR', 'has_global_flag = zin_watch_captive', 'has_global_flag = zin_einar_lost') };
  put('common/decisions/categories/zin_watch.txt', fileText(...Object.keys(byCat).map(id => render(L(id,
    `icon = GFX_decision_category_${id}`, `picture = GFX_decision_cat_picture_${id}`, 'allowed = { always = yes }',
    L('visible', 'has_global_flag = zin_einar_awake', catVisible[id] ?? (id === 'zin_watch_fair' ? L('OR', 'zin_watch_in_watch = yes', L('AND', 'has_global_flag = zin_einar_named', L('NOT', 'has_country_flag = zin_watch_knows_name'))) : 'zin_watch_in_watch = yes')), 'priority = 6')))));
  put('common/decisions/zin_watch.txt', fileText(...Object.entries(byCat).map(([c, ds]) => render(L(c, ...ds.map(d => L(d.id, `icon = GFX_decision_zin_watch_${d.id.replace(/^zin_watch_/, '')}`, ...d.body)))))));

  // T3: ideas and opinion modifiers
  const ideas = {};
  for (const [id, i] of Object.entries({ ...data.t3.ideas, ...data.t4.ideas })) {
    await assertModifiers(`watch idea ${id}`, i.modifier);
    ideas[id] = { picture: `zin_${i.picture}`, allowed: raw('{ always = no }'), allowed_civil_war: raw('{ always = yes }'), removal_cost: -1, modifier: i.modifier };
    loc.add(id, i.name); loc.add(`${id}_desc`, i.desc);
  }
  put('common/ideas/zin_watch.txt', `${HEADER}
ideas = {
	country = {
${cw(ideas, 2)}	}
}
`);
  const opin = {};
  for (const [id, o] of Object.entries({ ...data.t3.opinions, ...data.t4.opinions })) { opin[id] = { value: o.value, ...(o.decay ? { decay: o.decay } : {}) }; loc.add(id, o.name); }
  put('common/opinion_modifiers/zin_watch.txt', `${HEADER}
opinion_modifiers = {
${cw(opin, 1)}}
`);

  // ---------------------------------------------------------------------------------------------- on actions
  put('common/on_actions/zin_watch.txt', fileText(render(L('on_actions',
    L('on_startup', L('effect', comment('The Nether has known since the First Age that an heir of Aen lives (K119); it knows neither his name nor his road (K133).'), L('if', `limit = { ${TAG.nether} = { exists = yes } }`, L(TAG.nether, 'set_country_flag = zin_watch_heir_lives')))),
    L('on_annex', L('effect', L('FROM', L('if', 'limit = { zin_watch_in_watch = yes }', 'zin_watch_leave = yes')))),
    S.ops.onCaptured))));

  // ---------------------------------------------------------------------------------------------- the operations (T4b)
  put('common/operations/zin_watch_operations.txt', fileText(comment('The four operations of the watch on Einar: shadow him, knives in the dark, the snatch, free him (T4b).'), ...S.ops.operations.map(n => render(n))));
  put('common/operation_phases/zin_watch_operation_phases.txt', fileText(comment('The middle phase of each watch operation; infiltration and exfiltration are the realm phases of zin_operation_phases.txt.'), ...S.ops.phases.map(n => render(n))));
  put('common/ai_strategy/zin_watch_operations.txt', fileText(comment('The AI runs the watch operations against whoever keeps or holds him (the target is a variable, as in run_generic_operation).'), ...S.ops.plans.map(n => render(n))));
  for (const [key, v] of Object.entries(S.ops.loc)) loc.add(key, v);

  // ---------------------------------------------------------------------------------------------- sprites (registered before their art)
  const sprites = [];
  const sprite = (name, tex) => { sprites.push(`\tspriteType = {\n\t\tname = "${name}"\n\t\ttexturefile = "${tex}"\n\t}`); defs.sprites.push(name); };
  for (const [key, icon] of Object.entries(data.art.decisions)) sprite(`GFX_decision_zin_watch_${key}`, `gfx/interface/ideas/zin/${icon}.dds`);
  for (const [key, c] of Object.entries(data.art.categories)) { sprite(`GFX_decision_category_zin_watch_${key}`, `gfx/interface/ideas/zin/${c.icon}.dds`); sprite(`GFX_decision_cat_picture_zin_watch_${key}`, `gfx/interface/ideas/zin/${c.picture}.dds`); }
  for (const [key, tex] of Object.entries(data.art.events)) sprite(`GFX_zin_evt_${key}`, tex);
  for (const [name, tex] of S.ops.sprites) sprite(name, tex);
  put('interface/zin_watch.gfx', `# ${HEADER.slice(2)}\n# Sprites of the watch on Einar. Each is registered before its art and draws an interim catalog texture until the image turn (pending list:\n# docs/einar_watch.md, Icons).\nspriteTypes = {\n${sprites.join('\n')}\n}\n`);

  staged.loc('zin_watch', loc.entries);
  files.push('localisation/english/zin_watch_l_english.yml');
  return {
    counts: { events: defs.events.length, effects: defs.effects.length, triggers: defs.triggers.length, decisions: defs.decisions.length, sprites: defs.sprites.length, files: files.length, loc: Object.keys(loc.entries).length },
    definitions: defs, files: files.sort(), localisation: loc.entries, constants: C, tags: TAG,
  };
}
