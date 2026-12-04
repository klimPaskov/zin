"""K197: the land under the Great Wall. python wall_terrain.py -> docs/assets/zin-map/borders_k197/wall_terrain.png and wall_terrain.json
A crop of the game map round Kingson and the Wall (BOX): the heightmap as relief, province edges grey, realm borders black, the
province pairs joined by an impassable adjacency red (the Wall as the game has it), the geography model's Wall polyline yellow,
and the crest lines of the heightmap cyan (the method of docs/plans/map_style/t0 and k177: the smoothed height RISE above both
sides SIDE px away, thinned, lines of at least MIN_LEN px). It also reports, along the Wall polyline, how far the strongest
crest within BAND px lies from the line, which says whether the land has its own crest for the Wall to follow."""
import csv, json, os, re
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
from skimage.morphology import skeletonize

Image.MAX_IMAGE_PIXELS = None
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..', '..'))
OUT = os.path.join(ROOT, 'docs', 'assets', 'zin-map', 'borders_k197')
BOX = (3120, 980, 3600, 1900)
RISE, SIDE, MIN_LEN, BAND = 15, 12, 40, 70
x0, y0, x1, y1 = BOX
os.makedirs(OUT, exist_ok=True)
hm = np.asarray(Image.open(os.path.join(ROOT, 'map', 'heightmap.bmp')))[y0:y1, x0:x1].astype(np.float32)
im = np.asarray(Image.open(os.path.join(ROOT, 'map', 'provinces.bmp')).convert('RGB'))[y0:y1, x0:x1].astype(np.uint32)
key = (im[:, :, 0] << 16) | (im[:, :, 1] << 8) | im[:, :, 2]
cid, ptype = {}, {}
for r in csv.reader(open(os.path.join(ROOT, 'map', 'definition.csv'), encoding='utf-8', errors='replace'), delimiter=';'):
    if len(r) >= 5 and r[0].isdigit(): cid[(int(r[1]) << 16) | (int(r[2]) << 8) | int(r[3])] = int(r[0]); ptype[int(r[0])] = r[4]
ks = np.array(sorted(cid)); vs = np.array([cid[k] for k in ks])
ids = vs[np.clip(np.searchsorted(ks, key.ravel()), 0, len(vs) - 1)].reshape(key.shape)
land = np.isin(ids, [p for p, t in ptype.items() if t == 'land'])
own = {}
for f in os.listdir(os.path.join(ROOT, 'history', 'states')):
    if not f[:1].isdigit(): continue
    t = open(os.path.join(ROOT, 'history', 'states', f), encoding='utf-8-sig').read(); o = re.search(r'\bowner\s*=\s*(\w+)', t)
    for p in re.search(r'provinces\s*=\s*\{([^}]*)\}', t).group(1).split(): own[int(p)] = o.group(1) if o else None
oc = {}
oimg = np.vectorize(lambda p: oc.setdefault(own.get(int(p)), len(oc) + 1) if ptype.get(int(p)) == 'land' else 0)(ids)
imp = set()
for r in csv.reader(open(os.path.join(ROOT, 'map', 'adjacencies.csv'), encoding='utf-8', errors='replace'), delimiter=';'):
    if len(r) > 2 and r[0].isdigit() and r[1].isdigit() and r[2] == 'impassable': imp.add((min(int(r[0]), int(r[1])), max(int(r[0]), int(r[1]))))
geo = json.load(open(os.path.join(ROOT, 'tools', 'content', 'data', 'geography', 'import', 'aoaz.geography.json'), encoding='utf-8'))
wall = [r for r in geo['ranges'] if r['id'] == 'range_great_wall'][0]
poly = np.array([(x * 5120 - x0, y * 2560 - y0) for x, y in wall['path']])
# edges
pe = np.zeros(ids.shape, bool); pe[:, 1:] |= ids[:, 1:] != ids[:, :-1]; pe[1:, :] |= ids[1:, :] != ids[:-1, :]
re_ = np.zeros(ids.shape, bool); re_[:, 1:] |= (oimg[:, 1:] != oimg[:, :-1]) & (oimg[:, 1:] > 0) & (oimg[:, :-1] > 0); re_[1:, :] |= (oimg[1:, :] != oimg[:-1, :]) & (oimg[1:, :] > 0) & (oimg[:-1, :] > 0)
ie = np.zeros(ids.shape, bool)
for A, B, sl in ((ids[:, 1:], ids[:, :-1], (slice(None), slice(1, None))), (ids[1:, :], ids[:-1, :], (slice(1, None), slice(None)))):
    lo, hi = np.minimum(A, B), np.maximum(A, B); m = A != B
    hit = np.zeros(A.shape, bool)
    ys, xs = np.nonzero(m)
    for y, x in zip(ys, xs):
        if (int(lo[y, x]), int(hi[y, x])) in imp: hit[y, x] = True
    ie[sl] |= hit
# crests
sm = ndimage.gaussian_filter(hm, 2)
cr = np.zeros(sm.shape, bool)
for ax in (0, 1): cr |= (sm - np.maximum(np.roll(sm, SIDE, ax), np.roll(sm, -SIDE, ax))) >= RISE
cr &= land
sk = skeletonize(ndimage.binary_closing(cr, iterations=2) & land)
lab, n = ndimage.label(sk, structure=np.ones((3, 3)))
sizes = ndimage.sum(sk, lab, range(1, n + 1))
crest = np.isin(lab, [i + 1 for i, s in enumerate(sizes) if s >= MIN_LEN])
# along the polyline: the distance to the nearest crest pixel, and the height profile across the line
samples = []
for a, b in zip(poly[:-1], poly[1:]):
    L = np.hypot(*(b - a)); u = (b - a) / L; nrm = np.array([-u[1], u[0]])
    for t in np.arange(0, L, 10):
        p = a + u * t
        offs = np.arange(-BAND, BAND + 1)
        pts = p[None, :] + offs[:, None] * nrm[None, :]
        ok = (pts[:, 0] >= 0) & (pts[:, 0] < hm.shape[1]) & (pts[:, 1] >= 0) & (pts[:, 1] < hm.shape[0])
        if not ok.all(): continue
        prof = ndimage.map_coordinates(sm, [pts[:, 1], pts[:, 0]], order=1)
        cr_hits = [o for o, q in zip(offs, pts) if crest[int(q[1]), int(q[0])]]
        samples.append(dict(at=[round(float(p[0] + x0)), round(float(p[1] + y0))], peak_offset_px=int(offs[int(np.argmax(prof))]), peak_height=round(float(prof.max()), 1),
                            line_height=round(float(prof[BAND]), 1), crest_offsets=[int(o) for o in cr_hits][:6]))
po = np.array([s['peak_offset_px'] for s in samples])
rep = dict(box=BOX, params=dict(RISE=RISE, SIDE=SIDE, MIN_LEN=MIN_LEN, BAND=BAND), samples=len(samples),
           peak_offset_px=dict(mean=round(float(np.abs(po).mean()), 1), median=float(np.median(np.abs(po))), p90=float(np.percentile(np.abs(po), 90))),
           share_of_samples_with_a_crest_in_band=round(sum(1 for s in samples if s['crest_offsets']) / len(samples), 2), along=samples,
           impassable_pairs_in_box=int(sum(1 for (a, b) in imp if (ids == a).any() and (ids == b).any())))
json.dump(rep, open(os.path.join(OUT, 'wall_terrain.json'), 'w'), indent=1)
rel = np.clip((sm - 90) / (255 - 90) * 200 + 40, 0, 255).astype(np.uint8)
rgb = np.stack([rel] * 3, 2); rgb[~land] = (40, 60, 95)
rgb[pe & land] = (125, 125, 125); rgb[ndimage.binary_dilation(re_)] = (10, 10, 10)
rgb[ndimage.binary_dilation(ie)] = (230, 40, 40); rgb[ndimage.binary_dilation(crest)] = (40, 220, 230)
img = Image.fromarray(rgb).resize((rgb.shape[1] * 2, rgb.shape[0] * 2), Image.NEAREST)
dr = ImageDraw.Draw(img)
dr.line([tuple(map(float, p * 2)) for p in poly], fill=(255, 220, 0), width=2)
for name, (px, py) in (('Kunhrim gate', (3461, 1472)), ('Organ Coast Road', (3278, 1102)), ('South Pass', (3343, 1766))):
    dr.ellipse([(px - x0) * 2 - 6, (py - y0) * 2 - 6, (px - x0) * 2 + 6, (py - y0) * 2 + 6], outline=(255, 255, 255), width=2); dr.text(((px - x0) * 2 + 8, (py - y0) * 2 - 6), name, fill=(255, 255, 255))
dr.text((6, 6), 'Heightmap relief; province edges grey; realm borders black; impassable pairs red; Wall polyline yellow; crests cyan', fill=(255, 255, 255))
img.save(os.path.join(OUT, 'wall_terrain.png'))
print(json.dumps({k: v for k, v in rep.items() if k != 'along'}, indent=1))
