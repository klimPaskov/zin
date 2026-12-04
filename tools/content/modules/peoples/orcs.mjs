// Orcs: the Ring and the Hunger (docs/specs/04_mechanics/peoples/orcs.md). Hunger grows in peace and is fed by raids, tusk-tribute and war;
// chiefs win whole holds in the ring; the Great Gathering binds the holds that come into one faction for as long as it wins.
import { People, ge, lt, gt, ifb, not, OR, tip, hidden, callv } from './kit.mjs';

export default function orcs() {
  const p = new People('orcs', { name: 'the orc holds', spec: 'docs/specs/04_mechanics/peoples/orcs.md' });
  p.const({ hunger_start: 40, hunger_peace: 3, hunger_war: 1, raid_hunger: -8, raid_standing: 3, tribute_hunger: -3, tribute_pp: 1, tribute_arms: 50,
    tribute_months: 5, standing_start: 50, feast_hunger: -20, feast_standing: -15, hills_hunger: -15, ring_roll: 40, ring_win_standing: 20, ring_lose_standing: -25,
    refuse_ring_standing: -20, refuse_ring_hunger: 10, turning_hunger: 60, turning_standing: -30, bw_hunger: -15, bw_standing: 10,
    moot_centre: 50, moot_feed: -0.04, yoke_feed: -3 });
  const hunger = p.value({ id: 'hunger', name: 'The Hunger of the Hold', icon: 'orc_axe', start: 'hunger_start', centre: 50,
    desc: 'How hungry the hold is for meat, iron and a fight. A hungry hold strikes harder and keeps worse order at home.',
    mods: { army_attack_factor: 0.002, stability_factor: -0.002 },
    tiers: [{ at: 85, up: 'activate_mission = zin_pp_orcs_turning' }] });
  const standing = p.value({ id: 'standing', name: 'The Chief\'s Standing', icon: 'war_drums', start: 'standing_start', centre: 50,
    desc: 'How far the holds fear and follow the chief: won fights, raids and wars raise it, and every loss is remembered at the ring.',
    mods: { army_org_factor: 0.002, political_power_gain: 0.004 } });
  const tribute = p.tie({ id: 'tribute', name: 'Tusk-Tribute' });

  p.category({ title: 'The Ring', icon: 'orc_axe',
    desc: 'The hold\'s hunger stands at [?zin_pp_orcs_hunger|0] of a hundred and the chief\'s standing at [?zin_pp_orcs_standing|0]. In peace the hunger climbs every month: raids, tribute and war feed it, and at eighty-five the hold turns on itself. The ring is where chiefs win whole holds, and a chief with standing to spare can call the holds to the Great Gathering.' });

  // ---- the pulse
  // the Moot Fire of shared_orc_warbands (the kind tree): the hold's goodwill at the fire (zin_shared_orc_warbands_loyalty, 0 to 100) feeds the
  // hunger below the middle and starves it above (the feast's goodwill lowers the hunger); a hold under Goldoroth's Iron Yoke (the Dark Lands
  // mechanic, zin_dark_is_tributary) is fed by Goldoroth's wars
  p.pulse(ifb('has_variable = zin_shared_orc_warbands_loyalty', 'set_temp_variable = { zin_arg_value = zin_shared_orc_warbands_loyalty }',
    `subtract_from_temp_variable = { zin_arg_value = ${p.c('moot_centre')} }`, `multiply_temp_variable = { zin_arg_value = ${p.c('moot_feed')} }`, `${hunger.add} = yes`),
    ifb('zin_dark_is_tributary = yes\nOVERLORD = { has_war = yes }', callv(hunger.add, p.c('yoke_feed'))));
  p.pulse(ifb('has_war = no', callv(hunger.add, p.c('hunger_peace'))), 'else = {', callv(hunger.add, p.c('hunger_war')), '}',
    // a Gathering that has lost its leader's war or its leader: the holds go home
    ifb(`has_country_flag = zin_pp_orcs_gathering_leader\nOR = {\nhas_capitulated = yes\nis_faction_leader = no\n}`, 'clr_country_flag = zin_pp_orcs_gathering_leader', `country_event = { id = ${p.ev(31)} }`));
  // the tribute's payer, in its own pulse: the holder eats, the payer pays, and the tribute runs down
  p.onTied(tribute, `var:${tribute.var}_by = {`, callv(hunger.add, p.c('tribute_hunger')), `add_political_power = ${p.constants.tribute_pp}`,
    `add_equipment_to_stockpile = { type = zin_arms_equipment amount = ${p.constants.tribute_arms} }`, '}',
    `if = { limit = { NOT = { has_dynamic_modifier = { modifier = zin_pp_orcs_tribute_paid } } } add_dynamic_modifier = { modifier = zin_pp_orcs_tribute_paid } }`,
    `subtract_from_variable = { ${tribute.var} = 5 }`,
    ifb(lt(tribute.var, 1), `clear_variable = ${tribute.var}`, `clear_variable = ${tribute.var}_by`, 'remove_dynamic_modifier = { modifier = zin_pp_orcs_tribute_paid }'));
  p.dyn('tribute_paid', { name: 'Tusk-Tribute Paid', desc: 'Meat, iron and silver go to the orc hold every month so that its raiders ride somewhere else.', icon: 'tribute_chest',
    lines: [['industrial_capacity_factory', -0.05], ['political_power_gain', -0.1]] });

  // ---- decisions
  const raidable = list => list.join('\n');
  p.decision({ id: 'raid', icon: 'goblin_raiders', title: 'Raid', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'Send the young blades over the border by night for arms, meat and men. The hold eats, the chief is cheered, and the neighbour remembers.',
    rootTrigger: raidable(['has_country_flag = zin_folk_orcs', 'NOT = { has_country_flag = zin_pp_orcs_raid_cd }', 'has_capitulated = no']),
    target: raidable(['FROM = {', 'zin_state_has_owner = yes', 'NOT = { has_state_flag = zin_pp_raided }', 'OWNER = {', 'zin_pp_fair_target = yes', 'NOT = { tag = ROOT }',
      'NOT = { has_country_flag = zin_pp_gates_barred }', 'NOT = { is_in_faction_with = ROOT }', 'NOT = { is_subject_of = ROOT }', 'NOT = { has_war_with = ROOT }',
      `NOT = { AND = { has_variable = ${tribute.var}_by var:${tribute.var}_by = { tag = ROOT } } }`, '}', '}']),
    cost: 15,
    effect: [tip('zin_pp_orcs_raid_tt'), hidden('FROM = { save_event_target_as = zin_pp_state }', 'zin_pp_raid = yes', callv(hunger.add, p.c('raid_hunger')), callv(standing.add, p.c('raid_standing')),
      'set_country_flag = { flag = zin_pp_orcs_raid_cd days = 45 }')].join('\n'),
    ai: ['base = 0', `modifier = {\nadd = 5\n${ge(hunger.var, 50)}\n}`, `modifier = {\nadd = 10\n${ge(hunger.var, 70)}\n}`, 'modifier = {\nadd = 5\nzin_behaviour_is_raider = yes\n}',
      'modifier = {\nfactor = 0\nhas_war = yes\n}', 'modifier = {\nfactor = 0.2\nFROM = { OWNER = { zin_realm_tier_a = yes } }\n}'].join('\n') });
  p.text({ zin_pp_orcs_raid_tt: 'Our raiders bring back arms, men and craft; the hunger falls by 8 and the chief\'s standing rises by 3. The raided realm may mark us for a year.' });

  p.decision({ id: 'demand_tribute', icon: 'tribute_chest', title: 'Demand the Tusk-Tribute',
    desc: 'Send a tusk on a cord to a weaker neighbour. A realm that pays feeds the hold every month and is not raided; a realm that refuses gives the hold its quarrel.',
    rootTrigger: 'has_country_flag = zin_folk_orcs\nhas_war = no\nNOT = { has_country_flag = zin_pp_orcs_tribute_cd }',
    target: ['FROM = {', 'is_neighbor_of = ROOT', 'zin_pp_fair_target = yes', 'NOT = { has_country_flag = zin_folk_orcs }', 'NOT = { is_in_faction_with = ROOT }', 'NOT = { has_war_with = ROOT }', 'NOT = { zin_dark_is_tributary = yes }',
      `NOT = { has_variable = ${tribute.var}_by }`, '}', 'zin_pp_outnumbers_twofold = yes'].join('\n'),
    cost: 25,
    effect: [tip('zin_pp_orcs_tribute_tt'), hidden('set_country_flag = { flag = zin_pp_orcs_tribute_cd days = 120 }', 'save_event_target_as = zin_pp_holder', 'FROM = { save_event_target_as = zin_pp_realm }',
      `FROM = { country_event = { id = ${p.ev(10)} } }`)].join('\n'),
    ai: ['base = 0', `modifier = {\nadd = 8\n${ge(hunger.var, 40)}\n}`, `modifier = {\nadd = 5\n${ge(standing.var, 60)}\n}`, 'modifier = {\nfactor = 0.3\nFROM = { zin_realm_tier_a = yes }\n}'].join('\n') });
  p.text({ zin_pp_orcs_tribute_tt: '[From.GetName] is asked to pay the tusk-tribute: meat, iron and silver every month for about twenty months, or give us our quarrel.' });

  p.decision({ id: 'challenge', icon: 'war_drums', title: 'Challenge the Chief',
    desc: 'Walk into the ring before a neighbouring hold and call its chief out. Win, and the hold is ours; lose, and every hold will hear of it.',
    rootTrigger: 'has_country_flag = zin_folk_orcs\nhas_war = no\nhas_capitulated = no\nNOT = { has_country_flag = zin_pp_orcs_ring_cd }',
    target: ['FROM = {', 'has_country_flag = zin_folk_orcs', 'is_neighbor_of = ROOT', 'has_war = no', 'zin_pp_fair_target = yes', 'NOT = { is_subject_of = ROOT }', 'NOT = { ROOT = { is_subject_of = PREV } }', 'NOT = { zin_dark_is_tributary = yes }', '}'].join('\n'),
    cost: 50,
    effect: [tip('zin_pp_orcs_challenge_tt'), hidden('set_country_flag = { flag = zin_pp_orcs_ring_cd days = 365 }', 'save_event_target_as = zin_pp_challenger', 'FROM = { save_event_target_as = zin_pp_challenged }',
      `FROM = { country_event = { id = ${p.ev(12)} } }`)].join('\n'),
    ai: ['base = 0', `modifier = {\nadd = 10\n${ge(standing.var, 60)}\nFROM = { ${lt(standing.var, 50)} }\n}`, 'modifier = {\nadd = 5\nnum_divisions > 5\n}',
      `modifier = {\nfactor = 0\nFROM = { ${gt(standing.var, 70)} }\n}`].join('\n') });
  p.text({ zin_pp_orcs_challenge_tt: 'The chief of [From.GetName] must meet ours in the ring or lose face. The winner takes the loser\'s hold: whole on the free course of the age, as a bound hold otherwise. Standing, the host\'s size and a hard fight decide it.' });

  p.decision({ id: 'feud', icon: 'orc_axe', title: 'Blood-Ring Feud', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'A chief who refused our ring has no right to his border. Take the land he would not fight for.',
    rootTrigger: 'has_country_flag = zin_folk_orcs\nhas_war = no\nhas_border_war = no',
    target: ['FROM = {', 'zin_state_has_owner = yes', 'OWNER = {', 'has_variable = zin_pp_orcs_refused_by', 'var:zin_pp_orcs_refused_by = { tag = ROOT }', 'zin_pp_fair_target = yes', 'has_border_war = no', '}', '}'].join('\n'),
    cost: 30,
    effect: [tip('zin_pp_orcs_feud_tt'), hidden('FROM = {', 'save_event_target_as = zin_pp_state', 'random_neighbor_state = {', 'limit = { is_owned_by = ROOT }', 'save_event_target_as = zin_pp_from', '}', '}',
      'if = { limit = { has_event_target = zin_pp_from } zin_pp_orcs_border_war = yes }')].join('\n'),
    ai: 'base = 0\nmodifier = {\nadd = 15\nnum_divisions > 3\n}' });
  p.text({ zin_pp_orcs_feud_tt: 'A border war for [From.GetName] alone; the land changes hands if we win it.' });
  p.borderWar('border_war', { modifier: 0.1, win: p.ev(50), lose: p.ev(51), cancel: p.ev(52) });

  p.decision({ id: 'feast', icon: 'feast_table', title: 'Feast the Holds',
    desc: 'Open the meat-stores and call every chief who owes us to the fire. The hunger falls, and the chief\'s standing is spent on full bellies.',
    rootTrigger: undefined, visible: 'has_country_flag = zin_folk_orcs', available: ge(standing.var, 20), cost: 50, cooldown: 180,
    effect: [callv(hunger.add, p.c('feast_hunger')), callv(standing.add, p.c('feast_standing')), 'every_subject_country = { add_opinion_modifier = { target = ROOT modifier = zin_pp_orcs_feasted } }'].join('\n'),
    ai: `base = 0\nmodifier = {\nadd = 10\n${ge(hunger.var, 75)}\n}` });
  p.opinion('feasted', { name: 'Fed at our fire', value: 20, decay: 1 });

  p.decision({ id: 'empty_hills', icon: 'mountain_pass', title: 'Take the Empty Hills', stateTarget: true, targetArray: 'zin_pp_wild',
    desc: 'Nobody holds the land beyond our border. A hungry hold sends its young there to build new fires.',
    rootTrigger: `has_country_flag = zin_folk_orcs\n${ge(hunger.var, 60)}`, target: 'FROM = { zin_state_has_owner = no impassable = no }', cost: 40,
    effect: [tip('zin_pp_settle_tt'), hidden('FROM = { save_event_target_as = zin_pp_state }', 'zin_pp_settle = yes', callv(hunger.add, p.c('hills_hunger')))].join('\n'),
    ai: 'base = 10' });

  p.decision({ id: 'gathering', icon: 'banner_league', title: 'Call the Great Gathering', once: false, cooldown: 1825,
    desc: 'Every hold that is hungry and every hold that is bound to us is called to one fire. For as long as the Gathering wins, it is one host; the first defeat sends every hold home.',
    visible: 'has_country_flag = zin_folk_orcs', available: [ge(standing.var, 80), ge(hunger.var, 60), 'num_subjects > 1', 'is_in_faction = no',
      OR('has_global_flag = zin_war_of_last_crowns', 'zin_pp_open_course = yes')].join('\n'), cost: 100,
    effect: [tip('zin_pp_orcs_gathering_tt'), hidden('set_country_flag = zin_pp_orcs_gathering_leader', 'create_faction = zin_pp_orcs_gathering_name', 'save_event_target_as = zin_pp_gatherer',
      'every_subject_country = { add_to_faction = PREV }',
      ['every_country = {', 'limit = {', 'has_country_flag = zin_folk_orcs', 'NOT = { tag = ROOT }', 'is_in_faction = no', 'has_war = no', ge(hunger.var, 50), 'zin_pp_fair_target = yes', '}', `country_event = { id = ${p.ev(30)} }`, '}'].join('\n'),
      'add_timed_idea = { idea = zin_pp_orcs_gathered days = 730 }')].join('\n'),
    ai: 'base = 50' });
  p.text({ zin_pp_orcs_gathering_tt: 'We found the Great Gathering: our bound holds stand with us, and every hungry hold is asked to come. The holds go home when we fall.', zin_pp_orcs_gathering_name: 'The Great Gathering', zin_pp_settle_tt: 'The land is ours, with a core.' });
  p.idea('gathered', { name: 'The Great Gathering', desc: 'Every fire of the holds burns in one camp, and the drums do not stop.', picture: 'banner_league',
    modifier: { army_attack_factor: 0.1, recruitable_population_factor: 0.1, war_support_factor: 0.1 } });

  p.decision({ id: 'turning', icon: 'crown_broken', title: 'The Hold Turns on Itself',
    desc: 'The hold is starving for a fight and the young blades are looking at the chief. Feed the hunger below seventy before the season ends, or a rival rises.',
    visible: 'has_country_flag = zin_folk_orcs', mission: { days: 90, timeout: ['country_event = { id = zin_pp_orcs.40 }'].join('\n') },
    available: lt(hunger.var, 70), effect: callv(standing.add, 10), ai: 'base = 1' });

  // ---- events
  const aiPay = 'base = 40\nmodifier = {\nadd = 30\nnum_divisions < 5\n}\nmodifier = {\nadd = -30\nhas_country_leader_with_trait = zin_trait_temper_bold\n}\nmodifier = {\nadd = -20\nis_in_faction = yes\n}';
  p.event({ id: 10, kind: 'country', picture: 'generic_wilds', title: 'A Tusk on a Cord', fired_by: 'zin_pp_orcs_demand_tribute',
    desc: 'A rider of [zin_pp_holder.GetName] left a tusk on a cord at our border post and a message with the guard: meat, iron and silver every month, and the hold\'s raiders will ride somewhere else. If not, they will come here.',
    options: [
      { text: 'Pay them. A purse is cheaper than a burned valley.', ai: aiPay, tip: 'We pay the tusk-tribute for about twenty months.',
        effect: ['event_target:zin_pp_holder = {', callv(tribute.add, 100), '}', `event_target:zin_pp_holder = { country_event = { id = ${p.ev(11)} } }`, 'set_country_flag = { flag = zin_pp_orcs_paid days = 30 }'] },
      { text: 'Send the tusk back broken.', ai: 'base = 40\nmodifier = {\nadd = 20\nnum_divisions > 10\n}', tip: '[zin_pp_holder.GetName] gains a grievance against us.',
        effect: ['event_target:zin_pp_holder = { add_dynamic_modifier = { modifier = zin_pp_cause scope = PREV days = 365 } }', `event_target:zin_pp_holder = { country_event = { id = ${p.ev(11)} } }`] },
    ] });
  p.event({ id: 11, kind: 'country', picture: 'generic_court', title: 'The Answer to the Tusk', fired_by: 'zin_pp_orcs.10',
    desc: [{ if: 'event_target:zin_pp_realm = { has_country_flag = zin_pp_orcs_paid }', text: '[zin_pp_realm.GetName] has paid. The first carts of meat and iron came up the road this morning, and the young blades have something to eat besides their own complaints.' },
      { text: '[zin_pp_realm.GetName] sent the tusk back broken. The hold howled at the fire all night, and the chief has promised them the valley.' }],
    options: [{ text: 'So the hold eats, one way or another.', ai: 1, effect: [ifb('event_target:zin_pp_realm = { NOT = { has_country_flag = zin_pp_orcs_paid } }', callv(hunger.add, p.c('refuse_ring_hunger')))] }] });
  p.event({ id: 12, kind: 'country', picture: 'beat_cold_ring', title: 'A Challenge at the Ring', fired_by: 'zin_pp_orcs_challenge',
    desc: 'The chief of [zin_pp_challenger.GetName] stands at our border with his blades behind him and calls ours out to the ring. If our chief goes and loses, the hold is theirs. If he does not go, every hold will know it.',
    options: [
      { text: 'Go out to the ring.', ai: `base = 50\nmodifier = {\nadd = 30\n${ge(standing.var, 60)}\n}\nmodifier = {\nadd = -30\n${lt(standing.var, 30)}\n}`,
        tip: 'The fight is decided by standing, the size of each host and a hard roll. The loser\'s hold goes to the winner.', effect: ['zin_pp_orcs_ring_fight = yes'] },
      { text: 'Stay behind the walls.', ai: 30, tip: 'Our chief loses 20 standing and the hold grows hungrier; the challenger may take our border land in a feud.',
        effect: [callv(standing.add, p.c('refuse_ring_standing')), callv(hunger.add, p.c('refuse_ring_hunger')), 'event_target:zin_pp_challenger = { PREV = { set_variable = { zin_pp_orcs_refused_by = PREV } } }',
          `event_target:zin_pp_challenger = { country_event = { id = ${p.ev(13)} } }`] },
    ] });
  p.event({ id: 13, kind: 'country', picture: 'beat_out_of_ring', title: 'The Ring Stands Empty', fired_by: 'zin_pp_orcs.12, option b',
    desc: 'Our chief waited at the ring until the fire burned down, and the chief of [zin_pp_challenged.GetName] never came. Every hold has heard of it by now. His border is ours to take in a feud whenever we choose.',
    options: [{ text: 'Let the whole Dark hear it.', ai: 1, effect: [callv(standing.add, 10)] }] });
  p.effect('ring_fight', ['# The fight in the ring: the challenger (event_target:zin_pp_challenger) against the challenged (THIS). Scope: the challenged realm.',
    `set_temp_variable = { zin_t_def = ${standing.var} }`, 'set_temp_variable = { zin_t_dd = num_divisions }', 'clamp_temp_variable = { var = zin_t_dd min = 0 max = 30 }', 'add_to_temp_variable = { zin_t_def = zin_t_dd }',
    `set_temp_variable_to_random = { var = zin_t_roll min = 0 max = ${p.constants.ring_roll} }`, 'add_to_temp_variable = { zin_t_def = zin_t_roll }',
    `event_target:zin_pp_challenger = { set_temp_variable = { zin_t_att = ${standing.var} } set_temp_variable = { zin_t_ad = num_divisions } }`, 'clamp_temp_variable = { var = zin_t_ad min = 0 max = 30 }', 'add_to_temp_variable = { zin_t_att = zin_t_ad }',
    `set_temp_variable_to_random = { var = zin_t_roll min = 0 max = ${p.constants.ring_roll} }`, 'add_to_temp_variable = { zin_t_att = zin_t_roll }',
    'if = {', 'limit = { check_variable = { zin_t_att > zin_t_def } }', 'event_target:zin_pp_challenger = { set_country_flag = { flag = zin_pp_orcs_ring_won days = 30 } }', 'zin_pp_orcs_ring_resolve = yes', '}',
    'else = {', 'event_target:zin_pp_challenger = { clr_country_flag = zin_pp_orcs_ring_won }', 'zin_pp_orcs_ring_resolve = yes', '}'].join('\n'));
  p.effect('ring_resolve', ['# The ring\'s outcome: the winner takes the loser\'s hold, whole on the free course, bound otherwise. Scope: the challenged realm.',
    'if = {', 'limit = { event_target:zin_pp_challenger = { has_country_flag = zin_pp_orcs_ring_won } }',
    'event_target:zin_pp_challenger = {', callv(standing.add, p.c('ring_win_standing')), `country_event = { id = ${p.ev(20)} }`, '}',
    callv(standing.add, p.c('ring_lose_standing')),
    'if = {', 'limit = { zin_pp_open_course = yes NOT = { num_subjects > 0 } }', 'event_target:zin_pp_challenger = { annex_country = { target = PREV transfer_troops = yes } }', '}',
    'else = { event_target:zin_pp_challenger = { set_autonomy = { target = PREV autonomy_state = zin_autonomy_tributary_hold end_wars = no } } }', '}',
    'else = {', callv(standing.add, p.c('ring_win_standing')), 'event_target:zin_pp_challenger = {', callv(standing.add, p.c('ring_lose_standing')), `country_event = { id = ${p.ev(21)} }`, '}',
    '# the challenger who lost walks home bound to the hold that beat him',
    'if = { limit = { event_target:zin_pp_challenger = { is_subject = no num_subjects < 1 } } set_autonomy = { target = event_target:zin_pp_challenger autonomy_state = zin_autonomy_tributary_hold end_wars = no } }', '}'].join('\n'));
  p.event({ id: 20, kind: 'country', picture: 'beat_cold_ring', title: 'The Ring Is Ours', fired_by: 'zin_pp_orcs_ring_resolve (the challenger won)',
    desc: 'Our chief came out of the ring with the other chief\'s tusks on a cord. The blades of [zin_pp_challenged.GetName] have knelt at our fire, and their hold is ours.',
    options: [{ text: 'Let every hold of the Dark hear the drums.', ai: 1, effect: ['army_experience = 5'] }] });
  p.event({ id: 21, kind: 'country', picture: 'beat_out_of_ring', title: 'Beaten in the Ring', fired_by: 'zin_pp_orcs_ring_resolve (the challenger lost)',
    desc: 'Our chief was carried out of the ring by his own blades. The chief of [zin_pp_challenged.GetName] stood over him and let him live, and our hold has walked home bound to his. The holds will remember that longer than the blow.',
    options: [{ text: 'He will heal, and he will not forget.', ai: 1, effect: [callv(hunger.add, 10)] }] });
  p.event({ id: 30, kind: 'country', picture: 'grave_muster', title: 'The Drums of the Gathering', fired_by: 'zin_pp_orcs_gathering',
    desc: 'The drums of [zin_pp_gatherer.GetName] are beating for the Great Gathering, and its riders are at our fire asking whether this hold will come. The hold is hungry and the blades are on their feet already.',
    options: [
      { text: 'We go to the Gathering.', ai: `base = 50\nmodifier = {\nadd = 30\n${ge(hunger.var, 70)}\n}`, tip: 'We join the Great Gathering.', effect: ['event_target:zin_pp_gatherer = { add_to_faction = PREV }', callv(hunger.add, -10)] },
      { text: 'This hold keeps its own fire.', ai: 30, effect: [callv(standing.add, -5)] },
    ] });
  p.event({ id: 31, kind: 'country', picture: 'generic_wilds', title: 'The Gathering Breaks', fired_by: 'zin_pp_orcs_pulse (the Gathering\'s leader fell or lost its league)',
    desc: 'The Great Gathering is over. The holds have taken their fires home, each chief swearing that it was another\'s fault, and the drums have stopped for the first time in two years.',
    options: [{ text: 'Then each hold keeps its own fire again.', ai: 1, effect: ['if = { limit = { is_faction_leader = yes } dismantle_faction = yes }', callv(standing.add, -20)] }] });
  p.event({ id: 40, kind: 'country', picture: 'beat_out_of_ring', title: 'A Rival at the Fire', fired_by: 'zin_pp_orcs_turning (the mission timed out)',
    desc: 'The hold went hungry too long. A rival chief has gathered the young blades around another fire, and half the hold has gone over to him.',
    options: [
      { text: 'Then the hold will settle it with iron.', ai: 'base = 50', trigger: ['zin_realm_crown_may_be_contested = yes', 'zin_pp_open_course = yes'], tip: 'The rival raises his banner: a war within the hold.', effect: ['zin_realm_contest_crown = yes', 'set_variable = { zin_pp_orcs_hunger = 50 }', 'zin_pp_orcs_hunger_refresh = yes'] },
      { text: 'Buy the rival\'s blades with the chief\'s own hoard.', ai: 'base = 30', tip: 'Our chief loses 30 standing, and the hold is fed.', effect: [callv(standing.add, p.c('turning_standing')), `set_variable = { zin_pp_orcs_hunger = ${p.constants.turning_hunger} }`, 'zin_pp_orcs_hunger_refresh = yes', 'add_stability = -0.1'] },
    ] });
  p.event({ id: 50, kind: 'country', picture: 'generic_war', title: 'The Feud Won', fired_by: 'zin_pp_orcs_border_war (won)',
    desc: 'The feud is over and the border land is ours. The chief who would not come to the ring has lost more than his face.',
    options: [{ text: 'Raise our fires on the new land.', ai: 1, effect: [callv(hunger.add, p.c('bw_hunger')), callv(standing.add, p.c('bw_standing'))] }] });
  p.event({ id: 51, kind: 'country', picture: 'generic_war', title: 'The Feud Lost', fired_by: 'zin_pp_orcs_border_war (lost)',
    desc: 'Our blades were thrown back from the border. The other hold is jeering from its walls, and our own fire is quiet tonight.',
    options: [{ text: 'There will be another season.', ai: 1, effect: [callv(standing.add, -10)] }] });
  p.event({ id: 52, kind: 'country', picture: 'generic_wilds', title: 'The Feud Dies Down', fired_by: 'zin_pp_orcs_border_war (cancelled)',
    desc: 'The feud on the border has burned out without a winner. Both holds have taken their dead home.',
    options: [{ text: 'So be it, for now.', ai: 1 }] });

  p.hook('zin_pp_orcs_turning');
  return p;
}
