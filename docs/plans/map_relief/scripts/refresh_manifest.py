"""Rebuild a relief overlay's manifests against the current tree (after a new content build), keeping its files.

python refresh_manifest.py E4   -> SCR/overlay_E4/world.json and content.json from the tree's .hoi4-agent-world.json and
.zin-content.json, with every overlay file's own hash; the old manifests are kept as world.prev.json and content.prev.json.
Valid only while the tree files the overlay was derived from are unchanged (map/, history/states/, common/terrain/): the script
refuses when git shows a change to them after the overlay's world.json was written.
"""
import hashlib, json, os, shutil, subprocess, sys, datetime
from common import SCR, MOD

TAG = sys.argv[1] if len(sys.argv) > 1 else 'E4'
O = os.path.join(SCR, f'overlay_{TAG}')
since = datetime.datetime.fromtimestamp(os.path.getmtime(os.path.join(O, 'world.json'))).strftime('%Y-%m-%d %H:%M:%S')
ch = subprocess.run(['git', '-C', MOD, 'log', f'--since={since}', '--format=%h', '--', 'map', 'history/states', 'common/terrain'],
                    capture_output=True, text=True, check=True).stdout.split()
dirty = subprocess.run(['git', '-C', MOD, 'status', '--porcelain', '--', 'map', 'history/states', 'common/terrain'],
                       capture_output=True, text=True, check=True).stdout.strip()
assert not ch and not dirty, f'source files changed since {since}: {ch} {dirty[:300]}'
files = {}
for root, _, fs in os.walk(os.path.join(O, 'files')):
    for f in fs:
        q = os.path.join(root, f); files[os.path.relpath(q, os.path.join(O, 'files')).replace(os.sep, '/')] = hashlib.sha256(open(q, 'rb').read()).hexdigest()
out = {}
for name in ('world', 'content'):
    src = os.path.join(MOD, '.hoi4-agent-world.json' if name == 'world' else '.zin-content.json')
    m = json.load(open(src, encoding='utf8')); n = 0
    for f in m['files']:
        if f['relativePath'] in files: f['sha256'] = files[f['relativePath']]; n += 1
    out[name] = (m, n, {f['relativePath'] for f in m['files']})
missing = [k for k in files if k not in out['world'][2] and k not in out['content'][2]]
assert not missing, missing
for name, (m, n, _) in out.items():
    p = os.path.join(O, f'{name}.json')
    if not os.path.exists(os.path.join(O, f'{name}.prev.json')): shutil.copy2(p, os.path.join(O, f'{name}.prev.json'))
    json.dump(m, open(p, 'w', encoding='utf8', newline='\n'), indent=2 if name == 'world' else 1)
    print(name, 'entries', len(m['files']), 'overlay hashes set', n)
print('overlay files', len(files), 'tree head', subprocess.run(['git', '-C', MOD, 'rev-parse', '--short', 'HEAD'], capture_output=True, text=True).stdout.strip())
