// Nurioth, the salamander folk: the Vents and the Warming (docs/specs/04_mechanics/peoples/nurioth.md). Where salamanders settle the ground
// stays warm: they kindle vents in hot and broken land, the warmth burns the feet of others, and a land warmed to ninety cracks its owner's
// walls until it is given up. The shared tree keeps the realm's own heat and cinder cloth.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';

export default function nurioth() {
  const p = new People('nurioth', { name: 'the salamander vents', spec: 'docs/specs/04_mechanics/peoples/nurioth.md' });
  p.const({ kindle: 25, own_month: 2, cloth_pp: 40 });
  const hot = 'OR = {\nhas_state_flag = zin_pp_land_desert\nhas_state_flag = zin_pp_land_mountain\nhas_state_flag = zin_pp_land_hills\nzin_is_region_ember_lands = yes\n}';
  p.trigger('hot_land', hot);
  const warm = p.stateValue({ id: 'warmth', name: 'Warm Ground', icon: 'foundry_fire', flagAt: [60, 90],
    desc: 'The salamanders have warmed this ground. Their folk thrive on it; others feel the heat through their boots.', mods: { local_supplies: -0.002 } });
  p.dyn('burning_feet', { name: 'Burning Ground', desc: 'Armies that are not salamanders blister and sicken on this ground.', icon: 'ember_desert', state: true,
    enable: 'zin_state_has_controller = yes\nCONTROLLER = { NOT = { has_country_flag = zin_folk_nurioth } }', lines: [['attrition_for_controller', 0.05]] });
  p.idea('cinder', { name: 'Cinder-Cloth', desc: 'Our hosts wear the salamanders\' cinder-cloth, and fire does not take them.', picture: 'foundry_fire', modifier: { heat_attrition_factor: -0.25, army_defence_factor: 0.03 } });

  p.category({ title: 'The Vents', icon: 'foundry_fire',
    desc: 'Where our folk settle, the ground stays warm. We kindle vents in the hot and broken land around us; ground warmed to sixty burns the feet of every host that is not ours, and ground warmed to ninety cracks its owner\'s walls until the land is easier to give up than to keep.' });

  p.pulse('every_owned_state = {', callv(warm.add, p.c('own_month')), '}',
    'every_owned_state = {', 'every_neighbor_state = {', `limit = { ${ge(warm.var, 60)} NOT = { has_dynamic_modifier = { modifier = zin_pp_nurioth_burning_feet } } }`, 'add_dynamic_modifier = { modifier = zin_pp_nurioth_burning_feet }', '}', '}');

  p.decision({ id: 'kindle', icon: 'foundry_fire', title: 'Kindle a Vent', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'Open a vent in the hot land beyond the border and let the ground warm.', rootTrigger: 'has_country_flag = zin_folk_nurioth',
    target: `FROM = {\nzin_pp_nurioth_hot_land = yes\n${lt(warm.var, 100)}\nNOT = { has_state_flag = zin_pp_nurioth_kindled }\n}`, cost: 25,
    effect: [tip('zin_pp_nurioth_kindle_tt'), hidden('FROM = {', callv(warm.add, p.c('kindle')), 'set_state_flag = { flag = zin_pp_nurioth_kindled days = 180 }', ifb(`${ge(warm.var, 90)}\nzin_state_has_owner = yes`, 'damage_building = { type = industrial_complex damage = 1 }'), '}')].join('\n'),
    ai: 'base = 15' });
  p.text({ zin_pp_nurioth_kindle_tt: 'The ground of [From.GetName] warms by 25; past ninety its owner\'s workshops crack.' });

  p.decision({ id: 'ash', icon: 'ashen_waste', title: 'Settle the Ash', stateTarget: true, targetArray: 'zin_pp_wild',
    desc: 'Nobody lives in the hot waste beyond our vents. We can.', rootTrigger: 'has_country_flag = zin_folk_nurioth',
    target: 'FROM = { zin_state_has_owner = no impassable = no zin_pp_nurioth_hot_land = yes }', cost: 30,
    effect: [tip('zin_pp_settle_tt'), hidden('FROM = { save_event_target_as = zin_pp_state }', 'zin_pp_settle = yes', 'FROM = {', callv(warm.add, 50), '}')].join('\n'), ai: 'base = 20' });

  p.decision({ id: 'cracked', icon: 'ember_desert', title: 'The Ground Wakes', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'The land beyond our border is too hot for its owner. Tell them to leave it to those who can live there.', rootTrigger: 'has_country_flag = zin_folk_nurioth\nhas_war = no',
    target: 'FROM = {\nhas_state_flag = zin_pp_nurioth_warmth_90\nzin_state_has_owner = yes\nNOT = { has_state_flag = zin_pp_nurioth_asked }\nOWNER = { zin_pp_fair_target = yes }\n}', cost: 30,
    effect: [tip('zin_pp_nurioth_cracked_tt'), hidden('FROM = { save_event_target_as = zin_pp_state set_state_flag = { flag = zin_pp_nurioth_asked days = 730 } }', 'set_temp_variable = { zin_arg_chance = 50 }', 'zin_pp_cede_ask = yes')].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_nurioth_cracked_tt: 'The owner of [From.GetName] is asked to leave the burning ground to us; a refusal leaves us a claim.' });
  p.askText = 'Salamanders of [zin_pp_asker.GetName] walked barefoot across the cracked square of [zin_pp_state.GetName], where the stones are too hot to stand on, and said the ground there is theirs now. Our reeves have moved their offices twice this year.';

  p.decision({ id: 'cloth', icon: 'workshop_tools', title: 'Sell Cinder-Cloth',
    desc: 'A realm at war wants cloth that fire cannot take.', rootTrigger: 'has_country_flag = zin_folk_nurioth',
    target: 'FROM = {\nhas_war = yes\nNOT = { has_war_with = ROOT }\nNOT = { tag = ROOT }\nNOT = { has_idea = zin_pp_nurioth_cinder }\nOR = {\nis_neighbor_of = ROOT\nzin_pp_same_land = yes\n}\n}', cost: 0, cooldown: 180,
    effect: [tip('zin_pp_nurioth_cloth_tt'), hidden(`add_political_power = ${p.constants.cloth_pp}`, `FROM = { add_timed_idea = { idea = zin_pp_nurioth_cinder days = 365 } add_political_power = -${p.constants.cloth_pp} }`)].join('\n'), ai: 'base = 15' });
  p.text({ zin_pp_nurioth_cloth_tt: '[From.GetName] pays 40 authority for a year of cinder-cloth: its hosts suffer far less from heat.' });
  return p;
}
