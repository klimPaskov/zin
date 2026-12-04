// People looks lane (owner answer 231): draws one people's field of full-body look options, one picture per request.
// Reads docs/plans/people_looks/briefs/<people>.json ({ "common": "<anatomy block>", "options": [{ "n", "brief", "refs": [path...] }] })
// and calls the registered hoi4-imagegen CLI (gpt-6-luna on chatgpt_login) for each option with the spec's "pack" (default zin_people_looks;
// zin_people_portraits draws head-and-shoulders portraits, answer 245),
// a 1024x1536 gui_texture canvas and the refs as subject anchors. Prints only the candidate path of each result.
//
//   node docs/plans/people_looks/run.mjs <people> [n ...] [--parallel=3] [--v=a]
//
// The idempotency key is people-looks-<people>-<n>-<v>, so a rerun replays instead of paying again.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs';
import { spawn } from 'node:child_process';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const args = process.argv.slice(2);
const people = args[0];
const only = args.slice(1).filter(a => !a.startsWith('--')).map(Number);
const opt = k => (args.find(a => a.startsWith(`--${k}=`)) ?? '').split('=')[1];
const parallel = Number(opt('parallel') || 3);
const v = opt('v') || 'a';

const exeDir = path.join(ROOT, '.tools/image_generation/hoi4-imagegen');
const ver = readdirSync(exeDir).filter(d => /^\d+\.\d+\.\d+$/.test(d) && existsSync(path.join(exeDir, d, 'hoi4-imagegen.exe')))
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true })).pop();
const exe = path.join(exeDir, ver, 'hoi4-imagegen.exe');

const spec = JSON.parse(readFileSync(path.join(ROOT, 'docs/plans/people_looks/briefs', `${people}.json`), 'utf8'));
const tmp = path.join(os.tmpdir(), 'zin_people_looks');
mkdirSync(tmp, { recursive: true });

const jobs = spec.options.filter(o => !only.length || only.includes(o.n)).map(o => {
  const asset = `${people}_look_${String(o.n).padStart(2, '0')}`;
  const params = {
    family: 'gui_texture', texture_kind: 'background', canvas: [1024, 1536], style_pack: spec.pack ?? 'zin_people_looks',
    feature_slug: 'people_looks', asset, approve: true, idempotency_key: `people-looks-${people}-${o.n}-${v}`,
    brief: `${o.brief}\n${spec.common}${o.setting ? `\n${o.setting}` : ''}`,
    references: o.refs.map(p => ({ path: p, role: 'subject_anchor' })),
  };
  const file = path.join(tmp, `${asset}-${v}.json`);
  writeFileSync(file, JSON.stringify(params));
  return { asset, file };
});

// The assets hold (docs/plans/assets_bulk/HOLD.json, batch.mjs): no request starts while it exists, and a new rate or usage limit writes
// it, so this runner stops every lane like batch.mjs does (28 November 2026: a run of this script went on past a hold).
const { HOLD_FILE, isLimit } = await import('../../../tools/content/assets_bulk/batch.mjs');
const { isSignOut } = await import('../../../tools/content/assets_bulk/signout.mjs');
const run = job => new Promise(resolve => {
  if (existsSync(HOLD_FILE)) { console.log(`${job.asset}: HOLD, not sent`); resolve(); return; }
  const p = spawn(exe, ['--project-root', ROOT, '--json', 'call', 'hoi4.image_interface', `@${job.file}`], { cwd: ROOT });
  let out = '', err = '';
  p.stdout.on('data', d => { out += d; });
  p.stderr.on('data', d => { err += d; });
  p.on('close', code => {
    const text = `${out}\n${err}`;
    if (!isSignOut(text) && isLimit(text) && !existsSync(HOLD_FILE)) writeFileSync(HOLD_FILE, JSON.stringify({ at: new Date().toISOString(), reason: `a limit message on people looks ${job.asset}`, text: text.slice(0, 600) }, null, 1) + '\n');
    try {
      const r = JSON.parse(out);
      const c = (r.generation ?? r.result?.generation)?.candidates?.[0];
      console.log(c ? `${job.asset}: ${c.path}${c.replayed ? ' (replayed)' : ''}` : `${job.asset}: no candidate ${out.slice(0, 400)}`);
    } catch {
      console.log(`${job.asset}: exit ${code} ${(err || out).slice(0, 600)}`);
    }
    resolve();
  });
});

const queue = [...jobs];
await Promise.all(Array.from({ length: Math.min(parallel, queue.length) }, async () => {
  while (queue.length) await run(queue.shift());
}));
