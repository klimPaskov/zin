# Mirolon: the focus-tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (the build follows Aenor's); its lore stays proposed. Written 27 November 2026 by the lore lane, written to the brief `docs/plans/major_rework/brief.md` with Aenor's plan (`docs/plans/aenor_rework/plan.md`) as the pattern. It is plan-only: no gameplay file, spec or tree was edited. By owner answer 286 the lead approves design plans against the owner's answers; the focus lane builds after Aenor. Every new lore element is marked *proposed*. No Mirolon text names Einar or Afrit: the hidden figure is "the stranger", and Volgan's fate is never stated.

**Rules applied:** owner answers 273 to 275 (every focus does something real; size is never a goal; many ways to expand; a Fifth Age to 1800; a system for every people), 281 and 282 (wars end in any way the lore allows; no common length), 284 (not every conflict is a war; the whole range of HOI4 features; unique mechanics), 285 (men's portraits drawn directly), 286 (the lead approves) and 287 (achievements are redesigned around real deeds; focus badges paused). Lore rules from the lead: no Vez or Nan names, no glossed invented names, no ordinary men in the Ember Lands (answer 272; Mirolon's side of the Sound is the Magical Lands by answer 133, and its men are ordinary).

**Base material:** the realm file `docs/world/realms/ember_lands.md` §3 (Mirolon and its march), the conflict map `docs/world/conflicts.md` §2 and `middle_oath_belief` in §1, the Fifth Age proposal `docs/specs/02_lore/fifth_age_proposal.md` (F05, F08, F09, F18, F19; CP 32, 35, 36, 37), the mechanic `docs/specs/04_mechanics/volgan_southern_dominion.md` §8, §9 and §12, the current spec `docs/specs/05_focus_trees/major/mirolon.md`, the layout pass `docs/plans/focus_layout/mirolon_k189.md`, the men's system `docs/specs/04_mechanics/peoples/men.md`, and the vault notes `Volgans Ember Lands`, `Roots of the Ember Lands` (K68), `The Campaign of 4A 1748`, `The Journey of Einar` and `Fourth Age Canon Register`.

**MCP baseline (read-only, taken this session):**
- `hoi4.focus_inspect` on `common/national_focus/zin_mirolon.txt` (revision `82c3da8a…`): 83 focuses, 21 columns by 17 rows, layout verdict pass, score 100, no blocking diagnostics. It reports 44 advisory diagnostics, mostly missing search filters, which the rebuild sets.
- `hoi4.system_inspect` (raids, audit): 4 raids, no problems.
- `node tools/content/checks/focus_substance.mjs --tree zin_mirolon`: 40% strict substance overall. By route: Lake and Coast 8%, the Watch 89%, the Memory 40%, the Hall (with the Army) 10%, Stone on the Passes 11%, Voices 75%, the Storm 25%. The tree has no claims, no cores, one war goal (Carry the War South), no subjects, and no identity change beyond the exile.
- The weighted routes are not audited here. They go to `hoi4_ai_probability_auditor` under the scenarios in section 12.
- The improvement-loop planner was not used: the realm file, the conflict map and the Fifth Age beats already give the depth this plan needs.

---

## 1. What the tree is for

### The player's problem on 1 Thaw 4A 1748

Mirolon is a small realm of men, about 3 million people, on the lake-peninsula across the Sound from Dumoro. It is the one realm that believes Volgan is coming back, and nobody believes Mirolon.

- **The Watch is old and unpaid.** In 4A 31 Mirolon swore the Watch Charter and entered the Oath of Parim. Every free man and woman serves a year on the beacons. Parim stopped paying the beacon-silver in the Great Sale (proposed, K180).
- **The Long Fire has been lit four times for nothing.** Each false lighting made the Oath believe the next one less. Mirolon's envoy was laughed out of Parim in 4A 1736 (vault, proposed).
- **The proof is thin.** `zin_mirolon_proof` starts at 15 and the Veil of Storms hides Nazerun's musters.
- **The passes are half-built.** `zin_mirolon_passes` starts at 30.
- **The march is restless.** Luminor and Gialven are march lordships under Mirolon. Fornoro keeps the outer watch but is free. Gelon never swore the Watch and sells bread to Dumoro. Mirodor's lords say they should wear the hung crown. Halia pays Volgan's tolls in silence. Goblin warrens dig under the passes (Krittik). The reed-serpents of Mohelin hid Mirolon once, at a price no chronicle names.
- **The kin across the Sound.** The Dark Knights of Gornlur are lords of Mirolon who went over to Nafeher in 3A 1190. Their families still live in Mirolon's swamp towns.
- **The Hall is divided.** The High Warden is chosen for life by the pass-lords and the lake towns. The pass-lords want the Fire lit and the gates shut; the lake towns remember that the Bent Years were quiet.
- **History runs against it.** In 4A 1755 Volgan retakes Mirolon (CP 15) and its government goes into the Great Swamp, as its ancestors did for five centuries.

### The big choices

1. **How to be believed:** spend proof and Belief on the Long Fire at the right moment, or light it too early and lose the Oath's trust (section 5.1).
2. **Who rules the Hall:** the pass-lords or the lake towns, as a living balance of power (section 5.2). It decides the succession, the cost of lighting, and whether the Bent Crown tempts.
3. **Whom to stand with:** stay in the Oath of Parim and shame Parim into answering, or leave it and found the Wardens' League of the free south.
4. **What to do with the march:** swear Fornoro, Gelon and Mirodor by treaty, by homage, by levy or by border war; charter Krittik's warrens or hunt them; make Halia stop its tolls; ask Mohelin's price again.
5. **How to fall, if it falls:** a last stand on the passes, the swamp government under Mohelin's bargain, or a court abroad. Or kneel, as Mirolon knelt to Elzon (the Bent Crown).
6. **After the storm (Fifth Age):** come home to Miherta, decide whether to take down the hung crown, and carry the Ember Hunt across the Sound to the Gate of Nafeher.

Every route ends in a map change, a union, a government change, a formable or a turn of the war. Plain numbers ride only on the side.

## 2. Lore basis

| Element | Status |
| --- | --- |
| Volgan invaded Mirolon in the latter First Age and made it the opening of his campaign against Aenor; Mirolon opposes him in the Fourth Age | established (vault `Volgans Ember Lands`) |
| Volgan retakes Mirolon and marches north (the War of the Last Crowns) | established (vault `War of the Last Crowns`) |
| Mirolon is in the Oath of Parim at the start | established (Canon Register, answers 26, 50, 63) |
| Only Mirolon's scouts take the signs seriously; "if Mirolon holds the passes, Volgan's march north is delayed or broken" | established (vault `The Campaign of 4A 1748`) |
| The stranger travels to Mirolon to warn of Volgan | established (owner, 13 November 2026, K133) |
| Survivors hid five centuries in the Great Swamp and read Volgan's patrols by the herons; Hadric hung the crown in the beacon tower "to be worn again when the watch is no longer needed" | K68 (Roots of the Ember Lands), chapter canon |
| The Bent Years (2A 2071 to 3A 1260) and the Unbending | owner accepted "the Bent Years"; details proposed |
| The Watch Charter of 4A 31; the Long Fire and its four false lightings; the Count of Lamps | proposed (realm file) |
| The High Warden: elective for life by the pass-lords and the lake towns; Morvan of the house of Albrel under roster v2 (today's court has Mirena, with Maeric as the lake towns' candidate) | proposed (realm file, roster v2; the joint apply settles the name) |
| The march realms (Luminor, Gialven, Fornoro, Vengaron, Gelon, Mirodor, Bennen, Mencnon, Halia, Olen, Mohelin, Krittik) and their hooks | proposed (realm file; the owner's labels kept, answers 240, 246, 247) |
| Mirolon Comes Home, the Ember Hunt and the Thunder Salt | proposed (F05, F09, F18) |
| The Warden's Council, the Long Fire's Belief, every focus, decision and number below | **proposed** |

## 3. Rules for the whole tree

- **Strict substance**, as in Aenor's plan §3. A focus counts only when its main effect changes the map, changes diplomacy, unlocks a decision, mission, operation, raid, special project, MIO or agency that carries real play, changes identity or government, or opens an event chain with consequential choices. A meter move counts only where section 4 says how that meter drives play.
- **Peace at the start.** No focus available on 1 Thaw 4A 1748 declares war. The two border wars of the march (Gelon's granaries, the Pass-Lords' Hunt) are player-only before CP 15, with AI weight 0 under HISTORICAL. Mirolon never declares war on Volgan before his body breaks.
- **Mirolon is a story realm until CP 15** (peoples' framework §3). The men's expansion verbs are closed to it until then; the tree's own border wars and homages are its story's own and stay open.
- **The secret.** "The stranger" is never named. No text states what remains of Volgan. Dardan is never placed.

## 4. The meters and how each drives play

| Meter | Drives |
| --- | --- |
| **Proof** (`zin_mirolon_proof`, exists, start 15) | Heeding weights at Parim (`zin_dominion.5`); the thresholds 25, 50 and 75 (the mechanic); the cost of a false lighting (halved at proof 60 or more); the Golden Cause's answer. |
| **Belief** (`zin_mirolon_belief`, new, start 20) | Who answers the Long Fire and how (section 5.1); the Oath members' AI when Mirolon is attacked; the weight of every envoy and request. It replaces the inert rivalry flag of `middle_oath_belief` with a number. |
| **The Count of Lamps** (`zin_mirolon_lamps_false` start 4, `zin_mirolon_lamps_true` start 0) | Each false lamp lowers the Belief cap by 5; each true lamp raises it by 10. It is the realm's record, shown in the Long Fire display. |
| **Passes** (`zin_mirolon_passes`, exists, start 30) | Fort levels in the pass states (floor(passes / 20) + 1); at 60, Mirolon cannot be caught unready; at 80 with proof 50 (70 after *The Passes Are Shut*), Hold the Passes at war; a year held sets `zin_mirolon_holds`, which stalls the march. |
| **The Warden's Council** (new balance of power, section 5.2) | The cost of lighting; the succession; the Bent Crown's temptation; which march tools are cheap. |
| **Veil** (Volgan's `zin_volgan_veil`) | Lowered by scouts, the Herons and *Deep Patrols*; below 50 scouting proof doubles; at 70 or more scouts may be lost. |

## 5. Mirolon's own mechanics

### 5.1 The Long Fire (Mirolon's unique mechanic, proposed)

**Premise:** the beacon line runs north from Luminor's lamps over Miherta, the Nolorim East Pass and Herez to Parim. Lighting it calls the Oath. Each false lighting lowers the Oath's belief in the next. The player must decide when the proof is enough (realm file, hooks).

**The towers.** Five towers, each a state flag `zin_fire_tower_lit` on its state:

| Tower | Keeper | Lit at the start | Goes dark when |
| --- | --- | --- | --- |
| Luminor's lamps (Fornlum) | Luminor, Mirolon's march | yes | Mirolon stops paying the beacon-silver (*Two Lamps*), or Luminor is controlled by an enemy |
| Miherta | Mirolon | yes | Miherta is occupied |
| The East Pass | Nolorim's pass-wardens | yes | Nolorim is hostile or occupied, or Volgan's *Silence the Watchers* darkens it |
| Herez's tower | Herez | yes, at half belief | Herez is hostile or occupied |
| Parim's tower | the realm that holds Parim | yes | its holder is at war with Mirolon or under the Lamp |

The Fire runs along the chain. A dark tower stops it: no realm beyond a dark tower receives a lighting. Members of the Wardens' League receive it from Miherta whatever the chain.

**Light the Long Fire** (decision, section 15.2): every realm the Fire reaches gets the event *The Long Fire Is Lit*:
- **Send men:** an expeditionary force of two divisions or volunteers to Mirolon, and military access;
- **Stand ready:** a guarantee of Mirolon for one year;
- **Let it burn:** nothing.

The AI weights read Belief, proof and, for Aenor, `zin_court_corruption`.

**The test.** For 180 days after a lighting the line watches. If any Dominion realm goes to war with Mirolon or a realm of the chain in that time, the lamp is **true**: Belief +30, the true count +1, every realm that sent men gets opinion +25 and Mirolon may call it into the war. If not, the lamp is **false**: Belief −20 (−10 when proof was 60 or more at the lighting), the false count +1, and every answering realm takes war support −5 and opinion of Mirolon −15.

**The true lighting.** When Volgan attacks, *The Storm Comes* lights the Fire at once at no cost, and the test resolves as true on the spot. The chain and Belief at that moment decide who comes. This is the payoff of the whole peacetime game.

**Display.** A small scripted GUI in the category *The Long Fire*: the five towers lit or dark along a drawn coast, the Belief bar, and the Count of Lamps in two rows of small lamps (false and true). A concept picture of the whole panel comes first (`hoi4-scripted-gui`); all art is generated, with no code art.

**Engine evidence:** decisions, `country_event`, `give_guarantee`, `send_equipment`, `give_military_access`, and timed flags for the 180-day test [docs]; scripted GUI [docs, `hoi4-scripted-gui`].

### 5.2 The Warden's Council (balance of power) [docs; vanilla precedent `common/bop/SWI.txt`]

- **Sides:** the Lake Towns on the left (−1: the quiet, trade, the Bent Years remembered) and the Pass-Lords on the right (+1: the Unbending, the gates, the Fire). The centre range is **the Hall Agreed**.
- **Start:** +0.10. The pass-lords lean, because Mirolon watches.
- **Pushes:** each lake-town decision −0.05, each pass-lord decision +0.05, and focuses by 0.10 to 0.15 as tabled.

| Range | Name (working) | Play |
| --- | --- | --- |
| ≤ −0.60 | The Quiet Hall | Gelon's bargain and the lake charters at half cost; *Light the Long Fire* costs double; **crisis:** *Envoys from Nafeher* fire once (the Bent Crown block opens, section 13 B) |
| −0.60 to −0.20 | The Lake Towns' Hall | lake decisions open; pass forts +25% cost |
| −0.20 to +0.20 | The Hall Agreed | the lighting at its normal cost; a false lamp costs 5 less Belief |
| +0.20 to +0.60 | The Pass-Lords' Hall | pass forts and pass companies cheaper; lake decisions +25% |
| ≥ +0.60 | The Unbending Hall | the lighting at half cost; border wars of the march open to the AI under the free course; **crisis:** *The Fire Lit Unbidden*: the pass-lords light the Fire without the High Warden (a lighting at once, tested as usual), once per two years |

**Succession.** When the High Warden dies (realm life, elective custom), the side of the balance chooses the next: the lake towns choose Maeric of Miherta, the pass-lords choose their candidate (proposed: Taveric of the Ash Stair, a pass-lord), and the Hall Agreed chooses whoever the *Elective Crown* or *Assembly* route favours. The new ruler's traits follow the side.

### 5.3 The Herons (Mirolon's intelligence agency)

The swamp-scouts who read Volgan's patrols and pierce the Veil for a season (realm file). The agency is founded by *The Herons* (`scout_masters_school`) with `create_intelligence_agency` [docs], with Scout-Master Hadric Thorne as its head. Its operations (section 15.6) are *Pierce the Veil*, *Count the Musters*, *Turn a Knight* and, in exile, *The Herons' Night*.

### 5.4 The Watch-Year (Mirolon's law)

Every free man and woman serves a year on the beacons (realm file). It is a three-level idea that is swapped by decisions (section 15.3):
- **Kept** (start): recon and an operative slot; recruitable population −1%.
- **Shortened** (a season): workforce returns; recon falls; Belief −5 (the beacons are thin).
- **Doubled** (two years, wartime): recruitable population +3%, recon +, dig-in +; stability −5%.

It replaces the old Army branch's spirits.

## 6. Route families

### R1. The Long Fire and the Watch (blocks W, L, K)

**Premise:** to be believed. **Exclusive choices:** the archives' memory (in A) and the stranger heeded or turned away. **Payoff:** the true lighting, which brings Aenor, Herez, Nolorim and the League into the war; the Herons as an agency; Volgan's Veil thinned; a Dark Knight turned.

### R2. The Warden's Council (block A)

**Premise:** the Hall decides. **Exclusive choices:** the Elective Crown or the Assembly; the Unbending or the Bent Years remembered. **Payoff:** a government change, the succession, the march's lords bound into the Hall, and the gate to the Bent Crown.

### R3. Stone on the Passes (block S)

**Premise:** the forts Volgan must break. **Exclusive choices:** charter Krittik's warrens or hunt them. **Payoff:** Hold the Passes; Volgan forced to seek another road; a goblin tributary or Krittik's state taken.

### R4. The March of the Watch (block M)

**Premise:** a watch is only as good as its neighbours. **Exclusive choices:** Gelon by levy and border war, or by treaty; Mirodor by homage or by a match. **Payoff:** Fornoro, Gelon and Mirodor bound; Halia's tolls broken; Gialven's petrel routes; Mohelin's bargain made.

### R5. Voices to the North (block V)

**Premise:** friends before the storm. **Exclusive choices:** stay in the Oath and ask the Golden Cause, or leave it and found the Wardens' League. **Payoff:** guarantees, the Southern Marches Pact, a faction of Mirolon's own, Gala's rangers.

### R6. Lake and Coast (block C)

**Premise:** a small realm pays for its watch. **Exclusive choices:** Parim's bankers or Mirolon's own coin. **Payoff:** a MIO, the beacon-silver paid without Parim, siege granaries, Mencnon's charts of the Sea of Deaths.

### R7. The Storm and the Hidden Mirolon (blocks T, H)

**Premise:** the war of 4A 1755. **Exclusive choices:** the last stand, the swamp government or the court abroad. **Payoff:** the passes held (the march stalls), or a government in the swamp with the Herons' raids and the lake towns' resistance, or a court abroad.

### R8. The Bent Crown (block B, conditional)

**Premise:** Mirolon knelt to Elzon once. **Exclusive choices:** kneel or refuse; later, break the crown again. **Payoff:** a client crown with its tolls and tithe, and the Second Unbending.

### R9. Mirolon Comes Home and the Ember Hunt (block R; the Fifth Age tree `mirolon_fifth`)

**Premise:** the body breaks and the swamp government comes home. **Payoff:** Miherta retaken, the hung crown, the Lake-March, the Hunt across the Sound to the Gate of Nafeher, and the Thunder Salt.

## 7. Every way Mirolon grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| Subject by consent | Fornoro (the outer watch) | *The Outer Watch Sworn* |
| Subject by levy, then by its own offer | Gelon | *The Watch's Levies*, the mission *Gelon Sworn* |
| Border war over one state | Gelon's granary state; Krittik's warren state | *Seize Gelon's Granaries*, *Hunt the Warrens* |
| Homage or a match | Mirodor (the crown-lords) | *The Crown-Lords* (men's homage; realm life's match) |
| Chartered tributary | Krittik's warrens | *The Warren Charter* |
| Tighter march | Luminor, Gialven | *One Realm, One Watch* (march autonomy) |
| Reclaimed land | Miherta and the passes (Fifth Age) | *The Road to Miherta* |
| Settlement of wild land | wild states in the Mirolon Mountains or on the swamp's edge, if the world lane's cut leaves any; never across the Sound, where no ordinary men live (answer 272) | *Seats for the Pass-Lords* opens the men's *Charter a Settlement* (`zin_pp_men_settle_open`) on them; the Krittik state emptied by the Hunt is settled the same way |
| Union by crown dispute | Mirodor (Fifth Age) | *The Crown Disputed* |
| Formable | the Lake-March (Mirolon, Luminor and Gelon under one crown) | *The Lake-March* (Fifth Age) |
| Identity changes | Mirolon in the Swamp; the Lake-Kingdom of Miherta; the Bent Crown; the Elective Crown or the Assembly | sections 13 and 14 |
| War goals and land across the Sound | the Horn, Gornlur, Oxur's tower, Nafeher (Fifth Age) | *The Ember Hunt* |
| Releases and transfers | Dra's oarsmen and Dum's thralls freed; Gornlur Free under a turned knight; the Old Coast to Gialven | *The Book of Names*, *The Fall of Gornlur*, *The Old Coast Restored* |
| Faction | the Wardens' League of the free south | *The Wardens' League* |

## 8. Conflicts short of war (answer 284)

- **The Long Fire itself:** a cold standoff of credibility with the Oath (`middle_oath_belief`); every lighting is a gamble.
- **Intrigue behind the Veil:** the Herons' operations against Nazerun; Volgan's *Silence the Watchers* against Mirolon's scouts and towers (`ember_the_watch`).
- **Kin across the Sound:** the Dark Knights' families as levers both ways; plots in the swamp towns (`ember_kin_across_the_sound`).
- **The Watch's levies:** grain demanded of Gelon, grain sold to Dumoro, grain seized (`ember_watch_levies`).
- **The hung crown:** Mirodor's claim, settled by homage, a match, or a crown dispute in the Fifth Age (`ember_hung_crown`).
- **The pass warrens:** the Pass-Lords' Hunt, or a charter that keeps Volgan from buying the warrens (`ember_pass_warrens`).
- **The old price:** Mohelin's bargain asked and the price withheld or paid (`ember_old_price`).
- **The silent tolls:** Halia persuaded to defy Nazerun, and the galley raids that answer (`ember_silent_tolls`).
- **The pay quarrel with Luminor:** the beacon-silver paid or withheld (Luminor Free in the Fifth Age).
- **The Hall's crises:** the Fire Lit Unbidden, and the envoys from Nafeher.
- **Occupation and resistance:** the Hidden Mirolon after 1755.

## 9. Hooks into existing mechanics

| Mechanic | The tree drives it by |
| --- | --- |
| Volgan and the Southern Dominion | proof, passes and veil as today; `zin_dominion.5` reads Belief as well as proof; *The Storm Comes* resolves the true lighting; *Into the Swamp* adds Mohelin as the first exile host in `zin_dominion.24`; *The Iron Gate* sets `zin_volgan_seeks_another_road` for Volgan's AI; the Herons answer *Silence the Watchers*; `zin_dominion.19` gets the historical split of section 10 (owner question 2) |
| Aenor (its rework plan) | *An Envoy to Parim* and the Parim tower; *Ask the Golden Cause* (`zin_lost_cause_member`); Aenor's *Heed the Southern Warnings* and *The Exile Court of Mirolon*; *Loans from Parim's Bankers* adds the Houses' footholds in Mirolon (`afrit_hidden_council.md`) |
| The stranger's journey (`einar_journey.md`) | *A Stranger at the Beacons* reads the journey's arrival at Mirolon (flag requested, proposed `zin_einar_at_mirolon`); Mirolon is already a realm that heeds (§255 of that spec) |
| World activity (`10_world_activity.md`) | the rivalries `ember_the_watch`, `ember_kin_across_the_sound`, `ember_watch_levies`, `ember_hung_crown`, `ember_pass_warrens`, `ember_old_price`, `ember_silent_tolls`, `middle_oath_belief`; the Fifth Age checkpoints CP 32, 36 and 37 |
| Realm life | the elective custom reads the Warden's Council; the match with Mirodor's line; heirs for the Lake-Kingdom |
| Diplomacy spec | the Wardens' League template (`zin_faction_warden_league`, exists as a request); the march autonomy for Luminor, Gialven and Fornoro (request, if absent) |

**The flag stays internal (the lead, 28 November 2026).** `zin_lost_cause_member` keeps its key, but "the Lost Cause" is a retired name. The focus sets it inside `hidden_effect`, with a `custom_effect_tooltip` that names the current league, the Golden Cause ("Joins the Golden Cause"). Any check of it in a player-visible block is a `hidden_trigger` with a `custom_trigger_tooltip` in the same name. The raw key and the old name never show.

### Flags other systems read

The old tree set these flags, and other systems read them; the build keeps each, set by the focus named.

| Flag | Set by | Read by |
| --- | --- | --- |
| `zin_mirolon_watch_open` | `watch_on_the_passes` (The Watch on the Passes; the plan's reward already opens its categories, and the flag is what shows the category) | the decision category *The Watch on the Passes* (`zin_dominion_mirolon_watch`: Send Scouts South, Send Word to Parim, visible only with the flag) and the Southern Dominion spec |
| `zin_mirolon_north_listens` | `the_north_listens` (The North Listens; the flag is the one the plan's "guarantee option ×3" in `zin_dominion.5` reads) | the Dominion event `zin_dominion.5` (Mirolon's word to the north: the guarantee option is weighted ×3 while the flag is set) |
| `zin_mirolon_exile_ready` | `the_exile_court` (The Exile Court) | the capitulation effect in `common/scripted_effects/zin_dominion.txt` (a flagged Mirolon becomes a government in exile in Herez, Aenor or the Gala Elves) and the Southern Dominion spec (event 24, *A Court in Exile*) |

## 10. The Fifth Age continuation (proposed; the owner approves it in batches, answer 275)

**How it loads:** *Mirolon Rises Again* ends the Fourth Age tree. At the age turn (`zin_pp_fifth_age`, any ending or 1760.3.1) a hidden event loads `mirolon_fifth` in Mirolon (`load_focus_tree`, `keep_completed = no`; history carried by flags), as Aenor's plan does. Outcome blocks are `allow_branch`-gated. Under HISTORICAL no Fifth Age checkpoint is forced until the owner approves it.

**The historical split at the body's breaking (owner question 2).** The mechanic today has the Steward let all of Mirolon go in 1757 to 1758, while F05 has the swamp government retake Miherta in 4A 1761. This plan joins them: the Steward lets the swamp and the southern lake towns go, but keeps Miherta and the pass states as Nazerun's northern garrison. Mirolon comes back to the released land in the Fourth Age (*Mirolon Rises Again*) and retakes Miherta in the Fifth (*The Road to Miherta*, CP 32).

- **Shared (every outcome in which Mirolon exists):**
  - the Watch after the storm: the dead counted and the lake towns raised one by one;
  - the beacon-silver question: keep paying Luminor, or let it go free;
  - the salt coast: back or oppose Halia's Salt League;
  - late in the age, the Thunder Salt (F18): Halia's salt and the sulphur of the captured Dolon forges, with Brekund's miners; Mirolon has the first say over the secret;
  - the last lighting: the Fire lit for the Second Gathering (F19), where the Count of Lamps of a whole life decides who answers.
- **I. Mirolon Comes Home** (F05; Golden Cause and the historical course): the road to Miherta; Mohelin's price paid (4A 1761); Miherta retaken with the crown still hung (CP 32); the crown kept, or taken down (the Lake-Kingdom of Miherta), with Mirodor's crown dispute and the Lake-March.
- **II. The Ember Hunt** (F09): from Valimon on Fornoro with Gialven's pilots and the League's volunteers; the Horn (4A 1765); the fall of Gornlur (4A 1768, CP 36); Oxur's tower (4A 1771); Noquis's book of names (4A 1772); the siege of Nafeher (4A 1774 to 1776); the Gate broken (CP 37); what the hunters find is an event the player meets, never an answer. Then the Watch's end: kept for the ages, or laid down.
- **III. The Unbroken Watch** (the passes held, `zin_mirolon_holds`): no swamp, no debt to Mohelin; the Hunt may sail from 4A 1761.
- **IV. The Long Night** (Children of Volgan): the swamp holds; the Unbowed; the Herons' war on Volgan's client crowns; the Hunt runs the other way.
- **V. The Bent Crown** (Mirolon knelt): the tithe-rolls burned again, or the toll-gate kept.
- **VI. The Lamp on the Beacons** (the Ashen Throne): the Kingdom of Light demands that the beacons become its lamps; accept, or keep the Fire Mirolon's own.

## 11. Hooks into the peoples' systems

Mirolon's people is men: **Courts and Fealty** (`docs/specs/04_mechanics/peoples/men.md`, proposed), the crowns core, with the Warden's Hall in place of the Great Court. The tree hooks the systems and does not redesign them.

| Hook | Used by |
| --- | --- |
| `zin_pp_men_grant_lordship` (state) | *Give a Pass-Lord a Seat*: a pass state becomes a pass-lord's lordship |
| `zin_pp_men_add_fealty` | *One Realm, One Watch* (+10); the Watch-Year doubled (−5 a year) |
| `zin_pp_men_homage_open` | *The Crown-Lords* (Demand Homage of Mirodor) |
| `zin_pp_men_settle_open` and the shared `zin_pp_settle_wild` | *Seats for the Pass-Lords*: wild states beside Mirolon, and Krittik's emptied state after the Hunt |
| `zin_pp_border_war` (shared frame) | *Seize Gelon's Granaries*, *Hunt the Warrens* |
| men's Fifth Age *Crown's Inheritance* | not used: Mirolon's crown is the hung crown, settled by its own dispute |
| Reed-serpents (`gwyrrith.md`): `zin_pp_gwyrrith_cure` tie | *The Old Bargain*: Mohelin's hiding of the government is recorded as a dependence tie, and the price comes due in F05 |
| Goblins (`goblins.md`): `zin_pp_goblins_warren` on the pass states | *Under the Passes* reads it; the charter opens `zin_pp_goblins_hire_open` for Krittik's bands in Mirolon's service; the hunt floods the warrens (warren depth to 0) |
| Dwarves (`dwarves.md`): `zin_pp_dwarves_ledger_add` | *The Thunder Salt*: Brekund's miners are paid through the ledger |

**Requests to the peoples' lane:**
- Mirolon is a story realm until CP 15. Its tree's own border wars and homages should stay open while the men's verbs are closed.
- The Old Bargain needs Mohelin's side: an event in which Mohelin names its price when the bill comes due (proposed choices: a swamp state, a hostage heir, or a century of guarding the swamp's edge).

## 12. AI

**Route weights by campaign state** (in words; the auditor sets the numbers):

- **Historical (`zin_rule_historical_path` = HISTORICAL):**
  - Takes, in rough order: the Hall, the Watch, Stone on the Passes, the Long Fire, the Herons, Voices (the envoy is laughed at), the Count of Lamps (kept quiet), Herez, the Southern Marches Pact, the Watch-Year (kept), the Elective Crown, One Realm, One Watch, the march survey, the Outer Watch sworn, the Old Bargain, the Iron Gate, the Passes Are Shut, the Lake and Coast with its own coin; then the Storm, *Into the Swamp*, *Hold Every Stone*, *Evacuate the Lake Towns*, the Hidden Mirolon, the swamp government and *Mirolon Rises Again*.
  - Never takes: *Proof No Court Can Laugh At*, *Ask the Golden Cause* after Parim laughed, *The Wardens' League*, either border war, the last stand, the Bent Crown, or *Light the Long Fire* before 4A 1755. The true lighting comes with the Storm.
- **The Fire:** the AI lights only when proof is 60 or more, Volgan's strength is 60 or more, and the veil is below 50; never twice within two years; never in the Quiet Hall.
- **The Hall:** pass-lord tools when Volgan's strength is 50 or more or Belief is below 30; lake tools when at peace and the consumer goods are high. The AI never lets the balance reach either crisis range unless proof is 75 or more (the Unbending Hall then is wanted).
- **The march:** the Outer Watch always; Gelon by treaty when Gelon's opinion is 0 or more, by levy otherwise; border wars only under the free course in the Unbending Hall and with Gelon or Krittik weaker; the Warren Charter when Krittik's opinion is 0 or more, otherwise the Hunt (free course only).
- **The Oath or the League:** the Golden Cause when Aenor's corruption is below 60 and Parim did not laugh; the League when Parim laughed, Belief at Parim is below 30, and at least two free southern realms are friends. Never the League under HISTORICAL.
- **The Storm:** the last stand when passes are 80 or more and proof 50 or more; the swamp when the Old Bargain stands; else the court abroad.
- **The Bent Crown:** the AI never kneels, except under the free course when Mirolon is alone, outmatched three to one and in the Quiet Hall.
- **Fifth Age:** the crown kept unless the Gate is broken and Belief is 70 or more (then the Lake-Kingdom at low weight); the Hunt's landings in order; the Thunder Salt kept secret.

**Named scenarios for `hoi4_ai_probability_auditor`** (`hoi4.probability_inspect` baseline; `analysis: "compare"` after the build):

| Scenario | State | Expected |
| --- | --- | --- |
| S1 historical start | 1748.3.1, HISTORICAL | the Hall, the Watch and Stone first; no lighting before 1755; no border war |
| S2 free, believed | proof 65, Belief 55, Volgan strength 65, veil 45 | one lighting within a year; *Proof No Court Can Laugh At* |
| S3 free, laughed at | `zin_mirolon_parim_laughed`, Belief at Parim 15, Gelon and Halia friendly | the Wardens' League |
| S4 free, the Unbending Hall | balance +0.7, Krittik weaker and hostile | the Hunt of the warrens; pass companies |
| S5 the storm, ready | at war with Volgan, passes 85, proof 55 | the last stand, Hold Every Stone |
| S6 the storm, unready | at war, passes 50, the Old Bargain made | *Into the Swamp* |
| S7 Fifth Age, home | `zin_volgan_body_destroyed`, Miherta held by the Steward | the road to Miherta, the crown kept, then the Hunt |
| S8 Fifth Age, the Hunt | Miherta retaken, Fornoro sworn, Gialven's routes | the landings in order |

## 13. The Fourth Age tree, focus by focus

Columns: **Prereq / excl** gives prerequisites (`a, b` is AND, `a | b` is OR) and exclusions. **Days** is the duration. **Real reward** lists the substance first and the side bonus last. **Cat** is the substance category. (new) marks a new key. Kept keys keep their icons (K195).

### A. The Wardens' Hall

| Key | Name | Prereq / excl | Days | Real reward (substance first; side last) | Cat |
| --- | --- | --- | ---: | --- | --- |
| wardens_hall | The Wardens' Hall | — | 35 | Opens the balance of power *The Warden's Council* (`set_power_balance`, +0.10) and its category. Event *The High Warden's Council* (zin_mirolon.1, rewired): hear the pass-lords (balance +0.10, passes +5) or the lake towns (balance −0.10, a civilian factory queued in a lake town). | mechanic, event |
| high_wardens_council | The Candidates of the Hall | wardens_hall | 35 | Event chain *The Candidates* (2 events): each side names its candidate (Maeric of Miherta; Taveric of the Ash Stair, proposed). The succession rule of section 5.2 is set; the named candidate of the leading side becomes the heir. | identity, event |
| seats_for_pass_lords | Seats for the Pass-Lords | wardens_hall | 35 | Unlocks *Give a Pass-Lord a Seat* (section 15.3). Side: balance +0.05. | unlock |
| charter_of_the_lake_towns | Charter of the Lake Towns | wardens_hall | 35 | Unlocks *Charter a Lake Town*. Side: balance −0.05. | unlock |
| the_watch_year | The Watch-Year (new; merges the_wardens_law, open_the_muster_rolls, every_hand_a_warden) | seats_for_pass_lords \| charter_of_the_lake_towns | 70 | The Watch-Year becomes a law with three levels and their decisions (section 5.4). | mechanic, unlock |
| elective_crown | The High Warden's Seal | the_watch_year, seats_for_pass_lords; excl warden_assembly | 70 | Government: the High Warden may light the Fire without the Hall (lighting −25 PP) and call the pass companies at war; the pass-lords choose the successor in the Hall Agreed. Spirit *The High Warden's Seal* replaces `warden_kingship`. Balance +0.10. | identity |
| warden_assembly | The Assembly of Wardens | the_watch_year, charter_of_the_lake_towns; excl elective_crown | 70 | Government: a lighting needs the Hall (balance moves 0.10 toward the centre and the cost is paid in stability instead of PP); each lake charter gives double; the whole Hall chooses the successor. Spirit *The Assembly*. Balance −0.10. | identity |
| one_realm_one_watch | One Realm, One Watch | elective_crown \| warden_assembly | 35 | Luminor and Gialven swear into the Hall: both take the march autonomy (lower autonomy; their armies answer Mirolon's call), and unlocks *Call the March*. Fealty +10. | diplomacy, unlock |
| memory_of_the_first_conquest | The Memory of the First Conquest | — | 35 | Event *The Archives of the First Conquest* (zin_mirolon.8, extended): the Hall reads of the conquest, the Bent Years and the Unbending. Opens the pair below. | event |
| the_unbending | The Unbending (new) | memory_of_the_first_conquest; excl the_bent_years_remembered | 35 | Fernal's burning of the tithe-rolls taken as the realm's oath: `zin_mirolon_never_bent` (the Bent Crown can never open; *Terms from Nafeher* is refused without a choice); balance +0.15; resistance +20% in occupied cores. | identity, mechanic |
| the_bent_years_remembered | The Quiet of the Bent Years (new) | memory_of_the_first_conquest; excl the_unbending | 35 | The quiet remembered: balance −0.15; Halia's silent toll can be joined (*Pay the Silent Toll*: Nazerun's galleys keep off Mirolon's coast until CP 15, 10 PP a month); the Bent Crown block may open (section B). | diplomacy, unlock |

### W. The Watch on the Passes

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| watch_on_the_passes | The Watch on the Passes | — | 35 | Opens the categories *The Watch on the Passes* (exists: Send Scouts South, Send Word to Parim) and *The Long Fire* (section 15.2) with its display. | unlock, mechanic |
| counting_the_fires | The Count of Lamps | watch_on_the_passes | 35 | Event *The Count of Lamps*: the ledger of the four false lightings read in the Hall. Publish it to the Oath (Belief +10; Aenor's court laughs louder: its laugh option +20 weight) or keep it (the next false lamp costs half). | event, mechanic |
| scouts_beyond_the_heat | Scouts Beyond the Heat | watch_on_the_passes | 35 | Unlocks the mission *A Season Behind the Veil*. Side: proof +5; veil −3. | unlock |
| scout_masters_school | The Herons | scouts_beyond_the_heat | 70 | Founds the intelligence agency *The Herons* (`create_intelligence_agency`) and recruits Scout-Master Hadric Thorne as its head. | identity, unlock |
| signs_at_the_grave_fields | Signs at the Grave-Fields | counting_the_fires | 35 | Event *Signs at the Grave-Fields* (zin_mirolon.2, extended to three choices): send more scouts (proof +5, veil −3, risk of *Scouts Lost*), show Herez (Herez's tower at full belief; Herez opinion +15), or write it down (proof +3). | event |
| ledger_of_warnings | The Ledger of Warnings | scout_masters_school, signs_at_the_grave_fields | 70 | Sends *Mirolon's Warning* to Parim (`zin_dominion.5`, now reading Belief) and unlocks *Send the Ledger to [Oath member]*. Side: proof +10. | diplomacy, unlock |
| deep_patrols | Deep Patrols | ledger_of_warnings | 35 | Unlocks the Herons' operations *Pierce the Veil* and *Count the Musters*. Side: veil −5. | unlock |
| proof_no_court_can_laugh_at | Proof No Court Can Laugh At | ledger_of_warnings; available: proof ≥ 60 | 70 | Event to every Oath member: Belief is raised to at least 60; *Unheeded Warnings* is removed; the laugh option of `zin_dominion.5` falls to a quarter. | diplomacy, mechanic |
| watch_never_sleeps | The Watch Never Sleeps | deep_patrols \| proof_no_court_can_laugh_at | 35 | When Volgan declares war, every realm on a lit tower gets the Fire's event the same day with Belief +20, and Mirolon is never caught unready. Spirit kept on the side. | mechanic |
| a_stranger_at_the_beacons | A Stranger at the Beacons (new) | watch_on_the_passes; available: the stranger has come to Mirolon (journey flag) | 35 | Event chain *The Stranger at the Beacons* (2 events). Heed him: proof +10, the journey's renown +, and every realm that heeds the stranger takes Belief +10 toward Mirolon. Turn him away: balance +0.05 (the pass-lords trust no outsider) and the journey moves on. | event, diplomacy |

### L. The Long Fire

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_long_fire | The Long Fire (new) | watch_on_the_passes | 35 | Event chain *The Beacon Line* (3 events): the towers surveyed from Luminor to Parim; the keepers' answers decide which towers start lit at full or half belief. Unlocks *Light the Long Fire* and *Relight a Tower*. | mechanic, unlock |
| signal_towers | Two Lamps to Every Tower (moved from Stone on the Passes) | the_long_fire | 35 | The Fire runs the chain in one day; a dark tower can be bridged once per lighting at 25 PP. | mechanic |
| two_lamps | The Beacon-Silver (new) | the_long_fire | 35 | Unlocks the mission *The Beacon-Silver of Luminor* (repeating yearly: pay 50 PP or 300 equipment or Luminor's tower goes dark and the pay quarrel begins). | unlock |
| the_east_pass_tower | The East Pass Tower (new) | the_long_fire | 35 | Event at Nolorim: its pass-wardens keep the tower and grant Mirolon military access, or they ask for silver. Nolorim enters the chain at full belief. | diplomacy |

### K. Kin Across the Sound

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| kin_across_the_sound | Kin Across the Sound (new) | scout_masters_school | 35 | Event chain *The Families of the Knights* (2 events): use the families (unlocks the operation *Turn a Knight* against Gornlur) or send them inland (Volgan's plots in the swamp towns lose their lever: his intrigue against Mirolon at half strength). | event, unlock |
| plots_in_the_swamp_towns | Plots in the Swamp Towns (new) | kin_across_the_sound | 35 | Unlocks *Root Out Nafeher's Friends*. | unlock |
| the_fire_on_the_horn | Fire on the Horn (new) | kin_across_the_sound | 70 | Unlocks the raid *Put Out the Wreckers' Lights* on the Horn (at war only). | unlock |

### S. Stone on the Passes

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| stone_on_the_passes | Stone on the Passes | — | 70 | Unlocks *Raise the Pass Forts* (exists; moved here). Passes +10, which raises the pass forts a level. | unlock, mechanic |
| the_second_gate | The Gates of the Ash Stair (merges quarry_roads, the_first_gate, masons_guild) | stone_on_the_passes | 70 | Unlocks the mission *Ready Before the Storm* (passes 60 before 4A 1754: Mirolon is never caught unready and Volgan's surprise rules fail). Passes +20. | unlock, mechanic |
| the_iron_gate | The Iron Gate | the_second_gate; available: passes ≥ 50 | 70 | Event *The Iron Gate Closed*, sent to Volgan: his AI looks for another road (`zin_volgan_seeks_another_road`: the sea landing or the warrens weigh more), which makes Krittik and the coast matter. Passes +15. | event, mechanic |
| passes_are_shut | The Passes Are Shut | the_iron_gate, fallback_lines; available: passes ≥ 70 | 35 | Hold the Passes needs passes 70 instead of 80. Spirit *The Passes Are Shut* on the side. | mechanic |
| fallback_lines | Sunken Roads and Fallback Lines | the_second_gate | 35 | Unlocks *Prepare the Bridges* before the war: when Volgan takes a pass state, its infrastructure falls by 2 at once (`zin_mirolon_scorch` pre-armed). | unlock |
| captain_of_the_passes | The Captain of the Passes | the_second_gate | 35 | Recruits Captain Ranic Varrow as field marshal; unlocks *Raise the Pass Companies*. | identity, unlock |
| under_the_passes | Under the Passes (new) | stone_on_the_passes | 35 | Event chain *Warrens Under the Passes* (2 events): Krittik's goblins are found digging under the pass-lords' mountains. Opens the pair below. | event |
| the_warren_charter | The Warren Charter (new) | under_the_passes; excl the_pass_lords_hunt | 35 | Event at Krittik: take the charter (Krittik becomes Mirolon's tributary; Volgan's offer of 1755 fails; counter-tunnels give passes +10) or refuse (Mirolon gains a claim on Krittik's state). Balance −0.05. | diplomacy, map |
| the_pass_lords_hunt | The Pass-Lords' Hunt (new) | under_the_passes; excl the_warren_charter | 35 | A claim on Krittik's state and *Hunt the Warrens* (border war). If neither is done before 4A 1755, Volgan buys the warrens: passes −20 at the war. Balance +0.10. | map, unlock |

### M. The March of the Watch

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_march_of_the_watch | The March of the Watch (new) | wardens_hall \| watch_on_the_passes | 35 | Event chain *The Lords of the March* (3 events: Luminor's pay, Fornoro's watch, Gelon's grain). Opens the category *The March of the Watch*. | event, unlock |
| the_outer_watch_sworn | The Outer Watch Sworn (new) | the_march_of_the_watch | 35 | Event at Fornoro: swear as a march lordship (a subject under the march autonomy) or stay a free sworn realm (military access both ways and a shared garrison at Valimon). | map, diplomacy |
| valimons_wall | Valimon's Wall (new) | the_outer_watch_sworn | 35 | Unlocks *Man Valimon's Wall*. | unlock |
| the_watch_levies | The Watch's Levies (new) | the_march_of_the_watch | 35 | Unlocks *Levy the Green Coast* and the mission *Gelon Sworn*. Opens the pair below. | unlock |
| the_grain_seized | Gelon's Granaries (new) | the_watch_levies; excl bread_for_the_watch | 35 | A claim on Gelon's granary state and *Seize Gelon's Granaries* (border war, player-only before CP 15). After a win, Gelon may kneel (event: vassalage). Balance +0.10. | map, unlock |
| bread_for_the_watch | Bread for the Watch (new) | the_watch_levies; excl the_grain_seized | 35 | Treaty event at Gelon: Gelon stops selling grain to Dumoro for the Watch's market (Volgan's strength −5; Mirolon pays 15 PP a month for three years); Gelon becomes a friend of the League or the Oath. Balance −0.10. | diplomacy |
| the_crown_lords | The Crown-Lords (new) | the_march_of_the_watch | 35 | Event chain *Mirodor's Claim* (2 events): Demand Homage (Mirodor becomes a tributary through `zin_pp_men_homage_open`, and its claim stays silent while the crown hangs) or a match with the Mirodor line (realm life: the Fifth Age dispute starts in Mirolon's favour). | diplomacy, identity |
| the_silent_tolls_broken | The Silent Tolls (new) | the_march_of_the_watch | 70 | Event chain at Halia (2 events): defy Nazerun (Halia stops the hidden toll, joins Mirolon's friends, and the galleys answer with raids; Mirolon may send ships, which opens the mission *Guard the Salt Coast*) or keep paying. | diplomacy, event |
| the_petrel_routes | The Petrel Routes (replaces storm_pilots) | the_outer_watch_sworn \| one_realm_one_watch | 35 | Unlocks *Guide a Fleet Through the Belt* (Gialven's wayfinders). Gialven's price is recorded (the Old Coast, Fifth Age). | unlock |
| the_old_bargain | The Old Bargain (new) | the_march_of_the_watch | 35 | Event chain at Mohelin (2 events): agree to a price named later (Mohelin becomes the first exile host; *Into the Swamp* opens; a dependence tie is recorded) or refuse (exile abroad only). | diplomacy |

### V. Voices to the North

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| voices_to_the_north | Voices to the North | — | 35 | Unlocks *Send an Envoy* (targeted at a realm of the chain or of the south: Belief or opinion +). | unlock |
| envoy_to_parim | An Envoy to Parim | voices_to_the_north | 35 | `zin_dominion.5` at Parim, with a new option: pay the beacon-silver again (Aenor −25 PP a year; Parim's tower at full belief; Belief +15). Historically Parim laughs. | diplomacy |
| friendship_with_herez | Friendship with Herez | voices_to_the_north | 35 | Event at Herez (zin_mirolon.3): Herez stands with Mirolon (opinion +25; Herez's tower at full belief) or answers to Parim. | diplomacy |
| southern_marches_pact | The Southern Marches Pact | friendship_with_herez | 35 | Event at Herez (zin_mirolon.5): Herez will send men when the storm comes (its AI sends volunteers and joins on a true lighting). | diplomacy |
| free_realms_of_the_ember_lands | The Free Realms of the South | voices_to_the_north | 35 | Event to Olen, Halia, Gelon, Mirodor, Bennen, Mencnon, Fornoro and Vengaron, where they exist (zin_mirolon.4): stand with the wardens or keep their own counsel. The Ember Lands' corrupted realms are not invited. | diplomacy |
| ask_the_lost_cause | Ask the Golden Cause (merges through_the_concord_doors) | envoy_to_parim; excl warden_league | 35 | Event at Aenor (zin_mirolon.6): admitted (honorary member, 1,000 arms, *The Oath's Backing*) or laughed at. Mirolon stays in the Oath. | diplomacy |
| warden_league | The Wardens' League (merges league_musters) | free_realms_of_the_ember_lands; excl ask_the_lost_cause | 35 | Mirolon leaves the Oath of Parim and founds *The Wardens' League* (`create_faction_from_template`), inviting every friend of the wardens; League members always receive the Fire from Miherta. | diplomacy |
| a_wall_of_realms | A Wall of Realms | ask_the_lost_cause \| warden_league | 35 | Oath road: Aenor's AI calls the Oath into Mirolon's war at Belief 50 instead of 70. League road: the League's rules set (`set_faction_rule`: every member called on a true lighting). | diplomacy |
| appeal_to_gala | An Appeal to Gala (merges what_the_elves_remember) | southern_marches_pact | 35 | Event at the Gala Elves (zin_mirolon.7): rangers sent by their own choice (500 arms and a ranger general; never an army, despite the Refusal) or the old answer. | diplomacy |
| the_north_listens | The North Listens | a_wall_of_realms; available: proof ≥ 75 | 35 | `zin_dominion.5` with the guarantee option ×3; Gathering Dark +3. | diplomacy |

### C. Lake and Coast

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| lake_and_coast | Lake and Coast | — | 35 | Unlocks the MIO *The Lake Forges of Miherta* (arms and siege equipment, on the `zin_workshop_*` pattern). Side: a civilian factory. | unlock |
| parim_bankers | Loans from Parim's Bankers | lake_and_coast; excl own_coin | 35 | Two civilian factories now and the mission *Repay the Houses* (730 days, 300 PP or 2 factories' work). Failure: Belief at Parim −20 and the Houses' footholds +1 in Mirolon. | unlock, diplomacy |
| own_coin | Mirolon's Own Coin | lake_and_coast; excl parim_bankers | 35 | Unlocks *Strike the Beacon-Silver*: the towers of Luminor and Herez are paid from Mirolon's own coin. Spirit on the side. | unlock |
| siege_granaries | Granaries Against the Siege | parim_bankers \| own_coin | 35 | Unlocks the mission *Fill the Granaries*: when it is done, the pass states and Miherta ignore supply loss for 180 days at war. | unlock |
| mencnons_charts | Mencnon's Charts (new) | lake_and_coast | 35 | Event at Mencnon: buy the only safe course along the Sea of Deaths (100 PP); Mirolon's fleets cross it without attrition, and the Fifth Age landings gain a bonus. | diplomacy |

### T. The Storm Comes

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_storm_comes | The Storm Comes | — ; available: at war with Volgan | 14 | The true lighting of the Long Fire (section 5.1): the chain answers by Belief. Event *The Storm Comes* (zin_mirolon.10). | mechanic, event |
| last_stand_at_the_passes | The Last Stand at the Passes | the_storm_comes; excl into_the_swamp, the_exile_court | 14 | No exile; *The Last Stand*; Hold the Passes threshold −10. If Mirolon falls, *Terms from Nafeher* comes at once. | mechanic |
| into_the_swamp | Into the Swamp (new) | the_storm_comes; available: the Old Bargain agreed; excl last_stand_at_the_passes, the_exile_court | 14 | On capitulation Mirolon becomes a government in exile in Mohelin (`become_exiled_in`) and takes the cosmetic tag *Mirolon in the Swamp*; the swamp block H opens. | identity |
| the_exile_court | The Exile Court | the_storm_comes; excl last_stand_at_the_passes, into_the_swamp | 14 | `zin_mirolon_exile_ready`: exile in Herez, Aenor or the Gala Elves (the mechanic). | identity |
| burn_the_bridges | Burn the Bridges | last_stand_at_the_passes \| into_the_swamp | 14 | `zin_mirolon_scorch` on every pass state Volgan reaches. | map |
| hold_every_stone | Hold Every Stone | the_storm_comes | 21 | The mission *Hold Every Stone* (365 days: no pass state lost), which sets `zin_mirolon_holds` (the march stalls). | unlock, mechanic |
| evacuate_the_lake_towns | Evacuate the Lake Towns | into_the_swamp \| the_exile_court | 21 | The lake towns' people go north: Volgan's strength gain on taking Miherta is halved; refugees reach Herez and Nolorim (world activity); 10,000 manpower kept for the exile. | mechanic |
| the_passes_held | The Passes Held | burn_the_bridges, hold_every_stone; available: `zin_mirolon_holds` | 35 | News event (zin_mirolon.9). Volgan must seek another road (sea or warrens), and Belief +30 in every realm. | event, diplomacy |
| hope_from_the_north | Hope from the North | the_passes_held \| the_hidden_mirolon | 35 | Available on news from the north or the body broken. Unlocks *Mirolon Rises Again*; the hosts that answered the Fire may be called again. | unlock |

### H. The Hidden Mirolon

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_hidden_mirolon | The Hidden Mirolon | hold_every_stone \| the_court_abroad \| the_swamp_government; available: occupied | 35 | Opens the category *The Hidden Mirolon* (section 15.5). | unlock |
| the_court_abroad | The Court Abroad | evacuate_the_lake_towns; available: a government in exile | 35 | Unlocks *Petition the Host* (volunteers and exile divisions). Side: legitimacy +10. | unlock |
| the_swamp_government | The Swamp Government (new) | into_the_swamp; available: exiled in Mohelin | 35 | The swamp government governs the swamp's edge: it unlocks *The Herons' Night* from the swamp and *Keep a Beacon Lit*. Mohelin's price grows (the tie). | identity, unlock |
| the_salt_graves | The Salt Graves (new) | the_hidden_mirolon; available: Halia defied the tolls | 35 | Mirolon's dead are salted as Halia salts its own: Volgan's grave musters in Mirolon's states give half (Volgan mechanic §3). | mechanic |

### B. The Bent Crown (conditional, parentless)

Opens when the Quiet Hall's crisis fires, when *The Quiet of the Bent Years* is taken and Mirolon stands alone against Volgan, or when Mirolon falls after a last stand. Never with `zin_mirolon_never_bent`.

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| envoys_from_nafeher | Envoys from Nafeher (new) | — (conditional) | 14 | Event chain *Terms from Nafeher* (2 events): kneel (Mirolon becomes a client crown of Volgan, leaves the Oath or the League, and is not invaded) or refuse (`zin_mirolon_never_bent`; balance +0.20). | diplomacy, identity |
| the_bent_crown | The Bent Crown (new) | envoys_from_nafeher; available: kneeled | 35 | Cosmetic tag *The Bent Crown*. The toll-gate again: Mirolon collects Volgan's tolls on the passes (+0.3 PP a day) and pays the grave-tithe (manpower to Volgan each year). | identity |
| the_second_unbending | The Second Unbending (new) | the_bent_crown; available: the body broken, or Volgan at war with three great powers | 35 | The tithe-rolls burned again: Mirolon leaves its subjecthood (independence by event, or a war for it), the tag goes, and `zin_mirolon_never_bent` is set. | identity, map |

### R. Mirolon Rises Again

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| mirolon_rises_again | Mirolon Rises Again | hope_from_the_north; available: `zin_volgan_body_destroyed` | 35 | `zin_mirolon_restore` with the split of section 10: the swamp and the lake towns come back (cores and states by the Steward's release, or a war goal on them); the Fifth Age tree loads at the age turn. Event zin_mirolon.11. | map, identity |

**Why this size:** 79 Fourth Age focuses against 83 today. The old tree spent 40 focuses on factories, spirits and experience; those are cut (section 18). The count stays near the old one because Mirolon gains four kinds of content it lacked: the march (expansion and quarrels with eight named neighbours), the Long Fire (its own mechanic), the Hall (government and succession), and the fall with its three ways and the Bent Crown. Each focus carries one deed; nothing was added to fill a row.

## 14. The Fifth Age tree (`mirolon_fifth`), focus by focus (proposed)

| Key | Name | Prereq / excl, branch | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_watch_after_the_storm | The Watch After the Storm | — (shared) | 35 | Event chain *The Count of the Dead* (2 events); opens the category *The Mending of the Watch* (missions *Raise [lake town]*). | event, unlock |
| the_beacon_silver_question | The Beacon-Silver Question | the_watch_after_the_storm | 35 | Event: keep paying Luminor (it stays a march lordship) or stop (Luminor released free: *Luminor Free*). | map, diplomacy |
| the_salt_coast | The Salt Coast | the_watch_after_the_storm | 35 | Back Halia's Salt League (Halia, Bennen and Mirodor as one salt coast; trade pacts) or oppose it (Bennen's harbour courted; a claim on Bennen). | diplomacy, map |
| the_road_to_miherta | The Road to Miherta | the_watch_after_the_storm; branch I | 70 | War goal on the Steward for Miherta and the pass states, or the Steward's terms event (he gives them up if Nazerun is in the Wars of the Empty Gate). | map |
| the_old_price_paid | The Old Price Paid | the_road_to_miherta; branch I; available: the Old Bargain stands | 35 | Mohelin names its price (the peoples' lane's event): a swamp state ceded, a hostage heir, or a century of guarding the swamp's edge; the tie is closed. | map, diplomacy |
| miherta_retaken | Miherta Retaken | the_road_to_miherta; available: Miherta owned | 35 | `zin_fa_miherta_retaken` (CP 32); the capital returns; *Mirolon in the Swamp* ends. | identity, map |
| the_crown_in_the_tower | The Crown in the Tower | miherta_retaken | 35 | Opens the one-way decision *Take Down the Crown* and the pair below. | unlock |
| the_crown_kept | A Watch Still Needed | the_crown_in_the_tower; excl the_lake_kingdom | 35 | The crown stays hung (historical): the Watch-Year stays, the Hunt opens at full Belief. | identity, unlock |
| the_lake_kingdom | The Lake-Kingdom of Miherta | the_crown_in_the_tower; excl the_crown_kept; available: Belief ≥ 50 | 70 | Government change: the High Warden is crowned; cosmetic tag *The Lake-Kingdom of Miherta*; the elective custom becomes a crown by blood; Mirodor contests it. | identity |
| the_crown_disputed | The Crown Disputed | the_lake_kingdom | 70 | Crisis *Mirodor's Claim* (3 events: a pretender, a match, a plot in the Beacon Hall): Mirodor in union by the match, Mirodor's state taken by border war, or Mirodor's pretender crowned in Miherta (the ruler changes). | map, identity |
| the_lake_march | The Lake-March | the_crown_disputed \| the_crown_kept; available: Luminor and Gelon subjects or allies | 70 | Unlocks the formable decision *Proclaim the Lake-March* (Mirolon, Luminor and Gelon under one crown). | identity, unlock |
| carry_the_war_south | The Ember Hunt (kept key) | miherta_retaken \| the_unbroken_watch; branch II | 35 | Event *The Hunt Called*: the League's volunteers, Dunelaeth and Brekund's miners join (F09); opens the category *The Ember Hunt* with one mission per landing. | diplomacy, unlock |
| from_valimon | From Valimon | carry_the_war_south; available: Fornoro a subject or ally | 35 | Valimon becomes the Hunt's port (naval base and the petrel routes across the belt). | map |
| landing_on_the_horn | The Landing on the Horn | from_valimon | 70 | War goal on the Horn; mission *Hold the Horn* (365 days). | map |
| the_fall_of_gornlur | The Fall of Gornlur | landing_on_the_horn | 70 | War goal on Gornlur (CP 36). On victory: annex, or *Gornlur Free* under a turned knight (release, if *Turn a Knight* succeeded). | map, identity |
| oxurs_tower | Oxur's Tower | the_fall_of_gornlur | 70 | War goal on Oxur's tower state; event: burn Elzon's library or carry its books to the Wardens' archive (a research gain and a lasting risk event). | map, event |
| the_book_of_names | The Book of Names | oxurs_tower | 70 | Noquis's book of names: carry it to Sevaron or keep it. Dra's oarsmen and Dum's thralls are cut out of the ring (both released from Nazerun). | map |
| the_old_coast_restored | The Old Coast Restored | landing_on_the_horn | 35 | Gialven's price: Dumoro's shore facing Gialven is transferred to Gialven, or kept (Gialven's trust broken). | map |
| the_siege_of_nafeher | The Siege of Nafeher | the_book_of_names | 105 | War goal on Nazerun's seat; on victory `zin_fa_gate_broken` (CP 37) and the event *What the Hunters Found*, with choices and no answer. | map, event |
| a_watch_for_the_ages | A Watch for the Ages (kept key) | the_siege_of_nafeher \| the_crown_kept | 70 | The Watch kept (the Long Fire stays, with Belief as the realm's standing) or laid down (the Watch-Year ends; the crown may come down later). | identity |
| the_unbroken_watch | The Unbroken Watch | — (conditional: `zin_mirolon_holds`) | 35 | No debt to Mohelin; the Hunt may begin in 4A 1761; Belief +20. | unlock |
| the_long_night | The Long Night | — (conditional: Children of Volgan) | 35 | The swamp holds as the Unbowed: the mission *The Swamp Holds* (5 years); the Herons' war on Volgan's client crowns (raids and operations). | unlock, mechanic |
| the_unbowed | The Unbowed | the_long_night | 70 | Faction goal with the realms that never knelt (the Weald, the Wall, the North): the League or a new league of the Unbowed. | diplomacy |
| the_tithe_rolls_burned | The Tithe-Rolls Burned | — (conditional: the Bent Crown stands) | 35 | The Second Unbending of the Fifth Age, or the toll-gate kept as a client crown that pays. | identity, map |
| the_lamp_on_the_beacons | The Lamp on the Beacons | — (conditional: the Ashen Throne) | 35 | Event: the beacons become the Lamp's (Mirolon a Sworn Realm of the Kingdom of Light) or stay Mirolon's (the Lamp's war goal on Mirolon). | identity, diplomacy |
| the_thunder_salt | The Thunder Salt | the_watch_after_the_storm; available: date > 1790.1.1; Dolon's forges held by Mirolon or a League member | 70 | Special project *The Thunder Salt* (F18), with Brekund's miners paid through the dwarves' ledger. | unlock |
| the_first_say | The First Say | the_thunder_salt | 35 | Unlocks *Keep the Salt Secret*, *Share the Salt* (League members) and *Sell the Salt*. | unlock |
| the_last_lighting | The Last Lighting | the_watch_after_the_storm; available: date > 1792.1.1 and the Second Gathering begun | 35 | The Fire lit for F19: every realm the chain reaches answers by a Belief built over the whole game. | mechanic, event |

28 focuses. They carry six outcomes and three late beats; each outcome block holds only what its story needs.

## 15. Decisions and missions (built with the tree)

Costs are custom costs with one affordability test. No action has more than four spendable cost types.

### 15.1 The Watch on the Passes (`zin_dominion_mirolon_watch`, exists)

| Decision (id) | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| Send Scouts South (exists) | watch_on_the_passes | — | 25 PP | proof +5 (doubled below veil 50), veil −3; *Scouts Lost* at veil 70 or more | 90 d | always |
| Send Word to Parim (exists) | watch_on_the_passes | proof ≥ 25 | 50 PP | `zin_dominion.5`, now weighted by Belief as well | 365 d | as today |
| `zin_mirolon_season_behind_veil` A Season Behind the Veil (mission) | scouts_beyond_the_heat | veil < 80 | 25 PP, 1,000 manpower | 120 days; success when the scouts return (veil below 70 at the end): proof +15, veil −10; failure: the scouts are lost, proof +2 | 365 d | when proof < 60 |
| `zin_mirolon_send_ledger` Send the Ledger to [Oath member] | ledger_of_warnings | target in the Oath or the chain | 50 PP | event at the target: send arms (500), guarantee for a year, or set it aside; Belief +5 with that target either way | 180 d per target | Herez, Nolorim first |
| `zin_mirolon_root_out` Root Out Nafeher's Friends | plots_in_the_swamp_towns | a state with Volgan's plot flag | 35 PP | the plot ends, compliance +10, veil +2 (Volgan learns he is watched) | 120 d per state | always |

### 15.2 The Long Fire (new; with its display)

| Decision (id) | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| `zin_mirolon_light_fire` Light the Long Fire | the_long_fire | not at war with Volgan | 50 PP (balance-adjusted, section 5.2) | section 5.1; the 180-day test | 365 d | section 12 |
| `zin_mirolon_relight_tower` Relight [tower] | the_long_fire | the tower dark; its keeper's opinion ≥ 0, or Mirolon controls it | 50 PP or 300 equipment | the tower is lit again | 90 d per tower | always |
| `zin_mirolon_beacon_silver` The Beacon-Silver of Luminor (mission, yearly) | two_lamps | Luminor a subject | 50 PP or 300 equipment | paid: Luminor's tower stays lit, Luminor's opinion +5; unpaid: the tower goes dark and the pay quarrel event fires | yearly | always pays |
| `zin_mirolon_strike_silver` Strike the Beacon-Silver | own_coin | — | 100 PP | Herez's and Luminor's towers are kept a year without payment from others | 365 d | when Parim laughed |
| `zin_mirolon_keep_beacon` Keep a Beacon Lit | the_swamp_government | occupied | 25 PP, 500 manpower | one tower is kept lit in secret: the chain still reaches past Miherta | 180 d | always |

### 15.3 The Warden's Council (new, with the balance of power)

| Decision (id) | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| `zin_mirolon_pass_seat` Give a Pass-Lord a Seat | seats_for_pass_lords | target: a pass state, not a lordship | 50 PP | `zin_pp_men_grant_lordship`; passes +5; balance +0.05 | 120 d | pass-lord AI |
| `zin_mirolon_lake_charter` Charter a Lake Town | charter_of_the_lake_towns | target: a lake state | 50 PP | a civilian factory queued; the town's levy owed (manpower at war); balance −0.05 | 120 d | lake AI |
| `zin_mirolon_watch_kept` / `_shortened` / `_doubled` The Watch-Year | the_watch_year | the current level differs | 75 PP; the doubled level needs war, or proof ≥ 50 | the Watch-Year changes (section 5.4); shortened balance −0.05, doubled +0.05 | 180 d | doubled at war |
| `zin_mirolon_pass_companies` Raise the Pass Companies | captain_of_the_passes | at most 3 times | 2,000 manpower, 500 arms | two pass-warden divisions in the pass states; balance +0.05 | 180 d | when Volgan's strength ≥ 60 |
| `zin_mirolon_call_march` Call the March | one_realm_one_watch | at war | 25 PP | Luminor's and Gialven's armies join Mirolon's wars; Fornoro's too if sworn | — | at war |

### 15.4 The March of the Watch (new)

| Decision (id) | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| `zin_mirolon_levy_green` Levy the Green Coast | the_watch_levies | Gelon free | 25 PP | event at Gelon: pay (Mirolon −10% consumer goods for 180 days; one step of the mission) or refuse (opinion −20; Gelon sells more to Dumoro: Volgan's strength +2) | 180 d | when Gelon's opinion < 0 |
| `zin_mirolon_gelon_sworn` Gelon Sworn (mission) | the_watch_levies | — | — | when Gelon has paid three times, Gelon offers vassalage (event) | 1,095 d | — |
| `zin_mirolon_seize_granaries` Seize Gelon's Granaries | the_grain_seized | not at war; before CP 15 the player only | 25 army XP, 25 PP | border war over Gelon's granary state (`zin_pp_border_war`). Win: the state, and Gelon may kneel. Lose: Gelon claims a lake state and joins Volgan's tributary friends | — | free course, Unbending Hall |
| `zin_mirolon_hunt_warrens` Hunt the Warrens | the_pass_lords_hunt | not at war; before CP 15 the player only | 25 army XP | border war over Krittik's state. Win: the state, the warrens flooded (warren depth 0). Lose: Krittik's goblins open a pass to Volgan when he comes | — | free course |
| `zin_mirolon_valimon` Man Valimon's Wall | valimons_wall | Fornoro a subject or friend | 1 division in Valimon's state | while manned: proof +3 a month (cap 75), Gornlur's raids on Fornoro fail half the time, and Dumoro's fleet is seen (the naval surprise fails) | — | always |
| `zin_mirolon_petrel_fleet` Guide a Fleet Through the Belt | the_petrel_routes | Gialven a subject or friend | 25 navy XP | one fleet crosses the storm belt for 90 days without the belt's attrition | 180 d | at war or in the Hunt |

### 15.5 The Hidden Mirolon (new)

| Decision (id) | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| `zin_mirolon_raise_towns` Raise the Lake Towns | the_hidden_mirolon | target: an occupied core | 50 PP | resistance +20 and compliance −10 in the target (`add_resistance`, `add_compliance`) | 90 d per state | always |
| `zin_mirolon_herons_night` The Herons' Night | the_swamp_government | target: an occupied core with a garrison | 25 PP, 500 manpower | the garrison's divisions take 20% strength damage (`damage_units`) and resistance +10 | 60 d | always |
| `zin_mirolon_smuggle_young` Smuggle Out the Young | the_hidden_mirolon | occupied cores | 25 PP | 3,000 manpower to the exile | 120 d | always |
| `zin_mirolon_petition_host` Petition the Host | the_court_abroad | a government in exile | 50 PP | event at the host: volunteers, or the host equips one exile division | 180 d | always |

### 15.6 The Herons (operations, new) [docs: `common/operations/_documentation` and vanilla operations]

| Operation | Unlocked by | Target | Effect |
| --- | --- | --- | --- |
| Pierce the Veil | deep_patrols | Volgan | veil −10, proof +8 |
| Count the Musters | deep_patrols | Volgan | proof +10; Volgan's strength shown to Mirolon's friends (Belief +5 in the chain) |
| Turn a Knight | kin_across_the_sound | Gornlur | a Dark Knight defects (a general for Mirolon, proposed), Gornlur loses a division; sets `zin_mirolon_knight_turned` for *Gornlur Free* |

### 15.7 Missions

| Mission | Unlocked by | Duration | Success | Failure |
| --- | --- | --- | --- | --- |
| Ready Before the Storm | the_second_gate | until 4A 1754.1.1 | passes ≥ 60: never caught unready | none |
| Hold Every Stone | hold_every_stone | 365 d at war | no pass state lost: `zin_mirolon_holds` | none |
| Fill the Granaries | siege_granaries | 365 d | 2 factories' work spent: siege supply for 180 days | none |
| Repay the Houses | parim_bankers | 730 d | 300 PP paid | Belief at Parim −20; footholds +1 |
| Guard the Salt Coast | the_silent_tolls_broken | 365 d | a fleet off Halia: the galley raids end | Halia goes back to paying |

### 15.8 The Fifth Age categories (proposed)

- **The Mending of the Watch:** the mission family *Raise [lake town]* (infrastructure, factories and compliance in each ruined state, 365 days each).
- **The Hung Crown:** *Take Down the Crown* (one-way; Belief ≥ 50; the Gate broken or 4A 1765 passed) and *Proclaim the Lake-March* (Mirolon, Luminor and Gelon held or subject; Luminor annexed, Gelon by union; the cosmetic tag and flag of the Lake-March; 100 PP).
- **The Ember Hunt:** one mission per landing (the Horn, Gornlur, Oxur's tower, Nafeher), *Free [thrall realm]* (Dra, Dum), and *Call the League's Volunteers*.
- **The Thunder Salt:** *Keep the Salt Secret* (operations to guard it), *Share the Salt* (League members get the special project at half cost) and *Sell the Salt* (300 PP and an ally's opinion +50; the secret spreads).

## 16. Counts per route

All counts are maximums. "n" means one per target through a decision. Strict share counts a focus whose main effect passes section 3; meter-only focuses are counted as substantive only where section 4 says the meter drives play (S: forts and Hold the Passes).

| Route | Focuses | Strict share | Claims | Cores | War goals and border wars | Subjects made | Identity changes | Decisions, missions and operations unlocked |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| R1 the Watch, the Fire and the Kin (W, L, K) | 17 | 100% | 0 | 0 | 0 (a raid at war) | 0 | 1 (the Herons) | 12 (2 missions, 3 operations, 1 raid) |
| R2 the Warden's Council (A) | 11 | 100% | 0 | 0 | 0 | 0 (2 march subjects tightened) | 4 (Seal or Assembly; the candidates; the Unbending; the quiet) | 8 |
| R3 Stone on the Passes (S) | 9 | 100% (3 by the passes meter) | 1 (Krittik) | 0 | 1 border war | 1 (Krittik, chartered) | 1 (Varrow) | 5 (1 mission) |
| R4 the March (M) | 10 | 100% | 1 (Gelon) | 0 | 1 border war | up to 3 (Fornoro, Gelon, Mirodor) | 1 (the Mirodor match) | 7 (2 missions) |
| R5 Voices (V) | 10 | 100% | 0 | 0 | 0 | 0 | 0 (a faction founded or kept) | 1 |
| R6 Lake and Coast (C) | 5 | 100% | 0 | 0 | 0 | 0 | 0 | 4 (1 MIO, 2 missions) |
| R7 the Storm and the Hidden Mirolon (T, H) | 13 | 100% | 0 | 0 | 0 | 0 | 2 (in the swamp; the exile) | 6 (1 mission) |
| R8 the Bent Crown (B) | 3 | 100% | 0 | 0 | 0 or 1 (independence) | Mirolon itself a client | 2 | 0 |
| R9 Rises Again (R) | 1 | 100% | 0 | the swamp and lake towns | 0 or 1 | 0 | 0 | 0 |
| Fifth Age shared | 6 | 100% | 1 (Bennen) | every raised state | 0 | Luminor released or kept | 0 | 6 + 1 special project |
| Fifth Age I (home and the crown) | 8 | 100% | 0 | Miherta and the passes | 1 + 1 border war | 1 (Mirodor in union) | 3 (Miherta's capital; the Lake-Kingdom; the Lake-March) | 2 |
| Fifth Age II (the Hunt) | 9 | 100% | 4 | 0 | 4 | 0 (3 releases: Dra, Dum, Gornlur Free) | 2 (Gornlur Free; the Watch's end) | 6 |
| Fifth Age III to VI | 5 | 100% | 0 | 0 | 0 to 1 | 0 | 3 | 2 |

**How the meters drive play:** Belief decides who comes to Mirolon's war and how many divisions it gets; the Count of Lamps caps Belief for the rest of the game; passes decide whether the march north is stalled; the Warden's Council decides the succession, the prices and the two crises.

## 17. Layout intent (K189 method, 42-column cap)

Seven routes open at the start (the Hall, the Memory, the Watch, Stone, the March, Voices, Lake and Coast). The plan lays them in two bands, with the war blocks centred under the routes they fight for.

| Block | Columns | Rows | Notes |
| --- | --- | --- | --- |
| A The Wardens' Hall | 0 to 6 | 0 to 4 | root at 3; seats at 1, charter at 5; the Watch-Year centred; Seal and Assembly side by side; One Realm on row 4 |
| A' The Memory | 8 | 0 to 2 | one column with its exclusive pair at 7 and 9 on row 2 |
| W The Watch | 11 to 15 | 0 to 5 | root at 13; the stranger at 15 on row 1 |
| L The Long Fire | 17 to 19 | 1 to 3 | hangs from the Watch's root by a short bar |
| K Kin Across the Sound | 11 to 15 | 6 to 8 | under the Herons |
| S Stone on the Passes | 21 to 25 | 0 to 5 | root at 23; Krittik's pair at 21 and 25 on row 2 |
| M The March | 27 to 33 | 0 to 3 | root at 30; four lanes (Fornoro, Gelon, Mirodor and Halia, Mohelin) |
| V Voices to the North | 35 to 41 | 0 to 5 | root at 38; Parim, the free south and Herez lanes |
| C Lake and Coast | 27 to 31 | 5 to 7 | under the March, the shortest top route |
| T The Storm Comes | 17 to 25 | 7 to 11 | parentless; root at 21; the three-way choice at 17, 21 and 25 |
| H The Hidden Mirolon | 17 to 25 | 12 to 14 | under the Storm |
| B The Bent Crown | 0 to 4 | 6 to 8 | conditional, under the Hall by its matter |
| R Rises Again | 21 | 15 | centred under the Storm |

- **Width:** 42 columns (x 0 to 41), the major cap. **Depth:** 16 rows.
- **Fifth Age tree:** the shared block on the top band at 14 to 26; I at 0 to 12; II at 28 to 41; III to VI as conditional blocks under the shared block; the late beats (the Thunder Salt, the last lighting) at the bottom centre.

The builder uses `hoi4.focus_rewrite` for the complete new route plan, then `hoi4.focus_inspect` and `hoi4.focus_render` until the verdict is pass and the picture reads by the game's routing. Tests and specs that pin positions (`focus_major_b.test.mjs`) move in the same change.

## 18. Cut, merged and kept

| Old focus | Fate | Why |
| --- | --- | --- |
| lake_fisheries, coast_harbours, trade_with_the_north, coastal_watch_towers, forest_timber, arms_of_the_lake, war_footing | cut; the industry goes into the MIO and the side bonuses | buildings and spirits only |
| storm_pilots | replaced by the_petrel_routes | experience and research only; Gialven's wayfinders are the real story |
| chronicles_of_the_alliance, songs_of_the_occupied_years, never_again | cut, folded into the archives event and the Unbending | experience, stability and war support |
| what_the_elves_remember | merged into appeal_to_gala | a flag and political power |
| the_wardens_law, open_the_muster_rolls, every_hand_a_warden | merged into the_watch_year | popularity, manpower and a spirit |
| mirolon_forests, last_free_realm | cut | spirits and war support |
| quarry_roads, the_first_gate, masons_guild | merged into the_second_gate | infrastructure and meter only |
| signal_towers | moved to the Long Fire | the towers are the Fire's |
| through_the_concord_doors, league_musters | merged into ask_the_lost_cause and warden_league | duplicates |
| army_of_the_passes, pass_warden_companies, levies_of_the_lake_towns, doctrine_of_the_narrows, rangers_of_the_forests, fire_against_the_dead, arms_from_the_lake_forges | cut; the army lives in the Watch-Year, the pass companies and Varrow | experience, manpower and spirits |
| rebuild_the_gates, bury_the_dead_of_two_ages, the_free_south | moved to the Fifth Age tree as the Mending | the return belongs to the Fifth Age |
| carry_the_war_south, a_watch_for_the_ages | kept keys, moved to the Fifth Age tree (the Hunt and the Watch's end) | the Hunt is F09 |
| Kept and reworked | the Hall, the Watch, Stone on the Passes, Voices, the Storm, the exile, the Hidden Mirolon, Mirolon Rises Again | each now carries a real reward |

Spirits that go with the cut focuses: `lake_fisheries_spirit`, `occupied_years_remembered`, `lake_charter`, `forest_rangers`, `masons_guild_spirit`, `league_musters_spirit`, `lake_levies`, `narrows_doctrine`, `fire_against_dead`, `every_hand`. The start spirits `long_watch` and `unheeded_warnings` stay.

## 19. Achievement hooks (owner answer 287; real deeds only)

| Name idea | Deed (the player's own act) | Condition it reads | Difficulty |
| --- | --- | --- | --- |
| The Fire Believed | Light the Fire truly with Belief 70 or more, so that Parim, Herez and Nolorim all send men | true lamp count ≥ 1; the three answers sent | very hard |
| No False Lamp | Reach Rainwake 4A 1755 without a false lighting, with Belief 60 or more | false count still 4; Belief; date | hard |
| The Passes Held | Hold every pass state for a year of war | `zin_mirolon_holds` | very hard |
| The Warrens Kept Faith | Charter Krittik and keep Volgan from buying the warrens | the charter; Krittik not in Volgan's war | medium |
| Bread for the Watch | Make Gelon stop selling to Dumoro by treaty, without a war | the treaty flag; no war with Gelon | medium |
| The Swamp Remembers | Govern from the Great Swamp and retake Miherta | exiled in Mohelin; `zin_fa_miherta_retaken` | hard |
| A Knight Comes Home | Turn a Dark Knight and free Gornlur under him | `zin_mirolon_knight_turned`; Gornlur Free | hard |
| The Gate Broken | Lead the Hunt to the Gate of Nafeher before 4A 1776 | `zin_fa_gate_broken` by Mirolon's war; date | very hard |
| The Crown Worn | Take down the hung crown, win the dispute with Mirodor, and proclaim the Lake-March | the three flags | very hard |
| The Second Unbending | Kneel as the Bent Crown and break it again | the Bent Crown then `zin_mirolon_never_bent` | hard |
| The First Say | Hold the Dolon forges when the Thunder Salt is made, and keep the secret to 1800 | the project done; the secret kept | very hard |
| The Last Lighting | Light the Fire for the Second Gathering and have every League member answer | the last lighting; all answers sent | hard |

## 20. Open questions for the owner (lead decisions, 28 November 2026)

The lead approved the plan under answer 286 and took all three recommendations as lead decisions, which go to the owner for his morning review. Each stays proposed until he answers.

1. **Where does Mirolon's government go when Volgan takes Miherta in 4A 1755?** The mechanic sends it abroad (Herez, Aenor or Gala); the lore has it go into the Great Swamp as in the First Age. **Lead decision (recommended):** into the swamp, under Mohelin's old bargain, when Mirolon has made the bargain; otherwise abroad, as the mechanic has it.
2. **When the body breaks, does the Steward let all of Mirolon go (1757 to 1758), or only the swamp and the lake towns, keeping Miherta and the passes until Mirolon retakes them in 4A 1761 (F05)?** **Lead decision (recommended):** the split. It joins the mechanic to F05 and gives the Fifth Age's first years a real war of return.
3. **May the hung crown come down before Volgan's body breaks?** **Lead decision (recommended):** no. It is a one-way decision of the Fifth Age, open only after Miherta is retaken, and never taken on the historical course.

## 21. Asset needs (listed, not produced)

- **Focus badges:** paused until the reworked trees exist (answer 287). Kept focuses keep their icons (K195). New badges are needed for 30 new Fourth Age focuses (and the four renamed ones where the old icon no longer fits) and 28 Fifth Age focuses. Motifs:
  - the Long Fire: a beacon chain along a coast; a ledger of small lamps; the beacon-silver; the East Pass tower;
  - the Hall: two benches facing; the High Warden's seal; a burned tithe-roll; a quiet lake town;
  - the march: Valimon's wall, a sheaf under a seal, a hung crown with a second claimant's hand, a salt pan, petrel routes tattooed on an arm, a reed-serpent's coil round a key;
  - the war: a swamp heron in reeds, a dark knight's helm turned, the Horn's wreckers' lights put out;
  - the Fifth Age: the crown taken down, the Lake-March's three marks, the Gate of Nafeher, the Thunder Salt.
- **Decision icons:** about 35 new; category icons for *The Long Fire*, *The Warden's Council*, *The March of the Watch*, *The Hidden Mirolon*, *The Mending of the Watch*, *The Hung Crown*, *The Ember Hunt* and *The Thunder Salt*.
- **Scripted GUI:** a concept picture of the whole *Long Fire* panel first: five towers along a drawn coast, the Belief bar, the Count of Lamps; all generated (no code art).
- **Balance of power:** the Lake Towns and Pass-Lords side icons and the five range icons.
- **Agency:** the emblem of *The Herons*.
- **Event pictures:** The Beacon Line, The Long Fire Is Lit, The Count of Lamps, The Candidates, The Lords of the March, Mirodor's Claim, The Silent Tolls, The Old Bargain, Warrens Under the Passes, The Families of the Knights, The Stranger at the Beacons, The Iron Gate Closed, Envoys from Nafeher, Into the Swamp, The Herons' Night, The Road to Miherta, The Crown in the Tower, The Hunt Called, The Landing on the Horn, Oxur's Tower, What the Hunters Found (news), The Thunder Salt. The Ember Lands' scenes show no plain men or women (answer 272).
- **Flags:** Mirolon in the Swamp, the Lake-Kingdom of Miherta, the Lake-March, the Bent Crown, Gornlur Free (checked against the flags lane's families).
- **Portraits** (men drawn directly, answer 285): Taveric of the Ash Stair, the turned Dark Knight (a corrupted man, so the whole-figure route of answer 266 if he is no longer a plain man), Mohelin's envoy (reed-serpent, whole-figure route), and the High Warden under roster v2 (Morvan) if the joint apply keeps him.

## 22. Feasibility and the build notes that matter

**Engine evidence:**
- [docs] (installed `effects_documentation.md` and `common/*/_documentation.md`): `set_power_balance`, `add_power_balance_value`, `remove_power_balance`, `create_intelligence_agency`, `start_border_war`, `become_exiled_in`, `create_faction_from_template`, `leave_faction`, `set_faction_rule`, `give_guarantee`, `give_military_access`, `send_equipment`, `add_resistance`, `add_compliance`, `damage_units`, `set_cosmetic_tag`, `load_focus_tree`, special projects and raids.
- [vanilla-confirmed 1.19.4.1]: balance of power (`common/bop/SWI.txt`), government in exile by focus (`common/national_focus/switzerland.txt`, `philippines.txt`; `events/MUN_Czechoslovakia.txt`), `load_focus_tree` (`events/LAR_Spain.txt`).
- [unverified]: whether native raids may run outside a war (the Horn raid is limited to war for that reason); whether a custom march autonomy exists in the diplomacy spec.

**Gate change:** the same as Aenor's plan §22 (`tools/content/checks/focus_substance.mjs` must read the new systems and count `create_intelligence_agency`, `set_power_balance`, `start_border_war`, `become_exiled_in`, `leave_faction` and `set_faction_rule`). Add `mirolon` and `mirolon_fifth` to `data/focus_substance.json` in the same change.

**Coordination and moved semantics:**
- The Volgan mechanic: `zin_dominion.5` reads Belief; `zin_dominion.24` gains Mohelin as the first host (question 1); `zin_dominion.19` gets the split (question 2); `zin_volgan_seeks_another_road` is a new flag for Volgan's AI; *Silence the Watchers* may also darken the East Pass tower.
- The journey spec: a flag for the stranger's arrival at Mirolon.
- The world lane: the five tower states and the Great Swamp states are named by place, never by state id; the map import resolves them.
- The current court names the High Warden Mirena; roster v2's T3 makes the ruler Morvan of the house of Albrel in the joint apply. The tree names no ruler in focus text.

**MCP routes required:**
- focus: inspect, render and rewrite before and after, for both trees;
- weights: `hoi4_ai_probability_auditor`, the scenarios of section 12, and `analysis: "compare"`;
- the Long Fire display: `hoi4.gui_inspect` and `hoi4.gui_render` under `hoi4-scripted-gui`;
- the Thunder Salt: `hoi4.system_inspect` with `kind: special_project`;
- the Herons: `hoi4.system_inspect` with `kind: operation`; the Horn raid with `kind: raid`.

## 23. Promotion and prior plans

- **No unresolved addendum for this tree exists.** The layout pass `docs/plans/focus_layout/mirolon_k189.md` is implemented; this plan replaces its blocks.
- **On the lead's approval (answer 286):**
  - fold sections 1 to 13 and 15 to 19 into a rewrite of `docs/specs/05_focus_trees/major/mirolon.md`;
  - section 5.1 becomes `docs/specs/04_mechanics/mirolon_long_fire.md`;
  - sections 5.2 to 5.4 join that spec;
  - the Volgan mechanic's changes (section 22) go into `volgan_southern_dominion.md`;
  - section 14 and section 15.8 become `docs/specs/05_focus_trees/major/mirolon_fifth.md`, marked proposed until the owner approves the Fifth Age batch (answer 275);
  - section 11's requests go to the peoples' lane (`men.md`, `gwyrrith.md`, `goblins.md`).
- **Disposition:** approved by the lead (28 November 2026); queued for the focus lane after Aenor. Promotion to the specs above follows the build.
