// Nuurlen, the moth-folk: the Silk Season and the Closed Roads (docs/specs/04_mechanics/peoples/nuurlen.md). In the silk season the swarms
// close the forest roads to every host that has not paid; the red silk is bought by every court, and a court deep in the trade grants new forest
// for the moths. The shared tree keeps the silk and the lamps.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';

export default function nuurlen() {
  const p = new People('nuurlen', { name: 'the moth-folk', spec: 'docs/specs/04_mechanics/peoples/nuurlen.md' });
  p.const({ herd: 20, silk_pp: 30, buyer_add: 15, grant_at: 60 });
  p.trigger('silk_season', 'check_variable = { global.zin_pp_month > 3 }\ncheck_variable = { global.zin_pp_month < 7 }');
  const silk = p.stateValue({ id: 'silk', name: 'Moth-Forest', icon: 'sun_flowers', flagAt: [50],
    desc: 'The silk moths of the moth-folk feed in this forest. In the silk season their swarms close its roads.', mods: { local_supplies: -0.002 } });
  const buyer = p.tie({ id: 'buyer', name: 'Red Silk Bought' });
  p.dyn('swarm', { name: 'The Swarm on the Roads', desc: 'The moth swarms close the forest roads to every host and cart that has not paid.', icon: 'sun_flowers', state: true,
    enable: 'zin_pp_nuurlen_silk_season = yes\nzin_state_has_controller = yes\nCONTROLLER = { NOT = { has_country_flag = zin_folk_nuurlen } }', lines: [['army_speed_factor_for_controller', -0.25], ['attrition_for_controller', 0.05]] });
  p.idea('wing_dust', { name: 'The Wing-Dust', desc: 'The moths\' wing-dust blinds the enemy in the forests.', picture: 'sun_flowers', modifier: { army_defence_factor: 0.15, recon_factor: 0.1 } });

  p.category({ title: 'The Silk Season', icon: 'sun_flowers',
    desc: 'In the silk season, the fourth to the sixth month, our swarms close the forest roads to every host that is not ours. The red silk that does not fade is bought by every court, and a court that has bought enough grants us new forest for the moths.' });

  p.pulse('every_owned_state = { limit = { has_state_flag = zin_pp_land_forest } ' + callv(silk.add, 2).replace(/\n/g, ' ') + ' }',
    'every_owned_state = {', 'every_neighbor_state = {', `limit = { ${ge(silk.var, 50)} NOT = { has_dynamic_modifier = { modifier = zin_pp_nuurlen_swarm } } }`, 'add_dynamic_modifier = { modifier = zin_pp_nuurlen_swarm }', '}', '}',
    'every_owned_state = {', `limit = { ${ge(silk.var, 50)} NOT = { has_dynamic_modifier = { modifier = zin_pp_nuurlen_swarm } } }`, 'add_dynamic_modifier = { modifier = zin_pp_nuurlen_swarm }', '}');

  p.decision({ id: 'herd', icon: 'sun_flowers', title: 'Herd Outward', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'Lead the silk moths into the forest beyond the border.', rootTrigger: 'has_country_flag = zin_folk_nuurlen',
    target: `FROM = {\nhas_state_flag = zin_pp_land_forest\n${lt(silk.var, 100)}\nNOT = { has_state_flag = zin_pp_nuurlen_herded }\n}`, cost: 15,
    effect: [tip('zin_pp_nuurlen_herd_tt'), hidden('FROM = {', callv(silk.add, p.c('herd')), 'set_state_flag = { flag = zin_pp_nuurlen_herded days = 120 }', '}')].join('\n'), ai: 'base = 15' });
  p.text({ zin_pp_nuurlen_herd_tt: 'Our moths spread through [From.GetName] (20).' });
  p.decision({ id: 'sell', icon: 'coin_chest', title: 'Sell the Red Silk',
    desc: 'Every court wants the silk that does not fade.', rootTrigger: 'has_country_flag = zin_folk_nuurlen',
    target: 'FROM = {\nNOT = { tag = ROOT }\nNOT = { has_war_with = ROOT }\nOR = {\nis_neighbor_of = ROOT\nzin_pp_same_land = yes\n}\nOR = {\nNOT = { has_variable = zin_pp_nuurlen_buyer_by }\nvar:zin_pp_nuurlen_buyer_by = { tag = ROOT }\n}\n}', cost: 0, cooldown: 180,
    effect: [tip('zin_pp_nuurlen_sell_tt'), hidden(`add_political_power = ${p.constants.silk_pp}`, 'save_event_target_as = zin_pp_holder', 'FROM = { save_event_target_as = zin_pp_realm add_opinion_modifier = { target = ROOT modifier = zin_pp_nuurlen_silk_bought } }', callv(buyer.add, p.c('buyer_add')))].join('\n'), ai: 'base = 20' });
  p.opinion('silk_bought', { name: 'Red silk', value: 10, decay: 0.25 });
  p.text({ zin_pp_nuurlen_sell_tt: 'We gain 30 authority; [From.GetName] thinks better of us and grows used to our silk.' });
  p.decision({ id: 'grant', icon: 'forest_ancient', title: 'Ask for Moth-Forest',
    desc: 'The court cannot do without our silk. Ask it for a forest for the moths.', rootTrigger: 'has_country_flag = zin_folk_nuurlen',
    target: `FROM = {\n${buyer.heldByRoot}\n${ge(buyer.var, p.constants.grant_at)}\nany_owned_state = { has_state_flag = zin_pp_land_forest is_capital = no any_neighbor_state = { is_owned_by = ROOT } }\nNOT = { has_country_flag = zin_pp_nuurlen_asked }\n}`, cost: 25,
    effect: [tip('zin_pp_nuurlen_grant_tt'), hidden('FROM = { set_country_flag = { flag = zin_pp_nuurlen_asked days = 1095 } random_owned_state = { limit = { has_state_flag = zin_pp_land_forest is_capital = no any_neighbor_state = { is_owned_by = ROOT } } save_event_target_as = zin_pp_state } }', 'set_temp_variable = { zin_arg_chance = 55 }', 'zin_pp_cede_ask = yes')].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_nuurlen_grant_tt: '[From.GetName] is asked for a border forest for our moths; a refusal leaves us a claim.' });
  p.askText = 'The Silk-Mother of [zin_pp_asker.GetName] sends a bolt of the red silk that does not fade, and a request: the forest of [zin_pp_state.GetName], for her moths.';
  p.decision({ id: 'dust', icon: 'sun_flowers', title: 'Loose the Swarm', visible: 'has_country_flag = zin_folk_nuurlen', available: 'has_war = yes', cost: 15, cooldown: 180,
    desc: 'Loose the swarms on the enemy.', effect: 'add_timed_idea = { idea = zin_pp_nuurlen_wing_dust days = 60 }', ai: 'base = 40' });
  return p;
}
