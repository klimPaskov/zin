// Tests of Coldor's holds and the Long Ice crossings (owner decisions K113 and K115; spec docs/specs/04_mechanics/cold_lands.md,
// sections 10 and 11). They call the builder directly with the roster and assert on the staged files; nothing needs a prior build.
// Each rule must hold on the real output, and the failure rules must fire on a mutated input.
// Run: cd tools && node --test content/mech_long_ice.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { countryTable } from './lib/roster.mjs';
import { Staged } from './lib/core.mjs';
import { parse } from './lib/clausewitz.mjs';
import { checkCommands } from './lib/mp_check.mjs';
import { buildMechLongIce, loadLongIceData, LONG_ICE_DEPENDENCIES, longIceGeography, SECTORS } from './modules/mech_long_ice.mjs';
import { buildMechCold } from './modules/mech_cold.mjs';
import { FORM_KEYS } from './modules/ideologies.mjs';

const countries = countryTable();
const DATA = await loadLongIceData();
const clone = v => JSON.parse(JSON.stringify(v));
const tagOf = n => countries.find(c => c.name === n).tag;
const COL = tagOf('Coldor');

async function build(mutate, extra = {}) {
  const data = clone(DATA);
  if (mutate) mutate(data);
  const staged = new Staged();
  const result = await buildMechLongIce(staged, { countries, data, ...extra });
  const scripts = new Map([...staged.files].filter(([k]) => k.endsWith('.txt')).map(([k, v]) => [k, v.toString('utf8')]));
  const locBytes = staged.files.get('localisation/english/zin_long_ice_l_english.yml');
  return { staged, result, scripts, locBytes, all: [...scripts.values()].join('\n') };
}
const base = await build();
const coldResult = await buildMechCold(new Staged(), { countries });
const f = rel => { const t = base.scripts.get(rel); assert(t, `missing staged file ${rel}`); return t; };
const EF = f('common/scripted_effects/zin_long_ice.txt'), DEC = f('common/decisions/zin_long_ice.txt'), OA = f('common/on_actions/zin_long_ice.txt');
const EV_H = f('events/zin_holds.txt'), EV_L = f('events/zin_long_ice.txt');

/** The text of a top-level block `name = {`, or '' when absent. */
function block(text, name) {
  const m = new RegExp(`^\\t*${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')} = \\{`, 'm').exec(text);
  if (!m) return '';
  let depth = 0;
  for (let i = m.index + m[0].length - 1; i < text.length; i++) {
    if (text[i] === '{') depth++;
    else if (text[i] === '}' && --depth === 0) return text.slice(m.index, i + 1);
  }
  return '';
}

// Commands whose children are parameters the vocabulary checker does not list, and the forms of rule (popularity triggers and set_popularities keys).
const PARAM_CHILDREN = new Set(['array', 'prioritize', 'idea', 'days', 'flag', 'building', 'size', 'province', 'ruling_party', 'elections_allowed', 'ideology', 'popularity', 'type', 'amount', 'text', 'DAYS', 'PROV',
  ...FORM_KEYS, 'bunker', 'receiver', 'resources', 'steel']);
async function vocabularyProblems(scripts) {
  const known = new Set([...Object.values(base.result.definitions).flat(), ...Object.values(coldResult.definitions).flat(), ...LONG_ICE_DEPENDENCIES.flatMap(d => d.names), ...PARAM_CHILDREN]);
  return checkCommands(scripts, known);
}

test('the module stages its files and its text in UTF-8 with a BOM', () => {
  for (const rel of base.result.files) assert(base.staged.files.has(rel), `not staged: ${rel}`);
  assert(base.locBytes, 'no localisation staged');
  assert.deepEqual([...base.locBytes.subarray(0, 3)], [0xef, 0xbb, 0xbf]);
  for (const [rel, text] of base.scripts) assert.doesNotThrow(() => parse(text), rel);
});

test('every command is engine vocabulary or a name this module, the Cold Lands mechanic or a declared owner defines', async () => {
  const problems = await vocabularyProblems(base.scripts);
  assert.deepEqual(problems, []);
});

test('no world-wide pulse: no every-country hook, no every_state, and the runner hangs on the Cold Lands tags (perils D-06)', () => {
  assert(!/^\s*on_(monthly|weekly|daily)\s*=/m.test(OA), 'an every-country periodic hook');
  for (const [rel, text] of base.scripts) {
    assert(!/\bevery_state\b|\brandom_state\b|\bany_state\b/.test(text), `${rel} iterates every state`);
  }
  const hooks = [...OA.matchAll(/on_monthly_([A-Z0-9]{3})\b/g)].map(m => m[1]);
  const cold = countries.filter(c => !c.addition && c.scan === 'Cold Lands').map(c => c.tag);
  assert.deepEqual(hooks.sort(), cold.sort());
  assert.match(block(EF, 'zin_long_ice_monthly'), /zin_holds_monthly = yes/);
});

test('the waves walk only the bounded bank arrays the builder resolved from the Long Ice', () => {
  const g = base.result.geography;
  assert(g.south > 0 && g.north > 0 && g.crossings > 0, 'the river resolved no bank on the map in the mod');
  const wave = block(EF, 'zin_long_ice_wave');
  for (const s of SECTORS) {
    assert.match(wave, new RegExp(`global\\.zin_long_ice_crossings_${s}`));
    assert.match(wave, new RegExp(`global\\.zin_long_ice_south_${s}`));
  }
  const startup = block(EF, 'zin_long_ice_startup');
  assert.equal((startup.match(/set_state_flag = zin_long_ice_south\b/g) ?? []).length, g.south);
  assert.equal((startup.match(/set_state_flag = zin_long_ice_north\b/g) ?? []).length, g.north);
  assert.equal((startup.match(/set_state_flag = zin_long_ice_crossing\b/g) ?? []).length, g.crossings);
  const dams = (startup.match(/set_state_flag = zin_long_ice_dam\b/g) ?? []).length;
  assert(dams > 0 && dams <= g.crossings, `${dams} dams on ${g.crossings} crossings`);
});

test('the freeze waits on the winter and the season clears every Long Ice flag at the Thaw', () => {
  const season = block(EF, 'zin_long_ice_season'), freeze = block(EF, 'zin_long_ice_freeze'), thaw = block(EF, 'zin_long_ice_thaw');
  for (const d of DATA.numbers.freeze_delay) assert.match(season, new RegExp(`zin_long_ice_t_delay = ${d}\\b`));
  assert.match(freeze, /set_global_flag = zin_long_ice_frozen_w/);
  assert.match(freeze, /zin_long_ice_first_ice days = 25/);
  for (const s of SECTORS) assert.match(thaw, new RegExp(`clr_global_flag = zin_long_ice_frozen_${s}`));
  for (const fl of ['zin_long_ice_first_ice', 'zin_long_ice_rotten', 'zin_long_ice_great_crossing']) assert.match(thaw, new RegExp(`clr_global_flag = ${fl}`));
  assert.match(thaw, /zin_long_ice_open_season_roll = yes/, 'the rare open-season raid is rolled at the Thaw');
});

test('the open season is guarded: the bridge guard cuts the raid chance and an empty crossing at war raises it', () => {
  const roll = block(EF, 'zin_long_ice_open_season_roll');
  assert.match(roll, new RegExp(`zin_long_ice_t_chance = ${DATA.numbers.open_raid_chance}\\b`));
  assert.match(roll, new RegExp(`zin_long_ice_t_chance = ${DATA.numbers.open_raid_chance_guarded}\\b`));
  assert(DATA.numbers.open_raid_chance_guarded < DATA.numbers.open_raid_chance / 4);
  assert.match(roll, /has_war = yes/);
});

test('breaking a bridge or a dam needs a war with a north-bank realm and never declares one', () => {
  for (const id of ['zin_long_ice_break_bridge', 'zin_long_ice_break_dam']) {
    const d = block(DEC, id);
    assert(d, `missing ${id}`);
    assert.match(d, /any_enemy_country = \{ zin_long_ice_north_realm = yes \}/);
  }
  assert(!/declare_war_on|create_wargoal|start_border_war/.test(DEC), 'a decision starts a war');
  assert.match(block(DEC, 'zin_long_ice_rebuild'), /has_war = no/);
});

test('the historical path: the AI breaks every rising and the Free Holds never rise', () => {
  const ev = EV_H.slice(EV_H.indexOf('id = zin_holds.4'));
  assert.match(ev, /zin_cold_historical = yes/);
  const free = ev.slice(ev.indexOf('name = zin_holds.4.e'));
  assert.match(free, /zin_cold_historical = no/);
  if (!DATA.numbers.free_holds_ready) assert.match(free.slice(0, free.indexOf('zin_holds_free_holds = yes')), /always = no/, 'the Free Holds stay closed until their flag art is installed');
  assert.match(block(DEC, 'zin_holds_sell_the_dead'), /zin_cold_historical = yes/);
});

test('the holds move every month: deaths, escapes into the runners pool while frozen, releases and temper', () => {
  const m = block(EF, 'zin_holds_monthly');
  for (const v of ['zin_holds_dead_year', 'zin_holds_run_year', 'zin_holds_freed_year', 'global.zin_long_ice_runners', 'zin_holds_temper']) assert(m.includes(v), v);
  assert.match(m, /escape_frozen|zin_holds_t_run = 3/);
  assert.match(block(EF, 'zin_holds_refresh'), /zin_holds_ore/);
});

test('every realm of men south of the river holds the Exile Compact at the start (K115 answer 2)', () => {
  const s = block(EF, 'zin_holds_startup');
  assert.match(s, /zin_holds_may_send = yes[\s\S]*set_country_flag = zin_holds_compact/);
  const t = block(f('common/scripted_triggers/zin_long_ice.txt'), 'zin_holds_may_send');
  assert.match(t, /has_country_flag = zin_people_men/);
});

test('the Long Ice startup runs before the holds, so the south-bank realms count as senders', () => {
  assert.match(EV_H, /zin_long_ice_startup = yes\s*\n\s*zin_holds_startup = yes/);
});

test('a missing text, an unused text and a map with no candidates fail the build', async () => {
  await assert.rejects(build(d => { delete d.text['zin_holds.2.t']; }), /no text for zin_holds.2.t/);
  await assert.rejects(build(d => { d.text.zin_unused_key = 'x'; }), /nothing uses: zin_unused_key/);
  const geo = longIceGeography(DATA.numbers, COL);
  await assert.rejects(build(null, { geography: { ...geo, candidates: { ...geo.candidates, mine: [] } } }), /zin_holds_candidate_mine|candidate/);
});

test('the iron share: senders earn the rights to hold states, mine-holds first and iron only, and the Right of the Fire can end it', () => {
  const assign = block(EF, 'zin_holds_assign_rights');
  const first = assign.indexOf('give_resource_rights');
  assert(first > 0, 'no rights are given');
  assert.match(assign.slice(first, assign.indexOf('}', assign.indexOf('}', first) + 1) + 1), /resources = \{ steel \}/, 'the first hold given is a mine-hold, iron only');
  assert.match(assign, /global\.zin_holds_senders/);
  assert.match(assign, /has_country_flag = zin_holds_share_ended/);
  assert.match(block(EF, 'zin_holds_startup'), /zin_holds_assign_rights = yes/);
  assert.match(block(EF, 'zin_holds_yearly'), /zin_holds_assign_rights = yes/);
  assert.match(block(EF, 'zin_holds_end_rights'), /remove_resource_rights = \d+/);
  assert.match(block(DEC, 'zin_holds_end_share'), /has_country_flag = zin_holds_way_fire/);
  assert.match(block(DEC, 'zin_holds_sell_share'), /has_country_flag = zin_holds_way_market/);
  assert.match(block(DEC, 'zin_sentence_empty_gaols'), /NOT = \{ has_country_flag = zin_holds_rights \}/, 'the sender weighs the iron it is owed');
});
