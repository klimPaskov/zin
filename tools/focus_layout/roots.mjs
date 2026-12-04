// Root blocks of today's form: each root, its size, columns, and what opens it (available focus_done / checks).
//   node roots.mjs <design.json>
import fs from 'node:fs';
const d = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const pend = new Set(d.focuses.filter(f => f.needs).map(f => f.key));
for (let ch = true; ch;) { ch = false; for (const f of d.focuses) if (!pend.has(f.key) && (f.prerequisite ?? []).some(g => g.length && g.every(k => pend.has(k)))) { pend.add(f.key); ch = true; } }
const live = d.focuses.filter(f => !pend.has(f.key)), by = new Map(live.map(f => [f.key, f]));
const kids = new Map();
for (const f of live) for (const g of f.prerequisite ?? []) for (const k of g) if (by.has(k)) kids.set(k, [...(kids.get(k) ?? []), f.key]);
const roots = live.filter(f => !(f.prerequisite ?? []).some(g => g.some(k => by.has(k))));
console.log('root blocks', roots.length);
for (const r of roots.sort((a, b) => a.y - b.y || a.x - b.x)) {
  const s = new Set(); const w = k => { if (s.has(k)) return; s.add(k); for (const c of kids.get(k) ?? []) w(c); }; w(r.key);
  const xs = [...s].map(k => by.get(k).x);
  const op = JSON.stringify(r.available ?? []).match(/"focus_done":"([a-z_0-9]+)"/g)?.map(m => m.slice(14, -1)).join('|') ?? '';
  const ck = JSON.stringify(r.available ?? []).replace(/"focus_done":"[a-z_0-9]+"/g, '').slice(0, 70);
  console.log(`${r.key} (${r.x},${r.y}) n${s.size} cols ${Math.min(...xs)}-${Math.max(...xs)} opener ${op} ${op ? '' : ck}`);
}
