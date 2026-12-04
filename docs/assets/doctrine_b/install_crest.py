"""Install doctrine B's crest (the grand doctrine's name plate): copy the accepted candidate into
art/source/ui/windows/doctrine_crest.png, add the kit engine entry that writes the base texture
gfx/interface/doctrines/UI/grand_doctrine_frame.dds (four frames of 450 x 130, the base shape, one mip), hand that
texture from the reskin to the kit (reskin.json writer kit), and write the provenance lines to <scratch>/crest_prov.jsonl.
Run from the repository root after zin-build's apply: python docs/assets/doctrine_b/install_crest.py <scratch>"""
import hashlib, json, shutil, sys

S = sys.argv[1]
CAND = "docs/assets/doctrine_b/source_png/doctrine_crest-v1.png"
OUT = "art/source/ui/windows/doctrine_crest.png"
AT = "2026-12-04T17:00:00.000Z"
# the drawing's opaque bounds (alpha over 40) laid on the base frame's own bounds (x 3 to 446, y 4 to 123): the plate's face falls at
# frame rows 75 to 115, under grand_doctrine_name, and the gap the crest leaves open at x 225, rows 4 to 70, under grand_doctrine_icon
# box is [x0, y0, x1, y1] of the drawing (the kit's image layers), at is [x, y, w, h] of the frame
BOX, AT_ = [15, 44, 2156, 644], [3, 4, 444, 120]
TEXTURE = "gfx/interface/doctrines/UI/grand_doctrine_frame.dds"


def sha(p):
    return hashlib.sha256(open(p, "rb").read()).hexdigest()


shutil.copyfile(CAND, OUT)
layer = {"image": "ui/windows/doctrine_crest.png", "box": BOX, "at": AT_}
entry = {"texture": TEXTURE, "family": "research_production",
         "about": "the grand doctrine's crest and name plate in the doctrine window (direction B, Altarpiece II, the owner's answer 389): a woad name plate in carved walnut with gilt scrolled ends and a walnut and gilt acanthus crest over its middle, open at the top centre where the engine lays grand_doctrine_icon (no ring: no round frames); the drawing (art/source/ui/windows/doctrine_crest.png) laid on the base frame's own bounds, the same in all four frames (normal, hover, pressed, disabled: the button shader marks the states), the base file's 1800 x 130 and one mip",
         "size": [450, 130], "mips": 1, "frames": [[layer], [layer], [layer], [layer]]}
p = "tools/content/data/ui/kit.json"
k = json.load(open(p, encoding="utf8"))
k["engine"] = [e for e in k["engine"] if e.get("texture") != TEXTURE] + [entry]
t = open(p, encoding="utf8", newline="").read()
nl = "\r\n" if "\r\n" in t else "\n"
open(p, "w", encoding="utf8", newline="").write(json.dumps(k, ensure_ascii=False, indent=1).replace("\n", nl) + nl)

p = "tools/content/data/ui/reskin.json"
t = open(p, encoding="utf8", newline="").read()
old = '{"name":"GFX_grand_doctrine_frame","disposition":"R","family":"research_production","sheet":["ui-chrome-chronicle","ui-chrome-neutral"],"cells":["section","entry_selected","tab_selected","body"],"fit":"strip","frames":["normal","hover","pressed","disabled"],"frameFit":"frame_tile","alpha":"shape","tranche":8}'
new = '{"name":"GFX_grand_doctrine_frame","disposition":"R","family":"research_production","writer":"kit","state":"in_game","luma":"free","tranche":8}'
assert t.count(old) == 1
open(p, "w", encoding="utf8", newline="").write(t.replace(old, new))

prompt = open("docs/assets/doctrine_b/prompts/doctrine_crest-v1.md", encoding="utf8").read()
i = prompt.index("## Prompt") + len("## Prompt")
j = prompt.find("\n## ", i)
prompt = prompt[i:j if j > 0 else None].strip()
gen = {"id": "ui-windows-doctrine_crest-v1", "out": OUT, "sha256": sha(OUT), "model": "gpt-6-luna", "provider": "chatgpt_login",
       "providerRequestId": "resp_07469b24cdad49a5016b12efe49bd087d2af7e584de28e95b6", "candidate": CAND, "plan": "plan-d9abbb76a432b6c8",
       "idempotencyKey": "doctrine_b_crest_v1_20261204",
       "references": ["docs/assets/doctrine_b/refs/crest_guide.png (geometry_anchor, the base frame's silhouette with the plate and the emblem's place)",
                      "docs/assets/doctrine_b/refs/b_crest.png (style_anchor, the crest of concept B)", "art/source/ui/windows/doctrine_arch.png (style_anchor)"],
       "prompt": prompt, "kind": "gui_texture", "at": AT}
rev = {"id": "review-ui-windows-doctrine_crest-v1", "out": OUT, "sha256": gen["sha256"], "accepted": True,
       "reviewer": "agent (UI design lane), v1 at full size: a woad name plate in carved walnut with gilt mouldings and scrolled ends, a walnut and gilt acanthus crest over its middle with the top centre left open and transparent, no ring, disc, text or figure; opaque bounds x 15 to 2155, y 44 to 643 of 2172 x 724",
       "kind": "gui_texture", "note": "For gfx/interface/doctrines/UI/grand_doctrine_frame.dds (GFX_grand_doctrine_frame, doctrines_view.gui grand_doctrine_button), written by the kit engine (data/ui/kit.json).", "at": AT}
with open(f"{S}/crest_prov.jsonl", "w", encoding="utf8", newline="") as f:
    for l in (gen, rev):
        f.write(json.dumps(l, ensure_ascii=False, separators=(",", ":")) + "\n")
print("crest installed", gen["sha256"])
