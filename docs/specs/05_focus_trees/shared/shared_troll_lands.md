# Shared tree: the troll lands

**Status:** Proposed. Written on 9 November 2026 for decision K94 (`docs/plans/owner_review_20261105/creature_realms.md`, section Kinds) and the brief of `docs/design/stage2/focus_kinds_a.md`, section 3; not yet reviewed by the lead or the owner. Every focus, spirit, event, name and number below that is not cited to the vault, the bestiary, the roster or an owner decision is proposed, like the peoples' own roots of wave W1.

## Purpose

One focus tree for the troll realms that do not belong to the Troll Forest: the forest trolls of **Moggrum** (Dwarc Forest) and **Hullbrum** (Olsuaon Massif), and the ice trolls of the **Koldrok**: **Vestmurt**, **Torrum**, **Sheekhadar** and **Tinton**. The Troll Forest keeps its regional tree (`regional_troll_forest`: Smash's wood, troll silver paid in coin, the Hearth-Iron), and this tree is its sibling: it neither repeats its focuses, spirits or events nor serves it.

The tree is about **the hour**. A troll is strong while it is dark and slow when the sun finds it, so every raid, march, toll and ruling has a time of day, and the hold keeps count of two things: the **Nights Kept** (how well the hold walks in the dark) and the **Stones** (the trolls the dawn has caught, each lost and each remembered). The forest trolls count the dark in nights; the ice trolls count it in winters, because the Koldrok grow a shell of rime in the cold and sleep under the glacier in summer (proposed, `tools/migrations/additions/peoples.mjs`). From that one mechanic the tree makes three shared branches (**Night Walks**, **Stone at Dawn**, **Silver and Tribute**) and one branch for each kind (**Under the Old Roots** for the forest trolls, **Cold Shell** for the Koldrok), then a late convergence that asks what the hold becomes: a roofed hold that stops walking, or a hold that never comes home.

| Item | Value |
| --- | --- |
| Tree id | `shared_troll_lands` (focus ids `zin_shared_troll_lands_<key>`) |
| Tier | shared (40 to 70 focuses); **56 focuses** |
| Kinds | `trolls`, `koldrok` (`countries: []`) |
| Realms served | Moggrum (MGG), Hullbrum (HLL) from `trolls`; Vestmurt (VST), Torrum (TRR), Sheekhadar (SHH), Tinton (TIN) from `koldrok` |
| What one realm sees | the trunk (4), three shared branches (29), its kind's branch (9) and the convergence (5): **47** |
| Columns, rows | 0 to 18, 0 to 13 |
| Events | namespace `zin_shared_troll_lands`, ids 1 to 6 |
| Spirits | 22 (11 lasting, 11 timed; at most 3 held at once, lasting and timed together: the law, the ground and the hour) |
| Scripted effects, triggers | 10 and 8, all named `zin_shared_troll_lands_...` |
| Opinion modifiers | 5 |
| Data | `docs/design/focus/shared_troll_lands.json` |
| Icon handoff | `tools/content/data/focus_art_subjects_kinds_a/troll_lands.json` |

## Lore basis

- **Established:** forest trolls are a people (bestiary 1.28): huge and hunched, always hungry, in groups of three to five, keeping to the shade, and "turn to stone in sunlight", which the bestiary reads as a slow stiffening, so a troll caught out is slowed and then stilled. Smash is the king of the Troll Forest's trolls and of no others (K22; vault Peoples of Aoaz and Kingdoms Factions and Conflicts). Ice trolls are a kind of the Koldrok, kin of the forest trolls (K94); the vault is silent on them, so everything about their shell, their summer sleep and their winter raids is proposed and written in the old folk's voice.
- **Proposed in the dossiers and the peoples file (used here):** the faith of the Hunger and the Stone, with bog burials and stone-heaps (Dark Lands dossier, bestiary 1.28); trolls write nothing but pile stones in patterns at tribe borders (`languages.json`, Trollish); the oldest unbeaten troll leads each group (bestiary 1.28); the ice trolls' rime shell, their summer sleep under the glaciers, "the heaviest troll of a glacier leads it until the thaw", and their winter coming-down for meat and iron (`peoples.mjs`, glacier_trolls); the Koldrok hosted by Coldor and Melkgard as winter breakers (`creature_realms.md`, hosted beings).
- **Proposed here:** every focus, spirit, event, opinion modifier and number; the Nights Kept, the Stones and the Payers; the walking window; the carriers and the shade-halls; the toll in meat or iron; the choice between a roofed hold and a hold that walks; the coined names (below). Nothing here says why trolls stiffen; the tree follows the bestiary and gives the cause to the old folk's saying.
- **Not used:** Smash and the King-Stones of the Troll Forest (proposed in the vault for that forest only), troll silver as coin (the Troll Forest's), Troy (retired name).

## The realms

| Realm | Tag | Kind | Region | Behaviour | Neighbours the tree names (all guarded by `exists`) |
| --- | --- | --- | --- | --- | --- |
| Moggrum | MGG | trolls | North Lands, Dwarc Forest, 1 state | R | Tolvael, Lomkerm, Horrost, Nuhihal; hirer Tolvael |
| Hullbrum | HLL | trolls | Cold Lands, Olsuaon Massif, 2 states | R | Coldor, Portogalor, Nivaros, Orewele; hirer Coldor |
| Vestmurt | VST | koldrok | Cold Lands, glacier valleys below the Icy crest, 2 states | R | Kvittumm, Portogalor, Coldor; hirers Coldor, Melkgard |
| Torrum | TRR | koldrok | Cold Lands, below the Fearno crest, 1 state | R | Fearno, Horidor; hirers Coldor, Melkgard |
| Sheekhadar | SHH | koldrok | East Lands, Woqood Spires, 1 state | R | Woqood, Orato; hirers Coldor, Melkgard, Woqood |
| Tinton | TIN | koldrok | Cold Lands, once W1 gives it the Koldrok | R | via the kind (no neighbour of its own is named) |

All six are **R** (raiders): they prefer seasonal raids and never annex. The tree therefore has no claim, core or war goal: the expansion a raider wants is a raiding ground, and that is a decision family, not a map change (see Simplifications).

## Design

| Br. | Branch | Columns | Rows | Opens | Focuses | Seen by |
| --- | --- | --- | --- | --- | ---: | --- |
| T | The Hunger and the Stone (trunk) | 8–10 | 0–2 | start | 4 | all six realms |
| A | Night Walks | 16–18 | 3–9 | after the trunk | 9 | all |
| B | Stone at Dawn | 8–10 | 3–8 | after the trunk | 9 | all |
| C | Silver and Tribute | 12–14 | 3–9 | after the trunk | 11 | all |
| D | Under the Old Roots | 0–2 | 3–9 | after the trunk | 9 | forest trolls only (Moggrum, Hullbrum) |
| E | Cold Shell | 4–6 | 3–8 | after the trunk | 9 | Koldrok only (Vestmurt, Torrum, Sheekhadar, Tinton) |
| Z | The count and what the hold becomes | 8–10 | 10–13 | after any one capstone | 5 | all |

Gates: branches D and E are gated by `allow_branch` with `{ "kind": "trolls" }` and `{ "kind": "koldrok" }` (fixed at game start, so a realm never sees the other kind's branch; the layout tool closes the gap). Every other focus is shared; the realm flavour lives in effects (`country` gates in the opinion helpers), in the winter test on the Koldrok's AI weights and in the scripted trigger `in_the_dark`.

### The mechanic: the Turn of the Day

Three country variables, set by the root focus, read by `available`, `ai`, events and scripted effects.

| Variable | Range | Start | Meaning | Moves up | Moves down | Read by |
| --- | --- | ---: | --- | --- | --- | --- |
| `zin_shared_troll_lands_nights` (Nights Kept) | 0 to 100 | 20 | the hold's strength in the dark: how well it walks, hunts and keeps its hours | the trunk fork (+10 or +15), the walking focuses (+10 to +20), each walk (+5, +10 or +15 by style), an event option or two | carrying a band home (event 1: -10; event 4: -5 or -10), each carrying under the carriers (-5); bog burials add +5 per stone | `A Long Night Kept` (30 or more), `The Dark Is Ours` (60 or more), `The Long Dark Is Ours` (50 or more), `The Count of the Hold`, the AI of event 1, decisions |
| `zin_shared_troll_lands_stones` (Stones) | 0 to 50 | 0 | trolls the dawn has caught: a loss and a memorial | `zin_shared_troll_lands_dawn_catches` (1 to 5 a time) | never | the Stones Stand (5 or more, once), `The Stones Stand Tall` (10 or more gives the Ring), `The Count of the Hold` |
| `zin_shared_troll_lands_payers` (Payers) | 0 to 10 | 0 | villages and realms that pay the hold to be left alone or to hire it | `Paid in Meat`, `Paid in Iron`, `The Road Is Ours`, event 2, the toll decisions | a refused toll (decisions lane) | the toll and hire decisions |

**Why the Stones and Payers count single units.** A stone is one troll and a payer one village; both are counts, not tuning values, and their thresholds (5 and 10) are multiples of 5. Every authored reward and gate (gains, costs, thresholds, caps) is a multiple of 5.

**The hour.** A game has no clock, so the dark is modelled twice. For the **forest trolls** it is a window: `zin_shared_troll_lands_abroad`, a country flag set for 30 days by `zin_shared_troll_lands_walk_out` (the first night walk calls it; so does the Walk by Night decision). While the flag stands the hold is out in the dark and carries the timed spirit `out_in_the_dark`; when the window closes the dawn may find the band (event 1: one time in four for quiet bands, one in two for the usual size, three in four for the whole hold). For the **Koldrok** the dark is the winter: the trigger `in_the_dark` is also true while the Cold Lands mechanic's global flag `zin_cold_winter_season` stands (set each year from 1 Mistfall to 1 Thaw, `docs/specs/04_mechanics/cold_lands.md`), so the ice trolls walk by season and need no window. This is the only external dependency of the tree; it is written as a raw condition because the flag is set by another module.

**What the dawn costs.** `zin_shared_troll_lands_dawn_catches(value)` takes the number of trolls the dawn would find and moves it by the hold's habits (each of the Shade-Law, the carriers and the shade-halls: one fewer; the Edge of Dawn: one more; never below none or above five). Each stone found costs 1,000 levies and is added to the Stones. A hold that keeps the stones at home (flag `stones_hold`) gains 5 percent calm per stone; a hold that keeps them on the border (`stones_border`) gains 5 percent will to war per stone; a hold that buries in the bog (`bog_burials`) gains 5 Nights per stone; a hold with carriers loses 5 Nights for each dawn that would have taken a stone. At five Stones the Stones Stand (event 3) fires once.

### Scripted effects and triggers

| Id | Scope | Arguments | What it does |
| --- | --- | --- | --- |
| `zin_shared_troll_lands_add_nights` | country | `value` | adds Nights Kept, clamped to 0 to 100 |
| `zin_shared_troll_lands_spend_nights` | country | `value` | spends Nights Kept, never below 0 |
| `zin_shared_troll_lands_add_payers` | country | `value` | adds Payers, clamped to 0 to 10 |
| `zin_shared_troll_lands_dawn_catches` | country | `value` | the dawn finds a band: stones, levies, memorial effects, the Stones Stand |
| `zin_shared_troll_lands_walk_out` | country | none | a band goes out: Nights Kept +5, +10 or +15 by style, flag `abroad` for 30 days, timed spirit `out_in_the_dark` (only when no other timed spirit runs), then the dawn event with the chance above |
| `zin_shared_troll_lands_neighbours_raided` | country | none | opinion `raided_in_the_dark` (-25, both ways) with the realm's named neighbours |
| `zin_shared_troll_lands_neighbours_trust_the_toll` | country | none | opinion `toll_kept_honestly` (+15, both ways) with the same |
| `zin_shared_troll_lands_neighbours_resent_the_toll` | country | none | opinion `toll_taken_heavy` (-20, both ways) with the same |
| `zin_shared_troll_lands_hirers_pleased` | country | none | opinion `bands_for_the_dark` (+10, both ways) with the realm's hirers |
| `zin_shared_troll_lands_kin_opinions` | country | none | opinion `kin_of_the_heaps` (+20, both ways) with the other troll realms of the same kind (trolls: Moggrum, Hullbrum, Troll Forest; Koldrok: Vestmurt, Torrum, Sheekhadar, Tinton) |

| Trigger | True when | Used by |
| --- | --- | --- |
| `zin_shared_troll_lands_in_the_dark` | flag `abroad` stands, or the realm is Koldrok and `zin_cold_winter_season` stands | decisions, AI |
| `zin_shared_troll_lands_may_walk` | flag `walks_open`, not `abroad`, and 10 or more Nights Kept | Walk by Night |
| `zin_shared_troll_lands_nights_high` | 60 or more Nights Kept | decisions, AI |
| `zin_shared_troll_lands_nights_low` | fewer than 30 Nights Kept | decisions, AI |
| `zin_shared_troll_lands_stones_stand` | 5 or more Stones | Hold a Wake |
| `zin_shared_troll_lands_stones_ring` | 10 or more Stones | Hold a Wake, AI |
| `zin_shared_troll_lands_open_to_hire` | flag `hire_open` | Hire for the Long Dark |
| `zin_shared_troll_lands_takes_toll` | flag `toll_set` | Pay the Meat-Toll |

### Flags

Country flags set by the tree. A flag the tree reads itself is marked; the rest are for the decisions lane (proposed readers in the last column).

| Flag | Set by | Read by |
| --- | --- | --- |
| `root` | `hunger_and_the_stone` | decisions: the tree is started |
| `shade_law`, `edge_of_dawn` | the trunk fork | `dawn_catches`; the AI of the forks; `The Roofed Hold`, `The Hold That Walks` |
| `walks_open` | `the_first_night_walk` | trigger `may_walk`; closed by `The Roofed Hold` |
| `quiet_bands`, `hold_walks` | the walking fork | `walk_out`, `A Long Night Kept`; Walk by Night cost |
| `smokehouses` | `smokehouses_and_salt` | `Paid in Meat` (the larder lasts a year with it, half a year without) |
| `raids_herds`, `raids_steadings` | the raiding fork | Walk by Night targets: herds are taken at no cost to opinion; steadings are taken for iron at a cost to opinion |
| `night_masters` | `the_dark_is_ours` | Walk by Night: opens the Great Walk |
| `stones_open` | `the_stone_at_dawn` | decisions: the stones are a topic |
| `stones_hold`, `stones_border` | the stones fork | `dawn_catches` |
| `wake_open` | `the_wake` | Hold a Wake |
| `border_marked` | `stones_on_the_marches` | decisions: raids may not cross a marked border of a payer |
| `carriers`, `shade_halls` | `the_carriers`, `halls_roofed_against_the_sun` | `dawn_catches` |
| `stone_ring` | `the_stones_stand_tall` | Hold a Wake |
| `stones_stand` | `dawn_catches` | itself (the event fires once) |
| `border_stones`, `gate_stones` | event 3 | Hold a Wake |
| `seen_roads` | event 4 | Walk by Night: fewer dawn finds |
| `toll_stone` | `a_stone_at_the_road` | decisions |
| `hire_open` | `bands_for_hire` | trigger `open_to_hire`; closed by `The Hold That Walks` |
| `toll_set` | `a_toll_on_the_road` | trigger `takes_toll`; closed by `The Hold That Walks` |
| `captains_known` | `the_captains_come` | Hire for the Long Dark: standing offers |
| `pay_meat`, `pay_iron`, `iron_asked` | `paid_in_meat`, `paid_in_iron`, event 2 | the hire and toll decisions: what the hold is paid in |
| `road_kept` | `the_road_is_ours` | the toll decision: cooldown halves |
| `toll_trusted`, `toll_heavy` | the toll fork | `A Name on Every Road`; the toll decision: price and chance of refusal |
| `toll_peace`, `toll_feared` | `a_name_on_every_road` | the toll and hire decisions at their strongest |
| `toll_standing` | `a_name_on_every_road` | the toll and hire decisions: standing offers |
| `challenge_law`, `elders` | the roots fork | decisions: how a quarrel inside the hold ends |
| `bog_burials` | `bog_burials` | `dawn_catches` |
| `heap_script` | `the_heap_script` | the toll decision: it costs less to keep |
| `bounds_walked` | `the_bounds_walked` | Walk by Night: the hold knows its ground |
| `eldest_stone`, `eldest_stays` | event 5 | `Under the Old Roots` (a bunker or experience) |
| `old_roots` | `old_roots_deep` | decisions: the deep halls |
| `shell_open` | `the_rime_comes_in` | Come Down from the Ice |
| `heaviest_stays`, `reweighed` | the weighing fork | event 6 |
| `weighing_old`, `weighing_new` | event 6 | `The Long Dark Is Ours` |
| `winter_road` | `the_ice_road` | Come Down from the Ice: reach |
| `summer_sleep`, `sleepless` | the summer fork | decisions: the thaw |
| `long_dark_masters` | `the_long_dark_is_ours` | Come Down from the Ice at full strength |
| `settled`, `roaming` | the final fork | decisions: the identity of the hold |
| `kin_met` | `kin_at_the_heaps` | hire and toll prices |
| `hour_kept` | `the_long_count` | achievement hook (proposed) |
| `abroad` | `walk_out` | trigger `in_the_dark`, `may_walk` |

## Spirits and lifecycle

The tree never holds more than **three spirits at once** on any route, lasting and timed together: the law, the ground and the hour (section Balance pass of 9 November 2026).

| Slot | Forest trolls | Koldrok |
| --- | --- | --- |
| 1: the law | `shade_law` or `edge_of_dawn` (trunk fork), then `roofed_hold` or `hold_that_walks` (the final fork swaps it) | same |
| 2: the ground | the stones and the kind share one place. Stones: `stone_heaps` (Stone at Dawn), then `stone_ring` (10 or more Stones) or `stone_heaps_kept` (fewer) at the branch capstone. Kind: `root_halls`, then `under_the_roots` (capstone of Under the Old Roots) | the stones as for the forest trolls; kind: `rime_shell`, then `shell_of_the_long_dark` (capstone of Cold Shell). A first stage is given only if no spirit of the ground stands; a second stage clears the ground and gives its greater form |
| 3: the hour | at most one timed spirit (the newest takes the place of the rest) | same |

Lifecycle: every lasting spirit has a starting form, an upgrade and, for the hour, a final identity. The failure form of the stones is the other capstone (`stone_heaps_kept`: a short list of heaps is a hold that lost few, not a failure; the Ring needs losses). Timed spirits: `night_hunt` (180 days, A Long Night Kept), `night_host` (365, The Dark Is Ours), `out_in_the_dark` (30, the walking window), `larder_full` (180 or 365, the herds and the meat), `bands_abroad` (365, the captains), `hired_bands_of_the_dark` (given to a hirer by the hire decision), `dawn_mourning` (90, a wake), `stone_vigil` (180 or 365, the border stones and the eldest), `summer_asleep` and `summer_awake` (365, the summer fork), `long_count_spirit` (730, the end). Only one of them runs at a time: the newest takes the place of the rest, except that `out_in_the_dark` and the 90-day spoils larder are given only when none runs.

| Key | Name | Modifiers | Place |
| --- | --- | --- | --- |
| `shade_law` | The Shade-Law | stability_factor 0.05, army_core_defence_factor 0.1 | the law (trunk fork) |
| `edge_of_dawn` | The Edge of Dawn | war_support_factor 0.1, army_attack_factor 0.1, stability_factor -0.05 | the law (trunk fork) |
| `roofed_hold` | The Roofed Hold | stability_factor 0.1, army_core_defence_factor 0.1, monthly_population 0.05 | the law (final fork) |
| `hold_that_walks` | The Hold That Walks | army_attack_factor 0.1, army_speed_factor 0.1, war_support_factor 0.05 | the law (final fork) |
| `stone_heaps` | The Stone-Heaps | army_core_defence_factor 0.1 | the ground, first stage |
| `stone_ring` | The Ring of Stones | army_core_defence_factor 0.2, war_support_factor 0.05, stability_factor 0.05 | the ground, second stage |
| `stone_heaps_kept` | The Heaps Kept | army_core_defence_factor 0.15, stability_factor 0.05 | the ground, second stage |
| `root_halls` | The Root-Halls | army_core_defence_factor 0.1, army_defence_factor 0.05 | the ground, first stage |
| `under_the_roots` | Under the Old Roots | army_core_defence_factor 0.2, army_defence_factor 0.1, stability_factor 0.05 | the ground, second stage |
| `rime_shell` | The Rime Shell | army_defence_factor 0.1, winter_attrition_factor -0.1 | the ground, first stage |
| `shell_of_the_long_dark` | The Long-Dark Shell | army_defence_factor 0.15, army_attack_factor 0.05, winter_attrition_factor -0.15 | the ground, second stage |
| `night_hunt` | A Long Night Kept | army_attack_factor 0.15, experience_gain_army_factor 0.1 | the hour, 180 days |
| `night_host` | The Night Host | army_attack_factor 0.1, army_speed_factor 0.1, experience_gain_army_factor 0.1 | the hour, 365 days (180 from the decision) |
| `out_in_the_dark` | Out in the Dark | army_attack_factor 0.2, army_speed_factor 0.1 | the hour, 30 days, only when no other timed spirit runs |
| `larder_full` | The Larder Full | stability_factor 0.1, monthly_population 0.05, supply_consumption_factor -0.1 | the hour, 90 (only when no other timed spirit runs), 180 or 365 days |
| `bands_abroad` | Bands Abroad | experience_gain_army_factor 0.15, stability_factor 0.05 | the hour, 365 days |
| `hired_bands_of_the_dark` | Troll Bands in the Line | army_attack_factor 0.1, army_defence_factor 0.05, supply_consumption_factor 0.1 | given to a hirer, not to the realm; not counted |
| `dawn_mourning` | A Wake for a Stone | war_support_factor 0.1, stability_factor -0.05 | the hour, 90 days |
| `stone_vigil` | The Stone Vigil | army_core_defence_factor 0.15, recon_factor 0.1 | the hour, 180 or 365 days |
| `summer_asleep` | The Summer Sleep | stability_factor 0.1, monthly_population 0.05 | the hour, 365 days |
| `summer_awake` | The Sleepless Summer | war_support_factor 0.1, army_attack_factor 0.05, stability_factor -0.05 | the hour, 365 days |
| `long_count_spirit` | The Long Count | experience_gain_army_factor 0.1, war_support_factor 0.05, stability_factor 0.05 | the hour, 730 days |

## Events

All events are fired by effects; the first option of each is the default if the 30-day timer runs out. Pictures are ungated catalogue keys.

| n | Key | Title | Fired by | Picture | Options (effects; AI) |
| ---: | --- | --- | --- | --- | --- |
| 1 | `dawn_catches_the_band` | The Dawn Finds a Band | `walk_out` (30 days after a band goes out) | `generic_wilds` | **Carry them home before the stiffening sets, and pay for the light in Nights.** (Nights -10; 10 army experience; AI 30, x3 with 40 or more Nights, never below 10 Nights)<br>**Raise a stone where they stand.** (`dawn_catches(1)`; AI 40, x0.2 with 40 or more Nights)<br>**Raise the stone and keep a wake for the whole hold.** (`dawn_catches(1)`; `dawn_mourning` 90 days; AI 30) |
| 2 | `the_meat_toll_asked` | A Herdsman at the Toll-Stone | `the_toll_taken` | `strait_toll` | **Take the ox, and name the day it is due again.** (Payers +1; 25 authority; AI 50)<br>**Take the ox, and ask for iron next time.** (Payers +1; 100 troll gear; flag `iron_asked`; AI 30)<br>**Send him home; the hold hunts for its own.** (Nights +10; AI 20) |
| 3 | `the_stones_stand` | Five Stones on the Hill | `dawn_catches` at five Stones, once | `generic_wilds` | **Let them stand where they fell.** (5% calm; AI 30)<br>**Heap the stones along the border.** (`stone_vigil` 180 days; a bunker; flag `border_stones`; AI 40)<br>**Heap them at the gate of the hold.** (10% will to war; 50 authority; flag `gate_stones`; AI 30) |
| 4 | `a_troll_stays_out` | A Troll Who Stayed Out | `the_slow_stiffening` | `generic_wilds` | **Rope him and drag him down before it sets.** (Nights -5; 10 army experience; AI 40)<br>**Let him sit, and ask what he sees.** (`dawn_catches(1)`; Nights +10; flag `seen_roads`; 50 authority; AI 30)<br>**Carry him home on a door and accept the cost.** (Nights -10; 5% calm; AI 30) |
| 5 | `the_eldest_walks_out` | The Eldest Goes Out | `the_eldest_walks_out` (forest trolls only) | `southern_warning` | **Ask him to stay another year.** (flag `eldest_stays`; 50 authority; 20 army experience; AI 30)<br>**Let him walk.** (`dawn_catches(1)`; `stone_vigil` 365 days; flag `eldest_stone`; AI 40)<br>**Walk with him to the edge, and come home alone.** (`dawn_catches(1)`; flag `eldest_stone`; 5% calm and will to war; Nights +10; AI 30) |
| 6 | `a_challenge_at_the_weighing` | A Challenge at the Weighing | `the_weighing` (Koldrok only) | `generic_wilds` | **Weigh them again at dusk.** (25 authority; AI 30)<br>**Back the old heaviest.** (flag `weighing_old`; 5% calm; 15 army experience if `heaviest_stays`; AI 40)<br>**Back the challenger.** (flag `weighing_new`; 10% will to war; -5% calm; Nights +10; AI 30) |

## Opinion modifiers

| Key | Name | Value | Decay | Given by |
| --- | --- | ---: | --- | --- |
| `raided_in_the_dark` | Raided in the Dark | -25 | 0.5 | `raid_the_steadings` |
| `toll_kept_honestly` | A Toll Kept Honestly | 15 | none | `honest_weight` |
| `toll_taken_heavy` | A Heavy Toll | -20 | 0.5 | `heavy_weight` |
| `bands_for_the_dark` | Bands for the Long Dark | 10 | none | `the_captains_come` |
| `kin_of_the_heaps` | Kin at the Heaps | 20 | none | `kin_at_the_heaps` |

## Route plans

**T. The Hunger and the Stone.** The root sets the three variables and tells the player what they mean. The first real choice sits on the second row and is the mechanic's own: **The Shade-Law** (long-term, safe: calm and defence at home, one stone fewer a dawn, Nights +10; historical weight x2) or **The Edge of Dawn** (the short-term gamble: attack and will to war, one stone more a dawn, Nights +15; free-path weight x2). *Groups of Three to Five* closes the trunk with a troll-gear issue and levies, and opens the five branches.

**A. Night Walks.** *The First Night Walk* opens Walk by Night and sends the first band out. The fork is the style of walking: **Quiet Bands** (small, cheap, a quarter chance of the dawn, +5 Nights a walk) or **The Whole Hold Walks** (a force, three in four, +15 a walk, troll gear and will to war). *A Long Night Kept* (30 or more Nights) gives a timed hunt spirit and, for a whole hold, the first stone. Then *Smokehouses and Salt* (a workshop and the flag that doubles a larder) and *Drums in the Dark* (troll gear, arms research, +10 Nights). The second fork is the prey: **Raid the Herds** (a larder, no cost in opinion) or **Raid the Steadings** (iron and will to war, and the neighbours' opinion falls by 25). The capstone *The Dark Is Ours* needs 60 or more Nights and gives a year of the Night Host and the Great Walk. A raider never annexes: the payoff is a walk that is cheaper, safer and bigger.

**B. Stone at Dawn.** *Stone at Dawn* adds `stone_heaps` and opens the stones. The fork is what a stone is: **Stones for the Dead** (kept at the hold: 5 percent calm a stone, then *The Wake*: opens Hold a Wake) or **Stones for the Border** (kept on the border: 5 percent will to war a stone, a bunker, then *Stones on the Marches*: two bunkers and wall research). *The Slow Stiffening* (armour research and event 4) joins them. Then two ways of losing fewer: **The Bearers** (a dawn costs one stone fewer and 5 Nights; 1,000 levies back) or **Halls Roofed Against the Sun** (a dawn costs one stone fewer; a bunker and a high road). The capstone *The Stones Stand Tall* turns the heaps into the Ring (10 or more Stones) or the Heaps Kept (fewer): losing nobody is a valid way to play and gets the quieter spirit.

**C. Silver and Tribute.** *A Stone at the Road* sets the toll-stone ("The Troll Forest takes silver, but this hold takes meat"). The fork is the outward trade: **Bands for Hire** (the hosting realms may hire the hold for the long dark; Koldrok weight x2) or **A Toll on the Road** (neighbours may pay the meat-toll to be left alone; forest weight x2). Hire goes on to *The Captains Come* (bands abroad for a year, hirers pleased); the toll to *The Toll Taken* (event 2). Both meet at **Paid in Meat** (a larder; a year with smokehouses) or **Paid in Iron** (300 troll gear, a smithy, arms research), then *The Road Is Ours* (two high roads), then the third fork: **Honest Weight** (opinion +15, calm) or **Heavy Weight** (100 authority, arms, opinion -20). The capstone *A Name on Every Road* makes the family standing and gives either a toll peace (calm) or a feared toll (will to war).

**D. Under the Old Roots (forest trolls).** *The Oldest Wood* adds `root_halls` and a bunker; the greatest hollow is Ruttoom. The fork is how a group is led: **The Ring of Challenge** (the oldest unbeaten leads; will to war, experience) or **The Ring of Elders** (a council; authority, calm). *Bog Burials* join them (the dead are not wasted: 5 Nights a stone). Then **The Hollows** (two bunkers, wall research) and **The Heap-Script** (ward research; the border patterns), joined by *The Bounds Walked* (a high road, troll gear). *The Eldest Walks Out* fires event 5; the capstone *Under the Old Roots* swaps in the deep spirit and reads the choice: a stone at the border (a bunker) or an eldest kept (experience).

**E. Cold Shell (Koldrok).** *The Rime Comes In* adds `rime_shell`, opens Come Down from the Ice and gives +10 Nights. The fork is the law of the glacier: **The Heaviest Stays** (calm, authority) or **Weighed Again at the Thaw** (will to war, authority), which meet at *The Weighing* (event 6). Then **The Ice Road** (two high roads, the winter road flag) and **Rime Plates** (300 troll gear, armour research). The second fork is the summer: **The Summer Sleep** (a year of calm and growth) or **The Sleepless Summer** (will to war and attack, and a stone). The capstone *The Long Dark Is Ours* (50 or more Nights) swaps in the Long-Dark Shell and reads the weighing.

**Z. The count and what the hold becomes.** *The Count of the Hold* (any one capstone) reads the variables: 60 or more Nights give 30 army experience; fewer than 30 are mended by 20; 10 or more Stones give calm and will to war. The last fork: **The Roofed Hold** (the hold builds, Walk by Night closes for good, the toll and hire stay and cost less; historical weight, Shade-Law weight x3) or **The Hold That Walks** (Walk by Night never closes, the toll and hire shut, troll gear and experience; Edge of Dawn weight x3). *Kin at the Heaps* sets opinion with the other troll realms of the kind. *The Long Count* needs all three shared capstones and gives two years of the Long Count: the late-game ambition and the achievement hook.

## Decision families (proposed, for the decisions lane)

The compiler writes no decisions. Each family below is opened by the named flag, sharpened by the later flag, and is described fully enough to build. Numbers are multiples of 5; costs are authority (PP) unless stated.

| Family | Opened by | Sharpened by | Visible when | What a decision does | Cost | Cooldown | AI use |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Walk by Night** (forest trolls and the Koldrok in the dark) | `walks_open` (`the_first_night_walk`) | `quiet_bands` or `hold_walks`; `night_masters` for the Great Walk; `seen_roads`, `bounds_walked`, `border_marked` lower the dawn's chance | `zin_shared_troll_lands_may_walk`; not `settled` | calls `zin_shared_troll_lands_walk_out` (flag `abroad`, `out_in_the_dark`, Nights, the dawn event); a good return gives spoils: `larder_full` 90 days with `raids_herds`, 100 arms equipment and a drop in a neighbour's opinion with `raids_steadings`. The Great Walk (needs `night_masters`, 60 or more Nights): the whole hold, forced `hold_walks` style, `night_host` renewed for 180 days | 25 (quiet), 25 (usual), 50 (whole hold and the Great Walk) | 60 days (365 for the Great Walk) | R: take it whenever it is available and Nights are 30 or more; the Great Walk when at war or after a year without one |
| **Come Down from the Ice** (Koldrok; the winter form of Walk by Night) | `shell_open` (`the_rime_comes_in`) | `winter_road` (reaches the neighbours' valleys), `long_dark_masters` (full strength), `weighing_old` (calm for 90 days) or `weighing_new` (will to war for 90 days) | `zin_shared_troll_lands_in_the_dark` through the winter flag; not `abroad` | the same walk, in the season: `walk_out`, with a meat or iron spoil and `rime_shell` doubling for the 30 days; `sleepless` costs a stone | 25; 50 with `long_dark_masters` | 60 days | R, winter: take it whenever the winter flag stands and Nights are 30 or more |
| **Hire for the Long Dark** (hosted: Coldor and Melkgard for the Koldrok; Tolvael, Coldor for the forest trolls) | `hire_open` (`bands_for_hire`) | `captains_known`, `pay_meat` or `pay_iron`, `toll_standing`, `kin_met` | the hirer is at war or in a hard winter, the troll realm has `open_to_hire`, and is not `roaming` | the hirer gets `hired_bands_of_the_dark` for 180 days (365 with `toll_standing`); the troll realm gets `bands_abroad` and the pay: `larder_full` 90 days (meat) or 100 troll gear (iron); Payers +1 | 50, paid by the hirer | 180 days per hirer | T for the hirer: the realm at war with the most losses; the troll realm answers yes while it holds fewer than three hirers |
| **Pay the Meat-Toll** (hosted: any neighbour of the realm) | `toll_set` (`a_toll_on_the_road`) | `toll_trusted` or `toll_heavy`, `road_kept`, `heap_script`, `toll_standing`, `toll_peace` or `toll_feared` | the neighbour borders the realm, `takes_toll`, and has not paid this year | the payer gets flag `zin_shared_troll_lands_pays_toll` for 365 days (the AI does not walk against it; raids skip it); the troll realm gets 25 authority and Payers +1 | 25; 50 with `toll_heavy` (a 1 in 4 chance of refusal); 15 with `heap_script` | 365 days | V and T: neighbours of a hold with `toll_trusted` pay as soon as it asks; H realms refuse |
| **Hold a Wake** (forest trolls and Koldrok) | `wake_open` (`the_wake`) | `border_stones` (a defence spirit), `gate_stones` (calm), `stone_ring` | 5 or more Stones (`zin_shared_troll_lands_stones_stand`) | `dawn_mourning` for 90 days, with calm and will to war scaled by the Stones | 25 | 180 days | take it after any dawn that cost a stone |

## AI behaviour

- **R (raiders).** The weights favour the walking and raiding branches for every realm, and *The Edge of Dawn* is weighted x2 under the free-path rule while *The Shade-Law* is x2 under the historical rule. *The First Night Walk* and *The Rime Comes In* are weighted x2 for a Koldrok in the winter (`zin_cold_winter_season`): ice trolls start their year when the dark does.
- **Forest trolls: night.** Walk by Night is the main verb; the AI takes it whenever `may_walk` holds and Nights are 30 or more; Quiet Bands are preferred under the Shade-Law (x2), the whole hold under the Edge of Dawn (x2), herds under quiet bands (x2), steadings under the whole hold (x2).
- **Ice trolls: winter.** Come Down from the Ice is taken only while the winter flag stands; the summer fork prefers the Summer Sleep (x2 historical) and the Sleepless Summer only under the free-path rule (x2).
- **Silver and Tribute.** *Bands for Hire* is x2 for the Koldrok (hosted by Coldor and Melkgard), *A Toll on the Road* x2 for the forest trolls; *Honest Weight* is x2 under the historical rule, *Heavy Weight* is x0.3.
- **The final fork.** *The Roofed Hold* is x3 with the Shade-Law and x2 with a toll; *The Hold That Walks* is x3 with the Edge of Dawn and x2 with whole-hold walks.
- **Event 1** carries the home-or-stone choice by Nights: with 40 or more the AI carries them home (x3), never with fewer than 10.
- No `ai_strategies`: a raider has no certain neighbour; the AI lane (W5) writes the behaviour plans. No focus is weighted whose premise cannot happen: the Koldrok-only branch is hidden from forest trolls and vice versa, and *Hire* and *Toll* are exclusive.
- The weights are a first proposal; the probability auditor's audit-patch-compare cycle has not run (handoff).

## Reward variety

| Kind | Focuses (examples) |
| --- | --- |
| Lasting spirits with a lifecycle | trunk fork (swapped by the last fork), `the_stone_at_dawn` to `the_stones_stand_tall`, `the_oldest_wood` to `old_roots_deep`, `the_rime_comes_in` to `the_long_dark_is_ours` |
| Timed spirits | `a_long_night_kept`, `the_dark_is_ours`, `raid_the_herds`, `paid_in_meat`, `the_captains_come`, the summer fork, `the_long_count` (one runs at a time) |
| Buildings in named places | smokehouses (workshop, capital), `the_hollows` and `stones_on_the_marches` (bunkers), `halls_roofed_against_the_sun`, `the_road_is_ours` and `the_ice_road` (high roads), `paid_in_iron` (a smithy) |
| Equipment and research | troll gear in seven focuses and arms equipment in two, arms research (`drums_in_the_dark`, `paid_in_iron`), armour (`the_slow_stiffening`, `rime_plates`), walls (`stones_on_the_marches`, `the_hollows`), wards (`the_heap_script`) |
| Opinion | `raid_the_steadings`, `the_captains_come`, `honest_weight`, `heavy_weight`, `kin_at_the_heaps` |
| Variable moves | the three variables, with conditional rewards in `the_count_of_the_hold` and the capstones |
| Flags that open decisions | `walks_open`, `shell_open`, `hire_open`, `toll_set`, `wake_open` |
| Events with real options | six events, 18 options |
| Identity change | the last fork: a roofed hold that closes the walks, or a hold that walks and closes the toll |

No claims, cores, wargoals or puppets: see Simplifications.

## Exploit review

- **Nights farming.** Walks give Nights (+5 to +15) but the decision has a 60-day cooldown and an authority cost; Nights buy nothing but focus gates and are capped at 100; the Nights gates (30, 50, 60) are reachable by focus alone, so farming gives no unbounded gain.
- **Stone farming.** Each stone costs 1,000 levies, the Stones cap at 50, and the memorial gains (5 percent a stone) are limited by the engine's own calm and will-to-war caps. Leaving bands out to lose them costs levies and the dawn event can be answered by carrying them home. The Stones Stand fires once. The Sleepless Summer costs one stone once.
- **Payers.** Capped at 10; focuses give at most four; a payer pays once a year.
- **Equipment.** Troll gear comes from seven focuses (200 to 300 each) and arms equipment from two (200 each), each a one-time reward behind a fork or a branch; the most generous route gets about 1,500 pieces of troll gear and 400 of arms across the whole tree; the hire decision's iron is 100 per hire with a 180-day cooldown per hirer.
- **Opinions.** Each opinion modifier is given once by one focus and decays (0.5) where it is negative.
- **Route switching.** Every fork is mutually exclusive (both focuses declare the exclusion); the final fork clears the walking flags or the toll flags for good, so a realm cannot hold both identities.
- **Spirit swaps.** (The stones and the kind no longer swap from their first stage: a second stage clears the ground and gives its greater form; the trunk fork's swap stands.) Every swap names a spirit the route must hold: the stones and the kind swaps follow their branch heads; the final swap tests the Shade-Law flag and otherwise takes the Edge of Dawn.
- **Bypass.** No focus has a bypass; the Koldrok winter test cannot strand a branch because no focus needs winter.
- **Heavy toll.** A once-only windfall (100 authority, 200 arms equipment) paid for by opinion and by a chance of refusal in the decision.

## Focuses

| Br. | Key | Name | Prerequisites | Excl. | x,y | Days | Icon | Available / branch gate | Effects | AI |
| --- | --- | --- | --- | --- | --- | ---: | --- | --- | --- | --- |
| T | `hunger_and_the_stone` | The Hunger and the Stone | none | none | 9,0 | 35 | `troll_club` | none | nights = 20; stones = 0; payers = 0; flag `root` | 100 |
| T | `the_shade_law` | The Shade-Law | hunger_and_the_stone | the_edge_of_dawn | 8,1 | 35 | `scout_lantern` | none | spirit `shade_law`; flag `shade_law`; add_nights(value=10) | 40 (x2 zin_rules_is_historical) |
| T | `the_edge_of_dawn` | The Edge of Dawn | hunger_and_the_stone | the_shade_law | 10,1 | 35 | `beacon` | none | spirit `edge_of_dawn`; flag `edge_of_dawn`; add_nights(value=15) | 25 (x2 zin_rules_is_free) |
| T | `the_groups_counted` | Groups of Three to Five | the_shade_law / the_edge_of_dawn | none | 9,2 | 35 | `levy_muster` | none | troll_gear 200; xp 10; levies 1000 | 80 |
| A | `the_first_night_walk` | The First Night Walk | the_groups_counted | none | 17,3 | 35 | `wild_hunt` | none | add_nights(value=15); flag `walks_open`; walk_out | 70 (x2 kind koldrok and winter season) |
| A | `quiet_bands` | Quiet Bands | the_first_night_walk | the_whole_hold_walks | 16,4 | 35 | `ranger_cloak` | none | flag `quiet_bands`; xp 15; add_nights(value=10) | 40 (x2 flag shade_law) |
| A | `the_whole_hold_walks` | The Whole Hold Walks | the_first_night_walk | quiet_bands | 18,4 | 35 | `war_drums` | none | flag `hold_walks`; will 0.05; troll_gear 200; add_nights(value=20) | 25 (x2 flag edge_of_dawn) |
| A | `a_long_night_kept` | A Long Night Kept | quiet_bands / the_whole_hold_walks | none | 17,5 | 70 | `eye_watchful` | nights > 29 | hour `night_hunt` 180d; xp 20; if flag hold_walks: dawn_catches(value=1); if flag quiet_bands: add_nights(value=10) | 60 |
| A | `smokehouses_and_salt` | Smokehouses and Salt | a_long_night_kept | none | 16,6 | 70 | `workshop_tools` | none | industrial_complex @capital; flag `smokehouses` | 50 |
| A | `drums_in_the_dark` | Drums in the Dark | a_long_night_kept | none | 18,6 | 70 | `siege_trebuchet` | none | troll_gear 200; res zin_cat_arms 1; add_nights(value=10) | 45 |
| A | `raid_the_herds` | Raid the Herds | smokehouses_and_salt / drums_in_the_dark | raid_the_steadings | 16,7 | 35 | `herds` | none | flag `raids_herds`; hour `larder_full` 180d; add_nights(value=10) | 40 (x2 flag quiet_bands) |
| A | `raid_the_steadings` | Raid the Steadings | smokehouses_and_salt / drums_in_the_dark | raid_the_herds | 18,7 | 35 | `banner_black` | none | flag `raids_steadings`; arms 200; will 0.05; neighbours_raided | 25 (x2 flag hold_walks) |
| A | `the_dark_is_ours` | The Dark Is Ours | raid_the_herds / raid_the_steadings | none | 17,9 | 140 | `sun_veiled` | nights > 59 | hour `night_host` 365d; flag `night_masters`; add_nights(value=10); xp 30 | 40 |
| B | `the_stone_at_dawn` | Stone at Dawn | the_groups_counted | none | 9,3 | 35 | `quarry_stone` | none | spirit `stone_heaps` if the ground is empty; flag `stones_open`; tooltip | 70 |
| B | `stones_for_the_dead` | Stones for the Dead | the_stone_at_dawn | stones_for_the_border | 8,4 | 35 | `grave_field` | none | flag `stones_hold`; pp 25 | 40 (x2 flag shade_law) |
| B | `stones_for_the_border` | Stones for the Border | the_stone_at_dawn | stones_for_the_dead | 10,4 | 35 | `pass_fort` | none | flag `stones_border`; bunker @random_owned | 35 (x2 flag edge_of_dawn) |
| B | `the_wake` | The Wake | stones_for_the_dead | none | 8,5 | 35 | `feast_table` | none | flag `wake_open`; calm 0.05; pp 50 | 40 |
| B | `stones_on_the_marches` | Stones on the Marches | stones_for_the_border | none | 10,5 | 70 | `fort_wall` | none | bunker @capital; bunker @random_owned; res zin_cat_walls 1; flag `border_marked` | 40 |
| B | `the_slow_stiffening` | The Slow Stiffening | the_wake / stones_on_the_marches | none | 9,6 | 70 | `rune_stone` | none | res zin_cat_armour 1; event `a_troll_stays_out` | 45 |
| B | `the_carriers` | The Bearers | the_slow_stiffening | none | 8,7 | 35 | `caravan` | none | flag `carriers`; xp 15; levies 1000 | 40 (x2 flag shade_law) |
| B | `halls_roofed_against_the_sun` | Halls Roofed Against the Sun | the_slow_stiffening | none | 10,7 | 70 | `ice_cavern` | none | bunker @capital; infrastructure @random_owned; flag `shade_halls` | 35 |
| B | `the_stones_stand_tall` | The Stones Stand Tall | the_carriers / halls_roofed_against_the_sun | none | 9,8 | 105 | `rune_stone` | none | clear the ground; if stones > 9: spirit `stone_ring`; flag `stone_ring` else: spirit `stone_heaps_kept`; tooltip | 40 |
| C | `a_stone_at_the_road` | A Stone at the Road | the_groups_counted | none | 13,3 | 35 | `toll_house` | none | flag `toll_stone`; pp 25 | 70 |
| C | `bands_for_hire` | Bands for Hire | a_stone_at_the_road | a_toll_on_the_road | 12,4 | 35 | `lone_sword` | none | flag `hire_open`; pp 25 | 30 (x2 kind koldrok) |
| C | `a_toll_on_the_road` | A Toll on the Road | a_stone_at_the_road | bands_for_hire | 14,4 | 35 | `coin_chest` | none | flag `toll_set`; pp 25 | 35 (x2 kind trolls) |
| C | `the_captains_come` | The Captains Come | bands_for_hire | none | 12,5 | 35 | `envoy` | none | hour `bands_abroad` 365d; hirers_pleased; pp 50; flag `captains_known` | 45 |
| C | `the_toll_taken` | The Toll Taken | a_toll_on_the_road | none | 14,5 | 35 | `ledger_coins` | none | event `the_meat_toll_asked` | 45 |
| C | `paid_in_meat` | Paid in Meat | the_captains_come / the_toll_taken | paid_in_iron | 12,6 | 70 | `feast_table` | none | flag `pay_meat`; calm 0.05; add_payers(value=1); if flag smokehouses: hour `larder_full` 365d else: hour `larder_full` 180d | 45 (x2 flag smokehouses) |
| C | `paid_in_iron` | Paid in Iron | the_captains_come / the_toll_taken | paid_in_meat | 14,6 | 70 | `forge_anvil` | none | flag `pay_iron`; troll_gear 300; industrial_complex @capital; res zin_cat_arms 1; add_payers(value=1) | 35 (x2 flag iron_asked) |
| C | `the_road_is_ours` | The Road Is Ours | paid_in_meat / paid_in_iron | none | 13,7 | 70 | `roads_paved` | none | infrastructure @capital; infrastructure @random_owned; add_payers(value=1); flag `road_kept` | 45 |
| C | `honest_weight` | Honest Weight | the_road_is_ours | heavy_weight | 12,8 | 35 | `handshake_oath` | none | flag `toll_trusted`; calm 0.05; neighbours_trust_the_toll | 40 (x2 zin_rules_is_historical) |
| C | `heavy_weight` | Heavy Weight | the_road_is_ours | honest_weight | 14,8 | 35 | `tribute_chest` | none | flag `toll_heavy`; pp 100; arms 200; neighbours_resent_the_toll | 15 (x0.3 zin_rules_is_historical) |
| C | `a_name_on_every_road` | A Name on Every Road | honest_weight / heavy_weight | none | 13,9 | 105 | `compass_rose` | none | flag `toll_standing`; if flag toll_trusted: flag `toll_peace`; calm 0.1; pp 75 else: flag `toll_feared`; will 0.1; xp 20 | 40 |
| D | `the_oldest_wood` | The Oldest Wood | the_groups_counted | none | 1,3 | 35 | `forest_ancient` | allow: kind trolls | spirit `root_halls` if the ground is empty; bunker @capital; tooltip | 70 |
| D | `the_ring_of_challenge` | The Ring of Challenge | the_oldest_wood | the_ring_of_elders | 0,4 | 35 | `sword_shield` | allow: kind trolls | flag `challenge_law`; will 0.05; xp 15 | 35 (x2 flag edge_of_dawn) |
| D | `the_ring_of_elders` | The Ring of Elders | the_oldest_wood | the_ring_of_challenge | 2,4 | 35 | `council_table` | allow: kind trolls | flag `elders`; pp 50; calm 0.05 | 40 (x2 flag shade_law) |
| D | `bog_burials` | Bog Burials | the_ring_of_challenge / the_ring_of_elders | none | 1,5 | 35 | `mushroom_grove` | allow: kind trolls | flag `bog_burials`; calm 0.05 | 45 |
| D | `the_hollows` | The Hollows | bog_burials | none | 0,6 | 70 | `pass_fort` | allow: kind trolls | bunker @capital; bunker @random_owned; res zin_cat_walls 1 | 45 |
| D | `the_heap_script` | The Heap-Script | bog_burials | none | 2,6 | 70 | `rune_stone` | allow: kind trolls | flag `heap_script`; res zin_cat_wards 1; pp 50 | 40 |
| D | `the_bounds_walked` | The Bounds Walked | the_hollows / the_heap_script | none | 1,7 | 70 | `map_unrolled` | allow: kind trolls | infrastructure @random_owned; troll_gear 200; xp 15; flag `bounds_walked` | 40 |
| D | `the_eldest_walks_out` | The Eldest Walks Out | the_bounds_walked | none | 1,8 | 70 | `cliff_edge` | allow: kind trolls | event `the_eldest_walks_out` | 40 |
| D | `old_roots_deep` | Under the Old Roots | the_eldest_walks_out | none | 1,9 | 105 | `tree_silver` | allow: kind trolls | clear the ground; spirit `under_the_roots`; flag `old_roots`; tooltip; levies 1500; if flag eldest_stone: bunker @capital; if flag eldest_stays: xp 20 | 40 |
| E | `the_rime_comes_in` | The Rime Comes In | the_groups_counted | none | 5,3 | 35 | `snow_peak` | allow: kind koldrok | spirit `rime_shell` if the ground is empty; flag `shell_open`; add_nights(value=10); tooltip | 70 (x2 winter season) |
| E | `the_heaviest_stays` | The Heaviest Stays | the_rime_comes_in | weighed_again_at_the_thaw | 4,4 | 35 | `crown_iron` | allow: kind koldrok | flag `heaviest_stays`; calm 0.05; pp 50 | 40 (x2 zin_rules_is_historical) |
| E | `weighed_again_at_the_thaw` | Weighed Again at the Thaw | the_rime_comes_in | the_heaviest_stays | 6,4 | 35 | `ice_field` | allow: kind koldrok | flag `reweighed`; will 0.05; pp 25 | 25 (x2 zin_rules_is_free) |
| E | `the_weighing` | The Weighing | the_heaviest_stays / weighed_again_at_the_thaw | none | 5,5 | 35 | `council_table` | allow: kind koldrok | event `a_challenge_at_the_weighing` | 55 |
| E | `the_ice_road` | The Ice Road | the_weighing | none | 4,6 | 70 | `traders_road` | allow: kind koldrok | infrastructure @capital; infrastructure @random_owned; flag `winter_road` | 50 |
| E | `rime_plates` | Rime Plates | the_weighing | none | 6,6 | 70 | `sword_shield` | allow: kind koldrok | troll_gear 300; res zin_cat_armour 1 | 45 |
| E | `the_summer_sleep` | The Summer Sleep | the_ice_road / rime_plates | the_sleepless_summer | 4,7 | 35 | `ice_cavern` | allow: kind koldrok | flag `summer_sleep`; hour `summer_asleep` 365d; calm 0.05 | 40 (x2 zin_rules_is_historical) |
| E | `the_sleepless_summer` | The Sleepless Summer | the_ice_road / rime_plates | the_summer_sleep | 6,7 | 35 | `ward_circle` | allow: kind koldrok | flag `sleepless`; hour `summer_awake` 365d; dawn_catches(value=1) | 20 (x2 zin_rules_is_free) |
| E | `the_long_dark_is_ours` | The Long Dark Is Ours | the_summer_sleep / the_sleepless_summer | none | 5,8 | 105 | `frozen_gate` | nights > 49; allow: kind koldrok | clear the ground; spirit `shell_of_the_long_dark`; flag `long_dark_masters`; add_nights(value=10); if flag weighing_old: calm 0.05; pp 50; if flag weighing_new: will 0.05; xp 15 | 40 |
| Z | `the_count_of_the_hold` | The Count of the Hold | the_dark_is_ours / the_stones_stand_tall / a_name_on_every_road / old_roots_deep / the_long_dark_is_ours | none | 9,10 | 70 | `heir_rolls` | none | pp 75; if nights > 59: xp 30; if nights < 30: add_nights(value=20); if stones > 9: calm 0.1; will 0.05 | 60 |
| Z | `the_roofed_hold` | The Roofed Hold | the_count_of_the_hold | the_hold_that_walks | 8,11 | 105 | `palace_wards` | none | if flag shade_law: swap `shade_law` to `roofed_hold` else: swap `edge_of_dawn` to `roofed_hold`; industrial_complex @capital; infrastructure @capital; bunker @capital; flag `settled`; clear `walks_open` | 20 (x3 flag shade_law; x2 flag toll_set) |
| Z | `the_hold_that_walks` | The Hold That Walks | the_count_of_the_hold | the_roofed_hold | 10,11 | 105 | `footprints_snow` | none | if flag shade_law: swap `shade_law` to `hold_that_walks` else: swap `edge_of_dawn` to `hold_that_walks`; flag `roaming`; clear `toll_set`; clear `hire_open`; will 0.1; troll_gear 300; xp 30 | 25 (x3 flag edge_of_dawn; x2 flag hold_walks) |
| Z | `kin_at_the_heaps` | Kin at the Heaps | the_roofed_hold / the_hold_that_walks | none | 9,12 | 70 | `concord_circle` | none | kin_opinions; pp 50; flag `kin_met` | 40 |
| Z | `the_long_count` | The Long Count | kin_at_the_heaps | none | 9,13 | 140 | `order_great` | done the_dark_is_ours; done the_stones_stand_tall; done a_name_on_every_road | hour `long_count_spirit` 730d; pp 100; xp 30; flag `hour_kept` | 35 |

Authority is written `pp`, calm `calm`, will to war `will`, army experience `xp`, levies for manpower.

## Route coverage

| Required route (brief, section 3 of `focus_kinds_a.md`) | Implemented | Status | Notes |
| --- | --- | --- | --- |
| Night Walks | A, nine focuses | implemented | forest trolls at night; the Koldrok through the winter test |
| Stone at Dawn | B, nine focuses | implemented | the Stones are the mechanic's second value |
| Silver and Tribute | C, eleven focuses | implemented | tolls, meat-tribute, hire; the Koldrok hosted by Coldor and Melkgard through `hire_open` and `toll_set` |
| Cold Shell (Koldrok only) | E, nine focuses, gated by kind | implemented | |
| Under the Old Roots (forest trolls only) | D, nine focuses, gated by kind | implemented | |
| The mechanic: the Turn of the Day (a variable for Nights Kept, a count of Stones) | `nights`, `stones`, the window `abroad`, the trigger `in_the_dark` | implemented | plus the Payers count |
| Decision families: Hire for the Long Dark, Pay the Meat-Toll, Walk by Night | flags `hire_open`, `toll_set`, `walks_open` | implemented as flags and a full description | plus Come Down from the Ice and Hold a Wake |
| Realms: Moggrum, Hullbrum, Vestmurt, Torrum, Sheekhadar, Tinton | `kinds: ["trolls", "koldrok"]` | serves six | the checker lists all six |
| AI: R, night for forest trolls, winter for ice trolls | weights, `in_the_dark` | implemented | no `ai_strategies` by rule |
| Expansion branch | none | deliberately omitted | R never annexes; the raiding ground is the Walk by Night family |
| Late convergence of four to six focuses | Z, five focuses | implemented | |

## Names coined

New proper nouns are Trollish (rules of `languages.json`: no *i*, no *e*, long vowels doubled, names end in -um, -og, -ug, -ok, -oom or -ur, at most two syllables). None appears in `docs/design/world_names.json` or the vault.

| Name | Gloss | Used for | Where |
| --- | --- | --- | --- |
| **Noggug** | *nogg* "night" + *-ug* "place": the night-place | the heap of pebbles on which a hold counts its nights | `a_long_night_kept`, `the_count_of_the_hold` |
| **Ruttoom** | *rutt* "root" + *-oom* "great place": the great root-place | the greatest hollow of the forest trolls' oldest wood | `the_oldest_wood` |
| **Blegtum** | *bleg* "white" + *tum* "hill": the white hill | the glacier-foot where the ice trolls are weighed | `the_weighing` |

English coinages: the Shade-Law, the Edge of Dawn, the Stones, Nights Kept, Payers, the Bearers, the Heap-Script, the Great Walk, Come Down from the Ice, the Long Count. The ice trolls' own people-name is Koldrok (K94).

## Balance pass of 9 November 2026

### 1. Spirit cap: three at once, lasting and timed together

The rule (`hoi4-focus-trees` section 16; `docs/design/stage2/focus_kinds_a.md` section 2, item 2): no route holds more than three focus-created national spirits at once, lasting and timed spirits both counting while a timed spirit runs.

**Where the spirits come from.** Every `add_spirit`, `swap_spirit`, `remove_spirit` and `timed_spirit` of the focuses, the tree's scripted effects (`walk_out` gives `out_in_the_dark`), the six events (three of them give a timed spirit) and the seven decisions (six of them add a timed spirit, directly or through `walk_out`). The forest trolls (kind `trolls`, for example Moggrum) and the Koldrok (kind `koldrok`, for example Vestmurt) are the two variants: each sees the trunk, the shared branches and one realm branch (Under the Old Roots or Cold Shell). `hired_bands_of_the_dark` is given to a hirer, not to the realm, and is not counted.

**Method.** A search script (kept in the author's scratchpad, not in the repository) plays the tree and the built decisions at random. It completes available focuses in random order (prerequisites, exclusive pairs and `allow_branch` for the variant respected), fires events with a random option (the dawn event follows a walk with the chance the effect gives it), takes decisions at random times when their flags allow (cooldowns ignored, which over-counts how often they overlap) and expires timed spirits by their days. It records the most spirits of the tree held at one moment. The figures are what the search found, a lower bound of the true worst case.

**Before.** Three lasting places (the law of the trunk, the stones, the kind) and ten timed spirits that nothing kept from standing together. Every one of the ten is given by a different focus, event or decision, so a hold that has used its decisions once each carries most of them at the same time.

| Realm | Most held at once before | A set that reaches it | After |
| --- | ---: | --- | --- |
| Moggrum | 10 | `bands_abroad`, `stone_vigil`, `dawn_mourning`, `stone_heaps_kept`, `roofed_hold`, `out_in_the_dark`, `under_the_roots`, `night_host`, `long_count_spirit`, `larder_full` | 3 (6,000 runs, never above) |
| Vestmurt | 10 | `out_in_the_dark`, `larder_full`, `stone_heaps_kept`, `stone_vigil`, `dawn_mourning`, `hold_that_walks`, `night_host`, `long_count_spirit`, `summer_awake`, `shell_of_the_long_dark` | 3 (6,000 runs, never above) |

**After.** A route holds three places and no more:

| Place | Holds | Made by |
| --- | --- | --- |
| The law | `shade_law` or `edge_of_dawn` from the trunk fork, then `roofed_hold` or `hold_that_walks` from the last fork (swapped, never added) | unchanged |
| The ground | one of `stone_heaps`, `stone_ring`, `stone_heaps_kept`, `root_halls`, `under_the_roots`, `rime_shell`, `shell_of_the_long_dark` | the stones branch and the realm branch share it (below) |
| The hour | one timed spirit, or none | the newest takes the place of the rest (below) |

For example `shade_law`, `stone_ring` and `night_host`, or `hold_that_walks`, `shell_of_the_long_dark` and `larder_full`.

**The ground.** The stones and the kind (the forest roots or the ice shell) are two chains of two stages and share one place. A first stage (`the_stone_at_dawn`, `the_oldest_wood`, `the_rime_comes_in`) gives its spirit only if no spirit of the ground stands; a second stage (`the_stones_stand_tall`, `old_roots_deep`, `the_long_dark_is_ours`) clears the ground and gives its greater form, so the later of the two capstones keeps the place. Each focus's tooltip says so.

**The hour.** Every timed spirit of the tree is given through one scripted effect per spirit (`zin_shared_troll_lands_hour_<key>`, fourteen of them), and the newest takes the place of whichever timed spirit runs. Two are small and never push a larger one out: `out_in_the_dark` (the 30-day walking window) and the 90-day larder that a walk brings home as spoils are given only when no other timed spirit runs.

| Change | Where | What it does |
| --- | --- | --- |
| `zin_shared_troll_lands_hour_<key>[_<days>]` (fourteen effects) | scripted effects | `night_hunt` (180), `night_host` (365 and 180), `out_in_the_dark` (30), `larder_full` (90, 180, 365), `bands_abroad` (365), `dawn_mourning` (90), `stone_vigil` (180 and 365), `summer_asleep`, `summer_awake` (365), `long_count_spirit` (730) |
| `zin_shared_troll_lands_hour_clear`, `zin_shared_troll_lands_ground_clear` | scripted effects | hidden removal of every timed spirit, or of every spirit of the ground |
| `zin_shared_troll_lands_hour_runs`, `zin_shared_troll_lands_ground_held` | scripted triggers | true while any timed spirit, or any spirit of the ground, stands |
| `the_stone_at_dawn`, `the_oldest_wood`, `the_rime_comes_in` | focuses | the first-stage spirit is given only if the ground is empty; tooltip |
| `the_stones_stand_tall`, `old_roots_deep`, `the_long_dark_is_ours` | focuses | clear the ground and give the greater form (it was a swap from the first stage); tooltip |
| `a_long_night_kept`, `raid_the_herds`, `the_dark_is_ours`, `the_captains_come`, `paid_in_meat`, `the_summer_sleep`, `the_sleepless_summer`, `the_long_count` | focuses | the `timed_spirit` effect became the call; tooltip |
| `dawn_catches_the_band` option 3, `the_stones_stand` option 2, `the_eldest_walks_out` option 2 | events | the same; tooltips |
| `zin_shared_troll_lands_walk_out` | scripted effect | the window spirit goes through `hour_out_in_the_dark` |
| Walk by Night, the Great Walk, Come Down from the Ice, Come Down in the Long Dark, Hold a Wake, Feast on the Toll, Send the Captains Out | decisions | the timed spirit goes through the `hour` effects; the tooltips say so; Hold a Wake now gives the wake first and the border vigil second, so the vigil (the larger gain) takes the place |
| seven spirits (`night_hunt`, `night_host`, `larder_full`, `bands_abroad`, `summer_asleep`, `summer_awake`, `long_count_spirit`) | spirit icons | named explicitly with the icon of the focus that gave them, because the icon rule finds a spirit only where a focus's own effects give it |

No spirit was deleted and no choice removed: both forks, all three chains and all ten timed spirits stand. What a hold gives up is the overlap: a timed spirit ends the one before it, and the later capstone of the stones and the kind keeps the ground. The Long Count, the last reward, can be ended by any decision that gives a timed spirit after it.

### 2. Decision economy

The rule: authority gained must not exceed about twice the authority spent by the same decision (gain and spend share one cooldown, so the ratio is payout over cost); no free repeatable equipment; manpower grants at most about 500 per 90 days unless paid; every decision has a cooldown. Checked decision by decision, with no change to a number:

| Decision | Cost, cooldown | Payout | Payout over cost |
| --- | --- | --- | ---: |
| Walk by Night | 25, 60 days | Nights; spoils once in 150 days: a 90-day larder, or 100 arms equipment, or 10 army experience | no authority |
| The Great Walk | 50, 365 days | Nights 15, a half-year Night Host | no authority |
| Come Down from the Ice | 25, 60 days | Nights; spoils once in 150 days: a larder, or 100 troll gear (200 with the ice road), or 10 army experience | no authority |
| Come Down in the Long Dark | 50, 60 days | as above, 15 army experience | no authority |
| Hold a Wake | 25, 180 days | a wake or the vigil; 25 authority at the gate stones; 10 army experience with the Ring | 1.0 |
| Feast on the Toll | 25, 365 days | a larder of half a year or a year | no authority |
| Send the Captains Out | 25, 365 days | Payers 1, opinions, a year of Bands Abroad | no authority |

Equipment: the walks hand out 100 pieces (200 troll gear with the ice road) at most once in 150 days and each walk costs 25 or 50 authority, so the gear is paid for and bounded at about 240 to 480 pieces a year; no decision gives equipment without a price and a flag cooldown. Manpower: no decision grants any.

**Left open.** The ice road's 200 troll gear every 150 days is the most generous equipment stream in the tree. It is paid (25 authority per walk) and capped, so it is left as written; a price in Nights would be the next step if the equipment lane finds it too cheap.

### Equipment pace

Vanilla reference (`common/decisions`, measured on the 136 vanilla decisions that add equipment): the repeating purchases grant about ten vanilla battalions' worth (a vanilla infantry battalion needs 100 infantry equipment) per grant: CHL 1000 infantry equipment per 56 days at 50 authority, ETH 2000 per 30 days at 50, BUL five purchases at 90 days, POR 100 per 90 days at no price, DEN 2500 per 180 days at 25. ZIN battalions need less (arms 50, grave arms 60, troll and ogre gear 40, mounts 80 on average of `common/units`), so a grant is counted in battalions' worth (BE) and held to the rule of `data/focus_kinds_a_equipment.json`: at most 10 BE per grant, a cooldown of at least 56 days, a price of at least 5 authority per BE (never under 25). Every amount below is a script constant of the set `zin_kind_equipment` (`common/script_constants/zin_kind_equipment.txt`); `checkEquipment` in `tools/content/modules/focus_kinds_a.mjs` fails the build when a grant breaks the rule.

| Decision | Before | After |
| --- | --- | --- |
| Walk by Night | 25 authority per 60 days; 100 arms (2.0 BE) when the steadings are raided, at most once per 150 days (the flag `spoils_rested` is shared by the three walking decisions) | unchanged; the amount is the constant `troll_steadings_arms` |
| Come down from the Ice | 25 authority per 60 days; 100 troll gear, 200 with the winter road (5.0 BE) when iron is the pay, under the same 150-day flag | unchanged; constants `troll_pay_iron_gear` and `troll_winter_road_gear` |
| Come down in the Long Dark | 50 authority per 60 days; the same gear (5.0 BE), same flag | unchanged; the same constants |

The three decisions share one 150-day gate for any equipment, so a hold takes at most 5 BE per 150 days (12 BE a year) against the 65 BE a year of CHL's single decision, at 5 authority per BE at the top (25 for 5 BE, 50 in the Long Dark). Every one of them is under the vanilla pace in amount, cooldown and price, so nothing was cut. No AI weight was changed.

## Simplifications

1. **No clock.** A game has no time of day; the dark is a 30-day walking window (forest trolls) or the Cold Lands mechanic's winter season (Koldrok). The tree does not resolve the hour inside a day.
2. **No annexation.** The brief makes every realm a raider; there is no claim, core, wargoal or puppet. The raiding ground is a decision family. This is a deliberate gap against the skill's large-tree expansion rule, recorded in the coverage table.
3. **Winter flag from another module.** `zin_cold_winter_season` is set by the Cold Lands mechanic; the tree reads it through a raw condition (the tree checker cannot see another module's flag). If that module changes the flag the trigger and two AI modifiers change with it.
4. **Tuning numbers are literals.** The caps (100, 50, 10), the stone cost (1,000 levies), the calm and will-to-war per stone (5 percent) and the walk chances (25, 50, 75) sit in the tree's scripted effects, because the focus format writes no `script_constants` file; they move to `common/script_constants/` when the format allows.
5. **Stones and Payers are counted in single units** (a stone is one troll, a payer one village); the thresholds are multiples of 5.
6. **Decisions are not written.** The five families above are described for the decisions lane; until they exist the flags are set and documented, and the first walk and the Stones work without them.
7. **No custom GUI.** Nights Kept, Stones and Payers show in tooltips of the focuses that move them; a decision-category header or a scripted GUI is the decisions lane's work.
8. **Layout is the author's grid.** Columns are branch bands and the tool relocates them; the tree was not rendered through the MCP because the builder is not run in this checkout (`tools/content/build.mjs` is another session's).
9. **The hosts' side is not here.** The decisions and events of Coldor and Melkgard (and the neighbours that pay the toll) are written from this tree's flags by the decisions lane.
10. **Icons.** All focuses name catalogue keys (several reused where the catalogue has one troll, one stone and one ice icon); the per-focus plates are the art lane's work from the subject file.
11. **AI weights** are a first proposal without a probability audit.
12. **Troll Forest** is not served; its own tree stays.

## Implementation notes

- **Checked by** `node tools/content/_kinds_a_check.mjs shared_troll_lands`: schema, references, prerequisites, icons, pictures, modifiers and text rules clean; raw blocks: eleven, eight in scripted effects (variable arguments, temporary variables, the random window and the two hidden clearing blocks `hour_clear` and `ground_clear`) and three conditions for the winter flag (the trigger and two AI weights).
- **Realm load.** The tree loads for every realm of the kinds through `kinds`; when W1 moves a realm from `additions` to `realms` it keeps the tree through its `focusTree`.
- **Layout refresh.** The kind branches are gated at game start, so no layout refresh is needed.
- **Event ids.** Event 1 is `zin_shared_troll_lands.1` and is written by name in `walk_out`.

## Acceptance

1. The checker prints `clean` for the tree and lists the six realms.
2. The scratch compile shows branches D and E gated by kind; a forest realm never sees E.
3. `hoi4.focus_render` on a staged copy shows no overlap or crossing (to run when the builder includes the tree).
4. The decisions lane builds the five families from the flags above; the probability auditor audits the weights.

## Decision flags that the focuses set

The decisions lane reads these country flags (set by focus rewards, listed here so that no flag is missing from the spec); what each decision does is described under the decision families above.

| Flag | Note |
| --- | --- |
| `zin_shared_troll_lands_walks_open` | set by a focus of the tree |
| `zin_shared_troll_lands_hire_open` | set by a focus of the tree |
| `zin_shared_troll_lands_stones_open` | set by a focus of the tree |
| `zin_shared_troll_lands_wake_open` | set by a focus of the tree |
| `zin_shared_troll_lands_shell_open` | set by a focus of the tree |
| `zin_shared_troll_lands_toll_set` | set by a focus of the tree |
| `zin_shared_troll_lands_night_masters` | set by a focus of the tree |
