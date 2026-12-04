// Run hoi4 agent-tools calls against the pilot's scratch mod root (worker 6, 22 November 2026).
// node pilot_mcp.mjs <config.json> <call.json> [<call.json> ...]
// Starts the installed stdio server with HOI4_AGENT_CONFIG pointing at the scratch config (modRoots = the scratch mods folder), so
// no call can touch the live workspace; prints each result's text and saves it beside the call as <call>.result.json.
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
const RT = 'C:/Users/klimp/AppData/Local/hoi4-agent-tools/runtime-v4180/node_modules';
const { Client } = await import(pathToFileURL(`${RT}/@modelcontextprotocol/sdk/dist/esm/client/index.js`).href);
const { StdioClientTransport } = await import(pathToFileURL(`${RT}/@modelcontextprotocol/sdk/dist/esm/client/stdio.js`).href);
const [config, ...calls] = process.argv.slice(2);
const cfg = JSON.parse(readFileSync(config, 'utf8'));
if (cfg.modRoots.some(r => /OneDrive/i.test(r))) throw new Error('refused: the config points at the live mod folder');
const transport = new StdioClientTransport({
  command: 'C:/Program Files/nodejs/node.exe',
  args: [`${RT}/hoi4-agent-tools/dist/bin/stdio.js`],
  env: { ...process.env, HOI4_AGENT_CONFIG: config, HOI4_AGENT_TOOLS_PROFILES: 'all' },
});
const client = new Client({ name: 'zin-pilot', version: '1.0.0' });
await client.connect(transport);
for (const f of calls) {
  const call = JSON.parse(readFileSync(f, 'utf8'));
  const t0 = Date.now();
  const res = await client.callTool({ name: call.tool, arguments: call.arguments }, undefined, { timeout: 3_600_000, resetTimeoutOnProgress: true });
  writeFileSync(f.replace(/\.json$/, '.result.json'), JSON.stringify(res, null, 1));
  const text = (res.content ?? []).filter(c => c.type === 'text').map(c => c.text).join('\n');
  console.log(`== ${f} (${Math.round((Date.now() - t0) / 1000)} s) isError=${!!res.isError}`);
  console.log(text.slice(0, 3000));
  if (res.isError) break;
}
await client.close();
