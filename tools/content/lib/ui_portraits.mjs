// Engine-default portraits (code_art_audit.md R8; K136 unknown portraits): the vanilla portrait textures the engine shows when a
// character has no picture (an unknown leader, marshal, operative) are drawn as ZIN portraits, never as a stretched cloth plate.
//
//   loadPortraits(file)                               -> the table of data/ui/portrait_defaults.json
//   portraitEntry(portraits, texture)                 -> the entry of a vanilla texture (case-insensitive), or undefined
//   portraitProblems(entry, { width, height, frames }) -> problems of an entry against the inventory's size and frames
//   fitPortrait(img, { width, height }, entry)        -> { img, ops }: the portrait cover-cropped to the vanilla size, opaque
//
// data/ui/portrait_defaults.json lists, per vanilla texture, one accepted portrait under art/source/portraits/ (`art`), its sha256, and an
// optional crop: `focus` [x, y] (the point the crop window centres on, as fractions of the picture, default the centre) and `zoom` (1 takes
// the largest window of the slot's aspect; above 1 a tighter window around the focus). lib/ui_plan.mjs gives every listed texture fit
// `portrait`; modules/ui_reskin.mjs writes it with fitPortrait. Code only crops and resizes the generated pixels (art pipeline rule 1).
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { crop, resize } from './fit.mjs';

export const PORTRAITS_FILE = fileURLToPath(new URL('../data/ui/portrait_defaults.json', import.meta.url));
export const PORTRAIT_FIT = 'portrait';
export const PORTRAIT_DIR = 'art/source/portraits/';

export function loadPortraits(file = PORTRAITS_FILE) {
  const p = JSON.parse(readFileSync(file, 'utf8'));
  if (p.format !== 1 || typeof p.textures !== 'object') throw new Error(`${file}: not a portrait table (format ${p.format})`);
  return p;
}

export function portraitEntry(portraits, texture) {
  if (!portraits || !texture) return undefined;
  const t = String(texture).toLowerCase();
  if (!portraits._lower) Object.defineProperty(portraits, '_lower', { value: new Map(Object.entries(portraits.textures ?? {}).map(([k, v]) => [k.toLowerCase(), v])) });
  return portraits._lower.get(t);
}

// An entry is usable for a one-frame texture when it names one art file under art/source/portraits/ with a sha256, and a sane crop.
export function portraitProblems(entry, { frames = 1 } = {}) {
  const problems = [];
  if (!entry) return ['no entry in data/ui/portrait_defaults.json'];
  if (frames !== 1) problems.push(`a portrait fills a one-frame texture; this one has ${frames} frames`);
  if (typeof entry.art !== 'string' || !entry.art.startsWith(PORTRAIT_DIR)) problems.push(`art ${entry.art} lies outside ${PORTRAIT_DIR}`);
  if (!/^[0-9a-f]{64}$/.test(entry.sha256 ?? '')) problems.push(`${entry.art} has no sha256`);
  if (entry.focus !== undefined && !(Array.isArray(entry.focus) && entry.focus.length === 2 && entry.focus.every(v => typeof v === 'number' && v >= 0 && v <= 1))) problems.push(`focus ${JSON.stringify(entry.focus)} is not [x, y] in 0..1`);
  if (entry.zoom !== undefined && !(typeof entry.zoom === 'number' && entry.zoom >= 1 && entry.zoom <= 4)) problems.push(`zoom ${entry.zoom} is not between 1 and 4`);
  return problems;
}

// The crop window of a picture for a slot: the largest window of the slot's aspect, shrunk by zoom, centred on focus and kept inside the
// picture. Pure, so tests can check it without pixels.
export function portraitWindow(pw, ph, width, height, { focus = [0.5, 0.5], zoom = 1 } = {}) {
  const aspect = width / height;
  let w = Math.min(pw, ph * aspect), h = w / aspect;
  w = Math.max(1, Math.round(w / zoom)); h = Math.max(1, Math.round(h / zoom));
  const left = Math.min(Math.max(0, Math.round(focus[0] * pw - w / 2)), pw - w);
  const top = Math.min(Math.max(0, Math.round(focus[1] * ph - h / 2)), ph - h);
  return { left, top, width: w, height: h };
}

// The portrait cover-cropped to the slot and downscaled with lanczos3, every pixel opaque (a portrait slot shows a whole picture).
export async function fitPortrait(img, { width, height }, entry = {}) {
  const win = portraitWindow(img.w, img.h, width, height, entry);
  const out = await resize(crop(img, win.left, win.top, win.width, win.height), width, height);
  for (let k = 3; k < out.data.length; k += 4) out.data[k] = 255;
  return { img: out, ops: [`portrait cover crop ${win.width}x${win.height} at ${win.left},${win.top}`, `lanczos3 ${width}x${height}`, 'alpha opaque'] };
}
