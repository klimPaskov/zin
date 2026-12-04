// Gate trial for the text sweep (interface round 3, owner decision K130). Runs the builder's text scan on an existing staged tree as if
// the named families' gates were opened (data/text/families.json `gate`: off -> banned), without changing any file:
//
//   node tools/content/checks/gate_trial.mjs <stagedDir> [family,family,...] [--gate banned|strict] [--report file]
//
// With no family list it tries every family whose gate is off. A gate changes no staged file: the sweep writes the same text whatever
// the gate says; an open gate only makes the builder's assertTextScan fail on that family's error findings (X3 vanilla shown with a
// banned word, X4, X5, X9 ...). So a family whose trial shows no error can have its gate opened in families.json with no new build.
import path from 'node:path';
import { writeFile } from 'node:fs/promises';
import { stagedFromDir, runTextScan, summariseScan } from './text_scan.mjs';
import { loadFamilyTable } from '../modules/text_sweep.mjs';

const args = process.argv.slice(2);
const opt = n => { const i = args.indexOf(n); return i < 0 ? undefined : args[i + 1]; };
const positional = args.filter((a, i) => !a.startsWith('--') && !['--gate', '--report'].includes(args[i - 1]));
const [dir, list] = positional;
if (!dir) { console.error('usage: gate_trial.mjs <stagedDir> [family,...] [--gate banned|strict] [--report file]'); process.exit(2); }
const gate = opt('--gate') ?? 'banned';
const table = await loadFamilyTable();
const names = list ? list.split(',') : Object.keys(table.families).filter(f => table.families[f].gate === 'off');
for (const n of names) {
  if (!table.families[n]) throw new Error(`unknown family ${n}`);
  table.families[n] = { ...table.families[n], gate };
}
const scan = await runTextScan(await stagedFromDir(path.resolve(dir)), { familyTable: table });
console.log(summariseScan(scan));
const errors = (scan.findings ?? []).filter(f => f.severity === 'error' && names.includes(f.family));
const byFamily = Object.fromEntries(names.map(n => [n, errors.filter(f => f.family === n)]));
for (const [n, list] of Object.entries(byFamily)) {
  console.log(`${n}: ${list.length ? `${list.length} errors` : 'clean, the gate can open'}`);
  for (const f of list.slice(0, 12)) console.log(`  ${f.check} ${f.key} ${f.detail}`);
}
const report = opt('--report');
if (report) await writeFile(report, JSON.stringify({ gate, families: names, errors: byFamily }, null, 1) + '\n');
process.exit(errors.length ? 1 : 0);
