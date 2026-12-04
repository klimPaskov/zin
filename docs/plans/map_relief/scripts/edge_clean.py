"""A clean map edge: the closed edge strip turned to open sea, with a natural coast (owner, 27 November 2026: "why do i still see
this btw? fix this", a crop of the one-state-wide strip down the map's edge).

python edge_clean.py [heightmap] [--out DIR]   (default heightmap SCR/world/heightmap_E4A_pilot.bmp, out SCR/world/edge_clean/)

What the strip is (measured on the live map, 27 November 2026): the engine always wraps the map east to west, and the mod closes
the seam with a strip of impassable states down both side edges, every row land, about 39 px wide (up to 74), 117 states in all
(history/states with impassable = yes that lie within EDGE_REACH px of an edge). No other land reaches column 0 or 5119. The
edge band of edge_band.py (section E of prototype.md) only faded that strip to one low height and a parchment tone; in the first
game look it read as a pale cyan stripe the full height of the map, and the owner still sees the strip itself.
This script removes it from the relief. Writes, into the output folder only:
  heightmap.bmp       the strip's land is sea at the open sea's height (89 here); the coast it leaves behind (until now a straight
                      line where the strip met the real land) meanders: the land grows up to GROW px into the old strip in places
                      (taking its neighbours' heights) and is cut back up to COAST_CUT px in others, by long and short waves, and
                      eases down to the shore over SHORE px. Nothing else changes.
  world_normal.bmp    from the new heightmap (pilot_relief.world_normal)
  colormap_V6.dds, colormap_V7.dds   V6's colour map with the new sea filled from the nearest sea colour (the strip's parchment
                      tone goes), and V7's made from it as before (pilot_relief.colormaps)
  removed.png         white where land became sea (the strip and the cut-back coast), for the province and state cut
  report.json         px removed, rows whose coast moved, the seam check (columns 0 and 5119 both sea on every row), hashes
The provinces, states, strategic regions, rivers (none in the strip) and the colour of the open sea are the world build's.
"""
import glob, hashlib, json, os, re, shutil, struct, sys
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
from common import SCR, MOD, SEA, load_zin, read_bmp, write_bmp, spectral_noise
import pilot_relief as PR

EDGE_REACH = 120          # an impassable state counts as the edge strip when it lies within this many px of a side edge
COAST_CUT, COAST_WL, GROW = int(os.environ.get('EDGE_CUT', '12')), 60, 30   # the new coast: cut back up to COAST_CUT px or grown up to
# GROW px into the old strip; EDGE_CUT=45 gives the bays variant (bays cut into the realms' own land, for the lead to choose)
SHORE = 10                # px over which land eases down to the shore along the new coast
SPECK = 150               # islets the cut leaves under this many px (within 60 px of the old strip) become sea


def main():
    av = sys.argv[1:]; args = [x for i, x in enumerate(av) if not x.startswith('--') and not (i and av[i - 1] == '--out')]
    src = args[0] if args else os.path.join(SCR, 'world', 'heightmap_E4A_pilot.bmp')
    out = sys.argv[sys.argv.index('--out') + 1] if '--out' in sys.argv else os.path.join(SCR, 'world', 'edge_clean')
    if os.path.exists(out): shutil.rmtree(out)
    os.makedirs(out)
    a, meta = load_zin(); P = a['P']; p2s = np.array(meta['p2s'])
    hdr, H0 = read_bmp(src); H = H0.astype(np.float32); ny, nx = H.shape
    land = H > SEA
    imp = set()
    for fn in glob.glob(os.path.join(MOD, 'history', 'states', '*.txt')):
        s = open(fn, encoding='utf-8-sig').read()
        if re.search(r'\bimpassable\s*=\s*yes', s): imp.add(int(re.search(r'\bid\s*=\s*(\d+)', s).group(1)))
    xs = np.arange(nx); edge_d = np.minimum(xs, nx - 1 - xs)[None, :]
    near = np.zeros(len(p2s) + 1, bool)
    cand = np.isin(p2s[P], sorted(imp)) & (edge_d < EDGE_REACH)
    strip_states = set(p2s[P[cand]].tolist())
    strip = land & np.isin(p2s[P], sorted(strip_states))
    # sea height: the open sea's own value next to the strip
    sea_h = float(np.median(H0[:, 100:300][~land[:, 100:300]]))
    H[strip] = sea_h
    # the coast left behind: where the real land met the strip it ran straight; the new coast meanders on both sides of that line,
    # growing the land up to GROW px into the old strip in places and cutting it back up to COAST_CUT px in others (a first try
    # that only cut back 0 to 14 px left a coast still straight over 700 px on the east edge), with long and short waves
    rest = land & ~strip
    d_strip = ndi.distance_transform_edt(~strip)                      # px from the removed strip, inside the real land
    d_rest, (iy, ix) = ndi.distance_transform_edt(~rest, return_indices=True)   # px from the real land, inside the strip
    rng = np.random.default_rng(244)
    n = 0.75 * spectral_noise((ny, nx), 260, rng) + 0.25 * spectral_noise((ny, nx), COAST_WL, rng)
    off = np.clip(n / 1.6, -1, 1)
    off = np.where(off > 0, off * GROW, off * COAST_CUT)               # > 0: land grows into the strip by that much
    grow = strip & (d_rest <= off) & (d_rest < GROW + 1) & (edge_d > 6)
    gone = rest & (d_strip <= -off) & (d_strip < COAST_CUT + 1)
    H[grow] = H[iy[grow], ix[grow]]                                   # the nearest real land's height, eased to the shore below
    new_land = (rest & ~gone) | grow
    land_was = rest | grow
    # smooth the cut coast (a disk of radius 3 opened over the land within 30 px of the strip: no hooks or one-pixel spits) and
    # remove the islets the cut left (under SPECK px; a first run left a 15 px islet and a dot off the cut coast)
    yy, xx = np.mgrid[-3:4, -3:4]; disk = (yy * yy + xx * xx) <= 9
    near = (d_strip < 30) | strip
    opened = ndi.binary_opening(new_land, structure=disk)
    lost = new_land & near & ~opened; H[lost] = sea_h; gone |= lost & rest; grow &= ~lost; new_land &= ~lost
    H[gone] = sea_h
    lab, nl = ndi.label(new_land); sz = np.bincount(lab.ravel())
    speck = new_land & (sz[lab] < SPECK) & (ndi.distance_transform_edt(~strip) < 60); H[speck] = sea_h; new_land &= ~speck
    sea_now = ~new_land
    d_sea = ndi.distance_transform_edt(~(sea_now & (strip | gone | speck) & ~new_land))
    ease = new_land & (d_sea < SHORE)
    t = np.clip(d_sea / SHORE, 0, 1); t = t * t * (3 - 2 * t)
    H[ease] = np.maximum(SEA + 1, (SEA + 1) + (H[ease] - SEA - 1) * (0.35 + 0.65 * t[ease]))
    A = np.clip(np.round(H), 0, 255).astype(np.uint8)
    removed = land & (A <= SEA)                                 # every px of land that became sea (strip and cut coast)
    added = strip & (A > SEA)                                  # old strip land kept as the realms' new shore
    write_bmp(hdr, os.path.join(out, 'heightmap.bmp'), A)
    Image.fromarray((removed * 255).astype(np.uint8)).save(os.path.join(out, 'removed.png'))
    hdr_n, N = PR.world_normal(A.astype(np.float32)); write_bmp(hdr_n, os.path.join(out, 'world_normal.bmp'), N)
    # colour maps: V6's with the new sea filled from the nearest sea colour, then V7's from it
    p6, p7, rec = PR.colormaps(A, out, ('colormap_V6.dds', 'colormap_V7.dds'))
    raw = bytearray(open(p6, 'rb').read()); hh, ww = struct.unpack_from('<II', raw, 12)
    img = np.frombuffer(bytes(raw), np.uint8, hh * ww * 4, 128).reshape(hh, ww, 4).copy()
    half = lambda m: m.reshape(hh, ny // hh, ww, nx // ww).mean((1, 3)) > 0.5
    was_land2, sea2 = half(land), ~half(A > SEA)
    fill = was_land2 & sea2; src_sea = sea2 & ~was_land2
    _, (iy, ix) = ndi.distance_transform_edt(~src_sea, return_indices=True)
    img[fill] = img[iy[fill], ix[fill]]; img[:, -1] = img[:, 0]
    raw[128:128 + hh * ww * 4] = img.tobytes(); open(p6, 'wb').write(bytes(raw))
    # V7 again from the filled V6 map (relief_colormap on it)
    import subprocess
    wk = os.path.join(out, '_work'); os.makedirs(os.path.join(wk, 'edge_PA', 'files', 'map', 'terrain'))
    shutil.copy(p6, os.path.join(wk, 'edge_PA', 'files', 'map', 'terrain', 'colormap_rgb_cityemissivemask_a.dds'))
    write_bmp(hdr, os.path.join(wk, 'heightmap_candidate_PA.bmp'), A)
    shutil.copy(os.path.join(SCR, 'heightmap_candidate_E4.bmp'), os.path.join(wk, 'heightmap_candidate_E4.bmp'))
    r = subprocess.run([sys.executable, os.path.join(PR.HERE, 'relief_colormap.py'), 'PA', '--no-clean', '--ink', 'E4'],
                       env=dict(os.environ, ZMAP_RELIEF=wk), capture_output=True, text=True, cwd=PR.HERE)
    assert r.returncode == 0, r.stderr
    shutil.copy(os.path.join(wk, 'colormap_PA.dds'), p7); shutil.rmtree(wk)
    rows_moved = int((gone.any(1)).sum())
    rep = dict(source=src, source_sha256=hashlib.sha256(open(src, 'rb').read()).hexdigest(), strip_states=sorted(int(s) for s in strip_states),
               strip_px=int(strip.sum()), coast_cut_px=int(gone.sum()), grown_into_strip_px=int(added.sum()), specks_px=int(speck.sum()), rows_with_coast_cut=rows_moved,
               sea_height=sea_h, seam_all_sea=bool((A[:, 0] <= SEA).all() and (A[:, -1] <= SEA).all()),
               land_left_within_120px=int((A[:, :120] > SEA).sum() + (A[:, -120:] > SEA).sum()))
    for f in ('heightmap.bmp', 'world_normal.bmp', 'colormap_V6.dds', 'colormap_V7.dds', 'removed.png'):
        rep[f] = hashlib.sha256(open(os.path.join(out, f), 'rb').read()).hexdigest()
    json.dump(rep, open(os.path.join(out, 'report.json'), 'w'), indent=1)
    print(json.dumps({k: v for k, v in rep.items() if k != 'strip_states'}, indent=1), len(rep['strip_states']), 'strip states')


if __name__ == '__main__':
    main()
