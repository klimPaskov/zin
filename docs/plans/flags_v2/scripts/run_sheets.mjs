// Runs flag sheet briefs through the hoi4_imagegen MCP server over stdio, one request at a time; the clean finish: style pack flags_v2_clean and one plain grey ground as the only anchor, so no mod art is sent (an empty reference list lets the tool add mod window backgrounds; Haiku B found it, 22 November 2026).
// node docs/plans/flags_v2/scripts/run_sheets.mjs <projectRoot> <briefs.json> <your log.jsonl> <first> <last> [version]; ONLY=n,n to pick sheets.
// node run_sheets.mjs <projectRoot> <briefs.json> <log.jsonl> <first> <last> [versionTag]
// A sheet may name its own ground (a grey layout guide, answer 220) in place of the neutral grey, and carry its own references ([{path, role}]),
// sent after the ground, eight in all (the chatgpt_login limit, 23 November 2026): answer 187's period armorial anchors, for how figures
// are drawn (heraldic stylisation, proportions), never for surface texture.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
const [root, briefsPath, logPath, first, last, ver = 'v1'] = process.argv.slice(2);
// Always the newest installed hoi4-imagegen, picked as tools/content/assets_bulk/batch.mjs imagegenCli() picks it: two writers on different
// versions do not share an append lock and forked the ledger once (seq 20598, 23 November 2026), so a version is never pinned here.
const igDir = `${root}/.tools/image_generation/hoi4-imagegen`;
const igVersion = fs.readdirSync(igDir).filter((d) => /^\d+\.\d+\.\d+$/.test(d) && fs.existsSync(`${igDir}/${d}/hoi4-imagegen-mcp.exe`))
  .sort((a, b) => { const [p, q] = [a, b].map((x) => x.split('.').map(Number)); return p[0] - q[0] || p[1] - q[1] || p[2] - q[2]; }).pop();
if (!igVersion) throw new Error(`no hoi4-imagegen-mcp.exe under ${igDir}`);
const exe = `${igDir}/${igVersion}/hoi4-imagegen-mcp.exe`;
console.error(`hoi4-imagegen ${igVersion}`);
const only = process.env.ONLY ? process.env.ONLY.split(",").map(Number) : null;
const sheets = JSON.parse(fs.readFileSync(briefsPath, "utf8")).filter((s) => only ? only.includes(s.number) : (s.number >= +first && s.number <= +last));
const p = spawn(exe, ['--project-root', root], { stdio: ['pipe', 'pipe', 'inherit'] });
let buf = '', id = 0; const waiting = new Map();
p.stdout.on('data', (d) => { buf += d; let i; while ((i = buf.indexOf('\n')) >= 0) { const line = buf.slice(0, i); buf = buf.slice(i + 1); if (!line.trim()) continue; let m; try { m = JSON.parse(line); } catch { continue; } if (m.id != null && waiting.has(m.id)) { waiting.get(m.id)(m); waiting.delete(m.id); } } });
const rpc = (method, params) => new Promise((res) => { const n = ++id; waiting.set(n, res); p.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: n, method, params }) + '\n'); });
const log = (o) => fs.appendFileSync(logPath, JSON.stringify({ at: new Date().toISOString(), ...o }) + '\n');
await rpc('initialize', { protocolVersion: '2024-11-05', capabilities: {}, clientInfo: { name: 'flags-v2-runner', version: '1' } });
p.stdin.write(JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' }) + '\n');
const tools = await rpc('tools/list', {});
const name = tools.result.tools.map((t) => t.name).find((n) => /image_interface/.test(n));
for (const s0 of sheets) {
  const s = JSON.parse(fs.readFileSync(briefsPath, 'utf8')).find((x) => x.number === s0.number);
  const num = String(s.number).padStart(2, '0');
  const args = { family: 'gui_texture', texture_kind: 'background', feature_slug: 'flags_v2_prod', asset: `prod_${num}`, canvas: s.canvas ?? [1600, 640], style_pack: 'flags_v2_clean', style_mode: 'replace', references: [{ path: s.ground ?? 'docs/plans/flags_v2/production/neutral_ground_1600x640.png', role: 'style_anchor' }, ...(s.references ?? [])].slice(0, 8), provider: 'chatgpt_login', model: 'gpt-6-luna', brief: s.brief, approve: true, idempotency_key: `flags_v2_prod-s${num}-${ver}` };
  const t0 = Date.now();
  let r, text, tries = 0;
  for (;;) {
    r = await rpc('tools/call', { name, arguments: args });
    text = (r.result?.content ?? []).map((c) => c.text ?? '').join('');
    if (/provider_transport/.test(text + JSON.stringify(r.error ?? '')) && /slot/.test(text + JSON.stringify(r.error ?? '')) && tries++ < 60) { await new Promise((ok) => setTimeout(ok, 45000)); continue; }
    break;
  }
  let parsed = null; try { parsed = JSON.parse(text); } catch {}
  const cand = parsed?.generation?.candidates?.[0];
  if (cand) { log({ sheet: s.number, ok: true, secs: Math.round((Date.now() - t0) / 1000), path: cand.path, sha256: cand.sha256, candidate: cand.candidate_id, plan: cand.plan_id, req: cand.provider_request_id, key: args.idempotency_key, replayed: cand.replayed }); continue; }
  log({ sheet: s.number, ok: false, error: (r.error ? JSON.stringify(r.error) : text).slice(0, 600) });
  if (/provider_auth|token_revoked|requires_authorization/i.test(text + JSON.stringify(r.error ?? ''))) { log({ stop: 'sign-in' }); break; }
}
p.kill();
process.exit(0);
