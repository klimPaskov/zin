// Plans event1 batches of story event pictures for the peoples whose looks the owner has passed (answer 286, 27 November 2026: scale
// overnight "story event pictures on accepted peoples"). One picture per request (answer 223); the lanes write each scene from the
// event's own title and text (LANES 2a) and the lint holds them to the people, the Ember Lands and the demon-kind rules.
//
//   node tools/content/assets_bulk/plan_people_events.mjs <first batch number> <batch size> <lane>,<lane>... [--dry]
//
// An event is taken when its realm (roster.json: the realm whose key is the event namespace less zin_ / zin_regional_) has one of the
// passed peoples as its people, or when its title or text names one of them, and no event1 batch has drawn it yet. Story events come
// first, in the event manifest's priority order; flavour pictures are left out (they serve events of every region). Batches go to the
// lanes in turn.
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const B = path.join(ROOT, 'docs/plans/assets_bulk/batches');
const json = f => JSON.parse(readFileSync(f, 'utf8'));
// The peoples the owner has passed for event pictures (answers 247, 256, 257, 260, 262, 280, 281), as roster people keys, with the
// words that name them in event text.
export const PASSED = {
  elves: /\b(elves|elf|elven)\b/i, sun_elves: /\bsun[- ]elves\b/i, dwarves: /\b(dwarves|dwarf|dwarven)\b/i, ents: /\bents?\b/i,
  demons: /\b(demons?|netherborn)\b/i, devils: /\bdevils?\b/i, the_dead: /\b(the dead|undead|skeletons?)\b/i, goblins: /\b(hob)?goblins?\b/i,
  dwarf_goblins: /\bdwarf-goblins?\b/i, hobgoblins: /\bhobgoblins?\b/i, ogres: /\bogres?\b/i, trolls: /\btrolls?\b/i,
  // answer 288 (28 November 2026): each of these shows the owner a first ten (--only=<people> --max=10) before it scales
  orcs: /\b(orcs?|orcish)\b/i, ice_trolls: /\bice[- ]trolls?\b/i, mycids: /\b(mycids?|mushroom[- ]folk)\b/i, gnomes: /\b(gnomes?|gnomish)\b/i, forgotten_giants: /\bforgotten giants?\b/i,
  // the lead (29 November 2026): the peoples whose looks passed on 28 and 29 November; Kaathrel is named by the ushkaal people
  esiroth: /\besiroth\b/i, shemaar: /\bshemaar\b/i, baazir: /\bbaazir\b/i, ushkaal: /\bushkaal\b/i, nurioth: /\bnurioth\b/i,
  chorwyn: /\bchorwyn\b/i, rudthel: /\brudthel\b/i, tiruun: /\btiruun\b/i, suunaq: /\bsuunaq\b/i,
};
const [first, size, lanes] = process.argv.slice(2).filter(a => !a.startsWith('--'));
const dry = process.argv.includes('--dry');
// --only=<people>,<people> plans a first ten for newly passed peoples; --max caps the events taken.
const optOf = k => (process.argv.find(a => a.startsWith(`--${k}=`)) ?? '').slice(k.length + 3);
const only = optOf('only') ? optOf('only').split(',') : null, max = Number(optOf('max')) || Infinity;
const passedOf = only ? Object.fromEntries(Object.entries(PASSED).filter(([k]) => only.includes(k))) : PASSED;
if (!first || !size || !lanes) { console.log('usage: plan_people_events.mjs <first batch number> <batch size> <lane>,<lane>... [--dry]'); process.exit(1); }

const roster = json(path.join(ROOT, 'tools/content/data/world/roster.json'));
const realmPeople = new Map(roster.realms.map(r => [r.key, r.people]));
const drawn = new Set();
for (const f of readdirSync(B).filter(n => /^b\d+\.json$/.test(n))) {
  const b = json(path.join(B, f));
  // Only the single-picture rounds count: the four-picture sheets before answer 232 never shipped and are drawn again one by one.
  if (b.method === 'event1') for (const s of b.sheets ?? []) for (const k of s.keys ?? []) drawn.add(k);
}
const man = json(path.join(ROOT, 'docs/plans/assets_bulk/event_manifest.json'));
const realmOf = ns => ns.replace(/^zin_(regional_)?/, '');
// The shared trees of the passed peoples (zin_shared_<people>, the lead, 29 November 2026) belong to their people, not to a realm.
const personOf = e => { const sh = /^zin_shared_(.+)$/.exec(e.namespace); return sh && PASSED[sh[1]] ? sh[1] : realmPeople.get(realmOf(e.namespace)); };
// --men takes men's realms too (the lead, 28 November: every event still on generic art whose scene shows men or passed peoples),
// ordered realm by realm; --skip-ns=<regex> leaves out namespaces (the reworked trees until the focus lane confirms their events stay).
// --ns=<regex> keeps only those namespaces; --skip-keys=<key>,... leaves out single events (a reworked tree's changed and new events,
// drawn from their new text once the rework lands).
const men = process.argv.includes('--men'), skipNs = optOf('skip-ns') ? new RegExp(optOf('skip-ns')) : null;
const onlyNs = optOf('ns') ? new RegExp(optOf('ns')) : null, skipKeys = new Set(optOf('skip-keys').split(',').filter(Boolean));
const pick = man.beats.filter(e => !drawn.has(e.key) && !e.has_own && !skipKeys.has(e.key) && !(skipNs && skipNs.test(e.namespace)) && !(onlyNs && !onlyNs.test(e.namespace)) && (
  Object.keys(passedOf).includes(personOf(e)) ||
  (men && [undefined, 'men'].includes(personOf(e))) ||
  Object.values(passedOf).some(re => re.test(`${e.title} ${e.desc}`))))
  .sort(men ? (a, b) => a.namespace.localeCompare(b.namespace, 'en') || a.key.localeCompare(b.key, 'en', { numeric: true }) : (a, b) => a.priority - b.priority || a.key.localeCompare(b.key, 'en'))
  .slice(0, max);
const laneList = lanes.split(',');
const batches = [];
for (let i = 0; i < pick.length; i += Number(size)) {
  const n = Number(first) + batches.length, id = `b${n}`;
  if (existsSync(path.join(B, `${id}.json`))) throw new Error(`${id} exists`);
  const part = pick.slice(i, i + Number(size));
  batches.push({ batch: id, lane: laneList[batches.length % laneList.length], family: 'event', method: 'event1', note: 'Story event pictures on the peoples the owner passed (answer 286: scale overnight), one picture per request; the lane writes each scene from the event text (LANES 2a).', sheets: part.map(e => ({ sheet: `ev-${e.key.replace(/_/g, '-')}`, keys: [e.key] })) });
}
if (!dry) for (const b of batches) writeFileSync(path.join(B, `${b.batch}.json`), JSON.stringify(b, null, 1) + '\n');
const byPeople = {};
for (const e of pick) { const p = personOf(e) ?? 'named in text'; byPeople[p] = (byPeople[p] ?? 0) + 1; }
console.log(JSON.stringify({ events: pick.length, batches: batches.map(b => `${b.batch} ${b.lane} ${b.sheets.length}`), byPeople }, null, 1));
