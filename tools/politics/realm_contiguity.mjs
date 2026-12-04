// Every realm is one connected body of land (owner, 9 November 2026: "make sure that every country has connected
// landmass ... no way to get to the territory without going through somebody else's land"). A realm's land provinces
// are joined by a shared pixel edge in map/provinces.bmp (not across an impassable adjacency) and by the sea crossings
// of map/adjacencies.csv. The part that holds the realm's capital is its body; another part on a landmass the body also
// stands on is an exclave, while a part on a landmass of its own is an island and is allowed. Land of no realm (the wild
// lands) is nobody's land and does not join two parts.
//
// The map tool grows every realm from its claims and gives the province under each point to its realm, so a written map
// can still leave pieces apart from their realm. The plan below repairs the written map state by state, and the map
// tool writes it (hoi4.map_rewrite update_states), so the borders stay on the state lines the tool drew:
//   - a realm whose body must reach the sea (SHORE_REALMS) and does not joins its nearest coastal exclave to its body
//     through the fewest provinces of the states between them;
//   - an exclave that is a large share of its realm (JOIN) joins its body the same way when the way is short;
//   - every other exclave goes to the neighbour it shares the longest border with.
// A state that holds a realm's capital never moves, and no move may split the realm that loses the state.
//
//   node tools/politics/realm_contiguity.mjs              the exclaves of the map in the mod and the plan, writes nothing
//   node tools/politics/realm_contiguity.mjs --call <f>   also writes the update_states call of the plan to <f>
//
// Inputs (read-only): map/provinces.bmp, map/definition.csv, map/adjacencies.csv, history/states, the realms' capital
// points (tools/content/data/geography/written_map.json) and the roster (tools/content/data/world/roster.json).
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LAND_SEARCH_PIXELS } from '../content/lib/map_features.mjs';
import { CLOSED_WATERS } from '../content/geography/drawing_surface.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
export const ZIN = path.resolve(here, '../..');

/** Realms whose body reaches the sea, and the ruling behind each. */
export const SHORE_REALMS = Object.freeze({ AEN: 'owner, 9 November 2026: Aenor "should have a shore and logical borders and still be the largest in the middle lands"' });
/** Realms that stay the largest of their region (by land provinces), and the ruling behind each. */
export const LARGEST_IN_REGION = Object.freeze({ AEN: 'owner, 9 November 2026: Aenor "must still remain the biggest country in the middle of the middle lands"' });
/**
 * Joining instead of giving away: an exclave holding at least minShare of its realm's land provinces joins its body when
 * the states between them hold at most maxCostRatio times the exclave's provinces. maxRounds bounds the repair loop and
 * maxPathTries the paths tried for one join. A way that joins a realm's seat to its body may cut pieces of up to
 * seatAllowance provinces off the realms it crosses.
 */
export const JOIN = Object.freeze({ minShare: 0.2, maxCostRatio: 1, maxRounds: 4000, maxPathTries: 24, seatAllowance: 12 });
/**
 * The overseas holdings (owner K101, 9 November 2026): Aenor holds a crown port on the West Lands shore of the central
 * sea, and Lerendor, the western merchant leagues (Saopon, Corogon), the Tritons Islands sailors (Benan, Fineger, Santon)
 * and the Streimai tide-folk (Vatolt, Tamoyyan) hold overseas ports. Which coast each holds is proposed (the vault's Canon
 * Policy) until the owner accepts it: here each takes one coastal state of the named region, on a landmass its body does
 * not stand on, the nearest to its capital (Aenor: nearest Parim, the end of the old sea road). A holding is an island
 * of its realm, not an exclave; the regions name where the dossiers send each people's ships.
 */
export const HOLDINGS = Object.freeze([
  { tag: 'AEN', region: 'west_lands', ground: "K101: the crown port on the West Lands shore of the central sea, the last of Aenor's First Age trade stations" },
  { tag: 'LER', region: 'middle_lands', ground: 'K101: Lerendor, the largest fleet, keeps a port on the Middle Lands shore across the Leren Sea' },
  { tag: 'SAO', region: 'islands_of_the_south', ground: 'K101: a factory of the Saopon merchant league in the Islands of the South' },
  { tag: 'CRG', region: 'islands_of_the_south', ground: 'K101: a factory of the Corogon consuls in the Islands of the South' },
  { tag: 'BEN', region: 'west_lands', ground: 'K101: a Benan corsair haven on the West Lands coast facing the arcs' },
  { tag: 'FNG', region: 'cold_lands', ground: "K101: the Fineger pilots' station on the Cold Lands shore" },
  { tag: 'SNT', region: 'islands_of_the_south', ground: "K101: a Santon settlement on Soyano's coast in the Islands of the South" },
  { tag: 'VAT', region: 'cold_lands', ground: 'K101: a Vatolt tide-folk settlement on the Cold Lands shore across from Lochvait' },
  { tag: 'TAM', region: 'islands_of_the_south', ground: "K101: a Tamoyyan tide-folk settlement on Elvana's coast in the Islands of the South" },
]);
/**
 * Forts along a river (owner K113, 9 November 2026: "there are fortifications along the river than the southern one
 * holds"): every land province on the given bank of the written river of a closed water (drawing_surface.mjs
 * CLOSED_WATERS) holds a land fort (bunker) of at least this level. The bank is read across the river from each river
 * pixel within searchPx of the water's course, reachPx along the course's normal; a province needs minPixels such
 * readings.
 */
export const FORT_LINES = Object.freeze([Object.freeze({ water: 'strait_coldor_channel', bank: 'south', building: 'bunker', level: 2, searchPx: 24, reachPx: 6, minPixels: 3, borderFromShare: 0.12, sidePx: 160, borderPasses: 24, northRealms: Object.freeze(['YEI', 'HLD', 'HOR', 'PLT']) })]);
/** The provinces on a fort line's bank: [{ province, readings }]. */
/**
 * The main stem of a closed water's river on the written map: the shortest run of river pixels (8-connected) from the
 * river pixel nearest the course's source to the one nearest its mouth, inside the course's box widened by padPx.
 * Tributaries branch off it and are not part of it. Returns [[x, y], ...] from the source, or [] when none joins them.
 * Where the river is drawn as water (the Long Ice's lake provinces, K212), lake pixels carry the stem like river pixels.
 */
export const waterAt = (map, x, y) => { if (map.riverAt(x, y)) return true; const p = map.provinceAt(x, y); return p !== null && map.type.get(p) === 'lake'; };
// the stem steps over the short land at a crossing between two lakes (a neck of a few px): water within 2 px counts
const nearWater = (map, x, y) => { for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) if (waterAt(map, x + dx, y + dy)) return true; return false; };
export function riverStem(map, course, padPx = 48) {
  const xs = course.map(p => p[0]), ys = course.map(p => p[1]);
  const x0 = Math.min(...xs) - padPx, y0 = Math.min(...ys) - padPx, x1 = Math.max(...xs) + padPx, y1 = Math.max(...ys) + padPx, w = x1 - x0 + 1;
  const nearest = ([px, py]) => {
    for (let r = 0; r <= padPx; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
      if (waterAt(map, px + dx, py + dy)) return [px + dx, py + dy];
    }
    return null;
  };
  const a = nearest(course[0]), b = nearest(course.at(-1));
  if (!a || !b) return [];
  const key = (x, y) => (y - y0) * w + (x - x0), prev = new Map([[key(...a), -1]]), queue = [a];
  for (let q = 0; q < queue.length; q++) {
    const [x, y] = queue[q];
    if (x === b[0] && y === b[1]) break;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) {
      const nx = x + dx, ny = y + dy;
      if (nx < x0 || ny < y0 || nx > x1 || ny > y1 || prev.has(key(nx, ny)) || !(waterAt(map, nx, ny) || (map.type.size && nearWater(map, nx, ny)))) continue;
      prev.set(key(nx, ny), key(x, y)); queue.push([nx, ny]);
    }
  }
  if (!prev.has(key(...b))) return [];
  const out = [];
  for (let k = key(...b); k !== -1; k = prev.get(k)) out.push([x0 + (k % w), y0 + Math.floor(k / w)]);
  return out.reverse();
}

export function fortProvinces(map, line, waters = CLOSED_WATERS, { fromShare = 0 } = {}) {
  const course = waters.find(w => w.id === line.water)?.river?.path;
  if (!course) return [];
  const stem = map.stems?.get(line.water) ?? riverStem(map, course);
  (map.stems ??= new Map()).set(line.water, stem);
  const sign = line.bank === 'south' ? 1 : -1, k = line.normalPx ?? 4, count = new Map();
  for (let i = Math.floor(fromShare * stem.length); i < stem.length; i++) {
    // the stem's local direction and its normal toward the bank (south: positive y)
    const [ax, ay] = stem[Math.max(0, i - k)], [bx, by] = stem[Math.min(stem.length - 1, i + k)], len = Math.hypot(bx - ax, by - ay);
    if (!len) continue;
    let nx = -(by - ay) / len, ny = (bx - ax) / len;
    if (Math.sign(ny || 1) !== sign) { nx = -nx; ny = -ny; }
    const [x, y] = stem[i];
    for (let s = 1, land = 0; s <= line.reachPx + (line.waterPx ?? 24) && land < line.reachPx; s++) {   // water (river or lake) is crossed, then the first land
      const px = Math.round(x + nx * s), py = Math.round(y + ny * s);
      if (waterAt(map, px, py)) continue;
      land++;
      const p = map.provinceAt(px, py);
      if (p !== null && map.type.get(p) === 'land') count.set(p, (count.get(p) ?? 0) + 1);
      break;
    }
  }
  return [...count].filter(([, n]) => n >= line.minPixels).map(([province, readings]) => ({ province, readings })).sort((a, b) => a.province - b.province);
}
/**
 * Bridges over a river (owner K113: "there are many bridges that are used and dams, and main roads, but they are guarded"):
 * the engine draws a railway bridge wherever a railway crosses a river, and the High Roads are the railways (K100). A
 * fort line's river carries at least minCrossings railways from bank to bank, at least spacingPx apart along the river;
 * a new one runs from a north-bank to a south-bank province that touch, on to the nearest railway on each side (at most
 * reachSteps provinces), at the given level.
 */
export const BRIDGES = Object.freeze({ minCrossings: 5, spacingPx: 120, reachSteps: 6, level: 2 });
/** The railway crossings of a fort line's river and the railways to add: { crossings: [[a, b]], add: [{ level, provinces }] }. */
export function bridgePlan(map, line, opts = BRIDGES) {
  const south = new Set(fortProvinces(map, line).map(b => b.province));
  const north = new Set(fortProvinces(map, { ...line, bank: line.bank === 'south' ? 'north' : 'south' }).map(b => b.province));
  const x = p => map.centre(p)[0];
  const crossings = [];
  for (const r of map.railways) for (let k = 0; k + 1 < r.provinces.length; k++) {
    const a = r.provinces[k], b = r.provinces[k + 1];
    if ((north.has(a) && south.has(b)) || (south.has(a) && north.has(b))) crossings.push([a, b]);
  }
  const railed = new Set(map.railways.flatMap(r => r.provinces));
  const taken = crossings.map(([a, b]) => (x(a) + x(b)) / 2);
  const pairs = [];
  for (const n of [...north].sort((a, b) => a - b)) for (const s of map.near.get(n) ?? []) if (south.has(s)) pairs.push([n, s, (x(n) + x(s)) / 2]);
  pairs.sort((a, b) => a[2] - b[2] || a[0] - b[0] || a[1] - b[1]);
  // a path from a bank province over its own side's land to the nearest railway province
  const toRail = (p, other) => {
    if (railed.has(p)) return [p];
    const prev = new Map([[p, null]]);
    for (let frontier = [p], step = 0; frontier.length && step < opts.reachSteps; step++) {
      const next = [];
      for (const q of frontier) for (const r of [...(map.near.get(q) ?? [])].sort((a, b) => a - b)) {
        if (prev.has(r) || other.has(r) || map.type.get(r) !== 'land') continue;
        prev.set(r, q);
        if (railed.has(r)) { const way = []; for (let v = r; v !== null; v = prev.get(v)) way.push(v); return way.reverse(); }
        next.push(r);
      }
      frontier = next;
    }
    return [p];
  };
  const add = [];
  for (const [n, s, mx] of pairs) {
    if (crossings.length + add.length >= opts.minCrossings) break;
    if (taken.some(t2 => Math.abs(t2 - mx) < opts.spacingPx)) continue;
    const up = toRail(n, south), down = toRail(s, north);
    add.push({ level: opts.level, provinces: [...up.reverse(), ...down] });
    taken.push(mx);
  }
  return { crossings, add };
}
/**
 * The region a state's land lies in, for a holding: the roster region of the other realms whose land touches it (the
 * holder's own land beside it does not count), or for an island the region of the nearest state another realm holds.
 */
export function landRegion(map, own, s, region, members) {
  const holder = own.owner.get(s), count = new Map();
  for (const p of members.get(s)) for (const q of map.near.get(p) ?? []) { const t = own.home.get(q), o = own.owner.get(t); if (o && t !== s && o !== holder) count.set(region.get(o), (count.get(region.get(o)) ?? 0) + 1); }
  const touched = [...count].sort((a, b) => b[1] - a[1] || String(a[0]).localeCompare(String(b[0])))[0]?.[0];
  if (touched) return touched;
  const centre = ps => [ps.reduce((a, p) => a + map.centre(p)[0], 0) / ps.length, ps.reduce((a, p) => a + map.centre(p)[1], 0) / ps.length];
  const [x, y] = centre(members.get(s));
  let best = null;
  for (const [t, ps] of members) {
    const o = own.owner.get(t);
    if (!o || o === holder) continue;
    const [cx, cy] = centre(ps), d = (cx - x) ** 2 + (cy - y) ** 2;
    if (!best || d < best.d || (d === best.d && t < best.t)) best = { d, t, r: region.get(o) };
  }
  return best?.r ?? null;
}
/**
 * A realm's seat is the victory point the map tool gives the province under its capital point (value seatValue). When
 * that province goes to another realm (a capital part with no way to its body), its point drops to oldSeatValue and the
 * realm's new seat state (the one the state assignment seats it in: the nearest state it owns to the capital point,
 * within searchPx) carries seatValue on its highest victory point, or on its largest land province when it has none.
 */
export const SEAT = Object.freeze({ seatValue: 25, oldSeatValue: 3, searchPx: 96 });
/** The victory point changes of a plan's seat moves: state id -> the state's whole victoryPoints list. */
export function seatPlan(map, own, capitals, opts = SEAT) {
  // victory points by province (they follow their provinces into the states the plan moves them to)
  const pv = new Map(map.states.flatMap(s => s.vps.map(v => [v.provinceId, v.value]))), out = new Map();
  const members = new Map(); for (const [p, s] of own.home) (members.get(s) ?? members.set(s, []).get(s)).push(p);
  const vpsOf = s => out.get(s) ?? (members.get(s) ?? []).filter(p => pv.has(p)).sort((a, b) => a - b).map(p => ({ provinceId: p, value: pv.get(p) }));
  // the realms whose capital province another realm holds
  const seatMoves = [...capitals].filter(([tag, pin]) => pin !== null && own.owner.get(own.home.get(pin)) && own.owner.get(own.home.get(pin)) !== tag && [...own.owner.values()].includes(tag)).map(([tag, pin]) => ({ tag, from: own.home.get(pin) }));
  for (const { tag, from } of seatMoves) {
    const at = capitals.points.get(tag), pin = capitals.get(tag);
    const old = vpsOf(from);
    if (old.some(v => v.provinceId === pin && v.value >= opts.seatValue)) out.set(from, old.map(v => (v.provinceId === pin ? { ...v, value: opts.oldSeatValue } : v)));
    // the state the assignment seats the realm in: square rings round the point, row then column
    let seat = null;
    for (let r = 0; r <= opts.searchPx && seat === null; r++) for (let dy = -r; dy <= r && seat === null; dy++) for (let dx = -r; dx <= r; dx++) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
      const p = map.provinceAt(at[0] + dx, at[1] + dy), s = p === null ? undefined : own.home.get(p);
      if (s !== undefined && own.owner.get(s) === tag) { seat = s; break; }
    }
    if (seat === null) continue;
    const vps = vpsOf(seat);
    if (vps.some(v => v.value >= opts.seatValue)) continue;
    if (vps.length) { const top = vps.reduce((a, v) => (v.value > a.value ? v : a)); top.value = opts.seatValue; }
    else {
      const land = [...own.home].filter(([, s]) => s === seat).map(([p]) => p).sort((a, b) => map.area[b] - map.area[a] || a - b);
      vps.push({ provinceId: land[0], value: opts.seatValue });
    }
    out.set(seat, vps);
  }
  return out;
}
/**
 * A fort line's river is a border (owner K113: the yetis north of the Long Ice, the south bank with the southern realms).
 * Every land province within sidePx of the river's stem (below its first stretch, borderFromShare of the stem, where
 * both banks are still one land) lies on the side of the stem its centre is on, or on the bank the stem's bank readings
 * reach it from when they reach it from one bank only. The line's northRealms hold the north
 * side and every other realm the south: a realm's provinces on the other side go to the realm of that side they share
 * the longest border with, from the river inward until nothing moves. A state with all its land moved changes owner;
 * other provinces join that realm's state they touch most. A realm's capital province never moves. Mutates own;
 * returns [{ province, from, to }].
 */
export function riverBorderFix(map, own, capitals, lines = FORT_LINES) {
  const changed = [], caps = new Set(capitals.values());
  for (const line of lines) {
    const course = CLOSED_WATERS.find(w => w.id === line.water)?.river?.path;
    if (!course || !line.northRealms) continue;
    const stem = map.stems?.get(line.water) ?? riverStem(map, course);
    (map.stems ??= new Map()).set(line.water, stem);
    if (!stem.length) continue;
    const from = Math.floor(line.borderFromShare * stem.length), k = line.normalPx ?? 4;
    // the side of each land province near the river: the sign of its centre against the nearest stem pixel's normal
    const side = new Map(), xs = stem.map(p => p[0]), ys = stem.map(p => p[1]), pad = line.sidePx;
    const x0 = Math.min(...xs) - pad, x1 = Math.max(...xs) + pad, y0 = Math.min(...ys) - pad, y1 = Math.max(...ys) + pad;
    for (const p of own.home.keys()) {
      const [cx, cy] = map.centre(p);
      if (cx < x0 || cx > x1 || cy < y0 || cy > y1) continue;
      let bi = -1, bd = Infinity;
      for (let i = 0; i < stem.length; i += 2) { const d = (stem[i][0] - cx) ** 2 + (stem[i][1] - cy) ** 2; if (d < bd) { bd = d; bi = i; } }
      if (bi < from || Math.sqrt(bd) > pad) continue;
      const [ax, ay] = stem[Math.max(0, bi - k)], [bx, by] = stem[Math.min(stem.length - 1, bi + k)];
      // the cross product of the stem's direction (source to mouth, westward to eastward) and the centre: south is positive y
      const nx = -(by - ay), ny = bx - ax, dot = (cx - stem[bi][0]) * nx + (cy - stem[bi][1]) * ny;
      if (dot === 0) continue;
      side.set(p, (ny >= 0 ? dot > 0 : dot < 0) ? 'south' : 'north');
    }
    // a province the stem's bank readings reach from one bank only lies on that bank (a bend can put its centre across)
    const bankS = new Set(fortProvinces(map, { ...line, bank: 'south' }, CLOSED_WATERS, { fromShare: line.borderFromShare }).map(b => b.province));
    const bankN = new Set(fortProvinces(map, { ...line, bank: 'north' }, CLOSED_WATERS, { fromShare: line.borderFromShare }).map(b => b.province));
    for (const p of bankS) if (!bankN.has(p)) side.set(p, 'south');
    for (const p of bankN) if (!bankS.has(p)) side.set(p, 'north');
    const sideOf = tag => (line.northRealms.includes(tag) ? 'north' : 'south');
    const tagOf = p => own.owner.get(own.home.get(p));
    for (let pass = 0; pass < line.borderPasses; pass++) {
      const plan = [];
      for (const [p, s] of side) {
        const t0 = tagOf(p);
        if (!t0 || sideOf(t0) === s || caps.has(p)) continue;
        const share = new Map();
        for (const q of map.near.get(p) ?? []) { const t1 = tagOf(q); if (t1 && sideOf(t1) === s) share.set(t1, (share.get(t1) ?? 0) + Math.max(1, map.borderOf(p, q))); }
        const to = [...share].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0]?.[0];
        if (to) plan.push({ p, from: t0, to });
      }
      if (!plan.length) break;
      const byState = new Map();
      for (const x of plan) { const s = own.home.get(x.p); (byState.get(s) ?? byState.set(s, []).get(s)).push(x); }
      for (const [s, xs2] of [...byState].sort((a, b) => a[0] - b[0])) {
        const land = [...own.home].filter(([, st]) => st === s).map(([q]) => q);
        const to = xs2[0].to;
        if (xs2.length === land.length && xs2.every(x => x.to === to)) { own.owner.set(s, to); for (const x of xs2) changed.push({ province: x.p, from: x.from, to }); continue; }
        for (const x of xs2) {
          const score = new Map();
          for (const q of map.near.get(x.p) ?? []) { const st = own.home.get(q); if (own.owner.get(st) === x.to) score.set(st, (score.get(st) ?? 0) + Math.max(1, map.borderOf(x.p, q))); }
          const into = [...score].sort((a, b) => b[1] - a[1] || a[0] - b[0])[0]?.[0];
          if (into === undefined) continue;
          own.home.set(x.p, into); changed.push({ province: x.p, from: x.from, to: x.to });
        }
      }
    }
  }
  return changed;
}

/** A holding is never taken from a realm left with this many states or fewer. */
export const HOLDING_MIN_GIVER_STATES = 4;

/** The written map: provinces, their pixel borders, the sea crossings, the states and their owners. */
export function readWrittenMap(zin = ZIN) {
  const colour = new Map(), type = new Map(), terrain = new Map(), resources = new Map();
  for (const line of readFileSync(path.join(zin, 'map/definition.csv'), 'utf8').split(/\r?\n/u)) {
    const f = line.split(';');
    if (f.length < 5 || !/^\d+$/u.test(f[0])) continue;
    colour.set((+f[1] << 16) | (+f[2] << 8) | +f[3], +f[0]);
    type.set(+f[0], f[4]);
    terrain.set(+f[0], f[6]);
  }
  const bmp = readFileSync(path.join(zin, 'map/provinces.bmp'));
  const off = bmp.readUInt32LE(10), W = bmp.readInt32LE(18), H = Math.abs(bmp.readInt32LE(22)), row = Math.ceil((W * 3) / 4) * 4;
  const maxId = Math.max(...colour.values());
  const area = new Float64Array(maxId + 1), sx = new Float64Array(maxId + 1), sy = new Float64Array(maxId + 1);
  const box = [new Float64Array(maxId + 1).fill(Infinity), new Float64Array(maxId + 1).fill(Infinity), new Float64Array(maxId + 1).fill(-1), new Float64Array(maxId + 1).fill(-1)];
  // border pixels between two provinces, keyed low * KEY + high
  const KEY = maxId + 1, border = new Map();
  let above = new Int32Array(W).fill(-1);
  for (let y = 0; y < H; y++) {
    const line = new Int32Array(W), o0 = off + (H - 1 - y) * row;
    for (let x = 0; x < W; x++) {
      const o = o0 + x * 3, p = colour.get((bmp[o + 2] << 16) | (bmp[o + 1] << 8) | bmp[o]) ?? -1;
      line[x] = p;
      if (p < 0) continue;
      area[p]++; sx[p] += x; sy[p] += y;
      if (x < box[0][p]) box[0][p] = x; if (y < box[1][p]) box[1][p] = y; if (x > box[2][p]) box[2][p] = x; if (y > box[3][p]) box[3][p] = y;
      for (const q of [x > 0 ? line[x - 1] : -1, above[x]]) {
        if (q < 0 || q === p) continue;
        const k = p < q ? p * KEY + q : q * KEY + p;
        border.set(k, (border.get(k) ?? 0) + 1);
      }
    }
    above = line;
  }
  const crossings = [], impassable = new Set();
  for (const line of readFileSync(path.join(zin, 'map/adjacencies.csv'), 'utf8').split(/\r?\n/u).slice(1)) {
    const f = line.split(';');
    if (f.length < 3 || !/^\d+$/u.test(f[0]) || !/^\d+$/u.test(f[1])) continue;
    const a = +f[0], b = +f[1], k = a < b ? a * KEY + b : b * KEY + a;
    if (f[2] === 'impassable') impassable.add(k); else if (f[2] === 'sea' || f[2] === '') crossings.push([a, b]);
  }
  const states = [], buildings = new Map();
  for (const file of readdirSync(path.join(zin, 'history/states')).filter(n => n.endsWith('.txt')).sort()) {
    const t = readFileSync(path.join(zin, 'history/states', file), 'utf8');
    const id = Number(/\bid\s*=\s*(\d+)/u.exec(t)?.[1]);
    const owner = /\bowner\s*=\s*([A-Z0-9]{3})/u.exec(t)?.[1] ?? null;
    const provinces = (/\bprovinces\s*=\s*\{([^}]*)\}/u.exec(t)?.[1] ?? '').trim().split(/\s+/u).filter(Boolean).map(Number);
    // the province buildings of the state's history (province = { building = level ... })
    const block = /\bbuildings\s*=\s*\{((?:[^{}]|\{[^{}]*\})*)\}/u.exec(t)?.[1] ?? '';
    for (const m of block.matchAll(/(\d+)\s*=\s*\{([^}]*)\}/gu)) buildings.set(Number(m[1]), Object.fromEntries([...m[2].matchAll(/([a-z_]+)\s*=\s*(\d+)/gu)].map(x => [x[1], Number(x[2])])));
    const res = /\bresources\s*=\s*\{([^}]*)\}/u.exec(t)?.[1];
    if (res) resources.set(id, Object.fromEntries([...res.matchAll(/([a-z_]+)\s*=\s*(\d+)/gu)].map(x => [x[1], Number(x[2])])));
    const vps = [...t.matchAll(/\bvictory_points\s*=\s*\{\s*(\d+)\s+(\d+(?:\.\d+)?)\s*\}/gu)].map(m => ({ provinceId: Number(m[1]), value: Number(m[2]) }));
    states.push({ id, owner, provinces, file, vps });
  }
  states.sort((a, b) => a.id - b.id);
  const land = p => type.get(p) === 'land', sea = p => type.get(p) === 'sea';
  // land neighbours (a shared edge, not impassable) and sea crossings
  const near = new Map(), coastal = new Set(), landNear = new Map(), edge = new Map();
  const link = (m, a, b) => { (m.get(a) ?? m.set(a, new Set()).get(a)).add(b); (m.get(b) ?? m.set(b, new Set()).get(b)).add(a); };
  for (const [k, n] of border) {
    const a = Math.floor(k / KEY), b = k % KEY;
    if (land(a) && land(b)) {
      if (impassable.has(k)) continue;
      link(near, a, b); link(landNear, a, b); edge.set(k, n);
    } else if (land(a) && sea(b)) coastal.add(a); else if (land(b) && sea(a)) coastal.add(b);
  }
  for (const [a, b] of crossings) if (land(a) && land(b)) link(near, a, b);
  // landmasses: land provinces joined by shared edges (any owner)
  const mass = new Map();
  for (const p of landNear.keys()) {
    if (mass.has(p)) continue;
    mass.set(p, p);
    for (const stack = [p]; stack.length;) for (const q of landNear.get(stack.pop()) ?? []) if (!mass.has(q)) { mass.set(q, p); stack.push(q); }
  }
  for (const [p, t] of type) if (t === 'land' && !mass.has(p)) mass.set(p, p);
  const provinceAt = (x, y) => { if (x < 0 || y < 0 || x >= W || y >= H) return null; const o = off + (H - 1 - y) * row + x * 3; return colour.get((bmp[o + 2] << 16) | (bmp[o + 1] << 8) | bmp[o]) ?? null; };
  const centre = p => [Math.round(sx[p] / area[p]), Math.round(sy[p] / area[p])];
  const borderOf = (a, b) => edge.get(a < b ? a * KEY + b : b * KEY + a) ?? 0;
  // the Chebyshev distance from a pixel to a province's bounding box
  const reach = (p, [x, y]) => Math.max(box[0][p] - x, x - box[2][p], box[1][p] - y, y - box[3][p], 0);
  // the written rivers (map/rivers.bmp, 8-bit: 0 to 11 are river pixels)
  const rv = readFileSync(path.join(zin, 'map/rivers.bmp')), rOff = rv.readUInt32LE(10), rW = rv.readInt32LE(18), rH = Math.abs(rv.readInt32LE(22)), rRow = Math.ceil(rW / 4) * 4;
  const riverAt = (x, y) => x >= 0 && y >= 0 && x < rW && y < rH && rv[rOff + (rH - 1 - y) * rRow + x] <= 11;
  // the written railways (map/railways.txt: level, count, provinces)
  const railways = readFileSync(path.join(zin, 'map/railways.txt'), 'utf8').split(/\r?\n/u).map(l => l.trim().split(/\s+/u).map(Number)).filter(r => r.length > 3 && r.every(Number.isFinite)).map(([level, , ...ps]) => ({ level, provinces: ps }));
  return { W, H, type, terrain, resources, states, buildings, railways, near, coastal, mass, area, centre, reach, provinceAt, borderOf, riverAt };
}

/**
 * The realms' capital provinces: the province under each realm's point of the call that wrote the map (a Map tag ->
 * province), with the points themselves under .points.
 */
export function capitalProvinces(map, zin = ZIN) {
  const caps = JSON.parse(readFileSync(path.join(zin, 'tools/content/data/geography/written_map.json'), 'utf8')).capitals;
  const points = new Map(Object.entries(caps).map(([tag, p]) => [tag, [Math.round(p.x ?? p[0]), Math.round(p.y ?? p[1])]]));
  return Object.assign(new Map([...points].map(([tag, q]) => [tag, map.provinceAt(...q)])), { points });
}

/**
 * An ownership of the map: owner (state id -> tag; unowned states are absent) and home (land province -> state id).
 * ownershipOf reads the written one; copyOwnership makes an independent copy.
 */
export const ownershipOf = map => ({ owner: new Map(map.states.filter(s => s.owner).map(s => [s.id, s.owner])), home: new Map(map.states.flatMap(s => s.provinces.filter(p => map.type.get(p) === 'land').map(p => [p, s.id]))) });
export const copyOwnership = own => ({ owner: new Map(own.owner), home: new Map(own.home) });

/**
 * The land parts of every realm under an ownership: { tag: [{ provinces, states, main, kind }] }, main first (the part
 * with the capital, else the largest), then by provinces. kind is main, exclave (on a landmass the body stands on) or
 * island. only limits the answer to one realm.
 */
export function realmParts(map, own, capitals, only = null) {
  const tagOf = p => own.owner.get(own.home.get(p));
  const seen = new Set(), byOwner = new Map();
  for (const p of [...own.home.keys()].sort((a, b) => a - b)) {
    const o = tagOf(p);
    if (!o || seen.has(p) || (only && o !== only)) continue;
    const part = [];
    seen.add(p);
    for (const stack = [p]; stack.length;) { const q = stack.pop(); part.push(q); for (const r of map.near.get(q) ?? []) if (!seen.has(r) && tagOf(r) === o) { seen.add(r); stack.push(r); } }
    (byOwner.get(o) ?? byOwner.set(o, []).get(o)).push(part);
  }
  const out = {};
  for (const [o, parts] of byOwner) {
    // the body: the part with the capital, or a larger part the state assignment can still seat the capital in (a
    // province within LAND_SEARCH_PIXELS of the capital point)
    const cap = capitals.get(o), at = capitals.points?.get(o);
    parts.sort((a, b) => b.length - a.length || Math.min(...a) - Math.min(...b));
    const withCap = parts.findIndex(ps => ps.includes(cap));
    const body = withCap > 0 && at && parts[0].some(p => map.reach(p, at) <= LAND_SEARCH_PIXELS) ? 0 : Math.max(0, withCap);
    parts.unshift(...parts.splice(body, 1));
    const masses = new Set(parts[0].map(p => map.mass.get(p)));
    out[o] = parts.map((ps, i) => ({ provinces: ps.sort((a, b) => a - b), states: [...new Set(ps.map(p => own.home.get(p)))].sort((a, b) => a - b), main: i === 0, kind: i === 0 ? 'main' : ps.some(p => masses.has(map.mass.get(p))) ? 'exclave' : 'island' }));
  }
  return out;
}

/** The exclaves of an ownership: [{ tag, provinces, states }], largest first. */
export function exclavesOf(map, own, capitals) {
  return Object.entries(realmParts(map, own, capitals)).flatMap(([tag, ps]) => ps.filter(p => p.kind === 'exclave').map(p => ({ tag, provinces: p.provinces, states: p.states })))
    .sort((a, b) => b.provinces.length - a.provinces.length || a.tag.localeCompare(b.tag) || a.provinces[0] - b.provinces[0]);
}

/** A binary min-heap of [cost, id] pairs, ties broken by id. */
function heap() {
  const a = [], less = (x, y) => x[0] < y[0] || (x[0] === y[0] && x[1] < y[1]);
  return {
    size: () => a.length,
    push(v) { a.push(v); for (let i = a.length - 1; i > 0;) { const p = (i - 1) >> 1; if (!less(a[i], a[p])) break; [a[i], a[p]] = [a[p], a[i]]; i = p; } },
    pop() {
      const top = a[0], last = a.pop();
      if (a.length) { a[0] = last; for (let i = 0; ;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < a.length && less(a[l], a[m])) m = l; if (r < a.length && less(a[r], a[m])) m = r; if (m === i) break; [a[i], a[m]] = [a[m], a[i]]; i = m; } }
      return top;
    },
  };
}

/**
 * The repair of every exclave of an ownership (see the head of this file). Returns { own (the new ownership), transfers
 * [{ state, from, to }], moves [{ province, from, to }] (a province of a split state into a state of the realm that
 * takes it), steps, unresolved }.
 */
export function planContiguity(map, capitals, start = ownershipOf(map), { roster = null, holdings = roster ? HOLDINGS : [] } = {}) {
  const own = copyOwnership(start), { owner, home } = own;
  // the rivers that are borders first (K113), so the repair below sees the banks as they will stand
  const riverBorders = roster ? riverBorderFix(map, own, capitals) : [];
  const capitalState = () => new Set([...capitals.values()].map(p => home.get(p)).filter(Boolean));
  const statesOf = () => { const m = new Map(); for (const [p, s] of home) (m.get(s) ?? m.set(s, []).get(s)).push(p); return m; };
  let members = statesOf(), stateNear = null;
  const nearStates = () => {
    if (stateNear) return stateNear;
    stateNear = new Map();
    for (const [s, ps] of members) { const set = new Set(); for (const p of ps) for (const q of map.near.get(p) ?? []) { const t = home.get(q); if (t !== undefined && t !== s) set.add(t); } stateNear.set(s, set); }
    return stateNear;
  };
  const realmProvinces = tag => { let n = 0; for (const [s, ps] of members) if (owner.get(s) === tag) n += ps.length; return n; };
  const coastal = provinces => provinces.some(p => map.coastal.has(p));
  // the land a realm holds in exclaves
  const exclaveCount = tag => (realmParts(map, own, capitals, tag)[tag] ?? []).filter(p => p.kind === 'exclave').reduce((a, p) => a + p.provinces.length, 0);
  const holds = tag => [...owner.values()].includes(tag);
  const steps = [], unresolved = [], moved = new Map(), skip = new Set(), seatMoves = [];
  // the cheapest way of other realms' states from a part to a goal state (Dijkstra on land provinces), or null: the
  // states between (and the goal itself when keepGoal and it is not the realm's)
  const pathTo = (tag, from, isGoal, banned, caps, keepGoal = false) => {
    const dist = new Map(), prev = new Map(), open = heap(), near = nearStates();
    for (const s of from) { dist.set(s, 0); open.push([0, s]); }
    while (open.size()) {
      const [d, s] = open.pop();
      if (d > dist.get(s)) continue;
      if (isGoal(s) && !from.includes(s)) {
        const way = [];
        for (let t = keepGoal && owner.get(s) !== tag ? s : prev.get(s); t !== undefined && !from.includes(t); t = prev.get(t)) way.push(t);
        return { cost: d, states: way.reverse() };
      }
      for (const t of [...(near.get(s) ?? [])].sort((a, b) => a - b)) {
        const o = owner.get(t);
        if (!o || (o !== tag && (caps.has(t) || banned.has(t) || guarded.has(t)))) continue;
        const nd = d + (o === tag ? 0 : members.get(t).length);
        if (nd < (dist.get(t) ?? Infinity)) { dist.set(t, nd); prev.set(t, s); open.push([nd, t]); }
      }
    }
    return null;
  };
  // the way applied, or null. A way may cut pieces off the realms it crosses while they hold fewer provinces than
  // allowance (the next rounds settle them); it may not take a realm's last state.
  const join = (tag, from, isGoal, allowance, keepGoal = false) => {
    const banned = new Set(), caps = capitalState();
    for (let i = 0; i < JOIN.maxPathTries; i++) {
      const way = pathTo(tag, from, isGoal, banned, caps, keepGoal);
      if (!way || !way.states.length) return null;
      const before = new Map(way.states.map(s => [s, owner.get(s)]));
      const losers = [...new Set(before.values())], counts = new Map(losers.map(t => [t, exclaveCount(t)]));
      for (const s of way.states) owner.set(s, tag);
      const cut = losers.reduce((a, t) => a + Math.max(0, exclaveCount(t) - counts.get(t)), 0);
      const bad = losers.filter(t => !holds(t) || (cut >= allowance && exclaveCount(t) > counts.get(t)));
      if (!bad.length) return { ...way, before };
      for (const [s, o] of before) owner.set(s, o);
      let found = false;
      for (const s of way.states) {
        const o = before.get(s);
        if (!bad.includes(o)) continue;
        owner.set(s, tag);
        const splits = !holds(o) || exclaveCount(o) > counts.get(o);
        owner.set(s, o);
        if (splits) { banned.add(s); found = true; }
      }
      if (!found) for (const s of way.states) if (before.get(s) === bad[0]) banned.add(s);
    }
    return null;
  };
  const undo = way => { for (const [s, o] of way.before) owner.set(s, o); };
  const record = (tag, action, way, extra = {}) => {
    steps.push({ tag, action, ...extra, through: [...way.before].map(([state, from]) => ({ state, from })), cost: way.cost });
    for (const s of way.states) moved.set(s, (moved.get(s) ?? 0) + 1);
  };
  // the states a shore realm took to reach the sea: no later way crosses them
  const coastDone = new Set(), guarded = new Set();
  // the holdings first (K101): a holder that already holds a coastal state of its region apart from its body keeps it
  const held = [];
  if (holdings.length) {
    const region = new Map(roster.realms.map(r => [r.tag, r.region])), holders = new Set(holdings.map(h => h.tag));
    const centreOf = s => { let a = 0, x = 0, y = 0; for (const p of members.get(s)) { const [cx, cy] = map.centre(p), w = map.area[p]; a += w; x += cx * w; y += cy * w; } return [x / a, y / a]; };
    const statesOwned = tag => [...owner.values()].filter(o => o === tag).length;
    for (const h of holdings) {
      const parts = realmParts(map, own, capitals, h.tag)[h.tag];
      if (!parts) { unresolved.push({ tag: h.tag, reason: 'the holder holds no land' }); continue; }
      const masses = new Set(parts[0].provinces.map(p => map.mass.get(p)));
      const apart = s => !members.get(s).some(p => masses.has(map.mass.get(p)));
      const coastalState = s => members.get(s).some(p => map.coastal.has(p));
      const at = capitals.points?.get(h.tag), caps = capitalState();
      const dist = s => { const [x, y] = centreOf(s); return Math.hypot(x - at[0], y - at[1]); };
      const have = [...owner].filter(([s, o]) => o === h.tag && apart(s) && coastalState(s) && regionOfLand(s) === h.region).map(([s]) => s);
      if (have.length) { held.push({ ...h, states: have.sort((a, b) => a - b), from: null }); for (const s of have) guarded.add(s); continue; }
      const options = [...members.keys()].filter(s => {
        const o = owner.get(s);
        return o && o !== h.tag && !holders.has(o) && region.get(o) === h.region && coastalState(s) && apart(s) && !caps.has(s) && !guarded.has(s) && statesOwned(o) > HOLDING_MIN_GIVER_STATES;
      }).sort((a, b) => dist(a) - dist(b) || a - b);
      let done = false;
      for (const s of options) {
        const o = owner.get(s), before = exclaveCount(o);
        owner.set(s, h.tag);
        if (exclaveCount(o) > before) { owner.set(s, o); continue; }
        held.push({ ...h, states: [s], from: o }); guarded.add(s); done = true; break;
      }
      if (!done) unresolved.push({ tag: h.tag, reason: `no coastal state of ${h.region} can be held` });
    }
    function regionOfLand(s) { return landRegion(map, own, s, region, members); }
  }
  for (let round = 0; round < JOIN.maxRounds; round++) {
    const parts = realmParts(map, own, capitals);
    // a shore realm whose body touches no sea reaches it the cheapest way: a coastal exclave joined to the body, or the
    // states between the body and the nearest coastal state of another realm
    const dry = Object.keys(SHORE_REALMS).filter(t => parts[t] && !coastDone.has(t) && !coastal(parts[t][0].provinces));
    if (dry.length) {
      const tag = dry[0], body = parts[tag][0].states, caps = capitalState();
      coastDone.add(tag);
      const options = [];
      for (const e of parts[tag].filter(p => p.kind === 'exclave' && coastal(p.provinces))) {
        const w = pathTo(tag, e.states, s => body.includes(s), new Set(), caps);
        if (w) options.push({ cost: w.cost, run: () => join(tag, e.states, s => body.includes(s), e.provinces.length), what: { action: 'shore by its exclave', provinces: e.provinces.length } });
      }
      const coastOf = s => owner.get(s) !== tag && members.get(s).some(p => map.coastal.has(p));
      const direct = pathTo(tag, body, coastOf, new Set(), caps, true);
      if (direct) options.push({ cost: direct.cost, run: () => join(tag, body, coastOf, direct.cost, true), what: { action: 'shore by the nearest coast' } });
      options.sort((a, b) => a.cost - b.cost);
      let done = false;
      for (const o of options) { const way = o.run(); if (way) { record(tag, o.what.action, way, o.what); for (const s of way.states) guarded.add(s); done = true; break; } }
      if (!done) unresolved.push({ tag, reason: 'no way to the sea leaves every other realm whole' });
      continue;
    }
    const exclaves = exclavesOf(map, own, capitals).filter(e => !skip.has(`${e.tag}|${e.provinces[0]}`));
    if (!exclaves.length) break;
    const ex = exclaves[0], body = parts[ex.tag][0].states.filter(s => !ex.states.includes(s));
    // the part with the realm's capital (its seat, a victory point the map tool puts under the capital point) is never
    // given away: it joins the body however long the way, or stays unresolved
    if (ex.provinces.includes(capitals.get(ex.tag))) {
      const way = join(ex.tag, ex.states, s => body.includes(s), Math.max(ex.provinces.length, JOIN.seatAllowance));
      if (way) { record(ex.tag, 'join the seat', way, { provinces: ex.provinces.length }); continue; }
      // no way: the part goes to its neighbour like any exclave, and the realm's seat moves to the state of its body the
      // state assignment seats it in (the nearest it owns to the capital point); the victory points follow (SEAT)
      seatMoves.push({ tag: ex.tag, from: own.home.get(capitals.get(ex.tag)) });
    }
    // a large exclave joins its body when the way is short
    if (ex.provinces.length >= JOIN.minShare * realmProvinces(ex.tag)) {
      const way = join(ex.tag, ex.states, s => body.includes(s), ex.provinces.length);
      if (way && way.cost <= JOIN.maxCostRatio * ex.provinces.length) { record(ex.tag, 'join', way, { provinces: ex.provinces.length }); continue; }
      // a way too long is undone, and the exclave is given away instead
      if (way) undo(way);
    }
    // give the exclave to the realm it shares the longest border with
    const share = new Map(), mine = new Set(ex.provinces);
    for (const p of ex.provinces) for (const q of map.near.get(p) ?? []) {
      const o = owner.get(home.get(q));
      if (!mine.has(q) && o && o !== ex.tag) share.set(o, (share.get(o) ?? 0) + Math.max(1, map.borderOf(p, q)));
    }
    const to = [...share].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0]?.[0];
    const why = !to ? 'no realm borders the exclave' : ex.states.some(s => (moved.get(s) ?? 0) >= 3) ? 'a state of the exclave has moved three times' : null;
    if (why) { unresolved.push({ tag: ex.tag, provinces: ex.provinces, reason: why }); skip.add(`${ex.tag}|${ex.provinces[0]}`); continue; }
    const moves = [];
    for (const s of ex.states) {
      const inside = members.get(s).filter(p => mine.has(p));
      if (inside.length === members.get(s).length) { owner.set(s, to); moved.set(s, (moved.get(s) ?? 0) + 1); continue; }
      // a state split between the exclave and the rest of its realm: its provinces in the exclave join the taker's
      // state they share the longest border with
      for (const p of inside) {
        const score = new Map();
        for (const q of inside) for (const r of map.near.get(q) ?? []) { const t = home.get(r); if (owner.get(t) === to) score.set(t, (score.get(t) ?? 0) + Math.max(1, map.borderOf(q, r))); }
        const into = [...score].sort((a, b) => b[1] - a[1] || a[0] - b[0])[0]?.[0];
        if (into === undefined) break;
        home.set(p, into); moves.push({ province: p, from: s, to: into });
      }
    }
    if (moves.length) { members = statesOf(); stateNear = null; }
    steps.push({ tag: ex.tag, provinces: ex.provinces.length, action: 'give', to, ...(moves.length ? { moves } : {}) });
  }
  const transfers = [...owner].filter(([s, o]) => start.owner.get(s) !== o).map(([state, to]) => ({ state, from: start.owner.get(state), to })).sort((a, b) => a.state - b.state);
  const moves = [...home].filter(([p, s]) => start.home.get(p) !== s).map(([province, to]) => ({ province, from: start.home.get(province), to })).sort((a, b) => a.province - b.province);
  return { own, transfers, moves, steps, unresolved, holdings: held, seatMoves, riverBorders };
}

/** The record of the holdings and kept exclaves (K99, K101), regenerated after every map write (--record). */
export const RECORD = path.join(here, 'data/realm_holdings.json');
/**
 * The realm each holding state was taken from, written by the plan that places the holdings (--call) and read by
 * --record; the map keeps no trace of it, since a holding's cores name only its holder. State ids renumber with every
 * map write, and the plan of the next write's first pass rewrites the file.
 */
export const GIVERS = path.join(here, 'data/holding_givers.json');
/**
 * The holdings an ownership gives (K101): per HOLDINGS realm the coastal states it holds apart from its body's landmass
 * whose land neighbours are mostly of the named region, with their names and the sea provinces they touch.
 */
export function holdingsOf(map, capitals, own, roster, names = new Map(), givers = {}) {
  const region = new Map(roster.realms.map(r => [r.tag, r.region]));
  const members = new Map(); for (const [p, s] of own.home) (members.get(s) ?? members.set(s, []).get(s)).push(p);
  const seaOf = new Map();
  return HOLDINGS.map(h => {
    const parts = realmParts(map, own, capitals, h.tag)[h.tag] ?? [];
    // a strait crossing can join an overseas holding to the body's part; then the body is the capital's landmass, and the
    // holding on the other landmass stays overseas
    const joined = new Set((parts[0]?.provinces ?? []).map(p => map.mass.get(p)));
    const capMass = map.mass.get(capitals.get(h.tag));
    const masses = joined.size > 1 && joined.has(capMass) ? new Set([capMass]) : joined;
    const states = [...own.owner].filter(([s, o]) => o === h.tag && members.has(s)).map(([s]) => s).filter(s => {
      const ps = members.get(s);
      if (ps.some(p => masses.has(map.mass.get(p))) || !ps.some(p => map.coastal.has(p))) return false;
      return landRegion(map, own, s, region, members) === h.region;
    }).sort((a, b) => a - b);
    return { tag: h.tag, region: h.region, ground: h.ground, states: states.map(s => ({ id: s, name: names.get(s) ?? null, from: givers[s] ?? null, provinces: members.get(s).length, coastalProvinces: members.get(s).filter(p => map.coastal.has(p)).length })) };
  });
}
/** Exclaves the owner's rules let stand (K99), each with its ground: none on the map today. */
export const KEPT_EXCLAVES = Object.freeze([]);

/** The record of the Long Ice's banks, crossings and Coldor's hold candidates, regenerated after every map write. */
export const LONG_ICE_RECORD = path.join(here, 'data/long_ice_sites.json');
/**
 * The Long Ice's site rows for the content side (K113, K115): the states of each bank that touch the river, the
 * crossing states (a railway from bank to bank, BRIDGES), and candidate states for Coldor's holds. Each state has a
 * sector, west, middle or east, by where along the river's course its bank provinces lie (thirds of the course's span).
 * DAMS marks the crossings nearest the given share of the span as dams (proposed). HOLDS picks, among Coldor's states,
 * the most steel (mine), the most forest provinces (timber) and the states nearest the river on the way from Coldor's
 * capital (road).
 */
export const LONG_ICE = Object.freeze({ line: 'strait_coldor_channel', holder: 'CLD', dams: Object.freeze([0.3, 0.75]), holds: Object.freeze({ mine: 2, timber: 2, road: 2 }) });
export function longIceSites(map, own, capitals, names = new Map(), opts = LONG_ICE) {
  const line = FORT_LINES.find(l => l.water === opts.line);
  const course = CLOSED_WATERS.find(w => w.id === opts.line).river.path;
  const x0 = Math.min(...course.map(p => p[0])), x1 = Math.max(...course.map(p => p[0])), span = x1 - x0;
  const sectorAt = x => (x < x0 + span / 3 ? 'west' : x < x0 + (2 * span) / 3 ? 'middle' : 'east');
  const ownerOf = p => own.owner.get(own.home.get(p)) ?? null;
  // the banks as the border reads them (below the source stretch; a province the river runs through belongs to neither)
  const read = side => new Set(fortProvinces(map, { ...line, bank: side }, CLOSED_WATERS, { fromShare: line.borderFromShare }).map(x => x.province));
  const readS = read('south'), readN = read('north');
  const bank = side => {
    const by = new Map(), mine = side === 'south' ? readS : readN, other = side === 'south' ? readN : readS;
    for (const province of [...mine].filter(p => !other.has(p))) {
      const s = own.home.get(province);
      if (s === undefined) continue;
      (by.get(s) ?? by.set(s, []).get(s)).push(province);
    }
    return [...by].map(([s, ps]) => {
      const mx = ps.reduce((a, p) => a + map.centre(p)[0], 0) / ps.length;
      return { id: s, name: names.get(s) ?? null, owner: own.owner.get(s) ?? null, sector: sectorAt(mx), x: Math.round(mx), bankProvinces: ps.sort((a, b) => a - b) };
    }).sort((a, b) => a.x - b.x || a.id - b.id);
  };
  const south = bank('south'), north = bank('north');
  const { crossings } = bridgePlan(map, line);
  const cross = crossings.map(([a, b]) => {
    const [n, s] = north.some(st => st.bankProvinces.includes(a)) ? [a, b] : [b, a];
    const mx = (map.centre(n)[0] + map.centre(s)[0]) / 2;
    return { north: own.home.get(n), south: own.home.get(s), provinces: [n, s], x: Math.round(mx), sector: sectorAt(mx) };
  }).sort((a, b) => a.x - b.x);
  const damAt = new Set(opts.dams.map(f => cross.length ? cross.reduce((best, c) => (Math.abs(c.x - (x0 + f * span)) < Math.abs(best.x - (x0 + f * span)) ? c : best), cross[0]) : null).filter(Boolean));
  const crossingStates = [...new Map(cross.flatMap(c => [[c.south, { bank: 'south', c }], [c.north, { bank: 'north', c }]])).entries()].map(([id, { bank: b, c }]) => ({ id, name: names.get(id) ?? null, owner: own.owner.get(id) ?? null, bank: b, sector: c.sector, dam: damAt.has(c), x: c.x })).sort((a, b) => a.x - b.x || a.id - b.id);
  // Coldor's holds
  const mine = [...own.owner].filter(([, o]) => o === opts.holder).map(([s]) => map.states.find(t => t.id === s)).filter(Boolean);
  const steel = s => map.resources.get(s.id)?.steel ?? 0, forest = s => s.provinces.filter(p => map.terrain.get(p) === 'forest').length;
  const cap = capitals.get(opts.holder), capXY = cap ? map.centre(cap) : null;
  const centreOf = s => { const ps = s.provinces.filter(p => map.type.get(p) === 'land'); return [ps.reduce((a, p) => a + map.centre(p)[0], 0) / ps.length, ps.reduce((a, p) => a + map.centre(p)[1], 0) / ps.length]; };
  const nearRiver = s => { const [cx, cy] = centreOf(s); return Math.min(...course.map(([x, y]) => Math.hypot(x - cx, y - cy))); };
  const row = (s, why) => ({ id: s.id, name: names.get(s.id) ?? null, why });
  const holds = {
    mine: mine.filter(s => steel(s) > 0).sort((a, b) => steel(b) - steel(a) || a.id - b.id).slice(0, opts.holds.mine).map(s => row(s, `steel ${steel(s)}`)),
    timber: mine.filter(s => forest(s) > 0).sort((a, b) => forest(b) - forest(a) || a.id - b.id).slice(0, opts.holds.timber).map(s => row(s, `${forest(s)} forest provinces`)),
    // the road: Coldor's states between its capital and the river, nearest the river first
    road: capXY ? mine.filter(s => centreOf(s)[1] > capXY[1]).sort((a, b) => nearRiver(a) - nearRiver(b) || a.id - b.id).slice(0, opts.holds.road).map(s => row(s, `${Math.round(nearRiver(s))} px from the river, south of the capital`)) : [],
  };
  return { southBank: south, northBank: north, crossings: crossingStates, holds };
}

/** Land provinces per realm under an ownership. */
export function realmSizes(own) {
  const n = new Map();
  for (const s of own.home.values()) { const o = own.owner.get(s); if (o) n.set(o, (n.get(o) ?? 0) + 1); }
  return n;
}

/** The owner's rules on an ownership: the exclaves, the shore realms' coasts, the region ranks. */
export function contiguityReport(map, capitals, own, roster) {
  const parts = realmParts(map, own, capitals), sizes = realmSizes(own), exclaves = exclavesOf(map, own, capitals);
  const region = new Map(roster.realms.map(r => [r.tag, r.region]));
  const shore = Object.fromEntries(Object.keys(SHORE_REALMS).map(t => [t, { bodyCoastalProvinces: (parts[t]?.[0]?.provinces ?? []).filter(p => map.coastal.has(p)).length }]));
  const largest = Object.fromEntries(Object.keys(LARGEST_IN_REGION).map(t => {
    const ranked = [...sizes].filter(([o]) => region.get(o) === region.get(t)).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
    return [t, { region: region.get(t), rank: ranked.findIndex(([o]) => o === t) + 1, provinces: sizes.get(t) ?? 0, next: ranked.find(([o]) => o !== t) ?? null }];
  }));
  return { exclaves: exclaves.length, list: exclaves.map(e => ({ tag: e.tag, provinces: e.provinces, states: e.states })), shore, largest };
}

/**
 * The forts of FORT_LINES on an ownership: state id -> the state's whole provinceBuildings map (update_states replaces it)
 * for every state with a bank province below the line's level. Province buildings follow their provinces into the
 * states the plan moves them to.
 */
export function fortPlan(map, own, lines = FORT_LINES) {
  const need = new Map();
  for (const line of lines) for (const { province } of fortProvinces(map, line)) {
    if (!own.owner.get(own.home.get(province))) continue;
    const have = map.buildings.get(province)?.[line.building] ?? 0;
    if (have < line.level) need.set(province, { ...(need.get(province) ?? map.buildings.get(province) ?? {}), [line.building]: line.level });
  }
  const out = new Map();
  for (const [province, b] of need) {
    const s = own.home.get(province);
    if (!out.has(s)) {
      const all = {};
      for (const [p, t] of own.home) if (t === s && map.buildings.has(p)) all[p] = { ...map.buildings.get(p) };
      out.set(s, all);
    }
    out.get(s)[province] = b;
  }
  return out;
}
/**
 * The map tool refuses a move that leaves a state empty (MAP_STATE_WOULD_BE_EMPTY). A state whose land the plan moves
 * out entirely keeps its largest group of moved provinces (those bound for one state) and passes whole to that group's
 * realm; its other provinces still move. Recomputes the plan's transfers and moves from start. Mutates plan.
 */
export function keepStatesWhole(plan, start) {
  const { owner, home } = plan.own;
  const left = new Map();
  for (const s of home.values()) left.set(s, (left.get(s) ?? 0) + 1);
  const out = new Map();
  for (const [p, s] of start.home) if (home.get(p) !== s) (out.get(s) ?? out.set(s, []).get(s)).push(p);
  for (const [s, ps] of [...out].sort((a, b) => a[0] - b[0])) {
    if (left.get(s)) continue;
    const byTarget = new Map();
    for (const p of ps) (byTarget.get(home.get(p)) ?? byTarget.set(home.get(p), []).get(home.get(p))).push(p);
    const [to, group] = [...byTarget].sort((a, b) => b[1].length - a[1].length || a[0] - b[0])[0];
    for (const p of group) home.set(p, s);
    owner.set(s, owner.get(to));
  }
  plan.transfers = [...owner].filter(([s, o]) => start.owner.get(s) !== o).map(([state, to]) => ({ state, from: start.owner.get(state), to })).sort((a, b) => a.state - b.state);
  plan.moves = [...home].filter(([p, s]) => start.home.get(p) !== s).map(([province, to]) => ({ province, from: start.home.get(province), to })).sort((a, b) => a.province - b.province);
  return plan;
}
/** The hoi4.map_rewrite call that writes a plan: the province moves, then the owners of the states that change hands and the forts. */
export function contiguityCall(plan, workspaceId = 'zin') {
  const groups = new Map();
  for (const m of plan.moves) { const k = `${m.from}|${m.to}`; (groups.get(k) ?? groups.set(k, { sourceStateId: m.from, targetStateId: m.to, provinceIds: [] }).get(k)).provinceIds.push(m.province); }
  const distribution = { stateValues: 'retain-in-current-states', ownership: 'retain-in-current-states', provinceBuildings: 'follow-province', victoryPoints: 'follow-province', ports: 'follow-province', supplyNodes: 'follow-province', railways: 'follow-province', positions: 'follow-province', strategicRegion: 'move-to-target-region' };
  const operations = [...groups.values()].map((g, i) => ({ id: `contiguity_move_${i + 1}`, kind: 'move_state_provinces', ...g, distribution }));
  (plan.bridges ?? []).forEach((r, i) => operations.push({ id: `bridge_${i + 1}`, kind: 'add_railway', level: r.level, provinces: r.provinces }));
  const updates = new Map(plan.transfers.map(t => [t.state, { owner: t.to, cores: [t.to] }]));
  for (const [state, provinceBuildings] of plan.forts ?? []) updates.set(state, { ...(updates.get(state) ?? {}), provinceBuildings });
  for (const [state, victoryPoints] of plan.seats ?? []) updates.set(state, { ...(updates.get(state) ?? {}), victoryPoints });
  if (updates.size) operations.push({ id: 'contiguity_owners', kind: 'update_states', updates: [...updates].sort((a, b) => a[0] - b[0]).map(([stateId, changes]) => ({ stateId, changes })) });
  return { tool: 'hoi4.map_rewrite', arguments: { workspaceId, preview: false, operations } };
}

async function main(argv) {
  const map = readWrittenMap(), capitals = capitalProvinces(map);
  const roster = JSON.parse(readFileSync(path.join(ZIN, 'tools/content/data/world/roster.json'), 'utf8'));
  const start = ownershipOf(map), before = contiguityReport(map, capitals, start, roster);
  const plan = planContiguity(map, capitals, start, { roster });
  keepStatesWhole(plan, start);
  plan.forts = fortPlan(map, plan.own);
  plan.seats = seatPlan(map, plan.own, capitals);
  const bridges = FORT_LINES.map(l => bridgePlan(map, l));
  plan.bridges = bridges.flatMap(b => b.add);
  const after = contiguityReport(map, capitals, plan.own, roster);
  const fortStates = plan.forts.size, fortProvinceCount = [...plan.forts.values()].reduce((a, m) => a + Object.values(m).filter(b => b.bunker !== undefined).length, 0);
  const summary = { riverBorders: plan.riverBorders.length, seats: [...plan.seats.keys()], forts: { states: fortStates, provincesWithBunker: fortProvinceCount }, bridges: { crossings: bridges.reduce((a, b) => a + b.crossings.length, 0), added: plan.bridges.map(r => r.provinces) }, before: { exclaves: before.exclaves, shore: before.shore, largest: before.largest }, transfers: plan.transfers.length, moves: plan.moves.length, holdings: plan.holdings.map(h => ({ tag: h.tag, states: h.states, from: h.from })), joins: plan.steps.filter(s => s.action === 'join').length, gifts: plan.steps.filter(s => s.action === 'give').length, unresolved: plan.unresolved, after };
  console.log(JSON.stringify(summary, null, 1));
  const i = argv.indexOf('--call');
  if (i >= 0) {
    // the givers of the holdings this plan places; a holding it only recognises keeps the giver already recorded
    const old = existsSync(GIVERS) ? JSON.parse(readFileSync(GIVERS, 'utf8')).states : {}, states = {};
    for (const h of plan.holdings) for (const s of h.states) { const g = h.from ?? old[s] ?? null; if (g) states[s] = g; }
    writeFileSync(GIVERS, `${JSON.stringify({ schema: 1, owner: 'tools/politics/realm_contiguity.mjs --call (the plan that places the K101 holdings); never by hand', note: 'The realm each K101 holding state was taken from (state ids of the map in the mod).', states }, null, 1)}\n`);
  }
  if (i >= 0) { writeFileSync(argv[i + 1], `${JSON.stringify(contiguityCall(plan), null, 1)}\n`); console.log(`wrote ${argv[i + 1]}`); }
  const k = argv.indexOf('--record');
  if (k >= 0) {
    const names = new Map();
    for (const l of readFileSync(path.join(ZIN, 'localisation/replace/world_l_english.yml'), 'utf8').split(/\r?\n/u)) { const m = /^\s*STATE_(\d+):\d?\s*"(.*)"/u.exec(l); if (m) names.set(Number(m[1]), m[2]); }
    const record = { schema: 1, owner: 'tools/politics/realm_contiguity.mjs; regenerate with node tools/politics/realm_contiguity.mjs --record after every map write, never by hand', note: 'The overseas holdings of K101 on the map in the mod (state ids renumber with every write) and the exclaves K99 lets stand, each with its ground. The coasts of the holdings are proposed until the owner accepts them.', holdings: holdingsOf(map, capitals, start, roster, names, existsSync(GIVERS) ? JSON.parse(readFileSync(GIVERS, 'utf8')).states : {}), keptExclaves: KEPT_EXCLAVES, exclaves: before.list.map(e => ({ tag: e.tag, states: e.states })) };
    writeFileSync(RECORD, `${JSON.stringify(record, null, 1)}\n`);
    console.log(`wrote ${path.relative(ZIN, RECORD)}`);
  }
  if (argv.includes('--record')) {
    const names = new Map();
    for (const l of readFileSync(path.join(ZIN, 'localisation/replace/world_l_english.yml'), 'utf8').split(/\r?\n/u)) { const m = /^\s*STATE_(\d+):\d?\s*"(.*)"/u.exec(l); if (m) names.set(Number(m[1]), m[2]); }
    const rows = longIceSites(map, start, capitals, names);
    const note = "The Long Ice on the map in the mod (K113, K115; state ids renumber with every write): the states of each bank that touch the river, the crossing states (a railway from bank to bank, which the engine draws as a bridge) with the proposed dams, and candidate states for Coldor's holds. Each state carries its sector along the river (west, middle, east).";
    writeFileSync(LONG_ICE_RECORD, `${JSON.stringify({ schema: 1, owner: 'tools/politics/realm_contiguity.mjs; regenerate with node tools/politics/realm_contiguity.mjs --record after every map write, never by hand', note, ...rows }, null, 1)}\n`);
    console.log(`wrote ${path.relative(ZIN, LONG_ICE_RECORD)}`);
  }
  const j = argv.indexOf('--steps');
  if (j >= 0) writeFileSync(argv[j + 1], `${JSON.stringify({ steps: plan.steps, transfers: plan.transfers, moves: plan.moves }, null, 1)}\n`);
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main(process.argv.slice(2));
