// Text sweep worklist and family check (interface round 3, owner decision K130: no vanilla wording on screen). Two modes, no build needed:
//
//   node tools/content/checks/text_worklist.mjs list <family> [--report docs/design/validation/text_scan_report.json] [--out file.json]
//       Every key of the family that still needs ZIN text: the vanilla keys the last scan found reachable with a banned word
//       (`unreplaced`), and the ZIN rows the scan failed (X4 near copy, X5 banned word, X9 placeholders). For each: the installed
//       English value (for the writer's understanding only; it is never written anywhere by this tool), its placeholder signature
//       (what the new text must keep), the banned words it holds, the current ZIN value if one exists and the finding.
//
//   node tools/content/checks/text_worklist.mjs check <family> [--report ...]
//       Renders the family from its data (data/text/<family>*.json) exactly as the builder does (buildTextSweep, placeholder
//       parity and owned-twice checks included) and reports, for the keys of the worklist: still unwritten, still holding a
//       banned word (error or review severity), or written. Exit code 1 while anything remains. The gate of the family may be
//       opened (data/text/families.json) only when this check passes and the full scan of the next build agrees.
//
// The full proof stays the builder's text scan (checks/text_scan.mjs), which also sees keys other modules own.
import { readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ZIN, GAME } from '../lib/paths.mjs';
import { Staged, replaceFile } from '../lib/core.mjs';
import { readLocFile, signature, displayText } from '../lib/loc_parse.mjs';
import { loadRuleSet, compileBanned, findBanned } from '../lib/banned.mjs';
import { loadGlossary } from '../lib/text_engine.mjs';
import { loadFamilyTable, buildTextSweep } from '../modules/text_sweep.mjs';

const REPORT = path.join(ZIN, 'docs/design/validation/text_scan_report.json');

async function vanillaValues(table, family) {
  const out = new Map();
  for (const stem of table.families[family].files) {
    const f = path.join(GAME, 'localisation/english', `${stem}_l_english.yml`);
    if (existsSync(f)) for (const { key, value } of await readLocFile(f)) if (!out.has(key)) out.set(key, value);
  }
  // Keys a family claims by pattern can sit in any file: read them from every English file on demand.
  return out;
}

async function anyVanilla(key, cache) {
  if (!cache.all) {
    cache.all = new Map();
    const { readdir } = await import('node:fs/promises');
    const dir = path.join(GAME, 'localisation/english');
    for (const n of (await readdir(dir)).filter(n => n.endsWith('.yml')).sort()) for (const { key: k, value } of await readLocFile(path.join(dir, n))) if (!cache.all.has(k)) cache.all.set(k, value);
  }
  return cache.all.get(key);
}

async function zinValues() {
  const out = new Map(), dir = path.join(ZIN, 'localisation/replace');
  const { readdir } = await import('node:fs/promises');
  for (const n of (await readdir(dir)).filter(n => n.endsWith('_l_english.yml')).sort()) for (const { key, value } of await readLocFile(path.join(dir, n))) out.set(key, { value, file: n });
  return out;
}

export async function worklist(family, reportFile = REPORT) {
  const report = JSON.parse(await readFile(reportFile, 'utf8'));
  const table = await loadFamilyTable();
  if (!table.families[family]) throw new Error(`unknown family ${family}`);
  const compiled = compileBanned(await loadRuleSet({ glossary: await loadGlossary() }));
  const van = await vanillaValues(table, family), cache = {}, zin = await zinValues();
  const items = new Map();
  for (const key of report.unreplaced?.[family] ?? []) items.set(key, { key, why: 'vanilla text with a banned word is shown' });
  for (const f of report.findings ?? []) if (f.family === family && f.severity === 'error' && f.key) items.set(f.key, { key: f.key, why: `${f.check}: ${f.detail}` });
  const rows = [];
  for (const it of [...items.values()].sort((a, b) => a.key.localeCompare(b.key, 'en'))) {
    const v = van.get(it.key) ?? await anyVanilla(it.key, cache);
    rows.push({ ...it, vanilla: v ?? null, keep: v ? signature(v) : null, banned: v ? [...new Set(findBanned(displayText ? displayText(v) : v, compiled).map(h => h.word.toLowerCase()))] : [], zin: zin.get(it.key)?.value ?? null, zinFile: zin.get(it.key)?.file ?? null });
  }
  return { family, gate: table.families[family].gate, count: rows.length, rows };
}

export async function check(family, reportFile = REPORT) {
  const wl = await worklist(family, reportFile);
  const compiled = compileBanned(await loadRuleSet({ glossary: await loadGlossary() }));
  const staged = new Staged();
  await buildTextSweep(staged, { only: [family], languages: ['english'] });
  const written = new Map();
  const file = staged.files.get(replaceFile(family));
  if (file) {
    const { parseLocText } = await import('../lib/loc_parse.mjs');
    for (const { key, value } of parseLocText(file.toString('utf8'))) written.set(key, value);
  }
  const zin = await zinValues();
  const out = { family, total: wl.count, written: 0, unwritten: [], banned: [] };
  for (const r of wl.rows) {
    const v = written.get(r.key) ?? (r.zinFile && !r.zinFile.startsWith(`zin_${family}_`) ? zin.get(r.key)?.value : undefined);
    if (v === undefined) { out.unwritten.push(r.key); continue; }
    const hits = findBanned(displayText ? displayText(v) : v, compiled);
    if (hits.length) out.banned.push({ key: r.key, words: [...new Set(hits.map(h => `${h.word} (${h.severity})`))] });
    else out.written++;
  }
  return out;
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
  const [mode, family, ...rest] = process.argv.slice(2);
  const opt = n => { const i = rest.indexOf(n); return i < 0 ? undefined : rest[i + 1]; };
  const report = opt('--report') ?? REPORT;
  if (mode === 'list') {
    const wl = await worklist(family, report);
    const out = opt('--out');
    if (out) await writeFile(out, JSON.stringify(wl, null, 1) + '\n'); else console.log(JSON.stringify(wl, null, 1));
    if (out) console.log(`${family}: ${wl.count} keys -> ${out}`);
  } else if (mode === 'check') {
    const r = await check(family, report);
    console.log(JSON.stringify({ ...r, unwritten: r.unwritten.length > 20 ? [...r.unwritten.slice(0, 20), `... ${r.unwritten.length - 20} more`] : r.unwritten }, null, 1));
    process.exitCode = r.unwritten.length || r.banned.length ? 1 : 0;
  } else {
    console.error('usage: text_worklist.mjs list|check <family> [--report file] [--out file]');
    process.exitCode = 2;
  }
}
