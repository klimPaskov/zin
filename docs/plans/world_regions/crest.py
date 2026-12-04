"""The Hardtmuth crest (worker 6, 22 November 2026; owner answer 133 chose it as the South/East border).
The least-cost path along the high ground (the cost rises with the cube of the height below the box's highest point) from the Reeto
Heights at the rift coast, over the saddle, down the Hardtmuth ridge to the map's south edge; smoothed over 9 px, a point every 15 px.
One trace, on the newest world's heightmap (tools/world/current_world.py; relief E4 with the rebuild pilot's coasts while the map is
rebuilt): hardtmuth_crest.json, the line of the rebuilt map, which pass 13 draws the borders on. hardtmuth_crest_today.json is the
trace of the mod's old heightmap, kept as it was written on 22 November 2026 and no longer rewritten: pass 13 options
(tools/migrations/roster_v2_pass13_options.mjs) judged the old map's states against it. Writes hardtmuth_crest.json beside itself
and WORK/crest_world.png."""
import os, sys, json
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ndi
from skimage.graph import route_through_array
Image.MAX_IMAGE_PIXELS = None
HERE = os.path.dirname(os.path.abspath(__file__)); W = os.environ.get('SCALE_WORK', HERE)
sys.path.insert(0, os.path.join(HERE, '..', '..', '..', 'tools', 'world'))
from current_world import world_path, world_label  # the newest world map

def trace(src, out, png):
    h = np.asarray(Image.open(src).convert('L')).astype(np.float32)
    y0, y1, x0, x1 = 1740, 2560, 3700, 4250
    s = ndi.gaussian_filter(h, 4)[y0:y1, x0:x1]
    land = s > 96
    cost = ((s.max() - s) / (s.max() - s.min())) ** 3 + 0.002
    cost[~land] = 50
    r0 = 1790 - y0; c0 = int(np.argmax(np.where(land[r0, 230:420], s[r0, 230:420], -1))) + 230
    r1 = (y1 - 1) - y0 - 2; c1 = int(np.argmax(s[r1, 230:420])) + 230
    path, _ = route_through_array(cost, (r0, c0), (r1, c1), fully_connected=True, geometric=True)
    p = np.array(path, float)
    sm = np.stack([ndi.uniform_filter1d(p[:, 0], 9), ndi.uniform_filter1d(p[:, 1], 9)], 1)
    poly = [(round(sm[i, 1] + x0), round(sm[i, 0] + y0)) for i in range(0, len(sm), 15)] + [(round(sm[-1, 1] + x0), y1)]
    json.dump(poly, open(os.path.join(HERE, out), 'w'))
    lo, hi = np.percentile(s, 2), np.percentile(s, 99.5)
    g = (np.clip((s - lo) / (hi - lo), 0, 1) * 255).astype(np.uint8)
    im = Image.fromarray(np.stack([g] * 3, -1)); d = ImageDraw.Draw(im)
    d.line([(x - x0, y - y0) for x, y in poly], fill=(255, 0, 0), width=2)
    im.save(os.path.join(W, png)); print(out, len(poly), 'points')

print('terrain:', world_label())
trace(str(world_path('map/heightmap.bmp')), 'hardtmuth_crest.json', 'crest_world.png')
