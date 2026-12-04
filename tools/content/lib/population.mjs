// The population of Aoaz (owner decision K116, 9 November 2026): where the living are, by region, realm and state.
//
//   readWrittenMap(modRoot)            -> the land states of a written map with their provinces (area, mean y, terrain, river pixels,
//                                         sea and lake shore, snow pixels) and their owners, read from history/states and map/
//   provinceCapacity(p, people, D, o)  -> the people one province can feed, in relative units (the density rule of the targets file)
//   realmCapacities(states, realms, D) -> realm tag -> { capacity, states: Map(state id -> capacity), vps: Map(state id -> [victory point values]), area, rowSum }
//   allocateRealms(design, realms, caps)  -> realm tag -> { total, basis }: the region totals shared over their realms
//   spreadStates(target, caps, design) -> state id -> manpower: a realm's total spread over its states (the spreading rule)
//
// Source of truth: tools/content/data/world/population_targets.json (design inputs, realm totals, spreading rule). The realm totals are
// fixed once the owner accepts them; the spreading is recomputed on every written map, because state ids renumber when the map is written.
// The rule is a pure function of the targets file and the map files, so the same inputs give the same numbers.
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
export const TARGETS_FILE = path.join(here, '../data/world/population_targets.json');
export const loadTargets = () => JSON.parse(readFileSync(TARGETS_FILE, 'utf8'));

function bmp(file) {
  const b = readFileSync(file);
  const off = b.readUInt32LE(10), w = b.readInt32LE(18), h = b.readInt32LE(22), bpp = b.readUInt16LE(28);
  return { b, off, w, h: Math.abs(h), bpp, bottomUp: h > 0, stride: Math.ceil((w * bpp) / 32) * 4 };
}

// The land states of the map in `modRoot`. Each province is { id, area, y, terrain, river, sea, lake, snow }: its pixel count, the mean row
// of its pixels (0 is the north edge), its definition.csv terrain, its pixels under a river (rivers.bmp indices 0 to 11: the source, joins and the river body; 254 and 255 are land and water), whether it touches
// a sea or a lake province, and its pixels of permanent snow (terrain.bmp indices in `snowIndices`).
export function readWrittenMap(modRoot, { snowIndices = [16, 19] } = {}) {
  const def = new Map(), colour = new Map();
  for (const line of readFileSync(path.join(modRoot, 'map/definition.csv'), 'latin1').split(/\r?\n/)) {
    const p = line.split(';');
    if (p.length < 7 || !Number(p[0])) continue;
    def.set(Number(p[0]), { type: p[4], terrain: p[6] });
    colour.set((Number(p[1]) << 16) | (Number(p[2]) << 8) | Number(p[3]), Number(p[0]));
  }
  const P = bmp(path.join(modRoot, 'map/provinces.bmp')), Rv = bmp(path.join(modRoot, 'map/rivers.bmp')), Tr = bmp(path.join(modRoot, 'map/terrain.bmp'));
  if (P.bpp !== 24 || Rv.bpp !== 8 || Tr.bpp !== 8 || Rv.w !== P.w || Tr.w !== P.w || Rv.h !== P.h || Tr.h !== P.h) throw new Error('population: provinces.bmp must be 24-bit and rivers.bmp and terrain.bmp 8-bit of the same size');
  const W = P.w, H = P.h, ids = new Int32Array(W * H);
  const rowOf = (img, y) => img.off + (img.bottomUp ? H - 1 - y : y) * img.stride;
  for (let y = 0; y < H; y++) {
    const o = rowOf(P, y);
    for (let x = 0; x < W; x++) { const i = o + x * 3; ids[y * W + x] = colour.get((P.b[i + 2] << 16) | (P.b[i + 1] << 8) | P.b[i]) ?? 0; }
  }
  const snow = new Set(snowIndices), info = new Map();
  for (let y = 0; y < H; y++) {
    const ro = rowOf(Rv, y), to = rowOf(Tr, y);
    for (let x = 0; x < W; x++) {
      const id = ids[y * W + x];
      if (!id || def.get(id)?.type !== 'land') continue;
      let v = info.get(id);
      if (!v) info.set(id, (v = { area: 0, sy: 0, river: 0, snow: 0, sea: false, lake: false }));
      v.area++; v.sy += y;
      if (Rv.b[ro + x] <= 11) v.river++;
      if (snow.has(Tr.b[to + x])) v.snow++;
      for (const [dx, dy] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) {
        const yy = y + dy;
        if (yy < 0 || yy >= H) continue;
        const n = ids[yy * W + ((x + dx + W) % W)];
        if (!n || n === id) continue;
        const t = def.get(n)?.type;
        if (t === 'lake') v.lake = true; else if (t === 'sea') v.sea = true;
      }
    }
  }
  const states = [];
  const dir = path.join(modRoot, 'history/states');
  for (const f of readdirSync(dir).filter(f => f.endsWith('.txt')).sort()) {
    const s = readFileSync(path.join(dir, f), 'latin1');
    const id = Number(s.match(/\bid\s*=\s*(\d+)/)?.[1]);
    if (!id) continue;
    const provinces = (s.match(/provinces\s*=\s*\{([^}]*)\}/)?.[1] ?? '').trim().split(/\s+/).map(Number).filter(Boolean).map(p => {
      const v = info.get(p) ?? { area: 0, sy: 0, river: 0, snow: 0, sea: false, lake: false };
      return { id: p, area: v.area, y: v.area ? v.sy / v.area : 0, terrain: def.get(p)?.terrain ?? 'unknown', river: v.river, sea: v.sea, lake: v.lake, snow: v.snow };
    });
    // its victory points (the map's towns and cities, the capital's 25 among them) and its category
    const vps = [...s.matchAll(/victory_points\s*=\s*\{\s*(\d+)\s+([\d.]+)\s*\}/g)].map(m => Number(m[2]));
    // its state-level buildings (the lines of history's buildings block that name a building, not a province)
    const buildings = {};
    const block = s.match(/\bbuildings\s*=\s*\{([\s\S]*?)\n\t\t\}/)?.[1] ?? '';
    for (const m of block.matchAll(/^\t\t\t([a-z_][a-z_0-9]*)\s*=\s*(\d+)\s*$/gm)) buildings[m[1]] = Number(m[2]);
    states.push({ id, file: f, owner: s.match(/\bowner\s*=\s*(\w+)/)?.[1] ?? null, manpower: Number(s.match(/\bmanpower\s*=\s*(\d+)/)?.[1] ?? 0), category: s.match(/state_category\s*=\s*(\w+)/)?.[1] ?? null, vps, buildings, provinces });
  }
  return states.sort((a, b) => a.id - b.id);
}

// The latitude factor: 0 at the north edge row `zero`, 1 from the row `full` southward, a power curve between, never under `floor`.
export const latitudeFactor = (y, L) => Math.max(L.floor, Math.pow(Math.min(1, Math.max(0, (y - L.zero) / (L.full - L.zero))), L.power));
export const peopleFactor = (people, D) => {
  const f = D.peoples.factor[people];
  if (f === undefined) throw new Error(`population: no people factor for ${people}`);
  return f;
};

// One province's capacity: area x terrain density (a highland people counts mountains and hills at its own density, a woodland people
// counts forest at its own) x river, lake-shore and sea-coast factors x latitude x the snow cut x the people's factor x the realm's climate.
export function provinceCapacity(p, people, D, { climate = 1 } = {}) {
  if (!p.area) return 0;
  const T = D.density.terrain;
  let d = T[p.terrain];
  if (d === undefined) throw new Error(`population: no density for terrain ${p.terrain}`);
  if (D.peoples.highland.includes(people) && D.peoples.highlandDensity[p.terrain] !== undefined) d = Math.max(d, D.peoples.highlandDensity[p.terrain]);
  if (D.peoples.woodland.includes(people) && p.terrain === 'forest') d = Math.max(d, D.peoples.woodlandForest);
  const R = D.density.river;
  let m = 1;
  if (p.river > 0) m *= R[p.terrain] ?? R.other;
  if (p.lake) m *= D.density.lakeShore; else if (p.sea) m *= D.density.seaCoast;
  const snowCut = 1 - D.density.snowCut * (p.snow / p.area);
  return p.area * d * m * latitudeFactor(p.y, D.density.latitude) * snowCut * peopleFactor(people, D) * climate;
}

// realms: [{ tag, people, region }]; states from readWrittenMap. The design is the targets file's `design`.
export function realmCapacities(states, realms, D) {
  const byTag = new Map(realms.map(r => [r.tag, r])), out = new Map();
  for (const s of states) {
    const r = byTag.get(s.owner);
    if (!r) continue;
    const climate = D.climate[r.tag]?.factor ?? 1;
    const c = s.provinces.reduce((a, p) => a + provinceCapacity(p, r.people, D, { climate }), 0);
    if (!out.has(r.tag)) out.set(r.tag, { capacity: 0, states: new Map(), vps: new Map(), area: 0, rowSum: 0 });
    const e = out.get(r.tag);
    e.capacity += c; e.states.set(s.id, c); e.vps.set(s.id, s.vps ?? []);
    for (const p of s.provinces) { e.area += p.area; e.rowSum += p.y * p.area; }
  }
  return out;
}

const roundTo = (v, step) => Math.round(v / step) * step;
// The rounding of a realm total: to 1,000 from 10,000 people, to 100 below.
export const roundRealm = v => (v >= 10000 ? roundTo(v, 1000) : roundTo(v, 100));

const median = xs => { const s = [...xs].sort((a, b) => a - b); return s.length ? (s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2) : 1; };

// Each region's total goes first to its realms of fixed number (`lore.total`) and fixed share (`lore.share` of the region), then the rest
// over its other realms by weight. A realm's weight is its capacity in the region's dossier units (capacity x k, k the median of dossier
// figure over capacity among the region's realms of men that have one, else among all that have one); a realm with a dossier figure (`design.dossier`, the regional dossiers'
// numbers) takes the geometric blend dossier^b x (k x capacity)^(1 - b), b = `design.blend.dossier`. So the map's land and latitude move every
// realm, and the dossiers' reading of each realm's land (dense lake towns, an empty high vale) is kept in part. A realm with no state on the
// map holds no one (basis `landless`).
export function allocateRealms(design, realms, caps) {
  const out = new Map(), b = design.blend?.dossier ?? 0;
  for (const [region, R] of Object.entries(design.regions)) {
    const members = realms.filter(r => r.region === region);
    let rest = R.total;
    const free = [];
    const F0 = design.realmFloor ?? { perState: 0, min: 0 };
    for (const r of members) {
      const lore = design.lore[r.tag];
      if (!caps.get(r.tag)?.states.size) { out.set(r.tag, { total: 0, basis: 'landless' }); continue; }
      // a realm held at the realm floor by the design (lore.floor: a beast host with no people of its own, the Bloody Forest)
      if (lore?.floor) { const t = Math.max(F0.min, F0.perState * caps.get(r.tag).states.size); out.set(r.tag, { total: t, basis: 'lore: the realm floor' }); rest -= t; continue; }
      if (lore?.total !== undefined) { out.set(r.tag, { total: lore.total, basis: 'lore' }); rest -= lore.total; }
      else if (lore?.share !== undefined) { const t = roundRealm(R.total * lore.share); out.set(r.tag, { total: t, basis: 'lore share' }); rest -= t; }
      else free.push(r);
    }
    if (rest < 0) throw new Error(`population: the fixed realms of ${region} hold more than its total`);
    const cap = r => caps.get(r.tag).capacity, dossier = r => design.dossier?.[r.tag];
    const known = free.filter(r => dossier(r) > 0 && cap(r) > 0), ofMen = known.filter(r => r.people === 'men');
    const k = median((ofMen.length ? ofMen : known).map(r => dossier(r) / cap(r)));
    // a region's southern boost (design.regions.<region>.south): the realms whose land lies on average at or south of `fromRow` weigh `factor` times more
    const south = R.south, rowOf = r => { const c = caps.get(r.tag); return c.area ? c.rowSum / c.area : 0; };
    const boost = r => (south && rowOf(r) >= south.fromRow ? south.factor : 1);
    const weight = r => boost(r) * (b > 0 && dossier(r) > 0 ? Math.pow(dossier(r), b) * Math.pow(k * cap(r), 1 - b) : k * cap(r));
    // the realm floor (design.realmFloor): a realm whose share falls under it takes the floor, and the others share what is left
    const F = design.realmFloor ?? { perState: 0, min: 0 };
    const floorOf = r => Math.max(F.min, F.perState * caps.get(r.tag).states.size);
    let pool = [...free];
    for (let changed = true; changed;) {
      changed = false;
      const sum = pool.reduce((a, r) => a + weight(r), 0);
      for (const r of pool) if ((sum ? (rest * weight(r)) / sum : 0) < floorOf(r)) { out.set(r.tag, { total: floorOf(r), basis: 'realm floor' }); rest -= floorOf(r); pool = pool.filter(x => x !== r); changed = true; break; }
    }
    const sum = pool.reduce((a, r) => a + weight(r), 0);
    for (const r of pool) out.set(r.tag, { total: roundRealm(sum ? (rest * weight(r)) / sum : 0), basis: (b > 0 && dossier(r) > 0 ? 'geography and dossier' : 'geography') + (boost(r) !== 1 ? ', southern' : '') });
    // the remainder of the rounding goes to the region's largest shared realm, so the region holds its total exactly
    const top = [...pool].sort((x, y) => out.get(y.tag).total - out.get(x.tag).total || (x.tag < y.tag ? -1 : 1))[0];
    if (top) out.get(top.tag).total += R.total - members.reduce((a, r) => a + (out.get(r.tag)?.total ?? 0), 0);
  }
  return out;
}

// A realm's total over its states (the spreading rule of the targets file).
// In a region of `spreading.zeroRegions`, the seat named in `spreading.seats` holds its stated number first, and a state whose share by
// capacity would be under `zeroBelow` people holds no one (manpower 0, marked).
// Elsewhere a realm reads as a settled country (`spreading.settlement`):
//   - every state holds at least `minState` (or the realm's total over its states, if that is less);
//   - of the rest, the rural part (1 - u, u the region's town share in `urbanShare`) follows the land's capacity, and the town part (u)
//     follows the state's victory points above `vpBase` (a point of `vpBase` or less is a market town, counted with the land), raised to
//     `vpPower`, the capital's weighed `capitalWeight` times, so a state with a city holds far more than a state of villages and market towns;
//   - the capital then holds at least `capitalLead` times the realm's next most populous state, the others giving up people in proportion.
// A realm with no victory point keeps the rural spread. Values round to 10; the remainder of the rounding goes to the capital (else the
// state of the highest capacity), so the states sum to the realm total exactly.
export function spreadStates(tag, total, region, cap, S, { capitalState = null } = {}) {
  const ids = [...cap.states.keys()].sort((a, b) => a - b);
  const out = new Map(ids.map(id => [id, 0]));
  if (!ids.length || total <= 0) return { manpower: out, zero: total <= 0 ? ids : [] };
  const zeroRegion = S.zeroRegions.includes(region);
  const hasCapital = capitalState !== null && out.has(capitalState);
  let rest = total;
  const seat = S.seats[tag];
  if (seat && hasCapital) { const v = Math.min(seat, rest); out.set(capitalState, v); rest -= v; }
  let pool = ids.filter(id => !(seat && id === capitalState));
  const capSum = list => list.reduce((a, id) => a + cap.states.get(id), 0);
  const zero = [];
  if (zeroRegion) {
    for (let changed = true; changed;) {
      changed = false;
      const sum = capSum(pool);
      const keep = pool.filter(id => (sum ? (rest * cap.states.get(id)) / sum : 0) >= S.zeroBelow);
      if (keep.length !== pool.length) { zero.push(...pool.filter(id => !keep.includes(id))); pool = keep; changed = true; }
    }
    if (!pool.length && rest > 0) { const best = [...zero].sort((a, b) => cap.states.get(b) - cap.states.get(a) || a - b)[0]; pool = [best]; zero.splice(zero.indexOf(best), 1); }
    // once the engine has refused a state of 0 (`zeroRefused`), the zero states hold `zeroFallback` each, taken from the rest
    if (S.zeroRefused && S.zeroFallback > 0) { for (const id of zero) out.set(id, S.zeroFallback); rest -= S.zeroFallback * zero.length; }
    const sum = capSum(pool);
    for (const id of pool) out.set(id, out.get(id) + roundTo(sum ? (rest * cap.states.get(id)) / sum : rest / pool.length, 10));
  } else {
    const floor = Math.min(S.minState, Math.floor(rest / pool.length / 10) * 10);
    rest -= floor * pool.length;
    // a realm of its own town share (settlement.urbanShareRealm, answer 133: Kingson and Mirolon keep the shares of the lands they left)
    const T = S.settlement, u = T.urbanShareRealm?.[tag] ?? T.urbanShare[region] ?? T.urbanShare.default;
    const town = id => (cap.vps?.get(id) ?? []).reduce((a, v) => a + Math.pow(Math.max(0, v - T.vpBase), T.vpPower), 0) * (id === capitalState ? T.capitalWeight : 1);
    const capTotal = capSum(pool), townTotal = pool.reduce((a, id) => a + town(id), 0);
    const ruralPart = townTotal ? 1 - u : 1;
    const share = new Map(pool.map(id => [id, ruralPart * (capTotal ? cap.states.get(id) / capTotal : 1 / pool.length) + (townTotal ? (u * town(id)) / townTotal : 0)]));
    // the capital's lead: the others scaled by k = 1 / (1 - c + lead x m), the capital set to lead x m x k (c, m: the capital's and the
    // next state's shares), so the shares still sum to 1
    if (hasCapital && pool.length > 1) {
      const c = share.get(capitalState), m = Math.max(...pool.filter(id => id !== capitalState).map(id => share.get(id)));
      if (c < T.capitalLead * m) {
        const k = 1 / (1 - c + T.capitalLead * m);
        for (const id of pool) share.set(id, id === capitalState ? T.capitalLead * m * k : share.get(id) * k);
      }
    }
    for (const id of pool) out.set(id, floor + roundTo(rest * share.get(id), 10));
  }
  const drift = total - [...out.values()].reduce((a, b) => a + b, 0);
  const top = hasCapital ? capitalState : [...pool].sort((a, b) => cap.states.get(b) - cap.states.get(a) || a - b)[0];
  if (top !== undefined) out.set(top, out.get(top) + drift);
  return { manpower: out, zero: zero.sort((a, b) => a - b) };
}

// The state categories that follow the people (`spreading.categories`): within each realm, the realm's own categories on the written map
// (so its count of each category, and its building slots, stay exactly as they are) go to its states by rank of people, the most
// populous state taking the highest category of `order`. Returns state id -> category.
export function assignCategories(states, manpower, C) {
  const rank = new Map(C.order.map((c, i) => [c, i])), out = new Map(), byRealm = new Map();
  for (const s of states) {
    if (!manpower.has(s.id)) continue;
    if (!byRealm.has(s.owner)) byRealm.set(s.owner, []);
    byRealm.get(s.owner).push(s);
  }
  for (const list of byRealm.values()) {
    const cats = list.map(s => s.category).sort((a, b) => (rank.get(b) ?? -1) - (rank.get(a) ?? -1));
    [...list].sort((a, b) => manpower.get(b.id) - manpower.get(a.id) || a.id - b.id).forEach((s, i) => out.set(s.id, cats[i]));
  }
  return out;
}

// The slot buildings that follow the categories (`spreading.categories`: `slots`, `sharedBuildings`, `coastalBuildings`). A state whose new
// category gives fewer building slots than its slot buildings use gives up the excess, the first of `sharedBuildings` first, and each
// building goes to a state of the same realm with a free slot: first the states that rose a category, then by people (`manpowerNew`); a
// building of `coastalBuildings` only to a state with a sea coast. Each realm keeps its building totals. Returns { buildings: Map(state id ->
// its full state-level buildings, for the states that changed), moved: [{ tag, building, from, to }], unplaced: [{ tag, building, from }] }
// (an unplaced building stays where it was).
export function moveSlotBuildings(states, categories, C) {
  const rank = new Map(C.order.map((c, i) => [c, i])), slots = c => C.slots[c] ?? 0;
  const used = b => C.sharedBuildings.reduce((a, k) => a + (b[k] ?? 0), 0);
  const coastal = s => s.provinces.some(p => p.sea);
  const out = new Map(), moved = [], unplaced = [], byRealm = new Map();
  for (const s of states) {
    if (!categories.has(s.id)) continue;
    if (!byRealm.has(s.owner)) byRealm.set(s.owner, []);
    byRealm.get(s.owner).push(s);
  }
  for (const [tag, list] of byRealm) {
    const b = new Map(list.map(s => [s.id, { ...(s.buildings ?? {}) }])), freight = [];
    for (const s of list) {
      const cur = b.get(s.id);
      let over = used(cur) - slots(categories.get(s.id));
      for (const k of C.sharedBuildings) while (over > 0 && (cur[k] ?? 0) > 0) { cur[k]--; if (!cur[k]) delete cur[k]; freight.push({ building: k, from: s.id }); over--; }
    }
    const rose = s => (rank.get(categories.get(s.id)) ?? 0) > (rank.get(s.category) ?? 0);
    const takers = [...list].sort((x, y) => Number(rose(y)) - Number(rose(x)) || (y.manpowerNew ?? 0) - (x.manpowerNew ?? 0) || x.id - y.id);
    for (const f of freight) {
      const to = takers.find(s => s.id !== f.from && used(b.get(s.id)) < slots(categories.get(s.id)) && (!C.coastalBuildings.includes(f.building) || coastal(s)));
      if (to) { const t = b.get(to.id); t[f.building] = (t[f.building] ?? 0) + 1; moved.push({ tag, building: f.building, from: f.from, to: to.id }); }
      else { const t = b.get(f.from); t[f.building] = (t[f.building] ?? 0) + 1; unplaced.push({ tag, building: f.building, from: f.from }); }
    }
    for (const s of list) {
      const now = b.get(s.id), was = s.buildings ?? {};
      if (!Object.keys({ ...now, ...was }).every(k => (now[k] ?? 0) === (was[k] ?? 0))) out.set(s.id, now);
    }
  }
  return { buildings: out, moved, unplaced };
}
