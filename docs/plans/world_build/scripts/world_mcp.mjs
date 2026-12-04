// Run hoi4 agent-tools calls against a world-build scratch mod root (world-build lane, 27 November 2026), after the pilot's pilot_mcp.mjs.
//   node world_mcp.mjs <config.json> --schema <tool>          print a tool's input schema
//   node world_mcp.mjs <config.json> <call.json> [...]         run calls; each result is saved beside its call as <call>.result.json
// The config's modRoots must be scratch folders: a config that points at the live mod (OneDrive) is refused.
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
const RT = process.env.HOI4_AGENT_RUNTIME ?? 'C:/Users/klimp/AppData/Local/hoi4-agent-tools/runtime-v4201/node_modules';
const { Client } = await import(pathToFileURL(`${RT}/@modelcontextprotocol/sdk/dist/esm/client/index.js`).href);
const { StdioClientTransport } = await import(pathToFileURL(`${RT}/@modelcontextprotocol/sdk/dist/esm/client/stdio.js`).href);
const [config, ...rest] = process.argv.slice(2);
const cfg = JSON.parse(readFileSync(config, 'utf8'));
if (cfg.modRoots.some(r => /OneDrive/i.test(r))) throw new Error('refused: the config points at the live mod folder');
const transport = new StdioClientTransport({
  command: 'C:/Program Files/nodejs/node.exe',
  args: [`${RT}/hoi4-agent-tools/dist/bin/stdio.js`],
  env: { ...process.env, HOI4_AGENT_CONFIG: config, HOI4_AGENT_TOOLS_PROFILES: 'all' },
});
const client = new Client({ name: 'zin-world-build', version: '1.0.0' });
await client.connect(transport);
if (rest[0] === '--schema') {
  const { tools } = await client.listTools();
  const t = tools.find(x => x.name === rest[1]);
  console.log(t ? JSON.stringify(t.inputSchema, null, 1) : tools.map(x => x.name).join('\n'));
} else {
  for (const f of rest) {
    const call = JSON.parse(readFileSync(f, 'utf8'));
    const t0 = Date.now();
    const res = await client.callTool({ name: call.tool, arguments: call.arguments }, undefined, { timeout: 3_600_000, resetTimeoutOnProgress: true });
    writeFileSync(f.replace(/\.json$/, '.result.json'), JSON.stringify(res, null, 1));
    const text = (res.content ?? []).filter(c => c.type === 'text').map(c => c.text).join('\n');
    console.log(`== ${f} (${Math.round((Date.now() - t0) / 1000)} s) isError=${!!res.isError}`);
    console.log(text.slice(0, 4000));
    if (res.isError) break;
  }
}
await client.close();
