// Adds pictures to a portrait pool of data/world/portrait_pools.json, creating the pool when it does not exist yet (K128 and K136: the new peoples' pools).
//   node tools/content/art/portrait-add-pool-members.mjs <spec.json> [--check]
// spec.json: { pool: { key, culture, people, sex }, members: [{ n, sprite, source, origin? }] }
// A member's file is gfx/leaders/zin/pools/<sprite without GFX_zin_portrait_>.dds, its cell null (modules/art.mjs frames the whole picture). The pool's size is its member count.
// Characters are moved into the pool afterwards with portrait-move-peoples.mjs (it checks that no realm outnumbers the pictures and no picture serves more than five).
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
const FILE = process.env.PORTRAIT_POOLS_FILE ?? path.join(here, '../data/world/portrait_pools.json');
const [specFile] = process.argv.slice(2).filter(a => !a.startsWith('--'));
const check = process.argv.includes('--check');
const spec = JSON.parse(readFileSync(path.resolve(specFile), 'utf8'));
const plan = JSON.parse(readFileSync(FILE, 'utf8'));
let pool = plan.pools.find(p => p.key === spec.pool.key), created = false;
if (!pool) { pool = { key: spec.pool.key, culture: spec.pool.culture, people: spec.pool.people, sex: spec.pool.sex ?? 'male', size: 0, characters: [], members: [] }; plan.pools.push(pool); created = true; }
let added = 0;
for (const m of spec.members) {
  const root = path.join(here, '../../..');
  if (!existsSync(path.join(root, m.source))) throw new Error(`${m.source} does not exist`);
  const old = pool.members.find(x => x.n === m.n);
  const next = { n: m.n, sprite: m.sprite, file: `gfx/leaders/zin/pools/${m.sprite.replace(/^GFX_zin_portrait_/, '')}.dds`, source: m.source, cell: null, origin: m.origin ?? 'K136 cinematic (lead-approved 2026-11-14)' };
  if (old) { if (old.source !== next.source) { Object.assign(old, next); added++; } } else { pool.members.push(next); added++; }
}
pool.members.sort((a, b) => a.n - b.n); pool.size = pool.members.length;
if (!check) writeFileSync(FILE, JSON.stringify(plan, null, 1) + '\n');
console.log(JSON.stringify({ pool: pool.key, created, members: pool.members.length, added, characters: pool.characters.length, check }));
