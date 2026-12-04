// Head-sized framing of generated portraits (leader and commander frames, 156 x 210).
//
// The frame is always cut from pixels the painted source already holds: the window never leaves the painted cell or picture, and
// no pixel is synthesised (no padding, edge extension, blur or feathering). The figure is found in its cell with a foreground mask
// measured against the backdrop of each row (findFigure). Framing is close: the face is the subject. The scale makes the face
// (cheek to cheek) FRAME.faceWidth of the frame width, estimated from the figure width by FRAME.facePerFigureWidth. The window's top
// sits HEADROOM above the crown, so the whole head stays inside (hair, crown, horns or hood included); the bottom and the sides fall
// where the painted source ends, and the window is only ever cut from pixels the source holds. No pixel is synthesised.
// A source whose painted cell ends before the frame does is shrunk-to-fit by zooming in (the face grows), and a source that lacks
// the headroom or the face size is reported `regen` by framePortrait.
import sharp from 'sharp';
import { onBlack } from './sheets.mjs';

export const LEADER = { width: 156, height: 210 };

// Measured on the installed vanilla leader portraits (Hearts of Iron IV/gfx/leaders/*/*.dds, 1,017 files; 198 of them at 156 x 210
// were measured by the foreground mask, and a 40-portrait contact sheet with guide lines was read by eye).
//   headroom: the crown or hair top to the frame top. Mask median 0.024, upper quartile 0.038; the sheet shows 0.02 to 0.06.
//   headHeight: the crown to the chin as a share of the frame height, read by eye: about 0.55.
//   eyeLine: the eye line as a share of the frame height, read by eye: 0.36 to 0.42, median about 0.38.
//   headPerWidth: the head height divided by the figure width. The vanilla busts fill the frame width (the mask reaches 1.0 at the
//     shoulders), so the head is about 0.55 * 210 / 156 = 0.74 of the figure width.
//   eyeOffsetPerWidth: the crown to the eye line divided by the figure width: 0.35 * 210 / 156 = 0.47 (read by eye).
export const VANILLA_LEADER = { headroom: 0.03, headHeight: 0.55, eyeLine: 0.38, headPerWidth: 0.74, eyeOffsetPerWidth: 0.47 };

// The frame the generated portraits are cut to. Sizing is by the head: the lead's brief (head height 0.45 to 0.55 of the frame, eyes
// 0.36 to 0.42, headroom 0.06 to 0.08, then 0.03 after the owner's verdict of 9 November 2026, with the vanilla floor of 0.02) is applied through these constants.
export const FRAME = {
  faceWidth: 0.36,              // face (cheek to cheek) as a share of the frame width; the owner's band is 0.30 to 0.40
  facePerFigureWidth: 0.40,     // face width / figure width: an ESTIMATE (no face detector in this environment), checked by eye on the sheet
  headroomTarget: 0.03,         // air above the head: vanilla's (mask median 0.024, upper quartile 0.038); the owner found 0.07 too much (9 November 2026)
  headroomFloor: 0.02,          // vanilla's minimum; a source with less room is listed for regeneration
  faceFloor: 0.30,              // below this face share the sample is listed for regeneration
  faceCeil: 0.42,               // above this face share (a zoom forced by a short or narrow painted cell) the sample is listed for regeneration
};

const BACKDROP_BAND = 0.06;    // share of a row's width at each side that samples the row's backdrop
const FG_DISTANCE = 40;        // colour distance (RGB) from the row backdrop that counts as figure
const TOP_BAND = [0.25, 0.75]; // columns in which the first figure row is searched (the head is centred)
const TOP_SHARE = 0.08;        // share of that band that must be figure before the row counts as the top of the head
const MIN_FIGURE = 0.2;        // a figure narrower than this share of the picture is not found (the picture is refused)

// Figure analysis of raw RGB pixels: top row, left and right extent, and the figure width used for the scale.
export function findFigure(rgb, w, h) {
  const fg = new Uint8Array(w * h);
  const lo = Math.max(1, Math.round(w * BACKDROP_BAND)), hi = w - lo;
  const row = new Float64Array(3), tmp = [];
  for (let y = 0; y < h; y++) {
    // The backdrop of a row is the median of its side bands per channel, so a painted gradient does not read as figure.
    for (let c = 0; c < 3; c++) {
      tmp.length = 0;
      for (let x = 0; x < lo; x++) tmp.push(rgb[(y * w + x) * 3 + c]);
      for (let x = hi; x < w; x++) tmp.push(rgb[(y * w + x) * 3 + c]);
      tmp.sort((a, b) => a - b);
      row[c] = tmp[tmp.length >> 1];
    }
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 3;
      fg[y * w + x] = Math.hypot(rgb[i] - row[0], rgb[i + 1] - row[1], rgb[i + 2] - row[2]) > FG_DISTANCE ? 1 : 0;
    }
  }
  // Top of the head: the first row where the central band holds enough figure.
  const b0 = Math.round(w * TOP_BAND[0]), b1 = Math.round(w * TOP_BAND[1]), need = Math.max(1, Math.round((b1 - b0) * TOP_SHARE));
  let top = -1;
  for (let y = 0; y < h && top < 0; y++) { let n = 0; for (let x = b0; x < b1; x++) n += fg[y * w + x]; if (n >= need) top = y; }
  if (top < 0) return null;
  // Per-row extents below the top, from rows that hold a real share of figure (speckles of the backdrop are dropped).
  const lefts = [], rights = [], widths = [];
  for (let y = top; y < h; y++) {
    let l = -1, r = -1, n = 0;
    for (let x = 0; x < w; x++) if (fg[y * w + x]) { if (l < 0) l = x; r = x; n++; }
    if (n >= w * 0.03) { lefts.push(l); rights.push(r); widths.push(r - l + 1); }
  }
  if (lefts.length < 4) return null;
  const pct = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.floor(p * (s.length - 1)))]; };
  const left = pct(lefts, 0.02), right = pct(rights, 0.98), figW = pct(widths, 0.9);
  if (figW < w * MIN_FIGURE) return null;
  return { top, left, right, width: figW, centre: (left + right) / 2 };
}

// Solves the window for one figure inside a box of cw x ch picture pixels. The window (x0, y0, winW, winH) is in picture pixels and
// always lies inside the box; `scale` is output pixels per picture pixel; `headroom` is the achieved share of the frame height.
export function solveWindow(fig, cw, ch, frame = FRAME, out = LEADER) {
  const faceW = frame.facePerFigureWidth * fig.width;              // face width in picture pixels (estimate)
  let scale = (frame.faceWidth * out.width) / faceW;                // the face takes the target share of the frame width
  scale = Math.max(scale, out.width / cw, out.height / ch);         // the window must fit inside the painted box (no padding): zoom in if needed
  const winW = out.width / scale, winH = out.height / scale;
  let y0 = fig.top - (frame.headroomTarget * out.height) / scale;   // the whole head inside, with air above the crown
  if (y0 < 0) y0 = 0;                                               // not enough room above the crown: take what the source has
  if (y0 + winH > ch) y0 = ch - winH;                               // the painted bottom: the window stops there
  let x0 = fig.centre - winW / 2;
  x0 = Math.min(Math.max(0, x0), cw - winW);
  const headroom = ((fig.top - y0) * scale) / out.height;
  const faceShare = (faceW * scale) / out.width;
  const eyeLine = ((fig.top - y0 + VANILLA_LEADER.eyeOffsetPerWidth * fig.width) * scale) / out.height;
  return { scale, x0, y0, winW, winH, headroom, faceShare, eyeLine, figureWidth: (fig.width * scale) / out.width };
}

// Frames one picture. `file` is the sheet or picture; `cell` is its painted box { x0, y0, x1, y1 } (the whole picture when omitted).
// Returns straight RGBA bytes (out.width x out.height, alpha 255), the measurements, and `regen` when the source cannot hold the
// frame: the headroom falls below the floor (the crown is at the painted edge) or the face is below the owner's band.
export async function framePortrait(file, cell = null, { frame = FRAME, out = LEADER } = {}) {
  const meta = await sharp(file).metadata();
  const box = cell ?? { x0: 0, y0: 0, x1: meta.width, y1: meta.height };
  const cw = box.x1 - box.x0, ch = box.y1 - box.y0;
  const { data: rgb } = await onBlack(file).extract({ left: box.x0, top: box.y0, width: cw, height: ch }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const fig = findFigure(rgb, cw, ch);
  if (!fig) throw new Error(`${file}: no figure found in ${cw}x${ch} at ${box.x0},${box.y0}`);
  const win = solveWindow(fig, cw, ch, frame, out);
  // Integer window inside the box; the crop is resampled to the frame and nothing else is added.
  // A window as large as the picture can land a rounding error below zero.
  const x0 = Math.max(0, Math.floor(win.x0)), y0 = Math.max(0, Math.floor(win.y0));
  const w = Math.min(cw - x0, Math.round(win.winW)), h = Math.min(ch - y0, Math.round(win.winH));
  const rgba = await onBlack(file).extract({ left: box.x0 + x0, top: box.y0 + y0, width: w, height: h })
    .resize(out.width, out.height, { fit: 'fill', kernel: 'lanczos3' }).ensureAlpha().raw().toBuffer();
  const regen = win.headroom < frame.headroomFloor - 1e-9 || win.faceShare < frame.faceFloor || win.faceShare > frame.faceCeil;
  return {
    rgba,
    regen,
    measure: {
      cell: [box.x0, box.y0, box.x1, box.y1], figureTopInCell: fig.top / ch, scale: win.scale,
      headroom: win.headroom, faceWidth: win.faceShare, eyeLine: win.eyeLine, figureWidth: win.figureWidth,
      window: [x0, y0, w, h],
    },
  };
}

// The painted cell of a grid sheet: the quadrant of a cols x rows sheet that holds the centre of a found region, narrowed to the
// painted backdrop. The brightness box of a region ends at the crown, so the quadrant gives the painted area above the head; the
// black sheet ground around the painted backdrop is cut away (a row or column counts as painted when most of it is not black), so
// the frame never reaches a gutter.
export async function gridCell(file, region, { cols = 2, rows = 2, inset = 12, blackBelow = 6, paintedShare = 0.5 } = {}) {
  const meta = await sharp(file).metadata();
  const cw = meta.width / cols, ch = meta.height / rows;
  const col = Math.min(cols - 1, Math.floor(((region.x0 + region.x1) / 2) / cw));
  const row = Math.min(rows - 1, Math.floor(((region.y0 + region.y1) / 2) / ch));
  const q = { x0: Math.round(col * cw) + inset, y0: Math.round(row * ch) + inset, x1: Math.round((col + 1) * cw) - inset, y1: Math.round((row + 1) * ch) - inset };
  const w = q.x1 - q.x0, h = q.y1 - q.y0;
  const { data } = await onBlack(file).extract({ left: q.x0, top: q.y0, width: w, height: h }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const lit = (x, y) => Math.max(data[(y * w + x) * 3], data[(y * w + x) * 3 + 1], data[(y * w + x) * 3 + 2]) > blackBelow;
  const rowPainted = y => { let n = 0; for (let x = 0; x < w; x++) if (lit(x, y)) n++; return n >= w * paintedShare; };
  const colPainted = x => { let n = 0; for (let y = 0; y < h; y++) if (lit(x, y)) n++; return n >= h * paintedShare; };
  let top = 0, bottom = h - 1, left = 0, right = w - 1;
  while (top < bottom && !rowPainted(top)) top++;
  while (bottom > top && !rowPainted(bottom)) bottom--;
  while (left < right && !colPainted(left)) left++;
  while (right > left && !colPainted(right)) right--;
  return { x0: q.x0 + left, y0: q.y0 + top, x1: q.x0 + right + 1, y1: q.y0 + bottom + 1 };
}
