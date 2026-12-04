// Draws the fall's first ten, two requests in flight at most (the lead's share, 4 December 2026). Checks HOLD.json before every
// request and stops the whole run on any rate-limit, usage-limit or sign-out text. Each result is saved beside its request.
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../../../../..');
const HOLD = path.join(ROOT, 'docs/plans/assets_bulk/HOLD.json');
const CLI = path.join(ROOT, '.tools/image_generation/hoi4-imagegen/0.4.8/hoi4-imagegen.exe');
const LIMIT_RE = /http_429|rate[ _-]?limit|usage limit|too many requests|quota|sign[ _-]?out|signed out|revoked/i;
const PARALLEL = 2;

const requests = readdirSync(HERE).filter(n => /\.request-v\d+\.json$/.test(n)).sort();
let stop = null;

function run(file) {
  return new Promise((resolve) => {
    const id = file.replace(/\.request-v\d+\.json$/, '');
    const req = path.join(HERE, file);
    const out = path.join(HERE, file.replace('.request-', '.result-'));
    const child = spawn(CLI, ['--project-root', '.', '--json', 'call', 'hoi4.image_portrait', `@${req}`], { cwd: ROOT, windowsHide: true });
    let text = '';
    child.stdout.on('data', d => { text += d; });
    child.stderr.on('data', d => { text += d; });
    child.on('close', code => {
      writeFileSync(out, text);
      if (LIMIT_RE.test(text) && code !== 0) stop = `${id}: limit or sign-out text (exit ${code})`;
      console.log(`${id} exit ${code}`);
      resolve();
    });
  });
}

const queue = [...requests];
async function worker() {
  while (queue.length && !stop) {
    if (existsSync(HOLD)) { stop = 'HOLD.json present'; break; }
    const file = queue.shift();
    await run(file);
  }
}
await Promise.all(Array.from({ length: PARALLEL }, worker));
console.log(stop ? `STOPPED: ${stop}` : 'all requests returned');
