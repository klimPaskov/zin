"""Small relief features from a list (owner answer 244, 27 November 2026): python relief_features.py <features.json> [--out DIR]

The owner wants the small terrain of his original map in the heightmap: short ridges and hill lines that wall in small realms and
make their borders, small ranges between valleys, landmark peaks, and small isles and isle chains. The world-build lane surveys his
map and writes the list; this script lays it over a base heightmap (default the amplified pilot heightmap,
SCR/world/heightmap_E4A_pilot.bmp) and writes, into the output folder only (default SCR/world/features/):
  heightmap.bmp, world_normal.bmp, colormap_V6.dds, colormap_V7.dds   the four relief layers, made as pilot_relief.py makes them
  changed.png                                                          white where a height changed (full size, for the province cut)
  report.json                                                          per feature: px raised, new land px, highest point, whether
                                                                       an isle touches other land, rivers crossed; and the hashes
  preview_<id>.jpg                                                     the base and the result side by side, hill-shaded, per feature

Format (features.json), every coordinate in map pixels of map/provinces.bmp as an image viewer shows it (x 0 to 5119 east, y 0 to
2559 from the TOP edge down; the map wraps east to west), heights on the final heightmap scale (sea level 95; lowland 96 to 108;
hills about 110 to 140; mountains 140 to 250; the Wall of Aenor's crest is about 200 to 230):
{
  "base": "optional path, default SCR/world/heightmap_E4A_pilot.bmp",
  "features": [
    {"id": "purple_mountain", "kind": "peak", "at": [x, y], "radius": 30, "height": 215, "note": "label on the owner's map"},
    {"id": "kunhrim_wall", "kind": "ridge", "points": [[x, y], [x, y], ...], "width": 14, "height": 150,
     "taper": 0.2, "note": "..."},
    {"id": "nether_road_3", "kind": "isle", "polygon": [[x, y], ...], "height": 120, "note": "..."},
    {"id": "nether_road", "kind": "isle_chain", "points": [[x, y], ...], "radius": 5, "spacing": 18, "height": 112}
  ]
}
- peak: a mountain of the given radius (px from the summit to where it meets the ground) and summit height; spurs and gullies from
  ridged noise, so it is not a cone. On sea it stays under water unless "island": true.
- ridge: a crest along the polyline; width is its full base width in px, height its crest height. The crest wanders sideways up to
  about half its width, rises and falls by saddles and knolls along its length (to about 78 % in the saddles) and tapers to the
  ground over "taper" (share of the length, default 0.2) at both ends; the sides carry spurs and gullies. A ridge
  only lifts land: it never lowers ground, and where it crosses sea it stays under water (an isle is drawn as an isle).
- isle: new land inside the polygon, its coast roughened by about 1.5 px (no speck under 6 px, no hole); it rises from 96 at the shore to "height" at its middle.
  Only sea becomes land. An isle that would come within 3 px of other land is dropped and counted (dropped_touching), so
  isles stand apart; "apart": false lets an isle join a coast on purpose.
- isle_chain: isles of the given radius every "spacing" px along the polyline, each height varied about 10 %, sizes varied 30 %.
- massif: a broad mountain mass inside "polygon": the ground rises over "rim" px (default 40) to "height" and carries long
  broken ridges along "angle" (degrees, 0 east, 90 south) every "spacing" px (default 28) up to "peak"; the edge is broken by
  noise. For a great range drawn as slopes with snow streaks, not a line of single ridges.
Every feature is seeded from its id, so the same list gives the same bytes. Heights never fall: each feature raises the ground to
its own shape where that is higher, so overlapping features merge.
Rivers are not rerouted here: report.json lists the river pixels of rivers_E4.bmp that a feature lifts by more than 6, and those
need rivers_e.py on the final heightmap (or a local fix) before the map is written.
"""
import hashlib, json, os, shutil, sys, zlib
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
from common import SCR, SEA, read_bmp, write_bmp, spectral_noise

NX, NY = 5120, 2560


def seed(fid): return zlib.crc32(fid.encode())


def window(cx, cy, r):
    """Rows and wrapped columns of a square window around (cx, cy)."""
    y0, y1 = max(0, int(cy - r)), min(NY, int(cy + r) + 1)
    xs = np.arange(int(cx - r), int(cx + r) + 1) % NX
    return slice(y0, y1), xs, y0, int(cx - r)


def noise(shape, wl, rng):
    n = max(shape) * 2
    big = spectral_noise((max(64, n), max(64, n)), wl, rng)
    return big[:shape[0], :shape[1]]


def ridged(shape, wl, rng):
    return 1.0 - np.minimum(np.abs(noise(shape, wl, rng)) / 1.6, 1.0)


def polyline_field(pts, ys, xs0, shape):
    """Distance to the polyline and the position along it (0..1) for every pixel of a local window (unwrapped x)."""
    yy, xx = np.mgrid[0:shape[0], 0:shape[1]].astype(np.float32); yy += ys; xx += xs0
    best = np.full(shape, 1e9, np.float32); along = np.zeros(shape, np.float32)
    seg = [np.hypot(*(np.subtract(b, a))) for a, b in zip(pts[:-1], pts[1:])]; tot = sum(seg); acc = 0.0
    for (ax, ay), (bx, by), L in zip(pts[:-1], pts[1:], seg):
        vx, vy = bx - ax, by - ay; t = np.clip(((xx - ax) * vx + (yy - ay) * vy) / max(L * L, 1e-6), 0, 1)
        d = np.hypot(xx - (ax + t * vx), yy - (ay + t * vy)); m = d < best
        best[m] = d[m]; along[m] = (acc + t[m] * L) / max(tot, 1e-6); acc += L
    return best, along


def smooth_in(prof, edge=0.12):
    """0 outside the feature, rising to 1 over its outer edge: the smoothed ground under a feature can sit above the ground in a
    hollow next to it, and without this the hollow would be filled (the first test raised 13,421 px for a 16 px wide ridge)."""
    t = np.clip(prof / edge, 0, 1); return t * t * (3 - 2 * t)


def wander(pts, w, rng):
    """The polyline resampled every 2 px with its crest pushed sideways by smooth noise (up to about 0.45 of the width, over a
    wavelength of four to six widths), so no ridge runs as a straight bar (answer 258: no simple shapes)."""
    P = np.asarray(pts, np.float64); seg = np.hypot(*np.diff(P, axis=0).T); L = np.concatenate([[0], np.cumsum(seg)])
    if L[-1] < 4: return pts
    t = np.arange(0, L[-1] + 1e-9, 2.0); x = np.interp(t, L, P[:, 0]); y = np.interp(t, L, P[:, 1])
    tx, ty = np.gradient(x), np.gradient(y); nrm = np.hypot(tx, ty) + 1e-9; nx_, ny_ = -ty / nrm, tx / nrm
    wl = w * (4 + 2 * rng.random())
    off = np.zeros(len(t))
    for j in range(3):
        fq = (j + 1) / wl; off += np.sin(2 * np.pi * fq * t + rng.random() * 6.28) / (j + 1)
    off *= 0.45 * w / 1.6 * np.sin(np.pi * np.clip(t / L[-1], 0, 1)) ** 0.5   # the ends stay where they were drawn
    return list(zip(x + nx_ * off, y + ny_ * off))


def unwrap(pts, ref):
    """Points moved by whole map widths so they lie next to ref (the map wraps east to west)."""
    return [(x + NX * round((ref - x) / NX), y) for x, y in pts]


def apply(H, f, out_info):
    rng = np.random.default_rng(seed(f['id'])); k = f['kind']
    if k == 'isle_chain':
        pts = unwrap(f['points'], f['points'][0][0]); r = f.get('radius', 5); sp = f.get('spacing', 18)
        seg = [np.hypot(*(np.subtract(b, a))) for a, b in zip(pts[:-1], pts[1:])]
        n = max(1, int(sum(seg) / sp)); centres = []
        for i in range(n + 1):
            d = i * sum(seg) / max(n, 1); acc = 0
            for (ax, ay), (bx, by), L in zip(pts[:-1], pts[1:], seg):
                if d <= acc + L or (ax, ay) == pts[-2]:
                    t = (d - acc) / max(L, 1e-6); centres.append((ax + t * (bx - ax), ay + t * (by - ay))); break
                acc += L
        for j, (cx, cy) in enumerate(centres):
            rr = r * (0.7 + 0.6 * rng.random()); ang = np.linspace(0, 2 * np.pi, 9)[:-1]
            poly = [(cx + rr * (0.75 + 0.5 * rng.random()) * np.cos(a), cy + rr * (0.75 + 0.5 * rng.random()) * np.sin(a)) for a in ang]
            apply(H, {'id': f"{f['id']}#{j}", 'kind': 'isle', 'polygon': poly, 'height': f['height'] * (0.9 + 0.2 * rng.random()), 'apart': f.get('apart', True)}, out_info)
        return
    if k == 'peak':
        cx, cy = f['at']; R = f['radius']; ys, xs, y0, x0 = window(cx, cy, R + 4)
        loc = H[ys][:, xs].astype(np.float32); sh = loc.shape
        yy, xx = np.mgrid[0:sh[0], 0:sh[1]]; d = np.hypot(xx + x0 - cx, yy + y0 - cy)
        # a clear summit with spurs radiating from it (a first try with ridged noise read as a blob, 27 November 2026): the
        # footprint wobbles a little, the flanks carry 5 to 8 spurs whose gullies deepen away from the summit, fine detail is weak
        ang = np.arctan2(yy + y0 - cy, xx + x0 - cx)
        wob = 1 + 0.10 * noise(sh, max(10, R), rng)
        t = np.clip(1 - d / (R * wob), 0, 1)
        nsp = int(rng.integers(5, 9)); sp = 0.5 + 0.5 * np.cos(nsp * ang + rng.random() * 6.28 + 1.2 * noise(sh, max(8, R), rng))
        prof = t ** 1.5 * (1 - 0.45 * (1 - sp) * (1 - t)) * (1 + 0.04 * noise(sh, 4, rng))
        ground = ndi.uniform_filter(loc, 2 * R + 1, mode='nearest')
        tgt = ground + (f['height'] - ground) * prof
        keep_sea = (loc <= SEA) & (not f.get('island', False))
        new = np.where(keep_sea, loc, loc + np.maximum(0, tgt - loc) * smooth_in(prof))
    elif k == 'ridge':
        pts = wander(unwrap(f['points'], f['points'][0][0]), f['width'], rng); xs_all = [p[0] for p in pts]; ys_all = [p[1] for p in pts]
        w = f['width']; m = w + 6; cx = (min(xs_all) + max(xs_all)) / 2; cy = (min(ys_all) + max(ys_all)) / 2
        r = max(max(xs_all) - min(xs_all), max(ys_all) - min(ys_all)) / 2 + m
        ys, xs, y0, x0 = window(cx, cy, r); loc = H[ys][:, xs].astype(np.float32); sh = loc.shape
        d, along = polyline_field(pts, y0, x0, sh)
        tp = f.get('taper', 0.2); end = np.minimum(along, 1 - along) / max(tp, 1e-6)
        # the crest rises and falls along the ridge: saddles and knolls (a first try kept it within 8 % and read as a bar)
        saddle = np.interp(along, np.linspace(0, 1, 9), 0.78 + 0.22 * rng.random(9))
        crest_var = saddle * (1 + 0.10 * noise(sh, max(10, w * 2), rng))
        half = (w / 2) * (1 + 0.25 * noise(sh, max(6, w), rng))
        t = np.clip(1 - d / np.maximum(half, 1), 0, 1)
        spur = 0.45 + 0.55 * ridged(sh, max(4, w / 2), rng)
        prof = (t ** 1.3) * (spur + (1 - spur) * t ** 2) * np.clip(end, 0, 1) ** 0.7
        ground = ndi.uniform_filter(loc, max(3, int(w * 2) | 1), mode='nearest')
        tgt = ground + (f['height'] * crest_var - ground) * prof
        new = np.where(loc <= SEA, loc, loc + np.maximum(0, tgt - loc) * smooth_in(prof))
    elif k == 'massif':
        # a broad mountain mass (the lead, 27 November 2026: the Magic Mountains drawn as six thin ridges read as scarps; the owner
        # drew a great range of green slopes with snow streaks): the ground inside a natural outline rises over `rim` px to
        # `height`, and long broken ridges run along `angle` (degrees, the streaks' direction on the map, 0 east, 90 south) up to
        # `peak`, the ridged noise stretched `stretch` times along the streaks; ridge lines break and wander, nothing is straight
        pts = unwrap(f['polygon'], f['polygon'][0][0]); xs_all = [p[0] for p in pts]; ys_all = [p[1] for p in pts]
        cx = (min(xs_all) + max(xs_all)) / 2; cy = (min(ys_all) + max(ys_all)) / 2
        r = max(max(xs_all) - min(xs_all), max(ys_all) - min(ys_all)) / 2 + 10
        ys, xs, y0, x0 = window(cx, cy, r); loc = H[ys][:, xs].astype(np.float32); sh = loc.shape
        from PIL import ImageDraw
        im = Image.new('L', (sh[1], sh[0]), 0); ImageDraw.Draw(im).polygon([(x - x0, y - y0) for x, y in pts], fill=255)
        inside = np.asarray(im) > 0
        sd = ndi.distance_transform_edt(inside) - ndi.distance_transform_edt(~inside)
        rim = f.get('rim', 40)
        sd = sd + 0.35 * rim * noise(sh, max(30, rim * 2), rng)                        # a natural, broken edge
        t = np.clip(sd / rim, 0, 1); t = t * t * (3 - 2 * t)
        # ridged noise stretched along the streaks: long ridges that break and branch naturally (a first try with a regular
        # grid of crests warped by noise read as worm-like swirls); a coarse octave for the main ridges, a fine one for spurs
        from scipy.ndimage import map_coordinates
        a = np.radians(f.get('angle', 120)); ca, sa = np.cos(a), np.sin(a)
        yy, xx = np.mgrid[0:sh[0], 0:sh[1]].astype(np.float32)
        u = xx * ca + yy * sa; v = -xx * sa + yy * ca                                   # u along the streaks, v across
        st = f.get('stretch', 4.0); wl = f.get('spacing', 28)
        relief = np.zeros(sh, np.float32)
        for scale, weight in ((1.0, 0.7), (0.4, 0.3)):
            n = int(max(sh) * 1.6) + 64
            field = ridged((n, n), max(5, wl * scale), rng)
            cu, cv = u / st, v
            cu -= cu.min() - 8; cv -= cv.min() - 8
            relief += weight * map_coordinates(field, [cv, cu], order=1, mode='wrap')
        relief = np.clip(relief / max(np.percentile(relief, 99), 1e-6), 0, 1) ** 1.2   # the top ridges reach the peak height
        spine = np.clip(0.72 + 0.28 * t * (0.8 + 0.2 * noise(sh, max(80, wl * 6), rng)), 0, 1)   # the range is highest in its middle
        tgt = loc * (1 - t) + (f['height'] + (f.get('peak', f['height'] + 60) - f['height']) * relief * spine) * t
        new = np.where(loc <= SEA, loc, np.maximum(loc, tgt))
    elif k == 'isle':
        pts = unwrap(f['polygon'], f['polygon'][0][0]); xs_all = [p[0] for p in pts]; ys_all = [p[1] for p in pts]
        cx = (min(xs_all) + max(xs_all)) / 2; cy = (min(ys_all) + max(ys_all)) / 2
        r = max(max(xs_all) - min(xs_all), max(ys_all) - min(ys_all)) / 2 + 6
        ys, xs, y0, x0 = window(cx, cy, r); loc = H[ys][:, xs].astype(np.float32); sh = loc.shape
        from PIL import ImageDraw
        im = Image.new('L', (sh[1], sh[0]), 0); ImageDraw.Draw(im).polygon([(x - x0, y - y0) for x, y in pts], fill=255)
        inside = np.asarray(im) > 0
        sd = ndi.distance_transform_edt(inside) - ndi.distance_transform_edt(~inside)   # signed: > 0 inside
        sd = sd + 1.5 * noise(sh, 10, rng)                                               # a rough coast, no specks
        land = ndi.binary_opening(sd > 0.5, iterations=1)
        lab, nlab = ndi.label(land); sizes = ndi.sum(land, lab, range(1, nlab + 1))
        land = np.isin(lab, 1 + np.nonzero(sizes >= 6)[0]); land = ndi.binary_fill_holes(land)   # no isle under 6 px, no holes
        sd = np.where(land, np.maximum(sd, 0.6), sd)
        depth = np.clip(sd / max(sd.max(), 1), 0, 1)
        prof = depth ** 0.8 * (0.75 + 0.25 * ridged(sh, 5, rng))
        tgt = SEA + 1 + (f['height'] - SEA - 1) * prof
        sea = loc <= SEA
        touch = bool((ndi.binary_dilation(land, iterations=3) & ~sea).any())
        out_info['touches_land'] = out_info.get('touches_land', False) or touch
        if touch and f.get('apart', True):
            # an isle must stand apart from other land (a first chain fused with an islet and with Aenor's coast); it is
            # dropped and counted, unless the feature says "apart": false (an isle meant to join a coast)
            out_info['dropped_touching'] = out_info.get('dropped_touching', 0) + 1; return
        new = np.where(sea & land, np.maximum(tgt, SEA + 1), loc)
        out_info['new_land_px'] = out_info.get('new_land_px', 0) + int((sea & land).sum())
    else:
        raise ValueError(f"{f['id']}: unknown kind {k}")
    new = np.clip(np.round(new), 0, 255).astype(np.uint8)
    raised = new > H[ys][:, xs]
    out_info['raised_px'] = out_info.get('raised_px', 0) + int(raised.sum())
    out_info['highest'] = max(out_info.get('highest', 0), int(new[raised].max()) if raised.any() else 0)
    blk = H[ys]; blk[:, xs] = np.maximum(blk[:, xs], new); H[ys] = blk


def hill(H):
    g = ndi.gaussian_filter(H.astype(np.float32), 1.0); gy, gx = np.gradient(g)
    s = np.clip(0.55 + (-gx + -gy) * 0.06, 0, 1); img = np.stack([s * 255] * 3, -1)
    img[H <= SEA] = (60, 90, 140); return img.astype(np.uint8)


def main():
    spec = json.load(open(sys.argv[1], encoding='utf-8'))
    out = sys.argv[sys.argv.index('--out') + 1] if '--out' in sys.argv else os.path.join(SCR, 'world', 'features')
    if os.path.exists(out): shutil.rmtree(out)
    os.makedirs(out)
    base = spec.get('base') or os.path.join(SCR, 'world', 'heightmap_E4A_pilot.bmp')
    hdr, B = read_bmp(base); H = B.copy()
    _, RIV = read_bmp(os.path.join(SCR, 'rivers_E4.bmp'))
    rep = {'base': base, 'base_sha256': hashlib.sha256(open(base, 'rb').read()).hexdigest(), 'features': []}
    for f in spec['features']:
        before = H.copy(); info = {'id': f['id'], 'kind': f['kind']}
        apply(H, f, info)
        lift = H.astype(int) - before
        info['rivers_crossed_px'] = int(((RIV < 254) & (lift > 6)).sum())
        rep['features'].append(info)
        ys, xs = np.nonzero(lift)
        if len(ys):
            cx = int(np.median(xs)); cy = int(np.median(ys)); r = int(max(np.ptp(ys), min(np.ptp(xs), NX // 4)) / 2 + 40)
            ysl, xsl, *_ = window(cx, cy, r)
            a = Image.fromarray(hill(B[ysl][:, xsl])); b = Image.fromarray(hill(H[ysl][:, xsl]))
            s = 512 / max(a.size); a = a.resize((int(a.size[0] * s), int(a.size[1] * s)), Image.NEAREST); b = b.resize(a.size, Image.NEAREST)
            c = Image.new('RGB', (a.size[0] * 2 + 8, a.size[1]), (0, 0, 0)); c.paste(a, (0, 0)); c.paste(b, (a.size[0] + 8, 0))
            c.save(os.path.join(out, f"preview_{f['id']}.jpg"), quality=85)
    write_bmp(hdr, os.path.join(out, 'heightmap.bmp'), H)
    Image.fromarray(((H != B) * 255).astype(np.uint8)).save(os.path.join(out, 'changed.png'))
    rep['changed_px'] = int((H != B).sum()); rep['new_land_px'] = int(((B <= SEA) & (H > SEA)).sum())
    if '--heightmap-only' in sys.argv:                     # region_picture.py needs only the heightmap
        json.dump(rep, open(os.path.join(out, 'report.json'), 'w'), indent=1); return
    # the other three layers, as pilot_relief.py makes them
    import pilot_relief as PR
    hdr_n, N = PR.world_normal(H.astype(np.float32)); write_bmp(hdr_n, os.path.join(out, 'world_normal.bmp'), N)
    PR.colormaps(H, out)
    for n in ('heightmap.bmp', 'world_normal.bmp', 'colormap_V6.dds', 'colormap_V7.dds'):
        rep[n] = hashlib.sha256(open(os.path.join(out, n), 'rb').read()).hexdigest()
    json.dump(rep, open(os.path.join(out, 'report.json'), 'w'), indent=1); print(json.dumps(rep, indent=1))


if __name__ == '__main__':
    main()
