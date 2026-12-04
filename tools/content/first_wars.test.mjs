// Tests for the four wars of the first day (modules/first_wars.mjs, docs/specs/02_lore/01_start_situation.md; owner answer 26).
// They build only this module. Run: node --test tools/content/first_wars.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { countryTable } from './lib/roster.mjs';
import { Staged } from './lib/core.mjs';
import { buildFirstWars } from './modules/first_wars.mjs';

const countries = countryTable();
const tag = n => countries.find(c => c.name === n).tag;
const staged = new Staged();
const built = await buildFirstWars(staged, { countries });
const text = rel => { assert(staged.files.has(rel), rel); return staged.files.get(rel).toString('utf8').replace(/^﻿/, ''); };
const eff = text('common/scripted_effects/zin_first_wars.txt'), on = text('common/on_actions/zin_first_wars.txt'), ev = text('events/zin_first_wars.txt');
const block = name => { const i = eff.indexOf(`${name} = {`); assert(i >= 0, name); let d = 0, j = eff.indexOf('{', i); const s = j; for (; j < eff.length; j++) { if (eff[j] === '{') d++; else if (eff[j] === '}' && --d === 0) break; } return eff.slice(s, j); };

test('The four wars have the sides of the world bible, under today\'s realms', () => {
  const sides = Object.fromEntries(built.wars.map(w => [w.key, [w.sideA, w.sideB]]));
  assert.deepEqual(sides.hearth_iron, [['Goldoroth', 'Dark Gate', 'Brakurg'].map(tag), ['Dondor', 'Belonton', 'Blackton'].map(tag)]);
  assert.deepEqual(sides.grey_ford, [['Gunwyn', 'Thenon', 'Pellkith'].map(tag), ['Girdon', 'Saopon', 'Werlendor'].map(tag)]);
  assert.deepEqual(sides.seven_wells, [['Stabilo', 'Drak'].map(tag), ['Noris', 'Mostok', 'Rhumarae'].map(tag)]);
  assert.deepEqual(sides.runaways, [['Coldor', 'Horidor', 'Dountumm'].map(tag), ['Melkgard', 'Portogalor'].map(tag)]);
  for (const b of ['Buldor', 'Corogon']) assert(!built.wars.some(w => [...w.sideA, ...w.sideB].includes(tag(b))), `${b} is not at war`);
});

test('Each war is already running at load (the attacker\'s history, owner answer 230), its allies join by add_to_war guarded in their own scope, and claims always exist', () => {
  assert(/on_startup = \{\s*effect = \{\s*(#[^\n]*\s*)?random_country = \{\s*zin_first_wars_start = yes/.test(on), 'the start runs inside one country (on_startup has no scope)');
  assert(block('zin_first_wars_start').includes('set_global_flag = zin_first_wars_begun'));
  for (const w of built.wars) {
    const s = built.history.get(w.attacker);
    assert(s.startsWith('1748.3.1 = {'), `${w.key}: the war begins in the attacker's history under the start date`);
    assert(!/country_event|news_event|set_global_flag/.test(s), `${w.key}: history holds the war, not its announcement`);
    assert.equal((s.match(/declare_war_on = \{/g) ?? []).length, 1, w.key);
    assert(!block(`zin_first_wars_open_${w.key}`).includes('declare_war_on'), `${w.key}: nothing is declared on the first day`);
    for (const t of [...w.sideA.slice(1), ...w.sideB.slice(1)]) assert(s.includes(`${t} = { NOT = { has_war_with =`) && s.includes(`${t} = { add_to_war = {`), `${w.key}: ${t}`);
    if (s.includes('take_claimed_state')) assert(s.includes(`capital_scope = { add_claim_by = ${w.attacker} }`), `${w.key}: a claim always exists`);
  }
  assert(built.history.get(tag('Stabilo')).includes(`${tag('Noris')} = { remove_from_faction = ${tag('Naamis')} }`), 'Naamis keeps out of a war over wells');
  assert(block('zin_first_wars_open_grey_ford').includes('set_global_flag = zin_west_truce_broken'), 'the crossing knows the truce is broken');
});

test('The wars can end: the attacker\'s own month offers terms, the end makes white peace between every pair, and the crossing\'s peace calls it', () => {
  assert(!/\bon_(monthly|weekly|daily) = \{/.test(on), 'only per-tag hooks');
  for (const w of built.wars) {
    assert(on.includes(`on_monthly_${w.attacker} = {`), w.key);
    const end = block(`zin_first_wars_end_${w.key}`);
    assert.equal((end.match(/white_peace = /g) ?? []).length, w.sideA.length * w.sideB.length, w.key);
    const month = block(`zin_first_wars_month_${w.attacker.toLowerCase()}`);
    assert(month.includes(`constant:zin_first_wars.${w.key}_min_months`) && month.includes(`constant:zin_first_wars.${w.key}_max_months`));
  }
  const crossing = readFileSync(new URL('./modules/mech_crossing.mjs', import.meta.url), 'utf8');
  assert(crossing.includes("'zin_first_wars_end_grey_ford = yes'"), 'the war-king\'s peace ends the Grey Ford war');
  const dark = readFileSync(new URL('./modules/mech_dark.mjs', import.meta.url), 'utf8');
  assert(dark.includes('NOT = { ${GOL} = { has_war_with = ${DON} } }'), 'no border clash during the open war');
});

test('Every war has its opening for both sides, a news event, terms and a peace, within the text budget', () => {
  for (const n of [1, 2, 3, 4]) for (const id of [n, n + 4, n + 10, n + 20]) assert(ev.includes(`id = zin_first_wars.${id}\n`), id);
  for (const [k, v] of Object.entries(built.loc)) {
    assert(v.split(/(?<=[.!?])\s+/).length <= 7, `${k}: more than seven sentences`);
    assert(!/\bZol\b|shadow/i.test(v), `${k}: names what the peoples do not know`);
  }
});

test('Pertolor lets Coldor and Horidor through when the Runaways begin and joins no side (owner answer 189, docs/plans/longrun/l6)', async () => {
  const PRT = tag('Pertolor'), s = block('zin_first_wars_open_runaways');
  for (const t of ['Coldor', 'Horidor'].map(tag)) assert(s.includes(`${PRT} = { give_military_access = ${t} }`), `access to ${t}`);
  assert.equal((s.match(/give_military_access/g) ?? []).length, 2, 'no other passage');
  for (const w of built.wars) assert(![...w.sideA, ...w.sideB].includes(PRT), `${w.key}: Pertolor on a side`);
  assert(!new RegExp(`${PRT} = \\{ (add_to_war|declare_war_on)|target = ${PRT}\\b|enemy = ${PRT}\\b|targeted_alliance = ${PRT}\\b`).test(eff), 'Pertolor never goes to war');
  assert(!text('common/ai_strategy/zin_first_wars.txt').includes(`original_tag = ${PRT}`), 'no war strategy for Pertolor');
  assert(/Pertolor stays out of the war/.test(built.loc[Object.keys(built.loc).find(k => built.loc[k].startsWith('Coldor and Horidor march'))]), 'the news says so');
  const { migrate } = await import('../migrations/roster_v2_first_wars.mjs');
  const v2 = migrate(JSON.parse(readFileSync(new URL('./data/first_wars.json', import.meta.url), 'utf8'))).wars.find(w => w.key === 'runaways');
  assert.deepEqual(v2.passage, { from: 'Pertolor', to: ['Coldor', 'Horidor'] }, 'the roster v2 sides keep the passage');
  assert(![...v2.sideA, ...v2.sideB].includes('Pertolor'));
});

test('Goldoroth\'s dark king: conquest-hungry from the start, and a hook that frees him to Einar\'s side', () => {
  const GOL = tag('Goldoroth'), DND = tag('Dondor');
  assert(built.history.get(GOL).includes('type = annex_everything'), 'he wants all of Dondor');
  const ai = text('common/ai_strategy/zin_first_wars.txt');
  assert(/zin_first_wars_goldoroth_conquest = \{[\s\S]*?NOT = \{ has_global_flag = zin_goldoroth_freed \}[\s\S]*?type = conquer\s*id = "DND"/.test(ai));
  assert(/zin_first_wars_goldoroth_freed = \{[\s\S]*?has_global_flag = zin_goldoroth_freed[\s\S]*?type = befriend\s*id = "DND"/.test(ai));
  const free = block('zin_goldoroth_free_the_king');
  for (const line of ['set_global_flag = zin_goldoroth_freed', 'zin_first_wars_end_hearth_iron = yes', 'set_country_flag = zin_einar_aligned', 'ruling_party = council', `add_opinion_modifier = { target = ${GOL} modifier = zin_opinion_king_freed }`]) assert(free.includes(line), line);
  assert(!/zin_goldoroth_free_the_king = yes/.test([...staged.files.values()].map(b => b.toString('utf8')).join('\n')), 'the Einar story fires the hook, not this module');
  void DND;
  const dark = readFileSync(new URL('./modules/mech_dark_content.mjs', import.meta.url), 'utf8');
  assert(dark.includes("strat('zin_dark_goldoroth_stance', `original_tag = ${GOL}\\nNOT = { has_global_flag = zin_goldoroth_freed }`"), 'the Dark Lands stance ends with the freeing');
});

test('The peace of a first-day war takes nothing from its sides, nor from a western crown before CP 18, on the historical and plausible courses (fault L9)', () => {
  const side = text('common/scripted_triggers/zin_first_wars.txt'), peace = text('common/peace_conference/ai_peace/zin_first_wars.txt');
  assert.match(side, /zin_first_wars_side = \{/);
  for (const n of ['Werlendor', 'Girdon', 'Saopon', 'Gunwyn', 'Thenon', 'Pellkith']) assert(side.includes(`original_tag = ${tag(n)}`), n);
  assert.match(side, /has_global_flag = zin_first_war_grey_ford/);
  for (const id of ['zin_first_wars_spare_the_sides', 'zin_first_wars_spare_the_western_crowns']) {
    const i = peace.indexOf(`${id} = {`); assert(i >= 0, id);
    const b = peace.slice(i, peace.indexOf('ai_desire', i) + 20);
    assert.match(b, /peace_action_type = \{ take_states puppet liberate force_government \}/, id);
    assert.match(b, /NOT = \{ zin_rules_is_free = yes \}/, `${id} binds only the historical and plausible courses`);
    assert.match(b, /ai_desire = -1000/, id);
  }
  assert.match(peace, /has_country_flag = zin_region_west_lands\s+check_variable = \{ global\.zin_path_cp18 = 0 \}/);
  assert(!/cost_multiplier/.test(peace), 'no cost modifier: a human winner keeps a free hand');
  const life = readFileSync(new URL('./modules/realm_life.mjs', import.meta.url), 'utf8');
  assert(life.includes("'zin_first_wars_side = yes'"), 'realm life offers no terms in a first-day war (its story-war sides include every side while the war runs)');
});
