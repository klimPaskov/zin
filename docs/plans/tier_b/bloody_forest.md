# The Bloody Forest: the tier B tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane, on the lead's ruling of the same day (the Bloody Forest keeps its tree: the K64 Red Cords branch must not be orphaned, and while the forest is a country a player can pick it; ruling 11 means it has no ruler, not that it has no tree). It is written in the form of `docs/plans/major_rework/brief.md`, small and true to that ruling. It is plan-only. Every new lore element is marked *proposed*.

**Rules applied:** owner answers 10 and 127 (the Bloody Forest is a wild realm of Zol's beasts, held as Umbravel's subject; they invade the south more and more as Zol gains power); rulings 9 and 11 (on the nights the beasts come out they eat every soul in a village; the realm has no ruler, and the game shows the title "the Ravening"); answer 116; K64, the deep past (`docs/specs/04_mechanics/deep_past.md` §3.1: the Red Cords, the Moot of Mothers, `zin_cosmetic_muzerar`), accepted and implemented; the Waking (`docs/specs/04_mechanics/the_waking.md` §8: the nights and the invasions); the approved Zol plan (the Leash); the Fifth Age beats F14 (the Night's End) and F19 (the Second Gathering).

**Base material:** the realm file `docs/world/realms/middle_lands.md` (the Bloody Forest; Konori, Baelimor, Valdaren, Ildanor, Ardelon; Corduma); the conflict `middle_bloody_nights`; the current tree `regional_bloody_forest` (`docs/specs/05_focus_trees/regional/middle_lands.md` §9) and its K64 branch; the approved Konori, Corduma and Zol plans.

**MCP baseline:** the current tree has 32 focuses plus the K64 branch's four. The builder takes `hoi4.focus_inspect` and `hoi4.focus_render` before the rewrite.

**Corrections to the current tree.** The tree plays the forest as a realm of men: tribes of the red-barked trees, a moot under Chieftain Rasvan Redbark, advisors, a forest market, smugglers and a truce asked of Parim. Rulings 9 and 11 make it a wound with no court, so the court, the moot, the market and the chieftains go. The beasts' nights, their hunger by Zol's power and the forest's answer to those who cut or tame it are what the tree plays. The K64 branch and the two focuses it depends on (*Words with the Veiled*, its parent, and *A Truce with Parim*, its exclusion) keep their keys, read the forest's way.

---

## 1. What the tree is for

**The problem on 1 Thaw 4A 1748.** The Bloody Forest is 13 states of red oaks round the den at Giritren, the vanished clans' old town. No one rules it; Umbravel holds it as a subject. It is at war with nobody, and its beasts are a fear: on the nights they come out a whole village is eaten. The clans of the cord-mothers who hung their cords in the red oaks are gone, and their cords still hang there.

- As Zol gains power the nights come more often; from the Waking the beasts invade the south in the open.
- Konori's watch-fires, Baelimor's walking Stands, Valdaren's beacons, Ildanor and Ardelon keep the rim.
- History: night raids through the seeming peace; open invasions as the dark gathers, on the historical path from CP 16; in the Fifth Age the Night's End clears the forest's southern half, the north is held behind forts, and the cords in the red oaks are found.

**What a player chooses** is not policy but hunger: where the nights fall, how the forest answers the axe and the tamer, and whether the cords in the oaks are let speak.

## 2. Lore basis

| Element | Status |
| --- | --- |
| A wild realm of Zol's beasts; Umbravel's subject; the nights that eat a village; the invasions as the dark gathers | owner (answers 10, 127; rulings 9, 11) |
| The cords of the vanished clans hang in the red oaks; the Red Cords and the Moot of Mothers | owner-adopted (K64), implemented |
| The Night's End | proposed (F14) |
| The forest's answer to the axe and the tamer, the Turning of the Night, every new focus and number | **proposed** |

## 3. The forest's own mechanics

### 3.1 The Nights (the Waking's, read by the forest, proposed)

- **The nights** run as the Waking has them (a monthly chance by the Waking's stage, a 120-day rest after each, a village eaten in a neighbour's rim state not under watch or a burned edge).
- **Turn the Night** (decision, the forest's own): the next night falls on the rim of the neighbour the forest names, if that rim has a state without a watch or a burned edge.
- **The Hunger** (`zin_forest_hunger`, 0 to 100): +5 for each month without a night, −20 for each night, −40 for a won invasion. At 80 or more the next night's chance doubles; at 100 the forest's beasts break out in the open on the hungriest rim (an invasion, even before the Waking, once the Gathering Dark is 25 or more).

### 3.2 The Forest's Answer (unique, proposed)

- **To the axe:** a neighbour that burns back the edge or clears a forest state (the Waking's *Burn back the forest's edge*, the Night's End's clearing) is remembered. The next night falls on its next rim state along the line, past the burned edge, and the Hunger rises by 10.
- **To the tamer:** an army that occupies a forest state meets the beasts in the trees. The occupied state's resistance is set high, and each month there is a chance a pack rises behind the line (a small beast division spawns in the occupied state).
- **The heart:** the forest's northern states (round Giritren) cannot be cleansed: while the forest holds one northern state, its states cannot be annexed by peace, only held by force.

### 3.3 The Red Cords (K64, kept as it is)

The deep past's branch: the cords of the vanished clans in the red oaks, the Veiled's mothers come to read them (*One Tongue in Two Woods*), the river names spoken (claims on the Vale states that border the Red Woods), and the Moot of Mothers, the forest's own route to the restoration (`zin_cosmetic_muzerar`).

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 The Nights (block N) | Where the hunger falls | — | The nights turned; the Hunger; the open invasions |
| R2 The Leash (block L) | Umbravel's hand on the forest | Held or loosed (Umbravel's choice) | The subject's war; the leash slackened after CP 23 |
| R3 The Forest's Answer (block A) | Those who cut it or tame it | — | The axe remembered; the tamer bled; the heart kept |
| R4 The Red Cords (block R, K64) | What the cords in the oaks remember | Parim's roads spared, or the river names spoken | The Moot of Mothers: the restoration |
| R5 The Night's End (block F, Fifth Age) | The living's clearing | — | The north held; the cords found; the second stirring |

## 5. Every way the forest grows (or keeps)

| Way | Where | Focus or decision |
| --- | --- | --- |
| Open invasion | a rim neighbour (Konori, Baelimor, Valdaren, Ildanor, Ardelon) by the Waking's invasions and the Hunger at 100 | *The Beasts Break Out* |
| The subject's war | a southern neighbour, when Umbravel looses the forest | *Loosed* |
| Retaking | a state cleared by the living, when the forest's heart holds | *The Red Oaks Return* |
| Claims (K64) | the Vale states that border the Red Woods | *River Names Spoken* |
| The restoration (K64) | the Cursed Lands by their mothers' consent; the name of the drowned land | *The Moot of Mothers* |

## 6. Conflicts short of war

`middle_bloody_nights` (night raids that empty a village; refugees from the rim; the neighbours' watches, burned edges and hamlets); the axe remembered; the tamer's occupation bled by the packs.

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| The Waking (`the_waking.md` §8) | the nights and the invasions, read by *Turn the Night* and the Hunger; the realm's `zin_beasts_of_zol` |
| Umbravel (Zol plan, the Leash) | *Hold the Leash* and *Loose the Forest* are Umbravel's decisions; the tree answers them; after CP 23 the forest's own AI governs it |
| Konori's Watch-Fires, Baelimor's Stands, the Night's End | the rim's defences lower the nights; the clearing is the axe |
| The deep past (K64) | the Red Cords branch unchanged; the Moot of Mothers |
| Peoples | none: the beasts are no people's system, and the forest has no court. |

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The Night's End** (F14, 1771 to 1779): the living clear the forest's southern half and raise watch-forts on a new line. The forest answers the clearing (3.2), and the north cannot be cleansed: it is held behind the forts.
- **The cords found:** in the clearing the cord-mothers' cords in the red oaks are found, and what they say is an event (K64's chain can still run).
- **The Second Gathering** (F19, 1790s): the nights return as Zol's slow return wakes the forest again.
- **Instead:** the clearing fails and the beasts take Konori's north; or the Moot of Mothers ends the Ravening, and the red woods are the drowned land's heirs.

## 9. AI

- **Historical:** the nights by the Waking's clock, turned on the rim with the most unwatched states; the Hunger never driven to 100 before the Waking; the invasions from CP 16; the leash as Umbravel holds it; after CP 23 the forest's own; the Red Cords by K64's own weights (*The Moot of Mothers* ×0 at war); in the Fifth Age the north held.
- **Factors:** the Waking's stage; the Gathering Dark; the rim's watches and burned edges; Umbravel's leash; the K64 flags.
- **Scenarios:** S1 the first day (nights only); S2 the Waking (the invasions); S3 Umbravel looses the forest; S4 CP 23 (the leash slackens); S5 Fifth Age, the Night's End.

## 10. The tree, focus by focus

### N. The Nights

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_red_woods | The Ravening (renamed) | — | 35 | Opens *Turn the Night* and the Hunger (3.1). | mechanic, unlock |
| the_hunger_grows | The Hunger Grows (new) | the_red_woods; available: the Waking's stage 1 | 35 | The Hunger's monthly rise +2; the nights' rest 90 days, not 120. | mechanic |
| the_closed_border | No Road Through the Red Oaks (renamed) | the_red_woods | 35 | Travellers and carts vanish: enemy supply in forest states −50%; no trade road crosses the forest. | mechanic |
| no_road_through | The Trees Have Eyes (renamed) | the_closed_border | 35 | An army in a forest state loses organisation each night; its spies see nothing (enemy intelligence on the forest 0). | mechanic |
| the_beasts_break_out | The Beasts Break Out (new) | the_hunger_grows; available: the Waking, or the Hunger 100 and the Gathering Dark 25 | 35 | A war goal (`annex_everything`) on the hungriest rim neighbour, the Waking's invasion made the forest's own. | map |
| the_red_ambush | Packs Behind the Line (renamed) | no_road_through | 35 | The tamer's packs (3.2): a pack's chance in an occupied forest state doubled. | mechanic |

### L. The Leash

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| held_on_the_leash | Held on the Leash (new) | the_red_woods; available: Umbravel holds the leash | 35 | The Hunger falls by 1 a month while held; Umbravel's opinion +20. | mechanic |
| loosed | Loosed (new) | the_red_woods; available: Umbravel looses the forest | 14 | The subject's war on the named southern neighbour: the forest's divisions +25% attack for its span. | map |
| the_leash_slackens | The Leash Slackens (new) | held_on_the_leash \| loosed; available: CP 23 | 35 | The forest's own: Umbravel's subject tie loosened (autonomy to its freest level); the forest's AI governs its nights. | identity |

### A. The Forest's Answer

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_axe_remembered | The Axe Remembered (new) | the_red_woods | 35 | Opens *The Forest's Answer* to the axe (3.2). | mechanic |
| the_tamer_bled | The Tamer Bled (new) | the_axe_remembered | 35 | Opens *The Forest's Answer* to the tamer (3.2): occupied forest states' resistance set high. | mechanic |
| the_heart_of_the_oaks | The Heart of the Oaks (new) | the_tamer_bled | 35 | Giritren's heart (3.2): no peace annexes a forest state while a northern state holds. | map, mechanic |
| the_red_oaks_return | The Red Oaks Return (new) | the_heart_of_the_oaks | 35 | A cleared state the forest retakes is forest again (its watch-forts gone; the nights may fall there). | map |

### R. The Red Cords (K64 branch kept as it is; two parent focuses read the forest's way)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| words_with_the_veiled | The Veiled at the Red Oaks (kept key) | the_red_woods; available: Corduma exists | 35 | The beasts let the Veiled's mothers pass to the oaks: `redbark_envoys` reads as the mothers' visit (non-aggression and opinion with Corduma). | diplomacy |
| a_truce_with_parim | Parim's Roads Spared (kept key) | words_with_the_veiled; excl river_names_spoken | 35 | The nights turn from Aenor's rim for ten years (no village of the realm that holds Parim is eaten); Aenor's *Pacify the Bloody Forest* loses its cause for that span. | diplomacy |
| the_red_cords | The Red Cords (K64) | words_with_the_veiled | 70 | `zin_deep_red_cords`. | event |
| one_tongue_in_two_woods | One Tongue in Two Woods (K64) | the_red_cords; available: Corduma exists | 70 | `zin_deep_cord_gift_asked`; *One Tongue* with Corduma both ways. | diplomacy |
| river_names_spoken | River Names Spoken (K64) | one_tongue_in_two_woods; excl a_truce_with_parim | 70 | `zin_deep_speak_river_names`: claims on the Vale states that border the Red Woods; the drowned inheritance. | map |
| the_moot_of_mothers | The Moot of Mothers (K64) | one_tongue_in_two_woods; available: the Cord not burned | 105 | `zin_deep_moot_route`: the restoration's route (deep past §3.1.8). | identity, map |

### F. The Night's End (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_clearing_answered | The Clearing Answered | — | 35 | The Night's End (F14): every cleared state's neighbour along the new line takes the next night; the Hunger +20. | mechanic |
| the_north_holds | The North Holds | the_clearing_answered | 35 | The northern half cannot be cleansed: its states are kept whatever the clearing wins. | map |
| the_cords_found | The Cords Found | the_clearing_answered | 35 | The cord-mothers' cords found by the clearers: an event (what they say), and the K64 branch's *The Red Cords* opened to the finder too. | event |
| the_second_stirring | The Second Stirring | the_north_holds; available: 4A 1792 (F19) | 35 | The nights return at the Waking's last stage chance; the Hunger set to 80. | mechanic |

**Total:** 6 (N) + 3 (L) + 4 (A) + 6 (R) + 4 (F) = **23** focuses against 36. The forest has no court and makes no policy, so the tree is small: its nights, its leash, its answer, its cords and its age's end.

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Turn the Night* | the_red_woods | a night due; a named rim with an unwatched state | 10 PP | 3.1 | 120 d | the rim with the most unwatched states |
| the deep past's decisions | K64 | | | | | |

The forest has no missions of its own: its play is the nights and the answer.

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| N | 6 | 100% | 0 | 0 | a rim neighbour | 0 | 0 | 1 |
| L | 3 | 100% | 0 | 0 | the subject's war | 0 | 1 | 0 |
| A | 4 | 100% | 0 | retaken states | 0 | 0 | 0 | 0 |
| R | 6 | 100% | the Vale states | 0 | 0 | Corduma (the Moot) | 1 | the deep past's |
| F | 4 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |

## 13. Layout intent

N at columns 0 to 4, L at 6 to 8, A at 10 to 12, R at 14 to 17 (its K64 rows at their old relative places under *The Veiled at the Red Oaks*); F in its own band under N. About 18 columns by 8 rows; the K189 method.

## 14. Cut, merged and kept

Cut: the tribal moot, the blood-feuds, the Redbark Oath, the chieftains of the hollows, one forest; the blood-price, smugglers, furs and amber, hired axes, the forest market, the wealth of the woods; the thorn defence's bowmen, deadfalls and war-bands (research and buildings); the old defiance, outlaws welcome, masters of our woods; the woods close, blood for the living, the hunters' war, gifts from the south, the forest follows the heir, the forest endures (a realm of men's choices). The court (the chieftain, three advisors and a commander) goes: the realm has no ruler (ruling 11). Kept by key, read the forest's way: `the_red_woods`, `the_closed_border`, `no_road_through`, `the_red_ambush`, `words_with_the_veiled`, `a_truce_with_parim`; the K64 branch unchanged.

## 15. Achievement hooks

*The Moot of Mothers*: make the restoration as the forest (very hard; the deep past's deed). *The North Holds*: keep every northern state through the Night's End (hard). The forest's nights are not a player's deed and give no achievement.

## 16. Open questions for the owner (lead decisions, 28 November 2026)

The lead took every recommendation as a lead decision, which goes to the owner for his review; each stays proposed until he answers.

1. **When the forest makes the Moot of Mothers, who rules the restored realm?** K64 allows the Bloody Forest to make it; ruling 11 gives the forest no ruler. **Lead decision (recommended):** the Moot ends the Ravening. The Veiled's mothers come into the red woods by consent, the realm takes the gated name with the mothers as its rulers, and `zin_beasts_of_zol` is cleared, so the restoration is the forest's healing, never the beasts' crown.

## 17. Asset needs

Focus badges paused. Decision icon: Turn the Night. Event pictures: The Ravening; A Night on the Rim; Packs Behind the Line; The Veiled at the Red Oaks; The Cords Found (the K64 branch keeps its own).

## 18. Promotion

On the lead's approval the plan becomes the Bloody Forest's section of `docs/specs/05_focus_trees/regional/middle_lands.md` (§9, rewritten), with the court removed from `characters/middle_lands.json` in the build's change; the Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.
