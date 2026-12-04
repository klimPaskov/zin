// The preview renders' queue (tools/ui_preview/render_queue.mjs): run with `node --test tools/ui_preview/render_queue.test.mjs`.
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { ticketName, joinQueue, leaveQueue, liveTickets, waitForTurn } from './render_queue.mjs';

const dir = () => mkdtempSync(path.join(tmpdir(), 'zin-render-queue-'));
const BOOT = 1_000_000_000_000;

test('tickets sort by arrival, the pid breaks a tie, and the oldest live one is first', () => {
  const d = dir();
  joinQueue(d, 300, BOOT + 5000);
  joinQueue(d, 200, BOOT + 1000);
  joinQueue(d, 100, BOOT + 5000);
  assert.deepEqual(liveTickets(d, { alive: () => true, boot: BOOT }), [ticketName(BOOT + 1000, 200), ticketName(BOOT + 5000, 100), ticketName(BOOT + 5000, 300)]);
  rmSync(d, { recursive: true });
});

test('a dead owner\'s ticket, a pre-boot ticket and a stray file are dropped from the folder', () => {
  const d = dir();
  joinQueue(d, 111, BOOT - 60_000);
  joinQueue(d, 222, BOOT + 1000);
  joinQueue(d, 333, BOOT + 2000);
  writeFileSync(path.join(d, 'notes.txt'), 'not a ticket');
  assert.deepEqual(liveTickets(d, { alive: pid => pid === 333, boot: BOOT }), [ticketName(BOOT + 2000, 333)]);
  assert.deepEqual(readdirSync(d), [ticketName(BOOT + 2000, 333)]);
  rmSync(d, { recursive: true });
});

test('a render waits until the tickets before it are gone, in arrival order', () => {
  const d = dir();
  const first = joinQueue(d, 10, BOOT + 1000), second = joinQueue(d, 20, BOOT + 2000);
  let polls = 0;
  const sleep = () => { polls++; leaveQueue(d, first); };
  const opts = { alive: () => true, boot: BOOT, sleep };
  assert.equal(waitForTurn(d, first, opts), true);
  assert.equal(polls, 0);
  assert.equal(waitForTurn(d, second, opts), true);
  assert.equal(polls, 1);
  rmSync(d, { recursive: true });
});

test('a render gives up after its time, and a ticket that was dropped is not waited for', () => {
  const d = dir();
  joinQueue(d, 10, BOOT + 1000);
  const mine = joinQueue(d, 20, BOOT + 2000);
  let clock = 0;
  assert.equal(waitForTurn(d, mine, { alive: () => true, boot: BOOT, sleep: () => { clock += 4000; }, now: () => clock, timeoutMs: 10_000 }), false);
  assert.equal(waitForTurn(d, mine, { alive: pid => pid !== 20, boot: BOOT, sleep: () => assert.fail('must not sleep'), timeoutMs: 10_000 }), false);
  rmSync(d, { recursive: true });
});
