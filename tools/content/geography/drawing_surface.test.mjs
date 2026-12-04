// Tests of the full-detail drawing surface (drawing_surface.mjs): the lettering mask and its inpainting (M1), the colour
// classes, the placement of a sheet into the world, the smoothing, rivers, lakes and specks, the measures (M2), and the
// geography the map write reads (M9).
//
// Every rule has a positive case (lettering is found, a lake is a lake) and a negative case (a drawn blob, a brown range
// or open sea is left as it was). All pictures are synthetic; the private drawing is never read.
//
//   node --test tools/content/geography/drawing_surface.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  lineFilter, closing, opening, letteringMask, growMask, inpaintNearest, colourClass, CLASS, CLASSES, placeSheet, composeSheets, layoutSurface, straightCoasts, markerText,
  LAYOUT_SEA, LAYOUT_LAND, LAYOUT_LAKE, drawnPiece, placePiece, gapToRegion, closeCutEdges,
  smoothClasses, riversAndLakes, despeckle, regionIoU, edgeTouch, rleRows, sheetCrop, LETTERING, pictureClasses,
} from './drawing_surface.mjs';

/** A w x h picture of one colour as three planes, with `paint(x, y)` returning a colour or null to keep the base. */
function picture(w, h, base, paint = () => null) {
  const p = [new Uint8Array(w * h), new Uint8Array(w * h), new Uint8Array(w * h)];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const c = paint(x, y) ?? base;
    for (let k = 0; k < 3; k++) p[k][y * w + x] = c[k];
  }
  return p;
}
const count = (m, v) => m.reduce((n, x) => n + (x === v ? 1 : 0), 0);
const YELLOW = [245, 220, 60], BLUE = [40, 80, 160], GRAPHITE = [90, 90, 90], BLACK = [20, 20, 20], BROWN = [125, 80, 60];

test('morphology: the running max and min match a direct window, borders replicated', () => {
  const w = 9, h = 1, src = Uint8Array.from([5, 1, 9, 3, 3, 7, 0, 2, 8]);
  const mx = lineFilter(src, w, h, 3, true, true), mn = lineFilter(src, w, h, 3, false, true);
  for (let i = 0; i < w; i++) {
    const win = [src[Math.max(0, i - 1)], src[i], src[Math.min(w - 1, i + 1)]];
    assert.equal(mx[i], Math.max(...win));
    assert.equal(mn[i], Math.min(...win));
  }
  // closing fills a dark line narrower than the window and keeps a wide dark band
  const c = new Uint8Array(30).fill(200);
  c[5] = 10; for (let i = 15; i < 25; i++) c[i] = 10;
  const closed = closing(c, 30, 1, 5);
  assert.equal(closed[5], 200);
  assert.equal(closed[20], 10);
  const o = new Uint8Array(30).fill(10); o[5] = 200;
  assert.equal(opening(o, 30, 1, 3)[5], 10);
});

test('lettering: thin graphite on yellow and a black marker word on blue are masked', () => {
  const w = 160, h = 120;
  const pencil = picture(w, h, YELLOW, (x, y) => (y >= 40 && y < 46 && x >= 20 && x < 140 ? GRAPHITE : null));
  const m1 = letteringMask(pencil, w, h);
  assert.ok(m1.mask[43 * w + 80] === 1, 'the pencil stroke is ink');
  assert.equal(m1.mask[10 * w + 10], 0, 'plain desert is drawing');
  // a black marker stroke 30 pixels wide (wider than the pencil window) on sea, shaped like a long word
  const marker = picture(w, h, BLUE, (x, y) => (y >= 45 && y < 75 && x >= 10 && x < 150 && (x % 40) < 30 && ((x % 40) < 8 || y < 53) ? BLACK : null));
  const m2 = letteringMask(marker, w, h);
  assert.equal(m2.mask[60 * w + 42], 1, 'the marker stroke is ink');
  assert.equal(m2.mask[100 * w + 80], 0, 'the sea is drawing');
});

test('lettering: a black island, a brown range and a darker crayon shade are drawing, not lettering', () => {
  const w = 200, h = 160;
  const island = picture(w, h, BLUE, (x, y) => ((x - 100) ** 2 / 50 ** 2 + (y - 80) ** 2 / 40 ** 2 <= 1 ? BLACK : null));
  const m1 = letteringMask(island, w, h);
  assert.ok(count(m1.mask, 1) < 0.05 * Math.PI * 50 * 40, 'the island stays drawing');
  assert.equal(m1.mask[80 * w + 100], 0);
  const range = picture(w, h, [170, 220, 110], (x, y) => (Math.abs(y - 80) < 25 ? BROWN : null));
  const m2 = letteringMask(range, w, h);
  assert.equal(count(m2.mask, 1), 0, 'a brown range is a drawn colour');
});

test('lettering: a long thin white seam is masked, a white field is not', () => {
  const w = 300, h = 80;
  const p = picture(w, h, [150, 190, 120], (x, y) => (y >= 30 && y < 34 ? [250, 250, 250] : x > 250 ? [250, 250, 250] : null));
  const m = letteringMask(p, w, h);
  assert.equal(m.mask[32 * w + 100], 2);
  assert.equal(m.mask[60 * w + 280], 0);
});

test('inpaint: masked pixels take the nearest unmasked colour, never a blend', () => {
  const w = 20, h = 1;
  const p = picture(w, h, YELLOW, x => (x >= 10 ? BLUE : null));
  const mask = new Uint8Array(w); for (let x = 7; x < 13; x++) mask[x] = 1;
  for (let x = 7; x < 13; x++) for (let k = 0; k < 3; k++) p[k][x] = 0;
  assert.equal(inpaintNearest(p, mask, w, h), 0);
  for (let x = 7; x < 13; x++) {
    const c = [p[0][x], p[1][x], p[2][x]];
    assert.deepEqual(c, x < 10 ? YELLOW : BLUE, `pixel ${x}`);
  }
  assert.deepEqual([...growMask(Uint8Array.from([0, 0, 1, 0, 0]), 5, 1, 1)], [0, 1, 1, 1, 0]);
});

test('classes: crayon colours read as their terrain', () => {
  assert.equal(colourClass(...BLUE), CLASS.sea);
  assert.equal(colourClass(245, 220, 60), CLASS.yellow);
  assert.equal(colourClass(250, 250, 248), CLASS.white);
  assert.equal(colourClass(150, 150, 150), CLASS.grey);
  assert.equal(colourClass(20, 20, 22), CLASS.black);
  assert.equal(colourClass(...BROWN), CLASS.brown);
  assert.equal(colourClass(40, 130, 40), CLASS.green);
  assert.equal(colourClass(160, 225, 120), CLASS.light_green);
  assert.equal(colourClass(150, 50, 200), CLASS.purple);
  assert.equal(colourClass(175, 168, 110), CLASS.khaki);
  CLASSES.forEach((c, k) => assert.equal(c.code, k));
});

test('placement: a sheet lands where its transform puts it, the model fills the rest', () => {
  const w = 40, h = 20, scan = { width: 100, height: 100 };
  // a sheet whose drawing box 0.2..0.6 maps onto world 0.25..0.75 (x) and 0.25..0.75 (y)
  const sheet = { id: 't', box: [0.2, 0.2, 0.6, 0.6], anchor: [0.2, 0.2], target: [0.25, 0.25], scale: [1.25, 1.25], order: 1 };
  const crop = sheetCrop(sheet, scan, 0);
  assert.deepEqual(crop, { left: 20, top: 20, width: 40, height: 40 });
  const cls = new Uint8Array(crop.width * crop.height).fill(CLASS.sea);
  for (let y = 0; y < 40; y++) for (let x = 20; x < 40; x++) cls[y * 40 + x] = CLASS.green; // the east half of the paper is land
  const owner = new Uint8Array(w * h).fill(255);
  for (let y = 5; y < 15; y++) for (let x = 10; x < 30; x++) owner[y * w + x] = 0;
  const out = new Uint8Array(w * h);
  const r = placeSheet({ sheet, k: 0, owner, crop, scan, cls, out, w, h });
  assert.equal(r.placed, 200);
  assert.equal(out[10 * w + 12], CLASS.sea);
  assert.equal(out[10 * w + 27], CLASS.green);
});

test('composition: the first sheet that draws decides, paper draws nothing, the approved layout fills the rest', () => {
  const n = 6, U = 255;
  // pixel: 0 drawn by the top sheet; 1 paper on top, drawn below; 2 paper on both, layout land; 3 paper, layout sea;
  // 4 no sheet, layout land; 5 no sheet, layout lake
  const top = Uint8Array.from([CLASS.green, CLASS.white, CLASS.white, CLASS.white, U, U]);
  const low = Uint8Array.from([CLASS.sea, CLASS.yellow, CLASS.white, U, U, U]);
  const layout = Uint8Array.from([LAYOUT_SEA, LAYOUT_SEA, LAYOUT_LAND, LAYOUT_SEA, LAYOUT_LAND, LAYOUT_LAKE]);
  const r = composeSheets([low, top], [1, 0], layout, n, 1);
  assert.deepEqual([...r.cls], [CLASS.green, CLASS.yellow, CLASS.white, CLASS.sea, CLASS.layout_land, CLASS.lake]);
  assert.deepEqual([...r.owner], [1, 0, U, U, U, U]);
  // land drawn up to the paper edge where the layout has sea is cut by the paper: the layout decides the whole piece;
  // the same land away from the paper edge is the drawing's
  const sheet = Uint8Array.from([CLASS.sea, CLASS.green, CLASS.green, U, U]);
  const lay2 = Uint8Array.from([LAYOUT_SEA, LAYOUT_SEA, LAYOUT_SEA, LAYOUT_SEA, LAYOUT_SEA]);
  const cut = composeSheets([sheet], [0], lay2, 5, 1);
  assert.deepEqual([...cut.cls], [CLASS.sea, CLASS.sea, CLASS.sea, CLASS.sea, CLASS.sea]);
  assert.equal(cut.cutPx, 2);
  const inner = composeSheets([Uint8Array.from([CLASS.sea, CLASS.green, CLASS.sea, U, U])], [0], lay2, 5, 1);
  assert.equal(inner.cls[1], CLASS.green);
  const rgb = Uint8Array.from([20, 60, 200, 40, 170, 240, 130, 205, 60]);
  assert.deepEqual([...layoutSurface(rgb, 3)], [LAYOUT_SEA, LAYOUT_LAKE, LAYOUT_LAND]);
});

test('straight coasts: a box edge is reported, a ragged coast is not', () => {
  const w = 100, h = 60, box = new Uint8Array(w * h), ragged = new Uint8Array(w * h);
  for (let y = 10; y < 50; y++) for (let x = 10; x < 90; x++) box[y * w + x] = 1;
  for (let y = 0; y < h; y++) for (let x = 0; x < 50 + ((y * 7) % 13); x++) ragged[y * w + x] = 1;
  const jitter = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < 50 + (y % 2); x++) jitter[y * w + x] = 1;
  const runs = straightCoasts(box, w, h, 40, 2);
  assert.equal(runs.filter(r => r.axis === 'horizontal').length, 2);
  assert.equal(runs.filter(r => r.axis === 'vertical').length, 0, 'the 40-pixel sides are not over the threshold');
  assert.deepEqual(runs[0], { axis: 'horizontal', y: 9.5, x0: 10, x1: 89, lengthPx: 80, landSide: 'south' });
  assert.equal(straightCoasts(ragged, w, h, 40, 2).length, 0);
  assert.equal(straightCoasts(jitter, w, h, 40, 2).length, 1, 'a one-pixel jitter is a ruler line with a tolerance');
  assert.equal(straightCoasts(jitter, w, h, 40, 0).length, 0);
});

test('marker text: a row of glyph-sized letters is text, a lone solid island is not', () => {
  const w = 400, h = 120, dark = new Uint8Array(w * h);
  // three ring-shaped letters 40 px high in a row
  for (const x0 of [20, 80, 140]) for (let y = 40; y < 80; y++) for (let x = x0; x < x0 + 40; x++) if (x - x0 < 8 || x - x0 >= 32 || y < 48 || y >= 72) dark[y * w + x] = 1;
  // a solid island
  for (let y = 30; y < 90; y++) for (let x = 300; x < 360; x++) dark[y * w + x] = 1;
  const t = markerText(dark, w, h);
  assert.equal(t[42 * w + 22], 1);
  assert.equal(t[60 * w + 330], 0);
});

test('water: an enclosed lake, a thin river, open sea and paper specks', () => {
  const w = 60, h = 40;
  const cls = new Uint8Array(w * h).fill(CLASS.sea);
  for (let y = 5; y < 35; y++) for (let x = 5; x < 55; x++) cls[y * w + x] = CLASS.light_green;
  for (let y = 12; y < 22; y++) for (let x = 10; x < 22; x++) cls[y * w + x] = CLASS.sea; // a drawn lake
  for (let x = 30; x < 50; x++) cls[25 * w + x] = CLASS.sea; // a one-pixel river
  cls[16 * w + 15] = CLASS.white; // a paper speck in the lake
  const owner = new Uint8Array(w * h).fill(0);
  const r = riversAndLakes(cls, owner, w, h, { maxWidthPx: 2 });
  assert.equal(r.rivers, 20);
  assert.equal(cls[25 * w + 40], CLASS.river);
  assert.equal(r.lakes.length, 1);
  assert.equal(cls[13 * w + 11], CLASS.lake);
  assert.equal(cls[0], CLASS.sea, 'water at the frame edge stays sea');
  assert.equal(despeckle(cls, owner, w, h), 1);
  assert.equal(cls[16 * w + 15], CLASS.lake);
  // a land piece in open sea larger than the sea speck limit stays land
  const sea = new Uint8Array(w * h).fill(CLASS.sea);
  for (let y = 10; y < 14; y++) for (let x = 10; x < 14; x++) sea[y * w + x] = CLASS.black;
  assert.equal(despeckle(sea, owner, w, h, { inLakePx: 60, inSeaPx: 12 }), 0);
});

test('smoothing: a lone land speck in sea goes, a class speck takes its neighbours, model fill is untouched', () => {
  const w = 20, h = 20;
  const cls = new Uint8Array(w * h).fill(CLASS.sea);
  cls[5 * w + 5] = CLASS.green;
  for (let y = 10; y < 20; y++) for (let x = 10; x < 20; x++) cls[y * w + x] = CLASS.yellow;
  cls[15 * w + 15] = CLASS.white;
  const owner = new Uint8Array(w * h);
  owner[0] = 255; cls[0] = CLASS.layout_land;
  smoothClasses(cls, owner, w, h);
  assert.equal(cls[5 * w + 5], CLASS.sea);
  assert.equal(cls[15 * w + 15], CLASS.yellow);
  assert.equal(cls[0], CLASS.layout_land);
});

test('measures: agreement, edges and run-length rows', () => {
  const w = 8, h = 4;
  const a = new Uint8Array(w * h), b = new Uint8Array(w * h);
  for (let i = 0; i < 8; i++) a[i] = 1;
  for (let i = 0; i < 4; i++) b[i] = 1;
  const zones = new Array(2 * 1).fill('r');
  assert.equal(regionIoU(a, b, zones, null, w, h).total, 0.5);
  const cls = new Uint8Array(w * h).fill(CLASS.sea);
  for (let x = 0; x < 3; x++) cls[x] = CLASS.white;
  cls[3 * w + 7] = CLASS.grey;
  const owner = new Uint8Array(w * h);
  const e = edgeTouch(cls, owner, ['s'], w, h);
  assert.equal(e.north.landPx, 3);
  assert.equal(e.north.landRuns, 1);
  assert.deepEqual(e.north.byClass, { white: 3 });
  assert.equal(e.east.landPx, 1);
  assert.equal(e.south.nearestLandDepthPx.s, 0);
  assert.deepEqual(rleRows(cls, CLASS.white, w, h), [[0, 0, 2]]);
});

test('the lettering options stay in a usable order', () => {
  assert.ok(LETTERING.windowPx < LETTERING.markerWindowPx && LETTERING.markerWindowPx < LETTERING.blobWidthPx + 10);
  assert.ok(LETTERING.fringeDrop > 0 && LETTERING.fringeDrop < 1);
});

test('moved pieces: the drawn piece at a label is lifted whole and placed by its shift, and its gap is measured', () => {
  const w = 40, h = 20, U = 255;
  const placed = new Uint8Array(w * h).fill(CLASS.sea);
  for (let y = 5; y < 8; y++) for (let x = 10; x < 16; x++) placed[y * w + x] = CLASS.red;
  placed[6 * w + 30] = CLASS.green; // another land, not connected
  placed[0] = U;
  const piece = drawnPiece(placed, [9, 6], w, h, 3);
  assert.equal(piece.pixels.length, 18);
  assert.deepEqual(piece.box, [10, 5, 15, 7]);
  assert.equal(drawnPiece(placed, [2, 15], w, h, 3), null);
  const cls = new Uint8Array(w * h).fill(CLASS.sea), owner = new Uint8Array(w * h).fill(255);
  for (let y = 0; y < h; y++) cls[y * w + 39] = CLASS.yellow;
  assert.equal(placePiece(cls, owner, piece, [-5, 10], 3, w, h), 18);
  assert.equal(cls[15 * w + 5], CLASS.red);
  assert.equal(owner[15 * w + 5], 3);
  const zones = new Array(10 * 5).fill('a'); for (let j = 0; j < 5; j++) zones[j * 10 + 9] = 'b';
  const moved = Array.from(piece.pixels, i => i + 10 * w - 5);
  assert.equal(gapToRegion(moved, cls, zones, 'b', w, h).gapPx, 29);
});

test('cut edges: a piece cut straight by its paper gets a rounded, ragged coast on that side only', () => {
  const w = 200, h = 100, placed = new Uint8Array(w * h).fill(CLASS.sea);
  for (let y = 20; y < 60; y++) for (let x = 40 + Math.round(6 * Math.sin(y / 5)); x < 160 - Math.round(5 * Math.cos(y / 4)); x++) placed[y * w + x] = CLASS.red;
  const piece = drawnPiece(placed, [100, 40], w, h, 3);
  const { piece: shut, closed } = closeCutEdges(piece, 'test', w);
  assert.deepEqual(closed.sort(), ['north', 'south']);
  assert.ok(shut.pixels.length < piece.pixels.length);
  const land = new Uint8Array(w * h); for (const i of shut.pixels) land[i] = 1;
  assert.equal(straightCoasts(land, w, h, 40, 0).length, 0);
  assert.deepEqual(closeCutEdges(piece, 'test', w).piece.pixels, shut.pixels, 'deterministic');
});

test('class seams: undrawn land takes the nearest drawn class, beyond reach the layout class, and no straight seam stays', async () => {
  const { resolveSeams, straightClassEdges, noise2 } = await import('./drawing_surface.mjs');
  const w = 200, h = 120, n = w * h;
  const cls = new Uint8Array(n).fill(CLASS.light_green), owner = new Uint8Array(n).fill(0), todo = new Uint8Array(n);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (x < 60) cls[i] = y < 60 ? CLASS.green : CLASS.yellow; if (x >= 100) { owner[i] = 255; todo[i] = 1; cls[i] = CLASS.layout_land; } }
  const layoutCls = new Uint8Array(n).fill(CLASS.brown);
  // a sheet edge at x 100: the drawn light green continues past it
  const before = straightClassEdges(cls, w, h, 40);
  assert.ok(before.length > 0);
  const r = resolveSeams(cls, owner, todo, layoutCls, w, h, { reachPx: 60, rimPx: 2, bandPx: 6, jitterPx: 5, cellPx: 8, seed: 't' });
  assert.equal(r.resolved, 100 * h);
  assert.equal(cls[60 * w + 120], CLASS.light_green);
  assert.equal(cls[60 * w + 195], CLASS.brown, 'beyond reach the layout class');
  assert.ok(!cls.includes(CLASS.layout_land));
  assert.equal(straightClassEdges(cls, w, h, 40).filter(e => (e.x ?? 0) > 90).length, 0);
  assert.equal(noise2('a', 3, 4, 8), noise2('a', 3, 4, 8));
  assert.ok(Math.abs(noise2('a', 3, 4, 8)) <= 1);
  // a paper join inside a sheet: a range drawn beside it survives whole, the join takes the classes either side
  const jc = new Uint8Array(n).fill(CLASS.green), jo = new Uint8Array(n).fill(0), jt = new Uint8Array(n), soft = new Uint8Array(n);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x;
    if (x < 50) jc[i] = CLASS.sea;
    else if (x < 54) { jc[i] = CLASS.grey; jt[i] = 1; soft[i] = 1; } // the inpainted join band
    else if (x < 58) jc[i] = CLASS.brown_range; // the range drawn beside it
  }
  const hardCopy = jc.slice();
  resolveSeams(jc, jo, jt, layoutCls, w, h, { reachPx: 60, rimPx: 8, bandPx: 10, jitterPx: 9, softJitterPx: 2, cellPx: 14, seed: 't' }, soft);
  for (let y = 0; y < h; y++) for (let x = 54; x < 58; x++) assert.equal(jc[y * w + x], CLASS.brown_range, `range at ${x},${y}`);
  for (let y = 0; y < h; y++) assert.ok([CLASS.brown_range, CLASS.green].includes(jc[y * w + 52]), 'the join takes a drawn class beside it');
  resolveSeams(hardCopy, jo, jt, layoutCls, w, h, { reachPx: 60, rimPx: 8, bandPx: 10, jitterPx: 9, cellPx: 14, seed: 't' });
  assert.ok(hardCopy.filter((c, i) => i % w >= 54 && i % w < 58 && c !== CLASS.brown_range).length > 0, 'without soft the rim and roughening break the range');
});

test('paper joins, lake copies and the tool kinds', async () => {
  const { joinLines, dedupeLakes, kindRaster, KINDS, KIND_OF_CLASS } = await import('./drawing_surface.mjs');
  const w = 120, h = 80, n = w * h;
  const cls = new Uint8Array(n).fill(CLASS.green), owner = new Uint8Array(n).fill(0);
  for (let x = 10; x < 110; x++) cls[40 * w + x] = CLASS.white; // a join line
  for (let y = 5; y < 30; y++) for (let x = 5; x < 30; x++) cls[y * w + x] = CLASS.white; // a snowfield
  const j = joinLines(cls, w, h);
  assert.equal(j.lines, 1);
  assert.equal(j.mask[40 * w + 60], 1);
  assert.equal(j.mask[15 * w + 15], 0);
  const lk = new Uint8Array(n).fill(CLASS.green);
  for (let y = 50; y < 60; y++) for (let x = 50; x < 60; x++) lk[y * w + x] = CLASS.lake; // drawn
  for (let y = 50; y < 60; y++) for (let x = 70; x < 80; x++) { lk[y * w + x] = CLASS.lake; owner[y * w + x] = 255; } // the layout's copy
  lk[5 * w + 100] = CLASS.lake; // a speck
  const d = dedupeLakes(lk, owner, w, h, { dedupeReachPx: 30, nameReachPx: 10, minAreaPx: 40 });
  assert.equal(d.lakes, 2);
  assert.equal(lk[55 * w + 55], CLASS.lake);
  assert.equal(lk[55 * w + 75], CLASS.layout_land);
  const rc = new Uint8Array(n).fill(CLASS.green); rc[10 * w + 10] = CLASS.river; rc[0] = CLASS.sea;
  const k = kindRaster(rc, w, h);
  assert.equal(KINDS[k[10 * w + 10]].kind, 'forest', 'a river takes the land around it');
  assert.equal(KINDS[k[0]].kind, 'sea');
  for (const c of CLASSES) assert.ok(c.id in KIND_OF_CLASS);
});

test('extra sheets: the fit finds the drawn islands on the layout, and a land-only sheet keeps only islands the layout has', async () => {
  const { fitSheet, landOnlyPlacement } = await import('./drawing_surface.mjs');
  const w = 400, h = 200, n = w * h, lay = new Uint8Array(n);
  for (let y = 100; y < 120; y++) for (let x = 200; x < 240; x++) lay[y * w + x] = 1;
  // the drawing: the island at drawing 0.5..0.6 x 0.5..0.55 of a 400 x 400 working picture, k = 1
  const pts = [];
  for (let y = 200; y < 220; y += 2) for (let x = 200; x < 240; x += 2) pts.push([(x + 0.5) / 400, (y + 0.5) / 400]);
  const f = fitSheet(pts, lay, [100, 50, 350, 180], [0.5, 0.5], [400, 400], { kMin: 0.8, kMax: 1.2, kStep: 0.1, coarsePx: 4, fine: [2, 1], kFine: [0.02, 0.01], pointStep: 2 }, w, h);
  assert.ok(f.iou > 0.9, `iou ${f.iou}`);
  const placed = new Uint8Array(n).fill(255);
  for (let y = 100; y < 120; y++) for (let x = 200; x < 240; x++) placed[y * w + x] = CLASS.green;
  for (let y = 10; y < 20; y++) for (let x = 10; x < 20; x++) placed[y * w + x] = CLASS.green; // an island the layout moved
  placed[0] = CLASS.sea;
  const layout = lay.map(v => (v ? LAYOUT_LAND : LAYOUT_SEA));
  assert.deepEqual(landOnlyPlacement(placed, layout, 0.3, w, h), { kept: 1, dropped: 1 });
  assert.equal(placed[15 * w + 15], 255);
  assert.equal(placed[0], 255);
  assert.equal(placed[110 * w + 210], CLASS.green);
});

test('joins, silver strokes, brown ranges and islands one by one', async () => {
  const { maskJoins, silverToGrey, brownRanges, fitIslands } = await import('./drawing_surface.mjs');
  // a paper join: a white column at u 0.5 of a 100 x 60 crop of a 100 x 60 scan, on green crayon
  const w = 100, h = 60;
  const pic = picture(w, h, [60, 160, 60], x => (x >= 49 && x <= 51 ? [250, 250, 248] : null));
  const mask = new Uint8Array(w * h), band = new Uint8Array(w * h);
  mask[20 * w + 50] = 1; // frame ink on the join
  const rep = maskJoins(pic, w, h, { left: 0, top: 0, width: w, height: h }, { width: w, height: h }, [{ axis: 'v', at: 0.52, from: 0, to: 1 }], mask, { reach: 0.06, maxHalfPx: 5, marginPx: 1, bandShare: 0.5, minPeak: 0.3 }, band);
  assert.equal(rep[0].found, true);
  assert.equal(mask[30 * w + 50], 2);
  assert.equal(mask[30 * w + 40], 0);
  assert.equal(mask[20 * w + 50], 1, 'ink stays ink');
  assert.equal(band[20 * w + 50], 1, 'the band holds the ink on the join');
  assert.equal(band[30 * w + 40], 0);
  // a slanted join drifts 12 pixels down its length: the band follows it line by line
  const sw = 120, sh = 200;
  const slant = picture(sw, sh, [60, 160, 60], (x, y) => (Math.abs(x - (50 + Math.round((12 * y) / sh))) <= 1 ? [250, 250, 248] : null));
  const sm = new Uint8Array(sw * sh), sb = new Uint8Array(sw * sh);
  const sr = maskJoins(slant, sw, sh, { left: 0, top: 0, width: sw, height: sh }, { width: sw, height: sh }, [{ axis: 'v', at: 0.47, from: 0, to: 1 }], sm, { reach: 0.1, maxHalfPx: 2, marginPx: 1, bandShare: 0.9, minPeak: 0.1, trackPx: 8, maxRunPx: 10, trackFollow: 0.3 }, sb);
  assert.equal(sr[0].found, true);
  for (let y = 0; y < sh; y += 10) assert.equal(sb[y * sw + 50 + Math.round((12 * y) / sh)], 1, `the band follows the join at y ${y}`);
  assert.equal(sb[100 * sw + 30], 0, 'the crayon beside it is untouched');
  // silver: a white stroke inside the sheet becomes grey, white paper at the sheet's edge stays
  const pl = new Uint8Array(w * h).fill(CLASS.green);
  for (let x = 0; x < w; x++) pl[x] = 255;
  for (let x = 0; x < w; x++) pl[w + x] = CLASS.white;
  for (let y = 20; y < 40; y++) pl[y * w + 30] = CLASS.white;
  assert.equal(silverToGrey(pl, w, h), 20);
  assert.equal(pl[25 * w + 30], CLASS.grey);
  assert.equal(pl[w + 5], CLASS.white);
  // brown: a long narrow band is a range, a broad patch stays brown
  const c = new Uint8Array(200 * 100).fill(CLASS.green);
  for (let y = 10; y < 16; y++) for (let x = 10; x < 190; x++) c[y * 200 + x] = CLASS.brown;
  for (let y = 40; y < 90; y++) for (let x = 40; x < 90; x++) c[y * 200 + x] = CLASS.brown;
  assert.equal(brownRanges(c, 200, 100).ranges, 1);
  assert.equal(c[12 * 200 + 100], CLASS.brown_range);
  assert.equal(c[60 * 200 + 60], CLASS.brown);
  // islands: a drawn island goes onto the layout island of its shape; one with no partner is left out
  const W2 = 200, H2 = 100, placed = new Uint8Array(W2 * H2).fill(255), layout = new Uint8Array(W2 * H2).fill(LAYOUT_SEA);
  for (let y = 10; y < 20; y++) for (let x = 10; x < 30; x++) placed[y * W2 + x] = CLASS.green;
  for (let y = 70; y < 72; y++) for (let x = 10; x < 12; x++) placed[y * W2 + x] = CLASS.green; // too small to be an island
  for (let y = 60; y < 70; y++) for (let x = 150; x < 170; x++) layout[y * W2 + x] = LAYOUT_LAND;
  const zones = new Array(50 * 25).fill('z');
  const f = fitIslands(placed, layout, zones, 'z', W2, H2, { searchPx: 4, areaRatio: 3, minIoU: 0.3, minAreaPx: 20 });
  assert.equal(f.islands.length, 1);
  assert.deepEqual(f.islands[0].shiftPx, [140, 50]);
  assert.equal(f.islands[0].iou, 1);
  assert.equal(placed[65 * W2 + 160], CLASS.green);
  assert.equal(placed[15 * W2 + 20], 255);
});

test('outlined sea: a pale wash the colour of the land is sea, the land inside its pencil coast is land', async () => {
  const { outlineSea } = await import('./drawing_surface.mjs');
  const w = 240, h = 200, WASH = [228, 250, 200], BLUE_SEA = [60, 110, 220], PENCIL = [120, 120, 120];
  // open blue sea above, a pale wash below, a pale land square outlined in pencil with a 6-pixel gap in its coast, and
  // a pencil letter 'O' written on the wash
  const pic = picture(w, h, WASH, (x, y) => {
    if (y < 60) return BLUE_SEA;
    const onSquare = x >= 100 && x <= 180 && y >= 90 && y <= 170, edge = x === 100 || x === 101 || x === 180 || x === 179 || y === 90 || y === 91 || y === 170 || y === 169;
    if (onSquare && edge && !(y <= 91 && x >= 140 && x < 146)) return PENCIL;
    if (Math.abs(Math.hypot(x - 40, y - 130) - 10) < 1.5) return PENCIL;
    return null;
  });
  const r = outlineSea(pic, w, h, { pencilGrainPx: 0, pencilWindowPx: 9, pencilDropMin: 25, pencilChromaMax: 45, footPx: 0, blueMin: 170, blueOverRed: 70, blueOverGreen: 30, seaMinPx: 1000, gapPx: 5, paleLumMin: 212, paleChromaMax: 90, streakPx: 5, minLandPx: 600 });
  assert.equal(r.sea[30 * w + 30], 1, 'open water');
  assert.equal(r.sea[120 * w + 60], 1, 'the pale wash is sea');
  assert.equal(r.sea[130 * w + 140], 0, 'the pale land inside its coast is land, the small gap does not let the sea in');
  assert.equal(r.sea[130 * w + 40], 1, 'the inside of a letter on the sea is sea');
  assert.equal(r.sea[130 * w + 30], 1, 'the letter itself goes to the sea');
});

test('sheet overrides: the clip is replaced, the placement shifts by whole pixels, and a paper cut is closed off the frame edge only', async () => {
  const { overrideSheet, closeSheetCuts, SHEET_OVERRIDES } = await import('./drawing_surface.mjs');
  const aff = overrideSheet({ id: 's', affine: [0.5, 0, 0.1, 0, 0.5, 0.2], box: [0, 0, 1, 1] }, { clip: [[0, 0], [1, 0], [1, 1]], shiftPx: [10, 20], decides: true }, 100, 50);
  assert.deepEqual(aff.affine.map(v => +v.toFixed(6)), [0.5, 0, 0.2, 0, 0.5, 0.6]);
  assert.equal(aff.decides, true);
  assert.equal(aff.clip.length, 3);
  const anc = overrideSheet({ id: 't', anchor: [0, 0], target: [0.5, 0.5], scale: [1, 1], box: [0, 0, 1, 1] }, { shiftPx: [0, 25] }, 100, 50);
  assert.deepEqual(anc.target, [0.5, 1]);
  assert.ok(SHEET_OVERRIDES.sun.decides && SHEET_OVERRIDES.sun.outlineLand);
  // a piece cut straight on its east side by the paper, running off the frame's south edge
  const w = 120, h = 60, n = w * h, cls = new Uint8Array(n).fill(CLASS.sea), owner = new Uint8Array(n).fill(255), cover = new Uint8Array(n);
  for (let y = 0; y < h; y++) for (let x = 0; x < 80; x++) { const i = y * w + x; cover[i] = 1; owner[i] = 0; if (x >= 30 && y >= 10) cls[i] = CLASS.green; }
  const c = closeSheetCuts(cls, owner, 0, cover, 'test', w, h);
  assert.equal(c.pieces, 1);
  assert.ok(c.turned > 0);
  assert.equal(cls[(h - 1) * w + 55], CLASS.green, 'the frame edge stays land');
  assert.equal(cls[10 * w + 79], CLASS.sea, 'the cut corner is rounded off');
  assert.equal(cls[35 * w + 50], CLASS.green, 'the inside stays');
});

test('class specks: a paper fleck in a range takes the range, a drawn region and the coast stay', async () => {
  const { mergeClassSpecks } = await import('./drawing_surface.mjs');
  const w = 80, h = 60, n = w * h, cls = new Uint8Array(n).fill(CLASS.grey);
  for (let y = 0; y < h; y++) for (let x = 60; x < w; x++) cls[y * w + x] = CLASS.sea;
  for (let y = 10; y < 13; y++) for (let x = 10; x < 13; x++) cls[y * w + x] = CLASS.white; // a fleck of 9 pixels
  for (let y = 30; y < 50; y++) for (let x = 10; x < 40; x++) cls[y * w + x] = CLASS.green; // a drawn forest
  cls[5 * w + 30] = CLASS.river;
  const changed = mergeClassSpecks(cls, w, h, { minPx: 20, passes: 2 });
  assert.equal(changed, 9);
  assert.equal(cls[11 * w + 11], CLASS.grey);
  assert.equal(cls[40 * w + 20], CLASS.green);
  assert.equal(cls[5 * w + 30], CLASS.river);
  assert.equal(cls[20 * w + 70], CLASS.sea);
});

test('rulings: land along the ruled line takes the ruled class, the sea beside it stays sea', async () => {
  const { applyRulings } = await import('./drawing_surface.mjs');
  const w = 60, h = 40, cls = new Uint8Array(w * h).fill(CLASS.green);
  for (let y = 0; y < h; y++) for (let x = 0; x < 20; x++) cls[y * w + x] = CLASS.sea;
  const [r] = applyRulings(cls, [{ id: 't', decision: 'test', cls: 'brown_range', path: [[21, 5], [21, 35]], radiusPx: 3 }], w, h);
  assert.ok(r.px > 0);
  assert.equal(cls[20 * w + 21], CLASS.brown_range);
  assert.equal(cls[20 * w + 18], CLASS.sea);
  assert.equal(cls[20 * w + 30], CLASS.green);
});

test('the release gate: impassable areas, painted relief, pass notches and one-province lakes only from HOI4 Agent Tools 4.10.0', async () => {
  const { impassableMask, kindRaster, KINDS, paletteKinds, paletteCall, toolAtLeast, TOOL } = await import('./drawing_surface.mjs');
  // a black waste in its zone: the coastal belt stays passable, the inner waste is impassable; black elsewhere is not
  const w = 120, h = 40, cls = new Uint8Array(w * h).fill(CLASS.sea);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (y >= 4 && y < 36 && x >= 4 && x < 116) cls[y * w + x] = CLASS.black;
  const zones = new Array((w / 4) * (h / 4)).fill('zols_mistake');
  for (let j = 0; j < h / 4; j++) for (let i = 15; i < w / 4; i++) zones[j * (w / 4) + i] = 'east_lands';
  const m = impassableMask(cls, zones, w, h, [{ id: 't', zone: 'zols_mistake', classes: ['black'], coastClearPx: 10 }]);
  assert.equal(m[20 * w + 30], 1, 'the inner waste');
  assert.equal(m[6 * w + 30], 0, 'the coastal belt');
  assert.equal(m[20 * w + 90], 0, 'another zone');
  // a city or realm point keeps its province passable
  const mp = impassableMask(cls, zones, w, h, [{ id: 't', zone: 'zols_mistake', classes: ['black'], coastClearPx: 10, pointClearPx: 5 }], [[30, 20]]);
  assert.equal(mp[20 * w + 30], 0, 'beside the point');
  assert.equal(mp[20 * w + 40], 1, 'beyond the point');
  const k = kindRaster(cls, w, h, m);
  assert.equal(KINDS[k[20 * w + 30]].kind, 'impassable_mountain');
  assert.equal(KINDS[k[6 * w + 30]].kind, 'hills');
  // a pass through painted mountains gets a notch of hills, a pass on open ground none
  const { notchPasses } = await import('./drawing_surface.mjs');
  const rock = new Uint8Array(w * h).fill(CLASS.light_green);
  for (let y = 0; y < h; y++) for (let x = 0; x < 60; x++) rock[y * w + x] = CLASS.grey;
  const kr = kindRaster(rock, w, h);
  const px = notchPasses(kr, rock, [{ id: 'p_rock', position: [30 / w, 20 / h], width: 8 / w }, { id: 'p_field', position: [90 / w, 20 / h], width: 8 / w }], w, h);
  assert.ok(px > 0);
  assert.equal(KINDS[kr[20 * w + 30]].kind, 'hills');
  assert.equal(KINDS[kr[20 * w + 10]].kind, 'mountain');
  assert.equal(KINDS[kr[20 * w + 90]].kind, 'plains');
  // the installed release decides the call and the palette
  const op = paletteCall().arguments.operations[0];
  assert.equal(op.edge.mode, 'wall');
  assert.equal(toolAtLeast(TOOL.release), true);
  if (!toolAtLeast('4.10.0')) {
    assert.equal(op.relief, undefined);
    assert.equal(op.partitionTuning, undefined);
    assert.ok(!paletteKinds().some(p => p.kind === 'impassable_mountain'));
  } else {
    assert.ok(op.relief.painted && op.partitionTuning.lakeArea > 26193 && op.look === 'vanilla-temperate');
    assert.ok(paletteKinds().some(p => p.kind === 'impassable_mountain'));
  }
});

test('map geography: a lake takes its drawn outline, a river ends on its own land or is held back, a pass through painted mountains cuts deeper', async () => {
  const { writeMapGeography, W, H, GEO } = await import('./drawing_surface.mjs');
  const { mkdtempSync, readFileSync, rmSync } = await import('node:fs');
  const { tmpdir } = await import('node:os');
  const path = await import('node:path');
  // a mainland with a lake and an island off it, the rest sea (full frame: the writer works in world pixels)
  const cls = new Uint8Array(W * H).fill(CLASS.sea);
  const fill = (x0, y0, x1, y1, c) => { for (let y = y0; y < y1; y++) cls.fill(c, y * W + x0, y * W + x1); };
  fill(1000, 1000, 1400, 1300, CLASS.green);
  fill(1100, 1100, 1160, 1140, CLASS.lake);
  fill(1500, 1000, 1540, 1040, CLASS.green);
  fill(1200, 1150, 1260, 1210, CLASS.grey);
  const nx = (x, y) => [+(x / W).toFixed(5), +(y / H).toFixed(5)];
  const marker = Array.from({ length: 12 }, (_, k) => nx(1130 + 5 * Math.cos((k * Math.PI) / 6), 1120 + 5 * Math.sin((k * Math.PI) / 6)));
  const geography = {
    description: 'test', lands: [{ id: 'land_main', name: 'Main', polygons: [[nx(990, 990), nx(1410, 990), nx(1410, 1310), nx(990, 1310)]] }],
    lakes: [{ id: 'lake_t', name: 'Lake', polygons: [marker] }],
    rivers: [
      { id: 'river_to_lake', source: nx(1300, 1200), mouth: { lake: 'lake_t' } },
      { id: 'river_far_mouth', source: nx(1350, 1250), via: [nx(1370, 1255), nx(1395, 1259)], mouth: nx(1480, 1260) },
      { id: 'river_island', source: nx(1520, 1020), mouth: { lake: 'lake_t' } },
    ],
    sites: [], volcanoes: [], places: [], straits: [], ranges: [], regions: [],
    passes: [{ id: 'pass_rock', position: nx(1230, 1180) }, { id: 'pass_field', position: nx(1050, 1050) }, { id: 'pass_set', position: nx(1232, 1182), depth: 0.4 }],
  };
  const dir = mkdtempSync(path.join(tmpdir(), 'zin-geo-')), file = path.join(dir, 'geography.json');
  try {
    const report = await writeMapGeography(cls, { geography, measures: {}, file });
    const out = JSON.parse(readFileSync(file, 'utf8'));
    // the lake's polygon is the drawn lake, so the land round it touches it
    const xs = out.lakes[0].polygons[0].map(p => p[0] * W), ys = out.lakes[0].polygons[0].map(p => p[1] * H);
    assert.ok(Math.min(...xs) <= 1101 && Math.max(...xs) >= 1159 && Math.min(...ys) <= 1101 && Math.max(...ys) >= 1139, 'outlined on the drawn lake');
    assert.deepEqual(report.lakesOutlined, ['lake_t']);
    assert.ok(out.rivers.some(r => r.id === 'river_to_lake' && r.mouth.lake === 'lake_t'));
    // a mouth out at sea moves to the coast of its source's land
    const far = out.rivers.find(r => r.id === 'river_far_mouth');
    assert.ok(Math.abs(far.mouth[0] * W - 1400.5) < 1.5, `mouth at the coast, not ${far.mouth[0] * W}`);
    // a via beside the mouth goes (the tool's river would wall its own mouth off), one farther up stays
    assert.deepEqual(far.via.map(p => Math.round(p[0] * W)), [1370]);
    // a river whose lake lies on other land is held back
    assert.ok(!out.rivers.some(r => r.id === 'river_island'));
    assert.match(report.riversHeld.find(r => r.id === 'river_island').why, /other land/);
    // a pass through painted mountains cuts a deeper saddle, one on open ground or with its own depth keeps it
    const depth = id => out.passes.find(p => p.id === id).depth;
    assert.equal(depth('pass_rock'), GEO.paintedPassDepth);
    assert.equal(depth('pass_field'), undefined);
    assert.equal(depth('pass_set'), 0.4);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('the picture fills paper gaps outside the snow zones and draws desert hatching as hills', () => {
  // 80 x 40: grassland with a paper gap, and a paper patch in grey rock (a snowcap); a desert with a brown stroke; zones on 4-pixel cells
  const w = 80, h = 40, cls = new Uint8Array(w * h).fill(CLASS.light_green);
  for (let y = 0; y < h; y++) for (let x = 40; x < w; x++) cls[y * w + x] = CLASS.yellow;
  for (let y = 10; y < 14; y++) for (let x = 10; x < 14; x++) cls[y * w + x] = CLASS.white;
  for (let y = 25; y < 35; y++) for (let x = 5; x < 20; x++) cls[y * w + x] = CLASS.grey;
  for (let y = 27; y < 31; y++) for (let x = 12; x < 16; x++) cls[y * w + x] = CLASS.white;
  for (let x = 50; x < 70; x++) cls[20 * w + x] = CLASS.brown_range;
  const zones = new Array((w / 4) * (h / 4)).fill('east_lands'), snowy = new Array((w / 4) * (h / 4)).fill('cold_lands');
  const r = pictureClasses(cls, zones, w, h);
  assert.equal(r.cls[11 * w + 11], CLASS.light_green, 'a gap in the grass takes the grass');
  assert.equal(r.cls[28 * w + 13], CLASS.white, 'paper in rock stays snow');
  assert.equal(r.cls[20 * w + 60], CLASS.brown, 'a stroke in the desert is hills');
  assert.equal(cls[11 * w + 11], CLASS.white, 'the class raster is unchanged');
  assert.equal(pictureClasses(cls, snowy, w, h).cls[11 * w + 11], CLASS.white, 'in a snow zone the paper stays snow');
});
