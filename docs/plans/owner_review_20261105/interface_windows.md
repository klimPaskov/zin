# Interface windows lane (6 November 2026)

Owner request of 6 November 2026: an imagegen preview of the assembled interface, then every window defect of the Linux captures fixed until the interface reads as one designed, finished whole. Captures reviewed: `drive4/d9.png` to `d30.png` of the lead's run (1600x900, Aenor, 1 Lum 4A 1748). Acceptance run: the lane's Linux window of 6 November 2026 (build of 4041c959 and 6c4c9c27 with this lane's changes), captures in `docs/plans/ui_overhaul/renders/assembled/linux_20261106/`, each checked against the mockup; the "In game" column gives the verdict.

## Target mockup

`docs/plans/ui_overhaul/renders/assembled/assembled_interface_mockup-v1.png` is the target (hoi4-imagegen, `gui_texture` background, 16:9, `chatgpt_login` on gpt-6-luna; provenance `ui-assembled-mockup-v1` to `-v3` in `art/source/provenance.jsonl`). v1 shows the Chancery window (decisions), v2 the same screen with a Banner Hall production window, v3 with a Chronicle research window. The three are one direction; the map content in them is illustrative only. What the target asks of every window: every slot holds a pictogram (no empty socket or frame), lists and panels fill their window, labels are short and readable in the label face, one material per area, no modern words.

## Defect register

Owner is the lane that fixes it. "Windows" is this lane; "pictograms" is the ZIN pictograms session (its log `pictograms_log.md`, open item 6 for the lead); "map" is the map rebuild (note in the shared session notes, `interface-windows-to-map.md`).

| Window | Defect (capture) | Owner | Fix | In game |
| --- | --- | --- | --- | --- |
| Commerce | Filter buttons read "Continent A/B/C", "Africa", "Europe" and the rest (d14) | map | The eight vanilla continents hold no province; the map generator owns `map/continent.txt` and the continent names | open: still the vanilla continent names (`commerce.jpg`) |
| Commerce | The filter rows run over the sort row: "Realm", "Sent", "Merchant Fleets" overlap the buttons (d14) | windows | `countrytradeview.gui` override: four filters a row in a box tall enough for three rows | fixed (`commerce.jpg`) |
| Commerce | "Automatic Importing" and the other trade labels in vanilla wording | windows (text) | `data/text/trade.windows.json`: the Trade Steward | fixed: "Trade Steward" (`commerce.jpg`) |
| Doctrine | Folder labels overflow their tabs ("Doctrine of the Winged" wraps out) (d27) | windows | `doctrines_view.gui` override: the label face at a width that fits the tab | fixed: one line each (`doctrine.jpg`) |
| Doctrine | The tabs float over the bar beneath it, which shows between them (d27) | windows | A Chronicle body under the folder row | fixed (`doctrine.jpg`) |
| Doctrine | The Sea and Winged folder tabs are flat grey stripes beside the Host tab's shield (`doctrine.jpg`) | doctrine art (`GFX_zin_doctrine_<folder>_tab`, `modules/doctrine_art.mjs`) | Each folder tab needs its own finished emblem plate | open |
| Doctrine | A fourth tab "Hidden Doctrine" for a folder no realm uses (d27) | windows | none needed | fixed: the game shows only the three folders a realm may use (`doctrine.jpg`); a clipping container tried first hid every tab and was removed |
| Doctrine | The sub-doctrine slot is a black keyhole silhouette (d27) | windows | Reskin row: a Chronicle card with its bronze line in every state | fixed: a slate card with its bronze line (`doctrine.jpg`) |
| Doctrine | Stone, timber, leather and red velvet track panels clash (d27) | windows | Every track lies on one Chronicle slate plate (design system principle 1) | fixed: one slate plate (`doctrine.jpg`) |
| Study (research) | The empty slots are blurred grey pills (d12) | windows | Reskin row: the empty-slot plate is the Chronicle selected-row plate, crisp at its size | fixed: crisp slate plates (`study.jpg`) |
| Study | "Research Slots", "Experimental Facilities", "Research speed" (d12) | windows (text) | `data/text/tech.windows.json`: Study Slots, Circles | fixed: Study Slots, Circles, Study Speed (`study.jpg`) |
| Study | Half the panel is an empty plate below the four slots (d12) | windows | A generated scholars' leaf (`study_leaf`) at the foot of the slot list, under the slots | fixed (`study.jpg`) |
| Study | A lone round socket at the top right, an orange square beside "Limited bonuses" (d12) | pictograms | Sockets of the technology sharing group and the bonus mark | fixed by the pictograms lane: a scholars pictogram and a bonus mark (`study.jpg`) |
| The Great Fairs | A huge empty cloth panel (d13) | windows | A generated painting of a fair in the overview panel (`great_fair_panel`, `data/ui/military_ui.json` pictures) | fixed (`great_fairs.jpg`) |
| Recruit and Deploy | Madder-red label plates (d17) | windows | Reskin row: the woad inset; madder is for window titles only | fixed: woad plates (`raise_and_muster.jpg`) |
| Recruit and Deploy | Round sockets beside the rows (d17) | pictograms | | fixed by the pictograms lane (`raise_and_muster.jpg`); the three-lamp priority switches stay, they are controls |
| Recruit and Deploy | "Division Templates", "Division Designer", "decommissioned templates" (d17) | windows (text) | `unit.windows.json`: host rolls, Host Designer | fixed: Host Rolls, Host Designer, retired host rolls (`raise_and_muster.jpg`) |
| Craft | A blank grey plate after the four line buttons (d16) | pictograms | The ship-repair toggle drawn as a bare iron plate | open: still a blank plate (`craft.jpg`) |
| Officer Corps | Black and red silhouettes for the spirit slots, round sockets for chiefs (d19) | pictograms | | half: the chief slots show figures; the spirit slots are still black and red silhouettes (`council_of_captains.jpg`) |
| Officer Corps | "Air Force Command" and the other command headings (d19) | windows (text) | `unit.windows.json`: glossary chair names | fixed: Master of the Host, Lord of the Fleet, Master of the Eyries; window title Council of Captains (`council_of_captains.jpg`) |
| Court of Whispers | Branch labels too small to read (d11) | windows | Intelligence override: the bold label face in reading ink on the pale plates | fixed: bold reading ink (`court_of_whispers.jpg`) |
| Events and Decisions | "Minor Popup", "Event Popup", "News Popup" (d10) | windows (text) | `politics.windows.json`: Small Tidings, Letters, Criers | fixed: Small Tidings, Letters, Criers (`events_decisions.jpg`) |
| War | Orange squares in the header row (d26) | pictograms | Square sockets of the war overview column marks | not reached: no top-bar button opens the war view while the realm is at peace |
| War | "Fielded Manpower", "Minors", "Capitulated" (d26) | windows (text) | `ledger.windows.json`, `diplomacy.windows.json` | not reached (war view) |
| Map view | Two empty bronze frames at the bottom centre (d9) | pictograms | The army bar's new-army and add-commander buttons | open: both frames still empty (`outliner_hint.jpg`) |
| Map view | "ur", "Kau" between the alert marks at the top right (d9) | none | A map place name ("Dontadur") showing between the floating alert marks, as in vanilla; the alert row has no backing by design | as designed |
| Outliner | "These Divisions are unassigned. Right-Click..." (d24) | windows (text) | `unit.windows.json` | fixed (`outliner_hint.jpg`) |
| Map view | "Click to create an empty army for requesting expeditionary forces" (d9) | windows (text) | `core.windows.json` | text written; tooltip not hovered in the run |
| Recruit and Deploy, outliner | Templates named "Test zin_men_knights" (d17, d24) | none in the mod | They come from the 3D lane's acceptance overlay (`tools/acceptance/work/models-ov`), not from the shipped mod | gone from the shipped mod (`raise_and_muster.jpg`) |
