# Non-human pool portraits: the brief

Owner answers 266 ("generate the whole body and then crop for a portrait") and 280 (crops "far enough to not crop and close enough"). Men are drawn directly as portraits (answer 285, `BRIEF.md`); every other people is drawn as a whole figure and cropped by the peoples lane's tool. The character-art skill is the rulebook: `.claude/skills/hoi4-character-art-direction/SKILL.md`.

## The queue

`docs/plans/assets_bulk/men_pools/nonhuman_queue.json`: each pool with its people, culture, the members to draw and the people's accepted looks (`tools/content/data/event_figures.json`). Only peoples the owner has passed are listed; yeti, the Baelim, small folk, ice orcs and the seven fields wait.

## Per member

1. Read the people's anatomy and must-not lines (`event_figures.json`, `tools/content/data/portrait_anatomy.json`) and the culture's text (`tools/content/data/cultures_game.json`, `docs/world/`). The figure is that people, as in its accepted looks: never a man with ears added, never another people.
2. Draw the WHOLE FIGURE in one request on the people-looks route (`docs/plans/people_looks/run.mjs`): `hoi4.image_interface` with `{ "family": "gui_texture", "texture_kind": "background", "canvas": [1024, 1536], "style_pack": "zin_people_looks", "provider": "chatgpt_login", "model": "gpt-6-luna", "feature_slug": "k266_pools", "asset": "<people>_<culture>_male_<n>", "approve": true, "idempotency_key": "k266_<people>_<culture>_male_<n>-v1", "brief": "...", "references": [ two of the people's accepted looks, role "subject_anchor" ] }`. He stands head to feet with air above his head, in his culture's dress and with one held object of his role, against a soft backdrop of his land. Vary build, age, skull, horns, hide and dress between members exactly as the people's looks vary.
3. Crop with the peoples lane's tool, never by hand: `python -B docs/plans/people_looks/crop.py <full.png> <crop.png>`, writing the crop under `docs/assets/k266_pools/crops/`. If it reports no face and picks a wrong head, add the picture to `docs/plans/people_looks/crops.json` by eye as its header says, and say so in the record.
4. Look at the full figure at full size and the crop at 156 x 210 and 65 x 67: the whole head, horns and ears inside with a little air, the face large. Redraw once (v2) for an obvious fault, a man-like face, another people's look, or two members that read alike.

## Deliverables

- `docs/plans/assets_bulk/men_pools/<pool key with dots as underscores>.json`: `{ "method": "k266 full figure, crop.py", "members": [ { n, role, candidate_id, idempotency_key, prompt, style_anchor, reference_files, redraws, full_png, source_png, review_note } ] }`, where `full_png` is the whole figure and `source_png` is the crop (already 156:210, wired whole).
- The same name with `.jpg`: each crop at 156 x 210, labelled (`scratchpad/poolsheet.mjs` on the record).
- Nothing wired and nothing written to `art/source/provenance.jsonl`; the assets lead reviews and wires.
