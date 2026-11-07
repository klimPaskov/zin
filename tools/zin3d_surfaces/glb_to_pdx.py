"""Import a Meshy GLB, fit it to a map-scale size, repack its PBR maps for HOI4 and export the .mesh plus review renders.

Run: blender -b --factory-startup --python glb_to_pdx.py -- <spec.json>
spec: {"name": "zin_landmark_castle_yeldenne", "glb": "...", "out": "...", "fit": ["max_xy", 15.0] | ["y", 8.0] | ["x", 40.0],
       "rotate_z": 0, "shader": "PdxMeshAdvancedSnow", "ground": [r, g, b], "ground_z": 0, "ground_kind": "disc",
       "sky": [..], "views_target_z": null, "collision": true, "export": true}
Blender is used only for import, scale, orientation, clean-up checks, texture repacking, export and renders.
The Meshy model is not edited by hand.  Pack layouts follow .tools/3d_pipeline/pack_pdx_material.py
(normal: R=0, G=nx, B=0, A=ny; specular: R=0, G=specular level, B=metalness, A=glossiness).
"""
import bpy, bmesh, json, math, os, sys
import numpy as np
from mathutils import Vector, Matrix
sys.path.insert(0, os.path.dirname(__file__))
import lib
from lib import write_png

spec = json.load(open(sys.argv[sys.argv.index("--") + 1], encoding="utf-8"))
NAME, OUT = spec["name"], spec["out"]
os.makedirs(OUT, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=spec["glb"])

meshes = [o for o in bpy.context.scene.objects if o.type == "MESH"]
for o in bpy.context.scene.objects:
    o.select_set(o in meshes)
bpy.context.view_layer.objects.active = meshes[0]
if len(meshes) > 1:
    bpy.ops.object.join()
ob = bpy.context.view_layer.objects.active
ob.name = NAME
for o in list(bpy.context.scene.objects):
    if o is not ob:
        bpy.data.objects.remove(o)
ob.parent = None
bpy.ops.object.select_all(action="DESELECT")
ob.select_set(True)
bpy.context.view_layer.objects.active = ob
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)

# Meshy ships custom split normals; the twin faces below would inherit them reversed and render black, and the game
# recomputes normals from the mesh anyway, so drop them.
from mathutils import Vector as _V
_cn = me_tmp = ob.data
_corner = ob.data.corner_normals
flip_idx = []
for p in ob.data.polygons:
    avg = _V((0, 0, 0))
    for li in p.loop_indices:
        avg += _V(_corner[li].vector)
    if avg.dot(p.normal) < 0:
        flip_idx.append(p.index)
print("WINDING disagreements with the provider normals:", len(flip_idx), "of", len(ob.data.polygons))
try:
    bpy.ops.mesh.customdata_custom_splitnormals_clear()
except Exception as e:
    print("normals clear failed", e)

# --- orientation, scale, placement ------------------------------------------------------------
rz = math.radians(spec.get("rotate_z", 0.0))
me = ob.data
me.transform(Matrix.Rotation(rz, 4, "Z"))
def bbox():
    vs = [v.co for v in me.vertices]
    mn = Vector((min(v.x for v in vs), min(v.y for v in vs), min(v.z for v in vs)))
    mx = Vector((max(v.x for v in vs), max(v.y for v in vs), max(v.z for v in vs)))
    return mn, mx
mn, mx = bbox()
size = mx - mn
kind, val = spec["fit"]
cur = {"max_xy": max(size.x, size.y), "x": size.x, "y": size.y, "z": size.z}[kind]
k = val / cur
me.transform(Matrix.Scale(k, 4))
mn, mx = bbox()
cx, cy = (mn.x + mx.x) / 2, (mn.y + mx.y) / 2
zshift = -mn.z if spec.get("ground_to_zero", True) else 0.0
me.transform(Matrix.Translation((-cx, -cy, zshift + spec.get("z_offset", 0.0))))
mn, mx = bbox()
dims = mx - mn
print("DIMS", [round(d, 2) for d in dims], "scale applied", round(k, 4))

# --- clean-up checks (no editing of the shape) -------------------------------------------------------
bm = bmesh.new(); bm.from_mesh(me)
nonman = sum(1 for e in bm.edges if not e.is_manifold)
# winding: the provider's own vertex normals say which side of each face is outside; the triangle order disagrees on the
# faces listed above (recorded before the normals were cleared).  HOI4 culls back faces, so wind them to match the normals.
bm.faces.ensure_lookup_table()
if not spec.get('no_winding_fix'):
    bmesh.ops.reverse_faces(bm, faces=[bm.faces[i] for i in flip_idx])
flipped_total = len(flip_idx)
# weld the seam duplicates (UVs live on the loops and stay), then cap real open holes that are not the underside
bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=max(dims) * 1e-5)
bm.edges.ensure_lookup_table()
uvl = bm.loops.layers.uv.active
bound = [e for e in bm.edges if e.is_boundary]
seenb, loops_b = set(), []
vmap_b = {}
for e in bound:
    for v in e.verts:
        vmap_b.setdefault(v.index, []).append(e)
for e in bound:
    if e.index in seenb:
        continue
    stack, comp = [e], []
    while stack:
        x = stack.pop()
        if x.index in seenb:
            continue
        seenb.add(x.index); comp.append(x)
        for v in x.verts:
            for y in vmap_b[v.index]:
                if y.index not in seenb:
                    stack.append(y)
    loops_b.append(comp)
zlow = min(v.co.z for v in bm.verts) + dims.z * 0.04
filled = []
hole_groups = []
newset_all = set()
for comp in loops_b:
    vs = {v for e in comp for v in e.verts}
    if len(comp) < 3 or len(comp) > 400:
        continue
    if sum(1 for v in vs if v.co.z < zlow) > len(vs) * 0.6:
        continue                       # the open underside stays open
    zs = [v.co.z for v in vs]; xs = [v.co.x for v in vs]; ys = [v.co.y for v in vs]
    span = max(max(xs) - min(xs), max(ys) - min(ys))
    print("LOOP edges", len(comp), "span", round(span, 2), "z", round(min(zs), 2), round(max(zs), 2))
    flat = (max(zs) - min(zs)) <= 0.2 * span and span >= max(dims) * 0.06 and len(comp) <= 260
    wide = span >= max(dims) * spec.get("fill_wide", 9.0) and len(comp) <= 260
    if len(comp) > spec.get("fill_max_edges", 12) and not (spec.get("fill_flat", True) and flat) and not wide:
        continue
    res = bmesh.ops.holes_fill(bm, edges=comp, sides=len(comp) + 2)
    filled += res["faces"]
    hole_groups.append(res["faces"])
for grp in hole_groups:
    gset = set(grp)
    uv0 = None
    for f in grp:
        for l in f.loops:
            for o in l.vert.link_loops:
                if o.face not in newset_all and o.face not in gset:
                    uv0 = o[uvl].uv.copy()
                    break
            if uv0 is not None:
                break
        if uv0 is not None:
            break
    if uv0 is None:
        continue
    for f in grp:
        for l in f.loops:
            l[uvl].uv = uv0      # one texel of the surrounding surface: a flat patch, never a stretched streak
print("HOLES filled", len(filled), "from loops", len([1 for c in loops_b if 3 <= len(c) <= 400]))
bmesh.ops.triangulate(bm, faces=bm.faces[:], quad_method="BEAUTY", ngon_method="BEAUTY")
# thin sheets (open air on both sides, such as banners or single-sided wall faces) vanish from one side once back faces are
# culled: give those, and only those, a reversed twin pushed a hair behind so both sides draw without z-fighting.
from mathutils.bvhtree import BVHTree
from mathutils import Vector as V3
bm.faces.ensure_lookup_table()
tree = BVHTree.FromBMesh(bm)
eps = max(dims) * 1e-3
def open_count(c, n):
    t1 = n.cross(V3((0, 0, 1)) if abs(n.z) < 0.9 else V3((1, 0, 0))).normalized()
    t2 = n.cross(t1).normalized()
    dirs = [n] + [(n + t * 0.7).normalized() for t in (t1, -t1, t2, -t2)]
    return sum(1 for d in dirs if tree.ray_cast(c + n * eps, d)[0] is None)
to_twin = []
for f in bm.faces:
    n = f.normal
    if n.length < 1e-9:
        continue
    c = f.calc_center_median()
    if spec.get("no_twin"):
        continue
    if spec.get("twin_all", False) or (open_count(c, n) >= 3 and open_count(c, -n) >= 3):
        to_twin.append(f)
if to_twin:
    dup = bmesh.ops.duplicate(bm, geom=to_twin)
    twins = [g for g in dup["geom"] if isinstance(g, bmesh.types.BMFace)]
    bmesh.ops.reverse_faces(bm, faces=twins)
    for f in twins:
        for v in f.verts:
            pass
    tv = {v for f in twins for v in f.verts}
    for v in tv:
        # push each twin vertex back along the average of its twin faces' (reversed) normals
        nsum = V3((0, 0, 0))
        for f in v.link_faces:
            if f in twins:
                nsum += f.normal
        if nsum.length > 0:
            v.co += nsum.normalized() * (-eps * 3.0) * -1.0
print("TWINS", len(to_twin))
print("FLIPPED", flipped_total)
bm.to_mesh(me); bm.free()
print("TRIS", len(me.polygons), "VERTS", len(me.vertices), "non-manifold edges", nonman)
for p in me.polygons:
    p.use_smooth = not spec.get("flat_shading", False)

# --- textures -------------------------------------------------------------------------------------
def downstream_target(node, links, seen=None):
    seen = seen or set()
    out = []
    for l in links:
        if l.from_node == node:
            n = l.to_node
            if n.type == "BSDF_PRINCIPLED":
                out.append(l.to_socket.name)
            elif n.type in {"NORMAL_MAP", "SEPARATE_COLOR", "MATH", "MAP_RANGE", "INVERT"} and n.name not in seen:
                seen.add(n.name)
                out += [("Normal" if n.type == "NORMAL_MAP" else (l.from_socket.name + ">") ) + t for t in downstream_target(n, links, seen)] if n.type != "NORMAL_MAP" else ["Normal"]
    return out

mat = ob.data.materials[0]
nt = mat.node_tree
found = {}
for n in nt.nodes:
    if n.type == "TEX_IMAGE" and n.image:
        for t in downstream_target(n, nt.links):
            found.setdefault(t, n.image)
print("TEXTURE LINKS", {k: v.name for k, v in found.items()})
def arr(img):
    w, h = img.size
    return np.array(img.pixels[:], dtype=np.float32).reshape(h, w, 4)
base = found.get("Base Color")
nrm = found.get("Normal")
mr = next((v for kk, v in found.items() if kk.endswith("Roughness") or kk.endswith("Metallic")), None)
diff = arr(base)
write_png(os.path.join(OUT, NAME + "_diffuse.png"), np.dstack([diff[:, :, :3], np.ones(diff.shape[:2], np.float32)]))
def fit_size(a, size):
    img = bpy.data.images.new("tmp", a.shape[1], a.shape[0], alpha=True)
    img.colorspace_settings.name = "Non-Color"
    img.pixels.foreach_set(a.ravel());
    if (img.size[0], img.size[1]) != (size, size):
        img.scale(size, size)
    r = np.array(img.pixels[:], dtype=np.float32).reshape(size, size, 4)
    bpy.data.images.remove(img)
    return r
SZ = spec.get("aux_size", 1024)
if nrm is not None and not spec.get("flat_normal", True):
    na = fit_size(arr(nrm), SZ)
else:
    na = np.dstack([np.full((SZ, SZ), 0.5), np.full((SZ, SZ), 0.5), np.ones((SZ, SZ)), np.ones((SZ, SZ))]).astype(np.float32)
rgb = np.ones_like(na); rgb[:, :, :3] = na[:, :, :3]
write_png(os.path.join(OUT, NAME + "_normal_rgb.png"), rgb)
pdx_n = np.zeros_like(na); pdx_n[:, :, 1] = na[:, :, 0]; pdx_n[:, :, 3] = na[:, :, 1]
write_png(os.path.join(OUT, NAME + "_normal.png"), pdx_n)
if mr is not None:
    ma = fit_size(arr(mr), SZ)
    rough, metal = ma[:, :, 1], ma[:, :, 2]
else:
    rough, metal = np.full((SZ, SZ), 0.6, np.float32), np.zeros((SZ, SZ), np.float32)
pdx_s = np.zeros((SZ, SZ, 4), np.float32)
pdx_s[:, :, 1] = spec.get("spec_level", 32) / 255.0
pdx_s[:, :, 2] = metal
pdx_s[:, :, 3] = 1.0 - rough
write_png(os.path.join(OUT, NAME + "_specular.png"), pdx_s)
tex = {k: os.path.join(OUT, f"{NAME}_{k}.png") for k in ("diffuse", "normal", "normal_rgb", "specular")}

# --- export ------------------------------------------------------------------------------------------
if spec.get("export", True):
    pdxm = lib.pdx_material("PDXmat_" + NAME + "Shape", spec.get("shader", "PdxMeshAdvanced"), tex["diffuse"], tex["specular"], tex["normal"])
    ob.data.materials.clear(); ob.data.materials.append(pdxm)
    for p in ob.data.polygons:
        p.material_index = 0
    objs = [ob]
    if spec.get("collision", True):
        objs.append(lib.collision_object((dims.x, dims.y), dims.z))
    lib.export_pdx(os.path.join(OUT, NAME + ".mesh"), objs)
    for o in objs[1:]:
        bpy.data.objects.remove(o)

# --- review scene ----------------------------------------------------------------------------------------
lib.preview_material(ob, tex["diffuse"], tex["normal_rgb"], tex["specular"])
lib.setup_world(tuple(spec.get("sky", (0.55, 0.65, 0.82))), 3.2)
lib.add_sun(rot=tuple(math.radians(a) for a in spec.get("sun_rot", (50, 0, -35))), energy=spec.get("sun_energy", 3.4))
D = math.sqrt(dims.x ** 2 + dims.y ** 2 + dims.z ** 2)
gz = spec.get("ground_z", 0.0)
g = lib.add_ground(max(dims.x, dims.y) * spec.get("ground_scale", 2.2), tuple(spec.get("ground", (0.4, 0.45, 0.4))))
g.location.z = gz
tz = spec.get("views_target_z", dims.z * 0.45)
if spec.get("full_orbit"):
    views = [("map", 20, 50, D * 2.6, 50, (0, 0, tz)), ("front", 0, 14, D * 1.7, 50, (0, 0, tz)),
             ("three_quarter", 38, 20, D * 1.7, 50, (0, 0, tz)), ("back", 180, 22, D * 1.7, 50, (0, 0, tz)),
             ("side", 90, 18, D * 1.7, 50, (0, 0, tz)), ("close", 28, 14, D * 1.1, 70, (0, 0, dims.z * spec.get("close_target", 0.6)))]
else:
    # HOI4's map camera never turns, so a building is judged from its front: front, 36 degrees either side, map tilt, close-up
    views = [("map", 0, 50, D * 2.6, 50, (0, 0, tz)), ("front", 0, 14, D * 1.7, 50, (0, 0, tz)),
             ("left", -36, 18, D * 1.7, 50, (0, 0, tz)), ("right", 36, 18, D * 1.7, 50, (0, 0, tz)),
             ("close", 12, 14, D * 1.1, 70, (0, 0, dims.z * spec.get("close_target", 0.6)))]
if spec.get("views"):
    views = [tuple(v) for v in spec["views"]]
lib.render_views(views, os.path.join(OUT, "renders"), NAME, size=(1920, 1080), samples=spec.get("samples", 48))
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, NAME + ".blend"))
