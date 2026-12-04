// The four wars of the first day (docs/specs/02_lore/01_start_situation.md, "The four wars of the first day"; owner answer 26 of
// 21 November 2026, which overrides the ruling of 18 October 2026 that no country is at war at the start).
//   await buildFirstWars(staged, { countries })
// The War of the Hearth-Iron (Goldoroth against Dondor), the War of the Grey Ford (Gunwyn against Girdon), the War of the Seven Wells
// (Stabilo against Noris) and the War of the Runaways (Coldor against Melkgard) are already running when the game loads (owner answer 230): each
// attacker's history file begins its war under the start date, 1748.3.1, with declare_war_on and add_to_war for the allies, as vanilla's 1939 start
// begins Japan's war in history (history/countries/JAP - Japan.txt, MAN - Manchukou.txt); buildFirstWars returns those blocks as `history` (by
// tag) for modules/countries.mjs to write. on_startup only opens the war: passage, flags, relations, spirits and the opening events.
// Each war's attacker keeps a month count on its own monthly hook (on_monthly_<TAG>) and, once the war has dragged on and both sides are weary
// or it has run its longest, offers the defender its terms; the defender's answer may end it with a white peace between every pair of the two
// sides. The Grey Ford is ended on the historical course by the war-king's peace of the Western Crossing (zin_west_end_ford_war calls
// zin_first_wars_end_grey_ford).
// Writes:
//   common/script_constants/zin_first_wars.txt      the months of each war and the refusal rest
//   common/scripted_effects/zin_first_wars.txt      the start, the months, the end of each war
//   common/on_actions/zin_first_wars.txt            on_startup and the attackers' own monthly hooks
//   common/ideas/zin_first_wars.txt, common/opinion_modifiers/zin_first_wars.txt
//   common/scripted_triggers/zin_first_wars.txt     zin_first_wars_side: a side of a first-day war that still runs
//   common/peace_conference/ai_peace/zin_first_wars.txt  the AI takes nothing from such a side, or from a western crown before CP 18 (L9)
//   events/zin_first_wars.txt                       namespace zin_first_wars: 1-4 opening, 5-8 news, 11-14 terms, 21-24 peace news
//   localisation/english/zin_first_wars_l_english.yml
import { assertModifiers } from '../lib/core.mjs';
import { Loc, loadJson, hdr, format, list, blk, writeEvent, wordProblems, notCp1252 } from '../lib/mech_court_lib.mjs';
import { STRATEGY_VALUES } from '../checks/engine_forms.mjs';

const SPEC = 'docs/specs/02_lore/01_start_situation.md';
const MOD = 'first_wars';
const K = key => `constant:zin_first_wars.${key}`;
const ge = (v, n) => `check_variable = { var = ${v} value = ${n} compare = greater_than_or_equals }`;

export async function buildFirstWars(staged, ctx) {
  const D = await loadJson('first_wars.json');
  const byName = new Map(ctx.countries.map(c => [c.name, c.tag]));
  const tag = n => { const t = byName.get(n); if (!t) throw new Error(`first_wars: ${n} is not in the roster`); return t; };
  const loc = new Loc();
  const effects = {}, monthly = new Map(), history = new Map();
  const constants = { ...D.constants };
  const events = [];
  for (const w of D.wars) {
    const A = tag(w.attacker), B = tag(w.defender), sideA = w.sideA.map(tag), sideB = w.sideB.map(tag);
    if (sideA[0] !== A || sideB[0] !== B) throw new Error(`first_wars: ${w.key}: each side begins with its leader`);
    if (sideA.some(t => sideB.includes(t))) throw new Error(`first_wars: ${w.key}: a realm on both sides`);
    constants[`${w.key}_min_months`] = w.minMonths; constants[`${w.key}_max_months`] = w.maxMonths;
    const T = w.text, flag = `zin_first_war_${w.key}`, months = `zin_fw_${w.key}_months`;
    const evOpen = w.n, evNews = w.n + 4, evPeace = w.n + 10, evEnded = w.n + 20;
    const allies = (side, leader, enemy) => side.slice(1).map(t => `if = {\nlimit = {\ncountry_exists = ${t}\n${t} = { NOT = { has_war_with = ${enemy} } }\n}\n${t} = { add_to_war = { targeted_alliance = ${leader} enemy = ${enemy} hostility_reason = asked_to_join } }\n}`);
    const claims = w.goal === 'claims'
      ? [`every_state = {\nlimit = {\nis_owned_by = ${B}\nany_neighbor_state = { is_owned_by = ${A} }\n}\nadd_claim_by = ${A}\n}`,
        // a realm with no common border still has a claim to fight for: the defender's seat
        `if = {\nlimit = { NOT = { any_state = { is_owned_by = ${B} is_claimed_by = ${A} } } }\n${B} = { capital_scope = { add_claim_by = ${A} } }\n}`]
      : [];
    const goal = w.goal === 'claims' ? 'take_claimed_state' : w.goal;
    const ideas = (w.ideas ?? []).flatMap(i => i.who.map(n => `if = {\nlimit = { country_exists = ${tag(n)} }\n${tag(n)} = { ${i.permanent ? `add_ideas = ${i.idea}` : `add_timed_idea = { idea = ${i.idea} days = ${i.days} }`} }\n}`));
    const opinions = w.opinions.flatMap(([a, b, m]) => [`${tag(a)} = { add_opinion_modifier = { target = ${tag(b)} modifier = ${m} } }`, `${tag(b)} = { add_opinion_modifier = { target = ${tag(a)} modifier = ${m} } }`]);
    const leave = (w.leaveFaction ?? []).map(([l, m]) => `if = {\nlimit = { ${tag(m)} = { is_in_faction_with = ${tag(l)} } }\n${tag(l)} = { remove_from_faction = ${tag(m)} }\n}`);
    const everyone = [...sideA, ...sideB];
    // A neutral realm between the sides lets one side's hosts through and joins no side (owner answer 189: Pertolor in the Runaways).
    const P = w.passage, via = P ? tag(P.from) : null;
    if (P && everyone.includes(via)) throw new Error(`first_wars: ${w.key}: ${P.from} gives passage and so stays out of the war`);
    if (P && !P.to.map(tag).every(t => sideA.includes(t) || sideB.includes(t))) throw new Error(`first_wars: ${w.key}: passage goes to belligerents only`);
    const passage = P ? P.to.map(tag).map(t => `if = {\nlimit = {\ncountry_exists = ${via}\ncountry_exists = ${t}\n}\n${via} = { give_military_access = ${t} }\n}`) : [];
    // What the world already holds on the first day, written into the attacker's history under the start date as vanilla writes Japan's war
    // against China (history/countries/JAP - Japan.txt, 1939.1.1: declare_war_on; MAN - Manchukou.txt: add_to_war): the wars are running when
    // the game loads and no declaration is shown. Everything is written in the attacker's file, so the order the history files load in does not matter.
    history.set(A, [...(history.get(A) ?? []), list(`# ${w.name}: ${w.sideA.join(', ')} against ${w.sideB.join(', ')}. Already at war when the game begins.`,
      'if = {', 'limit = {', `country_exists = ${A}`, `country_exists = ${B}`, `NOT = { ${A} = { has_war_with = ${B} } }`, '}',
      ...leave, ...claims,
      `${A} = {
declare_war_on = {
target = ${B}
type = ${goal}
}
}`,
      ...allies(sideA, A, B), ...allies(sideB, B, A), '}')]);
    // The rest of the first day (on_startup, in one country): the passage, the relations, the spirits, the flags and the war's own count, and the
    // word of the war, which reaches the belligerents and the world as the opening of the game, not as a declaration.
    effects[`zin_first_wars_open_${w.key}`] = list(`# ${w.name}: the flags, relations and opening events of the war the history files began. Scope: any.`,
      'if = {', `limit = { ${A} = { has_war_with = ${B} } }`,
      ...passage,
      ...opinions, ...ideas, ...(w.crossingFlags ?? []).map(f => `set_global_flag = ${f}`),
      `set_global_flag = ${flag}`, `${A} = {
set_variable = { ${months} = 0 }
set_variable = { zin_fw_${w.key}_max = ${K(`${w.key}_max_months`)} }
}`,
      ...everyone.map(t => `if = {
limit = { country_exists = ${t} }
${t} = { country_event = { id = zin_first_wars.${evOpen} days = 1 } }
}`),
      `${A} = { news_event = { id = zin_first_wars.${evNews} days = 2 } }`, '}',
      'else = {', `log = "ZIN first wars: ${w.key} is not at war on the first day (history 1748.3.1 of ${A})"`, '}');
    // The end: a white peace between every pair still at war, the war's own spirits gone, the peace news once.
    const pairs = sideA.flatMap(a => sideB.map(b => `if = {\nlimit = {\ncountry_exists = ${a}\ncountry_exists = ${b}\n${a} = { has_war_with = ${b} }\n}\n${a} = { white_peace = ${b} }\n}`));
    const drop = (w.ideas ?? []).flatMap(i => i.who.map(n => `if = {\nlimit = { country_exists = ${tag(n)} }\n${tag(n)} = { remove_ideas = ${i.idea} }\n}`));
    effects[`zin_first_wars_end_${w.key}`] = list(`# Ends ${w.name}: white peace between every pair of the two sides still at war. Scope: any. Runs once.`,
      'if = {', `limit = { has_global_flag = ${flag} }`, `clr_global_flag = ${flag}`, ...pairs, ...drop,
      ...(w.crossingFlags ?? []).filter(f => f === 'zin_west_grey_ford_war').map(f => `clr_global_flag = ${f}`),
      `if = {\nlimit = { country_exists = ${A} }\n${A} = { news_event = { id = zin_first_wars.${evEnded} days = 1 } }\n}`, '}');
    // The attacker's month: count, then offer terms once the war is old and both sides weary, or it has run its longest.
    monthly.set(A, list(`# ${w.name}: the month. Scope: ${w.attacker}.`,
      'if = {', `limit = { has_global_flag = ${flag} }`,
      'if = {', `limit = { NOT = { has_war_with = ${B} } }`, `zin_first_wars_end_${w.key} = yes`, '}',
      'else = {', `add_to_variable = { ${months} = 1 }`,
      `set_temp_variable = { zin_fw_min = ${K(`${w.key}_min_months`)} }`, `set_temp_variable = { zin_fw_max = ${K(`${w.key}_max_months`)} }`,
      'if = {', 'limit = {', `NOT = { has_country_flag = zin_fw_${w.key}_refused }`, ge(months, 'zin_fw_min'), 'OR = {', ge(months, 'zin_fw_max'),
      `AND = {\nhas_war_support < ${w.weariness}\n${B} = { has_war_support < ${w.weariness} }\n}`, '}', '}',
      `${B} = { country_event = { id = zin_first_wars.${evPeace} days = 1 } }`, '}', '}', '}'));
    // events
    const inA = `OR = {\n${sideA.map(t => `tag = ${t}`).join('\n')}\n}`;
    events.push({ id: evOpen, kind: 'country', title: T.opening.title, picture: 'generic_war', desc: [{ trigger: inA, text: T.opening.descA }, { text: T.opening.descB }], options: [{ key: 'a', text: T.opening.option }] });
    events.push({ id: evNews, kind: 'news', title: T.news.title, picture: 'generic_war', desc: T.news.desc, options: [{ key: 'a', text: T.news.option }] });
    const AI = w.peaceAi;
    events.push({ id: evPeace, kind: 'country', title: T.peace.title, picture: w.key === 'grey_ford' ? 'grey_ford_truce' : 'generic_peace', desc: T.peace.desc, options: [
      { key: 'a', text: T.peace.accept, ai: `base = ${AI.base}\nmodifier = {\nadd = ${AI.losing}\nsurrender_progress > 0.2\n}\nmodifier = {\nadd = ${AI.long}\nFROM = { ${ge(months, `zin_fw_${w.key}_max`)} }\n}`, effect: `zin_first_wars_end_${w.key} = yes` },
      { key: 'b', text: T.peace.refuse, ai: `base = 50\nmodifier = {\nfactor = 2\nFROM = { surrender_progress > 0.2 }\n}`, effect: `FROM = { set_country_flag = { flag = zin_fw_${w.key}_refused days = ${D.constants.refusal_days} } }` }] });
    events.push({ id: evEnded, kind: 'news', title: T.ended.title, picture: 'generic_peace', desc: T.ended.desc, options: [{ key: 'a', text: T.ended.option }] });
  }
  effects.zin_first_wars_start = list('# The opening of the four wars of the first day (owner answer 26; the wars themselves are begun by the attackers history files). Scope: any. Runs once.', 'if = {', 'limit = { NOT = { has_global_flag = zin_first_wars_begun } }', 'set_global_flag = zin_first_wars_begun',
    ...D.wars.map(w => `zin_first_wars_open_${w.key} = yes`), '}');

  // Goldoroth's dark king (owner ruling relayed on 21 November): evil and conquest-hungry from the start, and freed from Zol's shadow later
  // by Einar with Glo, after which Goldoroth stands on Einar's side. The Einar story events call the hook; nothing here fires it.
  const G = D.goldoroth, GOL = tag('Goldoroth'), FO = G.freedOpinion;
  D.opinion[FO.id] = { name: FO.name, value: FO.value };
  effects.zin_goldoroth_free_the_king = list(
    '# The hook of the freeing: the King of Goldoroth is free of the shadow and turns to Einar\'s side. Scope: any. Runs once.',
    '# Ends the War of the Hearth-Iron if it still burns, turns the realm to the Light, swaps its AI from conquest to friendship with the',
    '# Hearth-Iron (the strategies read zin_goldoroth_freed) and marks it zin_einar_aligned for the coalition rules of the Einar story.',
    'if = {', `limit = {\nNOT = { has_global_flag = zin_goldoroth_freed }\ncountry_exists = ${GOL}\n}`, 'set_global_flag = zin_goldoroth_freed',
    'zin_first_wars_end_hearth_iron = yes',
    `${GOL} = {`, 'set_country_flag = zin_einar_aligned',
    `set_politics = { ruling_party = ${G.freedPolitics.ruling} elections_allowed = no }`,
    `set_popularities = { ${Object.entries(G.freedPolitics.popularities).map(([k, v]) => `${k} = ${v}`).join(' ')} }`,
    `add_stability = ${G.freedStability}`, '}',
    ...FO.with.map(tag).flatMap(t => [`if = {\nlimit = { country_exists = ${t} }\n${t} = {\nremove_opinion_modifier = { target = ${GOL} modifier = zin_opinion_border_raids }\nadd_opinion_modifier = { target = ${GOL} modifier = ${FO.id} }\n}\n${GOL} = {\nremove_opinion_modifier = { target = ${t} modifier = zin_opinion_border_raids }\nadd_opinion_modifier = { target = ${t} modifier = ${FO.id} }\n}\n}`]),
    '}');
  // How each war is fought (vanilla front_control, common/ai_strategy/CHI.txt): attackers press, defenders hold carefully, so no war is
  // decided in a month; every strategy lasts only while its war burns. Peace over time is the terms of the attacker's month.
  // execution_type takes the installed documentation's values only (checks/engine_forms.mjs, strategy_execution)
  for (const w of D.wars) for (const r of w.ai) if (r.type === 'front_control' && !STRATEGY_VALUES.execution_type.has(r.execution)) throw new Error(`first_wars.json ${w.key}: execution ${r.execution} is not one of ${[...STRATEGY_VALUES.execution_type].join(', ')}`);
  const warStrategies = D.wars.flatMap(w => {
    const byWho = new Map();
    for (const r of w.ai) { if (!byWho.has(r.who)) byWho.set(r.who, []); byWho.get(r.who).push(r); }
    return [...byWho].map(([who, rows]) => blk(`zin_first_wars_${w.key}_${tag(who).toLowerCase()}`,
      `enable = {\noriginal_tag = ${tag(who)}\nhas_global_flag = zin_first_war_${w.key}\nhas_war_with = ${tag(rows[0].enemy)}\n}\nabort_when_not_enabled = yes\n${rows.map(r => r.type === 'front_control'
        ? blk('ai_strategy', `type = front_control\ntag = ${tag(r.enemy)}\nratio = ${r.ratio}\npriority = ${r.priority}\nordertype = front\nexecution_type = ${r.execution}`)
        : blk('ai_strategy', `type = ${r.type}\nid = "${tag(r.enemy)}"\nvalue = ${r.value}`)).join('\n')}`));
  });
  const gStrat = (id, enable, rows) => blk(id, `enable = {\n${enable}\n}\nabort_when_not_enabled = yes\n${rows.map(([type, n, v]) => blk('ai_strategy', `type = ${type}\nid = "${tag(n)}"\nvalue = ${v}`)).join('\n')}`);
  staged.text('common/ai_strategy/zin_first_wars.txt', format(`${hdr(MOD, SPEC, 'Goldoroth\'s dark king: conquest-hungry while the shadow holds him, a friend of the Hearth-Iron once freed (zin_goldoroth_free_the_king).')}
${gStrat('zin_first_wars_goldoroth_conquest', `original_tag = ${GOL}\nNOT = { has_global_flag = zin_goldoroth_freed }`, G.conquest)}
${gStrat('zin_first_wars_goldoroth_freed', `original_tag = ${GOL}\nhas_global_flag = zin_goldoroth_freed`, G.freed)}
${warStrategies.join('\n')}
`));

  // ---------------------------------------------------------------------------------------------- the peace of a first-day war
  // Fault L9 (the playtest of 28 November 2026, docs/plans/longrun/faults.md): Werlendor surrendered three months into the Grey Ford
  // (NDiplomacy.BASE_CONDITIONAL_PEACE_MONTHS), and the winners took both its states in the peace held for it alone. Under the historical
  // and plausible courses the AI takes nothing from a loser whose first-day war still runs, nor from a western crown before the western
  // armies take Parim (checkpoint 18). The free course and human negotiators keep the engine's hand: no cost modifier changes.
  const sides = D.wars.map(w => `AND = {\nhas_global_flag = zin_first_war_${w.key}\nOR = {\n${[...w.sideA, ...w.sideB].map(n => `original_tag = ${tag(n)}`).join('\n')}\n}\n}`);
  staged.text('common/scripted_triggers/zin_first_wars.txt', format(`${hdr(MOD, SPEC, 'Who fights a first-day war that still runs (country scope).')}\n${blk('zin_first_wars_side', `OR = {\n${sides.join('\n')}\n}`)}\n`));
  const spare = (id, comment, loser) => `# ${comment}\n${blk(id, `peace_action_type = { take_states puppet liberate force_government }\nenable = {\nNOT = { zin_rules_is_free = yes }\nROOT.FROM.FROM = {\n${loser}\n}\n}\nai_desire = -1000`)}`;
  staged.text('common/peace_conference/ai_peace/zin_first_wars.txt', format(`${hdr(MOD, SPEC, 'Peace AI for the first-day wars and the western crowns (fault L9). All active desires add up; 0 or less means the AI takes nothing. ROOT negotiates, ROOT.FROM takes, ROOT.FROM.FROM gives.')}
peace_ai_desires = {
${spare('zin_first_wars_spare_the_sides', 'A side of a first-day war that still runs loses nothing in a peace: its war ends by its own terms (white peace) or its story.', 'zin_first_wars_side = yes')}
${spare('zin_first_wars_spare_the_western_crowns', 'No peace takes land from a western crown before the western armies take Parim (checkpoint 18, the Gunwyn plan and werlendor.md).', 'has_country_flag = zin_region_west_lands\ncheck_variable = { global.zin_path_cp18 = 0 }')}
}
`));

  // ---------------------------------------------------------------------------------------------- files
  staged.text('common/script_constants/zin_first_wars.txt', format(`${hdr(MOD, SPEC, 'Tuning of the four wars of the first day (tools/content/data/first_wars.json). Months and days.')}\nzin_first_wars = {\nschema = {\nany_key = yes\ndata = fixed_point\n}\n${Object.entries(constants).map(([k, v]) => `${k} = ${v}`).join('\n')}\n}\n`));
  const blkAll = o => Object.entries(o).sort(([a], [b]) => a.localeCompare(b, 'en')).map(([n, b]) => blk(n, b)).join('\n');
  staged.text('common/scripted_effects/zin_first_wars.txt', format(`${hdr(MOD, SPEC, 'The four wars of the first day: their start, the attackers\' months and their end.')}\n${blkAll({ ...effects, ...Object.fromEntries([...monthly].map(([t, b]) => [`zin_first_wars_month_${t.toLowerCase()}`, b])) })}\n`));
  staged.text('common/on_actions/zin_first_wars.txt', format(`${hdr(MOD, SPEC, 'The wars are already running at the start (their history blocks begin them) and on_startup opens them; each attacker keeps its war\'s months on its own monthly hook.')}
on_actions = {
on_startup = {
effect = {
# on_startup runs on no scope ("Invalid Scope ... provided: None"), so the start effect runs in one country.
random_country = {
zin_first_wars_start = yes
}
}
}
${[...monthly.keys()].map(t => `on_monthly_${t} = {\neffect = {\nzin_first_wars_month_${t.toLowerCase()} = yes\n}\n}`).join('\n')}
}
`));
  for (const [id, i] of Object.entries(D.ideas)) { await assertModifiers(id, i.mods); loc.set(id, i.name); loc.set(`${id}_desc`, i.desc); }
  staged.text('common/ideas/zin_first_wars.txt', format(`${hdr(MOD, SPEC, 'The spirits of the first day\'s wars: the companies hired by both sides of the Grey Ford, Corogon\'s silver, Buldor\'s contract-book, Melkgard\'s gauntlet oath.')}
ideas = {
country = {
${Object.entries(D.ideas).map(([id, i]) => blk(id, `picture = zin_${i.picture}\nallowed = { always = no }\nallowed_civil_war = { always = yes }\nremoval_cost = -1\n${blk('modifier', Object.entries(i.mods).map(([k, v]) => `${k} = ${v}`).join('\n'))}`)).join('\n')}
}
}
`));
  for (const [id, o] of Object.entries(D.opinion)) loc.set(id, o.name);
  staged.text('common/opinion_modifiers/zin_first_wars.txt', format(`${hdr(MOD, SPEC, 'The relations the start spec promised for the belligerents (the others are defined by their owners).')}\nopinion_modifiers = {\n${Object.entries(D.opinion).map(([id, o]) => blk(id, `value = ${o.value}`)).join('\n')}\n}\n`));
  const written = events.map(e => writeEvent('zin_first_wars', e, loc));
  staged.text('events/zin_first_wars.txt', format(`${hdr(MOD, SPEC, 'Namespace zin_first_wars: 1-4 the opening of each war for its belligerents, 5-8 the world\'s news, 11-14 the terms offered to the defender, 21-24 the peace.')}\nadd_namespace = zin_first_wars\n${written.map(w => w.text).join('\n')}\n`));
  const entries = loc.entries();
  const problems = [...await wordProblems(entries), ...notCp1252(entries), ...Object.entries(entries).filter(([, v]) => /\bZol\b|shadow|Triton|Lost Cause/i.test(v)).map(([k]) => `${k}: names what the peoples do not know, or a retired name`)];
  if (problems.length) throw new Error(`first_wars text breaks the rules (${problems.length}):\n  ${problems.join('\n  ')}`);
  staged.add('localisation/english/zin_first_wars_l_english.yml', loc.bytes());
  return { history: new Map([...history].map(([t, parts]) => [t, `1748.3.1 = {\n${parts.join('\n')}\n}`])), wars: D.wars.map(w => ({ key: w.key, attacker: tag(w.attacker), defender: tag(w.defender), sideA: w.sideA.map(tag), sideB: w.sideB.map(tag) })), effects: Object.keys(effects), events: written.map(w => w.id), loc: entries };
}
