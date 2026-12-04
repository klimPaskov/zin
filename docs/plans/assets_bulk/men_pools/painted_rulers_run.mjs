// Draws painted redraw requests through the hoi4-imagegen CLI (owner answers 391 and 397). The default request directory is the
// painted rulers (painted_rulers_requests/, built by build_painted_rulers_requests.py); the rest of the painted men's pools are
// painted_men_requests/ (built by build_painted_men_requests.py), with its sets as sub-directories.
// Each request goes through one CLI call, `--tool` with @<request.json>, one call per request, saved beside it as <tag>.result-v1.json.
//
//   node docs/plans/assets_bulk/men_pools/painted_rulers_run.mjs --max-in-flight=1 [--dir=painted_men_requests] [--tool=hoi4.image_portrait] [--limit=N] [--dry]
//
// --dir is a request directory, relative to men_pools/ or absolute (default painted_rulers_requests). Its ORDER.txt lists the
// requests in priority order by tag; a line that names a sub-directory expands to that sub-directory's own ORDER.txt (or its
// *.json files in name order), so painted_men_requests/ORDER.txt walks each set in turn.
// --tool names the hoi4-imagegen CLI tool (default hoi4.image_portrait).
// Before every request: HOLD.json (docs/plans/assets_bulk/HOLD.json) must be absent; the run stops on any HOLD.
// It stops the whole run on rate-limit, usage-limit, quota or sign-out text in a result, and on a non-zero exit with such text;
// a limit also writes HOLD.json, which stops every other ZIN drawer, the same as batch.mjs draw().
// A call still in flight when the hold appears gets hold_watch.mjs's grace, then its process tree is killed and its idempotency key
// retired with hoi4.image_cancel (abandon), so the CLI's own retries after a 429 cannot run on under the hold (4 December 2026).
// --max-in-flight is this runner's share of the route total (hold_watch.mjs ROUTE_TOTAL, 10, for every ZIN drawer together).
// Keys already generated (a `generated` record with that idempotency key in .hoi4-imagegen/ledger.jsonl) are skipped.
import { readFileSync, writeFileSync, existsSync, readdirSync, statSync, mkdtempSync } from 'node:fs';
import { spawn, spawnSync } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { isLimit, HOLD_FILE } from '../../../../tools/content/assets_bulk/batch.mjs';
import { runWatched, writeHold, ROUTE_TOTAL } from '../../../../tools/content/assets_bulk/hold_watch.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../../../..');
const HOLD = HOLD_FILE;
const LEDGER = path.join(ROOT, '.hoi4-imagegen/ledger.jsonl');
const CLI = path.join(ROOT, '.tools/image_generation/hoi4-imagegen/0.4.8/hoi4-imagegen.exe');
// The limit test is batch.mjs isLimit (a 429, rate or usage limit in a failed reply; never the word quota in a cost note), plus sign-out text.
const SIGNED_OUT_RE = /signed[ _-]?out|sign[ _-]?in required|token_revoked|login (?:is )?revoked/i;

const args = Object.fromEntries(process.argv.slice(2).map(a => {
  const m = a.match(/^--([^=]+)(?:=(.*))?$/);
  return m ? [m[1], m[2] ?? true] : [a, true];
}));
const maxInFlight = Math.max(1, Number(args['max-in-flight'] ?? 1));
const limit = args.limit ? Number(args.limit) : Infinity;
const dry = Boolean(args.dry);
const TOOL = typeof args.tool === 'string' ? args.tool : 'hoi4.image_portrait';
const dirArg = typeof args.dir === 'string' ? args.dir : 'painted_rulers_requests';
const REQ_DIR = path.isAbsolute(dirArg) ? dirArg : path.join(HERE, dirArg);
if (!Number.isInteger(maxInFlight)) throw new Error('--max-in-flight must be an integer');
if (maxInFlight > ROUTE_TOTAL) throw new Error(`--max-in-flight ${maxInFlight} is above the route total ${ROUTE_TOTAL} for every ZIN drawer together`);

function generatedKeys() {
  const keys = new Set();
  if (!existsSync(LEDGER)) return keys;
  for (const line of readFileSync(LEDGER, 'utf8').split('\n')) {
    if (!line) continue;
    try {
      const d = JSON.parse(line);
      if (d.kind === 'generated' && d.data?.idempotency_key) keys.add(d.data.idempotency_key);
    } catch { /* a torn line is not a generation */ }
  }
  return keys;
}

// The request files of one ORDER.txt entry: a file tag, or a sub-directory whose own ORDER.txt (or *.json files) lists its requests.
function entryRequests(dir, entry) {
  const sub = path.join(dir, entry);
  if (existsSync(sub) && statSync(sub).isDirectory()) {
    const subOrder = path.join(sub, 'ORDER.txt');
    const tags = existsSync(subOrder)
      ? readFileSync(subOrder, 'utf8').split('\n').map(s => s.trim()).filter(Boolean)
      : readdirSync(sub).filter(n => n.endsWith('.json') && !n.includes('.result-')).map(n => n.slice(0, -5)).sort();
    return tags.map(tag => path.join(sub, `${tag}.json`)).filter(p => existsSync(p));
  }
  const file = path.join(dir, entry.endsWith('.json') ? entry : `${entry}.json`);
  return existsSync(file) ? [file] : [];
}

function plannedRequests() {
  const orderFile = path.join(REQ_DIR, 'ORDER.txt');
  if (existsSync(orderFile)) {
    const entries = readFileSync(orderFile, 'utf8').split('\n').map(s => s.trim()).filter(Boolean);
    return entries.flatMap(e => entryRequests(REQ_DIR, e));
  }
  return readdirSync(REQ_DIR).filter(n => n.endsWith('.json') && !n.includes('.result-')).sort()
    .map(n => path.join(REQ_DIR, n));
}

let stop = null;

// Retires the key of a call killed under the hold, so a later run neither repeats an unknown outcome nor meets reconcile_first.
function abandon(key, name) {
  const f = path.join(mkdtempSync(path.join(os.tmpdir(), 'painted-cancel-')), 'cancel.json');
  writeFileSync(f, JSON.stringify({ idempotency_key: key, abandon: true }));
  const r = spawnSync(CLI, ['--project-root', '.', '--json', 'call', 'hoi4.image_cancel', `@${f}`], { cwd: ROOT, encoding: 'utf8', windowsHide: true });
  console.log(`${name}: killed under the hold; abandon ${key}: exit ${r.status} ${(r.stdout || r.stderr || '').slice(0, 300).replace(/\s+/g, ' ')}`);
}

async function run(reqPath) {
  const out = reqPath.replace(/\.json$/, '.result-v1.json');
  const name = path.relative(REQ_DIR, reqPath);
  const key = JSON.parse(readFileSync(reqPath, 'utf8')).idempotency_key;
  const { text, code, killed } = await runWatched(
    () => spawn(CLI, ['--project-root', '.', '--json', 'call', TOOL, `@${reqPath}`], { cwd: ROOT, windowsHide: true }),
    { holdFile: HOLD, onHold: () => console.log(`${name}: HOLD.json appeared while in flight; killing it after the grace`) });
  writeFileSync(out, text);
  if (killed) { stop = stop ?? 'HOLD.json present'; abandon(key, name); return; }
  if (isLimit(text) || SIGNED_OUT_RE.test(text)) {
    stop = `${name}: rate-limit, usage-limit or sign-out text (exit ${code})`;
    if (!SIGNED_OUT_RE.test(text)) writeHold(HOLD, { reason: `a limit message on the painted men's ${name}`, runner: 'painted_rulers_run.mjs', key, text: text.slice(0, 600) });
  }
  console.log(`${name} exit ${code}`);
}

const done = generatedKeys();
const queue = plannedRequests().filter(p => {
  const req = JSON.parse(readFileSync(p, 'utf8'));
  if (done.has(req.idempotency_key)) { console.log(`skip ${path.relative(REQ_DIR, p)}: ${req.idempotency_key} already generated`); return false; }
  return true;
}).slice(0, limit);

console.log(`${queue.length} requests to draw from ${path.relative(ROOT, REQ_DIR) || '.'} with ${TOOL}, ${maxInFlight} in flight${dry ? ' (dry run, nothing sent)' : ''}`);
if (dry) process.exit(0);

async function worker() {
  while (queue.length && !stop) {
    if (existsSync(HOLD)) { stop = 'HOLD.json present'; break; }
    const next = queue.shift();
    await run(next);
  }
}

await Promise.all(Array.from({ length: maxInFlight }, worker));
console.log(stop ? `STOPPED: ${stop}` : 'all requests returned');
