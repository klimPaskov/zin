# Pictograms pilot and first batch (5 November 2026): generated, awaiting lead review

Status: the revision of the on-map pictograms and a first batch of 20 pictograms are generated, processed, validated and previewed through hoi4-imagegen 0.3.3 (provider `chatgpt_login`, model `gpt-6-luna`). No review approval was recorded, nothing was installed into the repo, and no gfx, gui, reskin or gameplay file was edited. The lead reviews before any further batch.

Route: every request ran at the backend default effort (reported medium). No rate limit, sign-out, revocation or request error occurred. The earlier `refused_efforts` state did not block any request.

## Route and family decisions

- Family `gui_texture` with an explicit pictogram subject in the brief, canvas set to the vanilla frame size. `modifier_stat_icon` was not used, because no item is close to its 30x20 box.
- The `gui_texture` plan text still says "flat interface material ... no scene and no subject". The plan states that caller style anchors win over it (`form_precedence: caller_references`). Every generation returned a subject, so nothing was refused. The conflicting line should still be removed or overridden in the tool before the next batch.
- Pre-steps: `trim_to_subject` (min alpha 16) only. The family's own finishing (`icon` recipe v1, `fit_subject`, margin 0) fitted each to the canvas. No code painted pixels.
- Style anchors (approved with the lead as approver): `art/source/ui/reskin/icons-w4-war.png` (sha256 `6aaa9ebb...`), `art/source/ui/reskin/ui-chrome-chancery.png` (`ce8a4039...`) and `art/source/ui/chronicle/ui-chronicle-codex.png` (`5a8bac81...`). They were used for material and palette only.

## Limits found

- Size within the frame: the family's finishing scales each subject to fill the canvas, and pre-steps cannot disable that. Size differences between the victory point tiers therefore come from aspect ratio only: the village is wide and short (about 11 of 27 px tall), the capital is tall and narrow (27 of 27 px). A tool-level margin or box option would be needed for true size control.
- Frames: where a vanilla texture is a strip, only frame 1 is generated (naval combat 2 frames, harbour 11, eyrie 7, the 15-frame factory strips). The factory strips were excluded from the batch of 20 for this reason.
- The victory point tier-to-frame mapping is still unverified, and the 20-frame strip with its four colour sets is not assembled. The lead's Linux capture decides the mapping.

## Revisions (lead review of the pilot)

Each on-map mark now has a near-black outline prompted, not painted in code, and a dark-on-light value range. Each row lists the candidate id (version 2 unless noted), the provider request id, the processed artifact and the preview sheet under `docs/assets/interface_pictograms/contact_sheets/`.

| Asset (ZIN meaning) | Canvas | Candidate | Provider request | Processed (p1) | Verdict |
| --- | --- | --- | --- | --- | --- |
| `onmap_victorypoints_village` | 29x27 | `interface_pictograms.onmap_victorypoints_village-v2` | `resp_03bf842ae1b69af4016aecc006e2dc87d2979ee0b3e31f93c2` | `processed_png/onmap_victorypoints_village-v2-p1.png` | pass: smallest tier (low and wide, about 11 px tall). Outline is soft, thatch is mid bronze. |
| `onmap_victorypoints_town` | 29x27 | `...town-v2` | `resp_0997adf480e27ecc016aecc05f7e2087d2bdfc46f990d89c38` | `...town-v2-p1.png` | pass: boxy grey wall with one squat gate, no spires. Distinct from the great city. |
| `onmap_victorypoints_city` | 29x27 | `...city-v2` | `resp_0d557821c4c8bb12016aecc0b3e29c87d2923c515e5d8a222c` | `...city-v2-p1.png` | pass: three tall narrow towers. Small amber window lamps are a minor departure from no-gold. |
| `onmap_victorypoints_great_city` | 29x27 | `...great_city-v2` | `resp_09ee8e58279c88a6016aecc107051c87d298161ea4fe7d084c` | `...great_city-v2-p1.png` | pass: wide roofs with twin spires. |
| `onmap_victorypoints_capital` | 29x27 | `...capital-v2` | `resp_09cf34f405fd7ac9016aecc2137b6c87d29604dff2c7c085f9` | `...capital-v2-p1.png` | pass: tallest mark, keep with the gold crown as the only gold. |
| `mapicon_building_airbase` (cliff eyrie with a perched beast) | 27x30 | `...airbase-v2` | `resp_0da841638af78779016aecc26e2bb087d294edf8765f5afaaa` | `...airbase-v2-p1.png` | pass: perched raptor on a ledge. The v1 wing read as a feather and was replaced. |
| `mapicon_low_supply` (empty bowl) | 15x16 | `...low_supply-v2` | `resp_0a3acee6bd082e58016aecc2b916b087d2a4e4e9b4b5d31025` | `...low_supply-v2-p1.png` | pass: one bowl in two shapes. Small but clean. |
| `mapicon_land_combat` | 38x37 | `...land_combat-v2` | `resp_06f314d5ee6596b8016aecc305291487d295b28ccebe9df946` | `...land_combat-v2-p1.png` | pass: crossed spears and shield with a dark outline. |
| `mapicon_naval_combat` (frame 1 only) | 40x33 | `...naval_combat-v2` | `resp_066126a01a81cbea016aecc3bac09c87d2be2bc5a62b138b9b` | `...naval_combat-v2-p1.png` | pass: galley over a wave with a dark outline. |
| `mapicon_building_navalbase_large` (harbour, frame 1 only) | 34x36 | `...navalbase_large-v2` | `resp_0ebd122b1dccbffb016aecc40439c087d2a65612d3b726514c` | `...navalbase_large-v2-p1.png` | pass: lantern tower, mole and hull. Small lamp glow is yellow. |

## First batch of 20 (unit categories and naval ships)

Each row is version 1 unless noted. Vanilla frame sizes: categories 56x46, navy ships 50x34. Each vanilla texture was inspected first (exported to PNG and viewed). Vanilla air categories are modern aircraft and vehicles, and the navy ships carry lettering (CV, BB, DD, SS, CL, CA), so the ZIN versions are beast, galley and siege equivalents with no lettering. Ids and sheets are under `contact_sheets/`.

| Asset (ZIN meaning; vanilla meaning) | Candidate | Provider request | Processed (p1) | Verdict |
| --- | --- | --- | --- | --- |
| `category_fighter` (fast air-beast; fighter plane) | `interface_pictograms.category_fighter-v1` | `resp_0b8c77eeca314d4c016aecc52ef09487d2bd6aaf7bd0ab2f3c` | `category_fighter-v1-p1.png` | pass: winged beast, not aircraft |
| `category_heavy_fighter` (bulkier beast) | `...category_heavy_fighter-v1` | `resp_081a48dd1433c9f1016aecc5a8f66087d29e3d1d6a2b51a879` | `...heavy_fighter-v1-p1.png` | pass: reads as a gargoyle-like beast |
| `category_bomber` (beast with a stone pot) | `...category_bomber-v1` | `resp_05cc9be2df160b82016aecc63b975887d29b47af1d6d97cbfe` | `...bomber-v1-p1.png` | pass |
| `category_tac_bomber` (diving beast with a clay pot) | `...category_tac_bomber-v1` | `resp_025607cc46fcbe7e016aecc6f6d68c87d285e2d3c41e252b21` | `...tac_bomber-v1-p1.png` | marginal: busy pose at 56x46 |
| `category_strat_bomber` (broad wings, huge pot) | `...category_strat_bomber-v1` | `resp_0efc6dd9d5192d0c016aecc762844c87d2bda64471915685c2` | `...strat_bomber-v1-p1.png` | marginal: too close to the bomber in silhouette |
| `category_nav_bomber` (sea beast with a stone weight) | `...category_nav_bomber-v1` | `resp_0886aa143bb1b514016aecc80be16087d2b6c9ab63bbdf63be` | `...nav_bomber-v1-p1.png` | pass |
| `category_cas` (griffin-like close-support beast) | `...category_cas-v1` | `resp_05a78db864480d73016aecc87e2a7c87d291a3acdc212c7338` | `...cas-v1-p1.png` | pass |
| `category_light_infantry` (spearman) | `...category_light_infantry-v1` | `resp_0d0ab4942fb5fa92016aecc8d9ab8887d297e3744cadcc22fc` | `...light_infantry-v1-p1.png` | pass |
| `category_all_infantry` (shield-bearer) | `...category_all_infantry-v1` | `resp_01ab0b13a7df4e39016aecc9452c1c87d28bd46ad0ea58a24a` | `...all_infantry-v1-p1.png` | pass: close to light infantry in silhouette |
| `category_artillery` (trebuchet; vanilla plane-like icon) | `...category_artillery-v1` | `resp_0b816dcb14570e7e016aecc9e1c35487d2892837cdd6782ca0` | `...artillery-v1-p1.png` | pass |
| `category_line_artillery` (ballista) | `...category_line_artillery-v1` | `resp_08eaa6efbdd63f58016aecca5e51a887d2884c45239852c96c` | `...line_artillery-v1-p1.png` | pass |
| `category_all_armor` (plated war-tortoise) | `...category_all_armor-v1` | `resp_023e8a3fa318ee6f016aeccae424c887d28802adbf28eb3389` | `...all_armor-v1-p1.png` | pass |
| `category_all_recon` (hawk on a post) | `...category_all_recon-v1` | `resp_025fcccb2b1fd7d0016aeccb661cf887d290579e2b236debec` | `...all_recon-v1-p1.png` | pass: outline softer than the others |
| `category_support_battalions` (bandage and salve pot) | `...category_support_battalions-v2` | `resp_092093bc36fce79f016aeccc01964087d2accc37a4885e4f30` | `...support_battalions-v2-p1.png` | pass (v2). v1 (`resp_08afd10b8d7a4ccd016aeccbb3c5ac87d2affd12d90da88a68`, staff with cross-bar) was rejected: it reads as a cross, a faith or real-world symbol. |
| `navy_icon_carrier` (galley with a stone roost deck and a beast) | `interface_pictograms.navy_icon_carrier-v1` | `resp_0d9e3ae5c6ef42bd016aeccc40852487d29faacd8fd4a40fa3` | `navy_icon_carrier-v1-p1.png` | pass |
| `navy_icon_battleship` (towered galley with a ram) | `...navy_icon_battleship-v1` | `resp_069c3f6902b76a7f016aeccc8a2fac87d2b6198e8ad47463d2` | `...battleship-v1-p1.png` | pass |
| `navy_icon_destroyer` (small single-masted galley) | `...navy_icon_destroyer-v1` | `resp_04b75f6ee5cbb770016aeccce1f2d887d29e7622a723117fb9` | `...destroyer-v1-p1.png` | pass |
| `navy_icon_submarine` (sea-serpent back breaking the surface) | `...navy_icon_submarine-v1` | `resp_07d4512efc2b8560016aeccd36d6c087d280cdc506daa0e92c` | `...submarine-v1-p1.png` | pass |
| `navy_icon_light_cruiser` (oared galley with one squat tower) | `...navy_icon_light_cruiser-v1` | `resp_08b117307b799132016aeccd7d423487d2a11a6fbbfd3c3f07` | `...light_cruiser-v1-p1.png` | pass |
| `navy_icon_heavy_cruiser` (broad galley with a bronze ram, no towers) | `...navy_icon_heavy_cruiser-v1` | `resp_0f34c13440110c86016aeccdc2f8cc87d2a46d0886cd5c3651` | `...heavy_cruiser-v1-p1.png` | pass: close to the destroyer and battleship |

Processed pixel hashes are in the candidate and artifact records (ledger). Every batch artifact passed `hoi4.image_validate` (family `gui_texture`: size, alpha, style, dds; no findings) and `hoi4.image_preview`.

## Not covered by this batch

- Top-bar and production pictograms: the single-frame top-bar candidates I filtered from `pictograms.json` were not inspected in this pass. The production candidates are factory strips with 15 colour-state frames (`factory_icon_half`, `naval_factory_icon_half`), which need per-frame art and were excluded.
- Rocket site (no ZIN use confirmed), fort icon (`building_fort_icon`) and supply hub strip (`supply_hub_icon_strip`): not produced. The last two were not found under the vanilla gfx paths.
- Frame coverage: the strip frames of the naval combat, harbour and eyrie marks (frame 1 only), and the victory point strip's four colour sets.
- No `hoi4.image_review` approvals, no `hoi4.image_install`, no DDS, no `.gfx` change.

## Open items for the lead

1. Remove or override the "flat material, no subject" line of the `gui_texture` plan before any batch.
2. The victory point size difference is by aspect only (see limits). A tool-level margin or box option would give true in-frame size.
3. Marginal marks to compare side by side: the tactical and strategic bombers, the all-infantry and light-infantry pair, and the heavy cruiser against the battleship.
4. Minor no-gold deviations: the amber window lamps of the city and the yellow lantern of the harbour. Only the capital crown is gold, as the lead asked; the lamps need a ruling.
5. The tier-to-frame mapping of the victory point strip, and the 20-frame strip assembly, need the Linux capture before the strip is built.
