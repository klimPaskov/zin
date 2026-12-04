// Game-size contact sheet of portrait redraws (docs/plans/owner_review_20261105/portraits_plan.md), for review beside vanilla.
//   node tools/content/art/portrait-redraw-sheet.mjs <out.png> <picture.png>... [--vanilla N]
// Each picture is framed exactly as the builder frames it (lib/portrait_frame.mjs framePortrait on the whole picture) and shown at
// 156 x 210, the leader size, with its measured headroom, face share and eye line printed to stdout as JSON. The first N (default 4)
// installed vanilla leader portraits of the kit's reference shelf close the row for comparison. Writes nothing else.
import sharp from 'sharp';
import path from 'node:path';
import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { framePortrait, LEADER } from '../lib/portrait_frame.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const SHELF = path.join(here, '../../../.claude/skills/hoi4-feature-assets/assets/vanilla_reference/portraits/leaders');
const args = process.argv.slice(2), vi = args.indexOf('--vanilla');
const nVanilla = vi >= 0 ? Number(args.splice(vi, 2)[1]) : 4;
const [out, ...pictures] = args;
const tiles = [], report = [];
for (const p of pictures) {
  const f = await framePortrait(p);
  tiles.push(await sharp(f.rgba, { raw: { width: LEADER.width, height: LEADER.height, channels: 4 } }).png().toBuffer());
  report.push({ picture: path.basename(p), regen: f.regen, headroom: +f.measure.headroom.toFixed(3), face: +f.measure.faceWidth.toFixed(3), eyeLine: +f.measure.eyeLine.toFixed(3) });
}
for (const v of readdirSync(SHELF).filter(f => f.endsWith('.png')).sort().slice(0, nVanilla)) tiles.push(await sharp(path.join(SHELF, v)).resize(LEADER.width, LEADER.height, { fit: 'cover' }).png().toBuffer());
const cols = Math.min(tiles.length, 10), rows = Math.ceil(tiles.length / cols), gap = 6;
await sharp({ create: { width: cols * (LEADER.width + gap) + gap, height: rows * (LEADER.height + gap) + gap, channels: 3, background: '#1b1b1b' } })
  .composite(tiles.map((input, i) => ({ input, left: gap + (i % cols) * (LEADER.width + gap), top: gap + Math.floor(i / cols) * (LEADER.height + gap) })))
  .png().toFile(out);
console.log(JSON.stringify(report));
