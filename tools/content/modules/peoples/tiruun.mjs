// Tiruun, the frost giants: the High Road Tolls (docs/specs/04_mechanics/peoples/tiruun.md). The frost giants keep the high passes and charge
// a toll in meat, iron or song on every road over them; refusers find the passes closed, and every refusal is kept in the glacier's memory.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';

export default function tiruun() {
  const p = new People('tiruun', { name: 'the frost giant passes', spec: 'docs/specs/04_mechanics/peoples/tiruun.md' });
  p.const({ toll_pp: 2, toll_months: 4, refuse_memory: 20, memory_at: 100 });
  const toll = p.tie({ id: 'toll', name: 'The High Road Toll' });
  const memory = p.tie({ id: 'memory', name: 'The Glacier\'s Memory' });
  p.dyn('closed', { name: 'The Passes Closed', desc: 'The frost giants have closed the high passes to us.', icon: 'mountain_pass', lines: [['army_speed_factor', -0.05], ['trade_opinion_factor', -0.1]] });
  p.idea('glacier_wrath', { name: 'The Glacier Remembers', desc: 'The frost giants have come down off the passes, slow and certain.', picture: 'snow_peak', modifier: { army_attack_factor: 0.15, winter_attrition_factor: -0.3 } });

  p.category({ title: 'The High Roads', icon: 'mountain_pass',
    desc: 'We keep the high passes and every road over them pays our toll: meat, iron or song. A realm that refuses finds the passes closed, and the refusal goes into the glacier\'s memory; when the memory reaches a hundred, the glacier comes down.' });

  p.onTied(toll, `var:${toll.var}_by = { add_political_power = ${p.constants.toll_pp} }`, `subtract_from_variable = { ${toll.var} = ${p.constants.toll_months} }`, ifb(lt(toll.var, 1), `clear_variable = ${toll.var}`, `clear_variable = ${toll.var}_by`));

  p.decision({ id: 'keep', icon: 'mountain_pass', title: 'Keep a Pass', stateTarget: true, targetArray: 'zin_pp_wild',
    desc: 'The pass beyond our halls has no keeper. Take it.', rootTrigger: 'has_country_flag = zin_folk_tiruun', target: 'FROM = { zin_state_has_owner = no impassable = no zin_pp_land_highland = yes }', cost: 30,
    effect: [tip('zin_pp_settle_tt'), hidden('FROM = { save_event_target_as = zin_pp_state }', 'zin_pp_settle = yes')].join('\n'), ai: 'base = 20' });
  p.decision({ id: 'toll', icon: 'toll_house', title: 'Charge the Toll',
    desc: 'Their roads run over our passes. Tell them the price.', rootTrigger: 'has_country_flag = zin_folk_tiruun\nany_owned_state = { zin_pp_land_highland = yes }',
    target: 'FROM = {\nis_neighbor_of = ROOT\nNOT = { has_war_with = ROOT }\nNOT = { has_variable = zin_pp_tiruun_toll_by }\nNOT = { has_dynamic_modifier = { modifier = zin_pp_tiruun_closed } }\n}', cost: 10, cooldown: 120,
    effect: [tip('zin_pp_tiruun_toll_tt'), hidden('save_event_target_as = zin_pp_holder', 'FROM = { save_event_target_as = zin_pp_realm }', `FROM = { country_event = { id = ${p.ev(10)} } }`)].join('\n'), ai: 'base = 15' });
  p.text({ zin_pp_tiruun_toll_tt: '[From.GetName] pays the toll in meat, iron or song, or the passes are closed to it and the glacier remembers.' });
  p.decision({ id: 'remembers', icon: 'snow_peak', title: 'The Glacier Remembers',
    desc: 'They have refused us too often. The glacier comes down.', rootTrigger: 'has_country_flag = zin_folk_tiruun',
    target: `FROM = {\n${memory.heldByRoot}\n${ge(memory.var, p.constants.memory_at)}\n}`, cost: 25,
    effect: [tip('zin_pp_tiruun_rem_tt'), hidden('add_timed_idea = { idea = zin_pp_tiruun_glacier_wrath days = 730 }', 'add_dynamic_modifier = { modifier = zin_pp_cause scope = FROM days = 730 }', 'every_country = { limit = { has_country_flag = zin_folk_tiruun NOT = { tag = ROOT } } add_dynamic_modifier = { modifier = zin_pp_cause scope = FROM days = 730 } }')].join('\n'), ai: 'base = 30' });
  p.text({ zin_pp_tiruun_rem_tt: 'Every frost giant hold may justify a war against [From.GetName], and for two years our hosts strike with the glacier\'s weight.' });

  p.event({ id: 10, kind: 'country', picture: 'mirolon_passes', title: 'The Toll of the High Road', fired_by: 'zin_pp_tiruun_toll',
    desc: 'A frost giant of [zin_pp_holder.GetName] sits in the pass where our road crosses, tall as a tower and white with frost. He names the toll: meat, iron or a song he has not heard before.',
    options: [
      { text: 'Pay in meat.', ai: 30, tip: 'We pay a toll every month for about two years.', effect: ['add_manpower = -1000', 'event_target:zin_pp_holder = {', callv(toll.add, 100), '}'] },
      { text: 'Pay in iron.', ai: 30, effect: ['add_equipment_to_stockpile = { type = zin_arms_equipment amount = -200 }', 'event_target:zin_pp_holder = { add_equipment_to_stockpile = { type = zin_arms_equipment amount = 200 }', callv(toll.add, 100), '}'] },
      { text: 'Sing him a song.', ai: 20, trigger: ['has_political_power > 39'], tip: 'Our best singer goes up the pass; it costs 40 authority.', effect: ['add_political_power = -40', 'event_target:zin_pp_holder = {', callv(toll.add, 100), '}'] },
      { text: 'We will not pay to walk our own roads.', ai: 20, tip: 'The passes close to us for two years, and the glacier remembers.', effect: ['add_dynamic_modifier = { modifier = zin_pp_tiruun_closed days = 730 }', 'event_target:zin_pp_holder = {', callv(memory.add, p.c('refuse_memory')), '}'] },
    ] });
  return p;
}
