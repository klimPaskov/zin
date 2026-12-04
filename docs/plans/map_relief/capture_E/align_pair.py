"""Align two captures of the same step from two boots: python align_pair.py <a.png> <b.png> [out_a.png out_b.png]
The lead, 24 November 2026: the go-to-capital anchor repeats within a few screen px only, so each V6/V7 pair is aligned by its
measured offset and both frames are cropped to their overlap, so the two show the same ground; each sheet states the pair's fit.

The offset is not a pure shift. Nine local shifts (3 by 3 tiles of the map area, phase correlation of the gradient as in
measure_anchor.py) showed a small zoom difference as well: up to about 0.4 % between one boot's anchors and 1.1 % between the V6d
and V7d frames of step 3 (local shifts from +6 px at the left edge to -5 at the right). So b is fitted to a by a scale and a shift
(least squares over the nine tiles), resampled once (bicubic) onto a's pixel grid, and both are cropped to the box where the
resampled b has data. The fit is then measured again on the aligned pair (residual tile shifts, "fit within N px"); a pair is
aligned when that is 1 px or less.
Proof (prove_align in this file's __main__, 24 November 2026): drive_V6d d8 against its four anchor re-sends (one scene) and
tonight's V6d against the V7d frames of 23 November for steps 1 and 3 (two boots): see docs/plans/map_relief/prototype.md, P6.
The mean grey difference over the map area is printed before and after; between two boots what stays is their own difference
(relief, coasts, colours) plus counters and labels, which the game draws at screen size.
"""
import sys
import numpy as np
from PIL import Image
import measure_anchor as m

MAP = (120, 740, 0, 1500)
VIEW = (0, 180, 1480, 900)        # the map view kept on a sheet: x0, y0, x1, y1
TILES = [(y0, x0) for y0 in (130, 330, 530) for x0 in (0, 500, 1000)]
TH, TW = 200, 500


def tile_shifts(A, B):
    """[(cx, cy, dx, dy, peak)] for the nine tiles: b's content lies dx, dy from a's around the tile centre (cx, cy)."""
    out = []
    w = np.outer(np.hanning(TH), np.hanning(TW))
    for y0, x0 in TILES:
        a, b = m.grad(A[y0:y0 + TH, x0:x0 + TW]), m.grad(B[y0:y0 + TH, x0:x0 + TW])
        F = np.fft.fft2((b - b.mean()) * w) * np.conj(np.fft.fft2((a - a.mean()) * w)); r = np.fft.ifft2(F / (abs(F) + 1e-9)).real
        y, x = np.unravel_index(r.argmax(), r.shape)
        out.append((x0 + TW / 2, y0 + TH / 2, int(x - TW if x > TW // 2 else x), int(y - TH if y > TH // 2 else y), float(r.max())))
    return out


def grey(im): return np.asarray(im.convert('L')).astype(float)


def align(pa, pb):
    """(a cropped, b fitted and cropped, info): info has the scale, the shift at the frame centre, the crop box and the fit."""
    a, b = Image.open(pa).convert('RGB'), Image.open(pb).convert('RGB')
    W, H = a.size; cx, cy = W / 2, H / 2
    t = tile_shifts(grey(a), grey(b))
    # b(p + d(p)) shows a(p), d(p) = s + k (p - c): least squares for k (shared by both axes) and s
    X = np.array([[1, 0, x - cx] for x, y, *_ in t] + [[0, 1, y - cy] for x, y, *_ in t], float)
    Y = np.array([dx for _, _, dx, _, _ in t] + [dy for _, _, _, dy, _ in t], float)
    sx, sy, k = np.linalg.lstsq(X, Y, rcond=None)[0]
    f = 1 + k
    # output pixel p of the fitted b is input pixel f p + (s - k c) of b
    bf = b.transform((W, H), Image.AFFINE, (f, 0, sx - k * cx, 0, f, sy - k * cy), resample=Image.BICUBIC)
    # where the fitted b has data: input x in [0, W) for output x in [x0, x1)
    x0, y0 = max(0, int(np.ceil((-(sx - k * cx)) / f))), max(0, int(np.ceil((-(sy - k * cy)) / f)))
    x1, y1 = min(W, int((W - 1 - (sx - k * cx)) / f)), min(H, int((H - 1 - (sy - k * cy)) / f))
    # and to the map view: the top bar and its right-hand panel (above y 180) and the right-hand buttons (x 1480 on) are screen-fixed, so the fitted b would
    # show them scaled and shifted against a's (the test sheet of 24 November 2026); the unit buttons at the bottom and the counters
    # stay, slightly scaled in b's half
    box = (max(x0, VIEW[0]), max(y0, VIEW[1]), min(x1, VIEW[2]), min(y1, VIEW[3]))
    after = tile_shifts(grey(a), grey(bf))
    fit = max(max(abs(dx), abs(dy)) for _, _, dx, dy, _ in after)
    return a.crop(box), bf.crop(box), {'scale': f, 'shift': (round(float(sx), 1), round(float(sy), 1)), 'box': box, 'fit': int(fit),
                                       'tiles_before': [(dx, dy) for _, _, dx, dy, _ in t], 'peak': min(p for *_, p in t), 'bf': bf}


def mapdiff(a, b):
    y0, y1, x0, x1 = MAP
    return float(abs(grey(a)[y0:y1, x0:x1] - grey(b)[y0:y1, x0:x1]).mean())


def caption(info):
    return f"aligned: V6 scaled {100 * (info['scale'] - 1):+.2f} %, shifted {info['shift'][0]:+.0f} {info['shift'][1]:+.0f} px, fit within {info['fit']} px"


if __name__ == '__main__':
    pa, pb = sys.argv[1], sys.argv[2]
    before = mapdiff(Image.open(pa), Image.open(pb))
    ac, bc, info = align(pa, pb)
    print(f"{caption(info)}; map difference {before:.1f} before, {mapdiff(Image.open(pa), info['bf']):.1f} after; "
          f"crop {info['box']}; tile shifts before {info['tiles_before']} (weakest peak {info['peak']:.2f})")
    if len(sys.argv) > 4: ac.save(sys.argv[3]); bc.save(sys.argv[4])
