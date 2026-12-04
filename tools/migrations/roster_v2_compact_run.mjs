// Roster v2: the driver that builds the compact candidate (docs/plans/roster_v2_build/compact_candidate.json): the chapters' agreed holders,
// seats from the agreed files or today's capitals, the compact search (roster_v2_compact.mjs) from the agreed holders (fresh growth off, so
// realms stay on their chapters' land), then the shape repair (roster_v2_repair.mjs) and the shape test (roster_v2_shape.mjs).
//   node tools/migrations/roster_v2_compact_run.mjs OUT.json [OPTIONS.json-text]
// OPTIONS: { seats: {realm: state}, assign: {state: realm} (pinned), fresh: false, spread: 6, size: 8, noRepair: false, noCrest: false,
//            realms: {realm: land} (realms not yet in the roster), start: {state: realm} (the start holder, not pinned),
//            targets: {realm: states} (sizes other than the start holder's counts), regrowLands: [land] (with fresh: only these lands regrow),
//            soft: [state] (pinned through the compact search, free in the repair), lobes: n (hand on corridor lobes of up to n states), enclosedWild, keepWild: [state], stateLands: {state: land}, splits (hand on the pieces of a realm split on one landmass), finalRepair,
//            loose: { share, protect: [realm] } (the repair may move a failing realm's size by up to share of it; protect keeps the named sizes) }
// A state given to another realm by assign or start takes that realm's land.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
const Z = new URL('./', import.meta.url).href;
const C = await import(Z + 'roster_v2_compact.mjs');
const S = await import(Z + 'roster_v2_shape.mjs');
const own = JSON.parse(readFileSync('tools/content/data/world/ownership_v2.json', 'utf8'));
const t = JSON.parse(readFileSync('tools/content/data/world/roster_v2_terrain.json', 'utf8'));
const v = JSON.parse(readFileSync('docs/world/roster/roster_v2.json', 'utf8'));
const asg = JSON.parse(readFileSync('tools/content/data/world/state_assignment.json', 'utf8'));
const realmLand = new Map(v.realms.filter(r => r.onMap).map(r => [r.key, r.land]));
const opt = JSON.parse(process.argv[3] ?? '{}');
for (const [k, l] of Object.entries(opt.realms ?? {})) realmLand.set(k, l);
// the chapters' holders: agreedHolder once the shape stage is folded into ownership_v2.json
for (const s of own.states) if (s.agreedHolder !== undefined) { s.holder = s.agreedHolder; if (s.rule === 'shape') s.rule = 'agreed'; }
const holder = new Map(own.states.map(s => [s.id, s.holder])), rule = new Map(own.states.map(s => [s.id, s.rule]));
const landOf = new Map(own.states.map(s => [s.id, s.holder === 'wild' ? 'wild' : realmLand.get(s.holder)]));
for (const [x, k] of [...Object.entries(opt.start ?? {}), ...Object.entries(opt.assign ?? {})]) { holder.set(Number(x), k); landOf.set(Number(x), k === 'wild' ? 'wild' : realmLand.get(k)); if (k !== 'wild' && !realmLand.get(k)) throw new Error('no land for realm ' + k); }
// a state's own land, where a ruling puts it in another land than its holder's (it then goes to a realm of that land)
for (const [x, l] of Object.entries(opt.stateLands ?? {})) landOf.set(Number(x), l);
const agreedSeats = {};
for (const f of readdirSync('tools/content/data/world/ownership_v2_agreed')) Object.assign(agreedSeats, JSON.parse(readFileSync('tools/content/data/world/ownership_v2_agreed/' + f, 'utf8')).seats ?? {});
const tagRealm = new Map(v.realms.filter(r => r.onMap && r.today !== 'new').map(r => [r.today.tag, r.key]));
const seats = new Map();
const byRealm = new Map(); for (const [s, k] of holder) if (k !== 'wild') (byRealm.get(k) ?? byRealm.set(k, []).get(k)).push(s);
const W = 5120, st = t.states;
for (const [k, ids] of byRealm) {
  let seat = agreedSeats[k];
  if (seat == null) { const cap = asg.capitals.find(c => tagRealm.get(c.tag) === k)?.state; if (cap != null && holder.get(cap) === k) seat = cap; }
  if (seat == null || holder.get(seat) !== k) {
    // the most central agreed state
    const ref = st[ids[0]].centroid[0];
    const pts = ids.map(s => { let dx = st[s].centroid[0] - ref; if (dx > W / 2) dx -= W; if (dx < -W / 2) dx += W; return [s, ref + dx, st[s].centroid[1]]; });
    const cx = pts.reduce((a, p) => a + p[1], 0) / pts.length, cy = pts.reduce((a, p) => a + p[2], 0) / pts.length;
    seat = pts.sort((a, b) => Math.hypot(a[1] - cx, a[2] - cy) - Math.hypot(b[1] - cx, b[2] - cy) || a[0] - b[0])[0][0];
  }
  seats.set(k, seat);
}
for (const [k, s] of Object.entries(opt.seats ?? {})) seats.set(k, s);
const targets = new Map(); for (const [, k] of holder) if (k !== 'wild') targets.set(k, (targets.get(k) ?? 0) + 1);
for (const [k, n] of Object.entries(opt.targets ?? {})) targets.set(k, n);
const regrowLands = opt.regrowLands ? new Set(opt.regrowLands) : null;
let r = C.compact({ target: targets, regrow: s => !regrowLands || regrowLands.has(landOf.get(s)), holder, rule, landOf, seats, terrain: t, realmLand, keepFixed: (s, k) => k === 'umbravel' || (opt.assign ?? {})[s] === k, weights: { cut: 1 / 30, spread: opt.spread ?? 6, size: opt.size ?? 8 }, fresh: opt.fresh ?? true });
console.log('passes', r.passes, 'moves', r.moves, 'moved', r.moved, 'size changes', r.sizeChanges.length);
console.log(r.sizeChanges.filter(x => Math.abs(x.now - x.agreed) > 2).map(x => `${x.realm} ${x.agreed}->${x.now}`).join(', '));
const g = S.terrainGraph(t);
const R = await import(Z + 'roster_v2_repair.mjs');
const landAdj = new Map(); for (const [a, b] of t.edges) { (landAdj.get(a) ?? landAdj.set(a, []).get(a)).push(b); (landAdj.get(b) ?? landAdj.set(b, []).get(b)).push(a); }
const mass = new Map(); let mi = 0; for (const id of Object.keys(t.states).map(Number)) { if (mass.has(id)) continue; mi++; const q = [id]; mass.set(id, mi); while (q.length) { const s = q.pop(); for (const x of landAdj.get(s) ?? []) if (!mass.has(x)) { mass.set(x, mi); q.push(x); } } }
const massSize = new Map(); for (const m of mass.values()) massSize.set(m, (massSize.get(m) ?? 0) + 1);
const seatSet = new Set(seats.values());
const softPins = new Set(opt.soft ?? []);
const isFixed = s => { const k = r.holder.get(s); return k === 'wild' || k === 'umbravel' || seatSet.has(s) || ['isle', 'must'].includes(rule.get(s)) || massSize.get(mass.get(s)) <= C.ISLE_MASS || ((opt.assign ?? {})[s] === k && !softPins.has(s)); };
const ew = new Map(); for (const [a, b, len, , ridge, river, regionLine] of t.edges) { const w = len / (1 + 2 * Math.min(ridge / 25, 3) + 2 * river + regionLine); ew.set(a + '|' + b, w); ew.set(b + '|' + a, w); }
// wild land enclosed by realms goes to them, before the repair and again after it (the lead's rulings of 22 November 2026): a wild piece
// that touches no wild land and at most ENCLOSED_COAST of whose outline is water (a lake shore, not the open coast) goes state by state to
// the realm each borders longest; the states in opt.keepWild (wild with a chapter's reason, the edge strips) stay wild
const ENCLOSED_COAST = 0.5;
const landLen = new Map(); for (const [a2, b2, l] of t.edges) { landLen.set(a2, (landLen.get(a2) ?? 0) + l); landLen.set(b2, (landLen.get(b2) ?? 0) + l); }
const stateCoast = x => { const v = t.states[x]; return Math.max(0, v.perimeter - (landLen.get(x) ?? 0)) / v.perimeter; };
const giveEnclosedWild = () => {
  const keepWild = new Set(opt.keepWild ?? []);
  const seen = new Set(); let given = 0;
  for (const [x0, k0] of [...r.holder].sort((p, q) => p[0] - q[0])) {
    if (k0 !== 'wild' || seen.has(x0)) continue;
    const comp = [], q = [x0]; seen.add(x0);
    while (q.length) { const y = q.pop(); comp.push(y); for (const z of landAdj.get(y) ?? []) if (r.holder.get(z) === 'wild' && !seen.has(z)) { seen.add(z); q.push(z); } }
    const around = new Set(); for (const y of comp) for (const z of landAdj.get(y) ?? []) if (r.holder.get(z) !== 'wild') around.add(r.holder.get(z));
    if (!around.size || comp.some(y => keepWild.has(y)) || Math.max(...comp.map(stateCoast)) > ENCLOSED_COAST) continue;
    let left = comp.sort((p, q2) => p - q2);
    while (left.length) {
      const next = [];
      for (const y of left) {
        const w = new Map(); for (const [a2, b2, l] of t.edges) { const z = a2 === y ? b2 : b2 === y ? a2 : null; if (z == null) continue; const kz = r.holder.get(z); if (kz && kz !== 'wild') w.set(kz, (w.get(kz) ?? 0) + l); }
        const best = [...w].sort((p, q2) => q2[1] - p[1] || (p[0] < q2[0] ? -1 : 1))[0];
        if (!best) { next.push(y); continue; }
        r.holder.set(y, best[0]); landOf.set(y, realmLand.get(best[0])); targets.set(best[0], (targets.get(best[0]) ?? 0) + 1); given++;
      }
      if (next.length === left.length) break;
      left = next;
    }
  }
  return given;
};
if (opt.enclosedWild) console.log('enclosed wild states given to the realms round them', giveEnclosedWild());
// a state that opt.stateLands puts in another land than its holder's goes to the neighbour of its own land it borders longest, before the
// repair; one with no such neighbour stays, and a realm that would lose more than STATE_LAND_SHARE of its states to it keeps them all (it
// lies on the line itself: a ruling for the lead)
if (opt.stateLands) {
  const STATE_LAND_SHARE = 0.4;
  const off = new Map();
  for (const [x0, l] of Object.entries(opt.stateLands)) { const k = r.holder.get(Number(x0)); if (k && k !== 'wild' && realmLand.get(k) !== l) off.set(k, (off.get(k) ?? 0) + 1); }
  const size = new Map(); for (const [, k] of r.holder) size.set(k, (size.get(k) ?? 0) + 1);
  const kept = [...off].filter(([k, n]) => n > STATE_LAND_SHARE * size.get(k)).map(([k]) => k);
  let moved = 0;
  for (let round = 0; round < 5; round++) {
    let any = false;
    for (const [x0, l] of Object.entries(opt.stateLands).sort((p, q) => p[0] - q[0])) {
      const x = Number(x0), k = r.holder.get(x);
      if (k === 'wild' || realmLand.get(k) === l || kept.includes(k)) continue;
      const w = new Map(); for (const [a2, b2, len] of t.edges) { const y = a2 === x ? b2 : b2 === x ? a2 : null; if (y == null) continue; const ky = r.holder.get(y); if (ky && ky !== 'wild' && ky !== 'umbravel' && realmLand.get(ky) === l) w.set(ky, (w.get(ky) ?? 0) + len); }
      const best = [...w].sort((p, q) => q[1] - p[1] || (p[0] < q[0] ? -1 : 1))[0];
      if (!best) continue;
      if (targets.has(k)) targets.set(k, targets.get(k) - 1);
      r.holder.set(x, best[0]); targets.set(best[0], (targets.get(best[0]) ?? 0) + 1);
      moved++; any = true;
    }
    if (!any) break;
  }
  const left = Object.entries(opt.stateLands).filter(([x0, l]) => { const k = r.holder.get(Number(x0)); return k !== 'wild' && realmLand.get(k) !== l; }).map(([x0]) => x0 + ' ' + r.holder.get(Number(x0)));
  console.log('states moved to a realm of their own land', moved, '; left with their realm:', left.join(', ') || 'none');
}
const target = targets;
if (!opt.noRepair) { const rep = R.repairShapes({ holder: r.holder, g, isFixed, landOf, realmLand, target, edgeWeight: (a, b) => ew.get(a + '|' + b) ?? 0, crest: opt.noCrest ? null : JSON.parse(readFileSync('tools/content/data/world/roster_v2_crests.json', 'utf8')), loose: opt.loose ? { share: opt.loose.share, protect: new Set(opt.loose.protect ?? []), shares: opt.loose.shares ?? {} } : null }); console.log('repair rounds', rep.rounds, 'moves', rep.moves, 'crest cuts', rep.crestCuts); r.holder = rep.holder; const sz = new Map(); for (const [, k] of r.holder) sz.set(k, (sz.get(k) ?? 0) + 1); r.sizeChanges = [...target.keys()].filter(k => sz.get(k) !== target.get(k)).sort().map(k => ({ realm: k, agreed: target.get(k), now: sz.get(k) ?? 0 })); console.log('beyond 2 after repair:', r.sizeChanges.filter(x => Math.abs(x.now - x.agreed) > 2).map(x => `${x.realm} ${x.agreed}->${x.now}`).join(', ')); }
// tidy: a realm left in more land pieces than the chapters gave it (a pin can cut a neighbour) hands each smaller piece, state by state, to
// the realm it borders longest; pinned, seat, isle and wild states stay
{
  const agreedPieces = new Map(); const pcs = (H, k) => { const ids = [...H].filter(([, v]) => v === k).map(([x]) => x); const set = new Set(ids), seen = new Set(); const out = []; for (const x of ids) { if (seen.has(x)) continue; const p = [], q = [x]; seen.add(x); while (q.length) { const y = q.pop(); p.push(y); for (const z of landAdj.get(y) ?? []) if (set.has(z) && !seen.has(z)) { seen.add(z); q.push(z); } } out.push(p); } return out.sort((a, b) => b.length - a.length); };
  const agreedH = new Map(own.states.map(x => [x.id, x.holder]));
  let tidied = 0;
  for (let round = 0; round < 10; round++) {
    let changed = false;
    for (const k of [...new Set(r.holder.values())].filter(k => k !== 'wild' && k !== 'umbravel').sort()) {
      if (!agreedPieces.has(k)) agreedPieces.set(k, Math.max(1, pcs(agreedH, k).length));
      const ps = pcs(r.holder, k);
      if (ps.length <= agreedPieces.get(k)) continue;
      for (const p of ps.slice(agreedPieces.get(k))) for (const x of p.sort((a, b) => a - b)) {
        if (isFixed(x)) continue;
        const w = new Map(); for (const [a, b, l] of t.edges) { const y = a === x ? b : b === x ? a : null; if (y == null) continue; const ky = r.holder.get(y); if (ky && ky !== k && ky !== 'wild' && ky !== 'umbravel' && realmLand.get(ky) === landOf.get(x)) w.set(ky, (w.get(ky) ?? 0) + l); }
        const best = [...w].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1))[0];
        if (best) { r.holder.set(x, best[0]); tidied++; changed = true; }
      }
    }
    if (!changed) break;
  }
  console.log('tidy moves', tidied);
}
const coast = new Map(); { const land = new Map(); for (const [a, b, l] of t.edges) { land.set(a, (land.get(a) ?? 0) + l); land.set(b, (land.get(b) ?? 0) + l); } for (const [s, v] of Object.entries(t.states)) coast.set(Number(s), Math.max(0, v.perimeter - (land.get(Number(s)) ?? 0))); }
const byK = new Map(); for (const [s, k] of r.holder) if (k !== 'wild') (byK.get(k) ?? byK.set(k, []).get(k)).push(s);
const coastShare = k => { const ids = byK.get(k); const set = new Set(ids); let P = 0, C0 = 0; for (const s of ids) { P += st[s].perimeter; C0 += coast.get(s); } for (const [a, b, l] of t.edges) if (set.has(a) && set.has(b)) P -= 2 * l; return P > 0 ? C0 / P : 0; };
const all = S.shapeProblems(r.holder, g);
console.log('accepted exceptions:', all.filter(x => x.accepted).map(x => `${x.key} (${x.accepted})`).join('; ') || 'none');
const p = S.failures(all);
console.log('shape failures', p.length, String.fromCharCode(10) + p.map(x => `${x.key} n${x.states} coast ${x.coast}: ${x.why.join('; ')}`).join(String.fromCharCode(10)));
// split realms
const split = []; for (const [k, ids] of new Map([...r.holder].reduce((m, [s, k]) => { if (k !== 'wild') (m.get(k) ?? m.set(k, []).get(k)).push(s); return m; }, new Map()))) { const set = new Set(ids), seen = new Set(); let n = 0; for (const id of ids) { if (seen.has(id)) continue; n++; const q = [id]; seen.add(id); while (q.length) { const s = q.pop(); for (const [a, b] of []) {} for (const e of g.adj.get(s) ?? []) if (set.has(e) && !seen.has(e)) { seen.add(e); q.push(e); } } } if (n > 1) split.push(k + ':' + n); }
console.log('split (land graph)', split.length);
// corridors (roster_v2_corridors.py): a lobe on a corridor one or two states wide fails; pixels, so the check runs once on the result
writeFileSync(process.argv[2], JSON.stringify({ holder: [...r.holder], sizeChanges: r.sizeChanges, seats: [...seats] }));

if (!opt.noCorridors) {
  const { spawnSync } = await import('node:child_process');
  const { fileURLToPath } = await import('node:url');
  // lobes on a corridor (roster_v2_corridors.py): with opt.lobes, a lobe of at most opt.lobes states that holds no fixed state goes, state by
  // state, to the neighbour each borders longest (the lead's ruling of 22 November 2026: borders before chapter sizes); then the checks again
  if (opt.lobes) {
    const crestData = JSON.parse(readFileSync('tools/content/data/world/roster_v2_crests.json', 'utf8'));
    const crestLen = R.crestIndex(crestData);
    // up to three rounds: a state handed on can open a lobe in its new realm
    for (let lobeRound = 0; lobeRound < 3; lobeRound++) {
    const first = spawnSync('python', [fileURLToPath(new URL('./roster_v2_corridors.py', import.meta.url)), process.argv[2]], { encoding: 'utf8' });
    let handed = 0;
    for (const line of first.stdout.split(/\r?\n/).filter(l => l.startsWith('FAIL: '))) {
      const k = line.slice(6).split(' ')[0];
      for (const m of line.matchAll(/lobe \d+ px wide: \[([\d, ]+)\]/g)) {
        let lobe = m[1].split(',').map(Number);
        // a lobe that holds the realm's seat keeps the realm; then the small rest of it is what leaves
        if (lobe.some(isFixed)) { const rest = [...r.holder].filter(([z, v]) => v === k && !lobe.includes(z)).map(([z]) => z); if (rest.length <= opt.lobes && !rest.some(isFixed)) lobe = rest; }
        if (lobe.length > opt.lobes || lobe.some(isFixed)) continue;
        for (const x of lobe.sort((p, q) => p - q)) {
          const w = new Map(); for (const [a2, b2, l] of t.edges) { const y = a2 === x ? b2 : b2 === x ? a2 : null; if (y == null) continue; const ky = r.holder.get(y); if (ky && ky !== k && ky !== 'wild' && ky !== 'umbravel' && realmLand.get(ky) === landOf.get(x)) w.set(ky, (w.get(ky) ?? 0) + l); }
          // never a receiver that comes to cross a mountain line by it
          const crossesMore = ky => { const set = new Set([...r.holder].filter(([, v]) => v === ky).map(([z]) => z)); const c0 = crestLen(set); set.add(x); return crestLen(set) > Math.max(c0, crestData.limit - crestData.tile); };
          // nor one whose shape gets worse by it
          const shapeWorse = ky => { const ids = [...r.holder].filter(([, v]) => v === ky).map(([z]) => z); return R.badness(S.measure([...ids, x], g)) > R.badness(S.measure(ids, g)) + 1e-9; };
          const best = [...w].filter(([ky]) => !crossesMore(ky) && !shapeWorse(ky)).sort((p, q) => q[1] - p[1] || (p[0] < q[0] ? -1 : 1))[0];
          if (best) { r.holder.set(x, best[0]); handed++; }
        }
      }
    }
    console.log('lobe states handed on', handed);
    const sz = new Map(); for (const [, k] of r.holder) sz.set(k, (sz.get(k) ?? 0) + 1);
    r.sizeChanges = [...target.keys()].filter(k => sz.get(k) !== target.get(k)).sort().map(k => ({ realm: k, agreed: target.get(k), now: sz.get(k) ?? 0 }));
    writeFileSync(process.argv[2], JSON.stringify({ holder: [...r.holder], sizeChanges: r.sizeChanges, seats: [...seats] }));
    if (!handed) break;
    }
    const p2 = S.failures(S.shapeProblems(r.holder, g));
    console.log('shape failures after the lobes', p2.length, p2.map(x => x.key).join(', '));
  }
  // split realms (owner answer 150: "All zol's territory must be connected"): a realm with two pieces on one landmass keeps the piece that
  // holds its seat or a pinned state (else its largest) and hands the other pieces, state by state, to the neighbour each borders longest
  // (roster_v2_split.py is the check); a piece held by a pin stays and the check reports it
  if (opt.splits) {
    let handed = 0;
    for (let round = 0; round < 5; round++) {
      let any = false;
      const byK = new Map(); for (const [x, k] of r.holder) if (k !== 'wild') (byK.get(k) ?? byK.set(k, []).get(k)).push(x);
      for (const [k, ids] of [...byK].sort((p, q) => (p[0] < q[0] ? -1 : 1))) {
        const set = new Set(ids), seen = new Set(), pieces = [];
        for (const x of ids.sort((p, q) => p - q)) { if (seen.has(x)) continue; const part = [], q = [x]; seen.add(x); while (q.length) { const y = q.pop(); part.push(y); for (const z of landAdj.get(y) ?? []) if (set.has(z) && !seen.has(z)) { seen.add(z); q.push(z); } } pieces.push(part); }
        const onMass = new Map(); for (const p of pieces) (onMass.get(mass.get(p[0])) ?? onMass.set(mass.get(p[0]), []).get(mass.get(p[0]))).push(p);
        for (const ps of onMass.values()) {
          if (ps.length < 2) continue;
          const pinned = p => p.some(x => seatSet.has(x) || ((opt.assign ?? {})[x] === k && !softPins.has(x)));
          const keep = ps.find(pinned) ?? [...ps].sort((p, q) => q.length - p.length || p[0] - q[0])[0];
          for (const p of ps) {
            if (p === keep || pinned(p)) continue;
            for (const x of p.sort((u, v) => u - v)) {
              const w = new Map(); for (const [a2, b2, len] of t.edges) { const y = a2 === x ? b2 : b2 === x ? a2 : null; if (y == null) continue; const ky = r.holder.get(y); if (ky && ky !== k && ky !== 'wild' && ky !== 'umbravel') w.set(ky, (w.get(ky) ?? 0) + len); }
              const best = [...w].sort((p2, q2) => q2[1] - p2[1] || (p2[0] < q2[0] ? -1 : 1))[0];
              if (best) { r.holder.set(x, best[0]); landOf.set(x, realmLand.get(best[0])); handed++; any = true; }
            }
          }
        }
      }
      if (!any) break;
    }
    console.log('split pieces handed to neighbours', handed);
    if (handed) writeFileSync(process.argv[2], JSON.stringify({ holder: [...r.holder], sizeChanges: r.sizeChanges, seats: [...seats] }));
  }
  // a final repair after the lobes and the splits, which can leave a realm across a line or out of shape (opt.finalRepair); the same rules
  // as the first repair, then the lobe and split checks report what is left
  if (opt.finalRepair && !opt.noRepair) {
    const rep2 = R.repairShapes({ holder: r.holder, g, isFixed, landOf, realmLand, target, edgeWeight: (a, b) => ew.get(a + '|' + b) ?? 0, crest: opt.noCrest ? null : JSON.parse(readFileSync('tools/content/data/world/roster_v2_crests.json', 'utf8')), loose: opt.loose ? { share: opt.loose.share, protect: new Set(opt.loose.protect ?? []), shares: opt.loose.shares ?? {} } : null });
    r.holder = rep2.holder;
    console.log('final repair moves', rep2.moves, 'crest cuts', rep2.crestCuts);
    writeFileSync(process.argv[2], JSON.stringify({ holder: [...r.holder], sizeChanges: r.sizeChanges, seats: [...seats] }));
  }
  if (opt.enclosedWild) { const again = giveEnclosedWild(); console.log('enclosed wild states given after the repair', again); if (again) writeFileSync(process.argv[2], JSON.stringify({ holder: [...r.holder], sizeChanges: r.sizeChanges, seats: [...seats] })); }
  const run = spawnSync('python', [fileURLToPath(new URL('./roster_v2_corridors.py', import.meta.url)), process.argv[2]], { encoding: 'utf8' });
  process.stdout.write(run.stdout.split(/\r?\n/).filter(l => /^(FAIL|accepted|corridor failures)/.test(l)).join('\n') + '\n');
  if (run.status) process.stdout.write(run.stderr);
  // split realms (roster_v2_split.py, the owner's answer 150)
  const sp = spawnSync('python', [fileURLToPath(new URL('./roster_v2_split.py', import.meta.url)), process.argv[2]], { encoding: 'utf8' });
  process.stdout.write(sp.stdout);
  if (sp.status) process.stdout.write(sp.stderr);
  // mountain lines (roster_v2_crests.py, the owner's answer 116)
  const cr = spawnSync('python', [fileURLToPath(new URL('./roster_v2_crests.py', import.meta.url)), process.argv[2]], { encoding: 'utf8' });
  process.stdout.write(cr.stdout.split(/\r?\n/).filter(l => / straddles |^failing realms/.test(l)).join('\n') + '\n');
  if (cr.status) process.stdout.write(cr.stderr);
}
