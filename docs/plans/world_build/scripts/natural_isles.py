"""Natural isles for the relief features (owner answer 258: "no simple shapes please"): every small isle, isle chain and islet is grown
from a seeded noise field into an irregular coast with capes and coves, at a size of its own, and written as a dense polygon with its
own height. Deterministic (fixed seeds). Writes the Dead Lands list and the review picture, drawn as the land will look in the game
(the edge-clean heightmap with the isles raised into it, hill-shaded), never as markers.

    python -B natural_isles.py            writes ../features/features_dead_lands.json and ../pictures/features_dead_lands_v3.jpg

The Dead Lands (answers 244, 251, 253, 258, 259, 263, 264):
  - the Death Islands: a ring of islets round the black isle (Khrazael's), of varied sizes;
  - the Road to the Nether: a chain of small isles from Dumoro's south-eastern tip, bending west to the Nether isle where it is
    (answer 263: "(a) Road bends west");
  - the Netherrous Island: a small isle in the south, far to the west of the Nether's isle (answers 259 and 264: "much smaller and
    further west"), with two islets."""
import os, sys, json, math
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage as ndi
import cv2

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))
HEIGHT = r'C:\zmap\relief\world\edge_clean_bays\heightmap.bmp'
SEA = 96

def noise(shape, seed, scales=(2.0, 4.0, 8.0), amps=(0.55, 0.3, 0.15)):
    rng = np.random.default_rng(seed)
    out = np.zeros(shape, np.float32)
    for s, a in zip(scales, amps):
        n = ndi.gaussian_filter(rng.standard_normal(shape).astype(np.float32), s)
        out += a * n / (n.std() + 1e-6)
    return out

def isle(cx, cy, length, width, angle, seed, height=106, rough=0.35):
    """an isle's mask and heights on a local window: an elongated body whose radius is pushed in and out by noise (capes, coves),
    with a domain warp so the coast is not a smooth wobble; height rises inland to `height` with noisy hills."""
    R = int(max(length, width) * 1.1) + 6
    y, x = np.mgrid[-R:R + 1, -R:R + 1].astype(np.float32)
    w1 = noise(x.shape, seed + 1, (3.0, 6.0), (0.7, 0.3)) * max(1.0, width * 0.18)
    w2 = noise(x.shape, seed + 2, (3.0, 6.0), (0.7, 0.3)) * max(1.0, width * 0.18)
    xw, yw = x + w1, y + w2
    ca, sa = math.cos(math.radians(angle)), math.sin(math.radians(angle))
    u = (ca * xw + sa * yw) / (length / 2.0); v = (-sa * xw + ca * yw) / (width / 2.0)
    d = np.sqrt(u * u + v * v)
    field = 1.0 - d + rough * noise(x.shape, seed + 3, (1.2, 2.5, 5.0), (0.35, 0.4, 0.25))
    m = field > 0
    lab, n = ndi.label(m)
    if n > 1:   # the body only: the largest piece (small bits nearby are kept as their own islets only when they are wanted)
        sz = ndi.sum(m, lab, range(1, n + 1)); m = lab == (int(np.argmax(sz)) + 1)
    m = ndi.binary_fill_holes(m)
    dist = ndi.distance_transform_edt(m)
    hills = 0.75 + 0.25 * noise(x.shape, seed + 4, (2.0, 4.0), (0.6, 0.4))
    h = np.where(m, SEA + 1 + (height - SEA - 1) * np.clip(dist / max(2.0, dist.max()), 0, 1) ** 0.8 * hills, 0)
    return dict(cx=cx, cy=cy, R=R, mask=m, h=h)

def polygon(it):
    cs, _ = cv2.findContours(it['mask'].astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    c = max(cs, key=cv2.contourArea)
    c = cv2.approxPolyDP(c, 0.6, True).reshape(-1, 2)
    return [[int(it['cx'] - it['R'] + p[0]), int(it['cy'] - it['R'] + p[1])] for p in c]

def stamp(H, it):
    R = it['R']; y0, x0 = it['cy'] - R, it['cx'] - R
    sub = H[y0:y0 + 2 * R + 1, x0:x0 + 2 * R + 1]
    np.maximum(sub, it['h'].astype(H.dtype), out=sub)

def chain(points, seed, size=(3, 9), spacing=16, height=104, jitter=4.0):
    """a chain of isles along a polyline, each of its own size, shape and turn, set a little off the line, some in pairs"""
    rng = np.random.default_rng(seed)
    pts = np.array(points, np.float32)
    seg = np.sqrt(((pts[1:] - pts[:-1]) ** 2).sum(1)); total = float(seg.sum())
    out, t, i = [], 0.0, 0
    while t <= total:
        k = int(np.searchsorted(np.cumsum(seg), t, side='right')); k = min(k, len(seg) - 1)
        t0 = float(np.cumsum(seg)[k] - seg[k]); f = (t - t0) / max(1e-6, seg[k])
        p = pts[k] + f * (pts[k + 1] - pts[k]); dvec = (pts[k + 1] - pts[k]) / max(1e-6, seg[k]); nrm = np.array([-dvec[1], dvec[0]])
        p = p + nrm * rng.normal(0, jitter)
        L = float(rng.uniform(*size)); W = L * float(rng.uniform(0.45, 0.85))
        ang = math.degrees(math.atan2(dvec[1], dvec[0])) + float(rng.normal(0, 35))
        out.append(isle(int(p[0]), int(p[1]), L, W, ang, seed * 100 + i, height=height + int(rng.integers(-2, 5))))
        if rng.random() < 0.3:   # a smaller companion islet beside it
            q = p + nrm * rng.choice([-1, 1]) * (L * 0.9 + 2)
            out.append(isle(int(q[0]), int(q[1]), L * 0.45, L * 0.3, ang + 50, seed * 100 + i + 50, height=height - 1))
        t += spacing * float(rng.uniform(0.75, 1.3)); i += 1
    return out

def build():
    H0 = np.asarray(Image.open(HEIGHT).convert('L')).astype(np.float32)
    # the Death Islands: a ring of islets round Khrazael's black isle (about 3015, 2340), varied sizes
    ring = []
    rng = np.random.default_rng(2581)
    for i, a in enumerate(np.linspace(0, 2 * math.pi, 9, endpoint=False) + 0.3):
        r = float(rng.uniform(34, 46)); L = float(rng.choice([6, 7, 9, 12, 16, 21]))
        ring.append(isle(int(3016 + r * math.cos(a)), int(2346 + 0.9 * r * math.sin(a)), L, L * float(rng.uniform(0.45, 0.8)), float(rng.uniform(0, 180)), 2581 + i * 7, height=103 + int(rng.integers(0, 6))))
    # the Netherrous Island: south, far west of the Nether's isle (which spans about 2845 to 3005 on y 2410 to 2470)
    netherrous = isle(2440, 2462, 20, 11, -18, 2591, height=110, rough=0.42)
    netherrous_islets = [isle(2424, 2474, 5, 3, 30, 2592, 103), isle(2458, 2451, 4, 3, -40, 2593, 103)]
    # (a) the Road bends west from Dumoro's south-eastern tip to today's Nether isle
    road_a = chain([[3204, 2338], [3196, 2392], [3160, 2428], [3100, 2446], [3020, 2448]], 2582, size=(5, 13), spacing=19)
    return H0, ring, netherrous, netherrous_islets, road_a

def variant(H0, base):
    H = H0.copy()
    for it in base: stamp(H, it)
    return H

def shade(H, box, sc):
    x0, y0, x1, y1 = box
    c = H[y0:y1, x0:x1]
    gy, gx = np.gradient(ndi.gaussian_filter(c, 0.8))
    hs = np.clip(0.9 + (-gx - gy) * 0.09, 0.45, 1.35)
    t = np.clip((c - SEA) / 90.0, 0, 1)[..., None]
    low = np.array([118, 122, 92]); high = np.array([176, 160, 132])
    landc = (low * (1 - t) + high * t) * hs[..., None]
    depth = np.clip((SEA - c) / 40.0, 0, 1)[..., None]
    seac = np.array([62, 98, 140]) * (1 - depth) + np.array([36, 64, 104]) * depth
    shore = (c >= SEA - 4) & (c < SEA)
    seac = np.where(shore[..., None], np.array([84, 122, 158]), seac)
    img = np.where((c >= SEA)[..., None], landc, seac)
    im = Image.fromarray(np.clip(img, 0, 255).astype(np.uint8))
    return im.resize(((x1 - x0) * sc, (y1 - y0) * sc), Image.LANCZOS)

def main():
    H0, ring, netherrous, nislets, road_a = build()
    Ha = variant(H0, ring + [netherrous] + nislets + road_a)
    box = (2380, 2180, 3290, 2540); sc = 2
    pa = shade(Ha, box, sc)
    W, Hh = pa.size
    out = Image.new('RGB', (W, Hh + 46), (24, 24, 28)); out.paste(pa, (0, 46))
    d = ImageDraw.Draw(out)
    try: font = ImageFont.truetype('arial.ttf', 22); small = ImageFont.truetype('arial.ttf', 17)
    except OSError: font = small = ImageFont.load_default()
    d.text((12, 10), 'The Dead Lands: the Road bends west to the Nether; the Netherrous Island small, far to the west', fill='white', font=font)
    P = lambda x, y: ((x - box[0]) * sc, 46 + (y - box[1]) * sc)
    for name, (x, y), dx in (('Dumoro', (3060, 2250), -50), ('The Nether', (2925, 2440), -50), ('Netherrous Island', (2440, 2440), -60), ('Death Islands', (3016, 2392), -50), ('Road to the Nether', (3160, 2470), -40)):
        q = P(x, y); d.text((q[0] + dx, q[1] - 10), name, fill='white', font=small, stroke_width=2, stroke_fill='black')
    pic = os.path.join(REPO, 'docs/plans/world_build/pictures/features_dead_lands_v3.jpg')
    out.save(pic, quality=90)
    feats = []
    for i, it in enumerate(ring): feats.append(dict(id=f'death_islands_islet_{i + 1}', kind='isle', polygon=polygon(it), height=int(it['h'].max()), note="an islet of the owner's ring of the Death Islands round the black isle (answers 244, 258)"))
    feats.append(dict(id='netherrous_island', kind='isle', polygon=polygon(netherrous), height=int(netherrous['h'].max()), note="The Netherrous Island, a small isle in the south far to the west of the Nether's isle (answers 253, 259, 264), with a natural coast (answer 258)"))
    for i, it in enumerate(nislets): feats.append(dict(id=f'netherrous_islet_{i + 1}', kind='isle', polygon=polygon(it), height=int(it['h'].max()), note='an islet off the Netherrous Island'))
    for i, it in enumerate(road_a):
        feats.append(dict(id=f'road_to_the_nether_{i + 1}', kind='isle', polygon=polygon(it), height=int(it['h'].max()),
                          note='an isle of the Road to the Nether (answer 244), bending west to the Nether isle where it is (answer 263)'))
    doc = dict(schema=1, owner='docs/plans/world_build/scripts/natural_isles.py; regenerate, never by hand',
               note='The Dead Lands features of answer 244 with natural coasts (answer 258), in the relief features format: isle polygons in game px with a height. The Road to the Nether bends west to the Nether isle where it is (answer 263).',
               features=feats)
    fp = os.path.join(REPO, 'docs/plans/world_build/features/features_dead_lands.json')
    with open(fp, 'w', encoding='utf-8', newline='\n') as f: json.dump(doc, f, ensure_ascii=False, indent=1)
    print(pic, out.size, 'features', len(feats), 'road', len(road_a))
    # the Ember Lands: Mencnon's isle at the owner's label west of Mirolon's peninsula, where the map has open sea (the lore lane,
    # 7428ceee7: an isle-lordship of the western sound, about one normal state)
    menc = isle(3296, 1986, 62, 36, 28, 2601, height=114, rough=0.4)
    mislets = [isle(3262, 2010, 6, 4, 10, 2602, 103), isle(3333, 1964, 5, 3, 60, 2603, 103)]
    ef = [dict(id='mencnon_isle', kind='isle', polygon=polygon(menc), height=int(menc['h'].max()), note="Mencnon's isle in the western sound, west of Mirolon's peninsula (the lore lane, 7428ceee7)")]
    ef += [dict(id=f'mencnon_islet_{i + 1}', kind='isle', polygon=polygon(it), height=int(it['h'].max()), note='an islet off Mencnon') for i, it in enumerate(mislets)]
    fe = os.path.join(REPO, 'docs/plans/world_build/features/features_ember_lands.json')
    with open(fe, 'w', encoding='utf-8', newline='\n') as f:
        json.dump(dict(schema=1, owner='docs/plans/world_build/scripts/natural_isles.py; regenerate, never by hand',
                       note='The Ember Lands features of the world lane in the relief features format: Mencnon\'s isle (the lore lane, 7428ceee7).', features=ef), f, ensure_ascii=False, indent=1)
    print(fe, len(ef))

if __name__ == '__main__':
    main()
