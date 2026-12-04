// Tests of the W4a kind-tree module: the kinds are roster peoples, the decision and art-subject data checks, the shape of the
// eleven trees, and the three reused trees that take the new realms. Synthetic data for the checks; the real trees when they exist.
//   node --test tools/content/focus_kinds_a.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { Staged } from './lib/core.mjs';
import { ZIN } from './lib/paths.mjs';
import { additionRows, countryTable } from './lib/roster.mjs';
import { treeRealms } from './lib/focus_model.mjs';
import { analyseTrees, compileTree } from './modules/focus_compiler.mjs';
import { KINDS_A, TREE_DIR, validateDecisions, decisionFiles, checkSubjects, scanBanned, analyseKindsA, treeIdOf, kindsASubjects, loadEquipment, checkEquipment, equipmentConstants, loadDecisionGroups } from './modules/focus_kinds_a.mjs';

const ROWS = [
  { tag: 'KU1', name: 'Barrowhold', people: 'kuthar' },
  { tag: 'MEN', name: 'Aenor', people: 'men' },
];
const ADDITIONS = [{ tag: 'KU2', name: 'Cairnmoor', people: 'kuthar' }];
const TREE = { id: 'shared_kuthar', countries: [], kinds: ['kuthar'], focuses: [{ key: 'root' }, { key: 'leaf' }] };
const TREES = new Map([['shared_kuthar', TREE]]);
const CATALOG = { icons: new Set(['coin_chest', 'caravan']) };
const group = (over = {}) => ({
  tree: 'shared_kuthar',
  category: { id: 'zin_kind_kuthar_court', icon: 'GFX_idea_zin_caravan', name: 'The Barrow Court', desc: 'The court of the mound.', visible: ['has_country_flag = zin_shared_kuthar_tribute_open'] },
  loc: { zin_kind_kuthar_court_tip: 'Adds five to the Hold.' },
  decisions: [{ id: 'zin_kind_kuthar_hold_court', icon: 'GFX_idea_zin_coin_chest', name: 'Hold Court', desc: 'The king sits.', cost: 25, complete_effect: ['add_to_variable = { zin_kuthar_hold = 5 }'], ai_will_do: ['base = 5'] }],
  ...over,
});
const problems = g => validateDecisions({ schema: 1, groups: [g] }, { trees: TREES, catalog: CATALOG }).map(p => p.code);
const json = async f => JSON.parse(await readFile(f, 'utf8'));

test('The eleven kinds are people ids of roster realms or additions', () => {
  const people = new Set([...countryTable(), ...additionRows()].map(c => c.people));
  for (const k of ['kuthar', 'nyelith', 'taxum', 'chalgwyn', 'trolls', 'koldrok', 'yeti', 'tiruun', 'groonar', 'goblins', 'orcs', 'devils', 'rokas_people', 'demons', 'arcanists']) assert(people.has(k), `${k} is the people of no realm or addition`);
  assert.equal(KINDS_A.length, 11);
  assert.equal(treeIdOf('kuthar'), 'shared_kuthar');
});

test('A well-formed decision group passes; ids, icons and braces are checked', () => {
  assert.deepEqual(problems(group()), []);
  assert(problems(group({ category: { ...group().category, id: 'zin_kind_other_court' } })).includes('id_shape'));
  assert(problems(group({ category: { ...group().category, icon: 'GFX_idea_zin_nonsense' } })).includes('icon_shape'));
  const bad = group(); bad.decisions[0].complete_effect = ['add_to_variable = { x = 5 '];
  assert(problems(bad).includes('fragment_braces'));
  assert(problems(group({ loc: { stray_key: 'x' } })).includes('id_shape'));
  assert(problems(group({ tree: 'shared_aenor' })).includes('tree_unknown'));
});

test('Decision files allow the realms of the kind, additions included, and carry the extra localisation keys', () => {
  const out = decisionFiles({ schema: 1, groups: [group()] }, TREES, ROWS, ADDITIONS);
  const cats = out.files.get('common/decisions/categories/zin_kinds_a.txt');
  assert.match(cats, /original_tag = KU2/); assert.doesNotMatch(cats, /original_tag = MEN/);
  assert.equal(out.loc.zin_kind_kuthar_court_tip, 'Adds five to the Hold.');
  assert.equal(out.loc.zin_kind_kuthar_hold_court, 'Hold Court');
});

test('Art subjects: one per focus, none repeated, none for an unknown focus', () => {
  const s = (focus, subject = 'a turf mound with its stone door standing open on a lamp') => ({ key: `shared_kuthar__${focus}`, focus, subject });
  assert.deepEqual(checkSubjects(TREES, [s('root'), s('leaf', 'a grave-crown lying on a kerbstone under a hanging lamp')]), []);
  assert(checkSubjects(TREES, [s('root')]).some(p => p.code === 'subject_missing'));
  assert(checkSubjects(TREES, [s('root'), s('leaf'), s('ghost')]).some(p => p.code === 'subject_extra'));
  assert(checkSubjects(TREES, [s('root'), s('leaf', 'short')]).some(p => p.code === 'subject_short'));
  assert(checkSubjects(TREES, [s('root'), s('leaf')]).some(p => p.code === 'subject_repeat'));
});

test('Banned words are found in tree text', async () => {
  const hits = await scanBanned({ a: 'The factory and the steel guns.', b: 'The ferry crosses the fen at dusk.' });
  assert(hits.some(h => h.message.includes('a:')));
  assert(!hits.some(h => h.message.includes('b:')));
});

test('Every tree of the lane compiles clean with its decisions and subjects, and serves its kind', async () => {
  const r = await analyseKindsA(new Staged());
  assert(!r.empty, 'the eleven tree files exist');
  assert.deepEqual(r.problems.filter(p => !/^(coverage_|layout_refresh_missing)/.test(p.code)).map(p => p.message), []);
  assert.equal(r.a.list.length, 11);
  for (const t of r.a.list) {
    assert.equal(t.tier, 'shared'); assert.deepEqual(t.countries, []);
    assert(t.focuses.length >= 46 && t.focuses.length <= 70, `${t.id} holds ${t.focuses.length} focuses`);
    assert(treeRealms(t, r.a.ctx).size >= 1, `${t.id} serves no realm`);
  }
  const loc = {};
  for (const t of r.a.list) Object.assign(loc, compileTree(t, r.a.ctx).loc);
  assert.deepEqual((await scanBanned(loc)).map(h => h.message), []);
  const subjects = kindsASubjects().subjects;
  assert.equal(subjects.length, r.a.list.reduce((n, t) => n + t.focuses.length, 0));
});

test('Every kind of the roster additions that this lane owns has one tree; no addition has two', async () => {
  const r = await analyseKindsA(new Staged());
  const owner = new Map();
  for (const t of r.a.list) for (const k of t.kinds) { assert(!owner.has(k), `${k} is served by two trees`); owner.set(k, t.id); }
  for (const kind of ['kuthar', 'nyelith', 'taxum', 'chalgwyn', 'koldrok', 'tiruun', 'groonar', 'goblins', 'orcs', 'arcanists']) assert(owner.has(kind), `${kind} has no tree`);
});

test('The dwarf holds, the gnomes and the dwarf goblins reuse the trees that exist', async () => {
  const roster = countryTable(), additions = additionRows();
  const ids = { dwarves: 'shared_delving_holds', gnomes: 'shared_middle_free', dwarf_goblins: 'shared_north_lands' };
  for (const [kind, id] of Object.entries(ids)) {
    const tree = await json(`${TREE_DIR}/${id}.json`);
    assert(tree.kinds.includes(kind), `${id} names the kind ${kind}`);
    const served = [...treeRealms(tree, { roster, additions }).keys()];
    for (const a of additions.filter(x => x.people === kind)) assert(served.includes(a.name), `${id} serves ${a.name}`);
  }
});

test('The reused trees and the new trees still pass the compiler together', async () => {
  const names = [...KINDS_A.map(treeIdOf), 'shared_delving_holds', 'shared_middle_free', 'shared_north_lands'];
  const entries = [];
  for (const n of names) entries.push({ name: n, data: await json(`${TREE_DIR}/${n}.json`) });
  const a = await analyseTrees(entries, new Staged(), { expected: [], warn: () => {} });
  assert.deepEqual(a.problems.filter(p => !/^(coverage_|layout_refresh_missing)/.test(p.code)).map(p => p.message), []);
  assert.equal(a.problems.filter(p => p.code === 'coverage_many').length, 0);
  void ZIN;
});

test('Equipment grants of the lane stay under the vanilla pace and name constants that exist', async () => {
  const eq = loadEquipment();
  const decisions = await loadDecisionGroups();
  const entries = await Promise.all(KINDS_A.map(k => readFile(`${TREE_DIR}/${treeIdOf(k)}.json`, 'utf8')));
  const sources = [...entries, ...decisions.groups.map(g => JSON.stringify(g))];
  assert.deepEqual(checkEquipment(eq, decisions, sources).map(p => p.message), []);
  const fast = { ...eq, amounts: { ...eq.amounts, orc_blades: 600 } };
  assert(checkEquipment(fast, decisions, sources).some(p => p.code === 'equipment_pace'));
  const cheap = { groups: decisions.groups.map(g => ({ ...g, decisions: g.decisions.map(d => /fire_the_pits/.test(d.id) ? { ...d, cost: 0, days_remove: 30 } : d) })) };
  const codes = checkEquipment(eq, cheap, sources).map(p => p.code);
  assert(codes.includes('equipment_price') && codes.includes('equipment_cooldown'));
  assert(checkEquipment({ ...eq, amounts: { ...eq.amounts, stray: 5 } }, decisions, sources).some(p => p.code === 'equipment_unused'));
  const file = equipmentConstants(eq);
  assert.match(file, /zin_kind_equipment = \{/); assert.match(file, /\torc_blades = 200\n/);
});

test('A dynamic modifier granted to another country takes no idea slot: the buyer and the overlord receive modifiers, not spirits', async () => {
  const decisions = await loadDecisionGroups();
  const out = decisionFiles(decisions, new Map(decisions.groups.map(g => [g.tree, { id: g.tree, countries: [], kinds: [] }])), [], []);
  const file = out.files.get('common/dynamic_modifiers/zin_kinds_a.txt');
  assert.match(file, /zin_kind_arcanists_warded_halls = \{/); assert.match(file, /zin_kind_orc_warbands_lent_banners = \{/);
  assert.equal(out.loc.zin_kind_orc_warbands_lent_banners, 'Banners of the Volcano Clans');
  const orc = await readFile(`${TREE_DIR}/shared_orc_warbands.json`, 'utf8');
  assert(!/"timed_spirit":\s*\{\s*"key":\s*"lent_banners"/.test(orc), 'the overlord gets a dynamic modifier, not a spirit');
  const arc = JSON.stringify(decisions.groups.find(g => g.tree === 'shared_arcanists'));
  assert(!/add_timed_idea[^"]*zin_shared_arcanists_warded_halls/.test(arc.replace(/\n|\t/g, ' ')), 'the buyer gets a dynamic modifier, not a spirit');
});
