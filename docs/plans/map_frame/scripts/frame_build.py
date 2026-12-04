"""Frame 7 for the game (answers 113 and 128; the lead's choice A of 22 November 2026): ZIN's own flat band strips at the north and
south edges and the ZIN title once on the north, as files for a test overlay. Nothing in the repository's game files is written.

python frame_build.py [OUT]              builds OUT (default C:/zmap/frame/frame7): files/<game paths> and frame_files.json
python frame_build.py --merge OVERLAY    adds those files to an acceptance overlay (tools/acceptance/overlay-sync.sh layout): copies
                                         them into OVERLAY/files and sets their entries in OVERLAY/content.json (new files) and
                                         OVERLAY/world.json (map/ambient_object.txt, a map generator file); run it after the overlay
                                         is (re)built
Runs test_pdx_mesh.py first and stops if the writer does not reproduce the base game's meshes byte for byte.

Geometry (map units: x east 0..5 120, z north 0..2 560; y up, sea level about 9.5):
  - the south strip covers x 0..5 120, z -DEPTH..0; the north strip x 0..5 120, z 2 560..2 560+DEPTH (the camera shows 200 past each
    edge, CAMERA_OUTSIDE_MAP_DISTANCE_TOP/_BOTTOM); both at height Y, as flat quads in SEGMENTS pieces, facing up
  - one texture repeat is the accepted band slice at its own proportion: REPEATS whole repeats along 5 120 units, each 5 120 / REPEATS
    long and DEPTH deep, DEPTH = repeat length * slice height / slice width, so nothing stretches; a whole number of repeats meets
    itself across the wrap line
  - the band's carved ledge (the picture's top) lies along the map on both edges; the north strip is the picture turned half round,
    so each strip's ornament faces the map, as a picture frame's does
  - the title quad stands once on the north strip at x TITLE_X, TITLE_DEPTH deep, its width from the plate's own proportion, a little
    above the strip, reading upright with north up; its outline is cut by alpha (PdxMeshBorder's ALPHA_TEST)
Textures (code only slices, resizes and converts the generated pictures, as map_look.mjs does for its ground tiles):
  - diffuse: the band slice resized to BAND_TEX; the plate cut from its black ground (alpha 255 on the plate, 0 elsewhere)
  - normal: from the picture's luminance (as map_look.mjs normalTile), packed as UnpackRRxGNormal reads it (x in G, -y in A)
  - specular (read as G spec, B metalness, A gloss): bronze and gilt (warm, bright) metallic and glossier, stone matte
  All uncompressed A8R8G8B8 DDS with a full mip chain.
Inputs: art/source/map_frame/frame7_band_repeat-v1.png (slice x 429, 1 627 px, from band_slice.py) and frame7_zin_plate-v1.png, the accepted
pictures (provenance map_frame.*, review lines from the lead's acceptance). Also writes art/source/map_frame_manifest.json, the asset gate's
line for each texture (its source, the source's hash, the operations and the texture's hash).
"""
import hashlib, json, os, shutil, struct, subprocess, sys
import numpy as np
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import pdx_mesh as pm
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))
GAME = r'C:/Program Files (x86)/Steam/steamapps/common/Hearts of Iron IV'
SRC = os.path.join(ROOT, 'art', 'source', 'map_frame')     # the accepted pictures, tracked (same bytes as docs/assets/map_frame/source_png)
BAND_PNG, SLICE_X, SLICE_W = 'frame7_band_repeat-v1.png', 429, 1627
PLATE_PNG = 'frame7_zin_plate-v1.png'
MAP_W, MAP_H = 5120, 2560
REPEATS = 12                     # whole repeats along the edge: 426.7 units each, 189.9 deep
Y = 11.0                         # strip height, just above the sea (9.5)
SEGMENTS = 48                    # quads along each strip
TITLE_X, TITLE_DEPTH, TITLE_LIFT = 2560.0, 160.0, 0.4
BAND_TEX, PLATE_TEX = (2048, 1024), (1024, 512)
NORMAL_STRENGTH = 2.0
DIR = 'gfx/models/zin_map_frame'
SHADER = 'PdxMeshBorder'


def mips(rgba):
    out = [rgba]
    while min(out[-1].shape[:2]) > 1:
        a = out[-1].astype(np.float32); h, w = a.shape[0] // 2, a.shape[1] // 2
        out.append(np.round(a[:2 * h, :2 * w].reshape(h, 2, w, 2, 4).mean((1, 3))).astype(np.uint8))
    return out


def dds(rgba):
    """Uncompressed A8R8G8B8 DDS, top-left origin, full mip chain."""
    levels = mips(rgba); h, w = rgba.shape[:2]
    head = bytearray(128); head[0:4] = b'DDS '
    struct.pack_into('<7I', head, 4, 124, 0x1 | 0x2 | 0x4 | 0x8 | 0x1000 | 0x20000, h, w, w * 4, 0, len(levels))
    struct.pack_into('<8I', head, 76, 32, 0x41, 0, 32, 0x00ff0000, 0x0000ff00, 0x000000ff, 0xff000000)
    struct.pack_into('<I', head, 108, 0x1000 | 0x8 | 0x400000)
    return bytes(head) + b''.join(l[..., [2, 1, 0, 3]].tobytes() for l in levels)


def normal_spec(rgb, alpha=None):
    lum = (rgb.astype(np.float32) @ np.array([0.299, 0.587, 0.114], np.float32)) / 255
    gx = (np.roll(lum, -1, 1) - np.roll(lum, 1, 1)) * 0.5; gy = (np.roll(lum, -1, 0) - np.roll(lum, 1, 0)) * 0.5
    k = NORMAL_STRENGTH * rgb.shape[1] / 256
    nx, ny = -gx * k, -gy * k; nz = np.ones_like(nx); n = np.sqrt(nx * nx + ny * ny + nz * nz); nx, ny = nx / n, ny / n
    nrm = np.zeros(rgb.shape[:2] + (4,), np.uint8)
    nrm[..., 0] = nrm[..., 1] = np.round((nx * 0.5 + 0.5) * 255); nrm[..., 2] = 255
    nrm[..., 3] = np.round((-ny * 0.5 + 0.5) * 255)          # UnpackRRxGNormal: x = G, y = -(A)
    r, g, b = [rgb[..., i].astype(np.int32) for i in range(3)]
    metal = ((r - b) > 40) & (r > 120)                            # bronze and gilt
    spec = np.zeros(rgb.shape[:2] + (4,), np.uint8)
    spec[..., 1] = np.where(metal, 150, 70); spec[..., 2] = np.where(metal, 170, 0); spec[..., 3] = np.where(metal, 150, 60)
    if alpha is not None: nrm[..., 3] = np.where(alpha > 0, nrm[..., 3], 128)
    return nrm, spec


def strip(base, name, north, prefix):
    L = MAP_W / REPEATS; band = Image.open(os.path.join(SRC, BAND_PNG)); D = L * band.height / SLICE_W
    pos, uvs, tris = [], [], []
    for i in range(SEGMENTS + 1):
        x = MAP_W * i / SEGMENTS
        for j, dz in enumerate((0.0, D)):                            # j 0: the map side (inner), 1: outer
            z = dz if north else -dz
            u = (MAP_W - x) / L if north else x / L                  # the north strip is the picture turned half round
            pos.append((x, 0.0, z)); uvs.append((u, float(j)))
    for i in range(SEGMENTS):
        a, b, c, d = 2 * i, 2 * i + 1, 2 * i + 2, 2 * i + 3          # a inner, b outer at x_i; c inner, d outer at x_i+1
        q = [(a, b, c), (b, d, c)] if north else [(a, c, b), (b, c, d)]
        for t in q:                                                  # keep the base game's upward winding (cross y > 0)
            p0, p1, p2 = (np.array(pos[k]) for k in t)
            cy = (p1[2] - p0[2]) * (p2[0] - p0[0]) - (p1[0] - p0[0]) * (p2[2] - p0[2])
            tris.append(t if cy > 0 else (t[0], t[2], t[1]))
    tang = (-1.0, 0.0, 0.0, 1.0) if north else (1.0, 0.0, 0.0, 1.0)
    toks = pm.flat_mesh(base, name, pos, [(0.0, 1.0, 0.0)] * len(pos), [tang] * len(pos), uvs, tris, SHADER,
                        f'{prefix}_d.dds', f'{prefix}_n.dds', f'{prefix}_s.dds')
    return pm.write(toks), D


def title(base, plate_wh):
    w = TITLE_DEPTH * plate_wh[0] / plate_wh[1]; x0, x1 = TITLE_X - w / 2, TITLE_X + w / 2; z0, z1 = 0.0, TITLE_DEPTH
    pos = [(x0, 0.0, z0), (x1, 0.0, z0), (x1, 0.0, z1), (x0, 0.0, z1)]
    uvs = [(0.0, 1.0), (1.0, 1.0), (1.0, 0.0), (0.0, 0.0)]             # upright with north up: the plate's top row at the far (north) side
    tris = []
    for t in [(0, 1, 2), (0, 2, 3)]:
        p0, p1, p2 = (np.array(pos[k]) for k in t)
        cy = (p1[2] - p0[2]) * (p2[0] - p0[0]) - (p1[0] - p0[0]) * (p2[2] - p0[2])
        tris.append(t if cy > 0 else (t[0], t[2], t[1]))
    toks = pm.flat_mesh(base, 'zinMapTitleShape', pos, [(0.0, 1.0, 0.0)] * 4, [(1.0, 0.0, 0.0, 1.0)] * 4, uvs, tris, SHADER,
                        'zin_map_frame_title_d.dds', 'zin_map_frame_title_n.dds', 'zin_map_frame_title_s.dds')
    return pm.write(toks), w


def build(out):
    if subprocess.run([sys.executable, os.path.join(HERE, 'test_pdx_mesh.py')]).returncode:
        sys.exit('the mesh writer failed its round trip; nothing written')
    base = pm.read(os.path.join(GAME, 'gfx', 'models', 'hoi4_logo.mesh'))
    files = {}
    # band textures
    band = np.asarray(Image.open(os.path.join(SRC, BAND_PNG)).convert('RGB').crop((SLICE_X, 0, SLICE_X + SLICE_W, 724)).resize(BAND_TEX, Image.LANCZOS))
    rgba = np.dstack([band, np.full(band.shape[:2], 255, np.uint8)])
    nrm, spec = normal_spec(band)
    files[f'{DIR}/zin_map_frame_band_d.dds'] = dds(rgba)
    files[f'{DIR}/zin_map_frame_band_n.dds'] = dds(nrm); files[f'{DIR}/zin_map_frame_band_s.dds'] = dds(spec)
    # the title plate, cut from its black ground
    pl = np.asarray(Image.open(os.path.join(SRC, PLATE_PNG)).convert('RGB')).astype(np.int32)
    fg = pl.max(2) > 40; ys, xs = np.nonzero(fg)
    crop = Image.fromarray(pl[ys.min():ys.max() + 1, xs.min():xs.max() + 1].astype(np.uint8))
    m = Image.fromarray((fg[ys.min():ys.max() + 1, xs.min():xs.max() + 1] * 255).astype(np.uint8))
    plate_wh = crop.size
    prgb = np.asarray(crop.resize(PLATE_TEX, Image.LANCZOS)); pa = np.asarray(m.resize(PLATE_TEX, Image.LANCZOS))
    pa = np.where(pa >= 128, 255, 0).astype(np.uint8)                 # alpha test: fully on or off
    nrm, spec = normal_spec(prgb, pa)
    files[f'{DIR}/zin_map_frame_title_d.dds'] = dds(np.dstack([prgb, pa]))
    files[f'{DIR}/zin_map_frame_title_n.dds'] = dds(nrm); files[f'{DIR}/zin_map_frame_title_s.dds'] = dds(spec)
    # meshes
    files[f'{DIR}/zin_map_frame_north.mesh'], depth = strip(base, 'zinMapFrameNorthShape', True, 'zin_map_frame_band')
    files[f'{DIR}/zin_map_frame_south.mesh'], _ = strip(base, 'zinMapFrameSouthShape', False, 'zin_map_frame_band')
    files[f'{DIR}/zin_map_frame_title.mesh'], tw = title(base, plate_wh)
    # entities
    gfx = ('# The map frame (answers 113 and 128): ZIN\'s band strips at the north and south edges and the ZIN title on the north.\n'
           '# Built by docs/plans/map_frame/scripts/frame_build.py from generated pictures (art/source/provenance.jsonl, map_frame.*).\n'
           'objectTypes = {\n' + ''.join(
               f'\tpdxmesh = {{\n\t\tname = "{n}_mesh"\n\t\tfile = "{DIR}/{n}.mesh"\n'
               f'\t\tmeshsettings = {{\n\t\t\tname = "{shape}"\n\t\t\tindex = 0\n\t\t\tshader = "{SHADER}"\n'
               f'\t\t\ttexture_diffuse = "{tex}_d.dds"\n\t\t\ttexture_normal = "{tex}_n.dds"\n\t\t\ttexture_specular = "{tex}_s.dds"\n\t\t}}\n'
               f'\t\tscale = 1.0\n\t\tcull_distance = 99999.0\n\t}}\n\n'
               for n, shape, tex in (('zin_map_frame_north', 'zinMapFrameNorthShape', 'zin_map_frame_band'),
                                     ('zin_map_frame_south', 'zinMapFrameSouthShape', 'zin_map_frame_band'),
                                     ('zin_map_frame_title', 'zinMapTitleShape', 'zin_map_frame_title'))) + '}\n')
    asset = ''.join(f'entity = {{\n\tname = "{n}_entity"\n\tpdxmesh = "{n}_mesh"\n}}\n\n'
                    for n in ('zin_map_frame_north', 'zin_map_frame_south', 'zin_map_frame_title'))
    files['gfx/entities/zin_map_frame.gfx'] = gfx.encode('utf-8'); files['gfx/entities/zin_map_frame.asset'] = asset.encode('utf-8')
    # placement: the world's own file plus the frame's objects
    world = open(os.path.join(ROOT, 'map', 'ambient_object.txt'), encoding='utf-8').read().rstrip('\n')
    def obj(t, name, x, y, z):
        return (f'type={{\n\ttype="{t}"\n\tuse_animation=no\n\tscale=1.000000\n\talways_visible=yes\n\tobject={{\n\t\tname="{name}"\n'
                f'\t\tposition={{\n\t\t\t{x:.3f} {y:.3f} {z:.3f}\n\t\t}}\n\t\trotation={{\n\t\t\t0.000 0.000 0.000\n\t\t}}\n\t}}\n}}\n')
    amb = (world + '\n# The map frame (docs/plans/map_frame/README.md §8): ZIN\'s band strips and title, not the base game\'s frame.\n'
           + obj('zin_map_frame_north_entity', 'zin_map_frame_north', 0, Y, MAP_H)
           + obj('zin_map_frame_south_entity', 'zin_map_frame_south', 0, Y, 0)
           + obj('zin_map_frame_title_entity', 'zin_map_frame_title', 0, Y + TITLE_LIFT, MAP_H + (depth - TITLE_DEPTH) / 2))
    files['map/ambient_object.txt'] = amb.encode('utf-8')
    band_src, plate_src = f'art/source/map_frame/{BAND_PNG}', f'art/source/map_frame/{PLATE_PNG}'
    sha = lambda b: hashlib.sha256(b).hexdigest(); src_sha = lambda r: sha(open(os.path.join(ROOT, r), 'rb').read())
    ops = {'band_d': [f'crop x {SLICE_X} to {SLICE_X + SLICE_W}, full height (band_slice.py: the leaf row meets itself)', f'resize {BAND_TEX[0]} x {BAND_TEX[1]} (lanczos)', 'alpha set to full', 'dds A8R8G8B8, full mip chain'],
           'band_n': ["the band diffuse's luminance gradient, strength %s, packed x in G and -y in A (UnpackRRxGNormal)" % NORMAL_STRENGTH, 'dds A8R8G8B8, full mip chain'],
           'band_s': ['bronze and gilt (red over blue by 40, red over 120) metallic and glossy, the rest matte', 'dds A8R8G8B8, full mip chain'],
           'title_d': ['the plate cut from its black ground (any channel over 40)', f'resize {PLATE_TEX[0]} x {PLATE_TEX[1]} (lanczos)', 'alpha 255 on the plate and 0 off it (alpha test)', 'dds A8R8G8B8, full mip chain'],
           'title_n': ["the plate diffuse's luminance gradient, packed as UnpackRRxGNormal reads it", 'dds A8R8G8B8, full mip chain'],
           'title_s': ['bronze and gilt metallic and glossy, the stone matte', 'dds A8R8G8B8, full mip chain']}
    lines = [dict(out=f'{DIR}/zin_map_frame_{k}.dds', source=(band_src if k.startswith('band') else plate_src), sources=[band_src if k.startswith('band') else plate_src],
                  sourceSha256=src_sha(band_src if k.startswith('band') else plate_src), ops=v, sha256=sha(files[f'{DIR}/zin_map_frame_{k}.dds'])) for k, v in ops.items()]
    man = dict(about='The map frame (docs/plans/map_frame/README.md §8), written by docs/plans/map_frame/scripts/frame_build.py.', files=lines)
    open(os.path.join(ROOT, 'art', 'source', 'map_frame_manifest.json'), 'w', encoding='utf-8', newline='\n').write(json.dumps(man, indent=1, ensure_ascii=False) + '\n')
    for rel, b in files.items():
        p = os.path.join(out, 'files', rel); os.makedirs(os.path.dirname(p), exist_ok=True); open(p, 'wb').write(b)
    rep = dict(repeat_units=[MAP_W / REPEATS, depth], repeats=REPEATS, strip_y=Y, title_units=[tw, TITLE_DEPTH], title_x=TITLE_X,
               files=[dict(relativePath=rel, sha256=hashlib.sha256(b).hexdigest(), kind='world' if rel.startswith('map/') else 'content',
                           size=len(b)) for rel, b in sorted(files.items())])
    json.dump(rep, open(os.path.join(out, 'frame_files.json'), 'w'), indent=1)
    print(json.dumps({k: v for k, v in rep.items() if k != 'files'}), len(files), 'files ->', out)


def merge(overlay, out):
    rep = json.load(open(os.path.join(out, 'frame_files.json')))
    for kind in ('world', 'content'):
        mp = os.path.join(overlay, f'{kind}.json'); man = json.load(open(mp))
        byp = {f['relativePath']: f for f in man['files']}
        for f in rep['files']:
            if f['kind'] != kind: continue
            src = os.path.join(out, 'files', f['relativePath']); dst = os.path.join(overlay, 'files', f['relativePath'])
            os.makedirs(os.path.dirname(dst), exist_ok=True); shutil.copyfile(src, dst)
            if f['relativePath'] in byp: byp[f['relativePath']]['sha256'] = f['sha256']
            else: man['files'].append(dict(relativePath=f['relativePath'], sha256=f['sha256']))
        json.dump(man, open(mp, 'w'), indent=1)
    print('merged', len(rep['files']), 'frame files into', overlay)


if __name__ == '__main__':
    OUT = r'C:/zmap/frame/frame7'
    if len(sys.argv) > 2 and sys.argv[1] == '--merge': merge(sys.argv[2], OUT)
    else: build(sys.argv[1] if len(sys.argv) > 1 else OUT)
