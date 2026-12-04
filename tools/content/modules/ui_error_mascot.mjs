// The error mascot (owner answer 233, option 1: the goblin scribe): ZIN's own GFX_dog, the picture the game shows above the error count
// in debug mode (base game: interface/core.gfx, gfx/interface/thisisdog.dds, 93 x 122). Only GFX_dog is declared: GFX_default, the
// fallback for missing sprites, keeps the base game's texture, so the dog's file is never overwritten.
//
// The source is art/source/ui/error_mascot.png, the owner's pick cut from the options sheet at 4x (372 x 488, transparent); it ships
// only with an accepting review line in the provenance log. Code only resizes and converts it.
//
//   interface/zin_error_mascot.gfx          the GFX_dog spriteType
//   gfx/interface/zin/error_mascot.dds      93 x 122, A8R8G8B8
//   art/source/error_mascot_manifest.json   the source, the resize, both hashes
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import sharp from 'sharp';
import { rawFile, provenanceFile } from '../lib/paths.mjs';
import { ddsA8R8G8B8Mips } from '../lib/map_raster.mjs';
import { acceptance } from './presentation.mjs';

export const SOURCE = 'ui/error_mascot.png';
export const SPRITE = 'GFX_dog';
export const SIZE = [93, 122];
export const TEXTURE = 'gfx/interface/zin/error_mascot.dds';
export const GFX_FILE = 'interface/zin_error_mascot.gfx';
export const MANIFEST = 'art/source/error_mascot_manifest.json';
const sha = b => createHash('sha256').update(b).digest('hex');

export async function buildErrorMascot(staged, { file = rawFile, provenance } = {}) {
  const path = file(SOURCE);
  if (!path || !existsSync(path)) throw new Error(`error mascot: no source art/source/${SOURCE}`);
  const bytes = readFileSync(path);
  const lines = provenance ?? readFileSync(provenanceFile(), 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l));
  const acc = acceptance(lines, `art/source/${SOURCE}`, bytes);
  if (!acc.ok) throw new Error(`error mascot: art/source/${SOURCE} is not accepted (${acc.why})`);
  const [w, h] = SIZE;
  const px = await sharp(bytes).resize(w, h, { fit: 'fill', kernel: 'lanczos3' }).ensureAlpha().raw().toBuffer();
  const dds = ddsA8R8G8B8Mips(px, w, h);
  staged.add(TEXTURE, dds);
  staged.add(`art/source/${SOURCE}`, bytes);
  staged.add(GFX_FILE, Buffer.from(`# The error mascot (modules/ui_error_mascot.mjs; owner answer 233): ZIN's own GFX_dog. GFX_default keeps the base game's texture.\nspriteTypes = {\n\tspriteType = {\n\t\tname = "${SPRITE}"\n\t\ttexturefile = "${TEXTURE}"\n\t}\n}\n`));
  staged.add(MANIFEST, Buffer.from(JSON.stringify({ generator: 'tools/content/modules/ui_error_mascot.mjs', files: [{ out: TEXTURE, source: `art/source/${SOURCE}`, sourceSha256: acc.sha, approval: acc.id, ops: [`resize to ${w} x ${h} (lanczos3)`, 'dds A8R8G8B8'], sha256: sha(dds) }] }, null, 1) + '\n'));
  return { sprite: SPRITE, texture: TEXTURE };
}
