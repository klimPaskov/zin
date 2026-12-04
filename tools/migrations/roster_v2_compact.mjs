// Roster v2: compact realms whose borders follow the land (the lead's ruling of 22 November 2026, after the owner rejected the shapes of
// pass 3: "Lots of borders are still weird and don't account for terrain ... Don't make those snaking borders").
//
// Input: the holders the chapters agreed (tools/migrations/roster_v2_ownership.mjs) and the terrain graph of the states
// (tools/content/data/world/roster_v2_terrain.json). The agreed holders are the start; a local search then moves single border states
// between neighbouring realms while that lowers
//   cut      the realm borders, each border weighted by its length and made cheaper where it runs on a ridge, a river or a strategic-region
//            line (weight = length / (1 + 2 x ridge in units of 25 height + 2 x river share + region line)), so borders move onto the land;
//   spread   for every state, its area times its squared distance to its realm's centre over the realm's squared radius, so arms, tails and
//            corridors are pulled in;
//   size     a squared penalty for each realm away from its chapter's size,
// under hard rules: a realm keeps its seat, never splits on land and stays within TOLERANCE states of its chapter's size; the wild land,
// Umbravel, the isles held across the sea by a ruling (rule isle), owner facts (rule must), every state on a landmass of at most ISLE_MASS
// states (isles and archipelagos keep their chapters' holders) and the realms of another land never move.
// Everything is deterministic: the states are visited in id order and the passes repeat until no move helps.
export const TOLERANCE = 2;
export const WEIGHTS = { cut: 1 / 30, spread: 1, size: 3 };
const W = 5120;
export const ISLE_MASS = 60;

// target: the size of each realm (default: its count in `holder`); regrow: when fresh, only the states it accepts are grown anew (default all)
export function compact({ holder: agreed, rule, landOf, seats, terrain, realmLand, keepFixed = () => false, maxPasses = 80, weights = WEIGHTS, fresh = true, target: targetOverride = null, regrow = () => true }) {
  const st = new Map(Object.entries(terrain.states).map(([k, v]) => [Number(k), v]));
  const nb = new Map();
  for (const [a, b, len, , ridge, river, regionLine] of terrain.edges) {
    const w = len / (1 + 2 * Math.min(ridge / 25, 3) + 2 * river + regionLine);
    (nb.get(a) ?? nb.set(a, []).get(a)).push([b, w]); (nb.get(b) ?? nb.set(b, []).get(b)).push([a, w]);
  }
  // landmasses: states on a small landmass (an isle or an archipelago's isle) keep their chapter's holder
  const landAdj = new Map(); for (const [a, b] of terrain.edges) { (landAdj.get(a) ?? landAdj.set(a, []).get(a)).push(b); (landAdj.get(b) ?? landAdj.set(b, []).get(b)).push(a); }
  const mass = new Map(); let mi = 0;
  for (const id of st.keys()) { if (mass.has(id)) continue; mi++; const q = [id]; mass.set(id, mi); while (q.length) { const s = q.pop(); for (const x of landAdj.get(s) ?? []) if (!mass.has(x)) { mass.set(x, mi); q.push(x); } } }
  const massSize = new Map(); for (const m of mass.values()) massSize.set(m, (massSize.get(m) ?? 0) + 1);
  const onIsle = s => (massSize.get(mass.get(s)) ?? 0) <= ISLE_MASS;
  const label = new Map(agreed);
  // the start: every movable state is grown anew from the seats by terrain cost, each realm capped at its size; a state nobody can take
  // goes to its cheapest labelled neighbour of its land
  const growCost = new Map();
  for (const [a, b, len, , ridge, river, regionLine] of terrain.edges) {
    const ca = st.get(a).centroid, cb = st.get(b).centroid; const dx = Math.abs(ca[0] - cb[0]); const d = Math.hypot(Math.min(dx, W - dx), ca[1] - cb[1]);
    const f = 1 + 2 * Math.min(ridge / 25, 3) + 1.5 * river + regionLine;
    (growCost.get(a) ?? growCost.set(a, []).get(a)).push([b, d * (f + 1.5 * st.get(b).mountain)]);
    (growCost.get(b) ?? growCost.set(b, []).get(b)).push([a, d * (f + 1.5 * st.get(a).mountain)]);
  }
  if (fresh) {
    const seatSet0 = new Set(seats.values());
    const keep = s => { const k = agreed.get(s); return k === 'wild' || k === 'umbravel' || seatSet0.has(s) || ['isle', 'must'].includes(rule.get(s)) || onIsle(s) || keepFixed(s, k) || !regrow(s); };
    const tgt = new Map(); for (const [, k] of agreed) if (k !== 'wild') tgt.set(k, (tgt.get(k) ?? 0) + 1);
    if (targetOverride) for (const [k, n] of targetOverride) tgt.set(k, n);
    const count = new Map();
    for (const [s, k] of agreed) { if (keep(s)) { if (k !== 'wild') count.set(k, (count.get(k) ?? 0) + 1); } else label.delete(s); }
    const heap = []; const push = x => { heap.push(x); heap.sort((p, q) => q[0] - p[0] || q[1] - p[1]); };
    let tie = 0; const done = new Set();
    for (const [k, s] of [...seats].sort()) push([0, tie++, s, k]);
    for (const [s, k] of agreed) if (keep(s) && k !== 'wild' && k !== 'umbravel' && !seatSet0.has(s)) push([0, tie++, s, k]);
    while (heap.length) {
      const [c, , s, k] = heap.pop();
      if (done.has(s + '|' + k)) continue; done.add(s + '|' + k);
      if (label.has(s) && label.get(s) !== k) continue;
      if (landOf.get(s) !== realmLand.get(k)) continue;
      if (!label.has(s)) { if ((count.get(k) ?? 0) >= tgt.get(k)) continue; label.set(s, k); count.set(k, (count.get(k) ?? 0) + 1); }
      for (const [x, w] of growCost.get(s) ?? []) if (!label.has(x)) push([c + w, tie++, x, k]);
    }
    for (let changed = true; changed;) {
      changed = false;
      for (const s of [...agreed.keys()].sort((a, b) => a - b)) {
        if (label.has(s)) continue;
        let bk = null, bc = Infinity;
        for (const [x, w] of growCost.get(s) ?? []) { const k = label.get(x); if (k && k !== 'wild' && realmLand.get(k) === landOf.get(s) && w < bc) { bc = w; bk = k; } }
        if (bk) { label.set(s, bk); changed = true; }
      }
    }
    for (const [s, k] of agreed) if (!label.has(s)) label.set(s, k);
  }
  const seatSet = new Set(seats.values());
  const fixed = s => { const k = label.get(s); return k === 'wild' || k === 'umbravel' || seatSet.has(s) || ['isle', 'must'].includes(rule.get(s)) || onIsle(s) || keepFixed(s, k); };
  const target = new Map(); for (const [, k] of agreed) if (k !== 'wild') target.set(k, (target.get(k) ?? 0) + 1);
  if (targetOverride) for (const [k, n] of targetOverride) target.set(k, n);
  const members = new Map(); for (const [s, k] of label) if (k !== 'wild') (members.get(k) ?? members.set(k, new Set()).get(k)).add(s);
  const centre = new Map(), radius2 = new Map();
  const unwrap = (x, ref) => { let dx = x - ref; if (dx > W / 2) dx -= W; if (dx < -W / 2) dx += W; return ref + dx; };
  const refresh = () => {
    for (const [k, set] of members) {
      const ref = st.get(seats.get(k) ?? [...set][0])?.centroid[0] ?? 0;
      let A = 0, X = 0, Y = 0;
      for (const s of set) { const t = st.get(s); if (!t) continue; A += t.area; X += t.area * unwrap(t.centroid[0], ref); Y += t.area * t.centroid[1]; }
      centre.set(k, [X / A, Y / A, ref]); radius2.set(k, Math.max(1, A / Math.PI));
    }
  };
  const spread = (s, k) => { const t = st.get(s), c = centre.get(k); const dx = unwrap(t.centroid[0], c[2]) - c[0], dy = t.centroid[1] - c[1]; return t.area * (dx * dx + dy * dy) / radius2.get(k); };
  const meanArea = [...st.values()].reduce((a, t) => a + t.area, 0) / st.size;
  // does the realm stay one body on land without s? (its pieces across the sea are separate already)
  const staysWhole = (k, s) => {
    const set = members.get(k);
    const touching = (nb.get(s) ?? []).map(([x]) => x).filter(x => set.has(x));
    if (touching.length <= 1) return true;
    const seen = new Set([touching[0]]), q = [touching[0]];
    while (q.length) { const x = q.pop(); for (const [y] of nb.get(x) ?? []) if (y !== s && set.has(y) && !seen.has(y)) { seen.add(y); q.push(y); } }
    return touching.every(x => seen.has(x));
  };
  // is the realm one body on land (pieces across the sea counted as they were at the start)?
  const startPieces = new Map();
  const piecesOf = (k) => { const set = members.get(k); const seen = new Set(); let n = 0; for (const x of set) { if (seen.has(x)) continue; n++; const q = [x]; seen.add(x); while (q.length) { const y = q.pop(); for (const [z] of nb.get(y) ?? []) if (set.has(z) && !seen.has(z)) { seen.add(z); q.push(z); } } } return n; };
  const whole = (k) => piecesOf(k) <= (startPieces.get(k) ?? 1);
  const sizePen = (k, n) => { const e = n - target.get(k); return e * e + (Math.abs(e) > TOLERANCE ? 20 * (Math.abs(e) - TOLERANCE) : 0); };
  for (const k of members.keys()) startPieces.set(k, piecesOf(k));
  let passes = 0, movedTotal = 0;
  for (passes = 0; passes < maxPasses; passes++) {
    refresh();
    let moved = 0;
    for (const s of [...st.keys()].sort((a, b) => a - b)) {
      const A = label.get(s);
      if (!A || fixed(s) || !members.has(A)) continue;
      const options = new Set((nb.get(s) ?? []).map(([x]) => label.get(x)).filter(k => k && k !== A && k !== 'wild' && k !== 'umbravel' && members.has(k) && realmLand.get(k) === landOf.get(s)));
      if (!options.size) continue;
      let best = null, bestDelta = -1e-9;
      for (const B of [...options].sort()) {
        let cut = 0;
        for (const [x, w] of nb.get(s) ?? []) { const lx = label.get(x); cut += w * ((lx !== B ? 1 : 0) - (lx !== A ? 1 : 0)); }
        const nA = members.get(A).size, nB = members.get(B).size;
        const size = sizePen(A, nA - 1) + sizePen(B, nB + 1) - sizePen(A, nA) - sizePen(B, nB);
        if (!Number.isFinite(size)) continue;
        const sp = (spread(s, B) - spread(s, A)) / meanArea;
        const delta = weights.cut * cut + weights.spread * sp + weights.size * size;
        if (delta < bestDelta) { bestDelta = delta; best = B; }
      }
      if (best && staysWhole(A, s)) { members.get(A).delete(s); members.get(best).add(s); label.set(s, best); moved++; continue; }
      // a swap: s goes to a neighbouring realm B and a state t of B beside A comes to A, so neither size changes
      for (const B of [...options].sort()) {
        const cand = [...members.get(B)].filter(t2 => !fixed(t2) && landOf.get(t2) === realmLand.get(A) && (nb.get(t2) ?? []).some(([x]) => label.get(x) === A && x !== s)).sort((a, b) => a - b);
        let bestT = null, bestD = -1e-9;
        for (const t2 of cand) {
          const before = (x) => label.get(x);
          const after = (x) => (x === s ? B : x === t2 ? A : label.get(x));
          let cut = 0;
          for (const y of [s, t2]) for (const [x, w] of nb.get(y) ?? []) { if (x === s || x === t2) { if (y === s) cut += w * ((after(x) !== after(y) ? 1 : 0) - (before(x) !== before(y) ? 1 : 0)); continue; } cut += w * ((after(x) !== after(y) ? 1 : 0) - (before(x) !== before(y) ? 1 : 0)); }
          const sp = (spread(s, B) - spread(s, A) + spread(t2, A) - spread(t2, B)) / meanArea;
          const d = weights.cut * cut + weights.spread * sp;
          if (d < bestD) { bestD = d; bestT = t2; }
        }
        if (bestT == null) continue;
        members.get(A).delete(s); members.get(B).add(s); label.set(s, B);
        members.get(B).delete(bestT); members.get(A).add(bestT); label.set(bestT, A);
        if (whole(A) && whole(B)) { moved++; break; }
        members.get(A).add(s); members.get(B).delete(s); label.set(s, A);
        members.get(B).add(bestT); members.get(A).delete(bestT); label.set(bestT, B);
      }
    }
    movedTotal += moved;
    if (!moved) break;
  }
  const size = new Map(); for (const [k, set] of members) size.set(k, set.size);
  const sizeChanges = [...target.keys()].filter(k => (size.get(k) ?? 0) !== target.get(k)).sort().map(k => ({ realm: k, agreed: target.get(k), now: size.get(k) ?? 0 }));
  const moved = [...label].filter(([s, k]) => agreed.get(s) !== k).length;
  return { holder: label, sizeChanges, moved, passes: passes + 1, moves: movedTotal };
}
