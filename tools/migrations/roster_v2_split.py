"""Roster v2: split realms (the owner's answer 150 of 22 November 2026, on Zol's march: "why is there land between dead lands territory?
There can't be land there. All zol's territory must be connected."). A realm's land may lie on several landmasses across the water, as an
isle realm's does, but on any one landmass it must be one piece: two pieces of a realm on the same landmass have another realm's land (or
the wild) between them, and the realm fails. Works on the state graph (tools/content/data/world/roster_v2_terrain.json).

    python tools/migrations/roster_v2_split.py HOLDERS.json [OUT.json] [--realms a,b]

HOLDERS.json is ownership_v2.json or {"holder": [[state, realm], ...]}. Prints one line per failing realm with its pieces on the shared
landmass (largest first) and writes {"realms": {realm: [[states], ...]}} to OUT.json when given.
"""
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from roster_v2_corridors import ROOT, load_holder  # noqa: E402

# Accepted splits, with the reason (remove an entry when its cause goes).
EXCEPTIONS = {}


def split_realms(holder, terrain, only=None):
    adj = {}
    for e in terrain['edges']:
        adj.setdefault(e[0], []).append(e[1]); adj.setdefault(e[1], []).append(e[0])
    mass, m = {}, 0
    for s in sorted(int(k) for k in terrain['states']):
        if s in mass:
            continue
        m += 1
        q = [s]; mass[s] = m
        while q:
            x = q.pop()
            for y in adj.get(x, []):
                if y not in mass:
                    mass[y] = m; q.append(y)
    by = {}
    for s, k in holder.items():
        if k and k != 'wild' and (only is None or k in only):
            by.setdefault(k, set()).add(s)
    out = {}
    for k, states in sorted(by.items()):
        seen, pieces = set(), []
        for s in sorted(states):
            if s in seen:
                continue
            part, q = [], [s]
            seen.add(s)
            while q:
                x = q.pop(); part.append(x)
                for y in adj.get(x, []):
                    if y in states and y not in seen:
                        seen.add(y); q.append(y)
            pieces.append(sorted(part))
        on = {}
        for p in pieces:
            on.setdefault(mass[p[0]], []).append(p)
        shared = [sorted(ps, key=lambda p: (-len(p), p)) for ps in on.values() if len(ps) > 1]
        if shared:
            out[k] = [p for ps in shared for p in ps]
    return out


def failures(res):
    return {k: v for k, v in res.items() if k not in EXCEPTIONS}


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    only = None
    if '--realms' in sys.argv:
        v = sys.argv[sys.argv.index('--realms') + 1]
        only = set(v.split(',')); args.remove(v)
    terrain = json.loads((ROOT / 'tools/content/data/world/roster_v2_terrain.json').read_text(encoding='utf8'))
    res = split_realms(load_holder(Path(args[0])), terrain, only)
    for k in sorted(res):
        mark = ' (accepted: ' + EXCEPTIONS[k] + ')' if k in EXCEPTIONS else ''
        print(f"{k} split on one landmass: " + ' / '.join(', '.join(map(str, p)) for p in res[k]) + mark)
    print(f"split realms: {len(failures(res))}")
    if len(args) > 1:
        Path(args[1]).write_text(json.dumps({'realms': res}, indent=1), encoding='utf8')


if __name__ == '__main__':
    main()
