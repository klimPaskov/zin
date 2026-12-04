// People looks lane (owner answer 231): writes each owner-approved look into the data the art pipelines read.
// Reads docs/plans/people_looks/picks.json:
//   { "<people>": { "options": [[n, version], ...], "figures": "Elves", "anatomy_key": "elves",
//                   "look": "...", "anatomy": "...", "must_not": "...", "reject": ["..."],
//                   "keep_anchors": ["path", ...], "basis": "owner answer NNN" } }
// For each people it copies every accepted raw candidate to art/source/peoples/<people>/look_NN.png (tracked), then
//   - event_figures.json peoples[name]: body_looks = those paths (the variety references), anchors = the looks followed by
//     keep_anchors (earlier anchors not kept are dropped), look, anatomy and must_not replaced, basis noted;
//   - portrait_anatomy.json peoples[key]: body_looks, features = anatomy, reject, basis.
// With --write it copies, rewrites both files and prints one provenance acceptance line per copied picture. Idempotent.
//   node docs/plans/people_looks/apply_picks.mjs [people ...] [--write]
import { readFileSync, writeFileSync, copyFileSync, mkdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const write = process.argv.includes('--write');
const only = process.argv.slice(2).filter(a => !a.startsWith('--'));
const rd = f => JSON.parse(readFileSync(path.join(ROOT, f), 'utf8'));
const picks = rd('docs/plans/people_looks/picks.json');
const FIG = 'tools/content/data/event_figures.json', ANA = 'tools/content/data/world/portrait_anatomy.json';
const figures = rd(FIG), anatomy = rd(ANA);
const copies = [];
for (const [people, p] of Object.entries(picks)) {
  if (only.length && !only.includes(people)) continue;
  const looks = p.options.map((o, i) => {
    // An option is [n, version] (docs/assets/people_looks/source_png/<people>_look_NN-vV.png) or { src, name } for any other candidate.
    const src = Array.isArray(o) ? `docs/assets/people_looks/source_png/${people}_look_${String(o[0]).padStart(2, '0')}-v${o[1]}.png` : o.src;
    const dst = `art/source/peoples/${people}/${Array.isArray(o) ? `look_${String(o[0]).padStart(2, '0')}` : o.name}.png`;
    if (!existsSync(path.join(ROOT, src))) throw new Error(`${people}: ${src} missing`);
    copies.push({ people, src, dst, basis: p.basis });
    return dst;
  });
  const f = figures.peoples.find(x => x.name === p.figures);
  if (!f) throw new Error(`${people}: no event_figures people named ${p.figures}`);
  f.body_looks = looks;
  f.anchors = [...looks, ...(p.keep_anchors ?? [])];
  for (const k of ['look', 'anatomy', 'must_not']) if (p[k]) f[k] = p[k];
  f.basis = `${p.basis}; full-body looks art/source/peoples/${people}/ (peoples lane)`;
  // A people with no portrait_anatomy entry yet (the Nuril's dark_elves) gets one only when picks.json says new_anatomy_key.
  if (!anatomy.peoples[p.anatomy_key] && p.new_anatomy_key) anatomy.peoples[p.anatomy_key] = { features: p.anatomy, reject: p.reject ?? [] };
  const a = anatomy.peoples[p.anatomy_key];
  if (!a) throw new Error(`${people}: no portrait_anatomy key ${p.anatomy_key}`);
  a.body_looks = looks;
  if (p.anatomy) a.features = p.anatomy;
  if (p.reject) a.reject = p.reject;
  a.basis = `${p.basis}; full-body looks art/source/peoples/${people}/`;
}
for (const c of copies) console.log(`${c.src} -> ${c.dst}`);
if (write) {
  const prov = [];
  for (const c of copies) {
    mkdirSync(path.dirname(path.join(ROOT, c.dst)), { recursive: true });
    copyFileSync(path.join(ROOT, c.src), path.join(ROOT, c.dst));
    const sha = createHash('sha256').update(readFileSync(path.join(ROOT, c.dst))).digest('hex');
    prov.push(JSON.stringify({ id: `people_looks.${c.people}.${path.basename(c.dst, '.png')}`, out: c.dst, sha256: sha, from: c.src, kind: 'people_look', accepted: true, reviewer: 'owner', note: `${c.basis}: one of the people's accepted full-body looks, anchor and variety reference of its portraits, event pictures and units`, at: new Date().toISOString() }));
  }
  writeFileSync(path.join(ROOT, FIG), JSON.stringify(figures, null, 1) + '\n');
  writeFileSync(path.join(ROOT, ANA), JSON.stringify(anatomy, null, 1) + '\n');
  writeFileSync(path.join(ROOT, 'docs/plans/people_looks/accepted_provenance.jsonl'), prov.join('\n') + '\n', { flag: 'a' });
  console.log(`wrote ${copies.length} looks; provenance lines in docs/plans/people_looks/accepted_provenance.jsonl`);
}
