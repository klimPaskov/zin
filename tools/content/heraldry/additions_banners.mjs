// The banner colour of each roster addition: the field of its flag, read from the flag's own preview (art/source/flags/additions/), for the
// map colours (lib/map_colours.mjs). The additions have no record in heraldry.json (its generator designs the first 155 realms only); their
// designs are in data/world/heraldry_additions.json, which names the field in words but gives no tincture value.
//   node tools/content/heraldry/additions_banners.mjs            prints how many banners would be written
//   node tools/content/heraldry/additions_banners.mjs --write    writes tools/content/data/world/heraldry_additions_banners.json
// The banner is the most common colour of the picture (16 levels per channel; the average of the pixels in that bin), which is the plain
// ground the designs always have. Deterministic for the same pictures.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const here = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(here, '../../..');
export const OUT = path.join(ROOT, 'tools/content/data/world/heraldry_additions_banners.json');
const DESIGNS = path.join(ROOT, 'tools/content/data/world/heraldry_additions.json');
const CELLS = path.join(ROOT, 'tools/content/data/additions-flags-cells.json');
const SHIFT = 4;

/** The ground colour of a flag picture as '#rrggbb'. */
export async function groundOf(file) {
  const { data, info } = await sharp(file).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const bins = new Map();
  for (let i = 0; i < data.length; i += info.channels) {
    const r = data[i], g = data[i + 1], b = data[i + 2], k = ((r >> SHIFT) << 8) | ((g >> SHIFT) << 4) | (b >> SHIFT);
    const e = bins.get(k) ?? bins.set(k, [0, 0, 0, 0]).get(k);
    e[0]++; e[1] += r; e[2] += g; e[3] += b;
  }
  const [, [n, r, g, b]] = [...bins.entries()].sort((p, q) => (q[1][0] - p[1][0]) || (p[0] - q[0]))[0];
  return `#${[r, g, b].map(v => Math.round(v / n).toString(16).padStart(2, '0')).join('')}`;
}

export async function banners() {
  const cells = JSON.parse(readFileSync(CELLS, 'utf8')), designs = JSON.parse(readFileSync(DESIGNS, 'utf8')).designs;
  const out = {};
  for (const d of designs) {
    const cell = cells.find(c => c.tag === d.tag);
    const file = cell && path.join(ROOT, 'art/source/flags', `${cell.sheet}.png`);
    if (!file || !existsSync(file)) throw new Error(`${d.tag} ${d.name}: no flag preview to read the banner from`);
    out[d.tag] = await groundOf(file);
  }
  return out;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const doc = { schema: 1, note: 'The ground colour of each roster addition\'s flag (tools/content/heraldry/additions_banners.mjs --write), by tag; the map colours start from it.', banners: await banners() };
  if (process.argv.includes('--write')) writeFileSync(OUT, `${JSON.stringify(doc, null, 1)}\n`);
  console.log(`${Object.keys(doc.banners).length} banners${process.argv.includes('--write') ? ' written' : ''}`);
}
