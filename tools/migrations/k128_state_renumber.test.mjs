// The K128 state renumber (k128_state_renumber.mjs): the plan moves the highest ids into the holes, in order, and refuses
// a layout it cannot close; once applied, every moved state carries its new id and name key everywhere the map lane owns.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { planMoves, APPLIED } from './k128_state_renumber.mjs';

const ZIN = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

test('the highest ids move into the holes, lowest hole first', () => {
  assert.deepEqual(planMoves([1, 2, 4, 5, 7, 8, 9]), [{ from: 8, to: 3 }, { from: 9, to: 6 }]);
  assert.deepEqual(planMoves([1, 2, 3]), []);
});

test('a hole above the line the moves would leave is refused', () => {
  // ids 1, 3, 4: one hole (2) and the highest id (4) fills it; ids 1, 4: holes 2, 3 and only id 4 above the line 2
  assert.deepEqual(planMoves([1, 3, 4]), [{ from: 4, to: 2 }]);
  assert.throws(() => planMoves([1, 4]));
});

test('once applied, every moved state carries its new id, file name and name key', { skip: !existsSync(path.join(ZIN, APPLIED)) }, () => {
  const { moves } = JSON.parse(readFileSync(path.join(ZIN, APPLIED), 'utf8'));
  const files = readdirSync(path.join(ZIN, 'history/states'));
  const names = readFileSync(path.join(ZIN, 'localisation/replace/world_l_english.yml'), 'utf8');
  for (const { from, to } of moves) {
    assert.ok(!files.some(f => f.startsWith(`${from}-`)), `no state file is left under ${from}`);
    const f = files.find(x => x.startsWith(`${to}-`));
    assert.ok(f, `a state file carries ${to}`);
    const t = readFileSync(path.join(ZIN, 'history/states', f), 'utf8');
    assert.match(t, new RegExp(`\\bid\\s*=\\s*${to}\\b`));
    assert.match(t, new RegExp(`name\\s*=\\s*"STATE_${to}"`));
    assert.match(names, new RegExp(`^\\s*STATE_${to}:`, 'm'));
  }
});
