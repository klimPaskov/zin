// Where a regional focus tree's detached blocks stand (the K189 layout rule of 19 November 2026,
// docs/plans/focus_layout/regional_shared_k189.md): a parentless block below row 0 stands exactly one empty row under the deepest
// focus above it in its own columns plus one either side. Blocks that share focuses (several roots feeding one end) are one block,
// judged by its top row. Row 0 holds the opening blocks. The trees are read as the game gets them, with their copied modules.
//   node --test tools/content/focus_regional_rows.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { expandCopies } from './lib/focus_model.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const DIR = path.join(here, '../../docs/design/focus');
const all = readdirSync(DIR).filter(f => f.endsWith('.json')).map(f => JSON.parse(readFileSync(path.join(DIR, f), 'utf8')));
const trees = [...expandCopies(all).trees.values()].filter(t => t.id.startsWith('regional_'));

// The detached blocks of a tree: each parentless focus below row 0 with everything that hangs from it, blocks that share a focus
// merged into one.
export function detachedBlocks(focuses) {
  const kids = new Map();
  for (const f of focuses) for (const g of f.prerequisite ?? []) for (const p of g) (kids.get(p) ?? kids.set(p, []).get(p)).push(f);
  const blocks = focuses.filter(f => !(f.prerequisite ?? []).length && f.y > 0).map(h => {
    const seen = new Set([h.key]), queue = [h];
    while (queue.length) for (const c of kids.get(queue.shift().key) ?? []) if (!seen.has(c.key)) { seen.add(c.key); queue.push(c); }
    return seen;
  });
  for (let merged = true; merged;) {
    merged = false;
    for (let i = 0; i < blocks.length && !merged; i++) for (let j = i + 1; j < blocks.length && !merged; j++)
      if ([...blocks[i]].some(k => blocks[j].has(k))) { blocks[i] = new Set([...blocks[i], ...blocks[j]]); blocks.splice(j, 1); merged = true; }
  }
  return blocks;
}

test('The regional trees are read', () => assert(trees.length >= 70, `${trees.length} trees`));

test('A detached block stands one empty row under the deepest focus above it, in its own columns plus one either side', () => {
  let checked = 0;
  for (const t of trees) for (const block of detachedBlocks(t.focuses)) {
    const own = t.focuses.filter(f => block.has(f.key)), top = Math.min(...own.map(f => f.y));
    const lo = Math.min(...own.map(f => f.x)) - 1, hi = Math.max(...own.map(f => f.x)) + 1;
    const above = t.focuses.filter(f => !block.has(f.key) && f.x >= lo && f.x <= hi && f.y < top);
    assert(above.length, `${t.id}: the block of ${[...block][0]} has nothing above it`);
    assert.equal(top, Math.max(...above.map(f => f.y)) + 2, `${t.id}: the block of ${[...block][0]} starts on row ${top}`);
    checked++;
  }
  assert(checked >= 40, `${checked} blocks`);
});
