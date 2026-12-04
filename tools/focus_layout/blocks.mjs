// Block layout for a reworked tree's design file (docs/design/focus/<realm>.json), the method of the lead's brief for
// answer 407: every route one compact block under its own parent, the parent centred over its direct children,
// siblings on one row two columns apart, a join (a focus whose prerequisites lie in two branches) centred between
// the branches it joins, and every vertical stem kept clear of other plaques. Rows come from the prerequisites (one
// row below the deepest prerequisite), so no line runs more than the rows its story needs.
//
//   node tools/focus_layout/blocks.mjs <design.json> <recipe.json> [--write]
//
// The recipe (kept beside the realm's build notes) holds the hand-made choices:
//   roots:  "a,b;c"  chapters side by side (",") and stacked (";"); default every root side by side
//   kids:   { parent: [children in order] }  the order of a parent's blocks (pending rows at the row ends keep
//           today's form centred when they are left out); a list that also names every join hung between the
//           parent's branches fixes the joins' places too
//   shelves: [{ row, roots: [...], pack }]  a row of chapters under the main tree, spread evenly across its width;
//           with pack: true they stand two columns apart as one group, centred under the tree
//           (an entry "a+b" stands those chapters side by side two columns apart, as an exclusive pair)
//   joinsCentred: true  a parent's direct blocks are laid first and each join after them, centred between its live
//           members on the nearest free columns (else a join is a block in the parent's row like any child)
//   tight:  [parent, ...]  the parent's direct children (exclusive heads) stand side by side two columns apart under it,
//           gathered round its middle child, and their subtrees fan out below
//   under:  { key: opener }  a root that asks for its opener in `available` is laid out beside it as if it hung from it
//           (no line is drawn)
// Live plaques closer than two columns on one row are an error, not a layout. The run prints the widest solid and dotted
// bars of today's form (the lead's rule: solid at most about 8 columns, dotted at most 6).
//   lower:  { key: rows }  set a focus that many rows lower, to split a 3-row line into two short ones
//   place:  ["root@<row><L|R>", ...]  extra chapters put into free space at that row, scanning from the left or the
//           right edge, three clear columns to any plaque on the same row or the rows beside it
// Without --write it prints the canvas and the links longer than 2 rows or 6 columns; with it, it writes x and y into
// the design file's lines (one focus per line, format kept).
import fs from 'node:fs';

export function layoutBlocks(design, recipe = {}) {
  // under: a root opened by `available` is laid out beside its opener as if it hung from it, with no line drawn
  const under = recipe.under ?? {};
  const F = design.focuses.map(f => under[f.key] ? { ...f, prerequisite: [[under[f.key]]] } : f), by = new Map(F.map(f => [f.key, f]));
  const members = k => [...new Set((by.get(k).prerequisite ?? []).flat())].filter(p => by.has(p));
  const row = new Map();
  const lower = recipe.lower ?? {};
  const rowOf = k => { if (row.has(k)) return row.get(k); const m = members(k); const r = (m.length ? Math.max(...m.map(rowOf)) + 1 : 0) + (lower[k] ?? 0); row.set(k, r); return r; };
  F.forEach(f => rowOf(f.key));
  // pending rows (a focus with needs, and one whose whole prerequisite group is pending) are left out of today's form: a
  // join is placed by its live members, so today's form shows it under the parent it really hangs from
  const pend = new Set(F.filter(f => f.needs).map(f => f.key));
  for (let ch = true; ch;) { ch = false; for (const f of F) if (!pend.has(f.key) && (f.prerequisite ?? []).some(g => g.length && g.every(k => pend.has(k)))) { pend.add(f.key); ch = true; } }
  const liveOf = k => { const all = members(k), live = all.filter(p => !pend.has(p)); return live.length && !pend.has(k) ? live : all; };
  // the primary tree: the first live prerequisite of the first group
  const prim = new Map(F.filter(f => members(f.key).length).map(f => [f.key, pend.has(f.key) ? f.prerequisite[0][0] : (f.prerequisite[0].find(p => !pend.has(p)) ?? f.prerequisite[0][0])]));
  const anc = k => { const a = [k]; while (prim.has(a[a.length - 1])) a.push(prim.get(a[a.length - 1])); return a; };
  const lca = ks => { const ls = ks.map(k => anc(k).reverse()); let i = 0; while (ls.every(l => l[i] && l[i] === ls[0][i])) i++; return ls[0][i - 1]; };
  // layout parent: the primary, unless the prerequisites span branches, then their common ancestor (a join)
  const lp = new Map(), join = new Set();
  for (const f of F) {
    if (!members(f.key).length) continue;
    const m = liveOf(f.key);
    const a = m.length > 1 ? lca(m) : m[0];
    if (a && a !== prim.get(f.key) && !m.includes(a)) { lp.set(f.key, a); join.add(f.key); } else lp.set(f.key, prim.get(f.key));
  }
  const kids = new Map(F.map(f => [f.key, []]));
  for (const f of F) if (lp.has(f.key) && !join.has(f.key)) kids.get(lp.get(f.key)).push(f.key);
  for (const [k, list] of Object.entries(recipe.kids ?? {})) {
    const cur = kids.get(k); if (!cur) throw new Error(`kids: no focus ${k}`);
    kids.set(k, [...list.filter(c => cur.includes(c)), ...cur.filter(c => !list.includes(c))]);
  }
  // a join goes between the branches that hold its prerequisites
  const branchOf = (a, k) => { const l = anc(k); const i = l.indexOf(a); return i > 0 ? l[i - 1] : null; };
  for (const f of F) if (join.has(f.key)) {
    const a = lp.get(f.key), list = kids.get(a);
    const idx = liveOf(f.key).map(m => list.indexOf(branchOf(a, m))).filter(i => i >= 0);
    list.splice(idx.length ? Math.floor((Math.min(...idx) + Math.max(...idx)) / 2) + 1 : list.length, 0, f.key);
  }
  // a kids list that names every child and join of its parent fixes their whole order, joins included
  for (const [k, list] of Object.entries(recipe.kids ?? {})) {
    const cur = kids.get(k);
    if (list.length === cur.length && cur.every(c => list.includes(c))) kids.set(k, [...list]);
  }
  const GAP = 2;
  const put = (c, rr, lo, hi) => { const e = c.get(rr); c.set(rr, e ? [Math.min(e[0], lo), Math.max(e[1], hi)] : [lo, hi]); };
  // a block: its nodes relative to its own column, and its contour (the occupied span of every row)
  const centred = !!recipe.joinsCentred, tight = new Set(recipe.tight ?? []);
  const block = k => {
    const ks = kids.get(k), nodes = new Map(), cont = new Map(), xs = [];
    for (const c of centred ? ks.filter(c => !join.has(c)) : ks) {
      const b = block(c);
      let off = xs.length ? xs[xs.length - 1] + GAP : 0;
      for (const [rr, [lo]] of b.cont) { const e = cont.get(rr); if (e) off = Math.max(off, e[1] + GAP - lo); }
      for (const [id, p] of b.nodes) nodes.set(id, { x: p.x + off, y: p.y });
      for (const [rr, [lo, hi]] of b.cont) put(cont, rr, lo + off, hi + off);
      xs.push(off);
    }
    // joinsCentred: a join stands under the middle of its members, moved aside only as far as the plaques of its rows
    // and the column of its stem need (shallow joins first, so a join of joins finds its members placed; live joins
    // before pending ones, so today's form keeps the middle places)
    if (centred) for (const c of ks.filter(c => join.has(c)).sort((a, b) => row.get(a) - row.get(b) || pend.has(a) - pend.has(b))) {
      const b = block(c), pts = [...b.nodes.values()], placed = [...nodes.values()];
      const mx = liveOf(c).map(m => nodes.get(m)).filter(Boolean);
      const want = mx.length ? Math.round((Math.min(...mx.map(p => p.x)) + Math.max(...mx.map(p => p.x))) / 2) : (xs.length ? Math.max(...xs) + GAP : 0);
      const top = mx.length ? Math.min(...mx.map(p => p.y)) + 1 : row.get(c);
      const clash = off => pts.some(p => placed.some(q => q.y === p.y && Math.abs(q.x - (p.x + off)) < GAP))
        || placed.some(q => q.y >= top && q.y < row.get(c) && Math.abs(q.x - off) < GAP);
      let off = want;
      for (let dd = 0; dd < 200; dd++) { if (!clash(want + dd)) { off = want + dd; break; } if (!clash(want - dd)) { off = want - dd; break; } }
      for (const [id, p] of b.nodes) nodes.set(id, { x: p.x + off, y: p.y });
      for (const [rr, [lo, hi]] of b.cont) put(cont, rr, lo + off, hi + off);
    }
    // centre over the direct children: a join hangs between branches and does not pull its parent aside
    const placedKids = (centred ? ks.filter(c => !join.has(c)) : ks).map((c, i) => [c, xs[i]]);
    const direct = centred ? placedKids : placedKids.filter(([c]) => !join.has(c));
    // today's form first: the parent stands over its live (compiled) children; pending ones stand at the row's ends
    const liveKids = direct.filter(([c]) => !pend.has(c));
    const cx = (liveKids.length ? liveKids : direct.length ? direct : placedKids).map(([, x]) => x);
    const px = cx.length ? Math.round((Math.min(...cx) + Math.max(...cx)) / 2) : 0;
    const res = { nodes: new Map(), cont: new Map() };
    for (const [id, p] of nodes) res.nodes.set(id, { x: p.x - px, y: p.y });
    for (const [rr, [lo, hi]] of cont) res.cont.set(rr, [lo - px, hi - px]);
    res.nodes.set(k, { x: 0, y: row.get(k) });
    put(res.cont, row.get(k), 0, 0);
    // tight: the parent's direct children (exclusive heads) stand side by side under it, two columns apart; their
    // subtrees keep their blocks and fan out below
    // (gathered round the middle head's own place, so its children stay centred under it and its bar stays apart from
    // its neighbours'; the parent stands over the middle)
    if (tight.has(k)) {
      const heads = ks.filter(c => !join.has(c)), hx = heads.map(c => res.nodes.get(c).x), n = heads.length;
      const m = n % 2 ? hx[(n - 1) / 2] : Math.round((hx[n / 2 - 1] + hx[n / 2]) / 2);
      heads.forEach((c, i) => { res.nodes.get(c).x = m + Math.round((i - (n - 1) / 2) * GAP); });
      res.nodes.get(k).x = m;
      for (const p of res.nodes.values()) p.x -= m;
      for (const [rr, [lo, hi]] of res.cont) res.cont.set(rr, [lo - m, hi - m]);
      for (const c of heads) put(res.cont, row.get(c), res.nodes.get(c).x, res.nodes.get(c).x);
      put(res.cont, row.get(k), 0, 0);
    }
    // the stem into this focus, from under its shallowest prerequisite down to its own row, stays clear
    const m = members(k);
    if (m.length) for (let rr = Math.min(...m.map(p => row.get(p))) + 1; rr < row.get(k); rr++) put(res.cont, rr, 0, 0);
    return res;
  };
  const groups = (recipe.roots ?? F.filter(f => !members(f.key).length).map(f => f.key).join(',')).split(';').map(g => g.split(','));
  const all = new Map();
  let top = 0, firstW = null;
  for (const roots of groups) {
    const gm = new Map(), acc = new Map();
    let last = null;
    for (const rk of roots) {
      const b = block(rk);
      let off = 0;
      if (last !== null) { off = -Infinity; for (const [rr, [lo]] of b.cont) { const e = acc.get(rr); if (e) off = Math.max(off, e[1] + 2 * GAP - lo); } if (off === -Infinity) off = last + 2 * GAP; }
      for (const [id, p] of b.nodes) gm.set(id, { x: p.x + off, y: p.y });
      for (const [rr, [lo, hi]] of b.cont) put(acc, rr, lo + off, hi + off);
      last = Math.max(...[...b.nodes.values()].map(p => p.x + off));
    }
    const xs = [...gm.values()].map(p => p.x), lo = Math.min(...xs), w = Math.max(...xs) - lo;
    if (firstW === null) firstW = w;
    const dx = -lo + Math.round((firstW - w) / 4) * 2;
    for (const [id, p] of gm) all.set(id, { x: p.x + dx, y: p.y + top });
    top += Math.max(...[...gm.values()].map(p => p.y)) + 2;
  }
  // shelves: rows of chapters under the main tree, packed side by side, the spare width shared evenly between them
  for (const shelf of recipe.shelves ?? []) {
    const W0 = Math.max(...[...all.values()].map(p => p.x)), L0 = Math.min(...[...all.values()].map(p => p.x));
    // an entry "a+b" sets chapters side by side two columns apart as one part (an exclusive pair opened by one condition)
    const one = rk => { const b = block(rk), r0 = row.get(rk); const ps = [...b.nodes.entries()].map(([id, p]) => [id, p.x, p.y - r0 + shelf.row]); const lo = Math.min(...ps.map(q => q[1])); return ps.map(([id, x, y]) => [id, x - lo, y]); };
    const parts = shelf.roots.map(entry => { let off = 0; const out = []; for (const rk of entry.split('+')) { const ps = one(rk); for (const [id, x, y] of ps) out.push([id, x + off, y]); off += Math.max(...ps.map(q => q[1])) + GAP; } return out; });
    const widths = parts.map(ps => Math.max(...ps.map(q => q[1])));
    const total = widths.reduce((a, w) => a + w, 0) + 2 * GAP * (parts.length - 1);
    const spare = Math.max(0, W0 - L0 - total), gap = 2 * GAP + (parts.length > 1 && !shelf.pack ? Math.floor(spare / (parts.length - 1) / 2) * 2 : 0);
    let x = L0 + (parts.length > 1 ? 0 : Math.round(spare / 2));
    if (parts.length > 1) x = L0 + Math.round((W0 - L0 - (total + (gap - 2 * GAP) * (parts.length - 1))) / 2);
    // pack: the chapters stand side by side, four columns apart, the whole band centred under the main tree
    if (shelf.pack) x = L0 + Math.round(spare / 2);
    parts.forEach((ps, i) => { for (const [id, px, y] of ps) all.set(id, { x: x + px, y }); x += widths[i] + gap; });
  }
  const occ = new Map();
  const mark = (x, y) => { if (!occ.has(y)) occ.set(y, []); occ.get(y).push(x); };
  for (const p of all.values()) mark(p.x, p.y);
  const W = Math.max(...[...all.values()].map(p => p.x));
  for (const spec of recipe.place ?? []) {
    const [rk, rest] = spec.split('@'); const at = +rest.slice(0, -1), side = rest.slice(-1);
    const b = block(rk), r0 = row.get(rk);
    const pts = [...b.nodes.entries()].map(([id, p]) => [id, p.x, p.y - r0 + at]);
    const lo = Math.min(...pts.map(q => q[1])), hi = Math.max(...pts.map(q => q[1]));
    const fits = off => pts.every(([, x, y]) => [y - 1, y, y + 1].every(yy => (occ.get(yy) ?? []).every(ox => Math.abs(ox - (x + off)) > 3)));
    let off;
    if (side === 'L') for (off = -lo; !fits(off); off++);
    else for (off = W - hi; !fits(off); off--);
    for (const [id, x, y] of pts) { all.set(id, { x: x + off, y }); mark(x + off, y); }
  }
  const minX = Math.min(...[...all.values()].map(p => p.x));
  const pos = new Map(F.map(f => { const p = all.get(f.key); if (!p) throw new Error(`unplaced ${f.key}: add its root to roots or place`); return [f.key, { x: p.x - minX, y: p.y }]; }));
  // no two plaques of today's form closer than two columns on one row
  const live = [...pos].filter(([k]) => !pend.has(k));
  for (let i = 0; i < live.length; i++) for (let j = i + 1; j < live.length; j++) {
    const [k, p] = live[i], [o, q] = live[j];
    if (q.y === p.y && Math.abs(q.x - p.x) < GAP) throw new Error(`${k} and ${o} overlap at row ${p.y}`);
  }
  const long = [];
  for (const f of F) for (const m of members(f.key)) {
    const a = pos.get(m), b = pos.get(f.key), dx = Math.abs(a.x - b.x), dy = b.y - a.y;
    if (dy > 2 || dx > 6) long.push(`${dy}r ${dx}c ${m} -> ${f.key}`);
  }
  // the widest horizontal spans (the lead's sideways rule): a solid bar from a parent over the children that hang from it
  // alone, a dotted bar over an OR group's members and the focus it opens; today's form only, the `under` hints drawn nowhere
  const bars = [];
  const solid = new Map();
  for (const f of design.focuses) if (!pend.has(f.key)) for (const g of f.prerequisite ?? []) {
    const lv = g.filter(k => !pend.has(k) && pos.has(k));
    if (lv.length === 1) solid.set(lv[0], [...(solid.get(lv[0]) ?? []), f.key]);
    else if (lv.length > 1) { const xs = [...lv, f.key].map(k => pos.get(k).x); bars.push({ w: Math.max(...xs) - Math.min(...xs), kind: 'dotted', at: f.key }); }
  }
  // bare run (the lead's rule): the longest stretch of a bar with nothing hanging from it, between two neighbouring
  // children or between the parent's drop and its nearest child
  for (const [p, ks] of solid) {
    const xs = [p, ...ks].map(k => pos.get(k).x).sort((a, b) => a - b);
    bars.push({ w: xs[xs.length - 1] - xs[0], bare: Math.max(0, ...xs.slice(1).map((x, i) => x - xs[i])), kind: 'solid', at: p });
  }
  bars.sort((a, b) => b.w - a.w);
  return { pos, joins: join.size, long, bars };
}

// writes the positions into the design file's lines, keeping its format (one focus per line)
export function writePositions(file, pos) {
  let out = fs.readFileSync(file, 'utf8');
  for (const [key, p] of pos) {
    const re = new RegExp(`("key":"${key}",[^\\n]*?"x":)-?\\d+(,"y":)\\d+`);
    if (!re.test(out)) throw new Error(`no line with x and y for ${key}`);
    out = out.replace(re, `$1${p.x}$2${p.y}`);
  }
  JSON.parse(out);
  fs.writeFileSync(file, out);
}

if (import.meta.url === `file:///${process.argv[1].replace(/\\/g, '/').replace(/^\//, '')}` || process.argv[1]?.endsWith('blocks.mjs')) {
  const [file, recipeFile, flag] = process.argv.slice(2);
  if (!file || !recipeFile) { console.error('usage: node tools/focus_layout/blocks.mjs <design.json> <recipe.json> [--write]'); process.exit(2); }
  const { pos, joins, long, bars } = layoutBlocks(JSON.parse(fs.readFileSync(file, 'utf8')), JSON.parse(fs.readFileSync(recipeFile, 'utf8')));
  const ps = [...pos.values()];
  console.log('canvas', Math.max(...ps.map(p => p.x)) + 1, 'x', Math.max(...ps.map(p => p.y)) + 1, 'joins', joins, 'long', long.length);
  for (const l of long) console.log('  ', l);
  const wide = k => bars.filter(b => b.kind === k && b.w > (k === 'solid' ? 8 : 6));
  console.log('widest solid', bars.find(b => b.kind === 'solid')?.w ?? 0, 'widest dotted', bars.find(b => b.kind === 'dotted')?.w ?? 0);
  const bare = bars.filter(b => b.bare !== undefined).sort((a, b) => b.bare - a.bare);
  console.log('longest bare run', bare[0]?.bare ?? 0, bare.filter(b => b.bare > 12).map(b => `${b.at} ${b.bare}`).join(', '));
  for (const b of [...wide('solid'), ...wide('dotted')]) console.log(`   ${b.kind} ${b.w}c at ${b.at}`);
  if (flag === '--write') { writePositions(file, pos); console.log('positions written', pos.size); }
}
