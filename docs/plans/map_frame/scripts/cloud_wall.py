"""The wall of cloud on the east-west wrap line (docs/plans/map_frame/no_wrap.md §5, "Seamless"; the owner's pick: wrap design 22).

python cloud_wall.py TAG    after map-relief's relief and edge_band.py and after wall_rules.py TAG.
Reads SCR/heightmap_candidate_TAG.bmp, the colour map SCR/colormap_TAG.dds (map-relief's final one; else SCR/edge_TAG/files, else the live mod's), the live water colour maps and
SCR/wall_TAG.json (the wall's provinces). Writes only SCR/cloud_TAG/: heightmap.bmp, terrain_cloud.npy (where the cloud's atlas
index goes), files/map/terrain/colormap_rgb_cityemissivemask_a.dds and colormap_water_0..2.dds, and SCR/cloud_TAG.json.
Nothing in the repository is written (preview_cloud.py draws the check pictures).

How it stays seamless:
  - all work is done on one strip of 2 R columns that runs straight through the seam (the last R columns, then the first R), so
    the cloud is a single shape across the line and columns 0 and nx-1 are neighbours in it, as they are on screen
  - the edge is lobed: the wall's half-width runs 40 to 100 px by row (MIN_W..MAX_W) and rounded lobes bulge and draw back
  - the cloud stays inside the wall's impassable provinces (it fades out EDGE_IN px inside their outer border)
  - a skirt of thin mist, SKIRT_MIN..SKIRT_MAX px, lightens the colour map over the land and the water map over the sea beyond the
    cloud; it is colour only
  - the billows are raised and rounded in the heightmap so the engine's light models them, and coloured from design 22
Deterministic: one fixed seed; same inputs, same bytes.
"""
import json, os, struct, sys
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', '..', 'map_relief', 'scripts'))
from common import SCR, MOD, SEA, load_zin, read_bmp, write_bmp, spectral_noise, smoothstep, hillshade  # noqa: E402

TAG = sys.argv[1] if len(sys.argv) > 1 else 'E4'
SEED = 2219                    # answer 113/114 field; fixed
R = 160                        # half-width of the working strip, px (more than the widest cloud plus its skirt)
MIN_W, MAX_W = 40, 100         # the cloud's half-width by row, px from the line
LOBE = 14                      # how far the lobes bulge and draw back, px
EDGE_IN, EDGE_MAX = 3, 12      # the thick cloud fades out between these depths inside the wall's outer border, px
HAZE_SEA, HAZE_LAND = 0.55, 0.35
CORE_FRAC, CORE_LOBE = 0.42, 7.0   # the thick cloud's half-width as a share of the haze's, and its own lobes, px
MIN_PIECE = 120               # px: the smallest piece of cloud land or of sunk water that stands on its own
SINK_DEPTH = 6                 # sunk wall land lies this far under the sea level   # the haze that carries the outline past the wall: strongest opacity over sea and over land
SKIRT_MIN, SKIRT_MAX = 8, 16   # the mist skirt beyond the cloud, px
SKIRT_STRENGTH = 0.35
BASE, RISE = 108.0, 30.0       # the cloud's foot and how high the crowns rise (sea 95); low, as the normal map may tilt slopes 2.5 times
# design 22's colours, sampled from docs/assets/map_frame/source_png/map_frame_field_22-v1.png (the cloud body, x 700 to 900)
UNDER = np.array((115, 143, 186), np.float32)    # cool blue-grey undersides
MID = np.array((171, 173, 189), np.float32)
CROWN = np.array((253, 243, 218), np.float32)    # warm white crowns
GOLD = np.array((242, 215, 187), np.float32)     # where the light catches
MIST = np.array((228, 232, 238), np.float32)     # the skirt over land
MIST_SEA = np.array((206, 220, 234), np.float32) # the skirt over the sea
OUT = os.path.join(SCR, f'cloud_{TAG}')


def strip(a, nx):           # the 2R columns through the seam: last R, then first R
    return np.concatenate([a[:, nx - R:], a[:, :R]], axis=1)


def unstrip(a, s, nx):      # write a strip back into the full array (copy)
    a = a.copy(); a[:, nx - R:] = s[:, :R]; a[:, :R] = s[:, R:]; return a


def read_dds(path):
    raw = open(path, 'rb').read(); h, w = struct.unpack_from('<II', raw, 12)
    return raw, np.frombuffer(raw, np.uint8, h * w * 4, 128).reshape(h, w, 4).astype(np.float32).copy()


def write_dds(raw, img):
    out = bytearray(raw); n = img.shape[0] * img.shape[1] * 4
    out[128:128 + n] = np.clip(np.round(img), 0, 255).astype(np.uint8).tobytes(); return bytes(out)


def main():
    os.makedirs(OUT, exist_ok=True)
    rng = np.random.default_rng(SEED)
    a, meta = load_zin(); P = a['P']; K = a['K']
    ny, nx = P.shape
    wall_prov = np.array(json.load(open(os.path.join(SCR, f'wall_{TAG}.json')))['wall_province_ids'], np.int64)
    M = strip(np.isin(P, wall_prov) & (K == 1), nx)
    sea = strip(K == 2, nx); sea0 = sea
    u = np.arange(2 * R) - R + 0.5                     # signed distance from the line; |u| equal for columns 0 and nx-1
    d = np.broadcast_to(np.abs(u)[None, :], (ny, 2 * R))
    # the half-width by row, and the lobes (noise periodic down the map, so the top and bottom rows meet too)
    row = spectral_noise((ny, 8), 220, rng)[:, 0]
    half = MIN_W + (MAX_W - MIN_W) * smoothstep(-1.3, 1.3, row)
    lobes = 0.65 * spectral_noise((ny, 2 * R), 28, rng) + 0.35 * spectral_noise((ny, 2 * R), 11, rng)
    reach = half[:, None] + LOBE * lobes
    shape = 1.0 - smoothstep(reach * 0.55, reach, d)  # the outline of the haze, 40 to 100 px from the line
    creach = CORE_FRAC * reach + CORE_LOBE * spectral_noise((ny, 2 * R), 34, rng)
    cshape = 1.0 - smoothstep(creach * 0.6, creach, d)   # the outline of the thick cloud, narrower than the wall on most rows
    inside = ndi.distance_transform_edt(M)
    fade = EDGE_IN + (EDGE_MAX - EDGE_IN) * (0.5 + 0.5 * np.tanh(spectral_noise((ny, 2 * R), 60, rng)))
    c = cshape * smoothstep(0, fade, inside)          # the thick cloud: only inside the wall's provinces
    # the wall's land that faces the sea and lies outside the thick cloud sinks under the water (as Old World Blues sinks its wall),
    # so the coast follows the cloud's lobes, not the provinces' straight edge; land facing playable land is never sunk
    ds = ndi.distance_transform_edt(~(sea & ~M)); dl = ndi.distance_transform_edt(~((~sea) & ~M & ~M))
    sink = M & (ds < dl) & (cshape < 0.5)
    # no specks: wall land left standing in pieces under MIN_PIECE px sinks, and holes under MIN_PIECE px in it are filled
    lab, n = ndi.label(M & ~sink); sz = np.bincount(lab.ravel()); small = (sz < MIN_PIECE); small[0] = False
    sink |= small[lab]
    lab, n = ndi.label(sink); sz = np.bincount(lab.ravel()); small = (sz < MIN_PIECE); small[0] = False
    sink &= ~small[lab]
    watery = sea | sink
    # beyond the thick cloud the outer outline goes on as haze, colour only: thicker over the water than over the land
    haze = shape * (1 - np.maximum(c, cshape * M)) * np.where(watery, HAZE_SEA, HAZE_LAND)
    # billows: rounded puffs, highest at the line, large enough to read at the far zoom
    puff = 0.5 + 0.5 * np.tanh(0.9 * spectral_noise((ny, 2 * R), 64, rng) + 0.5 * spectral_noise((ny, 2 * R), 26, rng))
    core = 1.0 - smoothstep(0, creach, d)
    Hc = BASE + RISE * (c ** 0.7) * (0.45 + 0.55 * puff) * (0.6 + 0.4 * core)
    # heightmap
    hdr, H = read_bmp(os.path.join(SCR, f'heightmap_candidate_{TAG}.bmp')); H = H.astype(np.float32)
    Hs = strip(H, nx)
    Hs = np.where(M, Hs * (1 - c) + Hc * c, Hs)
    Hs = np.where(M & (c > 0.02), np.maximum(Hs, SEA + 3), Hs)   # the cloud's land never sinks under the water
    Hs = np.where(sink, SEA - SINK_DEPTH, Hs)
    H2 = unstrip(H, Hs, nx)
    write_bmp(hdr, os.path.join(OUT, 'heightmap.bmp'), np.clip(np.round(H2), 0, 255).astype(np.uint8))
    np.save(os.path.join(OUT, 'terrain_cloud.npy'), unstrip(np.zeros((ny, nx), bool), c > 0.5, nx))
    sea = watery                                      # from here on the water maps cover the sunk wall too
    # colour of the cloud: lit from the north-west like the map
    shade = hillshade(Hs, z=4.0); shade = (shade - shade.min()) / (np.ptp(shade) + 1e-6)
    t = np.clip(0.42 + 0.58 * shade * (0.55 + 0.45 * puff), 0, 1)[..., None]
    col = np.where(t < 0.5, UNDER + (MID - UNDER) * (t / 0.5), MID + (CROWN - MID) * ((t - 0.5) / 0.5))
    g = np.clip((t - 0.82) / 0.18, 0, 1) * 0.35
    col = col * (1 - g) + GOLD * g
    # the skirt: thin mist beyond the cloud, colour only
    out_of_cloud = ndi.distance_transform_edt(shape < 0.3)
    sk = SKIRT_MIN + (SKIRT_MAX - SKIRT_MIN) * (0.5 + 0.5 * np.tanh(spectral_noise((ny, 2 * R), 40, rng)))
    m = SKIRT_STRENGTH * (1 - smoothstep(0, sk, out_of_cloud)) * (shape < 0.3)
    # colour map (half size): the cloud over the wall, the skirt over the land beyond
    files = {}
    cpath = os.path.join(SCR, f'colormap_{TAG}.dds')           # map-relief's final colour map, when it has written one
    if not os.path.exists(cpath): cpath = os.path.join(SCR, f'edge_{TAG}', 'files', 'map', 'terrain', 'colormap_rgb_cityemissivemask_a.dds')
    if not os.path.exists(cpath): cpath = os.path.join(MOD, 'map', 'terrain', 'colormap_rgb_cityemissivemask_a.dds')
    raw, img = read_dds(cpath)
    hh, ww = img.shape[:2]; f = nx // ww
    half2 = lambda x: x.reshape(ny // f, f, 2 * R // f, f, *x.shape[2:]).mean((1, 3))
    rgb = np.concatenate([img[:, ww - R // f:, [2, 1, 0]], img[:, :R // f, [2, 1, 0]]], axis=1)
    alpha = np.concatenate([img[:, ww - R // f:, 3], img[:, :R // f, 3]], axis=1)
    hazecol = 0.5 * col + 0.5 * MIST
    c2, col2, m2, land2 = half2(c), half2(col), half2(m), half2((~sea).astype(np.float32))
    h2, hc2 = half2(haze), half2(hazecol)
    rgb = rgb * (1 - c2[..., None]) + col2 * c2[..., None]
    hl = h2 * land2
    rgb = rgb * (1 - hl[..., None]) + hc2 * hl[..., None]
    ml = m2 * land2
    rgb = rgb * (1 - ml[..., None]) + MIST * ml[..., None]
    alpha = alpha * (1 - c2)
    img[:, ww - R // f:, :3] = rgb[:, :R // f, ::-1]; img[:, :R // f, :3] = rgb[:, R // f:, ::-1]
    img[:, ww - R // f:, 3] = alpha[:, :R // f]; img[:, :R // f, 3] = alpha[:, R // f:]
    files['map/terrain/colormap_rgb_cityemissivemask_a.dds'] = write_dds(raw, img)
    # water colour maps, three levels: the skirt over the sea
    for lvl in range(3):
        rel = f'map/terrain/colormap_water_{lvl}.dds'
        raw_w, wimg = read_dds(os.path.join(MOD, rel))
        wh, wwid = wimg.shape[:2]; fw = nx // wwid; rw = R // fw
        down = lambda x: x.reshape(ny // fw, fw, 2 * rw, fw, *x.shape[2:]).mean((1, 3))
        hs, ms, hcs = down(haze * sea), down(m * sea), down(hazecol)
        msea = np.clip(hs + ms, 0, 1)
        tgt = (hs[..., None] * hcs + ms[..., None] * MIST_SEA) / (hs + ms + 1e-6)[..., None]
        cur = np.concatenate([wimg[:, wwid - rw:, [2, 1, 0]], wimg[:, :rw, [2, 1, 0]]], axis=1)
        open_sea = down(sea0.astype(np.float32)) > 0.5; sunk = down(sink.astype(np.float32)) > 0.25
        iy, ix = ndi.distance_transform_edt(~open_sea, return_distances=False, return_indices=True)
        cur[sunk] = cur[iy, ix][sunk]
        cur = cur * (1 - msea[..., None]) + tgt * msea[..., None]
        wimg[:, wwid - rw:, :3] = cur[:, :rw, ::-1]; wimg[:, :rw, :3] = cur[:, rw:, ::-1]
        files[rel] = write_dds(raw_w, wimg)
    for rel, b in files.items():
        q = os.path.join(OUT, 'files', rel); os.makedirs(os.path.dirname(q), exist_ok=True); open(q, 'wb').write(b)
    # checks: seamless (columns 0 and nx-1 differ no more than neighbours do) and contained (no cloud outside the wall)
    step = lambda A: float(np.abs(A[:, A.shape[1] // 2 - 1] - A[:, A.shape[1] // 2]).mean())   # the seam, mid-strip
    nb = lambda A: float(np.abs(np.diff(A[:, A.shape[1] // 2 - 6:A.shape[1] // 2 + 6], axis=1)).mean())  # neighbours
    rep = dict(tag=TAG, seed=SEED, cloud_px=int((c > 0.5).sum()), cloud_outside_wall_px=int(((c > 0.02) & ~M).sum()),
               half_width_px=[float(half.min()), float(half.max())],
               seam_height_step=step(Hs), neighbour_height_step=nb(Hs),
               seam_colour_step=step(rgb.mean(2)), neighbour_colour_step=nb(rgb.mean(2)),
               max_height=float(Hs.max()), sunk_px=int(sink.sum()), files=sorted(files))
    json.dump(rep, open(os.path.join(SCR, f'cloud_{TAG}.json'), 'w'), indent=1)
    print(json.dumps(rep))
    if rep['cloud_outside_wall_px'] or rep['seam_height_step'] > 2 * rep['neighbour_height_step'] + 0.5:
        sys.exit(2)


if __name__ == '__main__':
    main()
