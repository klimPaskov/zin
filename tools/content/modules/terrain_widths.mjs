// Land frontages for Aoaz hosts (docs/zin_defines.md, owner answer 229): rewrites combat_width and combat_support_width of the land
// terrains in the installed common/terrain/00_terrain.txt from data/terrain_widths.json. The warfare module overrides that file whole
// (writeTerrain) and passes the text through here first. Everything else in the file stays as installed. A terrain the table names but
// the file lacks, or a base value that moved with a game update, fails the build, so a stale table never ships silently.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
export const loadTerrainWidths = () => JSON.parse(readFileSync(path.join(here, '../data/terrain_widths.json'), 'utf8')).terrains;

export function landWidthText(text, terrains) {
  const want = new Map(terrains.map(t => [t.terrain, t])), seen = new Map();
  const out = [];
  let depth = 0, inCategories = false, terrain = null;
  for (const line of text.replace(/\r\n/g, '\n').split('\n')) {
    const code = line.replace(/#.*/, '');
    const head = /^\s*([A-Za-z0-9_]+)\s*=\s*\{/.exec(code);
    if (head && depth === 0) inCategories = head[1] === 'categories';
    if (head && depth === 1 && inCategories) terrain = want.has(head[1]) ? head[1] : null;
    const kv = depth === 2 && terrain && /^(\s*)(combat_width|combat_support_width)(\s*=\s*)(-?[\d.]+)(.*)$/.exec(line);
    if (kv) {
      const t = want.get(terrain), i = kv[2] === 'combat_width' ? 0 : 1;
      if (Number(kv[4]) !== t.vanilla[i]) throw new Error(`terrain widths: ${terrain}.${kv[2]} is ${kv[4]} in the game, the table expects ${t.vanilla[i]}`);
      seen.set(`${terrain}.${kv[2]}`, true);
      out.push(`${kv[1]}${kv[2]}${kv[3]}${t[kv[2]]}${kv[5]}`);
    } else out.push(line);
    depth += (code.match(/\{/g) ?? []).length - (code.match(/\}/g) ?? []).length;
    if (depth <= 1) terrain = null;
    if (depth === 0) inCategories = false;
  }
  const missing = terrains.flatMap(t => ['combat_width', 'combat_support_width'].filter(k => !seen.has(`${t.terrain}.${k}`)).map(k => `${t.terrain}.${k}`));
  if (missing.length) throw new Error(`terrain widths: the installed terrain file has no ${missing.join(', ')}`);
  return out.join('\n');
}
