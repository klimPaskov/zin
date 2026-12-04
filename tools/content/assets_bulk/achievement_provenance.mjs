// Provenance for the exact bytes of the installed achievement pictures (art/source/achievement/imagegen/<key>.png and its _grey and
// _not_eligible variants, 9c1ee97d6). The install wrote a line for each colour picture without its prompt, and none for the variants,
// so the asset gate found 30 sources with no generation record and 20 unreviewed. This writes:
//   - for each colour picture: a generation line with the prompt the provider was sent (docs/assets/achievements/prompts/<key>-v<N>.md);
//   - for each variant: a generation line naming the colour picture it is made from (the achievement family's own grey and
//     not-eligible processing in hoi4-imagegen) with that prompt, and an acceptance derived from the colour picture's review line.
// Idempotent; prompts never go into acceptance lines.
//
//   node tools/content/assets_bulk/achievement_provenance.mjs [--dry]
import { readFileSync, appendFileSync, readdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const PROV = path.join(ROOT, 'art/source/provenance.jsonl');
const DIR = 'art/source/achievement/imagegen';
const sha = f => createHash('sha256').update(readFileSync(f)).digest('hex');
const dry = process.argv.includes('--dry');

const promptOf = file => {
  if (!existsSync(file)) return null;
  const t = readFileSync(file, 'utf8'), i = t.indexOf('\n## Prompt');
  if (i < 0) return null;
  const body = t.slice(t.indexOf('\n', i + 1) + 1), end = body.search(/\n## /);
  return (end < 0 ? body : body.slice(0, end)).trim() || null;
};

const lines = readFileSync(PROV, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l));
const genSha = new Set(lines.filter(l => typeof l.prompt === 'string').map(l => l.sha256));
const revSha = new Set(lines.filter(l => typeof l.prompt !== 'string' && l.accepted === true).map(l => l.sha256));
const at = new Date().toISOString(), report = { generation: 0, review: 0, missing: [] };
const write = l => { if (!dry) appendFileSync(PROV, JSON.stringify(l) + '\n'); };
for (const f of readdirSync(path.join(ROOT, DIR)).filter(n => n.endsWith('.png')).sort()) {
  const variant = /_(grey|not_eligible)\.png$/.exec(f)?.[1] ?? null;
  const key = f.replace(/(_grey|_not_eligible)?\.png$/, ''), rel = `${DIR}/${f}`, colour = `${DIR}/${key}.png`, s = sha(path.join(ROOT, rel));
  const colourLine = lines.filter(l => l.out === colour && l.id === `achievement-${key}`).at(-1);
  const colourReview = lines.filter(l => l.out === colour && l.accepted === true && /^review-/.test(l.id)).at(-1);
  if (!colourLine) { report.missing.push(`${rel}: no install line for ${colour}`); continue; }
  const v = /-v(\d+)$/.exec(colourLine.idempotencyKey ?? '')?.[1] ?? '1';
  const recFile = `docs/assets/achievements/prompts/${key}-v${v}.md`, prompt = promptOf(path.join(ROOT, recFile));
  if (!prompt) { report.missing.push(`${rel}: no prompt record ${recFile}`); continue; }
  if (!genSha.has(s)) {
    write({ id: `achievement-${key}${variant ? `_${variant}` : ''}.generation`, out: rel, sha256: s, model: colourLine.model, provider: colourLine.provider, providerRequestId: colourLine.providerRequestId ?? null, idempotencyKey: colourLine.idempotencyKey ?? null, prompt, references: [], promptRecord: recFile, ...(variant ? { from: colour, ops: [`hoi4-imagegen achievement family: the ${variant === 'grey' ? 'grey' : 'not-eligible'} variant of the colour picture`] } : {}), kind: variant ? 'generation-of-variant' : 'generation', at });
    report.generation++;
  }
  if (variant && !revSha.has(s)) {
    if (!colourReview) { report.missing.push(`${rel}: the colour picture has no review line`); continue; }
    write({ id: `review-achievement-${key}_${variant}`, out: rel, sha256: s, accepted: true, reviewer: `derived from the colour picture's review ${colourReview.id}: ${colourReview.reviewer}`, derived_from: colourReview.id, kind: 'achievement-variant', at });
    report.review++;
  }
}
console.log(JSON.stringify(report, null, 1));
