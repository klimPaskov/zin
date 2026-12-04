// Gwyrrith, the reed-serpents: Venom and Cure (docs/specs/04_mechanics/peoples/gwyrrith.md). The fens sell both halves of the fang: a court
// that buys cures comes to depend on them (realm life's ruler years: a cure adds years, a venom takes them from a rival), a court that buys
// venom owes a secret; withheld cures and called-in secrets turn into tribute and marsh land. The shared tree keeps the reed paths.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';

export default function gwyrrith() {
  const p = new People('gwyrrith', { name: 'the reed-serpent fens', spec: 'docs/specs/04_mechanics/peoples/gwyrrith.md' });
  p.const({ cure_years: 3, cure_dep: 15, venom_years: -4, venom_owed: 20, call_at: 60, fen: 20, cure_pp: 30, venom_pp: 40 });
  const cure = p.tie({ id: 'cure', name: 'Bought Cures' });
  const venom = p.tie({ id: 'venom', name: 'A Bought Venom' });
  const fen = p.stateValue({ id: 'fen', name: 'The Reed Paths', icon: 'river_ford', flagAt: [80],
    desc: 'The reed-serpents know every path through this fen that will bear a foot. Nobody else does.', mods: { local_supplies: -0.002 } });
  p.idea('cured', { name: 'The Fen\'s Cure', desc: 'Physicians of the fens tend our court and our wounded. Fewer die of their wounds this year.', picture: 'healer_herbs', modifier: { army_org_regain: 0.1, recruitable_population_factor: 0.03 } });

  p.category({ title: 'The Twofold Fang', icon: 'healer_herbs',
    desc: 'Every fang of the fen holds a venom and its cure, and we sell either. A court that buys our cures lives longer and comes to depend on them; at sixty we may withhold them for a price. A court that buys our venom against a rival owes us a secret; at sixty we may call it in. The reed paths run on into the neighbours\' marshes.' });

  p.pulse('every_owned_state = { limit = { has_state_flag = zin_pp_land_marsh } ' + callv(fen.add, 2).replace(/\n/g, ' ') + ' }');
  p.onTied(cure, `subtract_from_variable = { ${cure.var} = 1 }`, ifb(lt(cure.var, 1), `clear_variable = ${cure.var}`, `clear_variable = ${cure.var}_by`));

  const buyer = extra => `FROM = {\nNOT = { tag = ROOT }\nNOT = { has_war_with = ROOT }\nOR = {\nis_neighbor_of = ROOT\nzin_pp_same_land = yes\n}\n${extra}\n}`;
  p.decision({ id: 'cure', icon: 'healer_herbs', title: 'Sell the Cure',
    desc: 'Their ruler is failing, their wounded are dying, or their court is sick with worry. Send the physicians of the fen.', rootTrigger: 'has_country_flag = zin_folk_gwyrrith',
    target: buyer(`OR = {\nhas_war = yes\ncheck_variable = { zin_ruler_vigour < 8 }\nhas_country_flag = zin_realm_in_crisis\n}\nNOT = { has_idea = zin_pp_gwyrrith_cured }\nOR = {\nNOT = { has_variable = zin_pp_gwyrrith_cure_by }\nvar:zin_pp_gwyrrith_cure_by = { tag = ROOT }\n}`), cost: 10, cooldown: 120,
    effect: [tip('zin_pp_gwyrrith_cure_tt'), hidden('save_event_target_as = zin_pp_holder', 'FROM = { save_event_target_as = zin_pp_realm }', `add_political_power = ${p.constants.cure_pp}`, callv(cure.add, p.c('cure_dep')),
      `FROM = { add_timed_idea = { idea = zin_pp_gwyrrith_cured days = 365 } if = { limit = { has_variable = zin_ruler_vigour } add_to_variable = { zin_ruler_vigour = ${p.constants.cure_years} } } add_political_power = -${p.constants.cure_pp} }`)].join('\n'),
    ai: 'base = 10\nmodifier = {\nadd = 10\nFROM = { has_war = yes }\n}' });
  p.text({ zin_pp_gwyrrith_cure_tt: '[From.GetName] pays 30 authority for a year of the fen\'s cure: its wounded recover faster and its ruler gains three years of life. Its dependence on our cures grows by 15.' });

  p.decision({ id: 'venom', icon: 'mask_veiled', title: 'Sell the Venom',
    desc: 'A court hates a neighbour. We have what it needs, and a long memory of who bought it.', rootTrigger: 'has_country_flag = zin_folk_gwyrrith',
    target: buyer('any_neighbor_country = { NOT = { tag = ROOT } has_opinion = { target = PREV value < -24 } check_variable = { zin_ruler_vigour > 4 } }\nNOT = { has_variable = zin_pp_gwyrrith_venom_by }'), cost: 10, cooldown: 365,
    effect: [tip('zin_pp_gwyrrith_venom_tt'), hidden('save_event_target_as = zin_pp_holder', 'FROM = { save_event_target_as = zin_pp_realm }', `add_political_power = ${p.constants.venom_pp}`, callv(venom.add, p.c('venom_owed')),
      `FROM = { add_political_power = -${p.constants.venom_pp} random_neighbor_country = { limit = { NOT = { tag = ROOT } has_opinion = { target = PREV value < -24 } check_variable = { zin_ruler_vigour > 4 } } save_event_target_as = zin_pp_gwyrrith_victim } }`,
      `event_target:zin_pp_gwyrrith_victim = { add_to_variable = { zin_ruler_vigour = ${p.constants.venom_years} } add_stability = -0.05 event_target:zin_pp_realm = { set_variable = { zin_pp_gwyrrith_victim = PREV } } country_event = { id = ${p.ev(10)} } }`)].join('\n'),
    ai: 'base = 5' });
  p.text({ zin_pp_gwyrrith_venom_tt: '[From.GetName] pays 40 authority, and the ruler of a neighbour it hates falls sick: four years of life gone. [From.GetName] owes us the secret.' });

  p.decision({ id: 'withhold', icon: 'healer_herbs', title: 'Withhold the Cure',
    desc: 'They cannot do without our physicians any more. Let them learn what it costs.', rootTrigger: 'has_country_flag = zin_folk_gwyrrith',
    target: `FROM = {\n${cure.heldByRoot}\n${ge(cure.var, p.constants.call_at)}\n}`, cost: 10,
    effect: [tip('zin_pp_gwyrrith_withhold_tt'), hidden('save_event_target_as = zin_pp_holder', 'FROM = { save_event_target_as = zin_pp_realm }', `FROM = { country_event = { id = ${p.ev(11)} } }`)].join('\n'), ai: 'base = 15' });
  p.text({ zin_pp_gwyrrith_withhold_tt: '[From.GetName] must pay a heavy price to keep our physicians, or lose them and the years they gave its ruler.' });

  p.decision({ id: 'call_venom', icon: 'mask_veiled', title: 'Call In the Venom',
    desc: 'The court that bought our venom has grown proud. Remind it what we know.', rootTrigger: 'has_country_flag = zin_folk_gwyrrith',
    target: `FROM = {\n${venom.heldByRoot}\n${ge(venom.var, 20)}\n}`, cost: 15,
    effect: [tip('zin_pp_gwyrrith_call_tt'), hidden('save_event_target_as = zin_pp_holder', 'FROM = { save_event_target_as = zin_pp_realm }', `FROM = { country_event = { id = ${p.ev(12)} } }`)].join('\n'), ai: 'base = 10' });
  p.text({ zin_pp_gwyrrith_call_tt: '[From.GetName] gives us a marsh or border state for our silence, or its victim learns who poisoned its ruler.' });

  p.decision({ id: 'reeds', icon: 'river_ford', title: 'Walk the Reeds', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'Send the reed-walkers into the neighbour\'s marsh to learn its paths.', rootTrigger: 'has_country_flag = zin_folk_gwyrrith',
    target: `FROM = {\nhas_state_flag = zin_pp_land_marsh\n${lt(fen.var, 100)}\n}`, cost: 15,
    effect: [tip('zin_pp_gwyrrith_reeds_tt'), hidden('FROM = {', callv(fen.add, p.c('fen')), ifb(`${ge(fen.var, 80)}\nzin_state_has_owner = yes\nNOT = { has_state_flag = zin_pp_gwyrrith_asked }`, 'set_state_flag = { flag = zin_pp_gwyrrith_asked days = 730 }', 'save_event_target_as = zin_pp_state', 'set_temp_variable = { zin_arg_chance = 35 }', 'ROOT = { zin_pp_cede_ask = yes }'), '}')].join('\n'),
    ai: 'base = 10' });
  p.text({ zin_pp_gwyrrith_reeds_tt: 'We learn more of the paths of [From.GetName] (20); at eighty its owner is asked to leave the marsh to those who know it.' });
  p.askText = 'Reed-serpents of [zin_pp_asker.GetName] rose out of the water beside the causeway of [zin_pp_state.GetName] and said, very politely, that every safe path in that marsh is theirs, and so the marsh is theirs too.';

  p.event({ id: 10, kind: 'country', picture: 'generic_court', title: 'The Ruler Falls Sick', fired_by: 'zin_pp_gwyrrith_venom',
    desc: 'Our ruler fell sick at the spring feast: a fever, a grey tongue and a weakness that the physicians cannot name. They say the worst is past. They do not say what the illness has taken.',
    options: [{ text: 'Find out who was at that table.', ai: 1, effect: ['add_war_support = 0.02'] }] });
  p.event({ id: 11, kind: 'country', picture: 'generic_court', title: 'The Physicians Pack Their Bags', fired_by: 'zin_pp_gwyrrith_withhold',
    desc: 'The fen-physicians of [zin_pp_holder.GetName] are packing their bags. They will stay, they say, for a price: a share of our treasury every season.',
    options: [
      { text: 'Pay them to stay.', ai: 'base = 50\nmodifier = {\nadd = 30\ncheck_variable = { zin_ruler_vigour < 5 }\n}', trigger: ['has_political_power > 74'], tip: 'We pay 75 authority, and the cures go on.', effect: ['add_political_power = -75', 'event_target:zin_pp_holder = { add_political_power = 75 }'] },
      { text: 'Let them go.', ai: 50, tip: 'The cure ends, and with it two of the years it gave our ruler.', effect: ['if = { limit = { has_idea = zin_pp_gwyrrith_cured } remove_ideas = zin_pp_gwyrrith_cured }', 'if = { limit = { has_variable = zin_ruler_vigour } add_to_variable = { zin_ruler_vigour = -2 } }', 'clear_variable = zin_pp_gwyrrith_cure', 'clear_variable = zin_pp_gwyrrith_cure_by'] },
    ] });
  p.event({ id: 12, kind: 'country', picture: 'generic_court', title: 'What the Fen Remembers', fired_by: 'zin_pp_gwyrrith_call_venom',
    desc: 'A reed-serpent of [zin_pp_holder.GetName] came to our court and spoke softly of a certain feast and a certain fever. The fen keeps its silence, it said, for a price in land.',
    options: [
      { text: 'Give them a border land.', ai: 'base = 40', trigger: ['any_owned_state = { is_capital = no any_neighbor_state = { is_owned_by = event_target:zin_pp_holder } }'], tip: 'A border state passes to the fen, and the secret stays kept.',
        effect: ['random_owned_state = { limit = { is_capital = no any_neighbor_state = { is_owned_by = event_target:zin_pp_holder } } transfer_state_to = event_target:zin_pp_holder }', 'clear_variable = zin_pp_gwyrrith_venom', 'clear_variable = zin_pp_gwyrrith_venom_by'] },
      { text: 'Let them talk.', ai: 60, tip: 'The realm whose ruler was poisoned gains a grievance against us.', effect: ['if = { limit = { has_variable = zin_pp_gwyrrith_victim } var:zin_pp_gwyrrith_victim = { add_dynamic_modifier = { modifier = zin_pp_cause scope = ROOT days = 730 } } clear_variable = zin_pp_gwyrrith_victim }', 'add_stability = -0.05', 'clear_variable = zin_pp_gwyrrith_venom', 'clear_variable = zin_pp_gwyrrith_venom_by'] },
    ] });
  return p;
}
