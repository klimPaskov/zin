// Groonar, the stone giants: the Stone Sleep and the Burying (docs/specs/04_mechanics/peoples/groonar.md). Stone giants sleep whole seasons in
// the hills, which makes their land very hard to take; whatever wakes them angry, they bury, and the land of the battles goes to them at the peace.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';

export default function groonar() {
  const p = new People('groonar', { name: 'the stone giant holds', spec: 'docs/specs/04_mechanics/peoples/groonar.md' });
  p.const({ sleep_start: 60, sleep_month: 5, woken: -30, anger_war: 10, anger_at: 50 });
  const sleep = p.value({ id: 'sleep', name: 'The Stone Sleep', icon: 'quarry_stone', start: 'sleep_start', centre: 50,
    desc: 'How deep the stone giants sleep. In deep sleep their hills are nearly impossible to take; awake, they fight with all their strength.', mods: { army_defence_factor: 0.004, army_attack_factor: -0.004 } });
  const anger = p.tie({ id: 'anger', name: 'The Waking Anger' });
  p.idea('woken', { name: 'Woken Angry', desc: 'Something woke the stone giants. Whoever it was will be buried.', picture: 'giant_hammer', modifier: { army_attack_factor: 0.25, breakthrough_factor: 0.15 } });

  p.category({ title: 'Stone and Sleep', icon: 'quarry_stone',
    desc: 'The stone sleep stands at [?zin_pp_groonar_sleep|0]. In peace the giants sleep deeper every month and their hills grow nearly impossible to take; a war wakes them at once, angry, and every realm that woke them is remembered. At fifty, the waker is buried.' });

  p.pulse(ifb('has_war = no', callv(sleep.add, p.c('sleep_month'))),
    'else = {', ifb('NOT = { has_idea = zin_pp_groonar_woken }', callv(sleep.add, p.c('woken')), 'add_timed_idea = { idea = zin_pp_groonar_woken days = 180 }'), '}',
    'every_enemy_country = {', 'save_event_target_as = zin_pp_realm', 'event_target:zin_pp_self = {', callv(anger.add, p.c('anger_war')), '}', '}');

  p.decision({ id: 'lie_down', icon: 'quarry_stone', title: 'Lie Down', visible: 'has_country_flag = zin_folk_groonar', available: 'has_war = no', cost: 10, cooldown: 365,
    desc: 'The halls lie down for a season.', effect: callv(sleep.add, 30), ai: `base = 5\nmodifier = {\nadd = 10\n${lt(sleep.var, 50)}\n}` });
  p.decision({ id: 'wake', icon: 'giant_hammer', title: 'Wake and Count', visible: 'has_country_flag = zin_folk_groonar', cost: 10, cooldown: 365,
    desc: 'Wake the halls and count the cairns.', effect: [callv(sleep.add, -40), 'army_experience = 5'].join('\n'), ai: 'base = 0\nmodifier = {\nadd = 30\nthreat > 0.5\n}' });
  p.decision({ id: 'bury', icon: 'giant_hammer', title: 'Bury the Waker',
    desc: 'They woke us. Bury them.', rootTrigger: 'has_country_flag = zin_folk_groonar',
    target: `FROM = {\n${anger.heldByRoot}\n${ge(anger.var, p.constants.anger_at)}\nNOT = { has_war_with = ROOT }\n}`, cost: 25,
    effect: [tip('zin_pp_groonar_bury_tt'), hidden('add_dynamic_modifier = { modifier = zin_pp_cause scope = FROM days = 730 }', 'add_timed_idea = { idea = zin_pp_groonar_woken days = 365 }', 'FROM = { clear_variable = zin_pp_groonar_anger clear_variable = zin_pp_groonar_anger_by }')].join('\n'), ai: 'base = 30' });
  p.text({ zin_pp_groonar_bury_tt: 'We may justify a war against [From.GetName], and our halls fight woken and angry for a year.' });
  p.decision({ id: 'throw', icon: 'siege_trebuchet', title: 'Throw at the Hill', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'Throw a stone at the fort on the next hill, as a warning.', rootTrigger: 'has_country_flag = zin_folk_groonar',
    target: 'FROM = {\nzin_state_has_owner = yes\nNOT = { has_state_flag = zin_pp_groonar_thrown }\nOWNER = { zin_pp_fair_target = yes }\n}', cost: 15,
    effect: [tip('zin_pp_groonar_throw_tt'), hidden('FROM = { set_state_flag = { flag = zin_pp_groonar_thrown days = 365 } damage_building = { type = bunker damage = 1 } OWNER = { add_opinion_modifier = { target = ROOT modifier = zin_pp_groonar_warned } } }')].join('\n'), ai: 'base = 5' });
  p.opinion('warned', { name: 'A stone thrown as a warning', value: -10, decay: 0.5 });
  p.text({ zin_pp_groonar_throw_tt: 'A fort of [From.GetName] is smashed by a thrown stone, and its owner takes the warning.' });
  return p;
}
