// Nyelith, the ghosts of the Lost Lands: the Stillness of the Shore (docs/specs/04_mechanics/peoples/nyelith.md). The ghosts are held back by
// the stillness of the black sea and keep the shore only where it reaches; the realm grows by stilling more shore. The shared tree keeps the
// archive of names. Nothing here says more of the souls than the vault does.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';

export default function nyelith() {
  const p = new People('nyelith', { name: 'the ghosts of the Lost Lands', spec: 'docs/specs/04_mechanics/peoples/nyelith.md' });
  p.const({ still: 20, own_month: 2 });
  const still = p.stateValue({ id: 'still', name: 'The Stillness', icon: 'lantern_chain', flagAt: [40, 80],
    desc: 'The black sea lies still along this shore. Bells carry far here, and nobody likes to be on the strand at dusk.', mods: { local_manpower: -0.003 } });
  p.dyn('mist', { name: 'Cold Mists', desc: 'Cold mists walk the still shore. Hosts that are not of the shore lose their way in them.', icon: 'lantern_chain', state: true,
    enable: 'zin_state_has_controller = yes\nCONTROLLER = { NOT = { has_country_flag = zin_folk_nyelith } }', lines: [['attrition_for_controller', 0.08]] });
  p.idea('drowned', { name: 'The Drowned Walk', desc: 'The drowned walk with our hosts along the still shore.', picture: 'lantern_chain', modifier: { army_defence_factor: 0.15, army_org_factor: 0.1 } });

  p.category({ title: 'The Stillness', icon: 'lantern_chain',
    desc: 'We are held only where the stillness of the black sea reaches. We can still the water along the shores beyond us; a still shore at eighty is ours to walk, wild or owned, and its living may leave it to us.' });

  p.pulse('every_owned_state = {', callv(still.add, p.c('own_month')), '}', 'every_owned_state = {', 'every_neighbor_state = {', `limit = { ${ge(still.var, 40)} NOT = { has_dynamic_modifier = { modifier = zin_pp_nyelith_mist } } }`, 'add_dynamic_modifier = { modifier = zin_pp_nyelith_mist }', '}', '}');

  p.decision({ id: 'still', icon: 'lantern_chain', title: 'Still the Water', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'Go down to the strand beyond the border and hold the water still.', rootTrigger: 'has_country_flag = zin_folk_nyelith',
    target: `FROM = {\nis_coastal = yes\n${lt(still.var, 100)}\nNOT = { has_state_flag = zin_pp_nyelith_stilled }\n}`, cost: 15,
    effect: [tip('zin_pp_nyelith_still_tt'), hidden('FROM = {', callv(still.add, p.c('still')), 'set_state_flag = { flag = zin_pp_nyelith_stilled days = 120 }', '}')].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_nyelith_still_tt: 'The stillness of [From.GetName] grows by 20.' });
  p.decision({ id: 'walk_wild', icon: 'cliff_edge', title: 'Walk the Empty Strand', stateTarget: true, targetArray: 'zin_pp_wild',
    desc: 'The still strand beyond us has nobody living on it.', rootTrigger: 'has_country_flag = zin_folk_nyelith', target: 'FROM = { zin_state_has_owner = no impassable = no }', cost: 15,
    effect: [tip('zin_pp_settle_tt'), hidden('FROM = { save_event_target_as = zin_pp_state }', 'zin_pp_settle = yes')].join('\n'), ai: 'base = 25' });
  p.decision({ id: 'walk', icon: 'cliff_edge', title: 'Walk the Still Strand', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'The shore beyond is still. Its living may leave it to us.', rootTrigger: 'has_country_flag = zin_folk_nyelith\nhas_war = no',
    target: 'FROM = {\nhas_state_flag = zin_pp_nyelith_still_80\nzin_state_has_owner = yes\nNOT = { has_state_flag = zin_pp_nyelith_asked }\nOWNER = { zin_pp_fair_target = yes }\n}', cost: 20,
    effect: [tip('zin_pp_nyelith_walk_tt'), hidden('FROM = { save_event_target_as = zin_pp_state set_state_flag = { flag = zin_pp_nyelith_asked days = 730 } }', 'set_temp_variable = { zin_arg_chance = 45 }', 'zin_pp_cede_ask = yes')].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_nyelith_walk_tt: 'The owner of [From.GetName] is asked to leave the still shore to the Lost Lands; a refusal leaves us a claim.' });
  p.askText = 'Grey shapes stand along the still strand of [zin_pp_state.GetName] every dusk now, facing the land. Our fishermen will not go down to the boats. A voice from the Lost Lands asks that the living leave the shore to them.';
  p.decision({ id: 'call_drowned', icon: 'storm_sea', title: 'Call the Drowned', visible: 'has_country_flag = zin_folk_nyelith', available: 'has_war = yes', cost: 15, cooldown: 180,
    desc: 'Call the drowned up out of the still water.', effect: 'add_timed_idea = { idea = zin_pp_nyelith_drowned days = 90 }', ai: 'base = 40' });
  return p;
}
