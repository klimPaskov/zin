// Tests of the roster additions (tools/migrations/roster_additions.mjs, map rebuild M11, K94 and K96): the committed
// rows seated on the drawing (in roster.json `additions`, or moved to `realms`) carry K94's 122 realms and the drawn regions'
// realms once each, with tags that are free, derived from the name and under the engine's limit, and every one of them names
// a known region and overlord; a re-run keeps the tags of moved rows and rewrites only the rows still in `additions`.
//   node --test tools/migrations/roster_additions.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseCreatureRealms, rosterAdditions, drawnSeatRows, siteRealms } from './roster_additions.mjs';
import { refused, TAG_LIMIT } from '../content/lib/tags.mjs';

const roster = JSON.parse(readFileSync(new URL('../content/data/world/roster.json', import.meta.url), 'utf8'));
const additions = drawnSeatRows(roster);

test('the creature plan parses into K94\'s 122 realms, each with a kind, a region and a state count', () => {
  const c = parseCreatureRealms();
  assert.equal(c.length, 122);
  for (const r of c) { assert.ok(r.people && r.region && r.states >= 1, r.name); }
  assert.ok(c.some(r => r.name === 'Brakurg' && r.overlordTag === 'GOL'), 'the Volcano Clans are sworn to Goldoroth');
});

test('the committed drawing-seated rows hold every K94 realm once and the drawn regions\' realms, with free tags under the limit', () => {
  // K94's rows say K94 in their decision; the drawn regions' rows are K96; later rows (Eilaar, K178) are checked with the rest below.
  const k94 = additions.filter(r => /\bK94\b/.test(r.source.decision)), drawn = additions.filter(r => r.source.decision === 'K96');
  assert.equal(k94.length, 122);
  assert.ok(drawn.length > 0);
  const realmTags = new Set(siteRealms(roster).map(r => r.tag)), seen = new Set();
  for (const r of additions) {
    assert.ok(!realmTags.has(r.tag) && !seen.has(r.tag), `${r.tag} is used twice`);
    seen.add(r.tag);
    assert.equal(refused(r.tag), null, `${r.tag} of ${r.name}`);
    assert.ok(roster.regions[r.region], `${r.name} names the region ${r.region}`);
    if (r.overlord) assert.ok(roster.realms.some(x => x.key === r.overlord), `${r.name}'s overlord ${r.overlord}`);
  }
  assert.ok(siteRealms(roster).length + additions.length + roster.dynamicTags < TAG_LIMIT);
});

test('a re-run keeps the tags of rows moved to realms and rewrites only the rows still in additions', () => {
  const base = rosterAdditions({ roster });
  const pairs = out => JSON.stringify(out.rows.map(r => [r.key, r.tag]));
  const sections = {
    all: { ...roster, realms: [...roster.realms, ...roster.additions], additions: [] },
    half: { ...roster, realms: [...roster.realms, ...roster.additions.filter((_, i) => i % 2)], additions: roster.additions.filter((_, i) => !(i % 2)) },
  };
  for (const [name, r] of Object.entries(sections)) {
    const out = rosterAdditions({ roster: r });
    assert.equal(pairs(out), pairs(base), `${name}: the tags change`);
    assert.deepEqual(out.decisions, base.decisions, `${name}: the region decisions change`);
    assert.equal(out.total, base.total, `${name}: the realm total changes`);
    // --apply writes only these rows to `additions`
    assert.deepEqual(out.rows.filter(x => !out.moved.has(x.key)).map(x => x.key), r.additions.map(a => a.key), `${name}: moved rows would be rewritten`);
  }
});
