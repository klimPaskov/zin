// Roster v2, pass 13 (the owner's answer 116 of 22 November 2026): the options of the compact run (roster_v2_compact_run.mjs), built from
// pass 12's pins and the pass 13 realm list (docs/plans/roster_v2_build/pass13_realms.md, section 3). Deterministic.
//   node tools/migrations/roster_v2_pass13_options.mjs OUT.json
// What it does:
//   - keeps pass 12's pins outside the East Lands, except Konori's states beyond the Wall and the states the list gives to other realms;
//   - pins the list's states: Zol's march (umbravel), Teste's vale, the Bloody Forest's five, the Wall realms, Safeton's eight, Zelona, Tazon;
//   - gives Wardon's and Sevaron's states back to Aenor at the start (they are released later, section 4);
//   - regrows the East Lands from seats (the new realms' and the moved ones') to the sizes below, everything else from its chapters' holders.
import { readFileSync, writeFileSync } from 'node:fs';

const P12 = JSON.parse(readFileSync('docs/plans/roster_v2_build/compact_options.json', 'utf8'));
const own = JSON.parse(readFileSync('tools/content/data/world/ownership_v2.json', 'utf8'));
const v = JSON.parse(readFileSync('docs/world/roster/roster_v2.json', 'utf8'));
const land = new Map(v.realms.map(r => [r.key, r.land]));

// the new realms and their lands (east of the Wall is the Magical Lands: answer 116 and the Kingson ruling)
const realms = {
  gromost: 'magical_lands', kennhrim: 'magical_lands', glimrik: 'magical_lands', zikkrit: 'magical_lands', the_mukrom_galleries: 'magical_lands',
  zelona: 'middle_lands', tazon: 'middle_lands',
  haltuum: 'east_lands', ushsheek: 'east_lands', chaelis: 'east_lands', semerek: 'east_lands', velmeth: 'east_lands', naambiir: 'east_lands',
  kalenis: 'east_lands', lethporia: 'east_lands',
};
for (const [k, l] of Object.entries(realms)) land.set(k, l);

// the list's states (section 3.1 to 3.3)
const list = {
  // Zol's march (owner answer 150: "All zol's territory must be connected"): only the low north beyond the Wall, one piece; the Teste coast
  // pieces (212, 233, 234, and Zol's 247 with them) and Kurst (289) lay apart from it on the mainland and go back to their neighbours
  umbravel: [438, 414, 238, 242, 243],
  teste: [240, 235],
  bloody_forest: [364, 366, 373, 454, 2547],
  gromost: [244, 245, 246, 411, 460],
  glimrik: [415, 417, 416, 532],
  the_mukrom_galleries: [2556, 2557, 2558, 534],
  safeton: [1592, 1593, 1594, 1595, 1596, 1597, 1598, 1599],
  zelona: [1705, 1589, 1384, 1382],
  tazon: [1708, 1267],
  // Halqud's land is cut by a range: Haltuum is the skerry tip facing the Hushed Cape, Halqud the rest north of the range, Ushsheek the
  // valleys south of it (section 3.4)
  haltuum: [248, 249, 250, 251, 254, 314],
  halqud: [252, 253, 255, 256, 257, 258, 259, 260, 261, 335, 336, 343, 344, 345, 374, 401],
  // Ushsheek pinned straight (the lead's ruling for pass 13c): the valleys under the range, with Naamis's bulge (487); its hook onto the
  // knob at 799 goes to Chaelis
  ushsheek: [348, 340, 341, 346, 347, 484, 487, 492, 596, 620],
  chaelis: [799],
  // Semmat stays whole across the Hardtmuth crest (moving its states would end the realm or split it: answer 150's split check)
  semmat: [1747, 1752, 2158],
  // pass 13d: Plutondo's four east-edge states hang on a corridor once its seam is wall; they go to Tessaroth, which they border most;
  // the wild 303 between Ulw-Moruk and Sterr-Chalwe goes to Sterr-Chalwe, so Ulw-Moruk keeps its shape
  tessaroth: [1860, 1861, 1866, 1867, 2143],
  // on relief E4 (the current world): Ambareth's east-coast tail on a corridor goes to Ostoroth, the only realm beside it
  ostoroth: [1096, 1371, 1455],
  // and Saopon's two-state lobe goes back to Canako, whose pass 12 pins they were
  canako: [692, 929],
  sterr_chalwe: [303],
  // Noris's west coast: the wild pair at 1554 and 1685 goes to Saelia, whose coast it is; Kethria keeps its own 1682, 1742 and 1745 and its
  // enclosed wild 1687 and 1778 (Atssuun's, wild in south_lands.md without a reason)
  saelia: [1554, 1685],
  kethria: [1682, 1742, 1745, 1687, 1778],
  // Plutondo's three states on the map's east-west seam lie behind the cloud wall (worker 10): impassable and unowned
  // the Lost Lands coast north of Teste's vale, cut from Zol's march (answer 150), is left wild: the chapters' empty coast where only Zol's
  // dead walk (pass13_realms.md section 5; Teste "never held the coast"), and given to Teste it would cross the Herrodon crest from its vale
  // owner answer 158 (accepting the pass 13e rulings on E4): Tessaroth's three states at the map's east edge are wall behind the cloud wall,
  // as Plutondo's seam states are
  wild: [2392, 2393, 2394, 212, 233, 234, 247, 2442, 2149, 2148],
  // and Furro's two states across its ridge go back to the chapters' holders beside them: Rhachiselia to Sorkethia; Dolenolkedor, which
  // Plutondo's land no longer reaches, to Sorkethia beside it, with Furro's 2080 that it would cut off
  sorkethia: [1887, 2078, 2080],
  // Burrikkrit keeps its chapters' eight states through its move to the Magical Lands (answer 158)
  burrikkrit: [831, 1235, 1342, 1343, 1345, 1347, 1348, 1676],
  // Kurst, cut from the march, goes to Ghrimdurg, which it borders most
  ghrimdurg: [289],
  // Hozoson's borders mended (answer 116): its thin wedge (65) goes to Brenn-Dorth, which it cut into; Hozoson takes Worlond's 86 beside
  // its two, within the Cold Lands
  hozoson: [78, 79, 86],
  // Fosoco keeps its own coast (Noris took it as an arm in the first round); Qadurum is the eastern half round Furtonlin (section 3.4)
  fosoco: [1071, 1072, 1073, 1077, 1078, 1143, 1144, 1145, 1080, 1081, 1461],
  // the second round's corridors and crossings (the lead's ruling: borders before chapter sizes): Hesmar keeps the plain west of the range
  // at 1636 and takes Drak's two states on it; its land beyond the range goes to Ambareth and Drak, Drak's 1489 to Stravio beside it
  hesmar: [1624, 1638],
  ambareth: [1493, 1494, 1495, 1496],
  drak: [1628],
  stravio: [1489],
  // Corogon's arm along its southern ridge: the two states south of the ridge go to Forbo, whose coast they are
  forbo: [1057, 1064],
  brenn_dorth: [65],
};
// the seats of the new and the moved realms: Kennhrim east of Dragon Mountain, Zikkrit above the South Gate; in the East Lands the seat of
// each new realm on the part of the old realm the list names, Noris on its plain under the Rise, Stabilo on the plain east of the Rise toward the Gold
// Road across from it (east_lands.md: "the southern hills and the Gold Road"), Ostoroth east of the Hot Lake
const seats = {
  kennhrim: 1667, zikkrit: 1670,
  noris: 1452, stabilo: 1653, ostoroth: 769, halqud: 255,
  haltuum: 249, ushsheek: 348, chaelis: 845, semerek: 1305, velmeth: 772, naambiir: 1442, kalenis: 1836, lethporia: 1074,
  rakhud: 807, ambareth: 1543, plutondo: 1889,
  // Glimkit keeps the south, its bulk, now in the West Lands (answer 133); its seat moves to its largest southern town, Nipblot (52; the
  // lead's ruling for pass 13c: Drikzig is a lane's name, the vault's 'Roots of the New Realms' is proposed)
  glimkit: 52,
};
// East Lands sizes: the large realms are Noris, Stabilo and the desert realms; the realms the owner found too big are smaller
const targets = {
  noris: 30, stabilo: 25, tessaroth: 25,
  halqud: 16, haltuum: 6, ushsheek: 8,
  ostoroth: 20, chaelis: 7,
  hesmar: 14, semerek: 8,
  ambareth: 13, velmeth: 6,
  naamis: 12, naambiir: 6,
  selmoth: 9, kalenis: 6,
  fosoco: 10, lethporia: 5,
  amvel: 9, plutondo: 12, rakhud: 7,
  kennhrim: 3, zikkrit: 3,
};
const assign = {};
const stateLand = new Map(own.states.map(s => [s.id, s.agreedHolder === 'wild' ? 'wild' : land.get(s.agreedHolder)]));
const listed = new Set(Object.values(list).flat());
const konoriLeaves = new Set([238, 242, 243, 244, 245, 246, 414, 415, 416, 417, 438, 532, 534, 2556, 2557, 2558, 411, 460]);
// pass 12's pins: kept, except in the East Lands for the realms this pass resizes or moves (their land regrows); Postondoroth stays
// Plutondo's (the lead's ruling); the Rise's pins (Mostok, Azano, Obmi, Kersian, Nisaria, Shaarud and Noris's two) stay
const resized = new Set(['halqud', 'ostoroth', 'hesmar', 'ambareth', 'naamis', 'fosoco', 'selmoth', 'amvel', 'plutondo', 'rakhud', 'stabilo', 'tessaroth']);
// the lead's ruling (22 November 2026, after the first pass 13 picture): pass 12's pins that hold a realm across a mountain line are lifted
// (found by roster_v2_crests.py on the first pass 13 candidate)
const lifted = new Set([54, 1048, 105, 102, 109, 622, 625, 929, 692, 1008, 1122, 1131, 1252, 1258, 2160, 210]); // 210: Raggar's lone piece (answer 150's split check)
for (const [s, k] of Object.entries(P12.assign)) {
  const id = Number(s);
  if (listed.has(id) || konoriLeaves.has(id) || lifted.has(id)) continue;
  if (stateLand.get(id) === 'east_lands' && resized.has(k) && id !== 1889) continue;
  if (k === 'wardon' || k === 'sevaron') continue;
  assign[s] = k;
}
for (const [k, ids] of Object.entries(list)) for (const s of ids) assign[s] = k;
for (const [k, s] of Object.entries(seats)) assign[s] = k;
// Wardon and Sevaron are not on the map at the start: their states start as Aenor's
const start = {};
for (const s of own.states) if (s.agreedHolder === 'wardon' || s.agreedHolder === 'sevaron') start[s.id] = 'aenor';
// the East Lands' sizes must fill its land: the remainder goes to the large realms in turn
const eastStates = own.states.filter(s => stateLand.get(s.id) === 'east_lands' && !(assign[s.id] && land.get(assign[s.id]) !== 'east_lands')).length;
const agreedCount = new Map(); for (const s of own.states) if (stateLand.get(s.id) === 'east_lands') agreedCount.set(s.agreedHolder, (agreedCount.get(s.agreedHolder) ?? 0) + 1);
const eastRealms = new Set([...agreedCount.keys(), ...Object.keys(realms).filter(k => realms[k] === 'east_lands')]);
let sum = 0; for (const k of eastRealms) sum += targets[k] ?? agreedCount.get(k) ?? 0;
// the large realms first, up to a cap; then the cut realms in turn, so none of them grows back to its old size
const large = ['noris', 'stabilo', 'tessaroth'];
const cap = { noris: 30, stabilo: 30, tessaroth: 30 };
for (let i = 0; sum < eastStates && large.some(k => targets[k] < cap[k]); i++) { const k = large[i % 3]; if (targets[k] < cap[k]) { targets[k]++; sum++; } }
const cut = ['hesmar', 'ostoroth', 'halqud', 'naamis', 'plutondo', 'ambareth', 'amvel', 'selmoth', 'rakhud', 'fosoco'];
for (let i = 0; sum < eastStates; i++, sum++) targets[cut[i % cut.length]]++;
if (sum > eastStates) throw new Error(`East Lands sizes ${sum} exceed its ${eastStates} states`);
// soft pins: the list's placements that are shapes of this pass, not owner facts, hold through the regrowth but the repair may move them
// (the Wall realms past their first state, and the north peninsula of Halqud, Haltuum and Ushsheek)
const seatStates = new Set(Object.values(seats));
const soft = [];
for (const k of ['gromost', 'glimrik', 'the_mukrom_galleries', 'haltuum', 'halqud']) list[k].forEach((x, i) => { if (i > 0 && !seatStates.has(x)) soft.push(x); });
// and the second round's placements round Hesmar and Corogon
for (const k of ['hesmar', 'ambareth', 'drak', 'stravio', 'forbo', 'sterr_chalwe', 'saelia', 'kethria', 'ushsheek', 'canako']) for (const x of list[k]) if (!seatStates.has(x)) soft.push(x);
// natural borders before chapter sizes (the lead's ruling): a realm that fails the tests may move up to 40% from its size; the sizes the
// owner named stay (answer 116: Noris larger, Castrova beside it, Konori and Safeton smaller, the desert realms large), and so do Zol's march
// and Pertolor's castle path (owner facts)
const loose = { share: 0.4, protect: ['stabilo', 'konori', 'safeton', 'wahatud', 'miaed', 'umbravel', 'pertolor'], shares: { noris: 0.2, tessaroth: 0.2 } };
// wild land enclosed by one realm goes to it (the lead's ruling for pass 13c), except where a chapter names it wild with a reason:
// cold_lands.md, the inner and outer ice of the Vindael arm (140, 326, 327, 351, 2398), the isle of Braenndor (565, 2459, 2467, 2477) and
// the isle of Lochvait beyond Nimm (1218, 1571); and the seam states behind the cloud wall
// magical_lands.md: the heart of the Fallen Forest (462, 467, 468, 470, 471), the Sacomananos (234, Zol's march by worker 3's list), the
// high snows of the Magic Mountains (528), Dragon Mountain's summit (1420, 1423, 1562); lands_of_the_sun.md: Alangsol, the Sun Mountains
// (2289, 2315); and the edge strips at the map's east and west edges (docs/plans/world_regions/README.md, "The edge strips"), wild today
const edgeStrips = [];
{
  const readme = readFileSync('docs/plans/world_regions/README.md', 'utf8').split(/\r?\n/);
  const at = readme.findIndex(l => l.startsWith('### The edge strips'));
  for (const l of readme.slice(at + 1)) { if (l.startsWith('#')) break; const m = /\| (?:west|east) \| ([\d, ]+) \|$/.exec(l); if (m) edgeStrips.push(...m[1].split(',').map(Number)); }
}
const keepWild = [2442, 2149, 2148, 212, 233, 234, 247, 140, 326, 327, 351, 2398, 565, 2459, 2467, 2477, 1218, 1571, 2392, 2393, 2394, 462, 467, 468, 470, 471, 234, 528, 1420, 1423, 1562, 2289, 2315, ...edgeStrips];
// Drikzig (1048) and Glintkrit (7) lie north of the ridge: Cold Lands, for the realms or the wild across it
const stateLands = { 7: 'cold_lands', 1048: 'cold_lands' };
// the Hardtmuth crest is the line between the South Lands (west) and the East Lands (east) (answer 133; the crest of relief E4, the terrain of
// tools/world/current_world.py, docs/plans/world_regions/hardtmuth_crest.json): a state within HARDTMUTH_BAND px of it and more than HARDTMUTH_ON px off it takes
// the land of its side; one nearer lies across the crest itself (the map rebuild's list)
{
  const HARDTMUTH_BAND = 150, HARDTMUTH_ON = 25;
  const crest = Object.values(JSON.parse(readFileSync('docs/plans/world_regions/hardtmuth_crest.json', 'utf8')));
  const terrain = JSON.parse(readFileSync('tools/content/data/world/roster_v2_terrain.json', 'utf8'));
  const xAt = y => { for (let i = 1; i < crest.length; i++) { const [x0, y0] = crest[i - 1], [x1, y1] = crest[i]; if ((y - y0) * (y - y1) <= 0 && y0 !== y1) return x0 + (x1 - x0) * (y - y0) / (y1 - y0); } return null; };
  for (const s of own.states) {
    const l = stateLand.get(s.id);
    if (l !== 'east_lands' && l !== 'south_lands') continue;
    const [x, y] = terrain.states[s.id].centroid, cx = xAt(y);
    if (cx == null || Math.abs(x - cx) > HARDTMUTH_BAND || Math.abs(x - cx) <= HARDTMUTH_ON) continue;
    const side = x < cx ? 'south_lands' : 'east_lands';
    if (side !== l) stateLands[s.id] = side;
  }
}
const out = { note: 'Roster v2 pass 13 (owner answer 116): built by tools/migrations/roster_v2_pass13_options.mjs', fresh: true, regrowLands: ['east_lands'], realms, seats, assign, soft, start, targets, loose, lobes: 6, enclosedWild: true, keepWild, stateLands, splits: true, finalRepair: true };
writeFileSync(process.argv[2], JSON.stringify(out, null, 1));
console.log('pins', Object.keys(assign).length, 'start', Object.keys(start).length, 'east states', eastStates, 'targets', JSON.stringify(Object.fromEntries(large.map(k => [k, targets[k]]))));
