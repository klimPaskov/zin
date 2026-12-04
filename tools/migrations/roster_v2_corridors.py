"""Roster v2: corridors (the lead's ruling of 22 November 2026, on Aenor's southern lobe in pass 8: "a lobe joined by a corridor one or two
states wide must fail, whatever its size"). The state graph cannot see width, so this check works on pixels.

For each realm, the distance of every pixel of its land to the nearest pixel outside it (another realm, wild land or the sea) gives the
land's half-width. Cutting the land at a half-width t keeps only the parts wider than 2t; a corridor shows as a part that comes loose at a
small t while its own peak half-width stays well above t. A realm fails when, at some t up to CORRIDOR_STATES median state widths of
corridor (t <= CORRIDOR_STATES x the median state's radius), a part other than the largest comes loose that is at least LOBE_STATES median
states in area and whose peak half-width is at least LOBE_RATIO x t. A small bump or a smooth taper is not a lobe.

    python tools/migrations/roster_v2_corridors.py HOLDERS.json [OUT.json] [--realms a,b]

HOLDERS.json is ownership_v2.json or {"holder": [[state, realm], ...]}. Prints one line per realm with a corridor and writes
{"realms": {realm: {"lobes": [{"halfWidth": px, "peak": px, "states": [...]}, ...]}}} to OUT.json when given.
"""
import json
import re
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage
# the newest world map (tools/world/current_world.py): the map rebuild's terrain while it lives on a scratch root, never the mod's old map/
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/world'))
from current_world import world_path, world_label  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
CORRIDOR_STATES = 2.0   # a corridor up to two median states wide
LOBE_STATES = float(__import__('os').environ.get('ZIN_LOBE_STATES', '2.0'))  # a lobe at least two median states in area where it comes loose
LOBE_RATIO = 1.6        # a lobe at least 1.6 times as wide as the corridor that joins it
MIN_HALF_WIDTH = 2.0    # land joined by a pinch of a pixel or two is an isle on a strait, not a corridor
# Accepted lobes, with the reason (remove an entry when the map rebuild's states land); the state-shape exceptions of roster_v2_shape.mjs
# that are strips fail here too and are listed again.
EXCEPTIONS = {
    'aenor': "Aenoro, Aenor's one isle (the lead's ruling), touches the mainland across a strait a few pixels wide",
    'mirolon': "Mirolon's isle off its own coast (the coastal-isle ruling) touches the mainland across a strait a few pixels wide",
    'brundahrim': 'its states are a thin strip of coast under the hills (a state-shape exception)',
    'hendair': 'its states are thin (a state-shape exception); its two northern states hang on a narrow join',
}
ISLE_MASS = 60          # realms wholly on landmasses of at most this many states are not judged (roster_v2_shape.mjs)


def state_pixels():
    prov_of = {}
    for line in (world_path('map/definition.csv')).read_text(encoding='utf8', errors='replace').splitlines():
        f = line.split(';')
        if len(f) >= 5 and f[0].isdigit():
            prov_of[(int(f[1]) << 16) | (int(f[2]) << 8) | int(f[3])] = int(f[0])
    prov_state = {}
    for f in sorted((world_path('history/states')).glob('*.txt')):
        t = f.read_text(encoding='utf8', errors='replace')
        sid = int(re.search(r'\bid\s*=\s*(\d+)', t).group(1))
        for p in re.search(r'\bprovinces\s*=\s*\{([^}]*)\}', t).group(1).split():
            prov_state[int(p)] = sid
    rgb = np.array(Image.open(world_path('map/provinces.bmp')).convert('RGB'), dtype=np.int32)
    packed = (rgb[:, :, 0] << 16) | (rgb[:, :, 1] << 8) | rgb[:, :, 2]
    cols, inv = np.unique(packed, return_inverse=True)
    return np.array([prov_state.get(prov_of.get(int(c)), -1) for c in cols], dtype=np.int32)[inv.reshape(packed.shape)]


def landmass_sizes(terrain):
    adj = {}
    for e in terrain['edges']:
        adj.setdefault(e[0], []).append(e[1]); adj.setdefault(e[1], []).append(e[0])
    mass, seen = {}, set()
    for s in (int(k) for k in terrain['states']):
        if s in seen:
            continue
        comp, q = [], [s]
        seen.add(s)
        while q:
            x = q.pop(); comp.append(x)
            for y in adj.get(x, []):
                if y not in seen:
                    seen.add(y); q.append(y)
        for x in comp:
            mass[x] = len(comp)
    return mass


def corridors(holder, S, terrain, only=None):
    area = {int(k): v['area'] for k, v in terrain['states'].items()}
    mass = landmass_sizes(terrain)
    by = {}
    for s, k in holder.items():
        if k not in ('wild', 'umbravel'):
            by.setdefault(k, []).append(s)
    H, W = S.shape
    out = {}
    for k, ids in sorted(by.items()):
        if only and k not in only:
            continue
        if len(ids) < 3 or all(mass.get(s, 0) <= ISLE_MASS for s in ids):
            continue
        med = float(np.median([area[s] for s in ids if s in area]))
        r_state = np.sqrt(med / np.pi)
        lut = np.zeros(int(S.max()) + 2, dtype=bool)
        lut[[s for s in ids if s < len(lut)]] = True
        full = lut[np.maximum(S, 0)] & (S >= 0)
        ys, xs = np.nonzero(full)
        shift = W // 2 if xs.max() - xs.min() > W // 2 else 0  # the map wraps east-west
        Sx = np.roll(S, shift, axis=1) if shift else S
        if shift:
            full = np.roll(full, shift, axis=1)
            ys, xs = np.nonzero(full)
        y0, y1, x0, x1 = max(0, ys.min() - 2), min(H, ys.max() + 3), max(0, xs.min() - 2), min(W, xs.max() + 3)
        m = full[y0:y1, x0:x1]
        sub = Sx[y0:y1, x0:x1]
        d = ndimage.distance_transform_edt(m)
        lobes, seen_peaks = [], set()
        for t in np.arange(MIN_HALF_WIDTH, CORRIDOR_STATES * r_state + 0.5, 1.0):
            lab, n = ndimage.label(d > t)
            if n < 2:
                continue
            idx = range(1, n + 1)
            sizes = np.asarray(ndimage.sum(np.ones_like(d), lab, idx))
            peaks = np.asarray(ndimage.maximum(d, lab, idx))
            where = ndimage.maximum_position(d, lab, idx)
            main = int(np.argmax(sizes))
            for i in range(n):
                if i == main or sizes[i] < LOBE_STATES * med or peaks[i] < LOBE_RATIO * t:
                    continue
                key = tuple(int(v) for v in where[i])
                if key in seen_peaks:
                    continue
                seen_peaks.add(key)
                # the lobe's states: the realm's states mostly within reach (t) of the loose part
                reach = (ndimage.distance_transform_edt(lab != i + 1) <= t + 1) & m
                vals, counts = np.unique(sub[reach], return_counts=True)
                states = sorted(int(v) for v, c in zip(vals, counts) if v >= 0 and c >= 0.5 * area.get(int(v), 1e9))
                lobes.append({'halfWidth': float(t), 'peak': round(float(peaks[i]), 1), 'states': states})
        if lobes:
            out[k] = {'stateRadius': round(float(r_state), 1), 'lobes': lobes}
    return out


def load_holder(path):
    doc = json.loads(Path(path).read_text(encoding='utf8'))
    return {int(s['id']): s['holder'] for s in doc['states']} if 'states' in doc else {int(s): k for s, k in doc['holder']}


def main():
    a = sys.argv[1:]
    only = set(a[a.index('--realms') + 1].split(',')) if '--realms' in a else None
    terrain = json.loads((ROOT / 'tools/content/data/world/roster_v2_terrain.json').read_text(encoding='utf8'))
    res = corridors(load_holder(a[0]), state_pixels(), terrain, only)
    failing = 0
    for k, v in res.items():
        accepted = EXCEPTIONS.get(k)
        failing += 0 if accepted else 1
        print(('accepted: ' if accepted else 'FAIL: ') + k, 'state radius', v['stateRadius'], ' '.join(f"[corridor {l['halfWidth'] * 2:.0f} px, lobe {l['peak'] * 2:.0f} px wide: {l['states']}]" for l in v['lobes']))
    outs = [x for x in a[1:] if x.endswith('.json')]
    if outs:
        Path(outs[0]).write_text(json.dumps({'realms': res, 'exceptions': EXCEPTIONS}, indent=1) + '\n', encoding='utf8')
    print(f'corridor failures {failing}')
    sys.exit(1 if failing and '--strict' in a else 0)


if __name__ == '__main__':
    main()
