"""Render stage only, never shipped: lift a focus tree off the ground it was rendered on, so the backdrop options can be laid behind
the same tree. The renderer tiles the tree window's ground from the window's corner (phase 0, checked exactly on the Drak render of
4 December), so every pixel that equals the tile is ground. Where the tree differs it is kept; inside the tree's silhouette it is kept
whole (a dark pixel of a badge that happens to match the ground is not a hole); on the silhouette's rim the ground is unmixed out
(alpha from the difference, colour solved from C = a F + (1 - a) G), so no navy fringe is carried onto a new backdrop.

Usage: python tree_cutout.py <render.png> <ground tile (dds or png)> <out.png>
"""
import sys
import numpy as np
import cv2
from PIL import Image

KEEP, FULL = 10.0, 36.0  # largest channel difference: under KEEP ground, over FULL wholly tree


def cutout(render, tile):
    c = np.asarray(render.convert("RGB")).astype(np.float32)
    t = np.asarray(tile.convert("RGB")).astype(np.float32)
    H, W, _ = c.shape
    g = np.tile(t, (H // t.shape[0] + 1, W // t.shape[1] + 1, 1))[:H, :W]
    d = np.abs(c - g).max(axis=2)
    hard = (d > KEEP).astype(np.uint8)
    # the silhouette with its holes filled: flood the ground from the border of a one-pixel padded mask
    pad = np.pad(hard, 1)
    flood = pad.copy() * 255
    mask = np.zeros((pad.shape[0] + 2, pad.shape[1] + 2), np.uint8)
    cv2.floodFill(flood, mask, (0, 0), 128)
    inside = (flood[1:-1, 1:-1] != 128)
    core = cv2.erode(inside.astype(np.uint8), np.ones((3, 3), np.uint8)).astype(bool)
    a = np.clip((d - KEEP) / (FULL - KEEP), 0, 1)
    a[core] = 1.0
    a[~inside] = 0.0
    f = np.where(a[..., None] > 0, (c - (1 - a[..., None]) * g) / np.maximum(a[..., None], 1e-3), 0)
    out = np.dstack([np.clip(f, 0, 255), a * 255]).astype(np.uint8)
    return Image.fromarray(out, "RGBA")


if __name__ == "__main__":
    cutout(Image.open(sys.argv[1]), Image.open(sys.argv[2])).save(sys.argv[3])
    print("tree lifted to", sys.argv[3])
