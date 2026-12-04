// Character portraits (docs/plans/zin-art/portraits_handoff.md). Three families of sprites:
//   1. the legacy generic portraits of the people (two of each sex, `GFX_zin_portrait_<people>_<male|female>_<n>`), kept for the
//      portrait database of every realm (portraits/zin_portraits.txt) and for the characters that no pool covers yet;
//   2. the culture pools of the roster (data/world/portrait_pools.json): one pool per culture, people and sex, `GFX_zin_portrait_
//      <people>_<culture>_<sex>_<n>` (or `_<people>_<sex>_<n>` for a portrait reused from the first tranche), never mixing cultures;
//   3. the named portraits of six figures (`GFX_zin_portrait_<id>`), which no other character shares.
// Every portrait is sliced from an accepted sheet under art/source/ (modules/art.mjs), converted here (lib/raster.mjs dds()) and
// staged as gfx/leaders/zin/. The assignment below is deterministic: named figures first, then each pool's characters in roster order,
// each taking the least used member that no other character of the same realm already holds (never twice in one country).
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { dds } from '../lib/raster.mjs';
import { ZIN, rawFile } from '../lib/paths.mjs';
import { PEOPLES } from './peoples.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
export const PORTRAIT_POOLS_FILE = path.join(here, '../data/world/portrait_pools.json');
// The largest number of characters one portrait may serve (05_asset_manifest.md, generic pools; the asset check enforces the cap per pool).
export const SERVE_CAP = 5;

export const VARIANTS = 2;
export function spriteName(people, female, n) { return `GFX_zin_portrait_${people}_${female ? 'female' : 'male'}_${n}`; }

export const PORTRAIT_ADDITIONS_FILE = path.join(here, '../data/world/portrait_additions.json');
// The pictures of the roster additions (data/world/portrait_additions.json, written by art/portrait-additions-table.mjs) join the plan once
// their realm is in roster.json `realms`: a ruler picture as the named portrait of `<TAG>_zin_ruler`, a pool picture as a shared picture
// (an emblem entry: one picture, several characters) worn by the characters its `characters` list names, as long as their realms are in.
export function mergeAdditionPortraits(plan, table, realmTags) {
  const out = structuredClone(plan);
  // A ruler row may carry a crop box (an owner's pick sliced to the frame, K129), passed on as a named portrait's crop.
  for (const r of table.rulers) if (realmTags.has(r.tag)) out.named.push({ id: r.character, name: r.realm, sprite: r.sprite, file: r.file, source: r.source, owner: 'agent-accepted (roster additions, wave W3)', ...(r.crop ? { crop: r.crop } : {}) });
  for (const p of table.pools) {
    const characters = p.characters.filter(c => realmTags.has(c.tag));
    if (characters.length) (out.emblems ??= []).push({ id: p.id, name: p.id, sprite: p.sprite, file: p.file, source: p.source, characters: characters.map(c => c.id), owner: 'agent-accepted (roster additions, wave W3)', ...(p.crop ? { crop: p.crop } : {}) });
  }
  return out;
}
// A character whose court names a fixed portrait source (`portraitSource` in data/world/characters/<region>.json: Aenor's fall realms'
// rulers, heirs and courtiers, and roster v2's owed rulers, written by tools/migrations/roster_v2_characters.mjs) wears that picture as a
// named portrait once it is installed at the source. A ruler's sprite is GFX_zin_portrait_ruler_<tag> (the roster additions'
// convention), any other character's GFX_zin_portrait_<id>; the staged file is gfx/leaders/zin/additions/<same>.dds.
// portraitSource marks a person who owes his own picture (a new realm's ruler, a new person under a continued ruler id, the ruler of a
// realm whose people the owner replaced, Aenor's fall), so a picture the table names for the same id shows somebody else and leaves
// him: until his own is installed he wears the generic portrait of his people (the pending portrait, answer 237). Only the owner's own
// design for a character (owner "owner-approved-design ...") stays on that id whatever the court says. A named wearer leaves its pool
// and emblem lists, so a pool picture is never given to it as well; with `courts` given, an emblem keeps only wearers a court still
// holds (a court the chain replaced takes its old courtiers away) and an emblem nobody wears leaves the plan.
export const OWNER_DESIGN = /^owner-approved-design\b/;
export function mergeSourcePortraits(plan, courts, installed) {
  const out = structuredClone(plan), wearers = new Set(), present = new Set();
  const named = new Map(out.named.map(n => [n.id, n])), drop = new Set();
  for (const r of courts) for (const c of [r.ruler, r.heir, ...(r.advisors ?? []), ...(r.commanders ?? []), ...(r.figures ?? [])]) {
    if (!c?.id) continue;
    present.add(c.id);
    if (!c.portraitSource) continue;
    const prior = named.get(c.id);
    if (prior && OWNER_DESIGN.test(prior.owner ?? '')) continue;
    if (prior) drop.add(c.id);
    if (!installed(c.portraitSource)) continue;
    const name = c.id === `${r.tag}_zin_ruler` ? `ruler_${r.tag.toLowerCase()}` : c.id;
    named.set(c.id, { id: c.id, name: c.name ?? c.id, sprite: `GFX_zin_portrait_${name}`, file: `gfx/leaders/zin/additions/${name}.dds`, source: c.portraitSource, owner: 'the court data (portraitSource)' });
    wearers.add(c.id); drop.delete(c.id);
    if (!prior) out.named.push(named.get(c.id));
  }
  out.named = out.named.filter(n => !drop.has(n.id)).map(n => named.get(n.id) ?? n);
  for (const p of out.pools) if (p.characters) p.characters = p.characters.filter(c => !wearers.has(c.id));
  if (out.emblems) out.emblems = out.emblems.map(e => ({ ...e, characters: e.characters.filter(id => !wearers.has(id) && (!courts.length || present.has(id))) }))
    .filter(e => e.characters.length || !courts.length);
  return out;
}
const installedSource = rel => existsSync(rawFile(rel.replace(/^art\/source\//, '')));
function loadCourts() {
  const dir = path.join(here, '../data/world/characters');
  return readdirSync(dir).filter(f => f.endsWith('.json')).sort().flatMap(f => JSON.parse(readFileSync(path.join(dir, f), 'utf8')));
}
export function loadPortraitPools(file = PORTRAIT_POOLS_FILE) {
  const plan = JSON.parse(readFileSync(file, 'utf8'));
  if (file !== PORTRAIT_POOLS_FILE) return plan;
  const roster = JSON.parse(readFileSync(path.join(here, '../data/world/roster.json'), 'utf8'));
  const withAdditions = existsSync(PORTRAIT_ADDITIONS_FILE)
    ? mergeAdditionPortraits(plan, JSON.parse(readFileSync(PORTRAIT_ADDITIONS_FILE, 'utf8')), new Set(roster.realms.map(r => r.tag)))
    : plan;
  return mergeSourcePortraits(withAdditions, loadCourts(), installedSource);
}

// Every pool portrait and named portrait the table names: sprite -> { file, source, cell, id? }. A pool member's source is a sheet
// (cell = its reading-order index); a named portrait's source is a single image (cell = null).
export function tablePortraits(plan) {
  const out = new Map();
  for (const n of plan.named) out.set(n.sprite, { file: n.file, source: n.source, cell: null, named: n.id, ...(n.crop ? { crop: n.crop } : {}) });
  for (const e of plan.emblems ?? []) out.set(e.sprite, { file: e.file, source: e.source, cell: null, emblem: e.id, ...(e.crop ? { crop: e.crop } : {}) });
  for (const p of plan.pools) for (const m of p.members) {
    if (out.has(m.sprite)) throw new Error(`portrait_pools.json: ${m.sprite} is named twice`);
    // A single picture (cell null) may carry a crop box, e.g. fit 'exact' for a cinematic picture (K129).
    out.set(m.sprite, { file: m.file, source: m.source, cell: m.cell, pool: p.key, ...(m.crop ? { crop: m.crop } : {}) });
  }
  return out;
}

// The sprite each character wears, by character id: named portraits, then the pools. A character of a pool that has no free member
// in its realm is an error (the builder check repeats this with the staged courts).
export function assignPortraits(plan) {
  const out = new Map();
  for (const n of plan.named) out.set(n.id, n.sprite);
  for (const e of plan.emblems ?? []) for (const id of e.characters) out.set(id, e.sprite);
  for (const p of plan.pools) {
    const load = new Map(p.members.map(m => [m.sprite, 0])), held = new Map();
    for (const c of p.characters) {
      const taken = held.get(c.tag) ?? held.set(c.tag, new Set()).get(c.tag);
      const free = p.members.filter(m => !taken.has(m.sprite)).sort((a, b) => load.get(a.sprite) - load.get(b.sprite) || a.n - b.n);
      if (!free.length) throw new Error(`Portrait pool ${p.key} has no free portrait for ${c.id} in realm ${c.tag} (size ${p.size}).`);
      const pick = free[0].sprite;
      out.set(c.id, pick); load.set(pick, load.get(pick) + 1); taken.add(pick);
    }
  }
  return out;
}

// The builder check of the portrait plan, on the characters as staged: `served` lists { id, tag, sprite } for every staged character.
// A pool portrait serves at most ceil(C / P) + 1 of the pool's characters and never more than SERVE_CAP; a named portrait serves one
// character; no two characters of one realm share a sprite. Returns the problems (an empty list is a pass).
export function portraitProblems(plan, served) {
  const problems = [], tables = tablePortraits(plan);
  const pool = new Map(plan.pools.map(p => [p.key, p]));
  const mine = served.filter(s => tables.has(s.sprite));
  const perSprite = new Map(), perPool = new Map(), perRealm = new Map();
  for (const s of mine) {
    perSprite.set(s.sprite, (perSprite.get(s.sprite) ?? 0) + 1);
    const key = tables.get(s.sprite).pool;
    if (key) perPool.set(key, (perPool.get(key) ?? 0) + 1);
    const realm = perRealm.get(s.tag) ?? perRealm.set(s.tag, new Map()).get(s.tag);
    if (tables.get(s.sprite).emblem) continue;
    if (realm.has(s.sprite)) problems.push(`${s.id} and ${realm.get(s.sprite)} of realm ${s.tag} share the portrait ${s.sprite}`);
    else realm.set(s.sprite, s.id);
  }
  for (const [sprite, uses] of perSprite) {
    const t = tables.get(sprite);
    if (t.emblem) continue;
    if (t.named) { if (uses > 1) problems.push(`named portrait ${sprite} serves ${uses} characters`); continue; }
    const p = pool.get(t.pool), allowance = Math.min(SERVE_CAP, Math.ceil((perPool.get(t.pool) ?? 0) / p.size) + 1);
    if (uses > allowance) problems.push(`portrait ${sprite} serves ${uses} characters; the pool ${t.pool} (${p.size} portraits, ${perPool.get(t.pool)} characters) allows ${allowance}`);
  }
  return problems;
}

export function buildPortraits(staged, countries, assignment, art) {
  const sprites = [];
  for (const people of Object.keys(PEOPLES)) for (const female of [false, true]) for (let n = 1; n <= VARIANTS; n++) {
    const file = `gfx/leaders/zin/${people}_${female ? 'female' : 'male'}_${n}.dds`, picture = art.portraits.get(`${people}_${female ? 'female' : 'male'}_${n}`);
    if (!picture) throw new Error(`Missing generated portrait ${people} ${female ? 'female' : 'male'} ${n}`);
    staged.add(file, dds(picture));
    sprites.push(`\tspriteType = {\n\t\tname = "${spriteName(people, female, n)}"\n\t\ttexturefile = "${file}"\n\t}`);
  }
  // The culture pools and the named portraits: one DDS per table portrait, sliced by modules/art.mjs (art.portraits, keyed by sprite).
  // Each one also gets its provenance line (art/source/portraits_manifest.json): the source picture, its crop and the shipped bytes.
  const manifest = [];
  for (const [sprite, t] of tablePortraits(loadPortraitPools())) {
    const picture = art.portraits.get(sprite);
    if (!picture) throw new Error(`Missing sliced portrait ${sprite} (${t.source})`);
    const bytes = dds(picture);
    staged.add(t.file, bytes);
    sprites.push(`\tspriteType = {\n\t\tname = "${sprite}"\n\t\ttexturefile = "${t.file}"\n\t}`);
    const sha = (buf) => createHash('sha256').update(buf).digest('hex');
    const cell = t.cell === null ? null : t.cell;
    manifest.push({ out: t.file, source: t.source, sourceSha256: sha(readFileSync(path.join(ZIN, t.source))), ...(cell === null ? {} : { cell }), ops: [cell === null ? (t.crop?.fit === 'exact' ? `slice box ${t.crop.x0},${t.crop.y0},${t.crop.x1},${t.crop.y1} and resize to 156x210 (exact, K129)` : t.crop ? `frame in box ${t.crop.x0},${t.crop.y0},${t.crop.x1},${t.crop.y1} (lib/portrait_frame.mjs) 156x210` : 'frame in picture (lib/portrait_frame.mjs) 156x210') : `cell ${cell} frame (lib/portrait_frame.mjs) 156x210`, 'dds'], sha256: sha(bytes) });
  }
  staged.add('art/source/portraits_manifest.json', Buffer.from(JSON.stringify({ generator: 'tools/content/modules/portraits.mjs', files: manifest.sort((a, b) => a.out.localeCompare(b.out, 'en')) }, null, 1) + '\n'));
  staged.text('interface/zin_portraits.gfx', `spriteTypes = {\n${sprites.join('\n')}\n}\n`);
  const legacy = (people, female) => Array.from({ length: VARIANTS }, (_, i) => spriteName(people, female, i + 1));
  // A realm's generated characters wear its own culture pool (the pools of its culture and people), so realms of one people no longer
  // share the same few faces; a realm whose culture has no pool of that sex keeps the people's legacy portraits.
  const pools = loadPortraitPools().pools;
  const realmList = (c, female) => {
    const own = pools.filter(p => p.culture === c.culture && p.people === assignment.get(c.tag) && (female ? p.sex === 'female' : p.sex !== 'female')).flatMap(p => p.members.map(m => m.sprite));
    return own.length ? own : legacy(assignment.get(c.tag), female);
  };
  const quoted = sprites => sprites.map(s => `"${s}"`).join(' ');
  // Role blocks for army, navy, operative and scientist; political (civilian) portraits are the block's own
  // male/female lists, as in the game's portrait database (a `political` key is rejected).
  const roles = (male, female) => ['army', 'navy', 'operative', 'scientist'].map(role => `\t${role} = {\n\t\tmale = { ${quoted(male)} }\n\t\tfemale = { ${quoted(female)} }\n\t}`).concat(`\tmale = { ${quoted(male)} }\n\tfemale = { ${quoted(female)} }`).join('\n');
  const tagBlocks = countries.map(c => `${c.tag} = {\n${roles(realmList(c, false), realmList(c, true))}\n}`);
  const continents = ['world_continent_1', 'world_continent_2', 'world_continent_3'].map(n => `continent = {\n\tname = ${n}\n${roles(legacy('men', false), legacy('men', true))}\n}`);
  // The game's own fallback block (the installed portraits/00_portraits.txt opens with `default = { ... }`): a country with no tag
  // block and no capital, such as an unused dynamic country, draws its generated leaders from it. Without it every such leader logs
  // "Failed to generate a portrait for a character of origins" at the start (616 lines for the 75 dynamic tags, Linux run of 14 November 2026).
  const fallback = `default = {\n${roles(legacy('men', false), legacy('men', true))}\n}`;
  staged.text('portraits/zin_portraits.txt', `# Generated by the ZIN content builder: portraits by people (image-generated art).\n${fallback}\n${continents.join('\n')}\n${tagBlocks.join('\n')}\n`);
  // The vanilla portrait sets name the real world's continents and tags, which Aoaz's map does not have (data/vanilla/dispositions.json: override).
  staged.text('portraits/00_portraits.txt', '# Generated by the ZIN content builder: the vanilla portrait sets by continent and tag are not used; every realm\'s portraits are in portraits/zin_portraits.txt.\n');
}
