"""Heightmap range of field variation V6 (owner answer 125: "v7 v6 i think"): python amp_relief.py E4 E4A [E4B ...]

Reads SCR/heightmap_candidate_<src>.bmp (E4, the edge band already in it) and writes SCR/heightmap_candidate_<dst>.bmp for each
destination with the lowland pressed and the ranges lifted, exactly field.py's amp_remap:
  land from sea level + 1 to LOW_TOP (120) -> SEA + 1 .. SEA + 1 + LOW_SPAN (96 to 108)
  land above LOW_TOP                       -> 108 .. HIGH_TOP (250), linear in the source height
Sea and land at or below sea level are unchanged. It also copies SCR/edge_<src> to SCR/edge_<dst> (the edge band's colour map,
rivers, trees and band states), so build_overlay.py and relief_colormap.py find them under the new tag.
"""
import json, os, shutil, sys
import numpy as np
from common import SCR, SEA, read_bmp, write_bmp

LOW_TOP, LOW_SPAN, HIGH_TOP = 120, 12, 250


def amp_remap(h):
    out = h.copy(); top = float(h.max()); L = h > SEA
    low = L & (h <= LOW_TOP); out[low] = SEA + 1 + (h[low] - SEA - 1) * (LOW_SPAN / (LOW_TOP - SEA - 1))
    hi = L & (h > LOW_TOP); out[hi] = SEA + 1 + LOW_SPAN + (h[hi] - LOW_TOP) * ((HIGH_TOP - SEA - 1 - LOW_SPAN) / (top - LOW_TOP))
    return out


def main():
    src, dsts = sys.argv[1], sys.argv[2:]
    hdr, H = read_bmp(os.path.join(SCR, f'heightmap_candidate_{src}.bmp')); Hf = H.astype(np.float32)
    A = np.clip(np.round(amp_remap(Hf)), 0, 255).astype(np.uint8)
    for d in dsts:
        write_bmp(hdr, os.path.join(SCR, f'heightmap_candidate_{d}.bmp'), A)
        e = os.path.join(SCR, f'edge_{d}')
        if os.path.exists(e): shutil.rmtree(e)
        shutil.copytree(os.path.join(SCR, f'edge_{src}'), e)
    L = Hf > SEA
    rep = dict(src=src, dst=dsts, low_top=LOW_TOP, low_span=LOW_SPAN, high_top=HIGH_TOP, src_max=float(Hf.max()), out_max=int(A.max()),
               land_mean_before=float(Hf[L].mean()), land_mean_after=float(A[L].mean()),
               share_land_below_109_after=float((A[L] < 109).mean()))
    json.dump(rep, open(os.path.join(SCR, f'amp_{dsts[0]}.json'), 'w'), indent=1); print(json.dumps(rep))


if __name__ == '__main__':
    main()
