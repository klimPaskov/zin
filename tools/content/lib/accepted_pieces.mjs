// Accepted cut pieces (the lead's order of 27 November 2026): a bulk focus or idea sheet ships from the pieces the assets lead
// reviewed, not from its raw sheet, which stays an untracked working file (about ten times smaller in git than the raw sheets).
//
// A sheet on this route has `route: "pieces"` and `status: "accepted"` in its cell map. Each shipped key's piece is
// art/source/<family>/pieces/<key>.png at the family's final size, and the sheet's acceptance line in art/source/provenance.jsonl,
// id `review-assets_bulk.pieces.<family>.<sheet>`, lists the SHA-256 of every piece it accepts together with the raw sheet it was
// cut from (its path and hash), the batch and the review. A piece ships only when its bytes match that line.
//
//   pieceRel(family, key)                        art/source-relative path of a piece
//   pieceLine(provenance, family, sheet)         the sheet's accepting line, or null
//   loadPiece(family, sheet, key, provenance, { size, file })
//                                                { rel, bytes, rgba, sha, line }; throws when the piece is missing, misses its line,
//                                                or its bytes or size differ from what was accepted
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import sharp from 'sharp';
import { rawFile } from './paths.mjs';

export const PIECES_ROUTE = 'pieces';
export const pieceRel = (family, key) => `${family}/pieces/${key}.png`;
export const pieceLineId = (family, sheet) => `review-assets_bulk.pieces.${family}.${sheet}`;
const sha256 = b => createHash('sha256').update(b).digest('hex');

export function pieceLine(provenance, family, sheet) {
  const id = pieceLineId(family, sheet);
  return provenance.filter(l => l.id === id && l.accepted === true).at(-1) ?? null;
}

export async function loadPiece(family, sheet, key, provenance, { size, file = rawFile } = {}) {
  const rel = pieceRel(family, key), path = file(rel);
  if (!path || !existsSync(path)) throw new Error(`${family} sheet ${sheet}: no accepted piece art/source/${rel}`);
  const line = pieceLine(provenance, family, sheet);
  if (!line) throw new Error(`${family} sheet ${sheet}: no accepting pieces line (${pieceLineId(family, sheet)})`);
  const bytes = readFileSync(path), sha = sha256(bytes);
  if (line.pieces?.[key] !== sha) throw new Error(`${family} sheet ${sheet}: art/source/${rel} is not the accepted piece (${sha.slice(0, 12)})`);
  const { data, info } = await sharp(bytes).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  if (size && (info.width !== size[0] || info.height !== size[1])) throw new Error(`${family} piece ${key}: ${info.width}x${info.height}, expected ${size.join('x')}`);
  return { rel, bytes, rgba: data, sha, line };
}
