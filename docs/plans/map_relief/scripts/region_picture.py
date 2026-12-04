"""One region's small-detail features as they will look in the game (owner answer 244, the lead's job of 27 November 2026):
python region_picture.py <features.json> <out.jpg> x0,y0,x1,y1 [--scale 2] [--plain] [--title "..."]
       [--proposals proposals_<region>.json] [--note "a line under the picture" ...]

The features are laid with relief_features.py (the natural outlines the game will get, answer 258: no simple shapes) over the
newest relief (the clean-edge bays heightmap of the pilot root, C:/zmap/relief/world/edge_clean_bays, made from the newest
terrain of tools/world/current_world.py), and the picture shows the result: hill-shaded relief in natural colours (lowland
green-brown, hills and mountains browner and paler with height, sea blue), today's realm borders (thin dark lines) and realm
names from the newest holders, and each feature's name in small type beside it. New land (isles) and raised ground are what
the owner sees as new; nothing is drawn as a symbol. --plain leaves out the feature names. With --before the left half shows
the same box without the features. --proposals draws each proposed small realm (a dotted warm outline round today's
provinces at its place, its name in italics), and each --note adds a line under the picture (the owner's questions).
Water is drawn from the province types (sea and lake provinces still below sea level), so land pixels below sea level, marsh
and lake noise of the old relief, are not shown as blue specks.
"""
import json, os, subprocess, sys, tempfile
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage as ndi

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))
sys.path.insert(0, os.path.join(REPO, 'tools', 'world'))
from current_world import world_holders, world_label, holders_label, world_path   # noqa: E402
from common import read_bmp, SEA   # noqa: E402

BASE = r'C:\zmap\relief\world\edge_clean_bays\heightmap.bmp'
# realm names as the roster writes them (owner answer 269: a picture wrote "Ren North Lands" for R'en; a realm's key may carry
# its region to keep keys unique, its name never does)
DISPLAY = {r['key']: r['name'] for r in json.load(open(os.path.join(REPO, 'docs', 'world', 'roster', 'roster_v2.json'), encoding='utf-8'))['realms']}
SNOW_H =232          # height above which the picture shows snow (climate.py puts lasting snow on summits above 238; a look aid)
NX = 5120


def realm_map():
    """Realm index per pixel from the newest world's provinces, states and holders, and the realm names."""
    import glob, re
    P = np.asarray(Image.open(world_path('map/provinces.bmp')).convert('RGB')).astype(np.int64)
    key = (P[..., 0] << 16) | (P[..., 1] << 8) | P[..., 2]
    c2p = {}
    for line in open(world_path('map/definition.csv'), encoding='utf8', errors='replace'):
        f = line.strip().split(';')
        if len(f) > 3 and f[0].isdigit(): c2p[(int(f[1]) << 16) | (int(f[2]) << 8) | int(f[3])] = int(f[0])
    p2s = {}
    for fn in glob.glob(str(world_path('history/states')) + '/*.txt'):
        s = open(fn, encoding='utf-8-sig', errors='replace').read(); sid = int(re.search(r'\bid\s*=\s*(\d+)', s).group(1))
        m = re.search(r'provinces\s*=\s*\{([^}]*)\}', s)
        for p in (m.group(1).split() if m else []): p2s[int(p)] = sid
    h = world_holders(); names = sorted(set(h.values())); idx = {r: i + 1 for i, r in enumerate(names)}
    uk, inv = np.unique(key, return_inverse=True)
    lut = np.array([idx.get(h.get(p2s.get(c2p.get(int(k), -1), -1)), 0) for k in uk], np.int32)
    prov = np.array([c2p.get(int(k), 0) for k in uk], np.int32)[inv].reshape(key.shape)
    wet = np.zeros(prov.max() + 1, bool)
    for line in open(world_path('map/definition.csv'), encoding='utf8', errors='replace'):
        f = line.strip().split(';')
        if len(f) > 4 and f[0].isdigit() and f[4] in ('sea', 'lake'): wet[int(f[0])] = True
    return lut[inv].reshape(key.shape), names, prov, wet


def shade(H, water=None):
    g = ndi.gaussian_filter(H.astype(np.float32), 1.0); gy, gx = np.gradient(g)
    s = np.clip(0.8 + (-gx - gy) * 0.06, 0.35, 1.35)
    t = np.clip((H.astype(np.float32) - 96) / 140, 0, 1)[..., None]
    low, high = np.array([118, 132, 86], np.float32), np.array([176, 160, 132], np.float32)
    rgb = (low * (1 - t) + high * t) * s[..., None]
    snow = np.clip((H.astype(np.float32) - SNOW_H) / 25, 0, 1)[..., None]                # high ground white, as the game's snow
    rgb = rgb * (1 - snow) + np.array([236, 238, 242], np.float32) * s[..., None] * snow
    rgb[(H <= SEA) if water is None else water] = (58, 86, 128)
    return np.clip(rgb, 0, 255).astype(np.uint8)


def proposal_area(P, wet, at, r=22):
    """A proposed small realm's area: the land province at its place (or the nearest land province) and the land provinces
    round it whose centre lies within r px, one connected piece (answer 251). Provinces are today's; the re-cut decides the
    real borders, so this only shows where and how large."""
    x, y = int(at[0]) % NX, int(at[1]); y0 = max(0, y - 60)
    win = np.take(P[y0:y + 61], np.arange(x - 60, x + 61) % NX, axis=1); land = ~wet[win]
    cy, cx = y - y0, 60
    if not land[cy, cx]:
        _, (iy, ix) = ndi.distance_transform_edt(~land, return_indices=True); cy, cx = iy[cy, cx], ix[cy, cx]
    ids = [i for i in np.unique(win[land]) if i]
    cent = {i: np.argwhere(win == i).mean(0) for i in ids}
    keep = {i for i, c in cent.items() if np.hypot(c[0] - cy, c[1] - cx) <= r} | {win[cy, cx]}
    m = np.isin(win, list(keep)) & land
    lab, _ = ndi.label(m)
    return lab == lab[cy, cx], y0, x - 60


def draw_proposals(props, im, d, boxes, P, wet, x0, y0, x1, y1, sc):
    """Each proposal as a dotted warm outline round its area with its name in italics: a proposal, not one of today's realms."""
    fi = ImageFont.truetype('ariali.ttf', 11 * sc // 2 + 3)
    col = (255, 176, 64)
    for pr in props:
        m, wy0, wx0 = proposal_area(P, wet, pr['at'])
        edge = m & ~ndi.binary_erosion(m)
        for yy, xx in np.argwhere(edge):
            if (xx + yy) % 3 == 2: continue
            gx = ((wx0 + xx - x0) % NX) * sc; gy = (wy0 + yy - y0) * sc
            if 0 <= gx < im.width and 0 <= gy < im.height: d.rectangle((gx, gy, gx + sc - 1, gy + sc - 1), fill=col)
        cyx = np.argwhere(m).mean(0); tx = ((wx0 + cyx[1] - x0) % NX) * sc; ty = (wy0 + cyx[0] - y0) * sc
        for dy in (0, 14, -14, 28, -28, 42, -42):
            bb = d.textbbox((tx, ty + dy), pr['name'], font=fi, anchor='mm')
            if not any(bb[0] < q[2] + 2 and q[0] < bb[2] + 2 and bb[1] < q[3] + 1 and q[1] < bb[3] + 1 for q in boxes): break
        d.text((tx, ty + dy), pr['name'], fill=col, font=fi, anchor='mm', stroke_width=2, stroke_fill=(30, 20, 10)); boxes.append(bb)


def crop(A, x0, y0, x1, y1):
    return np.take(A[y0:y1], np.arange(x0, x1) % NX, axis=1)


def main():
    feat, out, box = sys.argv[1], sys.argv[2], [int(v) for v in sys.argv[3].split(',')]
    sc = int(sys.argv[sys.argv.index('--scale') + 1]) if '--scale' in sys.argv else 2
    title = sys.argv[sys.argv.index('--title') + 1] if '--title' in sys.argv else os.path.basename(feat)
    x0, y0, x1, y1 = box
    spec = json.load(open(feat, encoding='utf-8')); spec['base'] = BASE
    with tempfile.TemporaryDirectory() as td:
        sp = os.path.join(td, 'f.json'); json.dump(spec, open(sp, 'w', encoding='utf-8'))
        r = subprocess.run([sys.executable, os.path.join(HERE, 'relief_features.py'), sp, '--out', os.path.join(td, 'o'), '--heightmap-only'],
                           capture_output=True, text=True, cwd=HERE)
        assert r.returncode == 0, r.stderr[-2000:]
        _, A = read_bmp(os.path.join(td, 'o', 'heightmap.bmp'))
    _, B = read_bmp(BASE)
    L, names, PROV, WET = realm_map()
    font = ImageFont.truetype('arial.ttf', 11 * sc // 2 + 3); fb = ImageFont.truetype('arialbd.ttf', 12 * sc // 2 + 4)
    panels = []
    for H in ((B, A) if '--before' in sys.argv else (A,)):
        Hc = crop(H, x0, y0, x1, y1); Lc = crop(L, x0, y0, x1, y1); Pc = crop(PROV, x0, y0, x1, y1)
        # water: a sea or lake province still below sea level (a new isle rises out of its sea province; land pixels below sea
        # level, marsh and lake noise of the old relief, stay land instead of showing as blue specks: the lead, 27 November)
        wat = WET[Pc] & (Hc <= SEA)
        lab_, n_ = ndi.label(wat); sz_ = np.bincount(lab_.ravel())
        wat &= sz_[lab_] >= 30          # water patches under 30 px are noise of the old relief (the Ilathel specks), drawn as land
        rgb = shade(Hc, wat)
        edge = (Lc != np.roll(Lc, 1, 0)) | (Lc != np.roll(Lc, 1, 1)); edge &= ~wat
        rgb[edge] = (rgb[edge] * 0.45).astype(np.uint8)
        im = Image.fromarray(rgb).resize(((x1 - x0) * sc, (y1 - y0) * sc), Image.LANCZOS); d = ImageDraw.Draw(im)
        boxes = []                                       # every name drawn so far: feature labels move until they clear them
        for i in np.unique(Lc):
            if i == 0: continue
            ys, xs = np.nonzero(Lc == i)
            if len(ys) < 300: continue
            cx, cy = int(np.median(xs)) * sc, int(np.median(ys)) * sc
            t = DISPLAY.get(names[i - 1]) or names[i - 1].replace('_', ' ').title()   # the roster's name: R'en, never "Ren North Lands"
            d.text((cx, cy), t, fill=(255, 250, 235), font=fb, anchor='mm', stroke_width=2, stroke_fill=(40, 35, 30))
            boxes.append(d.textbbox((cx, cy), t, font=fb, anchor='mm'))
        panels.append((im, d, boxes))
    if '--proposals' in sys.argv:
        im, d, boxes = panels[-1]
        draw_proposals(json.load(open(sys.argv[sys.argv.index('--proposals') + 1], encoding='utf-8'))['proposals'], im, d, boxes,
                       PROV, WET, x0, y0, x1, y1, sc)
    if '--plain' not in sys.argv:
        im, d, boxes = panels[-1]
        hit = lambda b: any(b[0] < q[2] + 2 and q[0] < b[2] + 2 and b[1] < q[3] + 1 and q[1] < b[3] + 1 for q in boxes)
        for f in spec['features']:
            pts = f.get('points') or f.get('polygon') or [f['at']]
            px = np.mean([p[0] for p in pts]); py = np.mean([p[1] for p in pts])
            if f['kind'] in ('isle', 'isle_chain'): py = max(p[1] for p in pts) + 6
            label = f.get('label', f['id'].replace('_', ' '))
            if not label: continue
            x, y = ((px - x0) % NX) * sc, (py - y0) * sc
            for dy in (0, 14, -14, 28, -28, 42, -42, 56):
                bb = d.textbbox((x, y + dy), label, font=font, anchor='mt')
                if not hit(bb): break
            d.text((x, y + dy), label, fill=(255, 255, 210), font=font, anchor='mt', stroke_width=2, stroke_fill=(20, 20, 20)); boxes.append(bb)
    W = sum(p[0].width for p in panels) + 8 * (len(panels) - 1)
    f13, fn = ImageFont.truetype('arial.ttf', 13), ImageFont.truetype('arial.ttf', 14)
    probe = ImageDraw.Draw(Image.new('RGB', (1, 1)))

    def wrap(text, font):
        """Lines that fit the picture's width (a narrow region's subtitle was cut at the edge, 27 November 2026)."""
        lines, cur = [], ''
        for w in text.split(' '):
            t = (cur + ' ' + w).strip()
            if probe.textlength(t, font=font) > W - 16 and cur: lines.append(cur); cur = w
            else: cur = t
        return lines + [cur]
    head = [(t, fb, (240, 230, 200)) for t in wrap(title, fb)]
    head += [(t, f13, (200, 195, 180)) for t in wrap(f'Terrain: {world_label()} with the clean edge; realms: {holders_label()}'
                                                      + ('  |  left: today, right: with the features' if '--before' in sys.argv else ''), f13)]
    foot = [t for n in (sys.argv[i + 1] for i, a_ in enumerate(sys.argv) if a_ == '--note') for t in wrap(n, fn)]
    top = 8 + 20 * len(head); Hh = panels[0][0].height + top + 20 * len(foot) + (8 if foot else 0)
    sheet = Image.new('RGB', (W, Hh), (24, 24, 24)); x = 0
    for im, _, _ in panels: sheet.paste(im, (x, top)); x += im.width + 8
    d = ImageDraw.Draw(sheet)
    for k, (t, f, c) in enumerate(head): d.text((8, 4 + 20 * k), t, fill=c, font=f)
    for k, t in enumerate(foot):
        d.text((8, top + panels[0][0].height + 6 + 20 * k), t, fill=(240, 220, 160), font=fn)
    for q in (90, 84, 78, 72, 66):
        sheet.save(out, quality=q, optimize=True)
        if os.path.getsize(out) < 600_000: break
    print(out, sheet.size, os.path.getsize(out))


if __name__ == '__main__':
    main()
