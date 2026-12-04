// The sign-out wait in the draw route (D-143): a lane waits out a revocation against the tool's status and sends the same request
// again once signed in; the first lane writes the marker and the first to resume removes it; an hour without sign-in stops.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, unlinkSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { waitForSignIn, isSignOut, revokedAt, signedIn, claimMarker, clearMarker, startLogin, MARKER, WAIT } from './assets_bulk/signout.mjs';
import { draw, OUT } from './assets_bulk/batch.mjs';

const OUT_STATUS = ok => ({ chatgpt_login: { signed_in: ok, route: { revoked: !ok } } });
const clock = () => { let t = 0; return { now: () => t, sleep: ms => { t += ms; } }; };

test('a sign-out error is recognised, and its revocation time read', () => {
  const e = 'provider_auth: signed out by the server (token revoked at 2026-11-23T17:34:48Z, code token_revoked)';
  assert.ok(isSignOut(e));
  assert.equal(revokedAt(e), '2026-11-23T17:34:48Z');
  assert.ok(!isSignOut('ledger_error: the ledger chain is broken at its end'));
  assert.ok(signedIn(OUT_STATUS(true)));
  assert.ok(!signedIn(OUT_STATUS(false)));
  assert.ok(!signedIn({ chatgpt_login: { signed_in: true, route: { revoked: false }, state: 'waiting for sign-in' } }));
});

test('the wait checks every two minutes and returns once signed in', () => {
  const c = clock(), seen = [false, false, true];
  let n = 0;
  const r = waitForSignIn({ status: () => OUT_STATUS(seen[n++]), ...c });
  assert.equal(r.ok, true);
  assert.equal(n, 3);
  assert.equal(r.waitedMs, 2 * WAIT.intervalMs);
});

test('the wait stops after an hour without a sign-in', () => {
  const c = clock();
  const r = waitForSignIn({ status: () => OUT_STATUS(false), ...c });
  assert.equal(r.ok, false);
  assert.ok(r.waitedMs <= WAIT.maxMs && r.waitedMs > WAIT.maxMs - 2 * WAIT.intervalMs);
});

test('only the first lane claims the marker', () => {
  clearMarker();
  assert.equal(claimMarker({ batch: 'bX' }), true);
  assert.equal(claimMarker({ batch: 'bY' }), false);
  assert.equal(JSON.parse(readFileSync(MARKER, 'utf8')).batch, 'bX');
  assert.equal(clearMarker(), true);
  assert.equal(existsSync(MARKER), false);
});

test('draw waits out a sign-out and sends the same request again', () => {
  clearMarker();
  const sent = [], logs = [];
  let calls = 0;
  const call = () => {
    calls++;
    sent.push('same');
    if (calls === 1) throw Object.assign(new Error('x'), { stdout: '{"error":{"code":"provider_auth","message":"signed out by the server (token revoked at 2026-11-23T17:34:48Z, code token_revoked)"}}' });
    return JSON.stringify({ generation: { candidates: [{ path: 'docs/assets/x.png', candidate_id: 'c1' }] } });
  };
  const c = clock(), states = [false, true];
  let k = 0;
  const r = draw('b161', 'decision-zin-zol-call-upon-divine', 99, { call, wait: o => waitForSignIn({ ...o, status: () => OUT_STATUS(states[k++]), ...c }), log: m => logs.push(m) });
  assert.equal(r.candidate, 'docs/assets/x.png');
  assert.equal(calls, 2);
  assert.ok(logs.some(m => /SIGN-OUT/.test(m)));
  assert.ok(logs.some(m => /removed the sign-out marker/.test(m)));
  assert.equal(existsSync(MARKER), false);
  const f = path.join(OUT, 'b161', 'decision-zin-zol-call-upon-divine', 'decision-zin-zol-call-upon-divine.request-v99.json');
  if (existsSync(f)) unlinkSync(f);
});

test("the owner's rule: the first lane to meet a sign-out opens the sign-in page once, never twice", () => {
  clearMarker();
  const spawned = [];
  const spawnFn = (exe, args) => { spawned.push([exe, ...args]); return { pid: 4242, unref() {} }; };
  assert.equal(startLogin({ exe: 'imagegen.exe', spawnFn }), false, 'no marker: no sign-out claimed, nothing opened');
  assert.equal(claimMarker({ batch: 'bX' }), true);
  assert.equal(startLogin({ exe: 'imagegen.exe', spawnFn }), true);
  assert.equal(startLogin({ exe: 'imagegen.exe', spawnFn }), false, 'a second call in the same sign-out opens nothing');
  assert.deepEqual(spawned, [['imagegen.exe', 'login', '--json']]);
  const m = JSON.parse(readFileSync(MARKER, 'utf8'));
  assert.equal(m.batch, 'bX');
  assert.equal(m.login_pid, 4242);
  assert.ok(m.login_started_at);
  clearMarker();
});

test('draw starts the login once, from the lane that claims the sign-out, and a second lane only waits', () => {
  clearMarker();
  const logins = [];
  const err = () => { throw Object.assign(new Error('x'), { stdout: '{"error":{"code":"provider_auth","message":"signed out by the server (token revoked at 2026-11-27T14:42:14Z, code token_revoked)"}}' }); };
  const ok = () => JSON.stringify({ generation: { candidates: [{ path: 'docs/assets/y.png', candidate_id: 'c2' }] } });
  const mk = () => { let n = 0; return () => (n++ === 0 ? err() : ok()); };
  const c = clock();
  // the second lane meets the sign-out while the first is still waiting: the marker is there, so it starts nothing
  const second = () => draw('b161', 'decision-zin-zol-call-upon-divine', 98, { call: mk(), login: o => logins.push(['second', o]), wait: o => waitForSignIn({ ...o, status: () => OUT_STATUS(true), ...c }), log: () => {} });
  const r = draw('b161', 'decision-zin-zol-call-upon-divine', 98, { call: mk(), login: o => { logins.push(['first', o]); second(); }, wait: o => waitForSignIn({ ...o, status: () => OUT_STATUS(true), ...c }), log: () => {} });
  assert.equal(r.candidate, 'docs/assets/y.png');
  assert.deepEqual(logins.map(l => l[0]), ['first']);
  clearMarker();
  const f = path.join(OUT, 'b161', 'decision-zin-zol-call-upon-divine', 'decision-zin-zol-call-upon-divine.request-v98.json');
  if (existsSync(f)) unlinkSync(f);
});
