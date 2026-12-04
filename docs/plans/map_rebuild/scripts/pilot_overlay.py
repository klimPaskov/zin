"""Build the Linux test overlay of the pilot from the scratch root after the map tool's write (tools/acceptance/overlay-sync.sh format).
python pilot_overlay.py [SCRATCH] [OUT]   (defaults C:\\zpilot and C:\\zpilot\\overlay)
  OUT/world.json    the scratch root's world record after the write (it names every map file the write changed, with its hash)
  OUT/content.json  the live content record, plus the relief lane's two test-only files for the terrain view in daylight
                    (common/defines/zz_relief_test.lua, gfx/FX/standardfuncsgfx.fxh, from C:\\zmap\\relief\\overlay_E2)
  OUT/files/...     every world-record file whose scratch bytes differ from the live mod's, and the two test files
Nothing in the repository is written; the overlay never reaches the mod."""
import os, sys, json, hashlib, shutil
ROOT = r'C:\Users\klimp\OneDrive\Documents\Paradox Interactive\Hearts of Iron IV\mod\zin'
SCR = sys.argv[1] if len(sys.argv) > 1 else r'C:\zpilot'
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(SCR, 'overlay')
SRC = os.path.join(SCR, 'mods', 'zinpilot')
E2 = r'C:\zmap\relief\overlay_E2'
sha = lambda b: hashlib.sha256(b).hexdigest()
if os.path.exists(OUT): shutil.rmtree(OUT)
os.makedirs(os.path.join(OUT, 'files'))
world = json.load(open(os.path.join(SRC, '.hoi4-agent-world.json'), encoding='utf-8'))
live_world = {f['relativePath']: f['sha256'] for f in json.load(open(os.path.join(ROOT, '.hoi4-agent-world.json'), encoding='utf-8'))['files']}
n = 0; mism = []
for f in world['files']:
    rel = f['relativePath']; p = os.path.join(SRC, rel)
    if not os.path.exists(p): continue
    b = open(p, 'rb').read()
    if sha(b) != f['sha256']: mism.append(rel)
    lp = os.path.join(ROOT, rel)
    if os.path.exists(lp) and live_world.get(rel) == f['sha256'] and sha(open(lp, 'rb').read()) == f['sha256']: continue
    q = os.path.join(OUT, 'files', rel); os.makedirs(os.path.dirname(q), exist_ok=True); open(q, 'wb').write(b); n += 1
assert not mism, ('scratch files differ from their own record', mism[:10])
content = json.load(open(os.path.join(ROOT, '.zin-content.json'), encoding='utf-8'))
have = {f['relativePath']: f for f in content['files']}
for rel in ('common/defines/zz_relief_test.lua', 'gfx/FX/standardfuncsgfx.fxh'):
    b = open(os.path.join(E2, 'files', *rel.split('/')), 'rb').read()
    q = os.path.join(OUT, 'files', *rel.split('/')); os.makedirs(os.path.dirname(q), exist_ok=True); open(q, 'wb').write(b)
    if rel in have: have[rel]['sha256'] = sha(b)
    else: content['files'].append({'relativePath': rel, 'sha256': sha(b)})
json.dump(world, open(os.path.join(OUT, 'world.json'), 'w', encoding='utf-8', newline='\n'), indent=2)
json.dump(content, open(os.path.join(OUT, 'content.json'), 'w', encoding='utf-8', newline='\n'), indent=2)
print('overlay files', n, '+ 2 test files ->', OUT)
