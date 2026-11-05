// People phonology: men and elves stop sharing words (owner review of 5 November 2026: "men's names sound elven and the reverse").
//
// What it changes in tools/content/data/world/languages.json, deterministically and only where the data breaks the rule:
//   1. No word of an elvish tongue (Sylvan, Galic, Sunhot) is also a word of a human tongue. A word is an element form or bound stem, a
//      place suffix, a personal stem or ending, a house stem or suffix, or an epithet.
//        a. An elvish bound stem that men use as a whole word (bar, dol, nes) keeps the first vowel of the word's tail (sylvan bara+nael):
//           the elvish tongues compound in open syllables, which is how they flow and what keeps them apart from the clipped human stems.
//        b. Every word that is still shared has one owner. A word with an elvish shape (a vowel pair, th, wen, iel and the like) stays with
//           the elves and the human tongues harden it; any other word stays with men and the elvish tongues soften it. A few words have
//           their owner set by hand (OWNER) and many have their new spelling set by hand (MEN_SPELLING, ELF_SPELLING); the rest take the
//           first free spelling of hardCandidates() or softCandidates().
//      A changed element is marked `irregular`, so the relatedness check no longer expects the family's sound laws to give it.
//   2. The settlement, region, river, lake, sea, mountain and site pattern tables are no longer the one default table of the generator.
//      Human tongues build mostly compounds that end in a head noun (Grey Ford, Stonehold); the elvish tongues build mostly flowing
//      stem-and-ending words (Aranatham). Every other people keeps the default table.
//   3. Every sample name is built again from its recipe, with the changed words.
//
//   node tools/migrations/people_phonology.mjs            dry run: prints the plan, writes nothing
//   node tools/migrations/people_phonology.mjs --apply    writes languages.json (a second run changes nothing)
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const FILE = path.join(here, '../content/data/world/languages.json');

export const HUMAN_TONGUES = Object.freeze(['aenoran', 'ainic', 'leren', 'dondric', 'mirolic', 'grave_rite', 'coldic', 'gunwaithic', 'tritonic', 'noric', 'stabilic', 'alerhic', 'orran', 'yonic']);
export const ELVISH_TONGUES = Object.freeze(['sylvan', 'galic', 'sunhot']);

// ------------------------------------------------------------------------------------------------ pattern tables
const p = (pattern, weight) => ({ pattern, weight });
export const HUMAN_PATTERNS = Object.freeze({
  settlement: [p('Q H', 26), p('F H', 20), p('A H', 8), p('M H', 7), p('N H', 4), p('R H', 4), p('Q F H', 4), p('E S', 8), p('F S', 12), p('Q F S', 3), p('F F S', 2)],
  region: [p('Q L', 22), p('F L', 18), p('L S', 14), p('F S', 14), p('N L', 10), p('E S', 8), p('Q F S', 6), p('A L', 8)],
  river: [p('Q W', 26), p('F W', 18), p('E S', 26), p('N W', 8), p('A W', 8), p('M W', 8), p('R W', 6)],
  lake: [p('Q W', 30), p('N W', 16), p('F W', 18), p('E S', 18), p('A W', 8), p('R W', 8)],
  sea: [p('Q W', 32), p('N W', 20), p('F W', 20), p('E S', 18)],
  mountain: [p('Q L', 30), p('A L', 12), p('R L', 12), p('F L', 18), p('E S', 16), p('M L', 12)],
  site: [p('Q H', 36), p('F H', 26), p('S H', 28), p('E S', 10)],
});
export const ELVEN_PATTERNS = Object.freeze({
  settlement: [p('F S', 30), p('Q F S', 16), p('F F S', 14), p('E S', 16), p('A S', 6), p('M S', 4), p('N S', 4), p('Q H', 4), p('F H', 4), p('R S', 2)],
  region: [p('F S', 36), p('Q F S', 14), p('L S', 14), p('F L', 12), p('Q L', 12), p('E S', 12)],
  river: [p('Q W', 26), p('F W', 20), p('E S', 28), p('N W', 8), p('A W', 8), p('M W', 10)],
  lake: [p('Q W', 28), p('N W', 14), p('F W', 20), p('E S', 22), p('A W', 8), p('R W', 8)],
  sea: [p('Q W', 28), p('N W', 18), p('F W', 22), p('E S', 22)],
  mountain: [p('Q L', 28), p('A L', 10), p('R L', 10), p('F L', 20), p('E S', 24), p('M L', 8)],
  site: [p('F S', 36), p('Q F S', 24), p('E S', 20), p('S H', 10), p('Q H', 10)],
});

// -------------------------------------------------------------------------------------------------- word shapes
// A word with an elvish shape: a vowel pair, th, a w or y glide, an ng or a typical elvish ending.
const ELVISH_SHAPE = /ae|ai|ia|ie|ea|ei|eo|iu|ue|th|wen|ng|ya|yu|iel|ien|ion|ian|eth|ith|ael|ail|aur|ene|ane/;
// Words whose owner the shape does not tell: a is every tongue's plain ending, ia the classic country ending of men, ith and ai belong to
// Gunwaithic and Tritonic, lor is the Ainic bright; tor and mara are the elder stone and great of the elvish tongues.
const OWNER = Object.freeze({ a: 'men', e: 'men', i: 'men', ia: 'men', ith: 'men', ai: 'men', lor: 'men', tor: 'elves', mara: 'elves', ang: 'elves', nael: 'elves', vael: 'elves', ael: 'elves', dola: 'elves' });
// New spellings, by hand. A string serves every tongue; an object names the tongues it serves (others take the first free spelling).
const MEN_SPELLING = Object.freeze({
  ae: 'ek', ael: 'olt', ail: 'alb', aran: 'kuan', dola: 'dolm', dunia: 'dunar', ene: 'enn', ela: 'ena', ian: 'ard', ilo: 'ilko', kora: 'koro',
  lia: 'lion', lyr: 'lorn', nael: 'nolk', vael: 'verd', wen: 'wend', ya: 'yan', mara: 'marn', ang: 'ung', eth: { ainic: 'est', gunwaithic: 'ech' },
});
const ELF_SPELLING = Object.freeze({
  ai: 'aila', and: 'anda', dor: { sylvan: 'dorn', galic: 'dorien', sunhot: 'dorang' }, ia: { sylvan: 'iana', galic: 'iano', sunhot: 'iya' }, in: 'ina', lor: { sylvan: 'lora', galic: 'lora' },
  a: { sylvan: 'ae', sunhot: 'aya' }, e: 'ei', i: 'ili', an: 'ean', ar: 'aer', el: 'eli', hel: 'heli', her: 'hera', gal: 'gali', lis: 'lisi', mir: 'miri', nes: 'nesi', orn: 'orne', ost: 'osto',
  oth: 'othien', ran: 'rani', rus: 'rusi', rut: 'ruto', sal: 'sali', sen: 'seni', sir: 'sira', sul: 'sulo', ven: 'veno', sar: 'sari', ith: 'ithil',
});
const spellingFor = (table, word, tongue) => { const s = table[word]; return typeof s === 'string' ? s : s?.[tongue] ?? null; };

const MARKERS = { tz: ['orran'], zg: ['orcish'], mh: ['yetic'], azel: ['infernal'], vath: ['infernal'], q: ['noric', 'grave_rite'], x: ['grave_rite', 'goblin'], iel: ['sylvan', 'galic'], ien: ['galic'], wyn: ['gunwaithic'], vik: ['leren'], gard: ['coldic'], eya: ['galic'] };
const hash = text => { let h = 2166136261; for (const ch of text) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const isVowel = ch => 'aeiouy'.includes(ch);
const carriesMarker = (word, tongue) => Object.entries(MARKERS).some(([m, owners]) => word.includes(m) && !owners.includes(tongue));
const rotate = (list, seed) => { const s = hash(seed) % list.length; return list.map((_, i) => list[(i + s) % list.length]); };

const HARD_CODAS = ['k', 'rn', 'd', 'rk', 'nd', 'lt', 'sk', 'g', 'rd', 'ld', 'st', 'rg'];
const HARD_SUBS = [[/iel/g, 'el'], [/ien/g, 'en'], [/ion/g, 'on'], [/ian/g, 'an'], [/ae/g, 'a'], [/ai/g, 'a'], [/ei/g, 'e'], [/ia/g, 'a'], [/ie/g, 'e'], [/ea/g, 'e'], [/eo/g, 'o'], [/au/g, 'o'], [/ou/g, 'o'], [/th/g, 't'], [/ng$/g, 'nk']];
// The harder spellings of a word, best first: single vowels, then a closing consonant, then another vowel.
function hardCandidates(word, tongue) {
  let base = word;
  for (const [re, to] of HARD_SUBS) base = base.replace(re, to);
  const shifted = base.replace(/[aeiouy]/, v => ({ a: 'o', e: 'a', i: 'u', o: 'u', u: 'o', y: 'i' })[v]);
  const out = [];
  for (const prefix of ['', 'g', 'd', 'k', 'br', 'dr', 'gr', 'st']) {
    for (const b of [base, shifted]) {
      const w = prefix && isVowel(b[0]) ? prefix + b : prefix ? '' : b;
      if (!w) continue;
      if (w !== word) out.push(w);
      if (isVowel(w.at(-1))) for (const c of rotate(HARD_CODAS, `${tongue}:${word}`)) out.push(w + c);
      else for (const c of rotate(['k', 'd', 'g', 'rn', 'st', 'rk'], `${tongue}:${word}`)) out.push(w + c);
    }
  }
  return out;
}
const SOFT_TAILS = { sylvan: ['a', 'ia', 'ae', 'e'], galic: ['o', 'io', 'ia', 'e'], sunhot: ['i', 'a', 'ya', 'e'] };
const SOFT_VOWELS = {
  sylvan: { a: 'ae', e: 'ie', i: 'ia', o: 'ea', u: 'ia', y: 'ya' },
  galic: { a: 'ea', e: 'ie', i: 'ia', o: 'io', u: 'iu', y: 'ia' },
  sunhot: { a: 'ia', e: 'ie', i: 'ia', o: 'io', u: 'ya', y: 'ya' },
};
// What each elvish tongue's own sound laws rule out: Sunhot has no th, ae or k, Galic no th, ae, y or initial h.
const NOT_IN = { sunhot: /th|ae|k|^w/, galic: /th|ae|y|^h/ };
// The softer spellings of a word, best first: an open syllable of the tongue, then a vowel pair, then a liquid ending.
function softCandidates(word, tongue) {
  const out = [];
  for (const t of SOFT_TAILS[tongue] ?? ['a', 'e']) out.push(isVowel(word.at(-1)) ? word.slice(0, -1) + t : word + t);
  const pair = word.replace(/[aeiouy]/, v => (SOFT_VOWELS[tongue] ?? SOFT_VOWELS.sylvan)[v]);
  if (pair !== word) out.push(pair);
  for (const c of rotate(['l', 'r', 'n', 'v', 'th'], `${tongue}:${word}`)) out.push((isVowel(word.at(-1)) ? word : word.replace(/[^aeiouy]+$/, '')) + c, pair + c);
  return out;
}

// -------------------------------------------------------------------------------------------------- word slots
// Every word of a language as a mutable slot: { cat, tongue, get(), set(value) }.
function slotsOf(lang) {
  const out = [], tongue = lang.id;
  const add = (cat, get, set) => out.push({ cat, tongue, get, set });
  for (const e of Object.values(lang.elements)) {
    add('element-form', () => e.form, v => { e.form = v; });
    if (e.bound && e.bound !== e.form) add('element-bound', () => e.bound, v => { e.bound = v; });
  }
  for (const [kind, list] of Object.entries(lang.suffixes ?? {})) list.forEach(s => add(`suffix:${kind}`, () => s.form, v => { s.form = v; }));
  for (const sex of ['male', 'female']) for (const part of ['stems', 'endings']) lang.person[sex][part].forEach((_, i, arr) => add(`${sex}-${part}`, () => arr[i], v => { arr[i] = v; }));
  for (const part of ['stems', 'suffixes']) (lang.person.house?.[part] ?? []).forEach((_, i, arr) => add(`house-${part}`, () => arr[i], v => { arr[i] = v; }));
  (lang.person.epithets ?? []).forEach(pair => add('epithet', () => pair[0], v => { pair[0] = v; }));
  (lang.person.patronymic?.forms ?? []).forEach((_, i, arr) => add('patronymic', () => arr[i], v => { arr[i] = v; }));
  return out;
}
const wordSet = (L, ids) => { const set = new Set(); for (const id of ids) for (const s of slotsOf(L[id])) set.add(s.get()); return set; };
const ownWords = lang => new Set(slotsOf(lang).map(s => s.get()));

// -------------------------------------------------------------------------------------------------- the migration
// Changes `data` in place and returns what it did: { shared, changes: [{ tongue, cat, key?, from, to }], left: words still shared }.
export function migratePhonology(data) {
  const L = data.languages, changes = [];
  const record = (tongue, cat, from, to, key = undefined) => changes.push({ tongue, cat, key, from, to });

  // 1a. Open the bound stems of the elvish tongues.
  const ownerOf = w => OWNER[w] ?? (ELVISH_SHAPE.test(w) ? 'elves' : 'men');
  const men0 = wordSet(L, HUMAN_TONGUES);
  for (const id of ELVISH_TONGUES) {
    for (const [key, e] of Object.entries(L[id].elements)) {
      if (e.bound === undefined || e.bound === e.form || !e.form.startsWith(e.bound) || !men0.has(e.bound)) continue;
      const vowel = e.form.slice(e.bound.length).match(/^[aeiouy]/)?.[0];
      const opened = vowel ? e.bound + vowel : null;
      if (!opened || (men0.has(opened) && ownerOf(opened) !== 'elves')) continue;
      record(id, 'element-bound', e.bound, opened, key);
      e.bound = opened;
    }
  }

  // 1b. The words that are still shared.
  let men = wordSet(L, HUMAN_TONGUES), elves = wordSet(L, ELVISH_TONGUES);
  const shared = [...men].filter(w => elves.has(w)).sort();
  const newMen = new Set(), newElves = new Set();
  const cache = new Map();
  const respell = (slot, word, side) => {
    const key = `${slot.tongue}:${slot.cat.replace(/^(male|female)-/, '').split(':')[0]}:${word}`;
    if (cache.has(key)) return cache.get(key);
    // A new word of one side may not be a word of the other side, nor a new word of it.
    const other = side === 'men' ? elves : men;
    const ok = c => c.length >= 2 && c !== word && !other.has(c) && !(side === 'men' ? newElves : newMen).has(c) && !carriesMarker(c, slot.tongue) && !NOT_IN[slot.tongue]?.test(c) && !/(.)\1\1/.test(c);
    const fixed = spellingFor(side === 'men' ? MEN_SPELLING : ELF_SPELLING, word, slot.tongue);
    const pick = fixed && ok(fixed) ? fixed : (side === 'men' ? hardCandidates(word, slot.tongue) : softCandidates(word, slot.tongue)).find(c => c.length <= word.length + 4 && ok(c));
    if (!pick) throw new Error(`No respelling of "${word}" in ${slot.tongue}`);
    (side === 'men' ? newMen : newElves).add(pick);
    cache.set(key, pick);
    return pick;
  };
  const clashes = (w, side) => shared.includes(w) && ownerOf(w) !== side;
  for (const id of [...HUMAN_TONGUES, ...ELVISH_TONGUES]) {
    const side = HUMAN_TONGUES.includes(id) ? 'men' : 'elves', lang = L[id];
    men = wordSet(L, HUMAN_TONGUES); elves = wordSet(L, ELVISH_TONGUES);
    // Elements: the form and the bound stem change together (the bound stem is the form without its tail).
    for (const [key, e] of Object.entries(lang.elements)) {
      const bound = e.bound ?? e.form;
      if (!clashes(e.form, side) && !clashes(bound, side)) continue;
      const slot = { tongue: id, cat: 'element' }, before = e.bound !== undefined && e.bound !== e.form ? `${e.form}/${e.bound}` : e.form;
      const tail = e.form.startsWith(bound) ? e.form.slice(bound.length) : null;
      let stem = bound, form = e.form;
      if (clashes(bound, side)) { stem = respell(slot, bound, side); form = tail !== null ? (isVowel(stem.at(-1)) && isVowel(tail[0] ?? '') ? stem + tail.slice(1) : stem + tail) : form; }
      if (clashes(form, side)) form = respell(slot, form, side);
      e.form = form; if (e.bound !== undefined) e.bound = stem === bound ? e.bound : stem;
      if (e.origin === 'regular') e.origin = 'irregular';
      record(id, 'element', before, e.bound !== undefined && e.bound !== e.form ? `${e.form}/${e.bound}` : e.form, key);
    }
    for (const s of slotsOf(lang)) {
      if (s.cat.startsWith('element')) continue;
      const word = s.get();
      if (!clashes(word, side)) continue;
      const to = respell(s, word, side);
      s.set(to);
      record(id, s.cat, word, to);
    }
  }
  const menNow = wordSet(L, HUMAN_TONGUES), elvesNow = wordSet(L, ELVISH_TONGUES);
  return { shared, changes, left: [...menNow].filter(w => elvesNow.has(w)).sort() };
}

// The recipe of a sample names its words by text; a changed word changes the recipe with it.
function updateRecipes(data, changes) {
  const L = data.languages;
  for (const id of new Set(changes.map(c => c.tongue))) {
    const lang = L[id], maps = new Map();
    for (const c of changes.filter(x => x.tongue === id && !x.cat.startsWith('element'))) maps.set(`${c.cat}:${c.from}`, c.to);
    const suffixTo = form => { for (const [k, v] of maps) if (k.startsWith('suffix:') && k.endsWith(`:${form}`)) return v; return form; };
    for (const s of lang.samples.places) s.recipe = s.recipe.split(/\s+/).map(w => (w.startsWith('+') ? `+${suffixTo(w.slice(1))}` : w)).join(' ');
    for (const s of lang.samples.persons) {
      s.recipe = s.recipe.split('|').map(part => {
        const m = /^(\s*)([GFH])\s+([a-z']+)(?:\+([a-z']*))?(\s*)$/.exec(part);
        if (!m) return part;
        const [, lead, tag, stem, ending, trail] = m;
        const sexKey = s.sex === 'f' || tag === 'F' ? 'female' : 'male';
        const to = (cat, w) => maps.get(`${cat}:${w}`) ?? w;
        const newStem = tag === 'H' ? to('house-stems', stem) : to(`${sexKey}-stems`, stem);
        const newEnding = ending === undefined ? undefined : tag === 'H' ? to('house-suffixes', ending) : to(`${sexKey}-endings`, ending);
        return `${lead}${tag} ${newStem}${newEnding === undefined ? '' : `+${newEnding}`}${trail}`;
      }).join('|');
    }
  }
}

export function setPatterns(data) {
  const L = data.languages;
  for (const id of HUMAN_TONGUES) L[id].place_patterns = structuredClone(HUMAN_PATTERNS);
  for (const id of ELVISH_TONGUES) L[id].place_patterns = structuredClone(ELVEN_PATTERNS);
}

export const readLanguages = (file = FILE) => JSON.parse(readFileSync(file, 'utf8'));
export const writeLanguages = (data, file = FILE) => writeFileSync(file, `${JSON.stringify(data, null, 1)}\n`, 'utf8');

// Build every sample name again from its recipe with the generator's own rules.
export async function rebuildSamples(data) {
  const { buildContext, composeRecipe, loadNamingData } = await import('../content/lib/language_generator.mjs');
  const naming = loadNamingData();
  naming.languages = { ...naming.languages, languages: data.languages };
  const ctx = buildContext(naming);
  let changed = 0;
  for (const [id, info] of ctx.languages) {
    for (const [bucket, kind] of [['places', 'place'], ['persons', 'person']]) {
      for (const s of data.languages[id].samples[bucket]) {
        const built = composeRecipe(info, s.recipe, kind);
        if (built.text && built.text !== s.name) { s.name = built.text; changed++; }
      }
    }
  }
  return changed;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const data = readLanguages();
  const result = migratePhonology(data);
  const byTongue = {};
  for (const c of result.changes) (byTongue[c.tongue] ??= []).push(`${c.cat}${c.key ? `:${c.key}` : ''} ${c.from}>${c.to}`);
  console.log(JSON.stringify({ shared: result.shared.length, changes: result.changes.length, stillShared: result.left, byTongue }, null, 1));
  if (process.argv.includes('--apply')) {
    if (result.left.length) throw new Error(`Words are still shared: ${result.left.join(', ')}`);
    updateRecipes(data, result.changes);
    setPatterns(data);
    const samples = await rebuildSamples(data);
    writeLanguages(data);
    console.log(JSON.stringify({ written: path.relative(path.join(here, '../..'), FILE), samplesRebuilt: samples }));
  }
}
