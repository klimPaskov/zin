// K180 C1 (tools/migrations/aenor_fall_c1.mjs): Aenor's fall realms behind the map as roster rows, run after the roster v2 migration as in
// the joint apply: every content row gets its tag from new_tags_draft.json, one landless entry each, kept rows unchanged, and a second run
// that changes nothing.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { migrate as migrateV2, FILES as V2 } from './roster_v2.mjs';
import { migrate, FILES, KINDS, adjective } from './aenor_fall_c1.mjs';
import { parseJsonPositions } from './json_edit.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const read = rel => readFileSync(path.join(ROOT, rel), 'utf8');
const json = rel => JSON.parse(read(rel));

// the roster and the landless table as roster_v2.mjs leaves them
const afterV2 = () => migrateV2({
  rosterText: read(V2.roster), landless: json(V2.landless),
  overlay: json('tools/content/data/world/roster_v2_overlay.json'), v2: json('docs/world/roster/roster_v2.json'),
  capitals: new Map(json('tools/content/data/world/state_assignment.json').capitals.map(c => [c.tag, c.state])),
});
const input = base => ({ rosterText: base.rosterText, landless: base.landless, content: json(FILES.content), tags: json(FILES.tags) });

test('Aenor fall C1: every fall realm of roster v2 has a content row and a tag', () => {
  const content = json(FILES.content), tags = new Map(json(FILES.tags).tags.map(t => [t.key, t.tag]));
  const behind = json('docs/world/roster/roster_v2.json').realms.filter(r => r.land === 'middle_lands' && !r.onMap && !(r.today && typeof r.today === 'object'));
  assert.deepEqual(content.rows.map(r => r.key).sort(), behind.map(r => r.key).sort());
  for (const r of content.rows) {
    assert.ok(tags.get(r.key), `${r.key}: a tag in new_tags_draft.json`);
    assert.ok(KINDS.includes(r.kind), `${r.key}: kind`);
    assert.equal(r.ruler.gender, 'male', `${r.key}: the ruler is a man (K54)`);
    assert.ok(r.release.point || r.release.placeBy, `${r.key}: a release point or its place text`);
  }
  assert.equal(content.rows.filter(r => r.rootless).length, 15); // the nine march holds and the six bought seats (K180 C1)
});

test('Aenor fall C1: after roster v2, 64 landless rows, unique tags and keys, kept rows byte for byte', () => {
  const base = afterV2();
  const r = migrate(input(base));
  assert.deepEqual(r.problems, []);
  assert.equal(r.summary.added, 64);
  const before = JSON.parse(base.rosterText).realms, after = JSON.parse(r.rosterText).realms;
  assert.equal(after.length, before.length + 64);
  assert.deepEqual(after.slice(0, before.length), before);
  // text-preserving: the old text up to the last realm row and everything after it are untouched; only rows are inserted between
  const lastEnd = parseJsonPositions(base.rosterText).members.find(m => m.key.value === 'realms').value.items.at(-1).end;
  assert.equal(r.rosterText.slice(0, lastEnd), base.rosterText.slice(0, lastEnd));
  assert.equal(r.rosterText.slice(r.rosterText.length - (base.rosterText.length - lastEnd)), base.rosterText.slice(lastEnd));
  for (const row of after.slice(before.length)) {
    assert.equal(row.population, 0, row.name);
    assert.ok(r.landless.realms[row.tag], `${row.name}: landless at the start`);
    assert.ok(row.fall && row.fall.ring >= 1 && row.fall.ring <= 9, `${row.name}: ring`);
  }
});

test('Aenor fall C1: a second run changes nothing', () => {
  const once = migrate(input(afterV2()));
  const twice = migrate({ ...input(afterV2()), rosterText: once.rosterText, landless: once.landless });
  assert.equal(twice.summary.added, 0);
  assert.equal(twice.rosterText, once.rosterText);
  assert.deepEqual(twice.landless, once.landless);
});

test('Aenor fall C1: adjectives after the roster habit', () => {
  assert.equal(adjective('Avenora'), 'Avenoran');
  assert.equal(adjective('Ardelon'), 'Ardeloni');
  assert.equal(adjective('Lorize'), 'Lorizen');
});
