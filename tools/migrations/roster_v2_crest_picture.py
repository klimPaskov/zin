"""The ruling picture of one realm's mountain-line crossing (roster_v2_crests.py): the realm over the relief, the centre line of the
mountains it crosses in red, and its states on the far side outlined in yellow and numbered 1, 2, 3 in the order given. A review picture
for the owner's ruling only.

    python tools/migrations/roster_v2_crest_picture.py HOLDERS.json REALM OUT.jpg --far 1133,1134 [--pad 90] [--scale 3] [--first N]

A realm across the map's east-west seam takes one picture per edge, numbered on with --first.

HOLDERS.json is {"holder": [[state, realm], ...], "names": {...}} as for roster_v2_relief_picture.py.
"""
import json
import subprocess
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage
from skimage.morphology import skeletonize

sys.path.insert(0, str(Path(__file__).resolve().parent))
from roster_v2_corridors import ROOT, state_pixels  # noqa: E402
from roster_v2_crests import MOUNTAIN, MIN_RANGE  # noqa: E402
# the newest world map (tools/world/current_world.py): the map rebuild's terrain while it lives on a scratch root, never the mod's old map/
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/world'))
from current_world import world_path, world_label  # noqa: E402


def main():
    a = sys.argv[1:]
    holders, realm, out = Path(a[0]), a[1], Path(a[2])
    far = [int(x) for x in a[a.index('--far') + 1].split(',')]
    pad = int(a[a.index('--pad') + 1]) if '--pad' in a else 90
    scale = float(a[a.index('--scale') + 1]) if '--scale' in a else 3.0
    doc = json.loads(holders.read_text(encoding='utf8'))
    holder = {int(s): k for s, k in doc['holder']}
    S = state_pixels()
    ys, xs = np.nonzero(np.isin(S, [s for s, k in holder.items() if k == realm and s in far]) | np.isin(S, far))
    x0, x1 = max(int(xs.min()) - pad, 0), min(int(xs.max()) + pad, S.shape[1])
    y0, y1 = max(int(ys.min()) - pad, 0), min(int(ys.max()) + pad, S.shape[0])
    base = out.with_suffix('.base.jpg')
    subprocess.run([sys.executable, str(Path(__file__).resolve().parent / 'roster_v2_relief_picture.py'), str(base), '--holders', str(holders),
                    '--crop', f'{x0},{y0},{x1},{y1}', '--scale', str(scale)], check=True, stdout=subprocess.DEVNULL)
    full = Image.open(base).convert('RGB')
    base.unlink()
    # the map part, without the caption bar under it (the terrain caption), which is pasted back at the end
    mw, mh = int((x1 - x0) * scale), int((y1 - y0) * scale)
    img = full.crop((0, 0, mw, mh))
    # the mountains' centre line, as the crest check draws it
    from PIL import Image as _I
    H = np.array(_I.open(world_path('map/heightmap.bmp')), dtype=np.float32)
    land = S >= 0
    M = ndimage.binary_closing((H >= MOUNTAIN) & land, iterations=2) & land
    lab, n = ndimage.label(M)
    if n:
        size = ndimage.sum(M, lab, range(1, n + 1))
        M = np.isin(lab, 1 + np.nonzero(size >= MIN_RANGE)[0])
    sk = skeletonize(M[y0:y1, x0:x1])
    sk = ndimage.binary_dilation(sk, iterations=1)
    sub = S[y0:y1, x0:x1]
    over = np.array(img)
    def up(mask):
        return np.array(Image.fromarray(mask.astype(np.uint8) * 255).resize(img.size, Image.NEAREST)) > 0
    over[up(sk)] = [220, 40, 40]
    d = ImageDraw.Draw(img)
    img = Image.fromarray(over)
    d = ImageDraw.Draw(img)
    try:
        font = ImageFont.truetype('arialbd.ttf', 28)
    except OSError:
        font = ImageFont.load_default()
    first = int(a[a.index('--first') + 1]) if '--first' in a else 1
    for i, s in enumerate(far, first):
        m = sub == s
        edge = m & ~ndimage.binary_erosion(m)
        e = up(ndimage.binary_dilation(edge, iterations=1))
        arr = np.array(img); arr[e] = [255, 225, 40]; img = Image.fromarray(arr); d = ImageDraw.Draw(img)
        yy, xx = np.nonzero(m)
        cx, cy = xx.mean() * scale, yy.mean() * scale
        d.ellipse([cx - 18, cy - 18, cx + 18, cy + 18], fill=(255, 225, 40), outline=(20, 20, 20), width=2)
        t = str(i); w = d.textlength(t, font=font)
        d.text((cx - w / 2, cy - 16), t, font=font, fill=(20, 20, 20))
    full.paste(img, (0, 0))
    full.save(out, quality=90)
    print('wrote', out, full.size)


if __name__ == '__main__':
    main()
