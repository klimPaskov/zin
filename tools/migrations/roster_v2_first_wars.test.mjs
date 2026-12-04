// The first wars on roster v2 (tools/migrations/roster_v2_first_wars.mjs): every member of a side, every AI line and opinion pair names a
// realm of the migrated roster, no realm stands on both sides, and each side begins with its leader.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { migrate, FILE } from './roster_v2_first_wars.mjs';
import { migrate as migrateRoster, FILES } from './roster_v2.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const read = rel => readFileSync(path.join(ROOT, rel), 'utf8');

test('roster v2 first wars: sides on realms of the migrated roster', () => {
  const roster = migrateRoster({
    rosterText: read(FILES.roster), landless: JSON.parse(read(FILES.landless)),
    overlay: JSON.parse(read('tools/content/data/world/roster_v2_overlay.json')), v2: JSON.parse(read('docs/world/roster/roster_v2.json')),
    capitals: new Map(JSON.parse(read('tools/content/data/world/state_assignment.json')).capitals.map(c => [c.tag, c.state])),
  });
  const names = new Set(JSON.parse(roster.rosterText).realms.map(r => r.name));
  const d = migrate(JSON.parse(read(FILE)));
  for (const w of d.wars) {
    assert.equal(w.sideA[0], w.attacker); assert.equal(w.sideB[0], w.defender);
    for (const n of [...w.sideA, ...w.sideB]) assert.ok(names.has(n), `${w.key}: ${n} is a realm`);
    assert.equal(w.sideA.filter(n => w.sideB.includes(n)).length, 0, `${w.key}: no realm on both sides`);
    for (const a of w.ai) assert.ok(names.has(a.who) && names.has(a.enemy), `${w.key}: AI line ${a.who} > ${a.enemy}`);
    for (const [a, b] of w.opinions) assert.ok(names.has(a) && names.has(b), `${w.key}: opinion ${a} / ${b}`);
  }
});
