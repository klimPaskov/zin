// Flags v3: some flags keep coming back with glowing, vignetted or blackened fields however the brief is worded. This refines the
// best drawn candidate with one image_edit request that repaints the field flat in the design's own colour and keeps the charges and
// border, then processes and validates the result. Log lines have flagrun.mjs's shape, so the review pages and install read them as-is.
//   node docs/plans/flags_v2/scripts/flagedit.mjs <projectRoot> <edits.json> <log.jsonl> [ver]
// edits: [{ asset, candidate, field, keep? , people?, cell? }]  field: the design's field ("a clear pine-green field");
// keep: extra words on what must stay (default: the charges and any border exactly as drawn).
import { spawn } from 'node:child_process';
import fs from 'node:fs';

const [root, inPath, logPath, ver = 'edit1'] = process.argv.slice(2);
const igDir = `${root}/.tools/image_generation/hoi4-imagegen`;
const igVersion = fs.readdirSync(igDir).filter((d) => /^\d+\.\d+\.\d+$/.test(d) && fs.existsSync(`${igDir}/${d}/hoi4-imagegen-mcp.exe`))
  .sort((a, b) => { const [p, q] = [a, b].map((x) => x.split('.').map(Number)); return p[0] - q[0] || p[1] - q[1] || p[2] - q[2]; }).pop();
console.error(`hoi4-imagegen ${igVersion}`);
const only = process.env.ONLY ? new Set(process.env.ONLY.split(',')) : null;
const items = JSON.parse(fs.readFileSync(inPath, 'utf8')).filter((j) => !only || only.has(j.asset));
const p = spawn(`${igDir}/${igVersion}/hoi4-imagegen-mcp.exe`, ['--project-root', root], { stdio: ['pipe', 'pipe', 'inherit'] });
let buf = '', id = 0; const waiting = new Map();
p.stdout.on('data', (d) => { buf += d; let i; while ((i = buf.indexOf('\n')) >= 0) { const line = buf.slice(0, i); buf = buf.slice(i + 1); if (!line.trim()) continue; let m; try { m = JSON.parse(line); } catch { continue; } if (m.id != null && waiting.has(m.id)) { waiting.get(m.id)(m); waiting.delete(m.id); } } });
const rpc = (method, params) => new Promise((res) => { const n = ++id; waiting.set(n, res); p.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: n, method, params }) + '\n'); });
const log = (o) => fs.appendFileSync(logPath, JSON.stringify({ at: new Date().toISOString(), ...o }) + '\n');
await rpc('initialize', { protocolVersion: '2024-11-05', capabilities: {}, clientInfo: { name: 'flags-v3-edit', version: '1' } });
p.stdin.write(JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' }) + '\n');
const tools = (await rpc('tools/list', {})).result.tools.map((t) => t.name);
const call = async (k, args) => {
  const r = await rpc('tools/call', { name: tools.find((n) => n.endsWith(`image_${k}`)), arguments: args });
  const sc = r.result?.structuredContent ?? (() => { try { return JSON.parse(r.result?.content?.[0]?.text ?? '{}'); } catch { return {}; } })();
  return { sc, err: r.error ?? sc.error ?? (r.result?.isError ? (r.result?.content?.[0]?.text ?? sc) : null) };
};
const FATAL = /sign[- ]?in|signed out|login|ledger|not signed|unauthori[sz]ed|429|rate.?limit|too many requests/i;
for (const it of items) {
  const t0 = Date.now();
  const key = `flags_v3-${it.asset}-${ver}`;
  const instruction = `Repaint the whole field of this flag as ${it.field}: one flat, even colour exactly as named, the same right up to every edge and border. `
    + 'No glow, halo, light rays, shadow, vignette, darkening, gradient, smoke or blur anywhere in the field. '
    + `Keep ${it.keep ?? 'the charges and any border exactly as drawn'}, crisp and flat-coloured. Flat heraldic colour like a painted medieval banner.`;
  const g = await call('edit', { candidate_id: it.candidate, instruction, idempotency_key: key, provider: 'chatgpt_login', model: 'gpt-6-luna' });
  if (g.err) {
    const msg = JSON.stringify(g.err).slice(0, 600);
    log({ asset: it.asset, key, ok: false, stage: 'edit', error: msg });
    console.log(it.asset, 'FAILED edit', msg.slice(0, 200));
    if (FATAL.test(msg)) { console.log('STOP'); break; }
    continue;
  }
  const cand = g.sc.candidates?.[0] ?? g.sc;
  const pr = await call('process', { candidate_id: cand.candidate_id });
  const artifact = pr.sc.artifact_id ?? pr.sc.artifact ?? pr.sc.target ?? pr.sc.id;
  const v = pr.err ? null : await call('validate', { targets: [artifact] });
  const passed = v && !v.err && v.sc.checked > 0 && v.sc.failed === 0;
  log({ asset: it.asset, key, edit_of: it.candidate, people: it.people, cell: it.cell, ok: !pr.err, candidate: cand.candidate_id, raw: cand.path, artifact,
    validated: !!passed, validation: v ? JSON.stringify(v.sc).slice(0, 400) : JSON.stringify(pr.err).slice(0, 400), secs: Math.round((Date.now() - t0) / 1000) });
  console.log(it.asset, pr.err ? 'process failed' : `ok ${passed ? 'valid' : 'NOT valid'}`);
}
p.kill();
