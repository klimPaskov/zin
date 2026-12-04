"""Roster v2: the terrain graph of the states (the lead's ruling of 22 November 2026: borders follow ridges, rivers, lake shores and
coasts; realms are compact). Reads the map in the mod and writes tools/content/data/world/roster_v2_terrain.json:

  states  id -> area (land pixels), perimeter (pixels on its outline), meanHeight, mountain (share of pixels above the mountain line),
          region (strategic region of most of its provinces), centroid [x, y]
  edges   [a, b, length, borderHeight, ridge, river, regionLine]: two states that touch by land, the length of their shared border in
          pixels, the mean height on that border, how far the border stands above the lower of the two states' mean heights (a ridge
          between them), the share of the border on a river, and whether a strategic-region line runs there.

The map wraps east to west. Deterministic; numpy and Pillow only.

    python tools/migrations/roster_v2_terrain.py
"""
import json
import sys
import re
from pathlib import Path

import numpy as np
from PIL import Image
# the newest world map (tools/world/current_world.py): the map rebuild's terrain while it lives on a scratch root, never the mod's old map/
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/world'))
from current_world import world_path, world_label  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'tools/content/data/world/roster_v2_terrain.json'
MOUNTAIN = 175  # heightmap value above which a pixel counts as mountain on this map


def main():
    # province of every pixel
    prov_of_colour = {}
    for line in (world_path('map/definition.csv')).read_text(encoding='utf8', errors='replace').splitlines():
        f = line.split(';')
        if len(f) >= 5 and f[0].isdigit():
            prov_of_colour[(int(f[1]) << 16) | (int(f[2]) << 8) | int(f[3])] = int(f[0])
    rgb = np.array(Image.open(world_path('map/provinces.bmp')).convert('RGB'), dtype=np.int32)
    packed = (rgb[:, :, 0] << 16) | (rgb[:, :, 1] << 8) | rgb[:, :, 2]
    colours, inverse = np.unique(packed, return_inverse=True)
    inverse = inverse.reshape(packed.shape)
    # state of every province, strategic region of every province
    prov_state, state_ids = {}, []
    for f in sorted((world_path('history/states')).glob('*.txt')):
        t = f.read_text(encoding='utf8', errors='replace')
        sid = int(re.search(r'\bid\s*=\s*(\d+)', t).group(1))
        state_ids.append(sid)
        for p in re.search(r'\bprovinces\s*=\s*\{([^}]*)\}', t).group(1).split():
            prov_state[int(p)] = sid
    prov_region = {}
    for f in (world_path('map/strategicregions')).glob('*.txt'):
        t = f.read_text(encoding='utf8', errors='replace')
        rid = int(re.search(r'\bid\s*=\s*(\d+)', t).group(1))
        m = re.search(r'\bprovinces\s*=\s*\{([^}]*)\}', t)
        if m:
            for p in m.group(1).split():
                prov_region[int(p)] = rid
    lut_state = np.array([prov_state.get(prov_of_colour.get(int(c)), -1) for c in colours], dtype=np.int32)
    lut_region = np.array([prov_region.get(prov_of_colour.get(int(c)), -1) for c in colours], dtype=np.int32)
    S = lut_state[inverse]
    R = lut_region[inverse]
    H = np.array(Image.open(world_path('map/heightmap.bmp')), dtype=np.float32)
    RIV = np.array(Image.open(world_path('map/rivers.bmp'))) < 12
    Hh, W = S.shape
    land = S >= 0
    # per state: area, mean height, mountain share, centroid, region (majority)
    ids = S[land]
    n = int(ids.max()) + 1
    area = np.bincount(ids, minlength=n)
    hsum = np.bincount(ids, weights=H[land], minlength=n)
    msum = np.bincount(ids, weights=(H[land] > MOUNTAIN).astype(np.float32), minlength=n)
    ys, xs = np.nonzero(land)
    ang = xs / W * 2 * np.pi
    cs = np.bincount(ids, weights=np.cos(ang), minlength=n)
    sn = np.bincount(ids, weights=np.sin(ang), minlength=n)
    ysum = np.bincount(ids, weights=ys, minlength=n)
    # region by majority: count (state, region) pairs
    pair = ids.astype(np.int64) * 100000 + np.maximum(R[land], 0)
    pu, pc = np.unique(pair, return_counts=True)
    region = {}
    best = {}
    for p, c in zip(pu.tolist(), pc.tolist()):
        s, r = divmod(p, 100000)
        if c > best.get(s, 0):
            best[s], region[s] = c, r
    # borders: each pixel against its right (wrapping) and lower neighbour
    perim = np.zeros(n, dtype=np.int64)
    acc = {}
    for dy, dx in ((0, 1), (1, 0)):
        A = S[: Hh - dy, :]
        B = np.roll(S, -dx, axis=1)[: Hh - dy, :] if dx else S[dy:, :]
        HA = H[: Hh - dy, :]
        HB = np.roll(H, -dx, axis=1)[: Hh - dy, :] if dx else H[dy:, :]
        RA = RIV[: Hh - dy, :]
        RB = np.roll(RIV, -dx, axis=1)[: Hh - dy, :] if dx else RIV[dy:, :]
        diff = A != B
        # outline length of every land state (against anything else, sea included)
        for X in (A, B):
            m = diff & (X >= 0)
            perim += np.bincount(X[m], minlength=n)
        both = diff & (A >= 0) & (B >= 0)
        a, b = A[both], B[both]
        lo, hi = np.minimum(a, b), np.maximum(a, b)
        key = lo.astype(np.int64) * 100000 + hi
        hmean = (HA[both] + HB[both]) / 2
        riv = (RA[both] | RB[both]).astype(np.float32)
        ku, kinv = np.unique(key, return_inverse=True)
        cnt = np.bincount(kinv)
        hs = np.bincount(kinv, weights=hmean)
        rs = np.bincount(kinv, weights=riv)
        for k, c, h, r in zip(ku.tolist(), cnt.tolist(), hs.tolist(), rs.tolist()):
            e = acc.setdefault(k, [0, 0.0, 0.0])
            e[0] += c
            e[1] += h
            e[2] += r
    states = {}
    for s in state_ids:
        if s >= n or area[s] == 0:
            continue
        a = ang_mean = np.arctan2(sn[s], cs[s])
        if ang_mean < 0:
            ang_mean += 2 * np.pi
        states[str(s)] = {
            'area': int(area[s]), 'perimeter': int(perim[s]), 'meanHeight': round(float(hsum[s] / area[s]), 1),
            'mountain': round(float(msum[s] / area[s]), 3), 'region': region.get(s),
            'centroid': [int(round(ang_mean / (2 * np.pi) * W)), int(round(ysum[s] / area[s]))],
        }
    edges = []
    for k in sorted(acc):
        a, b = divmod(k, 100000)
        c, h, r = acc[k]
        if str(a) not in states or str(b) not in states:
            continue
        bh = h / c
        lower = min(states[str(a)]['meanHeight'], states[str(b)]['meanHeight'])
        edges.append([a, b, c, round(bh, 1), round(max(0.0, bh - lower), 1), round(r / c, 3), int(states[str(a)]['region'] != states[str(b)]['region'])])
    with open(OUT, 'w', encoding='utf8', newline='\n') as fh:
        json.dump({'schema': 1, 'note': __doc__.strip().split('\n\n')[0], 'mountainLine': MOUNTAIN, 'states': states, 'edges': edges}, fh)
        fh.write('\n')
    print(len(states), 'states', len(edges), 'land borders')


if __name__ == '__main__':
    main()
