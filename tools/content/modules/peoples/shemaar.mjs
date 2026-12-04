// Shemaar, the lion-guardians: the Riddles and the Watches (docs/specs/04_mechanics/peoples/shemaar.md). The guardians are sworn to watches over
// sealed tombs and ask a riddle of every realm whose hosts would pass; whoever answers passes. A watch over a foreign tomb held for ten years
// gives a claim. The shared tree keeps the pride at the door.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';

export default function shemaar() {
  const p = new People('shemaar', { name: 'the lion-guardians', spec: 'docs/specs/04_mechanics/peoples/shemaar.md' });
  p.const({ watch_years: 10 });
  p.idea('wings', { name: 'The Wings of the Pride', desc: 'The lion-guardians take wing over the desert with our hosts.', picture: 'griffin_rider', modifier: { army_speed_factor: 0.15, army_defence_factor: 0.05 } });
  p.idea('cursed', { name: 'The Seal Broken', desc: 'We broke a sealed tomb the guardians kept. Its curse is on us.', picture: 'chain_broken', modifier: { stability_factor: -0.08, research_speed_factor: -0.05 } });
  p.dyn('watched', { name: 'A Sworn Watch', desc: 'The lion-guardians keep a watch over a sealed tomb in this land.', icon: 'seal_wax', state: true, lines: [['local_building_slots_factor', -0.2]] });

  p.category({ title: 'The Watches', icon: 'seal_wax',
    desc: 'We are sworn to watches over sealed tombs, and we ask a riddle of every realm whose hosts would pass through our land: whoever answers passes. We swear new watches over the tombs of the desert around us, whoever owns the sand above them, and a watch kept ten years gives us a claim.' });

  p.pulse('every_owned_state = {', 'every_neighbor_state = {', 'limit = { has_state_flag = zin_pp_shemaar_watch }', 'add_to_variable = { zin_pp_shemaar_years = 0.0834 }',
    ifb(`check_variable = { zin_pp_shemaar_years > ${p.constants.watch_years - 0.1} }\nNOT = { is_claimed_by = event_target:zin_pp_self }`, 'add_claim_by = event_target:zin_pp_self'), '}', '}');

  p.decision({ id: 'riddle', icon: 'seal_wax', title: 'Set the Riddle',
    desc: 'Their hosts want to pass. They must answer first.', rootTrigger: 'has_country_flag = zin_folk_shemaar',
    target: 'FROM = {\nis_neighbor_of = ROOT\nNOT = { has_war_with = ROOT }\nNOT = { has_country_flag = zin_pp_shemaar_asked }\n}', cost: 5, cooldown: 90,
    effect: [tip('zin_pp_shemaar_riddle_tt'), hidden('save_event_target_as = zin_pp_holder', 'FROM = { save_event_target_as = zin_pp_realm set_country_flag = { flag = zin_pp_shemaar_asked days = 365 } }', `FROM = { country_event = { id = ${p.ev(10)} } }`)].join('\n'), ai: 'base = 10' });
  p.text({ zin_pp_shemaar_riddle_tt: '[From.GetName] is set the riddle: the right answer gives its hosts passage through our land; a wrong one costs it.' });
  p.decision({ id: 'swear', icon: 'seal_wax', title: 'Swear a Watch', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'A sealed tomb lies under the sand beyond our border. The pride swears to keep it.', rootTrigger: 'has_country_flag = zin_folk_shemaar',
    target: 'FROM = {\nOR = {\nhas_state_flag = zin_pp_land_desert\nhas_state_flag = zin_pp_land_hills\n}\nNOT = { has_state_flag = zin_pp_shemaar_watch }\n}', cost: 25,
    effect: [tip('zin_pp_shemaar_swear_tt'), hidden('FROM = { set_state_flag = zin_pp_shemaar_watch set_variable = { zin_pp_shemaar_years = 0 } add_dynamic_modifier = { modifier = zin_pp_shemaar_watched } }')].join('\n'), ai: 'base = 10' });
  p.text({ zin_pp_shemaar_swear_tt: 'A watch is sworn over the tomb of [From.GetName]: its owner builds less there, and after ten years the land is ours to claim.' });
  p.decision({ id: 'take_wing', icon: 'griffin_rider', title: 'Take Wing', visible: 'has_country_flag = zin_folk_shemaar', available: 'has_war = yes', cost: 15, cooldown: 180,
    desc: 'The pride takes wing over the desert with our hosts.', effect: 'add_timed_idea = { idea = zin_pp_shemaar_wings days = 60 }', ai: 'base = 40' });

  p.event({ id: 10, kind: 'country', picture: 'hermitage', title: 'The Riddle at the Door', fired_by: 'zin_pp_shemaar_riddle',
    desc: 'A winged lion of [zin_pp_holder.GetName] lay across the road our hosts must take and asked: what walks the desert every day and leaves no track, and is never seen at the tomb?',
    options: [
      { text: 'The shadow of the noon.', ai: 'base = 30', tip: 'The answer pleases the pride: our hosts may pass through its land.', effect: ['event_target:zin_pp_holder = { diplomatic_relation = { country = event_target:zin_pp_realm relation = military_access active = yes } }', 'add_opinion_modifier = { target = event_target:zin_pp_holder modifier = zin_pp_shemaar_answered }'] },
      { text: 'The wind.', ai: 'base = 35', tip: 'A wrong answer: the road is closed to us for a year.', effect: ['add_stability = -0.02'] },
      { text: 'We will take another road.', ai: 35 },
    ] });
  p.opinion('answered', { name: 'Answered the riddle', value: 25, decay: 0.25 });
  return p;
}
