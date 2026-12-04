// Noris's tree rework: decisions and missions (docs/plans/noris_rework/plan.md section 15; restructure_addendum.md of 4 December 2026).
// A focus opens each one with the country flag zin_noris_open_<id>. Tuning is in data/noris_rework.json. Rows that need a realm of
// data/noris_places.json (Rakhud, Shaarud, Stravio) are written once roster v2 fills its tag.
//   const d = norisDecisions(D, ctx)   ctx = { tagOf, places, loc (Map), sprites }  ->  { categories, decisions, events, modifiers, ids }
import { blk, list, num, call, writeDecision, writeEvent, category } from './mech_court_lib.mjs';
import { withSoldiers } from './manpower.mjs';
import { NS } from './noris_rework_mech.mjs';

const opened = id => `has_country_flag = zin_noris_open_${id}`;
// A completed focus that makes a decision stronger (the focus's own tooltip says how).
const done = key => `has_completed_focus = zin_noris_${key}`;
const hasPP = v => `has_political_power > ${num(v - 1)}`;
const fmt = n => Number(n).toLocaleString('en-GB');
const ROAD = { salt: 1, gold: 2, rift: 3, lake: 4, sand: 5 };

export function norisDecisions(D, { tagOf, loc, sprites }) {
  D = withSoldiers(D);   // soldier counts by the company (lib/manpower.mjs): the data stays in men
  const H = D.hall, W = D.wells, C = D.channels, R = D.roads, S = D.sands, Rd = D.riders, T = D.temples, V = D.fifth;
  const NRS = tagOf('Noris'), STA = tagOf('Stabilo'), MOS = tagOf('Mostok'), RAK = tagOf('Rakhool'), NUU = tagOf('Nuurkhaar');
  const dec = {}, events = [];
  const add = (cat, d) => { (dec[cat] ??= []).push(d); };
  const ev = e => { const w = writeEvent(NS, e, loc); events.push(w.text); return w.id; };
  const nrs = `original_tag = ${NRS}`;
  const accord = v => call('zin_noris_add_accord', { value: v });
  const road = (r, v) => call('zin_east_add_road_influence', { road: ROAD[r], value: v });
  const ifc = (cond, ...body) => blk('if', list(blk('limit', cond), ...body));
  const tip = (key, text) => { loc.set(key, text); return `custom_effect_tooltip = ${key}`; };
  const accordAbove = v => `check_variable = { zin_noris_clan_accord > ${v - 1} }`;
  const accordBelow = v => `check_variable = { zin_noris_clan_accord < ${v} }`;
  const flat = s => s.replace(/\n/g, ' ');

  const cats = {
    zin_noris_cat_gourd: { title: 'The Gourd and the Lance', desc: 'The Gourd-Bearers keep the oath of the wells and fill the gourd only for a just war; the riders press for the roads. The hall answers to the tents, and the tents answer to the wells.', art: 'handshake_oath', visible: nrs },
    zin_noris_cat_wells: { title: 'The Oath of the Wells', desc: 'Water belongs to no man. Every well of the East is open, lidded or dry, and every lid is a quarrel with the tribes.', art: 'rune_stone', visible: `${nrs}\nhas_global_flag = zin_noris_wells_surveyed` },
    zin_noris_cat_channels: { title: 'The Under-Channels', desc: 'Under the sand run the old channels that carry the melt of the Rise to the wells. A cut channel makes a fort thirst; a guarded one keeps a basin alive.', art: 'canal_lock', visible: `${nrs}\nOR = {\n\t${opened('cut_channel')}\n\t${opened('guard_channels')}\n\t${opened('map_channels')}\n\t${opened('mend_channel')}\n}` },
    zin_noris_cat_roads: { title: 'The Caravan Roads', desc: 'Salt, gold and indigo go out of Ushqaar on five roads, and whoever waters the caravans names the price.', art: 'caravan', visible: `${nrs}\nOR = {\n\t${opened('caravan_escort')}\n\t${opened('undercut')}\n\t${opened('road_oath')}\n\t${opened('toll_war')}\n\t${opened('taqqal')}\n\t${opened('great_caravan')}\n\t${opened('dig_road_wells')}\n}` },
    zin_noris_cat_sands: { title: 'The Deep Sand', desc: 'Beyond the last well live the riders\' oldest neighbours: the keepers of the Turns, the red-sand clans, the families of the cone and what sleeps under the gold heaps.', art: 'ember_desert', visible: `${nrs}\nOR = {\n\t${opened('charter_oasis')}\n\t${opened('dig_well')}\n\t${opened('night_passage')}\n\t${opened('night_war')}\n\t${opened('sulphur')}\n\t${opened('gold_heap')}\n\t${opened('camels')}\n\t${opened('ride')}\n\t${opened('march_wells')}\n}` },
    zin_noris_cat_temples: { title: 'The Temples\' Gold', desc: 'The new temples of the East lend gold freely and ask nothing back, yet.', art: 'temple_parim', visible: `${nrs}\nOR = {\n\t${opened('borrow_temples')}\n\t${opened('watch_priests')}\n}` },
    zin_noris_cat_heirs: { title: 'The Lamp\'s Heirs', desc: 'The King\'s dominion lies in pieces, and every piece is a governorate. Whoever reaches one first with riders or with gold keeps it.', art: 'eastern_throne', visible: `${nrs}\n${opened('lamps_heirs')}` },
    zin_noris_cat_lamp: { title: 'The Wells after the Lamp', desc: 'A new age, and the old wells still answer to the oath. The star-reader\'s workshop works by night.', art: 'crystal_green', visible: `${nrs}\n${opened('wells_after_lamp')}` },
  };
  const categories = Object.entries(cats).map(([id, c]) => category(id, { ...c, allowed: nrs }, loc, sprites)).join('\n');

  // ---------------------------------------------------------------------------------------------- the Gourd and the Lance (plan 15.1)
  {
    const G = H.fill_gourd;
    add('zin_noris_cat_gourd', { id: 'zin_noris_fill_gourd', icon: 'handshake_oath', title: 'Fill the Gourd', desc: 'The keepers drink from one gourd before the hall and swear the war is just. For a year, no war of ours wounds the oath.',
      allowed: nrs, visible: opened('fill_gourd'), available: 'NOT = { has_country_flag = zin_noris_gourd_filled }', cost: G.pp, cooldown: G.cooldown,
      effect: list(ifc('has_country_flag = zin_noris_bearers_book', accord(Math.round(G.accord / 2))), blk('else', accord(G.accord)), `set_country_flag = { flag = zin_noris_gourd_filled days = ${G.days} value = 1 }`, `add_war_support = ${num(G.support)}`, 'zin_gourd_gourd_tool = yes', tip('zin_noris_fill_gourd_tt', 'For a year a war we declare is just in the eyes of the tribes.')),
      ai: 'base = 1\nmodifier = {\n\tfactor = 20\n\tany_other_country = { ROOT = { has_wargoal_against = PREV } }\n}' });
    const B = H.bearers_ride;
    add('zin_noris_cat_gourd', { id: 'zin_noris_bearers_ride', icon: 'traders_road', title: 'Ask the Bearers to Ride', desc: 'The Gourd-Bearers ride with the caravans for a season. No one raids a caravan under the gourd.',
      allowed: nrs, visible: opened('bearers_ride'), cost: B.pp, cooldown: B.cooldown,
      effect: list(call('zin_east_add_all_roads', { value: B.road }), `set_country_flag = { flag = zin_noris_bearers_riding days = ${B.days} value = 1 }`, 'zin_gourd_gourd_tool = yes'), ai: 'base = 3' });
    const M = H.tent_moot;
    const tribes = ['ushqaar', 'qadim', 'saabraah', 'tuuliq', 'khazzaan', 'biirnahal', 'dhuraq'];
    const moot = ev({ id: 200, title: 'The Tent Moot', desc: 'The keepers of the seven tribes sit in the great tent at the Seven Wells. Each brings a grievance, and the hall must answer one of them before the moot rises.', picture: 'beat_crowns_houses',
      options: [
        { key: 'a', text: 'Hear the tribe with the oldest grievance.', ai: 60, effect: list(blk('random_list', tribes.map(t => `10 = { zin_noris_tribe_${t}_heard = yes }`).join('\n')), accord(M.accord), 'zin_gourd_centre_tool = yes') },
        { key: 'b', text: 'The moot speaks; the hall listens.', ai: 40, effect: list(accord(M.accord * 2), 'add_political_power = -25', 'zin_gourd_centre_tool = yes') },
      ] });
    add('zin_noris_cat_gourd', { id: 'zin_noris_call_tent_moot', icon: 'council_table', title: 'Call the Tent Moot', desc: 'The seven tribes come to the Seven Wells to air their grievances before the hall.',
      allowed: nrs, visible: opened('tent_moot'), cost: M.pp, cooldown: M.cooldown, effect: `country_event = { id = ${moot} }`,
      ai: `base = 2\nmodifier = {\n\tfactor = 5\n\t${accordBelow(M.ai_accord)}\n}` });
    const U = H.muster, camels = D.riders.camels;
    add('zin_noris_cat_gourd', { id: 'zin_noris_muster_tents', icon: 'levy_muster', title: 'Muster of the Tents', desc: 'Every tent sends a rider. The tribes come, and grumble.',
      allowed: nrs, visible: opened('muster'), available: list(accordAbove(-U.accord + 30), blk('OR', list(`NOT = { check_variable = { zin_noris_musters > ${U.max - 1} } }`, blk('AND', list(done('treaty_levies'), `NOT = { check_variable = { zin_noris_musters > ${U.max + 1} } }`))))), cooldown: U.cooldown,
      effect: list(ifc(`${done('answer_the_coalition')}\nhas_war = yes`, accord(Math.round(U.accord / 2))), blk('else', accord(U.accord)), 'add_to_variable = { zin_noris_musters = 1 }', 'zin_noris_raise_camels = yes', ifc('has_country_flag = zin_noris_levies_doubled', 'zin_noris_raise_camels = yes'), ifc('has_country_flag = zin_noris_host_mustered\nhas_country_flag = zin_noris_gourd_filled', 'zin_noris_raise_camels = yes')), ai: 'base = 1\nmodifier = {\n\tfactor = 10\n\thas_war = yes\n}' });
    const L = H.decree_levies;
    add('zin_noris_cat_gourd', { id: 'zin_noris_decree_levies', icon: 'seal_royal', title: 'The Levies by Decree', desc: 'The Well-Keeper calls the levies by his seal, without asking the moot.',
      allowed: nrs, visible: opened('decree_levies'), cost: L.pp, cooldown: L.cooldown,
      effect: list(accord(L.accord), `add_manpower = ${camels.manpower}`, 'zin_gourd_lance_tool = yes', ifc(done('the_camel_corps'), 'zin_noris_raise_camels = yes'), ifc(done('the_war_council'), `add_political_power = ${Math.round(L.pp / 2)}`)), ai: 'base = 1\nmodifier = {\n\tfactor = 10\n\thas_war = yes\n}' });
    const V2 = H.moot_vote;
    add('zin_noris_cat_gourd', { id: 'zin_noris_moot_vote', icon: 'scroll_treaty', title: 'Put It to the Moot', desc: 'The hall\'s question goes to the tents, and the tents answer with one voice.',
      allowed: nrs, visible: opened('moot_vote'), cost: V2.pp, cooldown: V2.cooldown,
      effect: list(`add_stability = ${num(V2.stability)}`, accord(V2.accord), 'zin_gourd_centre_tool = yes'), ai: 'base = 2' });
    const A = H.indigo_audit;
    add('zin_noris_cat_gourd', { id: 'zin_noris_indigo_audit', icon: 'ledger_coins', title: 'Audit the Tribes\' Channels', desc: 'The Indigo Court counts the water each tribe takes from the channels, and what it owes the hall for it.',
      allowed: nrs, visible: opened('indigo_audit'), cost: A.pp, cooldown: A.cooldown,
      effect: list(accord(A.accord), `add_political_power = ${A.pp_back}`, 'zin_noris_open_own_wells = yes', 'zin_gourd_lance_tool = yes'), ai: `base = 2\nmodifier = {\n\tfactor = 0\n\t${accordBelow(40)}\n}` });
    const K = H.gourd_council;
    add('zin_noris_cat_gourd', { id: 'zin_noris_gourd_council', icon: 'censer', title: 'Hear the Gourd Council', desc: 'The Gourd-Bearers speak in the hall of what the oath allows, and the hall listens.',
      allowed: nrs, visible: opened('gourd_council'), cost: K.pp, cooldown: K.cooldown,
      effect: list(`add_stability = ${num(K.stability)}`, 'zin_gourd_gourd_tool = yes'), ai: 'base = 2\nmodifier = {\n\tfactor = 3\n\tzin_gourd_lance = yes\n}' });
  }

  // ---------------------------------------------------------------------------------------------- the Oath of the Wells (plan 15.2)
  {
    const O = W.open_well;
    add('zin_noris_cat_wells', { id: 'zin_noris_open_the_well', icon: 'rune_stone', title: 'Open the Well', desc: 'Envoys of the hall ride to a lidded well over the border with the oath on their lips and silver in their saddlebags.',
      allowed: nrs, visible: opened('open_well'), stateTarget: 'any', cost: O.pp, cooldown: O.cooldown,
      target: `FROM = {\n\thas_state_flag = zin_well_lidded\n\tNOT = { is_controlled_by = ROOT }\n\tany_neighbor_state = { is_controlled_by = ROOT }\n\tOWNER = { NOT = { has_war_with = ROOT } }\n}`,
      effect: list('FROM = { zin_well_open_here = yes }', accord(O.accord)), ai: 'base = 3' });
    const K = W.break_lid;
    const won = ev({ id: 230, title: 'The Lid Broken', desc: 'The riders broke the bronze lid with axes at dawn, and the well is open to every caravan again. The keepers who held it rode home.', picture: 'beat_water_court',
      options: [{ key: 'a', text: 'Water belongs to no man.', effect: list(ifc(nrs, 'event_target:zin_noris_lid_to = { zin_well_open_here = yes }', accord(W.taken_accord))) }] });
    const lost = ev({ id: 231, title: 'The Lid Holds', desc: 'The riders came at the well and were driven off. The lid stays on, and the tribes count their dead.', picture: 'grave_muster',
      options: [{ key: 'a', text: 'Another season.', effect: ifc(nrs, ifc(done('houses_of_healing'), accord(-Math.round(W.taken_accord / 2))), blk('else', accord(-W.taken_accord))) }] });
    const quiet = ev({ id: 232, title: 'The Riders Turn Back', desc: 'The quarrel at the well ended before either side won it.', picture: 'beat_water_court' });
    add('zin_noris_cat_wells', { id: 'zin_noris_break_the_lid', icon: 'chain_broken', title: 'Break the Lid', desc: 'A lidded well on our border. The riders can break the lid with axes, and whoever holds the well will fight for it.',
      allowed: nrs, visible: opened('break_lid'), stateTarget: 'any', cost: K.pp, cooldown: K.cooldown,
      target: `FROM = {\n\thas_state_flag = zin_well_lidded\n\tNOT = { is_owned_by = ROOT }\n\tany_neighbor_state = { is_owned_by = ROOT }\n\tOWNER = { NOT = { has_war_with = ROOT } }\n}`,
      available: `has_army_experience > ${K.xp - 1}`,
      effect: list(`army_experience = -${K.xp}`, ifc(done('siege_trains'), `army_experience = ${Math.round(K.xp / 2)}`), 'FROM = {\n\tsave_event_target_as = zin_noris_lid_to\n\trandom_neighbor_state = {\n\t\tlimit = { is_owned_by = ROOT }\n\t\tsave_event_target_as = zin_noris_lid_from\n\t}\n}',
        blk('start_border_war', list('change_state_after_war = no', 'combat_width = 40', 'minimum_duration_in_days = 21',
          blk('attacker', list('state = event_target:zin_noris_lid_from', 'num_provinces = 3', `on_win = ${won}`, `on_lose = ${lost}`, `on_cancel = ${quiet}`)),
          blk('defender', list('state = event_target:zin_noris_lid_to', 'num_provinces = 3', `on_win = ${lost}`, `on_lose = ${won}`, `on_cancel = ${quiet}`))))),
      ai: `base = 1\nmodifier = {\n\tadd = 3\n\tzin_gourd_lance = yes\n}` });
    add('zin_noris_cat_wells', { id: 'zin_noris_lid_our_well', icon: 'fort_wall', title: 'Lid Our Own Well', desc: 'An enemy army marches on a well of ours. A lid would leave it thirsting, and break the oath the hall is sworn to.',
      allowed: nrs, visible: 'has_global_flag = zin_noris_wells_surveyed\nhas_war = yes', stateTarget: 'any', available: 'has_war = yes', cooldown: 30,
      target: 'FROM = {\n\tis_owned_by = ROOT\n\thas_state_flag = zin_well_open\n}', effect: 'FROM = { zin_well_lid_here = yes }', ai: 'base = 0' });
    const J = W.water_judges;
    add('zin_noris_cat_wells', { id: 'zin_noris_water_judges', icon: 'envoy', title: 'Send the Water-Judges to [FROM.GetName]', desc: 'Our water-judges settle a court\'s quarrels over wells by the oath, and the court remembers who settled them.',
      allowed: nrs, visible: opened('water_judges'), target: 'FROM = {\n\thas_variable = zin_east_lean\n\tNOT = { tag = ROOT }\n\tNOT = { has_war_with = ROOT }\n}', cost: J.pp, cooldown: J.cooldown,
      effect: list(`FROM = { ${flat(call('zin_east_add_lean', { value: J.lean }))} }`, ifc(done('the_wells_council'), `FROM = { ${flat(call('zin_east_add_lean', { value: J.lean }))} }`),
        ifc(`${done('protectorate_of_the_sands')}\nFROM = { check_variable = { zin_east_lean > ${J.shelter_lean - 1} } }`, 'give_guarantee = FROM', tip('zin_noris_water_judges_shelter_tt', `A court that leans ${J.shelter_lean} toward us is taken under the Shelter of the Sands.`)), ifc('has_country_flag = zin_noris_oath_carried', 'FROM = { add_opinion_modifier = { target = ROOT modifier = zin_noris_gift_goodwill } }')), ai: 'base = 1' });
    const X = W.strike_caravans;
    add('zin_noris_cat_wells', { id: 'zin_noris_strike_caravans', icon: 'goblin_raiders', title: 'Strike the Caravans', desc: 'The riders fall on Stabilo\'s caravans at the wells of the march and bring home their arms.',
      allowed: nrs, visible: opened('strike_caravans'), available: `has_war_with = ${STA}`, cooldown: X.cooldown,
      effect: list(`army_experience = ${X.xp}`, `add_equipment_to_stockpile = { type = zin_arms_equipment amount = ${X.arms} }`, `${STA} = { ${flat(road('gold', X.road_loss))} }`, ifc(done('the_camel_lances'), `${STA} = { ${flat(road('gold', X.road_loss))} }`), ifc('has_country_flag = zin_noris_route_deliverer', `army_experience = ${X.xp}`), 'zin_gourd_lance_tool = yes'),
      ai: 'base = 10' });
    const Y = W.desert_raids;
    add('zin_noris_cat_wells', { id: 'zin_noris_desert_raids', icon: 'camel_rider', title: 'Raid Stabilo\'s Caravan Wells', desc: 'The riders foul the wells Stabilo\'s armies drink from, one at a time, by night.',
      allowed: nrs, visible: opened('desert_raids'), available: `has_war_with = ${STA}\nany_state = {\n\tis_owned_by = ${STA}\n\thas_state_flag = zin_noris_saab_biir\n\tNOT = { has_state_flag = zin_well_dry }\n}`, cost: Y.pp, cooldown: Y.cooldown,
      effect: list(`random_state = {\n\tlimit = {\n\t\tis_owned_by = ${STA}\n\t\thas_state_flag = zin_noris_saab_biir\n\t\tNOT = { has_state_flag = zin_well_dry }\n\t}\n\tzin_well_dry_here = yes\n}`, ifc(done('the_indigo_guard'), `random_state = {\n\tlimit = {\n\t\tis_owned_by = ${STA}\n\t\thas_state_flag = zin_noris_saab_biir\n\t\tNOT = { has_state_flag = zin_well_dry }\n\t}\n\tzin_well_dry_here = yes\n}`), accord(Y.accord)), ai: 'base = 5' });
    add('zin_noris_cat_wells', { id: 'zin_noris_treaty_kept', icon: 'scroll_treaty', title: 'The Treaty Kept', desc: `For ${Math.round(W.treaty_mission_days / 365)} years no lid on the Saab-Biir and no war with Stabilo. Kept, the treaty binds the Gold Road to Ushqaar.`,
      allowed: nrs, visible: opened('treaty_kept'), activation: 'always = no', available: 'always = no', isGood: true, missionDays: W.treaty_mission_days,
      cancel: `OR = {\n\thas_war_with = ${STA}\n\tany_state = {\n\t\thas_state_flag = zin_noris_saab_biir\n\t\thas_state_flag = zin_well_lidded\n\t}\n}`,
      timeoutEffect: list(road('gold', W.treaty_kept_road), accord(10), 'set_country_flag = zin_noris_treaty_honoured'),
      cancelEffect: list(accord(-10), 'zin_noris_lid_claims = yes'), ai: 'base = 1' });
    const DW = S.dig_well;
    add('zin_noris_cat_wells', { id: 'zin_noris_dig_well', icon: 'quarry_stone', title: 'Dig a Well in [FROM.GetName]', desc: 'The Qadim diggers go down through the sand until they find the channel.',
      allowed: nrs, visible: opened('dig_well'), stateTarget: 'any', cost: DW.pp, cooldown: DW.cooldown,
      target: 'FROM = {\n\tis_owned_by = ROOT\n\tNOT = { has_state_flag = zin_east_wells }\n\tOR = {\n\t\tzin_is_region_east_lands = yes\n\t\tzin_is_region_south_lands = yes\n\t}\n}',
      effect: list('FROM = {\n\tzin_east_dig_wells_in = yes\n\tzin_well_open_here = yes\n}', ifc('has_country_flag = zin_noris_diggers_sons', 'FROM = { add_building_construction = { type = infrastructure level = 1 instant_build = yes } }')), ai: 'base = 2' });
    const CI = W.cisterns;
    add('zin_noris_cat_wells', { id: 'zin_noris_fill_cisterns', icon: 'granary', title: 'Fill the Cisterns', desc: 'The cisterns under the forts are filled from the channels. A garrison with water can wait out a siege.',
      allowed: nrs, visible: opened('fill_cisterns'), cost: CI.pp, cooldown: CI.cooldown,
      effect: list(blk('every_owned_state', list(blk('limit', `OR = {\n\thas_state_flag = zin_well_open\n\tAND = {\n\t\tROOT = { ${done('the_cisterns_of_the_march')} }\n\t\thas_state_flag = zin_noris_saab_biir\n\t}\n}\nNOT = { has_dynamic_modifier = { modifier = zin_noris_cisterns } }`), `add_dynamic_modifier = { modifier = zin_noris_cisterns days = ${CI.days} }`)), tip('zin_noris_fill_cisterns_tt', 'Every open well of ours keeps its cisterns full for a year.')),
      ai: 'base = 1\nmodifier = {\n\tfactor = 5\n\thas_war = yes\n}' });
    const MW = Rd.march_wells;
    add('zin_noris_cat_wells', { id: 'zin_noris_man_march_wells', icon: 'pass_fort', title: 'Man the March Wells', desc: 'Riders camp at every well of the Saab-Biir that is ours, and no caravan or army waters there without the hall knowing.',
      allowed: nrs, visible: opened('march_wells'), cost: MW.pp, cooldown: MW.cooldown,
      effect: list(blk('every_owned_state', list(blk('limit', 'has_state_flag = zin_noris_saab_biir\nNOT = { has_dynamic_modifier = { modifier = zin_noris_march_manned } }'), ifc(`ROOT = { ${done('the_water_carriers')} }`, `add_dynamic_modifier = { modifier = zin_noris_march_manned days = ${MW.days * 2} }`), blk('else', `add_dynamic_modifier = { modifier = zin_noris_march_manned days = ${MW.days} }`))), tip('zin_noris_march_wells_tt', 'The wells of the Saab-Biir we hold are manned for a year.')),
      ai: 'base = 2' });
  }

  // ---------------------------------------------------------------------------------------------- the Under-Channels (plan 15.3)
  {
    const X = C.cut, refund = ifc('OR = {\n\thas_country_flag = zin_noris_channel_tithe\n\thas_country_flag = zin_noris_qadim_heard\n}', `add_political_power = ${C.mend.tithe_less}`);
    add('zin_noris_cat_channels', { id: 'zin_noris_cut_channel', icon: 'canal_lock', title: 'Cut the Channel under [FROM.GetName]', desc: 'Sappers go down the shafts and cut the channel that feeds the enemy\'s well. The fort above will thirst for a season.',
      allowed: nrs, visible: opened('cut_channel'), stateTarget: 'any', cost: X.pp, cooldown: X.cooldown, available: `has_manpower > ${X.manpower - 1}`,
      target: 'FROM = {\n\tCONTROLLER = { has_war_with = ROOT }\n\tOR = {\n\t\tany_neighbor_state = { is_controlled_by = ROOT }\n\t\tAND = {\n\t\t\tROOT = { has_country_flag = zin_noris_thirst_cheap }\n\t\t\tany_neighbor_state = { any_neighbor_state = { is_controlled_by = ROOT } }\n\t\t}\n\t}\n\tNOT = { has_dynamic_modifier = { modifier = zin_noris_thirst } }\n}',
      effect: list('FROM = { zin_noris_thirst_here = yes }', ifc('NOT = { has_country_flag = zin_noris_channels_mapped }', `add_manpower = -${X.manpower}`), refund, ifc('has_country_flag = zin_noris_thirst_cheap', `add_political_power = ${Math.round(X.pp / 2)}`)),
      ai: 'base = 5' });
    const M = C.mend;
    add('zin_noris_cat_channels', { id: 'zin_noris_mend_channel', icon: 'workshop_tools', title: 'Open the Channel under [FROM.GetName]', desc: 'The diggers clear the cut channel and the well fills again.',
      allowed: nrs, visible: opened('mend_channel'), stateTarget: 'any', cost: M.pp, cooldown: M.cooldown,
      target: 'FROM = {\n\tis_controlled_by = ROOT\n\tOR = {\n\t\thas_dynamic_modifier = { modifier = zin_noris_thirst }\n\t\thas_state_flag = zin_well_dry\n\t}\n}',
      effect: list('FROM = {\n\tif = {\n\t\tlimit = { has_dynamic_modifier = { modifier = zin_noris_thirst } }\n\t\tremove_dynamic_modifier = { modifier = zin_noris_thirst }\n\t}\n\tzin_well_open_here = yes\n}', accord(M.accord), refund), ai: 'base = 5' });
    const G = C.guard;
    add('zin_noris_cat_channels', { id: 'zin_noris_guard_channels', icon: 'fort_wall', title: 'Guard the Channels', desc: 'Gourd-Bearers sit at every shaft of our channels for a year.',
      allowed: nrs, visible: opened('guard_channels'), cost: G.pp, cooldown: G.cooldown, effect: 'zin_noris_guard_all_channels = yes', ai: 'base = 1\nmodifier = {\n\tfactor = 5\n\thas_war = yes\n}' });
    const P = C.map_channels;
    add('zin_noris_cat_channels', { id: 'zin_noris_map_channels', icon: 'map_unrolled', title: 'Map the Channels', desc: 'The Qadim diggers draw the channels of the march on goat-skin. For a year our sappers need no guides.',
      allowed: nrs, visible: opened('map_channels'), cost: P.pp, cooldown: P.cooldown,
      effect: list(`set_country_flag = { flag = zin_noris_channels_mapped days = ${P.days} value = 1 }`, tip('zin_noris_map_channels_tt', 'For a year Cut the Channel costs no men.')), ai: 'base = 1' });
  }

  // ---------------------------------------------------------------------------------------------- the Caravan Roads (plan 15.4)
  {
    const G = R.great_caravan;
    add('zin_noris_cat_roads', { id: 'zin_noris_send_great_caravan', icon: 'caravan', title: 'Send a Great Caravan', desc: `A thousand camels go out on every road at once. If they come home in ${G.days} days, the roads remember.`,
      allowed: nrs, visible: opened('great_caravan'), available: 'has_war = no', cost: G.pp, days: G.days, cooldown: G.cooldown, cancel: 'has_war = yes',
      effect: tip('zin_noris_great_caravan_out_tt', `The caravan comes home in ${G.days} days if no war takes it.`),
      remove: list(call('zin_east_add_all_roads', { value: G.road }), `add_political_power = ${G.return_pp}`, ifc(done('the_road_to_parim'), road('lake', G.road))),
      ai: 'base = 2\nmodifier = {\n\tfactor = 0\n\thas_war = yes\n}' });
    const E = R.caravan_escort;
    add('zin_noris_cat_roads', { id: 'zin_noris_escort_caravan', icon: 'traders_road', title: 'Escort a Caravan', desc: 'Riders of the hall take a salt caravan to the far end of the road.',
      allowed: nrs, visible: opened('caravan_escort'), cost: E.pp, cooldown: E.cooldown, effect: list(road('salt', E.road), ifc(done('guard_the_rift_ports'), road('rift', E.road)), ifc('has_country_flag = zin_noris_road_lords', road('salt', E.road))), ai: 'base = 3' });
    const U = R.undercut;
    add('zin_noris_cat_roads', { id: 'zin_noris_undercut', icon: 'coin_chest', title: 'Undercut a Caravan on the Gold Road', desc: 'Our caravan-masters sell under Stabilo\'s price at every market of the Gold Road for a season.',
      allowed: nrs, visible: opened('undercut'), available: `country_exists = ${STA}\nNOT = { has_war_with = ${STA} }`, cost: U.pp, cooldown: U.cooldown,
      effect: list(road('gold', U.road), `${STA} = { ${flat(road('gold', -U.road))} }`, ifc(done('against_the_eastern_throne'), `${STA} = { ${flat(road('gold', -U.road))} }`), call('zin_east_add_rivalry', { value: U.rivalry })), ai: 'base = 2' });
    const O = R.road_oath;
    add('zin_noris_cat_roads', { id: 'zin_noris_road_oath', icon: 'bridge_oaths', title: 'Offer the Road-Oath', desc: 'The hall offers every court of the roads the oath of the wells: no caravan raided, no well lidded, on any road.',
      allowed: nrs, visible: opened('road_oath'), cost: O.pp, cooldown: O.cooldown,
      effect: list(call('zin_east_add_rivalry', { value: O.rivalry }), call('zin_east_add_all_roads', { value: O.road }), 'zin_gourd_gourd_tool = yes'), ai: 'base = 1' });
    const X = R.toll_war;
    add('zin_noris_cat_roads', { id: 'zin_noris_double_tolls', icon: 'toll_house', title: 'Double the Tolls', desc: 'The tolls at our wells are doubled for a season. The treasury fills; the caravans grumble and some go round.',
      allowed: nrs, visible: opened('toll_war'), cooldown: X.cooldown,
      effect: list(`add_political_power = ${X.pp}`, road('salt', X.road), call('zin_east_add_rivalry', { value: X.rivalry })), ai: 'base = 1' });
    const Q = R.taqqal;
    const judged = ev({ id: 211, title: 'The Judgement at Taqqal', desc: 'Mostok\'s gate-judges have heard the quarrel of the wells and given judgement.', picture: 'beat_water_court',
      options: [{ key: 'a', text: 'So the gate has spoken.' }] });
    const taqqal = ev({ id: 210, title: 'The Quarrel at Taqqal', desc: 'Ushqaar has brought its quarrel with Stabilo to the Gate of Taqqal. Our judges must say whose the wells of the march are.', picture: 'beat_water_court',
      options: [
        { key: 'a', text: 'The wells are Ushqaar\'s by the oath.', ai: 50, effect: list(call('zin_east_add_lean', { value: R.taqqal_lean }), `FROM = {\n\tset_country_flag = zin_noris_taqqal_judged\n\tzin_noris_saab_biir_claims = yes\n\tcountry_event = { id = ${judged} }\n}`) },
        { key: 'b', text: 'The wells are Stabilo\'s by the lids.', ai: 50, effect: list(call('zin_east_add_lean', { value: -R.taqqal_lean }), `FROM = {\n\tadd_stability = -0.02\n\tcountry_event = { id = ${judged} }\n}`) },
      ] });
    add('zin_noris_cat_roads', { id: 'zin_noris_quarrel_to_taqqal', icon: 'scales_gate', art: 'council_table', title: 'Carry the Quarrel to Taqqal', desc: 'Mostok\'s gate-judges hear the quarrels of the roads. If they judge for us, the whole East will know whose the wells are.',
      allowed: nrs, visible: opened('taqqal'), available: `country_exists = ${MOS}\nNOT = { has_war_with = ${MOS} }\nNOT = { has_country_flag = zin_noris_taqqal_judged }`, cost: Q.pp, cooldown: Q.cooldown,
      effect: `${MOS} = { country_event = { id = ${taqqal} } }`, ai: 'base = 2' });
    const DR = R.dig_road_wells;
    add('zin_noris_cat_roads', { id: 'zin_noris_dig_road_wells', icon: 'roads_paved', title: 'Dig Wells on the Roads', desc: 'Every dry stage of our roads gets its well, and the caravans go our way.',
      allowed: nrs, visible: opened('dig_road_wells'), cost: DR.pp, cooldown: DR.cooldown,
      effect: list(blk('every_owned_state', list(blk('limit', 'OR = {\n\tzin_is_site_road_salt = yes\n\tzin_is_site_road_gold = yes\n\tzin_is_site_road_rift = yes\n\tzin_is_site_road_lake = yes\n\tzin_is_site_road_sand = yes\n}\nNOT = { has_state_flag = zin_east_wells }'), 'zin_east_dig_wells_in = yes', 'zin_well_open_here = yes')),
        tip('zin_noris_dig_road_wells_tt', 'Every road state of ours without wells digs them.')), ai: 'base = 2' });
  }

  // ---------------------------------------------------------------------------------------------- the Deep Sand (plan 15.5)
  {
    const O = S.charter_oasis;
    add('zin_noris_cat_sands', { id: 'zin_noris_charter_oasis', icon: 'farm_sowing', title: 'Charter an Oasis in [FROM.GetName]', desc: `Settlers of the tribes dig in and plant palms under the hall's charter. In ${O.core_years} years the oasis is ours by right.`,
      allowed: nrs, visible: opened('charter_oasis'), stateTarget: 'any', cost: O.pp, cooldown: O.cooldown, available: `OR = {\n\thas_country_flag = zin_noris_charter_courts\n\thas_manpower > ${O.manpower - 1}\n}`,
      target: 'FROM = {\n\tis_owned_by = ROOT\n\tNOT = { is_core_of = ROOT }\n\tNOT = { has_state_flag = zin_noris_oasis_chartered }\n\tOR = {\n\t\tzin_is_region_east_lands = yes\n\t\tzin_is_region_south_lands = yes\n\t}\n\tOR = {\n\t\tROOT = { has_country_flag = zin_noris_deep_sand }\n\t\tany_neighbor_state = { is_core_of = ROOT }\n\t}\n}',
      effect: list(ifc('NOT = { has_country_flag = zin_noris_charter_courts }', `add_manpower = -${O.manpower}`), `FROM = {\n\tset_state_flag = zin_noris_oasis_chartered\n\tif = {\n\t\tlimit = { NOT = { has_state_flag = zin_east_wells } }\n\t\tzin_east_dig_wells_in = yes\n\t}\n\tzin_well_open_here = yes\n\tif = {\n\t\tlimit = { ROOT = { has_country_flag = zin_noris_charter_masters } }\n\t\tadd_building_construction = { type = infrastructure level = 1 instant_build = yes }\n\t}\n}`, 'set_country_flag = zin_noris_oasis_cores',
        tip('zin_noris_charter_oasis_tt', `The oasis becomes a core ${O.core_years} years after its charter.`)), ai: 'base = 2' });
    const N = S.night_passage;
    add('zin_noris_cat_sands', { id: 'zin_noris_night_passage', icon: 'scout_lantern', title: 'Pay the Night Passage', desc: 'The red-sand clans take the price and lead our riders across the red sand by night.',
      allowed: nrs, visible: opened('night_passage'), available: `country_exists = ${RAK}\nNOT = { has_war_with = ${RAK} }`, cost: N.pp, cooldown: N.days,
      effect: list(`${RAK} = { give_military_access = ROOT }`, `set_country_flag = { flag = zin_noris_night_passage_paid days = ${N.days} value = 1 }`, ifc(done('the_neighbours_bound'), `add_political_power = ${Math.round(N.pp / 2)}`)), ai: 'base = 1' });
    const NW = S.night_war;
    add('zin_noris_cat_sands', { id: 'zin_noris_ride_red_sand', icon: 'war_drums', title: 'Ride into the Red Sand', desc: 'The tribes ride into the red sand by day and take a camp of Rakhool\'s.',
      allowed: nrs, visible: opened('night_war'), cost: NW.pp, cooldown: NW.cooldown,
      available: `country_exists = ${RAK}\nany_state = {\n\tis_owned_by = ${RAK}\n\tany_neighbor_state = { is_owned_by = ROOT }\n}\nNOT = { has_war_with = ${RAK} }`,
      effect: list(`army_experience = ${NW.xp}`, ifc(done('masters_of_the_desert_war'), `add_political_power = ${Math.round(NW.pp / 2)}`), `random_state = {\n\tlimit = {\n\t\tis_owned_by = ${RAK}\n\t\tany_neighbor_state = { is_owned_by = ROOT }\n\t}\n\tsave_event_target_as = zin_noris_lid_to\n\trandom_neighbor_state = {\n\t\tlimit = { is_owned_by = ROOT }\n\t\tsave_event_target_as = zin_noris_lid_from\n\t}\n}`,
        blk('start_border_war', list('change_state_after_war = yes', 'combat_width = 40', 'minimum_duration_in_days = 21',
          blk('attacker', list('state = event_target:zin_noris_lid_from', 'num_provinces = 3', `on_win = ${ev({ id: 233, title: 'The Red Sand Taken', desc: 'The riders hold the camp. The red-sand clans fall back into the dunes and send no more raiders this year.', picture: 'beat_battles', options: [{ key: 'a', text: 'The sand is ours.', effect: ifc(nrs, accord(3)) }] })}`, `on_lose = ${lost2()}`, 'on_cancel = ' + `${NS}.232`)),
          blk('defender', list('state = event_target:zin_noris_lid_to', 'num_provinces = 3', `on_win = ${NS}.234`, `on_lose = ${NS}.233`, `on_cancel = ${NS}.232`))))),
      ai: 'base = 1\nmodifier = {\n\tadd = 2\n\tzin_gourd_lance = yes\n}' });
    function lost2() { return ev({ id: 234, title: 'Driven from the Red Sand', desc: 'The clans came out of the dunes at night, as they always have. The riders who came home will not go back.', picture: 'grave_muster', options: [{ key: 'a', text: 'Bury the dead at the wells.', effect: ifc(nrs, accord(-3)) }] }); }
    const SU = S.sulphur;
    add('zin_noris_cat_sands', { id: 'zin_noris_buy_sulphur', icon: 'foundry_fire', title: 'Buy the Cone\'s Sulphur', desc: 'The families of the cone sell their yellow stone by the camel-load. The star-reader wants all of it.',
      allowed: nrs, visible: opened('sulphur'), available: `country_exists = ${NUU}\nNOT = { has_war_with = ${NUU} }`, cost: SU.pp, cooldown: SU.cooldown,
      effect: list('set_country_flag = zin_noris_sulphur_bought', `${NUU} = { add_political_power = ${Math.round(SU.pp / 2)} }`, 'army_experience = 5', ifc('has_country_flag = zin_noris_heaps_law', `add_political_power = ${Math.round(SU.pp / 2)}`)), ai: 'base = 2' });
    const G = S.gold_heap;
    const heap = ev({ id: 220, title: 'At the Gold Heap', desc: 'The riders have reached a gold heap of Zaahduum. The sand around it is warm, and the horses will not go near.', picture: 'generic_wilds',
      options: [
        { key: 'a', text: 'Blast the cave with thunder salt.', trigger: 'has_country_flag = zin_noris_thunder_salt_made', ai: 70, effect: list(`add_political_power = ${G.gold}`, 'set_global_flag = zin_kaar_caves_blasted', 'zin_gourd_lance_tool = yes') },
        { key: 'b', text: 'Take what can be carried, and quickly.', ai: 30, effect: blk('random_list', list(`${100 - G.kaar_chance} = { add_political_power = ${G.gold} }`, `${G.kaar_chance} = {\n\tadd_manpower = -${G.kaar_manpower}\n\tarmy_experience = 10\n\tcustom_effect_tooltip = zin_noris_heap_woke_tt\n}`)) },
      ] });
    loc.set('zin_noris_heap_woke_tt', 'Something under the heap wakes. Few riders come home.');
    add('zin_noris_cat_sands', { id: 'zin_noris_raid_gold_heap', icon: 'coin_chest', title: 'Raid a Gold Heap', desc: 'Riders go into the deep south to take gold from the heaps of Zaahduum.',
      allowed: nrs, visible: opened('gold_heap'), cooldown: G.cooldown, available: `has_manpower > ${G.kaar_manpower - 1}`,
      effect: `country_event = { id = ${heap} days = 14 }`, ai: 'base = 1' });
    const RI = Rd.ride;
    add('zin_noris_cat_sands', { id: 'zin_noris_ride_behind_wells', icon: 'camel_rider', title: 'Ride Behind the Wells', desc: 'The young riders go out beyond the last well for a season and come back riders.',
      allowed: nrs, visible: opened('ride'), cost: RI.pp, cooldown: RI.cooldown, effect: list(`army_experience = ${RI.xp}`, ifc(done('captains_of_the_temple'), `army_experience = ${Math.round(RI.xp / 2)}`), ifc(done('the_long_ride'), road('sand', RI.sand_road)), 'zin_gourd_lance_tool = yes'), ai: 'base = 2' });
    const CA = Rd.camels;
    add('zin_noris_cat_sands', { id: 'zin_noris_raise_camel_companies', icon: 'herds', title: 'Raise Camel Companies', desc: `The saddlers deliver ${CA.mounts} camels and the tribes send their sons.`,
      allowed: nrs, visible: opened('camels'), cooldown: CA.cooldown,
      available: `OR = {\n\tNOT = { check_variable = { zin_noris_camel_companies > ${CA.times - 1} } }\n\tAND = {\n\t\thas_country_flag = zin_noris_camel_fairs\n\t\tNOT = { check_variable = { zin_noris_camel_companies > ${CA.times + 1} } }\n\t}\n}`,
      costTrigger: list(`has_manpower > ${CA.manpower - 1}`, `has_equipment = { zin_mounts_equipment > ${CA.mounts - 1} }`), costText: `${fmt(CA.manpower)} men, ${CA.mounts} mounts`,
      effect: list(`add_manpower = -${CA.manpower}`, `add_equipment_to_stockpile = { type = zin_mounts_equipment amount = -${CA.mounts} }`, ifc(done('the_saddlers_of_ushqaar'), `add_equipment_to_stockpile = { type = zin_mounts_equipment amount = ${Math.round(CA.mounts / 2)} }`), 'add_to_variable = { zin_noris_camel_companies = 1 }', 'zin_noris_raise_camels = yes'),
      ai: 'base = 2\nmodifier = {\n\tfactor = 5\n\thas_war = yes\n}' });
  }

  // ---------------------------------------------------------------------------------------------- the temples (plan 15.6)
  {
    const B = T.borrow;
    add('zin_noris_cat_temples', { id: 'zin_noris_borrow_temples', icon: 'tribute_chest', title: 'Borrow from the Temples', desc: 'The temples lend the hall gold without interest, and write the loan in a book the hall never sees.',
      allowed: nrs, visible: opened('borrow_temples'), cooldown: B.cooldown, effect: list(`add_political_power = ${B.pp}`, ifc(done('the_kings_own_coffers'), `add_political_power = ${Math.round(B.pp / 4)}`), ifc('NOT = { has_country_flag = zin_noris_houses_sworn }', call('zin_afrit_add_footholds', { value: B.footholds }))), ai: 'base = 2' });
    const P = T.watch_priests;
    add('zin_noris_cat_temples', { id: 'zin_noris_watch_priests', icon: 'eye_watchful', title: 'Eyes on the Priests', desc: 'The Well-Keepers\' Ear follows the priests of the new temples and writes down whom they visit.',
      allowed: nrs, visible: opened('watch_priests'), cost: P.pp, cooldown: P.cooldown, effect: list(call('zin_afrit_add_footholds', { value: P.footholds }), ifc(done('eyes_on_the_priests'), call('zin_afrit_add_footholds', { value: P.footholds })), ifc('has_country_flag = zin_noris_deeds_known', `add_political_power = ${Math.round(P.pp / 2)}`)), ai: 'base = 1' });
  }

  // ---------------------------------------------------------------------------------------------- the Lamp's Heirs and the Wells after the Lamp (Fifth Age)
  {
    const gov = 'has_country_flag = zin_afrit_eastern_client\nis_subject = no';
    const G = V.governors;
    add('zin_noris_cat_heirs', { id: 'zin_noris_court_governors', icon: 'envoy', title: 'Court the Governor of [FROM.GetName]', desc: 'Gold, a bride or the hall\'s word for a governor\'s vote at Stravio.',
      allowed: nrs, visible: opened('governors_votes'), target: `FROM = {\n\t${gov.replace(/\n/g, '\n\t')}\n\tNOT = { has_country_flag = zin_noris_governor_courted }\n}`, cost: G.pp,
      effect: list(`FROM = {\n\tset_country_flag = zin_noris_governor_courted\n\t${flat(call('zin_east_add_lean', { value: G.lean }))}\n}`, 'add_to_variable = { zin_noris_governors = 1 }', ifc(`OR = {\n\t${done('march_west_with_the_king')}\n\t${done('the_free_east')}\n}`, 'add_to_variable = { zin_noris_governors = 1 }'), ifc(done('the_high_kings_due'), `add_political_power = ${Math.round(G.pp / 2)}`), tip('zin_noris_court_governors_tt', 'One more governor\'s vote is ours.')), ai: 'base = 3' });
    const X = V.take_governorate;
    add('zin_noris_cat_heirs', { id: 'zin_noris_take_governorate', icon: 'camel_rider', title: 'Take the Governorate of [FROM.GetName]', desc: 'A governorate no larger than half our realm, with a governor who does not know whom he serves. The riders can reach it first.',
      allowed: nrs, visible: opened('take_governorate'), target: `FROM = {\n\t${gov.replace(/\n/g, '\n\t')}\n\tNOT = { has_war_with = ROOT }\n\tcheck_variable = { num_owned_states < ROOT.zin_noris_half_states }\n}`, cost: X.pp, cooldown: X.cooldown,
      effect: list('create_wargoal = {\n\ttype = annex_everything\n\ttarget = FROM\n}', ifc(done('no_god_king_in_the_east'), `add_political_power = ${Math.round(X.pp / 2)}`), 'zin_gourd_lance_tool = yes'), ai: 'base = 2\nmodifier = {\n\tfactor = 0\n\thas_war = yes\n}' });
    add('zin_noris_cat_lamp', { id: 'zin_noris_work_thunder_salt', icon: 'crystal_green', title: 'Work the Thunder Salt', desc: `The star-reader\'s workshop grinds the channels\' white crust with the cone\'s yellow stone for a year.`,
      allowed: nrs, visible: list(opened('work_thunder_salt'), 'NOT = { has_country_flag = zin_noris_thunder_salt_made }'), once: true, days: V.salt_project_days, cost: V.thunder_salt_pp,
      available: 'OR = {\n\thas_country_flag = zin_noris_sulphur_bought\n\thas_country_flag = zin_noris_sulphur_contract\n}',
      effect: tip('zin_noris_thunder_salt_work_tt', `The workshop works for ${V.salt_project_days} days.`), remove: list('set_country_flag = zin_noris_thunder_salt_made', tip('zin_noris_thunder_salt_tt', 'The star-reader has the Thunder Salt.')), ai: 'base = 5' });
    const K = V.keep_salt;
    add('zin_noris_cat_lamp', { id: 'zin_noris_keep_salt', icon: 'mask_veiled', title: 'Keep the Salt Secret', desc: 'The workshops are walled, the apprentices sworn, and the riders\' pots of thunder salt carried by the hall\'s own guard.',
      allowed: nrs, visible: opened('keep_salt'), available: 'NOT = { has_country_flag = zin_noris_salt_shared }\nNOT = { has_country_flag = zin_noris_salt_sold }', cost: K.pp, once: true,
      effect: list('set_country_flag = zin_noris_salt_kept', `army_experience = ${K.xp}`, ifc(done('the_first_thunder_of_the_east'), `army_experience = ${K.xp}`), `add_war_support = ${num(K.war_support)}`), ai: 'base = 3' });
    add('zin_noris_cat_lamp', { id: 'zin_noris_sell_salt', icon: 'coin_chest', title: 'Sell the Salt', desc: 'Every court of the East will pay for the Thunder Salt. Some will use it on the caves of the south.',
      allowed: nrs, visible: opened('sell_salt'), available: 'NOT = { has_country_flag = zin_noris_salt_kept }', once: true,
      effect: list(`add_political_power = ${V.sell_salt_pp}`, ifc(done('the_salt_masters'), `add_political_power = ${Math.round(V.sell_salt_pp / 2)}`), 'set_country_flag = zin_noris_salt_sold', 'set_global_flag = zin_kaar_caves_blasted', tip('zin_noris_sell_salt_tt', 'Someone who bought the salt will blast the caves of the gold heaps.')), ai: 'base = 1' });
    add('zin_noris_cat_lamp', { id: 'zin_noris_share_salt', icon: 'alliance_rings', title: 'Share the Salt with the Diadem', desc: 'The courts of the Diadem learn the Thunder Salt from our salt-masters, and none of them outside it.',
      allowed: nrs, visible: opened('share_salt'), available: 'is_in_faction = yes\nNOT = { has_country_flag = zin_noris_salt_kept }', cost: V.share_salt_pp, once: true,
      effect: list('set_country_flag = zin_noris_salt_shared', blk('every_country', list(blk('limit', 'is_in_faction_with = ROOT\nNOT = { tag = ROOT }'), 'army_experience = 10', 'add_opinion_modifier = { target = ROOT modifier = zin_noris_eighth_well_renewed }'))), ai: 'base = 2' });
  }

  // ---------------------------------------------------------------------------------------------- the Eighth Well (formable)
  add('zin_noris_cat_wells', { id: 'zin_noris_crown_eighth_well', icon: 'two_crowns', title: 'Crown the Eighth Well', desc: 'Ushqaar and Naamis under one oath and one crown: the wells and the harbours.',
    allowed: nrs, visible: opened('crown_eighth_well'), available: 'zin_noris_naamis_ready = yes', once: true,
    effect: list('zin_noris_crown_high_king = yes', `${tagOf('Naamis')} = {\n\tadd_opinion_modifier = { target = ROOT modifier = zin_noris_eighth_well_renewed }\n}`, `ROOT = { puppet = ${tagOf('Naamis')} }`, `set_autonomy = { target = ${tagOf('Naamis')} autonomy_state = zin_autonomy_tributary_hold }`, 'set_country_flag = zin_noris_eighth_well_crowned'), ai: 'base = 10' });

  const modifiers = {
    zin_noris_cisterns: { name: 'The Cisterns Full', art: 'granary', mods: { local_supplies: W.cisterns.supplies } },
    zin_noris_march_manned: { name: 'The March Wells Manned', art: 'pass_fort', mods: Rd.march_wells.mods },
  };
  const order = Object.keys(cats);
  const decisions = order.filter(c => dec[c]).map(c => blk(c, dec[c].map(d => writeDecision(d, loc, sprites)).join('\n'))).join('\n');
  return { categories, decisions, events, modifiers, ids: Object.values(dec).flat().map(d => d.id) };
}
