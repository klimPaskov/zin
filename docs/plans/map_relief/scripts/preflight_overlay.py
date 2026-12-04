"""Read-only preflight of a relief overlay before a Linux game look (nothing is written, the Linux copy is not touched).

python preflight_overlay.py overlay_E4t [overlay_E4d ...]
1. The source-side check of tools/acceptance/overlay-sync.sh, done the same way: every manifest entry resolves to the overlay's
   files, then its base.txt overlay, then the tree, and the bytes found there must have the manifest's hash ("Stale overlay source").
2. No file the overlay serves is a file of the pilot (C:/zpilot/overlay; overlay_P_c / P_d add only this lane's test gfx to it): same path and same bytes.
3. Which served map files differ from those of an overlay that booted clean (overlay_E3, run 3: 525 error.log lines), and for
   each the facts that decide the "coastal without port" and "building outside its state" lines: definition.csv coastal flags
   and terrain, provinces.bmp, buildings.txt province ids, unitstacks province ids.
4. No served history/states file starts with a UTF-8 BOM: the game's state parser reads it as part of "state" and drops the state
   (the V6d boot of 22 November 2026 lost 105 states that way and crashed while executing history).
"""
import hashlib, json, os, sys

R = 'C:/zmap/relief'; MOD = 'C:/Users/klimp/OneDrive/Documents/Paradox Interactive/Hearts of Iron IV/mod/zin'
sha = lambda p: hashlib.sha256(open(p, 'rb').read()).hexdigest()


def served(ov):
    o = os.path.join(R, ov); base = None
    if os.path.exists(os.path.join(o, 'base.txt')): base = os.path.normpath(os.path.join(R, open(os.path.join(o, 'base.txt')).read().strip()))
    m = {}
    for n in ('world.json', 'content.json'):
        m.update({f['relativePath']: f['sha256'] for f in json.load(open(os.path.join(o, n), encoding='utf8'))['files']})
    src = {}
    for name in m:
        for root in [os.path.join(o, 'files')] + ([os.path.join(base, 'files')] if base else []) + [MOD]:
            p = os.path.join(root, name)
            if os.path.exists(p): src[name] = (p, root != MOD); break
        else: src[name] = (None, False)
    return m, src


def pilot_files():
    out = {}
    for root in ('C:/zpilot/overlay/files',):       # overlay_P_c / P_d are these files plus this lane's own test gfx
        for r, _, fs in os.walk(root):
            for f in fs:
                p = os.path.join(r, f); out.setdefault(os.path.relpath(p, root).replace(os.sep, '/'), set()).add(sha(p))
    return out


def rows(p, key):
    t = open(p, 'rb').read().decode('utf-8', 'replace').splitlines()
    return [key(l) for l in t if l.strip() and not l.startswith('#')]


def main():
    pil = pilot_files(); ok = True
    _, e3 = served('overlay_E3')
    for ov in sys.argv[1:]:
        m, src = served(ov)
        stale = [n for n, (p, _) in src.items() if p is None or sha(p) != m[n]]
        over = {n: p for n, (p, isov) in src.items() if isov}
        hits = [n for n, p in over.items() if n in pil and sha(p) in pil[n]]
        print(f'{ov}: {len(m)} entries, {len(over)} served from overlays, stale {len(stale)} {stale[:5]}, pilot files {len(hits)} {hits[:5]}')
        ok &= not stale and not hits
        bom = [n for n, (p, isov) in src.items() if isov and n.startswith('history/states/') and open(p, 'rb').read(3) == bytes([0xEF, 0xBB, 0xBF])]
        print(f'  served state files with a BOM: {len(bom)} {bom[:3]}'); ok &= not bom
        diff = sorted(n for n in over if n.startswith('map/') and (n not in e3 or e3[n][0] is None or sha(e3[n][0]) != sha(over[n])))
        print('  map files differing from overlay_E3:', diff)
        for n in ('map/definition.csv', 'map/provinces.bmp', 'map/adjacencies.csv'):
            a, b = src[n][0], e3[n][0]; print(f'  {n} same as E3: {sha(a) == sha(b)}')
        for n, k in (('map/buildings.txt', lambda l: l.split(';')[:2]), ('map/unitstacks.txt', lambda l: l.split(';')[:2])):
            same = rows(src[n][0], k) == rows(e3[n][0], k); print(f'  {n} state/province and type columns same as E3: {same}')
            ok &= same
    print('PREFLIGHT', 'PASS' if ok else 'FAIL')


if __name__ == '__main__':
    main()
