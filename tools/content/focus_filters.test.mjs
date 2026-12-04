// Every focus of every tree carries at least one search filter (K189, 27 November 2026; hoi4-focus-trees: "every focus has accurate
// search-filter tags"). The trees are read as the game gets them: docs/design/focus/, focus_kinds_b/ and focus_kinds_c/, with every copy
// block expanded, so a regional tree's copied focuses take their filters from the shared tree they come from.
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readTreeFiles, expandCopies } from './lib/focus_model.mjs';
import { FILTER_TOKENS } from './lib/focus_schema.mjs';

const ZIN = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const DIRS = ['focus', 'focus_kinds_b', 'focus_kinds_c'].map(d => path.join(ZIN, 'docs', 'design', d));

test('Every focus of every tree has at least one search filter, and every filter is a known one', async () => {
  const files = (await Promise.all(DIRS.map(readTreeFiles))).flat();
  assert.deepEqual(files.filter(f => f.error).map(f => `${f.name}: ${f.error}`), []);
  const { trees, problems } = expandCopies(files.map(f => f.data));
  assert.deepEqual(problems, []);
  assert(trees.size > 100, `${trees.size} trees read`);
  const missing = [], unknown = [];
  for (const t of trees.values()) for (const f of t.focuses) {
    if (!f.filters?.length) missing.push(`${t.id}.${f.key}`);
    for (const x of f.filters ?? []) if (!(x in FILTER_TOKENS)) unknown.push(`${t.id}.${f.key}: ${x}`);
  }
  assert.deepEqual(missing, [], `${missing.length} focuses have no search filter`);
  assert.deepEqual(unknown, []);
});
