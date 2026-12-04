// Koldrok, the ice trolls: Rime and Thaw (docs/specs/04_mechanics/peoples/koldrok.md). In the deep winter of the Cold Lands clock
// (zin_cold_winter_season) the trolls grow rime and come down for meat and iron; at the thaw they sleep under the glaciers and must hold
// asleep whatever they took in winter.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';

export default function koldrok() {
  const p = new People('koldrok', { name: 'the ice troll glaciers', spec: 'docs/specs/04_mechanics/peoples/koldrok.md' });
  p.const({ rime_start: 30, winter_month: 20, thaw_month: -25, gate_at: 60 });
  const rime = p.value({ id: 'rime', name: 'The Rime', icon: 'yeti_claw', start: 'rime_start', centre: 40,
    desc: 'The shell of ice the trolls grow in winter. Thick rime makes them very hard to kill; without it they sleep.', mods: { army_attack_factor: 0.004, army_defence_factor: 0.004, army_speed_factor: 0.003 } });
  p.idea('asleep', { name: 'The Summer Sleep', desc: 'The trolls sleep under the glaciers. Whatever they hold, they hold lying down.', picture: 'ice_cavern', modifier: { army_defence_factor: 0.2, max_dig_in_factor: 0.2, army_attack_factor: -0.4 } });

  p.category({ title: 'Rime and Thaw', icon: 'ice_cavern',
    desc: 'The rime stands at [?zin_pp_koldrok_rime|0]. In the deep winter it grows twenty each month, and the trolls come down for meat and iron; from sixty they may break a neighbour\'s gate, a war that ends at the thaw if it is not won. At the thaw the rime melts and the trolls sleep, holding what they took.' });

  p.pulse(ifb('has_global_flag = zin_cold_winter_season', callv(rime.add, p.c('winter_month')), 'if = { limit = { has_idea = zin_pp_koldrok_asleep } remove_ideas = zin_pp_koldrok_asleep }'),
    'else = {', callv(rime.add, p.c('thaw_month')), ifb(`${lt(rime.var, 20)}\nNOT = { has_idea = zin_pp_koldrok_asleep }`, 'add_ideas = zin_pp_koldrok_asleep'), '}');

  p.decision({ id: 'meat', icon: 'yeti_claw', title: 'Come Down for Meat', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'The winter is deep and the valleys are full of herds.', rootTrigger: 'has_country_flag = zin_folk_koldrok\nhas_global_flag = zin_cold_winter_season\nNOT = { has_country_flag = zin_pp_koldrok_raid_cd }',
    target: 'FROM = {\nzin_state_has_owner = yes\nNOT = { has_state_flag = zin_pp_raided }\nOWNER = { zin_pp_fair_target = yes NOT = { has_war_with = ROOT } NOT = { has_country_flag = zin_pp_gates_barred } }\n}', cost: 10,
    effect: [tip('zin_pp_koldrok_meat_tt'), hidden('FROM = { save_event_target_as = zin_pp_state }', 'zin_pp_raid = yes', 'set_country_flag = { flag = zin_pp_koldrok_raid_cd days = 45 }')].join('\n'), ai: 'base = 10\nmodifier = {\nadd = 10\nzin_behaviour_is_raider = yes\n}' });
  p.text({ zin_pp_koldrok_meat_tt: 'A winter raid without war on [From.GetName]: meat, men and iron for the glacier.' });
  p.decision({ id: 'gate', icon: 'frozen_gate', title: 'Break the Gate', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'The rime is thick enough to shrug off arrows. Break the gate of the valley below.', rootTrigger: `has_country_flag = zin_folk_koldrok\nhas_global_flag = zin_cold_winter_season\n${ge(rime.var, p.constants.gate_at)}\nhas_war = no\nhas_border_war = no`,
    target: 'FROM = {\nzin_state_has_owner = yes\nis_capital = no\nOWNER = { zin_pp_fair_target = yes has_border_war = no }\n}', cost: 35,
    effect: [tip('zin_pp_koldrok_gate_tt'), hidden('FROM = {', 'save_event_target_as = zin_pp_state', 'random_neighbor_state = { limit = { is_owned_by = ROOT } save_event_target_as = zin_pp_from }', '}', 'if = { limit = { has_event_target = zin_pp_from } zin_pp_koldrok_border_war = yes }')].join('\n'), ai: 'base = 15' });
  p.text({ zin_pp_koldrok_gate_tt: 'A winter border war for [From.GetName] alone; the land is ours if we win before the thaw.' });
  p.borderWar('border_war', { modifier: 0.25, win: p.ev(50), lose: p.ev(51), cancel: p.ev(52), days: 30 });
  p.decision({ id: 'high_ice', icon: 'ice_field', title: 'Take the High Ice', stateTarget: true, targetArray: 'zin_pp_wild',
    desc: 'The glacier beyond ours has no troll under it yet.', rootTrigger: 'has_country_flag = zin_folk_koldrok', target: 'FROM = { zin_state_has_owner = no impassable = no }', cost: 30,
    effect: [tip('zin_pp_settle_tt'), hidden('FROM = { save_event_target_as = zin_pp_state }', 'zin_pp_settle = yes')].join('\n'), ai: 'base = 20' });

  p.event({ id: 50, kind: 'country', picture: 'generic_wilds', title: 'The Gate Is Broken', fired_by: 'zin_pp_koldrok_border_war (won)', desc: 'The gate went down under the trolls\' fists and the valley is theirs. Now they must hold it through the summer sleep.', options: [{ text: 'Sleep in the new valley.', ai: 1 }] });
  p.event({ id: 51, kind: 'country', picture: 'generic_wilds', title: 'The Gate Held', fired_by: 'zin_pp_koldrok_border_war (lost)', desc: 'Fire and pitch held the gate. The trolls went back up the ice with their rime cracked.', options: [{ text: 'Next winter.', ai: 1, effect: [callv(rime.add, -20)] }] });
  p.event({ id: 52, kind: 'country', picture: 'generic_wilds', title: 'The Thaw Came First', fired_by: 'zin_pp_koldrok_border_war (cancelled)', desc: 'The thaw came before the gate fell, and the trolls went home to sleep.', options: [{ text: 'Sleep.', ai: 1 }] });
  return p;
}
