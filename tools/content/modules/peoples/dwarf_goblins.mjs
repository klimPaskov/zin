// Dwarf goblins: Slag and Salvage (docs/specs/04_mechanics/peoples/dwarf_goblins.md). Neither dwarves nor goblins, they squat in spent mines and
// hills beside them, pick the slag and the battlefields, sell the salvage, and a squat of five years becomes a claim and a cession ask; a squat
// in a dwarven hold goes into the dwarves' ledger.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';

export default function dwarfGoblins() {
  const p = new People('dgob', { name: 'the dwarf goblins', spec: 'docs/specs/04_mechanics/peoples/dwarf_goblins.md', folks: ['dwarf_goblins'] });
  p.const({ pick_arms: 150, field_arms: 250, sell_pp: 30 });
  const salvage = p.value({ id: 'salvage', name: 'Salvage', icon: 'mine_cart', start: 20, desc: 'Gear and ore pulled out of other people\'s slag.', mods: { production_speed_buildings_factor: 0.001 } });
  p.dyn('squatters', { name: 'Dwarf-Goblin Squatters', desc: 'Dwarf goblins live in the spent mines of this land and will not leave.', icon: 'mine_cart', state: true, lines: [['local_supplies', -0.05]] });

  p.category({ title: 'Slag and Salvage', icon: 'mine_cart',
    desc: 'We live on what others dig and leave. We squat in the spent mines of the hills around us, pick their slag and the leavings of every battle, and sell the salvage to whoever is at war. A squat of five years is ours to claim.' });

  p.pulse('every_owned_state = {', 'every_neighbor_state = {', 'limit = { has_state_flag = zin_pp_dgob_squat }', 'add_to_variable = { zin_pp_dgob_years = 0.0834 }', '}', '}');

  p.decision({ id: 'squat', icon: 'mine_cart', title: 'Squat a Spent Mine', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'Move into the old workings in the hill beyond the border.', rootTrigger: 'has_country_flag = zin_folk_dwarf_goblins',
    target: 'FROM = {\nzin_pp_land_highland = yes\nNOT = { has_state_flag = zin_pp_dgob_squat }\nzin_state_has_owner = yes\n}', cost: 15,
    effect: [tip('zin_pp_dgob_squat_tt'), hidden('FROM = { set_state_flag = zin_pp_dgob_squat set_variable = { zin_pp_dgob_years = 0 } add_dynamic_modifier = { modifier = zin_pp_dgob_squatters } }',
      'FROM = { OWNER = { save_event_target_as = zin_pp_dgob_owner } }', 'if = { limit = { event_target:zin_pp_dgob_owner = { has_country_flag = zin_folk_dwarves } } event_target:zin_pp_dgob_owner = { save_event_target_as = zin_pp_holder } save_event_target_as = zin_pp_realm event_target:zin_pp_holder = { set_temp_variable = { zin_arg_value = 15 } zin_pp_dwarves_tie_ledger = yes } }')].join('\n'),
    ai: 'base = 15' });
  p.text({ zin_pp_dgob_squat_tt: 'Our folk squat in the old workings of [From.GetName]; a dwarven owner writes it in its ledger against us.' });
  p.decision({ id: 'pick', icon: 'mine_cart', title: 'Pick the Slag', visible: 'has_country_flag = zin_folk_dwarf_goblins', available: 'any_owned_state = { any_neighbor_state = { has_state_flag = zin_pp_dgob_squat } }', cost: 0, cooldown: 120,
    desc: 'Send the pickers through the slag of every squat.', effect: [callv(salvage.add, 15), `add_equipment_to_stockpile = { type = zin_arms_equipment amount = ${p.constants.pick_arms} }`].join('\n'), ai: 'base = 20' });
  p.decision({ id: 'field', icon: 'sword_shield', title: 'Pick a Battlefield', visible: 'has_country_flag = zin_folk_dwarf_goblins', available: 'any_neighbor_country = { has_war = yes }', cost: 0, cooldown: 180,
    desc: 'A war next door leaves a field full of iron.', effect: [callv(salvage.add, 25), `add_equipment_to_stockpile = { type = zin_arms_equipment amount = ${p.constants.field_arms} }`].join('\n'), ai: 'base = 25' });
  p.decision({ id: 'sell', icon: 'coin_chest', title: 'Sell the Salvage',
    desc: 'A realm at war will pay for arms, whoever made them.', rootTrigger: `has_country_flag = zin_folk_dwarf_goblins\n${ge(salvage.var, 20)}`,
    target: 'FROM = {\nhas_war = yes\nNOT = { has_war_with = ROOT }\nNOT = { tag = ROOT }\nis_neighbor_of = ROOT\n}', cost: 0, cooldown: 120,
    effect: [callv(salvage.add, -20), `add_political_power = ${p.constants.sell_pp}`, 'FROM = { add_equipment_to_stockpile = { type = zin_arms_equipment amount = 300 } }'].join('\n'), ai: 'base = 20' });
  p.decision({ id: 'claim', icon: 'charter_old', title: 'Claim the Squat', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'We have lived in these workings five years. They are ours.', rootTrigger: 'has_country_flag = zin_folk_dwarf_goblins\nhas_war = no',
    target: 'FROM = {\nhas_state_flag = zin_pp_dgob_squat\ncheck_variable = { zin_pp_dgob_years > 4.9 }\nzin_state_has_owner = yes\nNOT = { has_state_flag = zin_pp_dgob_asked }\nOWNER = { zin_pp_fair_target = yes }\n}', cost: 20,
    effect: [tip('zin_pp_dgob_claim_tt'), hidden('FROM = { save_event_target_as = zin_pp_state set_state_flag = { flag = zin_pp_dgob_asked days = 730 } }', 'set_temp_variable = { zin_arg_chance = 40 }', 'zin_pp_cede_ask = yes')].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_dgob_claim_tt: 'The owner of [From.GetName] is asked to leave the squatted hills to us; a refusal leaves us a claim.' });
  p.askText = 'The dwarf goblins in the old workings of [zin_pp_state.GetName] have been there five years, they say, which makes the workings theirs by the custom of [zin_pp_asker.GetName]. Nobody knew they had such a custom.';
  return p;
}
