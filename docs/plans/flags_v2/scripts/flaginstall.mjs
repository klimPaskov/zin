// Flags v3: review and install the flag artifacts that passed the page check at full size, 41x26 and 10x7 (flags v3 pages). For each:
// a preview (the vanilla side-by-side sheet review needs), the rubric review with every answer the reviewer gave on the page, an
// override of the measured vanilla-match check (the mod's own banner style, owner answers 220 and 247), and the install of the three TGA
// sizes. Install never replaces a file it did not install: the old flag of a realm is removed first, by flagclear.py, on the lead's word.
//   node docs/plans/flags_v2/scripts/flaginstall.mjs <projectRoot> <passed.json> <log.jsonl>
// passed: [{ asset, artifact, notes }] - only cells the reviewer passed on the page; a cell that failed is never listed here.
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
await rpc('initialize', { protocolVersion: '2024-11-05', capabilities: {}, clientInfo: { name: 'flags-v3-install', version: '1' } });
p.stdin.write(JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' }) + '\n');
const tools = (await rpc('tools/list', {})).result.tools.map((t) => t.name);
const call = async (k, args) => {
  const r = await rpc('tools/call', { name: tools.find((n) => n.endsWith(`image_${k}`)), arguments: args });
  const sc = r.result?.structuredContent ?? (() => { try { return JSON.parse(r.result?.content?.[0]?.text ?? '{}'); } catch { return {}; } })();
  return { sc, err: r.error ?? sc.error ?? (r.result?.isError ? (r.result?.content?.[0]?.text ?? sc) : null) };
};
// The rubric answers are the reviewer's page check: a cell reaches this list only when it passed every one.
const ANSWERS = { shows_brief_subject: true, vanilla_style: true, readable_at_normal_size: true, readable_at_small_size: true, distinct_from_other_flags: true, no_text_or_watermark: true };
const REASON = 'The mod draws every flag as a period banner of its people on real-banner references (owner answers 220 and 247), not in the vanilla flag style; the measured vanilla-match check is overridden for that deliberate style.';
for (const it of items) {
  const pv = await call('preview', { target: it.artifact });
  if (pv.err) { log({ asset: it.asset, ok: false, stage: 'preview', error: String(JSON.stringify(pv.err)).slice(0, 400) }); console.log(it.asset, 'preview failed'); continue; }
  const rv = await call('review', { target: it.artifact, verdict: 'approved', reviewer: 'worker 7 (flags v3), page check at 82x52, 41x26 and 10x7',
    answers: ANSWERS, notes: it.notes ?? null, override_vanilla_check: true, override_reason: REASON });
  const approval = rv.sc.approval_id;
  if (rv.err || !approval) { log({ asset: it.asset, ok: false, stage: 'review', error: String(JSON.stringify(rv.err ?? rv.sc)).slice(0, 600) }); console.log(it.asset, 'review failed', String(JSON.stringify(rv.err ?? rv.sc)).slice(0, 200)); continue; }
  const ins = await call('install', { target: it.artifact, approval_id: approval, mode: 'handoff', on_exists: 'replace' });
  log({ asset: it.asset, ok: !ins.err, stage: 'install', approval, result: String(JSON.stringify(ins.err ?? ins.sc)).slice(0, 600) });
  console.log(it.asset, ins.err ? `install failed ${String(JSON.stringify(ins.err)).slice(0, 200)}` : 'installed');
}
p.kill();
