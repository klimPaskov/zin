"""Find the slice of a generated band picture whose two ends meet, so the band repeats with no seam by slicing alone (answer 113).

python band_slice.py BAND.png [MIN MAX] -> prints the best X1 and WIDTH (WIDTH between MIN and MAX px).
The match is taken over the carved leaf row (rows LEAF of the 724-px band pictures), where a break shows; the stone grain is random
and is not matched. Code only measures and slices; nothing is drawn or blended.
"""
import sys
import numpy as np
from PIL import Image
LEAF = (75, 215)
a = np.array(Image.open(sys.argv[1]).convert('L')).astype(np.float32)
lo, hi = (int(sys.argv[2]), int(sys.argv[3])) if len(sys.argv) > 3 else (1437, 1626)
leaf = a[LEAF[0]:LEAF[1]]; W = a.shape[1]; best = None
for x1 in range(0, W - lo - 6):
    for w in range(lo, min(hi + 1, W - x1 - 6)):
        d = float(np.abs(leaf[:, x1:x1 + 6] - leaf[:, x1 + w:x1 + w + 6]).mean())
        if best is None or d < best[0]: best = (d, x1, w)
s = a[:, best[1]:best[1] + best[2]]
print(dict(x1=best[1], width=best[2], leaf_match=round(best[0], 1),
           seam=round(float(np.abs(s[:, -1] - s[:, 0]).mean()), 1), neighbours=round(float(np.abs(np.diff(s, axis=1)).mean()), 1)))
