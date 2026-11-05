// Approved ZIN interface pictograms (owner decision K82, docs/specs/INTEGRATION_DECISIONS.md): the vanilla textures that carry a
// meaning (unit, plane, ship, building, status and warning marks) are drawn as ZIN pictograms in their own shapes, never as empty sockets.
//
//   loadPictograms(file)                         -> the table of data/ui/pictograms.json
//   pictogramEntry(pictograms, texture)          -> the entry of a vanilla texture (case-insensitive), or undefined
//   pictogramProblems(entry, { width, height, frames }) -> problems of an entry against the inventory's size and frames
//   fitPictogram(frameImgs, target)              -> { img, ops }: the texture at the vanilla size and frame count
//
// data/ui/pictograms.json lists, per vanilla texture, one art file per vanilla frame (`frames`), the sha256 of every art file (`art`),
// the vanilla size and frame size, the hoi4-imagegen artifact the file was copied from and the approval in the pictograms manifest
// (docs/plans/owner_review_20261105/pictograms_log.md). The art lives under art/source/ui/pictograms/. lib/ui_plan.mjs gives every listed
// texture fit `pictogram`; modules/ui_reskin.mjs writes it with fitPictogram. Code only crops, resizes and places the generated pixels
// (art pipeline rule 1): each frame's art is cropped to its subject (its alpha box) and fitted into its frame box (contain, centred, transparent padding, lanczos3 downscale,
// never enlarged) and keeps its own alpha.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { makeImg, resize, blit, crop, alphaBox } from './fit.mjs';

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

// An entry is usable when it names one art file per vanilla frame, every art file under art/source/ui/pictograms/ with a sha256, and the
// size and frame count the inventory measured.
export function pictogramProblems(entry, { width, height, frames = 1 }) {
  const problems = [];
  if (!entry) return ['no entry in data/ui/pictograms.json'];
  if (!Array.isArray(entry.frames) || entry.frames.length !== frames) problems.push(`lists ${entry.frames?.length ?? 0} frame files, the vanilla texture has ${frames} frames`);
  if (!Array.isArray(entry.size) || entry.size[0] !== width || entry.size[1] !== height) problems.push(`size ${JSON.stringify(entry.size)}, the vanilla texture is ${width}x${height}`);
  if (entry.frameCount !== frames) problems.push(`frameCount ${entry.frameCount}, the vanilla texture has ${frames} frames`);
  for (const f of entry.frames ?? []) {
    if (!String(f).startsWith(PICTOGRAM_DIR)) problems.push(`${f} lies outside ${PICTOGRAM_DIR}`);
    if (!/^[0-9a-f]{64}$/.test(entry.art?.[f] ?? '')) problems.push(`${f} has no sha256 in art`);
  }
  // Two frames with one art file are allowed only when vanilla's frames are the same subject in different states, and the entry says so.
  if ((entry.frames ?? []).length > 1 && new Set(entry.frames).size < entry.frames.length && entry.sameSubjectFrames !== true) problems.push('repeats an art file over frames without sameSubjectFrames');
  return problems;
}

// One art image per frame, cropped to its alpha box and fitted into the frame box: contain, centred, transparent padding, downscaled with lanczos3 (sharp
// premultiplies alpha for the resize) and never enlarged. target = { width, height, frames } from the inventory.
export async function fitPictogram(frameImgs, { width, height, frames = 1 }) {
  if (frameImgs.length !== frames) throw new Error(`${frameImgs.length} art images for ${frames} frames`);
  if (width % frames) throw new Error(`width ${width} is not divisible by ${frames} frames`);
  const fw = width / frames, out = makeImg(width, height), ops = [];
  let most = 0;
  for (let i = 0; i < frames; i++) {
    // Crop to the subject (every pixel with alpha), so art drawn off-centre on its canvas is centred in the frame.
    const box = alphaBox(frameImgs[i].data, frameImgs[i].w, frameImgs[i].h);
    const art = box.width > 0 && box.height > 0 ? crop(frameImgs[i], box.left, box.top, box.width, box.height) : frameImgs[i];
    const scale = Math.min(1, fw / art.w, height / art.h);
    const cw = Math.max(1, Math.round(art.w * scale)), ch = Math.max(1, Math.round(art.h * scale));
    const placed = await resize(art, cw, ch);
    const frame = makeImg(fw, height);
    blit(frame, placed, Math.floor((fw - cw) / 2), Math.floor((height - ch) / 2));
    blit(out, frame, i * fw, 0);
    if (i === 0) ops.push(...(frames > 1 ? [`pictogram ${frames} frames of ${fw}x${height}`] : [`pictogram ${fw}x${height}`]), cw === art.w && ch === art.h ? `contain ${cw}x${ch} as drawn` : `contain lanczos3 ${art.w}x${art.h} to ${cw}x${ch}`);
    most = Math.max(most, scale);
  }
  ops.push(`scale ${Math.round(most * 100) / 100}`);
  return { img: out, ops };
}
