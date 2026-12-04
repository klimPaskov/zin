"""Review picture of the world build's regrowth: base map (left) beside the regrown map (right) over relief E4, realms in roster v2
pass 13e colours (wb_common.ownership), realm borders black, state borders dark, province borders faint, rivers blue, state ids.

    python -B wb_compare.py OUT.jpg x0,y0,x1,y1 [scale] [--after-only] [--no-ids]
Reads WORK/ids.npy (the base, cached by wb_common.province_ids) and WORK/ids_new.npy (world_regrow.py)."""
import os, sys, hashlib
import numpy as np
from scipy import ndimage as ndi
from PIL import Image, ImageDraw, ImageFont
from wb_common import *

a = sys.argv[1:]
out = a[0]; x0, y0, x1, y1 = [int(v) for v in a[1].split(',')]
sc = int(a[2]) if len(a) > 2 and a[2].isdigit() else 2
after_only = '--after-only' in a; no_ids = '--no-ids' in a
ids0 = np.load(os.path.join(WORK, 'ids.npy'))[y0:y1, x0:x1]
ids1 = np.load(os.path.join(WORK, 'ids_new.npy'))[y0:y1, x0:x1] if os.path.exists(os.path.join(WORK, 'ids_new.npy')) else ids0
defs = {d['id']: d for d in definitions()}
st = state_files(); p2s = {p: s for s, v in st.items() for p in v['provinces']}
own = ownership()
MAXID = max(defs) + 2
P2S = np.full(MAXID, -1, np.int32)
for p, s in p2s.items(): P2S[p] = s
land_ids = np.array([i for i, d in defs.items() if d['type'] == 'land'])
H_ = heightmap_E().astype(np.float32)[y0:y1, x0:x1]
gy, gx = np.gradient(ndi.gaussian_filter(H_, 1.0))
shade = np.clip(0.8 + (-gx - gy) * 0.05, 0.35, 1.3)
RVf = rivers_E()[y0:y1, x0:x1]
font = None
for f in ('arial.ttf', 'C:/Windows/Fonts/arial.ttf'):
    try: font = ImageFont.truetype(f, 12); break
    except Exception: pass

def colour(k):
    if k in (None, 'wild'): return np.array([205, 200, 188], float)
    h = hashlib.md5(k.encode()).digest(); return np.array([70 + h[0] % 160, 70 + h[1] % 160, 70 + h[2] % 160], float)

def panel(ids):
    land = np.isin(ids, land_ids)
    S = np.where(land, P2S[np.clip(ids, 0, MAXID - 1)], -1)
    realm = np.full(S.shape, '', object)
    keys = {}
    for s in np.unique(S):
        k = 'sea' if s < 0 else own.get(int(s), 'wild') or 'wild'
        keys[int(s)] = k
    R = np.vectorize(lambda s: keys[int(s)])(S)
    img = np.zeros(S.shape + (3,), float)
    for k in np.unique(R):
        m = R == k
        img[m] = [60, 90, 140] if k == 'sea' else colour(k)
    img *= shade[..., None]
    def edges(A):
        e = np.zeros(A.shape, bool); e[:, 1:] |= A[:, 1:] != A[:, :-1]; e[1:, :] |= A[1:, :] != A[:-1, :]; return e
    pe, se, re_ = edges(ids) & land, edges(S), edges(R)
    img[pe] *= 0.82; img[se] *= 0.5
    img[(RVf < 254) & land] = [40, 90, 200]
    img[re_] = [12, 12, 12]
    im = Image.fromarray(np.clip(img, 0, 255).astype(np.uint8)).resize(((x1 - x0) * sc, (y1 - y0) * sc), Image.NEAREST)
    if not no_ids:
        d = ImageDraw.Draw(im)
        for s in np.unique(S):
            if s < 0: continue
            ys, xs = np.nonzero(S == s)
            if len(xs) < 60: continue
            d.text((xs.mean() * sc - 12, ys.mean() * sc - 6), str(s), fill='white', font=font, stroke_width=2, stroke_fill='black')
    return im

ims = [panel(ids1)] if after_only else [panel(ids0), panel(ids1)]
W_ = sum(i.width for i in ims) + 10 * (len(ims) - 1)
canvas = Image.new('RGB', (W_, ims[0].height + 22), (20, 20, 20))
x = 0
for i in ims: canvas.paste(i, (x, 22)); x += i.width + 10
d = ImageDraw.Draw(canvas)
cap = f'Terrain: relief E4 (base {os.path.basename(ROOT)}) | Realms: roster v2 pass 13e | box {x0},{y0} to {x1},{y1}'
d.text((6, 4), ('regrown: ' if after_only else 'left: base   right: regrown   ') + cap, fill='white', font=font)
canvas.save(out, quality=92)
print(out, canvas.size)
