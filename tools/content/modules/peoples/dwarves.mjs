// Dwarves: Holds and the Delving (docs/specs/04_mechanics/peoples/dwarves.md). Each hold-state is delved level by level for ore and room;
// the deep levels wake things; the Stone Road links the holds into one league; the ledger keeps what every other realm owes the holds.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';
import { withSoldiers } from '../../lib/manpower.mjs';

const LEVELS = [
  { n: 1, res: 'steel', amount: 3 },
  { n: 2, res: 'steel', amount: 2, slot: 1 },
  { n: 3, res: 'tungsten', amount: 2, roll: 20 },
  { n: 4, res: 'chromium', amount: 2, slot: 1 },
  { n: 5, res: 'chromium', amount: 3, roll: 40 },
];

export default function dwarves() {
  const p = new People('dwarves', { name: 'the dwarven holds', spec: 'docs/specs/04_mechanics/peoples/dwarves.md' });
  p.const(withSoldiers({ delve_days: 180, delve_pp: 50, delve_arms: 200, road_days: 730, reckoning_at: 50, credit_arms: 300, credit_ledger: 20, raid_ledger: 15, tunnel_ledger: 15, refuse_ledger: 25, deep_men: 4000, deep_arms: 300 }, k => k === 'deep_men'));
  const ledger = p.tie({ id: 'ledger', name: 'The Ledger of the Holds' });

  p.category({ title: 'The Holds', icon: 'mine_cart',
    desc: 'A hold grows down before it grows out. Every hill and mountain state of the realm can be delved five levels deep, each a work of half a year that pays in ore and room, and the third and fifth levels may wake what sleeps below. The Stone Road can be dug again between the holds, and the ledger keeps what every other realm owes us.' });

  // ---- the pulse: the holds array (own highland states) for the delving decision
  p.pulse('clear_array = zin_pp_dwarves_holds', 'every_owned_state = {', 'limit = { zin_pp_land_highland = yes }', 'PREV = { add_to_array = { zin_pp_dwarves_holds = PREV } }', '}');

  // ---- delving
  p.effect('delve_done', ['# One level of delving is done in event_target:zin_pp_state. Scope: the hold realm.',
    'event_target:zin_pp_state = {', 'if = { limit = { NOT = { has_variable = zin_pp_dwarves_depth } } set_variable = { zin_pp_dwarves_depth = 0 } }', 'add_to_variable = { zin_pp_dwarves_depth = 1 }',
    ...LEVELS.map(l => ifb(`check_variable = { zin_pp_dwarves_depth = ${l.n} }`, `add_resource = { type = ${l.res} amount = ${l.amount} }`, l.slot ? `add_extra_state_shared_building_slots = ${l.slot}` : '',
      l.roll ? `set_temp_variable_to_random = { var = zin_t_roll min = 0 max = 100 }\nif = { limit = { check_variable = { zin_t_roll < ${l.roll} } } set_state_flag = zin_pp_dwarves_woke }` : '')),
    '}',
    ifb('event_target:zin_pp_state = { has_state_flag = zin_pp_dwarves_woke }', 'set_country_flag = zin_pp_dwarves_deep_awake', `country_event = { id = ${p.ev(20)} }`, 'activate_mission = zin_pp_dwarves_woke')].join('\n'));
  p.decision({ id: 'delve', icon: 'mine_cart', title: 'Delve Deeper', stateTarget: true, targetArray: 'zin_pp_dwarves_holds',
    desc: 'Open the next level below the hold. Half a year of cutting and shoring, and the realm will know what lies down there.',
    rootTrigger: 'has_country_flag = zin_folk_dwarves\nNOT = { has_country_flag = zin_pp_dwarves_deep_awake }',
    target: 'FROM = {\nis_owned_by = ROOT\nzin_pp_land_highland = yes\nOR = {\nNOT = { has_variable = zin_pp_dwarves_depth }\ncheck_variable = { zin_pp_dwarves_depth < 5 }\n}\nNOT = { has_state_flag = zin_pp_dwarves_cutting }\nNOT = { has_state_flag = zin_pp_dwarves_sealed }\n}',
    cost: p.constants.delve_pp, days: p.constants.delve_days,
    effect: [tip('zin_pp_dwarves_delve_tt'), hidden('FROM = { set_state_flag = zin_pp_dwarves_cutting }', `add_equipment_to_stockpile = { type = zin_arms_equipment amount = -${p.constants.delve_arms} }`)].join('\n'),
    remove: ['FROM = { clr_state_flag = zin_pp_dwarves_cutting save_event_target_as = zin_pp_state }', 'zin_pp_dwarves_delve_done = yes'].join('\n'),
    ai: 'base = 10\nmodifier = {\nadd = 10\nhas_war = no\n}\nmodifier = {\nfactor = 0\nhas_political_power < 80\n}' });
  p.text({ zin_pp_dwarves_delve_tt: 'Half a year of work and 200 arms. Each level yields ore (iron at the first two, then stone, then gold twice) and the second and fourth a building slot; the third and fifth may wake something below.' });

  // ---- the deep thing
  p.decision({ id: 'woke', icon: 'abyss_stair', title: 'Something Woke Below', visible: 'has_country_flag = zin_folk_dwarves',
    desc: 'The deep crews came up running. Something is moving in the lowest level, and it is coming up the stairs. Send a host down to meet it, or seal the deep, before it reaches the halls.',
    mission: { days: 120, timeout: ['clr_country_flag = zin_pp_dwarves_deep_awake', `country_event = { id = ${p.ev(21)} }`].join('\n') },
    available: 'NOT = { has_country_flag = zin_pp_dwarves_deep_awake }', effect: 'army_experience = 5', ai: 'base = 1' });
  p.decision({ id: 'send_host', icon: 'sword_shield', title: 'Send a Host Into the Deep',
    desc: 'Arm the best of the hold and send them down with lamps and hammers. Many will not come up.',
    visible: 'has_country_flag = zin_pp_dwarves_deep_awake', available: `has_manpower > ${p.constants.deep_men}`,
    effect: [`add_manpower = -${p.constants.deep_men}`, `add_equipment_to_stockpile = { type = zin_arms_equipment amount = -${p.constants.deep_arms} }`, 'clr_country_flag = zin_pp_dwarves_deep_awake',
      'every_owned_state = { limit = { has_state_flag = zin_pp_dwarves_woke } clr_state_flag = zin_pp_dwarves_woke set_state_flag = zin_pp_dwarves_cleared }', 'army_experience = 10'].join('\n'),
    ai: 'base = 20' });
  p.decision({ id: 'seal', icon: 'fort_wall', title: 'Seal the Deep',
    desc: 'Bring down the lowest stair and wall it in stone. No deeper level is cut there for a generation, and the thing below stays below.',
    visible: 'has_country_flag = zin_pp_dwarves_deep_awake', cost: 25,
    effect: ['clr_country_flag = zin_pp_dwarves_deep_awake', 'every_owned_state = {', 'limit = { has_state_flag = zin_pp_dwarves_woke }', 'clr_state_flag = zin_pp_dwarves_woke', 'set_state_flag = { flag = zin_pp_dwarves_sealed days = 7300 }', '}'].join('\n'),
    ai: 'base = 10' });

  // ---- lost halls, the road and the ledger
  p.decision({ id: 'lost_hall', icon: 'abyss_stair', title: 'Open a Lost Hall', stateTarget: true, targetArray: 'zin_pp_wild',
    desc: 'Under the empty range beyond our border lie halls the holds cut in another age. Send masons to open the doors again.',
    rootTrigger: 'has_country_flag = zin_folk_dwarves', target: 'FROM = { zin_state_has_owner = no impassable = no zin_pp_land_highland = yes }', cost: 60, days: 120,
    effect: tip('zin_pp_dwarves_hall_tt'), remove: ['FROM = { save_event_target_as = zin_pp_state }', 'zin_pp_settle = yes', 'FROM = { set_variable = { zin_pp_dwarves_depth = 1 } }'].join('\n'), ai: 'base = 15' });
  p.text({ zin_pp_dwarves_hall_tt: 'After four months the hall is ours with a core, already delved one level.' });
  // the deep past's halls under other owners: once a sealed door of Gromatrak has been opened (deep_past.mjs, zin_deep_door_ever_opened),
  // a hold may ask for its old cored highland back from a realm that is not dwarven; a realm in our ledger is likelier to give it
  p.decision({ id: 'old_hall', icon: 'abyss_stair', title: 'Ask Back an Old Hall', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'Since the door under the mountain was opened, the old roads are walked again, and they lead to halls that were ours before other folk built over them.',
    rootTrigger: 'has_country_flag = zin_folk_dwarves\nhas_war = no\nhas_global_flag = zin_deep_door_ever_opened',
    target: ['FROM = {', 'is_core_of = ROOT', 'zin_pp_land_highland = yes', 'zin_state_has_owner = yes', 'NOT = { has_state_flag = zin_pp_dwarves_hall_asked }',
      'OWNER = { NOT = { has_country_flag = zin_folk_dwarves } zin_pp_fair_target = yes NOT = { has_war_with = ROOT } }', '}'].join('\n'), cost: 40,
    effect: [tip('zin_pp_dwarves_old_hall_tt'), hidden('FROM = { save_event_target_as = zin_pp_state set_state_flag = { flag = zin_pp_dwarves_hall_asked days = 1825 } }',
      `set_temp_variable = { zin_arg_chance = ${p.tune('old_hall_chance', 25)} }`,
      `if = { limit = { FROM = { OWNER = { has_variable = ${ledger.var}_by var:${ledger.var}_by = { tag = ROOT } } } } add_to_temp_variable = { zin_arg_chance = ${p.tune('old_hall_ledger', 35)} } }`,
      'zin_pp_cede_ask = yes')].join('\n'), ai: 'base = 12' });
  p.text({ zin_pp_dwarves_old_hall_tt: 'The owner of [From.GetName] is asked to give back the hall that was ours; a realm in our ledger is likelier to agree, and a refusal leaves us a claim.' });

  p.decision({ id: 'road', icon: 'roads_paved', title: 'Dig the Stone Road',
    desc: 'Cut the old under-road between our hold and another, as Gromatrak once did. Two years of work, and then the holds stand together.',
    rootTrigger: 'has_country_flag = zin_folk_dwarves\nOR = {\nis_in_faction = no\nhas_country_flag = zin_pp_dwarves_road_leader\n}',
    target: ['FROM = {', 'has_country_flag = zin_folk_dwarves', 'NOT = { tag = ROOT }', 'NOT = { is_in_faction_with = ROOT }', 'is_in_faction = no', 'NOT = { has_war_with = ROOT }',
      OR('is_neighbor_of = ROOT', 'any_neighbor_country = { is_neighbor_of = ROOT }'), '}'].join('\n'),
    cost: 75, days: p.constants.road_days,
    effect: [tip('zin_pp_dwarves_road_tt'), hidden('set_country_flag = zin_pp_dwarves_digging_road')].join('\n'),
    remove: ['clr_country_flag = zin_pp_dwarves_digging_road', `FROM = { country_event = { id = ${p.ev(10)} } }`, 'FROM = { save_event_target_as = zin_pp_realm }', 'save_event_target_as = zin_pp_holder'].join('\n'),
    ai: 'base = 10\nmodifier = {\nadd = 10\nhas_war = no\n}' });
  p.text({ zin_pp_dwarves_road_tt: 'After two years of work [From.GetName] is offered a place on the Stone Road: one league of the holds under our banner.' });

  p.decision({ id: 'credit', icon: 'coin_chest', title: 'Sell on the Ledger',
    desc: 'A realm in need may have our iron now and pay later. The holds never forget what they are owed.',
    rootTrigger: 'has_country_flag = zin_folk_dwarves',
    target: 'FROM = {\nNOT = { tag = ROOT }\nNOT = { has_war_with = ROOT }\nOR = {\nis_neighbor_of = ROOT\nhas_war = yes\n}\nNOT = { has_country_flag = zin_folk_dwarves }\n}', cost: 10, cooldown: 180,
    effect: [tip('zin_pp_dwarves_credit_tt'), hidden(`add_equipment_to_stockpile = { type = zin_arms_equipment amount = -${p.constants.credit_arms} }`, 'save_event_target_as = zin_pp_holder', 'FROM = { save_event_target_as = zin_pp_realm }',
      `FROM = { add_equipment_to_stockpile = { type = zin_arms_equipment amount = ${p.constants.credit_arms} } add_opinion_modifier = { target = ROOT modifier = zin_pp_dwarves_iron_owed } }`, callv(ledger.add, p.c('credit_ledger')))].join('\n'),
    ai: 'base = 5\nmodifier = {\nadd = 10\nFROM = { has_war = yes }\n}' });
  p.opinion('iron_owed', { name: 'Iron on the ledger', value: 15, decay: 0.5 });
  p.text({ zin_pp_dwarves_credit_tt: '[From.GetName] receives 300 arms from our stores and owes the ledger 20 more.' });

  p.decision({ id: 'reckoning', icon: 'scroll_sealed', title: 'Call the Reckoning',
    desc: 'The ledger is long enough. Send the reckoners to collect.',
    rootTrigger: 'has_country_flag = zin_folk_dwarves',
    target: `FROM = {\n${ledger.heldByRoot}\n${ge(ledger.var, p.constants.reckoning_at)}\nNOT = { has_war_with = ROOT }\n}`, cost: 25,
    effect: [tip('zin_pp_dwarves_reckoning_tt'), hidden('save_event_target_as = zin_pp_holder', 'FROM = { save_event_target_as = zin_pp_realm }', `FROM = { country_event = { id = ${p.ev(11)} } }`)].join('\n'),
    ai: 'base = 20' });
  p.text({ zin_pp_dwarves_reckoning_tt: '[From.GetName] must pay its debt in arms and authority, give us a state of its border, or refuse and give the holds their quarrel.' });

  // ---- the powder (K222, docs/black_powder.md; F18 of the Fifth Age proposal): a hold that has found black powder sells its making, and
  // rarely. The buyer learns it (zin_gunpowder, so it may research Black Powder itself) and owes the ledger; a refusal closes the door for
  // three years. A hold makes at most powder_sales sales. The powder guard is the decision's own visible (has_country_flag = zin_gunpowder),
  // as the build check checks/start_powder.mjs asks of every hand-out of the flag.
  p.const({ powder_sales: 2, powder_days: 1095, powder_cost: 50, powder_price: 60, powder_ledger: 30, powder_refused_days: 1095 });
  p.decision({ id: 'powder', icon: 'foundry_fire', title: 'Sell the Powder',
    desc: 'Our powder-masters can teach the making of black powder to a realm that pays. It is the rarest thing the holds sell, and every sale goes into the ledger.',
    visible: 'has_country_flag = zin_folk_dwarves\nhas_country_flag = zin_gunpowder',
    rootTrigger: 'has_country_flag = zin_folk_dwarves\nhas_country_flag = zin_gunpowder',
    available: `custom_trigger_tooltip = {\ntooltip = zin_pp_dwarves_powder_left_tt\n${lt('zin_pp_dwarves_powder_sold', p.constants.powder_sales)}\n}`,
    target: `FROM = {\nNOT = { tag = ROOT }\nNOT = { has_country_flag = zin_gunpowder }\nNOT = { has_war_with = ROOT }\nNOT = { has_country_flag = zin_pp_dwarves_powder_refused }\nOR = {\nis_neighbor_of = ROOT\nis_in_faction_with = ROOT\nhas_war = yes\nAND = {\n${ledger.heldByRoot}\n}\n}\n}`,
    cost: p.constants.powder_cost, cooldown: p.constants.powder_days,
    effect: [tip('zin_pp_dwarves_powder_tt'), hidden('add_to_variable = { zin_pp_dwarves_powder_sold = 1 }', 'save_event_target_as = zin_pp_holder', 'FROM = { save_event_target_as = zin_pp_realm }',
      `FROM = { country_event = { id = ${p.ev(12)} } }`)].join('\n'),
    // the holds sell to friends and to realms that need it, never to a realm that hates them
    ai: 'base = 5\nmodifier = {\nadd = 15\nFROM = { is_in_faction_with = ROOT }\n}\nmodifier = {\nadd = 10\nFROM = { has_war = yes }\n}\nmodifier = {\nfactor = 0\nFROM = { has_opinion = { target = ROOT value < 0 } }\n}\nmodifier = {\nfactor = 0\nhas_war = yes\nFROM = { NOT = { is_in_faction_with = ROOT } }\n}' });
  p.opinion('powder_bought', { name: 'Powder bought from the holds', value: 20, decay: 0.25 });
  p.text({ zin_pp_dwarves_powder_left_tt: `Our hold has made fewer than ${p.constants.powder_sales} sales of its powder` });
  p.text({ zin_pp_dwarves_powder_tt: `[From.GetName] is offered the making of black powder for ${p.constants.powder_price} authority and ${p.constants.powder_ledger} on our ledger; if it refuses, it is not offered again for three years.` });

  // the realms in the ledger answer in their own category
  p.answer({ title: 'Debts to the Holds', icon: 'coin_chest', visible: 'has_variable = zin_pp_dwarves_ledger_by',
    desc: 'We owe the dwarven holds [?zin_pp_dwarves_ledger|0] on their ledger. At fifty they will come to collect.' });
  p.decision({ id: 'settle_account', answer: true, icon: 'coin_chest', title: 'Settle the Account',
    desc: 'Send silver to the holds and have the reckoners strike our name from the ledger.', visible: 'has_variable = zin_pp_dwarves_ledger_by', cost: 50,
    effect: [tip('zin_pp_dwarves_settle_tt'), hidden('var:zin_pp_dwarves_ledger_by = { save_event_target_as = zin_pp_holder add_political_power = 25 }', 'save_event_target_as = zin_pp_realm', 'event_target:zin_pp_holder = {', callv(ledger.add, -30), '}')].join('\n'),
    ai: `base = 5\nmodifier = {\nadd = 20\n${ge(ledger.var, 40)}\n}` });
  p.text({ zin_pp_dwarves_settle_tt: 'Our debt to the holds falls by 30.' });

  // the holds' answer to raids and tunnels: the wrong goes into the ledger
  p.effect('on_raided', ['# A realm raided a dwarven hold: the raid goes into the ledger against the raider. Scope: the raided hold (event_target:zin_pp_raider is the raider).',
    'save_event_target_as = zin_pp_holder', 'event_target:zin_pp_raider = { save_event_target_as = zin_pp_realm }', callv(ledger.add, p.c('raid_ledger'))].join('\n'));

  // ---- events
  p.event({ id: 10, kind: 'country', picture: 'beat_traders_road', title: 'The Stone Road Reaches Us', fired_by: 'zin_pp_dwarves_road (the work is done)',
    desc: 'The masons of [zin_pp_holder.GetName] broke through into our deepest gallery this week, at the end of a road two years in the cutting. Their elders ask whether we will stand on the Stone Road with them, one league of the holds under the mountains.',
    options: [
      { text: 'We stand on the Road.', ai: 'base = 70\nmodifier = {\nadd = -50\nis_in_faction = yes\n}', trigger: ['is_in_faction = no'], tip: 'We join the league of the Stone Road.',
        effect: ['event_target:zin_pp_holder = {', 'if = {', 'limit = { is_in_faction = no }', 'create_faction = zin_pp_dwarves_road_name', 'set_country_flag = zin_pp_dwarves_road_leader', '}', 'add_to_faction = PREV', '}'] },
      { text: 'Our hold keeps its own doors.', ai: 30, effect: ['add_opinion_modifier = { target = event_target:zin_pp_holder modifier = zin_pp_dwarves_iron_owed }'] },
    ] });
  p.text({ zin_pp_dwarves_road_name: 'The Stone Road' });
  p.event({ id: 11, kind: 'country', picture: 'generic_court', title: 'The Reckoners at the Door', fired_by: 'zin_pp_dwarves_reckoning',
    desc: 'Three grey reckoners of [zin_pp_holder.GetName] have come to court with a ledger bound in iron. They read out every cart of iron we took, every wrong they say we did, and the sum at the bottom, and then they wait.',
    options: [
      { text: 'Pay them in iron and silver.', ai: 'base = 50', trigger: ['has_political_power > 74'], tip: 'We pay 75 authority and 300 arms, and the ledger is cleared.',
        effect: ['add_political_power = -75', 'add_equipment_to_stockpile = { type = zin_arms_equipment amount = -300 }', 'event_target:zin_pp_holder = {', 'add_political_power = 50', 'add_equipment_to_stockpile = { type = zin_arms_equipment amount = 300 }', callv(ledger.add, -100), '}'] },
      { text: 'Give them a border state instead.', ai: 'base = 20', trigger: ['any_owned_state = { is_capital = no any_neighbor_state = { is_owned_by = event_target:zin_pp_holder } }'], tip: 'A border state passes to the holds, and the ledger is cleared.',
        effect: ['random_owned_state = {', 'limit = { is_capital = no any_neighbor_state = { is_owned_by = event_target:zin_pp_holder } }', 'transfer_state_to = event_target:zin_pp_holder', '}', 'event_target:zin_pp_holder = {', callv(ledger.add, -100), '}'] },
      { text: 'Tell them the ledger is wrong.', ai: 'base = 30', tip: 'The holds gain a grievance against us, and the debt grows.',
        effect: ['event_target:zin_pp_holder = { add_dynamic_modifier = { modifier = zin_pp_cause scope = PREV days = 730 } }', 'event_target:zin_pp_holder = {', callv(ledger.add, p.c('refuse_ledger')), '}',
          'event_target:zin_pp_holder = { every_country = { limit = { is_in_faction_with = PREV has_country_flag = zin_folk_dwarves NOT = { tag = PREV } } add_dynamic_modifier = { modifier = zin_pp_cause scope = event_target:zin_pp_realm days = 730 } } }'] },
    ] });
  p.event({ id: 12, kind: 'country', picture: 'generic_court', title: 'Dwarf Factors With Black Powder', fired_by: 'zin_pp_dwarves_powder',
    desc: 'Factors of [zin_pp_holder.GetName] have come with casks under oilcloth and a price written on a slate. They will teach our engineers the making of black powder, and they will not bargain below the price. Whoever buys owes the holds for it, and the holds never forget.',
    options: [
      { text: 'Pay their price.', ai: 'base = 60\nmodifier = {\nadd = 30\nhas_war = yes\n}', trigger: [`has_political_power > ${p.constants.powder_price - 1}`],
        tip: `We pay ${p.constants.powder_price} authority, learn the making of black powder (so we may research Black Powder ourselves, with a bonus to siege research), and owe the holds ${p.constants.powder_ledger} on their ledger.`,
        effect: [`add_political_power = -${p.constants.powder_price}`, 'set_country_flag = zin_gunpowder', 'set_country_flag = zin_delving_powder_buyer', 'mark_technology_tree_layout_dirty = yes',
          `add_tech_bonus = { name = ${p.ev(12)}.a bonus = 1 uses = 1 category = zin_cat_siege }`, 'add_opinion_modifier = { target = event_target:zin_pp_holder modifier = zin_pp_dwarves_powder_bought }',
          'event_target:zin_pp_holder = {', `add_political_power = ${p.constants.powder_price}`, callv(ledger.add, p.c('powder_ledger')), '}'] },
      { text: 'Send the factors home.', ai: 'base = 40', tip: 'The holds will not offer us their powder again for three years.',
        effect: [`set_temp_variable = { zin_t_days = ${p.c('powder_refused_days')} }`, 'set_country_flag = { flag = zin_pp_dwarves_powder_refused days = zin_t_days }'] },
    ] });
  p.event({ id: 20, kind: 'country', picture: 'generic_wilds', title: 'The Deep Crews Come Up Running', fired_by: 'zin_pp_dwarves_delve_done (a deep level woke something)',
    desc: 'The crew of the new level came up the stairs at a run and would not say what they saw. Lamps are going out below, one by one, and something is climbing.',
    options: [{ text: 'Ring the deep bell. Every hammer to the stairs.', ai: 1 }] });
  p.event({ id: 21, kind: 'country', picture: 'generic_war', title: 'It Came Up', fired_by: 'zin_pp_dwarves_woke (the mission timed out)',
    desc: 'Nobody met it on the stairs, and it came up into the halls. The deep level is lost, the workshops above it are wrecked, and the hold has buried more dead this month than in a year of war.',
    options: [{ text: 'Wall up what is left and mourn.', ai: 1, effect: ['every_owned_state = {', 'limit = { has_state_flag = zin_pp_dwarves_woke }', 'clr_state_flag = zin_pp_dwarves_woke', 'set_state_flag = { flag = zin_pp_dwarves_sealed days = 7300 }', 'damage_building = { type = industrial_complex damage = 2 }', 'damage_building = { type = infrastructure damage = 2 }', '}', 'add_stability = -0.1', 'add_manpower = -3000'] }] });
  return p;
}
