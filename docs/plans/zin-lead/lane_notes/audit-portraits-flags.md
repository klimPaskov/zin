# Portraits and flags audit (pointer)

Report: `docs/plans/audit_20261121/portraits_flags.md` (pictures in `art_pictures/`, 40 JPEG; proposals in `art_concepts/`).

Key facts for other lanes:
- 632 of 1,098 portrait files on a plain pale ground; 129 of 139 `ruler_` files; 186 of 311 starting rulers.
- The `hoi4_imagegen` `leader_portrait` prompt itself demands a plain cream studio backdrop and sends base-game human anchors unless the caller passes its own style anchors (affects anyone generating portraits; the UI and tools lanes may care).
- `gfx/flags/WOR.tga` is still the hand-and-loaf, not the Auric banner of K158/K160; LIG does not fly it either.
- The K106 flags and portraits never reached `gfx/`.
- Eleven portrait/flag files are staged (index) with OLDER versions that would revert 54ad33764, a499b8a74 and K118 work if the index were committed; the working tree equals HEAD. Nobody should commit the index as it is.
- The image tool wrote its raw concept outputs to `docs/assets/audit_20261121_concepts/` and the ledger in `.hoi4-imagegen/` (untracked tool state).
