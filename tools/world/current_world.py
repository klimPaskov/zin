"""The newest world map, for review pictures and terrain checks.

While the map is being rebuilt, the newest accepted terrain (relief, coasts, states) lives on a scratch mod root, and the mod's own map/
still holds the old one. A review picture or a border check that opens the mod's map/ directly shows or judges the old land; that fault
reached the owner twice (the novel's journey maps, then the roster pass pictures). So every such reader takes its map files from here.

    from current_world import world_path, world_label, world_holders, holders_label   # after sys.path.insert(0, '<repo>/tools/world')
    H = Image.open(world_path('map/heightmap.bmp'))
    owner_of = world_holders()                                 # the newest ownership, never the root's history/states owners
    caption = 'Terrain: ' + world_label() + ' | Realms: ' + holders_label()

    python tools/world/current_world.py          # print the root, the terrain and its fingerprint
    python tools/world/current_world.py --lint   # fail if a registered reader opens the mod's map/ or history/states directly

The pointer is tools/content/data/world/current_world.json; ZIN_WORLD_ROOT overrides its root for one run. There is no silent fallback:
a missing root is an error, because falling back to the mod's map/ is the fault this module exists to stop.
"""
import hashlib
import json
import os
import re
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
POINTER = REPO / 'tools/content/data/world/current_world.json'


def pointer():
    return json.loads(POINTER.read_text(encoding='utf8'))


def world_root():
    raw = os.environ.get('ZIN_WORLD_ROOT') or pointer()['root']
    root = Path(raw)
    if not root.is_absolute():
        root = (REPO / root).resolve()
    if not (root / 'map' / 'provinces.bmp').exists():
        raise SystemExit(f'current_world: no map at {root} (pointer {POINTER.relative_to(REPO)}; ZIN_WORLD_ROOT overrides it). '
                         'Restore the root or move the pointer; never fall back to the mod\'s old map.')
    return root


def world_path(rel):
    """A file or folder of the newest world, e.g. 'map/heightmap.bmp', 'map/rivers.bmp', 'history/states'."""
    return world_root() / rel


def world_fingerprint():
    h = hashlib.sha256()
    for rel in ('map/heightmap.bmp', 'map/provinces.bmp'):
        h.update(world_path(rel).read_bytes())
    return h.hexdigest()[:10]


def world_label():
    """One line for a picture's caption: which terrain it shows."""
    p = pointer()
    terrain = p['terrain'] if not os.environ.get('ZIN_WORLD_ROOT') else f'the root {world_root()}'
    return f'{terrain} ({world_fingerprint()})'


def holders_path():
    """The newest realm ownership file; ZIN_WORLD_HOLDERS overrides it for one run."""
    raw = os.environ.get('ZIN_WORLD_HOLDERS') or pointer()['holders']
    path = Path(raw)
    return path if path.is_absolute() else REPO / path


def world_holders():
    """{state id: realm key} from the newest ownership. The map root's history/states owners are the old roster: never draw realms from them."""
    doc = json.loads(holders_path().read_text(encoding='utf8'))
    if 'states' in doc:
        return {int(s['id']): s['holder'] for s in doc['states']}
    return {int(s): k for s, k in doc['holder']}


def holders_label():
    p = pointer()
    name = p.get('holdersLabel', p['holders']) if not os.environ.get('ZIN_WORLD_HOLDERS') else str(holders_path())
    return f'{name} ({hashlib.sha256(holders_path().read_bytes()).hexdigest()[:10]})'


# a reader opens the mod's own map files when a map/ or history/states path is joined to the repo root
DIRECT = re.compile(r"""(ROOT|REPO|ROOT_DIR|MOD_ROOT)\s*[/,]\s*['"](map/|map['"]|history/states|history['"])""")


def lint():
    bad = []
    for rel in pointer()['readers']:
        f = REPO / rel
        if not f.exists():
            bad.append(f'{rel}: registered reader is missing')
            continue
        text = f.read_text(encoding='utf8', errors='replace')
        for n, line in enumerate(text.splitlines(), 1):
            if DIRECT.search(line) and 'current_world' not in line:
                bad.append(f'{rel}:{n}: reads the mod\'s own map directly: {line.strip()}')
        if 'current_world' not in text:
            bad.append(f'{rel}: does not take its map from tools/world/current_world.py')
    return bad


def main():
    if '--lint' in sys.argv:
        bad = lint()
        for b in bad:
            print(b)
        print(f'current_world lint: {len(bad)} finding(s)')
        sys.exit(1 if bad else 0)
    print(f'root: {world_root()}')
    print(f'terrain: {world_label()}')
    print(f'holders: {holders_label()} ({len(world_holders())} states)')


if __name__ == '__main__':
    main()
