// Calibrates the icon style gate (lib/icon_style.mjs) from each family's approved first ten (owner answer 179) and writes the
// family's style anchor: the approved first-ten sheet, the newest drawn version, scaled to 1024 pixels wide, sent with every
// production request of the family (docs/plans/assets_bulk/icon_style/<family>.png). The bounds go to
// docs/plans/assets_bulk/icon_style/bounds.json, with each first-ten sheet judged against its own bounds as a check.
//
//   node tools/content/assets_bulk/icon_style_calibrate.mjs [family ...]       default: every family with a cut first ten
import { readdirSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { itemStyle, boundsFrom, judgeIcons } from '../lib/icon_style.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const PREVIEW = path.join(ROOT, 'docs/assets/assets_bulk/ft_preview');
const RAW = path.join(ROOT, 'docs/assets/assets_bulk/source_png');
export const STYLE_DIR = path.join(ROOT, 'docs/plans/assets_bulk/icon_style');
export const BOUNDS_FILE = path.join(STYLE_DIR, 'bounds.json');

const newestRaw = fam => readdirSync(RAW).filter(n => n.startsWith(`${fam}_first_ten-v`) && n.endsWith('.png')).sort((a, b) => Number(a.match(/-v(\d+)/)[1]) - Number(b.match(/-v(\d+)/)[1])).pop();
const wanted = process.argv.slice(2);
const families = (wanted.length ? wanted : readdirSync(PREVIEW)).filter(f => existsSync(path.join(PREVIEW, f, 'src')) && newestRaw(f));
mkdirSync(STYLE_DIR, { recursive: true });
const all = existsSync(BOUNDS_FILE) ? JSON.parse(readFileSync(BOUNDS_FILE, 'utf8')) : { about: 'Icon style gate bounds per family, from the approved first ten (answer 179). Written by tools/content/assets_bulk/icon_style_calibrate.mjs.', families: {} };
for (const fam of families) {
  const dir = path.join(PREVIEW, fam, 'src');
  const items = [];
  for (const n of readdirSync(dir).filter(x => x.endsWith('.png')).sort()) items.push({ key: n.slice(0, -4), ...(await itemStyle(path.join(dir, n))) });
  const raw = newestRaw(fam);
  const bounds = boundsFrom(items);
  await sharp(path.join(RAW, raw)).resize({ width: 1024 }).png({ compressionLevel: 9 }).toFile(path.join(STYLE_DIR, `${fam}.png`));
  all.families[fam] = { source: `docs/assets/assets_bulk/source_png/${raw}`, anchor: `docs/plans/assets_bulk/icon_style/${fam}.png`, bounds, self_check: judgeIcons(items, bounds) };
  console.log(`${fam}: ${items.length} items from ${raw}; self check ${all.families[fam].self_check.length ? all.families[fam].self_check.join('; ') : 'pass'}`);
}
writeFileSync(BOUNDS_FILE, JSON.stringify(all, null, 1) + '\n');
