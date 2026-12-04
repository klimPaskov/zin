"""T0 overlays: the patched constants file, the manifests, and the checks before hand-over. python t0_overlay.py [--full]

Two overlay folders under tools/acceptance/work (ignored by git), each in the form tools/acceptance/overlay-sync.sh reads:
  map-style-t0         the full one: gfx/FX/constants.fxh patched to COLORMAP_OVERLAY_STRENGTH 0.9; the dye map's south half
                       reproduces 0.75
  map-style-t0-plain   the fallback, should the game crash on or refuse the patched include: no constants.fxh, so the game's
                       own 0.75; the dye map's north half reproduces 0.9 (t0_dye.py --plain). Every other file is the same.
Each holds
  files/<mod-relative path>   only the files T0 adds or changes
  world.json                  the mod's .hoi4-agent-world.json with the hashes of the changed world files
  content.json                the mod's .zin-content.json with T0's other files added or their hashes changed
The manifests copy the live ones at the moment this runs, so RUN THIS AGAIN JUST BEFORE THE GAME SLOT: the sync refuses
('Stale overlay source') when a managed file of the mod has changed since. It takes a few seconds; --full also hashes
every managed file of the live mod against the manifests (about a minute), which is what the sync itself checks.
Nothing here writes to the mod: only to the two overlay folders and docs/assets/map_style/t0 (reports).
"""
import hashlib, json, os, shutil, subprocess, sys
import t0_lib as L

FULL = '--full' in sys.argv
STRENGTH = 0.9
sha = lambda b: hashlib.sha256(b).hexdigest()
FXH = 'gfx/FX/constants.fxh'
DYE_FILES = {'map/terrain.bmp', 'map/trees.bmp', 'map/cities.bmp', 'map/terrain/colormap_rgb_cityemissivemask_a.dds'}   # written per variant by t0_dye.py
EXPECTED = DYE_FILES | {
    FXH, 'gfx/posteffect_volumes.txt', 'gfx/world/zin_weave_day.tga', 'gfx/world/zin_weave_mid.tga', 'gfx/world/zin_weave_far.tga',
    'map/terrain/atlas0.dds', 'map/terrain/atlas1.dds', 'map/terrain/atlas2.dds', 'map/terrain/atlas_normal0.dds', 'map/terrain/atlas_normal1.dds', 'map/terrain/atlas_normal2.dds',
    'map/terrain/border_country_0.dds', 'map/terrain/border_country_1.dds', 'map/terrain/border_country_2.dds',
}

# 1. the patched include, by the content builder's patcher (the installed game's file, named constants only): the full overlay only
out_fxh = os.path.join(L.STAGE, *FXH.split('/'))
r = subprocess.run(['node', os.path.join(L.ZIN, 'tools', 'content', 'modules', 'shader_constants.mjs'), out_fxh, FXH, f'COLORMAP_OVERLAY_STRENGTH={STRENGTH}'], capture_output=True, text=True, cwd=L.ZIN)
assert r.returncode == 0, r.stderr
patch = json.loads(r.stdout)
van = open(os.path.join(L.GAME, *FXH.split('/')), 'rb').read().split(b'\n')
new = open(out_fxh, 'rb').read().split(b'\n')
diff = [i + 1 for i, (a, b) in enumerate(zip(van, new)) if a != b]
assert len(van) == len(new) and diff == [c['line'] for c in patch['changed']] and len(diff) == 1, (diff, patch)


def read_stage(stage):
    out = {}
    for d, _, fs in os.walk(stage):
        for f in fs:
            p = os.path.join(d, f)
            out[os.path.relpath(p, stage).replace(os.sep, '/')] = open(p, 'rb').read()
    return out


# 2. the fallback's files: its own dye-script files, and a copy of every other file of the full overlay but the include
full = read_stage(L.STAGE)
assert set(full) == EXPECTED, (sorted(set(full) - EXPECTED), sorted(EXPECTED - set(full)))
for rel, b in full.items():
    if rel == FXH or rel in DYE_FILES: continue
    L.stage_write(rel, b, L.STAGE_PLAIN)
stale = os.path.join(L.STAGE_PLAIN, *FXH.split('/'))
if os.path.exists(stale): os.remove(stale)
plain = read_stage(L.STAGE_PLAIN)
assert set(plain) == EXPECTED - {FXH}, (sorted(set(plain) ^ (EXPECTED - {FXH})))
assert all(plain[rel] == full[rel] for rel in plain if rel not in DYE_FILES)
assert all(plain[rel] == full[rel] for rel in ('map/terrain.bmp', 'map/trees.bmp', 'map/cities.bmp')) and plain['map/terrain/colormap_rgb_cityemissivemask_a.dds'] != full['map/terrain/colormap_rgb_cityemissivemask_a.dds']

# 3. every file has the header (and so the size, format and mip count) of the file it replaces
MODEL = {rel: os.path.join(L.GAME, *rel.split('/')) for rel in EXPECTED if rel.startswith('map/terrain/atlas') or rel.startswith('map/terrain/border_')}
MODEL['map/terrain/colormap_rgb_cityemissivemask_a.dds'] = os.path.join(L.ZIN, 'map', 'terrain', 'colormap_rgb_cityemissivemask_a.dds')
for n in ('terrain', 'trees', 'cities'): MODEL[f'map/{n}.bmp'] = os.path.join(L.ZIN, 'map', f'{n}.bmp')
for n in ('day', 'mid', 'far'): MODEL[f'gfx/world/zin_weave_{n}.tga'] = os.path.join(L.GAME, 'gfx', 'world', 'colorcorrection_neutral.tga')


def build(name, overlay, staged):
    heads = {}
    for rel, model in MODEL.items():
        m = open(model, 'rb').read(); b = staged[rel]
        n = 128 if rel.endswith('.dds') else 18 if rel.endswith('.tga') else int.from_bytes(m[10:14], 'little')
        assert len(b) == len(m) and b[:n] == m[:n], f'{rel}: header or size differs from {model}'
        heads[rel] = dict(model=model.replace(os.sep, '/'), header_bytes_equal=n)
    # 4. the manifests: the live ones with T0's entries
    world = json.load(open(os.path.join(L.ZIN, '.hoi4-agent-world.json'), encoding='utf-8'))
    content = json.load(open(os.path.join(L.ZIN, '.zin-content.json'), encoding='utf-8'))
    wpaths = {f['relativePath']: f for f in world['files']}
    cpaths = {f['relativePath']: f for f in content['files']}
    where = {}
    for rel, b in staged.items():
        if rel in wpaths: wpaths[rel]['sha256'] = sha(b); where[rel] = 'world, changed'
        elif rel in cpaths: cpaths[rel]['sha256'] = sha(b); where[rel] = 'content, changed'
        else: content['files'].append(dict(relativePath=rel, sha256=sha(b))); where[rel] = 'content, new'
    content['files'].sort(key=lambda f: f['relativePath'])
    open(os.path.join(overlay, 'world.json'), 'w', encoding='utf-8', newline='\n').write(json.dumps(world, separators=(',', ':')) + '\n')
    open(os.path.join(overlay, 'content.json'), 'w', encoding='utf-8', newline='\n').write(json.dumps(content, indent=2) + '\n')
    # 5. the sync's own rule: every manifest entry resolves, from the overlay or else the live mod, to exactly its hash
    entries = {f['relativePath']: f['sha256'] for f in world['files']}
    entries.update({f['relativePath']: f['sha256'] for f in content['files']})
    bad, missing, checked = [], [], 0
    for rel, digest in entries.items():
        if rel in staged:
            assert sha(staged[rel]) == digest; checked += 1; continue
        if not (FULL and name == 'full'): continue      # the live files are the same for both overlays: hashed once
        p = os.path.join(L.ZIN, *rel.split('/'))
        if not os.path.exists(p): missing.append(rel); continue
        checked += 1
        if sha(open(p, 'rb').read()) != digest: bad.append(rel)
    disk = sum(os.path.getsize(os.path.join(d, f)) for d, _, fs in os.walk(overlay) for f in fs)
    return dict(overlay=overlay.replace(os.sep, '/'), wsl_path='/mnt/c/' + overlay.replace(os.sep, '/')[3:],
                files={rel: dict(sha256=sha(b), bytes=len(b), manifest=where[rel], **heads.get(rel, {})) for rel, b in sorted(staged.items())},
                files_bytes=sum(len(b) for b in staged.values()), folder_bytes=disk, manifest_entries=len(entries), entries_checked=checked,
                live_files_not_matching_their_manifest=bad, live_files_missing=missing)


rep = dict(constants=patch, full_check=FULL, full=build('full', L.OVERLAY, full), plain=build('plain', L.OVERLAY_PLAIN, plain))
json.dump(rep, open(os.path.join(L.WORK, 'overlay_report.json'), 'w'), indent=1)
ok = not rep['full']['live_files_not_matching_their_manifest'] and not rep['full']['live_files_missing']
for name in ('full', 'plain'):
    v = rep[name]
    print(f"{name}: {v['wsl_path']}")
    print(f"  {len(v['files'])} files, {v['files_bytes']} bytes; folder {v['folder_bytes']} bytes; {v['manifest_entries']} manifest entries, {v['entries_checked']} checked")
for rel, v in rep['full']['files'].items(): print(f"  {v['manifest']:16s} {v['bytes']:>9d}  {rel}" + ('   (full only)' if rel == FXH else '   (differs in the fallback)' if rel == 'map/terrain/colormap_rgb_cityemissivemask_a.dds' else ''))
print('constants.fxh:', patch['changed'])
print('OVERLAYS', 'ready' if ok else 'NOT READY: the live mod differs from its manifests (the sync would refuse): ' + ', '.join((rep['full']['live_files_not_matching_their_manifest'] + rep['full']['live_files_missing'])[:8]))
