// The hold for image runners outside batch.mjs (finding of 4 December 2026): the painted men's runner checked HOLD.json only before a
// new request, never wrote it on a limit, and let a call already in flight run on. The hoi4-imagegen CLI retries a call itself after a
// 429 (retry_after about 30 s, then longer), so one call that started before the hold kept sending requests and drew 429s for eight
// minutes after the hold (heir_ulanel_behind, 17:14:39Z to 17:22:54Z).
//
// runWatched runs one CLI call and polls the hold while it is in flight; once the hold appears it gives the call a short grace to
// return on its own, then kills its whole process tree and reports `killed`, so the runner can retire the call's idempotency key
// (hoi4.image_cancel with abandon) instead of leaving an unknown outcome. writeHold writes the hold the way batch.mjs draw() does.
// ROUTE_TOTAL is the ChatGPT-login route's limit for every ZIN drawer together (answers 405 and 406, the lead: 10): a runner's own
// in-flight count is its share of that total and may never exceed it.
import { existsSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

export const ROUTE_TOTAL = 10;
export const WATCH = { pollMs: 3000, graceMs: 30000 };

export function writeHold(holdFile, info) {
  if (existsSync(holdFile)) return false;
  writeFileSync(holdFile, JSON.stringify({ at: new Date().toISOString(), ...info }, null, 1) + '\n');
  return true;
}

// Kills a child and everything it started: on Windows the CLI's own children outlive a plain kill.
export function killTree(child) {
  if (process.platform === 'win32') spawnSync('taskkill', ['/PID', String(child.pid), '/T', '/F'], { windowsHide: true });
  else child.kill('SIGKILL');
}

// start() returns a spawned ChildProcess. Resolves { text, code, killed } once the child has closed.
export function runWatched(start, { holdFile, pollMs = WATCH.pollMs, graceMs = WATCH.graceMs, kill = killTree, onHold = () => {} }) {
  return new Promise((resolve) => {
    const child = start();
    let text = '', killed = false, graceTimer = null;
    child.stdout?.on('data', d => { text += d; });
    child.stderr?.on('data', d => { text += d; });
    const poll = setInterval(() => {
      if (graceTimer || !existsSync(holdFile)) return;
      onHold();
      graceTimer = setTimeout(() => { killed = true; kill(child); }, graceMs);
    }, pollMs);
    child.on('close', code => {
      clearInterval(poll);
      if (graceTimer) clearTimeout(graceTimer);
      resolve({ text, code, killed });
    });
  });
}
