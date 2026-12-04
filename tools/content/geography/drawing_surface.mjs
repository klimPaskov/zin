// The owner's drawing read at full detail into the game frame: lettering removed (M1 of
// docs/plans/owner_review_20261105/map_rebuild.md), every registered sheet placed through its transform at the scan's own
// resolution, and land, sea, lakes, rivers and the drawn colour classes read from the cleaned drawing (M2). The drawing
// wins wherever a sheet draws; the approved layout decides only where no sheet draws.
//
// The private scan (docs/reference/originals/Erdae.png, 17,520 x 12,720) is read into memory only, one sheet at a time;
// where it is transparent the working mosaic (Erdae-working.jpg) is read instead. Nothing derived from the drawing's
// pixels is written to the repository: the command line writes numbers (shares, counts, agreement) to
// import/drawing_surface.json, and the land and class rasters as run-length rows to an output folder that defaults to the
// git-ignored .tmp/drawing_surface/. Previews that show the drawing are written only when --preview names a folder.
//
// Steps, all deterministic (no clock, no random numbers):
//   1 crop      per sheet the scan rectangle under its clip polygon (aoaz.sheets.json), padded by the widest filter;
//   2 lettering dark ink strokes (pencil and marker lettering, pencil outlines and frame lines). The local background
//               is a per-channel grey closing of the grain-smoothed picture (box blur over LETTERING.grainPx): over
//               windowPx it fills pencil strokes, over markerWindowPx the thick marker titles too. Ink is darker than
//               that background by dropMin in some channel and no lighter than inkLumMax, and either grey (chroma at
//               most inkChromaMax), a darker shade of a bright background's own hue (pencil over yellow highlighter
//               takes its tint: shade*), or, for the marker window, near black (markerLumMax, markerChromaMax); a
//               fainter fringe (fringeDrop, fringeChroma) joins a stroke it touches. A connected piece of dark (ink and
//               black crayon, gaps closed over fillPx) whose part an opening over blobWidthPx keeps is at least
//               blobShareMin of it is a drawn blob (a black island), and its ink near that part is drawing; a word
//               keeps only fragments and stays lettering. Bright seams (paper joins and rulings): pixels brighter than
//               a grey opening over seamWindowPx by seamRiseMin, nearly grey, in components at least seamLengthMin long
//               and on average at most seamWidthMax wide. The mask grows by haloPx and every masked pixel takes the
//               colour of the nearest unmasked pixel (no blending, so blue next to yellow never makes a false green);
//   3 classes   each cleaned scan pixel (box-blurred over READ.blurPx against the crayon grain) takes one colour class
//               (CLASSES, colourClass);
//   4 placement each world pixel of the 5,120 x 2,560 frame owned by the sheet (the import's own ownership rule:
//               highest order first, inside box and clip) takes the majority class of the scan pixels its footprint
//               covers. Sheets compose in priority order: the first sheet that draws a pixel decides it; unpainted
//               paper (`white`) draws nothing, so where no sheet draws the approved layout
//               (docs/reference/cleaned/Aoaz-clean-v3.png) decides land (`white` where paper shows there, else
//               `layout_land`), sea and lakes. No paper edge, clip or join can become a coast. Then land and sea are smoothed by a 3 x 3 majority and land classes by a 5 x 5 mode (smoothClasses);
//   5 water     drawn water thinner than RIVERS.maxWidthPx (removed by an opening) inside land is a drawn river (land);
//               a water component that touches neither the frame edge nor water no sheet owns is a lake; paper specks
//               left inside lakes and seas become water (despeckle);
//   5b moved    drawn pieces the clips cut off and the owner placed elsewhere (MOVED: the Nether, K87) are taken
//               whole from their sheet and placed by a shift;
//   6 measures  masked share per sheet, label anchors hit, land agreement per region with the approved layout,
//               every straight coast run (straightCoasts) and what touches each edge.
//
//   node tools/content/geography/drawing_surface.mjs [--drawing <png>] [--working <jpg>] [--out <dir>]
//        [--preview <dir>] [--sheets id,id]
//   node tools/content/geography/drawing_surface.mjs --features-only   (feature_surface.json from the last surface)
//   node tools/content/geography/drawing_surface.mjs --picture-only    (the picture, its palette and the base call from the
//        last surface, for the release TOOL names)
//   node tools/content/geography/drawing_surface.mjs --geography-only  (the map write's geography from the last surface,
//        after convert_for_import.mjs; private, .tmp/drawing_surface/geography.json)
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { isWaterColour } from './drawing_mask.mjs';
import { regionZones } from './repair_model.mjs';
import { fillRings, featureSurface, SURFACE } from './import_measures.mjs';
import { fbm1, hash01, hashString } from './geo_core.mjs';
import { parseLabels, SCAN_SHEETS, labelExpectation } from './sheet_registration.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(here, '../../..');
const DATA = path.join(here, '../data/geography');
export const DEFAULTS = Object.freeze({
  drawing: path.join(ROOT, 'docs/reference/originals/Erdae.png'),
  layout: path.join(ROOT, 'docs/reference/cleaned/Aoaz-clean-v3.png'),
  working: path.join(ROOT, 'docs/reference/originals/Erdae-working.jpg'),
  out: path.join(ROOT, '.tmp/drawing_surface'),
  measures: path.join(DATA, 'import/drawing_surface.json'),
  call: path.join(DATA, 'import/palette_call.json'),
  features: path.join(DATA, 'import/feature_surface.json'),
});
/** Workspace-relative paths the map write names (the mod folder is the workspace); the picture is git-ignored. */
export const CALL_PATHS = Object.freeze({ picture: '.tmp/drawing_surface/create_world_input.png', geography: '.tmp/drawing_surface/geography.json' });
/**
 * World edges for the map write (map rebuild M3, spec section 1): land that runs off the north or south edge reaches it
 * (polarPx 0); the east and west edges close the engine's wrap seam with an impassable wall of the land they meet
 * (HOI4 Agent Tools 4.9.0, ZR-24). `fallback` is the edge of the installed 4.8.0, which has no wall: `none` keeps the
 * drawing to the edge and warns about the open seam (previews only; the write waits for the wall).
 */
export const EDGE = Object.freeze({ wanted: { mode: 'wall', polarPx: 0, wallTerrain: 'auto' }, fallback: { mode: 'none' } });
/**
 * The installed HOI4 Agent Tools release the map write targets (runtime-v4130 on 9 November 2026). From 4.10.0 (ZR-27,
 * ZR-28) the call raises the painted ranges into the relief (RELIEF), keeps every drawn lake one province (LAKE_AREA)
 * and paints the impassable areas as `impassable_mountain` (IMPASSABLE_AREAS); before it the schema refuses all three.
 * From 4.12.0 the world drops the base game's continents (CONTINENTS) and impassable land joins no continent or region
 * across a wall or the seam. From 4.13.0 the wall seals the seam with impassable states and writes no adjacency
 * across the map (the 596 "World rim" rows of the 4.11.1 write, drawn as dashed lines over the whole map).
 */
export const TOOL = Object.freeze({ release: '4.15.0', saddleHeld: '4.11.1', continentsDropped: '4.12.0', seamWithoutAdjacency: '4.13.0', permanentSnow: '4.14.0', paintedSnowHeight: '4.15.0' });
export const toolAtLeast = v => { const a = TOOL.release.split('.').map(Number), b = v.split('.').map(Number); for (let k = 0; k < 3; k++) if (a[k] !== b[k]) return a[k] > b[k]; return true; };
/** Painted relief (M4): the drawn mountain, hills and volcano classes raised into the height map, slopes blurred over
 * falloffPx so they read natural; the tool's peaks (mountain 0.82, hills 0.27, volcano 0.9, impassable 0.95). */
export const RELIEF = Object.freeze({ painted: { falloffPx: 24 } });
/** Lake province area (M5): above the Hot Lake (26,193 px), so every drawn lake, the Great Lake too, is one province;
 * the tool's cap at 5,120 x 2,560 is (2,560 / 14)^2, about 33,400. */
export const LAKE_AREA = 27000;
/** The colour map's look (4.10.0): the calibrated profile, class colours varied by noise, hillshade and wetness as the base
 * game's are, instead of the legacy flat tint per kind (MAP_COLORMAP_RANGE). */
export const LOOK = 'vanilla-temperate';
/** The base game's continents (4.12.0): dropped, so the map lists only the continents the world generates. */
export const CONTINENTS = 'drop';
/** Permanent snow (4.14.0, the lead's capture of the Cold Lands' bright blue snow, 9 November 2026): the drawn snow is
 * ordinary land with seasonal snow except the outer 38 rows of the frame and the highest painted peaks, about 0.9% of
 * the land against the base game's 0.76% (the tool's defaults, 0.8 and 150, would keep 9.5%: the northern Cold Lands
 * lie inside latitude 0.8, and the painted relief lifts whole ranges above 150). */
export const PERMANENT_SNOW = Object.freeze({ iceCapLatitude: 0.97, peakHeight: 230 });
/** The painted relief's own snow line (4.15.0, the M11 write of 9 November 2026: 15.37% of the land under permanent
 * snow, 735,000 of its 804,575 pixels on painted mountains, volcanoes and impassable land above the tool's latitude curve
 * of 140 at the poles to 232 at the equator, which PERMANENT_SNOW does not reach): the painted line is held at least this
 * high (heightmap value; 255 or more puts no painted line). */
export const PAINTED_SNOW_HEIGHT = 250;
export const W = 5120, H = 2560;

/** Lettering and seam detection (scan pixels of the 17,520 x 12,720 scan; see the header, step 2). */
export const LETTERING = Object.freeze({
  grainPx: 7, windowPx: 25, markerWindowPx: 61, dropMin: 60, inkChromaMax: 30, inkLumMax: 175, markerLumMax: 70,
  markerChromaMax: 25, markerFringeLum: 40, fringeDrop: 0.5, fringeChroma: 15,
  shadeBgSatMin: 0.25, shadeBgValueMin: 200, shadeHueMax: 20, shadeValueMax: 0.7,
  fillPx: 9, blobWidthPx: 57, blobShareMin: 0.5,
  seamWindowPx: 41, seamRiseMin: 40, seamSatMax: 0.12, seamLengthMin: 160, seamWidthMax: 30,
  textGrainPx: 4, textLumMax: 40, glyphMinPx: 30, glyphMaxPx: 450, glyphFillMax: 0.65, glyphHeightRatio: 1.8,
  glyphGapRatio: 1.6, textMinGlyphs: 3, wordAspectMin: 2.5,
  haloPx: 5,
});
/** Classification and placement. */
export const READ = Object.freeze({ blurPx: 6 });
/** Water thinner than this (world pixels) inside land is a drawn river. */
export const RIVERS = Object.freeze({ maxWidthPx: 2 });

// ---------------------------------------------------------------------------------------------------- morphology
/**
 * One-dimensional running max or min over a centred window of `size` (odd) along rows or columns, borders replicated
 * (van Herk and Gil-Werman: three comparisons per pixel whatever the window).
 */
export function lineFilter(src, w, h, size, isMax, horizontal) {
  const out = new Uint8Array(w * h);
  const r = (size - 1) >> 1, n = horizontal ? w : h, lines = horizontal ? h : w, N = n + 2 * r;
  const p = new Uint8Array(N), g = new Uint8Array(N), hh = new Uint8Array(N);
  const op = isMax ? (a, b) => (a > b ? a : b) : (a, b) => (a < b ? a : b);
  for (let L = 0; L < lines; L++) {
    const base = horizontal ? L * w : L, step = horizontal ? 1 : w;
    for (let j = 0; j < N; j++) p[j] = src[base + Math.min(n - 1, Math.max(0, j - r)) * step];
    for (let j = 0; j < N; j++) g[j] = j % size === 0 ? p[j] : op(g[j - 1], p[j]);
    for (let j = N - 1; j >= 0; j--) hh[j] = j % size === size - 1 || j === N - 1 ? p[j] : op(hh[j + 1], p[j]);
    for (let i = 0; i < n; i++) out[base + i * step] = op(hh[i], g[i + size - 1]);
  }
  return out;
}
export const squareFilter = (c, w, h, size, isMax) => lineFilter(lineFilter(c, w, h, size, isMax, true), w, h, size, isMax, false);
/** Grey closing (max then min): fills dark features narrower than the window. */
export const closing = (c, w, h, size) => squareFilter(squareFilter(c, w, h, size, true), w, h, size, false);
/** Grey opening (min then max): removes bright features narrower than the window. */
export const opening = (c, w, h, size) => squareFilter(squareFilter(c, w, h, size, false), w, h, size, true);

/** 8-connected components of `mask` (labels -1 outside) with area, bounding box and maximum of `value` per component. */
export function components8(mask, w, h, value = null) {
  const labels = new Int32Array(w * h).fill(-1), stats = [];
  const queue = new Int32Array(w * h);
  for (let s = 0; s < mask.length; s++) {
    if (!mask[s] || labels[s] >= 0) continue;
    const id = stats.length, st = { area: 0, x0: w, y0: h, x1: -1, y1: -1, max: 0 };
    let head = 0, tail = 0;
    queue[tail++] = s; labels[s] = id;
    while (head < tail) {
      const c = queue[head++], x = c % w, y = (c - x) / w;
      st.area++;
      if (x < st.x0) st.x0 = x; if (x > st.x1) st.x1 = x; if (y < st.y0) st.y0 = y; if (y > st.y1) st.y1 = y;
      if (value && value[c] > st.max) st.max = value[c];
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const xx = x + dx, yy = y + dy;
        if ((!dx && !dy) || xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
        const n = yy * w + xx;
        if (mask[n] && labels[n] < 0) { labels[n] = id; queue[tail++] = n; }
      }
    }
    stats.push(st);
  }
  return { labels, stats };
}

// ---------------------------------------------------------------------------------------------------- colour
export const luminance = (r, g, b) => (299 * r + 587 * g + 114 * b) / 1000;
export function hsv(r, g, b) {
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), c = mx - mn;
  let h = 0;
  if (c) { if (mx === r) h = ((g - b) / c + 6) % 6; else if (mx === g) h = (b - r) / c + 2; else h = (r - g) / c + 4; h *= 60; }
  return { h, s: mx ? c / mx : 0, v: mx };
}

// ---------------------------------------------------------------------------------------------------- lettering (M1)
/** Split an RGB(A) buffer into three channel planes. */
export function planes(data, w, h, channels) {
  const out = [new Uint8Array(w * h), new Uint8Array(w * h), new Uint8Array(w * h)];
  for (let i = 0, o = 0; i < w * h; i++, o += channels) { out[0][i] = data[o]; out[1][i] = data[o + 1]; out[2][i] = data[o + 2]; }
  return out;
}
/**
 * The lettering mask of an RGB picture (`rgb`: three planes): 1 dark ink stroke, 2 bright seam, 0 drawing, before the
 * halo. Returns the mask and the counts of each kind and of the ink pixels kept as drawn blobs.
 */
export function letteringMask(rgb, w, h, opts = LETTERING) {
  const n = w * h, mask = new Uint8Array(n);
  // the local background: the brightest smoothed crayon within a window (grain averaged first, so a paper speck in dark
  // crayon does not count as background); the pencil window fills pencil strokes only, the marker window the thick
  // black marker titles as well
  const blur = rgb.map(c => boxBlur(c, w, h, opts.grainPx));
  const bgPencil = blur.map(c => closing(c, w, h, opts.windowPx));
  const bgMarker = blur.map(c => closing(c, w, h, opts.markerWindowPx));
  const lum = new Uint8Array(n), strong = new Uint8Array(n), weak = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    const r = rgb[0][i], g = rgb[1][i], b = rgb[2][i];
    const L = luminance(r, g, b);
    lum[i] = Math.round(L);
    if (L > opts.inkLumMax) continue;
    const chroma = Math.max(r, g, b) - Math.min(r, g, b);
    const dropP = Math.max(bgPencil[0][i] - r, bgPencil[1][i] - g, bgPencil[2][i] - b);
    const dropM = Math.max(bgMarker[0][i] - r, bgMarker[1][i] - g, bgMarker[2][i] - b);
    // pencil takes the tint of the crayon under it: grey, or a darker shade of the background's own hue
    const br = bgPencil[0][i], bgg = bgPencil[1][i], bb = bgPencil[2][i];
    const bh = hsv(br, bgg, bb), ph = hsv(r, g, b);
    const hueGap = Math.min(Math.abs(bh.h - ph.h), 360 - Math.abs(bh.h - ph.h));
    const shade = bh.s >= opts.shadeBgSatMin && bh.v >= opts.shadeBgValueMin && !isWaterColour(br, bgg, bb) && hueGap <= opts.shadeHueMax && ph.v <= opts.shadeValueMax * bh.v;
    const grey = chroma <= opts.inkChromaMax, greyish = chroma <= opts.inkChromaMax + opts.fringeChroma;
    const marker = L <= opts.markerLumMax && chroma <= opts.markerChromaMax;
    if ((dropP >= opts.dropMin * opts.fringeDrop && (greyish || shade)) || (dropM >= opts.dropMin * opts.fringeDrop && L <= opts.markerLumMax + opts.markerFringeLum && greyish)) weak[i] = 1;
    if ((dropP >= opts.dropMin && (grey || shade)) || (dropM >= opts.dropMin && marker)) strong[i] = 1;
  }
  // hysteresis: the fainter fringe of a stroke joins it
  const wc = components8(weak, w, h, strong);
  for (let i = 0; i < n; i++) if (wc.labels[i] >= 0 && wc.stats[wc.labels[i]].max) mask[i] = 1;
  // drawn blobs (black islands, dark patches) are thicker than any stroke: within each connected piece of ink (gaps
  // of the crayon grain closed over fillPx), the part an opening over blobWidthPx keeps is drawing when it holds at
  // least blobShareMin of the piece; a word, whose thick joints survive the opening only in fragments, stays lettering
  // the pieces are of everything dark (ink and black crayon), so a black island and the edge of it that reads as ink
  // against the sea are one piece
  const dark = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    if (mask[i]) { dark[i] = 255; continue; }
    const r = rgb[0][i], g = rgb[1][i], b = rgb[2][i];
    if (lum[i] <= opts.markerLumMax + opts.markerFringeLum && Math.max(r, g, b) - Math.min(r, g, b) <= opts.inkChromaMax + opts.fringeChroma) dark[i] = 255;
  }
  const filled = closing(dark, w, h, opts.fillPx);
  const core = opening(filled, w, h, opts.blobWidthPx);
  const pieces = components8(filled, w, h);
  const coreIn = new Uint32Array(pieces.stats.length);
  for (let i = 0; i < n; i++) if (core[i] && pieces.labels[i] >= 0) coreIn[pieces.labels[i]]++;
  // the rim of a rounded blob that the square opening misses lies within half a window of what it keeps
  const near = squareFilter(core, w, h, opts.blobWidthPx, true);
  let blobPx = 0;
  for (let i = 0; i < n; i++) {
    const l = pieces.labels[i];
    if (!mask[i] || !near[i] || l < 0 || coreIn[l] < opts.blobShareMin * pieces.stats[l].area) continue;
    mask[i] = 0; blobPx++;
  }
  // marker words over dark crayon: the letters stay in the blob test, but they form a row of glyph-sized pieces
  const textDark = new Uint8Array(n);
  {
    const tb = rgb.map(c => boxBlur(c, w, h, opts.textGrainPx));
    for (let i = 0; i < n; i++) {
      const r = tb[0][i], g = tb[1][i], bl = tb[2][i], chroma = Math.max(r, g, bl) - Math.min(r, g, bl);
      const drop = Math.max(bgMarker[0][i] - r, bgMarker[1][i] - g, bgMarker[2][i] - bl);
      if (chroma <= opts.markerChromaMax && (luminance(r, g, bl) <= opts.textLumMax || drop >= opts.dropMin)) textDark[i] = 1;
    }
  }
  const text = markerText(textDark, w, h, opts);
  let textPx = 0;
  for (let i = 0; i < n; i++) if (text[i] && mask[i] !== 1) { mask[i] = 1; textPx++; }
  // bright seams
  const open = opening(lum, w, h, opts.seamWindowPx);
  const seam = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    if (mask[i] || lum[i] - open[i] < opts.seamRiseMin) continue;
    const r = rgb[0][i], g = rgb[1][i], b = rgb[2][i], mx = Math.max(r, g, b);
    if ((mx ? (mx - Math.min(r, g, b)) / mx : 0) <= opts.seamSatMax) seam[i] = 1;
  }
  const sc = components8(seam, w, h);
  // a seam is a long thin line: at least seamLengthMin long and on average at most seamWidthMax wide (the bright grain
  // of silver or white crayon forms wide networks, not lines)
  const long = sc.stats.map(st => { const len = Math.max(st.x1 - st.x0, st.y1 - st.y0) + 1; return len >= opts.seamLengthMin && st.area <= opts.seamWidthMax * len; });
  for (let i = 0; i < n; i++) if (sc.labels[i] >= 0 && long[sc.labels[i]]) mask[i] = 2;
  let inkPx = 0, seamPx = 0;
  for (let i = 0; i < n; i++) { if (mask[i] === 1) inkPx++; else if (mask[i] === 2) seamPx++; }
  return { mask, inkPx, seamPx, blobPx, textPx };
}
/**
 * Thick lettering over any background, dark crayon included. `dark` holds the grey pixels of the smoothed picture
 * (textGrainPx box blur, chroma at most markerChromaMax) that are near black (textLumMax) or darker than the marker
 * background by dropMin (letteringMask builds it); they form pieces, and a piece is a
 * glyph when its box is glyph-sized (glyphMinPx to glyphMaxPx high or wide) and it fills at most glyphFillMax of its box
 * (a letter is strokes; a drawn island is solid). Glyphs of like height (within glyphHeightRatio) whose centres lie
 * within glyphGapRatio of their height are linked; a chain of at least textMinGlyphs glyphs is text, and so is a piece
 * of touching letters (glyph-high and at least wordAspectMin times as long, not solid). Returns the mask
 * of the text's pixels.
 */
export function markerText(dark, w, h, opts = LETTERING) {
  const n = w * h;
  const { labels, stats } = components8(dark, w, h);
  const glyphs = [], words = new Set();
  stats.forEach((st, k) => {
    const gw = st.x1 - st.x0 + 1, gh = st.y1 - st.y0 + 1, big = Math.max(gw, gh), small = Math.min(gw, gh);
    if (st.area > opts.glyphFillMax * gw * gh || small < opts.glyphMinPx / 2) return;
    // touching letters make one word-shaped piece: glyph-high, several glyphs long, strokes not solid
    if (small > opts.glyphMaxPx) return;
    if (big >= opts.wordAspectMin * small) words.add(k);
    else if (big > opts.glyphMaxPx || big < opts.glyphMinPx) return;
    // a word piece also links to the glyphs beside it, by its height
    glyphs.push({ k, cx: (st.x0 + st.x1) / 2, cy: (st.y0 + st.y1) / 2, size: words.has(k) ? small : big });
  });
  const parent = glyphs.map((_, i) => i);
  const find = i => { while (parent[i] !== i) { parent[i] = parent[parent[i]]; i = parent[i]; } return i; };
  const sorted = glyphs.map((g, i) => i).sort((p, q) => glyphs[p].cx - glyphs[q].cx || p - q);
  for (let a = 0; a < sorted.length; a++) {
    const A = glyphs[sorted[a]];
    for (let c = a + 1; c < sorted.length; c++) {
      const B = glyphs[sorted[c]];
      if (B.cx - A.cx > opts.glyphGapRatio * opts.glyphMaxPx) break;
      const size = Math.max(A.size, B.size), ratio = Math.max(A.size, B.size) / Math.min(A.size, B.size);
      if (ratio > opts.glyphHeightRatio || Math.hypot(B.cx - A.cx, B.cy - A.cy) > opts.glyphGapRatio * size) continue;
      parent[find(sorted[a])] = find(sorted[c]);
    }
  }
  const chain = new Map();
  glyphs.forEach((g, i) => { const r = find(i); chain.set(r, (chain.get(r) ?? 0) + 1); });
  const isText = new Uint8Array(stats.length);
  glyphs.forEach((g, i) => { if (chain.get(find(i)) >= opts.textMinGlyphs) isText[g.k] = 1; });
  for (const k of words) isText[k] = 1;
  const out = new Uint8Array(n);
  for (let i = 0; i < n; i++) if (labels[i] >= 0 && isText[labels[i]]) out[i] = 1;
  return out;
}
/** Grow a 0/1 (or 0/k) mask by `r` pixels (square). */
export function growMask(mask, w, h, r) {
  if (r <= 0) return mask.map(v => (v ? 1 : 0));
  const m = mask.map(v => (v ? 255 : 0));
  return squareFilter(m, w, h, 2 * r + 1, true).map(v => (v ? 1 : 0));
}
/**
 * Fill every masked pixel with the colour of the nearest unmasked pixel (two-pass propagation of the nearest source,
 * ties to the first neighbour in scan order). `rgb` planes are filled in place; returns the number of pixels left
 * without a source (only when everything is masked).
 */
export function inpaintNearest(rgb, mask, w, h) {
  const n = w * h, src = new Int32Array(n).fill(-1);
  for (let i = 0; i < n; i++) if (!mask[i]) src[i] = i;
  const d2 = (i, s) => { const x = i % w, y = (i - x) / w, sx = s % w, sy = (s - sx) / w; return (x - sx) * (x - sx) + (y - sy) * (y - sy); };
  const relax = (i, j) => { const s = src[j]; if (s < 0) return; if (src[i] < 0 || d2(i, s) < d2(i, src[i])) src[i] = s; };
  for (let pass = 0; pass < 2; pass++) {
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x;
      if (!mask[i]) continue;
      if (x > 0) relax(i, i - 1);
      if (y > 0) { relax(i, i - w); if (x > 0) relax(i, i - w - 1); if (x + 1 < w) relax(i, i - w + 1); }
    }
    for (let y = h - 1; y >= 0; y--) for (let x = w - 1; x >= 0; x--) {
      const i = y * w + x;
      if (!mask[i]) continue;
      if (x + 1 < w) relax(i, i + 1);
      if (y + 1 < h) { relax(i, i + w); if (x + 1 < w) relax(i, i + w + 1); if (x > 0) relax(i, i + w - 1); }
    }
  }
  let left = 0;
  for (let i = 0; i < n; i++) {
    if (!mask[i]) continue;
    const s = src[i];
    if (s < 0) { left++; continue; }
    rgb[0][i] = rgb[0][s]; rgb[1][i] = rgb[1][s]; rgb[2][i] = rgb[2][s];
  }
  return left;
}

// ---------------------------------------------------------------------------------------------------- classes (M2)
/**
 * The drawn colour classes, with the terrain each colour stands for on the owner's sheets. Codes are the raster values;
 * `land` says whether the class is land. `white` is unpainted paper (the paper is the snow of the sheets): it is land
 * only where the approved layout has land. `layout_land` marks land no sheet draws (the approved layout's fill).
 */
export const CLASSES = Object.freeze([
  { code: 0, id: 'sea', land: false, terrain: 'sea' },
  { code: 1, id: 'lake', land: false, terrain: 'lake' },
  { code: 2, id: 'river', land: true, terrain: 'river (drawn water line inside land)' },
  { code: 3, id: 'white', land: true, terrain: 'snow and ice' },
  { code: 4, id: 'grey', land: true, terrain: 'mountains, stone and bare rock' },
  { code: 5, id: 'black', land: true, terrain: 'black waste' },
  { code: 6, id: 'brown', land: true, terrain: 'hills and ranges (brown crayon)' },
  { code: 7, id: 'yellow', land: true, terrain: 'desert' },
  { code: 8, id: 'orange', land: true, terrain: 'red desert and badlands' },
  { code: 9, id: 'red', land: true, terrain: 'lava, fire and red ground' },
  { code: 10, id: 'khaki', land: true, terrain: 'dry plains and steppe' },
  { code: 11, id: 'light_green', land: true, terrain: 'grassland and plains' },
  { code: 12, id: 'green', land: true, terrain: 'forest' },
  { code: 13, id: 'teal', land: true, terrain: 'wet green: marsh or jungle' },
  { code: 14, id: 'purple', land: true, terrain: 'magical forest' },
  { code: 15, id: 'pink', land: true, terrain: 'pink and mauve ground' },
  { code: 16, id: 'layout_land', land: true, terrain: 'land no sheet draws (the approved layout decides)' },
  { code: 17, id: 'brown_range', land: true, terrain: 'a long narrow brown band: a drawn range (M4)' },
]);
export const CLASS = Object.freeze(Object.fromEntries(CLASSES.map(c => [c.id, c.code])));
export const isLandClass = Object.freeze(CLASSES.map(c => c.land));
/** The colour class of one cleaned crayon colour (the water test is the project's pencil classifier). */
export function colourClass(r, g, b) {
  if (isWaterColour(r, g, b)) return CLASS.sea;
  const { h, s, v } = hsv(r, g, b), L = luminance(r, g, b);
  if ((L < 70 && s < 0.45) || (L < 95 && s < 0.3)) return CLASS.black;
  if (s < 0.1 && L > 225) return CLASS.white;
  if (s < 0.12) return CLASS.grey;
  if (h >= 258 && h < 335) return s < 0.3 && L > 140 ? CLASS.pink : CLASS.purple;
  if (h >= 335 || h < 15) return L > 175 && s < 0.45 ? CLASS.pink : v < 170 || s < 0.5 ? CLASS.brown : CLASS.red;
  if (h < 42) return v < 170 || s < 0.3 ? CLASS.brown : CLASS.orange;
  if (h < 70) return v >= 200 && s >= 0.2 ? CLASS.yellow : CLASS.khaki;
  if (h < 85) return s < 0.3 ? CLASS.khaki : CLASS.light_green;
  if (h < 160) return L > 165 && s < 0.6 ? CLASS.light_green : CLASS.green;
  return CLASS.teal;
}
/** Box blur of one plane over (2r+1)^2, borders replicated. */
export function boxBlur(c, w, h, r) {
  if (r <= 0) return c.slice();
  const k = 2 * r + 1, tmp = new Uint16Array(w * h), out = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) {
    let s = 0;
    for (let j = -r; j <= r; j++) s += c[y * w + Math.min(w - 1, Math.max(0, j))];
    for (let x = 0; x < w; x++) {
      tmp[y * w + x] = s;
      s += c[y * w + Math.min(w - 1, x + r + 1)] - c[y * w + Math.max(0, x - r)];
    }
  }
  for (let x = 0; x < w; x++) {
    let s = 0;
    for (let j = -r; j <= r; j++) s += tmp[Math.min(h - 1, Math.max(0, j)) * w + x];
    for (let y = 0; y < h; y++) {
      out[y * w + x] = Math.round(s / (k * k));
      s += tmp[Math.min(h - 1, y + r + 1) * w + x] - tmp[Math.max(0, y - r) * w + x];
    }
  }
  return out;
}
/** Class per pixel of cleaned planes. */
export function classifyPlanes(rgb, w, h, blurPx = READ.blurPx) {
  const b = rgb.map(c => boxBlur(c, w, h, blurPx)), out = new Uint8Array(w * h);
  for (let i = 0; i < out.length; i++) out[i] = colourClass(b[0][i], b[1][i], b[2][i]);
  return out;
}

// ---------------------------------------------------------------------------------------------------- placement (M2)
const affineOf = s => (s.affine ? s.affine : [s.scale[0], 0, s.target[0] - s.scale[0] * s.anchor[0], 0, s.scale[1], s.target[1] - s.scale[1] * s.anchor[1]]);
function invert(a) { const det = a[0] * a[4] - a[1] * a[3]; const ia = a[4] / det, ib = -a[1] / det, id = -a[3] / det, ie = a[0] / det; return [ia, ib, -(ia * a[2] + ib * a[5]), id, ie, -(id * a[2] + ie * a[5])]; }
/** The scan rectangle (pixels) a sheet reads: the bounding box of its clip (else its box), padded by `pad`, clamped. */
export function sheetCrop(s, scan, pad) {
  const pts = s.clip ?? [[s.box[0], s.box[1]], [s.box[2], s.box[3]]];
  const xs = pts.map(p => Math.max(s.box[0], Math.min(s.box[2], p[0]))), ys = pts.map(p => Math.max(s.box[1], Math.min(s.box[3], p[1])));
  const left = Math.max(0, Math.floor(Math.min(...xs) * scan.width) - pad), top = Math.max(0, Math.floor(Math.min(...ys) * scan.height) - pad);
  const right = Math.min(scan.width, Math.ceil(Math.max(...xs) * scan.width) + pad), bottom = Math.min(scan.height, Math.ceil(Math.max(...ys) * scan.height) + pad);
  return { left, top, width: right - left, height: bottom - top };
}
/**
 * Place one sheet's per-scan-pixel classes into the world: every world pixel the sheet owns takes the majority class
 * of the scan pixels inside its footprint (the world pixel mapped back through the inverse transform; ties to the
 * lower class code). `pick`, when given, receives (worldIndex, scanIndex of the footprint centre) for previews.
 */
export function placeSheet({ sheet, k, owner, crop, scan, cls, out, masked = null, maskedOut = null, pick = null, w = W, h = H }) {
  const inv = invert(affineOf(sheet));
  const counts = new Uint32Array(CLASSES.length);
  // footprint half extents in scan pixels (the inverse Jacobian's absolute row sums over half a world pixel)
  const hx = 0.5 * (Math.abs(inv[0]) / w + Math.abs(inv[1]) / h) * scan.width, hy = 0.5 * (Math.abs(inv[3]) / w + Math.abs(inv[4]) / h) * scan.height;
  let placed = 0, maskedWorld = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x;
    if (owner[i] !== k) continue;
    const wx = (x + 0.5) / w, wy = (y + 0.5) / h;
    const dx = (inv[0] * wx + inv[1] * wy + inv[2]) * scan.width - crop.left, dy = (inv[3] * wx + inv[4] * wy + inv[5]) * scan.height - crop.top;
    const x0 = Math.max(0, Math.floor(dx - hx)), x1 = Math.min(crop.width - 1, Math.max(x0, Math.ceil(dx + hx) - 1));
    const y0 = Math.max(0, Math.floor(dy - hy)), y1 = Math.min(crop.height - 1, Math.max(y0, Math.ceil(dy + hy) - 1));
    counts.fill(0);
    let m = 0, nn = 0;
    for (let yy = y0; yy <= y1; yy++) for (let xx = x0; xx <= x1; xx++) { const s = yy * crop.width + xx; counts[cls[s]]++; nn++; if (masked && masked[s]) m++; }
    let best = 0;
    for (let c = 1; c < counts.length; c++) if (counts[c] > counts[best]) best = c;
    out[i] = best;
    if (maskedOut && m * 2 > nn) { maskedOut[i] = 1; maskedWorld++; }
    placed++;
    if (pick) pick(i, Math.min(crop.height - 1, Math.max(0, Math.round(dy))) * crop.width + Math.min(crop.width - 1, Math.max(0, Math.round(dx))));
  }
  return { placed, maskedWorld };
}
/** The approved layout's colours (docs/reference/cleaned/Aoaz-clean-v3.png): its sea and its lakes; every other colour is land. */
export const LAYOUT = Object.freeze({ sea: [20, 60, 200], lake: [40, 170, 240] });
export const LAYOUT_SEA = 0, LAYOUT_LAKE = 1, LAYOUT_LAND = 2;
/** The approved layout's surface per world pixel from its RGB picture: LAYOUT_SEA, LAYOUT_LAKE or LAYOUT_LAND. */
export function layoutSurface(rgb, n = W * H, colours = LAYOUT) {
  const out = new Uint8Array(n);
  const is = (i, c) => rgb[i * 3] === c[0] && rgb[i * 3 + 1] === c[1] && rgb[i * 3 + 2] === c[2];
  for (let i = 0; i < n; i++) out[i] = is(i, colours.sea) ? LAYOUT_SEA : is(i, colours.lake) ? LAYOUT_LAKE : LAYOUT_LAND;
  return out;
}
/**
 * Compose the placed sheets (`placed[k]`: classes over the sheet's whole coverage, 255 outside it) in priority order
 * (`order`: sheet indices, first wins). A pixel takes the first sheet that draws it: any class but `white`, which is
 * unpainted paper and draws nothing. Where no sheet draws, the approved layout decides: its land is `white` when some
 * sheet shows paper there (the paper is the sheets' snow) and `layout_land` otherwise; its sea is sea and its lakes are
 * lakes. A drawing that disagrees with the layout on land and sea wins, except where the disagreement reaches the edge
 * of the deciding sheet's paper: such a piece (4-connected) is land or sea cut by the paper, not drawn to an end, and
 * the layout decides all of it. So no paper edge, clip or join becomes a coast. A sheet in `decides` (SHEET_OVERRIDES)
 * keeps its drawing even there; its cut sides are closed afterwards. `owner` is the deciding sheet, 255 where the
 * layout decided.
 */
export function composeSheets(placed, order, layout, w = W, h = H, decides = new Set()) {
  const n = w * h, cls = new Uint8Array(n), owner = new Uint8Array(n).fill(255);
  let paperLand = 0, layoutLand = 0, layoutWater = 0, cutPx = 0;
  const paper = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    for (const k of order) {
      const v = placed[k]?.[i];
      if (v === undefined || v === 255) continue;
      if (v === CLASS.white) { paper[i] = 1; continue; }
      cls[i] = v; owner[i] = k; break;
    }
  }
  // pieces where the drawing contradicts the layout, and whether each reaches its sheet's paper edge
  const disagree = new Uint8Array(n);
  for (let i = 0; i < n; i++) if (owner[i] !== 255 && isLandClass[cls[i]] !== (layout[i] === LAYOUT_LAND)) disagree[i] = 1;
  const { labels, sizes } = components4(disagree, w, h);
  const cut = new Uint8Array(sizes.length);
  for (let i = 0; i < n; i++) {
    const l = labels[i];
    if (l < 0 || cut[l]) continue;
    const k = owner[i], x = i % w, y = (i - x) / w;
    if (decides.has(k)) continue;
    for (const q of [x > 0 ? i - 1 : -1, x + 1 < w ? i + 1 : -1, y > 0 ? i - w : -1, y + 1 < h ? i + w : -1]) if (q >= 0 && placed[k][q] === 255) { cut[l] = 1; break; }
  }
  for (let i = 0; i < n; i++) {
    if (owner[i] !== 255 && !(labels[i] >= 0 && cut[labels[i]])) continue;
    if (owner[i] !== 255) cutPx++;
    owner[i] = 255;
    const l = layout[i];
    if (l === LAYOUT_LAND) { cls[i] = paper[i] ? CLASS.white : CLASS.layout_land; if (paper[i]) paperLand++; else layoutLand++; }
    else { cls[i] = l === LAYOUT_LAKE ? CLASS.lake : CLASS.sea; layoutWater++; }
  }
  return { cls, owner, paperLand, layoutLand, layoutWater, cutPx };
}
/** Coverage of one sheet in the world: 1 where its box and clip hold the pixel centre. */
export function sheetCoverage(s, w = W, h = H) {
  const f = affineOf(s), ap = p => [f[0] * p[0] + f[1] * p[1] + f[2], f[3] * p[0] + f[4] * p[1] + f[5]];
  const box = [[s.box[0], s.box[1]], [s.box[2], s.box[1]], [s.box[2], s.box[3]], [s.box[0], s.box[3]]].map(ap);
  const m = fillRings([box], new Uint8Array(w * h), 1, w, h);
  if (s.clip) { const c = fillRings([s.clip.map(ap)], new Uint8Array(w * h), 1, w, h); for (let i = 0; i < m.length; i++) m[i] &= c[i]; }
  return m;
}
/** Sheet indices by priority (highest order first, then document order), the import's own rule. */
export const priorityOrder = doc => doc.sheets.map((s, k) => ({ s, k })).sort((p, q) => q.s.order - p.s.order || p.k - q.k).map(e => e.k);
/**
 * Straight coasts: every run of coastline (an edge between a land and a water pixel) that keeps one axis and one side
 * for more than `minPx` pixels, allowing the coast to wander tolPx lines either side. A drawn coast is never
 * ruler-straight; such a run is a paper edge, a clip or a join.
 */
export const STRAIGHT = Object.freeze({ strict: { minPx: 40, tolPx: 0 }, loose: { minPx: 80, tolPx: 2 } });
export function straightCoasts(land, w = W, h = H, minPx = STRAIGHT.strict.minPx, tolPx = STRAIGHT.strict.tolPx) {
  const runs = [];
  const scan = (len, lines, edgeAt, axis) => {
    for (let a = 0; a < lines; a++) {
      // a coast pixel of this line within tolPx lines either side, on one side (+1 land first, -1 land second)
      const at = t => { let e = 0; for (let d = -tolPx; d <= tolPx; d++) { const aa = a + d; if (aa < 0 || aa >= lines) continue; const v = edgeAt(aa, t); if (v) { if (e && e !== v) return 0; e = v; } } return e; };
      let start = -1, side = 0;
      for (let t = 0; t <= len; t++) {
        const e = t < len ? at(t) : 0;
        if (e && e === side) continue;
        if (start >= 0 && t - start > minPx) {
          // the line of the band that holds most of the run's coast
          let line = a, most = -1;
          for (let d = -tolPx; d <= tolPx; d++) { const aa = a + d; if (aa < 0 || aa >= lines) continue; let c = 0; for (let u = start; u < t; u++) if (edgeAt(aa, u) === side) c++; if (c > most) { most = c; line = aa; } }
          runs.push(axis === 'horizontal' ? { axis, y: line + 0.5, x0: start, x1: t - 1, lengthPx: t - start, landSide: side > 0 ? 'north' : 'south' } : { axis, x: line + 0.5, y0: start, y1: t - 1, lengthPx: t - start, landSide: side > 0 ? 'west' : 'east' });
        }
        start = e ? t : -1; side = e;
      }
    }
  };
  scan(w, h - 1, (a, t) => { const p = land[a * w + t], q = land[(a + 1) * w + t]; return p === q ? 0 : p ? 1 : -1; }, 'horizontal');
  scan(h, w - 1, (a, t) => { const p = land[t * w + a], q = land[t * w + a + 1]; return p === q ? 0 : p ? 1 : -1; }, 'vertical');
  // one band of lines reports one run: keep the longest of runs on lines within tolPx that overlap
  runs.sort((p, q) => q.lengthPx - p.lengthPx || (p.y ?? p.x) - (q.y ?? q.x));
  const kept = [];
  for (const r of runs) {
    const line = r.y ?? r.x, lo = r.x0 ?? r.y0, hi = r.x1 ?? r.y1;
    if (kept.some(k => k.axis === r.axis && Math.abs((k.y ?? k.x) - line) <= 2 * tolPx && (k.x0 ?? k.y0) <= hi && (k.x1 ?? k.y1) >= lo)) continue;
    kept.push(r);
  }
  return kept;
}

/** World smoothing of the placed classes (pixels a sheet owns). */
export const SMOOTH = Object.freeze({ landSeaRadius: 1, classRadius: 2 });
/**
 * Smooth the placed classes where a sheet owns the pixel: first land and sea by majority over a square of
 * landSeaRadius (ties keep the pixel), so single crayon specks neither make islands nor holes; then each land pixel takes
 * the most common land class over a square of classRadius (ties to the pixel's own class, then the lower code). Water
 * classes and pixels the layout decided are left as they are. Returns the pixels changed by each pass.
 */
export function smoothClasses(cls, owner, w = W, h = H, opts = SMOOTH) {
  const n = w * h;
  let flipped = 0, relabelled = 0;
  if (opts.landSeaRadius > 0) {
    const r = opts.landSeaRadius, src = cls.slice();
    const counts = new Uint32Array(CLASSES.length);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x;
      if (owner[i] === 255) continue;
      let land = 0, all = 0;
      counts.fill(0);
      for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
        const xx = x + dx, yy = y + dy;
        if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
        const c = src[yy * w + xx];
        all++;
        if (isLandClass[c]) land++;
        counts[c]++;
      }
      const meLand = isLandClass[src[i]];
      if (meLand && land * 2 < all) { cls[i] = CLASS.sea; flipped++; }
      else if (!meLand && land * 2 > all) {
        let best = -1;
        for (let c = 0; c < counts.length; c++) if (isLandClass[c] && (best < 0 || counts[c] > counts[best])) best = c;
        cls[i] = best; flipped++;
      }
    }
  }
  if (opts.classRadius > 0) {
    const r = opts.classRadius, src = cls.slice();
    const counts = new Uint32Array(CLASSES.length);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x;
      if (owner[i] === 255 || !isLandClass[src[i]]) continue;
      counts.fill(0);
      for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
        const xx = x + dx, yy = y + dy;
        if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
        const c = src[yy * w + xx];
        if (isLandClass[c]) counts[c]++;
      }
      let best = src[i];
      for (let c = 0; c < counts.length; c++) if (counts[c] > counts[best]) best = c;
      if (best !== src[i]) { cls[i] = best; relabelled++; }
    }
  }
  return { flipped, relabelled };
}

// ---------------------------------------------------------------------------------------------------- extra sheets (M2)
/**
 * Sheets the registration (sheet_registration.json) does not hold yet, fitted here against the approved layout: the
 * Islands of the South (drawing box measured on the working mosaic, inside its paper frame and below the strip of the
 * Forests of the South at its top edge). `landOnly`: the approved layout arranged these islands one by one and added
 * some, so the sheet's sea never removes the layout's land, and a drawn island counts only where at least keepOverlap
 * of it lies on the layout's land (the layout's own copy of that island, which the drawing then shapes); an island the
 * layout moved elsewhere is not placed twice.
 */
export const EXTRA_SHEETS = Object.freeze([
  { id: 'south', name: 'Islands of the South', region: 'islands_south', scan: 'Islands of The South', box: [0.3406, 0.6245, 0.512, 0.7985], order: 13, landOnly: true, keepOverlap: 0.3 },
]);
/** The drawn classes a land-only sheet contributes: water becomes not covered, and land pieces off the layout's land too. */
export function landOnlyPlacement(placed, layout, keepOverlap, w = W, h = H) {
  const n = w * h, land = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    const v = placed[i];
    if (v === 255) continue;
    if (!isLandClass[v]) { placed[i] = 255; continue; }
    if (v !== CLASS.white) land[i] = 1;
  }
  const { labels, sizes } = components4(land, w, h);
  const on = new Uint32Array(sizes.length);
  for (let i = 0; i < n; i++) if (labels[i] >= 0 && layout[i] === LAYOUT_LAND) on[labels[i]]++;
  let kept = 0, dropped = 0;
  sizes.forEach((sz, l) => { if (on[l] >= keepOverlap * sz) kept++; else dropped++; });
  for (let i = 0; i < n; i++) if (labels[i] >= 0 && on[labels[i]] < keepOverlap * sizes[labels[i]]) placed[i] = 255;
  return { kept, dropped };
}
/** Fit search: world pixels per working-mosaic pixel (undistorted) and translation steps in world pixels. */
export const SHEET_FIT = Object.freeze({ kMin: 0.5, kMax: 1.4, kStep: 0.05, coarsePx: 12, fine: [6, 3, 1], kFine: [0.02, 0.01], pointStep: 2 });
/**
 * Fit one undistorted sheet to the approved layout: the drawn land `points` (drawing frame, 0 to 1) mapped by
 * world = target + k * (d - anchor) (k in world pixels per working pixel `px`) against the layout land `layoutLand`
 * inside `zoneBox` (world pixels). The score is the land intersection over union, each point standing for k^2 world
 * pixels. Coarse to fine; ties keep the first candidate in scan order. Returns the anchor form and the score.
 */
export function fitSheet(points, layoutLand, zoneBox, anchor, px, opts = SHEET_FIT, w = W, h = H) {
  let target = 0;
  for (let y = zoneBox[1]; y <= zoneBox[3]; y++) for (let x = zoneBox[0]; x <= zoneBox[2]; x++) target += layoutLand[y * w + x];
  const rel = points.map(d => [(d[0] - anchor[0]) * px[0], (d[1] - anchor[1]) * px[1]]); // working pixels from the anchor
  const score = (k, cx, cy) => {
    let inter = 0;
    for (const [rx, ry] of rel) {
      const x = Math.floor(cx + k * rx), y = Math.floor(cy + k * ry);
      if (x < zoneBox[0] || y < zoneBox[1] || x > zoneBox[2] || y > zoneBox[3]) continue;
      inter += layoutLand[y * w + x];
    }
    const a = k * k * opts.pointStep * opts.pointStep, i = inter * a;
    return i / (rel.length * a + target - i);
  };
  let best = { k: 0, cx: 0, cy: 0, iou: -1 };
  for (let k = opts.kMin; k <= opts.kMax + 1e-9; k += opts.kStep) for (let cy = zoneBox[1]; cy <= zoneBox[3]; cy += opts.coarsePx) for (let cx = zoneBox[0]; cx <= zoneBox[2]; cx += opts.coarsePx) {
    const v = score(k, cx, cy);
    if (v > best.iou) best = { k, cx, cy, iou: v };
  }
  for (const step of opts.fine) {
    const dk = step > 3 ? opts.kFine[0] : opts.kFine[1];
    let improved = true;
    while (improved) {
      improved = false;
      for (const [a, b, c] of [[0, step, 0], [0, -step, 0], [0, 0, step], [0, 0, -step], [dk, 0, 0], [-dk, 0, 0]]) {
        const v = score(best.k + a, best.cx + b, best.cy + c);
        if (v > best.iou + 1e-9) { best = { k: best.k + a, cx: best.cx + b, cy: best.cy + c, iou: v }; improved = true; }
      }
    }
  }
  const round6 = v => Math.round(v * 1e6) / 1e6;
  return { anchor, target: [round6((best.cx + 0.5) / w), round6((best.cy + 0.5) / h)], scale: [round6(best.k * px[0] / w), round6(best.k * px[1] / h)], kWorldPerWorkingPx: round6(best.k), iou: Math.round(best.iou * 10000) / 10000 };
}
/** Drawn land points of a box of the working mosaic (every `step` pixels): not water and not bare paper. */
export function drawnPoints(data, width, height, channels, box, step = SHEET_FIT.pointStep) {
  const out = [];
  for (let y = Math.ceil(box[1] * height); y < Math.floor(box[3] * height); y += step) for (let x = Math.ceil(box[0] * width); x < Math.floor(box[2] * width); x += step) {
    const o = (y * width + x) * channels, r = data[o], g = data[o + 1], b = data[o + 2];
    if (isWaterColour(r, g, b)) continue;
    const { s } = hsv(r, g, b);
    if (s < 0.1 && luminance(r, g, b) > 225) continue;
    out.push([(x + 0.5) / width, (y + 0.5) / height]);
  }
  return out;
}

// ---------------------------------------------------------------------------------------------------- moved pieces (M2b)
/**
 * Drawn lands the approved layout leaves out or the owner moved, taken from their sheet whole (its box, without the
 * clip that cuts them off) and placed by a shift in world pixels. `anchor` is the drawn label in the drawing frame
 * (docs/name_table.md); the piece is the drawn land connected to it. The Nether is drawn at the foot of the Dead Lands
 * sheet, 77 px from the South Lands coast where drawn; moved 200 px west and 80 px south it keeps its drawn shape,
 * stands 205 px of open sea from the South Lands and 67 px from the Ember Lands' nearest land, and 89 px above the
 * south edge. Its south side is cut straight by the paper; closeCutEdges rounds it into a coast.
 */
export const MOVED = Object.freeze([
  { id: 'nether', name: 'Nether', sheet: 'dead', anchor: [0.90496, 0.98436], shiftPx: [-200, 80], decision: 'K87 (5 November 2026): further west and south, clear of the South Lands, near the Ember Lands' },
]);
/**
 * Sheets whose registration the approved layout fitted to its own simplified land, and which keep their drawn shape
 * instead (map rebuild, 5 November 2026: "Sunhot Island looks completely different from the owner's maps"; the plan's
 * decision "Sunhot and every sheet keep the owner's drawn shape; the approved arrangement only places them"). `clip`
 * replaces the sheet's clip (drawing frame): the Sun sheet's whole paper below the Islands of the South strip, right of
 * the Sunhot Desert dome and clear of the Dark Lands' southern border drawn in its north-east corner (Beloton, placed
 * with the Dark Lands), so the Ihuj Islands and the drawn Sunhot land are placed; `shiftPx` moves the placement
 * (world pixels) so the paper's foot, where the drawn land runs off it, meets the frame's south edge; the sheet decides
 * every pixel it covers (`decides`); its pale Sea of Gods is read from the pencil coastlines (`outlineLand`,
 * outlineSea); the approved layout's own land of `replaceZone` (its simplified Sunhot dome) is
 * sea where no sheet draws; drawn land cut by the paper is closed into a coast (closeSheetCuts), except on the frame edge.
 */
export const SHEET_OVERRIDES = Object.freeze({
  sun: { clip: [[0.3792, 0.8075], [0.522, 0.8075], [0.522, 0.8454], [0.575, 0.8454], [0.575, 1], [0.4, 1], [0.4, 0.895], [0.3792, 0.895]], shiftPx: [0, 140], decides: true, outlineLand: true, replaceZone: 'lands_sun', decision: 'owner review of 5 November 2026 (Sunhot); plan decision: the drawing wins, the arrangement only places' },
});
/** A sheet with its override applied: the clip replaced and the placement shifted by whole world pixels. */
export function overrideSheet(s, ov, w = W, h = H) {
  const out = { ...s, clip: ov.clip ?? s.clip, decides: !!ov.decides, outlineLand: !!ov.outlineLand, replaceZone: ov.replaceZone ?? null };
  const [dx, dy] = ov.shiftPx ?? [0, 0];
  if (s.affine) out.affine = [s.affine[0], s.affine[1], s.affine[2] + dx / w, s.affine[3], s.affine[4], s.affine[5] + dy / h];
  else out.target = [s.target[0] + dx / w, s.target[1] + dy / h];
  return out;
}
/**
 * Drawn land pieces of a deciding sheet that its paper cuts (a piece touching the edge of the sheet's coverage away
 * from the frame edge) are closed into a coast by closeCutEdges; a side on the frame edge stays open. Returns the pieces
 * closed and the pixels turned to sea.
 */
export function closeSheetCuts(cls, owner, k, cover, id, w = W, h = H) {
  const n = w * h, land = new Uint8Array(n);
  for (let i = 0; i < n; i++) if (owner[i] === k && isLandClass[cls[i]]) land[i] = 1;
  const { labels, sizes } = components4(land, w, h);
  const cut = new Uint8Array(sizes.length);
  for (let i = 0; i < n; i++) {
    const l = labels[i];
    if (l < 0 || cut[l]) continue;
    const x = i % w, y = (i - x) / w;
    for (const q of [x > 0 ? i - 1 : -1, x + 1 < w ? i + 1 : -1, y > 0 ? i - w : -1, y + 1 < h ? i + w : -1]) if (q >= 0 && !cover[q]) { cut[l] = 1; break; }
  }
  const px = sizes.map(() => []);
  for (let i = 0; i < n; i++) if (labels[i] >= 0 && cut[labels[i]]) px[labels[i]].push(i);
  let pieces = 0, turned = 0;
  px.forEach((list, l) => {
    if (!list.length) return;
    let x0 = w, y0 = h, x1 = -1, y1 = -1;
    for (const i of list) { const x = i % w, y = (i - x) / w; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    const piece = { pixels: Int32Array.from(list), classes: Uint8Array.from(list, i => cls[i]), box: [x0, y0, x1, y1] };
    const keep = [y0 === 0 ? 'north' : null, y1 === h - 1 ? 'south' : null, x0 === 0 ? 'west' : null, x1 === w - 1 ? 'east' : null].filter(Boolean);
    const shut = closeCutEdges(piece, `${id}:${l}`, w, CUT_EDGE, keep);
    if (!shut.closed.length) return;
    const kept = new Set(shut.piece.pixels);
    for (const i of list) if (!kept.has(i)) { cls[i] = CLASS.sea; turned++; }
    pieces++;
  });
  return { pieces, turned };
}
/** The drawn land piece (4-connected land classes other than unpainted paper) at or nearest a world pixel. */
export function drawnPiece(placed, at, w = W, h = H, reachPx = 40) {
  const isPiece = i => placed[i] !== 255 && isLandClass[placed[i]] && placed[i] !== CLASS.white;
  let seed = -1, best = Infinity;
  for (let dy = -reachPx; dy <= reachPx; dy++) for (let dx = -reachPx; dx <= reachPx; dx++) {
    const x = at[0] + dx, y = at[1] + dy;
    if (x < 0 || y < 0 || x >= w || y >= h) continue;
    const d = dx * dx + dy * dy;
    if (d < best && isPiece(y * w + x)) { best = d; seed = y * w + x; }
  }
  if (seed < 0) return null;
  const seen = new Uint8Array(w * h), out = [];
  const queue = [seed]; seen[seed] = 1;
  while (queue.length) {
    const c = queue.pop(), x = c % w;
    out.push(c);
    for (const q of [x > 0 ? c - 1 : -1, x + 1 < w ? c + 1 : -1, c >= w ? c - w : -1, c + w < w * h ? c + w : -1]) if (q >= 0 && !seen[q] && isPiece(q)) { seen[q] = 1; queue.push(q); }
  }
  out.sort((a, b) => a - b);
  const xs = out.map(i => i % w), ys = out.map(i => Math.floor(i / w));
  return { pixels: Int32Array.from(out), classes: Uint8Array.from(out, i => placed[i]), box: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)] };
}
/** How a piece cut by its paper is closed: a straight run of at least minRunPx on the piece's outermost line is a cut. */
export const CUT_EDGE = Object.freeze({ minRunPx: 30, endShare: 0.35, maxEndPx: 24, ragPx: 8, ragWave: 7 });
/**
 * Close the sides of a piece that the paper cut straight: on each side whose outermost line holds a run of at least
 * minRunPx pixels, the piece is trimmed back by a rounded profile (deepest at the ends, endShare of the piece's
 * depth up to maxEndPx) with a ragged noise of ragPx (fbm1 seeded by the piece id), so the cut becomes a coast.
 * Sides in `open` (a side that runs off the frame) are left open. Returns the trimmed piece and the sides closed.
 */
export function closeCutEdges(piece, id, w = W, opts = CUT_EDGE, open = []) {
  const xy = Array.from(piece.pixels, i => [i % w, Math.floor(i / w)]);
  const [x0, y0, x1, y1] = piece.box;
  const sides = [
    { side: 'south', line: p => p[1] === y1, along: p => p[0], depth: p => y1 - p[1], span: [x0, x1], deep: y1 - y0 },
    { side: 'north', line: p => p[1] === y0, along: p => p[0], depth: p => p[1] - y0, span: [x0, x1], deep: y1 - y0 },
    { side: 'east', line: p => p[0] === x1, along: p => p[1], depth: p => x1 - p[0], span: [y0, y1], deep: x1 - x0 },
    { side: 'west', line: p => p[0] === x0, along: p => p[1], depth: p => p[0] - x0, span: [y0, y1], deep: x1 - x0 },
  ];
  const keep = new Uint8Array(xy.length).fill(1), closed = [];
  for (const sd of sides) {
    if (open.includes(sd.side)) continue;
    const on = xy.filter(sd.line).map(sd.along).sort((a, b) => a - b);
    let run = on.length ? 1 : 0, best = run;
    for (let k = 1; k < on.length; k++) { run = on[k] === on[k - 1] + 1 ? run + 1 : 1; best = Math.max(best, run); }
    if (best < opts.minRunPx) continue;
    closed.push(sd.side);
    const end = Math.min(opts.maxEndPx, sd.deep * opts.endShare), len = Math.max(1, sd.span[1] - sd.span[0]);
    xy.forEach((p, j) => {
      const u = (sd.along(p) - sd.span[0]) / len, c = 2 * u - 1;
      const cut = end * (1 - Math.sqrt(Math.max(0, 1 - c * c))) + opts.ragPx * fbm1(`${id}:${sd.side}`, sd.along(p) / opts.ragWave);
      if (sd.depth(p) < cut) keep[j] = 0;
    });
  }
  const idx = [], cls = [];
  for (let j = 0; j < xy.length; j++) if (keep[j]) { idx.push(piece.pixels[j]); cls.push(piece.classes[j]); }
  const xs = idx.map(i => i % w), ys = idx.map(i => Math.floor(i / w));
  return { piece: { pixels: Int32Array.from(idx), classes: Uint8Array.from(cls), box: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)] }, closed };
}
/** Paste a piece shifted by `shift` (pixels) with owner `k`; pixels shifted off the frame are dropped. */
export function placePiece(cls, owner, piece, shift, k, w = W, h = H) {
  let n = 0;
  for (let j = 0; j < piece.pixels.length; j++) {
    const i = piece.pixels[j], x = (i % w) + shift[0], y = Math.floor(i / w) + shift[1];
    if (x < 0 || y < 0 || x >= w || y >= h) continue;
    cls[y * w + x] = piece.classes[j]; owner[y * w + x] = k; n++;
  }
  return n;
}
/** Smallest distance (pixels) from any pixel of `from` (indices) to a land pixel of the region `zone` (zones grid of 4). */
export function gapToRegion(from, cls, zones, zone, w = W, h = H, maxPx = 1200) {
  const zw = Math.ceil(w / 4), set = new Set(from);
  const xs = from.map(i => i % w), ys = from.map(i => Math.floor(i / w));
  const box = [Math.max(0, Math.min(...xs) - maxPx), Math.max(0, Math.min(...ys) - maxPx), Math.min(w - 1, Math.max(...xs) + maxPx), Math.min(h - 1, Math.max(...ys) + maxPx)];
  // the piece's own edge pixels against the region's land within the box
  const edge = from.filter(i => { const x = i % w; return [x > 0 ? i - 1 : -1, x + 1 < w ? i + 1 : -1, i - w, i + w].some(q => q < 0 || q >= w * h || !set.has(q)); });
  let best = Infinity, at = null;
  for (let y = box[1]; y <= box[3]; y++) for (let x = box[0]; x <= box[2]; x++) {
    const i = y * w + x;
    if (set.has(i) || !isLandClass[cls[i]] || zones[(y >> 2) * zw + (x >> 2)] !== zone) continue;
    for (const e of edge) { const d = ((e % w) - x) ** 2 + (Math.floor(e / w) - y) ** 2; if (d < best) { best = d; at = [x, y]; } }
  }
  return { gapPx: Math.round(Math.sqrt(best) * 10) / 10, nearest: at };
}

// ---------------------------------------------------------------------------------------------------- water (M2)
/** 4-connected components of a 0/1 mask. */
function components4(mask, w, h) {
  const labels = new Int32Array(w * h).fill(-1), sizes = [];
  const queue = new Int32Array(w * h);
  for (let s = 0; s < mask.length; s++) {
    if (!mask[s] || labels[s] >= 0) continue;
    const id = sizes.length;
    let head = 0, tail = 0;
    queue[tail++] = s; labels[s] = id;
    while (head < tail) {
      const c = queue[head++], x = c % w;
      const nb = [x > 0 ? c - 1 : -1, x + 1 < w ? c + 1 : -1, c >= w ? c - w : -1, c + w < w * h ? c + w : -1];
      for (const q of nb) if (q >= 0 && mask[q] && labels[q] < 0) { labels[q] = id; queue[tail++] = q; }
    }
    sizes.push(tail);
  }
  return { labels, sizes };
}
/**
 * Rivers and lakes of a placed class raster (in place): drawn water thinner than `maxWidthPx` that an opening removes
 * becomes `river` (land); then every water component that touches neither the frame edge nor water no sheet owns
 * (owner 255, except the layout's own lakes) is a `lake`. Returns the lakes (area, bounding box, owning sheet index by majority) and the river count.
 */
export function riversAndLakes(cls, owner, w = W, h = H, opts = RIVERS) {
  const n = w * h, water = new Uint8Array(n);
  for (let i = 0; i < n; i++) water[i] = isLandClass[cls[i]] ? 0 : 255;
  let rivers = 0;
  if (opts.maxWidthPx > 0) {
    const kept = opening(water, w, h, opts.maxWidthPx + 1);
    // thin water bordered by land on both sides of its run: only drawn water that the opening removes
    for (let i = 0; i < n; i++) if (water[i] && !kept[i] && owner[i] !== 255) { cls[i] = CLASS.river; water[i] = 0; rivers++; }
  }
  const { labels, sizes } = components4(water, w, h);
  const open = new Uint8Array(sizes.length);
  for (let i = 0; i < n; i++) {
    const l = labels[i];
    if (l < 0 || open[l]) continue;
    const x = i % w, y = (i - x) / w;
    if ((owner[i] === 255 && cls[i] !== CLASS.lake) || x === 0 || y === 0 || x === w - 1 || y === h - 1) open[l] = 1;
  }
  const lakes = new Map();
  for (let i = 0; i < n; i++) {
    const l = labels[i];
    if (l < 0 || open[l]) continue;
    cls[i] = CLASS.lake;
    const x = i % w, y = (i - x) / w;
    let e = lakes.get(l);
    if (!e) { e = { area: 0, box: [x, y, x, y], sheets: new Map() }; lakes.set(l, e); }
    e.area++;
    e.box = [Math.min(e.box[0], x), Math.min(e.box[1], y), Math.max(e.box[2], x), Math.max(e.box[3], y)];
    e.sheets.set(owner[i], (e.sheets.get(owner[i]) ?? 0) + 1);
  }
  return { rivers, lakes: [...lakes.values()] };
}

/** Paper specks left in drawn water: land pieces this small (pixels) wholly inside one water class become that water. */
export const SPECKS = Object.freeze({ inLakePx: 60, inSeaPx: 12 });
/**
 * Land pieces (4-connected, pixels a sheet owns) no larger than SPECKS.inLakePx whose every outside neighbour is lake
 * become lake, and those no larger than SPECKS.inSeaPx whose every outside neighbour is sea become sea: the paper the
 * crayon left uncovered in drawn water, not islands. Returns the pixels changed.
 */
export function despeckle(cls, owner, w = W, h = H, opts = SPECKS) {
  const land = new Uint8Array(w * h);
  for (let i = 0; i < land.length; i++) land[i] = isLandClass[cls[i]] && owner[i] !== 255 ? 1 : 0;
  const { labels, sizes } = components4(land, w, h);
  const around = new Int16Array(sizes.length).fill(-1); // the one water class around a piece, -2 when mixed or land
  for (let i = 0; i < land.length; i++) {
    const l = labels[i];
    if (l < 0 || around[l] === -2 || sizes[l] > opts.inLakePx) continue;
    const x = i % w;
    for (const q of [x > 0 ? i - 1 : -1, x + 1 < w ? i + 1 : -1, i >= w ? i - w : -1, i + w < land.length ? i + w : -1]) {
      if (q < 0) { around[l] = -2; break; }
      if (labels[q] === l) continue;
      const c = cls[q];
      if (isLandClass[c]) { around[l] = -2; break; }
      if (around[l] === -1) around[l] = c; else if (around[l] !== c) { around[l] = -2; break; }
    }
  }
  let changed = 0;
  for (let i = 0; i < land.length; i++) {
    const l = labels[i];
    if (l < 0) continue;
    const a = around[l];
    if ((a === CLASS.lake && sizes[l] <= opts.inLakePx) || (a === CLASS.sea && sizes[l] <= opts.inSeaPx)) { cls[i] = a; changed++; }
  }
  return changed;
}

// ---------------------------------------------------------------------------------------------------- sheet joins (M1)
/**
 * The paper joins and frame lines inside the sheets (docs/specs/01_map/05_geography_overlay.md section 6, drawing
 * frame): axis 'h' is a row at v = `at` from u `from` to `to`, axis 'v' a column at u = `at` from v `from` to `to`.
 */
export const SHEET_JOINS = Object.freeze({
  cold: [{ axis: 'h', at: 0.05, from: 0, to: 0.395 }, { axis: 'v', at: 0.193, from: 0, to: 0.245 }],
  west: [{ axis: 'v', at: 0.294, from: 0.245, to: 0.52 }],
  middle: [{ axis: 'v', at: 0.645, from: 0.3, to: 0.66 }, { axis: 'h', at: 0.46, from: 0.65, to: 0.84 }],
  mag: [{ axis: 'v', at: 0.992, from: 0.29, to: 0.805 }],
  east: [{ axis: 'h', at: 0.6, from: 0.036, to: 0.4 }, { axis: 'h', at: 0.8, from: 0.036, to: 0.4 }, { axis: 'v', at: 0.215, from: 0.5, to: 1 }],
  sun: [{ axis: 'v', at: 0.376, from: 0.795, to: 1 }, { axis: 'h', at: 0.797, from: 0.375, to: 0.575 }],
});
/** Search for a join: `reach` drawing units either side of its recorded place; the band is the run of lines scoring at
 * least `bandShare` of the peak (at most maxHalfPx scan pixels each side) plus marginPx; minPeak rejects a place
 * with no line. A paper join is never quite straight, so the band also follows it line by line: across each line the
 * run of paper or frame ink nearest the tracked centre within trackPx (at most maxRunPx long, else it is a field of
 * snow paper and the line keeps the band alone) is masked with marginPx, and the centre follows it by trackFollow. */
export const JOIN_SEARCH = Object.freeze({ reach: 0.006, maxHalfPx: 40, marginPx: 6, bandShare: 0.5, minPeak: 0.3, trackPx: 60, maxRunPx: 70, trackFollow: 0.2 });
/**
 * Find each recorded join of a sheet in its scan crop and mark it as a seam (mask value 2), so it is inpainted from
 * both sides like lettering. A line's score is the share of its pixels that are bare paper (light, unsaturated) or
 * frame ink (dark). `band`, when given, receives every pixel of each found band, the frame ink along it included (the
 * ink keeps mask value 1). Returns, per join, where it was found and its band, or why not.
 */
export function maskJoins(rgb, w, h, crop, scan, joins, mask, opts = JOIN_SEARCH, band = null) {
  const report = [];
  for (const j of joins) {
    const horizontal = j.axis === 'h', size = horizontal ? scan.height : scan.width, off = horizontal ? crop.top : crop.left;
    const lines = horizontal ? h : w, len = horizontal ? w : h, alongOff = horizontal ? crop.left : crop.top, alongSize = horizontal ? scan.width : scan.height;
    const a0 = Math.max(0, Math.round(j.from * alongSize) - alongOff), a1 = Math.min(len, Math.round(j.to * alongSize) - alongOff);
    const c0 = Math.max(0, Math.round((j.at - opts.reach) * size) - off), c1 = Math.min(lines - 1, Math.round((j.at + opts.reach) * size) - off);
    if (a1 <= a0 || c1 < c0) { report.push({ ...j, found: false, why: 'outside the crop' }); continue; }
    const score = new Float64Array(c1 - c0 + 1);
    for (let c = c0; c <= c1; c++) {
      let hit = 0;
      for (let a = a0; a < a1; a++) {
        const i = horizontal ? c * w + a : a * w + c, r = rgb[0][i], g = rgb[1][i], b = rgb[2][i];
        const L = luminance(r, g, b), mx = Math.max(r, g, b), sat = mx ? (mx - Math.min(r, g, b)) / mx : 0;
        if ((L > 205 && sat < 0.15) || L < 70) hit++;
      }
      score[c - c0] = hit / (a1 - a0);
    }
    let peak = 0;
    for (let k = 1; k < score.length; k++) if (score[k] > score[peak]) peak = k;
    if (score[peak] < opts.minPeak) { report.push({ ...j, found: false, why: `best line scores ${score[peak].toFixed(2)}` }); continue; }
    let lo = peak, hi = peak;
    while (lo > 0 && peak - lo < opts.maxHalfPx && score[lo - 1] >= opts.bandShare * score[peak]) lo--;
    while (hi < score.length - 1 && hi - peak < opts.maxHalfPx && score[hi + 1] >= opts.bandShare * score[peak]) hi++;
    const b0 = Math.max(0, c0 + lo - opts.marginPx), b1 = Math.min(lines - 1, c0 + hi + opts.marginPx);
    let px = 0;
    const mark = i => { if (band) band[i] = 1; if (mask[i] !== 1 && mask[i] !== 2) { mask[i] = 2; px++; } };
    for (let c = b0; c <= b1; c++) for (let a = a0; a < a1; a++) mark(horizontal ? c * w + a : a * w + c);
    // follow the join line by line
    const hitAt = (a, c) => { const i = horizontal ? c * w + a : a * w + c, r = rgb[0][i], g = rgb[1][i], b = rgb[2][i]; const L = luminance(r, g, b), mx = Math.max(r, g, b), sat = mx ? (mx - Math.min(r, g, b)) / mx : 0; return (L > 205 && sat < 0.15) || L < 70; };
    let centre = c0 + peak, tracked = 0;
    for (let a = a0; a < a1; a++) {
      const t0 = Math.max(0, Math.round(centre) - opts.trackPx), t1 = Math.min(lines - 1, Math.round(centre) + opts.trackPx);
      let best = null;
      for (let c = t0; c <= t1; c++) {
        if (!hitAt(a, c)) continue;
        let e = c;
        while (e + 1 <= t1 && hitAt(a, e + 1)) e++;
        const d = Math.max(0, c - centre, centre - e);
        if (e - c + 1 <= opts.maxRunPx && (!best || d < best.d)) best = { lo: c, hi: e, d };
        c = e;
      }
      if (!best) continue;
      for (let c = Math.max(0, best.lo - opts.marginPx); c <= Math.min(lines - 1, best.hi + opts.marginPx); c++) mark(horizontal ? c * w + a : a * w + c);
      centre += opts.trackFollow * ((best.lo + best.hi) / 2 - centre);
      tracked++;
    }
    report.push({ ...j, found: true, line: +((c0 + peak + off + 0.5) / size).toFixed(5), score: +score[peak].toFixed(2), bandPx: b1 - b0 + 1, trackedShare: +(tracked / Math.max(1, a1 - a0)).toFixed(3), maskedPx: px });
  }
  return report;
}

// ---------------------------------------------------------------------------------------------------- silver ranges (M2)
/** Sheets whose white strokes are silver crayon ranges, not snow (lead, 5 November 2026: the Magic Mountains and the
 * Gigantic Mountains band); their paper margins, white pieces that touch the sheet's edge, stay paper. */
export const SILVER_SHEETS = Object.freeze(['mag', 'middle']);
/** Turn white pieces of a placed sheet that do not touch its edge (255 around) into grey. Returns the pixels changed. */
export function silverToGrey(placed, w = W, h = H) {
  const n = w * h, white = new Uint8Array(n);
  for (let i = 0; i < n; i++) if (placed[i] === CLASS.white) white[i] = 1;
  const { labels, sizes } = components4(white, w, h);
  const edge = new Uint8Array(sizes.length);
  for (let i = 0; i < n; i++) {
    const l = labels[i];
    if (l < 0 || edge[l]) continue;
    const x = i % w, y = (i - x) / w;
    if (x === 0 || y === 0 || x === w - 1 || y === h - 1 || placed[i - 1] === 255 || placed[i + 1] === 255 || placed[i - w] === 255 || placed[i + w] === 255) edge[l] = 1;
  }
  let px = 0;
  for (let i = 0; i < n; i++) if (labels[i] >= 0 && !edge[labels[i]]) { placed[i] = CLASS.grey; px++; }
  return px;
}

// ---------------------------------------------------------------------------------------------------- class specks
/** Land class pieces smaller than this (pixels, 4-connected) are crayon grain, not drawn regions. */
export const CLASS_SPECKS = Object.freeze({ minPx: 48, passes: 2 });
/**
 * Every piece of one land class (rivers left alone) under CLASS_SPECKS.minPx takes the land class it borders most
 * (ties to the lower code), so paper flecks in a range and crayon grain in a plain leave no speckled terrain; land and
 * water never change. Returns the pixels changed.
 */
export function mergeClassSpecks(cls, w = W, h = H, opts = CLASS_SPECKS) {
  const n = w * h;
  let changed = 0;
  for (let pass = 0; pass < opts.passes; pass++) {
    const labels = new Int32Array(n).fill(-1), queue = new Int32Array(n);
    let id = 0, moved = 0;
    const counts = new Uint32Array(CLASSES.length);
    for (let s = 0; s < n; s++) {
      if (labels[s] >= 0 || !isLandClass[cls[s]] || cls[s] === CLASS.river) continue;
      const c = cls[s];
      let head = 0, tail = 0;
      queue[tail++] = s; labels[s] = id;
      counts.fill(0);
      while (head < tail) {
        const p = queue[head++], x = p % w;
        for (const q of [x > 0 ? p - 1 : -1, x + 1 < w ? p + 1 : -1, p >= w ? p - w : -1, p + w < n ? p + w : -1]) {
          if (q < 0) continue;
          if (cls[q] === c) { if (labels[q] < 0) { labels[q] = id; queue[tail++] = q; } }
          else if (isLandClass[cls[q]] && cls[q] !== CLASS.river) counts[cls[q]]++;
        }
      }
      id++;
      if (tail >= opts.minPx) continue;
      let best = -1;
      for (let k = 0; k < counts.length; k++) if (counts[k] && (best < 0 || counts[k] > counts[best])) best = k;
      if (best < 0) continue;
      for (let k = 0; k < tail; k++) cls[queue[k]] = best;
      moved += tail;
    }
    changed += moved;
    if (!moved) break;
  }
  return changed;
}

// ---------------------------------------------------------------------------------------------------- owner rulings
/**
 * Owner rulings on what the drawing leaves open, painted as drawn classes on land within radiusPx of a polyline (world
 * pixels). The Hiloron ring: on the drawing its west side runs down the coast but breaks where the green of Hiloron
 * meets the paper join of the Rush sheet, which gave Hirolon a coast; the owner rules that Hirolon has no coast (K89),
 * so the ring is closed along the coast as a drawn range.
 */
export const RULINGS = Object.freeze([
  { id: 'hiloron_ring_west', decision: 'K89 (5 November 2026): Hirolon is landlocked; the drawn Hiloron Mountains are its ring', cls: 'brown_range', path: [[2833, 1488], [2826, 1500], [2822, 1515], [2821, 1535], [2822, 1552], [2826, 1566]], radiusPx: 6 },
]);
export function applyRulings(cls, rulings = RULINGS, w = W, h = H) {
  return rulings.map(r => {
    const c = CLASS[r.cls], xs = r.path.map(p => p[0]), ys = r.path.map(p => p[1]);
    let px = 0;
    for (let y = Math.max(0, Math.min(...ys) - r.radiusPx); y <= Math.min(h - 1, Math.max(...ys) + r.radiusPx); y++) for (let x = Math.max(0, Math.min(...xs) - r.radiusPx); x <= Math.min(w - 1, Math.max(...xs) + r.radiusPx); x++) {
      const i = y * w + x;
      if (!isLandClass[cls[i]] || cls[i] === c) continue;
      let d = Infinity;
      for (let k = 1; k < r.path.length; k++) {
        const [ax, ay] = r.path[k - 1], [bx, by] = r.path[k], dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy;
        const t = l2 ? Math.max(0, Math.min(1, ((x + 0.5 - ax) * dx + (y + 0.5 - ay) * dy) / l2)) : 0;
        d = Math.min(d, Math.hypot(x + 0.5 - ax - t * dx, y + 0.5 - ay - t * dy));
      }
      if (d <= r.radiusPx) { cls[i] = c; px++; }
    }
    return { id: r.id, decision: r.decision, px };
  });
}

// ---------------------------------------------------------------------------------------------------- brown ranges (M4)
/** A brown piece is a range when it is narrow (mean width 2 * area / perimeter at most maxWidthPx) and long (length
 * area / width at least minLengthRatio widths). */
export const BROWN_RANGES = Object.freeze({ maxWidthPx: 16, minLengthRatio: 6, minAreaPx: 60 });
export function brownRanges(cls, w = W, h = H, opts = BROWN_RANGES) {
  const n = w * h, brown = new Uint8Array(n);
  for (let i = 0; i < n; i++) if (cls[i] === CLASS.brown) brown[i] = 1;
  const { labels, sizes } = components4(brown, w, h);
  const perim = new Uint32Array(sizes.length);
  for (let i = 0; i < n; i++) {
    const l = labels[i];
    if (l < 0) continue;
    const x = i % w;
    for (const q of [x > 0 ? i - 1 : -1, x + 1 < w ? i + 1 : -1, i - w, i + w]) if (q < 0 || q >= n || labels[q] !== l) perim[l]++;
  }
  const range = sizes.map((a, l) => { const width = (2 * a) / Math.max(1, perim[l]); return a >= opts.minAreaPx && width <= opts.maxWidthPx && a / width >= opts.minLengthRatio * width; });
  let px = 0, ranges = 0;
  range.forEach(v => { if (v) ranges++; });
  for (let i = 0; i < n; i++) if (labels[i] >= 0 && range[labels[i]]) { cls[i] = CLASS.brown_range; px++; }
  return { ranges, px };
}

// ---------------------------------------------------------------------------------------------------- islands one by one (M2)
/** Fit of each drawn island to one island of the layout: the island's centre goes onto the candidate's centre, then a
 * search of searchPx (step 2, then 1) maximises the overlap; a pair needs areas within areaRatio and overlap at least
 * minIoU; pairs are taken best first, each island once. Drawn pieces under minAreaPx are not islands. */
export const ISLAND_FIT = Object.freeze({ searchPx: 12, areaRatio: 3, minIoU: 0.3, minAreaPx: 20 });
export function fitIslands(placed, layout, zones, zone, w = W, h = H, opts = ISLAND_FIT) {
  const n = w * h, zw = Math.ceil(w / 4), drawn = new Uint8Array(n), lay = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    if (placed[i] !== 255 && isLandClass[placed[i]] && placed[i] !== CLASS.white) drawn[i] = 1;
    const x = i % w, y = (i - x) / w;
    if (layout[i] === LAYOUT_LAND && zones[(y >> 2) * zw + (x >> 2)] === zone) lay[i] = 1;
  }
  const pieces = (mask) => {
    const { labels, sizes } = components4(mask, w, h);
    const list = sizes.map((a, l) => ({ l, area: a, px: [], cx: 0, cy: 0 }));
    for (let i = 0; i < n; i++) if (labels[i] >= 0) list[labels[i]].px.push(i);
    for (const p of list) { for (const i of p.px) { p.cx += i % w; p.cy += Math.floor(i / w); } p.cx /= p.area; p.cy /= p.area; }
    return { labels, list };
  };
  const D = pieces(drawn), L = pieces(lay);
  const isl = D.list.filter(p => p.area >= opts.minAreaPx);
  const overlap = (p, t, dx, dy) => { let inter = 0; for (const i of p.px) { const x = (i % w) + dx, y = Math.floor(i / w) + dy; if (x >= 0 && y >= 0 && x < w && y < h && L.labels[y * w + x] === t.l) inter++; } return inter / (p.area + t.area - inter); };
  const pairs = [];
  for (const p of isl) for (const t of L.list) {
    if (t.area > opts.areaRatio * p.area || p.area > opts.areaRatio * t.area) continue;
    let bx = Math.round(t.cx - p.cx), by = Math.round(t.cy - p.cy), best = overlap(p, t, bx, by);
    for (const step of [2, 1]) {
      let moved = true;
      while (moved) {
        moved = false;
        for (const [ax, ay] of [[step, 0], [-step, 0], [0, step], [0, -step]]) {
          const nx = bx + ax, ny = by + ay;
          if (Math.abs(nx - Math.round(t.cx - p.cx)) > opts.searchPx || Math.abs(ny - Math.round(t.cy - p.cy)) > opts.searchPx) continue;
          const v = overlap(p, t, nx, ny);
          if (v > best + 1e-9) { best = v; bx = nx; by = ny; moved = true; }
        }
      }
    }
    if (best >= opts.minIoU) pairs.push({ p, t, dx: bx, dy: by, iou: best });
  }
  pairs.sort((a, b) => b.iou - a.iou || a.p.l - b.p.l || a.t.l - b.t.l);
  const usedP = new Set(), usedT = new Set(), out = new Uint8Array(n).fill(255), report = [];
  for (const q of pairs) {
    if (usedP.has(q.p.l) || usedT.has(q.t.l)) continue;
    usedP.add(q.p.l); usedT.add(q.t.l);
    for (const i of q.p.px) { const x = (i % w) + q.dx, y = Math.floor(i / w) + q.dy; if (x >= 0 && y >= 0 && x < w && y < h) out[y * w + x] = placed[i]; }
    report.push({ drawnAreaPx: q.p.area, drawnCentre: [Math.round(q.p.cx), Math.round(q.p.cy)], layoutIslandAreaPx: q.t.area, layoutCentre: [Math.round(q.t.cx), Math.round(q.t.cy)], shiftPx: [q.dx, q.dy], iou: Math.round(q.iou * 1000) / 1000 });
  }
  const unmatched = isl.filter(p => !usedP.has(p.l)).map(p => ({ drawnAreaPx: p.area, drawnCentre: [Math.round(p.cx), Math.round(p.cy)] }));
  placed.set(out);
  return { islands: report.sort((a, b) => b.drawnAreaPx - a.drawnAreaPx), unmatched, layoutIslands: L.list.length };
}

// ---------------------------------------------------------------------------------------------------- class seams (M2)
/** The approved layout's colours as drawn classes, where the layout decides a land class far from any drawing. */
export const LAYOUT_CLASSES = Object.freeze([
  { color: [210, 60, 210], cls: 'white' }, { color: [130, 205, 60], cls: 'light_green' }, { color: [235, 205, 40], cls: 'yellow' },
  { color: [225, 20, 20], cls: 'black' }, { color: [20, 120, 40], cls: 'green' }, { color: [150, 90, 40], cls: 'brown' },
  { color: [205, 125, 20], cls: 'orange' }, { color: [0, 95, 95], cls: 'teal' }, { color: [40, 190, 160], cls: 'teal' },
]);
/** Class per pixel of the layout picture (light_green for an unlisted land colour, 255 for water). */
export function layoutClasses(rgb, layout, n = W * H) {
  const out = new Uint8Array(n).fill(255);
  for (let i = 0; i < n; i++) {
    if (layout[i] !== LAYOUT_LAND) continue;
    const e = LAYOUT_CLASSES.find(c => c.color[0] === rgb[i * 3] && c.color[1] === rgb[i * 3 + 1] && c.color[2] === rgb[i * 3 + 2]);
    out[i] = CLASS[e ? e.cls : 'light_green'];
  }
  return out;
}
/** Seams: how far the nearest drawn class reaches into undrawn land, the band around seams that is roughened, and the
 * noise that roughens it (amplitude and lattice cell in pixels); a drawn pixel within rimPx of its sheet's edge is no
 * source, since the rim of a sheet is its paper margin and frame. */
export const SEAMS = Object.freeze({ reachPx: 240, rimPx: 8, bandPx: 10, jitterPx: 9, softJitterPx: 2, cellPx: 14, seed: 'zin-class-seams', spreadShare: 0.7, spreadMaxPx: 90, spreadCellPx: 48 });
/** Smooth deterministic 2D value noise in [-1, 1] (bilinear over a hashed lattice of `cell` pixels). */
export function noise2(seed, x, y, cell) {
  const s = hashString(seed), gx = x / cell, gy = y / cell, x0 = Math.floor(gx), y0 = Math.floor(gy), fx = gx - x0, fy = gy - y0;
  const v = (i, j) => hash01(s, Math.imul(i, 73856093) ^ Math.imul(j, 19349663));
  const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
  const a = v(x0, y0) + (v(x0 + 1, y0) - v(x0, y0)) * sx, b = v(x0, y0 + 1) + (v(x0 + 1, y0 + 1) - v(x0, y0 + 1)) * sx;
  return 2 * (a + (b - a) * sy) - 1;
}
/** Nearest source pixel (two-pass propagation, as inpaintNearest) for every pixel of `todo`; -1 where none. */
export function nearestSource(isSource, todo, w = W, h = H) {
  const n = w * h, src = new Int32Array(n).fill(-1);
  for (let i = 0; i < n; i++) if (isSource[i]) src[i] = i;
  const d2 = (i, s) => { const x = i % w, y = (i - x) / w, sx = s % w, sy = (s - sx) / w; return (x - sx) * (x - sx) + (y - sy) * (y - sy); };
  const relax = (i, j) => { const s = src[j]; if (s < 0) return; if (src[i] < 0 || d2(i, s) < d2(i, src[i])) src[i] = s; };
  for (let pass = 0; pass < 2; pass++) {
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x;
      if (!todo[i]) continue;
      if (x > 0) relax(i, i - 1);
      if (y > 0) { relax(i, i - w); if (x > 0) relax(i, i - w - 1); if (x + 1 < w) relax(i, i - w + 1); }
    }
    for (let y = h - 1; y >= 0; y--) for (let x = w - 1; x >= 0; x--) {
      const i = y * w + x;
      if (!todo[i]) continue;
      if (x + 1 < w) relax(i, i + 1);
      if (y + 1 < h) { relax(i, i + w); if (x + 1 < w) relax(i, i + w + 1); if (x > 0) relax(i, i + w - 1); }
    }
  }
  return { src, d2 };
}
/** Thin straight lines of white or grey (paper joins): pieces an opening removes, long, on average narrow and lying
 * along an axis (their box at most maxBoxWidthPx across), so a drawn ridge running at a slant is never taken. */
export const JOINS = Object.freeze({ openPx: 11, minLengthPx: 100, maxWidthPx: 8, maxBoxWidthPx: 32 });
export function joinLines(cls, w = W, h = H, opts = JOINS) {
  const n = w * h, m = new Uint8Array(n);
  for (let i = 0; i < n; i++) if (cls[i] === CLASS.white || cls[i] === CLASS.grey) m[i] = 255;
  const kept = opening(m, w, h, opts.openPx), thin = new Uint8Array(n);
  for (let i = 0; i < n; i++) if (m[i] && !kept[i]) thin[i] = 1;
  const { labels, stats } = components8(thin, w, h);
  const line = stats.map(st => { const len = Math.max(st.x1 - st.x0, st.y1 - st.y0) + 1, across = Math.min(st.x1 - st.x0, st.y1 - st.y0) + 1; return len >= opts.minLengthPx && across <= opts.maxBoxWidthPx && st.area <= opts.maxWidthPx * len; });
  const out = new Uint8Array(n);
  let px = 0, lines = 0;
  for (let i = 0; i < n; i++) if (labels[i] >= 0 && line[labels[i]]) { out[i] = 1; px++; }
  line.forEach(v => { if (v) lines++; });
  return { mask: out, px, lines };
}
/**
 * Resolve the undrawn land into the drawn classes so classes continue across every seam. `todo` marks the land to
 * resolve (land the layout decided other than the sheets' paper, paper joins, dropped lake copies): each such pixel
 * takes the class of the nearest drawn land pixel or paper snow within SEAMS.reachPx (rivers excluded; far from the
 * drawing the search point is displaced by noise up to spreadShare of the distance, so a straight sheet edge is not
 * extruded into stripes), else the layout's own class. Then every land pixel of the
 * resolved land and of a band of SEAMS.bandPx around any change of deciding sheet takes the class found at a
 * noise-displaced position (SEAMS.jitterPx over SEAMS.cellPx), so a seam becomes a ragged boundary of the drawn
 * classes' own shapes. `soft` marks resolved land that is a paper join inside one sheet: the drawing on both sides of a
 * join is good to its edge, so a join makes no rim and no roughening band (a range drawn beside a join, such as the west
 * side of the Hiloron ring, survives); its own pixels take the nearest drawn class, roughened by SEAMS.softJitterPx
 * only. Returns the pixels resolved and changed by the roughening.
 */
export function resolveSeams(cls, owner, todo, layoutCls, w = W, h = H, opts = SEAMS, soft = null) {
  const n = w * h, source = new Uint8Array(n);
  const hard = i => todo[i] && !(soft && soft[i]);
  // the band around every change of deciding sheet, and between drawn and resolved land (joins inside a sheet excepted)
  const edge = new Uint8Array(n);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x, a = hard(i) ? 254 : owner[i];
    if (x + 1 < w) { const j = i + 1, b = hard(j) ? 254 : owner[j]; if (a !== b) { edge[i] = 255; edge[j] = 255; } }
    if (y + 1 < h) { const j = i + w, b = hard(j) ? 254 : owner[j]; if (a !== b) { edge[i] = 255; edge[j] = 255; } }
  }
  const rim = squareFilter(edge, w, h, 2 * opts.rimPx + 1, true);
  // sources: drawn land, and the sheets' paper on land (white where the layout decided), which is their snow
  for (let i = 0; i < n; i++) if (isLandClass[cls[i]] && !todo[i] && !rim[i] && cls[i] !== CLASS.river && cls[i] !== CLASS.layout_land && (owner[i] !== 255 || cls[i] === CLASS.white)) source[i] = 1;
  // the search walks through the rim too, so the rim between a sheet and the land it continues into is crossed
  const walk = new Uint8Array(n);
  for (let i = 0; i < n; i++) walk[i] = todo[i] || (rim[i] && !source[i]) ? 1 : 0;
  const { src, d2 } = nearestSource(source, walk, w, h);
  const base = cls.slice();
  let resolved = 0;
  const reach2 = opts.reachPx * opts.reachPx;
  for (let i = 0; i < n; i++) {
    if (!todo[i] || !isLandClass[cls[i]]) continue;
    const sI = src[i];
    // far from the drawing the nearest pixel would pull one drawn line straight out (stripes); instead the query point
    // moves by noise in proportion to the distance, so the fill samples the drawing's 2-D neighbourhood
    let sQ = sI;
    if (sI >= 0) {
      const x = i % w, y = (i - x) / w, d = Math.sqrt(d2(i, sI)), a = Math.min(opts.spreadMaxPx, opts.spreadShare * d);
      if (a >= 1) {
        const qx = Math.min(w - 1, Math.max(0, Math.round(x + a * noise2(`${opts.seed}:fx`, x, y, opts.spreadCellPx)))), qy = Math.min(h - 1, Math.max(0, Math.round(y + a * noise2(`${opts.seed}:fy`, x, y, opts.spreadCellPx))));
        const q = qy * w + qx, sq = source[q] ? q : src[q];
        if (sq >= 0) sQ = sq;
      }
    }
    base[i] = sI >= 0 && d2(i, sI) <= reach2 ? cls[sQ] : layoutCls[i] !== 255 ? layoutCls[i] : CLASS.light_green;
    resolved++;
  }
  const band = squareFilter(edge, w, h, 2 * opts.bandPx + 1, true);
  let roughened = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x;
    if (!isLandClass[cls[i]] || cls[i] === CLASS.river) continue;
    if (!todo[i] && !band[i]) continue;
    const amp = band[i] || !soft || !soft[i] ? opts.jitterPx : opts.softJitterPx;
    const jx = Math.round(x + amp * noise2(`${opts.seed}:x`, x, y, opts.cellPx)), jy = Math.round(y + amp * noise2(`${opts.seed}:y`, x, y, opts.cellPx));
    const j = Math.min(h - 1, Math.max(0, jy)) * w + Math.min(w - 1, Math.max(0, jx));
    const v = isLandClass[base[j]] && base[j] !== CLASS.river ? base[j] : base[i];
    if (v !== base[i]) roughened++;
    cls[i] = v;
  }
  return { resolved, roughened };
}
/**
 * Straight class boundaries: runs of an edge between two different land classes that keep one axis and one pair of
 * classes for more than `minPx` pixels (no tolerance). Returns the runs with their pair of classes.
 */
export function straightClassEdges(cls, w = W, h = H, minPx = 40) {
  const pair = (p, q) => (p === q || !isLandClass[p] || !isLandClass[q] ? 0 : 1 + Math.min(p, q) * 32 + Math.max(p, q));
  const runs = [];
  const scan = (len, lines, edgeAt, axis) => {
    for (let a = 0; a < lines; a++) {
      let start = -1, side = 0;
      for (let t = 0; t <= len; t++) {
        const e = t < len ? edgeAt(a, t) : 0;
        if (e && e === side) continue;
        if (start >= 0 && t - start > minPx) {
          const c = side - 1, classes = [CLASSES[Math.floor(c / 32)].id, CLASSES[c % 32].id];
          runs.push(axis === 'horizontal' ? { axis, y: a + 0.5, x0: start, x1: t - 1, lengthPx: t - start, classes } : { axis, x: a + 0.5, y0: start, y1: t - 1, lengthPx: t - start, classes });
        }
        start = e ? t : -1; side = e;
      }
    }
  };
  scan(w, h - 1, (a, t) => pair(cls[a * w + t], cls[(a + 1) * w + t]), 'horizontal');
  scan(h, w - 1, (a, t) => pair(cls[t * w + a], cls[t * w + a + 1]), 'vertical');
  return runs.sort((p, q) => q.lengthPx - p.lengthPx);
}
/** Small land pieces lying on drawn sea names (marker fragments): area at most maxAreaPx, centre within reachPx of the
 * world position of a sea, ocean, strait or bay label of the deciding sheet, and drawn in ink colours (FRAGMENTS.classes):
 * small black or grey bits, never a crayon island. */
export const FRAGMENTS = Object.freeze({ maxAreaPx: 120, reachPx: 260, classes: ['black', 'grey'] });
export function seaLabelFragments(cls, owner, anchors, w = W, h = H, opts = FRAGMENTS) {
  const n = w * h, land = new Uint8Array(n);
  const ink = new Set(opts.classes.map(c => CLASS[c]));
  for (let i = 0; i < n; i++) land[i] = isLandClass[cls[i]] && owner[i] !== 255 ? 1 : 0;
  const { labels, sizes } = components4(land, w, h);
  const inkOnly = sizes.map(() => true);
  for (let i = 0; i < n; i++) if (labels[i] >= 0 && !ink.has(cls[i])) inkOnly[labels[i]] = false;
  const sum = sizes.map(() => [0, 0]);
  for (let i = 0; i < n; i++) if (labels[i] >= 0 && sizes[labels[i]] <= opts.maxAreaPx) { sum[labels[i]][0] += i % w; sum[labels[i]][1] += Math.floor(i / w); }
  const hit = sizes.map((sz, l) => sz <= opts.maxAreaPx && inkOnly[l] && anchors.some(a => Math.hypot(sum[l][0] / sz - a.x, sum[l][1] / sz - a.y) <= opts.reachPx));
  let px = 0, pieces = 0;
  hit.forEach(v => { if (v) pieces++; });
  for (let i = 0; i < n; i++) if (labels[i] >= 0 && hit[labels[i]]) { cls[i] = CLASS.sea; px++; }
  return { pieces, px };
}
/** Lakes: a layout lake within dedupeReachPx of a drawn lake is the same lake (the drawn one wins); a lake smaller than
 * minAreaPx is a crayon speck or a remnant, too small for a lake province, and becomes land; names come from the model's
 * lakes within nameReachPx. */
export const LAKES = Object.freeze({ dedupeReachPx: 200, nameReachPx: 120, minAreaPx: 40 });
export function dedupeLakes(cls, owner, w = W, h = H, opts = LAKES) {
  const n = w * h, lake = new Uint8Array(n);
  for (let i = 0; i < n; i++) lake[i] = cls[i] === CLASS.lake ? 1 : 0;
  const { labels, sizes } = components4(lake, w, h);
  const info = sizes.map(() => ({ drawn: 0, box: [w, h, -1, -1] }));
  for (let i = 0; i < n; i++) {
    const l = labels[i];
    if (l < 0) continue;
    const x = i % w, y = (i - x) / w, e = info[l];
    if (owner[i] !== 255) e.drawn++;
    e.box = [Math.min(e.box[0], x), Math.min(e.box[1], y), Math.max(e.box[2], x), Math.max(e.box[3], y)];
  }
  const gap = (a, b) => Math.hypot(Math.max(0, a[0] - b[2], b[0] - a[2]), Math.max(0, a[1] - b[3], b[1] - a[3]));
  const drop = info.map((e, l) => sizes[l] < opts.minAreaPx || (e.drawn * 2 < sizes[l] && sizes[l] >= opts.minAreaPx) && info.some((f, m) => m !== l && f.drawn * 2 >= sizes[m] && gap(e.box, f.box) <= opts.dedupeReachPx));
  const out = new Uint8Array(n);
  let px = 0, lakes = 0;
  drop.forEach(v => { if (v) lakes++; });
  for (let i = 0; i < n; i++) if (labels[i] >= 0 && drop[labels[i]]) { out[i] = 1; cls[i] = CLASS.layout_land; px++; }
  return { mask: out, px, lakes };
}

// ---------------------------------------------------------------------------------------------------- create_world input
/** The kinds of the map tool's palette and the colour each is drawn in. */
export const KINDS = Object.freeze([
  { kind: 'sea', color: { r: 20, g: 60, b: 200 } }, { kind: 'plains', color: { r: 130, g: 205, b: 60 } }, { kind: 'forest', color: { r: 20, g: 120, b: 40 } },
  { kind: 'desert', color: { r: 235, g: 205, b: 40 } }, { kind: 'mountain', color: { r: 150, g: 150, b: 150 } }, { kind: 'snow', color: { r: 245, g: 245, b: 250 } },
  { kind: 'lake', color: { r: 40, g: 170, b: 240 } }, { kind: 'volcano', color: { r: 200, g: 30, b: 30 } }, { kind: 'hills', color: { r: 150, g: 90, b: 40 } },
  { kind: 'marsh', color: { r: 0, g: 95, b: 95 } }, { kind: 'jungle', color: { r: 40, g: 190, b: 160 } },
  { kind: 'impassable_mountain', color: { r: 90, g: 72, b: 72 }, from: '4.10.0' },
]);
/** The palette the installed tool accepts (a kind newer than the release is left out). */
export const paletteKinds = () => KINDS.filter(k => !k.from || toolAtLeast(k.from));
/**
 * Impassable areas painted as `impassable_mountain` (M4b; K88 makes really rough ground impassable). Only massifs
 * without a gate: a gated range (the Great Wall of Aenor, the Hiloron ring) stays a range line with `barrier` and its
 * passes until the tool cuts pass corridors through impassable areas (ZR-28 part 2). Each area is the drawn classes
 * listed, inside the region zone, at least coastClearPx from the water (the Ashen Waste's belt keeps Furviatlon, 53 px
 * inland, on Umbravel's coast), on the zone's largest landmass only when mainlandOnly (the black islands stay), and at
 * least pointClearPx from every city and realm point (impassablePoints), so a point's province stays passable (the tool
 * refuses a city or capital on impassable land, MAP_FEATURE_IN_IMPASSABLE; waste provinces run about 30 px across).
 */
export const IMPASSABLE_AREAS = Object.freeze([
  { id: 'ashen_waste', name: 'The Ashen Waste', decision: 'K89 (5 November 2026): the inner Ashen Waste of the Dead Lands is impassable; Umbravel keeps the Furviatlon coast and the black islands', zone: 'zols_mistake', classes: Object.freeze(['black']), coastClearPx: 72, pointClearPx: 48, mainlandOnly: true },
]);
/** The points impassable land keeps clear of, in world pixels: the import geography's sites and the realms' capitals
 * and seeds of the last realm_seeds.mjs run (they stand at sites and drawn labels, which the picture does not move). */
export function impassablePoints(geography = JSON.parse(readFileSync(path.join(DATA, 'import/aoaz.geography.json'), 'utf8')), seedsFile = path.join(ROOT, 'tools/politics/data/realm_seeds.json')) {
  const realms = existsSync(seedsFile) ? JSON.parse(readFileSync(seedsFile, 'utf8')).countries.realms : [];
  return [...geography.sites.filter(s => s.at).map(s => [s.at[0] * W, s.at[1] * H]), ...realms.flatMap(r => [r.capital, ...(r.seeds ?? [])].map(p => [p.x, p.y]))];
}
/** The impassable areas as a mask (1 impassable). `zones` is the region zone grid of regionZones (4-pixel cells);
 * `points` (world pixels) keep each area's pointClearPx clear. */
export function impassableMask(cls, zones, w = W, h = H, areas = IMPASSABLE_AREAS, points = []) {
  const n = w * h, zw = Math.ceil(w / 4), out = new Uint8Array(n), land = new Uint8Array(n);
  for (let i = 0; i < n; i++) land[i] = isLandClass[cls[i]] ? 1 : 0;
  const depth = insideDistance(land, w, h);
  for (const a of areas) {
    const codes = new Set(a.classes.map(c => CLASS[c])), inZone = new Uint8Array(n);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (land[i] && zones[(y >> 2) * zw + (x >> 2)] === a.zone) inZone[i] = 1; }
    let keep = null;
    if (a.mainlandOnly) { const { labels, sizes } = components4(inZone, w, h); const big = sizes.indexOf(Math.max(...sizes)); keep = l => l === big; for (let i = 0; i < n; i++) if (inZone[i] && !keep(labels[i])) inZone[i] = 0; }
    const mask = new Uint8Array(n);
    for (let i = 0; i < n; i++) if (inZone[i] && codes.has(cls[i]) && depth[i] >= 3 * a.coastClearPx) mask[i] = 1;
    const r = a.pointClearPx ?? 0;
    for (const [px, py] of r ? points : []) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) { const x = Math.floor(px) + dx, y = Math.floor(py) + dy; if (dx * dx + dy * dy <= r * r && x >= 0 && y >= 0 && x < w && y < h) mask[y * w + x] = 0; }
    for (let i = 0; i < n; i++) if (mask[i]) out[i] = 1;
  }
  return out;
}
/** Drawn class to tool kind, with the reading or decision behind each; `later` names the kind a pending tool change
 * (ZR-28) will switch the class to. River pixels take the kind of the nearest land. */
export const KIND_OF_CLASS = Object.freeze({
  sea: { kind: 'sea', why: 'drawn blue water open to the sea' },
  lake: { kind: 'lake', why: "enclosed drawn water, and the layout's lakes no drawing repeats" },
  river: { kind: null, why: 'the tool has no river kind: the nearest land class decides' },
  white: { kind: 'snow', why: "unpainted paper on land is the sheets' snow (Cold Lands, Lerenwaith, the Gunwaith neck); elsewhere a small piece inside another colour is a crayon gap and takes that colour (PICTURE_MARKS)" },
  grey: { kind: 'mountain', why: 'grey and silver crayon draws ranges and bare rock (Gigantic Mountains, Magic Mountains, Stone Forest)' },
  black: { kind: 'hills', why: "lead, 5 November 2026: the black waste of the Dead Lands (K85: formerly Zol's Mistake; The Darkness, Ergo) is hills; the inner Ashen Waste (owner K89) is painted impassable_mountain by IMPASSABLE_AREAS" },
  brown: { kind: 'hills', why: 'assumption: brown crayon draws hills and some ranges (Zilin Hills, the Rush Mountains ring); M4 lifts named ranges to mountains' },
  yellow: { kind: 'desert', why: 'yellow highlighter draws the deserts (Noris, Sun, Stabilo)' },
  orange: { kind: 'desert', why: 'assumption: orange crayon draws red deserts and badlands (Alodace)' },
  red: { kind: 'volcano', later: 'impassable (the Smoking Teeth, ZR-28)', why: 'lead, 5 November 2026: saturated red draws lava and fire ground (the Smoking Teeth, the Hellfire band); the Teeth become impassable with ZR-28' },
  khaki: { kind: 'plains', why: 'khaki draws dry plains (the vault makes the Aenor interior fertile)' },
  light_green: { kind: 'plains', why: 'light green draws grassland and plains' },
  green: { kind: 'forest', why: 'mid and dark green draw forests' },
  teal: { kind: 'marsh', why: 'assumption: blue-green crayon draws wet green land; marsh rather than jungle' },
  purple: { kind: 'forest', why: 'assumption: purple draws the Magical Forest and the Mushroom Forest' },
  pink: { kind: 'plains', why: 'assumption: pink and mauve ground (Demon and other small realms) is open land' },
  layout_land: { kind: 'plains', why: 'only where no drawn class reaches and the layout gives no colour' },
  brown_range: { kind: 'mountain', why: 'M4: a long narrow brown band is a drawn range (BROWN_RANGES); broad brown areas stay hills, and a stroke in a desert is hatching drawn as hills (PICTURE_MARKS)' },
});
/** The kind index per pixel (KINDS order); river pixels take the nearest non-river land class; `impassable` (a mask)
 * paints impassable_mountain. */
export function kindRaster(cls, w = W, h = H, impassable = null) {
  const n = w * h, idx = Object.fromEntries(KINDS.map((k, i) => [k.kind, i]));
  const river = new Uint8Array(n), land = new Uint8Array(n);
  for (let i = 0; i < n; i++) { if (cls[i] === CLASS.river) river[i] = 1; else if (isLandClass[cls[i]]) land[i] = 1; }
  const { src } = nearestSource(land, river, w, h);
  const out = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    const c = cls[i] === CLASS.river ? (src[i] >= 0 ? cls[src[i]] : CLASS.light_green) : cls[i];
    out[i] = impassable && impassable[i] ? idx.impassable_mountain : idx[KIND_OF_CLASS[CLASSES[c].id].kind];
  }
  return out;
}

/** The create_world base call of the palette route (preview; the write sets preview false). */
export function paletteCall(edge = EDGE.wanted) {
  return {
    tool: 'hoi4_map_rewrite',
    arguments: {
      workspaceId: 'zin',
      preview: true,
      operations: [{
        id: 'world',
        kind: 'create_world',
        width: W,
        height: H,
        edge: { ...edge },
        reference: { imagePath: CALL_PATHS.picture, palette: paletteKinds().map(k => ({ kind: k.kind, color: { ...k.color } })), paletteMatch: 'exact', fit: 'frame' },
        geographyPath: CALL_PATHS.geography,
        ...(toolAtLeast('4.10.0') ? { relief: { painted: { ...RELIEF.painted } }, partitionTuning: { lakeArea: LAKE_AREA }, look: LOOK } : {}),
        ...(toolAtLeast(TOOL.continentsDropped) ? { inheritedContinents: CONTINENTS } : {}),
        ...(toolAtLeast(TOOL.permanentSnow) ? { permanentSnow: { ...PERMANENT_SNOW, ...(toolAtLeast(TOOL.paintedSnowHeight) ? { paintedHeight: PAINTED_SNOW_HEIGHT } : {}) } } : {}),
      }],
    },
  };
}

// ---------------------------------------------------------------------------------------------------- drawn labels
/** How far (world pixels) a drawn label of the Islands of the South may stand from an island it names. */
export const LABEL_ISLAND_REACH_PX = 70;
/**
 * The drawn labels of the name table (docs/name_table.md) in world pixels, placed as the drawing surface places their
 * paper: through the sheet's transform (with its SHEET_OVERRIDES), a label of the Islands of the South with the shift of
 * the drawn island it stands by (fitIslands; a label by no placed island is left out), a label of a MOVED piece with
 * its shift. Reads only tracked numbers: the sheets document, the drawing surface's measures and the name table.
 */
export function drawnLabelPoints({ doc = JSON.parse(readFileSync(path.join(DATA, 'import/aoaz.sheets.json'), 'utf8')), measures = JSON.parse(readFileSync(DEFAULTS.measures, 'utf8')), text = readFileSync(path.join(ROOT, 'docs/name_table.md'), 'utf8') } = {}) {
  const sheets = new Map(doc.sheets.map(s => [s.id, SHEET_OVERRIDES[s.id] ? overrideSheet(s, SHEET_OVERRIDES[s.id]) : s]));
  for (const ex of EXTRA_SHEETS) { const e = measures.extraSheets?.[ex.id]; if (e) sheets.set(ex.id, { id: ex.id, anchor: e.anchor, target: e.target, scale: e.scale, scan: ex.scan, islands: e.islands }); }
  const sheetOfScan = scan => SCAN_SHEETS[scan] ?? EXTRA_SHEETS.find(e => e.scan === scan)?.id ?? null;
  const out = [];
  for (const l of parseLabels(text)) {
    if (!l.at) continue;
    const s = sheets.get(sheetOfScan(l.scan));
    if (!s) continue;
    const f = affineOf(s);
    let x = (f[0] * l.at[0] + f[1] * l.at[1] + f[2]) * W, y = (f[3] * l.at[0] + f[4] * l.at[1] + f[5]) * H;
    if (s.islands) {
      const near = s.islands.map(i => ({ i, d: Math.hypot(i.drawnCentre[0] - x, i.drawnCentre[1] - y) })).sort((a, b) => a.d - b.d)[0];
      if (!near || near.d > LABEL_ISLAND_REACH_PX) continue;
      x += near.i.shiftPx[0]; y += near.i.shiftPx[1];
    }
    const mv = MOVED.find(m => m.sheet === s.id && Math.hypot((m.anchor[0] - l.at[0]) * 17520, (m.anchor[1] - l.at[1]) * 12720) < 600);
    if (mv) { x += mv.shiftPx[0]; y += mv.shiftPx[1]; }
    if (x < 0 || y < 0 || x >= W || y >= H) continue;
    out.push({ name: l.name, kind: l.kind, reading: l.reading, sheet: s.id, at: [Math.round(x), Math.round(y)] });
  }
  return out;
}

// ---------------------------------------------------------------------------------------------------- measures
/** Land (1) of a class raster. */
export const landOf = cls => cls.map(c => (isLandClass[c] ? 1 : 0));

/**
 * Drawn water the owner closed. The Coldor Channel (owner, 9 November 2026: "why is there sea in between the lands? There
 * should be a large river simply, not a sea") becomes land with one large river along it, the Long Ice (the owner's
 * choice of name), flowing east into the central sea; when it freezes, yetis, other creatures and northern men cross
 * south, and the realms of the south bank keep forts along it (the owner's lore). In the box, every sea pixel no water
 * disc of openPx radius fits (the narrow channel, not the open sea at its mouths) takes the most common class of the
 * drawn land within classReachPx (the nearest land where none is that near).
 * The river's course (world pixels, source first) follows the channel's centre line read from the drawing surface;
 * size is the geography's river size (5: a great river).
 */
export const CLOSED_WATERS = Object.freeze([
  Object.freeze({
    id: 'strait_coldor_channel', name: 'Coldor Channel', box: Object.freeze([480, 640, 1440, 800]), openPx: 28, classReachPx: 12,
    river: Object.freeze({ id: 'river_long_ice', name: 'The Long Ice', size: 5, path: Object.freeze([[664, 727], [700, 736], [760, 756], [800, 754], [860, 741], [940, 740], [1000, 718], [1060, 696], [1120, 690], [1180, 683], [1240, 702], [1300, 742], [1360, 742], [1404, 742], [1436, 748]]) }),
  }),
]);
/**
 * Sites the model lacks, added to the geography the map write reads. A capital site with a country stands at that
 * realm's capital point of realm_seeds.json (writeMapGeography), so its point here is only a fallback. Oxur, the Red
 * Wake's seat in Elzon's empty tower at Nazerun (owner K107, 9 November 2026; the name is the owner's choice).
 */
export const ADDED_SITES = Object.freeze([
  Object.freeze({ id: 'site_oxur', name: 'Oxur', tags: Object.freeze(['established']), note: "Elzon's empty tower at Nazerun in the Nezer hills, the Red Wake's seat (K107).", kind: 'capital', at: Object.freeze([+(3168 / 5120).toFixed(5), +(2236 / 2560).toFixed(5)]), importance: 2, country: 'OXU' }),
]);
/**
 * Region names the geography still has from before an owner rename, as the map write names its states and strategic
 * regions after them: Zol's realm is Umbravel and its black north is the Dead Lands (owner K85, 5 November 2026).
 */
export const REGION_NAMES = Object.freeze({ region_zols_mistake: 'The Dead Lands' });
/** Closes CLOSED_WATERS in a class raster (in place) and returns the pixels filled per water. */
export function closeWaters(cls, waters = CLOSED_WATERS) {
  const out = {};
  for (const w of waters) {
    const [bx0, by0, bx1, by1] = w.box, r = w.openPx, m = 2 * r + 2;
    const x0 = Math.max(0, bx0 - m), y0 = Math.max(0, by0 - m), x1 = Math.min(W - 1, bx1 + m), y1 = Math.min(H - 1, by1 + m), ww = x1 - x0 + 1, hh = y1 - y0 + 1, n = ww * hh;
    const sea = new Uint8Array(n);
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) sea[(y - y0) * ww + x - x0] = cls[y * W + x] === CLASS.sea ? 1 : 0;
    // distance (chamfer, pixels) of each sea pixel to the nearest non-sea pixel
    const d = new Float32Array(n);
    for (let i = 0; i < n; i++) d[i] = sea[i] ? 1e9 : 0;
    for (let y = 0; y < hh; y++) for (let x = 0; x < ww; x++) { const i = y * ww + x; if (!d[i]) continue; d[i] = Math.min(d[i], x > 0 ? d[i - 1] + 1 : 1e9, y > 0 ? d[i - ww] + 1 : 1e9, x > 0 && y > 0 ? d[i - ww - 1] + 1.414 : 1e9, x + 1 < ww && y > 0 ? d[i - ww + 1] + 1.414 : 1e9); }
    for (let y = hh - 1; y >= 0; y--) for (let x = ww - 1; x >= 0; x--) { const i = y * ww + x; if (!d[i]) continue; d[i] = Math.min(d[i], x + 1 < ww ? d[i + 1] + 1 : 1e9, y + 1 < hh ? d[i + ww] + 1 : 1e9, x + 1 < ww && y + 1 < hh ? d[i + ww + 1] + 1.414 : 1e9, x > 0 && y + 1 < hh ? d[i + ww - 1] + 1.414 : 1e9); }
    // the opening: sea within r of a pixel at least r from the land
    const wide = new Uint8Array(n), r2 = r * r;
    for (let y = 0; y < hh; y++) for (let x = 0; x < ww; x++) {
      if (d[y * ww + x] < r) continue;
      for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) { const xx = x + dx, yy = y + dy; if (dx * dx + dy * dy <= r2 && xx >= 0 && yy >= 0 && xx < ww && yy < hh) wide[yy * ww + xx] = 1; }
    }
    // the closed pixels take the most common class of the drawn land near them, else the nearest land's (grown inward)
    const fill = [];
    for (let y = by0; y <= by1; y++) for (let x = bx0; x <= bx1; x++) { const i = (y - y0) * ww + x - x0; if (sea[i] && !wide[i]) fill.push(y * W + x); }
    const k = w.classReachPx, picked = new Map();
    for (const p of fill) {
      const px = p % W, py = (p - px) / W, count = new Map();
      for (let yy = Math.max(0, py - k); yy <= Math.min(H - 1, py + k); yy++) for (let xx = Math.max(0, px - k); xx <= Math.min(W - 1, px + k); xx++) { const c = cls[yy * W + xx]; if (isLandClass[c]) count.set(c, (count.get(c) ?? 0) + 1); }
      const best = [...count].sort((a2, b2) => b2[1] - a2[1] || a2[0] - b2[0])[0];
      if (best) picked.set(p, best[0]);
    }
    for (const [p, c] of picked) cls[p] = c;
    const open = new Set(fill.filter(p => !picked.has(p)));
    for (let frontier = [...open]; open.size && frontier.length;) {
      const next = [];
      for (const p of frontier) {
        const x = p % W, near = [x > 0 ? p - 1 : -1, x + 1 < W ? p + 1 : -1, p - W, p + W].filter(q => q >= 0 && q < W * H && !open.has(q) && isLandClass[cls[q]]);
        if (near.length) { cls[p] = cls[Math.min(...near)]; open.delete(p); } else next.push(p);
      }
      if (next.length === frontier.length) break;
      frontier = next;
    }
    out[w.id] = fill.length - open.size;
  }
  return out;
}
/** Land intersection over union per region zone (4-pixel zone grid of regionZones) where `valid` is set. */
export function regionIoU(a, b, zones, valid = null, w = W, h = H) {
  const acc = new Map(), all = [0, 0];
  const zw = Math.ceil(w / 4), zh = Math.ceil(h / 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x;
    if (valid && !valid[i]) continue;
    const A = a[i] === 1, B = b[i] === 1;
    if (!A && !B) continue;
    const z = zones[Math.min(zh - 1, y >> 2) * zw + Math.min(zw - 1, x >> 2)] ?? 'none';
    if (!acc.has(z)) acc.set(z, [0, 0]);
    const v = acc.get(z);
    if (A && B) { v[0]++; all[0]++; }
    v[1]++; all[1]++;
  }
  const r4 = v => Math.round(v * 10000) / 10000;
  return { total: r4(all[0] / Math.max(1, all[1])), regions: Object.fromEntries([...acc].sort((p, q) => String(p[0]).localeCompare(String(q[0]))).map(([z, v]) => [z, r4(v[0] / Math.max(1, v[1]))])) };
}
/**
 * What touches each edge of the frame: per edge the land pixels of the outermost row or column by class and by owner
 * (sheet id, `layout` where the approved layout decided), and the land runs along it.
 */
export const EDGE_DEPTH_PX = 400;
export function edgeTouch(cls, owner, sheetIds, w = W, h = H) {
  const edges = { north: [], south: [], west: [], east: [] };
  for (let x = 0; x < w; x++) { edges.north.push(x); edges.south.push((h - 1) * w + x); }
  for (let y = 0; y < h; y++) { edges.west.push(y * w); edges.east.push(y * w + w - 1); }
  const out = {};
  for (const [side, idx] of Object.entries(edges)) {
    const byClass = {}, bySheet = {};
    let land = 0, runs = 0, prev = false;
    for (const i of idx) {
      const isLand = isLandClass[cls[i]];
      if (isLand) {
        land++;
        const c = CLASSES[cls[i]].id, s = owner[i] === 255 ? 'layout' : sheetIds[owner[i]];
        byClass[c] = (byClass[c] ?? 0) + 1; bySheet[s] = (bySheet[s] ?? 0) + 1;
        if (!prev) runs++;
      }
      prev = isLand;
    }
    // how close land comes to the edge: the smallest depth (pixels inward) of land, by owner, within EDGE_DEPTH_PX
    const nearest = {};
    for (let t = 0; t < idx.length; t++) for (let d = 0; d < EDGE_DEPTH_PX; d++) {
      const x = side === 'west' ? d : side === 'east' ? w - 1 - d : t, y = side === 'north' ? d : side === 'south' ? h - 1 - d : t;
      const i = y * w + x;
      if (!isLandClass[cls[i]]) continue;
      const s = owner[i] === 255 ? 'layout' : sheetIds[owner[i]];
      if (nearest[s] === undefined || d < nearest[s]) nearest[s] = d;
      break;
    }
    out[side] = { lengthPx: idx.length, landPx: land, landRuns: runs, byClass, bySheet, nearestLandDepthPx: nearest };
  }
  return out;
}
/** Run-length rows of one value of a raster: [[y, x0, x1], ...] (inclusive), the format of surface_fixes.json. */
export function rleRows(raster, value, w = W, h = H) {
  const rows = [];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (raster[y * w + x] !== value) continue;
    let e = x;
    while (e + 1 < w && raster[y * w + e + 1] === value) e++;
    rows.push([y, x, e]); x = e;
  }
  return rows;
}
/** Label anchors (drawing frame) of the name table on a sheet, in scan pixels. */
export function labelAnchors(text, sheetId, scan, scanName = null) {
  return parseLabels(text).filter(l => SCAN_SHEETS[l.scan] === sheetId || (scanName && l.scan === scanName)).map(l => ({ name: l.name, x: Math.round(l.at[0] * scan.width), y: Math.round(l.at[1] * scan.height) }));
}
/** Share of anchors with a masked pixel within `radiusPx` (scan pixels). */
export function anchorsHit(anchors, mask, crop, radiusPx) {
  let hit = 0, n = 0;
  for (const a of anchors) {
    const cx = a.x - crop.left, cy = a.y - crop.top;
    if (cx < 0 || cy < 0 || cx >= crop.width || cy >= crop.height) continue;
    n++;
    let found = false;
    for (let y = Math.max(0, cy - radiusPx); y <= Math.min(crop.height - 1, cy + radiusPx) && !found; y++) for (let x = Math.max(0, cx - radiusPx); x <= Math.min(crop.width - 1, cx + radiusPx); x++) if (mask[y * crop.width + x]) { found = true; break; }
    if (found) hit++;
  }
  return { anchors: n, hit };
}

// ---------------------------------------------------------------------------------------------------- outlined sea
/**
 * Sea drawn as a pale wash the colour of the land beside it (the Sun sheet's Sea of Gods: pale yellow-green like the
 * Sunhot Grasslands): the pencil coastlines are the boundary. Walls are pencil strokes, pixels of the grain-smoothed
 * picture (pencilGrainPx) darker than its grey closing over pencilWindowPx by pencilDropMin in some channel and nearly
 * grey (pencilChromaMax), plus the paper's foot (footPx rows, where the drawn land runs off the paper). The sea is
 * flooded from the drawn open water (blue above blueMin, bluer than red by blueOverRed and than green by blueOverGreen,
 * in pieces of at least seaMinPx, so a lake inside a land floods nothing) through the free space eroded by gapPx, so it never squeezes through a gap in a coastline narrower than twice that,
 * then grown back by gapPx; a flooded pixel is sea only when it is pale wash (luminance at least paleLumMin, chroma at
 * most paleChromaMax) or the blue itself, so a strongly coloured land the flood touched stays land. What is left as
 * land, its pencil included, is opened over streakPx (the wash's crayon streaks and the lettering on the sea go) and its
 * pieces under minLandPx are sea. Returns the sea flag per pixel.
 */
export const OUTLINE_SEA = Object.freeze({
  pencilGrainPx: 1, pencilWindowPx: 9, pencilDropMin: 25, pencilChromaMax: 45, footPx: 40,
  blueMin: 170, blueOverRed: 70, blueOverGreen: 30, seaMinPx: 100000, gapPx: 12, paleLumMin: 212, paleChromaMax: 90, streakPx: 15, minLandPx: 6000,
});
export function outlineSea(rgb, w, h, opts = OUTLINE_SEA) {
  const n = w * h, blur = rgb.map(c => boxBlur(c, w, h, opts.pencilGrainPx)), bg = blur.map(c => closing(c, w, h, opts.pencilWindowPx));
  const free = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    const r = blur[0][i], g = blur[1][i], b = blur[2][i];
    const drop = Math.max(bg[0][i] - r, bg[1][i] - g, bg[2][i] - b), chroma = Math.max(r, g, b) - Math.min(r, g, b);
    free[i] = (drop >= opts.pencilDropMin && chroma <= opts.pencilChromaMax) || i >= (h - opts.footPx) * w ? 0 : 255;
  }
  const isBlue = i => rgb[2][i] > opts.blueMin && rgb[2][i] - rgb[0][i] > opts.blueOverRed && rgb[2][i] - rgb[1][i] > opts.blueOverGreen;
  // flood the eroded free space from the blue, then grow it back
  const eroded = squareFilter(free, w, h, 2 * opts.gapPx + 1, false), flood = new Uint8Array(n), queue = new Int32Array(n);
  let tail = 0;
  // seeds: the open water only (a blue piece of at least seaMinPx); a lake drawn inside a land floods nothing
  const blue = new Uint8Array(n);
  for (let i = 0; i < n; i++) if (eroded[i] && isBlue(i)) blue[i] = 1;
  const bp = components4(blue, w, h);
  for (let i = 0; i < n; i++) if (blue[i] && bp.sizes[bp.labels[i]] >= opts.seaMinPx) { flood[i] = 255; queue[tail++] = i; }
  for (let head = 0; head < tail; head++) {
    const c = queue[head], x = c % w;
    for (const q of [x > 0 ? c - 1 : -1, x + 1 < w ? c + 1 : -1, c >= w ? c - w : -1, c + w < n ? c + w : -1]) if (q >= 0 && !flood[q] && eroded[q]) { flood[q] = 255; queue[tail++] = q; }
  }
  const reach = squareFilter(flood, w, h, 2 * opts.gapPx + 3, true);
  const sea = new Uint8Array(n), land = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    if (!free[i]) continue;
    const r = blur[0][i], g = blur[1][i], b = blur[2][i];
    const pale = luminance(r, g, b) >= opts.paleLumMin && Math.max(r, g, b) - Math.min(r, g, b) <= opts.paleChromaMax;
    if (reach[i] && (pale || isBlue(i))) sea[i] = 1; else land[i] = 255;
  }
  // land with its pencil (hatching, inner outlines and lettering inside a land are land): the wash's streaks and the
  // lettering written on the sea are thin or small pieces of it and go to the sea
  const notSea = new Uint8Array(n);
  for (let i = 0; i < n; i++) notSea[i] = sea[i] ? 0 : 255;
  const kept = opening(notSea, w, h, opts.streakPx).map(v => (v ? 1 : 0));
  const { labels, sizes } = components4(kept, w, h);
  let smallPiecesPx = 0;
  for (let i = 0; i < n; i++) {
    const keep = kept[i] && sizes[labels[i]] >= opts.minLandPx;
    if (!keep && !sea[i]) smallPiecesPx++;
    sea[i] = keep ? 0 : 1;
  }
  let seaPx = 0;
  for (let i = 0; i < n; i++) if (sea[i]) seaPx++;
  return { sea, seaPx, smallPiecesPx };
}

// ---------------------------------------------------------------------------------------------------- one sheet
/** Read one sheet: crop, lettering, inpaint, classes. `scanCrop`/`workingCrop` return RGBA or RGB raw buffers. */
export async function readSheet(sheet, scan, readCrop, readWorkingCrop, opts = LETTERING) {
  const pad = Math.max(opts.windowPx, opts.markerWindowPx, opts.seamWindowPx);
  const crop = sheetCrop(sheet, scan, pad);
  const raw = await readCrop(crop);
  const rgb = planes(raw.data, crop.width, crop.height, raw.channels);
  let fromWorking = 0;
  if (raw.channels === 4) {
    let transparent = false;
    for (let i = 0; i < crop.width * crop.height; i++) if (raw.data[i * 4 + 3] < 128) { transparent = true; break; }
    if (transparent && readWorkingCrop) {
      const wk = await readWorkingCrop(crop);
      const wp = planes(wk.data, crop.width, crop.height, wk.channels);
      for (let i = 0; i < crop.width * crop.height; i++) if (raw.data[i * 4 + 3] < 128) { rgb[0][i] = wp[0][i]; rgb[1][i] = wp[1][i]; rgb[2][i] = wp[2][i]; fromWorking++; }
    }
  }
  const original = rgb.map(c => c.slice());
  const lm = letteringMask(rgb, crop.width, crop.height, opts);
  const band = new Uint8Array(crop.width * crop.height);
  const joins = maskJoins(rgb, crop.width, crop.height, crop, scan, SHEET_JOINS[sheet.id] ?? [], lm.mask, JOIN_SEARCH, band);
  const masked = growMask(lm.mask, crop.width, crop.height, opts.haloPx);
  // the join bands with the halo the inpainting grew around them (their frame ink and paper shadow included)
  const joinBand = joins.some(j => j.found) ? growMask(band, crop.width, crop.height, opts.haloPx) : null;
  // a sheet whose sea is a pale wash the colour of its land: the pencil coastlines decide (outlineSea)
  const outlined = sheet.outlineLand ? outlineSea(original, crop.width, crop.height) : null;
  inpaintNearest(rgb, masked, crop.width, crop.height);
  const cls = classifyPlanes(rgb, crop.width, crop.height);
  if (outlined) {
    // the coastlines decide land and sea: inside a coast, pale crayon the water test reads as water, or the paper test
    // as unpainted paper (which would draw nothing), takes the nearest crayon land class
    const n = cls.length, landCls = new Uint8Array(n), wet = new Uint8Array(n);
    for (let i = 0; i < n; i++) {
      if (outlined.sea[i]) cls[i] = CLASS.sea;
      else if (isLandClass[cls[i]] && cls[i] !== CLASS.white) landCls[i] = 1;
      else wet[i] = 1;
    }
    const { src } = nearestSource(landCls, wet, crop.width, crop.height);
    for (let i = 0; i < n; i++) if (wet[i]) cls[i] = src[i] >= 0 ? cls[src[i]] : CLASS.light_green;
  }
  return { crop, original, cleaned: rgb, mask: lm.mask, masked, cls, inkPx: lm.inkPx, seamPx: lm.seamPx, blobPx: lm.blobPx, fromWorking, joins, joinBand, outlined: outlined && { seaPx: outlined.seaPx, smallPiecesPx: outlined.smallPiecesPx } };
}

/** The sheets (or `layout`) that decided the pixels on both sides of a straight coast run. */
function straightOwners(r, owner, doc) {
  const ids = new Set();
  if (r.axis === 'horizontal') for (let x = r.x0; x <= r.x1; x++) for (const y of [r.y - 0.5, r.y + 0.5]) ids.add(owner[y * W + x]);
  else for (let y = r.y0; y <= r.y1; y++) for (const x of [r.x - 0.5, r.x + 0.5]) ids.add(owner[y * W + x]);
  return [...ids].map(k => (k === 255 ? 'layout' : doc.sheets[k].id)).sort();
}
// ---------------------------------------------------------------------------------------------------- the picture
/**
 * Passes through painted mountains (M4): those whose disc (their width, else the tool's GEO.toolPassWidth) is at least
 * GEO.paintedPassShare drawn mountain or volcano. The painted relief only ever raises the ground, so it would fill the
 * saddle back to the painted crest and the write stops on a pass no lower than the crest either side
 * (MAP_PASS_NOT_LOWER); such a pass cuts a deeper saddle (writeMapGeography), and before TOOL.saddleHeld (the release
 * that holds the painted relief to each pass saddle) the picture paints a notch of hills GEO.passNotchWidths pass widths
 * round it.
 */
export function paintedPasses(cls, passes, w = W, h = H) {
  const high = new Set(CLASSES.filter(c => ['mountain', 'volcano'].includes(KIND_OF_CLASS[c.id]?.kind)).map(c => c.code));
  return passes.filter(p => {
    const cx = Math.floor(p.position[0] * w), cy = Math.floor(p.position[1] * h), r = Math.max(1, Math.round(((p.width ?? GEO.toolPassWidth) * w) / 2));
    let on = 0, all = 0;
    for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) { const x = cx + dx, y = cy + dy; if (dx * dx + dy * dy > r * r || x < 0 || y < 0 || x >= w || y >= h) continue; all++; if (high.has(cls[y * w + x])) on++; }
    return all > 0 && on / all >= GEO.paintedPassShare;
  });
}
/** The passes of the map write before any move: the tracked import geography's and the strategic ones (STRATEGIC_RANGES). */
export function mapPasses(geography = JSON.parse(readFileSync(path.join(DATA, 'import/aoaz.geography.json'), 'utf8'))) {
  return [...geography.passes.filter(p => p.position), ...STRATEGIC_RANGES.flatMap(sr => sr.passes.map(ps => ({ id: ps.id, position: [ps.atPx[0] / W, ps.atPx[1] / H], width: ps.widthPx / W })))];
}
/** Paints the hills notch of each pass through painted mountains into a kind raster (in place); returns the pixels. */
export function notchPasses(kinds, cls, passes, w = W, h = H) {
  const idx = Object.fromEntries(KINDS.map((k, i) => [k.kind, i])), high = new Set([idx.mountain, idx.volcano]);
  let px = 0;
  for (const p of paintedPasses(cls, passes, w, h)) {
    const cx = Math.floor(p.position[0] * w), cy = Math.floor(p.position[1] * h), r = Math.max(1, Math.round((p.width ?? GEO.toolPassWidth) * w * GEO.passNotchWidths));
    for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) { const x = cx + dx, y = cy + dy, i = y * w + x; if (dx * dx + dy * dy > r * r || x < 0 || y < 0 || x >= w || y >= h || !high.has(kinds[i])) continue; kinds[i] = idx.hills; px++; }
  }
  return px;
}
/**
 * The picture's reading of two drawn marks that are not terrain (M11; the lead's close capture near Delbiz of 8 November
 * 2026, where both read as blotches): a small piece of unpainted paper inside another colour, outside the snow zones,
 * is a gap in the crayon and takes the colour around it (it would be snow); a brown stroke lying in a desert is hatching
 * on the sand, not a range, and is drawn as hills (it would be mountain). Unpainted paper beside mountains, water or
 * other paper stays snow (snowcaps, ice shores). The class raster itself is unchanged.
 */
export const PICTURE_MARKS = Object.freeze({ whiteGapMaxPx: 2000, snowZones: Object.freeze(['cold_lands', 'windwaith', 'north_lands']), snowRing: Object.freeze(['grey', 'brown_range', 'sea', 'lake']), snowRingShare: 0.5, desertRing: Object.freeze(['orange', 'yellow']), desertRingShare: 0.5 });
export function pictureClasses(cls, zones, w = W, h = H, opts = PICTURE_MARKS) {
  const n = w * h, zw = Math.ceil(w / 4), out = Uint8Array.from(cls);
  // the classes round each 4-connected piece of one class
  const pieces = code => {
    const m = new Uint8Array(n);
    for (let i = 0; i < n; i++) if (cls[i] === code) m[i] = 1;
    const { labels, sizes } = components4(m, w, h), ring = sizes.map(() => new Map()), zone = sizes.map(() => new Map());
    for (let i = 0; i < n; i++) {
      const l = labels[i];
      if (l < 0) continue;
      const x = i % w, y = (i - x) / w, z = zones[(y >> 2) * zw + (x >> 2)];
      zone[l].set(z, (zone[l].get(z) ?? 0) + 1);
      for (const q of [x > 0 ? i - 1 : -1, x + 1 < w ? i + 1 : -1, i - w, i + w]) if (q >= 0 && q < n && labels[q] !== l) ring[l].set(cls[q], (ring[l].get(cls[q]) ?? 0) + 1);
    }
    const share = (l, ids) => { const t = [...ring[l].values()].reduce((a, b) => a + b, 0); return t ? ids.reduce((a, id) => a + (ring[l].get(CLASS[id]) ?? 0), 0) / t : 0; };
    const zoneOf = l => [...zone[l]].sort((a, b) => b[1] - a[1])[0]?.[0];
    return { labels, sizes, share, zoneOf };
  };
  // paper gaps: filled from the nearest land of another colour
  const white = pieces(CLASS.white), gap = white.sizes.map((size, l) => size <= opts.whiteGapMaxPx && !opts.snowZones.includes(white.zoneOf(l)) && white.share(l, opts.snowRing) < opts.snowRingShare);
  const todo = new Uint8Array(n), source = new Uint8Array(n);
  let whiteGapPx = 0;
  for (let i = 0; i < n; i++) {
    if (white.labels[i] >= 0 && gap[white.labels[i]]) { todo[i] = 1; whiteGapPx++; }
    else if (isLandClass[cls[i]] && cls[i] !== CLASS.white && cls[i] !== CLASS.river) source[i] = 1;
  }
  const { src } = nearestSource(source, todo, w, h);
  for (let i = 0; i < n; i++) if (todo[i] && src[i] >= 0) out[i] = cls[src[i]];
  // desert hatching: hills
  const brown = pieces(CLASS.brown_range), hatch = brown.sizes.map((_, l) => brown.share(l, opts.desertRing) >= opts.desertRingShare);
  let hatchPx = 0;
  for (let i = 0; i < n; i++) if (brown.labels[i] >= 0 && hatch[brown.labels[i]]) { out[i] = CLASS.brown; hatchPx++; }
  return { cls: out, whiteGapPx, whiteGaps: gap.filter(Boolean).length, hatchPx, hatches: hatch.filter(Boolean).length };
}
/** The create_world picture (one paletteKinds colour per pixel), its palette record and the base call, from a class
 * raster read through pictureClasses; the impassable areas are painted when the installed tool takes them, and while
 * the painted relief fills pass saddles the passes through painted mountains are notched. Returns the pixels per kind
 * and the marks pictureClasses read. */
export async function writePicture(raw, zones, outDir = DEFAULTS.out, passes = mapPasses()) {
  const { default: sharp } = await import('sharp');
  const marks = pictureClasses(raw, zones), cls = marks.cls;
  const impassable = toolAtLeast('4.10.0') ? impassableMask(cls, zones, W, H, IMPASSABLE_AREAS, impassablePoints()) : null;
  const kinds = kindRaster(cls, W, H, impassable);
  if (toolAtLeast('4.10.0') && !toolAtLeast(TOOL.saddleHeld)) notchPasses(kinds, cls, passes);
  const rgb = Buffer.alloc(W * H * 3), kindCount = {};
  for (let i = 0; i < kinds.length; i++) { const c = KINDS[kinds[i]]; rgb[i * 3] = c.color.r; rgb[i * 3 + 1] = c.color.g; rgb[i * 3 + 2] = c.color.b; kindCount[c.kind] = (kindCount[c.kind] ?? 0) + 1; }
  await sharp(rgb, { raw: { width: W, height: H, channels: 3 } }).png({ compressionLevel: 9 }).toFile(path.join(outDir, 'create_world_input.png'));
  writeFileSync(path.join(outDir, 'create_world_palette.json'), `${JSON.stringify({ note: 'The palette of create_world_input.png (5,120 x 2,560, every pixel one entry); tools/content/geography/drawing_surface.mjs. Drawn classes map to kinds by KIND_OF_CLASS; IMPASSABLE_AREAS paint impassable_mountain from HOI4 Agent Tools 4.10.0.', width: W, height: H, release: TOOL.release, palette: paletteKinds(), classToKind: KIND_OF_CLASS, impassableAreas: IMPASSABLE_AREAS }, null, 1)}\n`);
  // the map write's base call: the palette picture as an exact, frame-fitted reference (no OCR, no smoothing, no
  // political reading), the geography model for relief, rivers and names; realm_seeds.mjs adds the countries
  writeFileSync(DEFAULTS.call, `${JSON.stringify(paletteCall(), null, 1)}\n`);
  return { ...kindCount, marks: { whiteGaps: marks.whiteGaps, whiteGapPx: marks.whiteGapPx, hatches: marks.hatches, hatchPx: marks.hatchPx } };
}

// ---------------------------------------------------------------------------------------------------- feature surface
/**
 * The model's point features (sites, volcanoes, river sources and mouths) that stand on the wrong surface of the
 * drawing surface, each with the nearest point of the right one (import_measures.mjs featureSurface on the drawn land),
 * written to import/feature_surface.json for convert_for_import.mjs: the map write reads the drawing surface, so the
 * model's points follow its coast. Numbers only.
 */
export function writeFeatureSurface(land, model = JSON.parse(readFileSync(path.join(DATA, 'aoaz.repaired.json'), 'utf8')), file = DEFAULTS.features) {
  const surface = featureSurface(model, land);
  writeFileSync(file, `${JSON.stringify({ note: 'Point features of the model that stand on the wrong surface of the drawing surface (tools/content/geography/drawing_surface.mjs, the land the map write reads), each with the nearest point of the right surface; measured by import_measures.mjs featureSurface and applied by convert_for_import.mjs. Numbers only.', reachPx: SURFACE.reachPx, ...surface }, null, 1)}
`);
  return surface;
}

// ---------------------------------------------------------------------------------------------------- map geography
/**
 * The geography the map write reads (private, written next to the palette picture): the tracked import geography
 * (convert_for_import.mjs, aoaz.geography.json) with its lands redrawn on the drawing surface, so the model's land
 * agrees with the coast the picture draws. Each drawn landmass of at least GEO.minLandPx is outlined (simplified to
 * GEO.tolPx, more where a ring would pass the schema's GEO.maxRingVertices) and takes the id, name and region of the
 * model land it overlaps most (a second piece of one model land takes the id with a numeral; a piece over no model land
 * is an unnamed island). A lake whose marker stands on no drawn land is held back; a kept lake takes the outline of the
 * drawn lake its marker stands in, since the tool ends a river in a lake only on land touching the lake's own polygon.
 * A river runs over the drawn land its source stands on: a mouth on land ends in the drawn lake whose box holds it, else
 * at the nearest drawn water within GEO.reachPx, else is held back; a mouth point more than GEO.mouthCoastPx from that
 * land moves to its nearest coast within GEO.mouthReachPx; a river whose lake that land does not touch is held back;
 * source and via points on water or other land are moved onto its land or dropped, and so are via points within
 * GEO.viaMouthGapPx of a mouth point (the tool's river grid is half resolution, and a river never re-enters its own
 * cells, so a via beside the mouth can wall it off). A pass through painted mountains (paintedPasses) cuts a
 * paintedPassDepth saddle unless the model sets its depth, and the picture notches the range there (writePicture).
 * Sites, volcanoes, passes, places and strait ends
 * on water move to the nearest land within GEO.reachPx (a capital site to its realm's capital point, another site or a
 * volcano to the one drawn label of its name); a strait whose ends then stand on one drawn land, or cross more
 * than GEO.maxCrossingPx of water (M6: no crossing over 60 px), is held back. Returns the counts and what was held back.
 */
/**
 * Strategic ranges of the map write (M4b, K88 and K89), traced on the drawing surface in world pixels: a closed ring is
 * an impassable wall (no province straddles it, impassable rows across it) except at its passes, which keep a relief
 * saddle and a fort. The Hiloron ring follows the drawn Hiloron Mountains and the ruled sea face (RULINGS); its only way
 * in is the Hilorn Gap in the south, between the ring's southern arc and the inner range below Granit. `trim` cuts the
 * model's own copy of the ring off a range of the import geography (the Hiloff Rim keeps its coastal ridge north of
 * the ring).
 */
export const STRATEGIC_RANGES = Object.freeze([
  {
    range: { id: 'range_hiloron_ring', name: 'Hiloron Mountains', tags: ['established'], note: 'The ring of the Hiloron Mountains round Hirolon, traced on the drawing; closed but for the Hilorn Gap (K88, K89).', closed: true, profile: 'wall', barrier: 'impassable', peak: 0.85, halfWidthPx: 7, pathPx: [[2833, 1488], [2826, 1500], [2822, 1515], [2821, 1535], [2822, 1552], [2826, 1566], [2836, 1578], [2850, 1585], [2867, 1588], [2880, 1582], [2894, 1570], [2905, 1550], [2918, 1530], [2930, 1508], [2934, 1484], [2917, 1470], [2891, 1462], [2857, 1464], [2840, 1470]] },
    passes: [{ id: 'pass_hilorn_gap', name: 'Hilorn Gap', tags: ['proposed'], note: 'The only way into Hirolon\'s ring, from Holo in the south (K89).', atPx: [2880, 1582], widthPx: 14, depth: 0.5, fort: 3 }],
    trim: { id: 'range_hiloff_rim', keep: 12 },
    decision: 'K88, K89 (5 November 2026)',
  },
]);
export const GEO = Object.freeze({ minLandPx: 24, tolPx: 1, maxRingVertices: 2000, reachPx: 96, maxCrossingPx: 60, siteGapPx: 4, labelMovePx: 40, mouthCoastPx: 3, mouthReachPx: 480, viaMouthGapPx: 12, toolPassWidth: 0.006, paintedPassShare: 0.5, paintedPassDepth: 0.85, passNotchWidths: 1, out: path.join(ROOT, '.tmp/drawing_surface/geography.json') });
export async function writeMapGeography(cls, { geography = JSON.parse(readFileSync(path.join(DATA, 'import/aoaz.geography.json'), 'utf8')), measures = JSON.parse(readFileSync(DEFAULTS.measures, 'utf8')), file = GEO.out } = {}) {
  const { outlines, simplifyRing } = await import('../../politics/geometry.mjs');
  const n = W * H, land = landOf(cls), report = { lands: 0, landsHeld: [], lakesHeld: [], riversHeld: [], riversMoved: [], pointsMoved: [], pointsHeld: [], pointsAtLabels: [], straitsHeld: [] };
  const inRing = (x, y, r) => { let a = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const p = r[j], q = r[i]; if ((p[1] > y) !== (q[1] > y) && x < p[0] + ((y - p[1]) * (q[0] - p[0])) / (q[1] - p[1])) a = !a; } return a; };
  // the model land under each pixel
  const modelOf = new Int16Array(n).fill(-1);
  geography.lands.forEach((l, k) => { const m = fillRings(l.polygons, new Uint8Array(n), 1, W, H); for (let i = 0; i < n; i++) if (m[i]) modelOf[i] = k; });
  const { labels, sizes } = components4(land, W, H);
  const votes = sizes.map(() => new Map());
  for (let i = 0; i < n; i++) { const l = labels[i]; if (l >= 0 && modelOf[i] >= 0) votes[l].set(modelOf[i], (votes[l].get(modelOf[i]) ?? 0) + 1); }
  const order = sizes.map((a, l) => l).filter(l => sizes[l] >= GEO.minLandPx).sort((a, b) => sizes[b] - sizes[a] || a - b);
  const used = new Map(), lands = [];
  let unnamed = 0;
  for (const l of order) {
    const mask = new Uint8Array(n);
    let x0 = W, y0 = H, x1 = 0, y1 = 0;
    for (let i = 0; i < n; i++) if (labels[i] === l) { mask[i] = 1; const x = i % W, y = (i - x) / W; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    // outline on a crop of the piece's box
    const bw = x1 - x0 + 1, bh = y1 - y0 + 1, crop = new Uint8Array(bw * bh);
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) crop[(y - y0) * bw + x - x0] = mask[y * W + x];
    let rings = outlines(crop, bw, bh, 1, { tolPx: GEO.tolPx, minAreaPx: GEO.minLandPx });
    rings = rings.map(r => { let t = GEO.tolPx, q = r; while (q.length > GEO.maxRingVertices) { t *= 1.5; q = simplifyRing(r, t); } return q; });
    if (!rings.length) continue;
    const poly = rings.map(r => r.map(([x, y]) => [+(Math.min(W, Math.max(0, x + x0)) / W).toFixed(5), +(Math.min(H, Math.max(0, y + y0)) / H).toFixed(5)]));
    const best = [...votes[l]].sort((a, b) => b[1] - a[1] || a[0] - b[0])[0];
    const model = best ? geography.lands[best[0]] : null;
    let id = model ? model.id : `land_drawn_${++unnamed}`;
    if (model) { const k = (used.get(id) ?? 0) + 1; used.set(id, k); if (k > 1) id = `${id}_${k}`; }
    lands.push({ id, ...(model?.name && used.get(model.id) === 1 ? { name: model.name } : {}), tags: model?.tags ?? ['proposed'], note: `The drawn land of the owner's drawing (${sizes[l]} px)${model ? `, over the model's ${model.id}` : ''}; drawing_surface.mjs writeMapGeography.`, polygons: poly, kind: sizes[l] > 200000 ? 'continent' : 'island', ...(model?.region ? { region: model.region } : {}) });
  }
  report.lands = lands.length;
  report.landsHeld = geography.lands.filter(m => !used.has(m.id)).map(m => m.id);
  const onLand = (x, y) => { const xi = Math.floor(x * W), yi = Math.floor(y * H); return xi >= 0 && yi >= 0 && xi < W && yi < H && land[yi * W + xi] === 1; };
  const nearest = (p, want, reach = GEO.reachPx) => {
    const cx = Math.floor(p[0] * W), cy = Math.floor(p[1] * H);
    for (let r = 1; r <= reach; r++) {
      let best = null, bd = Infinity;
      for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
        const x = cx + dx, y = cy + dy;
        if (x < 0 || y < 0 || x >= W || y >= H || land[y * W + x] !== want) continue;
        const d = dx * dx + dy * dy;
        if (d < bd) { bd = d; best = [+((x + 0.5) / W).toFixed(5), +((y + 0.5) / H).toFixed(5)]; }
      }
      if (best) return best;
    }
    return null;
  };
  // lakes: a marker on no drawn land is held back; a kept lake takes the outline of the drawn lake its marker stands in
  const lakeBox = new Map((measures.lakes ?? []).flatMap(d => (d.modelLakeIds ?? []).map(id => [id, d])));
  const centreOf = l => { const r = l.polygons?.[0]; return r ? [r.reduce((a, p) => a + p[0], 0) / r.length, r.reduce((a, p) => a + p[1], 0) / r.length] : l.center; };
  const water = new Uint8Array(n);
  for (let i = 0; i < n; i++) water[i] = cls[i] === CLASS.lake ? 1 : 0;
  const drawnLakes = components4(water, W, H), lakePart = new Map(), partTaken = new Set();
  report.lakesOutlined = [];
  const lakes = geography.lakes.filter(l => {
    const c = centreOf(l);
    const inside = lands.some(g => g.polygons.some(q => inRing(c[0], c[1], q)));
    if (!inside) report.lakesHeld.push(l.id);
    return inside;
  }).map(l => {
    const c = centreOf(l), part = drawnLakes.labels[Math.min(H - 1, Math.floor(c[1] * H)) * W + Math.min(W - 1, Math.floor(c[0] * W))];
    if (part < 0 || partTaken.has(part)) return l;
    let x0 = W, y0 = H, x1 = 0, y1 = 0;
    for (let i = 0; i < n; i++) if (drawnLakes.labels[i] === part) { const x = i % W, y = (i - x) / W; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    const bw = x1 - x0 + 1, bh = y1 - y0 + 1, crop = new Uint8Array(bw * bh);
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) crop[(y - y0) * bw + x - x0] = drawnLakes.labels[y * W + x] === part ? 1 : 0;
    const ring = outlines(crop, bw, bh, 1, { tolPx: GEO.tolPx }).sort((a, b) => b.length - a.length)[0];
    if (!ring || ring.length > GEO.maxRingVertices) return l;
    partTaken.add(part); lakePart.set(l.id, part); report.lakesOutlined.push(l.id);
    return { ...l, polygons: [ring.map(([x, y]) => [+((x + x0) / W).toFixed(5), +((y + y0) / H).toFixed(5)])] };
  });
  const lakeIds = new Set(lakes.map(l => l.id));
  // the drawn land piece under a point, and the nearest water pixel beside a given piece (its coast)
  const pieceAt = p => labels[Math.min(H - 1, Math.floor(p[1] * H)) * W + Math.min(W - 1, Math.floor(p[0] * W))];
  const besidePiece = (i, piece) => { const x = i % W; return (x > 0 && labels[i - 1] === piece) || (x + 1 < W && labels[i + 1] === piece) || (i >= W && labels[i - W] === piece) || (i + W < n && labels[i + W] === piece); };
  const coastOf = (p, piece, reach = GEO.mouthReachPx) => {
    const cx = Math.floor(p[0] * W), cy = Math.floor(p[1] * H);
    for (let r = 0; r <= reach; r++) {
      let best = null, bd = Infinity;
      for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
        const x = cx + dx, y = cy + dy, i = y * W + x;
        if (x < 0 || y < 0 || x >= W || y >= H || land[i] || !besidePiece(i, piece)) continue;
        const d = dx * dx + dy * dy;
        if (d < bd) { bd = d; best = [+((x + 0.5) / W).toFixed(5), +((y + 0.5) / H).toFixed(5)]; }
      }
      if (best) return best;
    }
    return null;
  };
  const lakeTouches = (id, piece) => { const part = lakePart.get(id); if (part === undefined) return true; for (let i = 0; i < n; i++) if (drawnLakes.labels[i] === part && besidePiece(i, piece)) return true; return false; };
  // rivers
  const rivers = [];
  // the rivers of the closed waters (CLOSED_WATERS) run where the drawing had water
  const closedRivers = CLOSED_WATERS.filter(w => w.river).map(({ river: r, name }) => ({ id: r.id, name: r.name, tags: ['established'], note: `The owner's river where the drawing has the ${name} (9 November 2026): frozen in winter, the road south for yetis, other creatures and northern men; the realms of the south bank keep forts along it. drawing_surface.mjs CLOSED_WATERS.`, source: [+(r.path[0][0] / W).toFixed(5), +(r.path[0][1] / H).toFixed(5)], mouth: [+(r.path.at(-1)[0] / W).toFixed(5), +(r.path.at(-1)[1] / H).toFixed(5)], via: r.path.slice(1, -1).map(([x, y]) => [+(x / W).toFixed(5), +(y / H).toFixed(5)]), size: r.size }));
  for (const r of [...geography.rivers, ...closedRivers]) {
    let source = r.source, mouth = r.mouth;
    if (!onLand(...source)) { const s2 = nearest(source, 1); if (!s2) { report.riversHeld.push({ id: r.id, why: 'source on water, no land near' }); continue; } source = s2; }
    if (Array.isArray(mouth)) {
      // a mouth in or beside a drawn lake ends in that lake (the lake is a marker in the model, so the point itself is
      // land to the model); else a mouth on the drawn land moves to the nearest drawn water
      const lk = lakes.find(l => { const d = lakeBox.get(l.id); return d && mouth[0] * W >= d.box[0] - 4 && mouth[0] * W <= d.box[2] + 4 && mouth[1] * H >= d.box[1] - 4 && mouth[1] * H <= d.box[3] + 4; });
      if (lk) { mouth = { lake: lk.id }; report.riversMoved.push({ id: r.id, to: `lake ${lk.id}` }); }
      else if (onLand(...mouth)) { const m2 = nearest(mouth, 0); if (!m2) { report.riversHeld.push({ id: r.id, why: 'mouth on land, no water near' }); continue; } mouth = m2; report.riversMoved.push({ id: r.id, to: 'nearest water' }); }
    }
    if (mouth?.lake && !lakeIds.has(mouth.lake)) { const m2 = Array.isArray(r.mouth) ? r.mouth : null; if (!m2) { report.riversHeld.push({ id: r.id, why: `its lake ${mouth.lake} is held back` }); continue; } }
    // the river runs over the drawn land its source stands on: its lake touches that land, its mouth point is on its coast
    const piece = pieceAt(source);
    if (mouth?.lake && !lakeTouches(mouth.lake, piece)) { report.riversHeld.push({ id: r.id, why: `its lake ${mouth.lake} lies on other land` }); continue; }
    if (Array.isArray(mouth)) {
      const m2 = coastOf(mouth, piece);
      if (!m2) { report.riversHeld.push({ id: r.id, why: `no coast of its land within ${GEO.mouthReachPx} px of its mouth` }); continue; }
      if (Math.hypot((m2[0] - mouth[0]) * W, (m2[1] - mouth[1]) * H) > GEO.mouthCoastPx) { mouth = m2; report.riversMoved.push({ id: r.id, to: 'the coast of its land' }); }
    }
    const via = (r.via ?? []).filter(p => onLand(...p) && pieceAt(p) === piece && !(Array.isArray(mouth) && Math.hypot((p[0] - mouth[0]) * W, (p[1] - mouth[1]) * H) < GEO.viaMouthGapPx));
    rivers.push({ ...r, source, mouth, ...(via.length ? { via } : {}) });
    if (!via.length) delete rivers[rivers.length - 1].via;
  }
  // point features on water move to land
  const movePoint = (f, key) => {
    const p = f[key];
    if (!p || onLand(...p) || f.onWater) return f;
    const q = nearest(p, 1);
    if (!q) { report.pointsHeld.push(f.id); return null; }
    report.pointsMoved.push(f.id);
    return { ...f, [key]: q };
  };
  const sites = [...geography.sites, ...ADDED_SITES].map(f => movePoint(f, 'at')).filter(Boolean);
  const volcanoes = geography.volcanoes.map(f => movePoint(f, 'at')).filter(Boolean);
  // M8: a capital site stands at its realm's capital point (realm_seeds.json, placed at the drawn labels); another site or
  // a volcano named by one drawn city or volcano label more than GEO.labelMovePx away moves onto that label's land
  const seedsFile = path.join(ROOT, 'tools/politics/data/realm_seeds.json');
  const capitalOf = existsSync(seedsFile) ? new Map(JSON.parse(readFileSync(seedsFile, 'utf8')).countries.realms.map(r => [r.tag, r.capital])) : new Map();
  const labelKey = t => (t ?? '').normalize('NFD').replace(/[̀-ͯ]/gu, '').toLowerCase().replace(/^the\s+/u, '').replace(/[^a-z]/gu, '');
  const placeLabels = drawnLabelPoints({ measures }).filter(l => /^(city|city_or_locality|volcano)/u.test(l.kind));
  const toLabel = (f, key) => {
    const cap = f.country && capitalOf.get(f.country);
    if (cap) { const q = [+((cap.x + 0.5) / W).toFixed(5), +((cap.y + 0.5) / H).toFixed(5)]; if (Math.hypot((q[0] - f[key][0]) * W, (q[1] - f[key][1]) * H) > GEO.siteGapPx) { report.pointsAtLabels.push(f.id); return { ...f, [key]: q }; } return f; }
    const hits = placeLabels.filter(l => labelKey(l.name) === labelKey(f.name));
    if (hits.length !== 1) return f;
    const l = hits[0], d = Math.hypot(l.at[0] - f[key][0] * W, l.at[1] - f[key][1] * H);
    if (d <= GEO.labelMovePx) return f;
    const at = [+((l.at[0] + 0.5) / W).toFixed(5), +((l.at[1] + 0.5) / H).toFixed(5)], q = onLand(...at) ? at : nearest(at, 1);
    if (!q) return f;
    report.pointsAtLabels.push(f.id);
    return { ...f, [key]: q };
  };
  for (let k = 0; k < sites.length; k++) sites[k] = toLabel(sites[k], 'at');
  for (let k = 0; k < volcanoes.length; k++) volcanoes[k] = toLabel(volcanoes[k], 'at');
  // a point the drawn water left with no land near, but whose name the drawing writes, stands at that label
  for (const [list, src] of [[sites, geography.sites], [volcanoes, geography.volcanoes]]) for (const f of src) {
    if (list.some(g => g.id === f.id)) continue;
    const g = toLabel({ ...f, at: [-1, -1] }, 'at');
    if (g.at[0] >= 0) { list.push(g); report.pointsHeld = report.pointsHeld.filter(id => id !== f.id); }
  }
  // two sites on one pixel: the later one steps to the nearest free land pixel GEO.siteGapPx away
  const taken = new Set();
  for (let k = 0; k < sites.length; k++) {
    const key = p => `${Math.floor(p[0] * W)},${Math.floor(p[1] * H)}`;
    if (!taken.has(key(sites[k].at))) { taken.add(key(sites[k].at)); continue; }
    const [cx, cy] = [Math.floor(sites[k].at[0] * W), Math.floor(sites[k].at[1] * H)];
    let best = null;
    for (let r = GEO.siteGapPx; r <= GEO.reachPx && !best; r++) for (let a = 0; a < 16 && !best; a++) {
      const x = Math.round(cx + r * Math.cos((a * Math.PI) / 8)), y = Math.round(cy + r * Math.sin((a * Math.PI) / 8));
      if (x >= 0 && y >= 0 && x < W && y < H && land[y * W + x] && !taken.has(`${x},${y}`)) best = [+((x + 0.5) / W).toFixed(5), +((y + 0.5) / H).toFixed(5)];
    }
    if (best) { sites[k] = { ...sites[k], at: best }; taken.add(key(best)); report.pointsMoved.push(sites[k].id); }
  }
  const painted = new Set(paintedPasses(cls, geography.passes).map(p => p.id));
  report.passesDeepened = [];
  const passes = geography.passes.map(f => movePoint(f, 'position')).filter(Boolean).map(p => {
    if (p.depth !== undefined || !painted.has(p.id)) return p;
    report.passesDeepened.push(p.id);
    return { ...p, depth: GEO.paintedPassDepth };
  });
  const places = geography.places.map(f => movePoint(f, 'at')).filter(Boolean);
  // strait ends stand on the drawn land
  const straits = geography.straits.flatMap(f => {
    if (!f.between) return [f];
    const ends = f.between.map(p => (onLand(...p) ? p : nearest(p, 1)));
    if (ends.some(e => !e)) { report.pointsHeld.push(f.id); return []; }
    // a strait joins two drawn lands across at most GEO.maxCrossingPx of water (M6)
    const widthPx = Math.hypot((ends[0][0] - ends[1][0]) * W, (ends[0][1] - ends[1][1]) * H);
    if (pieceAt(ends[0]) === pieceAt(ends[1])) { report.straitsHeld.push({ id: f.id, why: 'one drawn land on both sides' }); return []; }
    if (widthPx > GEO.maxCrossingPx) { report.straitsHeld.push({ id: f.id, why: `${Math.round(widthPx)} px of water, over ${GEO.maxCrossingPx} (M6)` }); return []; }
    if (ends.some((e, k) => e !== f.between[k])) report.pointsMoved.push(f.id);
    return [{ ...f, between: ends }];
  });
  // a model range mostly on the drawn water (measured on the approved layout where the drawing now differs: Sunhot,
  // the Nether) is held back with its passes; the painted relief (ZR-27) raises the drawn ranges there
  const onLandShare = r => r.path.filter(p => onLand(...p)).length / r.path.length;
  const heldRanges = new Set(geography.ranges.filter(r => onLandShare(r) < 0.5).map(r => r.id));
  report.rangesHeld = [...heldRanges];
  // strategic ranges (M4b): the traced rings and their passes; the model's own copy trimmed off
  const nx = p => [+(p[0] / W).toFixed(5), +(p[1] / H).toFixed(5)];
  let ranges = geography.ranges.filter(r => !heldRanges.has(r.id));
  const strategicPasses = [];
  for (const sr of STRATEGIC_RANGES) {
    if (sr.trim) ranges = ranges.map(r => (r.id === sr.trim.id ? { ...r, path: r.path.slice(0, sr.trim.keep) } : r));
    const { pathPx, halfWidthPx, ...rest } = sr.range;
    ranges = [...ranges.filter(r => r.id !== rest.id), { ...rest, path: pathPx.map(nx), halfWidth: +(halfWidthPx / W).toFixed(5) }];
    for (const ps of sr.passes) { const { atPx, widthPx, ...pr } = ps; strategicPasses.push({ ...pr, range: rest.id, position: nx(atPx), width: +(widthPx / W).toFixed(5) }); }
  }
  report.strategicRanges = STRATEGIC_RANGES.map(sr => sr.range.id);
  const out = { ...geography, description: `${geography.description} Lands redrawn on the owner's drawing for the map write (drawing_surface.mjs writeMapGeography; private).`, lands, lakes, rivers, sites, volcanoes, regions: geography.regions.map(g => (REGION_NAMES[g.id] ? { ...g, name: REGION_NAMES[g.id] } : g)), passes: [...passes.filter(p => !strategicPasses.some(q => q.id === p.id) && !heldRanges.has(p.range)), ...strategicPasses], places, straits, ranges };
  writeFileSync(file, `${JSON.stringify(out)}\n`);
  return report;
}

// ---------------------------------------------------------------------------------------------------- command line
async function main(argv) {
  const args = argv.slice(2);
  const opt = (name, d) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : d; };
  const drawingPath = opt('--drawing', DEFAULTS.drawing), workingPath = opt('--working', DEFAULTS.working);
  const outDir = opt('--out', DEFAULTS.out), previewDir = opt('--preview', null), only = opt('--sheets', null)?.split(',');
  if (!existsSync(drawingPath)) throw new Error(`the private drawing is not at ${drawingPath}`);
  const { default: sharp } = await import('sharp');
  const doc = JSON.parse(readFileSync(path.join(DATA, 'import/aoaz.sheets.json'), 'utf8'));
  const model = JSON.parse(readFileSync(path.join(DATA, 'aoaz.repaired.json'), 'utf8'));
  const meta = await sharp(drawingPath, { limitInputPixels: false }).metadata();
  if (meta.width !== doc.source.width || meta.height !== doc.source.height) throw new Error(`the drawing is ${meta.width} x ${meta.height}, the sheets were registered on ${doc.source.width} x ${doc.source.height}`);
  const scan = { width: meta.width, height: meta.height };
  const readCrop = async c => { const { data, info } = await sharp(drawingPath, { limitInputPixels: false }).extract(c).ensureAlpha().raw().toBuffer({ resolveWithObject: true }); return { data, channels: info.channels }; };
  const working = existsSync(workingPath) ? await sharp(workingPath).metadata() : null;
  const readWorkingCrop = working ? async c => {
    const sx = working.width / scan.width, sy = working.height / scan.height;
    const l = Math.floor(c.left * sx), t = Math.floor(c.top * sy), r = Math.min(working.width, Math.ceil((c.left + c.width) * sx) + 1), b = Math.min(working.height, Math.ceil((c.top + c.height) * sy) + 1);
    const { data, info } = await sharp(workingPath).extract({ left: l, top: t, width: r - l, height: b - t }).resize(c.width, c.height, { fit: 'fill', kernel: 'linear' }).raw().toBuffer({ resolveWithObject: true });
    return { data, channels: info.channels };
  } : null;
  const layoutPath = opt('--layout', DEFAULTS.layout);
  const lay = await sharp(layoutPath).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  if (lay.info.width !== W || lay.info.height !== H) throw new Error(`the approved layout is ${lay.info.width} x ${lay.info.height}, not ${W} x ${H}`);
  const layout = layoutSurface(lay.data);
  const zones = regionZones(model);
  const zw = Math.ceil(W / 4);
  const extraReport = {};
  if (existsSync(workingPath)) {
    const wk = await sharp(workingPath).raw().toBuffer({ resolveWithObject: true });
    for (const ex of EXTRA_SHEETS) {
      if (only && !only.includes(ex.id)) continue;
      const zoneLand = new Uint8Array(W * H), zb = [W, H, -1, -1];
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        if (zones[(y >> 2) * zw + (x >> 2)] !== ex.region) continue;
        zb[0] = Math.min(zb[0], x); zb[1] = Math.min(zb[1], y); zb[2] = Math.max(zb[2], x); zb[3] = Math.max(zb[3], y);
        if (layout[y * W + x] === LAYOUT_LAND) zoneLand[y * W + x] = 1;
      }
      const pts = drawnPoints(wk.data, wk.info.width, wk.info.height, wk.info.channels, ex.box);
      const fit = fitSheet(pts, zoneLand, zb, [(ex.box[0] + ex.box[2]) / 2, (ex.box[1] + ex.box[3]) / 2], [wk.info.width, wk.info.height]);
      doc.sheets.push({ id: ex.id, box: ex.box, anchor: fit.anchor, target: fit.target, scale: fit.scale, order: ex.order, landOnly: ex.landOnly, keepOverlap: ex.keepOverlap, scanName: ex.scan });
      extraReport[ex.id] = { name: ex.name, box: ex.box, drawnPoints: pts.length, ...fit };
      console.log(`${ex.id} fitted: k ${fit.kWorldPerWorkingPx}, target ${fit.target}, land IoU with the layout ${fit.iou}`);
    }
  }
  const overrides = {};
  doc.sheets = doc.sheets.map(s => { const ov = SHEET_OVERRIDES[s.id]; if (!ov) return s; overrides[s.id] = { clip: ov.clip, shiftPx: ov.shiftPx, decides: ov.decides, replaceZone: ov.replaceZone, decision: ov.decision }; return overrideSheet(s, ov); });
  const order = priorityOrder(doc), rank = new Map(order.map((k, r) => [k, r]));
  const placedBySheet = [], moved = [];
  const joinWorld = new Uint8Array(W * H);
  const maskedWorld = new Uint8Array(W * H);
  const preview = previewDir ? { raw: Buffer.alloc(W * H * 3), clean: Buffer.alloc(W * H * 3), rank: new Uint8Array(W * H).fill(255) } : null;
  const names = readFileSync(path.join(ROOT, 'docs/name_table.md'), 'utf8');
  const sheetsReport = {};
  for (let k = 0; k < doc.sheets.length; k++) {
    const s = doc.sheets[k];
    if (only && !only.includes(s.id)) continue;
    const r = await readSheet(s, scan, readCrop, readWorkingCrop);
    // the scan pixels under the clip (the share is of the paper the sheet contributes)
    const clipMask = new Uint8Array(r.crop.width * r.crop.height);
    const ring = (s.clip ?? [[s.box[0], s.box[1]], [s.box[2], s.box[1]], [s.box[2], s.box[3]], [s.box[0], s.box[3]]]).map(p => [(p[0] * scan.width - r.crop.left) / r.crop.width, (p[1] * scan.height - r.crop.top) / r.crop.height]);
    fillRings([ring], clipMask, 1, r.crop.width, r.crop.height);
    const bx = [Math.floor(s.box[0] * scan.width) - r.crop.left, Math.floor(s.box[1] * scan.height) - r.crop.top, Math.ceil(s.box[2] * scan.width) - r.crop.left, Math.ceil(s.box[3] * scan.height) - r.crop.top];
    let paper = 0, ink = 0, seam = 0, any = 0;
    for (let y = 0; y < r.crop.height; y++) for (let x = 0; x < r.crop.width; x++) {
      const i = y * r.crop.width + x;
      if (!clipMask[i] || x < bx[0] || y < bx[1] || x >= bx[2] || y >= bx[3]) continue;
      paper++;
      if (r.mask[i] === 1) ink++; else if (r.mask[i] === 2) seam++;
      if (r.masked[i]) any++;
    }
    const pick = preview ? (wi, si) => { if (preview.rank[wi] < rank.get(k)) return; preview.rank[wi] = rank.get(k); for (let c = 0; c < 3; c++) { preview.raw[wi * 3 + c] = r.original[c][si]; preview.clean[wi * 3 + c] = r.cleaned[c][si]; } } : null;
    const cover = sheetCoverage(s), coverOwner = cover.map(v => (v ? k : 255));
    const placedK = new Uint8Array(W * H).fill(255);
    const placed = placeSheet({ sheet: s, k, owner: coverOwner, crop: r.crop, scan, cls: r.cls, out: placedK, masked: r.masked, maskedOut: maskedWorld, pick });
    const silverPx = SILVER_SHEETS.includes(s.id) ? silverToGrey(placedK) : 0;
    // the world pixels of this sheet's join bands: their classes are resolved again from both sides (resolveSeams), so
    // the inpainted band does not leave a straight boundary down its middle
    if (r.joinBand) {
      const joinHere = new Uint8Array(W * H);
      placeSheet({ sheet: s, k, owner: coverOwner, crop: r.crop, scan, cls: r.cls, out: new Uint8Array(W * H), masked: r.joinBand, maskedOut: joinHere });
      for (let i = 0; i < joinWorld.length; i++) if (joinHere[i]) joinWorld[i] = 1;
    }
    if (s.landOnly) {
      for (let i = 0; i < placedK.length; i++) if (placedK[i] !== 255 && !isLandClass[placedK[i]]) placedK[i] = 255;
      Object.assign(extraReport[s.id], fitIslands(placedK, layout, zones, EXTRA_SHEETS.find(e => e.id === s.id).region));
    }
    placedBySheet[k] = placedK;
    for (const mv of MOVED.filter(m => m.sheet === s.id)) {
      const boxOwner = sheetCoverage({ ...s, clip: null }).map(v => (v ? k : 255));
      const placedBox = new Uint8Array(W * H).fill(255);
      placeSheet({ sheet: s, k, owner: boxOwner, crop: r.crop, scan, cls: r.cls, out: placedBox });
      const f = affineOf(s), a = [f[0] * mv.anchor[0] + f[1] * mv.anchor[1] + f[2], f[3] * mv.anchor[0] + f[4] * mv.anchor[1] + f[5]];
      const raw = drawnPiece(placedBox, [Math.floor(a[0] * W), Math.floor(a[1] * H)]);
      const shut = raw ? closeCutEdges(raw, mv.id) : null;
      moved.push({ mv, k, piece: shut?.piece ?? null, closed: shut?.closed ?? [], drawnAreaPx: raw?.pixels.length ?? 0 });
    }
    const anchors = anchorsHit(labelAnchors(names, s.id, scan, s.scanName), r.masked, r.crop, 40);
    const share = v => Math.round((v / Math.max(1, paper)) * 10000) / 10000;
    sheetsReport[s.id] = { ...(r.outlined ? { outlinedSea: r.outlined } : {}), scanCrop: r.crop, paperPx: paper, inkShare: share(ink), seamShare: share(seam), maskedShare: share(any), blobPxKept: r.blobPx, fromWorkingPx: r.fromWorking, worldPx: placed.placed, worldMaskedShare: Math.round((placed.maskedWorld / Math.max(1, placed.placed)) * 10000) / 10000, labelAnchors: anchors, joins: r.joins, silverToGreyPx: silverPx };
    console.log(`${s.id.padEnd(8)} paper ${paper} px, ink ${sheetsReport[s.id].inkShare}, seams ${sheetsReport[s.id].seamShare}, masked ${sheetsReport[s.id].maskedShare}, blob px kept ${r.blobPx}, anchors ${anchors.hit}/${anchors.anchors}, world ${placed.placed} px`);
  }
  const decides = new Set(doc.sheets.map((s, k) => (s.decides ? k : -1)).filter(k => k >= 0));
  const composed = composeSheets(placedBySheet, order, layout, W, H, decides);
  const { cls, owner } = composed;
  // a deciding sheet: the layout's own land of its zone goes where no sheet draws, and the paper's cuts are closed
  for (const k of decides) {
    const s = doc.sheets[k], cover = sheetCoverage(s);
    let replaced = 0;
    if (s.replaceZone) for (let i = 0; i < cls.length; i++) {
      const x = i % W, y = (i - x) / W;
      if (owner[i] === 255 && isLandClass[cls[i]] && zones[(y >> 2) * zw + (x >> 2)] === s.replaceZone) { cls[i] = CLASS.sea; replaced++; }
    }
    overrides[s.id] = { ...overrides[s.id], layoutLandReplacedPx: replaced, cuts: closeSheetCuts(cls, owner, k, cover, s.id) };
  }
  placedBySheet.length = 0;
  const smoothed = smoothClasses(cls, owner);
  const zonesEarly = regionZones(model);
  const movedReport = moved.map(({ mv, k, piece, closed, drawnAreaPx }) => {
    if (!piece) return { id: mv.id, found: false };
    const shifted = Array.from(piece.pixels, i => i + mv.shiftPx[1] * W + mv.shiftPx[0]);
    const before = gapToRegion(Array.from(piece.pixels), cls, zonesEarly, 'south_lands');
    const placedPx = placePiece(cls, owner, piece, mv.shiftPx, k);
    const after = gapToRegion(shifted, cls, zonesEarly, 'south_lands');
    return { id: mv.id, decision: mv.decision, drawnAreaPx, cutSidesClosed: closed, areaPx: piece.pixels.length, drawnBox: piece.box, shiftPx: mv.shiftPx, placedBox: [piece.box[0] + mv.shiftPx[0], piece.box[1] + mv.shiftPx[1], piece.box[2] + mv.shiftPx[0], piece.box[3] + mv.shiftPx[1]], placedPx, southLandsGapDrawnPx: before.gapPx, southLandsGapPlacedPx: after.gapPx, nearestSouthLandsPx: after.nearest };
  });
  const water = riversAndLakes(cls, owner);
  const specks = despeckle(cls, owner);
  // marker fragments on the drawn sea names
  const seaAnchors = [];
  for (const s of doc.sheets) {
    const f = affineOf(s);
    for (const l of parseLabels(names)) {
      if (!(SCAN_SHEETS[l.scan] === s.id || (s.scanName && l.scan === s.scanName)) || labelExpectation(l.kind) !== 'water') continue;
      seaAnchors.push({ name: l.name, x: (f[0] * l.at[0] + f[1] * l.at[1] + f[2]) * W, y: (f[3] * l.at[0] + f[4] * l.at[1] + f[5]) * H });
    }
  }
  const fragments = seaLabelFragments(cls, owner, seaAnchors);
  const lakeCopies = dedupeLakes(cls, owner);
  // one-pixel water lines the layout left between drawn land and its own land are land
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
    const i = y * W + x;
    if (owner[i] !== 255 || isLandClass[cls[i]]) continue;
    if ((isLandClass[cls[i - 1]] && isLandClass[cls[i + 1]]) || (isLandClass[cls[i - W]] && isLandClass[cls[i + W]])) { cls[i] = CLASS.layout_land; lakeCopies.mask[i] = 1; }
  }
  const joins = joinLines(cls);
  const todo = new Uint8Array(W * H), soft = new Uint8Array(W * H);
  // the land to resolve: what the layout decided (but not the sheets' paper on land, which is snow), joins, lake copies;
  // the paper joins inside a sheet are soft (no rim, no wide roughening)
  for (let i = 0; i < todo.length; i++) {
    const join = joins.mask[i] || (joinWorld[i] && isLandClass[cls[i]] && owner[i] !== 255);
    if ((owner[i] === 255 && isLandClass[cls[i]] && cls[i] !== CLASS.white) || join || lakeCopies.mask[i]) todo[i] = 1;
    if (join && owner[i] !== 255) soft[i] = 1;
  }
  const layoutCls = layoutClasses(lay.data, layout);
  const seams = resolveSeams(cls, owner, todo, layoutCls, W, H, SEAMS, soft);
  const classSpecksPx = mergeClassSpecks(cls);
  const rulings = applyRulings(cls);
  const ranges = brownRanges(cls);
  // the reference: the drawing as the project's pencil classifier reads it, lettering left in, where a sheet owns the pixel
  const result = { sheets: sheetsReport, extraSheets: extraReport, sheetOverrides: overrides, moved: movedReport, classSpecksPx, rulings, fragments, lakeCopiesRemoved: { lakes: lakeCopies.lakes, px: lakeCopies.px }, paperJoins: { lines: joins.lines, px: joins.px }, seams, brownRanges: ranges, layoutDecided: { paperLandPx: composed.paperLand, layoutLandPx: composed.layoutLand, layoutWaterPx: composed.layoutWater, cutByPaperPx: composed.cutPx }, smoothed, specksPx: specks, riversPx: water.rivers };
  result.closedWaters = closeWaters(cls);
  result.lakes = finalLakes(cls, owner, model, doc);
  result.edges = edgeTouch(cls, owner, doc.sheets.map(s => s.id));
  const land = landOf(cls);
  // strict: exactly axis-aligned for more than 40 px; loose: within 2 px of a line for more than 80 px (the approved
  // layout itself has 2 strict and 7 loose runs, every one a natural coast)
  result.straightCoasts = Object.fromEntries(Object.entries(STRAIGHT).map(([k, o]) => [k, { ...o, runs: straightCoasts(land, W, H, o.minPx, o.tolPx).map(r => ({ ...r, decidedBy: straightOwners(r, owner, doc) })) }]));
  result.straightClassEdges = straightClassEdges(cls).map(r => ({ ...r, decidedBy: straightOwners(r, owner, doc) }));
  const layoutLand = layout.map(v => (v === LAYOUT_LAND ? 1 : 0));
  result.agreementWithLayout = regionIoU(land, layoutLand, zones);
  const classShare = {};
  for (let i = 0; i < cls.length; i++) classShare[CLASSES[cls[i]].id] = (classShare[CLASSES[cls[i]].id] ?? 0) + 1;
  result.classPx = classShare;
  mkdirSync(outDir, { recursive: true });
  writeFileSync(path.join(outDir, 'land_rows.json'), `${JSON.stringify({ note: 'Land (1) of the drawing surface as run-length rows [y, x0, x1] on the 5,120 x 2,560 frame; tools/content/geography/drawing_surface.mjs.', width: W, height: H, rows: rleRows(land, 1) })}\n`);
  writeFileSync(path.join(outDir, 'class_rows.json'), `${JSON.stringify({ note: 'Drawn colour classes as run-length rows [y, x0, x1] per class on the 5,120 x 2,560 frame; tools/content/geography/drawing_surface.mjs.', width: W, height: H, classes: CLASSES, rows: Object.fromEntries(CLASSES.map(c => [c.id, rleRows(cls, c.code)])) })}\n`);
  writeFileSync(path.join(outDir, 'class.u8'), cls);
  // the create_world input: a palette picture of exactly the frame, one colour of the installed tool's palette per pixel
  const kindCount = await writePicture(cls, zones, outDir);
  result.kindPx = kindCount;
  result.classToKind = KIND_OF_CLASS;
  writeFileSync(path.join(outDir, 'owner.u8'), owner);
  for (const { mv, piece } of moved) if (piece) writeFileSync(path.join(outDir, `moved_${mv.id}.json`), `${JSON.stringify({ note: 'The drawn piece as world pixel indices at its drawn place and its classes; tools/content/geography/drawing_surface.mjs.', id: mv.id, box: piece.box, pixels: Array.from(piece.pixels), classes: Array.from(piece.classes) })}
`);
  if (preview) { mkdirSync(previewDir, { recursive: true }); writeFileSync(path.join(previewDir, 'world_raw.rgb'), preview.raw); writeFileSync(path.join(previewDir, 'world_clean.rgb'), preview.clean); writeFileSync(path.join(previewDir, 'world_masked.u8'), maskedWorld); }
  return { result, cls, owner, land, zones, layout };
}
/** Chamfer (3-4) distance of every pixel of a 0/1 mask to the nearest pixel outside it, in thirds of a pixel. */
export function insideDistance(mask, w = W, h = H) {
  const d = new Uint16Array(w * h);
  for (let i = 0; i < d.length; i++) d[i] = mask[i] ? 65535 : 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x;
    if (!d[i]) continue;
    let v = d[i];
    v = Math.min(v, x > 0 ? d[i - 1] + 3 : 3, y > 0 ? d[i - w] + 3 : 3, x > 0 && y > 0 ? d[i - w - 1] + 4 : 4, x + 1 < w && y > 0 ? d[i - w + 1] + 4 : 4);
    d[i] = v;
  }
  for (let y = h - 1; y >= 0; y--) for (let x = w - 1; x >= 0; x--) {
    const i = y * w + x;
    if (!d[i]) continue;
    d[i] = Math.min(d[i], x + 1 < w ? d[i + 1] + 3 : 3, y + 1 < h ? d[i + w] + 3 : 3, x + 1 < w && y + 1 < h ? d[i + w + 1] + 4 : 4, x > 0 && y + 1 < h ? d[i + w - 1] + 4 : 4);
  }
  return d;
}
/**
 * The final lakes: area, box, deciding sheet, the pole (the lake pixel farthest from its shore, ties to the first in
 * reading order) and the model's lakes within LAKES.nameReachPx.
 */
function finalLakes(cls, owner, model, doc) {
  const lake = cls.map(c => (c === CLASS.lake ? 1 : 0));
  const { labels, sizes } = components4(lake, W, H);
  const dist = insideDistance(lake);
  const info = sizes.map(() => ({ box: [W, H, -1, -1], by: new Map(), pole: -1 }));
  for (let i = 0; i < lake.length; i++) {
    const l = labels[i];
    if (l < 0) continue;
    const x = i % W, y = (i - x) / W, e = info[l];
    e.box = [Math.min(e.box[0], x), Math.min(e.box[1], y), Math.max(e.box[2], x), Math.max(e.box[3], y)];
    e.by.set(owner[i], (e.by.get(owner[i]) ?? 0) + 1);
    if (e.pole < 0 || dist[i] > dist[e.pole]) e.pole = i;
  }
  const gap = (a, b) => Math.hypot(Math.max(0, a[0] - b[2], b[0] - a[2]), Math.max(0, a[1] - b[3], b[1] - a[3]));
  return info.map((e, l) => {
    const k = [...e.by].sort((p, q) => q[1] - p[1])[0][0];
    const near = model.lakes.filter(f => { const c = (f.geometry.type === 'Polygon' ? f.geometry.coordinates[0] : f.geometry.coordinates[0][0]); const xs = c.map(p => p[0] * W), ys = c.map(p => p[1] * H); return gap(e.box, [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]) <= LAKES.nameReachPx; });
    const px = e.pole % W, py = (e.pole - px) / W;
    return { areaPx: sizes[l], box: e.box, pole: [px, py], poleDepthPx: Math.round(dist[e.pole] / 3), decidedBy: k === 255 ? 'layout' : doc.sheets[k].id, modelLakes: near.map(f => f.name), modelLakeIds: near.map(f => f.id) };
  }).sort((a, b) => b.areaPx - a.areaPx || a.box[1] - b.box[1] || a.box[0] - b.box[0]);
}
export { main };
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url) && process.argv.includes('--close-waters')) {
  // the closed waters on the cached surface (the full run closes them itself): class.u8 and its run-length rows
  const cls = readFileSync(path.join(DEFAULTS.out, 'class.u8'));
  const closed = closeWaters(cls), land = landOf(cls);
  writeFileSync(path.join(DEFAULTS.out, 'land_rows.json'), `${JSON.stringify({ note: 'Land (1) of the drawing surface as run-length rows [y, x0, x1] on the 5,120 x 2,560 frame; tools/content/geography/drawing_surface.mjs.', width: W, height: H, rows: rleRows(land, 1) })}
`);
  writeFileSync(path.join(DEFAULTS.out, 'class_rows.json'), `${JSON.stringify({ note: 'Drawn colour classes as run-length rows [y, x0, x1] per class on the 5,120 x 2,560 frame; tools/content/geography/drawing_surface.mjs.', width: W, height: H, classes: CLASSES, rows: Object.fromEntries(CLASSES.map(c => [c.id, rleRows(cls, c.code)])) })}
`);
  writeFileSync(path.join(DEFAULTS.out, 'class.u8'), cls);
  console.log(`closed waters: ${JSON.stringify(closed)}`);
} else if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url) && process.argv.includes('--picture-only')) {
  const cls = readFileSync(path.join(DEFAULTS.out, 'class.u8'));
  writePicture(cls, regionZones(JSON.parse(readFileSync(path.join(DATA, 'aoaz.repaired.json'), 'utf8')))).then(k => console.log(`picture for HOI4 Agent Tools ${TOOL.release}: ${JSON.stringify(k)}`));
} else if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url) && process.argv.includes('--geography-only')) {
  const cls = readFileSync(path.join(DEFAULTS.out, 'class.u8'));
  writeMapGeography(cls).then(r => console.log(JSON.stringify(r)));
} else if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url) && process.argv.includes('--features-only')) {
  const cls = readFileSync(path.join(DEFAULTS.out, 'class.u8'));
  const f = writeFeatureSurface(landOf(cls));
  console.log(`feature surface: ${f.features.length} moved, ${f.unresolved.length} unresolved`);
} else if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv).then(({ result, land }) => {
  const f = writeFeatureSurface(land);
  console.log(`feature surface: ${f.features.length} moved, ${f.unresolved.length} unresolved`);
  writeFileSync(DEFAULTS.measures, `${JSON.stringify({ note: 'Numbers measured on the private drawing by tools/content/geography/drawing_surface.mjs (M1 lettering mask, M2 full-detail placement); no pixels.', ...result }, null, 1)}\n`);
}).catch(e => { console.error(e); process.exitCode = 1; });
