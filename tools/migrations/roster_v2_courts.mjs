// Roster v2: the courts of the new realms (docs/plans/roster_v2_build/plan.md section 13). Each land's lane writes the advisors and
// commanders of its new realms into tools/content/data/world/roster_v2_courts/<land>.json; the characters migration (T3) merges them into
// tools/content/data/world/characters/<land>.json with the rulers and heirs. Nobody writes characters/*.json by hand.
//
// Input, one file per land:
//   { "land": "<land>", "source": "<lane and date>",
//     "realms": { "<realm key>": { "advisors": [ADVISOR, ...], "commanders": [COMMANDER, ...], "note": "<why a strange court is smaller>" } } }
// ADVISOR and COMMANDER take the fields of today's records in characters/<land>.json:
//   ADVISOR    id, name, given, office, gender, people, born, slot (political_advisor | theorist | high_command | army_chief | navy_chief),
//              traits [advisor trait ids already used in characters/*.json or defined in common/], role, portrait, canon
//   COMMANDER  id, name, given, office, gender, people, born, type (field_marshal | corps_commander | navy_leader),
//              skill { level, attack, defense, planning, logistics } (navy: level, attack, defense, maneuvering, coordination), traits, role,
//              portrait, canon
// Ids are zin_<realm key>_<given, lower case>, unique across every land. Gender is "male" (K54) except in the courts of the owner's kept
// women's kinds (answer 104; the realms in roster_v2_k54_characters.json keptWomenNewRealms), or "none" for a being without one. A strange
// or wild realm, or any realm with a strange kind, may have a smaller court with a note saying why.
//
//   node tools/migrations/roster_v2_courts.mjs --check [land ...]   checks the input files (all lands when none is named) and exits 1 on errors
import { readFileSync, readdirSync, existsSync } from 'node:fs';

const ROOT = new URL('../../', import.meta.url);
const read = rel => JSON.parse(readFileSync(new URL(rel, ROOT), 'utf8'));
const SLOTS = new Set(['political_advisor', 'theorist', 'high_command', 'army_chief', 'navy_chief']);
const TYPES = new Set(['field_marshal', 'corps_commander', 'navy_leader']);
const COMMON = ['id', 'name', 'given', 'office', 'gender', 'people', 'born', 'traits', 'role', 'portrait', 'canon'];
export const COURT = { advisors: 3, commanders: 2 };

export function checkCourts(land, doc, { overlay, roster, characters, women = new Set(), returning = [] }) {
  const errors = [], warnings = [];
  // the new realms of the land: the overlay's rows, with land and kind from docs/world/roster/roster_v2.json
  const info = new Map(roster.realms.map(r => [r.key, r]));
  // the overlay's key can differ from the roster's when the roster key is taken in the game (ren -> ren_middle): rosterKey joins them
  const rk = r => r.rosterKey ?? r.key;
  const newRealms = new Map(overlay.realms.filter(r => info.get(rk(r))?.land === land).map(r => [r.key, { ...r, strange: ['strange realm', 'wild realm'].includes(info.get(rk(r)).kind) || !!info.get(rk(r)).strangeKind }]));
  // a returning realm whose people the owner's rules replaced (docs/world/roster/returning.json, group "rules on peoples": Bazgor for
  // Zhavokh and the rest, answers 247 and 253) counts as new for its court: today's court belongs to the barred people, and the
  // characters migration (T3) builds its court from this file under the people it has now
  // Bazgor is not in the returning list: it continues Zhavokh's tag ZHA as a realm of the chapter (judgements CONTINUES), its ash
  // wraiths barred (K106, K220) and replaced by orcs and ogres (answers 247, 253), so it counts the same way
  const replaced = [...returning, { key: 'bazgor', group: 'rules on peoples', onMap: true, land: 'ember_lands' }];
  for (const r of replaced) {
    if (r.group !== 'rules on peoples' || !r.onMap || newRealms.has(r.key)) continue;
    const i = info.get(r.key);
    if ((i?.land ?? r.land) !== land) continue;
    newRealms.set(r.key, { key: r.key, returning: true, strange: ['strange realm', 'wild realm'].includes(i?.kind) || !!i?.strangeKind });
  }
  const takenIds = new Set();
  for (const f of Object.keys(characters)) for (const r of characters[f]) for (const c of [r.ruler, r.heir, ...(r.advisors ?? []), ...(r.commanders ?? []), ...(r.figures ?? [])]) if (c?.id) takenIds.add(c.id);
  const seen = new Set();
  if (doc.land !== land) errors.push(`land is "${doc.land}", the file is for ${land}`);
  for (const [key, court] of Object.entries(doc.realms ?? {})) {
    const realm = newRealms.get(key);
    if (!realm) { errors.push(`${key}: not a new realm of ${land}`); continue; }
    const strange = realm.strange;
    for (const [part, want] of Object.entries(COURT)) {
      const n = (court[part] ?? []).length;
      if (n < want && !(strange && court.note)) errors.push(`${key}: ${n} ${part}, a court has ${want}${strange ? ' (a strange realm may have fewer with a note saying why)' : ''}`);
    }
    for (const [part, list] of [['advisors', court.advisors ?? []], ['commanders', court.commanders ?? []]]) for (const c of list) {
      const at = `${key} ${c.id ?? '(no id)'}`;
      for (const f of COMMON) if (c[f] == null || c[f] === '') errors.push(`${at}: no ${f}`);
      if (c.id && !c.id.startsWith(`zin_${key}_`)) errors.push(`${at}: the id starts zin_${key}_`);
      if (c.id && (takenIds.has(c.id) || seen.has(c.id))) errors.push(`${at}: the id is taken`);
      seen.add(c.id);
      if (c.gender && !['male', 'none'].includes(c.gender) && !women.has(key)) errors.push(`${at}: gender ${c.gender} (K54: men, except the owner's twelve kept women and their kinds' courts)`);
      if (part === 'advisors' && !SLOTS.has(c.slot)) errors.push(`${at}: slot ${c.slot} is none of ${[...SLOTS].join(', ')}`);
      if (part === 'commanders') {
        if (!TYPES.has(c.type)) errors.push(`${at}: type ${c.type} is none of ${[...TYPES].join(', ')}`);
        if (!c.skill || typeof c.skill.level !== 'number') errors.push(`${at}: no skill level`);
      }
      if (!Array.isArray(c.traits)) errors.push(`${at}: traits is no list`);
    }
  }
  for (const key of newRealms.keys()) if (!(key in (doc.realms ?? {}))) warnings.push(`${key}: no court yet`);
  return { errors, warnings };
}

if (process.argv[2] === '--check') {
  const overlay = read('tools/content/data/world/roster_v2_overlay.json');
  const roster = read('docs/world/roster/roster_v2.json');
  const dir = 'tools/content/data/world/characters/';
  const characters = Object.fromEntries(readdirSync(new URL(dir, ROOT)).filter(f => f.endsWith('.json')).map(f => [f, read(dir + f)]));
  const lands = process.argv.slice(3).length ? process.argv.slice(3) : [...new Set(roster.realms.filter(r => overlay.realms.some(o => (o.rosterKey ?? o.key) === r.key)).map(r => r.land))].sort();
  let bad = 0;
  for (const land of lands) {
    const rel = `tools/content/data/world/roster_v2_courts/${land}.json`;
    if (!existsSync(new URL(rel, ROOT))) { console.log(`${land}: no file yet (${rel})`); continue; }
    const returning = existsSync(new URL('docs/world/roster/returning.json', ROOT)) ? read('docs/world/roster/returning.json').realms : [];
    const { errors, warnings } = checkCourts(land, read(rel), { overlay, roster, characters, returning, women: new Set(read('tools/content/data/world/roster_v2_k54_characters.json').keptWomenNewRealms?.realms ?? []) });
    console.log(`${land}: ${errors.length} errors, ${warnings.length} realms without a court`);
    for (const e of errors) console.log('  ' + e);
    for (const w of warnings) console.log('  - ' + w);
    bad += errors.length;
  }
  process.exit(bad ? 1 : 0);
}
