"""Relief candidate B: keep today's land and fix only the named faults (seed fixed, deterministic).

python relief_b.py      (run relief.py first: B takes candidate A's Umbravel, Smoking Teeth and edge band)
Writes SCR/heightmap_candidate_B.bmp and SCR/relief_fields_B.npz.

The lead's rule of 21 November (relaying the owner): the land keeps its shape; ranges stay where they run and plains stay
plains; only the named faults change, and any roughness stays at the base game's level for the same kind of ground.
Starting from today's heightmap:
 1. Local relief: today's height minus the local lowland under it (a grey opening of 81 px, blurred).
 2. Middle Lands (audit 8a and the owner's corrections): the north-west coastal ridges (circle A) and the ridges round the
    west-coast bay (circle B) go down to the lowland, except Hirolon's ring of stones (x 2822-2933, y 1462-1573), which is
    left exactly as it is; the west-coast band is lowland; the Wall (today's range west of Kingson) is moved east by up to
    80 px and made larger and wider (gigantic, owner); Kingson's floor between it and its outer ring becomes a plateau;
    the Magic Mountains east of the outer ring are lowered to about half ("much smaller", owner); the outer ring stays.
 3. The shared summit ceiling (229 to 239) is broken by varying each range's relief by slow noise (+-12%).
 4. Valleys: stream-power erosion without uplift on these heights cuts drainage valleys into hill and mountain country;
    the cut, plus fine ridged detail, is applied only where today's ground has relief; plains are not touched.
 5. Wall scarps are relaxed to slopes no steeper than the base game's (thermal relaxation, hill and mountain country only).
 6. Umbravel (owner answer 7), the Liotus table (the Smoking Teeth) and the owned edge band (K217) take candidate A's
    redesign, since those are faults to be rebuilt as a whole.
 7. Shore cliffs: land within a few px of the water may rise no faster than a cap that leaves low coastal steps alone.
"""
import json, os, time
import numpy as np
from scipy import ndimage as ndi
from common import (SCR, SEA, MOD, load_zin, read_bmp, write_bmp, edt_wrap, gblur, spectral_noise, ridged, smoothstep,
                    region_index, tag_index)
from relief import polyline_dist
import spl

SEED = 20261122
P_ = dict(open_size=81, open_blur=20, mtn_rel=(14.0, 40.0), summit_var=0.12,
          spl_steps=60, spl_K=0.012, spl_m=0.5, spl_kd=0.02, valley_frac=0.42, detail=0.08,
          talus=3.8, talus_iter=60,
          wall_shift=80.0, wall_gain=1.7, wall_stretch=1.35, wall_boost=0.45, plateau=150.0, magic_scale=0.5,
          hirolon_box=(2822, 2933, 1462, 1573), hirolon_margin=14,
          coast_c0=7.0, coast_slope=3.6, coast_sigma=0.6)
log = lambda *a: print(time.strftime('%H:%M:%S'), *a, flush=True)


def main():
    a, meta = load_zin()
    H0 = a['H'].astype(np.float32); K = a['K']; land = K == 1; water = K >= 2; G = a['G']; O = a['O']
    ny, nx = H0.shape
    Y, X = np.mgrid[0:ny, 0:nx]
    rng = np.random.default_rng(SEED)
    d = edt_wrap(water)
    Hl = np.where(land, H0, SEA).astype(np.float32)
    # ---------------------------------------------------------------- 1. local relief
    base = gblur(ndi.grey_opening(Hl, size=(P_['open_size'], P_['open_size']), mode='wrap'), P_['open_blur'])
    base = np.minimum(base, Hl)
    rel = np.maximum(Hl - base, 0)
    # ---------------------------------------------------------------- 2. Middle Lands
    ML = land & (G == region_index(meta, 'middle_lands'))
    hx0, hx1, hy0, hy1 = P_['hirolon_box']; mg = P_['hirolon_margin']
    hir = (X >= hx0 - mg) & (X <= hx1 + mg) & (Y >= hy0 - mg) & (Y <= hy1 + mg)
    hirw = gblur(hir.astype(np.float32), 5)                      # Hirolon's ring of stones: today's ground, untouched
    dA = polyline_dist((ny, nx), [(2790, 1345), (3185, 1070)], (2650, 3350, 950, 1500))
    remA = ML & (dA < 85)
    remB = ML & (X >= 2730) & (X <= 3150) & (Y >= 1340) & (Y <= 1745)
    remW = ML & (d < 75) & (X < 3060) & (Y > 1000) & (Y < 1890)
    rem = gblur((remA | remB | remW).astype(np.float32), 10) * (1 - hirw)
    rel = rel * (1 - rem)
    # the Wall: today's range west of Kingson, moved east, larger and wider
    gig = [(3328, 1275), (3251, 1326), (3215, 1413), (3205, 1510), (3226, 1608), (3277, 1669)]
    yW0, yW1 = 1260, 1700
    rows = np.arange(yW0, yW1)
    HbW = gblur(Hl, 5)
    pg = np.interp(rows, [p[1] for p in gig], [p[0] for p in gig])
    cC = np.array([int(pg[i]) - 60 + np.argmax(HbW[y, int(pg[i]) - 60:int(pg[i]) + 40]) for i, y in enumerate(rows)], float)
    cO = np.array([3385 + np.argmax(HbW[y, 3385:3500]) for y in rows], float)
    cC = ndi.gaussian_filter1d(cC, 12); cO = ndi.gaussian_filter1d(cO, 12)
    t = (rows - yW0) / (yW1 - yW0)
    bump = np.sin(np.pi * t)
    dx = P_['wall_shift'] * bump ** 0.9
    gain = 1 + (P_['wall_gain'] - 1) * bump ** 0.5
    st = 1 + (P_['wall_stretch'] - 1) * bump ** 0.5
    relW = rel.copy(); plat = np.zeros((ny, nx), np.float32); magic = np.zeros((ny, nx), np.float32)
    xs_all = np.arange(nx)
    for i, y in enumerate(rows):
        xr = np.arange(3000, int(cO[i]) - 30)
        xn = cC[i] + dx[i]
        src = cC[i] + (xr - xn) / st[i]
        v = np.interp(src, xs_all, rel[y]) * gain[i]
        v[np.abs(src - cC[i]) > 75] = 0
        relW[y, xr] = v
        if 1300 <= y <= 1640:
            x0, x1 = int(xn + 50), int(cO[i] - 22)
            if x1 > x0:
                plat[y, x0:x1] = 1
        magic[y, int(cO[i]) + 35:3650] = 1
    rel = relW
    mg_w = gblur(magic * (land & (G == region_index(meta, 'magical_lands'))), 10)
    rel = rel * (1 - (1 - P_['magic_scale']) * mg_w)
    wK = gblur(plat, 8) * land
    log('Middle Lands edits; plateau px', int(plat.sum()))
    # ---------------------------------------------------------------- 3. break the shared ceiling
    var = 1 + P_['summit_var'] * spectral_noise((ny, nx), 260, rng)
    Mtn = smoothstep(P_['mtn_rel'][0], P_['mtn_rel'][1], gblur(rel, 4)) * land
    rel = rel * (1 + (var - 1) * Mtn)
    Hp = np.where(land, base + rel, H0)
    # ---------------------------------------------------------------- 6. redesigned areas from candidate A
    _, HA = read_bmp(os.path.join(SCR, 'heightmap_candidate_A.bmp')); HA = HA.astype(np.float32)
    fA = np.load(os.path.join(SCR, 'relief_fields_A.npz'))
    Z = land & (O == tag_index(meta, 'ZOL'))
    redo = np.maximum.reduce([gblur(Z.astype(np.float32), 4), fA['Lt'].astype(np.float32), gblur(fA['band'].astype(np.float32), 4)])
    redo = np.clip(redo, 0, 1) * land
    # ---------------------------------------------------------------- 4. valleys by erosion, hill and mountain country only
    def half(f):
        return f.reshape(ny // 2, 2, nx // 2, 2).mean((1, 3))
    land2 = half(land.astype(np.float32)) >= 0.5
    h0 = np.where(land2, half(Hp) - SEA, 0).astype(np.float64)
    out2 = ~land2
    log('erosion (no uplift): steps', P_['spl_steps'])
    he, A2, _ = spl.run(h0, np.zeros_like(h0), out2, np.full(h0.shape, P_['spl_K']), P_['spl_steps'], m=P_['spl_m'], kd=P_['spl_kd'], log=log)
    cut2 = np.maximum(h0 - he, 0)
    cut = gblur(ndi.zoom(cut2.astype(np.float32), 2, order=1), 1.0)
    cutn = cut / (gblur(ndi.maximum_filter(cut, 41, mode='wrap'), 12) + 1.0)
    det = ridged((ny, nx), [28, 14, 7], [1.0, 0.6, 0.35], np.random.default_rng(SEED + 3)) - 0.45
    Mtn2 = smoothstep(P_['mtn_rel'][0], P_['mtn_rel'][1], gblur(rel, 4)) * land
    Hm = Hp - P_['valley_frac'] * rel * np.clip(cutn, 0, 1) ** 0.7 + P_['detail'] * rel * det
    H = Hp * (1 - Mtn2) + Hm * Mtn2
    # ---------------------------------------------------------------- 5. relax wall scarps (mountain country only)
    T = P_['talus']
    wallband = gblur(((np.abs(X - np.interp(Y, rows, cC + dx)) < 110) & (Y > yW0) & (Y < yW1)).astype(np.float32), 8)
    relax = gblur(Mtn2, 6) * land * (1 - redo) * (1 - 0.6 * wallband)   # the Wall keeps more of its steepness
    for it in range(P_['talus_iter']):
        flow = np.zeros_like(H)
        for sh in ((0, 1), (0, -1), (1, 0), (-1, 0)):
            nb = np.roll(H, sh, axis=(0, 1))
            excess = np.maximum(H - nb - T, 0) * 0.2 * relax
            flow -= excess
            flow += np.roll(excess, (-sh[0], -sh[1]), axis=(0, 1))
        H = H + flow * land
    # ---------------------------------------------------------------- Kingson's plateau; candidate A's redesigns
    Pk = P_['plateau'] + 2.5 * spectral_noise((ny, nx), 140, rng)
    H = H * (1 - wK) + np.maximum(H, Pk) * wK
    # the Wall: gigantic (owner); its relief above the lowland is raised again inside its band
    H = H + P_['wall_boost'] * np.maximum(H - base, 0) * wallband * land
    # ---------------------------------------------------------------- 7. shore cliffs, soft top
    cs = np.exp(np.log(P_['coast_slope']) + P_['coast_sigma'] * spectral_noise((ny, nx), 180, rng))
    cap = SEA + P_['coast_c0'] + cs * d
    k = 3.0
    Hc = -k * np.logaddexp(-H / k, -cap / k)
    H = np.where(H > cap - 3 * k, Hc, H)
    H = np.where(H > 204, 204 + 47 * np.tanh((H - 204) / 47), H)
    H = H * (1 - redo) + HA * redo                       # candidate A's Umbravel, Smoking Teeth and edge band
    H = H * (1 - hirw) + H0 * hirw                       # Hirolon untouched, crests included
    out = H0.copy(); out[land] = np.clip(H[land], SEA + 0.6, 252)
    out[K == 2] = np.minimum(H0[K == 2], SEA - 1)
    hm = np.clip(np.round(out), 0, 255).astype(np.uint8)
    hdr, _ = read_bmp(os.path.join(MOD, 'map', 'heightmap.bmp'))
    write_bmp(hdr, os.path.join(SCR, 'heightmap_candidate_B.bmp'), hm)
    np.savez_compressed(os.path.join(SCR, 'relief_fields_B.npz'), rel=rel.astype(np.float16), Mtn=Mtn2.astype(np.float16), A2=A2.astype(np.float32),
                        wK=wK.astype(np.float16), redo=redo.astype(np.float16), hir=hirw.astype(np.float16), rem=rem.astype(np.float16))
    json.dump(dict(seed=SEED, params=P_, wall=dict(rows=[yW0, yW1], old=cC[::20].round().tolist(), new=(cC + dx)[::20].round().tolist(), outer=cO[::20].round().tolist())),
              open(os.path.join(SCR, 'relief_run_B.json'), 'w'), indent=1)
    changed = land & (np.abs(hm.astype(int) - a['H'].astype(int)) > 2)
    log('written B; land px changed by more than 2:', round(changed.sum() / land.sum() * 100, 1), '%')


if __name__ == '__main__':
    main()
