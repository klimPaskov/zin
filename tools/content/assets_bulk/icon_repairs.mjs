// Bulk asset redraw: plans icon repair sheets (the icon families' counterpart of focus_repairs.mjs and repair_sheets.mjs). Every
// icon held in a reviewed status file of the icon method keeps its item (key, name, text, realm, also) from its batch; the new
// subjects come from a repair subject file ([{ key, family, subject }]). Every repair is drawn one per request (owner answer 232,
// one_asset.mjs): each family's items are dealt round the lanes, one batch per lane in the icon method, one item per sheet.
//
//   node tools/content/assets_bulk/icon_repairs.mjs <subjects.json> <first batch id> <lane> [lane ...]
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { singles } from './one_asset.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const BATCHES = path.join(ROOT, 'docs/plans/assets_bulk/batches');
const json = f => JSON.parse(readFileSync(f, 'utf8'));
const [subjFile, first, ...lanes] = process.argv.slice(2);
if (!subjFile || !/^b\d{3}$/.test(first ?? '') || !lanes.length) { console.log('usage: icon_repairs.mjs <subjects.json> <first batch id> <lane> [lane ...]'); process.exit(1); }
const subjects = json(path.resolve(subjFile));
// Each icon item and its family from the icon batches; repair batches come later in the order, so an item's latest sheet wins.
const items = new Map();
let repairN = 0;
for (const f of readdirSync(BATCHES).filter(n => /^b\d+\.json$/.test(n)).sort()) {
  const b = json(path.join(BATCHES, f));
  if (b.method !== 'icon') continue;
  for (const s of b.sheets ?? []) {
    for (const it of s.items ?? []) items.set(it.key, { ...it, family: b.family });
    const m = s.sheet.match(/-repair-(\d+)$/); if (m) repairN = Math.max(repairN, Number(m[1]));
  }
}
const byFam = new Map(), missing = [];
for (const s of subjects) {
  const it = items.get(s.key);
  if (!it) { missing.push(s.key); continue; }
  if (!byFam.has(it.family)) byFam.set(it.family, []);
  byFam.get(it.family).push({ item: { key: it.key, name: it.name, text: it.text ?? null, realm: it.realm ?? null, ...(it.also?.length ? { also: it.also } : {}) }, subject: s.subject });
}
let n = Number(first.slice(1));
const made = [];
// Owner answer 232: one icon per request. Each family's repairs become one batch per lane, every sheet in it holding one item.
for (const [family, list] of byFam) {
  const groups = lanes.map(() => []);
  list.forEach((x, i) => groups[i % lanes.length].push(x));
  for (const [g, chunk] of groups.entries()) {
    if (!chunk.length) continue;
    const id = `b${String(n++).padStart(3, '0')}`;
    if (existsSync(path.join(BATCHES, `${id}.json`))) throw new Error(`${id} exists already`);
    const sheets = singles(chunk).map(([x]) => ({ sheet: `${family.replace(/_/g, '-')}-repair-${String(++repairN).padStart(2, '0')}`, keys: [x.item.key], items: [x.item] }));
    writeFileSync(path.join(BATCHES, `${id}.json`), JSON.stringify({ batch: id, lane: lanes[g], family, method: 'icon', single: true, note: `Repairs of held ${family} icons, one per request (answer 232), subjects from ${path.basename(subjFile)}; an accepted repair replaces the held icon.`, sheets }, null, 1) + '\n');
    writeFileSync(path.join(BATCHES, `${id}.subjects.json`), JSON.stringify(chunk.map(x => ({ key: x.item.key, subject: x.subject })), null, 1) + '\n');
    made.push(`${id} ${lanes[g]} ${sheets.map(s => s.sheet).join(' ')}`);
  }
}
console.log(made.join('\n'));
if (missing.length) console.log(`not in any icon batch: ${missing.join(', ')}`);
