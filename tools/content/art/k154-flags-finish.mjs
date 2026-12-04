// Finishes the K154 banners that pass the lead's verdicts (docs/plans/flags_k154/design_rows.md; heraldry/k154_designs.mjs).
// The K154 banners are drawn four to an image (docs/assets/k154_middle_lands/source_png/<sheet>-v<n>.png) and cut one flag per file
// by crop only into docs/assets/k154_middle_lands/cells/<TAG>-v<n>.png; each cell is imported, validated, previewed and reviewed through
// hoi4_imagegen. From each reviewed cell this cuts the tracked 492x312 preview (art/source/flags/k68/realm-flags-k68-<TAG>.png for a
// roster realm, art/source/flags/additions/realm-flags-add-<TAG>.png for a roster addition), mirrors it into the art store when the
// store exists (the replaced store file is kept in raw/flags/k68-superseded/), sets the new design hash on the realm's cells in
// tools/content/data/realm-flags-cells.json and additions-flags-cells.json, and appends the generation and review lines to
// art/source/provenance.jsonl (append only: earlier lines are never rewritten).
//   node tools/content/art/k154-flags-finish.mjs [--apply] [--only TAG,TAG]
import { readFileSync, writeFileSync, existsSync, mkdirSync, copyFileSync, appendFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { FLAG_RATIO } from './slice-flags.mjs';
import { ART } from '../lib/paths.mjs';
import { K154_ADAPT } from '../heraldry/k154_designs.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const ASSETS = path.join(ROOT, 'docs/assets/k154_middle_lands');
const OUT_DIR = path.join(ROOT, 'art/source/flags/k68');
const ADD_DIR = path.join(ROOT, 'art/source/flags/additions');
const rel = (p) => path.relative(ROOT, p).replaceAll('\\', '/');
const sha = (f) => createHash('sha256').update(readFileSync(f)).digest('hex');

// tag -> the sheet it was drawn on, the cell version, its approval id and a review note. Filled as each banner passes review.
export const INSTALLED = {
  // Eilaar (K178): one flag to an image, drawn on the lead's accepted row of 15 November 2026 after the build stopped for want of it.
  ELR: { sheet: 'ELR', n: 1, approval: 'apr-347f8931d16c58fa', note: 'House Heskdal\'s ice-crown alone in strait blue on Leren silver, the younger sceptre of the union in bend behind it, a slate border of mast-tally notches: the crown that left the Leren union in 4A 1698.' },
  // The Middle Lands, first turn (15 November 2026): the ten the lead confirmed to install as drawn, less Etzurrin, whose knot is redrawn.
  ORH: { sheet: 'MLA', n: 1, approval: 'apr-0ea7ebd39e4d7c46', note: 'Aenor\'s lamp-crown large across the division over five roundels for the five houses, charter border; it replaces the steering-oar (the stranger\'s test).' },
  ARO: { sheet: 'MLB', n: 1, approval: 'apr-a64063d3da6057f7', note: 'The cracked grave-slab with the ear of barley rising through it, under Aen\'s label, within the charter border; the ear alone was a plant.' },
  BLO: { sheet: 'MLB', n: 1, approval: 'apr-23deb74160750f6d', note: 'The raid-hide on its antler frame with one red drop and the three-knot cord, within an antler-bone nebuly border; it replaces the oak leaf.' },
  BEK: { sheet: 'MLB', n: 1, approval: 'apr-8a479e92e770accf', note: 'The hooped powder-keg with its fuse cut short over a dovetailed base with three reckoning-notches: the current keg, enriched.' },
  BRR: { sheet: 'MLB', n: 1, approval: 'apr-c8ebb35edf177c98', note: 'The shuttered lantern with the crown of bent iron above it over a potenty warren base: the current lantern, enriched.' },
  HRN: { sheet: 'MLE', n: 1, approval: 'apr-34c9b540840be86f', note: 'The Raven clan\'s war-drum with its knotted cord within a gold nebuly border: the current drum, enriched.' },
  KLU: { sheet: 'MLF', n: 1, approval: 'apr-d2b3154363a10610', note: 'The goblin war-helm hung from its ring under Aen\'s label within a narrow border. The helm hangs upright where the sign hangs it upside down; the lead accepted it as drawn.' },
  KRR: { sheet: 'MLG', n: 1, approval: 'apr-85dd288fa2bc3969', note: 'The square spiral runs from the gap in the coin-tan border to the gold coin at its heart: the current mark, joined to its border.' },
  KUN: { sheet: 'MLG', n: 1, approval: 'apr-b341091ca51bf715', note: 'The Deep King\'s circlet over a dovetailed stone base with the sealed Sea-Door; it replaces the band of sea under the crown.' },
  // The Middle Lands, second turn (the lead's verdicts of 15 November 2026): the seventeen confirmed; Konori keeps its horse head and
  // Safeton's redo waits.
  LER: { sheet: 'MLN', n: 3, approval: 'apr-9dedbea1ea9bb2e7', note: 'Two different crowns, the prow-crown and the ice-crown, joined by a gold ring on blue and silver halves, a pearl band along the base; it replaces the whale flukes.' },
  ANR: { sheet: 'MLI', n: 2, approval: 'apr-3edb384fc6e80b5b', note: "The rangers' strung bow, the arrow pointing down into the boundary line, the water jar, a knotted root-work border; it replaces the tree." },
  HIR: { sheet: 'MLI', n: 2, approval: 'apr-477683b1731af3f8', note: "A giant's hand raising the notched dike-stone of the Eldest Cairn over an arched base with a scale band." },
  DNL: { sheet: 'MLI', n: 2, approval: 'apr-e3922e6415083747', note: "The open hand with one beech leaf, the Staying's answer, over three grave-mounds and a chain band; it replaces the beech on the mound." },
  NRV: { sheet: 'MLJ', n: 2, approval: 'apr-48d1319c3f2be7e6', note: "The moving hall's carved gable-beast over two carrying-poles within a pegged silver border; it replaces the leaning pine." },
  OTR: { sheet: 'MLJ', n: 2, approval: 'apr-657f6e367f9b2bfc', note: 'The open hand raising the spring egg on the grey pale, the rudder-pin in base, a running-stitch border; it replaces the rudder.' },
  SEL: { sheet: 'MLK', n: 2, approval: 'apr-a19540864dde7dd0', note: 'Three arrows bound point-down with a gold withy within the charter border; it replaces the Moot Tree.' },
  SKO: { sheet: 'MLN', n: 3, approval: 'apr-624e779c9c43f8c5', note: 'The war-cleaver standing on a raguly base with the empty pay-pouch on a cord; it replaces the horned cairn.' },
  VAE: { sheet: 'MLK', n: 2, approval: 'apr-7d3602802478c8c4', note: "The wreckers' knife point-down over the corded bale, a chain band; it replaces the conch." },
  MAG: { sheet: 'MLK', n: 2, approval: 'apr-0792e755647e1911', note: 'Seven house-signs, a bell for the Kindred Song in place of the harp, round the fallen bough, within silver interlaced tracery.' },
  DLD: { sheet: 'MLL', n: 2, approval: 'apr-05fe31d31a7ff93c', note: 'The open square holt-door on gold steps with the cup of cider, within a notched gold border; it replaces the round door in a hill.' },
  KIL: { sheet: 'MLL', n: 2, approval: 'apr-d97ba831c0facd64', note: 'The felling axe bound shut over roots and the fallen bough, within a gold border; it replaces the eldest tree.' },
  NOH: { sheet: 'MLL', n: 2, approval: 'apr-876e6788414e8844', note: 'The horse-tail death-spear with the Hunhun saddle at the upper hoist, over a stepped gold base: the current spear, enriched.' },
  ETZ: { sheet: 'MLL', n: 2, approval: 'apr-edc6ead4e5a0fc85', note: "The standing stone bound with red cords, the covens' plain three-loop knot, a bead hem; it replaces the heron." },
  HNH: { sheet: 'MLM', n: 2, approval: 'apr-cd20c94816bbd84d', note: 'The leaping banner-mare, now with her empty saddle: the current flag, enriched.' },
  KIN: { sheet: 'MLM', n: 2, approval: 'apr-ea2d1abfae694efd', note: 'The ember crest, now gripped by small iron tongs: the current flag, enriched.' },
  CUR: { sheet: 'MLN', n: 3, approval: 'apr-c83a8c4a89346f3f', note: 'The gold-edged cord with the black knot and a small red second knot over a looped dark base: the current flag, enriched.' },
};

// The asset check counts a provenance line as a generation only when it carries the prompt text (lib/asset_sources.mjs).
const promptOf = (plan) => JSON.parse(readFileSync(path.join(ROOT, '.hoi4-imagegen/plans', `${plan}.json`), 'utf8')).prompt.text;

async function cut(src, out) {
  const { width: W, height: H } = await sharp(src).metadata();
  let box = { left: 0, top: 0, width: W, height: H };
  if (W / H > FLAG_RATIO) { const w = Math.round(H * FLAG_RATIO); box = { left: Math.floor((W - w) / 2), top: 0, width: w, height: H }; }
  else if (W / H < FLAG_RATIO) { const h = Math.round(W / FLAG_RATIO); box = { left: 0, top: Math.floor((H - h) / 2), width: W, height: h }; }
  await sharp(src).extract(box).resize(492, 312, { fit: 'fill', kernel: 'lanczos3' }).png({ compressionLevel: 9 }).toFile(out);
  return `${W}x${H}`;
}

// The cell maps take the design hashes the generators wrote; both maps are passed through recell, which a commit can also apply to the
// committed version of a map so that another lane's uncommitted edits to it stay out of this change.
const designs = new Map([
  ...JSON.parse(readFileSync(path.join(ROOT, 'tools/content/data/world/heraldry.json'), 'utf8')).countries,
  ...JSON.parse(readFileSync(path.join(ROOT, 'tools/content/data/world/heraldry_additions.json'), 'utf8')).designs,
].map((d) => [d.tag, d.design_hash]));
export const recell = (text, tags, indent) => `${JSON.stringify(JSON.parse(text).map((c) => (tags.has(c.tag) ? { ...c, design: designs.get(c.tag), accepted: true } : c)), null, indent)}\n`;
export const CELL_FILES = { 'tools/content/data/realm-flags-cells.json': 2, 'tools/content/data/additions-flags-cells.json': 1 };

const apply = process.argv.includes('--apply');
const only = process.argv.includes('--only') ? new Set(process.argv[process.argv.indexOf('--only') + 1].split(',')) : null;
const at = new Date().toISOString(), prov = [], done = [];
const ledger = new Map(readFileSync(path.join(ROOT, '.hoi4-imagegen/ledger.jsonl'), 'utf8').split('\n').filter((l) => l.includes('"generated"') && l.includes('k154_middle_lands.')).map((l) => JSON.parse(l)).map((e) => [e.data.asset, e.data]));
for (const [tag, r] of Object.entries(INSTALLED)) {
  if (only && !only.has(tag)) continue;
  const addition = Boolean(K154_ADAPT[tag]);
  const id = addition ? `realm-flags-add-${tag}` : `realm-flags-k68-${tag}`;
  const src = path.join(ASSETS, 'cells', `${tag}-v${r.n}.png`), out = path.join(addition ? ADD_DIR : OUT_DIR, `${id}.png`);
  const sheet = ledger.get(r.sheet);
  if (!existsSync(src)) throw new Error(`no cell ${src}`);
  if (!sheet) throw new Error(`no generation of sheet ${r.sheet} in the ledger`);
  if (!designs.get(tag)) throw new Error(`${tag} has no design`);
  done.push(tag);
  if (!apply) continue;
  const size = await cut(src, out);
  const store = `${ART}/raw/flags/${addition ? 'additions' : 'k68'}`;
  if (existsSync(`${ART}/raw/flags`)) {
    mkdirSync(store, { recursive: true });
    const old = path.join(store, `${id}.png`), keep = path.join(`${ART}/raw/flags/${addition ? 'additions' : 'k68'}-superseded`, `${id}.png`);
    if (existsSync(old) && !existsSync(keep)) { mkdirSync(path.dirname(keep), { recursive: true }); copyFileSync(old, keep); }
    copyFileSync(out, old);
  }
  const o = rel(out);
  prov.push({ id, out: o, model: sheet.model, provider: sheet.provider, size, via: 'hoi4_imagegen hoi4_image_flag (k154_middle_lands, four flags to an image, cut by crop only)', candidate: sheet.candidate_id, candidate_sha256: sheet.sha256, cell: rel(src), cell_sha256: sha(src), references: sheet.references.map((x) => x.path), prompt: promptOf(sheet.plan_id), prompt_sha256: sheet.prompt_sha256, provider_request_id: sheet.provider_request_id, design: designs.get(tag), at });
  prov.push({ id, out: o, sha256: sha(out), accepted: true, reviewer: 'zin-flags-k154', kind: 'flag', actualSize: '492x312', source_sha256: sha(src), approval_id: r.approval, at, note: `K154 banner of ${tag}, installed on the lead's confirmed verdict (15 November 2026). ${r.note} Tracked file: 492x312 preview; the generated sheet and its cut cell stay in docs/assets/k154_middle_lands (not tracked).` });
}

if (apply && done.length) {
  const tags = new Set(done);
  for (const [f, indent] of Object.entries(CELL_FILES)) {
    const p = path.join(ROOT, f);
    writeFileSync(p, recell(readFileSync(p, 'utf8'), tags, indent));
  }
  const lines = prov.map((x) => JSON.stringify(x)).join('\n');
  appendFileSync(path.join(ROOT, 'art/source/provenance.jsonl'), `${lines}\n`);
  const jp = `${ART}/jobs/provenance.jsonl`;
  if (existsSync(jp)) appendFileSync(jp, `${lines}\n`);
}
console.log(JSON.stringify({ installed: done, apply }));
