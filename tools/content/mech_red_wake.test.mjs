// Tests of the Red Wake (modules/mech_red_wake.mjs; perils of Aoaz part 5, sections 4.2, 4.4, 5.1, 5.2 and 9; owner decisions K107 and K109).
// They call the builder directly with the roster and the courts and assert on the staged files; nothing needs a prior build. The start
// counts and the Robing order the spec and the courts give are written here apart from the data file, so a wrong number there is caught.
// Run: cd tools && node --test content/mech_red_wake.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { countryTable } from './lib/roster.mjs';
import { Staged } from './lib/core.mjs';
import { parse } from './lib/clausewitz.mjs';
import { buildRedWake, loadRedWakeData, redNecromancersAtStart } from './modules/mech_red_wake.mjs';
import { loadCharacterData } from './modules/characters.mjs';
import { soldiers } from './lib/manpower.mjs';

const countries = countryTable();
const DATA = await loadRedWakeData();
const courts = loadCharacterData();
const clone = v => JSON.parse(JSON.stringify(v));
const tagOf = n => countries.find(c => c.name === n).tag;

async function build(mutate) {
  const data = clone(DATA);
  if (mutate) mutate(data);
  const staged = new Staged();
  const result = await buildRedWake(staged, { countries, data, courts });
  const text = rel => { const b = staged.files.get(rel); assert.ok(b, `${rel} is staged`); return b.toString('utf8'); };
  return { staged, result, text };
}
const { staged, result, text } = await build();
const loc = text('localisation/english/zin_red_wake_l_english.yml');
const locKeys = new Set([...loc.matchAll(/^ ([A-Za-z0-9_.]+):\d* "/gm)].map(m => m[1]));
// One top-level block of a staged script, parsed.
const block = (body, name) => parse(body).find(e => e.k === name)?.v;
const flat = entries => entries.map(e => (Array.isArray(e.v) ? `${e.k} ${e.op ?? '='} { ${flat(e.v)} }` : `${e.k} ${e.op ?? '='} ${e.v}`)).join(' ');

test('the five commander traits are defined as land traits with valid, strong modifiers and localised', () => {
  const traits = block(text('common/unit_leader/zin_red_wake_traits.txt'), 'leader_traits');
  const ids = ['zin_trait_robed_in_red', 'zin_trait_green_fire', 'zin_trait_purple_smoke', 'zin_trait_robe_stands_empty', 'zin_trait_wake_keeper'];
  assert.deepEqual(traits.map(t => t.k).sort(), [...ids].sort());
  for (const t of traits) {
    assert.equal(t.v.find(e => e.k === 'type').v, 'land', `${t.k} is a land trait`);
    const mods = t.v.find(e => e.k === 'modifier').v;
    assert.ok(mods.length >= 2, `${t.k} carries at least two modifiers`);
    // Minibosses, not line officers (K109): no organisation or morale bonus below ten per cent.
    for (const m of mods.filter(m => /army_(org|morale)_factor/.test(m.k))) assert.ok(Number(m.v) >= 0.1, `${t.k}: ${m.k} ${m.v} is strong`);
    assert.ok(locKeys.has(t.k) && locKeys.has(`${t.k}_desc`), `${t.k} has a name and a description`);
  }
  // The greater sorcerers are much stronger than the common red robe, and neither art outranks the other.
  const sum = id => traits.find(t => t.k === id).v.find(e => e.k === 'modifier').v.reduce((a, m) => a + Math.round(Math.abs(Number(m.v)) * 100), 0) / 100;
  assert.ok(sum('zin_trait_green_fire') > 1.5 * sum('zin_trait_robed_in_red'));
  assert.equal(sum('zin_trait_green_fire'), sum('zin_trait_purple_smoke'));
});

test('every commander trait a court gives a red necromancer is defined here', () => {
  const defined = new Set(DATA.traits.map(t => t.id));
  const carried = new Set(courts.flatMap(r => (r.commanders ?? []).flatMap(c => c.traits ?? [])).filter(t => /^zin_trait_(robed_in_red|green_fire|purple_smoke|robe_stands_empty|wake_keeper)$/.test(t)));
  for (const t of carried) assert.ok(defined.has(t), t);
});

test('the start robes equal the red necromancers serving each court', () => {
  const expected = { Puvulan: 2, Khorvrath: 1, Dolon: 1, Nezer: 1, Oxur: 6 };
  const onStartup = text('common/on_actions/zin_red_wake.txt');
  for (const [name, n] of Object.entries(expected)) {
    const tag = tagOf(name);
    const court = courts.find(r => r.name === name);
    assert.equal(redNecromancersAtStart(court, DATA.robes).length, n, `${name}'s court`);
    const m = new RegExp(`add_equipment_to_stockpile = \\{ type = ${DATA.robes.variant} amount = (\\d+) producer = ${tag} \\}`).exec(onStartup);
    assert.ok(m, `${name} receives robes`);
    assert.equal(Number(m[1]), n, `${name} receives ${n} robes`);
  }
  assert.equal(result.counts.robes, 11);
  // Heirs and the Robing pool hold no robe at the start.
  const oxur = courts.find(r => r.name === 'Oxur');
  const serving = new Set(redNecromancersAtStart(oxur, DATA.robes));
  assert.ok(!serving.has(oxur.heir.id));
  for (const p of DATA.robing.pool) assert.ok(!serving.has(p.id), p.id);
});

test('a start count that differs from the court stops the build', async () => {
  await assert.rejects(build(d => { d.robes.start.Puvulan = 3; }), /Puvulan: the data gives 3 robes/);
  await assert.rejects(build(d => { delete d.robes.start.Nezer; }), /Nezer has red necromancers at the start but no robes/);
});

test('the Wake schedules itself in Oxur\'s own scope and stops when Oxur is gone', () => {
  const onStartup = text('common/on_actions/zin_red_wake.txt');
  const OXU = tagOf('Oxur');
  assert.match(onStartup, new RegExp(`limit = \\{ country_exists = ${OXU} \\}\\s*${OXU} = \\{[^}]*\\}\\s*zin_red_wake_start = yes`));
  assert.match(text('common/scripted_effects/zin_red_wake.txt'), /country_event = \{ id = zin_red_wake\.1 days = constant:zin_red_wake\.first_wake_days \}/);
  const events = parse(text('events/zin_red_wake.txt')).filter(e => e.k === 'country_event');
  const wake = events.find(e => e.v.find(x => x.k === 'id').v === 'zin_red_wake.1').v;
  assert.equal(wake.find(x => x.k === 'is_triggered_only').v, 'yes');
  const immediate = flat(wake.find(x => x.k === 'immediate').v);
  assert.match(immediate, /if = \{ limit = \{ exists = yes \} country_event = \{ id = zin_red_wake\.1 days = constant:zin_red_wake\.wake_year_days \} \}/);
  // The full Wake and the lesser rite exclude each other and each shows its spirit.
  const options = wake.filter(x => x.k === 'option').map(o => flat(o.v));
  assert.equal(options.length, 2);
  assert.match(options[0], /NOT = \{ zin_red_wake_cannot_keep_wake = yes \}.*add_timed_idea = \{ idea = zin_red_wake_kept_in_full/);
  assert.match(options[0], new RegExp(`${tagOf('Puvulan')} = \\{ add_timed_idea = \\{ idea = zin_red_wake_kept_in_full`));
  assert.match(options[1], /trigger = \{ zin_red_wake_cannot_keep_wake = yes \}.*add_timed_idea = \{ idea = zin_red_wake_lesser_rite/);
  const C = text('common/script_constants/zin_red_wake.txt');
  assert.match(C, new RegExp(`first_wake_days = ${DATA.wake.firstDays}\\b`));
  assert.match(C, /wake_year_days = 365\b/);
  for (const id of ['zin_red_wake.1', 'zin_red_wake.2', 'zin_red_wake.3']) for (const k of ['t', 'desc', 'a']) if (!(id === 'zin_red_wake.1' && k === 'desc')) assert.ok(locKeys.has(`${id}.${k}`), `${id}.${k}`);
  assert.ok(locKeys.has('zin_red_wake.1.desc') && locKeys.has('zin_red_wake.1.desc1') && locKeys.has('zin_red_wake.1.b'));
});

test('Hold a Robing recruits the pool in order, adds a robe and has no timer', () => {
  const order = ['zin_regional_oxur_ruvex', 'zin_regional_oxur_nolqex', 'zin_regional_oxur_dumarix', 'zin_regional_oxur_tavex', 'zin_regional_oxur_pemox', 'zin_regional_oxur_halvex'];
  assert.deepEqual(result.pool.map(p => p.id), order);
  const robe = flat(block(text('common/scripted_effects/zin_red_wake.txt'), 'zin_red_wake_robe_next'));
  assert.match(robe, new RegExp(`add_equipment_to_stockpile = \\{ type = ${DATA.robes.variant} amount = 1 `));
  order.forEach((id, i) => {
    assert.match(robe, new RegExp(`${i ? 'else_if' : 'if'} = \\{ limit = \\{ check_variable = \\{ zin_red_wake_robings = ${i} \\} \\} custom_effect_tooltip = (\\w+) hidden_effect = \\{ recruit_character = ${id}\\b`), `${id} is Robing ${i + 1}`);
    assert.ok(locKeys.has(`zin_red_wake_robed_${id.replace('zin_regional_oxur_', '')}_tt`), `${id} has a tooltip`);
  });
  assert.match(robe, /add_to_variable = \{ zin_red_wake_robings = 1 \}/);
  const decisions = text('common/decisions/zin_red_wake.txt');
  const d = block(block(decisions, 'zin_red_wake').map(e => `${e.k} = { ${flat(e.v)} }`).join('\n'), 'zin_red_wake_hold_a_robing');
  const dt = flat(d);
  assert.match(dt, /visible = \{ has_country_flag = zin_oxur_robing_opened \}/);
  assert.match(dt, /custom_trigger_tooltip = \{ tooltip = zin_red_wake_has_novices_tt zin_red_wake_has_novices = yes \}/);
  assert.match(dt, new RegExp(`has_manpower > ${soldiers(DATA.robing.manpower) - 1}`));
  assert.match(dt, new RegExp(`cost = ${DATA.robing.politicalPower}\\b`));
  assert.doesNotMatch(decisions, /days_re_enable|days_remove|fire_only_once/);
  assert.match(text('common/scripted_triggers/zin_red_wake.txt'), /zin_red_wake_robings < constant:zin_red_wake\.pool_size/);
  assert.match(text('common/script_constants/zin_red_wake.txt'), /pool_size = 6\b/);
  // The AI holds a Robing only when its hosts are short of captains and it can afford one.
  assert.match(dt, /ai_will_do = \{ base = \d+ modifier = \{ factor = 0 NOT = \{ zin_red_wake_short_of_captains = yes \} \}/);
  for (const k of ['zin_red_wake_hold_a_robing', 'zin_red_wake_hold_a_robing_desc', 'zin_red_wake_has_novices_tt', 'zin_red_wake', 'zin_red_wake_desc']) assert.ok(locKeys.has(k), k);
});

test('a Robing pool that names a character outside Oxur\'s court, or one already serving, stops the build', async () => {
  await assert.rejects(build(d => { d.robing.pool[0].id = 'zin_volgan_branox'; }), /is not an advisor or commander of Oxur/);
  await assert.rejects(build(d => { d.robing.pool[0].id = 'zin_regional_oxur_gorvax'; }), /recruited at the start/);
});

test('no world pulse, no unsupported operators, localisation with a BOM', () => {
  const onActions = [...staged.files].filter(([k]) => k.startsWith('common/on_actions/'));
  assert.equal(onActions.length, 1);
  const hooks = block(onActions[0][1].toString('utf8'), 'on_actions').map(e => e.k);
  assert.deepEqual(hooks, ['on_startup']);
  for (const [rel, bytes] of staged.files) {
    const t = bytes.toString('utf8');
    assert.doesNotMatch(t, /<=|>=/, rel);
    assert.doesNotMatch(t, /\bon_(daily|weekly|monthly)\b/, rel);
  }
  assert.equal(staged.files.get('localisation/english/zin_red_wake_l_english.yml')[0], 0xef, 'UTF-8 BOM');
  // Every event, idea and decision text the module stages has its localisation.
  for (const i of [DATA.wake.full.id, DATA.wake.lesser.id]) assert.ok(locKeys.has(i) && locKeys.has(`${i}_desc`), i);
});
