// Baazir, the roc riders: the Eyries and the Eyes for Hire (docs/specs/04_mechanics/peoples/baazir.md). The riders sell their sight to realms at
// war, found eyries on peaks a roc can reach whoever owns the valley below, and raid from the sky. The shared tree keeps the brood.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';

export default function baazir() {
  const p = new People('baazir', { name: 'the roc eyries', spec: 'docs/specs/04_mechanics/peoples/baazir.md' });
  p.const({ eyes_pp: 40 });
  p.idea('eyes', { name: 'Roc Riders\' Eyes', desc: 'Roc riders circle over the enemy and tell our captains every march they see.', picture: 'griffin_rider', modifier: { recon_factor: 0.2, planning_speed: 0.1 } });
  p.dyn('eyrie', { name: 'A Roc Eyrie', desc: 'Roc riders nest on the peaks above this land. They see everything below.', icon: 'griffin_rider', state: true, lines: [['local_supplies', -0.02]] });

  p.category({ title: 'The Eyries', icon: 'griffin_rider',
    desc: 'We sell our eyes to realms at war, raid from the sky, and found eyries on any peak a roc can reach. A peak beyond our border that our riders have nested on for long enough is ours to claim.' });

  p.pulse('every_owned_state = {', 'every_neighbor_state = {', 'limit = { has_state_flag = zin_pp_baazir_eyrie }', 'add_to_variable = { zin_pp_baazir_years = 0.0834 }', '}', '}');

  p.decision({ id: 'found_eyrie', icon: 'griffin_rider', title: 'Found an Eyrie', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'Send a bonded pair to nest on the peak beyond the border.', rootTrigger: 'has_country_flag = zin_folk_baazir',
    target: 'FROM = {\nzin_pp_land_highland = yes\nNOT = { has_state_flag = zin_pp_baazir_eyrie }\n}', cost: 25,
    effect: [tip('zin_pp_baazir_eyrie_tt'), hidden('FROM = { set_state_flag = zin_pp_baazir_eyrie set_variable = { zin_pp_baazir_years = 0 } add_dynamic_modifier = { modifier = zin_pp_baazir_eyrie } }')].join('\n'), ai: 'base = 15' });
  p.text({ zin_pp_baazir_eyrie_tt: 'Our riders nest above [From.GetName]; after three years the peak is ours to claim.' });
  p.decision({ id: 'claim', icon: 'snow_peak', title: 'Claim the Peak', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'The peak has been ours three years. Ask for the valley under it.', rootTrigger: 'has_country_flag = zin_folk_baazir\nhas_war = no',
    target: 'FROM = {\nhas_state_flag = zin_pp_baazir_eyrie\ncheck_variable = { zin_pp_baazir_years > 2.9 }\nzin_state_has_owner = yes\nNOT = { has_state_flag = zin_pp_baazir_asked }\nOWNER = { zin_pp_fair_target = yes }\n}', cost: 25,
    effect: [tip('zin_pp_baazir_claim_tt'), hidden('FROM = { save_event_target_as = zin_pp_state set_state_flag = { flag = zin_pp_baazir_asked days = 730 } }', 'set_temp_variable = { zin_arg_chance = 35 }', 'zin_pp_cede_ask = yes')].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_baazir_claim_tt: 'The owner of [From.GetName] is asked to leave the peak and its valley to the eyrie; a refusal leaves us a claim.' });
  p.askText = 'A roc rider of [zin_pp_asker.GetName] landed in the square of [zin_pp_state.GetName] with a bird the size of a barn. The eyrie has held the peak above us three years, he said, and would like the valley too.';
  p.decision({ id: 'sell_eyes', icon: 'eye_watchful', title: 'Sell the Eyes',
    desc: 'A realm at war wants to see its enemy\'s marches.', rootTrigger: 'has_country_flag = zin_folk_baazir',
    target: 'FROM = {\nhas_war = yes\nNOT = { has_war_with = ROOT }\nNOT = { tag = ROOT }\nNOT = { has_idea = zin_pp_baazir_eyes }\nOR = {\nis_neighbor_of = ROOT\nzin_pp_same_land = yes\n}\n}', cost: 0, cooldown: 180,
    effect: [tip('zin_pp_baazir_eyes_tt'), hidden(`add_political_power = ${p.constants.eyes_pp}`, `FROM = { add_political_power = -${p.constants.eyes_pp} add_timed_idea = { idea = zin_pp_baazir_eyes days = 180 } }`)].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_baazir_eyes_tt: '[From.GetName] pays 40 authority for half a year of our riders\' eyes: its scouts and planning improve.' });
  p.decision({ id: 'sky_raid', icon: 'griffin_rider', title: 'Sky-Raid', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'Fall from the sky on the caravans of the valley below an eyrie.', rootTrigger: 'has_country_flag = zin_folk_baazir\nNOT = { has_country_flag = zin_pp_baazir_raid_cd }',
    target: 'FROM = {\nhas_state_flag = zin_pp_baazir_eyrie\nzin_state_has_owner = yes\nNOT = { has_state_flag = zin_pp_raided }\nOWNER = { zin_pp_fair_target = yes NOT = { has_war_with = ROOT } NOT = { has_country_flag = zin_pp_gates_barred } }\n}', cost: 10,
    effect: [tip('zin_pp_baazir_raid_tt'), hidden('FROM = { save_event_target_as = zin_pp_state }', 'zin_pp_raid = yes', 'set_country_flag = { flag = zin_pp_baazir_raid_cd days = 60 }')].join('\n'), ai: 'base = 5\nmodifier = {\nadd = 10\nzin_behaviour_is_raider = yes\n}' });
  p.text({ zin_pp_baazir_raid_tt: 'A raid without war on [From.GetName] from the eyrie above it.' });
  return p;
}
