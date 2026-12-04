// Folds an art-debt batch into the tracked sources (docs/plans/art_debt/README.md).
//
//   node tools/content/art/sprite_art_merge.mjs <batch>...      e.g. b01_placeholders
//
// Reads docs/plans/art_debt/batches/<batch>.result.json and <batch>.provenance.jsonl (written by the batch worker), checks every accepted
// row's processed PNG against its SHA-256 and its two provenance lines (generation and accepting review of the same bytes), appends the
// lines that art/source/provenance.jsonl does not hold yet (append only; existing lines are never rewritten) and upserts the rows into
// tools/content/data/sprite_art.json (sorted by sprite). The accepted rows' lines are also appended to the art working copy's
// jobs/provenance.jsonl, which the build stages as art/source/provenance.jsonl when it exists. Rows a worker left as planned are kept as planned. Fails before writing anything
// when a check fails.
import { readFileSync, writeFileSync, appendFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ART } from '../lib/paths.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(here, '..', '..', '..');
const ROWS = path.join(ROOT, 'tools', 'content', 'data', 'sprite_art.json');
const PROV = path.join(ROOT, 'art', 'source', 'provenance.jsonl');
// The build stages art/source/provenance.jsonl from the art working copy when it has one (lib/paths.mjs provenanceFile), so the lines go there too.
const ART_PROV = path.join(ART, 'jobs', 'provenance.jsonl');
const BATCHES = path.join(ROOT, 'docs', 'plans', 'art_debt', 'batches');
const sha256 = b => createHash('sha256').update(b).digest('hex');
const jsonl = file => existsSync(file) ? readFileSync(file, 'utf8').split(/\r?\n/).filter(l => l.trim()).map(l => JSON.parse(l)) : [];

export function mergeBatches(batches) {
  const table = JSON.parse(readFileSync(ROWS, 'utf8'));
  const bySprite = new Map(table.sprites.map(r => [r.sprite, r]));
  const have = new Set(jsonl(PROV).map(l => l.id));
  const add = [], problems = [];
  let accepted = 0, planned = 0;
  for (const b of batches) {
    const res = JSON.parse(readFileSync(path.join(BATCHES, `${b}.result.json`), 'utf8'));
    const lines = jsonl(path.join(BATCHES, `${b}.provenance.jsonl`));
    for (const r of res.rows) {
      if (r.status === 'planned') { if (!bySprite.has(r.sprite) || bySprite.get(r.sprite).status === 'planned') bySprite.set(r.sprite, { sprite: r.sprite, family: r.family, status: 'planned', note: r.note ?? '' }); planned++; continue; }
      if (r.status !== 'accepted') { problems.push(`${b} ${r.sprite}: status ${r.status}`); continue; }
      const file = path.join(ROOT, r.source);
      if (!existsSync(file)) { problems.push(`${b} ${r.sprite}: ${r.source} missing`); continue; }
      if (sha256(readFileSync(file)) !== r.sha256) { problems.push(`${b} ${r.sprite}: ${r.source} does not match its sha256`); continue; }
      const gen = lines.filter(l => l.out === r.source && l.sha256 === r.sha256 && !l.reviewer);
      const rev = lines.filter(l => l.out === r.source && l.sha256 === r.sha256 && l.reviewer && l.accepted === true);
      if (gen.length !== 1 || rev.length !== 1) { problems.push(`${b} ${r.sprite}: ${gen.length} generation and ${rev.length} accepting review lines`); continue; }
      for (const l of [...gen, ...rev]) if (!have.has(l.id)) { add.push(l); have.add(l.id); }
      bySprite.set(r.sprite, { sprite: r.sprite, family: r.family, status: 'accepted', source: r.source, sha256: r.sha256, subject: r.subject, approval: r.approval, artifact: r.artifact });
      accepted++;
    }
  }
  if (problems.length) throw new Error(`sprite art merge refused:\n${problems.join('\n')}`);
  if (add.length) appendFileSync(PROV, add.map(l => JSON.stringify(l)).join('\n') + '\n');
  let artLines = 0;
  if (existsSync(ART_PROV)) {
    const key = l => `${l.id}|${l.sha256}|${l.reviewer ?? ''}`;
    const artHave = new Set(jsonl(ART_PROV).map(key));
    const mine = batches.flatMap(b => jsonl(path.join(BATCHES, `${b}.provenance.jsonl`))).filter(l => bySprite.size && [...bySprite.values()].some(r => r.source === l.out && r.sha256 === l.sha256));
    const artAdd = mine.filter((l, i, a) => a.findIndex(x => key(x) === key(l)) === i && !artHave.has(key(l)));
    if (artAdd.length) appendFileSync(ART_PROV, artAdd.map(l => JSON.stringify(l)).join('\n') + '\n');
    artLines = artAdd.length;
  }
  table.sprites = [...bySprite.values()].sort((a, b) => a.sprite.localeCompare(b.sprite, 'en'));
  writeFileSync(ROWS, JSON.stringify(table, null, 1) + '\n');
  return { accepted, planned, provenanceLines: add.length, artWorkingCopyLines: artLines, rows: table.sprites.length };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const batches = process.argv.slice(2);
  if (!batches.length) { console.error('usage: node tools/content/art/sprite_art_merge.mjs <batch>...'); process.exit(2); }
  console.log(JSON.stringify(mergeBatches(batches)));
}
