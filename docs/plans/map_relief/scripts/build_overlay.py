"""Build a test overlay of a relief candidate for the isolated Linux game (tools/acceptance/overlay-sync.sh, DRIVE_OVERLAY).

python build_overlay.py E      -> SCR/overlay_E/{world.json, content.json, files/map/...}
Nothing in the repository is written. The overlay holds only:
  map/heightmap.bmp       the candidate
  map/world_normal.bmp    regenerated from it (half size, 24-bit; the live file is reproduced from the live heightmap by the same
                          formula to a mean error under 1 unit per channel: gradient of a sigma 1 blur, strength 0.08, R = -x, G = -y, B = up)
  map/terrain.bmp         where relief changed: new high relief takes the mountain index, flattened former mountains the plains
                          index, middle relief the hills index; permanent snow added and removed by the climate ramp
  map/definition.csv      land provinces' terrain from the majority of the new terrain.bmp (urban, lakes and the sea kept)
  map/unitstacks.txt, map/buildings.txt   every land position's height moved by the change of the heightmap under it
  map/strategicregions/*  the weather blocks computed on the candidate (climate.py)
  the edge band (edge_band.py, if run): rivers.bmp, trees.bmp, the colour map and the 117 band states made unowned
Layers over the edge band, later wins (worker 10's steps write SCR/wall_TAG and SCR/cloud_TAG; this lane never edits them):
  SCR/colormap_TAG.dds    this lane's relief colour map (stronger relief, section R), when present
  SCR/wall_TAG/files      wall_rules.py: the cloud wall's states, railways and supply nodes
  SCR/cloud_TAG/files     cloud_wall.py: colour maps with the cloud; SCR/cloud_TAG/heightmap.bmp replaces the candidate's
                          heightmap when present, and terrain_cloud.npy takes the snow index (a test-only stand-in until the
                          cloud tile is generated)
Environment NO_WALL=1 leaves wall_TAG and cloud_TAG out (one new thing per look, the lead, 22 November 2026).
Environment RELIEF_S sets the world_normal tilt factor (default 0.08, today's). Environment TERRAIN_TAG names another candidate
whose heightmap decides terrain.bmp, the climate snow and definition.csv (V6 and V7 keep E4's ground classes while their own
heightmap carries the relief, the normals and the unit and building heights). Environment GROUND_FROM names a built overlay
(overlay_E4) whose map/rivers.bmp, map/terrain.bmp and map/definition.csv are taken as they are, so a relief variation differs
from that look only in its relief (the rivers of rivers_e.py and the ground classes of that build).
"""
import csv, hashlib, io, json, os, re, shutil, sys
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
from common import SCR, SEA, MOD, load_zin, read_bmp, write_bmp, gblur

TAG = sys.argv[1] if len(sys.argv) > 1 else 'E'
OUT = os.path.join(SCR, 'overlay_' + os.environ.get('OVERLAY_NAME', TAG))   # OVERLAY_NAME: build TAG's inputs under another name
MOUNTAIN, HILLS, PLAINS, SNOW_MTN, SNOW_PLAIN = 6, 17, 0, 16, 19
MTN_IDX = (6, 10, 11, 16, 18, 20, 27, 31)
KEEP_IDX = (13, 14, 15)                       # urban, lakes, ocean


def main():
    if os.path.exists(OUT):
        shutil.rmtree(OUT)
    a, meta = load_zin()
    K = a['K']; land = K == 1; P = a['P']
    H0 = a['H'].astype(np.float32)
    nowall = os.environ.get('NO_WALL') == '1'                    # NO_WALL=1: relief only, the cloud wall's layers left out
    cloud = os.path.join(SCR, '_no_cloud' if nowall else f'cloud_{TAG}'); hpath = os.path.join(cloud, 'heightmap.bmp')
    if not os.path.exists(hpath): hpath = os.path.join(SCR, f'heightmap_candidate_{TAG}.bmp')
    hdr_h, Hn = read_bmp(hpath)
    Hn = Hn.astype(np.float32)
    files = {}
    # heightmap
    b = open(hpath, 'rb').read(); files['map/heightmap.bmp'] = b
    # world normal
    hdr_n, Nold = read_bmp(os.path.join(MOD, 'map', 'world_normal.bmp'))
    g = gblur(Hn, 1.0); gy = np.gradient(g, axis=0); gx = (np.roll(g, -1, 1) - np.roll(g, 1, 1)) / 2   # x wraps at the seam
    ny2, nx2 = Nold.shape[:2]
    gx = gx.reshape(ny2, 2, nx2, 2).mean((1, 3)); gy = gy.reshape(ny2, 2, nx2, 2).mean((1, 3))
    s = float(os.environ.get('RELIEF_S', '0.08')); vx, vy = -gx * s, -gy * s; l = np.sqrt(vx * vx + vy * vy + 1)
    N = np.stack([127.5 + 127.5 / l, 127.5 + 127.5 * vy / l, 127.5 + 127.5 * vx / l], -1)   # bytes are B, G, R
    p = os.path.join(SCR, '_wn.bmp'); write_bmp(hdr_n, p, np.clip(np.round(N), 0, 255).astype(np.uint8)); files['map/world_normal.bmp'] = open(p, 'rb').read(); os.remove(p)
    Hc = Hn                                                     # the heightmap that decides ground classes
    if os.environ.get('TERRAIN_TAG'):
        Hc = read_bmp(os.path.join(SCR, f"heightmap_candidate_{os.environ['TERRAIN_TAG']}.bmp"))[1].astype(np.float32)
    # terrain.bmp
    timg = Image.open(os.path.join(MOD, 'map', 'terrain.bmp')); T = np.array(timg); T2 = T.copy()
    r31n = ndi.maximum_filter(Hc.astype(np.uint8), 31, mode='wrap').astype(np.int16) - ndi.minimum_filter(Hc.astype(np.uint8), 31, mode='wrap')
    r31n = gblur(r31n.astype(np.float32), 3)
    changed = land & (np.abs(gblur(Hc - H0, 3)) > 4)
    free = land & ~np.isin(T, KEEP_IDX)
    to_mtn = changed & free & (r31n >= 60) & (Hc >= 160) & ~np.isin(T, MTN_IDX)
    to_hills = changed & free & (r31n >= 32) & (r31n < 60) & (Hc >= 125) & ~np.isin(T, MTN_IDX + (HILLS, 2))
    to_plain = changed & free & np.isin(T, MTN_IDX) & (r31n < 22) & (Hc < 140)
    T2[to_mtn] = MOUNTAIN; T2[to_hills] = HILLS; T2[to_plain] = PLAINS
    tc = json.load(open(os.path.join(SCR, 'texture_changes.json')))
    Tpx = np.load(os.path.join(SCR, 'climate_Tpx.npy')).astype(np.float32)
    # the same rules as climate.py (recomputed here so the overlay follows the candidate it is built for)
    import climate as C
    Z = land & (a['O'] == meta['tags'].index('ZOL') + 1)
    Hs = gblur(Hc, 2)
    snow_now = land & np.isin(T, (16, 19))
    add = land & ~Z & ((Tpx < C.PERM_SNOW_T) | ((Hs > 170) & (Tpx < C.PERM_SNOW_HIGH_T)) | (Hs > C.SUMMIT_SNOW_H)) & ~snow_now & ~np.isin(T, KEEP_IDX)
    drop = snow_now & (((Tpx > C.PERM_SNOW_OFF_T) & (Hs <= C.SUMMIT_SNOW_H)) | Z)
    T2[add] = np.where(r31n[add] >= 40, SNOW_MTN, SNOW_PLAIN)
    T2[drop] = np.where(r31n[drop] >= 40, MOUNTAIN, PLAINS)
    edge = os.path.join(SCR, f'edge_{TAG}')
    if os.path.exists(edge):                                     # the closed edge band (edge_band.py): one ground over its outer half
        import edge_band as EB
        T2[np.load(os.path.join(edge, 'terrain_outer.npy'))] = EB.GROUND
    if os.path.exists(os.path.join(cloud, 'terrain_cloud.npy')):   # test-only stand-in index until the cloud tile exists
        T2[np.load(os.path.join(cloud, 'terrain_cloud.npy'))] = SNOW_MTN
    hdr_t, _ = read_bmp(os.path.join(MOD, 'map', 'terrain.bmp'))      # the original header and palette, only the pixels change
    p = os.path.join(SCR, '_t.bmp'); write_bmp(hdr_t, p, T2); files['map/terrain.bmp'] = open(p, 'rb').read(); os.remove(p)
    stats = dict(to_mountain=int(to_mtn.sum()), to_hills=int(to_hills.sum()), to_plains=int(to_plain.sum()), snow_added=int(add.sum()), snow_removed=int(drop.sum()))
    # definition.csv terrain from the new terrain.bmp
    t = open(os.path.join(MOD, 'common', 'terrain', '00_terrain.txt'), encoding='utf-8-sig').read(); body = t[t.index('terrain = {'):]
    idx2type = {int(m.group(2)): m.group(1) for m in re.finditer(r'type\s*=\s*(\w+)\s+color\s*=\s*\{\s*(\d+)', body)}
    types = sorted(set(idx2type.values())); lut = np.full(256, -1, np.int16)
    for i, n in idx2type.items(): lut[i] = types.index(n)
    cls = lut[T2]; m = land & (cls >= 0)
    cnt = np.zeros((P.max() + 1, len(types)), np.int64); np.add.at(cnt, (P[m], cls[m]), 1)
    raw = open(os.path.join(MOD, 'map', 'definition.csv'), 'rb').read()
    lines = raw.decode('utf-8', 'replace').split('\n'); nchg = 0
    for i, line in enumerate(lines):
        f = line.rstrip('\r').split(';')
        if len(f) < 8 or not f[0].isdigit() or f[4] != 'land': continue
        pid = int(f[0])
        if pid >= cnt.shape[0] or cnt[pid].sum() == 0 or f[6] == 'urban': continue
        new = types[int(np.argmax(cnt[pid]))]
        if new in ('lakes', 'ocean', 'urban') or new == f[6]: continue
        f[6] = new; nchg += 1
        lines[i] = ';'.join(f) + ('\r' if line.endswith('\r') else '')
    files['map/definition.csv'] = '\n'.join(lines).encode('utf-8')
    stats['provinces_retyped'] = nchg
    # positions: height moved by the change under each land position
    def shift_positions(name, xcol, ycol, zcol):
        rows = open(os.path.join(MOD, 'map', name), 'rb').read().decode('utf-8').split('\n'); n = 0
        for i, r in enumerate(rows):
            f = r.rstrip('\r').split(';')
            if len(f) <= zcol: continue
            try:
                x, y, z = float(f[xcol]), float(f[ycol]), float(f[zcol])
            except ValueError:
                continue
            px, py = int(round(x)) % 5120, min(2559, max(0, 2560 - int(round(z))))
            if not land[py, px]: continue
            dy = (Hn[py, px] - H0[py, px]) / 10.0
            if abs(dy) < 0.05: continue
            f[ycol] = f'{y + dy:.2f}'; rows[i] = ';'.join(f) + ('\r' if r.endswith('\r') else ''); n += 1
        files['map/' + name] = '\n'.join(rows).encode('utf-8')
        return n
    stats['unitstacks_moved'] = shift_positions('unitstacks.txt', 2, 3, 4)
    stats['buildings_moved'] = shift_positions('buildings.txt', 2, 3, 4)
    # weather
    nw = 0
    for fn in os.listdir(os.path.join(SCR, 'weather')):
        rel = 'map/strategicregions/' + fn
        old = open(os.path.join(MOD, rel), 'rb').read()
        new = open(os.path.join(SCR, 'weather', fn), 'rb').read()
        if old.startswith(b'\xef\xbb\xbf') and not new.startswith(b'\xef\xbb\xbf'): new = b'\xef\xbb\xbf' + new
        if b'\r\n' in old: new = new.replace(b'\r\n', b'\n').replace(b'\n', b'\r\n')
        if new != old: files[rel] = new; nw += 1
    stats['weather_files'] = nw
    def layer(d):
        for root, _, fs in os.walk(d):
            for f in fs:
                q = os.path.join(root, f); files[os.path.relpath(q, d).replace(os.sep, '/')] = open(q, 'rb').read()
    layer(os.path.join(edge, 'files'))
    cm = os.path.join(SCR, f'colormap_{TAG}.dds')
    if os.path.exists(cm): files['map/terrain/colormap_rgb_cityemissivemask_a.dds'] = open(cm, 'rb').read()
    if not nowall: layer(os.path.join(SCR, f'wall_{TAG}', 'files'))
    layer(os.path.join(cloud, 'files'))
    if os.environ.get('GROUND_FROM'):
        for rel in ('map/rivers.bmp', 'map/terrain.bmp', 'map/definition.csv'):
            files[rel] = open(os.path.join(SCR, os.environ['GROUND_FROM'], 'files', rel), 'rb').read()
        cmask = os.path.join(cloud, 'terrain_cloud.npy')
        if os.path.exists(cmask):                                  # the cloud's stand-in index goes over the taken ground too
            hdr_g, Tg = read_bmp(os.path.join(SCR, os.environ['GROUND_FROM'], 'files', 'map', 'terrain.bmp'))
            Tg = Tg.copy(); Tg[np.load(cmask)] = SNOW_MTN
            p = os.path.join(SCR, '_tg.bmp'); write_bmp(hdr_g, p, Tg); files['map/terrain.bmp'] = open(p, 'rb').read(); os.remove(p)
        stats['ground_from'] = os.environ['GROUND_FROM']
    stats['layers'] = [d for d in (edge, cm) + (() if nowall else (os.path.join(SCR, f'wall_{TAG}'), cloud)) if os.path.exists(d)]
    stats['normal_tilt'] = s; stats['terrain_tag'] = os.environ.get('TERRAIN_TAG', TAG)
    # manifests
    world = json.load(open(os.path.join(MOD, '.hoi4-agent-world.json'), encoding='utf8'))
    have = {f['relativePath'] for f in world['files']}
    for f in world['files']:
        if f['relativePath'] in files:
            f['sha256'] = hashlib.sha256(files[f['relativePath']]).hexdigest()
    missing = [k for k in files if k not in have]
    assert not missing, missing
    for rel, b in files.items():
        p = os.path.join(OUT, 'files', rel); os.makedirs(os.path.dirname(p), exist_ok=True); open(p, 'wb').write(b)
    json.dump(world, open(os.path.join(OUT, 'world.json'), 'w', encoding='utf8', newline='\n'), indent=2)
    shutil.copy(os.path.join(MOD, '.zin-content.json'), os.path.join(OUT, 'content.json'))
    stats['files'] = len(files)
    json.dump(stats, open(os.path.join(OUT, 'stats.json'), 'w'), indent=1)
    print(json.dumps(stats))


if __name__ == '__main__':
    main()
