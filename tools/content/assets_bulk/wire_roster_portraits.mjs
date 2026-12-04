// Wires reviewed portraits of the new realms' rulers and courts (docs/plans/world_build/pending_art.json, owner answers 237, 285, 286):
// each drawn entry's candidate replaces the marked pending piece at its final source path (art/source/portraits/v5/roster_v2/ruler_<tag>.png
// or .../pool/<id>.png), with a generation line (its prompt, so the asset gate finds it) and an accepting review line for the exact bytes.
// The build picks the new source up with no rewiring (pending_art.py: "the lanes replace the source").
//
//   node tools/content/assets_bulk/wire_roster_portraits.mjs rulers|court <slice.json> "<reviewer>" [--skip=<tag or id>,...] [--dry]
import { readFileSync, copyFileSync, appendFileSync, existsSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const PROV = path.join(ROOT, 'art/source/provenance.jsonl');
const sha = f => createHash('sha256').update(readFileSync(f)).digest('hex');
const [kind, sliceFile, reviewer] = process.argv.slice(2).filter(a => !a.startsWith('--'));
const dry = process.argv.includes('--dry');
const skip = new Set(((process.argv.find(a => a.startsWith('--skip=')) ?? '').slice(7)).split(',').filter(Boolean));
if (!['rulers', 'court', 'fall'].includes(kind) || !sliceFile || !reviewer) { console.log('usage: wire_roster_portraits.mjs rulers|court|fall <slice.json> "<reviewer>" [--skip=...] [--dry]'); process.exit(1); }

const pending = JSON.parse(readFileSync(path.join(ROOT, 'docs/plans/world_build/pending_art.json'), 'utf8'));
const target = new Map();
for (const r of pending.realms) {
  if (r.ruler) target.set(`ruler:${r.tag}`, r.ruler.source);
  for (const c of r.court ?? []) target.set(`court:${c.id}`, c.source);
}
// The rulers T3 writes outside pending_art (the 2a rulers of continued realms, the people-replaced rulers and the seven unnamed new
// realms' rulers): their source paths are T3's portraitSource, listed in the owed-rulers queue (the lore lane, 28 November 2026).
const t3Queue = path.join(ROOT, 'docs/plans/assets_bulk/men_pools/rulers_t3_queue.json');
if (existsSync(t3Queue)) for (const e of JSON.parse(readFileSync(t3Queue, 'utf8')).entries) if (!target.has(`ruler:${e.tag}`)) target.set(`ruler:${e.tag}`, e.source);
// Aenor's fall (`fall`): every ruler, heir and courtier by its id, at the fixed source the lore lane's C1 data and T3 name
// (aenor_fall_queue.json, art/source/portraits/v5/aenor_fall/).
const fallQueue = path.join(ROOT, 'docs/plans/assets_bulk/men_pools/aenor_fall_queue.json');
if (kind === 'fall' && existsSync(fallQueue)) for (const e of JSON.parse(readFileSync(fallQueue, 'utf8')).entries) target.set(`fall:${e.id}`, e.source);
const slice = JSON.parse(readFileSync(path.resolve(ROOT, sliceFile), 'utf8'));
const rows = Array.isArray(slice) ? slice : (slice.rulers ?? slice.court ?? slice.members ?? []);
const done = [], missed = [];
for (const e0 of rows) {
  // slice records name the drawn portrait candidate_path or source_png (court slice 1)
  // a non-human whole figure (NONHUMAN.md) wires its crop (crop_path), never the full figure
  const e = { ...e0, candidate_path: e0.crop_path ?? e0.candidate_path ?? e0.source_png, full_figure: e0.crop_path ? e0.candidate_path : undefined };
  const key = kind === 'rulers' ? e.tag : e.id;
  if (!e.candidate_path || skip.has(key)) { missed.push(`${key}: ${e.candidate_path ? 'skipped' : 'not drawn'}`); continue; }
  const out = target.get(`${kind === 'rulers' ? 'ruler' : kind}:${key}`);
  if (!out) { missed.push(`${key}: no pending piece in pending_art.json`); continue; }
  const src = path.join(ROOT, e.candidate_path);
  if (!existsSync(src)) { missed.push(`${key}: candidate ${e.candidate_path} missing`); continue; }
  if (typeof e.prompt !== 'string' || !e.prompt) { missed.push(`${key}: no prompt in the record`); continue; }
  const s = sha(src);
  // already wired with these bytes (a slice wired in groups): nothing to copy or log again
  if (existsSync(path.join(ROOT, out)) && sha(path.join(ROOT, out)) === s) { missed.push(`${key}: already wired`); continue; }
  done.push(`${key} -> ${out}`);
  if (dry) continue;
  mkdirSync(path.dirname(path.join(ROOT, out)), { recursive: true });
  copyFileSync(src, path.join(ROOT, out));
  const refs = [e.style_anchor, ...(e.reference_files ?? [])].filter(Boolean).map(r => `${r} (${r === e.style_anchor ? 'style_anchor' : 'subject_anchor'})`);
  const at = new Date().toISOString(), id = `k285_${kind}.${key}`;
  appendFileSync(PROV, JSON.stringify({ id: `${id}.generation`, out, sha256: s, model: 'gpt-6-luna', provider: 'chatgpt_login', candidate_id: e.candidate_id ?? null, idempotencyKey: e.idempotency_key ?? null, plan: e.plan_id ?? null, prompt: e.prompt, references: refs, from: e.candidate_path, ...(e.full_figure ? { full_figure: e.full_figure, note: "cropped from the whole figure by docs/plans/people_looks/crop.py (NONHUMAN.md)" } : {}), kind: 'portrait', at }) + '\n');
  appendFileSync(PROV, JSON.stringify({ id: `review-${id}`, out, sha256: s, accepted: true, reviewer, kind: 'portrait', note: `${e.name ?? key}${e.review_note ? `: ${e.review_note}` : ''}`, at }) + '\n');
}
console.log(JSON.stringify({ wired: done.length, missed }, null, 1));
