# Interface round 3: review of the Linux captures (15 November 2026)

The owner, on the first three captures: "obviously there are a lot of issues with ui still." This review judges each captured screen as a composition, beside its mock-up where one exists (`docs/plans/ui_overhaul/renders/assembled/windows/`, the notes folder's `interface_r3_mockups/`). Faults are ranked by how much they cost the screen; each names its fix and who owns it. "Interface" means this lane (`tools/content` overrides, sheets, layouts); "map" is the Woven World plan (K136); "art" means an image turn.

The common cause behind most faults: the round reskinned the base game's windows in place. Every element keeps the base game's position and size, and the new materials are laid over that geometry. The mock-ups were drawn as new layouts (bigger type, fewer and larger controls, every group on its own framed plate), and K69 allows layouts to be rebuilt. Until the screens that are seen every session are rebuilt to their mock-ups, they read as the base game recoloured.

## The readability standard (owner decision K152, 14 November 2026)

The owner on the captures: "ui contrasts are bad and badly readable, so a lot of redesigning is needed", "i hate that everything wants to use circle icons" and "i see things that were not created with imagegen and instead replaced with simple code art". Every window this lane touches is held to these rules, checked on a real capture (an overlay build driven on Linux), never only on an offline render:

1. **Text and ground.** Body text is dark on a light ground (vellum, linen) or light on a truly dark ground (walnut, deep woad). No small gold or pale text on mid-tone cloth or wood.
2. **Measured contrast.** The text colour and its ground are sampled from the capture (the ground as the median of the pixels around the glyphs, the text as the median of the glyph cores), and the WCAG ratio holds at least 4.5 to 1 for body text and labels, 3 to 1 for titles of 24 px and more.
3. **The selected state leads.** A selected tab, button or entry is the strongest thing in its row: brighter ground, gold cord, or a raised plate; the unselected ones are quiet. Never the other way round.
4. **Each family its own form.** Round is right where the base game's own family is round: law icons and their like (the politics window's law row may stay round), faction logos, seals, and the round buttons the base game itself draws round. What the owner refuses (K152, K156) is every family being a circle, and every family being any one uniform shape, the clipped tablet included. A family whose base-game counterpart is not round (technologies, decisions, doctrines, ideas, focuses) takes another form, as the base game gives it; the interface frames no content icon (K156).
5. **Generated art only.** Every panel, plate, bar, tab, button face and frame the player sees is cut from a generated picture (sliced, resized and converted by code, never drawn by it).

Each tranche records its measurements in a table under its screen: the element, the text and ground colours sampled, the ratio, and pass or fail.

**What the first measurement showed (politics window, `captures_c51540f35/d2.png`).** The pale labels on walnut measure 10 to 13.5 to 1 (glyph cores against the median ground), and the plain grounds around them are quiet (luminance deviation about 0.017, under the review harness's 0.06). By ratio they pass, and yet the owner finds them hard to read. What fails is size: the labels are the base game's 11 to 13 px faces (ZIN's fonts keep each vanilla face's capital height by design, so every window's text is as small as the base game's, now in a finer serif that thins at that size), packed tight in dense rows. The standard therefore adds two measures:

6. **Size.** Body text and labels at least 16 px line height with capitals of at least 11 px; the faces of rebuilt windows are chosen for that (`hoi_18mbs` and up for labels, `hoi_24header` and up for headings), and a window too small for its text gets more room, not smaller type.
7. **Quiet ground.** The ground under text holds a luminance deviation under 0.06 (wood grain, picture or pattern behind text fails), measured beside the glyphs.

## Circle frames (K152 inventory, 15 November 2026)

An alpha scan of the applied build finds 893 of 4,840 shipped interface textures framed as a circle (transparent corners, drawn centre and edge midpoints, per strip frame); the full list by folder is `circles_inventory.json`. Painted roundels on an opaque ground are not detected by it.

**Which stay round (K156 addition, 14 November 2026).** The same detector run over the base game's own files gives the round share of each family (`circles_inventory.json`, key `k156.vanillaRoundShare`): technology icons 2 percent, decision icons 2, doctrine icons 0, focus icons 39 (in many different frames, not one ring), idea icons 11, faction logos 37, and at vanilla paths each same-path base-game file measured on its own. By that measure 86 of the 893 stay round and 807 change; the list with a reason for each file is `k156.keep` and `k156.change`.

- **Stay round (86):** the 25 root `gfx/interface` buttons whose base-game file is round (add and subtract one, the social icons, the lobby map-mode buttons, the stockpile, convoy-group and orders buttons among them); the four top-bar buttons (achievements, nuke, dismissed alerts, zoom), the officer corps doctrine buttons (4), three of the five `buttons` (add all, the 32 px icon button, quick add), the supply hub and railway map buttons, the medal, raid and air-mission map buttons and the other single files the base game draws round; the faction emblems (21) and the base game's two faction logos, as the base game's faction logos are round; the nine Aoaz realm sigils and the Stranger's Road seal and its socket, which are seals. Law icons are not among the 893 (their pictures are not alpha roundels), and the law row's round slot may stay.
- **Change (807):** the content families the base game does not draw round: technology pictures 279 and the research gates 7, decision icons 171, doctrine icons 64, the people emblems 10 (idea icons, which the owner wants without a frame), and the focus icons 157, which take impressive frames of their own as the base game's do, in the art-debt lane's forms; and the chrome whose base-game file is not round (the 30 other root buttons, 13 of the 14 autonomy icons, the Chronicle category marks and arrows, the Aoaz bar button, the event minimise button and the rest of the single files), each redrawn in its window's own form as that window is rebuilt.

- **Content icons (other lanes' generations, 671):** technology pictures 279, decision icons 171, focus icons 157, doctrine icons 64. They are generated as roundels; the selection screen's spirits and focuses draw them through the engine's own templates, so the circles there come from these pictures. Changing them is a mod-wide icon decision with a large image budget, made family by family (K156), not in an interface tranche.
- **Interface chrome (this lane and the UI overhaul lanes, about 130):** the root `gfx/interface` buttons (55, the add and limit buttons among them), the Aoaz bar (10: its button and the realm sigils), the Chronicle sigils (13) and arrows (2), the people emblems (10), faction logos (23), autonomy icons (14), officer corps buttons and spirits (16), the four top-bar buttons (achievements, nuke, dismissed alerts, zoom), the music player button, the navy, air, supply and raid map buttons, and the Stranger's Road seal and socket. Those on the change list are redrawn in their window's own form as each window is rebuilt (the top bar and the Aoaz bar first); those on the keep list stay round.

## Code-drawn art (K152)

The builder modules of this lane draw no pixels: every interface texture is cut, repeated, resized or converted from a generated sheet (`lib/fit.mjs` fits: nine_slice, exact, cover, contain, repeat, strip, same_shape, frame_tile; the one canvas use, `strip`, only copies generated frames side by side), and the terrain strips and the window pictures are generated. Two things still read as code art on the captures, and both are this lane's to fix:

- **Plain cells used as large fields.** The selection panel, the menu box and the window bodies tile the plain middle of a generated cell (`body`, `plate_mid`, `inset`, `section`) across hundreds of pixels; the cell is generated, but over a large field it reads as one flat slab. Fix: large fields take generated surfaces made for their size (a panel texture with grain and light, drawn at the window's scale), and the plain cells stay for small plates.
- **Flat dark button plates.** The menu, Back, Select Country and START buttons draw the `iron_normal` cell of the neutral button sheet, a near-uniform dark plate. Fix: the buttons of the new shape language (framed tablets) from the coming image turn.

The font atlases are rendered by code from the owner-approved typefaces (K136); they are lettering, not art.

## 1. Map view with the top bar (`linux_k147_int-started.png`, `linux_k147_int-running.png`; mock-up `map_view_mockup-v1.png`)

| Rank | Fault | Fix | Owner |
| --- | --- | --- | --- |
| 1 | The top bar is the base game's geometry: two thin rows of about thirty small icons and values with no grouping, no hierarchy and no breathing room. The mock-up is one tall band: seven resource values with dividers on top, eleven large window buttons under them, the date on its own plate. | Rebuild `interface/topbar.gui` to the mock-up: a 1600-wide two-row band about 130 px tall; the top row holds the resource and realm values in framed cells with dividers; the bottom row holds the window buttons at 64 px, grouped by area (realm, war, economy, lore) with gaps; the date and speed on a framed plate at the right. Keep every engine element name; positions and sizes change. | Interface |
| 2 | The Aoaz bar is a second blue strip laid over the map under the top bar, not part of it. | Attach it to the top bar's lower edge as a framed tab under the flag (as the mock-up), in the band's material, ending in a capped end piece; narrower, with its values in cells. | Interface |
| 3 | The two big buttons at the bottom centre float on the map with nothing behind them. | Put them on a framed tray, as the mock-up does (a Banner Hall plate with a raised centre). | Interface |
| 4 | The map-mode buttons at the right edge are the base game's stacked squares; the minimap and its buttons are the base game's. | A framed vertical rail for the map modes and a framed minimap with four buttons under it, as the mock-up. | Interface |
| 5 | Unit counters, city markers and the map lettering are the base game's. | The Woven World plan (K136): embroidered map names (T2 asks for capitals from Cormorant), new counters and markers. | Map |
| 6 | The date plate is small and crowded with the speed buttons. | Part of fix 1: the date on its own plate, speed as three framed pips. | Interface |
| 7 | The "602 errors" badge at the bottom right. | A debug counter of the diagnostic run; it does not show in a normal game. | none |

## 2. Event window (`linux_k147_int-running.png`; no mock-up for the event window itself)

| Rank | Fault | Fix | Owner |
| --- | --- | --- | --- |
| 1 | It reads as the base game's event window recoloured: the same proportions, the title band, the text box, a small picture in the lower left and the options column to its right. | A ZIN event layout: the picture across the full width under the title band, the text on a vellum page under it, the options stacked under the text, each option a full-width framed button. Needs a mock-up first (an image turn), then the `eventwindow.gui` override. | Interface (mock-up, then layout) |
| 2 | One short option leaves a large empty wood panel beside the picture: the window keeps the base game's fixed height whatever the content. | In the new layout the options follow the text and the window ends after the last option; until then, the options column and the picture can sit side by side at the picture's height, so a single option does not open a panel. | Interface |
| 3 | The picture is small (the base game's 210 x 176) for the space it has. | The full-width layout shows the event picture larger; ZIN's event pictures are generated larger than they ship, so a wider cut needs no new art for the existing events (to confirm per picture). | Interface |
| 4 | The option button is a plain dark plate with small text. | A framed option button in the design system's neutral family, the option text in the label face at the body size. | Interface |

## 3. Country selection (`linux_k147_int-select.png`; build c51540f35: `captures_c51540f35/f3.png` and the ten region tabs `f3_1` to `f3_10`; no mock-up)

The c51540f35 build shows the 1d0763689 fixes: all nine realm entries inside the panel, the Information heading aligned with its lines, and the banner line matching the flag. The tab captures change one earlier reading: a view with many realms wraps to a second row (the first tab view shows 46 small flags in two rows), so the band above the foot is needed and does not close.

| Rank | Fault | Fix | Owner |
| --- | --- | --- | --- |
| 1 | One flat woad slab with no structure: the realm row, the region tabs, the realm list, and the three columns at the foot all lie on one undivided field. | Give each group its own plate, as the politics and State windows now have: the realm row on a section plate, the tabs on a title band, the realm list in an inset well, and the three columns at the foot each on a plate (Information, the ruler and spirits, Brief History). | Interface |
| 2 | A region with seven or fewer realms shows the medium list: big flags with no names, 150 px apart, starting at the left edge (North, Cold, West, Dark, Sun, Magic). A player cannot tell which realm a flag is without hovering. | Name each flag in the medium entry (`country_entry_medium` gets a name line in the label face), and centre the list under the tabs. | Interface |
| 3 | The selected region tab is a dull blue that reads as disabled, while the unselected tabs are bright red: the emphasis is the wrong way round. | The selected tab in the strongest state (the gold-cord Banner Hall plate), the others quiet. | Interface |
| 4 | The middle of the foot is a loose cluster: the ruler's portrait, then a crown, two medallions and a market picture in one row and three roundels under them, with no labels or grid. | The ruler's portrait with the spirits in a labelled 3 x 2 grid on an inset well beside it. | Interface |
| 5 | The small-flag list (12 to 46 realms) starts at the left edge while the tabs are centred; the empty space of a one-row region sits beside it. | Centre each list under the tabs; the band stays for two rows. | Interface |
| 6 | Back and Select Country are flat dark plates; the main action of the screen is the weakest object on it. | Select Country as the primary framed button (Banner Hall, gold cord), Back as a quiet secondary. | Interface |
| 7 | The selected realm shows only thin gold corners; the Other countries entry has an empty cloth where a flag should be. | A full frame or a raised plate behind the selected realm; a mark for Other countries (an open question: the owner's logo is not to be reused or altered without his word). | Interface, art |
| 8 | Four portraits are pale busts while the others are cinematic. | With the portraits lane. | Portraits |

## 4. Main menu and single player (`captures_c51540f35/f1.png`, `f2.png`; no mock-up)

| Rank | Fault | Fix | Owner |
| --- | --- | --- | --- |
| 1 | The owner's ZIN logo (the emblem refined from his `ZinLogoCut.png`, `art/source/branding/branding_emblem_v1.png`; his originals are listed by hash in `docs/plans/zin-lead/STATUS.md`) stands thin and small on a busy sky, and the game's name below it is small type on a flat red rectangle unrelated to the mark. | The mark stays as it is; the title block is designed around it: the logo larger, on a dark ground or framed field that separates it from the sky, the game's name in title lettering directly under it as one block. Title lettering needs the bounded image turn; the logo is never redrawn or replaced without the owner's word. | Interface, art (lettering only) |
| 2 | The menu is a dark slate box of six identical flat bars; nothing leads, and Single Player weighs the same as Quit. | Framed menu buttons in the design system's neutral family, Single Player first and larger; Quit set apart at the foot. | Interface |
| 3 | The title block (upper left) and the menu (centre) have no relation: two objects placed apart on the picture. | One column: emblem, title and menu stacked on the left third, over the darker water, so the city stays clear. | Interface |
| 4 | The base game's build line ("Operation Postern v1.19.4.1 ...") sits inside the menu box; "Friends" (the Paradox account) remains. | The build line in small type at the foot of the screen, out of the menu; Friends hidden with the other account controls. | Interface |
| 5 | "Change background" is a generic dark plate in the corner. | A small framed button in the same family as the menu. | Interface |

## 5. Setup map (`captures_c51540f35/f4.png`; no mock-up)

This capture shows "No Country Selected" because the driver's realm click missed after the tab step (fixed in d47abb8e3); the layout faults stand regardless.

| Rank | Fault | Fix | Owner |
| --- | --- | --- | --- |
| 1 | The base game's setup frame: thin dark strips across the top and bottom with flat dark plates (Interesting Countries, Select Random Country, Back to Menu, Load, Options, START), a dashed-outline date box, an empty flag frame and a large grey arrow. | The frame on Banner Hall bands; START as the primary framed button; the date and age on a framed plate; the arrow replaced by a ZIN pictogram or removed. | Interface |
| 2 | The difficulty and rules panel is a woad block laid over the map's lower right corner, its five difficulty buttons flat and alike. | A framed panel docked to the bottom band; the chosen difficulty in the strongest state. | Interface |
| 3 | The laurel and seal beside START is the base game's achievement-style mark. | A ZIN pictogram (Iron Oath), or none. | Interface, art |
| 4 | The setup map draws the base game's map lettering and borders. | The Woven World plan. | Map |

## 6. The in-game windows (`captures_c51540f35/d00` to `d25`, the applied build c51540f35, started as Aenor)

Judged against the standard. Most of these windows are the base game's layouts reskinned in walnut and woad, so the same faults recur in nearly all of them; they are listed once here, then per window only what is particular.

**Common to almost every window:** the base game's layout and proportions; labels in the base game's 11 to 13 px faces (fails rule 6); the window body and its plates in walnut, which reads as one brown field; round icons (laws, designers, spirits, focuses, research slots, roundel buttons; rule 4); and the base game's own content pictures where ZIN has none (the designer portraits, the tank, ship and plane icons of the research and production laws).

| Window | Capture | Particular faults (ranked) | Fix |
| --- | --- | --- | --- |
| Crown and Council (politics) | d2 | Six identical hooded placeholder figures in the advisor slots; the law and designer slots are the base game's round icons, the research and production row the base game's tank, ship and plane designers; the ideology list's highlight bar overprints "Dominion"; the realm-spirit strip mixes square pictures and round medallions with no grid; the round "+" | Rebuild to the politics mock-up (accepted 13 November): spirits in a tablet grid, advisor slots as tablets with an empty-slot state instead of a figure, the ideology list without the overprint; designer slots hidden where ZIN has no designers; text at rule 6 sizes |
| The Path of Aenor (focus tree) | d3 | Every focus is a round medallion on a dark field; names in 11 px under each | The focus icons take the tablet (the art-debt lane's test); names at 16 px |
| Study (research) | d4 | Four empty slot bars with small "Choose an art to study" text; the left panel narrow over the map | Rebuild with the research mock-up; slot bars as wide tablets with the label at 16 px |
| The Great Fairs | d5 | A small picture in a large empty woad field; two tiny gold buttons | Lay out the field around the picture; wide tablet buttons |
| Commerce | d6 | A dense table of 11 px figures on woad; four gold-rimmed buttons in a row | Table rows at 16 px with alternating quiet grounds; wide tablet buttons |
| Works (construction) | d7 | Two columns, the left mostly empty; small building icons in the right | Rebuild to the works mock-up |
| Craft (production) | d8 | Rows of checkboxes and tiny icons, nothing at a readable size | Rebuild to the craft mock-up |
| Raise and Muster, Host Rolls | d9 | Two narrow panels side by side, the strength bars thin | Rebuild to the raise and muster mock-up |
| Carriage (logistics) | d10 | A table of small numbers; the priority row of tiny icons | Rebuild to the carriage mock-up |
| Host Overview | d11 | A long list of 11 px rows in a woad well, a red footer band | Rebuild to the army overview mock-up; row text at 16 px |
| Navy and Wings overviews | d12, d13 | Mostly empty wells, a gold-framed filter bar, a red footer | Lay out around their content; filters as tablets |
| League | d14 | Round emblems in the weight row; three small goal buttons | Tablet emblems; goal buttons as wide tablets |
| Events and Decisions | d15 | Close to its mock-up in structure; the category headers and decision rows are small text on walnut; round category icons | Text at rule 6 sizes; tablet category icons |
| Court of Whispers | d16 | A large empty vellum field at the foot; small tabs | Lay out to the court mock-up |
| Council of Captains | d17 | Three rows of small figures with round seals | Tablets for the seals; figures larger |
| Tooltips | d18 to d20 | Readable, dark ground, light text, but 11 px | The tooltip face at 16 px line height |
| The Chronicle | d21 | Good structure; the list text small on slate | The list at 16 px |
| The Realms of Aenor, the Golden Court | d22, d23 | Brown windows with small text; the Court's meters thin | Rebuild with the shared panel layout at rule 6 sizes |
| Map modes and map tooltips | d24, d25 | The base game's round map-mode buttons; the tooltips readable | The map-mode rail of the top bar rebuild |

**Order of work (unchanged, now with sizes):** the top bar first, built to rules 1 to 7 from the start; then the event window; then the windows most opened in play (politics, research, decisions, the overviews), each rebuilt to its mock-up with its text at rule 6 sizes.

The in-game screens of the next capture passes are added below as they arrive.


## 7. Capture boot A on the applied build 60ac0971a (capture lane, 29 November 2026)

Aenor, 1600 x 900, live mod, the numbered sweep 1 to 25 then the driver order (53 steps, 50 pictures; step map `captures/linux_20261129/step_map.txt`, sheets `captures/linux_20261129/sheet_1.jpg` to `sheet_5.jpg`, `d00` to `d53`, `error.log` 49 to 65 errors in the corner counter). The run was fed by `C:/zcap/run_a.sh`. Window checks missed (`.miss`) at d31 (commerce), d45 (carriage), d46 and d48 (fairs).

| Rank | Capture | Fault |
| --- | --- | --- |
| 1 | d3 | Aenor's focus tree did not open: after the politics close (`q`) the `alt+q` key left the bare map, so none of the restructured trees (b3 to b5) was captured. Needs its own step with a check on the tree's title and the tree scrolled to its roots. |
| 2 | d27 to d53 | One event, "The Kingdom of Light" (zin_lore.1 form), stood open over every capture from d27 to the last: the answer clicks of steps 28 and 29 (1016, 416 and 1016, 570) did not close it. d28 to d53 show the windows only partly, so the unit tray (d33), Unit Details (d34), the designer (d35, d36), the fleet (d37), Works, Commerce, Craft, Raise and Muster, the ledger tabs and the Great Fairs are all half hidden. The answer position of the event must be re-measured on this build. |
| 3 | d27 to d53, region of the event (x 140 to 525, y 60 to 250 on the sheets) | The event window's layout: the picture frame (the preacher with the bell) lies over the vellum text, the caption plate overprints the picture's lower edge, the text column is cut at the right ("lake passes", "n's to tax") and a second picture strip (ship, tower) sits behind it at the left; the option plate under the text reads as a dark bar. Two events seem to be stacked; either way the window is not readable. Owner: the event window lane (zin-ui-design). |
| 4 | d24, d25 | The map mode panel and the pause menu are not on the pictures: both show the bare map with no panel (the key or click did not reach). Step 24 and 25 need a check by reference picture. |
| 5 | d38 | The April run changed the date (2:00, 2 Lum) and the map to a political colour mode (teal) that stays for every later picture; the map-mode toggle of step 24 never returned the map. |
| 6 | d6, d7, d8, d9, d10, d11 (before the event) | The base windows are on the new frames but the Commerce, Works, Craft and Host Overview wells still show a large dead dark field below a few rows (Commerce: "No realms trade with us yet" in an empty 250 px well; Host Overview: a 600 px empty well). Owner: zin-ui (finishing). |
| 7 | d12 to d17 | Navy, Wings, Events and Decisions, Council of Captains: text at 11 to 12 px; the Council's portraits and the Court of Whispers (d16: not open, the pictures show the bare map) did not draw: d16 and d18 and d20 are bare maps, so the Court of Whispers and the tooltips over political power and the lantern did not show. |
| 8 | d29 | The all map modes window: the right edge list ("States, Supply, Resistance ...") is the base game's flat list, not reskinned. Owner: zin-ui-design (map chrome). |

Not captured by this boot: the Coldor and Mirolon trees, the province and sea panels beyond d26 and d28, the Mantle of Aen display, the top bar overlay, the leader windows, the pause menu, the Annals window. A second boot needs: the event answered first, the focus tree step corrected, and a realm select (`DRIVE_SELECT`) per tree.

### Next: boot B (not run; resume packet, capture lane, 4 December 2026)

Boot B did not run: the PC was short of memory and the lead stopped it. Run it on the next applied build.

- Targets: the Aenor, Coldor and Mirolon trees (with a title check), the province and sea panels, the Mantle, the top bar overlay, the leader windows, the pause menu and the Annals window.
- The tree: `alt+q` did not open it; use `q`, then "Choose a Focus" at 250,464.
- Stuck event: the "The Kingdom of Light" super event lies over the other event; click its own button at 800,534 first, then answer the event (measured on `d28`).
- Realms: `DRIVE_SELECT="546 225"` should pick Coldor (third great realm, computed, not tried). Mirolon is not in that row: use `tag MIR` in a console run (one run per boot).
- Mantle: console `eval_effect AEN = { zin_mantle_open = yes }`, then Events and Decisions.
- Top bar overlay: `lane_a/topbar_overlay.mjs` failed on 4 December with `icons-topbar: found 36 cells, expected 34` (the UI lane's to fix).
- Another project's Linux game can hold the WSL game lock; wait for it before taking a slot (the loop in `C:/zcap/boot.sh`).
