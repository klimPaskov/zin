"""Castle of Yeldenne: landmark model for state 375 (Horos's castle, the green crystal Glo).

Run: blender -b --factory-startup --python castle_yeldenne.py -- <outdir> [--fast]
Visual choices are proposals (see docs/plans/zin-3d-surfaces/PLAN.md): dark stone keep, steep slate
roofs under snow, thorn-like spires echoing Horos's helm, a lantern at the crown lit by Glo.
"""
import bpy, math, os, sys
sys.path.insert(0, os.path.dirname(__file__))
import lib
from lib import *
from mathutils import Vector

OUT = sys.argv[sys.argv.index("--") + 1] if "--" in sys.argv else os.path.abspath("out_castle")
FAST = "--fast" in sys.argv
NAME = "zin_landmark_castle_yeldenne"

bpy.ops.wm.read_factory_settings(use_empty=True)

# --- materials ---------------------------------------------------------------
defs = []
def mdef(name, builder, **k):
    defs.append((MatDef(name, **k), builder))

mdef("stone", lambda n, l, c: triplanar(n, l, c, lambda n, l, c2: brick(n, l, c2, 1.0, (0.27, 0.29, 0.35, 1), (0.39, 0.40, 0.46, 1), (0.10, 0.10, 0.13, 1), bw=0.9, rh=0.45, msize=0.05, noise=5.0, seed=1)), spec=0.12, gloss=0.18, snow=0.8)
mdef("stone_light", lambda n, l, c: triplanar(n, l, c, lambda n, l, c2: brick(n, l, c2, 1.0, (0.46, 0.47, 0.51, 1), (0.58, 0.58, 0.61, 1), (0.16, 0.16, 0.18, 1), bw=0.7, rh=0.35, msize=0.05, noise=7.0, seed=2)), spec=0.12, gloss=0.2, snow=0.8)
mdef("roof", lambda n, l, c: brick(n, l, c, 1.0, (0.10, 0.14, 0.20, 1), (0.17, 0.22, 0.30, 1), (0.03, 0.04, 0.06, 1), bw=0.5, rh=0.34, msize=0.04, noise=9.0, seed=3, offset=0.5), spec=0.2, gloss=0.4, snow=0.9)
mdef("rock", lambda n, l, c: streaked(n, l, c, (0.12, 0.12, 0.14, 1), (0.30, 0.30, 0.33, 1), scale=1.3, stretch=(1, 1, 3), hv=0.5, seed=3), spec=0.08, gloss=0.1, snow=1.0)
mdef("crystal", lambda n, l, c: streaked(n, l, c, (0.55, 1.0, 0.65, 1), (0.92, 1.0, 0.85, 1), scale=3.0, hv=0.1, seed=4), spec=0.9, gloss=0.95)
mdef("glow", lambda n, l, c: streaked(n, l, c, (0.45, 0.9, 0.45, 1), (0.85, 1.0, 0.6, 1), scale=4.0, hv=0.0, seed=5), spec=0.3, gloss=0.5)
mdef("wood", lambda n, l, c: planks(n, l, c, (0.16, 0.10, 0.06, 1), (0.26, 0.17, 0.09, 1)), spec=0.1, gloss=0.2)
mdef("banner", lambda n, l, c: streaked(n, l, c, (0.16, 0.22, 0.07, 1), (0.26, 0.32, 0.10, 1), scale=5.0, stretch=(1, 1, 4), hv=0.15, seed=6), spec=0.1, gloss=0.2)
mdef("thorn", lambda n, l, c: streaked(n, l, c, (0.16, 0.18, 0.07, 1), (0.42, 0.46, 0.17, 1), scale=3.0, hv=0.1, seed=7), spec=0.55, metal=0.7, gloss=0.55, snow=0.3)
MATS = make_materials(defs)
NAMES = [d[0].name for d in defs]
S = Scene(NAMES)
rng = S.rng

# --- helpers -----------------------------------------------------------------
def crenels(x0, y0, x1, y1, z, mat="stone", step=0.75, size=(0.42, 0.42, 0.42)):
    L = math.hypot(x1 - x0, y1 - y0)
    n = max(2, int(L / step))
    ang = math.atan2(y1 - y0, x1 - x0)
    for i in range(n + 1):
        if i % 2:
            continue
        t = i / n
        S.base_box((x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, z), size, mat, rz=ang)

def window(x, y, z, face, w=0.28, h=0.6, mat="glow"):
    """face: 'N','S','E','W' direction the window looks."""
    dx, dy = {"N": (0, 1), "S": (0, -1), "E": (1, 0), "W": (-1, 0)}[face]
    sx, sy = (0.05, w) if dx else (w, 0.05)
    S.box((x + dx * 0.0, y + dy * 0.0, z), (sx + (0.12 if dx else 0), sy + (0.12 if dy else 0), h), mat)

def thorn_ring(cx, cy, z, r, n, length, tilt, base_r, mat="thorn", phase=0.0):
    for i in range(n):
        a = phase + 2 * math.pi * i / n
        p0 = Vector((cx + math.cos(a) * r, cy + math.sin(a) * r, z))
        out = Vector((math.cos(a), math.sin(a), 0))
        p1 = p0 + out * math.sin(tilt) * length * 0.5 + Vector((0, 0, math.cos(tilt) * length * 0.5))
        p2 = p0 + out * math.sin(tilt) * length * 1.0 + Vector((0, 0, math.cos(tilt) * length))
        S.tube([p0, p1, p2], [base_r, base_r * 0.6, 0.012], mat, n=4)

# --- plinth: a crag of dark rock -----------------------------------------------
Z0 = 0.0
plinth_h = 1.6
verts_before = set(S.bm.verts)
S.frustum((0, 0, Z0), 7.1, 5.9, plinth_h, 13, "rock", rz=0.2)
for v in [v for v in S.bm.verts if v not in verts_before]:
    a = math.atan2(v.co.y, v.co.x)
    k = 1.0 + 0.09 * math.sin(a * 5 + 1.0) + 0.05 * math.sin(a * 11) + rng.uniform(-0.04, 0.04)
    v.co.x *= k; v.co.y *= k
    if v.co.z > Z0 + plinth_h - 1e-3:
        v.co.z += rng.uniform(-0.08, 0.08)
# lower skirt (wider scree ring)
S.frustum((0, 0, Z0), 7.6, 7.1, 0.7, 13, "rock", rz=0.35)
ZB = Z0 + plinth_h   # top of plinth

# --- curtain wall ----------------------------------------------------------------
WALL = 4.6      # half side
WH, WT = 3.0, 0.8
for (cx, cy, sx, sy) in [(0, WALL, 2 * WALL, WT), (0, -WALL, 2 * WALL, WT), (WALL, 0, WT, 2 * WALL), (-WALL, 0, WT, 2 * WALL)]:
    S.base_box((cx, cy, ZB), (sx, sy, WH), "stone")
    S.base_box((cx, cy, ZB + WH), (sx + 0.1, sy + 0.1, 0.18), "stone_light")   # string course
# battlements, inner and outer rows
c = WALL
for z in [ZB + WH + 0.18]:
    crenels(-c, c + 0.32, c, c + 0.32, z); crenels(-c, c - 0.32, c, c - 0.32, z)
    crenels(-c, -c + 0.32, c, -c + 0.32, z); crenels(-c, -c - 0.32, c, -c - 0.32, z)
    crenels(c + 0.32, -c, c + 0.32, c, z); crenels(c - 0.32, -c, c - 0.32, c, z)
    crenels(-c + 0.32, -c, -c + 0.32, c, z); crenels(-c - 0.32, -c, -c - 0.32, c, z)

S.base_box((0, 0, ZB - 0.05), (2 * WALL, 2 * WALL, 0.1), "stone_light")   # courtyard floor

# --- corner towers -----------------------------------------------------------------
TR, TH = 1.05, 6.4
for sx in (-1, 1):
    for sy in (-1, 1):
        x, y = sx * WALL, sy * WALL
        S.cyl((x, y, ZB - 0.2), TR, TH, 10, "stone")
        S.frustum((x, y, ZB + TH - 0.2), TR + 0.18, TR + 0.28, 0.5, 10, "stone_light")   # machicolation ring
        S.cone((x, y, ZB + TH + 0.3), TR + 0.35, 4.6, 10, "roof")
        S.cone((x, y, ZB + TH + 4.4), 0.1, 1.0, 5, "thorn")
        for f in "NSEW":
            wx = x + {"E": TR, "W": -TR}.get(f, 0) * 0.98
            wy = y + {"N": TR, "S": -TR}.get(f, 0) * 0.98
            window(wx, wy, ZB + 3.2, f, w=0.2, h=0.6)
            window(wx, wy, ZB + 5.1, f, w=0.2, h=0.55)

# --- gatehouse on the south (-Y) wall ----------------------------------------------
GY = -WALL
S.base_box((0, GY - 0.15, ZB), (3.0, 1.9, 4.2), "stone_light")
S.box((0, GY - 1.1, ZB + 1.05), (1.1, 0.14, 2.1), "wood")            # door leaf
S.box((0, GY - 1.12, ZB + 2.2), (1.3, 0.12, 0.3), "stone")            # lintel shadow
S.frustum((0, GY - 1.14, ZB + 2.05), 0.62, 0.62, 0.02, 12, "wood")   # arch stub
crenels(-1.3, GY - 1.0, 1.3, GY - 1.0, ZB + 4.2, mat="stone_light", step=0.6)
S.gable((0, GY - 0.15, ZB + 4.2), 3.2, 2.1, 2.6, "roof", ridge_along="x", ov=0.0)
S.box((0, GY - 1.1, ZB + 3.3), (0.5, 0.1, 0.6), "glow")
for sx in (-1, 1):
    S.base_box((sx * 1.9, GY - 0.9, ZB + 0.1), (0.5, 0.9, 3.6), "stone")        # flanking buttresses
    S.box((sx * 1.15, GY - 1.12, ZB + 3.1), (0.4, 0.05, 1.5), "banner")        # banners

# --- great hall (north-west of the keep) -------------------------------------------
HX, HY = -0.0, 2.6
S.base_box((HX, HY, ZB), (7.0, 2.8, 3.9), "stone")
S.gable((HX, HY, ZB + 3.9), 7.4, 3.2, 2.6, "roof", ridge_along="x", ov=0.0)
for i in range(5):
    S.base_box((HX - 3.0 + i * 1.5, HY - 1.55, ZB), (0.4, 0.45, 3.7), "stone_light")   # buttresses
    window(HX - 2.25 + i * 1.5 if i < 4 else HX + 3.0, HY - 1.4, ZB + 2.1, "S", w=0.3, h=1.1) if i < 4 else None
thorn_ring(HX - 3.55, HY, ZB + 3.9, 0.15, 1, 1.0, 0.0, 0.07)
for gx in (-3.65, 3.65):
    S.cone((gx, HY, ZB + 3.7), 0.16, 1.3, 4, "thorn")  # gable finials

# --- keep ----------------------------------------------------------------------------
KW, KH = 4.4, 6.2
S.base_box((0, 0.2, ZB), (KW, KW, KH), "stone")
S.base_box((0, 0.2, ZB + KH), (KW + 0.5, KW + 0.5, 0.25), "stone_light")
for xs in (-1, 1):
    for ys in (-1, 1):
        S.base_box((xs * (KW / 2 + 0.05), 0.2 + ys * (KW / 2 + 0.05), ZB), (0.7, 0.7, KH + 0.3), "stone_light")   # corner pilasters
# arrow slit windows on every face
for z in (ZB + 2.0, ZB + 4.0):
    for off in (-1.2, 0.0, 1.2):
        window(off, 0.2 - KW / 2, z, "S", w=0.22, h=0.8)
        window(off, 0.2 + KW / 2, z, "N", w=0.22, h=0.8)
        window(KW / 2, 0.2 + off, z, "E", w=0.22, h=0.8)
        window(-KW / 2, 0.2 + off, z, "W", w=0.22, h=0.8)
# steep hip roof
S.pyramid((0, 0.2, ZB + KH + 0.25), KW + 0.9, KW + 0.9, 3.8, "roof", top=0.15)
# four gable dormers on the roof
for a in range(4):
    ang = a * math.pi / 2
    dx, dy = math.cos(ang), math.sin(ang)
    S.gable((dx * 1.55, 0.2 + dy * 1.55, ZB + KH + 0.9), 0.9, 0.9, 0.8, "roof", rz=ang + math.pi / 2, ridge_along="x")
    S.box((dx * 1.62, 0.2 + dy * 1.62, ZB + KH + 1.15), (0.2 if dy else 0.12, 0.12 if dy else 0.2, 0.4), "glow")

# --- crown tower and the lantern of Glo ----------------------------------------------
TX, TY = 0.0, 0.2
ZT = ZB + KH + 3.9
S.cyl((TX, TY, ZT - 0.25), 0.85, 1.8, 8, "stone_light")
S.frustum((TX, TY, ZT + 1.55), 0.85, 1.05, 0.28, 8, "thorn")
S.cyl((TX, TY, ZT + 1.83), 1.05, 0.14, 8, "thorn")
# lantern: crystal in an open cage of eight thorn ribs
S.sphere((TX, TY, ZT + 2.9), 0.9, "crystal", sx=0.95, sy=0.95, sz=1.6, seg=10, rings=7)
for i in range(8):
    a = 2 * math.pi * i / 8
    r0 = 0.95
    pts = [Vector((TX + math.cos(a) * r0, TY + math.sin(a) * r0, ZT + 1.9)),
           Vector((TX + math.cos(a) * 1.15, TY + math.sin(a) * 1.15, ZT + 2.7)),
           Vector((TX + math.cos(a) * 0.55, TY + math.sin(a) * 0.55, ZT + 3.9)),
           Vector((TX + math.cos(a) * 0.12, TY + math.sin(a) * 0.12, ZT + 5.1))]
    S.tube(pts, [0.15, 0.12, 0.08, 0.012], "thorn", n=4)
S.cone((TX, TY, ZT + 4.2), 0.12, 1.3, 6, "thorn")
# outer thorn crown spikes (echoing Horos's helm)
thorn_ring(TX, TY, ZT + 1.9, 1.1, 8, 2.4, 0.75, 0.09, phase=math.pi / 8)

# --- keep turrets with spires -------------------------------------------------------
for sx in (-1, 1):
    for sy in (-1, 1):
        x, y = sx * (KW / 2 + 0.3), 0.2 + sy * (KW / 2 + 0.3)
        S.cyl((x, y, ZB + KH - 0.2), 0.55, 1.9, 8, "stone_light")
        S.cone((x, y, ZB + KH + 1.7), 0.8, 2.4, 8, "roof")
        S.cone((x, y, ZB + KH + 3.8), 0.08, 0.7, 5, "thorn")
        window(x + sx * 0.52, y, ZB + KH + 0.8, "E" if sx > 0 else "W", w=0.18, h=0.45)

# --- approach: stepped causeway down from the gate ---------------------------------
for i in range(5):
    S.base_box((0, -WALL - 1.2 - i * 0.62, ZB - 0.18 * (i + 1) - 0.0), (2.2 - 0.05 * i, 0.64, 0.18 * (i + 1) + 0.0), "stone_light")
S.base_box((0, -WALL - 0.75, ZB - 0.1), (2.6, 0.7, 0.1), "stone_light")

# --- finish ---------------------------------------------------------------------------
views = [("map", 20, 50, 62, 50, (0, 0, 4.5)),
         ("front", 0, 12, 46, 50, (0, 0, 7.5)),
         ("three_quarter", 38, 18, 44, 50, (0, 0, 7.5)),
         ("close_crown", 25, 10, 25, 60, (0, 0, 12.0)),
         ("back", 180, 20, 46, 50, (0, 0, 7.5))]
finish_landmark(S, MATS, NAME, OUT, FAST, views)
