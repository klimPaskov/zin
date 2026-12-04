// K161 (owner, 15 November 2026: "Fold all three back"): Aellaethadorn (AET), Faenveniel (FNV) and Snaritik (SNR), the realms the K128
// map made from Selen's unlabelled forests and coast mountains, leave the roster; their states go back to Selen in the map lane's fold
// write (docs: the map lane's k161_selen_fold note), and this migration removes the three realms from the peoples lane's sources in the
// same build. It writes, deterministically and text-preserving (json_edit.mjs; a second run changes nothing):
//   1. roster.json: the three rows go; Selen's `peoples` keeps the people who stay in the folded lands as Selen's subjects of other kinds
//      (the lead, 15 November 2026): elves and goblins by their share of Selen's people after the fold, men the rest;
//   2. cultures.json: the three names leave their cultures' country lists (the Stayed Houses keep Nerivaellora, the Crag Warrens Rikskrit);
//   3. the seats, trees and content of the additions (data/additions_content.json byKey and trees, data/world/additions_content.json);
//   4. the characters (data/world/characters/middle_lands.json) and their places in the portrait pools (portrait_pools.json); the pools
//      keep their pictures, which Nerivaellora and Rikskrit still draw on;
//   5. the flag cells (realm-flags-cells.json, additions-flags-cells.json) and the banner grounds (heraldry_additions_banners.json); the
//      three flag sheets in art/source/flags/additions are deleted by the commit, and their provenance lines stay (append-only);
//   6. the seats of the politics step (tools/politics/realm_seeds.mjs SEATS);
//   7. their zero population targets and landless entries, which the map write (f5d6fd106) kept until this removal.
// Then regenerate: heraldry/additions_designs.mjs --write, politics/realm_seeds.mjs --write, content/write_warfare_ids.mjs. The build
// writes the game files, the asset manifest and docs/design. The map lane's write owns the states, population targets and geography.
//
//   node tools/migrations/k161_selen_fold.mjs            dry run: lists what would change
//   node tools/migrations/k161_selen_fold.mjs --apply    writes
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseJsonPositions, applyEdits } from './json_edit.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const apply = process.argv.includes('--apply');
const TAGS = new Set(['AET', 'FNV', 'SNR']);
const KEYS = new Set(['aellaethadorn', 'faenveniel', 'snaritik']);
const NAMES = new Set(['Aellaethadorn', 'Faenveniel', 'Snaritik']);
// The people each realm held before the fold, as the map lane moved them into Selen (its k161_selen_fold note, 15 November 2026).
const MOVED = { faenveniel: 215800, aellaethadorn: 200000, snaritik: 112100 };
const report = [];

// --------------------------------------------------------------------------------------------------------------- text-preserving edits
const BOM = '﻿';
function edit(rel, fn) {
  const file = path.join(ROOT, rel);
  const raw = readFileSync(file, 'utf8');
  const bom = raw.startsWith(BOM) ? BOM : '';
  const text = raw.slice(bom.length);
  const edits = [], log = [];
  fn(parseJsonPositions(text), text, edits, log);
  if (!edits.length) { report.push(`${rel}: nothing to change`); return; }
  const out = applyEdits(text, edits);
  JSON.parse(out); // the result must still be JSON
  report.push(`${rel}: ${log.join('; ')}`);
  if (apply) writeFileSync(file, bom + out, 'utf8');
}
const member = (obj, key) => obj.members.find((m) => m.key.value === key);
const val = (text, node) => JSON.parse(text.slice(node.start, node.end));
// Remove the items of an array node whose index is in `drop`, a contiguous run at a time so that no two ranges overlap.
function dropItems(arr, drop, edits) {
  const idx = [...drop].sort((a, b) => a - b), n = arr.items.length;
  const runs = [];
  for (const i of idx) { const r = runs.at(-1); if (r && r[1] === i - 1) r[1] = i; else runs.push([i, i]); }
  for (const [a, b] of runs) {
    if (b < n - 1) edits.push({ start: arr.items[a].start, end: arr.items[b + 1].start, text: '' });
    else if (a > 0) edits.push({ start: arr.items[a - 1].end, end: arr.items[b].end, text: '' });
    else edits.push({ start: arr.items[0].start, end: arr.items[n - 1].end, text: '' });
  }
}
// The same for the members of an object node.
function dropMembers(obj, keys, edits) {
  const drop = new Set(obj.members.map((m, i) => (keys.has(m.key.value) ? i : -1)).filter((i) => i >= 0));
  if (!drop.size) return 0;
  dropItems({ items: obj.members }, drop, edits);
  return drop.size;
}
const tagOf = (text, it) => { const m = it.type === 'object' && member(it, 'tag'); return m ? val(text, m.value) : null; };
const byTag = (text, arr) => new Set(arr.items.map((it, i) => (TAGS.has(tagOf(text, it)) ? i : -1)).filter((i) => i >= 0));

// ------------------------------------------------------------------------------------------------------------------------- 1. roster
const W = 'tools/content/data/world';
edit(`${W}/roster.json`, (root, text, edits, log) => {
  const realms = member(root, 'realms').value;
  const rows = realms.items.map((it) => val(text, it));
  const gone = rows.filter((r) => TAGS.has(r.tag));
  const sel = rows.find((r) => r.tag === 'SEL');
  if (gone.length) {
    // Selen's people after the fold: the map lane's write moves the three realms' people into Selen's total (its sync of the roster's
    // population fields); before that sync the total is Selen's own plus theirs.
    // The map write (f5d6fd106) has synced the roster when the three rows hold no people: their people are then in Selen's total, and
    // the people each held are the figures the map lane moved (MOVED).
    const synced = gone.every((r) => !r.population);
    const moved = (r) => r.population || MOVED[r.key];
    const total = synced ? sel.population : sel.population + gone.reduce((s, r) => s + r.population, 0);
    log.push(synced ? 'the map write has synced Selen\'s population' : 'the map write has not run: Selen\'s population counted with the three realms\' people');
    const share = (people) => Math.round((gone.filter((r) => r.people === people).reduce((s, r) => s + moved(r), 0) / total) * 100) / 100;
    const elves = share('elves'), goblins = share('goblins');
    const peoples = { men: Math.round((1 - elves - goblins) * 100) / 100, elves, goblins };
    const selNode = realms.items[rows.indexOf(sel)];
    const p = member(selNode, 'peoples').value;
    edits.push({ start: p.start, end: p.end, text: JSON.stringify(peoples).replace(/,/g, ', ').replace(/:/g, ': ') });
    log.push(`Selen's peoples ${JSON.stringify(val(text, p))} -> ${JSON.stringify(peoples)} (of ${total})`);
    dropItems(realms, byTag(text, realms), edits);
    log.push(`removed ${gone.map((r) => r.tag).join(', ')}`);
  }
});

// ---------------------------------------------------------------------------------------------------------------------- 2. cultures
edit(`${W}/cultures.json`, (root, text, edits, log) => {
  const walk = (node) => {
    if (node.type === 'object') for (const m of node.members) {
      if (m.key.value === 'countries' && m.value.type === 'array') {
        const drop = new Set(m.value.items.map((it, i) => (it.type === 'string' && NAMES.has(it.value) ? i : -1)).filter((i) => i >= 0));
        if (drop.size) { log.push(`countries list at ${m.value.start}: -${[...drop].map((i) => m.value.items[i].value).join(', ')}`); dropItems(m.value, drop, edits); }
      } else walk(m.value);
    } else if (node.type === 'array') node.items.forEach(walk);
  };
  walk(root);
});

// --------------------------------------------------------------------------------------------------------- 3. additions' seats and content
edit('tools/content/data/additions_content.json', (root, text, edits, log) => {
  const walk = (node, at) => {
    if (node.type !== 'object') return;
    const n = dropMembers(node, KEYS, edits);
    if (n) log.push(`${at}: -${n}`);
    else for (const m of node.members) walk(m.value, `${at}.${m.key.value}`);
  };
  walk(root, '');
});
edit(`${W}/additions_content.json`, (root, text, edits, log) => {
  const realms = member(root, 'realms').value, drop = byTag(text, realms);
  if (drop.size) { dropItems(realms, drop, edits); log.push(`realms -${drop.size}`); }
});

// ------------------------------------------------------------------------------------------------- 4. characters and portrait pool places
edit(`${W}/characters/middle_lands.json`, (root, text, edits, log) => {
  const drop = byTag(text, root);
  if (drop.size) { dropItems(root, drop, edits); log.push(`realms -${drop.size}`); }
});
edit(`${W}/portrait_pools.json`, (root, text, edits, log) => {
  for (const list of ['pools', 'held']) {
    for (const pool of member(root, list).value.items) {
      const ch = member(pool, 'characters')?.value;
      if (!ch) continue;
      const drop = byTag(text, ch);
      if (!drop.size) continue;
      const key = member(pool, 'key') ?? member(pool, 'id');
      log.push(`${list} ${key ? val(text, key.value) : pool.start}: -${drop.size}`);
      dropItems(ch, drop, edits);
    }
  }
});

// ---------------------------------------------------------------------------------------------------------------------------- 5. flags
for (const rel of ['tools/content/data/realm-flags-cells.json', 'tools/content/data/additions-flags-cells.json']) {
  edit(rel, (root, text, edits, log) => {
    const arr = root.type === 'array' ? root : member(root, 'cells').value, drop = byTag(text, arr);
    if (drop.size) { dropItems(arr, drop, edits); log.push(`cells -${drop.size}`); }
  });
}
// The map write left the three as landless realms with zero targets until this removal (population_targets.json design.lore and
// realms; landless_at_start.json).
edit(`${W}/population_targets.json`, (root, text, edits, log) => {
  const a = dropMembers(member(member(root, 'design').value, 'lore').value, TAGS, edits);
  const b = dropMembers(member(root, 'realms').value, TAGS, edits);
  if (a + b) log.push(`design.lore -${a}; realms -${b}`);
});
edit(`${W}/landless_at_start.json`, (root, text, edits, log) => {
  const n = dropMembers(member(root, 'realms').value, TAGS, edits);
  if (n) log.push(`realms -${n}`);
});
edit(`${W}/heraldry_additions_banners.json`, (root, text, edits, log) => {
  const n = dropMembers(member(root, 'banners').value, TAGS, edits);
  if (n) log.push(`banners -${n}`);
});

// --------------------------------------------------------------------------------------------------------------------- 6. politics seats
{
  const rel = 'tools/politics/realm_seeds.mjs', file = path.join(ROOT, rel);
  const text = readFileSync(file, 'utf8');
  const out = text.split('\n').filter((l) => !/^  (AET|FNV|SNR): \{ at: \[/.test(l)).join('\n');
  const n = text.split('\n').length - out.split('\n').length;
  report.push(`${rel}: ${n ? `seats -${n}` : 'nothing to change'}`);
  if (apply && n) writeFileSync(file, out, 'utf8');
}

console.log(`${apply ? 'applied' : 'dry run'} (K161, Selen's fold):\n  ${report.join('\n  ')}`);
if (!apply) console.log('Then: heraldry/additions_designs.mjs --write; politics/realm_seeds.mjs --write; content/write_warfare_ids.mjs; delete art/source/flags/additions/realm-flags-add-{AET,FNV,SNR}.png.');
