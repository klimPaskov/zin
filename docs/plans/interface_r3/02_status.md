# Interface round 3: per-window status

Rank and exposure as in `01_audit.md`. "Offline" is the `hoi4.gui_render` preview of a staged build beside the mockup; "In game" is the capture of this round's Linux window beside the mockup. Nothing is called fixed until it is seen in game.

| Rank | Screen | Change this round | Offline | In game | Open item (owner) |
| --- | --- | --- | --- | --- | --- |
| 1 | Top bar | Every value on one Banner Hall well (`GFX_zin_tb_value`, `interface/topbar.gui` override in `data/ui/military_ui.json`); the band, date plate, speed lamps, alert plate and overview tray redrawn in Banner Hall wool and gold cord (new `ui-topbar` sheet, hoi4-imagegen `gui_texture` on gpt-6-luna, candidate `interface_r3.ui_topbar_banner_hall-v1`; its provenance waits in `provenance_pending.jsonl` and the sheet, its cell map and `cell_luma.json` ship only in the window, because `art/source/` is a managed path) | values: one well (`captures/offline/topbar_before.png`, `topbar_after.png`) | pending | |
| 2 | Aoaz bar | None yet: judged again once the top bar is woad | | pending | |
| 3 | Map view: big map-mode buttons | The four empty slots get vanilla's four meanings as approved pictograms (helm, wing, galley, eye) on iron and gilt plates (`data/ui/pictograms.json`) | pending | pending | |
| 3 | Map view: army bar | None: vanilla draws the two buttons without a tray; a tray needs a `leadergroups.gui` override | | pending | windows lane, after the window |
| 4 | Events and decisions | The three event filters on one row (`interface/countrydecisionview.gui`, moved from `data/ui/chancery.json` to `data/ui/military_ui.json` so it can be laid out) | pending | pending | |
| 13 | Doctrine | "Choose a Doctrine" in place of the vanilla "Select a Grand Doctrine" (`data/text/tech.windows.json`) | | pending | track width at 1600 x 900 (vanilla 400 px track frame) |
| 5-26 | Every other screen | Captured in the window first (`03_capture_plan.md`) | offline renders of politics, diplomacy, focus, event, realm, court, super-event, country selection, pause menu (`captures/offline/`, audit table) | pending | |

## Open items

| Item | Why it is open | Owner |
| --- | --- | --- |
| Every verdict "in game" | The lead's M12 window is open; this round is next in the queue (`docs/plans/zin-lead/linux_window.md`) | interface round 3, in its window |
| The Banner Hall top-bar sheet, its cell map, `cell_luma.json` entry and provenance | `art/source/` is managed: they ship in the window (step 0 of `03_capture_plan.md`); built and rendered offline from the clean worktree `C:/zr3/wt` with a private `ZIN_ART` | interface round 3, in its window |
| The army bar's two buttons float on the map | Vanilla draws them with no tray; a tray needs a `leadergroups.gui` override and a judgement in game first | interface round 3, after the window's capture |
| Empty lists at game start (Commerce partners, Great Fairs contracts, Works queue, Craft lines) | The mockups are near full height and filled with rows; the wells are empty because no trade, contract or line runs on day one, not because the windows are too tall. An empty-state notice in each well (as the Great Fairs has) is the composed fix | interface round 3, after the window's capture |
| Doctrine tracks overflow at 1600 x 900 | The vanilla track frame is 400 px; four tracks need 1696 px. Fits at 1920 x 1080 | doctrine owner (narrower track art) |
| Re-lay of the windows still on vanilla geometry (politics, diplomacy, construction, army, navy and air overviews, state view, unit leader window) | The scripted-GUI skill requires a reference image before a re-lay, and none of these has a layout mockup yet; the mockups need an image turn. `hoi4.gui_render` of the applied construction view (13 November) shows the vanilla structure under ZIN cloth: the top band overlapping the title (96%), the trade and local factory values drawn over their labels, a 0 x 0 bank icon | interface round 3, in its image turn, then previews |
| Army bar tray and alert row tray | The engine sizes and fills both at run time (`leader_groups_window` width "auto adapts in code"); an offline render cannot show them, so they are tried as `leadergroups.gui` and alert overrides in the round's Linux window | interface round 3, in its window |
| Council of Captains stat strips | Two rows of small figures per branch; needs a layout target first | interface round 3, after the window's capture |
| Full suite on the round's worktree: 4 failures | Three are the map lane's state assignment, roster and culture-coverage files (not touched here); the determinism test compared a staged tree I had edited in place after the build. The window's clean build reruns the suite | interface round 3, in its window |

## Opening the text sweep gates

The K130 rewrite (13 November 2026) wrote the families whose gate was off: diplomacy, factions, tech, unit, ranks, production, politics, ledger and equipment (`tools/content/data/text/<family>.r3.json`), with platform and the module-owned rows following. A gate changes no staged file; it only makes the builder fail on that family's error findings. The proof is the builder's scan run on the integration build's staged tree with the gates opened in trial, from `tools/`:

    node content/checks/gate_trial.mjs <stagedDir> diplomacy,factions,tech,unit,ranks,production,politics,ledger,equipment,platform --report C:/zr3/gate_trial.json

A family it reports clean has its gate set to `banned` in `tools/content/data/text/families.json` with no new build; a family with errors keeps its gate off until they are fixed. The new game words for the owner are in `game_words.md`.

## Layouts on the accepted mock-ups (13 November 2026)

The lead accepted the five round 3 mock-ups as composition references (notes folder `interface_r3_mockups/`). Conditions: nothing lettered or painted in them ships (K126), Banner Hall bars stay madder on linen, diplomacy keeps the engine's action list, the skies chart stays the engine's, the politics laws carry their own ZIN idea icons, and the state view comes last, after its 14 landscape strips (`tools/content/data/ui/terrain_strips.json`).

| Window | State |
| --- | --- |
| Crown and Council (politics) | Laid out (044636fd): spirits in an inset well, the league button on its own well, the ruling party and its pie of alignments on one section plate; offline render beside the anchor and the mock-up in `captures/offline/politics_before_after_mockup.jpg`. The "National Spirit" heading and the "Create Faction" button still use vanilla keys the next build shows rewritten or not; checked in the Linux window |
| Diplomacy | Its vanilla structure already matches the mock-up (a two-column grid of action plates over the list of realm rows); the offline fixture fills neither the chosen realm, its actions nor the rows, so the plates are fitted to the Linux capture |
| Host overview, skies | The same: engine-filled lists the offline renderer leaves empty; laid out on the Linux captures |
| State view | Laid out to its mock-up (offline): the name and the modifiers heading on Banner Hall title bands; owner and claims, building slots, resources, shared buildings and the province strip each in an inset well; population and resistance on a linen plate; every vanilla element keeps its name and position (`military_ui.json` insertAfter Background). The 14 landscape strips ship from `modules/ui_terrain_strips.mjs` (d8bbcfb86). Offline evidence `captures/offline/state_view_after.png` (strip forced to hills in the preview only). The Linux capture judges how far the engine-filled grids reach and the empty band under the strip (vanilla's background is 463 x 653) |

## Fonts and languages (owner decision K136, 14 November 2026)

- Fonts: pairing A, Cormorant with Alegreya, generated and wired (1cca2c377): 46 faces under `art/source/fonts/zin/`, staged by `modules/ui_fonts.mjs` with `interface/zz_zin_fonts.gfx`; the map names, the movement arrows and the language override blocks stay on installed files. Details and sources: `fonts_proposal.md`, "Approved files". Judged in game on the Linux captures.
- Languages: ZIN is English only. `modules/language_copies.mjs` runs after the text scan and gives each of the nine other languages a copy of every English file that has none of its own (`localisation/replace/zin_en_<name>_l_<lang>.yml`) and the installed English value of every reachable vanilla key ZIN does not define (`zin_vanilla_en_l_<lang>.yml`). Estimated size: about 6.7 MB per language (60 MB in the working tree), about 2 MB in git once packed. The build log line `language copies:` gives the exact counts.
- Languages, X13: `checkLanguageCopies` holds every copy to its English file (header, keys, values; no copy without a source) and the vanilla file to reachable vanilla keys no English source defines, so a key rewritten in Aoaz's words leaves it at the next build; the build stops on any finding. The copies are generated only, never edited by hand (lead conditions, 14 November 2026).
- Text gates (lead, 14 November 2026, gate trial on the applied build): diplomacy, factions, tech, unit, ranks, production, politics, ledger, equipment and platform are `banned`; factions after its one near-copy key (FACTION_BUTTON_GO_TO_GOALS_TAB) was rewritten.
- Queued after the Linux captures: redefine the `bitmapfont_override` blocks, which still switch the Chinese, Japanese, Korean, Russian and Polish modes to installed font files (with English text they draw Latin letters, not ZIN's faces). The map names wait for the Woven World plan: `docs/plans/map_style/proposal.md` section 5C, T2 (embroidered capitals from Cormorant).
