"""Point the map chrome E sheet's generation line (ui-map_chrome-chrome_e_sheet-v1 in art/source/provenance.jsonl) at the copy of
its subject reference under docs/assets/ (the same bytes), so the asset gate no longer finds a reference outside art/source.
Run from the repository root after zin-build's apply (art/source stays untouched under a running build):
python docs/assets/map_chrome_e/fix_prov_ref.py"""
import hashlib
OLD = '"docs/plans/interface_r3/lane_a/concept_map_chrome_c-v1.jpg (subject_anchor)"'
NEW = '"docs/assets/map_chrome_e/refs/concept_map_chrome_c-v1.jpg (subject_anchor)"'
a = open("docs/plans/interface_r3/lane_a/concept_map_chrome_c-v1.jpg", "rb").read()
b = open("docs/assets/map_chrome_e/refs/concept_map_chrome_c-v1.jpg", "rb").read()
assert hashlib.sha256(a).digest() == hashlib.sha256(b).digest()
p = "art/source/provenance.jsonl"
t = open(p, encoding="utf8", newline="").read()
lines = t.split("\n")
hits = [i for i, l in enumerate(lines) if l.startswith('{"id":"ui-map_chrome-chrome_e_sheet-v1",') and OLD in l]
assert len(hits) == 1, hits
lines[hits[0]] = lines[hits[0]].replace(OLD, NEW)
open(p, "w", encoding="utf8", newline="").write("\n".join(lines))
print("chrome E sheet reference moved to", NEW)
