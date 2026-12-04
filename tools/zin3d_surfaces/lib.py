"""Shared Blender helpers for ZIN's landmark, ship and aircraft models.

Run inside Blender 5.1 (`blender -b --factory-startup --python script.py`).
Overview: a model script builds one bmesh with `Scene`, using named procedural
materials (`MATS`); `bake_textures` bakes diffuse, ambient occlusion, normal
and a packed specular map from those materials to images; `make_pdx_object`
swaps the procedural look for the baked PDX material; `export_pdx` writes the
`.mesh`; `render_views` writes the review renders.  Units are metres in the
source mesh (vanilla landmarks are 4 to 15 m wide; the entity scale is 0.3).
"""
import bpy, bmesh, math, os, random, sys
from mathutils import Vector, Matrix, Euler

IO_PDX_PARENT = r"C:/Users/klimp/AppData/Roaming/Blender Foundation/Blender/5.1/extensions/user_default"


# ----------------------------------------------------------------------------
# geometry
# ----------------------------------------------------------------------------
class Scene:
    """One bmesh with a material index per face."""

    def __init__(self, material_names):
        self.bm = bmesh.new()
        self.names = list(material_names)
        self.rng = random.Random(7)

    def mi(self, mat):
        return self.names.index(mat) if isinstance(mat, str) else mat

    def _paint(self, verts, mat, M=None):
        faces = {f for v in verts for f in v.link_faces}
        for f in faces:
            f.material_index = self.mi(mat)
            f.smooth = False
        return faces

    # primitives ------------------------------------------------------------
    def box(self, c, s, mat, rz=0.0, tilt=(0, 0)):
        """Box centred at c with size s=(x,y,z); rz is the yaw in radians."""
        M = Matrix.Translation(Vector(c)) @ Euler((tilt[0], tilt[1], rz)).to_matrix().to_4x4() @ Matrix.Diagonal((s[0], s[1], s[2], 1.0))
        r = bmesh.ops.create_cube(self.bm, size=1.0, matrix=M)
        return self._paint(r["verts"], mat)

    def base_box(self, c, s, mat, rz=0.0):
        """Box whose bottom face sits at z = c[2]."""
        return self.box((c[0], c[1], c[2] + s[2] / 2), s, mat, rz)

    def frustum(self, c, r1, r2, h, n, mat, rz=0.0, sx=1.0, sy=1.0, cap=True):
        """Cone frustum from z=c[2] (radius r1) to z=c[2]+h (radius r2)."""
        M = Matrix.Translation((c[0], c[1], c[2] + h / 2)) @ Matrix.Rotation(rz, 4, "Z") @ Matrix.Diagonal((sx, sy, 1.0, 1.0))
        r = bmesh.ops.create_cone(self.bm, cap_ends=cap, cap_tris=False, segments=n, radius1=r1, radius2=r2, depth=h, matrix=M, calc_uvs=False)
        return self._paint(r["verts"], mat)

    def cyl(self, c, r, h, n, mat, **k):
        return self.frustum(c, r, r, h, n, mat, **k)

    def cone(self, c, r, h, n, mat, **k):
        return self.frustum(c, r, 0.0001, h, n, mat, **k)

    def pyramid(self, c, w, d, h, mat, rz=0.0, top=0.0):
        """Four sided roof: footprint w x d at z=c[2], rising h (top>0 truncates)."""
        r1 = math.sqrt(2) / 2
        return self.frustum(c, r1, max(top, 0.0001) * r1, h, 4, mat, rz=rz + math.pi / 4, sx=w, sy=d)

    def sphere(self, c, r, mat, sx=1.0, sy=1.0, sz=1.0, seg=14, rings=9, cut_below=None):
        M = Matrix.Translation(c) @ Matrix.Diagonal((sx, sy, sz, 1.0))
        r_ = bmesh.ops.create_uvsphere(self.bm, u_segments=seg, v_segments=rings, radius=r, matrix=M, calc_uvs=False)
        faces = self._paint(r_["verts"], mat)
        if cut_below is not None:
            dead = [v for v in r_["verts"] if v.co.z < cut_below - 1e-6]
            bmesh.ops.delete(self.bm, geom=[v for v in dead if v.is_valid], context="VERTS")
        return faces

    def dome(self, c, r, mat, sz=1.0, seg=16, rings=8):
        """Half sphere sitting on z=c[2]."""
        M = Matrix.Translation(c) @ Matrix.Diagonal((1, 1, sz, 1.0))
        r_ = bmesh.ops.create_uvsphere(self.bm, u_segments=seg, v_segments=rings * 2, radius=r, matrix=M, calc_uvs=False)
        dead = [v for v in r_["verts"] if v.co.z < c[2] - 1e-5]
        bmesh.ops.delete(self.bm, geom=dead, context="VERTS")
        # cap the open ring
        edges = [e for e in self.bm.edges if e.is_boundary and abs(e.verts[0].co.z - c[2]) < 1e-4 and abs(e.verts[1].co.z - c[2]) < 1e-4]
        if edges:
            res = bmesh.ops.edgeloop_fill(self.bm, edges=edges)
            for f in res.get("faces", []):
                f.material_index = self.mi(mat)
        for f in self.bm.faces:
            pass
        verts = [v for v in r_["verts"] if v.is_valid]
        return self._paint(verts, mat)

    def rock(self, c, r, mat, squash=(1.0, 1.0, 0.8), jitter=0.16, rot=None):
        """Faceted boulder: icosphere with random vertex jitter, squash and random yaw/tilt."""
        rng = self.rng
        R = Euler(rot if rot is not None else (rng.uniform(-0.35, 0.35), rng.uniform(-0.35, 0.35), rng.uniform(0, 6.28))).to_matrix().to_4x4()
        M = Matrix.Translation(c) @ R @ Matrix.Diagonal((squash[0] * r, squash[1] * r, squash[2] * r, 1.0))
        res = bmesh.ops.create_icosphere(self.bm, subdivisions=1, radius=1.0, matrix=M)
        for v in res["verts"]:
            d = (v.co - Vector(c))
            v.co = Vector(c) + d * (1.0 + rng.uniform(-jitter, jitter))
        return self._paint(res["verts"], mat)

    def prism(self, pts, z0, z1, mat):
        """Extrude a 2D polygon (counter clockwise list of (x, y)) from z0 to z1."""
        vs = [self.bm.verts.new((x, y, z0)) for x, y in pts]
        f = self.bm.faces.new(vs)
        if f.normal.z > 0:
            f.normal_flip()
        ext = bmesh.ops.extrude_face_region(self.bm, geom=[f])
        newv = [e for e in ext["geom"] if isinstance(e, bmesh.types.BMVert)]
        for v in newv:
            v.co.z = z1
        bmesh.ops.recalc_face_normals(self.bm, faces=list({ff for v in vs + newv for ff in v.link_faces}))
        return self._paint(vs + newv, mat)

    def gable(self, c, w, d, h, mat, rz=0.0, ridge_along="y", ov=0.0):
        """Gable roof: footprint w (x) by d (y) at z=c[2], ridge along y or x."""
        hw, hd = w / 2 + ov, d / 2 + ov
        if ridge_along == "y":
            P = [(-hw, -hd, 0), (hw, -hd, 0), (hw, hd, 0), (-hw, hd, 0), (0, -hd, h), (0, hd, h)]
            F = [(0, 3, 2, 1), (0, 1, 4), (3, 5, 2), (1, 2, 5, 4), (0, 4, 5, 3)]
        else:
            P = [(-hw, -hd, 0), (hw, -hd, 0), (hw, hd, 0), (-hw, hd, 0), (-hw, 0, h), (hw, 0, h)]
            F = [(0, 3, 2, 1), (0, 1, 5, 4), (3, 4, 5, 2), (0, 4, 3), (1, 2, 5)]
        R = Matrix.Rotation(rz, 3, "Z")
        vs = [self.bm.verts.new(R @ Vector(p) + Vector(c)) for p in P]
        faces = []
        for fi in F:
            try:
                faces.append(self.bm.faces.new([vs[i] for i in fi]))
            except ValueError:
                pass
        bmesh.ops.recalc_face_normals(self.bm, faces=faces)
        return self._paint(vs, mat)

    def wedge_poly(self, P, F, mat):
        vs = [self.bm.verts.new(p) for p in P]
        faces = [self.bm.faces.new([vs[i] for i in fi]) for fi in F]
        bmesh.ops.recalc_face_normals(self.bm, faces=faces)
        return self._paint(vs, mat)

    def loft(self, rings, mat, closed_top=True, closed_bottom=True):
        """rings: list of lists of 3D points (same length); connect rings with quads."""
        n = len(rings[0])
        rv = [[self.bm.verts.new(p) for p in ring] for ring in rings]
        faces = []
        for a, b in zip(rv[:-1], rv[1:]):
            for i in range(n):
                j = (i + 1) % n
                faces.append(self.bm.faces.new([a[i], a[j], b[j], b[i]]))
        if closed_bottom:
            faces.append(self.bm.faces.new(rv[0][::-1]))
        if closed_top:
            faces.append(self.bm.faces.new(rv[-1]))
        bmesh.ops.recalc_face_normals(self.bm, faces=faces)
        return self._paint([v for r in rv for v in r], mat)

    def tube(self, pts, radii, mat, n=6, rolls=None):
        """Tapered tube along a polyline pts with radius per point."""
        rings = []
        pts = [Vector(p) for p in pts]
        for i, p in enumerate(pts):
            if i == 0:
                t = pts[1] - pts[0]
            elif i == len(pts) - 1:
                t = pts[-1] - pts[-2]
            else:
                t = pts[i + 1] - pts[i - 1]
            t.normalize()
            ref = Vector((0, 0, 1)) if abs(t.z) < 0.9 else Vector((1, 0, 0))
            u = t.cross(ref).normalized()
            v = t.cross(u).normalized()
            r = radii[i] if isinstance(radii[i], (tuple, list)) else (radii[i], radii[i])
            rings.append([p + u * math.cos(2 * math.pi * k / n) * r[0] + v * math.sin(2 * math.pi * k / n) * r[1] for k in range(n)])
        return self.loft(rings, mat)

    # finishing ---------------------------------------------------------------
    def to_object(self, name, collection=None):
        bmesh.ops.remove_doubles(self.bm, verts=self.bm.verts, dist=1e-5)
        bmesh.ops.recalc_face_normals(self.bm, faces=self.bm.faces)
        bmesh.ops.triangulate(self.bm, faces=self.bm.faces[:], quad_method="BEAUTY", ngon_method="BEAUTY")
        me = bpy.data.meshes.new(name)
        self.bm.to_mesh(me)
        ob = bpy.data.objects.new(name, me)
        (collection or bpy.context.scene.collection).objects.link(ob)
        for nm in self.names:
            me.materials.append(bpy.data.materials[nm])
        for p in me.polygons:
            p.use_smooth = False
        return ob


# ----------------------------------------------------------------------------
# procedural materials
# ----------------------------------------------------------------------------
class MatDef:
    def __init__(self, name, spec=0.25, metal=0.0, gloss=0.25, snow=0.0, snow_color=(0.86, 0.9, 0.97, 1.0)):
        self.name, self.spec, self.metal, self.gloss, self.snow = name, spec, metal, gloss, snow
        self.snow_color = snow_color
        self.color_out = None   # socket giving the colour
        self.height_out = None  # socket giving bump height


def _n(nodes, typ, **k):
    nd = nodes.new(typ)
    for a, b in k.items():
        setattr(nd, a, b)
    return nd


def _ramp(nodes, links, fac, stops):
    cr = nodes.new("ShaderNodeValToRGB")
    cr.color_ramp.elements[0].position = stops[0][0]
    cr.color_ramp.elements[0].color = stops[0][1]
    cr.color_ramp.elements[1].position = stops[-1][0]
    cr.color_ramp.elements[1].color = stops[-1][1]
    for pos, col in stops[1:-1]:
        e = cr.color_ramp.elements.new(pos)
        e.color = col
    links.new(fac, cr.inputs["Fac"])
    return cr.outputs["Color"]


def new_material(md, builder, snow_color=(0.86, 0.9, 0.97, 1.0)):
    """builder(nodes, links, coord) -> (colour_socket, height_socket).  Snow overlay by upward normal."""
    mat = bpy.data.materials.new(md.name)
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()
    nodes, links = nt.nodes, nt.links
    tc = nodes.new("ShaderNodeTexCoord")
    col, hgt = builder(nodes, links, tc.outputs["Object"])
    if md.snow > 0:
        geo = nodes.new("ShaderNodeNewGeometry")
        sep = nodes.new("ShaderNodeSeparateXYZ")
        links.new(geo.outputs["Normal"], sep.inputs["Vector"])
        nz = nodes.new("ShaderNodeTexNoise")
        nz.inputs["Scale"].default_value = 6.0
        links.new(tc.outputs["Object"], nz.inputs["Vector"])
        add = nodes.new("ShaderNodeMath"); add.operation = "ADD"
        mul = nodes.new("ShaderNodeMath"); mul.operation = "MULTIPLY"; mul.inputs[1].default_value = 0.35
        links.new(nz.outputs["Fac"], mul.inputs[0])
        links.new(sep.outputs["Z"], add.inputs[0]); links.new(mul.outputs[0], add.inputs[1])
        sub = nodes.new("ShaderNodeMath"); sub.operation = "SUBTRACT"; sub.inputs[1].default_value = 0.18
        links.new(add.outputs[0], sub.inputs[0])
        sm = nodes.new("ShaderNodeMapRange")
        sm.inputs["From Min"].default_value = 0.35 + (1 - md.snow) * 0.3
        sm.inputs["From Max"].default_value = 0.58 + (1 - md.snow) * 0.3
        links.new(sub.outputs[0], sm.inputs["Value"])
        mix = nodes.new("ShaderNodeMix"); mix.data_type = "RGBA"
        links.new(sm.outputs["Result"], mix.inputs["Factor"])
        links.new(col, mix.inputs["A"])
        mix.inputs["B"].default_value = md.snow_color
        col = mix.outputs["Result"]
        # snow flattens the height
        flat = nodes.new("ShaderNodeMix"); flat.data_type = "FLOAT"
        links.new(sm.outputs["Result"], flat.inputs["Factor"])
        links.new(hgt, flat.inputs["A"]); flat.inputs["B"].default_value = 0.5
        hgt = flat.outputs["Result"]
    md.color_out, md.height_out = col, hgt
    md.material = mat
    mat["zin_spec"] = (md.spec, md.metal, md.gloss)
    return mat


def surface_out(mat, md, mode):
    """Rewire the material output for a bake pass (colour/spec as emission, normal via principled+bump)."""
    nt = mat.node_tree
    nodes, links = nt.nodes, nt.links
    for n in [n for n in nodes if n.name.startswith("bk_")]:
        nodes.remove(n)
    out = next((n for n in nodes if n.type == "OUTPUT_MATERIAL"), None) or nodes.new("ShaderNodeOutputMaterial")
    out.name = "bk_out"
    if mode == "color":
        em = nodes.new("ShaderNodeEmission"); em.name = "bk_em"
        links.new(md.color_out, em.inputs["Color"])
        links.new(em.outputs[0], out.inputs["Surface"])
    elif mode == "spec":
        em = nodes.new("ShaderNodeEmission"); em.name = "bk_em"
        em.inputs["Color"].default_value = (0.0, md.spec, md.metal, 1.0)
        # store gloss in a separate pass: encode (spec, metal, gloss) as RGB
        em.inputs["Color"].default_value = (md.spec, md.metal, md.gloss, 1.0)
        links.new(em.outputs[0], out.inputs["Surface"])
    elif mode in ("normal", "ao"):
        bs = nodes.new("ShaderNodeBsdfPrincipled"); bs.name = "bk_bsdf"
        bump = nodes.new("ShaderNodeBump"); bump.name = "bk_bump"
        bump.inputs["Strength"].default_value = 0.9
        bump.inputs["Distance"].default_value = 0.1
        links.new(md.height_out, bump.inputs["Height"])
        links.new(bump.outputs["Normal"], bs.inputs["Normal"])
        links.new(bs.outputs[0], out.inputs["Surface"])


def make_materials(defs):
    """defs: list of (MatDef, builder). Returns dict name->MatDef."""
    d = {}
    for md, b in defs:
        new_material(md, b)
        d[md.name] = md
    return d


# colour helpers for builders -------------------------------------------------
def brick(nodes, links, coord, scale, c1, c2, mortar, bw=0.5, rh=0.25, msize=0.03, noise=6.0, hv=0.25, seed=0, offset=0.5):
    """Brick/stone-block pattern. Returns (colour, height)."""
    b = nodes.new("ShaderNodeTexBrick")
    b.offset = offset; b.offset_frequency = 2
    b.squash = 1.0
    b.inputs["Scale"].default_value = scale
    b.inputs["Color1"].default_value = c1
    b.inputs["Color2"].default_value = c2
    b.inputs["Mortar"].default_value = mortar
    b.inputs["Mortar Size"].default_value = msize
    b.inputs["Mortar Smooth"].default_value = 0.1
    b.inputs["Bias"].default_value = 0.0
    b.inputs["Brick Width"].default_value = bw
    b.inputs["Row Height"].default_value = rh
    mp = nodes.new("ShaderNodeMapping")
    mp.inputs["Location"].default_value = (seed * 3.7, seed * 1.9, seed * 0.7)
    links.new(coord, mp.inputs["Vector"])
    links.new(mp.outputs[0], b.inputs["Vector"])
    nz = nodes.new("ShaderNodeTexNoise")
    nz.inputs["Scale"].default_value = noise
    nz.inputs["Detail"].default_value = 6.0
    links.new(mp.outputs[0], nz.inputs["Vector"])
    mix = nodes.new("ShaderNodeMix"); mix.data_type = "RGBA"; mix.blend_type = "MULTIPLY"
    mix.inputs["Factor"].default_value = 0.55
    links.new(b.outputs["Color"], mix.inputs["A"])
    ramp = _ramp(nodes, links, nz.outputs["Fac"], [(0.35, (0.62, 0.62, 0.62, 1)), (0.65, (1.12, 1.12, 1.12, 1))])
    links.new(ramp, mix.inputs["B"])
    # height: bricks high, mortar low, plus noise
    h = nodes.new("ShaderNodeMath"); h.operation = "MULTIPLY_ADD"
    links.new(b.outputs["Fac"], h.inputs[0]); h.inputs[1].default_value = 1.0 - hv; h.inputs[2].default_value = 0.0
    h2 = nodes.new("ShaderNodeMath"); h2.operation = "ADD"
    n2 = nodes.new("ShaderNodeMath"); n2.operation = "MULTIPLY"; n2.inputs[1].default_value = hv
    links.new(nz.outputs["Fac"], n2.inputs[0])
    links.new(h.outputs[0], h2.inputs[0]); links.new(n2.outputs[0], h2.inputs[1])
    return mix.outputs["Result"], h2.outputs[0]


def triplanar(nodes, links, coord, make):
    """Apply a 2D pattern builder make(nodes, links, coord2) -> (col, height) on three axes, chosen by the dominant normal."""
    sep = nodes.new("ShaderNodeSeparateXYZ")
    links.new(coord, sep.inputs["Vector"])
    geo = nodes.new("ShaderNodeNewGeometry")
    sn = nodes.new("ShaderNodeSeparateXYZ")
    links.new(geo.outputs["Normal"], sn.inputs["Vector"])
    ab = []
    for k in "XYZ":
        m = nodes.new("ShaderNodeMath"); m.operation = "ABSOLUTE"
        links.new(sn.outputs[k], m.inputs[0]); ab.append(m)
    def cmp(a, b, op):
        m = nodes.new("ShaderNodeMath"); m.operation = op
        links.new(a.outputs[0], m.inputs[0]); links.new(b.outputs[0], m.inputs[1]); return m
    def mul(a, b):
        m = nodes.new("ShaderNodeMath"); m.operation = "MULTIPLY"
        links.new(a.outputs[0], m.inputs[0]); links.new(b.outputs[0], m.inputs[1]); return m
    isx = mul(cmp(ab[0], ab[1], "GREATER_THAN"), cmp(ab[0], ab[2], "GREATER_THAN"))
    isy = mul(cmp(ab[1], ab[0], "GREATER_THAN"), cmp(ab[1], ab[2], "GREATER_THAN"))
    res = []
    for pair in (("Y", "Z"), ("X", "Z"), ("X", "Y")):
        cb = nodes.new("ShaderNodeCombineXYZ")
        links.new(sep.outputs[pair[0]], cb.inputs["X"]); links.new(sep.outputs[pair[1]], cb.inputs["Y"])
        res.append(make(nodes, links, cb.outputs[0]))
    cz = res[2]
    mc1 = nodes.new("ShaderNodeMix"); mc1.data_type = "RGBA"
    links.new(isy.outputs[0], mc1.inputs["Factor"]); links.new(cz[0], mc1.inputs["A"]); links.new(res[1][0], mc1.inputs["B"])
    mc2 = nodes.new("ShaderNodeMix"); mc2.data_type = "RGBA"
    links.new(isx.outputs[0], mc2.inputs["Factor"]); links.new(mc1.outputs["Result"], mc2.inputs["A"]); links.new(res[0][0], mc2.inputs["B"])
    mh1 = nodes.new("ShaderNodeMix"); mh1.data_type = "FLOAT"
    links.new(isy.outputs[0], mh1.inputs["Factor"]); links.new(cz[1], mh1.inputs["A"]); links.new(res[1][1], mh1.inputs["B"])
    mh2 = nodes.new("ShaderNodeMix"); mh2.data_type = "FLOAT"
    links.new(isx.outputs[0], mh2.inputs["Factor"]); links.new(mh1.outputs["Result"], mh2.inputs["A"]); links.new(res[0][1], mh2.inputs["B"])
    return mc2.outputs["Result"], mh2.outputs["Result"]


def streaked(nodes, links, coord, c1, c2, scale=2.0, stretch=(1, 1, 1), detail=8.0, hv=0.15, seed=0):
    mp = nodes.new("ShaderNodeMapping")
    mp.inputs["Scale"].default_value = stretch
    mp.inputs["Location"].default_value = (seed * 2.1, seed * 5.3, seed * 1.1)
    links.new(coord, mp.inputs["Vector"])
    nz = nodes.new("ShaderNodeTexNoise")
    nz.inputs["Scale"].default_value = scale
    nz.inputs["Detail"].default_value = detail
    links.new(mp.outputs[0], nz.inputs["Vector"])
    col = _ramp(nodes, links, nz.outputs["Fac"], [(0.3, c1), (0.7, c2)])
    mulh = nodes.new("ShaderNodeMath"); mulh.operation = "MULTIPLY"; mulh.inputs[1].default_value = hv
    links.new(nz.outputs["Fac"], mulh.inputs[0])
    return col, mulh.outputs[0]


def planks(nodes, links, coord, c1, c2, scale=6.0, hv=0.2):
    """Vertical-ish wood boards: bricks narrow in x, tall in z."""
    return brick(nodes, links, coord, scale, c1, c2, (0.03, 0.02, 0.015, 1), bw=0.3, rh=1.0, msize=0.025, noise=4.0, hv=hv, offset=0.0)


# ----------------------------------------------------------------------------
# bake
# ----------------------------------------------------------------------------
def _set_cycles(scene, samples=24):
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = samples
    scene.cycles.use_denoising = False
    scene.cycles.bake_type = "EMIT"
    scene.view_settings.view_transform = "Standard"
    scene.view_settings.look = "None"


def uv_unwrap(ob, margin=0.004, angle=66.0):
    bpy.context.view_layer.objects.active = ob
    for o in bpy.context.selected_objects:
        o.select_set(False)
    ob.select_set(True)
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.uv.smart_project(angle_limit=math.radians(angle), island_margin=margin, area_weight=0.0, correct_aspect=True, scale_to_bounds=False)
    bpy.ops.uv.select_all(action="SELECT")
    bpy.ops.uv.pack_islands(rotate=True, margin=margin)
    bpy.ops.object.mode_set(mode="OBJECT")


def _bake_image(ob, mats, mode, size, name, colorspace, bake_type, samples=24, margin=6):
    img = bpy.data.images.new(name, size, size, alpha=False, float_buffer=False)
    img.colorspace_settings.name = colorspace
    for md in mats.values():
        mat = md.material
        surface_out(mat, md, mode)
        nt = mat.node_tree
        tn = nt.nodes.new("ShaderNodeTexImage"); tn.name = "bk_img"; tn.image = img
        nt.nodes.active = tn
        tn.select = True
    scene = bpy.context.scene
    _set_cycles(scene, samples)
    scene.cycles.bake_type = bake_type
    bpy.context.view_layer.objects.active = ob
    ob.select_set(True)
    kw = dict(type=bake_type, margin=margin, margin_type="EXTEND", use_clear=True)
    if bake_type == "NORMAL":
        kw["normal_space"] = "TANGENT"
    if bake_type == "AO":
        pass
    bpy.ops.object.bake(**kw)
    for md in mats.values():
        nt = md.material.node_tree
        for n in [n for n in nt.nodes if n.name == "bk_img"]:
            nt.nodes.remove(n)
    return img


def write_png(path, rgba):
    """rgba: float array (h, w, 4) in Blender row order (bottom first); stored with no colour transform."""
    import numpy as np
    h, w = rgba.shape[:2]
    img = bpy.data.images.new(os.path.basename(path), w, h, alpha=True)
    img.colorspace_settings.name = "Non-Color"
    img.alpha_mode = "CHANNEL_PACKED"
    img.pixels.foreach_set(np.clip(rgba, 0, 1).astype(np.float32).ravel())
    img.filepath_raw = path
    img.file_format = "PNG"
    img.save()
    bpy.data.images.remove(img)


def bake_textures(ob, mats, outdir, stem, diffuse_size=2048, aux_size=1024, ao_samples=48, ao_strength=0.45):
    """Bake colour, AO, normal, spec; combine with numpy; write PNGs. Returns dict of paths.

    diffuse: colour x ambient occlusion.  normal: PDX layout (R=0, G=nx, B=0, A=ny) plus an RGB copy for previews.
    specular: PDX layout (R=0, G=specular strength, B=metal, A=glossiness).
    """
    import numpy as np
    os.makedirs(outdir, exist_ok=True)
    paths = {}

    def arr(img):
        return np.array(img.pixels[:], dtype=np.float32).reshape(img.size[1], img.size[0], 4)

    col = _bake_image(ob, mats, "color", diffuse_size, stem + "_col", "sRGB", "EMIT")
    ca = arr(col)
    ao = _bake_image(ob, mats, "ao", diffuse_size, stem + "_ao", "Non-Color", "AO", samples=ao_samples)
    aa = arr(ao)[:, :, :1]
    nm = _bake_image(ob, mats, "normal", aux_size, stem + "_nrm", "Non-Color", "NORMAL", samples=8)
    na = arr(nm)
    sp = _bake_image(ob, mats, "spec", aux_size, stem + "_spec", "Non-Color", "EMIT", samples=4)
    sa = arr(sp)

    ao_mix = 1.0 - ao_strength * (1.0 - aa)
    d = np.ones_like(ca)
    d[:, :, :3] = ca[:, :, :3] * ao_mix
    paths["diffuse"] = os.path.join(outdir, stem + "_diffuse.png")
    write_png(paths["diffuse"], d)

    n_rgb = np.ones_like(na); n_rgb[:, :, :3] = na[:, :, :3]
    paths["normal_rgb"] = os.path.join(outdir, stem + "_normal_rgb.png")
    write_png(paths["normal_rgb"], n_rgb)
    pdx_n = np.zeros_like(na)
    pdx_n[:, :, 1] = na[:, :, 0]
    pdx_n[:, :, 3] = na[:, :, 1]
    paths["normal"] = os.path.join(outdir, stem + "_normal.png")
    write_png(paths["normal"], pdx_n)

    pdx_s = np.zeros_like(sa)
    pdx_s[:, :, 1] = sa[:, :, 0]
    pdx_s[:, :, 2] = sa[:, :, 1]
    pdx_s[:, :, 3] = sa[:, :, 2]
    paths["specular"] = os.path.join(outdir, stem + "_specular.png")
    write_png(paths["specular"], pdx_s)
    for img in (col, ao, nm, sp):
        bpy.data.images.remove(img)
    return paths


# ----------------------------------------------------------------------------
# PDX material, collision, export
# ----------------------------------------------------------------------------
def pdx_material(name, shader, diff_path, spec_path, norm_path):
    mat = bpy.data.materials.new(name)
    mat["shader"] = shader
    mat.use_nodes = True
    nt = mat.node_tree
    nodes, links = nt.nodes, nt.links
    nodes.clear()
    out = nodes.new("ShaderNodeOutputMaterial")
    bs = nodes.new("ShaderNodeBsdfPrincipled")
    links.new(bs.outputs[0], out.inputs["Surface"])
    for slot, path, cs in (("Base Color", diff_path, "sRGB"), ("Roughness", spec_path, "Non-Color"), ("Normal", norm_path, "Non-Color")):
        im = bpy.data.images.load(path, check_existing=False)
        im.colorspace_settings.name = cs
        tn = nodes.new("ShaderNodeTexImage")
        tn.image = im
        if slot == "Normal":
            nmn = nodes.new("ShaderNodeNormalMap")
            links.new(tn.outputs["Color"], nmn.inputs["Color"])
            links.new(nmn.outputs["Normal"], bs.inputs["Normal"])
        else:
            links.new(tn.outputs["Color"], bs.inputs[slot])
    return mat


def collision_object(size_xy, height, name="collision"):
    me = bpy.data.meshes.new(name)
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0, matrix=Matrix.Translation((0, 0, height / 2)) @ Matrix.Diagonal((size_xy[0], size_xy[1], height, 1)))
    bm.to_mesh(me)
    bm.free()
    ob = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(ob)
    mat = bpy.data.materials.new("PDXmat_collisionShape")
    mat["shader"] = "Collision"
    mat.use_nodes = True
    me.materials.append(mat)
    return ob


def load_pdx():
    if IO_PDX_PARENT not in sys.path:
        sys.path.insert(0, IO_PDX_PARENT)
    import io_pdx_mesh
    try:
        io_pdx_mesh.register()
    except Exception:
        pass
    from io_pdx_mesh.pdx_blender import blender_import_export as bie
    return bie


def export_pdx(path, objects, extra_args=None):
    bie = load_pdx()
    for o in bpy.data.objects:
        o.select_set(False)
    for o in objects:
        o.select_set(True)
    bpy.context.view_layer.update()
    kw = dict(exp_mesh=True, exp_skel=False, exp_locs=True, exp_selected=True, as_blendshape=False,
              debug_mode=False, split_verts=False, sort_verts="+", plain_txt=False)
    if extra_args:
        kw.update(extra_args)
    bie.export_meshfile(path, **kw)


# ----------------------------------------------------------------------------
# review renders
# ----------------------------------------------------------------------------
def preview_material(ob, diffuse, normal_rgb, specular_png):
    mat = bpy.data.materials.new("preview")
    mat.use_nodes = True
    nt = mat.node_tree
    nodes, links = nt.nodes, nt.links
    nodes.clear()
    out = nodes.new("ShaderNodeOutputMaterial")
    bs = nodes.new("ShaderNodeBsdfPrincipled")
    # back faces are culled in the game, so the preview makes them transparent too
    geo = nodes.new("ShaderNodeNewGeometry")
    tr = nodes.new("ShaderNodeBsdfTransparent")
    mixs = nodes.new("ShaderNodeMixShader")
    links.new(geo.outputs["Backfacing"], mixs.inputs[0])
    links.new(bs.outputs[0], mixs.inputs[1]); links.new(tr.outputs[0], mixs.inputs[2])
    links.new(mixs.outputs[0], out.inputs["Surface"])
    d = nodes.new("ShaderNodeTexImage"); d.image = bpy.data.images.load(diffuse); d.interpolation = "Closest" if False else "Linear"
    links.new(d.outputs["Color"], bs.inputs["Base Color"])
    n = nodes.new("ShaderNodeTexImage"); n.image = bpy.data.images.load(normal_rgb); n.image.colorspace_settings.name = "Non-Color"
    nm = nodes.new("ShaderNodeNormalMap"); nm.inputs["Strength"].default_value = 0.8
    links.new(n.outputs["Color"], nm.inputs["Color"]); links.new(nm.outputs["Normal"], bs.inputs["Normal"])
    s = nodes.new("ShaderNodeTexImage"); s.image = bpy.data.images.load(specular_png); s.image.colorspace_settings.name = "Non-Color"
    sep = nodes.new("ShaderNodeSeparateColor"); links.new(s.outputs["Color"], sep.inputs["Color"])
    inv = nodes.new("ShaderNodeMath"); inv.operation = "SUBTRACT"; inv.inputs[0].default_value = 1.0
    # alpha channel carries gloss; PNG loaded with alpha -> use Alpha output
    links.new(s.outputs["Alpha"], inv.inputs[1])
    links.new(inv.outputs[0], bs.inputs["Roughness"])
    links.new(sep.outputs["Blue"], bs.inputs["Metallic"])
    ob.data.materials.clear()
    ob.data.materials.append(mat)
    for p in ob.data.polygons:
        p.material_index = 0
    return mat


def setup_world(sky=(0.55, 0.65, 0.8), strength=1.0):
    w = bpy.data.worlds.new("w")
    w.use_nodes = True
    bg = w.node_tree.nodes["Background"]
    bg.inputs["Color"].default_value = (*sky, 1)
    bg.inputs["Strength"].default_value = strength
    bpy.context.scene.world = w


def add_sun(rot=(math.radians(50), 0, math.radians(35)), energy=4.0, color=(1, 0.95, 0.88)):
    sun = bpy.data.lights.new("sun", "SUN")
    sun.energy = energy
    sun.color = color
    sun.angle = math.radians(4)
    o = bpy.data.objects.new("sun", sun)
    o.rotation_euler = rot
    bpy.context.scene.collection.objects.link(o)
    return o


def add_ground(radius, color, name="ground"):
    bm = bmesh.new()
    bmesh.ops.create_circle(bm, cap_ends=True, radius=radius, segments=64)
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me); bm.free()
    ob = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(ob)
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    mat.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (*color, 1)
    mat.node_tree.nodes["Principled BSDF"].inputs["Roughness"].default_value = 0.9
    me.materials.append(mat)
    return ob


def render_views(views, out_dir, stem, size=(1920, 1080), samples=48, engine="CYCLES", target=(0, 0, 3), lens=50, standard=False):
    """views: list of (label, azimuth_deg, elevation_deg, distance[, lens, target])."""
    scene = bpy.context.scene
    cam = bpy.data.cameras.new("cam")
    co = bpy.data.objects.new("cam", cam)
    scene.collection.objects.link(co)
    scene.camera = co
    scene.render.resolution_x, scene.render.resolution_y = size
    scene.render.image_settings.file_format = "PNG"
    if standard:      # flat colour, for pixel counts
        scene.view_settings.view_transform = "Standard"
        scene.view_settings.look = "None"
    else:
        scene.view_settings.view_transform = "AgX"
        scene.view_settings.look = "AgX - Medium High Contrast"
    if engine == "CYCLES":
        scene.render.engine = "CYCLES"
        scene.cycles.device = "CPU"
        scene.cycles.samples = samples
        scene.cycles.use_denoising = True
    else:
        scene.render.engine = "BLENDER_EEVEE"
    os.makedirs(out_dir, exist_ok=True)
    outs = []
    for v in views:
        label, az, el, dist = v[:4]
        cam.lens = v[4] if len(v) > 4 else lens
        tgt = Vector(v[5]) if len(v) > 5 else Vector(target)
        a, e = math.radians(az), math.radians(el)
        co.location = tgt + Vector((math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e))) * dist
        d = tgt - co.location
        co.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()
        p = os.path.join(out_dir, f"{stem}_{label}.png")
        scene.render.filepath = p
        bpy.ops.render.render(write_still=True)
        outs.append(p)
    return outs


# ----------------------------------------------------------------------------
# one-call finishing for a static landmark
# ----------------------------------------------------------------------------
def finish_landmark(S, MATS, name, out, fast, views, shader="PdxMeshAdvancedSnow", ground=(0.42, 0.46, 0.54),
                    sky=(0.42, 0.52, 0.68), sun_rot=(52, 0, -38), sun_energy=3.2, ground_radius=40, collision_pad=0.0,
                    extra_ground=None):
    """Object, UVs, bake, PDX material + collision, export `<out>/<name>.mesh`, preview renders and a .blend."""
    ob = S.to_object(name)
    bpy.context.view_layer.objects.active = ob
    bb = [ob.matrix_world @ Vector(c) for c in ob.bound_box]
    xs = [b.x for b in bb]; ys = [b.y for b in bb]; zs = [b.z for b in bb]
    dims = (max(xs) - min(xs), max(ys) - min(ys), max(zs) - min(zs))
    print("DIMS", [round(d, 2) for d in dims], "tris", len(ob.data.polygons), "verts", len(ob.data.vertices))
    uv_unwrap(ob)
    tex = bake_textures(ob, MATS, out, name, diffuse_size=1024 if fast else 2048, aux_size=512 if fast else 1024,
                        ao_samples=16 if fast else 48)
    pdxm = pdx_material("PDXmat_" + name + "Shape", shader, tex["diffuse"], tex["specular"], tex["normal"])
    saved_mats = list(ob.data.materials); saved_idx = [p.material_index for p in ob.data.polygons]
    ob.data.materials.clear(); ob.data.materials.append(pdxm)
    for p in ob.data.polygons:
        p.material_index = 0
    col_ob = collision_object((dims[0] + collision_pad, dims[1] + collision_pad), dims[2])
    export_pdx(os.path.join(out, name + ".mesh"), [ob, col_ob])
    bpy.data.objects.remove(col_ob)
    ob.data.materials.clear()
    for m in saved_mats:
        ob.data.materials.append(m)
    for p, i in zip(ob.data.polygons, saved_idx):
        p.material_index = i
    preview_material(ob, tex["diffuse"], tex["normal_rgb"], tex["specular"])
    setup_world(sky, 3.2)
    add_sun(rot=tuple(math.radians(a) for a in sun_rot), energy=sun_energy)
    add_ground(ground_radius, ground)
    if extra_ground:
        extra_ground()
    render_views(views, os.path.join(out, "renders"), name, size=(1280, 720) if fast else (1920, 1080), samples=16 if fast else 48)
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(out, name + ".blend"))
    return ob, tex, dims
