// A realm's ruler leads its ruling party. The ruler's stance comes from the realm entry of data/world/characters/<land>.json (or the
// ruler's own), and the ruling party from docs/design/countries.csv. When the two name different ideologies, the game makes the ruler
// the leader of a party that is not in power, so the realm starts without its own head of state. Answers 147 and 164 changed seven
// start governments in countries.csv only, which left the character files on the old stances; this test keeps the two in step.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { stanceIdeology } from './modules/ideologies.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

test('every realm ruler stands for the ideology its country starts under', () => {
  const table = new Map();
  for (const line of readFileSync(path.join(ROOT, 'docs/design/countries.csv'), 'utf8').split(/\r?\n/).slice(1)) {
    const [tag, , , ideology, stance] = line.split(',');
    if (tag) table.set(tag, { ideology, stance });
  }
  const dir = path.join(ROOT, 'tools/content/data/world/characters');
  const bad = [];
  for (const f of readdirSync(dir).filter(n => n.endsWith('.json')).sort()) {
    for (const realm of JSON.parse(readFileSync(path.join(dir, f), 'utf8'))) {
      const row = table.get(realm.tag);
      if (!row) continue;
      for (const c of realm.characters ?? []) {
        if (c.role !== 'ruler') continue;
        const stance = c.stance ?? realm.stance;
        if (stance && stanceIdeology[stance] !== row.ideology) bad.push(`${realm.tag} ${c.id ?? ''}: ruler ${stance} (${stanceIdeology[stance]}) under ${row.ideology}`);
      }
      if (realm.stance && stanceIdeology[realm.stance] !== row.ideology) bad.push(`${realm.tag}: realm stance ${realm.stance} (${stanceIdeology[realm.stance]}) under ${row.ideology}`);
    }
  }
  assert.deepEqual(bad, []);
});
