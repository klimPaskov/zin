// Tests of checks/event_guards.mjs and lib/event_rest.mjs (owner ruling of 21 November 2026: no event interrupts without purpose).
import test from 'node:test';
import assert from 'node:assert/strict';
import { checkEventGuards } from './checks/event_guards.mjs';
import { restGuard, restSet, restIds, stageEventRest } from './lib/event_rest.mjs';
import { courtSession } from './modules/mech_aenor.mjs';
import { Staged } from './lib/core.mjs';

const tree = entries => new Map(Object.entries(entries).map(([k, v]) => [k, Buffer.from(v)]));
const ev = (body) => `country_event = {\n\tid = x.1\n\ttitle = x.1.t\n${body}\n\toption = {\n\t\tname = x.1.a\n\t}\n}\n`;
const ids = files => checkEventGuards(tree(files)).errors.map(e => e.id);

test('A repeatable visible event with no guard fails; fire_only_once, a seen flag, a rest and a hidden pulse pass', () => {
  assert.deepEqual(ids({ 'events/a.txt': ev('\ttrigger = { tag = AEN }\n\tmean_time_to_happen = { days = 90 }') }), ['x.1']);
  assert.deepEqual(ids({ 'events/a.txt': ev('\tfire_only_once = yes\n\ttrigger = { tag = AEN }\n\tmean_time_to_happen = { days = 90 }') }), []);
  assert.deepEqual(ids({ 'events/a.txt': ev('\ttrigger = {\n\t\tNOT = { has_country_flag = seen }\n\t}\n\tmean_time_to_happen = { days = 90 }\n\timmediate = { set_country_flag = seen }') }), []);
  assert.deepEqual(ids({ 'events/a.txt': ev(`\ttrigger = {\n\t\t${restGuard('zin_aenor.101')}\n\t}\n\tmean_time_to_happen = { days = 90 }\n\timmediate = {\n${restSet('zin_aenor.101')}\n\t}`) }), []);
  assert.deepEqual(ids({ 'events/a.txt': 'country_event = {\n\tid = x.2\n\thidden = yes\n\ttrigger = { tag = AEN }\n\tmean_time_to_happen = { days = 30 }\n\toption = { name = x.2.a }\n}\n' }), []);
  assert.deepEqual(ids({ 'events/a.txt': 'country_event = {\n\tid = x.3\n\tis_triggered_only = yes\n\toption = { name = x.3.a }\n}\n' }), []);
});

test('A flag set in only one option, or one the trigger requires present, is no guard', () => {
  const two = '\toption = {\n\t\tname = x.1.b\n\t}';
  assert.deepEqual(ids({ 'events/a.txt': ev(`\ttrigger = {\n\t\tNOT = { has_country_flag = seen }\n\t}\n\tmean_time_to_happen = { days = 90 }\n${two}`).replace('name = x.1.a', 'name = x.1.a\n\t\tset_country_flag = seen') }), ['x.1']);
  assert.deepEqual(ids({ 'events/a.txt': ev('\ttrigger = {\n\t\thas_country_flag = seen\n\t}\n\tmean_time_to_happen = { days = 90 }\n\timmediate = { set_country_flag = seen }') }), ['x.1']);
});

test('Every rest is a constant of zin_event_rest, set through zin_rest_days on a timed flag', () => {
  const staged = new Staged();
  const r = stageEventRest(staged);
  const text = staged.files.get('common/script_constants/zin_event_rest.txt').toString('utf8');
  assert.equal(r.events, restIds().length);
  for (const id of restIds()) assert.match(text, new RegExp(`\\t${id.replace('.', '_')} = \\d+`), id);
  assert.match(restSet('zin_leren.15'), /set_temp_variable = \{ zin_rest_days = constant:zin_event_rest\.zin_leren_15 \}\nset_country_flag = \{ flag = zin_leren_15_rest days = zin_rest_days value = 1 \}/);
  assert.throws(() => restGuard('zin_nowhere.1'), /no rest/);
});

test('The court session fires one unseen scene by weight, starts a new round when none is open, keeps once scenes seen, and rests', () => {
  const c = courtSession({ restDays: 120, firstDays: 60, scenes: [{ id: 10, weight: 10, gate: [] }, { id: 20, weight: 10, gate: ['zin_aenor_council_dominant = yes'], boost: { factor: 2, trigger: 'zin_aenor_council_dominant = yes' } }, { id: 151, weight: 20, once: true, gate: ['date > 1748.5.31'] }] });
  const s = c.effects.zin_aenor_court_session;
  assert.match(c.triggers.zin_aenor_court_scene_20, /NOT = \{ has_country_flag = zin_aenor_court_seen_20 \}\nzin_aenor_council_dominant = yes/);
  assert.match(s, /clr_country_flag = zin_aenor_court_seen_10/);
  assert.doesNotMatch(s, /clr_country_flag = zin_aenor_court_seen_151/, 'a once scene never comes back');
  for (const id of [10, 20, 151]) assert.match(s, new RegExp(`factor = 0\\nNOT = \\{ zin_aenor_court_scene_${id} = yes \\}`));
  assert.match(s, /factor = 2\nzin_aenor_council_dominant = yes/);
  assert.match(s, /constant:zin_aenor_court\.rest_days[\s\S]*flag = zin_aenor_court_rest days = zin_rest_days/);
  assert.match(c.pulse, /NOT = \{ has_country_flag = zin_aenor_court_rest \}\n\}\nzin_aenor_court_session = yes/);
  assert.match(c.constants, /rest_days = 120\n\tfirst_days = 60/);
});
