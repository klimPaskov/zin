// Aenor's tree rework: its decisions, missions and their events (docs/plans/aenor_rework/plan.md section 15). A focus opens each one with
// the country flag zin_aenor_open_<id> (the focus file sets it; the decision's visible block reads it). Rows of the plan that wait on
// a realm or place of data/aenor_places.json are not written until their entry is filled; rows owned by K180 C3 (the seat hold tools
// and the treaty breaks) are named in docs/plans/aenor_rework/c3_handoff.md and read the same open flags.
//   const d = reworkDecisions(D, ctx)   ctx = { tagOf, rows (roster), crowns (mantle() crowns), loc (Map), sprites }
// Returns { categories: text, decisions: text, events: text, eventIds: [id] }.
import { blk, list, num, call, writeDecision, writeEvent, category } from './mech_court_lib.mjs';
import { withSoldiers, soldiers } from './manpower.mjs';

export const NS = 'zin_aenor_rework';
const opened = id => `has_country_flag = zin_aenor_open_${id}`;
const gold = v => call('zin_economy_add_gold', { value: v });
const hasGold = v => `check_variable = { zin_aenor_gold > ${num(v - 1)} }`;
const hasPP = v => `has_political_power > ${num(v - 1)}`;
const hasArms = v => `has_equipment = { zin_arms_equipment > ${num(v - 1)} }`;

export function reworkDecisions(D, { tagOf, rows, crowns, loc, sprites }) {
  D = withSoldiers(D);   // soldier counts by the company (lib/manpower.mjs): the data stays in men
  const T = D.decisions, M = D.mantle, dec = {}, events = [];
  const add = (cat, d) => { (dec[cat] ??= []).push(d); };
  const ev = e => { const w = writeEvent(NS, e, loc); events.push(w.text); return w.id; };
  // A cost in gold and political power: one affordability test for the custom cost row and available; the effect pays.
  const price = (id, { pp = 0, g = 0, arms = 0 }) => {
    const parts = [pp && `${pp} £pol_power`, g && `${g} gold`, arms && `${arms} arms`].filter(Boolean);
    loc.set(`${id}_cost_tt_blocked`, `§R${parts.join(', ')}§!`);
    const costTrigger = list(pp ? hasPP(pp) : '', g ? hasGold(g) : '', arms ? hasArms(arms) : '');
    return { costTrigger, costText: parts.join(', '), check: blk('hidden_trigger', costTrigger),
      pay: list(pp ? `add_political_power = -${pp}` : '', g ? gold(-g) : '', arms ? `add_equipment_to_stockpile = { type = zin_arms_equipment amount = -${arms} }` : '') };
  };
  const AEN = 'zin_aenor_is_realm = yes';
  const men = rows.filter(c => c.region === 'middle_lands' && c.people === 'men' && c.tag !== 'AEN').map(c => c.tag);

  // ---------------------------------------------------------------------------------------------- categories
  const cats = {
    zin_aenor_cat_old_rights: { title: 'The Crown\'s Old Rights', desc: 'Lands the crown of Aen held before the Oath, and the rights it still keeps over them: pledges to redeem, watches to pay and old oaths to renew.', art: 'scroll_sealed', visible: `${AEN}\n${opened('old_rights')}` },
    zin_aenor_cat_temples: { title: 'The Temples of Parim', desc: 'The Houses of the First Light and the old temples of the Twelve both keep rolls of the faithful, and both have men to lend the crown.', art: 'temple_parim', visible: `${AEN}\nOR = {\n\t${opened('levy_rolls')}\n\t${opened('temple_wardens')}\n\t${opened('name_keepers_men')}\n}` },
    zin_aenor_cat_fronts: { title: 'The Five Fronts', desc: 'The western shore, the strait, the dead of the north, the Wall and the southern pass. Aenor cannot hold them all, and must choose where to stand.', art: 'war_council_map', visible: `${AEN}\n${opened('five_fronts')}` },
    zin_aenor_cat_viceroy: { title: 'The Viceroy\'s Seals', desc: 'The King rules in Parim for the Lamp. The Kingdom\'s seals open its armouries and its knights to him, and its quiet men watch what he does with them.', art: 'crown_radiant', visible: `${AEN}\n${opened('viceroy_seals')}\nNOT = { has_country_flag = zin_aenor_lamp_broken }` },
    zin_aenor_cat_south: { title: 'The South', desc: 'Mirolon\'s warnings, Herez\'s heron-watchers and the passes Volgan\'s host would take into the Middle Lands.', art: 'mountain_pass', visible: `${AEN}\nOR = {\n\t${opened('beacon_silver')}\n\t${opened('heron_watch')}\n\t${opened('answer_the_lamp')}\n}` },
    zin_aenor_cat_ring: { title: 'The Lake Ring', desc: 'Parim and the towns of the lake ring, chartered again as the first crowns were.', art: 'lake_town', visible: `${AEN}\nOR = {\n\t${opened('ring_charter')}\n\t${opened('ring_levy')}\n\t${opened('ring_walls')}\n\t${opened('court_lost_crown')}\n}` },
    zin_aenor_cat_mantle: { title: 'The Mantle of Aen', desc: 'Seven crowns knelt under Aen\'s cloak and kept their own laws. Each can be won back under the Mantle by its own law, one crown at a time.', art: 'crown_aen', visible: 'zin_mantle_is_holder = yes', ...(D.mantle.display_gui ? { scriptedGui: D.mantle.display_gui } : {}) },
  };
  const categories = Object.entries(cats).map(([id, c]) => category(id, { ...c, allowed: 'always = yes' }, loc, sprites)).join('\n');

  // ---------------------------------------------------------------------------------------------- the Scattered Crowns (15.1, this lane's rows)
  {
    const B = T.borrow_houses;
    const repay = { id: 'zin_aenor_repay_houses', icon: 'ledger_coins', title: 'Repay the Merchant Houses', desc: `The Houses lent the crown ${B.gain} gold and want ${B.repay} back before two years are out. The debt is paid the day the treasury holds it.`,
      allowed: AEN, available: hasGold(B.repay), activation: 'always = no', missionDays: B.days, effect: gold(-B.repay),
      timeoutEffect: list(call('zin_aenor_add_court_corruption', { value: B.fail_corruption }), call('zin_aenor_add_camp_support', { camp: 1, value: B.fail_court }), 'custom_effect_tooltip = zin_aenor_repay_houses_fail_tt'), ai: 'base = 1' };
    loc.set('zin_aenor_repay_houses_fail_tt', 'The Houses take their due in offices: the court grows more corrupt, and the Golden Court will remember it at the succession.');
    add('zin_fall_cat_crowns', repay);
    add('zin_fall_cat_crowns', { id: 'zin_aenor_borrow_houses', icon: 'coin_chest', title: 'Borrow from the Merchant Houses', desc: `The merchant princes of Parim will lend the crown ${B.gain} gold at once. They will want ${B.repay} back within two years, and they will not ask twice.`,
      visible: `${AEN}\n${opened('borrow_houses')}`, available: 'NOT = { has_active_mission = zin_aenor_repay_houses }', cooldown: B.cooldown,
      effect: list(gold(B.gain), 'activate_mission = zin_aenor_repay_houses'), ai: `base = 0\nmodifier = {\n\tadd = 5\n\tcheck_variable = { zin_aenor_gold < ${B.ai_below} }\n}` });
    const J = T.jubilee_coin, jp = price('zin_aenor_jubilee_coin', { g: J.gold });
    add('zin_fall_cat_crowns', { id: 'zin_aenor_jubilee_coin', icon: 'crown_gold', title: 'Strike the Jubilee Coin', desc: 'A gold piece with the King\'s face on one side and the Oath\'s seven crowns on the other, given out at every gate of Parim. It costs the mint dear, and every realm of the Oath sees it.',
      visible: `${AEN}\n${opened('jubilee_coin')}`, costTrigger: jp.costTrigger, costText: jp.costText, available: jp.check, cooldown: J.cooldown,
      effect: list(jp.pay, call('zin_fall_add_gilt', { value: J.gilt }), call('zin_aenor_add_court_corruption', { value: J.corruption })), ai: `base = 0\nmodifier = {\n\tadd = 3\n\tcheck_variable = { zin_fall_gilt < ${J.ai_gilt_below} }\n}` });
    const C = T.buy_crown_back, cp = price('zin_aenor_buy_crown_back', { pp: C.pp, g: C.gold });
    const back = ev({ id: 1, title: 'A Crown Bought Back', desc: 'The Regency of Parim offers our lords gold, titles and their old charter if they will send their crown to Parim again and be counted among the crowned realms of the Oath.', picture: 'golden_court',
      options: [
        { key: 'a', text: 'Take the Regency\'s gold.', ai: `base = 50\nmodifier = {\n\tfactor = 2\n\thas_opinion = { target = FROM value > ${C.opinion * 2 - 1} }\n}`, effect: list('FROM = { puppet = ROOT }', 'FROM = { set_autonomy = { target = ROOT autonomy_state = zin_autonomy_chartered_dominion } }', 'set_country_flag = zin_fall_crowned', call('zin_aenor_set_charter', { charter: 1 })) },
        { key: 'b', text: 'Our crown is not for sale.', ai: 50, effect: 'add_opinion_modifier = { target = FROM modifier = zin_aenor_opinion_gifts_refused }' },
      ] });
    add('zin_fall_cat_crowns', { id: 'zin_aenor_buy_crown_back', icon: 'tribute_chest', title: 'Buy Back the Crown of [FROM.GetName]', desc: 'The Regency sends gold to a crown that left the Oath, and asks it back.',
      targets: men, rootTrigger: `${AEN}\n${opened('buy_crown_back')}\nzin_aenor_ruled_by_court = yes`, target: `FROM = {\n\texists = yes\n\tis_subject = no\n\tzin_fall_realm_of_men = yes\n\tNOT = { has_war_with = ROOT }\n\thas_opinion = { target = ROOT value > ${C.opinion - 1} }\n}`,
      visible: `${AEN}\n${opened('buy_crown_back')}`, costTrigger: cp.costTrigger, costText: cp.costText, available: cp.check, cooldown: C.cooldown,
      effect: list(cp.pay, `FROM = { country_event = { id = ${back} } }`), ai: 'base = 2\nmodifier = {\n\tfactor = 0\n\tNOT = { zin_aenor_ruled_by_court = yes }\n}' });
    const G = T.grey_company, gp = price('zin_aenor_grey_company', { g: G.gold });
    const turn = ev({ id: 2, title: 'The Grey Company Turns', desc: 'The Grey Company\'s captains have counted the crown\'s coin and the crown\'s chances. They ride out of the camp at night, and their banners are not seen with ours again.', picture: 'generic_war',
      options: [{ key: 'a', text: 'Sellswords sell.', effect: 'add_war_support = -0.03' }] });
    add('zin_fall_cat_crowns', { id: 'zin_aenor_grey_company', icon: 'lone_sword', title: 'Hire the Grey Company', desc: 'The sellsword order of the Grey Company will ride for whoever pays a year in advance. They fight well while the coin lasts and the war goes well.',
      visible: `${AEN}\n${opened('grey_company')}`, costTrigger: gp.costTrigger, costText: gp.costText, available: `hidden_trigger = { ${gp.costTrigger} }\nOR = {\n\tzin_aenor_ruled_by_court = yes\n\thas_war = yes\n}`, cooldown: G.cooldown,
      effect: list(gp.pay, 'zin_aenor_hire_grey_company = yes', 'custom_effect_tooltip = zin_aenor_grey_company_tt'), days: G.days,
      remove: list('zin_aenor_dismiss_grey_company = yes', `if = {\n\tlimit = {\n\t\thas_war = yes\n\t\tsurrender_progress > 0.3\n\t}\n\tcountry_event = { id = ${turn} }\n}`),
      ai: `base = 0\nmodifier = {\n\tadd = 3\n\thas_war = yes\n\tcheck_variable = { zin_aenor_gold > ${G.ai_gold - 1} }\n}` });
    loc.set('zin_aenor_grey_company_tt', `Two Grey Company hosts ride with the crown for a year. If the war is going badly when the year is out, they may not ride home with us.`);
    const R = T.granaries, rp = price('zin_aenor_granaries', { g: R.gold });
    add('zin_aenor_cat_court', { id: 'zin_aenor_granaries', icon: 'granary', title: 'Open the Crown\'s Granaries', desc: 'The crown\'s granaries on the lake are opened to every realm of the Oath for a season. Bread given is loyalty kept.',
      visible: `${AEN}\n${opened('granaries')}`, costTrigger: rp.costTrigger, costText: rp.costText, available: rp.check, cooldown: R.cooldown,
      effect: list(rp.pay, call('zin_aenor_add_concord_loyalty_all', { value: R.loyalty }), `add_timed_idea = { idea = zin_aenor_granaries_open days = ${R.stability_days} }`), ai: 'base = 1' });
  }

  // ---------------------------------------------------------------------------------------------- the Crown's Old Rights (15.3, this lane's rows)
  {
    const S = T.shutter, sp = price('zin_aenor_shutter', { g: S.gold });
    const BLO = tagOf('Bloody Forest');
    add('zin_aenor_cat_old_rights', { id: 'zin_aenor_shutter', icon: 'scout_lantern', title: 'Shutter the Villages of [FROM.GetName]', desc: 'Lanterns at every door, shutters on every window and a watch that sleeps by day. The forest\'s beasts find the villages closed at dusk.',
      stateTarget: 'any', target: `FROM = {\n\tis_owned_by = ROOT\n\tany_neighbor_state = { is_owned_by = ${BLO} }\n\tNOT = { has_state_flag = zin_aenor_shuttered }\n}`,
      visible: `${AEN}\n${opened('shutter')}`, costTrigger: list(sp.costTrigger, `has_manpower > ${S.manpower - 1}`), costText: `${sp.costText}, ${S.manpower.toLocaleString('en-GB')} men`, available: `hidden_trigger = { ${sp.costTrigger} }\nhas_manpower > ${S.manpower - 1}`, cooldown: S.cooldown,
      effect: list(sp.pay, `add_manpower = -${S.manpower}`, `FROM = { set_state_flag = { flag = zin_aenor_shuttered days = ${S.days} value = 1 } }`, `FROM = { add_dynamic_modifier = { modifier = zin_aenor_shuttered_at_dusk days = ${S.days} } }`, call('zin_aenor_add_lost_cause', { value: S.cause })),
      ai: 'base = 1' });
    const K = T.kingson_watch, kp = price('zin_aenor_kingson_watch', { g: K.gold });
    const KIN = tagOf('Kingson');
    add('zin_aenor_cat_old_rights', { id: 'zin_aenor_kingson_watch', icon: 'fort_wall', title: 'Pay Kingson\'s Watch', desc: 'Kingson keeps the Wall\'s gates for the crown, and has not been paid for it in a generation. A season\'s pay puts its watchmen back on the towers.',
      visible: `${AEN}\n${opened('kingson_watch')}`, costTrigger: kp.costTrigger, costText: kp.costText, available: `hidden_trigger = { ${kp.costTrigger} }\ncountry_exists = ${KIN}\n${KIN} = { NOT = { has_war_with = ROOT } }`, cooldown: K.cooldown,
      effect: list(kp.pay, `${KIN} = {\n\tzin_aenor_kingson_watch_paid = yes\n}`), ai: `base = 0\nmodifier = {\n\tadd = 2\n\tNOT = { zin_rules_is_historical = yes }\n\tany_neighbor_country = { tag = ${tagOf('Zarghoroth')} }\n}` });
    const O = T.kin_oath, op = price('zin_aenor_kin_oath', { g: O.gold });
    const kinTargets = ['Kradlon', 'Saopon', 'Varnondor', 'Corogon'].map(tagOf);
    add('zin_aenor_cat_old_rights', { id: 'zin_aenor_kin_oath', icon: 'handshake_oath', title: 'Renew the Kin-Oath with [FROM.GetName]', desc: 'A grain ship and a letter in the King\'s hand: the founders\' oath, offered again.',
      targets: kinTargets, rootTrigger: `${AEN}\n${opened('kin_oath')}`, target: `FROM = {\n\texists = yes\n\tNOT = { has_country_flag = zin_west_kin_oath }\n\tNOT = { has_war_with = ROOT }\n\tcheck_variable = { zin_west_grudge < 41 }\n}`,
      visible: `${AEN}\n${opened('kin_oath')}`, costTrigger: op.costTrigger, costText: op.costText, available: op.check, cooldown: O.cooldown,
      effect: list(op.pay, 'FROM = { country_event = { id = zin_aenor.544 } }'), ai: `base = 2\nmodifier = {\n\tfactor = 0\n\tFROM = { check_variable = { zin_west_grudge > ${O.ai_grudge} } }\n}` });
  }

  // ---------------------------------------------------------------------------------------------- the Oath of Parim and the Golden Cause (15.4, 15.5)
  {
    const C = T.charters_offered, cp = price('zin_aenor_charters_offered', { pp: C.pp, g: C.gold });
    const offer = ev({ id: 3, title: 'The Charters Offered', desc: 'Parim offers our lords a Free Charter: our own law in all but defence, and the crown\'s guarantee against any who would take what is ours.', picture: 'concord_council',
      options: [
        { key: 'a', text: 'Swear under the Charter.', ai: `base = 30\nmodifier = {\n\tadd = 50\n\tcheck_variable = { global.zin_gathering_dark > 29 }\n\tnum_of_controlled_states < 6\n}\nmodifier = {\n\tadd = 40\n\tany_neighbor_country = { has_war_with = PREV }\n}`,
          effect: list('FROM = { puppet = ROOT }', 'FROM = { set_autonomy = { target = ROOT autonomy_state = zin_autonomy_chartered_dominion } }', call('zin_aenor_set_charter', { charter: 3 }), `set_variable = { zin_concord_loyalty = ${C.loyalty} }`, 'FROM = { give_guarantee = ROOT }') },
        { key: 'b', text: 'We are free, and stay so.', ai: 50, effect: 'add_opinion_modifier = { target = FROM modifier = zin_aenor_opinion_gifts_refused }' },
      ] });
    add('zin_aenor_cat_concord', { id: 'zin_aenor_charters_offered', icon: 'charter_free', art: 'charter_free', title: 'Offer [FROM.GetName] the Charters', desc: 'A free realm of the Oath may be offered a Free Charter and the crown\'s guarantee.',
      targets: men, rootTrigger: `${AEN}\n${opened('charters_offered')}`, target: `FROM = {\n\texists = yes\n\tis_subject = no\n\tzin_fall_realm_of_men = yes\n\tNOT = { has_war_with = ROOT }\n\thas_opinion = { target = ROOT value > ${C.opinion - 1} }\n}`,
      visible: `${AEN}\n${opened('charters_offered')}`, costTrigger: cp.costTrigger, costText: cp.costText, available: cp.check, cooldown: C.cooldown,
      effect: list(cp.pay, `FROM = { country_event = { id = ${offer} } }`), ai: 'base = 2' });
    const A = T.armouries, ap = price('zin_aenor_armouries', { arms: A.arms });
    add('zin_aenor_cat_concord', { id: 'zin_aenor_armouries', icon: 'forge_anvil', art: 'forge_anvil', title: 'Open the Armouries to [FROM.GetName]', desc: 'The Kingdom\'s armouries send spears and shields to a realm of the Oath that fights the dark.',
      targets: men, rootTrigger: `${AEN}\n${opened('armouries')}`, target: 'FROM = {\n\texists = yes\n\tis_in_faction_with = ROOT\n\thas_war = yes\n\tany_enemy_country = {\n\t\tOR = {\n\t\t\tzin_is_volgan = yes\n\t\t\tzin_is_zol = yes\n\t\t\tzin_west_is_western = yes\n\t\t}\n\t}\n}',
      visible: `${AEN}\n${opened('armouries')}`, costTrigger: ap.costTrigger, costText: ap.costText, available: ap.check, cooldown: A.cooldown,
      effect: list(`send_equipment = { equipment = zin_arms_equipment amount = ${A.arms} target = FROM }`, `add_faction_influence_score = ${A.influence}`, `FROM = { add_opinion_modifier = { target = ROOT modifier = zin_aenor_opinion_southern_aid } }`), ai: 'base = 3' });
    const H = T.honorary_crown;
    add('zin_aenor_cat_lost_cause', { id: 'zin_aenor_honorary_crown', icon: 'crown_iron', art: 'crown_iron', title: 'Offer [FROM.GetName] an Honorary Crown', desc: 'A crown of gilded iron and a seat in the King\'s league. It is an honour of ribbons, and it makes a friend.',
      targets: rows.filter(c => c.tag !== 'AEN').map(c => c.tag), targetsDynamic: true, rootTrigger: `${AEN}\n${opened('honorary_crown')}`,
      target: `FROM = {\n\texists = yes\n\tis_subject = no\n\tNOT = { has_country_flag = zin_lost_cause_member }\n\tNOT = { zin_is_volgan = yes }\n\tNOT = { zin_is_zol = yes }\n\thas_opinion = { target = ROOT value > ${H.opinion - 1} }\n}`,
      visible: `${AEN}\n${opened('honorary_crown')}`, cost: H.pp, cooldown: 60,
      effect: list('FROM = { country_event = { id = zin_aenor.504 } }', call('zin_aenor_add_lost_cause', { value: H.cause })), ai: 'base = 1' });
    const W = T.ward_shore, wp = price('zin_aenor_ward_shore', { g: W.gold });
    add('zin_aenor_cat_lost_cause', { id: 'zin_aenor_ward_shore', icon: 'lantern_chain', art: 'lantern_chain', title: 'Ward the Shore of [FROM.GetName]', desc: 'Lanterns of the Cause along the northern shore, lit in the order the scholars give. What comes off the black ships finds the shore awake.',
      stateTarget: 'any', target: 'FROM = {\n\tis_owned_by = ROOT\n\tis_coastal = yes\n\tNOT = { has_state_flag = zin_aenor_warded_shore }\n}',
      visible: `${AEN}\n${opened('ward_shore')}`, costTrigger: list(wp.costTrigger, `has_army_experience > ${W.xp - 1}`), costText: `${wp.costText}, ${W.xp} army experience`, available: `hidden_trigger = { ${wp.costTrigger} }\nhas_army_experience > ${W.xp - 1}`, cooldown: 30,
      effect: list(wp.pay, `army_experience = -${W.xp}`, `FROM = { set_state_flag = { flag = zin_aenor_warded_shore days = ${W.days} value = 1 } }`, `FROM = { add_dynamic_modifier = { modifier = zin_aenor_warded_shore days = ${W.days} } }`), ai: 'base = 1\nmodifier = {\n\tfactor = 0\n\tNOT = { has_global_flag = zin_zol_rising }\n}' });
    const P = T.south_pass, HER = rows.find(c => c.name === 'Herez');
    add('zin_aenor_cat_lost_cause', { id: 'zin_aenor_south_pass', icon: 'mountain_pass', art: 'mountain_pass', title: 'Garrison the South Pass', desc: `Three hosts of the Cause stand in Herez's pass for ${P.days} days. Volgan's scouts will see them, and so will Herez.`,
      visible: `${AEN}\n${opened('south_pass')}`, allowed: AEN, available: 'always = no', activation: 'always = no', selectable: true, isGood: true, missionDays: P.days,
      cancel: `NOT = {\n\tnum_divisions_in_states = {\n\t\tcount > ${P.divisions - 1}\n\t\tstates = { ${HER.stateIds.join(' ')} }\n\t}\n}`,
      cancelEffect: `${HER.tag} = { add_opinion_modifier = { target = ROOT modifier = zin_aenor_opinion_pass_left } }`,
      timeoutEffect: list(`${HER.tag} = { add_opinion_modifier = { target = ROOT modifier = zin_aenor_opinion_pass_held } }`, call('zin_world_add_gathering_dark', { value: -1 }), 'custom_effect_tooltip = zin_aenor_south_pass_tt'), ai: 'base = 1\nmodifier = {\n\tfactor = 0\n\tcheck_variable = { global.zin_gathering_dark < 30 }\n}' });
    loc.set('zin_aenor_south_pass_tt', 'Herez trusts the crown, and Volgan\'s host finds the pass held.');
    const O = T.oak_sworn;
    add('zin_aenor_cat_lost_cause', { id: 'zin_aenor_oak_sworn', icon: 'knight_lance', art: 'knight_lance', title: 'Raise the Oak-Sworn', desc: 'Knights who swore beneath the Oath-Oak ride for the Heir as one company.',
      visible: `${AEN}\n${opened('oak_sworn')}`, costTrigger: list(`has_manpower > ${O.manpower - 1}`, hasArms(O.arms)), costText: `${O.manpower.toLocaleString('en-GB')} men, ${O.arms.toLocaleString('en-GB')} arms`, available: list('has_country_flag = zin_oak_oath_sworn', `has_manpower > ${O.manpower - 1}`, hasArms(O.arms)), cooldown: O.cooldown,
      effect: list(`add_manpower = -${O.manpower}`, `add_equipment_to_stockpile = { type = zin_arms_equipment amount = -${O.arms} }`, 'zin_aenor_raise_oak_sworn = yes'), ai: 'base = 2\nmodifier = {\n\tfactor = 0\n\thas_war = no\n}' });
  }

  // ---------------------------------------------------------------------------------------------- the Temples of Parim (15.7)
  {
    const L = T.levy_rolls;
    add('zin_aenor_cat_temples', { id: 'zin_aenor_levy_rolls', icon: 'birth_rolls', title: 'Levy by the Rolls', desc: 'The Houses\' birth rolls name every young man of the realm. Their priests will read the names out at the muster, for a price paid in favour.',
      visible: `${AEN}\n${opened('levy_rolls')}`, cost: L.pp, cooldown: L.cooldown, effect: list(`add_manpower = ${L.manpower}`, call('zin_aenor_add_council_influence', { value: L.favour })), ai: 'base = 1\nmodifier = {\n\tfactor = 0\n\thas_war = no\n}' });
    const W = T.temple_wardens, wp = price('zin_aenor_raise_wardens', { g: W.gold, arms: W.arms });
    add('zin_aenor_cat_temples', { id: 'zin_aenor_raise_wardens', icon: 'temple_parim', title: 'Raise the Temple Wardens', desc: 'The wardens of the Twelve fight with the old rites on their blades. The dead of the north fear them, as they fear little else.',
      visible: `${AEN}\n${opened('temple_wardens')}`, costTrigger: list(wp.costTrigger, `has_manpower > ${W.manpower - 1}`), costText: `${wp.costText}, ${W.manpower.toLocaleString('en-GB')} men`, available: list(wp.check, `has_manpower > ${W.manpower - 1}`), cooldown: W.cooldown,
      effect: list(wp.pay, `add_manpower = -${W.manpower}`, 'zin_aenor_raise_temple_wardens = yes'), ai: 'base = 2\nmodifier = {\n\tfactor = 0\n\tNOT = { has_global_flag = zin_zol_rising }\n}' });
    const N = T.name_keepers_men;
    add('zin_aenor_cat_temples', { id: 'zin_aenor_name_keepers_men', icon: 'seal_chancellor', title: 'Name the Keeper\'s Men', desc: 'The clerks of the Hidden Hand have a list. Read one name from it in open court each season, and the Keeper\'s web grows thinner.',
      visible: `${AEN}\n${opened('name_keepers_men')}`, available: 'NOT = { zin_aenor_council_dominant = yes }', cost: N.pp, cooldown: N.cooldown,
      effect: list(call('zin_aenor_add_council_influence', { value: N.favour }), call('zin_aenor_add_camp_support', { camp: 1, value: N.court })), ai: 'base = 2\nmodifier = {\n\tfactor = 0\n\tzin_rules_is_historical = yes\n}' });
  }

  // ---------------------------------------------------------------------------------------------- the Five Fronts (15.8)
  {
    const S = T.western_shore;
    add('zin_aenor_cat_fronts', { id: 'zin_aenor_western_shore', icon: 'warship_sail', title: 'Throw Them Back into the Sea', desc: `For ${S.days} days, no host from the West may hold any part of Aenor's coast.`,
      visible: `${AEN}\n${opened('western_shore')}`, allowed: AEN, available: 'always = no', activation: 'always = no', selectable: true, isGood: true, missionDays: S.days,
      cancel: 'any_owned_state = {\n\tis_coastal = yes\n\tNOT = { is_fully_controlled_by = ROOT }\n}',
      cancelEffect: list(call('zin_fall_add_gilt', { value: S.fail_gilt }), 'custom_effect_tooltip = zin_aenor_western_shore_fail_tt'),
      timeoutEffect: list(call('zin_west_add_strain', { value: 20 }), call('zin_west_add_grudge_all', { value: S.grudge }), 'custom_effect_tooltip = zin_aenor_western_shore_tt'), ai: 'base = 3' });
    loc.set('zin_aenor_western_shore_tt', 'The West\'s hosts are strained, and its realms think better of the crown that threw them back.');
    loc.set('zin_aenor_western_shore_fail_tt', 'The crown\'s splendour cracks: the realms of the Oath saw the shore lost.');
    const H = T.hold_parim;
    add('zin_aenor_cat_fronts', { id: 'zin_aenor_hold_parim', icon: 'palace_parim', title: 'Hold Parim', desc: `For ${H.days} days, Parim and its lake shore stay in the crown's hands.`,
      visible: `${AEN}\n${opened('hold_parim')}`, allowed: AEN, available: 'always = no', activation: 'always = no', selectable: true, isGood: true, missionDays: H.days,
      cancel: 'NOT = {\n\tany_owned_state = {\n\t\tzin_is_site_parim = yes\n\t\tis_fully_controlled_by = ROOT\n\t}\n}',
      cancelEffect: list(call('zin_fall_add_gilt', { value: H.fail_gilt }), 'custom_effect_tooltip = zin_aenor_hold_parim_fail_tt'),
      timeoutEffect: list('set_country_flag = zin_aenor_held_parim', call('zin_fall_add_gilt', { value: H.gilt }), 'custom_effect_tooltip = zin_aenor_hold_parim_tt'), ai: 'base = 5' });
    loc.set('zin_aenor_hold_parim_tt', 'Parim held: the free crowns of the Middle Lands will lean toward the realm that held it.');
    loc.set('zin_aenor_hold_parim_fail_tt', 'Parim\'s fall cracks the crown\'s splendour deeply.');
    const L = T.lake_levy;
    add('zin_aenor_cat_fronts', { id: 'zin_aenor_lake_levy', icon: 'levy_muster', title: 'The Lake Levy', desc: 'Every fisher and boatman of the lake towns is called to the banner. The towns will not forget who emptied their quays.',
      visible: `${AEN}\n${opened('lake_levy')}`, cost: L.pp, cooldown: L.cooldown, effect: list(`add_manpower = ${L.manpower}`, `add_stability = ${num(L.stability)}`), ai: 'base = 2\nmodifier = {\n\tfactor = 0\n\thas_war = no\n}' });
    const F = T.burn_fallen;
    add('zin_aenor_cat_fronts', { id: 'zin_aenor_burn_fallen', icon: 'foundry_fire', title: 'Burn the Fallen', desc: 'Every body on Aenor\'s battlefields is burned before nightfall, friend and foe alike. The priests protest. The dead of the north find nothing to raise.',
      visible: `${AEN}\n${opened('burn_fallen')}`, cost: F.pp, cooldown: F.cooldown,
      effect: list(`add_stability = ${num(F.stability)}`, `set_country_flag = { flag = zin_aenor_fallen_burned days = ${F.days} value = 1 }`, 'custom_effect_tooltip = zin_aenor_burn_fallen_tt'), ai: 'base = 3\nmodifier = {\n\tfactor = 0\n\tNOT = { has_global_flag = zin_zol_rising }\n}' });
    loc.set('zin_aenor_burn_fallen_tt', 'For three months the dead of the north cannot raise Aenor\'s fallen.');
  }

  // ---------------------------------------------------------------------------------------------- the Mantle of Aen (15.2)
  {
    for (const c of crowns.filter(x => x.tag)) {
      add('zin_aenor_cat_mantle', { id: `zin_mantle_take_${c.key}`, icon: 'crown_aen', title: `Take ${c.name} under the Mantle`, desc: `${c.name} has come back to the Mantle by its own law, ${c.law}. It may be taken under it as a chartered crown with a Free Charter.`,
        visible: list('zin_mantle_is_holder = yes', `country_exists = ${c.tag}`, `${c.tag} = { NOT = { has_country_flag = zin_mantle_mantled } }`),
        available: list(`custom_trigger_tooltip = {\n\ttooltip = zin_mantle_right_full_tt\n\tcheck_variable = { global.zin_mantle_right_${c.n} > 99 }\n}`, `${c.tag} = { NOT = { has_war_with = ROOT } }`), cost: M.take_cost,
        effect: list(`${c.tag} = { save_event_target_as = zin_mantle_crown_target }`, 'zin_mantle_take = yes'), ai: `base = 10\nmodifier = {\n\tfactor = 3\n\tzin_aenor_ruled_by_host = yes\n}` });
    }
    loc.set('zin_mantle_right_full_tt', 'Its Mantle-right has reached 100');
    const S = M.shares, LEI = crowns.find(c => c.key === 'leimon').tag;
    add('zin_aenor_cat_mantle', { id: 'zin_mantle_shares', icon: 'farm_sowing', title: 'Grant Leimon Its Shares', desc: 'The vale\'s old measure: land for land when the harvest falls short. One crown-land state on Leimon\'s border is given to its heirs.',
      visible: list('zin_mantle_is_holder = yes', opened('mantle_shares')),
      available: list(`country_exists = ${LEI}`, `${LEI} = { NOT = { has_war_with = ROOT } }`, `any_owned_state = {\n\tis_core_of = ROOT\n\tNOT = { is_capital = yes }\n\tany_neighbor_state = { is_owned_by = ${LEI} }\n}`, hasGold(S.gold)), cooldown: S.cooldown,
      effect: list(gold(-S.gold), `random_owned_state = {\n\tlimit = {\n\t\tis_core_of = ROOT\n\t\tNOT = { is_capital = yes }\n\t\tany_neighbor_state = { is_owned_by = ${LEI} }\n\t}\n\t${LEI} = { transfer_state = PREV }\n}`, call('zin_mantle_add_right', { crown: 1, value: S.right })),
      ai: 'base = 3\nmodifier = {\n\tfactor = 3\n\tzin_aenor_ruled_by_host = yes\n}' });
    const Hs = M.horses, ARO = crowns.find(c => c.key === 'arcedor').tag, hp = price('zin_mantle_horses', { g: Hs.gold, arms: Hs.arms });
    add('zin_aenor_cat_mantle', { id: 'zin_mantle_forty_days', icon: 'horse_cavalry', title: 'The Forty Days', desc: `For ${Hs.forty_days} days the crown keeps the Shield's old bargain: it shares Arcedor's war, or it stands as Arcedor's guarantor.`,
      allowed: 'always = yes', available: 'always = no', activation: 'always = no', isGood: true, missionDays: Hs.forty_days,
      cancel: `NOT = { has_country_flag = zin_mantle_forty_grace }\nNOT = {\n\tOR = {\n\t\thas_guaranteed = ${ARO}\n\t\t${ARO} = { any_enemy_country = { has_war_with = ROOT } }\n\t}\n}`,
      timeoutEffect: call('zin_mantle_add_right', { crown: 2, value: Hs.forty_right }), ai: 'base = 1' });
    add('zin_aenor_cat_mantle', { id: 'zin_mantle_horses', icon: 'horse_cavalry', title: 'Owe Arcedor Its Horses', desc: 'Parim owed Arcedor remounts for every war its riders fought for Aen. The crown pays the old debt in arms, horses and gold, and asks Arcedor\'s riders to ride beside it again.',
      visible: list('zin_mantle_is_holder = yes', opened('mantle_horses')),
      costTrigger: list(hp.costTrigger, `has_equipment = { zin_mounts_equipment > ${Hs.mounts - 1} }`), costText: `${hp.costText}, ${Hs.mounts} mounts`,
      available: list(`country_exists = ${ARO}`, `${ARO} = { NOT = { has_war_with = ROOT } }`, hp.check, `has_equipment = { zin_mounts_equipment > ${Hs.mounts - 1} }`, 'NOT = { has_active_mission = zin_mantle_forty_days }'), cooldown: Hs.cooldown,
      effect: list(hp.pay, `add_equipment_to_stockpile = { type = zin_mounts_equipment amount = -${Hs.mounts} }`, `send_equipment = { equipment = zin_mounts_equipment amount = ${Hs.mounts} target = ${ARO} }`, call('zin_mantle_add_right', { crown: 2, value: Hs.right }), 'set_country_flag = { flag = zin_mantle_forty_grace days = 7 value = 1 }', 'activate_mission = zin_mantle_forty_days'),
      ai: 'base = 2\nmodifier = {\n\tfactor = 3\n\tzin_aenor_ruled_by_host = yes\n}' });
    const P = M.proclaim, pp = price('zin_mantle_proclaim', { pp: P.cost, g: P.gold }), ORH = crowns.find(c => c.key === 'aenoro').tag;
    const news = ev({ id: 4, kind: 'news', title: 'The Second Mantling', desc: 'In the great hall of Parim the crowns of the Middle Lands kneel under the Mantle of Aen, each by its own law, and rise again as one kingdom. The heralds say it has not been seen since the first Mantling.', picture: 'crown_of_aen',
      options: [{ key: 'a', text: 'The crowns stand under one Mantle.' }] });
    add('zin_aenor_cat_mantle', { id: 'zin_mantle_proclaim', icon: 'crown_aen', title: 'Proclaim the Second Mantling', desc: 'The crowns under the Mantle are many enough. The holder of Parim may be mantled before them all, and the old kingdom of Aen stands again.',
      visible: list('zin_mantle_is_holder = yes', opened('mantle_proclaim'), 'NOT = { has_global_flag = zin_mantle_proclaimed }'),
      costTrigger: pp.costTrigger, costText: pp.costText,
      available: list(pp.check, 'is_subject = no', 'any_owned_state = { zin_is_site_parim = yes }',
        // zin_mantle_refresh keeps global.zin_mantle_needed_less at one under the number needed, so that > reads as at least.
        `custom_trigger_tooltip = {\n\ttooltip = zin_mantle_enough_tt\n\tcheck_variable = { global.zin_mantle_count > global.zin_mantle_needed_less }\n}`,
        `custom_trigger_tooltip = {\n\ttooltip = zin_mantle_aenoro_tt\n\tOR = {\n\t\t${ORH} = { has_country_flag = zin_mantle_mantled }\n\t\tNOT = { country_exists = ${ORH} }\n\t}\n}`),
      effect: list(pp.pay, 'zin_mantle_proclaim = yes', `news_event = { id = ${news} }`),
      ai: 'base = 50' });
    loc.set('zin_mantle_enough_tt', 'Enough crowns stand under the Mantle');
    loc.set('zin_mantle_aenoro_tt', 'Aenoro stands under the Mantle, or is ours');
  }

  // ---------------------------------------------------------------------------------------------- the Viceroy's Seals (15.9)
  {
    const V = T.viceroy, HUB = tagOf('Worshipdom');
    const K = V.knights, kp = price('zin_viceroy_knights', { g: K.gold });
    add('zin_aenor_cat_viceroy', { id: 'zin_viceroy_knights', icon: 'knight_lance', title: 'Raise the Knights of the Auric', desc: 'The Kingdom\'s knights take the Lamp\'s oath in Parim\'s great temple and ride out under the viceroy\'s banner.',
      visible: `${AEN}\n${opened('viceroy_knights')}`, costTrigger: list(kp.costTrigger, `has_manpower > ${K.manpower - 1}`), costText: `${kp.costText}, ${K.manpower.toLocaleString('en-GB')} men`,
      available: list(kp.check, `has_manpower > ${K.manpower - 1}`), cooldown: K.cooldown,
      effect: list(kp.pay, `add_manpower = -${K.manpower}`, 'zin_aenor_raise_knights_auric = yes'), ai: 'base = 2\nmodifier = {\n\tfactor = 0\n\thas_war = no\n}' });
    const C = V.carry_auric;
    add('zin_aenor_cat_viceroy', { id: 'zin_viceroy_carry_auric', icon: 'order_divine', title: 'Carry the Auric to [FROM.GetName]', desc: 'A realm of the Middle Lands has shut its temples to the Lamp. The viceroy may carry the Auric to it at the head of an army; brought to its knees, it kneels to the Lamp.',
      targets: men, rootTrigger: `${AEN}\n${opened('viceroy_carry_auric')}`,
      target: `FROM = {\n\texists = yes\n\tis_subject = no\n\tzin_fall_realm_of_men = yes\n\tNOT = { has_country_flag = zin_lamp_pledged }\n\tNOT = { has_country_flag = zin_oak_oath_sworn }\n\tNOT = { has_war_with = ROOT }\n\tNOT = { is_in_faction_with = ROOT }\n\tNOT = { tag = ${HUB} }\n}`,
      visible: `${AEN}\n${opened('viceroy_carry_auric')}`, cost: C.pp, cooldown: C.cooldown,
      effect: list('create_wargoal = {\n\ttype = puppet_wargoal_focus\n\ttarget = FROM\n}', 'FROM = { set_country_flag = zin_aenor_auric_target }', 'custom_effect_tooltip = zin_viceroy_carry_auric_tt'),
      ai: 'base = 1\nmodifier = {\n\tfactor = 0\n\thas_war = yes\n}' });
    loc.set('zin_viceroy_carry_auric_tt', 'If the realm is brought to its knees by our war, it makes peace with us and kneels to the Lamp.');
    const H = V.hide_men, hp = price('zin_viceroy_hide_men', { g: H.gold });
    const found = ev({ id: 5, title: 'The Quiet Hand Finds Them', desc: 'The Kingdom\'s quiet men have found the cellar under the old armoury, and the men of the old crown who slept there. They are taken to the temple at dawn, and the city is told why.', picture: 'generic_court',
      options: [{ key: 'a', text: 'We knew nothing of it.', effect: call('zin_aenor_add_lost_cause', { value: H.found_cause }) }] });
    add('zin_aenor_cat_viceroy', { id: 'zin_viceroy_hide_men', icon: 'mask_veiled', title: 'Hide the Old Crown\'s Men', desc: 'Captains of the old crown who would not take the Lamp\'s oath can be kept in cellars and granges until the crown is the crown\'s again. The Quiet Hand looks for them.',
      visible: `${AEN}\n${opened('viceroy_hide_men')}`, costTrigger: hp.costTrigger, costText: hp.costText, available: hp.check, cooldown: H.cooldown,
      effect: list(hp.pay, call('zin_aenor_add_lost_cause', { value: H.cause }), call('zin_afrit_add_footholds', { value: H.footholds }),
        blk('random_list', list(blk(`${H.found_chance}`, `country_event = { id = ${found} days = 30 random_days = 30 }`), blk(`${100 - H.found_chance}`, ''))),
        'custom_effect_tooltip = zin_viceroy_hide_men_tt'),
      ai: 'base = 2\nmodifier = {\n\tfactor = 0\n\tcheck_variable = { zin_aenor_lost_cause > 79 }\n}' });
    loc.set('zin_viceroy_hide_men_tt', `One time in ${Math.round(100 / H.found_chance)}, the Quiet Hand finds them.`);
  }

  // ---------------------------------------------------------------------------------------------- the restructure (restructure_addendum.md section 8)
  // The Mantle's three-step crowns (a herald, the crown's own law, then Take under the Mantle above), the treaty lands, the waste and the
  // far shore, the South's answers and the lake ring. Each opens with its focus (zin_aenor_open_<id>); the tuning is data restructure.
  {
    const X = D.restructure, MIR = tagOf('Mirolon'), HER = tagOf('Herez');
    const loyalTo = (who, v) => `${who} = {\n\t${call('zin_aenor_add_concord_loyalty', { value: v }).replace(/\n/g, '\n\t')}\n}`;
    for (const c of crowns.filter(x => x.tag)) {
      const H = X.mantle_herald, L = X.mantle_law, lp = price(`zin_mantle_law_${c.key}`, { pp: L.pp, g: L.gold });
      add('zin_aenor_cat_mantle', { id: `zin_mantle_herald_${c.key}`, icon: 'courier_pilgrim', title: `Send a Herald to ${c.name}`, desc: `A herald rides to ${c.seat ?? c.name} with the Mantle's banner and asks what ${c.name} would want to kneel under it again.`,
        visible: list('zin_mantle_is_holder = yes', `country_exists = ${c.tag}`, `${c.tag} = { NOT = { has_country_flag = zin_mantle_mantled } }`), available: `${c.tag} = { NOT = { has_war_with = ROOT } }`, cost: H.pp, cooldown: H.cooldown,
        effect: call('zin_mantle_add_right', { crown: c.n, value: H.right }), ai: 'base = 3' });
      add('zin_aenor_cat_mantle', { id: `zin_mantle_law_${c.key}`, icon: 'charter_old', title: `Honour ${c.name}'s Law`, desc: `${c.name}'s law under the Mantle was ${c.law}. The crown keeps it again, to the letter, and ${c.name} sees it kept.`,
        visible: list('zin_mantle_is_holder = yes', `country_exists = ${c.tag}`, `${c.tag} = { NOT = { has_country_flag = zin_mantle_mantled } }`), costTrigger: lp.costTrigger, costText: lp.costText,
        available: list(lp.check, `${c.tag} = { NOT = { has_war_with = ROOT } }`), cooldown: L.cooldown,
        effect: list(lp.pay, call('zin_mantle_add_right', { crown: c.n, value: L.right })), ai: 'base = 2' });
    }
    const RT = X.renew_treaties, RP = X.redeem_pledge, rp = price('zin_aenor_redeem_pledge', { g: RP.gold }), TE = X.treaty_envoys;
    add('zin_aenor_cat_old_rights', { id: 'zin_aenor_renew_treaties', icon: 'scroll_treaty', title: 'Renew the Treaty Lands', desc: 'The treaties that keep four lands empty of the crown\'s soldiers are read again before their neighbours, and sworn again.',
      visible: `${AEN}\n${opened('renew_treaties')}`, cost: RT.pp, cooldown: RT.cooldown,
      effect: list(`add_stability = ${num(RT.stability)}`, 'every_neighbor_country = {\n\tlimit = { NOT = { has_war_with = ROOT } }\n\tadd_opinion_modifier = { target = ROOT modifier = zin_aenor_opinion_treaty_kept }\n}'), ai: 'base = 2' });
    add('zin_aenor_cat_old_rights', { id: 'zin_aenor_redeem_pledge', icon: 'coin_chest', title: 'Redeem a Pledge of the Golden Years', desc: 'One more of the golden years\' pledges is paid off in gold, and its land is the crown\'s again in law.',
      visible: `${AEN}\n${opened('redeem_pledge')}`, costTrigger: rp.costTrigger, costText: rp.costText, available: rp.check, cooldown: RP.cooldown,
      effect: list(rp.pay, call('zin_fall_add_gilt', { value: RP.gilt })), ai: 'base = 1' });
    add('zin_aenor_cat_old_rights', { id: 'zin_aenor_treaty_envoys', icon: 'envoy', title: 'Envoys to the Treaty Neighbours', desc: 'Envoys carry the crown\'s word to every realm that signed a treaty with it: the treaties stand, and so does the Oath.',
      visible: `${AEN}\n${opened('treaty_envoys')}`, cost: TE.pp, cooldown: TE.cooldown,
      effect: `every_subject_country = {\n\t${call('zin_aenor_add_concord_loyalty', { value: TE.loyalty }).replace(/\n/g, '\n\t')}\n}`, ai: 'base = 1' });
    const SW = X.survey_waste, BT = X.beacon_town_charter, bt = price('zin_aenor_beacon_town_charter', { pp: BT.pp, g: BT.gold }), FS = X.far_shore_ships, fs = price('zin_aenor_far_shore_ships', { pp: FS.pp, g: FS.gold });
    add('zin_aenor_cat_old_rights', { id: 'zin_aenor_survey_waste', icon: 'map_unrolled', title: 'Survey [FROM.GetName]', desc: 'The crown\'s surveyors walk a waste state and mark the old wells and farms. Settlers follow the marks.',
      visible: `${AEN}\n${opened('survey_waste')}`, stateTarget: 'any', target: 'FROM = {\n\tis_owned_by = ROOT\n\tNOT = { has_state_flag = zin_aenor_surveyed }\n}', cost: SW.pp, cooldown: SW.cooldown,
      effect: 'FROM = {\n\tadd_building_construction = { type = infrastructure level = 1 instant_build = yes }\n\tset_state_flag = zin_aenor_surveyed\n}', ai: 'base = 1' });
    add('zin_aenor_cat_old_rights', { id: 'zin_aenor_beacon_town_charter', icon: 'beacon', title: 'Charter a Beacon-Town of [FROM.GetName]', desc: 'A beacon-town of the signal line is given a charter of its own, and its lords keep the line for the crown.',
      visible: `${AEN}\n${opened('beacon_town_charter')}`, rootTrigger: `${AEN}\n${opened('beacon_town_charter')}`, target: 'FROM = {\n\tis_subject_of = ROOT\n}', costTrigger: bt.costTrigger, costText: bt.costText, available: bt.check, cooldown: BT.cooldown,
      effect: list(bt.pay, loyalTo('FROM', BT.loyalty)), ai: 'base = 1' });
    add('zin_aenor_cat_old_rights', { id: 'zin_aenor_far_shore_ships', icon: 'ship_voyage', title: 'Send Ships to the Far Shore', desc: 'The crown\'s ships sail to the West\'s crowns of men with gifts and the old kin-oath.',
      visible: `${AEN}\n${opened('far_shore_ships')}`, costTrigger: fs.costTrigger, costText: fs.costText, available: fs.check, cooldown: FS.cooldown,
      effect: list(fs.pay, call('zin_west_add_grudge_all', { value: -5 }), 'navy_experience = 10'), ai: 'base = 1' });
    const BS = X.beacon_silver, bs = price('zin_aenor_beacon_silver', { g: BS.gold }), HW = X.heron_watch, AL = X.answer_the_lamp, al = price('zin_aenor_answer_the_lamp', { pp: AL.pp, arms: AL.arms });
    add('zin_aenor_cat_south', { id: 'zin_aenor_beacon_silver', icon: 'coin_chest', title: 'Pay Mirolon\'s Beacon-Silver', desc: 'Parim pays the silver for its tower of the Long Fire, as it did before the Great Sale. The tower burns full.',
      visible: `${AEN}\n${opened('beacon_silver')}`, costTrigger: bs.costTrigger, costText: bs.costText, available: list(bs.check, `country_exists = ${MIR}`), cooldown: BS.cooldown,
      effect: list(bs.pay, 'set_variable = { global.zin_fire_tower_5 = 2 }', `${MIR} = { add_opinion_modifier = { target = ROOT modifier = zin_aenor_opinion_treaty_kept } }`), ai: 'base = 2' });
    add('zin_aenor_cat_south', { id: 'zin_aenor_heron_watch', icon: 'eye_watchful', title: 'Share Herez\'s Heron Watch', desc: 'Herez\'s heron-watchers send what they read of Volgan\'s patrols to Parim, and Parim pays for the reading.',
      visible: `${AEN}\n${opened('heron_watch')}`, available: `country_exists = ${HER}`, cost: HW.pp, cooldown: HW.cooldown,
      effect: list(`${HER} = { add_opinion_modifier = { target = ROOT modifier = zin_aenor_opinion_treaty_kept } }`, 'army_experience = 5'), ai: 'base = 1' });
    add('zin_aenor_cat_south', { id: 'zin_aenor_answer_the_lamp', icon: 'beacon', title: 'Answer Mirolon\'s Lamp', desc: 'Mirolon\'s Fire burns over Parim\'s tower. The crown sends arms to the passes before anyone asks whether the lamp is true.',
      visible: `${AEN}\n${opened('answer_the_lamp')}`, costTrigger: al.costTrigger, costText: al.costText, available: list(al.check, `country_exists = ${MIR}`, `${MIR} = { has_country_flag = zin_mirolon_fire_testing }`), cooldown: AL.cooldown,
      effect: list(al.pay.replace(/add_equipment_to_stockpile = \{ type = zin_arms_equipment amount = -(\d+) \}/, `send_equipment = { equipment = zin_arms_equipment amount = $1 target = ${MIR} }`), call('zin_mirolon_add_belief', { value: 5 })), ai: 'base = 2' });
    const RC = X.ring_charter, RL = X.ring_levy, RW = X.ring_walls, rw = price('zin_aenor_ring_walls', { pp: RW.pp, g: RW.gold }), CL = X.court_lost_crown;
    add('zin_aenor_cat_ring', { id: 'zin_aenor_ring_charter', icon: 'charter_free', title: 'Charter a Ring Town of [FROM.GetName]', desc: 'A town of the lake ring is chartered again as the first crowns were: its own law, its own wall, and its oath to Parim.',
      visible: `${AEN}\n${opened('ring_charter')}`, rootTrigger: `${AEN}\n${opened('ring_charter')}`, target: 'FROM = {\n\tis_subject_of = ROOT\n}', cost: RC.pp, cooldown: RC.cooldown,
      effect: list(loyalTo('FROM', RC.loyalty), call('zin_fall_add_gilt', { value: RC.gilt })), ai: 'base = 1' });
    add('zin_aenor_cat_ring', { id: 'zin_aenor_ring_levy', icon: 'levy_muster', title: 'Raise the Ring\'s Levy', desc: 'The lake towns raise their own levies for the ring\'s walls, and Parim pays for the iron.',
      visible: `${AEN}\n${opened('ring_levy')}`, cost: RL.pp, cooldown: RL.cooldown, effect: `add_manpower = ${RL.manpower}`, ai: 'base = 0\nmodifier = {\n\tadd = 3\n\thas_war = yes\n}' });
    add('zin_aenor_cat_ring', { id: 'zin_aenor_ring_walls', icon: 'fort_wall', title: 'Wall the Lake Ring', desc: 'The towns of the ring are walled in stone where they were timber.',
      visible: `${AEN}\n${opened('ring_walls')}`, costTrigger: rw.costTrigger, costText: rw.costText, available: rw.check, cooldown: RW.cooldown,
      effect: list(rw.pay, 'capital_scope = {\n\tadd_building_construction = { type = bunker level = 1 province = { all_provinces = yes limit_to_victory_point = yes } instant_build = yes }\n}'), ai: 'base = 1' });
    add('zin_aenor_cat_ring', { id: 'zin_aenor_court_lost_crown', icon: 'courier_pilgrim', title: 'Court a Lost Crown', desc: 'From the ring the crown writes to an old crown it lost, and asks what would bring it back.',
      visible: `${AEN}\n${opened('court_lost_crown')}`, cost: CL.pp, cooldown: CL.cooldown,
      effect: call('zin_mantle_add_right', { crown: 0, value: CL.right }), ai: 'base = 1' });
  }

  const order = ['zin_fall_cat_crowns', 'zin_aenor_cat_court', 'zin_aenor_cat_old_rights', 'zin_aenor_cat_concord', 'zin_aenor_cat_lost_cause', 'zin_aenor_cat_temples', 'zin_aenor_cat_fronts', 'zin_aenor_cat_viceroy', 'zin_aenor_cat_south', 'zin_aenor_cat_ring', 'zin_aenor_cat_mantle'];
  const decisions = order.filter(c => dec[c]).map(c => blk(c, dec[c].map(d => writeDecision(d, loc, sprites)).join('\n'))).join('\n');
  return { categories, decisions, events: `add_namespace = ${NS}\n\n${events.join('\n\n')}`, decisionIds: Object.values(dec).flat().map(d => d.id) };
}
