// Owner answer 133 (the land regions redrawn by land; South/East at the Hardtmuth crest): writes each moved realm's region into the
// sources, text-preserving (tools/migrations/json_edit.mjs: only the region or land value changes, every other byte stays).
//   tools/content/data/world/roster.json   realms[].region, for the realms on today's map (REGION below)
//   docs/world/roster/roster_v2.json       realms[].land, for the v2 rows of those tags and the new v2 realms in the moved lands; the
//                                          durable route is the LAND judgement of docs/world/roster/tools/judgements.py, which
//                                          docs/world/roster/tools/build.py applies (the lead's ruling A), and gives the same lands
//   --population, --courts, --history      the population copies, the court files, the regional histories and the Chronicle ids
//   node docs/plans/world_regions/apply_regions.mjs            dry run: lists the changes
//   node docs/plans/world_regions/apply_regions.mjs --apply    writes the two files (--roster-only or --v2-only: one of them)
// The lists are the accepted proposal (docs/plans/world_regions/README.md, option 1 as the owner saw it).
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseJsonPositions, applyEdits } from '../../../tools/migrations/json_edit.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
export const REGION = {
  // the Long Ice: south of it is the West Lands
  GLI: 'west_lands', ULV: 'west_lands', WRL: 'west_lands',
  // the Wall's crest, and the Mirolon peninsula east of its south end
  KIN: 'magical_lands', SKB: 'magical_lands', KRR: 'magical_lands', MDH: 'magical_lands', GHU: 'magical_lands',
  // Burrikkrit lies wholly east of the Wall's crest (owner answer 158, accepting the pass 13e ruling)
  BRR: 'magical_lands',
  MIR: 'magical_lands', HAL: 'magical_lands', KRT: 'magical_lands', MOH: 'magical_lands', VNG: 'magical_lands',
  // the Ember Lands are Vez and the Nether; Olen's land lies on the southern landmass
  OLE: 'south_lands',
  // the Lands of the Sun are the Sunhot mainland; their island realms join the Islands of the South
  ELV: 'islands_of_the_south', SOY: 'islands_of_the_south', LUN: 'islands_of_the_south', IHU: 'islands_of_the_south', TRY: 'islands_of_the_south',
  // Maelwen's Isles are the tornado isles
  PLH: 'cold_lands', STI: 'tritons_islands',
  // the South Lands end at the Hardtmuth crest
  HRD: 'south_lands', LUT: 'south_lands', MIE: 'east_lands', ZAA: 'east_lands', YLK: 'east_lands', DWA: 'east_lands',
};
// roster_v2.json uses its own land codes (maelwens_isles for tritons_islands, umbravel for zols_mistake)
const V2_CODE = { tritons_islands: 'maelwens_isles', zols_mistake: 'umbravel' };
// new v2 realms (no tag today) in the moved lands, by key, from their chapters' rows
export const NEW_LAND = {
  hozoson: 'west_lands',              // cold_lands.md: Worlond's subject, south of the Long Ice
  luminor: 'magical_lands',           // ember_lands.md: the beacon coast on the Mirolon peninsula's south-east, today Vengaron's
  gelon: 'magical_lands',             // ember_lands.md: the two southern states of Halia's coast
  guuden: 'islands_of_the_south',     // lands_of_the_sun.md: on the Lunts' land
};

function editField(text, list, pick, field, value) {
  const tree = parseJsonPositions(text);
  const realms = tree.members.find(m => m.key.value === 'realms').value.items;
  const edits = [], done = [];
  for (const r of realms) {
    if (r.type !== 'object') continue;
    const want = pick(r);
    if (!want) continue;
    const m = r.members.find(x => x.key.value === field);
    if (!m) throw new Error(`no ${field} in a realm row`);
    if (m.value.value === want) continue;
    edits.push({ start: m.value.start, end: m.value.end, text: JSON.stringify(want) });
    done.push([JSON.parse(text.slice(r.start, r.end)).key ?? '?', m.value.value, want]);
  }
  return { text: applyEdits(text, edits), done };
}
const get = (r, k) => r.members.find(x => x.key.value === k)?.value;

// The population copies. population_targets.mjs --write re-shares every region total over its realms from the written map; on today's
// map that changes 246 realms' totals even with the old regions (the map has moved since the owner reviewed them), so it is not run.
// The lead's ruling (answer 133): each realm keeps its own population and the region totals change. So only the copies change:
// realms[TAG].region of the targets file, totals.byRegion (and the roster's totals.populationByRegion) as the sums of the realms' totals,
// design.regions.<code>.total to those sums (a later --write then shares the right totals), and Aenor's share of the Middle Lands
// rescaled so that it keeps its number.
function population(apply) {
  const tf = path.join(ROOT, 'tools/content/data/world/population_targets.json');
  const rf = path.join(ROOT, 'tools/content/data/world/roster.json');
  let tt = readFileSync(tf, 'utf8');
  const T = JSON.parse(tt);
  const sums = {};
  for (const [t, r] of Object.entries(T.realms)) { const reg = REGION[t] ?? r.region; sums[reg] = (sums[reg] ?? 0) + r.total; }
  const tree = parseJsonPositions(tt), mem = (o, k) => o.members.find(m => m.key.value === k).value;
  const edits = [];
  for (const m of mem(tree, 'realms').members) {
    if (!REGION[m.key.value]) continue;
    const reg = mem(m.value, 'region'); if (reg.value !== REGION[m.key.value]) edits.push({ start: reg.start, end: reg.end, text: JSON.stringify(REGION[m.key.value]) });
  }
  for (const m of mem(mem(tree, 'design'), 'regions').members) {
    const tot = mem(m.value, 'total'); if (sums[m.key.value] !== undefined && tot.value !== sums[m.key.value]) edits.push({ start: tot.start, end: tot.end, text: String(sums[m.key.value]) });
  }
  const aen = T.realms.AEN.total, share = Math.round((aen / sums.middle_lands) * 1e6) / 1e6;
  const sh = mem(mem(mem(mem(tree, 'design'), 'lore'), 'AEN'), 'share'); edits.push({ start: sh.start, end: sh.end, text: String(share) });
  const by = mem(mem(tree, 'totals'), 'byRegion');
  const order = Object.entries(sums).sort((a, b) => b[1] - a[1]);
  edits.push({ start: by.start, end: by.end, text: JSON.stringify(Object.fromEntries(order), null, 2).replace(/\n/g, '\n    ') });
  tt = applyEdits(tt, edits);
  // the roster's population by region, in the roster's own key order
  let rt = readFileSync(rf, 'utf8');
  const rtree = parseJsonPositions(rt);
  const pbr = mem(mem(rtree, 'totals'), 'populationByRegion');
  rt = applyEdits(rt, pbr.members.filter(m => sums[m.key.value] !== undefined && m.value.value !== sums[m.key.value]).map(m => ({ start: m.value.start, end: m.value.end, text: String(sums[m.key.value]) })));
  console.log('population: region totals', JSON.stringify(sums), 'Aenor share', T.design.lore.AEN.share, '->', share, `(Aenor ${aen}, check ${Math.round(share * sums.middle_lands)})`);
  if (apply) { writeFileSync(tf, tt); writeFileSync(rf, rt); console.log('population_targets.json and roster.json totals written'); }
  return sums;
}

// The court files tools/content/data/world/characters/<region>.json: each moved realm's entry is cut from its region's file whole and
// appended to its new region's file, byte for byte.
function courts(apply) {
  const dir = path.join(ROOT, 'tools/content/data/world/characters');
  const files = {};
  const load = reg => (files[reg] ??= { path: path.join(dir, `${reg}.json`), text: readFileSync(path.join(dir, `${reg}.json`), 'utf8'), add: [], cut: [] });
  const regions = ['cold_lands', 'dark_lands', 'east_lands', 'ember_lands', 'islands_of_the_south', 'lands_of_the_sun', 'magical_lands', 'middle_lands', 'north_lands', 'south_lands', 'tritons_islands', 'west_lands', 'zols_mistake'];
  const moved = [], missing = new Set(Object.keys(REGION));
  for (const reg of regions) {
    const f = load(reg), list = parseJsonPositions(f.text).items;
    f.list = list; f.keep = [];
    list.forEach(e => {
      const tag = e.members.find(m => m.key.value === 'tag')?.value.value;
      const to = REGION[tag];
      if (to) missing.delete(tag);
      if (!to || to === reg) { f.keep.push(f.text.slice(e.start, e.end)); return; }
      load(to).add.push(f.text.slice(e.start, e.end)); moved.push(`${tag} ${reg} -> ${to}`);
    });
  }
  // each file is one array of entries: it is rebuilt from its kept entries and the added ones, with the files' own separator
  for (const f of Object.values(files)) {
    const head = f.text.slice(0, f.list[0].start), foot = f.text.slice(f.list[f.list.length - 1].end);
    const nl = f.text.includes('\r\n') ? '\r\n' : '\n';   // cold_lands.json has CRLF lines, the others LF: a moved entry takes its new file's
    const t = head + [...f.keep, ...f.add.map(a => a.replace(/\r\n/g, '\n').replace(/\n/g, nl))].join(`,${nl}  `) + foot;
    f.out = t;
    JSON.parse(t);   // still valid JSON
  }
  console.log('courts moved', moved.length, moved.join('; '), '| no court entry:', [...missing].join(' ') || 'none');
  if (apply) for (const f of Object.values(files)) if (f.out !== f.text) writeFileSync(f.path, f.out);
}

// The regional histories tools/content/data/world/history/<region>.json (`countries`, one entry per realm, keyed by name) and the
// Chronicle's stable ids tools/content/data/chronicle/realm_ids.json (keyed <region>/<name>, never renumbered, since saves store them):
// each moved realm's history entry moves whole to its new region's file, and its id key is renamed to the new region with the same id,
// so `node tools/content/chronicle.mjs ids` finds it and adds nothing.
function history(apply) {
  const dir = path.join(ROOT, 'tools/content/data/world/history');
  const roster = JSON.parse(readFileSync(path.join(ROOT, 'tools/content/data/world/roster.json'), 'utf8'));
  const nameTo = new Map(roster.realms.filter(r => REGION[r.tag]).map(r => [r.name, REGION[r.tag]]));
  const regions = ['cold_lands', 'dark_lands', 'east_lands', 'ember_lands', 'islands_of_the_south', 'lands_of_the_sun', 'magical_lands', 'middle_lands', 'north_lands', 'south_lands', 'tritons_islands', 'west_lands', 'zols_mistake'];
  const files = Object.fromEntries(regions.map(reg => [reg, { path: path.join(dir, `${reg}.json`), text: readFileSync(path.join(dir, `${reg}.json`), 'utf8'), add: [] }]));
  const moved = [];
  for (const reg of regions) {
    const f = files[reg], tree = parseJsonPositions(f.text);
    f.list = tree.members.find(m => m.key.value === 'countries').value.items; f.keep = [];
    for (const e of f.list) {
      const name = e.members.find(m => m.key.value === 'name').value.value, to = nameTo.get(name);
      if (!to || to === reg) { f.keep.push(f.text.slice(e.start, e.end)); continue; }
      files[to].add.push(f.text.slice(e.start, e.end)); moved.push([name, reg, to]);
    }
  }
  for (const f of Object.values(files)) {
    const nl = f.text.includes('\r\n') ? '\r\n' : '\n';
    f.out = f.text.slice(0, f.list[0].start) + [...f.keep, ...f.add.map(a => a.replace(/\r\n/g, '\n').replace(/\n/g, nl))].join(`,${nl}    `) + f.text.slice(f.list[f.list.length - 1].end);
    JSON.parse(f.out);
  }
  const idf = path.join(ROOT, 'tools/content/data/chronicle/realm_ids.json');
  let it = readFileSync(idf, 'utf8');
  const ids = parseJsonPositions(it).members.find(m => m.key.value === 'ids').value.members;
  const edits = [];
  for (const [name, from, to] of moved) {
    const m = ids.find(x => x.key.value === `${from}/${name}`);
    if (!m) throw new Error(`no chronicle id for ${from}/${name}`);
    if (ids.some(x => x.key.value === `${to}/${name}`)) throw new Error(`the key ${to}/${name} is taken`);
    edits.push({ start: m.key.start, end: m.key.end, text: JSON.stringify(`${to}/${name}`) });
  }
  it = applyEdits(it, edits);
  console.log('histories moved', moved.length, moved.map(m => m.join(' ')).join('; '), '| ids renamed', edits.length);
  if (apply) { for (const f of Object.values(files)) if (f.out !== f.text) writeFileSync(f.path, f.out); writeFileSync(idf, it); }
}

export function run(apply) {
  if (process.argv.includes('--history')) return history(apply);
  if (process.argv.includes('--population')) return population(apply);
  if (process.argv.includes('--courts')) return courts(apply);
  const rf = path.join(ROOT, 'tools/content/data/world/roster.json');
  const vf = path.join(ROOT, 'docs/world/roster/roster_v2.json');
  const rt = readFileSync(rf, 'utf8'), vt = readFileSync(vf, 'utf8');
  const a = editField(rt, null, r => REGION[get(r, 'tag')?.value], 'region');
  const b = editField(vt, null, r => {
    const key = get(r, 'key')?.value;
    if (NEW_LAND[key]) return NEW_LAND[key];
    const today = get(r, 'today'); const tag = today?.type === 'object' ? get(today, 'tag')?.value : null;
    const reg = REGION[tag]; return reg ? (V2_CODE[reg] ?? reg) : null;
  }, 'land');
  console.log('roster.json', a.done.length); for (const d of a.done) console.log('  ', d.join(' -> '));
  console.log('roster_v2.json', b.done.length); for (const d of b.done) console.log('  ', d.join(' -> '));
  if (apply && !process.argv.includes('--v2-only')) { writeFileSync(rf, a.text); console.log('roster.json written'); }
  if (apply && !process.argv.includes('--roster-only')) { writeFileSync(vf, b.text); console.log('roster_v2.json written'); }
}
if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) run(process.argv.includes('--apply'));
