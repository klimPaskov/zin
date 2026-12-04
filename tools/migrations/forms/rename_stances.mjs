// One-off migration of the forms of rule (owner answer 385; docs/plans/ideology_redesign/plan.md): renames the stances of the four
// retired ideology groups to their new keys (STANCE_RENAME, tools/content/modules/ideologies.mjs) in the builder's sources and data.
// Usage: node tools/migrations/forms/rename_stances.mjs [--skip <repo-relative path>]... [--root <repo-relative path>]... ; prints each
// changed file and its count. --root replaces the default roots and also reads Markdown (the design documents of docs/design).
// Whole tokens only; modules/ideologies.mjs (which must keep the old keys as aliases) and this folder are never touched.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { STANCE_RENAME } from '../../content/modules/ideologies.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const args = process.argv.slice(2), skip = new Set(), given = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--skip') skip.add(args[++i].split(path.sep).join('/'));
  else if (args[i] === '--root') given.push(args[++i].split(path.sep).join('/'));
}
const NEVER = new Set(['tools/content/modules/ideologies.mjs']);
const EXT = given.length ? /\.(mjs|mts|json|csv|py|md)$/ : /\.(mjs|mts|json|csv|py)$/;
const pattern = new RegExp(`\\b(${Object.keys(STANCE_RENAME).join('|')})\\b`, 'g');
const roots = given.length ? given : ['tools/content', 'tools/migrations', 'docs/design/countries.csv'];
const files = [];
const walk = rel => {
  const abs = path.join(ROOT, rel);
  if (!fs.existsSync(abs)) return;
  if (fs.statSync(abs).isFile()) { files.push(rel); return; }
  for (const e of fs.readdirSync(abs, { withFileTypes: true })) {
    if (e.name === 'node_modules' || (e.name === 'forms' && rel === 'tools/migrations')) continue;
    const r = `${rel}/${e.name}`;
    if (e.isDirectory()) walk(r); else if (EXT.test(e.name)) files.push(r);
  }
};
roots.forEach(walk);
for (const rel of files.sort()) {
  if (NEVER.has(rel) || skip.has(rel)) continue;
  const abs = path.join(ROOT, rel), text = fs.readFileSync(abs, 'utf8');
  let n = 0;
  const out = text.replace(pattern, m => { n++; return STANCE_RENAME[m]; });
  if (n) { fs.writeFileSync(abs, out); console.log(`${n}\t${rel}`); }
}
