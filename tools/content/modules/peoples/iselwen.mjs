// The Orveil (Iselwen): Counsel at Dusk and the Kept Whispers (docs/specs/04_mechanics/peoples/iselwen.md). The Orveil sell counsel to courts
// in trouble and keep every answer as a whisper: a court that leans on their counsel is guided by it, and a court whose whispers they hold
// can be made to pay for silence. The shared tree keeps the night libraries.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';

export default function iselwen() {
  const p = new People('orveil', { name: 'the Orveil', spec: 'docs/specs/04_mechanics/peoples/iselwen.md', folks: ['iselwen'] });
  p.const({ counsel: 15, whisper: 10, hood_at: 50, speak_at: 60, guide_at: 90, counsel_pp: 25 });
  const counsel = p.tie({ id: 'counsel', name: 'Counsel at Dusk' });
  const whispers = p.tie({ id: 'whispers', name: 'Kept Whispers' });
  p.idea('counselled', { name: 'Counsel at Dusk', desc: 'A hood of living dark sits at our council table at dusk and answers what it is asked.', picture: 'mask_veiled', modifier: { planning_speed: 0.1, research_speed_factor: 0.03, political_power_gain: 0.1 } });
  p.idea('hood_seated', { name: 'A Hood at Court', desc: 'An Orveil sits on our council. Its counsel is good. Our foreign policy follows it more than our lords like.', picture: 'mask_veiled', modifier: { political_power_gain: 0.15, opinion_gain_monthly_factor: 0.1 } });

  p.category({ title: 'Counsel at Dusk', icon: 'mask_veiled',
    desc: 'We sell counsel at dusk to any court that asks, and keep every answer as a whisper. A court whose counsel reaches fifty may take a hood at its council; at ninety it is guided by us. A court whose whispers reach sixty may be asked to pay for our silence.' });

  p.onTied(counsel, `subtract_from_variable = { ${counsel.var} = 0.5 }`, ifb(lt(counsel.var, 1), `clear_variable = ${counsel.var}`, `clear_variable = ${counsel.var}_by`, 'if = { limit = { has_idea = zin_pp_orveil_hood_seated } remove_ideas = zin_pp_orveil_hood_seated }'));

  p.decision({ id: 'counsel', icon: 'scroll_sealed', title: 'Offer Counsel',
    desc: 'A court is at war, in crisis or without an heir. At dusk, a hood comes to its door.', rootTrigger: 'has_country_flag = zin_folk_iselwen',
    target: 'FROM = {\nNOT = { tag = ROOT }\nNOT = { has_war_with = ROOT }\nOR = {\nhas_war = yes\nhas_country_flag = zin_realm_in_crisis\nNOT = { zin_realm_has_named_heir = yes }\n}\nOR = {\nis_neighbor_of = ROOT\nzin_pp_same_land = yes\n}\nNOT = { has_idea = zin_pp_orveil_counselled }\nOR = {\nNOT = { has_variable = zin_pp_orveil_counsel_by }\nvar:zin_pp_orveil_counsel_by = { tag = ROOT }\n}\n}', cost: 10, cooldown: 120,
    effect: [tip('zin_pp_orveil_counsel_tt'), hidden('save_event_target_as = zin_pp_holder', 'FROM = { save_event_target_as = zin_pp_realm }', `FROM = { country_event = { id = ${p.ev(10)} } }`)].join('\n'), ai: 'base = 15' });
  p.text({ zin_pp_orveil_counsel_tt: '[From.GetName] is offered our counsel for a price; if it accepts, it plans and governs better for a year, and its counsel and whispers with us grow.' });

  p.decision({ id: 'hood', icon: 'mask_veiled', title: 'Place a Hood at Court',
    desc: 'The court has leaned on our counsel long enough to want it every day.', rootTrigger: 'has_country_flag = zin_folk_iselwen',
    target: `FROM = {\n${counsel.heldByRoot}\n${ge(counsel.var, p.constants.hood_at)}\nNOT = { has_idea = zin_pp_orveil_hood_seated }\n}`, cost: 25,
    effect: [tip('zin_pp_orveil_hood_tt'), hidden('FROM = { add_ideas = zin_pp_orveil_hood_seated add_opinion_modifier = { target = ROOT modifier = zin_pp_orveil_guided } }')].join('\n'), ai: 'base = 20' });
  p.opinion('guided', { name: 'Guided by the Orveil', value: 30, decay: 0.2 });
  p.text({ zin_pp_orveil_hood_tt: '[From.GetName] takes a hood of the Orveil at its council, governs better and thinks well of us, as long as our counsel lasts.' });

  p.decision({ id: 'guide', icon: 'elven_council', title: 'Take the Court Under Our Guidance',
    desc: 'The court cannot decide anything without us any more. Say so in its charters.', rootTrigger: 'has_country_flag = zin_folk_iselwen',
    target: `FROM = {\n${counsel.heldByRoot}\n${ge(counsel.var, p.constants.guide_at)}\nis_subject = no\nzin_pp_fair_target = yes\n}`, cost: 75,
    effect: [tip('zin_pp_orveil_guide_tt'), hidden('set_autonomy = { target = FROM autonomy_state = zin_autonomy_protectorate end_wars = no }')].join('\n'), ai: 'base = 15' });
  p.text({ zin_pp_orveil_guide_tt: '[From.GetName] becomes our protectorate, guided by our counsel.' });

  p.decision({ id: 'speak', icon: 'eye_watchful', title: 'Speak a Whisper',
    desc: 'We know what the court said at dusk. It would rather nobody else did.', rootTrigger: 'has_country_flag = zin_folk_iselwen',
    target: `FROM = {\n${whispers.heldByRoot}\n${ge(whispers.var, p.constants.speak_at)}\n}`, cost: 15,
    effect: [tip('zin_pp_orveil_speak_tt'), hidden('save_event_target_as = zin_pp_holder', 'FROM = { save_event_target_as = zin_pp_realm }', `FROM = { country_event = { id = ${p.ev(11)} } }`)].join('\n'), ai: 'base = 10' });
  p.text({ zin_pp_orveil_speak_tt: '[From.GetName] pays for our silence with authority or a border land, or its rival hears what it said.' });

  p.decision({ id: 'stars', icon: 'compass_rose', title: 'Read the Stars', visible: 'has_country_flag = zin_folk_iselwen', cost: 20, cooldown: 365,
    desc: 'Read the sky of the year from the highest hollow.', effect: 'add_timed_idea = { idea = zin_pp_orveil_starread days = 180 }', ai: 'base = 10' });
  p.idea('starread', { name: 'The Stars Read', desc: 'The year\'s sky has been read, and our captains know which roads the weather will close.', picture: 'compass_rose', modifier: { planning_speed: 0.15, army_speed_factor: 0.05 } });

  p.event({ id: 10, kind: 'country', picture: 'hermitage', title: 'A Hood at Dusk', fired_by: 'zin_pp_orveil_counsel',
    desc: 'At dusk a tall hood of living dark stood at our door, sent by [zin_pp_holder.GetName]. There is no face inside it, only depth and one far point of light. It offers counsel on whatever troubles us, for a price, and it will keep whatever we say.',
    options: [
      { text: 'Let it in and ask.', ai: 'base = 60', trigger: [`has_political_power > ${p.constants.counsel_pp - 1}`], tip: 'We pay 25 authority for a year of good counsel.',
        effect: [`add_political_power = -${p.constants.counsel_pp}`, 'add_timed_idea = { idea = zin_pp_orveil_counselled days = 365 }', `event_target:zin_pp_holder = { add_political_power = ${p.constants.counsel_pp} ${callv(counsel.add, p.c('counsel')).replace(/\n/g, ' ')} ${callv(whispers.add, p.c('whisper')).replace(/\n/g, ' ')} }`] },
      { text: 'Close the door.', ai: 40 },
    ] });
  p.event({ id: 11, kind: 'country', picture: 'hermitage', title: 'What Was Said at Dusk', fired_by: 'zin_pp_orveil_speak',
    desc: 'The hood from [zin_pp_holder.GetName] came again, and this time it spoke first. It repeated, word for word, a thing our ruler said at dusk a year ago. Then it asked what our silence was worth to us.',
    options: [
      { text: 'Pay for the silence.', ai: 'base = 50', trigger: ['has_political_power > 59'], tip: 'We pay 60 authority, and the whispers are kept.', effect: ['add_political_power = -60', 'event_target:zin_pp_holder = { add_political_power = 60 }', 'event_target:zin_pp_holder = {', callv(whispers.add, -40), '}'] },
      { text: 'Give them a border land.', ai: 'base = 20', trigger: ['any_owned_state = { is_capital = no any_neighbor_state = { is_owned_by = event_target:zin_pp_holder } }'], tip: 'A border state passes to the Orveil.', effect: ['random_owned_state = { limit = { is_capital = no any_neighbor_state = { is_owned_by = event_target:zin_pp_holder } } transfer_state_to = event_target:zin_pp_holder }', 'event_target:zin_pp_holder = {', callv(whispers.add, -100), '}'] },
      { text: 'Let it speak. We have nothing to hide.', ai: 30, tip: 'Calm falls, and our neighbours think worse of us.', effect: ['add_stability = -0.08', 'every_neighbor_country = { add_opinion_modifier = { target = ROOT modifier = zin_pp_orveil_spoken } }', 'event_target:zin_pp_holder = {', callv(whispers.add, -100), '}'] },
    ] });
  p.opinion('spoken', { name: 'Their secrets were spoken', value: -15, decay: 0.5 });
  return p;
}
