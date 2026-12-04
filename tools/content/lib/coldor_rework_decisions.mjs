// Coldor's tree rework: decisions and missions (docs/plans/coldor_rework/plan.md section 15). A focus opens each one with the country
// flag zin_coldor_open_<id>. Rows that need a realm of data/coldor_places.json still without a tag are written once the entry is
// filled (Man Grindok's Beacons, Hire Greefe's Pilots, Find the Unchained Steadings, Pay the Troll-Watch, Pay the Tusk-Tribute); the
// rows that need a peoples' system not yet built (Raid the Keel-Halls, Charter a Settlement) wait the same way (coldor_places.json hooks).
//   const d = coldorDecisions(D, ctx)   ctx = { tagOf, places, loc (Map), sprites, mech, coldN (the Cold Lands numbers) }  ->  { categories, decisions, events, ideas, ids }
import { blk, list, num, call, writeDecision, writeEvent, category } from './mech_court_lib.mjs';
import { withSoldiers, soldiers } from './manpower.mjs';
import { NS } from './coldor_rework_mech.mjs';

const opened = id => `has_country_flag = zin_coldor_open_${id}`;
const hasPP = v => `has_political_power > ${num(v - 1)}`;
const hasArms = v => `has_equipment = { zin_arms_equipment > ${num(v - 1)} }`;
const fmt = n => Number(n).toLocaleString('en-GB');

export function coldorDecisions(D, { tagOf, places, loc, sprites, mech, coldN }) {
  D = withSoldiers(D);   // soldier counts by the company (lib/manpower.mjs): the data stays in men
  const dec = {}, events = [], ideas = [];
  const COL = tagOf('Coldor'), MLK = tagOf('Melkgard'), PRT = tagOf('Pertolor'), PLT = tagOf('Poloto');
  const realm = k => places.realms[k]?.tag ?? null;
  const hook = k => places.hooks?.[k]?.ready === true;
  const add = (cat, d) => { (dec[cat] ??= []).push(d); };
  const ev = e => { const w = writeEvent(NS, e, loc); events.push(w.text); return w.id; };
  const col = `original_tag = ${COL}`;
  const W = D.war, A = D.accord, Hd = D.holds, O = D.old_peoples, C = D.court, R = D.relighting;

  const cats = {
    zin_coldor_cat_frost_hall: { title: 'The Frost-Hall', desc: 'The long black hall at Fandanar round one fire. The Tally-Master and the Eldest each have the King\'s ear, and the hall leans to the one he hears.', art: 'council_table', visible: `${col}\n${opened('frost_hall')}` },
    zin_coldor_cat_relighting: { title: 'The Relighting', desc: 'Each Thaw the Frost-Hall carries embers from the fire that never went out to every clan that asks.\nThis Thaw: given [?zin_coldor_coals_given|0], taken [?zin_coldor_coals_taken|0], relit or refused [?zin_coldor_coals_refused|0].\nTaken in the last three Thaws: [?zin_coldor_coals_recent|0].', art: 'house_first_light', visible: `${col}\n${opened('relighting')}` },
    zin_coldor_cat_march: { title: 'The War and the March', desc: 'The runaways\' war, the Forty Winters\' forts on the upper Fandan and the steadings the crown can call.', art: 'war_council_map', visible: `${col}\nOR = {\n\t${opened('ride_vale')}\n\t${opened('march_forts')}\n\t${opened('winter_host')}\n\t${opened('call_steadings')}\n}` },
    zin_coldor_cat_winters: { title: 'The Long Winters', desc: 'In a hard winter the clan with bread decides who lives. The crown\'s granaries, the steadings\' stores and the bread that buys an oath.', art: 'granary', visible: `${col}\nOR = {\n\t${opened('open_granaries')}\n\t${opened('ration_winter')}\n\t${opened('stock_stores')}\n}` },
    zin_coldor_cat_old_peoples: { title: 'The Old Peoples', desc: 'The yeti of the deep winter, the giants of the heights, the trolls of the massif and the keel-halls on the sea-ice answer to no crown. Some of them can be paid.', art: 'pass_fort', visible: `${col}\n${opened('old_peoples')}` },
  };
  const categories = Object.entries(cats).map(([id, c]) => category(id, { ...c, allowed: 'always = yes' }, loc, sprites)).join('\n');

  // ---------------------------------------------------------------------------------------------- the Relighting (15.1)
  const clan = `FROM = {\n\tzin_cold_is_clan_realm = yes\n\tNOT = { has_war_with = ROOT }\n}`;
  add('zin_coldor_cat_relighting', { id: 'zin_coldor_send_coal', icon: 'house_first_light', title: 'Send the Crown\'s Ember to [FROM.GetName]', desc: 'A rider carries a ember of the crown\'s fire in a clay-lined horn. Taken, the clan\'s fire is the crown\'s for a year.',
    allowed: col, visible: opened('relighting'), rootTrigger: list(opened('relighting'), 'zin_coldor_thaw_open = yes'), target: clan, cost: R.send_pp, cooldown: R.send_cooldown,
    effect: list('add_to_variable = { zin_coldor_coals_given = 1 }', `FROM = { country_event = { id = ${mech.coalEv} } }`),
    ai: `base = 0\nmodifier = {\n\tadd = 5\n\tFROM = { check_variable = { zin_cold_lean > ${R.ai_lean - 1} } }\n}` });
  add('zin_coldor_cat_relighting', { id: 'zin_coldor_withhold_coal', icon: 'chain_broken', title: 'Withhold the Ember from [FROM.GetName]', desc: 'The riders pass that hearth by. Every clan of the moot will know the crown\'s answer to a clan that took Melkgard\'s gifts.',
    allowed: col, visible: opened('relighting'), rootTrigger: list(opened('relighting'), 'zin_coldor_thaw_open = yes'), target: `${clan.slice(0, -2)}\n\tNOT = { has_country_flag = zin_coldor_coal_insult }\n}`, cooldown: R.send_cooldown,
    effect: list('add_to_variable = { zin_coldor_coals_refused = 1 }', `FROM = { country_event = { id = ${mech.insult} } }`),
    ai: 'base = 0\nmodifier = {\n\tadd = 1\n\tFROM = { has_country_flag = zin_cold_fed_by_isengard }\n\tFROM = { check_variable = { zin_cold_lean < -20 } }\n}' });
  add('zin_coldor_cat_relighting', { id: 'zin_coldor_coal_to_vindklev', icon: 'olive_branch', title: 'Carry the Ember to Vindklev', desc: 'Under the Open Hand the crown sends its fire to Melkgard\'s own hall.',
    allowed: col, visible: list(opened('relighting'), 'has_country_flag = zin_cold_open_hand'), available: list('zin_coldor_thaw_open = yes', `country_exists = ${MLK}`, `NOT = { has_war_with = ${MLK} }`), cost: R.vindklev_pp, cooldown: R.vindklev_cooldown,
    effect: `${MLK} = { country_event = { id = ${mech.vindklev} } }`, ai: 'base = 3' });

  // ---------------------------------------------------------------------------------------------- the Frost-Hall (15.2)
  const H = D.frost_hall;
  add('zin_coldor_cat_frost_hall', { id: 'zin_coldor_hear_tally', icon: 'ledger_coins', title: 'Hear the Tally-Master', desc: 'The Tally-Master asks for more of the Sentence North\'s queue and more guards over the holds.',
    allowed: col, visible: opened('frost_hall'), available: 'NOT = { has_country_flag = zin_frost_hall_office_empty }', cost: C.hear_tally.pp, cooldown: C.hear_tally.cooldown,
    effect: list(call('zin_holds_add_given', { value: C.hear_tally.given }), call('zin_holds_add_guard', { value: C.hear_tally.guard }), `zin_frost_hall_tally_tool = yes`),
    ai: 'base = 1\nmodifier = {\n\tadd = 4\n\tcheck_variable = { zin_holds_companies < 1 }\n}' });
  add('zin_coldor_cat_frost_hall', { id: 'zin_coldor_hear_eldest', icon: 'temple_parim', title: 'Hear the Eldest', desc: 'The Eldest of the fire-keepers speaks of the first law of the hearth, and of the Given who sit outside it.',
    allowed: col, visible: opened('frost_hall'), cost: C.hear_eldest.pp, cooldown: C.hear_eldest.cooldown,
    effect: list(call('zin_holds_add_temper', { value: C.hear_eldest.temper }), `add_popularity = { ideology = light popularity = ${num(C.hear_eldest.light)} }`, 'zin_frost_hall_guest_tool = yes'),
    ai: 'base = 1\nmodifier = {\n\tadd = 4\n\tcheck_variable = { zin_holds_temper > 59 }\n}' });
  add('zin_coldor_cat_frost_hall', { id: 'zin_coldor_guest_coal', icon: 'chain_broken', title: 'Let the Guest Fire into the Holds', desc: 'Belor\'s keepers bring the Guest Fire\'s ember into the holds\' huts. The Given sit by a hearth again, and work less.',
    allowed: col, visible: opened('guest_coal'), available: 'zin_frost_hall_guest = yes', cost: C.guest_coal.pp, cooldown: C.guest_coal.cooldown,
    effect: list(call('zin_holds_add_temper', { value: C.guest_coal.temper }), 'add_timed_idea = { idea = zin_coldor_guest_fire_in_holds days = 365 }',
      blk('every_country', list(blk('limit', 'zin_cold_is_clan_realm = yes\ncheck_variable = { zin_cold_lean > 19 }'), call('zin_cold_add_lean', { value: C.guest_coal.lean }))), 'zin_frost_hall_guest_focus_small = yes'),
    ai: 'base = 0\nmodifier = {\n\tadd = 3\n\tcheck_variable = { zin_holds_temper > 59 }\n}' });
  ideas.push({ id: 'zin_coldor_guest_fire_in_holds', picture: 'house_first_light', mods: { industrial_capacity_factory: -0.03 }, name: 'The Guest Fire in the Holds', desc: 'The Given sit by a hearth again. They work less, and they do not rise.' });

  // ---------------------------------------------------------------------------------------------- the war and the March (15.3)
  add('zin_coldor_cat_march', { id: 'zin_coldor_ride_vale', icon: 'horse_cavalry', title: 'Ride Through the Vale', desc: 'Pertolor\'s vale lies open to the crown\'s hosts: its herders show the dry roads and the sheltered fords.',
    allowed: col, visible: opened('ride_vale'), available: list(`has_war_with = ${MLK}`, `country_exists = ${PRT}`, `${PRT} = { NOT = { has_war_with = ROOT } }`), cost: W.ride_vale.pp, cooldown: W.ride_vale.cooldown,
    effect: `add_timed_idea = { idea = zin_coldor_through_the_vale days = ${W.ride_vale.days} }`, ai: 'base = 5' });
  ideas.push({ id: 'zin_coldor_forts_manned', picture: 'fort_wall', mods: { max_dig_in: W.man_march_forts.dig_in }, name: 'The March Forts Manned', desc: 'A host keeps the Forty Winters\' forts on our bank.' });
  ideas.push({ id: 'zin_coldor_through_the_vale', picture: 'pass_fort', mods: { attrition: -0.5, army_speed_factor: 0.1 }, name: 'Through the Vale', desc: 'Pertolor\'s herders guide our hosts by the dry roads.' });
  add('zin_coldor_cat_march', { id: 'zin_coldor_man_march_forts', icon: 'fort_wall', title: 'Man the March Forts', desc: 'A host keeps the Forty Winters\' forts on our bank. While they are manned, Melkgard will not start a border war over a quarrel.',
    allowed: col, visible: opened('march_forts'), available: 'any_owned_state = { zin_is_site_isengard_march = yes }',
    effect: list('set_country_flag = zin_coldor_march_manned', 'add_ideas = zin_coldor_forts_manned', tip(loc, 'zin_coldor_march_manned_tt', `While the forts are manned Melkgard starts the border war only at defiance ${coldN.march_defiance_manned} or more.`)),
    remove: list('clr_country_flag = zin_coldor_march_manned', 'remove_ideas = zin_coldor_forts_manned'), days: 365, cooldown: 30, ai: 'base = 3' });
  const WH = W.winter_host;
  add('zin_coldor_cat_march', { id: 'zin_coldor_winter_host', icon: 'levy_muster', title: 'Raise the Winter Host', desc: 'Snow-runners on skis and sledges, raised from the steadings for the march.',
    allowed: col, visible: list(opened('winter_host'), `check_variable = { zin_coldor_winter_hosts < ${WH.times} }`), cooldown: WH.cooldown,
    costTrigger: list(`has_manpower > ${WH.manpower - 1}`, hasArms(WH.arms)), costText: `${fmt(WH.manpower)} men, ${WH.arms} arms`,
    effect: list(`add_manpower = -${WH.manpower}`, `add_equipment_to_stockpile = { type = zin_arms_equipment amount = -${WH.arms} }`, 'add_to_variable = { zin_coldor_winter_hosts = 1 }', 'zin_coldor_raise_winter_host = yes'),
    ai: `base = 0\nmodifier = {\n\tadd = 5\n\thas_war_with = ${MLK}\n}\nmodifier = {\n\tadd = 3\n\t${MLK} = { check_variable = { zin_cold_isengard_defiance > 79 } }\n}` });
  const CS = W.call_steadings;
  add('zin_coldor_cat_march', { id: 'zin_coldor_call_steadings', icon: 'banner_league', title: 'Call the Steadings', desc: 'The steadings of the Kept Fire that lean to Fandanar send their spears to the crown\'s war.',
    allowed: col, visible: opened('call_steadings'), available: 'has_war = yes', cost: CS.pp, cooldown: CS.cooldown,
    effect: blk('every_country', list(blk('limit', `is_in_faction_with = ROOT\nzin_cold_is_clan_realm = yes\ncheck_variable = { zin_cold_lean > ${CS.lean - 1} }\nhas_manpower > ${CS.manpower - 1}`), `add_manpower = -${CS.manpower}`, 'ROOT = { zin_coldor_raise_steading_spears = yes }')),
    ai: 'base = 0\nmodifier = {\n\tadd = 5\n\thas_war = yes\n}' });
  const grindok = realm('grindok');
  if (grindok) add('zin_coldor_cat_march', { id: 'zin_coldor_man_beacons', icon: 'beacon', title: 'Man Grindok\'s Beacons', desc: 'The beacon line on the sea-ice is lit and kept. Portogalor\'s raiders find the coast awake.',
    allowed: col, visible: opened('beacons'), available: list(`country_exists = ${grindok}`, `${grindok} = { is_subject_of = ROOT }`, `has_manpower > ${W.man_beacons.manpower - 1}`),
    effect: list(`add_manpower = -${W.man_beacons.manpower}`, 'set_country_flag = zin_coldor_beacons_manned'), ai: 'base = 5' });
  // Hold the Fort Line (15.7): after a won border war, the fort states held for a year.
  const HF = Hd.hold_fort_line;
  add('zin_coldor_cat_march', { id: 'zin_coldor_hold_fort_line', icon: 'fort_wall', title: 'Hold the Fort Line', desc: 'The Forty Winters\' forts are ours. If they are still ours a year from now, Melkgard will stop counting them as its own.',
    allowed: col, visible: 'has_country_flag = zin_coldor_march_won', activation: 'has_country_flag = zin_coldor_march_won', available: 'always = no', missionDays: HF.days, isGood: true, once: true,
    cancel: `NOT = { any_owned_state = { zin_is_site_isengard_march = yes } }`, timeoutEffect: call('zin_cold_add_defiance', { value: HF.defiance }),
    cancelEffect: tip(loc, 'zin_coldor_fort_line_lost_tt', 'Melkgard may take the forts back in a second border war.'), ai: 'base = 1' });

  // ---------------------------------------------------------------------------------------------- the Kept Fire and the ports (15.4)
  const naepu = realm('naepu');
  if (naepu) {
    const BL = A.buy_lord;
    add('zin_cold_accord', { id: 'zin_coldor_buy_lord', icon: 'coin_chest', title: 'Buy a Lord of the Hall of Many Lords', desc: `Seven lords sit in Naepu's hall. Each has a price in silver and spears. At ${BL.invite_at} bought, the hall takes the Kept Fire's invitation; at all ${BL.lords}, its steadings split.`,
      allowed: col, visible: opened('buy_lord'), available: list(`country_exists = ${naepu}`, `check_variable = { zin_coldor_lords_bought < ${BL.lords} }`), cooldown: BL.cooldown,
      costTrigger: list(hasPP(BL.pp), hasArms(BL.arms)), costText: `${BL.pp} £pol_power , ${BL.arms} arms`,
      effect: list(`add_political_power = -${BL.pp}`, `add_equipment_to_stockpile = { type = zin_arms_equipment amount = -${BL.arms} }`, 'add_to_variable = { zin_coldor_lords_bought = 1 }',
        blk(naepu, call('zin_cold_add_lean', { value: 5 })),
        blk('if', list(blk('limit', `check_variable = { zin_coldor_lords_bought = ${BL.invite_at} }`), `${naepu} = { set_country_flag = zin_coldor_hall_bought }`, tip(loc, 'zin_coldor_hall_bought_tt', 'The Hall of Many Lords will take the Kept Fire\'s invitation.'))),
        blk('if', list(blk('limit', `check_variable = { zin_coldor_lords_bought = ${BL.lords} }`), 'zin_coldor_naepu_splits = yes'))),
      ai: `base = 0\nmodifier = {\n\tadd = 3\n\t${naepu} = { check_variable = { zin_cold_lean > 19 } }\n}` });
  }
  const protectPoloto = ev({ id: 20, title: 'The Crown\'s Protection', desc: 'The Frost-Hall offers the Fandan mouth its protection: our harbour under the crown, our Burned Oar\'s law kept as it is. The exile ships would still land here, and the crown would answer for anyone who burned them.', picture: 'generic_sea',
    options: [
      { key: 'a', text: 'Take the crown\'s protection.', ai: 'base = 30\nmodifier = {\n\tadd = 40\n\tcheck_variable = { zin_cold_lean > 49 }\n}', effect: list('FROM = {\n\tpuppet = ROOT\n\tset_autonomy = { target = ROOT autonomous_state = zin_autonomy_chartered_dominion }\n}', 'set_country_flag = zin_coldor_oar_law_kept') },
      { key: 'b', text: 'The Fandan mouth stays free.', ai: 50, effect: 'FROM = { add_political_power = -25 }' },
    ] });
  add('zin_cold_accord', { id: 'zin_coldor_protect_poloto', icon: 'harbour_lake', title: 'Offer Poloto the Crown\'s Protection', desc: 'The Fandan mouth under the crown, its own law kept.',
    allowed: col, visible: opened('protect_poloto'), available: list(`country_exists = ${PLT}`, `${PLT} = { is_subject = no NOT = { has_war_with = ROOT } }`), cost: A.protect_poloto.pp, cooldown: A.protect_poloto.cooldown,
    effect: `${PLT} = { country_event = { id = ${protectPoloto} } }`, ai: 'base = 0\nmodifier = {\n\tadd = 4\n\thas_country_flag = zin_coldor_ports_course\n}' });
  const greefe = realm('greefe');
  if (greefe) add('zin_cold_accord', { id: 'zin_coldor_greefe_pilots', icon: 'harbour_lake', title: 'Hire Greefe\'s Pilots', desc: 'The reef pilots of the west coast take the crown\'s fleets through the shoals.',
    allowed: col, visible: opened('greefe_pilots'), available: `has_navy_experience > ${A.greefe_pilots.navy_xp - 1}`, once: true,
    effect: list(`navy_experience = -${A.greefe_pilots.navy_xp}`, 'add_ideas = zin_coldor_reef_pilots'), ai: 'base = 3' });
  if (greefe) ideas.push({ id: 'zin_coldor_reef_pilots', picture: 'sea_charts', mods: { naval_speed_factor: 0.1, naval_detection: 0.1 }, name: 'Greefe\'s Pilots', desc: 'The reef pilots of the west coast sail with the crown\'s fleets.' });

  // ---------------------------------------------------------------------------------------------- the holds (15.5, 15.7)
  const BD = Hd.bread_debt;
  const debtEv = ev({ id: 30, title: 'The Bread Debt', desc: 'Fandanar sends its tally-men with our unpaid bread-price written out in full. The crown asks one thing in payment: the road for its hosts, our arms, or the share of the hold\'s iron we were promised.', picture: 'generic_court',
    options: [
      { key: 'a', text: 'Open our roads to its hosts.', ai: 40, effect: 'give_military_access = FROM' },
      { key: 'b', text: `Send ${BD.arms} arms north.`, ai: 30, effect: `send_equipment = { equipment = zin_arms_equipment amount = ${BD.arms} target = FROM }` },
      { key: 'c', text: 'Give up our share of the hold.', ai: 30, effect: list('clr_country_flag = zin_holds_compact', 'FROM = { add_political_power = 25 }') },
    ] });
  add('zin_holds', { id: 'zin_coldor_bread_debt', icon: 'ledger_coins', title: 'Call in the Bread Debt from [FROM.GetName]', desc: 'A Compact realm that has not paid the bread-price owes the crown its roads, its arms or its share of the hold.',
    allowed: col, visible: opened('bread_debt'), rootTrigger: opened('bread_debt'), target: 'FROM = {\n\thas_country_flag = zin_holds_compact\n\tNOT = { has_idea = zin_holds_bread_price_paid }\n\tNOT = { has_war_with = ROOT }\n}', cost: BD.pp, cooldown: BD.cooldown,
    effect: `FROM = { country_event = { id = ${debtEv} } }`, ai: 'base = 2' });
  const BT = Hd.bread_on_time;
  add('zin_holds', { id: 'zin_coldor_bread_on_time', icon: 'ledger_coins', title: 'The Bread-Price on Time', desc: 'The south\'s bread-price is due within the year. Paid in full, the holds stay quiet; paid late, they stir.',
    allowed: col, visible: opened('bread_on_time'), activation: list(opened('bread_on_time'), 'date > 1755.1.1'), available: 'NOT = { any_country = { has_country_flag = zin_holds_compact NOT = { has_idea = zin_holds_bread_price_paid } } }', missionDays: BT.days,
    effect: call('zin_holds_add_temper', { value: BT.temper_ok }), timeoutEffect: list(call('zin_holds_add_temper', { value: BT.temper_late }), 'add_to_variable = { zin_coldor_compact_late = 1 }', tip(loc, 'zin_coldor_compact_late_tt', 'The Hungry Compact draws a year nearer.')), ai: 'base = 1' });
  const PL = Hd.penal_levies;
  add('zin_holds', { id: 'zin_coldor_penal_levies', icon: 'levy_muster', title: 'Penal Levies', desc: 'A company of the Given marches under tally-guards, and each man\'s term is counted in years of service.',
    allowed: col, visible: 'has_country_flag = zin_holds_penal_levies', available: list('has_country_flag = zin_holds_way_iron', `check_variable = { zin_holds_given > ${PL.given - 0.01} }`), cooldown: PL.cooldown,
    effect: list(call('zin_holds_add_given', { value: -PL.given }), call('zin_holds_add_temper', { value: PL.temper }), 'zin_coldor_raise_penal_company = yes'),
    ai: `base = 0\nmodifier = {\n\tadd = 3\n\thas_war = yes\n}` });
  const SR = D.sledge_road;
  add('zin_coldor_cat_march', { id: 'zin_coldor_lay_sledge_road', icon: 'roads_paved', art: 'footprints_snow', title: 'Lay a Sledge Road to [FROM.GetName]', desc: 'A road of packed snow and timber runners joins a steading to the forges, and keeps a host fed in the deep winter.',
    allowed: col, visible: opened('sledge_road'), stateTarget: 'any', target: 'FROM = {\n\tis_owned_by = ROOT\n\tNOT = { has_state_flag = zin_coldor_sledge_road }\n}', cost: SR.pp, cooldown: SR.cooldown,
    effect: 'FROM = {\n\tadd_building_construction = { type = infrastructure level = 1 instant_build = yes }\n\tset_state_flag = zin_coldor_sledge_road\n\tadd_dynamic_modifier = { modifier = zin_coldor_sledge_road }\n}', ai: 'base = 1' });
  const udrav = realm('udrav');
  if (udrav) {
    const FS = Hd.find_steadings;
    add('zin_holds', { id: 'zin_coldor_find_steadings', icon: 'scout_lantern', title: 'Find the Unchained Steadings', desc: 'Runaways who never reached Melkgard live somewhere on the ice, free and armed. A tally-guard hunt, a traitor\'s price or a lost herder may find them.',
      allowed: col, visible: list(opened('find_steadings'), 'NOT = { has_global_flag = zin_coldor_udrav_found }'), cost: FS.pp, cooldown: FS.cooldown, selectable: true, missionDays: FS.days, activation: 'always = no', isGood: true,
      timeoutEffect: blk('if', list(blk('limit', 'check_variable = { zin_holds_companies > 0.99 }'), 'set_global_flag = zin_coldor_udrav_found', 'zin_coldor_udrav_crisis = yes')) + '\n' + blk('else', call('zin_holds_add_temper', { value: FS.fail_temper })),
      ai: 'base = 0\nmodifier = {\n\tadd = 3\n\thas_country_flag = zin_holds_way_iron\n}' });
  }

  // ---------------------------------------------------------------------------------------------- the old peoples (15.6)
  const HG = O.hire_giants;
  add('zin_coldor_cat_old_peoples', { id: 'zin_coldor_hire_giants', icon: 'siege_trebuchet', title: 'Hire the Giants\' Hands', desc: 'The giants of the heights will break walls for the crown, for a season and a price.',
    allowed: col, visible: list(opened('hire_giants'), 'check_variable = { zin_cold_giant_pact > 1 }'), available: 'has_war = yes', cost: HG.pp, cooldown: HG.cooldown,
    effect: `add_timed_idea = { idea = zin_coldor_giants_hands days = ${HG.days} }`, ai: 'base = 0\nmodifier = {\n\tadd = 4\n\thas_global_flag = zin_cold_march_war_active\n}\nmodifier = {\n\tadd = 2\n\thas_war = yes\n}' });
  ideas.push({ id: 'zin_coldor_giants_hands', picture: 'siege_trebuchet', mods: { fortification_damage: 0.5, fortification_collateral_chance: 0.25 }, name: 'The Giants\' Hands', desc: 'Giants of the heights march with our hosts and tear down the walls in front of them.' });
  const olsuaon = realm('olsuaon');
  if (olsuaon) add('zin_coldor_cat_old_peoples', { id: 'zin_coldor_pay_troll_watch', icon: 'coin_chest', title: 'Pay the Troll-Watch', desc: 'Olsuaon\'s torches stay lit on the massif, and our hosts pass under them.',
    allowed: col, visible: opened('troll_watch'), cost: O.troll_watch.pp, cooldown: O.troll_watch.cooldown,
    effect: list(`set_country_flag = { flag = zin_coldor_troll_watch_paid days = ${O.troll_watch.cooldown} value = 1 }`, blk(olsuaon, call('zin_cold_add_lean', { value: 2 }))), ai: 'base = 3' });
  const POT = tagOf('Portogalor');
  if (grindok) add('zin_coldor_cat_old_peoples', { id: 'zin_coldor_tusk_tribute', icon: 'coin_chest', title: 'Pay the Tusk-Tribute', desc: 'The keel-halls are paid to stay home this winter. Melkgard\'s silver buys nothing.',
    allowed: col, visible: opened('tusk_tribute'), available: `country_exists = ${POT}`, cooldown: O.tusk_tribute.cooldown,
    costTrigger: list(hasPP(O.tusk_tribute.pp), hasArms(O.tusk_tribute.arms)), costText: `${O.tusk_tribute.pp} £pol_power , ${O.tusk_tribute.arms} arms`,
    effect: list(`add_political_power = -${O.tusk_tribute.pp}`, `send_equipment = { equipment = zin_arms_equipment amount = ${O.tusk_tribute.arms} target = ${POT} }`, `set_country_flag = { flag = zin_coldor_keel_halls_paid days = ${O.tusk_tribute.cooldown} value = 1 }`), ai: 'base = 2' });
  if (hook('raid_state')) add('zin_coldor_cat_old_peoples', { id: 'zin_coldor_raid_keel_halls', icon: 'siege_trebuchet', title: 'Raid the Keel-Halls', desc: 'In a bitter winter the sea-ice bears a host.',
    allowed: col, visible: opened('raid_keel_halls'), available: list('zin_cold_winter_is_hard = yes', `country_exists = ${POT}`, `has_army_experience > ${O.raid_keel_halls.army_xp - 1}`), cooldown: O.raid_keel_halls.cooldown,
    effect: list(`army_experience = -${O.raid_keel_halls.army_xp}`, `random_state = { limit = { is_owned_by = ${POT} } zin_pp_raid_state = yes }`), ai: 'base = 0' });

  // ---------------------------------------------------------------------------------------------- the restructure (restructure_addendum.md section 7)
  // The Relighting's Great Thaw and Moot of Embers, the hunt and the treaty toward the Unchained, the Long Winters' actions, the Hall of Many
  // Lords' three steps and the march's actions. Each opens with its focus (zin_coldor_open_<id>); the tuning is data restructure.
  const X = D.restructure, BL = A.buy_lord;
  add('zin_coldor_cat_relighting', { id: 'zin_coldor_great_thaw', icon: 'house_first_light', title: 'Call the Great Thaw', desc: 'Every clan of the interior is sent the crown\'s ember in the same Thaw, the far steadings with the near.',
    allowed: col, visible: opened('great_thaw'), available: 'zin_coldor_thaw_open = yes', cost: X.great_thaw.pp, cooldown: X.great_thaw.cooldown,
    effect: list(call('zin_cold_add_lean_all', { value: X.great_thaw.lean }), 'every_country = {\n\tlimit = { zin_cold_is_clan_realm = yes }\n\tROOT = { add_to_variable = { zin_coldor_coals_given = 1 } }\n}', 'zin_cold_update_reach = yes'),
    ai: 'base = 2' });
  add('zin_coldor_cat_relighting', { id: 'zin_coldor_moot_of_embers', icon: 'concord_circle', title: 'Sit the Moot of Embers', desc: `The clans that took the crown's ember sit with the crown at one fire. It sits only when ${X.moot_of_embers.recent} embers or more were taken in the last three Thaws.`,
    allowed: col, visible: opened('moot_of_embers'), available: `check_variable = { zin_coldor_coals_recent > ${X.moot_of_embers.recent - 1} }`, cost: X.moot_of_embers.pp, cooldown: X.moot_of_embers.cooldown,
    effect: list(`every_country = {\n\tlimit = { has_country_flag = zin_coldor_coal_taken }\n\t${call('zin_cold_add_lean', { value: X.moot_of_embers.lean }).replace(/\n/g, '\n\t')}\n}`, 'zin_cold_update_reach = yes'),
    ai: 'base = 3' });
  add('zin_coldor_cat_relighting', { id: 'zin_coldor_ember_road', icon: 'traders_road', title: 'Keep the Ember Road to [FROM.GetName]', desc: 'Huts and fodder every day\'s ride on the road the ember-bearers take, so that the ember reaches the far steading in any winter.',
    allowed: col, visible: opened('ember_road'), stateTarget: 'any', target: 'FROM = {\n\tis_owned_by = ROOT\n\tNOT = { has_state_flag = zin_coldor_ember_road }\n}', cost: X.ember_road.pp, cooldown: X.ember_road.cooldown,
    effect: 'FROM = {\n\tadd_building_construction = { type = infrastructure level = 1 instant_build = yes }\n\tset_state_flag = zin_coldor_ember_road\n}', ai: 'base = 1' });
  const HR = X.hunt_runaways, TR = X.treat_runaways, BO = X.buy_out_given;
  if (realm('udrav')) {
  add('zin_holds', { id: 'zin_coldor_hunt_runaways', icon: 'scout_lantern', title: 'Send the Tally-Guards Hunting', desc: 'A company of tally-guards rides beyond the holds after the runaways who never reached Melkgard, and brings back whom it finds.',
    allowed: col, visible: 'has_country_flag = zin_coldor_udrav_hunt', cost: HR.pp, cooldown: HR.cooldown,
    effect: list(call('zin_holds_add_guard', { value: HR.guard }), call('zin_holds_add_given', { value: HR.given }), call('zin_holds_add_temper', { value: HR.temper })), ai: 'base = 2' });
  add('zin_holds', { id: 'zin_coldor_treat_runaways', icon: 'envoy', title: 'Send a Fire-Keeper to the Unchained', desc: 'A fire-keeper walks out to the runaways\' steadings with bread and the crown\'s word that they will not be hunted.',
    allowed: col, visible: 'has_country_flag = zin_coldor_udrav_treat', cost: TR.pp, cooldown: TR.cooldown,
    effect: list(call('zin_holds_add_temper', { value: TR.temper }), 'zin_frost_hall_guest_tool = yes'), ai: 'base = 2' });
  }
  if (realm('holomar')) {
  add('zin_holds', { id: 'zin_coldor_buy_out_given', icon: 'coin_chest', title: 'Holomar\'s Buy-Out', desc: 'Holomar\'s merchants buy a thousand Given out of the holds at the tally\'s own price, and the crown takes the coin.',
    allowed: col, visible: opened('buy_out_given'), available: `check_variable = { zin_holds_given > ${BO.release + 0.99} }`, cost: BO.pp, cooldown: BO.cooldown,
    effect: list(call('zin_holds_release', { value: BO.release }), `add_political_power = ${BO.pp * 2}`), ai: 'base = 1' });
  }
  const OG = X.open_granaries, RW = X.ration_winter, BF = X.bread_for_oath, SS = X.stock_stores;
  add('zin_coldor_cat_winters', { id: 'zin_coldor_open_granaries', icon: 'granary', title: 'Open the Crown\'s Granaries', desc: 'In a hard winter the crown\'s granaries are opened to every clan that asks. They remember which hall the carts came from.',
    allowed: col, visible: opened('open_granaries'), available: 'zin_cold_winter_is_hard = yes', cost: OG.pp, cooldown: OG.cooldown,
    effect: list(call('zin_cold_add_lean_all', { value: OG.lean }), `add_stability = ${num(OG.stability)}`), ai: 'base = 0\nmodifier = {\n\tadd = 5\n\tzin_cold_winter_is_hard = yes\n}' });
  add('zin_coldor_cat_winters', { id: 'zin_coldor_ration_winter', icon: 'farm_sowing', title: 'Ration the Winter', desc: 'Every steading keeps to its own stores and the crown asks nothing of it till the Thaw.',
    allowed: col, visible: opened('ration_winter'), available: 'zin_cold_winter_is_hard = yes', cost: RW.pp, cooldown: RW.cooldown,
    effect: list(`add_timed_idea = { idea = zin_coldor_rationed_winter days = ${RW.days} }`, call('zin_holds_add_temper', { value: RW.temper })), ai: 'base = 0\nmodifier = {\n\tadd = 3\n\tzin_cold_winter_is_hard = yes\n}' });
  ideas.push({ id: 'zin_coldor_rationed_winter', picture: 'farm_sowing', mods: { stability_factor: RW.stability, consumer_goods_factor: -0.02 }, name: 'The Rationed Winter', desc: 'Every steading lives on its own stores till the Thaw.' });
  add('zin_coldor_cat_winters', { id: 'zin_coldor_bread_for_oath', icon: 'handshake_oath', title: 'Bread for [FROM.GetName]\'s Oath', desc: 'The crown\'s bread goes first to the clan that swears. A fed clan in a bitter winter does not forget the hand.',
    allowed: col, visible: opened('bread_for_oath'), rootTrigger: list(opened('bread_for_oath'), 'zin_cold_winter_is_hard = yes'), target: 'FROM = {\n\tzin_cold_is_clan_realm = yes\n\tNOT = { has_war_with = ROOT }\n}', cost: BF.pp, cooldown: BF.cooldown,
    effect: list(`FROM = {\n\t${call('zin_cold_add_lean', { value: BF.lean }).replace(/\n/g, '\n\t')}\n}`, 'zin_cold_update_reach = yes'), ai: 'base = 1' });
  add('zin_coldor_cat_winters', { id: 'zin_coldor_stock_stores', icon: 'granary', title: 'Stock the Winter Stores', desc: 'Between the Thaw and the first snow the crown fills its stores, so that the next hard winter finds them full.',
    allowed: col, visible: opened('stock_stores'), available: 'NOT = { zin_cold_winter_is_hard = yes }', cost: SS.pp, cooldown: SS.cooldown,
    effect: `add_timed_idea = { idea = zin_coldor_full_stores days = ${SS.days} }`, ai: 'base = 1' });
  ideas.push({ id: 'zin_coldor_full_stores', picture: 'granary', mods: { stability_factor: 0.02, war_support_factor: 0.02 }, name: 'Full Stores', desc: 'The crown\'s stores are full against the next hard winter.' });
  const FL = X.feast_lords, SL = X.swear_lords, HV = X.hall_vote;
  if (naepu) {
    add('zin_cold_accord', { id: 'zin_coldor_feast_lords', icon: 'feast_table', title: 'Feast the Lords of the Hall', desc: 'Two of Naepu\'s seven lords are feasted at Fandanar. A lord who has eaten at the crown\'s table listens to the crown\'s envoys.',
      allowed: col, visible: opened('feast_lords'), available: `country_exists = ${naepu}`, cost: FL.pp, cooldown: FL.cooldown,
      effect: blk(naepu, call('zin_cold_add_lean', { value: FL.lean })), ai: 'base = 2' });
    add('zin_cold_accord', { id: 'zin_coldor_swear_lords', icon: 'handshake_oath', title: 'Swear the Lords to the Fire', desc: `With ${BL.invite_at} of the seven lords bought, the Hall can be asked to swear to the Kept Fire.`,
      allowed: col, visible: opened('swear_lords'), available: list(`country_exists = ${naepu}`, `check_variable = { zin_coldor_lords_bought > ${BL.invite_at - 1} }`), cost: SL.pp, once: true,
      effect: list(blk(naepu, call('zin_cold_add_lean', { value: SL.lean })), 'zin_cold_update_reach = yes'), ai: 'base = 3' });
    add('zin_cold_accord', { id: 'zin_coldor_hall_vote', icon: 'crown_hailed', title: 'The Hall Votes', desc: 'All seven lords are the crown\'s. The Hall of Many Lords votes, and its lords take the crown\'s protection together.',
      allowed: col, visible: list(opened('hall_vote'), `NOT = { ${naepu} = { is_subject_of = ROOT } }`), available: list(`country_exists = ${naepu}`, `check_variable = { zin_coldor_lords_bought > ${BL.lords - 1} }`), cost: HV.pp, once: true,
      effect: 'zin_coldor_naepu_splits = yes', ai: 'base = 5' });
  }
  const MP = X.march_patrol, VG = X.vindklev_gifts;
  add('zin_coldor_cat_march', { id: 'zin_coldor_march_patrol', icon: 'fort_wall', title: 'Patrol the March', desc: 'The Winter Host rides the line of the upper Fandan in sight of Melkgard\'s forts.',
    allowed: col, visible: opened('march_patrol'), available: `country_exists = ${MLK}`, cost: MP.pp, cooldown: MP.cooldown,
    effect: list(call('zin_cold_add_defiance', { value: MP.defiance }), `add_war_support = ${num(MP.war_support)}`), ai: 'base = 2' });
  add('zin_coldor_cat_march', { id: 'zin_coldor_vindklev_gifts', icon: 'tribute_chest', title: 'Gifts to Vindklev', desc: 'Furs, salt and a sword of the Forges go to the warlord\'s hall, from his daughter\'s new house.',
    allowed: col, visible: list(opened('vindklev_gifts'), 'has_country_flag = zin_cold_open_hand'), available: `country_exists = ${MLK}\nNOT = { has_war_with = ${MLK} }`, cost: VG.pp, cooldown: VG.cooldown,
    effect: call('zin_cold_add_defiance', { value: VG.defiance }), ai: 'base = 2' });

  const decisions = Object.entries(dec).map(([cat, ds]) => blk(cat, ds.map(d => writeDecision(d, loc, sprites)).join('\n'))).join('\n');
  const ids = Object.values(dec).flat().map(d => d.id);
  return { categories, decisions, events, ideas, ids };
}

function tip(loc, key, text) { loc.set(key, text); return `custom_effect_tooltip = ${key}`; }
