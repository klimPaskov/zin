"""Stage the galley of Aenor (Meshy model, repacked by glb_to_pdx.py in ship mode) as a folder of mod files outside the mod.

Usage: ZIN_STAGE_ROOT=<folder outside the mod> python install_surfaces.py <build_dir> [build folder ...]
       (build_dir holds <build folder>/<name>.mesh, <name>_idle.anim and the baked PNGs)
Writes under ZIN_STAGE_ROOT, never into the mod: gfx/models/units/zin/<name>/* (mesh, textures, idle clip, the animation .asset),
gfx/entities/<name>.gfx and <name>.asset.  The files go into the mod only when the ZIN lead allows it.
Entity names follow the vanilla ship rules: the sub-unit sprite gives <sprite>_entity (common/units/zin_ships.txt:
sprite = zin_ship_galley), and the hull's own name gives <hull>_entity.  Overview: docs/plans/zin-3d-surfaces/PLAN.md.
"""
import os, shutil, sys

MOD_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
ROOT = os.path.abspath(os.environ["ZIN_STAGE_ROOT"])
assert os.path.normcase(ROOT) != os.path.normcase(MOD_ROOT), "ZIN_STAGE_ROOT must be outside the mod"
sys.path.insert(0, os.path.dirname(__file__))
import dds

# build folder, model name, entity names, entity scale
SURFACES = [
    dict(slug="galley_v10", name="zin_ship_galley", entities=["zin_hull_galley_entity", "zin_ship_galley_entity"], scale=1.3),
]
MODEL_DIR = "gfx/models/units/zin"          # <MODEL_DIR>/<name>/<name>.mesh: the folder name is the job name the content build looks up
NL = "\n"

# Vanilla's destroyer_entity states: the idle clip plays in every state but the death (the galley has one clip), water
# spray while moving, hit and miss markers from hitmiss_effect, smoke and fire when damaged, an explosion when it sinks.
# No sound is invented here.
SHIP_STATES = """\tdefault_state = "idle"
\tstate = { name = "idle" animation = "idle" animation_blend_time = 0.3
\t\tevent = { time = 0 particle = "ship_idle_small_particle" keep_particle = yes }
\t}
\tstate = { name = "move" animation = "idle" animation_blend_time = 0.3
\t\tevent = { time = 0 node = "front_moving_water_effect" particle = "ship_moving_front_fleet_particle" keep_particle = yes trigger_once = yes }
\t\tevent = { time = 0 node = "back_moving_water_effect" particle = "ship_moving_back_fleet_particle" keep_particle = yes trigger_once = yes }
\t}
\tstate = { name = "attack" animation = "idle" animation_blend_time = 0.3
\t\tgame_data = {
\t\t\thitmiss_effect = { time = 0.1 type = small }
\t\t}
\t}
\tstate = { name = "defend" animation = "idle" animation_blend_time = 0.3
\t\tevent = { time = 0 particle = "ship_fire_water_shockwave_particle" keep_particle = yes }
\t\tgame_data = {
\t\t\thitmiss_effect = { time = 0.15 type = small }
\t\t}
\t}
\tstate = { name = "damaged_attack" animation = "idle" looping = no state_time = 3 next_state = damaged_attack_looping
\t\tevent = { time = 0 node = "hit_effect_locator1" particle = "ship_explosion_particle" keep_particle = yes }
\t\tevent = { time = 0.2 node = "hit_effect_locator1" particle = "ship_damaged_smoke_particle" keep_particle = yes trigger_once = yes }
\t\tgame_data = {
\t\t\thitmiss_effect = { time = 0.1 type = small }
\t\t}
\t}
\tstate = { name = "damaged_attack_looping" animation = "idle"
\t\tevent = { time = 0 node = "hit_effect_locator1" particle = "ship_damaged_smoke_particle" keep_particle = yes trigger_once = yes }
\t\tgame_data = {
\t\t\thitmiss_effect = { time = 0.1 type = small }
\t\t}
\t}
\tstate = { name = "damaged_defend" animation = "idle" looping = no state_time = 3 next_state = damaged_defend_loop
\t\tevent = { time = 0 particle = "ship_fire_water_shockwave_particle" keep_particle = yes }
\t\tevent = { time = 0 node = "hit_effect_locator1" particle = "ship_explosion_particle" keep_particle = yes }
\t\tevent = { time = 0.2 node = "hit_effect_locator1" particle = "ship_damaged_smoke_particle" keep_particle = yes trigger_once = yes }
\t\tevent = { time = 0.9 node = "hit_effect_locator2" particle = "ship_explosion_particle" keep_particle = yes }
\t\tgame_data = {
\t\t\thitmiss_effect = { time = 0.15 type = small }
\t\t}
\t}
\tstate = { name = "damaged_defend_loop" animation = "idle"
\t\tevent = { time = 0 node = "hit_effect_locator1" particle = "ship_damaged_smoke_particle" keep_particle = yes trigger_once = yes }
\t\tgame_data = {
\t\t\thitmiss_effect = { time = 0.15 type = small }
\t\t}
\t}
\tstate = { name = "death" looping = no
\t\tevent = { time = 0 particle = "ship_explosion_particle" keep_particle = yes }
\t}""".split(chr(10))


def write(path, text):
    full = os.path.join(ROOT, path)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    with open(full, "w", encoding="utf-8", newline="") as f:
        f.write(text)


def main(build, only):
    for s in [s for s in SURFACES if not only or s["slug"] in only]:
        n = s["name"]
        src = os.path.join(build, s["slug"])
        dst = os.path.join(ROOT, MODEL_DIR, n)
        os.makedirs(dst, exist_ok=True)
        shutil.copyfile(os.path.join(src, n + ".mesh"), os.path.join(dst, n + ".mesh"))
        shutil.copyfile(os.path.join(src, n + "_idle.anim"), os.path.join(dst, n + "_idle.anim"))
        for kind in ("diffuse", "normal", "specular"):
            dds.png_to_dds(os.path.join(src, f"{n}_{kind}.png"), os.path.join(dst, f"{n}_{kind}.dds"))
        write(f"{MODEL_DIR}/{n}/{n}.asset",
              f"# The idle clip of the galley of Aenor (tools/zin3d_surfaces).\nanimation = {{\n\tname = \"{n}_idle_animation\"\n\tfile = \"{n}_idle.anim\"\n}}\n")
        gfx = ["# The galley of Aenor (Meshy model repacked for HOI4; see docs/plans/zin-3d-surfaces/PLAN.md).", "objectTypes = {",
               "\tpdxmesh = {", f'\t\tname = "{n}_mesh"', f'\t\tfile = "{MODEL_DIR}/{n}/{n}.mesh"', "\t\tmeshsettings = {",
               f'\t\t\tname = "{n}Shape"', "\t\t\tindex = 0", f'\t\t\ttexture_diffuse = "{n}_diffuse.dds"',
               f'\t\t\ttexture_normal = "{n}_normal.dds"', f'\t\t\ttexture_specular = "{n}_specular.dds"',
               '\t\t\tshader = "PdxMeshAdvanced"', "\t\t}", f'\t\tanimation = {{ id = "idle" type = "{n}_idle_animation" }}', "\t}", "}"]
        asset = ["# Entities for the galley of Aenor (vanilla ship rules: <sub-unit sprite>_entity and <hull>_entity)."]
        for e in s["entities"]:
            asset += ["", "entity = {", f'\tname = "{e}"', f'\tpdxmesh = "{n}_mesh"'] + SHIP_STATES + [f"\tscale = {s['scale']}", "}"]
        write(f"gfx/entities/{n}.gfx", NL.join(gfx) + NL)
        write(f"gfx/entities/{n}.asset", NL.join(asset) + NL)
        print("staged", n, "in", ROOT)


if __name__ == "__main__":
    main(sys.argv[1], set(sys.argv[2:]))
