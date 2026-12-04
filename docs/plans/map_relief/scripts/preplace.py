#!/usr/bin/env python3
# Run inside WSL. Files the sync must copy (copy manifest hash differs from the tree's applied manifest) but whose tree bytes moved on
# after the build (other lanes commit art and provenance). "list" writes them to /mnt/c/zmap/relief/preplace.txt; "write" copies each
# from /mnt/c/zmap/relief/pre/<path> (the applied build's bytes, placed by fill_pre.py) into the copy when its hash is the applied manifest's, and sets the
# copy's manifest entry to that hash, so the sync treats it as already current. Any path without a good original stops before writing.
import pathlib, json, hashlib, sys, shutil
dest = pathlib.Path('/home/klim/.local/share/zin-acceptance-20261015/profile/mod/zin')
src = pathlib.Path('/mnt/c/Users/klimp/OneDrive/Documents/Paradox Interactive/Hearts of Iron IV/mod/zin')
pre = pathlib.Path('/mnt/c/zmap/relief/pre')
sha = lambda p: hashlib.sha256(p.read_bytes()).hexdigest()
def entries(root):
    m = {}
    for n in ('.hoi4-agent-world.json', '.zin-content.json'):
        m.update({f['relativePath']: f['sha256'] for f in json.loads((root / n).read_text())['files']})
    return m
old, new = entries(dest), entries(src)
if sys.argv[1] == 'settle':
    # an aborted sync leaves files it already copied at the applied manifest's hash under the copy's old manifest entry
    done = {n for n, d in old.items() if (dest / n).exists() and sha(dest / n) != d and new.get(n) == sha(dest / n)}
    left = [n for n, d in old.items() if (dest / n).exists() and sha(dest / n) != d and n not in done]
    print('copied by the aborted sync', len(done), 'other mismatches', len(left), left[:5])
    if not left:
        for name in ('.hoi4-agent-world.json', '.zin-content.json'):
            man = json.loads((dest / name).read_text())
            for f in man['files']:
                if f['relativePath'] in done: f['sha256'] = new[f['relativePath']]
            (dest / name).write_text(json.dumps(man, indent=1))
        print('settled')
    sys.exit(0 if not left else 3)
if sys.argv[1] == 'list':
    need = [n for n, d in new.items() if old.get(n) != d and (not (src / n).exists() or sha(src / n) != d)]
    pathlib.Path('/mnt/c/zmap/relief/preplace.txt').write_text('\n'.join(need) + '\n'); print('stale in tree', len(need), need[:10])
else:
    need = [l for l in pathlib.Path('/mnt/c/zmap/relief/preplace.txt').read_text().splitlines() if l]
    bad = [n for n in need if not (pre / n).exists() or sha(pre / n) != new[n]]
    assert not bad, bad[:5]
    for n in need:
        (dest / n).parent.mkdir(parents=True, exist_ok=True); shutil.copyfile(pre / n, dest / n)
    for name in ('.hoi4-agent-world.json', '.zin-content.json'):
        man = json.loads((dest / name).read_text()); hit = 0
        for f in man['files']:
            if f['relativePath'] in need: f['sha256'] = new[f['relativePath']]; hit += 1
        if name == '.zin-content.json':
            have = {f['relativePath'] for f in man['files']}
            for n in need:
                if n not in have and n not in old: man['files'].append({'relativePath': n, 'sha256': new[n]})
        (dest / name).write_text(json.dumps(man, indent=1))
    print('preplaced', len(need))
