"""Fill SCR/pre/ with the applied build's own bytes of every path in SCR/preplace.txt: python fill_pre.py

preplace.py list (run inside WSL) names the files the restore sync must copy into the Linux copy whose bytes in the tree moved on
after the build (other lanes keep committing art/source/provenance.jsonl and docs). Each is found in the path's git history by the
tree manifest's hash (boot_overlays.built_bytes) and written to SCR/pre/<path>, where preplace.py write takes it. A path whose
build bytes no commit holds stops the script (exit 3), so the run stops before any copy file changes. 23 November 2026: the restore
sync of the second V6d start refused on "Stale source: art/source/provenance.jsonl" after the apply of 5ce2aeac5.
"""
import json, os, shutil, sys
from common import SCR, MOD
from boot_overlays import built_bytes


def main():
    need = [l for l in open(os.path.join(SCR, 'preplace.txt'), encoding='utf8').read().splitlines() if l]
    man = {}
    for n in ('.hoi4-agent-world.json', '.zin-content.json'):
        man.update({f['relativePath']: f['sha256'] for f in json.load(open(os.path.join(MOD, n), encoding='utf8'))['files']})
    pre = os.path.join(SCR, 'pre'); shutil.rmtree(pre, ignore_errors=True)
    missing = []
    for rel in need:
        b = built_bytes(rel, man[rel])
        if b is None: missing.append(rel); continue
        p = os.path.join(pre, rel); os.makedirs(os.path.dirname(p), exist_ok=True); open(p, 'wb').write(b)
    print('build bytes placed', len(need) - len(missing), 'missing', missing[:5])
    sys.exit(3 if missing else 0)


if __name__ == '__main__':
    main()
