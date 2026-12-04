"""Palace of Parim: the Golden Court and the House of the First Light, landmark for state 1060.

Run: blender -b --factory-startup --python parim_palace.py -- <outdir> [--fast]
Proposed look (see docs/plans/zin-3d-surfaces/PLAN.md): the royal palace on the lake bluff, a long gilded
hall (the Golden Court, finished 4A 1733) with an arcade and gold roofs, domed pavilions, and behind it the
round House of the First Light with its gold dome and a lamp that never goes out.
"""
import bpy, math, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from lib import *
from mathutils import Vector

OUT = sys.argv[sys.argv.index("--") + 1] if "--" in sys.argv else os.path.abspath("out_parim")
FAST = "--fast" in sys.argv
NAME = "zin_landmark_parim_palace"
bpy.ops.wm.read_factory_settings(use_empty=True)

defs = []
def mdef(name, builder, **k):
    defs.append((MatDef(name, **k), builder))

def stone_b(c1, c2, mortar, bw, rh, seed):
    return lambda n, l, c: triplanar(n, l, c, lambda n2, l2, c2_: brick(n2, l2, c2_, 1.0, c1, c2, mortar, bw=bw, rh=rh, msize=0.04, noise=6.0, seed=seed))

mdef("stone", stone_b((0.80, 0.73, 0.60, 1), (0.89, 0.83, 0.70, 1), (0.50, 0.45, 0.36, 1), 0.8, 0.4, 1), spec=0.1, gloss=0.2)
mdef("marble", lambda n, l, c: streaked(n, l, c, (0.86, 0.86, 0.84, 1), (0.98, 0.97, 0.93, 1), scale=2.5, stretch=(1, 1, 3), hv=0.05, seed=2), spec=0.35, gloss=0.5)
mdef("gold", lambda n, l, c: streaked(n, l, c, (0.78, 0.52, 0.08, 1), (1.0, 0.82, 0.30, 1), scale=3.5, hv=0.12, seed=3), spec=0.55, metal=0.5, gloss=0.5)
mdef("tile_blue", lambda n, l, c: brick(n, l, c, 1.0, (0.04, 0.10, 0.36, 1), (0.08, 0.18, 0.50, 1), (0.02, 0.04, 0.16, 1), bw=0.5, rh=0.3, msize=0.04, noise=8.0, seed=4), spec=0.4, gloss=0.6)
mdef("rock", lambda n, l, c: streaked(n, l, c, (0.36, 0.31, 0.25, 1), (0.60, 0.54, 0.44, 1), scale=1.3, stretch=(1, 1, 3.5), hv=0.5, seed=5), spec=0.08, gloss=0.1)
mdef("grass", lambda n, l, c: streaked(n, l, c, (0.22, 0.40, 0.14, 1), (0.40, 0.58, 0.22, 1), scale=5.0, hv=0.1, seed=6), spec=0.05, gloss=0.1)
mdef("glass", lambda n, l, c: streaked(n, l, c, (0.02, 0.04, 0.12, 1), (0.07, 0.11, 0.26, 1), scale=3.0, hv=0.0, seed=7), spec=0.4, gloss=0.5)
mdef("lamp", lambda n, l, c: streaked(n, l, c, (1.0, 0.92, 0.55, 1), (1.0, 1.0, 0.85, 1), scale=3.0, hv=0.0, seed=8), spec=0.3, gloss=0.5)
mdef("wood", lambda n, l, c: planks(n, l, c, (0.20, 0.12, 0.06, 1), (0.32, 0.20, 0.10, 1)), spec=0.1, gloss=0.2)
mdef("banner", lambda n, l, c: streaked(n, l, c, (0.07, 0.15, 0.50, 1), (0.12, 0.24, 0.62, 1), scale=5.0, stretch=(1, 1, 4), hv=0.1, seed=9), spec=0.1, gloss=0.2)
mdef("plaza", stone_b((0.66, 0.62, 0.54, 1), (0.76, 0.72, 0.62, 1), (0.40, 0.37, 0.31, 1), 0.9, 0.9, 10), spec=0.08, gloss=0.15)
MATS = make_materials(defs)
S = Scene([d[0].name for d in defs])
rng = S.rng

def window(x, y, z, face, w=0.3, h=0.8, mat="glass"):
    dx, dy = {"N": (0, 1), "S": (0, -1), "E": (1, 0), "W": (-1, 0)}[face]
    S.box((x, y, z), (0.1 if dx else w, 0.1 if dy else w, h), mat)

def column_row(x0, x1, y, z, n, r=0.17, h=2.5):
    for i in range(n):
        x = x0 + (x1 - x0) * i / (n - 1)
        S.cyl((x, y, z), r, h, 8, "marble")
        S.cyl((x, y, z), r * 1.5, 0.15, 8, "stone")
        S.cyl((x, y, z + h - 0.12), r * 1.5, 0.12, 8, "stone")

# --- bluff and terrace -----------------------------------------------------------------
plan = [(-8.6, -5.2), (-3.0, -6.0), (3.0, -5.8), (8.4, -5.0), (9.0, 1.0), (8.4, 5.4), (3.0, 6.2), (-3.5, 6.0), (-8.8, 5.0), (-9.2, 0.0)]
plan = [(x * 0.88 + rng.uniform(-0.2, 0.2), y + rng.uniform(-0.2, 0.2)) for x, y in plan]
rings = []
for z, k, j in ((0.0, 1.16, 0.0), (1.0, 1.08, 0.18), (2.0, 1.03, 0.15), (3.0, 1.0, 0.0)):
    rings.append([(x * k + rng.uniform(-j, j), y * k + rng.uniform(-j, j), z) for x, y in plan])
S.loft(rings, "rock")
# retaining wall and plaza
S.prism([(x * 0.93, y * 0.93) for x, y in plan], 2.9, 3.5, "stone")
S.prism([(x * 0.89, y * 0.89) for x, y in plan], 3.4, 3.56, "plaza")
ZB = 3.56
# parapet on the lake side
for i in range(9):
    x = -6.4 + i * 1.6
    S.base_box((x, -5.0, ZB), (0.6, 0.5, 0.7), "stone")
S.base_box((0, -5.0, ZB), (13.6, 0.3, 0.3), "stone")

# --- the Golden Court: long hall with arcade ---------------------------------------------
HY, HW, HD, HH = 0.8, 10.4, 3.8, 3.3
S.base_box((0, HY, ZB), (HW, HD, HH), "stone")
S.base_box((0, HY, ZB + HH), (HW + 0.4, HD + 0.4, 0.22), "marble")             # cornice
S.base_box((0, HY - HD / 2 - 0.9, ZB), (HW - 0.4, 1.8, 0.28), "marble")      # arcade plinth
column_row(-4.7, 4.7, HY - HD / 2 - 1.5, ZB + 0.28, 10, h=2.6)
S.base_box((0, HY - HD / 2 - 1.5, ZB + 2.88), (HW - 0.4, 0.45, 0.35), "marble")   # entablature
for i in range(9):                                                               # window niches behind the arcade
    x = -4.0 + i * 1.0
    S.box((x + 0.0, HY - HD / 2 - 0.02, ZB + 1.65), (0.5, 0.08, 1.3), "glass")
S.box((0, HY - HD / 2 - 0.03, ZB + 1.2), (1.4, 0.1, 2.2), "wood")                # grand door
S.gable((0, HY, ZB + HH + 0.22), HW, HD, 1.9, "gold", ridge_along="x", ov=0.25)
for i in range(7):   # golden ridge crests
    S.cone((-4.5 + i * 1.5, HY, ZB + HH + 2.1), 0.09, 0.45, 5, "gold")
# steps in front of the hall
for i in range(4):
    S.base_box((0, HY - HD / 2 - 2.4 - i * 0.45, ZB), (4.2 + i * 0.5, 0.5, 0.28 - 0.0 * i), "marble") if False else None
S.base_box((0, HY - HD / 2 - 2.55, ZB), (4.0, 0.7, 0.12), "marble")
S.base_box((0, HY - HD / 2 - 3.15, ZB), (4.6, 0.7, 0.07), "marble")

# --- pavilions at both ends -----------------------------------------------------------------
for sx in (-1, 1):
    px = sx * 5.8
    S.base_box((px, HY, ZB), (3.4, 3.8, 5.0), "stone")
    S.base_box((px, HY, ZB + 5.0), (3.8, 4.2, 0.25), "marble")
    S.pyramid((px, HY, ZB + 5.25), 3.9, 4.3, 2.6, "gold", top=0.12)
    S.sphere((px, HY, ZB + 7.95), 0.2, "gold", seg=8, rings=6)
    S.cone((px, HY, ZB + 8.1), 0.06, 0.9, 5, "gold")
    S.box((px, HY - 1.92, ZB + 5.2), (1.3, 0.05, 0.5), "tile_blue")   # blue frieze
    for wz in (1.5, 3.4):
        window(px, HY - 1.92, ZB + wz, "S", w=0.5, h=0.9)
        window(px + sx * 1.72, HY, ZB + wz, "E" if sx > 0 else "W", w=0.5, h=0.9)
    S.box((px, HY - 2.05, ZB + 0.2), (2.4, 0.1, 0.4), "marble")
    # flagpole with banner
    S.cyl((px, HY, ZB + 8.1), 0.04, 1.8, 5, "wood")
    S.box((px + sx * 0.4, HY, ZB + 9.4), (0.7, 0.04, 0.55), "banner")

# --- the House of the First Light: rotunda behind the hall ----------------------------------
RX, RY, RR = 0.0, 3.2, 2.3
S.cyl((RX, RY, ZB), RR, 7.2, 14, "marble")
S.frustum((RX, RY, ZB + 7.2), RR + 0.25, RR + 0.1, 0.35, 14, "stone")
S.cyl((RX, RY, ZB + 3.5), RR + 0.12, 0.25, 14, "stone")                       # mid band
for k in range(7):
    a = -math.pi * 0.95 + k * math.pi * 1.9 / 6  # windows mostly on the lake-facing half
    S.box((RX + math.cos(a + math.pi / 2) * (RR + 0.01), RY + math.sin(a + math.pi / 2) * (RR + 0.01), ZB + 5.3),
          (0.5, 0.12, 1.0), "glass", rz=a + math.pi / 2 + math.pi / 2)
S.dome((RX, RY, ZB + 7.55), RR + 0.15, "gold", sz=0.85, seg=14, rings=7)
LZ = ZB + 7.55 + (RR + 0.15) * 0.85
S.cyl((RX, RY, LZ - 0.2), 0.8, 0.9, 10, "marble")
S.cyl((RX, RY, LZ + 0.7), 0.6, 1.0, 10, "lamp")                               # the lamp that never goes out
for k in range(8):
    a = 2 * math.pi * k / 8
    S.cyl((RX + math.cos(a) * 0.72, RY + math.sin(a) * 0.72, LZ + 0.6), 0.06, 1.3, 5, "gold")
S.dome((RX, RY, LZ + 1.9), 0.85, "gold", sz=0.9, seg=10, rings=6)
S.cone((RX, RY, LZ + 2.65), 0.1, 1.5, 6, "gold")
# flanking domed towers
for sx in (-1, 1):
    tx = sx * 3.9
    S.cyl((tx, 3.5, ZB), 1.0, 5.0, 10, "stone")
    S.dome((tx, 3.5, ZB + 5.0), 1.12, "gold", sz=0.95, seg=10, rings=6)
    S.cone((tx, 3.5, ZB + 6.05), 0.07, 1.0, 5, "gold")
    for wz in (1.8, 3.6):
        window(tx, 3.5 - 1.0, ZB + wz, "S", w=0.35, h=0.8)

# --- low outbuildings flanking the plaza back side -----------------------------------------
for sx in (-1, 1):
    S.base_box((sx * 5.6, 4.6, ZB), (2.8, 1.6, 1.8), "stone")
    S.gable((sx * 5.6, 4.6, ZB + 1.8), 3.0, 1.8, 1.0, "tile_blue", ridge_along="x")

views = [("map", 20, 50, 64, 50, (0, 0, 5.5)),
         ("front", 0, 14, 48, 50, (0, 0, 8.0)),
         ("three_quarter", 35, 20, 46, 50, (0, 0, 8.0)),
         ("close_dome", 25, 14, 17, 60, (0, 3.0, 12.5)),
         ("back", 180, 22, 48, 50, (0, 0, 8.0))]
finish_landmark(S, MATS, NAME, OUT, FAST, views, shader="PdxMeshAdvanced", ground=(0.30, 0.44, 0.25), sky=(0.55, 0.68, 0.85), sun_rot=(50, 0, -35), sun_energy=3.5)
