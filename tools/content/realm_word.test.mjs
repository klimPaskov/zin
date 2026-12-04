// Realm, never country (owner answer 173): the banned rule bw_modern_society_025 and its reviewed exceptions.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { compileBanned, findBanned } from './lib/banned.mjs';

const banned = JSON.parse(readFileSync(new URL('./data/banned_words.json', import.meta.url), 'utf8'));
const rule = banned.rules.find(r => r.id === 'bw_modern_society_025');
const compiled = compileBanned({ ...banned, rules: [rule] });
const words = t => findBanned(t, compiled).map(h => h.word.toLowerCase());

test('the rule is an error that fails in every family', () => {
  assert.equal(rule.severity, 'error');
  assert.equal(compiled.rules[0].everywhere, true);
});

test('country in the realm sense is found', () => {
  assert.deepEqual(words('Other countries'), ['countries']);
  assert.deepEqual(words('No Country Selected'), ['country']);
  assert.deepEqual(words("the country's capital"), ['country']);
  assert.deepEqual(words('a countrywide levy'), ['countrywide']);
  assert.deepEqual(words('Hill country and lake country'), ['country', 'country']);
});

test('the two canon land names and countryside pass', () => {
  assert.deepEqual(words('heirs of the drowned low country'), []);
  assert.deepEqual(words('The Low Country remembers'), []);
  assert.deepEqual(words('men, snow-country Leren'), []);
  assert.deepEqual(words('the snow country of the north'), []);
  assert.deepEqual(words('something the countryside arranges'), []);
});
