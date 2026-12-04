// Goblins: the Warrens Below (docs/specs/04_mechanics/peoples/goblins.md). Warrens are dug under the realm's own and the neighbours' states;
// a tunnelled state can be raided from below, undermined and risen into; the brood spills out as settlers, seepers and hired bands.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';
import { soldiers } from '../../lib/manpower.mjs';

export default function goblins() {
  const p = new People('goblins', { name: 'the goblin warrens', spec: 'docs/specs/04_mechanics/peoples/goblins.md' });
  p.const({ brood_start: 50, brood_month: 4, dig: 20, spill_brood: -20, hire_brood: -20, hire_pp: 50, hire_arms: 200, seep_resist: 10, warren_own_month: 2, bw_brood: -10 });
  const brood = p.value({ id: 'brood', name: 'The Brood', icon: 'goblin_raiders', start: 'brood_start', centre: 50,
    desc: 'How full the warrens are. A full warren gives the realm many hands and little peace, and at a hundred it spills.',
    mods: { recruitable_population_factor: 0.003, stability_factor: -0.002 },
    tiers: [{ at: 100, up: 'activate_mission = zin_pp_goblins_spill' }] });
  const warren = p.stateValue({ id: 'warren', name: 'Goblin Warrens', icon: 'mine_cart', flagAt: [40, 70],
    desc: 'Tunnels run under this land. Where the goblins hold it, they find shelter and stores below; where others hold it, the goblins can come up anywhere.',
    mods: { local_supplies: 0.005 } });

  p.category({ title: 'The Warrens Below', icon: 'mine_cart',
    desc: 'The brood stands at [?zin_pp_goblins_brood|0] of a hundred and grows every month; at a hundred it spills out of the warrens whether we send it or not. The tunnels run under our own land and on under the neighbours\'. From forty deep under a neighbour\'s state we can raid it from below, from seventy we can undermine it and rise out of the ground.' });

  // ---- the pulse: the brood grows, the realm's own warrens deepen, the seeped states fester
  p.pulse(callv(brood.add, p.c('brood_month')),
    'every_owned_state = {', ifb(lt(warren.var, 100), callv(warren.add, p.c('warren_own_month'))), '}',
    'every_owned_state = {', 'limit = { has_state_flag = zin_pp_goblins_seeped }', 'clr_state_flag = zin_pp_goblins_seeped', '}');

  const nbrState = (extra = []) => ['FROM = {', 'zin_state_has_owner = yes', ...extra, 'OWNER = {', 'zin_pp_fair_target = yes', 'NOT = { tag = ROOT }', 'NOT = { is_in_faction_with = ROOT }', 'NOT = { is_subject_of = ROOT }', '}', '}'].join('\n');
  p.decision({ id: 'dig', icon: 'mine_cart', title: 'Dig Outward', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'Send the diggers on under the border. The neighbours will hear nothing until the day the floor gives way.',
    rootTrigger: 'has_country_flag = zin_folk_goblins\nhas_capitulated = no', target: nbrState([lt(warren.var, 100)]), cost: 25, cooldown: 30,
    effect: [tip('zin_pp_goblins_dig_tt'), hidden('FROM = {', callv(warren.add, p.c('dig')), 'if = {', `limit = { zin_state_has_owner = yes OWNER = { OR = { has_country_flag = zin_folk_dwarves has_country_flag = zin_folk_gnomes } } }`,
      'OWNER = { save_event_target_as = zin_pp_finder }', '}', '}', 'if = { limit = { has_event_target = zin_pp_finder } save_event_target_as = zin_pp_digger FROM = { save_event_target_as = zin_pp_state } event_target:zin_pp_finder = { country_event = { id = zin_pp_goblins.10 days = 7 } } }')].join('\n'),
    ai: ['base = 0', `modifier = {\nadd = 10\n${ge(brood.var, 40)}\n}`, 'modifier = {\nadd = 5\nzin_behaviour_is_raider = yes\n}'].join('\n') });
  p.text({ zin_pp_goblins_dig_tt: 'The warrens under [From.GetName] deepen by 20. A realm of the deep folk may find the tunnel.' });

  p.decision({ id: 'raid_below', icon: 'goblin_raiders', title: 'Raid from Below', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'Come up through the cellars of the stores and go back down with what they held. No border is crossed and no gate is opened.',
    rootTrigger: 'has_country_flag = zin_folk_goblins\nNOT = { has_country_flag = zin_pp_goblins_raid_cd }',
    target: nbrState([ge(warren.var, 40), 'NOT = { has_state_flag = zin_pp_raided }', 'OWNER = { NOT = { has_war_with = ROOT } }']), cost: 15,
    effect: [tip('zin_pp_goblins_raid_tt'), hidden('FROM = { save_event_target_as = zin_pp_state }', 'zin_pp_raid = yes', callv(brood.add, -5), 'set_country_flag = { flag = zin_pp_goblins_raid_cd days = 45 }')].join('\n'),
    ai: ['base = 0', 'modifier = {\nadd = 10\nzin_behaviour_is_raider = yes\n}', 'modifier = {\nadd = 5\nhas_war = no\n}'].join('\n') });
  p.text({ zin_pp_goblins_raid_tt: 'A raid without war: arms, men and craft for us, broken roads and empty stores for them. Gates and fords do not stop us, but a realm that bars its gates still keeps its watch below.' });

  p.decision({ id: 'undermine', icon: 'siege_trebuchet', title: 'Undermine', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'Hollow out the ground under the walls and leave the props rotten. When the hold above is next tested, it will not stand.',
    rootTrigger: 'has_country_flag = zin_folk_goblins', target: nbrState([ge(warren.var, 70), 'NOT = { has_state_flag = zin_pp_goblins_undermined }']), cost: 40,
    effect: [tip('zin_pp_goblins_undermine_tt'), hidden('FROM = {', 'set_state_flag = { flag = zin_pp_goblins_undermined days = 180 }', 'damage_building = { type = bunker damage = 1 }',
      'add_dynamic_modifier = { modifier = zin_pp_goblins_hollowed days = 180 }', '}')].join('\n'),
    ai: 'base = 0\nmodifier = {\nadd = 10\nnum_divisions > 2\n}' });
  p.dyn('hollowed', { name: 'Hollowed Ground', desc: 'The ground under the walls is honeycombed. Forts sag, and the garrison fights on a floor that may give way.', icon: 'siege_trebuchet', state: true,
    lines: [['local_supplies', -0.2], ['state_resources_factor', -0.1]] });
  p.text({ zin_pp_goblins_undermine_tt: 'For half a year [From.GetName] loses a level of land forts, its supplies and its yield; we may rise out of the ground there.' });

  p.decision({ id: 'rise', icon: 'goblin_raiders', title: 'Rise Out of the Ground', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'Every tunnel opens at once and the warrens come up inside the walls.',
    rootTrigger: 'has_country_flag = zin_folk_goblins\nhas_border_war = no\nhas_war = no',
    target: nbrState(['has_state_flag = zin_pp_goblins_undermined', 'OWNER = { has_border_war = no }']), cost: 50,
    effect: [tip('zin_pp_goblins_rise_tt'), hidden('FROM = {', 'save_event_target_as = zin_pp_state', 'random_neighbor_state = { limit = { is_owned_by = ROOT } save_event_target_as = zin_pp_from }', '}',
      'if = { limit = { NOT = { has_event_target = zin_pp_from } } random_owned_state = { limit = { is_capital = yes } save_event_target_as = zin_pp_from } }', 'zin_pp_goblins_border_war = yes')].join('\n'),
    ai: 'base = 0\nmodifier = {\nadd = 15\nnum_divisions > 3\n}' });
  p.text({ zin_pp_goblins_rise_tt: 'A border war for [From.GetName] alone, the defenders\' dig-in counting for nothing; the land is ours if we win it.' });
  p.borderWar('border_war', { modifier: 0.15, dig: 0, win: p.ev(50), lose: p.ev(51), cancel: p.ev(52) });

  p.decision({ id: 'hire', icon: 'goblin_raiders', title: 'Hire Out a Band',
    desc: 'A realm at war will pay for goblins who go where its own men will not. The warrens are lighter by a band, and the treasury heavier.',
    rootTrigger: `has_country_flag = zin_folk_goblins\n${ge(brood.var, 30)}`,
    target: 'FROM = {\nhas_war = yes\nNOT = { has_war_with = ROOT }\nNOT = { tag = ROOT }\nis_neighbor_of = ROOT\n}', cost: 0, cooldown: 120,
    effect: [tip('zin_pp_goblins_hire_tt'), hidden(callv(brood.add, p.c('hire_brood')), `add_political_power = ${p.constants.hire_pp}`, `add_equipment_to_stockpile = { type = zin_arms_equipment amount = ${p.constants.hire_arms} }`,
      `FROM = { add_manpower = ${soldiers(5000)} add_opinion_modifier = { target = ROOT modifier = zin_pp_goblins_hired } }`)].join('\n'),
    ai: `base = 0\nmodifier = {\nadd = 10\n${ge(brood.var, 60)}\n}` });
  p.opinion('hired', { name: 'Goblin bands hired', value: 15, decay: 0.5 });
  p.text({ zin_pp_goblins_hire_tt: 'The brood falls by 20. We gain 50 authority and 200 arms; [From.GetName] gains a thousand hands for its war.' });

  p.decision({ id: 'spill_settle', icon: 'mountain_pass', title: 'Send the Spill to Empty Land', stateTarget: true, targetArray: 'zin_pp_wild',
    desc: 'The young of the warrens go out to dig new holes where nobody holds the land.',
    rootTrigger: `has_country_flag = zin_folk_goblins\n${ge(brood.var, 60)}`, target: 'FROM = { zin_state_has_owner = no impassable = no }', cost: 25,
    effect: [tip('zin_pp_settle_tt'), hidden('FROM = { save_event_target_as = zin_pp_state }', 'zin_pp_settle = yes', 'FROM = {', callv(warren.add, 30), '}', callv(brood.add, p.c('spill_brood')))].join('\n'),
    ai: 'base = 15' });
  p.decision({ id: 'seep', icon: 'goblin_raiders', title: 'Seep Into Their Cellars', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'Let the spill go up the tunnels and live in the neighbours\' cellars, barns and mines. They will not leave, and in time they will want the land above them.',
    rootTrigger: `has_country_flag = zin_folk_goblins\n${ge(brood.var, 60)}`, target: nbrState([ge(warren.var, 40), 'NOT = { has_state_flag = zin_pp_goblins_seep }']), cost: 20,
    effect: [tip('zin_pp_goblins_seep_tt'), hidden('FROM = {', 'set_state_flag = zin_pp_goblins_seep', 'set_variable = { zin_pp_goblins_seep_since = global.year }',
      'add_dynamic_modifier = { modifier = zin_pp_goblins_seepers }', '}', callv(brood.add, p.c('spill_brood')))].join('\n'),
    ai: 'base = 10' });
  p.dyn('seepers', { name: 'Goblins in the Cellars', desc: 'Goblin families live under this land and answer to the warrens, not to its lord.', icon: 'goblin_raiders', state: true,
    lines: [['resistance_growth', 0.1], ['local_manpower', -0.1]] });
  p.text({ zin_pp_goblins_seep_tt: 'Goblin families settle under [From.GetName]: its resistance grows and its levies thin. After three years they may ask for the land as their own.' });

  p.decision({ id: 'ask_own', icon: 'crown_broken', title: 'The Cellars Ask for the Land', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'The goblins under the land have lived there three years and the warrens run deep. Now they come up and say the land above is theirs.',
    rootTrigger: 'has_country_flag = zin_folk_goblins',
    target: nbrState(['has_state_flag = zin_pp_goblins_seep', ge(warren.var, 80), 'set_temp_variable = { zin_t_y = global.year }', 'subtract_from_temp_variable = { zin_t_y = zin_pp_goblins_seep_since }', 'check_variable = { zin_t_y > 2 }']),
    cost: 30,
    effect: [tip('zin_pp_goblins_ask_tt'), hidden('FROM = { save_event_target_as = zin_pp_state add_resistance = 30 }', 'set_temp_variable = { zin_arg_chance = 35 }', 'zin_pp_cede_ask = yes')].join('\n'),
    ai: 'base = 10' });
  p.text({ zin_pp_goblins_ask_tt: 'Resistance in [From.GetName] rises by 30, and its owner is asked to give the land to us; a refusal leaves us a claim.' });
  p.askText = 'Goblins have come up out of the cellars of [zin_pp_state.GetName] with a message from the warrens of [zin_pp_asker.GetName]: the families under the land have lived there long enough, and the land above is theirs. The garrison says it cannot find them all.';

  p.decision({ id: 'spill', icon: 'crown_broken', title: 'The Spill',
    desc: 'The warrens are full to the doors. Send the brood out by any way there is before the season ends, or the warrens turn on one another.',
    visible: 'has_country_flag = zin_folk_goblins', mission: { days: 60, timeout: `country_event = { id = ${p.ev(40)} }` }, available: lt(brood.var, 80), effect: 'add_stability = 0.03', ai: 'base = 1' });

  // ---- events
  p.event({ id: 10, kind: 'country', picture: 'generic_wilds', title: 'A Tunnel Under the Hold', fired_by: 'zin_pp_goblins_dig (a realm of the deep folk owns the state)',
    desc: 'Our miners in [zin_pp_state.GetName] broke into a tunnel that is not ours. It is low, narrow and full of the smell of goblins, and the marks on its walls lead back toward [zin_pp_digger.GetName].',
    options: [
      { text: 'Collapse it and post a watch.', ai: 50, tip: 'The goblin warren under [zin_pp_state.GetName] falls by 30.', effect: ['event_target:zin_pp_state = {', callv(warren.add, -30), '}', ifb('has_country_flag = zin_folk_dwarves', 'save_event_target_as = zin_pp_holder', 'event_target:zin_pp_digger = { save_event_target_as = zin_pp_realm }', callv('zin_pp_dwarves_tie_ledger', 15))] },
      { text: 'Flood it from the cistern.', ai: 30, trigger: ['has_political_power > 24'], tip: 'The warren there is drowned out entirely, at a price.', effect: ['add_political_power = -25', 'event_target:zin_pp_state = {', callv(warren.add, -100), '}'] },
      { text: 'Let them dig. A tunnel can be used both ways.', ai: 10, effect: ['add_opinion_modifier = { target = event_target:zin_pp_digger modifier = zin_pp_goblins_hired }'] },
    ] });
  p.event({ id: 40, kind: 'country', picture: 'generic_wilds', title: 'The Warrens Fight', fired_by: 'zin_pp_goblins_spill (the mission timed out)',
    desc: 'Nobody sent the spill out in time, and it found its own way: the young of one warren went into the next with knives. The tunnels are full of the noise of it.',
    options: [
      { text: 'Let the strongest warren win.', ai: 'base = 40', trigger: ['zin_realm_crown_may_be_contested = yes', 'zin_pp_open_course = yes'], tip: 'A war of the warrens splits the realm.', effect: ['zin_realm_contest_crown = yes', 'set_variable = { zin_pp_goblins_brood = 50 }', 'zin_pp_goblins_brood_refresh = yes'] },
      { text: 'Close the deep halls until it burns out.', ai: 'base = 30', tip: 'Calm falls, and the brood is thinned to sixty.', effect: ['add_stability = -0.15', 'set_variable = { zin_pp_goblins_brood = 60 }', 'zin_pp_goblins_brood_refresh = yes'] },
    ] });
  p.event({ id: 50, kind: 'country', picture: 'generic_war', title: 'Up Through the Floor', fired_by: 'zin_pp_goblins_border_war (won)',
    desc: 'The warrens came up inside the walls and the garrison never knew which floor to watch. The land is ours, and the tunnels under it are ours twice over.',
    options: [{ text: 'Every warren gets a share.', ai: 1, effect: [callv(brood.add, p.c('bw_brood')), 'event_target:zin_pp_state = {', callv(warren.add, 100), '}'] }] });
  p.event({ id: 51, kind: 'country', picture: 'generic_war', title: 'The Tunnels Fired', fired_by: 'zin_pp_goblins_border_war (lost)',
    desc: 'They were waiting for us. Fire came down the tunnels before half the warren was through, and the rest came home burned.',
    options: [{ text: 'Dig somewhere else.', ai: 1, effect: ['event_target:zin_pp_state = {', callv(warren.add, -100), '}'] }] });
  p.event({ id: 52, kind: 'country', picture: 'generic_wilds', title: 'Back Into the Dark', fired_by: 'zin_pp_goblins_border_war (cancelled)',
    desc: 'The rising sputtered out in the cellars. The warrens have pulled back down into the dark, and the tunnels are quiet again.',
    options: [{ text: 'The tunnels will keep.', ai: 1 }] });

  // ---- the native raid of the warrens (the night raids' category; a band of goblins at war tunnels under an enemy fort)
  const fort = d => `var:target_state = {\ndamage_building = {\ntype = bunker\ndamage = ${d}\nprovince = var:ROOT.target_province\n}\n}`;
  const fed = n => `var:actor_country = {\n${callv(brood.add, n)}\n}`;
  const warrenIn = n => `var:target_state = {\n${callv(warren.add, n)}\n}`;
  p.raids = [{ id: 'zin_raid_goblin_undermine', name: 'Undermine the Fort', art: 'goblin_raiders', unit: 'zin_orcs_goblins', min: 2, entity: 'zin_orcs_goblins_entity',
    desc: 'A band of goblins digs under an enemy fort by night and brings its walls down from below.', days: 20, again: 90, speed: 1, cp: 20, building: 'bunker',
    victim: [fort(0.2), fort(0.5), fort(1), fort(2)],
    actor: ['', fed(p.tune('raid_brood', 5)), `${fed(p.tune('raid_brood', 5))}\n${warrenIn(p.tune('raid_warren', 20))}`, `${fed(p.tune('raid_brood_crit', 10))}\n${warrenIn(p.tune('raid_warren', 20))}`] }];
  return p;
}
