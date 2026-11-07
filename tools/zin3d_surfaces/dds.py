"""PNG to DXT5 (BC3) DDS with a full mip chain, in pure numpy + PIL.

The shared converter needs texconv, which this machine does not have, and its fallback writes uncompressed BGRA.
HOI4's own model textures are DXT5 with mips, so this encoder writes the same format.
Usage: python dds.py in.png out.dds
"""
import struct, sys
import numpy as np
from PIL import Image


def _blocks(a):
    h, w = a.shape[:2]
    ph, pw = (-h) % 4, (-w) % 4
    if ph or pw:
        a = np.pad(a, ((0, ph), (0, pw), (0, 0)), mode="edge")
    h, w = a.shape[:2]
    return a.reshape(h // 4, 4, w // 4, 4, -1).transpose(0, 2, 1, 3, 4).reshape(-1, 16, a.shape[2])


def _to565(c):
    c = c.astype(np.int32)
    return ((c[..., 0] * 31 + 127) // 255 << 11) | ((c[..., 1] * 63 + 127) // 255 << 5) | ((c[..., 2] * 31 + 127) // 255)


def _from565(v):
    r = (v >> 11) & 31; g = (v >> 5) & 63; b = v & 31
    return np.stack([(r * 255 + 15) // 31, (g * 255 + 31) // 63, (b * 255 + 15) // 31], -1).astype(np.float32)


def encode_level(rgba):
    B = _blocks(rgba.astype(np.uint8))
    n = B.shape[0]
    rgb = B[:, :, :3].astype(np.float32)
    # colour endpoints: inset bounding box
    mx = rgb.max(1); mn = rgb.min(1)
    inset = (mx - mn) / 16.0
    mx = np.clip(mx - inset, 0, 255); mn = np.clip(mn + inset, 0, 255)
    c0 = _to565(np.rint(mx)); c1 = _to565(np.rint(mn))
    swap = c0 < c1
    c0, c1 = np.where(swap, c1, c0), np.where(swap, c0, c1)
    p0 = _from565(c0); p1 = _from565(c1)
    pal = np.stack([p0, p1, (2 * p0 + p1) / 3, (p0 + 2 * p1) / 3], 1)  # n,4,3
    d = ((rgb[:, :, None, :] - pal[:, None, :, :]) ** 2).sum(-1)       # n,16,4
    idx = d.argmin(-1).astype(np.uint32)
    ibits = np.zeros(n, dtype=np.uint32)
    for i in range(16):
        ibits |= idx[:, i] << (2 * i)
    col = np.zeros((n, 8), dtype=np.uint8)
    col[:, 0] = c0 & 255; col[:, 1] = c0 >> 8; col[:, 2] = c1 & 255; col[:, 3] = c1 >> 8
    for k in range(4):
        col[:, 4 + k] = (ibits >> (8 * k)) & 255
    # alpha block
    al = B[:, :, 3].astype(np.float32)
    a0 = al.max(1); a1 = al.min(1)
    ints = np.stack([a0, a1] + [((7 - k) * a0 + k * a1) / 7 for k in range(1, 7)], 1)   # a0>a1 -> 8 value mode
    da = np.abs(al[:, :, None] - ints[:, None, :])
    aidx = da.argmin(-1).astype(np.uint64)
    abits = np.zeros(n, dtype=np.uint64)
    for i in range(16):
        abits |= aidx[:, i] << np.uint64(3 * i)
    alpha = np.zeros((n, 8), dtype=np.uint8)
    alpha[:, 0] = a0.astype(np.uint8); alpha[:, 1] = a1.astype(np.uint8)
    for k in range(6):
        alpha[:, 2 + k] = ((abits >> np.uint64(8 * k)) & np.uint64(255)).astype(np.uint8)
    # when a0 == a1 the 6-value mode would be picked by decoders (a0 <= a1); a0 == a1 gives identical values anyway
    return np.concatenate([alpha, col], 1).tobytes()


def write_dds(path, rgba, mips=True):
    h, w = rgba.shape[:2]
    levels = [rgba]
    im = Image.fromarray(rgba, "RGBA")
    cw, ch = w, h
    while mips and (cw > 1 or ch > 1):
        cw, ch = max(cw // 2, 1), max(ch // 2, 1)
        levels.append(np.array(im.resize((cw, ch), Image.BOX)))
    data = b"".join(encode_level(l) for l in levels)
    flags = 0x1 | 0x2 | 0x4 | 0x1000 | 0x80000 | (0x20000 if len(levels) > 1 else 0)
    hdr = b"DDS " + struct.pack("<7I", 124, flags, h, w, ((w + 3) // 4) * ((h + 3) // 4) * 16, 0, len(levels))
    hdr += b"\0" * 44
    hdr += struct.pack("<2I4s5I", 32, 4, b"DXT5", 0, 0, 0, 0, 0)
    caps = 0x1000 | (0x400000 | 0x8 if len(levels) > 1 else 0)
    hdr += struct.pack("<5I", caps, 0, 0, 0, 0)
    with open(path, "wb") as f:
        f.write(hdr + data)


def png_to_dds(src, dst):
    im = Image.open(src).convert("RGBA")
    write_dds(dst, np.array(im))


if __name__ == "__main__":
    png_to_dds(sys.argv[1], sys.argv[2])
