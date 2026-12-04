# Tolvael: the tier B tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane, from the seed `docs/plans/realm_tree_seeds/north_lands.md` (Tolvael) and the realm file `docs/world/realms/north_lands.md`, in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*.

**Rules applied:** owner answers 273 to 275, 284, 286 and 287; answer 15 (Kerhil); K68 (the unsplit log); the approved Lerendor plan (the Sounding Whale's Compact and its pull on the small crowns, the Mast Price, the Writ Years, the Northern Crowns); the Eilaar plan (the Mast Price, Tolvael's woodshed); the Pine Crowns' shared tree (this batch's plan `docs/plans/tier_b/pine_crowns.md`, to come) and its system, the Small Crowns' Moot; the Fifth Age beat F15.

**Base material:** the realm file (Tolvael, Tolhon, Molot, Heodwa, Agniy, Mina, Mine Den, Gil'dul, Moggrum, Eilaar, Silgour, Lerendor); the conflict `north_masts`; the current tree `common/national_focus/zin_regional_tolvael.txt`; the peoples' spec `men.md`.

**MCP baseline:** `node tools/content/checks/focus_substance.mjs --tree zin_regional_tolvael`: 36 focuses in five routes (the pride of Tolvael 25%, timber and tar 0%, the host 0%, between two masters 63%, the shore burns 33%): about 24% by focus count. `hoi4.focus_inspect` and `hoi4.focus_render` are to be taken by the builder before the rewrite.

**Corrections to the current tree.** Timber and tar is buildings and the host is experience; the unsplit log is a spirit, not a power to refuse; the league of the Pine Crowns is absent, and Tolvael's place in the mast trade has no lever.

---

## 1. What the tree is for

**The problem on 1 Thaw 4A 1748.** Tolvael is the first of the Pine Crowns: seat Agtosai in the long vale of Sensai, with Goran's fjord and the iron hill Kerhil, 6 states, about 120,000, free, the most populous and the proudest of the small crowns. When the coast crowns proposed to share the vale out, every envoy's axe broke on a Kerhil pine log, and Brann of the Agtos was crowned seated on it. King Ostmund of the Agtos kings of the vale holds the log.

- Lerendor and Silgour, the coast crowns, would share it out; Lerendor's Compact courts every small crown.
- Eilaar is its rival in masts; when Eilaar withholds them, Lorvik buys Tolvael's, and the snow country calls it the strait's woodshed.
- History: in the Fifth Age it leads the small crowns in the Northern Crowns, refusing Lorvik's writs.

**The first real choice:** lead the Pine Crowns as a league (by consent) or as a crown (one king of the hills).

## 2. Lore basis

| Element | Status |
| --- | --- |
| The unsplit Kerhil log; Brann of the Agtos crowned on it | owner (K68; answer 15 for Kerhil) |
| Tolvael the first of the small crowns; timber and tar | chapter canon |
| The strait's woodshed; the Pine Crowns as a league or crown; the Small Crowns' Moot | **proposed** |

## 3. Tolvael's own mechanics

### 3.1 The Unsplit Log (unique, proposed)

- **A demand for land** (a state, a writ, a share, a marriage that carries land) from any crown can be refused by *The Log Refuses* (decision, free) at no cost in face: no opinion loss with third crowns, and Tolvael's standing among the small crowns (`zin_tolvael_standing`, 0 to 100) rises by 10.
- **Five refusals** make the demand's maker lose standing with every small crown; the log's legend grows (the mission *No Axe Split It*).

### 3.2 Tar and Timber (unique, proposed)

Tolvael's masts and tar are the island's swing supply. Each spring, after Eilaar's mast price is fixed (the Eilaar plan's 3.4), Tolvael chooses: sell to Lorvik (income, Lorvik's opinion +, Eilaar's −; the woodshed), hold with Eilaar (both withhold: the price doubles; Lorvik's opinion −), or sell to the small crowns' league only.

### 3.3 The Small Crowns' Moot (Tolvael's lead of the shared system, proposed)

The Pine Crowns' shared system (the Pine Crowns' tree): when a coast crown presses one of them, the others may answer together. Tolvael may call the Moot (decision *Call the Small Crowns*): every small crown with standing toward Tolvael of 40 or more is asked to answer a coast crown's pressure together (a defensive pact for the quarrel's span).

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 The Unsplit Log (block U) | Refuse every demand | — | Standing among the small crowns; the log's legend |
| R2 The Pine Crowns (block P) | Lead the small crowns | A league by consent, or a crown | The Pine League, or the Pine Crowns as one crown |
| R3 The Strait's Woodshed (block W) | The swing mast supply | Sell to Lorvik, hold with Eilaar, or the league only | The mast trade's lever |
| R4 The Vale and the Fjord (block V) | Sensai, Goran's fjord, Kerhil, Gil'dul | — | Kerhil's iron; Goran's fjord; Gil'dul by marriage |
| R5 Against the Writs (block F, Fifth Age) | The Northern Crowns | — | The small crowns' refusal of Lorvik's writs |

## 5. Every way Tolvael grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| A league | Tolhon, Molot, Heodwa, Agniy, Mina and Mine Den (a faction) | *The Pine League* |
| A crown | the same, as vassals and then annexed by their consent | *One King of the Hills* |
| Marriage | Gil'dul's isle (the leading lights) | *The Lights of Gil'dul* |
| Developed land | Kerhil's iron hill and Goran's fjord (resources and a naval base the league may use) | block V |
| Formable | the Pine Crowns (Tolvael at the head of the small crowns, as one crown) | *The Pine Crowns* |

## 6. Conflicts short of war

`north_masts` (the mast price, the woodshed); refused demands from Lerendor and Silgour; Lorvik's Compact courting the small crowns; Moggrum's trolls when the Vulsel is felled for masts Tolvael would not sell.

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| Lerendor's plan | the Compact's pull on the small crowns (*Envoys to the Small Crowns*); the Mast Price; the Writ Years and the Northern Crowns |
| Eilaar's plan | the Mast Price each spring; *Tolvael's Woodshed* |
| The Pine Crowns' shared tree | the Small Crowns' Moot; each crown's branch |
| Peoples: men, Courts and Fealty | `zin_pp_men_homage_open` (the small crowns' homage to Tolvael in the crown route); `zin_pp_men_add_fealty` (the vale's lords). **Request to the peoples' lane:** the Small Crowns' Moot should read the men's *Swear Homage* as the small crowns' answer together, not as homage to a coast crown. |

### Flags other systems read

The old tree set these flags, and other systems read them; the build keeps each, set by the focus named.

| Flag | Set by | Read by |
| --- | --- | --- |
| `zin_tolvael_free_crowns` | `the_pine_league` | the shared North tree's triggers and the contract additions |

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **Against the Writs** (F15): Tolvael leads the small crowns in refusing Lorvik's writs in the Northern Crowns; the Sceptre War's small front.
- **The Pine Crowns** as a league or a crown to 1800.
- **Instead:** a Tolvael split by a coast crown's writ (the log split at last) is a writ land of Lorvik's, and its kings keep the log in exile.

## 9. AI

- **Historical:** the log refuses every demand; masts sold to Lorvik in Eilaar's embargo years (the woodshed); the Pine League by consent; against the writs in the Fifth Age.
- **Never under HISTORICAL:** one king of the hills.
- **Factors:** standing; the mast price; Lerendor's Compact's invitations; the small crowns' opinion.
- **Scenarios:** S1 historical start; S2 Eilaar's embargo (the woodshed); S3 a coast crown's demand; S4 Fifth Age, the writs.

## 10. The tree, focus by focus

### U. The Unsplit Log

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_pride_of_tolvael | The Unsplit Log (renamed) | — | 35 | Opens *The Log Refuses* (3.1) and Tolvael's standing. | mechanic, unlock |
| the_axes_broke | The Axes Broke | the_pride_of_tolvael | 35 | Each refusal's standing gain +5 more; a demand refused by the log costs its maker 10 opinion with every small crown. | mechanic |
| crowned_on_the_log | Crowned on the Log | the_pride_of_tolvael | 35 | The Agtos kings' crowning on the log: at each succession the new king's legitimacy (stability) and the vale's fealty +10. | identity |
| no_axe_split_it | No Axe Split It | the_axes_broke; available: five demands refused | 70 | Identity *No Axe Split It*: no crown may take a Tolvael state by peace without war. | identity |

### P. The Pine Crowns

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| first_of_the_small_crowns | First of the Small Crowns | the_pride_of_tolvael | 35 | Opens *Call the Small Crowns* (3.3). | unlock |
| envoys_to_the_pine | Envoys to the Pine | first_of_the_small_crowns | 35 | Envoys to Tolhon, Molot, Heodwa, Agniy, Mina and Mine Den: opinion +20 each; the Compact's invitations to them answered by Tolvael's word (their lean to Lorvik −). | diplomacy |
| the_pine_league | The Pine League | envoys_to_the_pine; excl one_king_of_the_hills | 70 | A league of the small crowns (a faction led by Tolvael); a coast crown's pressure on one is a quarrel with all. | diplomacy |
| one_king_of_the_hills | One King of the Hills | envoys_to_the_pine; excl the_pine_league | 70 | The small crowns offered homage under Tolvael's king (vassals by event); claims on the refusers. | map |
| the_pine_crowns | The Pine Crowns | the_pine_league \| one_king_of_the_hills; available: four small crowns members or vassals | 105 | Unlocks the formable *The Pine Crowns*. | identity, unlock |

### W. The Strait's Woodshed

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| timber_and_tar | Tar and Timber | — | 35 | Opens *Tar and Timber* (3.2) each spring. | mechanic |
| the_woodshed | The Strait's Woodshed | timber_and_tar; excl hold_with_eilaar | 35 | Historical. Masts sold to Lorvik in Eilaar's embargo years: income doubled; Eilaar's opinion −20. | diplomacy |
| hold_with_eilaar | Hold with Eilaar | timber_and_tar; excl the_woodshed | 35 | A mast pact with Eilaar: both withhold; the price doubles; Lorvik's opinion −20 and its fellers sent to the Vulsel (Moggrum's raids). | diplomacy |
| the_leagues_masts | The League's Masts | the_woodshed \| hold_with_eilaar | 35 | The league's members buy Tolvael's masts first (their naval production +; Tolvael's standing +). | diplomacy |

### V. The Vale and the Fjord

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| kerhils_iron | Kerhil's Iron | timber_and_tar | 35 | The iron hill worked: a resource (steel) in Kerhil's state; the league's members buy it first. | mechanic |
| goran_fjord | Goran's Fjord | kerhils_iron | 35 | Goran's fjord as the league's harbour (a naval base the league's members may use by access). | diplomacy |
| the_lights_of_gildul | The Lights of Gil'dul | goran_fjord | 35 | A marriage with Gil'dul's light-keepers: Gil'dul a vassal by marriage (its leading lights kept for the league's ships). | map |

### F. Against the Writs (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| against_the_writs | Against the Writs | — | 35 | The small crowns' refusal of Lorvik's writs (F15): every Pine League member's refusal answered by Tolvael's log (a defensive pact against Lerendor for the Sceptre War's span). | diplomacy |
| the_small_front | The Small Front | against_the_writs; available: 4A 1772 | 35 | The Sceptre War's small front: a border war at a pressed small crown's border. | map |
| the_log_for_the_age | The Log for the Age | against_the_writs | 35 | The log kept to 1800: standing +20; the Pine Crowns' formable easier. | identity |

**Total:** 4 (U) + 5 (P) + 4 (W) + 3 (V) + 3 (F) = **19** focuses against 36. Tolvael's lore is one pride and one lever; most of the small crowns' content is in the Pine Crowns' shared tree, which Tolvael leads. The plan proposes 19 (answer 273).

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *The Log Refuses* | the_pride_of_tolvael | a demand for land | none | 3.1 | — | always |
| *Call the Small Crowns* | first_of_the_small_crowns | a coast crown presses a small crown | 25 PP | 3.3 | 180 d | always |

**Missions:** *No Axe Split It* (five demands refused).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| U | 4 | 100% | 0 | 0 | 0 | 0 | 2 | 1 + 1 mission |
| P | 5 | 100% | refusers | 0 | 0 | the small crowns | 1 formable | 1 |
| W | 4 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| V | 3 | 100% | 0 | 0 | 0 | Gil'dul | 0 | 0 |
| F | 3 | 100% | 0 | 0 | a border war | 0 | 1 | 0 |

## 13. Layout intent

U at columns 0 to 3, P at 5 to 9, W at 11 to 14, V at 16 to 17; F in its own band under U and P. About 18 columns by 7 rows; the K189 method.

## 14. Cut, merged and kept

Cut: timber and tar's buildings (one focus kept as the mechanic), the host's experience, between two masters' generic diplomacy, the shore burns' defence steps. Kept by key: `the_pride_of_tolvael`, `timber_and_tar`.

## 15. Achievement hooks

*No Axe Split It*: refuse five demands for land (hard). *Seven Crowns of Pine*: form the Pine Crowns as one crown (very hard).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

None new.

## 17. Asset needs

Focus badges paused. Decision icons: The Log Refuses, Call the Small Crowns. Event pictures: The Unsplit Log; The Mast Price at Agtosai; The Pine League.

## 18. Promotion

On the lead's approval the plan becomes Tolvael's section of `docs/specs/05_focus_trees/regional/north_lands.md` and a short mechanic spec; the Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.
