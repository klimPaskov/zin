// Dunorar, the forge giants: Commissions and Collateral (docs/specs/04_mechanics/peoples/dunorar.md). The one-eyed forge giants work to
// commission for any realm that can pay; a client that pays late pledges a state, and a pledge unpaid for a year is kept. The shared tree keeps
// the banked fire.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';

export default function dunorar() {
  const p = new People('dunorar', { name: 'the forge giants', spec: 'docs/specs/04_mechanics/peoples/dunorar.md' });
  p.const({ arms: 500, owed: 30, price_pp: 60, owed_month: 1 });
  const owed = p.tie({ id: 'owed', name: 'A Forge Commission Owed' });
  p.idea('blades', { name: 'Giant-Forged Blades', desc: 'Our hosts carry blades forged by one-eyed giants at the lava\'s edge.', picture: 'forge_anvil', modifier: { army_attack_factor: 0.08 } });
  p.idea('cracked', { name: 'Cracked Blades', desc: 'The forge giants\' blades we did not pay for have begun to crack.', picture: 'chain_broken', modifier: { army_attack_factor: -0.08 } });
  p.dyn('pledged', { name: 'Pledged to the Forge', desc: 'This land is pledged to the forge giants against a debt.', icon: 'forge_anvil', state: true, lines: [['local_supplies', -0.02]] });

  p.category({ title: 'The Commissions', icon: 'forge_anvil',
    desc: 'We forge to commission for any realm that can pay, and keep the price of every blade in our heads. A client that does not pay pledges a state, and a pledge unpaid for a year is ours.' });

  p.onTied(owed, `add_to_variable = { ${owed.var} = ${p.constants.owed_month} }`, `clamp_variable = { var = ${owed.var} min = 0 max = 100 }`,
    ifb('any_owned_state = { has_state_flag = zin_pp_dunorar_pledge }\ncheck_variable = { zin_pp_dunorar_owed > 70 }', `var:${owed.var}_by = { save_event_target_as = zin_pp_holder }`,
      'random_owned_state = { limit = { has_state_flag = zin_pp_dunorar_pledge } clr_state_flag = zin_pp_dunorar_pledge remove_dynamic_modifier = { modifier = zin_pp_dunorar_pledged } transfer_state_to = event_target:zin_pp_holder }',
      `clear_variable = ${owed.var}`, `clear_variable = ${owed.var}_by`, 'add_ideas = zin_pp_dunorar_cracked'));

  p.decision({ id: 'commission', icon: 'forge_anvil', title: 'Take a Commission',
    desc: 'A realm wants giant-forged arms. Open the eye on the hottest forge.', rootTrigger: 'has_country_flag = zin_folk_dunorar',
    target: 'FROM = {\nNOT = { tag = ROOT }\nNOT = { has_war_with = ROOT }\nOR = {\nis_neighbor_of = ROOT\nzin_pp_same_land = yes\n}\nNOT = { has_variable = zin_pp_dunorar_owed_by }\nNOT = { has_idea = zin_pp_dunorar_cracked }\n}', cost: 10, cooldown: 180,
    effect: [tip('zin_pp_dunorar_commission_tt'), hidden('save_event_target_as = zin_pp_holder', 'FROM = { save_event_target_as = zin_pp_realm }', `FROM = { country_event = { id = ${p.ev(10)} days = 90 } }`)].join('\n'), ai: 'base = 15' });
  p.text({ zin_pp_dunorar_commission_tt: 'In three months [From.GetName] receives 500 giant-forged arms and a year of giant blades, and owes us their price.' });
  p.decision({ id: 'price', icon: 'coin_chest', title: 'Ask for the Price',
    desc: 'The blades were delivered. The price is due.', rootTrigger: 'has_country_flag = zin_folk_dunorar',
    target: `FROM = {\n${owed.heldByRoot}\nNOT = { any_owned_state = { has_state_flag = zin_pp_dunorar_pledge } }\nNOT = { has_country_flag = zin_pp_dunorar_asked }\n}`, cost: 5,
    effect: [tip('zin_pp_dunorar_price_tt'), hidden('save_event_target_as = zin_pp_holder', 'FROM = { save_event_target_as = zin_pp_realm set_country_flag = { flag = zin_pp_dunorar_asked days = 180 } }', `FROM = { country_event = { id = ${p.ev(11)} } }`)].join('\n'), ai: 'base = 30' });
  p.text({ zin_pp_dunorar_price_tt: '[From.GetName] pays the price in authority and ore, or pledges a border state that we keep if the debt runs on.' });

  p.event({ id: 10, kind: 'country', picture: 'beat_traders_road', title: 'Carts From the Forge', fired_by: 'zin_pp_dunorar_commission',
    desc: 'The carts of [zin_pp_holder.GetName] came down from the fire mountains loaded with blades as long as a man. The giants will want paying.',
    options: [
      { text: 'Take the blades.', ai: 'base = 70', tip: 'We gain 500 arms and a year of giant blades, and owe the forge their price.', effect: [`add_equipment_to_stockpile = { type = zin_arms_equipment amount = ${p.constants.arms} }`, 'add_timed_idea = { idea = zin_pp_dunorar_blades days = 365 }', 'event_target:zin_pp_holder = {', callv(owed.add, p.c('owed')), '}'] },
      { text: 'Send the carts back.', ai: 30 },
    ] });
  p.event({ id: 11, kind: 'country', picture: 'golden_court', title: 'The Price of the Blades', fired_by: 'zin_pp_dunorar_price',
    desc: 'A one-eyed giant of [zin_pp_holder.GetName] has come to our gate to name the price. He knows the weight of every blade to the ounce.',
    options: [
      { text: 'Pay the price.', ai: 'base = 50', trigger: [`has_political_power > ${p.constants.price_pp - 1}`], tip: 'We pay 60 authority, and owe the forge nothing.', effect: [`add_political_power = -${p.constants.price_pp}`, `event_target:zin_pp_holder = { add_political_power = ${p.constants.price_pp} }`, 'clear_variable = zin_pp_dunorar_owed', 'clear_variable = zin_pp_dunorar_owed_by'] },
      { text: 'Pledge a border land.', ai: 'base = 50', trigger: ['any_owned_state = { is_capital = no }'], tip: 'A state is pledged to the forge; if the debt runs past seventy, the forge keeps it.',
        effect: ['random_owned_state = { limit = { is_capital = no } set_state_flag = zin_pp_dunorar_pledge add_dynamic_modifier = { modifier = zin_pp_dunorar_pledged } }'] },
    ] });
  return p;
}
