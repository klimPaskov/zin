// K126 realm devices (owner, 13 November 2026: "each flag follows its realm's K68 sign over the old blazon"). The canon-art audit
// (docs/plans/canon_art_audit/findings.md 4.2, 4.3, 10) found flags whose device was neither the realm's sign nor anything in its roots:
// the K68 rounds had swapped many signs out because the flag prompt then banned hands, keys, lanterns, tools, knots and stakes. Each
// row below draws the realm's sign (tools/content/data/world/history/<region>.json `sign.device`) as its banner device, in the realm's
// culture palette, on one undivided field (the K68 field ruling). The generator (build_heraldry.mjs) reads SIGN_OVERRIDES before
// K68_OVERRIDES and K65_OVERRIDES, so a realm listed here takes its sign and every other realm keeps its K68 design.
//
// The charge name is written from the sign's own words: sign_check.mjs proves that every content word of each name occurs in that
// realm's sign (device, origin or meaning), and the design meaning is the sign's own `meaning` sentence, read from the history file.
// Each row: [realm key, charge name, charge class, device tincture, plain field tincture, form note or nothing]. The charge id is
// `sign_<key>`. A form note says why a league or confederation draws its sign once (the form check asks for it).
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
export const HISTORY_DIR = path.join(here, '../data/world/history');

export const SIGN_ROWS = [
  // Middle Lands
  ['safeton', "black ship's hull, keel upward", 'ship', 'deep lake', 'pale gold'],
  ['herez', 'great iron key, bit downward', 'token', 'march ochre', 'field green'],
  ['noleksun', 'long-handled ditching spade, blade down, its blade cut in steps', 'tool', 'chalk white', 'palisade brown'],
  ['burrikkrit', 'shuttered iron lantern with one shutter open on a yellow light', 'token', 'salvage gold', 'pit black'],
  ['molot', 'single white path-stake standing crooked in black marsh water', 'token', 'fleece white', 'peat black'],
  // Aenoro (K122, K128: the Oar under the Crown): the Isle Houses' oar under Aenor's five-point lamp-crown, inside the charter border.
  ['orohaf', 'white steering-oar standing upright, blade down', 'tool', 'foam white', 'sea grey', null,
    { secondary: ['five_point_lamp_crown', 'lamp gold'], borrow: ['lake_aenoran:five_point_lamp_crown', 'lake_aenoran:lamp gold'] }],
  ['bloody_forest', 'red oak leaf, stem upward, letting fall one red drop', 'plant', 'redbark', 'antler bone'],
  ['cursed_lands', 'grey cord hanging in a loop, tied in one black knot', 'token', 'undyed wool', 'veil grey'],
  // North Lands
  ['keredor_hellekton', 'double crown of two stacked circlets, the lower silver and the upper gold', 'crown', 'clasp gold', 'deep strait'],
  ['mustnom', "laden pedlar's pack-frame with a white salt-bag tied on top", 'token', 'boss black', 'trade brass'],
  // Cold Lands
  ['portogalor', "black ship's hull turned keel-up, with a row of red oar-ports along its side", 'ship', 'tar', 'salt white'],
  ['orewele', 'black iron stone falling slantwise with a long red flame-tail behind it', 'celestial', 'boss black', 'road moss'],
  // West Lands
  ['kradlon', 'hazel tally-stick broken across, its two halves set apart', 'tool', 'ivory', 'vermilion', "A league of walled towns that keeps one tally: the broken stick is the league's single sign, so the charge is not tripled."],
  ['brundahrim', 'black iron fire-pot hung on a chain, a red fire rising from it', 'vessel', 'iron black', 'rim gold'],
  ['saopon', 'closed book weighted with a black iron ingot', 'tool', 'guild gold', 'ink black', "A league that keeps one book: the weighted book is the league's single sign, so the charge is not tripled."],
  ['varnondor', 'black iron lantern with a white light', 'fire', 'moor brown', 'lime white'],
  ['corogon', 'rolled claim tied with red cord under an unbroken black seal', 'sigil', 'ivory', 'guild blue', "A league of merchant houses sworn on one sealed claim: the claim is single, so the charge is not tripled."],
  // Dark Lands
  ['goldoroth', 'black three-pointed crown of the First Men with a pale stone at its brow', 'crown', 'hold black', 'ash'],
  ['dun', 'black ship with one square sail split down the middle, red on one half and white on the other', 'ship', 'peat', 'bone'],
  // East Lands
  ['kersian', 'tall two-handled water jar with its mouth sealed', 'vessel', 'lake silver-blue', 'quay white'],
  ['azano', 'two halves of a split tally-stick side by side, notched along their edges', 'token', 'bronze', 'seal wax'],
  ['orato', 'curved signal horn with its mouth upward and a cord at its waist', 'token', 'net white', 'dark water'],
  ['plutondo', 'black glass ploughshare, point downward, edged in ember red', 'tool', 'lapis', 'vent ash'],
  ['ostoroth', 'closed lantern with a peaked roof and four pale panes, hung from a ring', 'token', 'lantern amber', 'fish grey'],
  ['erco', 'black iron diadem of seven points turned upside down, its points downward', 'crown', 'lapis', 'flood silt'],
  ['rhachia', 'seated clay mother-figure, wide-hipped and armless', 'token', 'red clay', 'slip white'],
  // Islands of the South
  ['yongyong', 'woven cane fish-trap, long and conical, with its mouth upward', 'tool', 'coral sand', 'frond green'],
  ['kamu_lamo', 'left hand with its fingers spread, inside a ragged cloud of blown red ochre', 'body_part', 'rust', 'cave black'],
  ['kea', 'forked water-channel splitting one stream into two equal streams', 'water', 'loaf cream', 'hearth brown'],
  // Tritons' Islands
  ['the_lens', "long glass-blower's pipe with a round glowing gather of glass at its tip", 'tool', 'sand gold', 'chart teal'],
  ['pollos', 'three keys hanging from one ring with their bits downward', 'token', 'reef coral', 'sand gold'],
  // Ember Lands
  ['nether', 'five-pointed figure drawn in one unbroken line within a ring of fire', 'sigil', 'lava red', 'hall black'],
  ['olen', 'sea-kestrel hanging still in the air with its wings spread and its tail fanned', 'bird', 'sea teal', 'salt white'],
  // Magical Lands
  ['andos_enda', 'slender lake-boat with a tall curled prow, seen from the side and empty', 'ship', 'water silver', 'lake teal', 'A confederation that rows to one court: the Court-Boat is single, so the charge is not tripled.'],
  ['yavieth', 'single shed dragon scale, point down, above the three spurs of Dragon Mountain', 'token', 'keeper silver', 'slope green'],
  // The Dead Lands
  ['zols_mistake', 'broken concentric rings, each ring open on the same side', 'sigil', 'cold grey', 'void black'],
];

// Every realm's sign from the regional histories, keyed by realm key (the roster key of the history's realm name).
export function loadSigns(dir = HISTORY_DIR) {
  const out = new Map();
  for (const f of readdirSync(dir).filter((x) => x.endsWith('.json')).sort()) {
    for (const c of JSON.parse(readFileSync(path.join(dir, f), 'utf8')).countries) if (c.sign) out.set(c.name, c.sign);
  }
  return out;
}

const signs = loadSigns();
const ROSTER = JSON.parse(readFileSync(path.join(here, '../data/world/roster.json'), 'utf8')).realms;
const nameOfKey = new Map(ROSTER.map((r) => [r.key, r.name]));
export const signOf = (key) => signs.get(nameOfKey.get(key)) ?? null;

export const SIGN_CHARGES = Object.fromEntries(SIGN_ROWS.map(([key, name, cls]) => [`sign_${key}`, { id: `sign_${key}`, name, meaning: `${name}, the realm's sign, drawn as one bold cut-cloth emblem`, class: cls }]));

// The optional seventh element adds a secondary charge (`secondary: [charge id, tincture]`) and the borrowings it needs (`borrow`).
export const SIGN_OVERRIDES = Object.fromEntries(SIGN_ROWS.map(([key, , , tincture, field, formNote, extra]) => {
  const sign = signOf(key);
  if (!sign) throw new Error(`sign_designs: ${key} has no sign in the regional histories`);
  return [key, { primary: [`sign_${key}`, tincture, 1], secondary: extra?.secondary ?? null, meaning: sign.meaning, noCrown: true, division: 'plain', field: [field], on: null, ...(formNote ? { form_note: formNote } : {}), ...(extra?.borrow ? { borrow: extra.borrow } : {}) }];
}));
