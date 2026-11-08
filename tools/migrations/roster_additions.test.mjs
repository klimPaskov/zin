// Tests of the roster additions (tools/migrations/roster_additions.mjs, map rebuild M11, K94 and K96): the committed
// `additions` of roster.json carry K94's 122 realms and the drawn regions' realms once each, with tags that are free,
// derived from the name and under the engine's limit, and every one of them names a known region and overlord.
//   node --test tools/migrations/roster_additions.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseCreatureRealms } from './roster_additions.mjs';
import { refused, TAG_LIMIT } from '../content/lib/tags.mjs';

const roster = JSON.parse(readFileSync(new URL('../content/data/world/roster.json', import.meta.url), 'utf8'));
const additions = roster.additions ?? [];

test('the creature plan parses into K94\'s 122 realms, each with a kind, a region and a state count', () => {
  const c = parseCreatureRealms();
  assert.equal(c.length, 122);
  for (const r of c) { assert.ok(r.people && r.region && r.states >= 1, r.name); }
  assert.ok(c.some(r => r.name === 'Brakurg' && r.overlordTag === 'GOL'), 'the Volcano Clans are sworn to Goldoroth');
});

test('the committed additions hold every K94 realm once and the drawn regions\' realms, with free tags under the limit', () => {
  const k94 = additions.filter(r => r.source.decision !== 'K96'), drawn = additions.filter(r => r.source.decision === 'K96');
  assert.equal(k94.length, 122);
  assert.ok(drawn.length > 0);
  const realmTags = new Set(roster.realms.map(r => r.tag)), seen = new Set();
  for (const r of additions) {
    assert.ok(!realmTags.has(r.tag) && !seen.has(r.tag), `${r.tag} is used twice`);
    seen.add(r.tag);
    assert.equal(refused(r.tag), null, `${r.tag} of ${r.name}`);
    assert.ok(roster.regions[r.region], `${r.name} names the region ${r.region}`);
    if (r.overlord) assert.ok(roster.realms.some(x => x.key === r.overlord), `${r.name}'s overlord ${r.overlord}`);
  }
  assert.ok(roster.realms.length + additions.length + roster.dynamicTags < TAG_LIMIT);
});
