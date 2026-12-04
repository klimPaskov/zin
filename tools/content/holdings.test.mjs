// Tests of the overseas holdings of K101 (modules/holdings.mjs; spec docs/specs/04_mechanics/overseas_holdings.md).
//   node --test tools/content/holdings.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { Staged } from './lib/core.mjs';
import { ZIN } from './lib/paths.mjs';
import { countryTable } from './lib/roster.mjs';
import { buildHoldings, readStateMap, resolveHoldings, renderHoldings, FILES, RECORD_FILE, DATA_FILE } from './modules/holdings.mjs';

const countries = countryTable();
const record = JSON.parse(readFileSync(RECORD_FILE, 'utf8'));
const data = JSON.parse(readFileSync(DATA_FILE, 'utf8'));
const map = readStateMap();
const resolved = resolveHoldings({ countries, record, data, map });

test('The nine holders of K101 are resolved on the map in the mod, each with one port on a coastal province of its own state', () => {
  assert.deepEqual(resolved.map(h => h.tag).sort(), ['AEN', 'BEN', 'CRG', 'FNG', 'LER', 'SAO', 'SNT', 'TAM', 'VAT']);
  for (const h of resolved) {
    const s = map.states.get(h.port.state);
    assert.equal(s.owner, h.tag, `${h.tag}: the port state is its own`);
    assert(h.states.includes(h.port.state), `${h.tag}: the port is one of its holding states`);
    assert(s.provinces.includes(h.port.province) && map.coastal.has(h.port.province), `${h.tag}: the port province is a coastal province of the port state`);
  }
});

test('The claimants are roster realms other than the holder; Fineger and Vatolt hold their own shore land with no claimant', () => {
  const tags = new Set(countries.map(c => c.tag));
  for (const h of resolved) if (h.claimant) { assert(tags.has(h.claimant), h.claimant); assert.notEqual(h.claimant, h.tag); }
  assert.deepEqual(resolved.filter(h => !h.claimant).map(h => h.tag).sort(), ['FNG', 'VAT']);
});

test('The scripts: the state trigger lists every holding state, the start effect names every port, the reinforce effect is hidden and bounded', async () => {
  const staged = new Staged();
  const out = await buildHoldings(staged, { countries });
  const text = rel => staged.files.get(rel).toString();
  const trig = text(FILES.triggers), eff = text(FILES.effects), oa = text(FILES.onActions);
  for (const h of resolved) for (const id of h.states) assert.match(trig, new RegExp(`state = ${id}\\b`));
  for (const h of resolved) {
    assert.match(eff, new RegExp(`${h.port.state} = \\{\\s*if = \\{\\s*limit = \\{ is_owned_by = ${h.tag} \\}[\\s\\S]*?province = ${h.port.province}`), `${h.tag} port`);
    if (h.claimant) assert.match(eff, new RegExp(`add_claim_by = ${h.claimant}\\b`));
  }
  assert.match(eff, /zin_holding_reinforce = \{\s*hidden_effect = \{\s*every_owned_state = \{\s*limit = \{ zin_is_overseas_holding = yes \}/);
  assert(!/every_state|every_country/.test(eff), 'nothing walks every state or every country');
  assert.match(oa, /on_startup = \{\s*effect = \{[\s\S]*?random_country = \{\s*zin_holdings_start = yes/);
  assert.equal(out.counts.holders, 9);
  for (const id of ['naval_base', 'supply_node']) assert(eff.includes(`type = ${id}`), id);
});

test('Negative: a holder missing from the data, a stale record and an unknown claimant fail the build', () => {
  const short = { ...data, holders: data.holders.filter(h => h.tag !== 'AEN') };
  assert.throws(() => resolveHoldings({ countries, record, data: short, map }), /AEN holds land beyond its own but has no row/);
  const stale = structuredClone(record); stale.holdings[0].states[0].id = 999999;
  assert.throws(() => resolveHoldings({ countries, record: stale, data, map }), /not on the map in the mod/);
  const bad = structuredClone(data); bad.holders[0].claimant = 'QQQ';
  assert.throws(() => resolveHoldings({ countries, record, data: bad, map }), /claimant QQQ/);
  const self = structuredClone(data); self.holders[0].claimant = self.holders[0].tag;
  assert.throws(() => resolveHoldings({ countries, record, data: self, map }), /cannot claim its own holding/);
  const other = structuredClone(data); other.holders.find(h => h.tag === 'AEN').claimant = 'FOT';
  assert.throws(() => resolveHoldings({ countries, record, data: other, map }), /record says its port state \d+ was taken from WEN/);
});

test('Every touch row names a focus of its tree that calls zin_holding_reinforce behind zin_has_overseas_holding, with the row\'s text', () => {
  const files = { aenor: 'focus/aenor.json', lerendor: 'focus/lerendor.json', regional_corogon: 'focus/regional_corogon.json', shared_west_lands: 'focus/shared_west_lands.json', shared_tritons_islands: 'focus/shared_tritons_islands.json', shared_streimai: 'focus_kinds_b/shared_streimai.json' };
  for (const h of data.holders) {
    const tree = JSON.parse(readFileSync(path.join(ZIN, 'docs/design', files[h.touch.tree]), 'utf8'));
    const f = tree.focuses.find(x => x.key === h.touch.focus);
    assert(f, `${h.tag}: ${h.touch.tree} has no focus ${h.touch.focus}`);
    const gate = f.effects.find(e => e.if?.limit?.some(c => c.check === 'zin_has_overseas_holding'));
    assert(gate, `${h.tag}: ${h.touch.focus} has no holding gate`);
    assert(gate.if.then.some(e => e.call === 'zin_holding_reinforce'), `${h.tag}: ${h.touch.focus} does not reinforce`);
    assert(gate.if.then.some(e => e.tooltip), `${h.tag}: ${h.touch.focus} has no text`);
  }
});

test('The rendering is deterministic', () => {
  const a = renderHoldings(resolved, data), b = renderHoldings(resolveHoldings({ countries, record, data, map }), data);
  assert.deepEqual(a, b);
});
