// Parents of today's form whose place is off the centre of their children (the lead's rule: at most about 1.5 columns),
// and each root's drift: how far its block's body (rows below the root) is centred away from the root.
//   node offs.mjs <design.json> [limit=1.5]
import fs from 'node:fs';
const d = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')), lim = +(process.argv[3] ?? 1.5);
const pend = new Set(d.focuses.filter(f => f.needs).map(f => f.key));
for (let ch = true; ch;) { ch = false; for (const f of d.focuses) if (!pend.has(f.key) && (f.prerequisite ?? []).some(g => g.length && g.every(k => pend.has(k)))) { pend.add(f.key); ch = true; } }
const by = new Map(d.focuses.map(f => [f.key, f]));
const kids = new Map();
// own children only: a focus whose live prerequisites are one group of one parent (a join sits between its members)
for (const f of d.focuses) if (!pend.has(f.key)) { const gs = (f.prerequisite ?? []).map(g => g.filter(k => !pend.has(k))).filter(g => g.length); if (gs.length === 1 && gs[0].length === 1) kids.set(gs[0][0], [...(kids.get(gs[0][0]) ?? []), f.key]); }
const out = [];
for (const [p, ks] of kids) {
  const xs = ks.map(k => by.get(k).x), c = (Math.min(...xs) + Math.max(...xs)) / 2, off = Math.abs(by.get(p).x - c);
  out.push([off, p]);
}
out.sort((a, b) => b[0] - a[0]);
console.log('worst offset', out[0]?.[0] ?? 0, 'over', lim + ':', out.filter(o => o[0] > lim).map(([o, p]) => `${p} ${o}`).join(', ') || 'none');
// drift: a root's subtree centre against the root's column
const sub = k => { const s = new Set(); const w = x => { if (s.has(x)) return; s.add(x); for (const c of kids.get(x) ?? []) w(c); }; w(k); return s; };
const drift = [];
for (const f of d.focuses) if (!pend.has(f.key) && !(f.prerequisite ?? []).length) {
  const s = [...sub(f.key)].map(k => by.get(k)); if (s.length < 6) continue;
  const xs = s.map(q => q.x), c = (Math.min(...xs) + Math.max(...xs)) / 2;
  drift.push([Math.abs(c - f.x), f.key]);
}
drift.sort((a, b) => b[0] - a[0]);
console.log('root drift', drift.slice(0, 5).map(([o, k]) => `${k} ${o}`).join(', '));
