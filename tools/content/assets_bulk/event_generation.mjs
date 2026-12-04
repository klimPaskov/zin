// The generation record of a bulk event picture (art/source/events/bulk/<key>.png, accept_events.mjs): the asset gate wants a line with
// a string `prompt` for the picture's exact bytes beside its accepting review line. The prompt is the one the provider was sent for
// the raw event1 sheet (hoi4-imagegen's prompt record, docs/assets/assets_bulk/prompts/<raw stem>.md); accept_events.mjs writes this line
// with every install, and this script backfills the pictures installed before it did.
//
//   node tools/content/assets_bulk/event_generation.mjs [--dry]
import { readFileSync, appendFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promptRecord } from './icon_generation.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const PROV = path.join(ROOT, 'art/source/provenance.jsonl');
const REF_ROOTS = /^(art\/source\/|docs\/assets\/|docs\/reference\/originals\/|raw\/)/;
const sha = f => createHash('sha256').update(readFileSync(f)).digest('hex');

// The request a raw event1 sheet was drawn from (docs/assets/assets_bulk/batches/<batch>/<sheet>/<sheet>.request-v<N>.json), found
// beside the cut the review line names; its references go into the generation line where they lie under the asset roots.
function requestRefs(raw) {
  const m = /source_png\/(ev_[a-z0-9_]+)-v(\d+)\.png$/.exec(raw ?? '');
  return m ? { sheet: m[1].replace(/_/g, '-'), v: m[2] } : null;
}

export function eventGenerationLine({ key, out, sha256, raw, batch, at }) {
  const rec = promptRecord(raw);
  if (!rec) return null;
  let refs = [];
  const r = requestRefs(raw);
  if (r && batch) {
    const f = path.join(ROOT, 'docs/assets/assets_bulk/batches', batch, r.sheet, `${r.sheet}.request-v${r.v}.json`);
    if (existsSync(f)) refs = (JSON.parse(readFileSync(f, 'utf8')).references ?? []).map(x => (typeof x === 'string' ? x : x.path)).filter(Boolean);
  }
  return { id: `assets_bulk.event.${key}.generation`, out, sha256, model: 'gpt-6-luna', provider: 'chatgpt_login', prompt: rec.prompt, references: refs.filter(x => REF_ROOTS.test(x)), source_sheet: raw, promptRecord: rec.file, kind: 'generation-of-cut', note: `the generation of this event picture: the event1 sheet ${raw}${batch ? ` of ${batch}` : ''}${refs.some(x => !REF_ROOTS.test(x)) ? `; style references outside the asset roots: ${refs.filter(x => !REF_ROOTS.test(x)).join(', ')}` : ''}`, at: at ?? new Date().toISOString() };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const dry = process.argv.includes('--dry');
  const lines = readFileSync(PROV, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l));
  const genSha = new Set(lines.filter(l => typeof l.prompt === 'string').map(l => l.sha256));
  // the batch of each event key, from the event1 batches' status files
  const batchOf = new Map();
  const B = path.join(ROOT, 'docs/plans/assets_bulk/batches');
  for (const f of (await import('node:fs')).readdirSync(B).filter(n => /^b\d+\.status\.json$/.test(n))) {
    const s = JSON.parse(readFileSync(path.join(B, f), 'utf8'));
    for (const [sheet, v] of Object.entries(s.sheets ?? {})) if (v.raw) batchOf.set(v.raw, s.batch ?? f.replace('.status.json', ''));
  }
  const report = { written: 0, already: 0, stale: [], noPrompt: [] }, seen = new Set();
  for (const l of lines) {
    if (!/^review-assets_bulk\.event\./.test(l.id) || l.accepted !== true || !l.out) continue;
    const abs = path.join(ROOT, l.out);
    if (!existsSync(abs) || seen.has(l.out)) continue;
    const s = sha(abs);
    if (s !== l.sha256) continue;             // a later install replaced these bytes; its own line is read instead
    seen.add(l.out);
    if (genSha.has(s)) { report.already++; continue; }
    const g = eventGenerationLine({ key: l.id.replace('review-assets_bulk.event.', ''), out: l.out, sha256: s, raw: l.from, batch: batchOf.get(l.from) });
    if (!g) { report.noPrompt.push(`${l.out} (${l.from})`); continue; }
    report.written++;
    if (!dry) appendFileSync(PROV, JSON.stringify(g) + '\n');
  }
  console.log(JSON.stringify({ ...report, noPrompt: report.noPrompt.length, noPromptSample: report.noPrompt.slice(0, 8) }, null, 1));
}
