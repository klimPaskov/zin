"""Redraw check: does the redraw move enough to be seen at 1x (156x210)?

Owner answer 153 rejected ILV v2 as barely changed from round 1. This script measures how far a redraw moves
from the refused version at the game's 1x size, so a redraw that barely moves fails before it is sent.

Usage:
  python docs/plans/portraits_new_realms/compare_redraw.py <before.png> <before_box> <after.png> <after_box> <out.png>
where a box is "x0,y0,x1,y1" in full-resolution source pixels (the crop the tool or the hand crop used).
It writes <out.png>: the two 1x crops side by side, for the reviewer's question, and prints:
  mean_abs_diff   mean absolute difference of the two 1x crops (0-255 grey)
  changed_frac    fraction of 1x pixels whose grey value moved by more than 40

Signals printed (see review_rubric.md item 9): skin warmth (red minus blue over the face; warm brown is high, cool
grey near zero) and eye brightness (99th percentile luminance over the eye band). The pixel-difference numbers do not
separate redraws, because framing moves pixels; they are printed for the record only. The gate is the reviewer's
answer, on the side-by-side 1x crops, to "would the owner see the change he asked for at 1x?"
"""
import sys
import numpy as np
from PIL import Image

W, H = 156, 210


def crop_1x(path, box):
    im = Image.open(path).convert('L')
    x0, y0, x1, y1 = [int(v) for v in box.split(',')]
    return im.crop((x0, y0, x1, y1)).resize((W, H), Image.LANCZOS)


def rgb_1x(path, box):
    im = Image.open(path).convert('RGB')
    x0, y0, x1, y1 = [int(v) for v in box.split(',')]
    return np.asarray(im.crop((x0, y0, x1, y1)).resize((W, H), Image.LANCZOS), dtype=np.float32)


def signals(arr):
    """Two 1x signals that match the owner's asks: skin warmth over the face (red minus blue; warm brown is high,
    cool grey is near zero) and eye brightness (99th percentile luminance over the eye band)."""
    face = arr[60:135, 45:110]
    warmth = float((face[..., 0] - face[..., 2]).mean())
    band = arr[68:84, 40:116]
    lum = 0.299 * band[..., 0] + 0.587 * band[..., 1] + 0.114 * band[..., 2]
    return warmth, float(np.percentile(lum, 99))


def main(argv):
    before, before_box, after, after_box, out = argv[1:6]
    a = crop_1x(before, before_box)
    b = crop_1x(after, after_box)
    da = np.asarray(a, dtype=np.float32)
    db = np.asarray(b, dtype=np.float32)
    diff = np.abs(da - db)
    mean_abs = float(diff.mean())
    changed = float((diff > 40).mean())
    sheet = Image.new('L', (W * 2 + 12, H), 255)
    sheet.paste(a, (0, 0))
    sheet.paste(b, (W + 12, 0))
    sheet = sheet.resize(((W * 2 + 12) * 2, H * 2), Image.NEAREST)
    sheet.save(out)
    wa, ea = signals(rgb_1x(before, before_box))
    wb, eb = signals(rgb_1x(after, after_box))
    print('skin_warmth before %.1f after %.1f (cool grey toward 0)' % (wa, wb))
    print('eye_peak_lum before %.1f after %.1f' % (ea, eb))
    print('mean_abs_diff %.2f' % mean_abs)
    print('changed_frac %.4f' % changed)
    print('wrote', out)
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv))
