"""Stage the ZIN landmark models (Meshy models repacked by glb_to_pdx.py) as a folder of mod files outside the mod.

Usage: ZIN_STAGE_ROOT=<folder outside the mod> [ZIN_MAP_ROOT=<written map, default the mod>] python install_landmarks.py <build_dir> [build folder ...]
       (build_dir holds <build folder>/<name>.mesh and the baked PNGs)
Writes under ZIN_STAGE_ROOT, never into the mod: gfx/models/buildings/zin_landmarks/<id>/*, gfx/entities/zin_landmarks.{gfx,asset},
common/buildings/02_zin_landmarks.txt (with its own spawn point, placed by automatic nudging),
common/on_actions/zin_landmarks.txt (raises the buildings once when a new game starts),
localisation/english/zin_landmarks_l_english.yml (UTF-8 with BOM) and the optional map/buildings.txt rows
in docs/plans/zin-3d-surfaces/buildings_rows.txt.  The mod's generated map and state files are only read.
The files go into the mod only when the ZIN lead allows it (its content build owns gfx/ and the manifests).
Overview of the designs: docs/plans/zin-3d-surfaces/PLAN.md.
"""
import json, os, re, shutil, sys

MOD_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
ROOT = os.path.abspath(os.environ["ZIN_STAGE_ROOT"])
assert os.path.normcase(ROOT) != os.path.normcase(MOD_ROOT), "ZIN_STAGE_ROOT must be outside the mod"
sys.path.insert(0, os.path.dirname(__file__))
import dds

# id, build folder, site name (the map names the state), entity scale (about 4.4 m footprint), shader, player-facing name and description
LANDMARKS = [
    dict(id="zin_landmark_castle_yeldenne", src="castle_v14", site="Castle of Yeldenne", scale=0.29, shader="PdxMeshAdvancedSnow",
         name="Castle of Yeldenne",
         desc="The silent castle above Mp'E. Horos, the armoured Great Spirit, keeps his throne hall here with the green crystal Glo in his breast, and a green light burns in the lantern at the crown of the keep."),
    dict(id="zin_landmark_parim_palace", src="palace_v18", site="Parim", scale=0.27, shader="PdxMeshAdvanced",
         name="Golden Court of Parim",
         desc="The royal palace on the bluff above the Great Lake: the long gilded hall of the Golden Court, finished in 4A 1733, and behind it the round House of the First Light with its golden dome and lamp."),
]
MAP_ROOT = os.path.abspath(os.environ.get("ZIN_MAP_ROOT", MOD_ROOT))      # the written map the sites are read from
MODEL_DIR = "gfx/models/buildings/zin_landmarks"      # one folder per landmark: <MODEL_DIR>/<id>/<id>.mesh
SPAWN = "zin_landmark_spawn"
NL = "\n"


def write(path, text, bom=False):
    full = os.path.join(ROOT, path)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    with open(full, "w", encoding="utf-8-sig" if bom else "utf-8", newline="") as f:
        f.write(text)


def resolve_site(name):
    """Place a landmark from the written map, with no number picked by hand.
    State: the one history/states/<id>-<name>.txt that .hoi4-agent-world.json lists.  Province: the state's victory-point
    province (its first `victory_points = { <province> <value> }`).  Position: the land pixel of that province farthest from
    its border in map/provinces.bmp (colour from map/definition.csv; ties go to the pixel nearest the province centre of mass),
    x = pixel column, z = map height minus pixel row, y = map/heightmap.bmp value / 10, as in map/buildings.txt rows."""
    import numpy as np
    from PIL import Image
    from scipy import ndimage
    Image.MAX_IMAGE_PIXELS = None
    world = json.load(open(os.path.join(MAP_ROOT, ".hoi4-agent-world.json"), encoding="utf-8"))
    pat = re.compile(r"^history/states/(\d+)-" + re.escape(name) + r"\.txt$")
    found = [(int(m.group(1)), f["relativePath"]) for f in world["files"] for m in [pat.match(f["relativePath"])] if m]
    assert len(found) == 1, f"site {name!r}: {len(found)} state files in .hoi4-agent-world.json ({found})"
    state, rel = found[0]
    text = open(os.path.join(MAP_ROOT, rel), encoding="utf-8").read()
    assert any(l.strip() == f"id = {state}" for l in text.splitlines()), f"{rel} does not declare id = {state}"
    vp = re.search(r"victory_points = \{\s*(\d+)\s+\d+\s*\}", text)
    assert vp, f"{rel} has no victory point"
    province = int(vp.group(1))
    colour = None
    for line in open(os.path.join(MAP_ROOT, "map/definition.csv"), encoding="utf-8"):
        f = line.split(";")
        if f[0] == str(province):
            colour = (int(f[1]), int(f[2]), int(f[3])); break
    assert colour, f"province {province} is not in map/definition.csv"
    prov = np.asarray(Image.open(os.path.join(MAP_ROOT, "map/provinces.bmp")).convert("RGB"))
    height = np.asarray(Image.open(os.path.join(MAP_ROOT, "map/heightmap.bmp")).convert("L"))
    mask = (prov[:, :, 0] == colour[0]) & (prov[:, :, 1] == colour[1]) & (prov[:, :, 2] == colour[2])
    ys, xs = np.nonzero(mask)
    assert len(ys), f"province {province} has no pixels in map/provinces.bmp"
    y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    crop = np.pad(mask[y0:y1, x0:x1], 1)
    dist = ndimage.distance_transform_edt(crop)[1:-1, 1:-1]
    cy, cx = ys.mean() - y0, xs.mean() - x0
    cand = np.argwhere(dist >= dist.max() - 1e-6)
    py_, px_ = min(cand, key=lambda c: (c[0] - cy) ** 2 + (c[1] - cx) ** 2)
    row, col = int(py_ + y0), int(px_ + x0)
    return dict(site=name, state=state, state_file=rel, province=province, colour=list(colour), pixel=[col, row],
                x=float(col), z=float(prov.shape[0] - row), y=round(float(height[row, col]) / 10.0, 2),
                border_distance=round(float(dist.max()), 1), province_pixels=int(len(ys)))


def install_models(build):
    for L in LANDMARKS:
        dst = os.path.join(ROOT, MODEL_DIR, L["id"])
        os.makedirs(dst, exist_ok=True)
        src = os.path.join(build, L["src"])
        shutil.copyfile(os.path.join(src, L["id"] + ".mesh"), os.path.join(dst, L["id"] + ".mesh"))
        shutil.copyfile(os.path.join(src, L["id"] + "_idle.anim"), os.path.join(dst, L["id"] + "_idle.anim"))
        write(f"{MODEL_DIR}/{L['id']}/{L['id']}.asset", clip_text(L["id"]))
        for kind in ("diffuse", "normal", "specular"):
            dds.png_to_dds(os.path.join(src, f"{L['id']}_{kind}.png"), os.path.join(dst, f"{L['id']}_{kind}.dds"))


def clip_text(i):
    return NL.join([f"# The one-sample idle clip of the {i} model (tools/zin3d_surfaces): a static pose on its Root bone.",
                    "animation = {", f'\tname = "{i}_idle_animation"', f'\tfile = "{i}_idle.anim"', "}"]) + NL


def gfx_text():
    t = ["# Landmark models of Aoaz: the Castle of Yeldenne and the Golden Court of Parim.",
         "# Built by tools/zin3d_surfaces (Blender, io_pdx_mesh); see docs/plans/zin-3d-surfaces/PLAN.md.", "objectTypes = {"]
    for L in LANDMARKS:
        i = L["id"]
        t += ["\tpdxmesh = {", f'\t\tname = "{i}_mesh"', f'\t\tfile = "{MODEL_DIR}/{i}/{i}.mesh"', "",
              "\t\tmeshsettings = {", f'\t\t\tname = "{i}Shape"', "\t\t\tindex = 0",
              f'\t\t\ttexture_diffuse = "{i}_diffuse.dds"', f'\t\t\ttexture_normal = "{i}_normal.dds"',
              f'\t\t\ttexture_specular = "{i}_specular.dds"', f'\t\t\tshader = "{L["shader"]}"', "\t\t}",
              f'\t\tanimation = {{ id = "idle" type = "{i}_idle_animation" }}', "\t}", ""]
    t.append("}")
    return NL.join(t) + NL


def asset_text():
    # Vanilla's landmark entities name the idle animation in their one state; so do these (a one-sample static clip on Root).
    t = ["# One map entity per landmark building (vanilla landmarks.asset pattern; scale from the measured footprint)."]
    for L in LANDMARKS:
        i = L["id"]
        t += ["", "entity = {", f'\tname = "building_{i}"', f'\tpdxmesh = "{i}_mesh"', "",
              '\tdefault_state = "idle"',
              '\tstate = { name = "idle" animation = "idle" animation_blend_time = 0.3 animation_speed = 1.0 looping = no }', "",
              f"\tscale = {L['scale']}", "}"]
    return NL.join(t) + NL


def buildings_text():
    t = ["# Aoaz landmark buildings: province buildings of one shared spawn point, raised by common/on_actions/zin_landmarks.txt.",
         "# The model of each comes from gfx/entities/zin_landmarks.asset.",
         "@zin_landmark_repair_speed_factor = 0.15", "", "buildings = {"]
    for L in LANDMARKS:
        t += [f"\t{L['id']} = {{", "\t\tshow_on_map = 1", "\t\tbase_cost = 20000", "\t\tdamage_factor = 0", "\t\ticon_frame = 22",
              "\t\tvalue = 5", "", "\t\tis_buildable = no", "\t\tdisable_grow_animation = yes", f"\t\tspawn_point = {SPAWN}",
              "\t\trepair_speed_factor = @zin_landmark_repair_speed_factor", "\t\tonly_display_if_exists = yes",
              "\t\tlevel_cap = {", "\t\t\tprovince_max = 1", "\t\t}", "\t\talways_shown = yes", "\t\tdrawn_at_distance = yes", "\t}", ""]
    t += ["}", "", "spawn_points = {", f"\t{SPAWN} = {{", "\t\ttype = province", "\t\tmax = 1", "\t}", "}"]
    return NL.join(t) + NL


def on_actions_text():
    t = ["# Raises the Aoaz landmark buildings once when a new game starts (tools/zin3d_surfaces/install_landmarks.py).",
         "# on_startup runs on no country and not on a loaded save.", "on_actions = {", "\ton_startup = {", "\t\teffect = {"]
    for L in LANDMARKS:
        t += [f"\t\t\t{L['state']} = {{", "\t\t\t\tset_building_level = {", f"\t\t\t\t\ttype = {L['id']}", "\t\t\t\t\tlevel = 1",
              f"\t\t\t\t\tprovince = {L['province']}", "\t\t\t\t\tinstant_build = yes", "\t\t\t\t}", "\t\t\t}"]
    t += ["\t\t}", "\t}", "}"]
    return NL.join(t) + NL


def row_text():
    """One map/buildings.txt row per landmark state, for the map generator to adopt (nudging places them until then)."""
    rows = []
    for L in LANDMARKS:
        rows.append(";".join([str(L["state"]), SPAWN, "%.2f" % L["x"], "%.2f" % L["y"], "%.2f" % L["z"], "0.00", "0"]))
    return NL.join(rows) + NL


def loc_text():
    t = ["l_english:"]
    for L in LANDMARKS:
        t += [f' {L["id"]}: "{L["name"]}"', f' {L["id"]}_plural: "{L["name"]}"', f' {L["id"]}_desc: "{L["desc"]}"']
    return NL.join(t) + NL


if __name__ == "__main__":
    build = sys.argv[1]
    only = set(sys.argv[2:])
    LANDMARKS[:] = [L for L in LANDMARKS if (not only or L["src"] in only) and os.path.exists(os.path.join(build, L["src"], L["id"] + ".mesh"))]
    for L in LANDMARKS:
        L.update(resolve_site(L["site"]))
    write("docs/plans/zin-3d-surfaces/sites_resolved.json", json.dumps({L["id"]: {k: L[k] for k in ("site", "state", "state_file", "province", "colour", "pixel", "x", "y", "z", "border_distance", "province_pixels")} for L in LANDMARKS}, indent=2) + NL)
    install_models(build)
    write("gfx/entities/zin_landmarks.gfx", gfx_text())
    write("gfx/entities/zin_landmarks.asset", asset_text())
    write("common/buildings/02_zin_landmarks.txt", buildings_text())
    write("common/on_actions/zin_landmarks.txt", on_actions_text())
    write("localisation/english/zin_landmarks_l_english.yml", loc_text(), bom=True)
    write("docs/plans/zin-3d-surfaces/buildings_rows.txt", row_text())
    print("staged", [L["id"] for L in LANDMARKS], "in", ROOT)
