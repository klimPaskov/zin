// The landscape strips of the province and state view (interface round 3; owner decision K130; data/ui/terrain_strips.json). The engine draws
// GFX_terrain_<terrain> (and _winter in snow) at 413 x 70 in the view's terrain picture, chosen by the province's terrain; vanilla ships
// photographs of the real world there. ZIN writes its own pictures under the vanilla texture paths, so no .gfx or .gui changes.
//
// The pictures are one generated sheet (cols x rows cells on black, summer and winter of each terrain side by side). This module only finds
// the cells, crops, reduces and converts: each cell is inset (dropping the anti-aliased gutter edge), centre-cropped to the strip's aspect,
// reduced with lanczos to the strip size and written in the vanilla file's own format: an uncompressed 24-bit R8G8B8 DDS with no mipmaps
// and vanilla's header (the asset check holds a replaced vanilla file to its shape; builder check 3 leaves these rows to this writer):
//   gfx/interface/terrains/terrain_<terrain>[_winter].dds   one per strip
//   art/source/<sheet file>                                  the sheet, staged for the asset provenance check
//   art/source/terrain_strips_manifest.json                  one line per strip: the sheet as its source, the crop, both hashes
//
//   sheetCells(rgb, W, H, { cols, rows, ground })   -> [{ x0, y0, x1, y1 }] row-major (pure; throws unless exactly cols x rows cells)
//   coverBox(box, w, h)                             -> { left, top, width, height }, the centred crop of box at the aspect w:h
//   ddsR8G8B8(rgb, w, h)                            -> the DDS bytes, header as vanilla's strips (flags 0x81007, linear size, no mips)
//   buildTerrainStrips(staged, { data, file })      -> { strips: [{ sprite, texture, crop }], sheet }
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import sharp from 'sharp';
import { rawFile } from '../lib/paths.mjs';
import { onBlack } from '../lib/sheets.mjs';

export const DATA = JSON.parse(readFileSync(new URL('../data/ui/terrain_strips.json', import.meta.url), 'utf8'));
export const TERRAIN_STRIP_TEXTURES = new Set(DATA.strips.map(s => s.texture.toLowerCase()));
export const MANIFEST = 'art/source/terrain_strips_manifest.json';
const shaOf = b => createHash('sha256').update(b).digest('hex');

export function ddsR8G8B8(rgb, w, h) {
  const head = Buffer.alloc(128);
  head.write('DDS ', 0, 'ascii'); head.writeUInt32LE(124, 4); head.writeUInt32LE(0x81007, 8); head.writeUInt32LE(h, 12); head.writeUInt32LE(w, 16);
  head.writeUInt32LE(w * h * 3, 20); head.writeUInt32LE(32, 76); head.writeUInt32LE(0x40, 80); head.writeUInt32LE(24, 88);
  head.writeUInt32LE(0xff0000, 92); head.writeUInt32LE(0x00ff00, 96); head.writeUInt32LE(0x0000ff, 100); head.writeUInt32LE(0x1000, 108);
  const body = Buffer.alloc(w * h * 3);
  for (let i = 0; i < w * h; i++) { body[i * 3] = rgb[i * 3 + 2]; body[i * 3 + 1] = rgb[i * 3 + 1]; body[i * 3 + 2] = rgb[i * 3]; }
  return Buffer.concat([head, body]);
}

// Runs of lit lines: a line is lit when more than half its pixels are brighter than the ground.
function runs(n, m, lit) {
  const out = [];
  let start = null;
  for (let i = 0; i < n; i++) {
    let c = 0;
    for (let j = 0; j < m; j++) c += lit(i, j);
    const on = c * 2 > m;
    if (on && start === null) start = i;
    if (!on && start !== null) { out.push([start, i]); start = null; }
  }
  if (start !== null) out.push([start, n]);
  return out;
}

export function sheetCells(rgb, W, H, { cols, rows, ground }) {
  const bright = (x, y) => { const i = (y * W + x) * 3; return Math.max(rgb[i], rgb[i + 1], rgb[i + 2]) > ground ? 1 : 0; };
  const xs = runs(W, H, (x, y) => bright(x, y)), ys = runs(H, W, (y, x) => bright(x, y));
  if (xs.length !== cols || ys.length !== rows) throw new Error(`terrain strips: the sheet shows ${xs.length} x ${ys.length} cells, expected ${cols} x ${rows}`);
  const cells = [];
  for (const [y0, y1] of ys) for (const [x0, x1] of xs) cells.push({ x0, y0, x1, y1 });
  return cells;
}

export function coverBox({ x0, y0, x1, y1 }, w, h) {
  const bw = x1 - x0, bh = y1 - y0, ch = Math.round(bw * h / w);
  if (ch <= bh) return { left: x0, top: y0 + Math.floor((bh - ch) / 2), width: bw, height: ch };
  const cw = Math.round(bh * w / h);
  return { left: x0 + Math.floor((bw - cw) / 2), top: y0, width: cw, height: bh };
}

export async function buildTerrainStrips(staged, { data = DATA, file = rawFile(data.sheet.file) } = {}) {
  const { cols, rows, inset, ground } = data.sheet, [w, h] = data.size;
  if (data.strips.length !== cols * rows) throw new Error(`terrain strips: ${data.strips.length} strips for a ${cols} x ${rows} sheet`);
  const flat = await onBlack(file).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const cells = sheetCells(flat.data, flat.info.width, flat.info.height, { cols, rows, ground });
  const strips = [], lines = [], sheetBytes = readFileSync(file), source = `art/source/${data.sheet.file}`;
  for (const [k, s] of data.strips.entries()) {
    const c = cells[k], crop = coverBox({ x0: c.x0 + inset, y0: c.y0 + inset, x1: c.x1 - inset, y1: c.y1 - inset }, w, h);
    if (crop.width < w || crop.height < h) throw new Error(`terrain strips: ${s.sprite} would be enlarged (${crop.width} x ${crop.height} to ${w} x ${h})`);
    const rgb = await sharp(flat.data, { raw: { width: flat.info.width, height: flat.info.height, channels: 3 } })
      .extract(crop).resize(w, h, { fit: 'fill', kernel: 'lanczos3' }).raw().toBuffer();
    const bytes = ddsR8G8B8(rgb, w, h);
    staged.add(s.texture, bytes);
    strips.push({ sprite: s.sprite, texture: s.texture, crop });
    lines.push({ out: s.texture, source, sourceSha256: shaOf(sheetBytes), ops: [`cell ${k % cols + 1} of row ${Math.floor(k / cols) + 1}, inset ${inset}`, `crop ${crop.left},${crop.top} ${crop.width} x ${crop.height} (centred at ${w}:${h})`, `resize ${w} x ${h} (lanczos3)`, 'dds R8G8B8, no mipmaps'], sha256: shaOf(bytes) });
  }
  staged.add(source, sheetBytes);
  staged.add(MANIFEST, Buffer.from(JSON.stringify({ generator: 'tools/content/modules/ui_terrain_strips.mjs', files: lines.sort((a, b) => a.out.localeCompare(b.out, 'en')) }, null, 1) + '\n'));
  return { strips, sheet: file };
}
