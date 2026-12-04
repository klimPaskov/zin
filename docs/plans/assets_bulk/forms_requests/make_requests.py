import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
REFS = ["art/source/ui/reskin/icons-ideologies.png#crown", "art/source/ui/reskin/icons-ideologies.png#temple",
        "art/source/ui/reskin/icons-ideologies.png#wild", "art/source/ui/reskin/icons-ideologies.png#shadow"]  # cells to be cut out by the lead; coordinates pending
STYLE = ("One painted object of bronze, gold and old metal, lit from the upper left, on a transparent ground with no frame, "
         "in the same family and finish as the four reference emblems. No crosses, no real-world symbols, no readable text, no fleur-de-lis.")
EMBLEMS = {
    "council": "A ring of equal seals or keys on one cord, the marks of several equal houses; no crown.",
    "kinship": "A silver circlet of leaves with a pale star-stone set in its centre.",
    "warhost": "A war horn of bone and hide hung with trophies and painted marks. Its silhouette must read clearly as a war horn, not a plain horn.",
    "grave": "A tomb-key of bone and grave-bronze, ash-grey, with a faint cold light. It must not read as an oil lamp; no lamp shape.",
}
emb = []
for form, subject in EMBLEMS.items():
    body = {"tool": "mcp__hoi4_imagegen__hoi4_image_interface", "family": "gui_texture",
            "asset": form, "feature_slug": "ideology_redesign", "canvas": [264, 272],
            "output": "art/source/ui/forms/" + form + ".png",
            "brief": f"{subject} {STYLE} Transparent PNG, 264 wide by 272 high, the object filling the height like the four reference emblems (each cell is 66 by 68).",
            "references": [{"path": p, "role": "style_anchor"} for p in REFS],
            "idempotency_key": f"assets-bulk-ideology-emblem-{form}-v1", "processing": "transparent icon trimmed and fitted to 264x272", "approve": None}
    emb.append((f"emblem_{form}", body))
FLAG_SPECS = [
    ("AEN", "temple", "Aenor", "men", "a lake-crown of pale gold within a sanctuary banner, the sign of its faith set above the charge", "pale and gold tinctures, a sanctuary banner"),
    ("MAG", "temple", "Lyralora", "elves", "a spiral knot of its forest faith under a bright sanctuary arch", "pale green and gold tinctures, a sanctuary banner"),
    ("HIR", "warhost", "Hirolon", "giants", "a war banner with a giant's stone-axe painted and trophies hung from the staff", "rough cloth, painted and stitched marks, trophies hung from it"),
    ("BRR", "warhost", "Burrikkrit", "orcs", "a war banner with a painted orc war-mark and tusks stitched across the field", "rough hide, painted marks, trophies hung from it"),
    ("WOR", "council", "Worshipdom", "men", "a ring of equal marks set in a circle on the field, each a house's sign", "sober tinctures, a banner of many hands"),
    ("OLO", "shadow", "Olodor", "men", "the realm's own wolf-mark on a field fouled and darkened by a dark mark, still recognisable", "black and blood tinctures"),
    ("MUS", "crown", "Mustnom", "orcs", "the realm's war-mark crowned on a ruler's field, regalia beside it", "rich heraldic tinctures, the most formal of its banners"),
    ("GOF", "kinship", "God Forest", "elves", "lineage marks of the elder kin set among silver leaves", "silver, green and starlight tinctures, fine and calm"),
    ("RHA", "wild", "Rhachia", "men", "clan marks in bands across a worn field", "earth and dye tinctures, cloth that looks woven and worn"),
    ("PUV", "grave", "Puvulan", "the_dead", "the realm's own sign carved as if on a tomb, barrow signs beside it", "bone, ash and grave-earth tinctures"),
]
flags = []
for tag, form, realm, people, charge, manner in FLAG_SPECS:
    body = {"tool": "mcp__hoi4_imagegen__hoi4_image_flag", "family": "flag", "asset": f"{tag}_{form}",
            "feature_slug": "ideology_redesign",
            "brief": (f"One national flag for a medieval-fantasy strategy game: the {form.capitalize()} flag of {realm}, a realm of {people.replace('_', ' ')}. "
                      f"The flag: {charge}. Manner: {manner}. Flat even colours exactly as named, edge to edge: no glow, halo, light rays or vignette, "
                      "no black where another colour is named. A full rectangle, no pole or setting, no land symbols, no crosses or crossed objects, no fleur-de-lis, no readable text. "
                      "The same realm's banner, recognisable beside its start flag, set out by the form."),
            "references": [], "idempotency_key": f"assets-bulk-flag-{tag}_{form}-v1", "approve": None}
    flags.append((f"flag_{tag}_{form}", body))
order = [n for n, _ in emb] + [n for n, _ in flags]
for name, body in emb + flags:
    with open(os.path.join(HERE, name + ".json"), "w", encoding="utf-8", newline="") as fh:
        json.dump(body, fh, ensure_ascii=False, indent=2)
        fh.write("\n")
with open(os.path.join(HERE, "ORDER.txt"), "w", encoding="utf-8", newline="") as fh:
    fh.write("\n".join(order) + "\n")
with open(os.path.join(HERE, "TOOL.txt"), "w", encoding="utf-8", newline="") as fh:
    fh.write("emblem_*: mcp__hoi4_imagegen__hoi4_image_interface, family gui_texture, canvas [264,272] transparent PNG at art/source/ui/forms/<form>.png (the four 66x68 cells, scaled to the object filling the height). Family choice to be confirmed by the assets lead.\n")
    fh.write("flag_*: mcp__hoi4_imagegen__hoi4_image_flag, family flag, canvas 82x52 ladder.\n")
print(len(order), "requests written")
