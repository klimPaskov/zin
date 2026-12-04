// Flag needs of the forms of rule (owner answers 385 and 386; docs/plans/ideology_redesign/flag_briefs.md): for each realm in
// docs/design/countries.csv, the forms it can reach (reachOf), the forms already drawn (gfx/flags/TAG_<form>.tga; the flag pipeline
// renamed the old group files to their forms), the start flag (TAG.tga, which stands for the start form) and the forms still to draw.
// A temple-start realm whose old Light flag was renamed to TAG_council.tga is listed under temple_from_council: its Light flag meant its
// sanctuary, so that file is its Temple flag and its Council flag is still to draw (flag_briefs.md, "What carries over").
// Usage: node tools/migrations/forms/flag_needs.mjs <repo root> <out csv>
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const ROOT = process.argv[2];
const { reachOf, FORM_KEYS } = await import(pathToFileURL(path.join(ROOT, 'tools/content/modules/ideologies.mjs')).href);
const rows = fs.readFileSync(path.join(ROOT, 'docs/design/countries.csv'), 'utf8').split(/\r?\n/).slice(1).filter(Boolean).map(r => r.split(','));
const flags = new Set(fs.readdirSync(path.join(ROOT, 'gfx/flags')).filter(n => n.endsWith('.tga')));
let starts = 0, drawn = 0, need = 0, moves = 0;
const perForm = Object.fromEntries(FORM_KEYS.map(k => [k, { reach: 0, drawn: 0, start: 0, draw: 0 }]));
const out = ['tag,country,people,start_form,reach,start_flag,drawn,to_draw,temple_from_council'];
for (const [tag, country, people, form] of rows) {
  const reach = reachOf(people, form);
  const start = flags.has(`${tag}.tga`);
  const move = form === 'temple' && flags.has(`${tag}_council.tga`) && !flags.has(`${tag}_temple.tga`);
  const have = f => move ? (f === 'temple' || (f !== 'council' && flags.has(`${tag}_${f}.tga`))) : flags.has(`${tag}_${f}.tga`);
  const done = [], draw = [];
  if (move) moves++;
  for (const f of reach) {
    perForm[f].reach++;
    if (have(f)) { done.push(f); perForm[f].drawn++; drawn++; }
    else if (f === form && start) { perForm[f].start++; starts++; }
    else { draw.push(f); perForm[f].draw++; need++; }
  }
  out.push([tag, country, people, form, reach.join(' '), start ? 'yes' : 'no', done.join(' '), draw.join(' '), move ? 'yes' : ''].join(','));
}
fs.writeFileSync(process.argv[3], out.join('\n') + '\n');
console.log(JSON.stringify({ realms: rows.length, drawn, startFlags: starts, need, templeFromCouncil: moves, perForm }));
