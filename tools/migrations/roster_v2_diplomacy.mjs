// Roster v2, tranche T3: the leagues of the start on the chapters' members (plan.md section 4 step 7). It rewrites, text-preserving, the
// member lists of tools/content/data/diplomacy.json `factions` (each faction's `members` or `alsoMembers`), from the chapters' standings
// in docs/world/roster/roster_v2.json:
//   concord (the Oath of Parim)        Aenor's subjects (unchanged rule) and every free realm whose standing is "Oath" / "Oath member" /
//                                      "in the Oath"; Talsel and Sulbael are gone, Kunhrim and Perlona are Dovhrim and Tezmona
//   dark_sea_accord (the Hearth-Iron)  Dondor with Belonton, Blackton and the Urdung (dark_lands.md)
//   stabilo_pact (the Measure)         Stabilo with Drak, its client, and the league's members Oreton, Furro and Olor (east_lands.md)
//   noris_treaty                       Noris with Mostok, its client (east_lands.md); Naamis's standing names no treaty
//   southern_dominion                  Nazerun (Puvulan's place, owner answers 248 and 251) with its full subjects: every realm whose
//                                      standing is "vassal of Nazerun" (ember_lands.md section 3.3); the leader is rewritten too
//   northern_accord, leren_compact     unchanged (Coldor and Horidor, the Kept Fire; Lerendor and Eekedor, the Sounding Whale)
//
//   node tools/migrations/roster_v2_diplomacy.mjs             dry run
//   node tools/migrations/roster_v2_diplomacy.mjs --out DIR   writes DIR/tools/content/data/diplomacy.json
//   node tools/migrations/roster_v2_diplomacy.mjs --apply     writes the tree (only with the roster migration)
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseJsonPositions, applyEdits } from './json_edit.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const FILE = 'tools/content/data/diplomacy.json';
const member = (obj, k) => obj.members.find(m => m.key.value === k);

// The Oath's free members: the chapters' standing of a realm on the map that is in the Oath and is not one of Aenor's subjects.
export function oathMembers(v) {
  const on = v.realms.filter(r => r.onMap);
  return on.filter(r => r.name !== 'Aenor' && /\bOath\b/.test(r.standing ?? '') && !/(outside|not in) the Oath/.test(r.standing ?? '') && !/^(vassal|subject) of Aenor|Aenor's chartered dominion/.test(r.standing ?? '')).map(r => r.name);
}

export function lists(v) {
  return {
    concord: { field: 'alsoMembers', names: oathMembers(v) },
    dark_sea_accord: { field: 'members', names: ['Belonton', 'Blackton', 'The Urdung'] },
    stabilo_pact: { field: 'members', names: ['Drak', 'Oreton', 'Furro', 'Olor'] },
    noris_treaty: { field: 'members', names: ['Mostok'] },
    southern_dominion: { field: 'members', leader: 'Nazerun', names: v.realms.filter(r => r.onMap && /^vassal of Nazerun\b/.test(r.standing ?? '')).map(r => r.name) },
  };
}

export function migrate(text, v) {
  const tree = parseJsonPositions(text);
  const factions = member(tree, 'factions').value.items;
  const want = lists(v), edits = [], done = [];
  for (const f of factions) {
    const key = member(f, 'key')?.value.value;
    if (!want[key]) continue;
    const m = member(f, want[key].field);
    if (!m) throw new Error(`diplomacy: ${key} has no ${want[key].field}`);
    edits.push({ start: m.value.start, end: m.value.end, text: JSON.stringify(want[key].names).replace(/","/g, '","') });
    if (want[key].leader) {
      const l = member(f, 'leader');
      if (!l) throw new Error(`diplomacy: ${key} has no leader`);
      edits.push({ start: l.value.start, end: l.value.end, text: JSON.stringify(want[key].leader) });
    }
    done.push(key);
  }
  const missing = Object.keys(want).filter(k => !done.includes(k));
  if (missing.length) throw new Error(`diplomacy: no faction ${missing.join(', ')}`);
  return applyEdits(text, edits);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const v = JSON.parse(readFileSync(path.join(ROOT, 'docs/world/roster/roster_v2.json'), 'utf8'));
  const out = migrate(readFileSync(path.join(ROOT, FILE), 'utf8'), v);
  for (const [k, l] of Object.entries(lists(v))) console.log(k, l.field, l.names.length, l.names.join(', '));
  const dir = process.argv.includes('--apply') ? ROOT : process.argv.includes('--out') ? path.resolve(process.argv[process.argv.indexOf('--out') + 1]) : null;
  if (dir) { mkdirSync(path.dirname(path.join(dir, FILE)), { recursive: true }); writeFileSync(path.join(dir, FILE), out); console.log('wrote', path.join(dir, FILE)); }
}
