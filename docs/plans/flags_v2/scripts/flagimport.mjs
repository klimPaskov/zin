// Flags v3: brings drawn flag images (the owner-accepted c220 concepts, or any one-flag image) under the ledger as the flag family: import
// with a crop to 41:26, the family's own processing into the 82x52, 41x26 and 10x7 ladder, and validation. Review and install follow the
// page check (flaginstall.mjs).
//   node docs/plans/flags_v2/scripts/flagimport.mjs <projectRoot> <imports.json> <log.jsonl>        imports: [{ asset, path, people, cell }]
import { spawn } from 'node:child_process';
import fs from 'node:fs';

const [root, inPath, logPath] = process.argv.slice(2);
const igDir = `${root}/.tools/image_generation/hoi4-imagegen`;
const igVersion = fs.readdirSync(igDir).filter((d) => /^\d+\.\d+\.\d+$/.test(d) && fs.existsSync(`${igDir}/${d}/hoi4-imagegen-mcp.exe`))
  .sort((a, b) => { const [p, q] = [a, b].map((x) => x.split('.').map(Number)); return p[0] - q[0] || p[1] - q[1] || p[2] - q[2]; }).pop();
console.error(`hoi4-imagegen ${igVersion}`);
const items = JSON.parse(fs.readFileSync(inPath, 'utf8'));
const p = spawn(`${igDir}/${igVersion}/hoi4-imagegen-mcp.exe`, ['--project-root', root], { stdio: ['pipe', 'pipe', 'inherit'] });
let buf = '', id = 0; const waiting = new Map();
p.stdout.on('data', (d) => { buf += d; let i; while ((i = buf.indexOf('\n')) >= 0) { const line = buf.slice(0, i); buf = buf.slice(i + 1); if (!line.trim()) continue; let m; try { m = JSON.parse(line); } catch { continue; } if (m.id != null && waiting.has(m.id)) { waiting.get(m.id)(m); waiting.delete(m.id); } } });
const rpc = (method, params) => new Promise((res) => { const n = ++id; waiting.set(n, res); p.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: n, method, params }) + '\n'); });
const log = (o) => fs.appendFileSync(logPath, JSON.stringify({ at: new Date().toISOString(), ...o }) + '\n');
await rpc('initialize', { protocolVersion: '2024-11-05', capabilities: {}, clientInfo: { name: 'flags-v3-import', version: '1' } });
p.stdin.write(JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' }) + '\n');
const tools = (await rpc('tools/list', {})).result.tools.map((t) => t.name);
const call = async (k, args) => {
  const r = await rpc('tools/call', { name: tools.find((n) => n.endsWith(`image_${k}`)), arguments: args });
  const sc = r.result?.structuredContent ?? (() => { try { return JSON.parse(r.result?.content?.[0]?.text ?? '{}'); } catch { return {}; } })();
  return { sc, err: r.error ?? sc.error ?? (r.result?.isError ? (r.result?.content?.[0]?.text ?? sc) : null) };
};
for (const it of items) {
  const pr = await call('process', { import: { family: 'flag', feature_slug: 'flags_v3', asset: it.asset, path: it.path, style_pack: 'none' }, pre_steps: [{ op: 'crop_to_aspect', width: 41, height: 26 }] });
  if (pr.err) {
    log({ asset: it.asset, ok: false, stage: 'import', error: JSON.stringify(pr.err).slice(0, 600) });
    console.log(it.asset, 'import failed', JSON.stringify(pr.err).slice(0, 300));
    continue;
  }
  const artifact = pr.sc.artifact_id ?? pr.sc.artifact ?? pr.sc.id;
  const v = await call('validate', { targets: [artifact] });
  log({ asset: it.asset, people: it.people, cell: it.cell, ok: true, source: it.path, artifact, process: JSON.stringify(pr.sc).slice(0, 800), validation: JSON.stringify(v.sc ?? v.err).slice(0, 800) });
  console.log(it.asset, 'imported', artifact, JSON.stringify(v.sc ?? v.err).slice(0, 160));
}
p.kill();
