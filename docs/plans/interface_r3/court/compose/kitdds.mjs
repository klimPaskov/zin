// The window kit's own textures for the court lane's compositions: gfx/interface/zin/kit/*.dds drawn as the engine draws a nine-slice,
// ZIN's flags and portraits, and the text colours of the court windows. Used by popups.mjs and peace.mjs.
import { readFileSync } from 'node:fs';
import { sharp, measure } from './bmfont.mjs';
import { MOD } from './kit.mjs';
const { decodeRgba } = await import(`file:///${MOD}/tools/content/lib/image_codec.mjs`);
export const MAP = 'C:/zr3/b15/d00.png';
export const GOLD = [229, 196, 122], LIGHT = [242, 230, 201], INK = [43, 30, 18], BROWN = [92, 60, 30];

export const png = async rel => { const r = await decodeRgba(readFileSync(`${MOD}/${rel}`), rel.split('.').pop()); return sharp(Buffer.from(r.data), { raw: { width: r.width, height: r.height, channels: 4 } }); };
export const resize = async (img, w, h) => (await img.clone()).resize(w, h, { fit: 'fill', kernel: 'lanczos3' }).png().toBuffer();
// A kit piece (gfx/interface/zin/kit/<name>.dds) drawn at W x H as the engine draws a nine-slice: corners kept, edges and middle stretched.
export async function kit(name, [bx, by], W, H, { frame = 0, frames = 1 } = {}) {
  const src = await png(`gfx/interface/zin/kit/${name}.dds`), { width, height } = await src.metadata(), fw = width / frames;
  const parts = [];
  const xs = [[0, bx, 0, bx], [bx, fw - 2 * bx, bx, W - 2 * bx], [fw - bx, bx, W - bx, bx]], ys = [[0, by, 0, by], [by, height - 2 * by, by, H - 2 * by], [height - by, by, H - by, by]];
  for (const [sx, sw, dx, dw] of xs) for (const [sy, sh, dy, dh] of ys) if (sw > 0 && sh > 0 && dw > 0 && dh > 0)
    parts.push({ input: await src.clone().extract({ left: Math.round(frame * fw + sx), top: sy, width: sw, height: sh }).resize(dw, dh, { fit: 'fill', kernel: 'lanczos3' }).png().toBuffer(), left: dx, top: dy });
  return sharp({ create: { width: W, height: H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).composite(parts).png().toBuffer();
}
// A plain sprite of the kit with frames (slot, check), one frame at its own size.
export async function kitFrame(name, frames, frame) { const src = await png(`gfx/interface/zin/kit/${name}.dds`), { width, height } = await src.metadata(), w = width / frames; return src.extract({ left: frame * w, top: 0, width: w, height }).png().toBuffer(); }
export const B = { frame: [96, 96], title: [56, 12], vellum: [28, 28], band: [48, 8], tablet_normal: [28, 12], tablet_small_normal: [14, 8], well: [14, 12], rule: [24, 2] };
export const P = (name, W, H, o) => kit(name, B[name], W, H, o);
export const flag = async tag => (await png(`gfx/flags/${tag}.tga`)).png().toBuffer();
export const portrait = async (rel, w, h) => resize(await png(rel), w, h);

// Words wrapped to a width in a face: the lines.
export const wrap = (face, s, w) => { const out = []; let line = ''; for (const word of s.split(' ')) { const t = line ? `${line} ${word}` : word; if (measure(face, t) > w && line) { out.push(line); line = word; } else line = t; } if (line) out.push(line); return out; };
