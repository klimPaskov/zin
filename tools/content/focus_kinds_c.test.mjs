// Tests of the W4c kind trees (docs/specs/05_focus_trees/shared/kinds_c.md): the thirteen shared trees of docs/design/focus_kinds_c, their
// decisions (data/decisions_kinds_c) and the module that compiles them (modules/focus_kinds_c.mjs). The real files are compiled with the
// focus compiler's own analysis; synthetic data plants one failure for each decision check.
//   node --test tools/content/focus_kinds_c.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { Staged } from './lib/core.mjs';
import { ZIN } from './lib/paths.mjs';
import { additionRows, countryTable } from './lib/roster.mjs';
import { readTreeFiles, treeRealms } from './lib/focus_model.mjs';
import { displayText } from './lib/loc_parse.mjs';
import { loadRuleSet, compileBanned, findBanned } from './lib/banned.mjs';
import { analyseTrees, compileTree } from './modules/focus_compiler.mjs';
import { KINDS_C, KINDS_C_DIR, buildFocusKindsC, decisionFiles, loadDecisions, validateDecisions } from './modules/focus_kinds_c.mjs';

const json = async f => JSON.parse(await readFile(f, 'utf8'));
const entries = await readTreeFiles(KINDS_C_DIR);
const analysis = await analyseTrees(entries, new Staged(), { expected: [], warn: () => {} });
const trees = analysis.trees;
const decisions = await loadDecisions();
const realms = tree => treeRealms(tree, { roster: analysis.roster, additions: analysis.ctx.additions });
const compiled = new Map(analysis.list.map(t => [t.id, compileTree(t, analysis.ctx)]));
const glossary = await json(`${ZIN}/tools/content/data/glossary.json`);
const rules = compileBanned(await loadRuleSet({ glossary }));

// ------------------------------------------------------------------------------------------------ the trees
test('Thirteen shared trees, one per kind, each naming its kind and no country', () => {
  assert.deepEqual(entries.map(e => e.name).sort(), KINDS_C.map(k => `shared_${k}`).sort());
  for (const k of KINDS_C) {
    const t = trees.get(`shared_${k}`);
    assert.equal(t.tier, 'shared');
    assert.deepEqual(t.kinds, [k]);
    assert.deepEqual(t.countries, []);
    assert(t.focuses.length >= 40 && t.focuses.length <= 70, `${k}: ${t.focuses.length} focuses`);
  }
});

test('The compiler accepts every tree with no problem', () => {
  assert.deepEqual(analysis.problems.map(p => p.message), []);
});

test('Counts: 42 focuses, 9 spirits, 3 events and 4 decisions per tree (5 for Selaar); 546, 117, 39 and 53 in all', () => {
  for (const k of KINDS_C) {
    const t = trees.get(`shared_${k}`);
    assert.equal(t.focuses.length, 42, k);
    assert.equal(Object.keys(t.spirits).length, 9, k);
    assert.equal(Object.keys(t.events).length, 3, k);
    assert(Object.keys(t.opinion_modifiers ?? {}).length <= 1, k);
    assert.equal(decisions.groups.find(g => g.tree === t.id).decisions.length, k === 'selaar' ? 5 : 4, k);
  }
  const sum = f => analysis.list.reduce((n, t) => n + f(t), 0);
  assert.equal(sum(t => t.focuses.length), 546);
  assert.equal(sum(t => Object.keys(t.spirits).length), 117);
  assert.equal(sum(t => Object.keys(t.events).length), 39);
  assert.equal(decisions.groups.reduce((n, g) => n + g.decisions.length, 0), 53);
});

test('Each tree serves every realm and addition of its kind, and no realm is served by two of the thirteen', () => {
  const seen = new Map();
  for (const k of KINDS_C) {
    const served = realms(trees.get(`shared_${k}`));
    const expected = [...countryTable(), ...additionRows()].filter(c => c.people === k).map(c => c.name).sort();
    assert(expected.length >= 1, `${k} has a realm`);
    assert.deepEqual([...served.keys()].filter(n => expected.includes(n)).sort(), expected, `${k} serves the realms of its people`);
    for (const n of served.keys()) { assert(!seen.has(n), `${n} is in ${seen.get(n)} and shared_${k}`); seen.set(n, `shared_${k}`); }
  }
});

test('The skeleton: one root, four branches that fork once, two exclusive ambitions, one convergence and two exclusive endings', () => {
  for (const k of KINDS_C) {
    const t = trees.get(`shared_${k}`), by = new Map(t.focuses.map(f => [f.key, f]));
    assert.equal(t.focuses.filter(f => !(f.prerequisite ?? []).length).length, 1, `${k}: one root`);
    const pairs = new Set(t.focuses.flatMap(f => (f.mutually_exclusive ?? []).map(e => [f.key, e].sort().join('|'))));
    assert.equal(pairs.size, 6, `${k}: four forks, the ambitions and the endings`);
    const last = t.focuses.slice(-5);
    assert.deepEqual(last.map(f => f.y), [8, 8, 9, 10, 10], `${k}: the last five focuses are the ambitions, the convergence and the endings`);
    for (const f of t.focuses) if ((f.mutually_exclusive ?? []).length) for (const e of f.mutually_exclusive) assert(by.get(e).mutually_exclusive.includes(f.key), `${k}: ${f.key} and ${e} exclude each other both ways`);
  }
});

test('At most three focus-tree spirits are held at once: fork spirits come in exclusive pairs and swap into one capstone spirit', () => {
  for (const k of KINDS_C) {
    const t = trees.get(`shared_${k}`), added = new Map(), swapsInto = new Map();
    const walk = (list, f) => { for (const e of list ?? []) { if (e.add_spirit) added.set(e.add_spirit, f.key); if (e.swap_spirit) swapsInto.set(e.swap_spirit[0], e.swap_spirit[1]); if (e.if) { walk(e.if.then, f); walk(e.if.else, f); } } };
    for (const f of t.focuses) walk(f.effects, f);
    const slots = new Set([...added.keys()].map(s => swapsInto.get(s) ?? s));
    assert(slots.size <= 3, `${k}: ${slots.size} spirit slots`);
    for (const [s, owner] of added) {
      const f = t.focuses.find(x => x.key === owner);
      assert((f.mutually_exclusive ?? []).length === 1, `${k}: spirit ${s} is added by a focus in an exclusive pair`);
      assert(swapsInto.has(s), `${k}: spirit ${s} swaps into its capstone spirit`);
    }
    assert.equal(slots.size, 3, `${k}: three slots`);
  }
});

test('The standing value is set by the root, named zin_<kind>_<value>, and every gate is met by the cheapest route to its focus', () => {
  for (const k of KINDS_C) {
    const t = trees.get(`shared_${k}`), root = t.focuses.find(f => !(f.prerequisite ?? []).length), by = new Map(t.focuses.map(f => [f.key, f]));
    const set = root.effects.find(e => e.variable?.set !== undefined)?.variable;
    assert(set && set.name.startsWith(`zin_${k}_`), `${k}: the root sets the standing value`);
    const add = f => (f.effects ?? []).reduce((n, e) => n + (e.variable?.name === set.name ? (e.variable.add ?? 0) : 0), 0);
    // The value on the cheapest route to a focus: its ancestors, taking the cheaper member of every group of alternatives; events and decisions are not counted.
    const memo = new Map();
    const route = key => {
      if (memo.has(key)) return memo.get(key);
      const own = new Set([key]);
      for (const group of by.get(key).prerequisite ?? []) {
        let best = null;
        for (const m of group) { const s = route(m), v = [...s].reduce((n, x) => n + add(by.get(x)), 0); if (!best || v < best.v) best = { v, s }; }
        for (const x of best.s) own.add(x);
      }
      memo.set(key, own);
      return own;
    };
    for (const f of t.focuses) for (const c of f.available ?? []) if (c.variable) {
      assert.equal(c.variable.name, set.name, `${k}: ${f.key} reads the standing value`);
      const ancestors = [...route(f.key)].filter(x => x !== f.key);
      const have = set.set + ancestors.reduce((n, x) => n + add(by.get(x)), 0);
      assert(have > c.variable.above, `${k}: ${f.key} needs more than ${c.variable.above} and its cheapest route gives ${have}`);
    }
  }
});

test('Every flag a decision reads is set by a focus of its tree', () => {
  for (const g of decisions.groups) {
    const t = trees.get(g.tree), set = new Set();
    for (const f of t.focuses) for (const e of f.effects ?? []) if (typeof e.flag === 'string') set.add(e.flag);
    const read = [...(g.category.visible ?? []), ...g.decisions.flatMap(d => d.visible ?? [])].flatMap(l => [...l.matchAll(/has_country_flag = (\S+)/g)].map(m => m[1]));
    assert(read.length >= 5, `${g.tree} gates its decisions on flags`);
    for (const f of read) assert(set.has(f), `${g.tree}: ${f} is set by a focus`);
  }
});

test('No banned word in any compiled text of the trees or the decisions', () => {
  for (const out of compiled.values()) for (const [key, text] of Object.entries(out.loc)) assert.deepEqual(findBanned(displayText(text), rules).filter(h => h.severity !== 'info').map(h => `${key}: ${h.word ?? h.detail ?? ''}`), [], key);
  const { loc } = decisionFiles(decisions, trees, realms);
  for (const [key, text] of Object.entries(loc)) assert.deepEqual(findBanned(displayText(text), rules).map(h => `${key}: ${h.word ?? h.detail ?? ''}`), [], key);
});

test('The classical kinds never use a real-world creature name in player text (K91)', () => {
  const names = /\b(minotaurs?|centaurs?|cyclops|cyclopes|satyrs?|fauns?|werewolf|werewolves|vampires?|gorgons?|medusa|sirens?|sphinx(?:es)?|griffins?|gryphons?|hydras?|fairy|fairies|golems?|labyrinths?)\b/i;
  for (const out of compiled.values()) for (const [key, text] of Object.entries(out.loc)) assert(!names.test(text), `${key}: ${text}`);
  for (const [key, text] of Object.entries(decisionFiles(decisions, trees, realms).loc)) assert(!names.test(text), `${key}: ${text}`);
});

test('The icon handoff names every focus once, in file order, with no subject repeated', async () => {
  for (const k of KINDS_C) {
    const t = trees.get(`shared_${k}`), h = await json(`${ZIN}/docs/plans/owner_review_20261105/kinds_c_focus_icons/${t.id}.json`);
    assert.equal(h.tree, t.id);
    assert.deepEqual(h.subjects.map(s => s.focus), t.focuses.map(f => f.key));
    assert.deepEqual(h.subjects.map(s => s.key), t.focuses.map(f => `${t.id}__${f.key}`));
    assert.equal(new Set(h.subjects.map(s => s.subject)).size, t.focuses.length, `${k}: no subject repeated`);
  }
});

// ------------------------------------------------------------------------------------------------ decisions and the module
test('The decision data passes its checks, and the category of each kind allows exactly the realms of the kind', () => {
  assert.deepEqual(validateDecisions(decisions, { trees, realms, catalog: analysis.ctx.catalog }), []);
  const out = decisionFiles(decisions, trees, realms), cats = out.files.get('common/decisions/categories/zin_kinds_c.txt');
  for (const g of decisions.groups) {
    const block = cats.slice(cats.indexOf(`${g.category.id} = {`)).split(/\n\}\n/)[0];
    assert.deepEqual([...block.matchAll(/original_tag = (\w+)/g)].map(m => m[1]).sort(), [...realms(trees.get(g.tree)).values()].sort(), g.tree);
  }
});

const group = (over = {}) => ({
  tree: 'shared_selaar',
  category: { id: 'zin_kind_test_deeds', icon: 'GFX_idea_zin_rune_stone', name: 'Test', desc: 'A test category.', visible: ['has_country_flag = zin_shared_selaar_shed_held'] },
  decisions: [{ id: 'zin_kind_test_one', icon: 'GFX_idea_zin_rune_stone', name: 'One', desc: 'A test decision.', cost: 5, complete_effect: ['add_stability = 0.05'], ai_will_do: ['base = 1'] }],
  ...over,
});
const codes = g => validateDecisions({ schema: 1, groups: [g] }, { trees, realms, catalog: analysis.ctx.catalog }).map(p => p.code);

test('A well-formed decision group passes and each planted defect is named', () => {
  assert.deepEqual(codes(group()), []);
  assert(codes(group({ tree: 'shared_nowhere' })).includes('tree_unknown'));
  assert(codes(group({ category: { ...group().category, id: 'zin_regional_x' } })).includes('id_shape'));
  assert(codes(group({ category: { ...group().category, icon: 'GFX_idea_zin_not_a_key' } })).includes('icon_unknown'));
  assert(codes(group({ category: { ...group().category, icon: 'rune_stone' } })).includes('icon_shape'));
  const d = group().decisions[0];
  assert(codes(group({ decisions: [d, d] })).includes('id_duplicate'));
  assert(codes(group({ decisions: [{ ...d, complete_effect: ['add_stability = {'] }] })).includes('fragment_braces'));
  assert(codes(group({ decisions: [{ ...d, cost: -1 }] })).includes('cost'));
  assert(codes(group({ decisions: [{ ...d, name: '' }] })).includes('text_empty'));
  assert(codes(group({ decisions: [{ ...d, desc: 'A decision 中文.' }] })).includes('text_charset'));
  assert(codes(group({ decisions: [{ ...d, ai_will_do: undefined }] })).includes('fragment_missing'));
});

test('The module stages every file of the lane with the same counts as the analysis', async () => {
  const staged = new Staged();
  const out = await buildFocusKindsC(staged, { warn: () => {} });
  assert.deepEqual({ trees: out.trees, focuses: out.focuses, spirits: out.spirits, events: out.events, decisions: out.decisions }, { trees: 13, focuses: 546, spirits: 117, events: 39, decisions: 53 });
  for (const k of KINDS_C) {
    assert(staged.files.has(`common/national_focus/zin_shared_${k}.txt`), k);
    assert(staged.files.has(`common/ideas/zin_focus_shared_${k}.txt`), k);
    assert(staged.files.has(`events/zin_shared_${k}.txt`), k);
    assert(staged.files.has(`localisation/english/zin_focus_shared_${k}_l_english.yml`), k);
  }
  assert(staged.files.has('common/decisions/zin_kinds_c.txt') && staged.files.has('common/decisions/categories/zin_kinds_c.txt') && staged.files.has('localisation/english/zin_decisions_kinds_c_l_english.yml'));
  const second = new Staged();
  await buildFocusKindsC(second, { warn: () => {} });
  for (const [rel, bytes] of staged.files) assert(bytes.equals(second.files.get(rel)), `${rel} is the same on a second run`);
});

test('Every standing gate of a focus shows a tooltip, and every tooltip key has its text', async () => {
  const staged = new Staged();
  await buildFocusKindsC(staged, { warn: () => {} });
  const loc = staged.files.get('localisation/english/zin_focus_kinds_c_gates_l_english.yml').toString('utf8');
  for (const k of KINDS_C) {
    const text = staged.files.get(`common/national_focus/zin_shared_${k}.txt`).toString('utf8');
    const gates = [...text.matchAll(/check_variable = \{/g)].length, tips = [...text.matchAll(/custom_trigger_tooltip = \{/g)].length;
    assert(gates >= 5 && gates === tips, `${k}: ${gates} gates, ${tips} tooltips`);
    for (const m of text.matchAll(/tooltip = (zin_shared_\w+_gate_\d+_tt)/g)) assert(loc.includes(` ${m[1]}:`), `${m[1]} has text`);
  }
});

test('The decision of a route family reads the fork spirits and the capstone spirit of its tree', () => {
  for (const g of decisions.groups) {
    const t = trees.get(g.tree), spirits = Object.keys(t.spirits).map(s => `zin_${t.id}_${s}`);
    const reading = g.decisions.filter(d => d.complete_effect.some(l => /has_idea = /.test(l)));
    assert(reading.length >= 3, `${g.tree}: ${reading.length} decisions read a spirit`);
    for (const d of reading) for (const l of d.complete_effect) for (const m of l.matchAll(/has_idea = (\S+)/g)) assert(spirits.includes(m[1]), `${d.id}: ${m[1]} is a spirit of the tree`);
  }
});
