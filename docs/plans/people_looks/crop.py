"""People looks lane (owner answers 266 and 280): crop the portrait from a full-figure picture.

Answer 280: "The crops must be far enough to not crop and close enough." The rule finds the whole head and frames it, the same way on every picture:

1. YuNet (the face detector of .tools/portrait_crop/face_crop.py) finds the faces; the chosen one lies on the main figure's silhouette (IS-Net,
   the largest subject component), in the top FACE_BAND of its height and its middle columns, so a small man or an animal in the setting, a claw,
   a staff head or a fold low on the body is never taken; the largest such face wins. The crop is never more than MAX_FACE_SPAN face heights tall.
2. The silhouette gives the head's real extent: its top is read over the face's columns widened by 0.6 face heights, up to 3 face heights above
   the face, so horns, crowns, antlers and tall hair count; its width is read from that top down to the eye line within 2.2 face heights of the
   face centre, so wide horns and ears count but shoulders and wings below the eyes do not.
3. The crop has the game's 156:210 shape. Its height is the larger of: the head (top to the chin) over HEAD_SHARE, the head's width with SIDE_MARGIN
   on both sides, and MIN_FACE_SPAN face heights. The head top sits TOP_MARGIN of the crop height below the crop's top edge, the head centred.
   So the whole head with a little margin is always inside, and the face stays large at 156x210.
4. A picture with no face on the figure (a faceless mycid, a skull face) is framed from the silhouette alone: the figure's top, centred on the
   body's axis (the median column of its torso, which spread wings and a raised spear do not move), the highest point within 0.06 of the
   figure's height of that axis as the head's top, a head box 0.26 of the figure's height wide and 0.16 tall, the same margins. crops.json ({"<file stem>": [cx, top, width]}, fractions of the picture) is a recorded manual crop, used only when a
   picture is listed there; a manual crop is a failure of the rule and is reported.

    python -B docs/plans/people_looks/crop.py <full.png> <out.png>
Code only slices; the pixels are the generated picture's.
"""
import json, os, sys
from functools import lru_cache

import numpy as np
from PIL import Image
from scipy import ndimage

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, "..", "..", ".."))
sys.path.insert(0, os.path.join(REPO, ".tools", "portrait_crop"))
import face_crop  # noqa: E402  (YuNet and IS-Net, already vetted with their hashes)

RATIO = 210 / 156
ASPECT = 156 / 210
HEAD_SHARE = 0.58      # the head (top of horns/hair to chin) fills this share of the crop height
TOP_MARGIN = 0.06      # space above the highest point of the head
SIDE_MARGIN = 0.07     # space each side of the head's widest point (horns, ears)
MIN_FACE_SPAN = 2.3    # the crop is at least this many face heights tall
MAX_FACE_SPAN = 3.6    # beyond this the face would be too small to read at 156x210
MIN_FACE_SCORE = 0.40  # below this YuNet fires on horns, skulls and folds (the devil field, answer 280)
FACE_BAND = 0.40      # the face lies in the top 40 per cent of the figure's height
MIN_FACE_SHARE = 0.035  # and is at least this share of the figure's height (a speck in the fire is not a face)


def _main_component(mask):
    labels, count = ndimage.label(mask >= face_crop.MASK_THRESHOLD)
    if not count:
        return None
    sizes = ndimage.sum(np.ones_like(labels), labels, range(1, count + 1))
    return labels == (int(np.argmax(sizes)) + 1)


@lru_cache(maxsize=256)
def measure(path):
    """The head box (left, top, right, chin) and the face height, from the picture at path; None for a manual crop."""
    rgb = np.asarray(Image.open(path).convert("RGB"))
    h, w = rgb.shape[:2]
    body = _main_component(face_crop.silhouette(rgb))
    faces = []
    if body is not None:
        bys, bxs = np.where(body)
        b_top, b_span = int(bys.min()), max(1, int(bys.max()) - int(bys.min()))
        b_left, b_width = int(bxs.min()), max(1, int(bxs.max()) - int(bxs.min()))
    for f in face_crop.detect_faces(rgb):
        if f["score"] < MIN_FACE_SCORE or body is None:
            continue
        cx, cy = int(f["x"] + f["width"] / 2), int(f["y"] + f["height"] / 2)
        # On the figure, in its upper part and its middle columns: a hand, a staff head or a fold low on the body is not the face.
        if not (0 <= cx < w and 0 <= cy < h and body[cy, cx]):
            continue
        if cy > b_top + FACE_BAND * b_span or abs(cx - (b_left + b_width / 2)) > 0.35 * b_width:
            continue
        if f["height"] < MIN_FACE_SHARE * b_span:
            continue
        faces.append(f)
    if faces:
        f = max(faces, key=lambda f: f["width"] * f["height"] * (0.5 + f["score"]))
        fh = f["height"]
        x1, y1, x2, y2 = f["x"], f["y"], f["x"] + f["width"], f["y"] + fh
        cx = (x1 + x2) / 2
        eye_y = (f["eyes"][1] + f["eyes"][3]) / 2
        top, left, right = y1 - 0.15 * fh, x1 - 0.1 * fh, x2 + 0.1 * fh
        if body is not None:
            ry1, ry2 = max(0, round(y1 - 3.0 * fh)), max(1, round(eye_y))
            cols = slice(max(0, round(x1 - 0.6 * fh)), min(w, round(x2 + 0.6 * fh)))
            ys, _ = np.where(body[ry1:ry2, cols])
            if len(ys):
                # The crown: the first row from the top of the window that is joined down to the face without a gap.
                rows = np.zeros(ry2 - ry1, bool)
                rows[np.unique(ys)] = True
                run_top = ry2 - ry1 - 1
                while run_top > 0 and rows[run_top - 1]:
                    run_top -= 1
                top = min(top, ry1 + run_top)
            wide = slice(max(0, round(cx - 1.3 * fh)), min(w, round(cx + 1.3 * fh)))
            _, xs = np.where(body[max(0, round(top)):max(round(top) + 1, round(y1 + 0.25 * fh)), wide])
            if len(xs):
                left = min(left, wide.start + int(xs.min()))
                right = max(right, wide.start + int(xs.max()) + 1)
        eye_x = (f["eyes"][0] + f["eyes"][2]) / 2
        return {"head": (left, max(0.0, top), right, y2), "fh": fh, "face": True, "eye": (eye_x, eye_y)}
    if body is not None:
        ys, xs = np.where(body)
        top, span = int(ys.min()), int(ys.max()) - int(ys.min())
        # The body's own axis: the median column of the torso (the middle third of the figure's height), which spread
        # wings, a raised spear or a staff at the side do not move; the head's top is the highest point near that axis.
        torso = body[top + span // 3: top + 2 * span // 3]
        _, txs = np.where(torso)
        axis = float(np.median(txs)) if len(txs) else float(np.median(xs))
        near = slice(max(0, round(axis - 0.06 * span)), min(w, round(axis + 0.06 * span)))
        nys, _ = np.where(body[:, near])
        head_top = float(nys.min()) if len(nys) else float(top)
        half = 0.13 * span
        return {"head": (axis - half, head_top, axis + half, head_top + 0.16 * span), "fh": None, "face": False}
    return None


# The measured crop standard (.claude/skills/hoi4-character-art-direction section 7; the lead and the owner, answer 301, 28 November
# 2026: "crops are still bad and inconsistent and inaccurate"). Fractions of the crop's height H; the crop is 26:35.
EYE_LINE = 0.33      # the eye line, below the top edge
HEAD_TOP = 0.05      # the highest point of the head (skull, hair, hood, helm, crown, horns, ears), below the top edge
FACE_MIN = 0.16      # the face (eye line to chin) is at least this share of H: taller horns run off the top
FACE_MAX = 0.22      # and at most this share: a low head leaves more air above
SHOULDER_MIN = 0.85  # the body at the bottom edge spans at least this share of the crop's width (a check)
LANDMARKS = os.path.join(HERE, "landmarks.json")


def landmarks(path, size):
    """The four measured landmarks in pixels: eye centre (x, y), chin y, head top y, and where they came from.
    landmarks.json ({"<file stem>": {"eye": [x, y], "chin": y, "top": y}}, fractions of the picture) holds the ones read off a gridded copy;
    otherwise YuNet's eye points, its face box bottom as the chin and the silhouette's crown above the face, which the overlay sheet
    must confirm figure by figure."""
    w, h = size
    stem = os.path.splitext(os.path.basename(path))[0]
    if os.path.exists(LANDMARKS):
        o = json.load(open(LANDMARKS, encoding="utf-8")).get(stem)
        if o:
            return {"eye": (o["eye"][0] * w, o["eye"][1] * h), "chin": o["chin"] * h, "top": o["top"] * h, "source": "measured"}
    m = measure(path)
    if not m or not m.get("face"):
        raise RuntimeError(f"{stem}: no face found; measure its landmarks on a gridded copy into landmarks.json")
    return {"eye": m["eye"], "chin": m["head"][3], "top": m["head"][1], "source": "detected"}


def standard_box(lm, w, h):
    """The crop box of the standard for landmarks lm in a w x h picture, and what the rule had to bend."""
    (ex, ey), chin, top = lm["eye"], lm["chin"], lm["top"]
    face = max(1.0, chin - ey)
    H = (ey - top) / (EYE_LINE - HEAD_TOP)
    bent = []
    if face / H < FACE_MIN:
        H = face / FACE_MIN
        bent.append("face at the minimum: the head's top runs past the top edge")
    elif face / H > FACE_MAX:
        H = face / FACE_MAX
    if H > h or H * ASPECT > w:
        H = min(h, w / ASPECT)
        bent.append("the picture is too small for the standard's scale")
    W = H * ASPECT
    x0, y0 = ex - W / 2, ey - EYE_LINE * H
    nx0, ny0 = min(max(0.0, x0), w - W), min(max(0.0, y0), h - H)
    if abs(nx0 - x0) > 0.5 or abs(ny0 - y0) > 0.5:
        bent.append(f"shifted {round(nx0 - x0)}, {round(ny0 - y0)} px to stay inside the picture")
    return (round(nx0), round(ny0), round(nx0 + W), round(ny0 + H)), bent


def crop_box(path, size):
    """The standard's box from measured landmarks; a figure not measured yet keeps the box it was passed with (a recorded box in
    crops.json, or the old head-outline rule, which also frames the faceless kinds), until its landmarks are measured."""
    w, h = size
    stem = os.path.splitext(os.path.basename(path))[0]
    measured = os.path.exists(LANDMARKS) and stem in json.load(open(LANDMARKS, encoding="utf-8"))
    return standard_box(landmarks(path, size), w, h)[0] if measured else old_crop_box(path, size)


def old_crop_box(path, size):
    """The head-outline rule this standard replaced (kept for comparison sheets only)."""
    w, h = size
    stem = os.path.splitext(os.path.basename(path))[0]
    manual = os.path.join(HERE, "crops.json")
    if os.path.exists(manual):
        o = json.load(open(manual, encoding="utf-8")).get(stem)
        if isinstance(o, dict) and "head" in o:
            # A head box placed by eye ({"head": [x0, y0, x1, y1]}, fractions: hat, horns or hair top to the chin, ear to ear);
            # framed by the same margins as a detected head.
            x0f, y0f, x1f, y1f = o["head"]
            return _frame((x0f * w, y0f * h, x1f * w, y1f * h), None, w, h)
        if o:
            cx, top, width = o
            cw = round(width * w)
            ch = round(cw * RATIO)
            x0 = max(0, min(w - cw, round(cx * w - cw / 2)))
            y0 = max(0, min(h - ch, round(top * h)))
            return (x0, y0, x0 + cw, y0 + ch)
    m = measure(path)
    if m is None:
        raise RuntimeError(f"{stem}: no figure found; record a head box in crops.json")
    return _frame(m["head"], m["fh"], w, h)


def _frame(head, fh, w, h):
    left, top, right, chin = head
    ch = max((chin - top) / HEAD_SHARE, (right - left) / (1 - 2 * SIDE_MARGIN) / ASPECT)
    if fh:
        ch = min(max(ch, MIN_FACE_SPAN * fh), MAX_FACE_SPAN * fh)
    ch = min(ch, h, w / ASPECT)
    cw = ch * ASPECT
    x0 = min(max(0.0, (left + right) / 2 - cw / 2), w - cw)
    y0 = min(max(0.0, top - TOP_MARGIN * ch), h - ch)
    return (round(x0), round(y0), round(x0 + cw), round(y0 + ch))


def crop(src, out):
    im = Image.open(src).convert("RGB")
    c = im.crop(crop_box(src, im.size))
    c.save(out)
    return c


if __name__ == "__main__":
    crop(sys.argv[1], sys.argv[2])
