// The shared-file rewrite guard (lib/safe_rewrite.mjs, findings register row 19): reads before it writes, refuses to lose lines.
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, readFileSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { rewriteFile } from './lib/safe_rewrite.mjs';

const fresh = text => { const d = mkdtempSync(path.join(tmpdir(), 'safe-rewrite-')); const f = path.join(d, 'p.jsonl'); writeFileSync(f, text); return { d, f }; };

test('a rewrite sees the file as it was and replaces it whole', () => {
  const { f } = fresh('{"id":"a"}\n{"id":"b"}\n');
  assert.deepEqual(rewriteFile(f, t => t.replace('"b"', '"c"')), { before: 2, after: 2 });
  assert.equal(readFileSync(f, 'utf8'), '{"id":"a"}\n{"id":"c"}\n');
});

test('a result with fewer lines is refused and the file is left as it was', () => {
  const { d, f } = fresh('1\n2\n3\n');
  assert.throws(() => rewriteFile(f, () => ''), /from 3 to 0 lines/);
  assert.throws(() => rewriteFile(f, t => t.replace('2\n', '').replace('3\n', ''), { mayDrop: 1 }), /from 3 to 1/);
  assert.equal(readFileSync(f, 'utf8'), '1\n2\n3\n');
  assert.deepEqual(readdirSync(d), ['p.jsonl']);
});

test('dropping lines the caller names is allowed', () => {
  const { f } = fresh('1\n2\n3\n');
  assert.deepEqual(rewriteFile(f, t => t.replace('2\n', ''), { mayDrop: 1 }), { before: 3, after: 2 });
});

test('a missing file is an error unless creation is asked for', () => {
  const { d } = fresh('x\n');
  assert.throws(() => rewriteFile(path.join(d, 'none.jsonl'), t => t), /does not exist/);
  rewriteFile(path.join(d, 'new.jsonl'), () => 'x\n', { create: true });
  assert.equal(readFileSync(path.join(d, 'new.jsonl'), 'utf8'), 'x\n');
});
