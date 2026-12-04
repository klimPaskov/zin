// Tests of the W4b kind-tree module: the kinds are roster peoples, the decision and art-subject data checks, and every tree file
// of docs/design/focus_kinds_b compiles clean. Synthetic data for the checks; the real trees when they exist.
//   node --test tools/content/focus_kinds_b.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { KINDS_B, KINDS_B_DIR, countryRows, validateDecisions, decisionFiles, checkSubjects, scanBanned, analyseKindsB, modScripts, treeIdOf } from './modules/focus_kinds_b.mjs';

const ROWS = [
  { tag: 'GW1', name: 'Reedhold', people: 'gwyrrith' },
  { tag: 'GW2', name: 'Fenmouth', people: 'gwyrrith' },
  { tag: 'MEN', name: 'Aenor', people: 'men' },
];
const TREE = { id: 'shared_gwyrrith', countries: [], focuses: [{ key: 'root' }, { key: 'leaf' }] };
const TREES = new Map([['shared_gwyrrith', TREE]]);
const CATALOG = { icons: new Set(['coin_chest', 'caravan']) };
const group = (over = {}) => ({
  tree: 'shared_gwyrrith',
  category: { id: 'zin_kind_gwyrrith_paths', icon: 'GFX_idea_zin_caravan', name: 'Reed Paths', desc: 'The paths of the fen.', visible: ['has_country_flag = zin_gwyrrith_open'] },
  loc: { zin_kind_gwyrrith_paths_tip: 'Adds five paths.' },
  decisions: [{ id: 'zin_kind_gwyrrith_walk', icon: 'GFX_idea_zin_coin_chest', name: 'Walk a Path', desc: 'Mark a new path.', cost: 25, complete_effect: ['add_to_variable = { zin_gwyrrith_reed_count = 5 }'], ai_will_do: ['base = 5'] }],
  ...over,
});
const problems = g => validateDecisions({ schema: 1, groups: [g] }, { countries: ROWS, trees: TREES, catalog: CATALOG }).map(p => p.code);

test('The twelve kinds are the people ids of the roster realms and additions', () => {
  const people = new Set(countryRows().map(c => c.people));
  for (const k of KINDS_B) assert(people.has(k), `${k} is the people of no realm or addition`);
  assert.equal(new Set(KINDS_B).size, 12);
  assert.equal(treeIdOf('gwyrrith'), 'shared_gwyrrith');
});

test('A well-formed decision group passes; ids, icons and braces are checked', () => {
  assert.deepEqual(problems(group()), []);
  assert(problems(group({ category: { ...group().category, id: 'zin_kind_other_paths' } })).includes('id_shape'));
  assert(problems(group({ category: { ...group().category, icon: 'GFX_idea_zin_nonsense' } })).includes('icon_shape'));
  const bad = group(); bad.decisions[0].complete_effect = ['add_to_variable = { x = 5 '];
  assert(problems(bad).includes('fragment_braces'));
  const loose = group({ loc: { stray_key: 'x' } });
  assert(problems(loose).includes('id_shape'));
  assert(problems(group({ tree: 'shared_aenor' })).includes('tree_unknown'));
});

test('Decision files allow the realms of the kind and carry the extra localisation keys', () => {
  const out = decisionFiles({ schema: 1, groups: [group()] }, ROWS, TREES);
  const cats = out.files.get('common/decisions/categories/zin_kinds_b.txt');
  assert.match(cats, /original_tag = GW1/); assert.match(cats, /original_tag = GW2/); assert.doesNotMatch(cats, /original_tag = MEN/);
  assert.equal(out.loc.zin_kind_gwyrrith_paths_tip, 'Adds five paths.');
  assert.equal(out.loc.zin_kind_gwyrrith_walk, 'Walk a Path');
});

test('Art subjects: one per focus, none for an unknown focus', () => {
  const s = (focus, subject = 'a reed ferry poled across a misty channel at dusk') => ({ key: `shared_gwyrrith__${focus}`, focus, subject });
  assert.deepEqual(checkSubjects(TREES, [s('root'), s('leaf')]), []);
  assert(checkSubjects(TREES, [s('root')]).some(p => p.code === 'subject_missing'));
  assert(checkSubjects(TREES, [s('root'), s('leaf'), s('ghost')]).some(p => p.code === 'subject_extra'));
  assert(checkSubjects(TREES, [s('root'), s('leaf', 'short')]).some(p => p.code === 'subject_short'));
});

test('Banned words are found in tree text', async () => {
  const hits = await scanBanned({ a: 'The factory and the steel guns.', b: 'The ferry crosses the fen at dusk.' });
  assert(hits.some(h => h.message.includes('a:')));
  assert(!hits.some(h => h.message.includes('b:')));
});

test('Every tree file of the lane compiles clean with its decisions and subjects', { skip: !existsSync(KINDS_B_DIR) }, async () => {
  const r = await analyseKindsB(modScripts());
  if (r.empty) return;
  assert.deepEqual(r.problems.map(p => p.message), []);
  const loc = {};
  const { compileTree } = await import('./modules/focus_compiler.mjs');
  for (const t of r.a.list) Object.assign(loc, compileTree(t, r.a.ctx).loc);
  assert.deepEqual((await scanBanned(loc)).map(h => h.message), []);
});

// L4 of the long runs (t2-hist, 22 November 2026): "add_equipment_to_stockpile: adding an archetype equipment without equipment existing in
// country" from the Zhavesh tree, which gave the arms archetype to wraith holds that field only the grave line. An archetype gift lands only
// when the realm holds a technology that enables one of its variants, so the tree gives the grave arms its realms start with.
test('The Zhavesh tree gives the grave line its wraith holds field, never an archetype they cannot hold (L4)', async () => {
  const { readFileSync, readdirSync } = await import('node:fs');
  const root = new URL('../../', import.meta.url);
  const tree = JSON.parse(readFileSync(new URL('docs/design/focus_kinds_b/shared_zhavesh.json', root), 'utf8'));
  const gifts = new Set();
  const walk = o => { if (Array.isArray(o)) o.forEach(walk); else if (o && typeof o === 'object') { if (o.equipment?.type) gifts.add(o.equipment.type); Object.values(o).forEach(walk); } };
  walk(tree.focuses);
  assert.deepEqual([...gifts], ['zin_grave_arms_equipment']);
  // the realms of the kind start with a technology that enables a grave-arms variant
  const techs = readFileSync(new URL('common/technologies/zin_lore.txt', root), 'utf8');
  const enabling = [...techs.matchAll(/^\t([a-z0-9_]+) = \{[\s\S]*?enable_equipments = \{([^}]*)\}/gm)].filter(m => /zin_grave_arms_equipment_\d/.test(m[2])).map(m => m[1]);
  const hist = readdirSync(new URL('history/countries/', root)).filter(f => /^(SKU|ZHA) /.test(f));
  assert.equal(hist.length, 2);
  for (const f of hist) {
    const text = readFileSync(new URL(`history/countries/${f}`, root), 'utf8');
    assert(enabling.some(t => text.includes(`${t} = 1`)), `${f} starts with a grave-arms technology`);
  }
});
