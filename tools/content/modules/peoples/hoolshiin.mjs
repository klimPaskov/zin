// The glass-born (Hoolshiin): Where Lightning Strikes (docs/specs/04_mechanics/peoples/hoolshiin.md). New glass-born rise where lightning
// strikes the white sand: storms strike the deserts near the realm and leave glass fields; the born rise there; the folk trust only realms that
// witnessed a strike with them. The shared tree keeps the book of the stroke.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';

export default function hoolshiin() {
  const p = new People('hoolshiin', { name: 'the glass-born', spec: 'docs/specs/04_mechanics/peoples/hoolshiin.md' });
  p.const({ strike: 30, strike_chance: 25 });
  const glass = p.stateValue({ id: 'glass', name: 'A Glass Field', icon: 'crystal_green', flagAt: [70],
    desc: 'Lightning struck this sand and left it glass. Something stirs in it.', mods: { local_supplies: -0.002 } });
  const witness = p.tie({ id: 'witness', name: 'Witnessed the Strike' });
  p.idea('reflect', { name: 'The Glass Reflects', desc: 'Every blow struck at us in the glass fields comes back at the striker.', picture: 'crystal_green', modifier: { army_defence_factor: 0.15 } });

  p.category({ title: 'The Strike', icon: 'crystal_green',
    desc: 'Lightning strikes the deserts around us and leaves glass, and where the glass runs to seventy the born rise from it. We trust only realms that witnessed a strike with us. In the glass fields, every blow comes back at the striker.' });

  p.pulse('set_temp_variable = { zin_t_struck = 0 }', `set_temp_variable_to_random = { var = zin_t_roll min = 0 max = 100 }`, ifb(`check_variable = { zin_t_roll < ${p.constants.strike_chance} }`,
    'random_owned_state = {', 'limit = { any_neighbor_state = { has_state_flag = zin_pp_land_desert } }', 'random_neighbor_state = {', 'limit = { has_state_flag = zin_pp_land_desert }', callv(glass.add, p.c('strike')), 'save_event_target_as = zin_pp_state', 'set_temp_variable = { zin_t_struck = 1 }', '}', '}',
    ifb('check_variable = { zin_t_struck = 1 }', `country_event = { id = ${p.ev(10)} }`)),
    'every_owned_state = { limit = { has_state_flag = zin_pp_land_desert } ' + callv(glass.add, 1).replace(/\n/g, ' ') + ' }');

  p.decision({ id: 'rise', icon: 'crystal_green', title: 'Rise From the Glass', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'The glass field is thick with the born. They rise and claim the sand that made them.', rootTrigger: 'has_country_flag = zin_folk_hoolshiin\nhas_war = no',
    target: 'FROM = {\nhas_state_flag = zin_pp_hoolshiin_glass_70\nzin_state_has_owner = yes\nNOT = { has_state_flag = zin_pp_hoolshiin_asked }\nOWNER = { zin_pp_fair_target = yes }\n}', cost: 20,
    effect: [tip('zin_pp_hoolshiin_rise_tt'), hidden('FROM = { save_event_target_as = zin_pp_state set_state_flag = { flag = zin_pp_hoolshiin_asked days = 730 } }', 'set_temp_variable = { zin_arg_chance = 45 }',
      `if = { limit = { FROM = { OWNER = { ${witness.heldByRoot.replace(/\n/g, ' ')} } } } set_temp_variable = { zin_arg_chance = 75 } }`, 'zin_pp_cede_ask = yes')].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_hoolshiin_rise_tt: 'The owner of [From.GetName] is asked to leave the glass to those born of it; witnesses say yes far more often. A refusal leaves us a claim.' });
  p.askText = 'Shapes of living glass have risen out of the struck sand of [zin_pp_state.GetName] and stand there, catching the sun, sent by [zin_pp_asker.GetName]. They say the glass is theirs, and the sand around it.';
  p.decision({ id: 'settle', icon: 'ember_desert', title: 'Settle the Struck Sand', stateTarget: true, targetArray: 'zin_pp_wild',
    desc: 'No lord holds the struck sand. The born rise and stay.', rootTrigger: 'has_country_flag = zin_folk_hoolshiin', target: 'FROM = { zin_state_has_owner = no impassable = no has_state_flag = zin_pp_hoolshiin_glass_70 }', cost: 20,
    effect: [tip('zin_pp_settle_tt'), hidden('FROM = { save_event_target_as = zin_pp_state }', 'zin_pp_settle = yes')].join('\n'), ai: 'base = 30' });
  p.decision({ id: 'witness', icon: 'eye_watchful', title: 'Call a Witness',
    desc: 'Call a neighbour to stand with us at the next strike and see it.', rootTrigger: 'has_country_flag = zin_folk_hoolshiin',
    target: 'FROM = {\nis_neighbor_of = ROOT\nNOT = { has_war_with = ROOT }\nNOT = { has_variable = zin_pp_hoolshiin_witness_by }\n}', cost: 15, cooldown: 365,
    effect: [tip('zin_pp_hoolshiin_witness_tt'), hidden('save_event_target_as = zin_pp_holder', 'FROM = { save_event_target_as = zin_pp_realm add_opinion_modifier = { target = ROOT modifier = zin_pp_hoolshiin_witnessed } }', callv(witness.add, 100))].join('\n'), ai: 'base = 10' });
  p.opinion('witnessed', { name: 'Witnessed the strike together', value: 30, decay: 0 });
  p.text({ zin_pp_hoolshiin_witness_tt: '[From.GetName] witnesses a strike with us: we trust it, and it will more often leave the glass to us.' });
  p.decision({ id: 'turn_glass', icon: 'crystal_green', title: 'Reflect', visible: 'has_country_flag = zin_folk_hoolshiin', available: 'has_war = yes', cost: 20, cooldown: 365,
    desc: 'Turn every glass field to face the enemy.', effect: 'add_timed_idea = { idea = zin_pp_hoolshiin_reflect days = 120 }', ai: 'base = 50' });

  p.event({ id: 10, kind: 'country', picture: 'ember_lands_storm', title: 'The Strike', fired_by: 'zin_pp_hoolshiin_pulse (a storm struck the desert)',
    desc: 'The storm walked over [zin_pp_state.GetName] last night and struck the sand nine times. This morning there is glass where there was sand, and something in it is warm.', options: [{ text: 'Go and see what woke.', ai: 1 }] });
  return p;
}
