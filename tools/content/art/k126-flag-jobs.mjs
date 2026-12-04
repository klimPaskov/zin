// Image briefs for the K126 flag redraws (owner, 13 November 2026: "each flag follows its realm's K68 sign over the old blazon"; canon-art
// audit findings 4.2, 4.3 and 10). One brief per realm of heraldry/sign_designs.mjs, built from its heraldry.json design (blazon, style
// line, tinctures) for hoi4_imagegen's flag family (gpt-6-luna). Deterministic: the same designs give the same briefs and references.
// The frame keeps the K68 banner rules (one undivided field, one appliqued device, no lettering, no cross, star, crescent or eagle, no
// crenellation) but drops the K68 bans on hands, keys, lanterns, tools, knots, stakes and fire that had pushed many signs off their
// banners: each realm draws its sign as named. SIGN_NOTES hold the few drawing notes a sign needs to be read right at 10x7.
//   node tools/content/art/k126-flag-jobs.mjs [--json]     prints the jobs (tag, asset, brief, references)
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SIGN_ROWS } from '../heraldry/sign_designs.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(here, '../../..');
const H = JSON.parse(readFileSync(path.join(ROOT, 'tools/content/data/world/heraldry.json'), 'utf8'));
export const FEATURE = 'k126_sign_flags';
export const K126_KEYS = SIGN_ROWS.map(([key]) => key);
const designs = new Map(H.countries.map((d) => [d.key, d]));
export const K126_TAGS = K126_KEYS.map((k) => designs.get(k).tag);

export const SIGN_NOTES = {
  olen: 'The bird is a small sea-kestrel seen from the side as it hovers, slim pointed wings raised and its tail fanned downward; never an eagle and never spread flat and front-facing.',
  kamu_lamo: 'The hand is a stencilled hand-print, as in a cave painting: the left hand with fingers spread is left in the dark ground colour, outlined by a ragged spray of red ochre around it.',
  nether: 'A five-pointed figure drawn in one unbroken gold line, set inside a ring of small flat flames: the demons\' seal.',
  cursed_lands: 'One simple overhand knot in a single cord that hangs in a loop; no knotwork, no interlace.',
  zols_mistake: 'Three or four thin concentric rings, every ring broken open by one wide gap at the top, the broken ends jagged like cracked stone, a pale grey sigil; never a letter C, never a copyright sign, no rays.',
  orato: 'One single curved signal horn, its wide mouth turned upward, with one short cord tied round its middle; only one horn on the cloth.',
  kea: 'A carved stone water-channel seen from above: one stream of water runs in from the bottom and divides at a stone wedge into two parallel streams that run on side by side to the top, wavy water lines inside each; never a letter Y, never a fork with spreading arms.',
  goldoroth: 'A plain heavy crown of three points with a small pale stone at its front; no lilies, no jewels beyond the one stone.',
  safeton: 'The boat lies upside down like an overturned hull on a beach: its straight deck edge along the bottom, its rounded keel arching upward at the top, seen from the side, long and low, filling only half the height and well clear of every edge; never an upright boat with its ends curving up.',
  portogalor: 'The hull is upside down, keel upward, seen from the side, with a row of small red oar-ports along its side; nothing else on the cloth, no rays and no lines spreading from it.',
  orewele: 'One single black lump of iron falling slantwise with one long red flame-tail streaming behind it; only one stone on the cloth, never a second small one.',
  bloody_forest: 'The oak leaf is one solid flat red shape with lobed edges and a stem, never woven, plaited or interlaced; one round red drop falls from its tip.',
  dun: 'A ship seen from the side under one square sail, the sail divided down the middle, red on one half and white on the other.',
  erco: 'A diadem of seven points shown upside down, its points hanging downward.',
  rhachia: 'A simple seated clay figurine, wide-hipped and armless, as a flat cut-cloth silhouette.',
  yavieth: 'A single large pointed dragon scale, point down, above three small mountain spurs; not a leaf.',
  pollos: 'Three keys hanging from one ring, all three with their bits downward.',
  burrikkrit: 'A boxy iron lantern with shutters, one shutter open on a yellow light.',
};

const tinctures = (d) => {
  const out = [];
  const add = (t) => { if (t?.name && !out.some((x) => x.name === t.name)) out.push(t); };
  for (const t of d.field.tinctures) add(t);
  add(d.primary_charge.tincture);
  for (const m of d.marks ?? []) add(m.tincture);
  return out;
};

export function briefOf(key) {
  const d = designs.get(key);
  const colours = tinctures(d).map((t) => `${t.name} ${t.hex}`).join(', ');
  return [
    `A flat medieval embroidered silk banner of ${d.name}, a realm of the ${d.region_name.replace(/^The /, '')}, filling the whole frame edge to edge: one flat front-facing cloth, no pole, fold, waving, shadow, frame or background.`,
    'The cloth is one undivided piece of single-colour dyed wool with no stripes, bands or divisions. One bold appliqued cut-cloth device with a couched gold or silver thread outline, centred, filling about half the height, stylised like a medieval armorial: flat colours, no painted shading, no fine illustration, readable at 10 by 7 pixels.',
    `Blazon (the realm's own sign, drawn as named): ${d.blazon}`,
    SIGN_NOTES[key] ?? '',
    // The K68 field ruling (one undivided cloth) replaces the culture's ground clause, which can name stripes or a counterchanged band.
    // The interlaced hand draws knotwork, which the K53 and K68 rulings forbid on a banner: its realms take a flat stamped hand instead.
    d.style_text.replace(/; its ground: .*$/, '; its ground: the plain undivided cloth.').replace(/its devices built from one band woven over and under itself, like a knotted cord or a basket-work/, 'its devices stamped as bold, flat silhouettes, never woven or interlaced'),
    `Colours: ${colours}; at most four flat colours plus gold or silver thread.`,
    'No text, letters, numbers or runes; no cross, star, crescent or eagle; no real flag or coat of arms; no crenellated, stepped, toothed or battlemented edge; no second device, no repeated motif and no pattern on the ground.',
  ].filter(Boolean).join(' ');
}

// Style anchors: two accepted K68 banners of the realm's own culture that keep their design (not in this redraw), else of its family,
// so the hand and hem match the culture's other flags. The brief names the device, so the anchors give only the cloth and the hem.
export function referencesOf(key) {
  const d = designs.get(key), skip = new Set(K126_KEYS);
  const file = (x) => `art/source/flags/k68/realm-flags-k68-${x.tag}.png`;
  const pool = (pred) => H.countries.filter((x) => !skip.has(x.key) && pred(x) && existsSync(path.join(ROOT, file(x)))).sort((a, b) => a.tag.localeCompare(b.tag));
  const picks = [...pool((x) => x.culture === d.culture), ...pool((x) => x.family === d.family && x.culture !== d.culture), ...pool((x) => x.region === d.region && x.family !== d.family)].slice(0, 2);
  return picks.map((x) => ({ path: file(x), role: 'style_anchor' }));
}

// The 19 realms of K128 (border revision 3; briefs docs/plans/new_peoples/04_flags_and_portraits.md) draw their sign the same way. Their
// designs are roster additions (heraldry_additions.json, additions_designs.mjs); the colours and notes below come from that brief.
const ADD = JSON.parse(readFileSync(path.join(ROOT, 'tools/content/data/world/heraldry_additions.json'), 'utf8')).designs;
const ROSTER = JSON.parse(readFileSync(path.join(ROOT, 'tools/content/data/world/roster.json'), 'utf8')).realms;
const decisionOf = new Map(ROSTER.map((r) => [r.tag, r.source?.decision ?? null]));
export const K128_TAGS = ADD.filter((d) => decisionOf.get(d.tag) === 'K128').map((d) => d.tag);
export const K128_NOTES = {
  UNS: 'Tarnished silver #9a9a8c on lake-black #1e2626: five upright stakes in a straight row with flat still water held behind them; never broken rings.',
  KVT: 'Ice white #dfe6ea on loch blue #3f6a80: an empty sledge seen from the side.',
  SNR: 'Bone white on crag grey #6a6a62: a rope cut through, its two ends apart, above a falling stone.',
  VDN: 'Green and black on ash grey #7a7670: a small green seedling rising from a cut black stump.',
  RIX: 'Lichen yellow #b8a848 on dusk grey: two jagged crags of different heights, a rope sagging in a deep curve between their peaks, and one small lamp hanging from the lowest point of the rope; never a straight bar, never like a balance or scales; no wall and no masonry.',
  SKB: 'The whole device is one flat hoard-gold silhouette: a raised clawed goblin fist, wrist included and well inside the cloth, holding up a small closed lamp; the fist is gold like the lamp, never green and never skin-coloured; no crown.',
  LBH: 'A short squat mooring bollard with a few turns of rope round it, the whole device filling only half the height and well clear of every edge; a border of linked rings like mail runs round the cloth.',
  AET: 'One single arrow, point down, laid across one oak leaf.',
  SKO: 'The field is dark earth brown; the device is bone white: a tall cairn of flat stacked stones, each stone a clear separate shape, with a pair of curved goat\'s horns set on its top.',
  GLR: 'A ring of small pale mushroom caps, glowing faintly, on the dark field.',
  GLT: 'A squat caged iron cave-lantern standing upright, and inside its cage, in place of a flame, one small glowing pale-green mushroom cap; never an oil lamp with a spout and handle.',
  LNW: 'A low rounded white island seen from the side, a smooth hump of land on a flat shoreline, with a small lantern hanging above it; never a star, a splash or a shape with points.',
};
const addRefs = (d) => {
  const file = (x) => `art/source/flags/additions/realm-flags-add-${x.tag}.png`;
  const pool = (pred) => ADD.filter((x) => !K128_TAGS.includes(x.tag) && pred(x) && existsSync(path.join(ROOT, file(x)))).sort((a, b) => a.tag.localeCompare(b.tag));
  return [...pool((x) => x.culture === d.culture), ...pool((x) => x.people === d.people && x.culture !== d.culture), ...pool((x) => x.region === d.region && x.people !== d.people)].slice(0, 2).map((x) => ({ path: file(x), role: 'style_anchor' }));
};
const additionJob = (d) => ({ key: d.key, tag: d.tag, asset: d.tag, addition: true, design: d.design_hash, brief: [d.brief, K128_NOTES[d.tag] ?? ''].filter(Boolean).join(' '), references: addRefs(d) });

export const jobs = () => [
  ...K126_KEYS.map((key) => ({ key, tag: designs.get(key).tag, asset: designs.get(key).tag, design: designs.get(key).design_hash, brief: briefOf(key), references: referencesOf(key) })),
  ...ADD.filter((d) => K128_TAGS.includes(d.tag)).map(additionJob),
];

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(here, 'k126-flag-jobs.mjs')) {
  const j = jobs();
  if (process.argv.includes('--json')) console.log(JSON.stringify(j, null, 1));
  else for (const x of j) console.log(`${x.tag} (${x.brief.length} chars) refs ${x.references.map((r) => path.basename(r.path)).join(', ')}`);
}
