"""Relief candidate E4: E with Kingson rebuilt (wall_d.KINGSON_V2, the lead's note of 22 November).

Relief candidate E: D with a bigger Wall (westward) and a Himalaya in the south-east (owner, 21 November).

Relief candidate D: candidate C with the owner's fourth-round corrections (wall_d.py); seed fixed, deterministic.

Owner on C: "too artificial and kingson is supposed to be like half circle not oval and more in the south. And aenor should
still have more complex terrain, right now everything there is just too boring." D: the Wall wanders, thickens and thins,
braids, has spurs of different lengths and drainage valleys eroded in its own window; Kingson is a half ellipse closed by the
Wall's face, further south; the Middle Lands lowland has downs, ridges, terraces, hills, the lake basin and forest relief.

Candidate C's description follows.

python relief_c.py
Reads the live map and the geography model (tools/content/data/geography/aoaz.json) read-only; writes into the scratch
folder SCR (default C:\\zmap\\relief):
  heightmap_candidate_E4.bmp   8-bit, same header as map/heightmap.bmp, land/sea/lake mask unchanged
  relief_fields_E4.npz       range intent (M), amplitude (Amp), eroded relief, drainage area, river-lowland factor,
                            Umbravel basin, Kingson plateau and Wall weights (read by the climate script and the plans)
  relief_run_E4.json         seed, parameters, the range table used, the Wall, the outer ring, the gates, the cones

Owner, 21 November, on A and B: "no, now its too flat and basic, they are too clean and weird and the great wall is still
wrong and messy and kingson would be too big, it should be relatively small. And the wall mountains aren't very wide, they
start relatively like suddenly, so there is no slow build up to them, thats why they are like a wall."
What C changes against A:
 - the Great Wall of Aenor is built as one narrow, very high, continuous range that rises suddenly from the plain on both
   sides (no apron, no build-up), lower at its northern end over the Organ coast road, cut only at its named gates;
 - Kingson is small: the Wall stands about 40 px from Kingson's thin outer ring, so the plateau between is about one state;
 - character: a second erosion pass at full resolution cuts branching gullies and sharp spurs into every range and dissects
   the uplands; the lowland gets fine low unevenness and shallow valleys; heights are dithered before 8-bit rounding so
   gentle slopes do not draw terrace bands;
 - Hirolon's ring of stones is today's ground; Umbravel's basin has a broken, ragged floor and rim instead of a drawn shape.

Method of A, kept here (prototype.md, section 2.2):
 1. Ranges from the geography model's named ranges, not from today's lumps: each range is a ridge along its line, as wide as
    its halfWidth and as high as its class (3 hills, 4 mountains, 5 high mountains), varied along its length and tapered at
    its ends, with per-range overrides for the owner's rules. Today's unnamed high ground survives only as low hills.
 2. Owner edits: the Middle Lands' west coast is lowland and flat (Aenor), Hirolon's ring of hills is kept set back from the
    shore; the Gigantic Mountains (the Great Wall of Aenor, the west range) are moved east and made the greatest range of
    the region, the Magic Mountains east of it much smaller, Kingson's outer ring a little higher than its surroundings,
    and Kingson's floor a plateau; Umbravel is a ruined country round a great sunken basin; the Liotus table is the
    Smoking Teeth volcanic massif; every volcano of the model is a cone; the owned edge band (K217) is low waste.
 3. Lowland that is not one height: broad uplands and plateaus by region, foothill piedmonts round ranges, and wide flat
    river lowlands along the big rivers of the drainage computed in step 4.
 4. Uplift and stream-power erosion at half resolution (spl.py), wrapping east-west: valleys, spurs and drainage that
    reaches the sea (or Umbravel's basin).
 5. Composition and a coast cap that keeps shores low, with a few rocky headlands where a range meets the sea.
"""
import json, os, sys, time
import numpy as np
from scipy import ndimage as ndi
from common import (SCR, SEA, MOD, load_zin, read_bmp, write_bmp, edt_wrap, gblur, spectral_noise, fbm, ridged,
                    smoothstep, region_index, tag_index)
import spl
import wall_d as WD

SEED = 20261124                                          # E keeps D's seed: only the two changes differ
CLASS_AMP = {2: 22.0, 3: 42.0, 4: 80.0, 5: 112.0}       # height above the lowland by peak class
OVERRIDE = {                                             # amp, width factor; None removes the range (or it is built below)
    'range_gigantic': None, 'range_organ_mountains': None,          # the Great Wall of Aenor, built explicitly (WALL)
    'range_great_wall': None, 'range_magic_wall': None, 'range_crown_south': None,   # Kingson's outer ring, built explicitly (RING)
    'range_lunhrim': (100.0, 0.9), 'range_giant': (118.0, 1.1),
    'range_cursed_mountains': (58.0, 0.7),
    'range_magic_1': (42.0, 0.9), 'range_magic_2': (45.0, 0.9), 'range_magic_3': (38.0, 0.9),   # east of the Wall: much smaller
    'range_dragon_mountain': (70.0, 0.8),
    'range_crown_north': None, 'range_hiloff_rim': None, # the north-west coastal ridges (owner, circle A); Hirolon's ring is built below
    'range_deodolor': None, 'range_grano': None,
    'range_barren_crown': None,                          # Umbravel is designed separately (owner answer 7)
    'range_hellfire': (128.0, 3.2),                      # E: the Smoking Teeth as the Himalaya of Aoaz, the greatest range
    # owner, 21 Nov: the Wall is enormous but not the largest; the far north and the East may carry larger ranges
    'range_cold_mountains': (165.0, 1.6), 'range_isengar_mountains': (160.0, 1.5), 'range_yeldenne_heights': (150.0, 1.4),
    'range_icy_mountains': (150.0, 1.4), 'range_melty': (165.0, 1.7), 'range_woqood_alps': (130.0, 1.3),
    'range_reeto': (120.0, 1.2), 'range_hardtmuth': (120.0, 1.2), 'range_drak': (125.0, 1.8), 'range_pego': (120.0, 3.0),
    'range_ernois': (78.0, 1.0), 'range_noris_rise': (46.0, 1.0),
}
NORTH_EDGE = dict(pts=[(3260, 30), (3520, 18), (3800, 40), (4080, 22), (4360, 34), (4660, 20)], amp=170.0, hw=46.0)  # Umbravel's far-north range
HIMAL = [([(4300, 2330), (4500, 2372), (4680, 2400), (4840, 2372), (4990, 2290), (5119, 2190)], 128.0, 70.0),   # the Great front
         ([(4420, 2470), (4640, 2492), (4860, 2470), (5060, 2400), (5119, 2370)], 120.0, 60.0),               # inner range
         ([(4520, 2556), (4780, 2552), (5000, 2530), (5119, 2510)], 112.0, 55.0),                             # southern range off the edge
         ([(4960, 2150), (5060, 2120), (5119, 2080)], 108.0, 50.0)]                                           # eastward to the edge
TOP = (196.0, 55.0)                                      # soft top: heights above 204 approach 251 smoothly instead of clipping
# candidate C's Wall, ring and gates (D builds them in wall_d.py instead; kept for the record)
# The Great Wall of Aenor: from the Organ cape south past Kingson to the Giant Mountains (x, y, relative height)
WALL = [(3290, 1060, 0.45), (3312, 1130, 0.6), (3330, 1210, 0.85), (3336, 1290, 1.0), (3344, 1380, 1.0), (3356, 1470, 1.0),
        (3360, 1540, 1.0), (3352, 1610, 0.98), (3338, 1670, 0.95), (3336, 1740, 0.9), (3330, 1800, 0.85)]
WALL_P = dict(height=128.0, halfwidth=30.0, power=0.7, var=0.05, gully=0.34, crest=0.10)
# Kingson's outer ring: thin and lower, a little higher than the country round it (east side from the model's line)
RING = [(3384, 1262), (3412, 1330), (3438, 1413), (3460, 1498), (3442, 1582), (3400, 1650), (3352, 1676)]
RING_P = dict(height=100.0, halfwidth=14.0)
# named gates (geography model): the Wall's gorge moves east with the Wall
GATES = [('pass_great_river_gorge', 3357, 1562, 18, 0.72), ('pass_kingson_gate', 3461, 1472, 12, 0.6),
         ('pass_lunhrim', 3395, 1280, 10, 0.4), ('pass_south_gate', 3343, 1766, 14, 0.6)]
P_ = dict(
    present_hill_cap=20.0, present_hill_cap_east=9.0, present_floor=118.0,          # today's unnamed high ground becomes hills of at most this height
    amp_var=0.16, taper=0.55, width_k=1.55,
    spl_steps=170, spl_K=0.06, spl_m=0.45, spl_kd=0.10,
    detail_mtn=0.15, detail_zol=0.22, head_cs=7.5,
    ramp_low=2.0, ramp_high=8.0, ramp_len=160.0,
    upland_wl=(800, 360, 140, 60), upland_w=(1.0, 0.55, 0.35, 0.2),
    upland_amp=dict(cold_lands=26, west_lands=20, north_lands=20, dark_lands=16, middle_lands=6, magical_lands=22,
                    east_lands=26, south_lands=26, ember_lands=22, lands_of_the_sun=22, islands_of_the_south=10,
                    tritons_islands=12, zols_mistake=8),
    piedmont=0.26, river_A0=1500.0, river_Amax=3.0e6, river_floor=2.0,
    plains_noise=(1.6, 1.0, 0.6), plains_wl=(420, 120, 40),
    coast_c0=1.0, coast_slope=4.2, coast_sigma=0.75, coast_cap_soft=4.0,
    plateau=170.0, hirolon_box=(2822, 2933, 1462, 1573), hirolon_margin=14,
    fine_steps=24, fine_K=0.016, fine_m=0.5, fine_cut=1.0, fine_upland=0.45,
    valley_depth=4.5, valley_A0=600.0,
    zol_amp=140.0, href_floor=3.0, norm_win=81,
    basin=dict(cx=3995, cy=222, rx=300, ry=118, floor=97.5),
)
log = lambda *a: print(time.strftime('%H:%M:%S'), *a, flush=True)


def polyline_dist(shape, pts, box=None):
    """Distance (px) to a polyline, computed in a box for speed (outside the box: 1e9)."""
    ny, nx = shape
    xs = np.array([p[0] for p in pts], float); ys = np.array([p[1] for p in pts], float)
    x0, x1, y0, y1 = box if box else (0, nx, 0, ny)
    x0, y0 = max(0, int(x0)), max(0, int(y0)); x1, y1 = min(nx, int(x1)), min(ny, int(y1))
    Y, X = np.mgrid[y0:y1, x0:x1].astype(np.float32)
    d = np.full(Y.shape, 1e9, np.float32)
    for i in range(max(1, len(pts) - 1)):
        ax, ay = xs[i], ys[i]; bx, by = (xs[i + 1], ys[i + 1]) if len(pts) > 1 else (ax, ay)
        vx, vy = bx - ax, by - ay; L2 = max(vx * vx + vy * vy, 1e-6)
        t = np.clip(((X - ax) * vx + (Y - ay) * vy) / L2, 0, 1)
        d = np.minimum(d, np.hypot(X - ax - t * vx, Y - ay - t * vy))
    full = np.full(shape, 1e9, np.float32); full[y0:y1, x0:x1] = d
    return full


def main():
    a, meta = load_zin()
    H0 = a['H'].astype(np.float32); K = a['K']; land = K == 1; water = K >= 2; G = a['G']; O = a['O']
    ny, nx = H0.shape
    Y, X = np.mgrid[0:ny, 0:nx]
    rng = np.random.default_rng(SEED)
    d = edt_wrap(water)
    Hl = np.where(land, H0, SEA).astype(np.float32)
    geo = json.load(open(os.path.join(MOD, 'tools', 'content', 'data', 'geography', 'aoaz.json'), encoding='utf8'))

    # ---------------------------------------------------------------- 1. ranges from the geography model
    var = 1 + P_['amp_var'] * spectral_noise((ny, nx), 260, rng)
    M = np.zeros((ny, nx), np.float32); Amp = np.zeros((ny, nx), np.float32)
    def shift(y):
        t = np.clip((y - 1260) / (1700 - 1260), 0, 1)
        return P_['wall_shift'] * np.sin(np.pi * t) ** 0.9
    table = []
    for r in geo['ranges']:
        rid = r['id']; ov = OVERRIDE.get(rid, 'class')
        if ov is None:
            continue
        pts = [(x * nx, y * ny) for x, y in r['geometry']['coordinates']]
        if rid == 'range_gigantic':                       # moved east toward Kingson's outer ring, joined to Lunhrim and the Giant Mountains
            pts = [(3369, 1224)] + [(x + shift(y), y) for x, y in pts] + [(3330, 1700), (3389, 1659)]
        amp, wk = (CLASS_AMP.get(r.get('peakClass', 3), 42.0), 1.0) if ov == 'class' else ov
        hw = r['halfWidth'] * nx * wk * P_['width_k']
        xs = [p[0] for p in pts]; ys = [p[1] for p in pts]
        box = (min(xs) - 4 * hw, max(xs) + 4 * hw, min(ys) - 4 * hw, max(ys) + 4 * hw)
        dd = polyline_dist((ny, nx), pts, box)
        dend = np.minimum(np.hypot(X - xs[0], Y - ys[0]), np.hypot(X - xs[-1], Y - ys[-1])) if len(pts) > 1 else np.full((ny, nx), 1e9)
        tap = P_['taper'] + (1 - P_['taper']) * smoothstep(0, 3 * hw, dend)
        m = np.exp(-(dd / hw) ** 2)
        M = np.maximum(M, m * min(1.0, 0.45 + amp / 160))
        Amp = np.maximum(Amp, amp * var * tap * np.exp(-(dd / (1.35 * hw)) ** 2))
        table.append(dict(id=rid, name=r.get('name'), cls=r.get('peakClass'), amp=amp, halfwidth_px=round(hw, 1), points=[[round(x), round(y)] for x, y in pts]))
    # today's unnamed high ground: low hills only
    Hloc = gblur(ndi.maximum_filter(gblur(Hl, 3), 41, mode='wrap'), 12)
    cap_h = np.where(G == region_index(meta, 'east_lands'), P_['present_hill_cap_east'], P_['present_hill_cap'])
    hillA = np.minimum(np.clip(Hloc - P_['present_floor'], 0, 200) * 0.6, cap_h)
    hillM = smoothstep(118, 190, gblur(Hl, 6)) * 0.45
    nam = Amp > 15
    Amp = np.where(nam, Amp, np.maximum(Amp, hillA)); M = np.where(nam, M, np.maximum(M, hillM))
    log('ranges from the geography model:', len(table))

    # ---------------------------------------------------------------- 2a. Middle Lands: west coast lowland, Hirolon's ring
    ML = land & (G == region_index(meta, 'middle_lands'))
    hx0, hx1, hy0, hy1 = P_['hirolon_box']; mg = P_['hirolon_margin']
    hirw = gblur(((X >= hx0 - mg) & (X <= hx1 + mg) & (Y >= hy0 - mg) & (Y <= hy1 + mg)).astype(np.float32), 5)   # Hirolon: today's ground
    west = ML & (X < 3170) & (Y > 1000) & (Y < 1890)
    rem = gblur(west.astype(np.float32), 12) * (X < 3230)
    M = M * (1 - rem); Amp = Amp * (1 - rem)

    # ---------------------------------------------------------------- 2b. the Wall, Kingson's ring and plateau (wall_d.py)
    wx0, wx1, wy0, wy1 = WD.WIN
    Xw = X[wy0:wy1, wx0:wx1].astype(np.float32); Yw = Y[wy0:wy1, wx0:wx1].astype(np.float32)
    rngw = np.random.default_rng(SEED + 21)
    WD.WALL_H, WD.WALL_HW, WD.WEST_K, WD.SPUR_K = 150.0, 30.0, 2.2, 1.6      # E: the Wall bigger, widened westward
    WD.KINGSON_V2, WD.CHORD_AMP = True, 11.0                                  # E4: Kingson not compass and ruler
    Iw, crest, rp, spurs = WD.wall_intent(Xw, Yw, rngw)
    Iwall = np.zeros((ny, nx), np.float32); Iwall[wy0:wy1, wx0:wx1] = Iw
    inside = np.zeros((ny, nx), bool); inside[wy0:wy1, wx0:wx1] = WD.kingson_inside(Xw, Yw, crest=crest)
    vale = np.zeros((ny, nx), bool); vale[wy0:wy1, wx0:wx1] = WD.kingson_inside(Xw, Yw, margin=12, crest=crest)
    vale &= land
    wbox = (3150, 3560, 1000, 1880)
    dOld = polyline_dist((ny, nx), [(3328, 1275), (3251, 1326), (3215, 1413), (3205, 1510), (3226, 1608), (3277, 1669)], wbox)   # today's Wall line
    dOldO = polyline_dist((ny, nx), [(3379, 1247), (3405, 1331), (3436, 1413), (3461, 1498), (3441, 1582), (3389, 1659)], wbox)  # today's outer ridge
    wallzone = gblur(((Iwall > 0.01) | inside).astype(np.float32), 10) > 0.05
    clear = gblur((wallzone | (dOld < 75) | (dOldO < 40)).astype(np.float32), 8)
    M = M * (1 - clear); Amp = Amp * (1 - clear)        # nothing else stands on or beside the Wall: no apron, no parallel ridge
    wK = gblur(vale.astype(np.float32), 4) * land
    log('Wall, Kingson ring laid out; Kingson inside px', int(inside.sum()), 'plateau px', int(vale.sum()))

    # ---------------------------------------------------------------- 2c. Umbravel: a ruined country
    Z = land & (O == tag_index(meta, 'ZOL'))
    b = P_['basin']
    warp = 1 + 0.16 * spectral_noise((ny, nx), 220, rng) + 0.07 * spectral_noise((ny, nx), 70, rng) + 0.03 * spectral_noise((ny, nx), 24, rng)   # a ragged rim
    rB = np.hypot((X - b['cx']) / b['rx'], (Y - b['cy']) / b['ry']) * warp
    th = np.arctan2((Y - b['cy']) / b['ry'], (X - b['cx']) / b['rx'])
    tw = spectral_noise((ny, nx), 300, rng)
    gaps1 = smoothstep(-0.8, -0.1, np.sin(5 * th + 1.3 * tw))
    gaps2 = smoothstep(-0.7, 0.0, np.sin(7 * th + 0.7 + 1.6 * tw))
    rim = np.exp(-((rB - 1.38) / 0.26) ** 2) * gaps1
    ring2 = np.exp(-((rB - 2.25) / 0.26) ** 2) * gaps2
    shard = smoothstep(0.7, 1.4, spectral_noise((ny, nx), 80, rng)) * smoothstep(1.15, 1.5, rB) * 0.55
    Mz = np.maximum(np.maximum(rim * 0.97, ring2 * 0.8), shard) * smoothstep(22, 95, d)
    varz = 1 + 0.2 * spectral_noise((ny, nx), 260, rng)
    Az = P_['zol_amp'] * varz * (np.maximum(rim, 0.75 * ring2) * 0.9 + 0.1) * smoothstep(22, 95, d) + 40 * shard
    dN = polyline_dist((ny, nx), NORTH_EDGE['pts'], (3000, 4800, 0, 300))
    gN = np.exp(-(dN / NORTH_EDGE['hw']) ** 2) * smoothstep(-0.6, 0.2, np.sin(5 * th + tw))
    Mz = np.maximum(Mz, 0.97 * gN); Az = np.maximum(Az, NORTH_EDGE['amp'] * varz * np.exp(-(dN / (1.35 * NORTH_EDGE['hw'])) ** 2))
    zf = gblur(Z.astype(np.float32), 6)
    M = M * (1 - zf) + Mz * zf; Amp = Amp * (1 - zf) + Az * zf
    basin_in = Z & (rB < 1.0)
    wB = smoothstep(1.06, 0.86, rB) * Z

    # ---------------------------------------------------------------- 2d. the Smoking Teeth and every volcano of the model
    Lt = land & (X > 4350) & (Y > 2170) & (gblur(Hl, 10) > 203)
    Lt = ndi.binary_closing(Lt, np.ones((15, 15), bool)) & land
    lf = gblur(Lt.astype(np.float32), 14)
    # E (owner: "the bottom right mountains should look like himalayas, very high and extend south and east"): parallel
    # ranges from the Smoking Teeth front south and east to the map's edges, a broad high hinterland between them
    for pts_, amp_, hw_ in HIMAL:
        dd_ = polyline_dist((ny, nx), pts_, (4150, nx, 1900, ny))
        M = np.maximum(M, np.exp(-(dd_ / hw_) ** 2) * 1.0 * land)
        Amp = np.maximum(Amp, amp_ * var * np.exp(-(dd_ / (1.35 * hw_)) ** 2) * land)
    hz = land & (X > 4330) & (Y > 2260)
    hzf = gblur(hz.astype(np.float32), 30) * smoothstep(4330, 4520, X) * smoothstep(2250, 2380, Y)
    M = np.maximum(M, 0.9 * hzf); Amp = np.maximum(Amp, 92 * hzf * var)
    M = np.maximum(M, 0.4 * lf); Amp = np.maximum(Amp, 44 * lf)          # a dissected volcanic upland round the massif
    big = {'volcano_ergo': (80, 150), 'volcano_argon': (56, 118), 'volcano_pego': (46, 112), 'volcano_plutondo': (34, 86),
           'volcano_avalon': (24, 66), 'volcano_great': (60, 125)}
    cones = []
    for v in geo['volcanoes']:
        cx, cy = v['geometry']['coordinates'][0] * nx, v['geometry']['coordinates'][1] * ny
        R, pk = big.get(v['id'], (38, 95))
        cones.append((cx, cy, R, pk, v['id']))
    r2 = np.random.default_rng(SEED + 7)
    for k in range(6):
        cones.append((4639 + r2.normal(0, 30), 2296 + r2.normal(0, 18), r2.uniform(15, 24), r2.uniform(42, 68), 'avalon_vent'))
    for k in range(3):
        cones.append((4946 + r2.normal(0, 28), 2324 + r2.normal(0, 22), r2.uniform(18, 26), r2.uniform(50, 72), 'plutondo_vent'))
    for tt in (0.12, 0.38, 0.66, 0.92):
        px, py = 4506 + tt * (4915 - 4506), 2529 + tt * (2488 - 2529)
        cones.append((px, py + r2.normal(0, 8), r2.uniform(26, 36), r2.uniform(78, 100), 'pego_cone'))
    cone_amp = np.zeros((ny, nx), np.float32); gully = np.zeros((ny, nx), np.float32); crater = np.zeros((ny, nx), np.float32)
    gn = spectral_noise((ny, nx), 40, rng)
    for cx, cy, R, pk, _ in cones:
        sl = (slice(max(0, int(cy - R - 2)), min(ny, int(cy + R + 3))), slice(max(0, int(cx - R - 2)), min(nx, int(cx + R + 3))))
        rr = np.hypot(X[sl] - cx, Y[sl] - cy) / R; th_ = np.arctan2(Y[sl] - cy, X[sl] - cx)
        prof = np.clip(1 - rr, 0, 1)
        cone_amp[sl] = np.maximum(cone_amp[sl], pk * prof ** 1.6)
        ridges = 1 - np.abs(np.sin(0.5 * max(10, int(R / 2.2)) * th_ + 1.5 * gn[sl]))
        gully[sl] = np.where(rr < 1, np.maximum(gully[sl], (ridges ** 2 - 0.5) * smoothstep(0.12, 0.35, rr) * (1 - rr)), gully[sl])
        if R > 30:
            crater[sl] += 0.12 * pk * np.exp(-(rr / 0.09) ** 2)
        M[sl] = np.maximum(M[sl], 0.6 * prof ** 0.6)
    cone_amp *= land

    # ---------------------------------------------------------------- 2e. the owned edge band becomes low waste
    band = np.zeros((ny, nx), bool)
    westland = land[:, 50:150].mean(1) > 0.6; eastland = land[:, nx - 150:nx - 50].mean(1) > 0.6
    band[~westland, :48] = True; band[~eastland, nx - 48:] = True
    band &= land
    bf = gblur(band.astype(np.float32), 6)
    M *= (1 - bf); Amp *= (1 - bf)
    log('owner edits applied; basin px', int(basin_in.sum()), 'plateau px', int(vale.sum()), 'cones', len(cones))

    # ---------------------------------------------------------------- 3a. uplands by region (before erosion, so rivers cross them)
    up = fbm((ny, nx), P_['upland_wl'], P_['upland_w'], np.random.default_rng(SEED + 5))
    up = smoothstep(-0.3, 0.9, up)
    ua = np.zeros(len(meta['regs']) + 1, np.float32)
    for nm, v in P_['upland_amp'].items():
        ua[region_index(meta, nm)] = v
    UA = gblur(ua[G], 40) * land
    upland = up * UA * smoothstep(10, 120, d)

    # ---------------------------------------------------------------- 4. erosion at half resolution
    def half(f):
        return f.reshape(ny // 2, 2, nx // 2, 2).mean((1, 3))
    M2 = half(M); land2 = half(land.astype(np.float32)) >= 0.5
    outlet2 = ~land2 | (half(basin_in.astype(np.float32)) > 0.5)
    R2 = ridged((ny // 2, nx // 2), [45, 22, 11], [1.0, 0.6, 0.35], np.random.default_rng(SEED + 1))
    shape = (M2 ** 1.3) * (0.5 + 0.5 * R2)
    U = shape * 0.06 + half(upland) * 0.0012
    # roughness so rivers on flat ground meander instead of running in straight D8 lines
    h0 = shape * 30 + half(upland) * 0.25 + 1.2 * spectral_noise(shape.shape, 24, np.random.default_rng(SEED + 2)) ** 2 + 0.3 * np.random.default_rng(SEED + 6).random(shape.shape)
    h0[outlet2] = 0; U[outlet2] = 0
    log('erosion: steps', P_['spl_steps'])
    hs2, A2, _ = spl.run(h0, U, outlet2, np.full(shape.shape, P_['spl_K']), P_['spl_steps'], m=P_['spl_m'], kd=P_['spl_kd'], log=log)

    # ---------------------------------------------------------------- 3b/5. composition at full resolution
    hs = gblur(ndi.zoom(hs2.astype(np.float32), 2, order=1), 1.0)
    Af = ndi.zoom(A2.astype(np.float32), 2, order=1) * 4
    href = gblur(ndi.maximum_filter(hs, P_['norm_win'], mode='wrap'), 18)
    rn = np.clip(hs / np.maximum(href, P_['href_floor']), 0, 1.0)
    det = ridged((ny, nx), [30, 15, 7], [1.0, 0.6, 0.35], np.random.default_rng(SEED + 3)) - 0.45
    detw = P_['detail_mtn'] * (1 - zf) + P_['detail_zol'] * zf
    Ms = gblur(M, 3)
    rel_mask = smoothstep(0.06, 0.3, Ms)
    relief = Amp * rn ** 1.15 * rel_mask + detw * Amp * det * smoothstep(0.1, 0.5, Ms) * (0.4 + 0.6 * np.sqrt(rn))
    # river lowlands: wide flat floors along the big rivers, narrowing upstream
    c = np.clip(np.log(np.maximum(Af, 1) / P_['river_A0']) / np.log(P_['river_Amax'] / P_['river_A0']), 0, 1) * land
    low = np.clip(np.maximum.reduce([gblur(c, 3) * 4, gblur(c ** 0.7, 12) * 7, gblur(c ** 0.5, 32) * 9]), 0, 1) ** 0.8
    low *= (1 - rel_mask * 0.85)
    ramp = P_['ramp_low'] + P_['ramp_high'] * (1 - np.exp(-d / P_['ramp_len']))
    piedmont = P_['piedmont'] * gblur(Amp * Ms, 30)
    base = ramp + (upland + piedmont) * (1 - low) - P_['river_floor'] * smoothstep(0.15, 0.6, gblur(c, 2)) * (1 - rel_mask)
    pn = fbm((ny, nx), P_['plains_wl'], P_['plains_noise'], np.random.default_rng(SEED + 4))
    pn = (pn + 0.8) * smoothstep(0, 40, d) * (1 - 0.6 * bf) * (1 - 0.7 * low)
    Hn = SEA + base + relief
    cone_s = cone_amp * (0.86 + 0.14 * rn) + 0.22 * cone_amp * gully - crater
    Hn = np.maximum(Hn, np.maximum(SEA + base + cone_s, Hn + 0.5 * cone_s))   # cones also crown a massif they stand on
    # shallow valleys through all the lowland, as the base game's plains have them
    cv = np.clip(np.log(np.maximum(Af, 1) / P_['valley_A0']) / np.log(1e6 / P_['valley_A0']), 0, 1)
    Hn = Hn - P_['valley_depth'] * gblur(cv, 1.5) * (1 - rel_mask) * smoothstep(2, 15, d)
    # ---------------------------------------------------------------- Umbravel's basin: a broken, sunken floor
    from scipy.spatial import cKDTree
    bx0, bx1, by0, by1 = int(b['cx'] - 1.3 * b['rx']), int(b['cx'] + 1.3 * b['rx']), max(0, int(b['cy'] - 1.4 * b['ry'])), int(b['cy'] + 1.4 * b['ry'])
    rb = np.random.default_rng(SEED + 9)
    pts = np.c_[rb.uniform(bx0, bx1, 160), rb.uniform(by0, by1, 160)]
    sub = (slice(by0, by1), slice(bx0, bx1))
    qq = np.c_[X[sub].ravel(), Y[sub].ravel()]
    dd2, ii = cKDTree(pts).query(qq, k=2)
    off = rb.normal(0, 2.6, len(pts)); tx = rb.normal(0, 0.025, len(pts)); ty = rb.normal(0, 0.025, len(pts))
    cell = (off[ii[:, 0]] + tx[ii[:, 0]] * (qq[:, 0] - pts[ii[:, 0], 0]) + ty[ii[:, 0]] * (qq[:, 1] - pts[ii[:, 0], 1])).reshape(X[sub].shape)
    crack = np.exp(-((dd2[:, 1] - dd2[:, 0]) / 2.5) ** 2).reshape(X[sub].shape)
    broken = np.zeros((ny, nx), np.float32); broken[sub] = gblur(cell, 1.2) - 3.0 * crack
    floor = b['floor'] + 1.5 + 4.0 * rB ** 2 + broken + 1.2 * fbm((ny, nx), (40, 12), (1.0, 0.6), np.random.default_rng(SEED + 10))
    Hn = Hn * (1 - wB) + floor * wB
    # ---------------------------------------------------------------- Kingson's plateau
    Pk = P_['plateau'] + 2.0 * spectral_noise((ny, nx), 120, rng) + 0.4 * spectral_noise((ny, nx), 30, rng)
    # E4: the plateau floor tilts gently toward the gorge in the Wall and is cut by streams that drain the basin through it
    kt_, ks_ = np.array(WD.KTOP), np.array(WD.KSW); g_ = kt_ + 0.62 * (ks_ - kt_)
    bx0, bx1, by0, by1 = 3260, 3520, 1400, 1740
    sub = (slice(by0, by1), slice(bx0, bx1))
    ins = inside[sub]
    dg = np.hypot(X[sub] - g_[0], Y[sub] - g_[1])
    fl = Pk[sub] - 6 + 12 * np.clip(dg / 200, 0, 1)
    route_s = np.where(ins, fl, 400.0) + 0.6 * spectral_noise((by1 - by0, bx1 - bx0), 20, np.random.default_rng(SEED + 41))
    outl = dg < 7
    o_, r_, _ = spl.route(route_s.ravel().astype(np.float64), outl.ravel(), by1 - by0, bx1 - bx0)
    A_ = spl.accumulate(o_, r_, np.ones(route_s.size)).reshape(route_s.shape)
    carve = gblur(np.clip(3.0 * np.log1p(A_ / 25.0), 0, 11) * ins, 1.0)
    Pk[sub] = np.where(ins, fl - carve, Pk[sub])
    Hn = Hn * (1 - wK) + np.maximum(Hn, Pk) * wK
    # ---------------------------------------------------------------- the Great Wall of Aenor and Kingson's ring
    low_ground = SEA + ramp
    log('Wall: erosion at full resolution in its window')
    ew, _ = WD.erode_window(Iw, rngw)
    wallh = np.zeros((ny, nx), np.float32)
    wallh[wy0:wy1, wx0:wx1] = WD.WALL_H * Iw * ew ** 0.7
    ringh = np.zeros((ny, nx), np.float32)
    Hn = np.maximum(Hn, low_ground + wallh)                  # straight up from the plain: no apron, no build-up
    # E4: Kingson's rim stands on its own height (the window's erosion normalises it away next to the Wall); cut by the
    # window's valleys so it is broken, not a band
    rimh = np.zeros((ny, nx), np.float32)
    rimh[wy0:wy1, wx0:wx1] = WD.WALL_H * WD.LAST_RING * (0.6 + 0.4 * ew)
    Hn = np.maximum(Hn, low_ground + rimh)
    ktop, ksw = np.array(WD.KTOP), np.array(WD.KSW)
    gorge = ktop + 0.62 * (ksw - ktop)
    gates = [('pass_great_river_gorge', gorge[0], gorge[1], 16, 0.72), ('pass_kingson_gate', rp[13][0], rp[13][1], 11, 0.6),
             ('pass_lunhrim', 3395, 1280, 10, 0.4), ('pass_south_gate', 3318, 1766, 14, 0.6)]
    for gid, gx, gy, R, depth in gates:
        sl = (slice(int(gy - 3 * R), int(gy + 3 * R)), slice(int(gx - 3 * R), int(gx + 3 * R)))
        w = depth * np.exp(-((X[sl] - gx) ** 2 + (Y[sl] - gy) ** 2) / R ** 2)
        Hn[sl] = Hn[sl] * (1 - w) + (low_ground[sl] + 18) * w
    # ---------------------------------------------------------------- the Middle Lands lowland: downs, ridges, terraces, hills
    tf = np.array([t == 'forest' for t in meta['terr']])
    forest = gblur(tf[np.clip(a['P'], 0, len(tf) - 1)].astype(np.float32), 3) * land
    lake_gl = (a['P'] == 9166) | (a['P'] == 9743)
    excl = np.clip(hirw + gblur(wallzone.astype(np.float32), 12), 0, 1)
    Hn = Hn + WD.ml_lowland((ny, nx), X, Y, land, d, Af, ML, geo, np.random.default_rng(SEED + 31), forest, lake_gl, excl)
    # E: the soft top before the gully pass, so the highest ground is cut by valleys instead of flattened under the ceiling
    Hn = np.where(Hn > TOP[0], TOP[0] + TOP[1] * np.tanh((Hn - TOP[0]) / TOP[1]), Hn)
    # ---------------------------------------------------------------- second erosion pass at full resolution: gullies and spurs
    finew = np.clip(np.maximum(smoothstep(0.06, 0.35, Ms), smoothstep(8, 50, cone_amp))
                    + P_['fine_upland'] * smoothstep(6, 26, upland), 0, 1) * land * (1 - wB) * (1 - wK) * (1 - gblur(wallzone.astype(np.float32), 4))
    hf0 = np.where(land, Hn - SEA, 0).astype(np.float64)
    log('fine erosion at full resolution: steps', P_['fine_steps'])
    he, _, _ = spl.run(hf0, np.zeros_like(hf0), ~land, np.full(hf0.shape, P_['fine_K']), P_['fine_steps'], m=P_['fine_m'], kd=0.0, log=log)
    cutF = np.clip(hf0 - he, 0, None).astype(np.float32)
    cutF = np.minimum(cutF, 0.45 * np.maximum(Hn - low_ground, 0))
    Hn = Hn - P_['fine_cut'] * cutF * finew
    # ---------------------------------------------------------------- shore cap, plains unevenness, soft top
    cs = np.exp(np.log(P_['coast_slope']) + P_['coast_sigma'] * spectral_noise((ny, nx), 180, rng))
    cap = SEA + P_['coast_c0'] + cs * d
    k = P_['coast_cap_soft']
    head = smoothstep(P_['head_cs'], P_['head_cs'] * 1.4, cs) * smoothstep(30, 70, Amp)
    Hn = (-k * np.logaddexp(-Hn / k, -cap / k)) * (1 - head) + Hn * head
    Hn = Hn + pn * (1 - wB)
    Hn = Hn * (1 - hirw) + H0 * hirw                    # Hirolon's ring of stones: today's ground at full height
    # Parim's bluff (owner, 21 November: Parim stands on the Great Lake's shore): on the north shore where the Aenar enters
    # the lake (x 3068, y 1504), the land rises about 20 units over 7-8 px from the water and stays level for the city;
    # the river keeps its notch, so the bluff is a low rise, not a cliff wall
    PB = (3064, 1500, 48)
    lake_gl = (a['P'] == 9166) | (a['P'] == 9743)
    sl = (slice(PB[1] - 70, PB[1] + 20), slice(PB[0] - 70, PB[0] + 70))
    dl = ndi.distance_transform_edt(~lake_gl[sl])
    Xs, Ys = X[sl], Y[sl]
    arc = smoothstep(0, 0.35, np.clip(1 - np.hypot(Xs - PB[0], (Ys - PB[1]) * 1.4) / PB[2], 0, 1)) * land[sl] * smoothstep(PB[1] + 14, PB[1] + 2, Ys)
    bluff = SEA + 2 + 19 * smoothstep(1, 8, dl) + 1.2 * spectral_noise((ny, nx), 30, rng)[sl]
    notch = np.exp(-((Xs - 3068) / 5.0) ** 2) * (Ys > PB[1] - 45)
    bluff = bluff * (1 - 0.8 * notch) + (SEA + 3 + 0.25 * np.maximum(PB[1] - Ys, 0)) * 0.8 * notch
    Hn[sl] = Hn[sl] * (1 - arc) + np.maximum(Hn[sl] * 0, bluff) * arc
    Hn = np.clip(Hn, SEA + 0.6, 252)
    out = H0.copy()
    dith = np.random.default_rng(SEED + 11).uniform(-0.3, 0.3, H0.shape).astype(np.float32)   # dither: no terrace bands from 8-bit rounding
    out[land] = Hn[land] + dith[land] * (1 - hirw[land])
    out[K == 2] = np.minimum(H0[K == 2], SEA - 1)
    hm = np.clip(np.round(out), 0, 255).astype(np.uint8)
    hm[land & (hm < SEA)] = SEA
    hdr, _ = read_bmp(os.path.join(MOD, 'map', 'heightmap.bmp'))
    write_bmp(hdr, os.path.join(SCR, 'heightmap_candidate_E4.bmp'), hm)
    np.savez_compressed(os.path.join(SCR, 'relief_fields_E4.npz'), M=M.astype(np.float16), Amp=Amp.astype(np.float16),
                        rn=rn.astype(np.float16), A2=A2.astype(np.float32), low=low.astype(np.float16), wB=wB.astype(np.float16),
                        wK=wK.astype(np.float16), band=band, Lt=lf.astype(np.float16), wall=(wallh + ringh).astype(np.float16),
                        hir=hirw.astype(np.float16))
    json.dump(dict(seed=SEED, params=P_, class_amp=CLASS_AMP, overrides={k_: v for k_, v in OVERRIDE.items()}, ranges=table,
                   wall=crest.round(1).tolist(), ring=rp.round(1).tolist(), spurs=spurs, gates=gates, kingson_inside_px=int(inside.sum()), kingson_plateau_px=int(vale.sum()),
                   cones=[[round(c_[0]), round(c_[1]), round(c_[2]), round(c_[3]), c_[4]] for c_ in cones]),
              open(os.path.join(SCR, 'relief_run_E4.json'), 'w'), indent=1)
    log('written', os.path.join(SCR, 'heightmap_candidate_E4.bmp'), 'land mean', float(hm[land].mean()))


if __name__ == '__main__':
    main()
