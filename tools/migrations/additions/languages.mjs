// The naming languages of the new peoples of the roster additions (wave W1). Each language is one file in
// tools/migrations/additions/languages/<id>.json, in the format of data/world/languages.json; additions_peoples.mjs merges them.
// This tool fills a language's samples from the generator's own rules and checks the language set as the name tests will:
//
//   node tools/migrations/additions/languages.mjs fill <id> [<id> ...]   writes `samples` and `measured_capacity` into the files
//   node tools/migrations/additions/languages.mjs check [<id> ...]       runs the checks of names.test.mjs on the merged set
//
// The checks: 40+ elements with the 27 core ones first and in order, 40+ samples that rebuild from their recipes and break no
// rule, the 250-and-250 reference run, six names of every kind, 200 world-unique places and 40 persons per language, every
// person kind and both ruler titles, and no name equal to a realm, addition or established name.
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  PLACE_KINDS, buildContext, checkName, composePerson, composeRecipe, createNameGenerator, keyOf, loadNamingData,
} from '../../content/lib/language_generator.mjs';
import { checkLanguageBatches, checkSamples } from '../../content/checks/names_check.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
export const LANGUAGE_DIR = path.join(here, 'languages');
const ROSTER = path.join(here, '../../content/data/world/roster.json');
export const CORE = ['river', 'mountain', 'lake', 'valley', 'forest', 'ford', 'hill', 'coast', 'island', 'bridge', 'wall', 'fort', 'hall', 'high', 'low', 'old', 'new', 'red', 'white', 'dark', 'bright', 'holy', 'king', 'queen', 'stone', 'iron', 'gold'];

export const specFiles = () => (existsSync(LANGUAGE_DIR) ? readdirSync(LANGUAGE_DIR).filter(f => f.endsWith('.json')).sort() : []);
export const readSpec = id => JSON.parse(readFileSync(path.join(LANGUAGE_DIR, `${id}.json`), 'utf8'));
const writeSpec = (id, lang) => writeFileSync(path.join(LANGUAGE_DIR, `${id}.json`), `${JSON.stringify(lang, null, 1)}\n`);

/** The naming data with every spec language merged in, and the additions' realm names reserved. */
export function mergedData() {
  const data = loadNamingData();
  for (const f of specFiles()) {
    const lang = JSON.parse(readFileSync(path.join(LANGUAGE_DIR, f), 'utf8'));
    lang.samples ??= { places: [], persons: [] };
    lang.place_patterns ??= data.languages.generator.default_patterns;
    data.languages.languages[lang.id] = lang;
  }
  const roster = JSON.parse(readFileSync(ROSTER, 'utf8'));
  data.reserved = { ...data.reserved, established: [...(data.reserved.established ?? []), ...(roster.additions ?? []).map(a => ({ name: a.name }))] };
  return data;
}

function fill(ids) {
  const data = mergedData(), ctx = buildContext(data);
  for (const id of ids) {
    const lang = data.languages.languages[id], info = ctx.languages.get(id);
    if (!lang || !info) throw new Error(`No spec language ${id} in ${LANGUAGE_DIR}`);
    const gen = createNameGenerator(data, { context: ctx });
    const places = [], seen = new Set();
    for (let i = 0; places.length < 30 && i < 400; i++) {
      const kind = PLACE_KINDS[i % PLACE_KINDS.length];
      let n; try { n = gen.place({ language: id, kind, entityId: `sample:${id}:${i}` }); } catch { continue; }
      if (n.parts.some(p => p.startsWith('stem:')) || seen.has(n.key)) continue;
      const recipe = n.parts.join(' ');
      if (composeRecipe(info, recipe, 'place').text !== n.text) continue;
      if (checkName(ctx, id, n.text, { kind: 'place' }).some(p => p.code !== 'reserved')) continue;
      seen.add(n.key); places.push({ name: n.text, recipe, gloss: n.gloss });
    }
    const persons = [];
    for (const [sex, letter] of [['male', 'G'], ['female', 'F']]) {
      const { stems, endings } = lang.person[sex];
      let made = 0;
      for (let i = 0; made < 10 && i < stems.length * endings.length; i++) {
        const stem = stems[i % stems.length], ending = endings[(i * 7 + Math.floor(i / stems.length)) % endings.length];
        const text = composePerson(info, stem, ending);
        if (seen.has(keyOf(text)) || checkName(ctx, id, text, { kind: 'full' }).some(p => p.code !== 'reserved')) continue;
        seen.add(keyOf(text)); persons.push({ name: text, recipe: `${letter} ${stem}+${ending}`, gloss: sex === 'male' ? 'given name, male' : 'given name, female' }); made++;
      }
    }
    // Capacity: how many distinct names one fresh generator gives before it runs dry (places of all kinds, persons of both sexes).
    const cap = createNameGenerator(data, { context: ctx });
    let p = 0, q = 0;
    for (let i = 0; i < 2500; i++) { try { cap.place({ language: id, kind: PLACE_KINDS[i % PLACE_KINDS.length], entityId: `cap:${id}:${i}` }); p++; } catch { /* exhausted */ } }
    for (let i = 0; i < 500; i++) { try { cap.person({ language: id, sex: i % 2 ? 'f' : 'm', entityId: `cap:${id}:${i}` }); q++; } catch { /* exhausted */ } }
    const out = readSpec(id);
    out.samples = { places, persons };
    out.measured_capacity = { places: p, persons: q };
    writeSpec(id, out);
    console.log(`${id}: ${places.length} places, ${persons.length} persons, capacity ${p} places and ${q} persons`);
  }
}

function check(only) {
  const data = mergedData(), ctx = buildContext(data), problems = [];
  const ids = only.length ? only : specFiles().map(f => f.replace(/\.json$/, ''));
  const say = (id, msg) => problems.push(`${id}: ${msg}`);
  for (const id of ids) {
    const lang = data.languages.languages[id], info = ctx.languages.get(id);
    if (!lang) { say(id, 'no spec file'); continue; }
    const keys = Object.keys(lang.elements);
    if (keys.length < 40) say(id, `${keys.length} elements, at least 40`);
    if (keys.slice(0, 27).join() !== CORE.join()) say(id, 'the first 27 elements must be the core ones in order');
    for (const t of ['ruler_m', 'ruler_f']) if (!lang.person.titles?.[t]) say(id, `no title ${t}`);
    const n = lang.samples.places.length + lang.samples.persons.length;
    if (n < 40) say(id, `${n} samples, at least 40 (run fill)`);
    for (const [bucket, kind] of [['places', 'place'], ['persons', 'person']]) for (const s of lang.samples[bucket]) { const b = composeRecipe(info, s.recipe, kind); if (b.text !== s.name) say(id, `sample ${s.name} [${s.recipe}] rebuilds as ${b.text ?? b.reason}`); }
  }
  for (const r of checkSamples(data, ctx)) if (ids.includes(r.language) && r.problems.length) say(r.language, `sample ${r.name}: ${r.problems.join('; ')}`);
  const gen = createNameGenerator(data, { context: ctx });
  for (const id of ids) {
    for (const kind of PLACE_KINDS) for (let i = 0; i < 6; i++) {
      try {
        const name = gen.place({ language: id, kind, entityId: `all:${kind}:${i}`, size: i === 0 ? 'capital' : i === 1 ? 'hamlet' : undefined, features: i === 2 ? ['river', 'ford'] : [] });
        for (const p of checkName(ctx, id, name.text, { kind: 'place' })) say(id, `${kind} ${name.text}: ${p.code} ${p.detail}`);
      } catch (e) { say(id, `${kind} ${i}: ${e.message}`); }
    }
    for (let i = 0; i < 40; i++) {
      try { const p = gen.person({ language: id, sex: i % 2 ? 'f' : 'm', entityId: `${id}-${i}`, epithet: i % 4 === 0 }); for (const x of checkName(ctx, id, p.text, { kind: 'full' })) say(id, `person ${p.text}: ${x.code} ${x.detail}`); } catch (e) { say(id, `person ${i}: ${e.message}`); }
    }
    for (const kind of ['given_m', 'given_f', 'house', 'epithet', 'ruler_title', 'title']) { try { gen.generate({ language: id, kind, entityId: 'g1' }); } catch (e) { say(id, `generate ${kind}: ${e.message}`); } }
  }
  // 200 places per language over one registry for every language, as the world-uniqueness test runs them.
  const world = createNameGenerator(data, { context: ctx }), keysSeen = new Set();
  for (const language of world.languages()) for (let i = 0; i < 200; i++) {
    try { const name = world.place({ language, kind: PLACE_KINDS[i % PLACE_KINDS.length], entityId: `u:${language}:${i}` }); if (keysSeen.has(name.key)) say(language, `world duplicate ${name.text}`); keysSeen.add(name.key); } catch (e) { say(language, `world place ${i}: ${e.message}`); }
  }
  const batches = checkLanguageBatches(data, { ctx });
  for (const v of batches.violations) { const id = v.detail.split(' ')[0].replace(/:$/, ''); say(ids.includes(id) ? id : 'other', `${v.code} ${v.detail}`); }
  for (const id of ids) { const r = batches.report[id]; if (r) console.log(`${id}: batch ${r.places}+${r.persons}, signature ${r.signatureShare}, infeasible ${r.infeasibleKinds.join(',') || 'none'}`); }
  if (problems.length) { console.log(problems.join('\n')); console.log(`${problems.length} problems`); process.exitCode = 1; } else console.log(`OK: ${ids.length} languages pass`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [cmd, ...rest] = process.argv.slice(2);
  if (cmd === 'fill') fill(rest);
  else if (cmd === 'check') check(rest);
  else { console.error('usage: languages.mjs fill <id...> | check [id...]'); process.exitCode = 2; }
}
