// Draws the focus tree look's requests (prompts/requests.json, written by make_requests.py) one at a time through the newest
// hoi4-imagegen CLI, the way the assets lanes draw (tools/content/assets_bulk/batch.mjs): before every paid call it refuses while
// docs/plans/assets_bulk/HOLD.json exists (assertNoHold), and a rate or usage limit writes HOLD.json (if absent) and stops at once,
// with no retry of its own. A request is never sent from the MCP tool by hand (the lead, 4 December 2026: a direct call does not read
// the hold).
// Usage (repository root): node docs/assets/focus_tree_look/draw.mjs <asset> [<asset> ...]   e.g. exclusive_link_a ground_01_umber_chart
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { assertNoHold, imagegenCli, isLimit, HOLD_FILE } from '../../../tools/content/assets_bulk/batch.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const REQ = path.join(ROOT, 'docs/assets/focus_tree_look/prompts/requests.json');
const OUT = path.join(ROOT, 'docs/assets/focus_tree_look/prompts/sent');

const reqs = JSON.parse(readFileSync(REQ, 'utf8'));
const cli = imagegenCli();
mkdirSync(OUT, { recursive: true });
for (const asset of process.argv.slice(2)) {
  const r = reqs.find(q => q.asset === asset);
  if (!r) throw new Error(`no request named ${asset} in ${path.relative(ROOT, REQ)}`);
  assertNoHold();   // the hold check, right before each paid call
  const file = path.join(OUT, `${asset}.json`);
  writeFileSync(file, JSON.stringify(r, null, 1) + '\n');
  let out, err = null;
  try { out = execFileSync(cli.exe, ['--project-root', ROOT, '--json', 'call', 'hoi4.image_interface', `@${file}`], { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 << 20 }); }
  catch (e) { err = (e.stdout || e.stderr || e.message).toString(); }
  const text = err ?? out;
  if (isLimit(text)) {
    if (!existsSync(HOLD_FILE)) writeFileSync(HOLD_FILE, JSON.stringify({ at: new Date().toISOString(), reason: `a limit message on focus_tree_look ${asset} (UI design lane)`, text: text.slice(0, 600) }, null, 1) + '\n');
    console.error(`LIMIT on ${asset}: HOLD.json stops every lane; tell the assets lead now. ${text.slice(0, 600)}`);
    process.exit(2);
  }
  if (err !== null) { console.error(`${asset} failed: ${err.slice(0, 2000)}`); process.exit(1); }
  const j = JSON.parse(out), c = (j.generation?.candidates ?? j.candidates)?.[0];
  if (!c?.path) { console.error(`${asset}: no candidate: ${out.slice(0, 2000)}`); process.exit(1); }
  console.log(JSON.stringify({ asset, key: r.idempotency_key, candidate: c.path, candidate_id: c.candidate_id, replayed: c.replayed ?? false }));
}
