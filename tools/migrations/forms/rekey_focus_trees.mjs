// One-off migration of the forms of rule (owner answer 385; docs/plans/ideology_redesign/plan.md) for the focus design files
// (docs/design/focus/*.json). A condition object with the single key `ideology` tested one of the four retired ideologies; it becomes the
// kind of rule the old ideology meant (light: consent, dominion: might, shadow: dark, wild: the Wild form). An effect names one form: the
// `ideology` of an object with other keys (popularity, drift arguments) and every `government` value become the form that inherits the
// old ideology (light: council, dominion: crown, shadow: shadow, wild: wild). Text is edited in place so the files keep their layout.
// Usage: node tools/migrations/forms/rekey_focus_trees.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const DIR = path.join(ROOT, 'docs/design/focus');
const AS_KIND = { light: 'consent', dominion: 'might', shadow: 'dark', wild: 'wild' };
const AS_FORM = { light: 'council', dominion: 'crown', shadow: 'shadow', wild: 'wild' };
const OLD = Object.keys(AS_KIND).join('|');
// A lone condition: an object holding only "ideology".
const LONE = new RegExp(`\\{(\\s*)"ideology"(\\s*):(\\s*)"(${OLD})"(\\s*)\\}`, 'g');
// Every other use: an effect's ideology or a government.
const REST = new RegExp(`"(ideology|government)"(\\s*):(\\s*)"(${OLD})"`, 'g');
let total = 0;
for (const name of fs.readdirSync(DIR).filter(n => n.endsWith('.json')).sort()) {
  const file = path.join(DIR, name), text = fs.readFileSync(file, 'utf8');
  let n = 0;
  const out = text
    .replace(LONE, (_, a, b, c, g, d) => { n++; return `{${a}"ideology"${b}:${c}"${AS_KIND[g]}"${d}}`; })
    .replace(REST, (_, k, b, c, g) => { n++; return `"${k}"${b}:${c}"${AS_FORM[g]}"`; });
  JSON.parse(out);
  if (n) { fs.writeFileSync(file, out); console.log(`${n}\t${name}`); total += n; }
}
console.log(`${total} in all`);
