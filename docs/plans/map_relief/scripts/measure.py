"""The audit's relief measures (docs/plans/audit_20261121/map_terrain.md, method sections 1 to 3), for any heightmap.

python measure.py            -> measures the base game, the live ZIN heightmap and the candidate (SCR/heightmap_candidate.bmp)
                                and writes SCR/measures.json and a Markdown table to stdout.
Definitions follow the audit: slope = gradient after a Gaussian blur of sigma 2 px; table = land, height 150+, 31 x 31 range under 20;
wall = slope over 6 with slope under 0.5 at 9 px on both sides along the gradient and a drop of 30+ between those points;
coast jump = highest land within 4 px (9 x 9 window) of a shore pixel minus 95; ridge / valley = Hessian eigenvalues of a
sigma 4 blur below -0.08 / above +0.08.
Mountain-typed land uses the province terrain of definition.csv; the candidate keeps today's provinces and types, so its
"mountain-typed" figures are for comparison only. "Relief land" (31 px range 30 or more) is the type-free version.
"""
import json, os, sys
import numpy as np
from scipy import ndimage as ndi
from common import SCR, SEA, load_zin, load_vanilla, gblur, read_bmp


def measure(H, P, K, terr, G=None, regs=None):
    H = H.astype(np.float32); land = K == 1; sea = K == 2
    n_land = land.sum()
    Hs = gblur(H, 2.0); gy, gx = np.gradient(Hs); slope = np.hypot(gx, gy)
    Hu = H.astype(np.uint8)
    rng31 = ndi.maximum_filter(Hu, 31, mode='wrap').astype(np.int16) - ndi.minimum_filter(Hu, 31, mode='wrap')
    r = {}
    r['land_H_pct'] = np.percentile(H[land], [5, 50, 90, 95, 99]).round(1).tolist()
    r['above150'] = float((land & (H >= 150)).sum() / n_land)
    tab = land & (H >= 150) & (rng31 < 20)
    r['table_share'] = float(tab.sum() / n_land)
    lab, nl = ndi.label(tab, np.ones((3, 3)))
    r['largest_table'] = int(np.bincount(lab.ravel())[1:].max()) if nl else 0
    hist = np.bincount(Hu[land].ravel(), minlength=256)
    win = np.convolve(hist, np.ones(11), 'valid'); r['ceiling_11_share'] = float(win[140:].max() / n_land)
    r['slope_pct'] = np.percentile(slope[land], [50, 90, 99]).round(2).tolist()
    # walls
    cand = land & (slope > 6)
    ys, xs = np.nonzero(cand)
    ux = gx[ys, xs] / slope[ys, xs]; uy = gy[ys, xs] / slope[ys, xs]
    def samp(a, yy, xx):
        return ndi.map_coordinates(a, [np.clip(yy, 0, H.shape[0] - 1), np.mod(xx, H.shape[1])], order=1)
    s1 = samp(slope, ys + 9 * uy, xs + 9 * ux); s2 = samp(slope, ys - 9 * uy, xs - 9 * ux)
    h1 = samp(Hs, ys + 9 * uy, xs + 9 * ux); h2 = samp(Hs, ys - 9 * uy, xs - 9 * ux)
    wall = (s1 < 0.5) & (s2 < 0.5) & (np.abs(h1 - h2) >= 30)
    wmask = np.zeros(H.shape, bool); wmask[ys[wall], xs[wall]] = True
    r['walls_per_M'] = float(wall.sum() / n_land * 1e6)
    # coast
    shore = land & ndi.binary_dilation(sea, np.ones((3, 3), bool))
    hmax4 = ndi.maximum_filter(np.where(land, H, 0), size=9, mode='wrap')
    jump = hmax4[shore] - SEA
    r['coast_jump'] = {str(t): float((jump >= t).mean()) for t in (20, 30, 40, 60)}
    # curvature
    H4 = gblur(H, 4.0)
    hyy = np.gradient(np.gradient(H4, axis=0), axis=0); hxx = np.gradient(np.gradient(H4, axis=1), axis=1)
    hxy = np.gradient(np.gradient(H4, axis=0), axis=1)
    tr = hxx + hyy; det = hxx * hyy - hxy * hxy; disc = np.sqrt(np.maximum(tr * tr / 4 - det, 0))
    l1 = tr / 2 - disc; l2 = tr / 2 + disc
    terr_a = np.array(terr)
    mtn = land & (terr_a[np.clip(P, 0, len(terr_a) - 1)] == 'mountain')
    relief = land & (rng31 >= 30)
    for nm, mk in (('mtn', mtn), ('relief', relief)):
        c = mk.sum()
        r[nm] = dict(px_share=float(c / n_land), flat=float((slope[mk] < 0.25).mean()), steep=float((slope[mk] > 4).mean()),
                     ridge=float((l1[mk] < -0.08).mean()), valley=float((l2[mk] > 0.08).mean()), slope_med=float(np.median(slope[mk])),
                     rel31_med=float(np.median(rng31[mk])), rel31_p10=float(np.percentile(rng31[mk], 10)), table=float(tab[mk].mean()))
    # provinces spanning height
    flatP = P[land].ravel(); hv = H[land].ravel()
    order = np.lexsort((hv, flatP)); fp = flatP[order]; fh = hv[order]
    starts = np.r_[0, np.nonzero(np.diff(fp))[0] + 1]; ends = np.r_[starts[1:], len(fp)]
    cnt = ends - starts
    p5 = fh[starts + (cnt * 0.05).astype(int)]; p95 = fh[np.minimum(starts + (cnt * 0.95).astype(int), ends - 1)]
    span = p95 - p5
    r['prov_span60'] = float((span >= 60).mean()); r['prov_span40'] = float((span >= 40).mean())
    if G is not None:
        reg = {}
        for gi, name in enumerate(regs, 1):
            gm = land & (G == gi)
            if gm.sum() == 0:
                continue
            sh = gm & shore
            reg[name] = dict(land=int(gm.sum()), above150=float((H[gm] >= 150).mean()), table=float(tab[gm].mean()),
                             walls_per_M=float(wmask[gm].sum() / gm.sum() * 1e6),
                             coast30=float(((hmax4[sh] - SEA) >= 30).mean()) if sh.sum() else None,
                             slope_p99=float(np.percentile(slope[gm], 99)))
        r['regions'] = reg
    return r


def main():
    z, zm = load_zin(); v, vm = load_vanilla()
    out = {}
    out['base'] = measure(v['H'], v['P'], v['K'], vm['terr'])
    out['before'] = measure(z['H'], z['P'], z['K'], zm['terr'], z['G'], zm['regs'])
    for tag in ('A', 'B', 'C', 'D', 'E'):
        cpath = os.path.join(SCR, f'heightmap_candidate_{tag}.bmp')
        if os.path.exists(cpath):
            _, Hc = read_bmp(cpath)
            out[tag] = measure(Hc, z['P'], z['K'], zm['terr'], z['G'], zm['regs'])
    json.dump(out, open(os.path.join(SCR, 'measures.json'), 'w'), indent=1)
    cols = [k for k in ('before', 'D', 'E', 'base') if k in out]
    rows = [('Land above 150', lambda r: f"{r['above150']*100:.1f}%"),
            ('Flat high tables (share of land)', lambda r: f"{r['table_share']*100:.2f}%"),
            ('Largest table (px)', lambda r: f"{r['largest_table']:,}"),
            ('Densest 11-value height band above 140 (share of land)', lambda r: f"{r['ceiling_11_share']*100:.1f}%"),
            ('Land height p50 / p95 / p99', lambda r: f"{r['land_H_pct'][1]:.0f} / {r['land_H_pct'][3]:.0f} / {r['land_H_pct'][4]:.0f}"),
            ('Wall faces per million land px', lambda r: f"{r['walls_per_M']:.0f}"),
            ('Land slope p50 / p90 / p99', lambda r: ' / '.join(f'{x:.2f}' for x in r['slope_pct'])),
            ('Shore with jump 30+ within 4 px', lambda r: f"{r['coast_jump']['30']*100:.1f}%"),
            ('Shore with jump 60+ within 4 px', lambda r: f"{r['coast_jump']['60']*100:.2f}%"),
            ('Mountain-typed land: flat / ridge / valley', lambda r: f"{r['mtn']['flat']*100:.1f}% / {r['mtn']['ridge']*100:.1f}% / {r['mtn']['valley']*100:.1f}%"),
            ('Mountain-typed land: table share', lambda r: f"{r['mtn']['table']*100:.1f}%"),
            ('Relief land (31 px range 30+): share of land', lambda r: f"{r['relief']['px_share']*100:.1f}%"),
            ('Relief land: flat / ridge / valley', lambda r: f"{r['relief']['flat']*100:.1f}% / {r['relief']['ridge']*100:.1f}% / {r['relief']['valley']*100:.1f}%"),
            ('Relief land: median slope / median 31 px relief', lambda r: f"{r['relief']['slope_med']:.2f} / {r['relief']['rel31_med']:.0f}"),
            ('Land provinces spanning 60+ / 40+ height units', lambda r: f"{r['prov_span60']*100:.1f}% / {r['prov_span40']*100:.1f}%")]
    print('| Measure | ' + ' | '.join({'before': 'ZIN today', 'A': 'Candidate A', 'B': 'Candidate B', 'C': 'Candidate C', 'D': 'Candidate D', 'E': 'Candidate E', 'base': 'Base game'}[c] for c in cols) + ' |')
    print('| --- |' + ' --- |' * len(cols))
    for name, f in rows:
        print(f'| {name} | ' + ' | '.join(f(out[c]) for c in cols) + ' |')
    last = 'E' if 'E' in out else 'D'
    if last in out:
        print('\n| Region | Above 150 today / new | Walls per M today / new | Coast 30+ today / new | Slope p99 today / new |')
        print('| --- | --- | --- | --- | --- |')
        for name, b in out['before']['regions'].items():
            a = out[last]['regions'][name]
            print(f"| {name} | {b['above150']*100:.1f}% / {a['above150']*100:.1f}% | {b['walls_per_M']:.0f} / {a['walls_per_M']:.0f} | "
                  f"{(b['coast30'] or 0)*100:.1f}% / {(a['coast30'] or 0)*100:.1f}% | {b['slope_p99']:.1f} / {a['slope_p99']:.1f} |")


if __name__ == '__main__':
    main()
