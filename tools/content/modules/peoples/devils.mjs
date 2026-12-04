// The devil of Ergos: the Caldera and the Skull (docs/specs/04_mechanics/peoples/devils.md). The devil holds its caldera by dread and thralls; it
// can be killed, and its skull then waits for the lava rite (who performs it is open: the text leaves it to the thralls). Devils are their own
// people, one kind (answer 262), apart from the demons' kinds: the Throat's breath is the devil's own mark on the land, not the demons' burning.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';

export default function devils() {
  const p = new People('devil', { name: 'the devil of Ergos', spec: 'docs/specs/04_mechanics/peoples/devils.md', folks: ['devils'] });
  p.const({ dread_start: 50, dread_add: 15, thrall_at: 60, breath: 20 });
  const dread = p.value({ id: 'dread', name: 'Dread of the Caldera', icon: 'demon_horn', start: 'dread_start', centre: 50,
    desc: 'How far the fear of the devil reaches. Its thralls kneel to it; its neighbours sleep badly.', mods: { army_attack_factor: 0.002, stability_factor: 0.001 } });
  const thrall = p.tie({ id: 'thrall', name: 'Thrall of the Caldera' });
  p.dyn('dreading', { name: 'The Caldera\'s Dread', desc: 'The devil of Ergos is near. Nobody here sleeps well.', icon: 'demon_horn', lines: [['stability_factor', -0.05]] });
  const breath = p.stateValue({ id: 'breath', name: 'The Throat\'s Breath', icon: 'ember_desert', flagAt: [60],
    desc: 'Hot breath rises from cracks the devil of Ergos opened under this land. Wells boil and the fields crack.', mods: { local_supplies: -0.003, local_manpower: -0.003 } });
  p.dyn('scalded', { name: 'Scalding Ground', desc: 'Hosts that are not the devil\'s thralls scald their feet on this ground.', icon: 'ember_desert', state: true,
    enable: 'zin_state_has_controller = yes\nCONTROLLER = { NOT = { has_country_flag = zin_folk_devils } }', lines: [['attrition_for_controller', 0.08]] });
  p.idea('eruption', { name: 'The Caldera Wakes', desc: 'The caldera breathes fire on every enemy in its land.', picture: 'ember_desert', modifier: { army_defence_factor: 0.2, enemy_army_speed_factor: -0.1 } });

  p.category({ title: 'The Caldera', icon: 'demon_horn',
    desc: 'The dread of the caldera stands at [?zin_pp_devil_dread|0]. Spread dread over the neighbours, and a realm that has felt it long enough kneels as a thrall. The caldera\'s breath burns the land beside it, and at war the caldera wakes.' });

  p.onTied(thrall, `var:${thrall.var}_by = { add_political_power = 2 }`, 'add_political_power = -1');

  p.decision({ id: 'spread', icon: 'demon_horn', title: 'Spread Dread',
    desc: 'Let the devil be seen above the caldera at night, wings open.', rootTrigger: 'has_country_flag = zin_folk_devils',
    target: 'FROM = {\nis_neighbor_of = ROOT\nNOT = { has_dynamic_modifier = { modifier = zin_pp_devil_dreading } }\n}', cost: 20, cooldown: 90,
    effect: [tip('zin_pp_devil_spread_tt'), hidden('FROM = { add_dynamic_modifier = { modifier = zin_pp_devil_dreading days = 365 } add_to_variable = { zin_pp_devil_felt = 20 } }', callv(dread.add, p.c('dread_add')))].join('\n'), ai: 'base = 15' });
  p.text({ zin_pp_devil_spread_tt: '[From.GetName] loses calm for a year and feels the dread more; our dread grows by 15.' });
  p.decision({ id: 'thrall', icon: 'black_compact', title: 'Take a Thrall',
    desc: 'The realm beside the caldera has felt the dread long enough. It kneels.', rootTrigger: `has_country_flag = zin_folk_devils\n${ge(dread.var, p.constants.thrall_at)}`,
    target: `FROM = {\nis_neighbor_of = ROOT\ncheck_variable = { zin_pp_devil_felt > 59 }\nNOT = { has_variable = zin_pp_devil_thrall_by }\nis_subject = no\nzin_pp_fair_target = yes\n}`, cost: 50,
    effect: [tip('zin_pp_devil_thrall_tt'), hidden('save_event_target_as = zin_pp_holder', 'FROM = { save_event_target_as = zin_pp_realm }', callv(thrall.add, 100), 'set_autonomy = { target = FROM autonomy_state = zin_autonomy_tributary_hold end_wars = no }')].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_devil_thrall_tt: '[From.GetName] kneels to the caldera as a thrall.' });
  p.decision({ id: 'breathe', icon: 'ember_desert', title: 'Breathe the Throat', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'Open the Throat under the land beside the caldera.', rootTrigger: 'has_country_flag = zin_folk_devils',
    target: 'FROM = {\nNOT = { has_state_flag = zin_pp_devil_breathed }\n}', cost: 25,
    effect: [tip('zin_pp_devil_breathe_tt'), hidden('FROM = {', callv(breath.add, p.c('breath')), 'set_state_flag = { flag = zin_pp_devil_breathed days = 180 }', ifb('has_state_flag = zin_pp_devil_breath_60\nNOT = { has_dynamic_modifier = { modifier = zin_pp_devil_scalded } }', 'add_dynamic_modifier = { modifier = zin_pp_devil_scalded }'), '}')].join('\n'), ai: 'base = 10' });
  p.text({ zin_pp_devil_breathe_tt: 'The Throat breathes under [From.GetName] (20); from sixty, hosts that are not ours scald there.' });
  p.decision({ id: 'wake', icon: 'ember_desert', title: 'Wake the Caldera', visible: 'has_country_flag = zin_folk_devils', available: 'has_war = yes', cost: 25, cooldown: 365,
    desc: 'The caldera breathes on every enemy in its land.', effect: 'add_timed_idea = { idea = zin_pp_devil_eruption days = 90 }', ai: 'base = 50' });
  return p;
}
