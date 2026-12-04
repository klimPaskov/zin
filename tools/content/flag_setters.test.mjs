// The flag-setter gate (checks/flag_setters.mjs; the lead's ruling of 28 November 2026): a flag that is read but that nothing in the
// build sets fails, with its readers named; dynamic names, families, the allowlist and the open list behave as the module says.
// Built on small staged files, so it runs without a build.
import test from 'node:test';
import assert from 'node:assert/strict';
import { checkFlagSetters, assertFlagSetters, loadFlagAllow, loadFlagOpen } from './checks/flag_setters.mjs';

const files = () => new Map([
  ['common/decisions/zin_t.txt', 'zin_t_cat = {\n\tzin_t_open = {\n\t\tvisible = { has_country_flag = zin_t_market_open }\n\t\tavailable = { has_global_flag = { flag = zin_t_war_begun value > 0 } }\n\t}\n}\n'],
  ['common/scripted_triggers/zin_t.txt', 'zin_t_cut = {\n\thas_country_flag = zin_t_thread_cut\n}\nzin_t_dyn = {\n\thas_country_flag = zin_t_seen_@ROOT\n\thas_state_flag = zin_t_ruined_AEN\n}\nzin_t_meta = {\n\tmeta_trigger = {\n\t\ttext = { has_character_flag = zin_t_sworn }\n\t}\n}\n'],
  ['common/national_focus/zin_t.txt', 'focus_tree = {\n\tfocus = {\n\t\tid = zin_t_a\n\t\tcompletion_reward = { set_country_flag = zin_t_market_open }\n\t}\n}\n'],
  ['events/zin_t.txt', 'country_event = {\n\tid = zin_t.1\n\timmediate = {\n\t\tset_global_flag = { flag = zin_t_war_begun value = 1 }\n\t\tevery_owned_state = { set_state_flag = zin_t_ruined_@ROOT }\n\t}\n}\n'],
  ['localisation/english/zin_t_l_english.yml', 'l_english:\n zin_t_x: "has_country_flag = zin_t_not_script"\n'],
]);

test('A flag read with no setter is an error with its readers; set, family-set and dynamic reads are not', () => {
  const r = checkFlagSetters(files(), { allow: [], open: [] });
  assert.deepEqual(r.errors.map(e => e.flag), ['zin_t_sworn', 'zin_t_thread_cut']);
  assert.deepEqual(r.errors.find(e => e.flag === 'zin_t_thread_cut').readers, ['common/scripted_triggers/zin_t.txt:2']);
  assert.equal(r.errors.find(e => e.flag === 'zin_t_sworn').kind, 'character', 'a read inside meta_trigger text counts');
  assert.throws(() => assertFlagSetters(r), /zin_t_thread_cut is read but never set: common\/scripted_triggers\/zin_t\.txt:2/);
});

test('The allowlist and the open list take whole names and prefixes; only errors fail', () => {
  const r = checkFlagSetters(files(), { allow: [{ flag: 'zin_t_sworn', reason: 'the engine' }], open: [{ flag: 'zin_t_thread_*', owner: 'x', reason: 'y' }] });
  assert.deepEqual(r.errors, []);
  assert.deepEqual(r.allowed, ['zin_t_sworn']);
  assert.deepEqual(r.open, ['zin_t_thread_cut']);
  assert.doesNotThrow(() => assertFlagSetters(r));
});

test('Every allowlist and open entry carries its reason, and every open entry its owner', () => {
  for (const a of loadFlagAllow()) assert(a.flag && a.reason, JSON.stringify(a));
  for (const a of loadFlagOpen()) assert(a.flag && a.reason && a.owner, JSON.stringify(a));
  // The lead's ruling of 28 November 2026: each known gap is one flag, so a new flag with no setter fails instead of hiding under a prefix.
  for (const a of loadFlagOpen()) assert(!a.flag.endsWith('*'), `${a.flag}: the open list names whole flags`);
});

test('A focus a script names that no tree defines is an error; defined, shared and dynamic ids are not', async () => {
  const { checkFocusRefs, assertFocusRefs } = await import('./checks/flag_setters.mjs');
  const f = new Map([
    ['common/national_focus/zin_t.txt', 'focus_tree = {\n\tid = zin_t\n\tfocus = {\n\t\tid = zin_t_kept\n\t}\n}\nshared_focus = {\n\tid = zin_shared_x\n}\n'],
    ['common/scripted_triggers/zin_t.txt', 'zin_t_a = {\n\thas_completed_focus = zin_t_kept\n\thas_completed_focus = zin_shared_x\n\thas_completed_focus = zin_t_cut\n}\nzin_t_b = {\n\tfocus_progress = { focus = zin_t_renamed progress > 0.5 }\n\thas_completed_focus = zin_t_[ID]\n}\n'],
    ['common/achievements/zin_t.txt', 'zin_ach_t = {\n\thappened = { reduce_focus_completion_cost = { focus = { zin_t_kept zin_t_gone } cost = 5 } }\n}\n'],
  ]);
  const r = checkFocusRefs(f);
  assert.deepEqual(r.errors.map(e => e.focus), ['zin_t_cut', 'zin_t_gone', 'zin_t_renamed']);
  assert.deepEqual(r.errors.find(e => e.focus === 'zin_t_renamed').readers, ['common/scripted_triggers/zin_t.txt:7']);
  assert.throws(() => assertFocusRefs(r), /focus zin_t_cut is named but no tree defines it/);
});
