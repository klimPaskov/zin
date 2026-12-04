// Roster v2, tranche T1: who holds every state of today's map (docs/plans/roster_v2_build/plan.md, section 4 step 2; the lead's answer 3 of
// 22 November 2026). It reads the world bible's joined table (docs/world/roster/roster_v2.json) and the map in the mod, and writes
// tools/content/data/world/ownership_v2.json: every state's holder (a roster v2 realm key, or `wild`), keyed by id, name and centroid,
// so the table can be re-resolved by name and centroid after the relief rebuild renumbers the states.
//
// How each state gets its holder (owner K98 and K150: Aenor one body with its shore, no exclaves without a recorded reason):
//   1. by id: the chapters' tables that hand out single states (roster_v2.json stateIdsHandedOut), the lead's decisions on today's
//      unowned states (unownedTaken), and the changes a chapter's owner agreed (AGREED below);
//   2. every other realm grows at once from its seat, one state at a time, the cheapest step first: the distance to its seat, and more
//      for a state that comes from none of its sources (the today's realms its chapter names for it: the realm it continues, the rows of
//      today's realms that give it states, the first-pass holders of the West and Maelwen's Isles). A realm grows only by land, and only
//      into its own land or its sources' states; an island realm may also cross to the isles near its own. So every grown realm is one
//      body on land;
//   3. a realm still short takes a state along a chain of its neighbours, each giving the next a border state it can spare without being
//      cut in two, the last taking a free state beside it;
//   4. what no realm took is wild.
// A realm's seat: today's capital for a realm that continues a tag; else the state named as its seat; else the first place of the map
// (a site, river, range, lake, region or named cape) that the chapter's own words for the realm mention, seat first; else the free state
// of its sources farthest from the realms already placed. Everything is deterministic.
//
//   node tools/migrations/roster_v2_ownership.mjs            dry run: prints the summary and the problems, writes nothing
//   node tools/migrations/roster_v2_ownership.mjs --apply    writes ownership_v2.json (a second run changes nothing)
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const OUT = path.join(ROOT, 'tools/content/data/world/ownership_v2.json');
const ROSTER_V2 = path.join(ROOT, 'docs/world/roster/roster_v2.json');
const TAG_DRAFT = path.join(ROOT, 'docs/plans/roster_v2_build/new_tags_draft.json');
const OVERLAY = path.join(ROOT, 'tools/content/data/world/roster_v2_overlay.json');
// the shape stage (tools/migrations/roster_v2_compact_run.mjs, the lead's rulings of 22 November 2026): compact realms with borders on the
// land, written over the chapters' holders; agreedHolder keeps the chapters' holder each state had before it
const SHAPE = path.join(ROOT, 'tools/content/data/world/ownership_v2_shape.json');
// the owner's rulings on single states after the shape stage (the world build, from owner answer 238 on): each state's holder with the
// answer that gives it, and the seats of the realms they place; written over the shape stage's holder (rule: ruling)
const RULINGS = path.join(ROOT, 'tools/content/data/world/ownership_v2_rulings.json');
const readJson = f => JSON.parse(readFileSync(f, 'utf8'));
// The repository lives in a synced folder that may hold a file for a moment after it changes (errno -4094): try again for ten seconds.
function writeRetrying(file, text) {
  for (let i = 0; ; i++) {
    try { writeFileSync(file, text); return; } catch (e) { if (e.errno !== -4094 || i >= 20) throw e; Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 500); }
  }
}
const { loadMap, FRAME } = await import(pathToFileURL(path.join(ROOT, 'tools/content/lib/map_features.mjs')).href);

// The pools a chapter hands out under another row's name (the joined table's README, section 3): Olen's 27 mainland states are the Ember
// Lands' to give and the East's to take (east_lands.md:561, "Olen's mainland (27) | Selmoth 16, Ilkenis 5, wild 6").
// Luthuus and Hardfich are filed under the East today and handed out by the South (south_lands.md:196 and :204).
const POOL_ROWS = {
  OLE: { source: 'docs/world/regions/east_lands.md:561', rows: [['east_lands', 'Selmoth', 16], ['east_lands', 'Ilkenis', 5], ['east_lands', 'wild', 6]] },
  LUT: { source: 'docs/world/regions/south_lands.md:196', rows: [['south_lands', 'Ombarat', 4]] },
  HRD: { source: 'docs/world/regions/south_lands.md:204', rows: [['south_lands', 'Miaed', 1]] },
};
// Single states the joined table carries under a realm's old name: unowned_22.md gives 607 to "Skragdurg", the Magical Lands' realm the
// chapter renamed Skurmdurg (magical_lands.md:996, "Skurmdurg | 6 | MIH 614, 616, 737, 738, 739; unowned 607").
const ID_OVERRIDES = { 607: { key: 'skurmdurg', source: 'docs/world/regions/magical_lands.md:996' } };
// Changes to the chapters' id tables that the chapter's owner agreed, each with its source: state id -> { key, source }.
const SRC_W6 = 'worker 6, commit 160b7e81a (east_lands.md, south_lands.md, lands_of_the_sun.md)';
const SRC_W6B = 'worker 6, commit a583120fe (east_lands.md, south_lands.md)';
const AGREED = {
  ...Object.fromEntries([1474, 1080, 1081, 1461, 1549, 1560, 1553, 1647].map(id => [id, { key: 'saelia', source: SRC_W6 }])),
  ...Object.fromEntries([2040, 1823, 2041, 2042, 2073, 2099, 2123, 2138, 2331, 1750, 1822].map(id => [id, { key: 'wahatud', source: SRC_W6 }])),
  ...Object.fromEntries([2046, 1752, 1753, 1754, 2045, 2047, 2162].map(id => [id, { key: 'ombarat', source: SRC_W6B }])),
  ...Object.fromEntries([2363, 2362].map(id => [id, { key: 'tholmis', source: SRC_W6B }])),
  ...Object.fromEntries([1747, 2158].map(id => [id, { key: 'semmat', source: SRC_W6B }])),
  ...Object.fromEntries([1687, 1778].map(id => [id, { key: 'wild', source: SRC_W6B }])),
  ...Object.fromEntries([2227, 2228, 2229, 2265].map(id => [id, { key: 'yawadhat', source: SRC_W6 }])),
  ...Object.fromEntries([2126, 2231, 2322, 2333].map(id => [id, { key: 'shindor', source: SRC_W6 }])),
  ...Object.fromEntries([2125, 2230].map(id => [id, { key: 'ussat', source: SRC_W6 }])),
  ...Object.fromEntries([1405, 1402, 1409, 1410, 1527, 1546].map(id => [id, { key: 'hol', source: SRC_W6 }])),
  ...Object.fromEntries([1686, 1748, 1749].map(id => [id, { key: 'wild', source: SRC_W6 }])),
};
// Sizes a chapter's owner changed since roster_v2.json was built (the joined table is rebuilt from the chapters later).
const TARGETS = { shindor: { n: 4, source: SRC_W6 }, ussat: { n: 2, source: SRC_W6 }, hol: { n: 6, source: SRC_W6 }, semmat: { n: 2, source: SRC_W6B }, ostoroth: { n: 58, source: SRC_W6B } };
// Whole lands a chapter's owner handed out state by state after the contiguity pass (data/world/ownership_v2_agreed/*.json:
// { source, lands, seats, states: { id: realm key or wild } }): their states are fixed, and their realms' sizes are the files' counts.
const AGREED_DIR = path.join(ROOT, 'tools/content/data/world/ownership_v2_agreed');
const agreedFiles = existsSync(AGREED_DIR) ? readdirSync(AGREED_DIR).filter(f => f.endsWith('.json')).sort().map(f => ({ file: f, ...readJson(path.join(AGREED_DIR, f)) })) : [];
// a later file (by name) overrides an earlier one state by state, so the counts are taken after the merge
const agreedStates = new Map(); for (const a of agreedFiles) for (const [id, k] of Object.entries(a.states)) agreedStates.set(Number(id), k);
const agreedCount = new Map(); for (const k of agreedStates.values()) agreedCount.set(k, (agreedCount.get(k) ?? 0) + 1);
const agreedTargets = Object.assign({}, ...agreedFiles.map(a => a.targets ?? {}));
const agreedLands = new Set(agreedFiles.flatMap(a => a.lands ?? []));
const targetOf = r => (agreedLands.has(r.land) ? agreedCount.get(r.key) ?? 0 : agreedTargets[r.key] ?? TARGETS[r.key]?.n ?? r.states.target);
// Isles a mainland realm holds across the sea, each with its ruling: today's realm whose states they are -> the holder.
const ISLES = { ORH: { key: 'aenor', source: "owner K128 and the lead, 22 November 2026: Aenoro's isle is Aenor's crown land, the one isle Aenor holds" } };
// Land a realm holds across the sea by its chapter: Umbravel's Hushed Cape, the northernmost horn of the East, two states from Halqud's
// north (Woqood today) and two of the skerries beyond Fladev (Orato today) (umbravel.md:32, east_lands.md section 1.7).
const ACROSS = [
  { tag: 'WOQ', key: 'umbravel', n: 2, source: 'docs/world/regions/umbravel.md:32' },
  { tag: 'ORA', key: 'umbravel', n: 2, source: 'docs/world/regions/umbravel.md:32' },
];
// The lands whose chapters give second-pass sizes over first-pass holders instead of rows per today's realm.
const LAND_POOLS = { west_lands: 'west_lands', tritons_islands: 'maelwens_isles' };

// ------------------------------------------------------------------------------------------------ the map as a graph
export function stateGraph(zin = ROOT) {
  const map = loadMap(zin), W = FRAME.width, H = FRAME.height;
  const of = new Int32Array(W * H).fill(-1), n = new Map(), sy = new Map(), cs = new Map(), sn = new Map(), adj = new Map();
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const p = map.provinceAt(x, y), s = p == null ? undefined : map.provinceState.get(p);
    if (s === undefined) continue;
    of[y * W + x] = s;
    const a = x / W * 2 * Math.PI;
    n.set(s, (n.get(s) ?? 0) + 1); sy.set(s, (sy.get(s) ?? 0) + y); cs.set(s, (cs.get(s) ?? 0) + Math.cos(a)); sn.set(s, (sn.get(s) ?? 0) + Math.sin(a));
  }
  const link = (a, b) => { if (a === b || a < 0 || b < 0) return; (adj.get(a) ?? adj.set(a, new Set()).get(a)).add(b); (adj.get(b) ?? adj.set(b, new Set()).get(b)).add(a); };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const s = of[y * W + x]; if (s < 0) continue; link(s, of[y * W + (x + 1) % W]); if (y + 1 < H) link(s, of[(y + 1) * W + x]); }
  const states = new Map();
  for (const st of map.states) {
    const k = n.get(st.id) ?? 0;
    let ang = k ? Math.atan2(sn.get(st.id), cs.get(st.id)) : 0; if (ang < 0) ang += 2 * Math.PI;
    states.set(st.id, { id: st.id, name: st.name, owner: st.owner, x: k ? Math.round(ang / (2 * Math.PI) * W) : null, y: k ? Math.round(sy.get(st.id) / k) : null, adj: [...(adj.get(st.id) ?? [])].sort((a, b) => a - b) });
  }
  return { states, map };
}
// distance on the wrapping frame
const escapeRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const dist = (a, b) => { const dx = Math.abs(a.x - b.x), w = Math.min(dx, FRAME.width - dx); return Math.hypot(w, a.y - b.y); };

// ------------------------------------------------------------------------------------------------ labels of the joined table
export function resolver(v) {
  const on = v.realms.filter(r => r.onMap && r.kind !== 'unowned wilderness block');
  const byLand = new Map(on.map(r => [`${r.land}|${r.name}`.toLowerCase(), r]));
  const anyLand = new Map(); for (const r of on) if (!anyLand.has(r.name.toLowerCase())) anyLand.set(r.name.toLowerCase(), r);
  // a realm the owner named over its chapter's name (build.py OWNER_NAMES: answers 126, 250) is still named so in the chapters' tables
  for (const r of on) if (r.chapterName) {
    if (!byLand.has(`${r.land}|${r.chapterName}`.toLowerCase())) byLand.set(`${r.land}|${r.chapterName}`.toLowerCase(), r);
    if (!anyLand.has(r.chapterName.toLowerCase())) anyLand.set(r.chapterName.toLowerCase(), r);
  }
  return (land, label) => {
    if (/^\(?(wild|unowned)\)?/i.test(label)) return { wild: true };
    const el = /^elsewhere: (.+)$/i.exec(label);
    if (el && /^umbravel$/i.test(el[1].trim())) return { key: 'umbravel' };
    if (/^(elsewhere|to |the magical lands)/i.test(label)) return { defer: true };
    if (/^Umbravel\b/.test(label)) return { key: 'umbravel' };
    const tries = [label, label.replace(/\s*\(.*\)\s*$/, '')];
    for (const t of tries) { const r = byLand.get(`${land}|${t}`.toLowerCase()); if (r) return { key: r.key }; }
    for (const t of tries) { const r = anyLand.get(t.toLowerCase()); if (r) return { key: r.key }; }
    return { unknown: label };
  };
}

// ------------------------------------------------------------------------------------------------ the allocation
const LAND_OF_REGION = { tritons_islands: 'maelwens_isles', zols_mistake: 'umbravel' };
// An island realm (its seat on a landmass of at most this many states) may cross the sea to the isles near its own (owner K150: no
// exclave on land; the isles of an island realm are its own).
const ISLAND_MASS = 60, SEA_REACH = 260;
// The cost of taking a state that does not come from one of the realm's sources (today's realms the chapter names for it), in pixels.
const FOREIGN = 500;
// Lands whose state-id tables are this lane's own proposals (worker 4's second pass of the Cold, North and Dark Lands): their ids are
// preferences, not fixed, so the realms there are regrown as one body each, and the result is written back into those chapters.
const SOFT_LANDS = new Set(['cold_lands', 'north_lands', 'dark_lands']);
// States of a soft land that must stay with a realm by an owner's fact; the realm also prefers the shortest land path to them from its
// seat, so it stays one body.
const MUST = { 2519: { key: 'pertolor', via: [2521], source: "owner K56: Yeldenne's town and castle are named places in Pertolor's land; the road to them runs through Vaesdeon" } };
// Seats the contiguity pass moves (today's tag -> the state of its new seat), each recorded in its chapter: Omar's seat moves from
// Vaesdeon, which now joins Pertolor's vale to Yeldenne, to its other state Velkrawd (cold_lands.md, the contiguity pass).
const SEATS = { OMR: 1050 };

// A min-heap of [cost, tie, item].
class Heap {
  constructor() { this.a = []; }
  push(x) { const a = this.a; a.push(x); let i = a.length - 1; while (i) { const p = (i - 1) >> 1; if (Heap.lt(a[i], a[p])) { [a[i], a[p]] = [a[p], a[i]]; i = p; } else break; } }
  pop() { const a = this.a, top = a[0], last = a.pop(); if (a.length) { a[0] = last; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < a.length && Heap.lt(a[l], a[m])) m = l; if (r < a.length && Heap.lt(a[r], a[m])) m = r; if (m === i) break; [a[i], a[m]] = [a[m], a[i]]; i = m; } } return top; }
  get size() { return this.a.length; }
  static lt(x, y) { return x[0] < y[0] || (x[0] === y[0] && x[1] < y[1]); }
}

export function allocate({ v, graph, capitals: capitalsToday, gazetteer: placesOfMap, overlay }) {
  const capitals = new Map(capitalsToday); for (const [t, s] of Object.entries(SEATS)) capitals.set(t, s);
  const resolve = resolver(v), problems = [], notes = [];
  const realms = new Map(v.realms.filter(r => r.onMap && r.kind !== 'unowned wilderness block').map(r => [r.key, r]));
  const holder = new Map(), rule = new Map(), pref = new Map();
  // 1. by id: the chapters' tables and the lead's decisions on the unowned states
  for (const [id, arr] of Object.entries(v.stateIdsHandedOut)) {
    const rs = arr.map(([l, h]) => ({ ...resolve(l, h), l, h }));
    const pick = rs.find(r => r.key) ?? rs.find(r => r.wild) ?? rs.find(r => r.unknown) ?? rs[0];
    if (pick.unknown) { problems.push(`state ${id}: "${pick.h}" (${pick.l}) is no realm`); continue; }
    if (pick.defer) continue;
    if (pick.key && SOFT_LANDS.has(realms.get(pick.key)?.land)) { pref.set(Number(id), pick.key); continue; }
    holder.set(Number(id), pick.key ?? 'wild'); rule.set(Number(id), 'id');
  }
  for (const u of v.unownedTaken) {
    if (ID_OVERRIDES[u.state]) continue;
    const k = u.holder === 'wild' ? 'wild' : resolve('', u.holder).key;
    if (!k) { problems.push(`unowned state ${u.state}: "${u.holder}" is no realm`); continue; }
    holder.set(u.state, k); rule.set(u.state, 'id');
  }
  for (const [id, o] of Object.entries(ID_OVERRIDES)) { holder.set(Number(id), o.key); rule.set(Number(id), 'id'); }
  for (const [id, o] of Object.entries(AGREED)) { holder.set(Number(id), o.key); rule.set(Number(id), 'agreed'); }
  for (const [id, k] of agreedStates) { holder.set(id, k); rule.set(id, 'agreed'); pref.delete(id); }
  for (const s of graph.states.values()) if (ISLES[s.owner] && !holder.has(s.id)) { holder.set(s.id, ISLES[s.owner].key); rule.set(s.id, 'isle'); }
  for (const a of ACROSS) for (const s of [...graph.states.values()].filter(s => s.owner === a.tag && !holder.has(s.id) && s.y != null).sort((p, q) => p.y - q.y || p.id - q.id).slice(0, a.n)) { holder.set(s.id, a.key); rule.set(s.id, 'isle'); }
  // a state an owner's fact gives a realm, with the land path to it from the realm's capital today (never through another realm's
  // capital), so the realm stays one body
  const regionOfTag0 = new Map(v.todayRoster.map(t => [t.tag, LAND_OF_REGION[t.region] ?? t.region]));
  for (const [id, m] of Object.entries(MUST)) {
    const otherCapitals = new Set([...capitals.values()].filter(s => !(m.via ?? []).includes(s)));
    const r = realms.get(m.key), from = r?.today && r.today !== 'new' ? capitals.get(r.today.tag) : null;
    if (from == null) { problems.push(`${m.key}: no capital to reach state ${id} from (${m.source})`); continue; }
    const prevS = new Map([[from, null]]), q = [from];
    while (q.length) { const s = q.shift(); if (s === Number(id)) break; for (const x of graph.states.get(s).adj) if (!prevS.has(x) && !(otherCapitals.has(x) && x !== Number(id)) && regionOfTag0.get(graph.states.get(x).owner) === r.land && !(holder.has(x) && holder.get(x) !== m.key)) { prevS.set(x, s); q.push(x); } }
    if (!prevS.has(Number(id))) { problems.push(`${r.name} cannot reach state ${id} by land (${m.source})`); continue; }
    for (let s = Number(id); s != null; s = prevS.get(s)) { holder.set(s, m.key); rule.set(s, 'must'); pref.delete(s); }
  }
  // the land of each state (its holder's land today) and the sources of each realm
  const regionOfTag = new Map(v.todayRoster.map(t => [t.tag, LAND_OF_REGION[t.region] ?? t.region]));
  const landOf = s => regionOfTag.get(graph.states.get(s).owner) ?? null;
  const sources = new Map([...realms.keys()].map(k => [k, new Set()]));
  for (const r of realms.values()) if (r.today && r.today !== 'new') sources.get(r.key).add(r.today.tag);
  for (const t of v.todayRoster) for (const [l, h] of POOL_ROWS[t.tag]?.rows ?? t.handedOutByCount) { const r = resolve(l, h); if (r.key) sources.get(r.key)?.add(t.tag); }
  for (const [name, tags] of Object.entries(overlay?.sources ?? {})) { const r = [...realms.values()].find(x => x.name === name && ['west_lands', 'maelwens_isles'].includes(x.land)); if (r) for (const t of tags) sources.get(r.key).add(t); }
  const eligible = (k, s) => !holder.has(s) && (landOf(s) === realms.get(k).land || sources.get(k).has(graph.states.get(s).owner));
  // quotas
  const fixedOf = new Map(); for (const [id, k] of holder) (fixedOf.get(k) ?? fixedOf.set(k, []).get(k)).push(id);
  const quota = new Map([...realms.values()].map(r => [r.key, targetOf(r) - (fixedOf.get(r.key)?.length ?? 0)]));
  for (const [k, q] of quota) if (q < 0) problems.push(`${realms.get(k).name}: ${-q} states more by id than its size`);
  // landmasses, and the isles an island realm may reach
  const mass = new Map(); let mi = 0;
  for (const id of graph.states.keys()) { if (mass.has(id)) continue; mi++; const q = [id]; mass.set(id, mi); while (q.length) { const s = q.pop(); for (const a of graph.states.get(s).adj) if (!mass.has(a)) { mass.set(a, mi); q.push(a); } } }
  const massSize = new Map(); for (const m of mass.values()) massSize.set(m, (massSize.get(m) ?? 0) + 1);
  const small = s => massSize.get(mass.get(s)) <= ISLAND_MASS;
  const smallStates = [...graph.states.values()].filter(s => s.x != null && small(s.id));
  const seaNear = new Map();
  for (const s of smallStates) seaNear.set(s.id, smallStates.filter(t => mass.get(t.id) !== mass.get(s.id) && dist(s, t) < SEA_REACH).map(t => t.id));
  const island = new Map();
  // seeds
  const mine = new Map([...realms.keys()].map(k => [k, new Set()]));
  const stateByName = new Map(); for (const s of graph.states.values()) { const n = (s.name ?? '').toLowerCase(); (stateByName.get(n) ?? stateByName.set(n, []).get(n)).push(s.id); }
  const seatOf = r => (r.seat ?? '').replace(/\s*\(.*$/, '').split(/[;,]/)[0].trim();
  const placeText = new Map((overlay?.realms ?? []).map(r => [r.name, r.placeText ?? '']));
  const gazetteer = [...placesOfMap];
  const addPlace = (name, s) => { if (!name || s == null || graph.states.get(s)?.x == null) return; const n = name.replace(/^the /i, '').toLowerCase(); if (n.length < 3) return; gazetteer.push({ name, kind: 'realm', x: graph.states.get(s).x, y: graph.states.get(s).y, re: new RegExp(`\\b${escapeRe(n)}\\b`) }); };
  for (const r of realms.values()) if (r.today && r.today !== 'new') { addPlace(r.name, capitals.get(r.today.tag)); addPlace(r.today.name, capitals.get(r.today.tag)); }
  gazetteer.sort((a, b) => b.name.length - a.name.length || (a.name < b.name ? -1 : 1));
  const seeds = new Map(), centre = new Map();
  const bestNear = (k, pt) => { let best = null, bc = Infinity; for (const s of graph.states.values()) { if (s.x == null || !eligible(k, s.id)) continue; const c = dist(s, pt) + (sources.get(k).has(s.owner) ? 0 : FOREIGN); if (c < bc || (c === bc && s.id < best)) { best = s.id; bc = c; } } return best; };
  // realms that continue a tag take their seats first, so a new realm placed by a name in its chapter never lands on an older capital
  const continues = r => (r.today && r.today !== 'new' ? 0 : 1);
  const order = [...realms.values()].sort((a, b) => continues(a) - continues(b) || (a.key < b.key ? -1 : 1));
  for (const r of order) {
    for (const id of fixedOf.get(r.key) ?? []) mine.get(r.key).add(id);
    // an isle held across the sea never seeds the growth
    const fixed = (fixedOf.get(r.key) ?? []).filter(id => rule.get(id) !== 'isle');
    if (fixed.length) {
      // the largest connected piece of its fixed states is its body; the others are the chapter's exclaves
      const set = new Set(fixed), seen = new Set(), pieces = [];
      for (const id of fixed) { if (seen.has(id)) continue; const part = []; const q = [id]; seen.add(id); while (q.length) { const s = q.pop(); part.push(s); for (const a of graph.states.get(s).adj) if (set.has(a) && !seen.has(a)) { seen.add(a); q.push(a); } } pieces.push(part); }
      pieces.sort((a, b) => b.length - a.length || a[0] - b[0]);
      const body = pieces[0].map(id => graph.states.get(id));
      centre.set(r.key, { x: body[0].x, y: Math.round(body.reduce((t, s) => t + s.y, 0) / body.length) });
      // a realm that continues a tag keeps its capital of today beside its states given by id, and grows from both (unless a chapter
      // moved the seat or gave the state to another realm)
      const capT = r.today && r.today !== 'new' ? capitals.get(r.today.tag) : null;
      if (capT != null && quota.get(r.key) > 0 && !holder.has(capT) && eligible(r.key, capT) && !pieces[0].includes(capT)) {
        holder.set(capT, r.key); rule.set(capT, 'seat'); mine.get(r.key).add(capT); quota.set(r.key, quota.get(r.key) - 1);
        centre.set(r.key, graph.states.get(capT));
        seeds.set(r.key, { body: [...pieces[0], capT], how: "its states given by id and today's capital" });
        continue;
      }
      seeds.set(r.key, { body: pieces[0], how: 'its states given by id' });
      continue;
    }
    if (quota.get(r.key) <= 0) continue;
    const cap = r.today && r.today !== 'new' ? capitals.get(r.today.tag) : null;
    let seed = null, how = null;
    // a realm of a soft land starts from the most central of the states its chapter lists for it
    const prefs = [...pref].filter(([, k]) => k === r.key).map(([id]) => id).filter(id => eligible(r.key, id));
    if (prefs.length) { const ps = new Set(prefs); seed = prefs.sort((a, b) => graph.states.get(b).adj.filter(x => ps.has(x)).length - graph.states.get(a).adj.filter(x => ps.has(x)).length || a - b)[0]; how = 'the most central of the states its chapter lists'; if (cap != null && ps.has(cap)) { seed = cap; how = "today's capital, among the states its chapter lists"; } }
    if (seed == null && cap != null && eligible(r.key, cap)) { seed = cap; how = "today's capital"; }
    if (seed == null) { const id = (stateByName.get(seatOf(r).toLowerCase()) ?? []).find(id => eligible(r.key, id)); if (id != null) { seed = id; how = `the state named ${seatOf(r)}`; } }
    if (seed == null) {
      // the chapter's own placement words: the first name of the map the chapter mentions for the realm, seat first
      const text = `${seatOf(r)} ${placeText.get(r.name) ?? ''}`.toLowerCase();
      let hit = null;
      for (const g of gazetteer) { const i = g.re.exec(text)?.index ?? -1; if (i >= 0 && (hit === null || i < hit.i || (i === hit.i && g.name.length > hit.g.name.length))) hit = { i, g }; }
      if (hit) { const id = bestNear(r.key, hit.g); if (id != null) { seed = id; how = `near ${hit.g.name} (${hit.g.kind}), named in the chapter`; } }
    }
    if (seed != null) { seeds.set(r.key, { state: seed, how }); holder.set(seed, r.key); rule.set(seed, 'grown'); mine.get(r.key).add(seed); centre.set(r.key, graph.states.get(seed)); quota.set(r.key, quota.get(r.key) - 1); }
  }
  // realms with no seed yet: the eligible state of their sources farthest from every placed realm
  for (const r of order) {
    if (seeds.has(r.key) || quota.get(r.key) <= 0) continue;
    const placed = [...centre.values()];
    let best = null, bd = -1;
    for (const s of graph.states.values()) { if (s.x == null || !eligible(r.key, s.id)) continue; const d = Math.min(...placed.map(p => dist(s, p))) - (sources.get(r.key).has(s.owner) ? 0 : FOREIGN); if (d > bd || (d === bd && s.id < best)) { best = s.id; bd = d; } }
    if (best == null) { problems.push(`${r.name}: no state it may hold is free`); continue; }
    seeds.set(r.key, { state: best, how: 'no place named in the chapter matches the map: the free state of its sources farthest from the others' });
    holder.set(best, r.key); rule.set(best, 'grown'); mine.get(r.key).add(best); centre.set(r.key, graph.states.get(best)); quota.set(r.key, quota.get(r.key) - 1);
  }
  for (const r of order) { const c = centre.get(r.key); if (c) island.set(r.key, [...mine.get(r.key)].some(id => small(id))); }
  const neighbours = (k, s) => island.get(k) ? [...graph.states.get(s).adj, ...(seaNear.get(s) ?? [])] : graph.states.get(s).adj;
  // a state a realm may add: one beside its states by land, or (an island realm) the first of an isle it holds nothing on yet
  const attachable = (k, s, without = null) => graph.states.get(s).adj.some(a => a !== without && mine.get(k)?.has(a)) || (island.get(k) && ![...mine.get(k)].some(x => x !== without && mass.get(x) === mass.get(s)));
  // the body a realm grows from: its seed, or the largest piece of its states given by id
  const body = new Map(); for (const [k, s] of seeds) body.set(k, new Set(s.body ?? [s.state]));
  // 2. growth: every realm at once, the cheapest step first (distance to its seat, more for a state from no source of its own)
  const heap = new Heap(); let tie = 0;
  const cost = (k, s) => dist(graph.states.get(s), centre.get(k)) + (MUST[s] && MUST[s].key !== k ? 10 * FOREIGN : 0) + (pref.has(s) ? (pref.get(s) === k ? 0 : FOREIGN) : sources.get(k).has(graph.states.get(s).owner) ? 0 : FOREIGN);
  const pushFrontier = (k, from) => { for (const a of neighbours(k, from)) if (eligible(k, a)) heap.push([cost(k, a), tie++, [k, a]]); };
  for (const [k, b] of body) for (const s of b) pushFrontier(k, s);
  while (heap.size) {
    const [, , [k, s]] = heap.pop();
    if (holder.has(s) || quota.get(k) <= 0 || !eligible(k, s) || !attachable(k, s)) continue;
    holder.set(s, k); rule.set(s, 'grown'); body.get(k).add(s); mine.get(k).add(s); quota.set(k, quota.get(k) - 1);
    pushFrontier(k, s);
  }
  // 3. a realm still short takes a state along a chain of its neighbours: each gives the next one a state on their border it can spare
  // without being cut in two, and the last takes a free state beside it
  const connectedWithout = (k, s) => { const b = body.get(k); if (b.size <= 1) return false; const start = [...b].find(x => x !== s); const seen = new Set([start, s]); const q = [start]; let n = 1; while (q.length) { const x = q.pop(); for (const a of neighbours(k, x)) if (b.has(a) && !seen.has(a)) { seen.add(a); n++; q.push(a); } } return n === b.size - 1; };
  const isSeed = (k, s) => seeds.get(k)?.state === s || ['id', 'agreed', 'isle', 'must', 'seat'].includes(rule.get(s));
  for (let guard = 0; guard < 5000; guard++) {
    const short = order.find(r => body.has(r.key) && quota.get(r.key) > 0);
    if (!short) break;
    const land = short.land, prev = new Map([[short.key, null]]), queue = [short.key];
    let found = null;
    while (queue.length && !found) {
      const a = queue.shift();
      for (const s of body.get(a)) { if (s === prev.get(a)?.state) continue; for (const f of neighbours(a, s)) if (eligible(a, f) && attachable(a, f, prev.get(a)?.state)) { found = { realm: a, free: f }; break; } if (found) break; }
      if (found) break;
      // a realm that gives a state to the one before it in the chain must take its new state beside the rest of its body
      const giving = prev.get(a)?.state;
      for (const s of [...body.get(a)].sort((x, y) => x - y)) for (const b of (s === giving ? [] : neighbours(a, s))) {
        const kb = holder.get(b);
        if (!kb || kb === 'wild' || prev.has(kb) || !body.has(kb) || realms.get(kb)?.land !== land || isSeed(kb, b) || !body.get(kb).has(b)) continue;
        if (!(landOf(b) === realms.get(a).land || sources.get(a).has(graph.states.get(b).owner))) continue;
        if (!connectedWithout(kb, b) || !attachable(a, b, giving)) continue;
        prev.set(kb, { to: a, state: b }); queue.push(kb);
      }
    }
    if (!found) { problems.push(`${short.name}: ${quota.get(short.key)} states short; no chain of its neighbours reaches free land`); quota.set(short.key, 0); continue; }
    // the last realm of the chain takes the free state; each realm gives its link state to the one before it
    let k = found.realm, take = found.free;
    for (;;) {
      if (holder.has(take)) { const from = holder.get(take); body.get(from).delete(take); mine.get(from).delete(take); }
      holder.set(take, k); rule.set(take, 'grown'); body.get(k).add(take); mine.get(k).add(take);
      const link = prev.get(k);
      if (!link) break;
      take = link.state; k = link.to;
    }
    quota.set(short.key, quota.get(short.key) - 1);
  }
  // 3b. in a soft land a state no realm could reach by a chain goes to the realm of that land it borders most, else it is wild; the
  // realm's size then differs from its chapter's, and the chapter is rewritten from this table
  const resized = [];
  for (const s of [...graph.states.values()].sort((a, b) => a.id - b.id)) {
    if (holder.has(s.id) || !pref.has(s.id)) continue;
    const land = realms.get(pref.get(s.id)).land;
    const border = {}; for (const a of s.adj) { const k = holder.get(a); if (k && k !== 'wild' && realms.get(k)?.land === land) border[k] = (border[k] ?? 0) + 1; }
    let k = Object.entries(border).sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1))[0]?.[0];
    if (!k) continue;
    holder.set(s.id, k); rule.set(s.id, 'grown'); body.get(k)?.add(s.id); resized.push({ state: s.id, name: s.name, to: k, listedFor: pref.get(s.id) });
  }
  // 4. what no realm took is wild
  for (const s of graph.states.keys()) if (!holder.has(s)) { holder.set(s, 'wild'); rule.set(s, 'wild'); }
  // the wild land against the chapters, land by land
  const wildWant = new Map(), wildGot = new Map();
  for (const t of v.todayRoster) for (const [l, h, n] of POOL_ROWS[t.tag]?.rows ?? t.handedOutByCount) if (resolve(l, h).wild) wildWant.set(LAND_OF_REGION[t.region] ?? t.region, (wildWant.get(LAND_OF_REGION[t.region] ?? t.region) ?? 0) + n);
  for (const [s, k] of holder) if (k === 'wild' && rule.get(s) !== 'id') { const l = landOf(s); wildGot.set(l, (wildGot.get(l) ?? 0) + 1); }
  for (const l of new Set([...wildWant.keys(), ...wildGot.keys()])) if ((wildWant.get(l) ?? 0) !== (wildGot.get(l) ?? 0)) notes.push(`${l}: ${wildGot.get(l) ?? 0} states left wild outside the id tables, the count rows ask for ${wildWant.get(l) ?? 0}`);
  return { holder, rule, problems, notes, seeds, island, resized, soft: SOFT_LANDS };
}

// Every realm in more than one piece: each piece, and whether it lies on the realm's main landmass (an exclave on land) or across the sea.
export function bodies(holder, graph) {
  const mass = new Map(); let mi = 0;
  for (const id of graph.states.keys()) { if (mass.has(id)) continue; mi++; const q = [id]; mass.set(id, mi); while (q.length) { const s = q.pop(); for (const a of graph.states.get(s).adj) if (!mass.has(a)) { mass.set(a, mi); q.push(a); } } }
  const out = new Map();
  for (const [id, k] of holder) (out.get(k) ?? out.set(k, []).get(k)).push(id);
  const res = [];
  for (const [k, ids] of out) {
    if (k === 'wild') continue;
    const set = new Set(ids), seen = new Set(), pieces = [];
    for (const id of ids.sort((a, b) => a - b)) { if (seen.has(id)) continue; const part = []; const q = [id]; seen.add(id); while (q.length) { const s = q.pop(); part.push(s); for (const a of graph.states.get(s).adj) if (set.has(a) && !seen.has(a)) { seen.add(a); q.push(a); } } pieces.push(part.sort((a, b) => a - b)); }
    if (pieces.length < 2) continue;
    pieces.sort((a, b) => b.length - a.length || a[0] - b[0]);
    const main = mass.get(pieces[0][0]);
    res.push({ key: k, parts: pieces.length, states: ids.length, landExclaves: pieces.slice(1).filter(p => mass.get(p[0]) === main).map(p => p), seaPieces: pieces.slice(1).filter(p => mass.get(p[0]) !== main).map(p => p) });
  }
  return res.sort((a, b) => b.landExclaves.length - a.landExclaves.length || (a.key < b.key ? -1 : 1));
}

// The named places of the map, with their points on the 5,120 x 2,560 frame: sites, places, lands, regions, lakes, ranges, rivers,
// passes and volcanoes of the geography that wrote the map, and the names of the import (capes, bays). A name matches a chapter's text
// as a whole word, with or without a leading "the".
export function loadGazetteer() {
  const geo = readJson(path.join(ROOT, 'tools/content/data/geography/import/aoaz.geography.json'));
  const names = readJson(path.join(ROOT, 'tools/content/data/geography/import/aoaz.names.json')).names;
  const out = [];
  const pt = ([x, y]) => ({ x: Math.round(x * FRAME.width), y: Math.round(y * FRAME.height) });
  const centroidOf = polys => { const ps = polys.flat(); return pt([ps.reduce((s, p) => s + p[0], 0) / ps.length, ps.reduce((s, p) => s + p[1], 0) / ps.length]); };
  const add = (name, kind, p) => { if (!name || !p) return; const n = name.replace(/^the /i, '').toLowerCase(); if (n.length < 3) return; out.push({ name, kind, ...p, re: new RegExp(`\\b${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`) }); };
  for (const k of ['sites', 'places', 'volcanoes']) for (const f of geo[k] ?? []) add(f.name, k.replace(/s$/, ''), f.at ? pt(f.at) : null);
  for (const k of ['lands', 'regions', 'lakes']) for (const f of geo[k] ?? []) if (f.polygons?.length) add(f.name, k.replace(/s$/, ''), centroidOf(f.polygons));
  for (const k of ['ranges', 'rivers', 'roads']) for (const f of geo[k] ?? []) if (f.path?.length) add(f.name, k.replace(/s$/, ''), pt(f.path[Math.floor(f.path.length / 2)]));
  for (const f of geo.passes ?? []) if (f.position) add(f.name, 'pass', pt(f.position));
  for (const f of names) if (f.at) { add(f.name, f.array ?? 'name', pt(f.at)); if (f.formerLabel) add(f.formerLabel, f.array ?? 'name', pt(f.at)); }
  // the broad lands of the map (a whole continent) place nothing
  return out.filter(g => !/^(land_|sea_)/.test(g.name) && !/mainland|continent/i.test(g.name)).sort((a, b) => b.name.length - a.name.length || (a.name < b.name ? -1 : 1));
}

export function build() {
  const v = readJson(ROSTER_V2), graph = stateGraph(), assignment = readJson(path.join(ROOT, 'tools/content/data/world/state_assignment.json'));
  const capitals = new Map(assignment.capitals.map(c => [c.tag, c.state]));
  const overlay = existsSync(OVERLAY) ? readJson(OVERLAY) : null;
  const { holder, rule, problems, notes, seeds, island, resized, soft } = allocate({ v, graph, capitals, gazetteer: loadGazetteer(), overlay });
  const realms = new Map(v.realms.filter(r => r.onMap).map(r => [r.key, r]));
  const draft = existsSync(TAG_DRAFT) ? new Map(readJson(TAG_DRAFT).tags.map(t => [t.key, t.tag])) : new Map();
  const tagOf = k => k === 'wild' ? null : (realms.get(k)?.today && realms.get(k).today !== 'new' ? realms.get(k).today.tag : draft.get(k) ?? null);
  const shape = existsSync(SHAPE) ? new Map(readJson(SHAPE).holder) : null;
  const rulings = existsSync(RULINGS) ? readJson(RULINGS) : { states: [], seats: {} };
  const ruled = new Map(rulings.states.map(r => [r.id, r]));
  for (const r of rulings.states) if (!graph.states.has(r.id)) problems.push(`ruling: state ${r.id} is not on the map`);
  for (const r of rulings.states) if (r.holder !== 'wild' && !realms.has(r.holder)) problems.push(`ruling: state ${r.id} goes to ${r.holder}, which is not a realm on the map in roster_v2.json`);
  const states = [...graph.states.values()].map(s => {
    const agreed = holder.get(s.id) ?? null, shaped = shape?.get(s.id) ?? agreed, held = ruled.get(s.id)?.holder ?? shaped;
    const why = ruled.has(s.id) ? 'ruling' : shaped !== agreed ? 'shape' : rule.get(s.id) ?? null;
    return { id: s.id, name: s.name, centroid: [s.x, s.y], today: s.owner, holder: held, tag: tagOf(held), rule: why, ...(shape ? { agreedHolder: agreed } : {}), ...(ruled.has(s.id) ? { ruling: ruled.get(s.id).answer, ruledOver: shaped } : {}) };
  });
  for (const [k, st] of Object.entries(rulings.seats ?? {})) seeds.set(k, { state: st, how: `the owner's ruling (${RULINGS.slice(ROOT.length + 1).replace(/\\/g, '/')})` });
  for (const s of states) if (!s.holder) problems.push(`state ${s.id} (${s.name}) has no holder`);
  const counts = {}; for (const s of states) counts[s.holder] = (counts[s.holder] ?? 0) + 1;
  const sizeChanges = [];
  for (const [k, r] of realms) if (r.kind !== 'unowned wilderness block' && (counts[k] ?? 0) !== targetOf(r)) (soft.has(r.land) ? sizeChanges : problems).push(`${r.name} (${r.land}): ${counts[k] ?? 0} states, the table says ${targetOf(r)}`);
  const split = bodies(holder, graph);
  const doc = {
    schema: 2,
    owner: 'tools/migrations/roster_v2_ownership.mjs; regenerate with --apply, never by hand',
    note: 'Who holds every state of today\'s map under roster v2 (docs/plans/roster_v2_build/plan.md, section 4 step 2), keyed by id, name and centroid (pixels on the 5,120 x 2,560 frame) so it can be re-resolved after the relief rebuild renumbers the states. holder is a roster_v2.json realm key or wild; tag is the realm\'s tag (continued realms keep theirs; new realms take the draft tags of new_tags_draft.json). rule: id (a chapter table by state id), agreed (a change a chapter\'s owner agreed, AGREED in the script), grown (the allocator: every realm one body on land, grown from its seat), wild (left wild), shape (the shape stage moved it: ownership_v2_shape.json; agreedHolder is the chapters\' holder before it), ruling (the owner\'s ruling on that state, ownership_v2_rulings.json; ruling is the answer number, ruledOver the holder the state had before it).',
    source: { rosterV2: 'docs/world/roster/roster_v2.json', overlay: 'tools/content/data/world/roster_v2_overlay.json', map: 'history/states, map/provinces.bmp, map/definition.csv' },
    counts: { states: states.length, wild: counts.wild ?? 0, holders: Object.keys(counts).filter(k => k !== 'wild').length, byRule: Object.fromEntries(['id', 'agreed', 'isle', 'must', 'seat', 'grown', 'wild', 'shape', 'ruling'].map(r => [r, states.filter(s => s.rule === r).length])), splitRealms: split.length, realmsWithLandExclaves: split.filter(x => x.landExclaves.length).length },
    problems, notes, sizeChanges, resized,
    seats: Object.fromEntries([...seeds].sort((a, b) => (a[0] < b[0] ? -1 : 1)).map(([k, s]) => [k, { state: s.state ?? null, how: s.how, island: island.get(k) ?? false }])),
    multipleBodies: split,
    states,
  };
  return doc;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const doc = build();
  console.log(JSON.stringify(doc.counts));
  console.log(`problems ${doc.problems.length}`); for (const p of doc.problems.slice(0, 60)) console.log('  ' + p);
  console.log(`notes ${doc.notes.length}`); for (const p of doc.notes) console.log('  ' + p);
  if (process.argv.includes('--apply')) { writeRetrying(OUT, JSON.stringify(doc, null, 1) + '\n'); console.log(`wrote ${path.relative(ROOT, OUT)}`); }
}
