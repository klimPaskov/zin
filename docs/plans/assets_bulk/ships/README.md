# Two ship hulls: 3D-ready pictures (owner answer 176)

Started 23 November 2026 by the assets lead, on the lead's order. Two ZIN hulls get 3D models now as route work for the kit's static-model pipeline (coordinator D-135, D-105): `zin_hull_warship_1` "High-Castled Warship" (Aenor's starting warships, graphical culture `zin_men_gfx`) and `zin_hull_galley_0` "Oared Galley". The assets lead makes one 3D-ready picture of each; the lead approves them and passes the paths to the coordinator's static-route worker.

## The source rule and the ruling

- **Conflict.** Answer 176's reading asks for real period references (high-castled warships, carracks and cogs; oared galleys) from public-domain or openly licensed sources. The kit's 3D source policy (`.claude/skills/hoi4-3d-model-pipeline/references/source-reference-policy.md` line 7; production guide, "Designed source reference and provenance gate") forbids archival photographs, museum works and historical paintings, drawings and plates as model-reference sources and asks for modern designed artwork under a reusable licence.
- **Ruling (the lead, 23 November 2026, option a).** The two hulls follow the coordinator's D-110 instruction: real period references from public-domain or openly licensed sources, refined through `hoi4_imagegen` with ZIN's canon. The lead has asked the coordinator to amend the 3D source policy for ships so the skill agrees.

## The briefs (owner answers 183 and 184)

Answer 183 refused the first pair: "the ships look cartoony. Were they based on research? their perspective is also off and the top flags are not related to aenor even". Answer 184: "create generic ships first, realm specific 3d assets are not important right now. The only realm specific assets we create would be for aenor, others would get general." So the two pictures are generic ships for every realm; Aenor's own versions come later.

Rules for every ship picture (also in the kit's 3D input checklist, `.claude/skills/hoi4-feature-assets/references/unit-visuals-and-3d-handoff.md`):

- **Realism.** A realistic, hand-painted ship model, at the level of a museum model photograph: true proportions and construction from the references (hull lines, castles, rigging, oar count, planking scale), named in the brief. No cartoon proportions, outlines or saturated colour.
- **View.** A true three-quarter view from slightly above, one consistent perspective, the whole ship level on its waterline (the lead on the coordinator's advice: it gives the 3D tool the beam). The ship alone without stand or water on a flat light grey ground, nothing cut off.
- **Markings.** A generic ship carries no realm's marks: undyed linen sails, no flags, banners, pennants or painted emblems, and none of the references' real-world emblems (the Athens model's cross pennant and eagle banner). A realm version takes its colours and emblems from `tools/content/data/world/heraldry_v2.json` and the installed flag, sent as a subject reference; never invented.
- **Research visible.** Each candidate is shown on a comparison sheet beside its references (`ship_compare.py`), and that sheet goes to the lead.
- **Ground.** The request sends its own style anchor (a clean museum model photograph), so the tool adds no window background. No guns, gunports or powder (owner brief); no writing.

The two ships:

- **Generic warship (cog), for `zin_hull_warship_1`:** after the Mataró model and Stöwer's Danzig and Elbing ships. A deep, round-bellied clinker-built hull of overlapping oak strakes with wooden through-beams, a straight steep sternpost with a stern rudder, a tall square aftercastle and a forecastle overhanging the bow with open timber railings, one stout mainmast with a round fighting top, shrouds with deadeyes and one large square sail of undyed linen, a small mizzen with a lateen sail, and a small timber stone-thrower on the forecastle (the hull's text: "raised castles from which engines can throw stone").
- **Generic galley, for `zin_hull_galley_0`:** after the Athens and Haifa dromon models and Ondová's drawing. A long, low, narrow smooth-planked hull about seven times as long as wide, one bank of about twenty-five oars a side through oar ports, a raised bow platform above a bronze-sheathed spur at the waterline, a raised stern deck with a small timber cabin and two side steering oars, two masts with lateen yards and undyed lateen sails, rope rigging.

## References

Recorded in `refs.json` beside this file: each reference's page URL, direct file URL, title, creator, date, licence and SHA-256; the files themselves stay untracked under `docs/assets/zin_ships/refs/`.

## Status (23 November 2026)

The first pair (`hull_warship_1-v2.png` with Aenor's sail and invented black-and-red pennants, `hull_galley_0-v1.png`) was refused by the owner (answer 183) and is retired. The generic pair is drawn and read beside its references; neither is approved (the lead approves, then passes the flat-ground inputs to the coordinator's static-route worker).

| Ship | Comparison sheet (for approval) | Input for the 3D tool | Notes |
| --- | --- | --- | --- |
| Generic warship (cog) | `docs/assets/zin_ships/compare/hull_generic_cog-v3.jpg` | `docs/assets/zin_ships/meshy_input/hull_generic_cog.png` | v1 drawn from the references; the lead's v2 changes made as provider edits (`-v2`: the stone-thrower removed, the deadeyes outboard on chain plates, a short bowsprit with its stay as in both Stöwer ships) and a ground-only edit (`-v3`: flat light grey, the edit having baked the transparent ground into a dark vignette). |
| Generic galley | `docs/assets/zin_ships/compare/hull_generic_galley-v3.jpg` | `docs/assets/zin_ships/meshy_input/hull_generic_galley.png` | v1 drawn from the references; the lead's v2 changes as a provider edit (`-v2`: the far bank of oars, one steering oar on each quarter) and a ground edit (`-v3`: flat light grey). The far bank shows above the far rail and does not clearly slope down like the near bank; the second request to mirror it left it as it was. |

The candidates came from the image tool on alpha; `ship_compare.py` flattens them on the flat light grey ground (an alpha composite, nothing drawn) and lays each beside its references. Tool fault reported: the `gui_texture` background kind puts "perspective" and "a scene or a single object" in the negative prompt, against a single-subject 3D input picture.

References (six, all public domain or openly licensed, recorded with URLs, creators, licences and checksums in `refs.json`; files under `docs/assets/zin_ships/refs/`): Willy Stöwer's Hansa ships no. 5 and no. 6 (1902, public domain) and a model of the Mataró cog (CC BY-SA 3.0) for the warship; the Athens War Museum dromon model (CC0), "DromonEB01" (CC BY 4.0) and the Haifa museum dromon model (CC BY 4.0) for the galley. Rejected: a portrait painting, cog replicas with lettered sponsor banners, Mary Rose items (guns), a chapel, and hull fragments on shore.

Lesson for any single-subject picture through `gui_texture`: send a style anchor of your own (or a plain neutral ground) so the tool does not add the mod's window backgrounds.

## Parallel projection (owner answer 190) and the 3D job notes

Answer 190 faulted cog v3's perspective a second time: the deck seen from high above, the hull side at eye level, the castles from different sides. The 3D guide's preflight (3ea44b8f7) requires every ship input in a parallel projection and a guide-line check before any review. The ships are drawn fresh in a parallel projection from slightly above (no edit chain, the flat ground in the same request); `tools/content/assets_bulk/guide_lines_auto.py` draws the detected lengthwise edges and uprights across the picture and reports their spread, and the overlay is also read by eye, because a castle drawn from another viewpoint escapes the detector when its edges are not found (cog axo v1: the forecastle level while keel and aftercastle rise about 8 degrees).

- Cog: `hull_generic_cog_axo-v2` (the brief states that both castles share the hull's projection) has one viewpoint, close to broadside with a little deck showing.
- Galley: the oars defeat the picture in every pose tried (sloping: the far bank rises above the rail; raised: the near bank blades-down, the far bank blades-up), so the 3D source is the hull with its oar ports empty and no oars (`hull_generic_galley_axo-v3`).

3D job notes, to carry into the model job: the finished galley rows. Both oar banks, about twenty-five oars a side, are built in Blender as repeated geometry, each oar leaving its own port and sloping down to the water, the two banks mirrored; the two steering oars hang one on each quarter.

### For the lead's check (23 November 2026)

| Ship | Picture | Guide-line overlay | Comparison sheet | 3D input |
| --- | --- | --- | --- | --- |
| Cog | `docs/assets/zin_ships/source_png/hull_generic_cog_axo-v2.png` | `docs/assets/zin_ships/overlay/hull_generic_cog_axo-v2.guides.png` (masts 0.41 degrees off vertical; read by eye: both castles, keel and deck from one viewpoint) | `docs/assets/zin_ships/compare/hull_generic_cog_axo-v2.jpg` | `docs/assets/zin_ships/meshy_input/hull_generic_cog_axo.png` |
| Galley | `docs/assets/zin_ships/source_png/hull_generic_galley_axo-v3.png` | `docs/assets/zin_ships/overlay/hull_generic_galley_axo-v3.guides.png` (23 lengthwise edges within 2.48 degrees along the sheer, masts 0.66 off vertical) | `docs/assets/zin_ships/compare/hull_generic_galley_axo-v3.jpg` | `docs/assets/zin_ships/meshy_input/hull_generic_galley_axo.png` |

The galley's two steering oars both read as hanging on the near quarter; the Blender build sets one on each quarter with the oar banks.

## Copy one real ship exactly (owner answers 195 and 196)

Answer 195 on the galley: "the tail is weird" and "it has invented details"; answer 196: "try to copy a ship exactly, so this way it stays accurate." Blending several references is what invented the details. The rule for every ship source from now on: copy one rights-clear real ship (a model photograph or plate under a reusable licence, recorded in `refs.json`) exactly, its hull lines, stern, bow, castles, deck structures, rails, ports, masts, yards and rigging as they are and nothing it does not have, and change only what the briefs require: no flags, banners, pennants or emblems, plain undyed sails, the flat light grey ground, and the parallel projection near broadside from slightly above. The request sends that one photograph as its only reference. The candidate is checked part by part at full size against the photograph and shown on a compare sheet beside it alone, with its guide-line overlay.

- Cog: `hull_generic_cog_axo-v2` is approved for the 3D route as drawn (answer 195).
- Galley: a fresh draw copying the Athens War Museum dromon model (Koronaios 2019, CC0), `hull_generic_galley_copy`; its oars as the model has them, or empty ports if the tool cannot draw them truthfully (Blender builds both banks rowing, as noted above).

### Exact copies, approved for the 3D route (owner answers 196, 197, 202 and 203)

Both copies below are approved for the 3D route (answers 202 and 203, 23 November 2026); the coordinator pinned the inputs by hash (cog `a15e4885e448`, galley `e8354b4cbaa6`) and its 3D lane holds the build. They supersede the cog axonometric approval above. Only these files and their two source photographs are tracked (`docs/assets/zin_ships/.gitignore`); the earlier drafts stay local.

| Ship | Copies | Picture | Compare sheet (beside its one source) | Guide-line overlay | 3D input |
| --- | --- | --- | --- | --- | --- |
| Cog | The Kiel Hansekogge, Wolfgang Fricke, CC BY 3.0 | `docs/assets/zin_ships/source_png/hull_generic_cog_copy-v3.png` | `docs/assets/zin_ships/compare/hull_generic_cog_copy-v3.jpg` | `docs/assets/zin_ships/overlay/hull_generic_cog_copy-v3.guides.png` | `docs/assets/zin_ships/meshy_input/hull_generic_cog_copy.png` |
| Galley | The Athens War Museum dromon model, George E. Koronaios, CC0 | `docs/assets/zin_ships/source_png/hull_generic_galley_copy-v1.png` | `docs/assets/zin_ships/compare/hull_generic_galley_copy-v1.jpg` | `docs/assets/zin_ships/overlay/hull_generic_galley_copy-v1.guides.png` | `docs/assets/zin_ships/meshy_input/hull_generic_galley_copy.png` |

Cog v1 copied the ship faithfully but put a cross-shaped finial on the masthead; an edit to remove it redrew the whole ship and baked a dark ground (v2), so v3 is a fresh copy whose brief states the plain masthead. Both are broadside parallel views. The automatic overlay counts the stays of the tall rigs as lengthwise edges, so the ships are read by eye; the masts stand within one degree of vertical, except the galley's fore and mizzen, which rake as the model's do.
