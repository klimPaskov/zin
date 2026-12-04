// The hold watch for runners outside batch.mjs (4 December 2026): a call in flight when the hold appears is given its grace and then
// killed; a call that returns in its grace is left alone; no hold means no kill; the hold is written once; the route total is 10.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { spawn } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
import { runWatched, writeHold, ROUTE_TOTAL } from './assets_bulk/hold_watch.mjs';

const tmp = () => mkdtempSync(path.join(os.tmpdir(), 'hold-watch-'));
// A stand-in for a CLI call that runs `ms` milliseconds, then prints a reply.
const call = ms => () => spawn(process.execPath, ['-e', `setTimeout(() => console.log('{"generated": true}'), ${ms})`]);
const kill = c => c.kill();

test('a call in flight when the hold appears is killed after its grace', async () => {
  const d = tmp(), hold = path.join(d, 'HOLD.json');
  let seen = 0;
  setTimeout(() => writeFileSync(hold, '{}'), 150);
  const t0 = Date.now();
  const r = await runWatched(call(10000), { holdFile: hold, pollMs: 50, graceMs: 200, kill, onHold: () => { seen++; } });
  assert.equal(r.killed, true);
  assert.equal(seen, 1);
  assert.ok(Date.now() - t0 < 5000);
});

test('a call that returns inside its grace is not killed', async () => {
  const d = tmp(), hold = path.join(d, 'HOLD.json');
  writeFileSync(hold, '{}');
  const r = await runWatched(call(300), { holdFile: hold, pollMs: 50, graceMs: 5000, kill });
  assert.equal(r.killed, false);
  assert.match(r.text, /generated/);
  assert.equal(r.code, 0);
});

test('without a hold the call runs to its end', async () => {
  const d = tmp();
  const r = await runWatched(call(300), { holdFile: path.join(d, 'HOLD.json'), pollMs: 50, graceMs: 100, kill });
  assert.equal(r.killed, false);
  assert.match(r.text, /generated/);
});

test('the hold is written once and keeps the first reason', () => {
  const d = tmp(), hold = path.join(d, 'HOLD.json');
  assert.equal(writeHold(hold, { reason: 'first' }), true);
  assert.equal(writeHold(hold, { reason: 'second' }), false);
  assert.ok(existsSync(hold));
  assert.equal(JSON.parse(readFileSync(hold, 'utf8')).reason, 'first');
});

test('the route total is ten', () => {
  assert.equal(ROUTE_TOTAL, 10);
});
