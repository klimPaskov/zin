# The Gala Elves: the focus-tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (built after the Magical Forest; the Choosing panel goes to a UI lane later); its lore stays proposed. Written 28 November 2026 by the lore lane, written to the brief `docs/plans/major_rework/brief.md` with Aenor's plan as the pattern and the Mirolon, Coldor, Noris and Magical Forest plans as the next examples. It is plan-only: no gameplay file, spec or tree was edited. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*. Before `zin_einar_named` the stranger has no name in any focus or text ("a stranger from the islands"); no text names Afrit before `zin_afrit_revealed`; the relationship between the Gala and the Sunhot stays open, and no text says who the ancient lords are.

**Rules applied:** owner answers 273 to 275, 281 and 282, 284, 286 and 287, as in Aenor's plan; answers 103, 110, 168, 172 and 247 (the Gala's look: natural and unmade, near twice a man's height, Lerion white-haired with bright yellow eyes in gold and white); answer 15 and K76 to K78 (no name may echo another work: the old ids `zin_lorien` and `what_lorien_remembers` are renamed, section 3); K68 (the First Rain and the white hind); K119 (Lerion's roots). Gala owns CP 08 (the stranger at Gala) and CP 23 (Lerion's ride) and is never in a declared regional war.

**Base material:** the realm file `docs/world/realms/lands_of_the_sun.md` §1 (Gala) and §2 to §4 (the Noon Council's sanctuaries, Tei and Ofos, Sunny, Goodin, Yailanga); the conflict map `docs/world/conflicts.md` §13 (`lands_of_the_sun_council_spies`, `lands_of_the_sun_help_north`, `lands_of_the_sun_gala_choosing`, `lands_of_the_sun_empty_hall`, `lands_of_the_sun_lamp_preachers`, `lands_of_the_sun_shallows`, `lands_of_the_sun_drought_shares`); the mechanic `docs/specs/04_mechanics/lands_of_the_sun.md` (Lerion's counsel, the Noon Council and concord, the Mirror and clarity, Lerion, the old lords, the agents); the current spec `docs/specs/05_focus_trees/major/gala.md`; the layout pass `docs/plans/focus_layout/gala_k189.md`; the Fifth Age proposal F06 (the Gala Choosing, polished in batch 2) and F19; the elves' people system `docs/specs/04_mechanics/peoples/elves.md`.

**MCP baseline (read-only, taken this session):** `hoi4.focus_inspect` on `common/national_focus/zin_gala.txt` (revision `82c3da8a…`): 82 focuses, 25 columns by 11 rows, layout verdict pass, score 100; 3 connector crossings and 3 connectors through plaques' lines, which the rebuild removes. `node tools/content/checks/focus_substance.mjs --tree zin_gala`, strict substance by route: What Lerion Remembers 44%, the Mirror 60%, the King's Ships 0%, the Sun Realms 28%, Strangers at the Quays 29%, the Sunward Guard 0%, the Long Estrangement 33%, the King Has Fallen 17%: about 29% by focus count (the lead's ranking gave 55%). It has no claims, cores, war goals or subjects, and no identity change.

---

## 1. What the tree is for

### The player's problem on 1 Thaw 4A 1748

Gala is the court of Lerion, High Lord of the Gala elves, at Sodoli above the Mirror of First Rain: 8 states on the Godrela peninsula under roster v2, about 120,000 people, of them a few thousand Gala high lords and their children, with Sunhot of Godrela in its service by choice. It is a tier A major with almost no levy.

- **It will not make war.** The Refusal binds it; Gala's only war is Lerion's ride against Zol's servant, which the Zol spec's event starts.
- **Its king is its power.** Lerion's counsel is a reserve the court spends; the Mirror shows true traces and uncertain futures; Lerion's word carries among the Sunhot, the islands and the elves.
- **Its court will have to choose without him.** Under Lerion the three offices of his house keep the court: Aileya, Keeper of the Mirror; Seonien, Master of the Sea-Road; Veaniel, Warden of the Wards. When he dies, each will gather the court to her or his road: stay, sail on, or close the wards.
- **Its neighbours.** The Noon Council, which Gala protects and does not rule; Sunny's gardens at Godrela's neck, the court's one road by land; Soyano across the water, which builds its white hulls; Tei, the last harbour of the land.
- **The watchers.** After Lerion names the stranger, the Hidden Council's agents come in as pilgrims to learn where he went.
- **History.** In 4A 1752 (CP 08) a stranger comes ashore in a Tamoyyan canoe; Lerion names him, shows him at the Mirror who he is, and gives him a ship, armour, a sword and a crew. In 4A 1757 (CP 23) Lerion rides north with ancient lords and spirits and dies against Kusven. In 4A 1761 the Gala choose.

### The big choices

1. **How the court spends Lerion's counsel:** visions, crises ended, gifts to the stranger's company, or kept for the Remembrance (section 5.1).
2. **How the Mirror is read:** visions said too plainly (strong, binding) or kept veiled.
3. **Whom the court favours while the king lives:** each of the three offices gathers standing from the court's deeds, which decides the Choosing (section 5.2).
4. **Who sails with the stranger:** the Crew for the Heir: each high lord who sails is lost to the court and wins Gala a voice at the heir's court later.
5. **When the old lords ride:** the Late Banner marches only when an ally asks or the dead rise.
6. **The Gala Choosing (4A 1761):** stay (the Hall of the Hind), sail on (the Last Sailing) or close the wards (the Closed Wards), and the Fifth Age that follows.

## 2. Lore basis

| Element | Status |
| --- | --- |
| Lerion, High Lord of the Gala elves, led them in the Grand Alliance and fought at Dardan; he remembers the ages since; he still cares for all Aoaz | established |
| Edran's folly estranged the elves from Aenor; the elven kingdoms refused to fight Elzon's war | established |
| Lerion receives a stranger from the Islands of the South, speaks with him for weeks, names him Einar, son of Ein, warns him with a vision, sends him to Horos, and gives him a ship, armour, a sword and a crew of western friends, islanders and Gala elves | established |
| Afrit's agents work even in the Lands of the Sun | established |
| Lerion returns with ancient lords and spirits against Zol, challenges him and dies; his soul returns to Lao | established (CP 23; Kusven the servant, canon policy) |
| Lerion died once against Zol and was sent back from Lao with a body; the Gala sailed from Lao; most have died, faded or sailed further | established (K119; Lerion; Lao) |
| The Gala are the most powerful elves; their look | established (24 October 2026; answers 103, 110, 168, 172, 247) |
| The Mirror of First Rain; prophecy that frightens people into the deeds it predicts; the white hind | proposed in the vault; K68 |
| The three offices (Aileya, Seonien, Veaniel), Sodoli, the Godrela peninsula of 8 states, Soyano's yards, Tei | proposed (realm file, roster v2) |
| The Gala Choosing and its three roads | proposed (F06, batch 2) |
| Lerion's Counsel as a reserve, the Remembrance, the Late Banner, the Crew for the Heir, every focus, decision and number below | **proposed** |

## 3. Rules for the whole tree

- **Strict substance**, as in Aenor's plan §3.
- **No war goal, no claim.** Gala's war is Lerion's ride (the Zol spec's event) and its own defence; the Late Banner joins allies' defensive wars when the dead rise.
- **The secret.** As above; focus names never contain the stranger's name.
- **Names.** The character id `zin_lorien` becomes `zin_lerion`, and the route key `what_lorien_remembers` becomes `what_lerion_remembers`, with every reference in the Lands of the Sun mechanic and the journey spec (the retired-name rule of answer 15 and K76 to K78). The tree's texts already say Lerion.
- **Gala holds 8 states** under roster v2 (the spec says one); the tree's state effects target the Godrela states by place.

## 4. The meters and how each drives play

| Meter | Drives |
| --- | --- |
| **Lerion's counsel** (`zin_gala_counsel`, exists, start 50) | The asks of the Noon Council and the Sun Guard; the gifts to the stranger's company; at Lerion's death, the Remembrance (section 5.1). |
| **Clarity** (`zin_mirror_clarity`, exists, start 60) | How often the Mirror can be asked; the visions' cost. |
| **The three standings** (new, section 5.2: `zin_gala_standing_stay`, `_sail`, `_close`) | The Gala Choosing. |
| **Concord** (`zin_sun_concord`, exists) | The Shadowless Noon; the Noon Council's crises. |
| **The old lords** (`zin_gala_old_lords`, exists) | The strength of Lerion's ride. |
| **Footholds** (Afrit spec, capped at 2 in elven realms) | The agents at the quays. |

## 5. Gala's own mechanics

### 5.1 Lerion's Counsel and the Remembrance (proposed)

**Premise:** from 1748 until CP 23, Lerion's counsel is a reserve the court spends; each spending does a real thing; what is unspent at his death becomes the Gala's Remembrance (realm file).

- The counsel meter stays as the mechanic has it. The tree adds three **spendings** (section 15.1):
  - *A Vision Asked For* (counsel −15): a Mirror vision without the clarity cost;
  - *End a Noon Crisis* (counsel −20): a Noon Council crisis or quarrel ended by Lerion's word (concord +10);
  - *A Gift for the Company* (counsel −25, from CP 08): a gift to the stranger's company (a general's trait for one of his commanders, or a white ship).
- **The Remembrance.** At `zin_lerion_dead` the counsel left becomes the dynamic modifier *The Remembrance* for the rest of the game: research speed and the wards' strength scale with the counsel at his death (at 100: research +10% and the Godrela states' defence +15%; at 0: nothing). The court can no longer gain counsel; it lives on what he left.

The design makes a real trade: a court that spends Lerion's word on the world keeps less of him after his death.

### 5.2 The Gala Choosing (Gala's unique mechanic; scripted GUI, proposed)

**Premise:** after Lerion's death the Gala must choose to stay, sail on, or close their wards (F06).

**The standings** (0 to 100 each; they move from 1748, and the display shows them from 1757):

| Counsel | Holder | Gains from |
| --- | --- | --- |
| **Stay** (`zin_gala_standing_stay`) | Aileya, Keeper of the Mirror | embassies received and sent, Lerion's audiences, Wanderers, warnings heeded, the stranger's company gifted |
| **Sail on** (`zin_gala_standing_sail`) | Seonien, Master of the Sea-Road | white hulls laid at Soyano, ships made ready at Tei, the sea-road charted, high lords who sailed with the stranger and came back |
| **Close the wards** (`zin_gala_standing_close`) | Veaniel, Warden of the Wards | wards raised on Godrela, agents hunted at the quays, the Refusal held against a crown that asked for armies |

**The Choosing.** In 4A 1761 (or four years after Lerion's death, whichever comes later) the counsel with the highest standing carries, by the event *The Gala Choosing*. If the two highest are within 10 points, the player chooses between them at a cost of 50 political power and the loser's standing as a lasting grievance (the losing office leaves the court). Under HISTORICAL Aileya's counsel carries.

**The display:** a scripted GUI from 1757 (Lerion's ride) to the Choosing: three panels for the counsels, each with its holder's portrait, its standing, and the deeds that moved it this year; a concept picture of the whole panel first (`hoi4-scripted-gui`), with all art generated and no code art.

**Engine evidence:** scripted GUI with variable-driven bars and text [docs, `hoi4-scripted-gui`]; country events; `release` and `set_cosmetic_tag` for the roads [docs].

### 5.3 The Late Banner (proposed)

**Premise:** the hind's host marches only when an ally asks or the dead rise, arrives late and decides (realm file).

- The decision *Raise the Late Banner* (section 15.3) is open only when an ally at war with Zol's dead or a dark power asks (event), or when the dead hold a state of an elven or Sunhot realm. It raises the old lords' host (the mechanic's `zin_gala_old_lords` scales it) and joins that defensive war.
- On the historical course the Late Banner is Lerion's ride (CP 23): the Zol spec's event starts it, and the banner's focus makes it stronger.

## 6. Route families

### R1. Lerion's Court (block L)

**Premise:** the oldest court in Aoaz. **Exclusive choices:** the King's Patience or the King's Warning. **Payoff:** the three offices at court; the counsel's spendings; the records of the First Men opened to friends.

### R2. The Mirror of First Rain (block M)

**Premise:** a spring that shows true traces. **Exclusive choices:** said too plainly or kept veiled. **Payoff:** visions and warnings; a binding mission with a strong reward, or a safe vision.

### R3. The White Ships (block S)

**Premise:** the ships Lerion gives were always built in Soyano's yards beside the Mother-Keel. **Payoff:** a hull contract with Soyano, a MIO, the sea-road charted, ships made ready at Tei (the sailing road's standing).

### R4. Among the Sun Realms (block N)

**Premise:** honoured guest at the Noon Council. **Payoff:** quarrels judged, the Sun Guard's guarantee, the Shadowless Noon, the preachers turned away, help sent north, Sunny's road.

### R5. The Quays and the Wards (blocks H, G)

**Premise:** the agents at the Sunhot Gate and Godrela's wards. **Payoff:** agents hunted (closing standing), the wards raised, the Mirror's courtyard guarded, the Late Banner.

### R6. The Long Estrangement (block E)

**Premise:** men have not been trusted since Edran. **Payoff:** the Refusal held against crowns that ask for armies; Wanderers; the first letter to Parim since Dardan.

### R7. The Stranger at Gala (block T)

**Premise:** CP 08. **Payoff:** the naming at the Mirror; the ship, the armour, the sword; the Crew for the Heir; the agents who follow.

### R8. The Old Lords Ride (block O)

**Premise:** CP 23. **Payoff:** the ancient lords called; the Late Banner; Lerion's last stand against Kusven.

### R9. After the High Lord (block A) and the Fifth Age tree (`gala_fifth`)

The regency of the three offices, the Remembrance, the Choosing and its three Fifth Ages (section 10).

## 7. Every way Gala grows

Gala holds no claim on any elven realm's land and wants none of the Sunhot's. It grows by trust, by wards and by the Choosing.

| Way | Where | Focus or decision |
| --- | --- | --- |
| Protected realms by asking | a Sunhot sanctuary that asks to come under Gala's wards (the stay road) | *The Hall of the Hind* (Fifth Age), *Take a Sanctuary Under the Wards* |
| A hull contract | Soyano (its yards build for Gala; no subject) | *The Mother-Keel* |
| A harbour treaty | Tei (ships made ready there) | *Tei, the Last Harbour* |
| A road treaty | Sunny's gardens (passage and wards at Godrela's neck) | *Sunny's Gardens* |
| The realm's end by choice | Godrela's states passed by the Noon Council's judgement to a Sunhot regency, the Hindless Hall (the sailing road) | *The Last Sailing* (Fifth Age) |
| Defensive war | the Late Banner beside an ally against Zol's dead | *The Late Banner* |
| Identity changes | the King's Patience or Warning; the Hall of the Hind; the Closed Wards; the Last Sailing | sections 13 and 14 |
| An embassy | the first elven envoy in Parim since Edran (the stay road) | *The Embassy to Parim* |

## 8. Conflicts short of war (answer 284)

- **The agents:** water before questions or a search; spies at the garden wall and the harbour (`lands_of_the_sun_council_spies`).
- **The Refusal held** against every crown that asks for elven armies.
- **The preachers** of the Houses of the First Light at the Sunhot Gate (`lands_of_the_sun_lamp_preachers`).
- **The Noon Council's quarrels:** the Quarrel of the Shallows; the Shares called in a dry year (`lands_of_the_sun_shallows`, `lands_of_the_sun_drought_shares`).
- **Help sent north:** healers and ships, never an army (`lands_of_the_sun_help_north`).
- **The Choosing,** fought with visions, sea-charts and wards, never with blood (`lands_of_the_sun_gala_choosing`).
- **The empty hall:** if the Gala sail, Goodin's guest-guard and Yailanga's riders want Godrela (`lands_of_the_sun_empty_hall`).

## 9. Hooks into existing mechanics

| Mechanic | The tree drives it by |
| --- | --- |
| The Lands of the Sun (`lands_of_the_sun.md`) | counsel, concord, clarity, the old lords, the asks, the Mirror, the warnings and the agents as today; the spendings, the Remembrance, the standings and the Choosing are new; the renames of section 3 |
| The stranger's journey (`einar_journey.md`) | stage 5 at Gala; the naming (`zin_einar.52`); the gifts; the Crew for the Heir chooses which high lords sail |
| The Zol spec | Lerion's ride and death (CP 23); the Late Banner's later marches against the dead |
| The elves spec | the Refusal, the Wanderers, the elven goodwill |
| The Afrit spec | footholds; the agents after CP 08; the reveal |
| World activity | the rivalries of §8; CP 08, CP 23; F06 and CP 33 (the Gala Choosing) |

### Flags other systems read

The old tree set these flags, and other systems read them; the build keeps each, set by the focus named, except where the cell says no focus.

| Flag | Set by | Read by |
| --- | --- | --- |
| `zin_gala_audiences` | `what_lerion_remembers` (What Lerion Remembers; the old `kings_audiences` is merged into the root, which opens *Lerion's Audience*) | the Lands of the Sun decisions (*Lerion's Audience* is offered on it) and the mechanic |
| `zin_gala_mirror_open` | `mirror_of_first_rain` (The Mirror of First Rain) | the Lands of the Sun decisions (*Look Into the Mirror*) and the mechanic |
| `zin_gala_true_traces` | `true_traces` (True Traces) | the Lands of the Sun scripted effects (a vision costs 15 clarity, not 25) |
| `zin_gala_cautious_seers` | `kept_veiled` (Kept Veiled; merges the old `uncertain_futures`, the cautious seers) | the Lands of the Sun scripted effects (the fear of prophecy's chance halved) |
| `zin_gala_share_sight` | `share_the_sight` (Share the Sight) | the Lands of the Sun decisions (warnings 25 PP cheaper) |
| `zin_gala_kings_warning` | `kings_warning` (The King's Warning) | the Lands of the Sun decisions (*Send Word of the Vision* at half price) |
| `zin_gala_mediator` | `judge_the_shallows` (The Quarrel of the Shallows; the old `mediator_of_south`) | the Lands of the Sun decisions (*Speak for a Sunhot Quarrel*) |
| `zin_gala_courtyard_guarded` | `courtyard_guarded` (The Courtyard Guarded; the old `guard_courtyard`) | the Lands of the Sun scripted effects (the Mirror stilled only after 30 days of foreign control) |
| `zin_gala_ready_to_ride` | `call_the_spirits` (Call the Spirits; merges the ride's preparations, the old `for_all_the_living`) | the Lands of the Sun scripted effects (the ride starts with old lords +1 first) |
| `zin_gala_word_kept` | `water_before_questions` (Water Before Questions; the old `no_word_leaves`, merged with the harbour wardens); the old focus also took one foothold off, which the plan's reward line does not carry, so the flag is set without it | the Afrit scripted effects and the Afrit hidden council spec (`zin_afrit.31`, the word of the stranger's leaving, is delayed while any Gala realm keeps the word) |
| `zin_gala_friends_not_allies` | `refusal_holds` (The Refusal Holds; the old `friends_not_allies`, answered by sending Wanderers instead of armies) | the elves scripted effects and the elves, Wall and dragons mechanic (the Healers and Loremasters mission needs this flag and `zin_gala_healers`) |
| `zin_gala_healers` | `wanderers_of_gala` (Wanderers of Gala; the old `healers_of_gala`) | the elves decisions and the elves, Wall and dragons mechanic (the Healers and Loremasters mission) |
| `zin_gala_great_ship` | `the_sea_road_west` (The Sea-Road West; the plan's ship Lerion gives is prepared there, replacing the old `ship_beyond_compare`) | the stranger's journey triggers (the voyage north takes 120 days instead of 150, and 76 instead of 95 days to Yeldenne) |
| `zin_gala_gift_armour` | `the_ship_and_the_sword` (The Ship and the Sword; merges the gift focuses, the old `armour_and_sword`) | the stranger's journey events (Lerion's gift regard +5) |
| `zin_gala_crew_chosen` | `crew_for_the_heir` (The Crew for the Heir; the old `crew_of_many_peoples`); the plan's *Choose the Crew* decision picks which high lords sail, and the build sets the flag when the crew is gathered there | the stranger's journey events and the contract additions (regard +5; the voyage north takes 120 days; the crew drawn from many peoples) |
| `zin_gala_word_from_the_north` | no focus (dropped) | the stranger's journey event `zin_einar.163` (Word From the North), which fires only while the flag is unset; no focus of the plan answers Glo's word, so the old focus that set the flag, `bearer_of_glo`, is cut and the event runs on its own trigger; the builder removes the dead check, and the focus's other effects (counsel +5 and `zin_gala.12`) are not carried by any focus in the plan |

## 10. The Fifth Age continuation (proposed; the owner approves it in batches, answer 275)

**How it loads:** *The Gala Choosing* ends the Fourth Age tree, and its event loads `gala_fifth` (`load_focus_tree`, `keep_completed = no`; history carried by flags). The age turn's hidden event does it if the Choosing has not come by 1760.3.1 plus four years. Outcome blocks are `allow_branch`-gated by the road chosen. Under HISTORICAL no Fifth Age checkpoint is forced until the owner approves it (CP 33 is the Choosing).

- **I. The Stay (Aileya; historical):** the high lords of Lerion's house stay in Aoaz for this age, fewer and behind their wards:
  - the embassy to the new king's court, the first elven envoy in Parim since Edran;
  - the Stayed Houses of other lands (Nerivaellora first) follow or refuse the Gala's answer;
  - the Hall of the Hind: the Gala as the warders of the Lands of the Sun; a sanctuary that asks may come under Gala's wards;
  - the Long Dry of 4A 1783 to 1786 (the Shares of 1A 840 called) and the Gala's counsel in it;
  - in the 1790s the Mirror shows the Second Gathering (F19), and the Gala warn the crowns as Lerion warned the stranger;
  - at the Rebinding of 1799 an elf sits among the crowns for the first time since Dardan.
- **II. The Sailing (Seonien):** the Gala make the ships ready at Tei and sail on; Godrela becomes the Hindless Hall, a Sunhot regency by the Noon Council's judgement, waiting for a return nobody expects; Goodin's guest-guard and Yailanga's riders contest the empty land; the realm itself ends with the last ship.
- **III. The Closed Wards (Veaniel):** Godrela behind its wards; no diplomacy, no trade, no road in; the wards tested by the Lunts, Yailanga's riders and, in F19, the dead.

## 11. Hooks into the peoples' systems

Gala's people is elves: **the Song of the Woods** (`elves.md`). Gala sings little: its realm is a hall and a peninsula, not a forest. The tree hooks:

| Hook (elves.md) | Used by |
| --- | --- |
| `zin_pp_elves_wanderer_open` | *Wanderers of Gala* (the Long Estrangement); Wanderers raise the Stay standing |
| `zin_pp_elves_add_memory` | *Lerion's Audiences* with elven realms (+5 each) |
| `zin_pp_elves_join_open` | not used: the Gala join no house; the Stayed Houses follow their answer instead (Fifth Age) |
| The Sunhot's Noon Council (the Sunhot people's system) | *Among the Sun Realms* uses the Council's judgements and the Noon Peace as the mechanic has them |

**Request to the peoples' lane:** the Stayed Houses of other lands (Nerivaellora and the like) should carry a flag in the elves' system that reads the Gala's answer (stay, sail, close), so their own trees and events can follow or refuse it.

## 12. AI

**Route weights by campaign state** (in words; the auditor sets the numbers):

- **Historical (`zin_rule_historical_path` = HISTORICAL):**
  - Takes, in rough order: Lerion's Court and the three offices, the Mirror, the Sun Realms, the White Ships, the Quays, the Long Estrangement, *The King's Patience*, *Kept Veiled*, Sunny's road, Tei's treaty, help sent north (healers and ships), the stranger's block from CP 08 (the naming, the gifts, the Crew with Gala elves but none of the three offices), the agents hunted after CP 08, the old lords and the Late Banner for CP 23, the regency, the Remembrance, and the Choosing with Aileya's counsel carrying.
  - Never takes: *Said Too Plainly*, *A Gift for the Company* beyond the canonical gifts, or a Crew with one of the three offices in it.
- **The counsel:** spent on visions when clarity is below 30 and a danger flag is true; on Noon crises when concord is below 30; kept otherwise.
- **The standings:** the AI raises the counsel it favours: Aileya under HISTORICAL; under the free course the one with the most standing in 1757.
- **Fifth Age:** the stay road's embassy and warnings; on the sailing road the Hall's states by the Council's judgement; on the closed road no diplomacy.

**Named scenarios for `hoi4_ai_probability_auditor`** (`hoi4.probability_inspect` baseline; `analysis: "compare"` after the build):

| Scenario | State | Expected |
| --- | --- | --- |
| S1 historical start | 1748.3.1, HISTORICAL | the court, the Mirror and the Sun Realms first; no war goal |
| S2 the stranger | `zin_einar_stage` ≥ 5 | the naming and the gifts within the stage's window |
| S3 low clarity, a danger | clarity 20, the north sight true | *A Vision Asked For* |
| S4 the agents | after CP 08, footholds 2 | the agents hunted |
| S5 Lerion's ride | CP 23's trigger | the Late Banner and the ride |
| S6 the Choosing, hist | 4A 1761 | Aileya's counsel |
| S7 the Choosing, free | sail standing 70, stay 55 | Seonien's counsel |
| S8 Fifth Age, stay | the stay road, F19 begun | the warnings to the crowns |

## 13. The Fourth Age tree, focus by focus

Columns as in Aenor's plan §13. (new) marks a new key.

### L. Lerion's Court

| Key | Name | Prereq / excl | Days | Real reward (substance first; side last) | Cat |
| --- | --- | --- | ---: | --- | --- |
| what_lerion_remembers | What Lerion Remembers (renamed key) | — | 35 | Opens *Lerion's Audience* (exists) and the counsel's spendings (section 5.1). | unlock, mechanic |
| the_three_offices | The Three Offices (new) | what_lerion_remembers | 35 | Recruits Aileya, Seonien and Veaniel as advisors and starts the three standings (section 5.2). | identity, mechanic |
| kings_patience | The King's Patience | the_three_offices; excl kings_warning | 70 | The court's temper: counsel +0.1 a month more and the asks 25% cheaper; the Stay standing +10. | identity |
| kings_warning | The King's Warning | the_three_offices; excl kings_patience | 70 | The court's temper: *Send Word of the Vision* half price; the fear of prophecy's chance +5%; the Close standing +10. | identity |
| records_of_the_first_men | The Records of the First Men | what_lerion_remembers | 35 | Unlocks *Open the Records* (a scholarly friend gets a research gain and the Stay standing +3). | unlock, diplomacy |
| the_white_hind | The White Hind (new) | records_of_the_first_men | 35 | The court's law of the hind (no Gala hunts a deer): event chain *The First Rain* (2 events); the Hall of the Hind's identity is prepared for the stay road. | event, identity |
| the_gift_of_counsel | The Gift of Counsel (new) | kings_patience \| kings_warning | 35 | Unlocks *End a Noon Crisis* and, from CP 08, *A Gift for the Company*. | unlock |

### M. The Mirror of First Rain

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| mirror_of_first_rain | The Mirror of First Rain | — | 35 | Opens *Look Into the Mirror* (exists). | unlock |
| keeper_of_mirror | The Keeper of the Mirror (merges still_water) | mirror_of_first_rain | 35 | Aileya keeps the spring: clarity +1 a month (*Still Water*); the Stay standing +5. | mechanic |
| true_traces | True Traces | keeper_of_mirror | 35 | `zin_gala_true_traces`: a vision costs 15 clarity, not 25. | mechanic |
| said_too_plainly | Said Too Plainly (new) | true_traces; excl kept_veiled | 35 | A vision may be said plainly: the vision's sight becomes a mission (the shown danger met within a year: a strong reward of counsel and the warned realms' war support; failed: the fear of prophecy fires twice). | unlock, identity |
| kept_veiled | Kept Veiled (new; merges cautious_seers) | true_traces; excl said_too_plainly | 35 | `zin_gala_cautious_seers`: the fear of prophecy's chance halved; the visions' warnings always safe. Historical. | identity |
| share_the_sight | Share the Sight | said_too_plainly \| kept_veiled | 35 | `zin_gala_share_sight`: warnings 25 PP cheaper; each warning heeded raises the Stay standing by 3. | mechanic |

### S. The White Ships

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| kings_ships | The White Ships | — | 35 | Event with Soyano: the court's hull contract renewed (a decision to lay white hulls at Soyano's yards) or lapsed. | diplomacy |
| the_mother_keel | The Mother-Keel (new; merges shipwrights, elven_hulls) | kings_ships | 35 | Unlocks the MIO *The Yards of the Mother-Keel* (white ships) and *Lay a White Hull*. | unlock |
| the_sea_road_west | The Sea-Road West (new) | the_mother_keel | 35 | Seonien charts the sea-road: the ship Lerion gives is prepared (the journey reads the flag); the Sail standing +10. | mechanic, event |
| tei_the_last_harbour | Tei, the Last Harbour (new) | the_sea_road_west | 35 | Treaty event with Tei: the court's ships may be made ready there (a decision, *Make Ready a Ship at Tei*, raises the Sail standing). | diplomacy, unlock |

### N. Among the Sun Realms

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| sun_realms | Among the Sun Realms | — | 35 | Gala's seat as honoured guest; opens the asks (exists). | unlock |
| judge_the_shallows | The Quarrel of the Shallows (new) | sun_realms | 35 | `zin_gala_mediator`: *Speak for a Sunhot Quarrel*; the Quarrel of the Shallows judged (concord +5; the Twin Sanctuaries' union by judgement may follow). | diplomacy |
| timber_from_the_sun | Timber From the Sun Realms | sun_realms | 35 | *Ask the Noon Council for Timber and Ships* 10 counsel cheaper. | unlock |
| the_sun_guard | The Sun Guard | timber_from_the_sun \| judge_the_shallows | 35 | *Ask the Sun Guard to Watch Gala's Borders* at counsel 40 instead of 60. | diplomacy |
| sunnys_gardens | Sunny's Gardens (new) | sun_realms | 35 | Treaty event with Sunny: the court's one road by land kept open (passage and the garden wall's watch against agents). | diplomacy |
| turn_away_the_preachers | The Preachers at the Gate (new) | judge_the_shallows | 35 | The Council helped to turn away the Houses' preachers: footholds −1 in every Sunhot realm; the Lamp's preachers' crisis ended in Goodin. | mechanic, diplomacy |
| help_sent_north | Help Sent North (new) | the_sun_guard; available: the War of the Last Crowns | 35 | The Council's vote on help: healers and ships sent north (never an army); a Sunfolk company may sail with them. | diplomacy |
| noon_council_arms | The Noon Council Arms | the_sun_guard; available as today | 35 | `zin_gala.7`: the Shadowless Noon raised. | diplomacy |

### H. The Quays

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| strangers_at_quays | Strangers at the Quays | — | 35 | Opens *Count the Pilgrims at the Quay* (footholds −1; the Close standing +3). | unlock |
| water_before_questions | Water Before Questions (new; merges harbour_wardens, pilgrim_priests) | strangers_at_quays | 35 | The court's custom: a pilgrim is given water before he is asked anything; the agents' first search finds nothing (the journey's road stays hidden a season longer). | mechanic |
| hunt_the_agents | Hunt the Agents (new) | water_before_questions; available: CP 08 | 35 | Unlocks *Search the Garden Wall* (an operation against the Hidden Council's agents: footholds −1 and the Close standing +5). | unlock |
| the_hubs_report | The Hub's Report | hunt_the_agents; available: `zin_afrit_revealed` | 35 | What the agents carried is learned; every Sunhot realm's footholds to 0. | mechanic |

### G. The Wards

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| sunward_guard | The Wards of Godrela (renamed) | — | 35 | Unlocks *Raise a Ward* (a Godrela state's defence +; the Close standing +5). | unlock |
| courtyard_guarded | The Courtyard Guarded (new) | sunward_guard | 35 | `zin_gala_courtyard_guarded`: the Mirror is stilled only after 30 days of foreign control. | mechanic |
| the_hinds_host | The Hind's Host (new; merges the guard's army steps) | sunward_guard | 35 | Unlocks *Raise the Late Banner* (section 5.3) and the template of the hind's host. | unlock |

### E. The Long Estrangement

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| long_estrangement | The Long Estrangement | — | 35 | Event *Edran's Host*: the court's memory of the Ember Lands; opens the answer to the crowns' asks. | event |
| refusal_holds | The Refusal Holds | long_estrangement | 35 | A crown that asks Gala for armies is answered by event: refused (the Close standing +5; the asker's opinion −) or sent Wanderers instead. | diplomacy |
| wanderers_of_gala | Wanderers of Gala (new) | refusal_holds | 35 | Opens the people system's *Send a Wanderer* for Gala; each Wanderer raises the Stay standing by 3. | unlock |
| letters_to_parim | A Letter to Parim | wanderers_of_gala | 35 | The first letter from Gala to Parim since Dardan: the ruling Aenor realm's opinion +; the Stay standing +10. Historically the court laughs and the letter is kept. | diplomacy |

### T. The Stranger at Gala

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| stranger_from_islands | A Stranger from the Islands | — ; available: `zin_einar_stage` ≥ 5 | 14 | The journey's stage 5 at Gala (CP 08): the canoe ashore; Lerion's weeks of speech. | event |
| at_the_mirror | At the Mirror | stranger_from_islands | 14 | The naming (`zin_einar.52`; clarity −30). | event, identity |
| the_ship_and_the_sword | The Ship and the Sword (merges the gift focuses) | at_the_mirror | 35 | The gifts: the ship, the armour, the sword (the journey's flags); counsel −10. | event |
| crew_for_the_heir | The Crew for the Heir (new) | the_ship_and_the_sword | 14 | Unlocks *Choose the Crew* (section 15.2). | unlock |
| road_to_horos | The Road to Horos | crew_for_the_heir | 14 | The stranger sent to Horos (the journey's next stage). | event |
| the_agents_follow | The Agents Follow (new) | road_to_horos | 35 | Event: an agent reports that a man of Aen's line left Lerion with a ship; *Hunt the Agents* at half cost for a year. | event |
| the_heirs_voice | The Heir's Voice (new) | crew_for_the_heir; available: `zin_einar_crowned` | 35 | Each high lord who sailed gives Gala a voice at the heir's court: opinion +10 each and the Stay standing +5 each. | diplomacy |

### O. The Old Lords Ride

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_old_lords | The Old Lords | the_hinds_host \| what_lerion_remembers; available as today | 35 | The ancient lords called (old lords +20). | mechanic |
| call_the_spirits | Call the Spirits (merges the ride's preparations) | the_old_lords | 35 | Old lords +20; the ride's host larger. | mechanic |
| the_late_banner | The Late Banner | call_the_spirits | 35 | *Raise the Late Banner* opens without an ally's ask if the dead hold a state of an elven or Sunhot realm. | unlock |
| lerions_ride | Lerion's Ride | the_late_banner; available: CP 23's trigger | 14 | The ride (the Zol spec's event, made stronger by the old lords). | event, diplomacy |
| against_kusven | Against the Servant | lerions_ride | 14 | The last stand: the servant forced back (the Zol spec's outcome). | event |

### A. After the High Lord

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| hall_without_lord | The Hall Without Its Lord (renamed from king_has_fallen) | — ; available: `zin_lerion_dead` | 14 | The regency of the three offices (government: no single ruler; the three advisors rule); the Choosing's display opens. | identity, mechanic |
| the_remembrance | The Remembrance (new; merges keep_his_memory, mirror_without_king) | hall_without_lord | 35 | The counsel left becomes *The Remembrance* (section 5.1). | mechanic |
| the_gala_choosing | The Gala Choosing (new) | the_remembrance; available: 4A 1761 or four years after the death | 35 | The Choosing (section 5.2): the road set and the Fifth Age tree loaded. | identity |

**Total:** 7 (L) + 6 (M) + 4 (S) + 8 (N) + 4 (H) + 3 (G) + 4 (E) + 7 (T) + 5 (O) + 3 (A) = **51** focuses against 82.

**Why this size:** Gala is one hall and a peninsula. The ships' and the guard's experience steps (0% today) are cut; what is left is one deed per focus. The tree gains Lerion's counsel as a reserve with a real trade, the Choosing as a mechanic built through the whole game, and Gala's neighbours (Soyano, Tei, Sunny) as treaties.

## 14. The Fifth Age tree (`gala_fifth`), focus by focus (proposed)

| Key | Name | Prereq / excl, branch | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_choosing_answered | The Choosing Answered | — (shared) | 14 | The road's event chain (2 events); the losing offices leave or stay as their road allows. | event |
| the_embassy_to_parim | The Embassy to Parim | the_choosing_answered; branch I (stay) | 35 | The first elven envoy in Parim since Edran: an embassy (opinion and a treaty of friendship with the realm that holds Parim). | diplomacy |
| the_stayed_houses | The Stayed Houses | the_embassy_to_parim | 35 | The elves of other lands follow or refuse: Nerivaellora and the like answer by event (the elves' system flag). | diplomacy |
| the_hall_of_the_hind | The Hall of the Hind | the_stayed_houses | 70 | Identity: the warders of the Lands of the Sun (cosmetic tag); unlocks *Take a Sanctuary Under the Wards* (a sanctuary that asks becomes a protected realm, never by conquest). | identity, map |
| the_long_dry | The Long Dry | the_hall_of_the_hind; available: 4A 1783 | 35 | The Shares of 1A 840 called: Gala's word judges the wells (concord +; the drought's crises ended without war). | diplomacy |
| the_mirror_shows_the_gathering | The Mirror Shows the Gathering | the_hall_of_the_hind; available: F19 begun | 35 | A vision of the Second Gathering: warnings to every crown at half cost, and the heeding chance doubled. | mechanic, diplomacy |
| the_great_moot | An Elf Among the Crowns | the_mirror_shows_the_gathering; available: 4A 1799 | 35 | At the Rebinding of 1799 an elf sits among the crowns for the first time since Dardan (an event with the moot's choices). | event, diplomacy |
| the_ships_at_tei | The Ships at Tei | the_choosing_answered; branch II (sail) | 70 | Unlocks *Make Ready the Last Ships* (a mission: ships made ready over two years). | unlock |
| the_last_sailing | The Last Sailing | the_ships_at_tei; available: the mission done | 35 | The realm ends by choice: Godrela's states pass by the Noon Council's judgement to the Hindless Hall (a Sunhot regency released), and the Gala leave. | map, identity |
| the_hindless_hall | The Hindless Hall | the_ships_at_tei | 35 | Before sailing, the Gala name the regency's keepers and ask the Council to judge Goodin's and Yailanga's claims (the empty hall's quarrel). | diplomacy |
| the_closed_wards | The Closed Wards | the_choosing_answered; branch III (close) | 35 | Identity: Godrela behind its wards (cosmetic tag); no diplomacy, trade or road in; the wards' defence doubled. | identity, mechanic |
| the_wards_tested | The Wards Tested | the_closed_wards | 35 | The Lunts, Yailanga's riders and (in F19) the dead at the wards: a defensive war or a crisis each time, met behind the wards. | event, mechanic |
| the_wards_open_again | The Wards Open Again | the_wards_tested; available: 4A 1790 | 35 | A choice late in the age: open the wards to the world again (the stay road's embassy) or keep them shut to 1800. | identity |

13 focuses.

## 15. Decisions and missions (built with the tree)

Costs are custom costs with one affordability test. Existing decisions keep their ids and costs unless stated.

### 15.1 Lerion's Counsel (new)

| Decision (id) | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| `zin_gala_vision_asked` A Vision Asked For | what_lerion_remembers | Lerion lives; the Mirror available | 15 counsel | a vision without the clarity cost | 180 d | when clarity < 30 and a danger is true |
| `zin_gala_end_crisis` End a Noon Crisis | the_gift_of_counsel | a Noon Council crisis or a Sunhot quarrel open | 20 counsel | the crisis ended; concord +10 | 180 d | when concord < 30 |
| `zin_gala_gift_company` A Gift for the Company | the_gift_of_counsel | from CP 08; the stranger's company exists | 25 counsel | a general's trait for one of the company's commanders, or a white ship; the Stay standing +5 | 365 d | canonical gifts only under HISTORICAL |
| `zin_gala_open_records` Open the Records | records_of_the_first_men | target: a scholarly or elven friend | 25 PP | research +10% for the target for a year; the Stay standing +3 | 365 d | always |

### 15.2 The Choosing and the crew (new)

| Decision (id) | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| `zin_gala_choose_crew` Choose the Crew | crew_for_the_heir | the stranger at Gala | none | choose which high lords sail: Gala elves (canonical), and optionally one of the three offices (that office's counsel leaves the Choosing; the Heir's Voice +1) | once | Gala elves only under HISTORICAL |
| `zin_gala_lay_hull` Lay a White Hull | the_mother_keel | the Soyano contract stands | 50 PP | a white ship built at Soyano; the Sail standing +3 | 180 d | always |
| `zin_gala_ready_tei` Make Ready a Ship at Tei | tei_the_last_harbour | — | 75 PP | the Sail standing +5 | 365 d | sail AI |
| `zin_gala_raise_ward` Raise a Ward | sunward_guard | target: a Godrela state | 50 PP | the state's defence +10% (permanent, up to three wards a state); the Close standing +5 | 180 d | close AI |
| `zin_gala_search_wall` Search the Garden Wall | hunt_the_agents | after CP 08 | 35 PP | footholds −1; an agent caught (event); the Close standing +5 | 120 d | always after CP 08 |
| `zin_gala_count_quay` Count the Pilgrims at the Quay | strangers_at_quays | — | 25 PP | footholds −1; the Close standing +3 | 180 d | when footholds ≥ 1 |

### 15.3 The Late Banner (new)

| Decision (id) | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| `zin_gala_late_banner` Raise the Late Banner | the_hinds_host | an ally at war with Zol's dead or a dark power has asked (event), or the dead hold an elven or Sunhot state | 100 PP | the hind's host raised (scaled by the old lords) and joined to that defensive war; the Refusal is not lifted (defence of elves and the living against the dead) | once per war | always when open |

### 15.4 Missions

| Mission | Unlocked by | Duration | Success | Failure |
| --- | --- | --- | --- | --- |
| The Vision Said Plainly | said_too_plainly (each vision said plainly) | 365 d | the shown danger met: counsel +15 and the warned realms' war support | the fear of prophecy twice |
| Make Ready the Last Ships | the_ships_at_tei | 730 d | the Last Sailing may be taken | the sailing delayed a year |

### 15.5 The Fifth Age categories (proposed)

- **The Hall of the Hind:** *Take a Sanctuary Under the Wards* (a sanctuary's request accepted: a protected realm), *Send a Warder*.
- **The Last Sailing:** *Make Ready the Last Ships*; *Name the Regency's Keepers*.
- **The Closed Wards:** *Raise a Ward* (no limit per state), *Open a Gate in the Wards* (a single envoy received).

## 16. Counts per route

All counts are maximums. "n" means one per target through a decision.

| Route | Focuses | Strict share | Claims | Cores | War goals and border wars | Subjects made | Identity changes | Decisions, missions and unlocks |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| R1 Lerion's Court (L) | 7 | 100% | 0 | 0 | 0 | 0 | 3 (the offices; the temper; the hind) | 4 |
| R2 the Mirror (M) | 6 | 100% | 0 | 0 | 0 | 0 | 2 (plainly or veiled) | 1 mission + the existing set |
| R3 the White Ships (S) | 4 | 100% | 0 | 0 | 0 | 0 | 0 | 3 (1 MIO) |
| R4 the Sun Realms (N) | 8 | 100% | 0 | 0 | 0 | 0 | 0 | 3 + the existing asks |
| R5 the Quays and the Wards (H, G) | 7 | 100% | 0 | 0 | 0 | 0 | 0 | 5 |
| R6 the Long Estrangement (E) | 4 | 100% | 0 | 0 | 0 | 0 | 0 | 1 |
| R7 the Stranger (T) | 7 | 100% | 0 | 0 | 0 | 0 | 1 (the naming) | 1 |
| R8 the Old Lords (O) | 5 | 100% | 0 | 0 | defensive war | 0 | 0 | 1 |
| R9 After the High Lord (A) | 3 | 100% | 0 | 0 | 0 | 0 | 2 (the regency; the road) | 0 |
| Fifth Age | 13 | 100% | 0 | 0 | defensive wars | n (sanctuaries under the wards) | 3 (the Hall; the Closed Wards; the Last Sailing) | 3 + 1 mission |

**How the meters drive play:** counsel decides the asks, the gifts and the Remembrance; clarity decides the visions; the three standings decide the Choosing and with it the whole Fifth Age; concord decides the Shadowless Noon.

## 17. Layout intent (K189 method, 42-column cap)

| Block | Columns | Rows | Notes |
| --- | --- | --- | --- |
| L Lerion's Court | 10 to 15 | 0 to 4 | root at 12; the temper pair on row 2 |
| M The Mirror | 5 to 8 | 0 to 4 | root at 6 |
| S The White Ships | 2 to 3 | 0 to 3 | one lane |
| N The Sun Realms | 17 to 22 | 0 to 4 | root at 19 |
| H The Quays | 0 | 0 to 3 | one lane |
| G The Wards | 24 to 26 | 0 to 2 | root at 25 |
| E The Long Estrangement | 28 | 0 to 3 | one lane |
| T The Stranger | 8 to 14 | 6 to 9 | parentless, under the court |
| O The Old Lords | 17 to 21 | 6 to 9 | under the Sun Realms and the Wards |
| A After the High Lord | 24 to 26 | 6 to 8 | parentless |

- **Width:** 29 columns (x 0 to 28). **Depth:** 10 rows.
- **Fifth Age tree:** the shared root at the top centre; the three roads side by side (stay 0 to 10, sail 12 to 18, close 20 to 26).

The builder uses `hoi4.focus_rewrite` for the complete new route plan, then `hoi4.focus_inspect` and `hoi4.focus_render` until the verdict is pass and the picture reads by the game's routing. Tests and specs that pin positions move in the same change.

## 18. Cut, merged and kept

| Old focus | Fate | Why |
| --- | --- | --- |
| kings_audiences, songs_of_dardan and the court's political-power steps | merged into the root and the offices | duplicates |
| courtyard_of_rain, still_water, cautious_seers | merged into the Keeper and Kept Veiled | spirits and meter only |
| shipwrights, elven_hulls and the King's Ships' experience steps | merged into the Mother-Keel | experience and buildings (0% today) |
| the Sun Realms' meter-only steps | merged into the eight kept focuses | meter only |
| harbour_wardens, pilgrim_priests | merged into Water Before Questions | duplicates |
| the Sunward Guard's army steps | merged into the Hind's Host | experience and spirits (0% today) |
| the gift focuses of the Stranger's branch | merged into the Ship and the Sword | duplicates |
| keep_his_memory, mirror_without_king | merged into the Remembrance | spirits only |
| Kept and reworked | the court, the Mirror, the Sun Realms, the stranger, the old lords, the long estrangement | each now carries a real reward |

## 19. Achievement hooks (owner answer 287; real deeds only)

| Name idea | Deed (the player's own act) | Condition it reads | Difficulty |
| --- | --- | --- | --- |
| Every Word Kept | Reach Lerion's death with counsel 90 or more, so the Remembrance is at its height | the counsel at `zin_lerion_dead` | hard |
| Said Plainly, Met Truly | Meet three visions said too plainly | three mission successes | hard |
| Water Before Questions | Let the stranger leave Gala with no agent learning where he went until the reveal | the agents' search never succeeded before CP 17 | hard |
| The Late Banner | Raise the Late Banner beside an ally after Lerion's death and drive the dead from an elven state | the decision after `zin_lerion_dead`; the state freed | very hard |
| An Elf Among the Crowns | Take the stay road and sit at the Rebinding of 1799 | the Fifth Age focus | hard |
| The Hall of the Hind | Bring three sanctuaries under the wards by their own asking | three protected realms | hard |
| The Last Ships | Take the Last Sailing with the Hindless Hall judged without a war | the sailing; no war over Godrela | very hard |

## 20. Open questions for the owner (lead decisions, 28 November 2026)

The lead took both recommendations as lead decisions, which go to the owner for his review; each stays proposed until he answers. The build notes are accepted: `zin_lorien` becomes `zin_lerion`, and the three offices go to men unless they are canon kept women (K54).

1. **May one of the three offices sail with the stranger?** **Lead decision (recommended):** yes, as the player's choice. That office's counsel then leaves the Choosing, and Gala gains a voice at the heir's court. On the historical course the crew carries Gala elves but none of the three offices.
2. **If the Gala sail (the Last Sailing), does the realm end, or does a remnant stay?** **Lead decision (recommended):** the realm ends. Godrela passes to the Hindless Hall by the Noon Council's judgement, which matches "they sail on from Tei and leave their land" in F06.

## 21. Asset needs (listed, not produced)

- **Focus badges:** paused until the reworked trees exist (answer 287). Kept focuses keep their icons (K195). New badges are needed for 25 new or renamed Fourth Age focuses and 13 Fifth Age focuses. Motifs: three robes of office; a white hind drinking; a vision said plainly (a ripple broken); a white keel on its slip; a chart of the sea-road; Tei's harbour lights; the garden wall; a pilgrim given water; a ward-stone; the late banner of the hind; the empty hall; the last ship.
- **Decision icons:** about 12 new; category icons for *Lerion's Counsel*, *The Gala Choosing*, *The Hall of the Hind*, *The Last Sailing* and *The Closed Wards*.
- **Scripted GUI:** a concept picture of the whole *Gala Choosing* panel first: three counsels with their portraits, standings and deeds; all generated (no code art).
- **MIO emblem:** *The Yards of the Mother-Keel*.
- **Event pictures:** The Three Offices, The First Rain, Said Too Plainly, The Mother-Keel, Tei, the Last Harbour, Sunny's Gardens, Water Before Questions, Edran's Host, The Agents Follow, The Hall Without Its Lord, The Gala Choosing (news), The Embassy to Parim, The Last Sailing, The Closed Wards.
- **Flags:** the Hall of the Hind, the Closed Wards, the Hindless Hall (checked against the flags lane's families).
- **Portraits** (elves: the whole-figure route of answer 266): Aileya, Seonien and Veaniel, each in the Gala's look (near twice a man's height, hair of no common colour).

## 22. Feasibility and the build notes that matter

**Engine evidence:**
- [docs]: scripted GUI with variables; `add_dynamic_modifier` (the Remembrance); `release` and `set_cosmetic_tag`; `give_guarantee`; missions; `load_focus_tree`.
- [vanilla-confirmed 1.19.4.1]: `load_focus_tree` (`events/LAR_Spain.txt`); scripted GUIs with bars (vanilla `common/scripted_guis/`).
- [unverified]: a government with three advisors and no single ruler for the regency (otherwise the regency is shown by the Keeper as acting ruler with the other two as advisors).

**Gate change:** as in Aenor's plan §22. Add `gala` and `gala_fifth` to `data/focus_substance.json` in the same change.

**Coordination:**
- The Lands of the Sun mechanic: rename `zin_lorien` to `zin_lerion` and the route key (section 3); add the three standings, the spendings and the Remembrance; the Choosing's event and display.
- The journey spec: the Crew for the Heir's choice; the ship's preparation flag.
- The characters lane: Aileya, Seonien and Veaniel as advisors (proposed; women only if they are among the owner's kept women, K54; otherwise the characters lane gives the three offices to men and the plan's names follow).
- The map lane: Godrela's 8 states, Tei, Sunny and Soyano by place.

**MCP routes required:**
- focus: inspect, render and rewrite before and after, for both trees;
- weights: `hoi4_ai_probability_auditor`, the scenarios of section 12, and `analysis: "compare"`;
- the Choosing display: `hoi4.gui_inspect` and `hoi4.gui_render` under `hoi4-scripted-gui`;
- the MIO: `hoi4.system_inspect` with `kind: mio`.

## 23. Promotion and prior plans

- **Prior plans:** the layout pass `docs/plans/focus_layout/gala_k189.md` is implemented; this plan replaces its blocks.
- **On the lead's approval (answer 286):**
  - fold sections 1 to 13 and 15 to 19 into a rewrite of `docs/specs/05_focus_trees/major/gala.md`;
  - sections 5.1 to 5.3 join `docs/specs/04_mechanics/lands_of_the_sun.md`, with the renames of section 3;
  - section 14 and section 15.5 become `docs/specs/05_focus_trees/major/gala_fifth.md`, marked proposed until the owner approves the Fifth Age batch (answer 275);
  - section 11's request goes to the peoples' lane (`elves.md`).
- **Disposition:** approved by the lead (28 November 2026); queued for the focus lane after the Magical Forest. Promotion to the specs above follows the build.
