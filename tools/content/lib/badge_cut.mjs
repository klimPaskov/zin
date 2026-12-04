// The badge cut (K159): cuts a generated sheet of focus badges into one picture per grid cell along the painting's own outline.
// The steps are:
//   1. chroma key: the sheet's own alpha when the backend returned one, else a soft key on the flat key colour read from the
//      sheet's border;
//   2. defringe: the key colour is taken back out of every half-transparent edge pixel;
//   3. pieces: each connected piece is given to the grid cell of its centre, and specks are dropped; a piece of two touching paintings
//      that leaves a cell empty is cut apart where they touch, near the grid line between the two cells;
//   4. trim and fit: each cell's pieces are cropped to their own box and fitted into the frame with a transparent margin.
// No mask is drawn: the outline is the painting's, so a badge whose subject breaks out of its frame keeps that silhouette.
// Code here only keys, slices and resizes (CLAUDE.md: code may only slice, resize and convert generated images).
//
//   keySheet(rgba, W, H, opts)         -> { px, alpha: 'sheet' | 'key', key }   RGBA with the ground keyed out and the edges defringed
//   gridPieces(px, W, H, cols, count)  -> { cells, specks }                      the pieces of each cell, by component label
//   cutBadgeSheet(input, sheet, opts)  -> { pieces: [{ key, cell, buf }], report } RGBA buffers of w x h, one per key in grid order
import sharp from 'sharp';

export const BADGE = {
  w: 100, h: 88, margin: 2,      // the base game's focus canvas and margin (hoi4.image_families, focus)
  sheetAlphaShare: 0.2,         // a sheet with at least this share of fully transparent pixels already carries its alpha
  keyNear: 40, keyFar: 110,     // RGB distance to the key: at or under keyNear is ground; keyFar closes the plain ramp of a thin stroke
  band: 3,                      // the edge band in pixels: paint this near the ground may be blended with the key and is defringed
  minAlpha: 0.04,               // an edge pixel with less paint than this is ground
  solid: 24,                    // a pixel of alpha above this belongs to a piece
  speck: 0.004,                 // a piece smaller than this share of a cell's area is a speck and is dropped
  seam: 0.15,                   // two touching paintings are cut apart within this share of a cell of the grid line between them
  border: 6,                    // the width of the sheet border the key colour is read from
};

const dist = (px, i, k) => Math.hypot(px[i] - k[0], px[i + 1] - k[1], px[i + 2] - k[2]);

// The key colour: the median of the border pixels, channel by channel. The sheet brief asks for one flat key colour, so a
// border that is not flat (a spread of more than keyNear) means the sheet broke the brief and the cut refuses it.
function borderKey(px, W, H, b) {
  const r = [], g = [], bl = [];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (x >= b && x < W - b && y >= b && y < H - b) continue;
    const i = (y * W + x) * 4; r.push(px[i]); g.push(px[i + 1]); bl.push(px[i + 2]);
  }
  const med = a => a.sort((p, q) => p - q)[a.length >> 1], key = [med(r), med(g), med(bl)];
  let off = 0; for (let k = 0; k < r.length; k++) if (Math.hypot(r[k] - key[0], g[k] - key[1], bl[k] - key[2]) > BADGE.keyNear) off++;
  return { key, offShare: off / r.length };
}

export function keySheet(rgba, W, H, opts = {}) {
  const o = { ...BADGE, ...opts }, px = Buffer.from(rgba);
  let clear = 0; for (let i = 3; i < px.length; i += 4) if (px[i] === 0) clear++;
  if (clear / (W * H) >= o.sheetAlphaShare) {
    // The backend's own alpha. Pixels it left at alpha 1 to 8 carry the model's matte residue; they are ground.
    for (let i = 3; i < px.length; i += 4) if (px[i] <= 8) { px[i] = 0; px[i - 3] = px[i - 2] = px[i - 1] = 0; }
    return { px, alpha: 'sheet', key: null };
  }
  const { key, offShare } = borderKey(px, W, H, o.border);
  if (offShare > 0.1) throw new Error(`the sheet border is not one flat key colour (${Math.round(offShare * 100)}% of it lies off ${key})`);
  const n = W * H, d = new Float32Array(n), ground = new Uint8Array(n);
  for (let p = 0; p < n; p++) { d[p] = dist(px, p * 4, key); ground[p] = d[p] <= o.keyNear ? 1 : 0; }
  // The edge band: paint within `band` pixels of the ground. Inside the band a pixel may be paint blended with the key.
  const edge = new Uint8Array(n);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const p = y * W + x; if (ground[p]) continue;
    search: for (let dy = -o.band; dy <= o.band; dy++) for (let dx = -o.band; dx <= o.band; dx++) {
      const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= W || Y >= H) continue;
      if (ground[Y * W + X]) { edge[p] = 1; break search; }
    }
  }
  const out = Buffer.from(px);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const p = y * W + x, i = p * 4;
    if (ground[p]) { out[i] = out[i + 1] = out[i + 2] = out[i + 3] = 0; continue; }
    if (!edge[p]) { out[i + 3] = 255; continue; }
    // Defringe: an edge pixel is paint C blended with the key, P = a.C + (1 - a).K. C is the nearest solid paint (outside the
    // band); a is P's share of the way from K to C, and the pixel's own colour is C' = (P - (1 - a).K) / a.
    let C = null, best = Infinity;
    for (let r = 1; r <= o.band * 2 + 2 && !C; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
      const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= W || Y >= H) continue;
      const q = Y * W + X; if (ground[q] || edge[q]) continue;
      const dd = dx * dx + dy * dy; if (dd < best) { best = dd; C = q * 4; }
    }
    let a;
    if (C === null) a = Math.min(1, (d[p] - o.keyNear) / (o.keyFar - o.keyNear));   // a thin stroke with no solid core near: the plain ramp
    else {
      let num = 0, den = 0;
      for (let c = 0; c < 3; c++) { const v = px[C + c] - key[c]; num += (px[i + c] - key[c]) * v; den += v * v; }
      a = den > 0 ? Math.max(0, Math.min(1, num / den)) : 1;
    }
    if (a < o.minAlpha) { out[i] = out[i + 1] = out[i + 2] = out[i + 3] = 0; continue; }
    for (let c = 0; c < 3; c++) out[i + c] = Math.max(0, Math.min(255, Math.round((px[i + c] - (1 - a) * key[c]) / a)));
    out[i + 3] = Math.round(a * 255);
  }
  return { px: out, alpha: 'key', key };
}

// Connected pieces (4-neighbour, on alpha above `solid`), each given to the grid cell of its box centre. Specks are dropped.
export function gridPieces(px, W, H, cols, count, opts = {}) {
  const o = { ...BADGE, ...opts }, rows = Math.ceil(count / cols), cw = W / cols, ch = H / rows;
  const label = new Int32Array(W * H).fill(-1), boxes = [];
  for (let s = 0; s < W * H; s++) {
    if (label[s] !== -1 || px[s * 4 + 3] <= o.solid) continue;
    const id = boxes.length, stack = [s]; label[s] = id; let x0 = W, y0 = H, x1 = -1, y1 = -1, n = 0;
    while (stack.length) {
      const p = stack.pop(), x = p % W, y = (p / W) | 0; n++;
      if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
      if (x > 0 && label[p - 1] === -1 && px[(p - 1) * 4 + 3] > o.solid) { label[p - 1] = id; stack.push(p - 1); }
      if (x < W - 1 && label[p + 1] === -1 && px[(p + 1) * 4 + 3] > o.solid) { label[p + 1] = id; stack.push(p + 1); }
      if (y > 0 && label[p - W] === -1 && px[(p - W) * 4 + 3] > o.solid) { label[p - W] = id; stack.push(p - W); }
      if (y < H - 1 && label[p + W] === -1 && px[(p + W) * 4 + 3] > o.solid) { label[p + W] = id; stack.push(p + W); }
    }
    boxes.push({ id, x0, y0, x1: x1 + 1, y1: y1 + 1, n });
  }
  const cellOf = b => [Math.min(cols - 1, Math.floor((b.x0 + b.x1) / 2 / cw)), Math.min(rows - 1, Math.floor((b.y0 + b.y1) / 2 / ch))];
  // Two paintings that touch come out as one piece spanning two cells, and the cell its centre misses is empty. Such a piece is cut where
  // they touch: at the row (or column) with the least paint within `seam` of the grid line between the two cells, inside the piece's box.
  const kept = boxes.filter(b => b.n >= cw * ch * o.speck);
  for (let pass = 0; pass < count; pass++) {
    const taken = new Set(kept.map(b => { const [c, r] = cellOf(b); return r * cols + c; }));
    const empty = [...Array(count).keys()].find(k => !taken.has(k));
    if (empty === undefined) break;
    const ec = empty % cols, er = Math.floor(empty / cols), ex0 = ec * cw, ex1 = (ec + 1) * cw, ey0 = er * ch, ey1 = (er + 1) * ch;
    const spans = kept.map(b => {
      const [c, r] = cellOf(b);
      if (c === ec && Math.abs(r - er) === 1) { const line = Math.max(r, er) * ch; return b.y0 < line - ch * o.seam && b.y1 > line + ch * o.seam && b.x0 < ex1 && b.x1 > ex0 ? { b, axis: 'y', line } : null; }
      if (r === er && Math.abs(c - ec) === 1) { const line = Math.max(c, ec) * cw; return b.x0 < line - cw * o.seam && b.x1 > line + cw * o.seam && b.y0 < ey1 && b.y1 > ey0 ? { b, axis: 'x', line } : null; }
      return null;
    }).filter(Boolean);
    if (!spans.length) break;
    const { b, axis, line } = spans[0], size = axis === 'y' ? ch : cw;
    let best = null, bestN = Infinity;
    for (let v = Math.round(line - size * o.seam); v <= Math.round(line + size * o.seam); v++) {
      let n = 0;
      if (axis === 'y') { for (let x = b.x0; x < b.x1; x++) if (label[v * W + x] === b.id) n++; } else { for (let y = b.y0; y < b.y1; y++) if (label[y * W + v] === b.id) n++; }
      if (n < bestN) { bestN = n; best = v; }
    }
    const nb = { id: boxes.length, x0: W, y0: H, x1: -1, y1: -1, n: 0 }, ob = { x0: W, y0: H, x1: -1, y1: -1, n: 0 };
    for (let y = b.y0; y < b.y1; y++) for (let x = b.x0; x < b.x1; x++) {
      const p = y * W + x; if (label[p] !== b.id) continue;
      const after = axis === 'y' ? y >= best : x >= best, t = after ? nb : ob;
      if (after) label[p] = nb.id;
      t.n++; if (x < t.x0) t.x0 = x; if (y < t.y0) t.y0 = y; if (x + 1 > t.x1) t.x1 = x + 1; if (y + 1 > t.y1) t.y1 = y + 1;
    }
    Object.assign(b, ob); boxes.push(nb); kept.push(nb);
  }
  const cells = Array.from({ length: count }, () => ({ ids: new Set(), x0: W, y0: H, x1: 0, y1: 0 }));
  let specks = boxes.length - kept.length;
  for (const b of kept) {
    const [c, r] = cellOf(b), k = r * cols + c;
    if (k >= count) { specks++; continue; }
    const cell = cells[k]; cell.ids.add(b.id);
    cell.x0 = Math.min(cell.x0, b.x0); cell.y0 = Math.min(cell.y0, b.y0); cell.x1 = Math.max(cell.x1, b.x1); cell.y1 = Math.max(cell.y1, b.y1);
  }
  return { cells, label, specks };
}

// The half-transparent rim of a piece (alpha 1 to `solid`) is not in any component; it belongs to the piece it touches.
function cellAlphaMask(px, label, W, H, cell) {
  const { x0, y0, x1, y1, ids } = cell, w = x1 - x0, h = y1 - y0, out = Buffer.alloc(w * h * 4);
  const mine = (x, y) => x >= 0 && y >= 0 && x < W && y < H && ids.has(label[y * W + x]);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const sx = x0 + x, sy = y0 + y, i = (sy * W + sx) * 4, o = (y * w + x) * 4, l = label[sy * W + sx];
    const keep = l >= 0 ? ids.has(l) : px[i + 3] > 0 && (mine(sx - 1, sy) || mine(sx + 1, sy) || mine(sx, sy - 1) || mine(sx, sy + 1) || mine(sx - 1, sy - 1) || mine(sx + 1, sy + 1) || mine(sx - 1, sy + 1) || mine(sx + 1, sy - 1));
    if (keep) px.copy(out, o, i, i + 4);
  }
  return { buf: out, w, h };
}

// Cuts a badge sheet: `sheet` is { cols, keys } (the cell map's row). Returns one RGBA buffer of w x h per key, in grid order.
// Throws when a cell holds nothing, so a sheet whose grid slipped can never ship a badge under the wrong key.
export async function cutBadgeSheet(input, sheet, opts = {}) {
  const o = { ...BADGE, ...opts };
  const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info;
  const keyed = keySheet(data, W, H, o);
  const { cells, label, specks } = gridPieces(keyed.px, W, H, sheet.cols, sheet.keys.length, o);
  const empty = cells.map((c, i) => (c.ids.size ? -1 : i)).filter(i => i >= 0);
  if (empty.length) throw new Error(`badge sheet: no painting in cell${empty.length > 1 ? 's' : ''} ${empty.map(i => i + 1).join(', ')}`);
  const pieces = [], report = { alpha: keyed.alpha, key: keyed.key, specks, cells: [] };
  for (const [i, key] of sheet.keys.entries()) {
    const m = cellAlphaMask(keyed.px, label, W, H, cells[i]);
    const iw = o.w - 2 * o.margin, ih = o.h - 2 * o.margin, s = Math.min(iw / m.w, ih / m.h);
    const fw = Math.max(1, Math.round(m.w * s)), fh = Math.max(1, Math.round(m.h * s));
    const fitted = await sharp(m.buf, { raw: { width: m.w, height: m.h, channels: 4 } }).resize(fw, fh, { kernel: 'lanczos3' }).raw().toBuffer();
    const left = Math.floor((o.w - fw) / 2), top = Math.floor((o.h - fh) / 2);
    const buf = await sharp({ create: { width: o.w, height: o.h, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
      .composite([{ input: fitted, raw: { width: fw, height: fh, channels: 4 }, left, top }]).raw().toBuffer();
    pieces.push({ key, cell: i, buf });
    report.cells.push({ key, pieces: cells[i].ids.size, box: [cells[i].x0, cells[i].y0, cells[i].x1, cells[i].y1], fit: [fw, fh] });
  }
  return { pieces, report };
}
