// Aenor's tree rework: the scripted helpers the reworked tree calls and the Mantle of Aen (docs/plans/aenor_rework/plan.md sections 5.2
// and 13; the display interface docs/plans/aenor_rework/mantle_display.md). modules/aenor_rework.mjs writes the text this returns.
//   const m = reworkHelpers(D, ctx)    ctx = { tagOf (roster name -> tag), crownTags (n -> tag or null) }
// Returns { triggers: [text], effects: [text], loc: { key: text }, cosmetics: [id] }. Every number comes from data/aenor_rework.json.
import { blk, list, num, call, takeArgs } from './mech_court_lib.mjs';
import { FORM_KEYS } from '../modules/ideologies.mjs';

const IDEOLOGIES = FORM_KEYS;
const eachGov = fn => IDEOLOGIES.map((g, i) => blk(i ? 'else_if' : 'if', list(blk('limit', `has_government = ${g}`), fn(g)))).join('\n');
const gold = v => call('zin_economy_add_gold', { value: v });
const clamp = (v, lo, hi) => `clamp_variable = { var = ${v} min = ${num(lo)} max = ${num(hi)} }`;

// A cosmetic tag's names: the plain keys and one set per ideology (vanilla localisation form <id>, <id>_DEF, <id>_ADJ).
export function cosmeticLoc(id, name, adjective) {
  const out = { [id]: name, [`${id}_DEF`]: name, [`${id}_ADJ`]: adjective };
  for (const g of IDEOLOGIES) Object.assign(out, { [`${id}_${g}`]: name, [`${id}_${g}_DEF`]: name, [`${id}_${g}_ADJ`]: adjective });
  return out;
}

// ------------------------------------------------------------------------------------------------ the Mantle of Aen
export function mantle(M, crownTags) {
  const loc = {}, triggers = [], effects = [];
  const crowns = M.crowns.map(c => ({ ...c, tag: crownTags.get(c.n) ?? null }));
  M.crowns.forEach(c => { loc[`zin_mantle_crown_${c.n}`] = c.name; loc[`zin_mantle_law_${c.n}`] = c.law; loc[`zin_mantle_seat_${c.n}`] = c.seat; });
  M.standings.forEach((s, k) => { loc[`zin_mantle_standing_name_${k}`] = s; });
  loc.zin_mantle_display_title = 'The Mantle of Aen';
  loc.zin_mantle_display_count = '[?global.zin_mantle_count|0] of [?global.zin_mantle_needed|0] crowns under the Mantle';
  triggers.push(blk('zin_mantle_is_holder', 'has_global_flag = zin_mantle_open\nhas_country_flag = zin_mantle_holder'));
  // The standing of crown n (display table): 0 folded (no country), 1 crowned under the holder, 2 free, 3 Lamp, 4 Heir, 5 claimant, 6 Mantled.
  const standing = c => {
    const g = `global.zin_mantle_standing_${c.n}`;
    if (!c.tag) return `set_variable = { ${g} = 0 }`;
    return list(
      `set_variable = { ${g} = 0 }`,
      blk('if', list(blk('limit', `country_exists = ${c.tag}`), blk(c.tag, list(
        blk('if', list(blk('limit', 'has_country_flag = zin_mantle_mantled'), `set_variable = { ${g} = 6 }`, 'add_to_variable = { global.zin_mantle_count = 1 }')),
        blk('else_if', list(blk('limit', 'is_subject = yes\nOVERLORD = { has_country_flag = zin_mantle_holder }'), `set_variable = { ${g} = 1 }`)),
        blk('else_if', list(blk('limit', 'OR = { has_country_flag = zin_fall_claimant check_variable = { zin_fall_side = 3 } }'), `set_variable = { ${g} = 5 }`)),
        blk('else_if', list(blk('limit', 'check_variable = { zin_fall_side = 4 }'), `set_variable = { ${g} = 3 }`)),
        blk('else_if', list(blk('limit', 'check_variable = { zin_fall_side = 5 }'), `set_variable = { ${g} = 4 }`)),
        blk('else', `set_variable = { ${g} = 2 }`),
      )))),
    );
  };
  effects.push(blk('zin_mantle_refresh', list(
    '# Writes the display values (mantle_display.md): every crown\'s standing, the count of crowns Mantled and the number needed.',
    'set_variable = { global.zin_mantle_count = 0 }',
    ...crowns.map(standing),
    blk('if', list(blk('limit', 'NOT = { has_variable = global.zin_mantle_needed }'), `set_variable = { global.zin_mantle_needed = ${M.needed} }`)),
    'set_variable = { global.zin_mantle_needed_less = global.zin_mantle_needed }',
    'subtract_from_variable = { global.zin_mantle_needed_less = 1 }',
    '# The display (ui-d, zin_mantle_display) redraws when this counter moves.',
    'add_to_variable = { global.zin_mantle_ui_version = 1 }',
  )));
  effects.push(blk('zin_mantle_open', list(
    '# Scope: the realm that holds Parim and takes The Mantle of Aen.',
    'set_global_flag = zin_mantle_open',
    'every_country = {\n\tlimit = { has_country_flag = zin_mantle_holder }\n\tclr_country_flag = zin_mantle_holder\n}',
    'set_country_flag = zin_mantle_holder',
    'zin_mantle_refresh = yes',
  )));
  // Mantle-right lives in the global zin_mantle_right_<n>: a folded crown has no country to hold it (mantle_display.md).
  effects.push(blk('zin_mantle_add_right', list(
    '# Arguments: zin_arg_crown (1 to 7, 0 for every crown), zin_arg_value.',
    takeArgs('crown', 'value'),
    ...crowns.map(c => blk('if', list(blk('limit', `OR = {\n\tcheck_variable = { zin_crown = 0 }\n\tcheck_variable = { zin_crown = ${c.n} }\n}`),
      `add_to_variable = { global.zin_mantle_right_${c.n} = zin_value }`, clamp(`global.zin_mantle_right_${c.n}`, 0, 100)))),
    'custom_effect_tooltip = zin_mantle_right_tt',
    'zin_mantle_refresh = yes',
  )));
  loc.zin_mantle_right_tt = 'The old crowns lean toward the Mantle of Aen.';
  // A crown that hears the Mantle's letter (event zin_aenor.549, crown scope): its right rises and it turns the Lamp away for half a year.
  effects.push(blk('zin_mantle_letter_heard', list(
    ...crowns.filter(c => c.tag).map(c => blk('if', list(blk('limit', `original_tag = ${c.tag}`), `add_to_variable = { global.zin_mantle_right_${c.n} = ${num(M.letter_right)} }`, clamp(`global.zin_mantle_right_${c.n}`, 0, 100)))),
    call('zin_afrit_add_footholds', { value: M.letter_footholds }),
    'set_country_flag = { flag = zin_mantle_turns_lamp days = 180 value = 1 }',
    'custom_effect_tooltip = zin_mantle_letter_tt',
    'zin_mantle_refresh = yes',
  )));
  loc.zin_mantle_letter_tt = 'Our crown leans toward the Mantle and turns the Lamp\'s envoys away for half a year.';
  // The Oath Stands: every chartered old crown under the holder is counted as Mantled (the Mantling by consent).
  effects.push(blk('zin_mantle_by_consent', list(
    ...crowns.filter(c => c.tag).map(c => blk('if', list(blk('limit', `country_exists = ${c.tag}\n${c.tag} = {\n\tis_subject_of = ROOT\n\tzin_aenor_is_concord_dominion = yes\n}`), `${c.tag} = { set_country_flag = zin_mantle_mantled }`))),
    'custom_effect_tooltip = zin_mantle_consent_tt',
    'zin_mantle_refresh = yes',
  )));
  loc.zin_mantle_consent_tt = 'Every old crown chartered under us is counted as under the Mantle.';
  effects.push(blk('zin_mantle_one_fewer', list(
    blk('if', list(blk('limit', 'NOT = { has_variable = global.zin_mantle_needed }'), `set_variable = { global.zin_mantle_needed = ${M.needed} }`)),
    'subtract_from_variable = { global.zin_mantle_needed = 1 }', clamp('global.zin_mantle_needed', M.needed - 1, M.needed),
  )));
  // Taking a crown under the Mantle (FROM-free: the decision passes the crown as zin_mantle_crown_target).
  effects.push(blk('zin_mantle_take', list(
    '# Scope: the holder; event target zin_mantle_crown_target is the crown. It joins as a chartered dominion under a Free Charter.',
    blk('event_target:zin_mantle_crown_target', list(
      blk('if', list(blk('limit', 'NOT = { is_subject_of = ROOT }'), blk('ROOT', 'puppet = event_target:zin_mantle_crown_target'))),
      'ROOT = { set_autonomy = { target = event_target:zin_mantle_crown_target autonomy_state = zin_autonomy_chartered_dominion } }',
      call('zin_aenor_set_charter', { charter: 3 }),
      'set_country_flag = zin_mantle_mantled',
      'set_variable = { zin_concord_loyalty = 60 }',
    )),
    blk('if', list(blk('limit', 'has_country_flag = zin_fall_begun'), call('zin_fall_add_gilt', { value: M.take_gilt }))),
    'zin_mantle_refresh = yes',
  )));
  return { triggers, effects, loc, crowns };
}

// ------------------------------------------------------------------------------------------------ the tree's helpers
export function reworkHelpers(D, { tagOf }) {
  const T = D.decisions, loc = {}, triggers = [], effects = [], cosmetics = {};
  const AEN = 'AEN', ARO = tagOf('Arcedor'), MIR = tagOf('Mirolon'), WEN = tagOf('Wennarith'), SFT = tagOf('Safeton'), FOT = tagOf('Fotan'), LER = tagOf('Lerendor');
  const fx = (id, comment, ...body) => effects.push(blk(id, list(`# ${comment}`, ...body)));
  const tr = (id, comment, ...body) => triggers.push(blk(id, list(`# ${comment}`, ...body)));
  const tip = (key, text) => { loc[key] = text; return `custom_effect_tooltip = ${key}`; };

  tr('zin_aenor_captains_held', 'The Marcher Captains do not rise (mech_aenor_fall reads it): the Regency pays them, or they swore to an iron hand.',
    'OR = {\n\thas_country_flag = zin_aenor_captains_bought\n\tAND = {\n\t\thas_country_flag = zin_aenor_captains_oath\n\t\tzin_crown_hand_iron = yes\n\t}\n}');
  tr('zin_aenor_mirolon_beset', 'Mirolon is at war with Volgan\'s realm.', `country_exists = ${MIR}`, `${MIR} = {\n\thas_war = yes\n\tany_enemy_country = { zin_is_volgan = yes }\n}`);
  tr('zin_aenor_strait_hostile', 'Lerendor holds Aenor in contempt on the strait (strait standing -40 or below).', `country_exists = ${LER}`, `${LER} = { check_variable = { zin_strait_standing < -39 } }`);

  fx('zin_aenor_honest_court', 'Reform the Court: the vain King\'s pricing ends and the Golden Charters close.',
    'clr_country_flag = zin_aenor_golden_charters_open', 'set_country_flag = zin_aenor_honest_court',
    blk('if', list(blk('limit', 'has_idea = zin_fall_vain_king'), 'remove_ideas = zin_fall_vain_king')), tip('zin_aenor_honest_court_tt', 'The Golden Charters are no longer sold, and the King no longer pays for his vanity.'));
  fx('zin_aenor_king_sobers', 'Poison in the Cup: the vain King is vain no longer.', 'set_country_flag = zin_aenor_king_sober',
    blk('if', list(blk('limit', 'has_idea = zin_fall_vain_king'), 'remove_ideas = zin_fall_vain_king')));
  fx('zin_aenor_merovan_serves', 'The Keeper\'s Seals: Merovan takes the political seat; Temple Favour rises each month while he serves (the monthly tick).',
    blk('if', list(blk('limit', 'NOT = { has_character = zin_merovan }'), 'recruit_character = zin_merovan')), 'activate_advisor = zin_merovan_adv', 'set_country_flag = zin_aenor_merovan_serves',
    tip('zin_aenor_merovan_serves_tt', 'While Merovan serves, the Houses\' favour at court rises every month.'));
  fx('zin_aenor_merovan_leaves', 'Merovan leaves the government.', 'clr_country_flag = zin_aenor_merovan_serves', 'set_country_flag = zin_aenor_merovan_gone',
    blk('if', list(blk('limit', 'has_character = zin_merovan'), 'remove_advisor_role = { character = zin_merovan slot = political_advisor }')),
    tip('zin_aenor_merovan_leaves_tt', 'Merovan, Keeper of the Seals, leaves the King\'s council.'));
  loc.zin_aenor_king_sobered_name = 'Edranel the Sobered';
  fx('zin_aenor_king_reborn', 'The Golden King Reborn: the King takes his new name.', 'set_country_flag = zin_aenor_king_reborn',
    blk('if', list(blk('limit', 'has_character = AEN_zin_ruler'), 'set_character_name = { character = AEN_zin_ruler name = zin_aenor_king_sobered_name }')), 'remove_ideas = zin_fall_vain_king');
  fx('zin_aenor_buy_the_captains', 'Buy the Captains: the Regency pays 50 gold a month (the monthly tick); the captains stay sworn while it pays.',
    'set_country_flag = zin_aenor_captains_bought', tip('zin_aenor_buy_the_captains_tt', `The Marcher Captains do not rise while the Regency pays them ${T.captains_pay.gold} gold each month.`));
  fx('zin_aenor_eronel_unites_arcedor', 'The Regency\'s Candidate: an Arcedor sworn under Eronel is held in personal union with the crown.',
    blk('if', list(blk('limit', `country_exists = ${ARO}\n${ARO} = { is_subject_of = ROOT }`), `${ARO} = { set_country_flag = zin_aenor_eronel_union }`, `set_autonomy = { target = ${ARO} autonomy_state = zin_autonomy_sworn_realm }`)),
    tip('zin_aenor_eronel_unites_arcedor_tt', 'If Arcedor is sworn to the crown, it is held in union under its own prince, the new King.'));
  fx('zin_aenor_wargoal_pretenders', 'Crush the Pretenders: a war goal on every claimant to Parim, except an Arcedor whose prince is the Regency\'s king.',
    blk('every_country', list(blk('limit', `has_country_flag = zin_fall_claimant\nNOT = { has_war_with = ROOT }\nNOT = {\n\tAND = {\n\t\toriginal_tag = ${ARO}\n\t\tROOT = { has_country_flag = zin_reign_eronel_crowned }\n\t}\n}`),
      'ROOT = { create_wargoal = { type = annex_everything target = PREV } }')),
    tip('zin_aenor_wargoal_pretenders_tt', 'We gain a war goal on every claimant to the crown.'));
  // The plan's cosmetic tags (flags by the assets lead, dd590d6e6: gfx/flags/<id>.tga with medium/ and small/) and their party names.
  fx('zin_aenor_gilded_crown', 'A Crown Kept for No King: the Regency rules by law under the Gilded Crown.', eachGov(g => `set_party_name = { ideology = ${g} long_name = zin_aenor_party_gilded_long name = zin_aenor_party_gilded }`), 'set_country_flag = zin_aenor_fifth_regency', 'set_cosmetic_tag = zin_cosmetic_aenor_gilded',
    tip('zin_aenor_gilded_crown_tt', 'The Regency rules as the Gilded Crown, and the Long Mending of the next age belongs to it.'));
  Object.assign(loc, { zin_aenor_party_gilded: 'The Gilded Crown', zin_aenor_party_gilded_long: 'The Regency of the Gilded Crown' }, cosmeticLoc('zin_cosmetic_aenor_gilded', 'The Gilded Crown', 'Aenoran'));
  fx('zin_aenor_jubilee_renewals', 'The Jubilee of the Crown: every held realm renews (loyalty +10) and turns the Lamp\'s envoys away (two footholds lost).',
    blk('every_country', list(blk('limit', 'zin_fall_held = yes\nzin_aenor_oath_of_prev = yes'), call('zin_aenor_add_concord_loyalty', { value: 10 }), call('zin_afrit_add_footholds', { value: -2 }))),
    tip('zin_aenor_jubilee_renewals_tt', 'Every realm of the Oath renews its oath: its loyalty rises and the Lamp\'s envoys find less welcome there.'));
  fx('zin_aenor_mirolon_exile_court', 'The Exile Court of Mirolon: Mirolon\'s court sits at Parim, and Aenor claims the pass-lands it lost.',
    blk(MIR, `become_exiled_in = { target = ROOT legitimacy = 50 }`),
    blk('every_state', list(blk('limit', `zin_state_has_owner = yes\nis_core_of = ${MIR}\nNOT = { is_owned_by = ${MIR} }`), 'add_claim_by = ROOT')),
    tip('zin_aenor_mirolon_exile_court_tt', 'Mirolon\'s court goes into exile at Parim, and we claim every land of Mirolon that it has lost.'));
  fx('zin_aenor_proof_of_blood_shown', 'Proof of Blood: every held realm and old crown hears the proof; the Heir is weighed first at the next crack, and the crowns lean to the Mantle.',
    'set_global_flag = zin_fall_heir_first', call('zin_mantle_add_right', { crown: 0, value: 20 }),
    tip('zin_aenor_proof_of_blood_shown_tt', 'Every realm of the Oath and every old crown hears the proof: at each realm\'s next crack, the Heir\'s side is weighed first.'));
  fx('zin_aenor_free_crowns', 'The Speakers\' Council: the Speakers of the Oath rule.', 'set_party_name = { ideology = wild long_name = zin_aenor_party_free_crowns_long name = zin_aenor_party_free_crowns }', 'set_cosmetic_tag = zin_cosmetic_aenor_speakers');
  Object.assign(loc, { zin_aenor_party_free_crowns: 'The Speakers\' Council', zin_aenor_party_free_crowns_long: 'The Speakers of the Oath of Equals' }, cosmeticLoc('zin_cosmetic_aenor_speakers', 'Aenor of the Speakers', 'Aenoran'));
  fx('zin_aenor_equal_tolls_accept', 'Equal Tolls (the target\'s scope): Safeton joins the Oath\'s league; Lerendor\'s strait standing rises.',
    blk('if', list(blk('limit', `original_tag = ${SFT}`), blk(AEN, list(blk('if', list(blk('limit', 'is_faction_leader = yes'), `add_to_faction = ${SFT}`)))))),
    blk('if', list(blk('limit', `original_tag = ${LER}`), call('zin_leren_add_strait_standing', { value: 20 }))));
  fx('zin_aenor_safeton_joins', 'The Toll Bargain (Safeton\'s scope): it joins Aenor\'s league and pays the crown its share of the toll.',
    blk(AEN, list(blk('if', list(blk('limit', 'is_faction_leader = yes'), `add_to_faction = ${SFT}`)), 'set_country_flag = zin_aenor_safeton_tolls')),
    tip('zin_aenor_safeton_joins_tt', `Safeton joins Aenor's league, and Parim takes ${T.safeton_gold} gold of its tolls every month.`));
  fx('zin_aenor_kin_oath_sworn', 'The Kin-Oath (the settler crown\'s scope): Aenor guarantees it, its grudge falls, and it refuses the Crossing\'s pledge call.',
    `${AEN} = { give_guarantee = PREV }`, call('zin_west_add_grudge', { value: T.kin_oath.grudge }), 'set_country_flag = zin_west_kin_oath');
  fx('zin_aenor_claims_of_discovery', 'The Claims of Discovery: claims on two of Wennarith\'s coastal states.',
    'set_temp_variable = { zin_claims = 0 }',
    blk('every_state', list(blk('limit', `is_owned_by = ${WEN}\nis_coastal = yes\nNOT = { is_claimed_by = ROOT }`), blk('if', list(blk('limit', 'check_variable = { zin_claims < 2 }'), 'add_claim_by = ROOT', 'add_to_temp_variable = { zin_claims = 1 }')))),
    tip('zin_aenor_claims_of_discovery_tt', 'We claim two coastal lands of Wennarith.'));
  fx('zin_aenor_old_rights_cores', 'The Old Rights Kept: cores on every claimed state the branch won back that the crown now owns.',
    blk('every_owned_state', list(blk('limit', 'is_claimed_by = ROOT\nNOT = { is_core_of = ROOT }'), 'add_core_of = ROOT')),
    tip('zin_aenor_old_rights_cores_tt', 'Every land the crown has won back by its old rights becomes a core of the realm.'));
  fx('zin_aenor_fotan_homage', 'The Double Charter (Fotan\'s scope): it swears homage to Aenor as a tributary hold.',
    blk(AEN, list(`puppet = ${FOT}`, `set_autonomy = { target = ${FOT} autonomy_state = zin_autonomy_tributary_hold }`)));
  // Three march captains (characters written by characters()): recruited with the Host's camp flag, so they ride with the Host in a rising.
  fx('zin_aenor_merit_captains', 'Commissions by Merit: three march captains are given corps (they follow the Host in a rising).',
    ...MERIT.map(c => list(blk('if', list(blk('limit', `NOT = { has_character = ${c.id} }`), `recruit_character = ${c.id}`)), `${c.id} = { set_character_flag = zin_aenor_camp_host }`)),
    'set_country_flag = zin_aenor_merit_captains',
    tip('zin_aenor_merit_captains_tt', 'Three captains of the marches each take a host of their own to lead. In a rising they ride with the Host.'));
  for (const c of MERIT) loc[c.id] = c.name;
  fx('zin_aenor_captains_party', 'The Captains\' Rule: the ruling party is the Captains\' Regency.', eachGov(g => `set_party_name = { ideology = ${g} long_name = zin_aenor_party_captains_long name = zin_aenor_party_captains }`));
  Object.assign(loc, { zin_aenor_party_captains: 'The Captains\' Regency', zin_aenor_party_captains_long: 'The Regency of the Marcher Captains' });
  fx('zin_aenor_clear_footholds', 'Open the Temple Vaults: the Houses lose every foothold in Aenor and its realms.',
    'set_variable = { zin_footholds = 0 }', blk('every_subject_country', 'set_variable = { zin_footholds = 0 }'), 'zin_afrit_refresh_houses = yes');
  fx('zin_aenor_war_footing', 'Mobilise the Realm: conscription and the economy go to war footing.',
    blk('if', list(blk('limit', 'NOT = { has_idea = extensive_conscription }'), 'add_ideas = extensive_conscription')),
    blk('if', list(blk('limit', 'NOT = { OR = { has_idea = partial_economic_mobilisation has_idea = war_economy has_idea = tot_economic_mobilisation } }'), 'add_ideas = partial_economic_mobilisation')));
  fx('zin_aenor_found_the_watch', 'Watchers on the Wall: the Watch of the Golden Cause is founded.', 'create_intelligence_agency = { name = zin_aenor_watch_name icon = GFX_zin_agency_logo_men_hands }');
  loc.zin_aenor_watch_name = 'The Watch of the Golden Cause';
  fx('zin_aenor_faction_influence', 'A member renewed its treaty: its influence in the Oath rises.', 'add_faction_influence_score = 25');
  fx('zin_aenor_mark_ruins', 'A Kingdom of Ruins: every state scarred in the war (on_state_control_changed) is marked as a ruin for the next age.',
    blk('every_owned_state', list(blk('limit', 'has_state_flag = zin_aenor_war_scarred'), 'set_state_flag = zin_aenor_ruin')));
  // Units the decisions raise (templates made on first use, as zin_aenor_raise_frontier_company does; they spawn at the capital).
  const raise = (id, comment, template, regiments, count = 1, extra = '') => fx(id, comment,
    blk('if', list(blk('limit', `NOT = { has_template = "${template}" }`), blk('division_template', list(`name = "${template}"`, 'division_names_group = ZIN_HOSTS_LAKE_AENORAN', blk('regiments', regiments.map(([u, x, y]) => `${u} = { x = ${x} y = ${y} }`).join('\n')))))),
    `capital_scope = {\n\tcreate_unit = {\n\t\tdivision = "name = \\"${template}\\" division_template = \\"${template}\\" start_experience_factor = 0.3 start_equipment_factor = 1"\n\t\towner = ROOT\n\t\tcount = ${count}\n\t}\n}`, extra);
  raise('zin_aenor_raise_oak_sworn', 'Raise the Oak-Sworn: one company of knights sworn beneath the Oath-Oak.', 'The Oak-Sworn', [['zin_men_knights', 0, 0], ['zin_men_knights', 0, 1], ['zin_men_rangers', 1, 0]]);
  raise('zin_aenor_raise_temple_wardens', 'Raise the Temple Wardens: the wardens of the Twelve, strong against the dead.', 'Wardens of the Twelve', [['zin_men_temple_wardens', 0, 0], ['zin_men_temple_wardens', 0, 1], ['zin_men_heavy_infantry', 1, 0]]);
  raise('zin_aenor_hire_grey_company', 'Hire the Grey Company: the sellsword order rides for a paid year.', 'The Grey Company', [['zin_men_heavy_infantry', 0, 0], ['zin_men_heavy_infantry', 0, 1], ['zin_men_cavalry', 1, 0]], T.grey_company.divisions, 'set_country_flag = zin_aenor_grey_company_hired');
  fx('zin_aenor_dismiss_grey_company', 'The Grey Company\'s year is out: its divisions leave.', 'clr_country_flag = zin_aenor_grey_company_hired', 'delete_unit_template_and_units = { division_template = "The Grey Company" disband = no }');
  fx('zin_aenor_kingson_watch_paid', 'Pay Kingson\'s Watch (Kingson\'s scope): forts on the states that face Zarghoroth, and two companies of the watch.',
    blk('every_owned_state', list(blk('limit', `any_neighbor_state = { is_owned_by = ${tagOf('Zarghoroth')} }`), 'add_building_construction = {\n\ttype = bunker\n\tlevel = 1\n\tinstant_build = yes\n\tprovince = {\n\t\tall_provinces = yes\n\t\tlimit_to_border = yes\n\t}\n}')),
    blk('if', list(blk('limit', 'NOT = { has_template = "The Kingson Watch" }'), blk('division_template', list('name = "The Kingson Watch"', 'division_names_group = ZIN_HOSTS_LAKE_AENORAN', blk('regiments', 'zin_men_infantry = { x = 0 y = 0 }\nzin_men_infantry = { x = 0 y = 1 }\nzin_men_archers = { x = 1 y = 0 }'))))),
    `capital_scope = {\n\tcreate_unit = {\n\t\tdivision = "name = \\"The Kingson Watch\\" division_template = \\"The Kingson Watch\\" start_experience_factor = 0.3 start_equipment_factor = 1"\n\t\towner = PREV\n\t\tcount = ${T.kingson_watch.divisions}\n\t}\n}`);
  // The Second Mantling (plan section 5.2, the formable): the holder is mantled; the crowns under it become its cores.
  loc.zin_aenor_party_mantled = 'The Mantle of Aen'; loc.zin_aenor_party_mantled_long = 'The Kingdom of Aen Under the Mantle';
  Object.assign(loc, cosmeticLoc('zin_cosmetic_aenor_mantled', 'The Mantled Kingdom of Aen', 'Aenoran'));
  fx('zin_mantle_proclaim', 'Proclaim the Second Mantling. Scope: the holder.', 'set_global_flag = zin_mantle_proclaimed', 'set_country_flag = zin_mantle_mantled_crown', 'set_cosmetic_tag = zin_cosmetic_aenor_mantled',
    eachGov(g => `set_party_name = { ideology = ${g} long_name = zin_aenor_party_mantled_long name = zin_aenor_party_mantled }`),
    blk('every_subject_country', list(blk('limit', 'has_country_flag = zin_mantle_mantled'), blk('every_owned_state', 'add_core_of = ROOT'))),
    call('zin_mantle_add_right', { crown: 0, value: D.mantle.proclaim.others_right }),
    blk('if', list(blk('limit', `NOT = { original_tag = ${AEN} }`), blk('random_state', list(blk('limit', 'zin_is_site_parim = yes\nis_owned_by = ROOT'), 'ROOT = { set_capital = { state = PREV } }')))),
    blk('if', list(blk('limit', `original_tag = ${AEN}`), 'zin_aenor_invite_free_dominions = yes')),
    tip('zin_mantle_proclaim_tt', 'The holder of Parim is mantled before the crowns: every crown under the Mantle becomes a core of the realm, and every crown not yet under it leans toward it.'));
  // The monthly tick (on_monthly_AEN): the Regency's pay to the captains, the mint and Safeton's tolls, and Merovan's favour.
  fx('zin_aenor_rework_monthly', 'The monthly tick of Aenor\'s rework.',
    blk('if', list(blk('limit', 'has_country_flag = zin_aenor_captains_bought'), blk('if', list(blk('limit', `check_variable = { zin_aenor_gold > ${T.captains_pay.gold - 1} }`), gold(-T.captains_pay.gold))), blk('else', 'clr_country_flag = zin_aenor_captains_bought'))),
    blk('if', list(blk('limit', 'has_country_flag = zin_aenor_royal_mint'), gold(T.mint_gold))),
    blk('if', list(blk('limit', `has_country_flag = zin_aenor_safeton_tolls\ncountry_exists = ${SFT}\n${SFT} = { is_in_faction_with = ROOT }`), gold(T.safeton_gold))),
    blk('if', list(blk('limit', 'has_country_flag = zin_aenor_merovan_serves\nhas_character = zin_merovan'), `add_to_variable = { zin_council_influence = ${num(T.merovan_favour_monthly)} }`, clamp('zin_council_influence', 0, 100))),
    blk('if', list(blk('limit', 'has_global_flag = zin_mantle_open'), 'zin_mantle_refresh = yes')),
    'zin_aenor_band_refresh = yes');
  // The Fifth Age band (restructure_addendum.md 10.3): it opens with the peoples' flag, any ending of the story events, or from 1 March 1760,
  // so that it never waits on the peoples' module (which ships off by default). Its outcome blocks read the Heir's crowning and the great
  // crack. Each gate refreshes the tree's layout once, the first month it is true (decision E4: these are the registry's refreshed names).
  tr('zin_aenor_fifth_age_open', 'The Fifth Age has begun for Aenor\'s tree.', blk('OR', list('has_global_flag = zin_ending_lost_cause',
    'has_global_flag = zin_ending_children_of_volgan', 'has_global_flag = zin_ending_ashen_throne', 'date > 1760.3.1')));
  fx('zin_aenor_band_refresh', 'The layout refresh of the Fifth Age band and its outcome blocks: once for each gate, the month it opens. Scope: Aenor.',
    ...[['zin_aenor_fifth_age_open = yes', 'age'], ['has_global_flag = zin_einar_crowned', 'heir'], ['has_global_flag = zin_fall_great_crack', 'crack']].map(([cond, k]) =>
      blk('if', list(blk('limit', `${cond}\nNOT = { has_country_flag = zin_aenor_band_seen_${k} }`), `set_country_flag = zin_aenor_band_seen_${k}`, 'mark_focus_tree_layout_dirty = yes'))));
  // The faction's goals and rules (the leader's call).
  for (const [id, goal] of [['zin_aenor_goal_charters_kept', 'zin_aenor_faction_goal_charters_kept'], ['zin_aenor_goal_oath_reborn', 'zin_aenor_faction_goal_oath_reborn'], ['zin_aenor_goal_common_defence', 'zin_aenor_faction_goal_common_defence']])
    fx(id, `The Oath takes the goal ${goal}.`, blk('if', list(blk('limit', 'is_faction_leader = yes'), `add_faction_goal = ${goal}`)));
  fx('zin_aenor_rule_leader_calls', 'The Common Army: only the faction leader calls the members to war.', blk('if', list(blk('limit', 'is_faction_leader = yes'), 'set_faction_rule = call_to_war_rule_faction_leader_only')));
  fx('zin_aenor_rule_free_join', 'The Oath of Equals: every free realm of the dominions may ask to join.', blk('if', list(blk('limit', 'is_faction_leader = yes'), 'set_faction_rule = zin_faction_rule_join_free_dominions')));
  // The Gilded Viceroy (plan section 13, block V; the Kingdom of Light is the Worshipdom under its proclaimed name, the lead's ruling
  // of 28 November 2026). The cosmetic Aenor of the Auric carries the Lamp's flag of Aenor (dd590d6e6), with the party names.
  const HUB = tagOf('Worshipdom'), V = T.viceroy;
  fx('zin_aenor_viceroy_oath', 'The Viceroy\'s Oath: the King rules for the Lamp as its viceroy (scope Aenor, a Sworn Realm of the Kingdom).',
    'set_country_flag = zin_aenor_of_the_auric', 'set_cosmetic_tag = zin_cosmetic_aenor_auric', eachGov(g => `set_party_name = { ideology = ${g} long_name = zin_aenor_party_viceroy_long name = zin_aenor_party_viceroy }`),
    tip('zin_aenor_viceroy_oath_tt', 'The King rules in Parim as the Viceroy of the Auric, and his court bears the Lamp\'s seals.'));
  Object.assign(loc, cosmeticLoc('zin_cosmetic_aenor_auric', 'Aenor of the Auric', 'Aenoran'));
  Object.assign(loc, { zin_aenor_party_viceroy: 'The Viceroy\'s Court', zin_aenor_party_viceroy_long: 'The Court of the Viceroy of the Auric', zin_aenor_party_unbowed: 'The Unbowed Crown', zin_aenor_party_unbowed_long: 'The Crown of Aen Unbowed' });
  fx('zin_aenor_cause_floor', 'Argument zin_arg_value: the Golden Cause is raised to at least this (scope Aenor).', takeArgs('value'),
    blk('if', list(blk('limit', 'check_variable = { zin_aenor_lost_cause < zin_value }'), 'set_variable = { zin_aenor_lost_cause = zin_value }')));
  fx('zin_aenor_break_the_lamp', 'Break the Lamp: the viceroy leaves the Kingdom, which wants its sword back (scope Aenor).',
    blk('if', list(blk('limit', `is_subject_of = ${HUB}`), `${HUB} = { set_autonomy = { target = ROOT autonomy_state = autonomy_free } }`,
      `${HUB} = { create_wargoal = { type = puppet_wargoal_focus target = ROOT } }`)),
    blk('if', list(blk('limit', 'has_cosmetic_tag = zin_cosmetic_aenor_auric'), 'drop_cosmetic_tag = yes')),
    'clr_country_flag = zin_aenor_of_the_auric', 'clr_country_flag = zin_light_golden_puppet', 'set_country_flag = zin_aenor_lamp_broken',
    eachGov(g => `set_party_name = { ideology = ${g} long_name = zin_aenor_party_unbowed_long name = zin_aenor_party_unbowed }`),
    `set_temp_variable = { zin_arg_value = ${V.break_footholds} }`, 'zin_afrit_add_footholds = yes',
    tip('zin_aenor_break_the_lamp_tt', `Aenor is no longer a Sworn Realm of the Kingdom of Light. The Kingdom gains a war goal to bring its viceroy back, and the Houses lose ${-V.break_footholds} footholds in Aenor.`));
  // Raise the Knights of the Auric: one crusader brigade of the Lamp's knights.
  raise('zin_aenor_raise_knights_auric', 'Raise the Knights of the Auric: the Lamp\'s knights ride for the viceroy.', 'Knights of the Auric', [['zin_men_knights', 0, 0], ['zin_men_knights', 0, 1], ['zin_men_heavy_infantry', 1, 0]], V.knights.divisions);
  // Carry the Auric: a realm brought to its knees by the viceroy's war kneels to the Lamp (read by the capitulation on_action).
  fx('zin_aenor_auric_carried', 'Carry the Auric (scope: the realm that capitulated to the viceroy): it kneels to the Lamp.',
    'clr_country_flag = zin_aenor_auric_target', `${HUB} = { save_event_target_as = zin_light_hub }`, 'zin_light_kneel = yes');
  return { triggers, effects, loc, cosmetics };
}
// The three captains of Commissions by Merit (portraits from the Lake Aenoran pool).
export const MERIT = [
  { id: 'zin_aenor_merit_aldric', name: 'Aldric of the Wall', portrait: 'GFX_zin_portrait_men_lake_aenoran_male_13', traits: 'trait_engineer' },
  { id: 'zin_aenor_merit_teodar', name: 'Teodar of the Fords', portrait: 'GFX_zin_portrait_men_lake_aenoran_male_14', traits: 'ambusher' },
  { id: 'zin_aenor_merit_haven', name: 'Haven of the Long March', portrait: 'GFX_zin_portrait_men_lake_aenoran_male_15', traits: 'organizer' },
];
export function characters() {
  return blk('characters', MERIT.map(c => blk(c.id, list(`name = ${c.id}`, blk('portraits', blk('army', `large = ${c.portrait}`)),
    blk('corps_commander', list(`traits = { ${c.traits} }`, 'skill = 3', 'attack_skill = 3', 'defense_skill = 3', 'planning_skill = 2', 'logistics_skill = 2'))))).join('\n'));
}

// ------------------------------------------------------------------------------------------------ faction goals
export function factionGoals() {
  const goal = (id, cat, completed, effect) => blk(id, list(`name = ${id}_name`, `description = ${id}_desc`, `category = ${cat}`, 'group = FOCUS_FILTER_CONSOLIDATION', blk('completed', completed), blk('complete_effect', effect), blk('ai_will_do', 'base = 10')));
  const text = [
    goal('zin_aenor_faction_goal_charters_kept', 'medium_term', 'NOT = {\n\tany_subject_country = {\n\t\tzin_aenor_is_concord_dominion = yes\n\t\tcheck_variable = { zin_concord_loyalty < 50 }\n\t}\n}\nany_subject_country = { zin_aenor_is_concord_dominion = yes }', 'add_faction_power_projection = 25\nadd_faction_initiative = 1'),
    goal('zin_aenor_faction_goal_oath_reborn', 'long_term', 'collection_size = {\n\tinput = {\n\t\tinput = game:scope\n\t\toperators = { faction_members }\n\t\tname = FACTION\n\t}\n\tvalue > 9\n}', 'add_faction_power_projection = 50\nadd_faction_initiative = 1\nset_country_flag = zin_aenor_oath_reborn'),
    goal('zin_aenor_faction_goal_common_defence', 'medium_term', 'has_war = yes\ncollection_size = {\n\tinput = {\n\t\tinput = game:scope\n\t\toperators = { faction_members }\n\t\tname = FACTION\n\t}\n\tvalue > 3\n}', 'add_faction_power_projection = 25'),
  ].join('\n');
  const loc = {
    zin_aenor_faction_goal_charters_kept_name: 'The Charters Kept', zin_aenor_faction_goal_charters_kept_desc: 'Every chartered realm of the Oath holds loyalty of 50 or more.',
    zin_aenor_faction_goal_oath_reborn_name: 'The Oath Reborn', zin_aenor_faction_goal_oath_reborn_desc: 'Ten realms stand in the Oath.',
    zin_aenor_faction_goal_common_defence_name: 'A Common Defence', zin_aenor_faction_goal_common_defence_desc: 'At least three realms stand in the Oath and fight its war together.',
  };
  return { text, loc };
}
