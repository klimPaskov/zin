// The generation record of an icon cut from a bulk-redraw sheet (the asset gate, lib/asset_sources.mjs: a source picture needs a
// line with a string `prompt` whose out or sha256 is the picture's). The cut's own install line (install_icons.mjs) carries no prompt,
// so it is read as a review; this line carries the sheet's request brief, as the ten agency-upgrade records of 7dd0555d3 do.
//
//   node tools/content/assets_bulk/icon_generation.mjs [--dry]     backfills every install line that has no generation record yet
import { readFileSync, appendFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const PROV = path.join(ROOT, 'art/source/provenance.jsonl');
// The asset gate accepts references only under these roots (PROV_REF_OUTSIDE); others are named in the note.
const REF_ROOTS = /^(art\/source\/|docs\/assets\/|docs\/reference\/originals\/|raw\/)/;
const sha256 = f => createHash('sha256').update(readFileSync(f)).digest('hex');

// The request a sheet was drawn from: docs/assets/assets_bulk/batches/<batch>/<sheet>/<sheet>.request-v<N>.json, N from the raw's -vN.
export function sheetRequest(batch, sheet, raw) {
  const v = /-v(\d+)\.png$/.exec(raw ?? '')?.[1] ?? '1';
  const f = path.join(ROOT, 'docs/assets/assets_bulk/batches', batch, sheet, `${sheet}.request-v${v}.json`);
  return existsSync(f) ? { file: path.relative(ROOT, f).replace(/\\/g, '/'), req: JSON.parse(readFileSync(f, 'utf8')) } : null;
}

// The prompt the provider was sent for a raw sheet: hoi4-imagegen's record docs/assets/assets_bulk/prompts/<raw stem>.md, "## Prompt"
// section (it holds the exact version's prompt, first-ten sheets included).
export function promptRecord(raw) {
  const f = path.join(ROOT, 'docs/assets/assets_bulk/prompts', `${path.basename(raw ?? '', '.png')}.md`);
  if (!raw || !existsSync(f)) return null;
  const text = readFileSync(f, 'utf8'), i = text.indexOf('\n## Prompt');
  if (i < 0) return null;
  // the whole section, every line of it, up to the next "## " heading or the end of the record
  const body = text.slice(text.indexOf('\n', i + 1) + 1), end = body.search(/\n## /);
  const prompt = (end < 0 ? body : body.slice(0, end)).trim();
  return prompt ? { file: path.relative(ROOT, f).replace(/\\/g, '/'), prompt } : null;
}

// One generation line for the cut `out` (bytes `sha`) of `raw` in `batch`/`sheet`; null when neither the prompt record nor the
// sheet's request is on file.
export function generationLine({ family, key, out, sha, raw, batch, sheet, at }) {
  const rec = promptRecord(raw);
  const r = sheetRequest(batch, sheet, raw) ?? { file: null, req: {} };
  const prompt = rec?.prompt ?? (typeof r.req.brief === 'string' ? r.req.brief : null);
  if (!prompt) return null;
  const refs = (r.req.references ?? []).map(x => (typeof x === 'string' ? x : x.path)).filter(Boolean);
  const inside = refs.filter(p => REF_ROOTS.test(p)), outside = refs.filter(p => !REF_ROOTS.test(p));
  const rawAbs = raw && path.join(ROOT, raw);
  return {
    id: `assets_bulk.${family}.${key}.generation`, out, sha256: sha, model: r.req.model ?? 'gpt-6-luna', provider: r.req.provider ?? 'chatgpt_login',
    prompt, references: inside, source_sheet: raw, source_sheet_sha256: rawAbs && existsSync(rawAbs) ? sha256(rawAbs) : null,
    promptRecord: rec?.file ?? null, request: r.file, kind: 'generation-of-cut',
    note: `the generation record of this cut: sheet ${sheet} of ${batch}, ${rec ? 'the prompt the provider was sent' : "its request's brief"}${outside.length ? `; style references outside the asset roots: ${outside.join(', ')}` : ''} (the cut itself is reviewed in its own lines)`,
    at: at ?? new Date().toISOString(),
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const dry = process.argv.includes('--dry');
  const lines = readFileSync(PROV, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l));
  const genSha = new Set(lines.filter(l => typeof l.prompt === 'string').map(l => l.sha256));
  const todo = lines.filter(l => /^assets_bulk\.[a-z_]+\.[^.]+$/.test(l.id) && l.kind === 'icon' && l.source_sheet && !genSha.has(l.sha256));
  const seen = new Set(), written = [], missing = [];
  for (const l of todo) {
    if (seen.has(l.sha256)) continue;
    seen.add(l.sha256);
    const [, family, key] = l.id.split('.');
    const g = generationLine({ family, key, out: l.out, sha: l.sha256, raw: l.source_sheet, batch: l.batch, sheet: l.sheet });
    if (!g) { missing.push(`${l.id} (${l.batch}/${l.sheet})`); continue; }
    written.push(g.id);
    if (!dry) appendFileSync(PROV, JSON.stringify(g) + '\n');
  }
  console.log(JSON.stringify({ written: written.length, missing }, null, 1));
}
