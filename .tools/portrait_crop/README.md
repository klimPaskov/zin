# Face crop step for portraits

`face_crop.py` frames a generated or sourced portrait for the game's 156x210 leader portrait, the same way every time.
It answers the owner's answer 110 of 22 November 2026: the faces were "zoomed out a little too much. And when you do zoom, you zoom badly", and the ComfyUI portrait workflow "has reliable cropping ... try to copy its logic".

## What it copies

The logic is the `AdaptivePortraitCrop` node of the owner's ComfyUI workflow (github.com/klimPaskov/comfyui-hoi4-portraits, `custom_nodes/adaptive_portrait_crop/__init__.py`, commit b47222a77f2f6454704530865aa1441fad48bdd3) at its workflow setting, zoom 0.90.
ComfyUI is not installed and nothing of it runs.

1. The source is normalised to a largest side of 1024, as the workflow does before detection.
2. YuNet finds the faces on the picture and on an equalised grey copy (the node's fallback pass), and one is chosen by score, size and nearness to the point (0.5, 0.42), with the node's weights.
3. A subject silhouette (the workflow uses BiRefNet; here IS-Net general use through onnxruntime) gives the real top of the hair or headwear and the head's width, so a crown, a circlet or tall hair is never cut.
4. The box takes the game's 26:35 aspect, at least 2.095 face heights tall, with the head top at its top edge, and is cut from the full-resolution source without warping.
5. A band check refuses the crop (exit code 2, nothing written) when the face is too small or too large, off centre, the eyes or chin sit outside their band, or the hair runs off the source's top edge.

## Where it differs from the node, and why

The node reads MediaPipe's face box first, whose top sits at the brows, so its blind head estimate is 0.88 face heights above the box.
YuNet's box starts at the hairline: on the 37 pictures of the first round and the field, the real hair top lay 0.18 to 0.42 face heights above it, so the node's 0.88 asked for headroom no picture had and pinned every crop to the top edge.
Here the silhouette decides the head top, and the blind estimate is 0.50 face heights.
The crown is read only over the face's own columns (widened by a quarter face height), so a spear tip or an arch behind the head is not taken for hair.
The head's width is read down to the eye line rather than to 0.48 face heights below the box top, which for YuNet's box is the nose, where long hair spreads to the shoulders and would zoom the crop out.

## Band

Measured on the 37 first-round and field pictures, with a margin: face box height 0.38 to 0.48 of the crop, face centre 0.36 to 0.64 of the width, eye line 0.25 to 0.46, chin 0.50 to 0.78, the whole head inside the source, and a face score of at least 0.45.
On all 111 pictures of the Sun, angel and elf rounds, 97 pass; the 14 refused ones are crowns or hair cut off by the source's top edge, heads bowed or lifted far, and wings or a dragon over the head.
A refused picture is redrawn, or cropped by hand and recorded as a manual crop.

## Use

```powershell
python .tools/portrait_crop/face_crop.py --fetch-model
```

```powershell
python .tools/portrait_crop/face_crop.py <source.png> <out_stem> --json
```

It writes `<out_stem>.png` (832x1120), `<out_stem>_156.png` (156x210) and `<out_stem>.json` (face, box, measurements, checks, source hash).
`python .tools/portrait_crop/test_face_crop.py` runs the geometry and band tests, which need no model.

## Models

- YuNet: the kit's vendored `.claude/skills/hoi4-feature-assets/tools/models/face_detection_yunet_2026may.onnx` (OpenCV Zoo, MIT), SHA-256 `ebafce4e…f0f0`.
- IS-Net general use: `models/isnet-general-use.onnx` (179 MB, git-ignored), from the rembg release `v0.0.0` (DIS, Apache-2.0), SHA-256 `60920e99…964a`; `--fetch-model` downloads and checks it.

Both hashes are pinned in `face_crop.py`, and the step refuses to run with a different file.
Python packages used: opencv (with `FaceDetectorYN`), onnxruntime, numpy, scipy and Pillow; no package was installed for this step.
