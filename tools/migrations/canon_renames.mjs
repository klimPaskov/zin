// Canonical renames decided by the owner after the Erdae and Aoaz exchange (docs/specs/INTEGRATION_DECISIONS.md K29, K31;
// traceability: docs/lore/names_traceability.md). Table-driven so later renames reuse it.
//
//   node tools/migrations/canon_renames.mjs [--apply] [--scope docs|content|all] [--only K85]
//
// docs     the living documents (docs/lore, docs/specs, docs/design) and the README
// content  the builder's sources and data (tools/content), run once integration has merged
// Records keep their wording: the handoff package, transcriptions and source snapshots, the vault's retcon register, change
// log and open questions, the decisions file, the traceability table and the proposal that chose the name. A line that
// mentions a former label, placeholder or superseded name is left as it is, because it records the old name on purpose.
// Without --apply it is a dry run. Applying twice changes nothing (no rename's output contains its own input).
// A row may name its decision (k); --only runs the rows of one decision. A retired row never runs: its rename was applied and a
// later decision gave its input a new meaning (K85 made "Dead Lands" the black north, so K31's rows would undo it).

import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

// K85: words that place something in the land, so that the name after them is the region, not the realm.
const PLACE = ['in', 'In', 'within', 'Within', 'inside', 'Inside', 'into', 'outside', 'Outside', 'across', 'Across', 'around', 'surrounding',
  'over', 'toward', 'towards', 'through', 'beyond', 'Beyond', 'near', 'nearest', 'roam', 'roams', 'roamed'].join('|');
// "of", "to" and "from" are left out: the court of, envoys to and word from a realm name the realm. A part of the land "of" it
// (its mainland, coast, isles) and what "makes up" it are the region.
const LAND = ['mainland', 'coast', 'coasts', 'shore', 'shores', 'islands', 'isles', 'wastes', 'wasteland', 'interior', 'edge', 'edges',
  'rock', 'ground', 'land', 'lands', 'map', 'make up', 'makes up'].map(w => `${w} of`.replace(/ up of$/, ' up')).join('|');

export const RENAMES = [
  // K29: Edvoid is Kusven; the sea north of Zol's Mistake is Kusmeel.
  { from: /Ocean of Edvoid|Ocean of Zol/g, to: 'Kusmeel' },
  { from: /Edvoid(?:'s)? \(name to be replaced[^)]*\)/g, to: m => (m.startsWith("Edvoid's") ? "Kusven's" : 'Kusven') },
  { from: /\bEdvoid\b/g, to: 'Kusven' },
  { from: /\bedvoid\b/g, to: 'kusven' },
  // K31: the Dead Lands are the Ember Lands. Applied on 25 October 2026 and retired by K85, which gives the name Dead Lands to the
  // black north: rerunning these rows would turn the K85 region back into Velkhar's land.
  { k: 'K31', retired: 'K85', from: /\bDead Lands\b/g, to: 'Ember Lands' },
  { k: 'K31', retired: 'K85', from: /\bdead lands\b/g, to: 'ember lands' },
  // Identifiers carry the region inside longer names (zin_is_region_dead_lands, shared_dead_lands), so no word boundary.
  { k: 'K31', retired: 'K85', from: /dead_lands/g, to: 'ember_lands' },
  { k: 'K31', retired: 'K85', from: /DEAD_LANDS/g, to: 'EMBER_LANDS' },
  // K48: map names after the import conversion, in text only: the geography model's feature ids (range_isengar_mountains,
  // range_hellfire, volcano_argon) are stable keys and keep their spelling. Isengard, the former realm label, stays a record.
  { from: /Isengar(?!d)/g, to: 'Ormolak' },
  { from: /\b([Tt])he Hellfire Range\b/g, to: (m, t) => `${t}he Smoking Teeth` },
  { from: /\bHellfire Range\b/g, to: 'Smoking Teeth' },
  { from: /\b([Tt])he Hellfire Gulf\b/g, to: (m, t) => `${t}he Gulf of the Teeth` },
  { from: /\bHellfire Gulf\b/g, to: 'Gulf of the Teeth' },
  { from: /\bthe Hellfire\b/g, to: 'the Smoking Teeth' },
  { from: /Woqood Alps/g, to: 'Woqood Spires' },
  { from: /\bArgon\b/g, to: 'Argul' },
  // K49: Sensai is Tolvael (people Tolvaeli); Lerenwaith, the snow country of Lerendor's crown, is Lerendor's North.
  { from: /\bSensaian\b/g, to: 'Tolvaeli' },
  { from: /\bSensai\b/g, to: 'Tolvael' },
  { from: /sensai/g, to: 'tolvael' },
  // Tolvael's tag from the new name (lib/tags.mjs deriveTag): SNS was Sensai's.
  { from: /\bSNS\b/g, to: 'TLV' },
  { from: /\bLerenwaith\b/g, to: "Lerendor's North" },
  // the geography model keeps its feature id ice_lerenwaith (a stable key renamed by its own name table)
  { from: /(?<!ice_)lerenwaith/g, to: 'lerendors_north' },
  // Veskel was the dossiers' stand-in for Lerenwaith; the owner's name replaces it too. A possessive is rewritten by hand.
  { from: /\bVeskel\b(?!')/g, to: "Lerendor's North" },
  { from: /\bveskel\b/g, to: 'lerendors_north' },
  // K85: Zol's realm is Umbravel (UM-bra-vel, adjective Umbraveli), and the black north it holds is the region of the Dead Lands.
  // Where a phrase places something in the land (a compass state name, a word of place, the vault's geography page) the name is
  // the region; everywhere else it is the realm. Keys stay (zols_mistake, zin_mistake, site_furviatlon, file names of specs).
  // inside a single-quoted script string ('Zol\'s Mistake'): the realm's roster name, looked up by name
  { k: 'K85', from: /\bZol\\'s Mistake\\'s\b/g, to: "Umbravel\\'s" },
  { k: 'K85', from: /\bZol\\'s Mistake\b/g, to: 'Umbravel' },
  { k: 'K85', from: new RegExp(`\\b(${PLACE}) \\[\\[Zols Mistake\\|Zol['’]s Mistake\\]\\]`, 'g'), to: (m, p) => `${p} [[Dead Lands|the Dead Lands]]` },
  { k: 'K85', from: /\[\[Zols Mistake\|Zol['’]s Mistake\]\]/g, to: '[[Dead Lands|Umbravel]]' },
  { k: 'K85', from: /\[\[Zols Mistake(#[^\]|]*)?(\]\]|\|)/g, to: (m, a, b) => `[[Dead Lands${a ?? ''}${b}` },
  { k: 'K85', from: /\b((?:North|South)(?:east|west)?ern|Eastern|Western|Central|Inner|Outer|Upper|Lower) Zol['’]?s Mistake\b/g, to: (m, c) => `${c} Dead Lands` },
  { k: 'K85', from: /\b([Tt])he region of Zol['’]s Mistake\b/g, to: (m, t) => `${t}he region of the Dead Lands` },
  { k: 'K85', from: /\bZol['’]s Mistake region\b/g, to: 'Dead Lands region' },
  { k: 'K85', from: new RegExp(`\\b(${PLACE}) Zol['’]s Mistake\\b(?!['’]s)`, 'g'), to: (m, p) => `${p} the Dead Lands` },
  { k: 'K85', from: new RegExp(`\\b(${LAND}) (?:Zol['’]s Mistake|the Mistake)\\b(?!['’]s)`, 'g'), to: (m, p) => `${p} the Dead Lands` },
  { k: 'K85', from: /\bZol['’]s Mistake['’]s\b/g, to: "Umbravel's" },
  { k: 'K85', from: /\bZol['’]s Mistake\b/g, to: 'Umbravel' },
  { k: 'K85', from: /\bzol['’]s mistake\b/g, to: 'umbravel' },
  // the vault's geography page, cited by its file name
  { k: 'K85', from: /\bZols Mistake\b/g, to: 'Dead Lands' },
  // the realm's short form: after a word of place it is the land, otherwise the realm
  { k: 'K85', from: new RegExp(`\\b(${PLACE}) the Mistake\\b(?!['’]s)`, 'g'), to: (m, p) => `${p} the Dead Lands` },
  { k: 'K85', from: /\b([Tt])he Mistake['’]s\b/g, to: "Umbravel's" },
  { k: 'K85', from: /\b[Tt]he Mistake\b/g, to: 'Umbravel' },
  { k: 'K85', from: /\bMistaken\b/g, to: 'Umbraveli' },
  // K146: Velkhar is Volgan again (the reverse of K81). Identifiers carry the name inside longer ids (zin_velkhar_marches,
  // velkhar_southern_dominion), so no word boundary; every case form, possessives and plurals included.
  { k: 'K146', from: /Velkhar/g, to: 'Volgan' },
  { k: 'K146', from: /velkhar/g, to: 'volgan' },
  { k: 'K146', from: /VELKHAR/g, to: 'VOLGAN' },
];

// [pattern, replacement, decision, retired by]
export const PATH_RENAMES = [
  [/Edvoid/g, 'Kusven'],
  // K31, retired by K85 (see RENAMES)
  [/Dead Lands/g, 'Ember Lands', 'K31', 'K85'],
  [/dead_lands/g, 'ember_lands', 'K31', 'K85'],
  [/sensai/g, 'tolvael'],
  [/lerenwaith/g, 'lerendors_north'],
  // K85: the vault's geography page and its history page
  [/Zols Mistake/g, 'Dead Lands', 'K85'],
  [/Zol's Mistake/g, 'Umbravel', 'K85'],
  // K146: Velkhar is Volgan again (file names of specs, vault pages, focus trees, modules, art and audio)
  [/Velkhar/g, 'Volgan', 'K146'],
  [/velkhar/g, 'volgan', 'K146'],
];

const RECORDS = [
  'docs/zin-handoff/', 'docs/lore/sources/', 'docs/lore/vault/Sources/', 'docs/generation/',
  'docs/lore/vault/09 - Development/Names and Retcons.md', 'docs/lore/vault/09 - Development/Change Log.md',
  'docs/lore/vault/09 - Development/Open Questions.md', 'docs/specs/INTEGRATION_DECISIONS.md',
  'docs/lore/names_traceability.md', 'docs/lore/references/edvoid_name.md', 'tools/migrations/',
  // Transcriptions of the labels written on the owner's drawing, and the lead's own working notes.
  'docs/name_table.csv', 'docs/name_table.md', 'docs/name_alignment.json', 'docs/plans/zin-lead/',
  // The old rows of the 19 October roster keep their names; the state assignment maps them to the realms.
  'tools/content/data/world/legacy_countries.json',
  // The reviewed transcription of the labels on the owner's drawing.
  'tools/content/data/labels.json',
  // The flag-sheet cells of the old rows, keyed by old name (a realm flies its main former row's flag until its own exists).
  'tools/content/data/flags-cells.json',
  // Generated from the roster and the old rows by tools/migrations/roster_state_assignment.mjs: rerun that instead.
  'tools/content/data/world/state_assignment.json',
];
// The focus tree designs are builder input, so they belong to the content scope.
// The geography model is renamed by its own rename table (tools/content/geography/name_table.mjs, applied by
// repair_model.mjs), and its code names the drawn labels on purpose, so neither is edited here.
const GEOGRAPHY = ['tools/content/geography/', 'tools/content/data/geography/'];
const SCOPES = { docs: ['docs/', 'README.md'], content: ['tools/content/', 'docs/design/focus/'], all: ['docs/', 'README.md', 'tools/content/'] };
const EXCLUDE = { docs: ['docs/design/focus/'], content: GEOGRAPHY, all: GEOGRAPHY };
// "raw" names an art file generated under its former name (presentation-cells.json); "generated as" says so in prose.
// "oldName" and "oldTag" record a row of the 19 October roster in the migration tables.
// A drawn label is quoted from the owner's drawing ("the drawn X", "drawn label", "drawn as", "the drawing reads").
const KEEP_LINE = /"raw":|"oldName":|"oldTag":|generated as|\bthe drawn\b|\bdrawn (label|name|as)\b|\bdrawing reads\b|\bformer\b|\bformerly\b|placeholder|superseded|\bretired\b|\brenamed\b|\bold name\b|\bold label\b/i;

// Lines inside living files that record former names on purpose: an old-name detector and rename notes.
const RECORD_LINES = {
  'docs/design/text/authoring/quotes.mjs': /^const extra = /,
  'docs/design/characters_part2.md': /^(Lerendor: Chancellor Ilse Relendion|Melkgard: Veska the Gift-Giver)/,
  'docs/design/roster.md': /^| (Lerenwaith|Lerendor's North) | `lerendor_narrow_strait`/,
  // the name generator's blocked substrings keep every retired name (K146: Velkhar beside Volgan)
  'tools/content/lib/language_generator.mjs': /^export const BANNED_SUBSTRINGS/,
};

// The rows that run: never a retired one, and with only = 'K85' just that decision's rows.
export const activeRenames = (only = null) => RENAMES.filter(r => !r.retired && (!only || r.k === only));
export const activePathRenames = (only = null) => PATH_RENAMES.filter(([, , k, retired]) => !retired && (!only || k === only));

export function renameText(text, keep = null, only = null) {
  const rows = activeRenames(only);
  let count = 0, inFormer = false;
  const out = text.split('\n').map(line => {
    // a JSON "formerLabels" list records the old labels themselves, one per line until its closing bracket
    if (/"formerLabels":\s*\[/.test(line)) inFormer = !/\]/.test(line.slice(line.indexOf('[')));
    else if (inFormer) { if (/\]/.test(line)) inFormer = false; return line; }
    if (/"formerLabels":/.test(line)) return line;
    if (KEEP_LINE.test(line) || keep?.test(line)) return line;
    let l = line;
    for (const r of rows) l = l.replace(r.from, (...m) => { count++; return typeof r.to === 'function' ? r.to(...m) : r.to; });
    return l;
  }).join('\n');
  return { text: out, count };
}

export const renamePath = (p, only = null) => activePathRenames(only).reduce((s, [a, b]) => s.replace(a, b), p);

function main() {
  const apply = process.argv.includes('--apply');
  const arg = name => (process.argv.includes(name) ? process.argv[process.argv.indexOf(name) + 1] : undefined);
  const scope = arg('--scope') ?? 'docs', only = arg('--only') ?? null;
  const roots = SCOPES[scope];
  if (!roots) throw new Error(`Unknown scope ${scope}`);
  const files = execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8', maxBuffer: 1 << 28 }).split('\0').filter(Boolean)
    .filter(f => roots.some(r => f === r || f.startsWith(r)) && ![...RECORDS, ...EXCLUDE[scope]].some(r => f === r || f.startsWith(r)));
  let total = 0, edited = 0, kept = 0;
  const renames = [];
  for (const f of files) {
    if (/\.(png|jpe?g|dds|tga|webp|gif|bmp)$/i.test(f)) continue;
    const before = readFileSync(f, 'utf8');
    kept += before.split('\n').filter(l => KEEP_LINE.test(l) && activeRenames(only).some(r => new RegExp(r.from.source).test(l))).length;
    const { text, count } = renameText(before, RECORD_LINES[f], only);
    if (count) { total += count; edited++; if (apply) writeFileSync(f, text); }
    const to = renamePath(f, only);
    if (to !== f) { renames.push([f, to]); if (apply) execFileSync('git', ['mv', f, to]); }
  }
  console.log(JSON.stringify({ mode: apply ? 'apply' : 'dry-run', scope, only, filesEdited: edited, occurrences: total, linesKeptAsRecords: kept, renames }, null, 1));
}

if (process.argv[1]?.endsWith('canon_renames.mjs')) main();
