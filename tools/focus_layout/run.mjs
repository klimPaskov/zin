// Lays out compiled focus trees and writes one candidate per tree.
//   node tools/focus_layout/run.mjs <compiled focus dir> <out dir> <iterations> <seeds> [zin_<tree id> ...]
// SLACK=<rows> sets the authored gap kept under a parent (default 3). Without tree ids every zin_*.txt tree is run.
import fs from 'node:fs';
import path from 'node:path';
import { loadPlan, bestOf, score } from './layout.mjs';
import { pinnedFocuses } from './trees.mjs';

const [from, out, iters, seeds, ...only] = process.argv.slice(2);
const trees = only.length ? only : fs.readdirSync(from).filter(f => /^zin_.*\.txt$/.test(f) && !/interim|bridge|titlebar/.test(f)).map(f => f.slice(0, -4));
const pinned = pinnedFocuses();
fs.mkdirSync(out, { recursive: true });
for (const t of trees) {
  const plan = loadPlan(path.join(from, `${t}.txt`), t);
  const authored = score(plan, plan.focuses.map(f => ({ id: f.id, x: f.position.x, y: f.position.y })), pinned);
  const { nodes, best } = bestOf(plan, pinned, +iters, +seeds);
  const failing = best.report.scorecard.filter(s => s.status !== 'ok').map(s => `${s.id}:${s.status}:${(+s.value).toFixed(2)}`);
  fs.writeFileSync(path.join(out, `${t}.json`), JSON.stringify({ tree: t, authored: authored.verdict, verdict: best.verdict, tuple: best.tuple, failing, nodes: nodes.map(n => [n.id, n.x, n.y]) }));
  console.log(t, authored.verdict, '->', best.verdict, failing.join(' '));
}
