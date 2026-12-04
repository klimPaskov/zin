"""Trial C1's overlay: the staged files with the manifests the sync reads, checked. python c1_overlay.py STAGE OVERLAY [--full]
STAGE is c1_build.py's output; OVERLAY the overlay folder (tools/acceptance/work/map-style-c1, ignored by git; copy there only
while no Linux run is on). It holds files/<mod-relative path> (only C1's files), world.json and content.json (the mod's
manifests at this moment with C1's hashes), in the form tools/acceptance/overlay-sync.sh reads. RUN AGAIN JUST BEFORE A SLOT:
the sync refuses a stale manifest. Checks: every replaced file has the header and size of the file it replaces; every manifest
entry resolves (overlay or live mod) to its hash (--full hashes the live mod too, about a minute)."""
import hashlib, json, os, shutil, struct, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', 't0'))
import t0_lib as L

STAGE, OVERLAY = os.path.abspath(sys.argv[1]), os.path.abspath(sys.argv[2]); FULL = '--full' in sys.argv
sha = lambda b: hashlib.sha256(b).hexdigest()
staged = {}
for d, _, fs in os.walk(os.path.join(STAGE, 'files')):
    for f in fs:
        p = os.path.join(d, f); staged[os.path.relpath(p, os.path.join(STAGE, 'files')).replace(os.sep, '/')] = open(p, 'rb').read()
MODEL = {}
for rel in staged:
    if rel.startswith('map/terrain/atlas'): MODEL[rel] = os.path.join(L.GAME, *rel.split('/'))
    elif rel.startswith('map/terrain/colormap'): MODEL[rel] = os.path.join(L.ZIN, *rel.split('/'))
    elif rel.endswith('.tga'): MODEL[rel] = os.path.join(L.GAME, 'gfx', 'world', 'colorcorrection_neutral.tga')
heads = {}
for rel, model in MODEL.items():
    m = open(model, 'rb').read(); b = staged[rel]
    n = 128 if rel.endswith('.dds') else 18
    if rel.endswith('.dds') and b[:n] != m[:n] and struct.unpack_from('<I', b, 28)[0] > max(1, struct.unpack_from('<I', m, 28)[0]):
        # a full mip chain where the game's file has one level (C2's atlas1/2): the same size and format, the header the same
        # but for the mip count, its flag and the mipmap caps; the bytes those levels need
        same = lambda x: bytes(x[:8]) + bytes(x[12:28]) + bytes(x[32:108]) + bytes(x[112:128])
        w, h, mips = struct.unpack_from('<I', b, 16)[0], struct.unpack_from('<I', b, 12)[0], struct.unpack_from('<I', b, 28)[0]
        need = 128 + sum(max(1, (w >> i) // 4) * max(1, (h >> i) // 4) * 16 for i in range(mips))
        assert same(b) == same(m) and b[84:88] == b'DXT5' and len(b) == need, f'{rel}: mip chain header or size wrong against {model}'
    else:
        assert len(b) == len(m) and b[:n] == m[:n], f'{rel}: header or size differs from {model}'
    heads[rel] = model.replace(os.sep, '/')
shutil.rmtree(OVERLAY, ignore_errors=True)
for rel, b in staged.items():
    p = os.path.join(OVERLAY, 'files', *rel.split('/')); os.makedirs(os.path.dirname(p), exist_ok=True); open(p, 'wb').write(b)
world = json.load(open(os.path.join(L.ZIN, '.hoi4-agent-world.json'), encoding='utf-8'))
content = json.load(open(os.path.join(L.ZIN, '.zin-content.json'), encoding='utf-8'))
wpaths = {f['relativePath']: f for f in world['files']}; cpaths = {f['relativePath']: f for f in content['files']}
where = {}
for rel, b in staged.items():
    if rel in wpaths: wpaths[rel]['sha256'] = sha(b); where[rel] = 'world, changed'
    elif rel in cpaths: cpaths[rel]['sha256'] = sha(b); where[rel] = 'content, changed'
    else: content['files'].append(dict(relativePath=rel, sha256=sha(b))); where[rel] = 'content, new'
content['files'].sort(key=lambda f: f['relativePath'])
open(os.path.join(OVERLAY, 'world.json'), 'w', encoding='utf-8', newline='\n').write(json.dumps(world, separators=(',', ':')) + '\n')
open(os.path.join(OVERLAY, 'content.json'), 'w', encoding='utf-8', newline='\n').write(json.dumps(content, indent=2) + '\n')
entries = {f['relativePath']: f['sha256'] for f in world['files']}; entries.update({f['relativePath']: f['sha256'] for f in content['files']})
bad, missing, checked = [], [], 0
for rel, digest in entries.items():
    if rel in staged: assert sha(staged[rel]) == digest; checked += 1; continue
    if not FULL: continue
    p = os.path.join(L.ZIN, *rel.split('/'))
    if not os.path.exists(p): missing.append(rel); continue
    checked += 1
    if sha(open(p, 'rb').read()) != digest: bad.append(rel)
rep = dict(overlay=OVERLAY.replace(os.sep, '/'), wsl_path='/mnt/c/' + OVERLAY.replace(os.sep, '/')[3:], files={rel: dict(bytes=len(b), sha256=sha(b), manifest=where[rel], model=heads.get(rel)) for rel, b in sorted(staged.items())},
           manifest_entries=len(entries), entries_checked=checked, live_not_matching=bad, live_missing=missing, full_check=FULL)
json.dump(rep, open(os.path.join(STAGE, 'overlay_report.json'), 'w'), indent=1)
for rel, v in rep['files'].items(): print(f"  {v['manifest']:16s} {v['bytes']:>9d}  {rel}")
print(rep['wsl_path']); print('OVERLAY', 'ready' if not bad and not missing else 'NOT READY: ' + ', '.join((bad + missing)[:8]))
