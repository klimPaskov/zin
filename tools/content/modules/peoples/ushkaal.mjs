// The Kaathrel (Ushkaal): the Brood's Web (docs/specs/04_mechanics/peoples/ushkaal.md). The brood strings its roads through the canopy of its own
// and the neighbours' forests and hears every step below; strangers in the web are struck from above; a forest strung to a hundred whose owner
// cannot hold it is the brood's. The shared tree keeps the clutch and the strand.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';

export default function ushkaal() {
  const p = new People('ushkaal', { name: 'the Kaathrel brood', spec: 'docs/specs/04_mechanics/peoples/ushkaal.md' });
  p.const({ strand: 20, own_month: 3, silk_pp: 20 });
  const strand = p.stateValue({ id: 'strand', name: 'The Web', icon: 'ward_circle', flagAt: [50, 100],
    desc: 'The brood\'s strands run through the canopy above this land. Every step below is felt.', mods: { local_supplies: -0.002 } });
  p.dyn('web', { name: 'Strangers in the Web', desc: 'The brood strikes from the canopy at every host it did not invite.', icon: 'ward_circle', state: true,
    enable: 'zin_state_has_controller = yes\nCONTROLLER = { NOT = { has_country_flag = zin_folk_ushkaal } }', lines: [['attrition_for_controller', 0.1], ['army_speed_factor_for_controller', -0.1]] });

  p.category({ title: 'The Web', icon: 'ward_circle',
    desc: 'The brood strings its roads through the canopy and hears every step below. Strangers in the web are struck from above; a forest strung to a hundred is the brood\'s whenever its owner cannot hold it, and its owner may simply give it up.' });

  p.pulse('every_owned_state = {', callv(strand.add, p.c('own_month')), '}', 'every_owned_state = {', 'every_neighbor_state = {', `limit = { ${ge(strand.var, 50)} NOT = { has_dynamic_modifier = { modifier = zin_pp_ushkaal_web } } }`, 'add_dynamic_modifier = { modifier = zin_pp_ushkaal_web }', '}', '}',
    'every_owned_state = {', `limit = { ${ge(strand.var, 50)} NOT = { has_dynamic_modifier = { modifier = zin_pp_ushkaal_web } } }`, 'add_dynamic_modifier = { modifier = zin_pp_ushkaal_web }', '}');

  p.decision({ id: 'string', icon: 'ward_circle', title: 'String a Strand', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'String the next road through the canopy beyond the border.', rootTrigger: 'has_country_flag = zin_folk_ushkaal',
    target: `FROM = {\nhas_state_flag = zin_pp_land_forest\n${lt(strand.var, 100)}\nNOT = { has_state_flag = zin_pp_ushkaal_strung }\n}`, cost: 15,
    effect: [tip('zin_pp_ushkaal_string_tt'), hidden('FROM = {', callv(strand.add, p.c('strand')), 'set_state_flag = { flag = zin_pp_ushkaal_strung days = 120 }', '}')].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_ushkaal_string_tt: 'The web over [From.GetName] grows by 20.' });
  p.decision({ id: 'silent', icon: 'forest_ancient', title: 'Take the Silent Jungle', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'The forest beyond is all web. Tell its owner the brood keeps it now.', rootTrigger: 'has_country_flag = zin_folk_ushkaal\nhas_war = no',
    target: 'FROM = {\nhas_state_flag = zin_pp_ushkaal_strand_100\nzin_state_has_owner = yes\nNOT = { has_state_flag = zin_pp_ushkaal_asked }\nOWNER = { zin_pp_fair_target = yes }\n}', cost: 20,
    effect: [tip('zin_pp_ushkaal_silent_tt'), hidden('FROM = { save_event_target_as = zin_pp_state set_state_flag = { flag = zin_pp_ushkaal_asked days = 730 } }', 'set_temp_variable = { zin_arg_chance = 50 }', 'zin_pp_cede_ask = yes')].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_ushkaal_silent_tt: 'The owner of [From.GetName] is asked to leave the webbed forest to the brood; a refusal leaves us a claim.' });
  p.askText = 'Nobody who goes into the forest of [zin_pp_state.GetName] comes out now. A thread came down from the canopy into our camp this morning with a message knotted in it from [zin_pp_asker.GetName]: the forest is the brood\'s.';
  p.decision({ id: 'milk', icon: 'healer_herbs', title: 'Milk the Halls', visible: 'has_country_flag = zin_folk_ushkaal', cost: 0, cooldown: 180,
    desc: 'Sell venom and silk to the traders at the forest\'s edge.', effect: `add_political_power = ${p.constants.silk_pp}\nadd_equipment_to_stockpile = { type = zin_arms_equipment amount = 50 }`, ai: 'base = 20' });
  return p;
}
