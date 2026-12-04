// Roster v2, tranche T3: the courts (docs/plans/roster_v2_build/plan.md section 4 step 5 and section 13; the lead, 27 November 2026).
//
// Apply order: in the joint apply after tools/migrations/roster_v2.mjs and tools/migrations/aenor_fall_c1.mjs; it reads the roster they write.
//
// It rewrites tools/content/data/world/characters/<region>.json, text-preserving (json_edit.mjs: a court it does not touch keeps its bytes):
//   - the courts of the realms that end (no longer on the roster) leave, so every court names a realm of the roster;
//   - every realm of the roster without a court gains one: the new realms of the overlay (ruler and house from the chapters, a biography in
//     the chapters' words, its stance, the advisors and commanders of roster_v2_courts/<land>.json) and Aenor's fall realms (ruler and heir
//     from aenor_fall_c1.json, the court of aenor_fall_courts.json);
//   - the continued realms whose chapter names another ruler take him (docs/plans/roster_v2_build/art_owed.md section 2: 2a a new person
//     under the same ruler id, who owes a new portrait; 2b the same person under a corrected name);
//   - the stances of roster_v2_stances.json, and the K54 table of roster_v2_k54_characters.json (the invented women become men);
//   - a renamed realm's court takes the realm's new name.
//   - the returning realms whose people the owner's rules replaced (returning.json, "rules on peoples"; Bazgor for Zhavokh) lose the barred
//     people's court and take the court of roster_v2_courts/<land>.json, ruler, people and heir included (marked peopleReplaced).
// A second run changes nothing. Heirs of the new realms are not invented here: loadCharacterData gives a court with no heir the pre-built
// heir of heirs.json, and heirs for the new realms are a later step (the fall realms bring theirs).
//
//   node tools/migrations/roster_v2_characters.mjs            dry run on the roster in the tree: the summary and the problems
//   node tools/migrations/roster_v2_characters.mjs --chain    dry run after roster_v2.mjs and aenor_fall_c1.mjs in memory (the joint apply)
//   node tools/migrations/roster_v2_characters.mjs --apply    writes characters/*.json in the tree (run after the two migrations are applied)
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseJsonPositions, applyEdits } from './json_edit.mjs';
import { stanceIdeology } from '../content/modules/ideologies.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const W = 'tools/content/data/world';
export const DIR = `${W}/characters`;
const readText = rel => readFileSync(path.join(ROOT, rel), 'utf8');
const readJson = rel => JSON.parse(readText(rel));

// Stances where the overlay gives none: by people, then by the political form, then the men's default (the build's own defaults in
// modules/countries.mjs, and the spread of today's courts by form).
const BY_PEOPLE = { elves: 'zin_kinship_elder', sun_elves: 'zin_temple_sanctuary', dark_elves: 'zin_wild_seclusion', ents: 'zin_council_wardens', giants: 'zin_wild_clans',
  yeti: 'zin_wild_clans', trolls: 'zin_wild_tribes', orcs: 'zin_wild_tribes', goblins: 'zin_wild_tribes', ogres: 'zin_wild_tribes', the_dead: 'zin_grave_dominion', demons: 'zin_shadow_dread' };
const BY_FORM = { theocracy: 'zin_temple_sanctuary', 'city-state': 'zin_council_free', council: 'zin_council_free', commonwealth: 'zin_council_free', commune: 'zin_council_free',
  league: 'zin_council_free', wardenship: 'zin_council_wardens', clan: 'zin_wild_clans', moot: 'zin_wild_clans', confederation: 'zin_wild_clans', captaincy: 'zin_wild_clans',
  march: 'zin_crown_warlord', enclave: 'zin_wild_seclusion', 'wild land': 'zin_wild_tribes', kingdom: 'zin_wild_freeholds', principality: 'zin_wild_freeholds', lordship: 'zin_wild_freeholds' };
// Aenor's fall realms name their portraits' fixed sources in the C1 data (`portraitSource`: art/source/portraits/v5/aenor_fall/
// ruler_<C1 key>.png, heir_<C1 key>.png and <character id>.png for the court, the assets lead's queue docs/plans/assets_bulk/men_pools/
// aenor_fall_queue.json); the ruler and heir carry it here, and the courtiers keep it from aenor_fall_courts.json.
// Every other ruler T3 owes a portrait (a new realm of the overlay, a 2a new person, a returning realm whose people were replaced) names
// the roster v2 source, art/source/portraits/v5/roster_v2/ruler_<tag>.png, the path pending_art.py gives the new realms' rulers, so one
// reader of `portraitSource` covers every owed ruler (the assets lead, 28 November 2026).
export const rosterRulerSource = tag => `art/source/portraits/v5/roster_v2/ruler_${tag.toLowerCase()}.png`;
// Aenor's fall realms by kind (answer 147: Aenor's realms start under Dominion; the towns and sees govern themselves).
export const BY_FALL_KIND = { old_crown: 'zin_crown_high', seat: 'zin_crown_high', bought_seat: 'zin_crown_court', march_hold: 'zin_crown_warlord',
  free_town: 'zin_council_free', guild_town: 'zin_council_free', lamp_see: 'zin_temple_sanctuary', old_temple: 'zin_temple_sanctuary' };
export function stanceFor(row) {
  if (row.stance && stanceIdeology[row.stance]) return row.stance;
  if (row.fall) return BY_FALL_KIND[row.fall.kind];
  return BY_PEOPLE[row.people] ?? BY_FORM[row.politicalForm] ?? 'zin_wild_freeholds';
}

// A ruler's personal name from a chapter's "Title Name" text: the first capitalised word that is not part of a title.
const TITLE = /^(the|of|king|queen|prince|princess|lord|lady|high|first|chief|speaker|warden|keeper|captain|councillor|marshal|margrave|tribune|elder|eldest|black|grand|great|old|young|warlord|steward|temple|guild|master|regent|sir|father|mother|gera|abbot|archon|consul|consuls|duke|count|baron|jarl|thane|khan|emir|sultan|shah|voivode|hetman|harbour|horse|frost|sun|moon|storm|hold|lords|two|three|none|son|daughter|watcher|keepers|huntsman|kindler|seer|dreamer|tree|grove|smith|piper|binding|demons|strip)$/i;
const TITLE_PART = /-(lord|lady|master|keeper|speaker|chief|king|queen|captain|elder|mother|father|warden|prince|marshal)$/i;
export function personOf(text) {
  const words = String(text ?? '').replace(/[,;].*$/, '').split(/\s+/).filter(Boolean);
  for (let i = 0; i < words.length; i++) {
    const w = words[i].replace(/[^A-Za-z'-]/g, '');
    if (!w || !/^[A-Z]/.test(w) || TITLE.test(w) || TITLE_PART.test(w)) continue;
    return { given: w, title: words.slice(0, i).join(' ') || null };
  }
  return { given: null, title: words.join(' ') || null };
}
// "none; the game shows the title "the Drowned Speaker"" -> the title men give the realm's master
export function rulerNameOf(text) {
  const t = String(text ?? '').trim();
  const shown = t.match(/title "([^"]+)"/);
  if (/^none\b/i.test(t) && shown) return shown[1].replace(/^the /, 'The ');
  return t.replace(/^the /, 'The ');
}

const PORTRAIT = people => ({ appearance: `A ${people === 'men' ? 'man' : people.replace(/_/g, ' ')} of the accepted look of his people (docs/plans/people_looks), drawn by the portrait lanes.`, dress: 'As his realm and office wear it.', colours: null });

/** A court row for a realm that has none. Pure. */
const cap = s => (s ? s[0].toUpperCase() + s.slice(1) : s);

// The governing power of a realm with no ruler in its lore (the lead, 27 November 2026; proposed): a title for the voice that governs it.
// A continued realm whose chapter names a new man beside a ruler the owner keeps (answer 390, the Worshipdom: "Corlen gets his own id";
// Aurevan keeps zin_aurevan, his owner-designed face and the Afrit link): the ruler stays as he is, and the chapter's man joins the
// court as a figure under his own id, owing his own portrait (a pending item for the assets lead).
export const KEEP_RULER = { WOR: { id: 'zin_worshipdom_corlen', answer: 390 } };
export const figureSource = id => `art/source/portraits/v5/roster_v2/pool/${id}.png`;
export const RULERLESS = {
  dreamland: { name: 'The Dreamer', female: false, why: 'the Savalia answer to the Dreamer, whom no one has seen (the chapter); the Dreamer is the presence the realm is governed by' },
  zirqaal: { name: 'The Storm-Queen', female: true, why: "the storm-queen's binding governs the zir, and her name is not said (the chapter); one of the twelve kept women (answer 104)" },
  // beasts with no ruler and no court (answers 126, 350; the owner's ruling 11 over pass13_realms.md's eldest male; the lead, 29 November
  // 2026): the flock itself stands as the realm's head, an open court like the mycid rings', and no person is invented
  the_mukrom_galleries: { name: 'The Flock of the Galleries', title: 'The Flock of the Mukrom Galleries', female: false, why: 'the mukrom keep no ruler and no court; the flock of the night-caves is the realm' },
  // answer 398: the peoples proposal's two small realms; titles proposed for the voice that governs them
  seyrun: { name: 'The Eldest Listener', title: 'The Eldest Listener of the Seyrun', female: false, why: 'the Seyrun keep no house; the eldest by the scars on his ears speaks for the Still Valley (the chapter; answer 398)' },
  the_unrelieved: { name: 'The Captain of the Watch', title: 'The Captain of the Iron Watch', female: false, why: 'the empty harnesses keep no ruler; the harness at the head of the guard change is the watch\'s captain (the chapter; answer 398)' },
};

// Leader traits drawn from a ruler's lore: the first matches of these rules over the realm's text, people, form and kind, two or three
// of them, from the traits the mod already defines (data/world/character_traits.json) or already gives today's rulers; none is invented.
export const TRAIT_RULES = [
  [/demon|nether|pact/i, 'zin_trait_pact_lord'], [/\bdead\b|grave|necroman|bound host/i, 'zin_trait_servant_of_the_old_god'],
  [/corsair|ransom/i, 'zin_trait_ransom_tide'], [/wreck/i, 'zin_trait_wreck_right'], [/storm|belt|pilot/i, 'zin_trait_storm_pilot'],
  [/\b(galleys?|fleets?|boats?|ships?|shipwrights?|harbours?|quays?|ports?|herring|whal\w*|sealers?|seal-\w+)\b/i, 'zin_trait_port_master'],
  [/\b(guilds?|crafts?|markets?|merchants?)\b/i, 'zin_trait_guild_master'], [/\b(caravans?|tolls?|trade|roads?|fords?|locks|canals?)\b/i, 'zin_trait_caravan_broker'],
  [/debt|bond|lend|bank|purse|silver/i, 'zin_trait_banker_prince'], [/\b(forges?|smiths?|ironworks?)\b/i, 'zin_trait_forge_prince'],
  [/\b(mines?|miners?|ore|quarr\w*)\b/i, 'zin_trait_mine_king'], [/\b(pass|passes|gates?|the wall)\b/i, 'zin_trait_pass_lord'],
  [/\b(march|forts?|border|frontier|beacons?)\b/i, 'zin_trait_marcher_lord'], [/horse|rider|felt|herd/i, 'zin_trait_horse_lord'],
  [/temple|sanctuar|shrine|priest|see\b|pilgrim/i, 'zin_trait_sanctuary_speaker'], [/\b(lamps?|lanterns?|lamp-\w+)\b/i, 'zin_trait_lamp_keeper'],
  [/\b(wells|oasis|desert|sands?)\b/i, 'zin_trait_well_lord'], [/\b(ice|frost|snows?|glaciers?)\b/i, 'zin_trait_ice_hardy'],
  [/cairn|barrow|giant/i, 'zin_trait_cairn_keeper'], [/grain|field|farm|vine|orchard|harvest|wheat|barley/i, 'zin_trait_warden_of_the_fields'],
  [/guest/i, 'zin_trait_guest_right'], [/\b(names|tally|rolls?|records)\b/i, 'zin_trait_reader_of_names'],
  [/hidden|remote|secret|unseen/i, 'zin_trait_hidden_king'], [/refus|never knelt|no lord|free of/i, 'zin_trait_refuser_of_crowns'],
  [/council|elect|chosen|moot|speaker/i, 'zin_trait_elected_speaker'], [/treaty|oath|truce|peace|charter/i, 'zin_trait_treaty_keeper'],
  [/orc|goblin|warband|war-host|raid/i, 'zin_trait_warband_chief'],
];
const PEOPLE_TRAIT = { dwarves: 'zin_trait_hold_lord', elves: 'zin_trait_secluded_eldest', sun_elves: 'zin_trait_sanctuary_speaker', giants: 'zin_trait_cairn_keeper',
  trolls: 'zin_trait_troll_king', demons: 'zin_trait_pact_lord', the_dead: 'zin_trait_servant_of_the_old_god', orcs: 'zin_trait_warband_chief', goblins: 'zin_trait_warband_chief' };
const STANCE_TRAIT = { light: 'zin_trait_treaty_keeper', dom: 'zin_trait_marcher_lord', wild: 'zin_trait_free_steading', shadow: 'zin_trait_pact_lord' };
export function traitsFor(text, people, stance) {
  const out = [];
  const add = t => { if (t && !out.includes(t) && out.length < 3) out.push(t); };
  add(PEOPLE_TRAIT[people]);
  for (const [rx, t] of TRAIT_RULES) if (rx.test(text)) add(t);
  for (const t of [STANCE_TRAIT[String(stance).split('_')[1]], 'zin_trait_free_steading', people === 'men' ? 'zin_trait_treaty_keeper' : 'zin_trait_secluded_eldest']) if (out.length < 2) add(t);
  return out;
}
const ruler_house_text = (fall, chapter, row) => fall ? fall.house : (chapter?.ruler?.house ?? '');
export function newCourt(row, { court, fall, women, chapter, heirs, replaced = false }) {
  const stance = stanceFor(row);
  // a returning realm whose people the owner's rules replaced brings its ruler, people and heir in its roster_v2_courts entry
  const own = replaced ? court?.ruler : null;
  const people = (replaced && court?.people) || row.people || 'men';
  // the roster row drops the chapter's ruler (roster_v2.mjs OVERLAY_ONLY), so it comes from the overlay row
  const rulerText = fall ? fall.ruler.name : (own?.name ?? chapter?.ruler?.name ?? row.ruler?.name);
  const ruleless = RULERLESS[row.key];
  const name = ruleless ? ruleless.name : (cap(rulerNameOf(rulerText)) || `The ruler of ${row.name}`);
  const { given: found, title } = rulerText ? personOf(name) : { given: null, title: null };
  const given = own?.given ?? found;
  const female = ruleless ? ruleless.female : women.has(row.key);
  const bio = fall
    ? `${fall.ruler.name} rules ${row.name} for ${fall.house}. ${row.roots?.story ?? ''}`.trim()
    : own?.bio ?? cap(chapter?.roots?.story || row.roots?.story || row.placeText || `${name} rules ${row.name}.`);
  const ruler = {
    id: `${row.tag}_zin_ruler`, name, given: fall ? fall.ruler.given : given, house: fall ? fall.house : (own ? own.house ?? null : chapter?.ruler?.house ?? row.ruler?.house ?? null),
    title: { native: null, english: ruleless?.title ?? (title ? `${title.replace(/ of$/, '')} of ${row.name}` : `Ruler of ${row.name}`) },
    gender: female ? 'female' : 'male', people, born: null, stance,
    traits: traitsFor([bio, own ? own.house : ruler_house_text(fall, chapter, row), row.politicalForm, fall?.kind, row.governmentNote].filter(Boolean).join(' '), people, stance),
    bio, portrait: PORTRAIT(people), portraitSource: fall ? fall.ruler.portraitSource : rosterRulerSource(row.tag), canon: 'P',
    note: replaced
      ? `Roster v2 T3: a returning realm whose people the owner's rules replaced (answers 247, 253); the court of the barred people left, and this ruler is the lore lane's (${FILES.courts}); owes a portrait (art_owed.md).`
      : `Roster v2 T3: from ${fall ? FILES.fallContent : 'the chapter (roster_v2_overlay.json)'}; owes a portrait (art_owed.md).${ruleless ? ` The title is proposed for the governing power (the lead, 27 November 2026): ${ruleless.why}.` : ''}`,
  };
  const prebuilt = !fall && (replaced ? court?.heir : heirs?.[row.key]);
  const heir = prebuilt ? { ...prebuilt, title: { native: null, english: prebuilt.office }, stance, traits: [] } : fall?.heir?.given ? {
    id: `zin_${row.key}_${fall.heir.given.toLowerCase()}`, name: `${fall.heir.given}, heir of ${row.name}`, given: fall.heir.given, house: fall.house,
    title: { native: null, english: `Heir of ${row.name}` }, gender: 'male', people: row.people ?? 'men', born: null, stance, traits: [],
    role: `The heir of ${fall.house}, who follows ${fall.ruler.given} in ${row.name}.`, portrait: PORTRAIT(row.people ?? 'men'),
    ...(fall.heir.portraitSource ? { portraitSource: fall.heir.portraitSource } : {}), canon: 'P',
  } : null;
  return {
    tag: row.tag, key: row.key, name: row.name, stance, court: court?.court ?? 'standard', ruler, heir,
    advisors: court?.advisors ?? [], commanders: court?.commanders ?? [], figures: [],
    ...(court?.note ? { notes: [court.note] } : {}),
    ...(replaced ? { peopleReplaced: true } : {}),
  };
}

export const FILES = { overlay: `${W}/roster_v2_overlay.json`, v2: 'docs/world/roster/roster_v2.json', stances: `${W}/roster_v2_stances.json`, k54: `${W}/roster_v2_k54_characters.json`,
  courts: `${W}/roster_v2_courts`, heirs: `${W}/roster_v2_heirs.json`, returning: 'docs/world/roster/returning.json', fallContent: `${W}/aenor_fall_c1.json`, fallCourts: `${W}/aenor_fall_courts.json`, artOwed: 'docs/plans/roster_v2_build/art_owed.md' };

// art_owed.md section 2: the continued realms whose chapter names another ruler (2a) or corrects the same ruler's name (2b), by tag.
export function readArtOwed(text) {
  const out = { newRuler: new Map(), renamed: new Map() };
  let part = null;
  for (const line of text.split(/\r?\n/)) {
    if (/^### 2a\./.test(line)) part = 'newRuler'; else if (/^### 2b\./.test(line)) part = 'renamed'; else if (/^##/.test(line)) part = null;
    const m = part && line.match(/^\| ([A-Z]{3}) \| ([^|]+) \| ([^|]+) \| ([^|]+) \|/);
    if (m) out[part].set(m[1], { realm: m[2].trim(), today: m[3].trim(), chapter: m[4].trim() });
  }
  return out;
}

// One land file: drop, change and append, text-preserving.
function rewriteFile(text, { keep, change, append }) {
  const nl = text.includes('\r\n') ? '\r\n' : '\n';
  const tree = parseJsonPositions(text);
  const items = tree.items, edits = [];
  const pad = items.length ? text.slice(text.lastIndexOf('\n', items[0].start) + 1, items[0].start) : '  ';
  const fmt = obj => JSON.stringify(obj, null, 2).split('\n').map((l, i) => (i === 0 ? l : pad + l)).join(nl);
  const drop = [];
  items.forEach((it, i) => {
    const row = JSON.parse(text.slice(it.start, it.end));
    if (!keep(row)) { drop.push(i); return; }
    const next = change(row);
    if (next) edits.push({ start: it.start, end: it.end, text: fmt(next) });
  });
  // runs of dropped items leave as one range each, so that neighbouring removals never leave a stray comma (a run that reaches the end of
  // the array takes the comma after the last kept item)
  for (let k = 0; k < drop.length;) {
    let j = k; while (j + 1 < drop.length && drop[j + 1] === drop[j] + 1) j++;
    const a = drop[k], b = drop[j];
    if (b < items.length - 1) edits.push({ start: items[a].start, end: items[b + 1].start, text: '' });
    else if (a > 0) edits.push({ start: items[a - 1].end, end: items[b].end, text: '' });
    else edits.push({ start: items[0].start, end: items[b].end, text: '' });
    k = j + 1;
  }
  let out = applyEdits(text, mergeRemovals(edits));
  if (append.length) {
    const t2 = parseJsonPositions(out), last = t2.items.at(-1);
    const add = append.map(r => `,${nl}${pad}${fmt(r)}`).join('');
    out = last ? out.slice(0, last.end) + add + out.slice(last.end) : out.replace(/\[\s*\]/, `[${nl}${pad}${fmt(append[0])}${append.slice(1).map(r => `,${nl}${pad}${fmt(r)}`).join('')}${nl}]`);
  }
  return out;
}
// a removal range may touch a neighbouring change's separator; apply removals as ranges and keep changes inside their own items
function mergeRemovals(edits) {
  const sorted = [...edits].sort((a, b) => a.start - b.start);
  const out = [];
  for (const e of sorted) {
    const prev = out.at(-1);
    if (prev && e.start < prev.end) { // overlapping: a removal next to a change; widen the removal, keep the change's text
      if (prev.text === '' && e.text !== '') { out[out.length - 1] = { start: prev.start, end: e.start, text: '' }; out.push(e); continue; }
      prev.end = Math.max(prev.end, e.end); prev.text += e.text; continue;
    }
    out.push(e);
  }
  return out;
}

export function migrate({ files, roster, overlay, v2, stances, k54, courts, fallContent, fallCourts, artOwed, heirs = { heirs: {} }, returning = { realms: [] } }) {
  const problems = [];
  // the returning realms whose people the owner's rules replaced (returning.json, group "rules on peoples", on the map; and Bazgor,
  // which continues Zhavokh's tag ZHA): their court of today belongs to the barred people, so it leaves and a new one is built from
  // roster_v2_courts under the people they have now; the new court carries peopleReplaced, so a second run keeps it
  const replacedTags = new Set([...returning.realms.filter(r => r.group === 'rules on peoples' && r.onMap).map(r => r.tag), 'ZHA']);
  const stale = row => replacedTags.has(row.tag) && !row.peopleReplaced;
  const byKey = new Map(roster.realms.map(r => [r.key, r]));
  const v2ByKey = new Map(v2.realms.map(r => [r.key, r]));
  const overlayByKey = new Map(overlay.realms.map(r => [r.key, r]));
  const renames = new Map((overlay.renames ?? []).map(r => [r.tag, r.to]));
  const fallByKey = new Map(fallContent.rows.map(r => [r.key.replace(/_behind$/, ''), r]));
  const courtOf = new Map();
  for (const [land, doc] of Object.entries(courts)) for (const [k, c] of Object.entries(doc.realms ?? {})) courtOf.set(k, c);
  for (const [k, c] of Object.entries(fallCourts.realms ?? {})) courtOf.set(k, c);
  const women = new Set(k54.keptWomenNewRealms?.realms ?? []);
  const k54ById = new Map((k54.characters ?? []).map(c => [c.id, c]));
  // stances by tag: the file is keyed by roster v2 key, and a continued realm's court may carry another key (Aenoro's court is its old key)
  const tagOfV2 = new Map(v2.realms.map(r => [r.key, r.today && typeof r.today === 'object' ? r.today.tag : null]));
  const stanceOf = new Map();
  for (const [k, s] of Object.entries(stances.realms ?? {})) { const tag = tagOfV2.get(k) ?? byKey.get(k.replace(/_behind$/, ''))?.tag; if (tag) stanceOf.set(tag, s.stance); else problems.push(`roster_v2_stances.json: ${k} names no realm`); }
  // the chapter's ruler of a continued realm, by tag
  const v2ByTag = new Map(v2.realms.filter(r => r.today && typeof r.today === 'object').map(r => [r.today.tag, r]));
  const present = new Set();
  for (const text of Object.values(files)) for (const r of JSON.parse(text)) if (byKey.has(r.key) && !stale(r)) present.add(r.key);
  const v2KeyByTag = new Map(v2.realms.filter(r => r.today && typeof r.today === 'object').map(r => [r.today.tag, r.key]));
  const counts = { dropped: 0, added: 0, newRuler: 0, renamedRuler: 0, stance: 0, k54: 0, realmRenamed: 0, peopleReplaced: 0, peopleFollow: 0, portraitSource: 0 };
  const peopleFollow = new Map((overlay.continued ?? []).filter(c => c.people?.courtFollows).map(c => [c.tag, { from: c.people.from, to: c.people.to }]));
  const out = {};
  const appendTo = {};
  for (const r of roster.realms) {
    if (present.has(r.key)) continue;
    const file = `${r.region}.json`;
    if (!(file in files)) { problems.push(`${r.key}: no characters file ${file}`); continue; }
    const fall = r.fall ? fallByKey.get(r.key) : null;
    if (r.fall && !fall) problems.push(`${r.key}: a fall realm with no content row`);
    const replaced = replacedTags.has(r.tag);
    const court = courtOf.get(r.key) ?? courtOf.get(r.rosterKey) ?? (replaced ? courtOf.get(v2KeyByTag.get(r.tag)) : undefined);
    if (!court) problems.push(`${r.key} (${r.tag}): no advisors and commanders yet (roster_v2_courts/${r.region}.json)`);
    const row = { ...r, stance: stanceOf.get(r.tag) ?? r.stance ?? overlayByKey.get(r.key)?.stance ?? null };
    (appendTo[file] ??= []).push(newCourt(row, { court, fall, women, chapter: overlayByKey.get(r.key), heirs: heirs.heirs, replaced }));
    if (replaced) counts.peopleReplaced++; else counts.added++;
  }
  for (const [file, text] of Object.entries(files)) {
    out[file] = rewriteFile(text, {
      keep: row => { const k = byKey.has(row.key); if (!k) counts.dropped++; return k && !stale(row); },
      change: row => {
        let next = null; const edit = () => (next ??= structuredClone(row));
        const realm = byKey.get(row.key);
        if (realm.name !== row.name) { edit().name = realm.name; counts.realmRenamed++; }
        const st = stanceOf.get(row.tag);
        if (st && st !== row.stance) { const n = edit(); n.stance = st; if (n.ruler) n.ruler.stance = st; if (n.heir?.stance) n.heir.stance = st; counts.stance++; }
        const keep = KEEP_RULER[row.tag], ch = v2ByTag.get(row.tag);
        const owed = keep ? null : artOwed.newRuler.get(row.tag), corrected = keep ? null : artOwed.renamed.get(row.tag);
        if (keep && ch?.ruler && !(row.figures ?? []).some(f => f.id === keep.id)) {
          const name = rulerNameOf(ch.ruler), p = personOf(name), n = edit();
          (n.figures ??= []).push({ id: keep.id, name, given: p.given, office: p.title ? `${cap(p.title)} of ${ch.house ?? realm.name}` : null,
            gender: 'male', people: (n.ruler?.people ?? 'men'), role: `${name} heads ${ch.house ?? 'a house'} in ${realm.name}.`,
            canon: 'P', definedBy: `the roster v2 chapter (${ch.source ?? 'roster_v2.json'}) and owner answer ${keep.answer}`, recruit: 'A figure of the court, never recruited.',
            note: `Roster v2 T3: the chapter names ${name} beside ${row.ruler?.name ?? 'the ruler'}, who stays (answer ${keep.answer}); owes a portrait of his own.`,
            portraitSource: figureSource(keep.id) });
          counts.figureAdded = (counts.figureAdded ?? 0) + 1;
        }
        if ((owed || corrected) && ch?.ruler && row.ruler && !row.ruler.formerName) {
          const n = edit(), name = rulerNameOf(ch.ruler), p = personOf(name);
          n.ruler.formerName = row.ruler.name;
          n.ruler.name = name; n.ruler.given = p.given;
          if (ch.house) n.ruler.house = ch.house;
          if (owed) {
            n.ruler.bio = `${ch.reason ? cap(ch.reason.replace(/\.?$/, '.')) + ' ' : ''}${name} rules ${realm.name}.`;
            n.ruler.note = 'Roster v2 T3: a new ruler named by the chapter (art_owed.md 2a); owes a new portrait.';
            n.ruler.canon = 'P';
            // a new person: his traits come from his own lore by the same rules as the new realms' rulers, replacing the old person's
            const stance = n.ruler.stance ?? n.stance;
            n.ruler.formerTraits = row.ruler.traits ?? [];
            n.ruler.traits = traitsFor([ch.reason, ch.house, ch.ruler, realm.governmentNote, realm.roots?.story, realm.politicalForm].filter(Boolean).join(' '), n.ruler.people ?? realm.people ?? 'men', stance);
            counts.newRuler++;
          } else counts.renamedRuler++;
        }
        // a ruler T3 owes a portrait names its roster v2 source; this also fills courts written before the field existed
        const r0 = (next ?? row).ruler;
        if (r0 && !r0.portraitSource && (owed || row.peopleReplaced || /^Roster v2 T3: from the chapter/.test(r0.note ?? ''))) {
          edit().ruler.portraitSource = rosterRulerSource(row.tag); counts.portraitSource++;
        }
        // a realm whose people an answer changes while its court stays (the overlay's courtFollows: Zhen's Arcanists are men, answer 343):
        // every courtier of the former people takes the new one
        const pc = peopleFollow.get(row.tag);
        if (pc) for (const part of ['ruler', 'heir', 'advisors', 'commanders', 'figures']) {
          const v = (next ?? row)[part];
          for (const [i, c] of (Array.isArray(v) ? v.map((c, i) => [i, c]) : v ? [[null, v]] : [])) if (c?.people === pc.from) {
            const n = edit(); (i === null ? n[part] : n[part][i]).people = pc.to; counts.peopleFollow++;
          }
        }
        for (const part of ['ruler', 'heir']) {
          const c = (next ?? row)[part], fix = c && k54ById.get(c.id);
          if (fix && c.gender !== fix.gender) { const n = edit(); n[part].gender = fix.gender; if (fix.name) { n[part].formerName ??= c.name; n[part].name = fix.name; } if (fix.given) n[part].given = fix.given; counts.k54++; }
        }
        for (const part of ['advisors', 'commanders', 'figures']) (next ?? row)[part]?.forEach((c, i) => {
          const fix = k54ById.get(c.id);
          if (fix && c.gender !== fix.gender) { const n = edit(); n[part][i].gender = fix.gender; if (fix.name) { n[part][i].formerName ??= c.name; n[part][i].name = fix.name; } if (fix.given) n[part][i].given = fix.given; counts.k54++; }
        });
        return next;
      },
      append: appendTo[file] ?? [],
    });
  }
  // checks of the build's characters module (modules/characters.mjs): every realm one court, tags agree, unique ids, a ruler with a
  // biography and an Aoaz stance
  const all = Object.entries(out).flatMap(([f, t]) => JSON.parse(t).map(r => ({ ...r, file: f })));
  const seen = new Set(), ids = new Set();
  for (const r of all) {
    const realm = byKey.get(r.key);
    if (!realm) problems.push(`${r.file}: ${r.key} is not a realm of the roster`);
    else if (realm.tag !== r.tag) problems.push(`${r.key}: the court gives ${r.tag}, the roster ${realm.tag}`);
    if (seen.has(r.key)) problems.push(`${r.key} has two courts`); seen.add(r.key);
    for (const c of [r.ruler, r.heir?.id ? r.heir : null, ...(r.advisors ?? []), ...(r.commanders ?? []), ...(r.figures ?? [])].filter(Boolean)) {
      if (ids.has(c.id)) problems.push(`${c.id} is given twice`); ids.add(c.id);
    }
    const st = r.ruler?.stance ?? r.stance;
    if (!stanceIdeology[st]) problems.push(`${r.key}: the stance ${st} is not an Aoaz stance`);
    if (!r.ruler?.bio) problems.push(`${r.key}: the ruler needs a biography`);
  }
  for (const r of roster.realms) if (!seen.has(r.key)) problems.push(`${r.name} (${r.tag}) has no court`);
  return { files: out, summary: { ...counts, courts: all.length, realms: roster.realms.length }, problems };
}

export function loadInput(rosterJson) {
  const files = Object.fromEntries(readdirSync(path.join(ROOT, DIR)).filter(f => f.endsWith('.json')).sort().map(f => [f, readText(`${DIR}/${f}`)]));
  const courts = Object.fromEntries(readdirSync(path.join(ROOT, FILES.courts)).filter(f => f.endsWith('.json')).map(f => [f.replace(/\.json$/, ''), readJson(`${FILES.courts}/${f}`)]));
  return { files, roster: rosterJson, overlay: readJson(FILES.overlay), v2: readJson(FILES.v2), stances: readJson(FILES.stances), k54: readJson(FILES.k54), courts,
    fallContent: readJson(FILES.fallContent), fallCourts: readJson(FILES.fallCourts), artOwed: readArtOwed(readText(FILES.artOwed)), heirs: readJson(FILES.heirs),
    returning: readJson(FILES.returning) };
}

async function main() {
  const args = process.argv.slice(2);
  let roster = readJson(`${W}/roster.json`);
  if (args.includes('--chain')) {
    const v2m = await import('./roster_v2.mjs'), c1 = await import('./aenor_fall_c1.mjs');
    const a = v2m.migrate({ rosterText: readText(v2m.FILES.roster), landless: readJson(v2m.FILES.landless), overlay: readJson(FILES.overlay), v2: readJson(FILES.v2),
      capitals: new Map(readJson(`${W}/state_assignment.json`).capitals.map(c => [c.tag, c.state])) });
    const b = c1.migrate({ rosterText: a.rosterText, landless: a.landless, content: readJson(c1.FILES.content), tags: readJson(c1.FILES.tags) });
    roster = JSON.parse(b.rosterText);
  }
  const r = migrate(loadInput(roster));
  console.log(JSON.stringify(r.summary));
  const missingCourts = r.problems.filter(p => p.includes('no advisors and commanders yet'));
  for (const p of r.problems.filter(p => !missingCourts.includes(p))) console.log('problem: ' + p);
  if (missingCourts.length) console.log(`warning: ${missingCourts.length} new realms have no advisors and commanders yet (their land's roster_v2_courts file)`);
  if (!args.includes('--apply')) return;
  if (r.problems.length > missingCourts.length) { console.log('not written: fix the problems first'); process.exitCode = 1; return; }
  for (const [f, t] of Object.entries(r.files)) writeFileSync(path.join(ROOT, DIR, f), t);
  console.log('written');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main();
