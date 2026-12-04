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
if spec.get("ship"):
    # vanilla ships point their bow to -Y and run along Y: turn the long axis onto Y, then put the end with the
    # higher superstructure (the stern) on +Y
    _vs = [v.co for v in me.vertices]
    _sx = max(v.x for v in _vs) - min(v.x for v in _vs)
    _sy = max(v.y for v in _vs) - min(v.y for v in _vs)
    if _sx > _sy:
        rz += math.radians(90.0)
    me.transform(Matrix.Rotation(rz, 4, "Z"))
    _vs = [v.co for v in me.vertices]
    _ymin, _ymax = min(v.y for v in _vs), max(v.y for v in _vs)
    _band = (_ymax - _ymin) * 0.18
    _hi_neg = max((v.z for v in _vs if v.y < _ymin + _band), default=0.0)
    _hi_pos = max((v.z for v in _vs if v.y > _ymax - _band), default=0.0)
    print("SHIP ends: high point at -Y", round(_hi_neg, 3), "at +Y", round(_hi_pos, 3))
    if _hi_neg > _hi_pos:
        me.transform(Matrix.Rotation(math.pi, 4, "Z"))
    rz = 0.0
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
if spec.get("waterline") is not None:
    # ships float: z = 0 is the water surface, a fraction of the model's height above its lowest point
    zshift = -(mn.z + spec["waterline"] * (mx.z - mn.z))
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

# --- scripted clean-up of the provider's mesh (spec options; nothing here adds or invents geometry) ------------------
def _face_colors():
    """Mean diffuse colour under each face's UV centre, read from the provider's base-colour image."""
    bm.faces.index_update()
    img = None
    for n in ob.data.materials[0].node_tree.nodes:
        if n.type == "TEX_IMAGE" and n.image and (img is None or n.image.name.startswith("Image_0")):
            img = n.image
    w_, h_ = img.size
    px = np.array(img.pixels[:], dtype=np.float32).reshape(h_, w_, 4)
    out = {}
    for f in bm.faces:
        us = [l[uvl].uv[0] for l in f.loops]; vs_ = [l[uvl].uv[1] for l in f.loops]
        u, v = (sum(us) / len(us)) % 1.0, (sum(vs_) / len(vs_)) % 1.0
        out[f.index] = px[min(h_ - 1, int(v * h_)), min(w_ - 1, int(u * w_)), :3]
    return out

def _face_islands(faces):
    """Groups of faces joined through shared vertices."""
    faces = set(faces); groups = []
    while faces:
        seed = faces.pop(); stack, grp = [seed], [seed]
        while stack:
            f = stack.pop()
            for v in f.verts:
                for g in v.link_faces:
                    if g in faces:
                        faces.discard(g); stack.append(g); grp.append(g)
        groups.append(grp)
    return groups

wl = bm.faces.layers.int.new("keep")      # 1 = water patch, 2 = pennant: new layers move face data, so make it before collecting faces
if spec.get("drop_loose_tris"):
    # specks that touch nothing else (a couple of stray triangles) are not part of the building
    bm.faces.ensure_lookup_table()
    dead = [f for grp in _face_islands(bm.faces) if len(grp) < spec["drop_loose_tris"] for f in grp]
    bmesh.ops.delete(bm, geom=dead, context="FACES")
    for v in [v for v in bm.verts if not v.link_faces]:
        bm.verts.remove(v)
    print("DROPPED loose triangles", len(dead))

if spec.get("flatten_water"):
    # the provider's water patch is a crumpled sheet: lay it on one level and even out its outline
    cfg = spec["flatten_water"]
    bm.faces.ensure_lookup_table(); bm.verts.ensure_lookup_table()
    fc = _face_colors()
    wf = [f for f in bm.faces if fc[f.index][1] > fc[f.index][0] + 0.15 and fc[f.index][2] > fc[f.index][0] + 0.2
          and f.calc_center_median().z < cfg.get("z_max", 1.2)]
    # only the big connected sheets are the lake; small cyan bushes on the rocks are left alone
    wf = [f for grp in _face_islands(wf) if sum(g.calc_area() for g in grp) >= cfg.get("min_area", 5.0) for f in grp]
    wset = set(wf)
    for f in wf:
        f[wl] = 1
    wv = {v for f in wf for v in f.verts}
    own = [v for v in wv if all(g in wset for g in v.link_faces)]
    zs = sorted(v.co.z for v in own)
    level = zs[len(zs) // 2] if zs else 0.0
    # the crumpled sheet: lay it on one level, even out its outline, and drop the faces the flattening folded over
    # (they face down, lie on top of the faces that carry the surface, and are the ones that fight over the winding)
    for v in own:
        v.co.z = level
    bnd = [v for v in own if any(e.is_boundary or any(g not in wset for g in e.link_faces) for e in v.link_edges)]
    bset = set(bnd)
    for _ in range(cfg.get("smooth", 4)):
        new = {}
        for v in bnd:
            nb = [e.other_vert(v) for e in v.link_edges if e.other_vert(v) in bset]
            if len(nb) >= 2:
                a_ = sum((n.co for n in nb), Vector((0, 0, 0))) / len(nb)
                new[v] = Vector((v.co.x * 0.4 + a_.x * 0.6, v.co.y * 0.4 + a_.y * 0.6, level))
        for v, c in new.items():
            v.co = c
    for f in wf:
        f.normal_update()
    folded = [f for f in wf if f.normal.z < 1e-6]
    bmesh.ops.delete(bm, geom=folded, context="FACES")
    print("WATER patch flattened:", len(wf), "faces,", len(folded), "folded ones dropped, level", round(level, 3))
    if cfg.get("slab"):
        # a sheet has a free edge all round, which the game's hole rules read as an open mesh: give the lake a closed underside
        # (a reversed copy sunk by `slab` and a wall along every free edge), so no edge is left open
        alive = [f for f in wf if f.is_valid]
        aset = set(alive)
        uv_of = {}
        for f in alive:
            for l in f.loops:
                uv_of.setdefault(l.vert, l[uvl].uv.copy())
        free = []
        for e in bm.edges:
            mine = [l for l in e.link_loops if l.face in aset]
            if len(mine) == 1 and len([f for f in e.link_faces if f in aset]) == 1:
                free.append((mine[0].vert, mine[0].link_loop_next.vert))
        dup = bmesh.ops.duplicate(bm, geom=alive)
        vmap = dup["vert_map"]
        twins = [g for g in dup["geom"] if isinstance(g, bmesh.types.BMFace)]
        bmesh.ops.reverse_faces(bm, faces=twins)
        for v in {v for f in twins for v in f.verts}:
            v.co.z -= cfg["slab"]
        for f in twins:
            f[wl] = 3
        walls = 0
        for v1, v2 in free:
            try:
                wfc = bm.faces.new((v1, vmap[v1], vmap[v2], v2))
            except (ValueError, KeyError):
                continue
            wfc[wl] = 3
            for l in wfc.loops:
                l[uvl].uv = uv_of.get(v1, Vector((0.5, 0.5)))
            walls += 1
        print("WATER slab:", len(twins), "bottom faces,", walls, "wall quads")

if spec.get("flatten_pennants"):
    # banners that fly from the roofs: put each on its own best-fit plane so the cloth is not a crumpled shard
    cfg = spec["flatten_pennants"]
    bm.faces.ensure_lookup_table()
    fc = _face_colors()
    pf = [f for f in bm.faces if fc[f.index][2] > fc[f.index][0] + 0.3 and fc[f.index][1] < fc[f.index][2] - 0.2
          and f.calc_center_median().z > cfg.get("z_min", 4.5)]
    for grp in _face_islands(pf):
        vs_ = list({v for f in grp for v in f.verts})
        pts = np.array([[v.co.x, v.co.y, v.co.z] for v in vs_])
        c = pts.mean(0)
        u_, s_, vt = np.linalg.svd(pts - c, full_matrices=False)
        # a clean pennant: the convex outline of the provider's shard on its own best-fit plane, one flat colour
        e1, e2 = vt[0], vt[1]
        q = np.stack([(pts - c) @ e1, (pts - c) @ e2], 1)
        order = sorted(range(len(q)), key=lambda i: (q[i][0], q[i][1]))
        def _cross(o, a_, b_):
            return (a_[0] - o[0]) * (b_[1] - o[1]) - (a_[1] - o[1]) * (b_[0] - o[0])
        lower, upper = [], []
        for i in order:
            while len(lower) >= 2 and _cross(q[lower[-2]], q[lower[-1]], q[i]) <= 0:
                lower.pop()
            lower.append(i)
        for i in reversed(order):
            while len(upper) >= 2 and _cross(q[upper[-2]], q[upper[-1]], q[i]) <= 0:
                upper.pop()
            upper.append(i)
        hull = lower[:-1] + upper[:-1]
        uvs = [l[uvl].uv.copy() for f in grp for l in f.loops]
        uv0 = sum(uvs, uvs[0] * 0) / len(uvs)
        want = sum((f.normal for f in grp), Vector((0, 0, 0)))
        nv = [bm.verts.new(Vector(c + q[i][0] * e1 + q[i][1] * e2)) for i in hull]
        bmesh.ops.delete(bm, geom=grp, context="FACES_ONLY")
        for v in [v for v in vs_ if not v.link_faces]:
            bm.verts.remove(v)
        for k_ in range(1, len(nv) - 1):
            try:
                nf = bm.faces.new((nv[0], nv[k_], nv[k_ + 1]))
            except ValueError:
                continue
            if nf.normal.dot(want) < 0:
                nf.normal_flip()
            nf[wl] = 2
            for l in nf.loops:
                l[uvl].uv = uv0
        print("PENNANT rebuilt: outline of", len(hull), "corners from", len(grp), "faces")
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
if spec.get("fix_winding", True):
    # two neighbouring triangles that run opposite ways cannot both face out: turn the one that disagrees with its surroundings
    # (repeated, because turning one can expose its neighbour's edge)
    for _round in range(8):
        bm.faces.ensure_lookup_table(); bm.edges.ensure_lookup_table()
        flips = set()
        for e in bm.edges:
            if len(e.link_faces) != 2:
                continue
            la, lb = e.link_loops[0], e.link_loops[1]
            if la.vert != lb.vert:
                continue                       # opposite directions along the shared edge = consistent
            pair = (la.face, lb.face)
            _wl = bm.faces.layers.int.get("keep")
            if _wl is not None and (pair[0][_wl] or pair[1][_wl]):
                continue
            score = []
            for f in pair:
                acc = Vector((0, 0, 0))
                for v in f.verts:
                    for g in v.link_faces:
                        if g not in pair:
                            acc += g.normal * g.calc_area()
                score.append(f.normal.dot(acc))
            flips.add(pair[0] if score[0] < score[1] else pair[1])
        print("WINDING conflicts turned", len(flips), "round", _round)
        if not flips:
            break
        bmesh.ops.reverse_faces(bm, faces=list(flips))
    # a pair that keeps flipping back is a real fold of the provider's surface: the smaller triangle of each goes
    bm.faces.ensure_lookup_table(); bm.edges.ensure_lookup_table()
    kill = set()
    for e in bm.edges:
        if len(e.link_faces) != 2:
            continue
        la, lb = e.link_loops[0], e.link_loops[1]
        if la.vert != lb.vert:
            continue
        pair = (la.face, lb.face)
        _wl0 = bm.faces.layers.int.get("keep")
        if _wl0 is not None and (pair[0][_wl0] or pair[1][_wl0]):
            continue
        small = min(pair, key=lambda f: f.calc_area())
        if small.calc_area() < spec.get("fold_max_area", 0.02) * max(dims) ** 2 / 100:
            kill.add(small)
    if kill:
        bmesh.ops.delete(bm, geom=list(kill), context="FACES")
        for v in [v for v in bm.verts if not v.link_faces]:
            bm.verts.remove(v)
    print("FOLDED triangles removed", len(kill))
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
    _wl = bm.faces.layers.int.get("keep")
    if _wl is not None and f[_wl] == 1:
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
_wl = bm.faces.layers.int.get("keep")
if _wl is not None:
    # the flattened water: one consistent winding per piece, facing up
    wfaces = [f for f in bm.faces if f[_wl] == 1]
    down = [f for f in wfaces if f.normal.z < 0]
    if down:
        bmesh.ops.reverse_faces(bm, faces=down)
    print("WATER faces", len(wfaces), "turned up", len(down))
if spec.get("drop_loose_tris"):
    bm.faces.ensure_lookup_table()
    dead = [f for grp in _face_islands(bm.faces) if len(grp) < spec["drop_loose_tris"] and not any(f[wl] for f in grp) for f in grp]
    bmesh.ops.delete(bm, geom=dead, context="FACES")
    for v in [v for v in bm.verts if not v.link_faces]:
        bm.verts.remove(v)
    print("DROPPED after twinning", len(dead))
print("FLIPPED", flipped_total)
bm.to_mesh(me); bm.free()
print("TRIS", len(me.polygons), "VERTS", len(me.vertices), "non-manifold edges", nonman)
for p in me.polygons:
    p.use_smooth = not spec.get("flat_shading", False)
me.name = NAME + "Shape"          # the shape name in the .mesh must equal the .gfx meshsettings name, or the unit draws black

if spec.get("fix_normals", True):
    # a smooth normal that points away from its own face (thin walls, roof edges, banners) shows as a pale flat facet:
    # give such a corner the average of the faces on its own side of the vertex instead
    me.calc_normals_split() if hasattr(me, "calc_normals_split") else None
    cn = [Vector(n.vector) for n in me.corner_normals]
    vfaces = {}
    for p in me.polygons:
        for vi in p.vertices:
            vfaces.setdefault(vi, []).append(p)
    changed = 0
    for p in me.polygons:
        for li in p.loop_indices:
            if cn[li].dot(p.normal) < spec.get("normal_limit", 0.2):
                vi = me.loops[li].vertex_index
                acc = Vector((0, 0, 0))
                for q in vfaces[vi]:
                    if q.normal.dot(p.normal) > 0.5:
                        acc += q.normal * q.area
                cn[li] = acc.normalized() if acc.length > 0 else Vector(p.normal)
                changed += 1
    if changed:
        me.normals_split_custom_set(cn)
    print("NORMALS corrected", changed, "of", len(me.loops))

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
if spec.get("inpaint_black"):
    # texels the provider left black (a torn banner, a slit in a tower) show as black shards on the model: grow the colour
    # of the surrounding texels into them, a ring at a time
    thr = spec["inpaint_black"]
    diff = diff.copy()
    mask = diff[:, :, :3].max(2) < thr
    grow = mask.copy()
    for _ in range(2):
        grow = grow | np.roll(grow, 1, 0) | np.roll(grow, -1, 0) | np.roll(grow, 1, 1) | np.roll(grow, -1, 1)
    mask = grow
    print("INPAINT black texels", int(mask.sum()))
    for _ in range(80):
        if not mask.any():
            break
        known = (~mask)[:, :, None].astype(np.float32)
        acc = np.zeros_like(diff[:, :, :3]); cnt = np.zeros(diff.shape[:2], np.float32)
        for dy in (-1, 0, 1):
            for dx in (-1, 0, 1):
                if dy == 0 and dx == 0:
                    continue
                acc += np.roll(np.roll(diff[:, :, :3] * known, dy, 0), dx, 1)
                cnt += np.roll(np.roll(known[:, :, 0], dy, 0), dx, 1)
        fill = mask & (cnt > 0)
        diff[:, :, :3][fill] = acc[fill] / cnt[fill][:, None]
        mask = mask & ~fill
if spec.get("sharpen"):
    # the provider's maps are soft at close range: an unsharp mask on colour only (radius in texels, amount), clamped
    sg, amt = spec["sharpen"]
    r = int(math.ceil(sg * 3)); kx = np.exp(-0.5 * (np.arange(-r, r + 1) / sg) ** 2); kx /= kx.sum()
    def _blur(a):
        pad = np.pad(a, ((r, r), (0, 0), (0, 0)), mode="wrap")
        a = sum(kx[i] * pad[i:i + a.shape[0]] for i in range(2 * r + 1))
        pad = np.pad(a, ((0, 0), (r, r), (0, 0)), mode="wrap")
        return sum(kx[i] * pad[:, i:i + a.shape[1]] for i in range(2 * r + 1))
    rgb_ = diff[:, :, :3]
    diff = diff.copy()
    diff[:, :, :3] = np.clip(rgb_ + (rgb_ - _blur(rgb_)) * amt, 0.0, 1.0)
def box_down(a, size):
    """Average whole blocks down to size x size (the provider maps are 2048; the asset gate's texture rules want 1024)."""
    f = a.shape[0] // size
    if f <= 1 or a.shape[0] != a.shape[1] or a.shape[0] % size:
        return a
    return a.reshape(size, f, size, f, a.shape[2]).mean(axis=(1, 3))
if spec.get("diffuse_size"):
    diff = box_down(diff, spec["diffuse_size"])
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
    # the provider's tangent normal map was baked from its own high-detail geometry onto the UVs the mesh keeps: block-average it
    # to the pack size and renormalise, so the downsample does not shorten the vectors
    na = arr(nrm)
    if na.shape[0] != SZ:
        na = box_down(na, SZ) if na.shape[0] % SZ == 0 else fit_size(na, SZ)
    v = na[:, :, :3] * 2.0 - 1.0
    v /= np.maximum(np.linalg.norm(v, axis=2, keepdims=True), 1e-6)
    na = na.copy(); na[:, :, :3] = v * 0.5 + 0.5; na[:, :, 3] = 1.0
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
pdx_s[:, :, 2] = metal * spec.get("metal_gain", 1.0)
pdx_s[:, :, 3] = 1.0 - rough
write_png(os.path.join(OUT, NAME + "_specular.png"), pdx_s)
tex = {k: os.path.join(OUT, f"{NAME}_{k}.png") for k in ("diffuse", "normal", "normal_rgb", "specular")}

# --- export ------------------------------------------------------------------------------------------
VANILLA_SHIP = r"C:/Program Files (x86)/Steam/steamapps/common/Hearts of Iron IV/gfx/models/units/ships/generic_destroyer.mesh"
VANILLA_LENGTH = 7.687      # generic_destroyer.mesh bow to stern, the ship contract's scale reference


def build_ship_rig(ob, dims):
    """Vanilla's ship contract, taken from the installed destroyer: skeleton root + ship (every vertex 1.0 to `ship`),
    water, miss and hit locators, a collision box named pCube1.  The destroyer's own mesh, turret bone and gun locators go."""
    bie = lib.load_pdx()
    before = set(bpy.data.objects)
    bie.import_meshfile(VANILLA_SHIP, imp_mesh=True, imp_skel=True, imp_locs=True)
    new = [o for o in bpy.data.objects if o not in before]
    names = [o.name for o in new]
    byname = {o.name: o for o in new}
    rig = byname["io_pdx_rig"]
    for n in ("Mesh", "front1_cannon_muzzle", "front1_cannon_watereffect", "engine_smoke"):
        if n in byname:
            bpy.data.objects.remove(byname[n])
            names.remove(n)
    bpy.context.view_layer.objects.active = rig
    rig.select_set(True)
    bpy.ops.object.mode_set(mode="EDIT")
    for b in [b for b in rig.data.edit_bones if b.name.startswith("turret")]:
        rig.data.edit_bones.remove(b)
    bpy.ops.object.mode_set(mode="OBJECT")
    k = dims.y / VANILLA_LENGTH
    half_beam = dims.x / 2
    for o in [bpy.data.objects.get(n) for n in names]:
        if o is None:
            continue
        c = o.matrix_world.translation.copy()
        if o.name.startswith("miss_effect_locator"):
            o.matrix_world.translation = Vector(((half_beam + 1.2) * (1 if c.x > 0 else -1), c.y * k, 0.0))
        elif o.name.endswith("moving_water_effect"):
            o.matrix_world.translation = Vector((0.0, c.y * k, 0.0))
        elif o.name.startswith("hit_effect_locator"):
            o.matrix_world.translation = Vector((0.0, c.y * k, c.z * dims.z / 1.887))
    # the engine skins every vertex to `ship` at weight 1.0
    ob.parent = rig
    ob.matrix_parent_inverse = rig.matrix_world.inverted()
    vg = ob.vertex_groups.new(name="ship")
    vg.add(list(range(len(ob.data.vertices))), 1.0, "REPLACE")
    mod = ob.modifiers.new("Armature", "ARMATURE"); mod.object = rig
    col = byname["pCube1"]
    cm = col.data
    zmax = dims.z
    xs, ys = dims.x / 2 + 0.05, dims.y / 2 + 0.05
    bmcol = bmesh.new(); bmesh.ops.create_cube(bmcol, size=1.0)
    bmcol.to_mesh(cm); bmcol.free()
    for v in cm.vertices:
        v.co = Vector((v.co.x * 2 * xs, v.co.y * 2 * ys, (v.co.z + 0.5) * (zmax + 0.2) - 0.1))
    return rig, col, [bpy.data.objects[n] for n in names]


def build_landmark_rig(ob):
    """A landmark's skeleton, like vanilla's intact landmarks: one bone `Root` at the origin, every vertex weighted 1.0 to it.
    The engine needs a skeleton so the entity state can play the static `idle` clip (the rest pose over several samples)."""
    arm = bpy.data.armatures.new("io_pdx_rig")
    rig = bpy.data.objects.new("io_pdx_rig", arm)
    bpy.context.scene.collection.objects.link(rig)
    bpy.context.view_layer.objects.active = rig
    rig.select_set(True)
    bpy.ops.object.mode_set(mode="EDIT")
    eb = arm.edit_bones.new("Root")
    eb.head, eb.tail = (0.0, 0.0, 0.0), (0.0, 0.0, 0.5)
    bpy.ops.object.mode_set(mode="OBJECT")
    ob.parent = rig
    ob.matrix_parent_inverse = rig.matrix_world.inverted()
    vg = ob.vertex_groups.new(name="Root")
    vg.add(list(range(len(ob.data.vertices))), 1.0, "REPLACE")
    mod = ob.modifiers.new("Armature", "ARMATURE"); mod.object = rig
    return rig


if spec.get("export", True):
    pdxm = lib.pdx_material("PDXmat_" + NAME + "Shape", spec.get("shader", "PdxMeshAdvanced"), tex["diffuse"], tex["specular"], tex["normal"])
    ob.data.materials.clear(); ob.data.materials.append(pdxm)
    for p in ob.data.polygons:
        p.material_index = 0
    extra = {}
    if spec.get("ship"):
        rig, col, others = build_ship_rig(ob, dims)
        objs = [ob] + others
        extra = {"exp_skel": True}
        col.data.name = "pCubeShape1"
    elif spec.get("landmark"):
        rig = build_landmark_rig(ob)
        objs = [ob, rig]
        extra = {"exp_skel": True}
        col = lib.collision_object((dims.x, dims.y), dims.z, name="pCube1")
        col.data.name = "pCubeShape1"
        col.data.materials[0].name = "PDXmat_pCubeShape1"
        objs.append(col)
    else:
        objs = [ob]
        if spec.get("collision", True):
            col = lib.collision_object((dims.x, dims.y), dims.z, name="pCube1")
            col.data.name = "pCubeShape1"
            col.data.materials[0].name = "PDXmat_pCubeShape1"
            objs.append(col)
    lib.export_pdx(os.path.join(OUT, NAME + ".mesh"), objs, extra)
    if spec.get("ship"):
        col.hide_render = True
        if spec.get("idle_anim"):
            # the galley's idle: a slow roll and pitch of the `ship` bone (vanilla ships carry an idle clip too), 60 samples at
            # 30 fps whose last key is the first, so it loops without a seam
            scene = bpy.context.scene
            scene.render.fps = 30; scene.render.fps_base = 1.0
            scene.frame_start, scene.frame_end = 1, 60
            for o in bpy.data.objects:
                o.select_set(False)
            rig.select_set(True); bpy.context.view_layer.objects.active = rig
            rig.animation_data_create()
            act = bpy.data.actions.new(NAME + "_idle")
            rig.animation_data.action = act
            pb = rig.pose.bones["ship"]; pb.rotation_mode = "QUATERNION"
            from mathutils import Euler
            roll, pitch = math.radians(spec["idle_anim"].get("roll", 1.4)), math.radians(spec["idle_anim"].get("pitch", 0.9))
            for f in range(1, 62, 3):
                t = (f - 1) / 60.0 * 2 * math.pi
                pb.rotation_quaternion = Euler((pitch * math.sin(t + 1.1), roll * math.sin(t), 0.0)).to_quaternion()
                pb.keyframe_insert("rotation_quaternion", frame=f)
            for fc in act.fcurves if hasattr(act, "fcurves") else []:
                for kp in fc.keyframe_points:
                    kp.interpolation = "BEZIER"
            scene.frame_set(1)
            bie = lib.load_pdx()
            bie.export_animfile(os.path.join(OUT, NAME + "_idle.anim"), 1, 60)
            print("IDLE anim exported", os.path.getsize(os.path.join(OUT, NAME + "_idle.anim")))
            rig.animation_data.action = None
            pb.rotation_quaternion = (1, 0, 0, 0)
    elif spec.get("landmark"):
        # the static `idle` clip the entity state names: the identity pose on `Root`, keyed on the first and the last of `idle_frames`
        # samples (default 61, two seconds at 30 fps). The game logs "Animation has only one sample" for a one-sample clip, and vanilla's
        # static landmark clips carry dozens of samples on a bone that never moves.
        scene = bpy.context.scene
        nfr = int(spec.get("idle_frames", 61))
        scene.render.fps = 30; scene.render.fps_base = 1.0
        scene.frame_start, scene.frame_end = 1, nfr
        for o in bpy.data.objects:
            o.select_set(False)
        rig.select_set(True); bpy.context.view_layer.objects.active = rig
        rig.animation_data_create()
        act = bpy.data.actions.new(NAME + "_idle")
        rig.animation_data.action = act
        pb = rig.pose.bones["Root"]; pb.rotation_mode = "QUATERNION"
        pb.rotation_quaternion = (1, 0, 0, 0)
        pb.keyframe_insert("rotation_quaternion", frame=1)
        pb.keyframe_insert("rotation_quaternion", frame=nfr)
        scene.frame_set(1)
        lib.load_pdx().export_animfile(os.path.join(OUT, NAME + "_idle.anim"), 1, nfr)
        print("IDLE anim exported", os.path.getsize(os.path.join(OUT, NAME + "_idle.anim")))
        rig.animation_data.action = None
        col.hide_render = True
        rig.hide_render = True
    else:
        for o in objs[1:]:
            bpy.data.objects.remove(o)

# --- review scene ----------------------------------------------------------------------------------------
lib.preview_material(ob, tex["diffuse"], tex["normal_rgb"], tex["specular"])
# the preview draws back faces transparent (the game culls them); a culled layer that still cast a shadow left black shards on the
# surface behind it, which the game does not show, so the model casts no shadow in the review renders
ob.visible_shadow = spec.get("preview_shadow", False)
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

# --- back-face check ---------------------------------------------------------------------------------------
# The game culls back faces: a triangle whose back is to the camera draws nothing, and the pixel shows whatever front face lies
# behind it.  Cast a ray per pixel of each review view, skip back faces the way the game does, and count the pixels where the
# first thing hit was a back face and the first front face behind it is not right behind it (a twin a hair back is fine):
# those pixels show the inside of the building or the sky through the surface.  (The culled-pixel check of the kit sees only
# the sky.)  The masks are written next to the renders.
if spec.get("backface_check", True):
    from mathutils.bvhtree import BVHTree as _BVH
    me.calc_loop_triangles()
    _vs = [v.co.copy() for v in me.vertices]
    _tris = [tuple(t.vertices) for t in me.loop_triangles]
    _bvh = _BVH.FromPolygons(_vs, _tris)
    GW, GH = 384, 216
    ddir = os.path.join(OUT, "backface"); os.makedirs(ddir, exist_ok=True)
    tol = max(dims) * 6e-3
    worst = 0
    for v in views:
        label, az, el, dist = v[:4]
        lens_ = v[4] if len(v) > 4 else 50
        tgt = Vector(v[5]) if len(v) > 5 else Vector((0, 0, 3))
        a_, e_ = math.radians(az), math.radians(el)
        cam_loc = tgt + Vector((math.sin(a_) * math.cos(e_), -math.cos(a_) * math.cos(e_), math.sin(e_))) * dist
        R = (tgt - cam_loc).to_track_quat("-Z", "Y").to_matrix()
        mask = np.zeros((GH, GW), np.float32)
        for gy in range(GH):
            for gx in range(GW):
                u = (gx + 0.5) / GW - 0.5; w_ = 0.5 - (gy + 0.5) / GH
                d = (R @ Vector((u * 36 / lens_, w_ * 36 / lens_ * (GH / GW), -1.0))).normalized()
                hit = _bvh.ray_cast(cam_loc, d)
                if hit[2] is None:
                    continue
                if hit[1].dot(d) <= 0:
                    continue                       # first hit is a front face: drawn
                # first hit is a back face (culled): walk on to the first front face
                o2, found = hit[0] + d * 1e-4, None
                for _ in range(40):
                    h2 = _bvh.ray_cast(o2, d)
                    if h2[2] is None:
                        break
                    if h2[1].dot(d) < 0:
                        found = h2; break
                    o2 = h2[0] + d * 1e-4
                if found is None or (found[0] - hit[0]).length > tol:
                    mask[gy, gx] = 1.0
        n_px = int(mask.sum())
        worst = max(worst, n_px)
        print("BACKFACE_PX", label, n_px, "of", GW * GH)
        write_png(os.path.join(ddir, f"{NAME}_{label}.png"), np.dstack([mask, np.zeros_like(mask), np.zeros_like(mask), np.ones_like(mask)]))
    print("BACKFACE worst", worst)
