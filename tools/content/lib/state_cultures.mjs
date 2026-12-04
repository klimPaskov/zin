// The culture, faith and holy sites of every owned state of the map in the mod (the per-state culture layer of
// docs/design/stage2/cultures.md, resolved by lib/cultures_model.mjs `resolveStateCulture` and written as on_startup lines by
// `stateStartupLines`). Nothing here is keyed by state id: the features covering a state are found on the map in the mod now.
//
//   stateFeatures(map, geography)  -> Map(state id -> Set of geography feature ids): the features of tools/content/data/geography/aoaz.json
//                                     that cover the state (a polygon sampled every SAMPLE pixels; a line sampled along its length; a
//                                     point, or a sample on water, takes the nearest land state within LAND_SEARCH_PIXELS)
//   stateCultureRows(model, rows, map, features) -> [{ state, owner, ...resolveStateCulture result }] for every owned state whose owner
//                                     has a culture row; `missing` lists the owned states without one
//   loadGeographyFeatures()        -> the feature list of aoaz.json (every kind with an id and a geometry)
//
// The politics step and the build call these on the written map; the state ids come from the map, never from a table.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { ZIN } from './paths.mjs';
import { FRAME, LAND_SEARCH_PIXELS } from './map_features.mjs';
import * as M from './cultures_model.mjs';

export const GEOGRAPHY_MODEL = path.join(ZIN, 'tools/content/data/geography/aoaz.json');
const SAMPLE = 4;          // the sampling step inside a polygon and along a line, in world pixels

export function loadGeographyFeatures(file = GEOGRAPHY_MODEL) {
  const g = JSON.parse(readFileSync(file, 'utf8'));
  const out = [];
  for (const v of Object.values(g)) if (Array.isArray(v)) for (const f of v) if (f && typeof f.id === 'string' && f.geometry?.type) out.push(f);
  return out;
}

const inRing = (x, y, ring) => {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i], [xj, yj] = ring[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
};
const inPolygon = (x, y, poly) => inRing(x, y, poly[0]) && !poly.slice(1).some(h => inRing(x, y, h));

export function stateFeatures(map, geography = loadGeographyFeatures()) {
  const out = new Map();
  const add = (id, f) => { if (id === null || id === undefined) return; if (!out.has(id)) out.set(id, new Set()); out.get(id).add(f); };
  const px = ([nx, ny]) => [nx * FRAME.width, ny * FRAME.height];
  const near = (x, y) => map.landStateNear(Math.round(x), Math.round(y), LAND_SEARCH_PIXELS);
  for (const f of geography) {
    const g = f.geometry;
    if (g.type === 'Point') add(near(...px(g.coordinates)), f.id);
    else if (g.type === 'LineString' || g.type === 'MultiLineString') {
      for (const line of g.type === 'LineString' ? [g.coordinates] : g.coordinates) {
        for (let i = 1; i < line.length; i++) {
          const [ax, ay] = px(line[i - 1]), [bx, by] = px(line[i]);
          const n = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / SAMPLE));
          for (let k = 0; k <= n; k++) {
            const x = ax + (bx - ax) * k / n, y = ay + (by - ay) * k / n;
            const s = map.pointState(Math.round(x), Math.round(y));
            add(s ?? near(x, y), f.id);   // a strait or a crossing on water belongs to the shores it touches
          }
        }
      }
    } else if (g.type === 'Polygon' || g.type === 'MultiPolygon') {
      for (const poly of g.type === 'Polygon' ? [g.coordinates] : g.coordinates) {
        const ring = poly.map(r => r.map(px));
        const xs = ring[0].map(p => p[0]), ys = ring[0].map(p => p[1]);
        let hit = false;
        for (let y = Math.floor(Math.min(...ys)); y <= Math.max(...ys); y += SAMPLE) {
          for (let x = Math.floor(Math.min(...xs)); x <= Math.max(...xs); x += SAMPLE) {
            if (!inPolygon(x, y, ring)) continue;
            const s = map.pointState(x, y);
            if (s !== null) { add(s, f.id); hit = true; }
          }
        }
        // a polygon smaller than the sampling step, or all on water (a lake), still marks the land beside it
        if (!hit) {
          const cx = xs.reduce((a, b) => a + b, 0) / xs.length, cy = ys.reduce((a, b) => a + b, 0) / ys.length;
          add(near(cx, cy), f.id);
        }
      }
    }
  }
  return out;
}

export function stateCultureRows(model, rows, map, features) {
  const out = [], missing = [];
  for (const s of map.states) {
    if (!s.owner) continue;
    const row = rows.get(s.owner);
    if (!row?.culture || !model.world.cultures[row.culture]) { missing.push({ state: s.id, owner: s.owner }); continue; }
    const res = M.resolveStateCulture(model, { owner: { culture: row.culture, culture2: row.culture2, faith: row.faith }, features: [...(features.get(s.id) ?? [])] });
    out.push({ state: s.id, owner: s.owner, ...res });
  }
  return { rows: out, missing };
}
