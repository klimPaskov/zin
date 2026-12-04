// Noris's tree rework: the mechanics the reworked tree drives (docs/plans/noris_rework/plan.md sections 5 and 13;
// restructure_addendum.md of 4 December 2026).
//   the Gourd and the Lance (5.3): a balance of power (lib/rework_bop.mjs), with its two crises and the unjust war;
//   the Oath of the Wells (5.1): every well of the East open, lidded or dry (state flags zin_well_open, zin_well_lidded, zin_well_dry),
//     the Saab-Biir (the war's border wells, state flag zin_noris_saab_biir), and the lid that breaks the oath;
//   the Under-Channels (5.2): Thirst, a state dynamic modifier for the channels cut under a fort;
//   the tree's own helpers (the seats of the hall, the tribes, the neighbours, the league, the Question, the Fifth Age).
//   const m = norisMech(D, ctx)    ctx = { tagOf, places }   ->  { triggers, effects, bop, onActions, events, loc, opinions, modifiers, ideas, ev }
import { blk, list, num, call, takeArgs, writeEvent } from './mech_court_lib.mjs';
import { reworkBop } from './rework_bop.mjs';
import { soldiers } from './manpower.mjs';

export const NS = 'zin_noris_rework';
const ROAD = { salt: 1, gold: 2, rift: 3, lake: 4, sand: 5 };

export function norisMech(D, { tagOf, places }) {
  const loc = {}, triggers = [], effects = [], events = [], ideas = [];
  const NRS = tagOf('Noris'), STA = tagOf('Stabilo'), DRA = tagOf('Drak'), MOS = tagOf('Mostok'), NAA = tagOf('Naamis'), YLK = tagOf('Yaalkhoor');
  const RAK = tagOf('Rakhool'), NUU = tagOf('Nuurkhaar'), OST = tagOf('Ostoroth'), ALR = tagOf('Alerhia'), MIE = tagOf('Miaed'), PLO = tagOf('Plutondo');
  const WOR = tagOf('Worshipdom');
  const realm = k => places.realms[k]?.tag ?? null;
  const fx = (id, comment, ...body) => effects.push(blk(id, list(`# ${comment}`, ...body)));
  const tr = (id, comment, ...body) => triggers.push(blk(id, list(`# ${comment}`, ...body)));
  const tip = (key, text) => { loc[key] = text; return `custom_effect_tooltip = ${key}`; };
  const ev = e => { const w = writeEvent(NS, e, { set: (k, v) => { loc[k] = v; } }); events.push(w.text); return w.id; };
  const accord = v => call('zin_noris_add_accord', { value: v });
  const road = (r, v) => call('zin_east_add_road_influence', { road: ROAD[r], value: v });
  const lean = v => call('zin_east_add_lean', { value: v });
  const ifc = (cond, ...body) => blk('if', list(blk('limit', cond), ...body));
  const exists = t => `country_exists = ${t}`;
  const Wl = D.wells, Ch = D.channels, G = D.gourd;

  // ---------------------------------------------------------------------------------------------- the Gourd and the Lance (5.3)
  const B = reworkBop(G);
  Object.assign(loc, B.loc);
  triggers.push(...B.triggers); effects.push(...B.effects);
  // The Bearers rule the wells (the Gourd Withheld): the hall must answer within a year or the roads suffer; the tribes quarrel (the Lance
  // Unsheathed): the accord bleeds each month until the hall pays. Each crisis fires once while its range holds.
  const bearersEv = ev({ id: 1, title: 'The Bearers Rule the Wells', desc: 'The Gourd-Bearers have turned the gourd upside down at every well of the roads. No caravan waters without their leave, and the caravan-masters ride to Ushqaar to ask who rules the roads.', picture: 'beat_water_court',
    options: [{ key: 'a', text: 'The oath rules the roads.', ai: 60, effect: list(call('zin_east_add_all_roads', { value: G.crisis.bearers_roads }), accord(5)) },
      { key: 'b', text: 'Call the Bearers to the hall.', ai: 40, effect: list('add_political_power = -50', 'zin_gourd_centre_focus_small = yes') }] });
  const quarrelEv = ev({ id: 2, title: 'The Tribes Quarrel', desc: 'The riders of Saab-Raah and Tuuliq have fought over a well of the march, and three keepers have left the hall. Every month the quarrel runs, more riders go home.', picture: 'beat_crowns_houses',
    options: [{ key: 'a', text: 'Pay the blood-price from the treasury.', ai: 60, trigger: `has_political_power > ${G.crisis.quarrel_pay_pp - 1}`, effect: list(`add_political_power = -${G.crisis.quarrel_pay_pp}`, accord(G.crisis.quarrel_pay_accord), 'clr_country_flag = zin_noris_tribes_quarrel') },
      { key: 'b', text: 'Let them settle it themselves.', ai: 40, effect: list('set_country_flag = zin_noris_tribes_quarrel', tip('zin_noris_quarrel_tt', `The Seven Tribes' Accord falls by ${-G.crisis.quarrel_accord_monthly} a month until the quarrel is paid or the hall turns from the lance.`)) }] });
  const unjustEv = ev({ id: 3, title: 'The Gourd Refused', desc: 'The hall has gone to war without the Gourd-Bearers\' leave. At every well the bearers turn the gourd upside down, and the keepers ask what the oath is worth now.', picture: 'beat_water_court',
    options: [{ key: 'a', text: 'The war is just; the gourd will follow.', effect: list(accord(G.crisis.unjust_war_accord), `add_stability = ${num(G.crisis.unjust_war_stability)}`) }] });
  fx('zin_gourd_tick', 'The monthly tick of the Gourd and the Lance: the two crises. Scope: Noris.',
    ifc('zin_gourd_withheld = yes\nNOT = { has_country_flag = zin_noris_bearers_crisis }', 'set_country_flag = zin_noris_bearers_crisis', `country_event = { id = ${bearersEv} }`),
    ifc('NOT = { zin_gourd_withheld = yes }', 'clr_country_flag = zin_noris_bearers_crisis'),
    ifc('zin_gourd_unsheathed = yes\nNOT = { has_country_flag = zin_noris_quarrel_seen }', 'set_country_flag = zin_noris_quarrel_seen', `country_event = { id = ${quarrelEv} }`),
    ifc('NOT = { zin_gourd_unsheathed = yes }', 'clr_country_flag = zin_noris_quarrel_seen', 'clr_country_flag = zin_noris_tribes_quarrel'),
    ifc('has_country_flag = zin_noris_tribes_quarrel\nNOT = { has_country_flag = zin_noris_oath_home }', accord(G.crisis.quarrel_accord_monthly)),
    ifc('has_country_flag = zin_noris_tribes_quarrel\nhas_country_flag = zin_noris_oath_home', accord(G.crisis.quarrel_accord_monthly / 2)));
  // A war declared while the gourd is not filled (Fill the Gourd sets zin_noris_gourd_filled for a year; No Lid Unanswered makes a war
  // over a lid always just).
  fx('zin_gourd_war_declared', 'Noris declares a war: without the gourd filled, the oath is wounded. Scope: Noris (on_declare_war ROOT).',
    ifc('has_power_balance = { id = zin_gourd_and_lance }\nNOT = { has_country_flag = zin_noris_gourd_filled }\nNOT = { AND = { has_country_flag = zin_noris_lids_just FROM = { any_owned_state = { has_state_flag = zin_well_lidded } } } }\nNOT = { has_country_flag = zin_noris_rule_seal }',
      `country_event = { id = ${unjustEv} }`));

  // ---------------------------------------------------------------------------------------------- the Oath of the Wells (5.1)
  tr('zin_noris_is_well', 'A well of the East (state scope): dug wells or a road state of the East or the South Lands.',
    blk('OR', list('zin_is_region_east_lands = yes', 'zin_is_region_south_lands = yes')),
    blk('OR', list('has_state_flag = zin_east_wells', 'zin_is_site_road_salt = yes', 'zin_is_site_road_gold = yes', 'zin_is_site_road_rift = yes', 'zin_is_site_road_lake = yes', 'zin_is_site_road_sand = yes', 'has_state_flag = zin_noris_saab_biir')));
  fx('zin_well_open_here', 'The well of this state is opened (state scope).', 'clr_state_flag = zin_well_lidded', 'clr_state_flag = zin_well_dry', 'set_state_flag = zin_well_open',
    ifc('has_dynamic_modifier = { modifier = zin_noris_well_lidded }', 'remove_dynamic_modifier = { modifier = zin_noris_well_lidded }'),
    ifc('NOT = { has_dynamic_modifier = { modifier = zin_noris_well_open } }', 'add_dynamic_modifier = { modifier = zin_noris_well_open }'));
  fx('zin_well_lid_here', 'The well of this state is lidded by its owner (state scope). A lid set by Noris breaks the oath.',
    'clr_state_flag = zin_well_open', 'set_state_flag = zin_well_lidded',
    ifc('has_dynamic_modifier = { modifier = zin_noris_well_open }', 'remove_dynamic_modifier = { modifier = zin_noris_well_open }'),
    'add_dynamic_modifier = { modifier = zin_noris_well_lidded }',
    ifc(`OWNER = { original_tag = ${NRS} }`, `OWNER = { country_event = { id = ${ev({ id: 4, title: 'The Oath Broken', desc: 'The hall has set a lid on a well of its own. The keepers ride home from Ushqaar one by one, and at every well of the basin the tribes ask whose water it is now.', picture: 'beat_water_court',
      options: [{ key: 'a', text: 'It will be opened when the war is won.', effect: list(accord(Wl.lid_crisis_accord), 'zin_gourd_gourd_focus_jump = yes', `set_country_flag = { flag = zin_noris_oath_broken days = ${Wl.lid_crisis_days} value = 1 }`) }] })} } }`),
    ifc(`NOT = { OWNER = { original_tag = ${NRS} } }\n${exists(NRS)}\n${NRS} = { has_country_flag = zin_noris_lids_just }`, `add_claim_by = ${NRS}`));
  fx('zin_well_dry_here', 'The well of this state goes dry for a year (state scope).', 'clr_state_flag = zin_well_open', `set_state_flag = { flag = zin_well_dry days = ${Wl.dry_days} value = 1 }`,
    ifc('has_dynamic_modifier = { modifier = zin_noris_well_open }', 'remove_dynamic_modifier = { modifier = zin_noris_well_open }'));
  fx('zin_noris_wells_survey', 'The Oath of the Wells: the wells of the East are written down, the Saab-Biir marked, and the lids of bronze that Stabilo and Drak set on the first day found. Scope: Noris.',
    ifc('NOT = { has_global_flag = zin_noris_wells_surveyed }', 'set_global_flag = zin_noris_wells_surveyed',
      blk('every_state', list(blk('limit', `OR = {\n\tAND = {\n\t\tOR = { is_owned_by = ${STA} is_owned_by = ${DRA} is_owned_by = ${MOS} }\n\t\tany_neighbor_state = { is_owned_by = ${NRS} }\n\t}\n\tAND = {\n\t\tis_owned_by = ${NRS}\n\t\tany_neighbor_state = { OR = { is_owned_by = ${STA} is_owned_by = ${DRA} } }\n\t}\n}`), 'set_state_flag = zin_noris_saab_biir')),
      blk('every_state', list(blk('limit', 'zin_noris_is_well = yes\nNOT = { has_state_flag = zin_well_lidded }'), 'zin_well_open_here = yes')),
      blk('every_state', list(blk('limit', `has_state_flag = zin_noris_saab_biir\nOR = { is_owned_by = ${STA} is_owned_by = ${DRA} }`), 'clr_state_flag = zin_well_open', 'set_state_flag = zin_well_lidded',
        ifc('has_dynamic_modifier = { modifier = zin_noris_well_open }', 'remove_dynamic_modifier = { modifier = zin_noris_well_open }'), 'add_dynamic_modifier = { modifier = zin_noris_well_lidded }'))),
    tip('zin_noris_wells_survey_tt', 'Every well of the East is written down as open, lidded or dry. The Saab-Biir, the wells of the march with Stabilo and Drak, are marked, and the lids of bronze set on them found.'));
  fx('zin_noris_open_own_wells', 'Every lidded or dry well Noris owns is opened; the tribes thank the hall. Scope: Noris.',
    blk('every_owned_state', list(blk('limit', 'OR = { has_state_flag = zin_well_lidded has_state_flag = zin_well_dry }'), 'zin_well_open_here = yes', `ROOT = { ${accord(1).replace(/\n/g, ' ')} }`)),
    tip('zin_noris_open_own_wells_tt', 'Every lidded or dry well of ours is opened, and each one opened raises the Seven Tribes\' Accord by 1.'));
  fx('zin_noris_reopen_ruined_wells', 'The Wells after the Lamp: two dry states of ours dig new wells.', 'zin_east_wells_random = yes', 'zin_east_wells_random = yes');
  fx('zin_noris_open_saab_biir', 'The Wells Opened: every lid on the Saab-Biir is broken and its wells opened, whoever holds them. Scope: Noris.',
    blk('every_state', list(blk('limit', 'has_state_flag = zin_noris_saab_biir\nhas_state_flag = zin_well_lidded'), 'zin_well_open_here = yes')),
    tip('zin_noris_open_saab_biir_tt', 'Every lid of the Saab-Biir is broken and its wells opened to every caravan.'));
  fx('zin_noris_open_rift_wells', 'The Rift Wells Kept: every lid on the Rift Road is broken.', blk('every_state', list(blk('limit', 'zin_is_site_road_rift = yes\nOR = { has_state_flag = zin_well_lidded has_state_flag = zin_well_dry }'), 'zin_well_open_here = yes')),
    tip('zin_noris_open_rift_wells_tt', 'Every well of the Rift Road is opened.'));
  fx('zin_noris_lid_claims', 'No Lid Unanswered: a claim on every lidded well of the East that is not ours.', 'set_country_flag = zin_noris_lids_just',
    blk('every_state', list(blk('limit', 'has_state_flag = zin_well_lidded\nNOT = { is_owned_by = ROOT }\nOR = { zin_is_region_east_lands = yes zin_is_region_south_lands = yes }'), 'add_claim_by = ROOT')),
    tip('zin_noris_lid_claims_tt', 'We claim every lidded well of the East that is not ours, and every lid set later.'));
  fx('zin_noris_saab_biir_claims', 'The Bronze Lids: claims on the Saab-Biir that Stabilo and Drak hold.',
    blk('every_state', list(blk('limit', `has_state_flag = zin_noris_saab_biir\nOR = { is_owned_by = ${STA} is_owned_by = ${DRA} }`), 'add_claim_by = ROOT')),
    tip('zin_noris_saab_biir_claims_tt', 'We claim every state of the Saab-Biir that Stabilo and Drak hold.'));
  fx('zin_noris_saab_biir_cores', 'The Saab-Biir Taken: every Saab-Biir state we hold becomes ours.',
    blk('every_owned_state', list(blk('limit', 'has_state_flag = zin_noris_saab_biir\nNOT = { is_core_of = ROOT }'), 'add_core_of = ROOT', 'zin_well_open_here = yes')),
    tip('zin_noris_saab_biir_cores_tt', 'Every state of the Saab-Biir we hold becomes a core, and its well is opened.'));
  fx('zin_noris_axe_wargoals', 'By the Axe: a take-state war goal on Stabilo for each Saab-Biir state it holds (the Aenor court precedent: meta_effect over a state id).',
    'zin_noris_saab_biir_claims = yes', 'set_country_flag = zin_noris_by_the_axe',
    blk('every_state', list(blk('limit', `has_state_flag = zin_noris_saab_biir\nis_owned_by = ${STA}`), 'set_temp_variable = { zin_axe_stake = THIS }',
      `ROOT = {\n\tmeta_effect = {\n\t\ttext = {\n\t\t\tcreate_wargoal = {\n\t\t\t\ttarget = ${STA}\n\t\t\t\ttype = take_state_focus\n\t\t\t\tgenerator = { [STAKE] }\n\t\t\t}\n\t\t}\n\t\tSTAKE = "[?zin_axe_stake|0]"\n\t}\n}`)),
    tip('zin_noris_axe_tt', 'A war goal on every Saab-Biir state Stabilo holds. Breaking a lid needs no gourd while the axe is out.'));
  tr('zin_noris_holds_saab_biir', 'Noris controls every Saab-Biir state of Stabilo\'s and Drak\'s side, or at least three of them.',
    blk('OR', list(`NOT = { any_state = { has_state_flag = zin_noris_saab_biir OR = { is_owned_by = ${STA} is_owned_by = ${DRA} } NOT = { is_controlled_by = ROOT } } }`, 'check_variable = { zin_noris_saab_biir_held > 2 }')),
    'any_state = { has_state_flag = zin_noris_saab_biir is_controlled_by = ROOT }');
  tr('zin_noris_holds_saab_biir_from', 'The event\'s sender (FROM, Noris) holds the Saab-Biir.', 'FROM = { zin_noris_holds_saab_biir = yes }');
  fx('zin_noris_count_saab_biir', 'The count of Saab-Biir states of the other side Noris controls (the monthly tick).', 'set_variable = { zin_noris_saab_biir_held = 0 }',
    blk('every_state', list(blk('limit', `has_state_flag = zin_noris_saab_biir\nis_controlled_by = ROOT\nNOT = { is_core_of = ROOT }`), 'ROOT = { add_to_variable = { zin_noris_saab_biir_held = 1 } }')));
  // The Treaty on the Wells (Stabilo's scope; FROM is Noris): the first-day war ends, the lids are broken and the water-money runs a year.
  fx('zin_noris_treaty_signed', 'Stabilo signs the Treaty on the Wells (Stabilo\'s scope, FROM Noris).', 'zin_first_wars_end_seven_wells = yes',
    `FROM = {\n\tset_country_flag = zin_noris_treaty_kept_open\n\tzin_noris_open_saab_biir = yes\n\t${road('gold', Wl.treaty_road).replace(/\n/g, '\n\t')}\n\tactivate_mission = zin_noris_treaty_kept\n}`,
    'set_country_flag = zin_noris_owes_water_money', `FROM = { country_event = { id = ${ev({ id: 5, title: 'The Treaty Signed', desc: 'Stabilo\'s magistrates have put their seals beside ours. The lids of bronze come off the Saab-Biir, the riders ride home, and for a year Stabilo pays the water-money.', picture: 'beat_water_court', options: [{ key: 'a', text: 'Water belongs to no man.' }] })} days = 1 } }`,
    tip('zin_noris_treaty_signed_tt', 'The War of the Seven Wells ends. Every lid of the Saab-Biir is broken, Ushqaar\'s caravans gain on the Gold Road, and Stabilo owes the water-money for a year.'));
  fx('zin_noris_treaty_refused', 'Stabilo refuses the Treaty (Stabilo\'s scope, FROM Noris): the riders may take the wells by the axe.',
    `FROM = { set_country_flag = zin_noris_treaty_refused ${accord(5).replace(/\n/g, ' ')} }`, tip('zin_noris_treaty_refused_tt', 'Stabilo refuses. The war goes on, and the tribes are angrier for it.'));
  fx('zin_noris_water_money_paid', 'Stabilo pays the water-money (Stabilo\'s scope, FROM Noris).', `add_political_power = -${Wl.open_well.pp}`, `FROM = { add_political_power = ${Wl.open_well.pp} }`, 'clr_country_flag = zin_noris_owes_water_money');
  fx('zin_noris_water_money_refused', 'Stabilo refuses the water-money (Stabilo\'s scope, FROM Noris): a cause for the tribes.', 'clr_country_flag = zin_noris_owes_water_money',
    'every_owned_state = { limit = { has_state_flag = zin_noris_saab_biir } add_claim_by = FROM }', `add_opinion_modifier = { target = FROM modifier = zin_noris_water_money_refused }`);
  fx('zin_noris_seven_wells_peace', 'The Peace of the Seven Wells: if the war still burns, it ends on the wells as they stand.',
    ifc(`has_war_with = ${STA}`, 'zin_first_wars_end_seven_wells = yes'), 'set_country_flag = zin_noris_seven_wells_peace',
    tip('zin_noris_seven_wells_peace_tt', 'The War of the Seven Wells ends where the riders stand.'));
  // The first day's neighbours: Mostok opens the gate (Mostok's scope), Drak leaves Stabilo's war (Drak's scope).
  fx('zin_noris_mostok_rides', 'Mostok opens the Gate of Taqqal to Noris\'s riders (Mostok\'s scope, FROM Noris).', 'give_military_access = FROM', `add_opinion_modifier = { target = FROM modifier = zin_noris_gate_opened }`);
  fx('zin_noris_drak_leaves', 'Drak makes its own peace with Noris (Drak\'s scope, FROM Noris).', ifc('has_war_with = FROM', 'white_peace = FROM'), 'set_country_flag = zin_noris_drak_separate');
  fx('zin_noris_match_mostok', 'A bride from Mostok\'s gate-house.', ifc(exists(MOS), `${MOS} = { ${lean(15).replace(/\n/g, ' ')} add_opinion_modifier = { target = ROOT modifier = zin_noris_match } }`, `add_opinion_modifier = { target = ${MOS} modifier = zin_noris_match }`), 'set_country_flag = zin_noris_match_mostok');
  fx('zin_noris_match_naamis', 'A bride from Naamis\'s harbour-mothers.', ifc(exists(NAA), `${NAA} = { add_opinion_modifier = { target = ROOT modifier = zin_noris_match } }`), 'set_country_flag = zin_noris_match_naamis');

  // ---------------------------------------------------------------------------------------------- the Under-Channels (5.2)
  fx('zin_noris_guard_all_channels', 'Sappers in the Shafts: the channels of every core state are guarded for a year.',
    ifc('has_country_flag = zin_noris_shaft_wardens', blk('every_owned_state', list(blk('limit', 'is_core_of = ROOT\nhas_state_flag = zin_well_open'), `add_dynamic_modifier = { modifier = zin_noris_channel_guarded days = ${Ch.guard.days * 2} }`))),
    blk('else', blk('every_owned_state', list(blk('limit', 'is_core_of = ROOT\nhas_state_flag = zin_well_open'), `add_dynamic_modifier = { modifier = zin_noris_channel_guarded days = ${Ch.guard.days} }`))),
    tip('zin_noris_guard_all_channels_tt', 'The channels of every open well of ours are guarded for a year, two with the Shaft-Wardens: Thirst cannot be laid on them.'));
  fx('zin_noris_march_cisterns', 'The Cisterns of the March: every Saab-Biir state of ours keeps its cisterns full.', blk('every_owned_state', list(blk('limit', 'has_state_flag = zin_noris_saab_biir\nNOT = { has_dynamic_modifier = { modifier = zin_noris_cisterns } }'), 'add_dynamic_modifier = { modifier = zin_noris_cisterns }')),
    tip('zin_noris_march_cisterns_tt', 'Every state of the Saab-Biir we hold keeps its cisterns full for good.'));
  fx('zin_noris_long_channel', 'The Long Channel: from the Rise to Ushqaar.', 'capital_scope = { add_building_construction = { type = infrastructure level = 1 instant_build = yes } }', 'zin_east_wells_random = yes', 'zin_noris_open_own_wells = yes');
  fx('zin_noris_channel_tithe', 'The Channel Tithe: Cut the Channel and Open the Channel cost less.', 'set_country_flag = zin_noris_channel_tithe', tip('zin_noris_channel_tithe_tt', 'Cutting and opening a channel costs 10 less.'));
  fx('zin_noris_thirst_here', 'A channel is cut under this state (state scope): Thirst for 120 days.',
    ifc('NOT = { has_dynamic_modifier = { modifier = zin_noris_channel_guarded } }', `add_dynamic_modifier = { modifier = zin_noris_thirst days = ${Ch.thirst_days} }`, 'zin_well_dry_here = yes'));

  // ---------------------------------------------------------------------------------------------- the hall, the tribes and the seats
  for (const [id, who] of [['khadiq', 'Khadiq the treasurer'], ['melud', 'Melud the elder'], ['alodar', 'Alodar Kersi the caravan broker'], ['nurqas', 'Nurqas the star-reader']])
    fx(`zin_noris_seat_${id}`, `${who} takes a seat in the hall (an advisor).`, ifc(`NOT = { has_character = zin_noris_${id} }`, `recruit_character = zin_noris_${id}`), `activate_advisor = zin_noris_${id}`);
  fx('zin_noris_honour_tumo_now', 'Riders of the Sand: Tumo Furan leads the riders (the Rider-General; recruited if he is not).', ifc('NOT = { has_character = zin_noris_tumo }', 'recruit_character = zin_noris_tumo'), 'set_country_flag = zin_noris_tumo_leads');
  loc.zin_noris_ear_name = 'The Well-Keepers\' Ear';
  fx('zin_noris_found_ear', 'A Lie Goes North: the Well-Keepers\' Ear is founded.', ifc('NOT = { has_intelligence_agency = yes }', 'create_intelligence_agency = { name = zin_noris_ear_name icon = GFX_zin_agency_logo_men_hands }'), 'set_country_flag = zin_noris_ear');
  fx('zin_noris_accord_floor', 'The accord is raised to at least zin_arg_value.', takeArgs('value'), ifc('check_variable = { zin_noris_clan_accord < zin_value }', 'set_variable = { zin_noris_clan_accord = zin_value }'),
    tip('zin_noris_accord_floor_tt', 'The Seven Tribes\' Accord rises to at least 70.'));
  fx('zin_noris_name_heir_by_balance', 'The Keepers Renewed: the side the hall leans to names the heir.', ifc('zin_gourd_gourd = yes', 'set_country_flag = zin_noris_heir_oath'), blk('else_if', list(blk('limit', 'zin_gourd_lance = yes'), 'set_country_flag = zin_noris_heir_rider')), blk('else', 'set_country_flag = zin_noris_heir_moot'));
  const tribes = {
    ushqaar: ['The Hall\'s Own Tribe', 'capital_scope = { add_building_construction = { type = infrastructure level = 1 instant_build = yes } }', 'The roads of Ushqaar are paved.'],
    qadim: ['The Channel-Diggers', 'set_country_flag = zin_noris_qadim_heard', 'Qadim\'s diggers serve the hall: cutting and opening a channel costs 10 less.'],
    saabraah: ['The Riders of the March', `add_manpower = ${soldiers(2000)}\narmy_experience = 10`, 'The riders of the march join the hall\'s companies.'],
    tuuliq: ['The Night-Watch of the Red Sand', 'add_equipment_to_stockpile = { type = zin_mounts_equipment amount = 200 }', 'Tuuliq sends 200 camels.'],
    khazzaan: ['The Traders', road('salt', 5), 'Khazzaan\'s traders ride the Salt Road for the hall.'],
    biirnahal: ['The Oasis-Keepers', 'zin_east_wells_random = yes', 'Biir-Nahal digs wells in a dry southern state of ours.'],
    dhuraq: ['The Indigo-Dyers', 'add_political_power = 75', 'Dhuraq\'s indigo fills the treasury.'],
  };
  for (const [id, [name, body, text]] of Object.entries(tribes)) fx(`zin_noris_tribe_${id}_heard`, `${name}: the tribe's grievance granted.`, body, tip(`zin_noris_tribe_${id}_tt`, text));
  fx('zin_noris_raise_tribe_host', 'The Tribes Ride as One: the seven tribes\' host (two camel divisions).', 'zin_noris_raise_camels = yes', 'zin_noris_raise_camels = yes');

  // ---------------------------------------------------------------------------------------------- roads, neighbours and oases
  fx('zin_noris_naamis_harbour_access', 'The Harbours of Naamis: Naamis opens its harbours to our ships.', ifc(`${exists(NAA)}\n${NAA} = { NOT = { has_war_with = ROOT } }`, `${NAA} = { give_military_access = ROOT }`, 'set_country_flag = zin_noris_naamis_harbours'));
  fx('zin_noris_build_caravanserais', 'The Caravanserais: walled inns on two road states of ours.',
    blk('random_owned_state', list(blk('limit', 'OR = { zin_is_site_road_salt = yes zin_is_site_road_sand = yes zin_is_site_road_gold = yes zin_is_site_road_rift = yes }\nfree_building_slots = { building = industrial_complex size > 0 include_locked = no }'), 'add_building_construction = { type = industrial_complex level = 1 instant_build = yes }')),
    blk('random_owned_state', list(blk('limit', 'OR = { zin_is_site_road_salt = yes zin_is_site_road_sand = yes zin_is_site_road_gold = yes zin_is_site_road_rift = yes }'), 'add_building_construction = { type = infrastructure level = 1 instant_build = yes }')),
    tip('zin_noris_caravanserais_tt', 'A road state of ours gains a workshop yard and another its roads.'));
  fx('zin_noris_road_wardens', 'The Road Wardens: every road we hold a charter on gains.', 'add_to_variable = { zin_east_caravan_bonus = 0.25 }', call('zin_east_add_all_roads', { value: 5 }));
  fx('zin_noris_road_moot', 'The Moot of the Roads: every court that uses our roads leans to us.',
    blk('every_country', list(blk('limit', 'has_variable = zin_east_lean\nNOT = { tag = ROOT }\nNOT = { has_war_with = ROOT }'), lean(5))), 'add_political_power = 100',
    tip('zin_noris_road_moot_tt', 'Every eastern court not at war with us leans 5 more toward Ushqaar.'));
  fx('zin_noris_lake_road_shared', 'Down the Lake Road shared (Ostoroth\'s scope, FROM Noris).', 'add_opinion_modifier = { target = FROM modifier = zin_noris_lake_shared }', 'reverse_add_opinion_modifier = { target = FROM modifier = zin_noris_lake_shared }', `FROM = { ${road('lake', 15).replace(/\n/g, ' ')} }`);
  fx('zin_noris_lake_road_contested', 'Down the Lake Road contested (Ostoroth\'s scope, FROM Noris).', 'add_opinion_modifier = { target = FROM modifier = zin_noris_lids_remembered }', `FROM = { ${road('lake', 5).replace(/\n/g, ' ')} ${call('zin_east_add_rivalry', { value: 5 }).replace(/\n/g, ' ')} }`);
  fx('zin_noris_ostoroth_defiant', 'Ostoroth defies Ushqaar over the wells (either scope).', ifc(exists(OST), `${OST} = { add_opinion_modifier = { target = ${NRS} modifier = zin_noris_lids_remembered } }`, `${NRS} = { add_opinion_modifier = { target = ${OST} modifier = zin_noris_lids_remembered } }`));
  fx('zin_noris_opinion_from_ostoroth', 'The Saraun mollified.', ifc(exists(OST), `${OST} = { add_opinion_modifier = { target = ${NRS} modifier = zin_noris_lake_shared } }`));
  fx('zin_noris_opinion_from', 'Ostoroth calls its surveyors home (Ostoroth\'s scope, FROM Noris).', 'add_opinion_modifier = { target = FROM modifier = zin_noris_lake_shared }');
  fx('zin_noris_ostoroth_lids_returned', 'The iron lids of old returned (Ostoroth\'s scope, FROM Noris).', 'add_opinion_modifier = { target = FROM modifier = zin_noris_lake_shared }', `FROM = { ${accord(10).replace(/\n/g, ' ')} }`);
  fx('zin_noris_bitterwells_shown', 'The keepers of the Turns show our diggers the sweet cistern (Yaalkhoor\'s scope, FROM Noris).', `FROM = { zin_east_wells_random = yes }`, lean(10));
  fx('zin_noris_turns_way_sold', 'The way through the Turns sold (Yaalkhoor\'s scope, FROM Noris).', 'give_military_access = FROM', `FROM = { set_country_flag = zin_noris_turns_way add_political_power = -${D.sands.turns_way.pp} }`);
  fx('zin_noris_turns_swear_offer', 'The keepers of the Turns will swear to the oath (Yaalkhoor\'s scope, FROM Noris).', 'FROM = { set_country_flag = zin_noris_turns_sworn_offer }', lean(15));
  fx('zin_noris_yaalkhoor_tributary', 'The Turns Sworn: Yaalkhoor a tributary under the riders\' saddle.',
    ifc(`${exists(YLK)}\n${YLK} = { is_subject = no NOT = { has_war_with = ROOT } }`, `puppet = ${YLK}`, `set_autonomy = { target = ${YLK} autonomy_state = zin_autonomy_tributary_hold }`),
    tip('zin_noris_yaalkhoor_tributary_tt', 'Yaalkhoor swears to the oath and pays its tribute in sweet water.'));
  fx('zin_noris_night_passage_named', 'Rakhool names the price of passage (Rakhool\'s scope, FROM Noris).', 'FROM = { set_country_flag = zin_noris_night_price_named }', lean(5));
  fx('zin_noris_lava_path_sold', 'A family of the cone sells its path (Nuurkhaar\'s scope, FROM Noris).', 'give_military_access = FROM', `FROM = { set_country_flag = zin_noris_sulphur_contract }`);
  fx('zin_noris_neighbours_bound', 'The Neighbours Bound: no army crosses the basin\'s ways without our leave.',
    ...[YLK, RAK, NUU].map(t => ifc(`${exists(t)}\n${t} = { NOT = { has_war_with = ROOT } }`, `${t} = { add_opinion_modifier = { target = ROOT modifier = zin_noris_neighbour_bound } }`, `${t} = { give_military_access = ROOT }`)),
    'set_country_flag = zin_noris_neighbours_bound', tip('zin_noris_neighbours_bound_tt', 'Yaalkhoor, Rakhool and Nuurkhaar open their ways to our armies and to no one else\'s with ease.'));
  fx('zin_noris_oases_grazing', 'The Drovers Return: two dry southern states of ours gain wells.', 'zin_east_wells_random = yes', 'zin_east_wells_random = yes');
  fx('zin_noris_core_old_oases', 'The Oasis Charters: every oasis chartered five years ago becomes a core.',
    blk('every_owned_state', list(blk('limit', `OR = {\n\thas_state_flag = { flag = zin_noris_oasis_chartered days > ${D.sands.charter_oasis.core_years * 365} }\n\tAND = {\n\t\tROOT = { has_completed_focus = zin_noris_the_garden_in_the_sands }\n\t\thas_state_flag = { flag = zin_noris_oasis_chartered days > ${Math.round(D.sands.charter_oasis.core_years * 365 / 2)} }\n\t}\n}\nNOT = { is_core_of = ROOT }`), 'add_core_of = ROOT')),
    tip('zin_noris_core_old_oases_tt', 'Every oasis chartered at least five years ago becomes a core. Later charters become cores when they come of age.'));
  fx('zin_noris_settle_baarzuun', 'Baarzuun: the deep sand behind the Rise gains wells and is ours.',
    blk('every_owned_state', list(blk('limit', 'zin_is_region_south_lands = yes\nNOT = { has_state_flag = zin_east_wells }'), 'zin_east_dig_wells_in = yes', 'set_state_flag = zin_noris_oasis_chartered')),
    tip('zin_noris_settle_baarzuun_tt', 'Every dry state of ours in the South Lands digs wells and is chartered as an oasis.'));
  fx('zin_noris_garden_states', 'A Garden in the Sands: every chartered oasis grows.', blk('every_owned_state', list(blk('limit', 'has_state_flag = zin_noris_oasis_chartered'), 'add_building_construction = { type = infrastructure level = 1 instant_build = yes }')));

  // ---------------------------------------------------------------------------------------------- the Eighth Well and the courts
  fx('zin_noris_naamis_rejoins', 'Naamis returns to the Eighth Well (Naamis\'s scope, FROM Noris).', 'set_country_flag = zin_noris_naamis_returned', lean(20),
    ifc('FROM = { is_faction_leader = yes }\nis_in_faction = no', 'FROM = { add_to_faction = PREV }'), 'add_opinion_modifier = { target = FROM modifier = zin_noris_eighth_well_renewed }', 'reverse_add_opinion_modifier = { target = FROM modifier = zin_noris_eighth_well_renewed }');
  fx('zin_noris_naamis_stays_out', 'Naamis stays out of the Eighth Well (Naamis\'s scope).', lean(-5));
  tr('zin_noris_naamis_ready', 'Naamis can be crowned with us: in our league, its opinion of us 75 or more, and the harbour-mothers\' oath five years old.',
    exists(NAA), `${NAA} = { is_in_faction_with = ROOT has_opinion = { target = ROOT value > 74 } }`, 'has_country_flag = { flag = zin_noris_harbour_oath days > 1825 }');
  fx('zin_noris_league_closed', 'A League of Seven Wells: the league takes only the basin\'s courts.', 'set_country_flag = zin_noris_league_closed', tip('zin_noris_league_closed_tt', 'Only courts of the South Lands may be invited into the Eighth Well.'));
  fx('zin_noris_league_goal_wells', 'The Eighth Well\'s goal: the wells opened across the East.', ifc('is_faction_leader = yes', 'add_faction_goal = zin_noris_faction_goal_wells_open'), 'set_country_flag = zin_noris_goal_wells');
  fx('zin_noris_alerhia_sworn', 'Alerhia swears the treaty of the wells (Alerhia\'s scope, FROM Noris).', lean(20), 'diplomatic_relation = { country = FROM relation = non_aggression_pact active = yes }');
  fx('zin_noris_miaed_passes', 'Miaed grants passage (Miaed\'s scope, FROM Noris).', 'give_military_access = FROM', `FROM = { ${road('salt', 5).replace(/\n/g, ' ')} }`, lean(10));
  fx('zin_noris_granary_match', 'The Granary Match (Plutondo\'s scope, FROM Noris): Plutondo stays out of the Ox.', lean(25), 'set_country_flag = zin_noris_granary_match', 'add_opinion_modifier = { target = FROM modifier = zin_noris_match }');
  fx('zin_noris_road_coalition', 'The Coalition of the Roads: every court Stabilo taxed that leans to us joins our war.',
    blk('every_country', list(blk('limit', `has_variable = zin_east_lean\ncheck_variable = { zin_east_lean > 39 }\nNOT = { tag = ROOT }\nNOT = { has_war_with = ROOT }\nNOT = { is_in_faction_with = ${STA} }`), `add_to_war = { targeted_alliance = ROOT enemy = ${STA} }`)),
    tip('zin_noris_road_coalition_tt', 'Every eastern court leaning 40 or more toward us joins our war on Stabilo.'));

  // ---------------------------------------------------------------------------------------------- riders and temples
  fx('zin_noris_found_saddlers', 'The Camel Corps: the Saddlers of Ushqaar open (the workshop of data/institutions_craft.json).', 'set_country_flag = zin_noris_open_saddlers', tip('zin_noris_found_saddlers_tt', 'The workshop The Saddlers of Ushqaar opens.'));
  fx('zin_noris_saddlers_grow', 'The Saddlers of Ushqaar take the hall\'s orders.', 'add_equipment_to_stockpile = { type = zin_mounts_equipment amount = 300 }', 'army_experience = 10');
  fx('zin_noris_host_musters', 'The Host of Noris: a year of doubled musters.', 'set_country_flag = { flag = zin_noris_host_mustered days = 365 value = 1 }');
  fx('zin_noris_debtors_counted', 'The Debtors Counted: the courts the temples bound lean toward the one who knows it.',
    blk('every_country', list(blk('limit', 'has_variable = zin_east_lean\nNOT = { tag = ROOT }\nhas_country_flag = zin_east_pledged'), lean(-10))), 'set_country_flag = zin_noris_debtors_known',
    tip('zin_noris_debtors_counted_tt', 'Every eastern court the temples bound leans 10 away from the King of the East\'s friends; Ushqaar knows their price.'));
  fx('zin_noris_repay_temples', 'The Wells Owe No Temple: the temples\' gold paid back.', 'add_political_power = -100', call('zin_afrit_add_footholds', { value: -1 }), 'set_country_flag = zin_noris_temples_repaid');

  // ---------------------------------------------------------------------------------------------- the Question and the Fifth Age
  fx('zin_noris_become_satrap', 'Satrap of the Sands: the King grants claims on the refusers\' wells.', 'set_country_flag = zin_noris_satrap',
    blk('every_state', list(blk('limit', 'has_state_flag = zin_east_wells\nOWNER = { has_country_flag = zin_afrit_refused_east NOT = { tag = ROOT } }'), 'add_claim_by = ROOT')),
    tip('zin_noris_become_satrap_tt', 'The Well-Keeper is the King\'s satrap of the sands, with claims on every well of the courts that refused him.'));
  fx('zin_noris_claim_road_states', 'Claim Every Road: claims on the road states held by Stabilo\'s side.',
    blk('every_state', list(blk('limit', `OR = { zin_is_site_road_salt = yes zin_is_site_road_gold = yes zin_is_site_road_rift = yes zin_is_site_road_lake = yes zin_is_site_road_sand = yes }\nOWNER = { OR = { tag = ${STA} is_in_faction_with = ${STA} } }`), 'add_claim_by = ROOT')));
  fx('zin_noris_crown_high_king', 'The Crown of the High King: the title.', 'set_country_flag = zin_noris_high_king');
  tr('zin_noris_third_of_east', 'Noris and its subjects control a third of the East Lands\' states.', 'check_variable = { zin_noris_east_share > 32 }');
  tr('zin_noris_half_of_east', 'Noris and its subjects control half the East Lands\' states.', 'check_variable = { zin_noris_east_share > 49 }');
  fx('zin_noris_count_east', 'The share of the East Lands Noris and its subjects control (percent; the monthly tick).', 'set_temp_variable = { zin_east_all = 0 }', 'set_temp_variable = { zin_east_ours = 0 }',
    blk('every_state', list(blk('limit', 'zin_is_region_east_lands = yes'), 'add_to_temp_variable = { zin_east_all = 1 }', ifc('CONTROLLER = { OR = { tag = ROOT is_subject_of = ROOT } }', 'add_to_temp_variable = { zin_east_ours = 1 }'))),
    'set_variable = { zin_noris_east_share = zin_east_ours }', 'multiply_variable = { zin_noris_east_share = 100 }', ifc('check_variable = { zin_east_all > 0 }', 'divide_variable = { zin_noris_east_share = zin_east_all }'));
  fx('zin_noris_half_the_east', 'Half the East: protection for the courts that lean to us, claims on those that do not.',
    blk('every_country', list(blk('limit', `has_variable = zin_east_lean\nNOT = { tag = ROOT }\nis_subject = no\nany_owned_state = { zin_is_region_east_lands = yes }\nNOT = { is_in_faction_with = ROOT }`),
      ifc('check_variable = { zin_east_lean > 49 }', 'ROOT = { give_guarantee = PREV }'), blk('else', 'every_owned_state = { limit = { zin_is_region_east_lands = yes } add_claim_by = ROOT }'))),
    tip('zin_noris_half_the_east_tt', 'Every eastern court leaning 50 or more toward us is guaranteed; every other court\'s eastern states are claimed.'));
  fx('zin_noris_one_king', 'One King in the East: the crown, and the East\'s unity declared.', 'set_country_flag = zin_noris_one_king', ifc('NOT = { has_global_flag = zin_east_united }', 'zin_east_declare_united = yes'));
  fx('zin_noris_shelter_knelt', 'The Knelt Courts: every knelt court that has broken away is offered our protection.',
    blk('every_country', list(blk('limit', 'has_country_flag = zin_afrit_eastern_client\nis_subject = no\nNOT = { has_war_with = ROOT }'), 'country_event = { id = zin_noris_rework.20 }')));
  fx('zin_noris_reward_refusers', 'The Refusers\' Reward: every refuser leans to us and is guaranteed.', blk('every_country', list(blk('limit', 'has_country_flag = zin_afrit_refused_east\nNOT = { tag = ROOT }\nNOT = { has_war_with = ROOT }'), lean(10), 'ROOT = { give_guarantee = PREV }')), 'add_political_power = -50');
  fx('zin_noris_refusers_goal', 'The Lamp\'s Eastern War: the refusers\' faction goal.', ifc('is_faction_leader = yes', 'add_faction_goal = zin_noris_faction_goal_wells_open'), 'set_country_flag = zin_noris_last_stand');
  fx('zin_noris_guarantee_refusers', 'The Refusers\' Last Stand: every refuser guaranteed.', blk('every_country', list(blk('limit', 'has_country_flag = zin_afrit_refused_east\nNOT = { tag = ROOT }'), 'ROOT = { give_guarantee = PREV }')));
  fx('zin_noris_break_free', 'Break Free of the Governor: a war of freedom from the overlord.', ifc('is_subject = yes', 'OVERLORD = { set_autonomy = { target = ROOT autonomy_state = autonomy_free } }'), 'set_country_flag = zin_noris_free_again');
  fx('zin_noris_crowned_by_governors', 'The governors crown the Well-Keeper the Kingdom\'s heir in the East.', ifc('is_subject = yes', 'OVERLORD = { end_puppet = ROOT }'), 'set_country_flag = zin_noris_eastern_crown');
  fx('zin_noris_seal_dead_well', 'The poisoned well sealed with stone.', blk('random_owned_state', list(blk('limit', 'has_state_flag = zin_well_open'), 'zin_well_dry_here = yes')));
  fx('zin_noris_raise_camels', 'One camel division of the tribes (the template is made on first use).',
    ifc('NOT = { has_template = "Camel Riders of the Tribes" }', blk('division_template', list('name = "Camel Riders of the Tribes"', 'division_names_group = ZIN_HOSTS_NORIS_RIDERS', blk('regiments', 'zin_men_cavalry = { x = 0 y = 0 }\nzin_men_cavalry = { x = 0 y = 1 }\nzin_men_cavalry = { x = 1 y = 0 }')))),
    'capital_scope = {\n\tcreate_unit = {\n\t\tdivision = "name = \\"Camel Riders of the Tribes\\" division_template = \\"Camel Riders of the Tribes\\" start_experience_factor = 0.2 start_equipment_factor = 1"\n\t\towner = ROOT\n\t\tcount = 1\n\t}\n}');
  fx('zin_noris_raise_indigo_guard', 'The Indigo Guard: the Well-Keeper\'s guard, two divisions under Zarim ben Qasud.',
    ifc('NOT = { has_template = "The Indigo Guard" }', blk('division_template', list('name = "The Indigo Guard"', 'division_names_group = ZIN_HOSTS_NORIS_RIDERS', blk('regiments', 'zin_men_cavalry = { x = 0 y = 0 }\nzin_men_cavalry = { x = 0 y = 1 }\nzin_men_infantry = { x = 1 y = 0 }\nzin_men_infantry = { x = 1 y = 1 }')))),
    'capital_scope = {\n\tcreate_unit = {\n\t\tdivision = "name = \\"The Indigo Guard\\" division_template = \\"The Indigo Guard\\" start_experience_factor = 0.4 start_equipment_factor = 1"\n\t\towner = ROOT\n\t\tcount = 2\n\t}\n}',
    ifc('NOT = { has_character = zin_noris_zarim }', 'recruit_character = zin_noris_zarim'));

  // The pending realms' helpers: written once roster v2 gives each its tag (data/noris_places.json).
  const RKD = realm('rakhud'), SHR = realm('shaarud');
  if (RKD) {
    fx('zin_noris_rakhud_chooses_noris', 'Rakhud\'s guides lead Noris\'s armies (Rakhud\'s scope, FROM Noris).', 'give_military_access = FROM', 'FROM = { set_country_flag = zin_noris_rakhud_guides }');
    fx('zin_noris_rakhud_red_well', 'The Red Well sworn (Rakhud\'s scope, FROM Noris).', lean(20), 'set_country_flag = zin_noris_red_well_sworn');
    fx('zin_noris_rakhud_neutral', 'Guides of both sides (Rakhud\'s scope, FROM Noris).', lean(10));
    fx('zin_noris_rakhud_protected', 'The Red Well shelters under Ushqaar (Rakhud\'s scope, FROM Noris).', 'FROM = { puppet = PREV }');
    fx('zin_noris_rakhud_guaranteed', 'The Red Well free, with our guarantee (Rakhud\'s scope, FROM Noris).', 'FROM = { give_guarantee = PREV }');
  }
  if (SHR) {
    fx('zin_noris_shaarud_cuts_melt', 'Shaarud cuts the melt to Stabilo\'s wells (Shaarud\'s scope, FROM Noris).', `FROM = { add_political_power = -300 }`, `random_state = { limit = { has_state_flag = zin_noris_saab_biir is_owned_by = ${STA} } zin_well_dry_here = yes }`, `random_state = { limit = { has_state_flag = zin_noris_saab_biir is_owned_by = ${STA} has_state_flag = zin_well_lidded } zin_well_dry_here = yes }`);
    fx('zin_noris_shaarud_renewed', 'The ice-keepers\' friendship renewed (Shaarud\'s scope, FROM Noris).', lean(15));
    fx('zin_noris_sheds_built', 'The sheds built (Shaarud\'s scope, FROM Noris).', 'FROM = { add_political_power = -50 }', 'set_country_flag = zin_noris_sheds');
    fx('zin_noris_ice_trade_stopped', 'The ice trade to the Saraun stopped (Shaarud\'s scope, FROM Noris).', lean(10), `add_opinion_modifier = { target = ${OST} modifier = zin_noris_lids_remembered }`);
    fx('zin_noris_last_snow_noris', 'The last snow goes to Ushqaar (Shaarud\'s scope, FROM Noris).', 'FROM = { zin_noris_open_own_wells = yes }');
  }

  // ---------------------------------------------------------------------------------------------- the Fifth Age band and the monthly tick
  tr('zin_noris_fifth_age_open', 'The Fifth Age has begun for Noris\'s tree.', blk('OR', list('has_global_flag = zin_ending_lost_cause',
    'has_global_flag = zin_ending_children_of_volgan', 'has_global_flag = zin_ending_ashen_throne', 'date > 1760.3.1')));
  fx('zin_noris_band_refresh', 'The layout refresh of the Fifth Age band, once, the month it opens. Scope: Noris.',
    ifc('zin_noris_fifth_age_open = yes\nNOT = { has_country_flag = zin_noris_band_seen }', 'set_country_flag = zin_noris_band_seen', 'mark_focus_tree_layout_dirty = yes'));
  fx('zin_noris_rework_monthly', 'The monthly tick of Noris\'s rework: the Gourd\'s crises, the wells, the Saab-Biir, the East\'s share, the band.',
    'zin_gourd_tick = yes', ifc('has_country_flag = zin_noris_scorched_wells', blk('every_owned_state', list(blk('limit', 'has_state_flag = zin_well_open\nNOT = { is_controlled_by = ROOT }\nCONTROLLER = { has_war_with = ROOT }'), 'zin_well_dry_here = yes'))), 'zin_noris_count_saab_biir = yes', 'zin_noris_count_east = yes', 'zin_noris_band_refresh = yes',
    // half our states (Take a Governorate's limit) and the chartered oases that come of age
    ifc('has_country_flag = zin_noris_channels_hidden', blk('every_owned_state', list(blk('limit', 'is_controlled_by = ROOT\nhas_state_flag = zin_well_dry\nNOT = { has_dynamic_modifier = { modifier = zin_noris_thirst } }'), 'zin_well_open_here = yes'))),
    'set_variable = { zin_noris_half_states = num_owned_states }', 'divide_variable = { zin_noris_half_states = 2 }',
    ifc('has_country_flag = zin_noris_oasis_cores', blk('hidden_effect', blk('every_owned_state', list(blk('limit', `OR = {\n\thas_state_flag = { flag = zin_noris_oasis_chartered days > ${D.sands.charter_oasis.core_years * 365} }\n\tAND = {\n\t\tROOT = { has_completed_focus = zin_noris_the_garden_in_the_sands }\n\t\thas_state_flag = { flag = zin_noris_oasis_chartered days > ${Math.round(D.sands.charter_oasis.core_years * 365 / 2)} }\n\t}\n}\nNOT = { is_core_of = ROOT }`), 'add_core_of = ROOT')))),
    // a lidded well Noris controls is opened at once (the Oath), and the tribes thank the hall
    blk('every_controlled_state', list(blk('limit', `has_state_flag = zin_well_lidded\nNOT = { has_country_flag = zin_noris_oath_broken }\nOR = { is_owned_by = ROOT has_state_flag = zin_noris_saab_biir }`), 'zin_well_open_here = yes', `ROOT = { ${accord(Wl.taken_accord).replace(/\n/g, ' ')} }`)));
  const onActions = blk('on_actions', list(
    blk(`on_monthly_${NRS}`, blk('effect', 'zin_noris_rework_monthly = yes')),
    blk('on_declare_war', blk('effect', ifc(`original_tag = ${NRS}`, 'zin_gourd_war_declared = yes')))));
  const opinions = {
    zin_noris_water_money_refused: { value: -25, decay: 0.5, name: 'Refused the Water-Money' },
    zin_noris_gate_opened: { value: 20, decay: 0.25, name: 'Opened the Gate of Taqqal' },
    zin_noris_match: { value: 20, decay: 0.1, name: 'A Match of Houses' },
    zin_noris_lake_shared: { value: 25, decay: 0.25, name: 'The Lake Road Shared' },
    zin_noris_lids_remembered: { value: -20, decay: 0.25, name: 'The Lids Remembered' },
    zin_noris_neighbour_bound: { value: 20, decay: 0, name: 'Bound to Ushqaar' },
    zin_noris_eighth_well_renewed: { value: 20, decay: 0.25, name: 'The Eighth Well Renewed' },
  };
  for (const [k, o] of Object.entries(opinions)) loc[k] = o.name;
  const modifiers = {
    zin_noris_well_open: { name: 'An Open Well', art: 'rune_stone', mods: { local_supplies: Wl.open_supplies } },
    zin_noris_well_lidded: { name: 'A Lidded Well', art: 'chain_broken', mods: { local_supplies: -Wl.lidded_supplies } },
    zin_noris_thirst: { name: 'Thirst', art: 'ember_desert', mods: Ch.thirst },
    zin_noris_channel_guarded: { name: 'The Channels Guarded', art: 'canal_lock', mods: Ch.guarded },
  };
  for (const [k, m] of Object.entries(modifiers)) loc[k] = m.name;
  // Shelter (Fifth Age I): a knelt court that broke away hears Ushqaar's offer (its scope, FROM Noris).
  ev({ id: 20, title: 'Shelter under the Diadem', desc: 'Ushqaar offers us its protection under the Upturned Diadem, now that the King who made us kneel is gone.', picture: 'concord_council',
    options: [{ key: 'a', text: 'Take the protection.', ai: 60, effect: 'FROM = { puppet = PREV }' }, { key: 'b', text: 'We stand free.', ai: 40 }] });
  return { triggers, effects, bop: B.bop, onActions, events, loc, opinions, modifiers, ideas, ev };
}
