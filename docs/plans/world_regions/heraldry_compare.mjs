// Heraldry on the new regions (answer 133; worker 6, 22 November 2026): builds heraldry.json's designs from the roster of HEAD (the old
// regions) and from the working roster (the new), and lists every realm whose design or rule outcome changes, with the checks' findings
// of each. Read-only: the old roster is read from a file given on the command line (git show HEAD:tools/content/data/world/roster.json).
//   node docs/plans/world_regions/heraldry_compare.mjs <old roster.json>
import { PATHS, loadSources, build, runChecks } from '../../../tools/content/heraldry/build_heraldry.mjs';

const oldSrc = loadSources({ ...PATHS, roster: process.argv[2] }), newSrc = loadSources();
const a = build(oldSrc), b = build(newSrc);
const ca = runChecks(a.doc, oldSrc), cb = runChecks(b.doc, newSrc);
const byKey = doc => new Map(doc.countries.map(c => [c.key ?? c.realm ?? c.tag, c]));
const A = byKey(a.doc), B = byKey(b.doc);
const changed = [];
for (const [k, v] of B) {
  const o = A.get(k);
  if (!o) { changed.push([k, 'new']); continue; }
  const diff = Object.keys({ ...o, ...v }).filter(f => JSON.stringify(o[f]) !== JSON.stringify(v[f]));
  if (diff.length) changed.push([k, diff.join(', ')]);
}
console.log('designs that change:', changed.length);
for (const [k, d] of changed) console.log(`  ${k}: ${d}`);
console.log('findings before:', ca.findings.length, ca.findings.map(f => `[${f.rule}] ${f.where}`).join('; ') || 'none');
console.log('findings after:', cb.findings.length);
for (const f of cb.findings) console.log(`  [${f.rule}] ${f.where}: ${f.message}`);
