"""K197: no four provinces may meet at one pixel corner (the map tool's MAP_INVALID_X_CROSSING blocks a write on it).
python xfix.py MAPDIR   (fixes MAPDIR/provinces.bmp in place, header kept) -> prints the crossings found and fixed
A 2 x 2 block of four different provinces is an X crossing. Only crossings the map as it is does not have are fixed (the
mod's own map/provinces.bmp is the baseline). Each is fixed by giving one pixel of the block the province of one of its two
orthogonal neighbours inside the block, choosing the pixel and neighbour so that no province loses its last pixel there and
the province giving the pixel stays one 4-connected piece in a 9 x 9 window; then the block is checked again. Exits 1 if any
new crossing is left."""
import os, struct, sys
import numpy as np
from scipy import ndimage

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))
MAPDIR = sys.argv[1]


def read(path):
    b = open(path, 'rb').read()
    off = struct.unpack_from('<I', b, 10)[0]; w, h = struct.unpack_from('<ii', b, 18); stride = (w * 3 + 3) & ~3
    raw = np.frombuffer(b, np.uint8, abs(h) * stride, off).reshape(abs(h), stride)[:, :w * 3].reshape(abs(h), w, 3)
    a = raw[::-1] if h > 0 else raw
    key = (a[..., 2].astype(np.uint32) << 16) | (a[..., 1].astype(np.uint32) << 8) | a[..., 0]
    return b, off, w, h, stride, key


def crossings(k):
    a, b, c, d = k[:-1, :-1], k[:-1, 1:], k[1:, :-1], k[1:, 1:]
    m = (a != b) & (a != c) & (a != d) & (b != c) & (b != d) & (c != d)
    return set(zip(*np.nonzero(m)))


_, _, _, _, _, base = read(os.path.join(ROOT, 'map', 'provinces.bmp'))
path = os.path.join(MAPDIR, 'provinces.bmp')
b, off, w, h, stride, key = read(path)
old = crossings(base)
new = sorted(crossings(key) - old)
fixed = []
for y, x in new:
    blk = [(y, x), (y, x + 1), (y + 1, x), (y + 1, x + 1)]
    if len({int(key[p]) for p in blk}) < 4: continue          # an earlier fix already broke it
    done = False
    for p in blk:
        py, px = p
        for q in ((py, x if px == x + 1 else x + 1), (y if py == y + 1 else y + 1, px)):   # its two orthogonal neighbours in the block
            v, u = int(key[p]), int(key[q])
            y0, y1, x0, x1 = max(0, py - 4), min(key.shape[0], py + 5), max(0, px - 4), min(key.shape[1], px + 5)
            win = key[y0:y1, x0:x1].copy(); win[py - y0, px - x0] = u
            m = win == v
            if m.sum() == 0: continue                          # never take a province's last pixel here
            if ndimage.label(m)[1] > ndimage.label(key[y0:y1, x0:x1] == v)[1]: continue
            key[p] = u; done = True; fixed.append([int(px), int(py), v, u]); break
        if done: break
left = sorted(crossings(key) - old)
rows = np.zeros((abs(h), w, 3), np.uint8)
rows[..., 0] = key & 255; rows[..., 1] = (key >> 8) & 255; rows[..., 2] = key >> 16
if h > 0: rows = rows[::-1]
buf = np.zeros((abs(h), stride), np.uint8); buf[:, :w * 3] = rows.reshape(abs(h), w * 3)
out = bytearray(b); out[off:off + abs(h) * stride] = buf.tobytes(); open(path, 'wb').write(bytes(out))
print(f'{len(old)} crossings on the map as it is; {len(new)} new found, {len(fixed)} fixed, {len(left)} left {left[:5]}')
sys.exit(1 if left else 0)
