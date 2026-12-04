// Bulk asset redraw: accepts the reviewed focus or idea sheets on the pieces route (lib/accepted_pieces.mjs; the lead's order of
// 27 November 2026: the raw sheets stay untracked, about 1.7 GB, and the reviewed cut pieces ship instead).
//
// For every sheet of the family's batches whose status carries a passing review:
//   - the keys it ships are its keys less the ones its review held, less the keys an older accepted sheet already ships (the raw
//     route's accepted sheets, Aenor's K195 badges among them, stay as they are), less the keys a later passed sheet of the same
//     family redraws (a repair sheet's piece replaces the held one; the cell map's order is the production order);
//   - each shipped key's reviewed cut (docs/assets/assets_bulk/batches/<batch>/<sheet>/<key>.png, the family's final size) is copied
//     to art/source/<family>/pieces/<key>.png;
//   - one acceptance line is appended to art/source/provenance.jsonl (id review-assets_bulk.pieces.<family>.<sheet>) with the raw
//     sheet's path and hash, the batch, the review and every piece's hash;
//   - the sheet becomes status "accepted", route "pieces", with its unshipped keys in `exclude`.
// A sheet with nothing left to ship stays planned. Already accepted pieces sheets are left alone (rerunnable).
//
//   node tools/content/assets_bulk/accept_pieces.mjs focus|idea [--dry]
import { readFileSync, writeFileSync, appendFileSync, readdirSync, existsSync, mkdirSync, copyFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { PIECES_ROUTE, pieceRel, pieceLineId } from '../lib/accepted_pieces.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const BATCHES = path.join(ROOT, 'docs/plans/assets_bulk/batches');
const PROV = path.join(ROOT, 'art/source/provenance.jsonl');
const json = f => JSON.parse(readFileSync(f, 'utf8'));
const sha256 = b => createHash('sha256').update(b).digest('hex');
export const FAMILIES = {
  focus: { cells: 'tools/content/data/focus_art_cells.json', size: [100, 88], shipsOld: s => s.keys.filter(k => !(s.exclude ?? []).includes(k)) },
  idea: { cells: 'tools/content/data/idea_art_cells.json', size: [65, 67], shipsOld: s => s.keys.filter(k => !(s.exclude ?? []).includes(k)) },
};

// The passed sheets of the family's batches: sheet -> { batch, dir, raw, review, held }.
export function passedSheets(family) {
  const out = new Map();
  for (const f of readdirSync(BATCHES).filter(n => /^b\d+\.json$/.test(n)).sort()) {
    const b = json(path.join(BATCHES, f));
    if (b.method !== family) continue;
    const st = path.join(BATCHES, `${b.batch}.status.json`);
    if (!existsSync(st)) continue;
    const sheets = json(st).sheets ?? {};
    for (const name of b.sheets.map(s => (typeof s === 'string' ? s : s.sheet))) {
      const v = sheets[name];
      if (!v?.reviewed || !/^pass/.test(v.reviewed.result)) continue;
      out.set(name, { batch: b.batch, dir: v.dir, raw: v.raw, review: v.reviewed, held: new Set((v.hold ?? []).map(h => h.key)) });
    }
  }
  return out;
}

// The plan: per sheet the keys it ships and the keys it leaves out, from the cell map's order.
export function planPieces(family, cells, passed) {
  const F = FAMILIES[family];
  // A shipped square idea sheet ships only until its free redraw (<sheet>-free, owner answer 182) is accepted: its keys are not
  // the old sheet's to keep once that redraw has passed (idea_art.mjs maps each idea to the later sheet's plate).
  const superseded = new Set(cells.sheets.filter(s => s.method === 'square' && passed.has(`${s.sheet}-free`)).map(s => s.sheet));
  const old = new Set(cells.sheets.filter(s => s.status === 'accepted' && s.route !== PIECES_ROUTE && !superseded.has(s.sheet)).flatMap(F.shipsOld));
  const owner = new Map();
  for (const s of cells.sheets) {
    const p = passed.get(s.sheet);
    if (!p || (s.status === 'accepted' && s.route !== PIECES_ROUTE)) continue;
    for (const k of s.keys) if (!p.held.has(k) && !old.has(k)) owner.set(k, s.sheet);
  }
  const plan = [];
  for (const s of cells.sheets) {
    const p = passed.get(s.sheet);
    if (!p || (s.status === 'accepted' && s.route !== PIECES_ROUTE)) continue;
    const ships = s.keys.filter(k => owner.get(k) === s.sheet);
    plan.push({ sheet: s.sheet, ships, exclude: s.keys.filter(k => !ships.includes(k)), ...p });
  }
  return plan;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [family, flag] = process.argv.slice(2);
  if (!FAMILIES[family]) { console.log('usage: accept_pieces.mjs focus|idea [--dry]'); process.exit(1); }
  const F = FAMILIES[family], cellsFile = path.join(ROOT, F.cells), cells = json(cellsFile);
  const plan = planPieces(family, cells, passedSheets(family));
  const provText = readFileSync(PROV, 'utf8');
  const report = { family, sheets: 0, pieces: 0, excluded: 0, skipped: [], problems: [] };
  for (const p of plan) {
    if (!p.ships.length) { report.skipped.push(`${p.sheet} (nothing left to ship)`); continue; }
    if (provText.includes(`"id":"${pieceLineId(family, p.sheet)}"`)) { report.skipped.push(`${p.sheet} (accepted already)`); continue; }
    const pieces = {};
    for (const k of p.ships) {
      const src = path.join(ROOT, p.dir, `${k}.png`);
      if (!existsSync(src)) { report.problems.push(`${p.sheet}: no reviewed cut ${p.dir}/${k}.png`); continue; }
      const m = await sharp(src).metadata();
      if (m.width !== F.size[0] || m.height !== F.size[1]) { report.problems.push(`${p.sheet}: ${k} is ${m.width}x${m.height}`); continue; }
      pieces[k] = sha256(readFileSync(src));
      if (flag !== '--dry') {
        const out = path.join(ROOT, 'art/source', pieceRel(family, k));
        mkdirSync(path.dirname(out), { recursive: true });
        copyFileSync(src, out);
      }
    }
    const ships = Object.keys(pieces);
    if (!ships.length) continue;
    report.sheets++; report.pieces += ships.length; report.excluded += p.keys?.length ?? 0;
    if (flag === '--dry') continue;
    const rawPath = p.raw && existsSync(path.join(ROOT, p.raw)) ? p.raw : null;
    appendFileSync(PROV, JSON.stringify({ id: pieceLineId(family, p.sheet), out: `art/source/${family}/pieces/`, sheet: p.sheet, batch: p.batch, raw: p.raw ?? null, rawSha256: rawPath ? sha256(readFileSync(path.join(ROOT, rawPath))) : null, accepted: true, reviewer: `assets lead (sheet ${p.sheet} of ${p.batch} reviewed at full and game size: ${p.review.result}${p.review.note ? `; ${p.review.note}` : ''}); owner answer 179 approved the family's production`, kind: 'pieces', pieces, at: new Date().toISOString() }) + '\n');
    const s = cells.sheets.find(x => x.sheet === p.sheet);
    s.status = 'accepted'; s.route = PIECES_ROUTE;
    const exclude = s.keys.filter(k => !ships.includes(k));
    if (exclude.length) s.exclude = exclude; else delete s.exclude;
  }
  if (flag !== '--dry') writeFileSync(cellsFile, JSON.stringify(cells, null, 1) + '\n');
  console.log(JSON.stringify({ ...report, skipped: report.skipped.length, sampleSkipped: report.skipped.slice(0, 5), problems: report.problems.slice(0, 20), problemCount: report.problems.length }, null, 1));
}
