// Tests for the ZIN content builder: run after `node tools/content/build.mjs [stagedDir]`, with ZIN_STAGED set to the
// same directory when it is not the default (<OS temp>/zin-content-staged).
//   node --test tools/content/build.test.mjs
import test from 'node:test';
import { countryTable } from './lib/roster.mjs';
import assert from 'node:assert/strict';
import { readFile, readdir, rm } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PEOPLES } from './modules/peoples.mjs';
import { historyFile } from './modules/countries.mjs';
import { stanceIdeology, IDEOLOGIES } from './modules/ideologies.mjs';
import { flagKey, sliceSheet } from './art/slice-flags.mjs';
import sharp from 'sharp';
import { mkdtemp, mkdir, writeFile } from 'node:fs/promises';
import os from 'node:os';
import { flagsDir, realmFlagsDir, acceptedRealmCells, FLAG_CELLS, REALM_FLAG_CELLS } from './modules/art.mjs';
import { HERALDRY_FILE, flagJobs, acceptedLayoutRef, isNearBlackField } from './art/flag-jobs.mjs';
import { stagingDir, ART, ART_WORKING, ZIN } from './lib/paths.mjs';
import { Canvas, tga, dds } from './lib/raster.mjs';
import { cw, yml, assertModifiers } from './lib/core.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const STAGED = stagingDir(process.env.ZIN_STAGED);
const read = p => readFile(path.join(STAGED, p), 'utf8');
const countries = countryTable();
const tags = countries.map(c => c.tag);
async function hashTree(dir) { const h = createHash('sha256'); const walk = async d => { for (const e of (await readdir(d, { withFileTypes: true })).sort((a, b) => a.name.localeCompare(b.name))) { const f = path.join(d, e.name); if (e.isDirectory()) await walk(f); else { h.update(path.relative(dir, f)); h.update(await readFile(f)); } } }; await walk(dir); return h.digest('hex'); }

// A second build goes into a directory of its own: rebuilding STAGED in place would empty it while the other test files,
// which run in parallel, read it.
test('The build is deterministic', async () => {
  const again = await mkdtemp(path.join(os.tmpdir(), 'zin-determinism-'));
  try {
    execFileSync(process.execPath, [path.join(here, 'build.mjs'), again], { stdio: 'ignore' });
    assert.equal(await hashTree(again), await hashTree(STAGED));
  } finally {
    await rm(again, { recursive: true, force: true });
  }
});

// The build reads the repository alone (lib/paths.mjs): the art working copy (ZIN_ART) is an opt-in of the art lanes (ZIN_ART_WORKING=1). The
// default build in STAGED and a build whose working copy is an empty folder must be the same bytes, so what another lane writes to its working
// copy between two builds, or what lies in it uncommitted, never reaches a build of a clean worktree.
test('A build with an empty art working copy equals the default build', async t => {
  if (ART_WORKING) return t.skip('ZIN_ART_WORKING=1: this run reads the working copy on purpose');
  const empty = await mkdtemp(path.join(os.tmpdir(), 'zin-art-empty-')), again = await mkdtemp(path.join(os.tmpdir(), 'zin-isolation-'));
  try {
    execFileSync(process.execPath, [path.join(here, 'build.mjs'), again], { stdio: 'ignore', env: { ...process.env, ZIN_ART: empty } });
    assert.equal(await hashTree(again), await hashTree(STAGED));
  } finally {
    await rm(again, { recursive: true, force: true });
    await rm(empty, { recursive: true, force: true });
  }
});

test('The art working copy is read only with ZIN_ART_WORKING=1', async () => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'zin-art-probe-'));
  try {
    await mkdir(path.join(dir, 'raw/flags'), { recursive: true });
    await mkdir(path.join(dir, 'jobs'), { recursive: true });
    await mkdir(path.join(dir, 'flags'), { recursive: true });
    await writeFile(path.join(dir, 'raw/flags/probe.png'), 'x');
    await writeFile(path.join(dir, 'jobs/provenance.jsonl'), '{}');
    const probe = `import * as p from ${JSON.stringify(new URL('./lib/paths.mjs', import.meta.url).href)};
      const { flagsDir } = await import(${JSON.stringify(new URL('./modules/art.mjs', import.meta.url).href)});
      console.log(JSON.stringify({ raw: p.rawFile('flags/probe.png'), prov: p.provenanceFile(), flags: (await flagsDir()), art: p.ART, source: p.ART_SOURCE }));`;
    const run = working => JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', probe], { env: { ...process.env, ZIN_ART: dir, ZIN_PROVENANCE: '', ZIN_ART_WORKING: working }, encoding: 'utf8' }));
    const off = run(''), on = run('1');
    assert.equal(off.raw, `${off.source}/flags/probe.png`);
    assert.equal(off.prov, `${off.source}/provenance.jsonl`);
    assert.notEqual(off.flags, `${off.art}/flags`);
    assert.equal(on.raw, `${on.art}/raw/flags/probe.png`);
    assert.equal(on.prov, `${on.art}/jobs/provenance.jsonl`);
    assert.equal(on.flags, `${on.art}/flags`);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('The pinned flag-sheet boxes cut the accepted slices of sheet 05', async () => {
  // Sheet 05 is transparent with matte residue; the present detector finds tighter boxes than the one that cut the accepted slices, so the
  // accepted boxes are pinned (data/flag-slice-boxes.json). Every box must stay inside the sheet and keep the cells in grid order.
  const boxes = JSON.parse(await readFile(path.join(here, 'data/flag-slice-boxes.json'), 'utf8')), cells = JSON.parse(await readFile(FLAG_CELLS, 'utf8'));
  for (const [sheet, list] of Object.entries(boxes)) {
    const group = cells.filter(c => c.sheet === sheet), meta = await sharp(path.join(ZIN, 'art/source/flags', `${sheet}.png`)).metadata();
    assert.equal(list.length, group.length, `${sheet}: one box per cell`);
    for (const b of list) assert(b.x0 >= 0 && b.y0 >= 0 && b.x1 <= meta.width && b.y1 <= meta.height && b.x1 > b.x0 && b.y1 > b.y0, `${sheet}: box ${JSON.stringify(b)} is outside the sheet`);
    for (const c of group) assert(c.index >= 0 && c.index < list.length, `${sheet}: cell ${c.name} has no box`);
  }
});

test('Every country has exactly one table row with a known people and stance', async () => {
  const rows = (await read('docs/design/countries.csv')).trim().split('\n').slice(1).map(l => l.split(','));
  assert.deepEqual(rows.map(r => r[0]), tags);
  for (const [tag, , people, ideology, stance] of rows) { assert(PEOPLES[people], tag); assert.equal(stanceIdeology[stance], ideology, tag); }
});

test('Startup applies a defined people spirit to every country', async () => {
  const startup = await read('common/on_actions/zin_startup.txt'), ideas = await read('common/ideas/zin_peoples.txt');
  // after the people flag a realm may carry its minor peoples' and traditions' flags (peoples.mjs)
  for (const tag of tags) assert.match(startup, new RegExp(`\\t${tag} = \\{ add_ideas = zin_people_(\\w+) set_country_flag = zin_people_\\1(?: set_country_flag = zin_(?:people_minor|tradition)_\\w+)* \\}`), tag);
  for (const key of Object.keys(PEOPLES)) assert.match(ideas, new RegExp(`zin_people_${key} = \\{`));
});

// Every staged character, by id: the text of its block in common/characters (the courts are spread over several files).
async function stagedCharacters() {
  const out = new Map();
  for (const f of (await readdir(path.join(STAGED, 'common/characters'))).filter(f => f.endsWith('.txt'))) {
    for (const block of (await read(`common/characters/${f}`)).split(/^\t(?=[A-Za-z0-9_]+ = \{)/m).slice(1)) out.set(block.match(/^([A-Za-z0-9_]+)/)[1], block);
  }
  return out;
}

test('Every country has names, a portrait pool and a ruler (the game crashed generating characters without them)', async () => {
  const names = await read('common/names/zin_names.txt'), portraits = await read('portraits/zin_portraits.txt'), characters = await stagedCharacters();
  for (const c of countries) {
    const tag = c.tag;
    const block = names.match(new RegExp(`^${tag} = \\{([\\s\\S]*?)\\n\\}`, 'm'))?.[1]; assert(block, `names ${tag}`);
    for (const part of ['male', 'female']) assert(block.match(new RegExp(`${part} = \\{\\s*names = \\{ ([^}]+) \\}`))[1].trim().split(' ').length >= 20, `${part} names ${tag}`);
    assert(block.match(/surnames = \{ ([^}]+) \}/)[1].trim().split(' ').length >= 40, `surnames ${tag}`);
    assert.match(portraits, new RegExp(`^${tag} = \\{\\n\\tarmy = `, 'm'), `portraits ${tag}`);
    // The history recruits the ruler: a staged character with a country_leader role.
    const recruited = [...(await read(historyFile(c))).matchAll(/recruit_character = (\w+)/g)].map(m => m[1]);
    assert(recruited.some(id => /country_leader = \{/.test(characters.get(id) ?? '')), `ruler ${tag}`);
  }
  for (const n of [1, 2, 3]) assert.match(portraits, new RegExp(`name = world_continent_${n}\\n\\tarmy`));
});

// r3b log groups: set_technology with vanilla names (invalid database object, "set_technology: Invalid tech"), the chiefs recruited in an
// on_action ("recruit_character should only happen in game/history files"), ships without a variant.
test('Every history sets defined ZIN technologies, recruits the chiefs and creates the variants its ships name', async () => {
  const techText = (await Promise.all((await readdir(path.join(STAGED, 'common/technologies'))).map(f => read(`common/technologies/${f}`)))).join('\n');
  const defined = new Set([...techText.matchAll(/^\t(zin_tech_[a-z0-9_]+) = \{/gm)].map(m => m[1]));
  const onActions = await read('common/on_actions/zin_inst.txt');
  assert(!/recruit_character/.test(onActions), 'the chiefs are recruited in history');
  const chiefs = new Set([...onActions.matchAll(/activate_advisor = (\w+)_adv/g)].map(m => m[1]));
  const recruited = new Set();
  for (const c of countries) {
    const h = await read(historyFile(c));
    const set = h.match(/set_technology = \{\n([\s\S]*?)\n\}/)?.[1] ?? '';
    for (const [, k] of set.matchAll(/^\t(\w+) = 1$/gm)) assert(defined.has(k), `${c.name}: ${k} is not a ZIN technology`);
    for (const [, id] of h.matchAll(/recruit_character = (\w+)/g)) recruited.add(id);
    const oob = await read(`history/units/${c.tag}_world.txt`);
    for (const [, type, name] of oob.matchAll(/(zin_hull_\w+) = \{ amount = 1 owner = \w+ version_name = "([^"]+)"/g)) assert(h.includes(`create_equipment_variant = {\n\tname = "${name}"\n\ttype = ${type}\n`), `${c.name}: no ${type} variant "${name}"`);
  }
  for (const id of chiefs) assert(recruited.has(id), `${id} is not recruited in a history`);
});

test('Every referenced sprite is defined and every defined sprite file is staged', async () => {
  const gfx = (await read('interface/zin_portraits.gfx')) + (await read('interface/zin_peoples.gfx'));
  const defined = new Map([...gfx.matchAll(/name = "([^"]+)"\s*texturefile = "([^"]+)"/g)].map(m => [m[1], m[2]]));
  for (const file of defined.values()) await readFile(path.join(STAGED, file));
  const used = [...(await read('portraits/zin_portraits.txt')).matchAll(/"(GFX_[^"]+)"/g), ...[...(await stagedCharacters()).values()].join('\n').matchAll(/large = "?(GFX_\w+)/g)].map(m => m[1]);
  for (const s of used) assert(defined.has(s), s);
});

test('Ideologies keep the four engine keys and every vanilla stance', async () => {
  const text = await read('common/ideologies/00_ideologies.txt');
  for (const id of ['democratic', 'fascism', 'communism', 'neutrality']) assert.match(text, new RegExp(`^\\t${id} = \\{`, 'm'));
  for (const v of ['conservatism', 'despotism', 'fascism_ideology', 'leninism', 'emperor_fascism', 'japan_militarism_ideology']) assert.match(text, new RegExp(`\\t${v} = \\{\\n\\t+can_be_randomly_selected = no`));
  for (const d of Object.values(IDEOLOGIES)) for (const s of Object.keys(d.stances)) assert.match(text, new RegExp(`\\t${s} = \\{`));
});

test('Writers: TGA is 32-bit bottom-left, DDS is uncompressed BGRA, localisation has a BOM', () => {
  const c = new Canvas(2, 2); c.rect(0, 0, 1, 1, [255, 0, 0, 255]);
  const t = tga(c); assert.equal(t[2], 2); assert.equal(t[16], 32); assert.equal(t[17], 8); assert.deepEqual([...t.subarray(18 + 8, 18 + 12)], [0, 0, 255, 255], 'top-left pixel stored in the last row');
  const d = dds(c); assert.equal(d.toString('ascii', 0, 4), 'DDS '); assert.equal(d.readUInt32LE(88), 32); assert.deepEqual([...d.subarray(128, 132)], [0, 0, 255, 255]);
  const y = yml({ a: 'say "hi"' }); assert.deepEqual([...y.subarray(0, 3)], [0xef, 0xbb, 0xbf]); assert.match(y.toString('utf8', 3), /^l_english:\n a:0 "say \\"hi\\""\n$/);
});

test('Negative: unknown modifiers, peoples and stances are rejected', async () => {
  await assert.rejects(assertModifiers('test', { not_a_real_modifier: 1 }), /Unknown modifier/);
  const { loadCountryTable } = await import('./modules/countries.mjs');
  const { writeFile, mkdtemp } = await import('node:fs/promises'); const os = await import('node:os');
  const dir = await mkdtemp(path.join(os.tmpdir(), 'zin-')), bad = path.join(dir, 'countries.csv');
  const row = `${countries[0].tag},${countries[0].name}`;
  await writeFile(bad, `tag,country,people,ideology,stance\n${row},dragons,neutrality,zin_wild_clans\n`);
  await assert.rejects(loadCountryTable(countries, bad), /Unknown people dragons/);
  await writeFile(bad, `tag,country,people,ideology,stance\n${row},men,neutrality,anarchy\n`);
  await assert.rejects(loadCountryTable(countries, bad), /Unknown stance anarchy/);
});

test('Negative: the staged tree is never placed inside the repository', () => {
  for (const dir of [ZIN, path.join(ZIN, 'tools/staged'), path.join(ZIN, 'common')]) assert.throws(() => stagingDir(dir), /outside the ZIN repository/, dir);
  assert.equal(path.resolve(stagingDir(path.join(ZIN, '..', 'zin-staged'))), path.resolve(ZIN, '..', 'zin-staged'));
});

test('A one-flag picture is trimmed to exactly 41:26 at both sides and resized to the flag size', async () => {
  // A flag painted 1290 by 720 (1.79:1) on a 1536 by 1024 black canvas: the slicer trims plain field evenly at the sides to 1.58:1.
  const dir = await mkdtemp(path.join(os.tmpdir(), 'flag-one-'));
  const file = path.join(dir, 'one.png'), out = path.join(dir, 'out');
  const flag = await sharp({ create: { width: 1290, height: 720, channels: 3, background: '#c81e1e' } }).png().toBuffer();
  await sharp({ create: { width: 1536, height: 1024, channels: 3, background: '#000000' } }).composite([{ input: flag, left: 123, top: 152 }]).png().toFile(file);
  const n = await sliceSheet(file, [{ name: 'One Test Flag', index: 0, row: 0, col: 0, rows: 1 }], out);
  assert.equal(n, 1);
  const got = path.join(out, `${flagKey('One Test Flag')}.png`), meta = await sharp(got).metadata();
  assert.deepEqual([meta.width, meta.height], [492, 312]);
  const { data, info } = await sharp(got).raw().toBuffer({ resolveWithObject: true });
  const px = (x, y) => [data[(y * 492 + x) * info.channels], data[(y * 492 + x) * info.channels + 1], data[(y * 492 + x) * info.channels + 2]];
  for (const [x, y] of [[2, 2], [489, 2], [2, 309], [489, 309], [246, 156]]) assert(px(x, y)[0] > 150, `flag red at ${x},${y}: ${px(x, y)}`);
});

test('Flag jobs copy the layout of an accepted sheet only and key the near-black fields', async () => {
  // The reference is the first accepted sheet of the tracked cell map (never a rejected file); a dark field gets a keyline and the others do not.
  const accepted = JSON.parse(await readFile(path.join(here, 'data/realm-flags-cells.json'), 'utf8')).filter(c => c.accepted).map(c => c.sheet);
  const first = [...accepted].sort()[0], rawFlags = path.join(ART, 'raw/flags').split(path.sep).join('/');
  assert.equal(await acceptedLayoutRef(path.join(ART, 'raw/flags')), `${rawFlags}/${first}.png`);
  assert.equal(isNearBlackField({ field: { tinctures: [{ hex: '#2a2a2e' }] } }), true);
  assert.equal(isNearBlackField({ field: { tinctures: [{ hex: '#e0d8be' }, { hex: '#2f6f78' }] } }), false);
  const heraldry = JSON.parse(await readFile(HERALDRY_FILE, 'utf8')), design = new Map(heraldry.countries.map(d => [d.tag, d]));
  const { jobs } = await flagJobs({ heraldry });
  for (const j of jobs) {
    const dark = j.designs.some(d => isNearBlackField(design.get(d.tag)));
    assert.equal(/Keyline: flags /.test(j.prompt), dark, `${j.id} keyline`);
    if (j.references.length) assert.equal(j.references[0], `${rawFlags}/${first}.png`, j.id);
  }
});

test('The realm flag cell map covers every realm once, matches its heraldry design, and accepts whole sheets only', async () => {
  // data/realm-flags-cells.json is tracked (no images). A stale design hash means the heraldry changed after its flag was generated.
  const cells = JSON.parse(await readFile(REALM_FLAG_CELLS, 'utf8'));
  // the first 155 realms are designed in heraldry.json, the additions' realms in heraldry_additions.json
  const design = new Map([...JSON.parse(await readFile(HERALDRY_FILE, 'utf8')).countries, ...JSON.parse(await readFile(path.join(here, 'data/world/heraldry_additions.json'), 'utf8')).designs].map(d => [d.tag, d]));
  assert.deepEqual(cells.map(c => c.tag).sort(), [...tags].sort(), 'every realm has exactly one realm flag cell');
  for (const c of cells) {
    const country = countries.find(x => x.tag === c.tag);
    assert.equal(c.name, country.name, `${c.tag}: cell name`);
    assert.equal(c.design, design.get(c.tag).design_hash, `${c.tag}: the flag cell is stale for its heraldry design`);
  }
  const acceptance = new Map();
  for (const c of cells) (acceptance.get(c.sheet) ?? acceptance.set(c.sheet, new Set()).get(c.sheet)).add(c.accepted === true);
  for (const [sheet, values] of acceptance) assert.equal(values.size, 1, `${sheet} mixes accepted and unaccepted flag cells`);
});

test('Every country has a generated flag; every staged art source traces to a recorded generation', async () => {
  // A realm flies its own heraldry flag once its sheet is accepted (data/realm-flags-cells.json). Until then it flies the old flag of its
  // main former row; a realm with neither has no flag and is a pending art row (FLAG_MISSING accepted in the asset baseline).
  const flags = await flagsDir(), realmFlags = await realmFlagsDir(), own = new Map((await acceptedRealmCells()).map(c => [c.tag, c]));
  const baseline = JSON.parse(await readFile(path.join(ZIN, 'docs/design/validation/asset_baseline.json'), 'utf8'));
  const pending = new Set(baseline.findings.filter(f => f.code === 'FLAG_MISSING').map(f => f.path));
  for (const c of countries) {
    if (own.has(c.tag)) {
      await readFile(path.join(realmFlags, `${flagKey(own.get(c.tag).name)}.png`));
      for (const dir of ['gfx/flags', 'gfx/flags/medium', 'gfx/flags/small']) await readFile(path.join(STAGED, `${dir}/${c.tag}.tga`));
    } else if (c.flagFrom) {
      await readFile(path.join(flags, `${flagKey(c.flagFrom)}.png`));
      for (const dir of ['gfx/flags', 'gfx/flags/medium', 'gfx/flags/small']) await readFile(path.join(STAGED, `${dir}/${c.tag}.tga`));
    } else for (const dir of ['gfx/flags', 'gfx/flags/medium', 'gfx/flags/small']) assert(pending.has(`${dir}/${c.tag}.tga`), `${c.name} has no flag and no pending row`);
  }
  // The tracked cell map must stay the one the sheets were generated and sliced with.
  const workingCells = path.join(ART, 'jobs/flags-cells.json');
  if (ART_WORKING && await readFile(workingCells).then(() => true, () => false)) assert.deepEqual(JSON.parse(await readFile(FLAG_CELLS, 'utf8')), JSON.parse(await readFile(workingCells, 'utf8')), 'data/flags-cells.json is out of date');
  const provenance = (await read('art/source/provenance.jsonl')).trim().split('\n').map(l => JSON.parse(l));
  const recorded = new Set(provenance.filter(p => p.accepted !== false).map(p => p.sha256));
  const sources = []; const walk = async d => { for (const e of await readdir(d, { withFileTypes: true })) { const f = path.join(d, e.name); if (e.isDirectory()) await walk(f); else if (f.endsWith('.png')) sources.push(f); } };
  await walk(path.join(STAGED, 'art/source'));
  assert(sources.length >= 34, `only ${sources.length} art sources staged`);
  for (const f of sources) assert(recorded.has(createHash('sha256').update(await readFile(f)).digest('hex')), `untracked art source ${f}`);
  assert.equal(cw({ x: { y: true, z: [1, 2] } }), 'x = {\n\ty = yes\n\tz = { 1 2 }\n}\n');
});

test('Every people has a 3D culture and an infantry entity whose model files are staged', async () => {
  const { PEOPLES } = await import('./modules/peoples.mjs');
  const { MODEL_FOR_PEOPLE, cultureOf } = await import('./modules/units3d.mjs');
  const assets = await readFile(`${STAGED}/gfx/entities/zin_units.asset`, 'utf8');
  const cultures = await readFile(`${STAGED}/common/graphicalculturetype.txt`, 'utf8');
  for (const people of Object.keys(PEOPLES)) {
    const id = MODEL_FOR_PEOPLE[people];
    assert.match(cultures, new RegExp(`^${cultureOf(people)}$`, 'm'), people);
    assert.match(assets, new RegExp(`name = "${cultureOf(people)}_infantry_entity"\\s+pdxmesh = "${id}_mesh"`), people);
    for (const f of [`${id}.mesh`, `${id}.asset`, `${id}_diffuse.dds`, `${id}_specular.dds`, `${id}_normal.dds`, `${id}_idle.anim`, `${id}_death.anim`]) await readFile(`${STAGED}/gfx/models/units/zin/${id}/${f}`);
  }
  assert.match(cultures, /^western_european_gfx$/m, 'vanilla cultures kept');
  // Meshes sit in a .gfx objectTypes block, never in the entity .asset file (the game rejects pdxmesh there).
  const gfx = await readFile(`${STAGED}/gfx/entities/zin_units.gfx`, 'utf8');
  assert.match(gfx, /^objectTypes = \{/m);
  assert.doesNotMatch(assets, /pdxmesh = \{/);
  // HOI4 resolves textures by file name across the mod, so every staged texture name must be unique.
  const names = (await readdir(`${STAGED}/gfx/models/units/zin`, { recursive: true })).filter(n => n.endsWith('.dds')).map(n => n.split(/[\\/]/).pop());
  assert.equal(new Set(names).size, names.length, 'texture file names are unique');
  for (const id of new Set(Object.values(MODEL_FOR_PEOPLE))) assert.match(gfx, new RegExp(`texture_diffuse = "${id}_diffuse.dds"`), id);
});
