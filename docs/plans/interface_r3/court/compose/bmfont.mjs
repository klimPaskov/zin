// Scratch: renders text with ZIN's applied BMFont atlases (gfx/fonts/*.fnt + uncompressed DDS) for compositions.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const MOD = 'C:/Users/klimp/OneDrive/Documents/Paradox Interactive/Hearts of Iron IV/mod/zin';
export const require = createRequire(MOD + '/tools/package.json');
export const sharp = require('sharp');
const cache = new Map();
export function font(name) {
  if (cache.has(name)) return cache.get(name);
  const fnt = readFileSync(`${MOD}/gfx/fonts/${name}.fnt`, 'utf8');
  const common = /lineHeight=(\d+) base=(\d+) scaleW=(\d+) scaleH=(\d+)/.exec(fnt);
  const page = /page id=0 file="([^"]+)"/.exec(fnt)[1];
  const chars = new Map(), kern = new Map();
  for (const m of fnt.matchAll(/char id=(\d+)\s+x=(\d+)\s+y=(\d+)\s+width=(\d+)\s+height=(\d+)\s+xoffset=(-?\d+)\s+yoffset=(-?\d+)\s+xadvance=(-?\d+)/g)) chars.set(+m[1], { x: +m[2], y: +m[3], w: +m[4], h: +m[5], xo: +m[6], yo: +m[7], xa: +m[8] });
  for (const m of fnt.matchAll(/kerning first=(\d+)\s+second=(\d+)\s+amount=(-?\d+)/g)) kern.set(`${m[1]},${m[2]}`, +m[3]);
  let buf = readFileSync(`${MOD}/gfx/fonts/${page}`);
  if (!page.endsWith('.dds')) throw new Error('only dds');
  const H = buf.readUInt32LE(12), W = buf.readUInt32LE(16);
  const body = buf.subarray(128, 128 + W * H * 4);
  const alpha = new Uint8Array(W * H);
  for (let i = 0; i < W * H; i++) alpha[i] = body[i * 4 + 3];
  const f = { lh: +common[1], base: +common[2], W, H, alpha, chars, kern };
  cache.set(name, f); return f;
}
export function measure(name, text) { const f = font(name); let x = 0, prev = 0; for (const ch of text) { const c = f.chars.get(ch.codePointAt(0)) ?? f.chars.get(63); x += (f.kern.get(`${prev},${ch.codePointAt(0)}`) ?? 0) + c.xa; prev = ch.codePointAt(0); } return x; }
// Draws text into an RGBA raw buffer {data,width,height} at x,y (top of the line), colour [r,g,b]; align left|center|right inside width w.
export function draw(img, name, text, x, y, rgb, { align = 'left', w = 0 } = {}) {
  const f = font(name); const tw = measure(name, text);
  let cx = align === 'center' ? x + Math.round((w - tw) / 2) : align === 'right' ? x + w - tw : x; let prev = 0;
  for (const ch of text) {
    const cp = ch.codePointAt(0), c = f.chars.get(cp) ?? f.chars.get(63);
    cx += f.kern.get(`${prev},${cp}`) ?? 0;
    for (let gy = 0; gy < c.h; gy++) for (let gx = 0; gx < c.w; gx++) {
      const a = f.alpha[(c.y + gy) * f.W + c.x + gx] / 255; if (!a) continue;
      const px = cx + c.xo + gx, py = y + c.yo + gy; if (px < 0 || py < 0 || px >= img.width || py >= img.height) continue;
      const i = (py * img.width + px) * 4; for (let k = 0; k < 3; k++) img.data[i + k] = Math.round(img.data[i + k] * (1 - a) + rgb[k] * a);
    }
    cx += c.xa; prev = cp;
  }
  return tw;
}
export const capH = name => font(name).chars.get(72).h - 4; // minus 2+2 padding
