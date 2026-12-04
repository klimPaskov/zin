// Regenerates tools/content/data/forces_geography.json from the mod's own map files, never by hand:
//   node tools/content/write_forces_geography.mjs        (run again when the map or the states change)
// For every state: its owner, the province that carries its victory point (where a garrison stands), the port province
// (the land province that holds one of the state's naval_base_spawn points in map/buildings.txt, found by reading
// map/provinces.bmp at that point) and the centre of its building points. The forces module (modules/forces.mjs) reads only
// this file, so a build never depends on the map being present.
import { readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ZIN } from './lib/paths.mjs';
import { stateOwners } from './lib/roster.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(here, 'data/forces_geography.json');

// 24-bit uncompressed BMP, bottom-up rows padded to four bytes: the pixel at map point (x, z) sits in row z from the bottom.
function pixelReader(buf) {
  if (buf.toString('ascii', 0, 2) !== 'BM') throw new Error('provinces.bmp is not a BMP');
  const offset = buf.readUInt32LE(10), width = buf.readInt32LE(18), height = buf.readInt32LE(22), bpp = buf.readUInt16LE(28), compression = buf.readUInt32LE(30);
  if (bpp !== 24 || compression !== 0 || height <= 0) throw new Error(`Unsupported provinces.bmp (bpp ${bpp}, compression ${compression}, height ${height})`);
  const stride = Math.ceil(width * 3 / 4) * 4;
  return { width, height, at: (x, z) => { const xi = Math.min(width - 1, Math.max(0, Math.floor(x))), r = Math.min(height - 1, Math.max(0, Math.floor(z))), o = offset + r * stride + xi * 3; return (buf[o + 2] << 16) | (buf[o + 1] << 8) | buf[o]; } };
}

// The owner is the realm of the roster that holds the state (data/world/state_assignment.json); the map file's own owner, an old tag, is
// kept as `mapOwner`.
export async function readStates(dir = path.join(ZIN, 'history/states')) {
  const states = [], owners = stateOwners();
  for (const f of (await readdir(dir)).filter(n => n.endsWith('.txt')).sort((a, b) => a.localeCompare(b, 'en'))) {
    const t = await readFile(path.join(dir, f), 'utf8');
    const id = Number(/\bid\s*=\s*(\d+)/.exec(t)?.[1]), owner = /\bowner\s*=\s*([A-Za-z0-9]+)/.exec(t)?.[1];
    const provinces = (/\bprovinces\s*=\s*\{([^}]*)\}/.exec(t)?.[1] ?? '').trim().split(/\s+/).filter(Boolean).map(Number);
    const vps = [...t.matchAll(/victory_points\s*=\s*\{\s*(\d+)\s+(\d+)\s*\}/g)].map(m => ({ province: Number(m[1]), value: Number(m[2]) }));
    const navalBases = Object.fromEntries([...t.matchAll(/\b(\d+)\s*=\s*\{\s*naval_base\s*=\s*(\d+)\s*\}/g)].map(m => [Number(m[1]), Number(m[2])]).filter(([p, l]) => l > 0 && provinces.includes(p)));
    if (!Number.isInteger(id) || !provinces.length) throw new Error(`State file ${f} has no id or provinces`);
    if (!owner) continue; // unowned land on purpose (state_assignment.json `unowned`): no realm holds it, so it has no garrison or port
    if (!owners.has(id)) throw new Error(`State ${id} has no owner in data/world/state_assignment.json`);
    states.push({ id, owner: owners.get(id), mapOwner: owner, provinces, vps, navalBases });
  }
  return states.sort((a, b) => a.id - b.id);
}

export async function buildGeography() {
  const states = await readStates();
  const def = new Map();
  for (const line of (await readFile(path.join(ZIN, 'map/definition.csv'), 'utf8')).split(/\r?\n/)) {
    const f = line.split(';');
    if (f.length < 5 || !/^\d+$/.test(f[0])) continue;
    def.set((Number(f[1]) << 16) | (Number(f[2]) << 8) | Number(f[3]), { id: Number(f[0]), type: f[4] });
  }
  const bmp = pixelReader(await readFile(path.join(ZIN, 'map/provinces.bmp')));
  const spawns = new Map(), points = new Map();
  for (const line of (await readFile(path.join(ZIN, 'map/buildings.txt'), 'utf8')).split(/\r?\n/)) {
    const f = line.split(';');
    if (f.length < 7 || !/^\d+$/.test(f[0])) continue;
    const sid = Number(f[0]), x = Number(f[2]), z = Number(f[4]);
    (points.get(sid) ?? points.set(sid, []).get(sid)).push([x, z]);
    if (f[1] === 'naval_base_spawn') (spawns.get(sid) ?? spawns.set(sid, []).get(sid)).push({ x, z, sea: Number(f[6]) });
  }
  const out = {}, anomalies = [];
  let ports = 0;
  for (const s of states) {
    const own = new Set(s.provinces);
    const best = [...s.vps].sort((a, b) => b.value - a.value || a.province - b.province)[0];
    const pts = points.get(s.id) ?? [];
    const centre = pts.length ? [Math.round(pts.reduce((a, p) => a + p[0], 0) / pts.length), Math.round(pts.reduce((a, p) => a + p[1], 0) / pts.length)] : null;
    let port = null;
    for (const sp of spawns.get(s.id) ?? []) {
      const hit = def.get(bmp.at(sp.x, sp.z));
      if (hit && hit.type === 'land' && own.has(hit.id)) { port = hit.id; break; }
    }
    if ((spawns.get(s.id) ?? []).length && port === null) anomalies.push(s.id);
    if (port !== null) ports++;
    (out[s.owner] ??= []).push({ id: s.id, province: best ? best.province : s.provinces[0], vp: best ? best.value : 0, port, centre });
  }
  // A fleet's location must be a province that holds a naval_base in its state history ("Trying to move navy to land province with no port"),
  // not just a province that holds a naval_base_spawn point. base: the state's own base province (the port itself when that holds one, else
  // the highest level, lowest id); a state with a port point and no base of its own docks at the nearest base of the same country.
  const stateById = new Map(states.map(s => [s.id, s]));
  const ownBase = (s, port) => {
    const l = Object.entries(s.navalBases).map(([p, lv]) => [Number(p), lv]);
    if (!l.length) return null;
    if (port !== null && s.navalBases[port]) return port;
    return l.sort((a, b) => b[1] - a[1] || a[0] - b[0])[0][0];
  };
  const dist = (a, b) => a && b ? Math.hypot(a[0] - b[0], a[1] - b[1]) : Infinity;
  const noBase = [];
  for (const list of Object.values(out)) {
    const withBase = list.filter(e => ownBase(stateById.get(e.id), null) !== null);
    for (const e of list) {
      if (e.port === null) { e.base = null; continue; }
      const own = ownBase(stateById.get(e.id), e.port);
      if (own !== null) { e.base = own; continue; }
      const near = withBase.map(o => [dist(e.centre, o.centre), o.id, o]).sort((a, b) => a[0] - b[0] || a[1] - b[1])[0];
      if (near) { e.base = ownBase(stateById.get(near[1]), null); } else { e.base = null; noBase.push(e.id); }
    }
  }
  return { geography: { schema: 1, owner: 'tools/content/write_forces_geography.mjs; regenerate with node tools/content/write_forces_geography.mjs, never by hand', note: 'Per country tag: its states with the province that carries the victory point (province), that point\'s value (vp), the port province when a naval base point of the state lies in one of its land provinces (port), the province that holds a real naval_base in a state history where its fleets stand (base: its own, else the nearest base of the same country), and the centre of the state\'s building points on the map (centre). Owners: data/world/state_assignment.json. Source: history/states, map/buildings.txt, map/provinces.bmp, map/definition.csv.', anomalies, portsWithoutBase: noBase, countries: Object.fromEntries(Object.keys(out).sort((a, b) => a.localeCompare(b, 'en')).map(k => [k, out[k]])) }, ports, states: states.length };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { geography, ports, states } = await buildGeography();
  await writeFile(OUT, JSON.stringify(geography, null, 1) + '\n');
  console.log(JSON.stringify({ states, countries: Object.keys(geography.countries).length, portStates: ports, statesWithBaseButNoPortFound: geography.anomalies.length }));
}
