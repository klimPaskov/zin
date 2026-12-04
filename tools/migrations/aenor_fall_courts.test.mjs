// K180 C1: the courts of Aenor's fall realms (tools/content/data/world/aenor_fall_courts.json), read by the characters migration beside
// roster_v2_courts/<land>.json. Every fall realm of aenor_fall_c1.json has a court; every person has the fields of today's characters
// records, a known slot or type, traits already used in characters/*.json, a man's gender (K54) and an id unique across all courts; a court
// smaller than the standard 3 + 2 says why.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { COURT } from './roster_v2_courts.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const json = rel => JSON.parse(readFileSync(path.join(ROOT, rel), 'utf8'));
const W = 'tools/content/data/world';
const courts = json(`${W}/aenor_fall_courts.json`);
const content = json(`${W}/aenor_fall_c1.json`);
const COMMON = ['id', 'name', 'given', 'office', 'gender', 'people', 'born', 'traits', 'role', 'portrait', 'canon'];
const SLOTS = new Set(['political_advisor', 'theorist', 'high_command', 'army_chief', 'navy_chief']);
const TYPES = new Set(['field_marshal', 'corps_commander', 'navy_leader']);

const characters = readdirSync(path.join(ROOT, W, 'characters')).filter(f => f.endsWith('.json')).flatMap(f => json(`${W}/characters/${f}`));
const knownAdvisorTraits = new Set(characters.flatMap(r => (r.advisors ?? []).flatMap(a => a.traits ?? [])));
const knownCommanderTraits = new Set(characters.flatMap(r => (r.commanders ?? []).flatMap(c => c.traits ?? [])));
const takenIds = new Set(characters.flatMap(r => [r.ruler, r.heir, ...(r.advisors ?? []), ...(r.commanders ?? []), ...(r.figures ?? [])].filter(Boolean).map(c => c.id)));
for (const f of readdirSync(path.join(ROOT, W, 'roster_v2_courts')).filter(f => f.endsWith('.json')))
  for (const c of Object.values(json(`${W}/roster_v2_courts/${f}`).realms ?? {})) for (const p of [...(c.advisors ?? []), ...(c.commanders ?? [])]) takenIds.add(p.id);

test('Aenor fall courts: one court for every fall realm, and only for them', () => {
  const keys = content.rows.map(r => r.key.replace(/_behind$/, '')).sort();
  assert.deepEqual(Object.keys(courts.realms).sort(), keys);
});

test('Aenor fall courts: every person is a complete, unique record of a known office', () => {
  const seen = new Set();
  for (const [key, court] of Object.entries(courts.realms)) {
    const full = court.advisors.length >= COURT.advisors && court.commanders.length >= COURT.commanders;
    if (!full) assert.ok(court.note, `${key}: a smaller court says why`);
    for (const [part, list] of [['advisors', court.advisors], ['commanders', court.commanders]]) for (const p of list) {
      for (const f of COMMON) assert.ok(p[f] != null && p[f] !== '', `${key} ${p.id}: ${f}`);
      assert.ok(p.id.startsWith(`zin_${key}_`), `${p.id}: starts zin_${key}_`);
      assert.ok(!takenIds.has(p.id) && !seen.has(p.id), `${p.id}: unique`);
      seen.add(p.id);
      assert.equal(p.gender, 'male', `${p.id}: a man (K54)`);
      assert.ok(!/chancellor/i.test(p.name + p.office), `${p.id}: "Chancellor" is a banned word`);
      if (part === 'advisors') {
        assert.ok(SLOTS.has(p.slot), `${p.id}: slot ${p.slot}`);
        for (const t of p.traits) assert.ok(knownAdvisorTraits.has(t), `${p.id}: trait ${t} is one the characters already use`);
      } else {
        assert.ok(TYPES.has(p.type), `${p.id}: type ${p.type}`);
        assert.equal(typeof p.skill?.level, 'number', `${p.id}: skill level`);
        for (const t of p.traits) assert.ok(knownCommanderTraits.has(t), `${p.id}: trait ${t} is one the characters already use`);
      }
    }
  }
  assert.equal(seen.size, 134);
});

test('Aenor fall courts: the revived old crowns have full courts', () => {
  for (const key of ['merandor', 'avenora']) {
    assert.ok(courts.realms[key].advisors.length >= COURT.advisors, key);
    assert.ok(courts.realms[key].commanders.length >= COURT.commanders, key);
  }
});
