// The queue of the owner-preview renders (tools/ui_preview/README.md, "One render at a time"): a first-in, first-out line of tickets, so no lane
// starves while four lanes requeue many windows. render.mjs joins it, waits until its ticket is the oldest live one, takes its heavy slot,
// and only then the render lock, so the lock is held while a render renders, never while it waits for a slot.
//
// A ticket is a file in C:/zpv/.render-queue named `<ms since 1970, 14 digits>-<pid>`: names sort by arrival, the pid breaks a tie. A ticket
// is dropped when its process is gone, and when it was written before the last boot (Windows hands a dead owner's pid to a new process after a
// restart, so the pid alone looks alive). A render leaves the queue when it exits, on a signal and on a crash.
import { mkdirSync, writeFileSync, readdirSync, rmSync } from 'node:fs';
import { uptime } from 'node:os';
import path from 'node:path';

export const QUEUE = 'C:/zpv/.render-queue';
const TICKET = /^(\d{14})-(\d+)$/;

export const ticketName = (ms, pid) => `${String(ms).padStart(14, '0')}-${pid}`;
export const bootTime = (now = Date.now(), up = uptime()) => now - up * 1000;
export const pidAlive = pid => { try { process.kill(pid, 0); return true; } catch (e) { return e.code === 'EPERM'; } };

// The tickets that still count, oldest first; the others (not a ticket's name, owner gone, written before the boot) are removed from the folder.
export function liveTickets(dir, { alive = pidAlive, boot = bootTime() } = {}) {
  mkdirSync(dir, { recursive: true });
  const live = [];
  for (const name of readdirSync(dir)) {
    const m = TICKET.exec(name);
    if (!m || Number(m[1]) < boot || !alive(Number(m[2]))) { rmSync(path.join(dir, name), { recursive: true, force: true }); continue; }
    live.push(name);
  }
  return live.sort();
}

// Take a place at the back of the line; returns the ticket's name.
export function joinQueue(dir, pid = process.pid, now = Date.now()) {
  mkdirSync(dir, { recursive: true });
  const name = ticketName(now, pid);
  writeFileSync(path.join(dir, name), `${pid}\n`);
  return name;
}

export const leaveQueue = (dir, name) => { if (name) rmSync(path.join(dir, name), { force: true }); };

// Wait until `name` is the oldest live ticket; false when `timeoutMs` passes first. `sleep` and `now` are injectable for the test.
export function waitForTurn(dir, name, { sleep, timeoutMs = 8 * 3600e3, now = Date.now, pollMs = 5000, alive, boot } = {}) {
  for (const t0 = now(); ;) {
    const live = liveTickets(dir, { alive, boot });
    if (live[0] === name) return true;
    if (!live.includes(name)) return false;
    if (now() - t0 > timeoutMs) return false;
    sleep(pollMs);
  }
}
