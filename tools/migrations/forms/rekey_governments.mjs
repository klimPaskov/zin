// One-off migration of the forms of rule (owner answer 385; docs/plans/ideology_redesign/plan.md): every `has_government = <old group>`
// in the builder's sources and data becomes the test of the kind of rule the old group meant (OLD_GROUP_TEST,
// tools/content/modules/ideologies.mjs): Light the rule by consent (council, temple, kinship), Dominion the rule by might (crown,
// warhost), Shadow the rule by the dark (shadow, grave), Wild the Moot. Other uses of the old keys (ruling parties, popularities, civil
// wars) name one form and are moved by hand. Usage: node tools/migrations/forms/rekey_governments.mjs [--skip <repo-relative path>]...
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { OLD_GROUP_TEST } from '../../content/modules/ideologies.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const args = process.argv.slice(2), skip = new Set();
for (let i = 0; i < args.length; i++) if (args[i] === '--skip') skip.add(args[++i].split(path.sep).join('/'));
const EXT = /\.(mjs|mts|json)$/;
const pattern = /has_government = (democratic|fascism|communism|neutrality)\b/g;
const files = [];
const walk = rel => {
  for (const e of fs.readdirSync(path.join(ROOT, rel), { withFileTypes: true })) {
    if (e.name === 'node_modules') continue;
    const r = `${rel}/${e.name}`;
    if (e.isDirectory()) walk(r); else if (EXT.test(e.name) && !/\.test\.mjs$/.test(e.name)) files.push(r);
  }
};
walk('tools/content');
for (const rel of files.sort()) {
  if (skip.has(rel) || rel === 'tools/content/modules/ideologies.mjs') continue;
  const abs = path.join(ROOT, rel), text = fs.readFileSync(abs, 'utf8');
  let n = 0;
  const out = text.replace(pattern, (_, g) => { n++; return OLD_GROUP_TEST[g]; });
  if (n) { fs.writeFileSync(abs, out); console.log(`${n}\t${rel}`); }
}
