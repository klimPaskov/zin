// Roster v2, tranche T1c: write the world bible's realms into the roster (docs/plans/roster_v2_build/plan.md, section 4 step 1; owner
// answer 93, "Build it into the game now"). It reads tools/content/data/world/roster_v2_overlay.json (tools/migrations/roster_v2_overlay.py)
// and docs/world/roster/roster_v2.json, and rewrites, text-preserving (json_edit.mjs: every kept row keeps its own bytes):
//   data/world/roster.json            the 104 realms that end are removed; the 37 renamed realms take their new name and adjective and keep
//                                     the old name as a former label (so the tag check still finds the tag's letter); the continued realms
//                                     whose standing the chapters change take the new overlord and bond; every realm on the map takes the
//                                     chapter's population; Infous's tag carries Torenor; the 119 new realms are added at the end.
//   data/world/landless_at_start.json the ending realms leave it; Aenoro joins it (its 13 states go to Aenor, and it is released in the fall).
// The tags of continued realms never change (plan section 3).
//
//   node tools/migrations/roster_v2.mjs                 dry run: the summary, writes nothing
//   node tools/migrations/roster_v2.mjs --out DIR       writes the two files under DIR (same relative paths), for a scratch build
//   node tools/migrations/roster_v2.mjs --apply         writes the two files in the tree
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseJsonPositions, applyEdits } from './json_edit.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const W = 'tools/content/data/world';
export const FILES = { roster: `${W}/roster.json`, landless: `${W}/landless_at_start.json` };
const readJson = rel => JSON.parse(readFileSync(path.join(ROOT, rel), 'utf8'));
// The realms behind the map that keep a tag of today (roster_v2.json): the members inside Aenor, Infous's tag under its chapter name
// Torenor, and Aenoro, whose isle Aenor holds at the start.
// Dolpar, Mustnom and Hrakbrund stay landless at the start with their tags (roster_v2.json lists them behind the map as new rows; their
// tags, courts and release events already exist).
const BEHIND = { LEI: 'Leimon', ARO: 'Arcedor', ERO: 'Eronola', IFO: 'Torenor', ORH: 'Aenoro', DOL: 'Dolpar', MUS: 'Mustnom', HRA: 'Hrakbrund' };
// Fields of an overlay row that are evidence for the review, not roster data.
const OVERLAY_ONLY = ['basis', 'ruler', 'strangeKind'];

const member = (obj, k) => obj.members.find(m => m.key.value === k);

export function migrate({ rosterText, landless, overlay, v2, capitals = new Map() }) {
  const problems = [];
  const ending = new Set(v2.todayRoster.filter(t => !t.continuedBy.length).map(t => t.tag));
  for (const t of Object.keys(BEHIND)) ending.delete(t);
  const renames = new Map(overlay.renames.map(r => [r.tag, r]));
  renames.set('IFO', { tag: 'IFO', from: 'Infous', to: BEHIND.IFO, adjective: 'Torenori' });
  const continued = new Map(overlay.continued.map(c => [c.tag, c]));
  const tree = parseJsonPositions(rosterText);
  const realms = member(tree, 'realms').value;
  const kept = [];
  let removed = 0;
  for (const item of realms.items) {
    const tag = member(item, 'tag').value.value;
    if (ending.has(tag)) { removed++; continue; }
    const edits = [], at = node => ({ start: node.start - item.start, end: node.end - item.start });
    const slice = rosterText.slice(item.start, item.end);
    // the indentation of the row's members, from its first member's line
    const first = item.members[0], lineStart = rosterText.lastIndexOf('\n', first.start) + 1, pad = rosterText.slice(lineStart, first.start);
    const set = (k, val) => {
      const m = member(item, k);
      if (m) edits.push({ ...at(m.value), text: JSON.stringify(val) });
      else edits.push({ start: item.members.at(-1).end - item.start, end: item.members.at(-1).end - item.start, text: `,\n${pad}${JSON.stringify(k)}: ${JSON.stringify(val)}` });
    };
    const rn = renames.get(tag);
    if (rn) {
      set('name', rn.to);
      set('adjective', rn.adjective);
      const fl = member(item, 'formerLabels');
      const labels = fl ? fl.value.items.map(x => x.value) : [];
      if (!labels.includes(rn.from)) {
        if (fl) edits.push({ ...at(fl.value), text: JSON.stringify([...labels, rn.from]) });
        else set('formerLabels', [rn.from]);
      }
    }
    const c = continued.get(tag);
    if (c) {
      if (c.overlord) { set('overlord', c.overlord.to); set('subjectType', c.subjectType.to); }
      if (c.population) set('population', c.population);
      // a returning realm with an allowed people in place of the barred one (owner answer 247), and Bazgor for Zhavokh (answers 247, 253):
      // its people, culture, language, faith, calendar, and the kind and heraldry of that people
      for (const f of ['people', 'culture', 'language', 'faith', 'calendar', 'heraldry']) if (c[f] && c[f].to != null) set(f, c[f].to);
      if (c.kind && 'to' in c.kind) set('kind', c.kind.to);   // the barred kind goes (null)
    }
    kept.push(applyEdits(slice, edits));
  }
  // the new realms, in the row layout of the file (two spaces before a row, three before its members)
  const present = new Set(realms.items.map(it => member(it, 'key').value.value));
  const added = overlay.realms.filter(r => !present.has(r.key)).map(r => {
    const row = Object.fromEntries(Object.entries(r).filter(([k]) => !OVERLAY_ONLY.includes(k)));
    return JSON.stringify(row, null, 1).split('\n').map((l, i) => (i === 0 ? l : '  ' + l)).join('\n');
  });
  const firstItem = realms.items[0], rowPad = rosterText.slice(rosterText.lastIndexOf('\n', firstItem.start) + 1, firstItem.start);
  const body = [...kept, ...added].join(`,\n${rowPad}`);
  const out = rosterText.slice(0, firstItem.start) + body + rosterText.slice(realms.items.at(-1).end);
  // landless at the start
  const L = structuredClone(landless);
  for (const t of Object.keys(L.realms)) if (ending.has(t)) delete L.realms[t];
  // Aenoro is released on its old seat, Borrak (state_assignment.json capitals: ORH, state 1243 on today's map)
  const aenoro = v2.realms.find(r => r.name === 'Aenoro' && !r.onMap && r.today?.tag === 'ORH');
  if (!aenoro) problems.push('roster_v2.json has no Aenoro behind the map on the tag ORH');
  L.realms.ORH = { why: "Roster v2 (owner answer 93): Aenoro's isle is held by Aenor at the start, and Aenoro is released as a small realm in Aenor's fall.", releaseState: capitals.get('ORH') ?? null };
  // checks on the result
  const res = JSON.parse(out);
  const tags = res.realms.map(r => r.tag), names = res.realms.map(r => r.name), keys = res.realms.map(r => r.key);
  for (const [what, list] of [['tag', tags], ['name', names], ['key', keys]]) { const seen = new Set(); for (const x of list) { if (seen.has(x)) problems.push(`two realms share the ${what} ${x}`); seen.add(x); } }
  const byKey = new Set(keys);
  for (const r of res.realms) if (r.overlord && !byKey.has(r.overlord)) problems.push(`${r.name}: overlord ${r.overlord} is no realm`);
  return { rosterText: out, landless: L, summary: { before: realms.items.length, removed, renamed: renames.size, added: added.length, after: res.realms.length }, problems };
}

export function run(args = process.argv.slice(2)) {
  const r = migrate({
    rosterText: readFileSync(path.join(ROOT, FILES.roster), 'utf8'),
    landless: readJson(FILES.landless),
    overlay: readJson(`${W}/roster_v2_overlay.json`),
    v2: readJson('docs/world/roster/roster_v2.json'),
    capitals: new Map(readJson(`${W}/state_assignment.json`).capitals.map(c => [c.tag, c.state])),
  });
  const outRoot = args.includes('--apply') ? ROOT : args.includes('--out') ? path.resolve(args[args.indexOf('--out') + 1]) : null;
  if (outRoot && !r.problems.length) {
    for (const [rel, text] of [[FILES.roster, r.rosterText], [FILES.landless, JSON.stringify(r.landless, null, 1) + '\n']]) {
      mkdirSync(path.dirname(path.join(outRoot, rel)), { recursive: true });
      writeFileSync(path.join(outRoot, rel), text);
    }
  }
  return r;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const r = run();
  console.log(JSON.stringify(r.summary));
  console.log(`problems ${r.problems.length}`); for (const p of r.problems) console.log('  ' + p);
}
