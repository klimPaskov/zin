// The watch on Einar, tranche T4b (docs/specs/04_mechanics/einar_watch.md: Operations): the four intelligence operations, their middle
// phases, the AI plans that run them against a moving target, and what a captured agent tells. Called by mech_einar_watch.mjs.
// Operation keys, scopes and the order of completion, outcome and detection: hoi4_wiki/intelligence_operation_modding.md (Operation
// definition, Scopes and life cycle, Phases, AI). The captured-agent hook: on_operative_captured, THIS the operative, ROOT the country it
// worked in, FROM the country it worked for (vanilla common/on_actions/05_lar_on_actions.txt). The AI plans name their target through a
// variable as vanilla's run_generic_operation does (common/ai_strategy/generic_operation_strats.txt).
// Operation fields take plain numbers, so they are written in from data.t4b.ops; every effect reads the script constants.
import { L } from '../lib/mech_journey_lib.mjs';

export function watchOperations({ data, k, dlc }) {
  const O = data.t4b.ops, AI = data.t4b.ai;
  const triggers = [], effects = [];
  const T = (name, ...body) => triggers.push({ name, body });
  const E = (name, ...body) => effects.push({ name, body });
  const tt = (key, ...cond) => L('custom_trigger_tooltip', `tooltip = ${key}`, ...cond);
  const hid = (...b) => L('hidden_effect', ...b);
  const ids = Object.values(O).map(o => o.id);

  // ============================================================================================ triggers and effects
  // The decision twins (shadowing and the knives) are for a realm that has no agents to send: no agency, or no operative recruited.
  T('zin_watch_no_agents', L('OR', `NOT = { has_dlc = "${dlc}" }`, 'NOT = { num_of_operatives > 0 }'));
  E('zin_watch_agents_out',
    '# The scope\'s agents finished a task on his road: for a while after, an agent caught by any realm is known to have been on it.',
    `set_temp_variable = { zin_watch_days = ${k('agents_out_days')} }`, 'set_country_flag = { flag = zin_watch_agents_out days = zin_watch_days value = 1 }');
  E('zin_watch_agents_caught',
    '# The scope\'s agent was caught on his road (zin_arg_eyes: the realm that caught it). The Mark is spent. A realm that struck at him is',
    '# named; if it killed him, the Bloodguilt comes to light. The realm that caught the agent learns that the scope watches him.',
    'set_variable = { zin_watch_mark = 0 }', 'add_to_variable = { zin_watch_ui_tick = 1 }',
    L('if', 'limit = { is_in_array = { array = global.zin_watch_strikers value = THIS } }', 'zin_watch_expose = yes',
      L('if', 'limit = { has_variable = global.zin_watch_killer var:global.zin_watch_killer = { tag = PREV } }', 'zin_watch_bloodguilt_known = yes')));

  // ============================================================================================ the operations
  const awake = 'has_global_flag = zin_einar_awake';
  const watching = ['zin_watch_in_watch = yes', 'zin_watch_has_trail = yes'];
  const isHost = tt('zin_watch_tt_op_target_host', L('FROM', 'zin_einar_is_host = yes'));
  const isCaptor = tt('zin_watch_tt_op_target_captor', 'has_global_flag = zin_watch_captive', L('FROM', 'zin_watch_is_captor = yes'));
  const open = tt('zin_watch_tt_road_open', 'zin_watch_can_act = yes');
  const trail = tt('zin_watch_tt_has_trail', 'zin_watch_has_trail = yes');
  const fresh = tt('zin_watch_tt_fresh', 'zin_watch_trail_is_fresh = yes');
  const notHost = tt('zin_watch_tt_not_host', L('NOT', 'zin_einar_is_host = yes'));
  const reach = tt('zin_watch_tt_in_reach', 'zin_watch_in_reach = yes');
  const before9 = tt('zin_watch_tt_strike_allowed', 'check_variable = { global.zin_einar_stage < 9 }');
  const strikeRoll = kind => L('ROOT', `set_temp_variable = { zin_arg_kind = ${kind} }`, `set_temp_variable = { zin_arg_bonus = ${k('reach_op')} }`, 'zin_watch_resolve_strike = yes', 'zin_watch_agents_out = yes');
  const spec = {
    shadow: { visible: [...watching, L('FROM', 'zin_einar_is_host = yes')], available: [open, trail, notHost], requirements: [isHost],
      tip: 'zin_watch_tt_op_shadow',
      outcome: [L('ROOT', `set_temp_variable = { zin_arg_bonus = ${k('mark_op')} }`, 'zin_watch_shadow = yes', `set_temp_variable = { zin_arg_source = ${data.threads.findIndex(t => t.key === 'net') + 1} }`,
        'zin_watch_receive_now = yes', 'zin_watch_agents_out = yes')] },
    knives: { visible: [...watching, L('FROM', 'zin_einar_is_host = yes')],
      available: [open, trail, fresh, notHost, tt('zin_watch_tt_mark_high', `NOT = { check_variable = { zin_watch_mark < ${k('mark_high')} } }`), reach, tt('zin_watch_tt_lethal_allowed', 'zin_watch_lethal_allowed = yes')],
      requirements: [isHost], tip: 'zin_watch_tt_op_strike', outcome: [strikeRoll(2)] },
    snatch: { visible: [...watching, L('FROM', 'zin_einar_is_host = yes'), 'check_variable = { global.zin_einar_stage < 9 }'],
      available: [open, trail, fresh, notHost, tt('zin_watch_tt_mark', 'zin_watch_can_strike = yes'), reach, before9, tt('zin_watch_tt_capture_allowed', 'zin_watch_capture_allowed = yes'), tt('zin_watch_tt_prison', 'zin_watch_has_prison = yes')],
      requirements: [isHost], tip: 'zin_watch_tt_op_strike', outcome: [strikeRoll(3)] },
    free: { visible: ['has_global_flag = zin_watch_captive', 'NOT = { zin_watch_is_captor = yes }', 'zin_watch_has_trail = yes', L('FROM', 'zin_watch_is_captor = yes')],
      available: [trail, tt('zin_watch_tt_not_kept', L('NOT', 'has_global_flag = zin_watch_kept'))], requirements: [isCaptor], tip: 'zin_watch_tt_op_free',
      outcome: [L('ROOT', 'zin_watch_add_oath_mark = yes', 'zin_watch_free = yes', 'zin_watch_agents_out = yes', 'country_event = { id = zin_watch.29 }')] },
  };
  const slotIn = L('phases', 'zin_ph_in_border = { base = 25 }', 'zin_ph_in_ship = { base = 25 }', 'zin_ph_in_wing = { base = 25 }', 'zin_ph_in_embassy = { base = 25 }');
  const slotOut = L('phases', 'zin_ph_out_wing = { base = 15 }', 'zin_ph_out_border = { base = 30 }', 'zin_ph_out_ground = { base = 30 }', 'zin_ph_out_ship = { base = 25 }');
  const operations = Object.entries(O).map(([key, o]) => {
    const s = spec[key];
    return L(o.id, `icon = GFX_zin_op_watch_${key}`, `map_icon = GFX_zin_op_watch_${key}_map`, `name = ${o.id}`, `desc = ${o.id}_desc`,
      `priority = ${o.priority}`, `days = ${o.days}`, `network_strength = ${o.network}`, `operatives = ${o.operatives}`,
      L('allowed', `has_dlc = "${dlc}"`), L('visible', awake, ...s.visible), L('available', ...s.available), L('requirements', ...s.requirements),
      `risk_chance = ${o.risk}`, `experience = ${o.experience}`,
      'risk_modifiers = { operation_risk }', 'outcome_modifiers = { operation_outcome }', 'cost_modifiers = { operation_cost }',
      L('outcome_potential', L('ROOT', `custom_effect_tooltip = ${s.tip}`)), L('outcome_execute', L('ROOT', `custom_effect_tooltip = ${s.tip}`), hid(...s.outcome)),
      slotIn, L('phases', `${o.phase} = { base = 100 }`), slotOut);
  });
  const phases = Object.entries(O).map(([key, o]) => L(o.phase, `name = ${o.phase}`, `desc = ${o.phase}_desc`, `outcome = ${o.phase}_outcome`,
    `picture = "GFX_zin_phase_watch_${key}"`, `icon = "GFX_zin_phase_watch_${key}_small"`, L('requirements'), L('equipment')));

  // ============================================================================================ the AI plans
  // The target moves with him, so each plan names it through the global the journey keeps (var:global.zin_einar_host or the captor).
  // The knives have no plan: an AI does not send assassins after him (its weight is 0, as for the decision twin; T6 sets weights by actor).
  const plan = (name, enable, ...strategies) => L(name, L('enable', `has_dlc = "${dlc}"`, 'num_of_operatives > 0', ...enable), 'abort_when_not_enabled = yes', ...strategies);
  const op = (key, target) => L('ai_strategy', 'type = operative_operation', `operation = ${O[key].id}`, `value = ${AI[key]}`, `operation_target = ${target}`);
  const net = target => L('ai_strategy', 'type = operative_mission', 'mission = build_intel_network', `value = ${AI.network}`, `mission_target = ${target}`);
  const notFriend = 'NOT = { zin_einar_friend = yes }';
  const plans = [
    plan('zin_watch_ai_shadow', [awake, ...watching, 'zin_watch_can_act = yes', 'zin_einar_has_host = yes', 'NOT = { zin_einar_is_host = yes }', notFriend],
      op('shadow', 'var:global.zin_einar_host'), net('var:global.zin_einar_host')),
    plan('zin_watch_ai_snatch', [awake, ...watching, 'zin_watch_can_act = yes', 'zin_einar_has_host = yes', 'NOT = { zin_einar_is_host = yes }', notFriend,
      'zin_watch_trail_is_fresh = yes', 'zin_watch_can_strike = yes', 'zin_watch_in_reach = yes', 'check_variable = { global.zin_einar_stage < 9 }', 'zin_watch_capture_allowed = yes', 'zin_watch_has_prison = yes'],
      op('snatch', 'var:global.zin_einar_host')),
    plan('zin_watch_ai_free', [awake, 'has_global_flag = zin_watch_captive', 'NOT = { has_global_flag = zin_watch_kept }', 'has_variable = global.zin_watch_captor', 'NOT = { zin_watch_is_captor = yes }', 'zin_watch_has_trail = yes', 'zin_einar_friend = yes'],
      op('free', 'var:global.zin_watch_captor'), net('var:global.zin_watch_captor')),
  ];

  // ============================================================================================ the captured agent
  const onCaptured = L('on_operative_captured', L('effect',
    '# THIS the operative, ROOT the country it worked in, FROM the country it worked for. An agent on one of the watch\'s operations, or',
    '# caught soon after one, tells what it was there for.',
    L('if', `limit = { OR = { ${ids.map(id => `operative_leader_operation = ${id}`).join(' ')} FROM = { has_country_flag = zin_watch_agents_out } } }`,
      L('ROOT', L('if', 'limit = { zin_watch_in_watch = yes }', 'set_temp_variable = { zin_arg_eyes = FROM }', 'zin_watch_see_eyes = yes')),
      L('FROM', 'zin_watch_agents_caught = yes'))));

  const sprites = [];
  for (const [key, o] of Object.entries(O)) {
    sprites.push([`GFX_zin_op_watch_${key}`, `gfx/interface/ideas/zin/${o.icon}.dds`], [`GFX_zin_op_watch_${key}_map`, `gfx/interface/ideas/zin/${o.icon}.dds`],
      [`GFX_zin_phase_watch_${key}`, `gfx/interface/ideas/zin/${o.phase_icon}.dds`], [`GFX_zin_phase_watch_${key}_small`, `gfx/interface/ideas/zin/${o.phase_icon}.dds`]);
  }
  return { triggers, effects, operations, phases, plans, onCaptured, sprites, ids, loc: { ...data.t4b.loc, ...data.t4b.tooltips } };
}
