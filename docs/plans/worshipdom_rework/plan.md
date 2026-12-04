# The Worshipdom: the focus-tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (built after Goldoroth (the last major)); its lore stays proposed. Written 28 November 2026 by the lore lane, to the brief `docs/plans/major_rework/brief.md` with Aenor's plan as the pattern and the approved Mirolon to Volgan plans as the next examples. It is plan-only: no gameplay file, spec or tree was edited. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*.

**The secret binds every word the player can read.** This plan names Afrit and the Hidden Council because it is a design document. The tree's public faces never do before `zin_afrit_revealed` (decisions D1 to D7 of the current spec; the Afrit mechanic's text secrecy rules). Every focus name, description, effect tooltip and spirit name stays mask-safe. Private events go out only through the tree-declared hidden wrappers. No public text names Einar before `zin_einar_named`; the public faces say "the stranger" even after it.

**Rules applied:** owner answers 273 to 275, 281 and 282, 284, 286 and 287, as in Aenor's plan; K119 (Ailar's escape from the Nether into the Magical Lands); K138 (Aurevan wants Aenor broken into many crowns so that he can unite men himself); K139, K140 and K143 (the Golden King dies on the death clock's 4A 1755 floor; the 1750 crowning left the canon; the Kingdom of Light, the Auric, and what follows after Aurevan); K155 and K158 (the Auric star; the Kingdom of Light flies the Worshipdom's flag); the lead's ruling that the Kingdom of Light is the Worshipdom by cosmetic tag (WOR).

**Base material:** the realm file `docs/world/realms/magical_lands.md` (the Worshipdom, Zilmora, Kaeraleth and the elven council; its question 3); the mechanic `docs/specs/04_mechanics/afrit_hidden_council.md` (seats, veil, plot, footholds, artifacts, graces, the thief, the voyage, the reveal); the Kingdom of Light, the Lamp, the promises and the mutual silence in `docs/aenor_fall.md` (T4, T4b, T4c, T6, T6b); Aenor's approved plan `docs/plans/aenor_rework/plan.md`; the current spec `docs/specs/05_focus_trees/major/worshipdom.md`; the court in `tools/content/data/world/characters/magical_lands.json` (Ilvane, Corvel, Kessarion, Ossar, Sevrin); the Fifth Age proposal (F04 the Unlit, F07 the Lamp's Heirs); the approved Noris, Stabilo, Gala and Lerendor plans where they touch the Houses and the East.

**MCP baseline:** `node tools/content/checks/focus_substance.mjs --tree zin_worshipdom`, strict substance by route: the Hermitage 31%, the Houses 35%, the Seat of Whispers (with the Dominion of the East) 54%, the Seat of Seals (with the Kingdom, the Viceroy and the Ashen Throne) 87%, the Seat of Censers 70%, the Seat of Relics 64%: about 59% by focus count. The tree has 116 focuses on 32 columns. The Seals route's 41 "subjects" are the Sworn Realms of the proclamation. `hoi4.focus_inspect` and `hoi4.focus_render` are to be taken by the builder before the rewrite.

**Three corrections to the current tree.**

1. **The retired crowning.** K143 retired `zin_aurevan_crowned` and `zin_afrit_crown_aurevan` (`docs/aenor_fall.md` T4). The spec's branches G, H, U and I still read the flag in `available` (*First of His Name*, *Roads to the Dawn*, *Cast Off the Mask*). The rework reads `zin_kingdom_of_light` everywhere the crown was read, and *The Seals Will Pass* commits the hub to the proclamation, not to a crown.
2. **The regicide's date.** *The Mistfall Vigil* is weighted "historical: done by Rainwake 1750". K143 puts the King's death on the death clock's floor in the spring of 4A 1755 (`start.clockBase` 2617 days, death floor 1755.4.1). The rework times the Seals branch to the clock.
3. **The Lamp is not in the tree.** The Lamp's offers, the four promises, the Temples Turned and the mutual silence (T4b, T4c) are Council decisions the tree never strengthens or opens. The rework makes the Houses and the Whispers the branches that open and sharpen them, and gives the mutual silence a focus.

Two names in the current tree are also out of date: *Houses Across the Sea* gives a foothold to "Gunwaith", which is Gunwyn (answer 15), and the Kingdom's eastern seat is Stravio (F07; the East Lands file), which the tree never names.

---

## 1. What the tree is for

### The player's problem on 1 Thaw 4A 1748

The Worshipdom is a temple-state of the Deliverer in the Zilin Hills: 3 states, seat Lenlakron, the pilgrim town round the hostels and the one oven, about 110,000. It is Light, a sanctuary, ruled in public by Aurevan the Deliverer, with the Hostel kept by Abbot Corlen. In truth it is the visible hub of a council that has no clear dominion and networks everywhere.

- **It holds almost no land and needs none yet.** Its value is in the pilgrims, couriers, confessors and healers it shelters.
- **Its work is patient and must stay unseen.** Every foothold, every seat raised and every plot step costs veil if it is seen. A focus tree is readable from day one, so every step must look like charity.
- **Its aim is not Aenor's crown.** Aurevan wants Aenor broken into many small crowns, so that he can unite men himself (K138). The Golden King must die on the clock, and the Kingdom of Light must be proclaimed over the pieces.
- **It has a brother to fear.** If word from the Lands of the Sun comes late, the stranger reaches Glo first.
- **History.** The patient game runs from 1748 to 1755: footholds in every court, the Long Courtship of the East, the Lamp offered to Leimon, Eronola and Freshon, and the plot against the King. The King dies on the 1755 floor and the Kingdom of Light is proclaimed. The court kneels and is annexed, and the capital moves to Parim. The hub reaches Yeldenne first and is wounded. Afrit abandons Aenor and becomes King of the East, and the reveal turns the Worshipdom Shadow. He returns, casts the stranger down, and dies in the palace after his artifacts are stripped. Ilvane leads the hills again.

### The big choices

1. **Where to spend the Houses:** the Middle Lands' realms of men (the Lamp), the East (the reserve seat), the North and the West (ears and grudges), or the Lands of the Sun (word of the brother).
2. **Strike or stay the hand:** kill the King on the clock, keep him as a living mask (the Gilded Viceroy), or crown a pliant heir.
3. **How to rule the Kingdom of Light:** stand in Parim, or keep the roads to the dawn open.
4. **The relics:** attune them, send the thief, seek Glo, prepare the ambush, ward the palace.
5. **When to unmask:** never, or when the crown, the four artifacts and the Censers make the mask a cage.
6. **After Afrit (Fifth Age):** the Rolls of the Hostel, the Penance, the Unlit, and the See of the Lamp at Stravio.

## 2. Lore basis

| Element | Status |
| --- | --- |
| Afrit is worshipped as the Deliverer; ordinary people do not know the name; he rules Aenor through priests, relief houses and councillors; he murders the Golden King; he reaches Yeldenne first and is wounded; he becomes an eastern king; he returns, casts Einar down, and dies in the palace; the Necklace of the Abyss; the Ashen Throne ending | established |
| The King's death on the 1755 floor; the Kingdom of Light; the Auric; the Lamp's aftermath | established (K139, K140, K143) |
| Aurevan wants Aenor broken into many crowns | established (K138) |
| Ailar's escape from the Nether into the Magical Lands | established (K119) |
| The hermit of 4A 1520 and the bread of 4A 1523 | K68 |
| The Worshipdom in the Zilin Hills; the four seats; the Houses; Merovan; Sevrin; the three lesser artifacts; the Jubilee | vault proposals |
| The Hermit's Loaf, the Fen Crossings, the Rolls of the Hostel, the Deed of Stravio, every focus, decision and number below | **proposed** |

## 3. Rules for the whole tree

- **Strict substance**, as in Aenor's plan §3. Footholds count as a meter that drives play (section 4): they gate the Lamp's offers, the eastern kneeling, Hear Confession and the purges.
- **The two faces stay.** Every focus has a public face. A focus that touches the plot has a true face that shows only after `zin_afrit_revealed`.
- **Peace at the start.** No focus available on 1 Thaw 4A 1748 touches a war. War goals appear only in the Dominion of the East, the Kingdom's stand in Parim and the Ashen Throne.
- **Every late-branch focus also requires not `zin_afrit_dead`**, as today. The Fifth Age tree loads on his death.
- **Never stated as history:** which eastern kings knelt; Merovan's fate; Sevrin's fate; where the private refuge lies.

## 4. The meters and how each drives play

| Meter | Drives |
| --- | --- |
| **Footholds** (`zin_footholds`, per realm) | The Lamp's offer (4, or 3 after a kept promise); the eastern kneeling (`zin_afrit.51`); Hear Confession; Call In a Debt; how deep a purge cuts. |
| **The veil** (`zin_afrit_veil`) | The reveal; the cost of every seen hand; the mutual silence's price. |
| **The four seats** (Whispers, Seals, Censers, Relics) | Which Council decisions open; the voluntary unmasking; the graces. |
| **The plot** (`zin_afrit_regicide_plot`) | The Mistfall Vigil at 80; the proclamation. |
| **Temple Favour** (`zin_council_influence`, Aenor's) | At 50 or more at the proclamation, the court kneels and is annexed. |
| **Artifacts and graces** | The palace wards; the Ashen Throne's readiness. |
| **The pact debt** (`global.zin_afrit_pact_debt`) | The Nether's price; speaking the name. |

## 5. The Worshipdom's own mechanics

The Council's verbs exist (the Afrit mechanic and T4 to T4c). The rework adds two Fourth Age hooks and one Fifth Age mechanic, and binds the tree to all of them.

### 5.1 The Hermit's Loaf (unique, proposed)

**Premise:** the hermit fed every traveller before he asked the stranger's name (K68). The Houses' first rule is the same.

- **Feeding the displaced:** each refugee wave anywhere in Aoaz (the world-activity spec's refugee and migration pressure) that the Worshipdom answers with the decision *Feed the Travellers* (25 PP; once per wave) raises its footholds by 1 in the homeland the refugees came from, and by 1 in the realm that sheltered them.
- **Famine is an opportunity:** a realm below 40% stability or in famine accepts *Bread of the Houses* (T4b) at half cost.
- **The cost:** each feeding is seen charity (veil +1). A realm that later learns the name (the reveal) counts the bread as a debt or a lie, and its opinion swings by 20 either way, by its faith.

### 5.2 The Fen Crossings (unique, with Zilmora, proposed)

**Premise:** Zilmora's ferrymen carry the pilgrim road over the Zilin Fens, and the Worshipdom fed them in the famine of 4A 1523; they owe it still.

- **The debt** (`zin_wsd_zilmora_debt`, 0 to 100, start 60): the ferrymen's gratitude and fear.
- **Call In the Fen Debt** (the existing *Call In a Debt*, on Zilmora): at 60 or more, Zilmora becomes a tributary (the Sworn Realm autonomy after the proclamation; before it, a quiet `puppet` by event with a mask-safe tooltip, "The reed-men pledge their crossings to the Hostel"). The Worshipdom's realm reaches its 6-state target (the realm file's Zilin Fens).
- **Closing the crossings:** a Zilmora that refuses or breaks away closes the crossings, which cuts the couriers to the south (Seat of Whispers decisions +50% cost) until it is answered.

### 5.3 The Rolls of the Hostel (Fifth Age, proposed)

After Afrit's death the courier rolls name the Council's agents in every court. Whoever holds them chooses: burn them (mercy; the Edict of Mercy's spirit), give them to the crowns (trials, F04), or keep them (the Unlit's strength). The rolls are a value per region (the footholds that remain), and the choice changes every crown's opinion and the Unlit's cells.

## 6. Route families

### R1. The Hermitage (block A)

**Premise:** the temple-state's own face. **Payoff:** the Hermit's Loaf; the elves' roads; the Fen Crossings and Zilmora's pledge; the Deliverer's Peace.

### R2. The Houses of the First Light (block B)

**Premise:** charity as a network. **Payoff:** footholds in every land; the Lamp's offers; Bread of the Houses; the famine stores; the debts; the caps.

### R3. The Seat of Whispers (block C)

**Premise:** couriers, confessors and the East. **Payoff:** Hear Confession; Silence a Dissenter; Wake an Old Quarrel; the eastern reserve; early word of the brother.

### R4. The Seat of Seals (block D)

**Premise:** the court and the clock. **Exclusive choices:** strike or stay the hand; the proclamation or a pliant heir. **Payoff:** Temple Favour; the plot; the Mistfall Vigil on the clock.

### R5. The Seat of Censers (block E)

**Premise:** the public face of worship. **Payoff:** the veil bought back; the Thousand Oaths; the scholars quieted; the proclamation's welcome.

### R6. The Seat of Relics (block F)

**Premise:** the artifacts, the thief and the hunt. **Payoff:** attunements and graces; the Necklace; Glo sought; the ambush; the wound hidden; the palace warded; the mutual silence.

### R7. The Kingdom of Light (block G)

**Premise:** one realm of men under the One God. **Exclusive choice:** stand in Parim, or the roads to the dawn. **Payoff:** the Sworn Realms; the promises; the impostor denounced.

### R8. The Gilded Viceroy (block K)

**Premise:** the King lives on as a mask. **Payoff:** Aenor a Sworn Realm with its King kneeling.

### R9. The Dominion of the East (block H)

**Premise:** the reserve seat becomes a kingdom. **Payoff:** the King of the East; the Deed of Stravio; the refusers' war; the host; the return.

### R10. Unmasked and the Ashen Throne (blocks U, I)

**Premise:** open worship and fear; the endgame. **Payoff:** the Faithful's risings; the Houses fortified; Lord of All Aoaz; the Ashen Throne.

### R11. The Fifth Age tree (`worshipdom_fifth`)

The Temple in the Hills: the Rolls, the Penance, the Unlit, the See of the Lamp, and the elves' debate (section 10).

## 7. Every way the Worshipdom grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| Footholds (the network as reach) | every land: the Middle Lands, the North, the West, the East, the islands, the Lands of the Sun | block B; *Feed the Travellers* |
| A tributary by debt | Zilmora (3 states, the Zilin Fens) | *The Fen Crossings* |
| Realms pledged to the Lamp | realms of men of the Middle Lands with 4 footholds (Leimon, Eronola and Freshon on the historical path) | *Offer the Lamp* (T4b), sharpened by block B |
| Annexation at the proclamation | Aenor, if the court kneels (Temple Favour 50 or more, or the Faithful rule); capital to Parim | block G |
| Sworn Realms | every Lamp-pledged realm when the Kingdom stands; Aenor as viceroy (block K) | blocks G, K |
| A seat by deed | Stravio, the town the temple-bank holds by its deed (the East Lands file) | *The Deed of Stravio* |
| Subjects by kneeling | the eastern courts that kneel to the King of the East | block H |
| War goals | the eastern refuser with the most states; the Magical Forest (free and ashen only); the Middle Lands at Lord of All Aoaz | blocks H, I |
| Identities | the Kingdom of Light; the Dominion of the East; the Ashen Throne; the Unlit Hills or the Penitent Hostel (Fifth Age); the See of the Lamp | sections 13 and 14 |

## 8. Conflicts short of war (answer 284)

- **Footholds and purges:** a court that finds a House purges it; the Houses fortified answer.
- **Confessors and couriers:** a confession heard; a dissenter silenced; a courier taken.
- **A plot against a king:** the vigil; the physician's hand; the tasters silenced; the plot exposed (Aenor's plan).
- **Old quarrels woken** (T4b): a quiet grudge pair heated; the hand seen one time in five.
- **The Lamp offered and refused**; temples turned; the old faith kept for the turn back.
- **Roads closed:** the elves close their roads after the reveal; Zilmora closes the crossings.
- **The Nether's price** (T4c): paid or deferred; the name spoken.

## 9. Hooks into existing mechanics

| Mechanic | The tree drives it by |
| --- | --- |
| The Hidden Council (`afrit_hidden_council.md`) | seats, veil, footholds, plot, artifacts, graces, the thief, the voyage, the reveal, the eastern acceptance, the return, as today; every `zin_aurevan_crowned` read becomes `zin_kingdom_of_light` |
| The Fall of Aenor (`aenor_fall.md` T4 to T6b) | the proclamation; the Lamp, the promises and the Temples Turned; the mutual silence and the flight; the Seal-Keeper's counsel; the viceroy |
| Aenor's plan | Temple Favour; the death clock; *One Faith, One Realm*; Merovan's arrest; the viceroy's block V; *The King's War* against the Worshipdom |
| Einar's journey | word from the Lands of the Sun; Yeldenne; the impostor; the cliff (`zin_einar.110`); the palace stages |
| The eastern kings, Noris and Stabilo plans | the Long Courtship; the King of the East; the Upturned Diadem of the crowns that refused; Stravio |
| Gala plan | *Houses Under the Sun*: footholds among the Gala, and word of the brother |
| Lerendor and Gunwyn plans | *Ears in Sonargur*; *Houses Across the Sea*; the West's grudge line answering the proclamation (`zin_west.15`) |
| The elves (Magical Forest plan) | *Friends Among the Elves*; the roads closed after the reveal; *Drive Out the Temple* (Fifth Age) |
| World activity | refugee waves (the Hermit's Loaf); the faith crisis form (F04) |

### Flags other systems read

The old tree set these flags, and the Council's decisions, scripted effects and events, the Einar journey, the Fall of Aenor events and the AI strategies read them; the build keeps each, set by the focus named.
No flag is dropped, because the Hidden Council reads every one.
Where the old focus is merged or renamed, the flag moves to the kept focus that carries its reward.
The first six rows are global flags (`zin_afrit_*`, `zin_light_viceroy`); the rest are country flags of the Worshipdom.

| Flag | Set by | Read by |
| --- | --- | --- |
| `zin_afrit_impostor_denounced` | `denounce_the_impostor` (Denounce the Impostor) | the Einar journey's palace events and the Aenor path and chronicle triggers: the stranger's warnings are weaker in Lamp realms |
| `zin_afrit_kingdom_behind_throne` | `long_live_the_golden_king` (Keep the Golden King) | the proclamation's tooltip, the Aenor court, the Council's effects and the endings: the kingdom runs behind the living King's throne |
| `zin_afrit_lost_cause_watched` | `patrons_of_the_lost_cause` (Watch the Golden Cause) | Aenor's court effects: the Cause's moves are seen |
| `zin_afrit_scholars_bought` | `endow_the_genealogists` (Quiet the Scholars) | the reign events: the stranger's proof of blood is harder |
| `zin_afrit_stand_in_parim` | `parim_shall_not_fall` (Stand in Parim) | the Einar journey's palace decisions, the Council's effects and the Aenor path triggers: the Ashen Throne's stand path |
| `zin_light_viceroy` | `a_kingdom_without_war` (The King Kneels) | the Council's effects: the Kingdom of Light proclaimed with the living King as viceroy |
| `zin_worshipdom_whispers_open` | `seat_of_whispers` (The Seat of Whispers) | *Wake an Old Quarrel* opens |
| `zin_worshipdom_houses_open` | `houses_of_the_first_light` (The Houses of the First Light) | *Open a House* and *Bread of the Houses* open |
| `zin_worshipdom_cap4` | `debts_of_gratitude` (Debts of Gratitude), which merges the Great Almonry; the plan's only cap step before `houses_without_number` | the foothold cap abroad: 4 |
| `zin_worshipdom_cap5` | `houses_without_number` (Houses Without Number), which merges the Great Almonry | the foothold cap abroad: 5 |
| `zin_worshipdom_debts` | `debts_of_gratitude` (Debts of Gratitude) | *Call In a Debt*: the stronger version |
| `zin_worshipdom_famine_stores` | `debts_of_gratitude` (Debts of Gratitude), which merges the famine stores and gives *Open the Famine Stores* | *Open the Famine Stores* opens |
| `zin_worshipdom_confessors` | `confessors_abroad` (Confessors at Foreign Courts) | *Hear Confession*: the cheaper version; the AI strategy plans that name the focus |
| `zin_worshipdom_quiet_hands` | `the_quiet_hands` (The Silent Knives) | *Silence a Dissenter* opens |
| `zin_worshipdom_western_ears` | `the_whisper_network` (The Whisper Network), which merges merchants' gossip | the word from the Lands of the Sun: 15 days sooner |
| `zin_worshipdom_early_warning` | `the_whisper_network` (The Whisper Network) | the word from the Lands of the Sun: a further 15 days sooner, which together make the 30 days the focus gives |
| `zin_worshipdom_eastern_chapter` | `the_eastern_chapter` (The Eastern Branch) | the foothold cap in East Lands realms: +1 |
| `zin_worshipdom_eastern_reserve` | `the_long_courtship` (The Long Courtship) | the foothold cap in East Lands realms: 5 |
| `zin_worshipdom_roads_east` | `the_light_in_the_east` (The Light in the East), which carries the old Roads to the Dawn reward of footholds in 4 East Lands realms and eastern acceptance +20% | the eastern kneeling chance: +20 |
| `zin_worshipdom_seals_counsel` | `seat_of_seals` (The Seat of Seals) | the Aenor story events: the Seal-Keeper's counsel options |
| `zin_worshipdom_merovan` | `counsel_for_the_chancellor` (Merovan's Seals) | *Steer the Court* opens |
| `zin_worshipdom_merovan_charge` | `the_chancellors_charge` (The Chancellor's Charge) | the northern voyage: the realm Aurevan rules loses no stability while he is away, because Merovan governs |
| `zin_worshipdom_stay_hand` | `pray_for_patience` (Stay the Hand) | the plot's weighting (the stayed hand) and the Council story events |
| `zin_worshipdom_commit_crown` | `the_seals_will_pass` (Commit to the Kingdom) | the Council story events that offer the crown's commitment: they are skipped once it is made |
| `zin_worshipdom_commit_heir` | `a_pliant_heir` (A Pliant Heir) | the Council story events that offer the heir's commitment: they are skipped once it is made |
| `zin_worshipdom_proclamation_ready` | `chosen_of_the_one_god` (A God for an Empty Throne), the old `a_god_for_an_empty_throne` renamed in the plan's table | the Council mechanic's record that the proclamation's welcome is prepared (spec only) |
| `zin_worshipdom_oaths_renewed` | `renew_the_thousand_oaths` (Renew the Thousand Oaths) | the Crown of Witnesses' graces doubled in the realm Aurevan rules; the plot cost −10 |
| `zin_worshipdom_edicts_unc` | `keepers_of_the_crown` (Keepers of the Crown) | the Royal Edicts without the crown (Edict of Arms, of the Faithful, of the Temple Treasury, of Summons) |
| `zin_worshipdom_edicts_of_arms` | `blessing_the_hosts_of_light` (Blessing the Hosts of Light), which merges the royal army's oaths and gives *Edict of Arms* | *Edict of Arms* opens |
| `zin_worshipdom_faithful_rise` | `the_faithful_rise` (The Faithful Rise) | *Raise the Faithful* opens |
| `zin_worshipdom_houses_fortified` | `every_house_a_fortress` (Every House a Fortress) | the purge: a house loses 1 foothold, never below 2, instead of all |
| `zin_worshipdom_palace_wards` | `wards_of_the_palace` (Wards of the Palace) | each palace stage: the stranger's side −10%; the palace-wards idea |
| `zin_worshipdom_palace_wards_2` | `the_gods_palace` (The God's Palace) | each palace stage: the stranger's side a further −5% |
| `zin_worshipdom_thief` | `the_unending_thief` (The Unending Thief), which merges the errands | *Send the Thief* opens, with Sevrin hired |
| `zin_worshipdom_cold_maps` | `the_ambush_prepared` (The Ambush Prepared), which merges ships and maps | the northern voyage: 30 days instead of 60 |
| `zin_worshipdom_ships_ready` | `the_ambush_prepared` (The Ambush Prepared), which merges ships and maps | the Einar journey's ambush strength: +1 |
| `zin_worshipdom_hunters` | `the_ambush_prepared` (The Ambush Prepared), which merges ships and maps; with ships it makes the focus's ambush strength +2 | the Einar journey's ambush strength: +1; the AI strategy plans, which name the old Hunters on the Ice focus and name this one |

## 10. The Fifth Age continuation (proposed; the owner approves it in batches, answer 275)

**How it loads:** on `zin_afrit_dead` a hidden event loads `worshipdom_fifth` (`load_focus_tree`, `keep_completed = no`) for the realm that holds Lenlakron. If Afrit survives (the Ashen Throne ending), the tree's conditional *The Ashen Age* opens instead. Under HISTORICAL no Fifth Age checkpoint is forced until the owner approves it.

- **Ilvane Leads Again** (from CP 25): the High Confessor seeks peace with every enemy that does not hold the valleys; the Dominion's eastern clients break away (F07).
- **The Rolls of the Hostel** (section 5.3): burn, give or keep.
- **The Penance of Sevaron** (4A 1766, the historical course, proposed): Abbot Corlen's party opens the Hostel's rolls and keeps the bread; the Hostel becomes a Penitent House under the elves' watch; Ilvane's Unlit go underground into the courier roads.
- **The Unlit** (F04, 1761 to 1770): the Unlit say the Deliverer was betrayed and the Reckoning is near; their cells are found by witch-finders or not; in tracing them the crowns find the Quiet School (4A 1767).
- **The See of the Lamp** (F07): the Kingdom's eastern seat at Stravio becomes the Unlit's eastern see, or one governor holds the eastern realm together as an Unlit kingdom from Stravio.
- **Drive Out the Temple:** the elven council debates it; if it carries, the valleys go to Zilmora and the hostels to the council's keeping.
- **Other endings:** the Ashen Throne (Afrit survives): the Ashen Age, a Shadow realm over Aoaz with the Houses as its offices.

## 11. Hooks into the peoples' systems

The Worshipdom's people is men (`men.md`), but it has no lords, no lordships and no Great Court: the Council is its court.

**Request to the peoples' lane:** the men's Courts and Fealty should not run its fealty, lordships or Great Court on the Worshipdom (or on the Kingdom of Light while the Worshipdom holds the tag); the Council's seats take that place. The men's *Swear Homage* should read the Sworn Realm tie of the Kingdom of Light, so a Lamp-pledged realm is not also asked to swear homage elsewhere.

| Hook | Used by |
| --- | --- |
| `zin_pp_men_homage_open` | not used by the hub; the Sworn Realms of the Kingdom take its place |
| the men's realm life (a disputed crown, a regency) | read by the Seals: a regency raises the plot and Temple Favour |

## 12. AI

**Route weights by campaign state** (in words; the auditor sets the numbers):

- **Historical:** the Hermitage and the Houses first (1748); the Seat of Seals (second focus) and the Eastern Chapter (1749); the Lamp offered to Leimon, Eronola and Freshon (1750 to 1754, with Bread of the Houses and the Peace of the Lamp); the patrons of the Golden Cause watched; the Censers' veil; the relics attuned and the Necklace woken by 1752; Glo sought after the brother is known; the Mistfall Vigil on the clock's floor (the spring of 1755); the proclamation, with the court kneeling; the impostor denounced; the Light in the East; King of the East; the reveal; the return; the field before Parim.
- **Never under HISTORICAL:** *Pray for Patience*, *Long Live the Golden King*, *A Pliant Heir*, *Parim Shall Not Fall*, *Strike the Magical Lands*, a voluntary unmasking before the reveal.
- **Under the rule DORMANT** (the patient branch): stay the hand; the Gilded Viceroy; never proclaim.
- **The veil:** the Censers' focuses weigh ×3 below 50.
- **Fifth Age:** the Rolls burned, the Penance of Sevaron, the Unlit underground (historical).

**Named scenarios:** S1 historical start (the Hermitage, the Houses, the Seals); S2 the Lamp (1752: three offers made); S3 the clock (1755: the Vigil; the proclamation; the court kneels); S4 the rule DORMANT (the viceroy); S5 the brother known (the relics' hunt ×5); S6 the reveal (the Unmasked branch; the East); S7 the Ashen Throne ready; S8 Fifth Age, the Rolls.

## 13. The Fourth Age tree, focus by focus

Columns as in Aenor's plan §13. Names are "public / *true*" where a focus has a true face. (new) marks a new key. Private events go out through hidden wrappers, as today.

### A. The Hermitage

| Key | Name (public / *true*) | Prereq / excl | Days | Real reward (substance first; side last) | Cat |
| --- | --- | --- | ---: | --- | --- |
| zilin_hermitage | The Hermitage of Zilin | — | 35 | `zin_worshipdom.1`; opens *The Hermit's Loaf* (section 5.1; *Feed the Travellers*). | unlock, event |
| the_open_door | The Open Door (merges the healers) | zilin_hermitage | 35 | `zin_worshipdom.2`; every guest fed raises the footholds in his homeland (the Loaf's yield doubled for a year). | mechanic |
| friends_among_the_elves | Friends Among the Elves | zilin_hermitage | 35 | `zin_worshipdom.3` to the Magical Forest: the pilgrim roads through the elven woods opened by treaty (the Houses may open in elven realms) or closed. | diplomacy |
| the_fen_crossings | The Ferrymen's Debt (new) | the_open_door | 35 | Opens *The Fen Crossings* (section 5.2): Zilmora's debt shown; *Call In the Fen Debt*. | unlock, map |
| the_deliverers_peace | The Deliverer's Peace (merges the hills' guard and wardens) | friends_among_the_elves \| the_fen_crossings | 70 | The sanctuary's stance kept: no realm's AI targets the Worshipdom while the veil is 50 or more and it is at peace; the Hermitage Guard (2 divisions). | diplomacy |

### B. The Houses of the First Light

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| houses_of_the_first_light | The Houses of the First Light (merges grain and physicians) | — | 70 | *Open a House* and *Bread of the Houses*; footholds +1 in 8 Middle Lands realms below 3; Selen +1. | unlock, mechanic |
| hospitals_of_parim | The Hospitals of Parim | houses_of_the_first_light | 35 | Aenor's Temple Favour +5. | mechanic |
| keepers_of_the_birth_rolls | Keepers of the Birth Rolls | houses_of_the_first_light | 70 | *Hear Confession* −25%; Whispers +1; *Blood of the First Men* (T4b) opens: claimants and crowned realms +1 more foothold. | unlock |
| houses_in_the_north | Houses in the North and the Isles (merges the islands) | keepers_of_the_birth_rolls | 70 | Footholds in the North Lands (5 realms), Lerendor +1, and the islands (Triton's and the South, 7 realms). | mechanic |
| houses_across_the_sea | Houses Across the Sea | hospitals_of_parim | 70 | Footholds in the West Lands (5 realms), Gunwyn +1, Girdon +1. | mechanic |
| houses_on_the_caravan_roads | Houses on the Caravan Roads | houses_of_the_first_light | 70 | Footholds in the East Lands (6 realms below 4). | mechanic |
| houses_under_the_sun | Houses Under the Sun | houses_across_the_sea | 35 | Footholds in the Lands of the Sun; the Gala +1 (word of the brother in time). | mechanic |
| the_lamp_offered | The Lamp in Every Window (new) | hospitals_of_parim \| keepers_of_the_birth_rolls | 35 | *Offer the Lamp* from 3 footholds (2 after a kept promise); each kneeling gives a further foothold to its neighbours. | unlock, map |
| debts_of_gratitude | Debts of Gratitude (merges the famine stores) | houses_on_the_caravan_roads \| houses_under_the_sun | 35 | *Call In a Debt* and *Open the Famine Stores*. | unlock |
| houses_without_number | Houses Without Number (merges the great almonry) | the_lamp_offered \| debts_of_gratitude | 70 | Footholds abroad may reach 5; *Houses Without Number*. | mechanic |

### C. The Seat of Whispers

| Key | Name (public / *true*) | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| seat_of_whispers | The Couriers' Chapter / *The Seat of Whispers* | — | 35 | Whispers +1; Corvel may be hired. | mechanic |
| confessors_abroad | Confessors at Foreign Courts | seat_of_whispers | 35 | *Hear Confession*; Whispers +1. | unlock |
| pilgrims_at_every_gate | Pilgrims at Every Gate / *Ears in Sonargur and Miherta* (merges both) | seat_of_whispers | 35 | Lerendor and Mirolon +1 foothold each; private events `zin_worshipdom.4` and `.5`. | mechanic, event |
| the_quiet_hands | Hands of Mercy / *The Silent Knives* (merges the ledger) | confessors_abroad | 35 | *Silence a Dissenter*; veil +3. | unlock |
| an_old_quarrel | Peacemakers of the Houses / *Wake an Old Quarrel* (new) | pilgrims_at_every_gate | 35 | *Wake an Old Quarrel* (T4b) at half cost and with the hand seen one time in eight, not five. | unlock |
| the_eastern_chapter | The Eastern Chapter / *The Eastern Branch* (merges the gifts) | confessors_abroad | 70 | Footholds in 4 East Lands realms; the eastern chapter flag; Kessarion leads it (secret). | mechanic |
| the_long_courtship | The Long Courtship | the_eastern_chapter | 70 | Footholds in 10 East Lands realms (3 to 5); the eastern reserve. | mechanic |
| the_whisper_network | The Pilgrim Network / *The Whisper Network* (merges merchants' gossip and every road) | the_quiet_hands \| an_old_quarrel | 70 | Word from the Lands of the Sun 30 days sooner; `zin_afrit.30` fires; Whispers +1. | mechanic |

### D. The Seat of Seals

| Key | Name (public / *true*) | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| seat_of_seals | Friends at the Golden Court / *The Seat of Seals* | — | 35 | Seals +1; Temple Favour +3; the Seal-Keeper's counsel (T6b). | mechanic |
| counsel_for_the_chancellor | Counsel for the Chancellor / *Merovan's Seals* (merges ministers) | seat_of_seals | 35 | *Steer the Court*; Seals +1; Temple Favour +5; private event `zin_worshipdom.6`. | unlock |
| buy_the_offices | Purchase of Offices / *Buy the Offices He Sells* (merges the king's appetite) | seat_of_seals | 35 | Temple Favour +5; court corruption +5; −50 PP. | mechanic |
| patrons_of_the_lost_cause | Patrons of the Golden Cause / *Watch the Golden Cause* | counsel_for_the_chancellor | 35 | `zin_afrit_lost_cause_watched` (the Cause's moves seen); veil +5. | mechanic |
| the_councils_verdict | Prayers for the King / *The Council's Verdict* | counsel_for_the_chancellor and buy_the_offices | 35 | Private `zin_afrit.10`; plot +10. | event |
| a_vigil_for_the_king | A Vigil for the King / *Choose the Instrument* | the_councils_verdict; excl pray_for_patience | 35 | Private `zin_afrit.11` (the instrument). | event |
| pray_for_patience | Pray for Patience / *Stay the Hand* | the_councils_verdict; excl a_vigil_for_the_king | 35 | Plot −20; veil +10; the Viceroy's way opens. | identity |
| the_physicians_hand | Remedies of the Royal Physicians / *The Physician's Hand* (merges the tasters) | a_vigil_for_the_king and patrons_of_the_lost_cause | 35 | Plot +25 (+10 more with the physician instrument); veil −3. | mechanic |
| secure_the_seals | A Steady Hand on the Seals / *Secure the Seals* (merges the temples readied) | a_vigil_for_the_king; available: the Council dominant at court | 35 | Plot +25; the temples readied. | mechanic |
| the_mistfall_vigil | The Mistfall Vigil / *The Night of Mistfall* | the_physicians_hand and secure_the_seals; available: plot ≥ 80, not exposed, the death clock past its floor (1755.4.1) | 35 | Private `zin_afrit.15`: the King dies. | event, map |
| the_seals_will_pass | Keepers of the Seals / *Commit to the Kingdom* (renamed) | the_mistfall_vigil; excl a_pliant_heir | 35 | Historical. `zin_afrit.20` answers with the proclamation (`zin_light_proclaim`): the Kingdom of Light; the court kneels if Temple Favour is 50 or more. | identity, map |
| a_pliant_heir | A Tutor for the Heir / *A Pliant Heir* | the_mistfall_vigil; excl the_seals_will_pass | 35 | `zin_afrit.20` crowns a pliant heir: the Viceroy's way. | identity |
| long_live_the_golden_king | Long Live the Golden King / *Keep the Golden King* | pray_for_patience | 35 | The kingdom behind the throne; Temple Favour +10; veil +10. | identity |

### E. The Seat of Censers

| Key | Name (public / *true*) | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| seat_of_censers | The Censer Chapter / *The Seat of Censers* | — | 35 | Censers +1; Ilvane may be hired. | mechanic |
| hymns_and_miracles | Hymns and Miracles at the Wells (merges both) | seat_of_censers | 35 | Veil +8; *Hymns of Deliverance*. | mechanic |
| renew_the_thousand_oaths | Renew the Thousand Oaths (merges the tutors and the Jubilee) | hymns_and_miracles | 70 | Censers +1; footholds +1 in 4 realms; the Crown of Witnesses' graces doubled. | mechanic |
| endow_the_genealogists | Endow the Genealogists / *Quiet the Scholars* | renew_the_thousand_oaths | 35 | `zin_afrit_scholars_bought` (the stranger's proof of blood is harder); veil +5. | mechanic |
| the_radiant_face | The Radiant Face / *The Veil of Aurevan* (merges the doctrine) | renew_the_thousand_oaths | 70 | Veil losses halved; veil +15. | mechanic |
| chosen_of_the_one_god | The Deliverer Guards the Realm / *A God for an Empty Throne* | endow_the_genealogists \| the_radiant_face | 35 | The proclamation's welcome: Temple Favour +10 and the knelt realm's stability +10% at the proclamation; plot +10. | mechanic |

### F. The Seat of Relics

| Key | Name (public / *true*) | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| seat_of_relics | The Reliquary Chapter / *The Seat of Relics* (merges the vaults) | — | 35 | Relics +2; private `zin_worshipdom.7`. | mechanic |
| the_unending_thief | A Guest of the Reliquary / *The Unending Thief* (merges the errands) | seat_of_relics | 35 | Private `zin_worshipdom.8` (Sevrin); *Send the Thief*. | unlock |
| attune_the_ring | Doors in the Hermitage Walls / *Attune the Ring of Doors* | seat_of_relics | 35 | The Ring attuned (its graces). | mechanic |
| attune_the_crown | Oaths in Gold / *Attune the Crown of Witnesses* | seat_of_relics | 35 | The Crown attuned. | mechanic |
| attune_the_bracelet | The First Seal / *Attune the Bracelet of the First Seal* | the_unending_thief | 35 | The Bracelet attuned. | mechanic |
| the_necklace_wakes | Lamps in the Deep Vault / *The Necklace Wakes* | attune_the_ring and attune_the_crown and attune_the_bracelet | 70 | The Necklace attuned; Relics +1; Gathering Dark +2. | mechanic |
| the_name_held | Silence in the Deep Vault / *The Name Held in the Deep* (new) | the_necklace_wakes | 35 | The mutual silence (T4c) made play: *A Price from the Deep* paid at 75 PP, and *Speak the Name of the Nether's Lord* unlocked without the war's condition, at the cost of the veil to 0. | unlock |
| seek_glo | Rumours of a Green Light / *Seek Glo* | the_necklace_wakes | 35 | Private `zin_worshipdom.9`; the hunt for Glo. | event |
| the_ambush_prepared | Guides for the Ice / *The Ambush Prepared* (merges ships and maps) | seek_glo | 35 | Ambush strength +2; the northern voyage 30 days. | mechanic |
| hide_the_wound | Rest at the Hermitage / *Hide the Wound* | the_ambush_prepared | 35 | If wounded: the rest hidden from the realm Aurevan rules; veil +5. | mechanic |
| wards_of_the_palace | Wards of the Palace | hide_the_wound | 70 | Each palace stage: the stranger's side −10%. | mechanic |

### G. The Kingdom of Light (available: `zin_kingdom_of_light`)

| Key | Name (public / *true*) | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_kingdom_of_light | The Kingdom of Light | the_seals_will_pass | 35 | *The Kingdom of Light*; the Sworn Realms' tie strengthened (autonomy gain halved). | identity |
| the_promises_of_the_houses | The Promises of the Houses | the_kingdom_of_light | 35 | Footholds +1 in three Middle Lands realms; every promise's cooldown −30 days. | mechanic |
| blessing_the_hosts_of_light | Blessing the Hosts of Light (merges the royal army's oaths) | the_kingdom_of_light | 35 | *Edict of Arms*; the knelt realm's army experience +15. | unlock |
| chosen_oaths | Oaths of the Faithful / *The Coronation Oaths* | the_promises_of_the_houses \| blessing_the_hosts_of_light | 35 | The Crown of Witnesses attuned or its graces +1; the realm Aurevan rules stability +5%. | mechanic |
| denounce_the_impostor | Denounce the Impostor | the_kingdom_of_light; available: `zin_glo_with_einar` | 35 | `zin_afrit_impostor_denounced` (the stranger's warnings weaker in Lamp realms); veil +10. | mechanic |
| the_chancellors_charge | The Chancellor's Charge | the_kingdom_of_light | 35 | Merovan's regency: the realm Aurevan rules loses no stability while he is at Yeldenne. | mechanic |
| parim_shall_not_fall | Parim Shall Not Fall / *Stand in Parim* | chosen_oaths \| denounce_the_impostor; excl the_light_in_the_east; available: `zin_war_of_last_crowns` | 35 | `zin_afrit_stand_in_parim`; Parim's forts; the Ashen Throne's stand path. | identity, map |

### K. The Gilded Viceroy

| Key | Name (public / *true*) | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_quiet_court | The Quiet Court | a_pliant_heir \| long_live_the_golden_king | 35 | Temple Favour +15; private `zin_worshipdom.12`. | mechanic |
| keepers_of_the_crown | Keepers of the Crown | the_quiet_court | 35 | Royal Edicts without the crown at double cost; veil +10. | unlock |
| the_endless_regency | A Wise Regency / *The Endless Regency* | keepers_of_the_crown | 70 | Temple Favour +15; *The Endless Regency*. | mechanic |
| a_kingdom_without_war | The King Kneels | the_endless_regency; available: the fall at stage V or later, not revealed | 70 | `zin_light_viceroy`: the Kingdom of Light proclaimed with the living King as its viceroy; Aenor a Sworn Realm. | identity, map |

### H. The Dominion of the East

| Key | Name (public / *true*) | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_light_in_the_east | The Light in the East | the_long_courtship; excl parim_shall_not_fall; available: `zin_kingdom_of_light` or revealed | 35 | Footholds +1 in 4 East Lands realms (3 to 5); eastern acceptance +20%. | mechanic |
| a_court_in_the_east | Embassies to the Dawn / *A Court in the East* | the_light_in_the_east; available: `zin_afrit_abandoned_aenor` | 35 | The second embassy: refusers asked again at +25%. | diplomacy |
| king_of_the_east | A Crown of Dawn / *King of the East* | a_court_in_the_east; available: `zin_afrit_king_of_east` | 35 | *The Eastern Throne*; the cosmetic Dominion of the East; the kneeling courts subjects. | identity, map |
| the_deed_of_stravio | The Deed of Stravio (new) | king_of_the_east | 35 | The temple-bank's deed called: Stravio transferred to the Dominion as its eastern seat (its owner's answer: honour the deed, or refuse and give a war goal). | map |
| those_who_refused | Letters to the Doubtful / *Those Who Refused* | king_of_the_east | 35 | A war goal on the East Lands refuser with the most states. | map |
| the_host_of_the_east | Gathering of the Faithful / *The Host of the East* (merges the levies, the war council and the ships) | king_of_the_east | 70 | 12 divisions of the eastern host; private `zin_afrit.54` (Aurevan takes the field); Gathering Dark +5. | mechanic |
| through_the_elven_woods | Pilgrim Paths Through the Woods / *Strike the Magical Lands* | the_host_of_the_east; available: `zin_war_of_last_crowns` | 35 | A war goal on the Magical Forest (free and ashen only). | map |
| the_return | The Pilgrims Return / *The Return from the East* | the_host_of_the_east; available: as today | 35 | `zin_afrit_return`. | map |
| brother_against_brother | The Field Before Parim / *Brother Against Brother* | the_return; available: returned, at war with the stranger's realm | 35 | War support +10%; the field before Parim (the cliff is the journey's). | mechanic |

### U. Unmasked

| Key | Name (public / *true*) | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| cast_off_the_mask | The Deliverer's Radiance / *Cast Off the Mask* | houses_without_number; available: revealed, or (`zin_kingdom_of_light`, the four artifacts, Censers ≥ 4) | 35 | The voluntary reveal if not yet revealed (`zin_afrit_reveal`). | identity |
| the_faithful_rise | The Faithful Gather / *The Faithful Rise* (merges fear and worship) | cast_off_the_mask | 35 | *Raise the Faithful* (civil wars in realms of 4 footholds or more). | unlock, map |
| servants_beyond_the_veil | Wardens Unseen / *Servants Beyond the Veil* | the_faithful_rise | 70 | Private `zin_worshipdom.10`; Gathering Dark +3. | event |
| every_house_a_fortress | Every House a Refuge / *Every House a Fortress* | servants_beyond_the_veil | 35 | A purge lowers footholds by 1, never below 2. | mechanic |

### I. The Ashen Throne

| Key | Name (public / *true*) | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| lord_of_all_aoaz | Light Over All Aoaz / *Lord of All Aoaz* | brother_against_brother \| parim_shall_not_fall; available: as today | 35 | Claims on the Middle Lands (`zin_afrit_claim_middle_lands`). | map |
| the_gods_palace | The God's Palace | lord_of_all_aoaz | 35 | The palace wards, or a further −5% per stage. | mechanic |
| the_old_council_resumes | The Houses Restored / *The Old Council Resumes* | lord_of_all_aoaz | 70 | Footholds +1 in 8 realms; *The God's Court*. | mechanic |
| the_ashen_throne | The Radiant Throne / *The Ashen Throne* | the_gods_palace and the_old_council_resumes; available: ready | 70 | The ending (`zin_world_reach_ending ashen_throne`). | identity |

**Total:** 5 (A) + 10 (B) + 8 (C) + 13 (D) + 6 (E) + 11 (F) + 7 (G) + 4 (K) + 9 (H) + 4 (U) + 4 (I) = **81** focuses against 116.

**Why this size:** the Council is the richest mechanic in the mod, and the tree is its control panel: most of its focuses already move a meter that drives play, so the cut is smaller than in other trees. The cuts are the Hermitage's buildings and guard (31%), the Houses' duplicate foothold steps, the Censers' and Whispers' veil-only and political power steps, the relics' three voyage flags (merged into one), and the Dominion's experience steps. The tree gains the Hermit's Loaf, the Fen Crossings and Zilmora, the Lamp in the tree, Wake an Old Quarrel, the mutual silence, and the Deed of Stravio.

## 14. The Fifth Age tree (`worshipdom_fifth`), focus by focus (proposed)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| ilvane_leads_again | The High Confessor Leads | — | 35 | Ilvane leads the hills; white peace offered to every enemy that does not hold the valleys. | diplomacy |
| the_rolls_of_the_hostel | The Rolls of the Hostel | ilvane_leads_again | 35 | Opens the category *The Rolls* (section 5.3): burn, give or keep, per region. | unlock |
| the_eastern_clients_break | The Lamp's Heirs | ilvane_leads_again | 35 | The Dominion's eastern clients released (F07); Stravio kept or lost by its own choice. | map |
| the_see_of_the_lamp | The See of the Lamp | the_eastern_clients_break; excl the_penance_of_sevaron | 70 | Stravio the Unlit's eastern see: a separate Unlit realm released from Stravio, or the hills' own see (an Unlit kingdom across the East). | map, identity |
| the_penance_of_sevaron | The Penance of Sevaron | the_rolls_of_the_hostel; excl the_see_of_the_lamp; available: 4A 1766 | 35 | Historical. Abbot Corlen's party opens the rolls and keeps the bread: identity *The Penitent Hostel* (Light without the Deliverer, under the elves' watch); Corlen leads. | identity |
| the_unlit_go_under | The Unlit Go Underground | the_penance_of_sevaron | 35 | Ilvane's Unlit into the courier roads: Unlit cells in every realm with footholds 3 or more (found by witch-finders or not). | mechanic |
| the_unlit_hills | The Unlit Hills | the_rolls_of_the_hostel; excl the_penance_of_sevaron | 70 | Identity *The Unlit Hills* (Shadow kept, the Deliverer's calendar, a court that waits for the Reckoning). | identity |
| the_quiet_school | The Quiet School | the_unlit_go_under \| the_unlit_hills; available: 4A 1767 | 35 | The crowns trace the Council's agents and find the Quiet School (F04): the scandal's chain. | event |
| drive_out_the_temple | The Elves' Debate | ilvane_leads_again | 35 | The elven council's *Drive Out the Temple*: the Hostel kept under watch (a treaty), or the valleys go to Zilmora and the hostels to the council (the realm ends or moves). | map, diplomacy |
| the_ashen_age | The Ashen Age | — (conditional: the Ashen Throne) | 35 | The Ashen Throne's Fifth Age: the Houses as offices over Aoaz. | identity |

10 focuses.

## 15. Decisions and missions (built with the tree)

| Decision (id) | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| `zin_wsd_feed_travellers` Feed the Travellers | zilin_hermitage | a refugee wave anywhere | 25 PP | footholds +1 in the homeland and the sheltering realm; veil +1 | once per wave | always while hidden |
| `zin_wsd_fen_debt` Call In the Fen Debt | the_fen_crossings | Zilmora's debt ≥ 60 | 50 PP | Zilmora a tributary (a Sworn Realm after the proclamation) | once | historical, 1751 |
| `zin_wsd_answer_crossings` Answer the Closed Crossings | the_fen_crossings | crossings closed | 25 PP | the debt renewed (+20) or the crossings forced (a war goal on Zilmora, free only) | 180 d | when closed |
| existing: Open a House, Bread of the Houses, the Peace of the Lamp, Blood of the First Men, Wake an Old Quarrel, Offer the Lamp, Hear Confession, Silence a Dissenter, Steer the Court, Call In a Debt, Open the Famine Stores, Send the Thief, Edict of Arms, Raise the Faithful, the northern voyage, the Nether's price, Speak the Name | as tabled | | | | | |

**Missions:** *The Clock's Floor* (the plot ready at 80 before 1755.4.1: the proclamation's welcome doubled); *The Lamp Kept* (a pledged realm stays pledged for two years: a further foothold in each neighbour).

**Fifth Age categories:** *The Rolls*; *The Unlit* (cells, witch-finders, the Reckoning's signs); *The Temple in the Hills* (the elves' watch).

## 16. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals and border wars | Subjects made | Identity changes | Decisions and unlocks |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| R1 the Hermitage (A) | 5 | 100% | 0 | 0 | 0 | Zilmora | 0 | 3 |
| R2 the Houses (B) | 10 | 100% | 0 | 0 | 0 | the Lamp's pledged | 0 | 6 |
| R3 Whispers (C) | 8 | 100% | 0 | 0 | 0 | 0 | 0 | 3 |
| R4 Seals (D) | 13 | 100% | 0 | 0 | 0 | Aenor (annexed if it kneels) | 3 | 1 + 1 mission |
| R5 Censers (E) | 6 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| R6 Relics (F) | 11 | 100% | 0 | 0 | 0 | 0 | 0 | 2 |
| R7 the Kingdom (G) | 7 | 100% | 0 | 0 | 0 | the Sworn Realms | 2 | 1 |
| R8 the Viceroy (K) | 4 | 100% | 0 | 0 | 0 | Aenor (Sworn) | 1 | 1 |
| R9 the East (H) | 9 | 100% | 0 | Stravio | the refuser; the Magical Forest (free) | the kneeling courts | 1 | 0 |
| R10 Unmasked and the Ashen Throne (U, I) | 8 | 100% | the Middle Lands | 0 | the Faithful's risings | 0 | 2 | 1 |
| Fifth Age | 10 | 100% | 0 | 0 | 0 | 0 | 4 | 3 categories |

## 17. Layout intent (K189 method, 42-column cap)

| Block | Columns | Rows |
| --- | --- | --- |
| B The Houses | 0 to 5 | 0 to 5 |
| U Unmasked | 1 to 3 | 6 to 9 (under the Houses) |
| C The Seat of Whispers | 7 to 11 | 0 to 4 |
| H The Dominion of the East | 7 to 12 | 5 to 10 (under the Long Courtship) |
| D The Seat of Seals | 14 to 21 | 0 to 7 |
| G The Kingdom of Light | 14 to 18 | 8 to 11 |
| K The Gilded Viceroy | 20 to 21 | 8 to 11 |
| I The Ashen Throne | 13 to 15 | 12 to 14 |
| A The Hermitage | 23 to 26 | 0 to 3 |
| E The Seat of Censers | 28 to 31 | 0 to 4 |
| F The Seat of Relics | 23 to 31 | 6 to 12 |

**Width:** 32 columns. **Depth:** 15 rows. The Fifth Age tree: the High Confessor at the top centre; the Rolls and the Penance on one side; the Lamp's Heirs and the See on the other; the elves' debate alone.

The builder uses `hoi4.focus_rewrite`, then `hoi4.focus_inspect` and `hoi4.focus_render` until the verdict is pass; the two-face localisation is checked by the localisation auditor for mask safety before the reveal.

## 18. Cut, merged and kept

| Old focus | Fate | Why |
| --- | --- | --- |
| the Hermitage's roads, granaries, scriptorium, masons, letters, guard and wardens | cut; the guard folded into the Deliverer's Peace | buildings and spirits |
| the Houses' grain, physicians, chairs, islands, famine stores, almonry | merged into the kept Houses steps | duplicates |
| Whispers' couriers, Sonargur and Mirolon separate, the ledger, the gifts, merchants' gossip, every road | merged | duplicates and veil-only |
| Seals' ministers, the king's appetite, hear the dominions, the tasters, the temples readied | merged | duplicates |
| Censers' hymns, miracles, tutors, jubilee, doctrine | merged | veil-only |
| Relics' vaults, errands, ships and maps | merged | flags only |
| the Kingdom's keeper for the hermitage, peace for the realm, new god of men | cut | spirits only; the realm is the Kingdom |
| the Dominion's levies, war council, ships | merged into the Host of the East | experience |
| every `zin_aurevan_crowned` condition | replaced by `zin_kingdom_of_light` | K143 retired the crowning |

## 19. Achievement hooks (owner answer 287; real deeds only)

| Name idea | Deed | Condition | Difficulty |
| --- | --- | --- | --- |
| Never Seen | Proclaim the Kingdom of Light with the veil never below 50 | the proclamation; the veil's minimum | very hard |
| The Patient Game | Reach 1760 with the Golden King alive as the Kingdom's viceroy | the viceroy; the King alive | very hard |
| A House in Every Court | Hold 5 footholds in 25 realms at once | the count | hard |
| Bread Before the Name | Feed 10 refugee waves before 1755 | the Loaf's count | hard |
| The Ashen Throne | Reach the ending | the ending | very hard |
| The Bread Kept | Make the Penitent Hostel with every roll burned | the Fifth Age choices | hard |

## 20. Open questions for the owner (lead decisions, 28 November 2026)

The lead took every recommendation as a lead decision, which goes to the owner for his review; each stays proposed until he answers.

1. **Who rules the Worshipdom at the start?** Roster v2 names Abbot Corlen; the Afrit and Worshipdom specs have Aurevan lead it and Ilvane after the proclamation. **Lead decision (recommended):** Aurevan rules in public at the start and Ilvane after the proclamation, as the specs say; Corlen is the Hostel's abbot and leads the Penitent Hostel in the Fifth Age (realm file question 3).
2. **Does the Worshipdom grow to its 6-state target?** **Lead decision (recommended):** it starts at 3 states and reaches 6 only by Zilmora's pledge (the Fen Crossings), so the target is a reward of the debt and not a start.
3. **Should Strike the Magical Lands stay?** **Lead decision (recommended):** yes, at weight 0 under HISTORICAL and only after the reveal, so the elves' roads closing has a sharp edge in free play.

## 21. Asset needs (listed, not produced)

- **Focus badges:** paused (answer 287). About 10 new Fourth Age badges and 10 Fifth Age badges; the rest keep their icon keys. Motifs: bread given at a door before a name is asked; a ferryman's pole on reed water; a lamp in a window; a sealed deed; a ledger of rolls; an unlit lamp.
- **Decision icons:** about 3; category icons for *The Rolls*, *The Unlit* and *The Temple in the Hills*.
- **Event pictures:** The Hermit's Loaf; The Ferrymen's Debt; The Deed of Stravio; The Rolls of the Hostel; The Penance of Sevaron; The Unlit; The Elves' Debate.
- **Portraits:** Abbot Corlen (men drawn directly, answer 285), if the world lane has not drawn him.

## 22. Feasibility and the build notes that matter

- [docs]: the hidden-wrapper rule for private events; scripted localisation in focus names (`[zin_wsd_<key>_name]`); `puppet` and the Sworn Realm autonomy; `transfer_state` (Stravio by deed); `load_focus_tree` on `zin_afrit_dead`; `release` for the eastern clients.
- **Gate change:** as in Aenor's plan §22; add `worshipdom` and `worshipdom_fifth` to `data/focus_substance.json`, with footholds counted as a driving meter.
- **Coordination:** the Afrit mechanic (the crowning flag's reads replaced; the Loaf and the Fen Crossings; the Rolls); the Fall of Aenor (the Lamp's threshold lowered by *The Lamp in Every Window*; the mutual silence's focus); the East Lands file (Stravio's owner); the localisation auditor (mask safety).
- **MCP routes required:** focus inspect, render and rewrite; `hoi4_ai_probability_auditor` with the scenarios of section 12 (the Lamp's weights included); `hoi4.localisation_inspect` on the two faces.

## 23. Promotion and prior plans

- **Prior plans:** the layout pass `docs/plans/focus_layout/worshipdom_k189.md` and the T6 trees of `docs/plans/aenor_fall/plan.md` are implemented; this plan replaces their blocks and keeps T6's G, K and H roots.
- **On the lead's approval (answer 286):** fold sections 1 to 13 and 15 to 19 into a rewrite of `docs/specs/05_focus_trees/major/worshipdom.md`; sections 5.1 to 5.3 join `docs/specs/04_mechanics/afrit_hidden_council.md`; section 14 becomes `docs/specs/05_focus_trees/major/worshipdom_fifth.md`, marked proposed until the owner approves the Fifth Age batch (answer 275); section 11's request goes to the peoples' lane.
- **Disposition:** approved by the lead (28 November 2026); queued for the focus lane after Goldoroth (the last major). Promotion to the specs above follows the build.
