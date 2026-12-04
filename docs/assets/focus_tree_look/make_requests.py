"""Writes docs/assets/focus_tree_look/prompts/requests.json: the request bodies for the focus tree's exclusive link set (three
options) and its backdrop (fourteen options), ready for hoi4.image_interface (provider chatgpt_login, gpt-6-luna) the minute the
image hold lifts (docs/plans/assets_bulk/HOLD.json). The owner, 4 December 2026, on a render of Drak's tree: "i don't like the
renderer background, and also the mutually exclusive focuses, the line in-between is invisible."

The game facts the briefs follow:
- The tree's ground is the "tree" window's background in interface/nationalfocusview.gui, today the shared GFX_zin_kit_ground
  (a 512 tile, the woven navy grid). The focus tree gets a sprite of its own: one painted picture laid across the window, so each
  backdrop is one whole painting at 2048 x 1152, not a tile (a tile repeats and the owner refused parallel-line grounds, K198).
- On it: round gilt-framed badges about 80 px across with walnut name plaques, joined by gold lines 2 px wide. The backdrop must
  keep both clear: dark to middle values, low contrast, no strong shapes, no lines running parallel, no grid, no cloth.
- The exclusive link: GFX_focus_link_exclusive (three 32 x 32 frames: the middle mark, the left end, the right end) over the line
  GFX_focus_exclusive_line1 or line2 (four 16 x 16 frames, stretched by the engine to the pair's width). The line must be even
  along its length, since the engine stretches it; the mark and the ends must read at 32 px.
Usage: python make_requests.py (from the repository root)
"""
import json

LINK_T = ("An ornament for a game interface, straight on, flat front view, on a fully transparent background, laid out exactly as the "
          "geometry guide (reference 1): at the left and right ends a small {end}, each pointing outward; between them a straight "
          "horizontal band {band}, perfectly even along its whole length, with only straight lengthwise edges and nothing repeating "
          "along it, since the game stretches it to any length; in the middle, standing over the band, {mark}. Bold clear silhouettes "
          "that still read when the whole is shrunk to 128 x 32 pixels on a dark ground: a fine dark outline, bright gilt highlights, "
          "a strong crimson. Painted in the manner of the style references (carved walnut and warm gilt of a late-medieval altarpiece)."
          "\n\nRequirements: no text, no letters, no numbers, no round frame, no disc, no medallion, no modern objects, no glow.")
LINKS = {
    "link_a": dict(end="gilt spearhead finial", band="of crimson lacquer edged above and below with a thin bright gilt moulding",
                   mark="a crimson enamel lozenge (a diamond, point up) with a bright gilt rim, two small crossed gilt swords across it"),
    "link_b": dict(end="gilt arrowhead", band="of polished gilt with a dark crimson core running along its middle",
                   mark="a small gilt heater shield, its face parted down the middle, crimson on one side and black on the other"),
    "link_c": dict(end="gilt trefoil finial", band="of dark burnished iron with a bright gilt edge above and below",
                   mark="two gilt axe-heads set back to back with a cut crimson gem between them"),
}

BACK_T = ("A full-screen backdrop for the national focus tree of a medieval-fantasy strategy game, painted, seen straight on, edge to "
          "edge: {subject}. It lies behind a tree of small round gilt-framed badges with walnut name plaques, joined by thin gold lines "
          "two pixels wide, so it stays calm: {tone}; low contrast, no strong shapes, no bright spots, fine sparse detail, nothing that "
          "reads as lines running parallel across it, no grid, no woven or cloth texture, no repeating pattern. Painted in the manner "
          "of the style reference, an old master's ink and wash. The edges may darken a little; no frame and no border."
          "\n\nRequirements: no text, no letters, no numbers, no signature; no figures; no modern objects; a believable late-medieval world.")
BACKS = {
    "ground_01_umber_chart": ("dark umber vellum carrying a hand-drawn old chart in faint sepia ink: a few inked hills drawn as little "
                              "humps, a winding river and a stretch of coast, worn and faded like a well-used map", "dark warm umber, the ink barely darker than the vellum"),
    "ground_02_night_chart": ("deep night-blue vellum with a faint drawing in silvery-grey ink of distant mountain ranges and a few "
                              "small stars above them, like a star chart", "dark cool blue, the ink only a little lighter than the ground"),
    "ground_03_dusk_wash": ("a smoky charcoal-brown ink wash of a distant range of mountains in layered washes, fading into mist "
                            "toward the bottom, at dusk", "dark charcoal and brown, the farthest ridges only faintly lighter"),
    "ground_04_oxblood_binding": ("the dark oxblood leather of an old book's cover, a faint blind-tooled interlace border pressed into "
                                  "the leather near the edges, the middle worn smooth", "dark red-brown, the tooling only a shadow"),
    "ground_05_walnut_board": ("one wide dark walnut board with soft polished grain flowing gently, a faint carved moulding near the "
                               "edges", "dark warm brown, the grain soft and low"),
    "ground_06_dark_stone": ("a single smooth face of dark stone with faint mineral veins and soft weathering", "dark grey-brown, the veins barely visible"),
    "ground_07_green_vellum": ("dark green-black vellum with faint gilt illumination of curling vines in the four corners only, the "
                               "middle empty", "very dark green, the gilt corners dim"),
    "ground_08_marbled_endpaper": ("a deep indigo and umber marbled endpaper of an old book, the marbling in very soft wide swirls", "dark indigo and umber, the swirls soft and low"),
    "ground_09_lacquer": ("an old dark brown lacquered tabletop, softly worn, with a deep warm sheen", "dark bronze-brown, the sheen subdued"),
    "ground_10_compass_vellum": ("black-brown vellum with a faint large compass rose off to one side and a few rhumb lines radiating "
                                 "from it in faded red and brown ink", "very dark brown, the ink faded and thin"),
    "ground_11_night_clouds": ("dusky blue-grey ink-wash banks of cloud in a night sky, soft and drifting", "dark blue-grey, the clouds only slightly lighter"),
    "ground_12_foxed_parchment": ("ancient dark parchment with faded brown stains and foxing, deeply aged", "very dark sepia, the stains soft"),
    "ground_13_inked_forest": ("a deep umber ink wash with a line of tall inked trees along the lower edge only, fading up into darkness, "
                               "drawn like the trees of an old storybook map", "dark umber, the trees a little darker than the ground"),
    "ground_14_woad_flourish": ("deep woad-blue vellum with faint gold-ink flourishes in the four corners only, the middle plain", "dark woad blue, the gold flourishes dim"),
}

GUIDE = "docs/assets/focus_tree_look/refs/exclusive_link_guide.png"
reqs = []
for key, v in LINKS.items():
    reqs.append({"family": "gui_texture", "feature_slug": "focus_tree_look", "asset": f"exclusive_{key}", "canvas": [1536, 384],
                 "texture_kind": "frame", "provider": "chatgpt_login", "model": "gpt-6-luna", "style_mode": "replace",
                 "references": [{"path": GUIDE, "role": "geometry_anchor"},
                                {"path": "docs/assets/doctrine_b/refs/b_crest.png", "role": "style_anchor"},
                                {"path": "art/source/ui/windows/doctrine_arch.png", "role": "style_anchor"}],
                 "brief": LINK_T.format(**v), "approve": True, "idempotency_key": f"focus_tree_look_{key}_v2_20261204"})
for key, (subject, tone) in BACKS.items():
    reqs.append({"family": "gui_texture", "feature_slug": "focus_tree_look", "asset": key, "canvas": [2048, 1152],
                 "texture_kind": "background", "provider": "chatgpt_login", "model": "gpt-6-luna", "style_mode": "replace",
                 "references": [{"path": "docs/assets/doctrine_b/refs/b_panel_foot.png", "role": "style_anchor"}],
                 "brief": BACK_T.format(subject=subject, tone=tone), "approve": True, "idempotency_key": f"focus_tree_look_{key}_v2_20261204"})
with open("docs/assets/focus_tree_look/prompts/requests.json", "w", encoding="utf8", newline="\n") as f:
    json.dump(reqs, f, ensure_ascii=False, indent=1)
print(len(reqs), "requests")
