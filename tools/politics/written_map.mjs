// The record of the map that is in the mod: the realms' capital points and the geography sites of the create_world call
// that wrote it. The builder resolves features on the map in the mod (tools/content/lib/map_features.mjs) and the state
// assignment reads the realms' points (tools/migrations/roster_state_assignment.mjs) from this record, not from the
// planning files: realm_seeds.mjs and convert_for_import.mjs may already describe the next map (the map rebuild of
// November 2026) while the mod still holds the last one written.
//
// Record it right after every map write, from the exact call and geography the write used:
//   node tools/politics/written_map.mjs [--call <create_world call json>] [--geography <geography json>]
// Numbers and names only: capital points per tag, site points and names.
//
// A later write that moves realms without a new create_world (assign_territory, K128) records its seats with
//   --points <file>   a JSON object { TAG: { x, y } } laid over the call's capitals (new realms and moved seats)
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const ZIN = path.resolve(here, '../..');
export const WRITTEN_MAP = path.join(ZIN, 'tools/content/data/geography/written_map.json');
export const DEFAULT_INPUTS = Object.freeze({ call: path.join(ZIN, 'tools/politics/data/create_world_call.json'), geography: path.join(ZIN, 'tools/content/data/geography/import/aoaz.geography.json') });

/** The record of a create_world call (its countries' capitals) and the geography it read (its sites). */
export function writtenMap(call, geography) {
  const op = call.arguments.operations.find(o => o.kind === 'create_world');
  if (!op?.countries?.realms) throw new Error('the call holds no create_world operation with workspace countries');
  return {
    note: 'The map in the mod: the realms\' capital points of the create_world call that wrote it and the sites of the geography it read (tools/politics/written_map.mjs; record it after every map write).',
    capitals: Object.fromEntries(op.countries.realms.map(r => [r.tag, r.capital])),
    sites: (geography.sites ?? []).map(s => ({ id: s.id, name: s.name, at: s.at ?? s.geometry?.coordinates })),
  };
}
let cache = null;
/** The record, read once. */
export function readWrittenMap() {
  if (!cache) cache = JSON.parse(readFileSync(WRITTEN_MAP, 'utf8'));
  return cache;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
  const call = JSON.parse(readFileSync(opt('--call', DEFAULT_INPUTS.call), 'utf8'));
  const geography = JSON.parse(readFileSync(opt('--geography', DEFAULT_INPUTS.geography), 'utf8'));
  const rec = writtenMap(call, geography);
  const points = opt('--points', null);
  if (points) { const extra = JSON.parse(readFileSync(points, 'utf8')); for (const [tag, p] of Object.entries(extra)) rec.capitals[tag] = { x: p.x, y: p.y }; rec.note += ' Seats of later assign_territory writes are laid over the capitals of the call (--points).'; }
  writeFileSync(WRITTEN_MAP, `${JSON.stringify(rec, null, 1)}\n`);
  console.log(`written map recorded: ${Object.keys(rec.capitals).length} capitals, ${rec.sites.length} sites`);
}
