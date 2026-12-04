"""Wait for an already ordered Meshy task (free status reads) and download its GLB; never orders anything.

Usage: python -I meshy_fetch.py <slug>      (reads docs/assets/zin_surfaces/<slug>/task_id.txt)
"""
import sys, time
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / ".tools" / "3d_pipeline"))
from meshy_client import MeshyClient  # noqa: E402
from lib.mcp_stdio import MCPRouteError  # noqa: E402

slug = sys.argv[1]
job = ROOT / "docs/assets/zin_surfaces" / slug
tid = (job / "task_id.txt").read_text().strip()
c = MeshyClient(ROOT, job)
for attempt in range(6):
    try:
        c.wait_for_task(tid, task_type="image-to-3d")
        break
    except MCPRouteError as e:
        print(slug, "status read timed out, retrying", attempt, flush=True)
(job / "provider" / "downloads").mkdir(parents=True, exist_ok=True)
dest = job / "provider" / "downloads" / f"{slug}.glb"
if not dest.exists():
    c.download(task_id=tid, task_type="image-to-3d", format_name="glb", destination=dest)
print(slug, "downloaded", dest, flush=True)
