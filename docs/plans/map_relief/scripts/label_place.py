"""The owner's region labels placed on today's map through the whole-sheet fits (owner answer 268, the world lane's request of
27 November 2026: every realm label of his map becomes a realm): python label_place.py [sheet ...]   (default every sheet but dead)

Reads the 711 drawn labels (docs/generation/name_assignments.json: each label's mosaic position, `sourcePosition`, 0 to 1 of the
working mosaic) and the survey's inventory (docs/plans/world_build/survey/labels.csv: each label's sheet and type); for every
row of type region or land_region on a sheet, the label goes through that sheet's registered transform (aoaz.repaired.json
`sheets`) and the refinement this lane measured (docs/plans/map_relief/sheet_fits.json: shift and per-axis scale about the box
centre), so it lands where sheet_fit.py's warped sheet shows it. No drawing pixel is read.
Writes docs/plans/map_relief/features/labels_<sheet>.json: per label its name, `at` (game px), the realm holding that point on
today's map (newest holders), `conf` (the label's reading confidence and the sheet's fit: high where the coast median is under
6 px, medium under 15 px, low above or where the fit ran to its limit), and for a label on sea or off the map `land_at` and
`land_holder`, the nearest land within 80 px, or null.
"""
import csv, json, os, sys
import numpy as np
from scipy import ndimage as ndi

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))
sys.path.insert(0, HERE)
import sheet_fit as SF            # forward() and the model path
import region_picture as RP       # realm_map()

GW, GH = 5120, 2560


def fit_quality(rec):
    if rec is None: return 'none'
    m = rec.get('coast_residual_median_px') or 99; f = rec['fit']
    at_limit = abs(f['sx'] - 1) >= 0.095 or abs(f['sy'] - 1) >= 0.095
    if m < 6 and not at_limit: return 'high'
    if m < 15 and not at_limit: return 'medium'
    return 'low'


def main():
    sheets = json.load(open(SF.MODEL, encoding='utf-8'))['sheets']
    fits = json.load(open(SF.FITS, encoding='utf-8'))
    src = json.load(open(os.path.join(REPO, 'docs', 'generation', 'name_assignments.json'), encoding='utf-8'))
    rows = list(csv.DictReader(open(os.path.join(REPO, 'docs', 'plans', 'world_build', 'survey', 'labels.csv'), encoding='utf-8-sig')))
    assert len(rows) == len(src)
    want = sys.argv[1:] or sorted({r['sheet'] for r in rows} - {'dead', ''})
    L, names, PROV, WET = RP.realm_map()
    land = ~WET[PROV]
    for sh in want:
        s = sheets[sh]; rec = fits.get(sh); q = fit_quality(rec)
        if rec:
            x0, y0, x1, y1 = rec['box']; cx, cy = (x0 + x1) / 2, (y0 + y1) / 2; f = rec['fit']
        out = []
        for r, a in zip(rows, src):
            if r['sheet'] != sh or r['type'] not in ('region', 'land_region'): continue
            assert r['name'] == a['name'] and r['scan'] == a['scan'], (r['name'], a['name'])
            wx, wy = SF.forward(s, (a['sourcePosition']['x'], a['sourcePosition']['y']))
            gx, gy = wx * GW, wy * GH
            if rec: gx, gy = cx + (gx - cx) * f['sx'] + f['dx'], cy + (gy - cy) * f['sy'] + f['dy']
            ix, iy = int(round(gx)) % GW, int(round(gy))
            on = 0 <= iy < GH and bool(land[iy, ix])
            item = {'name': a['name'], 'type': r['type'], 'at': [round(gx), round(gy)], 'reading': a['confidence'],
                    'conf': ('low' if a['confidence'] != 'confirmed' else q), 'on_land': on,
                    'holder': names[L[iy, ix] - 1] if on and L[iy, ix] else None}
            if not on:
                y0w, x0w = max(0, iy - 80), ix - 80
                win = np.take(land[y0w:max(0, iy) + 81], np.arange(ix - 80, ix + 81) % GW, axis=1) if iy < GH + 80 else None
                hit = None
                if win is not None and win.size and win.any():
                    d, (jy, jx) = ndi.distance_transform_edt(~win, return_indices=True)
                    ly, lx = min(max(iy - y0w, 0), win.shape[0] - 1), 80
                    if d[ly, lx] <= 80:
                        py, px = y0w + jy[ly, lx], (x0w + jx[ly, lx]) % GW
                        hit = {'land_at': [int(px), int(py)], 'land_holder': names[L[py, px] - 1] if L[py, px] else None}
                item.update(hit or {'land_at': None, 'land_holder': None})
            out.append(item)
        p = os.path.join(HERE, '..', 'features', f'labels_{sh}.json')
        json.dump({'sheet': sh, 'fit': rec and {k: rec[k] for k in ('fit', 'coast_residual_median_px', 'coast_residual_p90_px')}, 'fit_quality': q,
                   'source': 'docs/generation/name_assignments.json sourcePosition through the sheet transform and this lane\'s refinement',
                   'labels': out}, open(p, 'w', encoding='utf-8', newline='\n'), indent=1, ensure_ascii=False)
        print(sh, len(out), 'labels;', sum(1 for i in out if i['on_land']), 'on land; fit', q)


if __name__ == '__main__':
    main()
