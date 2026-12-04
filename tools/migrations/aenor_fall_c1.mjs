// K180 C1: Aenor's fall realms as roster rows (docs/plans/aenor_fall/k180_tranche_plan.md, "C1: tags, country files and courts").
//
// Apply order: in the joint apply, right after tools/migrations/roster_v2.mjs (it reads the roster that migration writes). The world lane's
// overlay stays on-map only; this migration adds the realms behind the map that Aenor's fall releases.
//
// It reads
//   tools/content/data/world/aenor_fall_c1.json      the content rows (the lore lane): kind, ring, rootless, lean, culture, faith, form, seat,
//                                                    house, ruler and heir, flag mark, release point
//   docs/plans/roster_v2_build/new_tags_draft.json   each realm's tag, by its roster v2 key (the one source of tags; c446376ed)
// and rewrites, text-preserving (json_edit.mjs: every row already there keeps its own bytes):
//   tools/content/data/world/roster.json             one row per fall realm, appended to `realms`, landless (population 0, no states)
//   tools/content/data/world/landless_at_start.json  one entry per fall realm: why it holds no land, its release seat and point; the joint
//                                                    apply resolves releasePoint to the final state and writes releaseState
// A realm whose key or tag is already in the roster is left as it is, so a second run changes nothing.
// The realms that keep a tag of today (LEI, ARO, ERO, IFO for Torenor, ORH for Aenoro) are roster_v2.mjs's and are not touched here.
//
//   node tools/migrations/aenor_fall_c1.mjs              dry run: the summary and the problems, writes nothing
//   node tools/migrations/aenor_fall_c1.mjs --out DIR    writes the two files under DIR (same relative paths), for a scratch build
//   node tools/migrations/aenor_fall_c1.mjs --apply      writes the two files in the tree
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseJsonPositions } from './json_edit.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const W = 'tools/content/data/world';
export const FILES = { roster: `${W}/roster.json`, landless: `${W}/landless_at_start.json`, content: `${W}/aenor_fall_c1.json`, tags: 'docs/plans/roster_v2_build/new_tags_draft.json' };
const readText = rel => readFileSync(path.join(ROOT, rel), 'utf8');

// The faiths the content rows may name, as the roster writes them.
export const FAITHS = {
  deliverer: { id: 'deliverer', name: 'The Faith of the Deliverer', pantheon: 'twelve', follows: 'the twelve New Gods, with the Deliverer above them' },
  lamp_furrow: { id: 'lamp_furrow', name: 'The Lamp and the Furrow', pantheon: 'twelve', follows: 'the twelve New Gods, favouring Lumae and Aurlan' },
  pass_vigil: { id: 'pass_vigil', name: 'The Pass Vigil', pantheon: 'twelve', follows: 'the twelve New Gods, favouring Kerun and Gaelor' },
  isle_tide: { id: 'isle_tide', name: 'The Tide-Houses', pantheon: 'twelve', follows: 'the twelve New Gods, favouring Gaelor and Maelwen, with the lesser god Tidai' },
};
export const KINDS = ['old_crown', 'seat', 'bought_seat', 'free_town', 'guild_town', 'lamp_see', 'old_temple', 'march_hold'];
const CULTURES = ['lake_aenoran', 'vale_folk', 'march_folk', 'isle_houses'];
// The flag charge each kind adds to its mark (K162 addendum section 9).
const CHARGE = { old_crown: 'its old crown restored', seat: "the house's mark", bought_seat: "the bought house's mark", free_town: 'an open gate of the charter',
  guild_town: "the guild's tool", lamp_see: "the Houses' sign of bread", old_temple: 'a temple bell', march_hold: "a captain's sword across a tower" };

const KIND_PHRASE = { old_crown: 'an old crown of the union', seat: 'the seat of a lesser house of the Peace', bought_seat: 'a seat bought in the Great Sale',
  free_town: 'a free town', guild_town: 'a guild town', lamp_see: 'a Lamp see of the Houses of the First Light', old_temple: 'an old temple of the Twelve', march_hold: 'a march hold' };

/** An adjective after the roster's habit (Ardeloni, Avenoran). */
export function adjective(name) {
  if (/[aeo]$/i.test(name)) return name + 'n';
  if (/i$/i.test(name)) return name + 'an';
  return name + 'i';
}

/** One roster row for a content row. Pure. */
export function rowFor(c, tag) {
  const crown = (c.crown ?? '').replace(/\s*\(.*$/, '');
  const detail = String(c.whatItWas ?? '').replace(/\s*\(.*$/, '').split(',').slice(1).join(',').trim();
  const story = [
    c.kind === 'old_crown'
      ? `${c.name} is ${KIND_PHRASE.old_crown}, revived when Aenor breaks, with its seat at ${c.seat}.`
      : `${c.name} is ${KIND_PHRASE[c.kind]}${detail && !/^(seat|bought) /.test(detail) ? `, ${detail}` : ''}, one of the lesser realms of ${crown || 'Aenor'}.`,
    c.governmentNote,
    c.rootless ? 'It starts rootless: its people owe it nothing yet, and it must be named before it can break from Aenor.' : null,
    `In Aenor's fall it leans to ${c.follows === 'itself' ? 'nobody but itself' : `the ${c.follows}`}.`,
  ].filter(Boolean).join(' ');
  return {
    key: c.key.replace(/_behind$/, ''), rosterKey: c.key, tag, name: c.name, adjective: adjective(c.name), people: 'men', kind: null,
    culture: c.culture, cultureSecondary: null, language: c.language, faith: FAITHS[c.faith], calendar: 'twelve', heraldry: c.culture,
    region: 'middle_lands', subRegion: `the seat of ${c.seat}`,
    capital: { name: c.seat, state: null, point: c.release?.point ?? null, basis: c.release?.point ? `its old seat (state ${c.release.oldState} of the K180 start), resolved by the joint apply` : `placed by the joint apply: ${c.release?.placeBy}` },
    weight: { targetStates: 0 }, overlord: null, subjectType: null, behaviour: null, stance: null,
    source: { decision: 'K180 C1 (K162 addendum; roster v2 behind the map)', chapter: c.source, content: FILES.content },
    politicalForm: c.politicalForm, governmentNote: `${c.ruler.name}, of ${c.house}. ${c.governmentNote}`,
    focusTier: 'shared', focusTree: 'shared_concord_dominions', focusNote: "K180 C5 gives each kind of fall realm its own shared tree; until then the Middle Lands' shared tree",
    roots: { story, canon: 'proposed' },
    sign: { device: `${c.mark ?? 'its own mark'}, with ${CHARGE[c.kind]}, above Aenor's gold chain broken in base.`, origin: '', meaning: 'Every realm that left Aenor carries the broken chain (K162 addendum section 9).', canon: 'proposed' },
    population: 0, ruler: { name: c.ruler.name, house: c.house }, strangeKind: null,
    placeText: `${c.name}, ${c.whatItWas}`,
    fall: { kind: c.kind, ring: c.ring, rootless: c.rootless, follows: c.follows, crown },
  };
}

export function migrate({ rosterText, landless, content, tags }) {
  const problems = [];
  const tagOf = new Map(tags.tags.map(t => [t.key, t.tag]));
  const roster = JSON.parse(rosterText);
  const haveKey = new Set(roster.realms.flatMap(r => [r.key, r.rosterKey].filter(Boolean)));
  const haveTag = new Set(roster.realms.map(r => r.tag));
  const add = [];
  for (const c of content.rows) {
    const tag = tagOf.get(c.key);
    if (!tag) { problems.push(`${c.key}: no tag in ${FILES.tags}`); continue; }
    if (!KINDS.includes(c.kind)) problems.push(`${c.key}: kind ${c.kind} is none of ${KINDS.join(', ')}`);
    if (!FAITHS[c.faith]) problems.push(`${c.key}: faith ${c.faith} is not one the migration knows`);
    if (!CULTURES.includes(c.culture)) problems.push(`${c.key}: culture ${c.culture} is not one the migration knows`);
    if (c.ruler?.gender !== 'male') problems.push(`${c.key}: the ruler is not a man (K54)`);
    if (!c.release?.point && !c.release?.placeBy) problems.push(`${c.key}: no release point and no place text`);
    const row = rowFor(c, tag);
    if (haveKey.has(row.key) || haveKey.has(c.key) || haveTag.has(tag)) continue; // already applied
    add.push(row);
    haveTag.add(tag);
  }
  // append the new rows in the file's row layout (two spaces before a row, as roster_v2.mjs writes them)
  let out = rosterText;
  if (add.length) {
    const tree = parseJsonPositions(rosterText);
    const realms = tree.members.find(m => m.key.value === 'realms').value;
    const last = realms.items.at(-1);
    const firstItem = realms.items[0], rowPad = rosterText.slice(rosterText.lastIndexOf('\n', firstItem.start) + 1, firstItem.start);
    const body = add.map(r => JSON.stringify(r, null, 1).split('\n').map((l, i) => (i === 0 ? l : '  ' + l)).join('\n'));
    out = rosterText.slice(0, last.end) + body.map(b => `,\n${rowPad}${b}`).join('') + rosterText.slice(last.end);
  }
  const L = structuredClone(landless);
  for (const c of content.rows) {
    const tag = tagOf.get(c.key);
    if (!tag || L.realms[tag]) continue;
    L.realms[tag] = {
      why: `K180 C1: ${c.name} (${c.kind.replace(/_/g, ' ')} of ${(c.crown ?? 'Aenor').replace(/\s*\(.*$/, '')}) starts inside Aenor and is released in Aenor's fall${c.rootless ? '; it is rootless and must be named first' : ''}.`,
      releaseState: null, releaseSeat: c.seat, releasePoint: c.release?.point ?? null, ...(c.release?.point ? {} : { placeBy: c.release?.placeBy }),
    };
  }
  // checks on the result
  const res = JSON.parse(out);
  for (const [what, list] of [['tag', res.realms.map(r => r.tag)], ['key', res.realms.map(r => r.key)]]) { const seen = new Set(); for (const x of list) { if (seen.has(x)) problems.push(`two realms share the ${what} ${x}`); seen.add(x); } }
  return { rosterText: out, landless: L, summary: { content: content.rows.length, added: add.length, landless: Object.keys(L.realms).length }, problems };
}

function main() {
  const args = process.argv.slice(2);
  const input = { rosterText: readText(FILES.roster), landless: JSON.parse(readText(FILES.landless)), content: JSON.parse(readText(FILES.content)), tags: JSON.parse(readText(FILES.tags)) };
  const r = migrate(input);
  console.log(JSON.stringify(r.summary));
  for (const p of r.problems) console.log('problem: ' + p);
  const outIx = args.indexOf('--out');
  const dir = args.includes('--apply') ? ROOT : outIx >= 0 ? path.resolve(args[outIx + 1]) : null;
  if (!dir) return;
  if (r.problems.length) { console.log('not written: fix the problems first'); process.exitCode = 1; return; }
  for (const [rel, text] of [[FILES.roster, r.rosterText], [FILES.landless, JSON.stringify(r.landless, null, 1) + '\n']]) {
    const file = path.join(dir, rel);
    mkdirSync(path.dirname(file), { recursive: true });
    writeFileSync(file, text);
  }
  console.log(`written under ${dir}`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
