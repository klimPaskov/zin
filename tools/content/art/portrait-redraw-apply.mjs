// Wires the accepted portrait redraws of the owner review of 5 November 2026 (docs/plans/owner_review_20261105/portraits_plan.md).
//   node tools/content/art/portrait-redraw-apply.mjs [--check] [--only=<id prefix>]
// Reads the receipts in docs/plans/owner_review_20261105/portrait_receipts/*.json, written by the portrait workers: one entry per
// accepted portrait { id, out, candidate_id, plan_id, sha256, prompt_sha256, references, reviewer, note }. For each entry whose file
// exists with the recorded hash it
//   1. points the pool member (by sprite, from portrait_jobs.json) or the named portrait (by id) of data/world/portrait_pools.json at
//      the single picture `out` (cell null, no crop: modules/art.mjs frames the whole picture with lib/portrait_frame.mjs), and
//   2. appends the generation record (the brief, the route, the model and the owner drawings sent) and the review line of the exact bytes
//      once to the build's provenance file (lib/paths.mjs provenanceFile(): the art working copy, which the build stages over
//      art/source/provenance.jsonl) and to the tracked copy. A record already written to either copy is reused verbatim.
// The additions receipts (A01 onwards, wave W3; jobs in portrait_jobs_additions.json) get their provenance lines only: their pictures are
// wired by modules/portraits.mjs from data/world/portrait_additions.json (tools/content/art/portrait-additions-table.mjs).
// The receipts C01 onwards (portrait_jobs_old.json, new members of the older peoples' pools) get their provenance lines only, too: portrait-oldpeople-wire.mjs wires them.
// Idempotent: a receipt already wired and recorded changes nothing. --check reports what would change and writes nothing.
import { readFileSync, writeFileSync, readdirSync, existsSync, appendFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { provenanceFile } from '../lib/paths.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(here, '../../..');
const PLAN_DIR = path.join(ROOT, 'docs/plans/owner_review_20261105');
const POOLS = path.join(here, '../data/world/portrait_pools.json');
const FILES = [...new Set([provenanceFile(), path.join(ROOT, 'art/source/provenance.jsonl')])];
const check = process.argv.includes('--check');
// --only=<id prefix> limits the run to matching receipts (for example --only=legacy_ while the pool wiring waits for a batched apply).
const only = process.argv.find(x => x.startsWith('--only='))?.slice(7) ?? '';

const jobs = new Map(JSON.parse(readFileSync(path.join(PLAN_DIR, 'portrait_jobs.json'), 'utf8')).jobs.map(j => [j.id, j]));
const additionJobs = new Map(JSON.parse(readFileSync(path.join(PLAN_DIR, 'portrait_jobs_additions.json'), 'utf8')).jobs.map(j => [j.id, j]));
const oldJobs = existsSync(path.join(PLAN_DIR, 'portrait_jobs_old.json')) ? new Map(JSON.parse(readFileSync(path.join(PLAN_DIR, 'portrait_jobs_old.json'), 'utf8')).jobs.map(j => [j.id, j])) : new Map();
const named = JSON.parse(readFileSync(path.join(PLAN_DIR, 'portrait_named.json'), 'utf8')).portraits;
const namedById = new Map(named.map(n => [n.id, n]));
const dir = path.join(PLAN_DIR, 'portrait_receipts');
const receipts = existsSync(dir) ? readdirSync(dir).filter(f => /^(000_named|T\d+|[ABC]\d+)\.json$/.test(f)).sort().flatMap(f => JSON.parse(readFileSync(path.join(dir, f), 'utf8')).accepted.map(r => ({ ...r, receipt: f }))) : [];

const plan = JSON.parse(readFileSync(POOLS, 'utf8'));
const members = new Map(plan.pools.flatMap(p => p.members.map(m => [m.sprite, m])));
// Per provenance copy, the redraw lines it holds (generation and review, by out and hash); the text of every line held anywhere.
const keyOf = r => `${typeof r.prompt === 'string' ? 'gen' : 'review'}#${r.out}#${r.sha256}`;
const held = FILES.map(() => new Set()), text = new Map();
for (const [i, f] of FILES.entries()) for (const l of readFileSync(f, 'utf8').split('\n').filter(Boolean)) {
  let r; try { r = JSON.parse(l); } catch { continue; }
  if (r.route !== 'hoi4_imagegen') continue;
  held[i].add(keyOf(r)); if (!text.has(keyOf(r))) text.set(keyOf(r), l);
}
// The brief the MCP actually sent, from its stored plan (a retry adds a sentence to the job's brief).
const sentBrief = id => { const f = path.join(ROOT, '.hoi4-imagegen/plans', `${id}.json`); return id && existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')).request?.brief ?? null : null; };
const sha = f =>createHash('sha256').update(readFileSync(f)).digest('hex');

let wired = 0, records = 0;
const problems = [], lines = FILES.map(() => []);
for (const r of receipts.filter(x => x.id.startsWith(only))) {
  const file = path.join(ROOT, r.out);
  if (!existsSync(file)) { problems.push(`${r.receipt}: ${r.id}: ${r.out} is missing`); continue; }
  if (sha(file) !== r.sha256) { problems.push(`${r.receipt}: ${r.id}: ${r.out} does not match its recorded hash`); continue; }
  const added = /^[AB]\d+\.json$/.test(r.receipt), old = /^C\d+\.json$/.test(r.receipt), job = (old ? oldJobs : added ? additionJobs : jobs).get(r.id), nm = added ? null : namedById.get(r.id);
  if (!job && !nm) { problems.push(`${r.receipt}: ${r.id} is neither a pool job nor a named portrait`); continue; }
  if (old) {
    // An older-people picture is wired by portrait-oldpeople-wire.mjs (members and wearers of the pool).
  } else if (added) {
    // An addition picture has no table entry here (portrait_additions.json lists it).
  } else if (job?.legacy) {
    // A legacy portrait has no table entry: modules/art.mjs reads the picture at its fixed path.
  } else if (job) {
    const m = members.get(job.sprite);
    if (!m) { problems.push(`${r.id}: pool member ${job.sprite} is not in portrait_pools.json`); continue; }
    if (m.source !== r.out || m.cell !== null) { m.source = r.out; m.cell = null; m.origin = 'v5 redraw (owner review 2026-11-05)'; wired++; }
  } else {
    const n = plan.named.find(x => x.id === r.id);
    if (!n) { problems.push(`${r.id}: named portrait is not in portrait_pools.json`); continue; }
    if (n.source !== r.out || n.crop) { n.source = r.out; delete n.crop; n.owner = 'agent-accepted (owner review redraw 2026-11-05)'; wired++; }
  }
  const at = r.at ?? new Date().toISOString();
  const gen = { id: r.id, out: r.out, route: 'hoi4_imagegen', provider: 'chatgpt_login', model: 'gpt-6-luna', family: 'leader_portrait',
    candidate_id: r.candidate_id, plan_id: r.plan_id, prompt_sha256: r.prompt_sha256,
    references: [...(job?.references ?? nm.references ?? []).map(x => x.drawing ? `owner-drawing:${x.drawing}` : x.path)],
    prompt: sentBrief(r.plan_id) ?? job?.brief ?? nm.brief, sha256: r.sha256, kind: 'portrait',
    note: `Owner review redraw (docs/plans/owner_review_20261105/portraits_plan.md). ${r.note ?? ''}`.trim(), at };
  const review = { id: r.id, out: r.out, route: 'hoi4_imagegen', sha256: r.sha256, accepted: true, reviewer: r.reviewer ?? 'agent', kind: 'portrait',
    note: 'Reviewed full size and framed at 156 x 210 beside vanilla (tools/content/art/portrait-redraw-sheet.mjs).', at };
  for (const rec of [gen, review]) {
    const k = keyOf(rec), line = text.get(k) ?? JSON.stringify(rec);
    text.set(k, line);
    for (const [i] of FILES.entries()) if (!held[i].has(k)) { held[i].add(k); lines[i].push(line); records++; }
  }
}
if (problems.length) { console.error(problems.join('\n')); process.exitCode = 1; }
if (!check) {
  if (wired) writeFileSync(POOLS, JSON.stringify(plan, null, 1) + '\n');
  for (const [i, f] of FILES.entries()) if (lines[i].length) appendFileSync(f, lines[i].join('\n') + '\n');
}
console.log(JSON.stringify({ receipts: receipts.length, wired, records, problems: problems.length, check }));
