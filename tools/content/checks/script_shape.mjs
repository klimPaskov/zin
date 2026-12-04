// Two engine rules the 1.20.1 boot of 27 November 2026 broke, as late gates over the staged tree (build.mjs).
//
//   checkMapBuildingRows(files)   Every building with rows in map/buildings.txt keeps a show_on_map above 0, unless the rows
//                                 name a spawn point (a building's spawn_point). Without it the engine reads each row as a
//                                 spawn point and looks for an entity of the building's bare name: "mesh entity doesn't
//                                 exist: supply_node", once per row (12,139 lines).
//   checkIteratorLimits(files)    No trigger iterator (any_* or all_*) holds a `limit`: the installed triggers documentation
//                                 gives them only `tooltip`, and the engine logs the unknown `limit` (common/achievements,
//                                 zin_achievements.txt; data/achievements.json). Effect iterators (every_*, random_*) take one.
//   checkProvinceBuildings(files) Every add_building_construction of a province building (a building with province_max in
//                                 common/buildings) names its province: without one the engine builds nothing and logs
//                                 "add_building_construction Incorrect province: 0" (the 1.20.1 playtest of 28 November 2026,
//                                 zin_shared_baazir.txt:833, a supply_node). meta_effect text counts, so [P] passes.
//
// files: Map(relPath -> Buffer) of the staged tree. Each returns { errors: [string], counts }.
import { parse, scriptText } from '../lib/clausewitz.mjs';

const text = b => scriptText(Buffer.isBuffer(b) ? b : Buffer.from(String(b)));

export function checkMapBuildingRows(files) {
  const errors = [], buildings = new Map(), spawns = new Set();
  for (const [rel, b] of files) {
    if (!/^common\/buildings\/[^/]+\.txt$/.test(rel)) continue;
    for (const top of parse(text(b))) {
      if (top.k !== 'buildings' || !Array.isArray(top.v)) continue;
      for (const bld of top.v) {
        if (!bld.k || !Array.isArray(bld.v)) continue;
        const show = Number(bld.v.find(x => x.k === 'show_on_map')?.v ?? 0);
        buildings.set(bld.k, { show, file: rel });
        const sp = bld.v.find(x => x.k === 'spawn_point')?.v;
        if (typeof sp === 'string') spawns.add(sp);
      }
    }
  }
  const map = files.get('map/buildings.txt');
  const rows = new Map();
  if (map) for (const line of String(map).split('\n')) { const id = line.split(';')[1]?.trim(); if (id) rows.set(id, (rows.get(id) ?? 0) + 1); }
  for (const [id, n] of rows) {
    if (spawns.has(id)) continue;
    const bld = buildings.get(id);
    if (bld && !(bld.show > 0)) errors.push(`map/buildings.txt has ${n} rows of ${id}, but ${bld.file} gives ${id} no show_on_map: the engine reads the rows as spawn points ("mesh entity doesn't exist: ${id}")`);
  }
  return { errors, counts: { buildings: buildings.size, rowKinds: rows.size, mapFile: !!map } };
}

export function checkIteratorLimits(files) {
  const errors = [];
  let scanned = 0;
  const walk = (nodes, rel, trail) => {
    for (const n of nodes) {
      if (!n || !Array.isArray(n.v)) continue;
      if (/^(any|all)_[a-z_]+$/.test(n.k) && n.v.some(x => x.k === 'limit')) errors.push(`${rel}: ${[...trail, n.k].join(' > ')} holds a limit, which a trigger iterator does not take (write it as NOT = { any_... = { <filter> NOT = { <test> } } })`);
      walk(n.v, rel, [...trail, n.k]);
    }
  };
  for (const [rel, b] of files) {
    if (!/^(common|events|history)\/.+\.txt$/.test(rel)) continue;
    let tree; try { tree = parse(text(b)); } catch { continue; }
    scanned++;
    walk(tree, rel, []);
  }
  return { errors, counts: { files: scanned } };
}

export function checkProvinceBuildings(files) {
  const errors = [], provincial = new Set();
  for (const [rel, b] of files) {
    if (!/^common\/buildings\/[^/]+\.txt$/.test(rel)) continue;
    for (const top of parse(text(b))) {
      if (top.k !== 'buildings' || !Array.isArray(top.v)) continue;
      for (const bld of top.v) if (bld.k && Array.isArray(bld.v) && bld.v.some(x => x.k === 'province_max' || (x.k === 'level_cap' && Array.isArray(x.v) && x.v.some(y => y.k === 'province_max')))) provincial.add(bld.k);
    }
  }
  let scanned = 0, builds = 0;
  const walk = (nodes, rel, trail) => {
    for (const n of nodes) {
      if (!n || !Array.isArray(n.v)) continue;
      if (n.k === 'add_building_construction') {
        builds++;
        const type = n.v.find(x => x.k === 'type')?.v;
        if (typeof type === 'string' && provincial.has(type) && !n.v.some(x => x.k === 'province')) errors.push(`${rel}:${n.line ?? '?'}: ${[...trail, n.k].join(' > ')} builds the province building ${type} with no province (the engine builds nothing: "Incorrect province: 0")`);
      }
      walk(n.v, rel, [...trail, n.k]);
    }
  };
  for (const [rel, b] of files) {
    if (!/^(common|events|history)\/.+\.txt$/.test(rel)) continue;
    let tree; try { tree = parse(text(b)); } catch { continue; }
    scanned++;
    walk(tree, rel, []);
  }
  return { errors, counts: { files: scanned, builds, provincial: provincial.size } };
}

export function assertScriptShape({ rows, limits, provinces = { errors: [] } }) {
  const all = [...rows.errors, ...limits.errors, ...provinces.errors];
  if (all.length) throw new Error(`Engine script shape: ${all.length} problems\n  ${all.slice(0, 20).join('\n  ')}${all.length > 20 ? `\n  ... and ${all.length - 20} more` : ''}`);
}
