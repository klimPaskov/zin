// People looks lane: waits out a ChatGPT sign-out the shared way (tools/content/assets_bulk/signout.mjs, D-143): checks
// hoi4.image_status every two minutes for up to an hour and exits 0 once the route is signed in with no revocation (1 on timeout).
// Nobody signs in, clicks the consent or edits the tool's state files.
import { execFileSync } from 'node:child_process';
import { readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { signedIn, WAIT } from '../../../tools/content/assets_bulk/signout.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const dir = path.join(ROOT, '.tools/image_generation/hoi4-imagegen');
const ver = readdirSync(dir).filter(d => /^\d+\.\d+\.\d+$/.test(d) && existsSync(path.join(dir, d, 'hoi4-imagegen.exe')))
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true })).pop();
const exe = path.join(dir, ver, 'hoi4-imagegen.exe');
const status = () => { try { return JSON.parse(execFileSync(exe, ['--project-root', ROOT, '--json', 'call', 'hoi4.image_status', '{}'], { cwd: ROOT, encoding: 'utf8', maxBuffer: 16 << 20 })); } catch { return null; } };
const t0 = Date.now();
for (;;) {
  const s = status();
  const r = s?.result ?? s;
  if (signedIn(r)) { console.log(`signed in after ${Math.round((Date.now() - t0) / 60000)} min`); process.exit(0); }
  if (Date.now() - t0 > WAIT.maxMs) { console.log('still signed out after an hour'); process.exit(1); }
  await new Promise(res => setTimeout(res, WAIT.intervalMs));
}
