"""Write docs/plans/map_rebuild/coast_audit.md from findings.json (plus water type and the heightmap's own edge per finding)."""
import json, os, math, collections
import numpy as np
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
ROOT = r'C:\Users\klimp\OneDrive\Documents\Paradox Interactive\Hearts of Iron IV\mod\zin'
SCR = r'C:\Users\klimp\AppData\Local\Temp\claude\76ef99b422e6b5ef\f3ee90f4-d430-4b8c-a77f-6361c251e6b3\scratchpad'
F = json.load(open(os.path.join(SCR, 'findings.json'), encoding='utf-8'))
L = np.load(os.path.join(SCR, 'landmask.npy')); H, W = L.shape
prov = np.asarray(Image.open(os.path.join(ROOT, 'map/provinces.bmp')).convert('RGB')).astype(np.int32)
key = (prov[..., 0] << 16) | (prov[..., 1] << 8) | prov[..., 2]
c2i, typ = {}, {}
for line in open(os.path.join(ROOT, 'map/definition.csv'), encoding='utf-8', errors='replace'):
    p = line.strip().split(';')
    if len(p) >= 5 and p[0].isdigit(): c2i[(int(p[1]) << 16) | (int(p[2]) << 8) | int(p[3])] = int(p[0]); typ[int(p[0])] = p[4]
hm = np.asarray(Image.open(os.path.join(ROOT, 'map/heightmap.bmp')).convert('L')).astype(np.int32)
SEA = 95
for f in F:
    n = int(max(abs(f['x1'] - f['x0']), abs(f['y1'] - f['y0']))) + 1
    xs = np.round(np.linspace(f['x0'], f['x1'], n)).astype(int); ys = np.round(np.linspace(f['y0'], f['y1'], n)).astype(int)
    dx, dy = f['x1'] - f['x0'], f['y1'] - f['y0']; ln = max(1e-6, math.hypot(dx, dy)); nx, ny = -dy / ln, dx / ln
    wt, hcut, tot = collections.Counter(), 0, 0
    for s in (3, -3):
        yy = np.clip(np.round(ys + s * ny).astype(int), 0, H - 1); xx = np.round(xs + s * nx).astype(int) % W
        yo = np.clip(np.round(ys - s * ny).astype(int), 0, H - 1); xo = np.round(xs - s * nx).astype(int) % W
        wmask = ~L[yy, xx] & L[yo, xo]
        for i in np.where(wmask)[0]:
            wt[typ.get(c2i.get(int(key[yy[i], xx[i]]), -1), '?')] += 1
            tot += 1; hcut += int(hm[yy[i], xx[i]] < SEA <= hm[yo[i], xo[i]])
    f['water'] = wt.most_common(1)[0][0] if wt else '?'
    f['height_follows'] = round(hcut / tot, 2) if tot else None
json.dump(F, open(os.path.join(SCR, 'findings.json'), 'w', encoding='utf-8'), indent=1, ensure_ascii=False)

def cat(f):
    if f['wrap_seam']: return 'wrap'
    if f['source'].startswith('aligned'): return 'aligned'
    if f['water'] == 'lake': return 'lake'
    return 'straight'
groups = collections.defaultdict(list)
for f in F: groups[cat(f)].append(f)
def names(f, k=4):
    s = f['states']
    t = '; '.join(f"{x['id']} {x['name']} ({x['holder'] or x['today']})" for x in s[:k])
    return t + (f'; and {len(s) - k} more' if len(s) > k else '')
def prow(f):
    pv = f['provinces']; return ', '.join(map(str, pv[:8])) + (f' (+{len(pv) - 8})' if len(pv) > 8 else '')
def row(f):
    ang = f"{f['angle']}°" if f.get('angle') is not None else ('0°' if f['y0'] == f['y1'] else ('90°' if f['x0'] == f['x1'] else '45°'))
    return f"| {f['n']} | ({f['x0']}, {f['y0']}) to ({f['x1']}, {f['y1']}) | {round(f['length'])} | {ang} | {f['source']} | {f['water']} | {f['height_follows']} | {prow(f)} | {names(f)} | [crop]({f['crop']}) |"
HEAD = "| # | From and to (pixel x, y) | Length px | Angle | Found by | Water | Height follows | Provinces | States (holder in roster v2) | Picture |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |"
o = []
o.append("# Coast audit: straight and cut coastlines on today's map\n")
o.append("**Status:** worker 6, 22 November 2026, for the lead; read-only scan of the live `map/provinces.bmp`, `map/definition.csv` and `map/heightmap.bmp` (5120 × 2560), nothing in `map/` was changed.")
o.append("**Why:** the owner on the realm-placement picture (pass 3): \"this islands look unnatural on the top, its as if they are cut off\". The isles he meant are finding 4 below: a straight line from (330, 2198) to (498, 2191) along which seven isles of the Sun's western group end.")
o.append("**Pictures:** `coast_crops/overview.jpg` (the whole map at half size, every finding drawn in red with its number) and one crop per finding, `coast_crops/NNN.jpg` (relief from the heightmap, land tinted, province borders dark, the finding in red).\n")
o.append("## How the scan works\n")
o.append("Land is every province whose `definition.csv` type is `land`; sea and lake are water. Three scans, joined and de-duplicated:\n")
o.append("1. **Straight lines at any angle:** a probabilistic Hough transform (OpenCV, 0.25° steps, at least 60 px, gaps up to 45 px) on the coast pixels (land with water beside it), kept only where at least 72% of the line lies within 1 px of a coast pixel and the water is on the same side for at least 85% of it. This finds a cut that runs across several isles, as in finding 4, as well as long ruler-straight shores.")
o.append("2. **Axis and 45° runs:** unbroken land-water boundaries of 24 px or more running exactly horizontal or vertical, or 20 px or more at 45°, which the first scan missed.")
o.append("3. **Aligned cuts:** rows or columns where, within 320 px, at least 40 coast pixels face the water on the same side and the row has four times as many as its neighbours within 8 px (several separate pieces cut on one line).\n")
o.append("Each finding lists the land provinces within 2 px of the line, their states and their holders in the roster v2 ownership table (`tools/content/data/world/ownership_v2.json`). **Water** is the type of the water beside the line. **Height follows** is the share of the line where the heightmap also drops below the sea line (95) on the water side: near 1 means the heightmap carries the same cut, so the province map and the heightmap must both be reshaped.\n")
o.append(f"## Summary\n")
o.append(f"- {len(F)} findings: {len(groups['straight'])} straight sea coasts, {len(groups['aligned'])} aligned cuts across several pieces, {len(groups['lake'])} straight lake shores, {len(groups['wrap'])} on the wrap seam.")
long = [f for f in F if f['length'] >= 100 and not f['wrap_seam']]
o.append(f"- {len(long)} of them are 100 px or longer away from the seam; the longest is {round(max(f['length'] for f in F if not f['wrap_seam']))} px.")
hf = [f['height_follows'] for f in F if f['height_follows'] is not None]
o.append(f"- The heightmap carries the same cut on {sum(1 for x in hf if x >= 0.7)} of {len(hf)} findings (height follows 0.7 or more): these were cut in the geometry that wrote both files, not by a later province edit.")
o.append("- **Groups that read as one made line:**")
o.append("  - the Sun's western isles and the isles south of them (findings 4 and 1): a straight top edge across seven and nine pieces;")
o.append("  - the Rift Sea's eastern shore, a chain of straight pieces from about (2610, 2510) to (3870, 1880) (findings 8, 36, 79, 44, 63, 17, 35 and their neighbours): the whole East shore of the Rift runs as five or six ruled segments;")
o.append("  - the Magical Lands' east shore toward the Rift, (4050, 980) to (4640, 430) (findings 13, 28, 29, 32, 22) and the coast south of Umbravel (findings 54, 26, 20);")
o.append("  - the Middle Lands' south coast (finding 2) and the West's south coasts (findings 3, 14, 15, 59);")
o.append("  - the Cold Lands' northern ice plateau, whose west and east sides (findings 74, 84, 39) and south shore (findings 55, 27, 57, 11) are drawn with a ruler;")
o.append("  - the wrap seam: the impassable band of 31 to 43 px on both sides is land on every row with open sea behind it, so its inner edge is a straight north-south coast the whole height of the map (findings 118 to 129; `docs/plans/map_edge/wrap_research.md`).")
o.append("- Not every finding is a fault: a long straight beach or a fault-line shore exists in nature, and some findings are 60 to 70 px on a ragged coast; the crops show each one. The groups above are the ones that read as made at the game's far zoom.\n")
o.append("## Other generator artefacts seen in the crops\n")
o.append("- **Square corners:** findings that meet another at about 90° on the same piece of land (the Cold Lands' ice plateau corners at findings 74 and 84, the Sun isle cut at 4 meeting the isles' straight sides) read as a ruler box.")
o.append("- **Seam strip of thin provinces:** at the seam (finding 122 and the others there) the band is cut into narrow horizontal slices one above the other, each a province, so the band shows as a ladder.")
o.append("- **Straight lake shores** inside the East (findings 30, 38, 45 at the Hot Lake) are the same kind of cut on lake water.\n")
for title, k in (("Straight sea coasts", 'straight'), ("Aligned cuts across several pieces", 'aligned'), ("Straight lake shores", 'lake'), ("The wrap seam", 'wrap')):
    if not groups[k]: continue
    o.append(f"## {title} ({len(groups[k])})\n")
    o.append(HEAD)
    for f in groups[k]: o.append(row(f))
    o.append("")
o.append("## Limits\n")
o.append("- Only the province map's land and water were scanned; a coast that is curved but too smooth (an arc drawn by a compass) is not found by these scans.")
o.append("- The thresholds are mine (60 px and 72% cover for lines, 24 px for axis runs, 40 coast pixels and four times the neighbours for aligned cuts); lowering them finds more short straight pieces, most of them natural-looking.")
o.append("- Nothing was seen in the game; the crops are offline renders of the files.")
o.append("- Scripts: `docs/plans/map_rebuild/scripts/` (`coast_scan.py`, `coast_align.py`, `coast_hough.py`, `coast_report.py`, `coast_md.py`), run in that order from the repository root; they read only and write the crops, the findings and this file.\n")
open(os.path.join(ROOT, 'docs', 'plans', 'map_rebuild', 'coast_audit.md'), 'w', encoding='utf-8', newline='\n').write('\n'.join(o))
print({k: len(v) for k, v in groups.items()}, sum(1 for x in hf if x >= 0.7), len(hf))
