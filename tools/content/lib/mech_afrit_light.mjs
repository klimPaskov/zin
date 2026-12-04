// The Kingdom of Light, Aenor's fall tranche T4 (docs/plans/aenor_fall/plan.md section C; docs/aenor_fall.md; owner K143). The 1750
// crowning of Aurevan as King of Aenor has left the canon: on the historical path the Council's plot kills the Golden King on Aenor's
// 1755 floor, and when the hub would have taken his crown it proclaims the Kingdom of Light instead. The proclamation is one effect,
// zin_light_proclaim, reached three ways: the hub's answer to the Faithful's seals (zin_afrit.20), the hub's month when another camp
// rules a dead King's Aenor and the fall is far gone (AI), and the Council's decision Proclaim the Kingdom of Light (a player). Every
// realm of men of the Middle Lands is a fixed list of tags from the roster: no every-country iteration.
//   kingdomOfLight(D, T, roster) -> { effects, decisions, monthly, loc, counts }
import { list } from './mech_court_lib.mjs';

export function kingdomOfLight(D, T, roster) {
  const L = D.light, HUB = T.hub, AEN = T.aenor;
  const men = roster.filter(c => c.people === 'men' && c.region === 'middle_lands' && c.tag !== AEN).map(c => c.tag);
  if (men.length < 10) throw new Error(`mech_afrit light: only ${men.length} realms of men in the Middle Lands`);
  const [name, def, adj] = L.name;
  if (/lightsworn/i.test(adj)) throw new Error('mech_afrit light: the adjective is not Lightsworn (the lead, 14 November 2026)');
  const loc = [[L.cosmetic, name], [`${L.cosmetic}_DEF`, def], [`${L.cosmetic}_ADJ`, adj], ['zin_light_tt_proclaim', 'The temples proclaim one kingdom under the One God.']];
  // The fall is far enough gone: stage V or later, and the War of the Last Crowns or Einar's warning heeded in heededMin realms.
  const ripe = list(`check_variable = { global.zin_fall_stage > ${L.stageMin - 1} }`,
    `OR = {\n\thas_global_flag = zin_war_of_last_crowns\n\tcount_triggers = {\n\t\tamount = ${L.heededMin}\n${men.map(t => `\t\t${t} = { has_country_flag = zin_einar_heeded }`).join('\n')}\n\t}\n}`);
  const effects = {};
  effects.zin_light_proclaim = list(
    '# The Kingdom of Light is proclaimed, once. Scope: the hub. The Golden King, if he still lives, dies at the feast (the news zin_aenor.200);',
    '# the court kneels when the Aenor realm that holds Parim is ruled by the Faithful or its Temple Favour is high, and the hub annexes it',
    '# (a Golden Court camp strong enough rises first as the Gilded Remnant); otherwise the Kingdom rules from Lenlakron and the Aenor rump',
    '# stands. Every pledged realm of men becomes a Sworn Realm.',
    'custom_effect_tooltip = zin_light_tt_proclaim', 'hidden_effect = {',
    'if = {', 'limit = { NOT = { has_global_flag = zin_kingdom_of_light } }',
    'set_global_flag = zin_kingdom_of_light', 'set_global_flag = zin_fall_harvest_done', `set_cosmetic_tag = ${L.cosmetic}`,
    'zin_aenor_find_parim_realm = yes',
    // The Golden Puppet (the Worshipdom tree's The King Kneels, global flag zin_light_viceroy): the living King kneels and stays as the
    // Kingdom's viceroy; Aenor becomes a Sworn Realm instead of being annexed.
    `if = {\n\tlimit = {\n\t\thas_global_flag = zin_light_viceroy\n\t\tcountry_exists = ${AEN}\n\t\t${AEN} = {\n\t\t\tzin_aenor_king_alive = yes\n\t\t\tis_subject = no\n\t\t}\n\t}\n\t${AEN} = { set_country_flag = zin_light_golden_puppet }\n\tpuppet = ${AEN}\n\tset_autonomy = {\n\t\ttarget = ${AEN}\n\t\tautonomy_state = ${L.subject}\n\t}\n}`,
    'else_if = {', 'limit = {', 'has_event_target = zin_aenor_parim_realm',
    `event_target:zin_aenor_parim_realm = {\n\tOR = {\n\t\tzin_aenor_ruled_by_faithful = yes\n\t\thas_country_flag = zin_aenor_court_kneels\n\t\tcheck_variable = { zin_council_influence > ${L.kneelAt - 1} }\n\t}\n}`, '}',
    'set_global_flag = zin_light_from_parim',
    `event_target:zin_aenor_parim_realm = {\n\tsave_event_target_as = zin_light_kneeling\n\tif = {\n\t\tlimit = { zin_aenor_king_alive = yes }\n\t\tzin_aenor_open_succession = yes\n\t}\n\tif = {\n\t\tlimit = {\n\t\t\tcheck_variable = { zin_aenor_camp_court > ${L.campRise - 1} }\n\t\t\tNOT = { zin_aenor_ruled_by_court = yes }\n\t\t}\n\t\tset_temp_variable = { zin_arg_camp = 1 }\n\t\tzin_aenor_raise_camp = yes\n\t}\n}`,
    'annex_country = {\n\ttarget = event_target:zin_light_kneeling\n\ttransfer_troops = yes\n}',
    'if = {\n\tlimit = { has_event_target = zin_afrit_seat }\n\tevent_target:zin_afrit_seat = { country_event = { id = zin_afrit.22 days = 30 } }\n}',
    'if = {\n\tlimit = {\n\t\tcheck_variable = { global.zin_site_parim > 0 }\n\t\tany_owned_state = { zin_is_site_parim = yes }\n\t}\n\tmeta_effect = {\n\t\ttext = {\n\t\t\tset_capital = { state = [PARIM] }\n\t\t}\n\t\tPARIM = "[?global.zin_site_parim|0]"\n\t}\n\trandom_owned_state = {\n\t\tlimit = { zin_is_site_parim = yes }\n\t\tset_state_flag = zin_temples_turned\n\t}\n}',
    '}',
    `else_if = {\n\tlimit = { ${AEN} = { zin_aenor_king_alive = yes } }\n\tset_global_flag = zin_golden_king_dead\n\tnews_event = { id = zin_aenor.200 }\n}`,
    ...men.map(t => `if = {\n\tlimit = {\n\t\tcountry_exists = ${t}\n\t\t${t} = {\n\t\t\thas_country_flag = zin_lamp_pledged\n\t\t\tis_subject = no\n\t\t}\n\t}\n\tpuppet = ${t}\n\tset_autonomy = {\n\t\ttarget = ${t}\n\t\tautonomy_state = ${L.subject}\n\t}\n}`),
    'zin_afrit_refresh_graces = yes', 'news_event = { id = zin_afrit.21 }', '}', '}');

  // The hub's month (inside zin_afrit_monthly, the carrier's pulse): an AI hub proclaims once the King is dead, no Aenor realm is ruled
  // by the Faithful (that way waits for the seals and zin_afrit.20) and the fall is ripe; the historical and ambitious branches always,
  // the free branch at proclaimFree in a hundred, the patient branch never.
  const monthly = list('# The Kingdom of Light (Aenor\'s fall T4): the proclamation when another camp rules a dead King\'s Aenor.',
    'if = {', 'limit = {', 'zin_afrit_is_hub = yes', 'is_ai = yes', 'NOT = { has_global_flag = zin_kingdom_of_light }', 'NOT = { has_global_flag = zin_afrit_kingdom_behind_throne }',
    'has_global_flag = zin_golden_king_dead', 'zin_afrit_secret_kept = yes', `NOT = {\n\tany_country = {\n\t\tzin_aenor_is_realm = yes\n\t\tzin_aenor_ruled_by_faithful = yes\n\t}\n}`, ripe, '}',
    'if = {', 'limit = {\nOR = {\nzin_rules_ai_branch_afrit_historical = yes\nzin_rules_ai_branch_afrit_ashen = yes\n}\n}', 'zin_light_proclaim = yes', '}',
    'else_if = {', 'limit = { zin_rules_ai_branch_afrit_free = yes }', `random_list = {\n\t${L.ai.proclaimFree} = { zin_light_proclaim = yes }\n\t${100 - L.ai.proclaimFree} = { }\n}`, '}', '}');

  // A player's hub chooses the moment: the King may still live (he dies at the feast).
  const decisions = [{ id: 'zin_light_proclaim_kingdom', icon: 'crown_radiant', art: 'crown_radiant', title: 'Proclaim the Kingdom of Light',
    desc: 'The bread is given, the lamps are lit in every House, and the realms of men are tired of a crown that feasts while they bleed. At the next great feast at Parim the temples will proclaim one kingdom under the One God, with Aurevan as His Chosen.',
    visible: list('zin_afrit_is_hub = yes', 'NOT = { has_global_flag = zin_kingdom_of_light }', `check_variable = { global.zin_fall_stage > ${L.stageMin - 1} }`),
    available: list(ripe, 'zin_afrit_secret_kept = yes', 'NOT = { has_global_flag = zin_afrit_kingdom_behind_throne }'),
    effect: 'zin_light_proclaim = yes', ai: 'base = 0' }];
  return { effects, decisions, monthly, loc, counts: { realmsOfMen: men.length }, men };
}

// ------------------------------------------------------------------------------------------------ T4b: the promises and the Lamp
// Plan section C (the promises, kneeling, The Temples Turned) and F (the Seat of Whispers). Hub decisions on the fixed list of realms of men
// of the Middle Lands; the offer is answered by the realm in zin_afrit.63.
//   lampAndPromises(D, T, ctx) -> { effects, decisions, events, loc, counts }
//   ctx: { men (tags), tagOf (name -> tag), faiths (cultures_game.json faiths), grudges ([{ key, att, def }]) }
export function lampAndPromises(D, T, { men, tagOf, faiths, grudges }) {
  const L = D.light, O = L.offer, Pm = L.promises, Q = L.quarrel, HUB = T.hub;
  const faithKeys = Object.keys(faiths);
  for (const k of [...O.twelveFaiths, ...O.otherFaiths]) if (!faiths[k]) throw new Error(`mech_afrit light: no faith ${k}`);
  const deliverer = faiths.deliverer;
  if (!deliverer) throw new Error('mech_afrit light: no faith deliverer');
  const lake = O.lakeRealms.map(tagOf), kneelHist = O.historicalKneel.map(tagOf), never = O.historicalNever.map(tagOf), proud = Pm.blood.proud.map(tagOf);
  const effects = {};
  const anyFlag = ks => ks.length === 1 ? `has_country_flag = zin_faith_${ks[0]}` : `OR = {\n${ks.map(k => `\thas_country_flag = zin_faith_${k}`).join('\n')}\n}`;
  const anyTag = ts => `OR = {\n${ts.map(t => `\ttag = ${t}`).join('\n')}\n}`;

  // The Temples Turned: the realm's faith becomes the Deliverer's; its old faith is kept in zin_fall_old_faith for a later turn back (T5).
  effects.zin_light_turn_temples = list('# Scope: a realm that kneels to the Lamp. Its faith spirit and flag become the Deliverer\'s; stability falls, more where the old faith was of the Twelve.',
    'if = {', 'limit = { NOT = { has_country_flag = zin_faith_deliverer } }',
    'set_variable = { zin_fall_old_faith = zin_faith_id }',
    `if = {\n\tlimit = { ${anyFlag(O.twelveFaiths)} }\n\tadd_stability = ${O.stabilityTwelve}\n}\nelse = {\n\tadd_stability = ${O.stability}\n}`,
    ...faithKeys.filter(k => k !== 'deliverer').map(k => `if = {\n\tlimit = { has_country_flag = zin_faith_${k} }\n\tclr_country_flag = zin_faith_${k}${faiths[k].spirit_desc ? `\n\tremove_ideas = zin_faith_${k}` : ''}\n}`),
    'set_country_flag = zin_faith_deliverer', 'add_ideas = zin_faith_deliverer', `set_variable = { zin_faith_id = ${deliverer.id} }`, 'set_country_flag = zin_temples_turned', '}');

  // Kneeling: the pledge, the Lamp's allegiance, the temples and, once the Kingdom stands, the Sworn Realm.
  effects.zin_light_kneel = list('# Scope: a realm of men that accepts the Lamp. The hub is event_target:zin_light_hub.',
    'set_country_flag = zin_lamp_pledged',
    'if = {', 'limit = { has_country_flag = zin_fall_realm_of_men }', 'set_temp_variable = { zin_arg_side = 4 }', 'zin_fall_set_side = yes', '}',
    'zin_light_turn_temples = yes', `set_temp_variable = { zin_arg_value = ${O.footholds} }`, 'zin_afrit_add_footholds = yes',
    `if = {\n\tlimit = {\n\t\thas_global_flag = zin_kingdom_of_light\n\t\tis_subject = no\n\t\thas_event_target = zin_light_hub\n\t}\n\tsave_event_target_as = zin_light_kneeler\n\tevent_target:zin_light_hub = {\n\t\tpuppet = event_target:zin_light_kneeler\n\t\tset_autonomy = {\n\t\t\ttarget = event_target:zin_light_kneeler\n\t\t\tautonomy_state = ${L.subject}\n\t\t}\n\t}\n}`);

  // The answer's weights: the same terms for the kneeling and, negated, for the refusal (plan section C).
  const terms = [
    ...Array.from({ length: O.footholdCap }, (_, i) => [`check_variable = { zin_footholds > ${i + 0.999} }`, O.perFoothold]),
    ['always = yes', O.offset],
    [anyFlag(O.twelveFaiths), O.twelve], [anyTag(lake), O.lake], ['has_war = yes', O.atWar], [anyFlag(O.otherFaiths), O.other],
    [`zin_fall_held = yes\ncheck_variable = { zin_concord_loyalty < ${O.hollowCrownBelow} }`, O.hollowCrown], ['has_government = wild', O.wild],
    ...O.regardSteps.map(s => [`check_variable = { zin_einar_regard > ${s - 1} }`, O.regardStep]),
  ];
  // The plan's chance, computed once when the offer arrives and clamped to O.clamp; the options read it as factors (kneel W, refuse 100 - W).
  effects.zin_light_lamp_weigh = list('# Scope: a realm offered the Lamp. Sets zin_light_lamp_w (the chance to kneel, clamped) and zin_light_lamp_r (100 minus it).',
    'set_variable = { zin_light_lamp_w = 0 }',
    ...terms.map(([c, v]) => `if = {\n\tlimit = {\n\t\t${c.replace(/\n/g, '\n\t\t')}\n\t}\n\tadd_to_variable = { zin_light_lamp_w = ${v} }\n}`),
    `clamp_variable = { var = zin_light_lamp_w min = ${O.clamp[0]} max = ${O.clamp[1]} }`,
    'set_variable = { zin_light_lamp_r = 100 }', 'subtract_from_variable = { zin_light_lamp_r = zin_light_lamp_w }');
  const kneelAi = list('base = 1', 'modifier = {\n\tfactor = zin_light_lamp_w\n}', `modifier = {\n\tfactor = 0\n\tzin_rules_is_historical = yes\n\t${anyTag(never).replace(/\n/g, '\n\t')}\n}`);
  const refuseAi = list('base = 1', 'modifier = {\n\tfactor = zin_light_lamp_r\n}', `modifier = {\n\tfactor = 0\n\tzin_rules_is_historical = yes\n\t${anyTag(kneelHist).replace(/\n/g, '\n\t')}\n}`);
  const events = [{ id: 63, kind: 'country', title: 'The Lamp Is Offered', picture: 'beat_veil_houses', immediate: 'hidden_effect = { zin_light_lamp_weigh = yes }',
    desc: 'Priests of the Houses of the First Light have come before our council with a lamp and a loaf. The One God, they say, asks nothing of us that the Houses have not already given: only that our temples light His lamp, and that our lords stand with His Chosen when the realms of men are made one. The old priests have left the hall.',
    options: [
      { key: 'a', text: 'We kneel to the Lamp.', ai: kneelAi, effect: list('FROM = { save_event_target_as = zin_light_hub }', 'zin_light_kneel = yes') },
      { key: 'b', text: 'Our temples keep their own gods.', ai: refuseAi, effect: list(`set_country_flag = { flag = zin_light_lamp_refused value = 1 days = 365 }`, `set_temp_variable = { zin_arg_value = ${O.refuseFootholds} }`, 'zin_afrit_add_footholds = yes') },
    ] }];

  const hub = 'zin_afrit_is_hub = yes';
  const kept = `has_country_flag = zin_light_promise_kept`;
  const keep = `set_country_flag = { flag = zin_light_promise_kept value = 1 days = ${Pm.promiseDays} }`;
  const foot = v => list(`set_temp_variable = { zin_arg_value = ${v} }`, 'zin_afrit_add_footholds = yes');
  const notHist = (f = 0) => `modifier = {\n\tfactor = ${f}\n\tzin_rules_is_historical = no\n}`;
  void notHist;
  const decisions = [
    { id: 'zin_light_offer_lamp', icon: 'house_first_light', art: 'house_first_light', title: 'Offer the Lamp to [FROM.GetName]',
      desc: 'The Houses have fed [FROM.GetName], healed it and taught its children. The priests ask whether its temples will light the lamp of the One God.',
      targets: men, target: `FROM = {\n\tNOT = { has_country_flag = zin_lamp_pledged }\n\tNOT = { has_country_flag = zin_light_lamp_refused }\n\tNOT = { is_subject_of = ROOT }\n\tOR = {\n\t\tcheck_variable = { zin_footholds > ${O.minFootholds - 0.001} }\n\t\tAND = {\n\t\t\t${kept}\n\t\t\tcheck_variable = { zin_footholds > ${O.minFootholds - 1.001} }\n\t\t}\n\t}\n}`,
      rootTrigger: list(hub, 'zin_afrit_secret_kept = yes'), cost: O.cost, cooldown: O.cooldown,
      effect: 'FROM = { country_event = { id = zin_afrit.63 } }',
      ai: list(`base = ${O.ai.base}`, `modifier = {\n\tadd = ${O.ai.perFoothold * 5}\n\tFROM = { check_variable = { zin_footholds > 4.999 } }\n}`, `modifier = {\n\tfactor = 0\n\tzin_rules_is_historical = yes\n\tFROM = {\n\t\t${anyTag(never).replace(/\n/g, '\n\t\t')}\n\t}\n}`) },
    { id: 'zin_light_bread_of_the_houses', icon: 'granary', art: 'granary', title: 'Bread of the Houses for [FROM.GetName]',
      desc: 'Where war or want has broken a realm\'s patience with its own lords, the Houses come with carts of bread and ask for nothing. Nothing yet.',
      targets: men, target: `FROM = {\n\tOR = {\n\t\thas_war = yes\n\t\thas_stability < ${Pm.bread.stabilityBelow}\n\t}\n}`, rootTrigger: list(hub, 'zin_afrit_secret_kept = yes', 'has_country_flag = zin_worshipdom_houses_open'),
      cost: Pm.bread.cost, cooldown: Pm.bread.cooldown,
      effect: `FROM = {\n\tadd_stability = ${Pm.bread.stability}\n\t${foot(Pm.bread.footholds).replace(/\n/g, '\n\t')}\n\t${keep}\n\tif = {\n\t\tlimit = { has_variable = zin_concord_loyalty }\n\t\tset_temp_variable = { zin_arg_value = ${Pm.bread.loyalty} }\n\t\tzin_aenor_add_concord_loyalty = yes\n\t}\n}`,
      ai: list(`base = ${Pm.ai.bread}`, `modifier = {\n\tfactor = ${Pm.ai.historical}\n\tzin_rules_is_historical = yes\n}`) },
    { id: 'zin_light_peace_of_the_lamp', icon: 'handshake_oath', art: 'handshake_oath', title: 'The Peace of the Lamp for [FROM.GetName]',
      desc: 'The Houses stand between two old enemies and will not move: the priests sit in the fords with their lamps until both sides go home. Both remember who made the peace.',
      targets: grudges.map(g => g.att), target: `FROM = {\n\tOR = {\n${grudges.map(g => `\t\tAND = {\n\t\t\ttag = ${g.att}\n\t\t\thas_war_with = ${g.def}\n\t\t}`).join('\n')}\n\t}\n}`,
      rootTrigger: list(hub, 'zin_afrit_secret_kept = yes'), cost: Pm.peace.cost, cooldown: Pm.peace.cooldown,
      effect: list(...grudges.map(g => `if = {\n\tlimit = {\n\t\tFROM = { tag = ${g.att} }\n\t\t${g.att} = { has_war_with = ${g.def} }\n\t}\n\t${g.att} = {\n\t\twhite_peace = ${g.def}\n\t\t${foot(Pm.peace.footholds).replace(/\n/g, '\n\t\t')}\n\t\t${keep}\n\t}\n\t${g.def} = {\n\t\t${foot(Pm.peace.footholds).replace(/\n/g, '\n\t\t')}\n\t\t${keep}\n\t}\n}`),
        `set_temp_variable = { zin_arg_value = ${Pm.peace.veil} }`, 'zin_afrit_add_veil = yes'),
      ai: list(`base = ${Pm.ai.peace}`) },
    { id: 'zin_light_blood_of_the_first_men', icon: 'banner_league', art: 'banner_league', title: 'Blood of the First Men in [FROM.GetName]',
      desc: 'The priests preach in the halls of [FROM.GetName] that the glory of the First Men will return to those who kneel. The young lords listen; the old ones remember Aen\'s banners and listen too.',
      targets: men, target: 'FROM = { NOT = { has_country_flag = zin_lamp_pledged } }', rootTrigger: list(hub, 'zin_afrit_secret_kept = yes'),
      cost: Pm.blood.cost, cooldown: Pm.blood.cooldown,
      effect: `FROM = {\n\tadd_war_support = ${Pm.blood.warSupport}\n\t${foot(Pm.blood.footholds).replace(/\n/g, '\n\t')}\n\tif = {\n\t\tlimit = {\n\t\t\tOR = {\n${proud.map(t => `\t\t\t\ttag = ${t}`).join('\n')}\n\t\t\t\thas_country_flag = zin_fall_claimant\n\t\t\t\thas_country_flag = zin_fall_crowned\n\t\t\t}\n\t\t}\n\t\t${foot(Pm.blood.proudFootholds).replace(/\n/g, '\n\t\t')}\n\t}\n\t${keep}\n}`,
      ai: list(`base = ${Pm.ai.blood}`, `modifier = {\n\tfactor = 2\n\tFROM = {\n\t\tOR = {\n${proud.map(t => `\t\t\ttag = ${t}`).join('\n')}\n\t\t\thas_country_flag = zin_fall_claimant\n\t\t\thas_country_flag = zin_fall_crowned\n\t\t}\n\t}\n}`) },
    { id: 'zin_light_wake_old_quarrel', icon: 'scroll_sealed', art: 'scroll_sealed', title: 'Wake an Old Quarrel in [FROM.GetName]',
      desc: 'A word in the right ear at the right feast: the herds that were never paid for, the border stone that moved. The Seat of Whispers has a long memory for other people\'s grievances.',
      targets: grudges.map(g => g.att), target: `FROM = {\n\tOR = {\n${grudges.map(g => `\t\tAND = {\n\t\t\ttag = ${g.att}\n\t\t\tNOT = { has_global_flag = zin_fall_grudge_active_${g.key} }\n\t\t}`).join('\n')}\n\t}\n}`,
      rootTrigger: list(hub, 'zin_afrit_secret_kept = yes', 'has_country_flag = zin_worshipdom_whispers_open'), cost: Q.cost, cooldown: Q.cooldown,
      effect: list(...grudges.map(g => `if = {\n\tlimit = { FROM = { tag = ${g.att} } }\n\tadd_to_variable = { global.zin_fall_grudge_heat_${g.key} = ${Q.heat} }\n}`),
        `set_temp_variable = { zin_arg_value = ${Q.veil} }`, 'zin_afrit_add_veil = yes',
        `random_list = {\n\t${Q.failChance} = {\n\t\tset_temp_variable = { zin_arg_value = ${Q.failVeil} }\n\t\tzin_afrit_add_veil = yes\n\t\tFROM = { add_opinion_modifier = { target = ROOT modifier = zin_light_quarrel_seen } }\n\t}\n\t${100 - Q.failChance} = { }\n}`),
      ai: list(`base = ${Q.ai}`, `modifier = {\n\tfactor = 0\n\tcheck_variable = { global.zin_afrit_veil < 40 }\n}`) },
  ];
  const loc = [['zin_light_quarrel_seen', 'The Houses Stirred Our Quarrel']];
  return { effects, decisions, events, loc, opinions: { zin_light_quarrel_seen: -20 }, counts: { offers: men.length, promises: 3, kneelTerms: terms.length } };
}

// ------------------------------------------------------------------------------------------------ T4c: the pact debt and the flight
// Plan section F (the mutual silence, K143) and C (the flight east releases Aenor under the Captains' Regency).
//   pactAndFlight(D, T, { tagOf }) -> { effects, decisions, events, monthly }
export function pactAndFlight(D, T, { tagOf }) {
  const L = D.light, P = L.pact, HUB = T.hub, AEN = T.aenor, NET = tagOf(P.nether);
  const effects = {};
  effects.zin_light_release_aenor = list('# Scope: any (the flight east). The Kingdom releases Aenor from its cores when the court had knelt to it.',
    'if = {', 'limit = {', 'has_global_flag = zin_light_from_parim', `NOT = { country_exists = ${AEN} }`, `country_exists = ${HUB}`, '}',
    `${HUB} = { release = ${AEN} }`,
    `${AEN} = {\n\tset_variable = { zin_aenor_ruling_camp = 5 }\n\trecruit_character = zin_aenor_captains_regency\n\tpromote_character = zin_aenor_captains_regency\n\tset_country_flag = zin_light_released\n\tcountry_event = { id = zin_afrit.64 }\n}`, '}');
  // The debt: the hunt's count of pact creatures sent, less what was paid; read in the hub's month.
  const monthly = list('# The mutual silence (Aenor\'s fall T4c): the Nether asks its price when the debt reaches the line.',
    'if = {', 'limit = {', 'zin_afrit_is_hub = yes', 'has_variable = global.zin_hunt_n_pact', 'NOT = { has_country_flag = zin_light_nether_asked }', `country_exists = ${NET}`, '}',
    `set_variable = { global.zin_afrit_pact_debt = global.zin_hunt_n_pact }`, `multiply_variable = { global.zin_afrit_pact_debt = ${P.perPact} }`,
    'subtract_from_variable = { global.zin_afrit_pact_debt = global.zin_afrit_pact_paid }',
    `if = {\n\tlimit = { check_variable = { global.zin_afrit_pact_debt > ${P.line - 1} } }\n\tset_country_flag = { flag = zin_light_nether_asked value = 1 days = ${P.demandDays} }\n\tcountry_event = { id = zin_afrit.65 }\n}`, '}');
  const paid = `add_to_variable = { global.zin_afrit_pact_paid = ${P.line} }`;
  const events = [
    { id: 64, kind: 'country', title: 'The Captains Hold Parim', picture: 'beat_parim_crown',
      desc: 'The priests have gone east with their lamps and their gold, and the great temple of Parim stands with its doors open and nobody inside. The frontier captains rode into the city before the bells had stopped. They hold it in the name of a crown that has no king, and they will hold it until Aenor has one.',
      options: [{ key: 'a', text: 'Aenor stands.' }] },
    { id: 65, kind: 'country', private: true, title: 'A Price from the Deep', picture: 'beat_seals',
      desc: 'The creatures that hunt the stranger on the roads came from no House. Their makers in the Nether have sent their reckoning: the debt of the pacts is due. They write politely, and they remind us that they know a name we would rather not hear spoken, as we know one they would rather keep.',
      options: [
        { key: 'a', text: 'Pay them in gold.', ai: P.ai.pay, trigger: `has_political_power > ${P.price - 1}`, effect: list(`add_political_power = -${P.price}`, paid) },
        { key: 'b', text: 'Let them ask again.', ai: P.ai.refuse, effect: list(`set_temp_variable = { zin_arg_value = ${P.refuseVeil} }`, 'zin_afrit_add_veil = yes', paid) },
      ] },
    // reveals: its immediate drops the veil to 0, which unmasks Afrit (zin_afrit_reveal) before the event shows, so the gated unmasking
    // picture never shows ahead of its flag (icon catalog rule 4).
    { id: 66, kind: 'country', private: true, title: 'The Nether Speaks', picture: 'beat_veil_unmasking', reveals: ['zin_afrit_revealed'],
      desc: 'We spoke the name of the Nether\'s lord, and its host turned back. Now the Nether has spoken ours. The tale runs ahead of every courier: in the markets of the East and the halls of the West, men are saying what the Deliverer is.',
      options: [{ key: 'a', text: 'Let them say it.' }] },
  ];
  const decisions = [{ id: 'zin_light_speak_the_name', icon: 'seal_wax', art: 'seal_wax', title: 'Speak the Name of the Nether\'s Lord',
    desc: 'We hold the true name of the lord of the Nether, as the Nether holds ours. Spoken before his host, it will turn the host back, once. Then the Nether will be free to speak.',
    visible: list('zin_afrit_is_hub = yes', `has_war_with = ${NET}`, 'NOT = { has_global_flag = zin_light_name_spoken }'),
    effect: list('set_global_flag = zin_light_name_spoken', `white_peace = ${NET}`, `country_event = { id = zin_afrit.66 days = ${P.nameDays} }`),
    ai: 'base = 0' }];
  // .66's effect: the veil falls to 0
  events[2].immediate = list('set_temp_variable = { zin_arg_value = -100 }', 'zin_afrit_add_veil = yes');
  return { effects, decisions, events, monthly, counts: { pact: 1 } };
}
