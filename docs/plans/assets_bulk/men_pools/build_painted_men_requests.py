"""Builds the painted redraw requests for the rest of the men's pools (owner answers 378, 391, 397; k397_painted_men).

Sources, in order: Aenor's fall men (aenor_fall_<house>.json, the old prompts; the requests in aenor_fall_requests/ carry the
same briefs), the k285 culture pools (<culture>.json records, human men only, redraws overriding the base record member),
then the court men (court_slice1..3.json, court_queue.json). Each man keeps his own subject sentences (face, age, build, hair,
marks, dress, held object); the photo-leaning style lines and the shared backdrop framing are dropped; he gets his own small
scene from his realm, and a light phrase where the scene has none. Anchors come from the rotation in painted_pairs_lib.py.
Outputs: painted_men_requests/<set>/<member>.json, <set>/ORDER.txt and painted_men_requests/ORDER.txt (the sets in order).

    python -B docs/plans/assets_bulk/men_pools/build_painted_men_requests.py
"""
import glob
import json
import os
import re
import sys
from collections import Counter, defaultdict

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import painted_pairs_lib as L  # noqa: E402

OUT = os.path.join(HERE, "painted_men_requests")
SLUG = "k397_painted_men"

STYLE = ("Painted medieval-fantasy portrait in ZIN's own painted manner: visible brushwork, simplified planes, a little "
         "stylisation of the features, warm illustrated colour with a painter's hand; never a photograph, never a film still, "
         "no photoreal or glossy skin, no beauty lighting, no model's jaw.")
ANCHOR_NOTE = ("The two style anchors set the painting style only, not the costume, the face or the setting: "
               "the man's face, age, marks, dress and scene are his own, as described here.")
FACE = ("His face is his own: his age, bone structure, eyes, skin and marks as described; a grave, weary or wary look, "
        "never a smile, never model-handsome; his dress is that of his culture and office.")
CLOSING = ("A head-and-shoulders portrait composed for a 156 by 210 crop: the top of the skull about 6 percent of the picture "
           "height below the top edge, the head from crown to chin about 47 percent of the height, the shoulders run off the "
           "sides and bottom, the face not touching the frame. No text, no border, no watermark, no cross on any crown or "
           "badge, no gun, no spyglass, no monocle, no buttons, no peaked cap.")
LIGHTS = ["evening light", "grey morning light", "low noon sun", "lamplight through a doorway", "rain-light",
          "pale dawn light", "dusk", "bright midday light"]
ORNAMENTS = ["a bone toggle carved with a river sign", "an iron ring on a thong", "a wooden tally-token",
             "a knotted brass ring", "a horn disc", "a fish-scale pin", "a bronze boar tooth", "a braided cord with a clay bead"]

# boilerplate of the old prompts, dropped (the new framing is written in above)
BOILER_RE = re.compile(
    r"^(Naturalistic|Painterly|Painted|Modern grooming|No smile|No buttons|No second figure|No text|A head-and-shoulders"
    r"|Head-and-shoulders|Avoid|Produce exactly|The style|Style|Painterly finish|Head and hair|The head and hair|Make|Keep)"
    r"|style reference|style anchor|style anchors|grooming|photograph|film still|model's jaw|crop|composition|top edge"
    r"|picture height|second figure|named setting|setting must|nothing goofy|^Create one|band of air|top of the skull"
    r"|head and shoulders|head-and-shoulders|upper half|not touching the frame|face not touching|held object small"
    r"|^Frame him|^Not smiling|not a handsome|no modern clothing|no lettering|one man only|not a recreation"
    r"|no workshop|no wide scene|in the painted style|not a film still|not a photograph|a new individual"
    r"|whole body|two arms|two legs|two feet|full-length|full figure|whole figure|standing whole"
    r"|where the description does not state|no other|named in|the scene above|scene above names|his description"
    r"|the description|backdrop is|the place named|Only his head|only a small soft shape|His head stays"
    r"|in front of the backdrop|head stays the clearest", re.I)
SCENE_RE = re.compile(r"^(Behind him|Behind|Backdrop|Background|Soft backdrop|Painted backdrop|Setting|A soft backdrop)", re.I)
FEMALE_RE = re.compile(r"\b(a woman|a female|the woman|a girl|a young woman|she is|she has|she wears|she holds|her hair|her face|her own|her eyes|her husband|her brow)\b", re.I)
NONHUMAN_FILES = {"sunhot_western_sun_elves_male", "troll_tribes_trolls_male", "veshazel_court_demons_male",
                  "wall_delvers_dwarves_male", "wild_holds_orcs_male", "hill_giants", "kilinti_ents"}
AENOR_HOUSES = ["arcedor", "avenora", "eronola", "leimon", "merandor", "parim", "torenor"]
INSTALLED = {"zin_aenor_hadrel", "zin_otesel_orsel", "zin_dolard_derrin", "ruler_draneras_behind", "zin_nolkesir_cormel",
             "ruler_lumesul_behind", "zin_maelekaer_sandrel", "zin_merandor_irvel", "zin_korel_lomar", "zin_vurnel_halric"}
REPORT = []
# per-man scene clauses, keyed "<set>/<member>" (painted_men_scenes.json; a man without an entry keeps the prompt's scene)
SCENES_FILE = os.path.join(HERE, "painted_men_scenes.json")
SCENES = json.load(open(SCENES_FILE, encoding="utf8")) if os.path.exists(SCENES_FILE) else {}


def rd(name):
    return json.load(open(os.path.join(HERE, name), encoding="utf8"))


def sents(text):
    return [s.strip() for s in re.split(r"(?<=[.!?])\s+(?=[A-Z])", text) if s.strip()]


def asset_of(m):
    cand = m.get("candidate_id") or ""
    if cand:
        a = re.sub(r"-v\d+$", "", cand).split(".")[-1]
        a = re.sub(r"^court_", "", a)
        if a:
            return a
    return m.get("id") or m.get("tag", "").lower()


def subject_text(prompt):
    """The subject sentences of an old prompt (boilerplate, framing and the shared backdrop dropped) and its own scene clause."""
    text = prompt.split("## Prompt", 1)[1] if "## Prompt" in prompt else prompt
    lead = re.match(r"^\s*(Create one[^:]{0,400}?|Head-and-shoulders portrait[^:]{0,400}?|A painted[^:]{0,200}?):\s+", text)
    if lead:
        text = text[lead.end():]
    out, scene = [], None
    for s in sents(text.strip()):
        s = re.sub(r"^His description:\s*", "", s)
        s = re.sub(r"^Pose and held object:\s*", "He is ", s)
        m_pre = re.match(r"^(Dress|Held)\s*:\s*(.*)$", s)
        if m_pre:
            verb = "wears" if m_pre.group(1) == "Dress" else "holds"
            body = m_pre.group(2).rstrip(".")
            if not body:
                continue
            s = f"He {verb} {body[0].lower() + body[1:]}."
        if SCENE_RE.search(s) or re.search(r"\b(backdrop|background)\b", s, re.I):
            body = s.split(":", 1)[1] if ":" in s else s
            body = re.sub(r"^(Behind him|Behind|Backdrop|Background|Soft backdrop|Painted backdrop|Setting|A soft backdrop|"
                          r"Plain backdrop|Plain background)\s*(of his land|of his realm)?\s*,?\s*", "", body.strip(), flags=re.I)
            body = re.sub(r"\s*(filling the picture[^.]*|on both sides of his head)", "", body)
            body = re.sub(r",?\s*painted softly.*$", "", body).rstrip(". ")
            if scene is None and len(body) > 12 and not BOILER_RE.search(body):
                scene = body
            continue
        if BOILER_RE.search(s):
            continue
        if s.endswith(":"):
            s = s[:-1] + "."
        out.append(s)
    if out and out[0][0].islower():
        out[0] = "He is " + out[0]
    if out and not out[0][0].isupper():
        out[0] = out[0][0].upper() + out[0][1:]
    return out, scene


def build_brief(prompt, realm, idx, scene_fallback, scene_override=None):
    subj, scene = subject_text(prompt)
    if scene_override:
        scene = scene_override
    elif not scene:
        scene = scene_fallback
        REPORT.append(("scene_fallback", realm))
    if not any(w in scene.lower() for w in ("light", "dusk", "dawn", "noon", "dark", "gloom", "sun", "rain", "moon", "lamp")):
        scene = f"{scene}, in {LIGHTS[idx % len(LIGHTS)]}"
    scene_s = (f"Behind him, his own small scene: {scene}, painted with a few clear shapes and kept secondary to the head; "
               f"no crowd, no second figure.")
    lead = (f"Create one Hearts of Iron IV leader portrait of one human man, a real human face, of the realm of {realm}."
            if realm else "Create one Hearts of Iron IV leader portrait of one human man, a real human face.")
    return " ".join([lead] + subj + [FACE, scene_s, STYLE, ANCHOR_NOTE, CLOSING]), subj


def is_male_human(prompt, stem):
    if stem in NONHUMAN_FILES or "female" in stem:
        return False
    if prompt.startswith("Anatomy first"):
        return False
    return not FEMALE_RE.search(prompt)


def gather():
    sets = []  # (set_name, realm_default, [member dicts with asset, prompt, realm, n])
    # 1. Aenor's fall, by house
    for h in AENOR_HOUSES:
        d = rd(f"aenor_fall_{h}.json")
        mem = []
        for m in d["members"]:
            if m["id"] in INSTALLED:
                REPORT.append(("skip_installed", m["id"]))
                continue
            if not is_male_human(m.get("prompt", ""), h):
                REPORT.append(("skip_not_male_human", f"aenor {h} {m['id']}"))
                continue
            mem.append({"asset": asset_of(m) if m.get("candidate_id") else m["id"], "prompt": m["prompt"],
                        "realm": m.get("realm") or h, "n": m["n"]})
        sets.append((f"aenor_fall_{h}", mem))
    # 2. k285 culture pools
    queue = rd("queue.json")["queue"]
    stems_in_queue = [q["culture"] for q in queue]
    files = sorted(os.path.basename(p)[:-5] for p in glob.glob(os.path.join(HERE, "*.json")))
    skip_names = {"queue", "court_queue", "nonhuman_queue", "women_queue", "rulers_queue", "rulers_t3_queue", "painted_anchors",
                  "painted_anchor_pairs", "aenor_fall_queue"}
    pool_files = []
    for stem in stems_in_queue + files:
        if stem in pool_files or stem in skip_names or stem.startswith(("aenor_", "rulers_", "court_", "painted", "nonhuman")):
            continue
        if not os.path.exists(os.path.join(HERE, stem + ".json")):
            continue
        if stem.endswith("_redraw"):
            continue
        pool_files.append(stem)
    for stem in pool_files:
        base = rd(stem + ".json")
        members = {}
        for m in base.get("members", []):
            members[m.get("n")] = m
        rd_name = stem + "_redraw"
        if os.path.exists(os.path.join(HERE, rd_name + ".json")):
            for m in rd(rd_name + ".json").get("members", []):
                members[m.get("n")] = m
        mem = []
        for n, m in members.items():
            if not m.get("prompt"):
                continue
            if not is_male_human(m["prompt"], stem):
                REPORT.append(("skip_not_male_human", f"{stem} {n}"))
                continue
            a = asset_of(m)
            if a in INSTALLED:
                REPORT.append(("skip_installed", a))
                continue
            realm = m.get("realm") or stem.replace("_", " ")
            mem.append({"asset": a, "prompt": m["prompt"], "realm": realm, "n": n if n is not None else len(mem) + 1})
        if mem:
            sets.append((stem, mem))
    # 3. court men
    court = []
    seen = set()
    for f in ["court_slice1.json", "court_slice2.json", "court_slice3.json"]:
        if not os.path.exists(os.path.join(HERE, f)):
            continue
        d = rd(f)
        for m in (d if isinstance(d, list) else d.get("members", [])):
            a = asset_of(m)
            if a in seen:
                continue
            seen.add(a)
            if not is_male_human(m.get("prompt", ""), "court"):
                REPORT.append(("skip_not_male_human", f"court {a}"))
                continue
            if a in INSTALLED:
                continue
            court.append({"asset": a, "prompt": m["prompt"], "realm": m.get("realm") or None, "n": len(court) + 1})
    for sl in rd("court_queue.json")["slices"]:
        for c in sl.get("court", []):
            a = c.get("id") or c.get("tag", "").lower()
            if a in seen or c.get("sex") != "male":
                continue
            seen.add(a)
            text = f"Create one Hearts of Iron IV leader portrait of one human man, a real human face: {c.get('brief', '')}"
            court.append({"asset": a, "prompt": text, "realm": c.get("realm") or None, "n": len(court) + 1})
    if court:
        sets.append(("court", court))
    return sets


def main():
    painted_ruler_assets = set()
    for p in glob.glob(os.path.join(HERE, "painted_rulers_requests", "*.json")):
        if p.endswith(".result-v1.json"):
            continue
        painted_ruler_assets.add(json.load(open(p, encoding="utf8"))["asset"])
    sets = gather()
    os.makedirs(OUT, exist_ok=True)
    top = []
    prev = None
    used_by_realm = defaultdict(set)
    dup = Counter()
    counts = {}
    for set_name, mem in sets:
        set_dir = os.path.join(OUT, set_name)
        os.makedirs(set_dir, exist_ok=True)
        mem = [m for m in mem if m["asset"] not in painted_ruler_assets]
        # duplicate ornament sentences across the set: vary them (heuristic, reported)
        briefs = []
        for i, m in enumerate(mem):
            land = f"of {m['realm']}" if m["realm"] else "of his own land"
            key = f"{set_name}/" + re.sub(r"[^a-z0-9_]", "_", m["asset"].lower())
            brief, subj = build_brief(m["prompt"], m["realm"], i, f"a few clear shapes of the seat and land {land}",
                                      SCENES.get(key))
            briefs.append((m, brief, subj))
        seen_orn = Counter()
        for m, brief, subj in briefs:
            for s in subj:
                if s.startswith(("On his breast", "On his chest", "On his neck")):
                    seen_orn[s] += 1
        varied = 0
        ornament_seen = Counter()
        final = []
        for m, brief, subj in briefs:
            new = brief
            for s in subj:
                if s.startswith(("On his breast", "On his chest", "On his neck")) and seen_orn[s] > 1:
                    ornament_seen[s] += 1
                    if ornament_seen[s] > 1:
                        repl = ("On his breast, pinned on a cord, " + ORNAMENTS[(ornament_seen[s] + m["n"]) % len(ORNAMENTS)]
                                + ".")
                        new = new.replace(s, repl, 1)
                        varied += 1
            final.append((m, new))
        dup[set_name] = varied
        order = []
        for i, (m, brief) in enumerate(final):
            k = L.pick(i, used_by_realm[m["realm"]], prev)
            used_by_realm[m["realm"]].add(k)
            prev = k
            member = re.sub(r"[^a-z0-9_]", "_", m["asset"].lower())
            body = {
                "family": "leader_portrait", "provider": "chatgpt_login", "model": "gpt-6-luna", "feature_slug": SLUG,
                "asset": m["asset"], "approve": True,
                "idempotency_key": f"k397_painted_{set_name}_{member}-v1",
                "brief": brief, "references": L.pair_refs(k),
            }
            with open(os.path.join(set_dir, member + ".json"), "w", encoding="utf8", newline="\n") as f:
                json.dump(body, f, ensure_ascii=False, indent=1)
                f.write("\n")
            order.append(member)
        with open(os.path.join(set_dir, "ORDER.txt"), "w", encoding="utf8", newline="\n") as f:
            f.write("\n".join(order) + "\n")
        top.append(set_name)
        counts[set_name] = len(order)
    with open(os.path.join(OUT, "ORDER.txt"), "w", encoding="utf8", newline="\n") as f:
        f.write("\n".join(top) + "\n")
    print("sets:", counts)
    print("total:", sum(counts.values()))
    print("report:", Counter(r[0] for r in REPORT))
    print("ornament variations:", dict(dup))


if __name__ == "__main__":
    main()
