"""Roster v2: mountain lines (the owner's answer 116 of 22 November 2026: "fix that borders leak beyond mountains, for example hirolon
and tirlan"). A realm fails when it holds land on both sides of the same stretch of a mountain line. The state graph cannot see which
side of a range a state lies on, so this check works on pixels.

The mountain line is the heightmap above MOUNTAIN (the terrain graph's line), cleaned of specks, and its centre line (the skeleton). Every
land pixel within BAND of the mountains is given the nearest centre-line pixel and the direction from it; on one stretch of the line
(a TILE x TILE block of the centre line) the directions point to its two sides. A realm straddles a block when one of its states lies
on one side and another of its states on the other side; a state that lies on both sides itself straddles the line (it goes to the
map rebuild, not to the realm). A realm fails when it straddles at least CREST_LENGTH pixels of mountain line. The line round a range's
end fans out, so a realm that goes round the end of a range does not reach the length. Realms wholly on landmasses of at most ISLE_MASS
states are not judged, as in the shape test and the corridor check (isles keep their chapters' holders).

    python tools/migrations/roster_v2_crests.py HOLDERS.json [OUT.json] [--realms a,b]
    python tools/migrations/roster_v2_crests.py OUT.json --stretches     the stretches as data (tools/content/data/world/roster_v2_crests.json)

HOLDERS.json is ownership_v2.json or {"holder": [[state, realm], ...]}. Prints one line per failing realm and, after them, the states
that straddle a mountain line themselves (for the map rebuild); writes {"realms": {realm: {"length": px, "states": [[a, b], ...]}},
"states": {state: px}} to OUT.json when given.
"""
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage
from skimage.morphology import skeletonize

sys.path.insert(0, str(Path(__file__).resolve().parent))
from roster_v2_corridors import ROOT, ISLE_MASS, landmass_sizes, state_pixels, load_holder  # noqa: E402
# the newest world map (tools/world/current_world.py): the map rebuild's terrain while it lives on a scratch root, never the mod's old map/
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/world'))
from current_world import world_path, world_label  # noqa: E402

MOUNTAIN = 175       # the terrain graph's mountain line (roster_v2_terrain.py)
MIN_RANGE = 400      # mountain pieces smaller than this many pixels are peaks, not lines
BAND = 15            # land up to a median state's radius from the mountains counts as lying beside them
TILE = 10            # one stretch of the centre line
SIDE_PIXELS = 6      # pixels a side needs in a stretch to count
CREST_LENGTH = 20    # a realm fails from two stretches of mountain line held on both sides (Tirlan's 20 px in pass 12)
# Accepted straddles, with the reason (remove an entry when its cause goes).
EXCEPTIONS = {
    'pertolor': 'its two lobes meet on the castle path to the Castle of Yeldenne (an owner fact)',
    'umbravel': "Zol's plateau within its rim and his march on the mainland (worker 3's list, the lead's ruling of 22 November 2026)",
    # owner answer 158 (accepting pass 13e's crossings on relief E4)
    'austklev': 'Morvosoolden and Vaestia, its own east-coast forest land, lie across a ridge (answer 158)',
    'ghaahu': "Huummal and Mhoruu, the yeti's own, lie on both sides of their mountains (answer 158)",
    'konori': 'the Konorar Ford and Izesiron, its own inside the Wall, lie across a low ridge (answer 158)',
    'tessaroth': 'the volcano mass holds both sides of its own ranges; its edge states are wall (answer 158)',
    # realms whose heartland spans a range (the lead's ruling for pass 13c: natural, for the owner to judge on the picture)
    'ambareth': 'its far-coast harbours lie on both sides of the ridge at Bazbarudia, from Dolkuthor to Zafichoria',
    'eekedor': 'its heartland spans the ridge at Seeliretum, between Lendhendrem and Viktara on the other side',
    'glimrik': "its foothills reach up to the Organ Wall Fortress on the Wall's crest, above Wefomerun and Ekhatz Kotz",
    'heodwa': 'its heartland spans the ridge at Irepeel, with Mosvaith and Pand on the other side',
    'holdon': 'its two valleys, Vesttumm and Fentene, lie on either side of one ridge',
    'kethria': 'its valley at Kokoris lies across a ridge from Saelirudor and Kadholon',
    'lerendor': 'its heartland spans the ridges between Nimneelheim, Karunheim, Eildeelkeer, Saelmaelham, Sonargur and Maslithim',
    'ren': 'its heartland spans the ridge at Eisdeel, between Eshkeer and Farnardur',
}


def mountain_sides(S):
    H = np.array(Image.open(world_path('map/heightmap.bmp')), dtype=np.float32)
    land = S >= 0
    M = ndimage.binary_closing((H >= MOUNTAIN) & land, iterations=2) & land
    lab, n = ndimage.label(M)
    if n:
        size = ndimage.sum(M, lab, range(1, n + 1))
        M = np.isin(lab, 1 + np.nonzero(size >= MIN_RANGE)[0])
    skel = skeletonize(M)
    d_m = ndimage.distance_transform_edt(~M)
    _, (qy, qx) = ndimage.distance_transform_edt(~skel, return_indices=True)
    band = land & ~M & (d_m <= BAND)
    py, px = np.nonzero(band)
    sy, sx = qy[py, px], qx[py, px]
    vy, vx = (py - sy).astype(np.float64), (px - sx).astype(np.float64)
    norm = np.hypot(vy, vx)
    ok = norm > 0
    py, px, sy, sx, vy, vx, norm = py[ok], px[ok], sy[ok], sx[ok], vy[ok] / norm[ok], vx[ok] / norm[ok], norm[ok]
    tile = (sy // TILE) * (S.shape[1] // TILE + 1) + sx // TILE
    # the side of each pixel: the sign along the stretch's main direction of approach (the two sides point opposite ways)
    order = np.argsort(tile, kind='stable')
    tile, py, px, vy, vx = tile[order], py[order], px[order], vy[order], vx[order]
    starts = np.r_[0, 1 + np.nonzero(np.diff(tile))[0]]
    ends = np.r_[starts[1:], len(tile)]
    side = np.zeros(len(tile), dtype=np.int8)
    for a, b in zip(starts, ends):
        yy, xx = vy[a:b], vx[a:b]
        cov = np.array([[np.dot(yy, yy), np.dot(yy, xx)], [np.dot(yy, xx), np.dot(xx, xx)]])
        w, v = np.linalg.eigh(cov)
        n = v[:, 1]
        c = yy * n[0] + xx * n[1]
        side[a:b] = np.where(c > 0.5, 1, np.where(c < -0.5, -1, 0))
    return tile, starts, ends, S[py, px], side


def stretches(S):
    """Every stretch of mountain line with land on both sides: (states on one side only, states on the other side only, states on both)."""
    tile, starts, ends, st, side = mountain_sides(S)
    out = []
    for a, b in zip(starts, ends):
        pos, neg = {}, {}
        for s, d in zip(st[a:b].tolist(), side[a:b].tolist()):
            if d > 0:
                pos[s] = pos.get(s, 0) + 1
            elif d < 0:
                neg[s] = neg.get(s, 0) + 1
        P = {s for s, c in pos.items() if c >= SIDE_PIXELS and s >= 0}
        N = {s for s, c in neg.items() if c >= SIDE_PIXELS and s >= 0}
        if P and N:
            out.append((sorted(P - N), sorted(N - P), sorted(P & N)))
    return out


def crests(holder, S, only=None, lines=None):
    realm_len, realm_pairs, state_len = {}, {}, {}
    for P, N, both in (lines if lines is not None else stretches(S)):
        for s in both:
            state_len[s] = state_len.get(s, 0) + TILE
        by_realm = {}
        for i, side in enumerate((P, N)):
            for s in side:
                k = holder.get(s)
                if k and k != 'wild':
                    by_realm.setdefault(k, [set(), set()])[i].add(s)
        for k, (p, q) in by_realm.items():
            if p and q and (only is None or k in only):
                realm_len[k] = realm_len.get(k, 0) + TILE
                realm_pairs.setdefault(k, set()).add((min(p), min(q)) if min(p) < min(q) else (min(q), min(p)))
    terrain = json.loads((ROOT / 'tools/content/data/world/roster_v2_terrain.json').read_text(encoding='utf8'))
    mass = landmass_sizes(terrain)
    mainland = {k for s, k in holder.items() if mass.get(s, 0) > ISLE_MASS}
    realms = {k: {'length': n, 'states': sorted(realm_pairs[k])} for k, n in realm_len.items() if n >= CREST_LENGTH and k in mainland}
    states = {s: n for s, n in state_len.items() if n >= CREST_LENGTH}
    return realms, states


def failures(realms):
    return {k: v for k, v in realms.items() if k not in EXCEPTIONS}


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    only = None
    if '--realms' in sys.argv:
        only = set(sys.argv[sys.argv.index('--realms') + 1].split(','))
        args = [a for a in args if a != sys.argv[sys.argv.index('--realms') + 1]]
    S = state_pixels()
    if '--stretches' in sys.argv:
        # the stretches as data for the shape repair (roster_v2_repair.mjs)
        lines = stretches(S)
        note = ('Roster v2: the stretches of mountain line (tools/migrations/roster_v2_crests.py --stretches, from the map). Each line holds the '
                'states on one side, the states on the other side and the states across it, TILE px of mountain line; a realm fails the '
                'crest check when it holds both sides of LIMIT px or more.')
        doc = {'schema': 1, 'note': note, 'tile': TILE, 'limit': CREST_LENGTH, 'lines': [[p, n, b] for p, n, b in lines]}
        with open(args[0], 'w', encoding='utf8', newline='') as f:
            f.write(json.dumps(doc, separators=(',', ':')))
        print('stretches', len(lines))
        return
    holder = load_holder(Path(args[0]))
    realms, states = crests(holder, S, only)
    for k in sorted(realms):
        v = realms[k]
        mark = ' (accepted: ' + EXCEPTIONS[k] + ')' if k in EXCEPTIONS else ''
        print(f"{k} straddles {v['length']} px of mountain line: {', '.join(f'{a}|{b}' for a, b in v['states'][:12])}{mark}")
    print(f"failing realms: {len(failures(realms))}")
    print('states across a mountain line (for the map rebuild): ' + ', '.join(f'{s} ({n} px)' for s, n in sorted(states.items())))
    if len(args) > 1:
        Path(args[1]).write_text(json.dumps({'realms': realms, 'states': {str(s): n for s, n in sorted(states.items())}}, indent=1), encoding='utf8')


if __name__ == '__main__':
    main()
