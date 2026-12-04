"""The V6/V7 relief layers on the pilot root's heightmap, for the world-build lane (27 November 2026):
python pilot_relief.py [pilot heightmap]   (default C:/zpilot/mods/zinpilot/map/heightmap.bmp)

The world build regrows its provinces on the pilot root, whose heightmap is E4 plus the pilot's new coasts in the Sun's western
isles and north coast (2,675 px changed, all inside x 328 to 752, y 2174 to 2486, all of them sea become land; same peak, 252).
heightmap_candidate_E4A was amplified from plain E4 and lacks that land. This script writes, into SCR/world/ only:
  heightmap_E4A_pilot.bmp        amp_relief.amp_remap of the pilot heightmap with E4's peak (252) as the top, so every pixel
                                 outside the new land equals heightmap_candidate_E4A.bmp
  world_normal_E4A_pilot.bmp     build_overlay.py's world normal (half size, 24-bit, RELIEF_S 0.20, the mod's header)
  colormap_V6_pilot.dds          V6's colour map (the edge band's, 0749e8fe) with the new land filled from the nearest old land
                                 colour (half-size grid, alpha too)
  colormap_E4B_pilot.dds         V7's colour map made as V7's was (relief_colormap.py --no-clean, bake 0.45, ink from E4's
                                 heights) on the filled V6 colour map and the amplified pilot heightmap; the ink is placed on
                                 E4's heights, as for V7, so no stamp moves and the new land gets none
  pilot_relief.json              hashes and the checks: each output against its V6/V7 counterpart outside the new land
Nothing outside SCR/world/ is written; the inputs are read only.
"""
import hashlib, json, os, shutil, struct, subprocess, sys
import numpy as np
from scipy import ndimage as ndi
from common import SCR, MOD, SEA, read_bmp, write_bmp
import amp_relief

PILOT = sys.argv[1] if len(sys.argv) > 1 else r'C:/zpilot/mods/zinpilot/map/heightmap.bmp'
W = os.path.join(SCR, 'world'); os.makedirs(W, exist_ok=True)
HERE = os.path.dirname(os.path.abspath(__file__))
sha = lambda p: hashlib.sha256(open(p, 'rb').read()).hexdigest()


def world_normal(H, s=0.20):
    """build_overlay.py's world normal, unchanged."""
    hdr_n, Nold = read_bmp(os.path.join(MOD, 'map', 'world_normal.bmp'))
    g = ndi.gaussian_filter(H, 1.0, mode=('nearest', 'wrap'))
    gy = np.gradient(g, axis=0); gx = (np.roll(g, -1, 1) - np.roll(g, 1, 1)) / 2
    ny2, nx2 = Nold.shape[:2]
    gx = gx.reshape(ny2, 2, nx2, 2).mean((1, 3)); gy = gy.reshape(ny2, 2, nx2, 2).mean((1, 3))
    vx, vy = -gx * s, -gy * s; l = np.sqrt(vx * vx + vy * vy + 1)
    return hdr_n, np.clip(np.round(np.stack([127.5 + 127.5 / l, 127.5 + 127.5 * vy / l, 127.5 + 127.5 * vx / l], -1)), 0, 255).astype(np.uint8)


def colormaps(A, outdir, names=('colormap_V6.dds', 'colormap_V7.dds')):
    """V6's colour map (the edge band's, 0749e8fe) with the land that A has and E4 had not filled from the nearest old land colour,
    and V7's made from it as V7's was (relief_colormap.py --no-clean, bake 0.45, ink placed on E4's heights). Returns both paths
    and a record. Also used by relief_features.py."""
    _, E4 = read_bmp(os.path.join(SCR, 'heightmap_candidate_E4.bmp'))
    src = os.path.join(SCR, 'edge_E4B', 'files', 'map', 'terrain', 'colormap_rgb_cityemissivemask_a.dds')
    raw = open(src, 'rb').read(); hh, ww = struct.unpack_from('<II', raw, 12)
    img = np.frombuffer(raw, np.uint8, hh * ww * 4, 128).reshape(hh, ww, 4).copy()
    half = lambda H: (H > SEA).reshape(hh, H.shape[0] // hh, ww, H.shape[1] // ww).mean((1, 3)) > 0.5
    old_land, new_land = half(E4), half(A)
    fill = new_land & ~old_land
    _, (iy, ix) = ndi.distance_transform_edt(~old_land, return_indices=True)
    img[fill] = img[iy[fill], ix[fill]]
    img[:, -1] = img[:, 0]
    p6 = os.path.join(outdir, names[0]); out = bytearray(raw); out[128:128 + hh * ww * 4] = img.tobytes(); open(p6, 'wb').write(out)
    rec = {'colormap_V6_source_sha256': sha(src), 'colormap_filled_px_half': int(fill.sum()), '_shape': (hh, ww),
           'colormap_V6_equal_outside_fill': bool((img[~fill] == np.frombuffer(raw, np.uint8, hh * ww * 4, 128).reshape(hh, ww, 4)[~fill]).all())}
    wk = os.path.join(outdir, '_work'); shutil.rmtree(wk, ignore_errors=True)
    os.makedirs(os.path.join(wk, 'edge_PA', 'files', 'map', 'terrain'))
    shutil.copy(p6, os.path.join(wk, 'edge_PA', 'files', 'map', 'terrain', 'colormap_rgb_cityemissivemask_a.dds'))
    hdr, _ = read_bmp(os.path.join(SCR, 'heightmap_candidate_E4.bmp'))
    write_bmp(hdr, os.path.join(wk, 'heightmap_candidate_PA.bmp'), A)
    shutil.copy(os.path.join(SCR, 'heightmap_candidate_E4.bmp'), os.path.join(wk, 'heightmap_candidate_E4.bmp'))
    r = subprocess.run([sys.executable, os.path.join(HERE, 'relief_colormap.py'), 'PA', '--no-clean', '--ink', 'E4'],
                       env=dict(os.environ, ZMAP_RELIEF=wk), capture_output=True, text=True, cwd=HERE)
    assert r.returncode == 0, r.stderr
    p7 = os.path.join(outdir, names[1]); shutil.copy(os.path.join(wk, 'colormap_PA.dds'), p7)
    shutil.rmtree(wk)
    return p6, p7, rec


def main():
    rec = {'pilot': PILOT, 'pilot_sha256': sha(PILOT)}
    hdr, P = read_bmp(PILOT); _, E4 = read_bmp(os.path.join(SCR, 'heightmap_candidate_E4.bmp'))
    _, E4A = read_bmp(os.path.join(SCR, 'heightmap_candidate_E4A.bmp'))
    new = P != E4; ys, xs = np.nonzero(new)
    rec['changed_px'] = int(new.sum()); rec['changed_box'] = [int(xs.min()), int(ys.min()), int(xs.max()), int(ys.max())]
    rec['sea_to_land'] = int(((E4 <= SEA) & (P > SEA)).sum()); rec['land_to_sea'] = int(((E4 > SEA) & (P <= SEA)).sum())
    # 1. heightmap: amp_remap with E4's peak as the top (amp_remap takes the peak of its input; the pilot's is the same, 252)
    assert P.max() == E4.max(), (int(P.max()), int(E4.max()))
    A = np.clip(np.round(amp_relief.amp_remap(P.astype(np.float32))), 0, 255).astype(np.uint8)
    ph = os.path.join(W, 'heightmap_E4A_pilot.bmp'); write_bmp(hdr, ph, A)
    rec['heightmap_equal_E4A_outside_new'] = bool((A[~new] == E4A[~new]).all())
    # 2. world normal
    hdr_n, N = world_normal(A.astype(np.float32)); pn = os.path.join(W, 'world_normal_E4A_pilot.bmp'); write_bmp(hdr_n, pn, N)
    _, N6 = read_bmp(os.path.join(SCR, 'overlay_V6', 'files', 'map', 'world_normal.bmp'))
    _, NE = world_normal(E4A.astype(np.float32))
    rec['normal_code_reproduces_V6'] = bool((NE == N6).all())
    d = (N != N6).any(-1); rec['normal_px_changed'] = int(d.sum())
    if d.any(): yy, xx = np.nonzero(d); rec['normal_changed_box_full_res'] = [int(xx.min()) * 2, int(yy.min()) * 2, int(xx.max()) * 2 + 1, int(yy.max()) * 2 + 1]
    # 3 and 4. the two colour maps
    p6, p7, c = colormaps(A, W, ('colormap_V6_pilot.dds', 'colormap_E4B_pilot.dds'))
    rec.update(c)
    hh, ww = c['_shape']; del rec['_shape']
    c7 = np.frombuffer(open(p7, 'rb').read(), np.uint8, hh * ww * 4, 128).reshape(hh, ww, 4)
    v7 = np.frombuffer(open(os.path.join(SCR, 'colormap_E4B.dds'), 'rb').read(), np.uint8, hh * ww * 4, 128).reshape(hh, ww, 4)
    dv = (c7 != v7).any(-1); rec['colormap_V7_px_changed_half'] = int(dv.sum())
    if dv.any(): yy, xx = np.nonzero(dv); rec['colormap_V7_changed_box_full_res'] = [int(xx.min()) * 2, int(yy.min()) * 2, int(xx.max()) * 2 + 1, int(yy.max()) * 2 + 1]
    for k, p in (('heightmap', ph), ('world_normal', pn), ('colormap_V6', p6), ('colormap_V7', p7)): rec[k] = {'file': p, 'sha256': sha(p)}
    json.dump(rec, open(os.path.join(W, 'pilot_relief.json'), 'w'), indent=1); print(json.dumps(rec, indent=1))


if __name__ == '__main__':
    main()
