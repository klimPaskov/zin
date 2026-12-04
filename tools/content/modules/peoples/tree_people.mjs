// The walking tree people (the Baelim) of Aenor Forest: Rooting and Walking (docs/specs/04_mechanics/peoples/tree_people.md). Groves root where
// they settle and walk when they must: a deep-rooted state is very hard to take; an uprooted grove walks to new ground and roots there; at war
// the forest closes.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';

export default function treePeople() {
  const p = new People('baelim', { name: 'the walking tree people', spec: 'docs/specs/04_mechanics/peoples/tree_people.md', folks: ['tree_people'] });
  p.const({ root_month: 3, walk_root: 30 });
  const roots = p.stateValue({ id: 'roots', name: 'Deep Roots', icon: 'tree_silver', flagAt: [40, 80],
    desc: 'The walking trees have rooted here. The ground is theirs as far down as the roots go.', mods: { local_supplies: 0.002 } });
  p.dyn('deep_rooted', { name: 'Deep-Rooted Ground', desc: 'Only a fool attacks a forest that has rooted this deep.', icon: 'tree_silver', state: true,
    enable: 'zin_state_has_controller = yes\nCONTROLLER = { NOT = { has_country_flag = zin_folk_tree_people } }', lines: [['attrition_for_controller', 0.1], ['army_speed_factor_for_controller', -0.2]] });
  const walking = p.value({ id: 'walking', name: 'Groves Walking', icon: 'tree_silver', start: 0, max: 3, desc: 'Groves of the tree people uprooted and on the move.', mods: { army_speed_factor: 0.02 } });
  p.idea('closed', { name: 'The Forest Closed', desc: 'Every grove has shut its trunks together. Strangers in the forest cannot find a path.', picture: 'forest_ancient', modifier: { army_defence_factor: 0.2, max_dig_in_factor: 0.3 } });

  p.category({ title: 'Root and Walk', icon: 'tree_silver',
    desc: 'Our groves root deeper every month of peace; ground rooted to eighty is death to any stranger\'s host. A grove rooted to forty can be uprooted and walked to new ground beyond the forest: a wild land becomes ours, and a neighbour\'s wood gains our roots and is asked to let the grove stay. At war, the forest closes.' });

  p.pulse(ifb('has_war = no', 'every_owned_state = {', callv(roots.add, p.c('root_month')), ifb(`${ge(roots.var, 80)}\nNOT = { has_dynamic_modifier = { modifier = zin_pp_baelim_deep_rooted } }`, 'add_dynamic_modifier = { modifier = zin_pp_baelim_deep_rooted }'), '}'));

  p.decision({ id: 'uproot', icon: 'tree_silver', title: 'Uproot a Grove', stateTarget: true, targetArray: 'controlled_states',
    desc: 'A grove pulls up its roots and stands ready to walk.', rootTrigger: `has_country_flag = zin_folk_tree_people\n${lt(walking.var, 3)}`,
    target: 'FROM = { is_owned_by = ROOT has_state_flag = zin_pp_baelim_roots_40 }', cost: 10,
    effect: [tip('zin_pp_baelim_uproot_tt'), hidden('FROM = {', callv(roots.add, -40), '}', callv(walking.add, 1))].join('\n'), ai: 'base = 5\nmodifier = {\nadd = 10\nany_owned_state = { any_neighbor_state = { zin_state_has_owner = no impassable = no } }\n}' });
  p.text({ zin_pp_baelim_uproot_tt: 'A grove of [From.GetName] uproots (its roots fall by 40) and is ready to walk.' });
  p.decision({ id: 'walk_wild', icon: 'forest_ancient', title: 'Walk to New Ground', stateTarget: true, targetArray: 'zin_pp_wild',
    desc: 'The walking grove crosses into the empty land and roots there.', rootTrigger: `has_country_flag = zin_folk_tree_people\n${ge(walking.var, 1)}`, target: 'FROM = { zin_state_has_owner = no impassable = no }', cost: 10,
    effect: [tip('zin_pp_settle_tt'), hidden('FROM = { save_event_target_as = zin_pp_state }', 'zin_pp_settle = yes', 'FROM = {', callv(roots.add, p.c('walk_root')), '}', callv(walking.add, -1))].join('\n'), ai: 'base = 30' });
  p.decision({ id: 'walk_wood', icon: 'forest_ancient', title: 'Root in a Neighbour\'s Wood', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'The walking grove roots in the wood beyond the border, and asks to stay.', rootTrigger: `has_country_flag = zin_folk_tree_people\n${ge(walking.var, 1)}\nhas_war = no`,
    target: 'FROM = {\nhas_state_flag = zin_pp_land_forest\nzin_state_has_owner = yes\nNOT = { has_state_flag = zin_pp_baelim_asked }\nOWNER = { zin_pp_fair_target = yes }\n}', cost: 20,
    effect: [tip('zin_pp_baelim_wood_tt'), hidden('FROM = {', callv(roots.add, p.c('walk_root')), 'save_event_target_as = zin_pp_state', 'set_state_flag = { flag = zin_pp_baelim_asked days = 730 }', '}', callv(walking.add, -1), 'set_temp_variable = { zin_arg_chance = 35 }', 'zin_pp_cede_ask = yes')].join('\n'), ai: 'base = 15' });
  p.text({ zin_pp_baelim_wood_tt: 'The grove roots in [From.GetName] (30) and its owner is asked to let it stay; a refusal leaves us a claim.' });
  p.askText = 'A grove of walking trees came out of Aenor Forest in the night and rooted in [zin_pp_state.GetName]. Pines grow from their crowns. Their eldest asks, in a voice like wind in branches, that we let them stay.';
  p.decision({ id: 'close', icon: 'forest_ancient', title: 'Close the Forest', visible: 'has_country_flag = zin_folk_tree_people', available: 'has_war = yes', cost: 10, cooldown: 180,
    desc: 'Every grove shuts its trunks together.', effect: 'add_timed_idea = { idea = zin_pp_baelim_closed days = 90 }', ai: 'base = 50' });
  p.decision({ id: 'moot', icon: 'council_table', title: 'Hold a Grove-Moot', visible: 'has_country_flag = zin_folk_tree_people', cost: 20, cooldown: 365,
    desc: 'The groves meet under the oldest pine.', effect: ['every_owned_state = {', callv(roots.add, 10), '}', 'add_stability = 0.03'].join('\n'), ai: 'base = 10' });
  return p;
}
