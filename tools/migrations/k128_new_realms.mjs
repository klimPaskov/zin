// K128 (owner, 13 November 2026): the realms of border revision 3 for the Middle Lands and the eastern Magical Lands, and the peoples the
// owner settled with them on docs/plans/new_peoples/ (K124 dark elves, the Crag Warrens, the White-Loch Folk, the Stayed Houses, the
// Ashgrove Houses). It writes, deterministically and text-preserving (json_edit.mjs; every edit checks what it replaces, so a second run
// changes nothing):
//   1. the language Umbric (the dark elves' branch of Sylvan) as a spec in additions/languages/umbric.json, built from the Elder Elvish
//      forms by its sound laws; `node tools/migrations/additions/languages.mjs fill umbric` writes its samples, and the next run of this
//      script merges the spec into data/world/languages.json (the elvish family) and gives it a number in cultures_game.json;
//   2. the people dark_elves (lib/roster.mjs GAME_PEOPLE borrows the elves' kit), the five new cultures and the faith of the Night Weir in
//      data/world/cultures.json and data/cultures_game.json, and the realms of the reused cultures in their country lists;
//   3. the nineteen new realms at the end of roster.json `realms`, as addition rows (source K128) that lib/additions_content.mjs completes:
//      seat point (the province the map lane's revision 3 seats them in), states, people, culture, tongue, faith, form, tree, roots and
//      sign. Their seat names are pinned in data/additions_content.json `byKey`, so the seats of the other additions are drawn as before.
// The map lane writes the states (state_assignment.json and the map) with these tags; population_targets.mjs settles the people after it.
//
//   node tools/migrations/k128_new_realms.mjs            dry run: lists what would change
//   node tools/migrations/k128_new_realms.mjs --apply    writes
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseJsonPositions, applyEdits } from './json_edit.mjs';
import { parseLaws, applyLaws } from '../content/lib/sound_laws.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const W = 'tools/content/data/world';
const apply = process.argv.includes('--apply');
const DECISION = 'K128';
const PLAN = 'docs/plans/new_peoples/README.md';

// ---------------------------------------------------------------------------------------------------------------- text-preserving edits
const files = new Map();
const load = (rel) => files.get(rel) ?? files.set(rel, { text: readFileSync(path.join(ROOT, rel), 'utf8'), edits: [], log: [] }).get(rel);
const seg = (node, step) => {
  if (typeof step === 'number') return node.items[step];
  if (typeof step === 'string') { const m = node.members.find((x) => x.key.value === step); if (!m) throw new Error(`no member ${step}`); return m.value; }
  const [[k, v]] = Object.entries(step);
  const it = node.items.find((x) => x.type === 'object' && x.members.some((m) => m.key.value === k && m.value.value === v));
  if (!it) throw new Error(`no element with ${k} = ${v}`);
  return it;
};
const nodeAt = (tree, p) => p.reduce(seg, tree);
const has = (node, key) => node.members.some((m) => m.key.value === key);
const valueOf = (text, node) => JSON.parse(text.slice(node.start, node.end));
const lineIndent = (text, at) => { const s = text.lastIndexOf('\n', at - 1) + 1; return /^[ \t]*/.exec(text.slice(s))[0]; };
const unitOf = (text) => /\n( +)"/.exec(text)?.[1].length ?? 2;
const serialise = (text, at, v, unit = unitOf(text)) => JSON.stringify(v, null, unit).split('\n').map((l, i) => (i ? lineIndent(text, at) + l : l)).join('\n');
// Edits of one run are planned against the text as read, so a file is touched once per step and then re-read (flush).
function flush(rel) {
  const f = files.get(rel);
  if (!f || !f.edits.length) return;
  f.text = applyEdits(f.text, f.edits);
  f.edits = [];
}
function set(rel, p, v) {
  const f = load(rel), n = nodeAt(parseJsonPositions(f.text), p), old = valueOf(f.text, n);
  if (JSON.stringify(old) === JSON.stringify(v)) return;
  f.edits.push({ start: n.start, end: n.end, text: serialise(f.text, n.start, v) });
  f.log.push(`set ${p.map((s) => (typeof s === 'object' ? JSON.stringify(s) : s)).join('.')}`);
}
function addMember(rel, p, key, v) {
  const f = load(rel), n = nodeAt(parseJsonPositions(f.text), p);
  if (has(n, key)) return false;
  const last = n.members.at(-1), ind = lineIndent(f.text, last.key.start);
  f.edits.push({ start: last.end, end: last.end, text: `,\n${ind}${JSON.stringify(key)}: ${serialise(f.text, last.key.start, v)}` });
  f.log.push(`+${p.join('.')}.${key}`);
  flush(rel); // inserts at one place must not be reordered by a later insert there
  return true;
}
// appendItem(rel, path, value, idKey): add an object to the end of the array at path unless an item with the same idKey value is there.
function appendItem(rel, p, v, idKey) {
  const f = load(rel), n = nodeAt(parseJsonPositions(f.text), p);
  if (n.items.some((x) => x.type === 'object' && x.members.some((m) => m.key.value === idKey && m.value.value === v[idKey]))) return false;
  const last = n.items.at(-1), ind = lineIndent(f.text, last.start);
  f.edits.push({ start: last.end, end: last.end, text: `,\n${ind}${serialise(f.text, last.start, v)}` });
  f.log.push(`+${p.join('.')}[${v[idKey]}]`);
  flush(rel);
  return true;
}
function list(rel, p, add = []) {
  const f = load(rel), cur = valueOf(f.text, nodeAt(parseJsonPositions(f.text), p));
  const next = [...cur, ...add.filter((x) => !cur.includes(x))];
  if (next.length !== cur.length) set(rel, p, next);
}
// Plain text: replace one exact passage; a passage already replaced is skipped.
function text(rel, from, to) {
  const f = load(rel);
  flush(rel);
  if (f.text.includes(to)) return;
  const i = f.text.indexOf(from);
  if (i < 0) throw new Error(`${rel}: passage not found: ${from.slice(0, 80)}`);
  if (f.text.indexOf(from, i + 1) >= 0) throw new Error(`${rel}: passage not unique: ${from.slice(0, 80)}`);
  f.edits.push({ start: i, end: i + from.length, text: to });
  f.log.push(`text ${from.slice(0, 50)}`);
}

// ---------------------------------------------------------------------------------------------------------------- 1. the language Umbric
const LANG_SPEC = 'tools/migrations/additions/languages/umbric.json';
export const UMBRIC_LAWS = ['proto-language: Elder Elvish', 'ss > s', 'o > u', 's > sh before a vowel', 'w > v before a vowel', 'final -e > -eth', 'final vowel lost in words of two or more syllables'];
// Elements that are not the regular reflex: "black" avoids the Elder form kael (a famous game name), "kin" is new to the branch.
const UMBRIC_IRREGULAR = { black: 'sorn' };
function umbricSpec(languages) {
  const syl = languages.languages.sylvan, proto = languages.families.elvish.proto;
  const parsed = parseLaws(UMBRIC_LAWS, { nuclei: ['ae', 'ia', 'ie', 'ea', 'ei', 'ai'] });
  if (parsed.unknown.length) throw new Error(`Umbric: unknown laws ${parsed.unknown.join('; ')}`);
  const elements = {};
  for (const [k, e] of Object.entries(syl.elements)) {
    const irregular = UMBRIC_IRREGULAR[k];
    const form = irregular ?? applyLaws(proto[k] ?? e.form, parsed);
    elements[k] = { ...e, form, bound: form, origin: irregular ? 'irregular' : 'regular' };
  }
  const sfx = (rows) => rows.map(([form, weight, gloss]) => ({ form, weight, gloss }));
  return {
    id: 'umbric', name: 'Umbric', endonym: 'Umbreth', family: 'elvish', parent: 'sylvan', status: 'living',
    summary: 'The speech of the Nuril, the dark elves of Nurlaeth: the lake dialect of Sylvan, cut off from the Water-Court after 1A 480 and changed in the fens. Its vowels darken, s before a vowel hisses as sh, and final vowels fall away, so its words close on a consonant.',
    speakers: ['the Nuril of Nurlaeth'],
    script: { name: 'Weir-hand', feel: 'the Sylvan leaf-script cut short and upright, scratched with a bone point on lead tablets and on the weir-posts', status: 'P' },
    sound: { ...syl.sound, rules: ['names end in a consonant: -eth -ir -ath -un -ar -il', 'o darkens to u', 's before a vowel is sh'], signature: ['sh', 'eth', 'ends in a consonant'] },
    morphology: { ...syl.morphology, notes: 'As Sylvan: genitive by -in after the possessor, and a house name before the person in council. A held soul is named with the house name and no given name.' },
    sound_laws: UMBRIC_LAWS.slice(1),
    elements,
    suffixes: {
      settlement: sfx([['eth', 4, 'place'], ['ir', 3, 'great place'], ['un', 2, 'hollow'], ['lund', 2, 'haven']]),
      region: sfx([['ath', 4, 'country'], ['ira', 3, 'land'], ['durn', 1, 'land (chart)']]),
      river: sfx([['aer', 3, 'river'], ['uis', 2, 'water']]),
      sea: sfx([['uis', 2, 'water']]),
      mountain: sfx([['urneth', 2, 'peak']]),
    },
    suffix_kind_for: syl.suffix_kind_for,
    person: {
      ...syl.person,
      male: { stems: ['vesh', 'nur', 'umb', 'ish', 'dul', 'thar', 'shae', 'ur', 'vael', 'rud', 'ael', 'sorn'], endings: ['eth', 'ir', 'ath', 'un', 'iel', 'ar'] },
      female: { stems: ['shae', 'il', 'nyel', 'ish', 'vael', 'umb', 'mish'], endings: ['eth', 'ae', 'ira', 'un'] },
      house: { ...syl.person.house, stems: ['vesh', 'umb', 'dul', 'shar', 'nur', 'sorn'], suffixes: ['urin', 'ath', 'eth'], notes: 'A house is named for its founder; the held dead keep the house name and lose the given one.' },
      epithets: [['sorn', 'the black'], ['nur', 'the dark'], ['umbeth', 'the held'], ['eld', 'the old'], ['mar', 'the great'], ['tir', 'the small']],
      titles: { ...syl.person.titles, ruler_m: 'Weir-Lord', ruler_f: 'Weir-Lady' },
    },
    // The owner's names (Nuril, Nurlaeth, Umbethaleth) are reserved through the roster and data/world/reserved_names.json, not here:
    // a language's established names enter every draw's reserved set.
    established_names: [],
  };
}

// ---------------------------------------------------------------------------------------------------------------- 2. peoples, cultures, faith
const OWN = 'its own faith, outside the twelve';
export const FAITH_NIGHT_WEIR = {
  key: 'night_weir', world: {
    name: 'The Night Weir', short: 'the Weir', kind: 'pact',
    belief: 'A soul is water and runs to Lao to be judged. The Nuril raised a weir of shadow to hold their souls in Aoaz, where no judge can reach them, and they pay its toll to the Old God of Death in what they do not say.',
    sites: 'The weir-houses of the fens, where the held dead are laid and named.', clergy: 'Weir-keepers', festivals: 'The Naming of the Held (Longnight)',
  },
  game: {
    icon: 'night_weir', clergy: 'Weir-keepers',
    spirit_desc: 'No soul of the Nuril goes to Lao. Their dead are laid in the weir-houses and named at every council, and the living fight knowing that death sends them nowhere.',
    text: 'The pact-faith of the dark elves, who hold their souls back from Lao behind the Night Weir.',
    modifier: { stability_factor: 0.05, war_support_factor: 0.05 },
    festivals: [{ id: 'naming_of_the_held', name: 'The Naming of the Held', month: 'Longnight' }], holy_sites: [],
  },
};
// Culture rows: world (data/world/cultures.json) and game (data/cultures_game.json); `countries` are filled from the realms below.
export const CULTURES = [
  {
    key: 'nuril', world: {
      name: 'Nuril', people: 'dark_elves', language: 'umbric', dialect: 'fen', faith: 'night_weir', faith_secondary: null, tier: 2, minor_people: false, secret: false,
      palette: ['#1e2626', '#9a9a8c', '#4a3a52'],
      heraldry_and_look: { flag: 'A row of weir-stakes holding back still water, tarnished silver on lake-black.', portrait: 'Elves with ink-black veins under living pallor and lightless black eyes; black hair; mourning wool and tarnished silver.', building: 'Black timber halls on piles over the fen water, behind their own weirs.', unit: 'Black-lacquered boat-archers.', music: 'Low strings and voices under water.' },
      government: 'The Still Court: the Weir-Lord who made the bargain and has never died, with a council of the held houses.',
      kinship: 'Counted by house; a house keeps the names of its held dead as members and counts them at every council.', calendar: 'elven_seasons', supersedes: null, status: 'E',
    },
    game: {
      adjective: 'Nuril', icon: 'weir_stakes', magic: 'core', spirit: 'The Held Souls',
      spirit_desc: 'No soul of the Nuril goes to Lao. Their dead stay behind the Night Weir, and the living fight knowing that death sends them nowhere.',
      text: 'The dark elves of Nurlaeth, elves corrupted by the shadow of the Old God of Death, whose souls are barred from Lao.',
      modifier: { army_morale_factor: 0.08, enemy_attrition: 0.08, recon_factor: 0.08, monthly_population: -0.08 },
      flag: { motif: 'weir', alt: ['boat'] }, building: 'fen_weir_hall', music: 'night_strings', unit_group: 'elven',
    },
  },
  {
    key: 'crag_warrens', world: {
      name: 'Crag Warrens', people: 'goblins', language: 'goblin', dialect: 'crag', faith: 'warren_luck', faith_secondary: null, tier: 3, minor_people: true, secret: false,
      palette: ['#6a6a62', '#b8a848', '#6a4a2a'],
      heraldry_and_look: { flag: 'A rope or a ledge-lamp on crag grey.', portrait: 'Small, wiry, long-armed goblins in grimy felt and rope harness; grim, pale and scarred.', building: 'Holes and lean-tos along a cliff, joined by rope-ways.', unit: 'Rope-climbers and rock-droppers.', music: 'Clatter and wind.' },
      government: 'The goblin who holds the top of the rope-way leads until a cleverer one takes it.', kinship: 'Kin by the rope: who climbs together is one warren.', calendar: 'season_count', supersedes: null, status: 'E',
    },
    game: {
      adjective: 'Crag-Warren', icon: 'rope_lamp', magic: 'neutral', spirit: 'The Rope Pays',
      spirit_desc: 'Every rope-way has a goblin at the top, and every traveller pays at the bottom. Whoever climbs without paying meets a falling stone.',
      text: 'Goblins who left the tunnels for the cliffs, live on ledges above the snowline and string rope-ways between the crags.',
      modifier: { enemy_attrition: 0.1, recon_factor: 0.08, org_loss_when_moving: -0.06, army_attack_factor: -0.05 },
      flag: { motif: 'rope_lamp', alt: ['ledge'] }, building: 'ledge_warren', music: 'iron_drums', unit_group: 'goblin_warren',
    },
  },
  {
    key: 'white_loch_folk', world: {
      name: 'White-Loch Folk', people: 'men', language: 'coldic', dialect: 'loch', faith: 'winter_hearth', faith_secondary: 'kindred_song', tier: 3, minor_people: false, secret: false,
      palette: ['#dfe6ea', '#3f6a80', '#5a4838'],
      heraldry_and_look: { flag: 'An empty sledge, ice white on loch blue.', portrait: 'Fur-hooded, windburnt, braided men of the Cold Lands, with elven-made bows.', building: 'Turf and stone halls on the loch shore, fishing huts out on the ice.', unit: 'Ice-fishers and hunters of the Wall slopes.', music: 'Drum and throat.' },
      government: 'A moot of the hall-heads of the loch, with a speaker chosen each winter.', kinship: 'Kin by the sledge: the families who came over the ice together.', calendar: 'twelve', supersedes: null, status: 'E',
    },
    game: {
      adjective: 'White-Loch', icon: 'ice_sledge', magic: 'wary', spirit: 'The Sledge Kept Ready',
      spirit_desc: 'The clans came over the ice with nothing but their sledges, and every hall still keeps one ready by the door. They fish through the ice and hunt the slopes of the Wall.',
      text: 'Coldic ice-clans who crossed the frozen northern sea in the Second Age and settled the white lake under the Great Wall.',
      modifier: { winter_attrition_factor: -0.15, acclimatization_cold_climate_gain_factor: 0.15, recon_factor: 0.06, production_speed_buildings_factor: -0.04 },
      flag: { motif: 'sledge', alt: ['fish'] }, building: 'ice_lake_hall', music: 'northern_throat', unit_group: 'winter_crown',
    },
  },
  {
    key: 'stayed_houses', world: {
      name: 'the Stayed Houses', people: 'elves', language: 'sylvan', dialect: 'old_west', faith: 'kindred_song', faith_secondary: null, tier: 3, minor_people: false, secret: false,
      palette: ['#3a5a3a', '#8a8270', '#d8dcd8'],
      heraldry_and_look: { flag: 'A tree or a hall door between two trunks, silver on old-forest green.', portrait: 'Tall, grave elves of the western kin in moss-green travelling cloaks.', building: 'Long timber halls among old trees, roofs grown over with moss.', unit: 'Bowmen of the old forests.', music: 'Voice and harp.' },
      government: 'Each house is led by its eldest, who answers to the house, never to a crown.', kinship: 'Counted by house, as the elves of the east count.', calendar: 'elven_seasons', supersedes: null, status: 'E',
    },
    game: {
      adjective: 'Stayed-House', icon: 'rooted_door', magic: 'natural', spirit: 'The Houses That Stayed',
      spirit_desc: 'When the other houses went east, these stayed in the old forests of the Middle Lands. Aenor has never cleared their woods, and they have never asked its leave.',
      text: 'The elven houses of the Middle Lands that never went east: the north-coast forest, the Ulgus and the Noloreh shore.',
      modifier: { army_defence_factor: 0.06, recon_factor: 0.08, stability_factor: 0.04, conscription_factor: -0.05 },
      flag: { motif: 'tree', alt: ['door'] }, building: 'forest_hall_west', music: 'elven_voices', unit_group: 'elven',
    },
  },
  {
    key: 'ashgrove_houses', world: {
      name: 'Ashgrove Houses', people: 'elves', language: 'sylvan', dialect: 'high', faith: 'kindred_song', faith_secondary: null, tier: 3, minor_people: false, secret: false,
      palette: ['#7a7670', '#7aa04a', '#2a2826'],
      heraldry_and_look: { flag: 'A green seedling from a black stump on ash grey.', portrait: 'Elves with soot-dark hands and young green leaves braided in their hair.', building: 'Halls built from the burned trunks, among young trees.', unit: 'Foresters who hold their saplings.', music: 'Voice and harp.' },
      government: 'The houses of the burned forest, led by the keeper of the oldest sapling.', kinship: 'Counted by house and by the tree each elf planted.', calendar: 'elven_seasons', supersedes: null, status: 'E',
    },
    game: {
      adjective: 'Ashgrove', icon: 'seedling_stump', magic: 'natural', spirit: 'The Replanting',
      spirit_desc: 'Every elf of the Ashgrove plants a tree in the burned land and tends it for life. They remember the fire and the hand that lit it.',
      text: 'The elven houses of the Fallen Forest, which burned in the Third Age war against Elzon, replanting it a tree at a time.',
      modifier: { production_speed_buildings_factor: 0.06, army_defence_factor: 0.06, stability_factor: 0.04, army_attack_factor: -0.04 },
      flag: { motif: 'seedling', alt: ['tree'] }, building: 'ash_grove_hall', music: 'elven_voices', unit_group: 'elven',
    },
  },
];

// ---------------------------------------------------------------------------------------------------------------- 3. the realms
const FAITH = {
  warren_luck: { id: 'warren_luck', name: 'The Warren Luck', pantheon: 'own', follows: OWN },
  hold_luck: { id: 'hold_luck', name: 'The Luck of the Hold', pantheon: 'own', follows: OWN },
  skull_fire: { id: 'skull_fire', name: 'The Skull and the Fire', pantheon: 'own', follows: OWN },
  kindred_song: { id: 'kindred_song', name: 'The Kindred Song', pantheon: 'twelve', follows: 'the twelve New Gods, favouring Naisa' },
  winter_hearth: { id: 'winter_hearth', name: 'The Winter Hearth', pantheon: 'twelve', follows: 'the twelve New Gods, favouring Lumae and Glernaen' },
  lamp_furrow: { id: 'lamp_furrow', name: 'The Lamp and the Furrow', pantheon: 'twelve', follows: 'the twelve New Gods, favouring Lumae and Aurlan' },
  lake_litany: { id: 'lake_litany', name: 'The Lake Litany', pantheon: 'twelve', follows: 'the twelve New Gods, favouring Rasthel and Maelwen' },
  none: { id: 'none', name: '(none written)', pantheon: 'none', follows: 'none recorded' },
  night_weir: { id: 'night_weir', name: 'The Night Weir', pantheon: 'own', follows: OWN },
};
const PEOPLE = {
  elves: { calendar: 'elven_seasons' }, men: { calendar: 'twelve' }, goblins: { kind: 'goblins', calendar: 'season_count' },
  orcs: { kind: 'orcs', calendar: 'season_count' }, mycids: { calendar: 'none' }, dark_elves: { calendar: 'elven_seasons' },
};
// The province the map lane's revision 3 seats each realm in, as the seat point (the province's pixel centre on the 5,120 x 2,560 frame),
// its provinces (states at the regions' 4.6 provinces a state), the people estimate of the map lane (population_targets.mjs settles it).
const S = (provinces) => Math.max(1, Math.round(provinces / 4.6));
const canonE = 'established'; const canonP = 'proposed';
export const REALMS = [
  // ----------------------------------------------------------------- Middle Lands
  {
    key: 'faenveniel', tag: 'FNV', name: 'Faenveniel', people: 'elves', culture: 'stayed_houses', language: 'sylvan', faith: 'kindred_song', region: 'middle_lands',
    subRegion: 'the north-coast forest between the Selenar and the sea', province: 5635, point: [3051, 1189], provinces: 33, population: 216000,
    politicalForm: 'house', governmentNote: 'A house of the Stayed elves under its eldest, treating with Aenor as a neighbour.', focusTree: 'shared_middle_free', seat: 'Sarilfaeniel', behaviour: null, adjective: 'Faenvenian',
    roots: { story: 'Faenveniel is the first of the Stayed Houses, the elves of the Middle Lands who never went east. When the elven houses withdrew over the Kingson Pass as Aen\'s union spread its farms, three houses would not leave the old forests of the west, and Faenveniel said so first. Its oldest tree, the Salt Oak, stands on the shore of the north-coast forest with its roots in the tide, and the house says that a tree which drinks the sea can outwait a crown. Aenor has never cleared its woods, and the house has never asked its leave: it treats with Parim as a neighbour and never as a subject.', canon: canonE },
    sign: { device: 'An oak with its roots in the waves, silver on sea green.', origin: 'The Salt Oak stands on Faenveniel\'s shore, its roots washed by every tide, and the house took its name in the oak\'s shade on the day the other houses went east.', meaning: 'The house stays where it is rooted. To the crown it promises a quiet neighbour, and it warns that what drinks the sea is not cleared by an axe.', canon: canonE },
  },
  {
    key: 'aellaethadorn', tag: 'AET', name: 'Aellaethadorn', people: 'elves', culture: 'stayed_houses', language: 'sylvan', faith: 'kindred_song', region: 'middle_lands',
    subRegion: 'the Ulgus forest on Selen\'s west', province: 6046, point: [2928, 1233], provinces: 25, population: 117000,
    politicalForm: 'house', governmentNote: 'A house of the Stayed elves bound by its oath of Aen\'s time never to loose an arrow at the crown\'s men.', focusTree: 'shared_middle_free', seat: 'Sirialond', behaviour: null, adjective: 'Aellaethi',
    roots: { story: 'Aellaethadorn, the land of the holy wood, is the Stayed house of the Ulgus forest on Selen\'s west. In Aen\'s time its elders swore never to loose an arrow at the crown\'s men, and they kept the oath by teaching the bow instead: the rangers of Selen learned it in the Ulgus and still fletch their arrows the house\'s way. Every army of the west has crossed the forest and none has burned it, because the house keeps its oath and the rangers keep the house.', canon: canonE },
    sign: { device: 'An arrow pointing down across an oak leaf, silver on deep green.', origin: 'The arrow is the oath of Aen\'s time, laid point-down on a leaf of the Ulgus oak before the crown\'s envoys.', meaning: 'The house will never loose an arrow at the crown\'s men. To Selen it is a promise of friendship, and to anyone else in its wood no promise at all.', canon: canonE },
  },
  {
    key: 'nerivaellora', tag: 'NRV', name: 'Nerivaellora', people: 'elves', culture: 'stayed_houses', language: 'sylvan', faith: 'kindred_song', region: 'middle_lands',
    subRegion: 'the coast forest of the Noloreh shore', province: 10083, point: [2920, 1602], provinces: 27, population: 48000,
    politicalForm: 'house', governmentNote: 'A house of the Stayed elves that moves its halls a little inland each century, as its trees do.', focusTree: 'shared_middle_free', seat: 'Nethaleth', behaviour: null, adjective: 'Nerivaelloran',
    roots: { story: 'Nerivaellora is the third of the Stayed Houses, in the coast forest of the Noloreh shore, where the pines lean away from the sea wind and the horse-folk ride the plains beyond the trees. It keeps the old western speech more purely than any elves of the east, and it trades pitch and timber for horses it never rides. It has outlasted every claim the horse-folk and the crown have laid to its forest by moving its halls a little inland each century, as the trees move.', canon: canonE },
    sign: { device: 'A pine leaning hard to one side, green on pale sky.', origin: 'The bent pines of the Noloreh shore grow away from the sea wind, and no storm has ever felled one.', meaning: 'The house bends and does not break.', canon: canonE },
  },
  {
    key: 'skurmoroth', tag: 'SKO', name: 'Skurmoroth', people: 'orcs', culture: 'wild_holds', language: 'orcish', faith: 'hold_luck', region: 'middle_lands',
    subRegion: 'the summer pastures of the southern Gigantic range', province: 10094, point: [3127, 1609], provinces: 18, population: 150000,
    politicalForm: 'hold', governmentNote: 'Wild holds of the high pastures, each under its own chief; they meet only to drive off whoever comes up the passes.', focusTree: 'shared_orc_warbands', seat: 'Ghorzurk', behaviour: 'R', adjective: 'Skurmorothi',
    roots: { story: 'Skurmoroth holds the summer pastures of the southern Gigantic range. Its holds descend from the orc bands that the Order brought from the Dark Lands to keep the southern passes during Elzon\'s long occupation of Aenor in the Third Age. When the Order fell they were left behind unpaid, took the high pastures and their goats, and have held them since against Aenor and Kingson. Aenor claims the pastures as crown land the Order stole; Skurmoroth holds them as the wage it was never paid.', canon: canonE },
    sign: { device: 'A cairn of stones topped with a goat\'s horns, bone on brown.', origin: 'A horned cairn marks every summer pasture the holds took when the Order left them behind.', meaning: 'What the holds took as wages they keep. To Aenor the banner says the debt is paid, and to any herder that the pasture beyond the cairn is not his.', canon: canonE },
  },
  {
    key: 'snaritik', tag: 'SNR', name: 'Snaritik', people: 'goblins', culture: 'crag_warrens', language: 'goblin', faith: 'warren_luck', region: 'middle_lands',
    subRegion: 'Selen\'s coast mountains', province: 5966, point: [2886, 1222], provinces: 13, population: 60000,
    politicalForm: null, governmentNote: null, focusTree: 'shared_warrens', seat: 'Nipkrick', behaviour: 'R', adjective: 'Snaritik',
    roots: { story: 'Snaritik is a warren of the Crag Warrens in Selen\'s coast mountains: goblins who left the tunnels for the cliffs, who live on ledges above the snowline and string rope-ways between the crags. Whoever climbs their mountains pays at the bottom of the rope, and whoever does not meets a falling stone. The warren\'s favourite tale is of the day an Aenoran column climbed the coast mountains without paying and the goblins cut the rope-way above it.', canon: canonE },
    sign: { device: 'A rope cut through above a falling stone, bone white on crag grey.', origin: 'The cut rope is the rope-way above the Aenoran column, and the warren still points out the place from its ledges.', meaning: 'The rope pays. To travellers it promises a way up, at a price, and to armies the way down.', canon: canonE },
  },
  {
    key: 'skribik', tag: 'SKB', name: 'Skribik', people: 'goblins', culture: 'goblin_warrens', language: 'goblin', faith: 'warren_luck', region: 'middle_lands',
    subRegion: 'the outer slope of the range between Kingson and Burrikkrit', province: 9578, point: [3407, 1551], provinces: 7, population: 46000,
    politicalForm: null, governmentNote: null, focusTree: 'shared_warrens', seat: 'Blikdip', behaviour: 'T', adjective: 'Skribik',
    roots: { story: 'Skribik is a goblin warren on the outer slope of the range between Kingson and Burrikkrit. It is the warren that would not take the hobgoblin king\'s crown: when the king of Burrikkrit called the warrens of the range under his crown, Skribik\'s lamp-keepers held their lamps up in their fists and kept them there. Burrikkrit claims Skribik\'s hollows as a clan that broke from it; Skribik pays nobody.', canon: canonE },
    sign: { device: 'A goblin\'s fist holding a lamp up, hoard gold on cave black.', origin: 'The raised lamp is the answer Skribik\'s lamp-keepers gave the hobgoblin king.', meaning: 'No crown over the lamp, as the king\'s warrens have.', canon: canonE },
  },
  // ----------------------------------------------------------------- the eastern Magical Lands
  {
    key: 'kvitloch', tag: 'KVT', name: 'Kvitloch', people: 'men', culture: 'white_loch_folk', language: 'coldic', faith: 'winter_hearth', region: 'magical_lands',
    subRegion: 'the white lake under the Great Wall, beside Teste and Medek', province: 4744, point: [3587, 1100], provinces: 30, population: 7000,
    politicalForm: 'moot', governmentNote: 'A moot of the hall-heads of the white loch, with a speaker chosen each winter.', focusTree: 'shared_magical_lands', seat: 'Jokulhalv', behaviour: null, adjective: 'Kvitlochan',
    roots: { story: 'Kvitloch is Coldic for the white lake: a glacial lake in the northern valley under the Great Wall. Its people are Coldic-speaking men of the Cold Lands. In the long winters of the Second Age ice-clans followed the seal herds over the frozen northern sea and came ashore in the Magical Lands; the lake elves sheltered them for one night and sent them on at dawn, and they climbed to the one lake no elf wanted, under the Wall, where the ice lies half the year. They kept the sledge they came on and still fish through the ice. Their neighbours in Teste, refugees too, are their closest friends; the fens beyond the Andos Water are the neighbour they do not name.', canon: canonE },
    sign: { device: 'An empty sledge, ice white on loch blue.', origin: 'The sledge of the crossing is kept in the hall at Jokulhalv, its runners still scarred by the sea ice.', meaning: 'The clans can always leave, and never have.', canon: canonE },
  },
  {
    key: 'naitalor', tag: 'NTL', name: 'Naitalor', people: 'men', culture: 'teste_valley_folk', language: 'aenoran', faith: 'lamp_furrow', region: 'magical_lands',
    subRegion: 'the upper Andos valley inside the Great Wall', province: 5500, point: [3656, 1173], provinces: 47, population: 12000,
    politicalForm: 'commune', governmentNote: 'A valley commune of quarrymen and builders, run by a moot of the stone-yards.', focusTree: 'shared_magical_lands', seat: 'Litemur', behaviour: null, adjective: 'Naitaloran',
    roots: { story: 'Naitalor is Aenoran for the new stone. In 3A 150 the families who fled Elzon\'s Order over the Kingson Pass split at the lake: most followed Halvar and the swallows down to the Teste Vale, and the rest went upriver to where the Andos comes out of the Wall. The elves would not let them fell the trees, so they built in stone. They are the same people as Teste, with the same speech and the same elven manners, but they quarry and build where Teste farms.', canon: canonE },
    sign: { device: 'A squared building-stone with a chisel mark, pale grey on vale green.', origin: 'The first stone set at Litemur, which the commune still keeps uncovered in the floor of its moot-hall.', meaning: 'What the valley builds, it builds to last.', canon: canonE },
  },
  {
    key: 'zarghoroth', tag: 'ZRG', name: 'Zarghoroth', people: 'orcs', culture: 'iron_clans', language: 'orcish', faith: 'skull_fire', region: 'magical_lands',
    subRegion: 'the Great Wall\'s eastern foothills', province: 6564, point: [3566, 1297], provinces: 31, population: 8000,
    politicalForm: 'hold', governmentNote: 'An iron-clan hold under the chief of the war-band\'s line, with a moot of the forges.', focusTree: 'shared_orc_warbands', seat: 'Braghratz', behaviour: 'H', adjective: 'Zarghorothi',
    roots: { story: 'In the Third Age Elzon sent an iron-clan war-band east through the Kingson Gate against the elves of the Magical Lands, who were holding their own forests against him. The elves let it through and then shut the gate\'s eastern forts behind it. Cut off from home, the war-band dug in along a river in the Great Wall\'s eastern foothills, zargh in Orcish, and it is still there, still forging. The elves count it their prisoner; the hold counts itself the only orcs who ever took ground in the Magical Lands.', canon: canonE },
    sign: { device: 'An anvil standing in a mountain notch, iron grey on ember red.', origin: 'The anvil is the war-band\'s first forge, set up in the notch where the road home was shut.', meaning: 'The war-band that could not go home forged a hold where it stopped.', canon: canonE },
  },
  {
    key: 'living_forest', tag: 'LVF', name: 'Living Forest', people: 'elves', culture: 'forest_council_elves', language: 'sylvan', faith: 'kindred_song', region: 'magical_lands',
    subRegion: 'the Living Forest under the Great Wall', province: 7480, point: [3620, 1375], provinces: 56, population: 35000,
    politicalForm: 'council', governmentNote: 'A house of the Magical Forest\'s council that keeps the Living Forest, with its own speaker.', focusTree: 'shared_magical_lands', seat: 'Aelsarnion', behaviour: null, adjective: 'Living-Forest',
    roots: { story: 'The Living Forest under the Great Wall is held by a house of the Magical Forest\'s council that went to live among its moving trees. The paths of the Living Forest do not stay where they were, and the house keeps no maps, only foresters who walk the paths every season and learn them again. It sends its speaker to the council of the Magical Forest and votes with it, but it keeps its own wood and its own counsel.', canon: canonP },
    sign: { device: 'A cut bough still putting out leaves, green on silver.', origin: 'A bough cut for the first hall of the house put out new leaves in the hall\'s roof, and the house left it there.', meaning: 'What is cut from the forest still lives.', canon: canonP },
  },
  {
    key: 'vardorn', tag: 'VDN', name: 'Vardorn', people: 'elves', culture: 'ashgrove_houses', language: 'sylvan', faith: 'kindred_song', region: 'magical_lands',
    subRegion: 'the Fallen Forest between Lccimio and the Magical Forest', province: 7697, point: [3706, 1397], provinces: 39, population: 22000,
    politicalForm: 'house', governmentNote: 'The Ashgrove Houses under the keeper of the oldest sapling.', focusTree: 'shared_magical_lands', seat: 'Ornilond', behaviour: null, adjective: 'Vardorni',
    roots: { story: 'The Fallen Forest between Lccimio and the Magical Forest burned in the Third Age, when the elves of the Magical Lands held their own lands against Elzon\'s armies. The houses that held it lost every tree and stayed. They are replanting it a tree at a time: every elf of the Ashgrove plants one in the burned land and tends it for life, and the oldest saplings are now four hundred years old. They remember the fire and the hand that lit it.', canon: canonE },
    sign: { device: 'A green seedling growing from a black stump, green and black on ash grey.', origin: 'The first tree replanted after the fire grew from the stump of the oldest tree that burned.', meaning: 'The forest that fell is growing back, and the houses that stayed are its keepers.', canon: canonE },
  },
  {
    key: 'lebsahia', tag: 'LBH', name: 'Lebsahia', people: 'men', culture: 'quay_folk', language: 'alerhic', faith: 'lake_litany', region: 'magical_lands',
    subRegion: 'the Rift coast between Isemkei and Eldafaen, to the Elwen\'s mouth', province: 8105, point: [3964, 1431], provinces: 57, population: 23000,
    politicalForm: 'league', governmentNote: 'A league of quay-towns, each ruled by the heads of its quay-houses.', focusTree: 'shared_magical_lands', seat: 'Sendumis', behaviour: null, adjective: 'Lebsahian',
    roots: { story: 'Lebsahia is a league of quay-towns of men on the Rift coast between Isemkei and Eldafaen, down to the mouth of the Elwen. Its quay-houses are kin to those of Luv-zhise and keep the same law: every boat belongs to a quay-house, and every quay-house takes in whoever works its boats. Elven pilots, mycid traders and the men of the quays haggle on one quay in many tongues.', canon: canonP },
    sign: { device: 'A mooring-post with a rope coiled round it, quay silver on rift teal.', origin: 'The league was sworn at the first mooring-post of Sendumis, where the quay-houses tied their boats together.', meaning: 'What is tied at the league\'s posts is under its law.', canon: canonP },
  },
  {
    key: 'rikskrit', tag: 'RIX', name: 'Rikskrit', people: 'goblins', culture: 'crag_warrens', language: 'goblin', faith: 'warren_luck', region: 'magical_lands',
    subRegion: 'the southern foothills of the Great Wall above Greenland', province: 8500, point: [3513, 1463], provinces: 30, population: 9000,
    politicalForm: null, governmentNote: null, focusTree: 'shared_warrens', seat: 'Upitkrick', behaviour: 'R', adjective: 'Rikskrit',
    roots: { story: 'Rikskrit is the other warren of the Crag Warrens, on the Great Wall\'s southern foothills above Greenland, and it has never met Snaritik; the two keep the same rope-craft, which each says it invented. Rikskrit\'s lamps on the face of the Wall are the only lights the Greenland shepherds see at night. The eastern forts of the Kingson Gate, which the Accord of the Passes gave to the elves\' side, stand in its land, and Kingson still claims them.', canon: canonE },
    sign: { device: 'A lamp hanging from a rope-way strung between two crags, lichen yellow on dusk grey.', origin: 'The lamps of Rikskrit hang from the rope-ways the warren strings between the crags of the Wall\'s foothills, and burn there every night.', meaning: 'The warren is awake above you.', canon: canonP },
    // Lead, 13 November 2026: the crag-and-rope sign replaces the K128 "lamp on a narrow ledge under a high wall of rock" (wall-motif rule).
  },
  {
    key: 'glitritik', tag: 'GLT', name: 'Glitritik', people: 'goblins', culture: 'goblin_warrens', language: 'goblin', faith: 'warren_luck', region: 'magical_lands',
    subRegion: 'a deep-forest river valley between the Magical Forest and the Mushroom Forest', province: 10125, point: [3715, 1608], provinces: 23, population: 36000,
    politicalForm: null, governmentNote: null, focusTree: 'shared_warrens', seat: 'Gribzwick', behaviour: 'T', adjective: 'Glitritik',
    roots: { story: 'Glitritik is a goblin warren in a deep-forest river valley between the Magical Forest and the Mushroom Forest, compact and hard to find. Its goblins trade with the mycids of the forest floor for glow-caps, the glowing mushrooms that light their warrens instead of oil, and sell the light to whoever passes.', canon: canonE },
    sign: { device: 'A lamp whose flame is a glowing mushroom cap, pale green on river brown.', origin: 'The first glow-cap lamp was a trade with the mycids for a sack of salt.', meaning: 'The warren\'s light is bought, not burned.', canon: canonE },
  },
  {
    key: 'eldalaeth', tag: 'ELL', name: 'Eldalaeth', people: 'elves', culture: 'forest_council_elves', language: 'sylvan', faith: 'kindred_song', region: 'magical_lands',
    subRegion: 'the old wood on the shore of Lake Lozo', province: 9642, point: [3578, 1561], provinces: 34, population: 13000,
    politicalForm: 'council', governmentNote: 'A house of the Magical Forest\'s council on Lake Lozo, with its own speaker.', focusTree: 'shared_magical_lands', seat: 'Neriryniel', behaviour: null, adjective: 'Eldalaethi',
    roots: { story: 'Eldalaeth, the old wood, is a house of the Magical Forest\'s council on the shore of Lake Lozo. Its trees are the oldest of the southern forest, and its loremasters keep the council\'s book of precedents in a copy of their own, read aloud on the lake shore every hundred years when the council renews the book.', canon: canonP },
    sign: { device: 'Three reeds over still water, silver on lake green.', origin: 'The house reads the book of precedents among the reeds of Lake Lozo, where the first copy was made.', meaning: 'The old wood remembers what the council wrote.', canon: canonP },
  },
  {
    key: 'gloam_rings', tag: 'GLR', name: 'Gloam Rings', people: 'mycids', culture: 'mycid_rings', language: null, faith: 'none', region: 'magical_lands',
    subRegion: 'the fungus rings of the forest south of Glitritik', province: 11561, point: [3635, 1837], provinces: 34, population: 13000,
    politicalForm: 'enclave', governmentNote: 'Rings of mycids that glow at dusk, joined to the Mushroom Forest by spore and to nobody by treaty.', focusTree: 'shared_magical_lands', seat: 'the Heart Ring', behaviour: null, adjective: 'Gloam-Ring',
    roots: { story: 'The Gloam Rings are rings of mycids in the forest south of Glitritik, kin of the Mushroom Forest, whose caps glow at dusk. Travellers see the rings light up one after another across the forest floor and take them for a road. What the mycids are and how they speak is not written; their neighbours name the rings in the Common Speech.', canon: canonP },
    sign: { device: 'A ring of pale caps glowing on dark ground, pale green on black.', origin: 'The rings are what travellers see of them at dusk.', meaning: 'A road of light that is not a road.', canon: canonP },
  },
  {
    key: 'luniwelo', tag: 'LNW', name: 'Luniwelo', people: 'elves', culture: 'rift_coast_elves', language: 'sylvan', faith: 'kindred_song', region: 'magical_lands',
    subRegion: 'the Rift coast north of the Elwen\'s mouth', province: 7028, point: [3973, 1336], provinces: 43, population: 17000,
    politicalForm: 'council', governmentNote: 'Lantern-houses of the Rift coast under the wardens of each shore.', focusTree: 'shared_magical_lands', seat: 'Kaeralond', behaviour: null, adjective: 'Luniwelan',
    roots: { story: 'Luniwelo, the white isle, takes its name from a chalk islet off the Rift coast north of the Elwen\'s mouth, where its lantern-keepers built their first tower. Its sea-archers and lantern-keepers are kin to Lccimio and Eldafaen and keep the lights of the northern Rift coast.', canon: canonP },
    sign: { device: 'A white island under a lantern, silver on rift teal.', origin: 'The first lantern-tower of the house stands on the white isle.', meaning: 'The coast is lit.', canon: canonP },
  },
  {
    key: 'naelmora', tag: 'NMR', name: 'Naelmora', people: 'elves', culture: 'rift_coast_elves', language: 'sylvan', faith: 'kindred_song', region: 'magical_lands',
    subRegion: 'the river marshes of the upper Elwen', province: 7385, point: [3694, 1369], provinces: 24, population: 9000,
    politicalForm: 'council', governmentNote: 'Marsh-houses of the Elwen under a warden of the river.', focusTree: 'shared_magical_lands', seat: 'Lunithamion', behaviour: null, adjective: 'Naelmoran',
    roots: { story: 'Naelmora, the river marsh, is a house of Rift-coast kin that went up the Elwen into the marshes of its upper course. Its elves live on stilts among the reeds, fish the river and pilot boats down to the coast.', canon: canonP },
    sign: { device: 'A heron standing in reeds, silver on marsh green.', origin: 'The herons of the upper Elwen nest among the house\'s stilts.', meaning: 'The house waits on the river and misses nothing.', canon: canonP },
  },
  {
    key: 'nurlaeth', tag: 'UNS', name: 'Nurlaeth', people: 'dark_elves', culture: 'nuril', language: 'umbric', faith: 'night_weir', region: 'magical_lands',
    subRegion: 'the fens south of the Andos Water, under the Great Wall', province: 4878, point: [3652, 1111], provinces: 24, population: 9000,
    politicalForm: 'lordship', governmentNote: 'The Still Court: the Weir-Lord who made the bargain and has never died, with a council of the held houses.', focusTree: 'shared_magical_lands', seat: 'Umbethaleth', behaviour: 'H', adjective: 'Nuril', endonym: 'Nurlaeth',
    roots: { story: 'Nurlaeth is the dark wood of the Nuril, the dark elves. In the Year of the Broken Weirs, 1A 476, the grove of Dolanael loosed the race that drowned the children of Ilawen\'s grove, and at the Weir Compact the lake groves sent its boats to the mist-fens under the Great Wall, where the sun comes late. Fearing the judgement of Lao for that blood, the grove listened to a voice in the fens, and in a plague of the Second Age its lord took the offer: the shadow of the Old God of Death would hold every soul of the grove in Aoaz, behind the Night Weir, where no judge could reach it. Their dead have not gone to Lao since. The shadow deepened when Elzon drew on the same death-magic and again when the Old God of Death consumed him; the Nuril held their fens against Elzon\'s dead all the same. Others call them simply the dark elves.', canon: canonE },
    sign: { device: 'A row of five weir-stakes holding back still water, tarnished silver on lake-black.', origin: 'The weir is the faith of the Nuril: the weir that holds their souls, raised by the grove that once broke one.', meaning: 'What the weir holds does not go on. To the lake court the banner is the old crime turned into a wall, and to Lao a door shut from this side.', canon: canonE },
  },
];

function realmRow(r) {
  const p = PEOPLE[r.people];
  return {
    key: r.key, tag: r.tag, name: r.name, people: r.people, kind: p.kind ?? null, culture: r.culture, cultureSecondary: null, language: r.language,
    faith: FAITH[r.faith], calendar: p.calendar, heraldry: r.culture, region: r.region, subRegion: r.subRegion,
    capital: { point: r.point, province: r.province, basis: 'The seat the map lane\'s border revision 3 gives the realm (K128).' },
    weight: { targetStates: S(r.provinces) }, overlord: null, subjectType: null, behaviour: r.behaviour,
    source: { decision: DECISION, plan: PLAN, map: 'border revision 3 (borders_rev3_rivers_culture_history.md)' },
    ...(r.adjective ? { adjective: r.adjective } : {}), ...(r.endonym ? { endonym: r.endonym } : {}),
    ...(r.politicalForm ? { politicalForm: r.politicalForm } : {}), ...(r.governmentNote ? { governmentNote: r.governmentNote } : {}),
    focusTier: 'shared', focusTree: r.focusTree,
    roots: r.roots, sign: r.sign, population: r.population,
  };
}

// ---------------------------------------------------------------------------------------------------------------- cultures_game.json blocks
const q = (v) => JSON.stringify(v);
const inline = (o) => `{ ${Object.entries(o).map(([k, v]) => `${q(k)}: ${Array.isArray(v) ? `[${v.map(q).join(', ')}]` : q(v)}`).join(', ')} }`;
function cultureBlock(key, g) {
  const lines = [
    `${q('id')}: ${g.id}, ${q('adjective')}: ${q(g.adjective)}, ${q('icon')}: ${q(g.icon)}, ${q('magic')}: ${q(g.magic)},`,
    `${q('spirit')}: ${q(g.spirit)},`, `${q('spirit_desc')}: ${q(g.spirit_desc)},`, `${q('text')}: ${q(g.text)},`,
    `${q('modifier')}: ${inline(g.modifier)},`,
    `${q('flag')}: ${inline(g.flag)}, ${q('building')}: ${q(g.building)}, ${q('music')}: ${q(g.music)}, ${q('unit_group')}: ${q(g.unit_group)}`,
  ];
  return `    ${q(key)}: {\n${lines.map((l) => `      ${l}`).join('\n')}\n    }`;
}
function faithBlock(key, f) {
  const fest = `[${f.festivals.map((x) => inline(x)).join(', ')}]`;
  const lines = [
    `${q('id')}: ${f.id}, ${q('icon')}: ${q(f.icon)}, ${q('clergy')}: ${q(f.clergy)},`,
    `${q('spirit_desc')}: ${q(f.spirit_desc)},`, `${q('text')}: ${q(f.text)},`,
    `${q('modifier')}: ${inline(f.modifier)},`, `${q('festivals')}: ${fest},`, `${q('holy_sites')}: ${q(f.holy_sites)}`,
  ];
  return `    ${q(key)}: {\n${lines.map((l) => `      ${l}`).join('\n')}\n    }`;
}
// Append a block to a two-space-indented section of cultures_game.json unless the key is there.
function appendBlock(rel, section, key, block) {
  const f = load(rel);
  const start = f.text.indexOf(`\n  ${q(section)}: {`);
  if (start < 0) throw new Error(`${rel} has no ${section}`);
  const end = f.text.indexOf('\n  }', start + 1);
  if (f.text.slice(start, end).includes(`\n    ${q(key)}: {`)) return;
  f.edits.push({ start: end, end, text: `,\n${block}` });
  f.log.push(`+${section}.${key}`);
  flush(rel);
}

// ---------------------------------------------------------------------------------------------------------------- the run
const GAME = 'tools/content/data/cultures_game.json', WORLD_C = `${W}/cultures.json`, LANGS = `${W}/languages.json`, ROSTER = `${W}/roster.json`;
const DESIGN = 'tools/content/data/additions_content.json', ROSTER_LIB = 'tools/content/lib/roster.mjs', CHECK = 'tools/content/checks/cultures_check.mjs';

// 1. Umbric: the spec (kept when it has samples), then the merge once fill has run.
const languagesNow = JSON.parse(load(LANGS).text);
let spec = existsSync(path.join(ROOT, LANG_SPEC)) ? JSON.parse(readFileSync(path.join(ROOT, LANG_SPEC), 'utf8')) : null;
const built = umbricSpec(languagesNow);
if (!spec || JSON.stringify({ ...spec, samples: undefined, measured_capacity: undefined }) !== JSON.stringify({ ...built, samples: undefined, measured_capacity: undefined })) {
  spec = { ...built, samples: spec?.samples ?? { places: [], persons: [] }, measured_capacity: spec?.measured_capacity ?? null };
  if (apply) writeFileSync(path.join(ROOT, LANG_SPEC), `${JSON.stringify(spec, null, 1)}\n`);
  console.log(`${LANG_SPEC}: written${spec.samples.places.length ? '' : '; run languages.mjs fill umbric, then this script again'}`);
}
const hasSamples = spec.samples.places.length + spec.samples.persons.length >= 40;
if (hasSamples) {
  const { samples, measured_capacity: capacity, place_patterns: patterns, ...rest } = spec;
  const out = { ...rest, place_patterns: patterns ?? languagesNow.languages.sylvan.place_patterns, samples, measured_capacity: capacity };
  const order = Object.keys(languagesNow.languages.sylvan);
  const ordered = Object.fromEntries([...order.filter((k) => k in out), ...Object.keys(out).filter((k) => !order.includes(k))].map((k) => [k, out[k]]));
  if (!addMember(LANGS, ['languages'], 'umbric', ordered)) set(LANGS, ['languages', 'umbric'], ordered);
  flush(LANGS);
  list(LANGS, ['families', 'elvish', 'members'], ['umbric']);
}

// 2. cultures and the faith.
const game = JSON.parse(load(GAME).text);
let nextCulture = Math.max(...Object.values(game.cultures).map((c) => c.id)) + 1;
let nextFaith = Math.max(...Object.values(game.faiths).map((f) => f.id)) + 1;
if (!game.faiths.night_weir) appendBlock(GAME, 'faiths', 'night_weir', faithBlock('night_weir', { id: nextFaith++, ...FAITH_NIGHT_WEIR.game }));
for (const c of CULTURES) if (!game.cultures[c.key]) appendBlock(GAME, 'cultures', c.key, cultureBlock(c.key, { id: nextCulture++, ...c.game }));
flush(GAME);
list(GAME, ['great_folk_peoples'], ['dark_elves']);
if (hasSamples && !game.language_ids.umbric) addMember(GAME, ['language_ids'], 'umbric', Math.max(...Object.values(game.language_ids)) + 1);
flush(GAME);

const holdersOf = (key) => REALMS.filter((r) => r.culture === key).map((r) => r.name);
addMember(WORLD_C, ['faiths'], 'night_weir', FAITH_NIGHT_WEIR.world);
for (const c of CULTURES) addMember(WORLD_C, ['cultures'], c.key, { id: c.key, ...c.world, countries: holdersOf(c.key), secondary_countries: [] });
flush(WORLD_C);
for (const key of [...new Set(REALMS.map((r) => r.culture))].filter((k) => !CULTURES.some((c) => c.key === k))) list(WORLD_C, ['cultures', key, 'countries'], holdersOf(key));
flush(WORLD_C);

// The people dark_elves borrows the elves' kit; the cultures check counts the bible's vocabulary.
text(ROSTER_LIB, "  mycids: 'elves',         // the peoples spec's proposal: mycids live inside an elven realm's kit\n",
  "  mycids: 'elves',         // the peoples spec's proposal: mycids live inside an elven realm's kit\n  dark_elves: 'elves',     // K124, K128: the Nuril are elves corrupted by Zol's shadow; their own portraits follow look A\n");
{
  const g = JSON.parse(load(GAME).text), langs = JSON.parse(load(LANGS).text);
  const vocab = (f) => new Set(Object.values(g.cultures).map((c) => c[f])).size;
  const counts = `{ cultures: ${Object.keys(g.cultures).length}, languages: ${Object.keys(langs.languages).length}, building_styles: ${vocab('building')}, music_moods: ${vocab('music')}, unit_groups: ${vocab('unit_group')} }`;
  const f = load(CHECK), m = /export const SPEC_COUNTS = Object\.freeze\((\{[^}]*\})\);/.exec(f.text);
  if (m && m[1] !== counts) text(CHECK, m[0], `export const SPEC_COUNTS = Object.freeze(${counts});`);
}

// 3. the realms, and their seats in the design so the other additions' seats are drawn as before.
for (const r of REALMS) {
  const row = realmRow(r);
  if (appendItem(ROSTER, ['realms'], row, 'key')) continue;
  // the row is there: bring each of its fields to this script's value (a field another lane added is left alone)
  const node = nodeAt(parseJsonPositions(load(ROSTER).text), ['realms', { key: r.key }]);
  for (const [k, v] of Object.entries(row)) { if (has(node, k)) set(ROSTER, ['realms', { key: r.key }, k], v); else addMember(ROSTER, ['realms', { key: r.key }], k, v); }
  flush(ROSTER);
}
for (const r of REALMS) addMember(DESIGN, ['byKey'], r.key, { seat: r.seat });
// One more language changes the draws of the shared generator, and Burndrik's seat (drawn, not pinned) would move from Murkaer to
// another name; it is pinned to the seat it already has, so every addition keeps its seat.
addMember(DESIGN, ['byKey'], 'burndrik', { seat: 'Murkaer' });
// The shared tree of each realm (the design binds trees by people, and elves, men, mycids and dark elves have none of their own).
for (const r of REALMS) addMember(DESIGN, ['focusTreeByKey'], r.key, r.focusTree);

// ---------------------------------------------------------------------------------------------------------------- write
let changed = 0;
for (const [rel, f] of files) {
  flush(rel);
  const before = readFileSync(path.join(ROOT, rel), 'utf8');
  if (before === f.text) continue;
  if (rel.endsWith('.json')) JSON.parse(f.text);
  changed++;
  console.log(`${rel}: ${f.log.length} edits${f.log.length <= 6 ? ` (${f.log.join('; ')})` : ''}`);
  if (apply) writeFileSync(path.join(ROOT, rel), f.text);
}
console.log(changed ? (apply ? `wrote ${changed} files` : `${changed} files would change (dry run; --apply writes)`) : 'already applied');
