// Mycids: the Rings Under the Soil (docs/specs/04_mechanics/peoples/mycids.md). The mycids are one body under the soil: their web runs beneath
// the neighbours' land, feeds on the dead of every battle above it, and where it is thick enough it fruits and the land is theirs. The living
// answer by salting the soil.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';

export default function mycids() {
  const p = new People('mycids', { name: 'the mycid rings', spec: 'docs/specs/04_mechanics/peoples/mycids.md' });
  p.const({ thread: 20, own_month: 2, spread: 1, war_feed: 3 });
  const web = p.stateValue({ id: 'web', name: 'The Web Beneath', icon: 'mushroom_grove', flagAt: [50, 80],
    desc: 'Pale threads run through the soil of this land. Mushrooms come up in rings where nobody planted them.', mods: { local_supplies: -0.002 } });
  p.dyn('spore', { name: 'Spore in the Air', desc: 'The mycids\' spore hangs in the air. Hosts that breathe it fight half asleep.', icon: 'mushroom_grove', state: true,
    enable: 'zin_state_has_controller = yes\nCONTROLLER = { NOT = { has_country_flag = zin_folk_mycids } }', lines: [['attrition_for_controller', 0.08]] });

  p.category({ title: 'The Web', icon: 'mushroom_grove',
    desc: 'We are one body under the soil. Our threads run beneath the neighbours\' land, and they grow faster wherever the dead of a battle lie above them. Where the web reaches eighty the rings fruit: an unguarded land is ours at once, and a guarded one is asked for. Our spore hangs over every land the web has reached.' });

  p.pulse('every_owned_state = {', callv(web.add, p.c('own_month')), ifb(ge(web.var, 50), 'every_neighbor_state = {', 'limit = { impassable = no NOT = { is_owned_by = event_target:zin_pp_self } }', callv(web.add, p.c('spread')),
    ifb('zin_state_has_owner = yes\nOWNER = { has_war = yes }', callv(web.add, p.c('war_feed'))), ifb(`${ge(web.var, 50)}\nNOT = { has_dynamic_modifier = { modifier = zin_pp_mycids_spore } }`, 'add_dynamic_modifier = { modifier = zin_pp_mycids_spore }'), '}'), '}');

  p.decision({ id: 'threads', icon: 'mushroom_grove', title: 'Send Out Threads', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'Push the web on under the border.', rootTrigger: 'has_country_flag = zin_folk_mycids', target: `FROM = {\n${lt(web.var, 100)}\nNOT = { has_state_flag = zin_pp_mycids_sent }\n}`, cost: 15,
    effect: [tip('zin_pp_mycids_threads_tt'), hidden('FROM = {', callv(web.add, p.c('thread')), 'set_state_flag = { flag = zin_pp_mycids_sent days = 120 }', '}')].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_mycids_threads_tt: 'The web under [From.GetName] grows by 20.' });
  p.decision({ id: 'fruit', icon: 'mushroom_grove', title: 'Fruit', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'The web is thick enough. Let the rings rise.', rootTrigger: 'has_country_flag = zin_folk_mycids\nhas_war = no',
    target: 'FROM = {\nhas_state_flag = zin_pp_mycids_web_80\nzin_state_has_owner = yes\nis_capital = no\nNOT = { has_state_flag = zin_pp_mycids_asked }\nOWNER = { zin_pp_fair_target = yes }\n}', cost: 25,
    effect: [tip('zin_pp_mycids_fruit_tt'), hidden('FROM = { save_event_target_as = zin_pp_state set_state_flag = { flag = zin_pp_mycids_asked days = 730 } }', 'set_temp_variable = { zin_arg_chance = 40 }',
      'if = { limit = { FROM = { OWNER = { num_divisions < 3 } } } set_temp_variable = { zin_arg_chance = 80 } }', 'zin_pp_cede_ask = yes')].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_mycids_fruit_tt: 'The rings rise in [From.GetName]: its owner is asked to give up a land already ours below; a realm with few hosts to clear the rings nearly always does. A refusal leaves us a claim.' });
  p.askText = 'Rings of pale mushrooms came up overnight all over [zin_pp_state.GetName], in the fields, in the barns, in the barracks. Something speaks out of them for [zin_pp_asker.GetName]: the land is theirs already, under the soil, and now above it.';
  p.decision({ id: 'settle', icon: 'mushroom_grove', title: 'Fruit in the Empty Land', stateTarget: true, targetArray: 'zin_pp_wild',
    desc: 'Nobody holds the land where our web runs.', rootTrigger: 'has_country_flag = zin_folk_mycids', target: 'FROM = { zin_state_has_owner = no impassable = no has_state_flag = zin_pp_mycids_web_50 }', cost: 15,
    effect: [tip('zin_pp_settle_tt'), hidden('FROM = { save_event_target_as = zin_pp_state }', 'zin_pp_settle = yes')].join('\n'), ai: 'base = 25' });

  p.answer({ title: 'The Rings in Our Fields', icon: 'farm_sowing', visible: 'NOT = { has_country_flag = zin_folk_mycids }\nany_owned_state = { has_state_flag = zin_pp_mycids_web_50 }',
    desc: 'Pale threads run under our fields and mushrooms come up in rings. The old women say to salt the soil before it is too late.' });
  p.decision({ id: 'salt', answer: true, icon: 'farm_sowing', title: 'Salt the Soil', stateTarget: true, targetArray: 'controlled_states',
    desc: 'Salt the fields where the rings come up.', rootTrigger: 'NOT = { has_country_flag = zin_folk_mycids }', target: 'FROM = { is_owned_by = ROOT has_state_flag = zin_pp_mycids_web_50 }', cost: 20, cooldown: 180,
    effect: [tip('zin_pp_mycids_salt_tt'), hidden('FROM = {', callv(web.add, -40), 'damage_building = { type = infrastructure damage = 1 }', '}')].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_mycids_salt_tt: 'The web under [From.GetName] falls by 40, and its fields are spoiled for a season.' });
  return p;
}
