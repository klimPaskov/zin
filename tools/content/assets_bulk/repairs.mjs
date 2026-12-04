// Bulk asset redraw: the repair list. Gathers every held item from the batch status files (the items the assets lead passed a
// sheet without) and writes one list per method with the item's batch, sheet, current subject and the reason it was held, so a
// lane can write a new subject for each and the lead can plan repair sheets from it.
//
// An item leaves the list once a repair sheet that carries it (focus-repair-*, idea-repair-*, event-repair-*) has passed review
// without holding it again. When an item is held more than once (its first sheet, then a repair sheet), the latest hold is the one
// listed, with its sheet and reason. An item planned on a repair sheet not yet drawn or reviewed stays on the list until it passes.
//
//   node tools/content/assets_bulk/repairs.mjs           writes docs/plans/assets_bulk/repairs/<method>.json and prints counts
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const DIR = path.join(ROOT, 'docs/plans/assets_bulk');
const B = path.join(DIR, 'batches');
const json = p => JSON.parse(readFileSync(p, 'utf8'));

// The keys of every sheet, by method: the cell maps for focus and idea sheets, the event sheet list for events.
const sheetKeys = new Map();
for (const s of json(path.join(ROOT, 'tools/content/data/focus_art_cells.json')).sheets) sheetKeys.set(s.sheet, s.keys);
for (const s of json(path.join(ROOT, 'tools/content/data/idea_art_cells.json')).sheets) sheetKeys.set(s.sheet, s.keys);
for (const s of json(path.join(DIR, 'event_sheets.json')).sheets) sheetKeys.set(s.sheet, s.keys);

const isRepair = sheet => /-repair-\d+$/.test(sheet);
const repairedOk = new Set();
const latest = new Map();   // method|key -> the latest hold
const batches = readdirSync(B).filter(n => /^b\d+\.json$/.test(n)).sort();
for (const f of batches) {
  const id = f.replace('.json', ''), sf = path.join(B, `${id}.status.json`);
  if (!existsSync(sf)) continue;
  const batch = json(path.join(B, f)), status = json(sf);
  const subjFile = path.join(B, `${id}.subjects.json`);
  const raw = existsSync(subjFile) ? json(subjFile) : [];
  const own = new Map((Array.isArray(raw) ? raw : raw.subjects ?? []).map(x => [x.key, x.subject]));
  for (const [sheet, v] of Object.entries(status.sheets ?? {})) {
    const held = new Set((v.hold ?? []).map(h => h.key));
    if (isRepair(sheet) && /^pass/.test(v.reviewed?.result ?? '')) {
      for (const k of sheetKeys.get(sheet) ?? []) if (!held.has(k)) repairedOk.add(`${batch.method}|${k}`);
    }
    for (const h of v.hold ?? []) {
      const m = batch.method;
      if (!['focus', 'idea', 'event'].includes(m)) continue;
      latest.set(`${m}|${h.key}`, { key: h.key, batch: id, sheet, reason: h.reason, subject: own.get(h.key) ?? null, onRepair: isRepair(sheet) });
    }
  }
}
// Items planned on a repair sheet that is not yet reviewed are in flight: they stay off the list, so no lane writes them twice.
const inFlight = new Set();
for (const f of batches) {
  const batch = json(path.join(B, f)), sf = path.join(B, f.replace('.json', '.status.json'));
  const st = existsSync(sf) ? json(sf).sheets ?? {} : {};
  for (const sheet of batch.sheets ?? []) {
    const name = typeof sheet === 'string' ? sheet : sheet.sheet;
    if (!isRepair(name) || st[name]?.reviewed) continue;
    for (const k of sheetKeys.get(name) ?? []) inFlight.add(`${batch.method}|${k}`);
  }
}
// A repair that passed clears every earlier hold of the item; a hold placed on a repair sheet keeps it listed (the latest wins).
const out = { focus: [], idea: [], event: [] };
for (const [mk, h] of latest) {
  if (repairedOk.has(mk) || inFlight.has(mk)) continue;
  const { onRepair, ...rest } = h;
  out[mk.split('|')[0]].push(rest);
}
mkdirSync(path.join(DIR, 'repairs'), { recursive: true });
for (const [m, list] of Object.entries(out)) writeFileSync(path.join(DIR, 'repairs', `${m}.json`), JSON.stringify(list, null, 1) + '\n');
console.log(JSON.stringify(Object.fromEntries(Object.entries(out).map(([m, l]) => [m, l.length]))));
