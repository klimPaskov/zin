// Runs the asset check on the working tree and prints the findings on flags files only, with the baseline's new ones.
import { pathToFileURL } from 'node:url';
const root = process.argv[2];
const m = await import(pathToFileURL(`${root}/tools/content/checks/assets.mjs`).href);
const ctx = m.loadAssetContext({ root });
const A = m.analyze(ctx);
const r = m.runChecks(ctx, A);
const all = r.findings ?? [];
let fresh = all;
try { fresh = m.newFindings(r, m.readBaseline()); } catch (e) { console.log('baseline unreadable', e.message); }
const isFlag = (f) => /gfx\/flags\/|flags_v3/.test(JSON.stringify(f));
const count = (xs) => { const by = {}; for (const f of xs) by[`${f.code}/${f.severity}`] = (by[`${f.code}/${f.severity}`] ?? 0) + 1; return by; };
console.log('all on flags', count(all.filter(isFlag)));
console.log('new on flags', count(fresh.filter(isFlag)));
for (const f of fresh.filter(isFlag).slice(0, 8)) console.log(JSON.stringify(f).slice(0, 260));
