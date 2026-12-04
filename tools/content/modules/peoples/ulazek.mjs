// Ulazek, the bog covens: the Cords of the Neighbourhood (docs/specs/04_mechanics/peoples/ulazek.md). The covens knot a cord for every
// household they serve in the realms around them; a realm full of cords owes more than it says, a cut cord is a curse, and when the covens
// meet the fen-country moves as one. The shared tree keeps the home huts' cord-reckoning.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';
import { withSoldiers } from '../../lib/manpower.mjs';

export default function ulazek() {
  const p = new People('ulazek', { name: 'the bog covens', spec: 'docs/specs/04_mechanics/peoples/ulazek.md' });
  p.const(withSoldiers({ knot: 10, ask_at: 50, bind_at: 90, cut: -30, ask_pp: 40, ask_men: 2000  }, k => k === 'ask_men'));
  const cords = p.tie({ id: 'cords', name: 'The Coven Cords' });
  p.idea('blessed', { name: 'Knotted Cords', desc: 'The covens tied cords for our households this year: births went well and the herds stayed sound.', picture: 'healer_herbs', modifier: { stability_factor: 0.03, monthly_population: 0.05 } });
  p.idea('cursed', { name: 'A Cut Cord', desc: 'The covens cut our cord. Calves are born dead, wells sour and the soldiers whisper of a curse.', picture: 'chain_broken', modifier: { stability_factor: -0.08, war_support_factor: -0.05, monthly_population: -0.1 } });

  p.category({ title: 'The Cords', icon: 'healer_herbs',
    desc: 'Every coven keeps a cord for each household it serves, in our realm and in the realms around us. A realm whose cords reach fifty owes us, and may be asked what it owes; at ninety its households are ours in all but name. A cut cord is the worst curse the covens know.' });

  p.decision({ id: 'knot', icon: 'healer_herbs', title: 'Knot a Cord',
    desc: 'Send the coven-mothers over the border to cure, to midwife and to charm the harvest. Each household served is a cord knotted.', rootTrigger: 'has_country_flag = zin_folk_ulazek',
    target: 'FROM = {\nis_neighbor_of = ROOT\nNOT = { has_country_flag = zin_folk_ulazek }\nNOT = { has_war_with = ROOT }\nNOT = { has_idea = zin_pp_ulazek_cursed }\nOR = {\nNOT = { has_variable = zin_pp_ulazek_cords_by }\nvar:zin_pp_ulazek_cords_by = { tag = ROOT }\n}\n}', cost: 15, cooldown: 90,
    effect: [tip('zin_pp_ulazek_knot_tt'), hidden('save_event_target_as = zin_pp_holder', 'FROM = { save_event_target_as = zin_pp_realm add_timed_idea = { idea = zin_pp_ulazek_blessed days = 365 } }', callv(cords.add, p.c('knot')))].join('\n'),
    ai: 'base = 15' });
  p.text({ zin_pp_ulazek_knot_tt: '[From.GetName] is blessed for a year, and its cords to our covens grow by 10.' });

  p.decision({ id: 'ask', icon: 'tribute_chest', title: 'Ask What Is Owed',
    desc: 'Their cords are long. Send a coven-mother to the court to say what the covens are owed.', rootTrigger: 'has_country_flag = zin_folk_ulazek',
    target: `FROM = {\n${cords.heldByRoot}\n${ge(cords.var, p.constants.ask_at)}\nNOT = { has_country_flag = zin_pp_ulazek_asked }\n}`, cost: 10,
    effect: [tip('zin_pp_ulazek_ask_tt'), hidden('save_event_target_as = zin_pp_holder', 'FROM = { save_event_target_as = zin_pp_realm set_country_flag = { flag = zin_pp_ulazek_asked days = 365 } }', `FROM = { country_event = { id = ${p.ev(10)} } }`)].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_ulazek_ask_tt: '[From.GetName] pays in authority and men, or refuses and has its cord cut.' });

  p.decision({ id: 'cut', icon: 'chain_broken', title: 'Cut a Cord',
    desc: 'They refused what was owed, or wronged a coven. Cut the cord.', rootTrigger: 'has_country_flag = zin_folk_ulazek',
    target: `FROM = {\n${cords.heldByRoot}\nOR = {\nhas_country_flag = zin_pp_ulazek_refused\nhas_war_with = ROOT\n}\n}`, cost: 25,
    effect: [tip('zin_pp_ulazek_cut_tt'), hidden('save_event_target_as = zin_pp_holder', 'FROM = { save_event_target_as = zin_pp_realm add_timed_idea = { idea = zin_pp_ulazek_cursed days = 365 } clr_country_flag = zin_pp_ulazek_refused }', callv(cords.add, p.c('cut')))].join('\n'),
    ai: 'base = 30' });
  p.text({ zin_pp_ulazek_cut_tt: '[From.GetName] is cursed for a year; its cords to us fall by 30.' });

  p.decision({ id: 'bind', icon: 'regency_seals', title: 'Bind by the Cords',
    desc: 'Their households are ours in all but name. Let the crown say so.', rootTrigger: 'has_country_flag = zin_folk_ulazek',
    target: `FROM = {\n${cords.heldByRoot}\n${ge(cords.var, p.constants.bind_at)}\nis_subject = no\nzin_pp_fair_target = yes\n}`, cost: 75,
    effect: [tip('zin_pp_ulazek_bind_tt'), hidden('set_autonomy = { target = FROM autonomy_state = zin_autonomy_tributary_hold end_wars = no }')].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_ulazek_bind_tt: '[From.GetName] becomes the tributary of the covens.' });

  p.decision({ id: 'meeting', icon: 'council_table', title: 'Call the Meeting of the Covens', visible: 'has_country_flag = zin_folk_ulazek', available: 'is_in_faction = no', cost: 50, cooldown: 3650,
    desc: 'The bog demands it. Call every coven to the black pool to meet as one.',
    effect: [tip('zin_pp_ulazek_meeting_tt'), hidden('create_faction = zin_pp_ulazek_meeting_name', 'save_event_target_as = zin_pp_holder',
      `every_country = {\nlimit = {\nhas_country_flag = zin_folk_ulazek\nNOT = { tag = ROOT }\nis_in_faction = no\n}\ncountry_event = { id = ${p.ev(11)} }\n}`)].join('\n'),
    ai: 'base = 5\nmodifier = {\nadd = 30\nhas_war = yes\n}' });
  p.text({ zin_pp_ulazek_meeting_tt: 'We found the Meeting of the Covens, and every coven realm is asked to it.', zin_pp_ulazek_meeting_name: 'The Meeting of the Covens' });

  p.event({ id: 10, kind: 'country', picture: 'hermitage', title: 'What the Covens Are Owed', fired_by: 'zin_pp_ulazek_ask',
    desc: 'An old woman of [zin_pp_holder.GetName], bone-beaded and sharp-eyed, sat down in our court without being asked and laid a bundle of knotted cords on the table. Every knot, she said, is a birth, a cure or a death the covens saw to in our land. The covens would like their due.',
    options: [
      { text: 'Pay the covens.', ai: 'base = 50', trigger: ['has_political_power > 39'], tip: 'We pay 40 authority and four hundred levies to the covens.', effect: [`add_political_power = -${p.constants.ask_pp}`, `add_manpower = -${p.constants.ask_men}`, `event_target:zin_pp_holder = { add_political_power = ${p.constants.ask_pp} add_manpower = ${p.constants.ask_men} }`] },
      { text: 'Show her the door.', ai: 50, tip: 'The covens may cut our cord.', effect: ['set_country_flag = { flag = zin_pp_ulazek_refused days = 365 }'] },
    ] });
  p.event({ id: 11, kind: 'country', picture: 'hermitage', title: 'The Covens Meet', fired_by: 'zin_pp_ulazek_meeting',
    desc: 'The mothers of [zin_pp_holder.GetName] have called the covens to the black pool. Every coven is asked to come and stand as one.',
    options: [
      { text: 'Our coven goes to the pool.', ai: 70, tip: 'We join the Meeting of the Covens.', effect: ['event_target:zin_pp_holder = { add_to_faction = PREV }'] },
      { text: 'Our coven keeps its own counsel.', ai: 30 },
    ] });
  return p;
}
