// Giants: the Contest of Stones and the Hire of Hands (docs/specs/04_mechanics/peoples/giants.md). Giants settle borders by a contest at
// the boundary stone, hire out their hands to break walls, and keep treaty-stones that both sides fear to break. The shared tree of the
// giant holds (cairns and sleepers) keeps the holds' inner count.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';

export default function giants() {
  const p = new People('giants', { name: 'the giant holds', spec: 'docs/specs/04_mechanics/peoples/giants.md' });
  p.const({ name_start: 50, contest_roll: 50, contest_win: 10, contest_lose: -10, refuse_name: 5, hire_pp: 50, hire_arms: 150, stone_years: 20, broken_name: -25 });
  const name = p.value({ id: 'name', name: 'The Giants\' Name', icon: 'giant_hammer', start: 'name_start', centre: 50,
    desc: 'How far the giants\' word and strength are known. A great name wins contests before the first stone is thrown.',
    mods: { army_attack_factor: 0.002, political_power_gain: 0.004 } });
  const stone = p.tie({ id: 'stone', name: 'A Treaty-Stone' });

  p.category({ title: 'The Stones', icon: 'giant_hammer',
    desc: 'The giants\' name stands at [?zin_pp_giants_name|0] of a hundred. We settle borders the giants\' way, by a contest at the boundary stone, and the small folk around us have learned to accept the throw. We hire out our hands to break walls, and every treaty-stone we set is a promise both sides fear to break.' });

  p.pulse(ifb('has_war = no', callv(name.add, -0.2)));
  // a treaty-stone holds while the years run; it falls on its own at the end of twenty years
  p.onTied(stone, `subtract_from_variable = { ${stone.var} = 0.4 }`, ifb(lt(stone.var, 1), `clear_variable = ${stone.var}`, `clear_variable = ${stone.var}_by`));

  p.decision({ id: 'contest', icon: 'giant_hammer', title: 'Call a Contest of Stones', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'Set a stone at the border and send word: the land beyond goes to whoever throws farther. Few refuse a giant to his face.',
    rootTrigger: 'has_country_flag = zin_folk_giants\nhas_war = no\nNOT = { has_country_flag = zin_pp_giants_contest_cd }',
    target: ['FROM = {', 'zin_state_has_owner = yes', 'is_capital = no', 'OWNER = {', 'zin_pp_fair_target = yes', 'NOT = { tag = ROOT }', 'NOT = { has_war_with = ROOT }',
      'NOT = { AND = { has_variable = zin_pp_giants_stone_by var:zin_pp_giants_stone_by = { tag = ROOT } } }', 'NOT = { has_country_flag = zin_folk_giants }', '}', '}'].join('\n'),
    cost: 40,
    effect: [tip('zin_pp_giants_contest_tt'), hidden('set_country_flag = { flag = zin_pp_giants_contest_cd days = 365 }', 'save_event_target_as = zin_pp_holder',
      'FROM = { save_event_target_as = zin_pp_state OWNER = { save_event_target_as = zin_pp_realm } }', `event_target:zin_pp_realm = { country_event = { id = ${p.ev(10)} } }`)].join('\n'),
    ai: `base = 0\nmodifier = {\nadd = 10\n${ge(name.var, 60)}\n}\nmodifier = {\nadd = 5\nFROM = { OWNER = { num_divisions < 10 } }\n}` });
  p.text({ zin_pp_giants_contest_tt: 'The owner of [From.GetName] must meet our champion at the stone, refuse and give us our quarrel, or pay to keep the border. The contest is the giants\' name and host against the owner\'s best captain and garrison, with a hard throw on each side.' });

  p.effect('contest_throw', ['# The throw at the stone: the giants (event_target:zin_pp_holder) against the owner (THIS). Scope: the owner.',
    'set_temp_variable = { zin_t_own = num_divisions }', 'clamp_temp_variable = { var = zin_t_own min = 0 max = 20 }', 'multiply_temp_variable = { zin_t_own = 3 }',
    `set_temp_variable_to_random = { var = zin_t_roll min = 0 max = ${p.constants.contest_roll} }`, 'add_to_temp_variable = { zin_t_own = zin_t_roll }',
    `event_target:zin_pp_holder = { set_temp_variable = { zin_t_gi = ${name.var} } set_temp_variable = { zin_t_gd = num_divisions } }`, 'clamp_temp_variable = { var = zin_t_gd min = 0 max = 10 }', 'multiply_temp_variable = { zin_t_gd = 5 }', 'add_to_temp_variable = { zin_t_gi = zin_t_gd }',
    `set_temp_variable_to_random = { var = zin_t_roll min = 0 max = ${p.constants.contest_roll} }`, 'add_to_temp_variable = { zin_t_gi = zin_t_roll }',
    'if = {', 'limit = { check_variable = { zin_t_gi > zin_t_own } }', 'event_target:zin_pp_state = { transfer_state_to = event_target:zin_pp_holder }',
    'event_target:zin_pp_holder = {', callv(name.add, p.c('contest_win')), `country_event = { id = ${p.ev(11)} }`, '}', '}',
    'else = {', 'event_target:zin_pp_holder = {', callv(name.add, p.c('contest_lose')), `country_event = { id = ${p.ev(12)} }`, '}', '}'].join('\n'));

  p.decision({ id: 'hire', icon: 'siege_trebuchet', title: 'Hire Out the Hands',
    desc: 'A realm at war has walls it cannot break. Our hands can, for a price.',
    rootTrigger: 'has_country_flag = zin_folk_giants\nhas_war = no', target: 'FROM = {\nhas_war = yes\nNOT = { has_war_with = ROOT }\nNOT = { tag = ROOT }\nNOT = { has_idea = zin_pp_giants_hands }\n}', cost: 0, cooldown: 365,
    effect: [tip('zin_pp_giants_hire_tt'), hidden(`add_political_power = ${p.constants.hire_pp}`, `add_equipment_to_stockpile = { type = zin_arms_equipment amount = ${p.constants.hire_arms} }`, callv(name.add, 5),
      'FROM = { add_timed_idea = { idea = zin_pp_giants_hands days = 365 } add_opinion_modifier = { target = ROOT modifier = zin_pp_giants_hired } }')].join('\n'),
    ai: 'base = 10\nmodifier = {\nadd = 10\nFROM = { is_neighbor_of = ROOT }\n}' });
  p.idea('hands', { name: 'Giant Hands for Hire', desc: 'Giants walk with our hosts this year, and the walls before them come down.', picture: 'giant_hammer',
    modifier: { breakthrough_factor: 0.1, army_attack_factor: 0.05 } });
  p.opinion('hired', { name: 'Giant hands hired', value: 20, decay: 0.5 });
  p.text({ zin_pp_giants_hire_tt: 'For a year [From.GetName] breaks through harder with giants beside its hosts; we gain 50 authority, 150 arms and our name grows.' });

  p.decision({ id: 'stone', icon: 'quarry_stone', title: 'Set a Treaty-Stone',
    desc: 'Set a stone between us and a neighbour we trust, and carve the promise on it: neither raises a hand against the other for twenty years.',
    rootTrigger: 'has_country_flag = zin_folk_giants', target: 'FROM = {\nis_neighbor_of = ROOT\nNOT = { has_war_with = ROOT }\nhas_opinion = { target = ROOT value > 24 }\nNOT = { has_variable = zin_pp_giants_stone_by }\n}', cost: 25,
    effect: [tip('zin_pp_giants_stone_tt'), hidden('save_event_target_as = zin_pp_holder', 'FROM = { save_event_target_as = zin_pp_realm }', `FROM = { country_event = { id = ${p.ev(13)} } }`)].join('\n'),
    ai: 'base = 5\nmodifier = {\nadd = 10\nFROM = { num_divisions > 20 }\n}' });
  p.text({ zin_pp_giants_stone_tt: '[From.GetName] is asked to set a treaty-stone with us: twenty years of peace and trade between us; whoever breaks it faces every giant hold.' });

  p.decision({ id: 'heights', icon: 'snow_peak', title: 'Climb the Empty Heights', stateTarget: true, targetArray: 'zin_pp_wild',
    desc: 'The high ground beyond our border is empty. A hold of giants climbs up and stays.',
    rootTrigger: `has_country_flag = zin_folk_giants\n${ge(name.var, 40)}`, target: 'FROM = { zin_state_has_owner = no impassable = no zin_pp_land_highland = yes }', cost: 50, days: 365,
    effect: tip('zin_pp_settle_tt'), remove: 'FROM = { save_event_target_as = zin_pp_state }\nzin_pp_settle = yes', ai: 'base = 15' });

  p.decision({ id: 'broken', icon: 'chain_broken', title: 'Answer the Broken Stone',
    desc: 'A realm that set a stone with us has raised its hand against us. Every giant hold will answer.',
    rootTrigger: 'has_country_flag = zin_folk_giants', target: 'FROM = {\nhas_war_with = ROOT\nhas_variable = zin_pp_giants_stone_by\nvar:zin_pp_giants_stone_by = { tag = ROOT }\n}', cost: 0,
    effect: [tip('zin_pp_giants_broken_tt'), hidden('add_timed_idea = { idea = zin_pp_giants_rage days = 365 }', 'FROM = { clear_variable = zin_pp_giants_stone clear_variable = zin_pp_giants_stone_by add_opinion_modifier = { target = ROOT modifier = zin_pp_giants_stone_broken } }',
      'every_country = { limit = { has_country_flag = zin_folk_giants NOT = { tag = ROOT } } add_dynamic_modifier = { modifier = zin_pp_cause scope = FROM days = 730 } }')].join('\n'),
    ai: 'base = 50' });
  p.idea('rage', { name: 'The Broken Stone', desc: 'A promise carved in stone has been broken, and the giants have stopped being patient.', picture: 'giant_hammer', modifier: { army_attack_factor: 0.15, war_support_factor: 0.15 } });
  p.opinion('stone_broken', { name: 'Broke a treaty-stone', value: -60, decay: 0.1 });
  p.text({ zin_pp_giants_broken_tt: 'For a year our hosts strike with the rage of the broken stone, and every other giant hold may justify a war against [From.GetName].' });

  // ---- events
  p.event({ id: 10, kind: 'country', picture: 'beat_stone_in_woods', title: 'A Stone at the Border', fired_by: 'zin_pp_giants_contest',
    desc: 'A giant of [zin_pp_holder.GetName] has set a boulder on our border at [zin_pp_state.GetName] and called across the valley: the land beyond goes to whoever throws farther. The garrison would rather not be the ones to answer.',
    options: [
      { text: 'Meet them at the stone.', ai: 'base = 40\nmodifier = {\nadd = 30\nnum_divisions > 15\n}', tip: 'The contest decides who holds [zin_pp_state.GetName].', effect: ['zin_pp_giants_contest_throw = yes'] },
      { text: 'Refuse the contest.', ai: 30, tip: '[zin_pp_holder.GetName] gains a grievance against us, and its name grows.',
        effect: ['event_target:zin_pp_holder = {', 'add_dynamic_modifier = { modifier = zin_pp_cause scope = PREV days = 730 }', callv(name.add, p.c('refuse_name')), '}'] },
      { text: 'Pay them to take the stone away.', ai: 'base = 30', trigger: ['has_political_power > 59'], tip: 'We pay 60 authority; the giants keep it.', effect: ['add_political_power = -60', 'event_target:zin_pp_holder = { add_political_power = 60 }'] },
    ] });
  p.event({ id: 11, kind: 'country', picture: 'beat_stone_in_woods', title: 'The Stone Thrown Farthest', fired_by: 'zin_pp_giants_contest_throw (the giants won)',
    desc: 'Our champion\'s stone flew over the valley and buried itself on the far slope. The garrison of [zin_pp_state.GetName] packed its carts before dark, and the land is ours by the oldest law there is.',
    options: [{ text: 'Raise a cairn where it landed.', ai: 1 }] });
  p.event({ id: 12, kind: 'country', picture: 'beat_stone_in_woods', title: 'The Small Folk Threw Farther', fired_by: 'zin_pp_giants_contest_throw (the owner won)',
    desc: 'Whatever they used, a sling, an engine or simple luck, their stone landed past ours. Our champion has gone home to sulk, and the valley is laughing at us.',
    options: [{ text: 'Next time a bigger stone.', ai: 1 }] });
  p.event({ id: 13, kind: 'country', picture: 'beat_stone_in_woods', title: 'A Treaty-Stone Offered', fired_by: 'zin_pp_giants_stone',
    desc: 'The giants of [zin_pp_holder.GetName] have brought a standing stone to our border and offer to carve a promise on it: no hand raised between us for twenty years, and open roads for trade.',
    options: [
      { text: 'Carve the promise.', ai: 70, tip: 'Twenty years of peace with [zin_pp_holder.GetName]; whoever breaks it faces every giant hold.', effect: ['event_target:zin_pp_holder = {', callv(stone.add, 100), '}', 'add_opinion_modifier = { target = event_target:zin_pp_holder modifier = zin_pp_giants_hired }', 'diplomatic_relation = { country = event_target:zin_pp_holder relation = non_aggression_pact active = yes }'] },
      { text: 'We make no promises in stone.', ai: 30 },
    ] });
  return p;
}
