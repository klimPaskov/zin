import os, sys
from PIL import Image
ROOT = "C:/Users/klimp/OneDrive/Documents/Paradox Interactive/Hearts of Iron IV/mod/zin"
HERE = os.path.dirname(os.path.abspath(__file__))
RESULTS = os.path.join(HERE, "results")
FLAGS = ["AEN_temple", "MAG_temple", "HIR_warhost", "BRR_warhost", "WOR_council",
         "OLO_shadow", "MUS_crown", "GOF_kinship", "RHA_wild", "PUV_grave"]
SIZES = [(82, 52), (41, 26), (10, 7)]
GAP = 12
def load(path):
    return Image.open(path).convert("RGBA") if os.path.exists(path) else None
def build(scale):
    row_w = sum(w * 2 + GAP for w, _ in SIZES) * scale + GAP * scale * 2
    row_h = max(h for _, h in SIZES) * scale + GAP * scale
    page = Image.new("RGBA", (row_w, row_h * len(FLAGS) + GAP * scale), (235, 232, 224, 255))
    for i, asset in enumerate(FLAGS):
        tag = asset.split("_")[0]
        start = load(os.path.join(ROOT, "gfx", "flags", tag + ".tga"))
        new = load(os.path.join(RESULTS, asset + ".png"))
        y = GAP * scale + i * row_h
        x = GAP * scale
        for w, h in SIZES:
            for img, dx in ((start, 0), (new, w + GAP)):
                if img is not None:
                    page.alpha_composite(img.resize((w * scale, h * scale), Image.LANCZOS), (x + dx * scale, y))
            x += (w * 2 + GAP) * scale + GAP * scale
    return page
if __name__ == "__main__":
    native = build(1)
    native.save(os.path.join(HERE, "first_ten_page_native.png"))
    build(3).save(os.path.join(HERE, "first_ten_page.png"))
    print("wrote first_ten_page.png and first_ten_page_native.png", file=sys.stderr)
