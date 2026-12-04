"""Flags v3: transparent reference images (line drawings and cut-out banners with an alpha channel) reach the image model as black
fields, which drew dark, glowing flags. This writes each one flattened onto white under docs/plans/flags_v2/references/_flat/
<library>__<name>.png; flagjobs.mjs sends the flattened copy in place of the original. The originals and their manifests are untouched.

  python docs/plans/flags_v2/scripts/flatten_refs.py
"""
import glob
import os

import numpy as np
from PIL import Image

root = 'docs/plans/flags_v2/references'
out = f'{root}/_flat'
os.makedirs(out, exist_ok=True)
n = 0
for f in sorted(glob.glob(f'{root}/*/*.png')):
    if '_flat' in f.replace('\\', '/'):
        continue
    im = Image.open(f)
    if im.mode not in ('RGBA', 'LA', 'P'):
        continue
    rgba = im.convert('RGBA')
    if (np.asarray(rgba)[..., 3] < 255).mean() < 0.01:
        continue
    bg = Image.new('RGBA', rgba.size, (255, 255, 255, 255))
    bg.alpha_composite(rgba)
    lib = os.path.basename(os.path.dirname(f))
    bg.convert('RGB').save(f'{out}/{lib}__{os.path.basename(f)}')
    n += 1
    print(f'{lib}/{os.path.basename(f)}')
print(n, 'flattened')
