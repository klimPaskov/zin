"""Did a step move the camera? python frame_changed.py <before.png> <after.png>  (prints "changed yes" or "changed no")

Every look step moves or zooms the camera, so its frame differs from the one before over the whole map. On 1.20 (V6d,
23 November 2026) the game dropped two steps' input entirely around the wrap line (steps 17 and 20: mean difference 0.1 and 0.0 grey
levels), while every step that ran differed by 11 or more. run_look.sh re-sends a step whose frame did not change. The map area
only (y 120 to 740, x 0 to 1500) is compared, so the top bar's clock and the outliner do not count.
"""
import sys
import numpy as np
from PIL import Image


def diff(a, b):
    f = lambda p: np.asarray(Image.open(p).convert('L')).astype(float)[120:740, 0:1500]
    return float(abs(f(a) - f(b)).mean())


if __name__ == '__main__':
    d = diff(sys.argv[1], sys.argv[2])
    print(f'changed {"yes" if d > 2 else "no"} (mean difference {d:.1f})')
