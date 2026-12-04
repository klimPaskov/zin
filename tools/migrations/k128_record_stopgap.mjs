// STOPGAP until HOI4 Agent Tools has a supported adopt route (record_world_outputs with adoptUnrecorded, 4.17.0, PR #183).
// It is not the map tool's output. Run on the lead's say-so of 14 November 2026, after the K128 border write left the
// world record (.hoi4-agent-world.json) short of files the Linux sync needs:
//   (a) Agent Tools 4.16.0 record_world_outputs (commit ac9cac401) dropped 12 entries whose files were still on disk and
//       unchanged; they are restored exactly as recorded at ac9cac401~1, and only where today's bytes still match that hash;
//   (b) map_rewrite on 4.16.0 never recorded the state files its create_state and assign_territory operations created;
//       every history/states file on disk and missing from the record is added with the hash of its current bytes.
// Nothing else: no entry is removed or changed. It refuses (writes nothing, exits 1) when any of that would be needed,
// and checks the tool's record rules before writing (version 1; entries of exactly relativePath and sha256; forward-slash
// paths relative to the mod root in the exact case on disk, no "." or ".." segment, no drive letter; lowercase 64-hex
// sha256 of the exact bytes; no path twice, compared without case; sorted by path; at most 5,000 entries and 2 MB).
//
//   node tools/migrations/k128_record_stopgap.mjs [--dry-run]
//
// When the Agent Tools release with the adopt route is installed, run
//   hoi4.map_rewrite { operations: [{ id: "adopt", kind: "record_world_outputs", adoptUnrecorded: true }] }
// over the same files and confirm the record is byte for byte what this script wrote, or let the tool rewrite it.
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, renameSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ZIN = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const RECORD = '.hoi4-agent-world.json';
const BEFORE_ADOPT = 'ac9cac401~1';
export const DROPPED = Object.freeze([
  'common/ai_areas/world.txt',
  'common/ai_strategy_plans/world.txt',
  'common/on_actions/world.txt',
  'map/cities.bmp',
  'map/rivers.bmp',
  'map/terrain.bmp',
  'map/terrain/colormap_rgb_cityemissivemask_a.dds',
  'map/terrain/colormap_water_0.dds',
  'map/terrain/colormap_water_1.dds',
  'map/terrain/colormap_water_2.dds',
  'map/trees.bmp',
  'map/world_normal.bmp',
]);
const STATES = 'history/states';
export const LIMITS = Object.freeze({ entries: 5000, bytes: 2 * 1024 * 1024 });

const sha = rel => createHash('sha256').update(readFileSync(path.join(ZIN, rel))).digest('hex');
const byPath = (a, b) => (a.relativePath < b.relativePath ? -1 : a.relativePath > b.relativePath ? 1 : 0);
// The tool's byte form of the record: compact JSON and a final newline since Agent Tools 4.17.0 (4.16.0 wrote 2-space JSON, the form
// this script wrote on 14 November 2026; the 4.17.0 write and adopt kept those entries unchanged and wrote the file compact).
export const serialise = record => `${JSON.stringify(record)}\n`;

/** Every rule the map tool holds a world record to; returns the broken ones (empty when the record is well formed). */
export function recordFaults(record, root = ZIN, { hashes = false } = {}) {
  const faults = [];
  if (record.version !== 1) faults.push(`version is ${record.version}, not 1`);
  if (!Array.isArray(record.files)) return [...faults, 'files is not a list'];
  const extra = Object.keys(record).filter(k => k !== 'files' && k !== 'version');
  if (extra.length) faults.push(`unknown top-level keys ${extra.join(', ')}`);
  const seen = new Map();
  record.files.forEach((f, i) => {
    const keys = Object.keys(f).sort().join(',');
    if (keys !== 'relativePath,sha256') faults.push(`entry ${i} has fields ${keys}`);
    const p = f.relativePath;
    if (typeof p !== 'string' || !p) { faults.push(`entry ${i} has no path`); return; }
    if (p.includes('\\') || p.startsWith('/') || /^[A-Za-z]:/.test(p)) faults.push(`${p}: not a forward-slash path relative to the mod root`);
    if (p.split('/').some(s => s === '.' || s === '..' || s === '')) faults.push(`${p}: has an empty, "." or ".." segment`);
    if (!/^[0-9a-f]{64}$/.test(f.sha256 ?? '')) faults.push(`${p}: sha256 is not 64 lowercase hex characters`);
    const low = p.toLowerCase();
    if (seen.has(low)) faults.push(`${p}: same path as ${seen.get(low)}`); else seen.set(low, p);
    if (i > 0 && byPath(record.files[i - 1], f) >= 0) faults.push(`${p}: out of order after ${record.files[i - 1].relativePath}`);
    const dir = path.join(root, path.posix.dirname(p));
    if (!existsSync(dir) || !readdirSync(dir).includes(path.posix.basename(p))) faults.push(`${p}: no file of that exact name on disk`);
    else if (hashes && createHash('sha256').update(readFileSync(path.join(root, p))).digest('hex') !== f.sha256) faults.push(`${p}: sha256 does not match the bytes on disk`);
  });
  if (record.files.length > LIMITS.entries) faults.push(`${record.files.length} entries, more than ${LIMITS.entries}`);
  const size = Buffer.byteLength(serialise(record));
  if (size > LIMITS.bytes) faults.push(`${size} bytes, more than ${LIMITS.bytes}`);
  return faults;
}

function main() {
  const dry = process.argv.includes('--dry-run');
  const text = readFileSync(path.join(ZIN, RECORD), 'utf8');
  const now = JSON.parse(text);
  const refuse = why => { console.error(`refused, nothing written: ${why}`); process.exit(1); };
  if (serialise(now) !== text) refuse('the record is not in the tool\'s own form (compact JSON with a final newline), so a rewrite would change more than additions');
  const before = JSON.parse(execFileSync('git', ['-c', 'core.autocrlf=false', 'show', `${BEFORE_ADOPT}:${RECORD}`], { cwd: ZIN, encoding: 'utf8', maxBuffer: 64 << 20 }));
  const have = new Map(now.files.map(f => [f.relativePath, f]));
  const was = new Map(before.files.map(f => [f.relativePath, f]));
  const added = [];
  // (a) the 12 the adopt dropped, only where the bytes are still the recorded bytes
  for (const p of DROPPED) {
    if (have.has(p)) { console.log(`already recorded: ${p}`); continue; }
    const old = was.get(p);
    if (!old) refuse(`${p} is not in the record at ${BEFORE_ADOPT}`);
    if (!existsSync(path.join(ZIN, p))) refuse(`${p} is not on disk`);
    const cur = sha(p);
    if (cur !== old.sha256) refuse(`${p} changed since ${BEFORE_ADOPT} (${old.sha256} recorded, ${cur} on disk)`);
    added.push({ relativePath: p, sha256: old.sha256, why: 'dropped by the 4.16.0 adopt, bytes unchanged' });
  }
  // (b) state files on disk and missing from the record
  for (const f of readdirSync(path.join(ZIN, STATES)).sort()) {
    const p = `${STATES}/${f}`;
    if (have.has(p) || !f.endsWith('.txt')) continue;
    if (!/^\d+-.+\.txt$/.test(f)) refuse(`${p} is not a state file name (id-name.txt)`);
    added.push({ relativePath: p, sha256: sha(p), why: 'created by map_rewrite, never recorded' });
  }
  const next = { ...now, files: [...now.files, ...added.map(({ relativePath, sha256 }) => ({ relativePath, sha256 }))].sort(byPath) };
  // additions only: every earlier entry is still there, unchanged
  const after = new Map(next.files.map(f => [f.relativePath, f.sha256]));
  for (const f of now.files) if (after.get(f.relativePath) !== f.sha256) refuse(`${f.relativePath} would change`);
  if (next.files.length !== now.files.length + added.length) refuse('the entry count is not the old count plus the additions');
  const faults = recordFaults(next);
  if (faults.length) refuse(`the record would break the tool's rules:\n  ${faults.slice(0, 20).join('\n  ')}`);
  for (const a of added) console.log(`add ${a.relativePath} ${a.sha256} (${a.why})`);
  console.log(`${added.length} entries to add (${added.filter(a => DROPPED.includes(a.relativePath)).length} restored, ${added.filter(a => !DROPPED.includes(a.relativePath)).length} state files); ${now.files.length} -> ${next.files.length}`);
  if (dry || !added.length) { console.log(dry ? 'dry run, nothing written' : 'nothing to add'); return; }
  const tmp = path.join(ZIN, `${RECORD}.tmp-${process.pid}`);
  writeFileSync(tmp, serialise(next));
  renameSync(tmp, path.join(ZIN, RECORD));
  console.log(`written ${RECORD} (stopgap; not the map tool's output)`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
