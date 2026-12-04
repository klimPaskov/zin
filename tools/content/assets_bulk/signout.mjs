// Bulk asset redraw: waiting out a ChatGPT sign-out in the draw route (coordinator decision D-143, hoi4-imagegen 0.4.8: on a
// revocation the tool opens the sign-in page once and listens up to an hour, and the owner signs in himself). A lane that meets a
// sign-out does not fail: it waits, checking hoi4.image_status every two minutes for up to an hour, and continues the same draw with
// the same idempotency key once the route shows signed in with no revocation. The first lane to meet it writes the marker
// (docs/plans/assets_bulk/.signout, gitignored, holding the revocation time) and tells the assets lead, who tells the lead once;
// every other lane sees the marker and only waits; the first lane to resume removes it. The first lane also starts the CLI's login
// once (startLogin), which opens the sign-in page for the owner. Nobody else signs in, clicks the consent or
// edits the tool's state files.
import { readFileSync, writeFileSync, unlinkSync } from 'node:fs';
import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
export const MARKER = path.join(ROOT, 'docs/plans/assets_bulk/.signout');
export const WAIT = { intervalMs: 2 * 60 * 1000, maxMs: 60 * 60 * 1000 };

// Whether a tool error is a sign-out or revocation (provider_auth, token_revoked, requires_authorization, "signed out").
export function isSignOut(text) {
  return /provider_auth|token_revoked|requires_authorization|signed out by the server|not signed in|waiting for sign-in/i.test(String(text ?? ''));
}

// The revocation time the tool reports, when it reports one.
export function revokedAt(text) {
  return String(text ?? '').match(/revoked at (\d{4}-\d\d-\d\dT[\d:.]+Z)/)?.[1] ?? null;
}

// Whether a hoi4.image_status result shows the ChatGPT route signed in with no revocation.
export function signedIn(status) {
  const c = status?.chatgpt_login;
  return !!c && c.signed_in === true && c.route?.revoked !== true && !/waiting for sign-in/i.test(JSON.stringify(c.state ?? ''));
}

// Claims the marker: true for the first lane (which writes it and tells the assets lead), false when another lane already has.
// The create is exclusive ('wx'), so two lanes meeting the same sign-out at once cannot both claim it.
export function claimMarker(info, file = MARKER) {
  try { writeFileSync(file, JSON.stringify({ at: new Date().toISOString(), ...info }, null, 1) + '\n', { flag: 'wx' }); return true; }
  catch (e) { if (e.code === 'EEXIST') return false; throw e; }
}

// The owner's rule (27 November 2026): "we agreed that the login would be automatic if we logged out." hoi4-imagegen 0.4.8 opens the
// sign-in page only from an MCP server that meets the sign-out, and the lanes draw through the CLI, so the lane that claims the marker
// starts the CLI's own `login` once per sign-out: it opens the ChatGPT sign-in page in the owner's browser and waits there for him.
// Nothing is typed or clicked for him. The marker records the start, so a second call (or another lane) never starts it again.
export function startLogin({ exe, spawnFn = spawn, file = MARKER, log = () => {} }) {
  const m = readMarker(file);
  if (!m || m.login_started_at) return false;
  const child = spawnFn(exe, ['login', '--json'], { cwd: ROOT, detached: true, stdio: 'ignore' });
  child?.unref?.();
  writeFileSync(file, JSON.stringify({ ...m, login_started_at: new Date().toISOString(), login_pid: child?.pid ?? null }, null, 1) + '\n');
  log(`SIGN-IN PAGE OPENED: started \`hoi4-imagegen login\` (pid ${child?.pid ?? '?'}); the owner signs in in his browser`);
  return true;
}
export function readMarker(file = MARKER) {
  try { return JSON.parse(readFileSync(file, 'utf8')); } catch { return null; }
}
export function clearMarker(file = MARKER) {
  try { unlinkSync(file); return true; } catch { return false; }
}

const sleepSync = ms => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);

// Waits until the route is signed in again. `status` returns a hoi4.image_status result (or throws); returns
// { ok: true, waitedMs } when signed in, { ok: false, waitedMs } when maxMs passes. `sleep` and `now` are injectable for the test.
export function waitForSignIn({ status, intervalMs = WAIT.intervalMs, maxMs = WAIT.maxMs, sleep = sleepSync, now = Date.now, log = () => {} }) {
  const start = now();
  for (;;) {
    let s = null;
    try { s = status(); } catch (e) { log(`status check failed: ${String(e.message ?? e).slice(0, 200)}`); }
    if (signedIn(s)) return { ok: true, waitedMs: now() - start };
    if (now() - start + intervalMs > maxMs) return { ok: false, waitedMs: now() - start };
    log(`waiting for the owner to sign in (${Math.round((now() - start) / 60000)} of ${Math.round(maxMs / 60000)} minutes)`);
    sleep(intervalMs);
  }
}
