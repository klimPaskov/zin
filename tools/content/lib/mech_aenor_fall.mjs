// The fall of Aenor, tranche T1 (docs/plans/aenor_fall/plan.md sections A, B and H; docs/aenor_fall.md). Owner canon K138 and K139:
// Aenor starts whole and breaks in play; the historical path is scattered realms by Aurevan's design; the Golden King is his vain,
// weak puppet and can hold on, but never into a strong Aenor. Every label and number here is a working value (data/mech_aenor.json "fall").
//
// One value on Aenor, the Gilt (zin_fall_gilt, 0 to 100): the illusion that holds the Oath together. A held realm of men stays while
// its zin_concord_loyalty + Gilt x hold ratio reaches the hold line. A crack is the moment held realms may leave: it costs Gilt, then at
// most breaks_per_crack realms that fail the hold rule leave, the weakest first (neighbours of the cracking realm count their shortfall
// twice). A human member is asked (zin_fall.10, the option that keeps the Oath first). No new pulse and no every-country iteration:
// the tick runs inside Aenor's own monthly pulse zin_aenor.2, cracks run in the events that cause them, and the realms of men are a
// fixed list of tags from the data.
//   aenorFall(D, T, roster) -> { constants, triggers, dates, effects, ideas, category, decisions, events, loc, startup, pulse, levyCrack, counts }
import { dateTrigger, list, call } from './mech_court_lib.mjs';
import { soldiers } from './manpower.mjs';
import { FORM_KEYS } from '../modules/ideologies.mjs';

export const FALL_NS = 'zin_fall';
export const FALL_CONSTANTS = 'zin_aenor_fall';
const K = k => `constant:${FALL_CONSTANTS}.${k}`;

export function aenorFall(D, T, roster) {
  const F = D.fall, AEN = T.aenor;
  const byName = new Map(roster.map(c => [c.name, c]));
  const tagOf = n => { const c = byName.get(n); if (!c) throw new Error(`mech_aenor fall: ${n} is not in the roster`); return c.tag; };
  // The realms of men of the Oath: the dominions whose roster people is men, except Aenoro (the crown's own isle, K120).
  const men = T.dominions.filter(d => byName.get(d.name)?.people === 'men' && d.name !== 'Aenoro').map(d => d.tag);
  if (men.length < 10) throw new Error(`mech_aenor fall: only ${men.length} realms of men among the dominions`);
  const sides = F.sides, sideIdeas = sides.filter(s => s.mods);
  const sched = F.schedule.map(s => ({ ...s, tag: tagOf(s.realm) }));
  for (const s of sched) if (!men.includes(s.tag)) throw new Error(`mech_aenor fall: scheduled realm ${s.realm} is not a held realm of men`);
  const crownTags = F.crowns.realms.map(tagOf);
  for (const t of crownTags) if (!men.includes(t)) throw new Error(`mech_aenor fall: crown realm ${t} is not a held realm of men`);
  const W = F.ways, A = F.ai;
  const t3 = fallT3(F, { AEN, tagOf, men, K, A, NS: FALL_NS });

  // ---------------------------------------------------------------------------------------------- constants
  const C = {
    gilt_start: F.gilt.start, hold_ratio: F.gilt.holdRatio, hold_line: F.gilt.holdLine, rot: F.gilt.rot, temple_line: F.gilt.templeLine, temple_gain: F.gilt.templeGain,
    breaks_per_crack: F.breaksPerCrack, all_breaks: F.allBreaks,
    cost_levy: F.costs.levy, cost_undefended: F.costs.undefended, cost_member_breaks: F.costs.memberBreaks, cost_last_crowns: F.costs.lastCrowns, cost_lost: F.costs.lost, cost_iron_war: F.costs.ironWar,
    crown_gilt: F.crowns.gilt, crown_loyalty: F.crowns.loyalty,
    feast_gilt: W.feast.gilt, feast_corruption: W.feast.corruption, triumph_gilt: W.triumph.gilt, triumph_experience: W.triumph.experience,
    ledgers_loyalty: W.ledgers.loyalty, ledgers_corruption: W.ledgers.corruption, guard_loyalty: W.guard.loyalty, guard_gathering: W.guard.gathering,
    renew_loyalty: F.members.renew.loyalty, schedule_loyalty: sched[0].loyalty, ...t3.constants,
  };
  for (const s of sched) if (s.loyalty !== C.schedule_loyalty) throw new Error('mech_aenor fall: every scheduled break drops loyalty by the same amount (one constant)');
  const constants = `${FALL_CONSTANTS} = {\n\tschema = {\n\t\tany_key = yes\n\t\tdata = fixed_point\n\t}\n\n${Object.entries(C).map(([k, v]) => `\t${k} = ${v}`).join('\n')}\n}`;

  // ---------------------------------------------------------------------------------------------- triggers and dates
  const triggers = {};
  triggers.zin_fall_is_aenor = list(`tag = ${AEN}`, 'has_country_flag = zin_fall_begun');
  triggers.zin_fall_realm_of_men = 'has_country_flag = zin_fall_realm_of_men';
  triggers.zin_fall_held = list('zin_fall_realm_of_men = yes', 'zin_aenor_is_concord_dominion = yes');
  const datesText = [dateTrigger('zin_fall_date_breaks_allowed', F.noBreakBefore, 'No realm breaks before this date (plan section I, acceptance).'),
    ...F.stages.filter(s => s.n > 1).map(s => dateTrigger(`zin_fall_date_stage_${s.n}`, s.from, `Stage ${s.n}, ${s.name} (working label).`)),
    ...sched.flatMap(s => [dateTrigger(`zin_fall_date_${s.key}`, s.target, `${s.realm}: the crack's target date.`), dateTrigger(`zin_fall_date_${s.key}_latest`, s.latest, `${s.realm}: the latest date (HISTORICAL forces the break).`)]), t3.dates].join('\n');

  // ---------------------------------------------------------------------------------------------- effects
  const effects = {};
  const sideName = c => `global.zin_fall_count_${c}`;
  effects.zin_fall_set_side = list('# Scope: a realm of men. Argument zin_arg_side: 1 Crown, 2 Unsworn, 3 Claimant (4 Lamp and 5 Heir come in later tranches).',
    ...sides.map(s => `if = {\n\tlimit = { check_variable = { zin_fall_side = ${s.code} } }\n\tsubtract_from_variable = { ${sideName(s.code)} = 1 }\n}`),
    'set_variable = { zin_fall_side = zin_arg_side }',
    ...sides.map(s => `if = {\n\tlimit = { check_variable = { zin_fall_side = ${s.code} } }\n\tadd_to_variable = { ${sideName(s.code)} = 1 }\n}`),
    `remove_ideas = { ${sideIdeas.map(s => `zin_fall_side_${s.key}`).join(' ')} }`,
    ...sideIdeas.map(s => `if = {\n\tlimit = { check_variable = { zin_fall_side = ${s.code} } }\n\tadd_ideas = zin_fall_side_${s.key}\n}`));
  effects.zin_fall_clamp_gilt = 'clamp_variable = { var = zin_fall_gilt min = 0 max = 100 }';
  effects.zin_fall_add_gilt = list('# Scope: Aenor. Argument zin_arg_value.', 'add_to_variable = { zin_fall_gilt = zin_arg_value }', 'zin_fall_clamp_gilt = yes');
  effects.zin_fall_startup = list('# Scope: Aenor, from its start event zin_aenor.1.',
    `set_variable = { zin_fall_gilt = ${K('gilt_start')} }`, 'set_country_flag = zin_fall_begun', 'set_country_flag = zin_fall_realm_of_men',
    'set_global_flag = zin_fall_begun', 'set_variable = { global.zin_fall_stage = 1 }', ...sides.map(s => `set_variable = { ${sideName(s.code)} = 0 }`),
    'if = {\n\tlimit = { zin_aenor_king_alive = yes }\n\tadd_ideas = zin_fall_vain_king\n}',
    call('zin_fall_set_side', { side: 1 }),
    ...men.map(t => `${t} = {\n\tset_country_flag = zin_fall_realm_of_men\n\tif = {\n\t\tlimit = {\n\t\t\tOR = {\n\t\t\t\tis_subject_of = ${AEN}\n\t\t\t\tis_in_faction_with = ${AEN}\n\t\t\t}\n\t\t}\n\t\t${call('zin_fall_set_side', { side: 1 }).replace(/\n/g, '\n\t\t')}\n\t}\n}`));

  // Release: the Oath's own secession, then the allegiance, the Gilt's cost and the Free Dominions.
  effects.zin_fall_release_member = list('# Scope: a held realm of men. It leaves the Oath at a crack.',
    'zin_aenor_secede_dominion = yes', 'event_target:zin_aenor_old_realm = { save_event_target_as = zin_fall_old_crown }', call('zin_fall_set_side', { side: 2 }),
    'set_country_flag = zin_fall_broke', `event_target:zin_fall_old_crown = {\n\tset_temp_variable = { zin_arg_value = ${K('cost_member_breaks')} }\n\tmultiply_temp_variable = { zin_arg_value = -1 }\n\tzin_fall_add_gilt = yes\n}`,
    'zin_aenor_gather_free_dominions = yes');

  // The crack. Scope: Aenor. Arguments zin_arg_cost (Gilt lost) and zin_arg_breaks (how many may leave); an optional event target
  // zin_fall_cause is the cracking realm, whose neighbours count their shortfall twice.
  const scan = men.map((t, i) => `${t} = {
	if = {
		limit = {
			zin_fall_held = yes
			NOT = { has_country_flag = zin_fall_asked }
		}
		set_temp_variable = { zin_fall_s = zin_fall_g }
		add_to_temp_variable = { zin_fall_s = zin_concord_loyalty }
		if = {
			limit = {
				has_event_target = zin_fall_cause
				is_neighbor_of = event_target:zin_fall_cause
			}
			multiply_temp_variable = { zin_fall_s = 2 }
			subtract_from_temp_variable = { zin_fall_s = zin_fall_line }
		}
		if = {
			limit = {
				check_variable = { zin_fall_s < zin_fall_line }
				check_variable = { zin_fall_s < zin_fall_best }
			}
			set_temp_variable = { zin_fall_best = zin_fall_s }
			set_temp_variable = { zin_fall_pick = ${i + 1} }
		}
	}
}`).join('\n');
  const resolve = men.map((t, i) => `if = {
	limit = { check_variable = { zin_fall_pick = ${i + 1} } }
	${t} = {
		if = {
			limit = { is_ai = no }
			set_country_flag = { flag = zin_fall_asked days = 30 }
			country_event = { id = ${FALL_NS}.10 }
		}
		else = { zin_fall_release_member = yes }
	}
}`).join('\n');
  // The seizure (K150): when the falling apart begins, existing neighbours take listed border states from Aenor. The list is data
  // (fall.seizures: { realm, states }) and may be empty; it runs once, at the first crack after breaks are allowed.
  const seizures = (F.seizures ?? []).map(s => ({ ...s, tag: tagOf(s.realm) }));
  for (const s of seizures) if (!Array.isArray(s.states) || s.states.some(x => !Number.isInteger(x))) throw new Error(`mech_aenor fall: seizure by ${s.realm} needs a list of state ids`);
  effects.zin_fall_seize = list('# Scope: Aenor. Each listed state Aenor still owns passes to the neighbour that takes it (fall.seizures, K150).',
    'set_temp_variable = { zin_fall_seized = 0 }',
    ...seizures.map(s => `if = {\n\tlimit = { country_exists = ${s.tag} }\n${s.states.map(id => `\tif = {\n\t\tlimit = { ${id} = { is_owned_by = ${AEN} } }\n\t\t${s.tag} = { transfer_state = ${id} }\n\t\tadd_to_temp_variable = { zin_fall_seized = 1 }\n\t}`).join('\n')}\n}`),
    `if = {\n\tlimit = { check_variable = { zin_fall_seized > 0 } }\n\tcountry_event = { id = ${FALL_NS}.13 }\n}`);
  // Hold by Law's payoff (the Aenor tree's The Oath Stands, flag zin_fall_law_holds): the crack still costs the Gilt, but no held realm breaks.
  effects.zin_fall_crack = list('set_temp_variable = { zin_fall_c = zin_arg_cost }', 'set_temp_variable = { zin_fall_n = zin_arg_breaks }',
    'if = {', 'limit = { has_country_flag = zin_fall_law_holds }', 'set_temp_variable = { zin_fall_n = 0 }', '}',
    'subtract_from_variable = { zin_fall_gilt = zin_fall_c }', 'zin_fall_clamp_gilt = yes',
    'if = {', 'limit = { zin_fall_date_breaks_allowed = yes }',
    'if = {', 'limit = { NOT = { has_global_flag = zin_fall_seizure_done } }', 'set_global_flag = zin_fall_seizure_done', 'zin_fall_seize = yes', '}',
    'for_loop_effect = {', 'end = zin_fall_n', 'value = zin_fall_i',
    'set_temp_variable = { zin_fall_g = zin_fall_gilt }', `multiply_temp_variable = { zin_fall_g = ${K('hold_ratio')} }`,
    `set_temp_variable = { zin_fall_line = ${K('hold_line')} }`, 'set_temp_variable = { zin_fall_best = 1000 }', 'set_temp_variable = { zin_fall_pick = 0 }',
    scan, resolve, '}', '}');

  Object.assign(effects, t3.effects);
  effects.zin_fall_startup = list(effects.zin_fall_startup, t3.startup);

  // Aenor losing a state or a war (plan section A): called from the on_actions in mech_aenor.mjs, which test the tag first. A state
  // lost to an enemy cracks at most once every lostStateDays days; a capitulation always cracks.
  effects.zin_fall_lose_state = list('# Scope: Aenor, which has just lost control of a state to a country at war with it (on_state_control_changed).',
    'if = {', 'limit = {', 'zin_fall_is_aenor = yes', 'NOT = { has_country_flag = zin_fall_state_lost }', '}',
    `set_country_flag = { flag = zin_fall_state_lost value = 1 days = ${F.lostStateDays} }`,
    call('zin_fall_crack', { cost: K('cost_lost'), breaks: K('breaks_per_crack') }), '}');
  effects.zin_fall_lose_war = list('# Scope: Aenor, capitulated (on_capitulation).',
    'if = {', 'limit = { zin_fall_is_aenor = yes }', call('zin_fall_crack', { cost: K('cost_lost'), breaks: K('breaks_per_crack') }), '}');

  // The monthly tick, inside zin_aenor.2 (Aenor's own pulse). The original Aenor only: a breakaway shares its original tag.
  const stageLines = F.stages.filter(s => s.n > 1).sort((a, b) => b.n - a.n).map(s => `if = {
	limit = {
		zin_fall_date_stage_${s.n} = yes
		check_variable = { global.zin_fall_stage < ${s.n} }
	}
	set_variable = { global.zin_fall_stage = ${s.n} }
}`).join('\n');
  const schedLines = sched.map(s => `if = {
	limit = {
		zin_fall_date_${s.key} = yes
		NOT = { has_global_flag = zin_fall_${s.key} }
		${s.tag} = { zin_fall_held = yes }
	}
	set_global_flag = zin_fall_${s.key}
	country_event = { id = ${FALL_NS}.${s.event} }
}
if = {
	limit = {
		zin_rules_is_historical = yes
		zin_fall_date_${s.key}_latest = yes
		has_global_flag = zin_fall_${s.key}
		${s.tag} = {
			zin_fall_held = yes
			is_ai = yes
		}
	}
	${s.tag} = { zin_fall_release_member = yes }
}`).join('\n');
  effects.zin_fall_tick = list('if = {', 'limit = { zin_fall_is_aenor = yes }',
    `subtract_from_variable = { zin_fall_gilt = ${K('rot')} }`,
    'if = {', `limit = { check_variable = { zin_council_influence > ${F.gilt.templeLine} } }`, `add_to_variable = { zin_fall_gilt = ${K('temple_gain')} }`, '}',
    'zin_fall_clamp_gilt = yes', stageLines, schedLines, t3.tick,
    '# The War of the Last Crowns opens: the Great Crack, every held realm checks.',
    'if = {', 'limit = {', 'has_global_flag = zin_war_of_last_crowns', 'NOT = { has_global_flag = zin_fall_great_crack }', '}', 'set_global_flag = zin_fall_great_crack',
    `country_event = { id = ${FALL_NS}.11 }`, '}',
    'if = {', 'limit = {', 'has_idea = zin_fall_vain_king', 'zin_aenor_king_alive = no', '}', 'remove_ideas = zin_fall_vain_king', '}', '}');

  // The crack of a scheduled break, from its event: the realm's loyalty falls and, on the historical path, an AI realm leaves at its own
  // quarrel (the schedule's target date); then the Gilt pays the cause's cost and the hold rule decides for the others.
  const schedCrack = s => list(`${s.tag} = {\n\tsave_event_target_as = zin_fall_cause\n\t${call('zin_aenor_add_concord_loyalty', { value: K('schedule_loyalty') }).replace(/\n/g, '\n\t')}\n}`,
    `if = {\n\tlimit = {\n\t\tzin_rules_is_historical = yes\n\t\t${s.tag} = {\n\t\t\tzin_fall_held = yes\n\t\t\tis_ai = yes\n\t\t}\n\t}\n\t${s.tag} = { zin_fall_release_member = yes }\n}`,
    call('zin_fall_crack', { cost: K(`cost_${s.cost}`), breaks: K('breaks_per_crack') }));
  const levyCrack = call('zin_fall_crack', { cost: K('cost_levy'), breaks: K('breaks_per_crack') });

  // ---------------------------------------------------------------------------------------------- ideas
  const ideas = [
    ...sideIdeas.map(s => ({ id: `zin_fall_side_${s.key}`, name: s.name, picture: { crown: 'crown_witnesses', claimant: 'throne_gold' }[s.key] ?? 'chain_broken', mods: s.mods,
      desc: { crown: 'Our lords still keep their seats at Parim. The Oath holds us, and we hold to it, for now.', claimant: 'Our lords no longer ask what Parim will give them. They mean to take Parim, and the crown with it.' }[s.key] ?? 'Our lords answer to no crown in Parim. The Oath is a story told at other tables.' })),
    { id: 'zin_fall_vain_king', name: 'A Vain King', picture: 'throne_gold', mods: {},
      desc: 'The King loves gold, feasts and praise. A feast at Parim costs him half what it should; an honest reform costs him twice, and he rarely finishes reading one.' },
  ];

  // ---------------------------------------------------------------------------------------------- decision category and decisions
  const category = { id: 'zin_fall_cat_crowns', o: { title: 'The Scattered Crowns', art: 'crown_witnesses', priority: 35,
    desc: `Of the realms of men that swore at Parim, [?global.zin_fall_count_1|0] still keep their seats, [?global.zin_fall_count_2|0] answer to no crown and [?global.zin_fall_count_3|0] claim Parim for themselves. At Parim the feasts go on: the crown's splendour is [?${AEN}.zin_fall_gilt|0] in a hundred, and a realm whose lords are less loyal than that splendour can cover will leave the Oath at the next quarrel.`,
    visible: 'has_variable = zin_fall_side' } };
  const extraLoc = [];
  const pay = (id, base, vainFactor, text) => {
    // One shared affordability test for available and the custom cost row; the payment is made once in the effect.
    const vain = Math.round(base * vainFactor);
    const can = `OR = {\n\tAND = {\n\t\thas_idea = zin_fall_vain_king\n\t\thas_political_power > ${vain - 1}\n\t}\n\tAND = {\n\t\tNOT = { has_idea = zin_fall_vain_king }\n\t\thas_political_power > ${base - 1}\n\t}\n}`;
    extraLoc.push([`${id}_cost_tt_blocked`, `§R${text}§!`], [`${id}_cost_tt_tooltip`, `${base} £pol_power , or ${vain} £pol_power  while the King is vain.`]);
    return { costTrigger: can, costText: text, availablePay: `hidden_trigger = {\n\t${can.replace(/\n/g, '\n\t')}\n}`,
      debit: `if = {\n\tlimit = { has_idea = zin_fall_vain_king }\n\tadd_political_power = -${vain}\n}\nelse = {\n\tadd_political_power = -${base}\n}` };
  };
  const aen = 'zin_fall_is_aenor = yes';
  const gild = v => call('zin_fall_add_gilt', { value: v });
  const feast = pay('zin_fall_feast', W.feast.cost, W.vainSpectacle, `${Math.round(W.feast.cost * W.vainSpectacle)} or ${W.feast.cost} £pol_power`);
  const triumph = pay('zin_fall_triumph', W.triumph.cost, W.vainSpectacle, `${Math.round(W.triumph.cost * W.vainSpectacle)} or ${W.triumph.cost} £pol_power`);
  const ledgers = pay('zin_fall_honest_ledgers', W.ledgers.cost, W.vainReform, `${W.ledgers.cost} or ${Math.round(W.ledgers.cost * W.vainReform)} £pol_power`);
  const hist = (f = 0) => `modifier = {\n\tfactor = ${f}\n\tzin_rules_is_historical = yes\n}`;
  const decisions = [
    { id: 'zin_fall_feast', icon: 'feast_table', title: 'A Feast at Parim', visible: aen,
      desc: 'Seven days of tables in the palace district, with seats kept for every lord of the Oath. The empty ones are filled with courtiers in borrowed colours. The crown\'s splendour rises; the Golden Court takes its share.',
      available: feast.availablePay, costTrigger: feast.costTrigger, costText: feast.costText, cooldown: W.feast.cooldown,
      effect: list(feast.debit, gild(K('feast_gilt')), call('zin_aenor_add_court_corruption', { value: K('feast_corruption') })),
      ai: list(`base = ${A.feast.base}`, `modifier = {\n\tfactor = ${A.feast.lowFactor}\n\tcheck_variable = { zin_fall_gilt < ${A.feast.low} }\n}`, `modifier = {\n\tfactor = 0\n\tcheck_variable = { zin_fall_gilt > ${A.feast.high} }\n}`) },
    { id: 'zin_fall_triumph', icon: 'banner_league', title: 'A Triumph in the Gilded Street', visible: aen,
      desc: 'The royal host parades through Parim behind the King\'s carriage, with captured banners from wars nobody remembers. The crowds cheer; the soldiers lose a season\'s drill.',
      available: triumph.availablePay, costTrigger: triumph.costTrigger, costText: triumph.costText, cooldown: W.triumph.cooldown,
      effect: list(triumph.debit, gild(K('triumph_gilt')), `army_experience = -${W.triumph.experience}`),
      ai: list(`base = ${A.triumph.base}`, `modifier = {\n\tfactor = ${A.triumph.lowFactor}\n\tcheck_variable = { zin_fall_gilt < ${A.triumph.low} }\n}`, `modifier = {\n\tfactor = 0\n\tcheck_variable = { zin_fall_gilt > ${A.triumph.high} }\n}`) },
    { id: 'zin_fall_crown_for_calm', icon: 'crown_gold', title: 'A Crown for [FROM.GetName]', visible: aen,
      desc: 'The King grants the lords of [FROM.GetName] a crown of gilt silver and the right to be called kings, in return for their oath. Each crown makes Parim look generous, and each crowned lord a little less his.',
      targets: men, target: `FROM = {
	zin_fall_held = yes
	NOT = { has_country_flag = zin_fall_crowned }
}`, rootTrigger: list(aen, `check_variable = { global.zin_fall_stage > ${F.crowns.stage - 1} }`),
      cost: F.crowns.cost, cooldown: 90,
      effect: list(gild(K('crown_gilt')), `FROM = {\n\tset_country_flag = zin_fall_crowned\n\t${call('zin_aenor_add_concord_loyalty', { value: K('crown_loyalty') }).replace(/\n/g, '\n\t')}\n\tcountry_event = { id = ${FALL_NS}.12 }\n}`),
      ai: list('base = 0', `modifier = {\n\tadd = ${A.crown.scheduled}\n\tFROM = {\n\t\tOR = {\n${crownTags.map(t => `\t\t\ttag = ${t}`).join('\n')}\n\t\t}\n\t}\n}`,
        `modifier = {\n\tadd = ${A.crown.other}\n\tNOT = { zin_rules_is_historical = yes }\n\tFROM = { check_variable = { zin_concord_loyalty < ${A.crown.otherBelow} } }\n}`) },
    { id: 'zin_fall_honest_ledgers', icon: 'ledger_coins', title: 'Honest Ledgers', visible: aen,
      desc: 'The Chancellor\'s clerks are sent to read the Oath\'s accounts aloud to the council of every realm of the Oath, and the crown pays back what its tax-farmers took. Loyalty bought this way lasts; the court hates it.',
      available: list('zin_aenor_council_faltering = yes', ledgers.availablePay), costTrigger: ledgers.costTrigger, costText: ledgers.costText, cooldown: W.ledgers.cooldown,
      effect: list(ledgers.debit, call('zin_aenor_add_concord_loyalty_all', { value: K('ledgers_loyalty') }), call('zin_aenor_add_court_corruption', { value: K('ledgers_corruption') })),
      ai: list(`base = ${A.ledgers.base}`, hist(), `modifier = {\n\tfactor = 0\n\tcheck_variable = { zin_aenor_lost_cause < ${A.ledgers.lostCause} }\n}`, `modifier = {\n\tfactor = 0\n\tcheck_variable = { zin_council_influence > ${A.ledgers.council} }\n}`) },
    { id: 'zin_fall_golden_guard', icon: 'sword_shield', title: 'Send the Golden Guard to [FROM.GetName]', visible: aen,
      desc: 'A company of the Golden Guard rides into [FROM.GetName] to remind its lords of their oath. They will remember it, and they will remember the Guard.',
      targets: men, target: `FROM = {
	zin_fall_held = yes
	check_variable = { zin_concord_loyalty < ${W.guard.below} }
}`, rootTrigger: aen,
      available: `has_manpower > ${soldiers(W.guard.manpower) - 1}`, cooldown: W.guard.cooldown,
      effect: list(`add_manpower = -${soldiers(W.guard.manpower)}`, `FROM = {\n\t${call('zin_aenor_add_concord_loyalty', { value: K('guard_loyalty') }).replace(/\n/g, '\n\t')}\n}`, call('zin_world_add_gathering_dark', { value: K('guard_gathering') })),
      ai: list(`base = ${A.guard.base}`, hist(), 'modifier = {\n\tfactor = 0\n\thas_war = yes\n}') },
    { id: 'zin_fall_renew_oath', icon: 'handshake_oath', title: 'Renew the Oath at Parim', visible: list('zin_fall_held = yes'),
      desc: 'Our lords ride to Parim and swear again before the King, and are given gifts for it. It costs us, and it ties us closer to a crown that gives less each year.',
      cost: F.members.renew.cost, cooldown: F.members.renew.cooldown,
      effect: call('zin_aenor_add_concord_loyalty', { value: K('renew_loyalty') }),
      ai: list(`base = ${A.renew.base}`, `modifier = {\n\tfactor = ${A.renew.lowFactor}\n\tcheck_variable = { zin_concord_loyalty < ${A.renew.low} }\n}`) },
    { id: 'zin_fall_return_to_oath', icon: 'charter_free', title: 'Return to the Oath', visible: list('zin_fall_realm_of_men = yes', 'has_country_flag = zin_aenor_free_dominion', `check_variable = { zin_fall_side = 2 }`),
      desc: 'Parim\'s splendour has not faded as fast as we thought. Our lords may go back to the Oath under a Free Charter, and keep their own law in all but defence.',
      available: list(`country_exists = ${AEN}`, `${AEN} = {\n\thas_country_flag = zin_fall_begun\n\tcheck_variable = { zin_fall_gilt > ${F.members.returnGilt - 1} }\n}`, `NOT = { has_war_with = ${AEN} }`),
      cost: F.members.renew.cost,
      effect: list(`${AEN} = { save_global_event_target_as = zin_aenor_rejoin_realm }`, 'zin_aenor_rejoin_dominion = yes', call('zin_fall_set_side', { side: 1 })),
      ai: list(`base = ${A.returnOath.base}`, hist()) },
  ];

  // ---------------------------------------------------------------------------------------------- events (namespace zin_fall)
  const evText = {
    eight_towns: ['Empty Seats at Parim', 'The eight towns of [NOL.GetName] have withdrawn their three seats from the Oath. The crown\'s tax-farmers took the eastern tolls twice this year, and the town councils voted to keep the rest for themselves. At the King\'s table the chairs stand empty, and the King has asked for more wine.'],
    konori_titles: ['Titles for Konori', 'The lords of [KON.GetName] asked Parim for the silver of the old remount contract and were sent patents of nobility instead. They have read them, weighed them, and ridden for the downs of [HNH.GetName], where the contract was never honoured either.'],
    downs_undefended: ['The Downs Undefended', '[HNH.GetName] asked Parim for riders against the raids on its downs. The King was at table; the answer came a month late and promised a commission of inquiry. The riders of the downs have stopped waiting for it.'],
    roll_quarrel: ['The Roll Quarrel', 'The crown\'s assessors came to Hifeco with a new roll of hearths and a new tithe. The council of [SEL.GetName] read it under the Oath-Oak and sent it back unsigned, with the assessors.'],
    pilgrim_fee: ['The Pilgrim Fee', 'Parim has doubled the fee on pilgrims through the South Pass and kept the Guard\'s share for itself. The captains of [KLU.GetName] have stopped sending the fee on, and the bells of the pass ring for no one.'],
    pazoma_presses: ['The Presses of Pazoma', 'Broadsheets from [PAZ.GetName] mock the tolls of its Golden Charter, and the crown\'s men broke the presses that printed them. The town has bought new presses, closed its gates and posted the sheets on them.'],
  };
  const events = [];
  for (const s of sched) {
    const [title, desc] = evText[s.key] ?? (() => { throw new Error(`mech_aenor fall: no text for ${s.key}`); })();
    events.push({ id: s.event, kind: 'country', title, desc: desc.replace(/\[(NOL|KON|HNH|SEL|KLU|PAZ)\.GetName\]/g, (m, t) => `[${tagOf({ NOL: 'Noleksun', KON: 'Konori', HNH: 'Hunhun', SEL: 'Selen', KLU: 'Klungori Guard', PAZ: 'Pazoma' }[t])}.GetName]`),
      picture: 'concord_council', immediate: schedCrack(s), options: [{ key: 'a', text: 'Note it in the rolls.' }] });
  }
  events.push({ id: 10, kind: 'country', title: 'The Gilt Wears Thin', picture: 'concord_council',
    desc: 'Parim\'s feasts no longer feed our lords\' patience. The crown asks for more each year and gives less, and our council asks whether the Oath still binds us. Whatever we answer, the other realms of the Oath will hear of it.',
    options: [
      { key: 'a', text: 'We keep the Oath.', ai: A.choice.keep, effect: call('zin_aenor_add_concord_loyalty', { value: K('renew_loyalty') }) },
      { key: 'b', text: 'We answer to no crown.', ai: A.choice.leave, effect: 'zin_fall_release_member = yes' },
    ] });
  events.push({ id: 11, kind: 'country', title: 'The Gilt Cracks', picture: 'generic_court',
    desc: 'War has come to Aoaz, and the feasts at Parim no longer hide how few of the Oath\'s seats are filled. Every lord still sworn is counting what the crown can do for him, and finding the sum short.',
    immediate: call('zin_fall_crack', { cost: K('cost_last_crowns'), breaks: K('all_breaks') }), options: [{ key: 'a', text: 'Light the lamps of the hall.' }] });
  events.push({ id: 13, kind: 'country', title: 'The Borderlands Change Hands', picture: 'generic_court',
    desc: 'While Parim feasts, its neighbours take what the crown no longer holds. Border lands that sent their tithe to Parim for generations now send it elsewhere, and the court finds it has no army ready to say otherwise.',
    options: [{ key: 'a', text: 'The crown will remember this.' }] });
  events.push({ id: 12, kind: 'country', title: 'A Crown from Parim', picture: 'concord_council',
    desc: 'Riders from Parim bring a crown of gilt silver and a patent: our lord is to be called king, and the Oath to bind us still. The hall cheered. The council read the patent twice and found the tithe unchanged.',
    options: [{ key: 'a', text: 'Long live the King.' }] });

  events.push(...t3.events);
  extraLoc.push(...t3.extraLoc);
  const counts = { ...t3.counts, realmsOfMen: men.length, scheduled: sched.length, crowns: crownTags.length, decisions: decisions.length, events: events.length, ideas: ideas.length, constants: Object.keys(C).length };
  return { constants, triggers, dates: datesText, effects, ideas, category, decisions, events, extraLoc, startup: 'zin_fall_startup = yes', pulse: 'zin_fall_tick = yes', levyCrack, counts, men, sched, seizures, grudges: t3.pairs, pretender: t3.aro };
}

// ------------------------------------------------------------------------------------------------ tranche T3: the many-sided war
// Plan section B. Grudge wars between two realms of men outside the Crown (a pair's heat rises each month in the tick; at the line the
// attacker chooses, or Parim is asked to defend a held realm); the Pretender of Arcedor; the Marcher Captains' rising and the Lost
// Cause's choice. Everything runs inside the fall's tick in zin_aenor.2 or in the events it fires; the pairs are fixed tags from the data.
//   fallT3(F, ctx) -> { constants, dates, effects, startup, tick, events, extraLoc, counts, pairs, aro }
function fallT3(F, { AEN, tagOf, men, K, A, NS }) {
  const G = F.grudges, P = F.pretender, CP = F.captains, LC = F.lostCause;
  const pairs = G.pairs.map((p, i) => ({ ...p, i: i + 1, att: tagOf(p.attacker), def: tagOf(p.defender) }));
  for (const p of pairs) {
    if (!men.includes(p.att)) throw new Error(`mech_aenor fall: grudge attacker ${p.attacker} is not a realm of men of the Oath`);
    if (!Array.isArray(p.stakes) || p.stakes.some(x => !Number.isInteger(x))) throw new Error(`mech_aenor fall: grudge ${p.key} needs a list of state ids as stakes`);
  }
  const aro = tagOf(P.realm);
  if (!men.includes(aro)) throw new Error(`mech_aenor fall: the Pretender's realm ${P.realm} is not a held realm of men`);
  const constants = { cost_claimant: F.costs.claimant, grudge_heat_rate: G.heatRate, grudge_gathering: G.gathering, lost_cause_stay: LC.stay };
  const dates = [...pairs.map(p => dateTrigger(`zin_fall_date_grudge_${p.key}`, p.from, `${p.attacker} and ${p.defender}: the grudge may heat from this date.`)),
    dateTrigger('zin_fall_date_pretender', P.date, 'The Pretender of Arcedor claims Parim.'),
    dateTrigger('zin_fall_date_captains', CP.date, 'The Marcher Captains rise.')].join('\n');
  const heat = p => `global.zin_fall_grudge_heat_${p.key}`;
  const ind = (s, n = 1) => s.replace(/\n/g, `\n${'\t'.repeat(n)}`);
  const effects = {};

  // The attacker's declaration, from zin_fall.20 (scope: the attacker; zin_fall_grudge_pair names the pair). A listed stake the defender
  // still owns comes first; otherwise a state of the defender on the attacker's border. No border, no war.
  effects.zin_fall_grudge_declare = list('# Scope: the attacker of a grudge pair (zin_fall_grudge_pair).', ...pairs.map(p => list(
    'if = {', `limit = { check_variable = { zin_fall_grudge_pair = ${p.i} } }`, 'set_temp_variable = { zin_fall_stake = 0 }',
    ...p.stakes.map((s, j) => `${j ? 'else_if' : 'if'} = {\n\tlimit = { ${s} = { is_owned_by = ${p.def} } }\n\tset_temp_variable = { zin_fall_stake = ${s} }\n}`),
    `if = {\n\tlimit = { check_variable = { zin_fall_stake = 0 } }\n\t${p.def} = {\n\t\trandom_owned_state = {\n\t\t\tlimit = { any_neighbor_state = { is_owned_by = ${p.att} } }\n\t\t\tset_temp_variable = { zin_fall_stake = THIS }\n\t\t}\n\t}\n}`,
    'if = {', 'limit = {', 'check_variable = { zin_fall_stake > 0 }', `country_exists = ${p.def}`, `NOT = { has_war_with = ${p.def} }`, '}',
    `if = {\n\tlimit = { is_in_faction_with = ${p.def} }\n\tleave_faction = yes\n}`,
    `meta_effect = {\n\ttext = {\n\t\tdeclare_war_on = {\n\t\t\ttarget = ${p.def}\n\t\t\ttype = take_state_focus\n\t\t\tgenerator = { [STAKE] }\n\t\t}\n\t}\n\tSTAKE = "[?zin_fall_stake|0]"\n}`,
    `set_global_flag = { flag = zin_fall_grudge_war_${p.key} value = 1 days = ${G.warDays} }`, `set_global_flag = zin_fall_grudge_active_${p.key}`,
    'add_to_variable = { global.zin_fall_grudge_wars = 1 }', call('zin_world_add_gathering_dark', { value: K('grudge_gathering') }), '}',
    `set_variable = { ${heat(p)} = 0 }`, '}')));

  // The Pretender (scope: Arcedor, still held): it leaves the Oath, claims Parim and goes to war for it.
  effects.zin_fall_pretender_rise = list('# Scope: the Pretender\'s realm, held. Plan section A, stage V.',
    'save_event_target_as = zin_fall_cause', 'zin_fall_release_member = yes', call('zin_fall_set_side', { side: 3 }), 'set_country_flag = zin_fall_claimant',
    `if = {\n\tlimit = {\n\t\tcheck_variable = { global.zin_site_parim > 0 }\n\t\tcountry_exists = ${AEN}\n\t\tNOT = { has_war_with = ${AEN} }\n\t}\n\tif = {\n\t\tlimit = { is_in_faction_with = ${AEN} }\n\t\tleave_faction = yes\n\t}\n\tmeta_effect = {\n\t\ttext = {\n\t\t\tdeclare_war_on = {\n\t\t\t\ttarget = ${AEN}\n\t\t\t\ttype = take_state_focus\n\t\t\t\tgenerator = { [PARIM] }\n\t\t\t}\n\t\t}\n\t\tPARIM = "[?global.zin_site_parim|0]"\n\t}\n}`,
    `if = {\n\tlimit = { country_exists = ${AEN} }\n\t${AEN} = {\n\t\tcountry_event = { id = ${NS}.24 }\n\t\t${ind(call('zin_fall_crack', { cost: K('cost_claimant'), breaks: K('breaks_per_crack') }), 2)}\n\t}\n}`);

  // The Marcher Captains (scope: Aenor): a civil war over the march-leaning states, never Parim. The government keeps its own party.
  const govs = FORM_KEYS;
  effects.zin_fall_captains_rise = list('# Scope: Aenor. The unpaid Marcher Captains take the march states (plan section A, stage V).',
    'save_event_target_as = zin_aenor_old_realm',
    ...govs.map((g, i) => `${i ? 'else_if' : 'if'} = {\n\tlimit = { has_government = ${g} }\n\tstart_civil_war = {\n\t\tideology = ${CP.ideology}\n\t\truling_party = ${g}\n\t\tsize = ${CP.size / 100}\n\t\tstates_filter = {\n\t\t\thas_state_flag = zin_aenor_lean_march\n\t\t\tNOT = { zin_is_site_parim = yes }\n\t\t}\n\t\tkeep_political_leader = yes\n\t\tkeep_unit_leaders_trigger = {\n\t\t\tNOT = { has_character_flag = zin_aenor_camp_host }\n\t\t}\n\t\tzin_fall_captains_setup = yes\n\t}\n}`),
    call('zin_fall_crack', { cost: K('cost_claimant'), breaks: K('breaks_per_crack') }), `country_event = { id = ${NS}.25 }`);
  effects.zin_fall_captains_setup = list('# Runs in the new country\'s scope inside start_civil_war: the Captains are a claimant to Parim, not a crown of the fall.',
    'save_global_event_target_as = zin_fall_captains', 'set_country_flag = zin_fall_claimant', 'set_country_flag = zin_aenor_breakaway', 'set_country_flag = zin_fall_realm_of_men',
    'clr_country_flag = zin_fall_begun', 'remove_ideas = zin_fall_vain_king', 'clear_variable = zin_fall_gilt', 'clear_variable = zin_fall_side',
    'set_cosmetic_tag = zin_cosmetic_aenor_captains', call('zin_fall_set_side', { side: 3 }), 'add_to_variable = { global.zin_fall_breakaways = 1 }');

  const startup = list('set_variable = { global.zin_fall_grudge_wars = 0 }', 'set_variable = { global.zin_fall_breakaways = 0 }', ...pairs.map(p => `set_variable = { ${heat(p)} = 0 }`));

  // ---- the tick (scope: Aenor)
  const pairTick = p => list(
    'if = {', 'limit = {', `zin_fall_date_grudge_${p.key} = yes`, p.historical ? '' : 'NOT = { zin_rules_is_historical = yes }', p.notWhen ? `NOT = { has_global_flag = ${p.notWhen} }` : '',
    `NOT = { has_global_flag = zin_fall_grudge_active_${p.key} }`, `country_exists = ${p.att}`, `country_exists = ${p.def}`,
    `${p.att} = {\n\tNOT = { zin_fall_held = yes }\n\tNOT = { has_war_with = ${p.def} }\n}`, '}',
    `add_to_variable = { ${heat(p)} = ${K('grudge_heat_rate')} }`,
    'if = {', `limit = { check_variable = { ${heat(p)} > ${G.heatLine - 1} } }`,
    // a held defender: Parim is asked to defend it
    `if = {\n\tlimit = { ${p.def} = { zin_fall_held = yes } }\n\tset_variable = { ${heat(p)} = 0 }\n\t${p.def} = {\n\t\t${AEN} = { country_event = { id = ${NS}.21 } }\n\t}\n}`,
    `else_if = {\n\tlimit = { check_variable = { global.zin_fall_grudge_wars < ${G.maxWars} } }\n\tset_variable = { ${heat(p)} = 0 }\n\t${p.att} = { set_variable = { zin_fall_grudge_pair = ${p.i} } }\n\t${p.def} = {\n\t\t${p.att} = { country_event = { id = ${NS}.20 } }\n\t}\n}`,
    '}', '}',
    // the end of a grudge war: the year is out, a side is gone, or the war ended on its own
    'if = {', 'limit = {', `has_global_flag = zin_fall_grudge_active_${p.key}`, 'OR = {', `NOT = { has_global_flag = zin_fall_grudge_war_${p.key} }`, `NOT = { country_exists = ${p.att} }`,
    `NOT = { country_exists = ${p.def} }`, `${p.att} = { NOT = { has_war_with = ${p.def} } }`, '}', '}',
    `clr_global_flag = zin_fall_grudge_active_${p.key}`, 'subtract_from_variable = { global.zin_fall_grudge_wars = 1 }',
    `if = {\n\tlimit = {\n\t\tcountry_exists = ${p.att}\n\t\tcountry_exists = ${p.def}\n\t\t${p.att} = { has_war_with = ${p.def} }\n\t}\n\t${p.att} = { white_peace = ${p.def} }\n\t${p.def} = {\n\t\t${p.att} = { country_event = { id = ${NS}.22 } }\n\t}\n\t${p.att} = {\n\t\t${p.def} = { country_event = { id = ${NS}.22 } }\n\t}\n}`,
    '}');
  const tick = list('# Tranche T3: the grudges, the Pretender, the Captains and the old line.', ...pairs.map(pairTick),
    'if = {', 'limit = {', 'zin_fall_date_pretender = yes', 'NOT = { has_global_flag = zin_fall_pretender }', 'NOT = { has_global_flag = zin_aenor_eronel_heir }', `country_exists = ${aro}`, `${aro} = { zin_fall_held = yes }`, '}',
    `${aro} = { set_temp_variable = { zin_fall_s = zin_concord_loyalty } }`, 'set_temp_variable = { zin_fall_g = zin_fall_gilt }', `multiply_temp_variable = { zin_fall_g = ${K('hold_ratio')} }`,
    'add_to_temp_variable = { zin_fall_s = zin_fall_g }',
    `if = {\n\tlimit = { ${aro} = { is_ai = no } }\n\tset_global_flag = zin_fall_pretender\n\t${aro} = { country_event = { id = ${NS}.23 } }\n}`,
    `else_if = {\n\tlimit = {\n\t\tOR = {\n\t\t\tzin_rules_is_historical = yes\n\t\t\tcheck_variable = { zin_fall_s < ${F.gilt.holdLine} }\n\t\t}\n\t}\n\tset_global_flag = zin_fall_pretender\n\t${aro} = { zin_fall_pretender_rise = yes }\n}`, '}',
    'if = {', 'limit = {', 'zin_fall_date_captains = yes', 'NOT = { has_global_flag = zin_fall_captains }', 'has_capitulated = no', 'zin_aenor_captains_held = no',
    `check_variable = { global.zin_fall_breakaways < ${CP.maxBreakaways} }`, 'any_owned_state = {\n\thas_state_flag = zin_aenor_lean_march\n\tNOT = { zin_is_site_parim = yes }\n}',
    `OR = {\n\tzin_rules_is_historical = yes\n\tcheck_variable = { zin_fall_gilt < ${CP.giltBelow} }\n}`, '}',
    'set_global_flag = zin_fall_captains', 'zin_fall_captains_rise = yes', '}',
    'if = {', 'limit = {', 'has_global_flag = zin_lost_cause_old_line', 'has_global_flag = zin_einar_returned', 'NOT = { has_global_flag = zin_fall_old_line_joined }', '}',
    'set_global_flag = zin_fall_old_line_joined', 'zin_following_add_turned_cloaks = yes', '}');

  // ---- events
  const hist0 = 'modifier = {\n\tfactor = 0\n\tzin_rules_is_historical = yes\n}';
  const events = [
    { id: 20, kind: 'country', title: 'An Old Quarrel', picture: 'concord_council',
      desc: 'No crown at Parim stands between us and [FROM.GetName] any more. The old quarrel is told again in every hall: the stolen herds, the broken bargains, the border stones moved in the night. Our captains say the time to settle it is now.',
      options: [
        { key: 'a', text: 'Ride on [FROM.GetName].', ai: A.grudge.ride, effect: 'zin_fall_grudge_declare = yes' },
        { key: 'b', text: 'Let the old quarrel lie.', ai: list(`base = ${A.grudge.lie}`, hist0) },
      ] },
    { id: 21, kind: 'country', title: 'A Plea from [FROM.GetName]', picture: 'concord_council',
      desc: 'Riders from [FROM.GetName] wait in the palace yard. An old neighbour, free of the Oath, is gathering on their border, and the lords of [FROM.GetName] ask Parim for the riders their oath was sworn for.',
      options: [
        { key: 'a', text: 'Send the Golden Guard.', trigger: `has_manpower > ${soldiers(F.ways.guard.manpower) - 1}`,
          ai: list(`base = ${A.appeal.defend}`, `modifier = {\n\tfactor = ${A.appeal.historicalDefend}\n\tzin_rules_is_historical = yes\n}`),
          effect: list(`add_manpower = -${soldiers(F.ways.guard.manpower)}`, `FROM = {\n\t${ind(call('zin_aenor_add_concord_loyalty', { value: K('guard_loyalty') }))}\n}`) },
        { key: 'b', text: 'The King has other cares.', ai: A.appeal.decline,
          effect: list('FROM = { save_event_target_as = zin_fall_cause }', call('zin_fall_crack', { cost: K('cost_undefended'), breaks: K('breaks_per_crack') })) },
      ] },
    { id: 22, kind: 'country', title: 'The Quarrel Rests', picture: 'concord_council',
      desc: 'A year of raids and burned barns has settled nothing between us and [FROM.GetName]. The captains have come home, the heralds have met at the border stones, and both halls call it peace until the next time.',
      options: [{ key: 'a', text: 'Until the next time.' }] },
    { id: 23, kind: 'country', title: 'The Prince of Arcedor', picture: 'generic_court',
      desc: 'Prince Eronel has called our lords to his hall. The King at Parim, he says, sits on a throne he never earned and spends a realm\'s silver on his feasts; the blood of Arcedor is as old as any at Parim, and the crown would sit better on it.',
      options: [
        { key: 'a', text: 'The prince will wait.', ai: A.pretender.keep, effect: call('zin_aenor_add_concord_loyalty', { value: K('renew_loyalty') }) },
        { key: 'b', text: 'Arcedor claims Parim.', ai: A.pretender.claim, effect: 'zin_fall_pretender_rise = yes' },
      ] },
    { id: 24, kind: 'country', title: 'A Pretender in Arcedor', picture: 'generic_court',
      desc: 'Prince Eronel of [FROM.GetName] has torn up his oath before his lords and claims the crown of Parim as his by blood. His riders are already on the lake road, and some of the King\'s own lords are asking what the prince has promised them.',
      options: [{ key: 'a', text: 'Let him come.' }] },
    { id: 25, kind: 'country', title: 'The Captains of the March', picture: 'generic_court',
      desc: 'The march captains have not been paid in a year. They have taken the border forts and the roads, and declared that they hold them for no king who cannot pay his riders. The companies of the Golden Cause, who man half those forts, must choose where they stand.',
      options: [
        { key: 'a', text: 'The League stays with the crown.', ai: list(`base = ${A.lostCause.stay}`, hist0),
          effect: list(`set_temp_variable = { zin_arg_value = ${K('lost_cause_stay')} }`, 'multiply_temp_variable = { zin_arg_value = -1 }', 'zin_aenor_add_lost_cause = yes') },
        { key: 'b', text: 'The League rides with the Captains.', ai: list(`base = ${A.lostCause.ride}`, hist0), trigger: 'has_event_target = zin_fall_captains',
          effect: list('event_target:zin_fall_captains = { set_variable = { zin_aenor_lost_cause = ROOT.zin_aenor_lost_cause } }', 'set_variable = { zin_aenor_lost_cause = 0 }') },
        { key: 'c', text: 'The League holds its forts for the old line of Aen.', ai: A.lostCause.oldLine, effect: 'set_global_flag = zin_lost_cause_old_line' },
      ] },
  ];
  const [cn, cdef, cadj] = CP.name;
  const extraLoc = [['zin_cosmetic_aenor_captains', cn], ['zin_cosmetic_aenor_captains_DEF', cdef], ['zin_cosmetic_aenor_captains_ADJ', cadj]];
  return { constants, dates, effects, startup, tick, events, extraLoc, counts: { grudgePairs: pairs.length }, pairs, aro };
}
