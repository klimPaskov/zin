"""Copy the staged landmark and galley runtime files into their kit job roots, where the content builder reads them.

Usage: python ship_models.py <staged root>   (the ZIN_STAGE_ROOT of install_landmarks.py and install_surfaces.py)
For each model job docs/assets/hoi4_3d_model_jobs/models_3d/<id>/ it writes runtime/shipped/<file>.shipped for the mesh, the idle clip and the
three DDS textures (the suffix keeps their names from shadowing the staged gfx/ files in the asset check, which indexes job roots by file
name), and runtime/shipped/files.json (size and SHA-256 of every file the model stages, the generated clip .asset included).
tools/content/modules/landmarks3d.mjs stages these files into gfx/ and checks each against files.json; nothing is ever copied into gfx/ by hand.
"""
import hashlib, json, os, shutil, sys

MOD = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
JOBS = os.path.join(MOD, "docs", "assets", "hoi4_3d_model_jobs", "models_3d")
MODELS = {  # id -> installed folder
    "zin_landmark_castle_yeldenne": "gfx/models/buildings/zin_landmarks/zin_landmark_castle_yeldenne",
    "zin_landmark_parim_palace": "gfx/models/buildings/zin_landmarks/zin_landmark_parim_palace",
    "zin_ship_galley": "gfx/models/units/zin/zin_ship_galley",
}


def sha(path):
    return hashlib.sha256(open(path, "rb").read()).hexdigest().upper()


def main(stage):
    for i, rel in MODELS.items():
        src = os.path.join(stage, rel)
        dst = os.path.join(JOBS, i, "runtime", "shipped")
        os.makedirs(dst, exist_ok=True)
        files = {}
        for name in sorted(os.listdir(src)):
            files[name] = {"bytes": os.path.getsize(os.path.join(src, name)), "sha256": sha(os.path.join(src, name))}
            if not name.endswith(".asset"):          # the clip's .asset is written by the builder
                shutil.copyfile(os.path.join(src, name), os.path.join(dst, name + ".shipped"))
        with open(os.path.join(dst, "files.json"), "w", encoding="utf-8", newline="") as f:
            f.write(json.dumps({"installed_dir": rel, "files": files}, indent=2) + "\n")
        print(i, len(files), "files")


if __name__ == "__main__":
    main(os.path.abspath(sys.argv[1]))
