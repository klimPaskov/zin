// Writes data/world/additions_content.json: the game content of every row of roster.json `additions` (wave W5, docs/zin_additions_content.md).
//   node tools/migrations/additions_content.mjs            prints what would be written
//   node tools/migrations/additions_content.mjs --apply    writes tools/content/data/world/additions_content.json
//   node tools/migrations/additions_content.mjs --check    exits 1 when the file is not what --apply would write
// Deterministic: the same roster, design, behaviour data and names data give the same bytes. The seat's name is drawn from the realm's own
// language (the names generator's `site` pattern for a capital), in key order, so no two seats share a name. The file is separate from
// roster.json because tools/migrations/roster_additions.mjs rewrites the rows (it keeps only wave W1's fields).
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { composeContent, adjectiveOf, checkDesign, DESIGN_FILE, REALM_FILE, BEHAVIOUR_FILE } from '../content/lib/additions_content.mjs';
import { placeNames, resetNaming, useNaming } from '../content/modules/names.mjs';
import { loadNamingData } from '../content/lib/language_generator.mjs';
import { additionRowsOf, isAdditionRow } from '../content/lib/addition_rows.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const ZIN = path.resolve(here, '../..');
const readJson = f => JSON.parse(readFileSync(f, 'utf8'));

// people id -> the id of the shared tree whose `kinds` list names it (docs/design/focus, focus_kinds_b, focus_kinds_c)
export function focusTreesByPeople(zin = ZIN) {
  const out = {};
  for (const d of ['docs/design/focus', 'docs/design/focus_kinds_b', 'docs/design/focus_kinds_c']) {
    const dir = path.join(zin, d);
    if (!existsSync(dir)) continue;
    for (const f of readdirSync(dir).filter(n => n.endsWith('.json')).sort()) {
      const t = readJson(path.join(dir, f));
      for (const k of t.kinds ?? []) out[k] ??= t.id;
    }
  }
  return out;
}

export function buildContent({ rows, design, behaviour, cultures, focusTrees, taken = new Set() }) {
  const problems = checkDesign(design, behaviour);
  if (problems.length) throw new Error(`data/additions_content.json is invalid:\n  ${problems.join('\n  ')}`);
  resetNaming();
  // the seats are drawn as if no addition were a realm yet (their own names are not reserved against themselves), so the draw is the same after the move
  useNaming(loadNamingData(undefined, { withoutAdditions: true }));
  const realms = [], adjectives = new Set([...taken].map(a => a.toLowerCase()));
  for (const row of [...rows].sort((a, b) => (a.key < b.key ? -1 : 1))) {
    const c = composeContent(row, { design, behaviour, cultures, focusTrees });
    const own = design.byKey?.[row.key] ?? {};
    c.adjective = own.adjective ?? adjectiveOf(row.name, adjectives, row.key);
    adjectives.add(c.adjective.toLowerCase());
    let name = own.seat;
    if (!name) {
      if (!row.language) throw new Error(`${row.key} has no language: name its seat in data/additions_content.json byKey`);
      name = placeNames({ language: row.language }, 'city', 1, { size: 'capital', seed: `addition:${row.key}:` })[0].text;
    }
    c.capital = { name, why: `Seat of ${row.name}: ${row.subRegion}.` };
    realms.push(c);
  }
  resetNaming();
  return realms.sort((a, b) => rowOrder(rows, a) - rowOrder(rows, b));
}
const rowOrder = (rows, c) => rows.findIndex(r => r.key === c.key);

export function render(realms) {
  return `${JSON.stringify({
    schema: 'zin-additions-content-realms-1',
    owner: 'tools/migrations/additions_content.mjs; regenerate with --apply, never by hand',
    note: 'The game content of each row of roster.json `additions`, from data/additions_content.json (the design per kind) and data/behaviour.json (the code). lib/roster.mjs fills the gaps of a row from it, so a row that moves to `realms` needs nothing more. `start` and `army` are read by the technologies and forces modules through the country table.',
    realms,
  }, null, 1)}\n`;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const roster = readJson(path.join(ZIN, 'tools/content/data/world/roster.json'));
  const cultures = readJson(path.join(ZIN, 'tools/content/data/world/cultures.json')).cultures;
  const realms = buildContent({ rows: additionRowsOf(roster), design: readJson(DESIGN_FILE), behaviour: readJson(BEHAVIOUR_FILE), cultures, focusTrees: focusTreesByPeople(), taken: new Set(roster.realms.filter(r => !isAdditionRow(r)).map(r => r.adjective)) });
  const text = render(realms);
  if (process.argv.includes('--apply')) { writeFileSync(REALM_FILE, text); console.log(`wrote ${realms.length} realms to ${path.relative(ZIN, REALM_FILE)}`); }
  else if (process.argv.includes('--check')) {
    const have = existsSync(REALM_FILE) ? readFileSync(REALM_FILE, 'utf8') : '';
    if (have !== text) { console.error('data/world/additions_content.json is stale: run node tools/migrations/additions_content.mjs --apply'); process.exit(1); }
    console.log('additions content is current');
  } else console.log(`${realms.length} realms; first: ${JSON.stringify(realms[0])}`);
}
