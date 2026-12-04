"""Does the map record agree with the files? python record_check.py [MODDIR]   (default: the mod)
Reads .hoi4-agent-world.json (the map tool's record of the world outputs it manages: relativePath and sha256 per file) and
compares every entry with the bytes on disk. Exit 1 with the list when any file differs or is missing. Read-only."""
import hashlib, json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
MOD = sys.argv[1] if len(sys.argv) > 1 else os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))
rec = json.load(open(os.path.join(MOD, '.hoi4-agent-world.json'), encoding='utf-8'))
bad = []
for e in rec['files']:
    p = os.path.join(MOD, *e['relativePath'].split('/'))
    if not os.path.exists(p): bad.append(('missing', e['relativePath'])); continue
    if hashlib.sha256(open(p, 'rb').read()).hexdigest() != e['sha256']: bad.append(('differs', e['relativePath']))
print(f"{len(rec['files'])} recorded files; {len(bad)} disagree", bad[:10])
sys.exit(1 if bad else 0)
