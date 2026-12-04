// The behaviour of the creature realms (docs/zin_creature_behaviour.md; docs/plans/owner_review_20261105/creature_realms.md, "Kinds" and the codes
// H, R, T, V and X; wave W5 of additions_content_plan.md).
//   await buildBehaviour(staged, { countries, rows? })   after the story AI (it reads the world magic tick's moon clock and the Cold Lands season flag).
//                                                         `countries` is the roster table of the realms the builder makes; `rows` (tests) replaces the raw
//                                                         roster rows read from data/world/roster.json.
// A realm's behaviour comes from its roster row: the `behaviour` code (H, R, T, V <overlord> [then X], X), else its subject type (an overlord and a
// subject type make a V realm), else its kind's code (data/behaviour.json). The builder sets country flags at start; every plan and strategy selects
// on a flag and names no tag in a trigger. Strategy ids name only the realm's patron (a T realm's great realm or a V realm's overlord) and the kin
// of an X realm, as data of the roster.
// Writes:
//   common/ai_strategy_plans/zin_behaviour.txt    one plan per code (H, R, T, V, X): research bias and the code's standing strategies
//   common/ai_strategy/zin_behaviour.txt          the conditional strategies: raid windows, covert and homebound brakes, the court of each patron, the bond
//                                                 of each overlord, the X cap and the X chains
//   common/ideas/zin_behaviour.txt                hidden ideas per code with the AI's own modifiers (alliance desire, threat, posture)
//   common/scripted_triggers/zin_behaviour.txt    the moon and season readers, the code readers and zin_behaviour_raid_open for the kind focus trees
//   common/scripted_effects/zin_behaviour.txt     zin_behaviour_x_awaken (the story flag) and, per kind, the habitat seats (zin_hab_seat_*)
//   common/dynamic_modifiers/zin_behaviour.txt    zin_hab_outside (the attrition penalty outside the habitat) and zin_hab_home_<kind> (the home bonus)
//   common/script_constants/zin_behaviour.txt     the clock readings, the X cap and the habitat magnitudes (data/behaviour.json)
//   common/on_actions/zin_behaviour.txt           on_startup: the flags, ideas and habitat of each built realm that has a behaviour
//   interface/zz_zin_behaviour.gfx                the two habitat modifier pictures (icon catalog art)
//   localisation/english/zin_behaviour_l_english.yml
import { readFile } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { ROSTER_FILE } from '../lib/roster.mjs';
import { assertModifiers } from '../lib/core.mjs';
import { kindKeyOf } from '../lib/behaviour_code.mjs';
import { Loc, Sprites, loadCatalogKeys, hdr, format, blk, list, num } from '../lib/mech_court_lib.mjs';

const SPEC = 'docs/zin_creature_behaviour.md';
const MOD = 'behaviour';
export const BEHAVIOUR_DATA = new URL('../data/behaviour.json', import.meta.url);
export const loadBehaviourData = async () => JSON.parse(await readFile(BEHAVIOUR_DATA, 'utf8'));
export const loadRosterRows = () => JSON.parse(readFileSync(ROSTER_FILE, 'utf8')).realms;

const CODES = ['H', 'R', 'T', 'V', 'X'];
const lc = c => c.toLowerCase();
export const flagOf = code => `zin_behaviour_${lc(code)}`;
export const ideaOf = code => `zin_behaviour_idea_${lc(code)}`;
const slug = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
const T = n => '\t'.repeat(n);

// ------------------------------------------------------------------------------------------------- the data, checked
export function checkData(D) {
  const problems = [];
  for (const c of CODES) if (!D.codes[c]) problems.push(`code ${c} is not defined`);
  for (const [k, kind] of Object.entries(D.kinds)) {
    if (!CODES.includes(kind.code)) problems.push(`kind ${k}: code ${kind.code} is not one of ${CODES.join(', ')}`);
    for (const t of kind.timing ?? []) if (!D.timings[t]) problems.push(`kind ${k}: timing ${t} is not defined`);
    if (kind.chain && !D.chains[kind.chain]) problems.push(`kind ${k}: chain ${kind.chain} is not defined`);
    if (!/^[a-z][a-z0-9_]*$/.test(k)) problems.push(`kind ${k}: not a flag-safe key`);
  }
  for (const [a, k] of Object.entries(D.kindAlias)) if (!D.kinds[k]) problems.push(`alias ${a} names the unknown kind ${k}`);
  const diplo = [...D.diplomacy.court, ...D.diplomacy.bond, ...Object.values(D.codes).flatMap(c => c.strategies)];
  for (const s of diplo) if (['befriend', 'antagonize', 'conquer', 'alliance', 'protect', 'support', 'prepare_for_war'].includes(s.type) && Math.abs(s.value) > 100) problems.push(`${s.type} ${s.value}: a diplomacy value above 100 (02_ai_defaults 2.1)`);
  if (!(D.diplomacy.chain.next <= 100 && D.diplomacy.chain.later <= D.diplomacy.chain.next)) problems.push('the chain conquer values must satisfy later <= next <= 100');
  return problems;
}

// ------------------------------------------------------------------------------------------------- one realm's behaviour
export { kindKeyOf };

// What a realm does: { code, x, base, timings, homebound, patron, kind, kin } or null for a realm with no behaviour.
// `byKey` maps a built realm's key to its tag (a patron or overlord must be built); `built` is the list of built rows for the X chains.
export function resolveRealm(row, D, { byKey, built }) {
  const problems = [];
  const kind = kindKeyOf(row, D), K = kind ? D.kinds[kind] : null;
  const owner = row.overlord ?? null;
  let code = null, x = false, shortTag = null;
  const m = row.behaviour ? /^(?:(H|R|T|X)|V ([A-Z0-9]{3})( then X)?)$/.exec(row.behaviour) : null;
  if (row.behaviour && !m) problems.push(`${row.key}: the behaviour code ${JSON.stringify(row.behaviour)} is not H, R, T, X or V <overlord> [then X]`);
  if (m) { if (m[1]) { code = m[1]; } else { code = 'V'; shortTag = m[2]; x = !!m[3]; } }
  else if (owner && D.subjectTypes[row.subjectType]?.auto) code = 'V';
  else if (K) code = K.code;
  if (!code) return { realm: null, problems };
  if (code === 'X') x = true;
  // X is held to its base until the story flag: V with an overlord, otherwise H.
  const base = code === 'X' ? (owner ? 'V' : 'H') : code;
  const out = { key: row.key, tag: byKey.get(row.key) ?? row.tag, code: base, x, kind, timings: [...(K?.timing ?? [])], homebound: !!K?.homebound, patron: null, kin: [] };
  if (base === 'V') {
    if (!owner) problems.push(`${row.key}: a V realm has no overlord in its roster row`);
    else if (!byKey.has(owner)) problems.push(`${row.key}: its overlord ${owner} is not a built realm`);
    else {
      out.patron = owner;
      if (shortTag && byKey.get(owner) !== shortTag) problems.push(`${row.key}: the code V ${shortTag} names a tag that is not its overlord ${owner} (${byKey.get(owner)})`);
    }
  } else if (base === 'T') {
    const key = D.court.override[row.key] ?? D.court.regionPatron[row.region];
    if (!key) problems.push(`${row.key}: no great realm courted in the region ${row.region}`);
    else if (!byKey.has(key)) problems.push(`${row.key}: the great realm ${key} is not a built realm`);
    else out.patron = key;
  }
  if (x && K?.chain) {
    const chain = D.chains[K.chain], at = chain.indexOf(row.key);
    if (at < 0) problems.push(`${row.key}: it is not in the chain ${K.chain}`);
    else out.kin = chain.map((key, i) => ({ key, i })).filter(c => c.key !== row.key && byKey.has(c.key) && built.has(c.key))
      .map(c => ({ key: c.key, tag: byKey.get(c.key), value: Math.abs(c.i - at) === 1 ? D.diplomacy.chain.next : D.diplomacy.chain.later }));
  }
  return { realm: out, problems };
}

export function resolveAll(rows, D, tagByKey) {
  const byKey = new Map(tagByKey), built = new Set(rows.map(r => r.key));
  const realms = [], problems = [];
  for (const row of rows) {
    const r = resolveRealm(row, D, { byKey, built });
    problems.push(...r.problems);
    if (r.realm) realms.push(r.realm);
  }
  return { realms: realms.sort((a, b) => a.key < b.key ? -1 : 1), problems };
}

// ------------------------------------------------------------------------------------------------- script text
const strat = (s, id) => blk('ai_strategy', list(`type = ${s.type}`, id ? `id = ${id}` : '', s.target ? `target = ${s.target}` : '', `value = ${num(s.value)}`));
const block = (name, comment, enable, strategies) => `# ${comment}\n${blk(name, list('allowed = { always = yes }', blk('enable', list(enable)), 'abort_when_not_enabled = yes', strategies))}`;

function plans(D) {
  const parts = CODES.map(c => {
    const C = D.codes[c];
    const flag = c === 'X' ? 'zin_behaviour_x_awake' : flagOf(c);
    const abort = c === 'H' || c === 'V' ? 'has_country_flag = zin_behaviour_x_awake' : 'always = no';
    return `# ${C.name}: ${C.desc}\n${blk(`zin_behaviour_plan_${lc(c)}`, list(
      `name = "zin_behaviour_plan_${lc(c)}"`, `desc = "${C.name}"`,
      'allowed = { always = yes }',
      blk('enable', `has_country_flag = ${flag}`),
      blk('abort', abort),
      blk('research', Object.entries(C.research).map(([k, v]) => `${k} = ${num(v)}`).join('\n')),
      C.strategies.map(s => strat(s)),
      blk('weight', 'factor = 1'),
    ))}`;
  });
  return format(`${hdr(MOD, SPEC, 'One plan per behaviour code: the research bias and the standing strategies of the code. A plan is chosen by the country flag the builder sets from the roster row (zin_behaviour_<code>), never by a tag. H and V drop out when an X realm wakes.')}\n${parts.join('\n')}\n`);
}

function strategies(D, R) {
  const out = [];
  const br = D.brakes;
  const raidOpen = 'zin_behaviour_raid_open = yes';
  out.push(block('zin_behaviour_raid_closed', 'A raider outside its season or timing window does not start a war.', [`has_country_flag = ${flagOf('R')}`, `NOT = { ${raidOpen} }`], [strat(br.raidClosed)]));
  out.push(block('zin_behaviour_covert', 'The covert kinds never declare a war: they work through the court.', ['has_country_flag = zin_timing_covert'], [strat(br.covert)]));
  out.push(block('zin_behaviour_homebound', 'The homebound kinds never leave home: no war and no concentrated push.', ['has_country_flag = zin_homebound'], br.homebound.map(s => strat(s))));
  out.push(block('zin_behaviour_x_cap', 'An awake X realm that holds its cap of states starts no further war.', ['has_country_flag = zin_behaviour_x_awake', 'check_variable = { var = zin_behaviour_x_cap value = 0 compare = greater_than }', 'check_variable = { var = num_of_controlled_states value = zin_behaviour_x_cap compare = greater_than_or_equals }'], [strat(br.xCap)]));
  const patrons = code => [...new Set(R.filter(r => r.code === code && r.patron).map(r => r.patron))].sort();
  for (const key of patrons('T')) {
    const tag = R.tagOf(key);
    out.push(block(`zin_behaviour_court_${key}`, `A trader or guide courts its nearest great realm (${key}): friendship, improved relations, access and docking sold to it.`,
      [`has_country_flag = ${flagOf('T')}`, `has_country_flag = zin_patron_${key}`, `country_exists = ${tag}`], D.diplomacy.court.map(s => strat(s, tag))));
  }
  for (const key of patrons('V')) {
    const tag = R.tagOf(key);
    out.push(block(`zin_behaviour_bond_${key}`, `A vassal of ${key} stays friendly to its overlord and does not man the overlord's border with the overlord's enemies: it joins the overlord's wars only in its own region.`,
      [`has_country_flag = ${flagOf('V')}`, `has_country_flag = zin_patron_${key}`, `country_exists = ${tag}`], D.diplomacy.bond.map(s => strat(s, tag))));
  }
  for (const r of R.filter(r => r.x && r.kin.length)) {
    out.push(block(`zin_behaviour_x_chain_${r.key}`, `${r.key} awake: it presses on the realms of its own kind, the nearest first, until it holds its cap.`,
      ['has_country_flag = zin_behaviour_x_awake', 'NOT = { zin_ai_era_peace = yes }', `has_country_flag = zin_chain_${r.key}`, 'check_variable = { var = num_of_controlled_states value = zin_behaviour_x_cap compare = less_than }'],
      r.kin.map(k => strat({ type: 'conquer', value: k.value }, k.tag))));
  }
  return format(`${hdr(MOD, SPEC, 'Conditional strategies of the behaviour codes. Each block is selected by a country flag; the only ids are the patron or overlord of a realm and the kin of an X realm (roster data). The standing strategies of each code are in common/ai_strategy_plans/zin_behaviour.txt.')}\n${out.join('\n')}\n`);
}

function ideas(D) {
  const mod = o => blk('modifier', Object.entries(o).map(([k, v]) => `${k} = ${num(v)}`).join('\n'));
  const one = (id, o, what) => `# ${what}\n${blk(id, list('allowed = { always = no }', 'removal_cost = -1', mod(o)))}`;
  const body = [...CODES.map(c => one(ideaOf(c), D.codes[c].idea, `${D.codes[c].name}: the AI's own modifiers.`)), one('zin_behaviour_idea_covert', D.covertIdea, 'The covert kinds draw little threat from others.')];
  return format(`${hdr(MOD, SPEC, 'Hidden ideas of the behaviour codes: only the AI modifiers of the category ai (alliance desire, threat, posture, divisions). No tooltip.')}\nideas = {\nhidden_ideas = {\n${body.join('\n')}\n}\n}\n`);
}

function triggers(D) {
  const moon = (n, v) => `zin_moon_is_${n} = {\n\tcheck_variable = { var = global.zin_world_magic_week value = constant:zin_behaviour.moon_${v} compare = equals }\n}`;
  const parts = [
    `# The world magic tick's clock (modules/world_magic.mjs): ${D.moon.note}`, moon('dark', 'dark'), moon('full', 'full'),
    `# ${D.season.note}`, `zin_season_is_winter = {\n\thas_global_flag = ${D.season.winterFlag}\n}`,
    '# The code of the realm (country scope).',
    ...[['hostile', 'H'], ['raider', 'R'], ['trader', 'T'], ['vassal', 'V']].map(([n, c]) => `zin_behaviour_is_${n} = {\n\thas_country_flag = ${flagOf(c)}\n}`),
    '# An X realm, asleep or awake; and the story flag.', `zin_behaviour_is_growing = {\n\thas_country_flag = ${flagOf('X')}\n}`, `zin_behaviour_x_is_awake = {\n\thas_country_flag = zin_behaviour_x_awake\n}`,
    `# True while a raider's season or timing window is open, and always for a realm that is not a raider. A raider with no timing kind raids in every season but the deep winter.\nzin_behaviour_raid_open = {
	OR = {
		NOT = { has_country_flag = ${flagOf('R')} }
		AND = {
			has_country_flag = zin_timing_night
			zin_moon_is_dark = yes
		}
		AND = {
			has_country_flag = zin_timing_winter
			zin_season_is_winter = yes
		}
		AND = {
			has_country_flag = zin_timing_full_moon
			zin_moon_is_full = yes
		}
		AND = {
			NOT = { has_country_flag = zin_timing_night }
			NOT = { has_country_flag = zin_timing_winter }
			NOT = { has_country_flag = zin_timing_full_moon }
			NOT = { zin_season_is_winter = yes }
		}
	}
}`,
  ];
  return format(`${hdr(MOD, SPEC, 'Readers of the behaviour layer: the moon and season clocks, the code of a realm, and the raid window the kind focus trees read in ai_will_do.')}\n${parts.join('\n')}\n`);
}

const habOf = (D, kind) => ({ ...D.habitat.default, ...(D.kinds[kind].habitat ?? {}) });

function effects(D) {
  const kinds = Object.keys(D.kinds).sort();
  const parts = [...CODES.filter(c => c !== 'X').map(c => `# Gives the realm the code ${c} (${D.codes[c].name}): its flag and its hidden idea. Scope: a country. Startup calls it from the roster row.
${blk(`zin_behaviour_give_${lc(c)}`, `set_country_flag = ${flagOf(c)}
add_ideas = ${ideaOf(c)}`)}`),
    `# Marks the realm as an X realm (asleep until zin_behaviour_x_awaken). Scope: a country.
${blk('zin_behaviour_give_x', `set_country_flag = ${flagOf('X')}`)}`,
    ...Object.keys(D.timings).map(t => `# The timing variant ${t} (${D.timings[t].window}). Scope: a country.
${blk(`zin_behaviour_give_timing_${t}`, list(`set_country_flag = zin_timing_${t}`, t === 'covert' ? 'add_ideas = zin_behaviour_idea_covert' : ''))}`),
    `# The homebound mark of the kinds that never leave home. Scope: a country.
${blk('zin_behaviour_give_homebound', 'set_country_flag = zin_homebound')}`,
    `# The story flag of the X kinds (docs/zin_creature_behaviour.md): the realm leaves its base code, takes the posture of an awake X realm and sets its cap of states (the states it holds plus ${D.xCapExtraStates}).
# Scope: the X realm's country. Called from the focus that opens its expansion.
${blk('zin_behaviour_x_awaken', `if = {
	limit = {
		has_country_flag = ${flagOf('X')}
		NOT = { has_country_flag = zin_behaviour_x_awake }
	}
	set_country_flag = zin_behaviour_x_awake
	if = {
		limit = { has_country_flag = ${flagOf('H')} }
		clr_country_flag = ${flagOf('H')}
		remove_ideas = ${ideaOf('H')}
	}
	if = {
		limit = { has_country_flag = ${flagOf('V')} }
		clr_country_flag = ${flagOf('V')}
		remove_ideas = ${ideaOf('V')}
	}
	add_ideas = ${ideaOf('X')}
	set_variable = { zin_behaviour_x_cap = num_of_controlled_states }
	add_to_variable = { zin_behaviour_x_cap = constant:zin_behaviour.x_cap_extra }
}`)}`];
  for (const k of kinds) {
    parts.push(`# Habitat of the ${D.kinds[k].name}. Scope: a state. Marks it as habitat and gives the modifier of the home ground, which acts while the kind's own realm controls the state.
${blk(`zin_hab_seat_${k}`, `set_state_flag = zin_hab_${k}
set_variable = { zin_hab_speed = constant:zin_behaviour_hab.${k}_speed }
set_variable = { zin_hab_supply = constant:zin_behaviour_hab.${k}_supply }
set_variable = { zin_hab_enemy = constant:zin_behaviour_hab.${k}_enemy }
set_variable = { zin_hab_relief = constant:zin_behaviour_hab.${k}_out_attr }
multiply_variable = { zin_hab_relief = -1 }
add_dynamic_modifier = { modifier = zin_hab_home_${k} }
force_update_dynamic_modifier = yes`)}
# Scope: a realm of the ${D.kinds[k].name}. Flags the kind, puts the penalty outside the habitat on the realm and seats the habitat on the states it owns.
${blk(`zin_hab_seat_realm_${k}`, `set_country_flag = zin_kind_${k}
set_variable = { zin_hab_out_attr = constant:zin_behaviour_hab.${k}_out_attr }
add_dynamic_modifier = { modifier = zin_hab_outside }
force_update_dynamic_modifier = yes
every_owned_state = { zin_hab_seat_${k} = yes }`)}`);
  }
  return format(`${hdr(MOD, SPEC, 'The story flag of the X kinds and the habitat seats of every kind (data/behaviour.json "habitat"). Documented in docs/zin_dynamic_effects.md.')}\n${parts.join('\n')}\n`);
}

function dynamicModifiers(D, loc) {
  const kinds = Object.keys(D.kinds).sort();
  const out = [`# The attrition penalty outside the habitat: a country modifier read from zin_hab_out_attr. The relief of zin_hab_home_<kind> cancels it on the habitat's states.\n${blk('zin_hab_outside', list('icon = GFX_modifiers_zin_hab_outside', 'enable = { always = yes }', 'attrition = zin_hab_out_attr'))}`];
  loc.set('zin_hab_outside', 'Far from Their Own Ground');
  loc.set('zin_hab_outside_desc', 'Away from the lands of their own kind, the realm\'s armies tire faster.');
  for (const k of kinds) {
    out.push(`# Home ground of the ${D.kinds[k].name}: acts while the kind's own realm controls the state.\n${blk(`zin_hab_home_${k}`, list('icon = GFX_modifiers_zin_hab_home', blk('enable', `controller = { has_country_flag = zin_kind_${k} }`),
      'army_speed_factor_for_controller = zin_hab_speed', 'local_supplies_for_controller = zin_hab_supply', 'attrition_for_controller = zin_hab_relief', 'enemy_attrition = zin_hab_enemy'))}`);
    loc.set(`zin_hab_home_${k}`, `Home Ground of the ${D.kinds[k].name}`);
    loc.set(`zin_hab_home_${k}_desc`, `The ground the ${D.kinds[k].name.toLowerCase()} hold. While they control it their armies move faster, find supply and wear down their enemies.`);
  }
  return format(`${hdr(MOD, SPEC, 'The habitat modifiers: the penalty outside (a country modifier) and the home bonus of each kind (a state modifier). Values are variables set by the habitat seats from script constants.')}\n${out.join('\n')}\n`);
}

function constants(D) {
  const kinds = Object.keys(D.kinds).sort();
  const hab = kinds.flatMap(k => { const h = habOf(D, k); return [`${k}_out_attr = ${num(h.outAttr)}`, `${k}_speed = ${num(h.speed)}`, `${k}_supply = ${num(h.supply)}`, `${k}_enemy = ${num(h.enemy)}`]; });
  return `${hdr(MOD, SPEC, 'Clock readings, the X cap and the habitat magnitudes of data/behaviour.json.')}
zin_behaviour = {
${T(1)}schema = {
${T(2)}any_key = yes
${T(2)}data = fixed_point
${T(1)}}
${T(1)}moon_dark = ${num(D.moon.dark)}
${T(1)}moon_full = ${num(D.moon.full)}
${T(1)}x_cap_extra = ${num(D.xCapExtraStates)}
}
zin_behaviour_hab = {
${T(1)}schema = {
${T(2)}any_key = yes
${T(2)}data = fixed_point
${T(1)}}
${hab.map(l => T(1) + l).join('\n')}
}
`;
}

function startup(D, R) {
  const lines = R.map(r => {
    const e = [`zin_behaviour_give_${lc(r.code)} = yes`];
    if (r.x) e.push('zin_behaviour_give_x = yes', `set_country_flag = zin_chain_${r.key}`);
    for (const t of r.timings) e.push(`zin_behaviour_give_timing_${t} = yes`);
    if (r.homebound) e.push('zin_behaviour_give_homebound = yes');
    if (r.patron) e.push(`set_country_flag = zin_patron_${r.patron}`);
    if (r.kind) e.push(`zin_hab_seat_realm_${r.kind} = yes`);
    return `${r.tag} = {\n${e.join('\n')}\n}`;
  });
  return format(`${hdr(MOD, SPEC, 'on_startup: the behaviour flags, hidden ideas and habitat of each built realm whose roster row gives it a behaviour. Every line is a country scope, as the engine-form rule startup_scope asks.')}\non_actions = {\non_startup = {\neffect = {\n${lines.join('\n')}\n}\n}\n}\n`);
}

// ------------------------------------------------------------------------------------------------- the module
export async function buildBehaviour(staged, ctx) {
  const D = ctx.data ?? await loadBehaviourData();
  const bad = checkData(D);
  if (bad.length) throw new Error(`behaviour data is invalid:\n  ${bad.join('\n  ')}`);
  const rows = ctx.rows ?? loadRosterRows();
  const builtTags = new Map(ctx.countries.map(c => [c.key, c.tag]));
  const builtRows = rows.filter(r => builtTags.has(r.key));
  const { realms, problems } = resolveAll(builtRows, D, builtTags);
  if (problems.length) throw new Error(`behaviour: ${problems.length} problems:\n  ${problems.join('\n  ')}`);
  const R = Object.assign(realms, { tagOf: key => builtTags.get(key) });
  await assertModifiers('behaviour ideas', Object.assign({}, ...Object.values(D.codes).map(c => c.idea), D.covertIdea));
  await assertModifiers('behaviour habitat', { attrition: 0, army_speed_factor_for_controller: 0, local_supplies_for_controller: 0, attrition_for_controller: 0, enemy_attrition: 0 });

  const loc = new Loc();
  staged.text('common/ai_strategy_plans/zin_behaviour.txt', plans(D));
  staged.text('common/ai_strategy/zin_behaviour.txt', strategies(D, R));
  staged.text('common/ideas/zin_behaviour.txt', ideas(D));
  staged.text('common/scripted_triggers/zin_behaviour.txt', triggers(D));
  staged.text('common/scripted_effects/zin_behaviour.txt', effects(D));
  staged.text('common/dynamic_modifiers/zin_behaviour.txt', dynamicModifiers(D, loc));
  staged.text('common/script_constants/zin_behaviour.txt', constants(D));
  staged.text('common/on_actions/zin_behaviour.txt', startup(D, R));
  const sprites = new Sprites(await loadCatalogKeys());
  sprites.use('GFX_modifiers_zin_hab_home', 'hermitage_hills');
  sprites.use('GFX_modifiers_zin_hab_outside', 'footprints_snow');
  staged.text('interface/zz_zin_behaviour.gfx', sprites.text(hdr(MOD, SPEC, 'The two habitat modifier pictures: icon catalog art until the art pass draws dedicated ones. Loaded after the vanilla files (zz_).')));
  staged.loc('zin_behaviour', loc.entries());
  const byCode = {};
  for (const r of R) byCode[r.code] = (byCode[r.code] ?? 0) + 1;
  return { realms: R.length, byCode, growing: R.filter(r => r.x).length, patrons: [...new Set(R.map(r => r.patron).filter(Boolean))].sort(), kinds: Object.keys(D.kinds).length };
}
