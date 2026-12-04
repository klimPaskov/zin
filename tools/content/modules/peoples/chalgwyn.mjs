// Chalgwyn, the grove-keepers: the Springs and the Spirit-Debt (docs/specs/04_mechanics/peoples/chalgwyn.md). The keepers speak to the small
// spirits of the springs in their own land and in the neighbours'; whoever drinks from a kept spring owes the spring-debt; a spring kept to
// a hundred asks to be kept by the keepers' realm; a wrong to a spring is never forgiven. The shared tree keeps the home spring's flow.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';

export default function chalgwyn() {
  const p = new People('chalgwyn', { name: 'the grove-keepers', spec: 'docs/specs/04_mechanics/peoples/chalgwyn.md' });
  p.const({ keep: 20, own_month: 2, debt_pp: 40, debt_arms: 150, refuse_wrong: 25, war_wrong: 5, wrong_at: 50 });
  const kept = p.stateValue({ id: 'kept', name: 'A Kept Spring', icon: 'healer_herbs', flagAt: [60, 100],
    desc: 'The spring of this land answers the grove-keepers. Its water runs clear, and those who drink it are in its debt.',
    mods: { local_supplies: 0.003 } });
  const wrong = p.tie({ id: 'wrong', name: 'The Unforgiven' });
  p.dyn('springs_thin', { name: 'The Springs Run Thin', desc: 'The springs of our land have turned their faces from us. Wells are low and the fields dry.', icon: 'healer_herbs', lines: [['local_supplies_for_controller', -0.1], ['stability_factor', -0.05]] });
  p.idea('boon_harvest', { name: 'The Spring\'s Harvest', desc: 'The small spirits of the springs gave the fields a year of plenty.', picture: 'farm_sowing', modifier: { stability_factor: 0.05, consumer_goods_factor: -0.03 } });
  p.idea('boon_storm', { name: 'The Storm Turned', desc: 'The spirits of the springs turned the year\'s storms away from our hosts.', picture: 'storm_veil', modifier: { attrition: -0.1, army_speed_factor: 0.05 } });
  p.idea('boon_path', { name: 'The Hidden Paths', desc: 'The spirits showed our wardens the paths under the leaves.', picture: 'forest_ancient', modifier: { recon_factor: 0.15, army_defence_factor: 0.05 } });

  p.category({ title: 'The Springs', icon: 'healer_herbs',
    desc: 'Every spring has a small spirit and the keepers speak to all of them. A spring we keep in a neighbour\'s land puts that realm in the spring\'s debt from sixty, and at a hundred the spring asks to be kept by us. A wrong to a spring is written in the unforgiven, and at fifty every grove-keeper may answer it.' });

  p.pulse('every_owned_state = {', callv(kept.add, p.c('own_month')), '}',
    'every_enemy_country = {', 'save_event_target_as = zin_pp_realm', 'event_target:zin_pp_self = {', callv(wrong.add, p.c('war_wrong')), '}', '}');

  p.decision({ id: 'keep', icon: 'healer_herbs', title: 'Keep a Spring', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'A keeper goes to the spring beyond the border, sits by it through the night and speaks to its spirit.', rootTrigger: 'has_country_flag = zin_folk_chalgwyn',
    target: `FROM = {\n${lt(kept.var, 100)}\nNOT = { has_state_flag = zin_pp_chalgwyn_visited }\n}`, cost: 20,
    effect: [tip('zin_pp_chalgwyn_keep_tt'), hidden('FROM = {', callv(kept.add, p.c('keep')), 'set_state_flag = { flag = zin_pp_chalgwyn_visited days = 180 }', 'if = { limit = { zin_state_has_owner = yes } OWNER = { add_opinion_modifier = { target = ROOT modifier = zin_pp_chalgwyn_clear_water } } }', '}')].join('\n'),
    ai: 'base = 15' });
  p.opinion('clear_water', { name: 'Our springs run clear', value: 10, decay: 0.5 });
  p.text({ zin_pp_chalgwyn_keep_tt: 'The spring of [From.GetName] answers us more (20), and its owner sees its water run clear.' });

  p.decision({ id: 'debt', icon: 'tribute_chest', title: 'Call the Spring-Debt',
    desc: 'They have drunk from kept springs for years. The springs ask their share.', rootTrigger: 'has_country_flag = zin_folk_chalgwyn',
    target: 'FROM = {\nNOT = { tag = ROOT }\nNOT = { has_country_flag = zin_folk_chalgwyn }\nany_owned_state = { has_state_flag = zin_pp_chalgwyn_kept_60 }\nNOT = { has_war_with = ROOT }\nNOT = { has_country_flag = zin_pp_chalgwyn_debt_asked }\n}', cost: 15,
    effect: [tip('zin_pp_chalgwyn_debt_tt'), hidden('save_event_target_as = zin_pp_holder', 'FROM = { save_event_target_as = zin_pp_realm set_country_flag = { flag = zin_pp_chalgwyn_debt_asked days = 365 } }', `FROM = { country_event = { id = ${p.ev(10)} } }`)].join('\n'), ai: 'base = 15' });
  p.text({ zin_pp_chalgwyn_debt_tt: '[From.GetName] pays the springs\' share in authority and arms, or its springs run thin for a year and the refusal is never forgiven.' });

  p.decision({ id: 'remembers', icon: 'tree_silver', title: 'The Spring Remembers', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'The spring beyond the border answers only us now. Its spirit asks that its land be kept by the keepers.', rootTrigger: 'has_country_flag = zin_folk_chalgwyn\nhas_war = no',
    target: 'FROM = {\nhas_state_flag = zin_pp_chalgwyn_kept_100\nzin_state_has_owner = yes\nNOT = { has_state_flag = zin_pp_chalgwyn_asked }\nOWNER = { zin_pp_fair_target = yes }\n}', cost: 30,
    effect: [tip('zin_pp_chalgwyn_rem_tt'), hidden('FROM = { save_event_target_as = zin_pp_state set_state_flag = { flag = zin_pp_chalgwyn_asked days = 730 } }', 'set_temp_variable = { zin_arg_chance = 40 }', 'zin_pp_cede_ask = yes')].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_chalgwyn_rem_tt: 'The owner of [From.GetName] is asked to let the spring\'s land pass to us; a refusal leaves us a claim and is written in the unforgiven.' });
  p.askText = 'A grove-keeper of [zin_pp_asker.GetName] came to us from the spring of [zin_pp_state.GetName] with moss in his hair and water in his cupped hands. The spring, he says, answers only his people now, and asks to be kept by them.';
  p.effect('on_refused', '# A refused spring is a wrong never forgiven. Scope: the keepers.\nevent_target:zin_pp_state = { if = { limit = { zin_state_has_owner = yes } OWNER = { save_event_target_as = zin_pp_realm } } }\nif = { limit = { has_event_target = zin_pp_realm } set_temp_variable = { zin_arg_value = 25 } zin_pp_chalgwyn_tie_wrong = yes }');

  p.decision({ id: 'unforgiven', icon: 'chain_broken', title: 'Never Forgiven',
    desc: 'The wrong is written and the springs have not forgotten it. Every grove-keeper will stand against the taker, and its springs will turn their faces from it.',
    rootTrigger: 'has_country_flag = zin_folk_chalgwyn', target: `FROM = {\n${wrong.heldByRoot}\n${ge(wrong.var, p.constants.wrong_at)}\nNOT = { has_dynamic_modifier = { modifier = zin_pp_chalgwyn_springs_thin } }\n}`, cost: 25,
    effect: [tip('zin_pp_chalgwyn_unf_tt'), hidden('FROM = { add_dynamic_modifier = { modifier = zin_pp_chalgwyn_springs_thin days = 730 } }',
      'every_country = { limit = { has_country_flag = zin_folk_chalgwyn } add_dynamic_modifier = { modifier = zin_pp_cause scope = FROM days = 730 } }')].join('\n'), ai: 'base = 30' });
  p.text({ zin_pp_chalgwyn_unf_tt: 'For two years the springs of [From.GetName] run thin, and every grove-keeper realm may justify a war against it.' });

  p.decision({ id: 'spirits', icon: 'mushroom_grove', title: 'Speak to the Small Spirits', visible: 'has_country_flag = zin_folk_chalgwyn', cost: 30, cooldown: 365,
    desc: 'Go to the springs at the year\'s turning and ask the small spirits for a favour.', effect: `country_event = { id = ${p.ev(11)} }`, ai: 'base = 20' });

  p.event({ id: 10, kind: 'country', picture: 'generic_wilds', title: 'The Spring-Debt', fired_by: 'zin_pp_chalgwyn_debt',
    desc: 'A keeper of [zin_pp_holder.GetName] stood in our court with a cup of spring water and poured it on the floor. Our land has drunk from the kept springs for years, he said, and the springs ask their share.',
    options: [
      { text: 'Pay the springs\' share.', ai: 'base = 50', trigger: ['has_political_power > 39'], tip: 'We pay 40 authority and 150 arms to the keepers.', effect: [`add_political_power = -${p.constants.debt_pp}`, `add_equipment_to_stockpile = { type = zin_arms_equipment amount = -${p.constants.debt_arms} }`, `event_target:zin_pp_holder = { add_political_power = ${p.constants.debt_pp} add_equipment_to_stockpile = { type = zin_arms_equipment amount = ${p.constants.debt_arms} } }`] },
      { text: 'We owe water nothing.', ai: 50, tip: 'Our springs run thin for a year, and the keepers never forgive it.', effect: ['add_dynamic_modifier = { modifier = zin_pp_chalgwyn_springs_thin days = 365 }', 'event_target:zin_pp_holder = {', callv(wrong.add, p.c('refuse_wrong')), '}'] },
    ] });
  p.event({ id: 11, kind: 'country', picture: 'generic_wilds', title: 'The Small Spirits Answer', fired_by: 'zin_pp_chalgwyn_spirits',
    desc: 'At the turning of the year the keepers went to every spring and asked. By morning the answer was in the water: the small spirits would grant one favour, and let the keepers choose.',
    options: [
      { text: 'A year of plenty in the fields.', ai: 40, effect: ['add_timed_idea = { idea = zin_pp_chalgwyn_boon_harvest days = 365 }'] },
      { text: 'Turn the storms from our hosts.', ai: 'base = 20\nmodifier = {\nadd = 30\nhas_war = yes\n}', effect: ['add_timed_idea = { idea = zin_pp_chalgwyn_boon_storm days = 365 }'] },
      { text: 'Show our wardens the hidden paths.', ai: 30, effect: ['add_timed_idea = { idea = zin_pp_chalgwyn_boon_path days = 365 }'] },
    ] });
  return p;
}
