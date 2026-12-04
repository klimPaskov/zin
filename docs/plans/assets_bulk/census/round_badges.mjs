// Round-badge census (the lead, answer 408, 4 December 2026): per focus tree, the focuses on their own accepted cut-out badge, on an
// accepted round medallion, and on the old round catalog icon (drawn and awaiting review, in a batch, or not planned). Reads
// docs/design/focus, focus_kinds_b and focus_kinds_c with copies expanded, and tools/content/data/focus_art_cells.json.
//   node docs/plans/assets_bulk/census/round_badges.mjs > out.json
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { expandCopies } from '../../../../tools/content/lib/focus_model.mjs';
import { focusIconKey, shippedKeys } from '../../../../tools/content/modules/focus_art.mjs';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../..');
const cells = JSON.parse(readFileSync(ROOT + '/tools/content/data/focus_art_cells.json', 'utf8')).sheets;
// sheet -> drawn (a review.jpg in any batch dir)
const B = ROOT + '/docs/assets/assets_bulk/batches', drawn = new Set();
for (const b of readdirSync(B)) { const d = path.join(B, b); try { for (const s of readdirSync(d)) if (existsSync(path.join(d, s, s + '.review.jpg'))) drawn.add(s); } catch {} }
// sheet -> batch plan (in a batches/*.json)
const PB = ROOT + '/docs/plans/assets_bulk/batches', inBatch = new Map();
for (const f of readdirSync(PB).filter(f => /^b\d+\.json$/.test(f))) { try { const j = JSON.parse(readFileSync(path.join(PB, f), 'utf8')); for (const s of j.sheets ?? []) inBatch.set(s.sheet ?? s.name ?? s, f.slice(0, -5)); } catch {} }
const acc = new Map();
for (const s of cells) for (const k of shippedKeys(s)) if (!acc.has(k) || s.method === 'badge') acc.set(k, s.method);
const state = new Map(); // key -> drawn | batched | planned
for (const s of cells) if (s.status !== 'accepted') for (const k of s.keys) {
  const st = drawn.has(s.sheet) ? 'drawn' : inBatch.has(s.sheet) ? 'batched' : 'planned';
  const rank = { drawn: 3, batched: 2, planned: 1 };
  if (!state.has(k) || rank[st] > rank[state.get(k)]) state.set(k, st);
}
const rows = [], glob = new Map();
for (const dir of ['focus', 'focus_kinds_b', 'focus_kinds_c']) {
  const D = path.join(ROOT, 'docs/design', dir);
  const trees = readdirSync(D).filter(f => f.endsWith('.json')).map(f => JSON.parse(readFileSync(path.join(D, f), 'utf8'))).filter(t => t.id && Array.isArray(t.focuses));
  for (const t of expandCopies(trees).trees.values()) {
    const r = { tree: t.id, dir, tier: t.tier, n: 0, badge: 0, medallion: 0, drawn: 0, batched: 0, planned: 0, none: 0 };
    for (const f of t.focuses) {
      r.n++; const key = focusIconKey(t.id, f.key), m = acc.get(key);
      if (m === 'badge') r.badge++; else if (m) r.medallion++; else { const st = state.get(key) ?? 'none'; r[st]++; glob.set(key, st); }
    }
    rows.push(r);
  }
}
const g = {}; for (const v of glob.values()) g[v] = (g[v] ?? 0) + 1;
console.log(JSON.stringify({ rows, uniqueToDraw: g, uniqueTotal: glob.size }));
