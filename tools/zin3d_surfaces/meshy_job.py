"""One Meshy image-to-3D job for a ZIN map surface, through the kit's app-owned MCP route (meshy_client).

Usage: python -I meshy_job.py <slug> <target_polycount>
Reads docs/assets/zin_surfaces/concepts/<slug>_concept.png, creates job folder docs/assets/zin_surfaces/<slug>/,
orders one meshy-t2.5 smart-topology textured generation (15 credits), waits, downloads the GLB with textures.
The credit line must already be in the shared Meshy ledger before this runs.
"""
import json, shutil, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / ".tools" / "3d_pipeline"))
from meshy_client import MeshyClient, task_id_from  # noqa: E402

slug, poly = sys.argv[1], int(sys.argv[2])
job = ROOT / "docs/assets/zin_surfaces" / slug
(job / "inputs").mkdir(parents=True, exist_ok=True)
img = job / "inputs" / f"{slug}.png"
shutil.copyfile(ROOT / "docs/assets/zin_surfaces/concepts" / f"{slug}_concept.png", img)
lite = len(sys.argv) > 3 and sys.argv[3] == "lite"
# Standard topology (marching-cubes style, watertight) with a remesh to the target; smart topology leaves open sheets.
gen = ({"ai_model": "meshy-6-lite", "model_type": "standard", "target_polycount": poly, "should_remesh": True,
        "texture_resolution": "2k", "enable_pbr": True} if lite else
       {"ai_model": "meshy-t2.5", "model_type": "smart-topology", "target_polycount": poly,
        "should_remesh": False, "texture_resolution": "2k", "enable_pbr": True})
c = MeshyClient(ROOT, job)
res = c.image_to_3d(image_path=img, generation=gen, pose_mode=None, estimate_credits=15)
tid = task_id_from(res)
print(slug, "task", tid, flush=True)
(job / "task_id.txt").write_text(tid)
final = c.wait_for_task(tid, task_type="image-to-3d")
(job / "provider" / "downloads").mkdir(parents=True, exist_ok=True)
dl = c.download(task_id=tid, task_type="image-to-3d", format_name="glb", destination=job / "provider" / "downloads" / f"{slug}.glb")
print(slug, "downloaded", json.dumps(dl.get("file", {}))[:300], flush=True)
