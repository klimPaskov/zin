// K103 audit inventory: every shipped portrait picture per people (pools, emblems, named, additions rulers and pools).
//   node tools/content/art/portrait-k103-inventory.mjs [out.json]
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
const W = path.join(here, '../data/world');
const j = f => JSON.parse(readFileSync(path.join(W, f), 'utf8'));
const pools = j('portrait_pools.json'), adds = j('portrait_additions.json');
const rows = [];
for (const p of pools.pools) for (const m of p.members) rows.push({ people: p.people, kind: 'pool', id: m.sprite, source: m.source });
for (const e of pools.emblems ?? []) rows.push({ people: e.id.split('_')[0], kind: 'emblem', id: e.id, source: e.source });
for (const n of pools.named) rows.push({ people: 'named', kind: 'named', id: n.id, source: n.source });
for (const r of adds.rulers) rows.push({ people: r.people, kind: 'ruler', id: r.id, source: r.source });
for (const p of adds.pools) rows.push({ people: p.people, kind: 'addpool', id: p.id, source: p.source });
const by = {};
for (const r of rows) by[r.people] = (by[r.people] ?? 0) + 1;
if (process.argv[2]) writeFileSync(process.argv[2], JSON.stringify(rows, null, 1));
console.log(JSON.stringify(by));
console.log(rows.length);
