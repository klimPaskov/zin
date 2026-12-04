// Bulk asset redraw (owner answers 169 and 170): sheets for every icon and picture family beyond focus, ideas and events.
// A family's spec (docs/plans/assets_bulk/first_ten_families.json, later the production batches) gives its canvas, grid,
// ground, form and items; this tool writes the imagegen brief of a sheet and cuts a drawn sheet into one file per item at the
// family's canvas. Transparent families are drawn on a flat key (magenta, or white for silhouettes and line drawings) and cut
// along their own outline (lib/badge_cut.mjs); opaque families are drawn as full-bleed pictures on black and cut to the canvas.
// The family's own processing (hoi4.image_process: frame strips, round vignette, line art, doctrine look, gold ramp, unit
// glyph) runs at install, never here. Code here only keys, slices and resizes.
//
//   node tools/content/assets_bulk/icon_sheets.mjs brief <family> [specFile]          prints { asset, canvas, style_pack, references, brief }
//   node tools/content/assets_bulk/icon_sheets.mjs cut <family> <raw.png> <outDir> [specFile]
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { cutBadgeSheet } from '../lib/badge_cut.mjs';
import { findRegionsAdaptive } from '../lib/sheets.mjs';
import { keyCleanup, keyResidue, KEY_RESIDUE } from '../lib/key_residue.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
export const SPEC_FILE = path.join(ROOT, 'docs/plans/assets_bulk/first_ten_families.json');
const GROUND = {
  magenta: 'a perfectly flat, uniform pure magenta (#FF00FF) ground, with no magenta, pink, violet or purple anywhere inside an item, not even in small berries, flowers, gems, cloth or shadows',
  white: 'a perfectly flat, uniform pure white (#FFFFFF) ground',
  black: 'a perfectly flat, uniform pure black (#000000) ground',
};
export const PACK = { magenta: 'zin_icon_sheets', white: 'zin_icon_sheets', black: 'zin_picture_sheets' };

export const loadSpec = (file = SPEC_FILE) => JSON.parse(readFileSync(file, 'utf8'));
export const family = (spec, id) => { const f = spec.families.find(x => x.id === id); if (!f) throw new Error(`no family ${id} in the spec`); return f; };

// On a magenta key no item may be purple, violet or pink: the cut cannot tell it from the key (the key-residue gate fails it).
export const KEY_HUES = /\b(purple|violet|indigo|magenta|pink|plum|lilac|mauve|lavender|fuchsia)\b/i;
// Nor may an item ask for a backdrop or a glow on a key: a sky, a halo or haze behind it blends with the key (The Dawn Blow).
export const KEY_BACKDROP = /\bagainst (a|an|the)\b|\bhalo\b|\bhaze\b|\bsky\b|\bdawn\b|\bsunset\b|\bglow\b/i;

export function sheetBrief(spec, f) {
  const n = f.items.length;
  if (f.ground === 'magenta') for (const it of f.items) if (KEY_BACKDROP.test(it.subject)) throw new Error(`${f.id}: ${it.key} asks for a backdrop or glow (${it.subject.match(KEY_BACKDROP)[0]}) on a magenta sheet; draw the object alone`);
  if (f.ground === 'magenta') for (const it of f.items) if (KEY_HUES.test(it.subject)) throw new Error(`${f.id}: ${it.key} asks for a key hue (${it.subject.match(KEY_HUES)[0]}) on a magenta sheet; choose another colour`);
  if (n > f.cols * f.rows) throw new Error(`${f.id}: ${n} items do not fit a ${f.cols} by ${f.rows} grid`);
  const opaque = f.ground === 'black';
  // One picture per request (owner answer 225): a single item centred on the ground, no grid.
  const layout = n === 1
    ? (opaque ? `One single full-bleed picture centred on ${GROUND.black}, with a black margin at every edge, square corners and no frame or caption.` : `One single item, large and centred on ${GROUND[f.ground]}, with a wide margin at every edge; it stands alone with its own outline. The ground is a flat key colour only: no cast shadow, glow, haze, smoke or soft light spills onto it.`)
    : opaque
    ? `An asset sheet of exactly ${n} separate full-bleed pictures in an exact grid of ${f.cols} columns and ${f.rows} rows on ${GROUND.black}, with wide black gutters and a black margin at every edge; each picture fills its own rectangle with square corners and no frame or caption, and nothing crosses a gutter. Keep each subject in the middle of its picture, clear of the edges.`
    : `An asset sheet of exactly ${n} separate items in an exact grid of ${f.cols} columns and ${f.rows} rows on ${GROUND[f.ground]}, with wide gutters between the items and a margin at every edge; every item stands alone with its own outline and nothing touches another item or the edge. The ground is a flat key colour only: no cast shadow, glow, haze, smoke or soft light spills onto it, because anything that mixes with the key colour cannot be cut cleanly. No item's outline is a plain circle or disc.`;
  // At a small canvas thin poles, ropes and lines vanish (the raid torch of 23 November was a hairline at 16 pixels).
  const small = Math.max(...f.canvas) <= 40 ? 'At this size anything thin vanishes: no thin poles, ropes, strings or lines; every item is one bold, solid mass.' : '';
  // A family with a minimum shape (wide technology pictures: at least 2.3 times as wide as tall) says so in the brief.
  const shape = f.min_aspect ? `Every item is at least ${f.min_aspect} times as wide as it is tall: show it lengthwise or several of it in a row, never a compact upright object.` : '';
  const brief = [f.form, layout, small, shape, 'The items are, read left to right and top to bottom:', ...f.items.map((it, i) => `${i + 1}) ${it.subject}.`), spec.common_close].join('\n');
  if (brief.length > 4000) throw new Error(`${f.id}: the brief is ${brief.length} characters, over the tool's 4000`);
  return { family: f.id, imagegen: f.imagegen, asset: `${f.id}_first_ten`, canvas: [1536, 1024], style_pack: PACK[f.ground], references: (f.anchors ?? []).map(p => ({ path: p, role: 'style_anchor' })), brief };
}

export async function cutSheet(f, raw, outDir) {
  const [w, h] = f.canvas;
  mkdirSync(outDir, { recursive: true });
  const keys = f.items.map(i => i.key);
  let pieces, big = null;
  if (f.ground === 'black') {
    const r = await findRegionsAdaptive(raw, keys.length, { cols: f.cols, rows: f.rows, aspect: [0.5, 2.2], minAreaFraction: 0.3 });
    if (!r.ok) throw new Error(`${f.id}: found ${r.found ?? '?'} pictures, expected ${keys.length}`);
    pieces = [];
    for (const [i, key] of keys.entries()) {
      const b = r.regions[i], inset = 3;
      const region = { left: b.x0 + inset, top: b.y0 + inset, width: b.x1 - b.x0 - 2 * inset, height: b.y1 - b.y0 - 2 * inset };
      const buf = await sharp(raw).removeAlpha().extract(region).resize(w, h, { fit: 'cover', position: 'centre', kernel: 'lanczos3' }).ensureAlpha().raw().toBuffer();
      pieces.push({ key, buf });
      // The source piece for the family's own processing (an agency upgrade's round vignette runs only on art larger than the
      // canvas; a canvas-size import is merely conformed): the same crop at the panel's own resolution, never enlarged.
      mkdirSync(path.join(outDir, 'src'), { recursive: true });
      const s = Math.min(SRC_SCALE, Math.floor(region.width / w), Math.floor(region.height / h));
      await sharp(raw).removeAlpha().extract(region).resize(w * s, h * s, { fit: 'cover', position: 'centre', kernel: 'lanczos3' }).png().toFile(path.join(outDir, 'src', `${key}.png`));
    }
  } else {
    ({ pieces } = await cutBadgeSheet(raw, { sheet: f.id, cols: f.cols, rows: f.rows, keys }, { w, h }));
    // The source piece for the family's own processing (unit glyph, line art, gold ramp, doctrine look, round vignette, logo
    // frames): the same cut at SRC_SCALE times the canvas, so the import is never refused as another family's size.
    ({ pieces: big } = await cutBadgeSheet(raw, { sheet: f.id, cols: f.cols, rows: f.rows, keys }, { w: w * SRC_SCALE, h: h * SRC_SCALE }));
    mkdirSync(path.join(outDir, 'src'), { recursive: true });
    if (f.ground === 'magenta') for (const p of big) keyCleanup(p.buf);
    for (const p of big) await sharp(p.buf, { raw: { width: w * SRC_SCALE, height: h * SRC_SCALE, channels: 4 } }).png().toFile(path.join(outDir, 'src', `${p.key}.png`));
  }
  // Key cleanup (keying, like defringe): a soft edge pixel that still carries the key's hue is ground, not paint.
  const cleared = {};
  if (f.ground === 'magenta') for (const p of pieces) cleared[p.key] = keyCleanup(p.buf);
  for (const p of pieces) await sharp(p.buf, { raw: { width: w, height: h, channels: 4 } }).png().toFile(path.join(outDir, `${p.key}.png`));
  // The key-residue gate: on a magenta key, a painted shadow or glow mixes with the key and leaves pink or purple at the edges,
  // which no cut removes. A piece whose visible pixels hold more than KEY_RESIDUE of key-tinted colour fails.
  const residue = [];
  if (f.ground === 'magenta') for (const p of pieces) {
    const share = keyResidue(p.buf);
    if (share > KEY_RESIDUE) residue.push(`${p.key}: ${Math.round(share * 1000) / 10}% key-tinted pixels`);
  }
  // The shape gate: a family with min_aspect fails a piece whose painted subject is narrower than that (measured on the
  // trimmed alpha of the source piece, as the tool's GFX-TECH-VIEW check measures it).
  const shapeFails = [];
  if (f.min_aspect && big) for (const p of big) {
    const W = w * SRC_SCALE, H = h * SRC_SCALE; let x0 = W, x1 = -1, y0 = H, y1 = -1;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (p.buf[(y * W + x) * 4 + 3] >= 40) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    const a = x1 < 0 ? 0 : (x1 - x0 + 1) / (y1 - y0 + 1);
    if (a < f.min_aspect) shapeFails.push(`${p.key}: ${Math.round(a * 100) / 100} times as wide as tall, under ${f.min_aspect}`);
  }
  const fails = [...residue, ...shapeFails];
  return { keys: pieces.map(p => p.key), gate: fails.length ? 'fail' : 'pass', residue: fails, cleared };
}

// The key cleanup and the key-residue gate are shared with the focus and idea cuts (lib/key_residue.mjs).
export { keyTinted, keyCleanup, KEY_EDGE, KEY_RESIDUE } from '../lib/key_residue.mjs';
export const SRC_SCALE = 6;

// The command line runs only when this file is the program, never when another module imports it.
const [cmd, id, ...rest] = (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) ? process.argv.slice(2) : [];
if (cmd === 'brief') {
  const spec = loadSpec(rest[0]);
  console.log(JSON.stringify(sheetBrief(spec, family(spec, id))));
} else if (cmd === 'cut') {
  const [raw, out, specFile] = rest;
  const spec = loadSpec(specFile);
  console.log(JSON.stringify(await cutSheet(family(spec, id), raw, out)));
} else if (cmd) {
  console.log('usage: icon_sheets.mjs brief <family> [spec] | cut <family> <raw.png> <outDir> [spec]');
}
