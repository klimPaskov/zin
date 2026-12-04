// Tzorrin, the stone-gaze mothers: the Garden of Statues (docs/specs/04_mechanics/peoples/tzorrin.md). The garden's fear keeps the Tinta Hills
// without a host; fear sent into the neighbours' hills empties them; the mothers keep every name, and give back lost names for the hills' peace.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';

export default function tzorrin() {
  const p = new People('tzorrin', { name: 'the stone-gaze mothers', spec: 'docs/specs/04_mechanics/peoples/tzorrin.md' });
  p.const({ envoy: 20, unveil_damage: 10 });
  const fear = p.stateValue({ id: 'fear', name: 'The Mothers\' Fear', icon: 'sun_veiled', flagAt: [100],
    desc: 'The garden of statues is close. Nobody here meets a veiled woman\'s eyes.', mods: { local_manpower: -0.004 } });
  p.dyn('dread', { name: 'The Garden\'s Dread', desc: 'Hosts that are not the mothers\' lose their nerve here.', icon: 'sun_veiled', state: true,
    enable: 'zin_state_has_controller = yes\nCONTROLLER = { NOT = { has_country_flag = zin_folk_tzorrin } }', lines: [['attrition_for_controller', 0.05]] });
  p.idea('unveiled', { name: 'The Mothers Unveiled', desc: 'The mothers lifted their veils. The garden is larger tonight.', picture: 'sun_veiled', modifier: { army_defence_factor: 0.3, army_morale_factor: 0.1 } });

  p.category({ title: 'The Garden', icon: 'sun_veiled',
    desc: 'The garden of statues keeps our hills. A veiled envoy sends fear into the neighbours\' hills; a hill-land at a hundred is emptied by it and can be given up. The mothers keep every name of every visitor, and give back a lost name to a realm that swears the hills\' peace.' });

  p.pulse('every_owned_state = {', 'every_neighbor_state = {', `limit = { ${ge(fear.var, 50)} NOT = { has_dynamic_modifier = { modifier = zin_pp_tzorrin_dread } } }`, 'add_dynamic_modifier = { modifier = zin_pp_tzorrin_dread }', '}', '}');

  p.decision({ id: 'envoy', icon: 'sun_veiled', title: 'Send a Veiled Envoy', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'A veiled woman walks into the hill lands beyond the border and asks to see the headman.', rootTrigger: 'has_country_flag = zin_folk_tzorrin',
    target: `FROM = {\n${lt(fear.var, 100)}\nNOT = { has_state_flag = zin_pp_tzorrin_visited }\n}`, cost: 20,
    effect: [tip('zin_pp_tzorrin_envoy_tt'), hidden('FROM = {', callv(fear.add, p.c('envoy')), 'set_state_flag = { flag = zin_pp_tzorrin_visited days = 120 }', '}')].join('\n'), ai: 'base = 15' });
  p.text({ zin_pp_tzorrin_envoy_tt: 'Fear of the garden grows in [From.GetName] (20).' });
  p.decision({ id: 'hills', icon: 'snow_peak', title: 'The Hills Are Ours', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'The garrison will not stay in a land so near the garden. Tell its lord.', rootTrigger: 'has_country_flag = zin_folk_tzorrin\nhas_war = no',
    target: 'FROM = {\nhas_state_flag = zin_pp_tzorrin_fear_100\nzin_state_has_owner = yes\nNOT = { has_state_flag = zin_pp_tzorrin_asked }\nOWNER = { zin_pp_fair_target = yes }\n}', cost: 25,
    effect: [tip('zin_pp_tzorrin_hills_tt'), hidden('FROM = { save_event_target_as = zin_pp_state set_state_flag = { flag = zin_pp_tzorrin_asked days = 730 } }', 'set_temp_variable = { zin_arg_chance = 55 }', 'zin_pp_cede_ask = yes')].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_tzorrin_hills_tt: 'The owner of [From.GetName] is asked to give up a land its men will not hold; a refusal leaves us a claim.' });
  p.askText = 'A veiled mother of [zin_pp_asker.GetName] sat by the well of [zin_pp_state.GetName] all day and nobody dared draw water. In the evening she said the hills were the garden\'s now, and left.';
  p.decision({ id: 'name', icon: 'book_lore', title: 'Give Back a Name',
    desc: 'A realm lost an ancestor to the garden long ago. The mothers kept the name; they will give it back for the hills\' peace.', rootTrigger: 'has_country_flag = zin_folk_tzorrin',
    target: 'FROM = {\nis_neighbor_of = ROOT\nNOT = { has_war_with = ROOT }\nNOT = { has_country_flag = zin_pp_tzorrin_named }\n}', cost: 20, cooldown: 365,
    effect: [tip('zin_pp_tzorrin_name_tt'), hidden('FROM = { set_country_flag = zin_pp_tzorrin_named add_stability = 0.05 add_opinion_modifier = { target = ROOT modifier = zin_pp_tzorrin_name_given } }', 'diplomatic_relation = { country = FROM relation = non_aggression_pact active = yes }', 'add_political_power = 30')].join('\n'), ai: 'base = 10' });
  p.opinion('name_given', { name: 'Gave back a lost name', value: 30, decay: 0.1 });
  p.text({ zin_pp_tzorrin_name_tt: '[From.GetName] learns a lost name of its line and swears the hills\' peace with us; we gain 30 authority.' });
  p.decision({ id: 'unveil', icon: 'sun_veiled', title: 'Unveil', visible: 'has_country_flag = zin_folk_tzorrin', available: 'has_war = yes', cost: 25, cooldown: 365,
    desc: 'The mothers lift their veils.', effect: 'add_timed_idea = { idea = zin_pp_tzorrin_unveiled days = 60 }', ai: 'base = 50' });
  return p;
}
