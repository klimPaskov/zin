// Gnomes: the Hidden Doors and the Workings (docs/specs/04_mechanics/peoples/gnomes.md). Gnomes open hidden doors under their own and the
// neighbours' hills, make workings in the halls behind them, and sell the workings to the realms above for hill-rights; a realm deep in
// hill-rights gives up a hill with doors under it.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';

const WORKINGS = [
  { id: 'lock', name: 'Gnomish Locks', desc: 'Gnomish locks on our fort gates. Nobody has picked one yet.', modifier: { army_core_defence_factor: 0.1 } },
  { id: 'lift', name: 'Gnomish Lifts', desc: 'Gnomish lifts in our mines haul ore up twice as fast.', modifier: { local_resources_factor: 0.05 } },
  { id: 'lens', name: 'Gnomish Lenses', desc: 'Our scouts see twice as far through gnomish lenses.', modifier: { recon_factor: 0.15 } },
];

export default function gnomes() {
  const p = new People('gnomes', { name: 'the gnome halls', spec: 'docs/specs/04_mechanics/peoples/gnomes.md' });
  p.const({ door: 25, working_days: 180, sell_pp: 60, right_add: 15, cede_at: 50 });
  const doors = p.stateValue({ id: 'doors', name: 'Hidden Doors', icon: 'ring_doors', flagAt: [50, 60],
    desc: 'There are doors in these hills that nobody else can find, and halls behind them.', mods: { local_supplies: 0.001 } });
  const workings = p.value({ id: 'workings', name: 'Workings in Store', icon: 'workshop_tools', start: 0, max: 10, desc: 'Finished contrivances in the gnome halls, ready to sell.', mods: { production_speed_buildings_factor: 0.005 } });
  const right = p.tie({ id: 'right', name: 'Hill-Rights' });
  for (const w of WORKINGS) p.idea(`working_${w.id}`, { name: w.name, desc: w.desc, picture: 'workshop_tools', modifier: w.id === 'lift' ? { production_factory_efficiency_gain_factor: 0.05 } : w.modifier });
  p.idea('closed', { name: 'The Doors Closed', desc: 'Every hidden door is shut. Our folk and our hosts are behind them, and nobody can find the way in.', picture: 'ring_doors', modifier: { army_defence_factor: 0.2, enemy_army_speed_factor: -0.1 } });

  p.category({ title: 'The Hidden Doors', icon: 'ring_doors',
    desc: 'We open hidden doors under our hills and under the neighbours\'. In the halls behind them we make workings, [?zin_pp_gnomes_workings|0] in store, and sell them to the realms above for hill-rights; a realm whose hill-rights reach fifty gives up a hill with our doors under it. Wild hills with our doors are ours to settle.' });

  p.decision({ id: 'door', icon: 'ring_doors', title: 'Open a Door', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'Cut a door into the hill beyond the border where nobody will find it.', rootTrigger: 'has_country_flag = zin_folk_gnomes',
    target: `FROM = {\nzin_pp_land_highland = yes\n${lt(doors.var, 100)}\nNOT = { has_state_flag = zin_pp_gnomes_opened }\n}`, cost: 25,
    effect: [tip('zin_pp_gnomes_door_tt'), hidden('FROM = {', callv(doors.add, p.c('door')), 'set_state_flag = { flag = zin_pp_gnomes_opened days = 120 }', '}')].join('\n'), ai: 'base = 15' });
  p.text({ zin_pp_gnomes_door_tt: 'Hidden doors open under [From.GetName] (25).' });
  p.decision({ id: 'make', icon: 'workshop_tools', title: 'Make a Working', visible: 'has_country_flag = zin_folk_gnomes', available: lt(workings.var, 10), cost: 30, days: p.constants.working_days,
    desc: 'Half a year at the benches of the deep halls.', remove: callv(workings.add, 1), ai: 'base = 10' });
  p.decision({ id: 'sell', icon: 'coin_chest', title: 'Sell a Working',
    desc: 'A realm above will pay for a working, and give us hill-rights besides.', rootTrigger: `has_country_flag = zin_folk_gnomes\n${ge(workings.var, 1)}`,
    target: 'FROM = {\nis_neighbor_of = ROOT\nNOT = { has_war_with = ROOT }\nOR = {\nNOT = { has_variable = zin_pp_gnomes_right_by }\nvar:zin_pp_gnomes_right_by = { tag = ROOT }\n}\n}', cost: 0, cooldown: 120,
    effect: [tip('zin_pp_gnomes_sell_tt'), hidden(callv(workings.add, -1), `add_political_power = ${p.constants.sell_pp}`, 'save_event_target_as = zin_pp_holder', 'FROM = { save_event_target_as = zin_pp_realm }', callv(right.add, p.c('right_add')),
      'set_temp_variable_to_random = { var = zin_t_w min = 0 max = 3 }', ...WORKINGS.map((w, i) => `if = { limit = { check_variable = { zin_t_w < ${i + 1} } check_variable = { zin_t_w > ${i - 0.01} } } FROM = { add_timed_idea = { idea = zin_pp_gnomes_working_${w.id} days = 730 } } }`))].join('\n'),
    ai: 'base = 20' });
  p.text({ zin_pp_gnomes_sell_tt: '[From.GetName] gets a gnomish working for two years (a lock, a lift or a lens); we gain 60 authority and hill-rights over it (15).' });
  p.decision({ id: 'hall_above', icon: 'snow_peak', title: 'Take the Hall Above',
    desc: 'They owe us hill-rights enough. Ask for the hill above our doors.', rootTrigger: 'has_country_flag = zin_folk_gnomes',
    target: `FROM = {\n${right.heldByRoot}\n${ge(right.var, p.constants.cede_at)}\nany_owned_state = { has_state_flag = zin_pp_gnomes_doors_60 is_capital = no }\n}`, cost: 20,
    effect: [tip('zin_pp_gnomes_hall_tt'), hidden('FROM = { random_owned_state = { limit = { has_state_flag = zin_pp_gnomes_doors_60 is_capital = no } save_event_target_as = zin_pp_state } }', 'set_temp_variable = { zin_arg_chance = 60 }', 'zin_pp_cede_ask = yes')].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_gnomes_hall_tt: '[From.GetName] is asked to give us the hill above our doors in payment of its hill-rights; a refusal leaves us a claim.' });
  p.askText = 'A small person in a leather apron climbed out of a door in the hillside of [zin_pp_state.GetName] that our surveyors had never seen, and politely reminded us of the hill-rights we owe [zin_pp_asker.GetName]. The hill would settle it.';
  p.decision({ id: 'settle', icon: 'ring_doors', title: 'Settle the Hidden Hill', stateTarget: true, targetArray: 'zin_pp_wild',
    desc: 'Our doors run under the empty hill. Move in.', rootTrigger: 'has_country_flag = zin_folk_gnomes', target: 'FROM = { zin_state_has_owner = no impassable = no has_state_flag = zin_pp_gnomes_doors_50 }', cost: 20,
    effect: [tip('zin_pp_settle_tt'), hidden('FROM = { save_event_target_as = zin_pp_state }', 'zin_pp_settle = yes')].join('\n'), ai: 'base = 25' });
  p.decision({ id: 'close', icon: 'fort_wall', title: 'Close the Doors', visible: 'has_country_flag = zin_folk_gnomes', available: 'has_war = yes', cost: 15, cooldown: 180,
    desc: 'Shut every door and wait.', effect: 'add_timed_idea = { idea = zin_pp_gnomes_closed days = 90 }', ai: 'base = 50' });
  return p;
}
