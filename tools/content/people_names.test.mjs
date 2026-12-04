// Men and elves sound like themselves (owner review of 5 November 2026: men's names sound elven and the reverse). The dictionaries of the
// human and elvish tongues share no word, the chart and holy layers stay inside their own people, the two peoples build their names with
// their own pattern tables, and the generated place names of each people are closer to their own tongues' inventories than to the other's
// (checks/people_texture.mjs). Run: node --test tools/content/people_names.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { cultureRows } from './lib/roster.mjs';
import { layerPlan, loadNamingData } from './lib/language_generator.mjs';
import { placeNames, resetNaming } from './modules/names.mjs';
import { rng } from './lib/core.mjs';
import { ELVISH, HUMAN, buildProfiles, sharedWords, soundsLikeItsOwn } from './checks/people_texture.mjs';
import { ELVEN_PATTERNS, HUMAN_PATTERNS } from '../migrations/people_phonology.mjs';

const data = loadNamingData();
const languages = data.languages.languages;
const profiles = buildProfiles(languages);

test('No word is shared by a human tongue and an elvish tongue', () => {
  const shared = sharedWords(languages);
  assert.deepEqual(shared.map(s => `${s.word}: ${s.human.join(',')} | ${s.elvish.join(',')}`), []);
});

test('Men and elves have their own pattern tables; the other peoples keep the default', () => {
  const def = data.languages.generator.default_patterns;
  for (const id of HUMAN) assert.deepEqual(languages[id].place_patterns, HUMAN_PATTERNS, id);
  for (const id of ELVISH) assert.deepEqual(languages[id].place_patterns, ELVEN_PATTERNS, id);
  assert.notDeepEqual(HUMAN_PATTERNS.settlement, ELVEN_PATTERNS.settlement);
  assert.notDeepEqual(HUMAN_PATTERNS.settlement, def.settlement);
  for (const id of ['orcish', 'dwarvish', 'gigantic']) assert.deepEqual(languages[id].place_patterns, def, `${id} keeps the default`);
  const weight = (table, re) => table.filter(p => re.test(p.pattern)).reduce((a, p) => a + p.weight, 0) / table.reduce((a, p) => a + p.weight, 0);
  assert(weight(HUMAN_PATTERNS.settlement, /H$/) > 0.6, 'men build mostly compounds that end in a head noun');
  assert(weight(ELVEN_PATTERNS.settlement, /S$/) > 0.8, 'elves build mostly stem-and-ending words');
});

test('The chart layer is for men and the holy layers stay inside their people', () => {
  const draws = (people, language, region, kind) => {
    const out = new Set();
    for (let i = 0; i < 40; i++) for (const l of layerPlan({ region, language, kind, people, r: rng(`layer:${people}:${language}:${kind}:${i}`) })) out.add(`${l.layer}:${l.language}`);
    return out;
  };
  for (const [language, region, people] of [['sylvan', 'Magical Lands', 'elves'], ['galic', 'Lands of the Sun', 'elves'], ['sunhot', 'Lands of the Sun', 'sun_elves']]) {
    for (const kind of ['settlement', 'river', 'mountain']) {
      const d = draws(people, language, region, kind);
      assert(![...d].some(x => x.startsWith('chart:')), `${language} ${kind}: no chart layer`);
      assert(![...d].some(x => /:(ainic|aenoran)$/.test(x)), `${language} ${kind}: no Ainic or Aenoran layer`);
    }
  }
  for (const [language, region] of [['leren', 'North Lands'], ['mirolic', 'Ember Lands'], ['coldic', 'Cold Lands'], ['aenoran', 'Middle Lands'], ['dondric', 'Dark Lands']]) {
    for (const kind of ['settlement', 'river', 'forest']) {
      const d = draws('men', language, region, kind);
      assert(![...d].some(x => /:(sylvan|galic|sunhot)$/.test(x)), `${language} ${kind}: no elvish layer`);
    }
  }
  assert(draws('men', 'leren', 'North Lands', 'settlement').has('chart:aenoran'), 'men still take the chart ending');
  assert(draws('elves', 'sylvan', 'Magical Lands', 'settlement').has('holy:galic'), 'the sanctuaries of the elves are Galic');
});

const rows = cultureRows().filter(r => r.language && ['men', 'elves', 'sun_elves'].includes(r.people));
resetNaming();
const results = new Map();
for (const r of rows) {
  const elvenTongue = ELVISH.includes(r.language);
  // Men who speak an elvish tongue (the guest-towns of the Sunhot patrons) are named like their patrons and are not measured.
  const people = r.people === 'men' ? (elvenTongue ? null : 'men') : 'elves';
  if (!people) continue;
  const rec = results.get(r.language) ?? results.set(r.language, { people, n: 0, ok: 0, names: [] }).get(r.language);
  for (const kind of ['settlement', 'city', 'state']) {
    for (const p of placeNames(r.country, kind, 3, { seed: 'texture:' })) {
      rec.n++; if (soundsLikeItsOwn(profiles, r.language, p.text)) rec.ok++; rec.names.push(p.text);
    }
  }
}
const share = people => { const l = [...results.values()].filter(r => r.people === people); return l.reduce((a, r) => a + r.ok, 0) / l.reduce((a, r) => a + r.n, 0); };

test('Place names of men are closer to their own tongue than to the elvish inventories, and the reverse', () => {
  assert(share('men') >= 0.85, `men ${share('men').toFixed(3)}`);
  assert(share('elves') >= 0.9, `elves ${share('elves').toFixed(3)}`);
  const weak = [...results].filter(([, r]) => r.ok / r.n < 0.7).map(([id, r]) => `${id} ${(r.ok / r.n).toFixed(2)}`);
  assert.deepEqual(weak, [], 'every tongue sounds like itself in at least 70% of its names');
  assert(results.size >= 14, `${results.size} tongues measured`);
});

test('Negative: names of the other people fail the measure', () => {
  const elven = [...results].filter(([id]) => ELVISH.includes(id)).flatMap(([, r]) => r.names);
  const human = [...results].filter(([id]) => !ELVISH.includes(id)).flatMap(([, r]) => r.names);
  const asMen = ['aenoran', 'leren', 'mirolic', 'coldic', 'gunwaithic'].map(id => elven.filter(n => soundsLikeItsOwn(profiles, id, n)).length / elven.length);
  const asElves = ELVISH.map(id => human.filter(n => soundsLikeItsOwn(profiles, id, n)).length / human.length);
  for (const x of [...asMen, ...asElves]) assert(x < 0.35, `planted names pass as the other people in ${x.toFixed(2)} of cases`);
});
