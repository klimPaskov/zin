# Corduma (the Cursed Lands): the tier B tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane from the seed `docs/plans/realm_tree_seeds/middle_lands.md` (Corduma) and the realm file `docs/world/realms/middle_lands.md`, in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*. No public text names Einar before `zin_einar_named`.

**Rules applied:** owner answers 273 to 275, 284, 286 and 287; answer 278 (Corduma's name; Izkala of the line of Pelzen); answer 247 (Korrazek returns with men); K64, the deep past (`docs/specs/04_mechanics/deep_past.md` §3.1, the Three Keepings of Muzerar, accepted and implemented); K68; the Oak Oath (the Cursed Lands are asked to swear, `docs/aenor_fall.md` T5).

**Base material:** the realm file (Corduma, Korrazek, Aenoro, Herez, Hirolon); the conflict `middle_names_of_rivers`; the current tree `common/national_focus/zin_regional_cursed_lands.txt` and its spec (`docs/specs/05_focus_trees/regional/middle_lands.md` §10, with the deep past branch *The Count Beneath the Sea*); the deep past spec; the peoples' spec `men.md`.

**MCP baseline:** `node tools/content/checks/focus_substance.mjs --tree zin_regional_cursed_lands`: 36 focuses in five routes (the veil 0%, the barrow keepers 33%, the hidden valley 0%, strangers at the edge 67%, when the dead walk 17%): about 25% by focus count. `hoi4.focus_inspect` and `hoi4.focus_render` are to be taken by the builder before the rewrite.

**The deep past (K64) is canon and stays as it is.** The owner's adopted reading: the downs soured under the Black Roots in the Third Age, and the eldest barrow keeps the Last Cord, whose count runs back to a drowned land older than Aen. Game text speaks of "the barrows", "what the mounds keep" and "the cords", and names the drowned land only behind the deep past module's gate. The Cursed Lands keep the Cord of the Three Keepings (with Hirolon's Stone and Aenoro's Tide). The branch *The Count Beneath the Sea* (six focuses, from *What the Cords Count* to *The Moot of Mothers*) is kept with its keys, conditions and effects, and *The Moot of Mothers* is the realm's restoration. The seed's "Low Country Remembered" is that restoration and is not a second formable.

**Corrections to the current tree.** Its hidden valley (terraced fields, charcoal, a smithy) is buildings, and the Veiled's quarrel with Aenor over the river names, their cords as houses and the Black Roots as a spreading crisis are absent outside the deep past branch. The rework keeps the barrows and the deep past and builds the cords, the Roots and the Naming round them.

---

## 1. What the tree is for

**The problem on 1 Thaw 4A 1748.** Corduma is the Veiled: 4 states, seat Morluma, about 150,000, free and outside the Oath, resisting Aenor's law. Izkala, Mother of the Eldest Cord, of the line of Pelzen, keeps the cords. The eldest barrow keeps the Last Cord.

- They go veiled against the soured air of the Black Roots and keep knotted cords as their genealogies.
- They hold the Vale's rivers' old Orran names and say Aen's union stole them; Aenor's tax-farmers come every year.
- Korrazek's hill-pass clans share their gullies.
- History: it resists the tax-farmers through the seeming peace; in the war nobody wants its land; in the Fifth Age it asks the new crown for the Naming of the Rivers.

**The first real choice:** petition a crown for its names (the Naming of the Rivers; the Cord shown to the keepers) or refuse every crown (the Cords Unbroken; the Cord hidden; the Roots turned outward).

## 2. Lore basis

| Element | Status |
| --- | --- |
| The downs soured under the Black Roots; the eldest barrow keeps the Last Cord; the Three Keepings; the Moot of Mothers | owner-adopted (K64), implemented |
| The cords as genealogies; the Orran names; the tax-farmers | chapter canon |
| Corduma, Izkala, the line of Pelzen | answer 278 |
| The cords as a house mechanic, the Black Roots as a spreading crisis, the Naming of the Rivers, every new focus and number | **proposed** |

## 3. Corduma's own mechanics

### 3.1 The Cords (unique, proposed)

- **Each house** of the Veiled is a cord, about a dozen, each with a standing (0 to 100) shown in the decision category.
- **The Mother's levy:** the Mother of the Eldest Cord can call the cords' levies only for defence. In a defensive war every cord's levy comes; in an offensive war only the cords whose standing is 70 or more.
- **A cut cord:** below 20 a cord is cut and its house leaves with its people and levy; a cut cord is retied only by a great deed (a focus, the Naming, or *Retie a Cord*).
- **What moves the cords:** a tax-farmer let in (−5 each), a river's name given back (+10 each), a cord's grievance answered (+15 to that cord), the Black Roots spreading into a cord's land (−10 to that cord), the Last Cord burned (deep past: every cord −30).

### 3.2 The Black Roots (unique, proposed)

- **The soured downs:** a state modifier with a spread value (0 to 100). It rises by 1 a month untended; at 100 it spreads into a neighbouring state (lower supply, population and resistance there).
- **Tend the Roots** (decision, 25 PP): the state's spread −20 and a cord's standing +5.
- **Turn the Roots** (decision, after *The Roots Turned Outward*): the spread pushed into an enemy's neighbouring state; the Twelve's temples count it a curse.
- **Cleansed downs:** a state at spread 0 for a year may be resettled (the settlement mechanic).

### 3.3 The Naming of the Rivers (unique, proposed)

- **The petition:** a charter that restores the Orran names of the Vale's five rivers, asked of the crown that holds Parim, or after the Oak Oath of the heir.
- **Each name** given back (a mission per river) raises every cord's standing and changes the river's name on the map (scripted localisation keyed on the name's flag).
- **The charter granted** (all five): Corduma a chartered member with its law intact. **Refused:** the land's oldest standing feud.

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 The Cords Unbroken (block U) | Stand apart; the barrows guarded | — | The tax-farmers refused; the cords' defence; the Veil Holds |
| R2 The Naming of the Rivers (block N) | Win the charter | Petition Parim's crown or the heir | The five names; the charter |
| R3 The Count Beneath the Sea (block K, K64) | The Last Cord and the Three Keepings | Show the Cord or hide it | The Two Counts; the Moot of Mothers (the restoration) |
| R4 The Black Roots (block B) | The soured downs | Tend them or turn them outward | Cleansed downs resettled, or a curse at the border |
| R5 The Gullies and the Edge (block G) | Korrazek and the strangers at the edge | — | Korrazek a vassal; the gully maze; the scholar and the crack in the veil |
| R6 The Names for the Age (block F, Fifth Age) | The charter asked of the new crown | — | The charter, or the oldest feud |

## 5. Every way Corduma grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| A vassal by guides | Korrazek (2 states) | *The Guides' Price* |
| The restoration (K64) | the other Orran realm (the Bloody Forest's heirs) as a subject or annexed by its mothers' consent; claims, never cores, on the Konorar valley | *The Moot of Mothers* (K64) |
| Resettlement | cleansed soured downs beside Corduma | *Cleansed Downs* |
| Retied cords | houses that left come back with their people | *Retie a Cord* |
| A soured border | an enemy's neighbouring state turned by the Roots (a weapon, not a gain) | *The Roots Turned Outward* |
| Identity | the Veil Holds; the restoration's gated name | blocks U, K |

## 6. Conflicts short of war

`middle_names_of_rivers` (the tax-farmers refused, a standoff, the soured downs' faith crises); the deep past's keepings (asked, given, refused, taken: an enemy army in the eldest barrow burns the Last Cord unless it was hidden); the cords' grievances; Korrazek's guides refused.

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| The deep past (K64) | the K64 branch unchanged; *Ask the Cord-Mothers* answered by Corduma; the Two Counts with Hirolon's Stone; Aenoro's Tide (*Words with the Tide-Queens*); the almoners' copy of the cords (after the reveal) |
| Aenor's tax-farmers and the fall | the yearly event; the petition's target |
| The Oak Oath | swearing makes the heir the petition's target |
| Hirolon and Aenoro | the Stone and the Tide; their trees' K64 branches |
| Herez and the South Pass | Korrazek's gullies; the Pass Guard |
| Peoples: men, Courts and Fealty | `zin_pp_men_add_fealty` (the cords' standing, read per house); `zin_pp_men_settle_open` (cleansed downs); `zin_pp_men_homage_open` (Korrazek). **Request to the peoples' lane:** Corduma's Great Court is the cords (3.1); a cut cord is a quiet Lords' Revolt (a house leaving, not rising). |

### Flags other systems read

The old tree set these flags, and other systems read them; the build keeps each, set by the focus named.

| Flag | Set by | Read by |
| --- | --- | --- |
| `zin_deep_moot_route` | `the_moot_of_mothers` (K64) | the deep past decisions |

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The charter asked of the new crown:** granted, Corduma joins the League with its five names; refused, the age's oldest feud.
- **The Moot of Mothers** may still be made in the age (the K64 restoration).
- **The downs cleansed**, or turned into the war's waste for good.
- **Instead:** a Corduma that refused every crown keeps its cords and veils to 1800.

## 9. AI

- **Historical:** the cords; the barrows guarded; the tax-farmers refused; the Roots tended; Korrazek's guides; the Oak Oath sworn; the K64 branch as its own weights have it; the Naming petitioned in the Fifth Age.
- **Never under HISTORICAL:** turn the Roots outward.
- **Factors:** the cords' standings; the Roots' spread; the keepings' state (the deep past's flags); the crown's answer.
- **Scenarios:** S1 historical start; S2 the tax-farmers' year; S3 the Roots at 100 in a state; S4 the Oak Oath; S5 the Two Counts made; S6 Fifth Age, the charter.

## 10. The tree, focus by focus

### U. The Cords Unbroken

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_veil | The Cords (renamed) | — | 35 | Opens *The Cords* (3.1). | mechanic |
| the_barrow_keepers | The Barrow-Keepers (kept) | the_veil | 35 | The eldest barrow guarded: its state's forts +1, and the Mother's levy defends it in any war, so an enemy must fight to reach what the mounds keep. | mechanic |
| tax_men_turned_back | Tax-Farmers Turned Back (kept) | the_veil | 35 | Unlocks *Turn Back the Tax-Farmers*. | unlock |
| the_unspoken_law | The Mother's Levy (renamed) | the_veil | 35 | The cords' defence levy (3.1) at full strength in any war on Corduma's soil. | mechanic |
| retie_the_cords | Retie the Cords (new) | the_unspoken_law | 35 | Unlocks *Retie a Cord*. | unlock |
| a_people_apart | A People Apart (kept) | tax_men_turned_back; excl petition_the_crown | 35 | The refusal: no subject offer can be accepted; every cord +5; the Roots' turning opens. | identity |
| the_veil_holds | The Veil Holds (kept) | a_people_apart | 70 | Identity *The Veil Holds*: no border war takes Corduma's land; a conqueror's compliance halved. (K64's *The Last Cord Hidden* needs it.) | identity |
| when_the_dead_walk | When the Dead Walk (kept) | the_unspoken_law; available: `zin_zol_rising` | 35 | A war against the dead counts as defence wherever it is fought: the Mother's levy comes in full. | mechanic |
| with_the_living | With the Living (kept) | when_the_dead_walk | 35 | A defensive pact with the neighbours who fight the dead, and access for them. | diplomacy |

### N. The Naming of the Rivers

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| petition_the_crown | Petition a Crown (new) | tax_men_turned_back; excl a_people_apart | 35 | Opens *The Naming of the Rivers* (3.3). | diplomacy, unlock |
| the_first_name | The Orran's Name (new) | petition_the_crown | 35 | The first river's name given back at once: every cord +10. | map, identity |
| the_old_tallies | The Old Tallies (kept) | the_first_name | 35 | Each further name's mission halved. (K64's branch hangs here.) | mechanic |
| swear_under_the_oak | Swear Under the Oak (new) | petition_the_crown; available: `zin_einar_returned` | 35 | The Oak Oath sworn: the heir the petition's target; the charter promised (missions halved again). | diplomacy |
| the_charter_of_names | The Charter of Names (new) | the_old_tallies; available: five names given back | 70 | The charter granted: a chartered member with its law intact; every cord +20. | identity, diplomacy |

### K. The Count Beneath the Sea (K64, kept as it is)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| what_the_cords_count | What the Cords Count | the_old_tallies | 70 | `zin_deep_cords_counted`: the Low Country's category opens for the Cursed Lands as a seeker and keeper. | mechanic, unlock |
| the_last_cord_shown | The Last Cord Shown | what_the_cords_count; excl the_last_cord_hidden; available: `a_crack_in_the_veil` | 70 | `zin_deep_show_last_cord`. | event |
| the_last_cord_hidden | The Last Cord Hidden | what_the_cords_count; excl the_last_cord_shown; available: `the_veil_holds` | 70 | `zin_deep_hide_last_cord`: no army can burn what it cannot find. | mechanic |
| words_with_the_stone_counters | Words with the Stone-Counters | the_last_cord_shown; available: Hirolon exists | 70 | `zin_deep_words_stone`; the cairn words with Hirolon both ways. | diplomacy |
| words_with_the_tide_queens | Words with the Tide-Queens | the_last_cord_shown; available: Aenoro exists | 70 | `zin_deep_words_tide`; the tide words with Aenoro both ways. | diplomacy |
| the_moot_of_mothers | The Moot of Mothers | both words; available: the Two Counts done, the Cord not burned | 105 | The restoration (deep past §3.1.8): the other Orran realm a subject or annexed by consent; the gated name; the Peace of the Cords; claims on the Konorar valley. | identity, map |

### B. The Black Roots

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| quiet_earth | The Black Roots (renamed) | — | 35 | Opens *The Black Roots* (3.2); *Tend the Roots*. | mechanic, unlock |
| healers_from_outside | Healers from Outside (kept) | quiet_earth | 35 | Freshon's healers admitted (*Tend the Roots* −50%); the Houses' footholds +1. | diplomacy |
| the_roots_tended | The Roots Tended (new) | healers_from_outside; excl the_roots_turned | 35 | Historical. The spread's monthly rise halved everywhere. | mechanic |
| the_roots_turned | The Roots Turned Outward (new) | a_people_apart; excl the_roots_tended | 35 | Unlocks *Turn the Roots*; the Twelve's temples' opinion −30. | unlock |
| cleansed_downs | Cleansed Downs (new) | the_roots_tended | 70 | A cleansed state resettled; its cord +15. | map |
| the_veil_mended | The Veil Mended (kept) | cleansed_downs \| the_roots_turned | 35 | The veils lifted where the downs are clean (stability), or kept where they are turned (enemy organisation falls in Corduma's states). | mechanic |

### G. The Gullies and the Edge

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| strangers_at_the_edge | The Gully Clans (renamed) | — | 35 | Korrazek's Pass-Chief Durrel at Morluma: opinion +20 both ways. | diplomacy |
| the_guides_price | The Guides' Price (new) | strangers_at_the_edge | 35 | Korrazek's guides paid for: no loss in the gully maze; Korrazek's homage offered (a vassal by event). | map |
| no_road_in | No Road In (kept) | the_guides_price | 35 | The maze closed to tax-farmers and armies: enemies lose their way (attrition, slow movement). | mechanic |
| watchers_at_the_edge | Watchers at the Edge (kept) | strangers_at_the_edge | 35 | A pact with Herez: the gullies and the Pass Guard share warnings. | diplomacy |
| a_scholar_at_the_edge | A Scholar at the Edge (kept) | strangers_at_the_edge | 35 | The Golden Cause's scholar admitted: Aenor becomes a seeker of the keepings (deep past `zin_deep.18`); the tax-farmers' next year skipped. | diplomacy |
| a_crack_in_the_veil | A Crack in the Veil (kept) | a_scholar_at_the_edge | 35 | One outsider's court admitted to the mothers: K64's *The Last Cord Shown* becomes possible; the petition's crown's opinion +15. | diplomacy |

### F. The Names for the Age (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_names_asked | The Names Asked of the New Crown | — | 35 | Granted (*The Charter of Names* at once if not yet won), or refused (a standing rivalry with the crown). | diplomacy |
| the_oldest_feud | The Oldest Feud | the_names_asked; available: refused | 35 | The feud kept by law: no tax-farmer for the age; the crown's opinion −30. | identity |
| the_cords_for_the_age | The Cords for the Age | the_names_asked | 35 | Every cut cord retied; every cord +10. | mechanic |

**Total:** 9 (U) + 5 (N) + 6 (K) + 6 (B) + 6 (G) + 3 (F) = **35** focuses against 36.

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Turn Back the Tax-Farmers* | tax_men_turned_back | the tax-farmers' event | 25 PP | no cord's loss; Aenor's opinion −10 | yearly | historical |
| *Retie a Cord* | retie_the_cords | a cut cord | 100 PP | the house back | 365 d | always |
| *Tend the Roots* | quiet_earth | a soured state | 25 PP | 3.2 | 90 d per state | at spread 60 |
| *Turn the Roots* | the_roots_turned | at war; a soured state beside an enemy | 50 PP | 3.2 | 180 d | free only |
| the deep past's keepers' decisions | K64 | | | | | |

**Missions:** the five rivers' names (3.3); *No Cord Cut* (two years: every cord +10).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| U | 9 | 100% | 0 | 0 | 0 | 0 | 2 | 2 |
| N | 5 | 100% | 0 | 0 | 0 | 0 | 2 | 5 missions |
| K (K64) | 6 | 100% | the Konorar valley | 0 | 0 | the other Orran realm | 1 (restoration) | the deep past's |
| B | 6 | 100% | 0 | cleansed states | 0 | 0 | 0 | 2 |
| G | 6 | 100% | 0 | 0 | 0 | Korrazek | 0 | 0 |
| F | 3 | 100% | 0 | 0 | 0 | 0 | 1 | 0 |

## 13. Layout intent

U at columns 0 to 6, N at 8 to 11 with K under it (rows 4 to 8), B at 13 to 17, G at 19 to 23; F in its own band under U. About 24 columns by 9 rows; the K189 method.

## 14. Cut, merged and kept

Cut: the elders' silence, the watchers' lanterns on the mounds and the keepers' oath (merged into *The Barrow-Keepers*), the hidden valley (terraced fields, charcoal, the inner smithy, enough for ourselves), words with the redbarks, bar the barrows and open the veil, the long night watch. Kept by key: `the_veil`, `the_barrow_keepers`, `tax_men_turned_back`, `the_unspoken_law`, `a_people_apart`, `the_veil_holds`, `when_the_dead_walk`, `with_the_living`, `the_old_tallies`, `quiet_earth`, `healers_from_outside`, `the_veil_mended`, `strangers_at_the_edge`, `no_road_in`, `watchers_at_the_edge`, `a_scholar_at_the_edge`, `a_crack_in_the_veil`, and the K64 branch unchanged. The builder keeps the compiled `regional_cursed_lands_` prefix.

## 15. Achievement hooks

*Every River Named*: win the Charter of Names (hard). *The Moot of Mothers*: make the restoration with the Cord shown and both counts (very hard; the deep past's own deed). *No Cord Cut*: reach 1760 with every cord tied (hard).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

The lead took every recommendation as a lead decision, which goes to the owner for his review; each stays proposed until he answers.

None new. The deep past's choices are the owner's K64 decisions, kept as they are.

## 17. Asset needs

Focus badges paused. Decision icons: Turn Back the Tax-Farmers, Retie a Cord, Tend the Roots, Turn the Roots. Event pictures: The Barrow-Keepers; The Orran's Name; The Black Roots; The Charter of Names (the K64 branch keeps its own).

## 18. Promotion

On the lead's approval the plan becomes `docs/specs/05_focus_trees/regional/corduma.md` and a short mechanic spec; the Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.
