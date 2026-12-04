// A copied block shows its shared tree's accepted focus art (focusArtKey, answer 408, 4 December 2026): the copies of 20 regional
// trees had fallen back to the round catalogue icons because the compiler looked up the copying tree's own key only.
import test from 'node:test';
import assert from 'node:assert/strict';
import { expandCopies } from './lib/focus_model.mjs';
import { focusArtKey } from './modules/focus_art.mjs';

const shared = { id: 'shared_testlands', tier: 'shared', focuses: [
  { key: 'gate_road', module: 'E4', x: 0, y: 0 },
  { key: 'toll_house', module: 'E4', x: 0, y: 1, prerequisite: [['gate_road']] },
] };
const regional = { id: 'regional_northmark', tier: 'regional', focuses: [{ key: 'own_hall', x: 4, y: 0 }],
  copy: [{ from: 'shared_testlands', module: 'E4', root_at: [8, 0] }] };
const { trees, problems } = expandCopies([shared, regional]);
const north = trees.get('regional_northmark'), focus = key => north.focuses.find(f => f.key === key);
const noGroups = new Map();

test('a copied focus names its shared tree\'s accepted picture', () => {
  assert.deepEqual(problems, []);
  assert.equal(focus('toll_house').copied_from, 'shared_testlands:E4');
  const accepted = new Set(['shared_testlands__gate_road', 'shared_testlands__toll_house']);
  assert.equal(focusArtKey('regional_northmark', focus('gate_road'), k => accepted.has(k), noGroups), 'shared_testlands__gate_road');
  assert.equal(focusArtKey('regional_northmark', focus('toll_house'), k => accepted.has(k), noGroups), 'shared_testlands__toll_house');
});

test('the copying tree\'s own accepted picture wins over the shared one', () => {
  const accepted = new Set(['shared_testlands__toll_house', 'regional_northmark__toll_house']);
  assert.equal(focusArtKey('regional_northmark', focus('toll_house'), k => accepted.has(k), noGroups), 'regional_northmark__toll_house');
});

test('a copy whose shared focus has no accepted picture keeps its catalogue icon, and so does a tree\'s own focus without one', () => {
  const accepted = new Set(['shared_testlands__gate_road']);
  assert.equal(focusArtKey('regional_northmark', focus('toll_house'), k => accepted.has(k), noGroups), null);
  assert.equal(focusArtKey('regional_northmark', focus('own_hall'), k => accepted.has(k), noGroups), null);
});

test('a general group key is followed through the shared tree', () => {
  const groups = new Map([['zin_shared_testlands_gate_road', 'general_the_gate_road']]);
  const accepted = new Set(['general_the_gate_road']);
  assert.equal(focusArtKey('regional_northmark', focus('gate_road'), k => accepted.has(k), groups), 'general_the_gate_road');
});
