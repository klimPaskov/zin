// The land of every realm, grown over the drawn terrain (map rebuild step M7, docs/plans/owner_review_20261105/
// map_rebuild.md): borders follow the drawn ranges, rivers, lakes and coasts and the edges of the drawn colour regions,
// every realm grows from its own points as one connected piece, and great realms take the share of land their target
// gives them. The result is a claim per realm in the map tool's workspace form, so the tool's own weight-balanced
// growth (which ignores rivers and ranges) has no land left to decide.
//
// Grid: the politics step's zone grid (ZONE_GRID in world_inputs.mjs, 4-pixel cells). Each cell takes the majority
// drawn class of its pixels (the drawing surface, tools/content/geography/drawing_surface.mjs) and one land flag.
//
// Growth, deterministic (ties break by cost, then by realm order, then by cell index):
//   1 sources   every realm's capital and seeds and the cells of its fixed claims;
//   2 cost      stepping into a cell costs its distance (1 or the square root of 2) times the terrain factor of its class
//               (TERRAIN.factor) times a smooth noise of the ground (TERRAIN.noise: open plains and snowfields would
//               otherwise give ruler-straight bisectors), plus TERRAIN.classEdge where the class changes across the
//               step (the edge of a drawn colour region), plus TERRAIN.riverStep where it enters a drawn river and
//               TERRAIN.lineStep where it crosses a model range or river line; land a realm's canon keeps it out of
//               costs it TERRAIN.excludeFactor times as much (a soft wall, so the border there follows the ground);
//   3 race      a multi-source Dijkstra where realm r advances at speed weight[r]: a cell goes to the first realm to reach
//               it (cost / weight), so a realm is always connected to a source of its own and can never jump a rival;
//               cells another realm excludes or the unowned area holds are closed to it;
//   4 balance   the weights are tuned BALANCE.rounds times towards the realms' target areas (each weight times
//               (target / area) ^ BALANCE.exponent, clamped by BALANCE.stepMax); the round that misses the targets least
//               is kept;
//   5 tidy      a piece of a realm cut off from all its sources on the same landmass goes to the neighbour that borders it
//               most (fixed claims keep theirs); then a realm keeps one piece per landmass (onePiecePerLand: the one
//               with its capital, else its largest), so every mainland realm is one connected piece.
import { components } from './geometry.mjs';

/** Terrain factors per drawn class id (classes of tools/content/geography/drawing_surface.mjs CLASSES). */
export const TERRAIN = Object.freeze({
  factor: Object.freeze({
    river: 1, white: 1.6, grey: 7, black: 3, brown: 2.2, yellow: 1.6, orange: 1.8, red: 6, khaki: 1, light_green: 1, green: 1.4,
    teal: 2, purple: 1.6, pink: 1.2, layout_land: 1.2, brown_range: 8,
  }),
  classEdge: 3, // entering another drawn colour region
  riverStep: 14, // entering a drawn river
  lineStep: 10, // crossing a model range or river line, per cell of its band
  noise: Object.freeze({ amp: 0.6, cellPx: 96, seed: 'zin-realm-ground' }), // factor times 1 + amp * noise
  excludeFactor: 12, // stepping into land a realm's canon keeps it out of
});
export const BALANCE = Object.freeze({ rounds: 20, exponent: 0.4, stepMax: 1.6, weightMin: 0.4, weightMax: 2.5 }); // bounded: the drawn ground, not the target, shapes a realm

/** Smooth deterministic value noise in [-1, 1] (bilinear over a hashed lattice of `cell` units). */
export function valueNoise(seed, x, y, cell) {
  let h0 = 2166136261;
  for (let i = 0; i < seed.length; i++) h0 = Math.imul(h0 ^ seed.charCodeAt(i), 16777619);
  const v = (i, j) => { let h = Math.imul(h0 ^ Math.imul(i, 73856093) ^ Math.imul(j, 19349663), 2654435761); h ^= h >>> 15; h = Math.imul(h, 2246822519); h ^= h >>> 13; return (h >>> 0) / 4294967296; };
  const gx = x / cell, gy = y / cell, x0 = Math.floor(gx), y0 = Math.floor(gy), fx = gx - x0, fy = gy - y0;
  const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
  const a = v(x0, y0) + (v(x0 + 1, y0) - v(x0, y0)) * sx, b = v(x0, y0 + 1) + (v(x0 + 1, y0 + 1) - v(x0, y0 + 1)) * sx;
  return 2 * (a + (b - a) * sy) - 1;
}
/** The ground noise multiplier per cell (two octaves of valueNoise), at least 0.2. */
export function groundNoise(w, h, cellPx, opts = TERRAIN.noise) {
  const out = new Float32Array(w * h), c = opts.cellPx / cellPx;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) out[j * w + i] = Math.max(0.2, 1 + opts.amp * (valueNoise(opts.seed, i, j, c) + 0.5 * valueNoise(`${opts.seed}:2`, i, j, c / 2.3)) / 1.5);
  return out;
}

/** Majority class of each cell of a class raster (w x h pixels) on a grid of `cell` pixels; water cells take water. */
export function cellClasses(cls, w, h, cell, classCount, isLand) {
  const gw = Math.ceil(w / cell), gh = Math.ceil(h / cell), out = new Uint8Array(gw * gh), land = new Uint8Array(gw * gh);
  const counts = new Uint32Array(classCount);
  for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) {
    counts.fill(0);
    let landPx = 0, all = 0;
    for (let y = j * cell; y < Math.min(h, (j + 1) * cell); y++) for (let x = i * cell; x < Math.min(w, (i + 1) * cell); x++) {
      const c = cls[y * w + x];
      counts[c]++; all++;
      if (isLand[c]) landPx++;
    }
    let best = -1;
    for (let c = 0; c < classCount; c++) if (counts[c] && (best < 0 || counts[c] > counts[best]) && isLand[c] === (landPx * 2 > all)) best = c;
    out[j * gw + i] = best < 0 ? 0 : best;
    land[j * gw + i] = landPx * 2 > all ? 1 : 0;
  }
  return { cls: out, land, w: gw, h: gh };
}

/** A binary min-heap of (key, value) with deterministic ties (smaller value first). */
class Heap {
  constructor() { this.k = []; this.v = []; }
  get size() { return this.k.length; }
  push(key, value) {
    const k = this.k, v = this.v;
    let i = k.length;
    k.push(key); v.push(value);
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (k[p] < key || (k[p] === key && v[p] <= value)) break;
      k[i] = k[p]; v[i] = v[p]; i = p;
    }
    k[i] = key; v[i] = value;
  }
  pop() {
    const k = this.k, v = this.v, topK = k[0], topV = v[0], lastK = k.pop(), lastV = v.pop();
    if (k.length) {
      let i = 0;
      const n = k.length;
      for (;;) {
        const l = 2 * i + 1, r = l + 1;
        let m = i, mk = lastK, mv = lastV;
        if (l < n && (k[l] < mk || (k[l] === mk && v[l] < mv))) { m = l; mk = k[l]; mv = v[l]; }
        if (r < n && (k[r] < mk || (k[r] === mk && v[r] < mv))) { m = r; mk = k[r]; mv = v[r]; }
        if (m === i) break;
        k[i] = k[m]; v[i] = v[m]; i = m;
      }
      k[i] = lastK; v[i] = lastV;
    }
    return [topK, topV];
  }
}

/**
 * One race: `grid` { w, h, land, cls }, `step(a, b, diagonal)` the cost of stepping from cell a into cell b, `sources`
 * per realm (cell lists), `weights` per realm, `closed(r, cell)` true where realm r may not go, `fixed` (Int16Array,
 * -1 or the realm a fixed claim gives the cell), `penalty(r, cell)` a cost factor for realm r (null: 1). Returns the
 * owner per cell (-1 none) and the cost at which each cell was reached.
 */
export function race(grid, step, sources, weights, closed, fixed = null, penalty = null) {
  const n = grid.w * grid.h, owner = new Int16Array(n).fill(-1), best = new Float64Array(n).fill(Infinity), by = new Int16Array(n).fill(-1);
  const heap = new Heap(), R = sources.length;
  // the heap value packs the cell and the realm so ties break by realm order, then by cell
  const pack = (cell, r) => cell * R + r;
  sources.forEach((cells, r) => { for (const c of cells) if (grid.land[c] && (!fixed || fixed[c] < 0 || fixed[c] === r) && best[c] > 0) { best[c] = 0; by[c] = r; heap.push(0, pack(c, r)); } });
  if (fixed) for (let c = 0; c < n; c++) if (fixed[c] >= 0 && grid.land[c] && best[c] > 0) { best[c] = 0; by[c] = fixed[c]; heap.push(0, pack(c, fixed[c])); }
  const W = grid.w, H = grid.h;
  while (heap.size) {
    const [key, packed] = heap.pop();
    const c = Math.floor(packed / R), r = packed % R;
    if (owner[c] >= 0 || by[c] !== r || key > best[c]) continue;
    owner[c] = r;
    const x = c % W, y = (c - x) / W;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      if (!dx && !dy) continue;
      const xx = x + dx, yy = y + dy;
      if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue;
      const d = yy * W + xx;
      if (!grid.land[d] || owner[d] >= 0) continue;
      if (fixed && fixed[d] >= 0 && fixed[d] !== r) continue;
      // a diagonal step needs one of its two side cells on land, so growth never leaps a one-cell strait
      if (dx && dy && !grid.land[y * W + xx] && !grid.land[yy * W + x]) continue;
      if (closed(r, d)) continue;
      const k = key + (step(c, d, dx && dy) * (penalty ? penalty(r, d) : 1)) / weights[r];
      if (k < best[d]) { best[d] = k; by[d] = r; heap.push(k, pack(d, r)); }
    }
  }
  return { owner, cost: best };
}

/** The step cost of a grid: terrain factor of the cell entered, class edges, drawn rivers and model lines. */
export function stepCost(grid, classIds, lineMask = null, terrain = TERRAIN, noise = null) {
  const f = classIds.map(id => terrain.factor[id] ?? 1), riverCode = classIds.indexOf('river');
  return (a, b, diagonal) => {
    const ca = grid.cls[a], cb = grid.cls[b];
    let c = (diagonal ? Math.SQRT2 : 1) * f[cb] * (noise ? noise[b] : 1);
    if (ca !== cb && cb !== riverCode && ca !== riverCode) c += terrain.classEdge;
    if (cb === riverCode && ca !== riverCode) c += terrain.riverStep;
    if (lineMask && lineMask[b]) c += terrain.lineStep;
    return c;
  };
}

/**
 * Grow and balance: `targets` per realm in cells (null: no balancing for that realm), `weights0` the starting weights.
 * Returns the owner per cell, the final weights and each realm's area in cells.
 */
export function growTerritories(grid, step, sources, targets, weights0, closed, fixed = null, opts = BALANCE, penalty = null) {
  const weights = weights0.slice();
  // the race is competitive, so areas need not follow weights smoothly: the round whose areas miss their targets least
  // (the sum of absolute log ratios) is kept
  let best = null, bestError = Infinity, bestWeights = weights.slice();
  for (let round = 0; round <= opts.rounds; round++) {
    const result = race(grid, step, sources, weights, closed, fixed, penalty);
    const area = new Float64Array(sources.length);
    for (const o of result.owner) if (o >= 0) area[o]++;
    let error = 0;
    for (let r = 0; r < weights.length; r++) if (targets[r]) error += Math.abs(Math.log(Math.max(1, area[r]) / targets[r]));
    if (error < bestError) { bestError = error; best = { owner: result.owner, area }; bestWeights = weights.slice(); }
    if (round === opts.rounds) break;
    for (let r = 0; r < weights.length; r++) {
      if (!targets[r]) continue;
      const ratio = Math.pow(targets[r] / Math.max(1, area[r]), opts.exponent);
      weights[r] = Math.min(opts.weightMax, Math.max(opts.weightMin, weights[r] * Math.min(opts.stepMax, Math.max(1 / opts.stepMax, ratio))));
    }
  }
  return { owner: best.owner, weights: bestWeights, area: Array.from(best.area), error: bestError };
}

/**
 * Pieces of a realm that hold none of its sources or fixed cells go to the neighbouring realm that borders them most
 * (4-neighbours). Returns the cells moved.
 */
export function tidy(grid, owner, sources, fixed = null) {
  const n = owner.length, W = grid.w;
  let moved = 0;
  for (let pass = 0; pass < 3; pass++) {
    const anchor = new Uint8Array(n);
    sources.forEach((cells, r) => { for (const c of cells) if (owner[c] === r) anchor[c] = 1; });
    if (fixed) for (let c = 0; c < n; c++) if (fixed[c] >= 0 && owner[c] === fixed[c]) anchor[c] = 1;
    const seen = new Uint8Array(n);
    let changed = 0;
    for (let s = 0; s < n; s++) {
      if (owner[s] < 0 || seen[s]) continue;
      const r = owner[s], piece = [s];
      seen[s] = 1;
      let anchored = false;
      for (let q = 0; q < piece.length; q++) {
        const c = piece[q], x = c % W;
        if (anchor[c]) anchored = true;
        for (const d of [x > 0 ? c - 1 : -1, x + 1 < W ? c + 1 : -1, c - W, c + W]) if (d >= 0 && d < n && !seen[d] && owner[d] === r) { seen[d] = 1; piece.push(d); }
      }
      if (anchored) continue;
      const border = new Map();
      for (const c of piece) { const x = c % W; for (const d of [x > 0 ? c - 1 : -1, x + 1 < W ? c + 1 : -1, c - W, c + W]) if (d >= 0 && d < n && owner[d] >= 0 && owner[d] !== r) border.set(owner[d], (border.get(owner[d]) ?? 0) + 1); }
      const to = [...border].sort((a, b) => b[1] - a[1] || a[0] - b[0])[0]?.[0];
      if (to === undefined) continue;
      for (const c of piece) owner[c] = to;
      changed += piece.length;
    }
    moved += changed;
    if (!changed) break;
  }
  return moved;
}

/**
 * One piece per landmass: where a realm holds several pieces on one landmass (grown from its capital and from a drawn
 * label or claim cut off by a neighbour), only the piece holding its capital, or on another landmass its largest
 * piece, stays; every other piece goes to the neighbouring realm that borders it most (pieces fixed by a claim stay).
 * `land` is the landmass label per cell (components of grid.land). Returns the cells moved.
 */
export function onePiecePerLand(grid, owner, capitals, land, fixed = null) {
  const n = owner.length, W = grid.w, seen = new Int32Array(n).fill(-1), pieces = [];
  for (let s = 0; s < n; s++) {
    if (owner[s] < 0 || seen[s] >= 0) continue;
    const r = owner[s], cells = [s];
    seen[s] = pieces.length;
    for (let q = 0; q < cells.length; q++) {
      const c = cells[q], x = c % W;
      for (const d of [x > 0 ? c - 1 : -1, x + 1 < W ? c + 1 : -1, c - W, c + W]) if (d >= 0 && d < n && seen[d] < 0 && owner[d] === r) { seen[d] = pieces.length; cells.push(d); }
    }
    pieces.push({ r, cells, land: land[s], hasCapital: cells.includes(capitals[r]), fixed: fixed ? cells.some(c => fixed[c] === r) : false });
  }
  const keep = new Set(), byKey = new Map();
  pieces.forEach((p, k) => { const key = `${p.r}|${p.land}`; if (!byKey.has(key)) byKey.set(key, []); byKey.get(key).push(k); });
  for (const list of byKey.values()) {
    const best = list.slice().sort((a, b) => Number(pieces[b].hasCapital) - Number(pieces[a].hasCapital) || pieces[b].cells.length - pieces[a].cells.length || a - b)[0];
    for (const k of list) if (k === best || pieces[k].fixed) keep.add(k);
  }
  let moved = 0;
  pieces.forEach((p, k) => {
    if (keep.has(k)) return;
    const border = new Map();
    for (const c of p.cells) { const x = c % W; for (const d of [x > 0 ? c - 1 : -1, x + 1 < W ? c + 1 : -1, c - W, c + W]) if (d >= 0 && d < n && owner[d] >= 0 && owner[d] !== p.r) border.set(owner[d], (border.get(owner[d]) ?? 0) + 1); }
    const to = [...border].sort((a, b) => b[1] - a[1] || a[0] - b[0])[0]?.[0];
    if (to === undefined) return;
    for (const c of p.cells) owner[c] = to;
    moved += p.cells.length;
  });
  return moved;
}
/**
 * The cells of realm `r` as a mask whose holes holding land of others are slit open to the outside (a one-cell cut
 * straight up from the hole), so the outer outline of each part never covers another realm's land.
 */
export function slitMask(owner, r, grid) {
  const n = owner.length, W = grid.w, H = grid.h, m = new Uint8Array(n);
  for (let c = 0; c < n; c++) if (owner[c] === r) m[c] = 1;
  for (let guard = 0; guard < 64; guard++) {
    // the outside: cells not of r reachable from the frame through cells not of r
    const out = new Uint8Array(n), queue = [];
    for (let c = 0; c < n; c++) { const x = c % W, y = (c - x) / W; if (!m[c] && (x === 0 || y === 0 || x === W - 1 || y === H - 1)) { out[c] = 1; queue.push(c); } }
    for (let q = 0; q < queue.length; q++) { const c = queue[q], x = c % W; for (const d of [x > 0 ? c - 1 : -1, x + 1 < W ? c + 1 : -1, c - W, c + W]) if (d >= 0 && d < n && !m[d] && !out[d]) { out[d] = 1; queue.push(d); } }
    // the first hole cell (in scan order) that is land of another realm or unowned land
    let hole = -1;
    for (let c = 0; c < n; c++) if (!m[c] && !out[c] && grid.land[c] && owner[c] !== r) { hole = c; break; }
    if (hole < 0) break;
    // its hole's top cell in that column, then cut up through r to the outside
    let c = hole;
    while (c - W >= 0 && !m[c - W] && !out[c - W]) c -= W;
    for (c -= W; c >= 0 && m[c]; c -= W) m[c] = 0;
  }
  return m;
}

/** Cells per pixel-space point. */
export const cellOf = (p, cell, gw) => Math.floor(p[1] / cell) * gw + Math.floor(p[0] / cell);
/** Connected land pieces (4-neighbours) of the grid, for reports. */
export const landPieces = grid => components(grid.land, grid.w, grid.h);
