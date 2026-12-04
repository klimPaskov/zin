// Portrait wiring (modules/portrait_wiring.mjs): every character the portrait plan lists wears the plan's sprite, every chief of the
// Council of Captains has a portrait block, and every staged character resolves to a portrait sprite that exists and, for the plan's own
// portraits, comes from an accepted picture. The fixtures are small; the last test runs the step over the real staged characters.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readCharacters, planPortraitWiring, applyPortraitWiring } from './modules/portrait_wiring.mjs';
import { declarations } from './modules/own_sprites.mjs';
import { loadPortraitPools, assignPortraits, tablePortraits, spriteName } from './modules/portraits.mjs';
import { Staged } from './lib/core.mjs';

const buf = s => Buffer.from(s, 'utf8');
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const member = (n, key = 'c1_male') => ({ n, sprite: `GFX_zin_portrait_men_${key}_${n}`, file: `gfx/leaders/zin/pools/men_${key}_${n}.dds`, source: `art/source/x_${n}.png`, cell: null });
const plan = {
  named: [{ id: 'zin_named', name: 'N', sprite: 'GFX_zin_portrait_zin_named', file: 'gfx/leaders/zin/lore/zin_named.dds', source: 'art/source/n.png' }],
  emblems: [],
  pools: [{ key: 'c1.men.male', culture: 'c1', people: 'men', sex: 'male', size: 3, characters: [{ id: 'zin_a', tag: 'AAA' }, { id: 'zin_b', tag: 'AAA' }], members: [1, 2, 3].map(n => member(n)) }],
};
const character = (id, portraits, extra = '') => `\t${id} = {\n\t\tname = ${id}\n${portraits}${extra}\t}\n`;
const wears = (cats, sprite) => `\t\tportraits = {\n${cats.map(c => `\t\t\t${c} = {\n\t\t\t\tlarge = ${sprite}\n\t\t\t}\n`).join('')}\t\t}\n`;
const advisor = slot => `\t\tadvisor = {\n\t\t\tslot = ${slot}\n\t\t}\n`;
function fixture(nl = '\n') {
  const files = new Map();
  files.set('common/characters/zin_mech.txt', buf(`characters = {\n${character('zin_a', wears(['civilian', 'army'], 'GFX_zin_portrait_men_male_1'))}${character('zin_b', wears(['civilian'], 'GFX_zin_portrait_men_c1_male_2'))}${character('zin_other', wears(['civilian'], 'GFX_zin_portrait_men_male_2'))}}\n`.replace(/\n/g, nl)));
  files.set('common/characters/zin_chiefs.txt', buf(`characters = {\n${character('zin_cmd_army_x', '', `\t\tgender = male\n${advisor('army_chief')}`)}${character('zin_cmd_master_x', '', `\t\tgender = male\n${advisor('theorist')}`)}${character('zin_cmd_navy_x', '', `\t\tgender = male\n${advisor('navy_chief')}`)}${character('zin_cmd_air_x', '', `\t\tgender = female\n${advisor('air_chief')}`)}}\n`.replace(/\n/g, nl)));
  return files;
}
const chiefs = ['army', 'master', 'navy', 'air'].map(c => ({ id: `zin_cmd_${c}_x`, tag: 'AAA', culture: 'c1', people: 'men' }));

test('the scanner finds every character with its portrait sprites, its role and its sex', () => {
  const { characters } = readCharacters(fixture());
  const by = id => characters.find(c => c.id === id);
  assert.deepEqual(by('zin_a').larges.map(l => [l.category, l.at.value]), [['civilian', 'GFX_zin_portrait_men_male_1'], ['army', 'GFX_zin_portrait_men_male_1']]);
  assert.equal(by('zin_cmd_army_x').hasPortraits, false);
  assert.equal(by('zin_cmd_army_x').slot, 'army_chief');
  assert.equal(by('zin_cmd_air_x').gender, 'female');
});

test('a character the plan lists wears the plan sprite in every category; one it does not list keeps its sprite', () => {
  const staged = new Staged();
  for (const [k, v] of fixture()) staged.files.set(k, v);
  const out = applyPortraitWiring(staged, { plan, chiefs: [], served: [] });
  const planned = assignPortraits(plan);
  const text = staged.files.get('common/characters/zin_mech.txt').toString('utf8');
  assert.equal(out.overridden.length, 2, 'zin_a had two categories on the writer\'s sprite');
  assert.equal([...text.matchAll(new RegExp(planned.get('zin_a'), 'g'))].length, 2);
  assert.match(text, /zin_b = \{[\s\S]*?large = GFX_zin_portrait_men_c1_male_2/, 'a correct character is untouched');
  assert.match(text, /zin_other = \{[\s\S]*?large = GFX_zin_portrait_men_male_2/, 'a character outside the plan keeps its writer\'s sprite');
});

test('each chief gets a portrait block of the right role: the free pool member first, then the generic portrait of his people, women from the generics', () => {
  const staged = new Staged();
  for (const [k, v] of fixture()) staged.files.set(k, v);
  const out = applyPortraitWiring(staged, { plan, chiefs, served: [] });
  const by = id => out.genericChiefs.find(c => c.id === id);
  const text = staged.files.get('common/characters/zin_chiefs.txt').toString('utf8');
  const sprites = id => [...text.match(new RegExp(`\\t${id} = \\{[\\s\\S]*?\\n\\t\\}`))[0].matchAll(/large = (\S+)/g)].map(m => m[1]);
  const planned = assignPortraits(plan);
  // The realm AAA holds members 1 and 2 (zin_a, zin_b): member 3 is the only free one, and the first chief in file order takes it.
  assert.deepEqual(sprites('zin_cmd_army_x'), ['GFX_zin_portrait_men_c1_male_3']);
  assert.ok(![...planned.values()].includes('GFX_zin_portrait_men_c1_male_3'));
  assert.equal(out.chiefs, 4); assert.equal(out.chiefsFromPool, 1); assert.equal(out.chiefsGeneric, 3);
  for (const id of ['zin_cmd_master_x', 'zin_cmd_navy_x']) assert.match(sprites(id)[0], /^GFX_zin_portrait_men_male_[12]$/, `${id}: the pool is full for the realm, so the generic portrait of the men`);
  assert.match(sprites('zin_cmd_air_x')[0], /^GFX_zin_portrait_men_female_[12]$/);
  assert.equal(by('zin_cmd_air_x').sex, 'female');
  assert.match(text, /zin_cmd_army_x = \{\n\t\tname = zin_cmd_army_x\n\t\tportraits = \{\n\t\t\tarmy = \{\n\t\t\t\tlarge = GFX_zin_portrait_men_c1_male_3\n\t\t\t\}\n\t\t\}\n\t\tgender = male\n/);
  assert.match(text, /zin_cmd_master_x = \{\n\t\tname = zin_cmd_master_x\n\t\tportraits = \{\n\t\t\tcivilian = \{/, 'a theorist (political) chief wears the civilian portrait');
  assert.match(text, /zin_cmd_navy_x = \{[\s\S]*?\t\t\tarmy = \{/, 'a military chief wears the army portrait, as buildCharacters gives its advisors');
});

test('the step keeps the line endings of its files and a second pass changes nothing', () => {
  const staged = new Staged();
  for (const [k, v] of fixture('\r\n')) staged.files.set(k, v);
  applyPortraitWiring(staged, { plan, chiefs, served: [] });
  for (const k of staged.files.keys()) assert.ok(!/[^\r]\n/.test(staged.files.get(k).toString('utf8')), `${k} keeps CRLF`);
  const again = planPortraitWiring(staged.files, { plan, chiefs, served: [] });
  assert.equal(again.overridden.length, 0);
  assert.equal(again.chiefs.length, 0);
  assert.equal(again.edits.size, 0);
});

test('the step fails closed: a chief missing from the files, and a plan that the staged set breaks', () => {
  const staged = new Staged();
  for (const [k, v] of fixture()) staged.files.set(k, v);
  assert.throws(() => applyPortraitWiring(staged, { plan, chiefs: [{ id: 'zin_cmd_nobody', tag: 'AAA', culture: 'c1', people: 'men' }], served: [] }), /zin_cmd_nobody is not in the staged character files/);
  // Two characters of one realm on one portrait break the plan's realm rule.
  const served = [{ id: 'zin_x', tag: 'AAA', sprite: 'GFX_zin_portrait_men_c1_male_3' }, { id: 'zin_y', tag: 'AAA', sprite: 'GFX_zin_portrait_men_c1_male_3' }];
  assert.throws(() => applyPortraitWiring(staged, { plan, chiefs: [], served }), /share the portrait/);
});

// ------------------------------------------------------------------------------------------------ the real characters
const provenanceLines = () => readFileSync(path.join(ROOT, 'art', 'source', 'provenance.jsonl'), 'utf8').split('\n').filter(Boolean).map(l => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean);

let wiredOnce;
// The real characters of the mod, wired by the step (the chiefs from the institutions' own plan), read back.
function wired() {
  return wiredOnce ??= (async () => {
    const { planChiefs } = await import('./lib/inst_war.mjs');
    const { loadAllData } = await import('./lib/inst_util.mjs');
    const { countryTable } = await import('./lib/roster.mjs');
    const { loadCountryTable } = await import('./modules/countries.mjs');
    const countries = countryTable(), table = await loadCountryTable(countries, path.join(ROOT, 'docs/design/countries.csv'));
    const chiefPlan = planChiefs({ data: await loadAllData(), countries, table }).map(p => ({ id: p.id, tag: p.country.tag, culture: p.country.culture, people: p.people }));
    const staged = new Staged();
    for (const f of readdirSync(path.join(ROOT, 'common/characters'))) staged.files.set(`common/characters/${f}`, readFileSync(path.join(ROOT, 'common/characters', f)));
    const out = applyPortraitWiring(staged, { chiefs: chiefPlan });
    return { out, chiefPlan, characters: readCharacters(staged.files).characters };
  })();
}

test("every character of the staged courts resolves to an existing portrait sprite, and the plan's portraits come from accepted pictures", async () => {
  const { out, chiefPlan, characters } = await wired();
  assert.deepEqual(out.withoutPortrait, [], 'every character has a portrait block');
  // The files read here are the applied mod's, which a build has already wired since 36319a6c2: the step then has nothing to
  // add (out.chiefs counts only the chiefs it wires now). What must hold is that every planned chief wears a portrait afterwards.
  const byId = new Map(characters.map(c => [c.id, c]));
  const withPortrait = chiefPlan.filter(p => byId.get(p.id)?.larges.length);
  assert.equal(chiefPlan.length, 210, 'the Council of Captains plans 210 chiefs');
  assert.equal(withPortrait.length, chiefPlan.length, 'every chief of the Council of Captains has a portrait');
  const plan = loadPortraitPools(), planned = assignPortraits(plan), tables = tablePortraits(plan);
  const gfx = new Map(declarations(readFileSync(path.join(ROOT, 'interface/zin_portraits.gfx'), 'utf8')).map(d => [d.name, d.texture]));
  const manifest = new Map(JSON.parse(readFileSync(path.join(ROOT, 'art/source/portraits_manifest.json'), 'utf8')).files.map(f => [f.out, f]));
  const reviews = provenanceLines().filter(l => l.reviewer);
  const accepted = sha => reviews.filter(l => l.sha256 === sha).at(-1)?.accepted === true;
  const problems = [];
  for (const c of characters) {
    if (!c.larges.length) { problems.push(`${c.id} has no portrait`); continue; }
    for (const l of c.larges) {
      const sprite = l.at.value;
      if (planned.has(c.id) && sprite !== planned.get(c.id)) problems.push(`${c.id} wears ${sprite}, the plan gives ${planned.get(c.id)}`);
      const texture = gfx.get(sprite);
      if (!texture) { problems.push(`${c.id}: ${sprite} is declared in no portrait gfx`); continue; }
      if (!existsSync(path.join(ROOT, texture))) { problems.push(`${c.id}: ${sprite} has no texture file ${texture}`); continue; }
      if (tables.has(sprite)) {
        const row = manifest.get(texture);
        if (!row) problems.push(`${c.id}: ${sprite} is in the plan but not in the portraits manifest`);
        else if (!accepted(row.sourceSha256)) problems.push(`${c.id}: ${sprite} was cut from ${row.source}, which has no accepting review for its exact bytes`);
      }
    }
  }
  const unique = [...new Set(problems)];
  assert.deepEqual(unique.slice(0, 40), [], `${unique.length} characters do not resolve to an existing accepted portrait`);
});

// The balancing rules of the asset check (checks/assets.mjs UNIQ_PORTRAIT_POOL, UNIQ_PORTRAIT_COUNTRY and the named portrait rule), over the wired set:
// a generic portrait serves at most ceil(characters of its pool / portraits of its pool) + 1 characters, a named one serves one character,
// and no two characters of one country (the id's tag) share a portrait. Emblems and the bridge characters of the base game are left out.
test("the wired characters stay inside the asset check's balancing caps, the chiefs' generic portraits included", async () => {
  const { characters } = await wired();
  const emblems = new Set((loadPortraitPools().emblems ?? []).map(e => e.sprite));
  const declared = declarations(readFileSync(path.join(ROOT, 'interface/zin_portraits.gfx'), 'utf8')).map(d => d.name);
  const poolOf = s => /^GFX_zin_portrait_(.+)_(male|female|none)_\d+$/.exec(s)?.slice(1, 3).join('.');
  const size = new Map();
  for (const n of declared) { const p = poolOf(n); if (p) size.set(p, (size.get(p) ?? 0) + 1); }
  const uses = new Map(), byCountry = new Map();
  for (const c of characters.filter(x => !/\/zz_/.test(x.rel))) for (const s of new Set(c.larges.map(l => l.at.value))) {
    (uses.get(s) ?? uses.set(s, []).get(s)).push(c.id);
    const country = /^([A-Z0-9]{3})_/.exec(c.id)?.[1];
    if (country) (byCountry.get(`${country}|${s}`) ?? byCountry.set(`${country}|${s}`, []).get(`${country}|${s}`)).push(c.id);
  }
  const slots = new Map();
  for (const [s, l] of uses) { const p = poolOf(s); if (p) slots.set(p, (slots.get(p) ?? 0) + l.length); }
  const problems = [];
  for (const [s, l] of uses) {
    const p = poolOf(s);
    if (!p) { if (l.length > 1 && !emblems.has(s)) problems.push(`named ${s} serves ${l.length}`); continue; }
    const cap = Math.ceil(slots.get(p) / (size.get(p) || 1)) + 1;
    if (l.length > cap) problems.push(`${s} serves ${l.length}, the pool ${p} allows ${cap}`);
  }
  for (const [k, l] of byCountry) if (l.length > 1 && !emblems.has(k.split('|')[1])) problems.push(`${l.join(', ')} share ${k}`);
  assert.deepEqual(problems, []);
});
