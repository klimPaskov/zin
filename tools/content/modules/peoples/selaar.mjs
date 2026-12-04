// The Ossaruun (Selaar): the Rut and the Herd-Peace (docs/specs/04_mechanics/peoples/selaar.md). For most of the year the bone-thickets keep
// the herd-peace and their herds graze into the neighbours' woods; in the rut (the autumn quarter) they fight each other for the widest crown
// and anyone in their forests, and land changes hands. The shared tree keeps the moot and the shed.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';

export default function selaar() {
  const p = new People('selaar', { name: 'the Ossaruun herds', spec: 'docs/specs/04_mechanics/peoples/selaar.md' });
  p.const({ crown_start: 50, graze: 20, duel_roll: 40, duel_win: 20, duel_lose: -20 });
  // The rut: the ninth to the eleventh month of every year (global.zin_pp_month, kept by the people-wide tick).
  p.trigger('in_rut', 'check_variable = { global.zin_pp_month > 8 }\ncheck_variable = { global.zin_pp_month < 12 }');
  const crown = p.value({ id: 'crown', name: 'The Widest Crown', icon: 'white_deer', start: 'crown_start', centre: 50,
    desc: 'The width of the ruler\'s shed crown: the standing at the moot, won and lost in the duels of the rut.', mods: { army_attack_factor: 0.002, stability_factor: 0.001 } });
  const range = p.stateValue({ id: 'range', name: 'The Herd\'s Range', icon: 'white_deer', flagAt: [80],
    desc: 'The Ossaruun herds graze this wood. In the rut, nobody walks it safely.', mods: { local_supplies: -0.002 } });
  p.dyn('rut_wood', { name: 'The Rut in the Wood', desc: 'The bone-thickets fight anything that walks among them in the rut.', icon: 'white_deer', state: true,
    enable: 'zin_pp_selaar_in_rut = yes\nzin_state_has_controller = yes\nCONTROLLER = { NOT = { has_country_flag = zin_folk_selaar } }', lines: [['attrition_for_controller', 0.1]] });
  p.idea('rut', { name: 'The Rut', desc: 'Our bone has grown edged and brittle. We fight everything.', picture: 'white_deer', modifier: { army_attack_factor: 0.2, army_defence_factor: -0.05 } });

  p.category({ title: 'Rut and Peace', icon: 'white_deer',
    desc: 'The widest crown stands at [?zin_pp_selaar_crown|0]. For most of the year we keep the herd-peace and the herds graze into the neighbours\' woods; a wood grazed to eighty for two years is ours to claim. In the rut, the ninth to the eleventh month, we fight: duels for the crown with other herds, and the wild running of the rut into the woods we graze.' });

  p.pulse(ifb('zin_pp_selaar_in_rut = yes\nNOT = { has_idea = zin_pp_selaar_rut }', 'add_timed_idea = { idea = zin_pp_selaar_rut days = 90 }'),
    'every_owned_state = {', 'limit = { has_state_flag = zin_pp_land_forest }', 'every_neighbor_state = {', `limit = { has_state_flag = zin_pp_land_forest ${ge(range.var, 30)} NOT = { has_dynamic_modifier = { modifier = zin_pp_selaar_rut_wood } } }`, 'add_dynamic_modifier = { modifier = zin_pp_selaar_rut_wood }', '}', '}',
    'every_owned_state = {', 'every_neighbor_state = {', `limit = { has_state_flag = zin_pp_selaar_range_80 NOT = { is_owned_by = event_target:zin_pp_self } }`, 'add_to_variable = { zin_pp_selaar_months = 1 }', '}', '}');

  p.decision({ id: 'graze', icon: 'herds', title: 'Graze Outward', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'Lead the herds into the wood beyond the border. The herd-peace holds; the grass does not.', rootTrigger: 'has_country_flag = zin_folk_selaar\nzin_pp_selaar_in_rut = no',
    target: `FROM = {\nhas_state_flag = zin_pp_land_forest\n${lt(range.var, 100)}\nNOT = { has_state_flag = zin_pp_selaar_grazed }\n}`, cost: 15,
    effect: [tip('zin_pp_selaar_graze_tt'), hidden('FROM = {', callv(range.add, p.c('graze')), 'set_state_flag = { flag = zin_pp_selaar_grazed days = 180 }', '}')].join('\n'), ai: 'base = 15' });
  p.text({ zin_pp_selaar_graze_tt: 'Our herds graze further into [From.GetName] (20).' });

  p.decision({ id: 'claim', icon: 'white_deer', title: 'Claim the Grazing', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'The herds have grazed this wood two years. Ask for it in the herd-peace.', rootTrigger: 'has_country_flag = zin_folk_selaar\nzin_pp_selaar_in_rut = no',
    target: 'FROM = {\nhas_state_flag = zin_pp_selaar_range_80\ncheck_variable = { zin_pp_selaar_months > 23 }\nzin_state_has_owner = yes\nNOT = { has_state_flag = zin_pp_selaar_asked }\nOWNER = { zin_pp_fair_target = yes }\n}', cost: 25,
    effect: [tip('zin_pp_selaar_claim_tt'), hidden('FROM = { save_event_target_as = zin_pp_state set_state_flag = { flag = zin_pp_selaar_asked days = 730 } }', 'set_temp_variable = { zin_arg_chance = 35 }', 'zin_pp_cede_ask = yes')].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_selaar_claim_tt: 'The owner of [From.GetName] is asked to leave the grazing to the herd; a refusal leaves us a claim to take in the rut.' });
  p.askText = 'A crowned thicket of [zin_pp_asker.GetName] stood at the edge of [zin_pp_state.GetName] in the herd-peace and spoke for the herd: the wood is grazed by their deer and their own bone grows in it. They ask for it now, before the rut.';

  p.decision({ id: 'run_wild', icon: 'wild_hunt', title: 'The Rut Runs Wild', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'The rut is on us and the wood we graze is held by strangers. Run it.', rootTrigger: 'has_country_flag = zin_folk_selaar\nzin_pp_selaar_in_rut = yes\nhas_war = no\nhas_border_war = no',
    target: 'FROM = {\nOR = {\nis_claimed_by = ROOT\nhas_state_flag = zin_pp_selaar_range_80\n}\nzin_state_has_owner = yes\nOWNER = { zin_pp_fair_target = yes has_border_war = no }\n}', cost: 30,
    effect: [tip('zin_pp_selaar_run_tt'), hidden('FROM = {', 'save_event_target_as = zin_pp_state', 'random_neighbor_state = { limit = { is_owned_by = ROOT } save_event_target_as = zin_pp_from }', '}', 'if = { limit = { has_event_target = zin_pp_from } zin_pp_selaar_border_war = yes }')].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_selaar_run_tt: 'A border war for [From.GetName] alone, in the rut; the wood is ours if we win.' });
  p.borderWar('border_war', { modifier: 0.2, win: p.ev(50), lose: p.ev(51), cancel: p.ev(52) });

  p.decision({ id: 'duel', icon: 'white_deer', title: 'Rut-Duel',
    desc: 'Meet another herd\'s crown in the rut. The wider crown keeps the moot; the narrower herd follows it.', rootTrigger: 'has_country_flag = zin_folk_selaar\nzin_pp_selaar_in_rut = yes\nNOT = { has_country_flag = zin_pp_selaar_dueled }',
    target: 'FROM = {\nhas_country_flag = zin_folk_selaar\nNOT = { tag = ROOT }\nhas_war = no\nzin_pp_fair_target = yes\nNOT = { is_subject_of = ROOT }\n}', cost: 20,
    effect: [tip('zin_pp_selaar_duel_tt'), hidden('set_country_flag = { flag = zin_pp_selaar_dueled days = 300 }',
      `set_temp_variable = { zin_t_a = ${crown.var} }`, `set_temp_variable_to_random = { var = zin_t_r min = 0 max = ${p.constants.duel_roll} }`, 'add_to_temp_variable = { zin_t_a = zin_t_r }',
      `FROM = { set_temp_variable = { zin_t_b = ${crown.var} } }`, `set_temp_variable_to_random = { var = zin_t_r min = 0 max = ${p.constants.duel_roll} }`, 'add_to_temp_variable = { zin_t_b = zin_t_r }',
      'if = {', 'limit = { check_variable = { zin_t_a > zin_t_b } }', callv(crown.add, p.c('duel_win')), 'FROM = {', callv(crown.add, p.c('duel_lose')), '}',
      'if = { limit = { FROM = { is_subject = no num_subjects < 1 } } set_autonomy = { target = FROM autonomy_state = zin_autonomy_tributary_hold end_wars = no } }', `country_event = { id = ${p.ev(10)} }`, '}',
      'else = {', callv(crown.add, p.c('duel_lose')), 'FROM = {', callv(crown.add, p.c('duel_win')), '}', `country_event = { id = ${p.ev(11)} }`, '}')].join('\n'),
    ai: `base = 0\nmodifier = {\nadd = 15\n${ge(crown.var, 60)}\n}` });
  p.text({ zin_pp_selaar_duel_tt: 'The crowns meet: the width of each crown and the fury of the duel decide. If we win, the herd of [From.GetName] follows ours.' });

  p.event({ id: 10, kind: 'country', picture: 'generic_wilds', title: 'The Wider Crown', fired_by: 'zin_pp_selaar_duel (won)', desc: 'The two crowns locked in the clearing until one cracked. Ours held, and the other herd follows us now.', options: [{ text: 'Shed the crown in spring and grow it wider.', ai: 1 }] });
  p.event({ id: 11, kind: 'country', picture: 'generic_wilds', title: 'The Narrower Crown', fired_by: 'zin_pp_selaar_duel (lost)', desc: 'Our crown cracked first. The herd watched in silence.', options: [{ text: 'The bone will grow again.', ai: 1 }] });
  p.event({ id: 50, kind: 'country', picture: 'generic_wilds', title: 'The Wood Is the Herd\'s', fired_by: 'zin_pp_selaar_border_war (won)', desc: 'The rut ran through the wood and the strangers left it. The herd grazes it freely now.', options: [{ text: 'Let the herd-peace return.', ai: 1 }] });
  p.event({ id: 51, kind: 'country', picture: 'generic_wilds', title: 'The Rut Broken', fired_by: 'zin_pp_selaar_border_war (lost)', desc: 'They held the wood with fire and spears, and the rut broke against them.', options: [{ text: 'Next autumn.', ai: 1 }] });
  p.event({ id: 52, kind: 'country', picture: 'generic_wilds', title: 'The Rut Passes', fired_by: 'zin_pp_selaar_border_war (cancelled)', desc: 'The rut passed before the fight was settled.', options: [{ text: 'Keep the herd-peace.', ai: 1 }] });
  return p;
}
