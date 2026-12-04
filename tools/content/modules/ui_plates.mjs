// Solid plates: a window body of one fixed size, cut from the kit frame's own sheet at one scale, with nothing stretched (interface round 3,
// lane C; the owner's answer 230 on the main menu: the frame read as patches and layers, not one block).
//
//   const frame = await frameSheet()                       -> { data, width, height, file, sha256 }: the kit frame sheet at the kit piece's size
//   const rgba  = solidPlate(frame, w, h)                  -> a w x h RGBA picture (Buffer)
//
// Why. The kit's frame texture (gfx/interface/zin/kit/frame.dds, 1024 x 1024, data/ui/kit.json piece `frame`) is drawn by the engine as a nine-slice,
// and it is itself a patchwork: its corners come from the frame sheet reduced to 384 px, its edges are that sheet's 192 px edge runs stretched to 832,
// and a second sheet, the carved panel (kit_frame_panel.png), is laid over its field with a second gilt rule and bevel of its own. In a small window
// the engine then squeezes the edges and the field 3.6 to 6 times again. So the corners show the wood at one scale beside edges at another, a seam
// stands at every 96 px, the panel's waves break into light and dark rectangles, and two gilt rules run one inside the other.
//
// How. A plate is cut from the frame sheet alone, reduced once to the kit piece's 384 px (as the kit reduces it), at its own scale all over: its four
// 64 px corners, and each edge and the field inside from the sheet's own 256 px run, repeated along the plate in an overlap of `join` px (the run's
// two ends cross-faded, as the kit joins the two ends of a long piece: `ends` in data/ui/kit.json). The left half of a run starts at its start, so it
// runs on from the left corner, and the right half ends at its end, so it runs into the right corner; the two meet in the middle in a cross-fade.
// The same column map serves the top edge, the field and the bottom edge, and the same row map the left edge, the field and the right edge, so the
// field's grain runs on into the edges across the rule. Only the sheet's pixels are used, and every one at the scale of the corners.
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import sharp from 'sharp';
import { DATA } from './ui_kit.mjs';
import { rawFile } from '../lib/paths.mjs';
import { ddsA8R8G8B8Mips } from '../lib/map_raster.mjs';

export const PLATE = { border: 64, join: 24 };
// A plate is named by its size, so a window asks for one by writing the sprite's name (`quadTextureSprite = "GFX_zin_plate_420x172"`) and the
// build writes the plate: buildPlates scans every staged .gui for the names and cuts one texture and one sprite for each size it finds.
export const plateSprite = ([w, h]) => `GFX_zin_plate_${w}x${h}`;
export const PLATE_DIR = 'gfx/interface/zin/plates';
export const plateTexture = ([w, h]) => `${PLATE_DIR}/plate_${w}x${h}.dds`;
export const PLATES_GFX = 'interface/zin_plates.gfx';
export const PLATES_MANIFEST = 'art/source/plates_manifest.json';

// The frame sheet as the kit cuts it: the box of the cell, reduced to the piece's size (lanczos3). No matte (the cell has none), no panel.
export async function frameSheet() {
  const cell = DATA.cells.frame, piece = DATA.pieces.find(p => p.key === 'frame'), bytes = readFileSync(rawFile(cell.file));
  const img = await sharp(bytes).extract(cell.boxes[0]).ensureAlpha().resize(piece.size[0], piece.size[1], { fit: 'fill', kernel: 'lanczos3' }).raw().toBuffer({ resolveWithObject: true });
  return { data: img.data, width: img.info.width, height: img.info.height, file: cell.file, sha256: createHash('sha256').update(bytes).digest('hex') };
}

// A run of L px repeated along n px: the forward map of position j (from the start): tiles of L px laid P = L - join px apart, each pair
// overlapping in `join` px, the new tile's weight rising across the overlap.
const forward = (j, L, join) => {
  const P = L - join, k = Math.floor(j / P), o = j - k * P;
  if (o < join && k > 0) { const w = (o + 0.5) / join; return [[o, w], [o + P, 1 - w]]; }
  return [[o, 1]];
};
// The list of [source index, weight] of each pixel of an interior of n px: the left half runs on from the start, the right half runs into the
// end, the two blended across `join` px about the middle.
export function runMap(n, L, join = PLATE.join) {
  if (n < 0 || L <= join) throw new Error(`plate: an interior of ${n} px from a run of ${L} px`);
  const out = [], half = n / 2;
  for (let i = 0; i < n; i++) {
    const A = forward(i, L, join), B = forward(n - 1 - i, L, join).map(([s, w]) => [L - 1 - s, w]);
    const t = Math.min(1, Math.max(0, (i + 0.5 - (half - join / 2)) / join));
    const m = new Map();
    for (const [s, w] of A) if (1 - t > 0) m.set(s, (m.get(s) ?? 0) + w * (1 - t));
    for (const [s, w] of B) if (t > 0) m.set(s, (m.get(s) ?? 0) + w * t);
    out.push([...m]);
  }
  return out;
}

export function solidPlate(frame, w, h, { border = PLATE.border, join = PLATE.join } = {}) {
  const { data, width: sw, height: sh } = frame;
  if (w < 2 * border || h < 2 * border) throw new Error(`plate ${w} x ${h}: smaller than its two ${border} px corners`);
  const mx = runMap(w - 2 * border, sw - 2 * border, join), my = runMap(h - 2 * border, sh - 2 * border, join), out = Buffer.alloc(w * h * 4);
  const col = x => x < border ? [[x, 1]] : x >= w - border ? [[sw - (w - x), 1]] : mx[x - border].map(([s, k]) => [border + s, k]);
  const row = y => y < border ? [[y, 1]] : y >= h - border ? [[sh - (h - y), 1]] : my[y - border].map(([s, k]) => [border + s, k]);
  const cols = Array.from({ length: w }, (_, x) => col(x));
  for (let y = 0; y < h; y++) {
    const ry = row(y);
    for (let x = 0; x < w; x++) {
      let r = 0, g = 0, b = 0, a = 0;
      for (const [sy, wy] of ry) for (const [sx, wx] of cols[x]) {
        const i = (sy * sw + sx) * 4, k = wy * wx;
        r += data[i] * k; g += data[i + 1] * k; b += data[i + 2] * k; a += data[i + 3] * k;
      }
      const o = (y * w + x) * 4;
      out[o] = Math.round(r); out[o + 1] = Math.round(g); out[o + 2] = Math.round(b); out[o + 3] = Math.round(a);
    }
  }
  return out;
}

// The ops lines of a plate's manifest entry.
export const plateOps = (w, h, { border = PLATE.border, join = PLATE.join } = {}) => [
  `${DATA.cells.frame.file}: crop ${['left', 'top', 'width', 'height'].map(k => DATA.cells.frame.boxes[0][k]).join(',')}, resized to the kit frame piece's ${DATA.pieces.find(p => p.key === 'frame').size.join(' x ')} (lanczos3); the carved panel sheet is not used`,
  `cut at ${w} x ${h} with nothing scaled again: its four ${border} x ${border} corners, and each edge and the field inside from the sheet's own run between the corners, repeated along the plate in a ${join} px overlap, the left half from the run's start and the right half into its end, joined in a ${join} px cross-fade about the middle`,
  'dds A8R8G8B8, no mipmaps'];


// Every plate the staged windows name: its texture, its sprite (a plain spriteType, drawn at the texture's own size), and the manifest of
// their lineage. Run after every module that writes a .gui (modules/ui_layout.mjs buildEconomyGfx is its sibling).
export async function buildPlates(staged) {
  const sizes = new Map();
  for (const [rel, bytes] of staged.files) if (/^interface\/.*\.gui$/i.test(rel)) for (const m of bytes.toString('latin1').matchAll(/GFX_zin_plate_(\d+)x(\d+)/g)) sizes.set(`${m[1]}x${m[2]}`, [Number(m[1]), Number(m[2])]);
  if (!sizes.size) return { plates: 0 };
  const frame = await frameSheet(), blocks = [], files = [];
  for (const [, t] of [...sizes].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))) {
    const bytes = ddsA8R8G8B8Mips(solidPlate(frame, t[0], t[1]), t[0], t[1]);
    staged.add(plateTexture(t), bytes);
    files.push({ out: plateTexture(t), source: `art/source/${frame.file}`, sourceSha256: frame.sha256, ops: plateOps(t[0], t[1]), sha256: createHash('sha256').update(bytes).digest('hex') });
    blocks.push(`\tspriteType = {\n\t\tname = "${plateSprite(t)}"\n\t\ttexturefile = "${plateTexture(t)}"\n\t}`);
  }
  staged.add(PLATES_GFX, Buffer.from(`# Generated by the ZIN content builder (modules/ui_plates.mjs): the solid plates the windows name, one sprite per size.\nspriteTypes = {\n${blocks.join('\n')}\n}\n`));
  staged.add(PLATES_MANIFEST, Buffer.from(JSON.stringify({ generator: 'tools/content/modules/ui_plates.mjs', files }, null, 1) + '\n'));
  return { plates: sizes.size };
}
