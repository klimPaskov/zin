# The top bar: every element the engine puts on it, what each needs, and where it can stand

The interface lane's inventory of 21 November 2026, written when K218 was withdrawn as the direction (the owner: "propose me more top bar designs").
It holds for any bar design: what the engine draws, what each piece needs to be read and clicked, the screen rules every layout must keep at 1280 x 720, 1600 x 900 and 1920 x 1080, and the faults of the bar in the game today.
Sources: the base game's `interface/topbar.gui` and `interface/alerts.gui` (1.19.5.0), the mod's generator (`tools/content/modules/ui_topbar_layout.mjs`, `ui_topbar.mjs`, `ui.mjs` for the Aoaz bar, `data/ui/topbar_k156.json`), the engine facts the x10 and K218 builds proved (`05_topbar_rebuild.md`, `topbar_design_loop.md`, `topbar_k192.md`), and the interface audit (`docs/plans/audit_20261121/interface.md` sections 2.1 and 7).

## Screen rules every design keeps

- **Windows open at y 92** (`screen.topBarHeight` in `data/ui/kit.json`, K174). A bar body deeper than 92 px covers the top of every window; only a corner at one end may hang deeper (the right corner of x10 and K218 hung to 172 and 186), and the outliner and minimap stand under the right end.
- **The engine anchors an element only at the left edge, the centre or the right edge** of its parent (`UPPER_LEFT`, `CENTER_UP`, `UPPER_RIGHT`). Seven values can stand evenly at one screen width only; at the others they form up to three groups whose gaps grow and shrink. Containers sized in percent could spread them evenly, but the engine finds its elements by name in their own places (the event window's `Description` was lost when moved, builds 21 and 22), so moving engine elements into new containers is untried and risky.
- **The narrow screen decides**: at 1280 the left anchor and the right corner are 1280 px apart. Everything the left half carries and everything the right end carries must fit side by side there.
- **The background is one texture per piece**: the base game's `background` is drawn 2346 px wide from the left (a beam may repeat across it); a piece at the right is its own element anchored right. A piece that must stretch with the screen is a nine-slice or a repeated run.
- **Windows take a bare orientation** (`orientation = upper_right`); quoted lower case fails ("Not a valid orientation", b33). Text boxes and icons take the quoted upper case.
- **The engine colours some figures itself** (red when low, green when rising); a face whose every colour code is dark keeps figures dark on pale labels (x10's ink faces, b33).
- **The masked flag**: the realm's flag (82 x 52 in the base game, 41:26) is drawn through a mask the size of the housing's opening and stretched to it; an opening of another proportion flattens or stretches every flag. The offline renderer draws no masked flag.
- **Engine-drawn things are plain slots**: the flag, every figure, the date (up to "00:00, 30 Vaelei, 1748", 119 px in the date face), the counters on buttons, the alert tiles and the tension figure are drawn by the engine; a design houses them and never paints them in.

## The elements

Sizes are what each needs to read and click; "now" is the bar in the game (K156 with its x10 overlay off).

### The realm

| Element | Engine name | Needs | Notes |
| --- | --- | --- | --- |
| Flag | `player_flag` (masked: `GFX_zin_tb_flag`) | a flat opening of 41:26, at least 77 x 46 | click opens the realm's own view; `observer_flag_overlay` (36 x 30 eye) is centred on it in observer mode |
| Focus shortcut | `national_focus_shortcut` | an invisible hit area | left as the base game places it |

### Seven watched values (the upper row)

| Value | Figure | Sign | Widest real figure | Extra |
| --- | --- | --- | --- | --- |
| Political power | `pol_power` | `pol_power_icon` | 9999 (46 px in a 30 px face) | |
| Stability | `stability` | `stability_icon` | 100% (48) | |
| War support | `war_support` | `war_support_icon` | 100% (48) | |
| Manpower | `manpower` | `manpower_icon` | 999.99K (78) | the widest |
| Factories | `industrial_capacity` | `industrial_capacity_icon` (2 frames) | 9999 (46) | ratio bar `industrial_ratio_bar` |
| Fuel | `fuel_value` | `fuel_icon` (3 frames) | 11.9 m (59) | ratio bar `fuel_ratio_bar` |
| Supply | `supply_value` | `supply_icon` | 100% (48) | ratio bar `supply_ratio_bar` |

Each value: a label that holds only its figure, the sign (28 px, the bar's own icons, K210) standing outside at the label's left end and overlapping it (K206), room between the labels (K207).
A ratio bar is a 45 x 4 progress bar that fits inside the label's foot.

### Five lesser values

| Value | Figure | Sign | Where the engine keeps it | Widest |
| --- | --- | --- | --- | --- |
| Convoys | `convoys_count` | `convoys_icon` | top level; ratio bar `convoys_ratio_bar` | 9999 |
| Command power | `command_power_value` | `command_power_icon` | inside window `cp` | 999 |
| Army experience | `experience_value` | `experience_icon` | inside window `land` | 999 |
| Navy experience | `navy_experience_value` | `navy_experience_icon` | inside window `navy` | 999 |
| Air experience | `air_experience_value` | `air_experience_icon` | inside window `air` | 999 |

The four windows move as wholes (window, sign and figure together); their own backgrounds (`cp_bg`, `land_xp_bg`, ...) are drawn clear.
At 18 to 20 px signs and a hoi_18mbs figure, the five need about 250 to 280 px in a row.

### Fourteen window buttons in four groups

| Group | Buttons (engine names) | Counters and glows |
| --- | --- | --- |
| Realm | `faction_button` (in `faction_button_container`), `decisionview_button`, `intel_agency_button` | `initiative_text` on the League; decisions: `decision_view_alert_glow`, `decisionview_amount_to_take_bg/_items` (and the timeout counter, parked); intelligence: `intelview_ops_prepared_or_completed_bg/_items` (and the available counter, parked) |
| Study and envoys | `technology_button`, `diplomacy_button`, `trade_button` | research: `prototype_rewards_aquired_bg`/`prototype_rewards_aquired`; diplomacy: `non_delivering_contracts` (the delivering counter parked); the engine swaps `GFX_topbar_international_market` onto the diplomacy button for the market, so that texture must match the button's size |
| Craft | `construction_button`, `production_button`, `deployment_button`, `logistics_button` | `production_button_glow` |
| Host | `officer_corp_button`, `army_button`, `navy_button`, `air_button` | |

All fourteen live in `country_menu_window` and its sub-containers (`after_faction_button`, `after_intel_agency_button` at offsets 17 and 72), so they stand in one row whose cells are placed one by one; a button's open window shows as its second frame.
Each needs a seat of at least 34 x 40 with an emblem of 24 px; 14 seats in 4 groups at a 36 px pitch with posts between groups take about 580 px, at a 46 px pitch about 720 px.

### Time and the corner

| Element | Engine name | Needs |
| --- | --- | --- |
| Time window | `time_control_window` (right-anchored container) | holds everything below; may be as large as the piece that houses it |
| Date | `DateText` | 119 px x 23 in the date face, on woad in light text |
| Pause | `pause_button_date` (hit area, Space) and `pause_button_date_paused` (the crimson band behind the date, 206 x 28 at scale 1) | the band scaled to the date's well |
| Speed | `button_speeddown`, `button_speedstep1` to `5` (three frames: unlit, lit, lit while paused), `button_speedup` | a shelf about 150 x 26 |
| Gathering Dark | `threat_value_button` (the engine's tension button: click and tooltip), with the engine's `threat_button`, `threat_icon_glow`, `threat_value` parked | a niche for the mod's lantern (ten tiers, about 40 x 60) and a small label for its figure; ZIN's lantern and figure are laid over it by the Aoaz window |
| Five small buttons | `menu_button`, `help_button`, `dismissed_alerts_button`, `playlist_button`, `achievements_button` | 20 to 22 px each with a sign; not round (K204) |
| Music commands | `toggle_music_commands_win` (slides out, 228 x 42) | room to slide out under or beside the music button |
| Lobby | `reopen_ingame_lobby` and its label | multiplayer only |

### The Aoaz items (ZIN's own window `zin_aoaz_bar_window`, `modules/ui.mjs`)

| Item | Needs |
| --- | --- |
| The age (the Chronicle's button; "4A 1748") with the new-entry jewel | a label about 80 x 16 or more |
| Three meters per realm (sign and value; the values can be words such as "Defiant" or "The Temples") | three labels of about 90 to 130 px |
| The realm button and, for some realms, a panel key | two seats of about 20 to 24 px |
| The Gathering Dark's lantern and figure (laid over the engine's tension button) | the niche above |

### The alerts (`interface/alerts.gui`)

Tiles of 43 x 38 at a 48 px pitch from `alerticon_startposition`, ending `alerticon_endposition` px before the screen's right edge, wrapping 44 px lower; their screen place is the position plus (-1, +1).
Their count changes all the time, so they cannot have one seat each; they can hang from a piece of the bar (under a tier, in a tray) so they do not float.

### Parked (drawn off screen, as the base game parks unused elements)

The old value backgrounds (`pol_power_value_bg` and the others), `nukes`, `armyoverview_buttons_bg`, the engine's tension icon, glow and figure, and the counters named above as parked.

## Room at the three widths (what a design must fit)

| Width | Left edge to the right end's 300 px corner | If the left half holds flag 124 + 14 seats (580) | Left for the lesser values and gaps |
| --- | --- | --- | --- |
| 1280 | 980 px | 704 | 276 px: just the five lesser values (about 280 with signs) |
| 1600 | 1300 px | 704 | 596 px |
| 1920 | 1620 px | 704 | 916 px |

Seven upper values with signs and room between them need about 700 to 850 px in one row, so at 1280 they can share a row with nothing else of that width.

## The faults of the bar in the game today (audit of 21 November, sections 2.1 and 7)

- The bar in every capture is a refused design (K156; x10 is off).
- The Aoaz bar's values are the smallest text on screen: "4A 1748" and "65" at 6 px ink height; "Defiant" red on navy at 3.85:1, under 4.5:1.
- The alert row floats: sixteen framed tiles hang under the bar over the map with nothing behind them.
- A tooltip covers the button that raised it (the Golden Court's key over the Aoaz bar's right end).
- At 1280 the bar covers values (the audit's 1280 captures).
- Every coloured figure fails or nearly fails contrast on navy and on parchment; most labels are 5 to 9 px of ink.
- The army tray's two buttons stand on the map in 70 px frames with no tray (not the bar's own element, but the bar's neighbour).

## What K218's build taught (21 November, withdrawn before it was wired)

- A generated piece drawn on a transparent ground can be cut by its alpha and measured for its wells; the wells then set the layout (the corner's date well, shelf, labels and recesses).
- Seats cut at their measured repeat and laid with posts between groups give a tier made for its buttons; the beam's moulding should be drawn so its repeat need not line up with anything.
- The bar's own value signs were drawn for woad cloth and read murky on walnut; a design with walnut behind the signs needs them lifted in tone (as the lead ruled for x10) or a pale or woad ground behind them.
- A housing's opening drawn 1.70:1 flattens every flag by about 7 %; ask for the opening at 41:26.
- The patch and the files of that build are kept outside the repository, in the lead's notes folder (`k218_build_unwired.patch`, `k218_build/`).
