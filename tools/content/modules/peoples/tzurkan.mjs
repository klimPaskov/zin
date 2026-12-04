// Tzurkan, the maze-folk: the Mazes Across the Ways (docs/specs/04_mechanics/peoples/tzurkan.md). The bull-headed folk build mazes across
// the gullies and gorges of their own and the neighbours' hills; a mazed way is theirs to open (paid passage) or shut, and a gorge walled to
// a hundred is useless to its owner. The shared tree keeps the Horn Court.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';

export default function tzurkan() {
  const p = new People('tzurkan', { name: 'the maze-folk', spec: 'docs/specs/04_mechanics/peoples/tzurkan.md' });
  p.const({ wall: 20, own_month: 2, lead_pp: 30 });
  const maze = p.stateValue({ id: 'maze', name: 'The Maze', icon: 'fort_wall', flagAt: [80, 100],
    desc: 'Stone mazes run across every way through this land. Whoever enters unled may never find the way out.', mods: { local_supplies: -0.003 } });
  p.dyn('maze_hold', { name: 'Mazed Ways', desc: 'Armies that the maze-folk did not lead lose their way and their order here.', icon: 'fort_wall', state: true,
    enable: 'zin_state_has_controller = yes\nCONTROLLER = { NOT = { has_country_flag = zin_folk_tzurkan } }', lines: [['attrition_for_controller', 0.08], ['army_speed_factor_for_controller', -0.15]] });
  p.dyn('shut_out', { name: 'The Mazes Shut', desc: 'The maze-folk will not lead our hosts or carts through their gorges.', icon: 'fort_wall', lines: [['army_speed_factor', -0.05], ['trade_opinion_factor', -0.1]] });

  p.category({ title: 'The Mazes', icon: 'fort_wall',
    desc: 'We build mazes across every way through our hills and the hills beyond them. A mazed state is a trap for any host we have not led; we sell passage through it, or shut it. A neighbour\'s gorge walled to a hundred is useless to its owner, and may be given up.' });

  p.pulse('every_owned_state = {', 'limit = { zin_pp_land_highland = yes }', callv(maze.add, p.c('own_month')), '}',
    'every_owned_state = {', 'every_neighbor_state = {', `limit = { ${ge(maze.var, 50)} NOT = { has_dynamic_modifier = { modifier = zin_pp_tzurkan_maze_hold } } }`, 'add_dynamic_modifier = { modifier = zin_pp_tzurkan_maze_hold }', '}', '}',
    'every_owned_state = {', `limit = { ${ge(maze.var, 50)} NOT = { has_dynamic_modifier = { modifier = zin_pp_tzurkan_maze_hold } } }`, 'add_dynamic_modifier = { modifier = zin_pp_tzurkan_maze_hold }', '}');

  p.decision({ id: 'wall', icon: 'fort_wall', title: 'Raise a Wall', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'Send the builders into the neighbour\'s gorge and raise a wall across it at night.', rootTrigger: 'has_country_flag = zin_folk_tzurkan',
    target: `FROM = {\nzin_pp_land_highland = yes\n${lt(maze.var, 100)}\nNOT = { has_state_flag = zin_pp_tzurkan_walled }\n}`, cost: 20,
    effect: [tip('zin_pp_tzurkan_wall_tt'), hidden('FROM = {', callv(maze.add, p.c('wall')), 'set_state_flag = { flag = zin_pp_tzurkan_walled days = 120 }', '}')].join('\n'), ai: 'base = 15' });
  p.text({ zin_pp_tzurkan_wall_tt: 'The maze across [From.GetName] grows by 20.' });
  p.decision({ id: 'lead', icon: 'mountain_pass', title: 'Lead Them Through',
    desc: 'A realm wants its hosts or carts through our mazes. We will lead them, for a price.', rootTrigger: 'has_country_flag = zin_folk_tzurkan',
    target: 'FROM = {\nis_neighbor_of = ROOT\nNOT = { has_war_with = ROOT }\nNOT = { has_dynamic_modifier = { modifier = zin_pp_tzurkan_shut_out } }\n}', cost: 0, cooldown: 365,
    effect: [tip('zin_pp_tzurkan_lead_tt'), hidden(`add_political_power = ${p.constants.lead_pp}`, `FROM = { add_political_power = -${p.constants.lead_pp} }`, 'diplomatic_relation = { country = FROM relation = military_access active = yes }')].join('\n'), ai: 'base = 10\nmodifier = {\nadd = 10\nFROM = { has_war = yes }\n}' });
  p.text({ zin_pp_tzurkan_lead_tt: '[From.GetName] pays 30 authority, and its hosts may pass through our land.' });
  p.decision({ id: 'shut', icon: 'chain_broken', title: 'Shut the Maze',
    desc: 'They would not pay, or they came in unled. Shut the mazes to them.', rootTrigger: 'has_country_flag = zin_folk_tzurkan',
    target: 'FROM = {\nis_neighbor_of = ROOT\nNOT = { has_dynamic_modifier = { modifier = zin_pp_tzurkan_shut_out } }\n}', cost: 15,
    effect: [tip('zin_pp_tzurkan_shut_tt'), hidden('FROM = { add_dynamic_modifier = { modifier = zin_pp_tzurkan_shut_out days = 730 } }', 'diplomatic_relation = { country = FROM relation = military_access active = no }')].join('\n'), ai: 'base = 2\nmodifier = {\nadd = 20\nFROM = { has_opinion = { target = ROOT value < -24 } }\n}' });
  p.text({ zin_pp_tzurkan_shut_tt: 'For two years the hosts and trade of [From.GetName] suffer for our shut mazes.' });
  p.decision({ id: 'wall_in', icon: 'fort_wall', title: 'Wall In the Gorge', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'The gorge is all maze now. Its owner cannot use it; tell them to leave it to us.', rootTrigger: 'has_country_flag = zin_folk_tzurkan\nhas_war = no',
    target: 'FROM = {\nhas_state_flag = zin_pp_tzurkan_maze_100\nzin_state_has_owner = yes\nNOT = { has_state_flag = zin_pp_tzurkan_asked }\nOWNER = { zin_pp_fair_target = yes }\n}', cost: 30,
    effect: [tip('zin_pp_tzurkan_in_tt'), hidden('FROM = { save_event_target_as = zin_pp_state set_state_flag = { flag = zin_pp_tzurkan_asked days = 730 } }', 'set_temp_variable = { zin_arg_chance = 50 }', 'zin_pp_cede_ask = yes')].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_tzurkan_in_tt: 'The owner of [From.GetName] is asked to give up a gorge its own hosts cannot cross; a refusal leaves us a claim.' });
  p.askText = 'The Horn Court of [zin_pp_asker.GetName] sent a guide to us with a ball of thread: our own reeves have been lost three days in the mazes of [zin_pp_state.GetName]. The land, says the guide, belongs to whoever can find their way through it.';
  return p;
}
