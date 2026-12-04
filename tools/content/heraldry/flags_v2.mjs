// Flag rules v2 (proposal of 21 November 2026, not applied to the build): the brief template and the design lint that replace the v1
// one-device, undivided-field briefs once the owner chooses treatments (docs/plans/flags_v2/README.md).
// Rules: tools/content/data/world/heraldry_v2.json. Field of options: docs/plans/flags_v2/field.json.
//   node tools/content/heraldry/flags_v2.mjs            -> prints the lint and the sheet briefs' lengths
//   node tools/content/heraldry/flags_v2.mjs --briefs   -> writes docs/plans/flags_v2/briefs.json (one brief per sheet of two realms)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const readJson = (p) => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8').replace(/^﻿/, ''));
export const RULES = readJson('tools/content/data/world/heraldry_v2.json');
export const FIELD_PATH = 'docs/plans/flags_v2/field.json';
export const COLUMN_NAMES = { neutrality: 'Wild', democratic: 'Light', fascism: 'Dominion', communism: 'Shadow' };

// What each column does to the plain arms, by method, with the family's own light tincture and rank mark.
// A production realm (heraldry_v2.json realms) may name its own rank mark where its family's differs by kind (the West's natives and settlers).
export function columnText(method, group, fam, realm = {}) {
  const rank = (realm.rank_mark ?? fam.rank_mark).replace(/^(a|an|one)\s/i, '');
  if (group === 'neutrality') return 'the plain arms exactly as described';
  if (method === 'marks') {
    if (group === 'democratic') return `the same arms set inside a broad border of ${fam.light}, with no crown added; a crown that is part of the arms themselves stays; where the field is already that colour, a thin line of the arms' darkest colour divides the border from it`;
    if (group === 'fascism' && !/crown/i.test(rank)) return `the same arms with ${rank} added at the top; this is the whole of the Dominion change, with no crown of any kind added, every outline thread gold`;
    if (group === 'fascism') return `the same arms with one single ${rank} added above them at the top, inside the chief where the arms have one, and where a pale runs the full height the mark sits over the pale's top while the pale still runs edge to edge; one mark only, never a row of repeated crowns, and where the arms already carry a crown the mark is a plain gold band across the top instead, never a second crown; the crown empty, with nothing between or inside its points, no flame and no jewel; every outline thread gold`;
    return "the same arms with the field dyed black even where the field is white, the realm's main colour kept only as a narrow border, every gold, silver or white of the ordinaries and the charge turned dull bone grey, the ordinaries and the charge keeping their shapes and their own colours, a black ordinary or division turned bone grey or outlined in the realm's main colour so it never vanishes into the black field, and no crown or rank mark added; only a crown that is part of the arms themselves stays";
  }
  if (group === 'democratic') return `the same shapes with nothing added or removed, only the darkest colour lightened to a pale tint of that same colour (never plain white), so the flag keeps its two clear colours`;
  if (group === 'fascism') return 'the same shapes with nothing added or removed, the field colour deepened and every white or silver turned gold';
  return "the same shapes with nothing added or removed, field and charges counterchanged and black in place of the field's colour";
}

const FRAME = (rows) => `A concept sheet of ${rows * 4} separate national flags for a medieval-fantasy strategy game, in a clean normal flag finish (owner answer 141): smooth plain flag cloth seen flat and front-on, even flat field colours, no wool, no weave, no stitching, no embroidery, no couched outlines and no cloth texture; the charges drawn flat like the painted or printed arms on a real flag (owner answer 142): clear well-drawn shapes in flat colour with clean inner lines and at most light shading, no 3D modelling, no rendered fur, bone, horn, wood or metal detail, no sheen, never glossy, and never crude simple vector shapes or clip-art; every charge readable at 41 by 26. Exact grid of 4 columns by ${rows} rows, all flags the same size with an aspect of 41 to 26, flat front-facing rectangles with the cloth edge to edge, on a plain flat mid-grey ground (#6b6b6b) with even gutters; no poles, folds, fringes, tassels, frames, shadows, text, letters, numbers or labels anywhere. Each row is one realm and the four flags of a row are the same realm's arms under four governments, so they must plainly be one realm's cloth changed as described. Heraldic and bold, readable at a tiny size: large simple shapes, at most four colours plus thread; a charge sits on a division, an ordinary or a band, never alone in the middle of a plain field, and stays wholly inside its ordinary or division, never riding over two colours unless the arms say counterchanged; beasts and objects are heraldic figures, cleanly drawn, never photographic or naturalistic and never a scene; no crescents, no C-shapes, no battlement or tooth rows, no chains; no scenes, no landscapes, no crosses or cross-in-circle wheels, no flame inside any crown, no stars except where named, no letters or runes; every colour named for a shape is used exactly.`;

// Reimagined ideology flags (owner answer 134): each realm's Light, Dominion and Shadow flags are three designs of their own
// (heraldry_v2.json realms[tag].ideology), drawn three to a row; the Wild flag, the plain arms, is the one already drawn.
export function reimagineBrief(realms) {
  const strip = (t) => t.replace(/ \([^)]*\)/g, '');
  const frame = FRAME(realms.length)
    .replace(`${realms.length * 4} separate`, `${realms.length * 3} separate`)
    .replace('Exact grid of 4 columns', 'Exact grid of 3 columns')
    .replace(/Each row is one realm and the four flags[^.]*\./, "Each row is one realm and its three flags are three different flags of the same people, each with its own division, charge and colours as described, never one flag with marks or dyes added; they share only the people's colours, cloth and kin mark.");
  const rows = realms.map((r, i) => {
    const fam = RULES.families[r.family];
    const kin = r.kin === 'none' ? ' No kin stripe or stitch.' : ` Kin mark on all three: ${strip(r.kin ?? fam.kin_mark)}.`;
    const cols = ['democratic', 'fascism', 'communism'].map((g, j) => `column ${j + 1} (${COLUMN_NAMES[g]}): ${r.ideology[g].arms}`);
    return `Row ${i + 1}, the realm ${r.name}.${kin} ${cols.join('; ')}.`;
  });
  return `${frame} ${rows.join(' ')}`;
}

// Any three cells to a row (answers 135 and 136): rows = [{ title, kin, cells: [{ label, arms }] }]; a row may mix realms, so each cell is
// described in full and the frame says the flags are separate designs.
export function cellsBrief(rows) {
  const n = rows[0].cells.length;
  if (rows.some((r) => r.cells.length !== n)) throw new Error('every row of a sheet needs the same number of cells');
  const frame = FRAME(rows.length)
    .replace(`${rows.length * 4} separate`, `${rows.length * n} separate`)
    .replace('Exact grid of 4 columns', `Exact grid of ${n} columns`)
    .replace(/Each row is one realm and the four flags[^.]*\./, "Every flag is its own separate design drawn exactly as described, never a variation of its neighbour; flags of one realm share only its colours, cloth and kin mark. Every object belongs to that realm's own culture and is drawn in that culture's own form, never as an object from another culture's world.");
  const body = rows.map((row, i) => `Row ${i + 1}, ${row.title}.${row.kin ? ` ${row.kin}` : ''} ${row.cells.map((c, j) => `column ${j + 1} (${c.label}): ${c.arms}`).join('; ')}.`);
  return `${frame} ${body.join(' ')} ${TINCTURE}`;
}

// Owner answer 171 (flags read as mud on a battlefield): the heraldic rule of tincture, carried by every brief. contrast_check.py measures
// the drawn result.
export const TINCTURE = 'Rule of tincture: every charge is light on a dark ground or dark on a light ground (white, gold or silver on blue, red, green or black, or the reverse), never colour on colour or metal on metal, and never grey on grey.';

// Owner answer 177 (on the a171 pages): "don't add like those lines and shapes. Focus more on like got style and lotr style flags ... how in
// real world medieval flags looked like, how ancient rome flags looked like ... Sometimes having text on flags even is fine". The banner
// style replaces FRAME's ordinary-first rule ("a charge sits on a division, never alone on a plain field"): one large sigil on a plain or
// simply halved field of rich colours (answer 178: not black and white), text and a fringe only where a design names them.
const BANNER_FRAME = (rows, cols) => `A concept sheet of ${rows * cols} separate war banners for a medieval-fantasy strategy game, in a clean normal flag finish: smooth plain cloth seen flat and front-on, even flat colours, no weave, no stitching, no embroidery and no cloth texture; the sigils drawn flat like painted arms on a real banner: clear well-drawn shapes in one or two flat colours each with a few clean inner lines, no rendered fur, hair, feathers, bone, horn or metal detail, no gradients, no realistic painting, never glossy, never 3D, never crude clip-art. Exact grid of ${cols} columns by ${rows} rows, all the same size with an aspect of 41 to 26, flat front-facing rectangles with the cloth edge to edge, on a plain flat mid-grey ground (#6b6b6b) with even gutters; no poles, crossbars, folds, frames or shadows, and no labels. The style is the war banner of the great houses in epic fantasy films and of real medieval banners and Roman standards: one large strong sigil filling most of the cloth's height, on a plain field of one rich colour or a field simply halved in two colours, read at once from far away. No bands, stripes, fesses, bends, chevrons, borders or geometric shapes; nothing small, no thin lines, nothing in the corners; rich colours (deep reds, blues, greens, golds, purples), never only black and white; the sigil light on a dark field or dark on a light one. Text appears only where a banner's description names it, as a few large plain capitals; a fringe appears only where named, as one broad solid scalloped hem along the foot. No crescents, crosses, birds or fish. Every colour named is used exactly.`;
export function bannerBrief(rows) {
  const n = rows[0].cells.length;
  const body = rows.map((row, i) => `Row ${i + 1}, ${row.title}. ${row.cells.map((c, j) => `column ${j + 1} (${c.label}): ${c.arms}`).join('; ')}.`);
  return `${BANNER_FRAME(rows.length, n)} ${body.join(' ')}`;
}
// Owner answer 186 ("too basic and all look the same. Don't just use pictures of animals"): a field of numbered concepts after the richest
// historical banners, so the frame allows what the banner frame forbids (patterns, borders, divided and rayed fields, combined symbols,
// shaped flies drawn inside the rectangle) and keeps the finish, the colours and the read from afar.
const CONCEPT_FRAME = (rows, cols) => `A concept sheet of ${rows * cols} separate, numbered flag concepts for a medieval-fantasy strategy game, each one a different composition after a different historical banner tradition, in a clean normal flag finish: smooth plain cloth seen flat and front-on, even flat colours, no weave, no stitching, no embroidery and no cloth texture; every figure drawn flat like painted arms on a real banner, clear well-drawn shapes in one or two flat colours each with a few clean inner lines, no rendered fur, hair, bone or metal detail, no gradients, no realistic painting, never glossy, never 3D, never crude clip-art. Exact grid of ${cols} columns by ${rows} rows, all the same size, each a wide rectangle with an aspect of 41 to 26 (much wider than tall, never square even though the reference banners are square), flat front-facing, on a plain flat mid-grey ground (#6b6b6b) with even gutters; a cut fly (tails or a swallowtail) is drawn inside the rectangle as the colour the description names, never as a hole; no poles, crossbars, folds, frames or shadows, and no labels, numbers, text or letters on any flag. Draw every figure in the manner of fourteenth-century armorials and banners such as the Gelre and Zurich armorials, which the reference images show (owner answer 187: like actual medieval flags, not cartoony): elegant heraldic stylisation painted as in a roll of arms: each figure in flat colour with a dark painted outline and the lively, slightly irregular hand-drawn forms of a medieval painter, beasts lean with long limbs, open jaws and sharp claws, crowns, keys, towers and ships in their period shapes, each figure filling its field as on a banner of arms; never smooth geometric vector shapes, modern clip-art, mascot, cartoon or logo shapes. Take only that drawing manner from the references: never copy their arms (no fleurs-de-lis, no lions or eagles of those houses) and never their parchment, paint or ink texture or aged colour; the finish stays clean, flat and bright. Draw every composition exactly as described, including its pattern, border, divided field or second element; every shape broad and bold, nothing thin, readable from far away; rich colours (deep reds, blues, greens, golds, purples), light on dark or dark on light; no crescents, no crosses, no birds and no fish.`;
export function conceptBrief(rows) {
  const n = rows[0].cells.length;
  const body = rows.map((row, i) => `Row ${i + 1}. ${row.cells.map((c, j) => `column ${j + 1} (concept ${c.n}): ${c.arms}`).join('; ')}.`);
  return `${CONCEPT_FRAME(rows.length, n)} ${body.join(' ')}`;
}

// Owner answer 188 ("different cultures are too similar"): a concept sheet where each row is one people of Aoaz, drawn in that people's own
// period manner (production/banner_language_188.json), so elves, dwarves, steppe riders and men of the lake do not share one European style.
const PEOPLE_FRAME = (rows, cols) => `A concept sheet of ${rows * cols} separate flag concepts for a fantasy strategy game, in a clean normal flag finish: smooth plain cloth seen flat and front-on, even flat colours, no weave, no stitching, no embroidery and no cloth, parchment or paint texture; every figure painted flat with a dark painted outline and lively hand-drawn forms, never smooth vector, clip-art, mascot or cartoon shapes, never glossy or 3D. Exact grid of ${cols} columns by ${rows} rows, all the same size, each a wide rectangle with an aspect of 41 to 26 (much wider than tall, never square), on a plain flat mid-grey ground (#6b6b6b) with even gutters; a shaped fly (tails, a swallowtail, a pointed or scalloped foot, tabs or a fringe) is drawn inside the rectangle in the colours described, never as a hole; no poles, crossbars, frames or shadows, and no labels, numbers, text or letters except a script line where a description names one. Each row is one people with its own art: draw that row's flags in the period manner its title names, and the reference images show those manners: take only how figures are drawn from them, never their subjects, objects or texture. Every shape broad and bold, nothing thin, readable from far away; rich colours, light on dark or dark on light; no birds and no fish.`;
export function peopleBrief(rows) {
  const n = rows[0].cells.length;
  const body = rows.map((row, i) => `Row ${i + 1}, ${row.title}. ${row.cells.map((c, j) => `column ${j + 1}: ${c.arms}`).join('; ')}.`);
  return `${PEOPLE_FRAME(rows.length, n)} ${body.join(' ')}`;
}

// Owner answer 200 ("some sources you chose arent even flags, and the design was just hallucinated"): each row copies one real flag, banner
// or standard, shown in its reference image, in cut, divisions, borders, fringe and colours; each cell keeps that flag and changes only its
// charge. A figure is drawn as one of the realm's own people.
const REAL_FRAME = (rows, cols) => `A concept sheet of ${rows * cols} separate flag concepts for a fantasy strategy game. Each row copies one real historical flag, banner or standard, shown in that row's reference image and described in the row title: keep its cut, its divisions, its borders and fringe, its colours and the way its charge is painted as closely as you can, and change only the charge to the one each cell names, drawn at the size and in the manner of the real flag's charge. Clean normal flag finish: smooth plain cloth seen flat and front-on, even flat colours, no weave, no stitching, no cloth, parchment or paint texture, no damage or fading; every charge painted flat with a dark outline, never smooth vector, clip-art, mascot or cartoon shapes, never glossy or 3D. A person on a flag is always exactly the being the cell names, with the look the cell describes, never a human from the real flag's own country: when the cell names a man or a woman, draw an ordinary human with round human ears and no elven or dwarven features; give pointed ears only to a cell that names an elf, and a dwarf's build only to a cell that names a dwarf. Every colour area is flat with hard edges: no gradient or blending between bands. Exact grid of ${cols} columns by ${rows} rows, each flag a wide rectangle with an aspect of 41 to 26 (much wider than tall); a real flag's tails, swallowtail, V-cut, lobes, tapering or fringe are drawn inside the rectangle in the flag's colours, with the rest of the rectangle plain mid-grey (#6b6b6b) like the ground; on a plain flat mid-grey ground with even gutters; no poles, crossbars, frames or shadows, and no labels, numbers, text or letters except where a cell names words or script. Every shape broad and bold, nothing thin, readable from far away; no birds and no fish.`;
export function realFlagBrief(rows) {
  const n = rows[0].cells.length;
  const body = rows.map((row, i) => `Row ${i + 1}, ${row.title}: ${row.base}. ${row.cells.map((c, j) => `column ${j + 1}: ${c.charge}`).join('; ')}.`);
  return `${REAL_FRAME(rows.length, n)} ${body.join(' ')}`;
}

// The banner style fails a design led by heraldic ordinaries, bands or geometric shapes; a field halved in two colours stays allowed.
const BANNER_ORDINARY = /\b(fess|fesses|pale|pales|bend|bends|chevron|chevrons|chief|saltire|pall|pile|bordure|border|canton|quarterly|band|bands|stripe|stripes|bar|bars|lozenges?|triangles?|roundels?|billets?|wavy-edged|nebuly)\b(?!-)/i;
export function lintBannerStyle(text, family) {
  const out = [];
  const o = BANNER_ORDINARY.exec(text ?? '');
  if (o) out.push(`an ordinary or shape (${o[0]}): the banner style (answer 177) is one large sigil on a plain or halved field`);
  const twoTone = /\b(black|white|bone-white)\b/gi;
  const named = (text.match(/\b(red|crimson|scarlet|maroon|wine|blue|azure|teal|green|gold|golden|ochre|purple|violet|brown|bronze|orange|amber|silver)\b/gi) ?? []).length;
  if (!named && (text.match(twoTone) ?? []).length) out.push('only black and white: flags keep their realm\'s rich colours (answer 178)');
  return out.concat(lintCulture(text, family));
}

// Owner answer 180: "don't add text unnecessarily, only for like really religious countries or countries that have this culture, like the
// romans, for like abbreviations ... Sometimes like runes are fine". A design may carry letters, runes or glyphs only when its realm's
// record names the script its culture writes on standards (realms[tag].banner_text, set by scripts/banner_types.py from languages.json).
const BANNER_WORDS = /\b(word|words|letters?|capitals|runes?|glyphs?|inscription|inscribed|script|writing|written|motto|abbreviation)\b/i;
export function lintBannerText(text, realm) {
  const w = BANNER_WORDS.exec(text ?? '');
  return w && !realm?.banner_text ? [`text on the banner (${w[0]}) where the realm's culture does not write on its standards (answer 180)`] : [];
}

export function sheetBrief(fam, treatment, realms) {
  const strip = (t) => t.replace(/ \([^)]*\)/g, '');
  const groups = ['neutrality', 'democratic', 'fascism', 'communism'];
  // The columns are stated once for the sheet; a realm whose own rank mark differs (heraldry_v2.json realms) names it in its row.
  // When every row shares one mark it is named once in the columns, which keeps the brief under the provider's length.
  const marks = new Set(realms.map((r) => r.rank_mark ?? fam.rank_mark));
  const ownRank = marks.size > 1;
  const shared = !ownRank && realms.some((r) => r.rank_mark) ? { rank_mark: [...marks][0] } : {};
  const cols = groups.map((g, j) => `column ${j + 1} (${COLUMN_NAMES[g]}): ${strip(columnText(treatment.method, g, fam, ownRank ? { rank_mark: 'Dominion mark named in its row' } : shared))}`);
  const allFamilyKin = realms.every((r) => r.kin === undefined);
  const rows = realms.map((r, i) => {
    const kin = r.kin === undefined ? (allFamilyKin ? '' : ` Its kin mark: ${strip(fam.kin_mark)}.`) : r.kin === 'none' ? ' It carries no kin stripe or stitch at the hoist; it is kin to its family only by its colours.' : ` Its kin mark: ${strip(r.kin)}.`;
    const rank = ownRank ? ` Its Dominion mark: ${strip(r.rank_mark ?? fam.rank_mark)}.` : '';
    const shadow = r.shadow ? ` Its Shadow flag: ${strip(r.shadow)}.` : '';
    const copy = r.copy_reference ? " Its Wild flag is the reference flag copied exactly, and in this row only the reference's crown is the realm's own charge." : '';
    return `Row ${i + 1}, the realm ${r.name}. Its arms: ${r.arms}.${kin}${rank}${shadow}${copy}`;
  });
  // Production realms that carry their own kin entry (heraldry_v2.json realms) take it in their row instead of the family line.
  const familyKin = allFamilyKin ? ` Kinship of this family: ${fam.kin_mark.replace(/ \([^)]*\.md[^)]*\)/g, '')}.` : '';
  const frame = realms.some((r) => r.copy_reference) ? FRAME(realms.length) : FRAME(realms.length);
  return `${frame}${familyKin} ${rows.join(' ')} The four columns of every row: ${cols.join('; ')}.`;
}

// Design lint: the v2 bans that a written design can be checked for. A picture is still read by eye (README, review steps).
const LONE = /^(a|an|one|the)\s[^,;]*\b(on|upon)\s(a\s)?(plain\s)?[a-z -]+$/i;
const DIVISION = /\b(divided|quarterly|halved|chief|base|foot|fess|pale|bend|chevron|pile|border|bordure|canton|band|bands|bar|bars|stripe|stripes|wedge|triangle|square|lozenge|seam|hem|edge|third|line|half|halves|ring|row|counterchanged|over|quartered|strip)\b/i;
const NAME_LAND = /\b(fish|seals? (rising|on)|shell|crab|dune|volcano|wave over|palm tree|fir tree|mushroom|snowflake|sun over)\b/i;
const BIRD = /\b(birds?|fowl|wings? with a beak|beak|beaked|talons?|(storm-)?petrels?|gulls?|seagulls?|terns?|gannets?|cormorants?|albatross(es)?|pelicans?|puffins?|auks?|herons?|egrets?|storks?|cranes?|ibis(es)?|swans?|geese|goose|ducks?|drakes?|hawks?|falcons?|eagles?|kites? (?=flying|soaring|hunting)|buzzards?|vultures?|kestrels?|ospreys?|harriers?|ravens?|crows?|rooks?|jackdaws?|magpies?|jays?|owls?|doves?|pigeons?|sparrows?|swallows?|swifts?|larks?|wrens?|robins?|finches?|thrush(es)?|blackbirds?|starlings?|nightingales?|cuckoos?|woodpeckers?|kingfishers?|peacocks?|pheasants?|grouse|partridges?|quails?|cocks?|roosters?|hens?|ostrich(es)?|emus?|phoenix(es)?)\b/;
// Culture check (owner answer 137: "absolutely no relation to aenor culture"): every charge belongs to the realm's own culture's material
// world; heraldry_v2.json families[family].foreign lists objects of other cultures' worlds that the family's arms may not carry.
export function lintCulture(text, family) {
  const fam = RULES.families[family];
  // The owner's "no fish for sea realms" (flags from culture, not land) holds for every government's flag, by any fish's name.
  // Lower case only, so a proper name (the Herring Peace) is not read as a charge.
  const fish = /\b(fish|salmon|trout|eel|pike|carp|herring|cod|perch|sturgeon)\b/.exec(text);
  const out = fish ? [`a fish (${fish[0]}): a water realm's flag carries its culture, not its catch`] : [];
  // No birds on any flag (owner answer 139: "Why are gunwyn and herrodon bird emblems?"), by the family's name or any species' name.
  const bird = BIRD.exec(text);
  if (bird) out.push(`a bird (${bird[0]}): the owner refused bird emblems (answer 139)`);
  if (!fam || !fam.foreign) return out;
  return out.concat(fam.foreign.filter((w) => new RegExp(`\\b${w}\\b`, 'i').test(text)).map((w) => `a foreign object for ${fam.name.split(':')[0]}: ${w}`));
}
export function lintDesign(r) {
  const out = [];
  if (!r.meaning || r.meaning.length < 12) out.push('no meaning');
  if (LONE.test(r.arms) || !DIVISION.test(r.arms)) out.push('reads as a lone object on a plain field');
  if (NAME_LAND.test(r.arms)) out.push('a land feature or name picture');
  if (r.family) out.push(...lintCulture(r.arms, r.family));
  for (const v of Object.values(r.ideology ?? {})) if (v.arms && r.family) out.push(...lintCulture(v.arms, r.family));
  return out;
}

// Cross-realm distinctness (owner answer 144: "aenor and goldoroth shadow flags are too similar"): every flag of every realm, every
// government, is read as a signature (field colour, ordinary, main charges); two realms' flags that share the ordinary, the field
// colour and every main charge are reported. The Shadow sign is shared, so variety must come from composition, colours and story.
const ORDINARY = /\b(fess|pale|bend|chevron|chief|base|pile|canton|border|quarterly|divided upright|divided across|saltire)\b/gi;
const CHARGE = /(?<![\w-])(skull|skeletal hand|bone|crown|circlet|torc|sword|spear|horn|key|stone|chain|ring|ship|hull|boat|tower|doorway|gate|loaf|bell|arrows?|lantern|horse|ox|boar|wolf|ram|axe|pick|hammer|tally|ingot|seal|charter|shield|helm|war-cap|tongs|ember|post|cord|knot|flame|fire|scale|balance|weighing beam|beam|anvil|tusk|antler|oar|feather|log|bridge|ring)(?![\w-])/gi;
const COLOUR = /^(\w+)/;
export function signature(arms) {
  const ord = [...new Set((arms.match(ORDINARY) ?? []).map((w) => w.toLowerCase()))].sort().join('+');
  const ch = [...new Set((arms.match(CHARGE) ?? []).map((w) => w.toLowerCase().replace(/s$/, '')))].sort().join('+');
  const field = (arms.match(COLOUR)?.[1] ?? '').toLowerCase();
  return { ord, ch, field };
}
export function lintDistinct(realms = RULES.realms) {
  const flags = [];
  for (const [tag, r] of Object.entries(realms)) {
    if (!r.ideology) continue;
    for (const [g, v] of Object.entries(r.ideology)) if (v.arms) flags.push({ tag, g, sig: signature(g === r.start ? r.arms : v.arms) });
  }
  const out = [];
  for (let i = 0; i < flags.length; i += 1) for (let j = i + 1; j < flags.length; j += 1) {
    const a = flags[i], b = flags[j];
    if (a.tag === b.tag || !a.sig.ch) continue;
    if (a.sig.ord === b.sig.ord && a.sig.ch === b.sig.ch && a.sig.field === b.sig.field) out.push(`${a.tag} ${a.g} and ${b.tag} ${b.g}: same field, ordinary and charges (${a.sig.field}; ${a.sig.ord}; ${a.sig.ch})`);
  }
  return out;
}

// Same-charge variants (owner answer 147: "don't make the same emblem and just make it have like different position or something. That adds
// nothing."): a government's flag whose main charges are exactly the arms' charges, with nothing added, is only a re-posed or re-coloured copy
// and fails. Adding a sign (a crown, a council's sign) or changing the charge passes; Shadow must also bring a sign of the dark rule.
const DARK = /\b(skull|bone|bones|grave|burial|barrow|ribcage|skeletal|dead|shroud|chain|chained|upside down|put out|cut through|eclipsed|pit|black flames|red eye|dark form|half sunk|mound|red knot|red-eyed|wraith|black sun)\b/i;
// Answer 149 lets Shadow show the realm's own sign turned, eclipsed or chained; such a Shadow is not a re-pose.
const TURNED = /\b(upside down|put out|cut through|eclipsed|chain|half sunk|dark form|red knot|black lozenges)\b/i;
export function lintSameCharge(realms = RULES.realms) {
  const out = [];
  for (const [tag, r] of Object.entries(realms)) {
    if (!r.ideology || !r.start || r.locked || r.pending) continue;
    const base = new Set((r.arms.match(CHARGE) ?? []).map((w) => w.toLowerCase().replace(/s$/, '')));
    if (!base.size) continue;
    for (const [g, v] of Object.entries(r.ideology)) {
      if (g === r.start || !v.arms) continue;
      const ch = new Set((v.arms.match(CHARGE) ?? []).map((w) => w.toLowerCase().replace(/s$/, '')));
      const same = ch.size === base.size && [...ch].every((c) => base.has(c));
      if (same && !(g === 'communism' && TURNED.test(v.arms))) out.push(`${tag} ${g}: the same charge as its arms (${[...ch].join(', ')}), only re-posed or re-coloured`);
      if (g === 'communism' && !DARK.test(v.arms)) out.push(`${tag} communism: no sign of the dark rule`);
    }
  }
  return out;
}

// Objects (owner answer 148: "don't add like objects on flags, like pickaxes, shovels, etc. ... arrow or other symbolic object is fine i
// suppose. But only very select few should have this."): tools and working objects are banned as charges in every government; symbolic
// objects are allowed only for realms marked `symbolic_object` (their identity), and a lane keeps those to about one realm in eight.
// Skulls, bones and graves stay allowed for Shadow as the dark rule's signs.
const TOOLS = /\b(pick|pickaxe|pick-axe|shovel|spade|anvil|hammer|tongs|axe|yoke|jar|bowl|loaf|loaves|plough|plow|ladder|oar|oars|toll-post|ingot|gate|lock|padlock|lantern|bell|fire-basket|gauge|drum|slit-drum|bolt|gate-bolt|scythe|sickle|rake|chisel|bucket|barrel|cauldron|net|hook|tally|tally-stick|charter|scroll|book|scale|scales|balance|weighing beam)\b/i;
const SYMBOLIC = /\b(arrow|arrows|sword|spear|key|horn|war-horn|torc|staff|banner|pennon|standard|shield|helm)\b/i;
export function lintObjects(realms = RULES.realms) {
  const out = [];
  for (const [tag, r] of Object.entries(realms)) {
    if (r.locked) continue;
    const flags = [['arms', r.arms ?? ''], ...Object.entries(r.ideology ?? {}).map(([g, v]) => [g, v.arms ?? ''])];
    for (const [g, raw] of flags) {
      // Words that name a border or a part, not a charge: Aenor's charter border, a horn's bell.
      const arms = raw.replace(/charter border/gi, 'kin border').replace(/its bell|bell made as/gi, 'its mouth');
      const t = arms.match(TOOLS);
      if (t) out.push(`${tag} ${g}: a tool or working object (${t[0]})`);
      const s = arms.match(SYMBOLIC);
      // The family's own rank mark under Dominion is a crown, not an object (answer 148 keeps "the family's crowns as rank marks"): the West's torc.
      const rank = RULES.families?.[r.family]?.rank_mark ?? '';
      if (s && g === 'fascism' && new RegExp(`\\b${s[0]}\\b`, 'i').test(rank)) continue;
      if (s && !r.symbolic_object) out.push(`${tag} ${g}: a symbolic object (${s[0]}) on a realm not marked symbolic_object`);
    }
  }
  return out;
}
// Edges (owner answer 149: "i don't like the red outline or stripes added to the edges"): no border, bordure, outline, hem or stripe along an
// edge, unless the realm is locked by the owner with one. Shadow bones (answer 149: "don't overdo the shadow flags with bones always").
const EDGE = /\b(border|bordure|hem|outline round|edge stripe|stripe along the hoist|along the hoist edge|hoist band|band at the hoist|noon curve along the foot|stitched stripe|canton)\b/i;
export function lintEdges(realms = RULES.realms) {
  const out = [];
  for (const [tag, r] of Object.entries(realms)) {
    if (r.locked) continue;
    for (const [g, arms] of [['arms', r.arms ?? ''], ...Object.entries(r.ideology ?? {}).map(([k, x]) => [k, x.arms ?? ''])]) {
      const m = arms.match(EDGE);
      if (m) out.push(`${tag} ${g}: an edge or border (${m[0]})`);
    }
  }
  return out;
}
export function shadowBones(realms = RULES.realms, tags = Object.keys(realms)) {
  // "bone-white" is a colour (owner answer 171's light grounds), not bones.
  const withBones = tags.filter((t) => /\b(skull|bone|bones|skeletal|ribcage)\b(?!-white)/i.test(realms[t]?.ideology?.communism?.arms ?? ''));
  const all = tags.filter((t) => realms[t]?.ideology?.communism);
  return { withBones, of: all.length, ok: withBones.length * 2 < all.length };
}

export function symbolicQuota(realms = RULES.realms, tags = Object.keys(realms)) {
  const marked = tags.filter((t) => realms[t]?.symbolic_object);
  return { marked, allowed: Math.max(1, Math.round(tags.length / 8)), ok: marked.length <= Math.max(1, Math.round(tags.length / 8)) };
}

// Abstraction (owner answer 152: "some flags use too abstraft things. Like a square with a line in it. That is too abstract. Flags should have
// actual symbols to associate them by, but they again must not be always the same generic thing or simple object"). Every flag must carry a
// named figure a viewer can recognise and name (a beast, a body part, a crown, a building, a heavenly body, a weapon, a plant, a flame...);
// geometric marks (roundel, lozenge, billet, bar, line, square, block, dot, ring, steps, notches) are only supporting shapes. A crown or other
// rank mark counts only where the realm's own arms are a crown; otherwise a Dominion flag of a bare mark under a crown still fails.
export const FIGURE = /\b(horse|ox|bull|boar|wolf|ram|stag|stags|hind|deer|elk|reindeer|bear|lion|hound|dog|fox|hare|otter|(?<!wax |'s |round )seal|whale|serpent|snake|dragon|wyrm|goat|ibex|bison|beast|griffin|salmon|horse's|boar's|wolf's|ram's|bull's|stag's|bear's|hand|hands|eye|skull|bones?|antlers?|tusks?|horns?|heart|crown|circlet|coronet|torc|tower|towers|gate|gateway|door|doors|doorway|doorways|bridge|arch|standing stones?|stone circle|barrow|grave-mound|mound|monolith|cairn|hall|castle|keep|wall|sun|moon|star|stars|sword|spear|spears|arrows?|bow|axe|shield|helm|helmet|helmets|war-cap|war-helmets?|tree|oak|pine|fir|yew|olive|branch|leaf|leaves|sheaf|sheaves|barley|wheat|flower|rose|thorn|ivy|vine|flame|flames|fire|fires|watch-fires?|feather|ship|ships|hull|boat|boathouse|boathouses|sail|sails|anchor|key|keys|pennon|knot|rope|chain|bridle|saddle|torch|mountain|mountains|peak|volcano|tear|wing|claw|fang|paw|crab|shell|knots|pillar|pillars|bulrush|bulrushes|reed|reeds|beaver|badger|hut|huts|house|lighthouse|sea-serpent|ravine|octopus|winged|walrus|lynx|turtle|hare|hares|lamb|lambs|sheep|frog|goat|dolphin|dolphins|vine|grapes|griffin|wraith|olives|bird|birds|eagle|hawk|falcon|raven|crow|owl|swan|crane|heron|gull|gulls|petrel|storm-petrel|camel|scorpion|bell|hourglass|blade|urn|sled|king|seer|seers|figure|figures|frond|fern|seedling|stump|basket|tally|tablet|cup-marked|crystals|hook|harp|tug|felt|gable|hearth-iron|helm|sea-horse|wave-crest|coral-tree|path-stake|weighing|coin-weight|prow|lead|disc|well-mouth|scale|elephant|jackal|scarab|moth|silk-moth|tiger|rat|bat|man|woman|saint|elf|dwarf|giant|hyena|viper|oryx|crocodile|gecko|mammoth|rhinoceros|warg|walrus|aurochs|lamassu|naga|buffalo|water-buffalo|reindeer|halberdier|archer|warden|champion|hunter|rider|watcher|dancer)\b/i;
const RANK = /\b(crown|circlet|coronet|torc)\b/gi;
// Colour names built from a thing ("fire-orange", "flame-red", "snowline-white") name no figure; drop them before the figure test.
const COLOUR_WORD = /\b[\w']+-(orange|red|white|green|blue|grey|gray|gold|black|yellow|brown|ochre)\b/gi;
// The same without the hyphen ("chain red", "tar black"): a thing's name directly before a colour names a colour.
// An apposition that only names what a geometric shape stands for ("three black triangles, the black sails"; "a roundel, the lamp") draws as
// the shape, not the figure (the lead's read of Santon's Light): such a clause names no figure.
const APPOSITION = /\b(triangles?|roundels?|lozenges?|bars?|billets?|dots?|squares?|blocks?|rings?|pallets?|stripes?|lines?|marks?)\b([^;,]*),\s*(the|its|their|his|her)\s[^;,]*/gi;
const figureText = (s) => (s ?? '').replace(APPOSITION, '$1$2').replace(COLOUR_WORD, '').replace(/\b(chain|tar|fire|flame|lamp|blood|sea|lake|river|snow|ash|bone|iron|stone|moss|wood|night|storm|rust|veil|char|pass|march|palisade|quay|felt|steppe|field|vale|downs|deep|olive|chain) (?=(orange|red|white|green|blue|grey|gray|gold|black|yellow|brown|ochre)\b)/gi, '').replace(/\bno (flame|jewels?|metal|crown)\b/gi, '');
export function lintAbstract(realms = RULES.realms, tags = Object.keys(realms)) {
  const out = [];
  for (const tag of tags) {
    const r = realms[tag];
    if (!r?.ideology || r.locked || r.pending) continue;
    const crownRealm = !FIGURE.test(figureText(r.arms).replace(RANK, '')) || Boolean(r.crown_arms) || /\b(crown|circlet|coronet|torc)\b/i.test(r.symbolic_object ?? '');
    for (const [g, v] of Object.entries(r.ideology)) {
      const arms = g === r.start ? r.arms : v.arms;
      if (!arms) continue;
      const bare = crownRealm ? figureText(arms) : figureText(arms).replace(RANK, '');
      if (!FIGURE.test(bare)) out.push(`${tag} ${g}: no named figure, only geometric marks (${arms.slice(0, 90)})`);
    }
  }
  return out;
}
// The same symbol type on too many realms' start arms is generic (answer 152: "must not be always the same generic thing"): flag any figure
// word that is the main sign of more than `limit` realms in the set.
export function symbolRecurrence(realms = RULES.realms, tags = Object.keys(realms), limit = Math.max(3, Math.round(tags.length / 12))) {
  const count = new Map();
  for (const tag of tags) {
    const arms = figureText(realms[tag]?.arms).replace(RANK, '');
    const words = new Set((arms.match(new RegExp(FIGURE.source, 'gi')) ?? []).map((w) => w.toLowerCase().replace(/'s$/, '').replace(/s$/, '')));
    for (const w of words) count.set(w, [...(count.get(w) ?? []), tag]);
  }
  return [...count.entries()].filter(([, t]) => t.length > limit).map(([w, t]) => `${w}: on ${t.length} realms' arms (limit ${limit}): ${t.join(' ')}`);
}
// Within one family the limit is tighter: five boars among thirteen Dark Lands realms read as a set (worker 7, 22 November 2026).
export function familyRecurrence(realms = RULES.realms) {
  const fams = new Map();
  for (const [tag, r] of Object.entries(realms)) if (r?.ideology) fams.set(r.family, [...(fams.get(r.family) ?? []), tag]);
  const out = [];
  for (const [fam, tags] of fams) {
    for (const hit of variantRecurrence(realms, tags, Math.max(2, Math.round(tags.length / 5)))) out.push(`${fam}: ${hit}`);
  }
  return out;
}
// The same across every government's flag: a figure that appears on many realms' variants (hands on half the Dominions) is generic too.
// Rank marks, the dark rule's signs and a realm's own repeats do not count; each realm counts once per figure.
const SHARED = /^(crown|circlet|coronet|torc|rope|chain|skull|bone|flame|fire|star)$/;
export function variantRecurrence(realms = RULES.realms, tags = Object.keys(realms), limit = Math.max(4, Math.round(tags.length / 10))) {
  const count = new Map();
  for (const tag of tags) {
    const r = realms[tag];
    if (!r?.ideology) continue;
    const words = new Set();
    for (const [g, v] of Object.entries(r.ideology)) {
      const arms = figureText(g === r.start ? r.arms : v.arms);
      for (const w of arms.match(new RegExp(FIGURE.source, 'gi')) ?? []) words.add(w.toLowerCase().replace(/'s$/, '').replace(/s$/, ''));
    }
    for (const w of words) if (!SHARED.test(w)) count.set(w, [...(count.get(w) ?? []), tag]);
  }
  return [...count.entries()].filter(([, t]) => t.length > limit).map(([w, t]) => `${w}: on ${t.length} realms' flags (limit ${limit}): ${t.join(' ')}`);
}

// The lead's read of the answer-152 set (22 November 2026) found what the lints passed; these four checks catch it.
// Rank marks are set aside: the families' crowns, Kusion's rope crown, the West's torc and Aenor's gold chain (part of Aenor's accepted arms).
const RANK_PHRASE = /\b(crown twisted of [^;,]*|rope circlet[^;,]*|rope loops?[^;,]*|gold chain of joined round links[^;,]*|Aenor's chain)/gi;
// One charge type per word family: plural to singular, and synonyms the eye reads as the same thing.
const SAME = { fire: 'flame', 'watch-fire': 'flame', torch: 'flame', boat: 'ship', hull: 'ship', sail: 'ship', cord: 'knot', rope: 'knot', 'wax seal': 'seal', lighthouse: 'tower', keep: 'tower', head: '', winged: '' };
const one = (w) => {
  w = w.toLowerCase().replace(/'s$/, '');
  if (w.endsWith('ves')) w = `${w.slice(0, -3)}f`;
  else if (/(sh|ch|x|ss)es$/.test(w)) w = w.slice(0, -2);
  else if (/s$/.test(w) && !/(us|ss)$/.test(w)) w = w.slice(0, -1);
  return SAME[w] ?? w;
};
// "with no eye, whiskers or inner lines" names no figure; a wax seal is a charge of its own for the repeat check.
const figs = (s) => new Set(((figureText(s).replace(/\bno eye[^;,]*/gi, '').replace(/\bwax seal\b/gi, 'wax-seal').replace(RANK_PHRASE, '').replace(RANK, '').match(new RegExp(`${FIGURE.source}|wax-seal`, 'gi')) ?? []).map(one)).filter(Boolean));
// 1. The same charge type in any number or position across a realm's governments (answer 147, "That adds nothing"): two governments whose
// figures (rank marks set aside) are the same set fail, whatever the count, pose, colour or added crown; and one figure may stand in at most
// two of the four governments. Locked realms are the owner's approved drawings and are skipped.
export function lintVariantRepeat(realms = RULES.realms, tags = Object.keys(realms)) {
  const out = [];
  for (const tag of tags) {
    const r = realms[tag];
    if (!r?.ideology || r.locked || r.pending) continue;
    // The lead's narrowing (answers 136 and 137: variants close to the arms are wanted; answer 147 refuses only a change that adds nothing):
    // two governments fail when they carry the same figures and neither adds a genuine new element (a crown or rank mark, a chain); a count,
    // pose, position, cut or colour swap is not one. A new figure (held by, set with, turned dark with a new sign) makes the sets differ.
    const added = (s) => new Set([...(s.match(/\b(crown|circlet|coronet|torc|chain|chained)\b/gi) ?? [])].map((w) => w.toLowerCase().replace(/ed$/, '').replace(/circlet|coronet/, 'crown')));
    const gs = Object.keys(r.ideology).map((g) => { const arms = g === r.start ? r.arms : r.ideology[g].arms; return [g, figs(arms), added(arms)]; });
    for (let i = 0; i < gs.length; i += 1) for (let j = i + 1; j < gs.length; j += 1) {
      const [a, A, X] = gs[i], [b, B, Y] = gs[j];
      const sameFigs = A.size && A.size === B.size && [...A].every((w) => B.has(w));
      const sameMarks = X.size === Y.size && [...X].every((w) => Y.has(w));
      if (sameFigs && sameMarks) out.push(`${tag} ${a} and ${b}: the same charge (${[...A].join(', ')}) with nothing new, only recounted, re-posed, cut or recoloured`);
    }
  }
  return out;
}
// 2. Devices repeated across realms (answers 144 and 152): the same treatment used as a stock mark (a gold ring for Dominion, the torc reused,
// the beast turned upside down for Shadow, a chain) is generic however different the figure under it is.
// A circlet drawn with its points named is a crown; a bare circlet reads as a ring. The torc counts only where it is the charge on the
// ordinary (the West's rank mark set above the arms is the family's crown). Aenor's chain and "chain red" are not chains.
const DEVICES = { 'ring-shaped circlet': /\b(?<!rope )(open circlet|gold circlet|small circlet)\b(?![^;,]*\bpoints\b)/i, torc: /\bon the (pale|fess|bend|chief)[^;]*\btorc\b/i, 'inverted beast': /\b(turned upside down|upside down)\b/i, chain: /(?<!Aenor's )\bchain(ed)?\b(?! red)(?!-red)(?! of joined round links)/i };
export function deviceRecurrence(realms = RULES.realms, tags = Object.keys(realms), limit = Math.max(3, Math.round(tags.length / 15))) {
  const out = [];
  // A stock Dominion layout (the lead's last read): a figure on a gold ordinary with a crown set on the field, the same composition
  // across realms (a gold chief over a crowned field, a gold bend beside a crown). Keyed by the gold ordinary.
  const layout = new Map();
  for (const t of tags) {
    const r = realms[t];
    const a = r?.ideology?.fascism ? (r.start === 'fascism' ? r.arms : r.ideology.fascism.arms) : '';
    const o = /\bgold (chief|bend|pale|fess|chevron)\b/i.exec(a ?? '');
    if (o && /\bcrown\b/i.test(a) && !r.locked) layout.set(o[1].toLowerCase(), [...(layout.get(o[1].toLowerCase()) ?? []), t]);
  }
  for (const [o, ts] of layout) if (ts.length > 3) out.push(`Dominion layout "gold ${o} with a crown": on ${ts.length} realms (limit 3): ${ts.join(' ')}`);
  for (const [name, re] of Object.entries(DEVICES)) {
    const hit = tags.filter((t) => { const r = realms[t]; return r?.ideology && !r.locked && Object.entries(r.ideology).some(([g, v]) => g !== r.start && re.test(v.arms ?? '')); });
    if (hit.length > limit) out.push(`${name}: a variant device on ${hit.length} realms (limit ${limit}): ${hit.join(' ')}`);
  }
  return out;
}
// 3. Terrain as the main charge (K154, flags from culture, not land): a government whose only figures are terrain fails.
const TERRAIN = /^(mountain|peak|hill|volcano|ravine|wave-roundel)$/;
export function lintTerrain(realms = RULES.realms, tags = Object.keys(realms)) {
  const out = [];
  for (const tag of tags) {
    const r = realms[tag];
    if (!r?.ideology || r.locked) continue;
    for (const [g, v] of Object.entries(r.ideology)) {
      const F = [...figs(g === r.start ? r.arms : v.arms)];
      if (F.length && F.every((w) => TERRAIN.test(w))) out.push(`${tag} ${g}: terrain as the main charge (${F.join(', ')})`);
    }
  }
  return out;
}

// Battle banners (owner answer 163: "don't add thin lines and small gemetric things to corners, etc. You have to think that these flags will
// be like shown in battles, so it means they have to be understood from afar."): one bold symbol on bold fields. A thin line, seam, cord,
// hairline stripe or fimbriation fails (under about 1/12 of the flag's height); a small secondary mark fails (under about 1/5 of the height:
// written "small", "tiny", "narrow" or a count of small things); nothing sits in a corner, at an edge or beside the main charge unless it is
// the main charge. Realms the owner approved by name keep their drawings (locked, or approved_163).
const THIN = /\b(seam|seams|thin|narrow|hairline|rope-line|fimbriat\w*|pallet|pallets|stitch\w*|cord(?! of interlaced)|edged (above|below|by) (?!nebuly)\w+)\b/i;
// A small rank mark beside the charge, or a row of many small things, is not read from afar; a single small figure that is the charge is.
const SMALLMARK = /\b((?<!impressed with a )small (gold |pale-gold |tan )?(crown|circlet)|(five|six|seven|eight|nine) small|small (dots|roundels|lozenges|bars|billets|marks|stars|studs))\b/i;
const CORNER = /\b(corner|canton|in the upper (hoist|fly)|at the (fly|hoist)('s)? (top|foot)|, at the fly|at the head of the pale|beside (it|them)|at its brow|on the masthead|in the (red|green|black|blue|grey|gold|white) (above|below) the (bend|fess|chevron))\b/i;
export function lintBanner(realms = RULES.realms, tags = Object.keys(realms)) {
  const out = [];
  for (const tag of tags) {
    const r = realms[tag];
    if (!r?.ideology || r.locked || r.approved_163) continue;
    for (const [g, v] of Object.entries(r.ideology)) {
      const a = g === r.start ? r.arms : v.arms;
      if (!a) continue;
      const hit = [THIN.exec(a)?.[0] && `thin line (${THIN.exec(a)[0]})`, SMALLMARK.exec(a)?.[0] && `small mark (${SMALLMARK.exec(a)[0]})`, CORNER.exec(a)?.[0] && `corner or side mark (${CORNER.exec(a)[0]})`].filter(Boolean);
      if (hit.length) out.push(`${tag} ${g}${g === r.start ? ' (start)' : ''}: ${hit.join('; ')}`);
    }
  }
  return out;
}

export function sheets(field = readJson(FIELD_PATH)) {
  const out = [];
  let n = 0;
  for (const famEntry of field.families) {
    const fam = RULES.families[famEntry.id];
    for (const t of famEntry.treatments) {
      for (let i = 0; i < t.realms.length; i += 2) {
        n += 1;
        const realms = t.realms.slice(i, i + 2);
        out.push({ number: n, family: famEntry.id, family_name: fam.name, treatment: t.id, treatment_name: t.name, method: t.method, realms: realms.map((r) => ({ key: r.key, tag: r.tag, name: r.name, start: r.start })), brief: sheetBrief(fam, t, realms) });
      }
    }
  }
  return out;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const field = readJson(FIELD_PATH);
  let problems = 0;
  for (const f of field.families) for (const t of f.treatments) for (const r of t.realms) {
    const p = lintDesign(r);
    if (p.length) { problems += 1; console.log(`${f.id} ${t.id} ${r.name}: ${p.join(', ')}`); }
  }
  const s = sheets(field);
  console.log(`${s.length} sheets, ${problems} lint findings, longest brief ${Math.max(...s.map((x) => x.brief.length))} characters`);
  if (process.argv.includes('--briefs')) fs.writeFileSync(process.env.BRIEFS_OUT ?? path.join(ROOT, "docs/plans/flags_v2/briefs.json"), JSON.stringify(s, null, 1) + '\n');
}
