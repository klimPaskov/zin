// Brings the focus positions of the spec tables (docs/specs/05_focus_trees/{major,shared,regional}/*.md) and the grid
// constants of the focus tests in step with docs/design/focus/*.json.
//   node tools/focus_layout/sync.mjs [--check]
// A spec line is updated when it is a table row with a focus key of the tree its section describes and an "x,y" cell
// (or "x" and "y" columns), or a bullet "- `key` Name (x,y; ...)". Branch column ranges are not touched.
import fs from 'node:fs';
import path from 'node:path';
import { ZIN, readTrees, positions } from './trees.mjs';

const check = process.argv.includes('--check');
const pos = positions();
const byCountry = new Map();
for (const t of readTrees()) for (const c of t.countries) if (!byCountry.has(c.toLowerCase())) byCountry.set(c.toLowerCase(), t.id);
let changed = 0;
const write = (file, text, before) => { if (text !== before) { changed++; if (!check) fs.writeFileSync(file, text); } };

const specDir = path.join(ZIN, 'docs/specs/05_focus_trees');
for (const sub of ['major', 'shared', 'regional']) for (const f of fs.readdirSync(path.join(specDir, sub)).filter(x => x.endsWith('.md'))) {
  const file = path.join(specDir, sub, f), before = fs.readFileSync(file, 'utf8');
  const parts = before.split(/(\r?\n)/);
  const lines = parts.filter((_, j) => j % 2 === 0), ends = parts.filter((_, j) => j % 2 === 1);
  let cur = sub === 'regional' ? null : f.slice(0, -3), xy = null;
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (sub === 'regional' && /^#{1,3} /.test(l)) {
      // A heading that names a tree (by id, by the id of its name, or by its country) starts that tree's section.
      const m = l.match(/regional_[a-z0-9_]+/);
      const name = l.replace(/^#+\s*/, '').replace(/\(.*\)/, '').replace(/`.*`/, '').replace(/^\d+\.\s*/, '').trim().toLowerCase();
      const byName = 'regional_' + name.replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
      if (m && pos.has(m[0])) cur = m[0];
      else if (pos.has(byName)) cur = byName;
      else if (byCountry.get(name)?.startsWith('regional_')) cur = byCountry.get(name);
      continue;
    }
    const p = cur && pos.get(cur);
    if (!p) continue;
    const b = l.match(/^(\s*- `([a-z0-9_]+)`[^(]*\()(\d+)(,\s?)(\d+)/);
    if (b && p.has(b[2])) { const q = p.get(b[2]); lines[i] = l.replace(b[0], `${b[1]}${q.x}${b[4]}${q.y}`); continue; }
    if (!l.startsWith('|')) continue;
    const cells = l.split('|');
    const hx = cells.findIndex(c => c.trim() === 'x'), hy = cells.findIndex(c => c.trim() === 'y');
    if (hx > 0 && hy > 0) { xy = [hx, hy]; continue; }
    const ki = cells.findIndex(c => p.has(c.trim().replace(/`/g, '')));
    if (ki < 0) continue;
    const q = p.get(cells[ki].trim().replace(/`/g, ''));
    if (xy && /^\s*\d+\s*$/.test(cells[xy[0]] ?? '') && /^\s*\d+\s*$/.test(cells[xy[1]] ?? '')) {
      cells[xy[0]] = cells[xy[0]].replace(/\d+/, q.x); cells[xy[1]] = cells[xy[1]].replace(/\d+/, q.y);
    } else {
      const pi = cells.findIndex(c => /^\s*\d+\s*,\s*\d+\s*$/.test(c));
      if (pi < 0) continue;
      const sep = cells[pi].includes(', ') ? ', ' : ',';
      cells[pi] = `${cells[pi].match(/^\s*/)[0]}${q.x}${sep}${q.y}${cells[pi].match(/\s*$/)[0]}`;
    }
    lines[i] = cells.join('|');
  }
  write(file, lines.map((l, j) => l + (ends[j] ?? '')).join(''), before);
}

// Test grid constants: { focuses: n, ..., x: <max x>, y: <max y> } and [country, n, n, n, <max x>, <max y>].
const ext = id => { const p = [...pos.get(id).values()]; return [Math.max(...p.map(q => q.x)), Math.max(...p.map(q => q.y))]; };
const testDir = path.join(ZIN, 'tools/content');
for (const f of ['focus_major_a.test.mjs', 'focus_major_b.test.mjs', 'focus_regional_a.test.mjs', 'focus_regional_d.test.mjs']) {
  const file = path.join(testDir, f), before = fs.readFileSync(file, 'utf8');
  const text = before
    .replace(/^(\s+)([a-z_]+): \{ (focuses: \d+,.*?)x: \d+, y: \d+/gm, (m, ind, id, mid) => { const [x, y] = ext(id); return `${ind}${id}: { ${mid}x: ${x}, y: ${y}`; })
    .replace(/(regional_[a-z_]+): (\[(?:'[^']*'|"[^"]*"), \d+, \d+, \d+), \d+, \d+\]/g, (m, id, head) => { const [x, y] = ext(id); return `${id}: ${head}, ${x}, ${y}]`; });
  write(file, text, before);
}
console.log(check ? `${changed} files out of step` : `${changed} files updated`);
if (check && changed) process.exitCode = 1;
