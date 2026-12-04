"""Screen shift between two frames at the same zoom: python measure_anchor.py <a.png> <b.png> [expect_dx expect_dy tolerance]
Prints "shift dx dy (peak p, residual r)": how far b's map content lies from a's (dx east, dy south, screen px). With an expected
shift it also prints "anchor ok" or "anchor off" (either axis further than the tolerance from it).

Used for the anchor of commands4.py --anchored. On 24 November 2026 (anchor_fail_24nov) the Find window's "go to capital" did not
bring back step 3's camera: d4's map lies 111 px lower and 21 px further right than d3's, so the go-to-capital camera stands about
87 map px north and 16 map px west of the measured landing (MID_X 1.29, MID_Y 1.27 screen px per map px). Phase correlation runs
on the gradient magnitude of the map left of the message stack (x 0 to 1060, y 160 to 740), which the unit counters and the stack
do not dominate; the residual is the mean grey difference over the overlap after undoing the shift (near zero when the camera
moved and nothing else did, apart from counters drawn at a fixed screen size).
"""
import sys
import numpy as np
from PIL import Image

Y0, Y1, X0, X1 = 160, 740, 0, 1060


def grey(p): return np.asarray(Image.open(p).convert('L')).astype(float)[Y0:Y1, X0:X1]


def grad(a):
    gy, gx = np.gradient(a); return np.hypot(gx, gy)


def shift(pa, pb):
    a, b = grey(pa), grey(pb)
    ga, gb = grad(a), grad(b)
    w = np.outer(np.hanning(a.shape[0]), np.hanning(a.shape[1]))
    F = np.fft.fft2((gb - gb.mean()) * w) * np.conj(np.fft.fft2((ga - ga.mean()) * w))
    r = np.fft.ifft2(F / (abs(F) + 1e-9)).real
    y, x = np.unravel_index(r.argmax(), r.shape); H, W = r.shape
    dy = int(y - H if y > H // 2 else y); dx = int(x - W if x > W // 2 else x)
    # residual over the overlap: b(y + dy, x + dx) against a(y, x)
    ys, xs = slice(max(0, -dy), H - max(0, dy)), slice(max(0, -dx), W - max(0, dx))
    yb, xb = slice(max(0, dy), H - max(0, -dy)), slice(max(0, dx), W - max(0, -dx))
    res = float(abs(a[ys, xs] - b[yb, xb]).mean())
    return dx, dy, float(r.max()), res


if __name__ == '__main__':
    dx, dy, peak, res = shift(sys.argv[1], sys.argv[2])
    out = f'shift {dx} {dy} (peak {peak:.3f}, residual {res:.1f})'
    if len(sys.argv) > 5:
        ex, ey, tol = (float(v) for v in sys.argv[3:6])
        out += ' anchor ' + ('ok' if abs(dx - ex) <= tol and abs(dy - ey) <= tol else 'off')
    print(out)
