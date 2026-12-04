// People looks lane: draws 3D-ready full-figure source pictures (hoi4-imagegen model_reference family: front view, neutral pose,
// plain grey backdrop) for a people without an owner drawing, one per request.
// Reads docs/plans/people_looks/briefs/<name>.json ({ "common", "options": [{ "n", "brief", "refs" }] }); refs go as subject anchors.
//   node docs/plans/people_looks/run_model.mjs <name> [n ...] [--v=a] [--parallel=3]
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs';
import { spawn } from 'node:child_process';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const args = process.argv.slice(2);
const name = args[0];
const only = args.slice(1).filter(a => !a.startsWith('--')).map(Number);
const opt = k => (args.find(a => a.startsWith(`--${k}=`)) ?? '').split('=')[1];
const v = opt('v') || 'a', parallel = Number(opt('parallel') || 3);
const dir = path.join(ROOT, '.tools/image_generation/hoi4-imagegen');
const ver = readdirSync(dir).filter(d => /^\d+\.\d+\.\d+$/.test(d) && existsSync(path.join(dir, d, 'hoi4-imagegen.exe')))
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true })).pop();
const exe = path.join(dir, ver, 'hoi4-imagegen.exe');
const spec = JSON.parse(readFileSync(path.join(ROOT, 'docs/plans/people_looks/briefs', `${name}.json`), 'utf8'));
const tmp = path.join(os.tmpdir(), 'zin_people_looks');
mkdirSync(tmp, { recursive: true });
const jobs = spec.options.filter(o => !only.length || only.includes(o.n)).map(o => {
  const asset = `${name}_${String(o.n).padStart(2, '0')}`;
  const file = path.join(tmp, `${asset}-${v}.json`);
  writeFileSync(file, JSON.stringify({
    family: 'model_reference', canvas: [1024, 1536], backdrop: 'grey', feature_slug: 'people_looks', asset,
    approve: true, idempotency_key: `people-looks-${name}-${o.n}-${v}`, brief: `${o.brief}\n${spec.common}`,
    references: o.refs.map(p => ({ path: p, role: 'subject_anchor' })),
  }));
  return { asset, file };
});
const run = job => new Promise(resolve => {
  const p = spawn(exe, ['--project-root', ROOT, '--json', 'call', 'hoi4.image_interface', `@${job.file}`], { cwd: ROOT });
  let out = '';
  p.stdout.on('data', d => { out += d; });
  p.stderr.on('data', d => { out += d; });
  p.on('close', () => {
    try { const c = JSON.parse(out).generation?.candidates?.[0]; console.log(c ? `${job.asset}: ${c.path}` : `${job.asset}: ${out.slice(0, 400)}`); }
    catch { console.log(`${job.asset}: ${out.slice(0, 600)}`); }
    resolve();
  });
});
const queue = [...jobs];
await Promise.all(Array.from({ length: Math.min(parallel, queue.length) }, async () => { while (queue.length) await run(queue.shift()); }));
