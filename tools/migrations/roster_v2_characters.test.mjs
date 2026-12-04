// Roster v2 T3 (tools/migrations/roster_v2_characters.mjs), run as the joint apply runs it: after roster_v2.mjs and aenor_fall_c1.mjs.
// Every realm of the roster has exactly one court with its tag, every ruler a biography and an Aoaz stance, ids are unique, the courts of
// the ending realms leave, a court the migration does not touch keeps its bytes, the fall realms bring their heirs and their courts, and a
// second run changes nothing.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { migrate as migrateV2, FILES as V2 } from './roster_v2.mjs';
import { migrate as migrateC1, FILES as C1 } from './aenor_fall_c1.mjs';
import { migrate, loadInput, personOf, rulerNameOf, stanceFor, RULERLESS, rosterRulerSource, KEEP_RULER, figureSource } from './roster_v2_characters.mjs';
import { readdirSync } from 'node:fs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const read = rel => readFileSync(path.join(ROOT, rel), 'utf8');
const json = rel => JSON.parse(read(rel));

const chainRoster = () => {
  const a = migrateV2({ rosterText: read(V2.roster), landless: json(V2.landless), overlay: json('tools/content/data/world/roster_v2_overlay.json'),
    v2: json('docs/world/roster/roster_v2.json'), capitals: new Map(json('tools/content/data/world/state_assignment.json').capitals.map(c => [c.tag, c.state])) });
  const b = migrateC1({ rosterText: a.rosterText, landless: a.landless, content: json(C1.content), tags: json(C1.tags) });
  return JSON.parse(b.rosterText);
};
const roster = chainRoster();
const once = migrate(loadInput(roster));
// the only problem the joint apply may carry: new realms whose land's roster_v2_courts file has not given them advisors and commanders yet
const blocking = p => !p.includes('no advisors and commanders yet');

test('T3: every realm of the roster has one court, with its tag, a ruler with a biography and an Aoaz stance', () => {
  assert.deepEqual(once.problems.filter(blocking), []);
  const all = Object.values(once.files).flatMap(t => JSON.parse(t));
  assert.equal(all.length, roster.realms.length);
  const byKey = new Map(all.map(r => [r.key, r]));
  for (const r of roster.realms) assert.equal(byKey.get(r.key)?.tag, r.tag, r.name);
});

test('T3: the fall realms bring their rulers, heirs and courts', () => {
  const all = new Map(Object.values(once.files).flatMap(t => JSON.parse(t)).map(r => [r.key, r]));
  const content = json(C1.content).rows;
  for (const c of content) {
    const court = all.get(c.key.replace(/_behind$/, ''));
    assert.ok(court, c.name);
    assert.equal(court.ruler.given, c.ruler.given, c.name);
    assert.ok(court.heir?.id, `${c.name}: an heir`);
    assert.ok(court.advisors.length >= 1 && court.commanders.length >= 1, `${c.name}: a court`);
  }
  assert.equal(all.get('merandor').advisors.length, 3);
  assert.equal(all.get('avenora').commanders.length, 2);
});

test('T3: a court the migration does not touch keeps its bytes', () => {
  // Aenor's court is neither renamed, re-ruled nor restanced by roster v2
  const before = read('tools/content/data/world/characters/middle_lands.json');
  const after = once.files['middle_lands.json'];
  const start = before.indexOf('"key": "aenor"'), end = before.indexOf('"key":', start + 10);
  assert.ok(after.includes(before.slice(start, end)));
});

test('T3: a second run changes nothing', () => {
  const input = loadInput(roster);
  const twice = migrate({ ...input, files: once.files });
  assert.equal(twice.summary.added, 0);
  assert.equal(twice.summary.dropped, 0);
  for (const [f, t] of Object.entries(once.files)) assert.equal(twice.files[f], t, f);
});

test('T3: names, titles and stances read from the chapters', () => {
  assert.deepEqual(personOf('First Councillor Nerin Salvar'), { given: 'Nerin', title: 'First Councillor' });
  assert.deepEqual(personOf('Marcher-Lord Heziel'), { given: 'Heziel', title: 'Marcher-Lord' });
  assert.equal(personOf('the Eldest Watcher, a title').given, null);
  assert.equal(rulerNameOf('none; the game shows the title "the Drowned Speaker"'), 'The Drowned Speaker');
  assert.equal(stanceFor({ people: 'orcs', politicalForm: 'lordship' }), 'zin_wild_tribes');
  assert.equal(stanceFor({ people: 'men', politicalForm: 'theocracy' }), 'zin_temple_sanctuary');
  assert.equal(stanceFor({ fall: { kind: 'march_hold' } }), 'zin_crown_warlord');
});

test('T3: every new ruler carries two or three leader traits the mod already has', () => {
  const defined = new Set(Object.keys(json('tools/content/data/world/character_traits.json').traits));
  const dir = 'tools/content/data/world/characters';
  for (const f of readdirSync(path.join(ROOT, dir)).filter(f => f.endsWith('.json'))) for (const r of json(`${dir}/${f}`)) for (const x of r.ruler?.traits ?? []) defined.add(x);
  const before = new Set(readdirSync(path.join(ROOT, dir)).filter(f => f.endsWith('.json')).flatMap(f => json(`${dir}/${f}`).map(r => r.key)));
  const added = Object.values(once.files).flatMap(t => JSON.parse(t)).filter(r => !before.has(r.key));
  assert.equal(added.length, 212); // 205, Mp'E and Mp'Eadomar (e6001e3bc), Perloja and Geelon (30a84a6ea), answer 268; the Bloodsap Wood, answer 299; Seyrun and the Unrelieved, answer 398
  for (const r of added) {
    assert.ok(r.ruler.traits.length >= 2 && r.ruler.traits.length <= 3, `${r.key}: ${r.ruler.traits.length} traits`);
    for (const x of r.ruler.traits) assert.ok(defined.has(x), `${r.key}: the trait ${x} exists`);
  }
});

test('T3: a continued realm\'s new ruler (art_owed 2a) takes traits of his own, from his lore', () => {
  const defined = new Set(Object.keys(json('tools/content/data/world/character_traits.json').traits));
  const dir = 'tools/content/data/world/characters';
  for (const f of readdirSync(path.join(ROOT, dir)).filter(f => f.endsWith('.json'))) for (const r of json(`${dir}/${f}`)) for (const x of r.ruler?.traits ?? []) defined.add(x);
  const replaced = Object.values(once.files).flatMap(t => JSON.parse(t)).filter(r => Array.isArray(r.ruler?.formerTraits));
  assert.equal(replaced.length, once.summary.newRuler);
  for (const r of replaced) {
    assert.ok(r.ruler.traits.length >= 2 && r.ruler.traits.length <= 3, `${r.key}: ${r.ruler.traits.length} traits`);
    for (const x of r.ruler.traits) assert.ok(defined.has(x), `${r.key}: the trait ${x} exists`);
  }
});

test('T3: the dynastic new realms take their pre-built heirs, the rulerless ones a title for their governing power', () => {
  const heirs = json('tools/content/data/world/roster_v2_heirs.json');
  const all = new Map(Object.values(once.files).flatMap(t => JSON.parse(t)).map(r => [r.key, r]));
  for (const [key, h] of Object.entries(heirs.heirs)) assert.equal(all.get(key)?.heir?.id, h.id, key);
  for (const key of Object.keys(heirs.none)) assert.ok(!all.get(key)?.heir?.id, `${key}: no heir (${heirs.none[key]})`);
  for (const [key, t] of Object.entries(RULERLESS)) assert.equal(all.get(key)?.ruler.name, t.name, key);
});

test('T3: the returners whose people the owner\'s rules replaced take the courts of the people they have now', () => {
  const returning = json('docs/world/roster/returning.json').realms.filter(r => r.group === 'rules on peoples' && r.onMap);
  const tags = new Set([...returning.map(r => r.tag), 'ZHA']);
  const dir = 'tools/content/data/world/characters';
  const before = new Map(readdirSync(path.join(ROOT, dir)).filter(f => f.endsWith('.json')).flatMap(f => json(`${dir}/${f}`)).map(r => [r.tag, r]));
  const courts = Object.assign({}, ...readdirSync(path.join(ROOT, 'tools/content/data/world/roster_v2_courts')).filter(f => f.endsWith('.json'))
    .map(f => json(`tools/content/data/world/roster_v2_courts/${f}`).realms));
  const v2Key = new Map(json('docs/world/roster/roster_v2.json').realms.filter(r => r.today && typeof r.today === 'object').map(r => [r.today.tag, r.key]));
  const after = Object.values(once.files).flatMap(t => JSON.parse(t)).filter(r => tags.has(r.tag));
  assert.equal(after.length, once.summary.peopleReplaced);
  assert.ok(after.length >= 50);
  for (const r of after) {
    const entry = courts[r.key] ?? courts[v2Key.get(r.tag)];
    assert.ok(entry?.ruler, `${r.key}: a court entry with its ruler`);
    assert.equal(r.peopleReplaced, true, r.key);
    assert.equal(r.ruler.people, entry.people, `${r.key}: the ruler is of the people now`);
    assert.equal(r.ruler.bio, entry.ruler.bio, r.key);
    const old = before.get(r.tag);
    const oldIds = new Set([...(old?.advisors ?? []), ...(old?.commanders ?? [])].map(c => c.id));
    for (const c of [...r.advisors, ...r.commanders]) assert.ok(!oldIds.has(c.id), `${r.key}: ${c.id} belongs to the barred people's court`);
  }
});

test('T3: the fall realms\' rulers, heirs and courtiers name the fixed portrait sources the assets lead draws to', () => {
  const c1 = json('tools/content/data/world/aenor_fall_c1.json').rows;
  const keyOf = new Map(c1.map(r => [r.key.replace(/_behind$/, ''), r.key]));
  // the queue also carries courtiers of standing courts the run draws with the fall (Aenor's Hadrel, 68210d5a5); only the fall realms' entries are T3's
  const queue = new Map(json('docs/plans/assets_bulk/men_pools/aenor_fall_queue.json').entries.filter(e => keyOf.has(e.realmKey) || [...keyOf.values()].includes(e.realmKey)).map(e => [e.id, e.source]));
  const fall = Object.values(once.files).flatMap(t => JSON.parse(t)).filter(r => keyOf.has(r.key));
  assert.equal(fall.length, c1.length);
  const named = new Map();
  for (const r of fall) {
    const k = keyOf.get(r.key);
    named.set(`ruler_${k}`, r.ruler.portraitSource);
    if (r.heir) named.set(`heir_${k}`, r.heir.portraitSource);
    for (const c of [...r.advisors, ...r.commanders]) named.set(c.id, c.portraitSource);
  }
  assert.equal(named.size, queue.size);
  for (const [id, source] of queue) assert.equal(named.get(id), source, id);
});

test('T3: every other ruler owed a portrait names its roster v2 source, the path pending_art.py gives the new realms', () => {
  const dir = 'tools/content/data/world/characters';
  const before = new Set(readdirSync(path.join(ROOT, dir)).filter(f => f.endsWith('.json')).flatMap(f => json(`${dir}/${f}`).map(r => r.key)));
  const fallKeys = new Set(json('tools/content/data/world/aenor_fall_c1.json').rows.map(r => r.key.replace(/_behind$/, '')));
  const pending = new Map(json('docs/plans/world_build/pending_art.json').realms.filter(r => r.ruler).map(r => [r.tag, r.ruler.source]));
  const all = Object.values(once.files).flatMap(t => JSON.parse(t));
  const owed = all.filter(r => !fallKeys.has(r.key) && (!before.has(r.key) || r.peopleReplaced || Array.isArray(r.ruler?.formerTraits)));
  assert.ok(owed.length >= 200, `${owed.length} rulers owed`);
  for (const r of owed) {
    assert.equal(r.ruler.portraitSource, rosterRulerSource(r.tag), r.key);
    if (pending.has(r.tag)) assert.equal(r.ruler.portraitSource, pending.get(r.tag), `${r.key}: the pending piece's path`);
  }
  const sources = all.map(r => r.ruler?.portraitSource).filter(Boolean);
  assert.equal(new Set(sources).size, sources.length, 'no two rulers share a portrait source');
});

test("T3: a kept ruler stays, and the chapter's new man joins his court under his own id (answer 390: Aurevan and Abbot Corlen)", () => {
  const courts = Object.values(once.files).flatMap(t => JSON.parse(t));
  for (const [tag, keep] of Object.entries(KEEP_RULER)) {
    const r = courts.find(c => c.tag === tag), before = Object.values(loadInput(roster).files).flatMap(t => JSON.parse(t)).find(c => c.tag === tag);
    assert.deepEqual(r.ruler, before.ruler, `${tag}: the ruler is untouched`);
    const f = (r.figures ?? []).filter(x => x.id === keep.id);
    assert.equal(f.length, 1, `${tag}: one figure ${keep.id}`);
    assert.equal(f[0].portraitSource, figureSource(keep.id));
    assert.ok(f[0].name && f[0].given, `${tag}: the figure has a name`);
  }
  const ids = courts.flatMap(c => [c.ruler, c.heir, ...(c.advisors ?? []), ...(c.commanders ?? []), ...(c.figures ?? [])]).filter(x => x?.id).map(x => x.id);
  assert.equal(new Set(ids).size, ids.length);
});
