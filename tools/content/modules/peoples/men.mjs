// Men: Courts and Fealty (docs/specs/04_mechanics/peoples/men.md). A realm of men is a crown and the lords who hold its land: fealty kept,
// lordships granted, homage sworn and demanded, march lords who take one border state by border war, claims of blood from realm life's
// matches, and the Lords' Revolt when fealty breaks. Five cultures play it their own way (the variant flags zin_pp_men_variant_<kind>):
// the clans (the moot and the blood-feud), the riders (the Ride and the tribute of the saddle), the sea houses (letters of marque and the
// sea-league), the Branded of the Ember edge (the brand) and the companies (contracts). Aenor's court and its Oath dominions keep the Oath:
// homage is closed to them (the Aenor court mechanic owns their bonds).
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';
import { COSMETIC, named, namedWords } from './cosmetic.mjs';
import { soldiers } from '../../lib/manpower.mjs';

export const VARIANTS = {
  clans: ['gunwyn_clans', 'ice_clans', 'reindeer_clans', 'redbark_tribes', 'dondor_brutes'],
  riders: ['steppe_rider', 'noris_riders'],
  sea: ['chart_islanders', 'corsair_lords', 'vindael_seafarers', 'southern_islanders', 'quay_folk'],
  branded: ['ember_freeholds'],
  companies: ['buldor_companies'],
};

export default function men({ countries = [] } = {}) {
  const p = new People('men', { name: 'the realms of men', spec: 'docs/specs/04_mechanics/peoples/men.md' });
  p.const({ fealty_start: 60, lordship_fealty: 8, banners_cost: -20, court_fealty: 15, pay_fealty: 12, march_win: 5, march_lose: -10, revolt_reset: 40,
    peace_month: 0.5, war_month: -1, losing_month: -2, brand_start: 40, brand_month: 1, brand_deeper: 15, homage_pp: 1, ride_fealty: 5, hire_pp: 60, hire_arms: 250 });
  const fealty = p.value({ id: 'fealty', name: 'Fealty of the Lords', icon: 'handshake_oath', start: 'fealty_start', centre: 50,
    desc: 'How well the lords of the realm keep faith with the crown. Loyal lords bring their levies when called; sullen lords hold them back.',
    mods: { recruitable_population_factor: 0.002, stability_factor: 0.002 },
    tiers: [{ at: 15, down: 'activate_mission = zin_pp_men_revolt' }] });
  const homage = p.tie({ id: 'homage', name: 'Homage' });
  const v = kind => `has_country_flag = zin_pp_men_variant_${kind}`;
  const crown = `NOT = { ${v('clans')} }\nNOT = { ${v('riders')} }\nNOT = { ${v('sea')} }\nNOT = { ${v('branded')} }\nNOT = { ${v('companies')} }`;
  const oath = 'NOT = { zin_aenor_is_realm = yes }\nNOT = { zin_aenor_is_concord_dominion = yes }';
  // the variant flags at the start, by the realm's culture
  const byVariant = Object.entries(VARIANTS).flatMap(([kind, cultures]) => countries.filter(c => c.people === 'men' && cultures.includes(c.culture)).map(c => `if = { limit = { original_tag = ${c.tag} } set_country_flag = zin_pp_men_variant_${kind} }`));
  p.startup(...byVariant);
  const brand = p.value({ id: 'brand', name: 'The Brand', icon: 'black_compact', start: 'brand_start', centre: 0, startIf: v('branded'),
    desc: 'The hold of an old pact on the realm\'s folk. It gives them a hard strength, and takes something of what they were.',
    mods: { army_attack_factor: 0.002, war_support_factor: 0.002 },
    tiers: [{ at: 70, up: `country_event = { id = ${p.ev(30)} }` }, { at: 90, up: `country_event = { id = ${p.ev(31)} }` }] });

  p.category({ title: 'The Crown and the Lords', icon: 'crown_iron',
    desc: 'The fealty of our lords stands at [?zin_pp_men_fealty|0] of a hundred. Above seventy they answer every call; below thirty they hold back; below fifteen they will rise. War strains it, a losing war breaks it, and peace, courts and grants mend it. Our lordships, our tributaries and our march lords are the realm\'s reach beyond its walls.' });

  // ---- the pulse: fealty with war and peace, the brand of the Ember edge
  p.pulse(ifb('has_war = no', callv(fealty.add, p.c('peace_month'))),
    'else = {', ifb('surrender_progress > 0.25', callv(fealty.add, p.c('losing_month'))), 'else = {', callv(fealty.add, p.c('war_month')), '}', '}',
    ifb(v('branded'), callv(brand.add, p.c('brand_month'))));
  // the tributary pays its liege each month
  p.onTied(homage, `var:${homage.var}_by = { add_political_power = ${p.constants.homage_pp} }`,
    `if = { limit = { NOT = { has_dynamic_modifier = { modifier = zin_pp_men_homage_paid } } } add_dynamic_modifier = { modifier = zin_pp_men_homage_paid } }`,
    ifb(`var:${homage.var}_by = { OR = { exists = no has_capitulated = yes } }`, `clear_variable = ${homage.var}`, `clear_variable = ${homage.var}_by`, 'remove_dynamic_modifier = { modifier = zin_pp_men_homage_paid }'));
  p.dyn('homage_paid', { name: 'Homage Sworn', desc: 'Our crown has sworn homage to a greater one. It guards us, and takes its due.', icon: 'handshake_oath', lines: [['political_power_gain', -0.1], ['defensive_war_stability_factor', 0.1]] });
  p.dyn('lordship', { name: 'A Lordship', desc: 'A lord holds this land for the crown, and keeps it better than the crown\'s reeves ever did.', icon: 'crown_iron', state: true,
    lines: [['state_production_speed_buildings_factor', 0.1], ['local_manpower', 0.1]] });

  // ---- the crown's decisions
  p.decision({ id: 'grant', icon: 'charter_shield', title: 'Grant a Lordship', stateTarget: true, targetArray: 'controlled_states',
    desc: 'Give a land to a lord to hold for the crown. He will keep it well and remember who gave it, as long as the crown remembers him.',
    rootTrigger: 'has_country_flag = zin_folk_men', target: 'FROM = {\nis_owned_by = ROOT\nis_core_of = ROOT\nis_capital = no\nNOT = { has_state_flag = zin_pp_men_lordship }\n}', cost: 25,
    effect: [tip('zin_pp_men_grant_tt'), hidden('FROM = { set_state_flag = zin_pp_men_lordship add_dynamic_modifier = { modifier = zin_pp_men_lordship } }', callv(fealty.add, p.c('lordship_fealty')))].join('\n'),
    ai: `base = 2\nmodifier = {\nadd = 10\n${lt(fealty.var, 50)}\n}\nmodifier = {\nfactor = 0\nFROM = { is_capital = yes }\n}` });
  p.text({ zin_pp_men_grant_tt: '[From.GetName] becomes a lordship: it builds faster and gives more levies, and the lords\' fealty rises by 8. If fealty ever breaks, a lordship is the first land to go.' });

  p.decision({ id: 'banners', icon: 'levy_muster', title: 'Call the Banners', visible: 'has_country_flag = zin_folk_men', available: ge(fealty.var, 50), cost: 10, cooldown: 365,
    desc: 'Send the riders to every hall: the lords are to come with every man they can arm.',
    effect: [callv(fealty.add, p.c('banners_cost')), 'add_timed_idea = { idea = zin_pp_men_banners_called days = 180 }'].join('\n'),
    ai: 'base = 0\nmodifier = {\nadd = 30\nhas_war = yes\n}\nmodifier = {\nadd = 10\nthreat > 0.5\n}' });
  p.idea('banners_called', { name: 'The Banners Called', desc: 'The lords have come with their men, and the camps are full.', picture: 'levy_muster', modifier: { recruitable_population_factor: 0.1, mobilization_speed: 0.25 } });

  p.decision({ id: 'court', icon: 'feast_table', title: 'Hold a Great Court', visible: `has_country_flag = zin_folk_men\n${crown}`, cost: 75, cooldown: 365,
    desc: 'Call every lord to the hall for a month of feasting, judgement and oaths renewed.',
    effect: callv(fealty.add, p.c('court_fealty')), ai: `base = 0\nmodifier = {\nadd = 15\n${lt(fealty.var, 50)}\n}\nmodifier = {\nfactor = 0\nhas_political_power < 100\n}` });
  p.decision({ id: 'moot', icon: 'council_table', title: 'Call the Clan Moot', visible: `has_country_flag = zin_folk_men\n${v('clans')}`, cost: 50, cooldown: 365,
    desc: 'Every clan sends its eldest to the moot-stone. They will settle old quarrels, swear to the chief again, or choose another.',
    effect: [callv(fealty.add, 20), 'set_temp_variable_to_random = { var = zin_t_roll min = 0 max = 100 }', ifb(`check_variable = { zin_t_roll < 15 }\n${lt(fealty.var, 50)}`, `country_event = { id = ${p.ev(20)} }`)].join('\n'),
    ai: `base = 0\nmodifier = {\nadd = 15\n${lt(fealty.var, 50)}\n}` });

  p.decision({ id: 'pay', icon: 'coin_chest', title: 'Pay the Lords', visible: 'has_country_flag = zin_folk_men', available: lt(fealty.var, 60), cost: 50, cooldown: 180,
    desc: 'Open the treasury: gifts of silver, forgiven dues, a few new titles.', effect: callv(fealty.add, p.c('pay_fealty')),
    ai: `base = 0\nmodifier = {\nadd = 20\n${lt(fealty.var, 30)}\n}` });

  p.decision({ id: 'settle', icon: 'charter_free', title: 'Charter a Settlement', stateTarget: true, targetArray: 'zin_pp_wild',
    desc: 'Grant the empty land beyond the border to settlers under a lord\'s charter.', rootTrigger: 'has_country_flag = zin_folk_men', target: 'FROM = { zin_state_has_owner = no impassable = no }', cost: 50, days: 180,
    effect: tip('zin_pp_men_settle_tt'), remove: ['FROM = { save_event_target_as = zin_pp_state }', 'zin_pp_settle = yes', 'FROM = { set_state_flag = zin_pp_men_lordship add_dynamic_modifier = { modifier = zin_pp_men_lordship } }'].join('\n'),
    ai: 'base = 10' });
  p.text({ zin_pp_men_settle_tt: 'After half a year the settlers hold the land for us, with a core, as a lordship.' });

  // homage between crowns
  const strongerNbr = 'FROM = {\nhas_country_flag = zin_folk_men\nNOT = { tag = ROOT }\nis_neighbor_of = ROOT\nis_subject = no\nNOT = { has_war_with = ROOT }\nNOT = { has_variable = zin_pp_men_homage_by }\n}';
  p.decision({ id: 'swear', icon: 'handshake_oath', title: 'Swear Homage',
    desc: 'Kneel to a greater crown before a worse one makes us. It will guard our borders and take its due.',
    rootTrigger: `has_country_flag = zin_folk_men\nis_subject = no\nNOT = { has_variable = zin_pp_men_homage_by }\n${oath}`,
    target: `${strongerNbr}\nFROM = { ${oath.replace(/\n/g, ' ')} }\nFROM = { num_divisions > 0 }\nset_temp_variable = { zin_t_m = num_divisions }\nmultiply_temp_variable = { zin_t_m = 2 }\nFROM = { check_variable = { num_divisions > zin_t_m } }`,
    cost: 10,
    effect: [tip('zin_pp_men_swear_tt'), hidden('save_event_target_as = zin_pp_realm', 'FROM = { save_event_target_as = zin_pp_holder }', `FROM = { country_event = { id = ${p.ev(10)} } }`)].join('\n'),
    ai: 'base = 0\nmodifier = {\nadd = 20\nthreat > 0.6\nis_in_faction = no\n}\nmodifier = {\nadd = 10\nhas_war = yes\nsurrender_progress > 0.2\n}' });
  p.text({ zin_pp_men_swear_tt: 'We offer homage to [From.GetName]. If accepted, it guarantees our independence and we pay it a due every month.' });

  p.decision({ id: 'demand', icon: 'crown_hailed', title: 'Demand Homage',
    desc: 'A small crown on our border lives by our sufferance. Let it say so.',
    rootTrigger: `has_country_flag = zin_folk_men\nhas_war = no\nNOT = { has_country_flag = zin_pp_men_demand_cd }\n${oath}`,
    target: `FROM = {\nhas_country_flag = zin_folk_men\nis_neighbor_of = ROOT\nis_subject = no\nzin_pp_fair_target = yes\nNOT = { has_variable = zin_pp_men_homage_by }\nNOT = { has_war_with = ROOT }\n${oath}\n}\nzin_pp_outnumbers_twofold = yes`,
    cost: 50,
    effect: [tip('zin_pp_men_demand_tt'), hidden('set_country_flag = { flag = zin_pp_men_demand_cd days = 365 }', 'save_event_target_as = zin_pp_holder', 'FROM = { save_event_target_as = zin_pp_realm }', `FROM = { country_event = { id = ${p.ev(11)} } }`)].join('\n'),
    ai: 'base = 0\nmodifier = {\nadd = 10\nOR = {\nzin_behaviour_is_raider = yes\nhas_country_flag = zin_behaviour_x\n}\n}\nmodifier = {\nadd = 5\nis_major = yes\n}' });
  p.text({ zin_pp_men_demand_tt: '[From.GetName] must swear homage to us, refuse and give us our quarrel, or find a protector.' });

  p.decision({ id: 'protect', icon: 'charter_shield', title: 'Take Under the Crown\'s Protection',
    desc: 'A crown that has paid us homage for years may be taken under our protection: its crown its own, its wars ours.',
    rootTrigger: 'has_country_flag = zin_folk_men', target: `FROM = {\n${homage.heldByRoot}\n${ge(homage.var, 60)}\nis_subject = no\nzin_pp_fair_target = yes\n}`, cost: 75,
    effect: [tip('zin_pp_men_protect_tt'), hidden('set_autonomy = { target = FROM autonomy_state = zin_autonomy_protectorate end_wars = no }', 'FROM = { clear_variable = zin_pp_men_homage clear_variable = zin_pp_men_homage_by remove_dynamic_modifier = { modifier = zin_pp_men_homage_paid } }')].join('\n'),
    ai: 'base = 10' });
  p.text({ zin_pp_men_protect_tt: '[From.GetName] becomes our protectorate.' });
  // homage grows while it is kept
  p.onTied(homage, `add_to_variable = { ${homage.var} = 1 }`);

  // the march lord (the crowns), the blood-feud (the clans)
  const marchTarget = 'FROM = {\nzin_state_has_owner = yes\nOR = {\nis_claimed_by = ROOT\nis_core_of = ROOT\n}\nOWNER = {\nzin_pp_fair_target = yes\nhas_border_war = no\nNOT = { is_in_faction_with = ROOT }\nNOT = { is_subject_of = ROOT }\n}\n}';
  const marchEffect = [hidden('FROM = {', 'save_event_target_as = zin_pp_state', 'random_neighbor_state = { limit = { is_owned_by = ROOT } save_event_target_as = zin_pp_from }', '}', 'if = { limit = { has_event_target = zin_pp_from } zin_pp_men_border_war = yes }')].join('\n');
  p.decision({ id: 'march', icon: 'knight_lance', title: 'Send a March Lord', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'Give a hungry lord leave to take a border land we claim, with his own men and at his own risk. The crown is not at war; the march lord is.',
    rootTrigger: `has_country_flag = zin_folk_men\nhas_war = no\nhas_border_war = no\nNOT = { ${v('clans')} }\nNOT = { ${v('companies')} }`, target: marchTarget, cost: 40,
    effect: [tip('zin_pp_men_march_tt'), marchEffect].join('\n'), ai: `base = 0\nmodifier = {\nadd = 10\n${ge(fealty.var, 50)}\n}\nmodifier = {\nadd = 5\nnum_divisions > 5\n}` });
  p.decision({ id: 'feud', icon: 'sword_shield', title: 'Declare a Blood-Feud', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'The clan has a wrong to settle on the border. The kin will take the land, or the blood-price.',
    rootTrigger: `has_country_flag = zin_folk_men\nhas_war = no\nhas_border_war = no\n${v('clans')}`, target: marchTarget, cost: 30,
    effect: [tip('zin_pp_men_march_tt'), marchEffect].join('\n'), ai: `base = 0\nmodifier = {\nadd = 10\n${ge(fealty.var, 40)}\n}` });
  p.text({ zin_pp_men_march_tt: 'A border war for [From.GetName] alone; the land is ours if we win, held as a lordship. A defeat costs the lords\' fealty.' });
  p.borderWar('border_war', { modifier: 0.05, win: p.ev(50), lose: p.ev(51), cancel: p.ev(52) });

  p.decision({ id: 'blood_claim', icon: 'two_crowns', title: 'Press a Claim of Blood',
    desc: 'The house we married into has no heir of its body, or its crown is in dispute. Our blood is in its line.',
    rootTrigger: 'has_country_flag = zin_folk_men\nhas_variable = zin_realm_match',
    target: 'FROM = {\nhas_variable = zin_realm_match\nvar:zin_realm_match = { tag = ROOT }\nOR = {\nhas_country_flag = zin_realm_in_crisis\nNOT = { zin_realm_has_named_heir = yes }\n}\nzin_pp_fair_target = yes\nNOT = { capital_scope = { is_claimed_by = ROOT } }\n}', cost: 50,
    effect: [tip('zin_pp_men_blood_tt'), hidden('FROM = { capital_scope = { add_claim_by = ROOT } }', 'FROM = { add_opinion_modifier = { target = ROOT modifier = zin_pp_men_blood_pressed } }')].join('\n'),
    ai: 'base = 15' });
  p.opinion('blood_pressed', { name: 'Pressed a claim of blood', value: -20, decay: 0.5 });
  p.text({ zin_pp_men_blood_tt: 'We claim the seat of [From.GetName] by our blood in its line.' });

  // ---- the riders, the sea houses, the companies, the Branded
  const raidTarget = extra => `FROM = {\nzin_state_has_owner = yes\nNOT = { has_state_flag = zin_pp_raided }\n${extra}\nOWNER = {\nzin_pp_fair_target = yes\nNOT = { tag = ROOT }\nNOT = { has_country_flag = zin_pp_gates_barred }\nNOT = { is_in_faction_with = ROOT }\nNOT = { has_war_with = ROOT }\n}\n}`;
  p.decision({ id: 'ride', icon: 'horse_cavalry', title: 'The Ride', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'The young riders go out over the grass for herds and silver, and come home before the settled folk can saddle a horse.',
    rootTrigger: `has_country_flag = zin_folk_men\n${v('riders')}\nNOT = { has_country_flag = zin_pp_men_ride_cd }`, target: raidTarget(''), cost: 15,
    effect: [tip('zin_pp_men_ride_tt'), hidden('FROM = { save_event_target_as = zin_pp_state }', 'zin_pp_raid = yes', callv(fealty.add, p.c('ride_fealty')), 'set_country_flag = { flag = zin_pp_men_ride_cd days = 60 }')].join('\n'),
    ai: 'base = 5\nmodifier = {\nadd = 10\nzin_behaviour_is_raider = yes\n}\nmodifier = {\nfactor = 0\nhas_war = yes\n}' });
  p.decision({ id: 'marque', icon: 'corsair_raider', title: 'Letters of Marque', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'Seal letters for the captains: any coast of this realm is fair prize until the season ends.',
    rootTrigger: `has_country_flag = zin_folk_men\n${v('sea')}\nNOT = { has_country_flag = zin_pp_men_ride_cd }`, target: raidTarget('is_coastal = yes'), cost: 15,
    effect: [tip('zin_pp_men_ride_tt'), hidden('FROM = { save_event_target_as = zin_pp_state }', 'zin_pp_raid = yes', 'navy_experience = 5', 'set_country_flag = { flag = zin_pp_men_ride_cd days = 60 }')].join('\n'),
    ai: 'base = 5\nmodifier = {\nadd = 10\nzin_behaviour_is_raider = yes\n}\nmodifier = {\nfactor = 0\nhas_war = yes\n}' });
  p.text({ zin_pp_men_ride_tt: 'A raid without war on [From.GetName]: arms, men and craft for us, broken roads for them, and a year in which they may mark us for it.' });
  p.decision({ id: 'sea_league', icon: 'ship_voyage', title: 'Found a Sea-League', visible: `has_country_flag = zin_folk_men\n${v('sea')}`, available: 'is_in_faction = no', cost: 75, once: true,
    desc: 'Call the sea houses to swear one league: one harbour law, one prize court, one fleet when the sea turns hostile.',
    effect: [tip('zin_pp_men_league_tt'), hidden('create_faction = zin_pp_men_league_name', 'save_event_target_as = zin_pp_holder',
      `every_country = {\nlimit = {\nhas_country_flag = zin_pp_men_variant_sea\nNOT = { tag = ROOT }\nis_in_faction = no\nhas_war = no\n}\ncountry_event = { id = ${p.ev(12)} }\n}`)].join('\n'), ai: 'base = 5' });
  p.text({ zin_pp_men_league_tt: 'We found a league of the sea houses and invite every free sea house to it.', zin_pp_men_league_name: 'The Sea-League' });
  p.decision({ id: 'hire', icon: 'spear_levy', title: 'Hire Out the Companies',
    desc: 'The Book of Contracts is open. A realm at war may buy our companies for a season.',
    rootTrigger: `has_country_flag = zin_folk_men\n${v('companies')}`, target: 'FROM = {\nhas_war = yes\nNOT = { has_war_with = ROOT }\nNOT = { tag = ROOT }\n}', cost: 0, cooldown: 180,
    effect: [tip('zin_pp_men_hire_tt'), hidden(`add_political_power = ${p.constants.hire_pp}`, `add_equipment_to_stockpile = { type = zin_arms_equipment amount = ${p.constants.hire_arms} }`, callv(fealty.add, 5), 'army_experience = 5',
      `FROM = { add_manpower = ${soldiers(6000)} add_opinion_modifier = { target = ROOT modifier = zin_pp_men_contract } }`)].join('\n'), ai: 'base = 10' });
  p.opinion('contract', { name: 'Companies under contract', value: 20, decay: 0.5 });
  p.text({ zin_pp_men_hire_tt: '[From.GetName] gains twelve hundred men for its war; we gain 60 authority, 250 arms and the craft of the campaign.' });
  p.decision({ id: 'brand_deeper', icon: 'black_compact', title: 'Take the Brand Deeper', visible: `has_country_flag = zin_folk_men\n${v('branded')}`, cost: 25, cooldown: 365,
    desc: 'The old pact can be fed. It gives back strength, and takes a little more of what we were.',
    effect: [callv(brand.add, p.c('brand_deeper')), 'add_timed_idea = { idea = zin_pp_men_branded_host days = 365 }'].join('\n'), ai: 'base = 5\nmodifier = {\nadd = 20\nhas_war = yes\n}' });
  p.idea('branded_host', { name: 'The Branded Host', desc: 'Our men fight like men who have nothing left to lose.', picture: 'black_compact', modifier: { army_attack_factor: 0.1, army_morale_factor: 0.1 } });

  // ---- the Lords' Revolt
  p.decision({ id: 'revolt', icon: 'crown_broken', title: 'The Lords\' Revolt',
    desc: 'The lords are meeting without us. Win back their fealty to forty within four months, by grants, courts or silver, or they will take their lands and go.',
    visible: 'has_country_flag = zin_folk_men', mission: { days: 120, timeout: `country_event = { id = ${p.ev(40)} }` }, available: ge(fealty.var, 40), effect: 'add_stability = 0.03', ai: 'base = 1' });

  // ---- events
  p.event({ id: 10, kind: 'country', picture: 'concord_council', title: 'Homage Offered', fired_by: 'zin_pp_men_swear',
    desc: 'The crown of [zin_pp_realm.GetName] has sent its seal-bearer to kneel in our hall. They ask our protection, and offer homage and a due every month.',
    options: [
      { text: 'Accept their homage.', ai: 'base = 70', tip: 'We guarantee [zin_pp_realm.GetName], and it pays us a due every month.', effect: ['give_guarantee = event_target:zin_pp_realm', callv(homage.add, 20)] },
      { text: 'We will not take on their quarrels.', ai: 30, effect: ['event_target:zin_pp_realm = { add_opinion_modifier = { target = PREV modifier = zin_pp_men_blood_pressed } }'] },
    ] });
  p.event({ id: 11, kind: 'country', picture: 'concord_council', title: 'Homage Demanded', fired_by: 'zin_pp_men_demand',
    desc: 'The herald of [zin_pp_holder.GetName] read the demand in our own hall: our crown is to kneel to theirs, pay its due and follow its banner. Our lords look at one another and at us.',
    options: [
      { text: 'Kneel. Better a liege than a conqueror.', ai: 'base = 40\nmodifier = {\nadd = 30\nnum_divisions < 5\n}', tip: '[zin_pp_holder.GetName] guarantees us, and we pay it a due every month.', effect: ['event_target:zin_pp_holder = {', 'give_guarantee = event_target:zin_pp_realm', callv(homage.add, 20), '}', 'add_stability = -0.03'] },
      { text: 'Send the herald home without his horse.', ai: 'base = 40\nmodifier = {\nadd = 20\nhas_country_leader_with_trait = zin_trait_temper_bold\n}', tip: '[zin_pp_holder.GetName] gains a grievance against us.', effect: ['event_target:zin_pp_holder = { add_dynamic_modifier = { modifier = zin_pp_cause scope = PREV days = 365 } }', 'add_war_support = 0.05'] },
      { text: 'Ask a stronger friend to stand by us.', ai: 'base = 20', trigger: ['any_country = { NOT = { tag = ROOT } NOT = { tag = event_target:zin_pp_holder } has_opinion = { target = ROOT value > 49 } num_divisions > 10 }'], tip: 'A friend of ours guarantees our independence.',
        effect: ['random_country = { limit = { NOT = { tag = ROOT } NOT = { tag = event_target:zin_pp_holder } has_opinion = { target = ROOT value > 49 } num_divisions > 10 } give_guarantee = ROOT }'] },
    ] });
  p.event({ id: 12, kind: 'country', picture: 'generic_sea', title: 'The Sea-League', fired_by: 'zin_pp_men_sea_league',
    desc: 'The captains of [zin_pp_holder.GetName] have come with a league-charter: one harbour law, one prize court and one fleet for the sea houses.',
    options: [
      { text: 'Our house signs the charter.', ai: 60, tip: 'We join the Sea-League.', effect: ['event_target:zin_pp_holder = { add_to_faction = PREV }'] },
      { text: 'Our harbour keeps its own law.', ai: 40 },
    ] });
  p.event({ id: 20, kind: 'country', picture: 'concord_council', title: 'The Moot Chooses Again', fired_by: 'zin_pp_men_moot (a sullen moot)',
    desc: 'The clan moot did not swear to the chief this year. The eldest of the clans spoke long into the night, and in the morning they named another to lead.',
    options: [
      { text: 'The moot has spoken.', ai: 50, trigger: ['zin_realm_crown_may_be_contested = no'], tip: 'The clans\' fealty is renewed under the new chief.', effect: [callv(fealty.add, 20), 'add_stability = -0.05'] },
      { text: 'The chief will not go quietly.', ai: 50, trigger: ['zin_realm_crown_may_be_contested = yes', 'zin_pp_open_course = yes'], tip: 'A war among the clans.', effect: ['zin_realm_contest_crown = yes'] },
      { text: 'The chief bows to the moot\'s choice.', ai: 50, trigger: ['zin_realm_crown_may_be_contested = yes'], effect: [callv(fealty.add, 15), 'add_stability = -0.05'] },
    ] });
  p.event({ id: 30, kind: 'country', picture: 'ember_lands_storm', title: 'Men Who Are No Longer Men', fired_by: 'zin_pp_men_brand_refresh (the brand at seventy)',
    desc: 'The midwives say the children are born with the old marks on them now. The men do not feel the heat of the forge, and they do not sleep as they used to.',
    options: [{ text: 'We are what the brand has made us.', ai: 1, tip: namedWords('branded').trim(), effect: ['add_war_support = 0.05', `hidden_effect = {\n${named(p, 'branded')}\n}`] }] });
  p.event({ id: 31, kind: 'country', picture: 'ember_lands_storm', title: 'The Brand Answers a Master', fired_by: 'zin_pp_men_brand_refresh (the brand at ninety)',
    desc: 'The old pact on our folk has a master after all. A lord of the burning lands has sent word that the brand is his, and so are those who bear it.',
    options: [
      { text: 'Kneel to the lord of the brand.', ai: 'base = 50', trigger: ['any_neighbor_country = { has_country_flag = zin_folk_demons }', 'zin_pp_open_course = yes'], tip: 'We become the sworn realm of the lord of the burning lands beside us.',
        effect: ['random_neighbor_country = { limit = { has_country_flag = zin_folk_demons } set_autonomy = { target = ROOT autonomy_state = zin_autonomy_sworn_realm end_wars = no } }'] },
      { text: 'Burn the brand out of us, whatever it costs.', ai: 'base = 50', tip: 'The brand falls to forty, and calm with it; we are no longer called the Branded.', effect: ['set_variable = { zin_pp_men_brand = 40 }', 'zin_pp_men_brand_refresh = yes', 'add_stability = -0.15', 'add_manpower = -5000',
          `hidden_effect = {\nif = {\nlimit = { has_cosmetic_tag = ${COSMETIC.branded[0]} }\ndrop_cosmetic_tag = yes\n}\nclr_country_flag = zin_pp_men_branded_named\n}`] },
    ] });
  p.event({ id: 40, kind: 'country', picture: 'concord_council', title: 'The Lords Take Their Lands', fired_by: 'zin_pp_men_revolt (the mission timed out)',
    desc: 'The lords did not wait for the crown. They have closed their gates, called out their levies and sworn to one another instead of to us.',
    options: [
      { text: 'Then let the sword decide the crown.', ai: 'base = 40', trigger: ['zin_realm_crown_may_be_contested = yes', 'zin_pp_open_course = yes'], tip: 'The lords raise their banners: a war within the realm.', effect: ['zin_realm_contest_crown = yes', `set_variable = { zin_pp_men_fealty = ${p.constants.revolt_reset} }`, 'zin_pp_men_fealty_refresh = yes'] },
      { text: 'Give them what they ask and keep the crown.', ai: 'base = 40', tip: 'Every lordship goes back to its lord\'s own law: the crown loses its grants, calm and authority.',
        effect: ['every_owned_state = { limit = { has_state_flag = zin_pp_men_lordship } clr_state_flag = zin_pp_men_lordship remove_dynamic_modifier = { modifier = zin_pp_men_lordship } }', 'add_stability = -0.1', 'add_political_power = -100', `set_variable = { zin_pp_men_fealty = ${p.constants.revolt_reset} }`, 'zin_pp_men_fealty_refresh = yes'] },
    ] });
  p.event({ id: 50, kind: 'country', picture: 'beat_lords_welcome', title: 'The March Lord\'s Victory', fired_by: 'zin_pp_men_border_war (won)',
    desc: 'The march lord rode into the border land with his banners and the garrison gave way. He holds it for the crown now, and expects to be remembered.',
    options: [{ text: 'Make it his lordship.', ai: 1, effect: ['event_target:zin_pp_state = { set_state_flag = zin_pp_men_lordship add_dynamic_modifier = { modifier = zin_pp_men_lordship } }', callv(fealty.add, p.c('march_win'))] }] });
  p.event({ id: 51, kind: 'country', picture: 'generic_war', title: 'The March Lord Thrown Back', fired_by: 'zin_pp_men_border_war (lost)',
    desc: 'The march lord\'s men came back over the border in poor order. The other lords say he was a fool to try, and the crown a fool to let him.',
    options: [{ text: 'He will not be the last to try.', ai: 1, effect: [callv(fealty.add, p.c('march_lose'))] }] });
  p.event({ id: 52, kind: 'country', picture: 'generic_peace', title: 'The March Quiet', fired_by: 'zin_pp_men_border_war (cancelled)',
    desc: 'The fighting on the march has died down without an end, and the march lord has gone home to his hall.',
    options: [{ text: 'Let him rest.', ai: 1 }] });
  p.hook('zin_pp_men_revolt');
  return p;
}
