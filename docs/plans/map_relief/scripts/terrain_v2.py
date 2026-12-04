"""Relief V2: real-looking terrain generated from the owner's ranges (owner answer 270, 27 November 2026: "why is the terrain so
flat and blurry everywhere? And why do the hirolon mountains look so artificial? And why does the magical lands have no
mountains or anything?"; the owner's word on the method: "it has to be dynamic", so no real-world elevation pieces).

    python terrain_v2.py test         the test region: the Magical Lands with the Magic Mountains, and the Hirolon ring
                                      -> SCR/world/terrain_v2_test/ (heightmap crops, before and after pictures)

Relief E4 is built from smooth generated shapes (blurred noise, a torus for Hirolon, swept ridges) and reads soft at game zoom.
V2 keeps where every range stands and how high it rises, and remakes how it looks, in four steps, all deterministic:
1. Uplift. The strength of today's relief (E4A above the lowland, smoothed, its outline broken by noise) says where mountains
   are and how strong; low-frequency noise varies it along each range by 0.55 to 1.15, so a ring or a wall rises and falls,
   with passes where it dips (Hirolon's uniform rim is the worst case). Extra uplift areas (the Magic Mountains, drawn as the
   owner's green outline over the west half of the Magical Lands) add to it.
2. Mountains. Inside the uplift the ground is domain-warped ridged multifractal noise (five octaves, the coarsest about 90 px):
   sharp crests that branch and break like real ranges. A range slant (the Magic Mountains' north-east to south-west) only
   stretches the noise gently (1.5 times), never combs it into streaks.
3. Lowland. Outside the mountains the ground keeps E4A's lowland height (96 to 108) and gains rolling low relief (fBm of about
   3 units at 20 to 60 px), so plains are not a flat smear.
4. Erosion. A droplet hydraulic erosion (numba; each droplet runs downhill, picks up and drops sediment, so channels join into
   dendritic valleys and ridgelines stay sharp) and a thermal pass (slopes steeper than the talus slope slump). Rivers then
   follow the valleys (rivers_e.py on the result).
Sea pixels and the coast never change: land stays at 96 or more, sea keeps its own value, so provinces and states are untouched.
"""
import json, os, sys, time
import numpy as np
from numba import njit
from PIL import Image
from scipy import ndimage as ndi
from common import SCR, SEA, read_bmp, write_bmp, spectral_noise

BASE = os.path.join(SCR, 'world', 'edge_clean_bays', 'heightmap.bmp')
LOW_TOP = 108          # E4A's lowland ceiling: land up to here is lowland


# ------------------------------------------------------------------ noise
def warped_ridged(shape, wl, octaves, rng, stretch=1.0, angle=0.0, warp=0.6):
    """Domain-warped ridged multifractal in 0..1 (sharp, branching crests). stretch > 1 lengthens features along angle."""
    ny, nx = shape
    yy, xx = np.mgrid[0:ny, 0:nx].astype(np.float32)
    a = np.radians(angle); u = xx * np.cos(a) + yy * np.sin(a); v = -xx * np.sin(a) + yy * np.cos(a)
    u = u / stretch
    n = int(max(ny, nx) * 1.2) + 64
    wx = spectral_noise((n, n), wl * 1.5, rng)[:ny, :nx] * wl * warp
    wy = spectral_noise((n, n), wl * 1.5, rng)[:ny, :nx] * wl * warp
    u, v = u + wx, v + wy
    out = np.zeros(shape, np.float32); amp, tot, f = 1.0, 0.0, 1.0
    prev = np.ones(shape, np.float32)
    for o in range(octaves):
        size = int(max(np.ptp(u), np.ptp(v)) * f / 1.0) + 64
        field = spectral_noise((min(size, 4096), min(size, 4096)), wl, rng)
        uu = ((u - u.min()) * f) % field.shape[1]; vv = ((v - v.min()) * f) % field.shape[0]
        s = ndi.map_coordinates(field, [vv, uu], order=1, mode='wrap')
        r = (1 - np.minimum(np.abs(s) / 1.6, 1)) ** 2
        out += amp * r * (0.5 + 0.5 * prev); tot += amp
        prev = r; amp *= 0.5; f *= 2.0
    return out / tot


def fbm(shape, wls, amps, rng):
    ny, nx = shape; n = max(ny, nx) + 64
    return sum(a * spectral_noise((n, n), w, rng)[:ny, :nx] for w, a in zip(wls, amps)).astype(np.float32)


# ------------------------------------------------------------------ erosion
@njit(cache=True)
def _height_grad(H, x, y):
    ny, nx = H.shape
    ix, iy = int(x), int(y); fx, fy = x - ix, y - iy
    if ix < 0 or iy < 0 or ix >= nx - 1 or iy >= ny - 1:
        return 0.0, 0.0, 0.0
    a, b, c, d = H[iy, ix], H[iy, ix + 1], H[iy + 1, ix], H[iy + 1, ix + 1]
    gx = (b - a) * (1 - fy) + (d - c) * fy
    gy = (c - a) * (1 - fx) + (d - b) * fx
    h = a * (1 - fx) * (1 - fy) + b * fx * (1 - fy) + c * (1 - fx) * fy + d * fx * fy
    return h, gx, gy


@njit(cache=True)
def hydraulic(H, fixed, n_drops, seed, inertia=0.08, cap=8.0, min_slope=0.02, deposit=0.2, erode=0.5, evap=0.012,
              gravity=4.0, life=64, radius=1):
    """Droplet erosion (after Hans Beyer's and Sebastian Lague's method). fixed: cells never changed (sea and coast)."""
    np.random.seed(seed)
    ny, nx = H.shape
    # brush
    offs = []; wts = []
    for dy in range(-radius, radius + 1):
        for dx in range(-radius, radius + 1):
            d = (dx * dx + dy * dy) ** 0.5
            if d <= radius:
                offs.append((dy, dx)); wts.append(radius - d)
    wsum = 0.0
    for w in wts: wsum += w
    for k in range(n_drops):
        x = np.random.random() * (nx - 2); y = np.random.random() * (ny - 2)
        if fixed[int(y), int(x)]: continue
        dx_, dy_ = 0.0, 0.0; speed, water, sed = 1.0, 1.0, 0.0
        for step in range(life):
            ix, iy = int(x), int(y); fx, fy = x - ix, y - iy
            h, gx, gy = _height_grad(H, x, y)
            dx_ = dx_ * inertia - gx * (1 - inertia); dy_ = dy_ * inertia - gy * (1 - inertia)
            ln = (dx_ * dx_ + dy_ * dy_) ** 0.5
            if ln == 0: break
            dx_ /= ln; dy_ /= ln
            x += dx_; y += dy_
            if x < 1 or y < 1 or x >= nx - 2 or y >= ny - 2 or fixed[int(y), int(x)]: break
            nh, _, _ = _height_grad(H, x, y)
            dh = nh - h
            c = max(-dh, min_slope) * speed * water * cap
            if sed > c or dh > 0:
                amt = min(dh, sed) if dh > 0 else (sed - c) * deposit
                sed -= amt
                H[iy, ix] += amt * (1 - fx) * (1 - fy); H[iy, ix + 1] += amt * fx * (1 - fy)
                H[iy + 1, ix] += amt * (1 - fx) * fy; H[iy + 1, ix + 1] += amt * fx * fy
            else:
                amt = min((c - sed) * erode, -dh)
                for j in range(len(offs)):
                    yy = iy + offs[j][0]; xx = ix + offs[j][1]
                    if 0 <= yy < ny and 0 <= xx < nx and not fixed[yy, xx]:
                        w = amt * wts[j] / wsum
                        take = min(w, H[yy, xx] - 96.0) if H[yy, xx] > 96.0 else 0.0
                        H[yy, xx] -= take; sed += take
            speed = (max(speed * speed + dh * gravity, 0.0)) ** 0.5
            water *= (1 - evap)


@njit(cache=True)
def thermal(H, fixed, talus, rate, iters):
    ny, nx = H.shape
    for it in range(iters):
        for y in range(1, ny - 1):
            for x in range(1, nx - 1):
                if fixed[y, x]: continue
                h = H[y, x]; best = 0.0; by, bx = 0, 0
                for dy in (-1, 0, 1):
                    for dx in (-1, 0, 1):
                        if dx == 0 and dy == 0: continue
                        d = h - H[y + dy, x + dx]
                        if d > best: best, by, bx = d, dy, dx
                if best > talus and not fixed[y + by, x + bx]:
                    m = rate * (best - talus) * 0.5
                    H[y, x] -= m; H[y + by, x + bx] += m


# ------------------------------------------------------------------ the generator
def generate(H0, extra_uplift=None, seed=270, slant=None, scale=2, iters=800, target=None):
    """Mountains grown by uplift and river incision (uplift_erosion.grow, the stream-power law) at `scale` times the map's
    resolution, then reduced back to it, so valleys narrower than a map pixel still cut sharp ridges. The uplift is today's
    relief strength (E4A above the lowland, its outline broken, varied along each range so rings and walls get passes) plus
    any extra uplift (the Magic Mountains); the result is rescaled so the highest crests of the crop reach `target` (default
    the crop's own E4A peak), lowland keeps E4A's height with rolling low relief, sea and coast never change.
    (Earlier tries kept out: ridged noise alone read as crumpled texture, droplet erosion on it as pitted noise, a fine uplift grain without
    diffusion as an even crumple, strong diffusion as smooth domes.)"""
    import uplift_erosion as UE
    rng = np.random.default_rng(seed)
    H = H0.astype(np.float32); sea = H0 <= SEA; ny, nx = H.shape
    S = scale
    H2 = ndi.zoom(H, S, order=1); sea2 = ndi.zoom(sea.astype(np.uint8), S, order=0).astype(bool)
    nz = lambda wl: spectral_noise((max(H2.shape) + 64,) * 2, wl, rng)[:H2.shape[0], :H2.shape[1]]
    U = np.clip((ndi.gaussian_filter(H2, 3.0) - 112) / 95, 0, 1)
    if extra_uplift is not None: U = np.maximum(U, ndi.zoom(extra_uplift, S, order=1))
    # height varies along a range over long distances only (250 px at this scale), so it rises and falls with passes; shorter
    # variation (a first round used 100 px and a slant grain) left green low patches inside the range and kept the main
    # valleys from organising
    # no short-wave uplift grain: a 16 px grain (round 2) made the river network form at pixel scale everywhere, an even crumpled
    # texture with no main valleys; without it the valleys organise into dendritic networks (sweep2, 28 November 2026)
    U = U * np.clip(0.9 + 0.25 * nz(250), 0.55, 1.15)
    # deep troughs along each range over about 90 px cut passes, so a ring such as Hirolon breaks into natural sections and a range's
    # margin breaks into spurs and lobes instead of one smooth bright flank (sweep3, sweep4). They act only near a range's margin and
    # in narrow ranges, fading to nothing 60 px (2x scale) inside: across a broad massif they made an even field of rounded hummocks
    # (round 4's Magic Mountains), while the interior keeps the long dendritic ridges (sweep5, 29 November 2026)
    tr = np.clip(0.75 + 0.6 * nz(90), 0.03, 1.15)
    w = 1 - np.clip(ndi.distance_transform_edt(U > 0.15) / 60, 0, 1)
    U = U * (1 + (tr - 1) * w)
    U = np.clip(U, 0, None)
    # start roughness at 60 px only seeds where the first valleys run; a little hillslope diffusion (kd 0.01, with K 0.008) rounds
    # pixel bumps while the crests stay sharp (kd 0.05 and above melted the range into smooth domes, sweep1)
    base = np.minimum(H2, LOW_TOP) + 0.6 * nz(60)
    h, A = UE.grow(base, U * 0.5, sea2, iters=iters, K=0.008, kd=0.01)
    h1 = h.reshape(ny, S, nx, S).mean((1, 3))
    low = np.minimum(H, LOW_TOP) + fbm(H.shape, (60, 25, 12), (1.8, 1.0, 0.5), rng)
    rel = np.clip(h1 - np.minimum(H, LOW_TOP), 0, None)
    top = (target if target else float(H0.max())) - LOW_TOP
    k = top / max(np.percentile(rel[rel > 5], 99.5), 1e-6) if (rel > 5).any() else 1.0
    out = np.maximum(low, np.minimum(H, LOW_TOP) + rel * k)
    out = np.where(sea, H, np.clip(out, SEA + 1, 252))
    return out.astype(np.float32)


def polygon_mask(shape, pts, x0, y0, rim, rng):
    from PIL import ImageDraw
    im = Image.new('L', (shape[1], shape[0]), 0); ImageDraw.Draw(im).polygon([(x - x0, y - y0) for x, y in pts], fill=255)
    inside = np.asarray(im) > 0
    sd = ndi.distance_transform_edt(inside) - ndi.distance_transform_edt(~inside)
    sd = sd + 0.4 * rim * fbm(shape, (rim * 2,), (1.0,), rng)
    t = np.clip(sd / rim, 0, 1); return (t * t * (3 - 2 * t)).astype(np.float32)


def test():
    out = os.path.join(SCR, 'world', 'terrain_v2_test'); os.makedirs(out, exist_ok=True)
    hdr, B = read_bmp(BASE)
    here = os.path.dirname(os.path.abspath(__file__))
    mm = json.load(open(os.path.join(here, '..', 'features', 'features_magical_lands_magic_mountains.json'), encoding='utf-8'))['features'][0]
    jobs = [('magical', (3300, 880, 3900, 1700), mm, (118.0, 1.5)), ('hirolon', (2740, 1400, 3000, 1660), None, None)]
    rec = {}
    for name, (x0, y0, x1, y1), extra, slant in jobs:
        t0 = time.time()
        crop = B[y0:y1, x0:x1]
        ex = None
        if extra:
            ex = polygon_mask(crop.shape, extra['polygon'], x0, y0, 25, np.random.default_rng(7)) * 0.95   # a 60 px rim left a smooth flank band
        N = generate(crop, ex, seed=270, slant=slant, target=(250 if extra else None))
        np.save(os.path.join(out, f'{name}_after.npy'), N); np.save(os.path.join(out, f'{name}_before.npy'), crop.astype(np.float32))
        rec[name] = {'box': [x0, y0, x1, y1], 'seconds': round(time.time() - t0, 1), 'max_before': int(crop.max()), 'max_after': float(N.max()),
                     'coast_unchanged': bool(((crop <= SEA) == (np.round(N) <= SEA)).all())}
        print(name, rec[name])
    json.dump(rec, open(os.path.join(out, 'test.json'), 'w'), indent=1)


if __name__ == '__main__':
    test() if sys.argv[1:2] == ['test'] else print(__doc__)
