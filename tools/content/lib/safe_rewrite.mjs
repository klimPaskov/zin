// In-place rewrite of a shared working file (art/source/provenance.jsonl, the cell maps, the ledgers) that cannot lose it.
//
// Shared files in the checkout carry other sessions' uncommitted lines that exist nowhere else. On 4 December 2026 a script
// opened art/source/provenance.jsonl for writing before reading it (`open(p, 'w').write(f(open(p).read()))` in Python): the
// open truncated the file, the read saw nothing, and another lane's uncommitted rewrite of 96 lines was lost (findings register
// row 19). This helper always reads first, refuses a result with fewer lines than it read unless the caller names how many it
// drops, writes a temporary file beside the target and renames it over the target (one atomic step on the same volume).
// The Python twin is tools/content/lib/safe_rewrite.py; scratch scripts import that one.
//
//   import { rewriteFile } from '../lib/safe_rewrite.mjs';
//   rewriteFile('art/source/provenance.jsonl', text => text.replace(a, b));                 // same or more lines
//   rewriteFile(file, text => keepLines(text), { mayDrop: ids.size });                      // drops up to ids.size lines
import { readFileSync, writeFileSync, renameSync, existsSync, unlinkSync } from 'node:fs';

export const lineCount = text => text.split('\n').filter(l => l.length).length;

// Returns { before, after } line counts. Throws, leaving the file untouched, when the result would lose lines it was not told
// it may drop, when the transform returns no string, or when the file is missing (unless `create` is set).
export function rewriteFile(file, transform, { mayDrop = 0, create = false } = {}) {
  if (!existsSync(file) && !create) throw new Error(`safe_rewrite: ${file} does not exist`);
  const text = existsSync(file) ? readFileSync(file, 'utf8') : '';
  const next = transform(text);
  if (typeof next !== 'string') throw new Error(`safe_rewrite: the transform for ${file} returned no text`);
  const before = lineCount(text), after = lineCount(next);
  if (after < before - mayDrop) throw new Error(`safe_rewrite: ${file} would go from ${before} to ${after} lines (at most ${mayDrop} may be dropped); nothing written`);
  const tmp = `${file}.tmp-${process.pid}`;
  try {
    writeFileSync(tmp, next);
    renameSync(tmp, file);
  } finally {
    if (existsSync(tmp)) unlinkSync(tmp);
  }
  return { before, after };
}
