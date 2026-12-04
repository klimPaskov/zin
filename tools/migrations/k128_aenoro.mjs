// K122 and K128 (owner, 13 November 2026): the realm of the Aenor Isle is Aenoro, "Aen's isle", adjective Aenoric: a crown land of Aenor's
// union held directly by the crown, as Alsace-Lorraine was held by the German Empire, under a Warden of the Isle appointed from Parim. The
// five Isle Houses (Orohaf, Rish, Tinta, Holod and Faber) keep their tide-moot and its speaker, chosen at the turn of the tide. The tag stays
// ORH and the key `orohaf`, so mechanics, trees and events that name them keep working; "Orohaf" stays the name of the eldest of the five
// houses and of the isle's harbour site, and only the realm's name changes. It edits, text-preserving (every edit checks what it replaces,
// so a second run changes nothing):
//   - the roster row (name, adjective, former label, form, government, story role) and Aenor's mechanic (mech_aenor.json), in one run;
//   - the realm's court (the Warden of the Isle replaces the king), its history today and founding, the chronicle paragraphs, and every
//     data list or lookup that names the realm (deep past, last-war events, lore event, institutions, realm life, technology packages,
//     the journey west, the flag cells, demography, the cultures' country list, the chronicle realm id).
// Left for their owners: the generated state_assignment.json reasons (the map lane's write) and the heraldry text (the flag work).
//
//   node tools/migrations/k128_aenoro.mjs            dry run
//   node tools/migrations/k128_aenoro.mjs --apply    writes
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseJsonPositions, applyEdits } from './json_edit.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const apply = process.argv.includes('--apply');
const D = 'tools/content/data', W = `${D}/world`;

const files = new Map();
const load = (rel) => files.get(rel) ?? files.set(rel, { text: readFileSync(path.join(ROOT, rel), 'utf8'), log: [] }).get(rel);
// Replace an exact passage; `all` replaces every occurrence. A passage already replaced is skipped.
function text(rel, from, to, { all = false } = {}) {
  const f = load(rel);
  if (!f.text.includes(from)) { if (f.text.includes(to)) return; throw new Error(`${rel}: passage not found: ${from.slice(0, 90)}`); }
  if (!all && f.text.indexOf(from, f.text.indexOf(from) + 1) >= 0) throw new Error(`${rel}: passage not unique: ${from.slice(0, 90)}`);
  f.text = all ? f.text.split(from).join(to) : f.text.replace(from, () => to);
  f.log.push(from.slice(0, 50));
}
// Set one JSON value at a path (objects addressed by key, array items by { member: value }).
function set(rel, p, v) {
  const f = load(rel);
  const seg = (node, step) => {
    if (typeof step === 'string') { const m = node.members.find((x) => x.key.value === step); if (!m) throw new Error(`${rel}: no member ${step}`); return m.value; }
    const [[k, val]] = Object.entries(step);
    const it = node.items.find((x) => x.type === 'object' && x.members.some((m) => m.key.value === k && m.value.value === val));
    if (!it) throw new Error(`${rel}: no element with ${k} = ${val}`);
    return it;
  };
  const n = p.reduce(seg, parseJsonPositions(f.text));
  if (JSON.stringify(JSON.parse(f.text.slice(n.start, n.end))) === JSON.stringify(v)) return;
  const s = f.text.lastIndexOf('\n', n.start - 1) + 1, ind = /^[ \t]*/.exec(f.text.slice(s))[0], unit = /\n( +)"/.exec(f.text)?.[1].length ?? 2;
  f.text = applyEdits(f.text, [{ start: n.start, end: n.end, text: JSON.stringify(v, null, unit).split('\n').map((l, i) => (i ? ind + l : l)).join('\n') }]);
  f.log.push(`set ${p.map((x) => (typeof x === 'object' ? JSON.stringify(x) : x)).join('.')}`);
}

// ---------------------------------------------------------------------------------------------------------------- the roster row
const ROW = ['realms', { tag: 'ORH' }];
set(`${W}/roster.json`, [...ROW, 'name'], 'Aenoro');
set(`${W}/roster.json`, [...ROW, 'adjective'], 'Aenoric');
set(`${W}/roster.json`, [...ROW, 'formerLabels'], ['Asgard (Y0T)', 'Asgard', 'Orohaf']);
set(`${W}/roster.json`, [...ROW, 'politicalForm'], 'dominion');
set(`${W}/roster.json`, [...ROW, 'governmentNote'], 'A crown land of Aenor under the Warden of the Isle, appointed from Parim; the five Isle Houses keep their tide-moot and its speaker, chosen at the turn of the tide.');
set(`${W}/roster.json`, [...ROW, 'storyRole'], 'The crown\'s isle the Western Crossing must pass; Aenoro is Aenoran "Aen\'s isle" (Aen + oro "island"), held directly by Aenor\'s union (K122, K128).');

// ---------------------------------------------------------------------------------------------------------------- Aenor's mechanic
text(`${D}/mech_aenor.json`, '{ "name": "Orohaf", "people": "men", "ideology": "Wild", "loyalty": 75, "charter": "old", "note": "Aenor Isle", "seats": 1 }',
  '{ "name": "Aenoro", "people": "men", "ideology": "Wild", "loyalty": 75, "charter": "old", "note": "Aenor Isle: the crown\'s own land under the Warden of the Isle (K128)", "seats": 1 }');

// ---------------------------------------------------------------------------------------------------------------- the court
const COURT = `${W}/characters/middle_lands.json`, ORH = [{ tag: 'ORH' }];
set(COURT, [...ORH, 'name'], 'Aenoro');
set(COURT, [...ORH, 'ruler', 'name'], 'Warden Aldan of Faber');
set(COURT, [...ORH, 'ruler', 'title'], { native: 'Aenogere', english: 'Warden of the Isle' });
set(COURT, [...ORH, 'ruler', 'bio'], 'Aldan of the house of Faber holds Aenoro for the crown as Warden of the Isle, appointed from Parim and answerable to the Oath Moot. The five Isle Houses keep their tide-moot, and its speaker, chosen at the turn of the tide, tells him what the houses will and will not do. He keeps the King\'s Peace that forbids one house to seize another\'s ship, builds the Oath\'s best hulls from the timber of Verde, and reminds Parim that any fleet crossing from the West must pass his harbours.');
set(COURT, [...ORH, 'heir'], { note: 'No heir: the crown appoints the next Warden of the Isle, and the tide-moot chooses its own speaker from the daughters of any house.', succession: 'Appointed from Parim (the Warden); elective at the turn of the tide (the moot\'s speaker).' });

// ---------------------------------------------------------------------------------------------------------------- history and chronicle
const HIST = `${W}/history/middle_lands.json`;
text(HIST, '"name": "Orohaf",', '"name": "Aenoro",');
text(HIST, 'The isle has been a queenship ever since, and its houses still choose the queen in the tide-chamber at the turn of the tide.',
  'The isle kept its queens until Aen took it into his union as a land of the crown, and its houses still choose the speaker of their tide-moot in the tide-chamber at the turn of the tide.');
text(HIST, 'Orohaf in 4A 1748 is an island queenship of some 300,000 shipwrights, fishers and farmers under Queen Faberra, holding two charter-seats.',
  'Aenoro in 4A 1748 is the crown\'s isle: some 300,000 shipwrights, fishers and farmers held directly by Aenor under the Warden of the Isle, while the five Isle Houses keep their tide-moot and two charter-seats.');
text(HIST, '"country": "Orohaf"', '"country": "Aenoro"');
text(HIST, 'Pazoma and Orohaf two each', 'Pazoma and Aenoro two each');
text(HIST, '"Orohaf"', '"Aenoro"', { all: true });
const LANDS = `${D}/chronicle/entries/lands.json`;
text(LANDS, 'Its realm is Orohaf, the realm of the Isle Houses, which are ruled by their eldest women. Their queen is chosen holding her house’s steering-oar at the turn of the tide, and the Houses give their dead to the tide.',
  'Its realm is Aenoro, Aen’s isle, a land held directly by the crown of Aenor under a Warden of the Isle. The Isle Houses are ruled by their eldest women, who choose the speaker of their tide-moot holding her house’s steering-oar at the turn of the tide, and the Houses give their dead to the tide.');
text(LANDS, 'Orohaf counts among the dominions of the Oath and keeps its own law under the Charters of Parim.', 'Aenoro counts among the dominions of the Oath and keeps its own law under the Charters of Parim.');
text(`${D}/chronicle/realm_ids.json`, '"middle_lands/Orohaf": 20015', '"middle_lands/Aenoro": 20015');

// ---------------------------------------------------------------------------------------------------------------- lists and lookups by name
text(`${D}/deep_past.json`, '"ORH": "Orohaf"', '"ORH": "Aenoro"');
text(`${D}/deep_past.json`, 'while Orohaf answers to a master', 'while Aenoro answers to a master');
text(`${D}/deep_past.json`, '"Orohaf does not answer to us"', '"Aenoro does not answer to us"');
text(`${D}/deep_past.json`, 'We hold Orohaf\'s shore', 'We hold Aenoro\'s shore');
text(`${D}/events_world_lastwar.json`, 'tag:Orohaf', 'tag:Aenoro', { all: true });
text(`${D}/events_world_lore_3.json`, '"who": ["Orohaf"]', '"who": ["Aenoro"]');
text(`${D}/institutions.json`, '"Cursed Lands","Orohaf",', '"Cursed Lands","Aenoro",');
text(`${D}/loading_tips.json`, 'Orohaf\'s rites', 'the Isle Houses\' rites');
text(`${D}/mech_journey_west.json`, '"asgard": "Orohaf"', '"asgard": "Aenoro"');
text(`${D}/realm-flags-cells.json`, '"tag": "ORH",\n    "name": "Orohaf",', '"tag": "ORH",\n    "name": "Aenoro",');
text(`${D}/realm_life.json`, '"Noleksun", "Orohaf", "Kunhrim"', '"Noleksun", "Aenoro", "Kunhrim"');
text(`${D}/technologies_packages.json`, '"Orohaf":"concord"', '"Aenoro":"concord"');
text(`${D}/technologies_packages.json`, '"Orohaf":"zin_gd_shield_wall"', '"Aenoro":"zin_gd_shield_wall"');
text(`${W}/demography.json`, '"country": "Orohaf"', '"country": "Aenoro"');
text(`${W}/cultures.json`, '"Orohaf"', '"Aenoro"');
text(`${W}/characters/islands_of_the_south.json`, 'the shipwrights of Orohaf', 'the shipwrights of Aenoro', { all: true });
text(`${W}/history/islands_of_the_south.json`, 'the shipwrights of Orohaf', 'the shipwrights of Aenoro');
text(`${W}/history/islands_of_the_south.json`, 'Orohaf cannot replace the ships it loses', 'Aenoro cannot replace the ships it loses');
text('tools/content/modules/deep_past.mjs', 'Orohaf', 'Aenoro', { all: true });
text('tools/content/lib/deep_past_script.mjs', 'Orohaf', 'Aenoro', { all: true });
text('tools/content/lib/roster.mjs', '(Orohaf on Aenor Isle,', '(Aenoro on Aenor Isle,');

// ---------------------------------------------------------------------------------------------------------------- write
let changed = 0;
for (const [rel, f] of files) {
  const before = readFileSync(path.join(ROOT, rel), 'utf8');
  if (before === f.text) continue;
  if (rel.endsWith('.json')) JSON.parse(f.text);
  changed++;
  console.log(`${rel}: ${f.log.length} edits`);
  if (apply) writeFileSync(path.join(ROOT, rel), f.text);
}
console.log(changed ? (apply ? `wrote ${changed} files` : `${changed} files would change (dry run; --apply writes)`) : 'already applied');
