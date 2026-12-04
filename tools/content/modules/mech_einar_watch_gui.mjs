// ZIN mechanic module: The Stranger's Road, the map window of the watch on Einar (docs/specs/04_mechanics/einar_watch.md, K133, K134 and the
// K133 addendum; layout docs/plans/einar_watch/map_window_layout.md). The window is the viewing realm's own picture of the stranger, never the
// truth: it reads only the viewer's watch variables (zin_watch_*), the journey's public measures, the company and following arrays, and the map
// files, and it changes nothing but its own open flag and the dirty variable.
//
// Names: scripted GUI zin_road, window zin_road_window (interface/zin_road.gui), sprites GFX_zin_road_* (interface/zin_road.gfx), open flag
// zin_ui_road_open (a country flag of the viewer), localisation zin_road. zin_watch_window belongs to Mirolon's Watch on the Passes.
//
// Positions are computed here at build time, never hand-placed: a state's position is the mean of its province pixels in
// map/provinces.bmp (map/definition.csv, history/states), snapped to its nearest land pixel when the mean lies in water; a capital is its
// country's capital state; a between-states stop is the midpoint of its two states; the wreck host is Howan's capital; a sea stop is the
// water pixel nearest the midpoint of its neighbouring land stops. On the 688 x 344 inset, stops whose 24 px marks would overlap are fanned on a ring.
// Stop ids are stable keys (K134): the visit order is each stop's `order`, and every "heard of" comparison reads the order, never the id.
// The trail follows the visit sequence (data.route), so a stop visited twice draws both legs.
//
//   const r = await buildEinarWatchGui(staged, { data });   // data: tools/content/data/mech_watch.json
//
// Returns { files, window, scriptedGui, sprites, localisation, elements, stops, legs, bar, rects, raw }.
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { L, render, fileText, comment, readJson, Loc, makeRoster } from '../lib/mech_journey_lib.mjs';
import { PANEL_FLAGS, panelPlacement, panelParent } from '../lib/ui_layers.mjs';
import { countryTable } from '../lib/roster.mjs';
import { val } from '../lib/value_colours.mjs';
import { ZIN, rawFile } from '../lib/paths.mjs';
import { readBmp, readMapLayers, readDdsRgba, ddsA8R8G8B8Mips } from '../lib/map_raster.mjs';
import { loadImage } from '../lib/fit.mjs';
import { dds, fromRaw } from '../lib/raster.mjs';
import { minimapRgba, DATA as MAP_DATA } from './ui_minimap.mjs';

export const GUI = 'zin_road', WINDOW = 'zin_road_window', FLAG = 'zin_ui_road_open', TICK = 'zin_watch_ui_tick';
export const SIZE = { w: 1120, h: 584 };
// The panel opens 128 px from the top of the screen: below the Aoaz bar (y 88 to 120), within 1280 x 720 at UI scale 1.
export const PANEL_TOP = 128;
// K134: the road grows. The window holds CAP.stops marks and CAP.dotsPerLeg dots per leg; a longer road is refused at build time.
// coSlots: companion sockets in the Company row (the last one carries "+N" when the company, envoys included, passes coSlots).
export const CAP = { stops: 30, dotsPerLeg: 4, dotSpacing: 28, clusterRing: 14, markBox: 28, coSlots: 9, coPitch: 47 };
// The marker (He is here, 32 x 40) stands on its stop, its top MARKER_RISE px above the stop. A stop keeps clear of its neighbours its cairn
// and the marker that may stand on it (capture of 278aae927: a marker on the latest stop covered the cairn of the stop above):
// two stops clash when they are closer than KEEP.w across and KEEP.h up or down.
export const MARKER_RISE = 36;
export const KEEP = { w: CAP.markBox / 2 + 32 / 2 + 2, h: CAP.markBox / 2 + MARKER_RISE + 2 };
export const INSET = { w: 600, h: 300 };
// The map picture's place in the window: the bronze frame, the vellum margin and the inset map (window coordinates).
// The map sits inside the painted socket of the accepted background (bg-v2: interior x 21 to 664, y 73 to 400, measured on the picture).
// Its frame and edge sprites are not drawn: their openings are wider than the painted socket (see the handoff).
// The vellum margin fills the background's painted socket interior (x 21 to 664, y 73 to 400); its opening is the map.
export const MAPBOX = { edge: { x: 21, y: 73, w: 643, h: 327 }, map: { x: 43, y: 87, w: INSET.w, h: INSET.h } };
// The wreck stop's host: the default host is Howan's capital (spec, The stops on the map).
const WRECK_HOST = 'Howan';
// The Bulligon stop names the key `gunwaith`, which mech_watch.json's countries table does not list; the roster's Gunwyn (GNW) is its capital.
// A data gap, reported in the handoff: the key belongs in mech_watch.json and this alias goes once it does.
const CAPITAL_ALIAS = { gunwaith: 'Gunwyn' };

// The final sprites of the window: name, final size, frames, the final texture path, and the accepted raw picture it is cut from (ui/road/<name>.png,
// resolved by lib/paths.mjs: ZIN_ART/raw first, then art/source). A strip of N frames is one picture N x size wide, frames left to right, and
// the GUI selects a frame with `frame` (a spriteType with noOfFrames, as vanilla acesview.gfx does). Sprites without `raw` keep an interim texture
// until their accepted art is installed; their final path is already the name the GUI uses.
export const ART = {
  GFX_zin_road_bg: { size: [1120, 584], frames: 1, final: 'gfx/interface/zin/road/bg.dds', raw: 'ui/road/bg.png', what: 'The panel: walnut body, bronze moulding, title band; empty sockets and reading panels' },
  GFX_zin_road_map_edge: { size: [643, 327], frames: 1, final: 'gfx/interface/zin/road/map_edge.dds', raw: 'ui/road/map_edge.png', what: 'The vellum margin that fills the painted map socket, burned at its rim, with the 600 x 300 opening the map shows through' },
  GFX_zin_road_map: { size: [INSET.w, INSET.h], frames: 1, final: 'gfx/interface/zin/road/map_base.dds', what: 'The derived map of Aoaz (code: the minimap composite resized to 688 x 344; the DDS is written by this module)', derived: true },
  GFX_zin_road_mark: { size: [28, 28], frames: 3, final: 'gfx/interface/zin/road/mark.dds', raw: 'ui/road/mark.png', what: 'A stop mark, standing on the bottom of its frame: 1 heard (a cairn with a red-brown cap), 2 at sea (a buoy), 3 ghost (a pale cairn struck through)' },
  GFX_zin_road_dot: { size: [12, 12], frames: 2, final: 'gfx/interface/zin/road/dot.dds', raw: 'ui/road/dot.png', what: 'A trail mark: 1 a footprint pair on land, 2 a ripple at sea' },
  GFX_zin_road_marker: { size: [32, 40], frames: 3, final: 'gfx/interface/zin/road/marker.dds', raw: 'ui/road/marker.png', what: 'He is here: 1 fresh tidings, 2 old tidings (faded), 3 Whisper (a hooded outline)' },
  GFX_zin_road_fog: { size: [96, 64], frames: 4, final: 'gfx/interface/zin/road/fog.dds', raw: 'ui/road/fog.png', what: 'Cloud over an unknown stop: four cloud shapes, the builder cycles them' },
  // Round 5 (the lead's review of the first real capture): the round seal and sockets became pieces of their own (K152, K156).
  GFX_zin_road_seal: { size: [64, 64], frames: 5, final: 'gfx/interface/zin/road/lantern.dds', raw: 'ui/road/lantern.png', what: 'The clarity lantern, five drawn frames: 1 unlit (dark), 2 an ember (faint), 3 a small flame (clear), 4 bright, 5 blazing (certain)' },
  // Round 6: each thread has its own picture, and its state is a drawn cord beneath it (the three lamps read alike at a glance).
  GFX_zin_road_thread_pic: { size: [42, 42], frames: 7, final: 'gfx/interface/zin/road/thread_pic.dds', raw: 'ui/road/thread_pic.png', what: 'The thread pictures, frame n for the n-th thread of mech_watch.json: hearth, envoy, agents, the House, listeners, riders, seer' },
  GFX_zin_road_thread_state: { size: [44, 16], frames: 3, final: 'gfx/interface/zin/road/thread_state.dds', raw: 'ui/road/thread_state.png', what: 'A thread state: 1 a taut live cord, 2 a frayed cord, 3 a cut cord with both ends hanging' },
  GFX_zin_road_silhouette: { size: [132, 176], frames: 1, final: 'gfx/interface/zin/road/silhouette.dds', raw: 'ui/road/silhouette.png', what: 'The hooded stranger, no face (Whisper)' },
  GFX_zin_road_strap: { size: [423, 46], frames: 1, final: 'gfx/interface/zin/road/strap.dds', raw: 'ui/road/strap.png', what: 'The fellowship strap of the Company row: worn leather with nine hooks at the slot pitch' },
  GFX_zin_road_charm: { size: [32, 40], frames: 20, final: 'gfx/interface/zin/road/charms.dds', raw: 'ui/road/charms.png', what: 'The companions\' charms, frame n for roster id n (mech_company.json): each hangs from a hook of the strap by its loop at the top' },
  GFX_zin_road_tally: { size: [16, 40], frames: 1, final: 'gfx/interface/zin/road/tally.dds', raw: 'ui/road/tally.png', what: 'The notched tally stick beside the With him count' },
  GFX_zin_road_pole: { size: [30, 48], frames: 1, final: 'gfx/interface/zin/road/pole.dds', raw: 'ui/road/pole.png', what: 'The pennant pole of the Following' },
  GFX_zin_road_well: { size: [132, 146], frames: 1, final: 'gfx/interface/zin/road/well.dds', raw: 'ui/road/well.png', what: 'The portrait well: walnut and bronze, its opening transparent, drawn over the portrait' },
  // Not yet accepted: the action buttons (a face and a locked face at the same bounds, the active one carries the click) and the opener icon.
  GFX_zin_road_family: { size: [212, 40], frames: 1, final: 'gfx/interface/zin/road/family.dds', raw: 'ui/road/family.png', what: 'An action button face: a bronze-edged walnut plate' },
  GFX_zin_road_family_locked: { size: [212, 40], frames: 1, final: 'gfx/interface/zin/road/family_locked.dds', raw: 'ui/road/family_locked.png', what: 'The locked action button face (desaturated, dimmer)' },
  GFX_decision_zin_road_open: { size: [64, 64], frames: 1, final: 'gfx/interface/ideas/zin/scroll_sealed.dds', what: 'The icon of the interim opener decision', interim: { tex: 'gfx/interface/ideas/zin/scroll_sealed.dds' } },
};
// A charm's loop is drawn this many pixels up into the hook's curve, so the charm hangs on the hook instead of below it.
// The charm's loop takes in the hook's curved foot: the frame's top sits this far above the hook's lowest point (round 7: the charms grew
// to 32 x 40 and the band gives them room only with the loop over the whole curve).
export const CHARM_LOOP_OVERLAP = 9;

// The hooks of the strap picture, measured on its alpha: the leather band is the top rows where nearly every column is opaque; below it each
// hook is one run of opaque columns. Returns [{ x, tip }] left to right (the hook's centre column and its lowest opaque row), and refuses a
// picture that does not show exactly `count` hooks.
export function strapHooks(img, count) {
  const op = (x, y) => img.data[(y * img.w + x) * 4 + 3] >= 128;
  let band = 0;
  while (band < img.h) { let n = 0; for (let x = 0; x < img.w; x++) if (op(x, band)) n++; if (n < 0.8 * img.w) break; band++; }
  const cols = [];
  for (let x = 0; x < img.w; x++) { let tip = -1; for (let y = band + 1; y < img.h; y++) if (op(x, y)) tip = y; cols.push(tip); }
  const hooks = [];
  for (let x = 0; x < img.w; x++) {
    if (cols[x] < 0) continue;
    const last = hooks.at(-1);
    if (last && x - last.x1 <= 2) { last.x1 = x; last.tip = Math.max(last.tip, cols[x]); } else hooks.push({ x0: x, x1: x, tip: cols[x] });
  }
  if (hooks.length !== count) throw new Error(`the strap shows ${hooks.length} hooks below its band, expected ${count}`);
  return hooks.map(h => ({ x: Math.round((h.x0 + h.x1) / 2), tip: h.tip }));
}

// The stage faces (mech_journey_einar.json portraits) draw the silhouette until their sprites are registered (see buildEinarWatchGui).
export const STAGE_PORTRAIT_INTERIM = true;
// The shared chrome the window draws besides its own sprites (interface/zin_ui.gfx, interface/zin_chancery.gfx, vanilla).
export const SHARED = ['GFX_zin_accent_journey', 'GFX_zin_cha_section', 'GFX_zin_cha_reading', 'GFX_zin_cha_inset_small', 'GFX_closebutton', 'GFX_flag_small'];

// The Aoaz bar entry the interface lane adds to AOAZ_PANELS (modules/ui.mjs). Its click also raises the dirty variable.
export const BAR_ENTRY = { key: 'road', flag: FLAG, label: "The Stranger's Road", sigil: 'GFX_zin_aoaz_sigil_road', refresh: null, clickAlso: `add_to_variable = { ${TICK} = 1 }`,
  visible: 'OR = { zin_watch_in_watch = yes zin_watch_is_captor = yes }' };

const FONT = { small: 'hoi_16mbs', mid: 'hoi_18mbs', midInk: 'zin_ink_18mbs', section: 'hoi_20bs', head: 'hoi_24header' };
const not = t => `NOT = { ${t} }`;

// ================================================================================================ positions (map files)
// The map files are read once per process: the builder and the tests share the cache.
let mapCache = null;
function loadMap() {
  if (mapCache) return mapCache;
  const layers = readMapLayers(ZIN);
  const pv = readBmp(readFileSync(path.join(ZIN, 'map', 'provinces.bmp')));
  const provColour = new Map();
  for (const line of readFileSync(path.join(ZIN, 'map', 'definition.csv'), 'utf8').split(/\r?\n/)) {
    const f = line.split(';');
    if (f.length < 4 || !/^\d+$/.test(f[0])) continue;
    provColour.set(Number(f[0]), (Number(f[1]) << 16) | (Number(f[2]) << 8) | Number(f[3]));
  }
  mapCache = { layers, pv, provColour, stateFiles: readdirSync(path.join(ZIN, 'history', 'states')), pixels: new Map() };
  return mapCache;
}

// The provinces of a state, read from its history file (`provinces = { ... }`).
function stateProvinces(id) {
  const m = loadMap();
  const file = m.stateFiles.find(n => n.startsWith(`${id}-`));
  if (!file) throw new Error(`No history file for state ${id}`);
  const block = /provinces\s*=\s*\{([^}]*)\}/.exec(readFileSync(path.join(ZIN, 'history', 'states', file), 'utf8'));
  if (!block) throw new Error(`State ${id} lists no provinces`);
  return block[1].trim().split(/\s+/).map(Number);
}

// The pixel indices of each wanted state, gathered in one pass over provinces.bmp (cached per state).
function prefetchStates(ids) {
  const m = loadMap();
  const need = [...new Set(ids)].filter(id => !m.pixels.has(id));
  if (!need.length) return;
  const want = new Map();
  for (const id of need) {
    m.pixels.set(id, []);
    for (const p of stateProvinces(id)) {
      const c = m.provColour.get(p);
      if (c === undefined) throw new Error(`Province ${p} has no colour in definition.csv`);
      want.set(c, id);
    }
  }
  const d = m.pv.data, n = m.pv.width * m.pv.height;
  for (let i = 0; i < n; i++) {
    const id = want.get((d[i * 3] << 16) | (d[i * 3 + 1] << 8) | d[i * 3 + 2]);
    if (id !== undefined) m.pixels.get(id).push(i);
  }
  for (const id of need) if (!m.pixels.get(id).length) throw new Error(`State ${id} has no pixels in provinces.bmp`);
}

// The nearest pixel to (x, y) that satisfies pred, searched in growing square rings.
function nearestPixel(x, y, pred, maxR = 600) {
  const { width: W, height: H } = loadMap().layers;
  for (let r = 0; r <= maxR; r++) {
    let best = null, bd = Infinity;
    for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
      const px = x + dx, py = y + dy;
      if (px < 0 || py < 0 || px >= W || py >= H || !pred(py * W + px)) continue;
      const d = dx * dx + dy * dy;
      if (d < bd) { bd = d; best = [px, py]; }
    }
    if (best) return best;
  }
  throw new Error(`No matching pixel within ${maxR} px of ${x},${y}`);
}

// The map position of a state: the mean of its province pixels, snapped to the nearest land pixel of the state when the mean is water.
function stateAnchor(id) {
  const m = loadMap(), W = m.layers.width, layers = m.layers;
  const px = m.pixels.get(id);
  let sx = 0, sy = 0;
  for (const i of px) { sx += i % W; sy += Math.floor(i / W); }
  const cx = sx / px.length, cy = sy / px.length;
  if (!layers.water[Math.round(cy) * W + Math.round(cx)]) return { x: cx, y: cy, snapped: false };
  let best = null, bd = Infinity;
  for (const i of px) {
    if (layers.water[i]) continue;
    const dx = i % W - cx, dy = Math.floor(i / W) - cy, d = dx * dx + dy * dy;
    if (d < bd) { bd = d; best = [i % W, Math.floor(i / W)]; }
  }
  if (!best) throw new Error(`State ${id} has no land pixel`);
  return { x: best[0], y: best[1], snapped: true };
}

// The country behind a stop's capital key (or the wreck host's name), and its capital state.
function capitalOf(name, roster) {
  const c = roster.byName.get(name);
  if (!c) throw new Error(`Country ${name} is not in the roster`);
  return c.capitalState;
}
// A stop placed at a key site takes that site's one state from the resolved sites (tools/content/data/sites_resolved.json, write_sites.mjs).
let siteCache = null;
function siteState(key) {
  siteCache ??= new Map(JSON.parse(readFileSync(path.join(ZIN, 'tools', 'content', 'data', 'sites_resolved.json'), 'utf8')).sites.map(s => [s.key, s]));
  const s = siteCache.get(key);
  if (!s || s.kind !== 'state' || s.states.length !== 1) throw new Error(`Stop site ${key} is not a one-state site`);
  return s.states[0];
}
const keyCountry = (key, data) => data.countries[key] ?? CAPITAL_ALIAS[key] ?? (() => { throw new Error(`Stop capital key ${key} names no country`); })();

// The states every stop needs: one pixel pass reads them all.
function stopStates(data, roster) {
  const ids = [];
  for (const s of data.stops) {
    const p = s.place;
    if (p.state !== undefined) ids.push(p.state);
    else if (p.capital_of !== undefined) ids.push(capitalOf(keyCountry(p.capital_of, data), roster));
    else if (p.site !== undefined) ids.push(siteState(p.site));
    else if (p.host !== undefined) { if (p.host !== 'wreck') throw new Error(`Unknown host ${p.host}`); ids.push(capitalOf(WRECK_HOST, roster)); }
    else if (p.between_states) ids.push(...p.between_states);
  }
  return ids;
}

// Every stop in full-map pixels, in data order: land first, then the sea stops from the land stops on either side of them.
// Exported for the tests (every stop must sit on the pixel kind it names).
export function measureRoad(data, roster) {
  const m = loadMap(), layers = m.layers, W = layers.width, H = layers.height;
  prefetchStates(stopStates(data, roster));
  const pos = data.stops.map(() => null);
  const landAt = (x, y) => nearestPixel(Math.round(x), Math.round(y), i => !layers.water[i]);
  data.stops.forEach((s, i) => {
    const p = s.place;
    if (p.sea) return;
    if (p.state !== undefined) pos[i] = stateAnchor(p.state);
    else if (p.capital_of !== undefined) pos[i] = stateAnchor(capitalOf(keyCountry(p.capital_of, data), roster));
    else if (p.site !== undefined) pos[i] = stateAnchor(siteState(p.site));
    else if (p.host !== undefined) pos[i] = stateAnchor(capitalOf(WRECK_HOST, roster));
    else if (p.between_states) {
      const [a, b] = p.between_states.map(stateAnchor);
      const [x, y] = landAt((a.x + b.x) / 2, (a.y + b.y) / 2);
      pos[i] = { x, y, snapped: true };
    } else throw new Error(`Stop ${s.key} has no place`);
  });
  data.stops.forEach((s, i) => {
    if (!s.place.sea) return;
    let prev = i - 1, next = i + 1;
    while (prev >= 0 && !pos[prev]) prev--;
    while (next < data.stops.length && !pos[next]) next++;
    if (prev < 0 || next >= data.stops.length) throw new Error(`Sea stop ${s.key} needs a land stop on each side`);
    const [x, y] = nearestPixel(Math.round((pos[prev].x + pos[next].x) / 2), Math.round((pos[prev].y + pos[next].y) / 2), j => layers.water[j] === 1);
    pos[i] = { x, y, snapped: true, sea: true };
  });
  return { W, H, pos };
}

// The smallest ring radius (not under clusterRing) on which n marks keep their boxes apart: no two boxes overlap after rounding.
function fanRadius(n) {
  for (let r = CAP.clusterRing; r < 200; r++) {
    const ring = Array.from({ length: n }, (_, k) => { const a = (2 * Math.PI * k) / n - Math.PI / 2; return [Math.round(r * Math.cos(a)), Math.round(r * Math.sin(a))]; });
    const clear = ring.every((p, i) => ring.every((q, j) => i >= j || Math.abs(p[0] - q[0]) >= KEEP.w + 1 || Math.abs(p[1] - q[1]) >= KEEP.h + 1));
    if (clear) return r;
  }
  throw new Error(`No ring keeps ${n} marks apart`);
}

// Scales to the inset and fans out stops whose marks would overlap: the groups are regrouped on the current positions until no group
// changes, and each group rings around the mean of its true positions in data order (a fanned mark may not land on another stop's mark).
function insetRoad(data, measured) {
  const sx = INSET.w / measured.W, sy = INSET.h / measured.H;
  const half = CAP.markBox / 2;
  const inside = (v, max) => Math.min(max - half, Math.max(half, v));
  const truth = data.stops.map((s, i) => ({ x: inside(measured.pos[i].x * sx, INSET.w), y: inside(measured.pos[i].y * sy, INSET.h) }));
  const pts = data.stops.map((s, i) => ({ id: s.id, key: s.key, order: s.order, kind: s.place.sea ? 'sea' : 'land', x: truth[i].x, y: truth[i].y, snapped: measured.pos[i].snapped, fanned: false }));
  const clash = (a, b) => Math.abs(a.x - b.x) < KEEP.w && Math.abs(a.y - b.y) < KEEP.h;
  // Groups only merge: a fanned member may spread out of its ring's clash range, but it stays with its group.
  const parent = pts.map((_, i) => i);
  const find = i => (parent[i] === i ? i : (parent[i] = find(parent[i])));
  let changed = true;
  for (let pass = 0; changed && pass < 50; pass++) {
    changed = false;
    for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) if (find(i) !== find(j) && clash(pts[i], pts[j])) parent[find(i)] = find(j);
    const groups = new Map();
    pts.forEach((_, i) => { const g = find(i); (groups.get(g) ?? groups.set(g, []).get(g)).push(i); });
    for (const members of groups.values()) {
      if (members.length < 2) continue;
      const mx = members.reduce((a, i) => a + truth[i].x, 0) / members.length, my = members.reduce((a, i) => a + truth[i].y, 0) / members.length;
      const r = fanRadius(members.length);
      members.forEach((i, k) => {
        const a = (2 * Math.PI * k) / members.length - Math.PI / 2;
        const nx = inside(mx + r * Math.cos(a), INSET.w), ny = inside(my + r * Math.sin(a), INSET.h);
        if (Math.abs(nx - pts[i].x) > 0.5 || Math.abs(ny - pts[i].y) > 0.5) changed = true;
        pts[i].x = nx; pts[i].y = ny; pts[i].fanned = true;
      });
    }
  }
  if (changed) throw new Error('The stops do not settle into clear marks');
  return pts.map(p => ({ ...p, x: Math.round(p.x), y: Math.round(p.y) }));
}

// The trail legs follow the visit sequence (data.route): each leg runs from one visit to the next and carries its dots, one per ~dotSpacing
// px, at most dotsPerLeg, at least one.
function routeLegs(pts, route) {
  const at = key => pts.find(p => p.key === key) ?? (() => { throw new Error(`The route names no stop ${key}`); })();
  const legs = [];
  for (let i = 1; i < route.length; i++) {
    const a = at(route[i - 1]), b = at(route[i]);
    const len = Math.hypot(b.x - a.x, b.y - a.y);
    const n = Math.min(CAP.dotsPerLeg, Math.max(1, Math.round(len / CAP.dotSpacing) - 1));
    const dots = [];
    for (let k = 1; k <= n; k++) {
      const t = k / (n + 1);
      dots.push({ x: Math.round(a.x + (b.x - a.x) * t), y: Math.round(a.y + (b.y - a.y) * t), frame: b.kind === 'sea' ? 2 : 1 });
    }
    legs.push({ from: a.id, to: b.id, dots });
  }
  return legs;
}

// The stops, their inset positions and the route's legs, for the window and the tests. Refuses a road past the capacity (K134).
export function measureWindowRoad(data, roster = makeRoster(countryTable())) {
  if (data.stops.length > CAP.stops) throw new Error(`The road has ${data.stops.length} stops; the window holds ${CAP.stops} (docs/plans/einar_watch/map_window_layout.md, Capacity (K134))`);
  const pts = insetRoad(data, measureRoad(data, roster));
  return { stops: pts, legs: routeLegs(pts, data.route) };
}

// The derived map base: the minimap's composite at 688 x 344 (code resizes only; the colour maps are the map's own pictures).
let baseCache = null;
async function mapBaseDds() {
  if (baseCache) return baseCache;
  const m = loadMap();
  const land = await readDdsRgba(readFileSync(path.join(ZIN, MAP_DATA.minimap.landColormap)));
  const water = await readDdsRgba(readFileSync(path.join(ZIN, MAP_DATA.minimap.waterColormap)));
  const rgba = await minimapRgba({ layers: m.layers, land, water, size: [INSET.w, INSET.h] });
  baseCache = ddsA8R8G8B8Mips(rgba, INSET.w, INSET.h, 1);
  return baseCache;
}

// ================================================================================================ the window
// rawPath(rel) resolves an accepted picture under the raw root (default: lib/paths.mjs rawFile); tests and previews pass their own.
export async function buildEinarWatchGui(staged, { data, rawPath = rawFile } = {}) {
  if (!data) throw new Error('buildEinarWatchGui needs the watch data (mech_watch.json)');
  const journey = await readJson('mech_journey_einar.json');
  const company = await readJson('mech_company.json');
  const roster = makeRoster(countryTable());
  const C = data.constants, J = journey.constants;
  const K = k => { if (!(k in C)) throw new Error(`Unknown watch constant ${k}`); return `constant:zin_watch.${k}`; };
  const loc = new Loc('zin_road');
  const files = [];
  const put = (rel, text) => { staged.text(rel, text); files.push(rel); };
  const vis = new Map(), effects = new Map(), props = new Map(), defined = [], rects = [], els = [];

  // ---------------------------------------------------------------------------------------------- element writers
  const tip = t => (t ? [`pdx_tooltip = "${t}"`] : []);
  const icon = (name, x, y, sprite, { frame, t, transparent } = {}) => L('iconType', `name = "${name}"`, `spriteType = "${sprite}"`, `position = { x = ${x} y = ${y} }`, ...(frame ? [`frame = ${frame}`] : []), ...tip(t), ...(transparent ? ['alwaystransparent = yes'] : []));
  const text = (name, x, y, w, h, key, font = 'small', fmt = 'left', t) => L('instantTextBoxType', `name = "${name}"`, `position = { x = ${x} y = ${y} }`, `font = "${FONT[font]}"`, `text = "${key}"`, `maxWidth = ${w}`, `maxHeight = ${h}`, `format = ${fmt}`, 'fixedsize = yes', ...tip(t));
  const box = (name, x, y, w, h, bg, children, extra = []) => L('containerWindowType', `name = "${name}"`, `position = { x = ${x} y = ${y} }`, `size = { width = ${w} height = ${h} }`, ...extra,
    ...(bg ? [L('background', `name = "${name}_bg"`, `spriteType = "${bg}"`)] : []), ...children);
  const when = (name, trig) => vis.set(`${name}_visible`, trig);
  const say = (key, value) => { loc.add(key, value); return key; };
  const def = (name, cases) => { defined.push(L('defined_text', `name = ${name}`, ...cases.map(([trig, key, value]) => { if (value !== undefined) say(key, value); return L('text', ...(trig ? [L('trigger', trig)] : []), `localization_key = ${key}`); }))); return `[${name}]`; };
  const top = (name, x, y, w, h) => rects.push({ name, x, y, w, h });
  // The age of tidings: a defined text chooses today, a day ago, or N days, from temporary variables set in its triggers.
  const age = (dayVar, tmp) => [`set_temp_variable = { ${tmp} = global.zin_einar_clock }`, `subtract_from_temp_variable = { ${tmp} = ${dayVar} }`];
  const ageCases = (name, dayVar, tmp) => def(name, [
    [[...age(dayVar, tmp), `check_variable = { ${tmp} < 1 }`].join('\n'), `${name}_today`, 'today'],
    [[...age(dayVar, tmp), `check_variable = { ${tmp} < 2 }`].join('\n'), `${name}_one`, 'a day ago'],
    [age(dayVar, tmp).join('\n'), `${name}_days`, `[?${tmp}|0] days ago`]]);

  // ---------------------------------------------------------------------------------------------- the viewer's picture (triggers)
  const trail = not(`check_variable = { zin_watch_clarity < ${K('trail_line')} }`);
  const whisper = `check_variable = { zin_watch_clarity < ${K('trail_line')} }`;
  const fresh = 'zin_watch_trail_is_fresh = yes';
  const lost = 'has_global_flag = zin_einar_lost';
  const ghost = 'has_country_flag = zin_watch_on_ghost_trail';
  const seenIs = i => `check_variable = { zin_watch_seen_stop = ${i} }`;
  // Heard of stop n: the viewer's believed stop lies at or after n on the road (the visit order; ids are stable keys, K134).
  const orderOf = id => data.stops.find(s => s.id === id).order;
  const heard = id => `OR = {\n${data.stops.filter(s => s.order >= orderOf(id)).map(s => seenIs(s.id)).join('\n')}\n}`;

  // ============================================================================================ the frame
  const W = SIZE.w, H = SIZE.h;
  say('zin_road_title', 'The Road of [zin_loc_einar_title]');
  els.push(text('zin_road_title', 48, 10, W - 96, 30, 'zin_road_title', 'head', 'centre')); top('zin_road_title', 48, 10, W - 96, 30);
  els.push(L('buttonType', 'name = "zin_road_close"', `position = { x = ${W - 40} y = 8 }`, 'quadTextureSprite = "GFX_closebutton"', 'shortcut = "ESCAPE"', `pdx_tooltip = "${say('zin_road_close_tt', 'Close this window.')}"`));
  effects.set('zin_road_close_click', [`clr_country_flag = ${FLAG}`, `add_to_variable = { ${TICK} = 1 }`]);

  // ============================================================================================ the map: positions from data.stops (K134)
  const road = measureWindowRoad(data, roster);
  const M = MAPBOX.map;
  say('zin_road_sea_tt', 'A passage at sea on his road that we have word of.');
  say('zin_road_mark_tt', 'A place on his road that we have word of.');
  say('zin_road_ghost_tt', 'A false trail: someone wanted us to believe [zin_loc_einar] was here. Our tidings sit on it still.');
  say('zin_road_fog_tt', 'Nothing reliable reaches us from this place.');
  say('zin_road_dot_tt', 'The road between two places he has been, as far as we know.');
  say('zin_road_marker_tt', 'Our latest word, from [zin_road_seen_age], puts [zin_loc_einar] [zin_watch_seen_leg_text].');
  say('zin_road_strip_tt', 'The road as we believe it, from the ice of the north to the throne of Parim. Stones are the places we have word of; the cloud covers the places we know nothing of.');
  ageCases('zin_road_seen_age', 'zin_watch_seen_day', 'zin_road_age_seen');
  const mapKids = [], cloudKids = [];
  const MARK_HALF = CAP.markBox / 2, DOT_HALF = ART.GFX_zin_road_dot.size[0] / 2;
  // The trail dots of the legs (below the cloud and the marks): a leg shows once its far stop is heard of.
  road.legs.forEach((leg, li) => leg.dots.forEach((d, k) => {
    const id = `zin_road_dot_${li + 1}_${k + 1}`;
    mapKids.push(icon(id, d.x - DOT_HALF, d.y - DOT_HALF, 'GFX_zin_road_dot', { frame: d.frame, t: 'zin_road_dot_tt' }));
    when(id, [trail, heard(leg.to)].join('\n'));
  }));
  // The stops: the cloud over the unknown ones, the mark for the heard ones (or the ghost on a false trail), the marker where he is.
  road.stops.forEach((s, si) => {
    const n = s.id, sx = s.x, sy = s.y, cloud = `zin_road_stop_${n}_cloud`, heardId = `zin_road_stop_${n}_heard`, gh = `zin_road_stop_${n}_ghost`;
    // The cloud is centred on its stop but kept inside the map picture (a stop at the rim gets a cloud pushed in, never clipped).
    const fogS = ART.GFX_zin_road_fog.size;
    const cx = Math.min(INSET.w - fogS[0], Math.max(0, sx - fogS[0] / 2)), cy = Math.min(INSET.h - fogS[1], Math.max(0, sy - fogS[1] / 2));
    cloudKids.push(icon(cloud, cx, cy, 'GFX_zin_road_fog', { frame: (si % ART.GFX_zin_road_fog.frames) + 1, t: 'zin_road_fog_tt', transparent: true }));
    // Under the cloud: the stops not yet heard of on the Trail, and every stop but the believed one at Whisper.
    when(cloud, `OR = {\nAND = {\n${trail}\n${not(heard(n))}\n}\nAND = {\n${whisper}\n${not(seenIs(n))}\n}\n}`);
    mapKids.push(icon(heardId, sx - MARK_HALF, sy - MARK_HALF, 'GFX_zin_road_mark', { frame: s.kind === 'sea' ? 2 : 1, t: s.kind === 'sea' ? 'zin_road_sea_tt' : 'zin_road_mark_tt' }));
    when(heardId, [trail, heard(n), `NOT = { AND = { ${ghost} ${seenIs(n)} } }`].join('\n'));
    mapKids.push(icon(gh, sx - MARK_HALF, sy - MARK_HALF, 'GFX_zin_road_mark', { frame: 3, t: 'zin_road_ghost_tt' }));
    when(gh, [trail, ghost, seenIs(n)].join('\n'));
    // He is here: hung below the stop when the stop lies within 48 px of the top of the socket, else standing on it (fresh, old, Whisper).
    const my = sy < 48 ? sy + 8 : sy - MARKER_RISE, mx = sx - 16;
    [['fresh', [trail, fresh]], ['old', [trail, not(fresh)]], ['whisper', [whisper]]].forEach(([layer, layerTrig], fi) => {
      const id = `zin_road_stop_${n}_marker_${layer}`;
      mapKids.push(icon(id, mx, my, 'GFX_zin_road_marker', { frame: fi + 1, t: 'zin_road_marker_tt' }));
      when(id, [seenIs(n), ...layerTrig].join('\n'));
    });
  });
  els.push(icon('zin_road_map_edge', MAPBOX.edge.x, MAPBOX.edge.y, 'GFX_zin_road_map_edge', { transparent: true }));
  els.push(box('zin_road_map', M.x, M.y, M.w, M.h, 'GFX_zin_road_map', [...cloudKids, ...mapKids], ['clipping = yes']));
  top('zin_road_map', M.x, M.y, M.w, M.h);

  // ============================================================================================ the Company row (K133 addendum E; C6)
  // Nine sockets, each with the companion's first name under it (the roster's name, its loc key zin_co_<key> carries the full name). The ninth
  // socket shows "+N" when the company, envoys included, passes nine. Envoys count in the total beside the row (global.zin_watch_companions).
  // The company plate fills its painted band (round 7: the larger charms need its whole height).
  const CO = { x: 20, y: 423, w: 652, h: 76 };
  const { coSlots, coPitch } = CAP;
  const coKids = [];
  const firstName = r => r.name.split(' ')[0];
  const roster2 = company.roster;
  roster2.forEach(r => say(`zin_road_co_${r.key}`, firstName(r)));
  say('zin_road_blank', ' ');
  // The ninth socket shows "+" when the company passes nine; the total beside the row says how many (no temporary variable in the text).
  say('zin_road_co_more_text', '+');
  say('zin_road_co_tt', 'The companions who walk with him, in the order they joined him.');
  say('zin_road_co_total_head', 'With him');
  say('zin_road_co_total', '[?global.zin_watch_companions|0]');
  // The fellowship strap: one picture with nine hooks; an empty hook stays bare. Each companion hangs a charm of their own on their hook: the
  // charm strip's frame n is the companion of roster id n, chosen by the scripted GUI's properties (frame = the slot's element of
  // global.zin_company, as vanilla war_escalation and SOV_propaganda_campaigns do). The hooks are measured on the strap picture itself.
  const STRAP = { x: 4, y: 0 };
  coKids.push(icon('zin_road_company_strap', STRAP.x, STRAP.y, 'GFX_zin_road_strap', { t: 'zin_road_co_tt' }));
  const hooks = strapHooks(await loadImage(rawPath(ART.GFX_zin_road_strap.raw)), coSlots);
  const [charmW] = ART.GFX_zin_road_charm.size;
  if (ART.GFX_zin_road_charm.frames < roster2.length) throw new Error(`the charm strip has ${ART.GFX_zin_road_charm.frames} frames for ${roster2.length} companions`);
  roster2.forEach((r, i) => { if (r.id !== i + 1) throw new Error(`charm frame ${i + 1} is drawn for roster id ${i + 1}, but ${r.key} has id ${r.id}`); });
  for (let k = 1; k <= coSlots; k++) {
    const idx = k - 1, h = hooks[idx];
    const cases = roster2.map(r => [[`check_variable = { global.zin_company^num > ${idx} }`, `check_variable = { global.zin_company^${idx} = ${r.id} }`].join('\n'), `zin_road_co_${r.key}`]);
    cases.push([null, 'zin_road_blank']);
    const shown = say(`zin_road_co_show_${k}`, def(`zin_road_co_name_${k}`, cases));
    // The charm's loop (the top of its frame) sits on the hook's lowest point, centred on the hook.
    const id = `zin_road_co_charm_${k}`;
    coKids.push(icon(id, STRAP.x + h.x - Math.round(charmW / 2), STRAP.y + h.tip - CHARM_LOOP_OVERLAP, 'GFX_zin_road_charm', { frame: 1, t: shown }));
    when(id, `check_variable = { global.zin_company^num > ${idx} }`);
    props.set(id, { frame: `global.zin_company^${idx}` });
  }
  // More than nine: a "+" beside the last hook; the total beside the row says how many.
  const last = hooks[coSlots - 1];
  coKids.push(text('zin_road_co_more', STRAP.x + last.x + Math.round(charmW / 2) + 2, STRAP.y + last.tip - 4, 16, 20, 'zin_road_co_more_text', 'mid', 'left', 'zin_road_co_tt'));
  when('zin_road_co_more', `check_variable = { global.zin_watch_companions > ${coSlots} }`);
  coKids.push(text('zin_road_co_total_head_text', 432, 4, 64, 18, 'zin_road_co_total_head', 'small', 'centre', 'zin_road_co_tt'));
  coKids.push(icon('zin_road_co_tally', 440, 24, 'GFX_zin_road_tally', { t: 'zin_road_co_tt' }));
  coKids.push(text('zin_road_co_total_text', 458, 28, 34, 30, 'zin_road_co_total', 'section', 'centre', 'zin_road_co_tt'));
  // The Following: a count seal (the bands pledged, global.zin_following_bands) and one line.
  say('zin_road_following_tt', 'The Following: those who have pledged themselves to him, by the deeds that moved their people. The count is the bands pledged.');
  const bandCap = company.constants.band_cap;
  const foCount = def('zin_road_fo_count', [
    ...Array.from({ length: bandCap }, (_, i) => bandCap - i).map(k => [`check_variable = { global.zin_following_bands^num = ${k} }`, `zin_road_fo_n_${k}`, String(k)]),
    [null, 'zin_road_fo_n_0', '0']]);
  // The count is part of the sentence (a lone number under the pole read as stray in the capture of 15 November).
  const foLine = def('zin_road_fo_line', [
    [`check_variable = { global.zin_following_bands^num = 1 }`, 'zin_road_fo_line_one', 'One band has pledged itself to him.'],
    [`check_variable = { global.zin_following_bands^num > 1 }`, 'zin_road_fo_line_some', `${foCount} bands have pledged themselves to him.`],
    [null, 'zin_road_fo_line_none', 'No band pledged yet.']]);
  // The Following: the pennant pole, centred in its column between the With him count and the text.
  const POLE_COL = { x: 498, w: 50 };
  coKids.push(icon('zin_road_following_pole', POLE_COL.x + Math.round((POLE_COL.w - ART.GFX_zin_road_pole.size[0]) / 2), Math.round((CO.h - ART.GFX_zin_road_pole.size[1]) / 2), 'GFX_zin_road_pole', { t: 'zin_road_following_tt' }));
  coKids.push(text('zin_road_following_head', 552, 2, 98, 18, say('zin_road_following_head', 'The Following'), 'small', 'left', 'zin_road_following_tt'));
  coKids.push(text('zin_road_following_line', 552, 20, 98, 50, say('zin_road_following_line', foLine), 'small', 'left', 'zin_road_following_tt'));
  els.push(box('zin_road_company', CO.x, CO.y, CO.w, CO.h, 'GFX_zin_cha_inset_small', coKids));
  top('zin_road_company', CO.x, CO.y, CO.w, CO.h);

  // ============================================================================================ the actions (Aid, Bend, Strike; the Captive for a captor)
  // The active face and the locked face share their bounds, the active one carries the click and the locked one the reason. The engine has
  // no effect that opens a decision category, so a family button closes the window and its tooltip names the category to open in decisions.
  const AC = { x: 20, y: 513, w: 652, h: 44 }, slotW = ART.GFX_zin_road_family.size[0];
  def('zin_road_act_reason', [
    ['NOT = { has_global_flag = zin_einar_awake }', 'zin_road_reason_asleep', 'No one walks the road yet.'],
    [not('zin_watch_road_open = yes'), 'zin_road_reason_closed', '[zin_loc_einar_start] is held captive or lost. His road is closed to us.'],
    [null, 'zin_road_reason_host', '[zin_loc_einar_start] leads a host now. Small acts on his road no longer reach him.']]);
  def('zin_road_strike_reason', [
    [not('zin_watch_can_act = yes'), 'zin_road_strike_reason_act', '[zin_road_act_reason]'],
    [null, 'zin_road_reason_mark', `Our preparations are not enough: §Y[?zin_watch_mark|0]§! of ${C.mark_strike}. Shadowing him on this leg raises them.`]]);
  const fam = [
    { k: 'aid', label: 'Aid', cat: data.t3.categories.zin_watch_aid.name, can: 'zin_watch_can_act = yes', reason: 'zin_road_act_reason', slot: 0 },
    { k: 'bend', label: 'Bend', cat: data.t3.categories.zin_watch_bend.name, can: 'zin_watch_can_act = yes', reason: 'zin_road_act_reason', slot: 1 },
    // Strike is shown to every realm but a captor; The Captive is shown to a captor alone, in the same slot.
    { k: 'strike', label: 'Strike', cat: data.t4.categories.zin_watch_strike.name, can: 'zin_watch_can_strike = yes', reason: 'zin_road_strike_reason', slot: 2, notCaptor: true },
    { k: 'captive', label: 'The Captive', cat: data.t4.categories.zin_watch_captive.name, captor: true, slot: 2 }];
  const SLOTS = 3, SLOT_GAP = 8;
  const actKids = [];
  fam.forEach(f => {
    // The faces stand together, centred, with a narrow gap: spread over the row, the gaps between them read as empty buttons (capture, 15 November).
    const id = `zin_road_${f.k}`, x = Math.round((AC.w - SLOTS * slotW - (SLOTS - 1) * SLOT_GAP) / 2) + f.slot * (slotW + SLOT_GAP);
    say(`${id}_button`, f.label);
    say(`${id}_tt`, `The acts of this family are decisions in the decisions view, under §Y${f.cat}§!. This closes the window.`);
    say(`${id}_label_text`, f.label);
    effects.set(`${id}_click`, [`clr_country_flag = ${FLAG}`, `add_to_variable = { ${TICK} = 1 }`]);
    const gate = f.notCaptor ? [not('zin_watch_is_captor = yes')] : [];
    const shownIf = f.captor ? ['zin_watch_is_captor = yes'] : [...gate];
    // The face, the overlay label and the locked face share one slot; the locked face sits exactly under its own button.
    actKids.push(L('buttonType', `name = "${id}"`, `position = { x = ${x} y = 2 }`, 'spriteType = "GFX_zin_road_family"', `pdx_tooltip = "${id}_tt"`));
    actKids.push(text(`${id}_label`, x, 8, slotW, 24, `${id}_label_text`, 'mid', 'centre'));
    if (f.captor) { when(id, shownIf.join('\n')); when(`${id}_label`, shownIf.join('\n')); vis.set(`${id}_click_enabled`, 'zin_watch_is_captor = yes'); return; }
    when(id, [f.can, ...gate].join('\n'));
    when(`${id}_label`, [f.can, ...gate].join('\n'));
    vis.set(`${id}_click_enabled`, f.can);
    say(`${id}_locked_tt`, `§R${f.label}§! is out of reach: [${f.reason}]`);
    say(`${id}_locked_label`, `§g${f.label}§!`);
    actKids.push(icon(`${id}_locked`, x, 2, 'GFX_zin_road_family_locked', { t: `${id}_locked_tt` }), text(`${id}_locked_text`, x, 8, slotW, 24, `${id}_locked_label`, 'mid', 'centre', `${id}_locked_tt`));
    when(`${id}_locked`, [not(f.can), ...gate].join('\n'));
    when(`${id}_locked_text`, [not(f.can), ...gate].join('\n'));
  });
  els.push(box('zin_road_actions', AC.x, AC.y, AC.w, AC.h, null, actKids));
  top('zin_road_actions', AC.x, AC.y, AC.w, AC.h);

  // ============================================================================================ the stranger (right column, top)
  const ST = { x: 712, y: 70, w: 380, h: 152 };
  const P = journey.portraits;
  // The picture: a hooded silhouette at Whisper, the stage face at the Trail (the journey's portraits by story state), an empty well when lost.
  // STAGE_PORTRAIT_INTERIM: the journey's portrait sprites (GFX_zin_portrait_zin_einar*) are not registered in the tree yet, so the faces draw
  // the silhouette. Set it to false once the portrait lane registers them; the states and their triggers stay the same.
  const faceOf = sprite => (STAGE_PORTRAIT_INTERIM ? 'GFX_zin_road_silhouette' : sprite);
  const looks = [
    ['crowned', faceOf(P.E7), 'has_global_flag = zin_einar_crowned'],
    ['maimed', faceOf(P.E6), 'has_global_flag = zin_einar_recovered\nhas_global_flag = zin_einar_cast_down'],
    ['armoured', faceOf(P.E5), 'OR = {\nhas_global_flag = zin_einar_restored\ncheck_variable = { global.zin_glo_state = 1 }\nhas_global_flag = zin_einar_armoured\n}'],
    ['wanderer', faceOf(P.E1), null]];
  say('zin_road_silhouette_tt', 'All we know is that a stranger of note walks the roads. Our picture is too thin to see his face.');
  say('zin_road_face_tt', 'The face our people describe, as he was seen on the road.');
  say('zin_road_lost_tt', 'No one knows where [zin_loc_einar] is. The road is empty.');
  const pic = [icon('zin_road_silhouette', 0, 0, 'GFX_zin_road_silhouette', { t: 'zin_road_silhouette_tt' })];
  when('zin_road_silhouette', [whisper, not(lost)].join('\n'));
  looks.forEach(([k, sprite, trig], i) => {
    const earlier = looks.slice(0, i).filter(l => l[2]).map(l => not(l[2].replace(/\n/g, ' ')));
    pic.push(icon(`zin_road_face_${k}`, 0, 0, sprite, { t: 'zin_road_face_tt' }));
    when(`zin_road_face_${k}`, [trail, not(lost), ...earlier, ...(trig ? [trig] : [])].join('\n'));
  });
  pic.push(icon('zin_road_lost', 0, 0, 'GFX_zin_road_silhouette', { t: 'zin_road_lost_tt' }));
  when('zin_road_lost', lost);
  const bandCases = [
    ['dark', 'check_variable = { zin_watch_clarity < 1 }'],
    ['faint', whisper],
    ['clear', `check_variable = { zin_watch_clarity < ${K('ghost_line')} }`],
    ['bright', `check_variable = { zin_watch_clarity < ${K('clarity_max')} }`],
    ['certain', null]];
  bandCases.forEach(([k, trig], i) => when(`zin_road_seal_${k}`, [...bandCases.slice(0, i).map(b => not(b[1])), ...(trig ? [trig] : [])].join('\n')));
  // the clarity bands' tones (docs/specs/04_mechanics/einar_watch.md, Clarity: from the Trail line the realm holds his trail, from the Ghost line no false
  // trail fools it): Dark is the crisis band, where nothing is known, Faint the warning band, below the Trail line; Clear, Bright and Certain are neutral
  // (owner answer 194; lib/value_colours.mjs). The word stands on the vellum card, so its box draws the ink face, where the code is drawn in ink.
  const CLARITY_TONE = { dark: 'crisis', faint: 'warning', clear: 'neutral', bright: 'neutral', certain: 'neutral' };
  def('zin_road_clarity_word', bandCases.map(([k, trig], i) => [i < bandCases.length - 1 ? trig : null, `zin_road_clarity_${k}`, val(k[0].toUpperCase() + k.slice(1), CLARITY_TONE[k])]));
  def('zin_road_legend', [[null, 'zin_road_legend_line', 'Heard [zin_road_seen_age].']]);
  say('zin_road_name_tt', 'What we know him by: [zin_loc_einar].');
  say('zin_road_clarity_tt', `How fresh and sure our picture of [zin_loc_einar] is: §Y[?zin_watch_clarity|0]§! of ${C.clarity_max}. From ${C.trail_line} we hold his trail: where he is and who walks with him. From ${C.ghost_line} no false trail fools us. Live threads raise it; without them it fades, and at 0 we lose him.`);
  say('zin_road_renown_tt', 'How far the tale of [zin_loc_einar] has spread, of 100. Every realm hears the same tale.');
  say('zin_road_regard_tt', `What [zin_loc_einar] thinks of us, from -100 to 100. From ${J.friend_regard} he counts us among his friends.`);
  say('zin_road_delay_tt', `Days his road has been held up, of at most ${J.delay_max}. Only a realm on his trail can measure it.`);
  say('zin_road_clarity_label', '§bClarity§!');
  say('zin_road_clarity_value', '§b[zin_road_clarity_word]§!');
  say('zin_road_renown', '§bRenown [?global.zin_einar_renown|0]§!');
  say('zin_road_regard', '§bRegard [?zin_einar_regard|0]§!');
  say('zin_road_delay', '§bDelay [?global.zin_einar_delay|0] days§!');
  const stranger = [
    // The portrait in its own walnut well (round 5): the picture is clipped to the well's bounds and the well is drawn over it.
    box('zin_road_portrait', 4, 4, 132, 146, null, pic, ['clipping = yes']),
    icon('zin_road_portrait_well', 4, 4, 'GFX_zin_road_well', { transparent: true }),
    text('zin_road_name', 144, 4, 232, 22, say('zin_road_name', '§b[zin_loc_einar_start]§!'), 'mid', 'centre', 'zin_road_name_tt'),
    ...bandCases.map(([k]) => icon(`zin_road_seal_${k}`, 144, 26, 'GFX_zin_road_seal', { frame: bandCases.findIndex(b => b[0] === k) + 1, t: 'zin_road_clarity_tt' })),
    text('zin_road_clarity_label', 216, 28, 160, 18, 'zin_road_clarity_label', 'small', 'left', 'zin_road_clarity_tt'),
    text('zin_road_clarity_value', 216, 46, 160, 24, 'zin_road_clarity_value', 'midInk', 'left', 'zin_road_clarity_tt'),
    text('zin_road_legend', 144, 90, 232, 14, say('zin_road_legend_text', '§b[zin_road_legend]§!'), 'small', 'left', 'zin_road_clarity_tt'),
    text('zin_road_renown', 144, 106, 232, 14, 'zin_road_renown', 'small', 'left', 'zin_road_renown_tt'),
    text('zin_road_regard', 144, 120, 232, 14, 'zin_road_regard', 'small', 'left', 'zin_road_regard_tt'),
    text('zin_road_delay', 144, 134, 232, 14, 'zin_road_delay', 'small', 'left', 'zin_road_delay_tt'),
  ];
  when('zin_road_delay', trail);
  els.push(box('zin_road_stranger', ST.x, ST.y, ST.w, ST.h, null, stranger));
  top('zin_road_stranger', ST.x, ST.y, ST.w, ST.h);

  // ============================================================================================ his deeds, as heard (right column, middle)
  // The watch keeps the last three tidings of a viewer (zin_watch_tid_*_1 to _3), so the list has three rows, newest first.
  const DE = { x: 708, y: 240, w: 388, h: 178 };
  const SOURCES = ['word from our own hall', 'word from our envoy at his side', 'word from our agents', 'word from the House', 'word from our listeners', 'word from our riders', 'a glimpse of far-sight', 'word bought or shared at the Fair', 'the answer to our asking', 'a rumour on the road'];
  if (SOURCES.length !== data.threads.length + 3) throw new Error('The tidings sources are the threads in data order plus three (bought, asked, rumour)');
  say('zin_road_deeds_tt', 'The last three tidings of him, newest first: where the word came from, where he was, and how old it is. Word travels: the farther the source, the older it is when it reaches us. A sold lie reads exactly like the truth.');
  say('zin_road_deeds_head', '§bHis deeds, as heard§!');
  say('zin_road_deeds_none', '§bNo word of [zin_loc_einar] has reached us yet.§!');
  const deedKids = [text('zin_road_deeds_head', 0, 8, DE.w, 24, 'zin_road_deeds_head', 'section', 'centre', 'zin_road_deeds_tt')];
  say('zin_road_tid_tt', 'Where the word came from, what it said and how old it is.');
  SOURCES.forEach((s, i) => say(`zin_road_src_${i + 1}`, s));
  for (let r = 1; r <= 3; r++) {
    const y = 32 + (r - 1) * 46, id = `zin_road_deed_${r}`;
    def(`zin_road_tid_src_${r}_text`, SOURCES.map((s, i) => [i < SOURCES.length - 1 ? `check_variable = { zin_watch_tid_src_${r} = ${i + 1} }` : null, `zin_road_src_${i + 1}`]));
    def(`zin_road_tid_leg_${r}_text`, [...data.legs.map(l => [`check_variable = { zin_watch_tid_leg_${r} = ${l.stage} }`, `zin_watch_leg_${l.stage}`]), [null, 'zin_watch_leg_unknown']]);
    ageCases(`zin_road_tid_age_${r}`, `zin_watch_tid_day_${r}`, `zin_road_age_tid_${r}`);
    say(`${id}_text`, `§b[zin_road_tid_src_${r}_text]§!: [zin_road_tid_leg_${r}_text].`);
    say(`${id}_age`, `§b[zin_road_tid_age_${r}]§!`);
    deedKids.push(
      text(`${id}_text`, 8, y, 276, 40, `${id}_text`, 'small', 'left', 'zin_road_tid_tt'),
      text(`${id}_age`, 288, y + 2, 96, 20, `${id}_age`, 'small', 'right', 'zin_road_tid_tt'));
    const has = `check_variable = { zin_watch_tid_src_${r} > 0 }`;
    when(`${id}_text`, has); when(`${id}_age`, has);
  }
  deedKids.push(text('zin_road_deeds_none', 8, 56, DE.w - 16, 40, 'zin_road_deeds_none', 'small', 'left'));
  when('zin_road_deeds_none', 'NOT = { check_variable = { zin_watch_tid_src_1 > 0 } }');
  els.push(box('zin_road_deeds', DE.x, DE.y, DE.w, DE.h, 'GFX_zin_cha_reading', deedKids));
  top('zin_road_deeds', DE.x, DE.y, DE.w, DE.h);

  // ============================================================================================ threads and other eyes (right column, bottom)
  const TH = { x: 708, y: 436, w: 388, h: 122 };
  const THREAD = {
    hearth: ['Our Hearth', 'He is our guest. We know where he is at once.'],
    envoy: ['Our Envoy', `One of our people walks with him. Word comes in ${C.delay_envoy} days.`],
    net: ['Our Agents', `Our agents in the realm that keeps him. Word comes in ${C.delay_net} days.`],
    house: ['The House', `A House of the First Light stands where he is (the Hidden Council only). Word comes in ${C.delay_house} days.`],
    listeners: ['Our Listeners', `Listeners we planted on his road. Word comes in ${C.delay_listeners} days.`],
    border: ['Our Riders', `Riders on the border of the realm that keeps him, or an escort we lent. Word comes in ${C.delay_border} days.`],
    seer: ['The Seer', 'Far-sight that glimpses him now and then. The glimpse is true, but rare.'],
  };
  say('zin_road_state_live', '§Glive§!'); say('zin_road_state_fray', '§Ofraying§!'); say('zin_road_state_cut', '§gcut§!');
  // Two headings in the heading face, light on the dark wood (round 5): Our threads over the thread row, Other eyes over the flags.
  // Each thread is its picture with its state cord beneath (round 6), one column of TH_PITCH each.
  // Round 7 (capture of 278aae927): the pictures grew to 42 px, so a column is 50 px and the flag grid below is one slot high.
  const TH_PIC = 18, TH_STATE = 60, TH_PITCH = 50, PIC_W = ART.GFX_zin_road_thread_pic.size[0], STATE_W = ART.GFX_zin_road_thread_state.size[0];
  if (ART.GFX_zin_road_thread_pic.frames !== data.threads.length) throw new Error('The thread pictures are one frame per thread of mech_watch.json');
  say('zin_road_threads_head', 'Our threads');
  say('zin_road_threads_tt', 'The threads that bring us word of him: the cord beneath each one is taut while it holds and the word is fresh, frayed when the word grows old, cut when the thread is lost.');
  const thKids = [text('zin_road_threads_head', 12, 0, 364, 22, 'zin_road_threads_head', 'section', 'left', 'zin_road_threads_tt')];
  data.threads.forEach((t, i) => {
    const [name, desc] = THREAD[t.key] ?? (() => { throw new Error(`No window text for thread ${t.key}`); })();
    const x = 12 + i * TH_PITCH + (TH_PITCH - STATE_W) / 2, id = `zin_road_thread_${t.key}`, live = `has_country_flag = zin_watch_thread_${t.key}`;
    def(`${id}_state`, [[[live, fresh].join('\n'), 'zin_road_state_live'], [[live, not(fresh)].join('\n'), 'zin_road_state_fray'], [null, 'zin_road_state_cut']]);
    say(`${id}_tt`, `${name}: ${desc} It is §Y[${id}_state]§!.`);
    thKids.push(icon(`${id}_pic`, x + (STATE_W - PIC_W) / 2, TH_PIC, 'GFX_zin_road_thread_pic', { frame: i + 1, t: `${id}_tt` }));
    thKids.push(icon(`${id}_lit`, x, TH_STATE, 'GFX_zin_road_thread_state', { frame: 1, t: `${id}_tt` }));
    thKids.push(icon(`${id}_fray`, x, TH_STATE, 'GFX_zin_road_thread_state', { frame: 2, t: `${id}_tt` }));
    thKids.push(icon(`${id}_dark`, x, TH_STATE, 'GFX_zin_road_thread_state', { frame: 3, t: `${id}_tt` }));
    when(`${id}_lit`, [live, fresh].join('\n'));
    when(`${id}_fray`, [live, not(fresh)].join('\n'));
    when(`${id}_dark`, not(live));
  });
  say('zin_road_eyes_head', 'Other eyes');
  say('zin_road_eyes_tt', 'Realms we have cause to think are watching him too: those we traded word with, those caught striking at him, the realms that kept him.');
  say('zin_road_eyes_none', 'We know of no one else who watches him.');
  thKids.push(text('zin_road_eyes_head', 12, 78, 364, 20, 'zin_road_eyes_head', 'section', 'left', 'zin_road_eyes_tt'));
  thKids.push(L('gridBoxType', 'name = "zin_road_eyes_grid"', 'position = { x = 12 y = 100 }', 'size = { width = 364 height = 22 }', 'slotsize = { width = 36 height = 22 }', 'max_slots_horizontal = 8', 'max_slots_vertical = 1', 'format = "UPPER_LEFT"'));
  thKids.push(text('zin_road_eyes_none', 12, 100, 364, 22, 'zin_road_eyes_none', 'small', 'left'));
  when('zin_road_eyes_none', 'NOT = { check_variable = { zin_watch_eyes^num > 0 } }');
  els.push(box('zin_road_threads', TH.x, TH.y, TH.w, TH.h, 'GFX_zin_cha_section', thKids));
  top('zin_road_threads', TH.x, TH.y, TH.w, TH.h);
  // The entry of the other-eyes grid: a realm's flag (the viewer's array zin_watch_eyes, eight at most, the watch's eyes_cap).
  say('zin_road_eye_tt', 'We have cause to think [This.GetNameDef] watches the road too.');
  const entry = box('zin_road_eye_entry', 0, 0, 36, 22, null, [
    L('iconType', 'name = "zin_road_eye_flag"', 'quadTextureSprite = "GFX_flag_small"', 'position = { x = 2 y = 2 }', 'pdx_tooltip = "zin_road_eye_tt"')]);
  props.set('zin_road_eye_flag', { image: '"[This.GetFlag]"' });

  // ============================================================================================ files
  // The panel place of lib/ui_layers.mjs: where the base screens open, in the top bar's layer, so a base screen opened later draws over it.
  const place = panelPlacement(W, H);
  const window = box(WINDOW, place.x, place.y, W, H, 'GFX_zin_road_bg', els, [`orientation = ${place.orientation}`, 'moveable = yes']);
  put('interface/zin_road.gui', `${comment("The Stranger's Road (modules/mech_einar_watch_gui.mjs; docs/specs/04_mechanics/einar_watch.md, K133 and K134; docs/plans/einar_watch/map_window_layout.md). Generated: do not edit.")}\nguiTypes = {\n${render([window, entry], 1)}\n}\n`);
  const scripted = L('scripted_gui', L(GUI,
    'context_type = player_context', `window_name = "${WINDOW}"`, panelParent(), `dirty = ${TICK}`, L('ai_enabled', 'always = no'),
    L('visible', `has_country_flag = ${FLAG}`, 'OR = { zin_watch_in_watch = yes zin_watch_is_captor = yes }'),
    L('effects', ...[...effects].map(([n, b]) => L(n, ...b))),
    L('triggers', ...[...vis].map(([n, b]) => L(n, ...b.split('\n')))),
    L('properties', ...[...props].map(([n, p]) => L(n, ...Object.entries(p).map(([a, v]) => `${a} = ${v}`)))),
    L('dynamic_lists', L('zin_road_eyes_grid', 'array = zin_watch_eyes', 'change_scope = yes', 'country_scope_entry_container = "zin_road_eye_entry"'))));
  put('common/scripted_guis/zin_road.txt', fileText(comment("The Stranger's Road: the viewer's own picture of the stranger (interface/zin_road.gui). Read-only; the clicks change only the open flag\nand raise the dirty variable zin_watch_ui_tick."), render(scripted)));
  put('common/scripted_localisation/zin_road.txt', fileText(comment("Texts of The Stranger's Road. Ages of tidings are computed in the triggers (temporary variables), as vanilla GetFiveYearPlanGoalCivFactoriesText does."), ...defined.map(d => render(d))));

  // The interim opener: a decision of the seek category, no cost, for every realm in the watch (and the captor), until the Aoaz bar entry.
  say('zin_watch_open_road', 'Our Picture of the Road');
  say('zin_watch_open_road_desc', 'Open or close our own picture of the road of [zin_loc_einar]: what we know, from whom, and how old it is.');
  const others = PANEL_FLAGS.filter(f => f !== FLAG).map(f => `clr_country_flag = ${f}`);
  put('common/decisions/zin_road.txt', fileText(comment("The opener of The Stranger's Road window until the Aoaz bar carries its sigil (modules/mech_einar_watch_gui.mjs)."), render(L('zin_watch_seek',
    L('zin_watch_open_road', 'icon = GFX_decision_zin_road_open', L('allowed', 'always = yes'),
      L('visible', 'is_ai = no', 'OR = { zin_watch_in_watch = yes zin_watch_is_captor = yes }'),
      'days_re_enable = 0',
      L('complete_effect', L('hidden_effect',
        L('if', `limit = { has_country_flag = ${FLAG} }`, `clr_country_flag = ${FLAG}`),
        L('else', ...others, `set_country_flag = ${FLAG}`),
        `add_to_variable = { ${TICK} = 1 }`)),
      L('ai_will_do', 'base = 0'))))));

  // ---------------------------------------------------------------------------------------------- sprites (final names, accepted art)
  // Each accepted picture is cut by code (resize only, none here: the raw sizes must equal size x frames), staged as the final DDS and registered
  // under its final name. A sprite without raw keeps its interim texture (the frames of the family buttons and the opener are not yet accepted).
  // One manifest line per shipped DDS (the asset gate reads art/source/<name>_manifest.json): the DDS, its accepted source under art/source and the op.
  const raw = {}, manifest = [], sha = b => createHash('sha256').update(b).digest('hex');
  for (const [name, a] of Object.entries(ART)) {
    if (!a.raw) continue;
    const img = await loadImage(rawPath(a.raw));
    if (img.w !== a.size[0] * a.frames || img.h !== a.size[1]) throw new Error(`${name}: ${a.raw} is ${img.w} x ${img.h}, expected ${a.size[0] * a.frames} x ${a.size[1]}`);
    const out = dds(fromRaw(img.data, img.w, img.h));
    staged.add(a.final, out);
    files.push(a.final);
    raw[name] = a.raw;
    manifest.push({ out: a.final, sha256: sha(out), source: `art/source/${a.raw}`, sourceSha256: sha(readFileSync(rawPath(a.raw))), sprite: name,
      ops: [a.frames > 1 ? `the accepted strip of ${a.frames} frames, unchanged (${img.w} x ${img.h})` : `the accepted picture, unchanged (${img.w} x ${img.h})`, 'dds a8r8g8b8'] });
  }
  const sprites = [];
  for (const [name, a] of Object.entries(ART)) {
    if (a.derived) { sprites.push(L('spriteType', `name = "${name}"`, `texturefile = "${a.final}"`)); continue; }
    if (a.raw) { sprites.push(L('spriteType', `name = "${name}"`, `texturefile = "${a.final}"`, ...(a.frames > 1 ? [`noOfFrames = ${a.frames}`] : []))); continue; }
    const i = a.interim;
    if (i.tile) sprites.push(L('corneredTileSpriteType', `name = "${name}"`, `size = { x = ${a.size[0]} y = ${a.size[1]} }`, `texturefile = "${i.tile}"`, `borderSize = { x = ${i.border} y = ${i.border} }`));
    else sprites.push(L('spriteType', `name = "${name}"`, `texturefile = "${i.tex}"`));
  }
  put('interface/zin_road.gfx', `${comment("Sprites of The Stranger's Road (modules/mech_einar_watch_gui.mjs). The accepted pictures are cut from their raw strips (ART in the module, the\nraw path of each); a strip of N frames is one spriteType with noOfFrames = N. The family buttons and the opener draw interim textures until their art is accepted.\nGFX_zin_road_map is the derived map base.")}\nspriteTypes = {\n${render(sprites, 1)}\n}\n`);
  staged.add('gfx/interface/zin/road/map_base.dds', await mapBaseDds());
  files.push('gfx/interface/zin/road/map_base.dds');
  // The map base is derived by code (data/assets/families.json, rule road_map_base); every other DDS has its manifest line.
  staged.add('art/source/road_art_manifest.json', Buffer.from(JSON.stringify({ generator: 'tools/content/modules/mech_einar_watch_gui.mjs', files: manifest.sort((x, y) => x.out.localeCompare(y.out, 'en')) }, null, 1) + '\n'));
  files.push('art/source/road_art_manifest.json');
  staged.loc('zin_road', loc.entries);
  files.push('localisation/english/zin_road_l_english.yml');
  return {
    files: files.sort(), window: WINDOW, scriptedGui: GUI, sprites: Object.keys(ART), localisation: loc.entries, elements: els.length,
    stops: road.stops, legs: road.legs, bar: BAR_ENTRY, rects, raw,
  };
}
