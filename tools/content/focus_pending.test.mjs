// Pending rows of the focus trees (lib/focus_model.mjs dropPending; the lead's ruling of 27 November 2026 for Aenor's rework): an item
// that needs a realm or place not yet on the roster or map is left out of the compiled game, with whatever hangs only from it. The
// design keeps the row; the table's owner fills the tag or site and the row compiles in with no other change.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { dropPending, needIsMissing } from './lib/focus_model.mjs';
import { countryTable } from './lib/roster.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const TABLE = { realms: { far: { tag: null }, near: { tag: 'NER' } }, places: { ford: { site: null }, hill: { site: 'zin_is_site_hill' } } };
const TREE = {
  id: 't', focuses: [
    { key: 'root' },
    { key: 'a', prerequisite: [['root']], needs: ['realm:far'], mutually_exclusive: ['b'] },
    { key: 'b', prerequisite: [['root']], mutually_exclusive: ['a'] },
    { key: 'a_child', prerequisite: [['a']] },
    { key: 'either', prerequisite: [['a', 'b']] },
    { key: 'both', prerequisite: [['a'], ['b']] },
    { key: 'kept', prerequisite: [['root']], needs: ['realm:near', 'place:hill'] },
  ],
  events: { gone: { needs: ['place:ford'] }, stays: {} },
  spirits: { s: { needs: ['realm:near'] } },
  pending: 'x.json',
};

test('A focus whose need is empty is left out, with what hangs only from it; OR groups and exclusions are pruned', () => {
  const { tree, dropped } = dropPending(TREE, TABLE);
  assert.deepEqual(tree.focuses.map(f => f.key), ['root', 'b', 'either', 'kept']);
  assert.deepEqual(tree.focuses.find(f => f.key === 'either').prerequisite, [['b']]);
  assert.equal(tree.focuses.find(f => f.key === 'b').mutually_exclusive, undefined);
  assert.deepEqual(Object.keys(tree.events), ['stays']);
  assert.deepEqual(Object.keys(tree.spirits), ['s']);
  assert(!('pending' in tree) && tree.focuses.every(f => !('needs' in f)) && !('needs' in tree.spirits.s), 'no design-only field reaches the compiler');
  assert(dropped.includes('focus.a') && dropped.includes('events.gone') && dropped.some(d => d.startsWith('focus.a_child')) && dropped.some(d => d.startsWith('focus.both')));
  assert.equal(TREE.focuses.length, 7, 'the design tree is not changed');
});

test('A left-out focus in an `or` of `available` is pruned; an `or` left with one member is that member', () => {
  const tree = { id: 't', focuses: [
    { key: 'root' },
    { key: 'a', prerequisite: [['root']], needs: ['realm:far'] },
    { key: 'b', prerequisite: [['root']] },
    { key: 'one', prerequisite: [['root']], available: [{ or: [{ focus_done: 'a' }, { focus_done: 'b' }] }] },
    { key: 'two', prerequisite: [['root']], available: [{ or: [{ focus_done: 'a' }, { focus_done: 'b' }, { focus_done: 'root' }] }, { after: '1800.1.1' }] },
  ] };
  const out = dropPending(tree, TABLE).tree.focuses;
  assert.deepEqual(out.find(f => f.key === 'one').available, [{ focus_done: 'b' }]);
  assert.deepEqual(out.find(f => f.key === 'two').available, [{ or: [{ focus_done: 'b' }, { focus_done: 'root' }] }, { after: '1800.1.1' }]);
  assert.deepEqual(tree.focuses[3].available, [{ or: [{ focus_done: 'a' }, { focus_done: 'b' }] }], 'the design tree is not changed');
});

test('pending_at holds while every one of its needs is missing; any filled need restores the design position', () => {
  const tree = { id: 't', focuses: [{ key: 'b', x: 4, y: 1, pending_at: [{ while: ['realm:far', 'place:ford'], x: 2, y: 1 }] }] };
  const at = table => { const f = dropPending(tree, table).tree.focuses[0]; assert(!('pending_at' in f), 'no design-only field reaches the compiler'); return [f.x, f.y]; };
  assert.deepEqual(at(TABLE), [2, 1], 'both needs missing: the place of the tree without its pending rows');
  assert.deepEqual(at({ ...TABLE, realms: { ...TABLE.realms, far: { tag: 'FAR' } } }), [4, 1], 'one need filled: the design position');
  assert.deepEqual(tree.focuses[0].x, 4, 'the design tree is not changed');
});

test('An effect or an event option with its own need is left out alone; an event with no option left goes', () => {
  const tree = {
    id: 't', focuses: [{ key: 'root', effects: [{ flag: 'x' }, { flag: 'y', needs: ['realm:far'] }, { if: { limit: [], then: [{ flag: 'z', needs: ['place:ford'] }, { flag: 'w' }] } }] }],
    events: {
      split: { options: [{ name: 'a', effects: [] }, { name: 'b', needs: ['realm:far'], effects: [] }] },
      empty: { options: [{ name: 'a', needs: ['place:ford'], effects: [] }] },
    },
  };
  const { tree: out, dropped } = dropPending(tree, TABLE);
  assert.deepEqual(out.focuses[0].effects, [{ flag: 'x' }, { if: { limit: [], then: [{ flag: 'w' }] } }]);
  assert.deepEqual(out.events.split.options.map(o => o.name), ['a']);
  assert(!('empty' in out.events) && dropped.some(d => d.startsWith('events.empty')));
});

test('A country named realm:<key> reads as the roster name of the filled tag', () => {
  const tree = { id: 't', focuses: [{ key: 'a', effects: [{ event_for: { country: 'realm:near', key: 'e' } }, { guarantee: 'realm:near' }] }] };
  const { tree: out } = dropPending(tree, TABLE, tag => (tag === 'NER' ? 'Nearland' : tag));
  assert.deepEqual(out.focuses[0].effects, [{ event_for: { country: 'Nearland', key: 'e' } }, { guarantee: 'Nearland' }]);
});

test('A need names a known entry in the realm:<key>, place:<key> or hook:<key> form', () => {
  assert.throws(() => needIsMissing('far', TABLE), /realm:<key>, place:<key> or hook:<key>/);
  assert.throws(() => needIsMissing('realm:nowhere', TABLE), /not in the pending table/);
  assert.equal(needIsMissing('place:hill', TABLE), false);
  // a hook: another lane's system not built yet waits until its owner marks it ready
  const hooks = { ...TABLE, hooks: { raid: { ready: false }, toll: { ready: true } } };
  assert.equal(needIsMissing('hook:raid', hooks), true);
  assert.equal(needIsMissing('hook:toll', hooks), false);
  assert.throws(() => needIsMissing('hook:raid', TABLE), /not in the pending table/);
});

// Every pending table of tools/content/data/ (files named *_places.json): the rows it holds out, and none held out once the world has it.
const tables = readdirSync(path.join(here, 'data')).filter(f => f.endsWith('_places.json'));
const roster = new Set(countryTable().map(c => c.name));
const sites = (() => { const p = path.join(here, 'data', 'sites.json'); return existsSync(p) ? new Set(JSON.parse(readFileSync(p, 'utf8')).rows.map(r => r.key)) : new Set(); })();
for (const name of tables) {
  test(`${name}: no entry stays empty once its realm is on the roster or its place has a site`, () => {
    const t = JSON.parse(readFileSync(path.join(here, 'data', name), 'utf8'));
    const late = [];
    for (const [k, r] of Object.entries(t.realms ?? {})) if (!r.tag && roster.has(r.name)) late.push(`realm ${k}: ${r.name} is on the roster; fill its tag`);
    for (const [k, p] of Object.entries(t.places ?? {})) if (!p.site && sites.has(k)) late.push(`place ${k}: sites.json names it; fill its site (zin_is_site_${k})`);
    assert.deepEqual(late, []);
    const pending = [...Object.entries(t.realms ?? {}).filter(([, r]) => !r.tag), ...Object.entries(t.places ?? {}).filter(([, p]) => !p.site)].map(([k]) => k);
    if (pending.length) test.diagnostic?.(`${name}: ${pending.length} entries pending: ${pending.join(', ')}`);
  });
}
