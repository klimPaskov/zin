"""Before and after crops of ports the pilot's coast growth left a bay for (worker 6, 22 November 2026).
python pilot_port_crops.py BEFORE_DIR PORT [PORT ...]
  BEFORE_DIR holds an earlier build's ids_new.npy, height_new.npy, land_new.npy and rivers_new.npy; the after side is WORK's.
  Writes WORK/pictures/port_<id>.png: the earlier build | this build, around the port's province, at 4 picture px per map px,
  the naval-base province ringed in white."""
import os, sys
import numpy as np
from PIL import Image, ImageDraw
from pilot_common import *
from pilot_render import render, realm_labels
B = sys.argv[1]; ports = [int(x) for x in sys.argv[2:]]
OUT = os.path.join(WORK, 'pictures'); os.makedirs(OUT, exist_ok=True)
st = state_files(); p2s = {p: s for s, v in st.items() for p in v['provinces']}; own = ownership()
def load(d): return [np.load(os.path.join(d, f)) for f in ('ids_new.npy', 'height_new.npy', 'land_new.npy', 'rivers_new.npy')]
sides = [('earlier build', load(B)), ('with the port bay', load(WORK))]
S = 4
for p in ports:
    ys, xs = np.nonzero(sides[1][1][0] == p)
    cx, cy = int(xs.mean()), int(ys.mean())
    box = (cx - 45, cy - 35, cx + 45, cy + 35)
    pics = []
    for title, (ids, h, land, rv) in sides:
        im = render(box, ids, h, land, p2s, own, rv, S, realm_labels(box, ids, p2s, own, min_px=40), f'port {p} (state {p2s.get(p)}): {title}')
        m = ids[box[1]:box[3], box[0]:box[2]] == p
        edge = m & ~np.pad(m, 1)[2:, 1:-1] | m & ~np.pad(m, 1)[:-2, 1:-1] | m & ~np.pad(m, 1)[1:-1, 2:] | m & ~np.pad(m, 1)[1:-1, :-2]
        top = im.height - m.shape[0] * S
        d = ImageDraw.Draw(im)
        for y, x in zip(*np.nonzero(edge)): d.rectangle([x * S, top + y * S, x * S + S - 1, top + y * S + S - 1], outline=(255, 255, 255))
        pics.append(im)
    w = Image.new('RGB', (pics[0].width + pics[1].width + 12, max(i.height for i in pics)), (255, 255, 255))
    w.paste(pics[0], (0, 0)); w.paste(pics[1], (pics[0].width + 12, 0))
    w.save(os.path.join(OUT, f'port_{p}.png')); print(p, box, w.size)
