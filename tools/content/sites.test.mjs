// Tests for the key sites (docs/specs/01_map/02_key_sites.md, decision E7): data/sites.json, write_sites.mjs, data/sites_resolved.json and
// modules/sites.mjs. Run: node --test tools/content/sites.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { Staged } from './lib/core.mjs';
import { scriptText } from './lib/clausewitz.mjs';
import { ZIN } from './lib/paths.mjs';
import { buildSites, loadResolvedSites } from './modules/sites.mjs';
import { resolveSites, loadSiteMap, SITES_FILE } from './write_sites.mjs';

const table = JSON.parse(readFileSync(SITES_FILE, 'utf8'));
const snap = await loadResolvedSites();
const staged = new Staged();
const built = await buildSites(staged);
const text = rel => { assert(staged.files.has(rel), `${rel} is staged`); return staged.files.get(rel).toString('utf8'); };
const TRI = 'common/scripted_triggers/zin_sites.txt';
const M = loadSiteMap();

test('The sites resolved on the map in the mod equal data/sites_resolved.json', () => {
  const fresh = resolveSites(table, M);
  assert.deepEqual(fresh.sites.map(s => [s.key, s.states]), snap.sites.map(s => [s.key, s.states]), 'the map moved a site: run node tools/content/write_sites.mjs and review');
  assert.deepEqual(fresh.seaCentral, snap.seaCentral, 'the map moved the central sea: run node tools/content/write_sites.mjs and review');
});

test('Every row names map features, never a state id, and every key is unique', () => {
  const keys = table.rows.map(r => r.key);
  assert.equal(new Set(keys).size, keys.length);
  // numbers are allowed only as a reach in pixels or a count
  const numbers = (o, at = '') => Object.entries(o ?? {}).flatMap(([k, v]) => (typeof v === 'number' ? (['reach', 'count'].includes(k) ? [] : [`${at}${k}`]) : v && typeof v === 'object' ? numbers(v, `${at}${k}.`) : []));
  for (const r of table.rows) assert.deepEqual(numbers({ rule: r.rule, where: r.where, pick: r.pick }), [], `${r.key}: a rule names a number that is not a reach or a count`);
  for (const r of table.rows) assert(!/"(state|states|province)"\s*:/.test(JSON.stringify(r)), `${r.key}: a rule names a state`);
});

test('A state site is one state of its realm or site; a list has at least one state', () => {
  for (const s of snap.sites) {
    assert(s.states.length > 0, s.key);
    if (s.kind === 'state') assert.equal(s.states.length, 1, s.key);
    for (const id of s.states) assert(M.states.get(id)?.land, `${s.key}: ${id} is a land state of the map`);
  }
  const at = key => snap.sites.find(s => s.key === key);
  assert.deepEqual(at('parim').owners, ['AEN']);
  assert.equal(at('parim').names[0], 'Parim');
  assert.deepEqual(at('three_oaths').owners, ['GNW']);
  assert.deepEqual(at('winter_ford').owners, ['GIR']);
  assert.deepEqual(at('yeldenne').owners, ['PRT'], "the Castle of Yeldenne is Pertolor's (K56)");
  assert.equal(at('aenor_fallback_seat').states.length, 3);
  assert(!at('aenor_fallback_seat').states.includes(at('parim').states[0]), 'the fallback seat is not Parim');
  // the Middle Lands side, with the realms answer 133 moved to the Magical Lands without moving the Wall (the row's side_owned)
  const wallSide = new Set(JSON.parse(readFileSync(new URL('./data/sites.json', import.meta.url), 'utf8')).rows.find(r => r.key === 'great_wall').rule.side_owned ?? []);
  assert(at('great_wall').states.length > 0 && at('great_wall').owners.every(t => M.realms.get(t).region === 'middle_lands' || wallSide.has(t)), 'the wall is the Middle Lands side');
  assert(at('elven_wall').states.every(id => !at('great_wall').states.includes(id)));
  assert(at('ocean_of_zol_island').owners.every(t => t === 'ZOL'));
  assert(snap.seaCentral.length > 0);
});

test('Negative: a row naming a missing site, or a state row that resolves to several states, fails', () => {
  assert.throws(() => resolveSites({ seaCentral: table.seaCentral, rows: [{ key: 'nowhere', kind: 'state', rule: { site: 'site_never_drawn' } }] }, M), /site_never_drawn/);
  assert.throws(() => resolveSites({ seaCentral: table.seaCentral, rows: [{ key: 'many', kind: 'state', rule: { owned: ['AEN'] } }] }, M), /many is a state site and resolves to \d+ states/);
  assert.throws(() => resolveSites({ seaCentral: table.seaCentral, rows: [{ key: 'none', kind: 'list', rule: { owned: ['AEN'] }, where: { on_water: ['sea_never_drawn'] } }] }, M), /none resolves to no state/);
});

test('zin_sites.txt defines every site trigger once, internal rows none, and parses', () => {
  const t = text(TRI);
  assert.doesNotThrow(() => scriptText(t));
  for (const s of snap.sites) assert.equal((t.match(new RegExp(`^${s.trigger} = \\{`, 'gm')) ?? []).length, 1, s.trigger);
  for (const r of table.rows.filter(r => r.internal)) assert(!t.includes(`zin_is_site_${r.key} =`), `${r.key} is internal`);
  assert.equal((t.match(/^zin_controls_sea_central = \{/gm) ?? []).length, 1);
  for (const id of snap.seaCentral) assert(t.includes(`has_naval_control = ${id}`));
  assert(!/<=|>=/.test(t));
  assert.equal(built.sites, snap.sites.length);
});

test('Every single-state site gets its global variable at the start', () => {
  const e = text('common/scripted_effects/zin_sites.txt');
  for (const s of snap.sites.filter(s => s.kind === 'state')) assert(e.includes(`set_variable = { global.zin_site_${s.key} = ${s.states[0]} }`), s.key);
  assert.match(text('common/on_actions/zin_sites.txt'), /on_startup = \{\s*effect = \{\s*random_country = \{\s*zin_sites_set_variables = yes/, 'called in a country scope');
  for (const v of ['parim', 'three_oaths', 'winter_ford']) assert(snap.sites.find(s => s.key === v)?.kind === 'state', `global.zin_site_${v} is read by the West and Einar`);
});

test('Every site and region trigger a ZIN script reads is one the table defines', () => {
  const defined = new Set([...snap.sites.map(s => s.trigger), 'zin_controls_sea_central']);
  const used = new Set();
  const walk = dir => { for (const e of readdirSync(dir, { withFileTypes: true })) { const p = path.join(dir, e.name); if (e.isDirectory()) walk(p); else if (/\.txt$/.test(e.name) && !/zin_sites\.txt$|zz_zin_pending/.test(e.name)) for (const m of readFileSync(p, 'utf8').matchAll(/\b(zin_is_(?:site|region)_[a-z_]+)\s*=\s*(?:yes|no)\b/g)) used.add(m[1]); } };
  for (const d of ['common', 'events']) walk(path.join(ZIN, d));
  const missing = [...used].filter(n => !defined.has(n));
  assert.deepEqual(missing, [], 'site triggers read by the mod and not in data/sites.json');
});
