// The top bar x10 "rising" (data/ui/topbar_x10.json; docs/plans/interface_r3/topbar_design_loop.md): the kit lane's choice under the
// owner's delegation (K208), behind a switch that is off until the owner has seen it (`on`, or ZIN_TOPBAR_X10=1 for a render stage).
// When it is on, modules/ui_topbar.mjs takes the x10 numbers as its DATA (so the layout, the Gathering Dark's place and the strip follow)
// and this step replaces the K156 bar's own textures with pieces cut from two generated sheets. It only cuts, resizes and lays pieces over
// each other:
//   bar.dds         the flag housing at the left, then the two-layer beam repeated to the bar's full width (the woad value band over the
//                   walnut ledge)
//   bar_end.dds     the right corner, 170 px deep: the date plate, the lantern niche, the speed shelf and the lesser values' plates
//   <key>.dds       a window button: the woad pennant (its middle rows sliced out to the cell's height) with the window's sign centred on it,
//                   two frames (at rest; lit amber, the open window's button)
//   flag_mask.dds   the housing's opening, so the realm's plain flag fills it
//   gd_plaque.dds, divider.dds   clear: the lantern stands in the corner's niche, and the value groups stand on plaques
//
//   x10Data(base)                          -> base with the x10 numbers merged in (arrays replaced)
//   drawX10(ctx)                           -> replaces the named textures in ctx (ui_topbar.mjs buildTopbar's ship, lines and gfx)
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import sharp from 'sharp';
import { ddsA8R8G8B8Mips } from '../lib/map_raster.mjs';

export const X10_FILE = new URL('../data/ui/topbar_x10.json', import.meta.url);
// The top bar b1 (data/ui/topbar_b1.json; docs/plans/interface_r3/topbar_b1.md): variation 1 "swept wing corner" of the base-layout field
// (the owner's direction of 21 November 2026, the lead's provisional pick), drawn by this same builder from its own sheets and numbers.
// When its switch is on (`on`, or ZIN_TOPBAR_B1=1 for a render stage) it takes x10's place: every reader of X10 reads b1's data.
export const B1_FILE = new URL('../data/ui/topbar_b1.json', import.meta.url);
// The top bar b13 (data/ui/topbar_b13.json; docs/plans/interface_r3/topbar_b13.md): variation 13 "spiral volute corner", the owner's pick
// (answer 111, 22 November 2026), with the richer flag housing he asked for; drawn the same way, and ahead of b1 when both switches are on
// (`on`, or ZIN_TOPBAR_B13=1 for a render stage).
export const B13_FILE = new URL('../data/ui/topbar_b13.json', import.meta.url);
const B1 = JSON.parse(readFileSync(B1_FILE, 'utf8')), B13 = JSON.parse(readFileSync(B13_FILE, 'utf8'));
export const B13_ON = process.env.ZIN_TOPBAR_B13 === '1' || B13.on === true;
export const B1_ON = !B13_ON && (process.env.ZIN_TOPBAR_B1 === '1' || B1.on === true);
const X10_OWN = JSON.parse(readFileSync(X10_FILE, 'utf8'));
export const X10 = B13_ON ? B13 : B1_ON ? B1 : X10_OWN;
// concept b of top bar 13 measured element by element (owner answer 208; data/ui/topbar_concept_boxes.json), read when X10.concept is set
let conceptCache = null;
export const conceptBoxes = () => conceptCache ??= JSON.parse(readFileSync(new URL('../data/ui/topbar_concept_boxes.json', import.meta.url), 'utf8'));
export const X10_ON = B13_ON || B1_ON || process.env.ZIN_TOPBAR_X10 === '1' || X10_OWN.on === true;
// The corner from the concept (owner answer 208): the corner-relative numbers the layout reads (the corner's width and height, the date and
// its plate, the speed control's centre, the small buttons' columns, the lantern's plaque, the strip's window, its pills and the panel key's
// seat) are derived once here from the concept's screen pixels (X10.concept) and the corner row's option (X10.concept.cornerRow.option, or
// ZIN_CORNER_OPTION for the owner's options page), so the data holds each place once
export const conceptOption = () => { const R = X10.concept?.cornerRow; return R ? (process.env.ZIN_CORNER_OPTION || R.option) : null; };
function applyConcept(X) {
  const C = X.concept;
  if (!C?.corner || !C.cornerRow) return;
  const CR = C.cornerRow, key = conceptOption(), R = CR.options[key];
  if (!R) throw new Error(`top bar concept: no corner row option ${key} (${Object.keys(CR.options).join(', ')})`);
  const cc = C.corner, s = cc.scale, L = X.data.layout, E = L.end, HS = cc.housing;
  if (R.x0 !== undefined) cc.x0 = R.x0;
  // the date housing's option (concept.dateRow; ZIN_DATE_OPTION for the options page): its x, width and well, the speed control's pitch,
  // and (ii) the lesser values' pitch
  const DR = C.dateRow, DO = DR && DR.options[process.env.ZIN_DATE_OPTION || DR.option];
  if (DR && !DO) throw new Error(`top bar concept: no date row option ${process.env.ZIN_DATE_OPTION} (${Object.keys(DR.options).join(', ')})`);
  if (DO) {
    Object.assign(cc.housing, { x: DO.x, w: DO.w, wellW: DO.wellW });
    X.data.layout.speed = { ...X.data.layout.speed, ...DO.speed };
    C.lesserPitch = DO.lesserPitch ?? null;
  }
  if (R.buttonPitch !== undefined) L.buttons.pitch = R.buttonPitch;
  // the date in the well's woad (inside its gilt ends, on its woad rows), the speed control centred on the plain field right of the well
  const TW = cc.screen - cc.x0, hx = HS.x - cc.x0;
  E.width = TW;
  X.layout.cornerHeight = cc.height;
  let f0, f1;
  if (HS.cartouche) {
    // the date cartouche (answer 224): the date inside the navy well's rounded ends (wellPad a side), on the well's middle
    const dx = hx + HS.inset + HS.wellPad, dw = HS.wellW - 2 * HS.wellPad, dh = HS.dateH, dy = HS.wellY + Math.round((HS.wellH - dh) / 2);
    E.date = { ...E.date, x: dx, y: dy, w: dw, h: dh };
    E.plate = { ...E.plate, x: hx + HS.inset, y: HS.wellY, scale: Math.round(HS.wellW / 206 * 1000) / 1000 };
    f0 = hx + HS.inset + HS.wellW; f1 = hx + HS.w - HS.inset;
  } else {
    const leftW = Math.round((HS.left[2] - HS.left[0]) * s), hh = Math.round((HS.left[3] - HS.left[1]) * s);
    const hy = cc.arm.top - hh + HS.overlap, wellY = hy + Math.round((HS.wellRows[0] - HS.left[1]) * s), wellH = Math.round((HS.wellRows[1] - HS.wellRows[0]) * s);
    const [wl, wr] = HS.wellCaps.map(c => Math.round(c * s)), dx = hx + leftW + wl, dw = HS.wellW - wl - wr;
    E.date = { ...E.date, x: dx, y: wellY, w: dw, h: wellH };
    E.plate = { ...E.plate, x: dx, y: wellY, scale: Math.round(dw / 206 * 1000) / 1000 };
    f0 = hx + leftW + HS.wellW; f1 = TW - Math.round((HS.end[2] - HS.end[0]) * s);
  }
  L.speed = { ...L.speed, plateCentre: Math.round((f0 + f1) / 2) };
  const names = E.buttons.columns.map(c => c.names[0]);
  E.buttons.columns = names.map((n, i) => ({ x: R.seats.x + i * R.seats.pitch - cc.screen, rows: [R.seats.y], names: [n] }));
  X.data.gd.gap = cc.screen - TW - X.data.gd.size[0] - C.lanternField[0];
  X.data.gd.y = C.lanternField[1];
  // the strip's window: from the leftmost of its contents (the age, a meter's sign, the first seat) to the ring, at the field's y; its
  // pills, the age plate and the panel key's seat counted from that window
  const signX = m => m[0] - CR.signGap - C.sign;
  const left = Math.min(R.age[0], ...R.meters.map(signX), R.seats.x) - 2, S = X.layout.strip, fy = CR.fieldY;
  S.field = [left - cc.x0, fy, C.lanternField[0] - left, cc.height - fy];
  S.sign = C.sign;
  S.concept = { meters: R.meters.map(([x, y, w]) => [x - left, y - fy, w]), age: [R.age[0] - left, R.age[1] - fy, R.age[2], R.age[3]], pillH: CR.pillH, rim: CR.rim, signGap: CR.signGap };
  S.panel = [R.seats.x + names.length * R.seats.pitch - left, R.seats.y - fy];
}
applyConcept(X10);
// The alert tier's geometry (X10.alertTier): the plank as cut from the lower tier at the tier's height, the carved end's width at that
// height, and where an alert's window lays its end (endOverlap px over the plank, as the bar's end lies over its tier)
export function alertTierGeometry(x10 = X10) {
  const AT = x10.alertTier, P = x10.pieces, T = x10.tiers;
  if (!AT) return null;
  // the tier's own pieces (AT.plank, AT.cap of AT.sheet: map chrome E's scroll) or the bar's lower tier and its carved end
  const plankBox = AT.plank ?? P.tier, capBox = AT.cap ?? P.tierEnd, overlap = AT.capOverlap ?? T.endOverlap;
  const plankW = Math.round(AT.height * (plankBox[2] - plankBox[0]) / (plankBox[3] - plankBox[1]));
  const capW = Math.round(AT.height * (capBox[2] - capBox[0]) / (capBox[3] - capBox[1]));
  return { plankW, capW, capX: AT.x + AT.tile - overlap, leftCapX: AT.x - capW + overlap, plankBox, capBox, plankSheet: AT.sheet ?? 'beam', capSheet: AT.sheet ?? P.tierEndSheet ?? 'beam' };
}
const shaOf = b => createHash('sha256').update(b).digest('hex');
const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
const merge = (a, b) => { if (!isObj(a) || !isObj(b)) return b; const o = { ...a }; for (const [k, v] of Object.entries(b)) o[k] = merge(a[k], v); return o; };
export const x10Data = base => merge(base, X10.data);

// Every box x10 lays on the bar, from the data alone (modules/ui_topbar_layout.mjs places the elements, drawX10 draws the label textures):
//   upper   the three groups of watched values, each { orient, X0, w, vals: [{ v, sign: [x, y], label: [x, y, w, h], text: [x, y, w] }] },
//           x local to the group (X0 is the group's x under its orientation: left, centre or right of the screen)
//   lesser  the five lesser values right to left of nothing: [{ key, sign, label, text }] with x from the screen's right edge (UPPER_RIGHT)
//   strip   the age strip's labels in its window over the corner's field: { m1, m2, age, m3: { sign, label, text } }
//   labels  every distinct label size [w, h]
export function x10Geometry(data, base) {
  const XL = X10.layout, U = XL.upper, PQ = XL.plaque, ORIENT = { left: 'UPPER_LEFT', centre: 'CENTER_UP', right: 'UPPER_RIGHT' };
  const upper = data.layout.values.groups.map((g, gi) => {
    let x = PQ.pad;
    const vals = g.map(v => {
      const sx = x, lx = sx + U.sign - U.overlap, tx = sx + U.sign + U.textPad, le = tx + v.figure + U.padRight;
      x = le + U.gap;
      return { v, sign: [sx, U.signY], label: [lx, U.label.y, le - lx, U.label.height], text: [tx, U.textY, v.figure] };
    });
    return { orient: ORIENT[U.anchors[gi]], w: x - U.gap + PQ.pad, vals };
  });
  // left from the housing, right before the finial row; the centre group placed so the two gaps beside it are equal at every screen width
  // (its x counts from the screen's centre, which moves half as fast as the right edge)
  const wOf = a => upper[U.anchors.indexOf(a)].w;
  for (const [gi, g] of upper.entries()) {
    const a = U.anchors[gi];
    g.X0 = a === 'left' ? U.left : a === 'right' ? -U.right - g.w : Math.round((U.left + wOf('left') - U.right - wOf('right') - g.w) / 2);
  }
  const LS = XL.lesser, widths = LS.keys.map(k => LS.sign + LS.textPad + LS.figures[k] + LS.padRight);
  // right-anchored before the corner (x10), or (b1: LS.anchor 'left') on the upper row straight after the last left-anchored group, so the
  // twelve values stand in one run from the housing (x from the screen's left)
  const leftOf = upper.filter((g, gi) => U.anchors[gi] === 'left').pop();
  let lx = LS.anchor === 'left' ? leftOf.X0 + leftOf.w + LS.after : -LS.right - widths.reduce((s, w) => s + w, 0) - LS.gap * (LS.keys.length - 1);
  const lesser = LS.keys.map((key, i) => {
    const sx = lx, l0 = sx + LS.sign - LS.overlap, tx = sx + LS.sign + LS.textPad, le = sx + widths[i];
    lx = le + LS.gap;
    return { key, sign: [sx, LS.label.y + Math.round((LS.label.height - LS.sign) / 2)], label: [l0, LS.label.y, le - l0, LS.label.height], text: [tx, LS.textY, LS.figures[key]] };
  });
  // concept mode (X10.concept; owner answer 208: "it has to be closer to the preview that was made for it"): the values and the lesser
  // values stand on the concept's own boxes (data/ui/topbar_concept_boxes.json, measured from concept b at 1600 x 900): each pill at its
  // outer box, its sign centred on the concept's sign, its figure centred in the pill's field; a pill grows (never shrinks) to hold its
  // widest real figure with the text slack of the layout lint (2 px a side)
  if (X10.concept) {
    const CB = conceptBoxes(), C = X10.concept, centre = b => [b[0] + b[2] / 2, b[1] + b[3] / 2];
    // one row, one pill height (the concept's own boxes differ by a pixel where its painter's hand did: the owner faulted inconsistent
    // sizes, so every pill of a row takes the row's top and height); a pill keeps the concept's x and width unless its widest figure
    // needs more (the figure and the lint's text slack inside the rim)
    const one = (cv, figure, signPx, face, row) => {
      const w = Math.max(row.w ?? cv.outer[2], figure + C.textSlack + 2 * row.rim[0]), label = [cv.outer[0], row.top, w, row.h];
      const [cx, cy] = centre(cv.sign), lh = C.lineHeight[face];
      const text = [label[0] + row.rim[0], label[1] + row.rim[1] + Math.round((row.h - 2 * row.rim[1] - lh) / 2), w - 2 * row.rim[0]];
      return { sign: [Math.round(cx - signPx / 2), Math.round(cy - signPx / 2)], label, text };
    };
    const vals = data.layout.values.groups.flat();
    if (vals.length !== CB.upper.values.length) throw new Error(`top bar concept: ${vals.length} values, the concept has ${CB.upper.values.length}`);
    upper.length = 0;
    upper.push({ orient: ORIENT.left, X0: 0, w: 0, vals: vals.map((v, i) => ({ v, ...one(CB.upper.values[i], v.figure, C.sign, U.face, C.valueRow) })) });
    if (LS.keys.length !== CB.upper.lesser.length) throw new Error(`top bar concept: ${LS.keys.length} lesser values, the concept has ${CB.upper.lesser.length}`);
    lesser.length = 0;
    // C.lesserPitch (date row ii): the five on that pitch from the first, each sign moved with its pill
    const lesserBox = (cv, i) => { if (!C.lesserPitch) return cv; const dx = CB.upper.lesser[0].outer[0] + i * C.lesserPitch - cv.outer[0]; return { ...cv, outer: [cv.outer[0] + dx, ...cv.outer.slice(1)], sign: [cv.sign[0] + dx, ...cv.sign.slice(1)] }; };
    LS.keys.forEach((key, i) => lesser.push({ key, ...one(lesserBox(CB.upper.lesser[i], i), LS.figures[key], C.lesserSign, LS.face, C.lesserRow) }));
  }
  const S = XL.strip, strip = {};
  for (const k of ['m1', 'm2', 'm3']) {
    const e = S[k], y = S.rows[e.row], l0 = e.x + S.label.from;
    strip[k] = { sign: [e.x, y + Math.round((S.label.height - S.sign) / 2)], label: [l0, y, e.w - l0 + e.x, S.label.height], text: [e.x + S.sign + (S.textPad ?? 2), y, e.w - S.sign - (S.textPad ?? 2) - S.padRight] };
  }
  // the age on its plate at the date plate's right end: corner coordinates in the data, counted here from the field (the strip's window)
  const [fx, fy] = S.field, A = S.age;
  strip.age = { sign: [A.sign[0] - fx, A.sign[1] - fy], label: [A.at[0] - fx, A.at[1] - fy, A.at[2], A.at[3]], text: [A.text[0] - fx, A.text[1] - fy, A.text[2]] };
  // concept mode (owner answer 208, applyConcept): each meter's pill at its option's box, its sign beside the pill's left end (signGap), the
  // text centred in the pill's rim; the age plate with the realm sign over its left end and the year after it
  if (S.concept) {
    const K = S.concept, th = S.textHeight, ty = (y, h) => y + K.rim[1] + Math.round((h - 2 * K.rim[1] - th) / 2);
    K.meters.forEach(([x, y, w], i) => {
      strip[`m${i + 1}`] = { sign: [x - K.signGap - S.sign, y + Math.round((K.pillH - S.sign) / 2)], label: [x, y, w, K.pillH], text: [x + K.rim[0], ty(y, K.pillH), w - 2 * K.rim[0]] };
    });
    const [ax, ay, aw, ah] = K.age, sx = ax + K.rim[0] + 1;
    strip.age = { sign: [sx, ay + Math.round((ah - S.sign) / 2)], label: [ax, ay, aw, ah], text: [sx + S.sign + 1, ty(ay, ah), aw - (sx + S.sign + 1 - ax) - K.rim[0]] };
  }
  const G = data.gd, gdLabel = G.label ? [[G.figure.w, G.figure.h]] : [];
  const labels = [...new Map([...upper.flatMap(g => g.vals.map(c => c.label)), ...lesser.map(c => c.label), ...Object.values(strip).map(c => c.label)]
    .map(l => [`${l[2]}x${l[3]}`, [l[2], l[3]]]).concat(gdLabel.map(([w, h]) => [`${w}x${h}`, [w, h]]))).values()];
  // the navy plates (answer 224, X10.pieces.navy): the year plate is navy with light text, as the concept draws it
  const navies = X10.pieces?.navy && S.concept ? [[strip.age.label[2], strip.age.label[3]]] : [];
  return { upper, lesser, strip, labels, navies };
}
export const labelSprite = (w, h) => `GFX_zin_tb_x10_label_${w}x${h}`;
export const navySprite = (w, h) => `GFX_zin_tb_x10_navy_${w}x${h}`;

const rgba = async s => { const { data, info } = await s.ensureAlpha().raw().toBuffer({ resolveWithObject: true }); return { data, w: info.width, h: info.height }; };
const img = p => sharp(p.data, { raw: { width: p.w, height: p.h, channels: 4 } });
// lay src over dst (straight alpha), clipped
function over(dst, src, x0, y0) {
  for (let y = 0; y < src.h; y++) for (let x = 0; x < src.w; x++) {
    const dx = x0 + x, dy = y0 + y;
    if (dx < 0 || dy < 0 || dx >= dst.w || dy >= dst.h) continue;
    const s = (y * src.w + x) * 4, d = (dy * dst.w + dx) * 4, a = src.data[s + 3] / 255;
    if (!a) continue;
    const da = dst.data[d + 3] / 255, oa = a + da * (1 - a);
    for (let c = 0; c < 3; c++) dst.data[d + c] = Math.round((src.data[s + c] * a + dst.data[d + c] * da * (1 - a)) / oa);
    dst.data[d + 3] = Math.round(oa * 255);
  }
}
const blank = (w, h) => ({ data: Buffer.alloc(w * h * 4), w, h });
// a piece mirrored left to right (b1 lays its beams' tiles alternately mirrored, so the grain meets itself at every join)
const mirror = p => { const out = Buffer.alloc(p.data.length); for (let y = 0; y < p.h; y++) for (let x = 0; x < p.w; x++) p.data.copy(out, (y * p.w + x) * 4, (y * p.w + (p.w - 1 - x)) * 4, (y * p.w + (p.w - x)) * 4); return { ...p, data: out }; };
// the left w columns of a piece
const crop = (p, w) => { const out = Buffer.alloc(w * p.h * 4); for (let y = 0; y < p.h; y++) p.data.copy(out, y * w * 4, y * p.w * 4, (y * p.w + w) * 4); return out; };
// a piece of a sheet: its box, the halo under `cut` cleared, resized to w x h
async function piece(bytes, [x0, y0, x1, y1], w, h, cut = 40) {
  const p = await rgba(sharp(bytes).extract({ left: x0, top: y0, width: x1 - x0, height: y1 - y0 }).resize(w, h, { fit: 'fill', kernel: 'lanczos3' }));
  for (let i = 3; i < p.data.length; i += 4) if (p.data[i] < cut) p.data[i] = 0;
  return p;
}
// the pennant at w x h: resized to the width, then its straight middle rows sliced out so its top and its point keep their shape
// a nine-slice of a sheet's piece to w x h: its corners scaled to the target's height (border [left, top, right, bottom] in sheet px), its
// edges and field stretched (the navy plate of answer 224 for the date well)
async function nine(bytes, box, border, w, h) {
  const full = await rgba(sharp(bytes).extract({ left: box[0], top: box[1], width: box[2] - box[0], height: box[3] - box[1] }));
  const [bl, bt, br, bb] = border, sc = v => Math.max(2, Math.round(v * h / full.h)), [dl, dt, dR, dB] = [sc(bl), sc(bt), sc(br), sc(bb)];
  const cols = [[0, bl], [bl, full.w - bl - br], [full.w - br, br]], rows = [[0, bt], [bt, full.h - bt - bb], [full.h - bb, bb]];
  const dc = [[0, dl], [dl, w - dl - dR], [w - dR, dR]], dr = [[0, dt], [dt, h - dt - dB], [h - dB, dB]], out = blank(w, h);
  for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) over(out, await rgba(sharp(full.data, { raw: { width: full.w, height: full.h, channels: 4 } }).extract({ left: cols[i][0], top: rows[j][0], width: cols[i][1], height: rows[j][1] }).resize(dc[i][1], dr[j][1], { fit: 'fill', kernel: 'lanczos3' })), dc[i][0], dr[j][0]);
  return out;
}
async function pennant(bytes, box, w, h) {
  const full = await piece(bytes, box, w, Math.round(w * (box[3] - box[1]) / (box[2] - box[0])));
  if (full.h <= h) return piece(bytes, box, w, h);
  const top = Math.floor(h * 0.4), bottom = h - top, out = blank(w, h);
  full.data.copy(out.data, 0, 0, top * w * 4);
  full.data.copy(out.data, top * w * 4, (full.h - bottom) * w * 4, full.h * w * 4);
  return out;
}

export async function drawX10({ staged, file, lines, gfx, sprites, data, dir }) {
  const sheets = Object.fromEntries(Object.entries(X10.sheets).map(([k, rel]) => [k, { rel, bytes: readFileSync(file(rel)) }]));
  for (const [k, s] of Object.entries(sheets)) {
    if (shaOf(s.bytes) !== X10.sheetSha256[k]) throw new Error(`top bar x10: ${s.rel} is not the accepted sheet`);
    if (!staged.files?.has(`art/source/${s.rel}`)) staged.add(`art/source/${s.rel}`, s.bytes);
  }
  const signsRel = data.sheets.emblems, signs = readFileSync(file(signsRel));
  // every earlier line, sprite and texture this step replaces goes first
  const replace = (name, bytes, frames, sources, ops) => {
    const out = `${dir}/${name}.dds`, sprite = `GFX_zin_tb_${name}`;
    for (let i = lines.length - 1; i >= 0; i--) if (lines[i].out === out) lines.splice(i, 1);
    for (let i = gfx.length - 1; i >= 0; i--) if (gfx[i].includes(`"${sprite}"`)) gfx.splice(i, 1);
    staged.files.delete(out);
    staged.add(out, bytes);
    if (!sprites.includes(sprite)) sprites.push(sprite);
    gfx.push(`\tspriteType = {\n\t\tname = "${sprite}"\n\t\ttexturefile = "${out}"${frames > 1 ? `\n\t\tnoOfFrames = ${frames}` : ''}\n\t}`);
    const srcs = sources.map(rel => `art/source/${rel}`);
    lines.push({ out, sources: srcs, source: srcs[0], sourceSha256: shaOf(readFileSync(file(sources[0]))), ops, sha256: shaOf(bytes) });
  };
  const P = X10.pieces, H = data.bar.height, W = data.bar.width;

  // the bar: the housing at the left, the beam repeated from its right edge to the full width
  // the housing's own sheet (P.housingSheet: b13's flag housing v3, answer 208) or the ends sheet
  const HK = P.housingSheet ?? 'ends', hs = X10.housing, housing = await piece(sheets[HK].bytes, P.housing, hs.width + (hs.cut?.width ?? 0), hs.height);
  // b13: plain columns of the housing's middle cut out after the resize (hs.cut: { at, width }), so the opening takes the flag's 41:26
  if (hs.cut) { const w0 = housing.w, out = Buffer.alloc(hs.width * hs.height * 4); for (let y = 0; y < hs.height; y++) { housing.data.copy(out, y * hs.width * 4, y * w0 * 4, (y * w0 + hs.cut.at) * 4); housing.data.copy(out, (y * hs.width + hs.cut.at) * 4, (y * w0 + hs.cut.at + hs.cut.width) * 4, (y + 1) * w0 * 4); } housing.data = out; housing.w = hs.width; }
  const beamW = Math.round(H * (P.beam[2] - P.beam[0]) / (P.beam[3] - P.beam[1])), beam = await piece(sheets.beam.bytes, P.beam, beamW, H);
  const bar = blank(W, H), channelOps = [];
  // the beams start under the housing's right side; when the housing is its own sprite over the bar (b13), from the screen's left edge, so
  // the bar's foot is solid under the housing's carved base too, which is set in from the edge (the map showed at x 0 to 3)
  let x = hs.sprite ? 0 : hs.width - 8, tiles = 0;
  const tierFrom = x;
  if (P.tier) {
    // b1: the upper tier across the whole width; the lower tier only under the window buttons, ending in its carved scroll just after the
    // last seat (the buttons are left-anchored at one pitch, so that end is at one x at every screen width)
    const T = X10.tiers, B = data.layout.buttons, n = B.groups.flat().length;
    const lastEnd = Math.round(B.x + (n - 1) * B.pitch + (B.groups.length - 1) * B.groupGap) + B.cell[0];
    const upW = Math.round(T.upper * (P.beam[2] - P.beam[0]) / (P.beam[3] - P.beam[1])), up = await piece(sheets.beam.bytes, P.beam, upW, T.upper);
    const loW = Math.round(T.lower * (P.tier[2] - P.tier[0]) / (P.tier[3] - P.tier[1])), lo = await piece(sheets.beam.bytes, P.tier, loW, T.lower);
    // b13 (T.solid): the beams are solid wood; the resize leaves their cut edge rows part-transparent, which showed the map in a line under the
    // bar's foot. Every pixel of the art (alpha 40 or more) is made opaque, its colour kept, so the foot meets the windows
    if (T.solid) for (const pc of [up, lo]) for (let a = 3; a < pc.data.length; a += 4) if (pc.data[a] >= 40) pc.data[a] = 255;
    const endW = Math.round(T.lower * (P.tierEnd[2] - P.tierEnd[0]) / (P.tierEnd[3] - P.tierEnd[1])), end = await piece(sheets[P.tierEndSheet ?? 'beam'].bytes, P.tierEnd, endW, T.lower);
    // b13 (T.run 'full', the owner's answer 132: no map between the bar and any window): the lower tier runs on behind the corner to the
    // bar's full width, so a window wider than the button row (Crown and Council, the side windows beside another) meets the bar's foot
    // all along its top; the corner, drawn over the bar, ends it in its own carving at every width. The carved end then stands as a boss
    // over the running tier after the last seat, where the tier used to end
    const buttonsEnd = lastEnd + T.padRight, tierTo = T.run === 'full' ? W : buttonsEnd;
    let lt = 0;
    const loM = mirror(lo), upM = mirror(up);
    for (let lx = x; lx < tierTo; lx += lo.w, lt++) { const t = lt % 2 ? loM : lo, w = Math.min(lo.w, tierTo - lx); over(bar, w === lo.w ? t : { ...t, w, data: crop(t, w) }, lx, T.upper); }
    over(bar, end, buttonsEnd - T.endOverlap, T.upper);
    for (x = 0; x < W; x += up.w) { over(bar, tiles % 2 ? upM : up, x, 0); tiles++; }
    // the concept's channels (owner answer 224, X10.concept.channels): the recessed bands that hold the values and the window buttons,
    // each its left cap, its plain middle stretched and its right end, laid over the tiers at the concept's span (at: x0, y0, x1, y1), every
    // part at the channel's height; generated pieces of their own sheet (docs/plans/interface_r3/lane_a/topbar_224_spec.md)
    for (const [name, c] of Object.entries(X10.concept?.channels ?? {})) {
      const [x0, y0, x1, y1] = c.at, ch = y1 - y0, wAt = b => Math.round(ch * (b[2] - b[0]) / (b[3] - b[1])), bytes = sheets[c.sheet].bytes;
      const lc = await piece(bytes, c.left, wAt(c.left), ch), rc = await piece(bytes, c.right, wAt(c.right), ch), mid = await piece(bytes, c.mid, x1 - x0 - lc.w - rc.w, ch);
      over(bar, mid, x0 + lc.w, y0); over(bar, lc, x0, y0); over(bar, rc, x1 - rc.w, y0);
      channelOps.push(`the ${name} channel: its left cap (crop ${c.left.join(',')}), middle (crop ${c.mid.join(',')}, stretched to ${mid.w}) and right end (crop ${c.right.join(',')}) of ${X10.sheets[c.sheet]}, at ${x0}, ${y0} to ${x1}, ${ch} px tall`);
    }
    // b13: the housing is deeper than the bar (its carved base hangs under the tiers), so it is its own sprite over the bar (hs.sprite)
    // the bar's foot is the window line (modules/ui_layout.mjs WINDOW_TOP, the two tiers' sum): its last row must be solid under the
    // whole lower tier, or the map shows in a line between the bar and every window under it (the owner's seam, 22 November 2026)
    if (T.upper + T.lower !== H) throw new Error(`top bar: the tiers (${T.upper} + ${T.lower}) are not the bar's ${H} px`);
    for (let fx = tierFrom; fx < tierTo; fx++) if (bar.data[((H - 1) * W + fx) * 4 + 3] !== 255) throw new Error(`top bar: the bar's foot (row ${H - 1}) is not solid at x ${fx}`);
    if (hs.sprite) replace('housing', ddsA8R8G8B8Mips(housing.data, hs.width, hs.height), 1, [X10.sheets[HK]], [`crop ${P.housing.join(',')}, resize ${hs.width + (hs.cut?.width ?? 0)} x ${hs.height} (lanczos3)${hs.cut ? `, the ${hs.cut.width} columns from ${hs.cut.at} cut out` : ''}, alpha under 40 cleared`, 'dds A8R8G8B8, no mipmaps']);
    else over(bar, housing, 0, 0);
    replace('bar', ddsA8R8G8B8Mips(bar.data, W, H), 1, [X10.sheets.ends, X10.sheets.beam, ...new Set(Object.values(X10.concept?.channels ?? {}).map(c => X10.sheets[c.sheet]))],
      [...channelOps, hs.sprite ? 'housing: its own sprite (housing.dds)' : `housing: crop ${P.housing.join(',')}, resize ${hs.width} x ${hs.height} (lanczos3), alpha under 40 cleared`, `upper tier: crop ${P.beam.join(',')}, resize ${upW} x ${T.upper}, laid ${tiles} times from x 0, every other tile mirrored`,
        `lower tier: crop ${P.tier.join(',')}, resize ${loW} x ${T.lower}, laid ${lt} times from x ${tierFrom} to ${tierTo} (every other tile mirrored, the last cut short), at y ${T.upper}`, `its end: crop ${P.tierEnd.join(',')} of ${X10.sheets[P.tierEndSheet ?? 'beam']}, resize ${endW} x ${T.lower}, at x ${buttonsEnd - T.endOverlap}${T.run === 'full' ? ' (a boss over the running tier)' : ''}`, 'dds A8R8G8B8, no mipmaps']);
    // the alert tier (X10.alertTier; map chrome option 2, the owner's answer 185): the plank tile and the carved end, at the tier's height
    if (X10.alertTier) {
      const AT = X10.alertTier, g = alertTierGeometry();
      const plank = await piece(sheets[g.plankSheet].bytes, g.plankBox, g.plankW, AT.height);
      if (T.solid) for (let a = 3; a < plank.data.length; a += 4) if (plank.data[a] >= 40) plank.data[a] = 255;
      const half = { data: crop(plank, AT.tile / 2), w: AT.tile / 2, h: AT.height }, tile = blank(AT.tile, AT.height);
      over(tile, half, 0, 0); over(tile, mirror(half), AT.tile / 2, 0);
      replace('alert_plank', ddsA8R8G8B8Mips(tile.data, AT.tile, AT.height), 1, [X10.sheets[g.plankSheet]],
        [`${AT.plank ? 'the scroll\'s strip' : 'lower tier'}: crop ${g.plankBox.join(',')}, resize ${g.plankW} x ${AT.height} (lanczos3), alpha 40 or more made opaque`, `its left ${AT.tile / 2} columns, then the same mirrored: one ${AT.tile} px tile whose ends meet themselves`, 'dds A8R8G8B8, no mipmaps']);
      const cap = await piece(sheets[g.capSheet].bytes, g.capBox, g.capW, AT.height);
      for (const [key, c, how] of [['alert_cap', cap, ''], ['alert_cap_left', mirror(cap), ', mirrored']])
        replace(key, ddsA8R8G8B8Mips(c.data, g.capW, AT.height), 1, [X10.sheets[g.capSheet]], [`${AT.cap ? 'the scroll\'s roller' : 'the tier\'s carved end'}: crop ${g.capBox.join(',')}, resize ${g.capW} x ${AT.height} (lanczos3), alpha under 40 cleared${how}`, 'dds A8R8G8B8, no mipmaps']);
    }
  } else {
  while (x < W) { over(bar, beam, x, 0); x += beam.w; tiles++; }
  over(bar, housing, 0, 0);
  replace('bar', ddsA8R8G8B8Mips(bar.data, W, H), 1, [X10.sheets.ends, X10.sheets.beam],
    [`housing: crop ${P.housing.join(',')}, resize ${hs.width} x ${hs.height} (lanczos3), alpha under 40 cleared`, `beam: crop ${P.beam.join(',')}, resize ${beamW} x ${H}, laid ${tiles} times from x ${hs.width - 8}`, 'dds A8R8G8B8, no mipmaps']);
  }

  // the flag: a masked flag at the engine's own 41:26 over the housing's opening (data.flag.opening, the flag's box); where the opening is
  // narrower than the flag (b13's v3 housing, 1.44:1), the flag covers it and the mask clears the columns outside it, so no flag is squashed
  const o = data.flag.opening, ho = X10.housing.opening, mask = Buffer.alloc(o.w * o.h * 4, 255);
  const [vx, vy, vw, vh] = ho ? [ho[0] - o.x, ho[1] - o.y, ho[2], ho[3]] : [0, 0, o.w, o.h];
  for (let y = 0; y < o.h; y++) for (let x = 0; x < o.w; x++) if (x < vx || x >= vx + vw || y < vy || y >= vy + vh) mask[(y * o.w + x) * 4 + 3] = 0;
  for (const [name, bytes] of [['flag_mask', mask], ['flag_overlay', Buffer.alloc(o.w * o.h * 4)]]) {
    const out = `${dir}/${name}.dds`;
    staged.files.delete(out);
    staged.add(out, ddsA8R8G8B8Mips(bytes, o.w, o.h));
    for (const l of lines) if (l.out === out) { l.sources = [`art/source/${X10.sheets[HK]}`]; l.source = l.sources[0]; l.sourceSha256 = shaOf(sheets[HK].bytes); l.ops = [`the flag's box, ${o.w} x ${o.h}: ${name === 'flag_mask' ? `white over the housing's opening (${vw} x ${vh} at ${vx}, ${vy}), clear outside it` : 'clear'}`, 'dds A8R8G8B8, no mipmaps']; l.sha256 = shaOf(staged.files.get(out)); }
  }

  // the corner
  // the corner from the concept (X10.concept.corner; owner answer 208): the corner sheet's own carving re-cut to the concept's corner, at one
  // scale (cc.scale, the sheet's corner at the bar's size): the arm's left end with its acanthus at the corner's left edge, the arm's plain
  // field laid on to the ring (every other tile mirrored, so the grain meets itself), the date housing on the arm at the concept's x (its left
  // scroll, a plain walnut field, its woad well cut in three to hold the longest date, its right end), and the lantern
  // ring (art/source/ui/topbar/b13_lantern_ring.png) where the concept hangs it. Only slicing, resizing and mirroring of generated art.
  if (X10.concept?.corner) {
    const cc = X10.concept.corner, s = cc.scale, W = cc.screen - cc.x0, H = cc.height, out = blank(W, H), ends = sheets[P.cornerSheet ?? 'ends'].bytes;
    const wOf = b => Math.round((b[2] - b[0]) * s), hOf = b => Math.round((b[3] - b[1]) * s), ops = [];
    const cutTo = async (box, w, h, bytes = ends) => piece(bytes, box, w, h);
    const lay = (p, x0, x1, y) => { for (let x = x0, i = 0; x < x1; x += p.w, i++) { const t = i % 2 ? mirror(p) : p, w = Math.min(p.w, x1 - x); over(out, w === p.w ? t : { ...t, w, data: crop(t, w) }, x, y); } };
    if (cc.panel) {
      // the corner panel (answer 224, piece 7 of b224_sheet_corner): its left acanthus, its plain middle stretched, and its right end, whose
      // open C-curve holds the lantern ring: placed so the C's inner left edge (anchor: sheet x, screen x) meets the ring's left edge
      const PN = cc.panel, ps = PN.scale, pb = sheets[PN.sheet].bytes, ph = Math.round((PN.left[3] - PN.left[1]) * ps), pw = b => Math.round((b[2] - b[0]) * ps);
      const pl = await piece(pb, PN.left, pw(PN.left), ph), pr = await piece(pb, PN.right, pw(PN.right), ph);
      const rx = PN.anchor[1] - cc.x0 - Math.round((PN.anchor[0] - PN.right[0]) * ps), pm = await piece(pb, PN.mid, rx - pl.w, ph);
      over(out, pm, pl.w, PN.top); over(out, pl, 0, PN.top); over(out, pr, rx, PN.top);
      ops.push(`the corner panel (${X10.sheets[PN.sheet]}): its left end (crop ${PN.left.join(',')}) at 0, ${PN.top}, its middle (crop ${PN.mid.join(',')}) stretched to ${pm.w}, its right end (crop ${PN.right.join(',')}) at ${rx}, at the scale ${ps}`);
      // the date cartouche (piece 6): its two acanthus ends and its plain recess stretched to the housing's width; over it the navy well
      // (the plates sheet's navy plate in nine) and a navy seat under each speed arrow (minus, plus), as the concept draws them
      const HS = cc.housing, CT = HS.cartouche, cb = sheets[CT.sheet].bytes, chh = HS.height, csc = chh / (CT.left[3] - CT.left[1]), cw = b => Math.round((b[2] - b[0]) * csc), hx = HS.x - cc.x0;
      const cL = await piece(cb, CT.left, cw(CT.left), chh), cR = await piece(cb, CT.right, cw(CT.right), chh), cM = await piece(cb, CT.mid, HS.w - cL.w - cR.w, chh);
      over(out, cM, hx + cL.w, 0); over(out, cL, hx, 0); over(out, cR, hx + HS.w - cR.w, 0);
      over(out, await nine(sheets[P.navySheet ?? P.labelSheet].bytes, P.navy, P.navyBorder, HS.wellW, HS.wellH), hx + HS.inset, HS.wellY);
      const SP = data.layout.speed, start = SP.plateCentre - (7 * SP.pitch + 2 * SP.gap) / 2, seat = await piece(sheets[P.seatSheets?.[0] ?? P.seatSheet ?? 'beam'].bytes, P.seats[0], HS.plate[0], HS.plate[1]);
      const plates = [start + SP.pitch / 2, start + 6 * SP.pitch + 2 * SP.gap + SP.pitch / 2].map(c => Math.round(c - HS.plate[0] / 2));
      for (const px of plates) over(out, seat, px, HS.plateY);
      ops.push(`the date cartouche (${X10.sheets[CT.sheet]}): its ends (crops ${CT.left.join(',')} and ${CT.right.join(',')}) and recess (crop ${CT.mid.join(',')}) to ${HS.w} x ${chh} at ${hx}, 0; the navy well (crop ${P.navy.join(',')} in nine) ${HS.wellW} x ${HS.wellH} at ${hx + HS.inset}, ${HS.wellY}; a navy seat (crop ${P.seats[0].join(',')}) ${HS.plate.join(' x ')} under each speed arrow at ${plates.join(' and ')}, ${HS.plateY}`);
    } else {
      // the arm
      const ah = hOf(cc.arm.left), armLeft = await cutTo(cc.arm.left, wOf(cc.arm.left), ah), armField = await cutTo(cc.arm.field, wOf(cc.arm.field), ah);
      lay(armField, armLeft.w, cc.arm.to - cc.x0, cc.arm.top);
      over(out, armLeft, 0, cc.arm.top);
      ops.push(`the arm: its left end (crop ${cc.arm.left.join(',')}) at 0, ${cc.arm.top}, its field (crop ${cc.arm.field.join(',')}) laid to x ${cc.arm.to - cc.x0}, every other tile mirrored, at the scale ${s}`);
      // the date housing on the arm: its left scroll (up to the well's gilt frame), a plain field to its carved right end (the arm's own
      // walnut, every other tile mirrored, under the housing's top rails and over its bottom border, each cut once from a clean run over and
      // under the well, so no frame or leaf repeats), and the woad well over the field cut in three (its gilt ends at the scale, its woad stretched) to hold the longest date;
      // the speed control stands on the plain field right of the well
      const HS = cc.housing, hh = hOf(HS.left), hx = HS.x - cc.x0, hy = cc.arm.top - hh + HS.overlap;
      const leftP = await cutTo(HS.left, wOf(HS.left), hh), endP = await cutTo(HS.end, wOf(HS.end), hh);
      const fieldTo = hx + HS.w - endP.w, fw = fieldTo - hx - leftP.w, railH = Math.round((HS.well[1] - HS.left[1]) * s), botY = Math.round((HS.well[3] - HS.left[1]) * s);
      const field = blank(fw, hh), rail = await cutTo(HS.rail, wOf(HS.rail), railH), border = await cutTo(HS.border, wOf(HS.border), hh - botY);
      for (let x = 0, i = 0; x < fw; x += armField.w, i++) over(field, i % 2 ? mirror(armField) : armField, x, -Math.round((armField.h - hh) / 2));
      over(field, rail, 0, 0); over(field, border, 0, botY);
      over(out, field, hx + leftP.w, hy);
      over(out, leftP, hx, hy);
      over(out, endP, fieldTo, hy);
      const WB = HS.well, wh = hOf(WB), [cl, cr] = HS.wellCaps, wl = Math.round(cl * s), wr = Math.round(cr * s), wy = hy + Math.round((WB[1] - HS.left[1]) * s);
      // the well: the navy plate (answer 224, X10.pieces.navy) where the kit has it, as the concept draws the date's well; else the sheet's woad
      if (P.navy) over(out, await nine(sheets[P.navySheet ?? P.labelSheet].bytes, P.navy, P.navyBorder, HS.wellW, wh), hx + leftP.w, wy);
      else {
        over(out, await cutTo([WB[0], WB[1], WB[0] + cl, WB[3]], wl, wh), hx + leftP.w, wy);
        over(out, await cutTo([WB[0] + cl, WB[1], WB[2] - cr, WB[3]], HS.wellW - wl - wr, wh), hx + leftP.w + wl, wy);
        over(out, await cutTo([WB[2] - cr, WB[1], WB[2], WB[3]], wr, wh), hx + leftP.w + HS.wellW - wr, wy);
      }
      ops.push(`the date housing at ${hx}, ${hy}: its scroll (crop ${HS.left.join(',')}), a field to ${fieldTo} (the arm's walnut, its rails crop ${HS.rail.join(',')}, its border crop ${HS.border.join(',')}), its end (crop ${HS.end.join(',')}), the well (crop ${WB.join(',')}, its ${cl} and ${cr} px gilt ends kept, its woad stretched to ${HS.wellW} px) at ${hx + leftP.w}, ${wy}`);
    }
    // the lantern ring
    if (!staged.files?.has(`art/source/${cc.ring.sheet}`)) staged.add(`art/source/${cc.ring.sheet}`, readFileSync(file(cc.ring.sheet)));
    const RG = cc.ring, ringBytes = readFileSync(file(RG.sheet)), rw = Math.round(RG.h * (RG.box[2] - RG.box[0]) / (RG.box[3] - RG.box[1]));
    over(out, await cutTo(RG.box, rw, RG.h, ringBytes), RG.at[0] - cc.x0, RG.at[1]);
    ops.push(`the lantern ring: crop ${RG.box.join(',')} of art/source/${RG.sheet}, resized to ${rw} x ${RG.h}, at ${RG.at[0] - cc.x0}, ${RG.at[1]}`);
    if (P.navy) ops.push(`the date well: the navy plate (crop ${P.navy.join(',')} of ${X10.sheets[P.navySheet ?? P.labelSheet]}) cut in nine at ${P.navyBorder.join(',')} px, to ${cc.housing.wellW} px wide`);
    replace('bar_end', ddsA8R8G8B8Mips(out.data, W, H), 1, [X10.sheets[P.cornerSheet ?? 'ends'], RG.sheet, ...(P.navy ? [X10.sheets[P.navySheet ?? P.labelSheet]] : [])], [...ops, 'alpha under 40 cleared', 'dds A8R8G8B8, no mipmaps']);
  } else {
  const cs = X10.corner, cornerSheet = X10.sheets[P.cornerSheet ?? 'ends'], corner = await piece(sheets[P.cornerSheet ?? 'ends'].bytes, P.corner, cs.width, cs.height);
  // b13: the date well lengthened (cs.widen: { rows, at, width }): in those rows (the upper arm, clear to its left) everything left of column
  // `at` moves `width` px left and the plain well column `at` is repeated into the gap
  const WD = cs.widen;
  if (WD) for (let y = WD.rows[0]; y < WD.rows[1]; y++) { const b = y * cs.width * 4; corner.data.copy(corner.data, b, b + WD.width * 4, b + WD.at * 4); for (let x = WD.at - WD.width; x < WD.at; x++) corner.data.copy(corner.data, b + x * 4, b + WD.at * 4, b + WD.at * 4 + 4); }
  replace('bar_end', ddsA8R8G8B8Mips(corner.data, cs.width, cs.height), 1, [cornerSheet], [`crop ${P.corner.join(',')}, resize ${cs.width} x ${cs.height} (lanczos3), alpha under 40 cleared`, ...(WD ? [`rows ${WD.rows[0]} to ${WD.rows[1] - 1}: the columns left of ${WD.at} moved ${WD.width} px left, column ${WD.at} repeated into the gap`] : []), 'dds A8R8G8B8, no mipmaps']);
  }

  // the pale labels: the sheet's label cut in nine (its corners kept whole at the label's height, its edges and field stretched), one
  // texture per size the layout uses (x10Geometry labels)
  const LK = P.labelSheet ?? 'label';
  if (P.label && sheets[LK]) {
    // a label kit: its crop of the sheet and its border, one width all round (x10) or [left, top, right, bottom] (b1: the left border is
    // the label's sign well, kept square). b1 also cuts a plain label (P.labelPlain: the same label after its well) for the small labels
    // of the corner (height up to P.labelPlainUpTo), whose signs stand outside them
    const kit = async (box, border, key = LK) => {
      const full = await rgba(sharp(sheets[key].bytes).extract({ left: box[0], top: box[1], width: box[2] - box[0], height: box[3] - box[1] }));
      const [bl, bt, br, bb] = Array.isArray(border) ? border : [border, border, border, border];
      const cut = (x, y, w, h) => sharp(full.data, { raw: { width: full.w, height: full.h, channels: 4 } }).extract({ left: x, top: y, width: w, height: h });
      return { box, full, bl, bt, br, bb, cut, cols: [[0, bl], [bl, full.w - bl - br], [full.w - br, br]], rows: [[0, bt], [bt, full.h - bt - bb], [full.h - bb, bb]] };
    };
    const main = await kit(P.label, P.labelBorder), plain = P.labelPlain ? await kit(P.labelPlain, P.labelPlainBorder) : null, navy = P.navy ? await kit(P.navy, P.navyBorder, P.navySheet ?? LK) : null;
    const G = x10Geometry(data, data);
    for (const [w, h, kind] of [...G.labels, ...G.navies.map(([w, h]) => [w, h, 'navy'])]) {
      const K = kind === 'navy' ? navy : plain && h <= P.labelPlainUpTo ? plain : main, { full, bl, bt, br, bb, cut, cols, rows } = K, b = bt;
      const sc = v => Math.max(2, Math.round(v * h / full.h)), [dl, dt, dR, dB] = [sc(bl), sc(bt), sc(br), sc(bb)], d = dt;
      const dc = [[0, dl], [dl, w - dl - dR], [w - dR, dR]], dr = [[0, dt], [dt, h - dt - dB], [h - dB, dB]], out = blank(w, h);
      for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) {
        const part = await rgba(cut(cols[i][0], rows[j][0], cols[i][1], rows[j][1]).resize(dc[i][1], dr[j][1], { fit: 'fill', kernel: 'lanczos3' }));
        over(out, part, dc[i][0], dr[j][0]);
      }
      for (let i = 3; i < out.data.length; i += 4) if (out.data[i] < 40) out.data[i] = 0;
      const name = `x10_${kind === 'navy' ? 'navy' : 'label'}_${w}x${h}`;
      replace(name, ddsA8R8G8B8Mips(out.data, w, h), 1, [X10.sheets[kind === 'navy' ? P.navySheet ?? LK : LK]], [`the label: crop ${K.box.join(',')}, cut in nine at ${b} px, corners resized to ${d} px, edges and field stretched to ${w} x ${h} (lanczos3), alpha under 40 cleared`, 'dds A8R8G8B8, no mipmaps']);
    }
  }

  // the finial buttons: the woad pennant at the finial cell, at rest and lit, with the sheet's sign for each centred on its field
  const FB = data.layout.end.buttons;
  if (P.finialSigns && FB.size) {
    const [FW, FH] = FB.size, FE = Math.round(FW * 0.7);
    // b1: the small seats may come from another sheet than the beams (P.smallSeatSheet)
    // a state's seat may be its own file (answer 232: one piece per request): P.smallSeatSheets [at rest, lit]
    const SSk = i => P.smallSeatSheets?.[i] ?? P.smallSeatSheet ?? 'beam', SS = sheets[SSk(0)].bytes, SSlit = sheets[SSk(1)].bytes;
    const frest = P.smallSeats ? await piece(SS, P.smallSeats[0], FW, FH) : await pennant(sheets.beam.bytes, P.pennants[0], FW, FH);
    const flit = P.smallSeats ? await piece(SSlit, P.smallSeats[1], FW, FH) : await pennant(sheets.beam.bytes, P.pennants[1], FW, FH);
    for (const [key, box] of Object.entries(P.finialSigns)) {
      const raw = await sharp(sheets[P.finialSheet ?? 'label'].bytes).extract({ left: box[0], top: box[1], width: box[2] - box[0], height: box[3] - box[1] }).png().toBuffer();
      const sign = await rgba(sharp(raw).trim({ threshold: 1 }).resize(FE, FE, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 }, kernel: 'lanczos3' }));
      for (let i = 3; i < sign.data.length; i += 4) if (sign.data[i] < 40) sign.data[i] = 0;
      const strip = blank(FW * 2, FH);
      for (const [k, ground] of [frest, flit].entries()) {
        const f = { data: Buffer.from(ground.data), w: FW, h: FH };
        over(f, sign, Math.round((FW - FE) / 2), Math.round((FH - FE) / 2) - (P.smallSeats ? 0 : 3));
        for (let y = 0; y < FH; y++) f.data.copy(strip.data, (y * FW * 2 + k * FW) * 4, y * FW * 4, (y + 1) * FW * 4);
      }
      replace(key, ddsA8R8G8B8Mips(strip.data, FW * 2, FH), 2, [...new Set([X10.sheets[SSk(0)], X10.sheets[SSk(1)]]), X10.sheets[P.finialSheet ?? 'label']],
        [P.smallSeats ? `seat ${FW} x ${FH} (crop ${P.smallSeats[0].join(',')} at rest, ${P.smallSeats[1].join(',')} lit, resized)` : `pennant ${FW} x ${FH} (crop ${P.pennants[0].join(',')} at rest, ${P.pennants[1].join(',')} lit)`, `the sign: crop ${box.join(',')} of ${X10.sheets[P.finialSheet ?? 'label']}, trim, fit ${FE} x ${FE} (contain, lanczos3), alpha under 40 cleared, centred`, 'dds A8R8G8B8, 2 frames, no mipmaps']);
    }
    // the same seat with no sign (GFX_zin_tb_finial_seat), for a corner button whose sign the strip draws itself: the realm's panel key
    // (modules/ui.mjs), seated like the five beside it (owner answer 181: the bare key stood out among the seated buttons)
    if (P.smallSeats) {
      const strip = blank(FW * 2, FH);
      for (const [k, ground] of [frest, flit].entries()) for (let y = 0; y < FH; y++) ground.data.copy(strip.data, (y * FW * 2 + k * FW) * 4, y * FW * 4, (y + 1) * FW * 4);
      replace('finial_seat', ddsA8R8G8B8Mips(strip.data, FW * 2, FH), 2, [...new Set([X10.sheets[SSk(0)], X10.sheets[SSk(1)]])],
        [`seat ${FW} x ${FH} (crop ${P.smallSeats[0].join(',')} at rest, ${P.smallSeats[1].join(',')} lit, resized), no sign`, 'dds A8R8G8B8, 2 frames, no mipmaps']);
    }
  }

  // the window buttons: the pennant at rest and lit, the window's sign centred on its field
  const [CW, CH] = data.layout.buttons.cell, E = data.layout.buttons.emblem;
  // b1: square woad seats (P.seats, at rest and lit) in place of x10's pennants, the sign centred in the well
  const SKk = i => P.seatSheets?.[i] ?? P.seatSheet ?? 'beam', SK = sheets[SKk(0)].bytes, SKlit = sheets[SKk(1)].bytes;
  const rest = P.seats ? await piece(SK, P.seats[0], CW, CH) : await pennant(sheets.beam.bytes, P.pennants[0], CW, CH);
  const lit = P.seats ? await piece(SKlit, P.seats[1], CW, CH) : await pennant(sheets.beam.bytes, P.pennants[1], CW, CH), lift = P.seats ? 0 : 3;
  for (const s of X10.signs) {
    const cutSign = await sharp(signs).extract({ left: s.box[0], top: s.box[1], width: s.box[2] - s.box[0], height: s.box[3] - s.box[1] }).png().toBuffer();
    const sign = await rgba(sharp(cutSign).trim({ threshold: 1 }).resize(E, E, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 }, kernel: 'lanczos3' }));
    const strip = blank(CW * 2, CH);
    for (const [k, ground] of [rest, lit].entries()) {
      const f = { data: Buffer.from(ground.data), w: CW, h: CH };
      over(f, sign, Math.round((CW - E) / 2), Math.round((CH - E) / 2) - lift);
      for (let y = 0; y < CH; y++) f.data.copy(strip.data, (y * CW * 2 + k * CW) * 4, y * CW * 4, (y + 1) * CW * 4);
    }
    replace(s.key, ddsA8R8G8B8Mips(strip.data, CW * 2, CH), 2, [...new Set([X10.sheets[SKk(0)], X10.sheets[SKk(1)]]), signsRel],
      [P.seats ? `seat ${CW} x ${CH} (crop ${P.seats[0].join(',')} at rest, ${P.seats[1].join(',')} lit, resized)` : `pennant ${CW} x ${CH} (crop ${P.pennants[0].join(',')} at rest, ${P.pennants[1].join(',')} lit; resized to ${CW} wide, the middle rows sliced to ${CH})`, `the sign: crop ${s.box.join(',')} of ${signsRel}, trim, fit ${E} x ${E} (contain, lanczos3), centred`, 'dds A8R8G8B8, 2 frames, no mipmaps']);
  }

  // the value signs lifted (layout.signLift): each built sign texture (A8R8G8B8, BGRA after the 128 byte header) read back, every colour
  // channel raised by the gamma and the gain, alpha kept, and written again under its own name with its frames
  const SL = X10.layout.signLift;
  if (SL) {
    const lift = c => Math.min(255, Math.round(255 * Math.pow(c / 255, SL.gamma) * SL.gain));
    // the upper row's signs from the values, the lesser values' (which x10 takes from the K156 data) by name
    const all = [...new Set([...data.layout.values.groups.flat().map(v => v.sprite), ...(X10.liftSprites ?? [])])].filter(Boolean);
    for (const v of all) {
      const name = v.replace(/^GFX_zin_tb_/, ''), out = `${dir}/${name}.dds`, bytes = staged.files?.get(out);
      if (!bytes || bytes.readUInt32LE(92) !== 0x00ff0000) continue;
      const w = bytes.readUInt32LE(16), h = bytes.readUInt32LE(12), px = Buffer.alloc(w * h * 4);
      for (let i = 0; i < w * h; i++) { const s = 128 + i * 4; px[i * 4] = lift(bytes[s + 2]); px[i * 4 + 1] = lift(bytes[s + 1]); px[i * 4 + 2] = lift(bytes[s]); px[i * 4 + 3] = bytes[s + 3]; }
      const entry = gfx.find(g => g.includes(`"${v}"`)) ?? '', frames = Number(/noOfFrames\s*=\s*(\d+)/.exec(entry)?.[1] ?? 1);
      const line = lines.find(l => l.out === out), srcs = (line?.sources ?? []).map(s => s.replace(/^art\/source\//, ''));
      replace(name, ddsA8R8G8B8Mips(px, w, h), frames, srcs.length ? srcs : [X10.sheets.label], [...(line?.ops ?? []), `x10: every colour channel lifted (gamma ${SL.gamma}, gain ${SL.gain}), alpha kept`]);
    }
  }

  // the plaque the lantern no longer stands on, and the dividers the plaques replace: clear
  const G = data.gd;
  replace('gd_plaque', ddsA8R8G8B8Mips(Buffer.alloc(G.size[0] * 3 * G.size[1] * 4), G.size[0] * 3, G.size[1]), 3, [X10.sheets.ends], [`clear, ${G.size[0]} x ${G.size[1]}, 3 frames: the lantern stands in the corner's niche`]);
  replace('divider', ddsA8R8G8B8Mips(Buffer.alloc(4 * 4 * 4), 4, 4), 1, [X10.sheets.ends], ['clear 4 x 4: the value groups stand on plaques']);
}
