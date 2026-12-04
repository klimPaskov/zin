// The owner-preview check (tools/ui_preview/check.mjs): run with `node --test tools/ui_preview/check.test.mjs`.
import test from 'node:test';
import assert from 'node:assert/strict';
import { previewFindings, plain } from './check.mjs';

const el = (name, text, extra = {}) => ({ id: name, name, elementType: 'instantTextboxType', parentId: 'w', text: { text, unresolvedTokens: [] }, ...extra });
const texts = { vanilla: new Map([['TRADE_TRADE', 'Trade'], ['TRADE_SORT_COUNTRY', 'Country'], ['OK', 'OK']]), zin: new Map([['TRADE_TRADE', 'Commerce'], ['TRADE_SORT_COUNTRY', 'Realm'], ['OK', 'OK']]) };
const run = (els, samples) => previewFindings({ scene: { elements: [{ id: 'w', name: 'w', elementType: 'containerWindowType' }, ...els] } }, { texts, samples: new Set(samples ?? []) }).map(f => `${f.rule}:${f.element}`);

test('a base word ZIN rewords is a finding; ZIN\'s word, and a base word ZIN keeps, are not', () => {
  assert.deepEqual(run([el('title', 'Trade'), el('sort', 'Realm'), el('ok', 'OK')]), ['base:title']);
});

test('raw keys, unresolved tokens and base-file fillers are findings', () => {
  assert.deepEqual(run([el('a', 'TRADE_AUTO_IMPORT'), el('b', 'zin_court_corr_word'), el('c', 'Lorem ipsum dolor'), el('d', 'Title'), { ...el('e', 'Holds [X]'), text: { text: 'Holds [X]', unresolvedTokens: ['[?x]'] } }]),
    ['key:a', 'key:b', 'filler:c', 'filler:d', 'key:e']);
});

test('a bare figure counts only when a sample gave it, colour codes aside', () => {
  assert.deepEqual(run([el('fig', '999'), el('pct', '§Y12%§!'), el('ratio', '3 / 10'), el('words', 'Twelve workshops')], ['12%']), ['figure:fig', 'figure:ratio']);
  assert.equal(plain('§Y12§! £pol_power£ of\\n30'), '12 of 30');
});

test('an engine list with no rows is a finding; one with rows, or hidden, is not', () => {
  const grid = (id, extra = {}) => ({ id, name: id, elementType: 'gridBoxType', parentId: 'w', rect: { width: 100, height: 40 }, ...extra });
  assert.deepEqual(run([grid('empty_grid'), grid('full_grid'), { id: 'row1', name: 'row', elementType: 'containerWindowType', parentId: 'full_grid' }, grid('hidden_grid', { visible: false })]), ['empty:empty_grid']);
});

test('a text its own box cuts is a finding', () => {
  const cut = { ...el('rule', 'Rule: Golden Court under King Edranel the Golden'), rect: { width: 272, height: 28 }, text: { text: 'Rule: Golden Court under King Edranel the Golden', unresolvedTokens: [], overflowY: true, lines: ['a', 'b'], measuredHeight: 40 } };
  assert.deepEqual(run([cut]), ['cut:rule']);
});

test('base: an element is judged by its own key; a word the engine sets by any reworded key, unless the sample allows it', () => {
  const t2 = { vanilla: new Map([...texts.vanilla, ['TOPBAR_ARMY', 'Army'], ['category_army', 'Army']]), zin: new Map([...texts.zin, ['category_army', 'Host']]) };
  const keyOf = e => ({ army_label: 'TOPBAR_ARMY', host_label: 'category_army' })[e.name] ?? null;
  const go = (els, allowBase) => previewFindings({ scene: { elements: [{ id: 'w', name: 'w', elementType: 'containerWindowType' }, ...els] } }, { texts: t2, keyOf, allowBase }).map(f => `${f.rule}:${f.element}`);
  // its own key is one ZIN keeps: not a finding, though another key with the same base word is reworded
  assert.deepEqual(go([el('army_label', 'Army')]), []);
  // its own key is reworded and the base word shows: a finding
  assert.deepEqual(go([el('host_label', 'Army')]), ['base:host_label']);
  // no key of its own (the engine sets it): any reworded key's base word, unless allowed
  assert.deepEqual(go([el('engine_word', 'Army')]), ['base:engine_word']);
  assert.deepEqual(go([el('engine_word', 'Army')], ['Army']), []);
});

test('a render on a runtime before 4.20.1 is a finding, whatever the window holds; on 4.20.1 or later, or with no runtime given, it is not', () => {
  const go = runtime => previewFindings({ scene: { elements: [{ id: 'w', name: 'w', elementType: 'containerWindowType' }] } }, { texts, runtime }).map(f => f.rule);
  assert.deepEqual(go('4.18.0'), ['runtime']);
  assert.deepEqual(go('4.20.0'), ['runtime']);
  assert.deepEqual(go('4.20.1'), []);
  assert.deepEqual(go('4.21.0'), []);
  assert.deepEqual(go(null), []);
});

test('a window the renderer did not find is a finding, not a clean empty picture', () => {
  const r = previewFindings({ scene: { elements: [], diagnostics: [{ code: 'GUI_WINDOW_MISSING', message: 'GUI window x_start was not found.' }] } }, { texts });
  assert.deepEqual(r.map(f => f.rule), ['window']);
});
