// Moves rows of tools/content/data/world/roster.json `additions` into `realms` (wave W5 "Move"), so the content builder makes a full
// country package for each of them.
//
//   node tools/migrations/promote_additions.mjs                      plan (default): prints what would change
//   node tools/migrations/promote_additions.mjs --apply              writes the data files
//   node tools/migrations/promote_additions.mjs --tags SRR,BEK       only these tags (default: every row of `additions`)
//
// What a move does, deterministically and idempotently (a second run finds nothing left to move):
//   1. The row goes to the end of `realms` with every field kept (lib/additions_content.mjs fills the gaps when the roster is read).
//   2. The row's flag cell of data/additions-flags-cells.json is merged into data/realm-flags-cells.json (the first cell of a tag wins;
//      additions-flags-cells.json stays as the finish script's own record).
//   3. The `unused` note of every culture of data/cultures_game.json that a realm now holds (first or second culture) is dropped;
//      the file is laid out by hand, so the note is cut as text.
//   4. The row's court (data/world/characters/additions/<region>.json, written by the courts lane) is appended to
//      data/world/characters/<region>.json in roster order; a row with no court yet keeps none (the builder then reports it as pending).
//   5. `roster.additionsNote` and docs/plans/owner_review_20261105/roster_additions.md are rewritten where they would turn false.
// tools/migrations/roster_additions.mjs --apply rebuilds `additions` from the plans and is not to be run again after a move.
import { readFileSync, writeFileSync, existsSync, readdirSync, unlinkSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const ZIN = path.resolve(here, '../..');
const FILES = {
  roster: path.join(ZIN, 'tools/content/data/world/roster.json'),
  cells: path.join(ZIN, 'tools/content/data/realm-flags-cells.json'),
  additionCells: path.join(ZIN, 'tools/content/data/additions-flags-cells.json'),
  game: path.join(ZIN, 'tools/content/data/cultures_game.json'),
  plan: path.join(ZIN, 'docs/plans/owner_review_20261105/roster_additions.md'),
  courts: path.join(ZIN, 'tools/content/data/world/characters'),
};
const readJson = f => JSON.parse(readFileSync(f, 'utf8'));
// roster.json: one-space indent; the flag cell maps: two-space indent; both end with a newline. LF always.
const NOTE_REMAINING = n => `${n} realms decided (K94, K96) are not built yet: tools/migrations/roster_additions.mjs; their content plan is docs/plans/owner_review_20261105/roster_additions.md. A row moves to realms (tools/migrations/promote_additions.mjs) once its flag, culture, faith, history and tree exist.`;
const NOTE_DONE = 'Every realm decided in K94 and K96 now stands in realms (tools/migrations/promote_additions.mjs); `additions` is empty. Their content plan is docs/plans/owner_review_20261105/roster_additions.md.';

/** The culture ids a set of realm rows holds (first and second culture). */
const culturesHeldBy = rows => new Set(rows.flatMap(r => [r.culture, r.cultureSecondary]).filter(Boolean));

/** Cuts the `unused` line (and the comma before it) from the culture blocks named in `keys`; returns { text, dropped }. */
export function dropUnusedNotes(text, keys) {
  const dropped = [];
  for (const key of keys) {
    const head = text.indexOf(`\n    ${JSON.stringify(key)}: {`);
    if (head < 0) continue;
    const end = text.indexOf('\n    }', head + 1);
    const block = text.slice(head, end);
    const m = /,\n[ \t]+"unused": "(?:[^"\\]|\\.)*"(?=\n|$)/u.exec(block);
    if (!m) continue;
    text = text.slice(0, head) + block.slice(0, m.index) + block.slice(m.index + m[0].length) + text.slice(end);
    dropped.push(key);
  }
  return { text, dropped };
}

/**
 * The court moves: for every moved row that has a court in `pending` ({ region: [court, ...] }), the court leaves its pending list and joins the
 * region's list in `target` ({ region: [court, ...] }), in the order of `moving`. Returns { target, pending, moved: [key], missing: [key] }.
 */
export function moveCourts(moving, pending, target) {
  const out = Object.fromEntries(Object.entries(target).map(([k, v]) => [k, [...v]]));
  const rest = Object.fromEntries(Object.entries(pending).map(([k, v]) => [k, [...v]]));
  const moved = [], missing = [];
  for (const r of moving) {
    const list = rest[r.region], i = list ? list.findIndex(c => c.key === r.key) : -1;
    if (i < 0) { missing.push(r.key); continue; }
    if (Object.values(out).some(l => l.some(c => c.key === r.key))) throw new Error(`${r.key} already has a court in data/world/characters`);
    (out[r.region] ??= []).push(list.splice(i, 1)[0]);
    moved.push(r.key);
  }
  return { target: out, pending: rest, moved, missing };
}

const readCourts = dir => existsSync(dir) ? Object.fromEntries(readdirSync(dir).filter(f => f.endsWith('.json')).sort().map(f => [f.slice(0, -5), readJson(path.join(dir, f))])) : {};
/** Writes a court list in the layout of the file it replaces: its indent (1, 2 or a tab, by round trip; 2 when none matches) and its line ends. */
export function renderCourts(list, previous = null) {
  const text = previous ?? '', eol = text.includes('\r\n') ? '\r\n' : '\n', flat = text.replace(/\r\n/g, '\n');
  const indent = flat ? ([2, 1, '\t'].find(i => `${JSON.stringify(JSON.parse(flat), null, i)}\n` === flat) ?? 2) : 2;
  return `${JSON.stringify(list, null, indent)}\n`.replace(/\n/g, eol);
}

/** The moves: a pure function of the roster, the cell maps and the culture file text. */
export function plan({ roster, cells, additionCells, gameText, tags }) {
  const want = tags ? new Set(tags) : null;
  const moving = (roster.additions ?? []).filter(r => !want || want.has(r.tag));
  const missing = want ? [...want].filter(t => !moving.some(r => r.tag === t)) : [];
  const known = new Set(roster.realms.map(r => r.tag));
  for (const r of moving) if (known.has(r.tag)) throw new Error(`${r.tag} is already a realm`);
  const moved = new Set(moving.map(r => r.tag));
  const remaining = (roster.additions ?? []).filter(r => !moved.has(r.tag));
  const realms = [...roster.realms, ...moving];
  const haveCell = new Set(cells.map(c => c.tag));
  const newCells = additionCells.filter(c => moved.has(c.tag) && !haveCell.has(c.tag));
  const noCell = moving.filter(r => !additionCells.some(c => c.tag === r.tag) && !haveCell.has(r.tag)).map(r => r.tag);
  const game = JSON.parse(gameText);
  const held = culturesHeldBy(realms);
  const withNote = Object.keys(game.cultures).filter(k => game.cultures[k].unused && held.has(k));
  const { text, dropped } = dropUnusedNotes(gameText, withNote);
  const next = { ...roster, realms, additions: remaining, additionsNote: remaining.length ? NOTE_REMAINING(remaining.length) : NOTE_DONE };
  return { moving, missing, remaining, next, cells: [...cells, ...newCells], newCells, noCell, gameText: text, dropped };
}

/** The plan document's opening paragraph and counts, rewritten for the rows that are still `additions`. */
export function rewritePlanDoc(md, { moved, remaining, realmCount }) {
  const open = /Written by `tools\/migrations\/roster_additions\.mjs`\. [^\n]*\n/u;
  const counts = /\nCounts: [^\n]*\n/u;
  const shared = 'Tags avoid vanilla tags and script words, ZIN\'s own, and every tag of the sibling local mods and installed Workshop mods; names pass the names generator\'s banned-word filter. Seats are world pixels on the 5,120 x 2,560 frame.';
  if (!open.test(md)) return md;
  const intro = remaining
    ? `Written by \`tools/migrations/roster_additions.mjs\`. ${remaining} of the 139 rows are still in \`tools/content/data/world/roster.json\` under \`additions\`; the other ${moved} moved to \`realms\` (\`tools/migrations/promote_additions.mjs\`), where the builder makes a full country package for each. A row moves once its flag, culture, faith, history and tree exist, and M11 places it on the map. ${shared}\n`
    : `Written by \`tools/migrations/roster_additions.mjs\`. All 139 rows have moved from \`additions\` to \`realms\` in \`tools/content/data/world/roster.json\` (\`tools/migrations/promote_additions.mjs\`), so the builder makes a full country package for each; M11 places them on the map. The table below lists the rows as they were decided. ${shared}\n`;
  md = md.replace(open, () => intro);
  md = md.replace(counts, () => `\nCounts: 122 realms of K94 and 17 of the drawn regions (K96), 139 in all; the roster has ${realmCount} realms.\n`);
  const need = 'Every row above needs all of these before it moves to `realms`; the lead schedules them.';
  if (!remaining) md = md.replace(need, () => 'Every row above needed all of these before it moved to `realms`; this is the list the move checked.');
  return md;
}

const LF = s => s.replace(/\r\n/g, '\n');
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2), apply = args.includes('--apply');
  const ti = args.indexOf('--tags');
  const tags = ti >= 0 ? (args[ti + 1] ?? '').split(',').map(s => s.trim()).filter(Boolean) : null;
  const roster = readJson(FILES.roster), gameText = LF(readFileSync(FILES.game, 'utf8'));
  const p = plan({ roster, cells: readJson(FILES.cells), additionCells: readJson(FILES.additionCells), gameText, tags });
  const pendingDir = path.join(FILES.courts, 'additions');
  const courts = moveCourts(p.moving, readCourts(pendingDir), readCourts(FILES.courts));
  const total = roster.additions.length;
  console.log(`${apply ? 'applying' : 'plan'}: ${p.moving.length} of ${total} additions move to realms (${roster.realms.length} -> ${p.next.realms.length}); ${p.remaining.length} stay`);
  if (p.missing.length) console.log(`  not in additions: ${p.missing.join(', ')}`);
  console.log(`  flag cells merged: ${p.newCells.length}${p.noCell.length ? `; no cell for ${p.noCell.join(', ')}` : ''}; unaccepted: ${p.newCells.filter(c => !c.accepted).map(c => c.tag).join(', ') || 'none'}`);
  console.log(`  courts moved: ${courts.moved.length}; no court yet: ${courts.missing.length}`);
  console.log(`  \`unused\` notes dropped: ${p.dropped.length}${p.dropped.length ? ` (${p.dropped.join(', ')})` : ''}`);
  if (apply) {
    if (p.missing.length) throw new Error(`not in additions: ${p.missing.join(', ')}`);
    const out = (f, s) => writeFileSync(f, s, { encoding: 'utf8' });
    out(FILES.roster, `${JSON.stringify(p.next, null, 1)}\n`);
    out(FILES.cells, `${JSON.stringify(p.cells, null, 2)}\n`);
    out(FILES.game, p.gameText);
    for (const [region, list] of Object.entries(courts.target)) {
      const f = path.join(FILES.courts, `${region}.json`), had = existsSync(f);
      if (had && !courts.moved.some(k => p.moving.find(r => r.key === k)?.region === region)) continue;
      out(f, renderCourts(list, had ? readFileSync(f, 'utf8') : null));
    }
    for (const [region, list] of Object.entries(courts.pending)) {
      const f = path.join(pendingDir, `${region}.json`);
      if (!existsSync(f) || list.length === readJson(f).length) continue;
      if (list.length) out(f, renderCourts(list, readFileSync(f, 'utf8'))); else unlinkSync(f);
    }
    out(FILES.plan, rewritePlanDoc(LF(readFileSync(FILES.plan, 'utf8')), { moved: 139 - p.remaining.length, remaining: p.remaining.length, realmCount: p.next.realms.length }));
  }
}
