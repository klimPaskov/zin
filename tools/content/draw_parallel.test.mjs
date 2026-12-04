// Parallel draws per lane (owner answer 210): off until hoi4-imagegen 0.4.7, at most `max` at a time, each job its own sheet.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { perLane, parseJobs, runPool, PARALLEL_FILE } from './assets_bulk/batch.mjs';

test('a CLI older than 0.4.7 always draws one at a time', () => {
  assert.equal(perLane('0.4.6'), 1);
  assert.equal(perLane('0.4.5'), 1);
});

test('from 0.4.7 a lane runs the configured number, capped at max', () => {
  const conf = JSON.parse(readFileSync(PARALLEL_FILE, 'utf8'));
  const want = Math.max(1, Math.min(conf.perLane ?? 1, conf.max ?? 3));
  assert.equal(perLane('0.4.7', 64 * 1024 ** 3), want);   // with plenty of free memory, so the machine's own memory does not decide the test
  assert.equal(perLane('0.5.0', 64 * 1024 ** 3), want);
  assert.ok(want <= 5); // five per lane since 27 November 2026: three lanes fill the route's learned 15
});

test('jobs are batch:sheet:version', () => {
  assert.deepEqual(parseJobs(['b098:focus-repair-07:1', 'b018:event-026:2']), [
    { batch: 'b098', sheet: 'focus-repair-07', version: 1 }, { batch: 'b018', sheet: 'event-026', version: 2 }]);
  assert.throws(() => parseJobs(['b098 focus-repair-07']));
});

test('the pool never runs more than its limit, keeps job order and reports a failed job without stopping the rest', async () => {
  let live = 0, peak = 0;
  const jobs = [1, 2, 3, 4, 5, 6, 7].map(n => ({ batch: 'b1', sheet: `s${n}`, version: 1, n }));
  const res = await runPool(jobs, 3, async j => {
    live++; peak = Math.max(peak, live);
    await new Promise(r => setTimeout(r, 5 + (j.n % 3) * 5));
    live--;
    if (j.n === 4) throw new Error('gate refused');
    return { sheet: j.sheet, gate: 'pass' };
  });
  assert.equal(peak, 3);
  assert.deepEqual(res.map(r => r.sheet), jobs.map(j => j.sheet));
  assert.match(res[3].error, /gate refused/);
});
