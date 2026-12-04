"""Lay the top bar x10 overlay over another test overlay, for one game start that carries both.

    python merge_overlay.py <other overlay dir> <topbar overlay dir> <out dir>

Both overlays are in the form of tools/acceptance/overlay-build.mjs: files/ (only the files they change), world.json and content.json
(the manifests the profile copy is left with). The result is the other overlay with the top bar's files added: its own files and
world.json unchanged, its content.json with the top bar's entries set in place (each top bar file's hash; a file new to the mod is
appended).

Refuses, and writes nothing, when:
  - a file is carried by both overlays, or a top bar file is in the other's world manifest;
  - a top bar file's hash differs from the top bar overlay's own content entry (a stale or edited overlay);
  - the out dir is one of the inputs.
The other overlay's base.txt (a path relative to its parent) is kept; the out dir must then sit beside the other overlay.
"""
import hashlib
import json
import pathlib
import shutil
import sys


def sha(p):
    return hashlib.sha256(p.read_bytes()).hexdigest()


def files_of(root):
    d = root / 'files'
    return {p.relative_to(d).as_posix(): p for p in d.rglob('*') if p.is_file()} if d.is_dir() else {}


def main():
    if len(sys.argv) != 4:
        sys.exit(__doc__)
    other, topbar, out = (pathlib.Path(a).resolve() for a in sys.argv[1:])
    if out in (other, topbar):
        sys.exit('refused: the out dir is one of the inputs')
    for d in (other, topbar):
        for f in ('world.json', 'content.json'):
            if not (d / f).is_file():
                sys.exit(f'refused: {d} has no {f}')
    mine, theirs = files_of(topbar), files_of(other)
    both = sorted(set(mine) & set(theirs))
    if both:
        sys.exit('refused: carried by both overlays:\n  ' + '\n  '.join(both))
    world = {f['relativePath'] for f in json.loads((other / 'world.json').read_text(encoding='utf-8'))['files']}
    in_world = sorted(set(mine) & world)
    if in_world:
        sys.exit('refused: top bar files in the other overlay\'s world manifest:\n  ' + '\n  '.join(in_world))
    my_content = {f['relativePath']: f['sha256'] for f in json.loads((topbar / 'content.json').read_text(encoding='utf-8'))['files']}
    hashes = {}
    for rel, p in sorted(mine.items()):
        h = sha(p)
        if my_content.get(rel) != h:
            sys.exit(f'refused: {rel} does not match the top bar overlay\'s content entry (stale or edited overlay)')
        hashes[rel] = h
    if (other / 'base.txt').is_file() and out.parent != other.parent:
        sys.exit('refused: the other overlay names a base (base.txt) relative to its folder; put the out dir beside it')
    content = json.loads((other / 'content.json').read_text(encoding='utf-8'))
    entries = {f['relativePath']: f for f in content['files']}
    added = 0
    for rel, h in hashes.items():
        if rel in entries:
            entries[rel]['sha256'] = h
        else:
            content['files'].append({'relativePath': rel, 'sha256': h})
            added += 1
    if out.exists():
        shutil.rmtree(out)
    shutil.copytree(other, out)
    for rel, p in mine.items():
        q = out / 'files' / rel
        q.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(p, q)
    with open(out / 'content.json', 'w', encoding='utf-8', newline='\n') as f:
        f.write(json.dumps(content, indent=2) + '\n')
    print(f'merged: {len(theirs)} files of {other.name} and {len(mine)} of {topbar.name} ({added} new to the content manifest) into {out}')


if __name__ == '__main__':
    main()
