// Render one window of the owner-preview stage (tools/ui_preview/README.md) and check it before anyone shows it to the owner.
//
//   node tools/ui_preview/render.mjs <window> [--root C:/zpv/<lane>] [--res 1600x900,1280x720] [--label name] [--sample <id>]
//                                            [--scenario extra.json] [--out <folder>] [--heap <MiB>]
//
// It waits its turn in the line of preview renders (the machine runs one at a time), takes a heavy slot for it (below); never start a render another way.
//
// The scenario is the window's entry in tools/ui_preview/samples.json (or --sample <id>): `values` give the engine-bound boxes plausible
// figures and words ({ "text": "12", "tone": "warning" } draws in that tone's code, lib/value_colours.mjs), `lists` lay the engine's rows
// from their entry templates, `visibility` opens what the window shows in play. The renderer (4.20.1 or later, check.mjs MIN_RUNTIME)
// lays localisation/replace over the base game's text itself, as the game does, so ZIN's rewordings show without help. Generated scenarios
// are off: the picture shows only what the sample says. Everything stays in the render; nothing is written to the mod.
//
// Out: <out>/<label>_<WxH>.png (the cropped window), _full.png, _layout.json and _findings.txt, read through the call's resource links. A finding (tools/ui_preview/check.mjs)
// stamps the picture with a red band "NOT FOR THE OWNER" and exits 2; a clean picture exits 0.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync, rmSync, statSync } from 'node:fs';
import { uptime } from 'node:os';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import { loadTexts, previewFindings, formatFindings, plain, sourceKeys } from './check.mjs';
import { QUEUE, joinQueue, leaveQueue, waitForTurn } from './render_queue.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url)), MOD = path.resolve(HERE, '../..');
const GAME = 'C:/Program Files (x86)/Steam/steamapps/common/Hearts of Iron IV';
const window = process.argv[2];
if (!window || window.startsWith('--')) throw new Error('usage: render.mjs <window> [--root R] [--res WxH,...] [--label L] [--sample id] [--scenario f.json] [--out dir]');
const arg = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i > 0 ? process.argv[i + 1] : d; };
const ROOT = arg('root', 'C:/zpv/shared'), OUT = arg('out', path.join(ROOT, 'out')), LABEL = arg('label', window);
const RES = arg('res', '1600x900').split(',').map(s => { const [w, h] = s.split('x').map(Number); return { width: w, height: h, uiScale: 1 }; });
const { val } = await import(pathToFileURL(path.join(MOD, 'tools/content/lib/value_colours.mjs')).href);

// the newest installed hoi4-agent-tools runtime
const RTS = path.join(process.env.LOCALAPPDATA ?? 'C:/Users/klimp/AppData/Local', 'hoi4-agent-tools');
const rt = readdirSync(RTS).filter(d => /^runtime-v\d+$/.test(d)).sort((a, b) => Number(b.slice(9)) - Number(a.slice(9)))[0];
if (!rt) throw new Error(`no hoi4-agent-tools runtime in ${RTS}`);
const NM = path.join(RTS, rt, 'node_modules') + path.sep, require = createRequire(NM + 'x.js');
// the runtime's own version: check.mjs holds a render on a runtime older than 4.20.1 from the owner
const RUNTIME = JSON.parse(readFileSync(path.join(NM, 'hoi4-agent-tools', 'package.json'), 'utf8')).version;
const { Client } = require('@modelcontextprotocol/sdk/client/index.js');
const { StdioClientTransport } = require('@modelcontextprotocol/sdk/client/stdio.js');

// the scenario: the sample, its tones written as codes, and the caller's extra (its values toned and counted as
// given like the sample's; `"background": "transparent"` leaves the backdrop clear, for laying one window over another's render)
const SAMPLES = JSON.parse(readFileSync(path.join(HERE, 'samples.json'), 'utf8'));
const sample = SAMPLES.windows[arg('sample', window)] ?? {};
const given = [];
const valueOf = v => { if (v && typeof v === 'object' && 'text' in v) { given.push(String(v.text)); return v.tone ? val(String(v.text), v.tone) : String(v.text); } if (typeof v === 'string' || typeof v === 'number') given.push(String(v)); return v; };
const values = Object.fromEntries(Object.entries(sample.values ?? {}).map(([k, v]) => [k, valueOf(v)]));
const lists = Object.fromEntries(Object.entries(sample.lists ?? {}).map(([k, rows]) => [k, rows.map(r => Object.fromEntries(Object.entries(r).map(([rk, rv]) => [rk, valueOf(rv)])))]));
const texts = loadTexts({ game: GAME, root: path.join(ROOT, 'mods', 'zin') });
const extra = arg('scenario') ? JSON.parse(readFileSync(arg('scenario'), 'utf8').replace(/^\uFEFF/, '')) : {};
const scenario = {
  id: `${LABEL}_${Date.now()}`, country: { tag: 'AEN' }, date: '1748.3.1', ...(SAMPLES.defaults ?? {}), ...(sample.scenario ?? {}), ...extra,
  values: { ...values, ...Object.fromEntries(Object.entries(extra.values ?? {}).map(([k, v]) => [k, valueOf(v)])) }, lists: { ...lists, ...(extra.lists ?? {}) }, visibility: { ...(sample.visibility ?? {}), ...(extra.visibility ?? {}) },
  localisation: { ...(sample.localisation ?? {}), ...(extra.localisation ?? {}) },
};

// One render at a time on the machine, inside the heavy-job pool (the lead, 23 November 2026: four renders at once, each worker with an
// 8 GB heap ceiling, left 0.9 GB free and stalled the imagegen ledger repair). A first-in, first-out queue (render_queue.mjs, tickets in
// C:/zpv/.render-queue) lines the lanes' renders up so none starves; the oldest ticket takes one slot of the pool (heavy-slot.sh) as
// "zin-lane: ui preview <window>, <root>" and only then the shared lock (C:/zpv/.render-lock), so the lock is held while a render renders, not
// while it waits for a slot. Ticket, slot and lock are released on exit, on a signal and on a crash; a lock whose owner process is gone is
// taken over, and so is one written before the last boot (Windows gives a dead owner's pid to a new process after a restart, so the pid
// alone looks alive).
const SLOT = 'C:/Users/klimp/Documents/Projects/hoi4-factory/scripts/heavy-slot.sh';
const SH = ['C:/Program Files/Git/bin/sh.exe', 'C:/Program Files/Git/usr/bin/sh.exe'].find(f => existsSync(f)) ?? 'sh';
const LOCK = 'C:/zpv/.render-lock', SLOT_TEXT = `zin-lane: ui preview ${window}, ${path.basename(ROOT)} (pid ${process.pid})`;
const sleep = ms => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
const alive = pid => { try { process.kill(pid, 0); return true; } catch (e) { return e.code === 'EPERM'; } };
let held = { lock: false, slot: false, ticket: null };
const release = () => {
  if (held.lock) { try { rmSync(LOCK, { recursive: true, force: true }); } catch { /* gone already */ } held.lock = false; }
  if (held.slot) { spawnSync(SH, [SLOT, 'release', SLOT_TEXT], { stdio: 'ignore' }); held.slot = false; }
  if (held.ticket) { leaveQueue(QUEUE, held.ticket); held.ticket = null; }
};
process.on('exit', release);
for (const s of ['SIGINT', 'SIGTERM', 'SIGHUP', 'SIGBREAK']) process.on(s, () => { release(); process.exit(130); });
process.on('uncaughtException', e => { release(); console.error(e); process.exit(1); });
mkdirSync(path.dirname(LOCK), { recursive: true });
// 1. the line: wait until this render's ticket is the oldest live one (--queue-hours, default 8, bounds the wait)
held.ticket = joinQueue(QUEUE);
if (!waitForTurn(QUEUE, held.ticket, { sleep, timeoutMs: Number(arg('queue-hours', 8)) * 3600e3 })) { console.error(`this render's turn did not come within ${arg('queue-hours', 8)} hours of waiting in ${QUEUE}`); process.exit(3); }
// 2. the slot, with no lock held
const take = spawnSync(SH, [SLOT, 'take', SLOT_TEXT, '3600'], { encoding: 'utf8' });
if (take.status !== 0) { console.error(`no heavy slot (heavy-slot.sh exit ${take.status}): ${(take.stdout + take.stderr).trim().slice(0, 500)}`); process.exit(3); }
held.slot = true;
// 3. the lock: only a render started before the queue existed can still hold it
for (const t0 = Date.now(); !held.lock;) {
  try { mkdirSync(LOCK); writeFileSync(path.join(LOCK, 'owner'), `${process.pid} ${SLOT_TEXT}\n`); held.lock = true; break; }
  catch (e) {
    if (e.code !== 'EEXIST') throw e;
    const owner = Number((existsSync(path.join(LOCK, 'owner')) ? readFileSync(path.join(LOCK, 'owner'), 'utf8') : '').split(' ')[0]);
    const stale = (() => { try { return statSync(LOCK).mtimeMs < Date.now() - uptime() * 1000; } catch { return false; } })();
    if (owner && (!alive(owner) || stale)) { rmSync(LOCK, { recursive: true, force: true }); continue; }
    if (Date.now() - t0 > 3600e3) { console.error(`another preview render still holds ${LOCK} after an hour`); process.exit(3); }
    sleep(10000);
  }
}
// --slot-only: take the ticket, the slot and the lock, release them and stop (proves the pool path without rendering)
if (process.argv.includes('--slot-only')) { console.log(`took and released the render lock and a heavy slot as "${SLOT_TEXT}"`); process.exit(0); }

mkdirSync(OUT, { recursive: true });
for (const d of ['state', 'ws']) mkdirSync(path.join(ROOT, d), { recursive: true });
// each render worker's heap is held to HEAP MiB (the tool's jobWorkerMaxHeapMiB; unset it takes a quarter of the machine, 8 GB): the
// court and Commerce renders took 1.3 to 2.2 GB; a render that runs out says so ("raise jobWorkerMaxHeapMiB"), and --heap raises it
const HEAP = Number(arg('heap', process.env.ZIN_PREVIEW_HEAP ?? 3072));
writeFileSync(path.join(ROOT, 'config.json'), JSON.stringify({ version: 1, serverStateRoot: path.join(ROOT, 'state'), modRoots: [path.join(ROOT, 'mods')], gameRoot: GAME, workspaceStorageRoot: path.join(ROOT, 'ws'), jobWorkerMaxHeapMiB: HEAP }));
const transport = new StdioClientTransport({ command: process.execPath, args: [NM + 'hoi4-agent-tools/dist/bin/stdio.js'], env: { ...process.env, HOI4_AGENT_CONFIG: path.join(ROOT, 'config.json'), HOI4_AGENT_TOOLS_PROFILES: 'all' } });
const client = new Client({ name: 'zin-ui-preview', version: '1.0.0' });
await client.connect(transport);
// One render call: its picture, full screen and layout. structuredContent.artifacts lists every artifact of the call (the content only a
// few links); each is stored content-addressed on disk, <ws>/<workspace>/artifacts/<two hex>/<sha256>/<name>, which is read directly
// (a resource read truncates the large layout, which echoes the scenario's localisation)
async function renderOnce(sc, r) {
  const res = await client.callTool({ name: 'hoi4.gui_render', arguments: { windowName: window, workspaceId: 'zin', scenario: { ...sc, resolution: { width: r.width, height: r.height } }, states: [], resolutions: [r], generatedScenarios: { enabled: false } } }, undefined, { timeout: 900000, resetTimeoutOnProgress: true });
  if (res.isError) throw new Error((res.content ?? []).map(c => c.text ?? '').join('\n').slice(0, 3000));
  const got = {};
  for (const a of res.structuredContent?.artifacts ?? []) {
    const kind = a.name === `${window}-cropped.png` ? 'cropped' : a.name === `${window}-full.png` ? 'full' : a.name === `${window}-layout.json` ? 'layout' : null;
    if (!kind || got[kind]) continue;
    const m = /^hoi4-agent:\/\/workspace\/([^/]+)\/artifact\/([0-9a-f]{64})\//.exec(a.uri ?? '');
    if (!m) continue;
    got[kind] = readFileSync(path.join(ROOT, 'ws', m[1], 'artifacts', m[2].slice(0, 2), m[2], a.name));
  }
  if (!got.cropped || !got.layout) throw new Error(`the render of ${window} at ${r.width} x ${r.height} returned no picture or layout`);
  return { ...got, layout: JSON.parse(got.layout.toString('utf8')) };
}

// `parent/name` keys: two elements of one window may share a name (Commerce's two resources_grid), and the renderer takes a name, an
// instance ID or a source ID, never a path; a first plain render's layout gives each `parent/name` its source ID
const pathKeys = [...Object.keys(scenario.lists), ...Object.keys(scenario.values)].filter(k => k.split('.')[0].includes('/'));
if (pathKeys.length) {
  const plainRun = await renderOnce({ id: `${scenario.id}_ids`, country: scenario.country, date: scenario.date }, RES[0]);
  const els = plainRun.layout.scene.elements, byId = new Map(els.map(e => [e.id, e]));
  const idOf = new Map(els.map(e => [`${byId.get(e.parentId)?.name}/${e.name}`, e.sourceId ?? e.id]));
  const swap = obj => Object.fromEntries(Object.entries(obj).map(([k, v]) => {
    const [p, ...rest] = k.split('.');
    if (!p.includes('/')) return [k, v];
    const id = idOf.get(p);
    if (!id) throw new Error(`no element ${p} in ${window}`);
    return [[id, ...rest].join('.'), v];
  }));
  scenario.lists = swap(scenario.lists); scenario.values = swap(scenario.values);
}

const keyOf = sourceKeys(path.join(ROOT, 'mods', 'zin'));
const sharp = createRequire(pathToFileURL(path.join(MOD, 'tools/content/package.json')).href)('sharp');
let flagged = 0;
// one call per resolution: a focused render takes one resolution matching the scenario's (the renderer's gui.md)
for (const r of RES) {
  const run = await renderOnce({ ...scenario, id: `${scenario.id}_${r.width}` }, r);
  const base = path.join(OUT, `${LABEL}_${r.width}x${r.height}`);
  writeFileSync(`${base}_layout.json`, JSON.stringify(run.layout));
  if (run.full) writeFileSync(`${base}_full.png`, run.full);
  const findings = previewFindings(run.layout, { texts, samples: new Set(given.map(plain)), keyOf: keyOf, allowBase: sample.allowBase ?? [], runtime: RUNTIME });
  writeFileSync(`${base}_findings.txt`, findings.length ? formatFindings(findings) + '\n' : 'clean\n');
  if (!findings.length) { writeFileSync(`${base}.png`, run.cropped); console.log(`clean ${base}.png`); continue; }
  flagged++;
  // the band: the picture cannot go to the owner unseen
  const meta = await sharp(run.cropped).metadata(), h = 30;
  const band = Buffer.from(`<svg width="${meta.width}" height="${h}"><rect width="100%" height="100%" fill="#b01010"/><text x="8" y="21" font-family="Georgia" font-size="16" fill="#fff">NOT FOR THE OWNER: ${findings.length} finding${findings.length > 1 ? 's' : ''}, see ${path.basename(base)}_findings.txt</text></svg>`);
  await sharp(run.cropped).extend({ top: h, background: '#b01010' }).composite([{ input: band, top: 0, left: 0 }]).toFile(`${base}.png`);
  console.log(`FLAGGED ${base}.png\n${formatFindings(findings)}`);
}
await client.close();
process.exit(flagged ? 2 : 0);
