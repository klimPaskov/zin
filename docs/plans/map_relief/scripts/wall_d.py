"""Round 4 pieces for candidate D: the Great Wall of Aenor as a natural range, Kingson as a half circle, the Middle Lands lowland.

Used by relief_d.py. All positions are map pixels (x east, y south).

Owner, 21 November, on C: "too artificial and kingson is supposed to be like half circle not oval and more in the south. And
aenor should still have more complex terrain, right now everything there is just too boring."
His Middle Lands drawing (looked at, not copied) shows Kingson as a D: its straight side is the Gigantic Mountains running
north-north-east to south-south-west, its curved side a thin range bulging east and south; the Wall's own face closes it.
"""
import numpy as np
from scipy import ndimage as ndi
from common import gblur, spectral_noise, ridged, smoothstep, fbm
import spl

# Kingson: the Wall's face is the straight side from KTOP to KSW; the thin ring is a half ellipse bulging east by KB
KTOP, KSW, KB = (3384.0, 1452.0), (3318.0, 1684.0), 80.0
# the Wall's crest, north to south; the stretch from KTOP to KSW is Kingson's straight side
WALL_PTS = [(3290, 1060, 0.45), (3306, 1120, 0.58), (3326, 1195, 0.8), (3348, 1280, 0.92), (3368, 1370, 1.0), (KTOP[0], KTOP[1], 1.02),
            (3351, 1568, 1.0), (KSW[0], KSW[1], 0.96), (3312, 1745, 0.9), (3330, 1805, 0.82)]
WALL_H = 132.0                 # crest height above the plain where the relative height is 1
WALL_HW = 27.0                 # half-width at the foot on Kingson's (east) side
WEST_K = 1.0                   # west flank width factor (candidate E: wider westward only, never into Kingson)
SPUR_K = 1.0                   # west spur length factor
RING_H = 96.0                  # Kingson's ring: lower and thinner than the Wall, above the plateau and the land outside
PLATEAU = 168.0
WIN = (3170, 3540, 1010, 1870) # the window where the Wall and ring are eroded at full resolution
LAST_RING = None
KINGSON_V2 = False             # candidate E4 (lead, 22 Nov: E's Kingson read as compass and ruler): wandering west crest, irregular
                               # eroded rim with saddles and spurs, no concentric bands, a floor drained by streams
RING_H_V2 = 128.0              # E4: the rim stands clearly above the plateau (floor about 168)
CHORD_AMP = 3.0               # how far the Wall's crest wanders along Kingson's side (E4: 11)


def densify(pts, step=6.0):
    out = []
    for (x0, y0, h0), (x1, y1, h1) in zip(pts[:-1], pts[1:]):
        n = max(1, int(np.hypot(x1 - x0, y1 - y0) / step))
        for k in range(n):
            t = k / n
            out.append((x0 + t * (x1 - x0), y0 + t * (y1 - y0), h0 + t * (h1 - h0)))
    out.append(pts[-1])
    return np.array(out, float)


def wandered_crest(rng):
    """The crest wanders east and west by a slow 1-D noise (less along Kingson's straight side, which stays nearly straight)."""
    c = densify(WALL_PTS)
    n = len(c)
    w = ndi.gaussian_filter1d(rng.standard_normal(n), 9) * 3.2 + ndi.gaussian_filter1d(rng.standard_normal(n), 3) * 0.9
    onchord = (c[:, 1] > KTOP[1] - 10) & (c[:, 1] < KSW[1] + 10)
    amp = np.where(onchord, CHORD_AMP, 12.0)
    d = np.gradient(c[:, :2], axis=0); d /= np.linalg.norm(d, axis=1, keepdims=True) + 1e-9
    nrm = np.c_[d[:, 1], -d[:, 0]]
    c[:, :2] += nrm * (w / (np.abs(w).max() + 1e-9))[:, None] * amp[:, None]
    return c


def ring_pts(nseg=40):
    u = np.array(KSW) - np.array(KTOP); a = np.linalg.norm(u) / 2; u /= np.linalg.norm(u)
    nE = np.array([u[1], -u[0]])                                   # points east
    if nE[0] < 0: nE = -nE
    mid = (np.array(KTOP) + np.array(KSW)) / 2
    t = np.linspace(0, np.pi, nseg)
    wob = 1 + 0.07 * np.sin(3.1 * t + 0.7) + 0.05 * np.sin(7.3 * t + 2.1)       # the ring is not a drawn ellipse
    if KINGSON_V2:
        wob = 1 + 0.15 * np.sin(2.2 * t + 0.4) + 0.09 * np.sin(4.6 * t + 1.9) + 0.05 * np.sin(8.7 * t + 0.3) + 0.03 * np.sin(15.1 * t + 2.6)
    p = mid[None, :] + (-a * np.cos(t))[:, None] * u[None, :] + (KB * np.sin(t) * wob)[:, None] * nE[None, :]
    return p, mid, u, nE, a


def seg_dist(X, Y, P):
    """Distance to a polyline P (k x 2) and the index of the nearest segment; X, Y are window arrays."""
    d = np.full(X.shape, 1e9, np.float32); idx = np.zeros(X.shape, np.int32); tt = np.zeros(X.shape, np.float32)
    for i in range(len(P) - 1):
        ax, ay = P[i]; bx, by = P[i + 1]
        vx, vy = bx - ax, by - ay; L2 = max(vx * vx + vy * vy, 1e-6)
        t = np.clip(((X - ax) * vx + (Y - ay) * vy) / L2, 0, 1)
        di = np.hypot(X - ax - t * vx, Y - ay - t * vy)
        m = di < d
        d[m] = di[m]; idx[m] = i; tt[m] = t[m]
    return d, idx, tt


def wall_intent(X, Y, rng):
    """Relative height field (0..~1.1) of the Wall, its spurs and braids, and Kingson's ring, in the window."""
    crest = wandered_crest(rng)
    d, idx, tt = seg_dist(X, Y, crest[:, :2])
    hrel = crest[idx, 2] + (crest[np.minimum(idx + 1, len(crest) - 1), 2] - crest[idx, 2]) * tt
    cx_at = np.interp(Y, crest[:, 1], crest[:, 0])
    west = smoothstep(2, -6, X - cx_at)                                         # 1 on the west flank
    hw = WALL_HW * (1 + (WEST_K - 1) * west) * (1 + 0.28 * spectral_noise(X.shape, 110, rng)) * (0.75 + 0.25 * hrel)   # thickens and thins
    hv = 1 + 0.10 * spectral_noise(X.shape, 70, rng) + 0.07 * spectral_noise(X.shape, 22, rng)  # peaks of different heights
    core = np.clip(1 - d / hw, 0, 1) ** 0.7 * hrel * hv
    I = core.copy()
    # spurs of different lengths on both sides, at different angles
    dirs = np.gradient(crest[:, :2], axis=0); dirs /= np.linalg.norm(dirs, axis=1, keepdims=True) + 1e-9
    kgs = []
    for k in range(22):
        i = int(rng.integers(4, len(crest) - 4))
        side = 1 if rng.random() < 0.5 else -1
        cx, cy, ch = crest[i]
        if KTOP[1] < cy < KSW[1] and side * (-dirs[i, 1]) > 0:            # Kingson's side of the straight face: short spurs only
            L = rng.uniform(10, 22)
        else:
            L = rng.uniform(18, 58) * (SPUR_K if dirs[i, 1] * side > 0 else 1.0)
        ang = np.deg2rad(rng.uniform(55, 95)) * side
        ca, sa = np.cos(ang), np.sin(ang)
        vx, vy = dirs[i, 0] * ca - dirs[i, 1] * sa, dirs[i, 0] * sa + dirs[i, 1] * ca
        bend = rng.normal(0, 0.6)
        pts = np.array([(cx + vx * L * s + (-vy) * bend * L * s * s, cy + vy * L * s + vx * bend * L * s * s) for s in np.linspace(0, 1, 6)])
        ds, si, st = seg_dist(X, Y, pts)
        along = (si + st) / (len(pts) - 1)
        f = rng.uniform(0.45, 0.8) * ch
        hws = rng.uniform(13, 22) * (1 - 0.6 * along)
        I = np.maximum(I, np.clip(1 - ds / hws, 0, 1) ** 0.8 * f * (1 - 0.75 * along))
        kgs.append(pts.tolist())
    # braids: short secondary crests beside the main one
    for k in range(3):
        i0 = int(rng.integers(10, len(crest) - 30)); L = int(rng.integers(10, 18)); off = rng.uniform(14, 22) * (1 if rng.random() < 0.5 else -1)
        seg = crest[i0:i0 + L, :2].copy()
        nr = np.c_[dirs[i0:i0 + L, 1], -dirs[i0:i0 + L, 0]]
        if KTOP[1] < seg[:, 1].mean() < KSW[1]: off = -abs(off)                 # never into Kingson
        seg = seg + nr * off
        db, _, _ = seg_dist(X, Y, seg)
        I = np.maximum(I, np.clip(1 - db / 13.0, 0, 1) ** 0.8 * 0.7 * crest[i0, 2])
    # Kingson's ring: a thin half ellipse
    rp, mid, u, nE, a = ring_pts()
    dr, ri, rt = seg_dist(X, Y, rp)
    rhw = 13.0 * (1 + 0.3 * spectral_noise(X.shape, 50, rng))
    ring = np.clip(1 - dr / rhw, 0, 1) ** 0.8 * (RING_H / WALL_H) * (1 + 0.16 * spectral_noise(X.shape, 24, rng) + 0.08 * spectral_noise(X.shape, 9, rng))
    if KINGSON_V2:
        # height varies along the rim, with two saddles; rim width varies more; short spurs off both sides
        tt_ = (ri + rt) / (len(rp) - 1)
        along = 0.95 + 0.12 * np.sin(2 * np.pi * (1.7 * tt_ + 0.15)) + 0.07 * np.sin(2 * np.pi * (3.9 * tt_ + 0.6))
        sad = 1 - 0.3 * np.exp(-((tt_ - 0.38) / 0.04) ** 2) - 0.25 * np.exp(-((tt_ - 0.74) / 0.035) ** 2)
        rhw2 = 13.0 * (1 + 0.5 * spectral_noise(X.shape, 30, rng))
        ring = np.clip(1 - dr / np.maximum(rhw2, 4), 0, 1) ** 0.9 * (RING_H_V2 / WALL_H) * along * sad * (1 + 0.2 * spectral_noise(X.shape, 14, rng) + 0.1 * spectral_noise(X.shape, 6, rng))
        g2 = np.random.default_rng(int(rng.integers(1 << 30)))
        rd = np.gradient(rp, axis=0); rd /= np.linalg.norm(rd, axis=1, keepdims=True) + 1e-9
        for k in range(0):
            i = int(g2.integers(3, len(rp) - 3)); side = 1 if k % 3 else -1          # two of three spurs point outward
            nrm = np.array([rd[i, 1], -rd[i, 0]]) * side
            L = g2.uniform(18, 46) if side > 0 else g2.uniform(6, 14)
            bend = g2.normal(0, 0.5)
            pts = np.array([rp[i] + nrm * L * s_ + np.array([-nrm[1], nrm[0]]) * bend * L * s_ * s_ for s_ in np.linspace(0, 1, 5)])
            ds, si, st = seg_dist(X, Y, pts)
            along_s = (si + st) / (len(pts) - 1)
            ring = np.maximum(ring, np.clip(1 - ds / (g2.uniform(6, 10) * (1 - 0.6 * along_s)), 0, 1) ** 0.9 * (RING_H / WALL_H) * 0.7 * (1 - 0.7 * along_s))
    global LAST_RING
    LAST_RING = ring
    I = np.maximum(I, ring)
    return I, crest, rp, kgs


def kingson_inside(X, Y, margin=0.0, crest=None):
    rp, mid, u, nE, a = ring_pts()
    if KINGSON_V2 and crest is not None:
        # the floor between the wandering crest and the irregular rim: a polygon, eroded by margin px
        from PIL import Image, ImageDraw
        seg = crest[(crest[:, 1] >= KTOP[1]) & (crest[:, 1] <= KSW[1]), :2]
        poly = np.r_[seg, rp[::-1]]
        x0, y0 = int(X[0, 0]), int(Y[0, 0]); h, w = X.shape
        im = Image.new('L', (w, h), 0); ImageDraw.Draw(im).polygon([(px - x0, py - y0) for px, py in poly], fill=1)
        m = np.array(im, bool)
        if margin > 0:
            m = ndi.distance_transform_edt(m) > margin
        return m
    s = (X - mid[0]) * u[0] + (Y - mid[1]) * u[1]
    q = (X - mid[0]) * nE[0] + (Y - mid[1]) * nE[1]
    return ((s / (a - margin)) ** 2 + (q / (KB - margin)) ** 2 < 1) & (q > 0)


def erode_window(I, rng, steps=140):
    """Uplift and erosion of the Wall's intent at full resolution: drainage valleys that grow downstream, ending at the plain."""
    out = I < 0.015
    h0 = I.astype(np.float64) * 60 + 0.4 * rng.random(I.shape)
    h0[out] = 0
    U = I.astype(np.float64) * 0.5
    U[out] = 0
    h, A, _ = spl.run(h0, U, out, np.full(I.shape, 0.03), steps, m=0.5, kd=0.05)
    ref = gblur(ndi.maximum_filter(h.astype(np.float32), 41), 8)
    e = np.clip(h / np.maximum(ref, 1.0), 0, 1)
    return e, A


def ml_lowland(shape, X, Y, land, d, Af, ML, geo, rng, terr_forest, lake, excl):
    """Middle Lands lowland character: downs, low ridges between rivers, river terraces, scattered hills, the lake basin,
    gentle relief in forests. Returns a height field to add (0 on the west-coast band, Hirolon, the Wall's window)."""
    from PIL import Image, ImageDraw
    ny, nx = shape
    def find(o, id_):
        if isinstance(o, dict):
            if o.get('id') == id_ and 'geometry' in o:
                return o
            o = list(o.values())
        if isinstance(o, list):
            for v in o:
                r = find(v, id_)
                if r is not None:
                    return r
        return None

    def poly(id_):
        r = find(geo, id_)
        im = Image.new('L', (nx, ny), 0)
        ImageDraw.Draw(im).polygon([(x * nx, y * ny) for x, y in r['geometry']['coordinates'][0]], fill=1)
        return np.array(im, bool)
    downs = gblur((poly('plain_konori') | poly('plain_hunhun')).astype(np.float32), 18)
    vale = gblur(poly('plain_vale_of_aenor').astype(np.float32), 18)
    riv = land & (Af > 2500)
    dr = ndi.distance_transform_edt(~riv).astype(np.float32)
    big = land & (Af > 40000)
    drb = ndi.distance_transform_edt(~big).astype(np.float32)
    inter = smoothstep(4, 30, dr)                                      # away from rivers: interfluves
    r1 = ridged(shape, [110, 55, 26], [1.0, 0.6, 0.35], np.random.default_rng(int(rng.integers(1 << 30))))
    r2 = fbm(shape, (160, 60, 24), (1.0, 0.5, 0.25), np.random.default_rng(int(rng.integers(1 << 30))))
    h = np.zeros(shape, np.float32)
    h += downs * (16 + 12 * (r1 - 0.4)) * inter                        # the downs of Konori and Hunhun
    h += (1 - downs) * (5 + 7 * (r1 - 0.45) + 2.5 * r2) * inter * (0.6 + 0.4 * vale)   # low ridges between the Vale's rivers
    # river terraces along the big rivers: two low steps up from the floor
    h += np.where(drb < 40, -6 + 3 * smoothstep(5, 8, drb) + 3 * smoothstep(17, 21, drb), 0) * smoothstep(40, 30, drb)
    # scattered hills, irregular
    hills = np.zeros(shape, np.float32)
    ys, xs = np.nonzero(ML & (d > 45))
    for k in range(48):
        j = int(rng.integers(len(xs)))
        cx, cy = xs[j], ys[j]; R = rng.uniform(8, 26); Hh = rng.uniform(8, 26)
        sl = (slice(max(0, cy - int(2 * R)), cy + int(2 * R)), slice(max(0, cx - int(2 * R)), cx + int(2 * R)))
        rr = np.hypot((X[sl] - cx) / R, (Y[sl] - cy) / (R * rng.uniform(0.6, 1.4)))
        hills[sl] = np.maximum(hills[sl], Hh * np.clip(1 - rr, 0, 1) ** 1.5)
    h += hills * (0.8 + 0.4 * r1)
    # the lake basin: the land falls gently toward the Great Lake
    dl = ndi.distance_transform_edt(~lake).astype(np.float32)
    h += -5 * np.exp(-dl / 45) * (dl > 0)
    # forests: gentle hummocks
    h += terr_forest * 2.5 * spectral_noise(shape, 14, np.random.default_rng(int(rng.integers(1 << 30))))
    w = ML * smoothstep(15, 70, d) * (1 - excl)
    return h * w
