"""Builds the painted redraw requests for the 171 held men's rulers (owner answer 391, commit 5b6ec7f53).

Each held ruler's original k285_rulers prompt (rulers_slice*.json, rulers_t3_slice*.json, rulers_t3_redraw_vid.json) carries
his subject: age, face, marks, dress, object and backdrop. The shared boilerplate sentences of those prompts (the photo-leaning
style lines, the modern-grooming ban, the generic closing) are dropped; the subject sentences are kept, and the painted manner,
the scene of his own, the two style anchors and the crop closing are written in. Output: painted_rulers_requests/<tag>.json
(lowercase tag, key k391_painted_ruler_<tag>-v1), ordered by the roster (rulers_queue.json) first, then the T3 queue, then the rest.

    python -B docs/plans/assets_bulk/men_pools/build_painted_rulers_requests.py
"""
import collections
import glob
import json
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", "..", "..", ".."))
OUT = os.path.join(HERE, "painted_rulers_requests")
HELD_FILE = os.path.join(HERE, "painted_rulers_held_tags.txt")

ANCHORS = [
    {"path": "art/source/portraits/v5/aenor_court/zin_aenor_hadrel.png", "role": "style_anchor"},
    {"path": "art/source/portraits/v5/aenor_fall/zin_otesel_orsel.png", "role": "style_anchor"},
]
ANCHOR_NOTE = ("The two style anchors set the painting style only, not the costume, the face or the setting: "
               "the man's face, age, marks, dress and scene are his own, as described here.")
STYLE = ("Painted medieval-fantasy portrait in ZIN's own painted manner: visible brushwork, simplified planes, a little "
         "stylisation of the features, warm illustrated colour with a painter's hand; never a photograph, never a film still, "
         "no photoreal or glossy skin, no beauty lighting, no model's jaw.")
FACE = ("His face is his own: his age, bone structure, eyes, skin and marks as described; a grave, weary or wary look, "
        "never a smile, never model-handsome; his dress is that of his culture and office.")
SCENE_FALLBACK = ("Behind him a small scene of his own from his realm and office, painted with a few clear shapes and kept "
                  "secondary to the head; no crowd, no second figure.")
CLOSING = ("A head-and-shoulders portrait composed for a 156 by 210 crop: the top of the skull about 6 percent of the picture "
           "height below the top edge, the head from crown to chin about 47 percent of the height, the shoulders run off the "
           "sides and bottom, the face not touching the frame. No text, no border, no watermark, no cross on any crown or "
           "badge, no gun, no spyglass, no monocle, no buttons, no peaked cap.")

# boilerplate sentences of the original prompts (dropped and replaced above)
BOILER_START = (
    "Create one", "Avoid:", "Produce exactly one image", "Painterly finish matching", "The style anchor is for",
    "The head and hair", "No text, no border, no watermark",
)
BOILER_FRAGMENTS = ("style anchor",)
SCENE_TAIL = re.compile(r"(;|,) (it is painted softly and kept simple|painted softly and kept simple)[^.]*\.?$")


def arr(doc):
    if isinstance(doc, list):
        return doc
    for k in ("members", "rulers", "entries", "court", "slices"):
        if isinstance(doc.get(k), list):
            return doc[k]
    return []


def sents(text):
    return [s.strip() for s in re.split(r"(?<=[.!?])\s+(?=[A-Z])", text) if s.strip()]


SCENE_WORDS = re.compile(r"(backdrop|behind|background|no scene|composition|head-and-shoulders)", re.I)
SCENE_CLAUSE = re.compile(r"(?:Backdrop|Background|Behind[^:.]*|Soft backdrop[^:.]*)\s*:\s*([^.]+)")


def is_boiler(s):
    return s.startswith(BOILER_START) or any(f in s for f in BOILER_FRAGMENTS)


def find_scene(prompt):
    """The scene clause of an original prompt ('Backdrop: ...', 'Behind him ...: ...'), without its framing; None if absent."""
    m = SCENE_CLAUSE.search(prompt)
    if not m:
        return None
    body = SCENE_TAIL.sub("", m.group(1).strip()).rstrip(" ,;")
    return body or None


def main():
    held = [t.strip().upper() for t in open(HELD_FILE, encoding="utf8").read().split() if t.strip()]
    assert len(held) == 171, len(held)
    prompts = {}
    sources = ["rulers_slice1.json", "rulers_slice2.json", "rulers_slice3.json"] + \
        sorted(os.path.basename(p) for p in glob.glob(os.path.join(HERE, "rulers_t3_slice*.json"))) + ["rulers_t3_redraw_vid.json"]
    for f in sources:
        for e in arr(json.load(open(os.path.join(HERE, f), encoding="utf8"))):
            t = (e.get("tag") or "").upper()
            if t in held and e.get("prompt"):
                prompts[t] = (f, e["prompt"], e.get("name"), e.get("realm"))
    roster, t3 = {}, {}
    rq = json.load(open(os.path.join(HERE, "rulers_queue.json"), encoding="utf8"))
    for s in rq["slices"]:
        for r in s["rulers"]:
            roster.setdefault(r["tag"].upper(), r)
    for e in json.load(open(os.path.join(HERE, "rulers_t3_queue.json"), encoding="utf8"))["entries"]:
        t3.setdefault(e["tag"].upper(), e)
    order = [t for t in roster if t in held] + [t for t in t3 if t in held and t not in roster] + \
        [t for t in held if t not in roster and t not in t3]
    order = list(dict.fromkeys(order))
    assert len(order) == 171, len(order)

    os.makedirs(OUT, exist_ok=True)
    report = []
    for idx, t in enumerate(order, 1):
        if t not in prompts:
            report.append(f"{t}: NO PROMPT")
            continue
        src, prompt, name, realm_p = prompts[t]
        r = roster.get(t) or {}
        e3 = t3.get(t) or {}
        realm = r.get("realm") or e3.get("realm") or realm_p
        # the original backdrop and composition sentences are dropped: they restrict the picture to a plain backdrop
        subject = [s for s in sents(prompt) if not is_boiler(s) and not SCENE_WORDS.search(s)]
        content = find_scene(prompt)
        scene = (f"Behind him, his own small scene: {content}, painted with a few clear shapes and kept secondary to the "
                 f"head; no crowd, no second figure." if content else SCENE_FALLBACK)
        lead = (f"Create one Hearts of Iron IV leader portrait of one human man, a real human face, of the realm of "
                f"{realm}." if realm else "Create one Hearts of Iron IV leader portrait of one human man, a real human face.")
        parts = [lead] + subject + [FACE, scene, STYLE, ANCHOR_NOTE, CLOSING]
        brief = " ".join(p for p in parts if p)
        tag = t.lower()
        req = {
            "family": "leader_portrait", "provider": "chatgpt_login", "model": "gpt-6-luna",
            "feature_slug": "k391_painted_rulers", "asset": f"ruler_{tag}", "approve": True,
            "idempotency_key": f"k391_painted_ruler_{tag}-v1", "brief": brief, "references": ANCHORS,
        }
        with open(os.path.join(OUT, f"{tag}.json"), "w", encoding="utf8", newline="\n") as f:
            json.dump(req, f, ensure_ascii=False, indent=1)
            f.write("\n")
        report.append(f"{idx:03d} {tag} realm={'yes' if realm else 'MISSING'} subject_sentences={len(subject)} src={src}")
    built = [t.lower() for t in order if t in prompts]
    with open(os.path.join(OUT, "ORDER.txt"), "w", encoding="utf8", newline="\n") as f:
        f.write("\n".join(built) + "\n")
    print("\n".join(report))


if __name__ == "__main__":
    main()
