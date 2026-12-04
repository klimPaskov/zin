// People looks lane (owner answer 231): appends a provenance line to art/source/provenance.jsonl for every generation of the
// feature slug people_looks found in the hoi4-imagegen ledger, through the shared bulk writer (only appends, never rewrites).
//   node docs/plans/people_looks/provenance.mjs            prints the lines it would append
//   node docs/plans/people_looks/provenance.mjs --write    appends them
//   node docs/plans/people_looks/provenance.mjs --json     prints the lines themselves
import { appendFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

process.argv.push('--slug=people_looks');
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const { pendingLines } = await import('../../../tools/content/assets_bulk/provenance.mjs');
const lines = pendingLines('People looks lane (owner answer 231): look option of a people (a full figure, a portrait, or a 3D source picture), concept picture only (raw candidate, never installed); awaiting the owner\'s pick')
  .map(l => ({ ...l, kind: 'people_look_option' }));
if (process.argv.includes('--write')) {
  if (lines.length) appendFileSync(path.join(ROOT, 'art/source/provenance.jsonl'), lines.map(l => JSON.stringify(l)).join('\n') + '\n');
  console.log(`appended ${lines.length}`);
} else if (process.argv.includes('--json')) for (const l of lines) console.log(JSON.stringify(l));
else for (const l of lines) console.log(l.id, l.out);
