// Roka's people: the Ledges and the Hall (docs/specs/04_mechanics/peoples/rokas_people.md). The people's name and history are open in the vault:
// the text calls them only Roka's people. They keep apart on the ledges of the Abyss and gather only at Roka's hall; they grow by climbing ledge
// after ledge of the rim.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';

export default function rokasPeople() {
  const p = new People('roka', { name: 'Roka\'s people', spec: 'docs/specs/04_mechanics/peoples/rokas_people.md', folks: ['rokas_people'] });
  p.const({ climb: 25, summons_month: 3 });
  const ledges = p.stateValue({ id: 'ledges', name: 'Roka\'s Ledges', icon: 'abyss_stair', flagAt: [60],
    desc: 'Roka\'s people have climbed onto the ledges of this land. They keep apart, and they do not leave.', mods: { local_supplies: -0.002 } });
  const summons = p.value({ id: 'summons', name: 'Roka\'s Summons', icon: 'abyss_stair', start: 30, desc: 'How ready Roka\'s people are to gather at his hall.', mods: { army_org_factor: 0.002 } });
  p.idea('gathered', { name: 'Gathered at Roka\'s Hall', desc: 'Every one of Roka\'s people stands in his hall. They fight with horn, fist and heel.', picture: 'abyss_stair', modifier: { army_attack_factor: 0.25, army_org_factor: 0.15 } });

  p.category({ title: 'Roka\'s Hall', icon: 'abyss_stair',
    desc: 'Roka\'s people keep apart on the ledges of the Abyss and gather only at his hall. We climb ledge after ledge onto the rim; a wild rim-land climbed to sixty is ours, and an owned one may be asked for. When the summons reaches seventy, the people may gather at the hall for war.' });

  p.pulse(callv(summons.add, p.c('summons_month')));
  p.decision({ id: 'climb', icon: 'abyss_stair', title: 'Climb a Ledge', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'Climb onto the next ledge of the rim.', rootTrigger: 'has_country_flag = zin_folk_rokas_people', target: `FROM = {\n${lt(ledges.var, 100)}\nNOT = { has_state_flag = zin_pp_roka_climbed }\n}`, cost: 20,
    effect: [tip('zin_pp_roka_climb_tt'), hidden('FROM = {', callv(ledges.add, p.c('climb')), 'set_state_flag = { flag = zin_pp_roka_climbed days = 120 }', '}')].join('\n'), ai: 'base = 15' });
  p.text({ zin_pp_roka_climb_tt: 'Roka\'s people climb onto the ledges of [From.GetName] (25).' });
  p.decision({ id: 'settle', icon: 'cliff_edge', title: 'Hold the Empty Ledge', stateTarget: true, targetArray: 'zin_pp_wild',
    desc: 'Nobody holds the ledge but us.', rootTrigger: 'has_country_flag = zin_folk_rokas_people', target: 'FROM = { zin_state_has_owner = no impassable = no }', cost: 20,
    effect: [tip('zin_pp_settle_tt'), hidden('FROM = { save_event_target_as = zin_pp_state }', 'zin_pp_settle = yes')].join('\n'), ai: 'base = 25' });
  p.decision({ id: 'ask', icon: 'cliff_edge', title: 'Claim the Rim', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'We stand on every ledge of the rim-land. Ask its owner to leave it.', rootTrigger: 'has_country_flag = zin_folk_rokas_people\nhas_war = no',
    target: 'FROM = {\nhas_state_flag = zin_pp_roka_ledges_60\nzin_state_has_owner = yes\nNOT = { has_state_flag = zin_pp_roka_asked }\nOWNER = { zin_pp_fair_target = yes }\n}', cost: 25,
    effect: [tip('zin_pp_roka_ask_tt'), hidden('FROM = { save_event_target_as = zin_pp_state set_state_flag = { flag = zin_pp_roka_asked days = 730 } }', 'set_temp_variable = { zin_arg_chance = 40 }', 'zin_pp_cede_ask = yes')].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_roka_ask_tt: 'The owner of [From.GetName] is asked to leave the rim to Roka\'s people; a refusal leaves us a claim.' });
  p.askText = 'Figures eight men tall stand on every ledge above [zin_pp_state.GetName], rhinoceros-headed and silent, sent by [zin_pp_asker.GetName]. One of them came down and said the rim belongs to Roka\'s people now.';
  p.decision({ id: 'gather', icon: 'abyss_stair', title: 'Gather at the Hall', visible: 'has_country_flag = zin_folk_rokas_people', available: ge(summons.var, 70), cost: 20,
    desc: 'Every one of Roka\'s people comes to the hall.', effect: ['add_timed_idea = { idea = zin_pp_roka_gathered days = 180 }', callv(summons.add, -60)].join('\n'), ai: 'base = 0\nmodifier = {\nadd = 50\nhas_war = yes\n}' });
  return p;
}
