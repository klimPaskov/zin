// Wires the K103 replacement portraits of the non-human peoples (docs/plans/owner_review_20261105/portraits_k103.md).
//   node tools/content/art/portrait-k103-apply.mjs [--check] [--only=<tranche prefix>] [--provenance]
// Reads the receipts docs/plans/owner_review_20261105/portrait_receipts/R*.json, one per tranche:
//   { tranche, accepted: [{ sprite, out, candidate_id, plan_id, sha256, prompt_sha256, references: [paths], prompt, note, reviewer, kind }] }
// `sprite` is the pool member (GFX_zin_portrait_<people>_<culture>_<sex>_<n>), the emblem, named or addition (ruler or pool, data/world/portrait_additions.json) sprite whose picture is replaced,
// `out` the accepted picture under art/source/portraits/v5/, `kind` "generate" or "edit". For each entry whose file exists with the
// recorded hash it
//   1. points the pool member (or the named entry) of data/world/portrait_pools.json at `out` (cell null: modules/art.mjs frames the
//      whole picture with lib/portrait_frame.mjs); the plan's provenance of the old picture stays in the ledger;
//   2. with --provenance, appends the generation record and the review line of the exact bytes once to both copies of the provenance
//      file (the art working copy of lib/paths.mjs provenanceFile() and art/source/provenance.jsonl). Provenance is appended only
//      after the owner has accepted a people's set; without the flag the script wires nothing in the ledger.
// References that are owner drawings (docs/reference/originals/...) are recorded as `owner-drawing:<img>`; the other references are
// recorded by path. Idempotent: an entry already wired and recorded changes nothing. --check reports and writes nothing.
import { readFileSync, writeFileSync, readdirSync, existsSync, appendFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { provenanceFile } from '../lib/paths.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(here, '../../..');
const DIR = path.join(ROOT, 'docs/plans/owner_review_20261105/portrait_receipts');
const POOLS = path.join(here, '../data/world/portrait_pools.json');
const ADDITIONS = path.join(here, '../data/world/portrait_additions.json');
const check = process.argv.includes('--check'), withProvenance = process.argv.includes('--provenance');
const only = process.argv.find(x => x.startsWith('--only='))?.slice(7) ?? '';
const sha = f => createHash('sha256').update(readFileSync(f)).digest('hex');

const plan = JSON.parse(readFileSync(POOLS, 'utf8'));
const members = new Map(plan.pools.flatMap(p => p.members.map(m => [m.sprite, m])));
const named = new Map(plan.named.map(n => [n.sprite, n]));
const emblems = new Map((plan.emblems ?? []).map(e => [e.sprite, e]));
// The pictures of the roster additions (portrait-additions-table.mjs): a ruler or a pool picture of data/world/portrait_additions.json.
const table = JSON.parse(readFileSync(ADDITIONS, 'utf8'));
const addEntries = new Map([...table.rulers, ...table.pools].map(e => [e.sprite, e]));
const receipts = existsSync(DIR) ? readdirSync(DIR).filter(f => /^R\d+\.json$/.test(f) && f.startsWith(only)).sort()
  .flatMap(f => JSON.parse(readFileSync(path.join(DIR, f), 'utf8')).accepted.map(r => ({ ...r, receipt: f }))) : [];

const FILES = [...new Set([provenanceFile(), path.join(ROOT, 'art/source/provenance.jsonl')])];
const keyOf = r => `${typeof r.prompt === 'string' ? 'gen' : 'review'}#${r.out}#${r.sha256}`;
const held = FILES.map(() => new Set());
for (const [i, f] of FILES.entries()) for (const l of readFileSync(f, 'utf8').split('\n').filter(Boolean)) {
  let r; try { r = JSON.parse(l); } catch { continue; }
  if (r.route === 'hoi4_imagegen') held[i].add(keyOf(r));
}
const refOf = x => { const m = /owner-drawings\/(IMG_[0-9_]+)\./.exec(x.replace(/\\/g, '/')); return m ? `owner-drawing:${m[1]}` : x; };

let wired = 0, records = 0, added = false;
const problems = [], lines = FILES.map(() => []);
for (const r of receipts) {
  const file = path.join(ROOT, r.out);
  if (!existsSync(file)) { problems.push(`${r.receipt}: ${r.sprite}: ${r.out} is missing`); continue; }
  if (sha(file) !== r.sha256) { problems.push(`${r.receipt}: ${r.sprite}: ${r.out} does not match its recorded hash`); continue; }
  const m = members.get(r.sprite), n = named.get(r.sprite), e = emblems.get(r.sprite);
  if (m) { if (m.source !== r.out || m.cell !== null) { m.source = r.out; m.cell = null; m.origin = 'K103 redraw (owner verdict 2026-11-09)'; wired++; } }
  else if (n) { if (n.source !== r.out) { n.source = r.out; delete n.crop; n.owner = 'agent-accepted (K103 redraw 2026-11-09)'; wired++; } }
  else if (e) { if (e.source !== r.out) { e.source = r.out; wired++; } }
  else if (addEntries.has(r.sprite)) { const t = addEntries.get(r.sprite); if (t.source !== r.out || t.sha256 !== r.sha256) { t.source = r.out; t.sha256 = r.sha256; if (r.note) t.look = r.look ?? t.look; wired++; added = true; } }
  else { problems.push(`${r.receipt}: ${r.sprite} is not a pool member, named portrait or emblem`); continue; }
  if (!withProvenance) continue;
  const at = r.at ?? new Date().toISOString();
  const gen = { id: r.sprite, out: r.out, route: 'hoi4_imagegen', provider: 'chatgpt_login', model: 'gpt-6-luna', family: 'leader_portrait',
    candidate_id: r.candidate_id, plan_id: r.plan_id ?? null, prompt_sha256: r.prompt_sha256, references: (r.references ?? []).map(refOf),
    prompt: r.prompt, sha256: r.sha256, kind: 'portrait', note: `K103 redraw (docs/plans/owner_review_20261105/portraits_k103.md): ${r.kind === 'edit' ? 'a repaint of the owner drawing' : 'a new individual drawn from the people\'s accepted repaints'}. ${r.note ?? ''}`.trim(), at };
  const review = { id: r.sprite, out: r.out, route: 'hoi4_imagegen', sha256: r.sha256, accepted: true, reviewer: r.reviewer ?? 'agent', kind: 'portrait',
    note: 'Viewed full size against the people\'s rejection gate and framed at 156 x 210 (tools/content/art/portrait-redraw-sheet.mjs).', at };
  for (const rec of [gen, review]) {
    const k = keyOf(rec), line = JSON.stringify(rec);
    for (const [i] of FILES.entries()) if (!held[i].has(k)) { held[i].add(k); lines[i].push(line); records++; }
  }
}
// Generations a batch discarded (receipt `discarded`): with --provenance their generation record and a review line `accepted: false` are appended.
if (withProvenance) {
  for (const f of existsSync(DIR) ? readdirSync(DIR).filter(x => /^R\d+\.json$/.test(x) && x.startsWith(only)).sort() : []) {
    for (const r of JSON.parse(readFileSync(path.join(DIR, f), 'utf8')).discarded ?? []) {
      const at = r.at ?? new Date().toISOString();
      const gen = { id: r.id, out: r.candidate, route: 'hoi4_imagegen', provider: 'chatgpt_login', model: 'gpt-6-luna', family: 'leader_portrait',
        candidate_id: r.candidate_id, plan_id: r.plan_id ?? null, prompt_sha256: r.prompt_sha256, references: (r.references ?? []).map(refOf), prompt: r.prompt,
        sha256: r.sha256, kind: 'portrait', note: 'K103 redraw: a DISCARDED generation of the batch (not shipped).', at };
      const review = { id: r.id, out: r.candidate, route: 'hoi4_imagegen', sha256: r.sha256, accepted: false, reviewer: r.reviewer ?? 'hoi4_portrait_creator', kind: 'portrait', note: r.discarded, at };
      for (const rec of [gen, review]) {
        const k = keyOf(rec), line = JSON.stringify(rec);
        for (const [i] of FILES.entries()) if (!held[i].has(k)) { held[i].add(k); lines[i].push(line); records++; }
      }
    }
  }
}
if (problems.length) { console.error(problems.join('\n')); process.exitCode = 1; }
if (!check) {
  if (wired) writeFileSync(POOLS, JSON.stringify(plan, null, 1) + '\n');
  if (added) writeFileSync(ADDITIONS, JSON.stringify(table, null, 1) + '\n');
  for (const [i, f] of FILES.entries()) if (lines[i].length) appendFileSync(f, lines[i].join('\n') + '\n');
}
console.log(JSON.stringify({ receipts: receipts.length, wired, records, problems: problems.length, provenance: withProvenance, check }));
