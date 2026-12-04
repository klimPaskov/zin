// Chorwyn, the wild revellers: the Revel That Spreads (docs/specs/04_mechanics/peoples/chorwyn.md). The goat-legged folk dance through the
// summer and raid through the autumn; their pipes draw the neighbours' villages into the revel, and a valley that has joined refuses its lord.
// The shared tree keeps the year in cups.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';

export default function chorwyn() {
  const p = new People('chorwyn', { name: 'the wild revellers', spec: 'docs/specs/04_mechanics/peoples/chorwyn.md' });
  p.const({ pipe: 20, fled_men: 2000 });
  p.trigger('summer', 'check_variable = { global.zin_pp_month > 4 }\ncheck_variable = { global.zin_pp_month < 9 }');
  p.trigger('autumn', 'check_variable = { global.zin_pp_month > 8 }\ncheck_variable = { global.zin_pp_month < 12 }');
  const revel = p.stateValue({ id: 'revel', name: 'The Revel', icon: 'feast_table', flagAt: [30, 90],
    desc: 'The villages of this land have heard the pipes of the hill folk. More of them dance every summer, and fewer answer their lord.', mods: { local_manpower: -0.003 } });

  p.category({ title: 'The Revel', icon: 'feast_table',
    desc: 'In summer our pipes draw the neighbours\' villages into the revel. In autumn we ride for the vintage, and the villages that would not dance pay in wine and arms. A valley that has joined the revel to ninety refuses its lord and asks to be ours. Whatever flees into our woods we shelter.' });

  p.decision({ id: 'pipe', icon: 'feast_table', title: 'Pipe Across the Hills', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'The pipes play on the hilltops all night, and the valley below cannot sleep for wanting to dance.', rootTrigger: 'has_country_flag = zin_folk_chorwyn\nzin_pp_chorwyn_summer = yes',
    target: `FROM = {\n${lt(revel.var, 100)}\nNOT = { has_state_flag = zin_pp_chorwyn_piped }\n}`, cost: 15,
    effect: [tip('zin_pp_chorwyn_pipe_tt'), hidden('FROM = {', callv(revel.add, p.c('pipe')), 'set_state_flag = { flag = zin_pp_chorwyn_piped days = 60 }', 'if = { limit = { zin_state_has_owner = yes } OWNER = { add_stability = -0.005 } }', '}')].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_chorwyn_pipe_tt: 'The revel of [From.GetName] grows by 20, and its lord grows a little less sure of it.' });
  p.decision({ id: 'vintage', icon: 'horse_cavalry', title: 'Ride for the Vintage', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'The grapes are in. The villages that would not dance will pay in wine and arms.', rootTrigger: 'has_country_flag = zin_folk_chorwyn\nzin_pp_chorwyn_autumn = yes\nNOT = { has_country_flag = zin_pp_chorwyn_raid_cd }',
    target: `FROM = {\nzin_state_has_owner = yes\n${lt(revel.var, 30)}\nNOT = { has_state_flag = zin_pp_raided }\nOWNER = { zin_pp_fair_target = yes NOT = { has_war_with = ROOT } NOT = { has_country_flag = zin_pp_gates_barred } }\n}`, cost: 10,
    effect: [tip('zin_pp_chorwyn_vintage_tt'), hidden('FROM = { save_event_target_as = zin_pp_state }', 'zin_pp_raid = yes', 'set_country_flag = { flag = zin_pp_chorwyn_raid_cd days = 60 }')].join('\n'), ai: 'base = 15' });
  p.text({ zin_pp_chorwyn_vintage_tt: 'A raid without war on a valley of [From.GetName] that would not join the revel.' });
  p.decision({ id: 'join', icon: 'crown_broken', title: 'The Valley Joins', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'The valley dances with us more than it works for its lord. Let its lord hear it say so.', rootTrigger: 'has_country_flag = zin_folk_chorwyn\nhas_war = no',
    target: 'FROM = {\nhas_state_flag = zin_pp_chorwyn_revel_90\nzin_state_has_owner = yes\nNOT = { has_state_flag = zin_pp_chorwyn_asked }\nOWNER = { zin_pp_fair_target = yes }\n}', cost: 25,
    effect: [tip('zin_pp_chorwyn_join_tt'), hidden('FROM = { save_event_target_as = zin_pp_state set_state_flag = { flag = zin_pp_chorwyn_asked days = 730 } }', 'set_temp_variable = { zin_arg_chance = 45 }', 'zin_pp_cede_ask = yes')].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_chorwyn_join_tt: 'The lord of [From.GetName] is asked to let the valley go to the revel; a refusal leaves us a claim.' });
  p.askText = 'The villages of [zin_pp_state.GetName] have stopped sending their dues. Their headmen came to court garlanded, smelling of wine, and said the valley belongs to the revel of [zin_pp_asker.GetName] now. Behind them, faintly, there were pipes.';
  p.decision({ id: 'shelter', icon: 'forest_ancient', title: 'Shelter the Fleeing', visible: 'has_country_flag = zin_folk_chorwyn', cost: 0, cooldown: 365,
    available: 'any_neighbor_country = { OR = { has_capitulated = yes has_civil_war = yes surrender_progress > 0.3 } }',
    desc: 'The roads out of the neighbour\'s war are full. Open the woods to whoever comes.', effect: [`add_manpower = ${p.constants.fled_men}`, 'add_stability = -0.02'].join('\n'), ai: 'base = 30' });
  return p;
}
