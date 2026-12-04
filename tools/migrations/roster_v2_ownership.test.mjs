// The roster v2 ownership table (tools/migrations/roster_v2_ownership.mjs): every state of the map has one holder or is wild, no grown
// realm is cut off on land, the lands whose lists this lane owns (Cold, North, Dark) have no exclave on land at all, the build is
// deterministic, and the committed file is what the script writes. The realms still short of their chapter's size are the chapters'
// open questions (docs/plans/roster_v2_build/contiguity.md) and are reported, not failed.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { build, OUT } from './roster_v2_ownership.mjs';

const v = JSON.parse(readFileSync(new URL('../../docs/world/roster/roster_v2.json', import.meta.url), 'utf8'));
const land = new Map(v.realms.filter(r => r.onMap).map(r => [r.key, r.land]));

test('roster v2 ownership: one holder per state, one body on land', () => {
  const doc = build();
  assert.equal(new Set(doc.states.map(s => s.id)).size, doc.states.length);
  for (const s of doc.states) assert.ok(s.holder, `state ${s.id} has a holder`);
  for (const s of doc.states) if (s.holder !== 'wild') assert.match(s.tag ?? '', /^[A-Z][A-Z0-9]{2}$/, `state ${s.id} (${s.holder}) has a tag`);
  for (const b of doc.multipleBodies) {
    if (['cold_lands', 'north_lands', 'dark_lands'].includes(land.get(b.key))) assert.equal(b.landExclaves.length, 0, `${b.key} is one body on land`);
    const rule = new Map(doc.states.map(s => [s.id, s.rule]));
    for (const p of b.landExclaves) assert.ok(p.every(id => rule.get(id) === 'id'), `${b.key}: a piece cut off on land is a chapter's own id choice (${p.join(', ')})`);
  }
});

test('roster v2 ownership: deterministic and matching the committed file', () => {
  const a = JSON.stringify(build()), b = JSON.stringify(build());
  assert.equal(a, b);
  assert.equal(JSON.stringify(JSON.parse(readFileSync(OUT, 'utf8'))), a);
});
