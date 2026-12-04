"""K197: a political picture of one part of the map, in the realms' own colours on the relief, made offline.
python political.py OUT.png [--box x0,y0,x1,y1] [--scale S] [--maps DIR] [--owners FILE.json] [--title TEXT] [--labels 0]
--maps: a folder with provinces.bmp, heightmap.bmp and adjacencies.csv to use instead of the mod's map/ (a planned redraw);
--owners: a JSON object {province id: tag} laid over the owners of history/states (a planned reassignment).
The relief is a hillshade of the heightmap (light from the north-west) multiplied into the realm colour as the game's political
map mode blends them; the sea is flat blue; realm borders are dark, the impassable province pairs (the Great Wall) a broad
brown-red line; every realm in the box is named at the centre of its largest piece. Nothing in the mod is changed."""
import csv, json, os, re, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage

Image.MAX_IMAGE_PIXELS = None
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..', '..'))
args = sys.argv[1:]
out = args[0]
opt = {args[i]: args[i + 1] for i in range(1, len(args) - 1, 2)}
x0, y0, x1, y1 = map(int, opt.get('--box', '3180,1180,3620,1700').split(','))
S = float(opt.get('--scale', '3'))
MAPS = opt.get('--maps', os.path.join(ROOT, 'map'))


def load(name):
    p = os.path.join(MAPS, name)
    return p if os.path.exists(p) else os.path.join(ROOT, 'map', name)


hm = np.asarray(Image.open(load('heightmap.bmp')).convert('L'))[y0:y1, x0:x1].astype(np.float32)
im = np.asarray(Image.open(load('provinces.bmp')).convert('RGB'))[y0:y1, x0:x1].astype(np.uint32)
key = (im[:, :, 0] << 16) | (im[:, :, 1] << 8) | im[:, :, 2]
cid, ptype = {}, {}
for r in csv.reader(open(os.path.join(ROOT, 'map', 'definition.csv'), encoding='utf-8', errors='replace'), delimiter=';'):
    if len(r) >= 5 and r[0].isdigit(): cid[(int(r[1]) << 16) | (int(r[2]) << 8) | int(r[3])] = int(r[0]); ptype[int(r[0])] = r[4]
ks = np.array(sorted(cid)); vs = np.array([cid[k] for k in ks])
ids = vs[np.clip(np.searchsorted(ks, key.ravel()), 0, len(vs) - 1)].reshape(key.shape)
own = {}
for f in os.listdir(os.path.join(ROOT, 'history', 'states')):
    if not f[:1].isdigit(): continue
    t = open(os.path.join(ROOT, 'history', 'states', f), encoding='utf-8-sig').read(); o = re.search(r'\bowner\s*=\s*(\w+)', t)
    for p in re.search(r'provinces\s*=\s*\{([^}]*)\}', t).group(1).split(): own[int(p)] = o.group(1) if o else None
if '--owners' in opt:
    for p, t in json.load(open(opt['--owners'], encoding='utf-8')).items(): own[int(p)] = t
colour, name = {}, {}
tags = {}
for f in os.listdir(os.path.join(ROOT, 'common', 'country_tags')):
    for l in open(os.path.join(ROOT, 'common', 'country_tags', f), encoding='utf-8-sig'):
        m = re.match(r'\s*(\w{3})\s*=\s*"([^"]+)"', l)
        if m: tags[m.group(1)] = m.group(2)
for t, p in tags.items():
    fp = os.path.join(ROOT, 'common', p)
    if not os.path.exists(fp): continue
    m = re.search(r'^color\s*=\s*(?:rgb\s*)?\{\s*(\d+)\s+(\d+)\s+(\d+)', open(fp, encoding='utf-8-sig').read(), re.M)
    if m: colour[t] = tuple(int(v) for v in m.groups())
    name[t] = os.path.splitext(os.path.basename(p))[0].split(' - ', 1)[-1]
land = np.isin(ids, [p for p, t in ptype.items() if t == 'land'])
tag_of = np.vectorize(lambda p: own.get(int(p)) or '', otypes=[object])(ids)
codes = {t: i + 1 for i, t in enumerate(sorted({t for t in tag_of[land].ravel() if t}))}
oc = np.vectorize(lambda t: codes.get(t, 0))(tag_of).astype(np.int32); oc[~land] = 0
imp = set()
for r in csv.reader(open(load('adjacencies.csv'), encoding='utf-8', errors='replace'), delimiter=';'):
    if len(r) > 2 and r[0].isdigit() and r[1].isdigit() and r[2] == 'impassable': imp.add((min(int(r[0]), int(r[1])), max(int(r[0]), int(r[1]))))
# hillshade, light from the north-west
sm = ndimage.gaussian_filter(hm, 1.2)
gy, gx = np.gradient(sm)
shade = np.clip(0.78 + (-(gx + gy) * 0.06), 0.45, 1.15)
base = np.zeros(hm.shape + (3,), np.float32)
for t, c in codes.items(): base[oc == c] = colour.get(t, (150, 150, 150))
base = base * 0.82 + 255 * 0.18
rgb = base * shade[:, :, None]
rgb[~land] = (52, 84, 120)
rgb = np.clip(rgb, 0, 255).astype(np.uint8)
big = Image.fromarray(rgb).resize((int((x1 - x0) * S), int((y1 - y0) * S)), Image.BICUBIC)
dr = ImageDraw.Draw(big)
# borders as vector segments on the scaled grid: realm borders dark, impassable pairs broad brown-red
H, W = ids.shape
segs_r, segs_i = [], []
for y in range(H):
    for x in range(W):
        p = ids[y, x]
        if x + 1 < W and ids[y, x + 1] != p:
            q = ids[y, x + 1]; s = ((x + 1) * S, y * S, (x + 1) * S, (y + 1) * S)
            if (min(p, q), max(p, q)) in imp: segs_i.append(s)
            elif land[y, x] and land[y, x + 1] and oc[y, x] != oc[y, x + 1]: segs_r.append(s)
        if y + 1 < H and ids[y + 1, x] != p:
            q = ids[y + 1, x]; s = (x * S, (y + 1) * S, (x + 1) * S, (y + 1) * S)
            if (min(p, q), max(p, q)) in imp: segs_i.append(s)
            elif land[y, x] and land[y + 1, x] and oc[y, x] != oc[y + 1, x]: segs_r.append(s)
for s in segs_i: dr.line(s, fill=(120, 30, 20), width=max(3, int(S * 1.6)))
for s in segs_r: dr.line(s, fill=(25, 22, 20), width=max(1, int(S * 0.7)))
try: font = ImageFont.truetype('arialbd.ttf', int(11 + S * 3))
except OSError: font = ImageFont.load_default()
for t, c in (codes.items() if opt.get('--labels', '1') != '0' else []):
    lab, n = ndimage.label(oc == c)
    if n == 0: continue
    sizes = ndimage.sum(np.ones_like(lab), lab, range(1, n + 1)); k = int(np.argmax(sizes)) + 1
    if sizes[k - 1] < 300: continue
    dist = ndimage.distance_transform_edt(lab == k); cy, cx = np.unravel_index(np.argmax(dist), dist.shape)
    txt = f'{name.get(t, t)} ({t})'
    w_ = dr.textlength(txt, font=font)
    dr.text((cx * S - w_ / 2, cy * S - 8), txt, fill=(15, 12, 10), font=font, stroke_width=2, stroke_fill=(245, 240, 225))
if '--title' in opt:
    dr.text((10, 8), opt['--title'], fill=(15, 12, 10), font=font, stroke_width=2, stroke_fill=(245, 240, 225))
os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
big.save(out)
print(out, big.size, len(segs_r), 'realm-border edges', len(segs_i), 'impassable edges')
