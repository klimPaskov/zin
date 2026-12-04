// The icon style gate (the lead's order of 23 November 2026, after the event drift of answer 221): each icon family's production
// batches are held to the look of its first-ten sheet, which the owner approved in answer 179. Every item of the approved sheet is
// measured on its opaque pixels; the bounds (docs/plans/assets_bulk/icon_style/bounds.json, written by
// tools/content/assets_bulk/icon_style_calibrate.mjs) are the first ten's range widened by WIDEN of its span on each side, and a
// sheet's mean must stay within the first ten's mean plus or minus SHEET_SD standard deviations. A batch that drifts brighter,
// greyer, glossier or sparser than its first ten fails, upper bound as well as lower.
//
// Measures, on the item's large cut (src/<key>.png, alpha where the item stands on a key; opaque pictures count every pixel):
//   lum         mean luminance (Rec. 709) of the opaque pixels, 0 to 255
//   colourful   colourfulness (Hasler and Suesstrunk 2003)
//   sat         mean HSV saturation, 0 to 1
//   sheen       share of near-white opaque pixels (luminance over 225)
//   dark        share of near-black opaque pixels (luminance under 40): the painted outline and shadow
//   fill        share of the canvas the item covers
// Code here only measures pixels (CLAUDE.md: code may only slice, resize and convert generated images).
import sharp from 'sharp';

export const MEASURES = ['lum', 'colourful', 'sat', 'sheen', 'dark', 'fill'];
// Judged (23 November 2026, the first production round: 40 of 42 decision sheets failed on single items while reading in style): the
// outline and size measures follow each object's own colour and shape, not the style, so they are measured and reported but judge
// nothing; the item bounds are the first ten's range widened by half its span; the sheet's mean brightness, colour, saturation and
// sheen must stay within SHEET_SD standard deviations of the first ten (decision-37, drab grey-brown, and state-modifier-03 fail).
export const WIDEN = 0.5, SHEET_SD = 1.5;
export const JUDGED = ['lum', 'colourful', 'sat', 'sheen'];

export async function itemStyle(input) {
  const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const n = info.width * info.height;
  let k = 0, sy = 0, srg = 0, syb = 0, srg2 = 0, syb2 = 0, ss = 0, bright = 0, dark = 0;
  for (let i = 0; i < n; i++) {
    if (data[i * 4 + 3] < 128) continue;
    k++;
    const r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2];
    const y = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    sy += y; if (y > 225) bright++; if (y < 40) dark++;
    const rg = r - g, yb = 0.5 * (r + g) - b;
    srg += rg; syb += yb; srg2 += rg * rg; syb2 += yb * yb;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
    ss += mx > 0 ? (mx - mn) / mx : 0;
  }
  if (!k) return { lum: 0, colourful: 0, sat: 0, sheen: 0, dark: 0, fill: 0 };
  const mrg = srg / k, myb = syb / k;
  const colourful = Math.sqrt(Math.max(0, srg2 / k - mrg * mrg) + Math.max(0, syb2 / k - myb * myb)) + 0.3 * Math.sqrt(mrg * mrg + myb * myb);
  return { lum: sy / k, colourful, sat: ss / k, sheen: bright / k, dark: dark / k, fill: k / n };
}

// Bounds from the approved items' measures: [{ lum, ... }].
export function boundsFrom(items) {
  const out = { items: items.length };
  for (const m of MEASURES) {
    const v = items.map(x => x[m]), lo = Math.min(...v), hi = Math.max(...v), span = hi - lo;
    const mean = v.reduce((s, x) => s + x, 0) / v.length, sd = Math.sqrt(v.reduce((s, x) => s + (x - mean) ** 2, 0) / v.length);
    out[m] = { lo: Math.max(0, lo - WIDEN * span), hi: hi + WIDEN * span, mean, sd };
  }
  return out;
}

const NAMES = { lum: 'brightness', colourful: 'colourfulness', sat: 'saturation', sheen: 'near-white sheen', dark: 'dark outline and shadow', fill: 'size on the canvas' };
const fmt = (m, v) => (['sat', 'sheen', 'dark', 'fill'].includes(m) ? v.toFixed(2) : Math.round(v).toString());

// The gate's fails for one sheet of measured items ([{ key, ...measures }]) against its family's bounds.
export function judgeIcons(items, bounds) {
  const fails = [];
  for (const it of items) for (const m of JUDGED) {
    const b = bounds[m];
    if (it[m] < b.lo) fails.push(`${it.key}: style: ${NAMES[m]} ${fmt(m, it[m])} is under the first ten's ${fmt(m, b.lo)}`);
    else if (it[m] > b.hi) fails.push(`${it.key}: style: ${NAMES[m]} ${fmt(m, it[m])} is over the first ten's ${fmt(m, b.hi)}`);
  }
  if (items.length > 1) for (const m of JUDGED) {
    const b = bounds[m], mean = items.reduce((s, x) => s + x[m], 0) / items.length, room = SHEET_SD * Math.max(b.sd, 1e-6);
    if (Math.abs(mean - b.mean) > room) fails.push(`style: the sheet's mean ${NAMES[m]} ${fmt(m, mean)} has drifted from the first ten's ${fmt(m, b.mean)} (by more than ${SHEET_SD} standard deviations)`);
  }
  return fails;
}
