// The leagues on roster v2 (tools/migrations/roster_v2_diplomacy.mjs): every league member is a realm of the migrated roster, no realm is
// in two start leagues, and the rewrite changes only the member lists.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { migrate, FILE } from './roster_v2_diplomacy.mjs';
import { migrate as migrateRoster, FILES } from './roster_v2.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const read = rel => readFileSync(path.join(ROOT, rel), 'utf8');

test('roster v2 leagues: members are realms, one league each', () => {
  const v = JSON.parse(read('docs/world/roster/roster_v2.json'));
  const roster = migrateRoster({
    rosterText: read(FILES.roster), landless: JSON.parse(read(FILES.landless)),
    overlay: JSON.parse(read('tools/content/data/world/roster_v2_overlay.json')), v2: v,
    capitals: new Map(JSON.parse(read('tools/content/data/world/state_assignment.json')).capitals.map(c => [c.tag, c.state])),
  });
  const names = new Set(JSON.parse(roster.rosterText).realms.map(r => r.name));
  const before = JSON.parse(read(FILE)), after = JSON.parse(migrate(read(FILE), v));
  const seen = new Map();
  for (const f of after.factions) {
    for (const n of [f.leader, ...(Array.isArray(f.members) ? f.members : []), ...(f.alsoMembers ?? [])].filter(Boolean)) {
      assert.ok(names.has(n), `${f.key}: ${n} is a realm`);
      if (f.start) { assert.ok(!seen.has(n) || seen.get(n) === f.key, `${n} is in ${seen.get(n)} and ${f.key}`); seen.set(n, f.key); }
    }
  }
  // the Southern Dominion's leader is Nazerun, in Puvulan's place (owner answers 248 and 251)
  assert.equal(after.factions.find(f => f.key === 'southern_dominion').leader, 'Nazerun');
  // nothing but the member lists, and that one leader, changes
  const strip = d => JSON.stringify({ ...d, factions: d.factions.map(f => ({ ...f, members: Array.isArray(f.members) ? null : f.members, alsoMembers: null, ...(f.key === 'southern_dominion' ? { leader: null } : {}) })) });
  assert.equal(strip(after), strip(before));
});
