// No event shows more than five options at once (checks/event_options.mjs; the lead's ruling of 28 November 2026). Runs without a build.
import test from 'node:test';
import assert from 'node:assert/strict';
import { maxShown, checkEventOptions } from './checks/event_options.mjs';
import { Staged } from './lib/core.mjs';
import { countryTable } from './lib/roster.mjs';
import { buildAenor } from './modules/mech_aenor.mjs';

const ev = opts => `country_event = {\n\tid = t.1\n${opts.map((t, i) => `\toption = {\n\t\tname = t.1.${'abcdefgh'[i]}\n${t ? `\t\ttrigger = {\n\t\t\t${t}\n\t\t}\n` : ''}\t}`).join('\n')}\n}`;
const C = 'has_country_flag = x\nWOR = { has_country_flag = y }';

test('Six options with no exclusion fail; an option barred by NOT over the others\' trigger is never shown with them', () => {
  const bad = checkEventOptions(new Map([['events/t.txt', ev([null, 'has_political_power > 49', C, C, C, C])]]));
  assert.equal(bad.errors.length, 1);
  assert.match(bad.errors[0], /^t\.1: 6 options/);
  const good = checkEventOptions(new Map([['events/t.txt', ev([null, `has_political_power > 49\nNOT = {\n\tAND = {\n\t\t${C}\n\t}\n}`, C, C, C, C])]]));
  assert.deepEqual(good.errors, []);
  assert.equal(maxShown(ev([null, `NOT = { ${C} }`, C, C, C, C]).replace(/^country_event = \{|\}$/g, '')).length, 5);
  assert.equal(checkEventOptions(new Map([['events/t.txt', ev([null, null, null, null, null])]])).errors.length, 0, 'five options always pass');
});

test("The court's story events show five options at most (zin_aenor.20, the Seal-Keeper's Counsel, among them)", async () => {
  const staged = new Staged();
  await buildAenor(staged, { countries: countryTable() });
  const r = checkEventOptions(staged.files);
  assert(r.events > 50);
  assert.deepEqual(r.errors, []);
});
