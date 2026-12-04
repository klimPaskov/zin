// Flags v3 (owner answers 220, 232 and 247): runs flag jobs through hoi4_imagegen's flag family, one flag per request. For each job it
// generates (image_flag, approve, the job's real references, style pack flags_v3_banner), processes the candidate into the 82x52, 41x26
// and 10x7 ladder, and validates it; the log line names the candidate, the raw image and the processed artifact. Review and install are a
// separate step (flaginstall.mjs) taken only after the page check at full size and 10x7.
//   node docs/plans/flags_v2/scripts/flagrun.mjs <projectRoot> <jobs.json> <log.jsonl> [ver]      ONLY=asset,asset to pick jobs; PLAN=1 for free plans only
// A job: { asset: "TAG" or "TAG_ideology", brief, references: [paths], people, cell }. Always the newest installed hoi4-imagegen (never
// pinned, the ledger fork of 23 November 2026). Stops at once on a sign-in or ledger error, which a person must clear.
import { spawn } from 'node:child_process';
import fs from 'node:fs';

const [root, jobsPath, logPath, ver = 'v1'] = process.argv.slice(2);
const igDir = `${root}/.tools/image_generation/hoi4-imagegen`;
const igVersion = fs.readdirSync(igDir).filter((d) => /^\d+\.\d+\.\d+$/.test(d) && fs.existsSync(`${igDir}/${d}/hoi4-imagegen-mcp.exe`))
  .sort((a, b) => { const [p, q] = [a, b].map((x) => x.split('.').map(Number)); return p[0] - q[0] || p[1] - q[1] || p[2] - q[2]; }).pop();
if (!igVersion) throw new Error(`no hoi4-imagegen-mcp.exe under ${igDir}`);
console.error(`hoi4-imagegen ${igVersion}`);
const only = process.env.ONLY ? new Set(process.env.ONLY.split(',')) : null;
const planOnly = process.env.PLAN === '1';
const jobs = JSON.parse(fs.readFileSync(jobsPath, 'utf8')).filter((j) => !only || only.has(j.asset));
const p = spawn(`${igDir}/${igVersion}/hoi4-imagegen-mcp.exe`, ['--project-root', root], { stdio: ['pipe', 'pipe', 'inherit'] });
let buf = '', id = 0; const waiting = new Map();
p.stdout.on('data', (d) => { buf += d; let i; while ((i = buf.indexOf('\n')) >= 0) { const line = buf.slice(0, i); buf = buf.slice(i + 1); if (!line.trim()) continue; let m; try { m = JSON.parse(line); } catch { continue; } if (m.id != null && waiting.has(m.id)) { waiting.get(m.id)(m); waiting.delete(m.id); } } });
const rpc = (method, params) => new Promise((res) => { const n = ++id; waiting.set(n, res); p.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: n, method, params }) + '\n'); });
const log = (o) => fs.appendFileSync(logPath, JSON.stringify({ at: new Date().toISOString(), ...o }) + '\n');
await rpc('initialize', { protocolVersion: '2024-11-05', capabilities: {}, clientInfo: { name: 'flags-v3-runner', version: '1' } });
p.stdin.write(JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' }) + '\n');
const tools = (await rpc('tools/list', {})).result.tools.map((t) => t.name);
const T = (k) => tools.find((n) => n.endsWith(`image_${k}`));
const call = async (k, args) => {
  const r = await rpc('tools/call', { name: T(k), arguments: args });
  const sc = r.result?.structuredContent ?? (() => { try { return JSON.parse(r.result?.content?.[0]?.text ?? '{}'); } catch { return {}; } })();
  return { r, sc, err: r.error ?? sc.error ?? (r.result?.isError ? (r.result?.content?.[0]?.text ?? sc) : null) };
};
const FATAL = /sign[- ]?in|signed out|login|ledger|not signed|unauthori[sz]ed|\b429\b|rate.?limit|too many requests/i;
for (const j of jobs) {
  const args = { family: 'flag', asset: j.asset, feature_slug: 'flags_v3', brief: j.brief, references: j.references.slice(0, 8).map((path) => ({ path, role: 'style_anchor' })),
    style_pack: 'flags_v3_banner', style_mode: 'replace', provider: 'chatgpt_login', model: 'gpt-6-luna' };
  if (!planOnly) Object.assign(args, { approve: true, idempotency_key: `flags_v3-${j.asset}-${ver}` });
  const t0 = Date.now();
  const g = await call('flag', args);
  if (g.err) {
    const msg = JSON.stringify(g.err).slice(0, 600);
    log({ asset: j.asset, ok: false, stage: 'generate', error: msg });
    console.log(j.asset, 'FAILED generate', msg.slice(0, 200));
    if (FATAL.test(msg)) { console.log('STOP: sign-in, ledger or rate-limit error; tell worker 7 and wait'); break; }
    continue;
  }
  if (planOnly) { console.log(j.asset, 'plan', JSON.stringify(g.sc).slice(0, 600)); continue; }
  const cand = g.sc.generation?.candidates?.[0] ?? g.sc.candidates?.[0] ?? g.sc.candidate ?? g.sc;
  const candidateId = cand.candidate_id ?? cand.id;
  const raw = cand.path ?? cand.output_path ?? cand.file;
  const pr = await call('process', { candidate_id: candidateId });
  const artifact = pr.sc.artifact_id ?? pr.sc.artifact ?? pr.sc.target ?? pr.sc.id;
  const v = pr.err ? null : await call('validate', { targets: [artifact] });
  const passed = v && !v.err && v.sc.checked > 0 && v.sc.failed === 0;
  log({ asset: j.asset, key: `flags_v3-${j.asset}-${ver}`, people: j.people, cell: j.cell, ok: !pr.err, candidate: candidateId, raw, artifact, processed: pr.sc.outputs ?? pr.sc.files ?? null,
    validated: !!passed, validation: v ? JSON.stringify(v.sc).slice(0, 400) : JSON.stringify(pr.err).slice(0, 400), secs: Math.round((Date.now() - t0) / 1000) });
  console.log(j.asset, pr.err ? 'process failed' : `ok ${passed ? 'valid' : 'NOT valid'}`, Math.round((Date.now() - t0) / 1000) + 's');
}
p.kill();
