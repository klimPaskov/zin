// The courts of the roster additions (wave W3b of docs/plans/owner_review_20261105/additions_content_plan.md), checked against the rules
// that modules/characters.mjs applies once a realm moves from roster.json `additions` into `realms`. The courts sit in
// tools/content/data/world/characters/additions/<region>.json, a folder the builder does not read (loadCharacterData reads the top folder
// only); tools/migrations/promote_additions.mjs carries each court into its region file with the row. Conventions are those of the 155
// realms' courts (docs/design/characters_part1.md and characters_part2.md): a standard court is a ruler, a named heir, three advisors and
// two commanders. The completeness test passes only when every addition has its court.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { additionRowsOf } from './lib/addition_rows.mjs';
import { loadCharacterData, loadTraitData, loadHeirData, rulerId, SLOTS, COMMANDERS } from './modules/characters.mjs';
import { stanceIdeology } from './modules/ideologies.mjs';
import { TRAITS as GENERAL_TRAITS } from './modules/vanilla_removal.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const DIR = path.join(here, 'data/world/characters/additions');
const roster = JSON.parse(readFileSync(path.join(here, 'data/world/roster.json'), 'utf8'));
// the rows that came from the additions, in `additions` while they wait and in `realms` once they have moved (lib/addition_rows.mjs)
const additions = new Map(additionRowsOf(roster).map(a => [a.key, a]));
// their courts: before the move in characters/additions/<region>.json, after it in characters/<region>.json
const pending = existsSync(DIR) ? readdirSync(DIR).filter(f => f.endsWith('.json')).sort().flatMap(f => JSON.parse(readFileSync(path.join(DIR, f), 'utf8')).map(r => ({ ...r, file: `additions/${f}`, region: path.basename(f, '.json') }))) : [];
const all = loadCharacterData();
const courts = [...all.filter(r => additions.has(r.key)).map(r => ({ ...r, file: `${r.region}.json` })), ...pending];
// what the realms' courts of the first 155 realms carry
const existing = all.filter(r => !additions.has(r.key));
const people = c => [c.ruler, c.heir?.id ? c.heir : null, ...c.advisors, ...c.commanders, ...(c.figures ?? [])].filter(Boolean);

// What the realms' courts already use is what an addition's court may use: the traits the builder defines (character_traits.json and the
// general leader traits) plus those the existing courts carry, by role; birth years and commander skill within the existing range.
const used = role => new Set(existing.flatMap(r => role === 'commander' ? r.commanders : role === 'advisor' ? r.advisors : [r.ruler, r.heir?.id ? r.heir : null].filter(Boolean)).flatMap(c => c.traits ?? []));
const LEADER = new Set([...Object.keys(loadTraitData()), ...Object.keys(GENERAL_TRAITS), ...used('ruler')]);
const ADVISOR = new Set([...Object.keys(loadTraitData()), ...Object.keys(GENERAL_TRAITS), ...used('advisor')]);
const UNIT = used('commander');
const born = existing.flatMap(people).map(c => c.born).filter(Number.isFinite);
const BORN = [Math.min(...born) - 20, Math.max(...born)];
const levels = existing.flatMap(r => r.commanders).map(c => c.skill?.level).filter(Number.isFinite);
const LEVEL = [Math.min(...levels), Math.max(...levels)];
const LIFESPAN = JSON.parse(readFileSync(path.join(here, 'data/realm_life.json'), 'utf8')).people.lifespanYears;
// The canon marks of docs/design/characters_part1.md: E established in the vault, H named by the histories, S named by a spec, tree or
// mechanic, P proposed; what a writer invents is P.
const CANON = new Set(existing.flatMap(people).map(c => c.canon).filter(Boolean));
const takenIds = new Set([...existing.flatMap(people).map(c => c.id), ...Object.values(loadHeirData().heirs ?? {}).map(h => h.id)]);

test('Every court is an addition of the roster in its own region, once, with the roster tag', () => {
  const seen = new Set();
  for (const r of courts) {
    const a = additions.get(r.key);
    assert(a, `${r.file}: ${r.key} is not a row that came from the additions`);
    assert.equal(r.tag, a.tag, `${r.key}: tag`);
    assert.equal(r.region, a.region, `${r.key}: belongs in ${a.region}.json`);
    assert.equal(r.name, a.name, `${r.key}: name`);
    assert(!seen.has(r.key), `${r.key} has two courts`); seen.add(r.key);
    assert(stanceIdeology[r.stance], `${r.key}: ${r.stance} is not an Aoaz stance`);
    assert(['standard', 'great', 'story', 'open'].includes(r.court), `${r.key}: court ${r.court}`);
  }
});

test('Every character is complete, unique and uses only what the builder knows', () => {
  const ids = new Set(), names = new Set(existing.flatMap(people).map(c => c.name));
  for (const r of courts) {
    assert.equal(r.ruler?.id, rulerId(r.tag), `${r.key}: the ruler is ${rulerId(r.tag)}`);
    if (r.court === 'standard') {
      assert(r.heir?.id, `${r.key}: a standard court names its heir`);
      assert.equal(r.advisors.length, 3, `${r.key}: three advisors`);
      assert.equal(r.commanders.length, 2, `${r.key}: two commanders`);
    }
    for (const c of people(r)) {
      assert(/^[A-Za-z0-9_]+$/.test(c.id), `${c.id}: id`);
      assert(!ids.has(c.id) && !takenIds.has(c.id), `${c.id} is given twice`); ids.add(c.id);
      assert(c.name && c.given && !names.has(c.name), `${c.id}: a name of its own (${c.name})`); names.add(c.name);
      // `none`: a being without sex (13 of the realms' characters). K54 keeps women rare; the review records each one's ground.
      assert(['male', 'female', 'none'].includes(c.gender), `${c.id}: gender`);
      assert(c.people, `${c.id}: people`);
      // A birth year only where data/realm_life.json gives the people a life span (the ruler's vigour reads it); no year is a placeholder.
      if (c.born !== undefined) {
        assert(LIFESPAN[c.people], `${c.id}: born given, but the ${c.people} have no life span in realm_life.json (K18: no being's age is stated)`);
        assert(Number.isInteger(c.born) && c.born >= BORN[0] && c.born <= BORN[1], `${c.id}: born ${c.born} outside ${BORN}`);
      }
      assert(CANON.has(c.canon), `${c.id}: canon ${c.canon}`);
    }
    const ru = r.ruler;
    assert(ru.bio && ru.bio.length > 120, `${ru.id}: a biography`);
    assert(ru.title?.native && ru.title?.english, `${ru.id}: native and English title`);
    assert(ru.portrait?.appearance && ru.portrait?.dress && ru.portrait?.colours, `${ru.id}: portrait appearance, dress and colours`);
    for (const t of ru.traits ?? []) assert(LEADER.has(t), `${ru.id}: trait ${t} is not defined`);
    if (r.heir?.id) assert(r.heir.office && r.heir.succession && r.heir.role, `${r.heir.id}: office, succession and role`);
    for (const c of r.advisors) {
      assert(SLOTS.has(c.slot), `${c.id}: slot ${c.slot}`);
      assert(c.office && c.role && c.portrait, `${c.id}: office, role and portrait`);
      for (const t of c.traits ?? []) assert(ADVISOR.has(t), `${c.id}: trait ${t} is not defined`);
    }
    for (const c of r.commanders) {
      assert(COMMANDERS.has(c.type), `${c.id}: type ${c.type}`);
      assert(c.office && c.role && c.portrait, `${c.id}: office, role and portrait`);
      const s = c.skill ?? {}, keys = c.type === 'navy_leader' ? ['level', 'attack', 'defense', 'maneuvering', 'coordination'] : ['level', 'attack', 'defense', 'planning', 'logistics'];
      for (const k of keys) assert(Number.isInteger(s[k]) && s[k] > 0, `${c.id}: skill ${k}`);
      assert(s.level >= LEVEL[0] && s.level <= LEVEL[1], `${c.id}: level ${s.level} outside ${LEVEL}`);
      for (const t of c.traits ?? []) assert(UNIT.has(t), `${c.id}: unit trait ${t} is not one the realms' commanders use`);
    }
  }
});

test('Every addition of the roster has its court', () => {
  const have = new Set(courts.map(r => r.key));
  const missing = [...additions.keys()].filter(k => !have.has(k));
  assert.deepEqual(missing, [], `${missing.length} additions have no court yet`);
});
