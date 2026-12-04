# Interface round 3: audit (9 November 2026)

Owner, 9 November 2026, after looking at the game: "ui is still way off". This round judges every screen the way the owner does: by composition in the real game, beside its mockup. Sources looked at: the lead's map-view capture of today (`captures/baseline/d00.png`, M11 build, 1600 x 900), the 16 captures of the layout round (`docs/plans/ui_overhaul/renders/assembled/linux_20261109/`), the earlier runs (`linux_20261106`, `linux_20261108`), the per-window mockups (`docs/plans/ui_overhaul/renders/assembled/windows/*_mockup-v1.png`), the assembled mockups, the design system (`docs/specs/07_interface/07_design_system.md`), the lead's review (`docs/plans/zin-lead/visual_qa.md`) and findings (`docs/plans/owner_review_20261105/linux_20261109_findings.md`).

## What is wrong everywhere (the reason the whole reads as "off")

1. **The map view wears two materials stacked.** The top bar is walnut and bronze (sheet `ui-topbar`: "walnut with a gilt line"), the Aoaz bar under it is woad wool with madder roundels, and the design system puts both in the Banner Hall (woad wool, gold cord; §1.2, §7). The mockup shows one woad band with gold cord. It is the first thing the owner sees and it says "two mods glued together".
2. **The top bar's value boxes are three different plates.** Political power, stability and war support sit on `GFX_generic_box_smallest` (a tan bronze button cell), manpower on `GFX_generic_box_96` (a grey dialog cell), the experience boxes on Banner Hall wool. Seven boxes in a row, three materials, two heights.
3. **Windows run to the foot of the screen whatever their content.** Commerce, the Great Fairs, Craft, Works, Carriage and the Court open as full-height columns with their content in the top third and an empty woad field below (the mockups end the window under the content). This is the single largest "unfinished" signal once a window is open.
4. **Flat woad everywhere.** Inside the Banner Hall windows nearly every surface is the same flat woad cloth; groups are separated only by a thin rule, so the eye finds no structure (the mockups use a darker well and a lit section plate per group).
5. **Floating controls on the map.** The army bar's two buttons (mace, helmet) are 70 px framed squares standing on the map with no tray under them; the mockup seats them in a fitted tray. The right-hand column shows four empty black slots above the map-mode bar.
6. **Vanilla leftovers in text.** "Select a Grand Doctrine" (doctrine view, `GRAND_DOCTRINE_SELECTION_TITLE`) is vanilla wording; the sub-doctrine title was fixed in 3c87cab8.

## Screens, ranked by how much the owner sees them

Exposure: A = always on screen, B = opened many times a session, C = opened sometimes, D = once per session or rarely. "Seen" names the newest real capture; "not seen" means no in-game capture exists, so the verdict waits for this round's window.

| Rank | Screen | Exposure | Seen | What looks off, and why |
| --- | --- | --- | --- | --- |
| 1 | Top bar | A | d00 (today) | Walnut band under woad Aoaz bar (material clash); three kinds of value box (tan, grey, woad) with uneven heights; the window-button row is iron squares on a bronze rail, the right block (date, speed lamps, lantern) bronze; nothing matches the woad-and-cord mockup |
| 2 | Aoaz bar | A | d00 | Woad strip with madder roundels, correct material but it reads as a separate widget because the band above it is walnut; its left and right roundel buttons are larger than the values between them |
| 3 | Map view frames (army bar, right column, alerts) | A | d00 | Army bar: two large framed squares floating on the map, no tray; right column: four empty black slots above the map modes; the alert row is framed icons with orange and red rims floating over the map (vanilla behaviour, kept) |
| 4 | Events and decisions | B | events_decisions.jpg | Event filters run on two lines (Small Tidings on the first, Letters and Criers on the second) inside a parchment plate; the category headers and decision rows sit well |
| 5 | Technology (Study board) | B | technology_scrolled.jpg, lead's 9 Nov run | The empty first field is fixed (3c87cab8, seen in the lead's run); long names are cut ("Touch-Hole Hand-G..."); the board is flat slate with no age bands |
| 6 | Production (Craft) | B | craft_line.jpg | Lines in the top fifth, an empty woad column to the foot of the screen |
| 7 | Construction (Works) | B | works.jpg | One queue row in a tall empty well; the building column on the right is tidy |
| 8 | Army (Raise & Muster, Host Rolls) | B | raise_and_muster_training.jpg | Composed; the training lines are 15 px narrower than the priority plate |
| 9 | Focus tree | B | not seen since 6 Nov | Not captured in this round's form; the focus lane rendered trees offline only |
| 10 | Politics | B | not seen (lead saw the portrait) | No capture to judge |
| 11 | Trade (Commerce) | C | commerce.jpg | Counts, steward, table and filters composed; the partner list below is an empty well down to the screen foot |
| 12 | Logistics (Carriage) | C | carriage.jpg | Gear rows composed; an empty band between the rows and the essence block |
| 13 | Doctrine | C | doctrine_host.jpg, doctrine_winged.jpg | Four 424 px tracks overflow at 1600 x 900 (vanilla's fixed track frame); "Select a Grand Doctrine" vanilla wording; bare leaves until a teaching is bought |
| 14 | Officer corps (Council of Captains) | C | council_of_captains.jpg | The stat strips are two rows of tiny figures per branch; chief and spirit slots fine |
| 15 | Intelligence (Court of Whispers) | C | court_of_whispers.jpg | Before founding, a large empty parchment with one sentence |
| 16 | Great Fairs | C | great_fairs.jpg | Picture plate composed; empty well under "No contract is in force" to Send Envoys |
| 17 | Study slots (research slots) | B | study.jpg | Composed |
| 18 | Diplomacy | C | not seen | No capture |
| 19 | Navy, air | C | not seen | No capture |
| 20 | The realm page, the Chronicle | C | not seen | No capture of either in game |
| 21 | Tooltips | A (hover) | events_decisions.jpg | The province tooltip is vanilla's dark box with yellow keys; acceptable but not themed |
| 22 | Super-event window | D | not seen | No capture |
| 23 | Main menu | D | 6 Nov (lead) | Lead's first review: noisy rust plates, uneven lettering; W6 redesigned it, not seen since |
| 24 | Single-player setup, country selection, setup map | D | 6 Nov (lead) | Truncated region tabs, empty portrait and flag frames, a doubled portrait; W6 work not seen since |
| 25 | Options, pause menu | D | not seen | No capture |
| 26 | Loading screens | D | not seen | No capture |

## Offline renders of the screens with no in-game capture (9 November 2026)

`hoi4.gui_render` of the staged build at 1920 x 1080 (fixture: Aenor, 1936.1.1, no runtime lists), `captures/offline/`. The renderer fills no engine list and no runtime portrait, so empty lists and portrait slots below are fixture limits, not findings; each verdict waits for the game.

| Screen | What the render shows |
| --- | --- |
| Politics | Chancery walnut, the active-goal plate and the league button composed; the ideology disc and leader portrait are empty in the fixture; the spirits list below runs to the window foot |
| Diplomacy | Chancery walnut list window; the header filter row is tidy |
| Focus tree | Chronicle slate; the continuous-focus panel on its own plate |
| Event window | Chancery walnut frame, picture frame, vellum reading leaf and option plate composed |
| The realm page | Header picture, emblem roundel and the realm lines composed; generous empty space under the lines |
| The Golden Court | Header picture, four tabs, three meters and the text composed |
| Super-event | The full-screen hall, the title band, the picture, the reading leaf and the quote composed |
| Country selection | A large woad field with "Select Country" on a small tab; the information block and buttons hug the foot; the fixture lists no realm, so the field's look waits for the game |
| Pause menu | Neutral iron, the six buttons on one column, compact |

## Order of work

1. Map view: one Banner Hall top bar (band, value boxes), so the top bar and the Aoaz bar read as one strip; the army bar tray; identify the empty right-column slots.
2. Top-bar windows that open full height: end each window under its content where the engine allows (Commerce, Great Fairs, Craft, Works, Carriage, Court).
3. Events and decisions filters on one row; the doctrine title in ZIN wording; the doctrine tracks within 1600 x 900.
4. Every screen not yet seen: captured in this round's Linux window (capture plan `03_capture_plan.md`), judged beside its mockup, and fixed or carried in `02_status.md`.
