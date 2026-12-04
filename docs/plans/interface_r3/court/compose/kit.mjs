// Scratch kit for court-window compositions: stand-in materials cut from the approved event composition C (notes folder) and ZIN captures.
import { readFileSync } from 'node:fs';
import { sharp, draw, measure, font } from './bmfont.mjs';
export const MOD = 'C:/Users/klimp/OneDrive/Documents/Paradox Interactive/Hearts of Iron IV/mod/zin';
export const NOTES = 'C:/Users/klimp/AppData/Local/Claude-Data/claude_pzs8sxrjxfjjc/side-session-notes/local_13fb8c0c-5dba-4941-aa5d-046e6bc3bfe6';
export const CAP = `${MOD}/docs/plans/zin-lead/captures/ab8501726`;
export const EVC = `${NOTES}/k156_event_window_C_1600.png`;
const { decodeRgba } = await import(`file:///${MOD}/tools/content/lib/image_codec.mjs`);
export const crop = (src, l, t, w, h) => sharp(src).extract({ left: l, top: t, width: w, height: h }).png().toBuffer();
export const fit = (buf, w, h) => sharp(buf).resize(Math.max(1, w), Math.max(1, h), { fit: 'fill', kernel: 'lanczos3' }).png().toBuffer();
// Nine-slice: rect of src, borders [l,t,r,b], stretched to W x H; the centre from `centre` rect when given.
export async function nine(src, [x, y, w, h], [bl, bt, br, bb], W, H, centre) {
  const parts = [];
  const put = async (sx, sy, sw, sh, dx, dy, dw, dh) => { if (sw > 0 && sh > 0 && dw > 0 && dh > 0) parts.push({ input: await fit(await crop(src, sx, sy, sw, sh), dw, dh), left: dx, top: dy }); };
  const cw = w - bl - br, ch = h - bt - bb, CW = W - bl - br, CH = H - bt - bb;
  if (centre) await put(...centre, bl, bt, CW, CH); else await put(x + bl, y + bt, cw, ch, bl, bt, CW, CH);
  await put(x + bl, y, cw, bt, bl, 0, CW, bt); await put(x + bl, y + h - bb, cw, bb, bl, H - bb, CW, bb);
  await put(x, y + bt, bl, ch, 0, bt, bl, CH); await put(x + w - br, y + bt, br, ch, W - br, bt, br, CH);
  await put(x, y, bl, bt, 0, 0, bl, bt); await put(x + w - br, y, br, bt, W - br, 0, br, bt);
  await put(x, y + h - bb, bl, bb, 0, H - bb, bl, bb); await put(x + w - br, y + h - bb, br, bb, W - br, H - bb, br, bb);
  return sharp({ create: { width: W, height: H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).composite(parts).png().toBuffer();
}
// Tiles a source rect over W x H.
export async function tile(src, [x, y, w, h], W, H) {
  const t = await crop(src, x, y, w, h), parts = [];
  for (let yy = 0; yy < H; yy += h) for (let xx = 0; xx < W; xx += w) parts.push({ input: await sharp(t).extract({ left: 0, top: 0, width: Math.min(w, W - xx), height: Math.min(h, H - yy) }).png().toBuffer(), left: xx, top: yy });
  return sharp({ create: { width: W, height: H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).composite(parts).png().toBuffer();
}
// Stand-in materials (rects in the event C composition at 1600 x 900).
export const M = {
  walnut: [445, 141, 85, 34],
  titlePlate: { rect: [538, 136, 524, 44], border: [64, 8, 64, 8], centre: [612, 140, 56, 36] },
  tablet: { rect: [811, 339, 408, 33], border: [22, 6, 22, 6], centre: [832, 345, 80, 21] },
  tabletAmber: { rect: [811, 377, 408, 34], border: [22, 6, 22, 6], centre: [832, 383, 80, 21] },
  tabletCrimson: { rect: [811, 418, 408, 35], border: [22, 6, 22, 6], centre: [832, 424, 70, 22] },
  vellum: { rect: [807, 191, 412, 132], border: [14, 12, 22, 12], centre: null },
  recess: { rect: [380, 186, 420, 348], border: [12, 12, 12, 12] },
  carved: [814, 498, 400, 34],
};
export async function vellumFill(W, H) { return fit(await crop(`${CAP}/d16.png`, 20, 640, 500, 230), W, H); }
export async function vellum(W, H) {
  // Left half of the approved vellum's edge (its right edge carries the scrollbar), mirrored for the right; the fill is blank vellum.
  const parts = [{ input: await vellumFill(W - 16, H - 16), left: 8, top: 8 }];
  const flop = async b => sharp(b).flop().png().toBuffer();
  const tl = await crop(EVC, 807, 191, 22, 18), bl = await crop(EVC, 807, 305, 22, 18);
  const top = await fit(await crop(EVC, 830, 191, 2, 7), W - 44, 7), bot = await fit(await crop(EVC, 830, 316, 2, 7), W - 44, 7);
  const left = await fit(await crop(EVC, 807, 212, 8, 2), 8, H - 36);
  parts.push({ input: top, left: 22, top: 0 }, { input: bot, left: 22, top: H - 7 }, { input: left, left: 0, top: 18 }, { input: await flop(left), left: W - 8, top: 18 });
  parts.push({ input: tl, left: 0, top: 0 }, { input: bl, left: 0, top: H - 18 }, { input: await flop(tl), left: W - 22, top: 0 }, { input: await flop(bl), left: W - 22, top: H - 18 });
  return sharp({ create: { width: W, height: H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).composite(parts).png().toBuffer();
}
export const circle = async (buf, d) => sharp(await fit(buf, d, d)).composite([{ input: Buffer.from(`<svg width="${d}" height="${d}"><circle cx="${d/2}" cy="${d/2}" r="${d/2-1}" fill="#fff"/></svg>`), blend: 'dest-in' }]).png().toBuffer();
export const plate = (m, W, H) => nine(EVC, m.rect, m.border, W, H, m.centre);
export async function frame(W, H) {
  const parts = [];
  parts.push({ input: await tile(EVC, M.walnut, W, H), left: 0, top: 0 });
  parts.push({ input: await fit(await crop(EVC, 440, 133, 90, 56), W - 140, 56), left: 70, top: 0 });
  parts.push({ input: await fit(await crop(EVC, 445, 535, 320, 18), W - 140, 18), left: 70, top: H - 18 });
  parts.push({ input: await fit(await crop(EVC, 361, 205, 20, 260), 20, H - 140), left: 0, top: 70 });
  parts.push({ input: await fit(await crop(EVC, 1218, 205, 20, 260), 20, H - 140), left: W - 20, top: 70 });
  parts.push({ input: await crop(EVC, 361, 133, 70, 70), left: 0, top: 0 });
  parts.push({ input: await crop(EVC, 1168, 133, 70, 70), left: W - 70, top: 0 });
  parts.push({ input: await crop(EVC, 361, 484, 70, 70), left: 0, top: H - 70 });
  parts.push({ input: await crop(EVC, 1168, 484, 70, 70), left: W - 70, top: H - 70 });
  return sharp({ create: { width: W, height: H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).composite(parts).png().toBuffer();
}
export async function ideaDds(name) {
  const bytes = readFileSync(`${MOD}/gfx/interface/ideas/zin/${name}.dds`);
  const r = await decodeRgba(bytes, 'dds');
  return sharp(r.data, { raw: { width: r.width, height: r.height, channels: 4 } }).png().toBuffer();
}
export async function ddsPng(rel) { const r = await decodeRgba(readFileSync(`${MOD}/${rel}`), rel.split('.').pop()); return sharp(r.data, { raw: { width: r.width, height: r.height, channels: 4 } }).png().toBuffer(); }
// WCAG contrast
const lin = c => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
export const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
export const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
// Text renderer over a raw image that also measures: the ground is the median of the box before drawing, its luminance deviation is reported.
export function textOn(img, log, label, face, text, x, y, rgb, opt = {}) {
  const f = font(face), w = opt.w || measure(face, text);
  const x0 = opt.align === 'center' ? x + Math.round((opt.w - measure(face, text)) / 2) : opt.align === 'right' ? x + opt.w - measure(face, text) : x;
  const tw = measure(face, text), ys = [], L = [];
  for (let yy = y + 2; yy < y + f.lh - 2; yy++) for (let xx = x0; xx < x0 + tw; xx += 2) { const i = (yy * img.width + xx) * 4; const px = [img.data[i], img.data[i + 1], img.data[i + 2]]; ys.push(px); L.push(lum(px)); }
  const med = k => ys.map(p => p[k]).sort((a, b) => a - b)[ys.length >> 1];
  const ground = [med(0), med(1), med(2)];
  const mean = L.reduce((a, b) => a + b, 0) / L.length, dev = Math.sqrt(L.reduce((a, b) => a + (b - mean) ** 2, 0) / L.length);
  draw(img, face, text, x, y, rgb, opt);
  log.push({ label, face, lh: f.lh, cap: f.chars.get(72).h - 4, text: rgb, ground, ratio: +ratio(rgb, ground).toFixed(1), dev: +dev.toFixed(3) });
}
export async function wrap(face, text, width) {
  const { measure } = await import('./bmfont.mjs');
  const out = []; let line = '';
  for (const w of text.split(' ')) { const t = line ? `${line} ${w}` : w; if (measure(face, t) > width && line) { out.push(line); line = w; } else line = t; }
  if (line) out.push(line); return out;
}
export const scrollbar = async H => { const top = await crop(EVC, 1198, 194, 18, 30), mid = await fit(await crop(EVC, 1198, 226, 18, 10), 18, H - 60), bot = await crop(EVC, 1198, 296, 18, 30); return sharp({ create: { width: 18, height: H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).composite([{ input: mid, left: 0, top: 30 }, { input: top, left: 0, top: 0 }, { input: bot, left: 0, top: H - 30 }]).png().toBuffer(); };
