"""Install the ZIN landmark models (Meshy models repacked by glb_to_pdx.py) into the mod (idempotent).

Usage: python install_landmarks.py <build_dir>      (build_dir holds <script>/<name>.mesh and the baked PNGs)
Writes: gfx/models/buildings/zin_landmarks/*, gfx/entities/zin_landmarks.{gfx,asset},
common/buildings/02_zin_landmarks.txt (with its own spawn point, placed by automatic nudging),
common/on_actions/zin_landmarks.txt (raises the buildings once when a new game starts),
localisation/english/zin_landmarks_l_english.yml (UTF-8 with BOM) and the optional map/buildings.txt rows
in docs/plans/zin-3d-surfaces/buildings_rows.txt.  It never edits the generated map or state files.
Overview of the designs: docs/plans/zin-3d-surfaces/PLAN.md.
"""
import os, shutil, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
sys.path.insert(0, os.path.dirname(__file__))
import dds

# id, build folder, state, province, entity scale (about 4.4 m footprint), shader, player-facing name and description
LANDMARKS = [
    dict(id="zin_landmark_castle_yeldenne", src="castle_c", state=375, province=1023, scale=0.29, shader="PdxMeshAdvancedSnow",
         name="Castle of Yeldenne",
         desc="The silent castle above Mp'E. Horos, the armoured Great Spirit, keeps his throne hall here with the green crystal Glo in his breast, and a green light burns in the lantern at the crown of the keep."),
    dict(id="zin_landmark_parim_palace", src="parim_palace_c", state=1060, province=8584, scale=0.27, shader="PdxMeshAdvanced",
         name="Golden Court of Parim",
         desc="The royal palace on the bluff above the Great Lake: the long gilded hall of the Golden Court, finished in 4A 1733, and behind it the round House of the First Light with its golden dome and lamp."),
]
MODEL_DIR = "gfx/models/buildings/zin_landmarks"
SPAWN = "zin_landmark_spawn"
NL = "\n"


def write(path, text, bom=False):
    full = os.path.join(ROOT, path)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    with open(full, "w", encoding="utf-8-sig" if bom else "utf-8", newline="") as f:
        f.write(text)


def install_models(build):
    dst = os.path.join(ROOT, MODEL_DIR)
    os.makedirs(dst, exist_ok=True)
    for L in LANDMARKS:
        src = os.path.join(build, L["src"])
        shutil.copyfile(os.path.join(src, L["id"] + ".mesh"), os.path.join(dst, L["id"] + ".mesh"))
        for kind in ("diffuse", "normal", "specular"):
            dds.png_to_dds(os.path.join(src, f"{L['id']}_{kind}.png"), os.path.join(dst, f"{L['id']}_{kind}.dds"))


def gfx_text():
    t = ["# Landmark models of Aoaz: the Castle of Yeldenne, the Golden Court of Parim and the Beacon-Cairn of Hirolon.",
         "# Built by tools/zin3d_surfaces (Blender, io_pdx_mesh); see docs/plans/zin-3d-surfaces/PLAN.md.", "objectTypes = {"]
    for L in LANDMARKS:
        i = L["id"]
        t += ["\tpdxmesh = {", f'\t\tname = "{i}_mesh"', f'\t\tfile = "{MODEL_DIR}/{i}.mesh"', "",
              "\t\tmeshsettings = {", f'\t\t\tname = "{i}Shape"', "\t\t\tindex = 0",
              f'\t\t\ttexture_diffuse = "{i}_diffuse.dds"', f'\t\t\ttexture_normal = "{i}_normal.dds"',
              f'\t\t\ttexture_specular = "{i}_specular.dds"', f'\t\t\tshader = "{L["shader"]}"', "\t\t}", "\t}", ""]
    t.append("}")
    return NL.join(t) + NL


def asset_text():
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
    with open(os.path.join(ROOT, "map/buildings.txt"), encoding="utf-8") as f:
        first = {}
        for line in f:
            sid = line.split(";", 1)[0]
            if sid not in first:
                first[sid] = line.rstrip("\r\n").split(";")
    for L in LANDMARKS:
        p = first[str(L["state"])]
        rows.append(";".join([str(L["state"]), SPAWN, p[2], p[3], p[4], "0.00", "0"]))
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
    install_models(build)
    write("gfx/entities/zin_landmarks.gfx", gfx_text())
    write("gfx/entities/zin_landmarks.asset", asset_text())
    write("common/buildings/02_zin_landmarks.txt", buildings_text())
    write("common/on_actions/zin_landmarks.txt", on_actions_text())
    write("localisation/english/zin_landmarks_l_english.yml", loc_text(), bom=True)
    write("docs/plans/zin-3d-surfaces/buildings_rows.txt", row_text())
    print("installed", [L["id"] for L in LANDMARKS])
