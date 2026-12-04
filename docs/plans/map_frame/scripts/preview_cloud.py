"""Check picture of the cloud wall: land colour where land, water colour where sea, lit by the heightmap; the seam in the middle.
python preview_cloud.py TAG [before] -> docs/plans/map_frame/cloud_wall_TAG_preview.jpg (before: the inputs, without the cloud)."""
import os, struct, sys
import numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', '..', 'map_relief', 'scripts'))
from common import SCR, MOD, load_zin, read_bmp, hillshade  # noqa: E402
TAG = sys.argv[1] if len(sys.argv) > 1 else 'E4'; BEFORE = len(sys.argv) > 2
R = 200
def dds(p):
    raw = open(p, 'rb').read(); h, w = struct.unpack_from('<II', raw, 12)
    return np.frombuffer(raw, np.uint8, h * w * 4, 128).reshape(h, w, 4)[..., [2, 1, 0]].astype(np.float32)
a, meta = load_zin(); K = a['K']; ny, nx = K.shape
C = os.path.join(SCR, f'cloud_{TAG}')
E = os.path.join(SCR, f'edge_{TAG}', 'files', 'map', 'terrain', 'colormap_rgb_cityemissivemask_a.dds')
H = read_bmp(os.path.join(SCR, f'heightmap_candidate_{TAG}.bmp') if BEFORE else os.path.join(C, 'heightmap.bmp'))[1].astype(np.float32)
col = dds(E if BEFORE else os.path.join(C, 'files', 'map', 'terrain', 'colormap_rgb_cityemissivemask_a.dds'))
wat = dds(os.path.join(MOD, 'map', 'terrain', 'colormap_water_0.dds') if BEFORE else os.path.join(C, 'files', 'map', 'terrain', 'colormap_water_0.dds'))
up = lambda x: np.repeat(np.repeat(x, 2, 0), 2, 1)
col, wat = up(col), up(wat)
st = lambda x: np.concatenate([x[:, nx - R:], x[:, :R]], 1)
H, col, wat, land = st(H), st(col), st(wat), st(K == 1)
land = land & (H >= 95)   # land under the sea level draws as water, as in the game
sh = hillshade(H, z=4.0); sh = 0.7 + 0.6 * (sh - sh.mean()) / (sh.std() * 3 + 1e-6)
img = np.where(land[..., None], col * sh[..., None], wat)
y0 = 900; pic = Image.fromarray(np.clip(img[y0:y0 + 700], 0, 255).astype(np.uint8))
pic.save(os.path.join(HERE, '..', f'cloud_wall_{TAG}_{"before" if BEFORE else "preview"}.jpg'), quality=88)
print('ok')
