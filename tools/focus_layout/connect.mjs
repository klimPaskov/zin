// Hangs root chapters from a trunk: each child gets prerequisite [[parent]] and loses focus_done(parent) from available
// (a child whose opener is another focus keeps that opener in available: the trunk adds a step, the logic stays).
//   node connect.mjs <design.json> child=parent [child=parent ...]
import fs from 'node:fs';
const file = process.argv[2], text = fs.readFileSync(file, 'utf8'), d = JSON.parse(text);
const by = new Map(d.focuses.map(f => [f.key, f])), changed = new Set();
for (const a of process.argv.slice(3)) {
  const [c, p] = a.split('='), f = by.get(c);
  if (!f || !by.has(p)) throw new Error('unknown ' + a);
  f.prerequisite = [[p]];
  if (f.available) { f.available = f.available.filter(x => JSON.stringify(x) !== JSON.stringify({ focus_done: p })); if (!f.available.length) delete f.available; }
  changed.add(c);
}
const lines = text.split('\n');
for (const k of changed) {
  const i = lines.findIndex(l => l.includes(`{"key":"${k}",`));
  const comma = lines[i].trimEnd().endsWith(','), indent = lines[i].match(/^\s*/)[0];
  lines[i] = indent + JSON.stringify(by.get(k)) + (comma ? ',' : '');
}
const out = lines.join('\n'); JSON.parse(out); fs.writeFileSync(file, out);
console.log('connected', changed.size);
