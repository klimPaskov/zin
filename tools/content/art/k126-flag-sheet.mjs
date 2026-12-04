// Review sheet of the K126 and K128 flag redraws: per realm one row with the old flag (when there is one), the new candidate cut to 41:26
// at 246x156, and the new flag at the three game sizes (82x52, 41x26, 10x7) shown at native size and, beside them, 10x7 enlarged 8 times
// so its colours can be judged, with the realm's sign text. Reads docs/assets/k126_sign_flags/source_png/<TAG>-v<n>.png.
//   node tools/content/art/k126-flag-sheet.mjs <out.png> <TAG[:n]> [TAG[:n] ...]
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { FLAG_RATIO } from './slice-flags.mjs';
import { jobs } from './k126-flag-jobs.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const [out, ...specs] = process.argv.slice(2);
const job = new Map(jobs().map((j) => [j.tag, j]));
const ADD = new Map(JSON.parse(readFileSync(path.join(ROOT, 'tools/content/data/world/heraldry_additions.json'), 'utf8')).designs.map((d) => [d.tag, d]));
const HER = new Map(JSON.parse(readFileSync(path.join(ROOT, 'tools/content/data/world/heraldry.json'), 'utf8')).countries.map((d) => [d.tag, d]));
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

async function cut41(src) {
  const { width: W, height: H } = await sharp(src).metadata();
  let box = { left: 0, top: 0, width: W, height: H };
  if (W / H > FLAG_RATIO) { const w = Math.round(H * FLAG_RATIO); box = { left: Math.floor((W - w) / 2), top: 0, width: w, height: H }; }
  else if (W / H < FLAG_RATIO) { const h = Math.round(W / FLAG_RATIO); box = { left: 0, top: Math.floor((H - h) / 2), width: W, height: h }; }
  return sharp(src).extract(box).resize(492, 312, { fit: 'fill', kernel: 'lanczos3' }).png().toBuffer();
}
const size = (buf, w, h) => sharp(buf).resize(w, h, { fit: 'fill', kernel: 'lanczos3' }).png().toBuffer();

const ROW = 176, COLS = 1180, rows = [];
for (const spec of specs) {
  const [tag, n = '1'] = spec.split(':');
  const src = path.join(ROOT, `docs/assets/k126_sign_flags/source_png/${tag}-v${n}.png`);
  if (!existsSync(src)) { console.log(`skip ${tag}: no ${src}`); continue; }
  const j = job.get(tag);
  const preview = await cut41(src);
  // K126_OLD_DIR: where the flags before the redraw are (once the previews are replaced, a copy of them from git).
  const oldFile = j?.addition ? null : path.join(process.env.K126_OLD_DIR ?? path.join(ROOT, 'art/source/flags/k68'), `realm-flags-k68-${tag}.png`);
  const comps = [];
  if (oldFile && existsSync(oldFile)) comps.push({ input: await size(readFileSync(oldFile), 246, 156), left: 8, top: 10 });
  comps.push({ input: await size(preview, 246, 156), left: 262, top: 10 });
  const large = await size(preview, 82, 52), medium = await size(preview, 41, 26), small = await size(preview, 10, 7);
  comps.push({ input: large, left: 520, top: 30 }, { input: medium, left: 612, top: 43 }, { input: small, left: 662, top: 52 });
  comps.push({ input: await sharp(small).resize(80, 56, { kernel: 'nearest' }).png().toBuffer(), left: 684, top: 28 });
  const d = ADD.get(tag) ?? HER.get(tag);
  const sign = d?.sign_device ?? d?.blazon ?? '';
  const words = [];
  let line = '';
  for (const w of `${tag} ${d?.name ?? ''}: ${sign}`.split(' ')) { if ((line + w).length > 52) { words.push(line); line = ''; } line += `${w} `; }
  words.push(line);
  const svg = Buffer.from(`<svg width="${COLS}" height="${ROW}" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#1b1b1d"/>${words.slice(0, 7).map((l, i) => `<text x="780" y="${30 + i * 20}" font-family="Arial" font-size="15" fill="#e8e4da">${esc(l)}</text>`).join('')}<text x="8" y="172" font-family="Arial" font-size="11" fill="#888">${oldFile ? 'old' : 'new realm'}</text><text x="262" y="172" font-family="Arial" font-size="11" fill="#888">new v${n}</text></svg>`);
  rows.push(await sharp(svg).composite(comps).png().toBuffer());
}
const sheet = sharp({ create: { width: COLS, height: ROW * rows.length, channels: 3, background: '#1b1b1d' } }).composite(rows.map((input, i) => ({ input, left: 0, top: i * ROW })));
await sheet.png().toFile(out);
console.log(`wrote ${out} (${rows.length} rows)`);
