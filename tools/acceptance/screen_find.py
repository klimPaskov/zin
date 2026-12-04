#!/usr/bin/env python3
# Find a reference picture in a screenshot (the capture drive's window checks, drive.sh `ensure`, `expect` and `clickon`).
#   screen_find.py <shot.png> <ref.png> <x0> <y0> <x1> <y1> [tolerance]
# Looks for the reference inside the box x0..x1, y0..y1 of the shot (screen pixels) and prints "x y score": the centre of the best place
# and its mean absolute difference per channel (0 = the same pixels, 255 = opposite). Exits 0 when the score is at or under the tolerance
# (default 18), 1 when it is not, 2 on bad input. Pillow only (the Linux side has no numpy): a coarse pass every 2 px of the halved pictures,
# then every pixel within 12 of the best coarse place at full size.
import sys
from PIL import Image, ImageChops, ImageStat

def score(shot, ref, x, y):
    crop = shot.crop((x, y, x + ref.width, y + ref.height))
    return sum(ImageStat.Stat(ImageChops.difference(crop, ref)).mean) / 3

def main(a):
    if len(a) < 6: print('usage: screen_find.py shot ref x0 y0 x1 y1 [tolerance]', file=sys.stderr); return 2
    shot, ref = Image.open(a[0]).convert('RGB'), Image.open(a[1]).convert('RGB')
    x0, y0, x1, y1 = (int(v) for v in a[2:6])
    tol = float(a[6]) if len(a) > 6 else 18.0
    x1, y1 = min(x1, shot.width), min(y1, shot.height)
    if x1 - x0 < ref.width or y1 - y0 < ref.height: print('the box is smaller than the reference', file=sys.stderr); return 2
    # coarse: both halved, every 2 px of the halved box
    hs, hr = shot.resize((shot.width // 2, shot.height // 2)), ref.resize((max(1, ref.width // 2), max(1, ref.height // 2)))
    best = None
    for y in range(y0 // 2, (y1 - ref.height) // 2 + 1, 2):
        for x in range(x0 // 2, (x1 - ref.width) // 2 + 1, 2):
            s = score(hs, hr, x, y)
            if best is None or s < best[0]: best = (s, x * 2, y * 2)
    # fine: every pixel within 12 of the coarse best, at full size
    _, bx, by = best
    best = None
    for y in range(max(y0, by - 12), min(y1 - ref.height, by + 12) + 1):
        for x in range(max(x0, bx - 12), min(x1 - ref.width, bx + 12) + 1):
            s = score(shot, ref, x, y)
            if best is None or s < best[0]: best = (s, x, y)
    s, x, y = best
    print(f'{x + ref.width // 2} {y + ref.height // 2} {s:.1f}')
    return 0 if s <= tol else 1

if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
