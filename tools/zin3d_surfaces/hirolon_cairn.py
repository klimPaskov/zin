"""Beacon-Cairn of Hirolon: landmark for a state of the hill giants' ring.

Run: blender -b --factory-startup --python hirolon_cairn.py -- <outdir> [--fast]
Proposed look (docs/plans/zin-3d-surfaces/PLAN.md): the giants keep a stone for every year of a giant's life.
A giant-stacked cairn with a spiral of flat step-stones, a bronze beacon bowl burning at the top, a ring of
standing year-stones and small satellite cairns, on a grassy knoll.
"""
import bpy, math, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from lib import *
from mathutils import Vector

OUT = sys.argv[sys.argv.index("--") + 1] if "--" in sys.argv else os.path.abspath("out_cairn")
FAST = "--fast" in sys.argv
NAME = "zin_landmark_hirolon_cairn"
bpy.ops.wm.read_factory_settings(use_empty=True)

defs = []
def mdef(name, builder, **k):
    defs.append((MatDef(name, **k), builder))

mdef("granite", lambda n, l, c: streaked(n, l, c, (0.30, 0.30, 0.32, 1), (0.52, 0.51, 0.50, 1), scale=2.2, detail=10, hv=0.45, seed=1), spec=0.1, gloss=0.2, snow=0.3, snow_color=(0.24, 0.36, 0.14, 1))
mdef("granite_dark", lambda n, l, c: streaked(n, l, c, (0.18, 0.18, 0.20, 1), (0.34, 0.33, 0.33, 1), scale=2.6, detail=10, hv=0.45, seed=2), spec=0.1, gloss=0.2, snow=0.4, snow_color=(0.2, 0.32, 0.12, 1))
mdef("slab", lambda n, l, c: streaked(n, l, c, (0.34, 0.33, 0.32, 1), (0.52, 0.50, 0.47, 1), scale=3.0, detail=8, hv=0.25, seed=3), spec=0.1, gloss=0.2)
mdef("grass", lambda n, l, c: streaked(n, l, c, (0.20, 0.36, 0.12, 1), (0.38, 0.54, 0.20, 1), scale=4.0, hv=0.15, seed=4), spec=0.05, gloss=0.1)
mdef("bronze", lambda n, l, c: streaked(n, l, c, (0.35, 0.20, 0.07, 1), (0.70, 0.42, 0.15, 1), scale=3.0, hv=0.08, seed=5), spec=0.55, metal=0.6, gloss=0.5)
mdef("flame", lambda n, l, c: streaked(n, l, c, (0.95, 0.12, 0.0, 1), (1.0, 0.50, 0.03, 1), scale=2.5, stretch=(1, 1, 2), hv=0.0, seed=6), spec=0.1, gloss=0.2)
mdef("ember", lambda n, l, c: streaked(n, l, c, (0.35, 0.08, 0.02, 1), (0.95, 0.35, 0.05, 1), scale=5.0, hv=0.0, seed=7), spec=0.1, gloss=0.2)
mdef("wood", lambda n, l, c: planks(n, l, c, (0.16, 0.10, 0.05, 1), (0.28, 0.18, 0.09, 1), scale=5.0), spec=0.1, gloss=0.15)
MATS = make_materials(defs)
S = Scene([d[0].name for d in defs])
rng = S.rng
mats = ["granite", "granite", "granite_dark"]

# --- knoll ------------------------------------------------------------------------------------
S.frustum((0, 0, 0), 8.6, 7.2, 0.95, 24, "grass")
ZB = 0.95

# --- the cairn ----------------------------------------------------------------------------------
H = 6.4
S.frustum((0, 0, ZB), 3.7, 1.4, H, 14, "granite_dark")       # core fills the gaps
levels = 9
for k in range(levels):
    t = k / (levels - 1)
    z = ZB + 0.45 + t * (H - 0.9)
    rad = 3.85 * (1 - t) ** 0.85 + 1.2 * t
    cnt = max(6, int(2 * math.pi * rad / 1.25))
    size = 0.85 - 0.25 * t
    off = rng.uniform(0, 6.28)
    for i in range(cnt):
        a = off + 2 * math.pi * i / cnt + rng.uniform(-0.05, 0.05)
        rr = rad + rng.uniform(-0.15, 0.2)
        r = size * rng.uniform(0.85, 1.25)
        S.rock((math.cos(a) * rr, math.sin(a) * rr, z), r, rng.choice(mats), squash=(rng.uniform(0.95, 1.2), rng.uniform(0.95, 1.2), rng.uniform(0.7, 0.9)))
for i in range(7):
    a = 2 * math.pi * i / 7
    S.rock((math.cos(a) * 1.25, math.sin(a) * 1.25, ZB + H - 0.15), 0.75, "granite", squash=(1, 1, 0.8))
S.cyl((0, 0, ZB + H - 0.1), 1.4, 0.35, 12, "slab")

# --- spiral of flat step-stones ----------------------------------------------------------------
steps = 34
for i in range(steps):
    t = i / (steps - 1)
    a = -0.6 + t * 4.4 * math.pi
    rad = 3.55 * (1 - t) ** 0.85 + 1.75 * t
    z = ZB + 0.55 + t * (H - 1.05)
    S.box((math.cos(a) * rad, math.sin(a) * rad, z), (1.15, 0.8, 0.28), "slab", rz=a + math.pi / 2 + rng.uniform(-0.05, 0.05))

# --- the beacon bowl ------------------------------------------------------------------------------
BZ = ZB + H + 0.1
S.cyl((0, 0, BZ), 0.8, 0.8, 10, "granite")
S.frustum((0, 0, BZ + 0.8), 0.8, 1.7, 0.8, 14, "bronze")
S.frustum((0, 0, BZ + 1.6), 1.7, 1.8, 0.14, 14, "bronze")        # rim
S.frustum((0, 0, BZ + 1.5), 1.55, 1.5, 0.1, 14, "ember")           # embers
for i in range(8):   # logs
    a = 2 * math.pi * i / 8
    S.box((math.cos(a) * 0.7, math.sin(a) * 0.7, BZ + 1.7), (1.3, 0.2, 0.2), "wood", rz=a + 0.4)
for i in range(7):   # flame tongues
    a = 2 * math.pi * i / 7 + 0.3
    h = 1.8 + 0.5 * (i % 3)
    o = Vector((math.cos(a), math.sin(a), 0))
    p0 = Vector((0, 0, BZ + 1.75)) + o * 0.85
    S.tube([p0, p0 + o * 0.15 + Vector((0, 0, h * 0.5)), p0 + o * 0.3 * (1 if i % 2 else -0.2) + Vector((0, 0, h))], [0.36, 0.24, 0.015], "flame", n=5)
S.tube([Vector((0, 0, BZ + 1.75)), Vector((0.1, 0.05, BZ + 3.1)), Vector((0.0, -0.1, BZ + 4.5))], [0.62, 0.42, 0.015], "flame", n=6)
for i in range(3):   # bronze handles
    a = 2 * math.pi * i / 3 + 0.6
    S.sphere((math.cos(a) * 1.7, math.sin(a) * 1.7, BZ + 1.2), 0.2, "bronze", seg=6, rings=4)

# --- ring of standing year-stones -------------------------------------------------------------------
ns, R = 9, 6.4
gate_pair = {0, 1, 4, 5}   # two lintelled gates: stones 0-1 and 4-5 share one height
for i in range(ns):
    a = 2 * math.pi * i / ns + 0.2
    h = 4.4 if i in gate_pair else rng.uniform(2.8, 4.0)
    x, y = math.cos(a) * R, math.sin(a) * R
    S.frustum((x, y, ZB - 0.25), 0.8, 0.62, h, 4, rng.choice(["granite", "slab"]), rz=a + math.pi / 2 + math.pi / 4 + rng.uniform(-0.08, 0.08), sx=1.0, sy=0.55)
    S.rock((x, y, ZB - 0.25 + h), 0.42, "granite", squash=(1.2, 0.8, 0.45), jitter=0.1, rot=(0, 0, a + math.pi / 2))
for i in (0, 4):
    a1 = 2 * math.pi * i / ns + 0.2; a2 = 2 * math.pi * (i + 1) / ns + 0.2
    m = (a1 + a2) / 2
    mr = R * math.cos((a2 - a1) / 2)
    S.box((math.cos(m) * mr, math.sin(m) * mr, ZB + 4.2 + 0.1), (2 * R * math.sin((a2 - a1) / 2) + 1.0, 0.55, 0.5), "slab", rz=m + math.pi / 2)

# --- satellite cairns: one stone for every year (a few small heaps) ------------------------------------
for a in (1.1, 3.0, 4.9):
    cx, cy = math.cos(a) * 7.4, math.sin(a) * 7.4
    for lay, (n, r, z) in enumerate(((6, 0.62, 0.0), (4, 0.5, 0.65), (1, 0.45, 1.15))):
        for j in range(n):
            b = 2 * math.pi * j / n + lay
            S.rock((cx + math.cos(b) * (0.55 if n > 1 else 0), cy + math.sin(b) * (0.55 if n > 1 else 0), ZB - 0.1 + z), r, "granite", squash=(1, 1, 0.75))

views = [("map", 20, 50, 52, 50, (0, 0, 3.5)),
         ("front", 0, 14, 40, 50, (0, 0, 4.2)),
         ("three_quarter", 35, 22, 38, 50, (0, 0, 4.2)),
         ("close_bowl", 30, 12, 15, 60, (0, 0, 9.5)),
         ("back", 180, 24, 40, 50, (0, 0, 4.2))]
finish_landmark(S, MATS, NAME, OUT, FAST, views, shader="PdxMeshAdvanced", ground=(0.30, 0.42, 0.24), sky=(0.55, 0.66, 0.82), sun_rot=(48, 0, -35), sun_energy=3.4)
