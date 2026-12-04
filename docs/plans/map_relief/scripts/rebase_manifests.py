"""Rebase a relief overlay's manifests on the tree's current ones after a content apply (python rebase_manifests.py V6 V7).

world.json becomes the tree's .hoi4-agent-world.json with the overlay's own files' hashes; content.json becomes the tree's
.zin-content.json. The overlay's files are not touched. It refuses when the tree's manifest names one of the overlay's files
under a path the overlay does not serve the same way (a file missing from the tree's manifest), and it prints every world entry
outside the overlay whose hash moved, so an apply that changed map or state files under the overlay is seen before a boot.
"""
import hashlib, json, os, sys
from common import SCR, MOD


def main():
    tw = json.load(open(os.path.join(MOD, '.hoi4-agent-world.json'), encoding='utf8'))
    for name in sys.argv[1:]:
        o = os.path.join(SCR, f'overlay_{name}'); fd = os.path.join(o, 'files')
        old = {f['relativePath']: f.get('sha256') for f in json.load(open(os.path.join(o, 'world.json'), encoding='utf8'))['files']}
        mine = {}
        for r, _, fs in os.walk(fd):
            for f in fs:
                p = os.path.join(r, f); mine[os.path.relpath(p, fd).replace(os.sep, '/')] = hashlib.sha256(open(p, 'rb').read()).hexdigest()
        w = json.loads(json.dumps(tw)); have = set()
        for f in w['files']:
            rel = f['relativePath']
            if rel in mine: f['sha256'] = mine[rel]; have.add(rel)
        missing = sorted(set(mine) - have); assert not missing, missing[:5]
        moved = [f['relativePath'] for f in w['files'] if f['relativePath'] not in mine and old.get(f['relativePath']) != f.get('sha256')]
        print(f'overlay_{name}: {len(mine)} own files, world entries moved outside the overlay: {moved}')
        json.dump(w, open(os.path.join(o, 'world.json'), 'w', encoding='utf8', newline='\n'), indent=2)
        with open(os.path.join(MOD, '.zin-content.json'), 'rb') as a, open(os.path.join(o, 'content.json'), 'wb') as b: b.write(a.read())


if __name__ == '__main__':
    main()
