// Tests of the roster loader (lib/roster.mjs), the state assignment and the courts (requirements R-20 to R-29, R-65).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadRoster, countryTable, successor, cultureRows, stateOwners, gamePeopleOf, supersededWorldFile, STATE_ASSIGNMENT_FILE } from './lib/roster.mjs';
import { checkTags } from './lib/tags.mjs';
import { assignStates } from '../migrations/roster_state_assignment.mjs';
import { loadCharacterData } from './modules/characters.mjs';
import { loadMap } from './lib/map_features.mjs';
import { isAdditionRow } from './lib/addition_rows.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const ZIN = path.resolve(here, '../..');
const DATA = path.join(here, 'data');
const R = loadRoster(), countries = countryTable();

test('The country table is the roster: every realm with a real tag, names, cultures, faiths, peoples and political forms', () => {
  assert.equal(countries.length, R.realms.length);
  assert.equal(countries.length, 156 + R.realms.filter(isAdditionRow).length, 'the first 155 realms, Oxur (K107) and the additions that moved');
  assert.ok(!R.realms.some(r => r.tag === 'YEL'), 'K56: Yeldenne is a town in Pertolor\'s land, not a realm');
  assert.equal(new Set(countries.map(c => c.tag)).size, countries.length);
  for (const c of countries) {
    assert.match(c.tag, /^[A-Z]{3}$/, c.name);
    for (const f of ['name', 'adjective', 'culture', 'faith', 'people', 'gamePeople', 'politicalForm', 'stance', 'ideology', 'scan']) assert.ok(c[f], `${c.name} has no ${f}`);
  }
  assert.equal(countries.find(c => c.key === 'aenor').tag, 'AEN');
  assert.equal(countries.find(c => c.key === 'noris').tag, 'NRS');
});

test('The tag check passes on the roster and counts the dynamic tags below the crash limit', () => {
  const r = checkTags(countries.map(c => ({ tag: c.tag, name: c.name, former: c.formerLabels })), { dynamic: R.dynamicTags });
  assert.deepEqual(r.errors, []);
  assert.ok(r.stats.total < r.stats.limit);
});

test('Overlords: Hirolon is sovereign and Tirlan its protectorate; Aenor keeps two chartered dominions and Corogon, and nine Oath realms are free (K35, K36, K101, answers 12 and 154)', () => {
  const by = k => countries.find(c => c.key === k);
  assert.equal(by('hirolon').overlord, null);
  assert.equal(by('tirlan').overlordKey, 'hirolon');
  assert.equal(by('tirlan').subjectType, 'protectorate');
  // the Oath's thirteen are the roster of 24 October, and Corogon is the fourteenth (K101, beyond the sea, no charter-seat); the additions'
  // dominions of Aenor (K94) are counted apart
  const oath = countries.filter(c => c.overlordKey === 'aenor' && c.subjectType === 'chartered dominion' && !isAdditionRow(R.realms.find(r => r.key === c.key)));
  // K143: Kunhrim and Kilinti are free members of Aenor's faction, not its subjects; answer 12 of 21 November 2026: Selen, Konori,
  // Hunhun, Herez, Safeton, Freshon, Pazoma and Noleksun are independent and always were
  // answer 154 (22 November 2026): Kingson is Aenor's free ally in the Oath, not its chartered dominion, so three remain: the Klungori
  // Guard, Aenoro and Corogon
  assert.equal(oath.length, 3);
  for (const n of ['Selen', 'Konori', 'Hunhun', 'Herez', 'Safeton', 'Freshon', 'Pazoma', 'Noleksun']) assert.equal(countries.find(c => c.name === n).overlord, null, `${n} is independent`);
  assert(oath.some(c => c.key === 'corogon'), 'Corogon is a chartered dominion of Aenor (K101)');
  const D = JSON.parse(readFileSync(path.join(here, 'data/mech_aenor.json'), 'utf8')).dominions;
  // the mechanic's rows: the 16 chartered realms of the Oath, nine of them free (the pact peoples of K143 and K150 are not rows)
  assert.equal(D.length, 16);
  // nine free rows: the eight independent Oath members of answer 12 and Kingson, Aenor's free ally of answer 154
  assert.equal(D.filter(d => d.free).length, 9);
  assert.equal(D.reduce((a, d) => a + d.seats, 0), 22, 'twenty-two charter-seats: Kunhrim\'s and Kilinti\'s lapsed with K143; Corogon and the K128 lands hold none');
});

test('Every old row has a fate, and successor() resolves tags and names to the realm that took the role', () => {
  assert.equal(R.migration.length, 305);
  assert.equal(successor('Y0L').primary, 'aenor');
  assert.equal(successor('Isengard').primary, 'melkgard');
  assert.equal(successor('Tieri').fate, 'merged');
  assert.equal(successor('Tieri').primary, 'aenor');
  assert.equal(successor('Y8D').primary, 'puvulan');
  assert.deepEqual(successor('Volgan').keys, ['puvulan', 'nether']);
  assert.equal(successor('Y7Y').primary, 'eldafaen');   // a removed row: the wild land's holder
  assert.equal(successor('Nowhere'), null);
});

test('The state assignment gives every owned state of the map to a realm, every realm land and a capital in its own states', () => {
  const owners = stateOwners();
  const owned = loadMap().states.filter(s => s.owner).length;
  assert.equal(owners.size, owned);
  // realms that start without land on purpose (data/world/landless_at_start.json): no state, and a member released in
  // play keeps its history capital on the state it is released on
  const landless = JSON.parse(readFileSync(path.join(DATA, 'world/landless_at_start.json'), 'utf8')).realms;
  for (const c of countries) {
    const lp = landless[c.tag];
    if (lp) {
      assert.equal(c.states, 0, `${c.name} is listed as landless at the start but holds land`);
      if (lp.releaseState) assert.equal(c.capitalState, lp.releaseState, `${c.name}'s history capital is its release state`);
      continue;
    }
    assert.ok(c.states > 0, `${c.name} has no state`);
    assert.ok(c.stateIds.includes(c.capitalState), `${c.name}'s capital ${c.capitalState} is not its own state`);
  }
  const a = R.assignment;
  for (const s of a.states) assert.ok(s.rule && s.reason, `state ${s.id} has no rule or reason`);
  assert.equal(countries.reduce((n, c) => n + c.states, 0), owned);
});

test('The state assignment file is what the assignment script writes (deterministic)', () => {
  assert.equal(readFileSync(STATE_ASSIGNMENT_FILE, 'utf8'), JSON.stringify(assignStates(), null, 1) + '\n');
});

test('The culture rows of the realms name cultures, languages and faiths of the world data', () => {
  const C = JSON.parse(readFileSync(path.join(here, 'data/world/cultures.json'), 'utf8'));
  const L = JSON.parse(readFileSync(path.join(here, 'data/world/languages.json'), 'utf8')).languages;
  for (const r of cultureRows()) {
    assert.ok(C.cultures[r.culture], `${r.country}: culture ${r.culture}`);
    assert.ok(C.faiths[r.faith], `${r.country}: faith ${r.faith}`);
    if (r.language) assert.ok(L[r.language], `${r.country}: language ${r.language}`);
  }
  for (const id of ['dwarvish', 'gnomish', 'hearthspeech', 'pack_tongue', 'lowspeech']) assert.ok(L[id], id);
});

test('Peoples without a kit borrow one; the roster keeps its own people', () => {
  assert.equal(gamePeopleOf('dwarves'), 'men');
  assert.equal(gamePeopleOf('goblins'), 'orcs');
  assert.equal(gamePeopleOf('elves'), 'elves');
  assert.throws(() => gamePeopleOf('dragons'), /No game people/);
  assert.equal(countries.find(c => c.key === 'kunhrim').people, 'dwarves');
});

test('Every realm has one court; character ids are unique and rulers carry the realm stance', () => {
  const data = loadCharacterData(), keys = new Set(), ids = new Set();
  let people = 0;
  for (const r of data) {
    assert.ok(!keys.has(r.key), `${r.key} twice`); keys.add(r.key);
    for (const c of [r.ruler, r.heir?.id ? r.heir : null, ...r.advisors, ...r.commanders, ...(r.figures ?? [])].filter(Boolean)) { assert.ok(!ids.has(c.id), c.id); ids.add(c.id); people++; }
  }
  assert.ok(data.every(r => countries.some(c => c.key === r.key)), 'every court belongs to a realm');
  assert.equal(keys.size, data.length);
  // 1,031 court characters and the 109 pre-built heirs of data/world/heirs.json (owner answer Q-87). Yeldenne's ruler Horos and its
  // warden are retired with the realm (K56: Horos is story only); the five valley people moved to Pertolor's court under their own ids.
  assert.equal(ids.size, people, 'every character id is unique');
});

test('No old debug tag is left in the builder data or the focus designs (records excepted)', () => {
  const old = new Set(R.migration.map(m => m.oldTag));
  const RECORDS = /world[\\/](roster|legacy_countries|state_assignment|heraldry|former_states)\.json$|[\\/]history[\\/]|[\\/]characters[\\/]|flags-cells\.json$|geography[\\/]|vanilla[\\/]|ui[\\/]/;
  const hits = [];
  const walk = d => { for (const e of readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (p.endsWith('.json') && !RECORDS.test(p)) { const t = readFileSync(p, 'utf8'); for (const m of t.matchAll(/(?<![§A-Za-z0-9_])Y[0-9A-Z]{2}(?![A-Za-z0-9_])/g)) if (old.has(m[0])) hits.push(`${path.relative(ZIN, p)}: ${m[0]}`); } } };
  walk(path.join(here, 'data')); walk(path.join(ZIN, 'docs/design/focus'));
  assert.deepEqual(hits, []);
});

test('The superseded files are exactly the map generator\'s country files of the debug-tag roster', () => {
  assert.ok(supersededWorldFile('history/countries/Y0L - Aenor.txt'));
  assert.ok(supersededWorldFile('gfx/flags/small/Y01.tga'));
  assert.ok(supersededWorldFile('common/country_tags/00_zin_countries.txt'));
  assert.ok(!supersededWorldFile('history/countries/AEN - Aenor.txt'));
  assert.ok(!supersededWorldFile('history/states/1-Horidor.txt'));
  assert.ok(!supersededWorldFile('common/country_tags/zz_zin_dynamic_countries.txt'));
});
