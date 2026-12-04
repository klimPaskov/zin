# Peoples lane (answer 231): full-body look per people

State, 27 Nov 2026 (peoples lane session).

- Route: hoi4-imagegen 0.4.8 CLI, gui_texture background 1024x1536, style pack `zin_people_looks` (fill_canvas), feature slug `people_looks`, raw candidates only, never installed.
- Runner: `node docs/plans/people_looks/run.mjs <people> [n...] --parallel=4` reads `docs/plans/people_looks/briefs/<people>.json`. Keys `people-looks-<people>-<n>-a` replay.
- Page: `python -B docs/plans/people_looks/page.py out.jpg "title" --refs label=path ... --opts path ...`.
- Provenance: `node docs/plans/people_looks/provenance.mjs --write` (appends `people_look_option` lines).
- Owner drawings' derived refs copied into the ignored `docs/reference/originals/people_looks/` for use as subject anchors only; they never go on a page or in a commit.
- Orcs page sent to the lead: `docs/plans/people_looks/orcs_page.jpg` (8 options). Elves, dwarves drawing; demons briefs written.
- Giants wait for the lead's answer on the accepted 3D giant reference.
- Seen in passing: `art/source/portraits/v5/elves/elves_living_forest_elves_male_1_k118.png` shows a dark-skinned elf (K54: elves never have dark skin), and it is an event subject anchor.
