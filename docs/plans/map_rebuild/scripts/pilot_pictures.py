"""Before and after pictures of the pilot: today's provinces and states on today's heightmap | the pilot's on relief E with its new
coasts. Realm colours are the roster v2 holders; dark lines are realm borders, mid lines state borders, faint lines provinces; rivers
blue. Writes WORK/pictures/*.png at 2 picture px per map px."""
import os, sys, json
import numpy as np
from PIL import Image
from pilot_common import *
from pilot_render import render, realm_labels
OUT = os.path.join(WORK, 'pictures'); os.makedirs(OUT, exist_ok=True)
ids0 = province_ids(); defs = {d['id']: d for d in definitions()}
land0 = cached('land.npy', lambda: np.isin(ids0, [d['id'] for d in defs.values() if d['type'] == 'land']))
st = state_files(); p2s = {p: s for s, v in st.items() for p in v['provinces']}
own = ownership()
h_today = read_gray(os.path.join(ROOT, 'map', 'heightmap.bmp'))
rv_today = np.asarray(Image.open(os.path.join(ROOT, 'map', 'rivers.bmp')))
ids1 = np.load(os.path.join(WORK, 'ids_new.npy')); h1 = np.load(os.path.join(WORK, 'height_new.npy'))
land1 = np.load(os.path.join(WORK, 'land_new.npy')); rv1 = np.load(os.path.join(WORK, 'rivers_new.npy'))
VIEWS = {'isles_west': (300, 2130, 660, 2290), 'sun_north_coast': (440, 2380, 800, 2540), 'wall_kingson': (3190, 1340, 3500, 1730)}
for name, box in (VIEWS.items() if len(sys.argv) < 2 else [(sys.argv[1], VIEWS[sys.argv[1]])]):
    a = render(box, ids0, h_today, land0, p2s, own, rv_today, 3, realm_labels(box, ids0, p2s, own), f'{name}: today')
    b = render(box, ids1, h1, land1, p2s, own, rv1, 3, realm_labels(box, ids1, p2s, own), f'{name}: pilot on relief {RELIEF_NAME}')
    w = Image.new('RGB', (a.width + b.width + 12, a.height), (255, 255, 255)); w.paste(a, (0, 0)); w.paste(b, (a.width + 12, 0))
    w.save(os.path.join(OUT, f'{name}.png')); print(name, w.size)
