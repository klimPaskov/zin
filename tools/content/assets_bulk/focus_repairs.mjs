// Bulk asset redraw: plans focus repair sheets from a repair subject file. Each held badge keeps the frame family of its original
// cell and its tree's people (the frame material), and is drawn alone on a 1 x 1 sheet (owner answer 232, one_asset.mjs). The sheets are added to the cell
// map (tools/content/data/focus_art_cells.json) after the last focus-repair sheet and written as one batch with its subjects.
// A rerun of `focus_art.mjs plan` drops repair sheets; add them back with this script from the same subject files.
//
//   node tools/content/assets_bulk/focus_repairs.mjs <subjects.json> <batch id> <lane>   e.g. repairs/focus2.subjects.json b098 assets-h2
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const CELLS = path.join(ROOT, 'tools/content/data/focus_art_cells.json');
const BADGES = path.join(ROOT, 'tools/content/data/focus_badges.json');
const json = p => JSON.parse(readFileSync(p, 'utf8'));
import { singles } from './one_asset.mjs';

export function planRepairs(subjects, cells, badges) {
  const home = new Map();
  // A badge sheet carries the frame family of each cell; older sheets of the same keys (an earlier method) have none and are skipped.
  for (const s of cells.sheets) if (!s.sheet.startsWith('focus-repair') && s.frames) s.keys.forEach((k, i) => { if (!home.has(k)) home.set(k, { tree: s.tree, frame: s.frames[i] }); });
  // A badge on a repair sheet that is not yet reviewed is in flight and skipped; one held again on a reviewed repair sheet is
  // planned anew (its new subject answers the latest hold).
  const reviewedRepair = new Set();
  for (const f of readdirSync(path.join(ROOT, 'docs/plans/assets_bulk/batches')).filter(n => /^b\d+\.status\.json$/.test(n))) {
    const st = JSON.parse(readFileSync(path.join(ROOT, 'docs/plans/assets_bulk/batches', f), 'utf8')).sheets ?? {};
    for (const [s, v] of Object.entries(st)) if (s.startsWith('focus-repair') && v.reviewed) reviewedRepair.add(s);
  }
  const onRepair = new Set(cells.sheets.filter(s => s.sheet.startsWith('focus-repair') && !reviewedRepair.has(s.sheet)).flatMap(s => s.keys));
  const groups = new Map(), skipped = [];
  for (const { key } of subjects) {
    const h = home.get(key);
    if (!h || !h.frame) { skipped.push(`${key}: not in the cell map`); continue; }
    if (onRepair.has(key)) { skipped.push(`${key}: already on a repair sheet`); continue; }
    const people = badges.trees[h.tree]?.people?.[0] ?? 'men';
    if (!groups.has(people)) groups.set(people, []);
    groups.get(people).push({ key, ...h });
  }
  // Owner answer 232: one badge per request (one_asset.mjs). Each badge is its own 1 x 1 sheet in its own tree, so it keeps its
  // own people's frame material.
  let n = Math.max(0, ...cells.sheets.filter(s => s.sheet.startsWith('focus-repair')).map(s => +s.sheet.slice(-2)));
  const sheets = [];
  for (const [people, g] of groups) for (const [c] of singles(g)) sheets.push({ people, c });
  return {
    skipped,
    sheets: sheets.map(({ people, c }) => ({
      sheet: `focus-repair-${String(++n).padStart(2, '0')}`, tree: c.tree, method: 'badge', cols: 1, rows: 1,
      keys: [c.key], frames: [c.frame], status: 'planned',
      note: `Repair of a held focus badge, one per request (answer 232; people: ${people}), ${new Date().toISOString().slice(0, 10)}; an accepted repair replaces the held badge.`,
    })),
  };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const [subjFile, batch, lane] = process.argv.slice(2);
  if (!subjFile || !batch || !lane) { console.log('usage: focus_repairs.mjs <subjects.json> <batch id> <lane>'); process.exit(1); }
  const subjects = json(path.resolve(ROOT, subjFile)), cells = json(CELLS);
  const { sheets, skipped } = planRepairs(subjects, cells, json(BADGES));
  cells.sheets.push(...sheets);
  writeFileSync(CELLS, JSON.stringify(cells, null, 1) + '\n');
  const want = new Set(sheets.flatMap(s => s.keys));
  writeFileSync(path.join(ROOT, 'docs/plans/assets_bulk/batches', `${batch}.subjects.json`), JSON.stringify(subjects.filter(x => want.has(x.key)), null, 1) + '\n');
  writeFileSync(path.join(ROOT, 'docs/plans/assets_bulk/batches', `${batch}.json`), JSON.stringify({ batch, lane, family: 'focus', method: 'focus', note: `Focus repair sheets from ${subjFile}`, sheets: sheets.map(s => s.sheet) }, null, 1) + '\n');
  console.log(JSON.stringify({ sheets: sheets.map(s => `${s.sheet} ${s.keys.length} ${s.note.match(/people: (\w+)/)[1]}`), skipped }, null, 1));
}
