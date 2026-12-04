// Provenance for the exact bytes of every accepted cut piece (the focus and idea art of the pieces route, lib/accepted_pieces.mjs).
// The asset gate (lib/asset_sources.mjs linkSource) asks each tracked source picture for a generation line (a string `prompt`) and
// an accepting review line, both for its exact bytes; the pieces route wrote one acceptance line per sheet with the SHA-256 of every
// piece it accepts. This writes, per piece whose bytes match its sheet's line:
//   - a generation line: the prompt the provider was sent for the raw sheet (its hoi4-imagegen prompt record), the sheet and its
//     raw bytes, the cut step (the sheet's grid cell) and the references the request named under the asset roots;
//   - a derived acceptance line: not a fresh review, it carries the sheet's acceptance line (its id and reviewer) down to the piece.
// Prompts never go into acceptance lines (provenance line roles). Idempotent: a piece whose bytes already have both lines is skipped.
//
//   node tools/content/assets_bulk/piece_provenance.mjs [--dry]
import { readFileSync, appendFileSync, readdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promptRecord, sheetRequest } from './icon_generation.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const PROV = path.join(ROOT, 'art/source/provenance.jsonl');
const REF_ROOTS = /^(art\/source\/|docs\/assets\/|docs\/reference\/originals\/|raw\/)/;
const sha = f => createHash('sha256').update(readFileSync(f)).digest('hex');
const dry = process.argv.includes('--dry');

const lines = readFileSync(PROV, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l));
const genSha = new Set(lines.filter(l => typeof l.prompt === 'string').map(l => l.sha256));
const revSha = new Set(lines.filter(l => typeof l.prompt !== 'string' && l.accepted === true && l.sha256).map(l => l.sha256));
// key -> sha -> the latest sheet line accepting those bytes
const accepted = new Map();
for (const l of lines) if (l.kind === 'pieces' && l.accepted === true && l.pieces) for (const [k, s] of Object.entries(l.pieces)) {
  const fam = l.out.split('/')[2];
  const m = accepted.get(`${fam}:${k}`) ?? new Map();
  m.set(s, l);
  accepted.set(`${fam}:${k}`, m);
}
const cells = {};
for (const fam of ['focus', 'idea']) {
  const f = path.join(ROOT, `tools/content/data/${fam}_art_cells.json`);
  cells[fam] = new Map(existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')).sheets.map(s => [s.sheet, s]) : []);
}
const at = new Date().toISOString(), report = { written: 0, already: 0, unmatched: [], noPrompt: [] };
for (const fam of ['focus', 'idea']) {
  const dir = path.join(ROOT, `art/source/${fam}/pieces`);
  for (const f of readdirSync(dir).filter(n => n.endsWith('.png')).sort()) {
    const key = f.slice(0, -4), rel = `art/source/${fam}/pieces/${f}`, s = sha(path.join(dir, f));
    if (genSha.has(s) && revSha.has(s)) { report.already++; continue; }
    const line = accepted.get(`${fam}:${key}`)?.get(s);
    if (!line) { report.unmatched.push(rel); continue; }
    const rec = promptRecord(line.raw), req = sheetRequest(line.batch, line.sheet, line.raw);
    const prompt = rec?.prompt ?? (typeof req?.req?.brief === 'string' ? req.req.brief : null);
    if (!prompt) { report.noPrompt.push(`${rel} (${line.batch}/${line.sheet})`); continue; }
    const refs = (req?.req?.references ?? []).map(x => (typeof x === 'string' ? x : x.path)).filter(Boolean);
    const sheet = cells[fam].get(line.sheet);
    const cut = sheet ? { cell: sheet.keys.indexOf(key), cols: sheet.cols, rows: sheet.rows, step: 'tools/content/assets_bulk/batch.mjs cut, then the family processing' } : { step: 'tools/content/assets_bulk/batch.mjs cut, then the family processing' };
    const base = line.id.replace(/^review-/, '');
    report.written++;
    if (dry) continue;
    if (!genSha.has(s)) appendFileSync(PROV, JSON.stringify({ id: `${base}.${key}.generation`, out: rel, sha256: s, model: 'gpt-6-luna', provider: 'chatgpt_login', prompt, references: refs.filter(r => REF_ROOTS.test(r)), source_sheet: line.raw, source_sheet_sha256: line.rawSha256, sheet: line.sheet, batch: line.batch, cut, promptRecord: rec?.file ?? null, kind: 'generation-of-cut', note: `the generation of this piece is its sheet's: ${line.sheet} of ${line.batch}${refs.some(r => !REF_ROOTS.test(r)) ? `; style references outside the asset roots: ${refs.filter(r => !REF_ROOTS.test(r)).join(', ')}` : ''}`, at }) + '\n');
    if (!revSha.has(s)) appendFileSync(PROV, JSON.stringify({ id: `${base}.${key}`, out: rel, sha256: s, accepted: true, reviewer: `derived from the sheet's acceptance ${line.id}: ${line.reviewer}`, derived_from: line.id, sheet: line.sheet, batch: line.batch, cut, kind: 'piece-cut', at }) + '\n');
  }
}
console.log(JSON.stringify({ ...report, unmatched: report.unmatched.length, unmatchedSample: report.unmatched.slice(0, 8), noPrompt: report.noPrompt.length, noPromptSample: report.noPrompt.slice(0, 8) }, null, 1));
