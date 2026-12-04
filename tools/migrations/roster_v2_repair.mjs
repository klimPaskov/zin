// Roster v2: shape repair after the compact search (tools/migrations/roster_v2_compact.mjs). The compact search lowers border length and
// spread; it does not see the shape test itself (tools/migrations/roster_v2_shape.mjs). This stage works on the realms that still fail the
// test: it tries every single border move into or out of a failing realm (a state given to a neighbouring realm, or taken from one) and
// keeps the move that lowers the shape badness of the two realms the most, borders on ridges and rivers breaking ties, under the same hard
// rules as the compact search: fixed states never move, a realm never splits on land, never leaves its land and stays within TOLERANCE states
// of its chapter's size. Deterministic: realms and states in sorted order, repeated until no move helps.
// With `crest` (tools/content/data/world/roster_v2_crests.json, the owner's answer 116: no realm across a mountain line) a realm that holds
// both sides of `limit` px of mountain line or more counts as failing too (tools/migrations/roster_v2_crests.py is the pixel check).
import { measure, LIMITS } from './roster_v2_shape.mjs';

// how badly a realm fails the shape test (0 when it passes or is too small to judge)
export function badness(m, limits = LIMITS) {
  if (m.states < limits.minStates) return 0;
  const hullLimit = m.coast >= limits.coastal ? limits.coastalHullFill : limits.hullFill;
  let b = Math.max(0, hullLimit - m.hullFill) * 100;
  if (m.arm >= limits.arm && m.neckShare >= limits.neckShare && m.armCoast < limits.peninsula && m.neckWidth < limits.neckWidth) b += 5 + (m.arm - limits.arm + 1);
  return b;
}

// px of mountain line a set of states holds on both sides (crest: { lines: [[side, other side, across], ...], tile, limit })
export function crestIndex(crest) {
  const byState = new Map();
  crest.lines.forEach(([p, n], i) => { for (const s of p) (byState.get(s) ?? byState.set(s, []).get(s)).push([i, 0]); for (const s of n) (byState.get(s) ?? byState.set(s, []).get(s)).push([i, 1]); });
  return set => { const seen = new Map(); let n = 0; for (const s of set) for (const [i, side] of byState.get(s) ?? []) { const m = seen.get(i) ?? 0; const now = m | (1 << side); if (now === 3 && m !== 3) n++; seen.set(i, now); } return n * crest.tile; };
}

// loose: { share, protect } (the lead's ruling of 22 November 2026: natural borders before chapter sizes): a realm failing at the start, and
// a neighbour it trades with, may move up to `share` of its size from its target instead of `tolerance` states; realms in `protect` (sizes
// the owner named) keep `tolerance`
export function repairShapes({ holder, g, isFixed, landOf, realmLand, target, tolerance = 2, edgeWeight, maxRounds = 60, limits = LIMITS, crest = null, loose = null }) {
  const crestLength = crest ? crestIndex(crest) : null;
  const label = new Map(holder);
  const members = new Map();
  for (const [s, k] of label) if (k !== 'wild') (members.get(k) ?? members.set(k, new Set()).get(k)).add(s);
  const memo = new Map();
  const bad = k => { const set = members.get(k); const key = k + ':' + [...set].sort((a, b) => a - b).join(','); if (!memo.has(key)) { let b = badness(measure([...set], g), limits); if (crestLength) { const c = crestLength(set); if (c >= crest.limit) b += 10 + 2 * (c - crest.limit) / crest.tile; } memo.set(key, b); } return memo.get(key); };
  const pieces = set => { const seen = new Set(); let n = 0; for (const x of set) { if (seen.has(x)) continue; n++; const q = [x]; seen.add(x); while (q.length) { const y = q.pop(); for (const z of g.adj.get(y) ?? []) if (set.has(z) && !seen.has(z)) { seen.add(z); q.push(z); } } } return n; };
  const startPieces = new Map([...members].map(([k, set]) => [k, pieces(set)]));
  const loosened = new Set(loose ? [...members.keys()].filter(k => !loose.protect.has(k) && bad(k) > 0) : []);
  // loose.shares: a realm's own share in place of loose.share (the lead's ruling: Noris and Tessaroth up to 20%)
  const tol = (k, wide) => (wide && loose && !loose.protect.has(k) ? Math.max(tolerance, Math.ceil((loose.shares?.[k] ?? loose.share) * target.get(k))) : tolerance);
  const inSize = (k, n, wide = false) => Math.abs(n - target.get(k)) <= tol(k, wide);
  // border cost change when s goes from A to B (lower is better: borders on ridges and rivers are cheap)
  const cutDelta = (s, A, B) => { let c = 0; for (const x of g.adj.get(s) ?? []) { const lx = label.get(x); const w = edgeWeight(s, x); c += w * ((lx !== B ? 1 : 0) - (lx !== A ? 1 : 0)); } return c; };
  const tryMove = (s, A, B) => {
    if (isFixed(s) || A === 'wild' || B === 'wild' || A === 'umbravel' || B === 'umbravel' || A === B) return null;
    if (!members.has(A) || !members.has(B) || realmLand.get(B) !== landOf.get(s)) return null;
    const nA = members.get(A).size, nB = members.get(B).size;
    const wide = loosened.has(A) || loosened.has(B);
    if (!inSize(A, nA - 1, wide) && nA - 1 < target.get(A)) return null;
    if (!inSize(B, nB + 1, wide) && nB + 1 > target.get(B)) return null;
    const before = bad(A) + bad(B);
    members.get(A).delete(s); members.get(B).add(s);
    const ok = members.get(A).size > 0 && pieces(members.get(A)) <= startPieces.get(A) && pieces(members.get(B)) <= startPieces.get(B);
    const after = ok ? bad(A) + bad(B) : Infinity;
    members.get(B).delete(s); members.get(A).add(s);
    if (!ok) return null;
    return { s, A, B, gain: before - after, cut: cutDelta(s, A, B) };
  };
  // the far side of a mountain line leaves at once (the lead's ruling of 22 November 2026): for a loosened realm that crosses a line, its
  // states on the smaller side of each line it holds both sides of, and whatever of the realm then hangs apart from its main piece, go to
  // the neighbours they border most, provided the realm stays within its loose size, crosses less line and nothing fixed moves
  let crestCuts = 0;
  if (crestLength && loose) {
    const sideOf = new Map();
    crest.lines.forEach(([p, n], i) => { for (const x of p) (sideOf.get(x) ?? sideOf.set(x, []).get(x)).push([i, 0]); for (const x of n) (sideOf.get(x) ?? sideOf.set(x, []).get(x)).push([i, 1]); });
    const components = set => { const seen = new Set(), out = []; for (const x of [...set].sort((a, b) => a - b)) { if (seen.has(x)) continue; const c = [], q = [x]; seen.add(x); while (q.length) { const y = q.pop(); c.push(y); for (const z of g.adj.get(y) ?? []) if (set.has(z) && !seen.has(z)) { seen.add(z); q.push(z); } } out.push(c); } return out.sort((a, b) => b.length - a.length || a[0] - b[0]); };
    // up to three rounds over every realm that still crosses a line (a receiver can come to cross one)
    for (let cutRound = 0; cutRound < 3; cutRound++) for (const F of [...members.keys()].filter(k => !loose.protect.has(k) && k !== 'wild').sort()) {
      const set = members.get(F);
      if (!set || crestLength(set) < crest.limit) continue;
      const lines = new Map();
      for (const x of set) for (const [i, sd] of sideOf.get(x) ?? []) { const e = lines.get(i) ?? lines.set(i, [[], []]).get(i); e[sd].push(x); }
      // either side of the lines may leave: the smaller first, the larger when the smaller holds a fixed state (a seat, an isle)
      const tryLeave = smaller => {
        const far = new Set();
        for (const [, [a, b]] of [...lines].sort((p, q) => p[0] - q[0])) if (a.length && b.length) { const aSmall = a.length < b.length || (a.length === b.length && Math.min(...a) > Math.min(...b)); for (const x of (aSmall === smaller ? a : b)) far.add(x); }
        const parts = components(new Set([...set].filter(x => !far.has(x))));
        const fixedPart = parts.find(p => p.some(isFixed));
        const keep = new Set(fixedPart ?? parts[0] ?? []);
        return [...set].filter(x => !keep.has(x)).sort((p, q) => p - q);
      };
      const leaving = [tryLeave(true), tryLeave(false)].filter(l => l.length && !l.some(isFixed) && inSize(F, set.size - l.length, true)).sort((p, q) => p.length - q.length)[0];
      if (!leaving) continue;
      const before = crestLength(set);
      const moved = [];
      let pending = [...leaving];
      for (let guard = 0; pending.length && guard < leaving.length + 2; guard++) {
        const next = [];
        for (const x of pending) {
          const w = new Map();
          for (const y of g.adj.get(x) ?? []) { const B = label.get(y); if (!B || B === F || B === 'wild' || B === 'umbravel' || !members.has(B) || realmLand.get(B) !== landOf.get(x)) continue; const nB = members.get(B).size; if (!inSize(B, nB + 1, true) && nB + 1 > target.get(B)) continue; w.set(B, (w.get(B) ?? 0) + edgeWeight(x, y)); }
          // a receiver that does not come to cross more line first, then the longest border
          const grow = B => { const m = members.get(B); const c0 = crestLength(m); m.add(x); const c1 = crestLength(m); m.delete(x); return Math.max(0, c1 - Math.max(c0, crest.limit - crest.tile)); };
          const best = [...w].map(([B, l]) => [B, l, grow(B)]).sort((p, q) => p[2] - q[2] || q[1] - p[1] || (p[0] < q[0] ? -1 : 1))[0];
          if (best) { set.delete(x); members.get(best[0]).add(x); label.set(x, best[0]); moved.push([x, best[0]]); } else next.push(x);
        }
        if (next.length === pending.length) break;
        pending = next;
      }
      const okay = !pending.length && crestLength(set) < before && pieces(set) <= startPieces.get(F) && moved.every(([, B]) => pieces(members.get(B)) <= startPieces.get(B));
      if (okay) { crestCuts++; continue; }
      for (const [x, B] of moved.reverse()) { members.get(B).delete(x); set.add(x); label.set(x, F); }
    }
  }
  let rounds = 0, moves = 0;
  for (rounds = 0; rounds < maxRounds; rounds++) {
    const failing = [...members.keys()].filter(k => bad(k) > 0).sort();
    let did = 0;
    for (const F of failing) {
      if (bad(F) === 0) continue;
      let best = null;
      const consider = m => { if (m && m.gain > 1e-6 && (!best || m.gain > best.gain + 1e-9 || (Math.abs(m.gain - best.gain) <= 1e-9 && m.cut < best.cut))) best = m; };
      const set = [...members.get(F)].sort((a, b) => a - b);
      const border = new Set();
      for (const s of set) for (const x of g.adj.get(s) ?? []) { const k = label.get(x); if (k !== F) { border.add(x); consider(tryMove(s, F, k)); } }
      for (const x of [...border].sort((a, b) => a - b)) consider(tryMove(x, label.get(x), F));
      if (best) { members.get(best.A).delete(best.s); members.get(best.B).add(best.s); label.set(best.s, best.B); did++; continue; }
      // a swap with a neighbouring realm B: a state s of F goes to B and a state x of B comes to F, so neither size changes
      let bestSwap = null;
      for (const s of set) {
        if (isFixed(s)) continue;
        for (const B of [...new Set((g.adj.get(s) ?? []).map(x => label.get(x)).filter(k => k && k !== F && k !== 'wild' && k !== 'umbravel' && members.has(k) && realmLand.get(k) === landOf.get(s)))].sort()) {
          for (const x of [...members.get(B)].sort((a, b) => a - b)) {
            if (x === s || isFixed(x) || landOf.get(x) !== realmLand.get(F) || !(g.adj.get(x) ?? []).some(y => label.get(y) === F && y !== s)) continue;
            const before = bad(F) + bad(B);
            members.get(F).delete(s); members.get(B).add(s); members.get(B).delete(x); members.get(F).add(x);
            label.set(s, B); label.set(x, F);
            const ok = pieces(members.get(F)) <= startPieces.get(F) && pieces(members.get(B)) <= startPieces.get(B);
            const gain = ok ? before - bad(F) - bad(B) : -Infinity;
            const cut = ok ? cutDelta(s, F, B) + cutDelta(x, B, F) : 0;
            members.get(B).delete(s); members.get(F).add(s); members.get(F).delete(x); members.get(B).add(x);
            label.set(s, F); label.set(x, B);
            if (gain > 1e-6 && (!bestSwap || gain > bestSwap.gain + 1e-9 || (Math.abs(gain - bestSwap.gain) <= 1e-9 && cut < bestSwap.cut))) bestSwap = { s, x, B, gain, cut };
          }
        }
      }
      if (bestSwap) {
        const { s, x, B } = bestSwap;
        members.get(F).delete(s); members.get(B).add(s); members.get(B).delete(x); members.get(F).add(x);
        label.set(s, B); label.set(x, F); did++;
      }
    }
    moves += did;
    if (!did) break;
  }
  return { holder: label, rounds: rounds + 1, moves, crestCuts, failing: [...members.keys()].filter(k => bad(k) > 0).sort() };
}
