// Owner drawings and non-human anatomy in the portrait pools (docs/plans/owner_review_20261105/README.md, Portraits).
//   PORTRAIT_DRAWING_REACH (error): a pool sheet informed by an owner drawing serves a country other than the drawing's owner
//     (data/world/owner_drawings.json). The sheet must be regenerated per country; the build accepts it only through the art
//     baseline (docs/design/validation/asset_baseline.json), whose reason names docs/plans/owner_review_20261105/portraits_plan.md.
//     A drawing the ledger marks `species: true` is the design card of a whole people (Orc, Goblin, Troll, Hobgoblin, Gnome): it informs every sheet
//     of that people and is exempt. A realm-specific drawing (a named ruler, one realm's figure) keeps the rule.
//   PORTRAIT_DRAWING_OWNER (error): a drawing that informs a pool sheet has no owner in the ledger.
//   PORTRAIT_ANATOMY_CLAUSE (warning): a non-human pool sheet has a generation prompt without the clause of
//     data/world/portrait_anatomy.json ("not a human face with recoloured skin"). Warnings stay in the report.
// Pure data check: it reads the portrait plan, the owner ledger, the anatomy list and provenance.jsonl; it never writes.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { provenanceFile } from '../lib/paths.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
export const OWNER_DRAWINGS_FILE = path.join(here, '../data/world/owner_drawings.json');
export const ANATOMY_FILE = path.join(here, '../data/world/portrait_anatomy.json');
export const REGEN_PLAN = 'docs/plans/owner_review_20261105/portraits_plan.md';

// Sheet key shared by a pool member (art/source/portraits/v4/v4_orcs_001.png) and its generation record (../raw/portraits/v4/...).
const sheetKey = p => { const m = /portraits\/(.+)$/.exec(p.replace(/\\/g, '/')); return m ? m[1] : null; };

export function portraitDrawingFindings({ plan, provenanceLines, ledger, anatomy }) {
  const drawingsOf = new Map(), promptsOf = new Map();
  for (const r of provenanceLines) {
    const k = sheetKey(r.out ?? ''); if (!k) continue;
    // A reference is a path string, or an object { path, role, url } as hoi4-imagegen plans list them.
    const imgs = (r.references ?? []).map(x => String(x && typeof x === 'object' ? x.path ?? '' : x)).filter(x => x.startsWith('owner-drawing:')).map(x => x.slice('owner-drawing:'.length));
    if (imgs.length) { const set = drawingsOf.get(k) ?? drawingsOf.set(k, new Set()).get(k); for (const i of imgs) set.add(i); }
    (promptsOf.get(k) ?? promptsOf.set(k, []).get(k)).push(String(r.prompt ?? ''));
  }
  const owners = new Map((ledger.drawings ?? []).map(d => [d.img, d.owner]));
  const species = new Set((ledger.drawings ?? []).filter(d => d.species === true).map(d => d.img));
  const sheets = new Map();
  for (const p of plan.pools) for (const m of p.members) {
    const s = sheets.get(m.source) ?? sheets.set(m.source, { people: new Set(), tags: new Set() }).get(m.source);
    s.people.add(p.people); for (const c of p.characters) s.tags.add(c.tag);
  }
  const out = [], reached = new Set(), clause = (anatomy.clause ?? '').toLowerCase();
  for (const [source, s] of sheets) {
    const k = sheetKey(source), imgs = [...(drawingsOf.get(k) ?? [])];
    for (const img of imgs) {
      const owner = owners.get(img);
      if (!owner) { out.push({ code: 'PORTRAIT_DRAWING_OWNER', severity: 'error', path: source, subject: img, message: `${img} informs ${source} and has no owner in data/world/owner_drawings.json.` }); continue; }
      if (species.has(img)) continue;
      const foreign = [...s.tags].filter(t => t !== owner).sort();
      if (foreign.length && !reached.has(source)) { reached.add(source); out.push({ code: 'PORTRAIT_DRAWING_REACH', severity: 'error', path: source, subject: source, message: `${source} is informed by ${img} (owner ${owner}) and serves ${foreign.length} other countries (${foreign.join(' ')}); regenerate per country, see ${REGEN_PLAN}.` }); }
    }
    const nonHuman = [...s.people].filter(p => p !== 'men');
    if (nonHuman.length && (promptsOf.get(k)?.length ?? 0) > 0 && promptsOf.get(k).some(pr => !pr.toLowerCase().includes(clause))) {
      out.push({ code: 'PORTRAIT_ANATOMY_CLAUSE', severity: 'warning', path: source, subject: source, message: `${source} (${nonHuman.join(', ')}) has a generation prompt without "${anatomy.clause}"; add the people's features and the clause before any regeneration.` });
    }
  }
  return out;
}

// Loads the inputs from disk and returns the findings (used by checks/assets.mjs).
export function portraitDrawingFindingsFromDisk(plan) {
  const lines = readFileSync(provenanceFile(), 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l));
  return portraitDrawingFindings({
    plan, provenanceLines: lines,
    ledger: JSON.parse(readFileSync(OWNER_DRAWINGS_FILE, 'utf8')),
    anatomy: JSON.parse(readFileSync(ANATOMY_FILE, 'utf8')),
  });
}
