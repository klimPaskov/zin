// Raster readers and writers for the map-derived textures (modules/ui_minimap.mjs, modules/map_fow.mjs, modules/posteffect_volumes.mjs).
//
//   readBmp(buf)                          -> { width, height, channels, data }  top-left origin; 8-bit grey (palette index) or 24-bit RGB
//   readMapLayers(root)                   -> { width, height, height8, water }  the heightmap (palette index = height) and the water mask
//                                            (1 on every province whose definition.csv type is sea or lake), both top-left origin
//   readDdsRgba(buf)                      -> { width, height, data }  first mip of a DDS as RGBA (any format the shared codec decodes)
//   boxDownsample(data, w, h, ch, f)      -> averaged data at (w / f) x (h / f); f must divide w and h
//   ddsA8R8G8B8Mips(rgba, w, h, levels)   -> an uncompressed A8R8G8B8 DDS with `levels` box-filtered mip levels (1 = no mips)
//
// Everything is plain integer arithmetic, so the same map files give the same bytes on every machine.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { decodeRgba } from './image_codec.mjs';

export function readBmp(buf) {
  if (buf.toString('ascii', 0, 2) !== 'BM') throw new Error('not a BMP');
  const offset = buf.readUInt32LE(10), width = buf.readInt32LE(18), rawH = buf.readInt32LE(22), bpp = buf.readUInt16LE(28), compression = buf.readUInt32LE(30);
  if (compression !== 0) throw new Error(`compressed BMP (${compression}) is not read`);
  if (bpp !== 8 && bpp !== 24) throw new Error(`BMP of ${bpp} bits is not read`);
  const height = Math.abs(rawH), bottomUp = rawH > 0, ch = bpp === 8 ? 1 : 3, stride = Math.ceil(width * ch / 4) * 4;
  const data = Buffer.alloc(width * height * ch);
  for (let y = 0; y < height; y++) {
    const src = offset + (bottomUp ? height - 1 - y : y) * stride;
    if (ch === 1) buf.copy(data, y * width, src, src + width);
    else for (let x = 0; x < width; x++) { const s = src + x * 3, d = (y * width + x) * 3; data[d] = buf[s + 2]; data[d + 1] = buf[s + 1]; data[d + 2] = buf[s]; }
  }
  return { width, height, channels: ch, data };
}

// The water provinces of definition.csv (id;r;g;b;type;coastal;terrain;continent), keyed by packed RGB.
export function waterColours(definitionCsv) {
  const water = new Set();
  for (const line of definitionCsv.split(/\r?\n/)) {
    const f = line.split(';');
    if (f.length < 5) continue;
    if (f[4] === 'sea' || f[4] === 'lake') water.add((Number(f[1]) << 16) | (Number(f[2]) << 8) | Number(f[3]));
  }
  return water;
}

export function readMapLayers(root) {
  const hm = readBmp(readFileSync(path.join(root, 'map', 'heightmap.bmp')));
  const pv = readBmp(readFileSync(path.join(root, 'map', 'provinces.bmp')));
  if (hm.channels !== 1 || pv.channels !== 3 || hm.width !== pv.width || hm.height !== pv.height) throw new Error('heightmap.bmp and provinces.bmp differ in size or kind');
  const wc = waterColours(readFileSync(path.join(root, 'map', 'definition.csv'), 'utf8'));
  const n = pv.width * pv.height, water = new Uint8Array(n);
  for (let i = 0; i < n; i++) water[i] = wc.has((pv.data[i * 3] << 16) | (pv.data[i * 3 + 1] << 8) | pv.data[i * 3 + 2]) ? 1 : 0;
  return { width: pv.width, height: pv.height, height8: hm.data, water };
}

export async function readDdsRgba(buf) {
  const r = await decodeRgba(buf, 'dds');
  if (!r) throw new Error('DDS not decoded');
  return r;
}

export function boxDownsample(data, w, h, ch, f) {
  if (w % f || h % f) throw new Error(`${w}x${h} is not divisible by ${f}`);
  const ow = w / f, oh = h / f, out = Buffer.alloc(ow * oh * ch), area = f * f;
  for (let y = 0; y < oh; y++) for (let x = 0; x < ow; x++) for (let c = 0; c < ch; c++) {
    let s = 0;
    for (let dy = 0; dy < f; dy++) { const row = ((y * f + dy) * w + x * f) * ch + c; for (let dx = 0; dx < f; dx++) s += data[row + dx * ch]; }
    out[(y * ow + x) * ch + c] = Math.round(s / area);
  }
  return out;
}

// Next mip: each output texel is the rounded mean of the 2 x 2 (or 2 x 1 at an odd edge) texels above it.
function halve(rgba, w, h) {
  const ow = Math.max(1, w >> 1), oh = Math.max(1, h >> 1), out = Buffer.alloc(ow * oh * 4);
  for (let y = 0; y < oh; y++) for (let x = 0; x < ow; x++) for (let c = 0; c < 4; c++) {
    const xs = [Math.min(w - 1, x * 2), Math.min(w - 1, x * 2 + 1)], ys = [Math.min(h - 1, y * 2), Math.min(h - 1, y * 2 + 1)];
    let s = 0; for (const yy of ys) for (const xx of xs) s += rgba[(yy * w + xx) * 4 + c];
    out[(y * ow + x) * 4 + c] = (s + 2) >> 2;
  }
  return { rgba: out, w: ow, h: oh };
}

export const fullMipCount = (w, h) => Math.floor(Math.log2(Math.max(w, h))) + 1;

// The game refuses a texture file above sixteen mebibytes ("Failed to load texture larger than MAX_TEXTURE_SIZE", isolated Linux
// run of 14 November 2026: the fog map at 2560 x 1280 uncompressed with its mips was 17,476,380 bytes; the 13,107,328-byte colour
// maps beside it load). A map texture that needs its mip chain at this size is written as DXT5, the format of the game's own.
export const MAX_TEXTURE_FILE_BYTES = 16 * 1024 * 1024;

const to565 = (r, g, b) => ((r >> 3) << 11) | ((g >> 2) << 5) | (b >> 3);
const from565 = c => { const r = (c >> 11) & 31, g = (c >> 5) & 63, b = c & 31; return [(r << 3) | (r >> 2), (g << 2) | (g >> 4), (b << 3) | (b >> 2)]; };

// The four-colour block of 16 texels (px: 16 RGBA texels) at out[o..o+8): the block's lightest and darkest texels as the ends, c0 > c1
// so the block stays in four-colour mode (in DXT1 too, where c0 <= c1 would mean three colours and a transparent fourth).
function colourBlock(px, out, o) {
  let lMin = 1e9, lMax = -1, iMin = 0, iMax = 0;
  for (let d = 0; d < 64; d += 4) { const l = px[d] * 2 + px[d + 1] * 5 + px[d + 2]; if (l < lMin) { lMin = l; iMin = d; } if (l > lMax) { lMax = l; iMax = d; } }
  let c0 = to565(px[iMax], px[iMax + 1], px[iMax + 2]), c1 = to565(px[iMin], px[iMin + 1], px[iMin + 2]);
  if (c0 < c1) { const t = c0; c0 = c1; c1 = t; }
  out.writeUInt16LE(c0, o); out.writeUInt16LE(c1, o + 2);
  if (c0 === c1) return;
  const e0 = from565(c0), e1 = from565(c1);
  const pal = [e0, e1, e0.map((v, k) => Math.round((2 * v + e1[k]) / 3)), e0.map((v, k) => Math.round((v + 2 * e1[k]) / 3))];
  let bits = 0;
  for (let p = 0; p < 16; p++) {
    let best = 0, bd = 1e9;
    for (let k = 0; k < 4; k++) {
      const dr = pal[k][0] - px[p * 4], dg = pal[k][1] - px[p * 4 + 1], db = pal[k][2] - px[p * 4 + 2], dd = dr * dr + dg * dg + db * db;
      if (dd < bd) { bd = dd; best = k; }
    }
    bits = (bits | (best << (2 * p))) >>> 0;
  }
  out.writeUInt32LE(bits, o + 4);
}

// One DXT5 level: every 4 x 4 block as an interpolated alpha block and a four-colour block between the block's darkest and
// lightest texels (edge texels repeat where the level is not a multiple of four).
function dxt5Level(rgba, w, h) {
  const bw = Math.max(1, (w + 3) >> 2), bh = Math.max(1, (h + 3) >> 2), out = Buffer.alloc(bw * bh * 16);
  const px = new Uint8Array(64);
  for (let by = 0; by < bh; by++) for (let bx = 0; bx < bw; bx++) {
    let aMin = 255, aMax = 0, lMin = 1e9, lMax = -1, iMin = 0, iMax = 0;
    for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) {
      const sx = Math.min(w - 1, bx * 4 + i), sy = Math.min(h - 1, by * 4 + j), s = (sy * w + sx) * 4, d = (j * 4 + i) * 4;
      px[d] = rgba[s]; px[d + 1] = rgba[s + 1]; px[d + 2] = rgba[s + 2]; px[d + 3] = rgba[s + 3];
      const l = px[d] * 2 + px[d + 1] * 5 + px[d + 2];
      if (l < lMin) { lMin = l; iMin = d; } if (l > lMax) { lMax = l; iMax = d; }
      if (px[d + 3] < aMin) aMin = px[d + 3]; if (px[d + 3] > aMax) aMax = px[d + 3];
    }
    const o = (by * bw + bx) * 16;
    // alpha: a0 > a1 selects the eight-value ramp; equal ends leave every index at 0
    out[o] = aMax; out[o + 1] = aMin;
    if (aMax > aMin) {
      const ramp = [aMax, aMin]; for (let k = 1; k < 7; k++) ramp.push(Math.round(((7 - k) * aMax + k * aMin) / 7));
      let lo = 0, hi = 0;
      for (let p = 0; p < 16; p++) {
        const a = px[p * 4 + 3]; let best = 0, bd = 1e9;
        for (let k = 0; k < 8; k++) { const dd = Math.abs(ramp[k] - a); if (dd < bd) { bd = dd; best = k; } }
        if (p < 8) lo |= best << (3 * p); else hi |= best << (3 * (p - 8));
      }
      out.writeUIntLE(lo, o + 2, 3); out.writeUIntLE(hi, o + 5, 3);
    }
    // colour: always the four-colour mode in DXT5
    colourBlock(px, out, o + 8);
  }
  return out;
}

/** A DXT5 DDS with `levels` mip levels from straight RGBA (the game's own format for its fog map). */
export function ddsDxt5Mips(rgba, w, h, levels = 1) {
  const hd = Buffer.alloc(128);
  hd.write('DDS ', 0, 'ascii'); hd.writeUInt32LE(124, 4);
  hd.writeUInt32LE(0x1 | 0x2 | 0x4 | 0x1000 | 0x80000 | (levels > 1 ? 0x20000 : 0), 8);
  hd.writeUInt32LE(h, 12); hd.writeUInt32LE(w, 16);
  hd.writeUInt32LE(Math.max(1, (w + 3) >> 2) * Math.max(1, (h + 3) >> 2) * 16, 20);
  hd.writeUInt32LE(levels > 1 ? levels : 0, 28);
  hd.writeUInt32LE(32, 76); hd.writeUInt32LE(0x4, 80); hd.write('DXT5', 84, 'ascii');
  hd.writeUInt32LE(0x1000 | (levels > 1 ? 0x400008 : 0), 108);
  const parts = [hd];
  let cur = { rgba, w, h };
  for (let l = 0; l < levels; l++) {
    parts.push(dxt5Level(cur.rgba, cur.w, cur.h));
    if (l + 1 < levels) cur = halve(cur.rgba, cur.w, cur.h);
  }
  return Buffer.concat(parts);
}

/** A DXT1 (BC1) DDS without alpha or mips from straight RGBA: 4 bits a texel, for opaque pictures (the event pictures, 420 x 352). */
export function ddsDxt1(rgba, w, h) {
  const bw = Math.max(1, (w + 3) >> 2), bh = Math.max(1, (h + 3) >> 2), body = Buffer.alloc(bw * bh * 8), px = new Uint8Array(64);
  for (let by = 0; by < bh; by++) for (let bx = 0; bx < bw; bx++) {
    for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) {
      const sx = Math.min(w - 1, bx * 4 + i), sy = Math.min(h - 1, by * 4 + j), s = (sy * w + sx) * 4, d = (j * 4 + i) * 4;
      px[d] = rgba[s]; px[d + 1] = rgba[s + 1]; px[d + 2] = rgba[s + 2]; px[d + 3] = 255;
    }
    colourBlock(px, body, (by * bw + bx) * 8);
  }
  const hd = Buffer.alloc(128);
  hd.write('DDS ', 0, 'ascii'); hd.writeUInt32LE(124, 4);
  hd.writeUInt32LE(0x1 | 0x2 | 0x4 | 0x1000 | 0x80000, 8);
  hd.writeUInt32LE(h, 12); hd.writeUInt32LE(w, 16); hd.writeUInt32LE(body.length, 20);
  hd.writeUInt32LE(32, 76); hd.writeUInt32LE(0x4, 80); hd.write('DXT1', 84, 'ascii');
  hd.writeUInt32LE(0x1000, 108);
  return Buffer.concat([hd, body]);
}

export function ddsA8R8G8B8Mips(rgba, w, h, levels = 1) {
  const hd = Buffer.alloc(128);
  hd.write('DDS ', 0, 'ascii'); hd.writeUInt32LE(124, 4);
  hd.writeUInt32LE(0x1 | 0x2 | 0x4 | 0x8 | 0x1000 | (levels > 1 ? 0x20000 : 0), 8);
  hd.writeUInt32LE(h, 12); hd.writeUInt32LE(w, 16); hd.writeUInt32LE(w * 4, 20); hd.writeUInt32LE(levels > 1 ? levels : 0, 28);
  hd.writeUInt32LE(32, 76); hd.writeUInt32LE(0x41, 80); hd.writeUInt32LE(32, 88);
  hd.writeUInt32LE(0x00ff0000, 92); hd.writeUInt32LE(0x0000ff00, 96); hd.writeUInt32LE(0x000000ff, 100); hd.writeUInt32LE(0xff000000, 104);
  hd.writeUInt32LE(0x1000 | (levels > 1 ? 0x400008 : 0), 108);
  const parts = [hd];
  let cur = { rgba, w, h };
  for (let l = 0; l < levels; l++) {
    const b = Buffer.alloc(cur.w * cur.h * 4);
    for (let i = 0; i < b.length; i += 4) { b[i] = cur.rgba[i + 2]; b[i + 1] = cur.rgba[i + 1]; b[i + 2] = cur.rgba[i]; b[i + 3] = cur.rgba[i + 3]; }
    parts.push(b);
    if (l + 1 < levels) cur = halve(cur.rgba, cur.w, cur.h);
  }
  return Buffer.concat(parts);
}
