// Focus tree layouter. Lays a compiled tree out as tidy lanes (each focus under its nearest parent, siblings two
// columns apart, mutually exclusive focuses side by side) and improves the lanes by local search, scored by the layout
// quality report of the installed hoi4-agent-tools package (the code behind hoi4.focus_inspect). See README.md.
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

export const DIST = process.env.HOI4_AGENT_TOOLS_DIST ?? 'C:/Users/klimp/AppData/Local/hoi4-agent-tools/runtime-v480/node_modules/hoi4-agent-tools/dist/hoi4_agent_tools';
const P = pathToFileURL(DIST).href + '/';
const { parseClausewitz } = await import(P + 'core/source/index.js');
const F = await import(P + 'focus/index.js');
const Q = await import(P + 'focus/quality/index.js');

// Plaques two columns apart, as in vanilla; at most SLACK rows of authored gap kept under the nearest parent.
const SEP = 2;
const SLACK = +(process.env.SLACK ?? 3);

export function loadPlan(file, treeId) {
  const doc = parseClausewitz(fs.readFileSync(file), file);
  return F.importFocusTrees(doc).plans.find(p => p.id === treeId);
}

export function evaluate(plan, nodes) { return Q.evaluateFocusLayoutQuality(plan, nodes); }

export function graphOf(plan, pinned = new Set()) {
  const idset = new Set(plan.focuses.map(f => f.id));
  const g = new Map();
  for (const f of plan.focuses) {
    const groups = f.prerequisites.groups.map(gr => gr.focusIds.filter(x => idset.has(x))).filter(x => x.length);
    g.set(f.id, { id: f.id, parents: [...new Set(groups.flat())], excl: f.mutuallyExclusive.filter(x => idset.has(x)), ox: f.position.x ?? 0, oy: f.position.y ?? 0, pinned: pinned.has(f.id) });
  }
  return g;
}

// Rows: a focus without a prerequisite keeps its authored row (low-row heads are late branches by design), a pinned
// focus keeps its authored row below its parents, any other focus keeps its authored row up to SLACK rows under its
// nearest parent, moved by its delta.
export function rowsOf(g, delta) {
  const y = new Map();
  const rowOf = id => {
    if (y.has(id)) return y.get(id);
    y.set(id, 0);
    const n = g.get(id);
    if (!n.parents.length) { y.set(id, n.oy); return n.oy; }
    const floor = Math.max(...n.parents.map(rowOf)) + 1;
    if (n.pinned) { const r = Math.max(floor, n.oy); y.set(id, r); return r; }
    const base = Math.max(floor, Math.min(n.oy, floor + SLACK));
    const r = Math.max(floor, base + (delta.get(id) ?? 0));
    y.set(id, r); return r;
  };
  for (const id of g.keys()) rowOf(id);
  return y;
}

export function initialState(g) {
  const primary = new Map(), order = new Map(), delta = new Map();
  const y = rowsOf(g, delta);
  for (const n of g.values()) {
    if (!n.parents.length) { primary.set(n.id, null); continue; }
    const maxY = Math.max(...n.parents.map(p => y.get(p)));
    primary.set(n.id, n.parents.find(p => y.get(p) === maxY));
  }
  // Mutually exclusive focuses sort together.
  for (const n of g.values()) order.set(n.id, Math.min(...[n.id, ...n.excl].map(c => g.get(c).ox)) * 1000 + n.ox);
  return { primary, order, delta, tuck: new Map() };
}

export function layout(g, st) {
  const y = rowsOf(g, st.delta);
  const kids = new Map([...g.keys()].map(k => [k, []]));
  const roots = [];
  for (const [id, p] of st.primary) (p === null ? roots : kids.get(p)).push(id);
  const byOrder = (a, b) => st.order.get(a) - st.order.get(b) || (a < b ? -1 : 1);
  for (const l of kids.values()) l.sort(byOrder);
  roots.sort(byOrder);
  const merge = (acc, cont, off) => { for (const [r, [a, b]] of cont) { const c = acc.get(r); acc.set(r, c ? [Math.min(c[0], a + off), Math.max(c[1], b + off)] : [a + off, b + off]); } };
  const pack = subs => {
    const acc = new Map(), nodes = [], offsets = [];
    let last = -Infinity;
    for (const s of subs) {
      let off = last === -Infinity ? 0 : last + SEP;
      for (const [r, [a]] of s.cont) { const c = acc.get(r); if (c) off = Math.max(off, c[1] + SEP - a); }
      offsets.push(off); last = off;
      for (const [i, x] of s.nodes) nodes.push([i, x + off]);
      merge(acc, s.cont, off);
    }
    return { nodes, cont: acc, offsets };
  };
  const lay = id => {
    const ch = kids.get(id), row = y.get(id);
    if (!ch.length) return { nodes: [[id, 0]], cont: new Map([[row, [0, 0]]]) };
    const packed = pack(ch.map(lay));
    const px = Math.floor((packed.offsets[0] + packed.offsets[packed.offsets.length - 1]) / 2);
    const cont = new Map([[row, [0, 0]]]);
    merge(cont, packed.cont, -px);
    return { nodes: [[id, 0], ...packed.nodes.map(([i, x]) => [i, x - px])], cont };
  };
  // Root subtrees side by side; a tucked root takes the leftmost free place under the others.
  const nodes = [], occ = new Map(), acc = new Map();
  let last = -Infinity;
  const fits = (s, off) => s.nodes.every(([i, x]) => (occ.get(y.get(i)) ?? []).every(o => Math.abs(o - (x + off)) >= SEP));
  for (const r of roots) {
    const s = lay(r);
    let off;
    if (st.tuck.get(r) && nodes.length) {
      for (off = Math.min(...nodes.map(([, x]) => x)) - Math.min(...s.nodes.map(([, x]) => x)); !fits(s, off); off++);
    } else {
      off = last === -Infinity ? 0 : last + SEP;
      for (const [row, [a]] of s.cont) { const c = acc.get(row); if (c) off = Math.max(off, c[1] + SEP - a); }
      last = off;
    }
    for (const [i, x] of s.nodes) { nodes.push([i, x + off]); const row = y.get(i); if (!occ.has(row)) occ.set(row, []); occ.get(row).push(x + off); }
    merge(acc, s.cont, off);
  }
  const minX = Math.min(...nodes.map(([, x]) => x));
  return nodes.map(([id, x]) => ({ id, x: x - minX, y: y.get(id) }));
}

// Score tuple, compared in order: hard defects, pinned focuses off their row, verdict, exclusive pairs not side by
// side, metrics at revise and at review, crossings, stems through plaques, fan-outs off their parent, width plus
// depth, merged bars, sideways jogs.
const RANK = { pass: 0, review: 1, revise: 2, blocked: 3 };
export function score(plan, nodes, pinned = new Set()) {
  const { report, measurement } = Q.evaluateFocusLayoutQuality(plan, nodes);
  const v = id => report.scorecard.find(s => s.id === id)?.value ?? 0;
  const pos = new Map(nodes.map(n => [n.id, n]));
  const byRow = new Map();
  for (const n of nodes) { if (!byRow.has(n.y)) byRow.set(n.y, []); byRow.get(n.y).push(n); }
  let exclBad = 0;
  for (const f of plan.focuses) for (const o of f.mutuallyExclusive) {
    if (o < f.id || !pos.has(o)) continue;
    const a = pos.get(f.id), b = pos.get(o);
    if (a.y !== b.y) { exclBad++; continue; }
    const lo = Math.min(a.x, b.x), hi = Math.max(a.x, b.x), set = new Set([f.id, o, ...f.mutuallyExclusive]);
    if (byRow.get(a.y).some(n => n.x > lo && n.x < hi && !set.has(n.id))) exclBad++;
  }
  const oy = new Map(plan.focuses.map(f => [f.id, f.position.y]));
  const tuple = [
    ['H1', 'H2', 'H3'].reduce((a, id) => a + v(id), 0),
    nodes.filter(n => pinned.has(n.id) && n.y !== oy.get(n.id)).length,
    RANK[report.verdict] ?? 0, exclBad,
    report.scorecard.filter(s => s.status === 'revise').length, report.scorecard.filter(s => s.status === 'review').length,
    measurement.counts.crossings, measurement.counts.stemsThroughPlaques, v('S8') > 2 ? v('S8') : 0,
    Math.max(...nodes.map(n => n.x)) + Math.max(...nodes.map(n => n.y)), measurement.counts.mergedBars, v('S6'),
  ];
  return { tuple, report, verdict: report.verdict };
}
export const better = (a, b) => { for (let i = 0; i < a.length; i++) { if (a[i] < b[i] - 1e-9) return true; if (a[i] > b[i] + 1e-9) return false; } return false; };

function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

// Local search: tuck a root, change a focus's primary parent, move a focus a row, or swap two siblings.
export function optimise(plan, g, pinned, iterations, seed) {
  let st = initialState(g), nodes = layout(g, st), best = score(plan, nodes, pinned);
  const rand = rng(seed), pick = l => l[Math.floor(rand() * l.length)];
  const ids = [...g.keys()], multi = ids.filter(id => g.get(id).parents.length > 1), rootIds = ids.filter(id => !g.get(id).parents.length);
  for (let it = 0; it < iterations; it++) {
    const cand = { primary: new Map(st.primary), order: new Map(st.order), delta: new Map(st.delta), tuck: new Map(st.tuck) };
    const r = rand();
    if (r < 0.08 && rootIds.length > 1) { const id = pick(rootIds); cand.tuck.set(id, !cand.tuck.get(id)); }
    else if (r < 0.3 && multi.length) { const id = pick(multi); cand.primary.set(id, pick(g.get(id).parents)); }
    else if (r < 0.4) { const id = pick(ids); cand.delta.set(id, Math.max(-SLACK, Math.min(SLACK, (cand.delta.get(id) ?? 0) + (rand() < 0.5 ? -1 : 1)))); }
    else {
      const id = pick(ids), p = cand.primary.get(id), sibs = ids.filter(x => cand.primary.get(x) === p && x !== id);
      if (!sibs.length) continue;
      const o = pick(sibs), a = cand.order.get(id); cand.order.set(id, cand.order.get(o)); cand.order.set(o, a);
    }
    const n2 = layout(g, cand), s2 = score(plan, n2, pinned);
    if (better(s2.tuple, best.tuple)) { st = cand; nodes = n2; best = s2; }
  }
  return { nodes, best };
}

export function bestOf(plan, pinned, iterations, seeds) {
  const g = graphOf(plan, pinned);
  let out;
  for (let s = 1; s <= seeds; s++) {
    const o = optimise(plan, g, pinned, iterations, s * 7919);
    if (!out || better(o.best.tuple, out.best.tuple)) out = o;
  }
  return out;
}
