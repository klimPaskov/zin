"""Playtest fault F10, the white glare on water (docs/plans/playtest_20261128/report.md, captures 04 and 35): two test overlays
for one capture boot. python f10_overlays.py   -> SCR/overlay_F10a, SCR/overlay_F10b, SCR/f10.json

The cause found (vanilla gfx/FX/pdxwater.shader, lines 281 to 345, not overridden by ZIN): the alpha of the water spec map
(map/terrain/fow_rgb_waterspec_a.dds, the shader's SpecularMap) flattens the waves (M *= alpha squared) and raises the gloss, so
where it is low the sun highlight's spread collapses and the glint spikes white where the camera-to-sun half-vector meets that
water. ZIN's spec alpha is about 21 to 30 near shores and on the Great Lake (seaAlphaCoast 14 fading to seaAlphaOpen 52 over 24 px
in tools/content/data/map_derived.json, written by modules/map_fow.mjs); open sea about 52.
  F10a  the spec alpha raised to at least FLOOR (40) on water (lakes and calm near-shore water); land, RGB and open sea unchanged.
        Only how the water shines changes (the lead prefers this one).
  F10b  the water colour maps (colormap_water_0 to 2) scaled toward the base game's brightness: ZIN's mean water RGB 48/91/128
        against vanilla's 48/77/101 (measured by the world lane), so G x 0.846 and B x 0.789. This changes the water's colour, part
        of the map look the owner judges (K201): if only it removes the glare it goes to him with the captures before it ships.
Each overlay is the applied build's own manifests (.hoi4-agent-world.json and .zin-content.json of the tree) with only its files'
hashes replaced, under files/; no base. F10a's spec map comes from the build's own writer (f10a_fow.mjs: map_fow.mjs buildFow with
seaAlphaCoast at FLOOR; the coast ramp rises to seaAlphaOpen, so that is a floor on all water, lakes included), DXT5 with its 12 mips
as the tree's: the test file is the file that would ship (an uncompressed one with mips passes the game's 16 MiB texture limit). The
writer at the tree's own setting reproduces the tree's file byte for byte. The colour maps keep their own uncompressed single-level
layout. Nothing in the repository is written.
"""
import hashlib, json, os, shutil, struct, sys
import numpy as np
from common import SCR, MOD

FLOOR = 40
SCALE_B = (1.0, 77 / 91, 101 / 128)   # R, G, B toward vanilla's mean water colour
FOW = 'map/terrain/fow_rgb_waterspec_a.dds'
WATER = ['map/terrain/colormap_water_0.dds', 'map/terrain/colormap_water_1.dds', 'map/terrain/colormap_water_2.dds']


def read_rgba(path):
    """Top level RGBA of a DDS: DXT5 through Pillow, uncompressed 32-bit directly (BGRA order)."""
    raw = open(path, 'rb').read(); h, w = struct.unpack_from('<II', raw, 12); fourcc = raw[84:88]
    if fourcc == b'DXT5':
        from PIL import Image
        return np.asarray(Image.open(path).convert('RGBA')).copy(), raw
    bgra = np.frombuffer(raw, np.uint8, h * w * 4, 128).reshape(h, w, 4)
    return bgra[..., [2, 1, 0, 3]].copy(), raw


def overlay(name, files):
    o = os.path.join(SCR, name)
    if os.path.exists(o): shutil.rmtree(o)
    w = json.load(open(os.path.join(MOD, '.hoi4-agent-world.json'), encoding='utf-8'))
    c = json.load(open(os.path.join(MOD, '.zin-content.json'), encoding='utf-8'))
    hashes = {}; os.makedirs(o, exist_ok=True)
    for rel, b in files.items():
        p = os.path.join(o, 'files', rel); os.makedirs(os.path.dirname(p), exist_ok=True); open(p, 'wb').write(b)
        hashes[rel] = hashlib.sha256(b).hexdigest()
    n = 0
    for man in (w, c):
        for f in man['files']:
            if f['relativePath'] in hashes: f['sha256'] = hashes[f['relativePath']]; n += 1
    assert n == len(hashes), (n, list(hashes))
    json.dump(w, open(os.path.join(o, 'world.json'), 'w', encoding='utf8', newline='\n'), indent=2)
    json.dump(c, open(os.path.join(o, 'content.json'), 'w', encoding='utf8', newline='\n'), indent=1)
    return {rel: h[:12] for rel, h in hashes.items()}


def main():
    rec = {}
    rec['F10base'] = {'files': overlay('overlay_F10base', {})}   # the tree as applied, booted the same way as the variants
    # F10a: the build's own fog map with the coast alpha at the floor (DXT5, 12 mips)
    import subprocess, tempfile
    tmp = os.path.join(tempfile.mkdtemp(), 'fow.dds')
    subprocess.run(['node', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'f10a_fow.mjs'), str(FLOOR), tmp], check=True)
    new = open(tmp, 'rb').read()
    rgba, _ = read_rgba(os.path.join(MOD, FOW)); after, _ = read_rgba(tmp)
    water = rgba[..., 0] < 105                         # sea and lake texels are the dark fog grey, land the lighter
    rec['F10a'] = {'floor': FLOOR, 'water_px': int(water.sum()), 'raised_px': int((rgba[..., 3][water] < FLOOR).sum()),
                   'alpha_before_p5_p50_p95': np.percentile(rgba[..., 3][water], [5, 50, 95]).tolist(),
                   'alpha_after_p5_p50_p95': np.percentile(after[..., 3][water], [5, 50, 95]).tolist(),
                   'land_alpha_after_p50': float(np.percentile(after[..., 3][~water], 50)), 'bytes': len(new),
                   'files': overlay('overlay_F10a', {FOW: new})}
    # F10b: the water colour maps toward vanilla's brightness
    files = {}
    for rel in WATER:
        raw = open(os.path.join(MOD, rel), 'rb').read(); h, w_ = struct.unpack_from('<II', raw, 12)
        n = h * w_ * 4; bgra = np.frombuffer(raw, np.uint8, n, 128).reshape(h, w_, 4).astype(np.float32)
        for ch, k in ((2, SCALE_B[0]), (1, SCALE_B[1]), (0, SCALE_B[2])): bgra[..., ch] *= k
        out = bytearray(raw); out[128:128 + n] = np.clip(np.round(bgra), 0, 255).astype(np.uint8).tobytes(); files[rel] = bytes(out)
        if rel.endswith('_0.dds'):
            rec['F10b_mean_rgb_after'] = [round(float(bgra[..., ch].mean()), 1) for ch in (2, 1, 0)]
    rec['F10b'] = {'scale_rgb': [round(k, 3) for k in SCALE_B], 'files': overlay('overlay_F10b', files)}
    json.dump(rec, open(os.path.join(SCR, 'f10.json'), 'w'), indent=1); print(json.dumps(rec, indent=1))


if __name__ == '__main__':
    main()
