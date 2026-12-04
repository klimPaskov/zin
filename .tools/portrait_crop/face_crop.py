"""Deterministic face crop for HOI4 portraits (owner answer 110, 22 November 2026).

The owner: the faces were "zoomed out a little too much. And when you do zoom, you zoom badly",
and the ComfyUI portrait workflow's crop "has reliable cropping ... try to copy its logic".
This step reimplements that logic without ComfyUI: the `AdaptivePortraitCrop` node of
github.com/klimPaskov/comfyui-hoi4-portraits (custom_nodes/adaptive_portrait_crop/__init__.py,
commit b47222a77f2f6454704530865aa1441fad48bdd3), at its workflow setting zoom 0.90.

    1. normalise the source to a largest side of 1024 (the workflow's "Normalize source for face detection");
    2. detect faces with YuNet on the picture and on its equalised grey copy, map them back, and pick one by
       score + 2.8 * relative size - 0.38 * distance from the point (0.5, 0.42) of the picture;
    3. measure the subject silhouette (the workflow uses BiRefNet; here IS-Net general use through onnxruntime),
       take the silhouette component under the face and read the real top, left and right of hair and headwear
       in the band above the face, so a crown, a circlet or tall hair is never cut;
    4. size the box at the portrait aspect 26:35 (156 x 210): at least 2.095 face heights, down to 0.235 face
       heights under the chin, and wide enough for the protected head; the head top is the box top;
    5. cut that box from the full-resolution source (no warp), and write 832 x 1120 and 156 x 210 copies;
    6. check the result against the band (BAND below) and refuse it, writing nothing, when the face is too small,
       too large, off centre, or the head runs off the source.

Usage:
    python .tools/portrait_crop/face_crop.py <source.png> <out_stem> [--zoom 0.90] [--json]
        writes <out_stem>.png (832x1120), <out_stem>_156.png (156x210) and <out_stem>.json (box, face, checks)
    python .tools/portrait_crop/face_crop.py --fetch-model
        downloads the silhouette model to .tools/portrait_crop/models/ and checks its SHA-256

Exit code 0 when the crop passes, 2 when the band check refuses it, 1 on any other failure.
Dependencies: opencv (FaceDetectorYN), onnxruntime, numpy, scipy, Pillow. Nothing of ComfyUI is installed or used.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import sys
import urllib.request
from pathlib import Path

import cv2
import numpy as np
from PIL import Image
from scipy import ndimage

HERE = Path(__file__).resolve().parent
REPO = HERE.parents[1]
YUNET = REPO / ".claude/skills/hoi4-feature-assets/tools/models/face_detection_yunet_2026may.onnx"
YUNET_SHA = "ebafce4e3c118d6554634be5c27ab333b4c047a9a8c3faf1d7cf93101c22f0f0"
SILHOUETTE = HERE / "models/isnet-general-use.onnx"
SILHOUETTE_SHA = "60920e99c45464f2ba57bee2ad08c919a52bbf852739e96947fbb4358c0d964a"
SILHOUETTE_URL = "https://github.com/danielgatis/rembg/releases/download/v0.0.0/isnet-general-use.onnx"

ASPECT = 26 / 35  # the game's 156 x 210
WORK_SIDE = 1024  # the workflow's normalisation before detection
OUT_LARGE = (832, 1120)
OUT_GAME = (156, 210)
DEFAULT_ZOOM = 0.90  # the workflow's setting
MASK_THRESHOLD = 0.31

# The band a finished crop must fall in, as fractions of the crop. At zoom 0.90 the minimum crop height is
# 2.095 YuNet face heights, so the face box is at most 0.477 of the crop; hair or headwear wider or taller
# than the face makes it smaller. Measured on the 37 pictures of the first round and the field of 22 November
# 2026 (face 0.403 to 0.477, centre 0.496 to 0.635, eyes 0.273 to 0.434, chin 0.533 to 0.729), with a margin.
BAND = {
    "face_height": (0.38, 0.48),  # YuNet face box height / crop height: below 0.38 the crop has zoomed out
    "face_center_x": (0.36, 0.64),  # face box centre / crop width
    "eye_line": (0.25, 0.46),  # mean eye height / crop height
    "chin": (0.50, 0.78),  # bottom of the face box / crop height
}


def sha256(path: Path) -> str:
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def fetch_model() -> None:
    SILHOUETTE.parent.mkdir(parents=True, exist_ok=True)
    if not SILHOUETTE.exists():
        tmp = SILHOUETTE.with_suffix(".part")
        urllib.request.urlretrieve(SILHOUETTE_URL, tmp)
        tmp.replace(SILHOUETTE)
    got = sha256(SILHOUETTE)
    if got != SILHOUETTE_SHA:
        raise SystemExit(f"silhouette model hash {got} is not the pinned {SILHOUETTE_SHA}")
    print(f"silhouette model ready: {SILHOUETTE}")


def _check_models() -> None:
    for path, want in ((YUNET, YUNET_SHA), (SILHOUETTE, SILHOUETTE_SHA)):
        if not path.exists():
            raise RuntimeError(f"missing model {path}; run face_crop.py --fetch-model")
        if sha256(path) != want:
            raise RuntimeError(f"model {path} does not match its pinned SHA-256")


def _face_score(face: dict, width: int, height: int) -> float:
    cx = face["x"] + face["width"] / 2
    cy = face["y"] + face["height"] / 2
    distance = np.hypot((cx - width / 2) / width, (cy - height * 0.42) / height)
    area = np.sqrt(max(0.0, face["width"] * face["height"]) / (width * height))
    return float(face["score"]) + 2.8 * float(area) - 0.38 * float(distance)


def detect_faces(rgb: np.ndarray) -> list[dict]:
    """YuNet on the picture and on its equalised grey copy, upscaled to 1400 as the comfy fallback does."""
    height, width = rgb.shape[:2]
    scale = max(1.0, 1400.0 / max(width, height))
    ww, wh = round(width * scale), round(height * scale)
    work = cv2.resize(rgb, (ww, wh), interpolation=cv2.INTER_LANCZOS4) if scale > 1.0 else rgb
    detector = cv2.FaceDetectorYN.create(str(YUNET), "", (ww, wh), 0.25, 0.3, 5000)
    variants = [
        cv2.cvtColor(work, cv2.COLOR_RGB2BGR),
        cv2.cvtColor(cv2.equalizeHist(cv2.cvtColor(work, cv2.COLOR_RGB2GRAY)), cv2.COLOR_GRAY2BGR),
    ]
    faces = []
    for variant in variants:
        detector.setInputSize((ww, wh))
        _, found = detector.detect(variant)
        if found is None:
            continue
        for d in found:
            x, y, fw, fh = (float(v) / scale for v in d[:4])
            if fw < 8 or fh < 8:
                continue
            eyes = [float(v) / scale for v in d[4:8]]  # right eye x, y, left eye x, y
            faces.append({"x": x, "y": y, "width": fw, "height": fh, "eyes": eyes, "score": float(d[-1])})
    return faces


def select_face(rgb: np.ndarray) -> dict:
    height, width = rgb.shape[:2]
    faces = detect_faces(rgb)
    if not faces:
        raise RuntimeError("no face was detected; crop this picture by hand and record it as a manual crop")
    return max(faces, key=lambda f: _face_score(f, width, height))


def silhouette(rgb: np.ndarray) -> np.ndarray:
    """Subject mask in 0..1 at the picture's size (IS-Net, rembg's pre- and post-processing)."""
    import onnxruntime as ort

    session = ort.InferenceSession(str(SILHOUETTE), providers=["CPUExecutionProvider"])
    im = Image.fromarray(rgb).resize((1024, 1024), Image.LANCZOS)
    a = np.asarray(im, dtype=np.float32)
    a = a / max(float(a.max()), 1e-6)
    a = (a - 0.5) / 1.0
    x = a.transpose(2, 0, 1)[None].astype(np.float32)
    pred = session.run(None, {session.get_inputs()[0].name: x})[0][0, 0]
    lo, hi = float(pred.min()), float(pred.max())
    pred = (pred - lo) / max(hi - lo, 1e-6)
    mask = Image.fromarray((pred * 255).clip(0, 255).astype(np.uint8)).resize((rgb.shape[1], rgb.shape[0]), Image.LANCZOS)
    return np.asarray(mask, dtype=np.float32) / 255.0


def frame_box(width: int, height: int, face: dict, mask: np.ndarray, zoom: float) -> tuple[tuple[float, float, float, float], dict]:
    """The comfy node's _frame_box, adapted to YuNet's face box; returns the unrounded box and what it measured.

    The comfy node reads MediaPipe's box first, whose top sits at the brows, so its blind head estimate is
    0.88 face heights above the box. YuNet's box starts at the hairline and is taller: on the 37 pictures of
    the first round and the field the real hair top (silhouette) lies 0.18 to 0.42 face heights above it, so
    0.88 asks for headroom no picture has and pins every crop to the source's top edge. Here the silhouette
    is the primary head measure, as in the comfy node, and the blind estimate is 0.50 YuNet face heights.
    The crown is read only over the face's own columns (widened by a quarter face height), so a spear tip or
    an arch behind the head is not taken for hair; the head's width is read from the crown down to the eye
    line (the comfy node reads to 0.48 face heights under the box top, which for YuNet's box is the nose,
    where long hair spreads to the shoulders and would zoom the crop out).
    """
    x1, y1 = face["x"], face["y"]
    x2, y2 = x1 + face["width"], y1 + face["height"]
    fh = y2 - y1
    if face["width"] <= 0 or fh <= 0:
        raise RuntimeError("the detected face box is invalid")
    cx = (x1 + x2) / 2
    eye_y = (face["eyes"][1] + face["eyes"][3]) / 2
    blind_top = y1 - 0.50 * fh
    head_top = max(0.0, blind_top)
    head_left = max(0.0, x1 - 0.30 * fh)
    head_right = min(float(width), x2 + 0.30 * fh)
    measured = {"silhouette": False, "head_top_raw": blind_top, "eye_y": eye_y}

    labels, count = ndimage.label(mask >= MASK_THRESHOLD)
    fx1, fy1 = max(0, round(x1)), max(0, round(y1))
    fx2, fy2 = min(width, round(x2)), min(height, round(y2))
    if count and fx2 > fx1 and fy2 > fy1:
        under = labels[fy1:fy2, fx1:fx2]
        values, freq = np.unique(under[under > 0], return_counts=True)
        if len(values):
            component = labels == int(values[int(np.argmax(freq))])
            ry1, ry2 = max(0, round(y1 - 1.35 * fh)), min(height, round(eye_y))
            cx1, cx2 = max(0, round(x1 - 0.25 * fh)), min(width, round(x2 + 0.25 * fh))
            rx1, rx2 = max(0, round(cx - 1.08 * fh)), min(width, round(cx + 1.08 * fh))
            ys_top, _ = np.where(component[ry1:ry2, cx1:cx2])
            ys, xs = np.where(component[ry1:ry2, rx1:rx2])
            if len(ys_top) >= 24 and len(xs) >= 24:
                s_top = ry1 + int(ys_top.min())
                s_left = rx1 + int(xs.min())
                s_right = rx1 + int(xs.max()) + 1
                measured.update(silhouette=True, silhouette_top=s_top, silhouette_left=s_left, silhouette_right=s_right)
                # A silhouette that reaches the source's top row cannot show where the head ends.
                measured["head_top_raw"] = s_top - 0.10 * fh if s_top > 0 else min(blind_top, -1.0)
                head_top = max(0.0, min(s_top - 0.10 * fh, y1 - 0.15 * fh))
                head_left = min(head_left, max(0.0, s_left - 0.08 * fh))
                head_right = max(head_right, min(float(width), s_right + 0.08 * fh))

    zoom = min(1.0, max(0.0, float(zoom)))
    body_below_face = 1.00 - 0.85 * zoom
    base_height = 3.40 - 1.45 * zoom
    desired_bottom = min(float(height), y2 + body_below_face * fh)
    crop_h = max(base_height * fh, desired_bottom - head_top, (head_right - head_left) / ASPECT)
    crop_h = min(crop_h, float(height), width / ASPECT)
    crop_w = crop_h * ASPECT
    min_center, max_center = head_right - crop_w / 2, head_left + crop_w / 2
    hc = min(max(cx, min_center), max_center) if min_center <= max_center else cx
    left = min(max(0.0, hc - crop_w / 2), width - crop_w)
    min_top = max(0.0, desired_bottom - crop_h)
    max_top = min(head_top, height - crop_h)
    top = max(0.0, max_top if max_top >= min_top else min(head_top, height - crop_h))
    measured.update(head_top=head_top, head_left=head_left, head_right=head_right)
    return (left, top, left + crop_w, top + crop_h), measured


def band_checks(box, face: dict, measured: dict) -> dict:
    left, top, right, bottom = box
    w, h = right - left, bottom - top
    ex = face["eyes"]
    values = {
        "face_height": face["height"] / h,
        "face_center_x": (face["x"] + face["width"] / 2 - left) / w,
        "eye_line": ((ex[1] + ex[3]) / 2 - top) / h,
        "chin": (face["y"] + face["height"] - top) / h,
    }
    checks = {k: {"value": round(v, 4), "band": BAND[k], "ok": BAND[k][0] <= v <= BAND[k][1]} for k, v in values.items()}
    # The head must be whole: the protected head top may not lie above the source (a head cut in the source)
    # nor above the crop.
    head_whole = measured["head_top_raw"] >= -0.5 and measured["head_top"] >= top - 0.5
    checks["head_whole"] = {"value": round(measured["head_top_raw"], 1), "ok": bool(head_whole)}
    checks["face_score"] = {"value": round(face["score"], 4), "band": [0.45, 1.0], "ok": face["score"] >= 0.45}
    return checks


def crop(source: Path, out_stem: Path | None, zoom: float = DEFAULT_ZOOM, write_refused: bool = False) -> dict:
    """Crop one picture; write the outputs only when the band check passes (or write_refused, for review sheets)."""
    _check_models()
    full = Image.open(source).convert("RGB")
    s = min(1.0, WORK_SIDE / max(full.size))
    work = full.resize((round(full.width * s), round(full.height * s)), Image.LANCZOS) if s < 1.0 else full
    rgb = np.asarray(work)
    face = select_face(rgb)
    mask = silhouette(rgb)
    box, measured = frame_box(rgb.shape[1], rgb.shape[0], face, mask, zoom)
    checks = band_checks(box, face, measured)
    ok = all(c["ok"] for c in checks.values())
    full_box = tuple(round(v / s) for v in box)
    record = {
        "source": str(source),
        "source_sha256": sha256(source),
        "source_size": list(full.size),
        "work_scale": s,
        "zoom": zoom,
        "face_work": {k: (round(v, 2) if isinstance(v, float) else v) for k, v in face.items() if k != "eyes"},
        "box_full": list(full_box),
        "measured_work": {k: (round(v, 2) if isinstance(v, float) else v) for k, v in measured.items()},
        "checks": checks,
        "ok": ok,
        "method": "AdaptivePortraitCrop of comfyui-hoi4-portraits b47222a7, YuNet 2026may + IS-Net silhouette",
    }
    if out_stem is not None and (ok or write_refused):
        cut = full.crop(full_box)
        out_stem.parent.mkdir(parents=True, exist_ok=True)
        cut.resize(OUT_LARGE, Image.LANCZOS).save(out_stem.with_suffix(".png"))
        cut.resize(OUT_GAME, Image.LANCZOS).save(out_stem.parent / (out_stem.name + "_156.png"))
        out_stem.with_suffix(".json").write_text(json.dumps(record, indent=1) + "\n", encoding="utf-8")
    return record


def main(argv: list[str]) -> int:
    p = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    p.add_argument("source", nargs="?")
    p.add_argument("out_stem", nargs="?")
    p.add_argument("--zoom", type=float, default=DEFAULT_ZOOM)
    p.add_argument("--json", action="store_true", help="print the record")
    p.add_argument("--fetch-model", action="store_true")
    a = p.parse_args(argv)
    if a.fetch_model:
        fetch_model()
        return 0
    if not a.source:
        p.error("source is required")
    try:
        rec = crop(Path(a.source), Path(a.out_stem) if a.out_stem else None, a.zoom)
    except RuntimeError as e:
        print(f"refused: {e}", file=sys.stderr)
        return 1
    if a.json:
        print(json.dumps(rec, indent=1))
    if not rec["ok"]:
        bad = ", ".join(f"{k} {c['value']}" for k, c in rec["checks"].items() if not c["ok"])
        print(f"refused: outside the band: {bad}", file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
