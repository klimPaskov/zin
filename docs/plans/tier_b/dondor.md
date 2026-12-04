# Dondor: the tier B tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (batch 14, Goldoroth's neighbours; for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane. It is built from the seed `docs/plans/realm_tree_seeds/dark_lands.md` (Dondor) and the realm file `docs/world/realms/dark_lands.md` §2 (Dondor), in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*.

**Rules applied (the owner's lore calls):**
- owner answers 273 to 275, 284, 286 and 287;
- answer 26 (the War of the Hearth-Iron burns on the first day) and the owner's ruling of 21 November 2026 (the King is evil and conquest-hungry; his first-day war goal is all of Dondor);
- K68 (Aen's heirs paid the plain's garrison in iron bars; the last pay-chest divided among the hearths about 1A 352; Dromand of the Barand given the last captain's helm; Rovek raised it on a spear at Dardan; Brunmar took Dondor's spears to the Burning Gate of Nezer in 2A 1388);
- K139 (the King is taken by Zol's shadow); answer 71 and K134 (Einar comes to the Dark Lands, frees the King at his own door, and the King lives as his ally);
- K142 (Volgan's envoys court the Hearth-Iron against the shadow); answer 24 (nobody has gunpowder at the start); answer 281 (a regional war may end in any way the lore justifies);
- the approved Goldoroth plan (`docs/plans/goldoroth_rework/plan.md`): the Iron He Paid (§5.2, shared with Dondor), the Freed half on `zin_goldoroth_freed`, the regional checkpoint *The King Freed* between CP 09 and CP 10, Aurdael only by treaty or marriage, never by conquest;
- the Dark Lands mechanic spec `docs/specs/04_mechanics/dark_lands.md` (Accord resolve, the invitations, the Free Moot, the guarantors) and the peoples' spec `men.md`.

**Base material:** the realm file (Dondor, the Urdung, Blackton, Kerhav, Belonton, Mosgul, Gord); the conflicts `dark_hearth_iron`, `dark_iron_given_back`, `dark_relief_come`, `dark_fen_cords`, `dark_southern_envoys`, `dark_dark_shore`; the current tree `common/national_focus/zin_regional_dondor.txt` (tag `DND`) and its section in `docs/specs/05_focus_trees/regional/dark_lands.md`.

**MCP baseline:** `node tools/content/checks/focus_substance.mjs --tree zin_regional_dondor`: 49 focuses in eight routes, from 0% to 50% strict (the Brute-King's Hall 25%, the harbour 14%, the Hearth-Iron 50%, Friends Beyond the Straits 43%, the Brutes 14%, the Accord at War 33%, the dead on the shore 0%, After the Storm 0%). `hoi4.focus_inspect` and `hoi4.focus_render` are to be taken by the builder before the rewrite (the HOI4 MCP's tools did not load in this session).

---

## 1. What the tree is for

**Dondor on 1 Thaw 4A 1748** is the garrison that was never relieved: men, Dondric, the descendants of Aen's soldiers and the plain's own folk in timber hill-forts. It has 4 states and about 300,000, seat Ardun on the forest's edge. Dunmar, Helm-Bearer of Dondor, of the Gulung, leads it under the garrison's helm, raised by the clan-moot; it is not a crown. Every hearth keeps one iron bar from the last pay-chest above the fire, and a house that loses its bar loses its seat at the moot. In the Ember-Night of 4A 1747 the King's heralds demanded the bars as "the iron he paid", and the moot refused. On the first day the War of the Hearth-Iron is burning: Goldoroth with Doldes and Brakurg against Dondor's league of hearths, sea orcs and harbour towns.

- History: Dondor holds with beacons and spears and loses steadings every season while the King's host presses the Urdung's fen and the Bold Border toward Ardun. A stranger lands at Blackton in 4A 1753 and Dondor's captain hears him speak Old Ainic over the iron. After the freeing the King gives back the iron at Ardun, and the King and the Helm-Bearer sit at one hearth. When Einar comes, the Hearth-Iron is the first army of the Dark Lands to kneel to him.

**The first real choice:** in the war, carry the fire to Cocanoor with the war party, or hold and wait with the peace party (the court balance of `dark_hearth_iron`). The second, in the Fifth Age: whether relief has come.

## 2. Lore basis

| Element | Status |
| --- | --- |
| The War of the Hearth-Iron on the first day; all of Dondor the King's war goal | owner (answer 26; the ruling of 21 November) |
| The bars of the last pay-chest; the helm; Rovek at Dardan; Brunmar at the Burning Gate | owner (K68) |
| The King taken; the freeing at his own door | owner (K139; answer 71, K134) |
| The Iron He Paid; the Iron Given Back; *The King Freed* checkpoint | the Goldoroth plan (approved) |
| Ardun as the seat (replacing Notbuton); Dunmar of the Gulung; the Barand as the claimant line | realm file (chapter; question 5) |
| The Hearth Count, As If Relief Were Coming and the Relief Come as mechanics, every focus and number | **proposed** |

## 3. The tree's own mechanics

### 3.1 The Hearth Count (proposed; shared with Goldoroth's Iron He Paid)

The bars above Dondor's hearths are a counted stock, `zin_dondor_hearth_bars` (proposed start 40, ten for each hearth-state). Each bar is a seat at the clan-moot, a levy and a vow. A dynamic modifier gives manpower and stability by the count. When a hearth-state falls to Goldoroth its ten bars go to Cocanoor's `zin_goldoroth_bars` (the Goldoroth plan's count). A bar may also be pawned to Kerhav's weigh-house for arms and redeemed later (*Pawn a Bar*, *Redeem a Bar*). Below 20 bars the moot has no quorum: the Helm-Bearer's decisions cost half again as much. Bars won back by retaking a state restore its seats, and the Iron Given Back returns every bar at once.

### 3.2 As If Relief Were Coming (proposed)

A defence spirit that holds while Dondor keeps Ardun: core defence and dig-in, and a war-support floor kept by a weekly check on Dondor's own on_action (`on_weekly_DND`). Losing Ardun breaks it. When the Fifth Age's Relief Come opens, the spirit becomes the choice of block F.

### 3.3 The Beacon Hills (kept from the mechanic spec)

A line of fires from the Bold Border to the sea. Lighting it (the mechanic's decision *Light the Sea Beacons*) raises Accord resolve and calls the league. Each league member gets an event to send a division as volunteers, or to join the war if it is not in it. The focus *The Beacon Hills* sets `zin_regional_dondor_beacon_chain`, which shortens the decision's cooldown from 180 to 120 days.

### 3.4 The war party and the peace party (proposed)

Dondor's court balance through the war (`dark_hearth_iron`). The war party wants the beacons carried to Cocanoor; the peace party wants to hold and wait for relief. The dividing focus settles it for the war, and the side that lost keeps a voice: each lost hearth-state moves the balance one step toward the war party.

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 The Hearth Count (block H) | The moot, the bars and the helm | — | The Hearth Count; the levies by bar |
| R2 The War of the Hearth-Iron (block W, the first day) | The war already burning | Carry the fire to Cocanoor, or hold and wait | The Bold Border's steadings; Ardun held |
| R3 The League of Hearths (block L) | Belonton, Blackton, the Urdung, Mosgul and the holds | Honour Mosgul's cords, or call the debt in | The league as a faction; the fen |
| R4 Friends Beyond the Straits (block B) | Parim, Lerendor, the Golden Cause and the stranger | — | A guarantor; the Free Banners of the Dark |
| R5 The Dead on the Shore (block S, CP 16) | Zol's dead through the straits | — | The strait watched |
| R6 The Iron Given Back (block I, after the freeing) | The King at Ardun's hearth | A seat at the hearth, or a hearth refused (event) | Every bar home; Aurdael by consent |
| R7 The Relief Come (block F, Fifth Age) | Whether relief has come | The Garrison Relieved, the Helm Crowned, or the oath stands | Three identities |

## 5. Every way Dondor grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| War, by claim | the Bold Border's steadings and the Dondor Forest's southern edge, while at war with Goldoroth (war party only) | *The Counterstroke* |
| Settlement | burned-empty steadings on the Bold Border (`zin_pp_men_settle_open`) | *The Shield Holds* |
| Homage | the Urdung's fen, a subject that keeps its hearth-moot (`zin_pp_men_homage_open`) | *One Fen, Two Hearths* |
| Debt | Mosgul's fen paths shared by honouring the cords, or Dondor Fen claimed by calling the debt in | *The Cords of Mosgul* |
| League | Belonton and Blackton as league-brothers in a faction (never subjects: Belonton cannot be one) | *Belonton's Oath*, *Brothers of Blackton* |
| Invitation | the two free holds with the lowest sway (`zin_dark.20`) | *Doors Open to the Holds* |
| Treaty | Aurdael with Goldoroth freed, Dondor by consent, never by conquest | *Consent to Aurdael* (decision) |
| Formable and identity | the Free Banners of the Dark; the Garrison Relieved; the Helm Crowned | sections 10 |

## 6. Conflicts short of war

`dark_hearth_iron` (beacons lit, hostages exchanged at the fords, men fleeing the levies to Gord and Naghesh); `dark_relief_come` (the Barand pretender at the moot; at its height a rising, `start_civil_war`); `dark_fen_cords` (Mosgul's cords called due, fen paths closed, the healers' price); `dark_iron_given_back` (a hearth refused to the King, the taken men going home); `dark_southern_envoys` (Volgan's envoys at the moot, gifts refused or taken).

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| The Goldoroth plan | the Iron He Paid (the bars, 3.1); the war party's claims; `zin_goldoroth_freed` opens block I; the Iron Given Back returns the bars; Aurdael by consent |
| The Dark Lands mechanic | Accord resolve; *Light the Sea Beacons*; the invitations (`zin_dark.20`); Petition Parim (`zin_dark.30`); Lerendor's answer (`zin_dark.31`); the Free Moot (`zin_dark_free_moot`) |
| Belonton and Blackton (batch 14 and the tier B Blackton plan) | `beacons_answered` and `oath_renewed` to Belonton; `the_accord_asks` to Blackton |
| The Einar journey | the stranger's Old Ainic over the iron (`zin_einar_add_regard`); secret-safe text, `[zin_loc_einar]` before `zin_einar_named` |
| The peoples' spec (`men.md`) | `zin_pp_men_add_fealty` (the bars' vow); `zin_pp_men_homage_open` (the Urdung); `zin_pp_men_settle_open` (the Bold Border) |
| Achievements | `zin_ach_the_strait_watch` reads two of this tree's focuses (below) |

### Flags other systems read

The old tree and its events set six flags. Four are read outside the tree; the tree id becomes `zin_dondor` and each flag keeps its key.

| Flag | Set by | Read by |
| --- | --- | --- |
| `zin_regional_dondor_beacon_chain` | `the_beacon_hills` (The Beacon Hills) | `common/decisions/zin_dark.txt`, *Light the Sea Beacons*: cooldown 120 days, not 180 |
| `zin_regional_dondor_muster_drill` | `the_bar_above_the_fire` (The Bar Above the Fire), which takes over the cut Muster Drill's meaning (each bar a levy) | `common/decisions/zin_dark.txt`, the muster decision: cooldown 240 days, not 365 |
| `zin_dark_oath_sworn` | `oath_renewed` (event, on Belonton), from `belontons_oath` | `events/zin_goldoroth.txt` (events 8 and 19): a sworn hold's AI leans away from Cocanoor's offers. Belonton's own tree sets it too |
| `zin_lost_cause_member` | `dondor_seeks_the_league` (event, Aenor's acceptance), from `the_golden_causes_banner` | the Golden Cause's readers (Aenor's court, the Afrit decisions, the faction rules) |

Two are read only inside the tree and keep their keys: `zin_dark_petitioned_parim` (set by `ardun_asks_parim`; the focus is unavailable once Parim has been petitioned) and `zin_regional_dondor_stands_with_living` (set by `stand_with_the_living`). The second has no reader today, though the old spec meant Dondor's AI to accept Goldoroth's truce against the dead (`zin_goldoroth.18`) at 100 with it. The Goldoroth plan's shore block (block Z, *The Living Together*) now reads it, so the Goldoroth builder wires it.

**The flag stays internal (the lead, 28 November 2026).** `zin_lost_cause_member` keeps its key, but "the Lost Cause" is a retired name. The event sets it inside `hidden_effect`, with a `custom_effect_tooltip` that names the current league, the Golden Cause ("Joins the Golden Cause"). Any check of it in a player-visible block is a `hidden_trigger` with a `custom_trigger_tooltip` in the same name. The raw key and the old name never show.

**Focus ids read elsewhere.** `common/achievements/zin_achievements.txt` (`zin_ach_the_strait_watch`) reads `zin_regional_dondor_one_shore_one_watch` and `zin_regional_dondor_the_shield_holds`; the rework reads `zin_dondor_the_strait_watch` and `zin_dondor_the_shield_holds` in their place. `common/bookmarks/world.txt` lists three of the old focuses for Dondor's start card; it lists `zin_dondor_the_clan_moot`, `zin_dondor_the_beacon_hills` and `zin_dondor_the_dark_sea_accord` instead. `common/ai_strategy/zin_regional_dondor.txt` (befriend Lerendor and Belonton) moves with the tree id.

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The Relief Come (1760 to 1764):** the oath was to hold until relief came. The clan-moot chooses whether the garrison is relieved, whether the helm becomes a crown (the Barand's claim against the Gulung), or whether the oath stands because "relief is a day, not a man".
- **Aurdael Remembered (1774 to 1785):** with Goldoroth freed and Gord, the old kingdom's name raised again; Dondor joins only by consent (*Consent to Aurdael*).

## 9. AI

- **Historical:**
  - the clan-moot, the beacons and Parim and Lerendor asked in 1748; hold and wait (the peace party);
  - Belonton's oath, Blackton asked, the Urdung by homage, Mosgul's cords honoured;
  - the shore watched on `zin_zol_rising`; a seat at the hearth and every bar home after the freeing;
  - in the Fifth Age the Garrison Relieved (Dondor swears to Einar's Aenor as its oldest member).
- **Factors:** the Hearth Count; Ardun held; the war party's balance; Accord resolve; `zin_goldoroth_freed`.
- **Scenarios:**
  - S1 historical start (at war, 40 bars);
  - S2 two hearth-states lost (20 bars, no quorum);
  - S3 the dividing choice, both sides;
  - S4 the freeing (`zin_goldoroth_freed`), the Iron Given Back;
  - S5 Fifth Age, the Relief Come, all three ends.

## 10. The tree, focus by focus

### H. The Hearth Count

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_clan_moot | The Clan-Moot at Ardun | — | 35 | The moot seated under the helm: opens *The Hearth Count* (3.1) and the Barand's seat as the claimant line. | politics, mechanic |
| the_bar_above_the_fire | The Bar Above the Fire | the_clan_moot | 35 | Each bar a levy: the count's manpower; flag `zin_regional_dondor_muster_drill`; opens *Pawn a Bar* and *Redeem a Bar*. | mechanic |
| rovek_remembered | Rovek Remembered | the_clan_moot | 35 | The helm on the spear at Dardan: spirit *The Garrison Helm* (stability by every ten bars); one condition of *The Free Banners of the Dark*. | identity |
| walls_on_the_march | Walls on the March | the_bar_above_the_fire | 35 | Forts on the Bold Border's hearth-states and at Ardun. | military |

### W. The War of the Hearth-Iron (the first day)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_beacon_hills | The Beacon Hills | — | 35 | The beacon line (3.3): flag `zin_regional_dondor_beacon_chain`; coastal forts at the line's sea end. | mechanic, military |
| carry_the_fire_to_cocanoor | Carry the Fire to Cocanoor | the_beacon_hills; excl hold_and_wait | 35 | The war party (3.4): opens *The Counterstroke*; the levy at full call (war support, the count's manpower doubled for a year). | military |
| hold_and_wait | Hold and Wait | the_beacon_hills; excl carry_the_fire_to_cocanoor | 35 | Historical. The peace party (3.4): *As If Relief Were Coming* (3.2); hostages exchanged at the fords (Goldoroth's raids on Dondor cost it Stillness). | politics |
| the_counterstroke | The Counterstroke | carry_the_fire_to_cocanoor; at war with Goldoroth | 35 | Claims on the Bold Border's steadings and the Dondor Forest's southern edge. Never taken by the historical AI. | map |
| the_shield_holds | The Shield Holds | hold_and_wait or the_counterstroke; Ardun held for three years of war, or the war ended | 70 | The King's host turned back: burned-empty steadings on the Bold Border opened to settlement (`zin_pp_men_settle_open`); bars won back return their seats. | map |

### L. The League of Hearths

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_dark_sea_accord | The Hearth-Iron | the_clan_moot | 35 | The league's council: opens *Call the Hearth-Iron* (each member sends a division or joins a defensive war). | diplomacy |
| belontons_oath | Belonton's Oath | the_dark_sea_accord; Belonton exists | 35 | Event `oath_renewed` to Belonton (keeping it sets `zin_dark_oath_sworn` there). | diplomacy |
| brothers_of_blackton | Brothers of Blackton | the_dark_sea_accord; Blackton exists | 35 | Event `the_accord_asks`: Blackton invited into the league's faction. | diplomacy |
| one_fen_two_hearths | One Fen, Two Hearths | belontons_oath or brothers_of_blackton; the Urdung exists | 35 | The Urdung by homage (`zin_pp_men_homage_open`): a subject that keeps its hearth-moot and its lamps. | diplomacy |
| the_cords_of_mosgul | The Cords of Mosgul | one_fen_two_hearths | 35 | The garrison's old promises: honour them (Mosgul's fen paths open, opinion +20) or call the debt in (a claim on Dondor Fen; `dark_fen_cords` stays open). | diplomacy |
| doors_open_to_the_holds | Doors Open to the Holds | the_dark_sea_accord | 35 | Invitations (`zin_dark.20`) to the two free holds with the lowest sway; with the Free Moot standing, opinion +15 both ways with every Moot member. | diplomacy |

### B. Friends Beyond the Straits

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| ardun_asks_parim | Ardun Asks Parim | the_clan_moot; not `zin_dark_petitioned_parim` | 35 | `zin_dark.30` to Aenor (blessing, guarantee or the Golden Cause's invitation). | diplomacy |
| ardun_calls_on_the_north | Ardun Calls on the North | the_clan_moot; not at war with Lerendor | 35 | `zin_dark.31` to Lerendor (a guarantee of Dondor and Leren ships, or nothing). | diplomacy |
| the_golden_causes_banner | Under the Golden Banner | ardun_asks_parim; the Golden Cause exists | 35 | Event `dondor_seeks_the_league` to Aenor (accepting joins Dondor to the Golden Cause). | diplomacy |
| old_ainic_over_the_iron | Old Ainic over the Iron | ardun_asks_parim or ardun_calls_on_the_north; `zin_einar_named` | 35 | The stranger heard: Einar's regard of Dondor +25 (`zin_einar_add_regard`), so the journey's warnings reach Ardun; Dondor's spears may be the first of the Dark Lands to kneel to him. Names him only after `zin_einar_named`. | event |
| the_free_banners_of_the_dark | The Free Banners of the Dark | rovek_remembered; at war with Volgan's side or Zol | 70 | The Dark Lands company of the Grand Alliance as a faction name; members keep their own flags. | identity |

### S. The Dead on the Shore (CP 16)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| dead_on_the_dark_shore | Dead on the Dark Shore | — ; `zin_zol_rising` | 35 | Coastal forts on Dondor's sea states. "Fire breaks their shapes. It does not end them." | military |
| stand_with_the_living | Stand with the Living | dead_on_the_dark_shore; at war with Zol | 14 | Flag `zin_regional_dondor_stands_with_living` (Goldoroth's truce against the dead accepted). | diplomacy |
| the_strait_watch | The Strait Watch | dead_on_the_dark_shore | 35 | The Northern Dark Strait watched with Belonton and Blackton: their navies may use Dondor's ports; spirit *The Strait Watch* (detection, invasion defence). | military |

### I. The Iron Given Back (allow_branch: `zin_goldoroth_freed`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_iron_given_back | The Iron Given Back | — ; `zin_goldoroth_freed` | 14 | Every bar home (the count full, the houses' seats restored); the taken men return (manpower). | mechanic |
| a_seat_at_the_hearth | A Seat at the Hearth | the_iron_given_back | 35 | The King at Ardun's hearth (event): seat him (the King Freed opinion +30; opens *Consent to Aurdael*) or refuse him (`dark_iron_given_back` stays a cold standoff; the peace party's balance). | diplomacy |

### F. The Relief Come (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_relief_come | The Relief Come | date 1760 | 14 | Opens the choice; *As If Relief Were Coming* ends; the Barand pretender at the moot (`dark_relief_come`). | event |
| the_garrison_relieved | The Garrison Relieved | the_relief_come; excl the_helm_crowned, the_oath_stands | 70 | Historical. Dondor sworn to Einar's Aenor as its oldest garrison: a free member of the League with a seat at its council (the identity *The Garrison Relieved*). | identity |
| the_helm_crowned | The Helm Crowned | the_relief_come; excl the_garrison_relieved, the_oath_stands | 70 | The Helm-Bearer crowned (the identity *The Helm Crowned*); the Barand's claim rises: at the pretender's height a rising splits Dondor (`start_civil_war`). | identity |
| the_oath_stands | The Oath Stands | the_relief_come; excl the_garrison_relieved, the_helm_crowned | 35 | "Relief is a day, not a man": the spirit kept for good; the Barand's claim falls; the Urdung's homage turns to union by consent. | politics |

**Total:** 4 (H) + 5 (W) + 6 (L) + 5 (B) + 3 (S) + 2 (I) + 4 (F) = **29** focuses against 49. The cut is the old tree's experience and generic steps (the shield-line, the riders, the companies, the scouts, the harbour, the forges, the fisheries) and the Brute-King's court. The plan proposes 29 (answer 273).

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Pawn a Bar* | the_bar_above_the_fire | at war; Kerhav's scales open | none | 500 arms; a seat lost until redeemed | 180 d | below 30% equipment |
| *Redeem a Bar* | the_bar_above_the_fire | a pawned bar | 50 PP, 300 arms | the seat back | — | at peace |
| *Call the Hearth-Iron* | the_dark_sea_accord | at war with Goldoroth or the dead | 25 PP, resolve 5 | 3.3's call to every member | 180 d | at war |
| *Consent to Aurdael* | a_seat_at_the_hearth | Goldoroth freed; Gord at its court; date 1774 | 100 PP | Dondor's consent to the Goldoroth plan's Aurdael formable (by treaty or marriage) | — | 0 historical |

**Missions:** *Hold the Bold Border* (keep every hearth-state through a campaigning season); *Bars Come Home* (win back the bars Cocanoor holds without losing Ardun).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| H | 4 | 100% | 0 | 0 | 0 | 0 | 0 | 2 |
| W | 5 | 100% | the Bold Border, the forest edge (war party) | 0 | 0 | 0 | 0 | 0 |
| L | 6 | 100% | Dondor Fen (debt called in) | 0 | 0 | the Urdung | 0 | 1 |
| B | 5 | 100% | 0 | 0 | 0 | 0 | 1 faction name | 0 |
| S | 3 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| I | 2 | 100% | 0 | 0 | 0 | 0 | 0 | 1 |
| F | 4 | 100% | 0 | 0 | 0 | 0 | 2 identities | 0 |

## 13. Layout intent

H at columns 0 to 2, W at 3 to 6, L at 7 to 11, B at 12 to 15; S and I in the war band below; F in its own band. About 16 columns by 5 rows; the K189 method.

## 14. Cut, merged and kept

- **Kept by key:** `rovek_remembered`, `walls_on_the_march`, `the_beacon_hills`, `the_counterstroke`, `the_shield_holds`, `the_dark_sea_accord`, `belontons_oath`, `brothers_of_blackton`, `doors_open_to_the_holds`, `dead_on_the_dark_shore`, `stand_with_the_living`, `the_strait_watch`.
- **Renamed (the retired seat name Notbuton and the Lost Cause leave the keys):** `notbuton_asks_parim` → `ardun_asks_parim`; `notbuton_calls_on_the_north` → `ardun_calls_on_the_north`; `under_the_lost_causes_banner` → `the_golden_causes_banner`; `a_strangers_warning` → `old_ainic_over_the_iron`. None of the old keys is read outside the tree.
- **Merged:** the Brute-King's Hall into the clan-moot; the Muster Drill's flag into *The Bar Above the Fire*; the Moot and the Accord into *Doors Open to the Holds*; Fire Breaks Their Shapes into *Dead on the Dark Shore*; One Shore, One Watch into *The Strait Watch*.
- **Cut:** the King's court (the King's Justice, the King's Peace, the Brute Muster, the Crown of Iron and Salt: Dondor has a Helm-Bearer, not a king, until the Helm Crowned), the harbour and forge steps, the Brutes' army steps, the guarantors' call (the league's call does it), After the Storm.
- **The tree id** becomes `zin_dondor`. The character ids stay; the court's names and the leader's title (Helm-Bearer, not King) are roster v2's.

## 15. Achievement hooks

*Bars Come Home*: win back every bar Cocanoor took without losing Ardun (hard). *The Beacons Held*: light the beacon line and turn the King's host back from Ardun (medium). *Not a Day, Not a Man*: end the Relief Come with the oath standing (medium). The existing *The Strait Watch* is kept and rewired (section 7).

## 16. Open questions for the owner (lead decisions, 28 November 2026; both settled)

1. **"The Dondor Brutes."** The old tree, the start card's culture idea (`zin_culture_dondor_brutes`) and the mechanic's muster decision call Dondor's people the Brutes; the realm file and the chronicle call them Dondric men. Lead decision (28 November 2026): "the Dondor Brutes" is retired as player-visible text for Dondric men; the internal key `dondor_brutes` stays, because the portrait pools and the culture data use it.
2. **Notbuton.** The regions chapter names Ardun as the seat in Notbuton's place, but state 379 is still Notbuton, and two texts outside this tree still name Notbuton as the seat (the chronicle's line `zin_chr_1001_p2` and Goldoroth's achievement *The Iron Road Ends at Notbuton*). Lead decision (28 November 2026): Ardun is the seat; the stray texts are fixed in their source data by the lore lane; Notbuton may stay a town-name in its state.

## 17. Asset needs

Focus badges paused. Decision icons: Pawn a Bar, Call the Hearth-Iron. Event pictures: The Clan-Moot at Ardun; The Beacon Hills Lit; A Seat at the Hearth; The Relief Come.

## 18. Promotion

On the lead's approval the plan becomes Dondor's section of `docs/specs/05_focus_trees/regional/dark_lands.md`, and the Hearth Count joins the Goldoroth plan's Iron He Paid in a short mechanic spec. The Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026, batch 14); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.
