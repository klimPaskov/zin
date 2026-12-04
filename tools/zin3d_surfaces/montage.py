"""Review sheets for the independent reviewer: sheet A (map, front, three_quarter, back; 2 x 2) and sheet B (close).

Usage: python montage.py <renders_dir> <asset_name> <out_dir> [view1 view2 view3 view4 close_view]
"""
import sys, os
from PIL import Image
d, name, out = sys.argv[1:4]
views = sys.argv[4:9] or ["map", "front", "three_quarter", "back", "close"]
os.makedirs(out, exist_ok=True)
ims = [Image.open(os.path.join(d, f"{name}_{v}.png")).convert("RGB") for v in views]
W, H = 1920, 1080
sheet = Image.new("RGB", (W, H))
for i, im in enumerate(ims[:4]):
    sheet.paste(im.resize((W // 2, H // 2), Image.LANCZOS), ((i % 2) * W // 2, (i // 2) * H // 2))
sheet.save(os.path.join(out, f"{name}_sheetA.png"))
ims[4].save(os.path.join(out, f"{name}_sheetB_close.png"))
