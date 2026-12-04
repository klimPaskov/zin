"""Tests for the face crop step's geometry and band check (no models needed).

    python .tools/portrait_crop/test_face_crop.py   (or with pytest where it is installed)
"""

import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
import face_crop  # noqa: E402

W, H = 760, 1024


def face(x=280, y=200, w=200, h=280):
    # eyes at about 40 percent of the YuNet box, as YuNet places them
    ey = y + 0.40 * h
    return {"x": x, "y": y, "width": w, "height": h, "eyes": [x + 0.3 * w, ey, x + 0.7 * w, ey], "score": 0.92}


def head_mask(top=120, left=250, right=510, bottom=W + 300):
    m = np.zeros((H, W), dtype=np.float32)
    m[top:bottom, left:right] = 1.0
    return m


def test_box_has_the_game_aspect_and_lies_inside_the_picture():
    box, _ = face_crop.frame_box(W, H, face(), head_mask(), face_crop.DEFAULT_ZOOM)
    left, top, right, bottom = box
    assert abs((right - left) / (bottom - top) - face_crop.ASPECT) < 1e-6
    assert left >= 0 and top >= 0 and right <= W + 1e-6 and bottom <= H + 1e-6


def test_silhouette_sets_the_head_top_and_the_crop_passes_the_band():
    f = face()
    box, measured = face_crop.frame_box(W, H, f, head_mask(top=120), face_crop.DEFAULT_ZOOM)
    assert measured["silhouette"] and measured["silhouette_top"] == 120
    assert box[1] <= 120  # the hair top is inside the crop
    checks = face_crop.band_checks(box, f, measured)
    assert all(c["ok"] for c in checks.values()), checks


def test_hair_running_off_the_source_top_is_refused():
    f = face(y=90)
    box, measured = face_crop.frame_box(W, H, f, head_mask(top=0), face_crop.DEFAULT_ZOOM)
    assert not face_crop.band_checks(box, f, measured)["head_whole"]["ok"]


def test_a_crop_that_zooms_out_is_refused():
    f = face()
    box, measured = face_crop.frame_box(W, H, f, head_mask(), face_crop.DEFAULT_ZOOM)
    left, top, right, bottom = box
    wide = (left - 150, top, right + 150, bottom + 150 / face_crop.ASPECT * 2)
    checks = face_crop.band_checks(wide, f, measured)
    assert not checks["face_height"]["ok"]


def test_a_spear_beside_the_head_does_not_raise_the_head_top():
    m = head_mask(top=120)
    m[0:H, 150:160] = 1.0  # a spear shaft from the top edge, joined to the body lower down
    m[600:620, 150:260] = 1.0
    _, measured = face_crop.frame_box(W, H, face(), m, face_crop.DEFAULT_ZOOM)
    assert measured["silhouette_top"] == 120


if __name__ == "__main__":
    failed = 0
    for name, fn in sorted(globals().items()):
        if name.startswith("test_") and callable(fn):
            try:
                fn()
                print("ok  ", name)
            except AssertionError as e:
                failed += 1
                print("FAIL", name, e)
    sys.exit(1 if failed else 0)
