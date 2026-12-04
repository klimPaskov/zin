// ui-c: render windows of the scratch root C:/zuic/root with hoi4.gui_render through an own stdio server.
// node ui_render.mjs <label> <windowName> [WxH,WxH] [scenarioJsonFile] -> C:/zuic/out/<label>_<WxH>_<kind>.png
import { mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
const RT = 'C:/Users/klimp/AppData/Local/hoi4-agent-tools/runtime-v4210/node_modules';
const ROOT = 'C:/zuic/root', OUT = 'C:/zuic/out';
mkdirSync(OUT, { recursive: true }); mkdirSync(`${ROOT}/state`, { recursive: true }); mkdirSync(`${ROOT}/ws`, { recursive: true });
const [label, windowName, res = '1600x900', scenFile] = process.argv.slice(2);
const cfg = { version: 1, serverStateRoot: `${ROOT}/state`, modRoots: [`${ROOT}/mods`], gameRoot: 'C:\\Program Files (x86)\\Steam\\steamapps\\common\\Hearts of Iron IV', workspaceStorageRoot: `${ROOT}/ws` };
writeFileSync(`${ROOT}/config.json`, JSON.stringify(cfg));
const { Client } = await import('file:///' + RT + '/@modelcontextprotocol/sdk/dist/esm/client/index.js');
const { StdioClientTransport } = await import('file:///' + RT + '/@modelcontextprotocol/sdk/dist/esm/client/stdio.js');
const transport = new StdioClientTransport({ command: 'C:/Program Files/nodejs/node.exe', args: [`${RT}/hoi4-agent-tools/dist/bin/stdio.js`], env: { ...process.env, HOI4_AGENT_CONFIG: `${ROOT}/config.json`, HOI4_AGENT_TOOLS_PROFILES: 'all' } });
const client = new Client({ name: 'ui-c', version: '1' });
await client.connect(transport);
const name = (await client.listTools()).tools.map(t => t.name).find(n => /gui_render/.test(n));
// a scenario file, or `@label`: the scenario of that label in tools/content/data/ui/review_windows.json
const review = l => (JSON.parse(readFileSync('C:/Users/klimp/OneDrive/Documents/Paradox Interactive/Hearts of Iron IV/mod/zin/tools/content/data/ui/review_windows.json', 'utf8').replace(/^\uFEFF/, '')).zin.find(r => r.label === l) ?? {}).scenario ?? {};
const base = scenFile?.startsWith('@') ? review(scenFile.slice(1)) : scenFile && existsSync(scenFile) ? JSON.parse(readFileSync(scenFile, 'utf8').replace(/^\uFEFF/, '')) : {};
const resolutions = res.split(',').map(s => { const [wh, scale = 1] = s.split('@'); const [w, h] = wh.split('x').map(Number); return { width: w, height: h, uiScale: Number(scale) }; });
const r = await client.callTool({ name, arguments: { windowName, workspaceId: 'zin', scenario: { id: label, country: { tag: 'AEN' }, date: '1936.1.1', ...base }, generatedScenarios: { enabled: false }, resolutions } }, undefined, { timeout: 900000, resetTimeoutOnProgress: true });
for (const c of r.content ?? []) {
  if (c.type === 'text') console.log(c.text.slice(0, 2500));
  if (c.type === 'resource_link' || c.type === 'resource') {
    const uri = c.uri ?? c.resource?.uri;
    if (!/(full|cropped)\.png$/.test(uri)) { console.log('  (skipped)', uri.split('/').pop()); continue; }
    try {
      // artifacts come in chunks of at most 1 MiB: read on by byte offset
      const read = async offset => (await client.readResource({ uri: offset ? uri + '?offset=' + offset : uri })).contents ?? [];
      const res2 = { contents: await read(0) };
      for (const x of res2.contents) {
        if (!x.blob) continue;
        const parts = [Buffer.from(x.blob, 'base64')];
        for (let off = parts[0].length; parts.at(-1).length === 1048576; off += parts.at(-1).length) parts.push(Buffer.from((await read(off))[0]?.blob ?? '', 'base64'));
        x.blob = Buffer.concat(parts).toString('base64');
      }
      for (const x of res2.contents ?? []) {
        const fn = `${OUT}/${label}_${path.basename(uri).replace(/[^a-z0-9_.-]/gi, '_')}`;
        if (x.blob) { writeFileSync(fn, Buffer.from(x.blob, 'base64')); console.log('  saved', fn); }
      }
    } catch (e) { console.log('  read fail', uri, e.message.slice(0, 200)); }
  }
}
await client.close();
