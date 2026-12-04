// The small folk: Hearth and Hedge (docs/specs/04_mechanics/peoples/small_folk.md). The small folk grow by families, not armies: their hearths spread
// into the neighbours' farmland under hedge-law, a field hedged to eighty is bought, and when they are attacked every hearth takes up hedge-bills.
// Their people name and homeland are open in the vault; former labels are never used.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';

export default function smallFolk() {
  const p = new People('small', { name: 'the small folk', spec: 'docs/specs/04_mechanics/peoples/small_folk.md', folks: ['small_folk'] });
  p.const({ hearth_start: 60, family: 15, hedge_month: 1 });
  const hearth = p.value({ id: 'hearth', name: 'The Hearth', icon: 'granary', start: 'hearth_start', centre: 50, desc: 'The plenty of the small folk\'s homes. A full hearth sends families over the hedge.', mods: { stability_factor: 0.002, monthly_population: 0.002 } });
  const hedge = p.stateValue({ id: 'hedge', name: 'Hedged Fields', icon: 'farm_sowing', flagAt: [80],
    desc: 'Families of the small folk farm here under their own hedge-law. Their fields are the best kept in the land.', mods: { local_supplies: 0.002 } });
  p.idea('rising', { name: 'The Rising of the Hedges', desc: 'Every grown soul of the small folk has taken up a hedge-bill. Nobody expected it.', picture: 'spear_levy', modifier: { recruitable_population_factor: 0.5, army_defence_factor: 0.15 } });
  p.idea('aside', { name: 'Keeping Out of It', desc: 'The small folk have shut their gates and gone on with the harvest.', picture: 'farm_sowing', modifier: { stability_factor: 0.1, war_support_factor: -0.2 } });

  p.category({ title: 'Hearth and Hedge', icon: 'granary',
    desc: 'The hearth stands at [?zin_pp_small_hearth|0]. We grow by families, not armies: a full hearth sends families over the hedge into the neighbours\' farmland, and a field hedged to eighty can be bought. When a war comes near we keep out of it; when it comes to us, every hearth rises.' });

  p.pulse(ifb('has_war = no', callv(hearth.add, 1)), 'every_owned_state = {', 'every_neighbor_state = {', `limit = { has_variable = ${hedge.var} ${lt(hedge.var, 100)} }`, callv(hedge.add, p.c('hedge_month')), '}', '}',
    ifb('has_defensive_war = yes\nNOT = { has_idea = zin_pp_small_rising }\nNOT = { has_country_flag = zin_pp_small_risen }', 'set_country_flag = { flag = zin_pp_small_risen days = 1825 }', `country_event = { id = ${p.ev(10)} }`));

  p.decision({ id: 'family', icon: 'farm_sowing', title: 'Send a Family Over the Hedge', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'A young family takes a cart over the hedge to a farm across the border.', rootTrigger: `has_country_flag = zin_folk_small_folk\n${ge(hearth.var, 40)}`,
    target: `FROM = {\nOR = {\nhas_state_flag = zin_pp_land_plains\nhas_state_flag = zin_pp_land_hills\n}\n${lt(hedge.var, 100)}\nNOT = { has_state_flag = zin_pp_small_sent }\n}`, cost: 10,
    effect: [tip('zin_pp_small_family_tt'), hidden('FROM = {', callv(hedge.add, p.c('family')), 'set_state_flag = { flag = zin_pp_small_sent days = 90 }', '}', callv(hearth.add, -5))].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_small_family_tt: 'Families of ours settle in [From.GetName] (15); our hearth gives up 5.' });
  p.decision({ id: 'buy', icon: 'coin_chest', title: 'Buy the Field', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'The land is our families\' already in all but the deed. Offer to buy it.', rootTrigger: 'has_country_flag = zin_folk_small_folk\nhas_war = no',
    target: 'FROM = {\nhas_state_flag = zin_pp_small_hedge_80\nzin_state_has_owner = yes\nis_capital = no\nNOT = { has_state_flag = zin_pp_small_asked }\nOWNER = { zin_pp_fair_target = yes }\n}', cost: 60,
    effect: [tip('zin_pp_small_buy_tt'), hidden('FROM = { save_event_target_as = zin_pp_state set_state_flag = { flag = zin_pp_small_asked days = 730 } }', 'set_temp_variable = { zin_arg_chance = 60 }',
      'if = { limit = { FROM = { OWNER = { has_country_flag = zin_folk_men } } } set_temp_variable = { zin_arg_chance = 70 } }', 'zin_pp_cede_ask = yes')].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_small_buy_tt: 'The owner of [From.GetName] is offered our silver for the deed of the hedged fields; a refusal leaves us a claim.' });
  p.askText = 'A delegation of the small folk of [zin_pp_asker.GetName], in their best coats, has come with a purse of silver and a very long list of the families who farm [zin_pp_state.GetName]. They would like to buy the deed.';
  p.decision({ id: 'keep_out', icon: 'farm_sowing', title: 'Keep Out of It', visible: 'has_country_flag = zin_folk_small_folk', available: 'has_war = no\nany_neighbor_country = { has_war = yes }', cost: 10, cooldown: 365,
    desc: 'Shut the gates and get on with the harvest.', effect: 'add_timed_idea = { idea = zin_pp_small_aside days = 365 }', ai: 'base = 30' });

  p.event({ id: 10, kind: 'country', picture: 'beat_crowns_levies', title: 'The Rising of the Hedges', fired_by: 'zin_pp_small_pulse (the realm was attacked)',
    desc: 'They came over the border thinking the small folk would hide. Every grown soul has taken a hedge-bill or a bow down from the wall instead.',
    options: [{ text: 'Every hedge a wall.', ai: 1, effect: ['add_timed_idea = { idea = zin_pp_small_rising days = 365 }', callv(hearth.add, -30)] }] });
  return p;
}
