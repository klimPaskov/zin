"""Install the accepted ship and aircraft-slot models (Meshy, repacked by glb_to_pdx.py) into the mod (idempotent).

Usage: python install_surfaces.py <build_dir> [slug ...]     (build_dir holds <slug>/<name>.mesh and the baked PNGs)
Writes gfx/models/units/zin/surfaces/<name>/*, gfx/entities/zin_surfaces.gfx and zin_surfaces.asset.
Entity names follow the vanilla rules (ships: <hull>_entity; planes: <equipment name>_entity and <sprite>_entity);
none of them has been run in the game yet.  Overview: docs/plans/zin-3d-surfaces/PLAN.md.
"""
import os, shutil, sys
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
sys.path.insert(0, os.path.dirname(__file__))
import dds

# slug (build folder), model name, entity names, entity scale, kind
SURFACES = [
    dict(slug="galley_b", name="zin_ship_galley", entities=["zin_hull_galley_entity", "zin_ship_galley_entity"], scale=1.3, kind="ship"),
    dict(slug="dragon_flight", name="zin_air_dragon", entities=["zin_dragon_equipment_entity", "zin_dragon_equipment_1_entity", "zin_dragon_entity"], scale=0.144, kind="plane"),
]
MODEL_DIR = "gfx/models/units/zin/surfaces"
NL = "\n"

SHIP_STATES = ['\tdefault_state = "idle"', '\tstate = { name = "idle" }', '\tstate = { name = "move" }', '\tstate = { name = "attack" }',
               '\tstate = { name = "defend" }', '\tstate = { name = "death" looping = no }']
PLANE_STATES = ['\tstate = { name = "fire" }', '\tstate = { name = "bomb" }', '\tstate = { name = "idle" }', '\tstate = { name = "crash" }',
                '\tstate = { name = "explode" }']


def write(path, text):
    full = os.path.join(ROOT, path)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    with open(full, "w", encoding="utf-8", newline="") as f:
        f.write(text)


def main(build, only):
    sel = [s for s in SURFACES if not only or s["slug"] in only]
    gfx = ["# Ship and aircraft-slot models of Aoaz (Meshy models repacked for HOI4; see docs/plans/zin-3d-surfaces/PLAN.md).", "objectTypes = {"]
    asset = ["# Entities for the galley and the dragon (vanilla naming rules, not yet run in the game)."]
    for s in sel:
        n = s["name"]
        src = os.path.join(build, s["slug"])
        dst = os.path.join(ROOT, MODEL_DIR, n)
        os.makedirs(dst, exist_ok=True)
        shutil.copyfile(os.path.join(src, n + ".mesh"), os.path.join(dst, n + ".mesh"))
        for kind in ("diffuse", "normal", "specular"):
            dds.png_to_dds(os.path.join(src, f"{n}_{kind}.png"), os.path.join(dst, f"{n}_{kind}.dds"))
        gfx += ["\tpdxmesh = {", f'\t\tname = "{n}_mesh"', f'\t\tfile = "{MODEL_DIR}/{n}/{n}.mesh"', "\t\tmeshsettings = {",
                f'\t\t\tname = "{n}Shape"', "\t\t\tindex = 0", f'\t\t\ttexture_diffuse = "{n}_diffuse.dds"',
                f'\t\t\ttexture_normal = "{n}_normal.dds"', f'\t\t\ttexture_specular = "{n}_specular.dds"',
                '\t\t\tshader = "PdxMeshAdvanced"', "\t\t}", "\t}", ""]
        for e in s["entities"]:
            asset += ["", "entity = {", f'\tname = "{e}"', f'\tpdxmesh = "{n}_mesh"'] + (SHIP_STATES if s["kind"] == "ship" else PLANE_STATES) + [f"\tscale = {s['scale']}", "}"]
    gfx.append("}")
    write("gfx/entities/zin_surfaces.gfx", NL.join(gfx) + NL)
    write("gfx/entities/zin_surfaces.asset", NL.join(asset) + NL)
    print("installed", [s["name"] for s in sel])


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2:])
