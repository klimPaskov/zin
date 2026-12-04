# Shared tree: the yeti clans

**Status:** Proposed. Written 9 November 2026 for decision K94 (`docs/plans/owner_review_20261105/creature_realms.md`, section Kinds) and wave W4a (`docs/design/stage2/focus_kinds_a.md`, section 3). Every focus, spirit, event, name and number below is proposed lore and design; nothing is canon until the owner adopts it, and the text of the tree speaks of the Hum and the songlines as what the yeti believe and do, never as settled history.

## Purpose

One focus tree for the yeti realms that are not the Yeti Lands (`regional_yeti_lands`, the Eldest's Fire) or Ghaahu (in `shared_cold_lands`): **Nuhihal** in the snows of Lerendor's North and **Hiimarhu** on the north arc of the Cold Mountains, both behaviour H (isolated, hostile: they keep the snow, ally with nobody, defend home and war only for claimed ground), and **Poolho** on a northern isle of the Triton's Islands, behaviour T (trader and guide: it sells its furs, its boat-room and its winter guiding to the nearest realms). The yeti remember the land as songs. The tree is about how much of that song a clan keeps, how loudly it hums, which roads the herds take, and who is let into the ring to buy furs.

It is the sibling of `regional_yeti_lands`, which has the Eldest's Fire, the snowline fairs of Fentene, the old truces with Coldor and the Castle, the white silence and the yeti hunt against the dead. This tree repeats none of those focuses, names or events: its clans have no single Eldest's Fire and no truce to sign; they have a songline, a Hum, a herd road and a fair of their own.

| Item | Value |
| --- | --- |
| Tree id | `shared_yeti_clans` (focus ids `zin_shared_yeti_clans_<key>`) |
| Tier | shared (40 to 70 focuses): **53 focuses** in the file |
| Kind served | `kinds: ["yeti"]`, `countries: []` (the three realms are roster additions today and load the tree through their people) |
| Realms | Nuhihal (NUH, H), Hiimarhu (HII, H), Poolho (PLH, T) |
| What one realm sees | 47 focuses: the shared 42 plus its own variants (the snow clans: `the_sung_boundary` and the five snow-fair focuses; Poolho: `the_sung_shore` and the five isle-fair focuses) |
| Columns, rows | 0 to 20, 0 to 12 |
| Events | namespace `zin_shared_yeti_clans`, ids 1 to 6 |
| Spirits | 12 declared; at most 3 held at once, lasting and timed together: the Songs chain, the herd chain and one place shared by the hum and the two seasons (section Spirits) |
| Data | `docs/design/focus/shared_yeti_clans.json` |
| Plate subjects | `tools/content/data/focus_art_subjects_kinds_a/yeti_clans.json` |

## Lore basis

- **Established (vault):** yeti are a people of Aoaz (`Peoples of Aoaz`); their origin and rank are open (`Roots of the Cold Lands`: "where the yeti first came from" is kept open); the Cold Lands carry two peoples of yeti.
- **Proposed in the dossiers (used here):** one people with one sung speech (Yeti Speech, `docs/specs/02_lore/06_languages.md` section 3.22); the mountain hums and must be answered at dusk, a clan with no hum is lost (the Hum, `docs/lore/regions/cold_lands.md` section on the Yeti Lands and Ghaahu); the Eldest sings the clans' names at the winter gathering; the height clans follow the mountain ox (*gharu*, "herd"); Ghaahu's belief that every clan's song is one turn of a song older than the clans (so this tree never claims that belief for its own realms).
- **Proposed in K94 and the W4a brief:** the Hum carries warning and moods a few valleys and nothing like speech over distance; Songs Kept and the Hum's Pitch; Poolho as a trader on a northern isle (the drawing labels it "Poolho Cold Lands"; how the yeti came to be there is not told and the tree never tells it).
- **Proposed here:** every focus, spirit, event, flag and number below; the songs named Huummahal and Hhuumhal; the singer Yalamu; hum-stones; the ring and the fair ground; the seal of fair dealing; the toll at the cairns; the white cloak sent to the Speaker.
- **Not touched:** no mystery of the vault is explained. Why the mountain hums is never said; the last focus makes the clan stop counting and start listening.

## The mechanic

Two country variables, set by the root focus and moved only through the declared effects, so every gain and spend is clamped and documented.

| Name | Range | Start | Meaning |
| --- | --- | --- | --- |
| `zin_yeti_songs` (Songs Kept) | 0 to 100 | 20 | The songlines the clan has walked and sung. Opens paths, passes and trade: thresholds gate focuses and decisions. |
| `zin_yeti_pitch` (the Hum's Pitch) | 0 to 100 | 50 | The clan's gathered voice. Raised for war and the high fairs, lowered for hunger and quarrel. 70 or more is a high hum, 30 or less a low hum. |

**Declared effects** (`scripted_effects`, names from `zin_shared_yeti_clans_`):

| Effect | Inputs | What it does |
| --- | --- | --- |
| `add_songs` | `zin_arg_value` (number, may be negative) | Adds to Songs Kept and clamps to 0..100; the floor is 40 once the flag `zin_shared_yeti_clans_song_held` is set. |
| `add_pitch` | `zin_arg_value` | Adds to the Hum's Pitch and clamps to 0..100; floor 40 with `zin_shared_yeti_clans_hum_loud`, ceiling 60 with `zin_shared_yeti_clans_hum_hushed`; then calls `sync_hum`. |
| `sync_hum` | none | Holds the spirit `high_hum` at pitch 70 or more and `low_hum` at pitch 30 or less, never both, neither between (the spirits also carry a `cancel` on the opposite threshold). |
| `walk_ground` | none | One claim on one state that borders the clan's ground (`random_neighbor_state` of an owned state not owned by the clan). Never a march: the clan only answers a march across it. |

Decision lanes use `add_songs` and `add_pitch` for every change; nothing else writes the two variables.

**Declared triggers** (`scripted_triggers`): `songs_known` (Songs 40 or more), `songs_deep` (60 or more), `songs_whole` (70 or more), `hum_gathered` (Pitch 60 or more), `hum_high` (70 or more), `hum_low` (30 or less). A focus that needs a threshold names the trigger in `available`.

**How the numbers move.** Songs rise by focus (the songline walked, young singers, the fork, the far drive, the long winter's end), by event and by the Walk the Songline decisions. They fall by event and by choice: selling a verse at a fair, sending a singer abroad (`the_songs_walk_out`, minus 10), penning the calves (minus 5), the hard winter, the dead singer's lost verse. Pitch rises with the dusk choir, the loud hum, a gathered fair or a war and falls with the hushed hum, hunger and quarrel. There is no passive decay: the compiler's trees write no `on_action`, and the project rule forbids world-iterating on_actions without permission, so every move is a focus, event or decision and each shows its change in the tooltip. A clan that does nothing keeps what it has.

**What the values do.**

| Value | Effect |
| --- | --- |
| Songs 40+ | `the_song_over_the_pass`, `the_fair_ground`, `the_mountain_answers` open. |
| Songs 60+ | `the_far_line` and `the_roads_kept` open. |
| Songs 70+ | `the_long_song_sung` and the last focus open; the capstone of the Songlines needs the clan to have sung enough. |
| Pitch 70+ | `the_war_hum` opens (loud clan); `high_hum` is held while it lasts. |
| Pitch 60+ | `the_high_fair` and `the_high_strand` open. |
| Pitch 30- | `the_long_quiet` opens (hushed clan); `low_hum` is held while it lasts. |
| Loud (flag) | Pitch never below 40. Hushed (flag) | Pitch never above 60. |
| `song_held` | Songs never below 40 (what the last focus gives). |

The thresholds can be reached by focuses alone, with a few decisions as margin. The songline-first path stands at 55 Songs before the far line (60 after a good result in event 1), and the wild herd's two gains bring a clan to 65 or 70 before the capstone, so a clan needs one to three walkings; a snowline clan that starts the songlines late needs a few more. A loud snowline clan reaches Pitch 70 by focus alone, and a hushed snowline clan reaches 30; a loud high-winter clan is far above 70 and a hushed high-winter clan stands at 50 and needs two Quiet the Hum decisions. Until the decisions lane has built the decision families, every gate stays reachable for the AI and the player through the focuses; the decisions make the margin cheaper.

**Visible home.** Tooltips of every focus that moves a value state the change ("Songs Kept +10"); the spirits `high_hum` and `low_hum` are the pitch's visible face; the Walk the Songline, Quiet the Hum, Follow the Herd and Hold the Fair decision categories show the two values in their description line.

### Flags

Every flag is a country flag with the prefix `zin_shared_yeti_clans_` (written without it below). Each is set by one focus or event and read where listed; none is left unread.

| Flag | Set by | Read by |
| --- | --- | --- |
| `started` | `the_dusk_answer` | every decision family (visible gate) |
| `wintered_high` | `winter_in_the_high_valleys` | event 1 (a settled singers' winter finds the verse faster) |
| `songline_open` | `the_songline_walked` | Walk the Songline |
| `singers_seat` | `the_singers_seat` | Walk the Songline cost |
| `young_singers` | `verses_for_the_young` | event 6 (fewer songs lost); Walk the Songline (Teach a Verse) |
| `one_song` / `many_verses` | the fork | the capstone's spirit swap; Hold the Fair (Sell a Verse needs `many_verses`) |
| `boundary_sung` | `the_sung_boundary` | Renew the Boundary (snow clans) |
| `shore_sung` | `the_sung_shore` | Sound the Shore (Poolho) |
| `songline_far` | `the_far_line` | Walk the Far Line |
| `long_song` | `the_long_song_sung` | Walk the Songline (each walking gives 5 more) |
| `hum_open` | `the_hum_stones` | Quiet the Hum |
| `dusk_choir` | `the_dusk_choir` | Raise the Hum |
| `listeners` | `listeners_on_the_ridge` | Ask the Listeners |
| `hum_loud` / `hum_hushed` | the Hum fork | `add_pitch` floor and ceiling; the capstone; AI |
| `war_hum` / `long_quiet` | the two side focuses | Call the War-Hum / Sing the Snow Silent |
| `clan_taken_in` | event 2 | event 6 (a new hum in the camps eases the winter) |
| `hum_deep` | `the_mountain_answers` | second tier of Quiet the Hum |
| `herd_open` | `the_herd_calendar` | Follow the Herd; event 6 |
| `herd_wild` / `herd_kept` | the herd fork | events 3 and 6, `the_roads_kept`, Follow the Herd |
| `herd_toll` | `the_road_toll` | Set a Meat-Toll; `where_the_herd_meets_the_fair` |
| `herd_guard` | `the_herd_guard` | Set the Herd Guard |
| `roads_kept`, `herd_far` | `the_roads_kept` | second tier of Follow the Herd |
| `fair_open` | `the_fur_harvest` | Hold the Fair |
| `fair_ground` | `the_fair_ground` | Hold a Fair at the Clan's Fire |
| `invited` / `snow_closed` | snow-clan fork | event 6, `the_high_fair`, Hold the Fair |
| `toll_cairns` | `the_toll_at_the_cairns` | Take the Toll at the Cairns |
| `false_road` | event 4 | `the_high_fair` (a little more authority from the strangers who come back for the right road) |
| `strand_open` / `skippers_carry` | Poolho fork | event 6, Hold the Fair |
| `fair_high` | `the_high_fair`, `the_high_strand` | Hold the High Fair |
| `herd_fair` | `where_the_herd_meets_the_fair` | Drive the Herd to the Fair |
| `one_voice` | `the_names_sung_at_midwinter` | event 6 |
| `snow_kept` | `the_snow_kept` | Seal the Passes |
| `songs_abroad` | `the_songs_walk_out` | Send a Singer Abroad |
| `song_held` | `what_the_song_is_for` | `add_songs` floor |

## Design

| Br. | Branch | Rows | Realms | Focuses | Role |
| --- | --- | --- | --- | ---: | --- |
| T | Trunk: The Dusk Answer | 0 to 2 | all | 4 | root, the wintering fork, the spring count |
| A | Songlines | 3 to 8 | all (one variant each) | 10 | the song as paths, passes and claims; the Songs Kept fork |
| B | The Hum | 3 to 8 | all | 10 | the pitch as war and quiet; the Hum fork |
| C | Herd Roads | 3 to 8 | all | 10 | roads, calves, the wild or kept herd, tolls |
| D | Fur and Fair | 3 to 8 | all (shared 3) | 13 | goods and the fair: 3 shared, 5 snow clans, 5 isle |
| V | Late convergence | 10 to 14 | all | 6 | the names sung, the herd at the fair, the long winter, the final fork, the last song |

The trunk is three rows. Row 1 is the first real choice: **Winter in the High Valleys** or **Winter at the Snowline** (mutually exclusive). The high winter gives Songs 5 and Pitch 10 and opens the songlines and the hum-stones at once; the snowline winter gives a calmer clan, a stock of hides and Pitch minus 10 and opens the herd roads and the fair at once. Row 2, **The Spring Count**, fires event 1 and opens the other two branch openers for either clan. So the first choice sets the order of play and the starting position on the two values, and never closes a branch.

Branch bands: Songlines x 1 to 5, the Hum x 8 to 12, Herd Roads x 16 to 20, Fur and Fair x 24 to 31 (the snow clans' arm at x 24 to 26, the isle arm at x 29 to 31), convergence x 6 to 22 below them.

### Route plans

**A. Songlines (10).** *The Songline Walked* gives Songs 10, the spirit `songs_remembered` and opens the Walk the Songline decisions. *The Singers' Seat* (kin research, a cheaper walking) and *Verses for the Young* (Songs 10, 2,000 levies, flag `young_singers`) are both needed for the fork. The fork: *One Song, Start to End* (swap to `one_song`: calm, defence, slower moot; the clan will not sell its verses) or *A Verse for Every Valley* (swap to `a_verse_each`: faster moot and research, less calm; a verse may be sold). *The Song over the Pass* needs 40 Songs and builds a bunker and a road. Then the realm variant: the snow clans' *The Sung Boundary* lays one claim on a bordering state (never a march), Poolho's *The Sung Shore* builds a coastal bunker. *The Far Line* needs 60 Songs and opens the stronger decisions. The capstone *The Long Song Sung* needs 70 Songs and swaps the fork spirit for its last form (`song_unbroken` or `song_in_chorus`) and gives army experience. Failure: songs lost by event and by selling verses; the capstone simply stays closed.

**B. The Hum (10).** *The Hum-Stones* opens Quiet the Hum and gives beacon research. *The Dusk Choir* (Pitch 10, opens Raise the Hum) and *Listeners on the Ridge* (army experience, hide gear, opens Ask the Listeners) are both needed for the fork. The fork: *The Loud Hum* (Pitch 20, floor 40, army experience: a clan that cannot go quiet) or *The Hushed Hum* (Pitch minus 20, ceiling 60, calm: a clan that cannot go loud). Each side has its own focus that needs the dial at its extreme: *The War-Hum* (Pitch 70 or more; will to war, experience, gear) and *The Long Quiet* (Pitch 30 or less; calm, camp research). Then *A Clan with No Hum* (event 2) and *A Stone at Every Pass* (two bunkers, wall research, experience) converge on the capstone *The Mountain Answers* (105 days; needs 40 Songs): a loud clan gets gear and will to war, a hushed clan gets calm and wall research, and both open the second tier of Quiet the Hum (the War-Hum for the loud, the Silent Snow for the hushed). Failure: a loud clan that cannot afford the high hum's hunger watches its authority and calm fall; a hushed clan is calm and slow to rouse.

**C. Herd Roads (10).** *The Herd Calendar* (a road, flag `herd_open`) opens *Calving Grounds* (the season `fat_calves`, one year, which takes the place of the hum while it lasts) and *The Gharu Roads* (two road levels and the staged spirit `herd_roads`). The fork: *Follow the Wild Herd* (swap to `herd_wild`: faster, lighter on supplies, less calm; Songs 5) or *Pen the Calves* (swap to `herd_kept`: calmer, more folk, slower; Songs minus 5). Wild side: *The Far Drive* (Songs 5, experience, a road). Kept side: *The Winter Pens* (a workshop, calm). Then *The Road Toll* (flag `herd_toll`, event 3: the ox run) and *The Herd Guard* (experience, gear, kin research) converge on *The Roads Kept* (105 days; needs 60 Songs): a road, experience, flags `roads_kept` and `herd_far`, and Songs 5 for a wild clan or a workshop and calm for a kept one. Failure: the long winter tests the herd; the pens or the roads carry it.

**D. Fur and Fair (13; a realm sees 8).** Shared: *The Fur Harvest* (a workshop, opens Hold the Fair), *Iron for the Spears* (an armoury and iron spear-heads), *The Fair Ground* (needs 40 Songs: a fair is only held where the song runs). The **snow clans** then choose *Strangers by Invitation* (flag `invited`, event 4) or *The Snow Closed* (flag `snow_closed`, calm, Songs 5): invited clans take *The Toll at the Cairns* (authority 75; a Nuhihal toll sours Lerendor), closed clans take *No Road but Ours* (two bunkers, wall research). Both end in *The High Fair* (needs Pitch 60): invited, a year of authority and a half-year `high_fair`; closed, experience and 3,000 levies from the clans that come. **Poolho** chooses *A Fair on the Strand* (flag `strand_open`, event 5) or *Furs by the Skippers* (flag `skippers_carry`, authority, Fineger's friendship): the strand takes *The Landing Stage* (naval base and coastal bunker), the skippers *A Cloak for the Speaker* (Fineger and Adel); both end in *The High Strand* (needs Pitch 60: 100 authority, a half-year `high_fair`, Adel and Pollos). The snow clans keep the ring and charge at its gate; Poolho takes its furs out into the world.

**V. Late convergence (6).** *The Names Sung at Midwinter* (needs both song and hum capstones; steadies the Pitch toward 50, Songs 10, flag `one_voice`). *Where the Herd Meets the Fair* (needs the herd capstone and a high fair: authority, a workshop, flag `herd_fair`). *The Long Winter* (event 6; needs both). Then the final fork: *The Snow Kept* (two bunkers, wall research, 3,000 levies; for the snow clans) or *The Songs Walk Out* (Songs minus 10, authority 75, Pitch 5, flag `songs_abroad`; opinions with Fineger, Adel and Pollos for Poolho, with Ghaahu for Hiimarhu, with Lerendor for Nuhihal). The last focus *What the Song Is For* (140 days; needs 70 Songs): flag `song_held`, Songs 5, experience, beacon and kin research; Songs can never again fall below 40.

### Spirits

| Slot | Chain |
| --- | --- |
| Songs | `songs_remembered` (A1) → `one_song` or `a_verse_each` (fork) → `song_unbroken` or `song_in_chorus` (capstone) |
| Herd | `herd_roads` (C3) → `herd_wild` or `herd_kept` (fork) |
| Hum and seasons (one place) | `high_hum` at Pitch 70 or more, `low_hum` at 30 or less; neither between; never both. `fat_calves` (365 days, C2) and `high_fair` (180 days, the two high fairs and the Hold the High Fair decision) take the place of the hum spirit and of each other, through `season_calves` and `season_fair` |

The most a route can hold at once is **three** focus-created spirits, lasting and timed together: the Songs chain, the herd chain, and one place that the hum and the two seasons share. The forks swap a spirit rather than add one and the capstone swaps. The dial spirits come and go with the pitch, and a season (`fat_calves` or `high_fair`) takes the place of whichever hum spirit the clan holds and of the other season. While a season stands `sync_hum` holds no hum spirit; the hidden event 7 (`hum_returns`) runs `sync_hum` again the day after the season ends, so the hum the pitch calls for comes back.

| Key | Name | Modifier | Notes |
| --- | --- | --- | --- |
| `songs_remembered` | The Songs Remembered | army speed 5%, calm 5% | stage 1 |
| `one_song` | One Song, Start to End | calm 10%, core defence 10%, authority gain minus 5% | fork |
| `a_verse_each` | A Verse for Every Valley | authority gain 10%, research speed 5%, calm minus 5% | fork |
| `song_unbroken` | The Song Unbroken | calm 10%, core defence 15%, drift defence 10% | final form of `one_song` |
| `song_in_chorus` | The Song in Chorus | authority gain 10%, research speed 10%, army speed 5% | final form of `a_verse_each` |
| `high_hum` | A High Hum | will to war 10%, army attack 5%, calm minus 5%, supply use 5% | removed below pitch 70 (`cancel`) |
| `low_hum` | A Low Hum | calm 10%, supply use minus 5%, will to war minus 10% | removed above pitch 30 (`cancel`) |
| `herd_roads` | The Herd Roads | army speed 5%, supply use minus 5% | stage 1 |
| `herd_wild` | The Wild Herd | army speed 10%, supply use minus 10%, calm minus 5% | fork |
| `herd_kept` | The Kept Herd | calm 10%, monthly population 5%, army speed minus 5% | fork |
| `fat_calves` | Fat Calves | calm 10%, supply use minus 10% | season, 365 days; takes the place of the hum and of `high_fair` |
| `high_fair` | The High Fair | authority gain 10%, calm 10% | season, 180 days; takes the place of the hum and of `fat_calves` |

## Events

Namespace `zin_shared_yeti_clans`; ids 1 to 6 in the order below, and a hidden id 7 (`hum_returns`) that only runs `sync_hum` when a season has ended. The first option of each is the non-committal default.

| Id | Key | Fired by | Picture | Options (consequences) |
| --- | --- | --- | --- | --- |
| 1 | `the_verse_nobody_knows` | `the_spring_count` | `generic_wilds` | Sing all three endings and keep none (Songs minus 5, Pitch minus 5); send the young to learn it from another clan (Songs 5, authority minus 25); let the eldest singer choose (Pitch minus 10, Songs 5 after a high winter) |
| 2 | `a_clan_with_no_hum` | `a_clan_with_no_hum` | `generic_peace` | Let them sit at the edge (Pitch minus 5); give them the clan's hum (Songs minus 10, Pitch 10, 3,000 levies, flag `clan_taken_in`); teach them a hum and send them on (Songs 10, authority minus 25, 1,000 levies); send them back (Pitch minus 10, authority 25, calm minus 5%) |
| 3 | `the_ox_run` | `the_road_toll` | `mirolon_passes` | Let the herd go through (Songs 5, Pitch 5); take the stragglers (hide gear 500; a wild clan loses Songs 5); drive the leaders into the pens (a kept clan gets 3,000 levies and calm, a wild clan experience and loses Songs 10) |
| 4 | `a_surveyor_among_the_cairns` | `strangers_by_invitation` | `strait_toll` | Walk him to the edge (Pitch 5); let him chart the ring for iron (500 arms, Songs minus 10); sing him a road that is not there (Pitch 10, Songs 5, flag `false_road`) |
| 5 | `the_strand_fair` | `a_fair_on_the_strand` | `generic_sea` | Let them stand and listen (Songs 5, Pitch 5); sell for pots and salt fish (authority 75, Songs minus 5, Fineger's friendship); sell for charts of the coast (scholarship research, Adel's friendship) |
| 6 | `the_long_winter` | `the_long_winter` | `generic_wilds` | Wait it out (Pitch minus 15, or minus 10 with `clan_taken_in`; Songs minus 5, or minus 10 without `young_singers`); open the herd and the pens (kept: Pitch minus 5 and calm; wild: Pitch minus 10, Songs 5); sell furs for grain (calm 10%, authority minus 50, Songs minus 5, Pitch 5 if a fair or skippers have opened); sing the clan together (authority minus 50; with `one_voice` Pitch 10, otherwise Pitch 5 and Songs minus 5) |

Events 4 and 5 are fired by realm-gated focuses and therefore only reach the realm they were written for. Event 1 reaches a clan only if it takes the spring count, which opens the two branches its wintering did not; the AI weighs the spring count at 70 for that reason.

## Opinion modifiers

`strand_furs` (+15, Furs on the Strand), `skippers_paid` (+15, Skippers Paid in Furs), `cloak_for_the_speaker` (+20), `toll_taken` (minus 10, A Toll at the Cairns), `songs_shared` (+10, A Song Shared). The compiler writes `zin_shared_yeti_clans_opinion` from them. All are guarded by `exists`; H realms never gain a friendship that could turn into a guarantee, alliance or faction invitation.

## Decision families (for the decisions lane)

The compiler writes no decisions. The families below are described completely enough to build; each is one category that shows only what its flags have opened. Costs are authority (`political_power`); all values are multiples of 5 and belong in `script_constants`.

### 1. Walk the Songline (open flag `zin_shared_yeti_clans_songline_open`; sharpened by `songline_far`, `long_song`, `songs_abroad`)

| Decision | Visible when | Cost, cooldown | Effect | AI use |
| --- | --- | --- | --- | --- |
| Walk the Songline | `songline_open` and Songs under 100 | 25 authority (15 with `singers_seat`), 60 days | Songs 5 (10 with `long_song`) | when Songs under 70, authority 75 or more, not at war |
| Teach a Verse | `young_singers` | 15 authority, 90 days | Songs 5, Pitch 5 | when Songs under 60 |
| Renew the Boundary (snow clans) | `boundary_sung` | 25 authority, 180 days | Songs 5; the claim of `walk_ground` renewed if lost | when a neighbour has crossed the ring |
| Sound the Shore (Poolho) | `shore_sung` | 25 authority, 180 days | Songs 5; a coastal defence bonus of 10% for 90 days | when at war with a sea power |
| Walk the Far Line | `songline_far` | 50 authority, 120 days | Songs 10, 15 army experience | when Songs under 85 and authority 100 or more |
| Send a Singer Abroad | `songs_abroad` | 50 authority, 180 days | Songs minus 5, authority 50, opinion modifier `songs_shared` with the realm's contact | Poolho only, when authority under 50 |

### 2. Quiet the Hum (open flag `zin_shared_yeti_clans_hum_open`; `dusk_choir`, `hum_deep`)

| Decision | Visible when | Cost, cooldown | Effect | AI use |
| --- | --- | --- | --- | --- |
| Quiet the Hum | `hum_open` | free, 30 days | Pitch minus 10 | when Pitch over 60 and not at war, or Pitch over 70 with a hushed clan |
| Raise the Hum | `dusk_choir` | 25 authority, 30 days | Pitch 10 | when at war, or the pitch is under 60 before a high fair |
| Ask the Listeners | `listeners` | free, 90 days | at war: 15 army experience; at peace: Pitch 5 | when at war |
| Call the War-Hum | `hum_deep` and `war_hum` | 75 authority, 365 days | Pitch set to 90; for 120 days will to war 15% and army attack 10%; then Pitch minus 30 | at war with Pitch 60 or more |
| Sing the Snow Silent | `hum_deep` and `long_quiet` | 50 authority, 365 days | Pitch set to 10; for 180 days calm 10% and core defence 15%; Raise the Hum blocked meanwhile | when defending, or Pitch under 40 |
| Seal the Passes for a Season | `snow_kept` | 25 authority, 180 days | for 90 days core defence 15%; Pitch minus 10 | when a neighbour masses on the border |

### 3. Follow the Herd (open flag `zin_shared_yeti_clans_herd_open`; `herd_toll`, `herd_guard`, `herd_far`, `herd_fair`)

| Decision | Visible when | Cost, cooldown | Effect | AI use |
| --- | --- | --- | --- | --- |
| Drive the Herd to the High Grass | `herd_wild` | 25 authority, 90 days | Songs 5, Pitch 5, supply use minus 10% for 60 days | each spring, not at war |
| Fill the Winter Pens | `herd_kept` | 25 authority, 90 days | Pitch minus 5, 500 levies | when calm is low |
| Set a Meat-Toll | `herd_toll` | 40 authority, 90 days | authority 50 (75 with `roads_kept`) | when authority under 100 |
| Set the Herd Guard | `herd_guard` | 25 authority, 120 days | 15 army experience | at war |
| Take the Herd Far | `herd_far` and `herd_wild` | 25 authority, 180 days | Songs 10, army speed 10% for 90 days, Pitch minus 10 | when Songs under 85 |
| Drive the Herd to the Fair | `herd_fair` | free, 120 days | authority 75, Pitch 5 | when a fair is open |

### 4. Hold the Fair (open flag `zin_shared_yeti_clans_fair_open`; `fair_ground`, `fair_high`)

| Decision | Visible when | Cost, cooldown | Effect | AI use |
| --- | --- | --- | --- | --- |
| Hold a Fair at the Clan's Fire | `fair_ground` and Pitch 40 or more | 40 authority, 180 days | authority 50, Pitch 5 | when authority under 100 |
| Hold the High Fair | `fair_high` and Pitch 60 or more | 50 authority, 365 days | authority 100, a half-year `high_fair`; afterwards Pitch minus 10 | each summer when Pitch is 60 or more |
| Sell a Verse | `many_verses` | Songs minus 5, 90 days | authority 75 | when authority under 50 (never for a `one_song` clan) |
| Take the Toll at the Cairns (snow clans) | `toll_cairns` | free, 90 days | authority 50; `toll_taken` with the nearest lowland neighbour | when authority under 75 |
| Load the Skippers' Boats (Poolho) | `skippers_carry` | free, 90 days | authority 50; `skippers_paid` with Fineger | always when available |
| Guide Winter Travellers (Poolho) | `strand_open` or `skippers_carry` | free, 120 days | authority 75, 10 army experience | in winter |

Where the built decisions differ from these tables (the two herd decisions are one, Move the Herd), the section Balance pass of 9 November 2026 lists the built numbers.

Staging: Walk the Songline and Quiet the Hum are open from the first focus of their branch; the second tiers open only at the milestone focuses (`the_far_line`, `the_mountain_answers`, `the_roads_kept`, `the_high_fair`, `the_high_strand`), so a clan sees at most six decisions in a category and never every action at once.

## AI behaviour

- **H realms (Nuhihal, Hiimarhu).** No guarantee, alliance, faction or invitation effect exists in the tree. The root, the trunk, the Hum and the herd roads carry the highest weights; *The Snow Closed*, *The Hushed Hum* and *The Snow Kept* are weighted up for Hiimarhu (the height clans are almost never seen by men) and *Strangers by Invitation* and *The Sung Boundary* up for Nuhihal (it sits in Lerendor's snows and has neighbours to trade with and to claim against). *The War-Hum* is weighted ×3 at war and is otherwise a small base.
- **T realm (Poolho).** Prefers *Winter at the Snowline*, *Pen the Calves*, *A Verse for Every Valley* (×2), *A Fair on the Strand*, *The Songs Walk Out* (×2.5) and weights *The Snow Kept* at ×0.3.
- **Forks.** Every fork has a base between 25 and 40 and one or two realm or war modifiers; the AI never faces a premise that cannot happen (the snow-fair focuses are hidden from Poolho and the isle focuses from the snow clans with `allow_branch`).
- **Events.** Each option carries an `ai_chance`; the first option is never above 40. Options that depend on a flag are doubled when the flag is set (event 3 and 6).
- **Decisions.** Use columns above. The AI never raises the hum above 70 outside war or a high fair, never lets Songs fall under 40 by choice, and sells a verse only when authority is short.
- The weights are a first proposal. The probability auditor's audit, patch and compare cycle has not run (handoff to the AI lane, W5).

## Reward variety

| Type | Where |
| --- | --- |
| Staged national spirits with swaps | Songs chain (3 stages), herd chain (2 stages), dial and seasons (one shared place) |
| Timed spirits | `fat_calves`, `high_fair` |
| Buildings | bunkers (`the_song_over_the_pass`, `a_stone_at_every_pass`, `no_road_but_ours`, `the_snow_kept`), coastal bunker (`the_sung_shore`, `the_landing_stage`), naval base (`the_landing_stage`), roads (`the_herd_calendar`, `the_gharu_roads`, `the_far_drive`, `the_roads_kept`), workshops (`the_fur_harvest`, `the_winter_pens`, `where_the_herd_meets_the_fair`), an armoury (`iron_for_the_spears`) |
| Claims | `the_sung_boundary` (one bordering state, snow clans) |
| Research | kin, beacons, camp, walls, scholarship, one-use bonuses at nine focuses |
| Equipment | hide gear at five focuses and one event, iron arms at one focus and one event |
| Levies | `verses_for_the_young`, event 2, `the_snow_kept`, `the_high_fair` |
| Opinion | Fineger, Adel, Pollos (Poolho); Ghaahu (Hiimarhu); Lerendor (Nuhihal) |
| Variable moves | Songs or Pitch at 22 focuses and every event |
| Flags that open decision families | `songline_open`, `hum_open`, `herd_open`, `fair_open` and the second tiers |
| Events with real options | six, each with different consequences |
| Route lock | `song_held`, loud and hushed floor and ceiling |

## Exploit review

- Songs and Pitch are clamped (0 to 100, the floors and the ceiling), so no loop can push them past their ends, and every gain from a decision has a cooldown (30 to 365 days) and, where it is strong, an authority cost; the strongest swing, the War-Hum and the Silent Snow, has a 365-day cooldown and a reversal.
- Every fork is mutually exclusive on both focuses; the spirit swaps leave at most one spirit per chain and the seasons share the hum's place, so three is the ceiling (lasting and timed together) and the stacking of a loud and a quiet bonus is impossible because the loud clan's floor and the hushed clan's ceiling exclude the opposite dial spirit.
- The claim is one state, one time, and the realm never gets a cores effect, a war goal or an annexation.
- Equipment grants are one-off and small (300 to 500 hide gear or iron arms at six focuses and two events in the whole tree, in a one-state realm) and research bonuses are one use each.
- Opinion modifiers are given once by a focus or an event and decay in the usual way; the modifier with a negative value comes from a toll the clan chooses to take.
- A clan can sell a verse for authority only if it has many verses and can afford the Songs; it cannot cycle selling and walking for profit because a walking gives 5 Songs per 60 days and a sale costs 5 per 90 and pays authority.
- Route switching is blocked by the forks; the wintering fork can be chosen once.

## Implementation notes

- **Scripted-trigger readouts.** The requirement tooltips of `songs_known`, `songs_deep`, `songs_whole`, `hum_gathered`, `hum_high` and `hum_low` show the trigger names until the localisation lane adds keys for them (and keys `zin_yeti_songs`: "Songs Kept" and `zin_yeti_pitch`: "The Hum's Pitch" for the variable readouts). Proposed texts: "The clan has kept at least forty songs", "sixty", "seventy", "The hum is at pitch sixty or more", "seventy or more", "thirty or less".
- **Raw blocks.** Six scripted effects use raw script (`add_songs`, `add_pitch`, `sync_hum`, `walk_ground`, and the clearing blocks of `season_calves` and `season_fair`): the clamp, the dial and the claim have no focus-vocabulary form. Each was checked with `hoi4.script_validate` as an effect in country scope (no errors; the argument blocks of `add_to_variable`, `set_temp_variable`, `clamp_variable` and `check_variable` are native and unresolved by the validator).
- **Tuning values** (all multiples of 5, to move into `script_constants` by the tuning lane): Songs start 20, Pitch start 50; Songs floor 40; hum floor 40 and ceiling 60; high hum 70, low hum 30; thresholds 40, 60, 70 (Songs), 60 (Pitch for fairs); the gains and costs in the tables above.
- **Buildings** use `capital`, `random_owned` and `random_coastal`: no registered site covers the yeti realms (`focus_registry.json` lists none).
- **Event pictures** are catalogue keys with a standard crop and no gate.
- **Layout.** Authored on a rough grid; no two focuses share a position and every prerequisite lies on a lower row; the layout tool relocates them.

## Focuses

Prerequisites: groups of alternatives joined by AND; `-` means none. Icons are catalogue keys; `needs` is an `available` condition (a requirement), `only` an `allow_branch` (a realm gate). Effects use the compiler's vocabulary; every tooltip is omitted.

| Key | Name | Prerequisites | Excl. | x,y | Days | Icon | Gates | Effects | AI (base, modifiers) |
| --- | --- | --- | --- | --- | ---: | --- | --- | --- | --- |
| `the_dusk_answer` | The Dusk Answer | none | - | 9,0 | 35 | `hymn_choir` | - | zin_yeti_songs = 20; zin_yeti_pitch = 50; flag started | 100 |
| `winter_in_the_high_valleys` | Winter in the High Valleys | the_dusk_answer | winter_at_the_snowline | 8,1 | 35 | `snow_peak` | - | songs +5; pitch +10; flag wintered_high | 40 x2 Hiimarhu; x0.5 Poolho |
| `winter_at_the_snowline` | Winter at the Snowline | the_dusk_answer | winter_in_the_high_valleys | 10,1 | 35 | `white_deer` | - | pitch -10; calm +5%; yeti_gear 300 | 40 x2 Poolho; x1.5 Nuhihal |
| `the_spring_count` | The Spring Count | winter_in_the_high_valleys or winter_at_the_snowline | - | 9,2 | 35 | `book_lore` | - | event the_verse_nobody_knows | 70 |
| `the_songline_walked` | The Songline Walked | winter_in_the_high_valleys or the_spring_count | - | 2,3 | 35 | `footprints_snow` | - | songs +10; spirit songs_remembered; flag songline_open | 80 |
| `the_singers_seat` | The Singers' Seat | the_songline_walked | - | 1,4 | 35 | `council_table` | - | research kin 50%; flag singers_seat | 40 |
| `verses_for_the_young` | Verses for the Young | the_songline_walked | - | 3,4 | 70 | `birth_rolls` | - | songs +10; levies 2000; flag young_singers | 40 |
| `one_song_start_to_end` | One Song, Start to End | the_singers_seat AND verses_for_the_young | a_verse_for_every_valley | 1,5 | 35 | `charter_old` | - | spirit songs_remembered to one_song; songs +10; flag one_song | 35 x1.5 Hiimarhu; x0.5 Poolho |
| `a_verse_for_every_valley` | A Verse for Every Valley | the_singers_seat AND verses_for_the_young | one_song_start_to_end | 3,5 | 35 | `charter_free` | - | spirit songs_remembered to a_verse_each; songs +5; pitch +5; flag many_verses | 25 x2 Poolho |
| `the_song_over_the_pass` | The Song over the Pass | one_song_start_to_end or a_verse_for_every_valley | - | 2,6 | 70 | `mountain_pass` | needs songs_known | bunker 1 capital; infrastructure 1 random_owned | 35 |
| `the_sung_boundary` | The Sung Boundary | the_song_over_the_pass | - | 0,7 | 70 | `rune_stone` | only Nuhihal or Hiimarhu | walk_ground; flag boundary_sung | 30 x1.5 Nuhihal |
| `the_sung_shore` | The Sung Shore | the_song_over_the_pass | - | 4,7 | 70 | `lighthouse` | only Poolho | coastal_bunker 1 random_coastal; flag shore_sung | 35 |
| `the_far_line` | The Far Line | the_song_over_the_pass | - | 2,7 | 70 | `compass_rose` | needs songs_deep | flag songline_far; infrastructure 1 random_owned | 30 |
| `the_long_song_sung` | The Long Song Sung | the_far_line AND the_sung_boundary or the_sung_shore | - | 2,8 | 105 | `book_lore` | needs songs_whole | if one_song: spirit one_song to song_unbroken; if many_verses: spirit a_verse_each to song_in_chorus; flag long_song; army exp 25; pitch +5 | 40 |
| `the_hum_stones` | The Hum-Stones | winter_in_the_high_valleys or the_spring_count | - | 7,3 | 35 | `beacon` | - | flag hum_open; research beacons 50% | 80 |
| `the_dusk_choir` | The Dusk Choir | the_hum_stones | - | 6,4 | 35 | `feast_table` | - | pitch +10; flag dusk_choir | 45 |
| `listeners_on_the_ridge` | Listeners on the Ridge | the_hum_stones | - | 8,4 | 35 | `scout_lantern` | - | army exp 25; yeti_gear 300; flag listeners | 40 |
| `the_loud_hum` | The Loud Hum | the_dusk_choir AND listeners_on_the_ridge | the_hushed_hum | 6,5 | 35 | `war_drums` | - | pitch +20; army exp 25; flag hum_loud | 30 x2 at war; x0.5 Hiimarhu; x0.7 Poolho |
| `the_hushed_hum` | The Hushed Hum | the_dusk_choir AND listeners_on_the_ridge | the_loud_hum | 8,5 | 35 | `frozen_gate` | - | pitch -20; calm +5%; flag hum_hushed | 35 x2 Hiimarhu; x0.5 at war |
| `the_war_hum` | The War-Hum | the_loud_hum | - | 6,6 | 70 | `yeti_claw` | needs hum_high | will to war +10%; army exp 50; yeti_gear 500; flag war_hum | 30 x3 at war |
| `the_long_quiet` | The Long Quiet | the_hushed_hum | - | 8,6 | 70 | `silent_throne` | needs hum_low | calm +10%; research camp 50%; flag long_quiet | 35 |
| `a_clan_with_no_hum` | A Clan with No Hum | the_war_hum or the_long_quiet | - | 6,7 | 35 | `courier_pilgrim` | - | event a_clan_with_no_hum | 40 |
| `a_stone_at_every_pass` | A Stone at Every Pass | the_war_hum or the_long_quiet | - | 8,7 | 70 | `pass_fort` | - | bunker 2 capital; research walls 50%; army exp 15 | 35 |
| `the_mountain_answers` | The Mountain Answers | a_clan_with_no_hum AND a_stone_at_every_pass | - | 7,8 | 105 | `snow_peak` | needs songs_known | flag hum_deep; if hum_loud: yeti_gear 500, will to war +5%; else calm +10%, research walls 50% | 40 |
| `the_herd_calendar` | The Herd Calendar | winter_at_the_snowline or the_spring_count | - | 11,3 | 35 | `herds` | - | flag herd_open; infrastructure 1 random_owned | 70 |
| `calving_grounds` | Calving Grounds | the_herd_calendar | - | 10,4 | 35 | `healer_herbs` | - | season fat_calves 365d (call season_calves); pitch +5; tooltip | 45 |
| `the_gharu_roads` | The Gharu Roads | the_herd_calendar | - | 12,4 | 70 | `roads_paved` | - | infrastructure 2 capital; spirit herd_roads | 45 |
| `follow_the_wild_herd` | Follow the Wild Herd | calving_grounds AND the_gharu_roads | pen_the_calves | 10,5 | 35 | `wild_hunt` | - | spirit herd_roads to herd_wild; songs +5; flag herd_wild | 30 x2 Hiimarhu; x0.3 Poolho |
| `pen_the_calves` | Pen the Calves | calving_grounds AND the_gharu_roads | follow_the_wild_herd | 12,5 | 35 | `farm_sowing` | - | spirit herd_roads to herd_kept; calm +5%; songs -5; flag herd_kept | 30 x3 Poolho; x1.5 Nuhihal |
| `the_far_drive` | The Far Drive | follow_the_wild_herd | - | 10,6 | 70 | `caravan` | - | songs +5; army exp 25; infrastructure 1 random_owned | 35 |
| `the_winter_pens` | The Winter Pens | pen_the_calves | - | 12,6 | 70 | `workshop_tools` | - | industrial_complex 1 capital; calm +5% | 35 |
| `the_road_toll` | The Road Toll | the_far_drive or the_winter_pens | - | 10,7 | 35 | `toll_house` | - | flag herd_toll; event the_ox_run | 40 |
| `the_herd_guard` | The Herd Guard | the_far_drive or the_winter_pens | - | 12,7 | 70 | `spear_levy` | - | army exp 25; yeti_gear 500; research kin 50%; flag herd_guard | 35 |
| `the_roads_kept` | The Roads Kept | the_road_toll AND the_herd_guard | - | 11,8 | 105 | `traders_road` | needs songs_deep | infrastructure 1 random_owned; army exp 25; flag roads_kept; flag herd_far; if herd_wild: songs +5; else industrial_complex 1 capital, calm +5% | 40 |
| `the_fur_harvest` | The Fur Harvest | winter_at_the_snowline or the_spring_count | - | 17,3 | 70 | `market_stalls` | - | industrial_complex 1 capital; flag fair_open | 70 |
| `iron_for_the_spears` | Iron for the Spears | the_fur_harvest | - | 16,4 | 70 | `forge_anvil` | - | arms_factory 1 capital; arms 500 | 40 |
| `the_fair_ground` | The Fair Ground | the_fur_harvest | - | 18,4 | 35 | `seal_wax` | needs songs_known | authority +50; pitch +5; flag fair_ground | 45 |
| `strangers_by_invitation` | Strangers by Invitation | iron_for_the_spears AND the_fair_ground | the_snow_closed | 14,5 | 35 | `envoy` | only Nuhihal or Hiimarhu | flag invited; event a_surveyor_among_the_cairns | 20 x2 Nuhihal; x0.5 Hiimarhu |
| `the_snow_closed` | The Snow Closed | iron_for_the_spears AND the_fair_ground | strangers_by_invitation | 16,5 | 35 | `ice_field` | only Nuhihal or Hiimarhu | calm +5%; songs +5; flag snow_closed | 35 x2 Hiimarhu; x1.5 at war |
| `the_toll_at_the_cairns` | The Toll at the Cairns | strangers_by_invitation | - | 14,6 | 35 | `tribute_chest` | only Nuhihal or Hiimarhu | authority +75; flag toll_cairns; if Nuhihal and Lerendor exists: opinion Lerendor toll_taken | 35 |
| `no_road_but_ours` | No Road but Ours | the_snow_closed | - | 16,6 | 70 | `cliff_edge` | only Nuhihal or Hiimarhu | bunker 2 capital; research walls 50% | 35 |
| `the_high_fair` | The High Fair | the_toll_at_the_cairns or no_road_but_ours | - | 15,8 | 70 | `banner_league` | needs hum_gathered; only Nuhihal or Hiimarhu | flag fair_high; pitch +5; if invited: authority +100, season high_fair 180d (call season_fair), if false_road: authority +25; else army exp 25, levies 3000 | 40 |
| `a_fair_on_the_strand` | A Fair on the Strand | iron_for_the_spears AND the_fair_ground | furs_by_the_skippers | 18,5 | 35 | `fishing_boats` | only Poolho | flag strand_open; event the_strand_fair | 40 |
| `furs_by_the_skippers` | Furs by the Skippers | iron_for_the_spears AND the_fair_ground | a_fair_on_the_strand | 20,5 | 35 | `anchor_rope` | only Poolho | flag skippers_carry; authority +50; if Fineger exists: opinion Fineger skippers_paid | 30 |
| `the_landing_stage` | The Landing Stage | a_fair_on_the_strand | - | 18,6 | 70 | `harbour_lake` | only Poolho | naval_base 1 random_coastal; coastal_bunker 1 random_coastal | 35 |
| `a_cloak_for_the_speaker` | A Cloak for the Speaker | furs_by_the_skippers | - | 20,6 | 35 | `olive_branch` | only Poolho | authority +50; if Fineger exists: opinion Fineger cloak_for_the_speaker; if Adel exists: opinion Adel cloak_for_the_speaker | 35 |
| `the_high_strand` | The High Strand | the_landing_stage or a_cloak_for_the_speaker | - | 19,8 | 70 | `sea_charts` | needs hum_gathered; only Poolho | flag fair_high; pitch +5; authority +100; season high_fair 180d (call season_fair); tooltip; if Adel exists: opinion Adel strand_furs; if Pollos exists: opinion Pollos strand_furs | 40 |
| `the_names_sung_at_midwinter` | The Names Sung at Midwinter | the_long_song_sung AND the_mountain_answers | - | 4,9 | 70 | `heir_rolls` | - | if Pitch >60: pitch -10; if Pitch <40: pitch +10; songs +10; flag one_voice | 45 |
| `where_the_herd_meets_the_fair` | Where the Herd Meets the Fair | the_roads_kept AND the_high_fair or the_high_strand | - | 13,9 | 70 | `caravan` | - | authority +100; industrial_complex 1 capital; flag herd_fair; if herd_toll: authority +50 | 45 |
| `the_long_winter` | The Long Winter | the_names_sung_at_midwinter AND where_the_herd_meets_the_fair | - | 8,10 | 35 | `storm_veil` | - | event the_long_winter | 60 |
| `the_snow_kept` | The Snow Kept | the_long_winter | the_songs_walk_out | 7,11 | 70 | `fort_wall` | - | bunker 2 capital; research walls 50%; levies 3000; calm +5%; flag snow_kept | 40 x1.5 Hiimarhu; x0.3 Poolho |
| `the_songs_walk_out` | The Songs Walk Out | the_long_winter | the_snow_kept | 9,11 | 70 | `map_unrolled` | - | songs -10; authority +75; pitch +5; flag songs_abroad; if Poolho: if Fineger exists: opinion Fineger songs_shared, if Adel exists: opinion Adel songs_shared, if Pollos exists: opinion Pollos songs_shared; if Hiimarhu: if Ghaahu exists: opinion Ghaahu songs_shared; if Nuhihal: if Lerendor exists: opinion Lerendor songs_shared | 35 x2.5 Poolho; x0.5 Hiimarhu |
| `what_the_song_is_for` | What the Song Is For | the_snow_kept or the_songs_walk_out | - | 8,12 | 140 | `eye_watchful` | needs songs_whole | flag song_held; songs +5; army exp 50; research kin+beacons 50% | 40 |

## Route coverage

| Required route (brief, K94) | Implemented | Status | Notes |
| --- | --- | --- | --- |
| Branch **Songlines** | A (10 focuses) | implemented | the Songs Kept mechanic's home |
| Branch **The Hum** | B (10 focuses) | implemented | the pitch's home |
| Branch **Herd Roads** | C (10 focuses) | implemented | |
| Branch **Fur and Fair** | D (13 focuses: 3 shared, 5 snow clans, 5 isle) | implemented | the realm variants are gated with `allow_branch` |
| Mechanic: Songs Kept and the Hum's Pitch | `zin_yeti_songs`, `zin_yeti_pitch`, four declared effects, six triggers | implemented | set by the root, moved by focuses, events and decisions, read by availability, AI and spirits |
| Poolho (T) uses Fur and Fair as its way into the world | the isle arm of D, `the_songs_walk_out` for Poolho | implemented | opinions with Fineger, Adel and Pollos |
| The H clans keep the snow | the snow arm of D, `the_sung_boundary`, `The Snow Kept`, no alliance effect anywhere | implemented | |
| Decision families Walk the Songline, Hold the Fair, Quiet the Hum | four families specified (Follow the Herd added) | specified | written by the decisions lane |
| Real fork per branch | wintering; one song or many verses; loud or hushed; wild or kept herd; invited or closed (snow clans); strand or skippers (Poolho); snow kept or songs walk out | implemented | seven forks, all mutually exclusive on both focuses |
| Lasting spirit or flag per branch | Songs chain, dial spirits, herd chain, `high_fair` timed, `song_held` | implemented | |
| Capstone that changes play | the song swaps its final form and opens the far tier; the hum opens the second tier and a clan-specific reward; the roads open the far tier; the fairs open the second tier; the last focus sets a Songs floor | implemented | |
| Three to six events with different consequences | six | implemented | |
| Dependence on the Yeti Lands tree | none; no focus, name or event is shared | implemented | |
| Expansion branch | none beyond one claim (`the_sung_boundary`) and the opinions of `the_songs_walk_out` | deliberately omitted | the K94 brief forbids annexation by raiders and isolates the H realms; recorded as a simplification against the skill's large-tree rule |

## Names coined

Yeti Speech (`yetic`, `docs/specs/02_lore/06_languages.md` section 3.22: no p, t, k, b or d; every name has an h or an m; endings -hal, -um, -hu, -ar, -uum, -am for men's names and a, i, ya, mu for women's). None appears in `docs/design/world_names.json`, the vault or the world data (checked by search).

| Name | Built from | Use |
| --- | --- | --- |
| **Huummahal** | *huumma* "song" and *-hal* | the clan's long descent song; the first verse lost in event 1; named in `the_songline_walked` |
| **Hhuumhal** | *hhuu* "wind" and *-hal* | the pass song of `the_song_over_the_pass` |
| **Yalamu** | *yala* "bright" and *-mu* | the oldest singer, dead before the spring count (event 1) |

Words reused from the dictionary: *gharu* "herd" (`the_gharu_roads`), the hum-stones, the ring and the fair ground (English coinages, not new proper nouns).

## Balance pass of 9 November 2026

### 1. Spirit cap: three at once, lasting and timed together

The rule (`hoi4-focus-trees` section 16; `docs/design/stage2/focus_kinds_a.md` section 2, item 2): no route holds more than three focus-created national spirits at once, lasting and timed spirits both counting while a timed spirit runs.

**Where the spirits come from.** Every `add_spirit`, `swap_spirit`, `remove_spirit` and `timed_spirit` of the focuses, the tree's scripted effects (`sync_hum` is the only one that held spirits before this pass), the six events (none gives a spirit) and the eight decisions (one adds a spirit: Hold the High Fair). The three realms differ only in which branch variants they see, and no variant adds a spirit, so the three routes have the same worst case.

**Method.** A search script (kept in the author's scratchpad, not in the repository) plays the tree and the built decisions at random. It completes available focuses in random order (prerequisites, exclusive pairs and `allow_branch` for the realm respected), fires events with a random option, takes decisions at random times when their flags allow (cooldowns ignored, which over-counts how often they overlap) and expires timed spirits by their days. It records the most spirits of the tree held at one moment. The figures are what the search found, a lower bound of the true worst case; the hand count of the chains is the upper bound.

**Before.** Three lasting chains and two timed spirits, five in all, and nothing stopped them overlapping. The chains: the songs (`songs_remembered`, then `one_song` or `a_verse_each`, then `song_unbroken` or `song_in_chorus`), the herd (`herd_roads`, then `herd_wild` or `herd_kept`) and the hum (`high_hum` or `low_hum`). The timed spirits: `fat_calves` (365 days, *Calving Grounds*) and `high_fair` (180 days, the two high fairs and the decision). The year of `fat_calves` outlasts the two focuses that give a `high_fair`, so all five stand together.

| Realm | Most held at once before | A set that reaches it | After |
| --- | ---: | --- | --- |
| Nuhihal | 5 | `herd_roads`, `fat_calves`, `high_fair`, `high_hum`, `songs_remembered` | 3 (6,000 runs, never above) |
| Hiimarhu | 5 | `herd_roads`, `fat_calves`, `high_fair`, `high_hum`, `songs_remembered` | 3 (6,000 runs, never above) |
| Poolho | 5 | `song_unbroken`, `high_fair`, `herd_roads`, `fat_calves`, `high_hum` | 3 (6,000 runs, never above) |

**After.** The tree holds two lasting chains, the songs and the herd (one spirit each at any time), and one place shared by the hum and the two seasons, so the most a route can hold is exactly three: for example `songs_remembered`, `herd_roads` and `high_hum`, or `song_unbroken`, `herd_kept` and `high_fair`. Nothing else in the tree, its events or its decisions adds a spirit.

| Change | Where | What it does |
| --- | --- | --- |
| `zin_shared_yeti_clans_season_calves` | scripted effect, called by *Calving Grounds* | takes away the other season and both hum spirits, gives `fat_calves` for 365 days and schedules the hidden event 7 for day 366 |
| `zin_shared_yeti_clans_season_fair` | scripted effect, called by *The High Fair*, *The High Strand* and the decision Hold the High Fair | the same for `high_fair` (180 days, event on day 181) |
| `zin_shared_yeti_clans_sync_hum` | scripted effect | holds no hum spirit while `fat_calves` or `high_fair` stands; otherwise as before |
| `hum_returns` (event 7, hidden) | event | runs `sync_hum`; a season that was replaced earlier fires it too, which does no harm because the effect looks at what is held |
| `calving_grounds`, `the_high_fair`, `the_high_strand` | focuses | the `timed_spirit` effect became the call; each carries a tooltip that says the season takes the place of the hum |
| `zin_kind_yeti_clans_hold_the_high_fair` | decision | calls `season_fair`; its tooltip says the same |

No spirit was deleted and no choice removed: the forks, the chains and both seasons stand. What a clan gives up is the overlap: a season now silences the hum for its length (the hum's bonus and its penalty both), and a fair held during the calving year ends the calves.

### 2. Decision economy

The rule: authority gained must not exceed about twice the authority spent by the same decision (the gain and the spend share one cooldown, so the ratio is payout over cost); no free repeatable equipment; manpower grants at most about 500 per 90 days unless paid; every decision has a cooldown. All eight decisions have one and none gives equipment. The AI weights (`ai_will_do`) are untouched.

| Decision | Before | After | Payout over cost after |
| --- | --- | --- | ---: |
| Move the Herd (`move_the_herd`) | cost 0, 90 days; wild: Songs 5 and Pitch 5; kept: 500 levies and 5% calm | cost 25, 90 days; wild unchanged; kept: 500 levies and the Hum's Pitch falls by 5 (the calm moves into the mechanic's own variable) | no authority paid out |
| Set a Meat-Toll (`set_a_meat_toll`) | cost 0, 90 days; 50 authority (75 once the roads are kept); Pitch minus 5 | cost 40; payout unchanged | 1.25 (1.9 with the roads kept) |
| Hold a Fair at the Clan's Fire (`light_the_fair_fire`) | cost 0, 180 days; 50 authority (75 where the cairns' toll is taken); Pitch 5 | cost 40; payout unchanged | 1.25 (1.9) |
| Hold the High Fair (`hold_the_high_fair`) | cost 25, 365 days; 100 authority and a half-year `high_fair` | cost 50; payout unchanged | 2.0 |

Checked and unchanged: Walk the Songline (25; at most 10 authority back with a singer at the fire, so 0.4), Walk the Far Line (50, no authority), Raise the Hum (25, moves a variable) and Quiet the Hum (free, 30 days, moves the Pitch down by 10 and gives no authority, levies or equipment).

**Left open.** The AI weights of the two toll decisions still read `NOT has_political_power > 99` and were tuned when the decisions were free; the instruction was not to change any weight, so the AI will now pay 40 to collect 50 or 75. Quiet the Hum remains a free 30-day toggle of the Pitch, so a clan can reach `low_hum` for nothing but its will to war.

## Simplifications, omissions and blockers

- **No scripted readout.** The decisions are built in `tools/content/data/decisions_kinds_a/yeti_clans.json` (eight decisions; the section Balance pass of 9 November 2026 gives the numbers of the four that were priced again); the values are shown by tooltips, the decision category and the dial spirits. The scripted GUI lane may add a readout.
- **No passive decay and no timers on the values.** By design (see the mechanic): a clan that does nothing keeps what it has. Decay by season would need a monthly on_action for these realms and is not requested.
- **No expansion branch.** One claim and a handful of opinions only (see route coverage).
- **Buildings in the capital or a random owned state.** No site key covers the three realms.
- **Realm variants use `allow_branch` only**; there is no per-realm text variation beyond focus names and the realm-gated effects of `the_songs_walk_out`, `the_toll_at_the_cairns`, the claim and the fairs.
- **The Poolho claim is omitted**: an isle realm has no bordering state (the claim is the snow clans' alone; Poolho gets a coastal bunker instead).
- **Weights have not been audited.** The probability auditor's cycle has not run.
- **Icons use catalogue keys** as fallbacks; per-focus plates follow from the subject file.
- **Tuning values** are in the tree and this spec, not yet in `script_constants`.
- **Event 1 reaches a clan only if it takes the spring count** (it is not a hard prerequisite of the openers for the clan's first-wintering branches).

## Acceptance

1. `node tools/content/_kinds_a_check.mjs shared_yeti_clans` prints `clean` (53 focuses, 12 spirits, 7 events, 6 effects, 6 triggers, 5 opinions; serves Nuhihal, Hiimarhu, Poolho).
2. `hoi4.focus_render` and `hoi4.focus_inspect` on the staged tree after the layout tool has run report no overlap or crossing.
3. After the decisions lane builds the four families, every flag in the flags table has its reader.

## Decision flags that the focuses set

The decisions lane reads these country flags (set by focus rewards, listed here so that no flag is missing from the spec); what each decision does is described under the decision families above.

| Flag | Note |
| --- | --- |
| `zin_shared_yeti_clans_songline_open` | set by a focus of the tree |
| `zin_shared_yeti_clans_hum_open` | set by a focus of the tree |
| `zin_shared_yeti_clans_herd_open` | set by a focus of the tree |
| `zin_shared_yeti_clans_fair_open` | set by a focus of the tree |
| `zin_shared_yeti_clans_strand_open` | set by a focus of the tree |
