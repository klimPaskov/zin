// Finishes the K126 flag redraws (each flag follows its realm's sign; heraldry/sign_designs.mjs, art/k126-flag-jobs.mjs).
// From each reviewed hoi4_imagegen candidate (docs/assets/k126_sign_flags/source_png/<TAG>-v<n>.png) it cuts the tracked 492x312
// preview art/source/flags/k68/realm-flags-k68-<TAG>.png, puts the same preview in the art store (<ZIN_ART>/raw/flags/k68/, the file the
// build slices on this machine; the replaced store file is kept in raw/flags/k68-superseded/), sets the new design hash on the realm's
// cell of tools/content/data/realm-flags-cells.json, and appends the generation and review lines to art/source/provenance.jsonl (append
// only: earlier lines are never rewritten). SRR (Sorrolo) keeps its flag, which already draws its sign; only its cell hash follows its
// design, which no longer adapts the sign. The 19 realms of K128 (additions) take their first flags the same way, with new cells.
//   node tools/content/art/k126-flags-finish.mjs [--apply]
import { readFileSync, writeFileSync, existsSync, mkdirSync, copyFileSync, appendFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { FLAG_RATIO } from './slice-flags.mjs';
import { ART } from '../lib/paths.mjs';
import { jobs } from './k126-flag-jobs.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const SRC = path.join(ROOT, 'docs/assets/k126_sign_flags/source_png');
const OUT_DIR = path.join(ROOT, 'art/source/flags/k68');
const ADD_DIR = path.join(ROOT, 'art/source/flags/additions');
const STORE = `${ART}/raw/flags/k68`;
const rel = (p) => path.relative(ROOT, p).replaceAll('\\', '/');
const sha = (f) => createHash('sha256').update(readFileSync(f)).digest('hex');

// tag -> the reviewed candidate (version n), its approval id and a review note. Filled as each redraw passes review.
export const REDRAWN = {
  // K126: the 36 realms of the K68 roster that draw their sign (14 November 2026).
  SFT: { n: 3, approval: 'apr-11c676b9d8d91c35', note: "A dark hull turned keel upward on pale gold (third draft: the first two were drawn right side up); it replaces the sturgeon." },
  HER: { n: 1, approval: 'apr-6f97d642fe62d21b', note: "A great iron key, bit downward, in march ochre on field green; it replaces the upright sword." },
  NOL: { n: 1, approval: 'apr-7105e15939697bed', note: "A long-handled ditching spade, blade down and cut in steps, on palisade brown; it replaces the hare." },
  BRR: { n: 1, approval: 'apr-690f824ccb656cca', note: "A shuttered iron lantern, one shutter open on a yellow light, on pit black; it replaces the crown of bent iron." },
  MOO: { n: 1, approval: 'apr-d3328f2f496f28ef', note: "A white path-stake standing crooked in black marsh water, on peat black; it replaces the straight post." },
  ORH: { n: 1, approval: 'apr-f1b66439f2a078ba', note: "The white steering-oar, blade down, under Aenor's lamp-crown on sea grey (Aenoro); it replaces the seated woman." },
  BLO: { n: 2, approval: 'apr-81e7df9f524979f7', note: "One solid red oak leaf letting fall one red drop, on antler bone (second draft: the first leaf was interlaced); it replaces the raven." },
  CUR: { n: 1, approval: 'apr-b3feb5711f96faec', note: "A grey cord hanging in a loop, tied in one knot, on veil grey; the sign wins over the knot ban." },
  KER: { n: 1, approval: 'apr-977be603929773bc', note: "A double crown of two stacked circlets, silver below and gold above, on deep strait; it replaces the open torc." },
  MUS: { n: 1, approval: 'apr-54ca99317632c2fa', note: "A laden pedlar's pack-frame with a white salt-bag, on trade brass; it replaces the magpie." },
  POT: { n: 2, approval: 'apr-5f2e4e4df953ae01', note: "The Keel-Hall: a black hull keel-up with red oar-ports, on salt white (second draft: the first had rays under it)." },
  ORW: { n: 2, approval: 'apr-f18d04bfc981d26c', note: "The Falling Fire: one black iron stone with a red flame-tail in the warren's ring, on road moss (second draft: the first repeated the stone); it replaces the bog-iron bloom." },
  KRA: { n: 1, approval: 'apr-c1ec3303d666a0b2', note: "A hazel tally-stick broken across, ivory on vermilion; it replaces the crossbow." },
  BRU: { n: 1, approval: 'apr-04c121310dea9d17', note: "A black iron fire-pot on a chain with a red fire rising, on rim gold; it replaces the badger." },
  SAO: { n: 1, approval: 'apr-c7f2ab5a56219b03', note: "A closed book weighted with a black iron ingot, guild gold on ink black; it replaces the carp." },
  VRN: { n: 1, approval: 'apr-d6acce596674ec36', note: "An iron lantern with a white light on lime white; it replaces the hawk." },
  CRG: { n: 1, approval: 'apr-ed3cb1fc042207d9', note: "A rolled claim tied with red cord under an unbroken black seal, on guild blue; it replaces the plain lozenge." },
  GOL: { n: 1, approval: 'apr-e64c445e2bb168eb', note: "The Taken Crown: a black three-pointed crown with a pale stone at its brow, on ash (K79); it replaces the Crown of Broken Blades." },
  DUN: { n: 1, approval: 'apr-f1df833284c0e553', note: "The Turned Sail: a black ship with a red and white sail, on bone; it replaces the crown of bone charms." },
  KRS: { n: 1, approval: 'apr-f5870af8c91bb1c4', note: "A tall two-handled water jar, its mouth sealed, Vale blue on cistern white; it replaces the trout." },
  AZA: { n: 1, approval: 'apr-9f5cb8d7a4520846', note: "Two halves of a split tally-stick, notched, bronze on seal wax; it replaces the tortoise." },
  ORA: { n: 2, approval: 'apr-b2a2e5492bb355aa', note: "One curved signal horn, mouth upward, a cord at its waist, on dark water (second draft: the first doubled the horn); it replaces the gull." },
  PLO: { n: 1, approval: 'apr-cdfc1f641527a7e7', note: "A black glass ploughshare edged in ember red on vent ash, with its culture's wavy band; it replaces the salamander." },
  OST: { n: 1, approval: 'apr-c515bbafab543aab', note: "A closed lantern with a peaked roof and four pale panes hung from a ring, on fish grey; it replaces the conifer." },
  ERC: { n: 1, approval: 'apr-b5471a9de2a7ef14', note: "An iron diadem of seven points turned upside down, on flood silt, with its culture's wavy band; it replaces the upright crown." },
  RHA: { n: 1, approval: 'apr-f0ba843c3d178532', note: "A seated wide-hipped armless clay mother-figure in red clay on slip white; one undivided field, no band." },
  YON: { n: 1, approval: 'apr-87cf6c4411bb978f', note: "A woven cane fish-trap, conical, mouth upward, on frond green; it replaces the spider." },
  KAM: { n: 1, approval: 'apr-25f8a771faab8c8c', note: "A left hand left dark inside a cloud of blown red ochre, on cave black (K86, goblins); it replaces the three waves." },
  KEA: { n: 2, approval: 'apr-c302b4934cd12c63', note: "A channel dividing one stream into two equal streams, on hearth brown (second draft: the first read as a letter); it replaces the terraces." },
  LEN: { n: 1, approval: 'apr-d01bb019ecb095fa', note: "A glass-blower's pipe with a round gather of glass at its tip, sand gold on chart teal; it replaces the gannet." },
  PLL: { n: 1, approval: 'apr-6a8836d7c7cd385a', note: "Three keys hanging from one ring, bits downward, reef coral on sand gold; it replaces the hound." },
  NET: { n: 1, approval: 'apr-3177ac94a3cc152e', note: "The King's seal: a five-pointed figure in one line within a ring of fire, the one pentagram of Aoaz on the demons' banner; it replaces the smoke plume." },
  OLE: { n: 1, approval: 'apr-387ab87d18f0f8b7', note: "A sea-kestrel hovering with wings spread and tail fanned, sea teal on salt white; a small hawk, not an eagle." },
  ANE: { n: 1, approval: 'apr-4cc645bbe326799a', note: "The Court-Boat of Enliras, an empty lake-boat with a curled prow, on lake teal; it replaces the swan." },
  YAV: { n: 1, approval: 'apr-014768a9d7180211', note: "A single shed dragon scale above the three spurs of Dragon Mountain, on slope green; not a leaf." },
  ZOL: { n: 2, approval: 'apr-d4e390297271549e', note: "The Will of Zol: concentric rings broken open at the top with jagged ends, cold grey on void black (second draft: the first read as a copyright sign); it replaces the snapped bar." },
  // K128: the first flags of the 19 realms of border revision 3 (13 November 2026).
  FNV: { n: 1, approval: 'apr-c0458061a8fdd2ca', note: "A silver oak with its roots in the waves on sea green, scale hem." },
  AET: { n: 1, approval: 'apr-d27c47df2df4278b', note: "One silver arrow point-down across one oak leaf on deep green, scale hem." },
  NRV: { n: 1, approval: 'apr-f4cea82b10fc01d9', note: "A dark green pine leaning hard to one side on pale sky blue." },
  SKO: { n: 2, approval: 'apr-dcfd3331b8b1c92e', note: "A bone-white cairn of stacked stones topped with a goat\u2019s horns on earth brown (second draft: the first had the colours inverted)." },
  SNR: { n: 1, approval: 'apr-4cc0bded706bab82', note: "A bone-white rope cut through above a falling stone on crag grey, tassel hem." },
  SKB: { n: 2, approval: 'apr-60dbe71b4063c15b', note: "A hoard-gold goblin fist holding a closed lamp up on cave black (second draft: the first fist was green)." },
  KVT: { n: 1, approval: 'apr-0735eca89b252bf0', note: "An empty ice-white sledge on loch blue, pearl hem." },
  NTL: { n: 1, approval: 'apr-608ccb2e66b9ab14', note: "A pale grey squared building-stone with a chisel mark on vale green, tassel hem." },
  ZRG: { n: 1, approval: 'apr-6fa6d7915c4d19a6', note: "An iron-grey anvil in a mountain notch on ember red, scallop hem." },
  LVF: { n: 1, approval: 'apr-019b3a23b67a16c1', note: "A green cut bough putting out leaves on pale silver." },
  VDN: { n: 1, approval: 'apr-aa1c917c6c7923a5', note: "A green seedling growing from a black stump on ash grey, scale hem." },
  LBH: { n: 2, approval: 'apr-8bc5e484af2e160d', note: "A quay-silver bollard with rope coiled round it on rift teal, mail-ring border (second draft: the first ran edge to edge)." },
  RIX: { n: 2, approval: 'apr-c3f22faf12f868fd', note: "A lamp hanging from a rope sagging between two crags, lichen yellow on dusk grey (second draft: the first read as a balance)." },
  GLT: { n: 2, approval: 'apr-c9f98c3f9cf21719', note: "A caged cave-lantern whose light is a glowing mushroom cap, on river brown (second draft: the first was a forbidden oil lamp)." },
  ELL: { n: 1, approval: 'apr-4d0da1d9ab6471d1', note: "Three silver reeds over still water on lake green, pearl hem." },
  GLR: { n: 1, approval: 'apr-e15fcd7bef4d8838', note: "A ring of pale glowing caps on a black-green ground." },
  LNW: { n: 2, approval: 'apr-dde605506e9b403c', note: "A low white island under a hanging lantern on rift teal (second draft: the first island read as a star)." },
  NMR: { n: 1, approval: 'apr-0ebc6a132f6f6fe2', note: "A silver heron in reeds on marsh green." },
  UNS: { n: 1, approval: 'apr-c539d642ede7596c', note: "Five tarnished-silver weir-stakes holding back still water on lake-black, vine hem." },
};

async function cut(src, out) {
  const { width: W, height: H } = await sharp(src).metadata();
  let box = { left: 0, top: 0, width: W, height: H };
  if (W / H > FLAG_RATIO) { const w = Math.round(H * FLAG_RATIO); box = { left: Math.floor((W - w) / 2), top: 0, width: w, height: H }; }
  else if (W / H < FLAG_RATIO) { const h = Math.round(W / FLAG_RATIO); box = { left: 0, top: Math.floor((H - h) / 2), width: W, height: h }; }
  await sharp(src).extract(box).resize(492, 312, { fit: 'fill', kernel: 'lanczos3' }).png({ compressionLevel: 9 }).toFile(out);
  return `${W}x${H}`;
}

const apply = process.argv.includes('--apply');
const job = new Map(jobs().map((j) => [j.tag, j]));
const at = new Date().toISOString(), prov = [], done = [];
// --only TAG,TAG finishes those flags alone (a later batch must not append the provenance of an earlier one twice).
const only = process.argv.includes('--only') ? new Set(process.argv[process.argv.indexOf('--only') + 1].split(',')) : null;
for (const [tag, r] of Object.entries(REDRAWN)) {
  if (only && !only.has(tag)) continue;
  const j = job.get(tag);
  if (!j) throw new Error(`${tag} is not a K126 sign realm or a K128 realm`);
  // The K128 realms are roster additions: their flags live with the other additions' flags (art/source/flags/additions).
  const id = j.addition ? `realm-flags-add-${tag}` : `realm-flags-k68-${tag}`, src = path.join(SRC, `${tag}-v${r.n}.png`), out = path.join(j.addition ? ADD_DIR : OUT_DIR, `${id}.png`);
  if (!existsSync(src)) throw new Error(`no source ${src}`);
  done.push(tag);
  if (!apply) continue;
  const size = await cut(src, out);
  if (!j.addition && existsSync(STORE)) {
    const old = path.join(STORE, `${id}.png`), keep = path.join(`${ART}/raw/flags/k68-superseded`, `${id}.png`);
    mkdirSync(path.dirname(keep), { recursive: true });
    if (existsSync(old) && !existsSync(keep)) copyFileSync(old, keep);
    copyFileSync(out, old);
  }
  // The additions' flags are mirrored into the art store as well (raw/flags/additions), the folder a build on this machine reads first.
  if (j.addition && existsSync(`${ART}/raw/flags`)) { mkdirSync(`${ART}/raw/flags/additions`, { recursive: true }); copyFileSync(out, path.join(`${ART}/raw/flags/additions`, `${id}.png`)); }
  const o = rel(out);
  prov.push({ id, out: o, model: 'gpt-6-luna', provider: 'chatgpt_login', size, via: `hoi4_imagegen hoi4_image_flag (k126_sign_flags, ${j.addition ? 'K128 sign flag' : 'K126 sign redraw'})`, candidate: `k126_sign_flags.${tag}-v${r.n}`, candidate_sha256: sha(src), references: j.references.map((x) => x.path), prompt: j.brief, design: j.design, at });
  prov.push({ id, out: o, sha256: sha(out), accepted: true, reviewer: 'zin-k79-k86-flags', kind: 'flag', actualSize: '492x312', source_sha256: sha(src), approval_id: r.approval, at, note: `${j.addition ? `K128 first flag of ${tag}` : `K126 redraw of ${tag}`}: the banner draws the realm's sign. ${r.note} Tracked file: 492x312 preview; the ${size} generated source stays in docs/assets/k126_sign_flags/source_png (not tracked).` });
}

const designs = new Map([
  ...JSON.parse(readFileSync(path.join(ROOT, 'tools/content/data/world/heraldry.json'), 'utf8')).countries,
  ...JSON.parse(readFileSync(path.join(ROOT, 'tools/content/data/world/heraldry_additions.json'), 'utf8')).designs,
].map((d) => [d.tag, d.design_hash]));
const nameOf = new Map(JSON.parse(readFileSync(path.join(ROOT, 'tools/content/data/world/roster.json'), 'utf8')).realms.map((r) => [r.tag, r.name]));
const recell = new Set([...done, 'SRR']);
if (apply) {
  const cellsFile = path.join(ROOT, 'tools/content/data/realm-flags-cells.json');
  const cells = JSON.parse(readFileSync(cellsFile, 'utf8')).map((c) => (recell.has(c.tag) ? { ...c, design: designs.get(c.tag), accepted: true } : c));
  // A K128 realm has no cell yet: its flag gets one, a one-flag sheet like every addition's.
  for (const tag of done) if (job.get(tag).addition && !cells.some((c) => c.tag === tag)) cells.push({ sheet: `additions/realm-flags-add-${tag}`, index: 0, row: 0, col: 0, rows: 1, tag, name: nameOf.get(tag), design: designs.get(tag), accepted: true });
  writeFileSync(cellsFile, `${JSON.stringify(cells, null, 2)}\n`);
  // The additions' own cell record (additions-flags-cells.json, read by additions_banners.mjs): the K128 cells are appended at its end,
  // so the entries already there (and any other lane's edits to them) stay as they are.
  const addFile = path.join(ROOT, 'tools/content/data/additions-flags-cells.json');
  const addCells = JSON.parse(readFileSync(addFile, 'utf8'));
  for (const tag of done) if (job.get(tag).addition) {
    const cell = { sheet: `additions/realm-flags-add-${tag}`, index: 0, row: 0, col: 0, rows: 1, tag, name: nameOf.get(tag), design: designs.get(tag), accepted: true };
    const i = addCells.findIndex((c) => c.tag === tag);
    if (i < 0) addCells.push(cell); else addCells[i] = cell;
  }
  writeFileSync(addFile, `${JSON.stringify(addCells, null, 1)}\n`);
  const lines = prov.map((x) => JSON.stringify(x)).join('\n');
  if (lines) {
    appendFileSync(path.join(ROOT, 'art/source/provenance.jsonl'), `${lines}\n`);
    const jp = `${ART}/jobs/provenance.jsonl`;
    if (existsSync(jp)) appendFileSync(jp, `${lines}\n`);
  }
}
console.log(JSON.stringify({ redrawn: done, recelled: [...recell], apply }));
