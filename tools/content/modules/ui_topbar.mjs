// The K156 top bar (interface round 3; owner decisions K152 and K156; docs/plans/interface_r3/05_topbar_rebuild.md; data/ui/topbar_k156.json).
// The bar is one carved object in levels (a walnut niche for the realm's banner, a woad cloth band for the values, a walnut rail for the
// window buttons, a carved end with the date plate), with ornament only at the niche and the end. Every pixel comes from four generated
// sheets; this module only cuts, resizes, converts and lays generated layers over each other:
//   gfx/interface/zin/topbar/bar.dds          the niche and the plain run repeated to the base game's bar width (2346), cut where the run's
//                                             ends meet best, so the repeat leaves no seam; drawn at the left of the top bar. Two bands of
//                                             plain wood are cut out of the niche so its opening takes the banner's proportion (K172)
//   gfx/interface/zin/topbar/flag_mask.dds, flag_overlay.dds   the banner (GFX_zin_tb_flag, a masked flag): the mask is the niche's
//                                             opening measured on the cut bar, so the realm's flag fills it exactly; the overlay is clear
//   gfx/interface/zin/topbar/bar_end.dds      the carved end with the date plate, from its carved frame on; drawn at the right edge
//   gfx/interface/zin/topbar/<key>.dds        a window button, one cell (data button.cell), two frames: the emblem centred; the emblem over
//                                             the amber light filling the cell (the open window's button)
//   gfx/interface/zin/topbar/divider.dds      the carved post between groups of values
//   gfx/interface/zin/topbar/speed_<n>.dds    the n-th speed step: a candle, taller with each step, three frames (unlit; lit; lit while paused)
//   gfx/interface/zin/topbar/speed_down.dds, speed_up.dds   the speed arrows
//   interface/zin_topbar.gfx                  the sprites (GFX_zin_tb_bar, GFX_zin_tb_bar_end, GFX_zin_tb_flag, GFX_zin_tb_<key>, GFX_zin_tb_divider, GFX_zin_tb_speed_*)
//   art/source/<sheet>                        each sheet, staged for the asset provenance check
//   art/source/topbar_manifest.json           one line per texture: its sheets, the cuts and resizes, both hashes
// The layout that uses these sprites is computed from the K172 grid by modules/ui_topbar_layout.mjs (interface/topbar.gui, interface/alerts.gui).
//
//   lightToAlpha(rgb, w, h)                  -> RGBA: a light painted on black made transparent (alpha = brightest channel, colour / alpha)
//   over(dst, src, w, h)                     -> dst with src laid over it (straight alpha)
//   matteDark(rgba, w, h, threshold)         -> RGBA: the black ground reached from the border made transparent
//   nicheColumns(niche, cuts)                -> the niche's sheet columns kept once the cuts are out: [[left, width]]
//   nicheWidth(data)                         -> the cut niche's width on the bar
//   nicheOpening(rgba, w, h, threshold)      -> the niche's opening: { x, y, w, h, spans } (the dark panel, its thin seams opened)
//   cutNiche(sheetBytes, bar)                -> RGBA of the niche as the bar draws it
//   litGround(lightsBytes, w, h)             -> RGBA: the lit wood of an open or pressed button, w x h, edges feathered
//   buildTopbar(staged, { data, file })      -> { textures: [path], sprites: [name] }
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import sharp from 'sharp';
import { rawFile } from '../lib/paths.mjs';
import { ddsA8R8G8B8Mips } from '../lib/map_raster.mjs';
import { readSheetCells } from './ui_reskin.mjs';
import { runFit } from '../lib/fit.mjs';
import { X10_ON, x10Data, drawX10 } from './ui_topbar_x10.mjs';
import { WINDOW_TOP } from './ui_layout.mjs';

// The bar's height is the window line (modules/ui_layout.mjs WINDOW_TOP: data/ui/kit.json screen.topBarHeight, K174, answer 131), so
// the bar's body ends where every window opens.
const KIT_JSON = JSON.parse(readFileSync(new URL('../data/ui/kit.json', import.meta.url), 'utf8')), KIT_DIR = KIT_JSON.dir;
const RAW = JSON.parse(readFileSync(new URL('../data/ui/topbar_k156.json', import.meta.url), 'utf8'));
// K156's own numbers (BASE), and the bar's DATA: x10's when its switch is on (modules/ui_topbar_x10.mjs, data/ui/topbar_x10.json), so the
// layout, the Gathering Dark's place and the strip follow the bar that is drawn
export const BASE = { ...RAW, bar: { ...RAW.bar, height: WINDOW_TOP } };
export const DATA = X10_ON ? x10Data(BASE) : BASE;
export const MANIFEST = 'art/source/topbar_manifest.json';
export const GFX_FILE = 'interface/zin_topbar.gfx';
export const DIR = 'gfx/interface/zin/topbar';
const shaOf = b => createHash('sha256').update(b).digest('hex');
const rgbaOf = async s => { const { data, info } = await s.ensureAlpha().raw().toBuffer({ resolveWithObject: true }); return { data, w: info.width, h: info.height }; };
const raw = ({ data, w, h }) => sharp(data, { raw: { width: w, height: h, channels: 4 } });

export function lightToAlpha(rgb, w, h) {
  const out = Buffer.alloc(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    const r = rgb[i * 3], g = rgb[i * 3 + 1], b = rgb[i * 3 + 2], a = Math.max(r, g, b);
    out[i * 4 + 3] = a;
    if (a) { out[i * 4] = Math.round(r * 255 / a); out[i * 4 + 1] = Math.round(g * 255 / a); out[i * 4 + 2] = Math.round(b * 255 / a); }
  }
  return out;
}

// A picture drawn on solid black made transparent where its ground is: every pixel whose channels are all under `threshold` and that
// connects to the border through such pixels (4-neighbours). Dark lines inside a shape, closed off by its light parts, stay.
export function matteDark(rgba, w, h, threshold) {
  const out = Buffer.from(rgba), seen = new Uint8Array(w * h), stack = [];
  const dark = i => out[i * 4] < threshold && out[i * 4 + 1] < threshold && out[i * 4 + 2] < threshold;
  const push = i => { if (!seen[i] && dark(i)) { seen[i] = 1; stack.push(i); } };
  for (let x = 0; x < w; x++) { push(x); push((h - 1) * w + x); }
  for (let y = 0; y < h; y++) { push(y * w); push(y * w + w - 1); }
  while (stack.length) {
    const i = stack.pop(), x = i % w, y = (i - x) / w;
    out[i * 4 + 3] = 0;
    if (x > 0) push(i - 1); if (x < w - 1) push(i + 1); if (y > 0) push(i - w); if (y < h - 1) push(i + w);
  }
  return out;
}

export function over(dst, src, w, h) {
  const out = Buffer.from(dst);
  for (let i = 0; i < w * h; i++) {
    const sa = src[i * 4 + 3] / 255, da = out[i * 4 + 3] / 255, a = sa + da * (1 - sa);
    for (let c = 0; c < 3; c++) out[i * 4 + c] = a ? Math.round((src[i * 4 + c] * sa + out[i * 4 + c] * da * (1 - sa)) / a) : 0;
    out[i * 4 + 3] = Math.round(a * 255);
  }
  return out;
}

// Blit src (RGBA) into dst at x0, y0, columns sx0..sx0+cols of src, laying it over what is there.
function blit(dst, W, H, src, x0, y0, sx0 = 0, cols = src.w - sx0) {
  for (let y = 0; y < src.h && y0 + y < H; y++) for (let x = 0; x < cols; x++) {
    const dx = x0 + x; if (dx < 0 || dx >= W) continue;
    const si = (y * src.w + sx0 + x) * 4, di = ((y0 + y) * W + dx) * 4, a = src.data[si + 3] / 255;
    for (let c = 0; c < 3; c++) dst[di + c] = Math.round(src.data[si + c] * a + dst[di + c] * (1 - a));
    dst[di + 3] = Math.max(dst[di + 3], src.data[si + 3]);
  }
}

// The niche's sheet columns that stay once the cuts are taken out: [[left, width], ...] in sheet pixels, left to right.
export function nicheColumns(niche, cuts) {
  const out = [];
  let x = niche.left;
  for (const c of [...cuts].sort((a, b) => a.left - b.left)) {
    if (c.left < x || c.left + c.width > niche.left + niche.width) throw new Error(`top bar: niche cut ${c.left}+${c.width} is outside the niche or overlaps another`);
    if (c.left > x) out.push([x, c.left - x]);
    x = c.left + c.width;
  }
  if (x < niche.left + niche.width) out.push([x, niche.left + niche.width - x]);
  return out;
}
// The niche's width on the bar once cut and resized to the bar's height.
export const nicheWidth = (data = DATA) => Math.round(nicheColumns(data.bar.niche, data.bar.nicheCuts ?? []).reduce((a, [, w]) => a + w, 0) * data.bar.height / data.bar.niche.height);

// The opening of a carved niche: the dark panel (luminance under `threshold`) reached from the picture's centre. Thin dark seams of the
// carving (up to 2 * radius px wide) would join the panel to the dark wood around the frame, so the dark area is opened first: eroded by
// `radius` (a square), filled from the centre, dilated back by `radius` and kept to the dark pixels. Each row is then filled from its first
// to its last panel pixel (grain lighter than the threshold inside the panel stays inside). Returns the bounding rectangle and each row's
// span relative to it.
export function nicheOpening(rgba, w, h, threshold, radius = 2) {
  const dark = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) dark[i] = 0.3 * rgba[i * 4] + 0.59 * rgba[i * 4 + 1] + 0.11 * rgba[i * 4 + 2] < threshold ? 1 : 0;
  const square = (src, keep) => {
    const out = new Uint8Array(w * h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      let all = 1, any = 0;
      for (let dy = -radius; dy <= radius; dy++) for (let dx = -radius; dx <= radius; dx++) {
        const X = x + dx, Y = y + dy, v = X >= 0 && Y >= 0 && X < w && Y < h ? src[Y * w + X] : 0;
        all &= v; any |= v;
      }
      out[y * w + x] = keep === 'all' ? all : any;
    }
    return out;
  };
  const core = square(dark, 'all'), start = Math.floor(h / 2) * w + Math.floor(w / 2);
  if (!core[start]) throw new Error('top bar: the niche centre is not its dark panel');
  const filled = new Uint8Array(w * h), stack = [start];
  filled[start] = 1;
  while (stack.length) {
    const i = stack.pop(), x = i % w, y = (i - x) / w;
    for (const j of [x > 0 ? i - 1 : -1, x < w - 1 ? i + 1 : -1, y > 0 ? i - w : -1, y < h - 1 ? i + w : -1]) if (j >= 0 && !filled[j] && core[j]) { filled[j] = 1; stack.push(j); }
  }
  const panel = square(filled, 'any'), rows = new Map();
  for (let i = 0; i < w * h; i++) if (panel[i] && dark[i]) { const x = i % w, y = (i - x) / w, r = rows.get(y); rows.set(y, r ? [Math.min(r[0], x), Math.max(r[1], x)] : [x, x]); }
  // a top or bottom row under half the widest span is a nub of the carving's shadow, not the opening
  const widest = Math.max(...[...rows.values()].map(([a, b]) => b - a + 1));
  let y0 = Math.min(...rows.keys()), y1 = Math.max(...rows.keys());
  const narrow = y => !rows.has(y) || rows.get(y)[1] - rows.get(y)[0] + 1 < widest / 2;
  while (y0 < y1 && narrow(y0)) rows.delete(y0++);
  while (y1 > y0 && narrow(y1)) rows.delete(y1--);
  const x0 = Math.min(...[...rows.values()].map(r => r[0])), x1 = Math.max(...[...rows.values()].map(r => r[1]));
  const spans = [];
  for (let y = y0; y <= y1; y++) { const r = rows.get(y) ?? [0, -1]; spans.push([r[0] - x0, r[1] - x0]); }
  return { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1, spans };
}

// A picture with its alpha channel taken from another picture of the same size (PNG).
export async function withAlpha(rgbBytes, alphaBytes) {
  const a = await sharp(alphaBytes).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const c = await sharp(rgbBytes).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  if (a.info.width !== c.info.width || a.info.height !== c.info.height) throw new Error('top bar: the alpha sheet and its picture differ in size');
  for (let i = 0; i < c.info.width * c.info.height; i++) c.data[i * 4 + 3] = a.data[i * 4 + 3];
  return sharp(c.data, { raw: { width: c.info.width, height: c.info.height, channels: 4 } }).png().toBuffer();
}

// The niche as the bar draws it: its kept columns side by side (the cuts taken out), resized to the bar's height. RGBA.
export async function cutNiche(sheetBytes, bar = DATA.bar) {
  const kept = nicheColumns(bar.niche, bar.nicheCuts ?? []);
  const parts = await Promise.all(kept.map(([left, width]) => sharp(sheetBytes).extract({ left, top: bar.niche.top, width, height: bar.niche.height }).png().toBuffer()));
  const W = kept.reduce((a, [, w]) => a + w, 0);
  const joined = sharp({ create: { width: W, height: bar.niche.height, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite(parts.map((input, i) => ({ input, left: kept.slice(0, i).reduce((a, [, w]) => a + w, 0), top: 0 })));
  return rgbaOf(sharp(await joined.png().toBuffer()).resize(Math.round(W * bar.height / bar.niche.height), bar.height, { kernel: 'lanczos3' }));
}

// The end piece with its date plate shortened (finial C): PNG of the end box. Above the sheet row `seam`, the columns `cut` are taken out
// and the plain-wood column `column` repeated `cut.width` times before it; below, the box as it is. Slicing only.
export async function shortenEnd(sheetBytes, box, { seam, cut: c, column }) {
  const up = seam - box.top, lo = box.height - up, part = (left, width, top, height) => sharp(sheetBytes).extract({ left, top, width, height }).png().toBuffer();
  if (c.left <= box.left || c.left + c.width > column || column >= box.left + box.width || up <= 0 || lo <= 0) throw new Error('top bar: endShorten outside the end piece');
  const a = c.left - box.left, b = column - (c.left + c.width), one = await sharp(sheetBytes).extract({ left: column, top: box.top, width: 1, height: up }).ensureAlpha().raw().toBuffer();
  const band = Buffer.alloc(c.width * up * 4);
  for (let y = 0; y < up; y++) for (let x = 0; x < c.width; x++) one.copy(band, (y * c.width + x) * 4, y * 4, y * 4 + 4);
  const col = await sharp(band, { raw: { width: c.width, height: up, channels: 4 } }).png().toBuffer();
  const layers = [
    { input: await part(box.left, a, box.top, up), left: 0, top: 0 },
    { input: await part(c.left + c.width, b, box.top, up), left: a, top: 0 },
    { input: col, left: a + b, top: 0 },
    { input: await part(column, box.left + box.width - column, box.top, up), left: a + b + c.width, top: 0 },
    { input: await part(box.left, box.width, seam, lo), left: 0, top: up },
  ];
  return sharp({ create: { width: box.width, height: box.height, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).composite(layers).png().toBuffer();
}

// The lit ground of a pressed or open button (K172): the glowing wood inside the smallest lit panel of the lights sheet, resized to the
// cell and its edges feathered over `button.feather` px. RGBA, w x h. The Aoaz bar's buttons use it too (modules/ui.mjs).
export async function litGround(lightsBytes, w, h, button = DATA.button) {
  const rgb = await sharp(lightsBytes).extract(button.lit).resize(w, h, { fit: 'fill', kernel: 'lanczos3' }).removeAlpha().raw().toBuffer();
  const out = Buffer.alloc(w * h * 4), F = button.feather;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x, edge = Math.min(x, y, w - 1 - x, h - 1 - y);
    out.set([rgb[i * 3], rgb[i * 3 + 1], rgb[i * 3 + 2], Math.round(255 * Math.min(1, (edge + 1) / (F + 1)))], i * 4);
  }
  return out;
}

const gfxSprite = (name, texture, frames = 1) => `\tspriteType = {\n\t\tname = "${name}"\n\t\ttexturefile = "${texture}"${frames > 1 ? `\n\t\tnoOfFrames = ${frames}` : ''}\n\t}`;

// With x10 on, the K156 art is cut from K156's own numbers (its niche, its end) with x10's Gathering Dark lanterns, then x10 replaces its
// textures before the sprites and the manifest are written.
export async function buildTopbar(staged, { data = X10_ON ? { ...BASE, gd: DATA.gd } : DATA, file = rawFile } = {}) {
  const src = Object.fromEntries(Object.entries(data.sheets).map(([k, rel]) => [k, { rel, path: file(rel), bytes: readFileSync(file(rel)) }]));
  // `alphaOf`: a sheet whose transparency comes from another generated sheet of the same geometry (K174: the edit that removed the shelf's
  // painted candles came back opaque, so its matte is the transparency of the version it edited). Cuts read the joined picture; the
  // manifest keeps both sources.
  const cutBytes = Object.fromEntries(Object.keys(src).map(k => [k, src[k].bytes]));
  for (const [k, a] of Object.entries(data.alphaOf ?? {})) cutBytes[k] = await withAlpha(src[k].bytes, src[a].bytes);
  const lines = [], textures = [], sprites = [], gfx = [];
  // `engineTexture`: a texture the engine itself names (a base game sprite the engine swaps in from code, as the international market's
  // on the diplomacy button): written at that path, with no sprite of the bar's own
  const ship = (name, bytes, frames, sources, ops, engineTexture = null) => {
    // the reskin row of an engine texture has the writer topbar (lib/ui_plan.mjs TOPBAR_TEXTURES), so the reskin stages nothing there
    const texture = engineTexture ?? `${DIR}/${name}.dds`;
    staged.add(texture, bytes);
    textures.push(texture);
    lines.push({ out: texture, sources: sources.flatMap(k => [k, ...(data.alphaOf?.[k] ? [data.alphaOf[k]] : [])]).map(k => `art/source/${src[k].rel}`), source: `art/source/${src[sources[0]].rel}`, sourceSha256: shaOf(src[sources[0]].bytes), ops, sha256: shaOf(bytes) });
    if (engineTexture) return;
    const sprite = `GFX_zin_tb_${name}`;
    sprites.push(sprite);
    gfx.push(gfxSprite(sprite, texture, frames));
  };
  const cut = (k, box) => sharp(cutBytes[k]).extract(box);

  // The bar: the niche, then the run repeated from the niche's carved edge to the full width (the repeat joins the run's own ends).
  const { bar } = data, S = bar.runHeight / bar.run.height;
  const kept = nicheColumns(bar.niche, bar.nicheCuts ?? []), niche = await cutNiche(cutBytes.segments, bar);
  const run = await rgbaOf(cut('segments', bar.run).resize(Math.round(bar.run.width * S), bar.runHeight, { kernel: 'lanczos3' }));
  const canvas = Buffer.alloc(bar.width * bar.height * 4);
  let x = niche.w, tiles = 0;
  while (x < bar.width) { blit(canvas, bar.width, bar.height, run, x, 0, 0, Math.min(run.w, bar.width - x)); x += run.w; tiles++; }
  blit(canvas, bar.width, bar.height, niche, 0, 0);
  ship('bar', ddsA8R8G8B8Mips(canvas, bar.width, bar.height), 1, ['segments'],
    [`niche: crop ${bar.niche.left},${bar.niche.top} ${bar.niche.width} x ${bar.niche.height}, keep columns ${kept.map(([l, w]) => `${l}..${l + w - 1}`).join(', ')} side by side, resize ${niche.w} x ${niche.h} (lanczos3)`,
      `run: crop ${bar.run.left},${bar.run.top} ${bar.run.width} x ${bar.run.height}, resize ${run.w} x ${run.h} (lanczos3), laid ${tiles} times from x ${niche.w} to ${bar.width}`,
      `canvas ${bar.width} x ${bar.height}, the niche over the run`, 'dds A8R8G8B8, no mipmaps']);

  // The banner: a masked flag exactly the size of the niche's opening, its mask the opening's own shape (the carved corners stay
  // uncovered); the overlay is clear, so the realm's flag shows as it is. The measured opening must be the one the layout places it in.
  const open = nicheOpening(niche.data, niche.w, niche.h, data.flag.threshold);
  const want = data.flag.opening;
  // (while x10, b1 or b13 draws the bar, its own housing's opening replaces this mask: ui_topbar_x10.mjs drawX10, so K156's niche cut at
  // another bar height is not checked)
  if (!X10_ON && (!want || ['x', 'y', 'w', 'h'].some(k => want[k] !== open[k]))) throw new Error(`top bar: the niche opening measures ${JSON.stringify({ x: open.x, y: open.y, w: open.w, h: open.h })}, data/ui/topbar_k156.json flag.opening says ${JSON.stringify(want)}`);
  const mask = Buffer.alloc(open.w * open.h * 4);
  open.spans.forEach(([a, b], y) => { for (let x = a; x <= b; x++) mask.fill(255, (y * open.w + x) * 4, (y * open.w + x) * 4 + 4); });
  const flagSources = ['segments'];
  const flagOps = [`the niche's opening on the cut bar: the panel (every channel's luminance under ${data.flag.threshold}) reached from its centre, each row filled from its first to its last panel pixel (seams up to 4 px opened), ${open.w} x ${open.h} at ${open.x},${open.y}`];
  for (const [name, bytes, op] of [['flag_mask', mask, 'mask: white inside the opening, clear outside'], ['flag_overlay', Buffer.alloc(open.w * open.h * 4), 'overlay: fully clear']]) {
    const texture = `${DIR}/${name}.dds`, dds = ddsA8R8G8B8Mips(bytes, open.w, open.h);
    staged.add(texture, dds);
    textures.push(texture);
    lines.push({ out: texture, sources: flagSources.flatMap(k => [k, ...(data.alphaOf?.[k] ? [data.alphaOf[k]] : [])]).map(k => `art/source/${src[k].rel}`), source: `art/source/${src.segments.rel}`, sourceSha256: shaOf(src.segments.bytes), ops: [...flagOps, op, 'dds A8R8G8B8, no mipmaps'], sha256: shaOf(dds) });
  }
  sprites.push('GFX_zin_tb_flag');
  // the value row's ratio bars (K188): a thin progress bar on the kit's own bar trough and fill textures (modules/ui_kit.mjs), stretched by the engine,
  // 45 x 4 so it stands 2 px under the figures and 3 px off the cloth's rule; the base game's green to red tint
  sprites.push('GFX_zin_tb_value_bar');
  gfx.push(`\tprogressbartype = {\n\t\tname = "GFX_zin_tb_value_bar"\n\t\tcolor = { 0.0 0.5 0.0 }\n\t\tcolortwo = { 1.0 0.0 0.0 }\n\t\ttextureFile1 = "${KIT_DIR}/bar_fill.dds"\n\t\ttextureFile2 = "${KIT_DIR}/bar_ground.dds"\n\t\tsize = { x = 45 y = ${data.layout.values.barHeight} }\n\t\teffectFile = "gfx/FX/progress_startend.lua"\n\t}`);
  gfx.push(`\tmaskedShieldType = {\n\t\tname = "GFX_zin_tb_flag"\n\t\ttextureFile1 = "${DIR}/flag_overlay.dds"\n\t\ttextureFile2 = "${DIR}/flag_mask.dds"\n\t\teffectFile = "gfx/FX/maskedflag.lua"\n\t}`);

  // The carved end with the date plate.
  // `endShorten` (finial C): the date plate shortened with its left end in place. In the rows above `seam` (sheet y), the columns `cut`
  // come out of the plate's middle and the plain-wood column `column` is repeated as many times between the plate and the carving, so the
  // carving keeps its place; the rows below the seam (the shelf, its rail and the lower carving) stay whole.
  const endBytes = bar.endShorten ? await shortenEnd(cutBytes.segments, bar.end, bar.endShorten) : await cut('segments', bar.end).png().toBuffer();
  const end0 = await rgbaOf(sharp(endBytes).resize(Math.round(bar.end.width * S), bar.runHeight, { kernel: 'lanczos3' }));
  // `endWiden` (K186.3, the date in the next face): the date plate lengthened by repeating the `width` columns of its plain middle that end
  // at column `at` (after the resize), so the carved end grows to the left into the cloth the Gathering Dark left; the rows below the plate
  // (the shelf) take the same columns, plain wood there too
  const EWd = bar.endWiden, end = EWd ? { w: end0.w + EWd.width, h: end0.h, data: Buffer.alloc((end0.w + EWd.width) * end0.h * 4) } : end0;
  if (EWd) for (let y = 0; y < end0.h; y++) {
    end0.data.copy(end.data, y * end.w * 4, y * end0.w * 4, (y * end0.w + EWd.at) * 4);
    end0.data.copy(end.data, (y * end.w + EWd.at) * 4, (y * end0.w + EWd.at - EWd.width) * 4, (y * end0.w + EWd.at) * 4);
    end0.data.copy(end.data, (y * end.w + EWd.at + EWd.width) * 4, (y * end0.w + EWd.at) * 4, (y + 1) * end0.w * 4);
  }
  const endCanvas = Buffer.alloc(end.w * bar.height * 4);
  blit(endCanvas, end.w, bar.height, end, 0, 0);
  const sh = bar.endShorten;
  ship('bar_end', ddsA8R8G8B8Mips(endCanvas, end.w, bar.height), 1, ['segments'],
    [`crop ${bar.end.left},${bar.end.top} ${bar.end.width} x ${bar.end.height}`, ...(sh ? [`above sheet row ${sh.seam}: columns ${sh.cut.left} to ${sh.cut.left + sh.cut.width - 1} taken out, column ${sh.column} repeated ${sh.cut.width} times after column ${sh.column - 1}`] : []), `resize ${end0.w} x ${end0.h} (lanczos3)`, ...(EWd ? [`columns ${EWd.at - EWd.width} to ${EWd.at - 1} repeated once after column ${EWd.at - 1} (the plate ${EWd.width} px longer)`] : []), `canvas ${end.w} x ${bar.height}`, 'dds A8R8G8B8, no mipmaps']);

  // The window buttons (K187, K188): carved plaques of the owner's Craft family, cut from two generated sheets (data plaques): each
  // sheet holds one picture per column and its states by row (resting, hover, open); the plaques are found by the sheet's gutters (alpha
  // over 200; a sheet on black is matted first), each cut to its own drawing and fitted to the plaque size, inset in the cell so it stands
  // 3 px from both rules. Frame 1 the resting plaque, frame 2 the open one (the open window's button); the engine keeps frame 1 under the
  // mouse, so the hover row is used by the Gathering Dark's plaque only.
  const PL = data.plaques, grids = new Map();
  const plaqueGrid = async sheet => {
    if (grids.has(sheet)) return grids.get(sheet);
    const s = PL.sheets[sheet], img = await rgbaOf(sharp(cutBytes[sheet]));
    if (s.matte) img.data = matteDark(img.data, img.w, img.h, s.matte);
    const on = (a, b, fixed, vertical) => { const out = []; for (let k = a; k < b; k++) { let any = false; for (let q = fixed[0]; q < fixed[1] && !any; q++) { const x = vertical ? q : k, y = vertical ? k : q; if (img.data[(y * img.w + x) * 4 + 3] > 200) any = true; } out.push(any); } return out; };
    const spans = arr => { const r = []; let st = -1; arr.forEach((v, k) => { if (v && st < 0) st = k; if (!v && st >= 0) { r.push([st, k]); st = -1; } }); if (st >= 0) r.push([st, arr.length]); return r.filter(([p, q]) => q - p > 20); };
    const rows = spans(on(0, img.h, [0, img.w], true)).map(([y0, y1]) => spans(on(0, img.w, [y0, y1], false)).map(([x0, x1]) => ({ x0, x1, y0, y1 })));
    if (rows.length !== s.grid[1] || rows.some(r => r.length !== s.grid[0])) throw new Error(`top bar: ${sheet} has ${rows.map(r => r.length).join('/')} plaques by row, its grid is ${s.grid.join(' x ')}`);
    const g = { img, rows }; grids.set(sheet, g); return g;
  };
  const plaqueAt = async (sheet, col, row, w, h) => {
    const { img, rows } = await plaqueGrid(sheet), b = rows[row][col];
    const part = await raw(img).extract({ left: b.x0, top: b.y0, width: b.x1 - b.x0, height: b.y1 - b.y0 }).png().toBuffer();
    return { ...(await rgbaOf(sharp(await sharp(part).trim({ threshold: 1 }).png().toBuffer()).resize(w, h, { fit: 'fill', kernel: 'lanczos3' }))), box: b };
  };
  for (const e of data.emblems) {
    const [CW, CH] = e.cell ?? data.button.cell, [ix, iy] = PL.inset, PW = CW - 2 * ix, PH = CH - 2 * iy, [sheet, col] = e.plaque;
    const strip = Buffer.alloc(CW * 2 * CH * 4), boxes = [];
    for (const [k, row] of [PL.states.rest, PL.states.open].entries()) {
      const p = await plaqueAt(sheet, col, row, PW, PH), f = Buffer.alloc(CW * CH * 4);
      blit(f, CW, CH, p, ix, iy); boxes.push(p.box);
      for (let y = 0; y < CH; y++) f.copy(strip, (y * CW * 2 + k * CW) * 4, y * CW * 4, (y + 1) * CW * 4);
    }
    ship(e.key, ddsA8R8G8B8Mips(strip, CW * 2, CH), 2, [sheet],
      [`plaque column ${col + 1} of ${data.sheets[sheet]}${PL.sheets[sheet].matte ? ` (the black ground reached from the border made transparent, under ${PL.sheets[sheet].matte})` : ''}: frame 1 the resting row (${boxes[0].x0},${boxes[0].y0} ${boxes[0].x1 - boxes[0].x0} x ${boxes[0].y1 - boxes[0].y0}), frame 2 the open row (${boxes[1].x0},${boxes[1].y0} ${boxes[1].x1 - boxes[1].x0} x ${boxes[1].y1 - boxes[1].y0})`,
        'each cut to its drawing (trim), resized to ' + `${PW} x ${PH} (lanczos3), at ${ix},${iy} in the ${CW} x ${CH} cell`, 'dds A8R8G8B8, 2 frames, no mipmaps'], e.engineTexture ?? null);
  }

  // The Gathering Dark's plaque (K186): the wider plaque in its three states (resting, hover, open: the engine's button states with the
  // buttonstate effect), and its relief lantern in ten tiers that the meter's scripted window lays over it (modules/ui.mjs)
  const G = data.gd;
  {
    const gp = await rgbaOf(sharp(cutBytes[G.sheet])), rows = [];
    let st = -1;
    for (let y = 0; y < gp.h; y++) { let any = false; for (let x = 0; x < gp.w && !any; x++) if (gp.data[(y * gp.w + x) * 4 + 3] > 200) any = true; if (any && st < 0) st = y; if (!any && st >= 0) { if (y - st > 20) rows.push([st, y]); st = -1; } }
    if (rows.length !== 3) throw new Error(`top bar: the Gathering Dark plaque sheet has ${rows.length} plaques, not 3`);
    const [W, H] = G.size, strip = Buffer.alloc(W * 3 * H * 4);
    for (const [k, [y0, y1]] of rows.entries()) {
      const part = await raw(gp).extract({ left: 0, top: y0, width: gp.w, height: y1 - y0 }).png().toBuffer();
      const f = (await rgbaOf(sharp(await sharp(part).trim({ threshold: 1 }).png().toBuffer()).resize(W, H, { fit: 'fill', kernel: 'lanczos3' }))).data;
      for (let y = 0; y < H; y++) f.copy(strip, (y * W * 3 + k * W) * 4, y * W * 4, (y + 1) * W * 4);
    }
    ship('gd_plaque', ddsA8R8G8B8Mips(strip, W * 3, H), 3, [G.sheet], [`the three plaques of ${data.sheets[G.sheet]} top to bottom (resting, hover, open), each cut to its drawing and resized to ${W} x ${H} (lanczos3)`, 'dds A8R8G8B8, 3 frames, no mipmaps']);
    gfx[gfx.length - 1] = gfx[gfx.length - 1].replace(/(noOfFrames = 3)/, '$1\n\t\teffectFile = "gfx/FX/buttonstate.lua"');
    const L = G.lanterns, lp = await rgbaOf(sharp(cutBytes[L.sheet])), cw = Math.floor(lp.w / L.grid[0]), chh = Math.floor(lp.h / L.grid[1]), n = L.grid[0] * L.grid[1], [LW, LH] = L.size;
    const ls = Buffer.alloc(LW * n * LH * 4);
    for (let k = 0; k < n; k++) {
      const part = await raw(lp).extract({ left: (k % L.grid[0]) * cw, top: Math.floor(k / L.grid[0]) * chh, width: cw, height: chh }).png().toBuffer();
      const f = (await rgbaOf(sharp(await sharp(part).trim({ threshold: 1 }).png().toBuffer()).resize(LW, LH, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 }, kernel: 'lanczos3' }))).data;
      for (let y = 0; y < LH; y++) f.copy(ls, (y * LW * n + k * LW) * 4, y * LW * 4, (y + 1) * LW * 4);
    }
    ship('gd_lantern', ddsA8R8G8B8Mips(ls, LW * n, LH), n, [L.sheet], [`the ${n} lanterns of ${data.sheets[L.sheet]} in reading order (a ${L.grid.join(' x ')} grid), each cut to its drawing and fitted inside ${LW} x ${LH} (contain, lanczos3)`, `dds A8R8G8B8, ${n} frames, no mipmaps`]);
  }

  // The divider between groups of values.
  const dv = await rgbaOf(sharp(await cut('lights', data.divider.box).png().toBuffer()).trim({ threshold: 12 }).resize({ height: data.divider.height, kernel: 'lanczos3' }));
  ship('divider', ddsA8R8G8B8Mips(dv.data, dv.w, dv.h), 1, ['lights'],
    [`crop ${data.divider.box.left},${data.divider.box.top} ${data.divider.box.width} x ${data.divider.box.height}`, 'trim (threshold 12)', `resize to height ${data.divider.height} (lanczos3)`, 'dds A8R8G8B8, no mipmaps']);

  // The alert lights behind a window button (data.alertGlows, K174): a light of the lights sheet painted on black, made transparent
  // (alpha from its brightest channel) and fitted to the glow's box, which is centred on the button's cell; in place of the base game's
  // halos (the decisions and production alerts).
  for (const g of data.alertGlows ?? []) {
    const rgb = await cut('lights', g.box).removeAlpha().resize(g.size[0], g.size[1], { fit: 'fill', kernel: 'lanczos3' }).raw().toBuffer();
    ship(g.name, ddsA8R8G8B8Mips(lightToAlpha(rgb, g.size[0], g.size[1]), g.size[0], g.size[1]), 1, ['lights'],
      [`crop ${g.box.left},${g.box.top} ${g.box.width} x ${g.box.height}`, `resize ${g.size[0]} x ${g.size[1]} (lanczos3)`, 'alpha from the brightest channel (a light on black)', 'dds A8R8G8B8, no mipmaps']);
  }

  // The buttons on the carved finial of the end piece (data.finial, K174): walnut lozenges with a gilt emblem, frame 1 resting and frame 2
  // lit (the engine's hover), each frame cut from a box of one size so the plaque keeps its size and place when it lights.
  if (data.finial) {
    const F = data.finial, X = F.size;
    for (const b of F.buttons) {
      const strip = Buffer.alloc(X * 2 * X * 4);
      for (const [k, box] of b.boxes.entries()) {
        const f = (await rgbaOf(cut(F.sheet, box).resize(X, X, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 }, kernel: 'lanczos3' }))).data;
        for (let y = 0; y < X; y++) f.copy(strip, (y * X * 2 + k * X) * 4, y * X * 4, (y + 1) * X * 4);
      }
      ship(b.key, ddsA8R8G8B8Mips(strip, X * 2, X), 2, [F.sheet],
        [`frame 1: crop ${b.boxes[0].left},${b.boxes[0].top} ${b.boxes[0].width} x ${b.boxes[0].height}; frame 2 (lit): crop ${b.boxes[1].left},${b.boxes[1].top} ${b.boxes[1].width} x ${b.boxes[1].height}`, `fit ${X} x ${X} each (contain, lanczos3)`, 'dds A8R8G8B8, 2 frames, no mipmaps']);
    }
  }

  // The experience icons of the value row (data.xpIcons): the reskin sheets' cells fitted to the icon box at its own size, instead of
  // the base game's 14 px textures scaled up (faint and blurred beside the other icons).
  // The value row's icons (data.valueIcons, K172 and K174): every icon fitted to one box from its full-size source, so each has the same
  // size and weight: a reskin sheet's cell (its outline as alpha) or a box of a sheet drawn on transparency, trimmed to the drawing; an icon
  // with states keeps them as frames side by side.
  if (data.valueIcons) {
    const cellsOf = new Map(), X = data.valueIcons.size;
    const frameOf = async (x, k) => {
      if (x.cells) {
        if (!cellsOf.has(x.sheet)) cellsOf.set(x.sheet, await readSheetCells(JSON.parse(readFileSync(new URL(`../data/ui/sheets/${x.sheetId}.json`, import.meta.url), 'utf8')), src[x.sheet].path));
        return (await runFit('contain', [cellsOf.get(x.sheet).get(x.cells[k])], { width: X, height: X })).img.data;
      }
      const b = await sharp(await cut(x.sheet, x.boxes[k]).png().toBuffer()).trim({ threshold: 1 }).png().toBuffer();
      return (await rgbaOf(sharp(b).resize(X, X, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 }, kernel: 'lanczos3' }))).data;
    };
    for (const x of data.valueIcons.icons) {
      const n = (x.cells ?? x.boxes).length, strip = Buffer.alloc(X * n * X * 4);
      for (let k = 0; k < n; k++) { const f = await frameOf(x, k); for (let y = 0; y < X; y++) f.copy(strip, (y * X * n + k * X) * 4, y * X * 4, (y + 1) * X * 4); }
      ship(x.name, ddsA8R8G8B8Mips(strip, X * n, X), n, [x.sheet],
        [x.cells ? `cells ${x.cells.join(', ')} of ${x.sheetId} (their outline as alpha)` : `boxes ${x.boxes.map(b => `${b.left},${b.top} ${b.width} x ${b.height}`).join('; ')}, trimmed to the drawing`, `fit ${X} x ${X} each (contain)`, `dds A8R8G8B8, ${n} frame${n > 1 ? 's' : ''}, no mipmaps`]);
    }
  }

  // The speed control (data.speed): five candles that rise with the speed, three frames each as the engine's speed steps have (1 unlit;
  // 2 lit, the speed while the game runs; 3 lit, the set speed while it is paused, which the date plate shows), and the down and up
  // arrows. The sheet is drawn on solid black: the ground is the black reached from a cell's border (matteDark), so the dark outlines
  // inside a candle stay. Every candle is cut at one span and scale, bottoms aligned, so they rise as drawn.
  const { speed } = data;
  if (speed) {
    // K174: each candle as large as its box allows (speed.box, w x h): the lit candle's drawing (flame to holder foot) sets one scale for
    // both of its frames, as tall as the box or as wide, whichever comes first; the frames stand on the box's foot, centred across it.
    // The candles still rise from 1 to 5, and the short wide first ones are no longer cut at the tallest one's scale.
    const [cw, ch] = speed.box;
    const cellOf = async (cx, bottom) => {
      const top = bottom - speed.span, box = { left: cx - speed.cellWidth / 2, top: Math.max(0, top), width: speed.cellWidth, height: bottom - Math.max(0, top) };
      let s = cut(speed.sheet, box);
      if (top < 0) s = sharp(await s.png().toBuffer()).extend({ top: -top, background: { r: 0, g: 0, b: 0, alpha: 1 } });
      const big = await rgbaOf(s);
      return { data: matteDark(big.data, big.w, big.h, speed.matte), w: big.w, h: big.h };
    };
    const bounds = ({ data: d, w, h }) => { let x0 = w, x1 = -1, y0 = h, y1 = -1; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 24) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } return { x0, x1, y0, y1 }; };
    for (const [i, cx] of speed.candles.entries()) {
      const u = await cellOf(cx, speed.rows.unlit), l = await cellOf(cx, speed.rows.lit), bu = bounds(u), bl = bounds(l);
      const x0 = Math.min(bu.x0, bl.x0), x1 = Math.max(bu.x1, bl.x1), y0 = bl.y0, y1 = Math.max(bu.y1, bl.y1), bw = x1 - x0 + 1, bh = y1 - y0 + 1;
      const k = Math.min(ch / bh, cw / bw), w = Math.max(1, Math.round(bw * k)), h = Math.max(1, Math.round(bh * k));
      const frame = async c => { const f = await rgbaOf(raw(c).extract({ left: x0, top: y0, width: bw, height: bh }).resize(w, h, { fit: 'fill', kernel: 'lanczos3' })); const out = Buffer.alloc(cw * ch * 4); blit(out, cw, ch, f, Math.floor((cw - w) / 2), ch - h); return { data: out }; };
      const unlit = await frame(u), lit = await frame(l);
      const strip = Buffer.alloc(cw * 3 * ch * 4);
      for (let y = 0; y < ch; y++) [unlit, lit, lit].forEach((f, k) => f.data.copy(strip, (y * cw * 3 + k * cw) * 4, y * cw * 4, (y + 1) * cw * 4));
      ship(`speed_${i + 1}`, ddsA8R8G8B8Mips(strip, cw * 3, ch), 3, [speed.sheet],
        [`frame 1: crop the unlit candle at x ${cx} (${speed.cellWidth} wide, ${speed.span} high to y ${speed.rows.unlit}); frames 2 and 3: the lit candle to y ${speed.rows.lit}`,
          `the black ground reached from the border (every channel under ${speed.matte}) made transparent`, `the lit candle's drawing (flame to foot) and the same columns and rows of the unlit one`,
          `resize ${w} x ${h} (lanczos3), standing on the foot of a ${cw} x ${ch} box, centred across it`, 'dds A8R8G8B8, 3 frames, no mipmaps']);
    }
    for (const k of ['down', 'up']) {
      const big = await rgbaOf(cut(speed.sheet, speed[k]));
      const cutout = await sharp(await raw({ data: matteDark(big.data, big.w, big.h, speed.matte), w: big.w, h: big.h }).png().toBuffer()).trim({ threshold: 12 }).png().toBuffer();
      const a = await rgbaOf(sharp(cutout).resize(speed.arrow, speed.arrow, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 }, kernel: 'lanczos3' }));
      ship(`speed_${k}`, ddsA8R8G8B8Mips(a.data, a.w, a.h), 1, [speed.sheet],
        [`crop ${speed[k].left},${speed[k].top} ${speed[k].width} x ${speed[k].height}`, `the black ground reached from the border (every channel under ${speed.matte}) made transparent`, 'trim (threshold 12)',
          `fit ${speed.arrow} x ${speed.arrow} (lanczos3)`, 'dds A8R8G8B8, no mipmaps']);
    }
  }

  if (X10_ON) await drawX10({ staged, file, lines, gfx, sprites, data: DATA, dir: DIR });
  // a sheet another module staged first (the Aoaz bar stages the lights sheet for its buttons) is staged once
  for (const s of Object.values(src)) if (!staged.files?.has(`art/source/${s.rel}`)) staged.add(`art/source/${s.rel}`, s.bytes);
  staged.add(GFX_FILE, Buffer.from(`# The K156 top bar (modules/ui_topbar.mjs; data/ui/topbar_k156.json), drawn by interface/topbar.gui.\nspriteTypes = {\n${gfx.join('\n')}\n}\n`));
  staged.add(MANIFEST, Buffer.from(JSON.stringify({ generator: 'tools/content/modules/ui_topbar.mjs', files: lines.sort((a, b) => a.out.localeCompare(b.out, 'en')) }, null, 1) + '\n'));
  return { textures, sprites, endWidth: end.w };
}
