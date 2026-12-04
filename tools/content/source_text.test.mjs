// No control character in a tracked code or data file (23 November 2026): a shell heredoc turned the regex escape \b into a literal
// backspace (0x08) in nine files, so word-boundary checks such as /\bTODO\b/ and /^is\b/ silently matched nothing. Tabs, line feeds and
// carriage returns are the only control characters a source file may hold.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { ZIN } from './lib/paths.mjs';

const CODE = /\.(mjs|js|cjs|py|sh|json|jsonl|toml|txt|gui|gfx|yml|lua|asset|shader|fxh)$/i;

test('no tracked code or data file holds a control character other than tab, line feed and carriage return', () => {
  const files = execFileSync('git', ['-C', ZIN, 'ls-files', '-z'], { encoding: 'utf8', maxBuffer: 1 << 28 }).split('\0').filter(f => CODE.test(f));
  const bad = [];
  for (const rel of files) {
    let b;
    try { b = readFileSync(path.join(ZIN, rel)); } catch { continue; }
    if (b.length > 8 << 20) continue;
    for (let i = 0; i < b.length; i++) {
      const c = b[i];
      if (c < 0x20 && c !== 0x09 && c !== 0x0a && c !== 0x0d) {
        const line = b.subarray(0, i).toString('latin1').split('\n').length;
        bad.push(`${rel}:${line} 0x${c.toString(16).padStart(2, '0')}`);
        break;
      }
    }
  }
  assert.deepEqual(bad, []);
});
