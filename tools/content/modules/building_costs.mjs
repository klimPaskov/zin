// Building costs for the age (docs/zin_defines.md, tranche 3): rewrites named numeric fields of top-level building blocks in the installed
// common/buildings/00_buildings.txt from data/building_costs.json. The vanilla-removal step overrides that file whole
// (buildTrimmedEngineFiles) and passes the text through here first. A field the table names but the file lacks, or a base value that
// moved with a game update, fails the build.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
export const loadBuildingCosts = () => JSON.parse(readFileSync(path.join(here, '../data/building_costs.json'), 'utf8')).buildings;

export function withBuildingCosts(text, rows) {
  const want = new Map(rows.map(r => [`${r.building}.${r.field}`, r])), seen = new Set();
  let current = null;
  const out = text.split('\n').map(line => {
    const open = /^\t([A-Za-z0-9_]+)\s*=\s*\{/.exec(line);
    if (open) { current = open[1]; return line; }
    if (/^\t\}/.test(line)) { current = null; return line; }
    const kv = current && /^(\t\t)([a-z_]+)(\s*=\s*)(-?[\d.]+)(.*)$/.exec(line);
    const r = kv && want.get(`${current}.${kv[2]}`);
    if (!r) return line;
    if (Number(kv[4]) !== r.vanilla) throw new Error(`building costs: ${current}.${kv[2]} is ${kv[4]} in the game, the table expects ${r.vanilla}`);
    seen.add(`${current}.${kv[2]}`);
    return `${kv[1]}${kv[2]}${kv[3]}${r.value}${kv[5]}`;
  });
  const missing = [...want.keys()].filter(k => !seen.has(k));
  if (missing.length) throw new Error(`building costs: the installed buildings file has no ${missing.join(', ')}`);
  return out.join('\n');
}
