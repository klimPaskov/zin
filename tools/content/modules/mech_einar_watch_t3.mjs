// The watch on Einar, tranche T3 (docs/specs/04_mechanics/einar_watch.md: Einar's Ward, Aid, Bend, False trails, the Whisper-Fair, the
// Nether's Price). Called by mech_einar_watch.mjs; returns scripted triggers and effects, decisions by category, events, ideas and opinion
// modifiers. Every decision is the realm's own act with a real cost; targeted ones use target_array over a bounded array (the watchers or the
// realm's own debtors), never an open target trigger (wiki decision_modding.md 127 to 130).
//
// Bindings recorded in the spec: political power for courtly acts; command power and army experience for escorts; equipment from the realm's
// stockpile (convoys for ships, camp gear for healers, arms for gifts and goods); a timed consumer-goods strain for "coin" and feasts (ZIN has
// no realm-wide coin). At the Fair the seller names the ask (on the buyer's word, in arms or in coin, zin_watch.14) and the buyer accepts or
// refuses (zin_watch.10).
import { L } from '../lib/mech_journey_lib.mjs';
import { withSoldiers } from '../lib/manpower.mjs';

export function watchAidBendFair({ data, TAG, k }) {
  const X = withSoldiers(data.literals), A = X.ai;
  const triggers = [], effects = [];
  const T = (name, ...body) => triggers.push({ name, body });
  const E = (name, ...body) => effects.push({ name, body });
  const tt = (key, ...cond) => L('custom_trigger_tooltip', `tooltip = ${key}`, ...cond);
  const hid = (...b) => L('hidden_effect', ...b);
  const NS = 'zin_watch';
  const ward = (cond, key, sign = '+') => L('if', `limit = { ${cond} }`, `${sign === '+' ? 'add_to' : 'subtract_from'}_variable = { global.zin_watch_ward = ${k(key)} }`);

  // ============================================================================================ triggers
  T('zin_watch_is_friend', 'zin_einar_friend = yes');
  T('zin_watch_on_road', 'is_in_array = { array = global.zin_watch_road value = THIS }');
  T('zin_watch_at_sea', 'NOT = { zin_einar_has_host = yes }', 'OR = { check_variable = { global.zin_einar_stage = 4 } check_variable = { global.zin_einar_stage = 6 } has_global_flag = zin_einar_road_at_sea }');
  T('zin_watch_can_act', 'has_global_flag = zin_einar_awake', 'zin_watch_road_open = yes', 'check_variable = { global.zin_einar_stage < 9 }');
  T('zin_watch_bound_to', 'OR = { is_in_faction_with = ROOT is_subject_of = ROOT ROOT = { is_subject_of = PREV } }');

  // ============================================================================================ Ward
  E('zin_watch_rebuild_ward',
    '# His protection on this leg (spec, Einar\'s Ward): his own strength by stage, companions, escorts, the host\'s shelter, renown, gifts,',
    '# ships at sea, Glo, his own army from stage 9, less a wound. One global number, rebuilt whenever a source changes.',
    `set_variable = { global.zin_watch_ward = ${k('ward_base')} }`,
    'set_temp_variable = { zin_watch_w = global.zin_einar_stage }', `multiply_temp_variable = { zin_watch_w = ${k('ward_per_stage')} }`, 'add_to_variable = { global.zin_watch_ward = zin_watch_w }',
    '# K133: each companion guards him by its part (the Company, zin_company_ward), each envoy as a guide.',
    'add_to_variable = { global.zin_watch_ward = global.zin_company_ward }',
    'set_temp_variable = { zin_watch_w = global.zin_watch_envoys^num }', 'multiply_temp_variable = { zin_watch_w = constant:zin_company.envoy_ward }', 'add_to_variable = { global.zin_watch_ward = zin_watch_w }',
    'set_temp_variable = { zin_watch_w = global.zin_watch_escorts }', `multiply_temp_variable = { zin_watch_w = ${k('ward_escort')} }`, 'add_to_variable = { global.zin_watch_ward = zin_watch_w }',
    'set_temp_variable = { zin_watch_w = global.zin_einar_renown }', `divide_temp_variable = { zin_watch_w = ${k('ward_renown_div')} }`, 'round_temp_variable = zin_watch_w', 'add_to_variable = { global.zin_watch_ward = zin_watch_w }',
    '# K133 C4: each band of his Following at home on this leg opens doors (band_ward).',
    'zin_following_road_count = yes', 'multiply_temp_variable = { zin_fo_road = constant:zin_company.band_ward }', 'add_to_variable = { global.zin_watch_ward = zin_fo_road }',
    ward('has_global_flag = zin_watch_sheltered', 'ward_shelter'),
    ward('has_global_flag = zin_watch_gifted', 'ward_gifts'),
    ward('has_global_flag = zin_watch_ships', 'ward_ships'),
    ward('check_variable = { global.zin_glo_state = 1 } has_global_flag = zin_glo_with_einar', 'ward_glo'),
    ward('check_variable = { global.zin_einar_stage > 8 }', 'ward_army'),
    ward('has_global_flag = zin_watch_wounded NOT = { has_global_flag = zin_watch_healed }', 'ward_wound', '-'),
    'clamp_variable = { var = global.zin_watch_ward min = 0 }');
  E('zin_watch_add_oath_mark', '# Aid remembered (spec, What the king owes): one mark to the scope.', 'add_to_variable = { zin_watch_oath_marks = 1 }', 'add_to_variable = { zin_watch_ui_tick = 1 }');
  E('zin_watch_leg_reset',
    '# A new leg: the per-leg aid ends (shelter, gifts, ships, escorts), the false trail of the last road fades, and Ward is rebuilt.',
    'clr_global_flag = zin_watch_sheltered', 'clr_global_flag = zin_watch_gifted', 'clr_global_flag = zin_watch_ships', 'clr_global_flag = zin_watch_ghost_laid',
    'clear_variable = global.zin_watch_ghost_leg', 'clear_variable = global.zin_watch_ghost_by',
    L('for_each_scope_loop', 'array = global.zin_watch_escort_lenders', 'clr_country_flag = zin_watch_escort_riding', 'clr_country_flag = zin_watch_acted_this_leg'),
    'clear_array = global.zin_watch_escort_lenders',
    L('for_each_scope_loop', 'array = global.zin_watch_actors', 'clr_country_flag = zin_watch_acted_this_leg'),
    'clear_array = global.zin_watch_actors',
    'set_variable = { global.zin_watch_escorts = 0 }',
    'zin_watch_marks_reset = yes',
    'zin_watch_rebuild_ward = yes');
  E('zin_watch_mark_acted', '# The scope has spent its one act of this kind on this leg (the per-leg rule of the aid and bend decisions).',
    'set_country_flag = zin_watch_acted_this_leg', 'add_to_array = { array = global.zin_watch_actors value = THIS }');

  // ============================================================================================ false trails
  E('zin_watch_count_threads', '# The scope\'s live threads, counted into the temporary variable zin_watch_threads.',
    'set_temp_variable = { zin_watch_threads = 0 }',
    ...data.threads.map(t => L('if', `limit = { has_country_flag = zin_watch_thread_${t.key} }`, 'add_to_temp_variable = { zin_watch_threads = 1 }')));
  E('zin_watch_lay_ghost_trail',
    '# The scope lays a false trail: a leg behind the true one. Every watcher below the false-trail line that is not the maker or his friend rolls',
    '# to see through it: Clarity and live threads help. A watcher that sees through it learns who lied (zin_watch.13); one that does not',
    '# believes the false leg, with fresh-looking tidings.',
    'set_global_flag = zin_watch_ghost_laid',
    'set_variable = { global.zin_watch_ghost_by = THIS }',
    'set_variable = { global.zin_watch_ghost_leg = global.zin_watch_leg }',
    L('if', 'limit = { check_variable = { global.zin_watch_ghost_leg > 1 } }', 'subtract_from_variable = { global.zin_watch_ghost_leg = 1 }'),
    L('else', 'add_to_variable = { global.zin_watch_ghost_leg = 1 }'),
    L('for_each_scope_loop', 'array = global.zin_watchers',
      L('if', `limit = { NOT = { tag = PREV } NOT = { zin_einar_friend = yes } check_variable = { zin_watch_clarity < ${k('ghost_line')} } NOT = { has_country_flag = zin_watch_thread_hearth } }`,
        'zin_watch_count_threads = yes',
        `multiply_temp_variable = { zin_watch_threads = ${k('catch_per_thread')} }`,
        'set_temp_variable = { zin_watch_catch = zin_watch_clarity }', `divide_temp_variable = { zin_watch_catch = ${k('catch_clarity_div')} }`,
        `add_to_temp_variable = { zin_watch_catch = ${k('catch_base')} }`, 'add_to_temp_variable = { zin_watch_catch = zin_watch_threads }',
        'set_temp_variable = { zin_watch_roll = random }', 'multiply_temp_variable = { zin_watch_roll = 100 }',
        L('if', 'limit = { check_variable = { zin_watch_roll < zin_watch_catch } }',
          'set_variable = { zin_watch_caught_liar = global.zin_watch_ghost_by }', 'add_to_variable = { zin_watch_ui_tick = 1 }',
          L('if', 'limit = { is_ai = no }', `country_event = { id = ${NS}.13 }`)),
        L('else',
          'set_variable = { zin_watch_seen_leg = global.zin_watch_ghost_leg }', 'set_variable = { zin_watch_seen_place = 0 }',
          'set_temp_variable = { zin_arg_leg = global.zin_watch_ghost_leg }', 'zin_watch_stop_of_leg = yes', 'set_variable = { zin_watch_seen_stop = zin_arg_stop }',
          'set_variable = { zin_watch_seen_day = global.zin_einar_clock }', 'zin_watch_stamp_fresh = yes', 'set_country_flag = zin_watch_on_ghost_trail',
          'set_temp_variable = { zin_arg_source = 10 }', 'zin_watch_push_tiding = yes',
          'add_to_variable = { zin_watch_ui_tick = 1 }'))));
  E('zin_watch_true_news',
    '# The scope receives true tidings. A watcher on a false trail is set right; if it bought the lie, it now knows who sold it (zin_watch.11).',
    L('if', 'limit = { has_country_flag = zin_watch_on_ghost_trail }', 'clr_country_flag = zin_watch_on_ghost_trail',
      L('if', 'limit = { has_country_flag = zin_watch_bought_lie has_variable = zin_watch_lied_by }', 'clr_country_flag = zin_watch_bought_lie',
        L('var:zin_watch_lied_by', 'set_country_flag = zin_watch_false_tongue'),
        L('var:zin_watch_lied_by', 'reverse_add_opinion_modifier = { target = PREV modifier = zin_watch_false_tongue }'),
        L('if', 'limit = { is_ai = no }', `country_event = { id = ${NS}.11 }`)),
      'clear_variable = zin_watch_lied_by'));

  // ============================================================================================ the Whisper-Fair
  E('zin_watch_make_offer',
    '# ROOT offers its picture to FROM\'s scope as the target THIS (called inside the target): zin_arg_value 1 for a lie. The buyer\'s event',
    '# The seller\'s picture comes in the temporary variables zin_arg_leg, zin_arg_place, zin_arg_stop and zin_arg_day (they carry into this scope).',
    'set_variable = { zin_watch_offer_by = ROOT }',
    'set_variable = { zin_watch_offer_leg = zin_arg_leg }', 'set_variable = { zin_watch_offer_place = zin_arg_place }', 'set_variable = { zin_watch_offer_stop = zin_arg_stop }',
    'set_variable = { zin_watch_offer_day = zin_arg_day }',
    'clr_country_flag = zin_watch_offer_is_lie',
    L('if', 'limit = { check_variable = { zin_arg_value = 1 } }', 'set_country_flag = zin_watch_offer_is_lie',
      L('if', 'limit = { check_variable = { zin_watch_offer_leg > 1 } }', 'subtract_from_variable = { zin_watch_offer_leg = 1 }'),
      L('else', 'add_to_variable = { zin_watch_offer_leg = 1 }'), 'set_variable = { zin_watch_offer_place = 0 }',
      'set_temp_variable = { zin_arg_leg = zin_watch_offer_leg }', 'zin_watch_stop_of_leg = yes', 'set_variable = { zin_watch_offer_stop = zin_arg_stop }'),
    'set_temp_variable = { zin_arg_value = 0 }');
  E('zin_watch_take_offer',
    '# The scope bought the offer: the copy arrives after the Fair\'s delay, as old as the seller\'s own tidings.',
    'set_variable = { zin_watch_pending_leg = zin_watch_offer_leg }', 'set_variable = { zin_watch_pending_place = zin_watch_offer_place }', 'set_variable = { zin_watch_pending_stop = zin_watch_offer_stop }',
    'set_variable = { zin_watch_pending_day = zin_watch_offer_day }',
    'set_variable = { zin_watch_pending_due = global.zin_einar_clock }', `add_to_variable = { zin_watch_pending_due = ${k('bought_delay')} }`,
    'clr_country_flag = zin_watch_pending_lie', 'set_variable = { zin_watch_pending_src = 8 }',
    'set_temp_variable = { zin_arg_eyes = zin_watch_offer_by }', 'zin_watch_see_eyes = yes',
    L('var:zin_watch_offer_by', 'set_temp_variable = { zin_arg_eyes = PREV }', 'zin_watch_see_eyes = yes'),
    L('if', 'limit = { has_country_flag = zin_watch_offer_is_lie }', 'set_country_flag = zin_watch_pending_lie', 'set_variable = { zin_watch_pending_by = zin_watch_offer_by }'),
    'zin_watch_join = yes',
    'set_temp_variable = { zin_arg_days = constant:zin_watch.bought_delay }',
    L('meta_effect', `text = { country_event = { id = ${NS}.1 days = [D] } }`, 'D = "[?zin_arg_days]"'),
    'set_temp_variable = { zin_arg_days = 0 }');
  E('zin_watch_share_with',
    '# ROOT shares its picture with the scope, free (faction, overlord or subject): a true copy, the Fair\'s delay.',
    '# The picture comes in zin_arg_leg, zin_arg_place and zin_arg_day, as for an offer.',
    'set_variable = { zin_watch_offer_by = ROOT }', 'set_variable = { zin_watch_offer_leg = zin_arg_leg }', 'set_variable = { zin_watch_offer_stop = zin_arg_stop }',
    'set_variable = { zin_watch_offer_place = zin_arg_place }', 'set_variable = { zin_watch_offer_day = zin_arg_day }',
    'clr_country_flag = zin_watch_offer_is_lie', 'zin_watch_take_offer = yes');

  // ============================================================================================ decisions
  const awake = 'has_global_flag = zin_einar_awake';
  const watching = ['zin_watch_in_watch = yes'];
  const trail = tt('zin_watch_tt_has_trail', 'zin_watch_has_trail = yes');
  const open = tt('zin_watch_tt_road_open', 'zin_watch_can_act = yes');
  const once = tt('zin_watch_tt_once_per_leg', L('NOT', 'has_country_flag = zin_watch_acted_this_leg'));
  const friend = tt('zin_watch_tt_friend', 'zin_watch_is_friend = yes');
  const notHost = tt('zin_watch_tt_not_host', L('NOT', 'zin_einar_is_host = yes'));
  const host = tt('zin_watch_tt_is_host', 'zin_einar_is_host = yes');
  const onRoad = tt('zin_watch_tt_on_road', 'zin_watch_on_road = yes');
  const ai = (base, ...mods) => L('ai_will_do', `base = ${base}`, ...mods);
  const D = (cat, id, { visible = [], available = [], cost, extra = [], effect, ai: aiBlock, target }) => ({ cat, id, body: [
    'allowed = { always = yes }',
    ...(target ? target : []),
    L('visible', awake, ...watching, ...visible),
    L('available', ...available),
    ...(cost !== undefined ? [`cost = ${cost}`] : []),
    ...extra,
    L('complete_effect', ...effect),
    aiBlock ?? ai(A.plain)] });
  const decisions = [
    D('zin_watch_aid', 'zin_watch_shelter', { visible: ['zin_einar_is_host = yes'], available: [open, host, tt('zin_watch_tt_once_per_leg', L('NOT', 'has_global_flag = zin_watch_sheltered'))], cost: X.shelter_cost,
      effect: ['custom_effect_tooltip = zin_watch_tt_shelter', `add_stability = ${X.shelter_stability}`, hid('set_global_flag = zin_watch_sheltered', 'zin_watch_add_oath_mark = yes', 'zin_watch_rebuild_ward = yes')],
      ai: ai(A.shelter) }),
    D('zin_watch_aid', 'zin_watch_lend_escort', { available: [open, trail, friend, notHost, once, tt('zin_watch_tt_escorts_cap', `check_variable = { global.zin_watch_escorts < ${k('escorts_cap')} }`), tt('zin_watch_tt_command', `command_power > ${X.escort_command - 1}`)],
      effect: ['custom_effect_tooltip = zin_watch_tt_escort', `add_command_power = -${X.escort_command}`, `army_experience = -${X.escort_xp}`,
        hid('add_to_variable = { global.zin_watch_escorts = 1 }', 'set_country_flag = zin_watch_escort_riding', 'add_to_array = { array = global.zin_watch_escort_lenders value = THIS }', 'zin_watch_mark_acted = yes', 'zin_watch_add_oath_mark = yes', 'zin_watch_rebuild_ward = yes')],
      ai: ai(A.escort) }),
    D('zin_watch_aid', 'zin_watch_send_ships', { visible: ['zin_watch_at_sea = yes'], available: [open, trail, friend, once, tt('zin_watch_tt_at_sea', 'zin_watch_at_sea = yes'), `has_equipment = { convoy > ${X.ships_convoys - 1} }`],
      effect: ['custom_effect_tooltip = zin_watch_tt_ships', `add_equipment_to_stockpile = { type = convoy amount = -${X.ships_convoys} }`,
        hid(`set_temp_variable = { zin_arg_value = ${k('ships_delay')} }`, 'multiply_temp_variable = { zin_arg_value = -1 }', 'zin_einar_add_delay = yes', 'set_global_flag = zin_watch_ships', 'zin_watch_mark_acted = yes', 'zin_watch_add_oath_mark = yes', 'zin_watch_rebuild_ward = yes')],
      ai: ai(A.ships) }),
    D('zin_watch_aid', 'zin_watch_send_healers', { visible: ['has_global_flag = zin_watch_wounded'], available: [open, trail, friend, tt('zin_watch_tt_wounded', 'has_global_flag = zin_watch_wounded', L('NOT', 'has_global_flag = zin_watch_healed')), `has_equipment = { zin_camp_equipment > ${X.healers_camp - 1} }`],
      effect: ['custom_effect_tooltip = zin_watch_tt_healers', `add_equipment_to_stockpile = { type = zin_camp_equipment amount = -${X.healers_camp} }`,
        hid('set_global_flag = zin_watch_healed', 'zin_watch_add_oath_mark = yes', 'zin_watch_rebuild_ward = yes')],
      ai: ai(A.healers) }),
    D('zin_watch_aid', 'zin_watch_send_guides', { visible: ['zin_watch_on_road = yes'], available: [open, trail, onRoad, notHost, once, tt('zin_watch_tt_regard_not_negative', L('NOT', 'check_variable = { zin_einar_regard < 0 }')), `has_manpower > ${X.guides_manpower - 1}`],
      effect: ['custom_effect_tooltip = zin_watch_tt_guides', `add_manpower = -${X.guides_manpower}`,
        hid(`set_temp_variable = { zin_arg_value = ${k('guides_delay')} }`, 'multiply_temp_variable = { zin_arg_value = -1 }', 'zin_einar_add_delay = yes', 'zin_watch_mark_acted = yes')],
      ai: ai(A.guides) }),
    D('zin_watch_aid', 'zin_watch_gifts', { available: [open, trail, friend, once, `has_equipment = { zin_arms_equipment > ${X.gifts_arms - 1} }`],
      effect: ['custom_effect_tooltip = zin_watch_tt_gifts', `add_equipment_to_stockpile = { type = zin_arms_equipment amount = -${X.gifts_arms} }`,
        hid('set_global_flag = zin_watch_gifted', `set_temp_variable = { zin_arg_value = ${k('gift_regard')} }`, 'zin_einar_add_regard = yes', 'add_to_array = { array = global.zin_watch_givers value = THIS }', 'zin_watch_mark_acted = yes', 'zin_watch_rebuild_ward = yes')],
      ai: ai(A.gifts) }),
    D('zin_watch_aid', 'zin_watch_send_companion', { available: [open, trail, friend, notHost, tt('zin_watch_tt_no_companion', L('NOT', 'has_country_flag = zin_watch_envoy_aboard')),
      tt('zin_company_tt_free_member', 'zin_company_free_member = yes'), tt('zin_company_tt_envoy_room', 'check_variable = { global.zin_watch_envoys^num < constant:zin_company.envoy_cap }'), tt('zin_watch_tt_never_named', L('NOT', 'has_country_flag = zin_watch_exposed'))], cost: X.companion_cost,
      effect: ['custom_effect_tooltip = zin_watch_tt_companion', `army_experience = -${X.companion_xp}`,
        hid('set_country_flag = zin_watch_envoy_aboard', 'add_to_array = { array = global.zin_watch_envoys value = THIS }', 'zin_company_send = yes', 'zin_watch_add_oath_mark = yes', 'zin_watch_send_tidings = yes')],
      // C7 (addendum A, AI): a friend beside his road sends more readily, and more again once his Renown is high.
      ai: ai(A.companion, L('modifier', `factor = ${A.companion_road}`, 'zin_watch_on_road = yes'), L('modifier', `factor = ${A.companion_renown}`, `check_variable = { global.zin_einar_renown > ${A.companion_renown_at - 0.001} }`)) }),
    D('zin_watch_aid', 'zin_watch_lay_ghost', { available: [open, trail, tt('zin_watch_tt_friend', L('OR', 'zin_einar_is_host = yes', 'zin_watch_is_friend = yes')), tt('zin_watch_tt_no_ghost', L('NOT', 'has_global_flag = zin_watch_ghost_laid'))], cost: X.ghost_cost,
      effect: ['custom_effect_tooltip = zin_watch_tt_ghost', hid('zin_watch_lay_ghost_trail = yes')],
      ai: ai(A.ghost) }),
    D('zin_watch_bend', 'zin_watch_invite', { visible: ['zin_watch_on_road = yes'], available: [open, trail, onRoad, notHost, once, tt('zin_watch_tt_regard_not_negative', L('NOT', 'check_variable = { zin_einar_regard < 0 }')), `has_equipment = { zin_arms_equipment > ${X.invite_arms - 1} }`],
      effect: ['custom_effect_tooltip = zin_watch_tt_invite', `add_equipment_to_stockpile = { type = zin_arms_equipment amount = -${X.invite_arms} }`, `add_timed_idea = { idea = zin_watch_feast_strain days = ${X.invite_strain_days} }`,
        hid(`set_temp_variable = { zin_arg_value = ${k('invite_regard')} }`, 'zin_einar_add_regard = yes', 'set_country_flag = zin_watch_invited', 'zin_watch_mark_acted = yes')],
      ai: ai(A.invite) }),
    D('zin_watch_bend', 'zin_watch_close_fords', { visible: ['zin_watch_on_road = yes'], available: [open, trail, onRoad, once], cost: X.close_fords_cost,
      effect: ['custom_effect_tooltip = zin_watch_tt_close_fords',
        hid(`set_temp_variable = { zin_arg_value = ${k('close_fords_delay')} }`, 'zin_einar_add_delay = yes', `set_temp_variable = { zin_arg_value = ${k('close_fords_regard')} }`, 'multiply_temp_variable = { zin_arg_value = -1 }', 'zin_einar_add_regard = yes', 'zin_watch_mark_acted = yes')],
      ai: ai(A.close_fords) }),
    D('zin_watch_bend', 'zin_watch_summon', { visible: ['zin_watch_on_road = yes', 'is_major = yes'], available: [open, onRoad, notHost, once, tt('zin_watch_tt_major', 'is_major = yes')], cost: X.summon_cost,
      effect: ['custom_effect_tooltip = zin_watch_tt_summon',
        hid(`set_temp_variable = { zin_arg_value = ${k('summon_delay')} }`, 'zin_einar_add_delay = yes', `set_temp_variable = { zin_arg_value = ${k('summon_regard')} }`, 'multiply_temp_variable = { zin_arg_value = -1 }', 'zin_einar_add_regard = yes',
          L('if', `limit = { check_variable = { zin_watch_clarity < ${k('trail_line')} } }`, `set_variable = { zin_watch_clarity = ${k('trail_line')} }`), 'zin_watch_receive_now = yes', 'zin_watch_mark_acted = yes')],
      ai: ai(A.summon) }),
    D('zin_watch_bend', 'zin_watch_hold_passes', { visible: ['zin_watch_on_road = yes'], available: [open, trail, onRoad, notHost, once, tt('zin_watch_tt_command', `command_power > ${X.hold_command - 1}`), tt('zin_watch_tt_army', `has_army_size = { size > ${X.hold_army - 1} }`)],
      effect: ['custom_effect_tooltip = zin_watch_tt_hold', `add_command_power = -${X.hold_command}`,
        hid(`set_temp_variable = { zin_arg_days = ${k('hold_days')} }`, 'zin_einar_hold_guest = yes', `set_temp_variable = { zin_arg_value = ${k('hold_regard')} }`, 'multiply_temp_variable = { zin_arg_value = -1 }', 'zin_einar_add_regard = yes',
          L('for_each_scope_loop', 'array = global.zin_watchers', L('if', 'limit = { zin_einar_friend = yes NOT = { tag = ROOT } }', 'add_opinion_modifier = { target = ROOT modifier = zin_watch_held_the_passes }')), 'zin_watch_mark_acted = yes')],
      ai: ai(A.hold) }),
  ];
  const fairTarget = lie => ['target_array = global.zin_watchers', L('target_trigger', 'FROM = { NOT = { tag = ROOT } }', `FROM = { NOT = { is_subject_of = ROOT } NOT = { ROOT = { is_subject_of = PREV } } }`)];
  const offer = (id, lie) => D('zin_watch_fair', id, { target: fairTarget(lie), available: [open, trail, tt('zin_watch_tt_not_bound', L('FROM', L('NOT', 'is_subject_of = ROOT'))), tt('zin_watch_tt_target_watches', L('FROM', 'zin_watch_in_watch = yes'))], cost: X.offer_cost,
    extra: ['days_re_enable = 30'], effect: [`custom_effect_tooltip = zin_watch_tt_${lie ? 'lie' : 'offer'}`, hid('set_temp_variable = { zin_arg_leg = zin_watch_seen_leg }', 'set_temp_variable = { zin_arg_stop = zin_watch_seen_stop }', 'set_temp_variable = { zin_arg_place = zin_watch_seen_place }', 'set_temp_variable = { zin_arg_day = zin_watch_seen_day }', `set_temp_variable = { zin_arg_value = ${lie ? 1 : 0} }`, L('FROM', 'zin_watch_make_offer = yes'), 'set_variable = { zin_watch_offer_to = FROM }', `country_event = { id = ${NS}.14 }`)],
    ai: ai(lie ? A.lie : A.offer) });
  decisions.push(offer('zin_watch_offer_tidings', false), offer('zin_watch_sell_lie', true));
  decisions.push(D('zin_watch_fair', 'zin_watch_share_tidings', { target: ['target_array = global.zin_watchers', L('target_trigger', 'FROM = { NOT = { tag = ROOT } }', 'FROM = { zin_watch_bound_to = yes }')],
    available: [open, trail, tt('zin_watch_tt_bound', L('FROM', 'zin_watch_bound_to = yes'))], extra: ['days_re_enable = 30'],
    effect: ['custom_effect_tooltip = zin_watch_tt_share', hid('set_temp_variable = { zin_arg_leg = zin_watch_seen_leg }', 'set_temp_variable = { zin_arg_stop = zin_watch_seen_stop }', 'set_temp_variable = { zin_arg_place = zin_watch_seen_place }', 'set_temp_variable = { zin_arg_day = zin_watch_seen_day }', L('FROM', 'zin_watch_share_with = yes'))], ai: ai(A.share) }));
  decisions.push(D('zin_watch_fair', 'zin_watch_call_favour', { target: ['target_array = zin_watch_debtors', L('target_trigger', 'FROM = { exists = yes }')],
    available: [tt('zin_watch_tt_owes', L('FROM', 'exists = yes'))], extra: ['days_re_enable = 180'],
    effect: ['custom_effect_tooltip = zin_watch_tt_call_favour', hid(L('FROM', 'set_variable = { zin_watch_caller = ROOT }', `country_event = { id = ${NS}.12 }`), 'remove_from_array = { array = zin_watch_debtors value = FROM }')], ai: ai(A.call_favour) }));
  decisions.push({ cat: 'zin_watch_fair', id: 'zin_watch_nether_price', body: [
    'allowed = { always = yes }',
    L('visible', awake, L('NOT', 'has_country_flag = zin_watch_knows_name'), L('NOT', `tag = ${TAG.nether}`), `${TAG.nether} = { exists = yes }`, 'has_global_flag = zin_einar_named'),
    L('available', tt('zin_watch_tt_no_name', L('NOT', 'has_country_flag = zin_watch_knows_name')), tt('zin_watch_tt_after_naming', 'has_global_flag = zin_einar_named'),
      tt('zin_watch_tt_nether_reachable', `${TAG.nether} = { exists = yes }`, L('NOT', `has_war_with = ${TAG.nether}`)), tt('zin_watch_tt_not_deliverer', L('NOT', `tag = ${TAG.worshipdom}`))),
    `cost = ${X.nether_cost}`,
    L('complete_effect', 'custom_effect_tooltip = zin_watch_tt_nether', 'add_ideas = zin_watch_nether_pact',
      hid('zin_watch_grant_name = yes', `set_temp_variable = { zin_arg_value = ${k('nether_dark')} }`, 'zin_world_add_gathering_dark = yes', 'set_country_flag = zin_watch_paid_nether')),
    ai(A.nether)] });
  return { triggers, effects, decisions };
}
