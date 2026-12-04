// K79 and K86 (owner, 5 November 2026): the realms whose people changed. Goldoroth is the realm of men of a king of the First Men whom
// dark magic took (K79); Portogalor becomes orcs, Orewele dwarf goblins, Kamu Lamo goblins and Kea small folk (K86). K126 (13 November
// 2026) leaves the place of Goldoroth's orc clans to the lead: they are the dark king's subject war-clans and keep their moot under him
// (proposed). The canon-art audit found that neither decision had reached the roster (docs/plans/canon_art_audit/findings.md 4.2, 10).
//
//   node tools/migrations/k79_k86_peoples.mjs [--apply]
//
// It sets the realms' people, culture, language, faith and text in the roster, moves them between the cultures' country lists, rewrites
// the courts (characters, pre-built heirs), the regional histories (roots, founding, dynasties, today; Goldoroth's new proposed sign), the
// Chronicle paragraphs and plate subject that called Goldoroth an orc kingdom, one loading tip, and the vault lines that record the
// decisions. Every edit is text-preserving (json_edit.mjs): only the named values change, the files keep their layout. Every edit checks
// the value it replaces, so a second run reports "already applied" and changes nothing. Without --apply it is a dry run.
// Character ids stay as they were, so mechanics, focus trees and events that recruit them keep working. New names come from the
// repository's name generator (modules/names.mjs resolveName) for the realm's new culture.
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseJsonPositions, applyEdits } from './json_edit.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const W = 'tools/content/data/world';
const apply = process.argv.includes('--apply');

// ---------------------------------------------------------------------------------------------------------------------------------
// Text-preserving JSON helpers.
const seg = (node, step) => {
  if (typeof step === 'number') return node.items[step];
  if (typeof step === 'string') { const m = node.members.find((x) => x.key.value === step); if (!m) throw new Error(`no member ${step}`); return m.value; }
  // { k: value }: the element of an array whose member k equals value
  const [[k, v]] = Object.entries(step);
  const it = node.items.find((x) => x.type === 'object' && x.members.some((m) => m.key.value === k && m.value.value === v));
  if (!it) throw new Error(`no element with ${k} = ${v}`);
  return it;
};
const nodeAt = (tree, p) => p.reduce(seg, tree);
const valueOf = (text, node) => JSON.parse(text.slice(node.start, node.end));
const lineIndent = (text, at) => { const s = text.lastIndexOf('\n', at - 1) + 1; return /^[ \t]*/.exec(text.slice(s))[0]; };
const unitOf = (text) => /\n( +)"/.exec(text)?.[1].length ?? 2;
const serialise = (text, at, v) => JSON.stringify(v, null, unitOf(text)).split('\n').map((l, i) => (i ? lineIndent(text, at) + l : l)).join('\n');

const files = new Map();
const load = (rel) => files.get(rel) ?? files.set(rel, { text: readFileSync(path.join(ROOT, rel), 'utf8'), edits: [], log: [] }).get(rel);
// set(rel, path, value[, expectOld]): replace one value; a value already equal is skipped.
function set(rel, p, v) {
  const f = load(rel), tree = parseJsonPositions(f.text), n = nodeAt(tree, p), old = valueOf(f.text, n);
  if (JSON.stringify(old) === JSON.stringify(v)) return;
  f.edits.push({ start: n.start, end: n.end, text: serialise(f.text, n.start, v) });
  f.log.push(p.map((s) => (typeof s === 'object' ? JSON.stringify(s) : s)).join('.'));
}
// merge(rel, path, obj): set each member of obj on the object at path (members must exist).
const merge = (rel, p, obj) => { for (const [k, v] of Object.entries(obj)) set(rel, [...p, k], v); };
// addMember(rel, path, key, value): add a member to the end of the object at path unless it is there.
function addMember(rel, p, key, v) {
  const f = load(rel), n = nodeAt(parseJsonPositions(f.text), p);
  if (n.members.some((m) => m.key.value === key)) return;
  const last = n.members.at(-1), ind = lineIndent(f.text, last.start);
  f.edits.push({ start: last.end, end: last.end, text: `,\n${ind}${JSON.stringify(key)}: ${serialise(f.text, last.start, v)}` });
  f.log.push(`+${key}`);
}
// list(rel, path, add, remove): add and remove strings of a string array (whole array rewritten in place).
function list(rel, p, add = [], remove = []) {
  const f = load(rel), cur = valueOf(f.text, nodeAt(parseJsonPositions(f.text), p));
  const next = [...cur.filter((x) => !remove.includes(x)), ...add.filter((x) => !cur.includes(x))];
  set(rel, p, next);
}
// Plain text: replace one exact passage (Markdown and JSON string passages alike); a passage already replaced is skipped.
function text(rel, from, to) {
  const f = load(rel);
  if (f.text.includes(to)) return;
  const i = f.text.indexOf(from);
  if (i < 0) throw new Error(`${rel}: passage not found: ${from.slice(0, 80)}`);
  if (f.text.indexOf(from, i + 1) >= 0) throw new Error(`${rel}: passage not unique: ${from.slice(0, 80)}`);
  f.edits.push({ start: i, end: i + from.length, text: to });
  f.log.push(`text ${from.slice(0, 40)}`);
}

// ---------------------------------------------------------------------------------------------------------------------------------
// The roster.
const R = `${W}/roster.json`, realm = (tag) => ['realms', { tag }];
const FAITH = {
  hearth_iron: { id: 'hearth_iron', name: 'Hearth-Iron', pantheon: 'twelve', follows: 'the twelve New Gods, favouring Irumas, with the lesser god Dolker' },
  tide_skull: { id: 'tide_skull', name: 'The Salt Tithe', pantheon: 'own', follows: 'its own faith, outside the twelve' },
  road_due: { id: 'road_due', name: "The Boss's Due", pantheon: 'own', follows: 'its own faith, outside the twelve' },
  warren_luck: { id: 'warren_luck', name: 'The Warren Luck', pantheon: 'own', follows: 'its own faith, outside the twelve' },
  hearth_table: { id: 'hearth_table', name: 'The Table and the Furrow', pantheon: 'twelve', follows: 'the twelve New Gods, favouring Lumae and Aurlan and Vaelei' },
};
merge(R, realm('GOL'), {
  endonym: null, people: 'men', peoples: { men: 0.78, orcs: 0.18, goblins: 0.04 }, culture: 'dondor_brutes', cultureSecondary: 'volcano_clans',
  language: 'dondric', faith: FAITH.hearth_iron, calendar: 'twelve',
  governmentNote: 'A kingdom of men under the dark king, a First Man whom dark magic took and who has reigned ever since; the orc clans of the Fire-Mountain keep their moot and their Warking under him, and the Iron Yoke binds the tributary holds.',
  storyRole: 'The realm of men of the Dark Lands under its undying dark king; its siege forges cast bombards with powder bought from Burnikit, and it wants the whole region.',
  heraldry: 'dondor_brutes',
});
merge(R, realm('POT'), {
  people: 'orcs', peoples: { orcs: 1 }, culture: 'sea_orcs', language: 'orcish', faith: FAITH.tide_skull, calendar: 'season_count', politicalForm: 'hold',
  governmentNote: 'A keel-hall of sea orcs under a Keel-Chief raised by the raid-captains from the Krumak family.',
  capital: { name: 'Fellodor', siteId: null, why: 'The raiders\' strand, where the first keel-hall still roofs the chief\'s hall.' },
  storyRole: 'Keel-hall raiders of the Long Dark: sea orcs who seal the Frozen Sea in the Long Light and raid its coast over the ice in the Long Dark.',
  heraldry: 'sea_orcs',
});
merge(R, realm('ORW'), {
  people: 'dwarf_goblins', peoples: { dwarf_goblins: 0.97, dwarves: 0.03 }, culture: 'road_warrens', language: 'pack_tongue', faith: FAITH.road_due,
  governmentNote: 'A boss-warren that digs the Falling Fire iron, with a dwarf factor-house at its gate.',
  capital: { name: 'Guerlon', siteId: null, why: 'The warren at the mouth of the richest mines.' },
  storyRole: 'The iron of the far north, dug from the Falling Fire by a dwarf-goblin warren and sold to the western dwarves; Melkgard and Coldor bid for its mines.',
  heraldry: 'people:dwarf_goblins',
});
merge(R, realm('KAM'), {
  people: 'goblins', peoples: { goblins: 1 }, culture: 'goblin_warrens', language: 'goblin', faith: FAITH.warren_luck,
  governmentNote: 'Goblin elders of the tally-caves.',
  capital: { name: 'Bukonyo', siteId: null, why: 'The warren above the tally-caves.' },
  storyRole: 'The goblin warrens of the deep isle, keepers of the oldest tally-caves of the south, where the tally-keepers of every island learn the oldest names.',
  heraldry: 'goblin_warrens',
});
merge(R, realm('KEA'), {
  people: 'small_folk', peoples: { small_folk: 1 }, culture: 'hearth_folk', language: 'hearthspeech', faith: FAITH.hearth_table,
  governmentNote: 'A terrace council of small-folk households.',
  capital: { name: 'Tuwang', siteId: null, why: 'The terrace town round the cisterns.' },
  storyRole: 'The rice isles of the small folk: a terrace council that shares its water by law and sends rice to any island in a bad year.',
  heraldry: 'people:small_folk',
});

// The cultures' country lists.
const C = `${W}/cultures.json`, cl = (id, k) => ['cultures', id, k];
list(C, cl('volcano_clans', 'countries'), [], ['Goldoroth']);
list(C, cl('dondor_brutes', 'countries'), ['Goldoroth']);
list(C, cl('volcano_clans', 'secondary_countries'), ['Goldoroth']);
list(C, cl('ice_clans', 'countries'), [], ['Portogalor', 'Orewele']);
list(C, cl('sea_orcs', 'countries'), ['Portogalor']);
list(C, cl('road_warrens', 'countries'), ['Orewele']);
list(C, cl('southern_islanders', 'countries'), [], ['Kamu Lamo', 'Kea']);
list(C, cl('goblin_warrens', 'countries'), ['Kamu Lamo']);
list(C, cl('hearth_folk', 'countries'), ['Kea']);

// ---------------------------------------------------------------------------------------------------------------------------------
// The courts. person(id, fields): the named members of a court member keep everything else (id, slot, traits, skills, born).
const courtFile = { GOL: 'dark_lands', POT: 'cold_lands', ORW: 'cold_lands', KAM: 'islands_of_the_south', KEA: 'islands_of_the_south' };
const court = (tag) => `${W}/characters/${courtFile[tag]}.json`;
function member(tag, id, fields) {
  const rel = court(tag), f = load(rel), tree = parseJsonPositions(f.text), c = nodeAt(tree, [{ tag }]);
  if (id === 'ruler') return merge(rel, [{ tag }, 'ruler'], fields);
  for (const role of ['advisors', 'commanders', 'figures']) {
    const arr = c.members.find((m) => m.key.value === role)?.value;
    if (arr?.items.some((x) => x.members.some((m) => m.key.value === 'id' && m.value.value === id))) return merge(rel, [{ tag }, role, { id }], fields);
  }
  throw new Error(`${tag}: no member ${id}`);
}

// Goldoroth: the dark king's court of men. The mechanic's moot chiefs (Bredo, Sungor, Bord, Britag, Snikkit, Rask; mech_dark) stay the
// orc and goblin chiefs of the clans under him.
member('GOL', 'ruler', {
  name: 'The Dark King', given: null, house: 'of the First Men, the last of his line', title: { native: 'Ark', english: 'King of Goldoroth' }, people: 'men',
  traits: ['zin_trait_taken_king', 'zin_trait_war_party'],
  bio: 'Long ago the Dark Lands were ruled by men, and their king was one of the First Men. Dark magic took him, and he has been king of Goldoroth ever since: he does not age, he is seldom seen outside the forge-city of Cocanoor, and nobody alive remembers another king. His men hold the Goldoroth arm; the orc clans of the Fire-Mountain keep their moot and their Warking under him, and the tributary holds pay him the Iron Yoke. He wants the whole of the Dark Lands, which he has not quite the strength to take. His siege forges cast bombards with powder bought from Burnikit, and the envoys of the Southern Dominion are received at his court and sent home with gifts.',
  portrait: {
    // K136 (owner, 14 November 2026): he does not look human; he is large and menacing, in a dark knight's armour.
    appearance: 'Nothing of the man he was shows: a huge, menacing figure taller than any man, sealed in black armour with no face to be seen, only a dim light behind the slits of the closed helm.',
    dress: 'A dark knight\'s full plate of blackened iron, heavy and scarred, the three-pointed crown with its pale stone set on the helm, and a long black mantle.',
    colours: 'Basalt black (#2a2a2e), lava red (#a83a26), ash grey (#7a7a74).',
  },
  canon: 'P', formerName: 'Warking Gorduth of Cocanoor (characters spec; an orc Warking before K79)',
});
set(court('GOL'), [{ tag: 'GOL' }, 'ruler', 'born'], null);
merge(court('GOL'), [{ tag: 'GOL' }, 'heir'], {
  note: 'No heir: the dark king does not die. The Great Moot of the orc clans may still name its own Warking (zin_goldoroth.2).',
  succession: 'One king has reigned since the realm was young; Goldoroth has never needed a law of succession.',
});
member('GOL', 'zin_goldoroth_tithe', { name: 'Gulak the Iron-Reckoner', given: 'Gulak', people: 'men', role: 'Weighs the iron the tributary holds pay each year at Cocanoor and enters their new chiefs\' names in the king\'s roll.', portrait: 'A one-eyed man in a black wool coat with an iron balance and a tally-chain.' });
member('GOL', 'zin_goldoroth_gifts', { name: 'Urdag Gift-Bearer, Bearer of the King\'s Gifts', given: 'Urdag', office: 'Bearer of the King\'s Gifts', people: 'men', role: 'Carries the king\'s gifts and threats to the free holds, usually in the same sack.', portrait: 'A sly, travel-worn man with a laden pack and a bone-handled knife.' });
member('GOL', 'zin_goldoroth_kargash', { name: 'Dagok of the Bombards', given: 'Dagok', people: 'men', role: 'Commands the bombards that broke Dondor\'s southern stockades in his grandfather\'s day and wants to see them break something new.', portrait: 'A soot-blackened man beside a bronze bombard, a match-cord in his fist.' });
member('GOL', 'zin_goldoroth_skarash', { name: 'Grimok, Fire-Reader of Cocanoor', given: 'Grimok', office: 'Fire-Reader of Cocanoor', people: 'men', role: 'A heat-reader of Cocanoor\'s forges who reads the heat in forge and mountain and is courted by the Southern Dominion\'s envoys.', portrait: 'A lean man with burn-scarred hands and a coal-red stone on a thong.', recruit: 'Not recruited at the start: a rival of Bredo at the king\'s court, reached by the Volgan envoy events.' });

// Portogalor: sea orcs.
member('POT', 'ruler', {
  name: 'Keel-Chief Sungduth Krumak', given: 'Sungduth', house: 'the Krumak keel-chiefs of Fellodor', title: { native: null, english: 'Keel-Chief of Fellodor' }, people: 'orcs',
  bio: 'The raid-captains raised Sungduth Krumak on the keel of the first hall in 4A 1735, because he had led the longest raid over the ice of any captain living and brought every sledge home. He sells hides, ivory and seal-fat along the Frozen Sea coast in the Long Light and takes the same coast\'s grain over the ice in the Long Dark, and Melkgard has never decided whether to trade with him or burn him out.',
  portrait: {
    appearance: 'A broad, heavy-shouldered sea orc with frost-cracked grey-green skin, a split lower tusk and small pale eyes.',
    dress: 'A white bearskin mantle over salt-stained seal-leather, an ivory clasp at the throat and a short hooked axe.',
    colours: 'Salt teal (#3a5a62), ice grey (#8a8a82), bone (#a8a090).',
  },
});
merge(court('POT'), [{ tag: 'POT' }, 'heir'], {
  note: 'No heir: the raid-captains will raise one of the Krumak, and the chief\'s son Dreskuk is spoken of.',
  succession: 'The raid-captains raise the Keel-Chief from the Krumak family on the keel of the first hall.',
});
member('POT', 'zin_portogalor_aldor', { name: 'Zuggor Zhagak, Factor of the Frozen Sea Trade', given: 'Zuggor', people: 'orcs', role: 'Takes the Long Light\'s hides and ivory along the coast to Minnolomak and Fandhavn, comes back with grain, and knows which harbours will deal with orcs.', portrait: 'A thick-necked orc in sealskin with a bundle of tally-sticks.' });
member('POT', 'zin_portogalor_haldan', { name: 'Ghorgor the Bear-Hunter', given: 'Ghorgor', people: 'orcs', role: 'Leads the chief\'s bear-hunt each poor seal year and the raid over the ice each Long Dark; the coast has no other muster.', portrait: 'A huge orc in a white bearskin with a boar-spear.' });
member('POT', 'zin_portogalor_bran', { name: 'Old Dul', given: 'Dul', people: 'orcs', role: 'Remembers every song of Dreskug Krumak\'s fleet and sings them on the keel of the first hall before each raid of the Long Dark.', portrait: 'A shrunken old orc with a drum of seal-hide.' });
member('POT', 'zin_portogalor_brandur', { name: 'Dreskuk Krumak, Captain of the Sealing Boats', given: 'Dreskuk', office: 'Captain of the Sealing Boats', people: 'orcs', role: 'The chief\'s son, who takes the sealing boats onto the ice each Long Light and keeps watch on the cold sea, though no boat of Fellodor may carry raiders.', portrait: 'A young sea orc in white furs at a boat\'s prow.' });
member('POT', 'zin_portogalor_branak', { name: 'Britesk of the Massif', given: 'Britesk', people: 'orcs', role: 'Keeps the watch on the Olsuaon Massif above the harbour and leads the sledges over the ice when the raid goes out.', portrait: 'A frost-scarred orc with a signal horn.' });

// Orewele: dwarf goblins.
member('ORW', 'ruler', {
  name: 'Boss Knurik Snokar', given: 'Knurik', house: 'the Snokar bosses of Guerlon', title: { native: 'Gak', english: 'Boss of Guerlon' }, people: 'dwarf_goblins',
  bio: 'The diggers of the Guerlon warren made Knurik boss in 4A 1738, and the dwarf factor let it be known that he was acceptable, which is the order in which the warren prefers to tell it. He keeps both crowns at arm\'s length and the dwarves close, sells the far north\'s iron west by the cartload and still owes the factor-house for the pumps that saved the deep shaft in 4A 1677. He is a hard, plain boss who trusts nothing he cannot weigh.',
  portrait: {
    appearance: 'A short, thick-set dwarf goblin with a broad flat nose, a heavy brow and grey stubble on his jaw.',
    dress: 'A leather coat over a mail shirt cut down to his size and a chain of iron links with a dwarf-cut charter seal.',
    colours: 'Pack brown (#5a4a3a), moss green (#7a8a4a), brass (#c0a060).',
  },
});
merge(court('ORW'), [{ tag: 'ORW' }, 'heir'], {
  note: 'No heir: the warren will choose from the Snokar family, with the factor\'s leave.',
  succession: 'The warren chooses the boss from the Snokar family, and the dwarf factor must accept the choice.',
});
member('ORW', 'zin_orewele_aldor', { name: 'Skornik Knurust, Master of the Shafts', given: 'Skornik', people: 'dwarf_goblins', role: 'Runs the shafts and the ore-carts to the dwarves\' gate under the Herlitz range and has gone down the deep shaft more often than anyone in the warren.', portrait: 'A wiry dwarf goblin in a miner\'s hood with a lamp.' });
member('ORW', 'zin_orewele_zorvald', { name: 'Vurm of the Lowland', given: 'Vurm', people: 'dwarf_goblins', portrait: 'A heavy dwarf goblin with a miner\'s pick worn as a weapon.' });
member('ORW', 'zin_orewele_ketrim', { name: 'Gurtust Snokar, Warden of the Mines', given: 'Gurtust', people: 'dwarf_goblins', role: 'The boss\'s nephew, who has drawn up how he would hold the mine-heads against anyone who came for the iron.', portrait: 'A young dwarf goblin in mail with a lantern and a hammer.' });
member('ORW', 'zin_orewele_alddok', { name: 'Snumak of Guerlon', given: 'Snumak', people: 'dwarf_goblins', role: 'Moves the ore-carts west in summer and would move the warren\'s levy, if it were ever called, in any season.', portrait: 'A sturdy dwarf goblin carter in a leather coat with a whip.' });

// Kamu Lamo: goblins, keepers of the tally-caves.
member('KAM', 'ruler', {
  name: 'Elder Zitix Blikkit', given: 'Zitix', people: 'goblins',
  bio: 'The keepers of the tally-caves chose Zitix Blikkit as elder, and he keeps the oldest tally of the south, where the islanders have counted their dead as waves on the cave walls since before any Aenoran sailor saw the arcs. Every island sends its tally-keepers to his caves to learn the oldest names, and he teaches them himself in the deepest cave, which the islanders say is cold because of the names of the Fever Years. The men who come to learn find a goblin waiting for them in the dark with a lamp. He has never let a foreigner read the oldest tally, and has never been asked by one.',
  portrait: {
    appearance: 'A bent, thin old goblin with long ears, a pale, lumpy hide and wave-marks scratched across his brow.',
    dress: 'A cave-keeper\'s dark wrap, a lamp of bound reeds and a tally-cord wound round his wrist.',
    colours: 'Moss green (#5a6a3a), cave dark (#3a3a2a), lamp yellow (#c8b868).',
  },
});
member('KAM', 'zin_kamu_lamo_school', { name: 'Dwibit Plickit, Teacher of the Tally-Keepers', given: 'Dwibit', people: 'goblins', portrait: 'A patient goblin pointing to waves cut in a cave wall.' });
member('KAM', 'zin_kamu_lamo_birds', { name: 'Pip of Kamu Hawin', given: 'Pip', people: 'goblins', portrait: 'A wiry goblin climber with an egg-basket on a rope.' });
member('KAM', 'zin_kamu_lamo_caves', { name: 'Rikik of the Deep Cave', given: 'Rikik', people: 'goblins', portrait: 'A silent goblin holding a reed lamp in a cave mouth.' });
member('KAM', 'zin_kamu_lamo_canoes', { name: 'Blikix of the Deep Isle', given: 'Blikix', people: 'goblins', portrait: 'A young goblin paddler with a passenger in a canoe.' });
member('KAM', 'zin_kamu_lamo_cliffs', { name: 'Nubik of the Cliffs', given: 'Nubik', people: 'goblins', role: 'Keeps the cliff paths to the tally-caves, which one goblin with a spear could hold against many.', portrait: 'A wiry goblin on a narrow cliff path with a spear.' });

// Kea: small folk of the rice terraces.
member('KEA', 'ruler', {
  name: 'Water-Keeper Noppan Buppip', given: 'Noppan', people: 'small_folk',
  bio: 'The heads of the terrace households of Kea, Agla and the Rice Islands chose Noppan Buppip as Water-Keeper for this dry season, as they choose one each year, and he shares the water of the cisterns of Tuwang by council rather than by war. The rice of the Rice Islands feeds every island that has a bad harvest, as the council has promised since the Fever Years, and Noppan keeps a store for that purpose that he will not let anyone touch. His own island paid Agla in rice after the cistern quarrel of 4A 1480, and Agla has never let Kea forget it.',
  portrait: {
    appearance: 'A small, round-faced, bare-footed householder with curly greying hair and sun-creased eyes.',
    dress: 'A rice-farmer\'s wrap kilted to the knee, a cistern-keeper\'s carved water-gauge and a broad straw hat.',
    colours: 'Terrace green (#4f7a3a), straw (#e3c77a), clay brown (#8a5a33).',
  },
  note: 'Owner decision K86 (5 November 2026): Kea is a realm of the small folk. The earlier Water-Keeper Anan nau Kea of the histories is renamed in the small folk\'s own tongue.',
});
member('KEA', 'zin_kea_cisterns', { name: 'Luppard Tibbum, Keeper of the Cisterns', given: 'Luppard', people: 'small_folk', role: 'Keeps the cisterns of Tuwang that the terrace households dug in the Year of the Dry Wind, and measures every jar drawn from them.', portrait: 'A thin, bare-footed householder with a water-jar and a measuring stick.' });
member('KEA', 'zin_kea_agla', { name: 'Pomard of Agla', given: 'Pomard', people: 'small_folk', portrait: 'A sharp-tongued small householder with a rice-sack.' });
member('KEA', 'zin_kea_rice', { name: 'Gubbard of the Rice Ships', given: 'Gubbard', people: 'small_folk', portrait: 'A stout little householder on a laden rice-boat.' });
member('KEA', 'zin_kea_boats', { name: 'Wobbip of the Rice Islands', given: 'Wobbip', people: 'small_folk', portrait: 'A young small-folk sailor on a broad, heavily laden boat.' });
member('KEA', 'zin_kea_terraces', { name: 'Hubbard of the Terraces', given: 'Hubbard', people: 'small_folk', role: 'Leads the terrace households when there is a wall to build or a cistern to dig, and would lead them if there were a wall to defend.', portrait: 'A muddy young householder with a digging-stick.' });

// The pre-built heirs.
const H = `${W}/heirs.json`;
merge(H, ['heirs', 'portogalor'], { name: 'Sungok Krumak', given: 'Sungok', house: 'the Krumak keel-chiefs of Fellodor', people: 'orcs', role: 'Sungduth\'s younger son, who keeps the hall while his brother Dreskuk keeps the boats; the raid-captains will choose between them, and the hall knows which of them stayed home.', succession: 'The raid-captains raise the Keel-Chief from the Krumak family on the keel of the first hall.', portrait: 'A young sea orc in sealskin and wool with a hall-keeper\'s staff.' });
merge(H, ['heirs', 'orewele'], { name: 'Knurar Snokar', given: 'Knurar', house: 'the Snokar bosses of Guerlon', people: 'dwarf_goblins', role: 'Knurik\'s son, sent down the dwarf factor\'s shafts for three seasons so that the factor would know his face when the warren chooses.', succession: 'The warren chooses the boss from the Snokar family, and the dwarf factor must accept the choice.', portrait: 'A soot-streaked young dwarf goblin in a leather hood with a lamp on a chain.' });
merge(H, ['heirs', 'kamu_lamo'], { name: 'Nub Zitip', given: 'Nub', people: 'goblins', role: 'The first of the keepers of the tally-caves, who knows the deep cave better than anyone alive and goes into it alone.', portrait: 'A grey-eared old goblin cave-keeper with a lamp and cord tallies.' });
merge(H, ['heirs', 'kea'], { name: 'Bolmip Stubbel', given: 'Bolmip', people: 'small_folk', role: 'Keeps the highest rice terraces of Kea and their cisterns, and the terrace council would rather trust its water to him than to anyone else.', portrait: 'A small rice farmer with a cistern-key and a rain cape of palm leaves.' });

// The dark king's trait.
addMember(`${W}/character_traits.json`, ['traits'], 'zin_trait_taken_king', { name: 'Taken by the Dark', kind: 'leader', modifier: { stability_factor: 0.05, drift_defence_factor: 0.15 }, source: 'K79: dark magic took Goldoroth\'s king, one of the First Men, and he has reigned ever since (vault 07 - History/Roots of the Dark Lands.md, established); the values are proposed' });

// ---------------------------------------------------------------------------------------------------------------------------------
// The regional histories.
const hist = (region, name) => [`${W}/history/${region}.json`, ['countries', { name }]];
{
  const [f, p] = hist('dark_lands', 'Goldoroth');
  merge(f, p, {
    founding: { year: 0, date: 'the First Age', story: 'Long ago the Dark Lands were ruled by men, and their king was one of the First Men. Dark magic took him, and he has been king of Goldoroth ever since; the realm has never had another king, and the charts of every age write the same name over the Goldoroth arm.' },
    roots: { story: 'Goldoroth\'s men say that the Dark Lands were theirs before any orc came down from the iron hills, and that their king is the reason. He was one of the First Men, the king of the men of the Dark Lands, and dark magic took him; he did not die, and he has reigned in Cocanoor ever since. Where the magic came from and what he gave for it, Goldoroth does not say, and a man who asks in Cocanoor is not asked to dinner again. From the taking come the realm\'s customs: the king\'s name is never spoken, so he is only the King; no law of succession was ever written, because none was ever needed; and every lord of the arm holds his land from the king\'s own hand, as his forefathers did from the same hand. The orc clans came into the volcano country from 4A 1100 and found it already under his rule. They keep their own moot and their ring under him, acclaim their own Warking to lead the war-clans, and pay the Iron Yoke\'s tribute to Cocanoor; the Fire-Speakers say the mountain and the King are the two masters that never left them. In 4A 1748 the court is divided between those who would take the whole Dark Lands and those who would march with the King\'s old acquaintance in the south.', canon: 'established' },
    sign: { device: 'The Taken Crown: a black three-pointed crown of the First Men with a pale stone at its brow, on an ash-grey field with a fire-red hem.', origin: 'The crown is the one the King wore when dark magic took him, a plain crown of the First Men in three points with a pale stone at the brow. It turned black that night and has never been polished since; the lords of the arm sew it in black on the grey of the mountain\'s ash, hemmed in the red of its fire.', meaning: 'One king, always: the banner promises the lords of the arm that the hand that gave their forefathers their land still holds it, and warns every rival that Goldoroth\'s king has outlasted them all.', canon: 'established' },
    // K136 (owner, 14 November 2026): the rewritten roots and sign are accepted, so both are established.
    dynasties: [{ name: 'The Dark King', from: 0, date: 'the First Age', notable: 'One king of the First Men, taken by dark magic, who has reigned since the realm was young; his name is not spoken in Goldoroth. Under him the orc clans of the Fire-Mountain acclaim their own Warking at the moot, and Warking Skarag of the Krumgul was the first, in 4A 1452.' }],
    capitalReason: 'Cocanoor is the forge-city cut into black stone at the foot of the Fire-Mountain, where the volcano\'s heat and the iron of the arm meet; the King has held it since the realm was young, and the orc clans who hold the mountain holy came to it as his subjects.',
    today: 'The dark king rules some half a million souls, men for the most part with orc clans, goblin quarters and a few trolls, from the forge-city below the Fire-Mountain. Goldoroth wants the whole Dark Lands and has not quite the strength to take them; its siege forges cast bombards with Burnikit\'s powder, its tribute holds pay in iron, and Volgan\'s envoys are received at court.',
  });
  set(f, [...p, 'events', { name: 'The Moving of the Clans' }, 'summary'], 'Orc clans began moving from the iron hills into the volcano country of the dark king and the warm slopes of the Fire-Mountain, a migration that lasted three centuries.');
  set(f, [...p, 'events', { name: 'The Acclamation at Sungodor' }, 'summary'], 'Skarag of the Krumgul was acclaimed the first Warking of the clans under the King, and the wars with Dondor began within the year.');
  set(f, [...p, 'events', { name: 'The Iron Yoke' }, 'summary'], 'The King made the gate-hold of the Dark Gate a tributary paying Cocanoor in iron, the first hold under the Iron Yoke.');
  set(f, [...p, 'events', { name: 'The Reed Drowning' }, 'summary'], 'A Goldoroth host sent to bring Dreson under the Yoke was led into the fens by the reed-council\'s guides and drowned; the King\'s hosts have not marched into the fens since.');
  set(f, [...p, 'divergence', { id: 'gol_one_dark' }], { id: 'gol_one_dark', what: 'Goldoroth breaks the Hearth-Iron and the Free Moot and unites the Dark Lands under the dark king.', consequence: 'One king holds both arms of the Dark Lands and the straits on either side, and every crown of the North and the Middle Lands has a new great power on its doorstep.' });
  set(f, [...p, 'divergence', { id: 'gol_sworn_volgan' }, 'what'], 'The dark king swears to Volgan when he marches north.');
  set(f, [...p, 'divergence', { id: 'gol_broken' }, 'consequence'], 'The King\'s hosts are scattered, the orc clans fall back into four blocs fighting in the ring, and the free holds go back to answering to nobody.');
  set(f, [...p, 'divergence', { id: 'gol_dardan_vow' }], { id: 'gol_dardan_vow', what: 'The Fire-Speakers proclaim the vow of the Long Walk and the moot forbids the clans to march for a southern master.', consequence: 'Goldoroth\'s orcs refuse Volgan whatever he offers, and the King must choose between his clans and his old acquaintance in the south.' });
}
{
  const [f, p] = hist('cold_lands', 'Portogalor');
  merge(f, p, {
    founding: { year: 4218, date: '3A 410', story: 'The last fleet of the sea-orc raiders of the north coast broke on Melkgard\'s forts in 3A 410, and its survivors, who could not go home and could not stay, settled the bare coast below the Olsuaon Massif. Their captain, Dreskug Krumak, dragged the last whole hulls up the beach at Fellodor, and his descendants have kept it as keel-chiefs of the coast.' },
    roots: { story: 'The sea orcs of Fellodor are proud of being the enemy. Their forebears were the orc raiders of the Frozen Ocean coast who burned the Ormolak valley for ages, a people whose songs begin at sea and say nothing of where the first ships were launched, only that something behind them in the far north was worse than any wind; a belief of Fandanar\'s fire-keepers holds that they fled the country of the dead, and the orcs neither confirm nor deny it. When the last great fleet broke on the forts of the Gulf of Minnolomak in 3A 410, its captain Dreskug Krumak took the survivors along the bare coast below the Olsuaon Massif, dragged the last whole hulls up the beach and turned them keel-up to make halls, so that no orc of the fleet could put to sea and go back to whatever they had fled. From the upturned hulls come the customs of the keel-halls: a chief\'s hall is always roofed with a ship\'s keel, a worn-out hull is buried and never burned, a new chief spends his first night under the keel of the first hall, and no raid goes out by sea. The raids go out over the ice instead: when the Long Dark closes the Frozen Sea, the keel-halls take sledges across it to the coast they once burned from ships, and in the Long Light they seal the same coast and sell its harbours hides, ivory and seal-fat. In 4A 1748 Melkgard still calls them raiders, and the keel-chiefs take it as their due.', canon: 'established' },
    dynasties: [{ name: 'The Krumak keel-chiefs of Fellodor', from: 4218, date: '3A 410', notable: 'Descended from the raider-captain Dreskug Krumak; the raid-captains raise the Keel-Chief from the family on the keel of the first hall.' }],
    today: 'About fifty thousand sea orcs live on the north coast and the massif, sealing and selling hides, ivory and seal-fat on the Frozen Sea trade in the Long Light and raiding the same coast over the ice in the Long Dark.',
  });
  set(f, [...p, 'sign', 'meaning'], 'A people who came by sea and will never sail home: the black keel tells Melkgard that the raiders are still here, and that they come over the ice now.');
  set(f, [...p, 'events', { name: 'The Raiders Broken' }, 'summary'], 'Dreskug Krumak\'s fleet broke on the forts of the Gulf of Minnolomak and its sea-orc survivors settled the north coast.');
  set(f, [...p, 'events', { name: 'The Keel-Halls' }, 'summary'], 'Dreskug Krumak\'s survivors dragged their last hulls up the beach below the Olsuaon Massif and turned them keel-up as halls, so that no orc of the broken fleet could sail home again.');
  set(f, [...p, 'events', { name: 'The Frozen Sea Trade' }, 'summary'], 'The keel-halls opened a summer trade along the Frozen Sea coast to Minnolomak and Fandhavn, selling hides and ivory for grain in the Long Light and raiding the same coast over the ice in the Long Dark.');
  set(f, [...p, 'rivalries', { with: 'Melkgard' }, 'nature'], 'Old enemies who trade in the Long Light; the march still calls the keel-halls raiders, and in the Long Dark it is right.');
}
{
  const [f, p] = hist('cold_lands', 'Orewele');
  merge(f, p, {
    founding: { year: 6370, date: '4A 1302', story: 'Dwarf goblins had dug bog-iron in the Orewell lowland since the Second Age, but the warren became a realm when the dwarves of the western holds sent factors north and, in 4A 1302, chartered a factor-house at Guerlon to buy the lowland\'s rock-ore by the cartload. The warren\'s boss, Snokak Snokar, signed the charter at the dwarves\' gate under the Herlitz range and came home a lord.' },
    roots: { story: 'The Orewell lowland has iron because, in the warren\'s telling, the sky gave it. In a Long Dark that the songs call the Night of the Falling Fire, a burning stone came down over the far north-west, lit the snow from the giants\' heights to the coast and struck the lowland, where the bog round the Orewell Water has run red ever since. The warren\'s founders were dwarf goblins of the Herlitz hills who followed the light to its fall and found black iron in the bog that took an edge no bronze could match, and they dug in to stay when every other band kept moving. The giants of the heights call the lowland the place where the sky broke, and the Frost-Kings take their toll there in iron and never in meat. From the Falling Fire come Orewele\'s customs: the bog-iron is the sky\'s and is dug only with thanks spoken at the shaft-head, the first bloom of every smelting is laid back in the bog, and no Orewele smith forges a weapon for a crown that has not first paid for the ore. The dwarves of Brundahrim, who know iron better than anyone, chartered their factor-house at Guerlon in 4A 1302 because Orewell ore smelts truer than anything else they could buy in the north, and the dwarves\' refusal to say how their pumps worked in 4A 1677 is matched in 4A 1748 by the warren\'s refusal to say where the deepest red water rises.', canon: 'established' },
    dynasties: [{ name: 'The Snokar bosses of Guerlon', from: 6370, date: '4A 1302', notable: 'Descended from Snokak Snokar; the warren chooses the boss from the family, and the choice must be acceptable to the dwarf factor.' }],
    today: 'About sixty thousand dwarf goblins, with a small house of dwarf factors, dig the iron of the far north and sell it west. The boss keeps both crowns at arm\'s length and the dwarves close.',
  });
  set(f, [...p, 'sign', 'origin'], 'The Falling Fire is the burning stone that the warren says came down over the far north-west in the Long Dark long before Aen and left its iron in the Orewell bog. The diggers scratched its shape over every shaft-head as the mark of the sky\'s iron, and when Snokak Snokar signed the factor-house charter at the dwarves\' gate in 4A 1302 the dwarves stamped the same mark on every ingot of Orewell ore they bought; the warren sewed it in black and red on grey cloth for its banner that year.');
  set(f, [...p, 'events', { name: 'The Night of the Falling Fire' }, 'summary'], 'A burning stone fell over the far north-west in the Long Dark and struck the Orewell lowland; dwarf goblins who followed its light found black iron in the reddened bog and stayed to dig it.');
  set(f, [...p, 'events', { name: 'The Factor-House Charter' }, 'summary'], 'Brundahrim chartered a factor-house at Guerlon to buy Orewell ore, and the warren became a lordship on the dwarves\' silver.');
  set(f, [...p, 'events', { name: 'The Bid for Guerlon' }, 'summary'], 'Melkgard offered protection for half the iron; the warren chose Coldor\'s grain and the dwarves\' trade.');
  set(f, [...p, 'divergence', { id: 'orw_dwarf_hold' }, 'what'], 'The dwarf factors take the mines into their own keeping when the warren cannot pay its debts.');
  set(f, [...p, 'divergence', { id: 'orw_dwarf_hold' }, 'consequence'], 'The far north\'s iron becomes Brundahrim\'s, and both crowns find a dwarf gate where they expected a warren.');
  set(f, [...p, 'divergence', { id: 'orw_deep_red' }, 'what'], 'The warren opens the deepest red water, the source of the best sky-iron, to one buyer alone.');
}
{
  const [f, p] = hist('islands_of_the_south', 'Kamu Lamo');
  set(f, [...p, 'founding', 'story'], 'The deep isle has the oldest tally-caves of the south, where the islanders have counted their dead as waves on the cave walls since before any Aenoran sailor saw the arcs, and the goblin elders of the caves have ruled the island for as long as the tally has been kept. The other islands send their tally-keepers to Kamu Lamo to learn the oldest names.');
  set(f, [...p, 'roots', 'story'], 'The deep isle has the oldest tally-caves of the south, and the goblins who keep them say the caves were theirs before the first wave was counted. In their telling, their forebears lived in the caves above the shore long before the first Yonic canoes reached the arcs, and when the canoe-folk came ashore the goblins went in ahead of them, laid each a hand on the wall of the deepest cave and blew red ochre over it, so that the strangers would know whose cave it was. The canoe-folk counted their dead in the goblins\' caves by the goblins\' leave, and the hand-marks of the first goblins are still on the walls of the deepest cave, older than any wave of the tally; every wave carved since is carved below them. From the hand-marks come the island\'s customs: a tally-keeper, goblin or man, is made by laying a hand on the cave wall beside the first hands and blowing ochre over it; the caves are entered only at evening, so the elders live in the warren of Bukonyo above them and walk down every night; and the names of the dead are counted as waves on the walls and called at the Calling of Names. In the Fever Years of 2A 1211 the elders cut the names of the plague dead into the deepest cave, which the islanders say is cold because of how many names it holds. Since 4A 640 the caves have been the school of the Wave-Tally, where the tally-keepers of every island learn the oldest names from the goblins who keep them, and the other islands send their keepers to Kamu Lamo to lay their hands beside the first.');
  set(f, [...p, 'dynasties', 0, 'notable'], 'The island\'s goblin elders are the keepers of the tally-caves, chosen by the caves\' keepers from among themselves; Elder Zitix Blikkit keeps the caves in 4A 1748.');
  set(f, [...p, 'events', { name: 'The Hands in the Cave' }, 'summary'], 'The goblins of the deep isle blow red ochre over their hands on the wall of the deepest cave as the first canoe-folk come ashore, before the first wave of any tally is carved.');
  set(f, [...p, 'capitalReason'], 'Bukonyo, the little hill, is the warren above the tally-caves, because the elders who keep the caves must live where they can walk down to them every evening.');
  set(f, [...p, 'today'], 'Kamu Lamo in 4A 1748 is an island of some 40,000 goblins under the elders of the tally-caves, with the bird isle Kamu Hawin. It keeps the oldest tally of the south, teaches the tally-keepers of every island, and gathers eggs and guano for the terraces.');
}
{
  const [f, p] = hist('islands_of_the_south', 'Kea');
  set(f, [...p, 'founding', 'story'], 'The terraced isles of the south-western chain, Kea, Agla and the Rice Islands, have little water and grow rice on every slope that will hold it, and in a dry storm year the small-folk households of all three swore to share their water by council rather than by war. The terrace council has ruled them since, and the rice of the Rice Islands feeds every island that has a bad harvest.');
  set(f, [...p, 'roots', 'story'], 'The terraced isles of the south-western chain have little water and the oldest water law of the south. The small folk who farm them say that long before Aen their first households came to Kea, Agla and the Rice Islands in the canoes of the islanders, carrying a block of hard wood cut with two channels, a divider that splits one stream into two equal streams, and set it at the head of the first terrace so that the water would fall equally to every field below. Every terrace of the chain has had a divider since, and the households hold that a field that takes more than its share from the divider steals from the dead who cut the terraces. In the Year of the Dry Wind, 1A 960, the households of all three isles swore to share their water by council rather than by war and dug the cisterns of Tuwang, and the council chooses a Water-Keeper each dry season to hold the great divider of the cisterns. From the divider come the council\'s customs and its fame. After the Fever Years left the Great Isle\'s terraces untended, the council sent its rice to every island, and since 2A 1213 no island of the south lets another go hungry. When Agla accused Kea of taking more than its share of the cisterns in 4A 1480, the council sent the quarrel to the elders of the tally-caves, who ruled for Agla, and Kea paid in rice, as the divider\'s law demands.');
  set(f, [...p, 'dynasties', 0, 'notable'], 'The heads of the small-folk households of Kea, Agla and the Rice Islands sit as one council and choose a Water-Keeper each dry season; Water-Keeper Noppan Buppip holds the office in 4A 1748.');
  set(f, [...p, 'events', { name: 'The Water Oath' }, 'summary'], 'In the Year of the Dry Wind the small-folk households of Kea, Agla and the Rice Islands swear to share their water by council, and the cisterns of Tuwang are dug.');
  set(f, [...p, 'today'], 'Kea in 4A 1748 is a terrace council of some 120,000 small-folk rice-growers on Kea, Agla and the Rice Islands under Water-Keeper Noppan Buppip. It grows the rice of the south, shares its water by council, and sends rice to any island in a bad year.');
}

// ---------------------------------------------------------------------------------------------------------------------------------
// The Chronicle, the loading tip and the vault lines that called Goldoroth an orc kingdom (K79), and the vault notes of K86.
const CH = 'tools/content/data/chronicle/entries';
text(`${CH}/fourth_age.json`, '"subject": "orc war-banners over a Dark Lands hold"', '"subject": "the black crown banners of the dark king over the forge-city of Cocanoor"');
text(`${CH}/fourth_age.json`, 'About 4A 1450 orc warlords united the inner Dark Lands as Goldoroth, and its wars with the human kingdom of Dondor began. Goldoroth rules from Cocanoor and wants the whole region.', 'Goldoroth is the realm of men of a king of the First Men whom dark magic took long ago, and he has been its king ever since. About 4A 1450 the orc clans of the Fire-Mountain acclaimed their first Warking under him, and Goldoroth\'s wars with the human kingdom of Dondor began. Goldoroth rules from Cocanoor and wants the whole region.');
text(`${CH}/fourth_age.json`, 'Orc warlords united the inner Dark Lands as Goldoroth,', 'The orc clans of the Fire-Mountain acclaimed their first Warking under Goldoroth\'s dark king,');
text(`${CH}/lands.json`, 'Goldoroth, an orc kingdom, wants the whole region;', 'Goldoroth, the realm of men of an undying dark king, wants the whole region;');
text(`${CH}/peoples.json`, 'In the Dark Lands, Goldoroth, an orc kingdom, seeks to rule the whole region, and a dozen orc and goblin holds belong to nobody.', 'In the Dark Lands, the orc clans of the Fire-Mountain serve Goldoroth\'s dark king, and a dozen orc and goblin holds belong to nobody.');
text('tools/content/data/loading_tips.json', '"attribution": "Warking Gorduth of Cocanoor"', '"attribution": "Skarag of the Krumgul, first Warking of the Fire-Mountain clans"');

const V = 'docs/lore/vault';
text(`${V}/07 - History/Fourth Age Chronology.md`, '| c. 4A 1450 | Orc warlords unite the inner Dark Lands as **Goldoroth**. Its wars with the human kingdom of **Dondor** begin. |', '| c. 4A 1450 | The orc clans of the Fire-Mountain acclaim their first Warking under **Goldoroth**\'s dark king, a First Man whom dark magic took (K79); Goldoroth\'s wars with the human kingdom of **Dondor** begin. |');
text(`${V}/07 - History/The Campaign of 4A 1748.md`, '**Goldoroth**, an orc kingdom, wants the whole region;', '**Goldoroth**, the realm of men of a king of the First Men whom dark magic took (K79), wants the whole region;');
text(`${V}/07 - History/Roots of the Dark Lands.md`, '## Goldoroth: the Long Walk (superseded by K79)', '**Proposed (lead, under K126, 13 November 2026).** The orc clans of the Fire-Mountain are the King\'s subject war-clans: they came into the volcano country from 4A 1100 and found it under his rule, and they keep their moot, their ring and their own Warking under him and pay the Iron Yoke to Cocanoor. The King\'s name is never spoken in Goldoroth.\n\n**Sign (proposed): the Taken Crown**, a black three-pointed crown of the First Men with a pale stone at its brow, on ash grey with a fire-red hem: the crown he wore when dark magic took him, black since that night.\n\n## Goldoroth: the Long Walk (superseded by K79)');
text(`${V}/07 - History/Roots of the Cold Lands.md`, '- **Orewele (proposed).**', '- **Portogalor\'s people (owner, K86):** sea orcs, keel-hall raiders of the Long Dark who raid over the ice and never by sea; the founder is Dreskug Krumak (proposed).\n- **Orewele (proposed).**');
text(`${V}/07 - History/Roots of the Cold Lands.md`, '**Sign:** the Falling Fire.', '**Sign:** the Falling Fire. **People (owner, K86):** a warren of dwarf goblins digs the Falling Fire iron.');
text(`${V}/07 - History/Roots of the Islands of the South.md`, '- **Kea.**', '- **Kamu Lamo\'s people (owner, K86):** goblins, the keepers of the tally-caves; the hands in the cave are the first goblins\' (proposed).\n- **Kea (people: small folk, owner K86).**');

// ---------------------------------------------------------------------------------------------------------------------------------
let changed = 0;
for (const [rel, f] of files) {
  if (!f.edits.length) { console.log(`${rel}: already applied`); continue; }
  const out = applyEdits(f.text, f.edits);
  if (rel.endsWith('.json')) JSON.parse(out);
  changed++;
  console.log(`${rel}: ${f.edits.length} edits`);
  if (apply) writeFileSync(path.join(ROOT, rel), out);
}
console.log(apply ? `applied to ${changed} files` : `dry run: ${changed} files would change`);
