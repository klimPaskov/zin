#!/usr/bin/env python3
# After a diagnostic edit of the private Linux copy (see diag-gdb.sh), zin-live.sh sync refuses with "Edited private file".
# This lists or restores the files of the copy that no longer match the hashes of the copy's own manifests.
#   python3 diag-restore.py list <file>       writes the mismatched relative paths to <file>
#   python3 diag-restore.py restore <folder>  copies each from <folder>/<relative path> when its hash is the manifest's
# The originals come from the commit the copy was last synced from, for example on Windows:
#   git show <applied commit>:<path> > <folder>/<path>   for every listed path
import pathlib, json, hashlib, sys, shutil
dest = pathlib.Path('/home/klim/.local/share/zin-acceptance-20261015/profile/mod/zin')
files = {f['relativePath']: f['sha256'] for f in json.loads((dest / '.hoi4-agent-world.json').read_text())['files']}
c = dest / '.zin-content.json'
if c.exists(): files.update({f['relativePath']: f['sha256'] for f in json.loads(c.read_text())['files']})
sha = lambda p: hashlib.sha256(p.read_bytes()).hexdigest()
# art/source/ (the art's provenance and manifests) is never read by the game and lanes commit to it after every apply, so its files are
# copied as the tree holds them, without the applied manifest's hash check; every file the game reads keeps the strict check (the lead,
# 28 November 2026, after 'Stale source: art/source/provenance.jsonl' stopped a long run's syncs).
bad = [n for n, d in files.items() if not n.startswith('art/source/') and (dest / n).exists() and sha(dest / n) != d]
missing = [n for n, d in files.items() if not (dest / n).exists()]
if sys.argv[1] == 'list':
    pathlib.Path(sys.argv[2]).write_text('\n'.join(bad) + '\n')
    print('mismatched', len(bad), 'missing', len(missing), missing[:5])
else:
    src = pathlib.Path(sys.argv[2]); ok = 0
    for n in bad:
        s = src / n
        if s.exists() and sha(s) == files[n]:
            shutil.copy2(s, dest / n); ok += 1
        else:
            print('no good original for', n)
    print('restored', ok, 'of', len(bad))
