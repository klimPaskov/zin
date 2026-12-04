"""Shared helpers for tranche T0 of the Woven World (docs/plans/map_style/proposal.md, 5C.5).

Everything T0 builds goes into a private test overlay, never into the mod tree. A file that replaces one of the game's
takes that file's own 128-byte DDS header (or BMP header and palette, or TGA header) verbatim, so size, pixel format, mip
count and flags equal the file it replaces by construction; `dds_like` fails when the data does not fill the same byte count.

  dxt5_level(rgba)                 one DXT5 level from an (h, w, 4) uint8 array (the lib/map_raster.mjs method, in numpy)
  dds_like(model_path, levels)     a DDS with the model file's header and the given levels (DXT5 or A8R8G8B8 by the header)
  mips_box(rgba, n)                n levels by 2 x 2 box filter (exact per tile for a 4 x 4 atlas of power-of-two tiles)
  bmp8_read / bmp8_write           8-bit palette BMP, header and palette kept
  tga24_read / tga24_write         uncompressed 24-bit TGA, header kept
  to_gamma / to_linear / overlay   the shader's own functions (standardfuncsgfx.fxh 43 to 51 and 159 to 170)
"""
import os, struct
import numpy as np

ZIN = r'C:\Users\klimp\OneDrive\Documents\Paradox Interactive\Hearts of Iron IV\mod\zin'
GAME = r'C:\Program Files (x86)\Steam\steamapps\common\Hearts of Iron IV'
WORK = os.path.join(ZIN, 'docs', 'assets', 'map_style', 't0')            # processed pictures and reports
OVERLAY = os.path.join(ZIN, 'tools', 'acceptance', 'work', 'map-style-t0')   # the test overlay (an ignored working folder)
STAGE = os.path.join(OVERLAY, 'files')                                   # the files the overlay carries, at mod-relative paths
OVERLAY_PLAIN = OVERLAY + '-plain'                                       # the fallback: the same without the patched constants.fxh
STAGE_PLAIN = os.path.join(OVERLAY_PLAIN, 'files')
MAP_W, MAP_H = 5120, 2560
PARIM = (3057, 1460)   # the capital's town marker, map pixels from the top-left (map/unitstacks.txt, province 8577)


def _blocks(a):
    h, w, c = a.shape
    ph, pw = (-h) % 4, (-w) % 4
    if ph or pw: a = np.pad(a, ((0, ph), (0, pw), (0, 0)), mode='edge')
    h, w = a.shape[:2]
    return a.reshape(h // 4, 4, w // 4, 4, c).transpose(0, 2, 1, 3, 4).reshape(-1, 16, c)


def dxt5_level(rgba):
    """One DXT5 level. Alpha: the block's highest and lowest values as the ends of the eight-value ramp. Colour: the block's
    lightest and darkest texels as the ends, c0 > c1 (four-colour mode)."""
    b = _blocks(np.ascontiguousarray(rgba, dtype=np.uint8)).astype(np.int32)
    n = b.shape[0]
    out = np.zeros((n, 16), np.uint8)
    a = b[:, :, 3]
    a0, a1 = a.max(1), a.min(1)
    out[:, 0], out[:, 1] = a0, a1
    k = np.arange(1, 7)
    ramp = np.concatenate([a0[:, None], a1[:, None], np.rint(((7 - k)[None, :] * a0[:, None] + k[None, :] * a1[:, None]) / 7).astype(np.int32)], 1)
    ai = np.abs(ramp[:, None, :] - a[:, :, None]).argmin(2).astype(np.uint64)
    ai[a0 == a1] = 0
    bits = np.zeros(n, np.uint64)
    for p in range(16): bits |= ai[:, p] << np.uint64(3 * p)
    for j in range(6): out[:, 2 + j] = ((bits >> np.uint64(8 * j)) & np.uint64(255)).astype(np.uint8)
    lum = b[:, :, 0] * 2 + b[:, :, 1] * 5 + b[:, :, 2]
    r = np.arange(n)
    hi, lo = b[r, lum.argmax(1), :3], b[r, lum.argmin(1), :3]
    to565 = lambda c: ((c[:, 0] >> 3) << 11) | ((c[:, 1] >> 2) << 5) | (c[:, 2] >> 3)
    c0, c1 = to565(hi), to565(lo)
    sw = c0 < c1
    c0, c1 = np.where(sw, c1, c0), np.where(sw, c0, c1)
    def from565(c):
        r_, g_, b_ = (c >> 11) & 31, (c >> 5) & 63, c & 31
        return np.stack([(r_ << 3) | (r_ >> 2), (g_ << 2) | (g_ >> 4), (b_ << 3) | (b_ >> 2)], 1)
    e0, e1 = from565(c0), from565(c1)
    pal = np.stack([e0, e1, np.rint((2 * e0 + e1) / 3).astype(np.int32), np.rint((e0 + 2 * e1) / 3).astype(np.int32)], 1)
    d = ((pal[:, None, :, :] - b[:, :, None, :3]) ** 2).sum(3)
    ci = d.argmin(2).astype(np.uint32)
    ci[c0 == c1] = 0
    cb = np.zeros(n, np.uint32)
    for p in range(16): cb |= ci[:, p] << np.uint32(2 * p)
    out[:, 8], out[:, 9] = c0 & 255, c0 >> 8
    out[:, 10], out[:, 11] = c1 & 255, c1 >> 8
    for j in range(4): out[:, 12 + j] = ((cb >> np.uint32(8 * j)) & np.uint32(255)).astype(np.uint8)
    return out.tobytes()


def dxt5_decode(data, w, h):
    """Decode one DXT5 level (for the round-trip check and the offline composite)."""
    bw, bh = max(1, (w + 3) // 4), max(1, (h + 3) // 4)
    blk = np.frombuffer(data, np.uint8, bw * bh * 16).reshape(-1, 16).astype(np.int64)
    n = blk.shape[0]
    a0, a1 = blk[:, 0], blk[:, 1]
    k = np.arange(1, 7)
    ramp = np.concatenate([a0[:, None], a1[:, None], np.rint(((7 - k)[None, :] * a0[:, None] + k[None, :] * a1[:, None]) / 7).astype(np.int64)], 1)
    bits = sum(blk[:, 2 + j] << (8 * j) for j in range(6))
    al = np.stack([np.take_along_axis(ramp, ((bits >> (3 * p)) & 7)[:, None], 1)[:, 0] for p in range(16)], 1)
    c0, c1 = blk[:, 8] | (blk[:, 9] << 8), blk[:, 10] | (blk[:, 11] << 8)
    def from565(c):
        r_, g_, b_ = (c >> 11) & 31, (c >> 5) & 63, c & 31
        return np.stack([(r_ << 3) | (r_ >> 2), (g_ << 2) | (g_ >> 4), (b_ << 3) | (b_ >> 2)], 1)
    e0, e1 = from565(c0), from565(c1)
    pal = np.stack([e0, e1, np.rint((2 * e0 + e1) / 3).astype(np.int64), np.rint((e0 + 2 * e1) / 3).astype(np.int64)], 1)
    cb = sum(blk[:, 12 + j] << (8 * j) for j in range(4))
    px = np.stack([pal[np.arange(n), (cb >> (2 * p)) & 3] for p in range(16)], 1)
    out = np.concatenate([px, al[:, :, None]], 2).reshape(bh, bw, 4, 4, 4).transpose(0, 2, 1, 3, 4).reshape(bh * 4, bw * 4, 4)
    return out[:h, :w].astype(np.uint8)


def mips_box(rgba, n):
    """n levels, each the 2 x 2 box mean of the one before (a side never falls under 1)."""
    out = [np.ascontiguousarray(rgba, dtype=np.uint8)]
    for _ in range(n - 1):
        a = out[-1].astype(np.float32)
        h, w = a.shape[:2]
        if h > 1: a = (a[0:h - h % 2:2] + a[1:h:2]) / 2
        if w > 1: a = (a[:, 0:w - w % 2:2] + a[:, 1:w:2]) / 2
        out.append(np.rint(a).astype(np.uint8))
    return out


def dds_header(path):
    b = open(path, 'rb').read(128)
    assert b[:4] == b'DDS ', path
    h, w = struct.unpack_from('<2I', b, 12)
    mips = struct.unpack_from('<I', b, 28)[0]
    fourcc = b[84:88]
    bits = struct.unpack_from('<I', b, 88)[0]
    return dict(raw=b, w=w, h=h, mips=max(1, mips), fourcc=fourcc, bits=bits, size=os.path.getsize(path))


def dds_like(model_path, levels):
    """A DDS whose header is the model file's, with `levels` as its mip levels ((h, w, 4) RGBA arrays, largest first).
    Fails unless the level count, sizes and total byte count equal the model's."""
    hd = dds_header(model_path)
    assert len(levels) == hd['mips'], (model_path, len(levels), hd['mips'])
    assert levels[0].shape[:2] == (hd['h'], hd['w']), (model_path, levels[0].shape)
    parts = [hd['raw']]
    for lv in levels:
        if hd['fourcc'] == b'DXT5': parts.append(dxt5_level(lv))
        else:
            assert hd['bits'] == 32 and hd['fourcc'] == b'\0\0\0\0', (model_path, hd['fourcc'])
            parts.append(np.ascontiguousarray(lv[:, :, [2, 1, 0, 3]], dtype=np.uint8).tobytes())   # B G R A in the file
    data = b''.join(parts)
    assert len(data) == hd['size'], (model_path, len(data), hd['size'])
    return data


def dds_read_top(path):
    """The top level of a DXT5 or A8R8G8B8 DDS as RGBA."""
    hd = dds_header(path)
    b = open(path, 'rb').read()
    if hd['fourcc'] == b'DXT5': return dxt5_decode(b[128:], hd['w'], hd['h'])
    a = np.frombuffer(b, np.uint8, hd['w'] * hd['h'] * 4, 128).reshape(hd['h'], hd['w'], 4)
    return a[:, :, [2, 1, 0, 3]].copy()


def bmp8_read(path):
    """An 8-bit palette BMP: (indices top-down (h, w), head bytes up to the pixel data)."""
    b = open(path, 'rb').read()
    assert b[:2] == b'BM' and struct.unpack_from('<H', b, 28)[0] == 8 and struct.unpack_from('<I', b, 30)[0] == 0, path
    off = struct.unpack_from('<I', b, 10)[0]
    w, h = struct.unpack_from('<2i', b, 18)
    assert h > 0
    stride = (w + 3) // 4 * 4
    a = np.frombuffer(b, np.uint8, stride * h, off).reshape(h, stride)[::-1, :w].copy()
    return a, b[:off], len(b)


def bmp8_write(idx, head, total):
    h, w = idx.shape
    stride = (w + 3) // 4 * 4
    rows = np.zeros((h, stride), np.uint8)
    rows[:, :w] = idx[::-1]
    data = head + rows.tobytes()
    assert len(data) <= total and total - len(data) < 4, (len(data), total)
    return data + b'\0' * (total - len(data))


def bmp8_palette(head):
    off = 14 + struct.unpack_from('<I', head, 14)[0]
    return np.frombuffer(head, np.uint8, 256 * 4, off).reshape(256, 4)[:, [2, 1, 0]].copy()


def tga24_read(path):
    b = open(path, 'rb').read()
    idlen, cmap, itype = b[0], b[1], b[2]
    w, h, bpp, desc = struct.unpack_from('<2H2B', b, 12)
    assert cmap == 0 and itype == 2 and bpp == 24, (path, cmap, itype, bpp)
    off = 18 + idlen
    a = np.frombuffer(b, np.uint8, w * h * 3, off).reshape(h, w, 3)[:, :, ::-1].copy()   # rows as stored, RGB
    return a, b[:off], b[off + w * h * 3:]


def tga24_write(rgb, head, tail=b''):
    return head + np.ascontiguousarray(rgb[:, :, ::-1], dtype=np.uint8).tobytes() + tail


to_gamma = lambda x: np.power(np.clip(x, 0, None), 0.45)      # standardfuncsgfx.fxh 43
to_linear = lambda x: np.power(np.clip(x, 0, None), 2.2)      # standardfuncsgfx.fxh 48


def overlay(tile_lin, dye_lin, strength):
    """GetOverlay (standardfuncsgfx.fxh 159): both colours linear in, linear out; the branch is on the dye."""
    c, o = to_gamma(tile_lin), to_gamma(dye_lin)
    res = np.where(o < 0.5, 2 * o * c, 1 - 2 * (1 - o) * (1 - c))
    return tile_lin + (to_linear(res) - tile_lin) * strength


def stage_write(rel, data, stage=None):
    p = os.path.join(stage or STAGE, *rel.split('/'))
    os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, 'wb').write(data)
    return p
