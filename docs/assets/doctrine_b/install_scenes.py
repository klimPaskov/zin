"""Install doctrine B's ten track scenes: cover-fit each accepted candidate to 926x1699 into
art/source/ui/windows/doctrine_track_<key>.png, update military_ui.json picture hashes and write
provenance lines (generation and review) to a scratch file for the temp-index commit.
Run from the repository root: python install_scenes.py <scratch>"""
import hashlib, json, re, sys
from PIL import Image

S = sys.argv[1]
W, H = 926, 1699
AT = "2026-12-04T16:40:00.000Z"
SRC = "docs/assets/doctrine_b/source_png"
# key, version, request id, plan, accepted, review note
SCENES = [
    ("foot", 1, "resp_007e4b8bd4cd34c0016b12e3783fe887d2bbb19e1d3a1f8a45", "plan-bd30cdab54072c79", True, "a deep shield wall of helmeted spearmen behind kite shields, plain pennons; sky clear in the upper quarter"),
    ("siege", 1, "resp_0548ea27b616bcd1016b12e499fd0087d280cbad4837003f65", "plan-6b0b20ef4777238f", True, "a trebuchet loaded by its crew, a siege tower and a walled town beyond; centre calm"),
    ("mounted", 1, "resp_031b627407f2c14e016b12e65c860887d2b41372b2fa5dc93f", "plan-97042a106f8ac6b3", False, "rejected: horsed lancers only, the Kin riders on stag and boar that the track shows are missing"),
    ("command", 1, "resp_0cf12f92d307fa9f016b12e6e610b087d28cbd9c0f82380f40", "plan-7054d42cea05ac12", True, "captains over a campaign map in a pavilion, the camp through the open flaps"),
    ("mounted", 2, "resp_0a95e603e7fb0b3d016b12e7af2cf487d2960527b814ab8be0", "plan-6d118238b944c122", True, "lancers charging with a rider on a great stag and one on a tusked boar, dust rising; upper third pale"),
    ("galleys", 1, "resp_014c42ab22c6da98016b12e81cc59087d292709b29da10ded3", "plan-6629fb700e25d5f7", True, "oared galleys in line abreast with rams, a cliffed coast behind; crested helmets read as an old southern people, no modern object"),
    ("warships", 1, "resp_04a710404d0b2405016b12e8dfcc2487d2ba43a712fe4cd6a7", "plan-9374ef121001bd7e", True, "two high-castled warships at the edges under square sails, archers on the castles, the centre open sea and haze"),
    ("raiders", 1, "resp_0beb21da1644ae0c016b12e947873087d2826f06dde2d40651", "plan-3b63bc51f6d8f493", False, "rejected: drew a carved walnut and gilt frame round the scene (the style-anchor line read as a frame request)"),
    ("raiders", 2, "resp_0ce9bf55bccbed79016b12e9c3c5fc87d293496b3bfe992418", "plan-dcb28c572cf79e59", True, "frameless: beached raiding ships at dawn, raiders with axes and round shields up the shingle; sail device invented knotwork"),
    ("sea_lanes", 1, "resp_054895dea4e281a5016b12ea223c9487d2ac3bf9b727959c0f", "plan-b9b73ce09c178c37", True, "a convoy of cogs with an escort, a lighthouse on a headland and a chained harbour beyond"),
    ("dragons", 1, "resp_031d53948e43d400016b12eabaeea087d2bc9fde622a7eb4cc", "plan-932855b1941a472d", True, "two riderless dragons over jagged peaks in the lower half, the upper half pale haze"),
    ("griffins", 1, "resp_031306a4794cb4cd016b12eb3cb3d087d2a174e40a1b7192a8", "plan-5be6446ab38d6b8d", True, "three griffin riders with levelled lances high over a sea cliff with a watchtower; the riders sit high, so the render must show them clear of the name plate"),
]


def sha(path):
    return hashlib.sha256(open(path, "rb").read()).hexdigest()


def prompt_of(key, v):
    t = open(f"docs/assets/doctrine_b/prompts/doctrine_track_{key}-v{v}.md", encoding="utf8").read()
    m = re.search(r"## Prompt\n\n(.*?)(?:\n## |\Z)", t, re.S)
    return m.group(1).strip()


def cover(im):
    s = max(W / im.width, H / im.height)
    w, h = round(im.width * s), round(im.height * s)
    im = im.resize((w, h), Image.LANCZOS)
    x, y = (w - W) // 2, (h - H) // 2
    return im.crop((x, y, x + W, y + H))


lines, hashes = [], {}
for key, v, rid, plan, ok, note in SCENES:
    cand = f"{SRC}/doctrine_track_{key}-v{v}.png"
    out = f"art/source/ui/windows/doctrine_track_{key}.png"
    gid = f"ui-windows-doctrine_track_{key}-b{v}"
    old = sha(out)
    gen = {"id": gid, "out": out if ok else cand, "sha256": None, "candidateSha256": sha(cand), "model": "gpt-6-luna",
           "provider": "chatgpt_login", "providerRequestId": rid, "candidate": cand, "plan": plan,
           "idempotencyKey": f"doctrine_b_scene_{key}_v{v}_20261204",
           "references": [f"art/source/ui/windows/doctrine_track_{key}.png (subject_anchor, the earlier faded plate, sha256 {old})",
                          "docs/assets/doctrine_b/refs/b_panel_foot.png (style_anchor)"],
           "prompt": prompt_of(key, v), "kind": "gui_texture", "at": AT}
    if ok:
        im = Image.open(cand).convert("RGB")
        cover(im).save(out, optimize=True)
        hashes[key] = sha(out)
        gen["sha256"] = hashes[key]
        gen["processing"] = f"cover-fit {im.width}x{im.height} to {W}x{H} (lanczos, centre crop), RGB"
    else:
        gen["sha256"] = gen.pop("candidateSha256")
    lines.append(gen)
    lines.append({"id": f"review-{gid}", "out": gen["out"], "sha256": gen["sha256"], "accepted": ok,
                  "reviewer": f"agent (UI design lane), v{v} at full size beside its pair: {note}",
                  "kind": "gui_texture",
                  "note": f"Doctrine B track scene for GFX_zin_doctrine_track_{key} (data/ui/military_ui.json pictures), shown inside GFX_zin_doctrine_arch." if ok else "Not installed.",
                  "at": AT})

with open(f"{S}/scene_prov.jsonl", "w", encoding="utf8", newline="") as f:
    for l in lines:
        f.write(json.dumps(l, ensure_ascii=False, separators=(",", ":")) + "\n")

p = "tools/content/data/ui/military_ui.json"
t = open(p, encoding="utf8", newline="").read()
for key, h in hashes.items():
    t, n = re.subn(r'("art": "ui/windows/doctrine_track_' + key + r'\.png",\s*"sha256": ")[0-9a-f]{64}"', r"\g<1>" + h + '"', t)
    assert n == 1, key
open(p, "w", encoding="utf8", newline="").write(t)
print(json.dumps(hashes, indent=1))
