// The named-constant patcher for the game's shader includes (docs/plans/map_style/proposal.md sections 1, 5.1 and 5C.2).
// Fog colours, the haze colour, the snow colour, the colour map's overlay strength, the ground tile frequency and the opacity of the
// country fill are constants inside gfx/FX/constants.fxh and gfx/FX/fow.fxh. A mod changes one only by shipping its own copy of the
// include, which a game update can silently outdate. So the copy is never written by hand: this module reads the installed game's
// include, replaces the value of each named constant, and changes nothing else. It records the SHA-256 of the installed file it
// patched and fails when a name is missing, is defined more than once, or already has the wanted value's form but cannot be parsed.
// No other mod's shader is read or copied, and the shaders themselves stay the game's.
//
// A constant is a line `static const <type> NAME = <value>;` outside a `//` comment. A number value is written in the game's own
// form (a trailing `f` is kept where the line had one); a vector value is an array and is written as `float3( a, b, c )`.
// The module stages nothing yet: the Woven World's tranche T0 uses it from a private test overlay (docs/plans/map_style/t0/).
//
//   patchConstants(text, values)                  -> { text, changed: [{ name, line, from, to }] }   (throws on a missing or repeated name)
//   patchedInclude({ game, file, values })        -> { file, text, vanillaSha256, changed }           (reads <game>/<file>)
//   node tools/content/modules/shader_constants.mjs <out file> <include, e.g. gfx/FX/constants.fxh> NAME=value [NAME=a,b,c ...]
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { GAME } from '../lib/paths.mjs';

const DEFINITION = /^(\s*static\s+const\s+(\w+)\s+(\w+)\s*=\s*)([^;]+?)(\s*;.*)$/;
const number = v => { const s = String(v); return /[.e]/i.test(s) ? s : `${s}.0`; };

function render(type, old, value) {
  if (Array.isArray(value)) {
    const n = Number(/(\d)$/.exec(type)?.[1]);
    if (!/^float[234]$/.test(type) || value.length !== n) throw new Error(`a ${type} constant takes ${n || 'no'} numbers, got ${value.length}`);
    return `${type}( ${value.map(number).join(', ')} )`;
  }
  if (type !== 'float') throw new Error(`a ${type} constant takes an array of numbers`);
  if (!Number.isFinite(Number(value))) throw new Error(`not a number: ${value}`);
  return number(value) + (/f\s*$/.test(old) ? 'f' : '');
}

export function patchConstants(text, values) {
  const newline = text.includes('\r\n') ? '\r\n' : '\n';
  const lines = text.split(newline);
  const found = new Map();
  lines.forEach((line, i) => {
    if (/^\s*\/\//.test(line)) return;
    const m = DEFINITION.exec(line);
    if (m && Object.hasOwn(values, m[3])) (found.get(m[3]) ?? found.set(m[3], []).get(m[3])).push({ i, m });
  });
  const changed = [];
  for (const name of Object.keys(values)) {
    const hits = found.get(name) ?? [];
    if (hits.length === 0) throw new Error(`shader constant ${name} is not defined in the include`);
    if (hits.length > 1) throw new Error(`shader constant ${name} is defined ${hits.length} times (lines ${hits.map(h => h.i + 1).join(', ')})`);
    const { i, m } = hits[0];
    const to = render(m[2], m[4], values[name]);
    if (to !== m[4]) { lines[i] = m[1] + to + m[5]; changed.push({ name, line: i + 1, from: m[4], to }); }
  }
  return { text: lines.join(newline), changed };
}

export function patchedInclude({ game = GAME, file, values }) {
  const vanilla = readFileSync(path.join(game, file));
  const { text, changed } = patchConstants(vanilla.toString('latin1'), values);
  return { file, text, vanillaSha256: createHash('sha256').update(vanilla).digest('hex'), changed };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [out, file, ...pairs] = process.argv.slice(2);
  if (!out || !file || pairs.length === 0) { console.error('usage: shader_constants.mjs <out file> <include> NAME=value [NAME=a,b,c ...]'); process.exit(2); }
  const values = Object.fromEntries(pairs.map(p => { const [k, v] = p.split('='); return [k, v.includes(',') ? v.split(',').map(Number) : Number(v)]; }));
  const r = patchedInclude({ file, values });
  mkdirSync(path.dirname(path.resolve(out)), { recursive: true });
  writeFileSync(out, Buffer.from(r.text, 'latin1'));
  console.log(JSON.stringify({ file: r.file, out: path.resolve(out).split(path.sep).join('/'), vanillaSha256: r.vanillaSha256, changed: r.changed }));
}
