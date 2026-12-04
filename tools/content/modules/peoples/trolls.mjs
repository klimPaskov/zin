// Trolls: the Crossings and the Biggest (docs/specs/04_mechanics/peoples/trolls.md). Trolls sit on the crossings every road needs (the
// passes of the hills and mountains and the causeways of the marshes, by the land kinds of the states) and take a toll or a traveller; a
// troll realm is ruled by the biggest, and a bigger troll from outside may simply walk in. The shared tree of the troll lands keeps the hold's year.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';

export default function trolls() {
  const p = new People('trolls', { name: 'the troll holds', spec: 'docs/specs/04_mechanics/peoples/trolls.md' });
  p.const({ bulk_start: 50, toll_pp: 2, toll_bulk: 0.5, squat_bulk: 15, weigh_roll: 40, refuse_months: 24 });
  const bulk = p.value({ id: 'bulk', name: 'The Biggest\'s Bulk', icon: 'troll_club', start: 'bulk_start', centre: 50,
    desc: 'How big and how feared the ruler of the hold is. Meat, tolls and won fights make him bigger; a lost fight halves him.',
    mods: { army_attack_factor: 0.002, stability_factor: 0.001 } });
  const toll = p.tie({ id: 'toll', name: 'The Troll-Toll' });
  const crossing = 'OR = {\nhas_state_flag = zin_pp_land_hills\nhas_state_flag = zin_pp_land_mountain\nhas_state_flag = zin_pp_land_marsh\n}';
  p.dyn('closed', { name: 'The Crossings Shut', desc: 'The trolls of the crossings let none of our hosts or carts pass.', icon: 'troll_club', lines: [['army_speed_factor', -0.05], ['trade_opinion_factor', -0.1]] });

  p.category({ title: 'The Crossings', icon: 'troll_club',
    desc: 'The biggest of the hold stands at [?zin_pp_trolls_bulk|0] of a hundred. The passes, fords and causeways we sit on are the roads our neighbours need: they pay the toll, or the crossing is shut to them. A bigger troll from outside may walk into a smaller hold and take it.' });

  p.pulse(ifb('has_war = no', callv(bulk.add, -0.5)));
  p.onTied(toll, `var:${toll.var}_by = { add_political_power = ${p.constants.toll_pp} }`, `var:${toll.var}_by = {`, callv(bulk.add, p.c('toll_bulk')), '}', 'add_political_power = -1',
    `subtract_from_variable = { ${toll.var} = 4 }`, ifb(lt(toll.var, 1), `clear_variable = ${toll.var}`, `clear_variable = ${toll.var}_by`));

  p.decision({ id: 'squat', icon: 'troll_club', title: 'Squat on a Crossing', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'The pass beyond the border is held by a few men in a tower. The biggest goes and sits in the road.',
    rootTrigger: 'has_country_flag = zin_folk_trolls\nhas_war = no\nhas_border_war = no',
    target: `FROM = {\n${crossing}\nzin_state_has_owner = yes\nis_capital = no\nOWNER = { zin_pp_fair_target = yes has_border_war = no NOT = { is_in_faction_with = ROOT } }\n}`, cost: 35,
    effect: [tip('zin_pp_trolls_squat_tt'), hidden('FROM = {', 'save_event_target_as = zin_pp_state', 'random_neighbor_state = { limit = { is_owned_by = ROOT } save_event_target_as = zin_pp_from }', '}', 'if = { limit = { has_event_target = zin_pp_from } zin_pp_trolls_border_war = yes }')].join('\n'),
    ai: `base = 0\nmodifier = {\nadd = 10\n${ge(bulk.var, 50)}\n}\nmodifier = {\nadd = 5\nzin_behaviour_is_raider = yes\n}` });
  p.text({ zin_pp_trolls_squat_tt: 'A border war for the crossing of [From.GetName] alone; the crossing is ours if we win.' });
  p.borderWar('border_war', { modifier: 0.15, win: p.ev(50), lose: p.ev(51), cancel: p.ev(52) });

  p.decision({ id: 'toll', icon: 'toll_house', title: 'Take the Toll',
    desc: 'Our crossings carry their roads. Tell them what it costs.',
    rootTrigger: 'has_country_flag = zin_folk_trolls\nany_owned_state = { OR = { has_state_flag = zin_pp_land_hills has_state_flag = zin_pp_land_mountain has_state_flag = zin_pp_land_marsh } }',
    target: 'FROM = {\nis_neighbor_of = ROOT\nNOT = { has_country_flag = zin_folk_trolls }\nNOT = { has_variable = zin_pp_trolls_toll_by }\nNOT = { has_war_with = ROOT }\nNOT = { has_dynamic_modifier = { modifier = zin_pp_trolls_closed } }\nzin_pp_fair_target = yes\n}', cost: 15, cooldown: 90,
    effect: [tip('zin_pp_trolls_toll_tt'), hidden('save_event_target_as = zin_pp_holder', 'FROM = { save_event_target_as = zin_pp_realm }', `FROM = { country_event = { id = ${p.ev(10)} } }`)].join('\n'),
    ai: 'base = 10' });
  p.text({ zin_pp_trolls_toll_tt: '[From.GetName] pays us a toll every month, or our crossings are shut to its hosts and its trade for two years.' });

  p.decision({ id: 'weigh', icon: 'troll_club', title: 'Weigh the Chiefs',
    desc: 'Walk into the neighbouring hold and stand beside its biggest. The smaller one knows what comes next.',
    rootTrigger: 'has_country_flag = zin_folk_trolls\nhas_war = no\nNOT = { has_country_flag = zin_pp_trolls_weigh_cd }',
    target: 'FROM = {\nhas_country_flag = zin_folk_trolls\nis_neighbor_of = ROOT\nhas_war = no\nzin_pp_fair_target = yes\nNOT = { is_subject_of = ROOT }\n}', cost: 40,
    effect: [tip('zin_pp_trolls_weigh_tt'), hidden('set_country_flag = { flag = zin_pp_trolls_weigh_cd days = 365 }',
      `set_temp_variable = { zin_t_a = ${bulk.var} }`, 'set_temp_variable = { zin_t_d = num_divisions }', 'clamp_temp_variable = { var = zin_t_d min = 0 max = 20 }', 'multiply_temp_variable = { zin_t_d = 5 }', 'add_to_temp_variable = { zin_t_a = zin_t_d }',
      `set_temp_variable_to_random = { var = zin_t_r min = 0 max = ${p.constants.weigh_roll} }`, 'add_to_temp_variable = { zin_t_a = zin_t_r }',
      `FROM = { set_temp_variable = { zin_t_b = ${bulk.var} } set_temp_variable = { zin_t_d = num_divisions } }`, 'clamp_temp_variable = { var = zin_t_d min = 0 max = 20 }', 'multiply_temp_variable = { zin_t_d = 5 }', 'add_to_temp_variable = { zin_t_b = zin_t_d }',
      `set_temp_variable_to_random = { var = zin_t_r min = 0 max = ${p.constants.weigh_roll} }`, 'add_to_temp_variable = { zin_t_b = zin_t_r }',
      'if = {', 'limit = { check_variable = { zin_t_a > zin_t_b } }', callv(bulk.add, 15),
      'if = { limit = { zin_pp_open_course = yes } annex_country = { target = FROM transfer_troops = yes } }', 'else = { set_autonomy = { target = FROM autonomy_state = zin_autonomy_tributary_hold end_wars = no } }',
      `country_event = { id = ${p.ev(11)} }`, '}',
      'else = {', 'set_variable = { zin_pp_trolls_bulk = 25 }', 'zin_pp_trolls_bulk_refresh = yes', `country_event = { id = ${p.ev(12)} }`, '}')].join('\n'),
    ai: `base = 0\nmodifier = {\nadd = 15\n${ge(bulk.var, 65)}\n}` });
  p.text({ zin_pp_trolls_weigh_tt: 'The bigger takes the smaller: bulk, the size of each host and a hard shove decide it. Win, and the hold of [From.GetName] is ours; lose, and our ruler\'s bulk is halved.' });

  p.event({ id: 10, kind: 'country', picture: 'strait_toll', title: 'A Troll in the Road', fired_by: 'zin_pp_trolls_toll',
    desc: 'The trolls of [zin_pp_holder.GetName] sit across the passes our carts and hosts must take. Their biggest has sent a message, scratched on a cart-board: pay, or go round.',
    options: [
      { text: 'Pay the toll.', ai: 'base = 50\nmodifier = {\nadd = 20\nnum_divisions < 10\n}', tip: 'We pay the trolls a toll every month.', effect: ['event_target:zin_pp_holder = {', callv(toll.add, 100), '}'] },
      { text: 'We will go round.', ai: 50, tip: 'For two years our hosts move slower and our trade suffers; the trolls gain a grievance against us.',
        effect: ['add_dynamic_modifier = { modifier = zin_pp_trolls_closed days = 730 }', 'event_target:zin_pp_holder = { add_dynamic_modifier = { modifier = zin_pp_cause scope = PREV days = 730 } }'] },
    ] });
  p.event({ id: 11, kind: 'country', picture: 'generic_wilds', title: 'The Bigger One', fired_by: 'zin_pp_trolls_weigh (won)',
    desc: 'Our biggest stood beside theirs, and theirs looked up. The hold is ours.', options: [{ text: 'Feed the biggest.', ai: 1 }] });
  p.event({ id: 12, kind: 'country', picture: 'generic_wilds', title: 'The Smaller One', fired_by: 'zin_pp_trolls_weigh (lost)',
    desc: 'Our biggest came home smaller than he left, in every way that matters to a troll.', options: [{ text: 'He will grow again.', ai: 1 }] });
  p.event({ id: 50, kind: 'country', picture: 'strait_toll', title: 'The Crossing Taken', fired_by: 'zin_pp_trolls_border_war (won)',
    desc: 'The tower at the crossing is rubble and the road is ours. Whoever wants to pass will pay the trolls now.', options: [{ text: 'Sit in the road.', ai: 1, effect: [callv(bulk.add, p.c('squat_bulk'))] }] });
  p.event({ id: 51, kind: 'country', picture: 'generic_war', title: 'Driven From the Crossing', fired_by: 'zin_pp_trolls_border_war (lost)',
    desc: 'They had fire and long spears, and the crossing held against us.', options: [{ text: 'Another road, another day.', ai: 1, effect: [callv(bulk.add, -15)] }] });
  p.event({ id: 52, kind: 'country', picture: 'generic_wilds', title: 'The Crossing Quiet', fired_by: 'zin_pp_trolls_border_war (cancelled)',
    desc: 'The fight at the crossing has ended with neither side in the road.', options: [{ text: 'We will be back.', ai: 1 }] });
  return p;
}
