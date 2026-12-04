// Bulk asset redraw: plans idea and event repairs from a repair subject file (lane h8's rounds), the counterpart of
// focus_repairs.mjs. Every repair is one picture per request (owner answer 232, one_asset.mjs): an idea picture gets its own
// 1 x 1 free sheet keeping the idea id of its original cell, appended to the cell map (tools/content/data/idea_art_cells.json);
// an event picture gets its own sheet in an event1 batch (event_single.mjs). Each run writes one batch with its subjects.
//
//   node tools/content/assets_bulk/repair_sheets.mjs idea  <subjects.json> <batch id> <lane>
//   node tools/content/assets_bulk/repair_sheets.mjs event <subjects.json> <batch id> <lane>
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { singles } from './one_asset.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const IDEA_CELLS = path.join(ROOT, 'tools/content/data/idea_art_cells.json');
const BATCHES = path.join(ROOT, 'docs/plans/assets_bulk/batches');
const json = f => JSON.parse(readFileSync(f, 'utf8'));
const list = j => (Array.isArray(j) ? j : j.subjects ?? []);

const [kind, subjectsFile, batch, lane] = process.argv.slice(2);
if (!['idea', 'event'].includes(kind) || !subjectsFile || !/^b\d{3}$/.test(batch ?? '') || !lane) {
  console.error('usage: repair_sheets.mjs idea|event <subjects.json> <batch id> <lane>'); process.exit(1);
}
if (existsSync(path.join(BATCHES, `${batch}.json`))) throw new Error(`${batch} exists already`);
const subjects = list(json(path.resolve(subjectsFile)));
const nextNumber = (sheets, prefix) => 1 + Math.max(0, ...sheets.filter(s => s.sheet.startsWith(prefix)).map(s => Number(s.sheet.slice(prefix.length))));
const sheetsOut = [];

if (kind === 'idea') {
  const cells = json(IDEA_CELLS);
  const idOf = new Map(cells.sheets.flatMap(s => s.keys.map((k, i) => [k, s.ids[i]])));
  const missing = subjects.filter(s => !idOf.has(s.key)).map(s => s.key);
  if (missing.length) throw new Error(`no idea id for ${missing.join(', ')}`);
  let n = nextNumber(cells.sheets, 'idea-repair-');
  // Owner answer 232: one picture per request (one_asset.mjs), each on its own 1 x 1 sheet keeping its idea id.
  for (const [s] of singles(subjects)) {
    const sheet = { sheet: `idea-repair-${String(n++).padStart(2, '0')}`, family: 'repair', method: 'free', cols: 1, rows: 1, ids: [idOf.get(s.key)], keys: [s.key], status: 'planned', note: `Repair of a held idea picture, one per request (answer 232), subject from ${path.basename(subjectsFile)}.` };
    cells.sheets.push(sheet); sheetsOut.push(sheet.sheet);
  }
  writeFileSync(IDEA_CELLS, JSON.stringify(cells, null, 1) + '\n');
  writeFileSync(path.join(BATCHES, `${batch}.json`), JSON.stringify({ batch, lane, family: 'idea', method: 'idea', note: `Idea repairs, one per request (answer 232), from ${path.basename(subjectsFile)}`, sheets: sheetsOut }, null, 1) + '\n');
} else {
  // Owner answer 232: one event picture per request, drawn by the event1 method (event_single.mjs); the night-scene spread of the
  // old four-picture sheets has no place here.
  const sheets = singles(subjects).map(([s]) => ({ sheet: `ev-${s.key.replace(/_/g, '-')}`, keys: [s.key] }));
  sheetsOut.push(...sheets.map(s => s.sheet));
  writeFileSync(path.join(BATCHES, `${batch}.json`), JSON.stringify({ batch, lane, family: 'event', method: 'event1', note: `Event repairs, one picture per request (answers 223 and 232), scenes from ${path.basename(subjectsFile)}`, sheets }, null, 1) + '\n');
}
writeFileSync(path.join(BATCHES, `${batch}.subjects.json`), JSON.stringify(subjects, null, 1) + '\n');
console.log(JSON.stringify({ batch, sheets: sheetsOut }));
// Every new request's brief must fit the tool's 4000 characters; name the ones to shorten.
const { request } = await import('./batch.mjs');
for (const s of sheetsOut) { try { request(batch, s, 1); } catch (e) { console.log(`SHORTEN ${s}: ${e.message.slice(0, 140)}`); } }
