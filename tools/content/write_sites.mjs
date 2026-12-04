// Regenerates tools/content/data/sites_resolved.json, the key sites of docs/specs/01_map/02_key_sites.md resolved on the map that is in
// the mod now, never by hand:
//   node tools/content/write_sites.mjs           writes the snapshot
//   node tools/content/write_sites.mjs --check   exits 1 when the map resolves a site differently from the snapshot
// Each row of tools/content/data/sites.json names a site by the map's own features: a geography site (written_map.json), a realm's
// capital, a drawn road or wall line (the geography of the map write), a sea, lake or strait of that geography, or the start owners
// and roster regions of the states. No row names a state id, so a map rewrite (K122) changes only this snapshot. The builder module
// modules/sites.mjs reads only the snapshot, so a build never depends on the map; sites.test.mjs recomputes it and fails when the map
// has moved a site, so a map change is reviewed before the sites follow it (the same contract as write_storm_seas.mjs).
import { readFileSync, writeFileSync, readdirSync as readdirSyncRaw } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ZIN } from './lib/paths.mjs';
import { countryTable } from './lib/roster.mjs';
import { loadMap, FRAME, GEOGRAPHY_FILE } from './lib/map_features.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
export const SITES_FILE = path.join(here, 'data/sites.json');
export const SITES_RESOLVED = path.join(here, 'data/sites_resolved.json');
const OWNER = 'tools/content/write_sites.mjs; regenerate with node tools/content/write_sites.mjs, never by hand';

// ---- the map as the resolver reads it ------------------------------------------------------------------------------------------

function bmpInfo(buf) {
  if (buf.toString('ascii', 0, 2) !== 'BM') throw new Error('provinces.bmp is not a BMP');
  const offset = buf.readUInt32LE(10), width = buf.readInt32LE(18), height = buf.readInt32LE(22), bpp = buf.readUInt16LE(28), compression = buf.readUInt32LE(30);
  if (bpp !== 24 || compression !== 0 || height <= 0) throw new Error(`Unsupported provinces.bmp (bpp ${bpp}, compression ${compression}, height ${height})`);
  return { offset, width, height, stride: Math.ceil(width * 3 / 4) * 4 };
}

// Point in polygon (even-odd) on normalised coordinates.
function inRing(ring, x, y) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i], [xj, yj] = ring[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
const box = rings => { let x0 = 1, y0 = 1, x1 = 0, y1 = 0; for (const r of rings) for (const [x, y] of r) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); } return [x0, y0, x1, y1]; };
const segDist = (px, py, [ax, ay], [bx, by]) => {
  const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy;
  const t = l2 ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l2)) : 0;
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
};

function stateDetails(zin) {
  const out = new Map();
  const dir = path.join(zin, 'history/states');
  for (const f of readdirSyncSorted(dir)) {
    const t = readFileSync(path.join(dir, f), 'utf8');
    const id = Number(/\bid\s*=\s*(\d+)/.exec(t)?.[1]);
    const naval = new Set([...t.matchAll(/(\d+)\s*=\s*\{[^{}]*\bnaval_base\s*=\s*(\d+)/g)].filter(m => Number(m[2]) > 0).map(m => Number(m[1])));
    const vps = [...t.matchAll(/victory_points\s*=\s*\{\s*(\d+)\s+([\d.]+)\s*\}/g)].map(m => Number(m[1]));
    out.set(id, { naval, vps });
  }
  return out;
}
function readdirSyncSorted(dir) { return [...readdirSyncRaw(dir)].filter(n => n.endsWith('.txt')).sort(); }

/** Everything a rule may read: states, owners, regions, province adjacency, coasts, waters, land bodies. */
export function loadSiteMap(zin = ZIN) {
  const map = loadMap(zin);
  const realms = new Map(countryTable().map(c => [c.tag, c]));
  const geo = JSON.parse(readFileSync(GEOGRAPHY_FILE, 'utf8'));
  const details = stateDetails(zin);

  const terrain = new Map();
  const byColour = new Map();
  for (const line of readFileSync(path.join(zin, 'map/definition.csv'), 'utf8').split(/\r?\n/)) {
    const f = line.split(';');
    if (f.length < 7 || !/^\d+$/.test(f[0])) continue;
    terrain.set(Number(f[0]), f[6]);
    byColour.set((Number(f[1]) << 16) | (Number(f[2]) << 8) | Number(f[3]), Number(f[0]));
  }
  const type = map.typeOf;
  const isLand = p => type.get(p) === 'land';

  // one pass over the bitmap: province adjacency with border length, pixel sums and a sparse pixel sample of every province
  const buf = readFileSync(path.join(zin, 'map/provinces.bmp'));
  const { offset, width, height, stride } = bmpInfo(buf);
  const border = new Map();                 // a * KEY + b (a < b) -> shared pixel edges
  const KEY = 1 << 15;
  const sum = new Map(), sample = new Map(); // province -> [sx, sy, n]; province -> [[x, y], ...]
  const SAMPLE_EVERY = 7;
  let above = null;
  const touch = (a, b) => { if (a === b || a === undefined || b === undefined) return; const k = a < b ? a * KEY + b : b * KEY + a; border.set(k, (border.get(k) ?? 0) + 1); };
  for (let y = 0; y < height; y++) {
    const row = new Int32Array(width), r = height - 1 - y;
    for (let x = 0; x < width; x++) {
      const o = offset + r * stride + x * 3;
      const p = byColour.get((buf[o + 2] << 16) | (buf[o + 1] << 8) | buf[o]) ?? -1;
      row[x] = p;
      if (p < 0) continue;
      const s = sum.get(p); if (s) { s[0] += x; s[1] += y; s[2]++; } else sum.set(p, [x, y, 1]);
      if ((x + y * 3) % SAMPLE_EVERY === 0) { const l = sample.get(p); if (!l) sample.set(p, [[x, y]]); else if (l.length < 64) l.push([x, y]); }
      if (x > 0) touch(row[x - 1] < 0 ? undefined : row[x - 1], p);
      if (above) touch(above[x] < 0 ? undefined : above[x], p);
    }
    above = row;
  }
  const neighbours = new Map();
  for (const k of border.keys()) { const a = Math.floor(k / KEY), b = k % KEY; (neighbours.get(a) ?? neighbours.set(a, []).get(a)).push(b); (neighbours.get(b) ?? neighbours.set(b, []).get(b)).push(a); }
  const edge = (a, b) => border.get(a < b ? a * KEY + b : b * KEY + a) ?? 0;
  if ([...sum.keys()].some(p => p >= KEY)) throw new Error('sites: a province id is too large for the adjacency key');

  // the water body (geography sea or lake) of every water province: the polygon holding most of its sampled pixels
  const waters = [...geo.seas.map(s => ({ id: s.id, name: s.name, rings: s.polygons })), ...geo.lakes.map(l => ({ id: l.id, name: l.name, rings: l.polygons }))].map(w => ({ ...w, box: box(w.rings) }));
  const waterOf = new Map();
  for (const [p, pts] of sample) {
    if (isLand(p)) continue;
    const votes = new Map();
    for (const [x, y] of pts) {
      const nx = (x + 0.5) / FRAME.width, ny = (y + 0.5) / FRAME.height;
      const w = waters.find(w => nx >= w.box[0] && nx <= w.box[2] && ny >= w.box[1] && ny <= w.box[3] && w.rings.some(r => inRing(r, nx, ny)));
      if (w) votes.set(w.id, (votes.get(w.id) ?? 0) + 1);
    }
    const best = [...votes].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0];
    if (best && type.get(p) !== 'lake') waterOf.set(p, best[0]);
  }
  // A drawn lake is moved and reshaped by the drawing surface, so a lake province may lie outside the planned polygon: every connected
  // body of lake provinces takes the geography lake whose polygon centre is nearest to the body's centre.
  const lakeBody = new Map();
  for (const p of sum.keys()) {
    if (type.get(p) !== 'lake' || lakeBody.has(p)) continue;
    const members = [p]; lakeBody.set(p, members);
    for (let i = 0; i < members.length; i++) for (const q of neighbours.get(members[i]) ?? []) if (type.get(q) === 'lake' && !lakeBody.has(q)) { lakeBody.set(q, members); members.push(q); }
  }
  const lakeCentres = geo.lakes.map(l => { const b = box(l.polygons); return { id: l.id, x: (b[0] + b[2]) / 2 * FRAME.width, y: (b[1] + b[3]) / 2 * FRAME.height }; });
  for (const members of new Set(lakeBody.values())) {
    let sx = 0, sy = 0, n = 0;
    for (const p of members) { const t = sum.get(p); sx += t[0]; sy += t[1]; n += t[2]; }
    const near = lakeCentres.map(l => [l.id, Math.hypot(l.x - sx / n, l.y - sy / n)]).sort((a, b) => a[1] - b[1] || a[0].localeCompare(b[0]))[0];
    if (near) for (const p of members) waterOf.set(p, near[0]);
  }
  const straits = new Map(geo.straits.map(s => [s.id, s]));
  // the water provinces of a strait: a sampled pixel within reach (world pixels) of the strait's crossing
  const straitWater = (id, reach) => {
    const s = straits.get(id);
    if (!s) throw new Error(`sites: the geography has no strait ${id}`);
    const a = [s.between[0][0] * FRAME.width, s.between[0][1] * FRAME.height], b = [s.between[1][0] * FRAME.width, s.between[1][1] * FRAME.height];
    const out = new Set();
    for (const [p, pts] of sample) if (!isLand(p) && pts.some(([x, y]) => segDist(x, y, a, b) <= reach)) out.add(p);
    return out;
  };

  // states: owner, region, provinces, coasts, waters, centre
  const states = new Map();
  for (const s of map.states) {
    const owner = s.owner, realm = owner ? realms.get(owner) : null;
    const prov = s.provinces.filter(isLand);
    const waterNeighbours = new Set();
    for (const p of prov) for (const q of neighbours.get(p) ?? []) if (!isLand(q)) waterNeighbours.add(q);
    let sx = 0, sy = 0, n = 0;
    for (const p of prov) { const t = sum.get(p); if (t) { sx += t[0]; sy += t[1]; n += t[2]; } }
    const d = details.get(s.id) ?? { naval: new Set(), vps: [] };
    states.set(s.id, {
      id: s.id, name: s.name, owner, region: realm?.region ?? null, provinces: prov, land: prov.length > 0,
      coastal: [...waterNeighbours].some(q => type.get(q) === 'sea'), waterNeighbours,
      waters: new Set([...waterNeighbours].map(q => waterOf.get(q)).filter(Boolean)),
      naval: d.naval.size > 0, centre: n ? [sx / n, sy / n] : null,
      terrain: (() => { const c = new Map(); for (const p of prov) { const t = terrain.get(p); const k = sum.get(p)?.[2] ?? 1; c.set(t, (c.get(t) ?? 0) + k); } return [...c].sort((a, b) => b[1] - a[1] || String(a[0]).localeCompare(String(b[0])))[0]?.[0] ?? null; })(),
    });
  }
  // land state adjacency with shared border length
  const M_KEY = KEY;
  const stateAdj = new Map();
  for (const [k, n] of border) {
    const a = Math.floor(k / M_KEY), b = k % M_KEY;
    if (!isLand(a) || !isLand(b)) continue;
    const sa = map.provinceState.get(a), sb = map.provinceState.get(b);
    if (sa === undefined || sb === undefined || sa === sb) continue;
    for (const [x, y] of [[sa, sb], [sb, sa]]) { const m = stateAdj.get(x) ?? stateAdj.set(x, new Map()).get(x); m.set(y, (m.get(y) ?? 0) + n); }
  }
  // land bodies: connected land provinces
  const body = new Map();
  let bodies = 0;
  for (const p of sum.keys()) {
    if (!isLand(p) || body.has(p)) continue;
    bodies++;
    const stack = [p]; body.set(p, bodies);
    while (stack.length) { const q = stack.pop(); for (const r of neighbours.get(q) ?? []) if (isLand(r) && !body.has(r)) { body.set(r, bodies); stack.push(r); } }
  }
  for (const s of states.values()) s.body = s.provinces.length ? body.get(s.provinces[0]) : null;

  const paths = new Map([...geo.roads, ...geo.ranges].map(f => [f.id, f.path ?? f.geometry?.coordinates]));
  return { map, realms, states, stateAdj, straitWater, waterOf, paths, edge, sum };
}

// ---- rules ---------------------------------------------------------------------------------------------------------------------

const sortIds = ids => [...new Set(ids)].sort((a, b) => a - b);

// Breadth-first state steps over land state adjacency from a set of states; ties are broken by the lowest state id.
function steps(M, from) {
  const dist = new Map(), queue = sortIds(from);
  for (const s of queue) dist.set(s, 0);
  for (let i = 0; i < queue.length; i++) {
    const s = queue[i];
    for (const t of sortIds([...(M.stateAdj.get(s)?.keys() ?? [])])) if (!dist.has(t)) { dist.set(t, dist.get(s) + 1); queue.push(t); }
  }
  return dist;
}
function shortestPath(M, a, b, allowed = () => true) {
  const prev = new Map([[a, null]]), queue = [a];
  for (let i = 0; i < queue.length && !prev.has(b); i++) {
    const s = queue[i];
    for (const t of sortIds([...(M.stateAdj.get(s)?.keys() ?? [])])) if (!prev.has(t) && (allowed(t) || t === b)) { prev.set(t, s); queue.push(t); }
  }
  if (!prev.has(b)) return null;
  const out = []; for (let s = b; s !== null; s = prev.get(s)) out.unshift(s);
  return out;
}
// The states a drawn line crosses, in order, joined by the shortest land path where the line skips a state.
function lineStates(M, coords, sideFilter = null) {
  const pts = [];
  for (let i = 0; i + 1 < coords.length; i++) {
    const [ax, ay] = coords[i], [bx, by] = coords[i + 1];
    const n = Math.max(1, Math.ceil(Math.hypot((bx - ax) * FRAME.width, (by - ay) * FRAME.height) / 8));
    for (let k = 0; k < n; k++) pts.push([Math.floor((ax + (bx - ax) * k / n) * FRAME.width), Math.floor((ay + (by - ay) * k / n) * FRAME.height)]);
  }
  const last = coords.at(-1); pts.push([Math.floor(last[0] * FRAME.width), Math.floor(last[1] * FRAME.height)]);
  const seq = [];
  for (const [x, y] of pts) { const s = M.map.landStateNear(x, y, 24, id => !sideFilter || sideFilter(M.states.get(id))); if (s !== null && seq.at(-1) !== s) seq.push(s); }
  return seq;
}

const RESOLVERS = {
  site: (M, r) => [M.map.siteState(r.site, id => M.states.get(id)?.land && (!r.coastal || M.states.get(id).coastal))],
  capital: (M, r) => [capitalOf(M, r.capital)],
  // the start owners' states; with_subjects adds the realms whose roster overlord is one of them
  owned: (M, r) => {
    const tags = new Set([...r.owned, ...(r.with_subjects ? [...M.realms.values()].filter(c => r.owned.includes(c.overlordTag)).map(c => c.tag) : [])]);
    return [...M.states.values()].filter(s => s.land && tags.has(s.owner)).map(s => s.id);
  },
  region: (M, r) => [...M.states.values()].filter(s => s.land && r.region.includes(s.region)).map(s => s.id),
  all: M => [...M.states.values()].filter(s => s.land).map(s => s.id),
  ref: (M, r, done) => need(done, r.ref),
  union: (M, r, done) => r.union.flatMap(k => need(done, k)),
  // the states of each side that touch the other side
  border: (M, r) => {
    const [a, b] = r.border.map(t => new Set(RESOLVERS.owned(M, { owned: [t] })));
    const touching = (x, y) => [...x].filter(s => [...(M.stateAdj.get(s)?.keys() ?? [])].some(t => y.has(t)));
    if (!r.pair) return [...touching(a, b), ...touching(b, a)];
    // the pair of states (one per side) with the longest shared border; ties: lowest ids
    let best = null;
    for (const s of sortIds([...a])) for (const [t, n] of [...(M.stateAdj.get(s) ?? [])].sort((p, q) => p[0] - q[0])) if (b.has(t) && (!best || n > best[2])) best = [s, t, n];
    if (!best) return [];
    return r.pair === 'first' ? [best[0]] : r.pair === 'second' ? [best[1]] : [best[0], best[1]];
  },
  // the drawn line of a road or range
  line: (M, r) => {
    const coords = M.paths.get(r.line);
    if (!coords) throw new Error(`sites: the geography has no line ${r.line}`);
    if (!r.reach) return lineStates(M, coords);
    // every land state within reach (world pixels) of the line, on the side whose owners are of the given regions, or are the realms of
    // side_owned (the realms on that side that answer 133 moved to another region without moving the line)
    const out = new Set();
    for (const s of M.states.values()) {
      if (!s.land || (r.side && !r.side.includes(s.region) && !(r.side_owned ?? []).includes(s.owner))) continue;
      const near = s.provinces.some(p => {
        const t = M.sum.get(p); if (!t) return false;
        const [cx, cy] = [t[0] / t[2], t[1] / t[2]];
        for (let i = 0; i + 1 < coords.length; i++) if (segDist(cx, cy, [coords[i][0] * FRAME.width, coords[i][1] * FRAME.height], [coords[i + 1][0] * FRAME.width, coords[i + 1][1] * FRAME.height]) <= r.reach) return true;
        return false;
      });
      if (near) out.add(s.id);
    }
    return [...out];
  },
};
const need = (done, k) => { if (!done.has(k)) throw new Error(`sites: ${k} is read before it is resolved (order the rows)`); return done.get(k).states; };
function capitalOf(M, tag) {
  const realm = M.realms.get(tag);
  if (!realm) throw new Error(`sites: no realm ${tag}`);
  return realm.capitalSite ? M.map.siteState(realm.capitalSite, id => M.states.get(id)?.owner === tag) ?? realm.capitalState : realm.capitalState;
}

function applyWhere(M, ids, w, done) {
  let out = ids.filter(id => M.states.get(id)?.land);
  if (!w) return out;
  const S = id => M.states.get(id);
  if (w.coastal !== undefined) out = out.filter(id => S(id).coastal === w.coastal);
  if (w.naval_base) out = out.filter(id => S(id).naval);
  if (w.owned) out = out.filter(id => w.owned.includes(S(id).owner));
  if (w.region) out = out.filter(id => w.region.includes(S(id).region));
  if (w.not_region) out = out.filter(id => !w.not_region.includes(S(id).region));
  if (w.people) out = out.filter(id => w.people.includes(M.realms.get(S(id).owner)?.people));
  if (w.terrain) out = out.filter(id => w.terrain.includes(S(id).terrain));
  if (w.on_water) out = out.filter(id => w.on_water.some(x => S(id).waters.has(x)));
  if (w.on_strait) {
    const water = new Set(w.on_strait.flatMap(s => [...M.straitWater(s, w.reach ?? 96)]));
    out = out.filter(id => [...S(id).waterNeighbours].some(q => water.has(q)));
  }
  if (w.adjacent_to) {
    const target = new Set(w.adjacent_to.ref ? need(done, w.adjacent_to.ref) : RESOLVERS.owned(M, { owned: w.adjacent_to.owned }));
    out = out.filter(id => [...(M.stateAdj.get(id)?.keys() ?? [])].some(t => target.has(t)));
  }
  if (w.adjacent_foreign) {
    // touches a state whose owner is neither the listed realms nor one of their subjects at the start
    const own = new Set([...w.adjacent_foreign, ...[...M.realms.values()].filter(c => w.adjacent_foreign.includes(c.overlordTag)).map(c => c.tag)]);
    out = out.filter(id => [...(M.stateAdj.get(id)?.keys() ?? [])].some(t => S(t)?.owner && !own.has(S(t).owner)));
  }
  if (w.other_body_than) { const b = new Set(need(done, w.other_body_than).map(id => S(id).body)); out = out.filter(id => !b.has(S(id).body)); }
  if (w.same_body_as) { const b = new Set(need(done, w.same_body_as).map(id => S(id).body)); out = out.filter(id => b.has(S(id).body)); }
  if (w.not) { const x = new Set(w.not.flatMap(k => need(done, k))); out = out.filter(id => !x.has(id)); }
  return out;
}

function pick(M, ids, p, done) {
  if (!p) return ids;
  if (p.nearest || p.farthest) {
    const from = need(done, p.nearest ?? p.farthest), d = steps(M, from);
    if (p.farthest) {
      const reach = ids.filter(id => d.has(id));
      reach.sort((a, b) => d.get(b) - d.get(a) || a - b);
      return reach.slice(0, p.count ?? 1);
    }
    // nearest by state steps over land; a state with no land path (across a strait) ranks after every reachable one, by the straight
    // distance between state centres
    const centres = from.map(id => M.states.get(id).centre).filter(Boolean);
    const straight = id => Math.min(...centres.map(c => Math.hypot(c[0] - M.states.get(id).centre[0], c[1] - M.states.get(id).centre[1])));
    const rank = id => (d.has(id) ? d.get(id) : 1e6 + straight(id));
    return [...ids].sort((a, b) => rank(a) - rank(b) || a - b).slice(0, p.count ?? 1);
  }
  if (p.closest_to_region) {
    // nearest by straight distance (state centres, world pixels) to any state of the given regions
    const target = [...M.states.values()].filter(s => s.land && p.closest_to_region.includes(s.region) && s.centre);
    const dist = id => Math.min(...target.map(t => Math.hypot(t.centre[0] - M.states.get(id).centre[0], t.centre[1] - M.states.get(id).centre[1])));
    return [...ids].sort((a, b) => dist(a) - dist(b) || a - b).slice(0, p.count ?? 1);
  }
  if (p.path) {
    // shortest land path joining the states in the given order (a road drawn as a line already comes in order)
    const out = [];
    for (let i = 0; i < ids.length; i++) {
      if (!out.length) { out.push(ids[i]); continue; }
      const seg = shortestPath(M, out.at(-1), ids[i]);
      if (!seg) throw new Error(`sites: no land path from ${out.at(-1)} to ${ids[i]}`);
      out.push(...seg.slice(1));
    }
    return out;
  }
  if (p.largest_body) {
    const count = new Map(); for (const id of ids) count.set(M.states.get(id).body, (count.get(M.states.get(id).body) ?? 0) + 1);
    const top = [...count].sort((a, b) => b[1] - a[1] || a[0] - b[0])[0]?.[0];
    return ids.filter(id => M.states.get(id).body === top);
  }
  throw new Error(`sites: unknown pick ${JSON.stringify(p)}`);
}

/** Resolves every row of sites.json in order; rows may read earlier rows. Throws on a row that resolves to nothing or a state row with more than one state. */
export function resolveSites(table = JSON.parse(readFileSync(SITES_FILE, 'utf8')), M = loadSiteMap()) {
  const done = new Map(), failures = [];
  for (const row of table.rows) {
    const op = Object.keys(RESOLVERS).find(k => k in row.rule);
    if (!op) throw new Error(`sites: ${row.key} has no rule`);
    let ids = RESOLVERS[op](M, row.rule, done).filter(id => id !== null && id !== undefined);
    ids = applyWhere(M, ids, row.where, done);
    ids = pick(M, row.pick?.path ? ids : sortIds(ids), row.pick, done);
    if (!row.pick?.path && !row.rule.line) ids = sortIds(ids);
    else ids = [...new Set(ids)];
    if (!ids.length && !row.optional) failures.push(`${row.key} resolves to no state`);
    if (row.kind === 'state' && ids.length > 1) failures.push(`${row.key} is a state site and resolves to ${ids.length} states`);
    done.set(row.key, { states: ids });
  }
  if (failures.length) throw new Error(`sites:\n  ${failures.join('\n  ')}`);
  const sites = table.rows.filter(row => !row.internal).map(row => ({
    key: row.key, kind: row.kind, trigger: row.trigger ?? `zin_is_site_${row.key}`,
    states: done.get(row.key).states, names: done.get(row.key).states.map(id => M.states.get(id).name),
    owners: [...new Set(done.get(row.key).states.map(id => M.states.get(id).owner))].sort(),
  }));
  // the central sea: every sea strategic region holding a province of the geography's central sea
  const regionOf = new Map();
  for (const f of readdirSyncRaw(path.join(ZIN, 'map/strategicregions')).filter(n => n.endsWith('.txt')).sort()) {
    const t = readFileSync(path.join(ZIN, 'map/strategicregions', f), 'utf8');
    const id = Number(/\bid\s*=\s*(\d+)/.exec(t)?.[1]);
    for (const p of (/\bprovinces\s*=\s*\{([^}]*)\}/.exec(t)?.[1] ?? '').trim().split(/\s+/).filter(Boolean)) regionOf.set(Number(p), id);
  }
  const seaCentral = sortIds([...M.waterOf].filter(([, w]) => table.seaCentral.includes(w)).map(([p]) => regionOf.get(p)).filter(Number.isInteger));
  if (!seaCentral.length) throw new Error('sites: the central sea has no sea region');
  return { schema: 1, owner: OWNER, note: 'The key sites resolved on the map in the mod (history/states, map/provinces.bmp, map/definition.csv, map/strategicregions, written_map.json, the geography of the map write, data/world roster). The builder (modules/sites.mjs) writes common/scripted_triggers/zin_sites.txt from this file.', sites, seaCentral };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const fresh = resolveSites();
  if (process.argv.includes('--check')) {
    const old = JSON.parse(readFileSync(SITES_RESOLVED, 'utf8'));
    const same = JSON.stringify({ s: old.sites.map(s => [s.key, s.states]), c: old.seaCentral }) === JSON.stringify({ s: fresh.sites.map(s => [s.key, s.states]), c: fresh.seaCentral });
    console.log(JSON.stringify({ same }));
    process.exit(same ? 0 : 1);
  }
  writeFileSync(SITES_RESOLVED, JSON.stringify(fresh, null, 1) + '\n');
  for (const s of fresh.sites) console.log(`${s.key.padEnd(28)} ${String(s.states.length).padStart(4)}  ${s.owners.join(' ').slice(0, 60)}  ${s.names.slice(0, 4).join(', ')}`);
  console.log(`central sea: ${fresh.seaCentral.join(' ')}`);
}
