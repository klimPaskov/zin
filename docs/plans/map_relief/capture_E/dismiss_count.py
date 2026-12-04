"""Is an event message on a game look's frame, and where to right-click it? python dismiss_count.py <frame.png>
Prints "box yes at X Y (...)" or "box no (...)"; run_look.sh right-clicks X Y, one message per click, and checks the next frame.

Two message looks are known.
- The old box (integration build of 22 November 2026, drive_V7d, drive_E4d): flat dark blue-grey cloth, its empty lower part at
  x 1200 to 1480, y 545 to 630 (mean under 50, std under 14). Right-click at 1340, 515.
- The wide stack (applied build of 24 November 2026, anchor_fail_24nov/d00 to d4): one navy title bar per message ("Word from
  Coldor", "Stabilo", "Gunwyn", "Goldoroth", about 16 rows of navy RGB about 5, 22, 36 each, 50 px apart) over a gold frame, and the
  newest message open below them as a parchment panel (RGB about 242, 214, 176, about 100 rows, y 575 to 680 at four messages).
  The old test misses it (mean 142, std 84). Rows are scanned from y 150 to 880 in the stack's columns: a parchment row is 90 % or
  more parchment-coloured over x 1140 to 1430, a navy row is 90 % or more navy over the bar ends (x 1165 to 1200 and 1370 to 1400,
  clear of the title text). The stack is on the frame when 20 or more parchment rows or 12 or more navy rows are found; the click
  goes to the open parchment panel's middle, or to the lowest title bar when no panel is open. Which message a right-click removes,
  and where the rest of the stack goes, is not measured yet: run_look.sh re-detects on every frame, so a moving stack is followed.
Measured with no false yes on the map frames of drive_E, E2, E3, E4t, E4d, V6d and V7d after their dismissals (prove_boxes.py).
"""
import sys
import numpy as np
from PIL import Image

X0, X1 = 1140, 1430
ENDS = (slice(1165, 1200), slice(1370, 1400))


def parchment(px):
    r, g, b = px[..., 0], px[..., 1], px[..., 2]
    return (r > 215) & (g > 185) & (g < 232) & (b > 145) & (b < 205) & (r - b > 45) & (r - b < 90)


def navy(px):
    r, g, b = px[..., 0], px[..., 1], px[..., 2]
    return (r < 16) & (g > 14) & (g < 34) & (b > 24) & (b < 50)


def box(path):
    a = np.asarray(Image.open(path).convert('RGB')).astype(int)
    old = a[545:630, 1200:1480].astype(float)
    if old.mean() < 50 and old.std() < 14:
        return (1340, 515), f'old box, mean {old.mean():.0f}, std {old.std():.1f}'
    ys = np.arange(150, 880)
    par = parchment(a[150:880, X0:X1]).mean(axis=1) > 0.9
    nav = np.concatenate([navy(a[150:880, s]) for s in ENDS], axis=1).mean(axis=1) > 0.9
    np_, nn = int(par.sum()), int(nav.sum())
    note = f'wide stack test: {np_} parchment rows, {nn} navy rows'
    if np_ >= 20:
        py = ys[par]
        low = py[py > py.max() - 160]                 # the lowest panel (one panel is about 100 rows)
        return ((X0 + X1) // 2, int((low.min() + low.max()) // 2)), note
    if nn >= 12:
        return ((X0 + X1) // 2, int(ys[nav].max()) - 7), note
    return None, note


if __name__ == '__main__':
    pt, note = box(sys.argv[1])
    print(f'box yes at {pt[0]} {pt[1]} ({note})' if pt else f'box no ({note})')
