// Wires the accepted pictures of tranches C01 to C04 (portrait_jobs_old.json, portrait_receipts/C*.json) into data/world/portrait_pools.json
// and gives the court characters of the older peoples that the main pools could not serve their wearers.
//   node tools/content/art/portrait-oldpeople-wire.mjs [--check]
// For every accepted picture whose file exists with the recorded hash: the pool of its job (created when the culture has none: the pools of
// devil_bound, gektor_household and sun_rim_march) gets the member { n, sprite, file, source, cell: null }, and its size follows the member count.
// Then every court character of the realms of those pools' cultures (the male characters of the pool's people) that no pool, emblem or named
// portrait holds yet is appended to the pool's characters, in court order (heir, commanders, advisors), as long as the realm has fewer characters
// in the pool than the pool has pictures. A character left over is reported. Idempotent: a second run changes nothing.
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { courts, courtOrder } from './portrait-oldpeople-jobs.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(here, '../../..');
const DATA = path.join(here, '../data/world');
const POOLS = path.join(DATA, 'portrait_pools.json');
const check = process.argv.includes('--check');
const plan = JSON.parse(readFileSync(POOLS, 'utf8'));
const allJobs = JSON.parse(readFileSync(path.join(ROOT, 'docs/plans/owner_review_20261105/portrait_jobs_old.json'), 'utf8')).jobs;
const jobs = allJobs.filter(j => !j.emblem), emblemJobs = allJobs.filter(j => j.emblem);
const roster = JSON.parse(readFileSync(path.join(DATA, 'roster.json'), 'utf8'));
const cultureOf = new Map([...roster.realms, ...(roster.additions ?? [])].map(r => [r.tag, r.culture]));
const dir = path.join(ROOT, 'docs/plans/owner_review_20261105/portrait_receipts');
const receipts = new Map(readdirSync(dir).filter(f => /^C\d+\.json$/.test(f)).sort().flatMap(f => JSON.parse(readFileSync(path.join(dir, f), 'utf8')).accepted.map(r => [r.id, r])));

let members = 0, characters = 0;
const problems = [], left = [];
for (const job of jobs) {
  const r = receipts.get(job.id);
  if (!r) { problems.push(`${job.id}: no accepted receipt`); continue; }
  let pool = plan.pools.find(p => p.key === job.pool);
  if (!pool) { pool = { key: job.pool, culture: job.culture, people: job.people, sex: job.sex, size: 0, characters: [], members: [] }; plan.pools.push(pool); }
  if (!pool.members.some(m => m.sprite === job.sprite)) {
    pool.members.push({ n: job.member, sprite: job.sprite, file: job.file, source: r.out, cell: null, origin: 'v5 redraw (owner review 2026-11-05)' });
    pool.members.sort((a, b) => a.n - b.n); pool.size = pool.members.length; members++;
  }
}
// Tranche C05: a picture drawn for the held characters of the pools whose sheets an owner drawing informs; a shared picture (an emblem entry)
// worn by its wearers, who leave the held entry older_peoples_new_pictures.
let emblems = 0;
const heldEntry = plan.held.find(h => h.id === 'older_peoples_new_pictures');
for (const job of emblemJobs) {
  const r = receipts.get(job.id);
  if (!r) { problems.push(`${job.id}: no accepted receipt`); continue; }
  if (!(plan.emblems ??= []).some(e => e.sprite === job.sprite)) {
    plan.emblems.push({ id: job.id, name: job.id, sprite: job.sprite, file: job.file, source: r.out, characters: job.wearers.map(w => w.id), owner: 'agent-accepted (older peoples, owner review 2026-11-10)' });
    emblems++;
  }
  if (heldEntry) heldEntry.characters = heldEntry.characters.filter(c => !job.wearers.some(w => w.id === c.id));
}
if (heldEntry && !heldEntry.characters.length) plan.held = plan.held.filter(h => h !== heldEntry);
const held = new Set([...plan.named.map(n => n.id), ...(plan.emblems ?? []).flatMap(e => e.characters), ...plan.pools.flatMap(p => p.characters.map(c => c.id))]);
// A pool takes its characters only once every picture of its jobs is accepted (the serve cap counts on them).
for (const pool of plan.pools.filter(p => jobs.some(j => j.pool === p.key) && jobs.filter(j => j.pool === p.key).every(j => receipts.has(j.id)))) {
  const tags = [...new Set(roster.additions.filter(r => r.culture === pool.culture).map(r => r.tag)), ...[...cultureOf].filter(([, c]) => c === pool.culture).map(([t]) => t)];
  for (const c of courts.filter(c => cultureOf.get(c.tag) === pool.culture)) {
    for (const x of courtOrder(c.tag)) {
      if (held.has(x.id) || x.people !== pool.people || (x.gender ?? 'male') === 'female') continue;
      if (pool.characters.filter(w => w.tag === c.tag).length >= pool.members.length) { left.push(`${x.id} (${c.tag}, ${pool.key})`); continue; }
      pool.characters.push({ id: x.id, tag: c.tag }); held.add(x.id); characters++;
    }
  }
}
if (!check && (members || characters || emblems)) writeFileSync(POOLS, JSON.stringify(plan, null, 1) + '\n');
console.log(JSON.stringify({ members, characters, emblems, unserved: left, problems, check }));
