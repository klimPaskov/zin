"""The closed edge band of the side edges (docs/plans/map_edge/wrap_research.md §3; the lead's ask of 21 November 2026).

python edge_band.py E      rewrites SCR/heightmap_candidate_E.bmp with the band and writes SCR/edge_E/ (colour map, terrain,
                           trees, rivers, the band's state files) for build_overlay.py; nothing in the repository is written.
The engine always wraps the map east to west (the research, §1), so the band stops the eye and the units: on every row, both
sides, BAND px from the line (96 px in all) of today's land fade to one low common height, one ground index, one parchment tone,
no trees and no rivers; the outer half is constant, so the first and last columns are identical and the line cannot be found.
Provinces are not re-cut here: the band's land is today's closed band (117 impassable states, made unowned here) plus the
outermost strip of real land where land runs off the edge; sea inside the 48 px stays sea (the line itself is land on every row).
Provinces of other states that hold a victory point are left out of the fade (no seat or named place is taken); the provinces
of other states the fade covers are listed in edge_band_list.json for the map lane's province write.
"""
import glob, json, os, re, struct, sys
import numpy as np
from PIL import Image
from common import SCR, SEA, MOD, load_zin, read_bmp, write_bmp, smoothstep

TAG = sys.argv[1] if len(sys.argv) > 1 else 'E'
BAND = 48                      # px per side
LEVEL = 101.0                  # the common low height (above sea 95, below any hill)
TONE = (176, 166, 138)         # parchment, RGB (never black)
GROUND = 0                     # terrain index over the outer half (plains ground until the style lane makes an "unknown" tile)
OUT = os.path.join(SCR, f'edge_{TAG}')


def weight(nx):
    x = np.arange(nx); e = np.minimum(x, nx - 1 - x).astype(np.float32)
    return 1 - smoothstep(BAND / 2, BAND, e)        # 1 over the outer half, fading to 0 at BAND


def main():
    os.makedirs(OUT, exist_ok=True)
    a, meta = load_zin(); P = a['P']; K = a['K']; land = K == 1
    ny, nx = P.shape
    w = np.broadcast_to(weight(nx)[None, :], (ny, nx)).astype(np.float32)
    # states and named places
    band_states, vp = set(), set(); files = {}
    for fn in glob.glob(os.path.join(MOD, 'history', 'states', '*.txt')):
        s = open(fn, encoding='utf-8-sig').read(); sid = int(re.search(r'\bid\s*=\s*(\d+)', s).group(1))
        for mm in re.finditer(r'victory_points\s*=\s*\{\s*(\d+)', s): vp.add(int(mm.group(1)))
        if re.search(r'\bimpassable\s*=\s*yes', s):
            band_states.add(sid)
            raw = open(fn, 'rb').read(); t = raw.decode('utf-8-sig')
            t2 = re.sub(r'\n\s*force_link_ownership_to\s*=\s*\d+', '', t)
            t2 = re.sub(r'\n\s*owner\s*=\s*\w+', '', t2); t2 = re.sub(r'\n\s*add_core_of\s*=\s*\w+', '', t2)
            b = (b'\xef\xbb\xbf' if raw.startswith(b'\xef\xbb\xbf') else b'') + t2.encode('utf-8')
            files['history/states/' + os.path.basename(fn)] = b
    p2s = np.array(meta['p2s'])
    keep = np.isin(P, sorted(p for p in vp if p2s[p] not in band_states))        # named places outside the band states
    wl = w * land * ~keep
    # heightmap
    hdr, H = read_bmp(os.path.join(SCR, f'heightmap_candidate_{TAG}.bmp')); H = H.astype(np.float32)
    H = np.where(land, H * (1 - wl) + LEVEL * wl, H)
    write_bmp(hdr, os.path.join(SCR, f'heightmap_candidate_{TAG}.bmp'), np.clip(np.round(H), 0, 255).astype(np.uint8))
    # terrain: one index over the outer half
    hdr_t, T = read_bmp(os.path.join(MOD, 'map', 'terrain.bmp'))
    outer = (wl > 0.999) & ~np.isin(T, (14, 15))
    np.save(os.path.join(OUT, 'terrain_outer.npy'), outer)
    # rivers: none in the band
    hdr_r, R = read_bmp(os.path.join(MOD, 'map', 'rivers.bmp'))
    rb = (w > 0) & (R < 254) & ~keep
    R = R.copy(); R[rb & land] = 255; R[rb & ~land] = 254
    p = os.path.join(OUT, 'rivers.bmp'); write_bmp(hdr_r, p, R); files['map/rivers.bmp'] = open(p, 'rb').read()
    # trees (1500 x 750): none in the band
    hdr_tr, TR = read_bmp(os.path.join(MOD, 'map', 'trees.bmp'))
    tw = weight(TR.shape[1] * nx // TR.shape[1])[np.arange(TR.shape[1]) * nx // TR.shape[1]]
    TR = TR.copy(); TR[:, tw > 0] = 0
    p = os.path.join(OUT, 'trees.bmp'); write_bmp(hdr_tr, p, TR); files['map/trees.bmp'] = open(p, 'rb').read()
    # colour map (half size, uncompressed BGRA, 128-byte header): fade to parchment, no city light
    cp = os.path.join(MOD, 'map', 'terrain', 'colormap_rgb_cityemissivemask_a.dds')
    raw = open(cp, 'rb').read(); hh, ww = struct.unpack_from('<II', raw, 12)
    img = np.frombuffer(raw, np.uint8, hh * ww * 4, 128).reshape(hh, ww, 4).astype(np.float32).copy()
    keep2 = keep.reshape(hh, ny // hh, ww, nx // ww).any((1, 3))
    w2 = np.broadcast_to(weight(ww * 2)[::2][None, :], (hh, ww)) * ~keep2
    tone = np.array([TONE[2], TONE[1], TONE[0]], np.float32)
    img[..., :3] = img[..., :3] * (1 - w2[..., None]) + tone * w2[..., None]
    img[..., 3] = img[..., 3] * (1 - w2)
    img[:, -1] = img[:, 0]                                     # the first and last columns identical
    out = bytearray(raw); out[128:128 + hh * ww * 4] = np.clip(np.round(img), 0, 255).astype(np.uint8).tobytes()
    files['map/terrain/colormap_rgb_cityemissivemask_a.dds'] = bytes(out)
    for rel, b in files.items():
        q = os.path.join(OUT, 'files', rel); os.makedirs(os.path.dirname(q), exist_ok=True); open(q, 'wb').write(b)
    # list for the province write
    inb = land & (w > 0)
    ps = np.unique(P[inb]); other = {}
    for pid in ps:
        s = int(p2s[pid])
        if s in band_states: continue
        other.setdefault(s, []).append(int(pid))
    tags = meta['tags']; rows = []
    for s, pl in sorted(other.items()):
        o = a['O'][P == pl[0]][0]
        rows.append(dict(state=s, owner=tags[o - 1] if o else None, provinces=pl, named=[p for p in pl if p in vp],
                         px_in_band=int((np.isin(P, pl) & inb).sum()), px_total=int(np.isin(P, pl).sum())))
    first, last = H[:, 0], H[:, -1]
    rep = dict(band_px=BAND, level=LEVEL, tone=TONE, band_states_unowned=len(band_states), files=len(files),
               other_states=rows, column_match=dict(max_height_diff=float(np.abs(first - last)[land[:, 0] & land[:, -1]].max())))
    json.dump(rep, open(os.path.join(SCR, f'edge_band_list_{TAG}.json'), 'w'), indent=1)
    print(json.dumps({k: v for k, v in rep.items() if k != 'other_states'}), len(rows), 'other states touched')


if __name__ == '__main__':
    main()
