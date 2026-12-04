// Tests of the kind binding of the focus compiler: a tree may name `kinds` (roster people ids) instead of countries, so that
// the realms still in the roster's additions load it, and a focus may test `{ "kind": ... }`. Synthetic roster and additions.
//   node --test tools/content/focus_kinds_seam.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { Staged } from './lib/core.mjs';
import { validateTree } from './lib/focus_schema.mjs';
import { treeRealms, kindRealms } from './lib/focus_model.mjs';
import { analyseTrees, compileTree } from './modules/focus_compiler.mjs';
import { Registry, checkCoverage } from './checks/focus_checks.mjs';

const ROSTER = [
  { tag: 'T01', name: 'Testland', scan: 'Test Lands', people: 'men', focusTree: 'testland' },
  { tag: 'T02', name: 'Trollwood', scan: 'Test Lands', people: 'trolls', focusTree: 'regional_trollwood' },
  { tag: 'T03', name: 'Moved Barrow', scan: 'Test Lands', people: 'barrowkin', focusTree: 'shared_barrows' },
];
const ADDITIONS = [
  { key: 'a_barrow', tag: 'B01', name: 'Alder Barrow', people: 'barrowkin' },
  { key: 'b_barrow', tag: 'B02', name: 'Birch Barrow', people: 'barrowkin' },
  { key: 'a_troll', tag: 'B03', name: 'Cold Hollow', people: 'trolls' },
];
const focus = (key, extra = {}) => ({ key, name: key, desc: 'A test focus.', icon: 'crown_gold', x: 0, y: 0, days: 7, ...extra });
const tree = (extra = {}) => ({
  id: 'shared_barrows', tier: 'shared', countries: [], kinds: ['barrowkin'],
  focuses: [focus('root'), focus('deep', { prerequisite: [['root']], y: 2, allow_branch: [{ kind: 'barrowkin' }] }), focus('troll_side', { prerequisite: [['root']], x: 2, y: 2, available: [{ kind: 'trolls' }] })],
  ...extra,
});
const analyse = async (data, opts = {}) => analyseTrees([{ name: data.id, data }], new Staged(), { countries: ROSTER, additions: ADDITIONS, tierRanges: null, expected: [], registry: new Registry({}), warn: () => {}, ...opts });
const codes = a => a.problems.map(p => p.code);

test('A tree that names kinds serves the additions of those kinds and the realms whose roster tree it is', async () => {
  const names = [...treeRealms(tree(), { roster: ROSTER, additions: ADDITIONS }).keys()].sort();
  assert.deepEqual(names, ['Alder Barrow', 'Birch Barrow', 'Moved Barrow']);
  assert.deepEqual([...kindRealms('trolls', { roster: ROSTER, additions: ADDITIONS }).keys()].sort(), ['Cold Hollow', 'Trollwood']);
});

test('The compiled country block lists the original tag of every served realm; a kind condition lists the realms of the kind', async () => {
  const a = await analyse(tree());
  assert.deepEqual(a.problems, []);
  const out = compileTree(a.trees.get('shared_barrows'), a.ctx);
  const file = Buffer.from(out.files.get('common/national_focus/zin_shared_barrows.txt')).toString('utf8');
  for (const tag of ['B01', 'B02', 'T03']) assert.match(file, new RegExp(`original_tag = ${tag}\\b`));
  assert.doesNotMatch(file, /original_tag = T01/);
  assert.match(file, /OR = \{\s*original_tag = B01\s*original_tag = B02\s*original_tag = T03/);
  assert.match(file, /OR = \{\s*original_tag = B03\s*original_tag = T02/);
});

test('A country slot accepts the name of an addition and compiles it to its tag', async () => {
  const t = tree();
  t.focuses[1].available = [{ country: 'Alder Barrow' }];
  t.focuses[2].effects = [{ for_country: { country: 'Cold Hollow', effects: [{ political_power: 5 }] } }];
  const a = await analyse(t);
  assert.deepEqual(a.problems, []);
  const file = Buffer.from(compileTree(a.trees.get('shared_barrows'), a.ctx).files.get('common/national_focus/zin_shared_barrows.txt')).toString('utf8');
  assert.match(file, /original_tag = B01/);
  assert.match(file, /B03 = \{\s*add_political_power = 5/);
});

test('A kind is fixed at game start, so allow_branch may hold it', async () => {
  const a = await analyse(tree());
  assert(!codes(a).includes('allow_branch_changing'), a.problems.map(p => p.message).join('\n'));
});

test('Fails: a tree with neither countries nor kinds, an unknown kind, a kind named twice', async () => {
  assert(validateTree({ ...tree(), kinds: undefined }, { countries: new Set(), regions: new Set(), people: new Set() }).some(e => /at least 1 entry unless/.test(e.message)));
  const a = await analyse(tree({ kinds: ['nobody'] }));
  assert(a.problems.some(p => /not the people of any realm or addition/.test(p.message)), a.problems.map(p => p.message).join('\n'));
  const b = await analyse(tree({ kinds: ['barrowkin', 'barrowkin'] }));
  assert(b.problems.some(p => /names a kind twice/.test(p.message)));
});

test('Fails: an addition served by two trees; a realm of the roster stays under one tree as before', async () => {
  const second = tree({ id: 'shared_barrows_too' });
  const a = await analyseTrees([{ name: 'shared_barrows', data: tree() }, { name: 'shared_barrows_too', data: second }], new Staged(), { countries: ROSTER, additions: ADDITIONS, tierRanges: null, expected: [], registry: new Registry({}), warn: () => {} });
  assert(a.problems.some(p => p.code === 'coverage_many' && /Alder Barrow/.test(p.message)), a.problems.map(p => p.message).join('\n'));
  assert.deepEqual(checkCoverage([], ROSTER, { requireAll: false, additions: ADDITIONS }), []);
});
