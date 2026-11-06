// Approved ZIN interface pictograms (owner decision K82, docs/specs/INTEGRATION_DECISIONS.md): the vanilla textures that carry a
// meaning (unit, plane, ship, building, status and warning marks) are drawn as ZIN pictograms in their own shapes, never as empty sockets.
//
//   loadPictograms(file)                         -> the table of data/ui/pictograms.json
//   pictogramEntry(pictograms, texture)          -> the entry of a vanilla texture (case-insensitive), or undefined
//   pictogramProblems(entry, { width, height, frames }) -> problems of an entry against the inventory's size and frames
//   pictogramFiles(entry)                        -> every art file an entry names, plates included, once each
//   fitPictogram(frameImgs, target)              -> { img, ops }: the texture at the vanilla size and frame count
//
// data/ui/pictograms.json lists, per vanilla texture, one art file per vanilla frame (`frames`), the sha256 of every art file (`art`),
// the vanilla size and frame size, the hoi4-imagegen artifact the file was copied from and the approval in the pictograms manifest
// (docs/plans/owner_review_20261105/pictograms_log.md). The art lives under art/source/ui/pictograms/. lib/ui_plan.mjs gives every listed
// texture fit `pictogram`; modules/ui_reskin.mjs writes it with fitPictogram. Code only crops, resizes and places the generated pixels
// (art pipeline rule 1): each frame's art is cropped to its subject (its alpha box) and fitted into its frame box (contain, centred, transparent padding, lanczos3 downscale,
// never enlarged) and keeps its own alpha.
//
// A frame is one art file, null for a frame vanilla leaves empty (the normal priority of a priority strip), or a pair [plate, pictogram] for a toggle whose vanilla frames are the same mark selected and not selected: the
// plate (a generated selection plate) fills the frame box and the pictogram is fitted inside its inner box and laid over it, so both
// frames show the identical pictogram and only the plate tells the state.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { makeImg, resize, blit, crop, alphaBox } from './fit.mjs';

export const PLATE_INSET = 0.16;   // share of the frame box a plate's rim takes on each side; the pictogram sits inside it

export const PICTOGRAMS_FILE = fileURLToPath(new URL('../data/ui/pictograms.json', import.meta.url));
export const PICTOGRAM_FIT = 'pictogram';
export const PICTOGRAM_DIR = 'art/source/ui/pictograms/';

export function loadPictograms(file = PICTOGRAMS_FILE) {
  const p = JSON.parse(readFileSync(file, 'utf8'));
  if (p.format !== 1 || typeof p.textures !== 'object') throw new Error(`${file}: not a pictogram table (format ${p.format})`);
  return p;
}

// The entry of a texture path, compared case-insensitively (the engine resolves texture paths that way).
export function pictogramEntry(pictograms, texture) {
  if (!pictograms || !texture) return undefined;
  const t = String(texture).toLowerCase();
  if (!pictograms._lower) Object.defineProperty(pictograms, '_lower', { value: new Map(Object.entries(pictograms.textures ?? {}).map(([k, v]) => [k.toLowerCase(), v])) });
  return pictograms._lower.get(t);
}

// The art files of one frame: a single file, or [plate, pictogram].
const frameFiles = f => (f === null ? [] : Array.isArray(f) ? f : [f]);
export const pictogramFiles = entry => [...new Set((entry?.frames ?? []).flatMap(frameFiles))];

// An entry is usable when it names one art file (or one plate and pictogram pair) per vanilla frame, every art file under
// art/source/ui/pictograms/ with a sha256, and the size and frame count the inventory measured.
export function pictogramProblems(entry, { width, height, frames = 1 }) {
  const problems = [];
  if (!entry) return ['no entry in data/ui/pictograms.json'];
  if (!Array.isArray(entry.frames) || entry.frames.length !== frames) problems.push(`lists ${entry.frames?.length ?? 0} frame files, the vanilla texture has ${frames} frames`);
  if (!Array.isArray(entry.size) || entry.size[0] !== width || entry.size[1] !== height) problems.push(`size ${JSON.stringify(entry.size)}, the vanilla texture is ${width}x${height}`);
  if (entry.frameCount !== frames) problems.push(`frameCount ${entry.frameCount}, the vanilla texture has ${frames} frames`);
  for (const f of entry.frames ?? []) if (Array.isArray(f) && f.length !== 2) problems.push(`a layered frame is [plate, pictogram], not ${JSON.stringify(f)}`);
  for (const f of pictogramFiles(entry)) {
    if (!String(f).startsWith(PICTOGRAM_DIR)) problems.push(`${f} lies outside ${PICTOGRAM_DIR}`);
    if (!/^[0-9a-f]{64}$/.test(entry.art?.[f] ?? '')) problems.push(`${f} has no sha256 in art`);
  }
  // Two frames with the same art are allowed only when vanilla's frames are the same subject in different states, and the entry says so.
  const keys = (entry.frames ?? []).map(f => JSON.stringify(f));
  if (keys.length > 1 && new Set(keys).size < keys.length && entry.sameSubjectFrames !== true) problems.push('repeats an art file over frames without sameSubjectFrames');
  return problems;
}

// Lay src over dst at (x, y) (straight-alpha source-over), clipped to dst: how a pictogram sits on its plate.
function over(dst, src, x, y) {
  for (let r = 0; r < src.h; r++) {
    const dy = y + r; if (dy < 0 || dy >= dst.h) continue;
    for (let c = 0; c < src.w; c++) {
      const dx = x + c; if (dx < 0 || dx >= dst.w) continue;
      const s = (r * src.w + c) * 4, d = (dy * dst.w + dx) * 4, sa = src.data[s + 3] / 255, da = dst.data[d + 3] / 255, oa = sa + da * (1 - sa);
      if (oa <= 0) continue;
      for (let k = 0; k < 3; k++) dst.data[d + k] = Math.round((src.data[s + k] * sa + dst.data[d + k] * da * (1 - sa)) / oa);
      dst.data[d + 3] = Math.round(oa * 255);
    }
  }
}
// Crop an art image to its subject and fit it inside a box (contain, centred, never enlarged): the placed image and its offset in the box.
async function fitInto(img, bw, bh) {
  const box = alphaBox(img.data, img.w, img.h);
  const art = box.width > 0 && box.height > 0 ? crop(img, box.left, box.top, box.width, box.height) : img;
  const scale = Math.min(1, bw / art.w, bh / art.h);
  const cw = Math.max(1, Math.round(art.w * scale)), ch = Math.max(1, Math.round(art.h * scale));
  return { placed: await resize(art, cw, ch), art, cw, ch, scale, x: Math.floor((bw - cw) / 2), y: Math.floor((bh - ch) / 2) };
}

// One art image per frame (or a [plate, pictogram] pair of images), cropped to its alpha box and fitted into the frame box: contain, centred,
// transparent padding, downscaled with lanczos3 (sharp premultiplies alpha for the resize) and never enlarged. A plate is stretched to the frame
// box and the pictogram is fitted into the box inside its rim. target = { width, height, frames } from the inventory.
export async function fitPictogram(frameImgs, { width, height, frames = 1 }) {
  if (frameImgs.length !== frames) throw new Error(`${frameImgs.length} art images for ${frames} frames`);
  if (width % frames) throw new Error(`width ${width} is not divisible by ${frames} frames`);
  const fw = width / frames, out = makeImg(width, height), ops = [];
  let most = 0;
  for (let i = 0; i < frames; i++) {
    const layered = Array.isArray(frameImgs[i]), frame = makeImg(fw, height);
    let fitted;
    if (frameImgs[i] === null) {
      if (i === 0) ops.push('empty frame 1');
      continue;   // a frame vanilla leaves empty stays transparent
    } else if (layered) {
      const [plateImg, picImg] = frameImgs[i];
      const pb = alphaBox(plateImg.data, plateImg.w, plateImg.h);
      const plate = pb.width > 0 && pb.height > 0 ? crop(plateImg, pb.left, pb.top, pb.width, pb.height) : plateImg;
      blit(frame, await resize(plate, fw, height), 0, 0);
      const ix = Math.round(fw * PLATE_INSET), iy = Math.round(height * PLATE_INSET);
      fitted = await fitInto(picImg, Math.max(1, fw - 2 * ix), Math.max(1, height - 2 * iy));
      over(frame, fitted.placed, ix + fitted.x, iy + fitted.y);
    } else {
      fitted = await fitInto(frameImgs[i], fw, height);
      blit(frame, fitted.placed, fitted.x, fitted.y);
    }
    blit(out, frame, i * fw, 0);
    if (!ops.some(o => o.startsWith('pictogram'))) ops.unshift(...(frames > 1 ? [`pictogram ${frames} frames of ${fw}x${height}`] : [`pictogram ${fw}x${height}`]), fitted.cw === fitted.art.w && fitted.ch === fitted.art.h ? `contain ${fitted.cw}x${fitted.ch} as drawn` : `contain lanczos3 ${fitted.art.w}x${fitted.art.h} to ${fitted.cw}x${fitted.ch}`);
    if (layered && !ops.includes('plate')) ops.push('plate');
    most = Math.max(most, fitted.scale);
  }
  ops.push(`scale ${Math.round(most * 100) / 100}`);
  return { img: out, ops };
}
