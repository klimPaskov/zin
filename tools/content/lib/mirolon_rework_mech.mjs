// Mirolon's tree rework: the mechanics the reworked tree drives (docs/plans/mirolon_rework/plan.md sections 5 and 13).
//   the Long Fire (5.1): five towers as global values global.zin_fire_tower_<n> (0 dark, 1 half, 2 full), Belief and the Count of Lamps,
//     a lighting that reaches the realms along the chain, and the 180-day test that makes the lamp true or false;
//   the Warden's Council (5.2): a balance of power of the lake towns and the pass-lords, with its two crises;
//   the Watch-Year (5.4): a law of three levels; the Herons (5.3): the agency and two operations; the tree's own helpers.
//   const m = mirolonMech(D, ctx)    ctx = { tagOf, places }   ->  { triggers, effects, bop, ideas, operations, onActions, events, loc }
import { blk, list, num, call, takeArgs, writeEvent } from './mech_court_lib.mjs';
import { soldiers } from './manpower.mjs';

export const NS = 'zin_mirolon_rework';
const clamp = (v, lo, hi) => `clamp_variable = { var = ${v} min = ${lo} max = ${hi} }`;

export function mirolonMech(D, { tagOf, places }) {
  const loc = {}, triggers = [], effects = [], events = [];
  const MIR = tagOf('Mirolon'), PUV = tagOf('Puvulan'), HER = tagOf('Herez'), NLR = tagOf('Nolorim'), KRT = tagOf('Krittik'), MOH = tagOf('Mohelin'), HAL = tagOf('Halia');
  const realm = k => places.realms[k]?.tag ?? null;
  const fx = (id, comment, ...body) => effects.push(blk(id, list(`# ${comment}`, ...body)));
  const tr = (id, comment, ...body) => triggers.push(blk(id, list(`# ${comment}`, ...body)));
  const tip = (key, text) => { loc[key] = text; return `custom_effect_tooltip = ${key}`; };
  const ev = e => { const w = writeEvent(NS, e, { set: (k, v) => { loc[k] = v; } }); events.push(w.text); return w.id; };
  const B = D.belief, F = D.fire, T = D.towers;

  // ---------------------------------------------------------------------------------------------- Belief and the Count of Lamps
  tr('zin_mirolon_believed', 'The Oath believes Mirolon (Belief 60 or more).', `country_exists = ${MIR}`, `${MIR} = { check_variable = { zin_mirolon_belief > 59 } }`);
  fx('zin_mirolon_belief_cap', 'The cap of Belief: 100, less 5 a false lamp, more 10 a true one. Scope: Mirolon.',
    `set_variable = { zin_mirolon_belief_cap = ${B.cap} }`,
    `set_temp_variable = { zin_lamps = zin_mirolon_lamps_false }`, `multiply_temp_variable = { zin_lamps = ${num(B.false_lamp_cap)} }`, 'add_to_variable = { zin_mirolon_belief_cap = zin_lamps }',
    `set_temp_variable = { zin_lamps = zin_mirolon_lamps_true }`, `multiply_temp_variable = { zin_lamps = ${num(B.true_lamp_cap)} }`, 'add_to_variable = { zin_mirolon_belief_cap = zin_lamps }',
    clamp('zin_mirolon_belief_cap', 20, B.cap));
  fx('zin_mirolon_add_belief', 'Argument zin_arg_value. Scope: Mirolon (or any realm: the change goes to Mirolon).', takeArgs('value'),
    blk(MIR, list('zin_mirolon_belief_cap = yes', 'add_to_variable = { zin_mirolon_belief = zin_value }', 'clamp_variable = { var = zin_mirolon_belief min = 0 max = zin_mirolon_belief_cap }')),
    tip('zin_mirolon_belief_tt', 'The Oath\'s belief in the Long Fire changes.'));
  fx('zin_mirolon_belief_floor', 'Argument zin_arg_value: Belief is raised to at least this.', takeArgs('value'),
    blk(MIR, blk('if', list(blk('limit', 'check_variable = { zin_mirolon_belief < zin_value }'), 'set_variable = { zin_mirolon_belief = zin_value }'))), tip('zin_mirolon_belief_floor_tt', 'The Oath\'s belief in the Long Fire rises to at least 60.'));
  fx('zin_mirolon_belief_all', 'The passes held: Belief rises (argument zin_arg_value).', call('zin_mirolon_add_belief', { value: 'zin_arg_value' }));

  // ---------------------------------------------------------------------------------------------- the towers and the chain
  fx('zin_mirolon_tower_set', 'Arguments zin_arg_tower (1 to 5) and zin_arg_level (0 dark, 1 half, 2 full).', takeArgs('tower', 'level'),
    ...T.map(t => blk('if', list(blk('limit', `check_variable = { zin_tower = ${t.n} }`), `set_variable = { global.zin_fire_tower_${t.n} = zin_level }`))),
    tip('zin_mirolon_tower_set_tt', 'A tower of the Long Fire changes.'));
  // The towers go dark by the state of their keepers (monthly, and before every lighting).
  fx('zin_mirolon_fire_refresh', 'The towers by their keepers. Scope: Mirolon.',
    blk('if', list(blk('limit', 'NOT = { any_owned_state = { zin_is_site_mirolon_seat = yes is_controlled_by = ROOT } }'), 'set_variable = { global.zin_fire_tower_2 = 0 }')),
    blk('if', list(blk('limit', `OR = {\n\tNOT = { country_exists = ${NLR} }\n\t${NLR} = { has_war_with = ${MIR} }\n}`), 'set_variable = { global.zin_fire_tower_3 = 0 }')),
    blk('if', list(blk('limit', `OR = {\n\tNOT = { country_exists = ${HER} }\n\t${HER} = { has_war_with = ${MIR} }\n}`), 'set_variable = { global.zin_fire_tower_4 = 0 }')),
    blk('if', list(blk('limit', 'any_country = {\n\tany_owned_state = { zin_is_site_parim = yes }\n\tOR = {\n\t\thas_war_with = ROOT\n\t\thas_global_flag = zin_kingdom_of_light\n\t}\n}'), 'set_variable = { global.zin_fire_tower_5 = 0 }')),
  );
  fx('zin_mirolon_fire_open', 'The Watch on the Passes: the towers take their start values and the Fire\'s values are set. Scope: Mirolon.',
    ...T.map(t => blk('if', list(blk('limit', `NOT = { has_variable = global.zin_fire_tower_${t.n} }`), `set_variable = { global.zin_fire_tower_${t.n} = ${t.start} }`))),
    blk('if', list(blk('limit', 'NOT = { has_variable = zin_mirolon_belief }'), `set_variable = { zin_mirolon_belief = ${B.start} }`, `set_variable = { zin_mirolon_lamps_false = ${B.lamps_false_start} }`, `set_variable = { zin_mirolon_lamps_true = ${B.lamps_true_start} }`)),
    'zin_mirolon_fire_refresh = yes', 'set_country_flag = zin_mirolon_fire_open');
  // Who the Fire reaches: a realm beyond a dark tower is not reached; the League's members are reached from Miherta whatever the chain.
  // The reach flag zin_fire_reached is set for the lighting; the event goes to every reached realm.
  const reach = list(
    'every_country = { limit = { has_country_flag = zin_fire_reached } clr_country_flag = zin_fire_reached }',
    blk('if', list(blk('limit', `check_variable = { global.zin_fire_tower_2 > 0 }\ncheck_variable = { global.zin_fire_tower_3 > 0 }\ncountry_exists = ${NLR}`), `${NLR} = { set_country_flag = zin_fire_reached }`,
      blk('if', list(blk('limit', `check_variable = { global.zin_fire_tower_4 > 0 }\ncountry_exists = ${HER}`), `${HER} = { set_country_flag = zin_fire_reached }`,
        blk('if', list(blk('limit', 'check_variable = { global.zin_fire_tower_5 > 0 }'), 'random_country = {\n\tlimit = {\n\t\tany_owned_state = { zin_is_site_parim = yes }\n\t\tNOT = { tag = ROOT }\n\t}\n\tset_country_flag = zin_fire_reached\n}')))))),
    blk('every_country', list(blk('limit', `NOT = { tag = ${MIR} }\nis_in_faction_with = ${MIR}\nROOT = { has_country_flag = zin_mirolon_league_founded }`), 'set_country_flag = zin_fire_reached')),
  );
  const fireEv = ev({ id: 1, title: 'The Long Fire Is Lit', desc: 'The beacon on the hill above us burns with the Long Fire of Mirolon, passed from tower to tower out of the south. It means the Watch has seen Volgan\'s host, or believes it has. It has been lit before for nothing.', picture: 'mirolon_passes',
    options: [
      { key: 'a', text: 'Send men to the passes.', ai: `base = 10\nmodifier = {\n\tfactor = 3\n\tzin_mirolon_believed = yes\n}\nmodifier = {\n\tfactor = 0.5\n\thas_country_flag = zin_fire_half\n}\nmodifier = {\n\tfactor = 0.3\n\tzin_aenor_is_realm = yes\n\tcheck_variable = { zin_court_corruption > 60 }\n}`,
        effect: list(`give_military_access = ${MIR}`, `send_equipment = { equipment = zin_arms_equipment amount = ${F.arms_sent} target = ${MIR} }`, `set_country_flag = { flag = zin_fire_sent_men days = ${F.test_days} value = 1 }`) },
      { key: 'b', text: 'Stand ready, and guarantee them.', ai: `base = 15\nmodifier = {\n\tfactor = 2\n\tzin_mirolon_believed = yes\n}`, effect: list(`give_guarantee = ${MIR}`, `set_country_flag = { flag = zin_fire_stood_ready days = ${F.test_days} value = 1 }`) },
      { key: 'c', text: 'Let it burn.', ai: `base = 30\nmodifier = {\n\tfactor = 0.3\n\tzin_mirolon_believed = yes\n}` },
    ] });
  fx('zin_mirolon_fire_light', 'A lighting: the Fire runs along the chain and every reached realm answers; the 180-day test begins. Scope: Mirolon.',
    'zin_mirolon_fire_refresh = yes', reach,
    blk('every_country', list(blk('limit', 'has_country_flag = zin_fire_reached'), blk('if', list(blk('limit', `original_tag = ${HER}\ncheck_variable = { global.zin_fire_tower_4 < 2 }`), 'set_country_flag = { flag = zin_fire_half days = 30 value = 1 }')), `country_event = { id = ${fireEv} }`)),
    `set_variable = { zin_mirolon_fire_test_days = ${F.test_days} }`, 'set_variable = { zin_mirolon_fire_proof = zin_mirolon_proof }', 'set_country_flag = zin_mirolon_fire_testing',
    tip('zin_mirolon_fire_light_tt', 'The Long Fire runs north along the beacon line. Every realm it reaches must answer, and for half a year the Watch waits to see whether the lamp is true.'));
  // The lamp proves true: the line was right.
  const trueEv = ev({ id: 2, kind: 'news', title: 'A True Lamp', desc: 'The Long Fire was lit, and the host came. Every court that laughed at Mirolon\'s lamps is counting the realms that answered, and the ones that did not.', picture: 'generic_war', options: [{ key: 'a', text: 'The Watch was right.' }] });
  fx('zin_mirolon_fire_resolve_true', 'The lamp is true: Belief rises, the true count grows, and the realms that sent men are called into Mirolon\'s war. Scope: Mirolon.',
    'clr_country_flag = zin_mirolon_fire_testing', 'clear_variable = zin_mirolon_fire_test_days', 'add_to_variable = { zin_mirolon_lamps_true = 1 }',
    call('zin_mirolon_add_belief', { value: F.true_belief }),
    blk('every_country', list(blk('limit', 'OR = { has_country_flag = zin_fire_sent_men has_country_flag = zin_fire_stood_ready }'), `add_opinion_modifier = { target = ${MIR} modifier = zin_mirolon_opinion_true_lamp }`, 'set_country_flag = zin_fire_answered',
      blk('if', list(blk('limit', `has_country_flag = zin_fire_sent_men\n${MIR} = { has_war_with = ${PUV} }\nNOT = { has_war_with = ${PUV} }`), `add_to_war = { targeted_alliance = ${MIR} enemy = ${PUV} }`)))),
    `news_event = { id = ${trueEv} }`);
  fx('zin_mirolon_fire_resolve_false', 'The lamp is false: Belief falls, the false count grows, and the realms that answered are angry. Scope: Mirolon.',
    'clr_country_flag = zin_mirolon_fire_testing', 'clear_variable = zin_mirolon_fire_test_days', 'add_to_variable = { zin_mirolon_lamps_false = 1 }',
    // The Long Fire's turn (restructure_addendum.md R1): an early lamp risks more Belief, a lamp kept dark until the proof risks less.
    blk('if', list(blk('limit', 'has_country_flag = zin_mirolon_light_early'), call('zin_mirolon_add_belief', { value: D.restructure.fire_turn.early_false_belief }))),
    blk('else_if', list(blk('limit', 'has_country_flag = zin_mirolon_fire_dark'), call('zin_mirolon_add_belief', { value: D.restructure.fire_turn.dark_false_belief }))),
    blk('else_if', list(blk('limit', 'has_country_flag = zin_mirolon_lamps_kept'), 'clr_country_flag = zin_mirolon_lamps_kept', call('zin_mirolon_add_belief', { value: F.false_belief_proved }))),
    blk('else_if', list(blk('limit', `check_variable = { zin_mirolon_fire_proof > ${F.proved_at - 1} }`), call('zin_mirolon_add_belief', { value: F.false_belief_proved }))),
    blk('else_if', list(blk('limit', 'zin_warden_council_agreed = yes'), call('zin_mirolon_add_belief', { value: F.false_belief + 5 }))),
    blk('else', call('zin_mirolon_add_belief', { value: F.false_belief })),
    blk('every_country', list(blk('limit', 'OR = { has_country_flag = zin_fire_sent_men has_country_flag = zin_fire_stood_ready }'), `add_war_support = ${num(F.false_war_support)}`, `add_opinion_modifier = { target = ${MIR} modifier = zin_mirolon_opinion_false_lamp }`, 'clr_country_flag = zin_fire_sent_men', 'clr_country_flag = zin_fire_stood_ready')),
    tip('zin_mirolon_fire_false_tt', 'No host came. The lamp was false, and the Oath believes the next one less.'));
  tr('zin_mirolon_fire_proven', 'The test of a lighting sees war: Mirolon or a realm of the chain at war with the Dominion.',
    `OR = {\n\thas_war_with = ${PUV}\n\tany_country = {\n\t\thas_country_flag = zin_fire_reached\n\t\thas_war_with = ${PUV}\n\t}\n}`);
  fx('zin_mirolon_fire_true', 'The Storm Comes: the true lighting, at once and at no cost.', 'zin_mirolon_fire_light = yes', 'zin_mirolon_fire_resolve_true = yes');
  fx('zin_mirolon_fire_tick', 'The monthly tick of the Fire. Scope: Mirolon.',
    blk('if', list(blk('limit', 'has_country_flag = zin_mirolon_fire_open'), 'zin_mirolon_fire_refresh = yes')),
    blk('if', list(blk('limit', 'has_country_flag = zin_mirolon_fire_testing'),
      blk('if', list(blk('limit', 'zin_mirolon_fire_proven = yes'), 'zin_mirolon_fire_resolve_true = yes')),
      blk('else', list(`subtract_from_variable = { zin_mirolon_fire_test_days = ${F.tick_days} }`, blk('if', list(blk('limit', 'check_variable = { zin_mirolon_fire_test_days < 1 }'), 'zin_mirolon_fire_resolve_false = yes')))))),
    // The Unbending Hall's crisis: the pass-lords light the Fire unbidden, once in two years.
    blk('if', list(blk('limit', 'zin_warden_council_unbending = yes\nNOT = { has_country_flag = zin_mirolon_fire_testing }\nNOT = { has_country_flag = zin_mirolon_unbidden_cd }\nhas_country_flag = zin_mirolon_fire_open'),
      `set_country_flag = { flag = zin_mirolon_unbidden_cd days = ${F.unbidden_days} value = 1 }`, `country_event = { id = ${ev({ id: 3, title: 'The Fire Lit Unbidden', desc: 'The pass-lords did not wait for the Hall. Their riders lit the beacon above Miherta at midnight, and by dawn the Fire was running north. The High Warden can only send the heralds after it.', picture: 'mirolon_passes', options: [{ key: 'a', text: 'It is lit. Let it be true.', effect: 'zin_mirolon_fire_light = yes' }] })} }`)),
  );
  // The Long Fire's text for the decisions and the display (a UI lane builds the display later).
  T.forEach(t => { loc[`zin_fire_tower_name_${t.n}`] = t.name; });

  // ---------------------------------------------------------------------------------------------- the Warden's Council
  const C = D.council, R = Object.fromEntries(C.ranges.map(r => [r.id, r]));
  const range = r => `power_balance_value = { id = ${C.id} value > ${num(r.min - 0.0001)} }\npower_balance_value = { id = ${C.id} value < ${num(r.max + 0.0001)} }`;
  const bop = blk(C.id, list(`initial_value = ${num(C.start)}`, 'left_side = zin_council_lake_side', 'right_side = zin_council_pass_side', `decision_category = ${C.category}`,
    blk('range', list('id = zin_council_hall_agreed', `min = ${num(R.zin_council_hall_agreed.min)}`, `max = ${num(R.zin_council_hall_agreed.max)}`, blk('modifier', Object.entries(R.zin_council_hall_agreed.modifier).map(([k, v]) => `${k} = ${num(v)}`).join('\n')))),
    ...['lake', 'pass'].map(s => blk('side', list(`id = ${C.sides[s].id}`, `icon = GFX_idea_zin_${C.sides[s].art}`, ...C.ranges.filter(r => r.side === s).map(r => blk('range', list(`id = ${r.id}`, `min = ${num(r.min)}`, `max = ${num(r.max)}`, blk('modifier', Object.entries(r.modifier).map(([k, v]) => `${k} = ${num(v)}`).join('\n')))))))),
  ));
  Object.assign(loc, { [C.id]: C.text.name, [`${C.id}_desc`]: C.text.desc, zin_council_lake_side: C.text.lake, zin_council_pass_side: C.text.pass,
    zin_council_quiet_hall: C.text.quiet, zin_council_lake_hall: C.text.lake_hall, zin_council_hall_agreed: C.text.agreed, zin_council_pass_hall: C.text.pass_hall, zin_council_unbending_hall: C.text.unbending });
  for (const [t, ids] of Object.entries({ quiet: ['zin_council_quiet_hall'], lake: ['zin_council_quiet_hall', 'zin_council_lake_hall'], agreed: ['zin_council_hall_agreed'], pass: ['zin_council_pass_hall', 'zin_council_unbending_hall'], unbending: ['zin_council_unbending_hall'] }))
    tr(`zin_warden_council_${t}`, `The Warden's Council stands in ${ids.join(' or ')}.`, `has_power_balance = { id = ${C.id} }`, ids.length === 1 ? range(R[ids[0]]) : blk('OR', ids.map(i => blk('AND', range(R[i]))).join('\n')));
  fx('zin_warden_council_open', 'The Wardens\' Hall: the Council opens. Scope: Mirolon.', blk('if', list(blk('limit', `NOT = { has_power_balance = { id = ${C.id} } }`), `set_power_balance = { id = ${C.id} left_side = zin_council_lake_side right_side = zin_council_pass_side set_value = ${num(C.start)} }`)));
  for (const [size, v] of Object.entries(C.push)) {
    fx(`zin_warden_council_lake_${size}`, 'A lake-town push.', blk('if', list(blk('limit', `has_power_balance = { id = ${C.id} }`), `add_power_balance_value = { id = ${C.id} value = ${num(-v)} tooltip_side = zin_council_lake_side }`)));
    fx(`zin_warden_council_pass_${size}`, 'A pass-lord push.', blk('if', list(blk('limit', `has_power_balance = { id = ${C.id} }`), `add_power_balance_value = { id = ${C.id} value = ${num(v)} tooltip_side = zin_council_pass_side }`)));
    fx(`zin_warden_council_hall_${size}`, 'A push toward the Hall Agreed.',
      blk('if', list(blk('limit', `power_balance_value = { id = ${C.id} value < ${num(-v)} }`), `add_power_balance_value = { id = ${C.id} value = ${num(v)} }`)),
      blk('else_if', list(blk('limit', `power_balance_value = { id = ${C.id} value > ${num(v)} }`), `add_power_balance_value = { id = ${C.id} value = ${num(-v)} }`)),
      blk('else_if', list(blk('limit', `has_power_balance = { id = ${C.id} }`), `set_power_balance = { id = ${C.id} set_value = 0 }`)));
  }
  // The Quiet Hall's crisis opens the Bent Crown (envoys from Nafeher), once.
  fx('zin_warden_council_tick', 'The Council\'s monthly tick: the Quiet Hall\'s crisis. Scope: Mirolon.',
    blk('if', list(blk('limit', 'zin_warden_council_quiet = yes\nNOT = { has_global_flag = zin_mirolon_quiet_crisis }'), 'set_global_flag = zin_mirolon_quiet_crisis')));
  tr('zin_mirolon_bent_crown_open', 'The Bent Crown may come: the Quiet Hall\'s crisis, the Quiet of the Bent Years with Mirolon alone at war, or a fall after a last stand; never after the Unbending.',
    'NOT = { has_global_flag = zin_mirolon_never_bent }',
    `OR = {\n\thas_global_flag = zin_mirolon_quiet_crisis\n\tAND = {\n\t\thas_country_flag = zin_mirolon_bent_remembered\n\t\thas_war_with = ${PUV}\n\t\tis_in_faction = no\n\t}\n\tAND = {\n\t\thas_country_flag = zin_mirolon_last_stand\n\t\thas_global_flag = zin_mirolon_fallen\n\t}\n}`);
  // The count of great powers at war with Volgan is taken each month (zin_mirolon_rework_monthly), so the trigger reads one variable.
  tr('zin_mirolon_volgan_beset', 'Volgan is at war with three great powers.', 'check_variable = { global.zin_volgan_major_foes > 2 }');
  tr('zin_mirolon_in_the_swamp', 'Mirolon governs from exile in Mohelin.', 'is_government_in_exile = yes', `exists = yes`, `has_country_flag = zin_mirolon_swamp_exile`);

  // ---------------------------------------------------------------------------------------------- the Watch-Year (5.4)
  const W = D.watch_year;
  const ideas = Object.entries(W.levels).map(([k, l]) => ({ id: `zin_mirolon_watch_${k}`, picture: 'beacon', mods: l.modifier }));
  Object.assign(loc, { zin_mirolon_watch_kept: 'The Watch-Year Kept', zin_mirolon_watch_kept_desc: 'Every free man and woman serves a year on the beacons, as the Charter says.',
    zin_mirolon_watch_shortened: 'The Watch-Year Shortened', zin_mirolon_watch_shortened_desc: 'The beacons are kept by a season\'s service; the rest of the year the watchers work.',
    zin_mirolon_watch_doubled: 'The Watch-Year Doubled', zin_mirolon_watch_doubled_desc: 'Two years on the beacons and the passes: the whole realm is under arms.' });
  fx('zin_mirolon_watch_year_law', 'The Watch-Year becomes a law at its kept level.', 'add_ideas = zin_mirolon_watch_kept', 'set_country_flag = zin_mirolon_watch_year_law');
  for (const k of Object.keys(W.levels))
    fx(`zin_mirolon_watch_set_${k}`, `The Watch-Year at its ${k} level.`, ...Object.keys(W.levels).filter(o => o !== k).map(o => `if = { limit = { has_idea = zin_mirolon_watch_${o} } remove_ideas = zin_mirolon_watch_${o} }`), `add_ideas = zin_mirolon_watch_${k}`);

  // ---------------------------------------------------------------------------------------------- the Herons (5.3) and the tree's helpers
  loc.zin_mirolon_herons_name = 'The Herons';
  fx('zin_mirolon_found_herons', 'The Herons: the agency is founded and Hadric Thorne recruited.', 'create_intelligence_agency = { name = zin_mirolon_herons_name icon = GFX_zin_agency_logo_men_hands }',
    blk('if', list(blk('limit', 'NOT = { has_character = zin_mirolon_hadric }'), 'recruit_character = zin_mirolon_hadric')), 'set_country_flag = zin_mirolon_herons');
  fx('zin_mirolon_name_candidates', 'The Candidates: the succession of the Hall is set by the Council (realm life reads the flags at the High Warden\'s death).', 'set_country_flag = zin_mirolon_candidates_named',
    blk('if', list(blk('limit', 'zin_warden_council_lake = yes'), 'set_country_flag = zin_mirolon_heir_lake')), blk('else_if', list(blk('limit', 'zin_warden_council_pass = yes'), 'set_country_flag = zin_mirolon_heir_pass')));
  const gialven = realm('gialven'), luminor = realm('luminor');
  fx('zin_mirolon_swear_march', 'One Realm, One Watch: Luminor and Gialven swear into the Hall as march lordships, where they stand.',
    ...[luminor, gialven].filter(Boolean).map(t => blk('if', list(blk('limit', `country_exists = ${t}\n${t} = { NOT = { has_war_with = ROOT } is_subject = no }`), `puppet = ${t}`, `set_autonomy = { target = ${t} autonomy_state = zin_autonomy_tributary_hold }`, `${t} = { set_country_flag = zin_mirolon_march_lord }`))),
    tip('zin_mirolon_swear_march_tt', 'The lamp-keepers of the march swear into the Hall: their lords answer the High Warden\'s call.'));
  fx('zin_mirolon_open_pass_to_mirolon', 'The East Pass Tower (Nolorim\'s scope): Mirolon\'s riders may pass.', `give_military_access = ${MIR}`);
  fx('zin_mirolon_scouts_risk', 'Signs at the Grave-Fields: deep scouting may lose the scouts while the Veil is thick.',
    blk('if', list(blk('limit', `${PUV} = { check_variable = { zin_volgan_veil > 69 } }`), blk('random_list', list(blk('30', list(`add_manpower = -${soldiers(1000)}`, tip('zin_mirolon_scouts_lost_tt', 'Some of the scouts do not come back.'))), blk('70', ''))))));
  fx('zin_mirolon_start_ready_storm', 'The Gates of the Ash Stair: the mission Ready Before the Storm begins.', 'activate_mission = zin_mirolon_ready_storm');
  fx('zin_mirolon_start_hold_stone', 'Hold Every Stone: the mission begins.', 'activate_mission = zin_mirolon_hold_stone');
  fx('zin_mirolon_start_granaries', 'Granaries Against the Siege: the mission begins.', 'activate_mission = zin_mirolon_fill_granaries');
  fx('zin_mirolon_borrow_parim', 'Loans from Parim\'s Bankers: the mission Repay the Houses begins.', 'activate_mission = zin_mirolon_repay_houses');
  fx('zin_mirolon_claim_krittik', 'A claim on Krittik\'s warren state (scope: Mirolon).', blk('if', list(blk('limit', `country_exists = ${KRT}`), `${KRT} = { capital_scope = { add_claim_by = ${MIR} } }`)));
  fx('zin_mirolon_krittik_chartered', 'The Warren Charter (Krittik\'s scope): Krittik becomes Mirolon\'s tributary and digs for it.',
    `${MIR} = { puppet = PREV set_autonomy = { target = PREV autonomy_state = zin_autonomy_tributary_hold } }`, 'set_country_flag = zin_krittik_chartered', `${MIR} = { ${call('zin_mirolon_add_passes', { value: 10 }).replace(/\n/g, ' ')} }`);
  fx('zin_mirolon_halia_defies', 'The Silent Tolls (Halia\'s scope): Halia stops paying, and the galleys answer.', 'set_global_flag = zin_mirolon_halia_defied',
    `add_opinion_modifier = { target = ${MIR} modifier = zin_mirolon_opinion_tolls_defied }`, `reverse_add_opinion_modifier = { target = ${MIR} modifier = zin_mirolon_opinion_tolls_defied }`,
    `${MIR} = { set_country_flag = zin_mirolon_open_guard_salt activate_mission = zin_mirolon_guard_salt }`, tip('zin_mirolon_halia_defies_tt', 'Halia stops the hidden toll and stands with Mirolon; the Dominion\'s galleys will raid its coast.'));
  const southTags = [tagOf('Olen'), HAL, tagOf('Vengaron'), ...['gelon', 'mirodor', 'bennen', 'mencnon', 'fornoro'].map(realm)].filter(Boolean);
  fx('zin_mirolon_invite_south', 'The Free Realms of the South: every free realm of the south hears the wardens (the Ember Lands\' corrupted realms are not asked).',
    ...southTags.map(t => blk('if', list(blk('limit', `country_exists = ${t}\n${t} = { NOT = { has_war_with = ROOT } }`), `${t} = { country_event = { id = zin_mirolon.4 } }`))));
  fx('zin_mirolon_leave_oath', 'The Wardens\' League: Mirolon leaves the Oath of Parim.', blk('if', list(blk('limit', 'is_in_faction = yes\nis_faction_leader = no'), 'leave_faction = yes')), 'set_country_flag = zin_mirolon_league_founded');
  fx('zin_mirolon_wall_of_realms', 'A Wall of Realms: on the Oath\'s road Aenor answers at lower belief; on the League\'s, every member is called on a true lamp.',
    blk('if', list(blk('limit', 'has_country_flag = zin_mirolon_league_founded'), blk('if', list(blk('limit', 'is_faction_leader = yes'), 'set_faction_rule = call_to_war_rule_faction_leader_only')), 'set_country_flag = zin_mirolon_league_called', tip('zin_mirolon_wall_league_tt', 'On a true lamp, every member of the Wardens\' League is called into Mirolon\'s war.'))),
    blk('else', list('set_global_flag = zin_mirolon_wall_oath', tip('zin_mirolon_wall_oath_tt', 'Parim calls the Oath into Mirolon\'s war once its belief reaches 50, not 70.'))));
  fx('zin_mirolon_call_answerers', 'Hope from the North: every realm that answered a true lamp is asked again.',
    blk('every_country', list(blk('limit', `has_country_flag = zin_fire_answered\nNOT = { has_war_with = ${PUV} }`), `country_event = { id = ${fireEv} }`)));
  fx('zin_mirolon_kneel', 'Terms from Nafeher: Mirolon kneels as Volgan\'s client crown (the Dominion\'s own rule).', blk('if', list(blk('limit', 'is_in_faction = yes'), 'leave_faction = yes')), `${PUV} = { puppet = ${MIR} }`, 'set_country_flag = zin_mirolon_bent');
  fx('zin_mirolon_bent_crown', 'The Bent Crown: the toll-gate and the grave-tithe.', 'set_country_flag = zin_mirolon_bent_crown',
    tip('zin_mirolon_bent_crown_tt', `Mirolon collects the Dominion's tolls on the passes, and every year sends ${D.bent.tithe_manpower.toLocaleString('en-GB')} of its young south as the grave-tithe.`));
  fx('zin_mirolon_unbend', 'The Second Unbending: Mirolon leaves its subjecthood.', blk('if', list(blk('limit', `is_subject_of = ${PUV}`), `${PUV} = { set_autonomy = { target = ${MIR} autonomy_state = autonomy_free } }`)), 'clr_country_flag = zin_mirolon_bent_crown', 'clr_country_flag = zin_mirolon_bent');
  // The Mending (plan section 16; these two focuses move to the Fifth Age tree with it).
  fx('zin_mirolon_bury_the_dead', 'Bury the Dead of Two Ages: the Dominion\'s plots in Mirolon\'s states end, and the towns come back to the Hall.',
    blk('every_owned_state', list(blk('limit', 'has_state_flag = zin_volgan_plot'), 'clr_state_flag = zin_volgan_plot', 'remove_dynamic_modifier = { modifier = zin_volgan_plot_modifier }')),
    blk('every_owned_state', list(blk('limit', 'is_core_of = ROOT'), `add_compliance = ${D.mending.bury_compliance}`)),
    tip('zin_mirolon_bury_the_dead_tt', `Nafeher's friends in Mirolon's states are rooted out, and every core state of Mirolon gains ${D.mending.bury_compliance} obedience.`));
  fx('zin_mirolon_free_south', 'The Free South: Mirolon stands behind every free neighbour and is trusted for it.',
    blk('every_neighbor_country', list(blk('limit', `is_subject = no\nNOT = { has_war_with = ROOT }\nNOT = { tag = ${PUV} }`), 'ROOT = { give_guarantee = PREV }', `add_opinion_modifier = { target = ROOT modifier = zin_mirolon_free_south_trust }`)),
    tip('zin_mirolon_free_south_tt', 'Mirolon guarantees every free neighbour that is not at war with it, and each of them trusts Mirolon for it.'));
  // The monthly tick of Mirolon: the Fire, the Council, the Bent Crown's tithe, the silent toll, the swamp-town plots.
  // The Fifth Age band (restructure_addendum.md section 5): it opens with the peoples' flag, any ending of the story events, or from 1 March
  // 1760, so that it never waits on the peoples' module (which ships off by default). The tree's layout is refreshed once, the month it
  // opens (decision E4: the registry's refreshed name).
  tr('zin_mirolon_fifth_age_open', 'The Fifth Age has begun for Mirolon\'s tree.', blk('OR', list('has_global_flag = zin_ending_lost_cause',
    'has_global_flag = zin_ending_children_of_volgan', 'has_global_flag = zin_ending_ashen_throne', 'date > 1760.3.1')));
  fx('zin_mirolon_band_refresh', 'The layout refresh of the Fifth Age band, once, the month it opens. Scope: Mirolon.',
    blk('if', list(blk('limit', 'zin_mirolon_fifth_age_open = yes\nNOT = { has_country_flag = zin_mirolon_band_seen }'), 'set_country_flag = zin_mirolon_band_seen', 'mark_focus_tree_layout_dirty = yes')));
  fx('zin_mirolon_rework_monthly', 'The monthly tick of Mirolon\'s rework.', 'zin_mirolon_fire_tick = yes', 'zin_warden_council_tick = yes', 'zin_mirolon_band_refresh = yes',
    'set_variable = { global.zin_volgan_major_foes = 0 }', blk('every_country', list(blk('limit', `is_major = yes\nhas_war_with = ${PUV}`), 'add_to_variable = { global.zin_volgan_major_foes = 1 }')),
    blk('if', list(blk('limit', 'has_country_flag = zin_mirolon_bent_crown'), `add_manpower = -${D.bent.tithe_manpower / 12 | 0}`, `${PUV} = { add_manpower = ${D.bent.tithe_manpower / 12 | 0} }`)),
    blk('if', list(blk('limit', 'has_country_flag = zin_mirolon_silent_toll'), `add_political_power = -${D.decisions.silent_toll.pp_monthly}`)),
    blk('if', list(blk('limit', `NOT = { has_country_flag = zin_mirolon_families_inland }\n${PUV} = { exists = yes }\nNOT = { has_war_with = ${PUV} }`),
      blk('random_list', list(blk(`${D.decisions.root_out.plot_chance}`, blk('random_owned_state', list(blk('limit', 'NOT = { has_state_flag = zin_volgan_plot }\nNOT = { zin_is_site_mirolon_seat = yes }'), 'set_state_flag = zin_volgan_plot', 'add_dynamic_modifier = { modifier = zin_volgan_plot_modifier }'))), blk(`${100 - D.decisions.root_out.plot_chance}`, ''))))));

  const onActions = blk('on_actions', list(
    blk('on_startup', blk('effect', blk(MIR, list(`set_variable = { zin_mirolon_belief = ${B.start} }`, `set_variable = { zin_mirolon_lamps_false = ${B.lamps_false_start} }`, `set_variable = { zin_mirolon_lamps_true = ${B.lamps_true_start} }`)))),
    blk(`on_monthly_${MIR}`, blk('effect', 'zin_mirolon_rework_monthly = yes')),
    // Prepare the Bridges: a pass state the Dominion takes loses its roads at once. ROOT is the new controller, FROM.FROM the state.
    blk('on_state_control_changed', blk('effect', blk('FROM.FROM', blk('if', list(blk('limit', `owner = { original_tag = ${MIR} has_country_flag = zin_mirolon_bridges_ready }\nROOT = { zin_is_volgan = yes }`), 'damage_building = { type = infrastructure damage = 2 }'))))),
  ));
  const opinions = { zin_mirolon_opinion_true_lamp: { value: F.true_opinion, decay: 0.5 }, zin_mirolon_opinion_false_lamp: { value: F.false_opinion, decay: 0.5 }, zin_mirolon_opinion_tolls_defied: { value: D.decisions.silent_toll_defied_opinion, decay: 0 }, zin_mirolon_free_south_trust: { value: D.mending.free_south_opinion, decay: 0 } };
  Object.assign(loc, { zin_mirolon_opinion_true_lamp: 'Answered a True Lamp', zin_mirolon_opinion_false_lamp: 'Answered a False Lamp', zin_mirolon_opinion_tolls_defied: 'Defied the Silent Tolls', zin_mirolon_free_south_trust: 'Stood Behind the Free South', zin_volgan_plot_modifier: 'Nafeher\'s Friends' });
  return { triggers, effects, bop, ideas, onActions, events, loc, opinions, fireEv };
}
