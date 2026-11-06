// Picks the best candidate of each tree and writes its positions into docs/design/focus/<id>.json, keeping each file's
// format: own focuses get "x" and "y", a copied module gets root_at for its root and positions for its other focuses.
//   node tools/focus_layout/apply.mjs <compiled focus dir> <candidate dir>[,<candidate dir>...] [zin_<tree id> ...]
// A candidate file may carry "moves": [[compiled id, x, y], ...], applied on top of its nodes (hand corrections).
import fs from 'node:fs';
import path from 'node:path';
import { loadPlan, score, better } from './layout.mjs';
import { FOCUS_DIR, readTrees, moduleRoot, pinnedFocuses } from './trees.mjs';

const [from, dirs, ...only] = process.argv.slice(2);
const trees = readTrees();
const pinned = pinnedFocuses();
for (const tree of trees) {
  const compiled = `zin_${tree.id}`;
  if (only.length && !only.includes(compiled)) continue;
  const plan = loadPlan(path.join(from, `${compiled}.txt`), compiled);
  let best;
  for (const d of dirs.split(',')) {
    const file = path.join(d, `${compiled}.json`);
    if (!fs.existsSync(file)) continue;
    const c = JSON.parse(fs.readFileSync(file, 'utf8'));
    const at = new Map(c.nodes.map(([id, x, y]) => [id, { id, x, y }]));
    for (const [id, x, y] of c.moves ?? []) at.set(id, { id, x, y });
    const nodes = [...at.values()];
    const s = score(plan, nodes, pinned);
    if (!best || better(s.tuple, best.s.tuple)) best = { s, nodes, d };
  }
  if (!best) { console.log(tree.id, 'no candidate'); continue; }
  const pos = new Map(best.nodes.map(n => [n.id, [n.x, n.y]]));
  const file = path.join(FOCUS_DIR, `${tree.id}.json`);
  const parts = fs.readFileSync(file, 'utf8').split(/(\r?\n)/);
  const lines = parts.filter((_, j) => j % 2 === 0), ends = parts.filter((_, j) => j % 2 === 1);
  for (const f of tree.focuses) {
    const p = pos.get(`${compiled}_${f.key}`);
    if (!p) throw new Error(`${tree.id}: no position for ${f.key}`);
    const i = lines.findIndex(l => l.includes(`"key":"${f.key}"`) || l.includes(`"key": "${f.key}"`));
    if (i < 0) throw new Error(`${tree.id}: the line of ${f.key} is missing`);
    const one = /("x":\s*)-?\d+(,\s*"y":\s*)\d+/;
    if (one.test(lines[i])) { lines[i] = lines[i].replace(one, `$1${p[0]}$2${p[1]}`); continue; }
    // A focus written over several lines: its first "x" and "y" members before the next focus.
    let end = lines.findIndex((l, j) => j > i && /"key":/.test(l)); if (end < 0) end = lines.length;
    const xi = lines.findIndex((l, j) => j > i && j < end && /^\s*"x":\s*-?\d+/.test(l));
    const yi = lines.findIndex((l, j) => j > i && j < end && /^\s*"y":\s*\d+/.test(l));
    if (xi < 0 || yi < 0) throw new Error(`${tree.id}: ${f.key} has no x and y`);
    lines[xi] = lines[xi].replace(/("x":\s*)-?\d+/, `$1${p[0]}`);
    lines[yi] = lines[yi].replace(/("y":\s*)\d+/, `$1${p[1]}`);
  }
  for (const cp of tree.copy ?? []) {
    const { mod, root } = moduleRoot(trees, cp);
    const at = k => { const p = pos.get(`${compiled}_${k}`); if (!p) throw new Error(`${tree.id}: no position for copied ${k}`); return p; };
    const positions = Object.fromEntries(mod.filter(f => f !== root).map(f => [f.key, at(f.key)]));
    const entry = { from: cp.from, module: cp.module, root_at: at(root.key), ...(cp.root_prerequisite ? { root_prerequisite: cp.root_prerequisite } : {}), positions };
    const i = lines.findIndex(l => l.includes(`"from":"${cp.from}"`) && l.includes(`"module":"${cp.module}"`));
    if (i < 0) throw new Error(`${tree.id}: the copy line of ${cp.module} is missing`);
    lines[i] = lines[i].match(/^\s*/)[0] + JSON.stringify(entry) + (lines[i].trimEnd().endsWith(',') ? ',' : '');
  }
  const text = lines.map((l, j) => l + (ends[j] ?? '')).join('');
  JSON.parse(text);
  fs.writeFileSync(file, text);
  console.log(tree.id, path.basename(best.d), best.s.verdict, best.s.report.scorecard.filter(s => s.status !== 'ok').map(s => s.id).join(' '));
}
