// Roster v2: shape measures of every realm (the lead's ruling of 22 November 2026: compact realms, no snakes, no long arms, corridors or
// tails). Pure functions over tools/content/data/world/roster_v2_terrain.json and a holder map (state id -> realm key or 'wild').
//   compactness  4 pi A / P^2 of the realm's main body, from pixel areas and outline lengths (a disc is 1, a square about 0.79)
//   elongation   the body's diameter in state steps divided by the square root of its number of states (a blob stays near 1 to 1.5)
//   arm          the largest number of states hanging off the body behind a single state (a neck); 0 when no state is a neck
//   neckShare    that arm as a share of the body
// shapeProblems() names every realm whose body breaks a limit; the limits fail the shapes the owner rejected (Aenor's north-east arm,
// Konori's sprawl, Noris around Dwaarqaad and Mostok) and pass natural ones.
// Limits (chosen on the rejected table of 22 November: Aenor hull fill 0.61, Konori 0.54 with an arm of 16 behind one neck (46%), Noris
// 0.66 with an arm of 14 (42%); the median realm fills 0.80). Pixel compactness and elongation are reported, not judged: coastlines and
// the map's state outlines make them noisy.
export const LIMITS = { minStates: 6, hullFill: 0.68, arm: 6, neckShare: 0.3, coastal: 0.4, coastalHullFill: 0.55, peninsula: 0.5, neckWidth: 1.5, isleMass: 60, enclosedStates: 3 };
// A realm wraps land when a part of the land away from the sea is closed in by it alone (other realms, wild land or both: the rejected
// Noris around Mostok and Dwaarqaad); it fails when that hole holds LIMITS.enclosedStates states or more. A one- or two-state city inside a
// realm, as the chapters place them, is not judged.
// A realm whose every state lies on a landmass of at most LIMITS.isleMass states is an isle or archipelago realm: its outline is the isle's own,
// held from the chapters (the compact search never moves it), so the test does not judge it.
// Coastal realms (the lead's ruling of 22 November 2026: relax the hull limit for coastal peninsulas only): a realm whose outline runs on the
// sea or a lake for at least LIMITS.coastal of its length takes the lower hull limit LIMITS.coastalHullFill, since its hull spans the water
// between its capes; an arm whose own outline is at least LIMITS.peninsula sea is a peninsula, not a corridor, and is not judged.
// A neck is a corridor only when it is narrow: the shorter of its borders with the arm and with the body, over the square root of the arm's
// area, is under LIMITS.neckWidth (the rejected Noris 0.44, Aenor 0.35, Konori 1.28; a broad lobe such as Austklev's 5.4 is no corridor).

// Accepted exceptions (the lead's ruling of 22 November 2026): shapes the state outlines force, which only the map rebuild's new states
// (docs/plans/map_rebuild/plan.md) can fix. shapeProblems() still lists them, marked accepted with the reason; failures() leaves them out.
// Remove an entry when the rebuild's states land.
export const EXCEPTIONS = {
  brundahrim: 'its states are a thin strip of coast under the hills: no realm of these states can be wider',
  burrikkrit: 'its states are a thin strip along the lake shore',
  gunwyn: 'its border with Brenn-Dorth is one ruler-straight state line',
  brenn_dorth: 'its border with Gunwyn is one ruler-straight state line',
  pertolor: 'its two lobes meet in one narrow state on the castle path to the Castle of Yeldenne (owner fact)',
  hendair: 'its states are a thin north-south strip',
  tolmaruk: 'its states are a thin band along a ridge',
  yawadhat: 'its border with Wahatud is one ruler-straight state line',
  wahatud: 'its border with Yawadhat is one ruler-straight state line',
  xison: 'its states are a thin strip of coast',
  // peninsulas and valleys the land itself draws (the lead's look of 22 November): kept as they are
  canako: 'its tail runs down the bay shore: peninsula land',
  saopon: 'a long coastal strip on its peninsula: peninsula land',
  amvel: 'the far-coast harbour along a curving coast, one or two states deep, where its chapter puts it',
  ombarat: 'the Iddun valley kingdom; its narrow north tongue is one long state',
};

export const failures = problems => problems.filter(p => !p.accepted);

export function terrainGraph(t) {
  const adj = new Map(), len = new Map();
  for (const [a, b, l] of t.edges) {
    (adj.get(a) ?? adj.set(a, []).get(a)).push(b); (adj.get(b) ?? adj.set(b, []).get(b)).push(a);
    len.set(`${Math.min(a, b)}|${Math.max(a, b)}`, l);
  }
  // coast: the part of a state's outline that touches no other state (sea, lakes)
  const land = new Map();
  for (const [a, b, l] of t.edges) { land.set(a, (land.get(a) ?? 0) + l); land.set(b, (land.get(b) ?? 0) + l); }
  const coast = new Map(Object.entries(t.states).map(([k, v]) => [Number(k), Math.max(0, v.perimeter - (land.get(Number(k)) ?? 0))]));
  // landmasses: the land-connected parts of the state graph, by size
  const massOf = new Map(), massSize = new Map();
  let mi = 0;
  for (const k of Object.keys(t.states).map(Number)) {
    if (massOf.has(k)) continue;
    mi++; const q = [k]; massOf.set(k, mi); let n = 0;
    while (q.length) { const x = q.pop(); n++; for (const y of adj.get(x) ?? []) if (!massOf.has(y)) { massOf.set(y, mi); q.push(y); } }
    massSize.set(mi, n);
  }
  const mass = new Map([...massOf].map(([k, m]) => [k, massSize.get(m)]));
  return { adj, len, coast, mass, states: new Map(Object.entries(t.states).map(([k, v]) => [Number(k), v])) };
}

const pieces = (ids, adj) => {
  const set = new Set(ids), seen = new Set(), out = [];
  for (const id of ids) {
    if (seen.has(id)) continue;
    const part = [], q = [id]; seen.add(id);
    while (q.length) { const s = q.pop(); part.push(s); for (const a of adj.get(s) ?? []) if (set.has(a) && !seen.has(a)) { seen.add(a); q.push(a); } }
    out.push(part);
  }
  return out.sort((a, b) => b.length - a.length);
};

const ecc = (start, set, adj) => {
  const d = new Map([[start, 0]]), q = [start]; let far = start;
  for (let i = 0; i < q.length; i++) { const s = q[i]; for (const a of adj.get(s) ?? []) if (set.has(a) && !d.has(a)) { d.set(a, d.get(s) + 1); q.push(a); if (d.get(a) > d.get(far)) far = a; } }
  return { far, dist: d.get(far) };
};

function convexHull(points) {
  const p = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  if (p.length < 3) return p;
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lower = [], upper = [];
  for (const q of p) { while (lower.length >= 2 && cross(lower.at(-2), lower.at(-1), q) <= 0) lower.pop(); lower.push(q); }
  for (const q of [...p].reverse()) { while (upper.length >= 2 && cross(upper.at(-2), upper.at(-1), q) <= 0) upper.pop(); upper.push(q); }
  return lower.slice(0, -1).concat(upper.slice(0, -1));
}

// the share of a set's outline that is coast
function coastShare(set, g) {
  let P = 0, C = 0;
  for (const s of set) { P += g.states.get(s).perimeter; C += g.coast?.get(s) ?? 0; for (const a of g.adj.get(s) ?? []) if (a > s && set.has(a)) P -= 2 * (g.len.get(`${s}|${a}`) ?? 0); }
  return P > 0 ? C / P : 0;
}

export function measure(ids, g) {
  const body = pieces(ids, g.adj)[0] ?? [];
  const set = new Set(body);
  let A = 0, P = 0;
  for (const s of body) { const st = g.states.get(s); A += st.area; P += st.perimeter; }
  for (const s of body) for (const a of g.adj.get(s) ?? []) if (a > s && set.has(a)) P -= 2 * (g.len.get(`${s}|${a}`) ?? 0);
  const compactness = P > 0 ? (4 * Math.PI * A) / (P * P) : 1;
  // diameter by a double sweep
  let diameter = 0;
  if (body.length > 1) { const a = ecc(body[0], set, g.adj); diameter = ecc(a.far, set, g.adj).dist; }
  const elongation = body.length > 1 ? diameter / Math.sqrt(body.length) : 0;
  // the largest part behind a single neck state
  let arm = 0, armCoast = 0, neckWidth = Infinity;
  for (const s of body) {
    const rest = body.filter(x => x !== s);
    if (rest.length < 2) continue;
    const ps = pieces(rest, g.adj);
    if (ps.length > 1) {
      const n = ps.slice(1).reduce((n, p) => n + p.length, 0);
      if (n > arm) {
        const armSet = new Set(ps.slice(1).flat()), bodySet = new Set(ps[0]);
        let toArm = 0, toBody = 0, armArea = 0;
        for (const a of g.adj.get(s) ?? []) { const l = g.len.get(`${Math.min(s, a)}|${Math.max(s, a)}`) ?? 0; if (armSet.has(a)) toArm += l; else if (bodySet.has(a)) toBody += l; }
        for (const a of armSet) armArea += g.states.get(a).area;
        arm = n; armCoast = coastShare(armSet, g); neckWidth = Math.min(toArm, toBody) / Math.sqrt(armArea);
      }
    }
  }
  // hull fill: the body's land area against the convex hull of its states' centroids widened by one state's mean radius (wrap-safe)
  let hullFill = 1;
  if (body.length >= 3) {
    const W = 5120, ref = g.states.get(body[0]).centroid[0];
    const pts = body.map(s => { const [x, y] = g.states.get(s).centroid; let dx = x - ref; if (dx > W / 2) dx -= W; if (dx < -W / 2) dx += W; return [ref + dx, y]; });
    const hull = convexHull(pts);
    let ha = 0, hp = 0;
    for (let i = 0; i < hull.length; i++) { const [x1, y1] = hull[i], [x2, y2] = hull[(i + 1) % hull.length]; ha += x1 * y2 - x2 * y1; hp += Math.hypot(x2 - x1, y2 - y1); }
    ha = Math.abs(ha) / 2;
    const r = Math.sqrt(A / body.length / Math.PI);
    hullFill = Math.min(1, A / (ha + hp * r + Math.PI * r * r));
  }
  return { states: body.length, compactness: Math.round(compactness * 1000) / 1000, elongation: Math.round(elongation * 100) / 100, arm, neckShare: body.length ? Math.round((arm / body.length) * 100) / 100 : 0, hullFill: Math.round(hullFill * 100) / 100, coast: Math.round(coastShare(set, g) * 100) / 100, armCoast: Math.round(armCoast * 100) / 100, neckWidth: Number.isFinite(neckWidth) ? Math.round(neckWidth * 100) / 100 : null };
}

export function shapeProblems(holder, g, limits = LIMITS) {
  const by = new Map();
  for (const [id, k] of holder) if (k !== 'wild') (by.get(k) ?? by.set(k, []).get(k)).push(id);
  // holes: land wrapped by one realm, away from the sea, whoever holds it (other realms, wild land)
  const coastal = id => (g.coast?.get(id) ?? 0) > 0.05 * g.states.get(id).perimeter;
  const wrapped = new Map();
  for (const [k, ids] of by) {
    const own = new Set(ids), seen = new Set();
    for (const s0 of ids) for (const n0 of g.adj.get(s0) ?? []) {
      if (own.has(n0) || seen.has(n0)) continue;
      const comp = [], q = [n0]; seen.add(n0); let open = false;
      while (q.length) {
        const x = q.pop(); comp.push(x);
        if (coastal(x)) open = true;
        for (const y of g.adj.get(x) ?? []) if (!own.has(y) && !seen.has(y)) { seen.add(y); q.push(y); }
      }
      if (open) continue;
      const realms = new Map(); for (const x of comp) { const h = holder.get(x) ?? 'wild'; realms.set(h, (realms.get(h) ?? 0) + 1); }
      if (comp.length >= limits.enclosedStates) (wrapped.get(k) ?? wrapped.set(k, []).get(k)).push([[...realms.keys()].sort().join(', '), comp.length]);
    }
  }
  const out = [];
  for (const [k, ids] of by) {
    if (g.mass && ids.every(id => (g.mass.get(id) ?? 0) <= limits.isleMass)) continue;
    const m = measure(ids, g);
    if (m.states < limits.minStates) continue;
    const why = [];
    const hullLimit = m.coast >= limits.coastal ? limits.coastalHullFill : limits.hullFill;
    if (m.hullFill < hullLimit) why.push(`hull fill ${m.hullFill} < ${hullLimit}${m.coast >= limits.coastal ? ' (coastal)' : ''}`);
    if (m.arm >= limits.arm && m.neckShare >= limits.neckShare && m.armCoast < limits.peninsula && m.neckWidth < limits.neckWidth) why.push(`an arm of ${m.arm} states behind one neck (${Math.round(m.neckShare * 100)}%)`);
    for (const [inner, n] of wrapped.get(k) ?? []) why.push(`wraps ${inner} (${n} states)`);
    if (why.length) out.push({ key: k, ...m, why, ...(EXCEPTIONS[k] ? { accepted: EXCEPTIONS[k] } : {}) });
  }
  // a wrapper too small for the other limits still fails for what it wraps
  for (const [k, list] of wrapped) if (!out.some(o => o.key === k)) out.push({ key: k, states: by.get(k)?.length ?? 0, why: list.map(([inner, n]) => `wraps ${inner} (${n} states)`) });
  return out.sort((a, b) => (a.key < b.key ? -1 : 1));
}
